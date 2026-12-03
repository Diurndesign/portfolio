// ============================================================
//  Études de cas : récit défilant
// ============================================================
// Le texte d'un cadre (.cs-frame) reste à gauche pendant que ses images
// défilent à droite. Ce module :
//  - fait entrer le texte et les images quand le cadre arrive à l'écran ;
//  - dans un cadre de plusieurs chapitres, montre le chapitre qui
//    correspond à l'avancée dans le cadre (un seul à la fois).
// Sur téléphone (sous 1024 px), tout reste affiché dans l'ordre.

const frames = [...document.querySelectorAll(".cs-frame")];

if (frames.length) {
  const wide = window.matchMedia("(min-width: 1024px)");

  // Entrée des cadres et des images
  const seen = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          seen.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -20% 0px" }
  );
  frames.forEach((f) => {
    seen.observe(f);
    f.querySelectorAll(".cs-fig").forEach((fig) => seen.observe(fig));
  });

  // Chapitre actif dans les cadres de plusieurs chapitres
  const multi = frames.filter((f) => Number(f.dataset.chapters) > 1);
  let ticking = false;

  const update = () => {
    ticking = false;
    if (!wide.matches) return;
    const mid = window.innerHeight * 0.5;
    for (const f of multi) {
      const r = f.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) continue;
      const chapters = f.querySelectorAll(".cs-frame__chapter");
      const progress = (mid - r.top) / r.height;
      const i = Math.min(chapters.length - 1, Math.max(0, Math.floor(progress * chapters.length)));
      chapters.forEach((c, k) => c.classList.toggle("is-active", k === i));
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  // capture : suit aussi un défilement qui ne serait pas celui de la fenêtre
  document.addEventListener("scroll", onScroll, { passive: true, capture: true });
  window.addEventListener("resize", onScroll);
  update();
}
