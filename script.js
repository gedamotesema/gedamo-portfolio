const PROJECTS = [
  {
    id: "yastewawku",
    title: "Yastewawku",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    summary:
      "Ethiopian micro-creator marketing platform built as a TypeScript monorepo with a live brand dashboard deployed on Vercel.",
    highlights: [
      "Monorepo workspaces covering backend API, brand dashboard, creator miniapp, and creator portal.",
      "End-to-end automated verification with Playwright test suites.",
      "Live brand dashboard hosted on Vercel.",
    ],
    tags: ["TypeScript", "Node.js", "React", "Monorepo", "Playwright"],
    repoUrl: "https://github.com/gedamotesema/Yastewawku",
    demoUrl: "https://yastewawku-brand.vercel.app",
  },
  {
    id: "digital-edir",
    title: "Digital-Edir",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    summary:
      "Production-ready management platform for Ethiopian Edir mutual-aid associations covering members, contributions, disbursements, and analytics.",
    highlights: [
      "Clean layered backend architecture with Node.js, Express, MongoDB, Zod validation, JWT auth, Helmet, and rate limiting.",
      "React + Vite + Tailwind CSS web dashboard with API documentation.",
      "Containerized deployment setup with Docker Compose and DevOps guide.",
    ],
    tags: ["TypeScript", "Express", "MongoDB", "React", "Docker"],
    repoUrl: "https://github.com/gedamotesema/Digital-Edir",
  },
  {
    id: "campus-patrol-robot",
    title: "Campus Patrol Robot",
    category: "iot",
    categoryLabel: "IoT & Robotics",
    summary:
      "Offline-first patrol robot combining dual ESP32 firmware, FastAPI + OpenCV inference, an interactive Three.js 3D twin, and an Expo Android app.",
    highlights: [
      "Four real-time road detections with SQLite incident storage, review workflow, and CSV/PDF exports.",
      "Live dual ultrasonic radar and MPU6050 tilt telemetry rendered on a 3D robot twin.",
      "Role-based auth (admin/guard) with scrypt hashing, password change, and Expo mobile monitoring.",
    ],
    tags: ["Python", "FastAPI", "React", "Three.js", "Expo", "ESP32", "OpenCV"],
    repoUrl: "https://github.com/gedamotesema/campus-patrol-robot",
    isPrivateNote: "Private repo",
  },
  {
    id: "edir-chapa",
    title: "Edir Chapa Integration",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    summary:
      "Digital monthly contribution collection system for Edir groups integrated with the Chapa payment gateway.",
    highlights: [
      "Express API handling contribution tracking and Chapa checkout flows.",
      "Includes environment template and Render deployment configuration.",
    ],
    tags: ["JavaScript", "Node.js", "Express", "Chapa API"],
    repoUrl: "https://github.com/gedamotesema/Edir-chapa_intg",
  },
  {
    id: "wachemo-weather",
    title: "Wachemo Weather Station",
    category: "iot",
    categoryLabel: "IoT & Robotics",
    summary:
      "IoT weather monitoring station for Wachemo University using ESP32 sensors, a Node.js backend, React dashboard, and Expo mobile app.",
    highlights: [
      "Reads temperature, humidity, and pressure from DHT11 and BMP280 sensors.",
      "End-to-end delivery from microcontroller to web and mobile interfaces.",
    ],
    tags: ["ESP32", "DHT11", "BMP280", "Node.js", "React", "Expo"],
    repoUrl: "https://github.com/gedamotesema/Wachemo-weather-station",
  },
  {
    id: "property-broker",
    title: "Online House & Property Broker System",
    category: "academic",
    categoryLabel: "Full-Stack Web",
    summary:
      "Web platform for property listings, broker and user dashboards, messaging, and account management.",
    highlights: [
      "Role-specific admin and user dashboards with property management workflows.",
      "In-app messaging, profile settings, and password reset backed by SQL.",
    ],
    tags: ["PHP", "SQL", "JavaScript", "HTML", "CSS"],
    repoUrl: "https://github.com/gedamotesema/ONLINE-HOUSE-AND-PROPERTY-BROKER-SYSTEM-",
  },
  {
    id: "truth",
    title: "TRUTH",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    summary:
      "Modern web application built with Next.js and TypeScript with deployment guide included.",
    highlights: [
      "Structured with Next.js App Router, TypeScript, and ESLint.",
    ],
    tags: ["Next.js", "TypeScript", "React"],
    repoUrl: "https://github.com/gedamotesema/TRUTH",
  },
  {
    id: "java-stp",
    title: "Property Management Domain (Java)",
    category: "academic",
    categoryLabel: "Academic",
    summary:
      "Object-oriented property management system with invoices, receipts, notifications, and unit tests in Java.",
    highlights: [
      "Models brokers, landlords, tenants, transactions, reports, and notifications.",
      "Includes unit test classes for Landlord and Tenant logic.",
    ],
    tags: ["Java", "OOP", "Unit Testing"],
    repoUrl: "https://github.com/gedamotesema/Software-tools-and-practices-project",
  },
  {
    id: "cloud-lab",
    title: "Cloud Computing Lab",
    category: "academic",
    categoryLabel: "Academic",
    summary:
      "Static website hosted on GitHub Pages demonstrating web hosting, storage-as-a-service, and CloudSim simulation.",
    highlights: [
      "Demonstrates practical cloud concepts in a lightweight hosted site.",
    ],
    tags: ["HTML", "GitHub Pages", "CloudSim"],
    repoUrl: "https://github.com/gedamotesema/cloud-lab-group01",
  },
];

