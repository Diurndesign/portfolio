
import {
  siBootstrap,
  siCss,
  siHtml5,
  siJavascript,
  siJquery,
  siJsonwebtokens,
  siLighthouse,
  siReact,
  siSass,
  siSupabase,
  siVercel,
  siVite,
} from "simple-icons";

const icons = {
  html: { label: "HTML5", icon: siHtml5 },
  css: { label: "CSS3", icon: siCss },
  javascript: { label: "JavaScript", icon: siJavascript },
  jquery: { label: "jQuery", icon: siJquery },
  bootstrap: { label: "Bootstrap", icon: siBootstrap },
  lighthouse: { label: "Lighthouse", icon: siLighthouse },
  react: { label: "React", icon: siReact },
  sass: { label: "Sass", icon: siSass },
  vite: { label: "Vite", icon: siVite },
  jwt: { label: "JWT", icon: siJsonwebtokens },
  supabase: { label: "Supabase", icon: siSupabase },
  vercel: { label: "Vercel", icon: siVercel },
};

export function renderTech(key) {
  const t = icons[key];
  if (!t) return "";
  return `<li class="project__tech">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${t.icon.path}" /></svg>
    ${t.label}
  </li>`;
}
