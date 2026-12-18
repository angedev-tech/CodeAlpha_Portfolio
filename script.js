const root = document.documentElement;

const projects = [
  {
    name: "Youth Connect",
    context: "Forum communautaire destiné aux jeunes francophones.",
    role: "Interface responsive, contenu et interactions JavaScript.",
    challenge: "Présenter plusieurs ressources dans une navigation claire sur mobile.",
    solution: "Une structure simple, des cartes lisibles et des parcours guidés.",
    technologies: "HTML · CSS · JavaScript",
    image: "assets/youthconnect-1400.jpg",
    alt: "Aperçu du forum communautaire Youth Connect",
    live: "https://youth-connect-eight.vercel.app/",
    code: "https://github.com/angedev-tech/youth-connect-eight"
  },
  {
    name: "Solana Academy",
    context: "Parcours interactif en dix missions pour découvrir Solana.",
    role: "Interface, progression des missions et adaptation responsive.",
    challenge: "Rendre un contenu Web3 accessible à des débutants.",
    solution: "Des missions courtes, des étapes visibles et une interface disponible en cinq langues.",
    technologies: "Web3 · Solana · Rust",
    image: "assets/hero.jpg",
    alt: "Illustration utilisée pour présenter Solana Academy",
    live: "https://solana-academy-mu.vercel.app/",
    code: "https://github.com/angedev-tech/solana-academy-mu"
  },
  {
    name: "Délicia’s Délices",
    context: "Site vitrine d’une pâtisserie de Lomé.",
    role: "Intégration de la présentation, des produits et du contact.",
    challenge: "Mettre rapidement en avant les produits et faciliter la prise de contact.",
    solution: "Une page mobile-first, des sections produits et un accès direct à WhatsApp.",
    technologies: "HTML · CSS · JavaScript",
    image: "assets/hero.jpg",
    alt: "Illustration du site vitrine Délicia’s Délices",
    live: "https://delicias-delices.vercel.app/",
    code: "https://github.com/angedev-tech/delicias-delices"
  },
  {
    name: "Portfolio AngeDev.tech",
    context: "Portfolio professionnel présentant les projets et parcours.",
    role: "Conception, intégration et maintenance du site statique.",
    challenge: "Présenter plusieurs preuves sans rendre la navigation difficile.",
    solution: "Une structure éditoriale, des thèmes contrastés et des liens directs vers les réalisations.",
    technologies: "HTML · CSS · JavaScript",
    image: "assets/logo-angelo.jpg",
    alt: "Logo AngeDev.tech",
    live: "https://angedev-tech.github.io/CodeAlpha_Portfolio/",
    code: "https://github.com/angedev-tech/CodeAlpha_Portfolio"
  }
];

const skills = [
  { name: "HTML", level: "À l’aise", evidence: "Structuration sémantique, formulaires et contenu accessible sur les projets publics." },
  { name: "CSS", level: "À l’aise", evidence: "Mises en page responsive, thèmes clair/sombre et systèmes de variables." },
  { name: "JavaScript", level: "En progression", evidence: "Interactions, données de contenu, thème, menu et formulaire sur ce portfolio." },
  { name: "Git / GitHub", level: "En progression", evidence: "Dépôt GitHub, publication GitHub Pages et liens vers les réalisations." },
  { name: "Solana / Rust", level: "Découverte", evidence: "Participation à Solana Academy dans le cadre d’un parcours d’apprentissage." }
];

const certificates = [
  { period: "En cours", title: "Développeur web front-end en formation", issuer: "HTML, CSS, JavaScript et interfaces responsive" },
  { period: "Certificat", title: "Conception web responsive", issuer: "freeCodeCamp", image: "assets/freecodecamp.png", alt: "Certificat Conception web responsive de freeCodeCamp" },
  { period: "Certificat", title: "Full-Stack Development 101", issuer: "Simplilearn SkillUp", image: "assets/simplilearn-full-stack.png", alt: "Certificat Full-Stack Development 101 de Simplilearn SkillUp" },
  { period: "Certificat", title: "GitHub Copilot Fundamentals", issuer: "Simplilearn SkillUp", image: "assets/github-copilot-fundamentals.png", alt: "Certificat GitHub Copilot Fundamentals de Simplilearn SkillUp" },
  { period: "Attestation", title: "Fin de parcours", issuer: "The Hacking Project", image: "assets/hacking-project.png", alt: "Attestation de fin de parcours The Hacking Project" }
];

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function renderProjects() {
  const grid = document.querySelector("#project-grid");
  grid.innerHTML = projects.map(project => `
    <article class="card">
      <img src="${project.image}" width="${project.image.includes("youth") ? "1400" : project.image.includes("logo") ? "1254" : "640"}" height="${project.image.includes("youth") ? "685" : project.image.includes("logo") ? "1254" : "618"}" loading="${project.name === "Youth Connect" ? "eager" : "lazy"}" decoding="async" alt="${escapeHtml(project.alt)}">
      <div class="card-body">
        <h3>${escapeHtml(project.name)}</h3>
        <p>${escapeHtml(project.context)} ${escapeHtml(project.challenge)} ${escapeHtml(project.solution)}</p>
        <p class="card-tags">${escapeHtml(project.technologies)}</p>
        <div class="card-links">
          <a href="${project.live}" target="_blank" rel="noopener noreferrer" aria-label="Voir ${escapeHtml(project.name)} sur le site (nouvelle fenêtre)">Voir le site <span aria-hidden="true">↗</span></a>
          <a href="${project.code}" target="_blank" rel="noopener noreferrer" aria-label="Voir le code de ${escapeHtml(project.name)} sur GitHub (nouvelle fenêtre)">Voir le code <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  `).join("");
}

