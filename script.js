const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const root = document.documentElement;
const dialog = $("dialog");
const form = $("#form");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let english = false,
  filter = 0,
  current = 0,
  zoom = 1;
try {
  english = localStorage.getItem("lang") === "en";
} catch {}
function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
function t(pair) {
  const [fr, en] = pair.split("|");
  return english && en ? en : fr;
}
function label(el, pair) {
  el.setAttribute("aria-label", t(pair));
}
const paths = {
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  moon: "M21 14A10 10 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z",
  mail: "M2 5h20v14H2z M2 6l10 8L22 6",
  x: "M3 3h5l13 18h-5zM3 21l7-8m4-5 5-5",
  pin: "M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  web: "M2 4h20v16H2zM2 9h20M6 6.5h1",
  page: "M5 2h14v20H5zM9 7h6m-6 5h6m-6 5h3",
  work: "M2 7h20v14H2zM8 7V3h8v4M2 12h20m-10 0v3",
  code: "M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
  mobile: "M6 2h12v20H6zM11 18h2",
  design: "M3 3h18v18H3zM10 3v18m0-10h11",
  pen: "M3 21l2-6L18 2l4 4L9 19zM15 5l4 4",
};
const icon = (key) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
const nav = {
  accueil: "Accueil|Home",
  apropos: "À propos|About",
  projets: "Projets|Projects",
  competences: "Compétences|Skills",
  cv: "Parcours|Journey",
  contact: "Contact",
  certifications: "Certifications|Credentials",
  services: "Services",
};

const external = (url, text) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
function themeIcon() {
  const dark = root.dataset.theme === "dark";
  $("#theme").innerHTML = icon(dark ? "sun" : "moon");
  label(
    $("#theme"),
    dark
      ? "Activer le thème clair|Use light theme"
      : "Activer le thème sombre|Use dark theme",
  );
  $('meta[name="theme-color"]').content = dark ? "#070B14" : "#F8FAFC";
}
$("#theme").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  save("theme", root.dataset.theme);
  themeIcon();
};
function toggleMenu(open) {
  if (
    !open &&
    !$("#menu").classList.contains("open") &&
    $("#burger").dataset.ready
  )
    return;
  $("#burger").dataset.ready = "yes";
  $("#menu").classList.toggle("open", open);
  $("#burger").setAttribute("aria-expanded", open);
  label(
    $("#burger"),
    open ? "Fermer le menu|Close menu" : "Ouvrir le menu|Open menu",
  );
  if (open) $("#menu a").focus();
}
$("#burger").onclick = () => toggleMenu(!$("#menu").classList.contains("open"));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#menu").classList.contains("open")) {
    toggleMenu(false);
    $("#burger").focus();
  }
  if (
    dialog.open &&
    $("#viewer") &&
    ["ArrowLeft", "ArrowRight"].includes(e.key) &&
    zoom === 1
  ) {
    e.preventDefault();
    changeCert(e.key === "ArrowRight" ? 1 : -1);
  }
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header")) toggleMenu(false);
});
function tool(i) {
  return i === 7
    ? icon("web")
    : `<img width="30" height="30" alt="" src="assets/${tools[i].toLowerCase().replace(" ", "")}.svg">`;
}
$("#badges").innerHTML = [0, 1, 2].map((i) => `<i>${tool(i)}</i>`).join("");
$("#location").insertAdjacentHTML("afterbegin", icon("pin"));
const track = tools.map((name, i) => `<span>${tool(i)}${name}</span>`).join("");
$("#belt").innerHTML =
  `<div>${track}</div><div aria-hidden="true">${track}</div>`;
function pauseLabel() {
  const paused = $("#belt").classList.contains("paused");
  $("#pause").textContent = paused ? "▶" : "Ⅱ";
  label(
    $("#pause"),
    paused
      ? "Reprendre le défilement|Resume scrolling"
      : "Suspendre le défilement|Pause scrolling",
  );
}
$("#pause").onclick = () => {
  $("#belt").classList.toggle("paused");
  pauseLabel();
};

