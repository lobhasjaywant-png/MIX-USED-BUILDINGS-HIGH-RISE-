# How Strata India Works

**Strata India** is an interactive mixed-use high-rise creation and learning studio for Indian cities. Instead of only reading about a fixed example tower, you start in **Step 1 (`studio.html`)** by creating your own building, manually or by importing CAD (`.dxf`), Revit BIM (`.ifc`), Rhino (`.3dm`), or 3D (`.obj`/`.glb`) geometry, and then learn how to make it legal, structurally sound, visually iconic, and low-carbon.

---

## Where to Start (Depending on Who You Are)

| If you are... | Start here | What you will see |
|---|---|---|
| **Creating or importing your own building** | [studio.html](studio.html) → **Design Studio** | Pick any of 11 Indian cities (or Custom rules), set plot/floors/program/form/facade aesthetics manually, or upload `.dxf` / `.ifc` / `.3dm` / `.obj` / `.glb` files. |
| **Learning step-by-step from scratch** | [module.html?c=1](module.html?c=1) → **Guided Course** | Plain-English explanations on the left, live 3D visualiser on the right, **Your Building** status bar, **Show me →** spotlights, and Quick Checks. |
| **Stress-testing feasibility or codes** | [calculator.html](calculator.html) or [codes.html](codes.html) | 11-city FAR/wind-vs-seismic/HVAC/water/carbon matrix auto-synced with your Studio project via `assets/strata-engine.js` + searchable NBC 2016, IS 16700:2023, IS 1893:2016, IS 875 (+Amd 2), ECSBC 2024, CEA v21.0, and EN 15978 / RICS 2023 clauses. |

---

## The 8-Chapter Creation & Learning Path (`module.html?c=1..8&s=0..`)

1. **Part A · Create & Locate Your Building:**
   - **Chapter 1 · Create or Import Your Tower** — Build your mixed-use brief manually or upload `.dxf`, `.ifc`, `.3dm`, `.obj`, or `.glb`, then shape massing form, facade aesthetics, and low-carbon mixes.
   - **Chapter 2 · City Rules Decide the Size** — Why can the same tower be legal in Mumbai but break FAR or setback rules in Bengaluru or Hyderabad?
   - **Chapter 3 · Floors, Lifts & Parking** — How do shops, offices, homes, lifts, and basement ramps stack without wasting space?
2. **Part B · Make It Stand & Stay Safe:**
   - **Chapter 4 · Standing Up & Digging Down** — How does your tower resist cyclone wind, transfer wide podium spans, and anchor against wet ground?
   - **Chapter 5 · Lifts, Water & Fire Safety** — How do water pressure breaks, express lifts, and 12 ACH smoke fans keep 3,000 people safe?
3. **Part C · Make It Beautiful & Low-Carbon:**
   - **Chapter 6 · Beauty, Facade & Climate Skin** — How do you shape shading fins, double-skin glass, and monsoon-proof joints so your tower looks distinct and stays cool?
   - **Chapter 7 · Energy, Water & Carbon Savings** — How do low-carbon slag concrete, recycled steel, solar glass, and ZLD water loops cut lifetime CO₂?
4. **Part D · Benchmark Against Real Towers:**
   - **Chapter 8 · Compare with Real Skyscrapers** — How does your design stack up at 1:1 scale against benchmark Indian and global mixed-use towers?

Legacy links using `?m=01..07&step=i` are translated automatically inside `module.html`.

---

## Platform Map

1. **Home (`index.html`)** — Shows a 3D tower you can explode by layer, links to the Creation Studio, and tracks your 8-chapter progress (including a *Continue: Chapter N* shortcut saved in `localStorage['strata-last']`).
2. **Guided Course (`module.html`)** — Covers all 8 chapters (19 live interactive steps, zero static slides) with a **`Plain English | Engineer`** toggle (`strata-level`), a **"What you're looking at"** orientation box, one-click **`Show me →`** spotlight buttons that highlight the exact control inside the simulator, per-mode step checklists (`mhr140-progress`), and chapter Quick Checks (`strata-quiz`).
3. **11-City Matrix (`calculator.html`)** — Starts with core sliders (Plot Area, Floors, Basements, Road Width) and a live 3D tower + pass/fail verdict powered by the unified `assets/strata-engine.js` physics engine, with bidirectional `localStorage['strata-project']` sync back to `studio.html` and an expandable **Advanced Engineer Controls** panel for plate size, solar shading, and carbon mixes.
4. **Interactive Labs Directory (`simulators.html`)** — Organizes all 14 interactive 2D/3D labs by engineering question. Standalone labs include a 1-line **In Plain English** orientation bar, active tower hydration, hover tooltips on engineering acronyms, and a floating **`Help & Glossary`** drawer in the bottom-right corner.
5. **Codes Reference (`codes.html`)** — Filterable lookup of Indian and international standards across all 11 metropolitan jurisdictions.
