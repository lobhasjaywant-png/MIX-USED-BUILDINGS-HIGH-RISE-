/* Strata India — Unified Architectural & Indian Building Code Engineering Engine
 * Single source of truth shared by studio.html, calculator.html, index.html, and module.html.
 * Standards: NBC 2016 (SP 7:2016 Pt 4 Cl. 4.12.3 & Pt 9), IS 875 (Pt 3):2015 + Amd 2 (Jun 2020),
 * IS 1893 (Pt 1):2016 (IS 1893:2025 withdrawn Mar 5, 2026), IS 16700:2023 (1st Rev),
 * BEE ECSBC 2024 / ECBC 2017 (§4.3.3 Tables 4-12/4-13), RPwD Act 2016 / MoHUA 2021 (Table 3.1),
 * EIA 2006 (SC Vanashakti Aug 2025), EN 15978 / RICS WLCA 2nd Ed (2023), IS 18189:2023 (LC3),
 * CEA CO2 Baseline v21.0 (Nov 2025), MoS Green Steel Taxonomy (Dec 2024).
 */
(function (globalScope) {
  const STANDARDS_META = {
    version: "2026.1",
    tallConcrete: "IS 16700:2023 (1st Rev)",
    seismic: "IS 1893 (Pt 1):2016 (2025 rev withdrawn Mar 5, 2026)",
    wind: "IS 875 (Pt 3):2015 + Amd 2 (Jun 2020)",
    lifeSafety: "NBC 2016 (SP 7:2016) Part 4 Cl. 4.12.3 & Part 9",
    energy: "BEE ECSBC 2024 / ECBC 2017 Tables 4-12 & 4-13",
    gridCarbon: "CEA CO₂ Baseline Database v21.0 (Nov 2025, FY 2024–25)",
    gridEfTco2Mwh: 0.710,
    gridCmTco2Mwh: 0.736,
    wlca: "EN 15978 / RICS WLCA 2nd Ed (2023) & LETI 2030",
    lc3: "IS 18189:2023 (LC³-50)",
    greenSteel: "MoS Green Steel Taxonomy (Dec 2024, <2.2 tCO₂e/tfs; 5-Star <1.6)",
    accessibility: "RPwD Act 2016 / MoHUA Harmonised Guidelines 2021 Table 3.1",
    eia: "MoEFCC EIA 2006 & SC Vanashakti (Aug 2025)",
    costBasis: "2025–26 Grade-A Warm-Shell + Facade/MEP (excl. land & fit-out)"
  };

  const STRATA_CITIES = [
    {
      id: "mumbai", name: "Mumbai", dcr: "DCPR 2034 (MCGM)", farMax: 6.00, maxCov: 0.45,
      farNote: "Reg 33(19) Comm. 5.0 + 20% Fungible (≥27 m rd)",
      climate: "Warm-Humid", lat: 19.08, seismic: "Zone III", z: 0.16, soilType: 2, wind: 44, k4: 1.00,
      setback: 12.0, geotech: "High GWT (-1.5 m), marine clay / Deccan basalt",
      retaining: "800 mm RC D-Wall + Tension Piles",
      trigger: "HRC >70 m / Peer >120 m · Refuge every 7th flr · CRZ",
      shgcMax: 0.25, epiTarget: 92, cost: 72000, baseCost: 48000, bipvYield: 630
    },
    {
      id: "delhi", name: "Delhi NCR", dcr: "MPD 2021 (Draft 2041) · UBBL 2016", farMax: 4.50, maxCov: 0.40,
      farNote: "Commercial 4.0 · TOD mixed-use up to 4.50",
      climate: "Composite", lat: 28.61, seismic: "Zone IV", z: 0.24, soilType: 2, wind: 50, k4: 1.00,
      setback: 15.0, geotech: "Yamuna alluvium / Delhi quartzite",
      retaining: "Secant Pile / D-Wall + Tiebacks",
      trigger: "Seismic Zone IV (IS 13920) · 50 m/s Wind · DUAC / AAI NOCAS",
      shgcMax: 0.25, epiTarget: 95, cost: 64000, baseCost: 44000, bipvYield: 680
    },
    {
      id: "ahmedabad", name: "Ahmedabad / GIFT", dcr: "CGDCR 2017 / GIFT", farMax: 5.40, maxCov: 0.45,
      farNote: "CBD 5.40 (≥36 m rd) · TOZ 4.00 · General 2.70",
      climate: "Hot-Dry", lat: 23.02, seismic: "Zone III", z: 0.16, soilType: 2, wind: 39, k4: 1.00,
      setback: 12.0, geotech: "Sabarmati sandy-silty alluvium",
      retaining: "750 mm Secant / 600 mm D-Wall",
      trigger: "STC ≥70 m · District Cooling (GIFT)",
      shgcMax: 0.25, epiTarget: 97, cost: 54000, baseCost: 44000, bipvYield: 740
    },
    {
      id: "hyderabad", name: "Hyderabad", dcr: "G.O.Ms.No. 168 (GHMC)", farMax: null, maxCov: 0.45,
      farNote: "Unlimited FAR (capped by Table IV setbacks)",
      climate: "Composite", lat: 17.39, seismic: "Zone II", z: 0.10, soilType: 1, wind: 44, k4: 1.00,
      setback: 16.0, geotech: "Deccan granite / hard rock",
      retaining: "Contiguous Piles + Rock Anchors",
      trigger: "Table IV Setbacks (16 m + 0.5 m/5 m >55 m)",
      shgcMax: 0.25, epiTarget: 90, cost: 58000, baseCost: 38000, bipvYield: 680
    },
    {
      id: "bengaluru", name: "Bengaluru", dcr: "RMP 2015 (BBMP)", farMax: 3.25, maxCov: 0.45,
      farNote: "Road-width cap 3.25 (>30 m rd) + TDR",
      climate: "Temperate", lat: 12.97, seismic: "Zone II", z: 0.10, soilType: 1, wind: 33, k4: 1.00,
      setback: 14.0, geotech: "Red lateritic soil / peninsular gneiss",
      retaining: "Secant/Contiguous Piles + Relief Drain",
      trigger: "AAI Funnel · 30 m Lake Buffer (KTCDA 2025/NGT) · <15°N SHGC",
      shgcMax: 0.25, epiTarget: 76, cost: 58000, baseCost: 38000, bipvYield: 640
    },
    {
      id: "pune", name: "Pune", dcr: "UDCPR 2020 (PMC)", farMax: 4.00, maxCov: 0.45,
      farNote: "TOD commercial ceiling 3.0–4.0 (+ancillary)",
      climate: "Warm-Humid", lat: 18.52, seismic: "Zone III", z: 0.16, soilType: 1, wind: 39, k4: 1.00,
      setback: 12.0, geotech: "Weathered to hard Deccan basalt",
      retaining: "Rock-Anchored Cut / Contiguous Piles",
      trigger: "ECSBC Warm-Humid · Lohegaon AAI Funnel",
      shgcMax: 0.25, epiTarget: 84, cost: 58000, baseCost: 38000, bipvYield: 650
    },
    {
      id: "chennai", name: "Chennai", dcr: "TNCDBR 2019 (CMDA)", farMax: 4.875, maxCov: 0.50,
      farNote: "Base 3.25 (≥18 m rd) + 50% Rule 49 Premium",
      climate: "Warm-Humid", lat: 13.08, seismic: "Zone III", z: 0.16, soilType: 2, wind: 50, k4: 1.00,
      setback: 14.0, geotech: "Coastal marine clay & high GWT",
      retaining: "800 mm D-Wall + Uplift Piles",
      trigger: "50 m/s Cyclone · <15°N North SHGC · CRZ",
      shgcMax: 0.25, epiTarget: 94, cost: 58000, baseCost: 48000, bipvYield: 630
    },
    {
      id: "kolkata", name: "Kolkata", dcr: "KMC / NKDA Rules", farMax: 3.50, maxCov: 0.45,
      farNote: "KMC 2.75–3.00 · NKDA New Town up to 3.5–4.0",
      climate: "Warm-Humid", lat: 22.57, seismic: "Zone III", z: 0.16, soilType: 2, wind: 50, k4: 1.00,
      setback: 15.0, geotech: "Soft Gangetic alluvial clay",
      retaining: "Deep D-Wall + Friction Piles",
      trigger: "50 m/s Cyclone · Deep Clay Settlement",
      shgcMax: 0.25, epiTarget: 93, cost: 54000, baseCost: 48000, bipvYield: 620
    },
    {
      id: "gurugram", name: "Gurugram", dcr: "HBC 2017 · GMDA TOD", farMax: 3.50, maxCov: 0.40,
      farNote: "Base 1.75 · TOD Commercial up to 3.50",
      climate: "Composite", lat: 28.46, seismic: "Zone IV", z: 0.24, soilType: 2, wind: 50, k4: 1.00,
      setback: 15.0, geotech: "Aravalli quartzite / sandy silt",
      retaining: "Secant Pile Wall + Tiebacks",
      trigger: "Seismic Zone IV · 50 m/s Wind · GMDA / AAI Funnel",
      shgcMax: 0.25, epiTarget: 94, cost: 64000, baseCost: 44000, bipvYield: 680
    },
    {
      id: "chandigarh", name: "Chandigarh / Mohali", dcr: "CBR 2017 · GMADA", farMax: 3.50, maxCov: 0.40,
      farNote: "UT Heritage ≤2.0 · Mohali High-Rise 3.0–3.5",
      climate: "Composite", lat: 30.73, seismic: "Zone IV", z: 0.24, soilType: 2, wind: 50, k4: 1.00,
      setback: 15.0, geotech: "Shivalik sandy-clay alluvium",
      retaining: "Secant Pile Wall + Tiebacks",
      trigger: "UT Heritage vs Mohali High-Rise · 50 m/s Wind · Zone IV",
      shgcMax: 0.25, epiTarget: 88, cost: 54000, baseCost: 42000, bipvYield: 680
    },
    {
      id: "kochi", name: "Kochi", dcr: "KMBR 2019 (Kerala)", farMax: 4.00, maxCov: 0.50,
      farNote: "Group E/F Base 3.00 · Max 4.00 w/ Fee",
      climate: "Warm-Humid", lat: 9.93, seismic: "Zone III", z: 0.16, soilType: 2, wind: 39, k4: 1.00,
      setback: 12.0, geotech: "Soft marine clay / backwater alluvium",
      retaining: "Deep End-Bearing Piles + D-Wall",
      trigger: "CRZ Backwater · <15°N North SHGC",
      shgcMax: 0.25, epiTarget: 91, cost: 54000, baseCost: 46000, bipvYield: 620
    }
  ];

  const STRATA_CITY_MAP = {};
  STRATA_CITIES.forEach(c => { STRATA_CITY_MAP[c.id] = c; });
  STRATA_CITY_MAP.custom = {
    id: "custom", name: "Custom Location", dcr: "User Rules", farMax: 4.50, maxCov: 0.45,
    farNote: "User-defined statutory FAR & wind criteria",
    climate: "Composite", lat: 21.00, seismic: "Zone III", z: 0.16, soilType: 2, wind: 44, k4: 1.00,
    setback: 12.0, geotech: "Site-specific geotechnical report required",
    retaining: "Engineered D-Wall / Secant Piles",
    trigger: "Verify local municipal DCR & AAI NOCAS",
    shgcMax: 0.25, epiTarget: 90, cost: 60000, baseCost: 44000, bipvYield: 660
  };

  // ECSBC 2024 / ECBC 2017 Tables 4-12 (>=15 deg N) & 4-13 (<15 deg N) Cubic SEF Polynomials
  const SEF_GE15 = {
    North: { "OH+Fin": [-0.03, -0.23, 1.09, 0.99], OH: [-0.02, -0.10, 0.43, 0.99], Fin: [0.14, -0.39, 0.62, 0.99] },
    East:  { "OH+Fin": [4.49, -6.35, 4.70, 0.52],  OH: [-0.05, 0.42, 0.66, 1.02],  Fin: [0.12, -0.35, 0.57, 0.99] },
    South: { "OH+Fin": [-4.09, 8.14, -0.73, 1.32], OH: [-1.01, 1.91, 0.24, 1.12],  Fin: [0.53, -1.35, 1.48, 0.88] },
    West:  { "OH+Fin": [-1.21, 3.92, -0.56, 1.28], OH: [1.52, -2.51, 2.30, 0.76],  Fin: [0.02, -0.15, 0.46, 1.01] }
  };
  const SEF_LT15 = {
    North: { "OH+Fin": [-0.09, -0.29, 1.41, 1.05], OH: [-0.05, -0.10, 0.54, 1.02], Fin: [0.10, -0.40, 0.77, 1.01] },
    East:  { "OH+Fin": [-0.55, 0.89, 1.28, 0.97],  OH: [-0.62, 0.88, 0.51, 1.02],  Fin: [0.15, -0.41, 0.56, 0.98] },
    South: { "OH+Fin": [-4.09, 6.98, -1.92, 1.41], OH: [-2.49, 4.89, -2.45, 1.43], Fin: [1.57, -3.35, 2.62, 0.59] },
    West:  { "OH+Fin": [-1.99, 3.82, -0.19, 1.18], OH: [-0.16, 0.10, 0.89, 0.97],  Fin: [0.06, -0.22, 0.48, 0.99] }
  };

  // Facade archetype baseline physical parameters (WWR, base glazing SHGC, Projection Factor, shading geometry, BIPV %)
  // Note: BIPV panel embodied carbon is computed dynamically from bipvPct so Studio & Calculator stay physically identical.
  const FACADE_PROFILES = {
    fins:      { label: "Deep Fins & Terracotta",  wwr: 36, shgc: 0.30, pf: 0.55, shadeType: "OH+Fin", bipvPct: 0,  costMult: 1.00, embExtra: 4  },
    dsf:       { label: "Double-Skin Glass",       wwr: 40, shgc: 0.25, pf: 0.45, shadeType: "OH",     bipvPct: 0,  costMult: 1.08, embExtra: 22 },
    diagrid:   { label: "Diagrid Exoskeleton",     wwr: 42, shgc: 0.32, pf: 0.25, shadeType: "Fin",    bipvPct: 0,  costMult: 1.06, embExtra: 14 },
    biophilic: { label: "Biophilic Sky-Gardens",   wwr: 34, shgc: 0.28, pf: 0.65, shadeType: "OH+Fin", bipvPct: 0,  costMult: 1.04, embExtra: 6  },
    bipv:      { label: "Solar BIPV Curtain Wall", wwr: 35, shgc: 0.28, pf: 0.45, shadeType: "OH",     bipvPct: 60, costMult: 1.05, embExtra: 2  }
  };

  function getCity(cityId, custFar, custWind) {
    const base = STRATA_CITY_MAP[cityId] || STRATA_CITY_MAP.mumbai;
    const c = Object.assign({}, base);
    if (cityId === "custom") {
      c.farMax = Math.max(1, parseFloat(custFar) || 4.5);
      c.wind = Math.max(25, parseFloat(custWind) || 44);
    }
    return c;
  }

  function formatFar(v) {
    if (v === null || v === undefined || v >= 90) return "Unlimited";
    return Math.abs(v - 4.875) < 0.001 ? "4.875" : Number(v).toFixed(2);
  }

  function getEffectiveFar(cityId, baseFar, road) {
    if (baseFar === null || baseFar === undefined || baseFar >= 90) return null;
    const r = Number(road) || 30;
    if (cityId === "mumbai") return r >= 27 ? 6.00 : (r >= 18 ? 4.80 : 3.60);
    if (cityId === "ahmedabad") return r >= 36 ? 5.40 : (r >= 24 ? 4.00 : (r >= 18 ? 2.70 : 2.25));
    if (cityId === "bengaluru") return r > 30 ? 3.25 : (r >= 24 ? 3.00 : (r >= 18 ? 2.50 : 2.25));
    if (cityId === "chennai") return r >= 18 ? 4.875 : 3.50;
    if (cityId === "delhi") return r >= 24 ? 4.50 : (r >= 18 ? 3.50 : 2.50);
    if (r < 18) return Math.min(baseFar, 2.50);
    if (r < 24) return Math.min(baseFar, 3.50);
    return baseFar;
  }

  // IS 875 (Part 3):2015 Table 2 Terrain Category 3 (default) & Category 4 k2(z)
  function calcK2(h, terrainCat) {
    const pts = terrainCat === 4
      ? [[10, 0.80], [15, 0.80], [20, 0.80], [30, 0.88], [50, 0.98], [100, 1.10], [150, 1.16], [200, 1.22]]
      : [[10, 0.91], [15, 0.97], [20, 1.01], [30, 1.06], [50, 1.12], [100, 1.20], [150, 1.24], [200, 1.28]];
    if (h <= 10) return pts[0][1];
    if (h >= 200) return pts[pts.length - 1][1];
    for (let i = 0; i < pts.length - 1; i++) {
      if (h >= pts[i][0] && h <= pts[i + 1][0]) {
        const t = (h - pts[i][0]) / (pts[i + 1][0] - pts[i][0]);
        return pts[i][1] + t * (pts[i + 1][1] - pts[i][1]);
      }
    }
    return pts[pts.length - 1][1];
  }

  function calcSEF(latDeg, ori, shadeType, pf) {
    if (pf <= 0.001) return 1.0;
    const tbl = (latDeg >= 15.0 ? SEF_GE15 : SEF_LT15)[ori] || SEF_GE15.West;
    const coeff = tbl[shadeType] || tbl["OH+Fin"];
    const pfEval = Math.min(1.0, Math.max(0.25, pf));
    let sef = coeff[0] * (pfEval ** 3) + coeff[1] * (pfEval ** 2) + coeff[2] * pfEval + coeff[3];
    if (pf < 0.25) sef = 1.0 + (pf / 0.25) * (sef - 1.0);
    return Math.max(1.0, sef);
  }

  /**
   * Unified high-rise architectural & code feasibility computation.
   * Accepts Studio state OR Calculator state (normalized internally).
   */
  function computeMetrics(input) {
    const cleanInput = {};
    if (input && typeof input === "object") {
      Object.keys(input).forEach(k => {
        if (input[k] !== undefined) cleanInput[k] = input[k];
      });
    }
    const s = Object.assign({
      name: "Mixed-Use Tower",
      city: "mumbai",
      custFar: 4.5,
      custWind: 44,
      plotL: 110,
      plotW: 95,
      road: 30,
      floors: 32,
      podium: 4,
      plate: 1550,
      basements: 2,
      baseCov: 0.78,
      mix: [20, 55, 15, 10], // [retail, office, residential, hotel]
      form: "stepped",
      facade: "fins",
      core: "central",
      concrete: "ggbs50",    // opc | ggbs50 | lc3
      subMix: null,          // optional calculator override: opc | ggbs50 | ggbs70
      supMix: null,          // optional calculator override: opc | ggbs50 | lc3
      steelZld: "eaf",       // base | eaf
      wwr: null,
      shgc: null,
      pf: null,
      ori: "West",
      shadeType: null,
      bipvPct: null
    }, cleanInput);

    const c = getCity(s.city, s.custFar, s.custWind);
    const plotL = Math.max(25, Number(s.plotL) || 110);
    const plotW = Math.max(25, Number(s.plotW) || 95);
    const plotArea = Number(s.plotAreaOverride) > 0 ? Number(s.plotAreaOverride) : (plotL * plotW);
    const floors = Math.max(4, Math.min(70, Math.round(Number(s.floors) || 32)));
    const podiumF = Math.min(Math.max(1, Math.round(Number(s.podium) || 4)), Math.max(1, floors - 2));
    const towerF = Math.max(1, floors - podiumF);
    const plate = Math.max(400, Number(s.plate) || 1550);
    const rawBase = Number(s.basements);
    const basements = Number.isFinite(rawBase) ? Math.max(0, Math.min(5, Math.round(rawBase))) : 2;
    const baseCov = Math.max(0.45, Math.min(0.85, Number(s.baseCov) || 0.78));

    // Program mix normalization & raw sum audit
    const rawMix = Array.isArray(s.mix) && s.mix.length === 4 ? s.mix.map(v => Math.max(0, Number(v) || 0)) : [20, 55, 15, 10];
    const mixRawSum = rawMix.reduce((a, b) => a + b, 0);
    const safeSum = mixRawSum > 0 ? mixRawSum : 100;
    const mixNorm = rawMix.map(v => v / safeSum); // [retail, office, res, hotel]

    // Tower occupancy split (prevents phantom hotel floors when upper shares are zero)
    const upperSum = mixNorm[1] + mixNorm[2] + mixNorm[3];
    let officeF = 0, resF = 0, hotelF = 0, retailTowerF = 0;
    let offFrac = 0, resFrac = 0, hotFrac = 0;
    if (upperSum < 0.001) {
      retailTowerF = towerF;
    } else {
      offFrac = mixNorm[1] / upperSum;
      resFrac = mixNorm[2] / upperSum;
      hotFrac = mixNorm[3] / upperSum;
      const exact = [towerF * offFrac, towerF * resFrac, towerF * hotFrac];
      const baseCounts = exact.map(v => Math.floor(v));
      let rem = towerF - (baseCounts[0] + baseCounts[1] + baseCounts[2]);
      const order = [0, 1, 2]
        .filter(i => mixNorm[i + 1] > 0)
        .sort((a, b) => (exact[b] - baseCounts[b]) - (exact[a] - baseCounts[a]));
      for (let k = 0; k < rem && order.length; k++) {
        baseCounts[order[k % order.length]]++;
      }
      officeF = baseCounts[0];
      resF = baseCounts[1];
      hotelF = baseCounts[2];
    }

    // Podium plate & ground coverage — oriented to match the site's natural aspect ratio
    const maxCovCap = c.maxCov || 0.45;
    const targetPodiumPlate = Math.min(plotArea * maxCovCap, plate * 2.05);
    const plotAspect = Math.max(0.55, Math.min(2.4, plotL / Math.max(25, plotW)));
    let podW = Math.sqrt(targetPodiumPlate * plotAspect);
    let podD = targetPodiumPlate / Math.max(10, podW);
    const maxLoopL = Math.max(10, plotL - 12);
    const maxLoopW = Math.max(10, plotW - 12);
    if (podD > maxLoopW && targetPodiumPlate / maxLoopW <= maxLoopL) {
      podD = maxLoopW;
      podW = targetPodiumPlate / podD;
    } else if (podW > maxLoopL && targetPodiumPlate / maxLoopL <= maxLoopW) {
      podW = maxLoopL;
      podD = targetPodiumPlate / podW;
    }
    podW = Math.min(plotL - 2, Math.max(10, podW));
    podD = Math.min(plotW - 2, Math.max(10, podD));
    const podiumPlate = podW * podD;
    const groundCov = podiumPlate / Math.max(1, plotArea);
    const groundCovOk = groundCov <= maxCovCap + 0.005;

    // Tower footprint oriented along the longer site axis
    const towerAspect = plotL >= plotW ? 1.45 : (1 / 1.45);
    const towerW = Math.sqrt(plate * towerAspect);
    const towerD = plate / Math.max(10, towerW);
    const shortTowerDim = Math.min(towerW, towerD);

    // Realistic floor-to-floor heights by occupancy & structural transitions
    const podiumH = podiumF * 4.8;
    const hasTransfer = floors >= 14; // small <14F buildings do not need a 5 m steel transfer truss
    const hasSkyLobby = towerF >= 14;
    const avgTowerF2F = (officeF * 4.0 + resF * 3.25 + hotelF * 3.55 + retailTowerF * 4.2) / Math.max(1, towerF);
    const transferExtra = hasTransfer ? Math.max(0, 5.0 - avgTowerF2F) : 0;
    const skyExtra = hasSkyLobby ? 1.8 : 0;
    const heightRoof = podiumH + towerF * avgTowerF2F + transferExtra + skyExtra;
    const crownH = heightRoof + 2.4; // parapet / BMU crown
    const cutDepth = basements > 0 ? basements * 3.9 + 1.4 : 0;

    // Areas & FAR
    const gfa = podiumF * podiumPlate + towerF * plate;
    const far = gfa / Math.max(1, plotArea);
    const baseAreaLvl = plotArea * baseCov;
    const totalBaseArea = baseAreaLvl * basements;
    const bua = gfa + totalBaseArea;

    // Statutory FAR & road width check
    const farCap = getEffectiveFar(s.city, c.farMax, s.road);
    const farPass = farCap === null ? true : far <= farCap + 0.01;

    // Municipal Setbacks & NBC Part 4 6.0 m Fire Tender Perimeter Loop
    // Podium must preserve >=6.0 m fire-tender apron; upper tower must clear municipal reqSetback!
    const reqSetback = s.city === "hyderabad" && crownH > 55
      ? +(16 + Math.ceil((crownH - 55) / 5) * 0.5).toFixed(1)
      : (crownH > 45 ? c.setback : Math.max(6.0, c.setback * 0.75));
    const clearX = (plotL - podW) / 2;
    const clearY = (plotW - podD) / 2;
    const minPerimeterClear = Math.min(clearX, clearY);
    const fireLoopOk = minPerimeterClear >= 6.0 - 0.05;
    const towerClearX = (plotL - towerW) / 2;
    const towerClearY = (plotW - towerD) / 2;
    const minTowerClear = Math.min(towerClearX, towerClearY);
    const towerSetbackOk = minTowerClear >= reqSetback - 0.1;
    const setbackOk = fireLoopOk && towerSetbackOk;
    const maxFootL = Math.max(16, plotL - 2 * reqSetback);
    const maxFootW = Math.max(14, plotW - 2 * reqSetback);

    // IS 875 (Part 3):2015 + Amd 2 Wind, IS 1893 (Part 1):2016 Seismic & IS 16700:2023 Tall Concrete
    const k2 = calcK2(crownH);
    const vz = c.wind * k2 * (c.k4 || 1.0);
    const pz = (0.6 * vz * vz) / 1000; // kPa
    const formWindFactor = { stepped: 0.94, tapered: 0.84, twin: 1.00, twisted: 0.80, cantilever: 1.04 }[s.form] || 1.0;
    const cornerSuction = +(pz * 1.4 * formWindFactor).toFixed(2);
    const slenderness = +(crownH / Math.max(10, shortTowerDim)).toFixed(2);

    // Fundamental period Ta (IS 16700:2023 Cl. 6.3.4 for H >= 50 m; IS 1893:2016 Cl. 7.6.2 for H < 50 m)
    const taSec = crownH >= 50
      ? +(0.0672 * Math.pow(crownH, 0.75)).toFixed(2)
      : +((0.09 * crownH) / Math.sqrt(Math.max(10, shortTowerDim))).toFixed(2);

    // IS 875 (Pt 3):2015 Cl. 9.1 dynamic wind / gust factor & 10-strip wind base shear quadrature (kN)
    const dynamicWindReq = slenderness > 5.0 || taSec > 1.0;
    const gustFactor = dynamicWindReq
      ? +(1.05 + Math.min(0.32, 0.08 * Math.sqrt(taSec) + 0.025 * Math.max(0, slenderness - 4))).toFixed(2)
      : 1.00;
    const nStrips = 10;
    const dz = crownH / nStrips;
    let vWindSum = 0;
    for (let i = 0; i < nStrips; i++) {
      const zMid = (i + 0.5) * dz;
      const w_z = zMid <= podiumH ? podW : towerW;
      const vz_z = c.wind * calcK2(zMid) * (c.k4 || 1.0);
      const pz_z = (0.6 * vz_z * vz_z) / 1000;
      vWindSum += pz_z * 1.28 * formWindFactor * gustFactor * w_z * dz;
    }
    const vWindKn = Math.round(vWindSum);

    // IS 1893 (Part 1):2016 Cl. 6.4.2 spectral acceleration & Table 7 minimum design seismic base shear
    const soilType = c.soilType || 2;
    let saOverG;
    if (soilType === 1) {
      saOverG = taSec <= 0.10 ? +(1 + 15 * taSec).toFixed(3) : (taSec <= 0.40 ? 2.50 : (taSec <= 4.00 ? +(1.00 / taSec).toFixed(3) : 0.25));
    } else {
      saOverG = taSec <= 0.10 ? +(1 + 15 * taSec).toFixed(3) : (taSec <= 0.55 ? 2.50 : (taSec <= 4.00 ? +(1.36 / taSec).toFixed(3) : 0.34));
    }
    const ahMinMap = { 0.10: 0.007, 0.16: 0.011, 0.24: 0.016, 0.36: 0.024 };
    const ahMin = ahMinMap[c.z] || 0.011;
    const ah = +Math.max((c.z / 2.0) * (1.2 / 5.0) * saOverG, ahMin).toFixed(4);
    const wSeisKn = Math.round(gfa * 12.8); // Typical RC high-rise DL + reduced LL seismic mass (~12.8 kN/m2)
    const vSeismicKn = Math.round(ah * wSeisKn);
    const lateralDriver = vWindKn >= vSeismicKn ? "Wind" : "Seismic";
    const seisDriftLimitMm = Math.round(0.004 * avgTowerF2F * 1000);

    // IS 16700:2023 Table 2 slenderness cap & Cl. 6.2 wind-tunnel trigger
    const slendernessMax = (s.facade === "diagrid")
      ? (c.z <= 0.16 ? 10.0 : 9.0)
      : (c.z <= 0.10 ? 9.0 : 8.0);
    const slendernessOk = slenderness <= slendernessMax;
    const windTunnelReq = crownH > 150 || taSec > 5.0 || s.form === "twisted" || s.form === "cantilever";
    const outriggerReq = crownH > 70 || slenderness > 5.5;
    const driftLimitMm = Math.round(crownH * 2); // H / 500 in mm

    // Realistic Height- & Mix-Sensitive Core Efficiency (NTG) and Mixed-Use Separation
    const hasMixedUpper = (mixNorm[1] >= 0.10) && ((mixNorm[2] + mixNorm[3]) >= 0.10);
    const stairCount = plate > 2200 ? 3 : 2;
    const fireLiftCount = Math.max(1, Math.ceil(plate / 1200));
    const passLiftCount = Math.max(2, Math.ceil((floors * (plate / 100)) / 78));
    const coreWallShare = Math.round(plate * (0.025 + Math.min(0.04, floors * 0.0007))); // RC shear wall thickness grows with height
    const coreOverheadM2 =
      stairCount * 22 +             // pressurized 1.5 m fire stairs + smoke-stop lobbies
      fireLiftCount * 11 +          // NBC Cl. 4.5 fire lift + pressurized lobby
      passLiftCount * 13.5 +        // lift shafts + 3.0 m wide lift lobby share
      68 +                          // AHU room, toilets, electrical/PHE/FP risers
      coreWallShare +               // 400-700 mm RC shear walls
      (hasMixedUpper ? 34 : 0) +    // separate residential/hotel fire-isolated lift core & lobby
      (s.core === "side" ? 28 : (s.core === "split" ? 22 : 0));
    const corePct = Math.min(44, Math.max(12, Math.round((coreOverheadM2 / plate) * 100)));
    const ntg = Math.max(56, Math.min(88, 100 - corePct));

    // Core-to-glass Lease Span (Daylight & NBC 45 m sprinklered egress check)
    const leaseSpanM = s.core === "side"
      ? +(shortTowerDim * 0.72).toFixed(1)
      : (s.core === "split" ? +((shortTowerDim * 0.56) / 2).toFixed(1) : +((shortTowerDim * 0.66) / 2).toFixed(1));
    const leaseSpanOk = leaseSpanM <= 13.5;

    // Mixed-Occupancy GFA Allocation & Parking ECS Demand (NBC / State DCR: ~1 ECS per 60–100 m2 GFA)
    const retailGfa = gfa * mixNorm[0];
    const officeGfa = gfa * mixNorm[1];
    const resGfa = gfa * mixNorm[2];
    const hotelGfa = gfa * mixNorm[3];
    const ecsDemand = Math.round(
      retailGfa / 60 +
      officeGfa / 70 +
      resGfa / 85 +
      hotelGfa / 100
    );
    // Usable parking efficiency: ~32 m²/ECS including ramps, aisles, columns, STP/UGT & B1 Tx/DG plantrooms
    const plantAllowance = basements > 0 ? Math.min(baseAreaLvl * 0.20, 1400) : 0;
    const netParkArea = Math.max(0, totalBaseArea - plantAllowance);
    const ecsProvided = Math.floor(netParkArea / 32);
    const parkingCoveragePct = ecsDemand > 0 ? Math.round((ecsProvided / ecsDemand) * 100) : 100;
    const parkingOk = ecsProvided >= Math.round(ecsDemand * 0.85); // allows ~15% surface/mechanized stackers
    // MoHUA Harmonised Guidelines 2021 §3.4.1 Table 3.1 accessible bays
    const rpwdBays = ecsDemand <= 0
      ? 0
      : (ecsDemand <= 50 ? 1 : (ecsDemand <= 100 ? 2 : 2 + Math.ceil((ecsDemand - 100) / 100)));

    // NBC 2016 Part 4 Cl. 4.12.3 Refuge (>24 m, then every 15 m; Mumbai DCPR every 7th floor) & Basement Fire Compartmentation
    const refugeCount = s.city === "mumbai"
      ? (crownH > 24 ? 1 + Math.max(0, Math.floor((floors - 7) / 7)) : 0)
      : (crownH > 24 ? 1 + Math.floor((crownH - 24) / 15) : 0);
    const compartments = basements > 0 ? Math.ceil(baseAreaLvl / 3000) : 0;
    const compArea = compartments > 0 ? Math.round(baseAreaLvl / compartments) : 0;
    const smokeExtractM3s = basements > 0 ? +((baseAreaLvl * 3.7 * 12) / 3600).toFixed(1) : 0;

    // BEE ECSBC 2024 / ECBC 2017 Facade Physics (SEF & SHGC_eq) — real cubic formula in BOTH Studio and Calculator
    const fp = FACADE_PROFILES[s.facade] || FACADE_PROFILES.fins;
    const wwr = s.wwr !== null && s.wwr !== undefined ? Number(s.wwr) : fp.wwr;
    const shgc = s.shgc !== null && s.shgc !== undefined ? Number(s.shgc) : fp.shgc;
    const pf = s.pf !== null && s.pf !== undefined ? Number(s.pf) : fp.pf;
    const ori = s.ori || "West";
    const shadeType = s.shadeType || fp.shadeType;
    const sef = calcSEF(c.lat, ori, shadeType, pf);
    const shgcEq = +(shgc / sef).toFixed(3);
    const shgcLimit = (ori === "North" && c.lat >= 15) ? 0.50 : 0.25;
    const ecbcFacadeOk = wwr <= 40 && shgcEq <= shgcLimit;

    // NBC 2016 Part 9 Daily Domestic + Flushing Water Demand, STP/ZLD & Climate-Aware HVAC Peak Cooling Load (TR)
    const waterKld = +(
      ((retailGfa / 30) * 45 +
       (retailGfa / 12) * 15 +
       (officeGfa / 10) * 45 +
       (resGfa / 25) * 135 +
       (hotelGfa / 45) * 180) / 1000
    ).toFixed(1);
    const waterDomFlushKld = waterKld;
    const stpKld = +(waterKld * 0.85 * 1.15).toFixed(1); // 85% sewage return + 15% design margin
    const climMultMap = { "Hot-Dry": 1.12, "Warm-Humid": 1.08, "Composite": 1.06, "Temperate": 0.86 };
    const climMult = climMultMap[c.climate] || 1.06;
    const baseWm2 = mixNorm[0] * 165 + mixNorm[1] * 135 + mixNorm[2] * 110 + mixNorm[3] * 125;
    const solWm2 = ((wwr / 100) * shgcEq - 0.36 * 0.22) * 260;
    const hvacTr = Math.round((gfa * Math.max(70, baseWm2 * climMult + solWm2)) / 3517);
    const ctMakeupKld = +(hvacTr * 0.045).toFixed(1); // Cooling-tower evap+blowdown at CoC ~7, 10 eq. full-load hrs/day
    const waterTotalKld = +(waterKld + ctMakeupKld).toFixed(1);

    // Separate BIPV Operational Clean Generation (Module B6) & upfront PV laminate carbon (A1-A3)
    const bipvPct = s.bipvPct !== null && s.bipvPct !== undefined ? Math.max(0, Number(s.bipvPct) || 0) : fp.bipvPct;
    const heightTower = Math.max(0, heightRoof - podiumH);
    const towerPerim = 2 * (towerW + towerD);
    const bipvArea = 0.75 * towerPerim * (1.05 / 4.0) * heightTower * (bipvPct / 100);
    const bipvKwp = Math.round(bipvArea * (0.260 / 1.47)); // 260 Wp / 1.47 m2 = 177 Wp/m2 architectural TOPCon
    const bipvYield = c.bipvYield || 660; // Realistic India vertical S/E/W POA specific yield (kWh/kWp·yr)
    const bipvMwhYr = Math.round((bipvKwp * bipvYield) / 1000);
    const gridEfTco2Mwh = STANDARDS_META.gridEfTco2Mwh; // CEA v21.0 (Nov 2025): 0.710 tCO2/MWh
    const bipvCo2OffsetT = Math.round(bipvMwhYr * gridEfTco2Mwh);

    // EN 15978 / RICS WLCA 2nd Ed (2023) Upfront Carbon (A1-A5 kgCO2e/m2 of BUA)
    const subMix = s.subMix || (s.concrete === "opc" ? "opc" : (s.concrete === "lc3" ? "ggbs70" : "ggbs50"));
    const supMix = s.supMix || (s.concrete === "opc" ? "opc" : (s.concrete === "lc3" ? "lc3" : "ggbs50"));
    const steelMode = s.steelZld === "eaf" ? "eaf" : "bof";
    const basePerim = 2 * (Math.sqrt(baseAreaLvl * 1.2) + Math.sqrt(baseAreaLvl / 1.2));
    const subConcVol = basements > 0
      ? (baseAreaLvl * 1.35) + (totalBaseArea * 0.25) + (basePerim * 0.8 * cutDepth * 1.85)
      : (podiumPlate * 0.85); // raft/piles for slab-on-grade
    const lateralFactor = (c.z >= 0.24 ? 1.07 : 1.0) * (slenderness > 6.0 ? 1.06 : 1.0);
    const supConcVol = gfa * (0.22 + 0.155) * lateralFactor;
    const subSteelT = (basements > 0 ? totalBaseArea : podiumPlate) * 0.108;
    const supSteelT = gfa * 0.084 * lateralFactor;

    const subConcEpd = subMix === "opc" ? 360 : (subMix === "ggbs70" ? 160 : 215);
    const supConcEpd = supMix === "opc" ? 390 : (supMix === "lc3" ? 220 : 225); // IS 18189:2023 LC3-50 M40-M55 = 220 kgCO2e/m3
    const steelEpd = steelMode === "bof" ? 2.45 : 0.68;
    const greenSteelTier = steelMode === "eaf" ? "5-Star (<1.6 tCO₂e/t)" : "Non-Green (≥2.2 tCO₂e/t)";

    // BIPV & DSF ADD realistic upfront embodied carbon (A1-A3) proportional to actual BIPV % and facade complexity
    const bipvEmbRate = (bipvPct / 60) * 12; // ~12 kgCO2e/m2 at 60% S/E/W BIPV spandrels
    const envMepRate = 78 + (fp.embExtra || 0) + bipvEmbRate;
    const a1a3_t = (subConcVol * subConcEpd + supConcVol * supConcEpd) / 1000
      + (subSteelT + supSteelT) * steelEpd
      + (envMepRate * bua) / 1000;
    const a4_t = ((subConcVol + supConcVol) * 3.8 + (subSteelT + supSteelT) * 45) / 1000 + 0.035 * (envMepRate * bua) / 1000;
    const a5_t = (17.5 * bua) / 1000 + 0.032 * a1a3_t;
    const a1a5 = Math.round(((a1a3_t + a4_t + a5_t) * 1000) / Math.max(1, bua));
    const letiPass = a1a5 <= 350;

    // Weighted RERA Carpet Area & 2025-26 Grade-A Warm-Shell Construction Cost (INR Crore)
    const reraCarpet = Math.round(
      retailGfa * 0.78 * 0.90 +
      officeGfa * (ntg / 100) * 0.92 +
      resGfa * (ntg / 100) * 0.84 +
      hotelGfa * (ntg / 100) * 0.85
    );
    const mixCostMult = 1.0 + mixNorm[3] * 0.22 + mixNorm[2] * 0.04 + mixNorm[0] * 0.06;
    const baseCostRate = c.baseCost || 44000;
    const estCostCr = +((((gfa * (c.cost || 60000) * mixCostMult) + totalBaseArea * baseCostRate) * (fp.costMult || 1.0)) / 1e7).toFixed(1);
    const costBasis = STANDARDS_META.costBasis;

    // MoEFCC EIA 2006 Trigger (SC Vanashakti Aug 2025: >=20,000 m2 strictly applies; SEIAA Cat B2 / Cat B1)
    const eiaShort = bua >= 150000 ? "EIA CAT 8(b)" : (bua >= 20000 ? "EIA CAT 8(a)" : "BELOW EIA");
    const eiaLong = bua >= 150000 ? "SEIAA EIA Cat 8(b) B1 ≥150k m²" : (bua >= 20000 ? "SEIAA EIA Cat 8(a) B2 ≥20k m²" : "Below 20k m² EIA");

    // Static water head (bar)
    const staticWaterBar = +(crownH * 0.0981).toFixed(1);

    return {
      c, plotL, plotW, plotArea, floors, podiumF, towerF, officeF, resF, hotelF, retailTowerF, basements,
      podiumPlate, groundCov, groundCovOk, maxCovCap, podW, podD, towerW, towerD,
      gfa, bua, baseAreaLvl, totalBaseArea, far, farCap, farPass,
      retailGfa, officeGfa, resGfa, hotelGfa,
      podiumH, heightRoof, crownH, cutDepth, hasTransfer, hasSkyLobby, transferExtra, avgTowerF2F,
      reqSetback, minPerimeterClear, fireLoopOk, minTowerClear, towerSetbackOk, setbackOk, maxFootL, maxFootW,
      k2, vz, pz, cornerSuction, slenderness, slendernessMax, windTunnelReq, outriggerReq, slendernessOk, driftLimitMm,
      taSec, dynamicWindReq, gustFactor, vWindKn, soilType, saOverG, ahMin, ah, wSeisKn, vSeismicKn, lateralDriver, seisDriftLimitMm,
      corePct, ntg, stairCount, fireLiftCount, passLiftCount, hasMixedUpper,
      leaseSpanM, leaseSpanOk,
      ecsDemand, ecsProvided, parkingCoveragePct, parkingOk, rpwdBays,
      refugeCount, compartments, compArea, smokeExtractM3s,
      wwr, shgc, pf, ori, shadeType, sef, shgcEq, shgcLimit, ecbcFacadeOk,
      waterKld, waterDomFlushKld, stpKld, hvacTr, ctMakeupKld, waterTotalKld,
      a1a5, letiPass, greenSteelTier, bipvPct, bipvKwp, bipvYield, bipvMwhYr, gridEfTco2Mwh, bipvCo2OffsetT,
      reraCarpet, estCostCr, baseCostRate, costBasis, eiaShort, eiaLong, staticWaterBar,
      mixRawSum, mixNorm
    };
  }

  globalScope.StrataEngine = {
    STANDARDS_META,
    CITIES: STRATA_CITIES,
    CITY_MAP: STRATA_CITY_MAP,
    FACADE_PROFILES,
    getCity,
    formatFar,
    getEffectiveFar,
    calcK2,
    calcSEF,
    computeMetrics
  };
})(typeof window !== "undefined" ? window : globalThis);
