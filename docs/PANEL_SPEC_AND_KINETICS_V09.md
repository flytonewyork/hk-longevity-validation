# Baseline (`基準`) — v0.9 RFQ-Ready Biomarker Panel, Kinetics Matrix & Pre-Analytical SOP

**Version:** `v0.9` *(RFQ-Ready Bill of Materials — locked tightly enough to obtain apples-to-apples HK/SZ wholesale lab quotes, while keeping `v1.0` open to Cohort 10 discovery feedback)*  
**Companion Strategy:** [`docs/FIRST_10_COHORT_STRATEGY.md`](./FIRST_10_COHORT_STRATEGY.md)  
**Compliance Boundary:** Strictly analytical measurement & physiological literacy — zero UMAO (Cap. 231) disease diagnosis, screening, or treatment claims.

---

## 1. Why a "Zero-Noise" Asymmetric Panel Beats Generic 100-Marker Bundles

Standard Hong Kong executive checkups suffer from two opposing flaws:
1. **Statistical False-Positive Noise:** Testing 100 independent analytes against 95% reference intervals produces a `1 - 0.95^100 = 99.4%` probability that a healthy adult flags at least one abnormal result—especially when checkups pad line counts with non-specific tumor markers (`CEA`, `CA 19-9`, `CA-125`).
2. **Repeat-Testing Waste:** Charging members to re-run static or once-in-a-lifetime markers (e.g., `Lp(a)`, blood typing, bone density) every 90 days destroys trust with sophisticated users and bloats COGS.

**The `Baseline v0.9` Architecture** splits assays by **biological kinetics & EFLM Reference Change Value (`RCV`)**:
- **`SKU-A · T0 Full Baseline Core` (41 orderable laboratory codes / ~55+ reported metrics incl. 15-part `CBP+Diff` & 7 zero-COGS derived indices):** Everything high-signal needed on Day 1—zero fluff, athlete-safe (`Cystatin C`), East Asian metabolic-calibrated, Hong Kong SI-unit native, and automatically supplying all 9 inputs for **`Levine PhenoAge`** at `HK$0` marginal lab cost.
- **`SKU-B · T+90d High-Velocity Delta Panel` (11 measured core analytes / 14 reported core metrics + 1–2 goal-specific reflex modules):** *Only* markers whose biological half-life and `RCV` genuinely show real intervention response over 60–90 days. Cuts quarterly pathology COGS by **~45–55%** and makes 3×–4×/yr verification mathematically honest.
- **`SKU-M1 to M5 · Targeted Add-On Modules`:** Clean, unbundled modules (Endurance Recovery, Female Cycle-Timed Endocrine, RBC Omega-3 DBS, HK Hardware DEXA/`VO₂`, Optional SZ Heavy Imaging).

---

## 2. `SKU-A`: T0 Full Baseline Core Panel & Kinetics Matrix

> **Abbreviations:** `CVi` = within-subject biological variation (EuBIVAS / Dec 2026 EFLM Biological Variation Database); `RCV` = 95% Reference Change Value (symmetric `2.77 × √(CVa² + CVi²)` for `CVi < 10%`; **Fokkema log-normal asymmetric `RCV`** mandatory for skewed markers `CVi > 12%`; `1-sided` = directional `Z = 1.645` threshold for pre-registered N=1 Experiment Cards); `T0` = Baseline; `90d` = included in `SKU-B` Delta; `180d` = semi-annual repeat; `1×` = once-in-a-lifetime.

