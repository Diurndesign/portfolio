// ============================================================
//  Structure du site : une seule source pour la hiérarchie
// ============================================================
// Chaque page connaît son parent. Le fil d'Ariane visible et ses données
// pour Google (BreadcrumbList) sont générés au build à partir de cette
// table : aucune page ne les écrit à la main.
//
//   Accueil
//   ├── Projets (grille de l'accueil) ─ études de cas
//   ├── Services ─ identité de marque, sites internet, prix
//   ├── Journal ─ articles
//   ├── Tester votre site (hors menu et hors Google, pour la prospection)
//   ├── Questions fréquentes (puis le contact)
//   └── Mentions légales

import { caseStudies } from "../data/caseStudies.js";

export const SITE = "https://www.diurnstudio.fr";

// chemin → [libellé du fil d'Ariane, chemin du parent]
export const NODES = {
  // les projets vivent dans la grille de l'accueil (plus de page /realisations)
  "/#projets": ["Projets", "/"],
  "/services": ["Services", "/"],
  "/blog": ["Journal", "/"],
  "/diagnostic-site-gratuit": ["Tester votre site", "/"],
  "/faq": ["Questions fréquentes", "/"],
  "/mentions-legales": ["Mentions légales", "/"],

  // Services : identité de marque
  "/identite-de-marque": ["Identité de marque", "/services"],
  "/refonte-charte-graphique": ["Refonte d'identité", "/services"],
  "/studio-design-nice": ["Studio de design", "/services"],

  // Services : sites internet
  "/creation-site-internet-nice": ["Création de site internet", "/services"],
  "/refonte-site-internet-nice": ["Refonte de site", "/services"],

  // Repère de prix (lu comme un guide)
  "/combien-coute-site-internet-nice": ["Prix d'un site internet", "/services"],
};

for (const c of caseStudies) {
  NODES[`/realisations/${c.slug}`] = [c.breadcrumb, "/#projets"];
}

const decode = (s) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

// Libellé d'une page absente de la table (articles du blog) : son titre.
function fallback(path, html) {
  if (path.startsWith("/blog/")) {
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    return h1 ? [decode(h1[1]), "/blog"] : null;
  }
  return null;
}

// Liste [{ name, path }] de l'accueil jusqu'à la page, ou null.
export function trailFor(path, html = "") {
  if (!path || path === "/") return null;
  const node = NODES[path] || fallback(path, html);
  if (!node) return null;
  const trail = [{ name: node[0], path }];
  let parent = node[1];
  let guard = 0;
  while (parent && parent !== "/" && guard++ < 6) {
    const p = NODES[parent];
    if (!p) break;
    trail.unshift({ name: p[0], path: parent });
    parent = p[1];
  }
  trail.unshift({ name: "Accueil", path: "/" });
  return trail;
}

const escHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function crumbsHtml(trail, indent = "") {
  const items = trail
    .map((t, i) =>
      i === trail.length - 1
        ? `${indent}  <li><span aria-current="page">${escHtml(t.name)}</span></li>`
        : `${indent}  <li><a href="${t.path}">${escHtml(t.name)}</a></li>`
    )
    .join("\n");
  return `${indent}<nav class="crumbs" aria-label="Fil d'Ariane">\n${indent}<ol>\n${items}\n${indent}</ol>\n${indent}</nav>`;
}

export function crumbsJsonLd(trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: t.path === "/" ? `${SITE}/` : `${SITE}${t.path}`,
    })),
  };
}

// Plugin Vite : remplace <!--#crumbs--> par le fil d'Ariane visible et
// ajoute ses données pour Google dans <head>. À placer après les partials.
export function breadcrumbs() {
  const markerRe = /([ \t]*)<!--\s*#crumbs\s*-->/;
  return {
    name: "breadcrumbs",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        const canonical = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
        const path = canonical ? canonical[1].replace(SITE, "").replace(/\/$/, "") || "/" : null;
        const trail = trailFor(path, html);
        if (!trail) return html.replace(markerRe, "");
        let out = html.replace(markerRe, (_m, indent) => crumbsHtml(trail, indent));
        if (!/"BreadcrumbList"/.test(out)) {
          const ld = `    <script type="application/ld+json">\n${JSON.stringify(crumbsJsonLd(trail), null, 2)}\n    </script>\n  </head>`;
          out = out.replace(/\s*<\/head>/, `\n${ld}`);
        }
        return out;
      },
    },
  };
}
