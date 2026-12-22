/* Three.js WebGL Hero Tower for MHR-140 Workbench (graceful fallback to CSS #isoStack if offline) */
const THREE_URL = "https://unpkg.com/three@0.160.0/build/three.module.js";

const TIER_SPECS = [
  { idx: 0, mod: "01", title: "Underground Parking (2 Basements · -9.2 m)", sub: "3 fire-safe parking zones + deep foundation walls against groundwater", w: 10.08, d: 8.40, h: 0.92, x: 0, y: 0.46, ey: -1.4, color: 0x524447, op: 0.44 },
  { idx: 1, mod: "06", title: "Retail Podium (Ground to Floor 3 · +19 m)", sub: "Wide column-free shops with a 6 m fire-truck loop all around", w: 6.72, d: 5.04, h: 1.89, x: 0, y: 1.87, ey: 0.4, color: 0x6b575b, op: 0.48 },
  { idx: 2, mod: "02", title: "Structural Transfer & Refuge Deck (Floor 4 · +24 m)", sub: "Deep steel trusses carry upper tower columns over open retail bays", w: 5.04, d: 3.36, h: 0.51, x: 0, y: 3.08, ey: 2.3, color: 0xc29563, op: 0.72 },
  { idx: 3, mod: "04", title: "Lower Office Floors (Floors 5–16 · +72 m)", sub: "Column-free workspaces wrapped in solar-control glass panels", w: 5.04, d: 3.36, h: 4.80, x: 0, y: 5.75, ey: 5.5, color: 0x8f162a, op: 0.38, bipv: 12 },
  { idx: 4, mod: "03", title: "Sky Lobby & Wind-Brace Floor (Floor 17 · +78 m)", sub: "Steel outrigger arms cut wind sway by 70%; water pipes & lifts split here", w: 5.04, d: 3.36, h: 0.56, x: 0, y: 8.44, ey: 8.9, color: 0xc8233c, op: 0.72 },
  { idx: 5, mod: "05", title: "Upper Tower & Roof Crown (Floors 18–32 · +140 m)", sub: "Stepped upper floors reclaim 42 m² per floor where lower lift shafts stop", w: 4.20, d: 3.36, h: 6.24, x: 0.42, y: 11.86, ey: 12.8, color: 0x5c0a17, op: 0.44, bipv: 15 }
];