### 2.1 Cardiovascular & Atherogenic Lipids (6 measured + 2 calculated)
| Analyte | HK SI Unit *(US equiv.)* | Required Lab Method / QC Note | Verified `CVi` / 95% `RCV` | Cadence | Why It Earns a Seat (HK / Athlete Rationale) |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Apolipoprotein B (`ApoB`)** | `g/L` *(×100 = mg/dL)* | Immunoturbidimetric / nephelometric (`WHO/IFCC SP3-07`) | `6.7%` / `±19.0%` *(1-sided ↓ `-14.7%`)* | **`T0` · `90d` · `180d`** | Directly counts all atherogenic particles; catches 15–25% `LDL-C` discordance in refined-carb East Asian diets *and* has tighter `RCV` than `LDL-C` (`-14.7%` vs `-18.2%`). |
| **Lipoprotein(a) (`Lp(a)`)** | **`nmol/L`** *(molar required)* | **WHO/IFCC `SRM-2B` 5-calibrator isoform-insensitive molar assay** (reject `mg/dL` mass-only) | `8.9%` *(fixed genetic trait)* | **`1×` (`T0` only)** | >90% genetically determined; mass `mg/dL` assays underestimate high-risk small `KIV-2` isoforms. `>125 nmol/L` tightens lifelong `ApoB` targets. |
| **Total Cholesterol, `HDL-C`, Direct `LDL-C`, Triglycerides (`TG`)** | `mmol/L` | Enzymatic; 10–12h fasting required for clean `TG` | `LDL 8.5%` (`±24%`); `TG 19.8%` *(Log: `+72.6% / -42.1%`)* | **`T0` · `90d` · `180d`** | Enables `Non-HDL-C` and `TG:HDL` insulin-resistance proxy (**HK unit trap:** `US TG:HDL = 2.29 × SI TG:HDL`; optimal `<0.65` SI = `<1.5` US). |
| *Calculated:* `Non-HDL-C`, `TG:HDL` ratio | `mmol/L` / ratio | Derived automatically | `Non-HDL` 1-sided ↓ `-15.1%` | Every lipid draw | Zero extra lab COGS; tracks remnant lipoprotein burden. |

### 2.2 Metabolic & Glycemic Axis (4 measured + 1 calculated)
| Analyte | HK SI Unit *(US equiv.)* | Required Lab Method / QC Note | Verified `CVi` / 95% `RCV` | Cadence | Why It Earns a Seat (HK / Athlete Rationale) |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Fasting Glucose** | `mmol/L` *(×18.02 = mg/dL)* | **Sodium fluoride-oxalate (grey-top)** or rapid-spin gel tube (prevents `-0.35 mmol/L/h` glycolysis!) | `4.7%` / `±13.1%` *(1-sided ↓ `-10.4%`)* | **`T0` · `90d` · `180d`** | Baseline glycemic floor; pairs with fasting insulin for `HOMA-IR` and feeds `Levine PhenoAge`. |
| **Fasting Insulin** | `mIU/L` or `pmol/L` *(÷6.945)* | **Same-platform `ECLIA`** locked across cycles | **`25.3%`** / **Log: `+100.5% / -50.1%`** *(1-sided ↓ `-44.2%`)* | **`T0` · `90d` · `180d`** | Earliest signal of East Asian normal-BMI metabolic/liver-fat drift (`19.3%` non-obese HK steatosis rate). High `CVi` requires multi-cycle trend reading, never single-draw overreaction. |
| **`HbA1c`** | `%` (`NGSP`) & `mmol/mol` (`IFCC`) | **NGSP/IFCC `HPLC` or capillary electrophoresis** (flags Southern Chinese Hb variants!) | `1.6%` / `±5.5%` rel. *(≈ `±0.28%` NGSP)* | **`T0` · `90d` · `180d`** | 90-day integrated glycemic average. *Mandatory HK triangulation:* cross-check `CBP/MCV` + `Ferritin` for HK's `~8.4–12.5%` thalassemia carrier rate & runner iron depletion. |
| **Uric Acid** | `µmol/L` *(÷59.48 = mg/dL)* | Enzymatic | `8.3%` / `±23.2%` *(1-sided ↓ `-17.7%`)* | **`T0` · `180d`** | Sensitive proxy for hepatic fructose/alcohol/ATP-depletion load in HK executives (optimal `<330` M / `<280 µmol/L` F). |
| *Calculated:* `HOMA-IR` | index | `(Glucose mmol/L × Insulin mIU/L) / 22.5` *(convert `pmol/L ÷ 6.945` first!)* | `26.7%` / **Log: `+108.0% / -51.9%`** *(1-sided ↓ `-45.9%`)* | Every metabolic draw | Zero extra lab COGS; tracks multi-cycle insulin sensitivity shift across fat-loss / Zone 2 blocks. |

