// ============================================================
//  Études de cas — gabarit de page (génère le HTML statique)
// ============================================================
// renderCaseStudy(entry, allEntries) renvoie le document HTML complet d'une
// page /realisations/<slug>. Le contenu est inliné (indexable), et les
// fragments partagés sont inclus via <!--#include partials/...--> (résolus
// par le plugin html-partials de Vite, en dev comme au build).

import { projects } from "../projects/projects.data.js";

const SITE = "https://www.diurnstudio.fr";
const INDEX_URL = `${SITE}/realisations`;

const p = (html) => `<p>${html}</p>`;

function renderFacts(entry) {
  const facts = (entry.facts || [])
    .map(
      (f) => `          <div class="case-study__fact">
            <dt class="case-study__fact-label">${f.label}</dt>
            <dd class="case-study__fact-value">${f.value}</dd>
          </div>`
    )
    .join("\n");

  const live = entry.live
    ? `        <a class="case-study__live" href="${entry.live.url}" target="_blank" rel="noopener">${entry.live.label}</a>`
    : "";

  return `      <div class="case-study__facts-wrap">
        <dl class="case-study__facts">
${facts}
        </dl>
${live}
      </div>`;
}

// Texte brut d'une question ou d'une réponse (sans balises, espaces normaux),
// pour que le JSON-LD reprenne exactement le texte affiché.
const plainText = (t) =>
  t
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// JSON-LD FAQPage généré depuis la section « faq » de l'étude, s'il y en a une.
function renderFaqJsonLd(entry) {
  const faq = (entry.sections || []).find((s) => s.type === "faq");
  if (!faq) return "";
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((it) => ({
      "@type": "Question",
      name: plainText(it.q),
      acceptedAnswer: { "@type": "Answer", text: plainText(it.a) },
    })),
  };
  return `
    <!-- Données structurées : questions fréquentes (FAQPage) -->
    <script type="application/ld+json">
${JSON.stringify(data, null, 2)}
    </script>`;
}

// Images et vidéos d'une mosaïque. full: true = toute la largeur ; une vidéo
// joue en boucle, sans le son, avec un bouton pour la mettre en pause.
function renderFigures(images) {
  return images
    .map((im) => {
      const cls = `cs-fig${im.full ? " cs-fig--full" : ""}${im.narrow ? " cs-fig--narrow" : ""}`;
      const caption = im.caption ? `\n              <figcaption class="cs-fig__caption">${im.caption}</figcaption>` : "";
      if (im.video) {
        return `            <figure class="${cls} cs-fig--video">
              <video src="${im.video}" poster="${im.src}" width="${im.width}" height="${im.height}" muted loop playsinline preload="none" data-autoplay aria-label="${im.alt}"></video>
              <button class="cs-fig__toggle" type="button" data-video-toggle aria-label="Mettre la vidéo en pause">Pause</button>${caption}
            </figure>`;
      }
      return `            <figure class="${cls}">
              <img src="${im.src}" alt="${im.alt}" loading="lazy" width="${im.width}" height="${im.height}" />${caption}
            </figure>`;
    })
    .join("\n");
}

// Palette : de vraies couleurs (pas une image), avec leur code et leur rôle.
function renderPalette(colors) {
  const items = colors
    .map(
      (c) => `            <li class="cs-swatch${c.dark ? " cs-swatch--dark" : ""}" style="--swatch: ${c.hex}">
              <span class="cs-swatch__name">${c.name}</span>
              <span class="cs-swatch__hex">${c.hex}</span>
              <span class="cs-swatch__role">${c.role}</span>
            </li>`
    )
    .join("\n");
  return `
          <ul class="cs-palette" aria-label="Palette">
${items}
          </ul>`;
}

