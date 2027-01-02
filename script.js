/* =========================================================================
   Gedamo Tesema | Ethiopian Editorial Portfolio Interactions
   ========================================================================= */

const ICONS = {
  robot: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="10" x="4" y="8" rx="2"/><path d="M12 8V4"/><circle cx="12" cy="3" r="1"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/><path d="M2 13h2M20 13h2M7 18v2M17 18v2"/></svg>`,
  megaphone: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
  community: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  weather: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.95 12.65a4 4 0 0 0-5.93-4.13"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/></svg>`,
  payment: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/></svg>`,
  analytics: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  building: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
};

const SKILL_GROUPS = {
  ai: [
    ["Python", "Primary ML language"],
    ["OpenCV", "Vision & YuNet / SFace"],
    ["PyTorch", "Model pipelines"],
    ["YOLO Detection", "Custom training & eval"],
    ["Road Segmentation", "mIoU readiness gates"],
    ["Temporal Tracking", "Behavior & dwell logic"],
    ["FastAPI Inference", "Real-time MJPEG & WS"],
    ["Dataset Validation", "Annotation & splits"],
  ],
  fullstack: [
    ["TypeScript", "Strict end-to-end apps"],
    ["React", "Dashboards & interactive UI"],
    ["Next.js", "App Router web apps"],
    ["Expo / React Native", "Android & cross-platform"],
    ["Vite", "Fast modern bundling"],
    ["Tailwind CSS", "Design systems"],
    ["Three.js", "Interactive 3D digital twins"],
    ["Playwright", "E2E automated testing"],
  ],
  backend: [
    ["Systems Design", "Scalable architecture"],
    ["Software Architecture", "Layered & modular apps"],
    ["Node.js & Express", "Production APIs & tooling"],
    ["GraphQL", "Internal data & reporting"],
    ["MongoDB & SQLite", "Cloud & offline storage"],
    ["Docker Compose", "Containerized deploys"],
    ["Chapa & FinTech", "Payment & bank flows"],
    ["Process Automation", "Community digitization"],
  ],
  iot: [
    ["ESP32 DevKit", "Motors, sensors & WS"],
    ["ESP32-CAM", "Low-latency MJPEG stream"],
    ["HC-SR04 Ultrasonic", "Obstacle radar arrays"],
    ["MPU6050 IMU", "Live pitch & roll tilt"],
    ["DHT11 & BMP280", "Weather telemetry nodes"],
    ["DFPlayer Mini", "UART audio alerts"],
    ["MQTT / WebSockets", "Real-time device sync"],
    ["C++ / Arduino", "Embedded firmware"],
  ],
};

const PROJECTS = [
  {
    id: "campus-patrol-robot",
    title: "Campus Patrol Robot",
    category: ["ai", "iot"],
    badge: "AI / Robotics Flagship",
    icon: "robot",
    tone: "moss",
    featured: true,
    summary:
      "Offline-first autonomous and manual patrol platform combining dual ESP32 boards, FastAPI + OpenCV ML inference, SegFormer road segmentation, offline face matching, a Three.js 3D twin with live ultrasonic radar, and an Expo Android app.",
    highlights: [
      "Four real-time road detections (trash, staying too long, slow crossing, clothing colour rules) with SQLite incident storage, video test server, and CSV/PDF export.",
      "Offline YuNet + SFace face recognition triggered automatically on colour-rule matches with zoomed face crops.",
      "Dual ESP32 firmware with latched manual driving, MPU6050 3D tilt, camera pan servo, DFPlayer alerts, and RGB strobe feedback.",
      "Role-based auth (admin/guard) with scrypt hashing, session revocation, 34/34 passing unit tests, and a published evaluation & roadmap report.",
    ],
    tags: ["Python", "FastAPI", "OpenCV", "Three.js", "React", "Expo", "ESP32"],
    repoUrl: "https://github.com/gedamotesema/campus-patrol-robot",
  },
  {
    id: "perpwatch",
    title: "Perpwatch",
    category: ["fullstack", "ai"],
    badge: "Real-Time Systems",
    icon: "analytics",
    tone: "gold",
    summary:
      "Self-hosted crypto perpetuals orderflow and news correlation monitor streaming Hyperliquid WebSocket data alongside multi-source news, anomaly detection, and alerting in a flat dark trading UI.",
    highlights: [
      "Streams live Hyperliquid trades, prices, and funding (with optional Binance/Bybit cross-check) into a SQLite-backed Express & React/Vite dashboard.",
      "Multi-source collector pipeline covering RSS, CoinGecko, Finnhub, FRED, CryptoPanic, and mempool feeds with deduplication and keyword impact scoring.",
      "Correlates price/OI/trade anomalies to news clusters with optional Gemini/Groq enrichment plus Telegram and Discord alert routing.",
      "Hardened production setup with timing-safe password auth, security headers, non-root Docker Compose deploy, CI workflows, and 14/14 passing unit tests.",
    ],
    tags: ["TypeScript", "React", "Node.js", "SQLite", "WebSockets", "Docker"],
    repoUrl: "https://github.com/gedamotesema/perpwatch",
  },
  {
    id: "yastewawku",
    title: "Yastewawku",
    category: ["fullstack"],
    badge: "Live Product",
    icon: "megaphone",
    tone: "gold",
    summary:
      "Ethiopian micro-creator marketing platform monorepo featuring a backend API, brand dashboard, creator miniapp, creator portal, and Playwright E2E tests.",
    highlights: [
      "Structured as a multi-package TypeScript monorepo.",
      "Includes Playwright end-to-end tests and automated seed scripts.",
      "Brand dashboard live on Vercel.",
    ],
    tags: ["TypeScript", "Node.js", "React", "Playwright", "Vercel"],
    repoUrl: "https://github.com/gedamotesema/Yastewawku",
    demoUrl: "https://yastewawku-brand.vercel.app",
  },
  {
    id: "digital-edir",
    title: "Digital-Edir",
    category: ["fullstack"],
    badge: "Production-Ready",
    icon: "community",
    tone: "clay",
    summary:
      "Full-stack management platform for Ethiopian Edir mutual-aid associations covering members, monthly contributions, funeral case disbursements, attendance, and analytics.",
    highlights: [
      "Layered backend with Express, MongoDB, Zod validation, JWT auth, Helmet, and rate limiting.",
      "React + Vite + Tailwind CSS frontend with interactive API documentation.",
      "Docker Compose setup and DevOps deployment guide.",
    ],
    tags: ["TypeScript", "Express", "MongoDB", "React", "Docker"],
    repoUrl: "https://github.com/gedamotesema/Digital-Edir",
  },
  {
    id: "wachemo-weather",
    title: "Wachemo Weather Station",
    category: ["iot"],
    badge: "IoT System",
    icon: "weather",
    tone: "moss",
    summary:
      "IoT weather monitoring station for Wachemo University using ESP32 sensors (DHT11 + BMP280), Node.js backend, React dashboard, and Expo mobile app.",
    highlights: [
      "Streams temperature, humidity, and pressure from embedded hardware to cloud and mobile clients.",
      "End-to-end delivery spanning firmware, API, web, and Android.",
    ],
    tags: ["ESP32", "DHT11", "BMP280", "Node.js", "React", "Expo"],
    repoUrl: "https://github.com/gedamotesema/Wachemo-weather-station",
  },
  {
    id: "edir-chapa",
    title: "Edir Chapa Integration",
    category: ["fullstack"],
    badge: "Payments",
    icon: "payment",
    tone: "gold",
    summary:
      "Digital monthly contribution collection system for Edir groups integrated directly with the Chapa payment gateway.",
    highlights: [
      "Node.js + Express backend automating payment initialization and verification.",
      "Includes environment templates and Render deployment configuration.",
    ],
    tags: ["JavaScript", "Node.js", "Express", "Chapa API"],
    repoUrl: "https://github.com/gedamotesema/Edir-chapa_intg",
  },
  {
    id: "data-reporting",
    title: "Data Export & Reporting",
    category: ["fullstack"],
    badge: "Jamii.one Ethiopia",
    icon: "analytics",
    tone: "clay",
    summary:
      "Internal operations tooling built at Jamii.one Ethiopia pulling live data from a GraphQL API for exports, reporting, and activity dashboards.",
    highlights: [
      "Streamlines operational visibility and field program reporting.",
      "Built on Node.js and GraphQL for reliable structured extraction.",
    ],
    tags: ["Node.js", "GraphQL", "Operations", "Dashboards"],
  },
  {
    id: "truth",
    title: "TRUTH",
    category: ["fullstack"],
    badge: "Web App",
    icon: "shield",
    tone: "gold",
    summary:
      "Modern Next.js and TypeScript web application structured with App Router, ESLint, and deployment documentation.",
    highlights: [
      "Type-safe Next.js frontend with clean project conventions.",
    ],
    tags: ["Next.js", "TypeScript", "React"],
    repoUrl: "https://github.com/gedamotesema/TRUTH",
  },
  {
    id: "property-broker",
    title: "Property Broker System",
    category: ["academic", "fullstack"],
    badge: "Full-Stack Web",
    icon: "building",
    tone: "clay",
    summary:
      "Full-stack PHP & SQL platform for property listings, broker/admin dashboards, messaging, and account management.",
    highlights: [
      "Admin and user dashboards, listing management, messaging, and password reset.",
      "Backed by relational SQL schema.",
    ],
    tags: ["PHP", "SQL", "JavaScript", "HTML/CSS"],
    repoUrl: "https://github.com/gedamotesema/ONLINE-HOUSE-AND-PROPERTY-BROKER-SYSTEM-",
  },
  {
    id: "property-java",
    title: "Property Domain (Java)",
    category: ["academic"],
    badge: "OOP & Testing",
    icon: "layers",
    tone: "moss",
    summary:
      "Object-oriented property management system built in Java modeling brokers, landlords, tenants, invoices, receipts, and unit tests.",
    highlights: [
      "Clean domain classes for transactions, notifications, and reporting.",
      "Includes unit test suites for Landlord and Tenant logic.",
    ],
    tags: ["Java", "OOP", "Unit Testing"],
    repoUrl: "https://github.com/gedamotesema/Software-tools-and-practices-project",
  },
];

// ---------- Theme Toggle (Roasted Espresso Dark <-> Teff Parchment Light) ----------
const themeBtn = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
function setTheme(mode) {
  const light = mode === "parchment";
  document.body.classList.toggle("parchment", light);
  themeIcon.textContent = light ? "☾" : "☀";
}
setTheme(localStorage.getItem("gt_eth_theme") || "dark");
themeBtn.addEventListener("click", () => {
  const next = document.body.classList.contains("parchment") ? "dark" : "parchment";
  localStorage.setItem("gt_eth_theme", next);
  setTheme(next);
});

// ---------- Live Addis Ababa Clock ----------
const clockEl = document.getElementById("clock");
function updateClock() {
  const t = new Date().toLocaleTimeString("en-GB", {
    timeZone: "Africa/Addis_Ababa",
    hour: "2-digit",
    minute: "2-digit",
  });
  clockEl.textContent = `ADD ${t}`;
}
updateClock();
setInterval(updateClock, 30000);

// ---------- Interactive Craft / Skill Tabs ----------
const skillPanel = document.getElementById("skillPanel");
const SKILL_TONE = {
  ai: "gold",
  fullstack: "clay",
  backend: "moss",
  iot: "linen",
};

function skillAbbr(name) {
  const words = name.replace(/[^A-Za-z0-9 ]/g, " ").trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function renderSkills(groupKey) {
  const items = SKILL_GROUPS[groupKey] || [];
  const tone = SKILL_TONE[groupKey] || "gold";
  skillPanel.innerHTML = items
    .map(
      ([name, desc]) => `
      <div class="skill-chip" data-tone="${tone}">
        <div class="skill-icon-well" aria-hidden="true">${skillAbbr(name)}</div>
        <div class="skill-chip-copy">
          <strong>${name}</strong>
          <span>${desc}</span>
        </div>
      </div>`
    )
    .join("");
}
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderSkills(btn.dataset.tab);
  });
});
renderSkills("ai");

// ---------- Projects Bento Grid + Spotlight Hover + Dialog ----------
const grid = document.getElementById("projectsGrid");
const pDlg = document.getElementById("projectDialog");
const cDlg = document.getElementById("contactDialog");

function openProject(p) {
  const iconEl = document.getElementById("dlgIcon");
  iconEl.className = `proj-icon ${p.tone === "gold" ? "" : p.tone}`;
  iconEl.innerHTML = ICONS[p.icon] || ICONS.layers;
  document.getElementById("dlgBadge").textContent = p.privateNote
    ? `${p.badge} · ${p.privateNote}`
    : p.badge;
  document.getElementById("dlgTitle").textContent = p.title;
  document.getElementById("dlgDesc").textContent = p.summary;
  document.getElementById("dlgHighlights").innerHTML = p.highlights
    .map((h) => `<li>${h}</li>`)
    .join("");
  document.getElementById("dlgTags").innerHTML = p.tags
    .map((t) => `<span>${t}</span>`)
    .join("");

  const demo = document.getElementById("dlgDemo");
  const repo = document.getElementById("dlgRepo");
  demo.hidden = !p.demoUrl;
  if (p.demoUrl) demo.href = p.demoUrl;
  repo.hidden = !p.repoUrl;
  if (p.repoUrl) repo.href = p.repoUrl;
  pDlg.showModal();
}

function renderProjects(filter = "all") {
  const shown =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category.includes(filter));
  grid.innerHTML = "";

  shown.forEach((p, idx) => {
    const card = document.createElement("article");
    card.className = `proj-card ${filter === "all" && p.featured ? "is-featured" : ""}`;
    card.tabIndex = 0;

    const iconTone = p.tone === "gold" ? "" : p.tone;
    const demoLink = p.demoUrl
      ? `<a href="${p.demoUrl}" target="_blank" rel="noreferrer" onclick="event.stopPropagation()">Live ↗</a>`
      : "";
    const codeLink = p.repoUrl
      ? `<a href="${p.repoUrl}" target="_blank" rel="noreferrer" onclick="event.stopPropagation()">Code ↗</a>`
      : "";

    card.innerHTML = `
      <div class="proj-plate ${iconTone ? `tone-${iconTone}` : ""}">
        <span class="proj-badge">${p.badge}</span>
        <div class="proj-plate-icon">${ICONS[p.icon] || ICONS.layers}</div>
        <span class="proj-arrow" aria-hidden="true">↗</span>
      </div>
      <div class="proj-body">
        <div class="proj-title-row">
          <h3>${p.title}</h3>
          <span class="proj-idx">${String(idx + 1).padStart(2, "0")}</span>
        </div>
        <p>${p.summary}</p>
        <div class="tag-row">
          ${p.tags.slice(0, 4).map((t) => `<span>${t}</span>`).join("")}
          ${p.privateNote ? `<span>${p.privateNote}</span>` : ""}
        </div>
        <div class="proj-foot">
          <div class="proj-foot-links">${demoLink}${codeLink}</div>
          <span class="proj-case-pill">Case notes ↗</span>
        </div>
      </div>
    `;

    card.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const r = card.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      card.style.setProperty("--mx", `${px}px`);
      card.style.setProperty("--my", `${py}px`);
      if (!reducedMotion) {
        const ry = ((px / r.width) - 0.5) * 6.5;
        const rx = -((py / r.height) - 0.5) * 6.5;
        card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      }
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
    card.addEventListener("click", () => openProject(p));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProject(p);
      }
    });
    grid.appendChild(card);
  });
}

document.querySelectorAll(".filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".filter-pill").forEach((x) => x.classList.remove("active"));
    pill.classList.add("active");
    renderProjects(pill.dataset.filter);
  });
});
renderProjects("all");

// ---------- Dialog Controls ----------
document.getElementById("dlgClose").addEventListener("click", () => pDlg.close());
document.getElementById("contactClose").addEventListener("click", () => cDlg.close());
document.getElementById("openBriefBtn").addEventListener("click", () => cDlg.showModal());
[pDlg, cDlg].forEach((d) => {
  d.addEventListener("click", (e) => {
    if (e.target === d) d.close();
  });
});

// ---------- Copy Email & Contact Form ----------
const toastEl = document.getElementById("toast");
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

document.getElementById("copyEmailBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("tesemagedamo@gmail.com");
    showToast("Copied tesemagedamo@gmail.com");
  } catch {
    showToast("tesemagedamo@gmail.com");
  }
});

document.getElementById("briefForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const email = document.getElementById("fEmail").value.trim();
  const topic = document.getElementById("fTopic").value;
  const msg = document.getElementById("fMsg").value.trim();
  const subject = encodeURIComponent(`[Portfolio] ${topic} from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${msg}`);
  window.location.href = `mailto:tesemagedamo@gmail.com?subject=${subject}&body=${body}`;
  cDlg.close();
  showToast("Opening your email app...");
});

// ---------- Subtle Portrait Tilt ----------
const portraitPlate = document.getElementById("portraitPlate");
if (portraitPlate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  portraitPlate.addEventListener("pointermove", (e) => {
    const r = portraitPlate.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    portraitPlate.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg)`;
  });
  portraitPlate.addEventListener("pointerleave", () => {
    portraitPlate.style.transform = "";
  });
}