### 2.3 Hepatic & Athlete-Safe Renal Axis (14 measured + 3 calculated)
| Analyte | HK SI Unit | Required Lab Method / QC Note | Verified `CVi` / 95% `RCV` | Cadence | Why It Earns a Seat (HK / Athlete Rationale) |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Cystatin C** | `mg/L` | **IFCC `ERM-DA471`-traceable** immunoturbidimetric | `3.9%` / `±12.9%` | **`T0` · `180d`** *(+`90d` if flagged)* | **Non-negotiable for HK lifters (`1PT`/`ATP`).** Muscle mass and creatine falsely lower `eGFR-Cr` and add a `+1.5–3 yr` `PhenoAge` penalty; `Cystatin C` confirms true filtration. |
| **Creatinine (Enzymatic), Urea, `Na`, `K`, `Cl`, `CO₂` / Bicarbonate** | `µmol/L` / `mmol/L` | **IDMS-traceable enzymatic creatinine** (prefer over Jaffé, cutting `RCV` from `±17.8%` to `±12.6%`) | `Creat 4.4%` / `±12.6%` | **`T0` · `180d`** | Baseline renal/electrolyte safety; paired with `Cystatin C` for race-free `CKD-EPI 2021 Cr-Cys` (`P30 = 91%`). |
| **`ALT`, `AST`, `GGT`, `ALP`, Total Bilirubin, Albumin, Total Protein** | `U/L`, `µmol/L`, `g/L` | Standard `LFT` (**strict 48h heavy-lifting washout!**) | `ALT/AST ~9.5%` *(2–3× in lifters; `RCV ±27%`)*; `GGT 8.9%` (`±26%`) | **`T0` · `180d`** *(+`90d` if baseline high)* | Eccentric lifting spikes `AST/ALT` up to 7d and falsely inflates `FIB-4`; skeletal-muscle-absent **`GGT`** isolates true hepatic/alcohol/VAT load. `Albumin` + `ALP` also feed `Vermeulen Free T` & `PhenoAge`. |
| *Calculated:* `eGFR (Cr-Cys & Cys)`, `FIB-4`, `Levine PhenoAge` | `mL/min/1.73m²` / score / yrs | Derived automatically from `SKU-A` | — | Every `SKU-A` baseline | Athlete-safe renal, post-washout hepatic fibrosis, and `HK$0` 9-marker clinical biological age. |

### 2.4 Hematology, Iron & Systemic Inflammation (4 lab codes + `TSAT` & 15-part `CBP` sub-indices)
| Analyte | HK SI Unit | Required Lab Method / QC Note | Verified `CVi` / 95% `RCV` | Cadence | Why It Earns a Seat (HK / Athlete Rationale) |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Complete Blood Picture (`CBP` / `CBC` + 5-Part Diff)** | `g/dL`, `×10⁹/L`, `fL`, `%` | Automated hematology (`EDTA`) | `Hb 2.8%`; `MCV 0.8%` | **`T0` · `180d`** *(+`90d` for endurance/iron blocks)* | Supplies `Hb`, `MCV`, `RDW`, `WBC`, `Lymph %` (`PhenoAge`), `Platelets` (`FIB-4`), and **`Mentzer Index (MCV/RBC < 13)`** to separate HK's `~12.5%` thalassemia trait from iron deficiency. |
| **Ferritin** | `µg/L` (`ng/mL`) | Immunoassay (always interpret alongside `hs-CRP` & `48–72h` biotin washout!) | `12.8%` / **Log: `+43% / -30%`** *(1-sided ↑ `+35%`)* | **`T0` · `90d` · `180d`** | #1 hidden aerobic limiter in HK runners, HYROX athletes, and active women; repleted via **morning alternate-day iron** away from HK tea/coffee. |
| **Serum Iron & `TIBC` *(→ Calculated `TSAT %`)*** | `µmol/L`, `%` | Morning fasting (strong diurnal swing; 48h iron-pill pause!) | `Iron ~25%` | **`T0` · `180d`** *(+`90d` if ferritin abnormal)* | Differentiates true iron depletion (`TSAT < 20%`) from inflammatory ferritin elevation (`hs-CRP` high, WHO `<70 µg/L` cutoff) and flags male overload (`TSAT > 45%`). |
| **High-Sensitivity `CRP` (`hs-CRP`)** | `mg/L` | High-sensitivity immunoturbidimetric (**LoQ `≤ 0.3 mg/L` — reject standard `CRP <5`!**) | `34.2%` / **Log: `+160% / -62%`** *(defer if URI/injured)* | **`T0` · `90d` · `180d`** | Vascular & recovery inflammation sentinel; must defer draw 10–14 days after any viral cold, dental work, or acute race/injury. |

