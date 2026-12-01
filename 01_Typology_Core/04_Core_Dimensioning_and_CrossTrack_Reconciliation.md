# Track 01 Addendum: Millimeter Core Dimensioning & Cross-Track Reconciliation (Tracks 02–07)

**Purpose:** Reconcile `01_Typology_Core` spatial geometry with finalized engineering constraints from **Track 02 (`02_Structures_Tectonics`)**, **Track 03 (`03_MEP_Fire_Safety`)**, **Track 04 (`04_Facade_Envelope`)**, **Track 05 (`05_Sustainability_Carbon`)**, and **Track 06 (`06_Building_Codes_Compliance`)** so studio CAD/BIM drawings have zero cross-discipline clashes.

---

## 1. Reconciled Central Core Plan (`22,400 mm × 12,000 mm = 268.80 m²`)

To accommodate **Track 03's `8` segregated MEP/Fire risers (`17.13 m²` net / `~31 m²` gross walled)** alongside `2` `2,000 kg` Fireman/Service lifts (`NBC Cl. 7.10.2`), the Central Core depth expands by `400 mm` from `11,600 mm` to **`12,000 mm`** (`22.4 m × 12.0 m = 268.80 m²`, **`15.87%`** of `1,693.44 m²` Low-Rise GFA).

### Exact Internal Core Bay Allocation (`22,400 × 12,000 mm`)

| Core Zone | X-Span (`mm`) | Y-Span (`mm`) | Net / Gross (`m²`) | Cross-Track Governing Spec |
|---|---|---|---|---|
| **RC Shear Perimeter Walls** | `400 mm` outer | `300 mm` inner | `34.2 m²` | `M60` (`50% GGBS`, Track 02/05); `3-hr` FRR (`NBC Pt 4`) |
| **Stair 1 (SW Corner) + `50 Pa` Lobby** | `0–4,200` | `6,200–12,000` | `24.4 m²` | `1,500 mm` clear flights, `300×150` treads/risers, `50 Pa` VFD injection (`4.73 m³/s`) |
| **Stair 2 (NE Corner) + `50 Pa` Lobby** | `18,200–22,400` | `0–5,800` | `24.4 m²` | **Diagonal separation = `22.92 m > 20.19 m`** (`1/3` diagonal `60.57 m`) |
| **Low-Rise / Stacked High-Rise Bank (`6 × 1,600 kg`)** | `4,400–12,400` | `0–8,400` | `67.2 m²` | `3` cars North (`2.2×2.6 m` shafts) + `3,200 mm` lobby + `3` cars South; High-Rise stacks above `L17/L18` |
| **Express Sky-Lobby Shuttles (`4 × 2,000 kg`)** | `12,600–18,000` | `4,200–12,000` | `42.1 m²` | Non-stop `G → L17/L18`; **terminates above Sky Lobby (`+42.1 m²` reclaimed)** |
| **Fireman / Service Lifts (`2 × 2,000 kg`) + Lobby** | `12,600–18,000` | `0–4,000` | `21.6 m²` | `NBC Cl. 7.10.2` (`1 per 1,200 m²`), `25–30 Pa` pressurized lobby, `<48 s` top reach |
| **Sanitary Block (`M + F + RPwD Universal`)** | `4,400–12,400` | `8,600–12,000` | `27.2 m²` | `1` WC / `25` occ., `1.5×2.2 m` RPwD WC (`1.5 m` turning circle) |
| **8 Segregated MEP & Fire Shafts (Track 03)** | `0–4,200` (NW) & `18,200–22,400` (SE) | Split flanks | **`27.7 m²`** (`17.13 m²` net) | HVAC DOAS (`3.52 m²`), CHW/CW (`3.92 m²`), Wet (`1.62 m²`), Power BBT (`2.20 m²`), ELV (`0.96 m²`), Life-Safety (`0.63 m²`), Wet Riser (`1.12 m²`), Pressurization/Smoke (`3.16 m²`) |

