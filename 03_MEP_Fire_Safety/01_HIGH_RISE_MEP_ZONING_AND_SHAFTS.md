# High-Rise MEP Zoning, Plant Architecture & Shaft Sizing Manual (India)

**Track:** `03_MEP_Fire_Safety` | **Studio Context:** Technical Reference Mixed-Use High-Rise Commercial Building with 2-Storey Underground Parking (`B1` & `B2`)  
**Candidate Sites:** Mumbai (Warm-Humid) | Ahmedabad (Hot-Dry) | Hyderabad (Composite) | Bengaluru (Temperate)  
**Primary Codes:** NBC 2016 (Part 4, Part 8 Sec 1–6, Part 9), ECBC 2017, CEA (Measures Relating to Safety & Electric Supply) Regulations, IS 3844, IS 15105, PESO Petroleum Rules, ASHRAE 90.1 / Fundamentals, CIBSE Guide B & G

---

## 1. Studio Baseline Parametric Prototype (`MHR-120`)

To anchor every HVAC, plumbing, electrical, and shaft-sizing calculation across all studio tracks (`01` through `07`), this manual establishes the parametric reference model **`MHR-120`**. All formulas are explicitly scaled so values adapt cleanly if the final building shifts from `60 m` (mid/high-rise threshold) to `138.5 m` (baseline) or `180 m+`.

| Level / Zone | Floor-to-Floor Height ($h_{f2f}$) | Datum Elevation (FFL, m) | Gross Floor Area ($m^2$) | Primary Occupancy (NBC 2016) | MEP & Fire Role |
|---|---|---|---|---|---|
| **B2 (Sub-Basement)** | `4.00 m` | `-7.60 m` | `3,600 m²` | Group H / Parking (S-2 eq.) | Parking + Fire Water Static Tank (`200 m³`) + Fire Pump Room + Stormwater/OWS Sump + Domestic Tanks |
| **B1 (Upper Basement)** | `3.60 m` | `-3.60 m` | `3,600 m²` | Parking + Essential Plant | Parking + **Dry-Type Transformer Vault & HT/LT Switchgear** + **Standby DG Vault** + **Chiller Plant Room** (max depth allowed for DG/Transformers per NBC Part 4) |
| **Ground (`G`)** | `5.00 m` | `0.00 m` | `2,600 m²` | Group F (Mercantile) + Lobby | Retail Anchor + Tower Security/Turnstile Lobby + **Fire Command Center (FCC)** + BMS Head-End |
| **Podium (`L1 – L3`)** | `4.50 m` | `+5.00 m` to `+14.00 m` | `2,600 m²/flr` | Group F / D (Retail & F&B) | Retail + Food Court (grease traps, kitchen make-up/exhaust) + Escalators + Podium Terrace (`+18.50 m`) |
| **Low-Rise Tower (`L4 – L17`)** | `4.00 m` | `+18.50 m` to `+70.50 m` | `1,500 m²/flr` (`1,200 m²` NUA) | Group E-1 (Business Office) | 14 office floors; **Refuge Decks** interleaved per NBC/DCR (`L6` @ `+26.5 m`, `L10` @ `+42.5 m`, `L14` @ `+58.5 m`) |
| **Mech / Refuge (`L18`)** | `5.50 m` | `+74.50 m` | `1,500 m²` | Dedicated Service + Refuge | **Pressure-Break Plate Heat Exchanger (PHE) Station**, Zone-2 Domestic Booster, AHU/DOAS Floor, **Full Peripheral Refuge Deck** |
| **High-Rise Tower (`L19 – L33`)** | `4.00 m` | `+80.00 m` to `+136.00 m` | `1,500 m²/flr` (`1,200 m²` NUA) | Group E-1 (Business Office) | 15 office floors; **Refuge Decks** (`L22` @ `+92.0 m`, `L26` @ `+108.0 m`, `L30` @ `+124.0 m`); top slab `+140.0 m` |
| **Roof / Crown** | `4.50 m` screen | `+140.00 m` | `1,500 m²` | Plant Deck | **Induced-Draft Cooling Towers**, **Terrace Fire Tank (`20 m³`)**, Lift Machine Rooms (`LMR`), Stair Pressurization Fans, PV/BIPV Tie-in |

> **Total Conditioned Above-Grade Area ($A_{AC}$):** $4 \times 2,600\text{ m}^2\text{ (Podium)} + 29 \times 1,500\text{ m}^2\text{ (Office)} = 10,400 + 43,500 = \mathbf{53,900\text{ m}^2}$ (`~55,400 m²` total above-grade GFA incl. L18; `~62,600 m²` total built-up including B1 & B2 — triggers **MoEFCC/SEIAA EIA Category B2** clearance since `> 20,000 m²`).

---

## 2. 4-City Climatic & HVAC Design Parameter Matrix

