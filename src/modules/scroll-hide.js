// ============================================================
//  En-tête en haut de page, barre en bas dès qu'on fait défiler
// ============================================================
// Tout en haut de la page : l'en-tête (logo + menu). Dès qu'on descend,
// il remonte hors de l'écran et une courte barre (Projets, Contact)
// apparaît en bas, centrée (html.is-scrolled). Si l'on remonte un peu,
// l'en-tête revient, avec le logo pour revenir tout en haut, et la barre
// du bas s'efface (html.nav-revealed). Styles : layout/_navbar.scss.

const THRESHOLD = 80; // en dessous : haut de page, l'en-tête est chez lui
const STEP = 6; // mouvement minimal pour changer de sens (évite le tremblé)

function initScrollState() {
  const root = document.documentElement;
  let lastY = window.scrollY;
  let queued = false;

  const update = () => {
    queued = false;
    const y = window.scrollY;
    const delta = y - lastY;
    if (y <= THRESHOLD) {
      root.classList.remove("is-scrolled", "nav-revealed");
    } else {
      root.classList.add("is-scrolled");
      if (delta < -STEP) root.classList.add("nav-revealed");
      else if (delta > STEP) root.classList.remove("nav-revealed");
    }
    if (Math.abs(delta) > STEP) lastY = y;
  };

  update();
  window.addEventListener(
    "scroll",
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );

  // Logo sur l'accueil : remonte tout en haut en douceur, sans recharger
  const logo = document.querySelector(".nav__top .site-logo");
  if (logo && location.pathname === "/") {
    logo.addEventListener("click", (e) => {
      e.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScrollState);
} else {
  initScrollState();
}
