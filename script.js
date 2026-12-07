// ==========================================================================
// Dark / Light rejim boshqaruvi
// ==========================================================================
const THEME_STORAGE_KEY = "solar-kino-theme";
const rootEl = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");
const themeLabelEl = document.getElementById("theme-label");

function applyTheme(theme) {
  const isDark = theme === "dark";
  rootEl.setAttribute("data-theme", theme);

  if (themeToggleBtn) {
    themeToggleBtn.setAttribute("aria-pressed", String(isDark));
  }
  if (themeLabelEl) {
    themeLabelEl.textContent = isDark ? "Yorug'" : "Tungi";
  }
}

function initTheme() {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    savedTheme = null;
  }

  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  } else {
    applyTheme("dark");
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const current = rootEl.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // localStorage cheklangan muhitda xatoni e'tiborsiz qoldirish
    }
  });
}

initTheme();

// Tadbir sanasi: 2026-yil 10-dekabr, soat 09:00 (10-dekabr kino kuni)
const TARGET_DATE = new Date("2026-12-10T09:00:00").getTime();

const elements = {
  label: document.getElementById("countdown-label"),
  days: document.getElementById("cd-days"),
  hours: document.getElementById("cd-hours"),
  minutes: document.getElementById("cd-minutes"),
  seconds: document.getElementById("cd-seconds"),
};

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const previousValues = {
  days: null,
  hours: null,
  minutes: null,
  seconds: null,
};

function padTwo(value) {
  return String(value).padStart(2, "0");
}

function triggerTickAnimation(valueEl) {
  if (!valueEl || reducedMotionQuery.matches) return;

  const card = valueEl.closest(".countdown-card");
  if (!card) return;

  card.classList.remove("is-ticking");
  // Animatsiyani har yangilanishda qayta ishga tushirish
  void card.offsetWidth;
  card.classList.add("is-ticking");
}

function updateUnit(key, nextValue) {
  const el = elements[key];
  if (!el) return;

  const formatted = padTwo(nextValue);
  if (previousValues[key] !== formatted) {
    el.textContent = formatted;
    if (previousValues[key] !== null) {
      triggerTickAnimation(el);
    }
    previousValues[key] = formatted;
  }
}

let timerId = null;

function updateCountdown() {
  const now = Date.now();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    updateUnit("days", 0);
    updateUnit("hours", 0);
    updateUnit("minutes", 0);
    updateUnit("seconds", 0);

    if (elements.label) {
      elements.label.textContent = "10-dekabr kino kuni boshlandi!";
    }
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  updateUnit("days", days);
  updateUnit("hours", hours);
  updateUnit("minutes", minutes);
  updateUnit("seconds", seconds);
}

updateCountdown();
timerId = setInterval(updateCountdown, 1000);

