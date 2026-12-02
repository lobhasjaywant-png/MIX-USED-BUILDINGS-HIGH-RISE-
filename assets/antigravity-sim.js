/* Antigravity Design Expert — GSAP Motion & Tactile Option Enhancer (No Fake 2D Tilting) */
(function () {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initBackdrop() {
    if (document.querySelector(".ag-backdrop")) return;
    const bd = document.createElement("div");
    bd.className = "ag-backdrop";
    bd.setAttribute("aria-hidden", "true");
    bd.innerHTML = '<div class="ag-backdrop-grid" id="agParallaxGrid"></div>';
    document.body.prepend(bd);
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

        // Keep pill UI synced even if script sets sel.value programmatically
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
    inp.style.background = `linear-gradient(to right, var(--ag-accent) 0%, var(--ag-accent) ${pct}%, rgba(128,128,128,0.25) ${pct}%, rgba(128,128,128,0.25) 100%)`;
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
        y: 18, opacity: 0, duration: 0.5, stagger: 0.07, ease: "power2.out",
        clearProps: "transform,opacity"
      });
    }

    const kpis = document.querySelectorAll(".kpi");
    if (kpis.length) {
      gsap.from(kpis, {
        y: 12, opacity: 0, duration: 0.42, stagger: 0.05, delay: 0.1, ease: "power2.out",
        clearProps: "transform,opacity"
      });
    }

    if (window.ScrollTrigger) {
      const tut = document.querySelector(".arch-tut-footer");
      if (tut) {
        gsap.from(tut, {
          y: 22, opacity: 0, duration: 0.5, ease: "power2.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: tut, start: "top 92%", once: true }
        });
      }
      const grid = document.getElementById("agParallaxGrid");
      if (grid) {
        gsap.to(grid, {
          yPercent: -10, ease: "none",
          scrollTrigger: { trigger: document.body, scrub: true }
        });
      }
    }
  }

  window.addEventListener("DOMContentLoaded", () => {
    initBackdrop();
    enhanceSelectsToPills();
    enhanceRanges();
    setTimeout(initGsapMotion, 40);
  });
})();
