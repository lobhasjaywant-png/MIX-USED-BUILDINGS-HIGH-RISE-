import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { spawn } from "node:child_process";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg"
};

function findBrowser() {
  const candidates = [
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe"
  ];
  return candidates.find(p => fs.existsSync(p)) || null;
}

function startStaticServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanPath = decodeURIComponent((req.url || "/").split("?")[0]);
      const target = path.resolve(rootDir, cleanPath === "/" ? "index.html" : cleanPath.replace(/^\/+/, ""));
      if (!target.startsWith(path.resolve(rootDir)) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
        res.writeHead(404); res.end("Not Found"); return;
      }
      const ext = path.extname(target).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(target).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      resolve({ server, port: server.address().port });
    });
  });
}

async function waitForWsUrl(port, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await r.json();
      const page = list.find(t => t.type === "page" && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch (_) {}
    await new Promise(r => setTimeout(r, 150));
  }
  throw new Error("Timed out waiting for headless browser CDP endpoint");
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.exceptions = [];
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener("open", res, { once: true });
      this.ws.addEventListener("error", rej, { once: true });
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method === "Runtime.exceptionThrown") {
        const d = msg.params && msg.params.exceptionDetails;
        this.exceptions.push(d ? (d.exception && d.exception.description ? d.exception.description : d.text) : "Unknown exception");
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async evalExpr(expression) {
    const r = await this.send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
    return r.result ? r.result.value : undefined;
  }
  close() { try { this.ws.close(); } catch (_) {} }
}

