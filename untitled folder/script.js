const buttonRow = document.getElementById("buttonRow");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const continueBtn = document.getElementById("continueBtn");

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function moveNoButton() {
  const rowRect = buttonRow.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  const padding = 8;

  const maxX = rowRect.width - btnRect.width - padding * 2;
  const maxY = rowRect.height - btnRect.height - padding * 2;

  if (maxX <= 0 || maxY <= 0) {
    return;
  }

  const x = Math.random() * maxX + padding;
  const y = Math.random() * maxY + padding;

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

function maybeRunAway(event) {
  const btnRect = noBtn.getBoundingClientRect();
  const centerX = btnRect.left + btnRect.width / 2;
  const centerY = btnRect.top + btnRect.height / 2;

  const distance = Math.hypot(event.clientX - centerX, event.clientY - centerY);
  if (distance < 90) {
    moveNoButton();
  }
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("pointerenter", moveNoButton);
buttonRow.addEventListener("mousemove", maybeRunAway);
buttonRow.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton();
});

yesBtn.addEventListener("click", () => {
  spawnHearts();
  message.classList.add("show");
});

continueBtn.addEventListener("click", () => {
  window.location.href = "page2.html";
});

function spawnHearts() {
  const container = document.createElement("div");
  container.className = "hearts";
  document.body.appendChild(container);

  const count = 80;
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    const left = Math.random() * 100;
    const delay = Math.random() * 0.6;
    const size = 10 + Math.random() * 22;
    heart.style.left = `${left}vw`;
    heart.style.bottom = `${-10 - Math.random() * 40}px`;
    heart.style.animationDelay = `${delay}s`;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.boxShadow = `0 6px 12px rgba(255, 77, 109, 0.35)`;
    heart.style.setProperty("--size", `${size}px`);
    container.appendChild(heart);
  }

  setTimeout(() => {
    container.remove();
  }, 3200);
}
