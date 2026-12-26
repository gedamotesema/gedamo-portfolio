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
    const card = document.createElement("article");
    card.className = "project-card";
    card.tabIndex = 0;

    const tagHtml = p.tags.slice(0, 4).map((t) => `<span>${t}</span>`).join("");
    const privBadge = p.isPrivateNote ? `<span class="badge private">${p.isPrivateNote}</span>` : "";
    const demoLink = p.demoUrl
      ? `<a href="${p.demoUrl}" target="_blank" rel="noreferrer" onclick="event.stopPropagation()">Live ↗</a>`
      : "";

    card.innerHTML = `
      <div class="project-top">
        <span class="${badgeClass(p.category)}">${p.categoryLabel}</span>
        ${privBadge}
      </div>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>
      <div class="tag-list">${tagHtml}</div>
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
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.getElementById("year").textContent = String(new Date().getFullYear());
renderProjects("all");
