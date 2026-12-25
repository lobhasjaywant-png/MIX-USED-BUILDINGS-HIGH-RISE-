/* Strata India — Architectural Workbench Runtime & Project Sync Kit */
(function () {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const THEME_KEY = "mhr140-theme";
  const isEmbedded = (window.self !== window.top) || /[?&]embed=1\b/.test(window.location.search || "");
  if (isEmbedded) document.documentElement.classList.add("ag-embedded");

  let themeSwitchTimer = 0;
  function beginThemeSwitch() {
    const root = document.documentElement;
    root.setAttribute("data-theme-switching", "");
    if (themeSwitchTimer) cancelAnimationFrame(themeSwitchTimer);
    themeSwitchTimer = requestAnimationFrame(() => {
      themeSwitchTimer = requestAnimationFrame(() => {
        root.removeAttribute("data-theme-switching");
        themeSwitchTimer = 0;
      });
    });
  }

  function applyThemeSmooth(theme) {
    if (theme !== "light" && theme !== "dark") return;
    beginThemeSwitch();
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }

  window.agApplyThemeSmooth = applyThemeSmooth;

  function activateSimTab(tabName) {
    if (!tabName) return false;
    const safe = String(tabName).replace(/"/g, "");
    const btn = document.querySelector(`[data-tab="${safe}"], [data-t="${safe}"]`);
    if (btn && typeof btn.click === "function") {
      btn.click();
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event("resize"));
        if (window.agSyncControls) window.agSyncControls();
        setTimeout(() => window.dispatchEvent(new Event("resize")), 80);
      });
      return true;
    }
    return false;
  }

  function runSimSpotlight(data) {
    if (!data) return;
    if (data.tab) activateSimTab(data.tab);
    setTimeout(() => {
      let el = null;
      if (data.selector) {
        try { el = document.querySelector(data.selector); } catch (_) {}
      }
      if (!el && data.buttonText) {
        const needle = String(data.buttonText).trim().toLowerCase();
        const candidates = Array.from(document.querySelectorAll("button, label, .ag-pill-opt, .tab-btn, .preset-btn, .cam-btn, .seg-btn"));
        el = candidates.find(c => (c.textContent || "").trim().toLowerCase().includes(needle)) || null;
      }
      if (el && el.tagName === "SELECT" && el.nextElementSibling && el.nextElementSibling.classList.contains("ag-pill-group")) {
        el = el.nextElementSibling;
      }
      if (!el) return;
      if (data.click && typeof el.click === "function" && (el.tagName !== "INPUT" || el.type === "checkbox" || el.type === "radio" || el.type === "button")) {
        el.click();
      }
      const pulseEl = (el.tagName === "INPUT" && (el.type === "checkbox" || el.type === "radio") && el.closest("label")) ? el.closest("label") : el;
      try { pulseEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" }); } catch (_) {}
      pulseEl.classList.remove("ag-spotlight-pulse");
      void pulseEl.offsetWidth;
      pulseEl.classList.add("ag-spotlight-pulse");
      setTimeout(() => pulseEl.classList.remove("ag-spotlight-pulse"), 2300);
    }, data.tab ? 90 : 10);
  }

  window.addEventListener("message", (e) => {
    if (!e || !e.data || typeof e.data !== "object") return;
    const okOrigin = !e.origin || e.origin === "null" || e.origin === window.location.origin;
    if (!okOrigin) return;
    if (window.parent && window.parent !== window && e.source !== window.parent) return;
    if (e.data.type === "mhr140-theme" && (e.data.theme === "light" || e.data.theme === "dark")) {
      applyThemeSmooth(e.data.theme);
      window.dispatchEvent(new Event("resize"));
    } else if (e.data.type === "strata-tab" && e.data.tab) {
      activateSimTab(e.data.tab);
    } else if (e.data.type === "strata-run") {
      runSimSpotlight(e.data);
    } else if (e.data.type === "strata-hydrate-project") {
      hydrateSimulatorFromProject();
    }
  });

  // Sync saved theme across same-tab navigation without initial transition smear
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
    // Wrap local theme button clicks in capture phase so data-theme-switching prevents smear
    document.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest
        ? e.target.closest("#themeToggleBtn, #btnThemeToggle, #btn-theme, #themeToggle, #theme-toggle, #themeBtn, .theme-btn")
        : null;
      if (btn) beginThemeSwitch();
    }, true);
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") {
        root.setAttribute("data-theme", saved);
      }
      const obs = new MutationObserver(() => {
        const cur = root.getAttribute("data-theme");
        if (cur === "light" || cur === "dark") {
          beginThemeSwitch();
          try { localStorage.setItem(THEME_KEY, cur); } catch (_) {}
          if (window.agSyncControls) window.agSyncControls();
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
    if (document.querySelector('a[href="../index.html"], a.back-link, a.lg-back-pill, a.ag-back-pill')) return;
    const bar = document.createElement("div");
    bar.className = "lg-back-bar";
    bar.innerHTML = '<a class="lg-back-pill ag-back-pill" href="../index.html" aria-label="Back to Overview"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg><span>Overview</span></a>';
    document.body.classList.add("has-lg-back");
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
            const on = j === sel.selectedIndex;
            b.classList.toggle("active", on);
            b.setAttribute("aria-checked", String(on));
            b.tabIndex = on ? 0 : -1;
          });
        };

        opts.forEach((o, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.setAttribute("role", "radio");
          btn.setAttribute("aria-checked", String(!!o.selected));
          btn.tabIndex = o.selected ? 0 : -1;
          btn.className = "ag-pill-opt" + (o.selected ? " active" : "");
          const shortLabel = o.text.replace(/\s*\([^)]{22,}\)/g, "");
          btn.textContent = shortLabel;
          btn.title = o.text;
          const selectIdx = (targetIdx, focusIt) => {
            sel.selectedIndex = targetIdx;
            sel.dispatchEvent(new Event("change", { bubbles: true }));
            sel.dispatchEvent(new Event("input", { bubbles: true }));
            syncActive();
            if (focusIt) {
              const b = grp.querySelectorAll(".ag-pill-opt")[targetIdx];
              if (b) b.focus();
            }
          };
          btn.addEventListener("click", () => selectIdx(idx, false));
          btn.addEventListener("keydown", (ev) => {
            if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
              ev.preventDefault(); selectIdx((idx + 1) % opts.length, true);
            } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
              ev.preventDefault(); selectIdx((idx - 1 + opts.length) % opts.length, true);
            }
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
    inp.style.background = `linear-gradient(to right, var(--ag-accent) 0%, var(--ag-accent) ${pct}%, var(--ag-border-strong) ${pct}%, var(--ag-border-strong) 100%)`;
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
        y: 6, opacity: 0, duration: 0.2, stagger: 0.025, ease: "power3.out",
        clearProps: "transform,opacity"
      });
    }

    const kpis = document.querySelectorAll(".kpi, .kpi-card");
    if (kpis.length) {
      gsap.from(kpis, {
        y: 5, opacity: 0, duration: 0.18, stagger: 0.02, delay: 0.03, ease: "power3.out",
        clearProps: "transform,opacity"
      });
    }

    if (window.ScrollTrigger) {
      const tut = document.querySelector(".arch-tut-footer");
      if (tut) {
        gsap.from(tut, {
          y: 14, opacity: 0, duration: 0.36, ease: "power2.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: tut, start: "top 92%", once: true }
        });
      }
    }
  }

  const TRACK_GUIDES = {
    "01_": {
      track: "Topic 01 · Floors, Lifts & Parking",
      title: "Core Ratio, Stacking & Ramp Clearance",
      plainSummary: "See how a 33-storey tower fits shops at the bottom, offices in the middle, and 2 levels of parking underground, and why stopping half the lifts at Floor 17 frees up valuable floor space above.",
      plainClicks: [
        "Drag on the 3D building to spin it around and look at the stepped podium and upper tower.",
        "Switch on the Floor 17 Sky-Lobby option to see the green reclaimed floor area appear on Floors 18–32.",
        "Open the Basement Ramp tab to check if a car clears the ramp crest without scraping."
      ],
      intuition: "As a mixed-use tower rises past 70 m, a single elevator bank wastes core area on upper floors. A skylobby transfer at L17 (72 m) splits shuttle and high-rise shafts, reclaiming 42.1 m² per high-rise plate while keeping two pressurized exits >= 1/3 diagonal apart.",
      tests: [
        "Switch View Mode to 3D Orbit and drag to inspect the B1/B2 3-compartment layout (<= 3,000 m² each).",
        "Toggle L17 Express Skylobby vs single bank to see the +42.1 m² green reclaimed core zone above L17.",
        "Adjust Basement Ramp slope and check the parabolic crest sagitta against the 150 mm sedan clearance limit."
      ],
      doc: "01_Typology_Core/01_Mixed_Use_Core_and_Basement_Technical_Guide.md"
    },
    "02_": {
      track: "Topic 02 · Structure & Deep Excavation",
      title: "Outrigger Drift Control & Deep Pit Uplift",
      plainSummary: "Test how steel wind-bracing arms at Floor 17 stop a tall tower from swaying too much in cyclones, and how deep foundation piles stop the basement from floating in monsoon groundwater.",
      plainClicks: [
        "Compare 'Bare Core' against 'Core + L17 Outrigger' and watch the top sway number drop sharply.",
        "Switch Floor 4 transfer options to see how wide retail bays carry heavy tower columns above.",
        "Raise the Groundwater slider in the Excavation tab to watch tension piles engage."
      ],
      intuition: "Tall slender towers drift like a cantilever unless outrigger trusses at L17 couple the RC core to perimeter columns, inducing reverse bending and cutting top drift well below IS 16700 H/500 (280 mm). Below ground, a -9.20 m raft requires tension piles to resist hydrostatic buoyancy.",
      tests: [
        "Compare Bare Core vs L17 Outrigger in Lab 1 and watch peak wind deflection drop under Mumbai 44 m/s wind.",
        "Switch L04 Transfer between 5.0 m E350 Steel Vierendeel and 2.4 m PT Deep Girder to compare chord forces (M/z).",
        "Adjust Groundwater Table (GWT) in Lab 3 to see IS 2911 tension pile requirements activate."
      ],
      doc: "02_Structures_Tectonics/High_Rise_Structures_Tectonics_and_Deep_Excavation_Guide.md"
    },
    "03_": {
      track: "Topic 03 · Water, Power & Fire Safety",
      title: "Vertical Zoning, PHE Breaks & 12 ACH Extract",
      plainSummary: "Explore why water pipes must split halfway up so taps don't burst under extreme pressure, how express lifts move crowds, and how basement fans clear smoke during a fire.",
      plainClicks: [
        "Switch between Elevators, Water/Power Pipes, and Basement Smoke modes to see one system at a time.",
        "Look at Floor 17 to see where high-pressure chilled water is stepped down safely.",
        "Check that transformers and generators stay in Basement 1 (never Basement 2) for fire safety."
      ],
      intuition: "Pumping chilled water from B1 straight to +137 m exceeds PN16 valve ratings (>17 bar). A Titanium Plate Heat Exchanger break at L17 isolates static head below 16 bar. Meanwhile, 3 basement fire compartments extract 104.4 m³/s @ 12 ACH.",
      tests: [
        "Select Double-Deck Shuttle vs High-Rise Express in VT mode and inspect CIBSE Guide D 5-min handling capacity.",
        "Switch to MEP & PHE Stack to verify how the L17 pressure break keeps fixtures below 6.5 bar.",
        "Switch to Basement Smoke Mode and check B1 transformer/DG compliance (NBC Cl. 3.4.6.3-4)."
      ],
      doc: "03_MEP_Fire_Safety/01_HIGH_RISE_MEP_ZONING_AND_SHAFTS.md"
    },
    "04_": {
      track: "Topic 04 · Glass Facades & Sun Heat",
      title: "Solar Control, Glaser Dew-Point & Drift Racking",
      plainSummary: "Test how sunshades, double-skin glass, moisture barriers, and flexible floor joints keep Indian offices cool, bright, dry during monsoons, and safe during earthquakes.",
      plainClicks: [
        "Hover over any glass or frame layer in 3D to see what it does in plain numbers.",
        "Increase Overhang Depth or switch Façade Orientation (West vs North) to see solar heat drop.",
        "Try the Monsoon Condensation or Seismic Sway toggle to see how the curtain wall handles stress."
      ],
      intuition: "In warm-humid Indian towers, outdoor monsoon vapor drives INWARD toward cooled interiors (reversing cold-climate Glaser physics). Simultaneously, unitized 1,400 x 4,000 mm bays must accommodate ±22 mm seismic drift and 3-hr ASTM E2307 perimeter firestopping.",
      tests: [
        "Hover any layer in the 3D cutaway or 2D section to inspect its live thermal, wind, or acoustic metric.",
        "Compare Mumbai Monsoon vs Delhi Winter in the Glaser lab and observe where the vapor barrier must sit.",
        "In the DSF lab, sweep Venetian blind angle (0° to 75°) to balance buoyancy heat extraction vs 2% Daylight Factor."
      ],
      doc: "04_Facade_Envelope/01_Facade_Engineering_Technical_Guide.md"
    },
    "05_": {
      track: "Topic 05 · Energy, Water & Carbon",
      title: "Whole-Life Carbon, 260 Wp BIPV & Closed-Loop ZLD",
      plainSummary: "See how low-carbon concrete, solar glass panels on the facade, and on-site wastewater recycling cut a skyscraper's lifetime carbon and avoid sending sewage to city drains.",
      plainClicks: [
        "Switch between 'Standard Concrete' and 'Low-Carbon Mix + Solar' presets to watch upfront carbon drop.",
        "Hover over the 3D tower faces or water/energy loops to read live yearly savings.",
        "Toggle Zero Liquid Discharge (ZLD) to see how treated wastewater feeds cooling towers."
      ],
      intuition: "High-strength concrete dominates upfront A1-A5 embodied carbon, while HVAC drives 60-year B6 operational emissions. Replacing 50% OPC with GGBS/SCM cuts upfront carbon below LETI benchmarks, while 1,400 x 1,050 mm BIPV spandrels and MBR STP reuse achieve 0.0 KLD sewer discharge.",
      tests: [
        "Compare OPC Baseline vs MHR-140 Converged Target to see A1-A5 drop from >750 to ~365 kgCO2e/m².",
        "Hover over the 3D Tower zones or Energy/Water loop nodes to read live MWh/yr and KLD mass flows.",
        "Toggle North Facade BIPV or Full ZLD mode to evaluate marginal energy vs water offsets."
      ],
      doc: "05_Sustainability_Carbon/01_Whole_Life_Carbon_and_Materials_Guide.md"
    },
    "06_": {
      track: "Topic 06 · Indian City Building Rules",
      title: "National Codes vs Municipal DCR Constraints",
      plainSummary: "Compare Mumbai, Ahmedabad, Hyderabad, and Bengaluru building rules side by side in 3D to see why the exact same tower passes in one city and breaks height or setback rules in another.",
      plainClicks: [
        "Switch to the 3D Envelope tab and click Mumbai, Ahmedabad, Hyderabad, and Bengaluru to watch the allowable 3D building box resize.",
        "Inspect the 6.0 m outer road loop around the site, every city requires this space for fire trucks.",
        "Click a Fix preset for Bengaluru or Hyderabad to see how stepping down makes the tower legal."
      ],
      intuition: "The same 55,036.8 m² prototype passes Mumbai DCPR 2034 (FAR 6.00) but fails Bengaluru RMP 2015 (FAR 3.25) and Hyderabad GO 168 Table IV setback unless stepped down. Fire tender access (6.0 m loop, 9.0 m outer radius) remains non-negotiable across all cities.",
      tests: [
        "Switch between Mumbai, Ahmedabad, Hyderabad, and Bengaluru on Tab 02 to watch the 3D Allowable Envelope Shell resize live.",
        "Inspect the 6.0 m fire tender loop and podium setback zones to verify clearance margins.",
        "Test the Bengaluru FAR Cap or Hyderabad Setback Fix presets to observe code compliance recovery."
      ],
      doc: "06_Building_Codes_Compliance/01_India_4City_MixedUse_HighRise_Code_Matrix.md"
    },
    "07_": {
      track: "Topic 07 · Famous Skyscrapers Compared",
      title: "Global & Indian High-Rise Tectonic Synthesis",
      plainSummary: "Place our 140 m tower next to real skyscrapers in Mumbai, GIFT City, Bengaluru, Singapore, and London at true 1:1 scale to compare height, floor efficiency, and daylight.",
      plainClicks: [
        "Orbit the 3D skyline to see how a 140 m tower compares to 200 m–310 m skyscrapers.",
        "Turn on Core X-Ray to see where each building hides its elevators and stairs.",
        "Open the Radar chart to compare structural, daylight, and carbon scores."
      ],
      intuition: "Comparing MHR-140 against CapitaSpring, The Shard, Commerzbank, Kohinoor Square, and GIFT City reveals how core geometry, dual-function transfer/refuge decks (L04, L17), and 1,400 mm unitized modules shape 84% plate efficiency.",
      tests: [
        "Orbit the 3D Skyline view to compare MHR-140 massing directly against global and Indian precedents.",
        "Toggle Core & Structural X-Ray to inspect how eccentric vs central cores alter floor plate depth.",
        "Inspect the 0-100 Normalized Composite Radar to weigh structural efficiency vs daylight and carbon."
      ],
      doc: "07_Precedents_Case_Studies/00_PRECEDENT_TEARDOWN_AND_COMPARATIVE_MATRIX.md"
    }
  };

  const GLOSSARY_TERMS = [
    ["FAR / FSI", "Floor Area Ratio (or Floor Space Index): total building floor area divided by plot area. Cities cap this to control density."],
    ["GFA vs BUA", "GFA is usable above-ground floor area; BUA (Built-Up Area) includes basements, shafts, and service decks."],
    ["Core", "The central concrete spine of a skyscraper holding elevators, fire stairs, and main water/power shafts."],
    ["NTG Efficiency", "Net-to-Gross ratio: percentage of a floor that is actually rentable/usable after subtracting the core and columns."],
    ["Podium", "The wider lower 3–4 floors (often shops or lobbies) before the narrower office tower rises above."],
    ["Transfer Truss", "A deep steel bridge-like floor (here at Floor 4) that carries upper tower columns over wide column-free retail bays below."],
    ["Outrigger", "Stiff steel arms at Floor 17 tying the central concrete core to outer columns, cutting wind sway by up to 70%."],
    ["Diaphragm Wall (D-Wall)", "A deep underground concrete retaining wall built before digging basements to hold back soil and groundwater."],
    ["Hydrostatic Uplift", "Upward water pressure from monsoon groundwater trying to push a deep basement upward like a boat."],
    ["Pressure Break (PHE)", "A Plate Heat Exchanger at Floor 17 that splits water pipes into lower and upper loops so valves don't burst."],
    ["Smoke Extract (ACH)", "Air Changes per Hour: how many times per hour giant fans replace smoky air in a basement during a fire (12 ACH)."],
    ["SHGC", "Solar Heat Gain Coefficient (0 to 1): fraction of sun heat that passes through glass. Lower = cooler indoors."],
    ["WWR", "Window-to-Wall Ratio: percentage of a building's outer wall that is glass instead of solid spandrel."],
    ["SEF", "Shading Equivalent Factor: multiplier from ECSBC / ECBC showing how much external overhangs/fins block solar heat."],
    ["Double-Skin Facade (DSF)", "Two layers of glass with an air cavity between them; hot air rises out the top while blinds bounce daylight inside."],
    ["Glaser Dew-Point", "A physics check showing if humid air will condense into hidden water droplets inside a wall."],
    ["OITC", "Outdoor-Indoor Transmission Class: rating of how well a facade blocks traffic and city noise."],
    ["Stack Joint", "A telescopic horizontal gap between factory-made glass panels that lets floors sway safely in wind or quakes."],
    ["BIPV", "Building-Integrated Photovoltaics: solar panels built directly into opaque facade glass bands to generate electricity."],
    ["GGBS / LC³ Concrete", "Low-carbon concrete replacing ordinary cement with slag (GGBS) or calcined clay (LC³) to cut CO2."],
    ["EAF Steel", "Recycled steel melted in an Electric Arc Furnace using cleaner power, cuts steel carbon by ~70%."],
    ["Zero Liquid Discharge (ZLD)", "Treating 100% of wastewater on-site for reuse in cooling and flushing so zero sewage leaves the plot."],
    ["LETI 2030", "An international low-carbon benchmark targeting <= 350 kgCO2e/m² upfront embodied carbon."],
    ["NBC / IS / ECSBC Codes", "India's National Building Code (fire/life safety), Indian Standards (wind/seismic), and Energy Conservation & Sustainable Building Code."]
  ];

  function initLearnDrawer() {
    const m = (window.location.pathname || "").match(/\/(0[1-7]_)[^/]+\//i);
    if (!m) return;
    const g = TRACK_GUIDES[m[1]];
    if (!g) return;

    const btnWrap = document.createElement("div");
    btnWrap.className = "lg-guide-bar";
    btnWrap.innerHTML = '<button type="button" class="lg-guide-pill ag-help-fab" id="lgGuideOpenBtn" aria-label="Open Plain-English Help and Glossary"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg><span>Help &amp; Glossary</span></button>';
    document.body.appendChild(btnWrap);

    const bd = document.createElement("div");
    bd.className = "lg-drawer-backdrop";
    const drawer = document.createElement("aside");
    drawer.className = "lg-drawer ag-help-drawer";
    drawer.setAttribute("aria-label", "Interactive Help and Glossary");
    drawer.innerHTML =
      `<div class="lg-drawer-head">` +
      `<div><div class="lg-drawer-eyebrow">${g.track}</div><div class="lg-drawer-title">${g.title}</div></div>` +
      `<button type="button" class="lg-drawer-close" aria-label="Close guide"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>` +
      `</div>` +
      `<div class="lg-drawer-tabs" role="tablist">` +
      `<button type="button" class="lg-dtab active" data-dtab="start">Start Here</button>` +
      `<button type="button" class="lg-dtab" data-dtab="eng">Engineer</button>` +
      `<button type="button" class="lg-dtab" data-dtab="gloss">Glossary</button>` +
      `</div>` +
      `<div class="lg-dpanel" data-dpanel="start">` +
      `<div class="lg-drawer-sec"><h4>What This Tool Shows</h4><p>${g.plainSummary}</p></div>` +
      `<div class="lg-drawer-sec" style="margin-top:10px;"><h4>What To Click First</h4><ol>${g.plainClicks.map(t => `<li>${t}</li>`).join("")}</ol></div>` +
      `<div class="lg-drawer-sec" style="margin-top:10px;"><h4>3D Controls</h4><p>Drag to rotate · Right-drag (or Shift+drag) to pan · Scroll to zoom · Hover any part for details.</p></div>` +
      `</div>` +
      `<div class="lg-dpanel" data-dpanel="eng" style="display:none;">` +
      `<div class="lg-drawer-sec"><h4>Engineering Intuition</h4><p>${g.intuition}</p></div>` +
      `<div class="lg-drawer-sec" style="margin-top:10px;"><h4>Verification Experiments</h4><ol>${g.tests.map(t => `<li>${t}</li>`).join("")}</ol></div>` +
      `</div>` +
      `<div class="lg-dpanel" data-dpanel="gloss" style="display:none;">` +
      `<input type="search" class="lg-gloss-search" id="lgGlossSearch" placeholder="Search any term (e.g. FAR, Outrigger, SHGC)..." aria-label="Search glossary">` +
      `<div class="lg-gloss-list" id="lgGlossList"></div>` +
      `</div>` +
      `<a class="lg-drawer-cta" href="../learn.html?doc=${encodeURIComponent(g.doc)}">Read Full Track Guide &rarr;</a>`;

    document.body.appendChild(bd);
    document.body.appendChild(drawer);

    const glossList = drawer.querySelector("#lgGlossList");
    const glossSearch = drawer.querySelector("#lgGlossSearch");
    function renderGloss(q) {
      const term = (q || "").trim().toLowerCase();
      const filtered = GLOSSARY_TERMS.filter(([k, v]) => !term || k.toLowerCase().includes(term) || v.toLowerCase().includes(term));
      glossList.innerHTML = filtered.length
        ? filtered.map(([k, v]) => `<div class="lg-gloss-item"><strong>${k}</strong><span>${v}</span></div>`).join("")
        : `<p style="font-size:13px;color:var(--ag-muted);">No matching terms found.</p>`;
    }
    renderGloss("");
    glossSearch.addEventListener("input", () => renderGloss(glossSearch.value));

    drawer.querySelectorAll(".lg-dtab").forEach((tb) => {
      tb.addEventListener("click", () => {
        const key = tb.dataset.dtab;
        drawer.querySelectorAll(".lg-dtab").forEach((b) => b.classList.toggle("active", b === tb));
        drawer.querySelectorAll(".lg-dpanel").forEach((p) => { p.style.display = p.dataset.dpanel === key ? "block" : "none"; });
      });
    });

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

  const ACRONYM_HINTS = [
    [/\bSHGC\b/i, "SHGC (Solar Heat Gain Coefficient, 0–1): fraction of sun heat passing through glass. Lower = cooler indoors."],
    [/\bVLT\b/i, "VLT (Visible Light Transmittance): percentage of natural daylight passing through the glass."],
    [/\bWWR\b/i, "WWR (Window-to-Wall Ratio): percentage of the outer wall that is glass."],
    [/\bSEF\b/i, "SEF (Shading Equivalent Factor): ECSBC / ECBC multiplier showing how much external sunshades cut heat gain."],
    [/\bOITC\b/i, "OITC: rating (in dB) of how well the facade blocks outdoor city and traffic noise."],
    [/\bVCL\b/i, "VCL (Vapor Control Layer): moisture barrier stopping humid monsoon air from condensing inside insulation."],
    [/\bDSF\b/i, "DSF (Double-Skin Facade): two glass skins with a ventilated cavity that exhausts trapped solar heat."],
    [/\bPHE\b/i, "PHE (Plate Heat Exchanger): splits water loops at Floor 17 so high pressure doesn't burst lower-floor valves."],
    [/\bACH\b/i, "ACH (Air Changes per Hour): how many times per hour fans replace smoky basement air during a fire."],
    [/\bERV\b/i, "ERV (Energy Recovery Ventilator): transfers coolness from stale exhaust air to fresh incoming air."],
    [/\bBIPV\b/i, "BIPV: solar electricity panels built directly into opaque facade glass bands."],
    [/\bGGBS\b|\bSCM\b|\bLC³\b|\bLC3\b/i, "Low-carbon cement replacements (slag / calcined clay) that cut concrete CO2 by 40–60%."],
    [/\bOPC\b/i, "OPC (Ordinary Portland Cement): standard high-carbon cement baseline."],
    [/\bEAF\b/i, "EAF (Electric Arc Furnace): recycled steel made with ~70% lower carbon than blast-furnace (BOF) steel."],
    [/\bZLD\b/i, "ZLD (Zero Liquid Discharge): recycling 100% of wastewater on-site so zero sewage enters city drains."],
    [/\bNTG\b/i, "NTG (Net-to-Gross): percentage of floor area that is usable workspace after subtracting lifts, stairs, and columns."],
    [/\bFAR\b|\bFSI\b/i, "FAR / FSI: total building floor area divided by site plot area."],
    [/\bGFA\b|\bBUA\b/i, "GFA is above-ground floor area; BUA includes basements and service areas."],
    [/\bD-Wall\b/i, "Diaphragm Wall: deep concrete perimeter wall built in the ground before excavating basements."],
    [/\bGWT\b/i, "GWT (Groundwater Table): underground water level that pushes upward on deep basements."]
  ];

  function initAcronymTooltips() {
    document.querySelectorAll("label, button, .kpi-k, .kpi-label, th, h3, h4").forEach((el) => {
      if (el.title) return;
      const txt = (el.textContent || "").trim();
      if (!txt || txt.length > 90) return;
      for (let i = 0; i < ACRONYM_HINTS.length; i++) {
        if (ACRONYM_HINTS[i][0].test(txt)) {
          el.title = ACRONYM_HINTS[i][1];
          break;
        }
      }
    });
  }

  function initQuickStartBar() {
    const m = (window.location.pathname || "").match(/\/(0[1-7]_)[^/]+\//i);
    if (!m) return;
    const g = TRACK_GUIDES[m[1]];
    if (!g) return;
    try { if (sessionStorage.getItem("ag-qs-" + m[1]) === "1") return; } catch (_) {}

    const bar = document.createElement("div");
    bar.className = "ag-quickstart-bar";
    bar.innerHTML =
      `<div style="min-width:0;flex:1;"><strong>In Plain English:</strong> ${g.plainSummary} <span class="ag-qs-hint">(Hover any acronym for its meaning.)</span></div>` +
      `<div class="ag-qs-actions">` +
      `<button type="button" class="ag-qs-btn ag-qs-btn-primary" id="agQsHelpBtn">Steps &amp; Glossary</button>` +
      `<button type="button" class="ag-qs-btn" id="agQsCloseBtn" aria-label="Dismiss tip">Got it &times;</button>` +
      `</div>`;
    const firstMain = document.body.querySelector(".app-shell, .shell, .wrap, .container, main, header, .topbar");
    if (firstMain && firstMain.parentNode === document.body) {
      document.body.insertBefore(bar, firstMain);
    } else {
      document.body.prepend(bar);
    }
    bar.querySelector("#agQsHelpBtn").addEventListener("click", () => {
      const guideBtn = document.getElementById("lgGuideOpenBtn");
      if (guideBtn) guideBtn.click();
    });
    bar.querySelector("#agQsCloseBtn").addEventListener("click", () => {
      bar.remove();
      try { sessionStorage.setItem("ag-qs-" + m[1], "1"); } catch (_) {}
    });
  }

  function initSkipLink() {
    if (isEmbedded || document.querySelector(".ag-skip-link")) return;
    const mainEl = document.querySelector("main");
    if (!mainEl) return;
    if (!mainEl.id) mainEl.id = "mainContent";
    const a = document.createElement("a");
    a.className = "ag-skip-link";
    a.href = "#" + mainEl.id;
    a.textContent = "Skip to main content";
    document.body.prepend(a);
  }

  function hydrateSimulatorFromProject() {
    if (!/\/(0[1-7]_)[^/]+\//i.test(window.location.pathname || "")) return 0;
    try {
      if (new URLSearchParams(window.location.search).get("ref") === "1") return 0;
    } catch (_) {}
    let proj = null;
    try { proj = JSON.parse(localStorage.getItem("strata-project") || "null"); } catch (_) {}
    if (!proj || !proj.computed) return 0;
    const c = proj.computed;
    let hydratedCount = 0;

    const setRange = (id, rawVal) => {
      const el = document.getElementById(id);
      if (!el || !Number.isFinite(Number(rawVal))) return;
      const min = el.min !== "" ? parseFloat(el.min) : -Infinity;
      const max = el.max !== "" ? parseFloat(el.max) : Infinity;
      const step = el.step && el.step !== "any" ? parseFloat(el.step) : 0;
      let v = Math.max(min, Math.min(max, Number(rawVal)));
      if (step > 0 && Number.isFinite(min)) v = min + Math.round((v - min) / step) * step;
      v = Math.max(min, Math.min(max, Number(v.toFixed(4))));
      if (String(el.value) !== String(v)) {
        el.value = String(v);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      }
      hydratedCount++;
    };

    const setCitySelect = (id, cityId) => {
      const sel = document.getElementById(id);
      if (!sel || sel.tagName !== "SELECT" || !sel.options.length) return;
      const opts = Array.from(sel.options);
      const fallbackMap = {
        mumbai: ["mumbai"],
        delhi: ["delhi", "hyderabad", "ahmedabad"],
        gurugram: ["delhi", "hyderabad", "ahmedabad"],
        chandigarh: ["delhi", "hyderabad", "ahmedabad"],
        ahmedabad: ["ahmedabad", "delhi", "hyderabad"],
        hyderabad: ["hyderabad", "bengaluru"],
        bengaluru: ["bengaluru", "hyderabad"],
        pune: ["mumbai", "hyderabad"],
        chennai: ["mumbai", "hyderabad"],
        kolkata: ["mumbai", "ahmedabad"],
        kochi: ["mumbai", "bengaluru"]
      };
      const prefs = fallbackMap[String(cityId || "mumbai").toLowerCase()] || ["mumbai"];
      let matched = null;
      for (const want of prefs) {
        matched = opts.find(o => o.value.toLowerCase() === want || o.textContent.toLowerCase().includes(want));
        if (matched) break;
      }
      if (matched && sel.value !== matched.value) {
        sel.value = matched.value;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
        sel.dispatchEvent(new Event("input", { bubbles: true }));
      }
      if (matched) hydratedCount++;
    };

    const setExactSelect = (id, val) => {
      const sel = document.getElementById(id);
      if (!sel || sel.tagName !== "SELECT") return;
      const found = Array.from(sel.options).find(o => o.value === String(val));
      if (found) {
        if (sel.value !== found.value) {
          sel.value = found.value;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
          sel.dispatchEvent(new Event("input", { bubbles: true }));
        }
        hydratedCount++;
      }
    };

    const plate = Number(proj.plate) || 1550;
    const plateW = Math.sqrt(plate * 1.5);
    const plateD = plate / Math.max(10, plateW);

    // Track 01
    setRange("cInPlot", c.plotArea);
    setRange("cInFar", c.far);
    setRange("inPlateW", plateW);
    setRange("inPlateD", plateD);
    // Track 03
    setCitySelect("hvacCity", proj.city);
    setRange("fFlr", proj.floors);
    // Track 04 & 05
    setCitySelect("citySelect", proj.city);
    setCitySelect("hCity", proj.city);
    setCitySelect("wCity", proj.city);
    setRange("wZSlider", c.crownH);
    setRange("wHeight", c.crownH);
    // Track 05 WLC
    setRange("in-super-gia", c.gfa);
    setRange("in-base-gia", Math.max(10000, (c.bua || 0) - (c.gfa || 0)));
    if (proj.concrete) {
      setExactSelect("in-sub-mix", proj.concrete === "opc" ? "OPC_100" : (proj.concrete === "lc3" ? "GGBS_70" : "GGBS_50"));
      setExactSelect("in-sup-mix", proj.concrete === "opc" ? "OPC_100" : (proj.concrete === "lc3" ? "LC3" : "GGBS_50"));
    }
    if (proj.steelZld) {
      setExactSelect("in-steel", proj.steelZld === "eaf" ? "Scrap_Green_EAF" : "BOF_Virgin");
    }
    // Track 06
    setRange("inPlotArea", c.plotArea);
    setRange("inTowerFloors", Math.max(1, (Number(proj.floors) || 32) - (Number(proj.podium) || 4)));
    const roadSel = document.getElementById("inRoad");
    if (roadSel && roadSel.tagName === "SELECT" && Number.isFinite(Number(proj.road))) {
      const roadVal = Math.round(Number(proj.road));
      const existing = Array.from(roadSel.options).find(o => !o.dataset.agSyncedRoad && parseFloat(o.value) === roadVal);
      if (existing) {
        roadSel.querySelectorAll('option[data-ag-synced-road="1"]').forEach(o => o.remove());
        setExactSelect("inRoad", existing.value);
      } else {
        let dyn = roadSel.querySelector('option[data-ag-synced-road="1"]');
        if (!dyn) {
          dyn = document.createElement("option");
          dyn.dataset.agSyncedRoad = "1";
          roadSel.appendChild(dyn);
        }
        dyn.value = String(roadVal);
        dyn.textContent = `${roadVal} m (Synced from Studio)`;
        setExactSelect("inRoad", String(roadVal));
      }
    }
    // Track 07
    setCitySelect("grid-city", proj.city);
    setCitySelect("sol-city", proj.city);

    if (hydratedCount > 0 && window.agSyncControls) window.agSyncControls();
    return hydratedCount;
  }

  function initActiveProjectStrip() {
    if (!/\/(0[1-7]_)[^/]+\//i.test(window.location.pathname || "")) return;
    const escTxt = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    let strip = null;
    const isRefMode = (() => { try { return new URLSearchParams(window.location.search).get("ref") === "1"; } catch (_) { return false; } })();
    function renderStrip() {
      let proj = null;
      try { proj = JSON.parse(localStorage.getItem("strata-project") || "null"); } catch (_) {}
      if (!proj || !proj.computed) {
        if (strip) { strip.remove(); strip = null; }
        return;
      }
      const c = proj.computed;
      const col = c.farPass ? "var(--pass, #15693F)" : "var(--fail, #B42318)";
      if (!strip) {
        strip = document.createElement("div");
        strip.className = "ag-project-strip";
        const firstMain = document.body.querySelector(".ag-quickstart-bar, .app-shell, .shell, .wrap, .container, main, header, .topbar");
        if (firstMain && firstMain.parentNode === document.body) document.body.insertBefore(strip, firstMain);
        else document.body.prepend(strip);
      }
      const toggleUrl = (() => {
        try {
          const u = new URL(window.location.href);
          if (isRefMode) u.searchParams.delete("ref");
          else u.searchParams.set("ref", "1");
          return u.pathname + u.search;
        } catch (_) { return isRefMode ? "?" : "?ref=1"; }
      })();
      strip.innerHTML =
        `<div><strong style="color:var(--ag-accent);">Your Active Tower:</strong> ${escTxt(proj.name || "Custom Tower")} &middot; ${escTxt(c.cityName)} &middot; ${escTxt(proj.floors)}F (+${escTxt(c.crownH)} m) &middot; <strong style="color:${col};">FAR ${escTxt(c.far)}</strong> &middot; ${escTxt(c.a1a5)} kgCO₂e/m²<span class="ag-sync-pill">${isRefMode ? "140 m Ref Mode" : "Synced to Your Tower"}</span></div>` +
        `<div style="display:flex;gap:12px;align-items:center;"><a href="${escTxt(toggleUrl)}">${isRefMode ? "Sync My Tower" : "140 m Ref"}</a><a href="../studio.html">Edit in Studio &rarr;</a></div>`;
    }
    renderStrip();
    window.addEventListener("storage", (e) => {
      if (!e.key || e.key === "strata-project") {
        renderStrip();
        hydrateSimulatorFromProject();
      }
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    initThemeSync();
    initBackdrop();
    initTabRedrawFix();
    initSkipLink();
    if (!isEmbedded) {
      ensureBackButton();
      initLearnDrawer();
      initQuickStartBar();
      initActiveProjectStrip();
    }
    enhanceSelectsToPills();
    enhanceRanges();
    initAcronymTooltips();
    try {
      const qTab = new URLSearchParams(window.location.search).get("tab");
      if (qTab) {
        requestAnimationFrame(() => setTimeout(() => activateSimTab(qTab), 80));
      }
    } catch (_) {}
    setTimeout(() => { try { hydrateSimulatorFromProject(); } catch (_) {} }, 150);
    setTimeout(initGsapMotion, 40);
    try {
      const isRootLevel = !/\/0[1-7]_/i.test(window.location.pathname || "");
      const isSecureOrLocal = window.location.protocol === "https:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
      if (!isEmbedded && isRootLevel && isSecureOrLocal && "serviceWorker" in navigator) {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      }
    } catch (_) {}
    // Local-only error ring buffer & load timing (zero network/PII)
    try {
      const logErr = (kind, msg) => {
        try {
          const buf = JSON.parse(localStorage.getItem("strata-error-log") || "[]");
          buf.push({ t: new Date().toISOString(), p: location.pathname, kind, msg: String(msg || "").slice(0, 240) });
          localStorage.setItem("strata-error-log", JSON.stringify(buf.slice(-20)));
        } catch (_) {}
      };
      window.addEventListener("error", (ev) => logErr("error", ev.message));
      window.addEventListener("unhandledrejection", (ev) => logErr("rejection", ev.reason && ev.reason.message || ev.reason));
      window.addEventListener("load", () => {
        try {
          const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
          if (nav) window.__strataPerf = { dclMs: Math.round(nav.domContentLoadedEventEnd), loadMs: Math.round(nav.loadEventEnd) };
        } catch (_) {}
      }, { once: true });
    } catch (_) {}
  });
})();
