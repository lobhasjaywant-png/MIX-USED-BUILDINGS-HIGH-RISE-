# Renewables, Active Heat Recovery, Water ZLD & Indian Green Compliance Guide
**Track 05 — Sustainability, Renewables & Carbon | Mixed-Use High-Rise Studio (India)**  
**Governing Codes & Standards:** BEE ECBC 2017 · NBC 2016 (Part 4, Part 8, Part 9, Part 11) · IS 17277:2019 (Curtain Wall) · IS 16231 (Glass) · ASHRAE 90.1-2016 / 62.1 / 55 · IGBC Green New Buildings v3 & Net Zero · GRIHA v2019 · LEED BD+C v4.1 · Electricity (Promoting Renewable Energy Through Green Energy Open Access) Rules 2022 · EIA 2006 / CGWA Guidelines

---

## 1. The High-Rise Solar Trap & Multi-Surface Renewables Architecture

A 24-storey commercial tower + podium (`42,000 m²` Superstructure GIA + `13,000 m²` B1/B2 = `55,000 m²` BUA) suffers from a severe **roof-area-to-GFA bottleneck**: the tower roof (`1,500 m²`) represents just **3.57%** of superstructure floor area. Subtracting cooling towers, BMU track, lift machine/override zones, stair pressurization, and NBC helipad/refuge access leaves only **`675 m²` net PV array** on the tower roof (`115 kWp`).

**Track 05 Engineering Solution:** Couple **Tower Roof PV (`115 kWp`)** + **Level-4 Podium Solar Canopy (`800 m²`, `145 kWp`)** + **South/East/West Facade BIPV Spandrels & Louvers (`820 kWp`)** for a combined **`1,080 kWp`** on-site solar plant, elevating renewable offset from $9.5\text{–}12.2\%$ (roof-only) to **$21.8\text{–}27.1\%$** of total SuperECBC building energy demand.

### 1.1 BIPV Facade Engineering & Verified Envelope U-Values (`uvalue_calculator.py`)

Tower curtain wall = `12,480 m²` (42 m × 80 m N/S; 36 m × 80 m E/W). At ECBC prescriptive **40% WWR**, opaque spandrel bands constitute **60%** (`7,488 m²`). Packing BIPV into 80% of South/East/West spandrels (avoiding firestop/transom edges) + `650 m²` Podium S/W shading fins yields **`820 kWp`**.

1. **Ventilated BIPV Spandrel Wall Assembly** *(Verified via `architect-calculator/scripts/uvalue_calculator.py`)*:
   - Layer 1: `10 mm` Laminated BIPV Spandrel Glass (monocrystalline black/ceramic-frit or CIGS, $\lambda = 1.05\text{ W/mK}$, $R = 0.0095\text{ m}^2\text{K/W}$)
   - Layer 2: `50 mm` **Ventilated Air Cavity** ($R = 0.2778\text{ m}^2\text{K/W}$) — *removes convective back-surface heat, lowering PV cell temperature by $8\text{–}12^\circ\text{C}$ and boosting yield by $+3.2\text{ to }+4.5\%$!*
   - Layer 3: `100 mm` High-Density Mineral Wool Insulation ($\lambda = 0.035\text{ W/mK}$, $R = 2.8571\text{ m}^2\text{K/W}$) — non-combustible Euroclass A1 / NBC Part 4 compliant
   - Layer 4: `150 mm` AAC Block Backing Wall ($\lambda = 0.16\text{ W/mK}$, $R = 0.9375\text{ m}^2\text{K/W}$) + `12 mm` Gypsum Plaster ($R = 0.0667$)
   - **Total $R_{\text{wall}} = 4.3186\text{ m}^2\text{K/W} \implies U_{\text{spandrel}} = \mathbf{0.2316\text{ W/m}^2\text{K}}$** *(Beats ECBC 24-hr Wall $0.40\text{ W/m}^2\text{K}$ by 42%; lightweight galvanized steel backpan option without AAC achieves $U \approx 0.31\text{ W/m}^2\text{K}$ and saves $\sim 120\text{ kg/m}^2$ slab-edge dead load for Track 02).*