function renderSection(section) {
  if (section.type === "text") {
    const body = section.paragraphs.map((t) => `          ${p(t)}`).join("\n");
    return `        <section class="landing__section">
          <h2>${section.heading}</h2>
${body}
        </section>`;
  }

  if (section.type === "cards") {
    const intro = section.intro ? `          ${p(section.intro)}\n` : "";
    const cards = section.cards
      .map(
        (c) => `            <li class="case-study__card">
              <h3 class="case-study__card-title">${c.title}</h3>
              <p>${c.text}</p>
            </li>`
      )
      .join("\n");
    return `        <section class="landing__section">
          <h2>${section.heading}</h2>
${intro}          <ul class="case-study__cards">
${cards}
          </ul>
        </section>`;
  }

  if (section.type === "gallery") {
    const figs = section.images
      .map(
        (im) => `          <figure class="case-study__fig${im.full ? " case-study__fig--full" : ""}">
            <img src="${im.src}" alt="${im.alt}" loading="lazy" width="${im.width}" height="${im.height}" />
          </figure>`
      )
      .join("\n");
    return `        <section class="landing__section">
          <div class="case-study__gallery">
${figs}
          </div>
        </section>`;
  }

  if (section.type === "faq") {
    const items = section.items
      .map(
        (it, i) => `            <details class="landing__faq-item"${i === 0 ? " open" : ""}>
              <summary>${it.q}</summary>
              <p>${it.a}</p>
            </details>`
      )
      .join("\n");
    return `        <section class="landing__section">
          <h2>${section.heading}</h2>
          <div class="landing__faq" aria-label="${section.label}">
${items}
          </div>
        </section>`;
  }

  if (section.type === "quote" || section.type === "testimonial") {
    const author = section.author
      ? `\n            <figcaption class="case-study__quote-author">${section.author}</figcaption>`
      : "";
    return `        <section class="landing__section">
          <h2>${section.heading || PARTS.temoignage.heading}</h2>
          <figure class="case-study__quote">
            <blockquote class="case-study__quote-text">${section.quote}</blockquote>${author}
          </figure>
        </section>`;
  }


  // --- Mise en page éditoriale (layout: "editorial") ----------------------
  // Inspirée des études de cas des agences de branding : un panneau
  // d'informations collant à gauche et une mosaïque d'images à droite, puis
  // des chapitres numérotés, chacun avec une phrase forte et ses planches.

  // Panneau « Informations / Ce que j'ai fait / En chiffres » + mosaïque.
  if (section.type === "brief") {
    const panels = section.panels
      .map((pa, i) => {
        let body = "";
        if (pa.paragraphs) body = pa.paragraphs.map((t) => `                ${p(t)}`).join("\n");
        if (pa.roles)
          body = `                <dl class="cs-brief__roles">
${pa.roles.map((r) => `                  <div><dt>${r.label}</dt><dd>${r.value}</dd></div>`).join("\n")}
                </dl>`;
        if (pa.list)
          body = `                <ul class="cs-brief__list">
${pa.list.map((it) => `                  <li>${it}</li>`).join("\n")}
                </ul>${pa.note ? `\n                <p class="cs-brief__note">${pa.note}</p>` : ""}`;
        if (pa.figures)
          body = `                <dl class="cs-brief__figures">
${pa.figures.map((f) => `                  <div><dt>${f.value}</dt><dd>${f.label}</dd></div>`).join("\n")}
                </dl>`;
        return `              <details class="cs-brief__panel"${i === 0 || pa.open ? " open" : ""}>
                <summary>${pa.title}</summary>
                <div class="cs-brief__body">
${body}
                </div>
              </details>`;
      })
      .join("\n");
    const link = section.link
      ? `\n              <a class="case-study__live cs-brief__live" href="${section.link.url}" target="_blank" rel="noopener">${section.link.label}</a>`
      : "";
    const hasImages = section.images && section.images.length;
    return `        <section class="cs-brief${hasImages ? "" : " cs-brief--solo"}" aria-label="${section.label || "Le projet en bref"}">
          <aside class="cs-brief__aside">
            <div class="cs-brief__sticky">
${panels}${link}
            </div>
          </aside>${hasImages ? `
          <div class="cs-mosaic">
${renderFigures(section.images)}
          </div>` : ""}
        </section>`;
  }

  // Chapitre numéroté : numéro + titre court, une phrase forte, le texte,
  // puis ses planches (images, vidéo, palette).
  if (section.type === "chapter") {
    const body = (section.paragraphs || []).map((t) => `              ${p(t)}`).join("\n");
    const palette = section.palette ? renderPalette(section.palette) : "";
    const media = section.images && section.images.length
      ? `\n          <div class="cs-mosaic cs-mosaic--chapter">
${renderFigures(section.images)}
          </div>`
      : "";
    return `        <section class="cs-chapter${section.tone ? ` cs-chapter--${section.tone}` : ""}" id="${section.id || ""}">
          <div class="cs-chapter__head">
            <p class="cs-chapter__num"><span>${section.num}</span> ${section.label}</p>
            <h2 class="cs-chapter__title">${section.heading}</h2>
          </div>
          <div class="cs-chapter__text">
${body}
          </div>${palette}${media}
        </section>`;
  }

  // Bande de chiffres (uniquement des faits vérifiables).
  if (section.type === "stats") {
    const items = section.items
      .map((it) => `            <div class="cs-stats__item"><dt>${it.value}</dt><dd>${it.label}</dd></div>`)
      .join("\n");
    return `        <section class="cs-stats" aria-label="${section.label || "En chiffres"}">
          <dl class="cs-stats__list">
${items}
          </dl>
        </section>`;
  }

  // « Le système » : la planche de l'identité (logo, couleurs, typographies,
  // déclinaisons). Images en pleine largeur par défaut (full: false pour
  // une demi-largeur), légende facultative sous chaque image.
  if (section.type === "system") {
    const intro = section.intro ? `          ${p(section.intro)}\n` : "";
    const figs = section.images
      .map((im) => {
        const caption = im.caption
          ? `\n            <figcaption class="case-study__caption">${im.caption}</figcaption>`
          : "";
        return `          <figure class="case-study__fig${im.full === false ? "" : " case-study__fig--full"}">
            <img src="${im.src}" alt="${im.alt}" loading="lazy" width="${im.width}" height="${im.height}" />${caption}
          </figure>`;
      })
      .join("\n");
    return `        <section class="landing__section case-study__system">
          <h2>${section.heading || PARTS.systeme.heading}</h2>
${intro}          <div class="case-study__gallery">
${figs}
          </div>
        </section>`;
  }

  return "";
}

