const loadingScreen = document.getElementById("loading-screen");
const widthText = document.getElementById("width");
const heightText = document.getElementById("height");
const deviceText = document.getElementById("device");
const progressBar = document.getElementById("progress-bar");
const bossWarning = document.getElementById("boss-warning");
const characterList = document.getElementById("character-list");
const sections = document.querySelectorAll("section");

/* ================= LOAD EVENT ================= */
window.addEventListener("load", () => {
  setTimeout(() => {
    loadingScreen.style.opacity = "0";
    setTimeout(() => loadingScreen.style.display = "none", 1000);
  }, 1000);

  updateHUD();
  renderCharacters();
});

/* ================= RESIZE (DEBOUNCE) ================= */
function debounce(fn, delay) {
  let timeout;
  return () => {
    clearTimeout(timeout);
    timeout = setTimeout(fn, delay);
  };
}

function updateHUD() {
  const w = window.innerWidth;
  widthText.textContent = w;
  heightText.textContent = window.innerHeight;

  if (w < 600) deviceText.textContent = "Mobile";
  else if (w < 992) deviceText.textContent = "Tablet";
  else deviceText.textContent = "Desktop";
}

window.addEventListener("resize", debounce(updateHUD, 200));

/* ================= SCROLL (THROTTLE) ================= */
function throttle(fn, limit) {
  let inThrottle;
  return () => {
    if (!inThrottle) {
      fn();
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

function handleScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const percent = (scrollTop / docHeight) * 100;

  progressBar.style.width = percent + "%";

  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      section.classList.add("unlocked");
    }
  });

  if (percent >= 70) {
    bossWarning.style.display = "block";
  } else {
    bossWarning.style.display = "none";
  }
}

window.addEventListener("scroll", throttle(handleScroll, 100));

/* ================= CHARACTER DATA ================= */
const CHARACTERS = [
  {
    name: "Frerein",
    image: "media/images/frerein.webp",
    desc: "An elven mage who once defeated the Demon King. Now she seeks to understand humanity and the meaning of time."
  },
  {
    name: "Fern",
    image: "media/images/fern.webp",
    desc: "Frieren's disciplined apprentice. Intelligent and composed, yet quietly emotional."
  },
  {
    name: "Stark",
    image: "media/images/stark.webp",
    desc: "A young warrior trained by Eisen. Courage blooms when protecting his friends."
  },
  {
    name: "Eisen",
    image: "media/images/eisen.webp",
    desc: "A dwarven warrior of immense strength. Loyal and steadfast."
  },
  {
    name: "Himmel",
    image: "media/images/himmel.webp",
    desc: "The hero who once united the party. His legacy inspires them still."
  },
  {
    name: "Heiter",
    image: "media/images/heiter.webp",
    desc: "A kind-hearted priest who believed deeply in Frieren."
  }
];

function renderCharacters() {
  CHARACTERS.forEach(char => {
    const card = document.createElement("div");
    card.className = "character-card locked";

    card.innerHTML = `
      <img src="${char.image}" alt="${char.name}">
      <h3>${char.name}</h3>
      <p>${char.desc}</p>
    `;

    characterList.appendChild(card);
  });
}