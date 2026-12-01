# 2-Storey Basement MEP & High-Rise Fire / Life Safety Engineering Manual (India)

**Track:** `03_MEP_Fire_Safety` | **Reference Model:** `MHR-120` (`B1` & `B2` Underground Parking @ `3,600 m²` each + `138.5 m` Mixed-Use Tower)  
**Primary Codes:** NBC 2016 Part 4 (Fire & Life Safety), IS 15105:2002 (Sprinklers), IS 3844 (Wet Risers/Hydrants), BS 7346-7 (Car Park Jet Fans), EN 12101-3 / 12101-6 (F300/F400 Smoke Fans & 50 Pa Pressurization), NFPA 13 / 11 / 88A, Local CFO Norms (Mumbai DCPR 2034, Ahmedabad CGDCR, Hyderabad GHMC/Telangana Fire Act, Bengaluru BBMP/Karnataka Fire Force)

---

## 1. 2-Storey Basement (`B1` & `B2`) Spatial & Compartmentation Matrix

Under **NBC 2016 Part 4 (Clause 4.5 / Annex D / Table 7)**, multi-level basements below high-rise commercial buildings constitute high-life-safety hazard zones because heat and toxic smoke accumulate downward/horizontally and resist natural venting.

| Parameter | `B1` (Upper Basement) | `B2` (Sub-Basement) | Governing Code / Requirement |
|---|---|---|---|
| **Footprint & Volume** | `3,600 m²` × `3.60 m` = **`12,960 m³`** | `3,600 m²` × `4.00 m` = **`14,400 m³`** | Clear height `≥ 2.40 m` under MEP/jet fans (`3.0 m` min ramp clearance) |
| **Max Fire Compartment Size** | **`≤ 3,000 m²`** (sprinklered car park); **`≤ 750 m²`** if unsprinklered | **`≤ 3,000 m²`** (sprinklered) | `3,600 m²` floor MUST split into **2 Compartments** (`~1,800 m²` each) via `2-hr FRR` wall + fire shutter |
| **Inter-Floor Ramp Separation** | **Automatic Fire/Smoke Curtain (`2-hr`)** + Deluge Water Curtain at ramp throat | Same at B1–B2 ramp throat | Prevents B2 smoke chimneying up the ramp into B1 and ground exit discharge |
| **Structural Fire Rating (FRR)** | **2-hr to 4-hr** (Table 1/22 NBC Part 4) | **4-hr external retaining wall & transfer** | `120 mm` min RCC cover/fire-barrier for basement-to-podium soffit (`4-hr` preferred under podium retail) |
| **Permitted MEP Plant** | **Dry-Type Transformers, HT/LT Room, Standby DG Vault, Chiller Plant** | **Fire Static Tank (`200 m³`), Fire Pump Room, Domestic/STP Tanks, OWS/Storm Sumps** | **NBC Cl. 3.4.6.3–3.4.6.4:** Transformers & DG sets **PROHIBITED in B2**! |
| **Egress Stairs & Travel Distance** | Min 2 exits (`≤ 45 m` sprinklered; `≤ 30 m` general), `50 Pa` pressurized vestibule | Direct independent escape to Ground (`1.5 m` stair, pressurized lobby) | Basement stairs must NOT continue directly from upper tower without `2-hr` smoke-stop separation at Ground! |

---

## 2. Jet-Fan Impulse Ventilation & Demand-Controlled Ventilation (DCV)

Conventional ducted basement ventilation drops soffit headroom by `700–1,000 mm` due to massive GI extract trunks (`2,000 × 800 mm`). In `B1` (`3.6 m` f2f) and `B2` (`4.0 m` f2f), **ductless impulse Jet-Fan systems** replace horizontal distribution ductwork while keeping clear vehicle headroom `≥ 2.40 m` below `600 mm` structural beams.

