// ============================================================
//  Accueil : le gypaète passe dans une barre en haut
// ============================================================
// Le gypaète reste posé sur la feuille bleue (le hero) et défile avec
// elle. Dès qu'il n'est plus à l'écran, une barre blanche descend en haut
// avec le gypaète en petit. Un clic sur lui ramène en haut de la page.

const oiseau = document.querySelector(".feuille__oiseau");
const nav = document.querySelector(".oiseau-nav");

if (oiseau && nav) {
  const lien = nav.querySelector("a");
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)");

  const afficher = (visible) => {
    nav.classList.toggle("is-visible", visible);
    nav.setAttribute("aria-hidden", String(!visible));
    lien.tabIndex = visible ? 0 : -1;
  };

  new IntersectionObserver(
    ([entree]) => {
      // barre affichée seulement quand l'oiseau est sorti par le haut
      afficher(!entree.isIntersecting && entree.boundingClientRect.bottom < 0);
    },
    { threshold: 0 },
  ).observe(oiseau);

  lien.addEventListener("click", (ev) => {
    ev.preventDefault();
    window.scrollTo({ top: 0, behavior: reduit.matches ? "auto" : "smooth" });
  });
}
