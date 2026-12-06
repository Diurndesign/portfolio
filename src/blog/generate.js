// ============================================================
//  Blog — génération au build
// ============================================================
// La liste /blog (« Journal ») reste en noindex (hors sitemap) tant qu'aucun article n'est publié.
// Lit les articles de content/blog/<slug>.html (en-tête YAML simple entre
// deux lignes « --- », puis le corps en HTML) et écrit une page statique par
// article (blog/<slug>.html) plus la liste (blog/index.html), dans le design
// du site. Les fichiers blog/*.html sont des artefacts générés (ignorés par
// git) : la source de vérité est le dossier content/blog.
// Aucune dépendance : appelé depuis vite.config.js, avant la résolution des
// entrées multi-pages. Le contrat d'écriture est dans .got-the-ref/blog.json.

import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, readdirSync } from "fs";
import { resolve } from "path";

const SITE = "https://www.diurnstudio.fr";
const SOURCE_DIR = "content/blog";

const esc = (t) =>
  String(t ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// ---------- Lecture d'un article ----------
function unquote(v) {
  v = v.trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    return v.slice(1, -1).replace(/\\"/g, '"');
  }
  return v;
}

function parseFrontMatter(raw) {
  const m = raw.replace(/^﻿/, "").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: raw };
  const data = {};
  let listKey = null;
  for (const line of m[1].split(/\r?\n/)) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) {
      data[listKey].push(unquote(item[1]));
      continue;
    }
    const kv = line.match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/);
    if (!kv) continue;
    const [, key, value] = kv;
    if (value === "") {
      data[key] = [];
      listKey = key;
    } else if (value.startsWith("[") && value.endsWith("]")) {
      data[key] = value.slice(1, -1).split(",").map(unquote).filter(Boolean);
      listKey = null;
    } else {
      data[key] = unquote(value);
      listKey = null;
    }
  }
  return { data, body: m[2] };
}

function toDate(v) {
  if (!v) return null;
  const d = new Date(String(v));
  return Number.isNaN(d.getTime()) ? null : d;
}

const frDate = (d) =>
  new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" }).format(d);
const isoDay = (d) => d.toISOString().slice(0, 10);

function readArticles(root) {
  const dir = resolve(root, SOURCE_DIR);
  if (!existsSync(dir)) return [];
  const list = [];
  for (const file of readdirSync(dir)) {
    if (!file.endsWith(".html")) continue;
    const raw = readFileSync(resolve(dir, file), "utf8");
    const { data, body } = parseFrontMatter(raw);
    const date = toDate(data.date);
    const slug = file.replace(/\.html$/, "");
    if (!data.title || !date || !/^[a-z0-9-]+$/i.test(slug)) continue;
    if (String(data.draft) === "true") continue;
    list.push({
      slug,
      raw,
      title: data.title,
      // Titre Google plus court (60 caractères au plus), facultatif.
      seoTitle: data.seoTitle || "",
      description: data.description || "",
      date,
      updated: toDate(data.updated),
      image: data.image || "",
      imageAlt: data.imageAlt || "",
      category: data.category || "Article",
      tags: Array.isArray(data.tags) ? data.tags : data.tags ? String(data.tags).split(",").map((s) => s.trim()) : [],
      body,
    });
  }
  return list.sort((a, b) => b.date - a.date);
}

// ---------- Gabarits ----------
const head = ({ title, description, canonical, type, image, imageAlt, jsonLd, noindex = false }) => `<!DOCTYPE html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <!-- Google Analytics (G-FGQXLJR38H) est chargé après consentement, voir /src/modules/consent.js -->

    <meta name="description" content="${esc(description)}" />
${noindex ? `    <meta name="robots" content="noindex, follow" />\n` : ""}    <title>${esc(title)}</title>

    <!-- Favicon (carré bleu de marque) -->
    <!--#include partials/head-icons.html-->

    <meta property="og:type" content="${type}" />
    <meta property="og:site_name" content="Diurn Studio" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
${image ? `    <meta property="og:image" content="${esc(image)}" />\n    <meta property="og:image:alt" content="${esc(imageAlt)}" />\n` : ""}
    <meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
${image ? `    <meta name="twitter:image" content="${esc(image)}" />\n` : ""}
    <link rel="canonical" href="${canonical}" />

    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2).replace(/</g, "\\u003c")}
    </script>
  </head>
  <body>
    <!--#include partials/nav.html-->
`;

const tail = `
    <!--#include partials/footer.html-->

    <!--#include partials/overlays.html-->

    <script type="module" src="/src/main.js"></script>
  </body>
</html>
`;

