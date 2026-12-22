![Strata India — Mixed-Use High-Rise Studio](assets/og-card.png)

# Strata India — Mixed-Use High-Rise Studio & Engineering Workbench

An interactive, zero-backend browser workbench for **mixed-use high-rise architecture, Indian city code feasibility, CAD/BIM interoperability, facade climate physics, and whole-life carbon** across **11 major Indian metropolitan hubs** (plus custom rules).

Built for **architects, structural/MEP/facade engineers, urban planners, and learners** to design or import a tower, test NBC 2016 / IS 16700 / ECBC 2017 / RPwD 2021 rules, optimize carbon with Harness², and export 1:1 SI meter deliverables directly in the browser.

---

## Core Modules

| Surface | Entry File | What You Can Do |
|---|---|---|
| **Home Hub** | `index.html` | Interactive 3D stratum massing preview synced to your active tower, 8-chapter learning path, and progress tracking. |
| **Tower Creation Studio** | `studio.html` | Design manually or drop **`.DXF`**, **`.IFC`**, **`.3DM`**, **`.OBJ`**, **`.GLB`**, or **`.strata.json`** files (with horizontal **3D section slicer**). Includes live **3D / 2D Plan / 2D Section** views, latitude-driven **solar shadow study**, **Option A vs. B** comparison, **shareable URLs**, **NBC 2016 / IS 16700 / ECBC / RPwD Red-Team checks**, **Harness² Propose–Probe–Compose Optimizer**, and **ISO 19650 (S0 / P01)** 1:1 SI exports (`.IFC` IFC4, `.GLB`, `.OBJ`, `.DXF` plan, `.SVG` sheet, **RERA/Cost `.CSV` BOQ**, `.strata.json`, and **Print / PDF Dossier**). |
| **8-Chapter Guided Course** | `module.html` | Action-first split-screen tutorial pairing Plain-English & Engineer modes, **live "For Your Tower" engineering insights**, theme-adaptive editorial diagrams, checklists, live 3D labs, and printable **Course Summary PDF**. |
| **11-City Feasibility Matrix** | `calculator.html` | Compare road-width FAR caps, IS 875 crown wind suction, ECBC 2017 SHGC/SEF shading, and EN 15978 A1–A5 carbon across 11 Indian cities via the unified `assets/strata-engine.js` engine (with bidirectional Studio sync). |
| **14 Interactive Labs** | `simulators.html` | Direct access to all 14 interactive 3D/2D engineering labs (Studio, core stacking, L17 outriggers, L04 transfer trusses, deep excavation, MEP pressure breaks, 12 ACH basement smoke, DSF daylight, Glaser monsoon condensation, unitized firestop drift, BIPV/ZLD, 4-city envelope solver, and 1:1 precedent skyline), auto-synced to your active tower. |
| **Governing Codes Reference** | `codes.html` | Searchable reference for NBC 2016, IS 875/1893/16700, ECBC 2017, RPwD 2021, EN 15978, ISO 19650, and municipal DCRs. |

---

## 11 Covered Indian Cities & Jurisdictions

