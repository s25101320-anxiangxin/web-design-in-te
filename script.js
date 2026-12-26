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
      for (let y = startY; y <= endY; y += gap) {
        const dist = Math.hypot(x - smooth.x, y - smooth.y);
        if (dist < radius) {
          const strength = 1 - dist / radius;
          auroraCtx.beginPath();
          auroraCtx.arc(x, y, 1.3 + strength * 2.2, 0, Math.PI * 2);
          auroraCtx.fillStyle = hexToRgba(accent, strength * 0.55);
          auroraCtx.fill();
        }
      }
    }
  }

  requestAnimationFrame(animateAurora);
}

if (!prefersReducedMotion) {
  requestAnimationFrame(animateAurora);
}

/* =========================================================
   8. 3D MAGNETIC TILT & HOLOGRAPHIC SHEEN ON HYPERLINK CARDS
   ========================================================= */
document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    card.style.setProperty("--card-x", `${px}px`);
    card.style.setProperty("--card-y", `${py}px`);

    if (prefersReducedMotion) return;

    const rotateY = (px / rect.width - 0.5) * 14;
    const rotateX = (py / rect.height - 0.5) * -14;
    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});

/* =========================================================
   9. ALL 5 INTERACTIVE RESOURCE MODALS
   ========================================================= */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// --- Modal 1: FULL PAPER (Live Embedded PDF Viewer) ---
function openPaperModal() {
  openModal(
    "Full Research Paper — The Foundations of Web Design (PDF)",
    `
    <div class="viewer-toolbar">
      <span class="badge-subtle">6-Page Research Paper &bull; ${escapeHtml(profile.name)} (${escapeHtml(profile.id)})</span>
      <div class="modal-actions">
        <a class="primary-btn" href="${PAPER_VIEW_URL}" target="_blank" rel="noopener">Open Full Screen &#8599;</a>
        <button type="button" id="copy-apa-btn" class="secondary-btn">Copy APA Citation</button>
      </div>
    </div>

    <div class="embed-frame-wrap">
      <iframe
        class="embed-frame"
        src="${PAPER_EMBED_URL}"
        title="The Foundations of Web Design Research Paper PDF"
        allow="autoplay"
        loading="lazy"
      ></iframe>
    </div>
    `,
    true
  );

  document.getElementById("copy-apa-btn").addEventListener("click", () => {
    const apa = `${profile.name} (${new Date().getFullYear()}). ${profile.titleMain} ${profile.titleHighlight}. Department of Information Management (${profile.id}).`;
    copyText(apa, "Copied APA citation!");
  });
}

// --- Modal 2: VIDEO (Embedded YouTube Web Design Explainer Videos) ---
function openVideoModal() {
  let activeIdx = 0;

  openModal(
    "Web Design Concept Videos (YouTube)",
    `
    <div class="viewer-toolbar">
      <div class="modal-actions" id="video-tabs">
        ${WEB_DESIGN_VIDEOS.map(
          (v, idx) =>
            `<button type="button" class="${idx === 0 ? "primary-btn" : "secondary-btn"}" data-video-idx="${idx}">${escapeHtml(v.label)}</button>`
        ).join("")}
      </div>
      <a id="yt-watch-link" class="secondary-btn" href="${WEB_DESIGN_VIDEOS[0].watchUrl}" target="_blank" rel="noopener">Open on YouTube &#8599;</a>
    </div>

    <div class="embed-frame-wrap">
      <iframe
        id="yt-player-frame"
        class="embed-frame"
        src="${WEB_DESIGN_VIDEOS[0].embedUrl}"
        title="${escapeAttr(WEB_DESIGN_VIDEOS[0].title)}"
        referrerpolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
        loading="lazy"
      ></iframe>
    </div>

    <div class="modal-panel">
      <h4 id="yt-video-title">${escapeHtml(WEB_DESIGN_VIDEOS[0].title)}</h4>
      <p id="yt-video-summary" style="font-size:0.88rem;color:var(--text-muted);">${escapeHtml(WEB_DESIGN_VIDEOS[0].summary)}</p>
    </div>
    `,
    true
  );

  const frame = document.getElementById("yt-player-frame");
  const titleEl = document.getElementById("yt-video-title");
  const summaryEl = document.getElementById("yt-video-summary");
  const watchLink = document.getElementById("yt-watch-link");
  const tabBtns = document.querySelectorAll("#video-tabs button");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.videoIdx);
      if (idx === activeIdx) return;
      activeIdx = idx;

      const selected = WEB_DESIGN_VIDEOS[idx];
      frame.src = selected.embedUrl;
      frame.title = selected.title;
      titleEl.textContent = selected.title;
      summaryEl.textContent = selected.summary;
      watchLink.href = selected.watchUrl;

      tabBtns.forEach((b, i) => {
        b.className = i === idx ? "primary-btn" : "secondary-btn";
      });
    });
  });
}