Under **ECBC 2017** and **ASHRAE Fundamentals Ch. 14 / ISHRAE Weather Data**, chiller selection, cooling tower approach, latent dehumidification load, and water consumption shift dramatically across the four candidate Indian cities:

| Design Parameter | **Mumbai** (Santacruz) | **Ahmedabad** | **Hyderabad** (Begumpet) | **Bengaluru** (KIAL) | Engineering Impact on MEP |
|---|---|---|---|---|---|
| **ECBC 2017 Climate Zone** | Warm-Humid | Hot-Dry | Composite / Semi-Arid | Temperate | Governs facade SHGC (`≤ 0.27`) & DOAS dehumidification |
| **0.4% Cooling DB / MCWB** | `35.6°C / 23.2°C` | `43.2°C / 23.0°C` | `41.8°C / 21.8°C` | `34.4°C / 20.0°C` | Sets air-cooled condenser & envelope conduction load |
| **0.4% Evaporation WB** | **`27.7°C`** (Highest) | `25.8°C` | `25.2°C` | **`22.2°C`** (Lowest) | Sets **Cooling Tower** leaving water temp ($T_{CWS} = T_{WB} + \text{Approach}$) |
| **Cooling Tower Design CWS/CWR** | `32.0°C / 37.0°C` (`4.3°C` app.) | `30.0°C / 35.0°C` (`4.2°C` app.) | `29.5°C / 34.5°C` (`4.3°C` app.) | `27.0°C / 32.0°C` (`4.8°C` app.) | Higher `CWS` in Mumbai reduces chiller COP by ~10–14% vs Bengaluru |
| **Design Cooling Index (Office+Retail)** | `15.5 m²/TR` (`227 W/m²`) | `14.5 m²/TR` (`242 W/m²`) | `16.0 m²/TR` (`220 W/m²`) | `19.5 m²/TR` (`180 W/m²`) | Ahmedabad has highest sensible peak; Mumbai has highest latent peak |
| **Peak Building Load ($0.85$ Div.)** | **`2,956 TR`** (`10,396 kWr`) | **`3,160 TR`** (`11,113 kWr`) | **`2,863 TR`** (`10,071 kWr`) | **`2,349 TR`** (`8,263 kWr`) | Drives chiller bay count (`4 × 800 TR` or `3 × 1,000 TR` + `1 × 500 TR`) |
| **Design CHW Flow ($\Delta T = 6^\circ\text{C}$)** | `413.9 L/s` | `442.4 L/s` | `401.0 L/s` | `329.0 L/s` | Determines main CHW riser pipe diameter (`DN 300` vs `DN 250`) |
| **DOAS Latent Load Share** | **~38–42%** of OA load | ~18–22% (monsoon 30%) | ~24–28% | ~20–25% | Mumbai mandates heat-wheel / enthalpy recovery + `8°C` deep cooling coils |
| **Cooling Tower Makeup Water** | High (`~125–150 m³/day`) | Critical (`~150 m³/day`, scarce) | High (`~130 m³/day`) | Moderate (`~95 m³/day`) | **Zero-Discharge Coupling:** Treat STP greywater/RO reject for CT makeup! |

### Worked Chilled Water Flow Verification
For Mumbai peak cooling load $Q_c = 10,396\text{ kW}_r$ with high-delta-T chilled water design ($\Delta T = 6.0^\circ\text{C}$, $4.5^\circ\text{C}$ supply / $10.5^\circ\text{C}$ return or $5.5^\circ\text{C} / 11.5^\circ\text{C}$):
$$\dot{V}_{CHW} = \frac{Q_c}{\rho \cdot c_p \cdot \Delta T} = \frac{10,396\text{ kW}}{0.998\text{ kg/L} \times 4.186\text{ kJ/(kg}\cdot\text{K)} \times 6.0\text{ K}} = \mathbf{414.7\text{ L/s}}\text{ (~6,573 GPM)}$$

---

## 3. HVAC System Architecture: Central Water-Cooled Chiller vs. VRF/VRV

### 3.1 Statutory Elimination of All-VRF / Air-Cooled Systems (ECBC 2017)
Under **ECBC 2017 Section 5.2.2 (Chillers & Air-Cooled Limitation)**, for any commercial building with total cooling capacity $\mathbf{\ge 530\text{ kW}_r\ (\approx 150\text{ TR})}$, **air-cooled chillers are capped at a maximum of 33% of total installed cooling capacity** (unless in a declared water-scarce desert zone with special exemption, or using water-cooled VRF). Since `MHR-120` requires `8,263 – 11,113 kWr` (`2,350 – 3,160 TR`), **a central water-cooled chiller plant is mandatory** for ECBC compliance.