### 2.1 Dual-Mode Airflow Sizing (`6 ACH` Normal vs. `12 ACH` Fire Smoke Mode)
Per **NBC 2016 Part 4 & Part 8 Sec 3**:
- **Normal CO/NO2 Dilution Mode (`6 ACH` peak):**
  - **B1 (`12,960 m³`):** $\dot{V}_{B1,6} = \frac{12,960 \times 6}{3,600} = \mathbf{21.60\text{ m}^3\text{/s}}\ (\mathbf{45,768\text{ CFM}})$
  - **B2 (`14,400 m³`):** $\dot{V}_{B2,6} = \frac{14,400 \times 6}{3,600} = \mathbf{24.00\text{ m}^3\text{/s}}\ (\mathbf{50,853\text{ CFM}})$
- **Emergency Fire / Smoke Extraction Mode (`12 ACH`):**
  - **B1 (`12,960 m³`):** $\dot{V}_{B1,12} = \frac{12,960 \times 12}{3,600} = \mathbf{43.20\text{ m}^3\text{/s}}\ (\mathbf{91,536\text{ CFM}})$
  - **B2 (`14,400 m³`):** $\dot{V}_{B2,12} = \frac{14,400 \times 12}{3,600} = \mathbf{48.00\text{ m}^3\text{/s}}\ (\mathbf{101,706\text{ CFM}})$

### 2.2 Make-Up Air Ratio & Negative Pressure Balance
To prevent basement car-park exhaust or fire smoke leaking up lift shafts or stairs into the Ground retail lobby:
- **Mechanical Make-Up Air Supply:** Sized at **`75% – 80%`** of exhaust (`~34.5 m³/s` in B1; `~38.4 m³/s` in B2 during fire mode), supplemented by **ramp natural entry (`≤ 2.0 m/s` at ramp portal** to avoid disrupting evacuation or causing back-layering).
- **Smoke Extract Fans:** Twin **2-speed Axial Smoke Extract Fans (`2 × 24.0 m³/s` per basement level)** certified to **EN 12101-3 Class F300 (`300°C / 120 min`) or F400 (`400°C / 120 min`)**, connected via `2-hr` fire-rated masonry extract riser shafts discharging `≥ 3 m` away from any podium intake louver or refuge opening!

### 2.3 CO & NO2 Demand-Controlled Ventilation (DCV) Setpoints
Continuous `6 ACH` wastes ~`65–80%` of fan energy during off-peak midday hours. **BMS-linked DCV** modulates VFD main extract/supply fans + jet fans across 3 stages using electrochemical sensors mounted at **`1.50 m` breathing zone** (`1 sensor per 350 m²` = `~10–12 sensors/floor`):

| Gas Pollutant | Sensor Trigger Zone | Stage 0 (Standby / Purge) | Stage 1 (Low-Speed DCV `~3 ACH`) | Stage 2 (Full `6 ACH` Dilution) | Stage 3 (Alarm / BMS Override) |
|---|---|---|---|---|---|
| **Carbon Monoxide (`CO`)** | Petrol traffic lanes, ramp throats | `< 15 ppm` (2–4 hrly timer purge) | **`25 ppm`** (local zone jet fans @ 50% + extract @ 50%) | **`35–50 ppm`** (full `6 ACH` zone ramp-up) | **`> 100 ppm`** (BMS visual/audible evacuate alarm) |
| **Nitrogen Dioxide (`NO2`)** | Diesel / SUV bays, loading dock | `< 1.0 ppm` | **`3.0 ppm`** (VFD ramp 50%) | **`5.0 ppm`** (full `6 ACH`) | **`> 10 ppm`** (emergency high-speed purge) |
| **Optical Smoke / Linear Heat** | Ceiling soffit (`beam` / `addressable`) | Monitoring | — | — | **Fire Signal -> `12 ACH` Mode!** (Jet fans wait `60–90 s` delay for sprinkler & egress OR push away from nearest stair!) |

