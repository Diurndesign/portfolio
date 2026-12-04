// ============================================================
//  Accueil : le gypaète qui monte en haut de la page
// ============================================================
// Au repos, l'oiseau est posé au centre de la feuille bleue (le hero).
// Quand on fait défiler, il rétrécit et monte se placer en haut, au centre
// de l'écran. Une fois la feuille passée, il devient bleu sur une bande
// blanche. Un clic ramène tout en haut de la page.

const oiseau = document.querySelector(".oiseau");
const feuille = document.querySelector(".feuille");
const barre = document.querySelector(".oiseau-barre");

if (oiseau && feuille) {
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = () => window.innerWidth < 768;
  let centreFeuille = 0; // centre de la feuille, en coordonnées de la page
  let attente = false;

  const mesurer = () => {
    const r = feuille.getBoundingClientRect();
    centreFeuille = r.top + window.scrollY + r.height / 2;
  };

  const placer = () => {
    attente = false;
    const vh = window.innerHeight;
    const h0 = mobile() ? 150 : Math.min(Math.max(vh * 0.3, 170), 270); // au repos
    const h1 = mobile() ? 44 : 54; // en haut
    const y1 = mobile() ? 34 : 42; // centre de l'oiseau, en haut
    const fin = feuille.offsetHeight * 0.55; // défilement pour arriver en haut
    const p = Math.min(Math.max(window.scrollY / fin, 0), 1);
    const e = p * p * (3 - 2 * p); // départ et arrivée en douceur
    const y0 = centreFeuille - window.scrollY; // centre de la feuille à l'écran
    oiseau.style.height = `${h0 + (h1 - h0) * e}px`;
    oiseau.style.top = `${y0 + (y1 - y0) * e}px`;

    const hauteurBarre = mobile() ? 70 : 84;
    const clair = feuille.getBoundingClientRect().bottom < hauteurBarre;
    oiseau.classList.toggle("is-sur-clair", clair);
    barre?.classList.toggle("is-visible", clair);
  };

  const demander = () => {
    if (attente) return;
    attente = true;
    requestAnimationFrame(placer);
  };

  mesurer();
  placer();
  window.addEventListener("scroll", demander, { passive: true });
  window.addEventListener("resize", () => {
    mesurer();
    demander();
  });
  window.addEventListener("load", () => {
    mesurer();
    placer();
  });

  oiseau.addEventListener("click", (ev) => {
    ev.preventDefault();
    window.scrollTo({ top: 0, behavior: reduit.matches ? "auto" : "smooth" });
  });
}
