// WELCOME BUTTON
const enterButton = document.getElementById("enterButton");
const welcome = document.getElementById("welcome");
const experience = document.getElementById("experience");

enterButton.addEventListener("click", (e) => {
  burstHearts(e.clientX, e.clientY);
  welcome.classList.add("leaving");

  setTimeout(() => {
    welcome.classList.add("hidden");
    welcome.classList.remove("leaving");
    experience.classList.remove("hidden");
    window.scrollTo({ top: 0 });
    createFloatingDecor();
    revealOnScroll();
  }, 450);
});

// FLOATING DECORATIONS
let decorTimer = null;

function createFloatingDecor() {
  if (decorTimer) return;
  const container = document.getElementById("floatingDecor");
  const symbols = ["♡", "✿", "✧", "🐾", "⋆"];

  decorTimer = setInterval(() => {
    const item = document.createElement("span");
    item.className = "float-item";
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    item.style.left = Math.random() * 100 + "%";
    item.style.fontSize = (14 + Math.random() * 20) + "px";
    item.style.animationDuration = (7 + Math.random() * 7) + "s";
    item.style.setProperty("--sway", (Math.random() * 80 - 40) + "px");

    container.appendChild(item);

    setTimeout(() => item.remove(), 15000);
  }, 1100);
}

// LITTLE LETTERS
const letters = {
  sad: {
    icon: "💌",
    title: "Heyyy, it's okay 🥺",
    message: "You don't have to be strong every timeee, Some days like today are just sadder, and that's okay. Take your time. Breathe although you already meh. Feel whatever you need to feel. You're not doing anything wrong by being sad. Sending you a very big hug right now. 🫂❤️"
  },

  smile: {
    icon: "🌷",
    title: "A tiny bit of sunshine!",
    message: "Hiiiiii, princesss...prettyyy girl! I hope something makes you smile today, even if it's something very small. Maybe a funny video, a random thingy, a good meal or someone being dramatic in your messages. 👀 Anyway, here's a reminder that you deserve happy little moments too. ❤️"
  },

  alone: {
    icon: "🫂",
    title: "You are not alone.",
    message: "Even when things feel quiet, please remember that you matter. You don't always have to find the right words or explain everything. You can talk, you can be quiet, you can just exist....."
  },

  night: {
    icon: "🌙",
    title: "Before you sleep...",
    message: "Sooo Kendraaa, I hope you let your mind rest tonight. You did enough for today. Put those thoughts down for a little while, get comfortable and give yourself some kindness meh.... Sleep well when you going to beddd, okayyy? "
  }
};

const envelopeButtons = document.querySelectorAll(".envelope");
const letterPopup = document.getElementById("letterPopup");

envelopeButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    const letter = letters[button.dataset.letter];

    document.getElementById("popupIcon").textContent = letter.icon;
    document.getElementById("popupTitle").textContent = letter.title;
    document.getElementById("popupMessage").textContent = letter.message;

    button.classList.remove("wiggle");
    void button.offsetWidth;
    button.classList.add("wiggle");
    burstHearts(e.clientX, e.clientY);

    letterPopup.classList.add("hidden");
    void letterPopup.offsetWidth;
    letterPopup.classList.remove("hidden");
    letterPopup.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

document.getElementById("closePopup").addEventListener("click", () => {
  letterPopup.classList.add("hidden");
});

// HOW IS KENDRA?
const moodResponses = {
  happy: {
    face: "🥰",
    message: "AYYYYY LOOK AT KENDRAAAA!! 😭❤️ See?? This is the kind of update I like receiving. Please keep that smile safe. And don't forget to tell me what made you happy!"
  },

  okay: {
    face: "🙂",
    message: "Okayyy, we'll take okay. 😂 No pressure to be at 100%. I hope the rest of your day gives you more reasons to smile. Sending a little hug your way. ❤️"
  },

  sad: {
    face: "🥺",
    message: "Aww Kendraaa. 🫂 I'm sorry today feels heavy. You don't have to pretend yhh, If you want to talk, I'll listen. If you want a distraction, I can also be very unserious. 😭❤️"
  },

  chaotic: {
    face: "😭",
    message: "I KNEW ITTTT. 😂😂 Somebody come and collect this girl! The world needs more of your particular brand of chaos and weirdness. ❤️"
  }
};

const moodButtons = document.querySelectorAll("[data-mood]");

moodButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    const response = moodResponses[button.dataset.mood];

    const face = document.getElementById("checkinFace");
    face.textContent = response.face;
    face.classList.remove("bounce");
    void face.offsetWidth;
    face.classList.add("bounce");
    burstHearts(e.clientX, e.clientY);

    const moodResponse = document.getElementById("moodResponse");
    moodResponse.textContent = response.message;
    moodResponse.classList.remove("hidden");
    moodResponse.style.animation = "none";
    void moodResponse.offsetWidth;
    moodResponse.style.animation = "";
  });
});

