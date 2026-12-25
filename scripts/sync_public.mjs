import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(process.cwd());
const pubDir = path.join(rootDir, "india-highrise-open-workbench");

if (!fs.existsSync(pubDir)) {
  console.error("Public mirror directory not found:", pubDir);
  process.exit(1);
}

const directFiles = [
  "studio.html",
  "calculator.html",
  "codes.html",
  "simulators.html",
  "404.html",
  "privacy.html",
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "manifest.json",
  "sw.js",
  "assets/antigravity-sim.css",
  "assets/antigravity-sim.js",
  "assets/strata-engine.js",
  "assets/three-hero.js",
  "assets/favicon.svg",
  "assets/og-card.png",
  "assets/vendor/three.module.js",
  "scripts/verify_workbench.mjs",
  "scripts/test_strata_engine.mjs",
  "scripts/e2e_headless_check.mjs",
  "scripts/sync_public.mjs"
];

function copyWithRetry(src, dst, retries = 4) {
  for (let i = 0; i <= retries; i++) {
    try {
      fs.copyFileSync(src, dst);
      return;
    } catch (err) {
      if (i === retries) throw err;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 80 * (i + 1));
    }
  }
}

let copied = 0;
for (const rel of directFiles) {
  const src = path.join(pubDir, rel);
  const dst = path.join(rootDir, rel);
  if (!fs.existsSync(src)) continue;
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  copyWithRetry(src, dst);
  copied++;
}

// Sync index.html, module.html, and learn.html while preserving private doc links in root
for (const rel of ["index.html", "module.html", "learn.html"]) {
  const src = path.join(pubDir, rel);
  const dst = path.join(rootDir, rel);
  if (!fs.existsSync(src)) continue;
  let txt = fs.readFileSync(src, "utf8").replaceAll("HOW_IT_WORKS.md", "APP_ARCHITECTURE_AND_GUIDE.md");
  if (rel === "learn.html") {
    txt = txt.replaceAll("REFERENCE_PARAMETERS.md", "DESIGN_PARAMETERS.md");
  }
  fs.writeFileSync(dst, txt, "utf8");
  copied++;
}

console.log(`Synced ${copied} shared files from india-highrise-open-workbench/ to root (8 private sub-simulator HTML diffs preserved).`);
