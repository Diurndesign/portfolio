
export function track(name, params = {}) {
  if (typeof window.gtag === "function") window.gtag("event", name, params);
  if (typeof window.clarity === "function") {
    window.clarity("event", name);
    if (params.form_name) window.clarity("set", "formulaire", params.form_name);
  }
}
