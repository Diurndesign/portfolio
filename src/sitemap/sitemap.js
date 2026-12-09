
import { readFileSync, writeFileSync, existsSync } from "fs";
import { resolve, relative } from "path";
import { createHash } from "crypto";
import { execFileSync } from "child_process";

const STORE = "src/data/sitemap-lastmod.json";

const GENERATED_SOURCES = {
  "realisations/": ["src/data/caseStudies.js", "src/case-study/render.js"],
  "blog/": ["content/blog", "src/blog/generate.js"],
};

export function sitemap({ root, fingerprints = {} }) {
  let pages = [];

  return {
    name: "sitemap",
    apply: "build",
    configResolved(config) {
      const input = config.build.rollupOptions.input || {};
      pages = Object.values(input).map((file) => resolve(root, file));
    },
    generateBundle() {
      const storePath = resolve(root, STORE);
      const store = existsSync(storePath)
        ? JSON.parse(readFileSync(storePath, "utf8"))
        : {};
      const next = {};
      const urls = [];

      for (const file of pages) {
        const html = readFileSync(file, "utf8");
        if (/<meta\s+name=["']robots["'][^>]*noindex/i.test(html)) continue;
        const canonical = html.match(
          /<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i
        );
        if (!canonical) {
          this.warn(`sitemap : pas de canonical dans ${relative(root, file)}, page ignorée`);
          continue;
        }
        const loc = canonical[1];
        if (next[loc]) {
          this.warn(`sitemap : canonical en double (${loc}) dans ${relative(root, file)}`);
          continue;
        }

        const hash = createHash("sha256")
          .update(fingerprints[file] ?? html)
          .digest("hex")
          .slice(0, 16);
        const known = store[loc];
        const lastmod =
          known && known.hash === hash ? known.lastmod : changedOn(root, file);
        next[loc] = { lastmod, hash };
        urls.push({ loc, lastmod });
      }

      const xml =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        urls
          .map(
            (u) =>
              `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`
          )
          .join("\n") +
        "\n</urlset>\n";

      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: xml });

      const json = JSON.stringify(sortKeys(next), null, 2) + "\n";
      const before = existsSync(storePath) ? readFileSync(storePath, "utf8") : "";
      if (json !== before) {
        try {
          writeFileSync(storePath, json);
        } catch {
        }
      }
    },
  };
}

function changedOn(root, file) {
  const rel = relative(root, file);
  const prefix = Object.keys(GENERATED_SOURCES).find((p) => rel.startsWith(p));
  const sources = prefix ? GENERATED_SOURCES[prefix] : [rel];
  try {
    const dirty = git(root, ["status", "--porcelain", "--", ...sources]);
    if (!dirty) {
      const [sha, date] = git(root, ["log", "-1", "--format=%H %cs", "--", ...sources]).split(" ");
      if (sha && !shallowBoundaries(root).has(sha)) return date;
    }
  } catch {
  }
  return today();
}

let boundaries;
function shallowBoundaries(root) {
  if (!boundaries) {
    const file = resolve(root, git(root, ["rev-parse", "--git-dir"]), "shallow");
    boundaries = new Set(
      existsSync(file) ? readFileSync(file, "utf8").split("\n").filter(Boolean) : []
    );
  }
  return boundaries;
}

function git(root, args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
}

function today() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
}

function sortKeys(obj) {
  return Object.fromEntries(Object.keys(obj).sort().map((k) => [k, obj[k]]));
}