// --- Modal 3: SLIDE (Live Embedded 16-Slide PPT Viewer) ---
function openSlideModal() {
  openModal(
    "Presentation Deck — The Foundations of Web Design (16 Slides)",
    `
    <div class="viewer-toolbar">
      <span class="badge-subtle">16-Slide Interactive Deck &bull; Night Mode Edition</span>
      <div class="modal-actions">
        <a class="primary-btn" href="${SLIDES_VIEW_URL}" target="_blank" rel="noopener">Open in Google Slides &#8599;</a>
      </div>
    </div>

    <div class="embed-frame-wrap">
      <iframe
        class="embed-frame"
        src="${SLIDES_EMBED_URL}"
        title="The Foundations of Web Design 16-Slide Presentation"
        allowfullscreen
        loading="lazy"
      ></iframe>
    </div>
    `,
    true
  );
}

// --- Modal 4: LINK OF WEB (Live Website URL + Interactive CSS Sandbox) ---
function openWebLabModal() {
  openModal(
    "Link of Web — Live Website & Interactive Lab",
    `
    <div class="modal-panel">
      <h4>Live Published Website</h4>
      <p style="word-break:break-all;">
        <a href="${LIVE_WEB_URL}" target="_blank" rel="noopener" style="color:var(--accent);text-decoration:underline;">${LIVE_WEB_URL}</a>
      </p>
      <div class="modal-actions">
        <a class="primary-btn" href="${LIVE_WEB_URL}" target="_blank" rel="noopener">Open Live Website &#8599;</a>
        <button type="button" id="copy-live-web-btn" class="secondary-btn">Copy Website Link</button>
      </div>
    </div>

    <div class="lab-grid">
      <div class="modal-panel">
        <h4>Adjust Design Tokens Live</h4>
        <div class="form-field">
          <label for="lab-radius">Border Radius: <strong id="val-radius">18px</strong></label>
          <input id="lab-radius" type="range" min="0" max="36" value="18" />
        </div>
        <div class="form-field">
          <label for="lab-glow">Glow Intensity: <strong id="val-glow">24px</strong></label>
          <input id="lab-glow" type="range" min="0" max="48" value="24" />
        </div>
        <div class="form-field">
          <label for="lab-tilt">3D Tilt Angle: <strong id="val-tilt">6deg</strong></label>
          <input id="lab-tilt" type="range" min="-15" max="15" value="6" />
        </div>
        <button type="button" id="copy-lab-css" class="primary-btn">Copy CSS Snippet</button>
      </div>

      <div class="lab-preview">
        <div id="lab-card" class="lab-demo-card">
          <span class="eyebrow">LIVE COMPONENT</span>
          <h4 style="margin:8px 0 6px;color:var(--text);">Glassmorphic Card</h4>
          <p style="font-size:0.84rem;color:var(--text-muted);">Drag the sliders to test visual hierarchy, depth, and motion tokens in real time.</p>
        </div>
      </div>
    </div>
    `
  );

  document.getElementById("copy-live-web-btn").addEventListener("click", () => {
    copyText(LIVE_WEB_URL, "Copied live website link!");
  });

  const radiusInput = document.getElementById("lab-radius");
  const glowInput = document.getElementById("lab-glow");
  const tiltInput = document.getElementById("lab-tilt");
  const labCard = document.getElementById("lab-card");

  function updateLab() {
    const r = radiusInput.value;
    const g = glowInput.value;
    const t = tiltInput.value;
    document.getElementById("val-radius").textContent = `${r}px`;
    document.getElementById("val-glow").textContent = `${g}px`;
    document.getElementById("val-tilt").textContent = `${t}deg`;

    labCard.style.borderRadius = `${r}px`;
    labCard.style.boxShadow = `0 12px ${g}px var(--accent-soft)`;
    labCard.style.transform = `perspective(700px) rotateY(${t}deg)`;
  }

  [radiusInput, glowInput, tiltInput].forEach((el) => el.addEventListener("input", updateLab));
  updateLab();

  document.getElementById("copy-lab-css").addEventListener("click", () => {
    const css = `.card {\n  border-radius: ${radiusInput.value}px;\n  box-shadow: 0 12px ${glowInput.value}px var(--accent-soft);\n  transform: perspective(700px) rotateY(${tiltInput.value}deg);\n}`;
    copyText(css, "Copied live CSS snippet!");
  });
}