| Evaluation Metric | **Central Water-Cooled Centrifugal Chillers + DOAS + FCU/VAV** | **Air-Cooled VRF / VRV (+ Separate DOAS)** | **Water-Cooled VRF (Hybrid Option for Retail/Late-Hours)** |
|---|---|---|---|
| **ECBC 2017 Minimum Efficiency** | **COP $\ge 6.3$**, **IPLV $\ge 7.0$** ($\ge 1,580\text{ kW}_r$, AHRI 550/590) | EER $\ge 3.02$, IEER $\ge 4.07$ ($\ge 70\text{ kW}_r$, AHRI 1230) | Counts against water-side loop if condenser-coupled |
| **Real-World Peak kW/TR (Plant)** | **`0.58 – 0.68 kW/TR`** (incl. CT + pumps: `0.78–0.85`) | `1.15 – 1.45 kW/TR` in `43°C` Ahmedabad ambient! | `0.82 – 0.95 kW/TR` |
| **Max Vertical Lift / Pipe Run** | Unlimited via **PHE Pressure-Break** (tested `> 400 m`) | **Max 50–90 m vertical lift**, **165 m max total pipe** | Max `50 m` lift from condenser loop per riser |
| **Safety & Refrigerant Charge** | Hermetic in **B1 Plant Room** with refrigerant sensor & purge | **ASHRAE 15 / EN 378 limit** (`~0.44 kg/m³` R410A) risks toxic suffocation in small enclosed offices! | Same indoor refrigerant leak risk in occupied floor |
| **Ceiling Void Required** | `450 – 550 mm` (DOAS+FCU) / `650 – 850 mm` (VAV) | `250 – 350 mm` (+ `300 mm` separate DOAS duct) | `250 – 350 mm` (+ `300 mm` separate DOAS duct) |
| **Recommended Studio Strategy** | **Primary Tower + Podium Backbone** (`3 × 1,000 TR` VFD Centrifugal + `1 × 500 TR` Low-Load Screw) | **Prohibited as primary tower system** (fails ECBC 33% cap & pipe-lift limits) | **Auxiliary Only:** Use small water-cooled VRF tied to CT/condenser loop for `24×7` Server/FCC/Security rooms |

> **Design Decision for Studio:** Deploy a **Primary-Secondary Variable Flow Water-Cooled Chiller Plant** in `B1` (`3 × 1,000 TR` magnetic-bearing/VFD centrifugal chillers for daytime peak + `1 × 500 TR` VFD screw chiller for night/off-peak F&B/IT loads = `3,500 TR` installed `N+1` redundancy in Mumbai/Ahmedabad, scaled down to `3 × 850 TR + 1 × 450 TR` in Bengaluru). Pair with **Enthalpy-Wheel DOAS** (handling 100% of outdoor air latent dehumidification) + **EC-Motor Ceiling Fan Coil Units (FCUs)** or **Active Chilled Beams** on office floors (`450–550 mm` ceiling plenum vs `750 mm` for VAV, saving `~9 m` of total building height over 30 floors!).

---

## 4. High-Rise Chilled-Water & Plumbing Pressure-Break Zoning

### 4.1 Hydrostatic Physics & Flange Pressure Classes
Water exerts static pressure proportional to column height:
$$P_{static} = \frac{\rho \cdot g \cdot h}{10^5} = \frac{998 \times 9.81 \times h}{10^5} \approx \mathbf{0.0979\text{ bar/m}}\ (\approx 1\text{ bar per }10.2\text{ m})$$

In `MHR-120`, the vertical distance from the `B1` Chiller Plant (`-3.60 m`) to the Roof Cooling Towers / High-Zone expansion header (`+140.0 m`) is **$143.6\text{ m}$** (or **$147.6\text{ m}$** from `B2` fire/water pump base `-7.60 m`).
- **Unbroken Static Pressure at B1:** $143.6 \times 0.0979 = \mathbf{14.06\text{ bar}}$
- **Add Pump Shut-Off Head ($\sim 3.5\text{ bar}$) + Surge Safety Margin ($\sim 1.5\text{ bar}$):** $\mathbf{19.06\text{ bar}}$!
- **Failure Mode:** Standard commercial chiller evaporators, AHU/FCU copper coils, butterfly valves, and PICVs are rated to **PN16 (`16.0 bar` at `20°C`, derated above `40°C`)** or **PN10 (`10.0 bar`)**. Without a pressure break, lower-floor FCU coils and `B1` chiller barrel heads would rupture or require expensive custom `PN25/PN40` marine-grade castings throughout all 33 floors.

### 4.2 Two-Zone Pressure-Break Architecture (Split at `L18` Mechanical Floor)

