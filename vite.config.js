import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { fileURLToPath } from "url";
import { readFileSync } from "fs";
import { generateCaseStudies } from "./src/case-study/generate.js";
import { generateBlog } from "./src/blog/generate.js";
import { sitemap } from "./src/sitemap/sitemap.js";
import { breadcrumbs } from "./src/structure/structure.js";

const root = fileURLToPath(new URL(".", import.meta.url));

const { input: caseStudyInput, fingerprints: caseFingerprints } = generateCaseStudies(root);

const { input: blogInput, fingerprints: blogFingerprints } = generateBlog(root);
const fingerprints = { ...caseFingerprints, ...blogFingerprints };

function htmlPartials() {
  const includeRe = /[ \t]*<!--\s*#include\s+(\S+?)\s*-->/g;
  const render = (html) =>
    html.replace(includeRe, (_m, file) =>
      readFileSync(resolve(root, file), "utf8").trimEnd()
    );
  return {
    name: "html-partials",
    transformIndexHtml: { order: "pre", handler: render },
    handleHotUpdate(ctx) {
      if (ctx.file.includes("/partials/")) {
        ctx.server.ws.send({ type: "full-reload" });
      }
    },
  };
}

function optimizeHtml() {
  const inlined = new Set();
  const preloadFontsFor = (html) =>
    html.includes('class="article-hero"') ? ["HelloParisSerifMedium"] : ["HelloParisSerifLight"];

  return {
    name: "optimize-html",
    enforce: "post",
    apply: "build",
    transformIndexHtml(html, ctx) {
      if (!ctx || !ctx.bundle) return html;
      let out = html.replace(/<!--(?!\s*#)[\s\S]*?-->/g, (m, i, all) => {
        const before = all.lastIndexOf("<script", i);
        return before > all.lastIndexOf("</script>", i) ? m : "";
      });

      const cssFiles = Object.keys(ctx.bundle).filter((f) => f.endsWith(".css"));
      for (const file of cssFiles) {
        const asset = ctx.bundle[file];
        const css = typeof asset.source === "string" ? asset.source : "";
        if (!css) continue;

        const base = file.split("/").pop().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const linkRe = new RegExp(
          '<link[^>]*rel="stylesheet"[^>]*href="[^"]*' + base + '"[^>]*>',
          "g"
        );
        if (linkRe.test(out)) {
          out = out.replace(linkRe, `<style>${css}</style>`);
          inlined.add(file);
        }
      }

      const tags = [];
      for (const name of preloadFontsFor(out)) {
        const file = Object.keys(ctx.bundle).find(
          (f) => f.includes(name) && f.endsWith(".woff2")
        );
        if (file) {
          tags.push(
            `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${file}">`
          );
        }
      }
      if (tags.length) {
        out = out.replace(/<head(\s[^>]*)?>/i, (m) => m + tags.join(""));
      }

      if (out.includes('id="cookie-consent"')) {
        const reveal =
          '<script>(function(){try{var c=localStorage.getItem("diurn-cookie-consent");' +
          'var d=Number(localStorage.getItem("diurn-cookie-consent-date"));' +
          'if((c!=="granted"&&c!=="denied")||!d||Date.now()-d>15724800000){var b=document.getElementById("cookie-consent");' +
          "if(b)b.classList.add(\"is-visible\");}}catch(e){}})()</script>";
        out = out.replace(/<\/body>/i, reveal + "</body>");
      }

      return out;
    },
    generateBundle(_options, bundle) {
      for (const file of inlined) {
        delete bundle[file];
      }
    },
  };
}

export default defineConfig(() => ({
  base: "/",
  plugins: [react(), htmlPartials(), breadcrumbs(), optimizeHtml(), sitemap({ root, fingerprints })],
  css: {
    preprocessorOptions: {
      scss: {
        api: "modern-compiler",
      },
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        services: resolve(root, "services.html"),
        studio: resolve(root, "studio.html"),
        mentionsLegales: resolve(root, "mentions-legales.html"),
        faq: resolve(root, "faq.html"),
        notFound: resolve(root, "404.html"),
        ...caseStudyInput,
        ...blogInput,
      },
    },
  },
}));
