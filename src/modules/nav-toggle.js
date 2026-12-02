// ============================================================
//  Menu burger (mobile) : ouverture/fermeture du panneau nav
// ============================================================

function initNavToggle() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const burger = nav.querySelector(".nav__burger");
  if (!burger) return;

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    document.body.classList.toggle("no-scroll", open);
    document.documentElement.classList.toggle("menu-open", open);
  }

  burger.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  // Fermer le menu quand on clique un lien (nav ou réseaux)
  nav.querySelectorAll(".nav__side a").forEach((a) => {
    a.addEventListener("click", () => setOpen(false));
  });

  // Fermer avec la touche Échap
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) setOpen(false);
  });

  // Marque la page courante dans le menu (aria-current) à partir de l'URL,
  // plutôt que de le coder en dur page par page : impossible à désynchroniser.
  const here = location.pathname.replace(/\/$/, "") || "/";
  // Rubrique de la page (2e étape du fil d'Ariane) : « Services » reste
  // allumé sur /identite-de-marque, « Guides et blog » sur un article.
  const sectionLink = document.querySelector(".crumbs li:nth-child(2) a");
  const section = sectionLink ? new URL(sectionLink.href).pathname.replace(/\/$/, "") : null;
  nav.querySelectorAll('.nav__link[href^="/"]').forEach((a) => {
    const target = new URL(a.href).pathname.replace(/\/$/, "") || "/";
    if (target === "/" || new URL(a.href).hash) return;
    if (target === here) a.setAttribute("aria-current", "page");
    else if (target === section) a.setAttribute("aria-current", "true");
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initNavToggle);
} else {
  initNavToggle();
}