function renderSkills() {
  document.querySelector("#skills").innerHTML = skills.map(skill => `
    <article class="skill-card">
      <div><b>${escapeHtml(skill.name)}</b><span>${escapeHtml(skill.level)}</span></div>
      <p>${escapeHtml(skill.evidence)}</p>
    </article>
  `).join("");
}

function renderCertificates() {
  document.querySelector("#timeline").innerHTML = certificates.map(certificate => `
    <li>
      <time>${escapeHtml(certificate.period)}</time>
      <h3>${escapeHtml(certificate.title)}</h3>
      <p>${escapeHtml(certificate.issuer)}</p>
      ${certificate.image ? `<button type="button" class="certificate-button" data-image="${certificate.image}" data-title="${escapeHtml(certificate.title)}" data-alt="${escapeHtml(certificate.alt)}">Voir le document</button>` : ""}
    </li>
  `).join("");
}

renderProjects();
renderSkills();
renderCertificates();

document.querySelector("#year").textContent = String(new Date().getFullYear());

const themeButton = document.querySelector("#theme");
const savedTheme = (() => {
  try { return localStorage.getItem("theme"); } catch { return null; }
})();
const systemTheme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

function applyTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeButton.setAttribute("aria-label", isDark ? "Activer le thème clair" : "Activer le thème sombre");
  themeButton.querySelector("span").textContent = isDark ? "☀" : "◐";
}

applyTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : systemTheme);
themeButton.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try { localStorage.setItem("theme", nextTheme); } catch {}
});

const burger = document.querySelector(".burger");
const menu = document.querySelector("#primary-navigation");
function toggleMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
}
burger.addEventListener("click", () => toggleMenu(!menu.classList.contains("open")));
menu.addEventListener("click", event => {
  if (event.target.closest("a")) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    toggleMenu(false);
    burger.focus();
  }
});

const menuLinks = [...menu.querySelectorAll("a")];
const sections = menuLinks.map(link => document.querySelector(link.hash));
const progress = document.querySelector("#progress");

function updateScroll() {
  const max = root.scrollHeight - innerHeight;
  progress.style.width = max > 0 ? `${Math.min(100, (scrollY / max) * 100)}%` : "0";
  let current = null;
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= 140) current = section;
  });
  menuLinks.forEach(link => {
    if (link.hash === `#${current?.id}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
addEventListener("scroll", updateScroll, { passive: true });
addEventListener("resize", updateScroll);
updateScroll();

const dialog = document.querySelector("#certificate-dialog");
const dialogTitle = document.querySelector("#certificate-title");
const dialogImage = document.querySelector("#certificate-image");
document.querySelector("#timeline").addEventListener("click", event => {
  const button = event.target.closest(".certificate-button");
  if (!button) return;
  dialogTitle.textContent = button.dataset.title;
  dialogImage.src = button.dataset.image;
  dialogImage.alt = button.dataset.alt;
  dialog.showModal();
});
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

function setError(input, message) {
  input.setAttribute("aria-invalid", message ? "true" : "false");
  const error = document.querySelector(`#${input.id}-error`);
  if (error) error.textContent = message;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  status.textContent = "";

  if (form.elements.website.value.trim()) {
    status.textContent = "Impossible d’envoyer ce message.";
    return;
  }

  const name = form.elements.name;
  const email = form.elements.email;
  const message = form.elements.message;
  let isValid = true;

  if (!name.value.trim()) {
    setError(name, "Saisissez votre nom.");
    isValid = false;
  } else {
    setError(name, "");
  }

  if (!email.value.trim()) {
    setError(email, "Saisissez votre adresse e-mail.");
    isValid = false;
  } else if (!email.checkValidity()) {
    setError(email, "Utilisez une adresse e-mail valide, comme nom@example.com.");
    isValid = false;
  } else {
    setError(email, "");
  }

  if (message.value.trim().length < 20) {
    setError(message, "Écrivez au moins 20 caractères pour décrire votre demande.");
    isValid = false;
  } else {
    setError(message, "");
  }

  if (!isValid) {
    status.textContent = "Corrigez les champs indiqués avant d’ouvrir votre messagerie.";
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  const subject = encodeURIComponent("Message depuis le portfolio");
  const body = encodeURIComponent(
    `${message.value.trim()}\n\nNom : ${name.value.trim()}\nE-mail : ${email.value.trim()}`
  );
  status.textContent = "Votre message est prêt. Confirmez l’envoi dans votre application e-mail.";
  window.location.href = `mailto:edemnawokoffiangelo@email.com?subject=${subject}&body=${body}`;
});