// ------------------------------------------------------------
//  Trame commune des études de cas
// ------------------------------------------------------------
// Chaque étude suit la même trame : L'enjeu → Ce que j'ai fait → Le système
// (planche) → Le résultat → Témoignage. Une partie sans contenu n'est PAS
// affichée (aucun bloc vide en ligne) : le gabarit laisse à sa place un
// commentaire HTML « À COMPLÉTER », invisible pour le visiteur, qui dit quoi
// ajouter dans src/data/caseStudies.js. Rien n'est inventé ici : le contenu
// vient uniquement des données.
const PARTS = {
  enjeu: {
    heading: "L'enjeu",
    todo: "L'enjeu. Le problème du client avant le projet, en deux ou trois phrases (ses propres mots si possible). À ajouter dans src/data/caseStudies.js : { type: \"text\", part: \"enjeu\", heading: \"L'enjeu\", paragraphs: [ ... ] }",
  },
  systeme: {
    heading: "Le système",
    todo: "Le système (planche). La planche de l'identité : logo et déclinaisons, couleurs, typographies, règles d'usage. À ajouter dans src/data/caseStudies.js, après « Ce que j'ai fait » : { type: \"system\", heading: \"Le système\", intro: \"...\", images: [ { src, alt, width, height, caption } ] }",
  },
  resultat: {
    heading: "Le résultat",
    todo: "Le résultat. Ce qui a changé pour le client, avec des faits vérifiables (uniquement des chiffres réels). À ajouter dans src/data/caseStudies.js : { type: \"text\", part: \"resultat\", heading: \"Le résultat\", paragraphs: [ ... ] }",
  },
  temoignage: {
    heading: "Témoignage",
    todo: "Témoignage. Une citation réelle du client, avec son accord (jamais inventée). À ajouter dans src/data/caseStudies.js : { type: \"testimonial\", quote: \"...\", author: \"Prénom, entreprise\" }",
  },
};

// Partie de la trame couverte par une section : champ « part » explicite,
// sinon déduit du type ou du titre (« Le point de départ » = l'enjeu).
function partOf(section) {
  if (section.part) return section.part;
  if (section.type === "system") return "systeme";
  if (section.type === "chapter" && /résultat/i.test(section.label || "")) return "resultat";
  if (section.type === "chapter" && /constat|départ|enjeu/i.test(section.label || "")) return "enjeu";
  if (section.type === "chapter" && /symbole|identité|système/i.test(section.label || "")) return "systeme";
  if (section.type === "quote" || section.type === "testimonial") return "temoignage";
  if (section.type === "text") {
    const h = section.heading || "";
    if (/point de départ|enjeu/i.test(h)) return "enjeu";
    if (/résultat/i.test(h)) return "resultat";
  }
  return null;
}

// Une section n'est affichée que si elle a du contenu.
const filled = (t) => typeof t === "string" && t.trim() !== "";
function hasContent(section) {
  switch (section.type) {
    case "text":
      return (section.paragraphs || []).some(filled);
    case "cards":
      return (section.cards || []).length > 0;
    case "gallery":
    case "system":
      return (section.images || []).length > 0;
    case "faq":
      return (section.items || []).length > 0;
    case "quote":
    case "testimonial":
      return filled(section.quote);
    case "brief":
    case "chapter":
    case "stats":
      return true;
    default:
      return false;
  }
}

const todoComment = (key) => `        <!-- À COMPLÉTER : ${PARTS[key].todo} -->`;

// Sections de l'étude dans l'ordre des données, plus un commentaire
// « À COMPLÉTER » pour chaque partie de la trame absente : l'enjeu en tête,
// le système après « Ce que j'ai fait », le résultat et le témoignage à la fin.
// ------------------------------------------------------------
//  Récit défilant (mise en page éditoriale)
// ------------------------------------------------------------
// Les chapitres qui se suivent forment un récit : le texte reste à gauche,
// les images défilent à droite, et le texte change avec elles. Chaque
// « cadre » réunit un ou plusieurs chapitres et leurs images. Un chapitre
// sans image prend une image du panneau d'informations (dans l'ordre) ;
// s'il n'en reste plus, il rejoint le cadre précédent (ou le suivant).
// Un récit sans aucune image garde la mise en page classique.
function buildFrames(chapters, pool) {
  const frames = [];
  let pending = []; // chapitres sans image, en attente d'un cadre
  for (const ch of chapters) {
    let images = ch.images && ch.images.length ? ch.images : null;
    if (!images && pool.length) images = [pool.shift()];
    if (images) {
      frames.push({ chapters: [...pending, ch], images });
      pending = [];
    } else if (frames.length) {
      frames[frames.length - 1].chapters.push(ch);
    } else {
      pending.push(ch);
    }
  }
  if (pending.length) frames.push({ chapters: pending, images: [] });
  return frames;
}

function renderStoryChapter(section, i) {
  const body = (section.paragraphs || []).map((t) => `                ${p(t)}`).join("\n");
  return `              <div class="cs-frame__chapter${i === 0 ? " is-active" : ""}" id="${section.id || ""}">
                <p class="cs-chapter__num"><span>${section.num}</span> ${section.label}</p>
                <h2 class="cs-chapter__title">${section.heading}</h2>
${body}
              </div>`;
}

