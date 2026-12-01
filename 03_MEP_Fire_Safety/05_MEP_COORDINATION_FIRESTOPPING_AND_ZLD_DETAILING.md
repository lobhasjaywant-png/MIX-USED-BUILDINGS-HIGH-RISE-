# MEP Spatial Coordination, Firestopping, Atrium Smoke Control & ZLD Detailing Manual

**Track:** `03_MEP_Fire_Safety` | **Cross-Track Interfaces:** `01_Typology_Core` · `02_Structures_Tectonics` · `04_Facade_Envelope` · `05_Sustainability_Carbon` · `06_Building_Codes_Compliance`  
**Primary Standards:** NBC 2016 (Part 4 Cl. 3.4.10.2, Part 8, Part 9), NFPA 92 (Atrium Smoke Control), BS EN 12101-1 (`DH` Smoke Curtains), IS 18190 / UL 1479 / ASTM E814 (Firestopping), NEC 690.12 / CEA (BIPV Rapid Shutdown), CPCB ZLD Guidelines

---

## 1. 1:20 Vertical MEP Zone Allocation (Coupled to Track 02 PT Slabs)

To prevent hard clashes between **225 mm Post-Tensioned (PT) flat slabs** (Tracks 02/05), **450 mm basement PT band-beams** (Track 01), **5.0–5.7 m Vierendeel/Outrigger trusses** (`L04` & `L17/L18`), and horizontal MEP trunks, every floor enforces a strict **5-tier vertical priority hierarchy** (highest priority = gravity drainage; lowest = lighting/terminals):

### 1.1 Typical Tower Office Floor (`4,000 mm` F2F, `225 mm` PT Slab)
| Vertical Zone (Top-to-Bottom) | Elevation Below FFL Above | Allocated Depth (`mm`) | Permitted Services & Engineering Rules |
|---|---|---|---|
| **1. Structure (`225 mm` PT Slab)** | `0 to -225 mm` | `225 mm` | **No unapproved core-drilling!** All floor sleeves (`≤ 150 mm`) & shaft openings pre-coordinated before tendon stressing (`≥ 150 mm` clear of PT anchorages). |
| **2. Primary Services Corridor** | `-225 to -575 mm` | `350 mm` | **DOAS Fresh Air Main (`300 mm` flat-oval / `350×600 mm` rect.)**, **Toilet/Pantry Exhaust**, **Gravity Drainage (`1:40` to `1:80` fall; max `3.0 m` to wet stack)**. |
| **3. Secondary / Crossover Zone** | `-575 to -725 mm` | `150 mm` | **CHW Supply/Return Branches (`DN 50–80` + `25 mm` nitrile insul.)**, **Sprinkler Distribution Mains (`DN 65–100`)**, **Perforated Power & ELV/BMS Cable Trays (`300 mm` separation)**. |
| **4. Terminal & Access Zone** | `-725 to -775 mm` | `50 mm` (shared w/ grid) | **EC-Motor Ceiling FCUs (`240 mm` high)** tucked inside structural bay pockets (outside main duct crossings) w/ `600×600 mm` access tile; **Sprinkler Drops (`25–30 mm` below tile)**; **LED Troffers**. |
| **5. Acoustic Ceiling Plane** | `-775 to -850 mm` | `75 mm` | Mineral-fiber / perforated metal ceiling grid -> **Net Clear Office Height = `3,150 mm` (`3.15 m`)**. |

> **Structural-MEP Clash Rule:** Keep **primary ducts parallel to the `8.4 m` main corridor spine** and cross secondary CHW/sprinkler branches **perpendicularly** inside the dedicated `-575 to -725 mm` lower stratum—never cross two `350 mm` ducts in the same horizontal plane!

### 1.2 Basement `B1` (`3,600 mm` F2F) & `B2` (`3,800–4,000 mm` F2F) Band-Beam Stack
- **PT Band-Beam Depth (`8.4 m × 16.8 m` bay):** `450 mm` total slab-band depth (`225 mm` slab + `225 mm` wide drop band along `8.4 m` column line).
- **Clearance Under Band-Beam (`B1`):** `3,600 - 450 = 3,150 mm` structural soffit. Sprinkler branch mains (`DN 65–100`) and drainage pipes (`DN 110`) crossing band-beams take **`200 mm`** -> **Minimum Clear Vehicle Headroom = `2,950 mm` (`2.95 m` `≫ 2,400 mm` DCR min!)**.
- **Jet-Fan Mounting:** `50 N` F300 Centrifugal Induction Jet Fans (`~280 mm` slim casing) mount directly to the `225 mm` slab soffit *between* the `8.4 m` band-beams (`3,600 - 225 - 320 = 3,055 mm` clear!) with **`≥ 1.0 m` horizontal clearance** from nearest upright sprinkler head so jet-fan blast never cools/delays a sprinkler bulb!

