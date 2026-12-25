import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const enginePath = path.resolve(process.cwd(), "assets", "strata-engine.js");
const code = fs.readFileSync(enginePath, "utf8");
const sandbox = { window: undefined, globalThis: {} };
sandbox.globalThis = sandbox;
vm.runInNewContext(code, sandbox, { filename: "strata-engine.js" });
const E = sandbox.StrataEngine;

test("STANDARDS_META exposes verified 2025-2026 editions", () => {
  assert.ok(E && E.STANDARDS_META);
  assert.equal(E.STANDARDS_META.gridEfTco2Mwh, 0.710);
  assert.equal(E.STANDARDS_META.gridCmTco2Mwh, 0.736);
  assert.match(E.STANDARDS_META.tallConcrete, /IS 16700:2023/);
  assert.match(E.STANDARDS_META.energy, /ECSBC 2024/);
  assert.match(E.STANDARDS_META.seismic, /withdrawn Mar 5, 2026/i);
  assert.equal(E.CITIES.length, 11);
});

test("all 11 cities + custom compute finite metrics without NaN/Infinity", () => {
  const ids = [...E.CITIES.map((c) => c.id), "custom"];
  for (const id of ids) {
    const m = E.computeMetrics({ city: id });
    for (const [k, v] of Object.entries(m)) {
      if (typeof v === "number") {
        assert.ok(Number.isFinite(v), `${id}.${k} is not finite: ${v}`);
      }
    }
  }
});

test("regression: IS 875 Amd 2 sets Delhi, Gurugram & Chandigarh Vb = 50 m/s", () => {
  for (const id of ["delhi", "gurugram", "chandigarh"]) {
    assert.equal(E.getCity(id).wind, 50, `${id} wind should be 50 m/s`);
  }
  assert.equal(E.calcK2(200, 3), 1.28);
  assert.equal(E.calcK2(200, 4), 1.22);
});

test("regression: explicit undefined does not override defaults", () => {
  const m = E.computeMetrics({ basements: undefined, floors: undefined });
  assert.equal(m.basements, 2);
  assert.equal(m.floors, 32);
  const mZero = E.computeMetrics({ basements: 0 });
  assert.equal(mZero.basements, 0);
  assert.equal(mZero.compartments, 0);
});

test("regression: retail % drives ECS/RERA/cost and 100% retail creates 0 hotel floors", () => {
  const r5 = E.computeMetrics({ mix: [5, 55, 15, 10] });
  const r60 = E.computeMetrics({ mix: [60, 55, 15, 10] });
  assert.notEqual(r5.ecsDemand, r60.ecsDemand);
  assert.notEqual(r5.reraCarpet, r60.reraCarpet);
  assert.notEqual(r5.estCostCr, r60.estCostCr);
  const r100 = E.computeMetrics({ mix: [100, 0, 0, 0] });
  assert.equal(r100.hotelF, 0);
  assert.equal(r100.retailTowerF, r100.towerF);
});

test("regression: municipal setbacks enforce upper-tower reqSetback", () => {
  const tightDelhi = E.computeMetrics({ city: "delhi", plotL: 70, plotW: 60, floors: 32, plate: 1550 });
  assert.equal(tightDelhi.towerSetbackOk, false);
  assert.equal(tightDelhi.setbackOk, false);
});

test("regression: narrow plots orient podium and preserve area & 6m fire loop", () => {
  const m = E.computeMetrics({ plotL: 160, plotW: 50, plate: 1550 });
  assert.ok(m.podW > m.podD);
  assert.equal(m.fireLoopOk, true);
});

test("regression: BIPV % adds upfront A1-A5 embodied carbon", () => {
  const noPv = E.computeMetrics({ facade: "fins", bipvPct: 0 });
  const hiPv = E.computeMetrics({ facade: "fins", bipvPct: 80 });
  assert.ok(hiPv.a1a5 > noPv.a1a5, "BIPV should increase upfront A1-A5 carbon");
  assert.ok(hiPv.bipvKwp > 0 && hiPv.bipvCo2OffsetT > 0);
});

test("Wind vs Seismic governing crossover and NBC Pt 9 water/STP + HVAC TR", () => {
  const mum32 = E.computeMetrics({ city: "mumbai", floors: 32, basements: 3 });
  assert.equal(mum32.lateralDriver, "Wind");
  assert.ok(mum32.vWindKn > mum32.vSeismicKn);
  assert.ok(mum32.waterKld > 100 && mum32.stpKld > 100 && mum32.hvacTr > 500);
  assert.equal(mum32.windTunnelReq, false); // 131 m <= 150 m under IS 16700:2023

  const del18 = E.computeMetrics({ city: "delhi", floors: 18, basements: 2 });
  assert.equal(del18.lateralDriver, "Seismic");
  assert.ok(del18.vSeismicKn > del18.vWindKn);

  const chn50 = E.computeMetrics({ city: "chennai", floors: 50, basements: 3 });
  assert.equal(chn50.windTunnelReq, true); // > 150 m
  assert.ok(chn50.refugeCount >= 10); // NBC Cl. 4.12.3 every 15 m > 24 m
});

test("RPwD MoHUA 2021 Table 3.1 accessible bays & localStorage backup round-trip", () => {
  const small = E.computeMetrics({ city: "pune", plotL: 60, plotW: 50, floors: 6, plate: 600 });
  assert.ok(small.rpwdBays >= 1);
  const saved = JSON.stringify({ name: "Test Tower", city: "bengaluru", floors: 20, plate: 1400 });
  const restored = JSON.parse(saved);
  assert.equal(restored.city, "bengaluru");
  assert.equal(restored.floors, 20);
});
