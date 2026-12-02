/* Apple WWDC25 Liquid Glass & Antigravity Motion Kit */
(function () {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const THEME_KEY = "mhr140-theme";
  const isEmbedded = (window.self !== window.top) || /[?&]embed=1\b/.test(window.location.search || "");
  if (isEmbedded) document.documentElement.classList.add("ag-embedded");

  window.addEventListener("message", (e) => {
    if (e && e.data && e.data.type === "mhr140-theme" && (e.data.theme === "light" || e.data.theme === "dark")) {
      document.documentElement.setAttribute("data-theme", e.data.theme);
      try { localStorage.setItem(THEME_KEY, e.data.theme); } catch (_) {}
      window.dispatchEvent(new Event("resize"));
    }
  });

  // Sync saved theme across same-tab navigation
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    } else if (!document.documentElement.getAttribute("data-theme")) {
      document.documentElement.setAttribute("data-theme", "light");
    }
  } catch (_) {}

  function initThemeSync() {
    const root = document.documentElement;
    if (!root.getAttribute("data-theme")) root.setAttribute("data-theme", "light");
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") {
        root.setAttribute("data-theme", saved);
      }
      const obs = new MutationObserver(() => {
        const cur = root.getAttribute("data-theme");
        if (cur === "light" || cur === "dark") {
          try { localStorage.setItem(THEME_KEY, cur); } catch (_) {}
        }
      });
      obs.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    } catch (_) {}
  }

  function initBackdrop() {
    if (document.querySelector(".ag-backdrop")) return;
    const bd = document.createElement("div");
    bd.className = "ag-backdrop";
    bd.setAttribute("aria-hidden", "true");
    bd.innerHTML = '<div class="ag-backdrop-grid" id="agParallaxGrid"></div>';
    document.body.prepend(bd);
  }

  function ensureBackButton() {
    const isSubpage = /\/0[1-7]_/i.test(window.location.pathname || "");
    if (!isSubpage) return;
    if (document.querySelector('a[href="../index.html"], a.back-link, a.lg-back-pill')) return;
    const bar = document.createElement("div");
    bar.className = "lg-back-bar";
    bar.innerHTML = '<a class="lg-back-pill" href="../index.html" aria-label="Back to Workbench Index"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg><span>Workbench</span></a>';
    document.body.appendChild(bar);
  }

  function enhanceSelectsToPills() {
    document.querySelectorAll("select").forEach((sel) => {
      if (sel.dataset.agEnhanced) return;
      sel.dataset.agEnhanced = "1";
      const opts = Array.from(sel.options);
      if (opts.length >= 2 && opts.length <= 5) {
        sel.style.display = "none";
        const grp = document.createElement("div");
        grp.className = "ag-pill-group";
        grp.setAttribute("role", "radiogroup");

        const syncActive = () => {
          grp.querySelectorAll(".ag-pill-opt").forEach((b, j) => {
            b.classList.toggle("active", j === sel.selectedIndex);
          });
        };

        opts.forEach((o, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "ag-pill-opt" + (o.selected ? " active" : "");
          const shortLabel = o.text.replace(/\s*\([^)]{22,}\)/g, "");
          btn.textContent = shortLabel;
          btn.title = o.text;
          btn.addEventListener("click", () => {
            sel.selectedIndex = idx;
            sel.dispatchEvent(new Event("change", { bubbles: true }));
            sel.dispatchEvent(new Event("input", { bubbles: true }));
            syncActive();
          });
          grp.appendChild(btn);
        });

        const valDesc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
        if (valDesc && valDesc.set) {
          Object.defineProperty(sel, "value", {
            get() { return valDesc.get.call(this); },
            set(v) {
              valDesc.set.call(this, v);
              syncActive();
            }
          });
        }
        sel.addEventListener("change", syncActive);
        sel.insertAdjacentElement("afterend", grp);
      } else {
        sel.classList.add("ag-styled-select");
      }
    });
  }

  function paintRangeProgress(inp) {
    const min = parseFloat(inp.min || "0");
    const max = parseFloat(inp.max || "100");
    const val = parseFloat(inp.value || "0");
    const rawPct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    const pct = Math.max(0, Math.min(100, rawPct));
    inp.style.background = `linear-gradient(to right, var(--ag-accent) 0%, var(--ag-accent) ${pct}%, rgba(128,128,128,0.22) ${pct}%, rgba(128,128,128,0.22) 100%)`;
  }

  function enhanceRanges() {
    document.querySelectorAll('input[type="range"]').forEach((inp) => {
      paintRangeProgress(inp);
      if (!inp.dataset.agRangeBound) {
        inp.dataset.agRangeBound = "1";
        inp.addEventListener("input", () => paintRangeProgress(inp));
        inp.addEventListener("change", () => paintRangeProgress(inp));
      }
    });
  }

  window.agSyncControls = function agSyncControls() {
    enhanceSelectsToPills();
    enhanceRanges();
  };

  function initGsapMotion() {
    if (reduced || !window.gsap) return;
    if (document.querySelector(".hero-reveal")) return;
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    const panels = document.querySelectorAll(".panel, .card");
    if (panels.length) {
      gsap.from(panels, {
        y: 16, opacity: 0, duration: 0.45, stagger: 0.06, ease: "power2.out",
        clearProps: "transform,opacity"
      });
    }

    const kpis = document.querySelectorAll(".kpi, .kpi-card");
    if (kpis.length) {
      gsap.from(kpis, {
        y: 10, opacity: 0, duration: 0.4, stagger: 0.05, delay: 0.08, ease: "power2.out",
        clearProps: "transform,opacity"
      });
    }

    if (window.ScrollTrigger) {
      const tut = document.querySelector(".arch-tut-footer");
      if (tut) {
        gsap.from(tut, {
          y: 18, opacity: 0, duration: 0.45, ease: "power2.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: tut, start: "top 92%", once: true }
        });
      }
      const grid = document.getElementById("agParallaxGrid");
      if (grid) {
        gsap.to(grid, {
          yPercent: -8, ease: "none",
          scrollTrigger: { trigger: document.body, scrub: true }
        });
      }
    }
  }

  const TRACK_GUIDES = {
    "01_": {
      track: "Track 01 · Typology, Core & Basement",
      title: "Core Ratio, Stacking & Ramp Clearance",
      intuition: "As a mixed-use tower rises past 70 m, a single elevator bank wastes core area on upper floors. A skylobby transfer at L17 (72 m) splits shuttle and high-rise shafts, reclaiming 42.1 m² per high-rise plate while keeping two pressurized exits >= 1/3 diagonal apart.",
      tests: [
        "Switch View Mode to 3D Orbit and drag to inspect the B1/B2 3-compartment layout (<= 3,000 m² each).",
        "Toggle L17 Express Skylobby vs single bank to see the +42.1 m² green reclaimed core zone above L17.",
        "Adjust Basement Ramp slope and check the parabolic crest sagitta against the 150 mm sedan clearance limit."
      ],
      doc: "01_Typology_Core/01_Mixed_Use_Core_and_Basement_Technical_Guide.md"
    },
    "02_": {
      track: "Track 02 · Structures & Excavation",
      title: "Outrigger Drift Control & Deep Pit Uplift",
      intuition: "Tall slender towers drift like a cantilever unless outrigger trusses at L17 couple the RC core to perimeter columns, inducing reverse bending and cutting top drift well below IS 16700 H/500 (280 mm). Below ground, a -9.20 m raft requires tension piles to resist hydrostatic buoyancy.",
      tests: [
        "Compare Bare Core vs L17 Outrigger in Lab 1 and watch peak wind deflection drop under Mumbai 44 m/s wind.",
        "Switch L04 Transfer between 5.0 m E350 Steel Vierendeel and 2.4 m PT Deep Girder to compare chord forces (M/z).",
        "Adjust Groundwater Table (GWT) in Lab 3 to see IS 2911 tension pile requirements activate."
      ],
      doc: "02_Structures_Tectonics/High_Rise_Structures_Tectonics_and_Deep_Excavation_Guide.md"
    },
    "03_": {
      track: "Track 03 · MEP, Fire Safety & VT",
      title: "Vertical Zoning, PHE Breaks & 12 ACH Extract",
      intuition: "Pumping chilled water from B1 straight to +137 m exceeds PN16 valve ratings (>17 bar). A Titanium Plate Heat Exchanger break at L17 isolates static head below 16 bar. Meanwhile, 3 basement fire compartments extract 104.4 m³/s @ 12 ACH.",
      tests: [
        "Select Double-Deck Shuttle vs High-Rise Express in VT mode and inspect CIBSE Guide D 5-min handling capacity.",
        "Switch to MEP & PHE Stack to verify how the L17 pressure break keeps fixtures below 6.5 bar.",
        "Switch to Basement Smoke Mode and check B1 transformer/DG compliance (NBC Cl. 3.4.6.3-4)."
      ],
      doc: "03_MEP_Fire_Safety/01_HIGH_RISE_MEP_ZONING_AND_SHAFTS.md"
    },
    "04_": {
      track: "Track 04 · Facade & Envelope Physics",
      title: "Solar Control, Glaser Dew-Point & Drift Racking",
      intuition: "In warm-humid Indian towers, outdoor monsoon vapor drives INWARD toward cooled interiors (reversing cold-climate Glaser physics). Simultaneously, unitized 1,400 x 4,000 mm bays must accommodate ±22 mm seismic drift and 3-hr ASTM E2307 perimeter firestopping.",
      tests: [
        "Hover any layer in the 3D cutaway or 2D section to inspect its live thermal, wind, or acoustic metric.",
        "Compare Mumbai Monsoon vs Delhi Winter in the Glaser lab and observe where the vapor barrier must sit.",
        "In the DSF lab, sweep Venetian blind angle (0° to 75°) to balance buoyancy heat extraction vs 2% Daylight Factor."
      ],
      doc: "04_Facade_Envelope/01_Facade_Engineering_Technical_Guide.md"
    },
    "05_": {
      track: "Track 05 · Sustainability, BIPV & ZLD",
      title: "Whole-Life Carbon, 260 Wp BIPV & Closed-Loop ZLD",
      intuition: "High-strength concrete dominates upfront A1-A5 embodied carbon, while HVAC drives 60-year B6 operational emissions. Replacing 50% OPC with GGBS/SCM cuts upfront carbon below LETI benchmarks, while 1,400 x 1,050 mm BIPV spandrels and MBR STP reuse achieve 0.0 KLD sewer discharge.",
      tests: [
        "Compare OPC Baseline vs MHR-140 Converged Target to see A1-A5 drop from >750 to ~365 kgCO2e/m².",
        "Hover over the 3D Tower zones or Energy/Water loop nodes to read live MWh/yr and KLD mass flows.",
        "Toggle North Facade BIPV or Full ZLD mode to evaluate marginal energy vs water offsets."
      ],
      doc: "05_Sustainability_Carbon/01_Whole_Life_Carbon_and_Materials_Guide.md"
    },
    "06_": {
      track: "Track 06 · 4-City Regulatory Compliance",
      title: "National Codes vs Municipal DCR Constraints",
      intuition: "The same 55,036.8 m² prototype passes Mumbai DCPR 2034 (FAR 6.00) but fails Bengaluru RMP 2015 (FAR 3.25) and Hyderabad GO 168 Table IV setback unless stepped down. Fire tender access (6.0 m loop, 9.0 m outer radius) remains non-negotiable across all cities.",
      tests: [
        "Switch between Mumbai, Delhi, Bengaluru, and Hyderabad to watch the 3D Allowable Envelope Shell resize live.",
        "Hover the 6.0 m fire tender loop and podium setback zones to verify clearance margins.",
        "Test the Bengaluru FAR Cap or Hyderabad Setback Fix presets to observe code compliance recovery."
      ],
      doc: "06_Building_Codes_Compliance/01_India_4City_MixedUse_HighRise_Code_Matrix.md"
    },
    "07_": {
      track: "Track 07 · Precedent Benchmarks",
      title: "Global & Indian High-Rise Tectonic Synthesis",
      intuition: "Comparing MHR-140 against CapitaSpring, The Shard, Commerzbank, Kohinoor Square, and GIFT City reveals how core geometry, dual-function transfer/refuge decks (L04, L17), and 1,400 mm unitized modules shape 84% plate efficiency.",
      tests: [
        "Orbit the 3D Skyline view to compare MHR-140 massing directly against global and Indian precedents.",
        "Toggle Core & Structural X-Ray to inspect how eccentric vs central cores alter floor plate depth.",
        "Inspect the 0-100 Normalized Composite Radar to weigh structural efficiency vs daylight and carbon."
      ],
      doc: "07_Precedents_Case_Studies/00_PRECEDENT_TEARDOWN_AND_COMPARATIVE_MATRIX.md"
    }
  };

  function initLearnDrawer() {
    const m = (window.location.pathname || "").match(/\/(0[1-7]_)[^/]+\//i);
    if (!m) return;
    const g = TRACK_GUIDES[m[1]];
    if (!g) return;

    const btnWrap = document.createElement("div");
    btnWrap.className = "lg-guide-bar";
    btnWrap.innerHTML = '<button type="button" class="lg-guide-pill" id="lgGuideOpenBtn" aria-label="Open Guided Learning Drawer"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg><span>Learn Guide</span></button>';
    document.body.appendChild(btnWrap);

    const bd = document.createElement("div");
    bd.className = "lg-drawer-backdrop";
    const drawer = document.createElement("aside");
    drawer.className = "lg-drawer";
    drawer.setAttribute("aria-label", "Interactive Learning Guide");
    drawer.innerHTML =
      `<div class="lg-drawer-head">` +
      `<div><div class="lg-drawer-eyebrow">${g.track}</div><div class="lg-drawer-title">${g.title}</div></div>` +
      `<button type="button" class="lg-drawer-close" aria-label="Close guide"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>` +
      `</div>` +
      `<div class="lg-drawer-sec"><h4>Architectural Intuition</h4><p>${g.intuition}</p></div>` +
      `<div class="lg-drawer-sec"><h4>Guided Experiments</h4><ol>${g.tests.map(t => `<li>${t}</li>`).join("")}</ol></div>` +
      `<a class="lg-drawer-cta" href="../learn.html?doc=${encodeURIComponent(g.doc)}">Read Full Track Tutorial &rarr;</a>`;

    document.body.appendChild(bd);
    document.body.appendChild(drawer);

    function open() { bd.classList.add("open"); drawer.classList.add("open"); }
    function close() { bd.classList.remove("open"); drawer.classList.remove("open"); }
    btnWrap.querySelector("#lgGuideOpenBtn").addEventListener("click", open);
    drawer.querySelector(".lg-drawer-close").addEventListener("click", close);
    bd.addEventListener("click", close);
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  function initTabRedrawFix() {
    document.addEventListener("click", (e) => {
      const target = e.target && e.target.closest
        ? e.target.closest("[data-tab], [data-view], [data-view-mode], [data-ortho], [data-cad], [role='tab'], .tab-btn, .view-btn, .mode-btn, .seg-btn, .cam-btn, .mob-tab")
        : null;
      if (!target) return;
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event("resize"));
        if (window.agSyncControls) window.agSyncControls();
        setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
      });
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    initThemeSync();
    initBackdrop();
    initTabRedrawFix();
    if (!isEmbedded) {
      ensureBackButton();
      initLearnDrawer();
    }
    enhanceSelectsToPills();
    enhanceRanges();
    setTimeout(initGsapMotion, 40);
  });
})();
