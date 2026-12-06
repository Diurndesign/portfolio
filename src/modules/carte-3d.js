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

// --- La carte en grand ------------------------------------------------
// Un clic sur la carte (sans la faire glisser) l'ouvre en plein écran avec
// ses informations. Au clavier, un bouton « Agrandir » apparaît au focus
// (invisible sinon) (le <template> de la figure). La même
// carte 3D y est déplacée ; sans 3D, c'est le poster qui s'affiche en grand.
// Échap ou « Fermer » la referment et rendent la main au bouton.
if (fig) {
  const infos = fig.querySelector("template.carte-3d__infos");
  const poster = fig.querySelector("img");
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "carte-3d__agrandir";
  bouton.setAttribute("aria-haspopup", "dialog");
  bouton.textContent = "Agrandir";
  fig.appendChild(bouton);

  let vue = null, dernier = null;

  const construire = () => {
    vue = document.createElement("div");
    vue.className = "carte-3d-grand";
    vue.setAttribute("role", "dialog");
    vue.setAttribute("aria-modal", "true");
    vue.setAttribute("aria-labelledby", "carte-3d-grand-titre");
    vue.hidden = true;
    vue.innerHTML = `<div class="carte-3d-grand__scene"><img class="carte-3d-grand__poster" src="${poster.src}" alt="" /></div>
  <div class="carte-3d-grand__infos">${infos ? infos.innerHTML : ""}</div>
  <p class="carte-3d-grand__aide" aria-hidden="true">${
    matchMedia("(hover: none)").matches
      ? "Faites glisser pour tourner la carte"
      : "Bougez la souris pour déplacer la lumière, faites glisser pour tourner la carte"
  }</p>
  <button class="carte-3d-grand__fermer" type="button">Fermer</button>`;
    document.body.appendChild(vue);
    vue.querySelector(".carte-3d-grand__fermer").addEventListener("click", fermer);
    document.addEventListener("keydown", (e) => {
      if (vue.hidden) return;
      if (e.key === "Escape") fermer();
      // un seul élément à atteindre au clavier : le bouton Fermer
      if (e.key === "Tab") {
        e.preventDefault();
        vue.querySelector(".carte-3d-grand__fermer").focus();
      }
    });
  };

  function ouvrir() {
    if (!vue) construire();
    dernier = document.activeElement;
    vue.hidden = false;
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => vue.classList.add("is-open"));
    fig.dispatchEvent(new CustomEvent("carte3d:ouvrir", { detail: { scene: vue.querySelector(".carte-3d-grand__scene") } }));
    // après le clic en cours (sinon, sur mobile, il reprend le focus)
    setTimeout(() => vue.querySelector(".carte-3d-grand__fermer").focus(), 60);
  }

  function fermer() {
    if (!vue || vue.hidden) return;
    vue.classList.remove("is-open");
    vue.hidden = true;
    document.body.classList.remove("no-scroll");
    fig.dispatchEvent(new CustomEvent("carte3d:fermer"));
    // on revient au bouton « Agrandir » (ou à l'élément qui avait le focus)
    (dernier && dernier !== document.body && dernier.isConnected ? dernier : bouton).focus({ preventScroll: true });
  }

  bouton.addEventListener("click", ouvrir);
  fig.addEventListener("carte3d:clic", ouvrir);
  // sans 3D (ou avant qu'elle n'arrive), un clic sur le poster ouvre aussi ;
  // les clics sur la 3D passent par carte3d:clic (qui distingue du glissé)
  fig.addEventListener("click", (e) => {
    if (e.target === poster) ouvrir();
  });
}
