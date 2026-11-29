const audio = document.querySelector("audio");
chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (message.type === "play-laugh") {
    if (audio.getAttribute("src") !== message.file) audio.src = message.file;
    audio.volume = message.volume;
    audio.currentTime = 0;
    audio.play().then(() => respond(true), error => {
      console.error(error);
      respond(false);
    });
    return true;
  }
});