function renderStory(frames) {
  const html = frames
    .map((f) => {
      if (!f.images.length) return f.chapters.map((c) => renderSection(c)).join("\n");
      const k = f.chapters.length;
      const tone = f.chapters[0].tone ? ` cs-frame--${f.chapters[0].tone}` : "";
      const pinned = f.images.length < k ? " cs-frame--pinned" : "";
      const palettes = f.chapters
        .filter((c) => c.palette)
        .map((c) => renderPalette(c.palette))
        .join("");
      return `        <section class="cs-frame${tone}${pinned}" style="--chapters: ${k}" data-chapters="${k}">
          <div class="cs-frame__text">
${f.chapters.map(renderStoryChapter).join("\n")}
          </div>
          <div class="cs-frame__media">
            <div class="cs-mosaic">
${renderFigures(f.images)}
            </div>${palettes}
          </div>
        </section>`;
    })
    .join("\n");
  return `      <div class="cs-story">
${html}
      </div>`;
}

function renderSections(entry) {
  const list = (entry.sections || [])
    .filter(hasContent)
    .map((s) => (s.type === "text" ? { ...s, paragraphs: s.paragraphs.filter(filled) } : s));
  const present = new Set(list.map(partOf).filter(Boolean));
  const out = [];

  if (!present.has("enjeu")) out.push(todoComment("enjeu"));

  // Mise en page éditoriale : les images du panneau d'informations servent
  // aux chapitres qui n'en ont pas, et les chapitres qui se suivent
  // deviennent un récit défilant.
  let pool = [];
  let plan = null;
  let briefImages = null;
  if (entry.layout === "editorial") {
    const brief = list.find((s) => s.type === "brief");
    if (brief && brief.images) pool = [...brief.images];
    const runs = [];
    let run = [];
    for (const section of list) {
      if (section.type === "chapter") run.push(section);
      else if (run.length) (runs.push(run), (run = []));
    }
    if (run.length) runs.push(run);
    plan = new Map();
    for (const r of runs) plan.set(r[0], buildFrames(r, pool));
    // Ce qui reste du panneau d'informations y reste affiché
    briefImages = pool;
  }

  let systemDone = present.has("systeme");
  for (const section of list) {
    if (plan && section.type === "chapter") {
      if (plan.has(section)) out.push(renderStory(plan.get(section)));
      continue;
    }
    if (section.type === "brief" && briefImages) {
      out.push(renderSection({ ...section, images: briefImages }));
      continue;
    }
    out.push(renderSection(section));
    if (!systemDone && section.type === "cards") {
      out.push(todoComment("systeme"));
      systemDone = true;
    }
  }
  if (!systemDone) out.push(todoComment("systeme"));
  if (!present.has("resultat")) out.push(todoComment("resultat"));
  if (!present.has("temoignage")) out.push(todoComment("temoignage"));

  return out.join("\n\n");
}

// « Pour aller plus loin » : le service qui correspond au projet et un guide,
// pour qu'une étude de cas mène toujours à l'étape suivante.
function renderRelated(entry) {
  if (!entry.related || !entry.related.length) return "";
  const items = entry.related
    .map(
      (r) => `            <li><a class="cs-related__link" href="${r.href}"><span class="cs-related__kicker">${r.kicker}</span><span class="cs-related__title">${r.title}</span></a></li>`
    )
    .join("\n");
  return `        <section class="landing__section cs-related" aria-labelledby="pour-aller-plus-loin">
          <h2 id="pour-aller-plus-loin">Pour aller plus loin</h2>
          <ul class="cs-related__list" role="list">
${items}
          </ul>
        </section>
`;
}

// « Autres projets » : la même grille que sur l'accueil (image, nom, ligne
// racontée), avec tous les projets clients sauf celui de la page.
const nbsp = (t) => String(t || "").replace(/ ([:;?!])/g, "&nbsp;$1");

function renderOthers(entry) {
  const href = `/realisations/${entry.slug}`;
  const others = projects.filter((pr) => pr.group !== "labo" && pr.cardHref && pr.cardHref !== href);

  const cards = others
    .map((pr) => {
      const media = pr.video
        ? `<video src="${pr.video.src}" poster="${pr.video.poster}" width="${pr.video.width}" height="${pr.video.height}" muted loop playsinline preload="none" data-autoplay aria-hidden="true" tabindex="-1"></video>`
        : `<img src="${pr.img.src}" alt="${pr.img.alt}" loading="lazy" decoding="async" width="${pr.img.width}" height="${pr.img.height}" />`;
      return `            <li class="card card--${pr.tone || "bleu"}">
              <a class="card__btn" href="${pr.cardHref}">
                <span class="card__media">${media}</span>
                <span class="card__caption">
                  <span class="card__title">${pr.title}</span>
                  <span class="card__line">${nbsp(pr.line)}</span>
                </span>
              </a>
            </li>`;
    })
    .join("\n");

  return `        <section class="landing__section case-study__others cs-others" aria-labelledby="autres-projets">
          <div class="projets">
            <h2 id="autres-projets" class="cs-others__title">Autres projets</h2>
            <ul class="projets__grid" role="list">
${cards}
            </ul>
          </div>
        </section>`;
}

