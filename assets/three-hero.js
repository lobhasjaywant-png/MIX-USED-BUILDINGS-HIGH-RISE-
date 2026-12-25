/* Three.js WebGL Solid Architectural Massing Hero for Strata India
 * Shared by index.html and calculator.html (graceful fallback to CSS #isoStack if offline).
 * Palette: Mineral Slate & Patina Teal (#F7F8F7 / #0F5C54 / #9A6B2F / #0F1314 / #2FA697).
 */
const THREE_URL = "https://unpkg.com/three@0.160.0/build/three.module.js";

const DEFAULT_PARAMS = {
  floors: 32,
  podiumFloors: 4,
  towerFloors: 28,
  plate: 1550,
  podiumPlate: 3178,
  baseLvls: 3,
  baseAreaPerLvl: 8151,
  compartments: 3,
  heightCrown: 137.4,
  podiumH: 19.2,
  cutDepth: 13.1,
  far: 5.37,
  farPass: true,
  fireLoopOk: true,
  cornerSuction: 2.1,
  cityName: "Mumbai",
  plot: 10450,
  road: 30,
  ecsProvided: 0,
  ecsDemand: 0,
  estCostCr: 0,
  reraCarpet: 0
};

function makeTierMeta(p) {
  const floors = Math.max(4, Math.round(Number(p.floors) || 32));
  const podF = Math.max(1, Math.min(floors - 2, Math.round(Number(p.podiumFloors) || 4)));
  const twrF = Math.max(1, Math.round(Number(p.towerFloors) || (floors - podF)));
  const baseLvls = Number.isFinite(Number(p.baseLvls)) ? Math.max(0, Math.round(Number(p.baseLvls))) : 2;
  const cutDepth = Number(p.cutDepth) || (baseLvls > 0 ? baseLvls * 3.9 + 1.4 : 0);
  const podiumH = Number(p.podiumH) || podF * 4.8;
  const crownH = Number(p.heightCrown) || (podiumH + twrF * 3.9 + 2.4);
  const hasTransfer = floors >= 14;
  const hasSky = twrF >= 14;
  const midFlr = Math.max(podF + 2, Math.round(floors * 0.55));
  const city = p.cityName || "Mumbai";
  const farTxt = Number.isFinite(Number(p.far)) ? Number(p.far).toFixed(2) : "—";
  const farOk = p.farPass !== false;
  const fireOk = p.fireLoopOk !== false;
  const ecsNote = p.ecsDemand > 0 ? ` · ${p.ecsProvided || 0}/${p.ecsDemand} car spaces` : "";

  return [
    {
      idx: 0,
      title: baseLvls > 0 ? `Underground Parking (${baseLvls} Levels · -${cutDepth.toFixed(1)} m)` : "Foundation Slab (No Basements)",
      sub: baseLvls > 0
        ? `Holds parked cars & building pumps underground so the plot stays free for shops above${ecsNote}. Deep retaining walls block soil & groundwater.`
        : "No underground parking yet — check if your building still meets city car-parking rules in Studio."
    },
    {
      idx: 1,
      title: `Retail Podium (Floors 1–${podF} · +${podiumH.toFixed(1)} m)`,
      sub: `Wide, tall street-level floors for shops, lobbies & cafes. The ${fireOk ? "green" : "red"} perimeter ring marks the required 6 m fire-truck road around the building.`
    },
    {
      idx: 2,
      title: hasTransfer ? `Transfer Deck (Floor ${podF + 1})` : `Podium Roof Transition (Floor ${podF + 1})`,
      sub: hasTransfer
        ? "A deep steel belt catches the tower's weight so the shops underneath can stay wide and open without crowded columns."
        : "On shorter buildings, upper columns align straight down into the podium without needing heavy steel transfer girders."
    },
    {
      idx: 3,
      title: `Lower Tower Floors (Floors ${podF + 1}–${midFlr - 1})`,
      sub: `Main office or apartment floors with tinted glass and slim sun-fins to block afternoon heat. ${city} · Built ratio ${farTxt} (${farOk ? "legal" : "over limit"}).`
    },
    {
      idx: 4,
      title: hasSky ? `Sky Lobby & Wind-Brace Floor (Floor ${midFlr})` : `Mid-Height Safety Floor (Floor ${midFlr})`,
      sub: hasSky
        ? "The recessed teal band hides steel diagonal braces that stop the tower swaying in storms — and splits fast elevators & water tanks halfway up."
        : "Provides a fire-safe refuge terrace and breaks up plumbing pressure across the middle of the building."
    },
    {
      idx: 5,
      title: `Upper Tower & Roof Crown (Floors ${midFlr + 1}–${floors} · +${crownH.toFixed(1)} m)`,
      sub: `Narrower top floors reclaim sellable space once lower-floor elevator shafts stop. Handles ${(Number(p.cornerSuction) || 2.1).toFixed(2)} kPa peak wind suction in ${city}.`
    }
  ];
}

