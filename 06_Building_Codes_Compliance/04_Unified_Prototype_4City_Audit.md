# Unified Cross-Track Studio Prototype — 4-City Statutory Compliance Audit

> **Audited Prototype (`DESIGN_PARAMETERS.md` Tracks 01–04):**  
> - **Plot:** `110.0 m × 95.0 m` (`10,450 m²`) on `36.0 m` arterial road  
> - **Podium (`G–L3`):** `67.2 m × 50.4 m` (`3,386.9 m²/flr × 4 flrs = 13,547.5 m²`), `4.8 m` avg F2F  
> - **Tower (`L05–L33`):** `29` floors (`~1,536 m²` avg plate = `44,544 m²`), `4.0 m` F2F → **Total Height `135.2 m`** (`~140 m` crown)  
> - **Total FSI BUA:** `58,091.5 m²` (`Implied FAR = 5.56`)  
> - **Substructure (`B1 & B2`):** `100.8 m × 84.0 m` (`8,467.2 m²/level × 2 = 16,934.4 m²`), Total Construction BUA = **`75,025.9 m²`**  
> - **Verification Tool:** [`04_India_HighRise_Code_Solver.py`](04_India_HighRise_Code_Solver.py)

---

## 1. Executive Pass / Fail Matrix Across All 4 Candidate Cities

| Statutory Check | **Mumbai (`DCPR 2034`)** | **Ahmedabad (`CGDCR 2017`)** | **Hyderabad (`GO 168`)** | **Bengaluru (`RMP 2015`)** |
|---|---|---|---|---|
| **Implied FAR (`5.56`) vs Max Cap** | ✅ **PASS** (`<= 6.00` Reg 33(19) + 20% Fung.) | ⚠️ **OVER by `0.16`** (`> 5.40` CBD cap) | ✅ **PASS** (`Unlimited FAR`) | ❌ **FAIL** (`> 3.25` base cap by `+71%`) |
| **Ground Coverage (`32.4%`)** | ✅ **PASS** (`<= 50%`) | ✅ **PASS** (`<= 40%`) | ✅ **PASS** (`<= 45%`) | ✅ **PASS** (`<= 45%`) |
| **Tower Setback (`m`) & Envelope** | ✅ `16.0 m` (`4,914 m²` env) | ✅ `12.0 m` (`6,106 m²` env) | ✅ `24.5 m` (`2,806 m²` env) | ✅ `16.0 m` (`4,914 m²` env) |
| **Podium Margin (`21.4 m`) vs Fire/Setback** | ✅ **PASS** (`>= 9.0 m` fire lane) | ✅ **PASS** (`>= 6.0 m` fire lane) | ❌ **FAIL (`-3.1 m`)** (`Table IV` needs `24.5 m`!) | ✅ **PASS** (`>= 8.0 m` fire lane) |
| **Refuge Floors (`NBC` vs `DCPR`)** | **4 Floors** (every 7th) | **5 Floors** (`@24/39/60/90/120m`) | **5 Floors** (`@24/39/60/90/120m`) | **5 Floors** (`@24/39/60/90/120m`) |
| **High-Rise Committee (`HRC / STC`)** | ⚠️ **HRC Mandatory (`>120 m`)** | ⚠️ **STC Mandatory (`>=70 m`)** | No separate HRC | No separate HRC |
| **Required Parking (`ECS`)** | **`873 ECS`** (`18` RPwD in B1) | **`630 ECS`** (`13` RPwD in B1) | **`811 ECS`** (`17` RPwD in B1) | **`1,279 ECS`** (`26` RPwD in B1) |
| **B1+B2 Conv. (`529 ECS`) Balance** | ❌ `-344 ECS` | ❌ `-101 ECS` | ❌ `-282 ECS` | ❌ `-750 ECS` |
| **B1+B2 w/ B2 Stackers (`727 ECS`)** | ❌ `-146 ECS` | ✅ **`+97 ECS` PASS** | ❌ `-84 ECS` | ❌ `-552 ECS` |
| **B1+B2 Automated (`979 ECS`)** | ✅ **`+106 ECS` PASS** | ✅ **`+349 ECS` PASS** | ✅ **`+168 ECS` PASS** | ❌ `-300 ECS` (Needs `B3` / MLCP) |
| **EIA 2006 Trigger (`75,026 m²`)** | **8(a) Cat B2 (SEIAA)** | **8(a) Cat B2 (SEIAA)** | **8(a) Cat B2 (SEIAA)** | **8(a) Cat B2 (SEIAA)** |

---

## 2. Critical Cross-Track Action Items (Required Before Studio Freeze)

1. **Basement Fire Compartmentation (`Track 01 & Track 03` Reconciliation):**
   - At `8,467.2 m²/level`, **NBC 2016 Part 4 Cl. 4.5.2** (`<= 3,000 m²` per sprinklered car park compartment) mandates **minimum `3` fire compartments per level** (`ceil(8467.2 / 3000) = 3`), NOT `2`. Divide each basement level into `3 × ~2,822 m²` zones using `2-hr` fire-rated walls + automatic `2-hr` fire shutters / deluge water curtains across drive aisles, served by **`104.43 m³/s` (`12 ACH`) smoke extraction** per level.
2. **Podium Egress Count (`Track 01` Core):**
   - `3,386.9 m²/floor` Retail Podium (`~753` occupants/floor @ `4.5 m²/p` blended) requires **`4 × 2.00 m` independent perimeter escape stairs** discharging directly to exterior ground, separate from the **`2 × 1.50 m` tower core stairs** and **`2 × 2,000 kg` fire lifts**.
3. **City-Specific Massing Adjustments:**
   - **If Mumbai:** Prototype is **fully FAR & setback compliant (`5.56 <= 6.00`)**; lock in **Automated 2-tier puzzle parking in both `B1 & B2` (`979 ECS >= 873`)** and schedule **Mumbai HRC (`>120 m`)** wind-tunnel & structural peer review.
   - **If Ahmedabad:** Drop `1` tower floor (`56,555 m²`, `FAR 5.41` → trim `~200 m²` podium or `2` tower floors to `FAR 5.26 <= 5.40` CBD) and use **2-tier stackers in `B2` (`727 ECS >= 630`)**.
   - **If Hyderabad:** Pull the podium footprint inward from `67.2 × 50.4 m` (`21.4 m` margin) to **`58.8 m × 42.0 m`** (`7 × 5` `8.4 m` bays → **`25.6 m` margin >= `24.5 m` Table IV setback**) and use **Automated `B1+B2` (`979 ECS >= 811`)**.
   - **If Bengaluru:** `FAR 5.56` is **not viable** under `RMP 2015` (`3.25` base). Reduce tower to **`13–14` office floors (`~33,960 m²`, `FAR 3.25`)**, which cuts parking demand to **`~747 ECS`**, solvable with **`B2` stackers + 1st-level stilt/automated `B1+B2`**.

---

*Re-run this audit anytime with custom dimensions via:*
```bash
python 06_Building_Codes_Compliance/04_India_HighRise_Code_Solver.py --plot-w 110 --plot-d 95 --road-w 36 --podium-w 67.2 --podium-d 50.4 --podium-floors 4 --podium-f2f 4.8 --tower-plate 1536 --tower-floors 29 --tower-f2f 4.0 --basement-area-per-lvl 8467.2 --basements 2
```
