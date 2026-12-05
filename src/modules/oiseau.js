// ============================================================
//  Accueil : le bandeau du haut arrive quand le gypaète s'envole
// ============================================================
// Le gypaète reste posé sur la feuille bleue (le hero) et défile avec
// elle. Dès qu'il n'est plus à l'écran, le bandeau blanc (le même que sur
// toutes les pages) descend en haut, avec le gypaète en petit au centre
// (html.oiseau-parti). Sur l'accueil, un clic sur lui ramène en haut.

const oiseau = document.querySelector(".feuille__oiseau");
const lien = document.querySelector(".nav .site-logo");

if (oiseau) {
  const root = document.documentElement;
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)");

  new IntersectionObserver(
    ([entree]) => {
      // bandeau affiché seulement quand l'oiseau est sorti par le haut
      root.classList.toggle("oiseau-parti", !entree.isIntersecting && entree.boundingClientRect.bottom < 0);
    },
    { threshold: 0 },
  ).observe(oiseau);

  lien?.addEventListener("click", (ev) => {
    ev.preventDefault();
    window.scrollTo({ top: 0, behavior: reduit.matches ? "auto" : "smooth" });
  });
}
