const welcome = document.getElementById("welcome");
const garden = document.getElementById("garden");
const love = document.getElementById("love");

function showSection(section) {
  [welcome, garden, love].forEach(item => item.classList.add("hidden"));
  section.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > 0.5 ? "✿" : "❀";
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = (12 + Math.random() * 17) + "px";
  const duration = 5 + Math.random() * 6;
  petal.style.animationDuration = duration + "s";
  document.getElementById("petals").appendChild(petal);
  setTimeout(() => petal.remove(), duration * 1000);
}

setInterval(createPetal, 450);

document.getElementById("bloomButton").addEventListener("click", () => showSection(garden));
document.getElementById("loveButton").addEventListener("click", () => showSection(love));
document.getElementById("againButton").addEventListener("click", () => {
  const flowers = document.getElementById("flowerField");
  flowers.querySelectorAll(".flower").forEach(flower => {
    flower.style.animation = "none";
    void flower.offsetWidth;
    flower.style.animation = "";
  });
  showSection(garden);
});