### 2.4 Worked Jet-Fan Thrust & Spacing Calculation (`BS 7346-7`)
Consider **Compartment A of B2 (`60 m × 30 m = 1,800 m²`, height `H = 4.0 m`)** with make-up air entering at $x = 0\text{ m}$ and main extract shaft at $x = 60\text{ m}$:
1. **Cross-Sectional Area ($A_c$):** $30\text{ m} \times 4.0\text{ m} = 120\text{ m}^2$ (effective clear beneath vehicles/beams $\approx 105\text{ m}^2$).
2. **Minimum Sweep Velocity ($v_s$) to Prevent Smoke Back-Layering** against a `2.5 MW – 4.0 MW` sprinklered car fire:
   - Critical velocity per BS 7346-7 / Kennedy formula: $v_s \approx \mathbf{1.0\text{–}1.5\text{ m/s}}$ across the smoke plume lane (design sweep in drive aisle $\approx 1.2\text{ m/s}$).
3. **Total Momentum / Thrust Required ($T_{req}$):**
   Must overcome: (a) wall/ceiling/parked-car aerodynamic drag ($\Delta P_f$), (b) fire thermal buoyancy pressure head ($\Delta P_{fire} \approx 5\text{–}8\text{ Pa}$), and (c) dynamic exit loss:
   $$\Delta P_{drag} = f \frac{L}{D_h} \frac{1}{2} \rho v_s^2, \quad D_h = \frac{4 A_c}{P_w} = \frac{4 \times 105}{2(30 + 4)} = 6.18\text{ m}$$
   Taking friction factor $f = 0.045$ (including parked vehicle/beam obstructions), $L = 60\text{ m}$, $\rho = 1.15\text{ kg/m}^3$:
   $$\Delta P_{drag} = 0.045 \times \frac{60}{6.18} \times 0.5 \times 1.15 \times (1.2)^2 \approx \mathbf{0.36\text{ Pa}}$$
   Adding fire buoyancy resistance ($\sim 3.5\text{ Pa}$ across local plume width) + beam deflection losses ($\eta_{jet} \approx 0.65$):
   $$T_{total} = \frac{(\Delta P_{drag} + \Delta P_{fire}) \times A_{plume\text{-}corridor}}{\eta_{jet}} \approx \frac{3.86\text{ Pa} \times (10\text{ m} \times 4\text{ m})}{0.65} \approx \mathbf{238\text{ N}}\text{ per lane}$$
   With 2 parallel drive-aisle lanes per `1,800 m²` compartment ($T_{comp} \approx 480\text{ N}$ total, or across `3,600 m²` floor $\approx 900\text{–}1,000\text{ N}$):
4. **Jet-Fan Selection (`50 N` Centrifugal/Induction vs. Axial `F300`):**
   - Select **`50 N` F300 Centrifugal Induction Jet Fans** (slim `~280 mm` casing height fits cleanly under `600 mm` beams while maintaining `> 2.5 m` vehicle clearance!).
   - Number of `50 N` fans per `1,800 m²` compartment = $480 / 50 \approx 10\text{ units}$ -> deploy **`12 units per compartment` (`24 units per basement floor`)** arranged in 3 rows × 4 longitudinal stages (`15 m` spacing along drive aisles, `~10 m` lateral pitch), **always pointed toward the main extract plenum and NEVER blowing toward an escape staircase door!**

---

## 3. Basement Hydraulics: Ramp Stormwater, Sump Pumps & Oil-Water Separator (OWS)

### 3.1 Ramp Cut-Off Trench & Stormwater Sump Sizing (4-City Monsoon Intensity)
Open or semi-covered entry ramps capture direct rainfall into `B1`/`B2`. Place a **heavy-duty grated cut-off trench drain (`300 mm × 300 mm` min)** at the **top AND bottom of the ramp** so runoff never floods `B1`/`B2` slabs.
- **Rational Method:** $Q_{storm} = \frac{C \cdot i \cdot A_{ramp}}{3,600}$ (with $C = 0.95$ impermeable RCC ramp, $A_{ramp} = 280\text{ m}^2$ exposed catchment):
  - **Mumbai (`i = 120 mm/hr` 1-in-50-yr peak):** $Q = \frac{0.95 \times 120 \times 280}{3,600} = \mathbf{8.87\text{ L/s}}$ (`532 LPM`).
  - **Ahmedabad / Hyderabad / Bengaluru (`i = 75–90 mm/hr`):** $Q = \mathbf{5.54\text{–}6.65\text{ L/s}}$ (`333–400 LPM`).
