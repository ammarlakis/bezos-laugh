const sounds = {
  classic: { label: "Classic laugh", file: "laugh.mp3" },
  "sixty-minutes": { label: "60 Minutes interview", file: "sixty-minutes.mp3" },
  stage: { label: "Onstage chuckle", file: "stage.mp3" },
  "blue-backdrop": { label: "Blue studio laugh", file: "blue-backdrop.mp3" },
  "flight-suit": { label: "Flight suit laugh", file: "flight-suit.mp3" }
};

function normalizeVolume(volume) {
  return Number.isFinite(volume) ? Math.max(0, Math.min(100, volume)) : 100;
}