```
+140.0 m  [ROOF] ── Induced-Draft Cooling Towers (Open Loop) + Expansion Tank (Zone 2)
  │
  │  Zone 2 Secondary CHW Loop (L19–L33 + Roof): Height = 65.5 m
  │  Static Pressure @ L18 PHE = 6.41 bar | Working Max = ~9.2 bar -> PN16 Piping/FCUs!
  ▼
+74.5 m   [L18 MECH + REFUGE FLOOR]
          ┌─────────────────────────────────────────────────────────────┐
          │ 2 x 100% Gasketed Titanium/SS316 PLATE HEAT EXCHANGERS (PHE)│
          │ Primary Side (PN25): 4.5°C -> 10.5°C (8.0 bar static @ B1)  │
          │ Secondary Side (PN16): 5.5°C -> 11.5°C (1.0°C Approach ΔT)  │
          └─────────────────────────────────────────────────────────────┘
  ▲
  │  Zone 1 Primary CHW Riser (B1 -> L18): Height = 78.1 m (static 7.65 bar)
  │  Pump Head + Surge = ~11.2 bar (< 16 bar). Spec PN16/PN25 headers at B1!
  │  Low-Zone FCU/AHU Take-offs (G–L17): Protected by PICVs (< 11 bar).
  │  Condenser Water Riser (B1 -> Roof Towers, 143.6 m):
  │  Pump shut-off + static = 14.06 + 4.5 = 18.6 bar -> SPECIFY PN25 RISERS!
  ▼
 -3.6 m   [B1 PLANT ROOM] ── Centrifugal Chillers (PN25 Condenser Heads / PN16 Evap)
```

**Critical Engineering Nuance (Condenser Water vs. Chilled Water):**
- **Chilled Water (Closed Loop)** is broken at `L18` via **Plate Heat Exchangers (PHE)** (`1.0°C` approach). Both Zone 1 (`B1–L17`) and Zone 2 (`L18–L33`) terminal coils and PICVs safely stay inside **`PN16` (`< 11.5 bar` max working pressure)**!
- **Condenser Water (Open Loop to Roof Cooling Towers)** *cannot* practically be broken at `L18` without doubling cooling tower energy or adding an intermediate condenser PHE (which loses `1.5°C` approach and penalizes chiller COP by ~4%). Instead, run **PN25 Schedule-40/XS Seamless MS Condenser Risers** straight from `B1` chillers to Roof Cooling Towers with **PN25-rated chiller condenser water boxes** (`~20 bar` test / `PN25` flanges) and **vertical-turbine / split-case condenser pumps** in `B1`!

### 4.3 Domestic & Flushing Water Pressure-Break Zoning (NBC 2016 Part 9 Sec 1)
Sanitary fixtures (flush valves, cisterns, sensor faucets) tolerate **`1.5 bar` min to `3.5–4.5 bar` max** running pressure (`> 5.0 bar` causes water hammer, seal failure, and aerosol splash).
- **Supply Source:** `B2` Underground Domestic Water Tank (`1 day` storage = `3,980 persons × 45 L/p/day ≈ 180,000 L` + Flushing treated greywater tank `100,000 L`) -> Transfer pumps lift to Roof Overhead Tanks (`OHWT`) & `L18` Break Tank.
- **Gravity Down-Feed + PRV Zoning (Preferred for High Reliability):**
  1. **Zone A (High Zone `L25 – L33`):** Fed from Roof `OHWT` via **Hydro-Pneumatic Booster System** (since top 3 floors lack gravity head `< 15 m`) + **PRV stations** keeping `L25–L33` at `2.0–3.5 bar`.
  2. **Zone B (Mid Zone `L18 – L24`):** Gravity down-feed from Roof `OHWT` (`48–72 m` head -> `4.7–7.0 bar` reduced via **Dual-Stage PRV Header at L24/L18** to `3.0 bar`).
  3. **Zone C (Low Zone `L4 – L17` & Podium `G – L3`):** Gravity fed from **`L18` Intermediate Break Tank (`+74.5 m`)** with floor-group PRVs at `L12` and `L4` maintaining `2.5–3.8 bar` throughout!

---

## 5. Mechanical & Refuge Floor Co-Location Rules (NBC 2016 vs. DCPR 2034)

A notorious studio mistake is placing chillers, AHU rooms, or storage *inside* an open refuge floor. Under **NBC 2016 Part 4 Clause 4.12.3** and **Mumbai DCPR 2034 Reg. 47(1) / CFO directives**:
1. **Strict Segregation:** A refuge area **shall not be used for any commercial, storage, AHU, or electrical purpose** and **must remain open on at least one exterior side** (cantilevered or recessed perimeter deck with `1.2 m` safety railing, zero fixed glazing).
2. **Co-Location Protocol on `L18` (`+74.5 m`):** Split `L18` cleanly into two fire-separated halves:
   - **Exterior Perimeter Half (`~450 m²` open deck):** Dedicated **FSI-Free Refuge Deck** directly entered from both pressurized fire escape staircases (`2-hour FRR` vestibule). Zero HVAC plant inside!
   - **Interior Structural Core / Rear Half (`~1,050 m²` enclosed, `2-hour FRR` masonry/RCC walls + `FD120` fire doors):** Houses the **PHE Pressure-Break Station**, **Zone-2 Domestic Break Tank & Pumps**, **High-Zone DOAS AHUs** (drawing fresh air through exterior acoustic louvers *away* from the refuge deck so no exhaust/smoke discharges onto evacuees!), and **Floor Electrical/BMS Substation**.

