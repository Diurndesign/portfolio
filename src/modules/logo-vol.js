// ============================================================
//  Logo : le vautour bat des ailes quand on clique dessus
// ============================================================
// Au repos, l'en-tête montre le vautour fixe (vautour-diurn-v3.webp, la
// première image de l'animation). Au clic, un <canvas> pris à la même
// place joue les 30 images de la planche vautour-vol-v3.webp (sans le mot
// DIURN) : à l'aller, le battement d'ailes ; puis le retour, à l'envers,
// qui ralentit jusqu'à la pose de départ — pas d'arrêt sec.
// - Sur l'accueil : le clic remonte aussi tout en haut, sans recharger.
// - Ailleurs : le clic mène à l'accueil, où le vautour s'envole à
//   l'arrivée (mémo d'une page à l'autre dans sessionStorage).
// La planche (≈ 430 Ko) n'est chargée qu'une fois la page prête, et
// jamais si le visiteur demande moins d'animations.
//
// Les images de /img restent 30 jours dans le navigateur (vercel.json) :
// à chaque nouvelle version d'une image, lui donner un nouveau nom
// (-v3, -v4…), sinon les visiteurs déjà venus gardent l'ancienne.

const SHEET = "/img/vautour-vol-v3.webp";
const FRAME_W = 332;
const FRAME_H = 216;
const COLS = 6;
const FRAMES = 30;
const FORWARD = 3000; // aller : 100 ms par image, comme l'animation fournie
const BACK = 2200; // retour, ralenti sur la fin
const KEY = "diurn-vol";

function initLogoFlight() {
  const link = document.querySelector(".nav__top .site-logo");
  const img = link && link.querySelector("img");
  if (!img) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const home = location.pathname === "/" || location.pathname === "/index.html";
  let sheet = null;
  let loading = null;
  let canvas = null;
  let ctx = null;
  let raf = 0;

  const load = () => {
    if (!loading) {
      loading = new Promise((resolve) => {
        const im = new Image();
        im.decoding = "async";
        im.onload = () => resolve((sheet = im));
        im.onerror = () => resolve(null);
        im.src = SHEET;
      });
    }
    return loading;
  };

  const draw = (n) => {
    ctx.clearRect(0, 0, FRAME_W, FRAME_H);
    const sx = (n % COLS) * FRAME_W;
    const sy = Math.floor(n / COLS) * FRAME_H;
    ctx.drawImage(sheet, sx, sy, FRAME_W, FRAME_H, 0, 0, FRAME_W, FRAME_H);
  };

  // n° d'image à l'instant t : aller régulier, puis retour qui freine
  const frameAt = (t) => {
    if (t < FORWARD) return Math.min(FRAMES - 1, Math.floor(t / (FORWARD / FRAMES)));
    const p = Math.min(1, (t - FORWARD) / BACK);
    const eased = 1 - (1 - p) * (1 - p) * (1 - p);
    return Math.round((FRAMES - 1) * (1 - eased));
  };

  const play = async () => {
    if (reduce) return;
    await load();
    if (!sheet) return;
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.width = FRAME_W;
      canvas.height = FRAME_H;
      canvas.setAttribute("aria-hidden", "true");
      ctx = canvas.getContext("2d");
      link.appendChild(canvas);
    }
    cancelAnimationFrame(raf);
    const start = performance.now();
    let last = -1;
    draw(0);
    link.classList.add("is-flying");
    const tick = (now) => {
      const t = now - start;
      if (t >= FORWARD + BACK) {
        link.classList.remove("is-flying");
        return;
      }
      const n = frameAt(t);
      if (n !== last) {
        draw(n);
        last = n;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  };

  link.addEventListener("click", (e) => {
    if (home) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      play();
    } else {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch (err) {}
    }
  });

  let arrived = false;
  try {
    arrived = home && sessionStorage.getItem(KEY) === "1";
    sessionStorage.removeItem(KEY);
  } catch (err) {}

  if (reduce) return;
  if (arrived) play();
  else if ("requestIdleCallback" in window) requestIdleCallback(load, { timeout: 4000 });
  else window.addEventListener("load", () => setTimeout(load, 1500), { once: true });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLogoFlight);
} else {
  initLogoFlight();
}
