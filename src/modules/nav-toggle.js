
function initNav() {
  const nav = document.querySelector(".nav");
  if (!nav) return;

  const here = location.pathname.replace(/\/$/, "") || "/";
  const sectionLink = document.querySelector(".crumbs li:nth-child(2) a");
  const section = sectionLink ? new URL(sectionLink.href).pathname.replace(/\/$/, "") : null;
  nav.querySelectorAll(".nav__link").forEach((a) => {
    const url = new URL(a.href);
    const target = url.pathname.replace(/\/$/, "") || "/";
    if (url.hash === "#projets" && here.startsWith("/realisations")) {
      a.setAttribute("aria-current", "true");
      return;
    }
    if (target === "/" || url.hash) return;
    if (target === here) a.setAttribute("aria-current", "page");
    else if (target === section) a.setAttribute("aria-current", "true");
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initNav);
} else {
  initNav();
}