// ------------------------------------------------------------
//  Mise en page en colonne (toutes les études de cas)
// ------------------------------------------------------------
// Comme les études de cas des studios de branding : à gauche, une colonne
// fixe avec le titre, quelques lignes, les informations du projet et des
// sections qui s'ouvrent (le détail reste lisible pour qui le cherche, et
// pour Google) ; à droite, les images en grand, qui défilent. Ouvrir une
// section amène ses images à l'écran (modules/case-colonne.js). Un clic
// sur une image l'ouvre en grand.
const isPortrait = (im) => im.height > im.width * 1.05;

// Une image n'est jamais agrandie au-delà de sa taille réelle.
// display : largeur d'affichage plus petite, pour une image qui doit rester
// nette sur les écrans haute densité (Retina).
const natural = (im) => (im.width ? ` style="--w:${im.display || im.width}px"` : "");

// La colonne finit toujours sur deux images côte à côte, à la même
// hauteur et sans recadrage : chaque image prend une largeur
// proportionnelle à son format.
function colPair(images) {
  return `              <div class="cs-col__pair">
${images
  .map((im) => {
    const style = ` style="flex:${(im.width / im.height).toFixed(4)} 1 0"`;
    // carte3d : une image fixe (le poster) que modules/carte-3d.js remplace
    // par la carte en 3D ; un clic l'ouvre en grand (sans data-zoom)
    if (im.carte3d) {
      // les informations de la vue en grand (modules/carte-3d.js)
      const i = im.carte3dInfos || {};
      const infos = `<template class="carte-3d__infos">
                    <p class="carte-3d-grand__haut"><span>${i.kicker || ""}</span><span>${i.matiere || ""}</span></p>
                    <h2 class="carte-3d-grand__titre" id="carte-3d-grand-titre">${i.titre || ""}</h2>
                    <p class="carte-3d-grand__texte">${i.texte || ""}</p>
                  </template>`;
      return `                <figure class="cs-col__fig cs-col__fig--pair carte-3d"${style} data-carte-3d="${im.carte3d}">
                  <img src="${im.src}" alt="${im.alt}" loading="lazy" decoding="async" width="${im.width}" height="${im.height}" />
                  ${infos}
                </figure>`;
    }
    return `                <figure class="cs-col__fig cs-col__fig--pair"${style}>
                  <img src="${im.src}" alt="${im.alt}" loading="lazy" decoding="async" width="${im.width}" height="${im.height}" data-zoom />
                </figure>`;
  })
  .join("\n")}
              </div>`;
}

// Une rangée : les images (ou films) côte à côte, à la même hauteur.
function colRow(images) {
  return `              <div class="cs-col__pair cs-col__pair--rang">
${images
  .map((im) => {
    const style = ` style="flex:${(im.width / im.height).toFixed(4)} 1 0"`;
    if (im.video)
      return `                <figure class="cs-col__fig cs-col__fig--pair cs-col__fig--video"${style}>
                  <video src="${im.video}" poster="${im.src}" width="${im.width}" height="${im.height}" muted loop playsinline preload="none" data-autoplay aria-label="${im.alt}"></video>
                  <button class="cs-fig__toggle" type="button" data-video-toggle aria-label="Mettre la vidéo en pause">Pause</button>
                </figure>`;
    return `                <figure class="cs-col__fig cs-col__fig--pair"${style}>
                  <img src="${im.src}" alt="${im.alt}" loading="lazy" decoding="async" width="${im.width}" height="${im.height}" data-zoom />
                </figure>`;
  })
  .join("\n")}
              </div>`;
}

function colFigures(images) {
  // Les portraits vont par deux ; un portrait seul garde toute la ligne
  const halves = images.map((im) => !im.full && (isPortrait(im) || im.half));
  if (halves.filter(Boolean).length % 2) halves[halves.lastIndexOf(true)] = false;
  return images
    .map((im, i) => {
      const half = halves[i];
      const cls = `cs-col__fig${half ? " cs-col__fig--half" : ""}`;
      const size = natural(im);
      const caption = im.caption ? `\n                <figcaption class="cs-col__caption">${im.caption}</figcaption>` : "";
      if (im.video) {
        return `              <figure class="${cls} cs-col__fig--video"${size}>
                <video src="${im.video}" poster="${im.src}" width="${im.width}" height="${im.height}" muted loop playsinline preload="none" data-autoplay aria-label="${im.alt}"></video>
                <button class="cs-fig__toggle" type="button" data-video-toggle aria-label="Mettre la vidéo en pause">Pause</button>${caption}
              </figure>`;
      }
      return `              <figure class="${cls}"${size}>
                <img src="${im.src}" alt="${im.alt}" loading="lazy" decoding="async" width="${im.width}" height="${im.height}" data-zoom />${caption}
              </figure>`;
    })
    .join("\n");
}

function colPanelBody(pa) {
  if (pa.paragraphs) return pa.paragraphs.map((t) => `                ${p(t)}`).join("\n");
  if (pa.roles)
    return `                <dl class="cs-brief__roles">
${pa.roles.map((r) => `                  <div><dt>${r.label}</dt><dd>${r.value}</dd></div>`).join("\n")}
                </dl>`;
  if (pa.list)
    return `                <ul class="cs-col__list">
${pa.list.map((it) => `                  <li>${it}</li>`).join("\n")}
                </ul>${pa.note ? `\n                <p class="cs-col__note">${pa.note}</p>` : ""}`;
  if (pa.figures)
    return `                <dl class="cs-col__figures">
${pa.figures.map((f) => `                  <div><dt>${f.value}</dt><dd>${f.label}</dd></div>`).join("\n")}
                </dl>`;
  return "";
}

