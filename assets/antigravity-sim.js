/* Antigravity Design Expert — GSAP Motion, 3D SVG Perspective & Tactile Option Enhancer */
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
            grp.querySelectorAll(".ag-pill-opt").forEach((b, j) => b.classList.toggle("active", j === idx));
          });
          grp.appendChild(btn);
        });
        sel.addEventListener("change", () => {
          grp.querySelectorAll(".ag-pill-opt").forEach((b, j) => b.classList.toggle("active", j === sel.selectedIndex));
        });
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
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    inp.style.background = `linear-gradient(to right, var(--ag-accent) 0%, var(--ag-accent) ${pct}%, rgba(128,128,128,0.25) ${pct}%, rgba(128,128,128,0.25) 100%)`;
  }

  function enhanceRanges() {
    document.querySelectorAll('input[type="range"]').forEach((inp) => {
      paintRangeProgress(inp);
      inp.addEventListener("input", () => paintRangeProgress(inp));
    });
  }

  function enhanceSvgStages3D() {
    const candidates = document.querySelectorAll(".svg-box, .canvas-wrap, .stage-wrap, #svgStage");
    candidates.forEach((box) => {
      if (box.dataset.ag3d) return;
      if (!box.querySelector("svg, canvas")) return;
      if (box.closest(".arch-tut-fig")) return;
      box.dataset.ag3d = "1";
      box.classList.add("ag-3d-shell");

      const bar = document.createElement("div");
      bar.className = "ag-3d-toolbar";
      bar.innerHTML = `
        <span>ARCHITECTURAL STAGE · 2D ORTHO / 3D SPATIAL</span>
        <div style="display:flex;gap:5px;">
          <button type="button" class="ag-3d-btn active" data-mode="2d">2D Ortho</button>
          <button type="button" class="ag-3d-btn" data-mode="3d">3D Tilt</button>
          <button type="button" class="ag-3d-btn" data-mode="iso">Isometric</button>
        </div>
      `;
      box.insertAdjacentElement("beforebegin", bar);

      bar.querySelectorAll(".ag-3d-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          bar.querySelectorAll(".ag-3d-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          box.classList.remove("is-3d", "is-iso");
          box.style.removeProperty("--ag-rx");
          box.style.removeProperty("--ag-ry");
          if (btn.dataset.mode === "3d") box.classList.add("is-3d");
          if (btn.dataset.mode === "iso") box.classList.add("is-iso");
        });
      });

      if (!reduced && window.matchMedia && window.matchMedia("(hover: hover)").matches) {
        box.addEventListener("mousemove", (e) => {
          if (!box.classList.contains("is-3d") && !box.classList.contains("is-iso")) return;
          const r = box.getBoundingClientRect();
          const dx = ((e.clientX - r.left) / r.width - 0.5) * 14;
          const dy = ((e.clientY - r.top) / r.height - 0.5) * -10;
          const baseX = box.classList.contains("is-iso") ? 32 : 15;
          const baseY = box.classList.contains("is-iso") ? 0 : -11;
          box.style.setProperty("--ag-rx", `${baseX + dy}deg`);
          box.style.setProperty("--ag-ry", `${baseY + dx}deg`);
        });
        box.addEventListener("mouseleave", () => {
          box.style.removeProperty("--ag-rx");
          box.style.removeProperty("--ag-ry");
        });
      }
    });
  }

  function initGsapMotion() {
    if (reduced || !window.gsap) return;
    if (document.querySelector(".hero-reveal")) return;
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    const panels = document.querySelectorAll(".panel, .card");
    if (panels.length) {
      gsap.from(panels, {
        y: 20, opacity: 0, duration: 0.55, stagger: 0.08, ease: "power2.out",
        clearProps: "transform,opacity"
      });
    }

    const kpis = document.querySelectorAll(".kpi");
    if (kpis.length) {
      gsap.from(kpis, {
        y: 14, opacity: 0, duration: 0.45, stagger: 0.06, delay: 0.12, ease: "power2.out",
        clearProps: "transform,opacity"
      });
    }

    if (window.ScrollTrigger) {
      const tut = document.querySelector(".arch-tut-footer");
      if (tut) {
        gsap.from(tut, {
          y: 26, opacity: 0, duration: 0.55, ease: "power2.out", clearProps: "transform,opacity",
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

    document.querySelectorAll(".tab-btn, .mode-btn, .city-tab").forEach((b) => {
      b.addEventListener("click", () => {
        setTimeout(() => {
          document.querySelectorAll(".ag-3d-shell > svg, .ag-3d-shell > canvas").forEach((s) => {
            gsap.fromTo(s, { opacity: 0.55 }, { opacity: 1, duration: 0.25, ease: "power2.out" });
          });
        }, 16);
      });
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    initBackdrop();
    enhanceSelectsToPills();
    enhanceRanges();
    enhanceSvgStages3D();
    setTimeout(initGsapMotion, 40);
  });
})();