function screenshot(i, large = false) {
  const src = "assets/site" + i;
  return `<div class="browser"><img src="${src}.jpg" srcset="${src}.webp 640w, ${src}.jpg 1360w" sizes="${large ? "90vw" : "(max-width: 900px) 90vw, 45vw"}" width="1360" height="840" loading="lazy" decoding="async" alt="${t("Aperçu de |Preview of ")}${projects[i].name}"></div>`;
}
function links(i) {
  return (
    external(sites[i], t("Voir le projet|Live site")) +
    external(github + "/" + projects[i].repo, t("Voir le code|Source code"))
  );
}
function showProjects() {
  all("[data-filter]").forEach((btn, i) =>
    btn.setAttribute("aria-pressed", filter === i),
  );
  $("#projects").innerHTML = projects
    .map((p, i) => {
      if (filter && filter !== p.group && !(filter === 1 && i === 1)) return "";
      return `<article>${screenshot(i)}<div class="body"><small>${t(categories[p.group])}</small><h3>${p.name}</h3>
    <p>${t(p.intro)}</p><p class="tags">${p.stack}</p><div class="actions">
    <button data-case="${i}">${t("Étude de cas|Case study")}</button>${links(i)}</div></div></article>`;
    })
    .join("");
}
function showCase(i) {
  const p = projects[i];
  $("#detail").innerHTML =
    `<h2 id="modalTitle">${p.name}</h2>${screenshot(i, true)}
    <p>${t(p.intro)}</p><small>${p.stack}</small>
    ${["Mon rôle|My role", "Défi|Challenge", "Solution|Solution", "Apprentissage|Takeaway"].map((title, k) => `<h3>${t(title)}</h3><p>${t(p[["role", "challenge", "solution", "lesson"][k]])}</p>`).join("")}
    <div class="actions">${links(i)}</div>`;
  openDialog();
}
function openDialog() {
  cursor.style.opacity = 0;
  dialog.showModal();
  dialog.scrollTop = 0;
  $("#close").focus({ preventScroll: true });
}
function certificateInfo(i, issuer, date) {
  const prefix = i >= 4 ? "Participation · " : "";
  return prefix + issuer + " · " + date;
}
function changeCert(step) {
  current = (current + step + certificates.length) % certificates.length;
  const [file, title, issuer, date] = certificates[current];
  $("#modalTitle").textContent = title;
  $("#issuer").textContent = certificateInfo(current, issuer, date);
  const image = $("#viewer img");
  image.onload = () =>
    image.style.setProperty(
      "--aspect",
      image.naturalWidth / image.naturalHeight,
    );
  image.style.removeProperty("--aspect");
  image.src = "assets/" + file + ".png";
  $("#viewer img").alt = title;
  setZoom(1);
}
function setZoom(value) {
  zoom = Math.min(4, Math.max(1, value));
  $("#viewer img").style.setProperty("--zoom", zoom);
  $("#less").disabled = zoom === 1;
  $("#more").disabled = zoom === 4;
  $("#viewer").scrollTo(0, 0);
}
function showCert(i) {
  $("#detail").innerHTML =
    `<h2 id="modalTitle" aria-live="polite"></h2><p id="issuer"></p>
  <div class="actions"><button id="prev">${t("Précédent|Previous")}</button><button id="less">−</button><button id="more">+</button><button id="next">${t("Suivant|Next")}</button><button id="full">⛶</button></div>
  <div id="viewer" tabindex="0"><img alt=""></div>`;
  [
    "Précédent|Previous",
    "Réduire|Zoom out",
    "Agrandir|Zoom in",
    "Suivant|Next",
    "Plein écran|Toggle fullscreen",
  ].forEach((s, k) => label($("#detail button:nth-child(" + (k + 1) + ")"), s));
  $("#prev").onclick = () => changeCert(-1);
  $("#next").onclick = () => changeCert(1);
  $("#less").onclick = () => setZoom(zoom - 0.5);
  $("#more").onclick = () => setZoom(zoom + 0.5);
  $("#full").hidden = !document.fullscreenEnabled;
  $("#full").onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await $("#detail").requestFullscreen();
    } catch {
      $("#full").hidden = true;
    }
  };
  let start;
  $("#viewer").ontouchstart = (e) => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  };
  $("#viewer").ontouchend = (e) => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    if (Math.abs(dx) < Math.abs(e.changedTouches[0].clientY - start.clientY))
      return;
    if (zoom === 1 && Math.abs(dx) > 70) changeCert(dx < 0 ? 1 : -1);
  };
  current = i;
  changeCert(0);
  openDialog();
}
function closeDialog() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if (motion.matches) return dialog.close();
  dialog
    .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160 })
    .finished.then(() => dialog.close());
}
dialog.oncancel = (e) => {
  e.preventDefault();
  closeDialog();
};
$("#close").onclick = closeDialog;
dialog.onclick = (e) => {
  const r = dialog.getBoundingClientRect();
  if (
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom
  ) {
    if (e.target === dialog) closeDialog();
  }
};
document.addEventListener("click", (e) => {
  const el = e.target.closest("a,button");
  if (!e.target.closest("#burger")) toggleMenu(false);
  if (!el) return;
  const d = el.dataset;
  if ("filter" in d) {
    filter = +d.filter;
    showProjects();
    describeActions();
  }
  if ("case" in d) showCase(+d.case);
  if ("cert" in d) showCert(+d.cert);
  if ("service" in d) {
    $("#request").value = "s" + d.service;
    $("#request").dispatchEvent(new Event("input", { bubbles: true }));
    form.elements.nom.focus({ preventScroll: true });
  }
});