function renderColumn(entry) {
  const items = []; // sections qui s'ouvrent, à gauche
  const groups = []; // groupes d'images, à droite
  let first = true;
  let n = 0;
  const groupId = () => `images-${++n}`;

  // L'image principale ouvre la colonne d'images
  const h = entry.hero;
  // hero.row : plusieurs films côte à côte ouvrent la colonne
  const heroFig = h.row
    ? colRow(h.row)
    : h.video
    ? `              <figure class="cs-col__fig cs-col__fig--video">
                <video src="${h.video}" poster="${h.poster}" width="${h.videoWidth || 1600}" height="${h.videoHeight || 900}" muted loop playsinline preload="metadata" data-autoplay aria-label="${h.videoAlt || h.alt}"></video>
                <button class="cs-fig__toggle" type="button" data-video-toggle aria-label="Mettre la vidéo en pause">Pause</button>
              </figure>`
    : `              <figure class="cs-col__fig"${natural(h)}>
                <img src="${h.src}" alt="${h.alt}" width="${h.width}" height="${h.height}" fetchpriority="high" data-zoom />
              </figure>`;
  groups.push({ id: "images-hero", html: heroFig });

  // Les deux dernières images (hors film) forment la paire finale
  const copy = () => (entry.sections || []).filter(hasContent).map((s) => ({ ...s, images: s.images ? [...s.images] : s.images }));
  let sections = copy();
  const fin = [];
  const finFrom = new Set();
  for (let i = sections.length - 1; i >= 0 && fin.length < 2; i--) {
    const imgs = sections[i].images || [];
    for (let j = imgs.length - 1; j >= 0 && fin.length < 2; j--) {
      if (imgs[j].video) continue;
      fin.unshift(imgs[j]);
      imgs.splice(j, 1);
      finFrom.add(sections[i]);
    }
  }
  if (fin.length < 2) {
    // pas assez d'images : on les rend à leur section
    sections = copy();
    fin.length = 0;
    finFrom.clear();
  }

  for (const s of sections) {
    let gid = "";
    if (finFrom.has(s) && !(s.images && s.images.length) && !s.palette) gid = "images-fin";
    else if ((s.images && s.images.length) || s.palette) {
      gid = groupId();
      const pal = s.palette ? renderPalette(s.palette) : "";
      groups.push({ id: gid, html: `${s.images && s.images.length ? (s.row ? colRow(s.images) : colFigures(s.images)) : ""}${pal ? `\n              <div class="cs-col__palette">${pal}\n              </div>` : ""}` });
    }
    const media = gid ? ` data-images="${gid}"` : "";
    const open = () => {
      const o = first ? " open" : "";
      first = false;
      return o;
    };
    if (s.type === "brief") {
      for (const pa of s.panels) {
        items.push(`            <details class="cs-col__item"${open()}${media}>
              <summary>${pa.title}</summary>
              <div class="cs-col__body">
${colPanelBody(pa)}
              </div>
            </details>`);
      }
    } else if (s.type === "chapter") {
      const body = (s.paragraphs || []).map((t) => `                ${p(t)}`).join("\n");
      items.push(`            <details class="cs-col__item" id="${s.id || ""}"${open()}${media}>
              <summary><span class="cs-col__num">${s.num}</span> ${s.label}</summary>
              <div class="cs-col__body">
                <h2 class="cs-col__lead">${s.heading}</h2>
${body}
              </div>
            </details>`);
    } else if (s.type === "stats") {
      items.push(`            <details class="cs-col__item"${open()}>
              <summary>${s.label || "En chiffres"}</summary>
              <div class="cs-col__body">
                <dl class="cs-col__figures">
${s.items.map((it) => `                  <div><dt>${it.value}</dt><dd>${it.label}</dd></div>`).join("\n")}
                </dl>
              </div>
            </details>`);
    } else if (s.type === "quote" || s.type === "testimonial") {
      items.push(`            <details class="cs-col__item"${open()}>
              <summary>${s.heading || "Témoignage"}</summary>
              <div class="cs-col__body">
                <blockquote class="cs-col__quote">${s.quote}</blockquote>${s.author ? `\n                <p class="cs-col__quote-author">${s.author}</p>` : ""}
              </div>
            </details>`);
    } else if (s.type === "text") {
      items.push(`            <details class="cs-col__item"${open()}${media}>
              <summary>${s.heading}</summary>
              <div class="cs-col__body">
${s.paragraphs.filter(filled).map((t) => `                ${p(t)}`).join("\n")}
              </div>
            </details>`);
    }
  }

  const facts = (entry.facts || [])
    .map((f) => `              <div><dt>${f.label}</dt><dd>${f.value}</dd></div>`)
    .join("\n");
  const live = entry.live
    ? `\n            <a class="cs-col__live" href="${entry.live.url}" target="_blank" rel="noopener">${entry.live.label}</a>`
    : "";

  return `        <div class="cs-col">
          <aside class="cs-col__info">
            <div class="cs-col__sticky">
            <!--#crumbs-->
${entry.kicker ? `            <p class="cs-kicker">${entry.kicker}</p>\n` : ""}            <h1 class="cs-col__title">${entry.h1}</h1>
            <div class="cs-col__intro-wrap">
              <p class="cs-col__intro" id="intro-${entry.slug}">${entry.intro}</p>
              <button class="cs-col__more" type="button" aria-expanded="false" aria-controls="intro-${entry.slug}" hidden>Lire la suite</button>
            </div>
            <dl class="cs-col__facts">
${facts}
            </dl>
            <div class="cs-col__items">
${items.join("\n")}
            </div>
            <div class="cs-col__actions">${live}
            <a class="cs-col__cta" href="/#contact">Parlons de votre projet</a>
            </div>
            </div>
          </aside>
          <div class="cs-col__media">
${groups.map((g) => `            <div class="cs-col__group" id="${g.id}">\n${g.html}\n            </div>`).join("\n")}${fin.length ? `\n            <div class="cs-col__group cs-col__group--fin" id="images-fin">\n${colPair(fin)}\n            </div>` : ""}
          </div>
        </div>`;
}

