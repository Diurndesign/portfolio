// ============================================================
//  Études de cas en colonne
// ============================================================
// 1. Ouvrir une section à gauche amène ses images à l'écran (ordinateur).
// 2. Un clic sur une image l'ouvre en grand ; Échap, un clic ou le bouton
//    la referment.

const page = document.querySelector(".cs-col");

if (page) {
  const wide = window.matchMedia("(min-width: 1024px)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  page.querySelectorAll(".cs-col__item[data-images]").forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open || !wide.matches) return;
      const group = document.getElementById(item.dataset.images);
      if (group) group.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
    });
  });

  // Introduction : quatre lignes, puis « Lire la suite » si elle est plus longue
  const wrap = page.querySelector(".cs-col__intro-wrap");
  const more = wrap && wrap.querySelector(".cs-col__more");
  if (wrap && more) {
    const intro = wrap.querySelector(".cs-col__intro");
    wrap.classList.add("is-clamped");
    if (intro.scrollHeight > intro.clientHeight + 2) {
      more.hidden = false;
      more.addEventListener("click", () => {
        const open = wrap.classList.toggle("is-clamped") === false;
        more.setAttribute("aria-expanded", String(open));
        more.textContent = open ? "Réduire" : "Lire la suite";
      });
    } else {
      wrap.classList.remove("is-clamped");
    }
  }

  let zoom = null;
  let lastFocus = null;

  const close = () => {
    if (!zoom) return;
    const z = zoom;
    zoom = null;
    z.classList.remove("is-open");
    document.removeEventListener("keydown", onKey);
    setTimeout(() => z.remove(), reduce.matches ? 0 : 250);
    lastFocus?.focus?.();
  };

  const onKey = (ev) => {
    if (ev.key === "Escape") close();
  };

  const open = (img) => {
    lastFocus = img;
    zoom = document.createElement("div");
    zoom.className = "cs-zoom";
    zoom.setAttribute("role", "dialog");
    zoom.setAttribute("aria-modal", "true");
    zoom.setAttribute("aria-label", img.alt || "Image en grand");
    const big = document.createElement("img");
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    const btn = document.createElement("button");
    btn.className = "cs-zoom__close";
    btn.type = "button";
    btn.setAttribute("aria-label", "Fermer l'image");
    btn.textContent = "×";
    zoom.append(big, btn);
    zoom.addEventListener("click", close);
    document.body.appendChild(zoom);
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => zoom && zoom.classList.add("is-open"));
    btn.focus();
  };

  page.querySelectorAll("img[data-zoom]").forEach((img) => {
    img.tabIndex = 0;
    img.addEventListener("click", () => open(img));
    img.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        open(img);
      }
    });
  });
}