const grid = document.getElementById("projectsGrid");
const chips = document.querySelectorAll(".chip");
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const toastEl = document.getElementById("toast");

function badgeClass(category) {
  if (category === "iot") return "badge iot";
  if (category === "academic") return "badge academic";
  return "badge";
}

function renderProjects(filter = "all") {
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  grid.innerHTML = "";

  list.forEach((p) => {
    const segNum = PROJECTS.indexOf(p) + 1;
    const card = document.createElement("article");
    card.className = "project-card";
    card.dataset.projectId = p.id;
    card.tabIndex = 0;

    const tagHtml = p.tags.slice(0, 4).map((t) => `<span>${t}</span>`).join("");
    const privBadge = p.isPrivateNote ? `<span class="badge private">${p.isPrivateNote}</span>` : "";
    const demoLink = p.demoUrl
      ? `<a href="${p.demoUrl}" target="_blank" rel="noreferrer" onclick="event.stopPropagation()">Live ↗</a>`
      : "";

    card.innerHTML = `
      <div class="project-top">
        <span class="${badgeClass(p.category)}">${p.categoryLabel}</span>
        <span class="seg-idx">0${segNum} / 09</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <div class="tag-list">${tagHtml} ${privBadge}</div>
      <div class="project-foot">
        <span>Details →</span>
        <div class="project-foot-links">
          ${demoLink}
          <a href="${p.repoUrl}" target="_blank" rel="noreferrer" onclick="event.stopPropagation()">Code ↗</a>
        </div>
      </div>
    `;

    card.addEventListener("click", () => openModal(p));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(p);
      }
    });
    grid.appendChild(card);
  });
}

function openModal(project) {
  document.getElementById("modalCategory").className = badgeClass(project.category);
  document.getElementById("modalCategory").textContent = project.isPrivateNote
    ? `${project.categoryLabel} · ${project.isPrivateNote}`
    : project.categoryLabel;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDesc").textContent = project.summary;
  document.getElementById("modalHighlights").innerHTML = project.highlights
    .map((h) => `<li>${h}</li>`)
    .join("");
  document.getElementById("modalTags").innerHTML = project.tags
    .map((t) => `<span>${t}</span>`)
    .join("");

  const links = [];
  if (project.demoUrl) {
    links.push(`<a class="btn btn-primary" href="${project.demoUrl}" target="_blank" rel="noreferrer">Live Demo ↗</a>`);
  }
  links.push(
    `<a class="btn ${project.demoUrl ? "btn-secondary" : "btn-primary"}" href="${project.repoUrl}" target="_blank" rel="noreferrer">View on GitHub ↗</a>`
  );
  document.getElementById("modalLinks").innerHTML = links.join("");

  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderProjects(chip.dataset.filter);
  });
});