- **Stormwater Sump & Duplex Pumps:**
  - Sump holding volume (min `15 min` surge retention at Mumbai peak): $8.87 \times 900\text{ s} \approx 8,000\text{ L}$ (`8.0 m³` net working volume below invert!).
  - Pumps: **1 Duty + 1 Standby (`1W + 1S`) Submersible Non-Clog Sump Pumps** @ **`600 LPM` (`10 L/s`) each**, total head `~18 m` (from `B2` sump `-9.5 m` up to municipal storm drain invert at `-0.5 m` + friction). Dual float switches + high-water BMS alarm + DG power backup!

### 3.2 Fire-Water Runoff & Oil-Water Separator (OWS)
Basement drainage picks up hydrocarbon drips, battery-wash residue, and potentially **`1,500–2,500 LPM`** of sprinkler fire-water during an emergency. **Never discharge oily basement floor drainage straight to municipal storm drains!**
- **Floor Trenching & Slope:** Slope `B1` & `B2` structural screed `1:100` (`1%`) to shallow grated trenches leading to **`B2` Oily-Waste Sump** (`10–15 m³` holding tank).
- **Coalescing Plate / API Oil-Water Separator (OWS) Sizing:**
  - Normal wash/seepage design flow: `2.0 L/s` (`120 LPM`), **20-minute hydraulic retention time** -> OWS tank volume $= 120 \times 20 = \mathbf{2,400\text{ L}}$ (`3,000 L` standard skid).
  - **3-Stage Treatment:** (1) Grit/sludge settling chamber -> (2) Oleophilic polypropylene **coalescing plate pack** (separates droplets $\ge 20\ \mu\text{m}$ down to **$< 5\text{–}10\text{ mg/L}$ oil & grease** per CPCB discharge standard) -> (3) Automatic oil-skimmer weir into `500 L` waste-oil drum + clean-water lift chamber pumping to STP/stormwater attenuation.
  - *Fire-Mode Bypass Valve:* Motorized high-level sump bypass diverts extreme sprinkler deluge (`> 1,500 LPM`) to a dedicated **Fire-Water Retention Holding Chamber (`~45 m³`)** so hydrocarbon sludge isn't flushed out during a car fire!

---

## 4. Basement Automatic Sprinkler & Foam Deluge Systems

| Basement Zone | Hazard Class (`IS 15105 / NFPA 13`) | Design Density & Operating Area | Sprinkler Head Spec | Special Suppression & Detailing |
|---|---|---|---|---|
| **General Parking (`B1` & `B2`)** | **Ordinary Hazard Group I / II** (`OH-2` recommended for SUVs/EVs) | **`5.0 mm/min`** over `216 m²` (`144–360 m²` range) -> **`~1,080–1,440 LPM`** | Upright/Pendent `K80` (`15 mm`), **`68°C` (Red)** bulb, `max 9.0–12.0 m²/head`, `max 3.7–4.0 m` pitch | Heavy-duty **steel wire cages** on all heads `< 2.4 m` AFF; keep `≥ 150 mm` clear of structural beams & `≥ 1.0 m` from jet-fan discharge cones! |
| **EV Charging Bays (`20%` of B1/B2 Bays)** | **High/Extra Hazard Thermal Runaway** | **`8.1 – 12.2 mm/min`** (`OH-3 / EH-1` local grid) | **`68°C` Quick-Response** + **Boundary Cooling Deluge / Foam-Water** | Group EV bays along exterior basement wall / near main extract shaft; install **thermal IR cameras** + **water/F3 fluorine-free foam deluge zone valve** + fire-blanket cabinet! |
| **HSD Day-Tank & DG Vault (`B1`)** | **Class B Flammable Liquid** | **Foam-Water Deluge (`6.5 mm/min` per NFPA 11/16)** | Open deluge nozzles + **`3%` AR-AFFF / F3 Fluorine-Free Foam** bladder tank | Triggered by **Flame (IR/UV) + Rate-of-Rise Heat** double-interlock; `110%` dyke + `300 mm` sand bed |
| **Transformer & HT/LT Switchgear (`B1`)** | **Class C Electrical** | Clean Agent (`FK-5-1-12` / `Novec 1230` or `IG-541`) OR **High-Pressure Water Mist** | Total-flood nozzles (`10 s` discharge) + pressure-relief dampers | **No water sprinklers above live 11 kV switchgear!** Dry-type cast resin + VESDA early aspirating smoke detection |

