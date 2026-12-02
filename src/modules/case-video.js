// Vidéos des études de cas : lecture en boucle et sans le son quand elles
// sont à l'écran, arrêt hors de l'écran, bouton Pause / Lecture.
// Mouvement réduit demandé : rien ne démarre seul, le bouton propose « Lecture ».
const videos = document.querySelectorAll("video[data-autoplay]");

if (videos.length) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const paused = new WeakSet(); // arrêtées par la personne : on ne relance pas

  const label = (video) => {
    const btn = video.parentElement.querySelector("[data-video-toggle]");
    if (!btn) return;
    const playing = !video.paused;
    btn.textContent = playing ? "Pause" : "Lecture";
    btn.setAttribute("aria-label", playing ? "Mettre la vidéo en pause" : "Lire la vidéo");
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const v = e.target;
        if (e.isIntersecting) {
          if (!reduce && !paused.has(v)) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      }
    },
    { threshold: 0.25 }
  );

  videos.forEach((v) => {
    v.addEventListener("play", () => label(v));
    v.addEventListener("pause", () => label(v));
    const btn = v.parentElement.querySelector("[data-video-toggle]");
    if (btn) {
      btn.addEventListener("click", () => {
        if (v.paused) {
          paused.delete(v);
          v.play().catch(() => {});
        } else {
          paused.add(v);
          v.pause();
        }
      });
    }
    label(v);
    io.observe(v);
  });
}
