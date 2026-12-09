
const CTA_SELECTOR =
  ".hero__cta, .about__cta, .landing__cta, .landing__midcta, [data-cta]";

import { track } from "./analytics.js";

function initTracking() {
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    const href = link ? link.getAttribute("href") || "" : "";

    if (/^mailto:/i.test(href)) {
      track("contact_email", { method: "email" });
      return;
    }

    if (/^tel:/i.test(href)) {
      track("click_call", { page_path: location.pathname });
      return;
    }

    if (/calendly\.com/i.test(href)) {
      track("click_calendly", { page_path: location.pathname });
      return;
    }

    if (/#contact$/.test(href)) {
      track("click_contact", { page_path: location.pathname });
      return;
    }

    const cta = link && link.closest(CTA_SELECTOR);
    if (cta) {
      track("cta_click", {
        cta_label: (cta.textContent || "").trim().slice(0, 80),
        page: location.pathname,
      });
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTracking);
} else {
  initTracking();
}