async function initThreeHero() {
  const stage = document.getElementById("isoStageBox");
  const cssStack = document.getElementById("isoStack");
  if (!stage || !cssStack) return;

  let THREE;
  try {
    try { THREE = await import("./vendor/three.module.js"); }
    catch (_) { THREE = await import(THREE_URL); }
  } catch (_) {
    return; // Offline / CDN unreachable -> keep 6-face CSS 3D fallback seamlessly
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (_) {
    return;
  }

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w0 = Math.max(300, stage.clientWidth || 460);
  const h0 = Math.max(300, stage.clientHeight || 420);
  renderer.setPixelRatio(dpr);
  renderer.setSize(w0, h0, false);
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none;z-index:2;";

  cssStack.style.display = "none";
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, w0 / h0, 0.1, 120);
  const target = new THREE.Vector3(0, 6.8, 0);

  // Architectural studio lighting (warm stone key + rose-crimson rim)
  const amb = new THREE.AmbientLight(0xfff5f5, 0.85);
  const key = new THREE.DirectionalLight(0xfff5eb, 1.38);
  key.position.set(14, 24, 16);
  const rim = new THREE.DirectionalLight(0xe89ca6, 0.72);
  rim.position.set(-16, 12, -14);
  scene.add(amb, key, rim);

  // Site Datum (110 x 95 m) + 6.0 m Fire Tender Perimeter Loop
  const groundMat = new THREE.MeshBasicMaterial({ color: 0x6b575b, transparent: true, opacity: 0.09, side: THREE.DoubleSide });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(11.0, 9.5), groundMat);
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const siteLoopMat = new THREE.LineBasicMaterial({ color: 0x7a0e1e, transparent: true, opacity: 0.62 });
  const siteLoop = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-5.5, 0.02, -4.75),
      new THREE.Vector3(5.5, 0.02, -4.75),
      new THREE.Vector3(5.5, 0.02, 4.75),
      new THREE.Vector3(-5.5, 0.02, 4.75)
    ]),
    siteLoopMat
  );
  scene.add(siteLoop);

  // Internal Oxblood Maroon RC Core Spine (22.4 x 12.0 m stepping above L17 for +42.1 m2 reclaim)
  const coreMat = new THREE.MeshPhysicalMaterial({ color: 0x7a0e1e, roughness: 0.38, metalness: 0.14, transparent: true, opacity: 0.90 });
  const coreLow = new THREE.Mesh(new THREE.BoxGeometry(2.24, 8.7, 1.20), coreMat);
  coreLow.position.set(0, 4.35, 0);
  const coreHigh = new THREE.Mesh(new THREE.BoxGeometry(1.89, 6.0, 1.20), coreMat);
  coreHigh.position.set(0.18, 11.7, 0);
  scene.add(coreLow, coreHigh);

  const tierMeshes = [];
  const edgeMats = [];
  const bipvMat = new THREE.MeshBasicMaterial({ color: 0xd4a874, transparent: true, opacity: 0.72 });

  TIER_SPECS.forEach((t) => {
    const grp = new THREE.Group();
    grp.position.set(t.x, t.y, 0);
    grp.userData = { spec: t, baseY: t.y, expY: t.ey };

    const mat = new THREE.MeshPhysicalMaterial({
      color: t.color,
      transparent: true,
      opacity: t.op,
      roughness: 0.14,
      metalness: 0.05,
      transmission: 0.25,
      depthWrite: false
    });
    const box = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), mat);
    box.userData = { idx: t.idx, spec: t };
    grp.add(box);

    const eMat = new THREE.LineBasicMaterial({ color: 0x1e293b, transparent: true, opacity: 0.32 });
    edgeMats.push(eMat);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), eMat);
    grp.add(edges);

    // Subtle BIPV Spandrel horizontal lines on tower envelopes
    if (t.bipv) {
      const step = t.h / t.bipv;
      for (let f = 0; f < t.bipv; f++) {
        const yOff = -t.h * 0.5 + f * step + step * 0.14;
        const band = new THREE.Mesh(new THREE.BoxGeometry(t.w + 0.03, 0.08, t.d + 0.03), bipvMat);
        band.position.y = yOff;
        grp.add(band);
      }
    }

    scene.add(grp);
    tierMeshes.push({ grp, box, mat, eMat, spec: t });
  });

  // State & Camera Controls
  let yaw = -0.68, pitch = 0.42, dist = 27.5;
  let targetYaw = yaw, targetPitch = pitch, targetDist = dist;
  let targetY = 6.8;
  let explodeTarget = 0, explodeCur = 0;
  let dragging = false, lastX = 0, lastY = 0;
  let hoveredIdx = -1;
  let selectedIdx = 4;
  window.highlightThreeStratum = (idx) => { selectedIdx = idx; };

  function applyLiveParams(p) {
    if (!p) return;
    const baseH = Math.max(0.35, (p.cutDepth || 9.2) * 0.1);
    const baseSide = Math.max(5.5, Math.min(11.8, Math.sqrt(p.baseAreaPerLvl || 8467) * 0.105));
    const podH = Math.max(0.8, (p.podiumH || 18.9) * 0.1);
    const podSide = Math.max(4.0, Math.min(9.5, Math.sqrt(p.podiumPlate || 3386) * 0.105));
    const twrSide = Math.max(2.6, Math.min(7.2, Math.sqrt(p.plate || 1550) * 0.11));
    const twrW = twrSide * 1.18;
    const twrD = twrSide * 0.85;
    const xferH = 0.51;
    const hasSky = (p.towerFloors || 28) > 13;
    const skyH = hasSky ? 0.56 : 0.30;
    const remTwrH = Math.max(1.2, ((p.heightCrown || 140) * 0.1) - podH - xferH - skyH);
    const lowH = hasSky ? remTwrH * 0.44 : remTwrH * 0.55;
    const highH = Math.max(0.8, remTwrH - lowH);

    const y0 = baseH * 0.5;
    const y1 = podH * 0.5;
    const y2 = podH + xferH * 0.5;
    const y3 = podH + xferH + lowH * 0.5;
    const y4 = podH + xferH + lowH + skyH * 0.5;
    const y5 = podH + xferH + lowH + skyH + highH * 0.5;

    const next = [
      { w: baseSide * 1.08, d: baseSide * 0.92, h: baseH, x: 0, y: y0, ey: -1.4 - baseH * 0.4,
        title: `Underground Parking (${p.baseLvls || 2} Basements · -${(p.cutDepth || 9.2).toFixed(1)} m)`,
        sub: `${Math.round(p.baseAreaPerLvl || 8467).toLocaleString()} m²/lvl · ${p.compartments || 3} fire-safe zones` },
      { w: podSide * 1.14, d: podSide * 0.88, h: podH, x: 0, y: y1, ey: y1 + 0.2,
        title: `Retail Podium (Ground to Floor ${p.podiumFloors || 3} · +${(p.podiumH || 18.9).toFixed(1)} m)`,
        sub: `${Math.round(p.podiumPlate || 3386).toLocaleString()} m² plate · ${p.cityName || "Mumbai"}` },
      { w: twrW, d: twrD, h: xferH, x: 0, y: y2, ey: y2 + 1.0,
        title: `Structural Transfer Deck (Floor ${(p.podiumFloors || 3) + 1})`,
        sub: `Deep steel trusses carry upper tower columns over open retail bays` },
      { w: twrW, d: twrD, h: lowH, x: 0, y: y3, ey: y3 + 1.8,
        title: `Lower Office Floors`,
        sub: `${p.floors || 32} floors total · FAR ${(p.far || 5.27).toFixed(2)} (${p.farPass === false ? "Exceeds Cap" : "Compliant"})` },
      { w: twrW, d: twrD, h: skyH, x: 0, y: y4, ey: y4 + 2.8,
        title: hasSky ? `Sky Lobby & Wind-Brace Floor` : `Mid-Height Refuge Floor`,
        sub: hasSky ? `Outrigger arms cut wind sway; water pipes & lifts split here` : `Refuge deck + intermediate water pressure break` },
      { w: twrW * 0.84, d: twrD, h: highH, x: twrW * 0.08, y: y5, ey: y5 + 4.0,
        title: `Upper Tower & Roof Crown (+${(p.heightCrown || 140).toFixed(1)} m)`,
        sub: `${p.cityName || "Mumbai"} · ${(p.cornerSuction || 2.1).toFixed(2)} kPa corner wind suction` }
    ];

    next.forEach((n, i) => {
      const tm = tierMeshes[i];
      if (!tm) return;
      tm.grp.scale.set(n.w / tm.spec.w, n.h / tm.spec.h, n.d / tm.spec.d);
      tm.grp.position.x = n.x;
      tm.liveY = n.y;
      tm.liveEy = n.ey;
      tm.box.userData.spec = { ...tm.spec, title: n.title, sub: n.sub };
    });

    const totalH = (p.heightCrown || 140) * 0.1;
    coreLow.scale.y = Math.max(0.25, (totalH * 0.58) / 8.7);
    coreLow.position.y = totalH * 0.29;
    coreHigh.scale.y = Math.max(0.2, (totalH * 0.42) / 6.0);
    coreHigh.position.y = totalH * 0.79;
    coreHigh.position.x = twrW * 0.04;

    targetY = Math.max(3.6, Math.min(11.0, totalH * 0.48));
    siteLoopMat.color.setHex(p.farPass === false ? 0xef4444 : 0x7a0e1e);
    siteLoopMat.opacity = p.farPass === false ? 0.90 : 0.62;
  }

  window.updateThreeHero = applyLiveParams;
  if (window.__pendingHeroParams) {
    applyLiveParams(window.__pendingHeroParams);
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-9, -9);

  const tipEl = document.getElementById("strataTooltip") || document.getElementById("isoHoverTip");
  const tipTitle = document.getElementById("tooltipTitle") || document.getElementById("isoHoverTitle");
  const tipMeta = document.getElementById("tooltipMeta") || document.getElementById("isoHoverSub");

  function syncThemeMaterials() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    edgeMats.forEach(m => { m.color.setHex(isDark ? 0xf2dde0 : 0x2a1418); });
    groundMat.opacity = isDark ? 0.16 : 0.09;
    siteLoopMat.color.setHex(isDark ? 0xd9384f : 0x7a0e1e);
  }
  syncThemeMaterials();
  new MutationObserver(syncThemeMaterials).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // Hook existing Explode & Plan buttons
  const expBtn = document.getElementById("explodeBtn");
  if (expBtn) {
    expBtn.addEventListener("click", () => {
      explodeTarget = explodeTarget > 0.5 ? 0 : 1;
      targetDist = explodeTarget > 0.5 ? 31.0 : 27.5;
    });
  }
  const flatBtn = document.getElementById("flatBtn");
  if (flatBtn) {
    flatBtn.addEventListener("click", () => {
      const top = targetPitch < 1.05;
      targetPitch = top ? 1.42 : 0.42;
      targetYaw = top ? 0.0 : -0.68;
    });
  }

  const dom = renderer.domElement;
  let dragPan = false;
  dom.addEventListener("contextmenu", (e) => e.preventDefault());
  dom.addEventListener("pointerdown", (e) => {
    dragging = true;
    dragPan = (e.button === 2 || e.button === 1 || e.shiftKey);
    lastX = e.clientX;
    lastY = e.clientY;
    dom.style.cursor = "grabbing";
  });

  window.addEventListener("pointerup", () => {
    dragging = false;
    dragPan = false;
    dom.style.cursor = "grab";
  });

  dom.addEventListener("pointermove", (e) => {
    const rect = dom.getBoundingClientRect();
    if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (dragPan) {
        const panScale = dist * 0.0014;
        target.x -= (dx * Math.cos(yaw)) * panScale;
        target.z += (dx * Math.sin(yaw)) * panScale;
        target.y = Math.max(0.5, Math.min(16.0, target.y + dy * panScale));
      } else {
        targetYaw -= dx * 0.008;
        targetPitch = Math.max(-0.25, Math.min(1.54, targetPitch + dy * 0.006));
      }
      lastX = e.clientX;
      lastY = e.clientY;
    }
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(tierMeshes.map(t => t.box), false);
    if (hits.length > 0) {
      const sp = hits[0].object.userData.spec;
      hoveredIdx = sp.idx;
      dom.style.cursor = dragging ? "grabbing" : "pointer";
      if (tipEl && tipTitle && tipMeta) {
        tipTitle.textContent = sp.title;
        tipMeta.textContent = sp.sub;
        tipEl.style.left = Math.min(rect.width - 230, Math.max(12, e.clientX - rect.left + 14)) + "px";
        tipEl.style.top = Math.min(rect.height - 84, Math.max(12, e.clientY - rect.top - 18)) + "px";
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
    if (Math.abs(e.clientX - lastX) > 4 || Math.abs(e.clientY - lastY) > 4) return;
    if (hoveredIdx >= 0 && typeof window.selectStratum === "function") {
      window.selectStratum(hoveredIdx);
    }
  });

  dom.addEventListener("wheel", (e) => {
    e.preventDefault();
    targetDist = Math.max(14, Math.min(36, targetDist + e.deltaY * 0.015));
  }, { passive: false });

  function onResize() {
    const rw = Math.max(300, stage.clientWidth || 460);
    const rh = Math.max(300, stage.clientHeight || 420);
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

  function tick() {
    requestAnimationFrame(tick);
    if (document.hidden) return;
    if (!reduced && !dragging && hoveredIdx < 0) {
      targetYaw += 0.0018;
    }
    yaw += (targetYaw - yaw) * 0.12;
    pitch += (targetPitch - pitch) * 0.12;
    dist += (targetDist - dist) * 0.12;
    explodeCur += (explodeTarget - explodeCur) * 0.14;

    target.y += (targetY - target.y) * 0.12;

    tierMeshes.forEach((t) => {
      const baseY = t.liveY !== undefined ? t.liveY : t.spec.y;
      const expY = t.liveEy !== undefined ? t.liveEy : t.spec.ey;
      const yTarget = baseY + (expY - baseY) * explodeCur;
      t.grp.position.y = yTarget;
      const isHov = hoveredIdx === t.spec.idx;
      const isSel = selectedIdx === t.spec.idx;
      t.mat.opacity = isHov ? Math.min(0.88, t.spec.op + 0.28) : (isSel ? Math.min(0.80, t.spec.op + 0.16) : t.spec.op);
      t.eMat.opacity = isHov ? 0.90 : (isSel ? 0.65 : 0.30);
    });

    const cy = Math.cos(pitch);
    camera.position.set(
      dist * cy * Math.sin(yaw),
      target.y + dist * Math.sin(pitch) - 2.0,
      dist * cy * Math.cos(yaw)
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