// Build 3x3 interactive portrait segment overlay mapping each tile -> 1 project
const segGrid = document.getElementById("segmentGrid");
PROJECTS.forEach((proj, idx) => {
  const tile = document.createElement("button");
  tile.type = "button";
  tile.className = "seg-tile";
  tile.innerHTML = `<span>0${idx + 1} ${proj.title}</span>`;
  tile.addEventListener("click", () => {
    const targetCard = document.querySelector(`[data-project-id="${proj.id}"]`);
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      targetCard.classList.add("is-highlighted");
      setTimeout(() => targetCard.classList.remove("is-highlighted"), 1600);
    } else {
      openModal(proj);
    }
  });
  segGrid.appendChild(tile);
});

// Copy email helper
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
  const email = "tesemagedamo@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    showToast("Copied tesemagedamo@gmail.com");
  } catch {
    showToast(email);
  }
});

// Theme toggle (dark default)
const themeBtn = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light", isLight);
  themeIcon.textContent = isLight ? "☾" : "☀";
}
applyTheme(localStorage.getItem("gt_theme") || "dark");
themeBtn.addEventListener("click", () => {
  const next = document.body.classList.contains("light") ? "dark" : "light";
  localStorage.setItem("gt_theme", next);
  applyTheme(next);
});

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.getElementById("year").textContent = String(new Date().getFullYear());
renderProjects("all");

/* =========================================================================
   Interactive Halftone Portrait -> 9 Project Cards Pixel Dissolve Engine
   Samples real pixels from assets/portrait.jpg, renders an engraved interactive
   hero canvas (cursor ripple!), and streams 9 pixel clusters into the 9
   project cards as you scroll down or click "Dissolve into Projects".
   ========================================================================= */