// ==========================================================================
// Kino studiyasiga mos aylanib yuruvchi 20 ta zar (shu'la, g'altak, boke)
// ==========================================================================
function initHeroCinemaParticles() {
  const container = document.getElementById("hero-particles");
  if (!container) return;

  const PARTICLE_COUNT = 20;
  const fragment = document.createDocumentFragment();

  // type: "flare" (4 qirrali kino shu'lasi), "reel" (kino halqasi), "bokeh" (boke nuqtasi)
  const presets = [
    { x: 9, y: 18, size: 15, type: "flare", opacity: 0.62, blur: 0, orbit: 22 },
    { x: 22, y: 34, size: 14, type: "bokeh", opacity: 0.42, blur: 0.5, orbit: 26 },
    { x: 35, y: 14, size: 22, type: "reel", opacity: 0.54, blur: 0, orbit: 20 },
    { x: 48, y: 28, size: 12, type: "bokeh", opacity: 0.44, blur: 0.4, orbit: 28 },
    { x: 62, y: 16, size: 14, type: "flare", opacity: 0.64, blur: 0, orbit: 22 },
    { x: 76, y: 24, size: 16, type: "bokeh", opacity: 0.38, blur: 0.6, orbit: 30 },
    { x: 88, y: 19, size: 20, type: "reel", opacity: 0.52, blur: 0, orbit: 24 },
    { x: 14, y: 62, size: 13, type: "bokeh", opacity: 0.42, blur: 0.5, orbit: 26 },
    { x: 28, y: 78, size: 14, type: "flare", opacity: 0.58, blur: 0, orbit: 20 },
    { x: 42, y: 54, size: 10, type: "bokeh", opacity: 0.5, blur: 0, orbit: 24 },
    { x: 56, y: 72, size: 21, type: "reel", opacity: 0.5, blur: 0, orbit: 22 },
    { x: 69, y: 46, size: 15, type: "flare", opacity: 0.6, blur: 0, orbit: 24 },
    { x: 82, y: 64, size: 12, type: "bokeh", opacity: 0.45, blur: 0.4, orbit: 28 },
    { x: 92, y: 48, size: 13, type: "flare", opacity: 0.56, blur: 0, orbit: 18 },
    { x: 8, y: 42, size: 19, type: "reel", opacity: 0.5, blur: 0, orbit: 22 },
    { x: 33, y: 44, size: 8, type: "bokeh", opacity: 0.56, blur: 0, orbit: 20 },
    { x: 52, y: 86, size: 14, type: "flare", opacity: 0.56, blur: 0, orbit: 22 },
    { x: 74, y: 84, size: 14, type: "bokeh", opacity: 0.4, blur: 0.5, orbit: 26 },
    { x: 64, y: 31, size: 20, type: "reel", opacity: 0.52, blur: 0, orbit: 22 },
    { x: 86, y: 82, size: 14, type: "flare", opacity: 0.58, blur: 0, orbit: 24 },
  ];

  presets.slice(0, PARTICLE_COUNT).forEach((item, i) => {
    const mote = document.createElement("span");
    mote.className = `cinema-mote cinema-mote--${item.type}`;

    const duration = (8 + (i % 5) * 1.6).toFixed(1);
    const delay = (-1 * ((i * 1.4) % 10)).toFixed(1);
    const glow = item.type === "bokeh" ? Math.round(item.size * 1.8) : Math.round(item.size * 1.4);
    const spinEnd = i % 2 === 0 ? "360deg" : "-360deg";

    mote.style.width = `${item.size}px`;
    mote.style.height = `${item.size}px`;
    mote.style.left = `${item.x}%`;
    mote.style.top = `${item.y}%`;
    mote.style.setProperty("--mote-opacity", String(item.opacity));
    mote.style.setProperty("--mote-duration", `${duration}s`);
    mote.style.setProperty("--mote-delay", `${delay}s`);
    mote.style.setProperty("--mote-glow", `${glow}px`);
    mote.style.setProperty("--mote-blur", `${item.blur}px`);
    mote.style.setProperty("--orbit-r", `${item.orbit}px`);
    mote.style.setProperty("--spin-end", spinEnd);

    fragment.appendChild(mote);
  });

  container.appendChild(fragment);
}

initHeroCinemaParticles();