---

## 6. Electrical Architecture, Busbars & B1 Transformer/DG Vaults

### 6.1 Electrical Load & Maximum Demand Estimation (`MHR-120`)
| Load Category | Connected Area / Unit | Demand Intensity | Peak Demand (`kW`) | PF (`cos φ`) | Demand (`kVA`) | Essential / DG Backed? |
|---|---|---|---|---|---|---|
| **Tower Office Lighting + Small Power** | `43,500 m²` | `40 W/m²` (ECBC LPD `9.8` + IT `30 W/m²`, `0.8` div.) | `1,392 kW` | `0.90` | `1,547 kVA` | `40%` Essential (UPS/IT) |
| **Retail Podium Lighting + F&B Power** | `10,400 m²` | `65 W/m²` (incl. kitchen/accent) | `676 kW` | `0.90` | `751 kVA` | `30%` Essential (POS/Cold) |
| **Central HVAC Plant (Mumbai Peak)** | `2,956 TR` | `0.82 kW/TR` (Chillers + Pumps + CT + DOAS) | `2,424 kW` | `0.92` | `2,635 kVA` | `50%` (1 Chiller + DOAS) |
| **Vertical Transportation (16 Lifts + 8 Esc.)** | `16` cars + `8` esc. | Regen VVVF diversity | `380 kW` | `0.85` | `447 kVA` | **100% Fireman/1 Car per bank** |
| **Basement Jet Fans + Sump + Lighting** | `7,200 m²` | `12 W/m²` normal / `140 kW` fire spike | `140 kW` | `0.85` | `165 kVA` | **100% Fire Mode Essential** |
| **Fire Pumps + Stair Pressurization** | `2 × 2850 LPM` + Fans | Standby diesel pump + electric backups | `280 kW` | `0.85` | `329 kVA` | **100% Life Safety Feeder** |
| **TOTAL (With `0.90` Building Diversity)** | — | — | **`~4,763 kW`** | **`0.90`** | **`~5,290 kVA`** | **Essential DG Load `~3,000 kVA`** |

- **Transformer Selection (`N+1`):** **`3 × 2,500 kVA` (`11 kV / 433 V`, Cast-Resin Dry-Type, `Dyn11`, IP31, ONAN/ANAF)** — two handle full `5,000+ kVA` load at ~95% max or 3 share at 70% peak efficiency; if 1 fails, remaining 2 carry `5,000 kVA` (or load-shed non-essential chillers).
- **Standby DG Sizing (`N+1`):** **`2 × 2,000 kVA` (`433 V`, CPCB IV+ acoustic-canopied / room-attenuated Diesel Generators)** = `4,000 kVA` synchronized bus (`68%` Essential + Life-Safety backup; **ATS transfer $\le 10\text{ s}$** per NBC Part 4 for Fire Lifts, Smoke Extract, Stair Pressurization, and Emergency Lighting!).

### 6.2 Sandwiched Busbar Trunking (BBT) vs. Armored Cables
For currents $\ge 800\text{ A}$ in a 33-storey tower, **Sandwiched Epoxy-Insulated Copper/Al Busbar Trunking (`IP54` / `IP66` riser + `IP68` cast-resin external feeders)** replaces dozens of `4C × 300 mm²` XLPE cables:
- **Riser Segregation (3 Separate Electrical Paths):**
  1. **Normal Power Risers (`2 × 2,500 A` Cu Sandwich BBT):** One serving `G–L17` (`2,500 A`), one express feeding `L18–L33` (`2,500 A`) via tap-off MCCB boxes on each floor.
  2. **Essential (DG-Backed) Risers (`1 × 1,600 A` BBT):** Feeds IT UPS, server racks, security, and minimum 1 lift/bank.
  3. **Dedicated 2-Hour Fire-Rated Life Safety Riser (Separate Shaft!):** **Mineral-Insulated / Fire-Survival (`FS` / `BS 6387 CWZ` / `IEC 60331` `950°C` 3-hr)** armored cables feeding **Fireman Lifts, Fire Pumps, Stair/Lobby Pressurization Fans, Smoke Extract Fans, and Fire Command Center** — **NEVER share the same shaft as normal power busbars!**
- **Slab Fire-Stopping:** Every floor slab penetration around a BBT incorporates **factory-fitted internal fire barriers (`120 min` EI120)** + external intumescent firestop pillows/sealant + `100 mm` waterproof concrete bund collar (curb) around the floor opening to stop fire-fighting water cascading down electrical shafts!