(function initPortraitDissolve() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stage = document.getElementById("portraitStage");
  const heroCanvas = document.getElementById("portraitCanvas");
  const overlayCanvas = document.getElementById("dissolveOverlay");
  const dissolveBtn = document.getElementById("dissolveBtn");
  const replayBtn = document.getElementById("replayBtn");
  const hintEl = document.getElementById("portraitHint");

  if (!heroCanvas || !overlayCanvas || prefersReduced) {
    stage?.classList.add("no-canvas");
    return;
  }

  const hctx = heroCanvas.getContext("2d");
  const octx = overlayCanvas.getContext("2d");
  const img = new Image();
  img.src = "assets/portrait.jpg";

  const GRID = 54; // 54x54 = ~2,916 engraved halftone pixels for silky 60fps
  let particles = [];
  let pointer = { x: -999, y: -999, active: false };
  let scrollProgress = 0; // 0 = intact portrait, 1 = pixels locked into 9 cards
  let smoothProgress = 0;
  let lastBurstCards = false;
  let heroRect = { left: 0, top: 0, width: 360, height: 360 };
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeOverlay() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    overlayCanvas.width = Math.floor(window.innerWidth * dpr);
    overlayCanvas.height = Math.floor(window.innerHeight * dpr);
    overlayCanvas.style.width = `${window.innerWidth}px`;
    overlayCanvas.style.height = `${window.innerHeight}px`;
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rect = stage.getBoundingClientRect();
    heroRect = rect;
    heroCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
    heroCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
    hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function buildParticles() {
    const sampleCanvas = document.createElement("canvas");
    sampleCanvas.width = GRID;
    sampleCanvas.height = GRID;
    const sctx = sampleCanvas.getContext("2d");
    sctx.drawImage(img, 0, 0, GRID, GRID);
    const data = sctx.getImageData(0, 0, GRID, GRID).data;

    particles = [];
    for (let gy = 0; gy < GRID; gy++) {
      for (let gx = 0; gx < GRID; gx++) {
        const i = (gy * GRID + gx) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        // Divide portrait cleanly into 3x3 segments -> 9 projects (0..8)
        const sx = Math.min(2, Math.floor((gx / GRID) * 3));
        const sy = Math.min(2, Math.floor((gy / GRID) * 3));
        const seg = sy * 3 + sx;

        // Local position within segment (0..1) so pixels land evenly inside each card
        const lx = ((gx / GRID) * 3) - sx;
        const ly = ((gy / GRID) * 3) - sy;

        // Horizontal streak delay echoes the portrait's engraved line texture
        const seed = Math.sin(gx * 12.9898 + gy * 78.233) * 43758.5453;
        const rand = seed - Math.floor(seed);

        particles.push({
          gx,
          gy,
          nx: (gx + 0.5) / GRID,
          ny: (gy + 0.5) / GRID,
          seg,
          lx,
          ly,
          lum,
          // Magnetic scatter state for hero cursor hover
          dx: 0,
          dy: 0,
          // Flight properties
          delay: (sy * 0.11) + (rand * 0.24),
          driftX: (rand - 0.5) * 140 + (sx - 1) * 40,
          streakW: 1.5 + (1 - lum) * 3.8,
          rand,
        });
      }
    }
  }

  function updateScrollProgress() {
    const scrollY = window.scrollY || window.pageYOffset;
    const projectsEl = document.getElementById("projects");
    if (!projectsEl) return;
    const projectsTop = projectsEl.getBoundingClientRect().top + scrollY;
    const start = 40;
    const end = Math.max(260, projectsTop - window.innerHeight * 0.42);
    scrollProgress = Math.max(0, Math.min(1, (scrollY - start) / (end - start)));
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function getCardRects() {
    const cards = Array.from(document.querySelectorAll("#projectsGrid .project-card"));
    return PROJECTS.map((proj) => {
      const idx = cards.findIndex((c) => c.dataset.projectId === proj.id);
      if (idx >= 0) {
        return cards[idx].getBoundingClientRect();
      }
      return null;
    });
  }

  function renderFrame() {
    const isLight = document.body.classList.contains("light");
    const rect = stage.getBoundingClientRect();
    heroRect = rect;

    // Smooth spring toward scroll target
    smoothProgress += (scrollProgress - smoothProgress) * 0.11;
    if (Math.abs(scrollProgress - smoothProgress) < 0.001) {
      smoothProgress = scrollProgress;
    }

    const w = rect.width;
    const h = rect.height;

    // Clear both canvases
    hctx.clearRect(0, 0, w, h);
    octx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const cardRects = smoothProgress > 0.02 ? getCardRects() : [];
    const inkRGB = isLight ? "17,17,21" : "240,240,244";
    const cellW = w / GRID;
    const cellH = h / GRID;

    // Update UI state when dissolved
    const dissolved = smoothProgress > 0.58;
    stage.classList.toggle("is-dissolved", dissolved);
    replayBtn.hidden = !dissolved;
    hintEl.textContent = dissolved
      ? "Portrait dissolved into 9 project segments"
      : "Hover to scatter · Scroll to dissolve into 9 projects";

    if (smoothProgress > 0.88 && !lastBurstCards) {
      lastBurstCards = true;
      document.querySelectorAll("#projectsGrid .project-card").forEach((c) => {
        c.classList.add("is-materialized");
        setTimeout(() => c.classList.remove("is-materialized"), 750);
      });
    } else if (smoothProgress < 0.65) {
      lastBurstCards = false;
    }

    // 1. Draw crisp underlying engraved image fading cleanly out as dissolve begins
    if (smoothProgress < 0.36 && img.complete) {
      const baseAlpha = Math.max(0, 1 - smoothProgress / 0.34);
      hctx.save();
      hctx.globalAlpha = baseAlpha * 0.96;
      // Subtle inverted contrast feels incredible on dark obsidian background
      hctx.filter = isLight ? "contrast(1.06)" : "grayscale(1) contrast(1.08)";
      hctx.drawImage(img, 0, 0, w, h);
      hctx.restore();
    }

    // 2. Render interactive scanline pixels on hero canvas OR flying on overlay canvas
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      // Skip very bright paper pixels during flight so only the portrait face/body dissolves
      const isInk = p.lum < 0.82;
      const baseX = p.nx * w;
      const baseY = p.ny * h;

      // Hero cursor magnetic scatter (when intact)
      if (smoothProgress < 0.25 && pointer.active) {
        const vx = baseX - pointer.x;
        const vy = baseY - pointer.y;
        const dist = Math.hypot(vx, vy);
        const radius = 64;
        if (dist < radius && dist > 0.01) {
          const force = (1 - dist / radius) * 26;
          p.dx += ((vx / dist) * force * 1.4 - p.dx) * 0.22;
          p.dy += ((vy / dist) * force * 0.45 - p.dy) * 0.22;
        } else {
          p.dx *= 0.86;
          p.dy *= 0.86;
        }
      } else {
        p.dx *= 0.84;
        p.dy *= 0.84;
      }

      if (smoothProgress <= 0.025) {
        // Draw subtle displaced scanline pixels only near cursor when hovering
        if (Math.abs(p.dx) > 0.4 || Math.abs(p.dy) > 0.4) {
          const shade = isLight ? Math.round(p.lum * 220) : Math.round((1 - p.lum) * 240);
          hctx.fillStyle = `rgba(${shade},${shade},${shade},0.88)`;
          hctx.fillRect(baseX + p.dx - cellW * 0.5, baseY + p.dy - cellH * 0.4, cellW * 1.45, cellH * 0.72);
        }
        continue;
      }

      // Compute staggered per-particle flight progress
      const span = 0.62;
      const localRaw = Math.max(0, Math.min(1, (smoothProgress - p.delay) / span));
      const t = easeInOutCubic(localRaw);

      if (!isInk) continue;

      const startX = rect.left + baseX + p.dx;
      const startY = rect.top + baseY + p.dy;
      const targetRect = cardRects[p.seg];

      if (!targetRect) continue;

      const endX = targetRect.left + 14 + p.lx * (targetRect.width - 28);
      const endY = targetRect.top + 14 + p.ly * (targetRect.height - 28);

      // Horizontal streak curve echoes the photo's horizontal dissolve lines
      const arc = Math.sin(t * Math.PI);
      const curX = startX + (endX - startX) * t + p.driftX * arc * 0.55;
      const curY = startY + (endY - startY) * t - arc * 26;

      // Fade out neatly once locked into the project card so card text stays sharp
      const inkWeight = Math.min(1, (1 - p.lum) * 1.25);
      const arriveFade = localRaw > 0.78 ? Math.max(0, 1 - (localRaw - 0.78) / 0.22) : 1;
      const alpha = inkWeight * arriveFade * (0.45 + 0.55 * (1 - t * 0.35));

      if (alpha < 0.03) continue;

      // Horizontal streak width stretches mid-flight like the portrait's motion blur
      const pw = Math.max(1.8, (p.streakW * 0.85) + arc * 7.5);
      const ph = Math.max(1.5, cellH * 0.62);
      octx.fillStyle = `rgba(${inkRGB},${alpha.toFixed(3)})`;
      octx.fillRect(curX - pw * 0.5, curY - ph * 0.5, pw, ph);
    }

    requestAnimationFrame(renderFrame);
  }

  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    pointer.active = true;
  });
  stage.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  dissolveBtn.addEventListener("click", () => {
    // Ensure all 9 cards are visible so every portrait segment has a home
    const allChip = document.querySelector('.chip[data-filter="all"]');
    if (allChip && !allChip.classList.contains("active")) {
      allChip.click();
    }
    const projectsEl = document.getElementById("projects");
    projectsEl?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  replayBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", () => {
    resizeOverlay();
    updateScrollProgress();
  });

  img.onload = () => {
    resizeOverlay();
    buildParticles();
    updateScrollProgress();
    requestAnimationFrame(renderFrame);
  };
  img.onerror = () => {
    stage.classList.add("no-canvas");
  };
})();
