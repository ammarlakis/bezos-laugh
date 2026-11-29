importScripts("sounds.js");

let creatingPlayer;

async function playLaugh() {
  const contexts = await chrome.runtime.getContexts({
    contextTypes: ["OFFSCREEN_DOCUMENT"],
    documentUrls: [chrome.runtime.getURL("player.html")]
  });
  if (!contexts.length) {
    creatingPlayer ??= chrome.offscreen.createDocument({
      url: "player.html",
      reasons: ["AUDIO_PLAYBACK"],
      justification: "Play the bundled laugh when an order is confirmed."
    }).finally(() => { creatingPlayer = undefined; });
    await creatingPlayer;
  }
  const { laugh, volume } = await chrome.storage.local.get({ laugh: "classic", volume: 100 });
  const choices = Object.keys(sounds);
  const selected = laugh === "shuffle"
    ? choices[Math.floor(Math.random() * choices.length)]
    : laugh;
  const file = Object.hasOwn(sounds, selected) ? sounds[selected].file : sounds.classic.file;
  if (!await chrome.runtime.sendMessage({ type: "play-laugh", file, volume: normalizeVolume(volume) / 100 })) {
    throw new Error("The laugh could not be played.");
  }
}

chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if ((message.type === "order-confirmed" && sender.tab) ||
      (message.type === "preview-laugh" && sender.url === chrome.runtime.getURL("options.html"))) {
    playLaugh().then(() => respond(true), error => {
      console.error(error);
      respond(false);
    });
    return true;
  }
});

chrome.action.onClicked.addListener(playLaugh);
