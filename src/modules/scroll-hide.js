// ============================================================
//  En-tête et vague s'effacent pendant la lecture
// ============================================================
// L'en-tête (logo + menu) se retire quand on fait défiler vers le bas et
// revient dès qu'on remonte, en haut de page et en fin de page (classe
// html.nav-hidden, sur tous les écrans). Sur mobile, la vague du bas fait
// de même (classe html.is-reading). Styles : layout/_navbar.scss et
// layout/_dock.scss.

function initScrollHide() {
  const root = document.documentElement;
  const mobile = window.matchMedia("(max-width: 767px)");
  let lastY = window.scrollY;
  let queued = false;

  const update = () => {
    queued = false;
    const y = window.scrollY;
    const delta = y - lastY;
    const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 80;
    if (y < 120 || atEnd) {
      root.classList.remove("is-reading", "nav-hidden");
    } else if (delta > 6) {
      root.classList.add("nav-hidden");
      root.classList.toggle("is-reading", mobile.matches);
    } else if (delta < -6) {
      root.classList.remove("is-reading", "nav-hidden");
    }
    if (Math.abs(delta) > 6) lastY = y;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );
  // le focus clavier fait toujours réapparaître la navigation
  document.addEventListener("focusin", (e) => {
    if (e.target.closest(".nav, .dock")) root.classList.remove("is-reading", "nav-hidden");
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScrollHide);
} else {
  initScrollHide();
}
