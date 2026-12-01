# Step-by-Step Vertical Transportation (VT) & Shaft Sizing Tutorial (High-Rise Mixed-Use)

**Track:** `03_MEP_Fire_Safety` | **Reference Model:** `MHR-120` (`B2–B1` Parking + `G–L3` Retail Podium + `L4–L33` Commercial Office Tower @ `138.5 m`)  
**Primary Codes & Standards:** NBC 2016 Part 8 Section 5A/5B (Lifts & Escalators), NBC 2016 Part 4 Cl. 7.10.2 (Fireman Lifts), IS 17900 / IS 14665 (Safety Rules), MoHUA Harmonised Guidelines 2021 (Accessibility), CIBSE Guide D (Transportation Systems in Buildings)

---

## 1. Mixed-Use Vertical Circulation Strategy (Decoupling Traffic Regimes)

A mixed-use tower with **2 basement parking levels (`B1–B2`)**, **4 retail/F&B podium levels (`G–L3`)**, and **29 commercial office tower floors (`L4–L33`)** cannot share a single elevator bank. Security, arrival profiles, and car sizes differ sharply:

1. **Basement-to-Podium Shuttle Bank (`B2 – L3`, 6 stops):** Dedicated car-park shuttle lifts (`2 × 1,600 kg @ 1.75 m/s` + `1` accessible/goods shuttle) terminate at the Ground Transfer Lobby (`G`) so unscreened basement parkers **must pass turnstiles** before entering tower banks!
2. **Retail Podium Escalators (`G – L3`):** High-throughput **Criss-Cross / Parallel `1,000 mm` Escalators (`30°` incline, `0.5 m/s`)** handle `~4,500–5,000 persons/hour` continuous retail traffic, paired with `2` panoramic/accessible `1,350 kg` retail lifts.
3. **Tower Passenger Banks (`L4 – L33`):** Express-zoned high-speed traction lifts (`3.5 – 6.0 m/s`), decoupled from `B1–B2` and `L1–L3` (`express blind shafts` through the podium) and served via **Destination Control System (DCS)** turnstiles at `G`.
4. **Service / Goods & Fireman Lifts (`B2 – L33`, all-stop):** Separate back-of-house core containing **2 Fireman/Service Lifts** (`1 per 1,200 m²` floor area, min `2` per building per NBC Part 4).

---

## 2. Grade-A Commercial Office Traffic Benchmarks (CIBSE Guide D / NBC Part 8)

| Performance Metric | Grade-A Prime Office | Standard Commercial | Failure / Congestion |
|---|---|---|---|
| **5-Minute Up-Peak Handling Capacity (`HC%`)** | **`12% – 15%`** (15% single-tenant; 12–13% multi-tenant) | `10% – 12%` | `< 10%` |
| **Average Waiting Interval (`INT`)** | **`20 – 25 s`** (`≤ 28 s` max) | `26 – 30 s` | `> 35 s` |
| **Target Car Loading Factor (`LF`)** | **`≤ 80%`** of rated capacity (`0.21 m²/person` comfort) | `80% – 85%` | `> 85%` (crushed) |
| **Time to Destination (`TTD`, Wait + Ride)** | **`< 80 – 90 s`** | `< 105 s` | `> 120 s` |

---

## 3. Step-by-Step Elevator Sizing Mathematical Walkthrough

We evaluate our **`1,500 m²` gross (`1,200 m²` Net Usable Area)** tower floor plate across **29 habitable office floors** (`L4–L17` = 14 floors Low Zone; `L18` = Mech/Refuge non-populous transfer; `L19–L33` = 15 floors High Zone).

### Step 1: Calculate Zone Population ($Pop$)
- **Net Usable Area (NUA) per floor:** $1,200\text{ m}^2$ (80% core efficiency on `1,500 m²` GFA).
- **Occupant Density (Indian Grade-A IT/Commercial):** $10.0\text{ m}^2/\text{person}$ $\rightarrow 120\text{ persons/floor}$ max desk count.
- **Attendance / Absenteeism Factor:** $0.85$ (85% daily peak attendance) $\rightarrow \mathbf{102\text{ persons/floor}}$.
  - **Low Zone (`L4–L17`, $N_L = 14$ floors):** $Pop_L = 14 \times 102 = \mathbf{1,428\text{ persons}}$
  - **High Zone (`L19–L33`, $N_H = 15$ floors):** $Pop_H = 15 \times 102 = \mathbf{1,530\text{ persons}}$

### Step 2: Select Car Capacity ($Q$) and 80% Design Load ($P$)
Select **`1,600 kg` (`21-person` rated)** wide-body office car (internal `1,600 × 2,100 mm`, door `1,100 mm` wide center-opening):
$$P = 0.80 \times 21 = \mathbf{16.8\text{ passengers per trip}}$$

