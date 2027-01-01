/* =========================================================
   EASY SETTINGS: you can safely edit the values in this block
   ========================================================= */
const SETTINGS = {
  weddingDateTime: "2027-02-02T20:00:00+05:30", // year-month-day T 24h time, +05:30 = IST
  musicFile: "assets/mehndi-te-vavi.mp3",       // your MP3; the name must match exactly
  fadeSeconds: 3,                               // fade-out before the song repeats
  petals: 22                                    // number of falling petals (0 = none)
};
/* ================= end of easy settings ================= */

document.documentElement.classList.add("js");

/* ---------- Gentle reveal on scroll ---------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); observer.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -5% 0px" });
  reveals.forEach(el => observer.observe(el));
} else {
  reveals.forEach(el => el.classList.add("is-visible"));
}

/* ---------- Countdown ---------- */
const target = new Date(SETTINGS.weddingDateTime).getTime();
function updateCountdown() {
  const left = target - Date.now();
  if (left <= 0) {
    document.getElementById("countdown").hidden = true;
    document.getElementById("countdown-message").textContent =
      left > -864e5 ? "The celebrations are here!" : "Thank you for your love and blessings.";
    return;
  }
  const s = Math.floor(left / 1000);
  const parts = { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 };
  for (const id in parts) document.getElementById(id).textContent = String(parts[id]).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ---------- Falling marigold and rose petals ---------- */
const petalBox = document.getElementById("petals");
const colours = ["#f29a1f", "#f6b92b", "#c8394a", "#e4707c"];
const count = innerWidth < 720 ? Math.round(SETTINGS.petals * 0.7) : SETTINGS.petals;
for (let i = 0; i < count; i++) {
  const petal = document.createElement("span");
  const size = 9 + Math.random() * 9;
  const time = 9 + Math.random() * 9;
  petal.className = "petal";
  petal.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size}px;opacity:.8;animation-duration:${time}s;animation-delay:${-Math.random() * time / 2}s`;
  const leaf = document.createElement("i");
  leaf.style.background = colours[i % colours.length];
  leaf.style.animationDuration = `${2 + Math.random() * 2}s`;
  petal.appendChild(leaf);
  petalBox.appendChild(petal);
}

/* ---------- Music: starts by itself ----------
   Many phones block sound until the visitor touches the page.
   If blocked, the song starts on their first tap. */
const audio = document.getElementById("weddingAudio");
const gestures = ["click", "touchend", "pointerup", "keydown"];

function startMusic() {
  audio.play().then(() => gestures.forEach(g => removeEventListener(g, startMusic, true)))
              .catch(() => {});
}
gestures.forEach(g => addEventListener(g, startMusic, true));
audio.src = SETTINGS.musicFile;
startMusic();

// Soft fade-out before each repeat (iPhones ignore this)
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  audio.volume = Math.max(0, Math.min(1, (audio.duration - audio.currentTime) / SETTINGS.fadeSeconds));
});

// Stop when the visitor switches app or tab, continue when they return
let resume = false;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { resume = !audio.paused; audio.pause(); }
  else if (resume) startMusic();
});