// --- Modal 5: QUESTIONS (12 Interactive Click-to-Reveal Web Design Q&As) ---
const QA_KEY = "web_design_qa_v3";

const defaultQuestions = [
  {
    id: "q1",
    topic: "HCI & UX",
    question: "Why isn't web design just about making a page look visually attractive?",
    answer:
      "Effective web design unites visual craft with human-computer interaction (HCI), information architecture, and front-end engineering. Grounded in Norman's affordances, Nielsen's heuristics, and Krug's usability principles, visual clarity directly reduces cognitive load and builds user trust.",
  },
  {
    id: "q2",
    topic: "HCI & UX",
    question: "What is the difference between UI (User Interface) and UX (User Experience)?",
    answer:
      "UI focuses on the tangible visual and interactive surfaces—buttons, typography, color palettes, spacing, and icons—while UX covers the overall journey: how intuitive, efficient, accessible, and satisfying it feels for a user to accomplish a goal.",
  },
  {
    id: "q3",
    topic: "HCI & UX",
    question: "How do Don Norman's affordances and signifiers guide users on a webpage?",
    answer:
      "An affordance is an action an element makes possible (like a button being clickable), while a signifier is the visual cue that communicates it (such as elevation, borders, hover glows, or cursor changes). Strong signifiers remove guesswork so users never have to stop and think.",
  },
  {
    id: "q4",
    topic: "Typography",
    question: "Why do web readers scan in F-patterns and Z-patterns instead of reading every word?",
    answer:
      "Eye-tracking research shows visitors scan for quick anchors before committing to reading. Text-heavy layouts follow an F-pattern (scanning across headings and down the left edge), while visual hero sections follow a Z-pattern (top-left logo, across the navbar, diagonally to the headline, and down to the call to action).",
  },
  {
    id: "q5",
    topic: "Typography",
    question: "What is a modular typographic scale (such as 1.25×), and why does it help hierarchy?",
    answer:
      "A modular scale multiplies a base font size (like 16px) by a consistent ratio (such as 1.25×) to generate harmonious sizes for H3, H2, and H1 headings. Paired with CSS clamp(), it creates unmistakable visual hierarchy that scales smoothly across every screen size.",
  },
  {
    id: "q6",
    topic: "Typography",
    question: "Why should body paragraphs stay between 60–75 characters per line (ch) with 1.60–1.75 line height?",
    answer:
      "Lines that are too wide force the eye to travel too far and lose its place on the return sweep, while overly narrow lines break reading rhythm. Keeping copy around 60–75ch with generous 1.60–1.75 line height maximizes reading comfort and comprehension.",
  },
  {
    id: "q7",
    topic: "Responsive Grids",
    question: "What are Ethan Marcotte's three foundational pillars of Responsive Web Design?",
    answer:
      "Responsive Web Design rests on three technical pillars: fluid proportional grids (using percentages or fractional units instead of fixed pixels), flexible images and media that scale within their containers, and CSS media queries that adapt layouts across mobile, tablet, and desktop breakpoints.",
  },
  {
    id: "q8",
    topic: "Responsive Grids",
    question: "When should a web designer choose CSS Grid versus Flexbox?",
    answer:
      "Use CSS Grid for two-dimensional macro page architecture—controlling both rows and columns at once (like asymmetric Bento layouts and multi-column card docks). Use Flexbox for one-dimensional micro-alignment inside components such as navigation bars, button rows, and badges.",
  },
  {
    id: "q9",
    topic: "WCAG 2.2",
    question: "What do the four POUR principles in W3C WCAG 2.2 stand for?",
    answer:
      "POUR stands for Perceivable (content is visible or audible to all senses), Operable (navigable by keyboard, mouse, or touch without traps), Understandable (clear language and predictable controls), and Robust (clean semantic HTML that works reliably with assistive technologies).",
  },
  {
    id: "q10",
    topic: "WCAG 2.2",
    question: "What are the minimum color contrast ratios required under WCAG 2.2 Level AA and Level AAA?",
    answer:
      "WCAG 2.2 Level AA requires at least 4.5:1 contrast for standard body text and 3.0:1 for large text (≥18pt or ≥14pt bold) and UI components. Level AAA raises the bar to 7.0:1 for enhanced readability—paired with visible :focus-visible keyboard outlines and ≥44×44px touch targets.",
  },
  {
    id: "q11",
    topic: "Performance",
    question: "What are Google's three Core Web Vitals (LCP, INP, CLS) and their 'Good' targets?",
    answer:
      "Largest Contentful Paint (LCP ≤ 2.5s) measures loading speed, Interaction to Next Paint (INP ≤ 200ms) measures input responsiveness, and Cumulative Layout Shift (CLS ≤ 0.10) measures visual stability. Optimizing media, reserving aspect-ratio boxes, and deferring non-critical JS keeps all three green.",
  },
  {
    id: "q12",
    topic: "Motion & Future",
    question: "Why should UI animations stick to CSS transform and opacity instead of top, left, or width?",
    answer:
      "Animating transform and opacity runs strictly on the GPU compositor thread, keeping animations smooth at 60fps with zero layout shift (CLS). Animating top, left, width, or margin triggers expensive browser layout reflows on the CPU, causing lag—especially on mobile devices.",
  },
];

