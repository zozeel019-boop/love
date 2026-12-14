
const messageBtn = document.getElementById("messageBtn");
const messageBox = document.getElementById("messageBox");
const messageText = document.getElementById("messageText");
const nextBtn = document.getElementById("nextBtn");
const hearts = document.getElementById("hearts");

const messages = [
  "وجودك يجعل الأيام أكثر جمالاً ❤️",
  "بعض الأشخاص هم أجمل هدايا الحياة 💗",
  "أتمنى لك أياماً مليئة بالسعادة والفرح 🌹",
  "ابتسامتك تستحق كل الأشياء الجميلة ✨",
  "كل لحظة جميلة تستحق أن تبقى في الذاكرة 💌"
];

let currentMessage = 0;

messageBtn.addEventListener("click", () => {
  messageBox.classList.add("show");
  messageText.textContent = messages[currentMessage];
  messageBtn.textContent = "رسالتك الجميلة ❤️";
});

nextBtn.addEventListener("click", () => {
  currentMessage++;

  if (currentMessage >= messages.length) {
    currentMessage = 0;
  }

  messageText.textContent = messages[currentMessage];
});

function createHeart() {
  const heart = document.createElement("div");

  heart.className = "floating-heart";
  heart.textContent = "♥";

  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (15 + Math.random() * 25) + "px";
  heart.style.animationDuration = (5 + Math.random() * 5) + "s";

  hearts.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createHeart, 600);
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("splash").classList.add("hide");
  }, 2500);
});const closeBtn = document.getElementById("closeBtn");

closeBtn.addEventListener("click", () => {
  messageBox.classList.remove("show");
});
document.addEventListener("click", (event) => {
  if (event.target.closest("button")) return;

  const heart = document.createElement("span");

  heart.className = "click-heart";
  heart.textContent = "♥";

  heart.style.left = event.clientX + "px";
  heart.style.top = event.clientY + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1200);
});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => console.log("LOVE App Ready ❤️"))
      .catch(error => console.log(error));
  });
}