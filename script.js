/* =========================================================
   0. LIVE EMBED & FULL-SCREEN LINKS (PDF, SLIDES, WEB & YOUTUBE)
   ========================================================= */
const PAPER_VIEW_URL =
  "https://drive.google.com/file/d/1rrJvQuBhHa0GqjdRnY9JiGt7oGYF3RTr/view?usp=sharing";
const PAPER_EMBED_URL =
  "https://drive.google.com/file/d/1rrJvQuBhHa0GqjdRnY9JiGt7oGYF3RTr/preview";

const SLIDES_VIEW_URL =
  "https://docs.google.com/presentation/d/1EH2YalaU1NFAsfTByjYxtlrLTFfhAau4/edit?usp=sharing&ouid=104728454788439877616&rtpof=true&sd=true";
const SLIDES_EMBED_URL =
  "https://drive.google.com/file/d/1EH2YalaU1NFAsfTByjYxtlrLTFfhAau4/preview";

const LIVE_WEB_URL =
  "https://s25101320-anxiangxin.github.io/web-design-in-te/";

const WEB_DESIGN_VIDEOS = [
  {
    label: "Video 1: UI/UX & Web Concepts (9m)",
    title: "Every UI/UX Concept Explained in Under 10 Minutes — Kole Jain",
    summary:
      "Covers affordances & signifiers, visual hierarchy, grids & spacing, typography, color theory, dark mode, feedback states, and micro-interactions.",
    watchUrl: "https://www.youtube.com/watch?v=EcbgbKtOELY",
    embedUrl: "https://www.youtube.com/embed/EcbgbKtOELY",
  },
  {
    label: "Video 2: Layout, Color & Type (7m)",
    title: "Give Me 7 Minutes & Your Web Design Skills Will Take Off — Self-Made Web Designer",
    summary:
      "Breaks down the three core pillars of web design: layout & visual hierarchy, color accessibility & contrast, and readable typography.",
    watchUrl: "https://www.youtube.com/watch?v=1NTKwpAVcHg",
    embedUrl: "https://www.youtube.com/embed/1NTKwpAVcHg",
  },
];

/* =========================================================
   1. SHARED HELPERS (TOAST & MODAL SHELL)
   ========================================================= */
const modalOverlay = document.getElementById("modal-overlay");
const modalBox = document.getElementById("modal-box");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const modalClose = document.getElementById("modal-close");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function openModal(title, htmlContent, wide = false) {
  modalTitle.textContent = title;
  modalBody.innerHTML = htmlContent;
  modalBox.classList.toggle("modal-wide", wide);
  modalOverlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalOverlay.hidden = true;
  modalBox.classList.remove("modal-wide");
  modalBody.innerHTML = "";
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalOverlay.hidden) closeModal();
});

/* =========================================================
   2. 4-MODE THEME SWITCHER (MORNING / SUNSET / NIGHT / AUTO)
   ========================================================= */
const themeButtons = document.querySelectorAll(".theme-btn");
const THEME_KEY = "web_design_theme_v1";

function resolveAutoTheme() {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 17) return "morning";
  if (hour >= 17 && hour < 20) return "sunset";
  return "night";
}

function applyTheme(mode, notify = false) {
  const actualTheme = mode === "auto" ? resolveAutoTheme() : mode;
  document.documentElement.setAttribute("data-theme", actualTheme);
  localStorage.setItem(THEME_KEY, mode);

  themeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeMode === mode);
  });

  if (notify) {
    const label =
      mode === "auto"
        ? `Auto Mode (${actualTheme})`
        : `${mode.charAt(0).toUpperCase() + mode.slice(1)} Mode`;
    showToast(`Switched to ${label}`);
  }
}

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeMode, true));
});

/* =========================================================
   3. LIVE ACCENT COLOR PICKER
   ========================================================= */
const swatches = document.querySelectorAll(".swatch");
const ACCENT_KEY = "web_design_accent_v1";