---

## 5. High-Rise Life Safety: Pressurization (`50 Pa`), Refuge Floors & Wet Risers

### 5.1 4-City High-Rise Fire & CFO Regulatory Matrix

| Regulatory Parameter | **NBC 2016 Part 4 (Baseline)** | **Mumbai (`DCPR 2034` + MFS)** | **Ahmedabad (`CGDCR` + AFES)** | **Hyderabad (`GHMC` + TSFSL)** | **Bengaluru (`BBMP` + KSFES)** |
|---|---|---|---|---|---|
| **High-Rise Trigger** | `≥ 15 m` (Res) / `≥ 18 m` (Others) | `≥ 32 m` (High-Rise) / **`≥ 70 m` (High-Rise Committee!)** | `≥ 15 m` / `> 45 m` Special High-Rise | `≥ 18 m` (Multi-storeyed) | `≥ 15 m` (`> 24 m` High-Rise) |
| **Refuge Floor Interval** | `> 24 m` (1st) + **`> 39 m` every `15 m`** (Cl. 4.12.3) | `24 m` (1st) + **Every `7th` habitable floor** (Reg. 47) | `> 24 m` + **Every `15 m` / `5–7` floors** | `> 24 m` + **Every `15 m`** (TS Fire Rules) | `> 24 m` + **Every `15 m`** (or `7th` floor CFO norm) |
| **Refuge Area Sizing** | `Max(15 m², 0.3 m²/person of 2 flrs)` | **4% of habitable area served** (FSI-free; `4.25%` max cap) | `Max(15 m², 0.3 m²/p)` | `Max(15 m², 0.3 m²/p)` (`0.6 m²/p` hospital) | `Max(15 m², 0.3 m²/p)` |
| **Fire Escape Chute** | Advisory / Performance option | **Mandatory `> 70 m`** (4-hr chute shaft / lowering device) | Often requested `> 70 m` by CFO | CFO-reviewed `> 60 m` | CFO-reviewed `> 60 m` |
| **Fire Tender Access Road** | `6.0 m` clear width, `45–60 T` hardstanding | **`6.0 – 9.0 m`** clear unobstructed peripheral setback (`12 m` turning radius) | `6.0 – 7.5 m` peripheral setback | `7.0 – 9.0 m` (tall buildings `> 50 m` under GO 168) | `6.0 – 8.0 m` clear around tower |