// ---------- Scroll Progress Bar & Gentle Parallax ----------
const scrollBar = document.getElementById("scrollBar");
const ibexBg = document.getElementById("ibexBg");
const coffeeImg = document.getElementById("coffeeImg");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function onScroll() {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = Math.max(0, Math.min(100, (window.scrollY / max) * 100));
  scrollBar.style.width = `${pct.toFixed(1)}%`;

  if (reducedMotion) return;
  if (ibexBg) {
    const sec = ibexBg.parentElement.getBoundingClientRect();
    const shift = Math.max(-60, Math.min(60, -sec.top * 0.14));
    ibexBg.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.06)`;
  }
  if (coffeeImg) {
    const sec = coffeeImg.parentElement.getBoundingClientRect();
    const shift = Math.max(-36, Math.min(36, (sec.top - window.innerHeight * 0.3) * 0.06));
    coffeeImg.style.transform = `translate3d(0, ${(-6 + shift * 0.18).toFixed(2)}%, 0)`;
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Scroll Reveal ----------
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal, [data-reveal='text']").forEach((el, i) => {
  if (el.classList.contains("reveal")) {
    el.style.setProperty("--reveal-delay", `${Math.min(i % 4, 3) * 70}ms`);
  }
  io.observe(el);
});

// ---------- Quick Editorial Splash Curtain (once per session) ----------
const curtain = document.getElementById("curtain");
if (curtain) {
  if (reducedMotion || sessionStorage.getItem("gt_curtain_seen")) {
    curtain.remove();
  } else {
    sessionStorage.setItem("gt_curtain_seen", "1");
    setTimeout(() => {
      curtain.classList.add("is-done");
      setTimeout(() => curtain.remove(), 700);
    }, 560);
  }
}

// ---------- Pinned Horizontal Case-Studies Showcase Reel ----------
const REEL_IDS = ["campus-patrol-robot", "perpwatch", "yastewawku", "digital-edir"];
const reelSection = document.getElementById("reelSection");
const reelTrack = document.getElementById("reelTrack");
const reelCount = document.getElementById("reelCount");
const reelBar = document.getElementById("reelBar");
const reelViewport = document.querySelector(".reel-viewport");

let reelCards = [];
if (reelTrack) {
  const featured = REEL_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
  featured.forEach((p, idx) => {
    const toneClass = p.tone === "gold" ? "" : `tone-${p.tone}`;
    const card = document.createElement("article");
    card.className = `reel-card ${idx === 0 ? "is-active" : ""}`;
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="reel-media ${toneClass}">
        <span class="reel-media-num">0${idx + 1}</span>
        <div class="reel-media-icon">${ICONS[p.icon] || ICONS.layers}</div>
        <span class="proj-arrow" aria-hidden="true">↗</span>
      </div>
      <div class="reel-body">
        <h3>${p.title}</h3>
        <span class="reel-badge">${p.badge}</span>
        <p>${p.summary}</p>
        <div class="tag-row">
          ${p.tags.slice(0, 4).map((t) => `<span>${t}</span>`).join("")}
        </div>
      </div>
    `;
    card.addEventListener("click", () => openProject(p));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProject(p);
      }
    });
    reelTrack.appendChild(card);
  });
  reelCards = Array.from(reelTrack.children);
}

