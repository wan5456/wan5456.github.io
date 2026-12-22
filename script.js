/* =========================================================
   EDIT YOUR CONTENT HERE: skills, activities and projects
   ========================================================= */

// Skills: level is 0-100. Add a new line to add a skill.
const skills = [
  { name: "HTML", level: 70 },
  { name: "CSS", level: 60 },
  { name: "JavaScript", level: 60 },
  { name: "C++", level: 70 },
  { name: "Git & GitHub", level: 60 },
  { name: "Problem Solving", level: 80 },
  { name: "Teamwork", level: 90 },
  { name: "Communication", level: 85 },
];

// Activities: image: "images/your-photo.jpg" (leave "" for none)
// story: list of paragraphs shown in the popup when the card is clicked.
// report / log: pautan (buka di tab baru). Biarkan "" kalau belum ada.
// Every card is clickable. If a card has no story, the popup shows its desc instead.
const activities = [
  {
    name: "Industry talk: Creative Thinking", year: "2026", role: "Student participant",
    desc: "Explored metacognition and applied creative thinking and root-cause analysis to design scalable cloud data pipelines.",
    image: "images/IMG_3165.WEBP",
    video: "",
    report: "https://nuralyanabila.github.io/S03-G6/Assignment1/S03-G6%20.pdf",
    log: "https://github.com/nuralyanabila/S03-G6/blob/main/Assignment1/Log%20Activity.md",
    story: [
      "On 3rd November 2026, I attended an industry talk titled Creative Thinking at BK1, Block N28. The talk was delivered by Dr Zahari Othman, Director Center For Teaching & Innovation (CenT-TI).The purpose of this talk was to focus on creative thinking, teaching innovation and the practical development of new ideas.",
      "The talk cover several key topics, including Metacognition and type of thinking . Dr Zahari explained metacognition is thinking about your own thinking and there is three type of thinking which is Critical Thinking, Creative Thinking and Mathematical Thinking",
      "In this talk, Dr Zahari Othman truly inspired me in many different ways. I learned that metacognition means thinking about how I learned. The speaker said that people who do well at work are the ones who can learn new things quickly and not depend only on what they learn in university. This talk made me realize that good grades alone are not enough, so I should improve myself and build better learning habits before entering the industry"
    ]
  },
  {
    name: "Industry talk: Case Study: ORTECH", year: "2026", role: "Student participant",
    desc: "A case study is a detailed analysis of a real-life situation or organisation, used to understand how problems are identified, solved and what lessons can be learned from them.",
    image: "images/IMG_3752.WEBP",
    video: "",
    report: "https://nuralyanabila.github.io/S03-G6/Assignment%202%20ORTECH/S03-G6.pdf",
    log: "https://github.com/nuralyanabila/S03-G6/blob/main/Assignment%202%20ORTECH/Log%20Activity.md",
    // Tambah perenggan di sini nanti. Setiap perenggan ialah satu baris dalam tanda petikan, dipisahkan dengan koma.
    story: []
  },
];

// Projects: category must be "web", "programming" or "university"
const projects = [
  {
    title: "Engineering life cycle video",
    subtitle: "Case study: TNB Smart Meter",
    category: "university",
    desc: "A video presenting the engineering life cycle applied to the TNB Smart Meter case study.",
    tech: [],
    role: "",
    image: "images/IMG_3764.PNG",
    video: "https://www.youtube.com/watch?v=SU5RSeYvB2Y",
    link: ""
  },
];

// Typing effect phrases (hero headline)
const phrases = ["Building Ideas Through Technology.", "Aspiring Software Developer.", "Future IT Professional."];

/* ================= Rendering ================= */
const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const thumb = (img, label) => `<div class="thumb">${img ? `<img src="${esc(img)}" alt="${esc(label)}" loading="lazy">` : "Add photo / screenshot"}</div>`;

$("#skillGrid").innerHTML = skills.map((s) => `
  <div class="card"><h3>${esc(s.name)}</h3><p class="meta">${s.level}%</p>
  <div class="bar"><i data-level="${s.level}"></i></div></div>`).join("");

// Every activity card is clickable
$("#activityGrid").innerHTML = activities.map((a, i) => `
  <article class="card clickable" data-index="${i}" tabindex="0" role="button" aria-label="Read more: ${esc(a.name)}">
  ${thumb(a.image, a.name)}
  <h3>${esc(a.name)}</h3><p class="meta">${esc(a.year)} · ${esc(a.role)}</p><p>${esc(a.desc)}</p>
  <p class="more">Click to read more →</p></article>`).join("");