function hexToRgba(color, alpha) {
  const clean = color.trim().replace("#", "");
  if (clean.length === 6) {
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return `rgba(45, 212, 191, ${alpha})`;
}

function applyAccent(hex, notify = false) {
  document.documentElement.style.setProperty("--accent", hex);
  document.documentElement.style.setProperty("--accent-soft", hexToRgba(hex, 0.16));
  localStorage.setItem(ACCENT_KEY, hex);

  swatches.forEach((sw) => {
    sw.classList.toggle("active", sw.dataset.accent.toLowerCase() === hex.toLowerCase());
  });

  if (notify) showToast("Accent color updated");
}

swatches.forEach((sw) => {
  sw.addEventListener("click", () => applyAccent(sw.dataset.accent, true));
});

/* =========================================================
   4. PROFILE DATA & EDIT INFO MODAL (WITH AUTO-SAVE)
   ========================================================= */
const PROFILE_KEY = "web_design_profile_v1";

const defaultProfile = {
  titleMain: "The Foundations of Web Design:",
  titleHighlight: "Balancing Aesthetics, Responsive Systems, and User Experience",
  name: "Marianne Albarina",
  zhName: "(安向欣)",
  role: "Information Management Student",
  id: "s25101320",
  email: "s25101320@stu.edu.tw",
  abstract:
    "This project examines how contemporary web design unites visual clarity with measurable front-end engineering. By combining modular typography, responsive CSS Grid layouts, WCAG 2.2 color tokens, Core Web Vitals optimization, and cursor-reactive feedback, it demonstrates how aesthetics and usability reinforce one another.",
};

let profile = loadProfile();

function loadProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROFILE_KEY));
    return saved ? { ...defaultProfile, ...saved } : { ...defaultProfile };
  } catch {
    return { ...defaultProfile };
  }
}

function renderProfile() {
  const titleEl = document.getElementById("project-title");
  titleEl.textContent = "";
  titleEl.append(document.createTextNode(profile.titleMain + " "));
  const gradSpan = document.createElement("span");
  gradSpan.className = "gradient-text";
  gradSpan.textContent = profile.titleHighlight;
  titleEl.append(gradSpan);

  const nameEl = document.getElementById("profile-name");
  nameEl.textContent = "";
  nameEl.append(document.createTextNode(profile.name + " "));
  if (profile.zhName.trim()) {
    const zhSpan = document.createElement("span");
    zhSpan.className = "zh-name";
    zhSpan.textContent = profile.zhName;
    nameEl.append(zhSpan);
  }

  document.getElementById("profile-role").textContent = profile.role;
  document.getElementById("profile-id").textContent = profile.id;
  document.getElementById("crumb-id").textContent = profile.id;
  document.getElementById("profile-email").textContent = profile.email;
  document.getElementById("project-abstract").textContent = profile.abstract;

  const fallbackSpan = document.querySelector("#profile-avatar span");
  if (fallbackSpan) {
    const initials = profile.name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join("");
    fallbackSpan.textContent = initials || "MA";
  }
}

