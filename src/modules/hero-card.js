
const MAX_TILT = 8;
const DRAG_START = 10;
const FLICK_SPEED = 0.3;

function initHeroCard() {
  const card = document.querySelector(".hero__card");
  if (!card) return;

  const front = card.querySelector(".hero__card-face--front");
  const back = card.querySelector(".hero__card-face--back");
  const flipBtn = card.querySelector(".hero__card-flip");
  const backBtn = card.querySelector(".hero__card-back");

  const flipper = card.querySelector(".hero__card-flipper");
  let angle = 0;

  function syncFaces(focus) {
    const flipped = Math.round(angle / 180) % 2 !== 0;
    card.classList.toggle("is-flipped", flipped);
    flipBtn.setAttribute("aria-pressed", flipped ? "true" : "false");
    back.inert = !flipped;
    front.inert = flipped;
    if (focus) (flipped ? backBtn : flipBtn).focus({ preventScroll: true });
  }

  let restTimer = 0;
  function rotateTo(deg, animate = true) {
    angle = deg;
    card.classList.add("is-turning");
    clearTimeout(restTimer);
    flipper.style.transition = animate ? "" : "none";
    flipper.style.transform = `rotateY(${angle}deg)`;
    if (animate) restTimer = setTimeout(() => card.classList.remove("is-turning"), 950);
  }

  flipBtn.addEventListener("click", () => {
    rotateTo(angle + 180);
    syncFaces(true);
  });
  backBtn.addEventListener("click", () => {
    rotateTo(angle - 180);
    syncFaces(true);
  });

  initSwipe(card, {
    getAngle: () => angle,
    rotateTo,
    settle(deg) {
      rotateTo(deg);
      syncFaces(false);
    },
  });

  initTilt(card);
}

function initSwipe(card, { getAngle, rotateTo, settle }) {
  let startX = 0;
  let startAngle = 0;
  let lastX = 0;
  let lastT = 0;
  let speed = 0;
  let dragging = false;
  let pointerId = null;

  card.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") return;
    pointerId = e.pointerId;
    startX = lastX = e.clientX;
    lastT = e.timeStamp;
    startAngle = getAngle();
    dragging = false;
    speed = 0;
  });

  card.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pointerId) return;
    const dx = e.clientX - startX;
    if (!dragging && Math.abs(dx) < DRAG_START) return;
    if (!dragging) {
      dragging = true;
      card.setPointerCapture(pointerId);
    }
    const dt = e.timeStamp - lastT || 1;
    speed = (e.clientX - lastX) / dt;
    lastX = e.clientX;
    lastT = e.timeStamp;
    rotateTo(startAngle + (dx / card.offsetWidth) * 180, false);
  });

  function end(e) {
    if (e.pointerId !== pointerId) return;
    pointerId = null;
    if (!dragging) return;
    let target = Math.round(getAngle() / 180) * 180;
    if (target === startAngle && Math.abs(speed) > FLICK_SPEED) {
      target = startAngle + Math.sign(speed) * 180;
    }
    settle(target);
  }

  card.addEventListener("pointerup", end);
  card.addEventListener("pointercancel", end);

  card.addEventListener(
    "click",
    (e) => {
      if (dragging) {
        e.preventDefault();
        e.stopPropagation();
        dragging = false;
      }
    },
    true
  );
}

function initTilt(card) {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || reduce) return;

  let frame = 0;

  card.addEventListener("pointermove", (e) => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (card.classList.contains("is-flipped")) {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
        card.style.setProperty("--glare-o", "0");
        return;
      }
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.classList.remove("is-resting");
      card.style.setProperty("--tilt-x", `${(0.5 - y) * 2 * MAX_TILT}deg`);
      card.style.setProperty("--tilt-y", `${(x - 0.5) * 2 * MAX_TILT}deg`);
      card.style.setProperty("--glare-x", `${x * 100}%`);
      card.style.setProperty("--glare-y", `${y * 100}%`);
      card.style.setProperty("--glare-o", "1");
    });
  });

  card.addEventListener("pointerleave", () => {
    card.classList.add("is-resting");
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--glare-o", "0");
  });
}

function init() {
  initHeroCard();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