// RANDOM COMPLIMENTS
const compliments = [
  "You know what? Kendra is actually a very special human being. Just thought you should know. 🥹",
  "Your presence makes little moments feel a little more beautiful. ❤️",
  "I hope you see yourself with the same kindness that the people who care about you see you with.",
  "Official announcement: Kendra deserves unlimited hugs and good things...",
  "You have a way of making ordinary conversations feel less ordinary.",
  "Please remember that even on your quiet days, you are still wonderful.",
  "If being appreciated was a competition, you would be receiving a very suspicious number of awards. 😭",
  "You deserve soft mornings ...own invented word soft morning, peaceful eeveryday and random reasons to smile.",
  "Somebody somewhere is very glad that you exist. And yes, I mean me too....",
  "Kendra, dont be idk what to sayy but but be kendraa."
];

let lastCompliment = -1;

document.getElementById("complimentButton").addEventListener("click", (e) => {
  burstHearts(e.clientX, e.clientY);
  let next;

  do {
    next = Math.floor(Math.random() * compliments.length);
  } while (next === lastCompliment);

  lastCompliment = next;

  const text = document.getElementById("complimentText");
  text.style.opacity = 0;
  text.style.transform = "translateY(8px)";

  setTimeout(() => {
    text.textContent = compliments[next];
    text.style.opacity = 1;
    text.style.transform = "none";
  }, 200);
});

// RANDOM QUESTIONS
const questions = [
  "If today could give you one little thing, what would you choose?",
  "What's one tiny thing that can instantly improve your mood?",
  "If we could disappear for a day and go anywhere, where are we going? ",
  "What's a song that you could listen to a hundred times?",
  "What food would make you forget all your problems for five minutes? 😂",
  "If I asked you to describe your day using just three emojis, what would they be?",
  "What's one thing you've been wanting to do but haven't done yet?",
  "If you could receive one surprise right now, what would it be?",
  "What is one memory that always manages to make you smile?"
];

let lastQuestion = -1;

document.getElementById("questionButton").addEventListener("click", () => {
  let next;

  do {
    next = Math.floor(Math.random() * questions.length);
  } while (next === lastQuestion);

  lastQuestion = next;
  const q = document.getElementById("questionText");
  q.style.opacity = 0;
  q.style.transform = "translateY(8px)";
  setTimeout(() => {
    q.textContent = questions[next];
    q.style.opacity = 1;
    q.style.transform = "none";
  }, 200);
});

// BACK TO TOP
document.getElementById("backTop").addEventListener("click", () => {
  experience.classList.add("hidden");
  document.querySelectorAll(".reveal").forEach(el => el.classList.remove("in"));
  welcome.classList.remove("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
});

// DARK MODE
const themeToggle = document.getElementById("themeToggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function getSavedTheme() {
  try {
    const saved = localStorage.getItem("kendraTheme");
    if (saved) return saved;
  } catch (error) {}
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme, save) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  if (themeMeta) themeMeta.setAttribute("content", isDark ? "#191720" : "#fff5f8");
  if (save) {
    try { localStorage.setItem("kendraTheme", theme); } catch (error) {}
  }
}

themeToggle.addEventListener("click", () => {
  const goDark = !document.body.classList.contains("dark-theme");
  themeToggle.classList.remove("spin");
  void themeToggle.offsetWidth;
  themeToggle.classList.add("spin");
  applyTheme(goDark ? "dark" : "light", true);
});

applyTheme(getSavedTheme(), false);

// HEART BURST
function burstHearts(x, y) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const symbols = ["♡", "✿", "✧", "🐾"];
  for (let i = 0; i < 8; i++) {
    const s = document.createElement("span");
    s.className = "burst";
    s.textContent = symbols[i % symbols.length];
    s.style.left = x + "px";
    s.style.top = y + "px";
    s.style.color = "#e7a9c0";
    const angle = Math.random() * Math.PI * 2;
    const dist = 50 + Math.random() * 60;
    s.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    s.style.setProperty("--dy", Math.sin(angle) * dist - 30 + "px");
    s.style.setProperty("--rot", (Math.random() * 120 - 60) + "deg");
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }
}

// SCROLL REVEAL
let revealObserver = null;
function revealOnScroll() {
  const targets = document.querySelectorAll("#experience .section > *:not(.letter-popup)");
  if (!("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("in"));
    return;
  }
  if (revealObserver) return;
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("in");
    });
  }, { threshold: 0.12 });
  targets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 4) * 90 + "ms";
    revealObserver.observe(el);
  });
}