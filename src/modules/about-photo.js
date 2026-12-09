
function initAboutPhoto() {
  const fig = document.querySelector(".about__photo");
  const btn = fig && fig.querySelector(".about__photo-toggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const open = fig.classList.toggle("is-revealed");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAboutPhoto);
} else {
  initAboutPhoto();
}