const fields = all("input,select,textarea");
fields.forEach((field, i) => {
  field.insertAdjacentHTML(
    "afterend",
    `<span class="error" id="error${i}"></span>`,
  );
  field.setAttribute("aria-describedby", "error" + i);
});
function validate(field) {
  const value = field.value.trim();
  const error = !value
    ? "Champ obligatoire.|This field is required."
    : field.validity.typeMismatch
      ? "Saisissez une adresse e-mail valide.|Enter a valid email address."
      : field.name === "message" && value.length < 20
        ? "Écrivez au moins 20 caractères.|Please enter at least 20 characters."
        : "";
  field.setAttribute("aria-invalid", !!error);
  field.nextElementSibling.textContent = t(error);
  return !error;
}
function hint() {
  $("#status").textContent = t(
    "Votre application mail s’ouvrira. Vous pourrez relire et envoyer le message.|Your email app will open so you can review and send your message.",
  );
}
form.oninput = (e) => {
  if (e.target.getAttribute("aria-invalid") === "true") validate(e.target);
  hint();
};
form.onsubmit = (e) => {
  e.preventDefault();
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) return invalid[0].focus();
  const button = $("#form button");
  if (button.disabled) return;
  button.disabled = true;
  setTimeout(() => (button.disabled = false), 1800);
  const subject = $("#request").selectedOptions[0].text;
  const body =
    form.elements.message.value.trim() +
    "\n\n" +
    form.elements.nom.value.trim() +
    " (" +
    form.elements.email.value +
    ")";
  $("#status").textContent = t(
    "Brouillon préparé. Confirmez l’envoi dans votre messagerie. Si elle ne s’ouvre pas, copiez mon adresse.|Draft prepared. Send it in your email app. If it does not open, copy my email address.",
  );
  location.href =
    "mailto:" +
    email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
};
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(email);
    $("#feedback").textContent = t("Adresse copiée.|Address copied.");
  } catch {
    $("#feedback").textContent =
      t("Copiez cette adresse manuellement — |Copy this address manually — ") +
      email;
  }
};
function updateToolAccess() {
  const strip = $(".mask");
  if (motion.matches) {
    strip.tabIndex = 0;
    strip.setAttribute("role", "region");
    label(strip, "Technologies utilisées|Technologies used");
  } else {
    strip.removeAttribute("tabindex");
    strip.removeAttribute("role");
    strip.removeAttribute("aria-label");
    strip.scrollLeft = 0;
  }
}
motion.addEventListener("change", updateToolAccess);
function render() {
  updateToolAccess();
  root.lang = english ? "en" : "fr";
  document.title =
    "Angélo Koffi EDEMNAWO | " +
    t("Développeur Web Front-End au Togo|Front-End Web Developer in Togo");
  all("[data-en]").forEach((el) => {
    el.dataset.fr ??= el.textContent;
    el.textContent = english ? el.dataset.en : el.dataset.fr;
  });
  $("#lang").innerHTML = english ? "FR / <b>EN</b>" : "<b>FR</b> / EN";
  label($("#lang"), english ? "Switch to French" : "Passer en anglais");
  $("#menu").innerHTML = Object.entries(nav)
    .map(([id, title]) => `<a href="#${id}">${t(title)}</a>`)
    .join("");
  label($("#menu"), "Navigation principale|Main navigation");
  delete $("#burger").dataset.ready;
  toggleMenu(false);
  themeIcon();
  pauseLabel();
  label($("#close"), "Fermer|Close");
  $("#social").innerHTML =
    `<a href="${github}" aria-label="GitHub">${tool(5)}</a><a href="https://x.com/Ange_Dev0" aria-label="X">${icon("x")}</a><a href="mailto:${email}" aria-label="E-mail">${icon("mail")}</a>${linkedin ? '<a href="' + linkedin + '" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor;stroke:none"><circle cx="4.5" cy="4.5" r="2.2"/><path d="M2.5 8h4v13h-4zM9 8h3.8v1.8c.8-1.4 2.2-2.2 4.1-2.2 3.6 0 4.6 2.4 4.6 6V21h-4v-6.9c0-1.8-.3-3-2.1-3-2 0-2.4 1.5-2.4 3.2V21H9z"/></svg></a>' : ""}`;
  $("#stats").innerHTML = [projects.length, certificates.length, tools.length]
    .map(
      (n, i) =>
        `<a href="#${["projets", "certifications", "competences"][i]}"><b>${n}</b>${t(["Projets|Projects", "Documents|Credentials", "Outils|Tools"][i])}</a>`,
    )
    .join("");
  $("#filters").innerHTML = categories
    .map((c, i) => `<button data-filter="${i}">${t(c)}</button>`)
    .join("");
  showProjects();
  $("#skills").innerHTML = skills
    .map(
      ([name, state, list, i], k) =>
        `<div class="line">${icon(["code", "design", "work", "page", "web"][k])}<h3>${t(name)}<small>${t(state)}</small></h3><p>${t(list)}</p>${i !== undefined ? `<button data-case="${i}">${projects[i].name}</button>` : ""}</div>`,
    )
    .join("");
  $("#certs").innerHTML = certificates
    .map(
      ([file, title, issuer, date], i) =>
        `<article><img src="assets/${file}.webp" width="640" height="440" alt="${title}" loading="lazy" decoding="async"><div class="body"><small>${certificateInfo(i, issuer, date)}</small><h3>${title}</h3><div class="actions"><button data-cert="${i}">${t("Agrandir|Enlarge")}</button>${external("assets/" + file + ".png", t("Consulter|Open original"))}${i === 0 ? external("https://freecodecamp.org/certification/angelo2006/responsive-web-design", t("Vérifier|Verify")) : ""}</div></div></article>`,
    )
    .join("");
  const expanded = all("#timeline details").map((item) => item.open);
  $("#timeline").innerHTML = journey
    .map(
      ([title, body], i) =>
        `<details ${expanded[i] ? "open" : ""}><summary><small>${t(i < 5 || i === 6 ? "Terminé|Completed" : i === 8 ? "Objectif|Goal" : "En cours|In progress")}</small>${t(title)}</summary><p>${t(body)}</p></details>`,
    )
    .join("");
  const offer = (s, i) =>
    `<a href="#form" data-service="${i}">${t(s[0])}</a>`;
  $("#offers").innerHTML = services
    .map(
      (s, i) =>
        `<div class="line">${icon(["web", "page", "work", "code", "mobile", "design", "pen"][i])}<h3>${offer(s, i)}</h3><p>${t(s[1])}</p></div>`,
    )
    .join("");
  const selected = $("#request").value;
  $("#request").innerHTML =
    [
      "Choisir une demande|Choose an enquiry",
      "Opportunité de stage|Internship opportunity",
      "Opportunité professionnelle|Job opportunity",
      "Création de site web|Website development",
      "Collaboration",
      "Autre|Other",
    ]
      .map((s, i) => `<option value="${i || ""}">${t(s)}</option>`)
      .join("") +
    services
      .map((s, i) => `<option value="s${i}">${t(s[0])}</option>`)
      .join("");
  $("#request").value = selected;
  all('[aria-invalid="true"]').forEach(validate);
  hint();
  $("#feedback").textContent = "";
  $("footer").innerHTML =
    `<div class="columns"><div>${$(".brand").outerHTML}<p>${$(".hero strong").textContent}<br>Lomé, Togo</p></div><div>${$("#menu").innerHTML}</div><div>${services.slice(0, 4).map(offer).join("")}</div><div>${external(github, "GitHub")}${linkedin ? external(linkedin, "LinkedIn") : ""}${external("https://x.com/Ange_Dev0", "X")}<a href="mailto:${email}">E-mail</a><a href="tel:+22892603558">+228 92 60 35 58</a></div></div>
  <details><summary>${t("Confidentialité|Privacy")}</summary><p>${t("Ce site mémorise le thème et la langue dans votre navigateur. Le formulaire prépare un brouillon dans votre messagerie sans enregistrer vos coordonnées sur ce site. GitHub Pages héberge les fichiers. Les sites externes appliquent leurs propres politiques.|This site stores theme and language preferences in your browser. The form prepares a draft in your email app without saving your details on this site. GitHub Pages hosts the files. External sites have their own privacy policies.")}</p></details>
  <a href="#accueil">${t("Retour en haut|Back to top")}</a>
  <p>Designed &amp; Developed by Angélo Koffi EDEMNAWO<br>Front-End Development Internship Project — CodeAlpha<br>© ${new Date().getFullYear()} AngeDev.tech. ${t("Tous droits réservés.|All rights reserved.")}</p>`;
  describeActions();
  observe();
}
function describeActions() {
  for (const article of all("article")) {
    const title = article.querySelector("h3").textContent;
    for (const action of article.querySelectorAll("a,button"))
      action.setAttribute("aria-label", action.textContent + " — " + title);
  }
}
let spy, reveal;
function observe() {
  if (!window.IntersectionObserver) return;
  reveal?.disconnect();
  watchSections();
  watchReveals();
}
function watchSections() {
  spy?.disconnect();
  spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          all("#menu a").forEach((a) => {
            if (a.hash === "#" + entry.target.id)
              a.setAttribute("aria-current", "location");
            else a.removeAttribute("aria-current");
          });
        }
    },
    { rootMargin: "-90px 0px -" + Math.max(0, innerHeight - 150) + "px 0px" },
  );
  all("section").forEach((s) => spy.observe(s));
}
let resizeTimer;
addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (window.IntersectionObserver) watchSections();
  }, 120);
  if (innerWidth > 1140) toggleMenu(false);
});
function watchReveals() {
  reveal = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (target.id === "belt") {
        target.classList.toggle("away", !isIntersecting);
        continue;
      }
      if (!isIntersecting) continue;
      target.classList.add("enter");
      if (target.id === "stats" && !motion.matches) {
        all("#stats b").forEach((el) => {
          const total = Number(el.textContent),
            start = performance.now();
          function frame(now) {
            const ratio = Math.min(1, (now - start) / 650);
            el.textContent = Math.round(total * ratio);
            if (ratio < 1) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        });
      }
      reveal.unobserve(target);
    }
  });
  all("#belt,h2,article,#timeline details,#stats").forEach((s) =>
    reveal.observe(s),
  );
}
$("#lang").onclick = () => {
  english = !english;
  save("lang", english ? "en" : "fr");
  render();
};
render();
addEventListener(
  "scroll",
  () => {
    $("#progress").style.transform =
      "scaleX(" + scrollY / Math.max(1, root.scrollHeight - innerHeight) + ")";
  },
  { passive: true },
);
const pointer = matchMedia(
  "(hover:hover) and (pointer:fine) and (min-width:900px)",
);
const cursor = $("#cursor");
let pending = false,
  slow = 0;
