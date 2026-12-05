// ============================================================
//  Bandeau du haut : page courante dans le menu
// ============================================================

function initNav() {
  const nav = document.querySelector(".nav");
  if (!nav) return;

  // Marque la page courante dans le menu (aria-current) à partir de l'URL,
  // plutôt que de le coder en dur page par page : impossible à désynchroniser.
  const here = location.pathname.replace(/\/$/, "") || "/";
  // Rubrique de la page (2e étape du fil d'Ariane) : « Services » reste
  // allumé sur /identite-de-marque, « Journal » sur un article.
  const sectionLink = document.querySelector(".crumbs li:nth-child(2) a");
  const section = sectionLink ? new URL(sectionLink.href).pathname.replace(/\/$/, "") : null;
  nav.querySelectorAll(".nav__link").forEach((a) => {
    const url = new URL(a.href);
    const target = url.pathname.replace(/\/$/, "") || "/";
    // « Projets » (section de l'accueil) reste allumé sur les études de cas
    if (url.hash === "#projets" && here.startsWith("/realisations")) {
      a.setAttribute("aria-current", "true");
      return;
    }
    if (target === "/" || url.hash) return;
    if (target === here) a.setAttribute("aria-current", "page");
    else if (target === section) a.setAttribute("aria-current", "true");
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initNav);
} else {
  initNav();
}
