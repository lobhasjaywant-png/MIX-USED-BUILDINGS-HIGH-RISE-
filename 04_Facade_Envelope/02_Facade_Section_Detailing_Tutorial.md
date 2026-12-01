# Facade Engineering & Section Detailing Tutorial (Step-by-Step Studio Manual)
**Track:** `04_Facade_Envelope` | **Companion Guide:** [01_Facade_Engineering_Technical_Guide.md](file:///c:/Users/lobhas%20jaywant/Documents/MIX%20USED%20COMMERCIAL%20BUILDING/04_Facade_Envelope/01_Facade_Engineering_Technical_Guide.md)  
**Design Case Worked:** Typical Tower Module (`1,500 mm × 3,900 mm` floor-to-floor, $z = 90\text{ m}$ Crown Corner Zone, Mumbai/Hyderabad $V_b = 44\text{ m/s}$, Seismic Zone III $\Delta = 0.004h$) + Retail Podium Interface (`4,800 mm` clear soffit).

---

## Step 1: Establish Design Grids, Bay Proportions & Structural Tolerances

Before sizing any aluminum extrusion or glass ply, lock the **structural-to-facade modular grid**:
1. **Structural Bay Harmony:** Typical office/basement parking module (`8.4 m × 8.4 m` or `9.0 m × 9.0 m`) divides cleanly into **`1,500 mm` unitized curtain wall bays** ($6 \times 1,500\text{ mm} = 9.0\text{ m}$, or $5.6 \times 1,500\text{ mm}$ with `8.4 m` structural grid + `1,200 mm` corner transition bays).
2. **Vertical Zone Division (Typical `3,900 mm` Floor-to-Floor Office):**
   - **Finished Floor Level (FFL) to Structural Slab Top:** `100–120 mm` raised access floor + screed.
   - **RC Structural Slab Edge Depth:** `220 mm` (or `250 mm` upturned spandrel beam) — minimum depth needed to embed cast-in Halfen/Hilti `HTA-CE` channels safely with adequate concrete cover!
   - **Ceiling Void / MEP Zone:** `680–730 mm` (accommodates VAV ducts, chilled-water headers, and the mandatory **NBC 2016 Cl. 3.4.10.2[a] perimeter sprinkler loop at $\le 600\text{ mm}$ from glass**).
   - **Total Spandrel Zone Height:** **`1,050 mm`** (exceeds NBC Cl. 3.4.10.2 minimum `900 mm` fire spandrel requirement!).
   - **Clear Vision Daylight Height:** `3,900 - 1,050 =` **`2,850 mm`** (`2.85 m` clear floor-to-ceiling daylight head height $\implies$ $2.5 \times H_w = 7.1\text{ m}$ raw side-lighting, extended to **$11\text{–}13\text{ m}$** with light shelf + high-reflectance ceiling $\rho=0.85$).
3. **Slab-Edge Set-Out & Tolerance Gap:**
   - Position the **interior face of the unitized mullion `125 mm` outboard** of the theoretical RC slab nose.
   - Why `125 mm`? Cast-in-place RC slabs in India exhibit $\pm 20\text{–}25\text{ mm}$ out-of-plumb casting tolerance over 25 storeys. A `125 mm` nominal perimeter gap shrinks to `100 mm` worst-case inward or widens to `150 mm` outward — keeping the compressed mineral wool firestop safing (`160 mm` cut width) squarely inside its tested `25%–33%` compression envelope!

---

## Step 2: Calculate Design Wind Pressure, Mullion Section Modulus & SSG Bite

Using the worst-case crown corner condition (`z = 90 m`, Terrain Category 3, $V_b = 44\text{ m/s}$ for Mumbai & Hyderabad per **IS 875 Part 3:2015**):

1. **Design Wind Pressure ($p_{\text{des}}$):**
   - $k_1 = 1.00$ (50-yr return), $k_2 = 1.184$ (Cat 3 @ 90 m), $k_3 = 1.00$, $k_4 = 1.00$
   - $V_z = 44 \times 1.184 = 52.1\text{ m/s} \implies p_z = 0.6 \times (52.1)^2 = 1,629\text{ Pa} = \mathbf{1.63\text{ kPa}}$
   - Corner Cladding Net Suction ($C_{pe} = -1.2$, $C_{pi} = +0.2$): $p_{\text{corner}} = 1.63 \times 1.40 = \mathbf{2.28\text{ kPa}}$ ($2.28\text{ kN/m}^2$).
2. **Mullion Moment of Inertia Sizing ($I_{xx,\text{req}}$):**
   - Tributary width $B = 1,500\text{ mm}$; Clear vertical span $L = 3,900\text{ mm}$.
   - Line load $q = 2.28 \times 10^{-3}\text{ MPa} \times 1,500\text{ mm} = \mathbf{3.42\text{ N/mm}}$.
   - Deflection limit per NBC Part 6 Sec 8 / BS EN 13830: $\delta_{\text{allow}} = \min(L/175,\ 19\text{ mm}) = \min(22.29,\ 19.0) = \mathbf{19.0\text{ mm}}$.
   - For a simply supported single-span unitized mullion ($E_{\text{Al 6063-T6}} = 69,000\text{ MPa}$):
     $$I_{xx,\text{req}} = \frac{5 \cdot q \cdot L^4}{384 \cdot E \cdot \delta_{\text{allow}}} = \frac{5 \times 3.42 \times 3900^4}{384 \times 69000 \times 19.0} = 7,858,156\text{ mm}^4 = \mathbf{785.8\text{ cm}^4}$$
   - **Split-Mullion Rule:** In a unitized system, two interlocking half-mullions (male + female) share wind bending equally across the panel joint ($I_{xx,\text{half}} \ge 393\text{ cm}^4$ each, combined $I_{xx} \ge 786\text{ cm}^4$). Select a **`75 mm × 185 mm` extruded 6063-T6 split-mullion profile** (or `160 mm` deep with galvanized steel core stiffener blade at corner bays!).
   - *Comparison:* In Bengaluru ($V_b=33\text{ m/s}$, $p_{\text{corner}} = 1.28\text{ kPa}$), $I_{xx,\text{req}} = \mathbf{441.2\text{ cm}^4}$ — a slimmer **`65 mm × 150 mm`** extrusion suffices!
3. **Bending Stress Check (ULS, $1.5 \times q$):**
   $$M_{\text{ULS}} = \frac{1.5 \times 3.42 \times 3900^2}{8} = \mathbf{9.75\text{ kNm}} \implies Z_{xx,\text{req}} = \frac{9.75 \times 10^6}{150\text{ MPa}} = \mathbf{65.0\text{ cm}^3}$$
4. **Structural Silicone Glazing (SSG) Bite Depth (ASTM C1401 / ETAG 002):**
   $$B_{\text{ssg}} = \frac{p_{\text{corner}} \cdot B_{\text{short}}}{2 \cdot \sigma_{\text{allow}}} = \frac{0.00228 \times 1500}{2 \times 0.14\text{ MPa}} = 12.21\text{ mm} \implies \text{Specify } \mathbf{B = 15\text{ mm}},\ \mathbf{e = 6\text{ mm}}$$
   *(Verify aspect ratio $B/e = 15/6 = 2.5 \le 3.0$; add hidden EPDM setting blocks + stainless safety retention toggles at every vision unit > 18 m.)*

---

## Step 3: Slab-Edge Anchor Engineering & Seismic Stack-Joint Detailing

1. **Panel Weight & Anchor Reactions (Per Split-Mullion Pair):**
   - Double Acoustic Low-E IGU (`10 HS + 16 Ar + 10.76 Ac.PVB`) $\approx 52\text{ kg/m}^2$ over $3.93\text{ m}^2 = 204\text{ kg}$.
   - Aluminum framing + insulated backpan $\approx 115\text{ kg}$ $\implies$ Total Unit Mass $= \mathbf{319\text{ kg}}$ ($\text{DL} = 3.13\text{ kN}$ per panel, i.e., **$1.57\text{ kN}$ per side hook anchor**).
   - Lateral Wind Reaction at Slab Edge: $R_{\text{WL,SLS}} = \frac{q \cdot L}{2} = \frac{3.42 \times 3900}{2} = \mathbf{6.67\text{ kN}}$ ($R_{\text{WL,ULS}} = \mathbf{10.0\text{ kN}}$ per mullion line).
2. **3D Adjustable Anchor Assembly Sequence:**
   - **Embed:** `HTA-CE 52/34` hot-dip galvanized cast-in anchor channel ($250\text{ mm}$ min length, `125 mm` min edge distance from slab nose, `300 mm` straight anchor tails wired to slab top rebar).
   - **Bracket:** Extruded `6061-T6` aluminum L-bracket or `SS304` welded T-bracket with **serrated vertical/horizontal slots** allowing $\pm 25\text{ mm}$ out-of-plumb and $\pm 20\text{ mm}$ elevation leveling, locked with M16 Grade 8.8 / A4-80 serrated T-bolts + horseshoe shims.
   - **Seismic Drift Accommodation (IS 1893:2016 $\Delta = 0.004 \times 3900 = 15.6\text{ mm}$):**
     - Each unit hangs from **only ONE floor** (dead-load locked at upper hook). At the bottom of the unit, the male transom slides vertically inside the lower unit's female pocket (`28 mm` telescopic depth), while the female split-mullion engages the male mullion via **compressible EPDM air/weather wiper gaskets** (`12 mm` nominal joint gap, expanding/compressing $\pm 6\text{ mm}$ per joint, plus `10 mm` internal glazing pocket clearance around all 4 glass edges!).
     - Under seismic racking ($\pm 15.6\text{ mm}$ elastic / $\pm 22\text{ mm}$ inelastic design check), each rigid glazed module rotates smoothly as a parallelogram around its top dead-load pins without racking stress passing from Floor $N$ to Floor $N-1$!

---

## Step 4: Section Detailing Layer Stack (Exterior $\to$ Interior Through Slab Edge)

Draw the typical **1:5 Architectural-Engineering Wall Section** at the Floor Slab Edge using these exact material zones from outside to inside:

### Zone A — Vision Glazing Zone (Upper & Lower Bays)
1. **Outer Light:** `10 mm` Heat-Strengthened (HS) Glass, Surface #2 Double-Silver Solar Control Low-E coating ($\text{SHGC} = 0.25\text{–}0.32$, $\text{VLT} = 50\text{–}62\%$). *Heat-strengthened avoids both thermal stress fracture in dark coatings and spontaneous NiS shattering of tempered glass!*
2. **Cavity:** `16 mm` 90% Argon fill + **Swisspacer / TGI Warm-Edge Spacer** ($\psi = 0.032\text{ W/mK}$) + dual PIB/silicone edge seal.
3. **Inner Light:** `10.76 mm` Acoustic Laminated Safety Glass (`5 mm + 0.76 mm Acoustic PVB + 5 mm`, per IS 2553 / IS 16231 Pt 4).
4. **Glazing Pocket:** `15 mm × 6 mm` Dow Corning 983 SSG structural silicone (exterior) + EPDM dry inner wedge gasket + `8 mm` minimum structural silicone weather seal at split-mullion exterior recess.

### Zone B — Spandrel & Stack-Joint Zone (`1,050 mm` Vertical Band)
1. **Outer Spandrel Face:** `8 mm` Heat-Strengthened Ceramic-Fritted Glass (matching vision glass exterior hue) OR **Shadow-Box** (`6 mm` low-iron ceramic-fritted glass + `50 mm` ventilated shadow-box air gap + black anodized aluminum backpan). *Note: Never seal a shadow-box hermetically—provide two baffled `6 mm` pressure-relief weep/breather holes with hydrophobic PTFE vents to prevent condensation fogging behind the spandrel glass!*
2. **Telescopic Horizontal Stack Joint (at Spandrel Top/Bottom):** Male-female interlocking transom blades with **`28 mm` vertical lap**, **3-stage EPDM gaskets** (outer rain baffle, central pressure-equalized drainage chamber, inner airtight/acoustic seal), and **injected vulcanized EPDM end-dams** at every mullion junction!
3. **Thermal & Fire Spandrel Backpan:** `100 mm` hydrophobic stone mineral wool ($\ge 64\text{ kg/m}^3$, $\lambda = 0.034\text{ W/mK}$, Euroclass A1) with **exterior aluminum-foil vapor barrier** (for Warm-Humid Mumbai/Hyderabad!) mechanically impaled onto **`1.2 mm` galvanized steel backpan** sealed vapor-tight to the interior aluminum mullion behind the **`34 mm` PA66-GF25 polyamide thermal break**!
4. **Spandrel Stiffener Bar:** `50 × 50 × 3 mm` steel T-bar spanning across the aluminum mullions at slab-edge centerline so the curtain wall maintains integrity during a $900^\circ\text{C}$ compartment fire.

### Zone C — Slab-Edge Perimeter Firestop & Acoustic Seal (NBC Part 4 Cl. 3.4.10.2[b] & IS 18190)
1. **Safing Gap:** `125 mm` nominal (`100–150 mm` tolerance) between RC slab nose and unitized spandrel backpan.
2. **Mineral Wool Safing:** `160 mm` wide $\times$ `100 mm` deep `96 kg/m³` stone mineral wool compressed $25\%$ into the gap, supported from underneath by `2.5 mm` GI Z-clips anchored to slab nose at `300 mm` c/c.
3. **Firestop & Smoke Sealant:** `3.0 mm` wet (`1.5 mm` dry) elastomeric intumescent firestop spray (Hilti CFS-SP WB / 3M FireDam) applied over the top of compressed wool, overlapping `25 mm` onto slab top and GI backpan/mullion. **Rated: 3-Hr F/T Rating** matching $>45\text{ m}$ high-rise slab rating!
4. **Perimeter Window Sprinkler (Cl. 3.4.10.2[a]):** Dedicated rapid-response window-wetting sprinkler head dropped through ceiling soffit **`450–550 mm` (`\le 600 mm` code max)** from interior glass face, spaced every `2.0 m` c/c.

### Zone D — External Shading & Rainscreen Interface
1. **Outrigger Brackets (for Horizontal Light-Shelf / Brise-Soleil Fins):** Steel or heavy extruded aluminum knife-plate brackets bolted to the unitized mullion structural spine (`6063-T6`) **via `15 mm` Armatherm/FRP thermal isolator pads** and stainless M12 bolts with polyamide sleeves — completely breaking exterior-to-interior heat conduction!
2. **Terracotta / UHPC Rainscreen Transition:** Where unitized glass bays meet opaque shear-wall or core rainscreen bays, bridge the vertical joint with a **`20 mm` recessed aluminum starter-channel + dual EPDM compression gasket** + continuous **`120 mm` stone mineral wool** lapping `300 mm` past the concrete core wall edge + perforated **intumescent ventilated cavity fire barrier** at every floor slab edge!

---

## Step 5: Performance Mock-Up (PMU) & Field QA/QC Testing Checklist (Hold Points)

Before mass-extruding 15,000–30,000 $\text{m}^2$ of unitized panels, enforce this mandatory **Mock-Up & Commissioning Sequence** (refer `specification-guide.md §4.3 & §6`):
1. **Full-Scale Lab Performance Mock-Up (PMU):** Build a **`4.5 m wide × 8.2 m tall` (3 bays × 2 storeys)** test specimen including 1 Vision + 1 Spandrel + 1 Fire Openable Panel + 1 Rainscreen interface. Test sequentially at an accredited lab:
   - **Air Infiltration (ASTM E283 / EN 12152):** $\le 1.5\text{ m}^3/\text{h}\cdot\text{m}^2$ at $\pm 300\text{ Pa}$ / $600\text{ Pa}$.
   - **Static & Dynamic Water Penetration (ASTM E331 / AAMA 501.1):** Zero leakage at **$600\text{–}750\text{ Pa}$ static** (15 min) and **dynamic aero-engine blast equivalent** (for Mumbai monsoon!).
   - **Uniform Structural Wind Load (ASTM E330):** $1.0\times$ SLS deflection check ($\le L/175$ or $19\text{ mm}$) + $1.5\times$ ULS proof load ($\le 0.2\%$ permanent set).
   - **Seismic Inter-Storey Racking (AAMA 501.4):** 3 cycles at $\pm 15.6\text{ mm}$ ($0.004h$) + life-safety check at $\pm 25\text{ mm}$ — zero glass breakage, followed by repeat water test at $600\text{ Pa}$!
   - **Acoustic & Thermal Verification:** Verify center-of-glass + frame thermal break ($U_{cw} \le 1.35\text{ W/m}^2\text{K}$) and field $R_w$ ($\ge 40\text{ dB}$).
2. **On-Site Field QA/QC Hold Points:**
   - **100% Halfen Channel Survey** before concrete pour (cover, edge distance, rebar tie-in).
   - **Field Hose-Nozzle Diagnostic Test (AAMA 501.2)** and **Spray-Rack Field Test (AAMA 501.1)** on every 10th floor installed.
   - **Perimeter Firestop Witness Hold Point:** Fire consultant inspects compressed mineral wool density, Z-clips, and wet-film thickness gauge ($3.0\text{ mm}$ WFT) of elastomeric spray **before** raised floor or suspended ceiling closure!
   - **Pre-Handover Infrared Thermography (BS EN 13187):** Pre-dawn IR scan checking for missing spandrel wool, thermal bridges, and air-barrier leaks.
