import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "node_modules" || e.name === "graphify-out") continue;
    const fp = path.join(dir, e.name);
    if (e.isDirectory()) walk(fp, out);
    else if (/\.(html|js|css)$/i.test(e.name)) out.push(fp);
  }
  return out;
}

export function probeDirectory(baseDir, { isPublic = false } = {}) {
  const files = walk(baseDir);
  const htmlFiles = files.filter((f) => f.endsWith(".html"));
  const res = {
    totalHtml: htmlFiles.length,
    jsSyntaxErrors: [],
    brokenLinks: [],
    blueHexLeaks: [],
    transitionAll: [],
    sanitizeHits: [],
    targetBlankNoRel: [],
    wcagIssues: [],
    subSimsWithProjectSync: 0,
    subSimsTotal: 0
  };

  // Validate shared antigravity-sim.js
  const simJsPath = path.join(baseDir, "assets", "antigravity-sim.js");
  let sharedHasProjectSync = false;
  if (fs.existsSync(simJsPath)) {
    const js = fs.readFileSync(simJsPath, "utf8");
    try { new vm.Script(js); } catch (e) { res.jsSyntaxErrors.push({ rel: "assets/antigravity-sim.js", err: e.message }); }
    sharedHasProjectSync = js.includes("strata-project");
  }

  for (const fp of htmlFiles) {
    const rel = path.relative(baseDir, fp).replace(/\\/g, "/");
    const html = fs.readFileSync(fp, "utf8");

    for (const m of html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
      if (!m[1].trim()) continue;
      try { new vm.Script(m[1]); } catch (e) { res.jsSyntaxErrors.push({ rel, err: e.message }); }
    }

    const dir = path.dirname(fp);
    for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const raw = m[1];
      if (/^(https?:|mailto:|tel:|#|data:|javascript:|\$\{)/i.test(raw)) continue;
      const clean = raw.split("?")[0].split("#")[0];
      if (clean && !fs.existsSync(path.resolve(dir, clean))) res.brokenLinks.push({ rel, raw });
    }

    const styleBlocks = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join("\n");
    const blues = styleBlocks.match(/#(0052cc|0071e3|2563eb|3b82f6|1d4ed8|0284c7|0ea5e9|38bdf8|60a5fa)/gi);
    if (blues) res.blueHexLeaks.push({ rel, count: blues.length });

    const transAll = styleBlocks.match(/transition:\s*all\b/gi);
    if (transAll) res.transitionAll.push({ rel, count: transAll.length });

    if (isPublic) {
      const noUrls = html.replace(/https:\/\/github\.com\/[^\s"']+/g, "");
      const san = noUrls.match(/\b(semester|6th|jury|thesis|academic)\b|DESIGN_PARAMETERS\.md/gi);
      if (san) res.sanitizeHits.push({ rel, hits: [...new Set(san)] });
    }

    for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
      if (!/rel="[^"]*noopener/i.test(m[0])) res.targetBlankNoRel.push(rel);
    }

    if (/^(index|studio|module|calculator|simulators|codes|learn)\.html$/i.test(rel)) {
      if (!/<html[^>]*\blang="en"/i.test(html)) res.wcagIssues.push({ rel, issue: "missing lang=en" });
      if (!/<main\b/i.test(html)) res.wcagIssues.push({ rel, issue: "missing <main> landmark" });
      if ((rel === "studio.html" || rel === "calculator.html") && !/aria-live="polite"/i.test(html)) {
        res.wcagIssues.push({ rel, issue: "missing aria-live=polite on verdict" });
      }
    }

    if (/^\d{2}_/.test(rel)) {
      res.subSimsTotal++;
      if (html.includes("strata-project") || (sharedHasProjectSync && html.includes("antigravity-sim.js"))) {
        res.subSimsWithProjectSync++;
      }
    }
  }
  return res;
}

const target = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
const isPublic = process.argv.includes("--public");
const report = probeDirectory(target, { isPublic });
console.log(JSON.stringify(report, null, 2));

const failed =
  report.jsSyntaxErrors.length ||
  report.brokenLinks.length ||
  report.blueHexLeaks.length ||
  report.transitionAll.length ||
  report.sanitizeHits.length ||
  report.targetBlankNoRel.length ||
  report.wcagIssues.length;
if (failed) process.exit(1);
