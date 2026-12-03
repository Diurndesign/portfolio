// ============================================================
//  En-tête en haut de page, barre en bas dès qu'on fait défiler
// ============================================================
// Tout en haut de la page : l'en-tête (logo + menu). Dès qu'on fait
// défiler, il remonte hors de l'écran et une courte barre (Projets,
// Contact) apparaît en bas, centrée ; elle disparaît quand on revient en
// haut. Classe html.is-scrolled, styles dans layout/_navbar.scss.

const THRESHOLD = 80;

function initScrollState() {
  const root = document.documentElement;
  let queued = false;

  const update = () => {
    queued = false;
    root.classList.toggle("is-scrolled", window.scrollY > THRESHOLD);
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
