
const CLARITY_ID = "z62fqoj1mo";
const GA_ID = "G-FGQXLJR38H";
const STORAGE_KEY = "diurn-cookie-consent";
const STORAGE_DATE_KEY = "diurn-cookie-consent-date";
const CONSENT_MAX_AGE = 182 * 24 * 60 * 60 * 1000;

const IS_PRODUCTION = /(^|\.)diurnstudio\.fr$/.test(location.hostname);

const INTERNE_KEY = "diurn-interne";

function visiteInterne() {
  let interne = false;
  try {
    const moi = new URLSearchParams(location.search).get("moi");
    if (moi === "1") localStorage.setItem(INTERNE_KEY, "1");
    if (moi === "0") localStorage.removeItem(INTERNE_KEY);
    interne = localStorage.getItem(INTERNE_KEY) === "1";
    if (moi === "1" || moi === "0") {
      const url = new URL(location.href);
      url.searchParams.delete("moi");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
      confirmer(
        moi === "1"
          ? "C'est noté : vos visites sur cet appareil ne sont plus comptées dans les statistiques."
          : "Vos visites sur cet appareil sont de nouveau comptées dans les statistiques.",
      );
    }
  } catch (e) {
  }
  return interne;
}

function confirmer(texte) {
  const afficher = () => {
    const el = document.createElement("p");
    el.setAttribute("role", "status");
    el.textContent = texte;
    el.style.cssText =
      "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;max-width:min(92vw,420px);margin:0;padding:12px 16px;border-radius:4px;background:#17193a;color:#fff;font:14px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25)";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 6000);
  };
  if (document.body) afficher();
  else document.addEventListener("DOMContentLoaded", afficher);
}

const MESURE = IS_PRODUCTION && !visiteInterne();

function loadGoogleAnalytics() {
  if (!MESURE || window.__gaLoaded) return;
  window.__gaLoaded = true;

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("config", GA_ID, { anonymize_ip: true });
}

function loadClarity() {
  if (!MESURE || !CLARITY_ID || CLARITY_ID === "A_REMPLACER") return;

  if (!window.__clarityLoaded) {
    window.__clarityLoaded = true;
    window.clarity =
      window.clarity ||
      function () {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.clarity.ms/tag/" + CLARITY_ID;
    document.head.appendChild(s);
  }

  window.clarity("consentv2", {
    ad_Storage: "denied",
    analytics_Storage: "granted",
  });
}

function revokeConsent() {
  if (window.__clarityLoaded && typeof window.clarity === "function") {
    window.clarity("consent", false);
  }
  if (window.__gaLoaded) {
    window["ga-disable-" + GA_ID] = true;
  }
}

function readChoice() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    const date = Number(localStorage.getItem(STORAGE_DATE_KEY));
    if (value !== "granted" && value !== "denied") return null;
    if (!date || Date.now() - date > CONSENT_MAX_AGE) return null;
    return value;
  } catch (e) {
    return null;
  }
}

function saveChoice(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
    localStorage.setItem(STORAGE_DATE_KEY, String(Date.now()));
  } catch (e) {
  }
}

function initConsent() {
  const banner = document.getElementById("cookie-consent");
  if (!banner) return;

  const show = () => banner.classList.add("is-visible");
  const hide = () => banner.classList.remove("is-visible");

  function decide(value) {
    saveChoice(value);
    hide();
    if (value === "granted") {
      loadGoogleAnalytics();
      loadClarity();
    } else {
      revokeConsent();
    }
  }

  const stored = readChoice();
  if (stored === "granted") {
    loadGoogleAnalytics();
    loadClarity();
  } else if (stored === "denied") {
  } else {
    show();
  }

  banner
    .querySelector("[data-consent-accept]")
    ?.addEventListener("click", () => decide("granted"));
  banner
    .querySelector("[data-consent-refuse]")
    ?.addEventListener("click", () => decide("denied"));

  document.querySelectorAll("[data-consent-manage]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      show();
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initConsent);
} else {
  initConsent();
}