const absolute = (u) => (/^https?:\/\//.test(u) ? u : u ? SITE + (u.startsWith("/") ? u : "/" + u) : "");

const byline = `<p class="article-hero__byline"><img src="/img/photo-profil-160.webp" alt="Jérémy Bendenoun, fondateur de Diurn Studio" width="40" height="40" /><span>Par <strong>Jérémy Bendenoun</strong>, fondateur de Diurn Studio, studio de design à Nice</span></p>`;

// Les guides du site (pages écrites à la main), repris sous chaque article
// et sur la page du blog : un lecteur arrivé par un article trouve la suite.
const GUIDES = [
  { href: "/services#identite", kicker: "Le métier", title: "Identité visuelle", desc: "Le logo, les couleurs, les typographies et la charte qui les rassemble.", img: "/img/projets/ewa-5.webp", alt: "Identité Ewa FLR déclinée sur un tablier et un menu" },
  { href: "/services#site", kicker: "Le métier", title: "Site internet", desc: "Un site dessiné et codé par la même main, pensé d'abord pour le téléphone.", img: "/img/projets/gd-ordinateur-mobile.webp", alt: "Le site Gdunan sur ordinateur et téléphone" },
  { href: "/#projets", kicker: "Les projets", title: "Identités et sites réalisés", desc: "Duova, Gdunan, Elo Ab, Frères d'Encre et les autres projets du studio.", img: "/img/realisations/diurn-studio/planche-declinaisons-v4.webp", alt: "Les déclinaisons du logo Diurn Studio" },
];

// Sous chaque article : le métier, les projets et la suite logique.
const NEXT_STEPS = [
  { href: "/services#site", kicker: "Le métier", title: "Site internet", desc: "Un site dessiné et codé par la même main, pensé d'abord pour le téléphone.", img: "/img/projets/gd-ordinateur-mobile.webp", alt: "Le site Gdunan sur ordinateur et téléphone" },
  { href: "/#projets", kicker: "Les projets", title: "Identités et sites réalisés", desc: "Duova, The Beauty Corner, Gdunan, Ewa FLR et les autres projets du studio.", img: "/img/realisations/diurn-studio/planche-declinaisons-v4.webp", alt: "Les déclinaisons du logo Diurn Studio" },
  { href: "/faq", kicker: "Les questions", title: "Devis, délais, budget", desc: "Les réponses aux questions qu'on me pose avant de commencer un projet.", img: "/img/projets/bcorner-mockup.webp", alt: "Le site The Beauty Corner sur ordinateur et téléphone" },
];

// Articles sur la marque : on renvoie vers l'identité plutôt que vers le site.
const NEXT_STEPS_IDENTITE = [
  { href: "/services#identite", kicker: "Le métier", title: "Identité visuelle", desc: "Le logo, les couleurs, les typographies et la charte, puis le site qui les porte.", img: "/img/projets/ewa-5.webp", alt: "Identité Ewa FLR déclinée sur un tablier et un menu" },
  { href: "/#projets", kicker: "Les projets", title: "Identités et sites réalisés", desc: "Gdunan, Ewa FLR, Elo Ab, Duova et les autres projets du studio.", img: "/img/projets/gd-monogramme-declinaisons.webp", alt: "Le monogramme Gdunan décliné" },
  { href: "/realisations/elo-ab", kicker: "Une refonte", title: "Elo Ab, couturière", desc: "Une identité qui existait déjà, refaite pour montrer enfin le métier.", img: "/img/projets/elo-2.webp", alt: "Le logo Elo Ab" },
];

const nextStepsFor = (a) => (/identit|logo|charte|marque/i.test(a.category) ? NEXT_STEPS_IDENTITE : NEXT_STEPS);

function linkCards(items) {
  return items
    .map(
      (c) => `                <li>
                  <a class="article-card" href="${c.href}">
${c.img ? `                    <span class="article-card__media"><img src="${c.img}" alt="${c.alt}" loading="lazy" /></span>\n` : ""}                    <span class="article-card__kicker">${c.kicker}</span>
                    <h3 class="article-card__title">${c.title}</h3>
                    <p class="article-card__desc">${c.desc}</p>
                    <p class="article-card__more">Lire</p>
                  </a>
                </li>`
    )
    .join("\n");
}

export function renderArticle(a) {
  const canonical = `${SITE}/blog/${a.slug}`;
  const image = absolute(a.image);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.title,
    description: a.description,
    datePublished: isoDay(a.date),
    dateModified: isoDay(a.updated || a.date),
    mainEntityOfPage: canonical,
    author: { "@type": "Person", name: "Jérémy Bendenoun", jobTitle: "Fondateur, designer et développeur front-end", url: `${SITE}/#a-propos` },
    publisher: { "@id": `${SITE}/#diurnstudio`, "@type": "Organization", name: "Diurn Studio", url: `${SITE}/`, logo: { "@type": "ImageObject", url: `${SITE}/img/logo-diurn-studio-carre.png`, width: 600, height: 600 } },
    ...(image ? { image } : {}),
  };
  const cover = a.image
    ? `            <figure class="article-cover"><img src="${esc(a.image)}" alt="${esc(a.imageAlt)}" loading="eager" /></figure>\n`
    : "";
  return (
    head({ title: a.seoTitle || `${a.title} | Diurn Studio`, description: a.description, canonical, type: "article", image, imageAlt: a.imageAlt, jsonLd }) +
    `
    <main class="article-page" id="main">
      <article>
        <header class="article-hero">
          <div class="article-wrap">
            <!--#crumbs-->
            <p class="article-hero__eyebrow">Journal · ${esc(a.category)} · <time datetime="${isoDay(a.date)}">${frDate(a.date)}</time></p>
            <h1 class="article-hero__title">${esc(a.title)}</h1>
${a.description ? `            <p class="article-hero__lede">${esc(a.description)}</p>\n` : ""}            ${byline}
          </div>
          <div class="article-hero__fade" aria-hidden="true"></div>
        </header>

        <div class="article-body" data-nav-light>
          <div class="article-wrap">
${cover}${/class="article-layout"/.test(a.body) ? a.body : `            <div class="article-content">
${a.body}
            </div>`}
            <section class="article-related" aria-labelledby="suite-titre">
              <h2 class="article-related__title" id="suite-titre">Pour aller plus loin</h2>
              <ul class="article-related__grid" role="list">
${linkCards(nextStepsFor(a))}
              </ul>
            </section>
          </div>
          <div class="article-end" aria-hidden="true"></div>
        </div>
      </article>
    </main>
` +
    tail
  );
}