2. **SuperECBC High-SRI Roof Assembly** *(Verified via `uvalue_calculator.py`, $R_{si}=0.10, R_{se}=0.04$)*:
   - `20 mm` High-SRI Tile ($\text{SRI} \ge 82$) + `50 mm` Screed + **`100 mm` PIR Insulation** ($\lambda = 0.023$, $R = 4.3478$) + `6 mm` Waterproofing + `225 mm` PT Roof Slab
   - **Total $R_{\text{roof}} = 4.7219\text{ m}^2\text{K/W} \implies U_{\text{roof}} = \mathbf{0.2118\text{ W/m}^2\text{K}}$** *(Beats ECBC 2017 Roof $0.33\text{ W/m}^2\text{K}$ by 36% and sits at SuperECBC $0.20\text{ W/m}^2\text{K}$ class).*

### 1.2 4-City Solar Geometry, BIPV Orientation Physics & Yield Matrix

Vertical BIPV yield is governed by latitude-dependent solar altitude ($\alpha = 90^\circ - |\phi - \delta|$), cell temperature coefficient ($\gamma \approx -0.35\%/\text{K}$ above $25^\circ\text{C}$ STC; vertical facade $T_{\text{cell}}$ reaches $60\text{–}68^\circ\text{C}$ in Ahmedabad afternoons), and urban horizon shading ($PR_{\text{facade}} = 0.74$ vs $PR_{\text{roof}} = 0.80$).

| Parameter / Energy Metric | Mumbai (`19.08°N`) | Ahmedabad (`23.02°N`) | Hyderabad (`17.39°N`) | Bengaluru (`12.97°N`) |
|---|---|---|---|---|
| **ECBC 2017 Climate Zone** | Warm-Humid | Hot-Dry | Composite *(ECBC)* / Temperate Margin | Temperate |
| **Global Horizontal Irradiance (GHI)** | $1,825\text{ kWh/m}^2\text{/yr}$ | $2,080\text{ kWh/m}^2\text{/yr}$ | $1,980\text{ kWh/m}^2\text{/yr}$ | $1,910\text{ kWh/m}^2\text{/yr}$ |
| **Vertical Irradiance: South / East / West** ($\text{kWh/m}^2\text{/yr}$) | 760 / 890 / 930 | **940** / 1,020 / 1,060 | 810 / 960 / 990 | **690** / 920 / **940** |
| **Baseline Commercial EPI** ($\text{kWh/m}^2\text{/yr}$, 42k m²) | 188 | 195 | 176 | 152 |
| **ECBC / ECBC+ / SuperECBC EPI Targets** | 141 / 122 / **94** | 146 / 127 / **97** | 132 / 114 / **88** | 114 / 99 / **76** |
| **Total SuperECBC Demand** *(incl. $234\text{ MWh}$ B1/B2)* | $4,182\text{ MWh/yr}$ | $4,308\text{ MWh/yr}$ | $3,930\text{ MWh/yr}$ | $3,426\text{ MWh/yr}$ |
| **Roof + Podium PV (`260 kWp`) Yield** | $395.2\text{ MWh/yr}$ (*9.5%*) | $447.2\text{ MWh/yr}$ (*10.4%*) | $431.6\text{ MWh/yr}$ (*11.0%*) | $418.6\text{ MWh/yr}$ (*12.2%*) |
| **Facade BIPV (`820 kWp`: 266 S + 228 E + 228 W + 98 Pod)** | $517.9\text{ MWh/yr}$ | $608.5\text{ MWh/yr}$ | $553.7\text{ MWh/yr}$ | $508.7\text{ MWh/yr}$ |
| **Combined On-Site PV (`1,080 kWp`) Total & Offset** | **$913.1\text{ MWh}$ (`21.8%`)** | **$1,055.7\text{ MWh}$ (`24.5%`)** | **$985.3\text{ MWh}$ (`25.1%`)** | **$927.3\text{ MWh}$ (`27.1%`)** |

> [!NOTE]
> **Critical Low-Latitude Orientation Physics (Track 04 Coupling):**  
> In **Bengaluru (`12.97°N`)**, the solar zenith passes **north** of the vertical from mid-April to late August; consequently, **East and West vertical facades receive 33–36% more annual insolation (`920–940 kWh/m²`) than South (`690 kWh/m²`)**. Conversely, in **Ahmedabad (`23.02°N`)**, winter solar altitude drops to $43.5^\circ$, driving South vertical yield (`940 kWh/m²`) nearly level with East/West. Moreover, **West BIPV (`228 kWp` + louvers)** peaks at 14:00–17:00 IST—coinciding directly with peak cooling chiller demand and shaving peak contract kVA demand charges!