### 1.3 `L04` & `L17/L18` Vierendeel / Outrigger Truss MEP Pass-Through
- Track 02 specifies **`5.0 m` (`L04`)** and **`5.4–5.7 m` (`L17/L18`)** storey-deep steel Vierendeel / Outrigger trusses.
- **Open-Web Advantage:** Unlike solid concrete transfer walls, **Vierendeel rectangular openings (`~2.8 m × 2.8 m` clear panels)** allow **large `1,600 × 900 mm` DOAS trunks, `DN 300/450` CHW/CW headers, and `2,500 A` Sandwich Busbars** to pass straight through without expensive vertical offsets—provided **no diagonal bracing** cuts the designated MEP truss bays!
- **Acoustic Decoupling (`L04` & `L17/L18`):** All chillers, PHE skids, AHUs, and booster pumps sit on **`150 mm` concrete inertia bases + spring isolators (`95–98%` isolation efficiency, `≥ 25 mm` static deflection)** over **`STC 60+ / IIC 55+` floating acoustic slabs** so structure-borne `50 Hz` hum never enters adjacent Grade-A offices.

---

## 2. Core Wall, Shaft & Facade Slab-Edge Firestopping (NBC Part 4)

Every penetration through a `2-hour` (`core/shaft`) or `3-hour` (`facade perimeter / L04 transfer`) fire barrier must restore the full **Integrity (`E`) and Insulation (`I`)** rating (`IS 18190` / `UL 1479` / `BS EN 1366`):

| Penetration / Joint Type | Fire Rating Required | Engineered Firestop & Smoke-Seal Assembly | Critical Field Inspection Check |
|---|---|---|---|
| **Metallic Pipes (CHW, CW, Wet Riser, Steel Drain)** | `2-hr` (`120 min`) | **Mineral wool (`100 kg/m³`) packing** + **`25 mm` intumescent elastomeric sealant** (`EI 120`); remove combustible foam insulation inside wall sleeve & replace with **non-combustible cellular glass / stone-wool insert** (`≥ 300 mm` each side)! | Never run continuous nitrile rubber pipe insulation through a fire wall—it melts and leaves an open smoke tunnel! |
| **Combustible Pipes (`uPVC / HDPE` Soil/Waste)** | `2-hr` (`120 min`) | **Surface-mounted or cast-in Intumescent Pipe Collar** (`graphite-based`, expands `20–30×` at `180°C` to crush softening plastic pipe shut!). | Must be installed on **both faces** of `2-hr` wall or underside of slab penetration. |
| **HVAC Ducts crossing Core / Shaft Wall** | `2-hr` (`120 min`) | **UL 555 / 555S Combination Fire-Smoke Damper (`FSD`)** with `72°C` thermal link + **BMS-actuated `24 V` spring-return actuator** linked to smoke detectors. | Damper blade plane **must sit inside the wall plane** with `100 mm` angle retaining frame + access door (`450×450 mm`) within `1.0 m`! |
| **Sandwich Busbar (`BBT`) Slab Opening** | `2-hr` (`120 min`) | Factory internal **EI 120 busbar fire barrier** + external **intumescent firestop mortar/pillows** + **`100 mm` RCC waterproof bund curb** around floor opening. | Bund curb stops sprinkler/fire-hose water from cascading down 30 floors of live `2,500 A` busbars! |
| **Facade Slab-Edge Gap (`Track 04` Coupling)** | `3-hr` (`180 min`, NBC Cl. 3.4.10.2) | **`125 mm` gap** packed with **`96 kg/m³` compressed stone-wool safing (`+25%` compression)** + **`3 mm` elastomeric firestop spray** + **`≤ 600 mm` perimeter window sprinklers** (`Track 04` Spec). | Safing brackets must clip to slab edge, **not** aluminum mullion, so curtain wall bowing doesn't drop the firestop! |
| **Fireman Lift Lobby Floor Threshold** | `2-hr` + Waterproof | **`1:50` reverse slope / `100 mm` wide grated trench drain** in front of `2 × Fireman Lift` doors + `15 mm` threshold lip. | Diverts `2,850 LPM` fire-hose runoff away from lift shaft electronics! |

---

## 3. Podium Atrium Smoke Control (`G – L3`, NFPA 92 & NBC Part 4)

