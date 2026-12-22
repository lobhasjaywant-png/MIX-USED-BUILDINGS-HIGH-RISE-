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
  "learn.html",
  "manifest.json",
  "sw.js",
  "assets/antigravity-sim.css",
  "assets/antigravity-sim.js",
  "assets/three-hero.js",
  "assets/og-card.png",
  "assets/vendor/three.module.js",
  "scripts/verify_workbench.mjs",
  "scripts/e2e_headless_check.mjs",
  "scripts/sync_public.mjs"
];

let copied = 0;
for (const rel of directFiles) {
  const src = path.join(pubDir, rel);
  const dst = path.join(rootDir, rel);
  if (!fs.existsSync(src)) continue;
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  copied++;
}

// Sync index.html and module.html while preserving private doc links in root
for (const rel of ["index.html", "module.html"]) {
  const src = path.join(pubDir, rel);
  const dst = path.join(rootDir, rel);
  if (!fs.existsSync(src)) continue;
  const txt = fs.readFileSync(src, "utf8").replaceAll("HOW_IT_WORKS.md", "APP_ARCHITECTURE_AND_GUIDE.md");
  fs.writeFileSync(dst, txt, "utf8");
  copied++;
}

console.log(`Synced ${copied} shared files from india-highrise-open-workbench/ to root (8 private sub-simulator HTML diffs preserved).`);