let reelMaxShift = 0;
function setupReelGeometry() {
  if (!reelSection || !reelTrack || !reelViewport) return;
  const isDesktop = window.innerWidth > 820 && !reducedMotion;
  if (isDesktop && reelCards.length > 1) {
    reelSection.classList.add("is-pinned");
    reelMaxShift = Math.max(0, reelTrack.scrollWidth - reelViewport.clientWidth);
    reelSection.style.height = `${Math.round(window.innerHeight + reelMaxShift * 1.1)}px`;
  } else {
    reelSection.classList.remove("is-pinned");
    reelSection.style.height = "";
    reelTrack.style.transform = "";
    reelMaxShift = 0;
  }
}

function updateReelOnScroll() {
  if (!reelSection || !reelSection.classList.contains("is-pinned") || reelMaxShift <= 0) return;
  const rect = reelSection.getBoundingClientRect();
  const total = Math.max(1, rect.height - window.innerHeight);
  const progress = Math.max(0, Math.min(1, -rect.top / total));
  reelTrack.style.transform = `translate3d(${(-progress * reelMaxShift).toFixed(1)}px, 0, 0)`;

  const activeIdx = Math.min(reelCards.length - 1, Math.round(progress * (reelCards.length - 1)));
  reelCards.forEach((c, i) => c.classList.toggle("is-active", i === activeIdx));
  if (reelCount) reelCount.textContent = `0${activeIdx + 1} / 0${reelCards.length}`;
  if (reelBar) reelBar.style.transform = `scaleX(${Math.max(0.18, progress).toFixed(3)})`;
}

