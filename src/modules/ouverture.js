// ============================================================
//  Accueil : ouverture « La carte »
// ============================================================
// Une carte bleue au centre, la tête du gypaète en gros plan dedans,
// s'agrandit jusqu'à la feuille entière (≈ 2,9 s) : l'oiseau recule de
// ×2,6 à ×1 en glissant jusqu'à sa place, DiUrN et
// STudio sortent de derrière lui, puis les coins, le menu et la phrase
// apparaissent. Choix de Jérémy (6 déc. 2026), maquette « La carte ».
//
// L'état de départ est posé par le petit script qui suit le hero
// (index.html, classe html.ouverture) : il décide aussi si l'ouverture se
// joue (une fois par visite, jamais sur une ancre, jamais avec « animations
// réduites »). Ici, on ne fait que jouer les animations, puis on rend la
// main au CSS normal. Aucune bibliothèque : Web Animations API.

const racine = document.documentElement;
const hero = document.querySelector("[data-ouverture]");

// Courbes de la maquette (équivalents GSAP)
const EXPO_IN_OUT = "cubic-bezier(0.87, 0, 0.13, 1)";
const EXPO_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const DOUX = "cubic-bezier(0.33, 1, 0.68, 1)"; // power2.out

if (hero && racine.classList.contains("ouverture")) {
  clearTimeout(window.__ouverture); // le filet de sécurité n'est plus utile

  const feuille = hero.querySelector(".feuille");
  const oiseau = hero.querySelector(".feuille__oiseau");
  const diurn = hero.querySelector(".feuille__mot--diurn");
  const studio = hero.querySelector(".feuille__mot--studio");
  const legende = hero.querySelector(".ouverture-legende");
  const fondus = hero.querySelectorAll(".feuille__coin, .feuille__phrase");
  const carte = getComputedStyle(feuille).getPropertyValue("--ouverture-carte").trim() || "inset(50%)";
  const css = getComputedStyle(feuille);
  const dx = css.getPropertyValue("--ouverture-dx").trim() || "0px";
  const dy = css.getPropertyValue("--ouverture-dy").trim() || "0px";

  // opacité finale de chaque texte (un coin est à 0,8 sur téléphone)
  racine.classList.remove("ouverture");
  const finales = [...fondus].map((el) => getComputedStyle(el).opacity);
  racine.classList.add("ouverture");

  // fill « both » : chaque élément garde son état de départ pendant son
  // délai et son état final à la fin ; la classe peut donc partir tout de
  // suite, sans flash.
  const opts = (delay, duration, easing) => ({ delay, duration, easing, fill: "both" });
  const anims = [
    feuille.animate([{ clipPath: carte }, { clipPath: "inset(0px 0px 0px 0px)" }], opts(500, 1500, EXPO_IN_OUT)),
    oiseau.animate(
      [
        { transform: `translate(${dx}, ${dy}) scale(2.6)`, transformOrigin: "84% 9%" },
        { transform: "translate(0px, 0px) scale(1)", transformOrigin: "84% 9%" },
      ],
      opts(450, 1700, EXPO_IN_OUT),
    ),
    diurn.animate(
      [
        { clipPath: "inset(0% 0% 0% 100%)", transform: "translateX(70px)" },
        { clipPath: "inset(0% 0% 0% 0%)", transform: "translateX(0px)" },
      ],
      opts(1750, 1100, EXPO_OUT),
    ),
    studio.animate(
      [
        { clipPath: "inset(0% 100% 0% 0%)", transform: "translateX(-70px)" },
        { clipPath: "inset(0% 0% 0% 0%)", transform: "translateX(0px)" },
      ],
      opts(1750, 1100, EXPO_OUT),
    ),
    ...[...fondus].map((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: finales[i], transform: "translateY(0px)" },
        ],
        opts(2100 + i * 60, 700, DOUX),
      ),
    ),
  ];
  if (legende) anims.push(legende.animate([{ opacity: 1 }, { opacity: 0 }], opts(500, 400, DOUX)));

  racine.classList.remove("ouverture");

  // À la fin, on retire les animations : le CSS normal reprend la main.
  Promise.all(anims.map((a) => a.finished))
    .catch(() => {})
    .then(() => {
      anims.forEach((a) => a.cancel());
      legende?.remove();
    });
}