### 6.3 B1 Transformer & DG Vault Code Mandates (NBC 2016 Part 4 Cl. 3.4.6.3–3.4.6.4 + CEA)
1. **Depth Prohibition:** **Transformers (especially oil-filled) and DG sets SHALL NEVER be placed in `B2` (second or lower basement)!** They may only sit on **Ground/Plinth or `B1` (first basement)**.
2. **Dry-Type Requirement:** Inside `B1`, specify **Cast-Resin Dry-Type Transformers** (`IEC 60076-11`, F1 fire-class self-extinguishing) enclosed in a **2-hour FRR room** (`200 mm` RCC / masonry walls, `FD120` fire doors opening outward). If oil-filled transformers are used on Ground/external substation, provide a **crushed-stone soak pit** + `150 mm` oil-containment sill + `3-hr` firewall (`IS 1646`).
3. **DG Vault Spatial & Exhaust Engineering (`2 × 2,000 kVA` in `B1`):**
   - **Room Clearances:** Clear height $\mathbf{\ge 4.5\text{–}5.0\text{ m}}$ (drop `B1` slab locally or place under podium plinth!). Footprint per `2,000 kVA` set: `~10.0 m × 4.5 m` (incl. `1.5 m` pull space & acoustic splitter corridor) -> Total DG Room `~140–160 m²`.
   - **Combustion + Radiator Cooling Air:** Each `2,000 kVA` DG rejects `~1,100–1,300 kW` radiator heat + engine radiation -> requires **`~45–55 m³/s` (`95,000–116,000 CFM`)** fresh intake air and hot radiator discharge! Requires dedicated **intake shaft (`~5.5 m²`) + radiator discharge shaft (`~5.5 m²`)** with motorized acoustic intake/exhaust louvers (`75 dBA` at `1 m` outside boundary per CPCB).
   - **Exhaust Flue Shaft:** Twin insulated SS304/MS exhaust pipes (`DN 400–450 mm` + `100 mm` mineral wool cladding, `2-hr FRR` masonry shaft) routed vertically to **at least `3 m` above the highest tower roof parapet (`+143.0 m`)** (or `h = H + 0.2 \sqrt{kVA}` per CPCB stack-height norms!) — **never exhaust raw DG fumes at podium/street level!**
   - **HSD Diesel Storage Vault (PESO & NBC Part 4):** Day tanks (`≤ 990 L` each inside DG room) inside a **`110%` capacity RCC dyke/bund** filled with a **`300 mm` dry sand bed** on the floor to quench pool fires; bulk underground HSD tank (`15,000–20,000 L` for `~24–36 hr` backup) buried outside the main building footprint with PESO license & foam pourer.

---

## 7. Step-by-Step Riser & Core Shaft Sizing Tutorial

Follow this exact 5-step engineering workflow to size every MEP shaft on a typical `1,500 m²` (`1,200 m²` NUA) office tower floor before locking core walls in `01_Typology_Core`.

### Step 1: Size the HVAC Air Shaft (DOAS Fresh Air + Toilet/Pantry Exhaust)
1. **Occupancy Fresh Air (ASHRAE 62.1 / NBC Part 8 Sec 3):**
   - Office population @ `10 m²/p` NUA = $1,200 / 10 = \mathbf{120\text{ persons/floor}}$ (design at `150` max gross).
   - Ventilation rate: $R_p = 2.5\text{ L/s/person}$, $R_a = 0.3\text{ L/s/m}^2$:
     $$V_{bz} = (2.5 \times 120) + (0.3 \times 1,200) = 300 + 360 = 660\text{ L/s}\ (\text{or } 10\text{ L/s/p}\text{ Green Rating target} = \mathbf{1,200\text{ L/s/floor}})$$
   - Using IGBC/LEED `+30%` ASHRAE fresh air benchmark: **$1,200\text{ L/s}$ (`1.20 m³/s`) per floor**.
2. **Zone Riser Flow (Low Zone `14` floors served from `L18` or `L3` DOAS):**
   - Total Low-Zone DOAS flow = $14 \times 1.20 = \mathbf{16.8\text{ m}^3\text{/s}}$ (or `8.4 m³/s` split across 2 shafts East/West).
   - Design duct velocity in vertical shaft: $v_{max} = \mathbf{8.0\text{ m/s}}$ (keeps static regain manageable and acoustic noise `< NC 35`).
   - Net duct cross-section (single riser): $A_{duct} = 16.8 / 8.0 = \mathbf{2.10\text{ m}^2}$ -> **`1,750 × 1,200 mm`** (aspect ratio `1.46 ≤ 3:1`!), or split into **two shafts** of **`1,200 × 900 mm`** each (`1.08 m²` each).
   - **Add Insulation + Fire Damper Frame + Clearance:** `+50 mm` insulation all around (`+100 mm` W/D) + `300 mm` access/flange clearance -> Structural Shaft Size = **`2,150 × 1,600 mm` (`3.44 m²`)** (or `2 × 1.95 m²` split).