export function renderIndex(articles) {
  const canonical = `${SITE}/blog`;
  const title = "Journal | Diurn Studio";
  const description = "Le journal de Diurn Studio, studio de design à Nice : identité de marque, design de la Côte d'Azur et coulisses du studio.";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Journal de Diurn Studio",
    url: canonical,
    hasPart: articles.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${SITE}/blog/${a.slug}` })),
  };
  const cards = articles
    .map(
      (a) => `                <li>
                  <a class="article-card" href="/blog/${a.slug}">
${a.image ? `                    <span class="article-card__media"><img src="${esc(a.image)}" alt="${esc(a.imageAlt)}" loading="lazy" /></span>\n` : ""}                    <span class="article-card__kicker">${esc(a.category)}</span>
                    <h3 class="article-card__title">${esc(a.title)}</h3>
                    <p class="article-card__desc">${esc(a.description)}</p>
                    <p class="article-card__more">Lire l'article</p>
                  </a>
                </li>`
    )
    .join("\n");
  const list = articles.length
    ? `              <ul class="article-related__grid" role="list">\n${cards}\n              </ul>`
    : `              <p>Les premiers articles arrivent bientôt.</p>`;
  return (
    head({ title, description, canonical, type: "website", image: "", imageAlt: "", jsonLd, noindex: articles.length === 0 }) +
    `
    <main class="article-page" id="main">
      <article>
        <header class="article-hero">
          <div class="article-wrap">
            <!--#crumbs-->
            <p class="article-hero__eyebrow">Journal · Un article par mois</p>
            <h1 class="article-hero__title">Le journal de Diurn Studio</h1>
            <p class="article-hero__lede">${esc(description)}</p>
          </div>
          <div class="article-hero__fade" aria-hidden="true"></div>
        </header>

        <div class="article-body" data-nav-light>
          <div class="article-wrap">
            <section class="article-related article-related--une" aria-labelledby="blog-liste-titre">
              <h2 class="article-related__title" id="blog-liste-titre">Les articles</h2>
${list}
            </section>
            <section class="article-related article-related--guides" aria-labelledby="blog-guides-titre">
              <h2 class="article-related__title" id="blog-guides-titre">À lire aussi</h2>
              <ul class="article-related__grid" role="list">
${linkCards(GUIDES)}
              </ul>
            </section>
          </div>
          <div class="article-end" aria-hidden="true"></div>
        </div>
      </article>
    </main>
` +
    tail
  );
}

function writeIfChanged(file, content) {
  if (existsSync(file) && readFileSync(file, "utf8") === content) return;
  writeFileSync(file, content);
}

export function generateBlog(root) {
  const dir = resolve(root, "blog");
  mkdirSync(dir, { recursive: true });
  const articles = readArticles(root);

  const wanted = new Set(articles.map((a) => `${a.slug}.html`));
  wanted.add("index.html");
  for (const file of readdirSync(dir)) {
    if (file.endsWith(".html") && !wanted.has(file)) rmSync(resolve(dir, file));
  }

  const input = {};
  const fingerprints = {};
  const template = readFileSync(resolve(root, "src/blog/generate.js"), "utf8");
  for (const a of articles) {
    const target = resolve(dir, `${a.slug}.html`);
    writeIfChanged(target, renderArticle(a));
    fingerprints[target] = a.raw + template;
    input[`blog_${a.slug.replace(/[^a-z0-9]/gi, "_")}`] = target;
  }
  const indexFile = resolve(dir, "index.html");
  writeIfChanged(indexFile, renderIndex(articles));
  input.blogIndex = indexFile;
  fingerprints[indexFile] = articles.map((a) => a.raw).join("\n") + template;
  return { input, fingerprints };
}