/* ================= Activity modal ================= */
const modal = $("#activityModal"), modalBody = $("#modalBody");
let lastFocus = null;

function openModal(i) {
  const a = activities[i];
  lastFocus = document.activeElement;
  modalBody.innerHTML = `
    ${a.image ? `<img class="modal-img" src="${esc(a.image)}" alt="${esc(a.name)}">` : ""}
    <h3 id="modalTitle">${esc(a.name)}</h3>
    <p class="meta">${esc(a.year)} · ${esc(a.role)}</p>
    ${(a.story || [a.desc]).map((p) => `<p>${esc(p)}</p>`).join("")}
    ${a.video || a.report || a.log ? `<div class="modal-links">
      ${a.video ? `<a class="btn primary" href="${esc(a.video)}" target="_blank" rel="noopener">▶ Watch on YouTube</a>` : ""}
      ${a.report ? `<a class="btn primary" href="${esc(a.report)}" target="_blank" rel="noopener">📄 Report</a>` : ""}
      ${a.log ? `<a class="btn ghost" href="${esc(a.log)}" target="_blank" rel="noopener">🗒️ Log Activity</a>` : ""}
    </div>` : ""}`;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}
function closeModal() {
  modal.classList.remove("open");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}

$("#activityGrid").addEventListener("click", (e) => {
  const c = e.target.closest(".clickable");
  if (c) openModal(c.dataset.index);
});
$("#activityGrid").addEventListener("keydown", (e) => {
  const c = e.target.closest(".clickable");
  if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModal(c.dataset.index); }
});
modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target.closest(".modal-close")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

/* ================= Projects ================= */
function renderProjects(filter = "all") {
  $("#projectGrid").innerHTML = projects.filter((p) => filter === "all" || p.category === filter).map((p) => `
    <article class="card">${thumb(p.image, p.title)}
    <h3>${esc(p.title)}</h3>
    ${p.subtitle ? `<p class="meta">${esc(p.subtitle)}</p>` : ""}
    <p>${esc(p.desc)}</p>
    ${p.tech && p.tech.length ? `<div class="tags">${p.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
    ${p.role ? `<p><b>My role:</b> ${esc(p.role)}</p>` : ""}
    ${p.video ? `<p><a href="${esc(p.video)}" target="_blank" rel="noopener">▶ Watch on YouTube</a></p>` : ""}
    ${p.link ? `<p><a href="${esc(p.link)}" target="_blank" rel="noopener">View on GitHub</a></p>` : ""}</article>`).join("");
}
renderProjects();

$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.filter);
});

/* ================= Typing effect ================= */
let pi = 0, ci = 0, deleting = false;
function type() {
  const word = phrases[pi];
  $("#typed").textContent = word.slice(0, ci);
  if (!deleting && ci === word.length) { deleting = true; return setTimeout(type, 1600); }
  if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
  ci += deleting ? -1 : 1;
  setTimeout(type, deleting ? 35 : 70);
}
type();

/* ================= Scroll reveal + skill bars ================= */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("visible");
    en.target.querySelectorAll(".bar i").forEach((b) => (b.style.width = b.dataset.level + "%"));
    io.unobserve(en.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ================= Navbar, theme, back-to-top ================= */
const nav = $("#navLinks"), menuBtn = $("#menuBtn");
menuBtn.addEventListener("click", () => menuBtn.setAttribute("aria-expanded", nav.classList.toggle("open")));
nav.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });

function setTheme(t) {
  document.documentElement.dataset.theme = t;
  $("#themeBtn").textContent = t === "dark" ? "☀" : "🌙";
  try { localStorage.setItem("theme", t); } catch (e) { /* storage unavailable */ }
}
let saved = "dark";
try { saved = localStorage.getItem("theme") || "dark"; } catch (e) { /* ignore */ }
setTheme(saved);
$("#themeBtn").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

const toTop = $("#toTop");
window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 500), { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ================= Contact form (mailto) and footer year ================= */
const MY_EMAIL = "wanmuhammaddanish@graduate.utm.my";
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get("message")}\n\nFrom: ${f.get("name")} (${f.get("email")})`;
  window.location.href = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(f.get("subject"))}&body=${encodeURIComponent(body)}`;
});
$("#year").textContent = new Date().getFullYear();
