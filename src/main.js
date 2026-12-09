import "./scss/main.scss";
import "./modules/modal.js";
import "./modules/nav-toggle.js";
import "./modules/consent.js";
import "./modules/contact-form.js";
import "./modules/about-photo.js";
import "./modules/hero-card.js";
import "./modules/track.js";
import "./modules/calendly.js";
import "./modules/article-toc.js";
import "./modules/caps.js";
import "./modules/oiseau.js";
import "./modules/ouverture.js";
import "./modules/case-video.js";
import "./modules/case-story.js";
import "./modules/case-colonne.js";
import "./modules/carte-3d.js";

if (document.getElementById("projects-root")) {
  import("./projects/mount.jsx").then((m) => m.mountProjects());
}
