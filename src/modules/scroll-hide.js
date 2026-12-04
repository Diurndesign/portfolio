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
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScrollState);
} else {
  initScrollState();
}
