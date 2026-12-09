
const frames = [...document.querySelectorAll(".cs-frame")];

if (frames.length) {
  const wide = window.matchMedia("(min-width: 1024px)");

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

  document.addEventListener("scroll", onScroll, { passive: true, capture: true });
  window.addEventListener("resize", onScroll);
  update();
}
