
import { track } from "./analytics.js";
import { projects } from "../projects/projects.data.js";
import { renderTech } from "../projects/tech-icons.js";

function renderFiche(proj) {
  const d = proj.detail;
  const num = String(projects.indexOf(proj) + 1).padStart(2, "0");
  const cat = d.cat || proj.cat || "";
  const title = d.title || proj.title || "";
  const tags = (d.stack || []).map((t) => `<li>${t}</li>`).join("");
  const techs = (d.tech || []).map(renderTech).join("");
  const body = d.sections
    ? d.sections
        .map(
          (s) => `<section class="project__section">
              <h4 class="project__section-title">${s.heading}</h4>
              <p>${s.text}</p>
            </section>`
        )
        .join("")
    : (d.body || []).map((p) => `<p>${p}</p>`).join("");
  const links = (d.links || [])
    .map(
      (l) =>
        `<a class="project__link" href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`
    )
    .join("");
  const g = d.gallery;
  const imgs = g
    ? g.images
        .map(
          (im) =>
            `<img src="${im.src}" alt="${im.alt}" loading="lazy" width="${im.width}" height="${im.height}" style="--r: ${(im.width / im.height).toFixed(3)}" />`
        )
        .join("")
    : "";

  const tools = techs
    ? `<ul class="project__techs" aria-label="Technologies utilisées">${techs}</ul>`
    : tags
      ? `<ul class="project__tags">${tags}</ul>`
      : "";
  const spec = `<dl class="project__spec">
      <div class="project__spec-row"><dt>N°</dt><dd>${num}</dd></div>
      ${cat ? `<div class="project__spec-row"><dt>Catégorie</dt><dd>${cat}</dd></div>` : ""}
      ${tools ? `<div class="project__spec-row"><dt>Outils</dt><dd>${tools}</dd></div>` : ""}
    </dl>`;

  const demo = d.demo
    ? `<div class="project__demo">
         <div class="project__phone">
           <div class="project__screen">
             <iframe
               class="project__iframe"
               src="${d.demo.url}"
               title="${d.demo.title || "Démo de l'application"}"
               loading="lazy"
               allow="clipboard-write"
             ></iframe>
           </div>
         </div>
         ${
           d.qr
             ? `<figure class="project__qr">
                  <img src="${d.qr.src}" alt="QR code pour ouvrir l'application sur mobile" width="235" height="234" loading="lazy" />
                  <figcaption>${d.qr.label || "Scannez pour tester sur votre mobile."}</figcaption>
                </figure>`
             : ""
         }
       </div>`
    : "";
  const gallery = g
    ? `<div class="project__gallery${g.screens ? " project__gallery--screens" : ""}">${imgs}</div>`
    : "";

  return `
    <article class="project">
      <div class="project__main">
        <header class="project__head">
          <h3 class="project__title" id="modal-title">${title}</h3>
          ${d.tagline ? `<p class="project__tagline">${d.tagline}</p>` : ""}
        </header>
        ${spec}
        <div class="project__text${d.sections ? " project__text--sections" : ""}">${body}</div>
        ${links ? `<div class="project__links">${links}</div>` : ""}
      </div>
      ${demo || gallery ? `<div class="project__media">${demo}${gallery}</div>` : ""}
    </article>`;
}

function layoutGallery(gallery) {
  const width = gallery.clientWidth;
  if (!width || gallery._width === width) return;
  gallery._width = width;
  const imgs = [...gallery.querySelectorAll("img")];
  const ratios = imgs.map((im) => im.width / im.height || 1);
  const gap = parseFloat(getComputedStyle(gallery).rowGap) || 0;
  const small = width < 560;
  const target = small ? 170 : Math.min(380, Math.max(240, innerHeight * 0.42));
  const perRow = small ? 2 : 3;

  const n = ratios.length;
  const best = new Array(n + 1).fill(null);
  best[n] = { cost: 0, next: n };
  for (let i = n - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i; j < n; j++) {
      sum += ratios[j];
      const h = (width - gap * (j - i)) / sum;
      const d = (h - target) / target;
      const cost = d * d * (h > target * 1.7 ? 6 : 1) + best[j + 1].cost;
      if (!best[i] || cost < best[i].cost) best[i] = { cost, next: j + 1 };
      if (j - i + 1 >= perRow) break;
    }
  }

  const rows = document.createDocumentFragment();
  for (let i = 0; i < n; i = best[i].next) {
    const row = document.createElement("div");
    row.className = "project__row";
    imgs.slice(i, best[i].next).forEach((im) => row.appendChild(im));
    rows.appendChild(row);
  }
  gallery.replaceChildren(rows);
}

function initModal() {
  const modal = document.getElementById("modal");
  const body = document.getElementById("modal-body");
  if (!modal || !body) return;

  const dialog = modal.querySelector(".modal__dialog");
  const closeBtn = modal.querySelector(".modal__close");
  let lastFocused = null;

  const isOpen = () => modal.classList.contains("is-open");

  const galleryObserver =
    "ResizeObserver" in window
      ? new ResizeObserver((entries) => entries.forEach((e) => layoutGallery(e.target)))
      : { observe() {} };

  function open(id) {
    const tpl = document.getElementById("detail-" + id);
    const proj = projects.find((p) => p.id === id && p.detail);
    if (!tpl && !proj) return;
    if (proj) track("open_project", { project: id });

    body.innerHTML = "";
    if (tpl) {
      body.appendChild(tpl.content.cloneNode(true));
    } else {
      body.innerHTML = renderFiche(proj);
    }
    body.scrollTop = 0;

    const titleEl = body.querySelector(".project__title, #modal-title");
    dialog.setAttribute(
      "aria-label",
      titleEl ? titleEl.textContent.trim() : "Détail du projet"
    );

    modal.classList.toggle("modal--project", !tpl);

    lastFocused = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    const gallery = body.querySelector(".project__gallery");
    if (gallery) {
      layoutGallery(gallery);
      galleryObserver.observe(gallery);
    }

    closeBtn.focus();
    document.addEventListener("keydown", onKeydown);
  }

  function close() {
    if (!isOpen()) return;

    if (/^#projet-/i.test(location.hash)) {
      history.replaceState(null, "", location.pathname + location.search);
    }

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    document.removeEventListener("keydown", onKeydown);

    window.setTimeout(() => {
      if (!isOpen()) body.innerHTML = "";
    }, 300);

    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function onKeydown(e) {
    if (e.key === "Escape") {
      close();
      return;
    }
    if (e.key === "Tab") trapFocus(e);
  }

  function trapFocus(e) {
    const focusables = dialog.querySelectorAll(
      'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-project]");
    if (trigger) open(trigger.getAttribute("data-project"));
  });

  modal.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", close);
  });

  function openFromHash() {
    const m = location.hash.match(/^#projet-([a-z0-9-]+)$/i);
    if (!m) return;
    const proj = projects.find((p) => p.id === m[1]);
    if (proj && proj.cardHref) return location.replace(proj.cardHref);
    open(m[1]);
  }
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initModal);
} else {
  initModal();
}
