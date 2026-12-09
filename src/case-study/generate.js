
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
  rmSync,
  readdirSync,
  unlinkSync,
} from "fs";
import { resolve } from "path";
import { caseStudies } from "../data/caseStudies.js";
import { renderCaseStudy } from "./render.js";

export function generateCaseStudies(root) {
  const dir = resolve(root, "realisations");
  mkdirSync(dir, { recursive: true });

  const wanted = new Set(caseStudies.map((e) => `${e.slug}.html`));
  wanted.add("index.html");

  for (const file of readdirSync(dir)) {
    if (file.endsWith(".html") && !wanted.has(file)) {
      rmSync(resolve(dir, file));
    }
  }

  const input = {};
  const template = readFileSync(resolve(root, "src/case-study/render.js"), "utf8");
  const fingerprints = {};
  for (const entry of caseStudies) {
    const html = renderCaseStudy(entry, caseStudies);
    const target = resolve(dir, `${entry.slug}.html`);
    writeIfChanged(target, html);
    fingerprints[target] = JSON.stringify(entry) + template;
    input[`caseStudy_${entry.slug.replace(/[^a-z0-9]/gi, "_")}`] = target;
  }

  const indexFile = resolve(dir, "index.html");
  if (existsSync(indexFile)) unlinkSync(indexFile);

  return { input, fingerprints };
}

function writeIfChanged(file, content) {
  if (existsSync(file) && readFileSync(file, "utf8") === content) return;
  writeFileSync(file, content);
}