3. **General / Toilet Exhaust Duct:**
   - Typically `~10–12 ACH` for wet core (`60 m² × 3.2 m = 192 m³` -> `0.64 m³/s/flr` -> `14 × 0.64 = 8.96 m³/s` @ `8 m/s` = `1.12 m²` duct -> **`1,400 × 800 mm` duct** -> **`1,700 × 1,100 mm` (`1.87 m²`) shaft**).
   - *Tip:* Combine DOAS supply + Exhaust inside a **Dedicated Dry HVAC Shaft (`~5.3 m²`)**, or run DOAS from `L18` down (`14` floors) and up (`15` floors) simultaneously so the riser never carries all `29` floors at once (halves shaft size from `3.44 m²` to `~2.1 m²`!).

### Step 2: Size the Chilled Water & Condenser Water Pipe Shaft
1. **Peak Cooling Load per Zone:**
   - Low Zone (`14` floors × `1,500 m²` = `21,000 m²` @ `15.5 m²/TR` × `0.85`) $\approx \mathbf{1,152\text{ TR}}\ (\mathbf{4,050\text{ kW}_r})$.
   - Flow rate @ $\Delta T = 6.0^\circ\text{C}$: $\dot{V} = 4,050 / (0.998 \times 4.186 \times 6) = \mathbf{161.5\text{ L/s}}$ (`0.1615 m³/s`).