### 1.3 BIPV Fire Safety & Electrical Integration (NBC 2016 Part 4 + IS 17277)
- **Fire Compartment Integrity:** Every spandrel BIPV panel requires **2-hour rated mineral-wool slab-edge perimeter firestopping** (Track 04 coupling) and **non-combustible glass-glass laminated modules** (no flammable Tedlar/polymer backsheets on high-rise facades >18 m).
- **Rapid Shutdown & Arc-Fault Protection:** Module-level power electronics (**MLPE micro-inverters or DC optimizers** per NEC 690.12 / IEC 62548 equivalent) must isolate high-voltage DC strings down to **$<30\text{ V}$ within 30 seconds** upon Fire Alarm Control Panel (FACP) trigger or firefighter isolation switch at Ground Fire Command Center—essential to prevent DC electrocution during facade firefighting or glass breakage!

---

## 2. Solar Thermal, Thermo-Active Geo-Structures & ERV Enthalpy Recovery

### 2.1 Solar Thermal vs. High-COP Electric Heat Rejection
- **Solar Thermal DHW (`ETC / Flat-Plate`):** For commercial offices, DHW demand is low (~3–5 L/occupant/day for gym/showers/pantry), whereas retail F&B kitchens need $60^\circ\text{C}$ water. Dedicating $80\text{ m}^2$ of podium roof to Evacuated Tube Collectors (ETCs) supplies $100\%$ of sanitary DHW ($\sim 18\text{ kL/day}$) without encroaching on high-value PV real estate.
- **Why Solar Thermal Absorption Chillers Lose on High-Rises:** A single/double-effect $\text{LiBr-H}_2\text{O}$ solar absorption chiller achieves $\text{COP}_{\text{th}} \approx 0.75\text{–}1.20$ and requires $\sim 12\text{–}15\text{ m}^2$ of collector per TR, plus **larger cooling towers** ($+40\%$ heat rejection water consumption!). By contrast, **High-Efficiency N-Type PV ($\eta = 22\%$) + Magnetic-Bearing Oil-Free Centrifugal Chiller ($\text{COP}_{\text{full}} = 6.3$, $\text{IPLV} = 8.5\text{–}9.5$)** delivers an effective solar-to-cooling COP of $0.22 \times 8.5 \approx 1.87$ per $\text{m}^2$ of irradiated area—**~2.5× more cooling output per m²** with zero high-pressure rooftop hot-water headers.

### 2.2 Thermo-Active Geo-Structures (Diaphragm Wall & Energy Piles) + Condenser Heat Recovery
- **Track 02 Coupling (B1 & B2 Substructure Synergy):** Our `323 m` perimeter × `18 m` deep **RCC Diaphragm Wall** (`5,814 m²` soil-contact area) and `120` foundation piles offer embedded **closed-loop HDPE geothermal heat exchanger piping** tied directly to the rebar cages during casting—eliminating dedicated borehole drilling cost!
- **Tropical Soil Thermal Saturation Constraint:** Unlike Europe/North America, Indian subsurface earth temperatures sit at **`24–28°C` year-round** and commercial buildings are **cooling-dominated 10–12 months/year**. Pure closed-loop GSHP rejection will heat up the surrounding soil mass over 3–5 years unless balanced.
- **Hybrid Solution:** Limit diaphragm-wall thermo-active loops to **15–20% peak shaving / shoulder-season water-source heat pump (WSHP)** exchange (`~250–320 kWth` capacity at $45\text{–}55\text{ W/m}^2$ D-wall) coupled in series with a **Water-to-Water Heat Recovery Chiller (HRC)** that strips condenser heat to generate free $55\text{–}60^\circ\text{C}$ domestic hot water for F&B/showers while cooling core IT/server rooms simultaneously.

### 2.3 ERV Enthalpy Wheels & Psychrometric Peak Shaving across 4 Indian Cities

Under **ECBC 2017 §5.2.4.1** and **ASHRAE 62.1**, high-occupancy commercial towers require substantial outdoor air (OA). For our `42,000 m²` superstructure (`3,000` office FTE @ `8.5 L/s` + `2,000` retail @ `5.0 L/s` + `15%` toilet/kitchen makeup = **`35,500 L/s` = `127,800 m³/hr` = `42.6 kg/s` dry air**):