The `G–L3` Retail Podium (`18.5 m` tall) features a multi-level public atrium. Without engineered smoke control, a retail fire fills upper podium balconies (`L1–L3`) within `90–120 s`.

### 3.1 Smoke Curtain Reduction Proof (Balcony Spill vs. Axisymmetric Plume)
Consider a sprinklered retail fire with convective heat release rate **$Q_c = 2,500\text{ kW}$** (`~3.5 MW` total) and clear height **$Z = 15.0\text{ m}$** beneath a `3.0 m` deep top smoke reservoir:
1. **Un-curtained Balcony Spill Plume (`8.0 m` wide spill edge at `L1`, $Z_b = 10.5\text{ m}, H = 4.5\text{ m}$):**
   $$M_{spill} = 0.36 \left(Q_c \cdot W^2\right)^{1/3} (Z_b + 0.25 H) = 0.36 (2500 \times 64)^{1/3} (11.625) = \mathbf{227.2\text{ kg/s}} \rightarrow \mathbf{239.2\text{ m}^3\text{/s}}$$
   *(Requires an impractical `~24 m²` roof exhaust shaft and massive `190 m³/s` ground make-up air!)*
2. **Curtained Axisymmetric Plume (`EN 12101-1 DH` Motorized Smoke Curtains + Perimeter Draft-Stop Sprinklers @ `1.8 m` c/c):**
   Deploying automatic smoke curtains around retail shopfronts drops `2.5–3.0 m` down at slab edges, forcing smoke straight into the atrium core as an axisymmetric plume:
   $$M_{axisym} = 0.071\,Q_c^{1/3}\,Z^{5/3} + 0.0018\,Q_c = 0.071 (2500)^{1/3} (15.0)^{5/3} + 0.0018(2500) = \mathbf{92.4\text{ kg/s}} \rightarrow \mathbf{97.3\text{ m}^3\text{/s}}\ (\mathbf{\sim 206,120\text{ CFM}})$$
   - **Result:** Smoke curtains cut required exhaust fan capacity by **~59%**!
   - **Design Arrangement:** Install **`4 × 25 m³/s` (`F300`) Roof Atrium Smoke Extract Fans** (spaced to prevent **plugholing** air pull-through below the `3.0 m` smoke layer per NFPA 92) + **low-level Ground make-up air louvers (`~78 m³/s` @ `< 1.0 m/s` entry velocity** so incoming air never shears or disturbs the rising smoke plume!).

---

## 4. ZLD Water Loop, F&B Grease Traps & BIPV Fireman Isolation

Integrating Track 05's **Zero Liquid Discharge (ZLD)** and **820 kWp BIPV Spandrel** systems directly into Track 03 MEP & Fire schematics:

1. **B2 ZLD Water-Loop Piping Architecture:**
   - **F&B Kitchen Drainage (`G–L3` Podium):** Routed via a dedicated **Acid/Grease-Resistant `HDPE/CI` Stack** (never mixed with toilet soil!) into a **`B1/G` Underground Grease Trap & Oil Interceptor (`~4,000 L` retention)** before entering the `B2` **`75.14 KLD` MBR+UF+UV STP** so FOG (fats/oils/grease) never fouls MBR membranes.
   - **Cooling Tower Makeup Loop (`B2 → Roof`):** Treated MBR permeate (`~65 KLD`) + **AHU Condensate Recovery (`~48 KLD` in Mumbai)** + **Filtered Rainwater (`RWH` UGT)** pump up a dedicated **`DN 65` Purple-Coded Recycled Water Riser** to feed: (a) Dual-Flush WC Cisterns (`52.25 KLD`), and (b) Roof Cooling Towers (`CoC 6–10` w/ UV/biocide dosing), achieving **`0.0 KLD` municipal sewer discharge**.
2. **BIPV Spandrel Firefighter Rapid Shutdown (`NEC 690.12 / CEA Safety`):**
   - Because Track 04/05 places **`820 kWp` of Ventilated BIPV Spandrels** on `S/E/W` tower facades, live DC string voltages (`600–1,000 V DC`) pose an electrocution hazard to firefighters breaking facade panels or spraying wet-riser water jets!
   - **Mandatory MEP Safety Spec:** Every BIPV module uses **Module-Level Power Electronics (MLPE / Micro-inverters or DC Optimizers)** wired to a **Red-Labeled `BIPV RAPID SHUTDOWN SWITCH` inside the Ground Fire Command Center (FCC)** that automatically drops all exterior facade DC conductors to **`< 30 V` within `30 seconds`** of Fire Alarm activation or manual firefighter trip!
