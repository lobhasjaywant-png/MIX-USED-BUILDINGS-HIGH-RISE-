# Graph Report - MIX USED COMMERCIAL BUILDING  (2026-12-01)

## Corpus Check
- 36 files · ~142,865 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 340 nodes · 683 edges · 10 communities (9 shown, 1 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 37 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- MEP, Fire & VT Systems
- 4-City Codes, Solver & Clearances
- 4-City Codes, Solver & Clearances
- High-Performance Facade & Envelope
- Whole-Life Carbon, BIPV & ZLD
- 4-City Codes, Solver & Clearances
- MEP, Fire & VT Systems
- High-Performance Facade & Envelope
- Whole-Life Carbon, BIPV & ZLD
- 4-City Codes, Solver & Clearances

## God Nodes (most connected - your core abstractions)
1. `Track 07: 07_Precedents_Case_Studies` - 40 edges
2. `Track 02: High-Rise Structures, Tectonics & Deep Excavation` - 39 edges
3. `Mumbai (MCGM DCPR 2034 · Zone III · 44 m/s Coastal)` - 37 edges
4. `2-Storey Underground Parking Basement (B1 & B2)` - 34 edges
5. `Mixed-Use Commercial High-Rise (Retail Podium + Office Tower)` - 32 edges
6. `Ahmedabad (AUDA CGDCR 2017 · Zone III · 39 m/s Alluvial)` - 19 edges
7. `Bengaluru (BBMP / BDA RMP · Zone II · 33 m/s Gneiss)` - 19 edges
8. `Track 04: 04_Facade_Envelope` - 19 edges
9. `Track 06: 06_Building_Codes_Compliance` - 19 edges
10. `Track 01: Mixed-Use Typology, Core Efficiency & Basement Geometry` - 19 edges

## Surprising Connections (you probably didn't know these)
- `Precedent Structural Benchmarks (Kohinoor Square, GIFT One/Two, WTC Bengaluru, CapitaSpring, The Shard, Commerzbank)` --semantically_similar_to--> `RC Core + Dual Outriggers & Belt Trusses (0.35H & 0.68H, -70.6% Drift, -48.0% Moment)`  [INFERRED] [semantically similar]
  DESIGN_PARAMETERS.md → 02_Structures_Tectonics/High_Rise_Structures_Tectonics_and_Deep_Excavation_Guide.md
- `Addendum C · 30 St Mary Axe (London, 180m, 41F, Steel Diagrid Exoskeleton + Spiraling Lightwells)` --conceptually_related_to--> `Track 02: High-Rise Structures, Tectonics & Deep Excavation`  [INFERRED]
  07_Precedents_Case_Studies/00_PRECEDENT_TEARDOWN_AND_COMPARATIVE_MATRIX.md → 02_Structures_Tectonics/High_Rise_Structures_Tectonics_and_Deep_Excavation_Guide.md
- `Addendum B · Toranomon Hills Mori Tower (Tokyo, 247m, 52F+5B, CFT + 516 Oil Dampers + Expressway Decoupling)` --conceptually_related_to--> `Track 02: High-Rise Structures, Tectonics & Deep Excavation`  [INFERRED]
  07_Precedents_Case_Studies/00_PRECEDENT_TEARDOWN_AND_COMPARATIVE_MATRIX.md → 02_Structures_Tectonics/High_Rise_Structures_Tectonics_and_Deep_Excavation_Guide.md
- `DESIGN_PARAMETERS.md & graphify-out Synchronization` --shares_data_with--> `Mixed-Use Commercial High-Rise (Retail Podium + Office Tower)`  [INFERRED]
  07_Precedents_Case_Studies/precedent_tectonic_explorer.html → 01_Typology_Core/01_Mixed_Use_Core_and_Basement_Technical_Guide.md
- `Perimeter Steel Diagrid Exoskeleton & Aerodynamic Taper (30 St Mary Axe)` --conceptually_related_to--> `Track 02: High-Rise Structures, Tectonics & Deep Excavation`  [INFERRED]
  07_Precedents_Case_Studies/precedent_tectonic_explorer.html → 02_Structures_Tectonics/High_Rise_Structures_Tectonics_and_Deep_Excavation_Guide.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **High-Rise Unitized Firestop, Wind & Seismic Drift System** — 04_facade_envelope_01_facade_engineering_technical_guide_ucw_per, 04_facade_envelope_01_facade_engineering_technical_guide_wind_bmu, 04_facade_envelope_02_facade_section_detailing_tutorial_firestop, 04_facade_envelope_04_unitized_curtainwall_firestop_section_html, track_02_structures, track_03_mep_fire [EXTRACTED 1.00]
- **High-Performance Solar, Daylight & BIPV Facade Loop** — track_04_facade, 04_facade_envelope_01_facade_engineering_technical_guide_ecbc_sef, 04_facade_envelope_03_solar_shading_shgc_vlt_simulator_html [EXTRACTED 1.00]
- **B1-B2 Substructure MEP Plant, Jet-Fan Smoke & OWS Nexus** — basement_2_storey, 03_mep_fire_safety_01_high_rise_mep_zoning_and_shafts_b1_vaults, 03_mep_fire_safety_02_basement_mep_and_fire_life_safety_jet_fan_dcv, 03_mep_fire_safety_02_basement_mep_and_fire_life_safety_ows_deluge [EXTRACTED 1.00]
- **High-Rise Fire & Smoke Control Envelope (50 Pa + Refuge + Wet Riser + Fireman Lift)** — 03_mep_fire_safety_02_basement_mep_and_fire_life_safety_pressurization_50pa, 03_mep_fire_safety_02_basement_mep_and_fire_life_safety_refuge_wet_riser, 03_mep_fire_safety_03_vertical_transportation_tutorial_fireman_lift, track_06_codes [EXTRACTED 1.00]

## Communities (10 total, 1 thin omitted)

### Community 0 - "MEP, Fire & VT Systems"
Cohesion: 0.06
Nodes (37): Millimeter Core Dimensioning (22.4x12.0m) & Cross-Track Reconciliation (Tracks 02-07), B1-Only Dry Transformers (3x2500kVA) & Standby DG Vaults (Prohibited in B2), Tower Core Shaft Budget (17.13 m² Net / 8 Segregated Risers = ~2.1% Gross), Sandwich Busbar Trunking (2500A/1600A) & Segregated 2-hr Life-Safety Shaft, Basement Ramp Sump, Coalescing OWS (<5 mg/L) & EV Foam-Water Deluge, 50 Pa Staircase & 25-30 Pa Fire Lobby Pressurization (1.0 m/s Open-Door Seal), NBC Cl. 7.10.2 Dual 2000kg Fireman/Service Lifts (<48s Reach, Waterproof Pit), Unified 10,450 m2 / 135.2 m Prototype 4-City Statutory Audit (+29 more)

### Community 1 - "4-City Codes, Solver & Clearances"
Cohesion: 0.06
Nodes (47): Mixed-Use High-Rise Precedent & Tectonic Explorer, Regulatory Stack: NBC 2016 Part 4, ECBC 2017, IS 1893, DCPR 2034, 4-City India ECBC 2017 Solar & Cooling Simulator, Facade Assembly: CapitaSpring Low-E DGU + Vertical Aluminum Fins, Facade Assembly: GIFT 70:30 Low-SHGC DGU + Insulated ACP Jaali, Facade Assembly: Kohinoor 30mm Unitized DGU (U=1.5, SHGC=0.23), Facade Assembly: Shard Ventilated Triple Double-Skin (g=0.12), Extended Precedent Addendum: 30 St Mary Axe (London, 180m) (+39 more)

### Community 2 - "4-City Codes, Solver & Clearances"
Cohesion: 0.07
Nodes (42): Addendum: 30 St Mary Axe (London, 180m, 41F), Aligned 8.4m x 8.4m Column Grid (3 Parking Stalls, Zero Transfer), P4: CapitaSpring (Singapore, 280m, 51F, 93,000 m2 GFA), CapitaSpring CFD-Tuned External Angled Aluminum Vertical Fins (35% Shade Cut), 1.131 MWe Combined Heat & Power Plant (85.3% Total Efficiency, The Shard), Commerzbank 200-252mm Operable Double-Skin + Chilled Ceilings (60-85% Nat-Vent), P6: Commerzbank Tower (Frankfurt, 259m, 56F, ~115,000 m2 GFA), Tab 4: 5-Axis Engineering Radar & Master Comparison Matrix (+34 more)

### Community 3 - "High-Performance Facade & Envelope"
Cohesion: 0.09
Nodes (44): Central Water-Cooled Chillers (COP>=6.3) & L18 PHE Pressure Break (PN16/PN25), NBC/DCPR Refuge Floors, 4-hr Escape Chute (>70m) & 200 m³ Wet Riser Pumps, Box-Window DSF (320mm Cavity, Rw 47 / OITC 39 dB) & Acoustic Laminated DGU (Rw 42), ECBC 2017 Solar Physics & SEF (Tables 4-12/4-13, Bengaluru <15N North Cap, UDI 50-60%), Terracotta & UHPC Ventilated Rainscreen (120mm MW + FRP Thermal Pad U=0.199 SuperECBC), Unitized PER Curtain Wall (28mm Stack Joint, 34mm PA66-GF25 Break, 15x6mm SSG), Warm-Humid Inward Vapor Control (Mumbai +2,543 Pa Exterior Foil VCL vs Ahmedabad ΔT 62C), IS 875 Pt 3 Wind (2.28 kPa, Ixx 786 cm4), IS 1893 Drift (0.004h) & EN 1808 Twin-Track BMU (+36 more)

### Community 4 - "Whole-Life Carbon, BIPV & ZLD"
Cohesion: 0.07
Nodes (38): Central M60 RC Box Core (15.0 m × 9.6 m, tw=450 mm, 15.0% Architectural Zone), Curtain-Wall Stack Joints (1,400 mm Unitized Module, 28-30 mm Telescopic Drift & Shortening Allowance), Low-Carbon Structural Spec (50-70% GGBS / LC3 Concrete + >=85% EAF Steel, 28-35% A1-A3 Cut), Aligned Refuge & MEP Floors (L4 +18.3 m, L15/L17/L18 +62-74.5 m, L27 +115 m), structural_load_path_diagram.html (Animated Load-Path Schematic), structural_tectonics_excavation_visualizer.html (3-Lab Interactive Simulator), Interior Column C1 Gravity Sizing (Pu=36,681 kN @ L4 -> 1250×1250 mm; 48,534 kN @ B2 -> 1450×1450 mm), IS 1343:2012 Prestressed Concrete (Multi-Stage Parabolic PT Transfer Girders) (+30 more)

### Community 5 - "4-City Codes, Solver & Clearances"
Cohesion: 0.07
Nodes (24): Superstructure Interface Flow (Podium → L04 Transfer → Low-Rise → L17 Sky Lobby → High-Rise), Core Archetypes Comparison (Central vs Split/Dual vs Eccentric West), Core-to-Perimeter Daylight Depth (10.5–14.4 m; ECBC WWR ≤40%, SHGC ≤0.27), 8.4 m × 16.8 m Aligned Super-Bay Grid (2.53 m Net Stalls + 6.0 m Aisle), Net-to-Gross (NTG) Efficiency Accounting (78.3% Multi / 81.4% Single Tenant), L04 Interface / Transfer Deck & Acoustic Decoupling Buffer (STC 60+ / IIC 55+), 1:10 Ramp Gradient, 6.0 m Parabolic Transitions & EV Underbody Clearance, L17 Sky Lobby (+72.0 m) & Stacked Local Lift Shaft Reclaim (+42.1 m²) (+16 more)

### Community 6 - "MEP, Fire & VT Systems"
Cohesion: 0.09
Nodes (17): 2-hr Core Firestopping, 3-hr Facade Safing & FCC BIPV Rapid Shutdown (<30V/30s), ECBC 2017 4-City Prescriptive Envelope (WWR <=40%, Wall U<=0.40–0.44, Roof U<=0.33 + Cool Roof, SHGC<=0.27), 1,080 kWp Solar (260 Roof + 820 BIPV Spandrel) + GEOA PPA + 75% Enthalpy ERV + D-Wall Geo-Loops, Dual Steel Outriggers & Belt Trusses (0.35H & 0.68H, -70.6% Wind Drift < H/500 280mm), Target Green Certifications (SuperECBC EPI 76-97, IGBC Platinum >=75, GRIHA 5-Star >=86, LEED Platinum >=80), Unitized Curtain Wall (1400mm Module, 28-30mm Telescopic Stack Joint, Box-Window DSF & UHPC Rainscreen), Whole-Life Carbon Targets (A1-A5 <=350 kgCO2e/m2 LETI Cap, 60-yr WLC <=1,420 kgCO2e/m2 under EN 15978), Zero Liquid Discharge (75.14 KLD MBR+UF+UV STP + AHU Condensate + 4,475 m2 RWH + CoC 6-10 Cooling) (+9 more)

### Community 7 - "High-Performance Facade & Envelope"
Cohesion: 0.10
Nodes (17): B1/B2 Jet-Fan Impulse & CO/NO2 DCV (6 ACH Normal / 12 ACH F300 Smoke Mode), 2-Zone Express + DCS Elevator Banks (12.3-15.8% HC5) & Sky-Lobby Double-Deck, Interactive MHR-120 MEP Pressure, Basement CFD & VT Traffic Simulator (HTML), 1:20 MEP Ceiling Void (550mm on 225mm PT Slab) & B1 Band-Beam Clearance (2,950mm), G-L3 Podium Atrium Smoke Control (DH Curtains Cut Extract 239.2 -> 97.3 m3/s), Interactive 1:20 MEP Void Coordinator & Podium Atrium Smoke Simulator (HTML), 4-City Retaining & Uplift System (800mm D-Wall + Tension Piles Mumbai vs Contiguous Piles), Core 8 Segregated Riser Shafts (17.13 m2 net / 1.14% plate, DOAS, CHW, BBT, Life-Safety, Smoke) (+9 more)

### Community 8 - "Whole-Life Carbon, BIPV & ZLD"
Cohesion: 0.27
Nodes (4): audit_city(), blr_setback(), hyd_setback(), main()

## Knowledge Gaps
- **43 isolated node(s):** `1.131 MWe Combined Heat & Power Plant (85.3% Total Efficiency, The Shard)`, `L4 Transfer Interface (1800x3000mm PT Girders or 5.0m Steel Vierendeel, 3-hr/4-hr FRR)`, `BS 8102:2022 Hybrid Basement Waterproofing Standard (Type A + B + C)`, `Ahmedabad CGDCR 2017 (1.80 Base, 2.70 C2, 4.00 TOZ, 5.40 CBD, 30%/50% FSI Parking, 2.8–4.5m Basement, STC >=70m)`, `Mumbai MCGM DCPR 2034 (Reg 33(19) 5.0 FSI + 20% Fungible = 6.0x, Reg 44 Parking, 7th-Floor 4% Refuge, HRC >120m)` (+38 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 64 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Mixed-Use Commercial High-Rise (Retail Podium + Office Tower)` connect `MEP, Fire & VT Systems` to `4-City Codes, Solver & Clearances`, `4-City Codes, Solver & Clearances`, `High-Performance Facade & Envelope`, `Whole-Life Carbon, BIPV & ZLD`, `4-City Codes, Solver & Clearances`, `MEP, Fire & VT Systems`, `High-Performance Facade & Envelope`?**
  _High betweenness centrality (0.309) - this node is a cross-community bridge._
- **Are the 14 inferred relationships involving `Track 02: High-Rise Structures, Tectonics & Deep Excavation` (e.g. with `Aligned 8.4m x 8.4m Column Grid (3 Parking Stalls, Zero Transfer)` and `Perimeter Steel Diagrid Exoskeleton & Aerodynamic Taper (30 St Mary Axe)`) actually correct?**
  _`Track 02: High-Rise Structures, Tectonics & Deep Excavation` has 14 INFERRED edges - model-reasoned connections that need verification._
- **What connects `1.131 MWe Combined Heat & Power Plant (85.3% Total Efficiency, The Shard)`, `L4 Transfer Interface (1800x3000mm PT Girders or 5.0m Steel Vierendeel, 3-hr/4-hr FRR)`, `BS 8102:2022 Hybrid Basement Waterproofing Standard (Type A + B + C)` to the rest of the system?**
  _43 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `MEP, Fire & VT Systems` be split into smaller, more focused modules?**
  _Cohesion score 0.05909090909090909 - nodes in this community are weakly interconnected._
- **Why does `Track 07: 07_Precedents_Case_Studies` connect `4-City Codes, Solver & Clearances` to `MEP, Fire & VT Systems`, `4-City Codes, Solver & Clearances`, `MEP, Fire & VT Systems`, `High-Performance Facade & Envelope`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Mumbai (MCGM DCPR 2034 · Zone III · 44 m/s Coastal)` (e.g. with `Box-Window DSF (320mm Cavity, Rw 47 / OITC 39 dB) & Acoustic Laminated DGU (Rw 42)` and `CapitaSpring Systems: L17-20 Steel-Truss Green Oasis (35m), Pinstripe Aluminum Fins, 1:1.4 GPR, BCA Green Mark Platinum SLE (-60%+)`) actually correct?**
  _`Mumbai (MCGM DCPR 2034 · Zone III · 44 m/s Coastal)` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `4-City Codes, Solver & Clearances` be split into smaller, more focused modules?**
  _Cohesion score 0.05660377358490566 - nodes in this community are weakly interconnected._