# How Strata India Works

**Strata India** is an interactive learning and feasibility platform for mixed-use high-rise buildings in India, modeled on a 33-storey, 140 m prototype with 2 underground parking levels.

---

## Where to Start (Depending on Who You Are)

| If you are... | Start here | What you will see |
|---|---|---|
| **New to high-rise buildings** | [index.html](index.html) → **Start Guided Course** (`module.html?c=1`) | Plain-English explanations on the left, live 3D visualiser on the right, a **Key Terms** box, and a Quick Check at the end of each chapter. |
| **An architect or engineer** | [calculator.html](calculator.html) or [simulators.html](simulators.html) | 10-city FAR/wind/seismic feasibility check and direct access to all 11 engineering simulators. |
| **Checking Indian building codes** | [codes.html](codes.html) | Searchable clauses and equations for NBC 2016, IS 875, IS 1893, IS 16700, ECBC 2017, EN 15978, and 10 city DCRs. |

---

## The 8-Chapter Learning Path (`module.html?c=1..8&s=0..`)

1. **Part A · Understand the Building:**
   - **Chapter 1 · Meet the Tower** — What are the main parts of a skyscraper, from basement to roof?
   - **Chapter 2 · City Rules Decide the Size** — Why can the same tower be legal in Mumbai but not in Bengaluru?
   - **Chapter 3 · Floors, Lifts & Parking** — How do shops, offices, lifts and parking stack without wasting space?
2. **Part B · Make It Stand:**
   - **Chapter 4 · Standing Up & Digging Down** — How does a 140 m tower resist wind and stay put in wet ground?
3. **Part C · Make It Work:**
   - **Chapter 5 · Lifts, Water & Fire Safety** — How do water, lifts and smoke control keep 3,000 people safe?
   - **Chapter 6 · The Skin: Sun, Daylight & Weather** — How does the glass skin keep offices cool, bright, dry and safe?
4. **Part D · Make It Responsible:**
   - **Chapter 7 · Energy, Water & Carbon** — How much carbon does a tower cost, and how do we cut it?
   - **Chapter 8 · Compare with Real Skyscrapers** — How does this tower compare with real skyscrapers?

Legacy links using `?m=01..07&step=i` are translated automatically inside `module.html`.

---

## Platform Map

1. **Home (`index.html`)** — Explores the 140 m tower layer-by-layer in 3D and shows your 8-chapter progress (including a *Continue: Chapter N* shortcut saved in `localStorage['strata-last']`).
2. **Guided Course (`module.html`)** — Covers all 8 chapters (18 live interactive steps, zero static slides) with a **`Plain English | Engineer`** toggle (`strata-level`), a **"What you're looking at"** orientation box, one-click **`Show me →`** spotlight buttons that highlight the exact control inside the simulator, per-mode step checklists (`mhr140-progress`), and chapter Quick Checks (`strata-quiz`).
3. **10-City Calculator (`calculator.html`)** — Starts with 4 core sliders (Plot Area, Floors, Basements, Road Width) and a live 3D tower + pass/fail verdict, with an expandable **Advanced Engineer Controls** panel for plate size, solar shading, and carbon mixes.
4. **Simulators Directory (`simulators.html`)** — Organizes all 11 interactive 2D/3D simulators by engineering question. Standalone simulators include a 1-line **In Plain English** orientation bar, hover tooltips on engineering acronyms, and a floating **`Help & Glossary`** drawer in the bottom-right corner.
5. **Codes Reference (`codes.html`)** — Filterable lookup of Indian and international standards.
