const select = document.querySelector("select");
const preview = document.querySelector("button");
const status = document.querySelector('[role="status"]');

for (const [id, sound] of Object.entries(sounds)) {
  select.add(new Option(sound.label, id));
}
select.add(new Option("Shuffle", "shuffle"));

async function initialize() {
  const { laugh } = await chrome.storage.local.get({ laugh: "classic" });
  select.value = laugh === "shuffle" || Object.hasOwn(sounds, laugh) ? laugh : "classic";
  select.disabled = preview.disabled = false;
}

select.addEventListener("change", async () => {
  select.disabled = preview.disabled = true;
  try {
    await chrome.storage.local.set({ laugh: select.value });
    status.textContent = "Saved.";
  } catch {
    status.textContent = "Could not save the selection.";
    await initialize();
  } finally {
    select.disabled = preview.disabled = false;
  }
});

preview.addEventListener("click", async () => {
  const played = await chrome.runtime.sendMessage({ type: "preview-laugh" });
  status.textContent = played ? "" : "Could not play the laugh.";
});

initialize().catch(() => { status.textContent = "Could not load settings."; });