- **Reconciled Low-Rise NTG (`50.4 × 33.6 m = 1,693.44 m²`):**
  - Core = `268.80 m²` (`15.87%`), Perimeter Columns + `250 mm` Unitized Curtain Wall (`1,400 mm = 8.4 m / 6` module per Track 04) = `54.8 m²` (`3.24%`).
  - **Single-Tenant Open NTG:** `(1,693.44 - 268.80 - 54.80) / 1,693.44 =` **`80.89%`**.
  - **Multi-Tenant NTG (with `52.0 m²` `1.8 m` corridor ring):** **`77.82%`** (inside `72–82%` target).
  - **N/S Core-to-Facade Depth:** `(33.6 - 12.0) / 2 =` **`10.80 m`** (optimal daylight zone!).

---

## 2. Reconciled `B1` & `B2` Substructure Zoning (Track 03 + Track 06 Alignment)

Track 03 established that **`NBC Part 4 Cl. 3.4.6.3–3.4.6.4` prohibits Transformers and Standby DG Sets in `B2`**, requiring them in **`B1`** inside `2-hr FRR` vaults. Reconciling Track 01's `100.8 m × 84.0 m` (`8,467.2 m²/level`) substructure:

| Level | Parking & Plant Allocation | Net Stalls (`ECS`) | Key Code & Structural Lock-Ins |
|---|---|---|---|
| **`B1` (`3.60 m` F2F)** | `~7,420 m²` Parking/Ramps/Core + **`~1,047 m²` B1 MEP Vaults** (`3×2,500 kVA` Dry Xfmr, `2×2,000 kVA` DG w/ `110%` HSD bund, Central Water-Cooled Chillers) | **`202 ECS`** (incl. `46` EV bays `2.7×5.5 m` & `9` RPwD bays `3.6×5.0 m + 1.2 m` aisle) | `2-hr FRR` vaults; EV zone at `B1` perimeter (`≤30–45 m` hose reach, foam-water deluge `8.1–12.2 mm/min`); `+450 mm` monsoon flood bund at ramp portal; `50 Pa` B2–G shuttle airlock |
| **`B2` (`3.80–4.50 m` F2F)** | `~7,867 m²` Parking/Ramps/Core + **`~600 m²` B2 Wet Plant** (`200 m³` Fire UGT + `150 m³` Dom UGT + Pumps + `75 KLD` MBR STP + `45 m³` OWS bypass) | **`214` Conv. ECS** (or **`365 ECS`** w/ `4.50 m` 2-tier puzzle stackers) | `≤ 750 m²` (`NBC`) / `≤ 3,000 m²` (`sprinklered`) fire compartments w/ `2-hr` shutters & `24 × 50 N` F300 jet-fans (`6 ACH` normal / `12 ACH` fire); `70% GGBS` raft/D-wall (`Track 05`) |
| **Combined `B1 + B2`** | **`16,934.4 m²` Total Basement** | **`416` Conv. / `567` Stacked ECS** | Bridges Track 06 4-city ECS demand (`400–650 ECS`) within 2 basement levels |

---

## 3. Outrigger, Refuge & Facade Module Alignment (Tracks 02, 03, 04)

- **Structural Grid ↔ Facade Module:** `8,400 mm` bay = **`6 × 1,400 mm`** unitized curtain wall panels (Track 04), zero awkward corner mullions; `28–30 mm` telescopic stack joints absorb `H/500` (`±8–10 mm`) wind drift and `0.004h` seismic drift.
- **Outrigger ↔ Sky-Lobby / Refuge Coupling:** Track 02 places dual `5.7 m` storey-deep E350 steel outriggers at `0.35H` (`~L12–L13`) and `0.68H` (`~L22–L23`), while Track 01/03 co-locate the **Sky Lobby + PHE Pressure Break + Mid-Tower Refuge** at `L17–L18` (`+72–74.5 m`). In `Mumbai (DCPR 2034)`, where refuge is mandatory every `7` habitable floors (`≤ 24 m`), integrating perimeter open-air refuge wings at `L04`, `L11`, `L17/L18`, and `L24` aligns structural outriggers directly with refuge/MEP levels so zero habitable office floors are sacrificed!