if (reelViewport) {
  reelViewport.addEventListener("scroll", () => {
    if (reelSection.classList.contains("is-pinned") || reelCards.length === 0) return;
    const step = reelCards[0].getBoundingClientRect().width + 14;
    const idx = Math.max(0, Math.min(reelCards.length - 1, Math.round(reelViewport.scrollLeft / step)));
    if (reelCount) reelCount.textContent = `0${idx + 1} / 0${reelCards.length}`;
    if (reelBar) reelBar.style.transform = `scaleX(${((idx + 1) / reelCards.length).toFixed(3)})`;
  }, { passive: true });
}

// ---------- Scroll-Linked Fidel Drift & To-Top Progress Ring ----------
const fidelGlyphs = Array.from(document.querySelectorAll(".fidel-field span"));
const toTopBtn = document.getElementById("toTopBtn");
const toTopRing = document.getElementById("toTopRing");
const RING_CIRC = 132;

if (toTopBtn) {
  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });
}

let scrollTicking = false;
function updateScrollFX() {
  scrollTicking = false;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.max(0, Math.min(1, window.scrollY / max));

  if (toTopBtn) toTopBtn.classList.toggle("is-visible", window.scrollY > 360);
  if (toTopRing) toTopRing.style.strokeDashoffset = (RING_CIRC * (1 - progress)).toFixed(1);

  if (!reducedMotion) {
    const sy = window.scrollY;
    fidelGlyphs.forEach((g) => {
      const speed = parseFloat(g.dataset.speed || "0.06");
      const y = (sy * speed).toFixed(1);
      g.style.transform = `translate3d(0, ${y}px, 0)`;
    });
    updateReelOnScroll();
  }
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateScrollFX);
  }
}, { passive: true });

