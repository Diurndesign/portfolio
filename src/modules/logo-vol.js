// ============================================================
//  Logo : le vautour bat des ailes quand on clique dessus
// ============================================================
// Au repos, l'en-tête montre le vautour fixe (vautour-diurn-v2.webp, la
// première image de l'animation). Au clic, il joue une fois le battement
// d'ailes (vautour-vol-v2.webp, 30 images, 3 s, sans le mot DIURN) puis
// revient au repos.
// - Sur l'accueil : le clic remonte aussi tout en haut, sans recharger.
// - Ailleurs : le clic mène à l'accueil, où le vautour s'envole à
//   l'arrivée (mémo d'une page à l'autre dans sessionStorage).
// L'animation (≈ 450 Ko) n'est chargée qu'une fois la page prête, et
// jamais si le visiteur demande moins d'animations.

// Les images de /img restent 30 jours dans le navigateur (vercel.json) :
// à chaque nouvelle version d'une image, lui donner un nouveau nom
// (-v2, -v3…), sinon les visiteurs déjà venus gardent l'ancienne.
const STILL = "/img/vautour-diurn-v2.webp";
const FLIGHT = "/img/vautour-vol-v2.webp";
const DURATION = 3000;
const KEY = "diurn-vol";

function initLogoFlight() {
  const link = document.querySelector(".nav__top .site-logo");
  const img = link && link.querySelector("img");
  if (!img) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const home = location.pathname === "/" || location.pathname === "/index.html";
  let blob = null;
  let loading = null;
  let timer = 0;
  let url = "";

  const load = () => {
    if (!loading) {
      loading = fetch(FLIGHT)
        .then((r) => (r.ok ? r.blob() : null))
        .then((b) => (blob = b))
        .catch(() => null);
    }
    return loading;
  };

  // Une nouvelle adresse à chaque fois : l'animation repart du début
  const play = async () => {
    if (reduce) return;
    await load();
    if (!blob) return;
    clearTimeout(timer);
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(blob);
    img.src = url;
    timer = setTimeout(() => {
      img.src = STILL;
      URL.revokeObjectURL(url);
      url = "";
    }, DURATION);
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