2. **Pipe Diameter Sizing ($v \approx 2.0\text{–}2.4\text{ m/s}$ in large mains):**
   $$D_{inner} = \sqrt{\frac{4 \dot{V}}{\pi v}} = \sqrt{\frac{4 \times 0.1615}{\pi \times 2.2}} = \mathbf{0.306\text{ m}}\ \rightarrow \mathbf{DN\ 300\ (12")}\text{ Supply + }\mathbf{DN\ 300}\text{ Return}$$
   *(High Zone `L19–L33` similarly needs `DN 300` S+R from `B1` to `L18` PHE, or `DN 250` if $\Delta T = 7^\circ\text{C}$; Condenser Risers `B1` to Roof for `3,000 TR` carry `~490 L/s` @ `2.5 m/s` -> **`2 × DN 350`** or **`DN 450` (`OD 457 mm`)** Supply + Return!).*
3. **Add Pipe OD + Insulation + Anchor Guides + Access:**
   - `DN 300` MS Pipe OD = `323.9 mm` + `50 mm` Nitrile/PUF insulation (`424 mm` insulated OD).
   - `DN 450` Condenser Pipe OD = `457 mm` (uninsulated or `25 mm` condensation barrier -> `507 mm`).
   - Lay pipes in a single service row with `200 mm` clear gap between flanges/insulation and `600 mm` front maintenance access:
     - **CHW + Condenser Wet Thermal Shaft:** `(4 × 424 mm CHW S/R for Z1 & Z2 + 2 × 507 mm CW S/R + 5 × 150 mm gaps)` $\approx$ `3,460 mm wide × 1,250 mm deep` = **`4.33 m²`**, OR cleanly split `1,800 × 1,200 mm` (`2.16 m²`) CHW shaft + `1,600 × 1,100 mm` (`1.76 m²`) Condenser riser inside the structural core spine!

### Step 3: Size the Plumbing & Drainage Shaft (Wet Core Stacking)
- **Fixture Units (`MHR-120`, 150 persons/flr -> 8 WCs, 6 Urinals, 6 WHBs per floor):**
  - Domestic Cold Water Riser (`Z1` & `Z2`): `DN 80` / `DN 100` (`SS304` / `CPVC` insulated `150 mm` OD).
  - Treated Flushing Water Riser: `DN 80` (`130 mm` OD).
  - Soil Stack (`2 × DN 110 mm` uPVC/CI) + Waste Stack (`2 × DN 110 mm`) + Vent Stack (`DN 75 mm`) + Internal Rainwater Downpipes (`2 × DN 150 mm` or `1 × DN 75 mm` Siphonic).
  - **Plumbing Shaft Dimension:** `1,800 × 900 mm` = **`1.62 m²`** per toilet core bank (`600 mm` full-height access panel facing back-of-house corridor). *Keep all wet fixtures within `3.0 m` horizontal run of stack!*

### Step 4: Size Electrical, ELV & Life-Safety Shafts (Strict Segregation)
1. **Normal & Essential Power Shaft:**
   - `2 × 2,500 A` Sandwich BBT (`~220 × 180 mm` each) + `1 × 1,600 A` Essential BBT (`180 × 150 mm`) + Floor Sub-DB panel wall (`800 mm` wide) + `600 mm` working clearance (`CEA` min front access `750–1,000 mm` for live switchgear opening!).
   - **Normal/Essential Electrical Shaft:** `2,000 × 1,100 mm` = **`2.20 m²`** (with `100 mm` RCC bund curb at floor opening + `2-hr` firestop).
2. **ELV / Telecom / BMS Shaft:**
   - Fiber risers, BMS BACnet trunk, CCTV, Fire Alarm loop trays (`300 mm` + `150 mm` perforated trays + floor IDF rack).
   - **ELV Shaft:** `1,200 × 800 mm` = **`0.96 m²`** (min `300 mm` physical separation or metal partition from HV/LV power trays to prevent EMI).
3. **2-Hour Life Safety Electrical Shaft (Dedicated):**
   - Houses Fire-Survival cables (`BS 6387 CWZ`) for Fireman Lifts, Pressurization, Smoke Extract.
   - **Life Safety Shaft:** `900 × 700 mm` = **`0.63 m²`** (`2-hr FRR` walls + `FD120` door).

### Step 5: Fire Protection & Smoke Control Shafts
- **Wet Riser + Automatic Sprinkler Riser Shaft (Inside Pressurized Fire Lobby):**
  - `1 × DN 150 mm` Wet Riser (`63 mm` landing valves) + `1 × DN 150 mm` Sprinkler Main (with Floor Control Valve Assembly — Butterfly Valve, Flow Switch, Drain/Test Valve, Pressure Gauge) + `DN 50 mm` Drain Riser -> **`1,400 × 800 mm` (`1.12 m²`)** adjacent to Fireman Lift Lobby.
- **Staircase Pressurization Shafts (2 Pressurized Stairs):**
  - `3.6–4.1 m³/s` each @ `10 m/s` max masonry/GI shaft velocity -> `0.41 m²` clear -> **`900 × 600 mm` (`0.54 m²` each × 2 = `1.08 m²`)** with motorized modulating dampers at every 3rd floor!
- **Lift Lobby Pressurization + Corridor Smoke Extract Shafts:**
  - Fire Lobby Pressurization (`~2.5 m³/s`) -> **`800 × 600 mm` (`0.48 m²`)**.
  - Corridor / Podium Smoke Extract Shaft (`6–10 ACH` fire rated `2-hr`) -> **`1,600 × 1,000 mm` (`1.60 m²`)**.

### Consolidated Core Shaft Schedule (`1,500 m²` Typical Tower Floor)

| Shaft ID | Service Category | Net Shaft Dimensions (mm) | Area (`m²`) | Fire Rating / Segregation |
|---|---|---|---|---|
| **SH-01** | HVAC Supply (DOAS) & Exhaust | `2 × (1,600 × 1,100)` (split from `L18`) | `3.52 m²` | `2-hr FRR` + Combination Fire/Smoke Dampers at every floor |
| **SH-02** | CHW (`Z1/Z2`) & Condenser Risers | `1,800 × 1,200` + `1,600 × 1,100` | `3.92 m²` | `2-hr FRR` pipe chase, `100 mm` floor curb, `PN25` CW |
| **SH-03** | Plumbing (CW, Flush, Soil, Waste, RW) | `1,800 × 900` | `1.62 m²` | Adjacent to toilet core; `100%` intumescent pipe collars |
| **SH-04** | Normal & Essential Power (`BBT`) | `2,000 × 1,100` | `2.20 m²` | `2-hr FRR`, dry shaft, `100 mm` bund curb, no wet pipes |
| **SH-05** | ELV / Telecom / BMS / Security | `1,200 × 800` | `0.96 m²` | Shielded from SH-04 (`≥ 300 mm`), `2-hr` firestop |
| **SH-06** | Life Safety Cables (`FS` Fire Feeders) | `900 × 700` | `0.63 m²` | Independent `2-hr FRR` enclosure, `FD120` access door |
| **SH-07** | Wet Riser & Sprinkler FCV Assembly | `1,400 × 800` | `1.12 m²` | Opens into Pressurized Firefighting Lobby |
| **SH-08** | Stair Pressurization (`×2`) + Smoke Extract | `2 × (900 × 600)` + `800 × 600` + `1,600 × 1,000` | `3.16 m²` | `2-hr FRR` fire-rated smoke shafts (`F300/F400` fans) |
| **TOTAL** | **All Vertical MEP & Fire Shafts** | **8 Segregated Risers** | **`17.13 m²`** | **`1.14%` of `1,500 m²` floor** (add ~`1.0%` wall thickness/access = **`~2.1%` Gross Shaft Allowance**) |

*(Cross-Track Coupling: Communicate the **`17.13 m²` net / `~31 m²` walled MEP riser zone** plus `L18` Mechanical/Refuge floor height **`5.50 m`** directly to Track `01_Typology_Core` and Track `02_Structures_Tectonics` so slab openings never clash with outriggers or transfer beams!)*