### Step 3: Compute Probable Stops ($S$) & Highest Reversal Floor ($H$)
Assume uniform floor populations across $N$ served floors:

1. **Conventional Collective Control:** Every passenger picks any floor independently:
   $$S_{conv} = N \left[ 1 - \left(1 - \frac{1}{N}\right)^P \right]$$
   - **Low Zone ($N=14, P=16.8$):** $S_{conv} = 14 \left[1 - (13/14)^{16.8}\right] = \mathbf{9.97\text{ stops}}$
   - **High Zone ($N=15, P=16.8$):** $S_{conv} = 15 \left[1 - (14/15)^{16.8}\right] = \mathbf{10.29\text{ stops}}$

2. **Destination Control System (DCS / Hall Call Allocation):** Turnstiles group passengers bound for adjacent floors into the same car, empirically reducing up-peak stops by **~35%** ($k_{DCS} \approx 0.65$):
   - **Low Zone (DCS):** $S_{DCS} = 9.97 \times 0.65 = \mathbf{6.48\text{ stops}}$
   - **High Zone (DCS):** $S_{DCS} = 10.29 \times 0.65 = \mathbf{6.69\text{ stops}}$

3. **Expected Highest Reversal Floor ($H_{flr}$) & Vertical Travel Height ($H_m$):**
   $$H_{flr} = N - \sum_{i=1}^{N-1} \left(\frac{i}{N}\right)^P$$
   - **Low Zone ($N=14$):** $H_{flr} = 13.62$ stops above `L4`. With `18.5 m` express jump (`G` to `L4`) and `4.0 m` floor-to-floor:
     $$H_{m,L} = 18.5 + (13.62 - 1) \times 4.0 = \mathbf{69.0\text{ m}}$$
   - **High Zone ($N=15$):** $H_{flr} = 14.57$ stops above `L19`. With `80.0 m` express jump (`G` to `L19`, rounded `78.5–80.0 m`):
     $$H_{m,H} = 78.5 + (14.57 - 1) \times 4.0 = \mathbf{132.8\text{ m}}$$

### Step 4: Calculate Kinematic Round-Trip Time ($RTT$)
Using the **Barney / CIBSE Guide D** equation (with door open+close cycle $t_{door} = 4.0\text{ s}$ via advance pre-opening, acceleration $a = 1.0\text{ m/s}^2$, jerk $j = 1.6\text{ m/s}^3$, and passenger transfer time $t_p = 1.0\text{ s}$):
$$RTT = \frac{2 \cdot H_m}{v} + (S + 1)\left(t_{door} + \frac{v}{a} + \frac{a}{j}\right) + 2 \cdot P \cdot t_p$$

#### First Pass: Naive 6-Car Conventional High-Rise Check ($v = 5.0\text{ m/s}$, $L = 6$ cars)
- Kinematic penalty per stop: $t_{stop} = 4.0 + \frac{5.0}{1.0} + \frac{1.0}{1.6} = 9.625\text{ s}$
- $RTT_{H,conv} = \frac{2 \times 132.8}{5.0} + (10.29 + 1)(9.625) + 2(16.8)(1.0) = 53.12 + 108.67 + 33.60 = \mathbf{195.4\text{ s}}$
- **Interval:** $INT = \frac{RTT}{L} = \frac{195.4}{6} = \mathbf{32.6\text{ s}}$ (**FAILS** Grade-A `≤ 30 s` target!)
- **5-Min Handling Capacity (`HC%`):**
  $$HC_5 = \frac{300 \times P \times L}{RTT \times Pop} \times 100\% = \frac{300 \times 16.8 \times 6}{195.4 \times 1,530} \times 100\% = \mathbf{10.11\%}\ (\textbf{FAILS}\text{ Grade-A } \ge 12\%\text{ target!})$$

#### Second Pass: Upgrading the Exact Same 6-Car Core to Destination Dispatch (DCS)
- Keeping $L = 6$ cars (`1,600 kg @ 5.0 m/s`), DCS cuts $S$ from `10.29` to `6.69` stops:
  $$RTT_{H,DCS} = 53.12 + (6.69 + 1)(9.625) + 33.60 = 53.12 + 74.02 + 33.60 = \mathbf{160.7\text{ s}}$$
- **Interval:** $INT = 160.7 / 6 = \mathbf{26.8\text{ s}}$ (**PASSES** `< 28 s`!)
- **5-Min Handling Capacity (`HC%`):** $HC_5 = \frac{300 \times 16.8 \times 6}{160.7 \times 1,530} \times 100\% = \mathbf{12.30\%}$ (**PASSES** `≥ 12.0%` Grade-A!)

