const bgm = document.getElementById("bgm");
const STORAGE_KEY = "bgm-time";

if (bgm) {
  const savedTime = Number(localStorage.getItem(STORAGE_KEY));
  if (!Number.isNaN(savedTime) && savedTime > 0) {
    bgm.currentTime = savedTime;
  }

  const shouldAutoPlay = () => window.__BGM_SHOULD_PLAY !== false;
  const tryPlay = () => {
    if (shouldAutoPlay()) {
      bgm.play().catch(() => {});
    }
  };

  tryPlay();
  window.addEventListener("pointerdown", tryPlay, { once: true });

  window.addEventListener("beforeunload", () => {
    localStorage.setItem(STORAGE_KEY, String(bgm.currentTime || 0));
  });
}