window.addEventListener("resize", () => {
  setupReelGeometry();
  updateScrollFX();
});

setupReelGeometry();
updateScrollFX();

document.getElementById("year").textContent = String(new Date().getFullYear());

// ---------- Custom Ethiopian Tilet Cursor (Fine Pointer Only) ----------
if (!reducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const core = document.createElement("div");
  core.className = "tilet-cursor-core is-hidden";
  core.setAttribute("aria-hidden", "true");

  const ring = document.createElement("div");
  ring.className = "tilet-cursor-ring is-hidden";
  ring.setAttribute("aria-hidden", "true");

  const label = document.createElement("span");
  label.className = "tilet-cursor-label";
  label.textContent = "View";
  ring.appendChild(label);

  document.body.appendChild(ring);
  document.body.appendChild(core);
  document.body.classList.add("has-custom-cursor");

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;
  let angle = 45;
  let targetAngle = 45;
  let visible = false;
  let pressed = false;
  let mode = "default"; // default | hover | card | media | text
  let rafId = null;

  function applyCursorState(nextMode) {
    mode = nextMode;
    targetAngle = mode === "hover" || mode === "card" ? 0 : 45;
    core.classList.toggle("is-hover", mode === "hover");
    core.classList.toggle("is-card", mode === "card");
    core.classList.toggle("is-media", mode === "media");
    core.classList.toggle("is-text", mode === "text");

    ring.classList.toggle("is-hover", mode === "hover");
    ring.classList.toggle("is-card", mode === "card");
    ring.classList.toggle("is-media", mode === "media");
    ring.classList.toggle("is-text", mode === "text");
  }

  function detectTargetMode(target) {
    if (!target || !(target instanceof Element)) return "default";
    if (target.closest("input, textarea, select, [contenteditable='true']")) return "text";
    if (target.closest(".proj-card a, .proj-card button")) return "hover";
    if (target.closest(".proj-card, .reel-card")) return "card";
    if (target.closest("a, button, .tab-btn, .filter-pill, .theme-btn, .contact-line, .skill-chip, .dossier-card")) {
      return "hover";
    }
    if (target.closest(".portrait-plate, .coffee-frame, .mesob-plate")) return "media";
    return "default";
  }

  function renderFrame() {
    rx += (mx - rx) * 0.17;
    ry += (my - ry) * 0.17;
    angle += (targetAngle - angle) * 0.2;

    const coreScale = pressed ? 0.68 : 1;
    const ringScale = pressed ? 0.84 : 1;

    core.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) rotate(45deg) scale(${coreScale})`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(2)}deg) scale(${ringScale})`;

    const dist = Math.hypot(mx - rx, my - ry);
    const angleDiff = Math.abs(targetAngle - angle);
    if (dist > 0.2 || angleDiff > 0.2 || pressed) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      angle = targetAngle;
      rafId = null;
    }
  }

  function scheduleRender() {
    if (rafId === null) rafId = requestAnimationFrame(renderFrame);
  }

  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    mx = e.clientX;
    my = e.clientY;
    if (!visible) {
      visible = true;
      rx = mx;
      ry = my;
      core.classList.remove("is-hidden");
      ring.classList.remove("is-hidden");
    }
    applyCursorState(detectTargetMode(e.target));
    scheduleRender();
  }, { passive: true });

  document.addEventListener("pointerdown", () => {
    pressed = true;
    scheduleRender();
  }, { passive: true });

  document.addEventListener("pointerup", () => {
    pressed = false;
    scheduleRender();
  }, { passive: true });

  document.documentElement.addEventListener("mouseleave", () => {
    visible = false;
    core.classList.add("is-hidden");
    ring.classList.add("is-hidden");
  });

  window.addEventListener("blur", () => {
    visible = false;
    core.classList.add("is-hidden");
    ring.classList.add("is-hidden");
  });
}