function loadQuestions() {
  try {
    const saved = JSON.parse(localStorage.getItem(QA_KEY));
    return Array.isArray(saved) && saved.length ? saved : [...defaultQuestions];
  } catch {
    return [...defaultQuestions];
  }
}

function openQuestionsModal() {
  let items = loadQuestions();
  let activeTopic = "All";
  const revealedIds = new Set();

  openModal(
    "Interactive Web Design Q&A — Click Any Question to Reveal",
    `
    <div class="qa-toolbar">
      <span id="qa-counter" class="badge-subtle">0 / ${items.length} Revealed</span>
      <div class="modal-actions">
        <button type="button" id="qa-toggle-all" class="secondary-btn">Reveal All</button>
        <button type="button" id="qa-show-form-btn" class="primary-btn">+ Add Question</button>
      </div>
    </div>

    <div id="qa-filters" class="qa-filters" role="group" aria-label="Filter questions by topic"></div>

    <div id="qa-list" class="qa-list"></div>

    <div id="qa-add-wrap" class="qa-add-wrap" hidden>
      <form id="qa-form" class="form-grid">
        <div class="form-field">
          <label for="qa-topic">Topic</label>
          <input id="qa-topic" type="text" placeholder="e.g., Typography, WCAG 2.2, CSS Grid" required />
        </div>
        <div class="form-field">
          <label for="qa-input">Question</label>
          <textarea id="qa-input" placeholder="Type a web design question..." required></textarea>
        </div>
        <div class="form-field">
          <label for="qa-answer-input">Answer (optional — hidden until clicked)</label>
          <textarea id="qa-answer-input" placeholder="Leave blank for live class discussion..."></textarea>
        </div>
        <div class="modal-actions">
          <button type="submit" class="primary-btn">Save Question Card</button>
          <button type="button" id="qa-reset-btn" class="secondary-btn">Reset Default 12</button>
        </div>
      </form>
    </div>
    `
  );

  const filtersEl = document.getElementById("qa-filters");
  const listEl = document.getElementById("qa-list");
  const counterEl = document.getElementById("qa-counter");
  const toggleAllBtn = document.getElementById("qa-toggle-all");
  const showFormBtn = document.getElementById("qa-show-form-btn");
  const addWrap = document.getElementById("qa-add-wrap");

  function getVisibleItems() {
    return activeTopic === "All" ? items : items.filter((item) => item.topic === activeTopic);
  }

  function updateStatus() {
    const visible = getVisibleItems();
    const visibleOpenCount = visible.filter((item) => revealedIds.has(item.id)).length;
    counterEl.textContent = `${revealedIds.size} / ${items.length} Revealed`;
    toggleAllBtn.textContent =
      visible.length > 0 && visibleOpenCount === visible.length ? "Hide All" : "Reveal All";
  }

  function renderFilters() {
    const topics = ["All", ...new Set(items.map((item) => item.topic))];
    filtersEl.innerHTML = topics
      .map(
        (topic) => `
        <button
          type="button"
          class="qa-filter-btn ${topic === activeTopic ? "active" : ""}"
          data-topic="${escapeAttr(topic)}"
        >${escapeHtml(topic)}</button>`
      )
      .join("");

    filtersEl.querySelectorAll(".qa-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTopic = btn.dataset.topic;
        renderFilters();
        renderQA();
      });
    });
  }

  function renderQA() {
    const visible = getVisibleItems();
    listEl.innerHTML = visible
      .map((item, idx) => {
        const isOpen = revealedIds.has(item.id);
        const num = String(idx + 1).padStart(2, "0");
        return `
        <div class="qa-card ${isOpen ? "open" : ""}" data-qa-id="${escapeAttr(item.id)}">
          <button type="button" class="qa-trigger" aria-expanded="${isOpen}">
            <span class="qa-trigger-left">
              <span class="qa-num">${num}</span>
              <span>
                <span class="eyebrow">${escapeHtml(item.topic)}</span>
                <span class="qa-question-text">${escapeHtml(item.question)}</span>
              </span>
            </span>
            <span class="qa-chevron" aria-hidden="true">+</span>
          </button>
          <div class="qa-answer">
            <span class="qa-answer-label">ANSWER</span>
            <p>${escapeHtml(item.answer)}</p>
          </div>
        </div>`;
      })
      .join("");

    listEl.querySelectorAll(".qa-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const card = trigger.closest(".qa-card");
        const id = card.dataset.qaId;
        const willOpen = !revealedIds.has(id);

        if (willOpen) {
          revealedIds.add(id);
        } else {
          revealedIds.delete(id);
        }

        card.classList.toggle("open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
        updateStatus();
      });
    });

    updateStatus();
  }

  toggleAllBtn.addEventListener("click", () => {
    const visible = getVisibleItems();
    const allOpen = visible.every((item) => revealedIds.has(item.id));
    visible.forEach((item) => {
      if (allOpen) {
        revealedIds.delete(item.id);
      } else {
        revealedIds.add(item.id);
      }
    });
    renderQA();
  });

  showFormBtn.addEventListener("click", () => {
    const isHidden = addWrap.hidden;
    addWrap.hidden = !isHidden;
    showFormBtn.textContent = isHidden ? "Close Form" : "+ Add Question";
    if (isHidden) {
      addWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
      document.getElementById("qa-topic").focus();
    }
  });

  document.getElementById("qa-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const topic = document.getElementById("qa-topic").value.trim() || "Web Design";
    const question = document.getElementById("qa-input").value.trim();
    const answer =
      document.getElementById("qa-answer-input").value.trim() ||
      "Open discussion question — ready to answer live during class Q&A.";
    if (!question) return;

    items.push({
      id: `custom-${Date.now()}`,
      topic,
      question,
      answer,
    });
    localStorage.setItem(QA_KEY, JSON.stringify(items));
    activeTopic = "All";
    e.target.reset();
    addWrap.hidden = true;
    showFormBtn.textContent = "+ Add Question";
    renderFilters();
    renderQA();
    showToast("New interactive Q&A card added!");
  });

  document.getElementById("qa-reset-btn").addEventListener("click", () => {
    items = [...defaultQuestions];
    revealedIds.clear();
    activeTopic = "All";
    localStorage.removeItem(QA_KEY);
    renderFilters();
    renderQA();
    showToast("Restored all 12 Web Design Q&A cards");
  });

  renderFilters();
  renderQA();
}