Using moist air enthalpy $h = 1.006 T + w (2501 + 1.86 T)$ relative to indoor design condition **$24^\circ\text{C}$ DB / $50\%$ RH ($w_{\text{in}} = 9.3\text{ g/kg}$, $h_{\text{in}} = 47.82\text{ kJ/kg}$)** with a **75% total enthalpy recovery wheel** ($\varepsilon_h = 0.75$, purge sector limiting Exhaust Air Transfer Ratio $\text{EATR} < 1\%$, fan pressure penalty $\Delta P \approx 180\text{ Pa}$):

| City | Summer Peak Outdoor Condition ($T_{\text{db}}$ / $w_{\text{out}}$) | Outdoor Enthalpy $h_{\text{out}}$ ($\text{kJ/kg}$) | Unrecovered OA Cooling Load ($\text{kW}_{\text{th}}$ / **TR**) | **75% ERV Peak Load Saved** ($\text{kW}_{\text{th}}$ / **TR**) | Dominant HVAC Strategy |
|---|---|---|---|---|---|
| **Mumbai** | $33.5^\circ\text{C}$ / $21.6\text{ g/kg}$ | **89.07** | $1,757.3\text{ kW}$ (**499.6 TR**) | **1,317.9 kW (374.7 TR)** | **Latent-dominated:** Desiccant/enthalpy wheel + DOAS prevents coil frosting/reheat & shrinks chiller plant by ~375 TR! |
| **Ahmedabad** | $43.0^\circ\text{C}$ / $10.4\text{ g/kg}$ | 70.10 | $949.2\text{ kW}$ (269.9 TR) | **711.9 kW (202.4 TR)** | **Sensible-dominated:** Sensible/enthalpy wheel + indirect evaporative pre-cooling on exhaust side (saves >200 TR). |
| **Hyderabad** | $39.5^\circ\text{C}$ / $11.1\text{ g/kg}$ | 68.31 | $873.1\text{ kW}$ (248.2 TR) | **654.8 kW (186.2 TR)** | **Mixed peak:** Enthalpy wheel summer + dry-bulb economizer Nov–Feb. |
| **Bengaluru** | $33.0^\circ\text{C}$ / $10.2\text{ g/kg}$ | 59.33 | $490.6\text{ kW}$ (139.5 TR) | **367.9 kW (104.6 TR)** | **Economizer-ready:** Enthalpy wheel bypasses automatically during >2,800 hrs/yr when $T_{\text{out}} < 22^\circ\text{C}$ (**Free Cooling!**). |

---

## 3. Water Circularity & Zero Liquid Discharge (ZLD) Mass Balance

### 3.1 Daily Water Mass Balance (KLD — Kiloliters per Day)
Per **NBC 2016 Part 9 Sec. 1** (Office `45 LPCD`: `20 L` domestic + `25 L` flushing; Retail `15 LPCD`: `5 L` + `10 L`), applying **45% low-flow fixture reduction** (`3.0/4.5 L` dual-flush WCs, `0.5 L`/waterless urinals, `1.9 LPM` aerators per LEED WEc2 / IGBC):

- **Potable Domestic Demand:** $(3,000 \times 20 + 2,000 \times 5) \times 0.55 = \mathbf{38.50\text{ KLD}}$ *(Municipal / RO drinking + kitchen + handwash)*
- **Non-Potable Flushing Demand:** $(3,000 \times 25 + 2,000 \times 10) \times 0.55 = \mathbf{52.25\text{ KLD}}$
- **Landscape Drip Irrigation (`2,500 m²` native xeriscape @ `3 L/m²/day`):** **`7.50 KLD`**
- **Cooling Tower Make-Up Water** *(SuperECBC avg operating load `600 TR × 11 hrs = 6,600 TR-hrs/day`, evaporation $E = 12.27\text{ L/TR-hr} = 81.0\text{ KLD}$)*:
  - At **Cycles of Concentration $\text{CoC} = 6.0$**: Blowdown $B = E / (\text{CoC} - 1) = 81.0 / 5 = 16.2\text{ KLD}$; Drift = $0.1\text{ KLD}$ $\implies$ **CT Make-Up = `97.30 KLD`**.
  - At **$\text{CoC} = 10.0$** *(Side-stream UF/RO + scale inhibitor, earns 2 pts LEED WEc3)*: Blowdown drops to **`9.0 KLD`** $\implies$ **CT Make-Up = `90.10 KLD`**.
