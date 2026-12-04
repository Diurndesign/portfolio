// ============================================================
//  Hero : diaporama des projets (une photo toutes les 2 secondes)
// ============================================================
// Les photos sont toutes dans le HTML (index.html, .hero__reel) ; ce
// module passe de l'une à l'autre en fondu. Seule la photo affichée est
// lisible et atteignable au clavier. Pause au survol, au focus, quand
// l'onglet est caché ; immobile si le visiteur réduit les animations.

const DELAY = 2000;

function initHeroReel() {
  const reel = document.querySelector("[data-reel]");
  if (!reel) return;
  const slides = [...reel.querySelectorAll(".hero__slide")];
  if (slides.length < 2) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let i = 0;
  let timer = 0;
  let hovered = false;

  const show = (n) => {
    // l'ancienne photo reste pleine sous la nouvelle pendant le fondu
    const prev = slides[i];
    prev.classList.add("is-leaving");
    setTimeout(() => prev.classList.remove("is-leaving"), 700);
    slides[i].classList.remove("is-active");
    slides[i].setAttribute("aria-hidden", "true");
    slides[i].setAttribute("tabindex", "-1");
    i = n;
    slides[i].classList.add("is-active");
    slides[i].removeAttribute("aria-hidden");
    slides[i].removeAttribute("tabindex");
  };

  const stop = () => {
    clearInterval(timer);
    timer = 0;
  };
  const start = () => {
    if (timer || hovered || document.hidden) return;
    timer = setInterval(() => show((i + 1) % slides.length), DELAY);
  };

  reel.addEventListener("mouseenter", () => {
    hovered = true;
    stop();
  });
  reel.addEventListener("mouseleave", () => {
    hovered = false;
    start();
  });
  reel.addEventListener("focusin", stop);
  reel.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

  start();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHeroReel);
} else {
  initHeroReel();
}