// Image principale ; en mise en page éditoriale, elle peut être un film.
function renderHero(entry) {
  const h = entry.hero;
  if (h.video) {
    return `        <figure class="case-study__hero cs-hero">
          <video src="${h.video}" poster="${h.poster}" width="${h.videoWidth || 1600}" height="${h.videoHeight || 900}" muted loop playsinline preload="metadata" data-autoplay aria-label="${h.videoAlt || h.alt}"></video>
          <button class="cs-fig__toggle" type="button" data-video-toggle aria-label="Mettre la vidéo en pause">Pause</button>
        </figure>`;
  }
  return `        <figure class="case-study__hero">
          <img src="${h.src}" alt="${h.alt}" width="${h.width}" height="${h.height}" fetchpriority="high" />
        </figure>`;
}

export function renderCaseStudy(entry, allEntries) {
  const { seo } = entry;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Projets", item: `${SITE}/#projets` },
      { "@type": "ListItem", position: 3, name: entry.breadcrumb, item: seo.canonical },
    ],
  };

  // Le projet lui-même, pour les moteurs de recherche et de réponse
  const workJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: plainText(entry.h1),
    headline: plainText(entry.h1),
    description: seo.description,
    url: seo.canonical,
    image: seo.ogImage,
    inLanguage: "fr-FR",
    genre: plainText(entry.cat || ""),
    creator: { "@type": "Organization", name: "Diurn Studio", url: `${SITE}/` },
  };

  const editorial = entry.layout === "editorial";
  const sections = editorial ? "" : renderSections(entry);

  return `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <!-- Google Analytics (G-FGQXLJR38H) est chargé après consentement, voir /src/modules/consent.js -->

    <meta name="description" content="${seo.description}" />
    <title>${seo.title}</title>

    <!-- Favicon (carré bleu de marque) -->
    <!--#include partials/head-icons.html-->

    <!-- Open Graph (aperçu de partage) -->
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Diurn Studio" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:url" content="${seo.canonical}" />
    <meta property="og:title" content="${seo.title}" />
    <meta property="og:description" content="${seo.description}" />
    <meta property="og:image" content="${seo.ogImage}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${entry.hero.alt}" />

    <!-- Twitter / X -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${seo.title}" />
    <meta name="twitter:description" content="${seo.description}" />
    <meta name="twitter:image" content="${seo.ogImage}" />

    <link rel="canonical" href="${seo.canonical}" />

    <!-- Données structurées : fil d'Ariane -->
    <script type="application/ld+json">
${JSON.stringify(breadcrumbJsonLd, null, 2)}
    </script>

    <!-- Données structurées : le projet -->
    <script type="application/ld+json">
${JSON.stringify(workJsonLd, null, 2)}
    </script>
${renderFaqJsonLd(entry)}
  </head>
  <body>
    <!-- ===================== NAVBAR ===================== -->
    <!--#include partials/nav.html-->

    <!-- ===================== ÉTUDE DE CAS ===================== -->
    <!-- data-nav-light : page claire, donc la nav passe en encre (comme la section Projets) -->
    <main class="landing case-study-page${editorial ? " case-study-page--colonne" : ""}" id="main" data-nav-light>
      <article class="landing__article case-study${editorial ? " case-study--colonne" : ""}">
${editorial ? "" : "        <!--#crumbs-->\n"}
${editorial ? renderColumn(entry) : `        <header class="landing__head">
${entry.kicker ? `          <p class="cs-kicker">${entry.kicker}</p>
` : ""}          <h1 class="landing__title">${entry.h1}</h1>
          <p class="landing__lede">${entry.intro}</p>
        </header>

${renderHero(entry)}

${renderFacts(entry)}

