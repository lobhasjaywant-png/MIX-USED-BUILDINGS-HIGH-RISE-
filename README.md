# India High-Rise & Mixed-Use Open Engineering Workbench

An open-source, browser-based technical reference and parametric feasibility tool for **mixed-use high-rise buildings with multi-level underground parking across 10 major Indian metropolitan & commercial hubs**.

Built for **architects, structural/MEP/facade engineers, urban planners, and architecture/engineering students** to quickly cross-check Indian codes, climate envelopes, wind/seismic zones, basement excavation systems, and whole-life carbon trade-offs in one zero-dependency web app.

---

## 10 Covered Indian Cities & Jurisdictions

| City / Region | Governing DCR / Authority | ECBC Climate | IS 1893 Seismic | IS 875 Wind ($V_b$) | Typical Subsurface / 2B Retaining Driver |
|---|---|---|---|---|---|
| **Mumbai** | DCPR 2034 (MCGM) | Warm-Humid | Zone III (`0.16`) | `44 m/s` | High GWT, marine clay / basalt — D-wall + tension piles |
| **Delhi NCR** | MPD / DDA · Haryana BC · Noida | Composite | **Zone IV (`0.24`)** | `47 m/s` | Yamuna alluvium / Aravalli rock — ductile detailing & shoring |
| **Ahmedabad / GIFT** | CGDCR 2017 (AUDA/AMC) · GIFT | Hot-Dry | Zone III (`0.16`) | `39 m/s` | Sabarmati alluvium — secant/D-wall + strict SHGC shading |
| **Hyderabad** | GO 168 (GHMC / HMDA) | Composite | Zone II (`0.10`) | `44 m/s` | Deccan granite — rock-anchored cut; unlimited FAR (setback-capped) |
| **Bengaluru** | RMP 2015 (BBMP / BDA) | Temperate | Zone II (`0.10`) | `33 m/s` | Red laterite / gneiss — AAI funnels, Nala buffers, passive cooling |
| **Pune** | UDCPR 2020 (PMC / PMRDA) | Moderate/Comp. | Zone III (`0.16`) | `39 m/s` | Deccan basalt — contiguous piles / rock cut + TOD FAR |
| **Chennai** | TNCDBR 2019 (CMDA) | Warm-Humid | Zone III (`0.16`) | **`50 m/s`** | Coastal marine clay/sand — cyclonic wind + D-wall + uplift |
| **Kolkata** | KMC Rules / NKDA (New Town) | Warm-Humid | Zone III (`0.16`) | **`50 m/s`** | Soft Gangetic alluvial clay — deep friction piles + D-wall |
| **Chandigarh / Mohali** | UT Rules (Heritage) · GMADA | Composite | **Zone IV (`0.24`)** | `47 m/s` | Shivalik alluvium — UT height caps vs Mohali high-rise corridors |
| **Kochi** | KMBR 2019 (Kerala) | Warm-Humid | Zone III (`0.16`) | `39 m/s` | Soft marine clay / laterite — deep piling & monsoon uplift |

---

## What's Inside `index.html`

- **10-City Technical Switcher:** Compare local DCR ceilings, climate zones, seismic zones (II/III/IV), basic wind speeds (`33–50 m/s`), geotechnical profiles, and statutory triggers (`EIA 8(a)/8(b)`, `AAI NOCAS`, `CRZ`, `HRC/STC`).
- **Parametric Code, Wind & Basement Calculator:** Adjust plot area, road width, storeys, podium footprint, and basement depth to compute live FAR utilization, total BUA, `IS 875 Pt 3` crown wind suction, `NBC 2016 Part 4 Cl. 4.5.2` `≤ 3,000 m²` basement fire compartmentation, and `12 ACH` fire smoke extraction.
- **Interactive SVG Section & Fire-Tender Site Diagram:** Scale-reactive elevation showing podium, transfer/refuge zones, sky-lobby/outrigger, and 2-level basement excavation with hydrostatic uplift advisory.
- **Envelope (ECBC 2017) & Embodied Carbon (EN 15978 / LETI 2030) Quick-Lab:** Live WWR/SHGC/overhang screening and concrete/steel mix carbon benchmarking (`OPC` vs `GGBS/LC³` + `Green EAF`).

---

## Standards & Codes Referenced

- **NBC 2016 (`SP 7:2016`)** — Parts 3, 4 (Fire & Life Safety), 8 (Building Services)
- **ECBC 2017 (BEE)** — Prescriptive Envelope, SHGC/SEF, HVAC COP/IPLV
- **IS Structural Codes** — `IS 456:2000`, `IS 800:2007`, `IS 875 (Pt 3):2015`, `IS 1893:2016`, `IS 13920:2016`, `IS 16700:2017`, `IS 2911`
- **Accessibility** — RPwD Act 2016 & MoHUA Harmonised Guidelines 2021
- **Carbon & Sustainability** — EN 15978, LETI 2030, IGBC, GRIHA, LEED v4.1

---

## Quick Start & Hosting on GitHub Pages

No build step or backend required — it's pure static HTML/CSS/JS:

1. Clone or download this folder.
2. Open `index.html` directly in any modern browser, or serve locally with `python -m http.server`.
3. To publish online for free: push this folder to a **Public GitHub repository**, go to **Settings → Pages → Deploy from branch (`main` / `root`)**, and share your live URL.

> **Disclaimer:** This tool is an open-source preliminary engineering & architectural design aid. Always verify final statutory submissions with local municipal authorities, licensed structural/MEP engineers, and the latest state DCR amendments.