| City / Region | Governing DCR / Authority | ECBC Climate | IS 1893 Seismic | IS 875 Wind ($V_b$) | Typical Subsurface / 2B Retaining Driver |
|---|---|---|---|---|---|
| **Mumbai** | DCPR 2034 (MCGM) | Warm-Humid | Zone III (`0.16`) | `44 m/s` | High GWT, marine clay / basalt — D-wall + tension piles |
| **Delhi NCR** | MPD 2041 · DDA | Composite | **Zone IV (`0.24`)** | `47 m/s` | Yamuna alluvium / Aravalli rock — ductile detailing & shoring |
| **Ahmedabad / GIFT** | CGDCR 2017 (AUDA/AMC) · GIFT | Hot-Dry | Zone III (`0.16`) | `39 m/s` | Sabarmati alluvium — secant/D-wall + strict SHGC shading |
| **Hyderabad** | GO 168 (GHMC / HMDA) | Composite | Zone II (`0.10`) | `44 m/s` | Deccan granite — rock-anchored cut; unlimited FAR (setback-capped) |
| **Bengaluru** | RMP 2015 (BBMP / BDA) | Temperate | Zone II (`0.10`) | `33 m/s` | Red laterite / gneiss — AAI funnels, lake buffers, passive cooling |
| **Pune** | UDCPR 2020 (PMC / PMRDA) | Warm-Humid | Zone III (`0.16`) | `39 m/s` | Deccan basalt — contiguous piles / rock cut + TOD FAR |
| **Chennai** | TNCDBR 2019 (CMDA) | Warm-Humid | Zone III (`0.16`) | **`50 m/s`** | Coastal marine clay/sand — cyclonic wind + D-wall + uplift |
| **Kolkata** | KMC Rules / NKDA (New Town) | Warm-Humid | Zone III (`0.16`) | **`50 m/s`** | Soft Gangetic alluvial clay — deep friction piles + D-wall |
| **Gurugram** | HBC 2017 · GMDA TOD | Composite | **Zone IV (`0.24`)** | `47 m/s` | Aravalli quartzite / sandy silt — secant piles + tiebacks |
| **Chandigarh / Mohali** | CBR 2017 · GMADA | Composite | **Zone IV (`0.24`)** | `47 m/s` | Shivalik alluvium — UT height caps vs Mohali high-rise corridors |
| **Kochi** | KMBR 2019 (Kerala) | Warm-Humid | Zone III (`0.16`) | `39 m/s` | Soft marine clay / laterite — deep piling & monsoon uplift |

---

## Offline PWA, Sync & Verification Gates

- **Unified Physics & Code Engine (`assets/strata-engine.js`):** Single source of truth for all 11 Indian cities, road-width FAR caps, IS 875 wind pressure, ECBC 2017 cubic SEF/SHGC polynomials, parking ECS, and EN 15978 A1–A5 carbon shared across `studio.html`, `calculator.html`, `index.html`, and Track 06.
- **Offline-First 3D & PWA:** Bundled `assets/vendor/three.module.js`, `manifest.json`, and `sw.js` let Strata India load 3D massing offline and install as a desktop/tablet app.
- `node scripts/verify_workbench.mjs . --public` — runs in **GitHub Actions CI** (`.github/workflows/verify.yml`) to verify JS syntax, broken links, zero generic-blue and zero legacy maroon/oxblood/blush-pink hex leaks, zero `transition: all`, WCAG landmarks, `rel="noopener"`, and public mirror sanitization.
- `node scripts/e2e_headless_check.mjs .` — headless Chromium CDP smoke test verifying zero runtime errors, Studio Harness², 2D/3D modes, Option A/B compare, CAD/BIM exports (`.ifc`, `.glb`, `.obj`, `.dxf`, `.svg`, `.csv`, `.strata.json`), and cross-page `localStorage` project hydration.

---

## Standards & Codes Referenced

- **NBC 2016 (`SP 7:2016`)** — Parts 3, 4 (Fire & Life Safety), 8 (Building Services)
- **ECBC 2017 (BEE)** — Prescriptive Envelope, SHGC/SEF, HVAC COP/IPLV
- **IS Structural Codes** — `IS 456:2000`, `IS 800:2007`, `IS 875 (Pt 3):2015`, `IS 1893:2016`, `IS 13920:2016`, `IS 16700:2017`, `IS 2911`
- **Accessibility & BIM** — RPwD Act 2016, MoHUA 2021, ISO 19650-2 (UK NA 2021)
- **Carbon & Sustainability** — EN 15978, LETI 2030, IGBC, GRIHA, LEED v4.1

---

## License & Terms of Use

All rights reserved. See [LICENSE](LICENSE) for full terms.

> **Disclaimer:** This tool is a preliminary engineering & architectural design aid (`S0 / P01 — NOT FOR CONSTRUCTION`). Always verify final statutory submissions with local municipal authorities, licensed structural/MEP/fire engineers, and the latest state DCR amendments.