${sections}`}
${renderRelated(entry)}
        <section class="landing__section landing__cta case-study__final">
          <h2>${entry.cta.heading}</h2>
          <p>${entry.cta.text}</p>
          <div class="case-study__cta-actions">
            <a class="landing__btn" href="https://calendly.com/diurnstudio/appel-decouvert" target="_blank" rel="noopener" data-calendly>Réserver un appel de 15 min</a>
            <a class="btn-reserve" href="/#contact">Demander un devis</a>
          </div>
          <p class="case-study__back-bottom">
            <a class="case-study__back" href="/#projets">
              <span class="case-study__back-arrow" aria-hidden="true">←</span> Tous les projets
            </a>
          </p>
        </section>

${renderOthers(entry)}

        <div class="case-study__fade" aria-hidden="true"></div>
      </article>
    </main>

    <!-- ===================== FOOTER ===================== -->
    <!--#include partials/footer.html-->

    <!-- ===================== OVERLAYS (cookies, mentions légales, modal) ===================== -->
    <!--#include partials/overlays.html-->

    <script type="module" src="/src/main.js"></script>
  </body>
</html>
`;
}

// ------------------------------------------------------------
//  Page index /realisations : liste de toutes les études de cas
// ------------------------------------------------------------
export function renderCaseStudyIndex(allEntries) {
  const title = "Réalisations : sites, logos et identités | Diurn Studio";
  const description =
    "Les réalisations de Diurn Studio à Nice : sites internet sur mesure, logos, identités de marque et affiches pour des clients de la Côte d'Azur.";
  const ogImage = allEntries[0] ? allEntries[0].seo.ogImage : `${SITE}/img/og-cover.png`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Réalisations", item: INDEX_URL },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Réalisations Diurn Studio",
    itemListElement: allEntries.map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: plainText(e.h1),
      url: e.seo.canonical,
    })),
  };

  const cards = allEntries
    .map(
      (e) => `            <li class="card"><a class="card__btn" href="/realisations/${e.slug}"><span class="card__media"><img src="${e.hero.src}" alt="${e.hero.alt}" loading="lazy" width="${e.hero.width}" height="${e.hero.height}" /><span class="card__overlay"><span class="card__cat">${e.cat || ""}</span><span class="card__title">${e.breadcrumb}</span></span></span></a></li>`
    )
    .join("\n");

  const list = allEntries
    .map(
      (e) => `            <a class="guide-card" href="/realisations/${e.slug}">
              <span class="guide-card__kicker">${e.cat || "Étude de cas"}</span>
              <h3 class="guide-card__title">${e.breadcrumb}</h3>
              <p class="guide-card__desc">${e.intro}</p>
              <span class="guide-card__more">Voir l'étude de cas</span>
            </a>`
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <!-- Google Analytics (G-FGQXLJR38H) est chargé après consentement, voir /src/modules/consent.js -->

    <meta name="description" content="${description}" />
    <title>${title}</title>

    <!-- Favicon (carré bleu de marque) -->
    <!--#include partials/head-icons.html-->

    <!-- Open Graph (aperçu de partage) -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Diurn Studio" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:url" content="${INDEX_URL}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Réalisations de Diurn Studio" />

    <!-- Twitter / X -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${ogImage}" />

    <link rel="canonical" href="${INDEX_URL}" />

    <!-- Données structurées : fil d'Ariane -->
    <script type="application/ld+json">
${JSON.stringify(breadcrumbJsonLd, null, 2)}
    </script>

    <!-- Données structurées : liste des études de cas -->
    <script type="application/ld+json">
${JSON.stringify(itemListJsonLd, null, 2)}
    </script>
  </head>
  <body>
    <!-- ===================== NAVBAR ===================== -->
    <!--#include partials/nav.html-->

    <!-- ===================== RÉALISATIONS (index des études de cas) ===================== -->
    <main class="landing case-study-page" id="main" data-nav-light>
      <article class="landing__article case-study">
        <!--#crumbs-->

        <header class="landing__head">
          <h1 class="landing__title">Réalisations : sites internet, logos et identités de marque</h1>
          <p class="landing__lede">Chaque projet raconte une marque. Voici, en détail, ce que j'ai conçu pour mes clients&nbsp;: le point de départ, ce que j'ai fait et le résultat, du logo au site internet.</p>
        </header>

        <section class="landing__section landing__work" aria-label="Études de cas">
          <ul class="projets__grid">
${cards}
          </ul>
        </section>

        <section class="landing__section case-study__others">
          <h2>Les études de cas en détail</h2>
          <div class="guide-grid">
${list}
          </div>
        </section>

        <section class="landing__section landing__cta case-study__final">
          <h2>Un projet en tête&nbsp;?</h2>
          <p>Site internet, logo ou identité complète&nbsp;: parlons de votre projet lors d'un court appel, ou décrivez-le-moi pour recevoir un devis.</p>
          <div class="case-study__cta-actions">
            <a class="landing__btn" href="https://calendly.com/diurnstudio/appel-decouvert" target="_blank" rel="noopener" data-calendly>Réserver un appel de 15 min</a>
            <a class="btn-reserve" href="/#contact">Demander un devis</a>
          </div>
        </section>

        <div class="case-study__fade" aria-hidden="true"></div>
      </article>
    </main>

    <!-- ===================== FOOTER ===================== -->
    <!--#include partials/footer.html-->

    <!-- ===================== OVERLAYS (cookies, mentions légales, modal) ===================== -->
    <!--#include partials/overlays.html-->

    <script type="module" src="/src/main.js"></script>
  </body>
</html>
`;
}