// ==========================================================================
// Kinoga yozilish formasi boshqaruvi
// ==========================================================================
function initBookingForm() {
  const form = document.getElementById("booking-form");
  const movieSelect = document.getElementById("movie-select");
  const fullNameInput = document.getElementById("full-name");
  const phoneInput = document.getElementById("phone-number");
  const feedbackEl = document.getElementById("booking-feedback");

  if (!form || !movieSelect || !fullNameInput || !phoneInput || !feedbackEl) return;

  function showFeedback(type, contentBuilder) {
    feedbackEl.className = `booking-feedback ${type === "success" ? "is-success" : "is-error"}`;
    feedbackEl.replaceChildren();
    contentBuilder(feedbackEl);
    feedbackEl.hidden = false;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const movie = movieSelect.value.trim();
    const fullName = fullNameInput.value.trim();
    const phone = phoneInput.value.trim();
    const digitCount = phone.replace(/\D/g, "").length;

    if (!movie) {
      showFeedback("error", (el) => {
        el.textContent = "Iltimos, avval qaysi kinoga tushishingizni tanlang.";
      });
      movieSelect.focus();
      return;
    }

    if (fullName.length < 3) {
      showFeedback("error", (el) => {
        el.textContent = "Iltimos, ism va familiyangizni to'liq kiriting.";
      });
      fullNameInput.focus();
      return;
    }

    if (digitCount < 9) {
      showFeedback("error", (el) => {
        el.textContent = "Iltimos, to'g'ri telefon raqam kiriting (masalan: +998 90 123 45 67).";
      });
      phoneInput.focus();
      return;
    }

    showFeedback("success", (el) => {
      const title = document.createElement("strong");
      title.textContent = "Arizangiz qabul qilindi!";
      el.appendChild(title);

      el.appendChild(document.createElement("br"));
      el.appendChild(document.createTextNode(`Film: ${movie}`));
      el.appendChild(document.createElement("br"));
      el.appendChild(document.createTextNode(`Mijoz: ${fullName} (${phone})`));
    });

    launchFireworks();
    form.reset();
  });
}

// ==========================================================================
// Kinoga yozilganda otiladigan bayramona salyut effekti
// ==========================================================================
const launchFireworks = (() => {
  const canvas = document.getElementById("fireworks-canvas");
  if (!canvas) return () => {};

  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};

  const colors = ["#ff6b00", "#ff9447", "#ffb703", "#ffe066", "#fff3e0", "#fb5607"];
  let sparks = [];
  let animationFrameId = null;
  const scheduledTimeouts = [];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createBurst(cx, cy, count) {
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 2.4 + Math.random() * 5.2;
      sparks.push({
        x: cx,
        y: cy,
        prevX: cx,
        prevY: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.8 + Math.random() * 2.1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: 0.013 + Math.random() * 0.012,
      });
    }
  }

  function renderFrame() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const nextSparks = [];
    for (let i = 0; i < sparks.length; i += 1) {
      const s = sparks[i];
      s.prevX = s.x;
      s.prevY = s.y;
      s.vx *= 0.97;
      s.vy = s.vy * 0.97 + 0.09;
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= s.decay;

      if (s.alpha <= 0.02) continue;

      ctx.save();
      ctx.globalAlpha = s.alpha;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.radius;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(s.prevX, s.prevY);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      nextSparks.push(s);
    }

    sparks = nextSparks;
    if (sparks.length > 0) {
      animationFrameId = requestAnimationFrame(renderFrame);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      animationFrameId = null;
    }
  }

  return function triggerFireworks() {
    if (reducedMotionQuery.matches) return;

    resizeCanvas();
    while (scheduledTimeouts.length > 0) {
      clearTimeout(scheduledTimeouts.pop());
    }

    const w = window.innerWidth;
    const h = window.innerHeight;
    const bursts = [
      { delay: 0, x: w * 0.5, y: h * 0.34, count: 46 },
      { delay: 240, x: w * 0.28, y: h * 0.28, count: 40 },
      { delay: 460, x: w * 0.72, y: h * 0.26, count: 40 },
      { delay: 760, x: w * 0.38, y: h * 0.42, count: 36 },
      { delay: 1020, x: w * 0.64, y: h * 0.38, count: 42 },
    ];

    bursts.forEach((b) => {
      const id = setTimeout(() => {
        createBurst(b.x, b.y, b.count);
        if (animationFrameId === null) {
          animationFrameId = requestAnimationFrame(renderFrame);
        }
      }, b.delay);
      scheduledTimeouts.push(id);
    });
  };
})();

initBookingForm();
