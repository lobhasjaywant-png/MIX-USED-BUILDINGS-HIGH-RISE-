/* Three.js WebGL Studio Architectural Maquette Hero for Strata India
 * Shared by index.html and calculator.html (graceful fallback to CSS #isoStack if offline).
 * Aesthetic: Autodesk Forma × Rhino Technical × Swiss Architectural Maquette
 * Palette: Architectural Stone (#F4F3EE / #EAE8E0), Obsidian (#0C0E10 / #14171A),
 *          Patina Teal (#0F5C54 / #2FA697), Architectural Brass (#9A6628 / #D4A15A).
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
      sub: `Wide, tall street-level floors for shops, lobbies & cafes. The ${fireOk ? "teal" : "red"} perimeter ring marks the required 6 m fire-truck road around the building.`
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

/* Lightweight procedural CanvasTextures for studio maquette realism */
function createProceduralTextures(THREE) {
  function makeCurtainWallTex(darkMode, upperTier) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");

    // Base glazing gradient (sky reflection top-to-bottom)
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    if (darkMode) {
      grad.addColorStop(0, upperTier ? "#1D3236" : "#22393D");
      grad.addColorStop(0.55, upperTier ? "#162629" : "#1B2E32");
      grad.addColorStop(1, "#111D20");
    } else {
      grad.addColorStop(0, upperTier ? "#5A848A" : "#679196");
      grad.addColorStop(0.5, upperTier ? "#426970" : "#4E787E");
      grad.addColorStop(1, upperTier ? "#325359" : "#3B6066");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle interior architectural bays & dark-mode warm floor luminescence
    const cols = 8;
    const colW = 256 / cols;
    for (let i = 0; i < cols; i++) {
      const seed = (i * 37 + (upperTier ? 13 : 5)) % 11;
      if (darkMode) {
        if (seed < 6) {
          const glowAlpha = seed < 2 ? 0.44 : (seed < 4 ? 0.28 : 0.16);
          const wg = ctx.createLinearGradient(0, 40, 0, 212);
          wg.addColorStop(0, `rgba(255, 232, 188, ${glowAlpha * 0.55})`);
          wg.addColorStop(0.52, `rgba(250, 212, 152, ${glowAlpha})`);
          wg.addColorStop(1, `rgba(222, 170, 98, ${glowAlpha * 0.62})`);
          ctx.fillStyle = wg;
          ctx.fillRect(i * colW + 3, 40, colW - 6, 172);
        }
      } else {
        // Soft architectural sky/interior variation in daylight
        const tint = seed % 3 === 0 ? "rgba(244, 243, 238, 0.12)" : "rgba(17, 25, 26, 0.08)";
        ctx.fillStyle = tint;
        ctx.fillRect(i * colW + 2, 34, colW - 4, 180);
      }
      // Fine anodized vertical mullion line
      ctx.fillStyle = darkMode ? "rgba(12, 16, 18, 0.72)" : "rgba(32, 46, 48, 0.52)";
      ctx.fillRect(Math.round(i * colW), 0, 2, 256);
    }

    // Horizontal transom & spandrel band
    ctx.fillStyle = darkMode ? "rgba(18, 24, 27, 0.84)" : "rgba(38, 55, 58, 0.62)";
    ctx.fillRect(0, 0, 256, 36);
    ctx.fillRect(0, 214, 256, 42);
    ctx.fillStyle = darkMode ? "rgba(148, 176, 172, 0.16)" : "rgba(244, 243, 238, 0.22)";
    ctx.fillRect(0, 36, 256, 3);
    ctx.fillRect(0, 124, 256, 2);

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  function makeStoneTex(darkMode, warmPodium) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");

    if (darkMode) {
      ctx.fillStyle = warmPodium ? "#4D4840" : "#4A5258";
    } else {
      ctx.fillStyle = warmPodium ? "#E1DBCE" : "#ECEAE3";
    }
    ctx.fillRect(0, 0, 256, 256);

    // Subtle travertine / limestone horizontal veining & mineral speckle
    for (let y = 0; y < 256; y += 8) {
      const v = ((y * 19) % 17) / 17;
      ctx.fillStyle = darkMode
        ? `rgba(255, 252, 244, ${0.015 + v * 0.025})`
        : `rgba(82, 76, 64, ${0.02 + v * 0.035})`;
      ctx.fillRect(0, y, 256, 2);
    }
    for (let i = 0; i < 420; i++) {
      const x = (i * 73) % 256;
      const y = (i * 139) % 256;
      const w = 2 + (i % 6);
      ctx.fillStyle = darkMode
        ? (i % 2 === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.08)")
        : (i % 2 === 0 ? "rgba(255,255,255,0.22)" : "rgba(56,52,44,0.05)");
      ctx.fillRect(x, y, w, 1.5);
    }
    // Crisp architectural ashlar panel joints
    ctx.strokeStyle = darkMode ? "rgba(12, 14, 16, 0.35)" : "rgba(110, 104, 92, 0.16)";
    ctx.lineWidth = 1;
    for (let y = 64; y < 256; y += 64) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
    }
    for (let x = 64; x < 256; x += 64) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 256); ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  function makeAsphaltTex(darkMode) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 128;
    const ctx = c.getContext("2d");

    ctx.fillStyle = darkMode ? "#1A1E22" : "#404547";
    ctx.fillRect(0, 0, 512, 128);

    // Fine mineral aggregate speckle
    for (let i = 0; i < 1600; i++) {
      const x = (i * 97) % 512;
      const y = (i * 53) % 128;
      ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.12)";
      ctx.fillRect(x, y, 2, 2);
    }

    // Crisp shoulder edge lines
    ctx.fillStyle = darkMode ? "rgba(242, 241, 236, 0.24)" : "rgba(244, 243, 238, 0.42)";
    ctx.fillRect(0, 10, 512, 3);
    ctx.fillRect(0, 115, 512, 3);

    // Crisp dashed lane centerline
    ctx.fillStyle = darkMode ? "rgba(242, 241, 236, 0.56)" : "rgba(244, 243, 238, 0.82)";
    for (let x = 18; x < 512; x += 64) {
      ctx.fillRect(x, 61, 32, 6);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.repeat.set(2.5, 1);
    if ("colorSpace" in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  return {
    glassLight: makeCurtainWallTex(false, false),
    glassTopLight: makeCurtainWallTex(false, true),
    glassDark: makeCurtainWallTex(true, false),
    glassTopDark: makeCurtainWallTex(true, true),
    slabLight: makeStoneTex(false, false),
    podiumLight: makeStoneTex(false, true),
    slabDark: makeStoneTex(true, false),
    podiumDark: makeStoneTex(true, true),
    roadLight: makeAsphaltTex(false),
    roadDark: makeAsphaltTex(true)
  };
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
  const h0 = Math.max(280, stage.clientHeight || 420);
  renderer.setPixelRatio(dpr);
  renderer.setSize(w0, h0, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  if ("outputColorSpace" in renderer && THREE.SRGBColorSpace) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }
  if ("toneMapping" in renderer && THREE.ACESFilmicToneMapping) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
  }
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none;z-index:2;";

  cssStack.style.display = "none";
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  // Horizon fog matching matte drafting-stone / obsidian stage plate
  const stageFog = new THREE.Fog(0xEAE8E0, 38, 86);
  scene.fog = stageFog;

  const camera = new THREE.PerspectiveCamera(31, w0 / h0, 0.2, 220);
  const target = new THREE.Vector3(0, 5.5, 0);

  // Museum architectural studio lighting + soft PCF ground contact shadows
  const hemi = new THREE.HemisphereLight(0xFAF9F5, 0x8D9490, 0.96);
  const key = new THREE.DirectionalLight(0xFFFBF2, 1.52);
  key.position.set(16, 28, 17);
  key.castShadow = true;
  key.shadow.mapSize.width = 1024;
  key.shadow.mapSize.height = 1024;
  key.shadow.camera.near = 6;
  key.shadow.camera.far = 75;
  const sc = 15;
  key.shadow.camera.left = -sc;
  key.shadow.camera.right = sc;
  key.shadow.camera.top = sc;
  key.shadow.camera.bottom = -sc;
  key.shadow.bias = -0.0005;
  key.shadow.normalBias = 0.025;

  const fill = new THREE.DirectionalLight(0xCCE0DD, 0.60);
  fill.position.set(-18, 14, -12);
  const rim = new THREE.DirectionalLight(0xF4F3EE, 0.42);
  rim.position.set(-4, 18, -22);
  scene.add(hemi, key, fill, rim);

  // Soft studio contact shadow plane beneath the maquette
  const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.17 });
  const shadowPlane = new THREE.Mesh(new THREE.PlaneGeometry(54, 54), shadowPlaneMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = -0.012;
  shadowPlane.receiveShadow = true;
  scene.add(shadowPlane);

  const textures = createProceduralTextures(THREE);

  // Dynamic model root rebuilt cleanly when live tower params change
  const modelRoot = new THREE.Group();
  scene.add(modelRoot);

  // Shared materials (Architectural Stone, Patina Teal & Brass — solid, matte, razor-sharp)
  const mats = {
    slab: new THREE.MeshStandardMaterial({ color: 0xFFFFFF, map: textures.slabLight, roughness: 0.78, metalness: 0.03 }),
    slabEdge: new THREE.LineBasicMaterial({ color: 0x2A3230, transparent: true, opacity: 0.26 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xFFFFFF, map: textures.glassLight, roughness: 0.22, metalness: 0.34 }),
    glassTop: new THREE.MeshStandardMaterial({ color: 0xFFFFFF, map: textures.glassTopLight, roughness: 0.20, metalness: 0.40 }),
    mullion: new THREE.MeshStandardMaterial({ color: 0x263234, roughness: 0.52, metalness: 0.32 }),
    podiumWall: new THREE.MeshStandardMaterial({ color: 0xFFFFFF, map: textures.podiumLight, roughness: 0.82, metalness: 0.02 }),
    podiumGlass: new THREE.MeshStandardMaterial({ color: 0xFFFFFF, map: textures.glassTopLight, roughness: 0.24, metalness: 0.36 }),
    colonnade: new THREE.MeshStandardMaterial({ color: 0xF2EFE8, roughness: 0.72, metalness: 0.04 }),
    transfer: new THREE.MeshStandardMaterial({ color: 0x9A6628, roughness: 0.44, metalness: 0.38 }),
    trussSteel: new THREE.MeshStandardMaterial({ color: 0x3D2912, roughness: 0.40, metalness: 0.56 }),
    skyBand: new THREE.MeshStandardMaterial({ color: 0x0F5C54, roughness: 0.38, metalness: 0.24 }),
    skyGlass: new THREE.MeshStandardMaterial({ color: 0x132C2A, roughness: 0.22, metalness: 0.44 }),
    outrigger: new THREE.MeshStandardMaterial({ color: 0xD4A15A, roughness: 0.36, metalness: 0.56 }),
    crown: new THREE.MeshStandardMaterial({ color: 0xDAD7CE, roughness: 0.66, metalness: 0.10 }),
    solar: new THREE.MeshStandardMaterial({ color: 0x1A3433, roughness: 0.24, metalness: 0.62 }),
    baseWall: new THREE.MeshStandardMaterial({ color: 0x525A5D, roughness: 0.86, metalness: 0.05 }),
    baseSlab: new THREE.MeshStandardMaterial({ color: 0x7A8386, roughness: 0.80, metalness: 0.05 }),
    core: new THREE.MeshStandardMaterial({ color: 0x0F5C54, roughness: 0.64, metalness: 0.10 }),
    plinth: new THREE.MeshStandardMaterial({ color: 0xDCD9CE, roughness: 0.94, metalness: 0.0 }),
    plinthBorder: new THREE.LineBasicMaterial({ color: 0x575C5A, transparent: true, opacity: 0.68 }),
    road: new THREE.MeshStandardMaterial({ color: 0xFFFFFF, map: textures.roadLight, roughness: 0.92, metalness: 0.0 }),
    sidewalk: new THREE.MeshStandardMaterial({ color: 0xCECAC0, roughness: 0.90, metalness: 0.0 }),
    fireLoop: new THREE.MeshStandardMaterial({ color: 0x0F5C54, roughness: 0.68, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }),
    fireTruckBody: new THREE.MeshStandardMaterial({ color: 0xB42318, roughness: 0.36, metalness: 0.24 }),
    fireTruckCab: new THREE.MeshStandardMaterial({ color: 0xF4F3EE, roughness: 0.32, metalness: 0.12 }),
    context: new THREE.MeshStandardMaterial({ color: 0xCECBC2, roughness: 0.94, metalness: 0.0, transparent: true, opacity: 0.46, depthWrite: false }),
    contextEdge: new THREE.LineBasicMaterial({ color: 0x6F7370, transparent: true, opacity: 0.36 })
  };

  let isDarkTheme = false;
  let lastRuleOk = true;
  let lastParams = Object.assign({}, DEFAULT_PARAMS, window.__pendingHeroParams || {});

  let tiers = [];
  let pickMeshes = [];
  let hoveredIdx = -1;
  let selectedIdx = 4;

  // Camera framing state
  let yaw = -0.66, pitch = 0.33, dist = 28.5;
  let targetYaw = yaw, targetPitch = pitch, targetDist = dist, baseAutoDist = dist;
  let targetY = 5.5, currentTargetX = 0, currentTargetZ = 0;
  let explodeTarget = 0, explodeCur = 0;
  let dragging = false, dragPan = false, lastX = 0, lastY = 0, downX = 0, downY = 0;

  function tierMat(baseMat, tierMats, keyName) {
    const m = baseMat.clone();
    if (keyName) m.userData.matKey = keyName;
    tierMats.push(m);
    return m;
  }

  function addEdges(mesh, mat, threshold = 18) {
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, threshold), mat);
    e.renderOrder = 2;
    mesh.add(e);
    return e;
  }

  function tagPickable(obj, idx, meta, castShadows = true) {
    obj.traverse((child) => {
      if (child.isMesh) {
        child.userData = { idx, meta };
        if (castShadows) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
        pickMeshes.push(child);
      }
    });
  }

  function addCrossBracing(grp, w, d, h, mat, inset = 0.015) {
    const hw = w * 0.5 + inset;
    const hd = d * 0.5 + inset;
    const diagLen = (segW) => Math.hypot(segW, h * 0.86);
    const barThick = 0.058;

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

  function addMullions(grp, w, d, h, yCenter, mat, spacing = 0.60) {
    const t = 0.030;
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
    // Overall architectural silhouette envelope crease outline
    const envWire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.01, h, d + 0.01)), edgeMat);
    grp.add(envWire);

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
    const dVert = (sy * 0.58) / Math.tan(vfovRad * 0.5);
    const dHoriz = (Math.hypot(sx, sz) * 0.46) / Math.tan(hfovRad * 0.5);
    const dSphere = (radius * 0.90) / Math.sin(minHalfFov);
    return {
      dist: Math.max(16.5, Math.min(52, Math.max(dVert, dHoriz, dSphere * 0.90) * 1.18)),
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

    // --- Ground Context: Architectural Plinth Plate, Asphalt Road, Fire-Tender Loop, Urban Context ---
    const contextGrp = new THREE.Group();
    const plinthPlate = new THREE.Mesh(new THREE.BoxGeometry(plotW, 0.04, plotD), mats.plinth);
    plinthPlate.position.y = -0.01;
    plinthPlate.receiveShadow = true;
    addEdges(plinthPlate, mats.plinthBorder);
    contextGrp.add(plinthPlate);

    // Subtle architectural corner registration crosshairs outside plot corners
    const tick = 0.42;
    const cornerPts = [];
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sz]) => {
      const cx = sx * (plotW * 0.5 + 0.18);
      const cz = sz * (plotD * 0.5 + 0.18);
      cornerPts.push(new THREE.Vector3(cx, 0.02, cz), new THREE.Vector3(cx - sx * tick, 0.02, cz));
      cornerPts.push(new THREE.Vector3(cx, 0.02, cz), new THREE.Vector3(cx, 0.02, cz - sz * tick));
    });
    const cornerTicks = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(cornerPts), mats.plinthBorder);
    contextGrp.add(cornerTicks);

    // Painted 6.0 m Fire-Tender Access Loop Apron around podium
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
    loopMesh.position.y = 0.016;
    loopMesh.receiveShadow = true;
    contextGrp.add(loopMesh);

    // Miniature stylized Fire Truck on front fire-tender lane for instant human scale
    const truck = new THREE.Group();
    const tBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.22, 0.22), mats.fireTruckBody);
    tBody.position.set(0.10, 0.14, 0);
    tBody.castShadow = true;
    const tCab = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.20, 0.21), mats.fireTruckCab);
    tCab.position.set(-0.28, 0.13, 0);
    tCab.castShadow = true;
    truck.add(tBody, tCab);
    truck.position.set(loopOuterW * 0.22, 0.016, (podD * 0.5 + loopOuterD * 0.5) * 0.5);
    contextGrp.add(truck);

    // Textured Asphalt Road Strip along +Z front edge + crisp stone sidewalk
    const roadDepth = Math.max(1.25, Math.min(2.2, (Number(p.road) || 30) * 0.052));
    const roadW = plotW + 4.2;
    const roadMesh = new THREE.Mesh(new THREE.BoxGeometry(roadW, 0.05, roadDepth), mats.road);
    roadMesh.position.set(0, -0.02, plotD * 0.5 + roadDepth * 0.5 + 0.34);
    roadMesh.receiveShadow = true;
    const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(roadW, 0.07, 0.36), mats.sidewalk);
    sidewalk.position.set(0, 0.0, plotD * 0.5 + 0.18);
    sidewalk.receiveShadow = true;
    addEdges(sidewalk, mats.plinthBorder);
    contextGrp.add(roadMesh, sidewalk);

    // Subtle neighboring urban massing blocks with Rhino-style technical wire edges
    const ghostSpecs = [
      { x: -plotW * 0.5 - 2.0, z: -0.9, w: 2.2, d: 3.1, h: 2.7 },
      { x: -plotW * 0.5 - 1.8, z: 2.3, w: 1.9, d: 1.8, h: 1.6 },
      { x: plotW * 0.5 + 1.95, z: -1.5, w: 2.1, d: 2.6, h: 3.5 }
    ];
    ghostSpecs.forEach((g) => {
      const gm = new THREE.Mesh(new THREE.BoxGeometry(g.w, g.h, g.d), mats.context);
      gm.position.set(g.x, g.h * 0.5, g.z);
      addEdges(gm, mats.contextEdge);
      contextGrp.add(gm);
    });

    modelRoot.add(contextGrp);

    // Internal RC Core Spine (exposed clearly when exploded)
    const coreH = podH + xferH + lowH + skyH + highH * 0.96;
    const core = new THREE.Mesh(new THREE.BoxGeometry(twrW * 0.40, coreH, twrD * 0.42), mats.core);
    core.position.set(0, coreH * 0.5, 0);
    addEdges(core, mats.slabEdge);
    modelRoot.add(core);

    // --- TIER 0: Subterranean Basement Volume ---
    const t0Mats = [];
    const grp0 = new THREE.Group();
    grp0.position.set(0, y0, 0);
    const bWallM = tierMat(mats.baseWall, t0Mats, "baseWall");
    const bSlabM = tierMat(mats.baseSlab, t0Mats, "baseSlab");
    const bEdgeM = new THREE.LineBasicMaterial({ color: 0x262D2E, transparent: true, opacity: 0.36 });
    if (baseLvls > 0) {
      const bBody = new THREE.Mesh(new THREE.BoxGeometry(baseW, baseH, baseD), bWallM);
      addEdges(bBody, bEdgeM);
      grp0.add(bBody);
      const bStep = baseH / baseLvls;
      const bSlabGeo = new THREE.BoxGeometry(baseW + 0.08, 0.075, baseD + 0.08);
      for (let i = 0; i <= baseLvls; i++) {
        const s = new THREE.Mesh(bSlabGeo, bSlabM);
        s.position.y = -baseH * 0.5 + i * bStep;
        addEdges(s, bEdgeM);
        grp0.add(s);
      }
    } else {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(podW + 0.35, 0.16, podD + 0.35), bSlabM);
      addEdges(pad, bEdgeM);
      grp0.add(pad);
    }
    tagPickable(grp0, 0, metaList[0], false);
    modelRoot.add(grp0);
    tiers.push({ grp: grp0, idx: 0, baseY: y0, expY: y0 - 1.35, mats: t0Mats, edgeMat: bEdgeM, meta: metaList[0] });

    // --- TIER 1: Retail Podium with Travertine Stone & Architectural Colonnade ---
    const t1Mats = [];
    const grp1 = new THREE.Group();
    grp1.position.set(0, y1, 0);
    const podWallM = tierMat(mats.podiumWall, t1Mats, "podiumWall");
    const podGlassM = tierMat(mats.podiumGlass, t1Mats, "podiumGlass");
    const colM = tierMat(mats.colonnade, t1Mats, "colonnade");
    const pEdgeM = new THREE.LineBasicMaterial({ color: 0x353937, transparent: true, opacity: 0.34 });
    buildFloorStack(grp1, {
      w: podW, d: podD, h: podH, count: podF, slabH: 0.095,
      glassMat: podGlassM, slabMat: podWallM, mulMat: colM, edgeMat: pEdgeM, addTopSlab: true
    });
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
    tagPickable(grp1, 1, metaList[1], true);
    modelRoot.add(grp1);
    tiers.push({ grp: grp1, idx: 1, baseY: y1, expY: y1 + 0.15, mats: t1Mats, edgeMat: pEdgeM, meta: metaList[1] });

    // --- TIER 2: Structural Transfer & Refuge Deck with Diagonal Trusses ---
    const t2Mats = [];
    const grp2 = new THREE.Group();
    grp2.position.set(0, y2, 0);
    const xferM = tierMat(mats.transfer, t2Mats, "transfer");
    const trussM = tierMat(mats.trussSteel, t2Mats, "trussSteel");
    const xferEdgeM = new THREE.LineBasicMaterial({ color: 0x3D2912, transparent: true, opacity: 0.48 });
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
    tagPickable(grp2, 2, metaList[2], true);
    modelRoot.add(grp2);
    tiers.push({ grp: grp2, idx: 2, baseY: y2, expY: y2 + 1.05, mats: t2Mats, edgeMat: xferEdgeM, meta: metaList[2] });

    // --- TIER 3: Lower Tower Floors (Limestone Slabs + Curtain Wall Glass + Mullions) ---
    const t3Mats = [];
    const grp3 = new THREE.Group();
    grp3.position.set(0, y3, 0);
    const lSlabM = tierMat(mats.slab, t3Mats, "slab");
    const lGlassM = tierMat(mats.glass, t3Mats, "glass");
    const lMulM = tierMat(mats.mullion, t3Mats, "mullion");
    const lEdgeM = new THREE.LineBasicMaterial({ color: 0x263231, transparent: true, opacity: 0.28 });
    buildFloorStack(grp3, {
      w: twrW, d: twrD, h: lowH, count: Math.min(18, lowFloors), slabH: 0.068,
      glassMat: lGlassM, slabMat: lSlabM, mulMat: lMulM, edgeMat: lEdgeM, addTopSlab: false
    });
    tagPickable(grp3, 3, metaList[3], true);
    modelRoot.add(grp3);
    tiers.push({ grp: grp3, idx: 3, baseY: y3, expY: y3 + 1.95, mats: t3Mats, edgeMat: lEdgeM, meta: metaList[3] });

    // --- TIER 4: Recessed Sky Lobby & Patina Teal Outrigger Band ---
    const t4Mats = [];
    const grp4 = new THREE.Group();
    grp4.position.set(0, y4, 0);
    const sBandM = tierMat(mats.skyBand, t4Mats, "skyBand");
    const sGlassM = tierMat(mats.skyGlass, t4Mats, "skyGlass");
    const sOutM = tierMat(mats.outrigger, t4Mats, "outrigger");
    const sEdgeM = new THREE.LineBasicMaterial({ color: 0x0F5C54, transparent: true, opacity: 0.56 });
    const skyCore = new THREE.Mesh(new THREE.BoxGeometry(twrW * 0.88, skyH - 0.12, twrD * 0.88), sGlassM);
    addEdges(skyCore, sEdgeM);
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
    tagPickable(grp4, 4, metaList[4], true);
    modelRoot.add(grp4);
    tiers.push({ grp: grp4, idx: 4, baseY: y4, expY: y4 + 3.05, mats: t4Mats, edgeMat: sEdgeM, meta: metaList[4] });

    // --- TIER 5: Stepped Upper Tower & Architectural Roof Crown ---
    const t5Mats = [];
    const grp5 = new THREE.Group();
    const upW = twrW * 0.84;
    const upD = twrD * 0.94;
    const upOffsetX = twrW * 0.07;
    grp5.position.set(upOffsetX, y5, 0);
    const uSlabM = tierMat(mats.slab, t5Mats, "slab");
    const uGlassM = tierMat(mats.glassTop, t5Mats, "glassTop");
    const uMulM = tierMat(mats.mullion, t5Mats, "mullion");
    const uCrownM = tierMat(mats.crown, t5Mats, "crown");
    const uSolarM = tierMat(mats.solar, t5Mats, "solar");
    const uEdgeM = new THREE.LineBasicMaterial({ color: 0x263231, transparent: true, opacity: 0.30 });
    buildFloorStack(grp5, {
      w: upW, d: upD, h: highH, count: Math.min(20, highFloors), slabH: 0.068,
      glassMat: uGlassM, slabMat: uSlabM, mulMat: uMulM, edgeMat: uEdgeM, addTopSlab: true
    });

    // Crisp parapet crown framing the roof edge
    const parH = 0.24;
    const parT = 0.08;
    const parY = highH * 0.5 + parH * 0.5;
    const pFB = new THREE.BoxGeometry(upW + 0.04, parH, parT);
    const pLR = new THREE.BoxGeometry(parT, parH, upD + 0.04);
    const pF = new THREE.Mesh(pFB, uCrownM); pF.position.set(0, parY, upD * 0.5 - parT * 0.25); addEdges(pF, uEdgeM);
    const pB = new THREE.Mesh(pFB, uCrownM); pB.position.set(0, parY, -upD * 0.5 + parT * 0.25); addEdges(pB, uEdgeM);
    const pL = new THREE.Mesh(pLR, uCrownM); pL.position.set(-upW * 0.5 + parT * 0.25, parY, 0); addEdges(pL, uEdgeM);
    const pR = new THREE.Mesh(pLR, uCrownM); pR.position.set(upW * 0.5 - parT * 0.25, parY, 0); addEdges(pR, uEdgeM);
    grp5.add(pF, pB, pL, pR);

    // Rooftop mechanical core overrun + tilted PV solar panel strips
    const mech = new THREE.Mesh(new THREE.BoxGeometry(upW * 0.36, 0.40, upD * 0.38), uCrownM);
    mech.position.set(-upW * 0.14, highH * 0.5 + 0.20, -upD * 0.10);
    addEdges(mech, uEdgeM);
    grp5.add(mech);
    const pvGeo = new THREE.BoxGeometry(upW * 0.26, 0.03, upD * 0.24);
    const pv1 = new THREE.Mesh(pvGeo, uSolarM);
    pv1.position.set(upW * 0.22, highH * 0.5 + 0.10, upD * 0.16);
    pv1.rotation.x = 0.22;
    const pv2 = new THREE.Mesh(pvGeo, uSolarM);
    pv2.position.set(upW * 0.22, highH * 0.5 + 0.10, -upD * 0.18);
    pv2.rotation.x = 0.22;
    grp5.add(pv1, pv2);

    tagPickable(grp5, 5, metaList[5], true);
    modelRoot.add(grp5);
    tiers.push({ grp: grp5, idx: 5, baseY: y5, expY: y5 + 4.15, mats: t5Mats, edgeMat: uEdgeM, meta: metaList[5] });

    // Auto-frame camera cleanly based on exact model bounding box
    const minY = baseLvls > 0 ? -baseH - 0.35 : -0.35;
    const maxY = y5 + highH * 0.5 + 0.72;
    const auto = computeAutoDist({
      minX: -plotW * 0.54, maxX: plotW * 0.54,
      minY, maxY,
      minZ: -plotD * 0.54, maxZ: plotD * 0.58 + roadDepth * 0.95
    }, (stage.clientWidth || w0) / Math.max(200, stage.clientHeight || h0));
    baseAutoDist = auto.dist;
    targetDist = explodeTarget > 0.5 ? baseAutoDist * 1.30 : baseAutoDist;
    targetY = auto.centerY;
    currentTargetX = 0;
    currentTargetZ = 0.20;
    target.set(currentTargetX, targetY, currentTargetZ);

    syncThemeMaterials();
  }

  function syncThemeMaterials() {
    isDarkTheme = document.documentElement.getAttribute("data-theme") === "dark";

    // Studio lighting & horizon fog synchronized to Obsidian Studio vs Architectural Stone
    stageFog.color.setHex(isDarkTheme ? 0x14171A : 0xEAE8E0);
    hemi.color.setHex(isDarkTheme ? 0x9BB8B4 : 0xFAF9F5);
    hemi.groundColor.setHex(isDarkTheme ? 0x181C20 : 0x8D9490);
    hemi.intensity = isDarkTheme ? 1.05 : 0.96;
    key.color.setHex(isDarkTheme ? 0xF7F2E8 : 0xFFFBF2);
    key.intensity = isDarkTheme ? 1.48 : 1.52;
    fill.color.setHex(isDarkTheme ? 0x42B8A8 : 0xCCE0DD);
    fill.intensity = isDarkTheme ? 0.62 : 0.60;
    rim.color.setHex(isDarkTheme ? 0x8EDCD2 : 0xF4F3EE);
    rim.intensity = isDarkTheme ? 0.66 : 0.42;
    shadowPlaneMat.opacity = isDarkTheme ? 0.36 : 0.16;

    mats.plinth.color.setHex(isDarkTheme ? 0x1E2327 : 0xDCD9CE);
    mats.plinthBorder.color.setHex(isDarkTheme ? 0x525C62 : 0x575C5A);
    mats.road.map = isDarkTheme ? textures.roadDark : textures.roadLight;
    mats.road.needsUpdate = true;
    mats.sidewalk.color.setHex(isDarkTheme ? 0x2B3036 : 0xCECAC0);
    mats.context.color.setHex(isDarkTheme ? 0x252B30 : 0xCECBC2);
    mats.context.opacity = isDarkTheme ? 0.48 : 0.44;
    mats.contextEdge.color.setHex(isDarkTheme ? 0x4A545C : 0x6F7370);
    mats.fireLoop.color.setHex(!lastRuleOk ? 0xB42318 : (isDarkTheme ? 0x2FA697 : 0x0F5C54));
    mats.core.color.setHex(isDarkTheme ? 0x2FA697 : 0x0F5C54);
    mats.slabEdge.color.setHex(isDarkTheme ? 0x8EA39F : 0x2A3230);

    // Swap procedural curtain-wall & travertine textures across live cloned tier materials
    tiers.forEach((t) => {
      t.mats.forEach((m) => {
        const k = m.userData.matKey;
        if (k === "glass") { m.map = isDarkTheme ? textures.glassDark : textures.glassLight; m.needsUpdate = true; }
        else if (k === "glassTop" || k === "podiumGlass") { m.map = isDarkTheme ? textures.glassTopDark : textures.glassTopLight; m.needsUpdate = true; }
        else if (k === "slab") { m.map = isDarkTheme ? textures.slabDark : textures.slabLight; m.needsUpdate = true; }
        else if (k === "podiumWall") { m.map = isDarkTheme ? textures.podiumDark : textures.podiumLight; m.needsUpdate = true; }
        else if (k === "colonnade") { m.color.setHex(isDarkTheme ? 0x444B50 : 0xF2EFE8); }
        else if (k === "crown") { m.color.setHex(isDarkTheme ? 0x485056 : 0xDAD7CE); }
        else if (k === "skyBand") { m.color.setHex(isDarkTheme ? 0x2FA697 : 0x0F5C54); }
        else if (k === "transfer") { m.color.setHex(isDarkTheme ? 0xC9954E : 0x9A6628); }
      });
      if (t.edgeMat) {
        if (t.idx === 4) {
          t.edgeMat.color.setHex(isDarkTheme ? 0x2FA697 : 0x0F5C54);
          t.edgeMat.opacity = isDarkTheme ? 0.62 : 0.56;
        } else if (t.idx === 2) {
          t.edgeMat.color.setHex(isDarkTheme ? 0xD4A15A : 0x3D2912);
          t.edgeMat.opacity = isDarkTheme ? 0.52 : 0.46;
        } else {
          t.edgeMat.color.setHex(isDarkTheme ? 0x8FA6A2 : 0x283230);
          t.edgeMat.opacity = isDarkTheme ? 0.34 : 0.28;
        }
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
      targetDist = explodeTarget > 0.5 ? baseAutoDist * 1.30 : baseAutoDist;
    });
  }
  const flatBtn = document.getElementById("flatBtn");
  if (flatBtn) {
    flatBtn.addEventListener("click", () => {
      const top = targetPitch < 1.05;
      targetPitch = top ? 1.42 : 0.33;
      targetYaw = top ? 0.0 : -0.66;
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
    const rh = Math.max(260, stage.clientHeight || 420);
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

  const emissiveHover = new THREE.Color(0x0F5C54);
  const emissiveSelect = new THREE.Color(0x9A6628);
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
    emissiveSelect.setHex(isDarkTheme ? 0xD4A15A : 0x9A6628);

    tiers.forEach((t) => {
      t.grp.position.y = t.baseY + (t.expY - t.baseY) * explodeCur;
      const isHov = hoveredIdx === t.idx;
      const isSel = selectedIdx === t.idx;
      const targetCol = isHov ? emissiveHover : (isSel ? emissiveSelect : emissiveNone);
      const targetInt = isHov ? 0.30 : (isSel ? 0.14 : 0.0);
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