### 2.5 Endocrine & Thyroid Axis (8 measured + 1 calculated)
| Analyte | HK SI Unit | Required Lab Method / QC Note | Verified `CVi` / 95% `RCV` | Cadence | Why It Earns a Seat (HK / Athlete Rationale) |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **`TSH`, `Free T4`, `Free T3`** | `mIU/L`, `pmol/L` | `ECLIA` (**strict `48–72h` biotin washout** — biotin mimics Graves' `↓TSH / ↑FT4`!) | `TSH 17.9%` *(Log `+65%/-39%`)*; `FT4 4.9%` (`±14%`) | **`T0` · `180d`** *(+`90d` if flagged)* | Master metabolic tempo; `Free T3` is an IOC 2023 primary marker of caloric-deficit / RED-S energy suppression in aggressive cut blocks. |
| **Total Testosterone** | `nmol/L` | **`LC-MS/MS` required for females** & preferred for males; **morning fasted draw** | `10.9%` / **Log: `+36% / -27%`** | **`T0` · `180d`** *(+`90d` if endocrine goal)* | Anabolic, sleep, and overtraining barometer. Afternoon draws drop `20–25%` in 30–40yo men (`Brambilla 2009`). |
| **`SHBG`** | `nmol/L` | Immunoassay (`II = 0.19`) | `7.4%` / `±21.5%` | **`T0` · `180d`** *(+`90d` if endocrine goal)* | Essential for **Vermeulen Calculated Free Testosterone** (`Total T + SHBG + Albumin`). **Never order direct analog Free-T kits (`-68%` to `-87%` bias)!** |
| **Estradiol (`E2`)** | `pmol/L` | **High-sensitivity / `LC-MS/MS` strongly preferred for males** (direct immunoassays overestimate male `E2` by `+50–60%`) | Cycle-dependent in females | **`T0` · `180d`** | Bone, tendon, and libido balance in men; cycle-timed (Day 2–4 follicular) in premenopausal women. |
| **Morning Cortisol & `DHEA-S`** | `nmol/L`, `µmol/L` | **Morning circadian window strictly** (zero pre-draw caffeine!) | `Cortisol 16.2%`; `DHEA-S 6.4%` (`±19%`) | **`T0` · `180d`** *(+`90d` for recovery blocks)* | Captures chronic HPA sympathetic/overtraining load (`Cortisol:DHEA-S` ratio) for Central executives & high-volume athletes. |
| *Calculated:* **Vermeulen Calculated Free & Bioavailable Testosterone** | `pmol/L` (`%`) | Exact mass-action Vermeulen equation (`Total T + SHBG + Albumin`) | — | Every endocrine draw | `HK$0` extra lab cost; resolves the high-`SHBG` endurance-athlete trap with far higher accuracy than direct Free-T kits. |

### 2.6 Core Micronutrients & Methylation (5 measured)
| Analyte | HK SI Unit | Required Lab Method / QC Note | Verified `CVi` / 95% `RCV` | Cadence | Why It Earns a Seat (HK / Athlete Rationale) |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **25-OH Vitamin D** | `nmol/L` *(÷2.496 = ng/mL)* | `LC-MS/MS` or CDC-standardized immunoassay | `7.0%` / `±21–25%` | **`T0` · `90d` · `180d`** | Subtropical HK indoor paradox (`mean ~34 nmol/L` in young HK urban cohort); rises `~17.5–25 nmol/L` per `1,000 IU/d` D3 over 8–12 wks (`target 100–150 nmol/L`; avoid blind megadosing). |
| **Vitamin B12 (or Active B12 / Holotranscobalamin)** | `pmol/L` | `ECLIA` | `9.2%` / `±26%` | **`T0` · `180d`** | Energy, neuro-cognition, and methylation; pairs with Folate & Homocysteine. |
| **Serum Folate** | `nmol/L` | `ECLIA` | `16.8%` | **`T0` · `180d`** | Pairs with B12 to interpret elevated Homocysteine. |
| **Homocysteine** | `µmol/L` | **EDTA plasma on ice or chilled/spun `<30 min`!** (`+10%/hr` room-temp RBC export!) | `7.6%` / `±22.0%` *(1-sided ↓ `-17.0%`)* | **`T0` · `90d`*(if >10)* · `180d`** | Functional phenotypic readout of B12/folate/B6 methylation—rendering consumer `MTHFR` SNP kits obsolete (`ACMG` guideline). |
| **Serum Magnesium (baseline)** | `mmol/L` | Colorimetric (functional optimal floor **`≥ 0.85 mmol/L`**, `MaGNet 2022`) | `3.2%` / `±10.2%` | **`T0` · `180d`** | Catches hypomagnesemia below `0.85 mmol/L` (standard HK lab floor `0.70` misses chronic depletion); check `RBC Magnesium` availability in RFQ. |

---

## 3. `SKU-B`: T+90d High-Velocity Delta Panel (The Repeat-Purchase Engine)

Only analytes that **genuinely shift in 60–90 days** under diet, training, recovery, or targeted supplementation—designed so a quarterly verification draw is fast, lean, and ~45–55% cheaper than `SKU-A`:

- **Core Delta Set (11 measured analytes → 14 reported core metrics, every member at `T+90d`):**
  1. `ApoB` + Standard Lipid Profile (`TC`, `HDL-C`, `Direct LDL-C`, `TG` → calculated `Non-HDL-C`, `TG:HDL`) *(5 measured / 7 reported)*
  2. `Fasting Glucose` + `Fasting Insulin` (`→ calculated HOMA-IR`) + `HbA1c` *(3 measured / 4 reported)*
  3. `hs-CRP` *(1 measured)*
  4. `Ferritin` *(1 measured)*
  5. `25-OH Vitamin D` *(1 measured)*
- **Conditional 90-Day Reflex / Goal Add-Ons (pick 1–2 per member's N=1 Experiment Card):**
  - *Endocrine/Recomp Goal (`SKU-B1`):* `Total Testosterone + SHBG + Albumin (→ Vermeulen Calc Free T) + Morning Cortisol + DHEA-S`
  - *Hepatic/Metabolic Goal (`SKU-B2`):* `ALT + AST + GGT + Uric Acid`
  - *Methylation Goal (`SKU-B3`):* `Homocysteine` (chilled `<30m`; only if `T0 > 10 µmol/L`)
  - *Endurance/Iron Goal (`SKU-B4`):* `CBP+Diff + Serum Iron + TIBC (→ TSAT %)`

---

## 4. Targeted Add-On Modules (`SKU-M1` to `M5`)

| Module | Contents | Fulfillment Mechanism in HK / SZ | Re-Test Cadence |
| :--- | :--- | :--- | :--- |
| **`M1 · Endurance & Overtraining`** | `Creatine Kinase (CK)`, `Reticulocyte Count`, `Serum Zinc`, `RBC Magnesium` *(if available)* | Same HK venous draw | `90d` / Pre-race block |
| **`M2 · Female Cycle-Timed Endocrine`** | `LH`, `FSH`, `Estradiol`, `Prolactin` (Day 2–4 follicular) + optional `Progesterone` (Day 21 luteal) / `AMH` (`1×`) | Same HK venous draw (cycle-date scheduled) | `180d` / As needed |
| **`M3 · RBC Omega-3 Index`** | `EPA + DHA %` of RBC membranes (`Omega-3 Index`), `Omega-6:3` ratio | **Validated Dried Blood Spot (`OmegaQuant` / `Omegametrix`)** collected during morning draw — keeps HK core lab TAT at `24–48h` (DBS returns in `10–20d`) | `T0` + `T+120d` *(matches RBC lifespan!)* |
| **`M4 · Hardware Endpoints (HK)`** | **Whole-Body Axial `DEXA`** (`VAT` in grams, `ALMI`, regional asymmetry, `BMD`) + **Breath-by-Breath `VO₂ Max`** (`L/min` + `mL/kg/min`, `VT1`/`VT2`, `FatMax`, optional capillary lactate) | **Same scanner / same cart every cycle** (`HKU Active Health`, `HKIDC Hologic Horizon`, `Joint Dynamics`, or `OT&P`). | `DEXA`: `180d` (`90d` only for intensive 90d recomp blocks); `VO₂`: `180d` (`90d` for endurance macrocycles); `BMD`: `12–24 mo` |
| **`M5 · Node 02 Heavy Imaging (SZ)`** | Optional `3.0T` multi-region/whole-body MRI, `Coronary CTA / CAC`, or sedated GI Endoscopy | Turnkey 14-min West Kowloon HSR routing (`SZ New Frontier UFH`, `HKU-SZH IMC`, `Distinct`) with explicit dual-jurisdiction PDPO/PIPL consent | Once every `2–5 yrs` / age-indicated |

---

## 5. Explicitly Excluded "Noise" List (Why We Cut These — And Teach Why in Session 01)

Do **not** let HK pathology labs auto-bundle these into our wholesale SKU:
- **Asymptomatic Broad Tumor-Marker Panels (`CEA`, `AFP`, `CA 19-9`, `CA-125`, `CA 15-3`, `NSE`):** `0.1%–0.9%` `PPV` in low-risk 30–50-year-olds (`110:1` to `1,000:1` false positives per true case), triggering invasive biopsy/CT cascades. *(Note: `PSA` or `HBsAg`-guided surveillance belongs inside licensed physician evaluation for risk/age-appropriate adults.)*
- **Direct Analog Free-Testosterone Immunoassays:** Carry `-68%` to `-87%` negative bias vs. CDC equilibrium dialysis `LC-MS/MS` and `55%` EFLM `CVi` — replaced 100% by **Vermeulen Calculated Free T** (`Total T + SHBG + Albumin`).
- **Commercial Food-IgG / IgG4 "Intolerance" Panels:** `IgG4` reflects `Treg/IL-10` oral tolerance and normal dietary exposure (`EAACI`/`AAAAI`/`CSACI`), not intolerance.
- **Unvalidated Single-Draw Salivary Hormone Panels:** Poor correlation with venous serum/`LC-MS/MS`; high oral blood contamination noise.
- **Routine `ESR`:** Redundant and sluggish compared to `hs-CRP` (`LoQ ≤ 0.3 mg/L`).
- **Consumer Lifestyle DNA Kits (`CircleDNA`, `MTHFR` single-SNP reports) & 1st/2nd-Gen Epigenetic Clocks (`Horvath/Hannum/GrimAge`):** `±2–4+ yr` (up to `9 yr`) technical split-sample noise on standard CpG clocks; phenotypic `SKU-A` + `HK$0` **`Levine PhenoAge`** + `DEXA` + `VO₂ max` gives >10× higher actionability per HKD.

---

## 6. Hong Kong Pre-Analytical Standardization SOP (Mandatory for Cohort 10)

Without standardized pre-analytical prep, `T0 → T+90d` deltas measure yesterday's workout and dinner—not biology. Every Cohort 10 member receives this 48–72 hour checklist via WhatsApp/Signal before every draw and scan:

1. **48–72 Hours Before Blood Draw:**
   - **Zero heavy eccentric lifting, HIIT, or long races (>60 min) for 48h:** Prevents 2–5× false spikes in `AST`, `ALT` (which falsely inflate `FIB-4`), `CK`, and `hs-CRP`. Light walking or mobility only.
   - **Pause Biotin (`>1 mg/day`, up to `72h` if taking `5–10 mg` hair/skin/B-complex doses):** Eliminates streptavidin-biotin interference (`39%` of assays affected — false-low `TSH`/`Ferritin`, false-high `FT4`/`FT3`/`Total T`/`25-OH Vit D`).
   - **Pause oral iron supplements (`48h`):** Prevents transient serum iron / `TSAT` spikes.
2. **24 Hours Before Blood Draw:**
   - Zero alcohol; avoid unusually high-fat or late-night heavy meals (protects `TG` and `GGT`).
   - Defer draw **10–14 days** if experiencing any cold, fever, dental procedure, or acute injury (protects `hs-CRP`, `Ferritin`, and `Levine PhenoAge`).
3. **Morning of Blood Draw (`07:45–09:45 AM` Standardized HK Circadian Window):**
   - *HK Operational Reality:* Standalone HK lab branches (`PathLab` Melbourne Plaza Central, `PHC`) open at **`09:00 AM`**, whereas Central partner clinics (`OT&P`) and mobile RNs (`Evercare`) operate from **`07:45–08:00 AM`**. Lock each member to the **same collection route & `±30 min` morning clock time** across all cycles (`09:00–09:45 AM` sharp walk-in OR `07:45–08:45 AM` clinic/RN draw).
   - **10–12 hour overnight fast** (plain water only — drink `300–500 mL` water upon waking; **zero black coffee/caffeine** prior to cortisol/insulin draw).
   - **Sit calmly for 10 minutes** before venipuncture (prevents `5–8%` postural hemoconcentration).
   - **Lab Handling Rule:** Confirm EDTA plasma is chilled on ice or centrifuged/separated within **`<30 minutes`** for `Homocysteine` (`+10%/hr` ambient RBC export) and **sodium fluoride-oxalate (grey-top)** tube is used for `Fasting Glucose`.
4. **Morning of Axial `DEXA` Scan (Nana Best-Practice Protocol):**
   - **Locked Hardware Asset ID:** Exact **same scanner brand/model & software version** across all cycles (`Hologic` reads `4–10%` lower lean mass and `14–20%` lower spine `BMD` than `GE Lunar`).
   - **Morning fasted** after complete bladder voiding, zero morning exercise, consistent 24h carb/sodium hydration, and **locked creatine status** (either consistently on `3–5 g/d` for `≥4 wks` across *both* scans or consistently off — starting creatine mid-block adds `+1.0–2.0 kg` intracellular water to DXA lean soft tissue).