addEventListener("pointermove", (e) => {
  if (
    dialog.open ||
    !pointer.matches ||
    motion.matches ||
    e.pointerType !== "mouse" ||
    slow > 5 ||
    pending
  )
    return;
  pending = true;
  const start = performance.now();
  requestAnimationFrame(() => {
    pending = false;
    slow = performance.now() - start > 55 ? slow + 1 : 0;
    cursor.style.opacity =
      slow > 5 || e.target.closest("input,select,textarea") ? 0 : 1;
    cursor.style.transform = `translate(${e.clientX}px,${e.clientY}px) scale(${e.target.closest("article") ? 1.6 : 1})`;
    if (scrollY < innerHeight) {
      $("#accueil").style.setProperty("--mx", e.clientX + "px");
      $(".portrait").style.translate =
        (e.clientX / innerWidth - 0.5) * 12 + "px 0";
    }
    const target = e.target.closest("#projects article,.btn");
    if (target) {
      const box = target.getBoundingClientRect();
      const dx = e.clientX - box.left - box.width / 2;
      target.style.rotate = target.matches("article")
        ? "y " + (dx / box.width) * 4 + "deg"
        : "none";
      target.style.translate = target.matches(".btn")
        ? dx * 0.025 + "px"
        : "none";
      target.onpointerleave = () => {
        target.style.rotate = "";
        target.style.translate = "";
      };
    }
  });
});
document.onpointerleave = () => (cursor.style.opacity = 0);