// Router for all 5 cards + navbar/footer shortcuts
const modalRoutes = {
  paper: openPaperModal,
  video: openVideoModal,
  slide: openSlideModal,
  web: openWebLabModal,
  questions: openQuestionsModal,
};

document.querySelectorAll("[data-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const fn = modalRoutes[btn.dataset.modal];
    if (fn) fn();
  });
});

document.querySelectorAll("[data-open-modal]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const fn = modalRoutes[link.dataset.openModal];
    if (fn) fn();
  });
});

/* =========================================================
   10. COMMAND PALETTE / QUICK SEARCH (CLICK ICON OR CTRL+K)
   ========================================================= */
function openCommandPalette() {
  const actions = [
    { label: "View Full Research Paper (PDF)", hint: "Live PDF", run: openPaperModal },
    { label: "Watch Web Design Videos (YouTube)", hint: "YouTube", run: openVideoModal },
    { label: "View 16-Slide Presentation (PPT)", hint: "Live PPT", run: openSlideModal },
    { label: "Open Link of Web (Live URL & Lab)", hint: "Live Site", run: openWebLabModal },
    { label: "Open Interactive Web Design Q&A (12)", hint: "Q&A", run: openQuestionsModal },
    { label: "Switch to Morning Mode", hint: "Theme", run: () => { closeModal(); applyTheme("morning", true); } },
    { label: "Switch to Sunset Mode", hint: "Theme", run: () => { closeModal(); applyTheme("sunset", true); } },
    { label: "Switch to Night Mode", hint: "Theme", run: () => { closeModal(); applyTheme("night", true); } },
    { label: "Copy Student Email", hint: "Action", run: () => { closeModal(); copyText(profile.email, `Copied ${profile.email}`); } },
  ];

  openModal(
    "Quick Search & Commands (Ctrl+K)",
    `
    <input id="cmd-input" class="cmd-input" type="text" placeholder="Type a command, resource, or theme..." autocomplete="off" />
    <div id="cmd-list" class="cmd-list"></div>
    `
  );

  const input = document.getElementById("cmd-input");
  const list = document.getElementById("cmd-list");

  function renderList(query = "") {
    const q = query.trim().toLowerCase();
    const filtered = actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
    list.innerHTML = filtered
      .map(
        (a, idx) => `
        <button type="button" class="cmd-item" data-cmd-idx="${idx}">
          <span>${escapeHtml(a.label)}</span>
          <span class="badge-subtle">${escapeHtml(a.hint)}</span>
        </button>`
      )
      .join("");

    list.querySelectorAll(".cmd-item").forEach((btn) => {
      btn.addEventListener("click", () => filtered[Number(btn.dataset.cmdIdx)].run());
    });
  }

  renderList();
  input.focus();
  input.addEventListener("input", () => renderList(input.value));
}

document.getElementById("search-btn").addEventListener("click", openCommandPalette);
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openCommandPalette();
  }
});
