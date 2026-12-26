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
const segTiles = [];
PROJECTS.forEach((proj, idx) => {
  const tile = document.createElement("button");
  tile.type = "button";
  tile.className = "seg-tile";
  tile.innerHTML = `<span class="seg-num">0${idx + 1}</span><span class="seg-label">0${idx + 1} ${proj.title}</span>`;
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
  segTiles.push(tile);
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
   True Tile-by-Tile Halftone Portrait -> 9 Project Cards Morph Engine
   - Renders the ENTIRE portrait directly from sampled engraved scanline pixels
     (no ghost fade!).
   - As you scroll down, segments 01..09 physically peel away one by one from
     their exact 3x3 slot in the portrait, leaving a dashed blueprint slot
     numbered 01..09.
   - Each departing segment stays grouped as a cohesive cluster of ink streaks
     and flies directly into its matching project card, which ONLY materializes
     and sharpens as its pixels arrive and lock in!
   - Clicking "Dissolve into Projects" runs a smooth ~1.7s cinematic scroll so
     you can watch every single piece transform in sequence.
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

  const GRID = 60; // 60x60 = 3,600 crisp engraved scanline pixels
  const SEG_DURATION = 0.36; // each tile completes flight over 36% of scroll range
  const SEG_STAGGER = 0.075; // sequential wave 01 -> 02 -> ... -> 09
  let particles = [];
  let pointer = { x: -999, y: -999, active: false };
  let scrollProgress = 0;
  let smoothProgress = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let activeFilter = "all";

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter || "all";
      if (activeFilter !== "all") {
        // When filtering, keep visible cards crisp and legible
        document.querySelectorAll("#projectsGrid .project-card").forEach((c) => {
          c.style.opacity = "1";
          c.style.transform = "";
          c.classList.remove("awaiting-pixels");
        });
      }
    });
  });

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    overlayCanvas.width = Math.floor(window.innerWidth * dpr);
    overlayCanvas.height = Math.floor(window.innerHeight * dpr);
    overlayCanvas.style.width = `${window.innerWidth}px`;
    overlayCanvas.style.height = `${window.innerHeight}px`;
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rect = stage.getBoundingClientRect();
    heroCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
    heroCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
    hctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function buildParticles() {
    const sc = document.createElement("canvas");
    sc.width = GRID;
    sc.height = GRID;
    const sctx = sc.getContext("2d");
    sctx.drawImage(img, 0, 0, GRID, GRID);
    const data = sctx.getImageData(0, 0, GRID, GRID).data;

    particles = [];
    for (let gy = 0; gy < GRID; gy++) {
      for (let gx = 0; gx < GRID; gx++) {
        const i = (gy * GRID + gx) * 4;
        const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;

        const sx = Math.min(2, Math.floor((gx / GRID) * 3));
        const sy = Math.min(2, Math.floor((gy / GRID) * 3));
        const seg = sy * 3 + sx;

        // Local coordinates inside its 3x3 segment (0..1)
        const lx = (gx / GRID) * 3 - sx;
        const ly = (gy / GRID) * 3 - sy;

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
          dx: 0,
          dy: 0,
          microDelay: (rand - 0.5) * 0.09,
          arcLift: 18 + rand * 38,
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
    const start = 36;
    const end = Math.max(300, projectsTop - window.innerHeight * 0.3);
    scrollProgress = Math.max(0, Math.min(1, (scrollY - start) / (end - start)));
  }

  function easeInOutQuart(t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  function segProgress(segIdx, globalP) {
    const start = segIdx * SEG_STAGGER;
    const raw = (globalP - start) / SEG_DURATION;
    return Math.max(0, Math.min(1, raw));
  }

  function render() {
    const isLight = document.body.classList.contains("light");
    const rect = stage.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const cellW = w / GRID;
    const cellH = h / GRID;

    smoothProgress += (scrollProgress - smoothProgress) * 0.14;
    if (Math.abs(scrollProgress - smoothProgress) < 0.001) {
      smoothProgress = scrollProgress;
    }

    hctx.clearRect(0, 0, w, h);
    octx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    // Fetch live rects & compute per-segment morph state
    const cardEls = Array.from(document.querySelectorAll("#projectsGrid .project-card"));
    const cardMap = new Map();
    cardEls.forEach((el) => cardMap.set(el.dataset.projectId, el));

    const segStates = PROJECTS.map((proj, segIdx) => {
      const sp = segProgress(segIdx, smoothProgress);
      const cardEl = cardMap.get(proj.id) || null;
      const cardRect = cardEl ? cardEl.getBoundingClientRect() : null;

      // Update vacated slot blueprint on portrait
      if (segTiles[segIdx]) {
        segTiles[segIdx].classList.toggle("is-vacated", sp > 0.25);
      }

      // Morph project card itself in direct sync with arriving pixels!
      if (cardEl && activeFilter === "all") {
        // Card stays veiled (0.12 dashed blueprint) until its pixels start arriving (sp > 0.45)
        const reveal = Math.max(0, Math.min(1, (sp - 0.45) / 0.52));
        const eased = easeInOutQuart(reveal);
        cardEl.style.opacity = (0.14 + 0.86 * eased).toFixed(3);
        const lift = (1 - eased) * 16;
        const scale = 0.965 + 0.035 * eased;
        cardEl.style.transform = eased > 0.99 ? "" : `translateY(${lift.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        cardEl.classList.toggle("awaiting-pixels", reveal < 0.65);
        cardEl.classList.toggle("is-materialized", sp > 0.72 && sp < 0.98);
      }

      return { sp, cardRect };
    });

    // Portrait frame visual state
    const allLeft = smoothProgress > 0.78;
    stage.classList.toggle("is-dissolved", allLeft);
    replayBtn.hidden = smoothProgress < 0.5;
    hintEl.textContent = allLeft
      ? "All 9 segments moved into their projects"
      : smoothProgress > 0.08
        ? `Dissolving segments into projects (${Math.round(smoothProgress * 100)}%)`
        : "Hover to scatter · Scroll to dissolve 9 tiles into 9 projects";

    // Draw every single particle from real portrait luminance
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const st = segStates[p.seg];
      const sp = st.sp;

      // Local stagger within the tile so horizontal engraving peels off crisply
      const localRaw = Math.max(0, Math.min(1, (sp - 0.05 + p.microDelay) / 0.92));
      const t = easeInOutQuart(localRaw);

      // Base position inside hero canvas
      const bx = p.nx * w;
      const by = p.ny * h;

      // Subtle paper grain vs dark engraved ink contrast
      const inkStrength = 1 - p.lum;
      if (inkStrength < 0.06 && t > 0.05) continue;

      // Cursor magnetic ripple when tile is still seated in the portrait
      if (localRaw < 0.12 && pointer.active) {
        const vx = bx - pointer.x;
        const vy = by - pointer.y;
        const dist = Math.hypot(vx, vy);
        if (dist < 62 && dist > 0.01) {
          const force = (1 - dist / 62) * 22;
          p.dx += ((vx / dist) * force * 1.4 - p.dx) * 0.25;
          p.dy += ((vy / dist) * force * 0.45 - p.dy) * 0.25;
        } else {
          p.dx *= 0.86;
          p.dy *= 0.86;
        }
      } else {
        p.dx *= 0.82;
        p.dy *= 0.82;
      }

      if (localRaw <= 0.02) {
        // Seated cleanly inside hero portrait: draw engraved horizontal scanline pixel
        // Match exact portrait polarity (dark ink on warm paper in light mode, crisp ivory ink in dark mode)
        const v = isLight ? Math.round(p.lum * 238) : Math.round(28 + (1 - p.lum) * 218);
        const lineW = cellW * (isLight ? 1.08 : (0.35 + inkStrength * 0.95));
        const lineH = cellH * (0.45 + inkStrength * 0.52);
        hctx.fillStyle = `rgb(${v},${v},${v})`;
        hctx.fillRect(bx + p.dx - lineW * 0.5, by + p.dy - lineH * 0.5, lineW, lineH);
        continue;
      }

      // In flight on fixed overlay canvas toward its EXACT project card!
      if (!st.cardRect || localRaw >= 0.99 || inkStrength < 0.14) continue;

      const startX = rect.left + bx + p.dx;
      const startY = rect.top + by + p.dy;

      // Map tile pixels cleanly across the matching card's full rectangle
      const endX = st.cardRect.left + 12 + p.lx * Math.max(10, st.cardRect.width - 24);
      const endY = st.cardRect.top + 12 + p.ly * Math.max(10, st.cardRect.height - 24);

      const arc = Math.sin(t * Math.PI);
      const curX = startX + (endX - startX) * t;
      const curY = startY + (endY - startY) * t - arc * p.arcLift;

      // Particles expand slightly as the small tile stretches to fill the card
      const scaleW = 1 + t * ((st.cardRect.width / (w / 3)) * 0.35);
      const pw = Math.max(2, cellW * scaleW * (0.65 + arc * 0.9));
      const ph = Math.max(1.8, cellH * (0.65 + (1 - arc) * 0.2));

      // Fade out neatly right as the card itself takes over (t > 0.72)
      const fadeOut = localRaw > 0.72 ? Math.max(0, 1 - (localRaw - 0.72) / 0.28) : 1;
      const alpha = Math.min(1, inkStrength * 1.25) * fadeOut;
      if (alpha < 0.03) continue;

      const rgb = isLight ? "17,17,21" : "242,242,245";
      octx.fillStyle = `rgba(${rgb},${alpha.toFixed(3)})`;
      octx.fillRect(curX - pw * 0.5, curY - ph * 0.5, pw, ph);
    }

    requestAnimationFrame(render);
  }

  function cinematicScrollTo(targetY, durationMs = 1750) {
    const startY = window.scrollY || window.pageYOffset;
    const dist = targetY - startY;
    const startT = performance.now();
    function step(now) {
      const p = Math.min(1, (now - startT) / durationMs);
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      window.scrollTo(0, startY + dist * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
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
    const allChip = document.querySelector('.chip[data-filter="all"]');
    if (allChip && !allChip.classList.contains("active")) {
      allChip.click();
    }
    const projectsEl = document.getElementById("projects");
    if (projectsEl) {
      const targetY = projectsEl.getBoundingClientRect().top + window.scrollY - 90;
      cinematicScrollTo(targetY, 1750);
    }
  });

  replayBtn.addEventListener("click", () => {
    cinematicScrollTo(0, 1400);
  });

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", () => {
    resize();
    updateScrollProgress();
  });

  img.onload = () => {
    resize();
    buildParticles();
    updateScrollProgress();
    requestAnimationFrame(render);
  };
  img.onerror = () => {
    stage.classList.add("no-canvas");
  };
})();