---

## 4. Zoning Architecture Trade-Off Matrix (`MHR-120`)

Comparing all four architectural core strategies tested in our mathematical model:

| Zoning Strategy | Bank Configuration | Speed ($v$) | Control | `RTT` (s) | `INT` (s) | `HC5` (%) | Core Shafts on Typical Low Floor | Architectural Verdict |
|---|---|---|---|---|---|---|---|---|
| **Option A1 (Naive 2-Zone)** | Low `6 × 1600 kg`<br>High `6 × 1600 kg` | `3.5 m/s`<br>`5.0 m/s` | Conv.<br>Conv. | `162.1 s`<br>`195.4 s` | `27.0 s`<br>**`32.6 s` ✗** | `13.06%`<br>**`10.11%` ✗** | `12` passenger shafts (`~75 m²`) | **Fails** High-Zone capacity & wait time |
| **Option A2 (2-Zone + DCS — Baseline)** | Low `6 × 1600 kg`<br>High `6 × 1600 kg` | `3.5 m/s`<br>`5.0 m/s` | **DCS**<br>**DCS** | **`133.8 s`**<br>**`160.7 s`** | **`22.3 s` ✓**<br>**`26.8 s` ✓** | **`15.83%` ✓**<br>**`12.30%` ✓** | `12` passenger shafts (`~75 m²` — High Zone shafts dropped above `L18`!) | **Optimal Cost/Core Balance** for 33 storeys (`~138 m`) |
| **Option A3 (Premium 2-Zone)** | Low `6 × 1800 kg`<br>High `7 × 1800 kg` | `3.5 m/s`<br>`6.0 m/s` | **DCS**<br>**DCS** | `142.2 s`<br>`169.4 s` | **`23.7 s` ✓**<br>**`24.2 s` ✓** | **`17.02%` ✓**<br>**`15.55%` ✓** | `13` large shafts (`~90 m²`) | Best for single-tenant HQ (`15% HC` spec) |
| **Option B (3-Zone Core)** | Low `4×1600` (`L4-12`)<br>Mid `5×1600` (`L13-22`)<br>High `5×1600` (`L24-33`) | `3.0 m/s`<br>`4.0 m/s`<br>`5.0 m/s` | **DCS** | `112.9 s`<br>`133.6 s`<br>`147.0 s` | `28.2 s`<br>`26.7 s`<br>`29.4 s` | `19.45%`<br>`18.49%`<br>`16.80%` | `14` passenger shafts (`~87 m²`) | Higher NUA recovered at top, heavier at bottom |
| **Option C (L18 Sky-Lobby + Double-Deck)** | **Shuttle `4 × DD (2×1600 kg)`** (`G/L1 ↔ L18`) + **Stacked Local `6 × 1600 kg`** (`L18 ↔ L33`) | `6.0 m/s`<br>`3.5 m/s` | Express<br>**DCS** | `80.7 s`<br>`129.4 s` | **`20.2 s` ✓**<br>**`21.6 s` ✓** | **`32.66%` ✓**<br>**`15.28%` ✓** | **Only `10` shafts total (`~65 m²`)!** Local stacks *directly above* Low-Zone! | **Benchmark for `> 160 m` (40+ storeys);** adds transfer inconvenience on 33-storey |

> **Rule of Thumb for Studio (`01_Typology_Core`):** Below `~145 m` (`≤ 35` floors), **2-Zone Direct Express with DCS (`Option A2`)** maximizes user convenience (zero transfer!) and limits passenger shaft count to `12` cars (`6` Low + `6` High; High-Rise shafts reclaimable as usable space or eliminated above `L17`? Wait: on `L4–L17` *all* `12` shafts pass through, whereas on `L19–L33` the `6` Low-Zone shafts terminate at `L18`, adding `+38 m²` of leasable office floor on `L19–L33`!). Above `160 m` (`40+` floors), switch to **Option C (`L18` Sky-Lobby + Double-Deck Shuttles)**.

---

## 5. Lift Shaft, Pit, Headroom & Fireman Lift Detailing

### 5.1 Structural Shaft, Pit & Headroom Matrix (High-Speed Traction, EN 81-20 / IS 17900)