### 5.2 Staircase & Firefighting Lobby Pressurization (`50 Pa` Engineering)
Smoke kills faster than flame. Under **NBC 2016 Part 4 Clause 4.4.2.5 & BS EN 12101-6**:
- **Required Positive Pressure (All Doors Closed):** **`50 Pa`** inside protected escape staircases and **`25 – 30 Pa`** inside firefighting lift lobbies (`Class A/B` smoke protection cascade: Stair `50 Pa` $\rightarrow$ Fire Lobby `25–30 Pa` $\rightarrow$ Fire Floor `0 Pa` / Negative `-10 Pa` if smoke-extracted!).
- **Open-Door Airflow Criterion (Fire Floor + Ground Exit Door Open):** Maintain minimum **`0.75 m/s`** (`1.0 m/s` for high-rise Class B firefighting access) outward air velocity across the open fire-floor door to defeat buoyant smoke backflow!
- **Worked Pressurization Fan Calculation (`1 Staircase serving B2 to L33 = 36 levels`):**
  1. **Closed-Door Leakage ($Q_{leak,50}$):** Each single-leaf `1.0 m × 2.0 m` fire door (`FD120S` with intumescent + cold-smoke seals) has an effective leakage crack area $A_d = 0.015\text{ m}^2$. For 35 closed doors at $\Delta P = 50\text{ Pa}$:
     $$Q_{leak,50} = 0.827 \times (35 \times 0.015) \times \sqrt{50} = 0.827 \times 0.525 \times 7.071 = \mathbf{3.07\text{ m}^3\text{/s}}$$
  2. **Open-Door Condition (Fire-Floor Door Open @ $v = 1.0\text{ m/s}$, $\Delta P_{stair}$ drops to `~25 Pa`):**
     - Open door airflow: $Q_{open} = A_{door} \times v = (1.0 \times 2.0) \times 1.0 = \mathbf{2.00\text{ m}^3\text{/s}}$.
     - Remaining 34 closed doors @ `25 Pa`: $Q_{leak,25} = 0.827 \times (34 \times 0.015) \times \sqrt{25} = \mathbf{2.11\text{ m}^3\text{/s}}$.
     - Add `15%` ductwork/shaft leakage factor:
       $$Q_{fan,design} = (2.00 + 2.11) \times 1.15 = \mathbf{4.73\text{ m}^3\text{/s}}\ (\mathbf{\sim 10,000\text{ CFM}})$$
  3. **Door Opening Force Safety Check (`≤ 110–133 N`):**
     When all doors are closed, `50 Pa` pushes against the `2.0 m²` door leaf. With closer latch force $F_c = 45\text{ N}$ and lever arm factor $0.55$:
     $$F_{open} = 45 + 0.55 \times 50\text{ Pa} \times 2.0\text{ m}^2 = 45 + 55 = \mathbf{100.0\text{ N}}\ (\mathbf{< 110\text{ N}}\text{ safe for evacuation!})$$
     *Over-Pressure Protection:* Equip every pressurized stair shaft with a **Modulating VFD Pressure-Transducer Fan + Counter-Balanced Barometric Pressure Relief Damper (`55 Pa` relief)** at the shaft top so closing all doors never spikes pressure above `60 Pa` (`> 133 N` locks evacuees out!).
  4. **Multi-Point Injection:** For towers `> 30 m` (`MHR-120` is `138.5 m`), single-point roof injection causes excessive friction loss and pressure dead-zones; run a **`900 × 600 mm` dedicated pressurization shaft** discharging at **every 3rd floor** through balanced motorized grilles!

### 5.3 Refuge Floors & Fire Escape Chute Detailing (`MHR-120`)
Following the **stricter envelope of NBC 2016 (`> 24 m`, then `> 39 m` every `15 m`) & Mumbai DCPR 2034 (`24 m` + every `7th` floor)**:
- **Refuge Placement in `MHR-120`:** `L6` (`+26.5 m`), `L10` (`+42.5 m`), `L14` (`+58.5 m`), `L18` (`+74.5 m` Full Mech+Refuge Deck), `L22` (`+92.0 m`), `L26` (`+108.0 m`), `L30` (`+124.0 m`). *(If following pure DCPR 7-floor rule on a commercial tower: `L6`, `L13`, `L18`, `L25`, `L32` — coordinate with Track `06_Building_Codes_Compliance` per final chosen city!)*
- **Area Sizing Check:**
  - NBC Rule: 2 consecutive floors × `150` persons/flr = `300` persons × `0.3 m²/p` = **`90 m²`** min per refuge pocket (make **`120 m²`** clear outdoor cantilevered/recessed balcony deck on `L6, L10, L14, L22, L26, L30`, and **`450 m²`** on `L18`!).
  - Mandatory Refuge Amenities: Direct entry from **pressurized fire stair vestibule**, `1.2 m` parapet/railing + weatherproof canopy (open front `100%`), **two-way fireman talkback intercom** to Ground FCC, drinking water tap, first-aid kit, emergency battery floodlight (`> 15 lux`), and illuminated `"REFUGE AREA — DO NOT LOCK"` signage.