async function initThreeHero() {
  const stage = document.getElementById("isoStageBox");
  const cssStack = document.getElementById("isoStack");
  if (!stage || !cssStack) return;

  let THREE;
  try {
    try { THREE = await import("./vendor/three.module.js"); }
    catch (_) { THREE = await import(THREE_URL); }
  } catch (_) {
    return; // Offline / CDN unreachable -> keep CSS 3D fallback seamlessly
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (_) {
    return;
  }

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w0 = Math.max(280, stage.clientWidth || 460);
  const h0 = Math.max(280, stage.clientHeight || 360);
  renderer.setPixelRatio(dpr);
  renderer.setSize(w0, h0, false);
  if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }
  if ("toneMapping" in renderer && THREE.ACESFilmicToneMapping) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
  }
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none;z-index:2;";

  cssStack.style.display = "none";
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, w0 / h0, 0.2, 200);
  const target = new THREE.Vector3(0, 5.5, 0);

  // Crisp architectural daylight studio lighting
  const hemi = new THREE.HemisphereLight(0xF6FAF9, 0x8F9C98, 0.92);
  const key = new THREE.DirectionalLight(0xFFFDF8, 1.38);
  key.position.set(18, 28, 18);
  const fill = new THREE.DirectionalLight(0xCFE2E0, 0.58);
  fill.position.set(-18, 14, -12);
  const rim = new THREE.DirectionalLight(0xE8F0EE, 0.38);
  rim.position.set(0, 18, -22);
  scene.add(hemi, key, fill, rim);

  // Dynamic model root rebuilt cleanly when live tower params change
  const modelRoot = new THREE.Group();
  scene.add(modelRoot);

  // Shared materials (Mineral Slate & Patina Teal, solid & crisp — ZERO muddy transmission)
  const mats = {
    slab: new THREE.MeshStandardMaterial({ color: 0xECEFEA, roughness: 0.72, metalness: 0.04 }),
    slabEdge: new THREE.LineBasicMaterial({ color: 0x6A7875, transparent: true, opacity: 0.24 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x4A7980, roughness: 0.20, metalness: 0.36 }),
    glassTop: new THREE.MeshStandardMaterial({ color: 0x38636A, roughness: 0.18, metalness: 0.42 }),
    mullion: new THREE.MeshStandardMaterial({ color: 0x334548, roughness: 0.55, metalness: 0.28 }),
    podiumWall: new THREE.MeshStandardMaterial({ color: 0xDDD6C9, roughness: 0.78, metalness: 0.03 }),
    podiumGlass: new THREE.MeshStandardMaterial({ color: 0x2E5358, roughness: 0.22, metalness: 0.38 }),
    colonnade: new THREE.MeshStandardMaterial({ color: 0xF0EDE6, roughness: 0.70, metalness: 0.05 }),
    transfer: new THREE.MeshStandardMaterial({ color: 0x9A6B2F, roughness: 0.44, metalness: 0.38 }),
    trussSteel: new THREE.MeshStandardMaterial({ color: 0x4A3214, roughness: 0.40, metalness: 0.55 }),
    skyBand: new THREE.MeshStandardMaterial({ color: 0x0F5C54, roughness: 0.36, metalness: 0.25 }),
    skyGlass: new THREE.MeshStandardMaterial({ color: 0x163936, roughness: 0.22, metalness: 0.45 }),
    outrigger: new THREE.MeshStandardMaterial({ color: 0xD4A15A, roughness: 0.38, metalness: 0.55 }),
    crown: new THREE.MeshStandardMaterial({ color: 0xC8D0CE, roughness: 0.62, metalness: 0.12 }),
    solar: new THREE.MeshStandardMaterial({ color: 0x1F3B3A, roughness: 0.25, metalness: 0.60 }),
    baseWall: new THREE.MeshStandardMaterial({ color: 0x5A6669, roughness: 0.85, metalness: 0.05 }),
    baseSlab: new THREE.MeshStandardMaterial({ color: 0x808C8F, roughness: 0.78, metalness: 0.05 }),
    core: new THREE.MeshStandardMaterial({ color: 0x154C46, roughness: 0.62, metalness: 0.10 }),
    plinth: new THREE.MeshStandardMaterial({ color: 0xD9DFDC, roughness: 0.86, metalness: 0.02, transparent: true, opacity: 0.55, depthWrite: false }),
    plinthBorder: new THREE.LineBasicMaterial({ color: 0x5E6C69, transparent: true, opacity: 0.65 }),
    road: new THREE.MeshStandardMaterial({ color: 0x4A5355, roughness: 0.90, metalness: 0.02 }),
    roadDash: new THREE.MeshBasicMaterial({ color: 0xF1F4F3 }),
    sidewalk: new THREE.MeshStandardMaterial({ color: 0xC8CFCB, roughness: 0.88, metalness: 0.02 }),
    fireLoop: new THREE.MeshStandardMaterial({ color: 0x0F5C54, roughness: 0.65, metalness: 0.06, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }),
    fireTruckBody: new THREE.MeshStandardMaterial({ color: 0xB42318, roughness: 0.35, metalness: 0.25 }),
    fireTruckCab: new THREE.MeshStandardMaterial({ color: 0xF4F6F5, roughness: 0.30, metalness: 0.15 }),
    context: new THREE.MeshStandardMaterial({ color: 0xB8C2BF, roughness: 0.92, metalness: 0.0, transparent: true, opacity: 0.30, depthWrite: false }),
    contextEdge: new THREE.LineBasicMaterial({ color: 0x7A8784, transparent: true, opacity: 0.28 })
  };

  let isDarkTheme = false;
  let lastRuleOk = true;
  let lastParams = Object.assign({}, DEFAULT_PARAMS, window.__pendingHeroParams || {});

  // Tier groups for picking, explode, and crisp emissive highlighting
  let tiers = [];
  let pickMeshes = [];
  let hoveredIdx = -1;
  let selectedIdx = 4;

  // Camera framing state
  let yaw = -0.68, pitch = 0.34, dist = 29;
  let targetYaw = yaw, targetPitch = pitch, targetDist = dist, baseAutoDist = dist;
  let targetY = 5.5, currentTargetX = 0, currentTargetZ = 0;
  let explodeTarget = 0, explodeCur = 0;
  let dragging = false, dragPan = false, lastX = 0, lastY = 0, downX = 0, downY = 0;

  // Clone material helper per tier so emissive highlighting stays isolated per tier
  function tierMat(baseMat, tierMats) {
    const m = baseMat.clone();
    tierMats.push(m);
    return m;
  }

  function addEdges(mesh, mat) {
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), mat);
    mesh.add(e);
    return e;
  }

  function tagPickable(obj, idx, meta) {
    obj.traverse((child) => {
      if (child.isMesh) {
        child.userData = { idx, meta };
        pickMeshes.push(child);
      }
    });
  }

  function addCrossBracing(grp, w, d, h, mat, inset = 0.015) {
    const hw = w * 0.5 + inset;
    const hd = d * 0.5 + inset;
    const diagLen = (segW) => Math.hypot(segW, h * 0.86);
    const barThick = 0.055;

    // Front & back diagonals (2 bays per side)
    const baysX = Math.max(2, Math.round(w / 1.5));
    const bayW = w / baysX;
    const dLenX = diagLen(bayW);
    const angX = Math.atan2(bayW, h * 0.86);
    const diagGeoX = new THREE.BoxGeometry(barThick, dLenX, barThick);
    [-hd, hd].forEach((zPos) => {
      for (let i = 0; i < baysX; i++) {
        const cx = -hw + bayW * (i + 0.5);
        const b1 = new THREE.Mesh(diagGeoX, mat);
        b1.position.set(cx, 0, zPos);
        b1.rotation.z = angX;
        const b2 = new THREE.Mesh(diagGeoX, mat);
        b2.position.set(cx, 0, zPos);
        b2.rotation.z = -angX;
        grp.add(b1, b2);
      }
    });

    // Left & right diagonals
    const baysZ = Math.max(2, Math.round(d / 1.5));
    const bayD = d / baysZ;
    const dLenZ = diagLen(bayD);
    const angZ = Math.atan2(bayD, h * 0.86);
    const diagGeoZ = new THREE.BoxGeometry(barThick, dLenZ, barThick);
    [-hw, hw].forEach((xPos) => {
      for (let i = 0; i < baysZ; i++) {
        const cz = -hd + bayD * (i + 0.5);
        const b1 = new THREE.Mesh(diagGeoZ, mat);
        b1.position.set(xPos, 0, cz);
        b1.rotation.x = angZ;
        const b2 = new THREE.Mesh(diagGeoZ, mat);
        b2.position.set(xPos, 0, cz);
        b2.rotation.x = -angZ;
        grp.add(b1, b2);
      }
    });
  }

  function addMullions(grp, w, d, h, yCenter, mat, spacing = 0.62) {
    const t = 0.032;
    const protrude = 0.022;
    const gFB = new THREE.BoxGeometry(t, h, protrude * 2);
    const gLR = new THREE.BoxGeometry(protrude * 2, h, t);
    const nx = Math.max(3, Math.round(w / spacing));
    for (let i = 0; i <= nx; i++) {
      const x = -w * 0.5 + (w / nx) * i;
      const mf = new THREE.Mesh(gFB, mat);
      mf.position.set(x, yCenter, d * 0.5 + protrude * 0.4);
      const mb = new THREE.Mesh(gFB, mat);
      mb.position.set(x, yCenter, -d * 0.5 - protrude * 0.4);
      grp.add(mf, mb);
    }
    const nz = Math.max(3, Math.round(d / spacing));
    for (let j = 1; j < nz; j++) {
      const z = -d * 0.5 + (d / nz) * j;
      const ml = new THREE.Mesh(gLR, mat);
      ml.position.set(-w * 0.5 - protrude * 0.4, yCenter, z);
      const mr = new THREE.Mesh(gLR, mat);
      mr.position.set(w * 0.5 + protrude * 0.4, yCenter, z);
      grp.add(ml, mr);
    }
  }

  function buildFloorStack(grp, opts) {
    const { w, d, h, count, slabH, glassMat, slabMat, mulMat, edgeMat, addTopSlab } = opts;
    const n = Math.max(1, count);
    const f2f = h / n;
    const glassH = Math.max(0.08, f2f - slabH);
    const glassW = w - 0.14;
    const glassD = d - 0.14;
    const slabGeo = new THREE.BoxGeometry(w, slabH, d);
    const glassGeo = new THREE.BoxGeometry(glassW, glassH, glassD);
    const startY = -h * 0.5;

    for (let i = 0; i < n; i++) {
      const ySlab = startY + i * f2f + slabH * 0.5;
      const slab = new THREE.Mesh(slabGeo, slabMat);
      slab.position.y = ySlab;
      addEdges(slab, edgeMat);
      grp.add(slab);

      const glass = new THREE.Mesh(glassGeo, glassMat);
      glass.position.y = startY + i * f2f + slabH + glassH * 0.5;
      grp.add(glass);
    }
    if (addTopSlab) {
      const topSlab = new THREE.Mesh(slabGeo, slabMat);
      topSlab.position.y = h * 0.5 - slabH * 0.5;
      addEdges(topSlab, edgeMat);
      grp.add(topSlab);
    }
    addMullions(grp, glassW, glassD, h, 0, mulMat, 0.58);
  }

  function disposeGroup(group) {
    const geometries = new Set();
    const materials = new Set();
    group.traverse((obj) => {
      if (obj.geometry) geometries.add(obj.geometry);
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => materials.add(m));
        else materials.add(obj.material);
      }
    });
    const sharedSet = new Set(Object.values(mats));
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => { if (!sharedSet.has(m)) m.dispose(); });
    while (group.children.length) group.remove(group.children[0]);
  }

  function computeAutoDist(bounds, aspect) {
    const cx = (bounds.minX + bounds.maxX) * 0.5;
    const cy = (bounds.minY + bounds.maxY) * 0.5;
    const cz = (bounds.minZ + bounds.maxZ) * 0.5;
    const sx = bounds.maxX - bounds.minX;
    const sy = bounds.maxY - bounds.minY;
    const sz = bounds.maxZ - bounds.minZ;
    const radius = Math.hypot(sx * 0.5, sy * 0.5, sz * 0.5);
    const vfovRad = (camera.fov * Math.PI) / 180;
    const hfovRad = 2 * Math.atan(Math.tan(vfovRad * 0.5) * Math.max(0.65, aspect));
    const minHalfFov = Math.min(vfovRad * 0.5, hfovRad * 0.5);
    // Margin tuned so tower + site plinth + basement sit cleanly with breathing room
    const dVert = (sy * 0.62) / Math.tan(vfovRad * 0.5);
    const dHoriz = (Math.hypot(sx, sz) * 0.48) / Math.tan(hfovRad * 0.5);
    const dSphere = (radius * 0.94) / Math.sin(minHalfFov);
    return {
      dist: Math.max(17.0, Math.min(54, Math.max(dVert, dHoriz, dSphere * 0.92) * 1.24)),
      centerY: cy,
      centerX: cx,
      centerZ: cz
    };
  }

  function buildModel(rawParams) {
    const p = Object.assign({}, DEFAULT_PARAMS, rawParams || {});
    lastParams = p;
    lastRuleOk = (p.farPass !== false) && (p.fireLoopOk !== false);

    disposeGroup(modelRoot);
    tiers = [];
    pickMeshes = [];

    const metaList = makeTierMeta(p);
    const floors = Math.max(4, Math.round(Number(p.floors) || 32));
    const podF = Math.max(1, Math.min(floors - 2, Math.round(Number(p.podiumFloors) || 4)));
    const twrF = Math.max(1, Math.round(Number(p.towerFloors) || (floors - podF)));
    const baseLvls = Number.isFinite(Number(p.baseLvls)) ? Math.max(0, Math.round(Number(p.baseLvls))) : 2;
    const cutDepth = baseLvls > 0 ? Math.max(4.0, Number(p.cutDepth) || (baseLvls * 3.9 + 1.4)) : 0;

    // 1 unit = 10 meters
    const S = 0.1;
    const plotSide = Math.max(6.8, Math.min(13.0, Math.sqrt(Number(p.plot) || 10450) * S));
    const plotW = plotSide * 1.09;
    const plotD = plotSide * 0.92;

    const baseArea = Number(p.baseAreaPerLvl) || (Number(p.plot) || 10450) * 0.78;
    const baseSide = Math.max(4.8, Math.min(plotSide * 0.92, Math.sqrt(baseArea) * S));
    const baseW = Math.min(plotW - 0.35, baseSide * 1.08);
    const baseD = Math.min(plotD - 0.35, baseSide * 0.92);
    const baseH = baseLvls > 0 ? Math.max(0.45, cutDepth * S) : 0.16;

    const podH = Math.max(0.92, (Number(p.podiumH) || podF * 4.8) * S);
    const podSide = Math.max(3.6, Math.min(plotSide * 0.78, Math.sqrt(Number(p.podiumPlate) || 3178) * S));
    const podW = Math.min(plotW - 1.25, podSide * 1.14);
    const podD = Math.min(plotD - 1.25, podSide * 0.88);

    const twrSide = Math.max(2.3, Math.min(5.6, Math.sqrt(Number(p.plate) || 1550) * S * 1.05));
    const twrW = Math.min(podW - 0.45, twrSide * 1.20);
    const twrD = Math.min(podD - 0.35, twrSide * 0.84);

    const hasTransfer = floors >= 14;
    const hasSky = twrF >= 14;
    const xferH = hasTransfer ? 0.50 : 0.22;
    const skyH = hasSky ? 0.56 : 0.28;
    const totalH = Math.max(podH + xferH + skyH + 1.4, (Number(p.heightCrown) || 137.4) * S);
    const remTwrH = Math.max(1.2, totalH - podH - xferH - skyH - 0.28);
    const lowH = hasSky ? remTwrH * 0.44 : remTwrH * 0.55;
    const highH = Math.max(0.8, remTwrH - lowH);
    const lowFloors = Math.max(2, Math.round(twrF * (lowH / remTwrH)));
    const highFloors = Math.max(2, twrF - lowFloors);

    const y0 = baseLvls > 0 ? -baseH * 0.5 - 0.04 : -0.10;
    const y1 = podH * 0.5;
    const y2 = podH + xferH * 0.5;
    const y3 = podH + xferH + lowH * 0.5;
    const y4 = podH + xferH + lowH + skyH * 0.5;
    const y5 = podH + xferH + lowH + skyH + highH * 0.5;

    // --- Ground Context: Drafting Site Plinth, Road, Fire-Tender Loop, Ghost Neighbors ---
    const contextGrp = new THREE.Group();
    const plinth = new THREE.Mesh(new THREE.PlaneGeometry(plotW, plotD), mats.plinth);
    plinth.rotation.x = -Math.PI / 2;
    plinth.position.y = 0.005;
    contextGrp.add(plinth);

    // Crisp plinth border frame
    const pBorder = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-plotW * 0.5, 0.02, -plotD * 0.5),
        new THREE.Vector3(plotW * 0.5, 0.02, -plotD * 0.5),
        new THREE.Vector3(plotW * 0.5, 0.02, plotD * 0.5),
        new THREE.Vector3(-plotW * 0.5, 0.02, plotD * 0.5)
      ]),
      mats.plinthBorder
    );
    contextGrp.add(pBorder);

    // Painted 6.0 m Fire-Tender Access Loop Apron around podium (turns Red if FAR/Loop fails!)
    const laneW = 0.56;
    const loopOuterW = Math.min(plotW - 0.14, podW + laneW * 2 + 0.12);
    const loopOuterD = Math.min(plotD - 0.14, podD + laneW * 2 + 0.12);
    const loopShape = new THREE.Shape();
    loopShape.moveTo(-loopOuterW * 0.5, -loopOuterD * 0.5);
    loopShape.lineTo(loopOuterW * 0.5, -loopOuterD * 0.5);
    loopShape.lineTo(loopOuterW * 0.5, loopOuterD * 0.5);
    loopShape.lineTo(-loopOuterW * 0.5, loopOuterD * 0.5);
    loopShape.closePath();
    const hole = new THREE.Path();
    hole.moveTo(-podW * 0.5 - 0.04, -podD * 0.5 - 0.04);
    hole.lineTo(-podW * 0.5 - 0.04, podD * 0.5 + 0.04);
    hole.lineTo(podW * 0.5 + 0.04, podD * 0.5 + 0.04);
    hole.lineTo(podW * 0.5 + 0.04, -podD * 0.5 - 0.04);
    hole.closePath();
    loopShape.holes.push(hole);
    const loopGeo = new THREE.ShapeGeometry(loopShape);
    const loopMesh = new THREE.Mesh(loopGeo, mats.fireLoop);
    loopMesh.rotation.x = -Math.PI / 2;
    loopMesh.position.y = 0.028;
    contextGrp.add(loopMesh);

    // Miniature stylized Fire Truck on the front fire-tender lane for instant human scale
    const truck = new THREE.Group();
    const tBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.22), mats.fireTruckBody);
    tBody.position.set(0.10, 0.14, 0);
    const tCab = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.20, 0.21), mats.fireTruckCab);
    tCab.position.set(-0.28, 0.13, 0);
    truck.add(tBody, tCab);
    truck.position.set(loopOuterW * 0.22, 0.028, (podD * 0.5 + loopOuterD * 0.5) * 0.5);
    contextGrp.add(truck);

    // Abutting Main Road Strip along +Z front edge with dashed lane line
    const roadDepth = Math.max(1.2, Math.min(2.2, (Number(p.road) || 30) * 0.052));
    const roadW = plotW + 3.4;
    const roadMesh = new THREE.Mesh(new THREE.BoxGeometry(roadW, 0.06, roadDepth), mats.road);
    roadMesh.position.set(0, -0.02, plotD * 0.5 + roadDepth * 0.5 + 0.34);
    const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(roadW, 0.08, 0.36), mats.sidewalk);
    sidewalk.position.set(0, 0.005, plotD * 0.5 + 0.18);
    contextGrp.add(roadMesh, sidewalk);

    const dashCount = Math.floor(roadW / 1.15);
    const dashGeo = new THREE.BoxGeometry(0.52, 0.015, 0.05);
    for (let i = 0; i < dashCount; i++) {
      const dash = new THREE.Mesh(dashGeo, mats.roadDash);
      dash.position.set(-roadW * 0.5 + 0.65 + i * 1.15, 0.016, roadMesh.position.z);
      contextGrp.add(dash);
    }

    // Subtle neighboring ghost context massing blocks (gives urban scale)
    const ghostSpecs = [
      { x: -plotW * 0.5 - 1.9, z: -0.9, w: 2.2, d: 3.1, h: 2.6 },
      { x: -plotW * 0.5 - 1.7, z: 2.3, w: 1.9, d: 1.8, h: 1.5 },
      { x: plotW * 0.5 + 1.85, z: -1.6, w: 2.1, d: 2.6, h: 3.4 }
    ];
    ghostSpecs.forEach((g) => {
      const gm = new THREE.Mesh(new THREE.BoxGeometry(g.w, g.h, g.d), mats.context);
      gm.position.set(g.x, g.h * 0.5, g.z);
      const ge = new THREE.LineSegments(new THREE.EdgesGeometry(gm.geometry), mats.contextEdge);
      gm.add(ge);
      contextGrp.add(gm);
    });

    modelRoot.add(contextGrp);

    // Internal RC Core Spine (exposed clearly when exploded)
    const coreH = podH + xferH + lowH + skyH + highH * 0.96;
    const core = new THREE.Mesh(new THREE.BoxGeometry(twrW * 0.40, coreH, twrD * 0.42), mats.core);
    core.position.set(0, coreH * 0.5, 0);
    modelRoot.add(core);

    // --- TIER 0: Solid Subterranean Basement Volume ---
    const t0Mats = [];
    const grp0 = new THREE.Group();
    grp0.position.set(0, y0, 0);
    const bWallM = tierMat(mats.baseWall, t0Mats);
    const bSlabM = tierMat(mats.baseSlab, t0Mats);
    if (baseLvls > 0) {
      const bBody = new THREE.Mesh(new THREE.BoxGeometry(baseW, baseH, baseD), bWallM);
      addEdges(bBody, mats.slabEdge);
      grp0.add(bBody);
      const bStep = baseH / baseLvls;
      const bSlabGeo = new THREE.BoxGeometry(baseW + 0.08, 0.075, baseD + 0.08);
      for (let i = 0; i <= baseLvls; i++) {
        const s = new THREE.Mesh(bSlabGeo, bSlabM);
        s.position.y = -baseH * 0.5 + i * bStep;
        grp0.add(s);
      }
    } else {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(podW + 0.35, 0.16, podD + 0.35), bSlabM);
      addEdges(pad, mats.slabEdge);
      grp0.add(pad);
    }
    tagPickable(grp0, 0, metaList[0]);
    modelRoot.add(grp0);
    tiers.push({ grp: grp0, idx: 0, baseY: y0, expY: y0 - 1.35, mats: t0Mats, edgeMat: null, meta: metaList[0] });

    // --- TIER 1: Solid Retail Podium with Colonnade & Recessed Glass ---
    const t1Mats = [];
    const grp1 = new THREE.Group();
    grp1.position.set(0, y1, 0);
    const podWallM = tierMat(mats.podiumWall, t1Mats);
    const podGlassM = tierMat(mats.podiumGlass, t1Mats);
    const colM = tierMat(mats.colonnade, t1Mats);
    const pEdgeM = new THREE.LineBasicMaterial({ color: 0x5C6764, transparent: true, opacity: 0.40 });
    buildFloorStack(grp1, {
      w: podW, d: podD, h: podH, count: podF, slabH: 0.095,
      glassMat: podGlassM, slabMat: podWallM, mulMat: colM, edgeMat: pEdgeM, addTopSlab: true
    });
    // Perimeter podium colonnade columns for architectural depth
    const colGeo = new THREE.BoxGeometry(0.11, podH - 0.06, 0.11);
    const colNx = Math.max(4, Math.round(podW / 1.15));
    for (let i = 0; i <= colNx; i++) {
      const cx = -podW * 0.48 + ((podW * 0.96) / colNx) * i;
      const cf = new THREE.Mesh(colGeo, colM);
      cf.position.set(cx, 0, podD * 0.48);
      const cb = new THREE.Mesh(colGeo, colM);
      cb.position.set(cx, 0, -podD * 0.48);
      grp1.add(cf, cb);
    }
    const colNz = Math.max(3, Math.round(podD / 1.15));
    for (let j = 1; j < colNz; j++) {
      const cz = -podD * 0.48 + ((podD * 0.96) / colNz) * j;
      const cl = new THREE.Mesh(colGeo, colM);
      cl.position.set(-podW * 0.48, 0, cz);
      const cr = new THREE.Mesh(colGeo, colM);
      cr.position.set(podW * 0.48, 0, cz);
      grp1.add(cl, cr);
    }
    tagPickable(grp1, 1, metaList[1]);
    modelRoot.add(grp1);
    tiers.push({ grp: grp1, idx: 1, baseY: y1, expY: y1 + 0.15, mats: t1Mats, edgeMat: pEdgeM, meta: metaList[1] });

    // --- TIER 2: Structural Transfer & Refuge Deck with Diagonal Trusses ---
    const t2Mats = [];
    const grp2 = new THREE.Group();
    grp2.position.set(0, y2, 0);
    const xferM = tierMat(mats.transfer, t2Mats);
    const trussM = tierMat(mats.trussSteel, t2Mats);
    const xferEdgeM = new THREE.LineBasicMaterial({ color: 0x4A3214, transparent: true, opacity: 0.55 });
    const xferBody = new THREE.Mesh(new THREE.BoxGeometry(twrW + 0.12, xferH, twrD + 0.12), xferM);
    addEdges(xferBody, xferEdgeM);
    grp2.add(xferBody);
    const capGeo = new THREE.BoxGeometry(twrW + 0.22, 0.06, twrD + 0.22);
    const xTop = new THREE.Mesh(capGeo, trussM);
    xTop.position.y = xferH * 0.5 - 0.03;
    const xBot = new THREE.Mesh(capGeo, trussM);
    xBot.position.y = -xferH * 0.5 + 0.03;
    grp2.add(xTop, xBot);
    if (hasTransfer) {
      addCrossBracing(grp2, twrW + 0.12, twrD + 0.12, xferH, trussM, 0.025);
    }
    tagPickable(grp2, 2, metaList[2]);
    modelRoot.add(grp2);
    tiers.push({ grp: grp2, idx: 2, baseY: y2, expY: y2 + 1.05, mats: t2Mats, edgeMat: xferEdgeM, meta: metaList[2] });

    // --- TIER 3: Lower Tower Floors (Solid Floor Plates + Tinted Glass + Slim Mullions) ---
    const t3Mats = [];
    const grp3 = new THREE.Group();
    grp3.position.set(0, y3, 0);
    const lSlabM = tierMat(mats.slab, t3Mats);
    const lGlassM = tierMat(mats.glass, t3Mats);
    const lMulM = tierMat(mats.mullion, t3Mats);
    const lEdgeM = new THREE.LineBasicMaterial({ color: 0x5A6A67, transparent: true, opacity: 0.20 });
    buildFloorStack(grp3, {
      w: twrW, d: twrD, h: lowH, count: Math.min(18, lowFloors), slabH: 0.068,
      glassMat: lGlassM, slabMat: lSlabM, mulMat: lMulM, edgeMat: lEdgeM, addTopSlab: false
    });
    tagPickable(grp3, 3, metaList[3]);
    modelRoot.add(grp3);
    tiers.push({ grp: grp3, idx: 3, baseY: y3, expY: y3 + 1.95, mats: t3Mats, edgeMat: lEdgeM, meta: metaList[3] });

    // --- TIER 4: Recessed Sky Lobby & Outrigger Wind-Brace Band ---
    const t4Mats = [];
    const grp4 = new THREE.Group();
    grp4.position.set(0, y4, 0);
    const sBandM = tierMat(mats.skyBand, t4Mats);
    const sGlassM = tierMat(mats.skyGlass, t4Mats);
    const sOutM = tierMat(mats.outrigger, t4Mats);
    const sEdgeM = new THREE.LineBasicMaterial({ color: 0x0F5C54, transparent: true, opacity: 0.60 });
    const skyCore = new THREE.Mesh(new THREE.BoxGeometry(twrW * 0.88, skyH - 0.12, twrD * 0.88), sGlassM);
    grp4.add(skyCore);
    const skyRimGeo = new THREE.BoxGeometry(twrW + 0.06, 0.08, twrD + 0.06);
    const skyBot = new THREE.Mesh(skyRimGeo, sBandM);
    skyBot.position.y = -skyH * 0.5 + 0.04;
    addEdges(skyBot, sEdgeM);
    const skyTop = new THREE.Mesh(skyRimGeo, sBandM);
    skyTop.position.y = skyH * 0.5 - 0.04;
    addEdges(skyTop, sEdgeM);
    grp4.add(skyBot, skyTop);
    if (hasSky) {
      addCrossBracing(grp4, twrW * 0.90, twrD * 0.90, skyH - 0.08, sOutM, 0.03);
    }
    tagPickable(grp4, 4, metaList[4]);
    modelRoot.add(grp4);
    tiers.push({ grp: grp4, idx: 4, baseY: y4, expY: y4 + 3.05, mats: t4Mats, edgeMat: sEdgeM, meta: metaList[4] });

    // --- TIER 5: Stepped Upper Tower & Architectural Roof Crown ---
    const t5Mats = [];
    const grp5 = new THREE.Group();
    const upW = twrW * 0.84;
    const upD = twrD * 0.94;
    const upOffsetX = twrW * 0.07;
    grp5.position.set(upOffsetX, y5, 0);
    const uSlabM = tierMat(mats.slab, t5Mats);
    const uGlassM = tierMat(mats.glassTop, t5Mats);
    const uMulM = tierMat(mats.mullion, t5Mats);
    const uCrownM = tierMat(mats.crown, t5Mats);
    const uSolarM = tierMat(mats.solar, t5Mats);
    const uEdgeM = new THREE.LineBasicMaterial({ color: 0x52615F, transparent: true, opacity: 0.22 });
    buildFloorStack(grp5, {
      w: upW, d: upD, h: highH, count: Math.min(20, highFloors), slabH: 0.068,
      glassMat: uGlassM, slabMat: uSlabM, mulMat: uMulM, edgeMat: uEdgeM, addTopSlab: true
    });

    // Crisp parapet crown framing the roof edge
    const parH = 0.22;
    const parT = 0.08;
    const parY = highH * 0.5 + parH * 0.5;
    const pFB = new THREE.BoxGeometry(upW + 0.04, parH, parT);
    const pLR = new THREE.BoxGeometry(parT, parH, upD + 0.04);
    const pF = new THREE.Mesh(pFB, uCrownM); pF.position.set(0, parY, upD * 0.5 - parT * 0.25);
    const pB = new THREE.Mesh(pFB, uCrownM); pB.position.set(0, parY, -upD * 0.5 + parT * 0.25);
    const pL = new THREE.Mesh(pLR, uCrownM); pL.position.set(-upW * 0.5 + parT * 0.25, parY, 0);
    const pR = new THREE.Mesh(pLR, uCrownM); pR.position.set(upW * 0.5 - parT * 0.25, parY, 0);
    grp5.add(pF, pB, pL, pR);

    // Rooftop mechanical core overrun + tilted PV solar panel strips
    const mech = new THREE.Mesh(new THREE.BoxGeometry(upW * 0.36, 0.38, upD * 0.38), uCrownM);
    mech.position.set(-upW * 0.14, highH * 0.5 + 0.19, -upD * 0.10);
    addEdges(mech, uEdgeM);
    grp5.add(mech);
    const pvGeo = new THREE.BoxGeometry(upW * 0.26, 0.03, upD * 0.24);
    const pv1 = new THREE.Mesh(pvGeo, uSolarM);
    pv1.position.set(upW * 0.22, highH * 0.5 + 0.09, upD * 0.16);
    pv1.rotation.x = 0.22;
    const pv2 = new THREE.Mesh(pvGeo, uSolarM);
    pv2.position.set(upW * 0.22, highH * 0.5 + 0.09, -upD * 0.18);
    pv2.rotation.x = 0.22;
    grp5.add(pv1, pv2);

    tagPickable(grp5, 5, metaList[5]);
    modelRoot.add(grp5);
    tiers.push({ grp: grp5, idx: 5, baseY: y5, expY: y5 + 4.15, mats: t5Mats, edgeMat: uEdgeM, meta: metaList[5] });

    // Auto-frame camera based on exact model bounding box
    const minY = baseLvls > 0 ? -baseH - 0.35 : -0.35;
    const maxY = y5 + highH * 0.5 + 0.72;
    const auto = computeAutoDist({
      minX: -plotW * 0.54, maxX: plotW * 0.54,
      minY, maxY,
      minZ: -plotD * 0.54, maxZ: plotD * 0.58 + roadDepth * 0.95
    }, (stage.clientWidth || w0) / Math.max(200, stage.clientHeight || h0));
    baseAutoDist = auto.dist;
    targetDist = explodeTarget > 0.5 ? baseAutoDist * 1.32 : baseAutoDist;
    targetY = auto.centerY;
    currentTargetX = 0;
    currentTargetZ = 0.25;
    target.set(currentTargetX, targetY, currentTargetZ);

    syncThemeMaterials();
  }

  function syncThemeMaterials() {
    isDarkTheme = document.documentElement.getAttribute("data-theme") === "dark";
    mats.plinth.color.setHex(isDarkTheme ? 0x242D30 : 0xD9DFDC);
    mats.plinth.opacity = isDarkTheme ? 0.52 : 0.56;
    mats.plinthBorder.color.setHex(isDarkTheme ? 0x7A8B88 : 0x5E6C69);
    mats.road.color.setHex(isDarkTheme ? 0x1A2022 : 0x4A5355);
    mats.sidewalk.color.setHex(isDarkTheme ? 0x2F383B : 0xC8CFCB);
    mats.context.color.setHex(isDarkTheme ? 0x4C595D : 0xB8C2BF);
    mats.context.opacity = isDarkTheme ? 0.28 : 0.30;
    mats.fireLoop.color.setHex(!lastRuleOk ? 0xB42318 : (isDarkTheme ? 0x2FA697 : 0x0F5C54));
    mats.core.color.setHex(isDarkTheme ? 0x236E65 : 0x154C46);
    tiers.forEach((t) => {
      if (t.edgeMat) {
        t.edgeMat.color.setHex(isDarkTheme ? 0x9BB0AC : 0x52615E);
      }
    });
  }

  buildModel(lastParams);
  window.updateThreeHero = (p) => buildModel(p);
  window.highlightThreeStratum = (idx) => { selectedIdx = idx; };

  new MutationObserver(syncThemeMaterials).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const tipEl = document.getElementById("strataTooltip") || document.getElementById("isoHoverTip");
  const tipTitle = document.getElementById("tooltipTitle") || document.getElementById("isoHoverTitle");
  const tipMeta = document.getElementById("tooltipMeta") || document.getElementById("isoHoverSub");

  const expBtn = document.getElementById("explodeBtn");
  if (expBtn) {
    expBtn.addEventListener("click", () => {
      explodeTarget = explodeTarget > 0.5 ? 0 : 1;
      targetDist = explodeTarget > 0.5 ? baseAutoDist * 1.32 : baseAutoDist;
    });
  }
  const flatBtn = document.getElementById("flatBtn");
  if (flatBtn) {
    flatBtn.addEventListener("click", () => {
      const top = targetPitch < 1.05;
      targetPitch = top ? 1.42 : 0.34;
      targetYaw = top ? 0.0 : -0.68;
    });
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-9, -9);
  const dom = renderer.domElement;

  dom.addEventListener("contextmenu", (e) => e.preventDefault());
  dom.addEventListener("pointerdown", (e) => {
    dragging = true;
    dragPan = (e.button === 2 || e.button === 1 || e.shiftKey);
    lastX = downX = e.clientX;
    lastY = downY = e.clientY;
    dom.style.cursor = "grabbing";
  });

  window.addEventListener("pointerup", () => {
    dragging = false;
    dragPan = false;
    dom.style.cursor = hoveredIdx >= 0 ? "pointer" : "grab";
  });

  dom.addEventListener("pointermove", (e) => {
    const rect = dom.getBoundingClientRect();
    if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (dragPan) {
        const panScale = dist * 0.0014;
        currentTargetX -= (dx * Math.cos(yaw)) * panScale;
        currentTargetZ += (dx * Math.sin(yaw)) * panScale;
        targetY = Math.max(-1.0, Math.min(18.0, targetY + dy * panScale));
      } else {
        targetYaw -= dx * 0.008;
        targetPitch = Math.max(-0.18, Math.min(1.50, targetPitch + dy * 0.006));
      }
      lastX = e.clientX;
      lastY = e.clientY;
    }

    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(pickMeshes, false);

    if (hits.length > 0 && hits[0].object.userData && hits[0].object.userData.meta) {
      const sp = hits[0].object.userData.meta;
      hoveredIdx = sp.idx;
      dom.style.cursor = dragging ? "grabbing" : "pointer";
      if (tipEl && tipTitle && tipMeta) {
        tipTitle.textContent = sp.title;
        tipMeta.textContent = sp.sub;
        tipEl.classList.add("visible");
      }
    } else {
      hoveredIdx = -1;
      dom.style.cursor = dragging ? "grabbing" : "grab";
      if (tipEl) tipEl.classList.remove("visible");
    }
  });

  dom.addEventListener("pointerleave", () => {
    hoveredIdx = -1;
    if (tipEl) tipEl.classList.remove("visible");
  });

  dom.addEventListener("click", (e) => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
    if (hoveredIdx >= 0) {
      selectedIdx = hoveredIdx;
      if (typeof window.selectStratum === "function") {
        window.selectStratum(hoveredIdx);
      } else if (tipEl && tipTitle && tipMeta) {
        const tier = tiers.find((t) => t.idx === hoveredIdx);
        if (tier && tier.meta) {
          tipTitle.textContent = tier.meta.title;
          tipMeta.textContent = tier.meta.sub;
          tipEl.classList.add("visible");
        }
      }
    }
  });

  dom.addEventListener("wheel", (e) => {
    e.preventDefault();
    targetDist = Math.max(10, Math.min(54, targetDist + e.deltaY * 0.018));
  }, { passive: false });

  function onResize() {
    const rw = Math.max(260, stage.clientWidth || 460);
    const rh = Math.max(260, stage.clientHeight || 360);
    camera.aspect = rw / rh;
    camera.updateProjectionMatrix();
    renderer.setSize(rw, rh, false);
  }
  window.addEventListener("resize", onResize);
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(onResize).observe(stage);
  }
  dom.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    cssStack.style.display = "";
  });
  dom.addEventListener("webglcontextrestored", () => {
    cssStack.style.display = "none";
    onResize();
  });

  // Initial snap so first frame is already cleanly framed with zero zoom jump
  dist = targetDist;
  target.set(currentTargetX, targetY, currentTargetZ);

  const emissiveHover = new THREE.Color(isDarkTheme ? 0x2FA697 : 0x0F5C54);
  const emissiveSelect = new THREE.Color(0x9A6B2F);
  const emissiveNone = new THREE.Color(0x000000);

  function tick() {
    requestAnimationFrame(tick);
    if (document.hidden) return;
    if (!reduced && !dragging && hoveredIdx < 0) {
      targetYaw += 0.0014;
    }
    yaw += (targetYaw - yaw) * 0.12;
    pitch += (targetPitch - pitch) * 0.12;
    dist += (targetDist - dist) * 0.12;
    explodeCur += (explodeTarget - explodeCur) * 0.14;

    target.x += (currentTargetX - target.x) * 0.12;
    target.y += ((targetY + explodeCur * 1.25) - target.y) * 0.12;
    target.z += (currentTargetZ - target.z) * 0.12;

    emissiveHover.setHex(isDarkTheme ? 0x2FA697 : 0x0F5C54);

    tiers.forEach((t) => {
      t.grp.position.y = t.baseY + (t.expY - t.baseY) * explodeCur;
      const isHov = hoveredIdx === t.idx;
      const isSel = selectedIdx === t.idx;
      const targetCol = isHov ? emissiveHover : (isSel ? emissiveSelect : emissiveNone);
      const targetInt = isHov ? 0.34 : (isSel ? 0.16 : 0.0);
      t.mats.forEach((m) => {
        if (m.emissive) {
          m.emissive.copy(targetCol);
          m.emissiveIntensity = targetInt;
        }
      });
    });

    const cy = Math.cos(pitch);
    camera.position.set(
      target.x + dist * cy * Math.sin(yaw),
      target.y + dist * Math.sin(pitch),
      target.z + dist * cy * Math.cos(yaw)
    );
    camera.lookAt(target);
    renderer.render(scene, camera);
  }
  tick();
}

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", initThreeHero);
} else {
  initThreeHero();
}