async function run() {
  const targetDir = path.resolve(process.argv[2] || ".");
  const browserBin = findBrowser();
  if (!browserBin) {
    console.error("No Edge/Chrome binary found for headless E2E check.");
    process.exit(1);
  }
  const cdpPort = 9333 + Math.floor(Math.random() * 400);
  const { server, port } = await startStaticServer(targetDir);
  const userDataDir = fs.mkdtempSync(path.join(process.env.TEMP || "/tmp", "strata-cdp-"));
  const proc = spawn(browserBin, [
    "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
    `--remote-debugging-port=${cdpPort}`, `--user-data-dir=${userDataDir}`, "about:blank"
  ], { stdio: "ignore" });

  let cdp = null;
  const results = { pagesChecked: 0, pageErrors: [], studioChecks: {}, hydrationChecks: {}, wcagChecks: {} };
  try {
    const wsUrl = await waitForWsUrl(cdpPort);
    cdp = new CDP(wsUrl);
    await cdp.ready;
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");

    const visit = async (relUrl, waitMs = 600) => {
      cdp.exceptions = [];
      await cdp.send("Page.navigate", { url: `http://127.0.0.1:${port}/${relUrl}` });
      await new Promise(r => setTimeout(r, waitMs));
      results.pagesChecked++;
      if (cdp.exceptions.length) results.pageErrors.push({ page: relUrl, errors: [...cdp.exceptions] });
    };

    // 1. Studio check: modify project, run Harness2, test all exporters
    await visit("studio.html", 900);
    const studioRes = await cdp.evalExpr(`(() => {
      const city = document.getElementById("inCity");
      city.value = "bengaluru";
      city.dispatchEvent(new Event("change", { bubbles: true }));
      const fl = document.getElementById("inFloors");
      fl.value = "22";
      fl.dispatchEvent(new Event("input", { bubbles: true }));
      document.getElementById("btnH2Run").click();
      const h2Count = document.querySelectorAll("#h2Results .h2-opt-item").length;
      const rtCount = document.querySelectorAll("#redTeamGrid .rt-item").length;
      const api = window.__strataExportApi;
      const objLen = api.buildObjText().length;
      const glbLen = api.buildGlbBinary().byteLength;
      const dxf = api.buildPlanDxfText();
      const svg = api.buildPlanSvgText();
      const secSvg = api.buildSectionSvgText();
      const ifc = api.buildIfc4Text();
      const csv = api.buildBoqCsvText();
      const isoId = api.buildIso19650Id();
      const saved = JSON.parse(localStorage.getItem("strata-project") || "null");

      // Test 2D Plan / Section / 3D toggle
      document.querySelector('[data-stage-mode="plan"]').click();
      const planRendered = document.getElementById("stage2dView").style.display !== "none" && document.getElementById("stage2dView").innerHTML.includes("<svg");
      document.querySelector('[data-stage-mode="section"]').click();
      const secRendered = document.getElementById("stage2dView").innerHTML.includes("Live Vertical Section");
      document.querySelector('[data-stage-mode="3d"]').click();
      const backTo3d = document.getElementById("stage2dView").style.display === "none";

      // Test Option A vs B comparison
      document.getElementById("btnPinOptionA").click();
      fl.value = "26";
      fl.dispatchEvent(new Event("input", { bubbles: true }));
      const compareOk = document.getElementById("comparePanel").classList.contains("visible") && document.querySelectorAll("#compareTable tbody tr").length === 6;
      document.getElementById("btnRestoreOptionA").click();
      document.getElementById("btnClearOptionA").click();

      const ifcRoundTrip = ifc.startsWith("ISO-10303-21;") && ifc.includes("IFCBUILDINGSTOREY") && ifc.includes("Pset_StrataFeasibility");
      const csvOk = csv.includes("RERA Carpet") && csv.includes("INR Cr") && csv.trim().split("\\n").length >= 20;
      const secOk = secSvg.includes("<svg") && secSvg.includes("Live Vertical Section");

      const hasMain = !!document.querySelector("main#mainContent");
      const hasAriaLive = !!document.querySelector('#verdictStrip[aria-live="polite"]');
      const tabsWithAria = document.querySelectorAll('#studioTabBar [role="tab"][aria-selected]').length;
      return { h2Count, rtCount, objLen, glbLen, dxfLen: dxf.length, dxfSample: dxf, svgOk: svg.includes("<svg") && svg.includes("NOT FOR CONSTRUCTION"), secOk, ifcRoundTrip, csvOk, planRendered, secRendered, backTo3d, compareOk, isoId, savedCity: saved && saved.city, hasMain, hasAriaLive, tabsWithAria };
    })()`);
    results.studioChecks = {
      h2Count: studioRes.h2Count,
      rtCount: studioRes.rtCount,
      objLen: studioRes.objLen,
      glbLen: studioRes.glbLen,
      dxfLen: studioRes.dxfLen,
      svgOk: studioRes.svgOk,
      secOk: studioRes.secOk,
      ifcRoundTrip: studioRes.ifcRoundTrip,
      csvOk: studioRes.csvOk,
      planRendered: studioRes.planRendered,
      secRendered: studioRes.secRendered,
      backTo3d: studioRes.backTo3d,
      compareOk: studioRes.compareOk,
      isoId: studioRes.isoId,
      savedCity: studioRes.savedCity
    };
    results.wcagChecks.studio = { hasMain: studioRes.hasMain, hasAriaLive: studioRes.hasAriaLive, tabsWithAria: studioRes.tabsWithAria };
    if (process.argv.includes("--write-dxf")) {
      const idx = process.argv.indexOf("--write-dxf");
      fs.writeFileSync(process.argv[idx + 1], studioRes.dxfSample, "utf8");
    }

    // 2. Calculator hydration check
    await visit("calculator.html", 700);
    results.hydrationChecks.calculator = await cdp.evalExpr(`({
      floors: document.getElementById("sFloors").value,
      verdictLive: !!document.querySelector('#verdictBanner[aria-live="polite"]'),
      citiesCount: document.querySelectorAll("#cityGrid .city-pill").length
    })`);

    // 3. Module check (Ch 5 static water pressure personal insight)
    await visit("module.html?c=5&s=0", 700);
    results.hydrationChecks.module = await cdp.evalExpr(`({
      barVisible: getComputedStyle(document.getElementById("activeProjectBar")).display !== "none",
      barText: document.getElementById("activeProjectBar").textContent.slice(0, 80),
      yourTowerVisible: getComputedStyle(document.getElementById("stepYourTower")).display !== "none",
      yourTowerHasBar: document.getElementById("stepYourTower").textContent.includes("bar"),
      svgHasMarker: document.getElementById("stepVisual").innerHTML.includes("agArr")
    })`);

    // 4. Sub-simulator hydration check (Track 06)
    await visit("06_Building_Codes_Compliance/03_4City_Compliance_Feasibility_Visualizer.html", 700);
    results.hydrationChecks.track06 = await cdp.evalExpr(`({
      stripPresent: !!document.querySelector(".ag-project-strip"),
      towerFloors: document.getElementById("inTowerFloors") ? document.getElementById("inTowerFloors").value : null
    })`);

    // 5. Remaining main pages & representative sub-simulators
    for (const p of [
      "index.html", "simulators.html", "codes.html", "learn.html",
      "01_Typology_Core/02_Stacking_Core_Basement_Interactive_Visualizer.html",
      "02_Structures_Tectonics/structural_tectonics_excavation_visualizer.html",
      "03_MEP_Fire_Safety/04_MEP_FIRE_VT_INTERACTIVE_SIMULATOR.html",
      "04_Facade_Envelope/03_Solar_Shading_SHGC_VLT_Simulator.html",
      "05_Sustainability_Carbon/03_Whole_Life_Carbon_and_BIPV_Dashboard.html",
      "07_Precedents_Case_Studies/precedent_tectonic_explorer.html"
    ]) {
      await visit(p, 550);
    }

    console.log(JSON.stringify(results, null, 2));
    const ok =
      results.pageErrors.length === 0 &&
      results.studioChecks.h2Count === 3 &&
      results.studioChecks.rtCount === 6 &&
      results.studioChecks.objLen > 200 &&
      results.studioChecks.glbLen > 200 &&
      results.studioChecks.dxfLen > 200 &&
      results.studioChecks.svgOk &&
      results.studioChecks.secOk &&
      results.studioChecks.ifcRoundTrip &&
      results.studioChecks.csvOk &&
      results.studioChecks.planRendered &&
      results.studioChecks.secRendered &&
      results.studioChecks.backTo3d &&
      results.studioChecks.compareOk &&
      results.studioChecks.savedCity === "bengaluru" &&
      results.hydrationChecks.calculator.floors === "22" &&
      results.hydrationChecks.calculator.citiesCount === 11 &&
      results.hydrationChecks.module.barVisible &&
      results.hydrationChecks.module.yourTowerVisible &&
      results.hydrationChecks.module.yourTowerHasBar &&
      results.hydrationChecks.track06.stripPresent;
    if (!ok) process.exit(1);
  } finally {
    if (cdp) cdp.close();
    try { proc.kill(); } catch (_) {}
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch (_) {}
  }
}

run().catch(e => { console.error(e); process.exit(1); });