- **Fire Escape Chute (`> 70 m` Mumbai CFO Norm):** Provide a **`1,500 × 1,500 mm` 4-hr FRR Vertical Escape Chute Shaft** (external or core-perimeter with `FD60S` access hatches at `L18`, `L26`, `L30`, `L33`) containing a multi-entry spiral Kevlar/Nomex friction-retardant evacuation chute discharging into a clear ground-level fire muster court.

### 5.4 Wet Risers, Multi-Stage Fire Pumps & Static Tanks (NBC Part 4 Table 7 & IS 3844)
For **Group E Business (`> 60 m` / `138.5 m`) + Group F Retail Podium**:
- **Water Storage (`B2` Static + Roof Terrace):**
  - **Underground Static Fire Water Tank (`B2`):** **`200,000 L` (`200 m³`)** minimum per NBC Table 7 (`250–300 m³` recommended when combining Retail Podium + Office Tower + Basement Foam Reserve), split into **two `100–150 m³` interconnected RCC chambers** for cleaning without outage, with vortex-inhibitor suction headers and a `150 mm` direct **Fire Brigade Suction Draw-Off Connection** at Ground plinth.
  - **Terrace Tank (`Roof +140 m`):** **`20,000 L` (`20 m³`)** dedicated exclusively to fire mains (bottom outlet feeds wet riser priming; never tapped for domestic water!).
- **Fire Pump Room (`B2` adjacent to Static Tank, `2-hr FRR`, direct staircase access, `~65 m²`):**
  1. **Main Electric Hydrant / Wet Riser Pump:** **`2,850 LPM`** (`171 m³/hr`) @ **`~165 m` head (`16.2 bar`)** (or split multi-stage!).
  2. **Main Electric Automatic Sprinkler Pump:** **`2,850 LPM`** @ **`~165 m` head** (Zone-1 + Zone-2 split OR PRVs).
  3. **Standby Diesel Engine-Driven Pump (Common Standby):** **`2,850 LPM`** @ **`~165 m` head** (automatic battery crank on mains/pump failure, `8-hr` diesel day tank on `110%` bund).
  4. **Jockey Pumps (`× 2`):** **`180 LPM`** each (maintains static pressure without starting main pumps on minor weeping).
  5. **Booster Terrace Pump:** **`900 LPM`** @ `35 m` head (automatic pressure-switch backup on roof tank).
- **High-Rise Wet Riser Pressure Zoning (`> 60 m`):**
  - Running pressure at remotest top floor (`L33` @ `+136 m`) must be **`≥ 3.5 kg/cm²` (`3.43 bar`)**, while lower floors (`B2–L17`) must **NEVER exceed `7.0 kg/cm²` (`6.86 bar` — max `10.5 bar` static)** so firefighters are not thrown off their feet by `63 mm` hose recoil!
  - **Solution:** Run **Two Dedicated `DN 150 mm` Heavy-Class (`Schedule 40 / Class C`) Wet Risers** (`Low Zone B2–L17` + `High Zone L18–L33` fed via **Multi-Stage / Multi-Outlet Fire Pumps** OR **UL/FM Listed Pressure-Reducing Landing Valves (PRVs)** calibrated to **`4.5 bar`** at every floor from `B2` to `L18`, plus dual `63 mm` instantaneous couplings + `30 m` First-Aid Hose Reel inside every pressurized fire lobby!).
