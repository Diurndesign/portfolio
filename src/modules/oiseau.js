
const oiseau = document.querySelector(".feuille__oiseau");
const lien = document.querySelector(".nav .site-logo");

if (oiseau) {
  const root = document.documentElement;
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)");

  new IntersectionObserver(
    ([entree]) => {
      root.classList.toggle("oiseau-parti", !entree.isIntersecting && entree.boundingClientRect.bottom < 0);
    },
    { threshold: 0 },
  ).observe(oiseau);

  lien?.addEventListener("click", (ev) => {
    ev.preventDefault();
    window.scrollTo({ top: 0, behavior: reduit.matches ? "auto" : "smooth" });
  });
}