// ---------- Mobile Bottom Dock Active Section Tracking & Deck Counter ----------
const dockItems = Array.from(document.querySelectorAll(".dock-item[data-section]"));
if (dockItems.length > 0 && "IntersectionObserver" in window) {
  const sectionIds = dockItems.map((el) => el.dataset.section);
  const setActiveDock = (id) => {
    dockItems.forEach((el) => el.classList.toggle("active", el.dataset.section === id));
  };

  const dockObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActiveDock(visible[0].target.id);
    },
    { threshold: [0.2, 0.45, 0.7], rootMargin: "-15% 0px -30% 0px" }
  );

  sectionIds.forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) dockObserver.observe(sec);
  });
}

const projDeckCount = document.getElementById("projDeckCount");
const projDeckMeta = document.getElementById("projDeckMeta");
function updateProjDeckCounter() {
  if (!projDeckCount || !grid) return;
  const total = grid.children.length;
  if (total === 0) {
    if (projDeckMeta) projDeckMeta.style.opacity = "0";
    return;
  }
  if (projDeckMeta) projDeckMeta.style.opacity = "1";
  const firstCard = grid.children[0];
  const step = firstCard ? firstCard.getBoundingClientRect().width + 14 : 1;
  const idx = Math.max(1, Math.min(total, Math.round(grid.scrollLeft / step) + 1));
  const pad = (n) => String(n).padStart(2, "0");
  projDeckCount.textContent = `${pad(idx)} / ${pad(total)}`;
}

if (grid) {
  grid.addEventListener("scroll", updateProjDeckCounter, { passive: true });
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      grid.scrollTo({ left: 0, behavior: reducedMotion ? "auto" : "smooth" });
      setTimeout(updateProjDeckCounter, 60);
    });
  });
  updateProjDeckCounter();
}