function escapeAttr(str) {
  return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

document.getElementById("edit-profile-btn").addEventListener("click", () => {
  openModal(
    "Edit Student & Project Info",
    `
    <form id="edit-profile-form" class="form-grid">
      <div class="form-field">
        <label for="f-name">Full Name</label>
        <input id="f-name" type="text" value="${escapeAttr(profile.name)}" required />
      </div>
      <div class="form-field">
        <label for="f-zh">Chinese / Secondary Name</label>
        <input id="f-zh" type="text" value="${escapeAttr(profile.zhName)}" />
      </div>
      <div class="form-field">
        <label for="f-role">Role / Department</label>
        <input id="f-role" type="text" value="${escapeAttr(profile.role)}" />
      </div>
      <div class="form-field">
        <label for="f-id">Student ID</label>
        <input id="f-id" type="text" value="${escapeAttr(profile.id)}" required />
      </div>
      <div class="form-field">
        <label for="f-email">Email Address</label>
        <input id="f-email" type="email" value="${escapeAttr(profile.email)}" required />
      </div>
      <div class="form-field">
        <label for="f-abstract">Abstract</label>
        <textarea id="f-abstract" required>${escapeAttr(profile.abstract)}</textarea>
      </div>
      <div class="modal-actions">
        <button type="submit" class="primary-btn">Save Changes</button>
        <button type="button" id="reset-profile-btn" class="secondary-btn">Reset Default</button>
      </div>
    </form>
    `
  );

  document.getElementById("edit-profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    profile.name = document.getElementById("f-name").value.trim() || defaultProfile.name;
    profile.zhName = document.getElementById("f-zh").value.trim();
    profile.role = document.getElementById("f-role").value.trim() || defaultProfile.role;
    profile.id = document.getElementById("f-id").value.trim() || defaultProfile.id;
    profile.email = document.getElementById("f-email").value.trim() || defaultProfile.email;
    profile.abstract = document.getElementById("f-abstract").value.trim() || defaultProfile.abstract;

    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    renderProfile();
    closeModal();
    showToast("Profile updated & saved!");
  });

  document.getElementById("reset-profile-btn").addEventListener("click", () => {
    profile = { ...defaultProfile };
    localStorage.removeItem(PROFILE_KEY);
    renderProfile();
    closeModal();
    showToast("Restored default student info");
  });
});

/* =========================================================
   5. COPY EMAIL & COPY PAGE TITLE
   ========================================================= */
async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    showToast(`Copied: ${text}`);
  }
}

document.getElementById("copy-email-btn").addEventListener("click", () => {
  copyText(profile.email, `Copied ${profile.email}`);
});

document.getElementById("share-btn").addEventListener("click", () => {
  copyText(
    `${profile.titleMain} ${profile.titleHighlight} — ${profile.name} (${profile.id})`,
    "Copied page title & citation!"
  );
});

/* =========================================================
   6. INITIALIZE SAVED PREFERENCES ON LOAD
   ========================================================= */
applyTheme(localStorage.getItem(THEME_KEY) || "night");
applyAccent(localStorage.getItem(ACCENT_KEY) || "#2dd4bf");
renderProfile();

/* =========================================================
   7. EASED CURSOR SPOTLIGHT & REACTIVE AURORA DOT CANVAS
   ========================================================= */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const auroraCanvas = document.getElementById("aurora-canvas");
const auroraCtx = auroraCanvas.getContext("2d");

const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };
const smooth = { x: mouse.x, y: mouse.y };

function resizeCanvas() {
  auroraCanvas.width = window.innerWidth;
  auroraCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

window.addEventListener("pointermove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  if (!mouse.active) {
    mouse.active = true;
    document.body.classList.add("pointer-active");
  }
});

window.addEventListener("pointerleave", () => {
  mouse.active = false;
  document.body.classList.remove("pointer-active");
});

function animateAurora() {
  smooth.x += (mouse.x - smooth.x) * 0.14;
  smooth.y += (mouse.y - smooth.y) * 0.14;

  document.documentElement.style.setProperty("--mouse-x", `${smooth.x}px`);
  document.documentElement.style.setProperty("--mouse-y", `${smooth.y}px`);

  auroraCtx.clearRect(0, 0, auroraCanvas.width, auroraCanvas.height);

  if (mouse.active && !prefersReducedMotion) {
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#2dd4bf";
    const gap = 36;
    const radius = 190;
    const startX = Math.max(0, Math.floor((smooth.x - radius) / gap) * gap);
    const endX = Math.min(auroraCanvas.width, smooth.x + radius);
    const startY = Math.max(0, Math.floor((smooth.y - radius) / gap) * gap);
    const endY = Math.min(auroraCanvas.height, smooth.y + radius);

    for (let x = startX; x <= endX; x += gap) {
      for (let y = startY; y