- **On-Site MBR + UF + UV STP Supply (`B1/B2` Plant Room):**
  - Sewage Inflow = $0.90 \times (38.50 + 52.25) = 81.68\text{ KLD}$ $\xrightarrow{92\%\text{ MBR recovery}}$ **`75.14 KLD` Tertiary Recycled Water** ($\text{BOD} < 5\text{ mg/L}$, $\text{TSS} < 1\text{ mg/L}$, compact MBR footprint saves $40\%$ basement plant area vs ASP).

### 3.2 City-Wise ZLD & Non-Potable Closure Strategy

| Water Stream (KLD unless noted) | Mumbai | Ahmedabad | Hyderabad | Bengaluru |
|---|---|---|---|---|
| **Total Non-Potable Demand** *(Flush `52.25` + Land `7.50` + CT `97.30`)* | **157.05 KLD** | **157.05 KLD** | **157.05 KLD** | **157.05 KLD** |
| **MBR STP Treated Yield** | 75.14 KLD | 75.14 KLD | 75.14 KLD | 75.14 KLD |
| **AHU Cooling Coil Condensate Recovery** | **48.30 KLD** *(1.15 L/m²·d)* | 10.50 KLD | 14.70 KLD | 16.80 KLD |
| **Dry-Season Non-Potable Deficit** *(before RWH / Municipal tertiary)* | **33.61 KLD** | 71.41 KLD | 67.21 KLD | 65.11 KLD |
| **Annual Rainwater Harvest (`4,475 m²` eff. catchment × 0.85)** | **8,749 KL/yr** (`2,300 mm`) | 2,967 KL/yr (`780 mm`) | 3,043 KL/yr (`800 mm`) | 3,690 KL/yr (`970 mm`) |
| **ZLD Closure Engineering Solution** | `1,500 KL` B2 RWH UGT supplies dry-season gap for ~45 days; **hybrid adiabatic fluid cooler** on 35–40% rejection load eliminates deficit completely! | **Hybrid Adiabatic Closed-Circuit Fluid Cooler** + **up to 33% air-cooled heat-recovery chiller** *(respects ECBC §5.2.2's 33% air-cooled cap!)* (`-55 KLD` CT demand) + recharge wells! | **CoC = 10 + Municipal Tertiary Tanker / Adiabatic Peak Trim** + `800 KL` RWH UGT. | **BWSSB Tertiary Treated Water Grid** + `800 KL` RWH UGT + CoC = 10. |

**Zero Liquid Discharge (ZLD) Verification:** During dry operation, `100%` of the `75.14 KLD` MBR effluent is consumed inside the dual-plumbing flushing (`52.25 KLD`), landscape (`7.50 KLD`), and cooling tower (`15.39 KLD` + condensate/RWH). Remaining RO reject (`~3–4 KLD`) feeds toilet/basement washdown or solar evaporation beds—**0.0 KLD discharged to municipal sewer**.

---

## 4. Indian & International Rating Frameworks + Net-Zero Pathway

| Metric / Criterion | ECBC 2017 (`ECBC` / `ECBC+` / `SuperECBC`) | IGBC Green New Buildings (Platinum: 75–100) | GRIHA v2019 (5-Star: $\ge 86$ pts) | LEED BD+C v4.1 (Platinum: $\ge 80$ pts) |
|---|---|---|---|---|
| **Energy / EPI Compliance** | WBP EPI Ratio $\le 1.00$ / $\le 0.88$ / **$\le 0.72$** (SuperECBC ~50% below baseline) | **EE Cr 2:** Up to 15 pts for $\ge 30\%$ energy savings over ECBC/ASHRAE baseline | **Criterion 8 & 9:** Mandatory ECBC compliance + $\ge 30\text{–}50\%$ EPI reduction below GRIHA benchmark | **EAc2 (18 pts):** 50% cost savings vs ASHRAE 90.1-2016 baseline (+ EAp2 min 5%) |
| **Envelope & Daylight** | Wall $U \le 0.40$ (24h), Roof $U \le 0.33$, Glass $U \le 3.0, \text{SHGC} \le 0.27$; $\ge 40\text{–}60\%$ floor UDI | **IEQ Cr 4:** $\ge 75\%$ regularly occupied area with DF/UDI + glare control | **Criterion 7:** WWR, SHGC & **$\ge 50\text{–}75\%$ daylight autonomy** (mandatory threshold) | **EQc7 (3 pts):** $sDA_{300/50\%} \ge 75\%$ and $ASE_{1000,250} \le 10\%$ |
| **On-Site Renewables** | **$\ge 1\%$** (`ECBC`) / **$\ge 2\%$** (`ECBC+`) / **$\ge 4\%$** (`SuperECBC`) of demand *(Our BIPV+Roof delivers `21.8–27.1%`!)* | **EE Cr 5 (up to 7 pts):** On-site/off-site RE $\ge 10\text{–}20\%$ for max points | **Criterion 11 (up to 7 pts):** Mandatory $\ge 1\%$ RE; max pts at $\ge 10\%$ total connected/annual energy | **EAc5 (5 pts):** $\ge 10\%$ energy cost from on-site RE (`21.8–27.1%` easily clears **5/5 pts**!) |
| **Embodied Carbon & Materials** | Not regulated in ECBC 2017 | **BMR Cr 1–5:** Low-carbon cement (PPC/PSC), recycled steel, certified wood, local materials | **Criterion 19 & 20 (6 pts):** **Quantified Embodied Carbon reduction ($\ge 10\text{–}30\%$)** using GGBS/fly-ash/LC³ + low-energy finishes | **MRc1 (5 pts):** Whole-Building LCA showing $\ge 10\%$ GWP cut (our PT+LC³+EAF cuts **49%!**) + MRc2 20 EPDs |
| **Water & ZLD** | Not regulated in ECBC 2017 | **WC Cr 1–7:** Low-flow fixtures, 100% RWH, 100% STP reuse (Net Zero Water eligible) | **Criterion 13–15 (16 pts):** **50–75% water cut**, ZLD STP reuse, RWH | **WEc1–c4 (11 pts):** 50% indoor cut (6 pts), CoC $\ge 10$ (2 pts), 100% non-potable outdoor (2 pts) |

### 4.1 Net-Zero Energy & Net-Zero Carbon Roadmap (India Open Access Rules 2022)
1. **Step 1 — Passive & Active Demand Cut (`EPI 188 → 94 kWh/m²/yr`, $-50\%$):** Ventilated BIPV spandrel (`U = 0.232 W/m²K`), PIR high-SRI roof (`U = 0.212 W/m²K`), spectrally selective double glazing (`SHGC = 0.23, VLT = 0.50`), LED LPD $\le 5.0\text{ W/m}^2$, magnetic-bearing VFD chillers (`IPLV 9.0`), and `75%` ERV enthalpy wheels (`-375 TR` in Mumbai).
2. **Step 2 — Maximum On-Site Renewables (`-21.8% to -27.1%`):** `260 kWp` Roof+Podium PV + `820 kWp` Facade BIPV generates **`913–1,056 MWh/yr`**, cutting Net Grid EPI to **`67–74 kWh/m²/yr`** (or `55 kWh/m²/yr` in Bengaluru).
3. **Step 3 — Off-Site Green Energy Open Access PPA (`Net-Zero Operational Energy/Carbon`):** Under India's **Green Energy Open Access Rules 2022** (lowered threshold from `1 MW` to **`100 kW`** contracted demand!), the building procures `~3,000 MWh/yr` via **Group Captive Solar-Wind Hybrid PPA** (wheeled through state DISCOM), achieving **100% Operational Net-Zero Carbon ($B_6 \approx 0$)** at tariff parity or savings (`₹4.5–5.5/kWh` vs commercial grid `₹9–12/kWh`)!
4. **Step 4 — Embodied Carbon Hard Cap (`A1–A5 ≤ 350 kgCO₂e/m²`):** Hybrid **70% GGBS substructure + PT flat slab + LC³ (IS 18189) superstructure + ≥85% scrap Green EAF steel + R-1234ze chillers** cuts upfront $A_1\text{–}A_5$ by **50.7%** (`711 → 350.4 kgCO₂e/m²` BUA), meeting **LETI 2030 & RIBA 2025/2030 targets**. Residual irreversible embodied carbon (`~19,271 tCO₂e`) is neutralized only as a final step via **verified durable carbon-removal credits** (biochar concrete/agroforestry CDR).
