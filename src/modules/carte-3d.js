// Carte de visite Gdunan en 3D (étude de cas Gdunan).
//
// La figure affiche d'abord une image fixe de la carte (le poster). three.js
// n'est chargé que lorsque la figure approche de l'écran : les autres pages
// n'embarquent rien. Une seule fois, quand la figure arrive à l'écran, la
// carte sort de profil, une lumière passe sur le monogramme puis se pose en
// haut à gauche. Ensuite, la souris déplace la lumière et incline un peu la
// carte ; glisser (souris ou doigt) la fait pivoter. Le verso ne se voit
// jamais : la rotation reste limitée.
//
// Le poster reste seul si « animations réduites » est actif ou si l'appareil
// n'affiche pas la 3D. Le rendu s'arrête quand la figure sort de l'écran.

const fig = document.querySelector("[data-carte-3d]");

const webgl = () => {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
};

if (fig && !matchMedia("(prefers-reduced-motion: reduce)").matches && webgl()) {
  // Charger three un peu avant que la figure n'arrive à l'écran
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      import("./carte-3d-scene.js").then((m) => m.start(fig)).catch(() => {});
    },
    { rootMargin: "600px 0px" }
  );
  io.observe(fig);
}