| Lift Role & Duty | Speed ($v$) | Car Internal (`W × D`, mm) | Structural Shaft (`W × D`, mm) | Door (`W × H`, mm) | Pit Depth (mm) | Overhead / Headroom (`OH`, mm) | Machine Room (`LMR`) |
|---|---|---|---|---|---|---|---|
| **Basement Shuttle (`1,600 kg`)** | `1.75 m/s` | `1,600 × 2,100` | `2,300 × 2,600` | `1,100 × 2,100` | `1,800` | `4,400` (MRL) | None (MRL) |
| **Low-Rise Passenger (`1,600 kg`)** | `3.50 m/s` | `1,600 × 2,100` | **`2,400 × 2,700`** | `1,100 × 2,200` | **`2,200`** | `4,800` | Above `L18` (`3.0 m` clear) |
| **High-Rise Passenger (`1,600 kg`)** | `5.00 m/s` | `1,600 × 2,100` | **`2,500 × 2,800`** | `1,100 × 2,200` | **`2,800`** | `5,400` | Roof (`3.2 m` clear + crane beam) |
| **Fireman / Service (`2,000 kg` Stretcher)** | `3.00 m/s` | `1,600 × 2,400` (or `2,000 × 2,100`) | **`2,500 × 3,000`** | `1,200 × 2,200` | **`2,200` (waterproof!)** | `4,800` | Roof (`2-hr FRR` walls) |
| **Double-Deck Shuttle (`2 × 1,600 kg`)** | `6.00 m/s` | `1,600 × 2,100` (×2 stacked) | `2,700 × 2,950` | `1,100 × 2,200` | `3,600` | `8,500` (2-car stack) | Roof (`3.8 m` clear) |

### 5.2 Critical High-Rise Shaft Detailing Rules
1. **Shaft Wall vs. Divider Beams:** Run `200 mm` RCC shear walls around the **outer perimeter of each 3-car bank** (acting as part of the structural core + `2-hr` fire barrier) and place **galvanized steel I-section divider beams (`ISMB 150/200`)** vertically every `2.5–3.0 m` between adjacent cars inside the same bank (saves `400–600 mm` of core width per bank vs. concrete internal walls!).
2. **Piston-Effect & Acoustic Pressure Relief Vents:** High-speed cars (`≥ 4.0 m/s`) moving through tight shafts create aerodynamic boom/door rattle; provide **`~0.15–0.25 m²` smoke/pressure vent** at shaft top (linked to BMS/fire dampers) + **perforated acoustic divider shrouds** in express blind zones (`G–L18`).
3. **Shaft Lighting & Pit Drainage:** Permanent LED bulkhead lighting inside shaft (`≥ 50 lux`), **waterproof tanked pit** (`B2` / below `B2`) with a **sloped oil-free drainage sump (`100 LPM` manual/isolated pump)** — *never connect a lift pit directly to a pressurized sewer main without an oil interceptor & backflow preventer!*

### 5.3 NBC 2016 Part 4 Clause 7.10.2 Fireman Lift Mandates
- **Quantity:** **Minimum 1 Fire Lift per `1,200 m²` of floor area, minimum `2` per high-rise tower** -> For our `1,500 m²` tower plate, provide **`2 × Fireman/Service Lifts`** (`2,000 kg` capacity $\gg 545\text{ kg}$ NBC minimum; `1,200 mm` clear door $\ge 800\text{ mm}$; travel speed `3.0 m/s` reaches `L33` (`136 m`) in **`~48 s < 60 s`** NBC max requirement!).
- **Enclosure & Power:** Located inside a **`2-hr FRR` Pressurized Firefighting Lobby (`25–30 Pa`)** with `FD120S` doors, **100 mm floor slope/trench** draining sprinkler/hose runoff *away* from lift doors so water never shorts shaft electrics, dual redundant **Fire-Survival (`FS`) power cables** fed from the **Essential DG bus (`≤ 10 s` ATS)**, and Ground-level **Break-Glass Firefighter Switch + Two-Way Talkback Intercom**.

### 5.4 Podium Escalator Sizing (`G – L3`)
- **Geometry (`30°` Incline, `1,000 mm` Step Width):**
  - Ground-to-`L1` (`5.00 m` f2f): Plan length $= \frac{5,000}{\tan(30^\circ)} + 2,200\text{ mm (top/bottom run-out & truss)} = 8,660 + 2,200 \approx \mathbf{10.9\text{ m}}$!
  - `L1–L2` & `L2–L3` (`4.50 m` f2f): Plan length $= \frac{4,500}{\tan(30^\circ)} + 2,200 = \mathbf{10.0\text{ m}}$.
  - Structural slab opening per Up/Down pair: **`3,100 mm` wide × `10,900 mm` long** (check `1,100 mm` pit depth at Ground slab and **`2,300 mm` min clear headroom** above every step nose + wedge guards at ceiling intersections!).
  - **Smoke Control Integration:** Every escalator atrium void spanning `G–L3` (`3+` levels) requires **Perimeter Motorized Smoke Curtains (`EN 12101-1 DH`)** dropping down to `2.5–3.0 m` below ceiling on smoke alarm + **Draft-Stop Sprinkler Ring (`1.8 m` centers)** along slab opening edge!
