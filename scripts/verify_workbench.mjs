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
  const cssFiles = files.filter((f) => f.endsWith(".css"));
  const jsFiles = files.filter((f) => f.endsWith(".js") && !f.includes(`${path.sep}vendor${path.sep}`));
  const LEGACY_MAROON_RE = /#(7a0e1e|9e1428|630816|4e0611|4a0611|520713|8c1124|d9384f|f06477|fff8f9|fff9fa|f6ecee|f6f2f1|d2bcc1|8a6b70|7a6468|5f4d50|b89ea4|0c0708|1a1113)\b|rgba?\(\s*(?:122\s*,\s*14\s*,\s*30|158\s*,\s*20\s*,\s*40|99\s*,\s*8\s*,\s*22|140\s*,\s*17\s*,\s*36|217\s*,\s*56\s*,\s*79|240\s*,\s*100\s*,\s*119)\b/gi;
  const SECRET_RE = /(sk-[a-zA-Z0-9]{20,}|ghp_[a-zA-Z0-9]{30,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z\-_]{35}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----)/g;
  const res = {
    totalHtml: htmlFiles.length,
    jsSyntaxErrors: [],
    brokenLinks: [],
    blueHexLeaks: [],
    legacyMaroonHexLeaks: [],
    transitionAll: [],
    sanitizeHits: [],
    targetBlankNoRel: [],
    wcagIssues: [],
    secretHits: [],
    subSimsWithProjectSync: 0,
    subSimsTotal: 0
  };

  // Validate shared assets/antigravity-sim.js and assets/strata-engine.js
  let sharedHasProjectSync = false;
  for (const relJs of ["assets/antigravity-sim.js", "assets/strata-engine.js"]) {
    const jsPath = path.join(baseDir, relJs);
    if (fs.existsSync(jsPath)) {
      const js = fs.readFileSync(jsPath, "utf8");
      try { new vm.Script(js); } catch (e) { res.jsSyntaxErrors.push({ rel: relJs, err: e.message }); }
      if (relJs === "assets/antigravity-sim.js") sharedHasProjectSync = js.includes("strata-project");
    }
  }

  for (const fp of [...cssFiles, ...jsFiles]) {
    const rel = path.relative(baseDir, fp).replace(/\\/g, "/");
    if (rel.startsWith("scripts/")) continue;
    const txt = fs.readFileSync(fp, "utf8");
    const maroon = txt.match(LEGACY_MAROON_RE);
    if (maroon) res.legacyMaroonHexLeaks.push({ rel, count: maroon.length, hits: [...new Set(maroon.map(x => x.toLowerCase()))] });
    const sec = txt.match(SECRET_RE);
    if (sec) res.secretHits.push({ rel, count: sec.length });
  }

  for (const fp of htmlFiles) {
    const rel = path.relative(baseDir, fp).replace(/\\/g, "/");
    const html = fs.readFileSync(fp, "utf8");

    for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (!m[2].trim()) continue;
      if (/application\/ld\+json/i.test(m[1])) {
        try { JSON.parse(m[2]); } catch (e) { res.jsSyntaxErrors.push({ rel, err: `JSON-LD: ${e.message}` }); }
      } else {
        try { new vm.Script(m[2]); } catch (e) { res.jsSyntaxErrors.push({ rel, err: e.message }); }
      }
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

    const maroonHtml = html.match(LEGACY_MAROON_RE);
    if (maroonHtml) res.legacyMaroonHexLeaks.push({ rel, count: maroonHtml.length, hits: [...new Set(maroonHtml.map(x => x.toLowerCase()))] });
    const secHtml = html.match(SECRET_RE);
    if (secHtml) res.secretHits.push({ rel, count: secHtml.length });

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

    if (/^(index|studio|module|calculator|simulators|codes|learn|404|privacy)\.html$/i.test(rel)) {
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
  report.legacyMaroonHexLeaks.length ||
  report.transitionAll.length ||
  report.sanitizeHits.length ||
  report.secretHits.length ||
  report.targetBlankNoRel.length ||
  report.wcagIssues.length;
if (failed) process.exit(1);
