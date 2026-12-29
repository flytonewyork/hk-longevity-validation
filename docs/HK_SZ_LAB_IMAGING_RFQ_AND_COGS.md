# Baseline (`基準`) — HK & Shenzhen Pathology, Functional Hardware & Imaging Pricing, Logistics & Wholesale RFQ Pack

**Last Verified:** `2026-12-29 HKT`  
**Panel BOM Reference:** [`docs/PANEL_SPEC_AND_KINETICS_V09.md`](./PANEL_SPEC_AND_KINETICS_V09.md) (`SKU-A` Full Baseline Core + `SKU-B` 90-Day High-Velocity Delta + `SKU-M1–M5`)  
**Partner Directory:** [`docs/PARTNER_NETWORK_HK_SZ.md`](./PARTNER_NETWORK_HK_SZ.md) & [`partners/hk_sz_endpoints.json`](../partners/hk_sz_endpoints.json)

---

## 1. Sequencing Principle: Lock `v0.9` BOM -> Gather Real Quotes -> Do NOT Sign Volume Minimums Yet

1. **Why inquire *now* (before Cohort 10 pays):** Asking HK/SZ labs *"what are your wholesale prices?"* without an itemized analyte list gets you generic retail checkup brochures. Sending the **`v0.9` BOM** lets you lock down:
   - True onshore **per-draw COGS** (`SKU-A` vs. `SKU-B`),
   - Which specialty assays (`molar Lp(a) nmol/L`, `Cystatin C`, `LC-MS/MS Total T / Vit D`, `Homocysteine`) are run **in-house daily (24–48h)** vs. sent out (7–14d + high markup),
   - Exact **doctor-requisition & Cap. 303 DEXA referral mechanics** so Cohort 10 experiences zero GP gatekeeper friction.
2. **Why NOT sign volume commitments yet:** For **Cohort 10 (`N = 10`)**, request **Phase-1 Pilot / B2B Cash-Account Pricing (zero monthly minimum)** alongside a **Phase-2 Tiered Rate Card (`50+` and `200+` draws/year)**. Lock `v1.0` wholesale contracts only *after* Cohort 10 confirms which markers they re-buy at `T+90d / T+180d`.

---

## 2. Verified Market Benchmarks vs. Wholesale RFQ Targets (HK & SZ)

> **Integrity Standard:** Public figures below were verified from published 2026–2027 provider schedules (`HKU Active Health`, `OT&P`, `FPAHK`, `Gleneagles/Matilda`, `SZ New Frontier UFH`, `Distinct HealthCare`, `HKU-SZH IMC`). Unverified wholesale rates are explicitly labeled **`RFQ to confirm`**.

### 2.1 Hong Kong Onshore Core (`Node 01` — 100% HK PDPO Custody)

| Modality | Verified Public Retail Benchmark (HKD) | Source & Notes | Phase-1 Pilot Target (`N=10`) | Phase-2 Wholesale Target (`100+/yr`) |
| :--- | :--- | :--- | :--- | :--- |
| **Venous Pathology — `SKU-A` (41 orderable lab codes / ~55+ reported metrics)** | Retail clinic checkups w/ basic 20–30 markers: `HK$2,000–5,850` (often *missing* `ApoB`, molar `Lp(a)`, `Cystatin C`, `Fasting Insulin`, `SHBG`) | Marketplace / private clinic benchmarks (`PathLab`, `PHC`, `Diagnostix` B2B clinic rate cards are private — *RFQ required*) | `RFQ to confirm` *(working budget: `HK$1,400–2,200`)* | `RFQ to confirm` *(target custom SKU: `HK$850–1,350`)* |
| **Venous Pathology — `SKU-B` (11 measured core analytes / 14 reported metrics)** | Ad-hoc clinic pricing often penalizes à-la-carte ordering | Must negotiate custom `SKU-B` bundle code (`ApoB + TC/HDL/Direct LDL/TG + Glucose/Insulin/HbA1c + hs-CRP + Ferritin + 25-OH Vit D`) | `RFQ to confirm` *(working budget: `HK$750–1,200`)* | `RFQ to confirm` *(target custom SKU: `HK$450–700`)* |
| **Clinician Requisition & Critical-Value Sign-Off** | Private GP consult: `HK$500–1,200` per visit | Standalone HK labs (`PathLab`, `PHC`) require HK registered doctor requisition | Affiliated HK GP standing order: `RFQ to confirm` *(target `HK$150–300`/member draw)* | Retained Medical Director / partner clinic SLA: `HK$100–200`/draw |
| **Mobile Phlebotomy (Home / Office RN Draw)** | Published SWD voucher RN home rate at **Evercare**: **`HK$959/hr`** (`+20%` outside `08:00–18:00`); Central walk-in at `PathLab` (`09:00 AM`) / `Diagnostix` is `~$0` extra | Verified on `elderlyinfo.swd.gov.hk` (`Evercare Health Ltd`); must negotiate per-draw / batched morning Central phlebotomy SLA rather than 1-hr retail nursing block | Walk-in included; Home RN add-on `RFQ to confirm` *(target `HK$450–800`/visit)* | Batch morning RN route in Central/Mid-Levels (`HK$250–450`/draw) |
| **Axial `DEXA` (Body Composition + `VAT` + `BMD`)** | **`HK$650` single / `HK$1,150` Pre & Post pair (`HK$575`/scan)** at **HKU Active Health**; `HK$600` BMD at FPAHK (`+HK$350` w/o referral); **HKIDC Central** runs **`Hologic Horizon® DXA`** (`HK$1,200–2,500` Central range) | Verified on `onlinepytsysprd.feo.hku.hk`, `famplan.org.hk` & `hk-imaging.com/en/` (`Hologic Horizon` confirmed in Central Building!) | **`HK$575–650`/scan** (HKU Active Health) or `RFQ` Central (`HKIDC` Hologic Horizon) | Block-booked `HK$500–850`/scan |
| **Breath-by-Breath `VO₂ Max` (`VT1/VT2` + optional Lactate)** | **`HK$2,200`** standalone at **OT&P** *(benchmark only — excluded)*; **`HKU Active Health`** & **`Joint Dynamics`** (`RFQ to confirm`) | `HKU Active Health` & `Joint Dynamics` (Quarry Bay) offer lab metabolic cart (`COSMED`/`Cortex`) + capillary lactate | `RFQ to confirm` *(target `HK$1,200–1,800`)* | Block-booked cohort mornings: `HK$900–1,400` |
| **Resting Metabolic Rate (`RMR` / Indirect Calorimetry)** | Runs on same `COSMED`/`Cortex` metabolic cart (`~HK$800–1,500` retail add-on) | Bundled into morning fasted `HKU Active Health` or `Joint Dynamics` lab visit | `RFQ to confirm` *(target `HK$450–800` add-on)* | Bundled cohort block (`HK$350–600`) |
| **Neuromuscular & Gait Physiology (`Grip`, `Vald ForceDecks` / Isokinetic, `Optigait`)** | Part of `HKU Active Health` HP testing & `Joint Dynamics` Exercise Physiology (`Jamar` grip, lower-limb force symmetry, gait) | Longevity mortality predictor (PURE study grip strength) + unilateral limb asymmetry pairing with `DEXA` | `RFQ to confirm` *(target bundled or `HK$300–600`)* | Bundled into `T0` / `T+180d` functional lab visit |
| **Resting `12-Lead ECG` & `Spirometry` (`FEV1/FVC`)** | `PathLab` (all 5 branches offer ECG), `QHMS`, & `UMP/ProCare` (`~HK$250–600` retail) | Bundled directly into morning `SKU-A` venous blood draw visit (zero extra commute) | `RFQ to confirm` *(target `HK$150–350`)* | Bundled `HK$100–250` |
| **14-Day `CGM` Behavioral Audit (`FreeStyle Libre 2 / 3`)** | Retail HK pharmacy sensor: `~HK$500–650` / 14-day sensor | **Abbott Diabetes Care HK (`adc-cs.hk@abbott.com`)**; `LibreView` Practice Account structured CSV/API ingest | `RFQ to confirm` *(target `HK$380–480`/sensor)* | Bulk 50–100+ sensor rate (`HK$320–420`) |
| **Home Sleep Apnea & Nocturnal Oximetry (`HSAT` / Portable PSG)** | HK private home sleep test: `~HK$2,500–4,500` (vs. `HK$12k–20k` hospital PSG) | **Celki VitalAire (`Air Liquide`)** — Central (`Melbourne Plaza`, same building as `PathLab`), CWB, MK, Sha Tin | `RFQ to confirm` *(optional add-on `M4-Sleep`)* | Corporate referral tariff (`20–35%` off retail) |
| **Retinal Microvascular Imaging (`Wide-Field Fundus` + `Posterior OCT/OCT-A`)** | **PolyU Optometry Clinic**: `HK$680` primary consult + OCT/fundus imaging add-on | Direct non-invasive microvascular & optic nerve aging baseline; university clinic (`0%` brand clash) | `RFQ to confirm` *(target `HK$800–1,200`)* | Cohort day-block rate |
| **Validated Home `BLE BP` (`OMRON`) & Clinical Grip Kit + Wearables** | `OMRON` Bluetooth arm cuff: `~HK$700–1,200` retail (`Clinicon Medical Ltd.` HK authorized distributor) | Bulk wholesale `OMRON` BLE cuffs (7-day AM/PM BP log synced via `OMRON Connect`/`HealthKit`) + unified wearable API (`Apple Health`/`Garmin`/`Oura`/`Whoop`) | `RFQ to confirm` *(target `HK$550–850`/unit)* | Bulk `50+` unit distributor pricing |
| **RBC `Omega-3 Index` (`Module M3` DBS Kit)** | Retail DBS kits (`OmegaQuant` / `NFO Omegametrix`): `~HK$500–850` | Fulfilled via antioxidant-stabilized DBS card (`r = 0.98` vs venous RBC, 6-wk ambient stability) collected at morning draw (`10–20d` TAT) | `RFQ` practitioner rate (`Lab Link Asia` `info@lablink.asia`): target `HK$350–500` | Bulk 50-pack kit rate (`~HK$250–380`) |

### 2.2 Shenzhen Cross-Border Heavy-Hardware Unlock (`Node 02` — Optional High-Ticket Arbitrage)

| Modality | HK Private Hospital Benchmark | Shenzhen Verified Benchmark (`2026–2027`) | Key Logistics Advantage & Arbitrage Spread |
| :--- | :--- | :--- | :--- |
| **Whole-Body / Multi-Region `3.0T MRI`** | `HK$14,400` (Gleneagles), `HK$14,500` (Canossa), `HK$16,715` (Matilda add-on); bundles up to `HK$33,800` | **`US$599–1,299`** (`~HK$4,700–10,100`) at SZ partner `3.0T` hospitals; **`US$900–1,700+`** (`~HK$7,000–13,200`) at **HKU-SZH IMC**; **`US$1,400–2,400+`** at **SZ New Frontier UFH** | **Saves `HK$6,000–18,000+`** in one Saturday (14 min West Kowloon HSR -> Futian). Confirm English radiology report & DICOM download in RFQ. |
| **Coronary CTA / Calcium Score (`CAC`)** | `HK$8,000–18,000+` | **`~US$300–499`** (`~HK$2,340–3,900`) in SZ Grade-3A / partner centres | High-value arbitrage for high-`ApoB` / `Lp(a) > 125 nmol/L` members over 40 seeking non-invasive plaque baseline (physician-indicated). |
| **Sedated Gastroscopy + Colonoscopy** | `HK$3,700–4,000` day-centre colonoscopy *alone* (`HK$15,000–25,000+` hospital dual-scope) | From **`US$500`** (`~HK$3,900`) combined sedated dual-scope in SZ (`SZ New Frontier UFH` / `Distinct` / partner hospitals) | **SZ New Frontier UFH** (next to Futian Port) offers bilingual English reports in 3–5d at zero translation fee + connects to **HK eHealth (`醫健通`)** + accepts overseas Visa/Mastercard. |
| **SZ Comprehensive Blood/Checkup Packages** | — | **Distinct HealthCare (`卓正`)**: `¥2,125–4,938` (`~HK$2,310–5,370`); **SZ New Frontier UFH**: `¥2,500` Basic / `¥4,950–4,980` Elite / `¥10,800–11,800` VIP | Useful benchmark; **NOTE:** Core Cohort 10 bloods stay **100% onshore HK** so longitudinal analyzer calibration and PDPO custody never fracture. |

---

## 3. Four Critical HK–SZ Operational & Legal Hurdles to Resolve in the RFQ

Every vendor inquiry must explicitly probe these four structural bottlenecks:

### 3.1 The HK Pathology Requisition Gate & Real Central Opening Hours (`09:00 AM` vs `07:45 AM`)
- **Verified Requisition Rule:** `KingMed HK`, `PathLab`, and `PHC` explicitly require lab request forms to be signed by a **referring HK registered clinician or medical institution**, which receives critical-value alerts.
- **Verified Central Opening Hours Discovery:** Standalone lab collection rooms (`PathLab` Central `1802 Melbourne Plaza`, `KingMed` Central `48–52 Des Voeux Rd Central`) typically open around **`09:00 AM`**, whereas multi-clinic corporate networks (`QHMS`, `UMP`) and `Evercare` mobile RNs (`08:00 AM`, or `07:45 AM` by arrangement) start earlier.
- **Two Clean Routes for Cohort 10:**
  1. **Route 1 — Affiliated HK GP Standing Order + Headless Reference Lab (`KingMed HK` / `PathLab`) + `08:00 AM` RN Draw (`Evercare`):** Retain a progressive HK registered GP (`HK$150–300`/draw sign-off); walk-in members book morning slots across 5–70+ HK collection sites, while executive `Assay 04` members get an `07:45–08:45 AM` RN draw couriered to the Central reference lab by `09:00 AM`.
  2. **Route 2 — Enterprise Corporate Network (`QHMS Central Lab` / `UMP ProCare`):** Bundle network GP requisition + morning multi-district phlebotomy + `HL7/FHIR` LIS API execution under one corporate B2B contract.

### 3.2 Hong Kong Radiation Ordinance (`Cap. 303`) & Axial `DEXA` Scanner Lock
- **Verified Reality:** DXA uses low-dose ionizing X-rays (`~1–5 µSv`) regulated under **Cap. 303 & Cap. 303B** (`Radiation Board of Hong Kong`). Private diagnostic centres (`HKIDC`, `ProCare`, `FPAHK`, `Matilda`) require a **HK registered doctor's referral letter (issued within 6 months)**.
- **Verified Hardware Landscape:** `HKIDC` (`Suite 515–519 Central Building`) is confirmed to run a **`Hologic Horizon® DXA System`** (`Bone Density & Body Composition`). Because `Hologic` reads lean soft tissue `4–10%` lower and spine `BMD` `14–20%` lower than `GE Lunar`, every member must stay locked onto **one designated facility & scanner model** across `T0 → T+180d`.

### 3.3 Unified Multi-Modal Data Ingestion Architecture ("Headless Endpoint-as-an-API" Contract)

Every single supplier—blood pathology, `DEXA`, `VO₂ max`, `RMR`, force-plates/grip, `ECG`/`Spirometry`, `CGM`, home sleep (`HSAT`), retinal `OCT`, Bluetooth BP, wearables, and SZ `3.0T MRI`—must feed into **one normalized Baseline longitudinal telemetry schema** keyed on **`baseline_member_id` + `DOB` + `sex` + `timestamp_utc` + `device_or_analyzer_id`**, with zero manual re-typing:

| Telemetry Stream | Physical Modality / Measurements | Primary Programmatic Ingestion Interface (Required in RFQ) | Fallback Structured Format | Mandatory Metadata Fields |
| :--- | :--- | :--- | :--- | :--- |
| **1. Venous Pathology** | `SKU-A` (41 codes), `SKU-B` (11 codes), `M1`/`M2` | **HL7 v2.5.1 `ORM^O01` / `ORU^R01`**, **FHIR R4 `DiagnosticReport`/`Observation`** (`eHealth+` / `CDCC` standard), or automated **SFTP/HTTPS JSON-CSV** | Portal batch CSV + signed PDF | `LOINC`/LIS code, SI value, **`analyzer_instrument_id`**, assay method, **`HIL` QC flags** |
| **2. Resting Cardiopulmonary** | Resting `12-Lead ECG` (`PR/QRS/QTc/HR`) & `Spirometry` (`FEV1`, `FVC`, `FEV1/FVC`) | **HL7 / `SCP-ECG` / XML** or structured JSON alongside signed waveform PDF | Clean vector PDF + discrete CSV | Resting HR, `QTc`, `FEV1 (L)`, `FVC (L)`, % predicted (East Asian GLI ref) |
| **3. Axial `DEXA`** | Whole-body fat/lean, **`VAT (g)`**, **`ALMI`**, L/R limb lean symmetry, Axial Spine/Hip `BMD` | **`Hologic APEX` / `GE enCORE` CSV/XML export** or **`DICOM SR` (Structured Report)** | Multi-page quantitative PDF | **`scanner_brand_model_serial`**, software version, fasting/voiding QC pass |
| **4. Metabolic Cart (`VO₂` / `RMR` / Lactate)** | Breath-by-breath **`VO₂ Max`** (`L/min` & `mL/kg/min`), **`VT1`/`VT2`/`FatMax`**, **Capillary Lactate**, **`RMR` (`kcal/d`, `RQ`)** | **Raw `.csv` / `.xlsx` cart export** (`COSMED Omnia` / `Cortex MetaSoft`) + stage lactate `.csv` | Standardized lab summary PDF | Cart model, calibration date, modality (`bike` vs `treadmill`), `VT1`/`VT2` W & bpm |
| **5. Neuromuscular & Gait** | **Grip Strength (`Jamar`, kg L/R)**, **Lower-Limb Isometric / Force-Plate (`Vald ForceDecks` IMTP, CMJ, L/R asymmetry)**, **`Optigait`** | **Vald Hub API / `.csv` export** + standardized clinician `.csv`/JSON intake form | Structured session PDF | Device ID, dominant hand, L/R asymmetry %, trial peak (kg / N) |
| **6. 14-Day `CGM`** | Interstitial glucose (`1-min / 5-min` series), `TIR 3.9–7.8 mmol/L`, `MAGE`, `CV%` | **`LibreView` Practice Account** (automated CSV/API push via Practice ID) + **`LibreLinkUp` / HealthKit / Terra webhook** | `LibreView` raw 14-day `.csv` | Sensor serial, `mmol/L` timestamps, wear completeness (`≥85%`) |
| **7. Home Sleep (`HSAT` / PSG)** | `AHI`, `RDI`, `ODI`, `SpO₂` nadir & `<90%` time, sleep staging, snoring/position | **Structured XML / CSV / `EDF+` raw sleep metrics** + specialist-scored PDF via clinician portal | Clean digital PDF + summary CSV | Device type (Type II/III/PAT), valid recording hours, supine vs non-supine `AHI` |
| **8. Retinal Microvascular (`OCT` / Fundus)** | Wide-field non-mydriatic fundus, **`OCT` RNFL thickness (`µm`)**, macular thickness, `OCT-A` vessel density | **`DICOM` ophthalmic export** + structured CSV/XML RNFL/vessel table + high-res PNG | Digital optometry report PDF | Eye (`OD`/`OS`), instrument model (`Zeiss`/`Topcon`/`Heidelberg`), signal strength |
| **9. Home `BLE BP` & Continuous Wearables** | 7-day AM/PM **validated oscillometric BP (`OMRON` BLE)** + continuous `HRV (RMSSD)`, `RHR`, sleep, training load | **Unified Wearable API (`Apple HealthKit` / `Terra` / `Vital` / `Rook` OAuth REST webhooks)** + **`OMRON Connect` -> HealthKit/API** | Automated JSON daily webhook | Device model, cuff size, seated 5-min rest flag, `RMSSD (ms)`, `RHR (bpm)` |
| **10. Lipidomics `DBS` (`M3`) & SZ Heavy Imaging (`M5`)** | RBC `Omega-3 Index` (`EPA+DHA %`), `3.0T MRI`, `CAC` (`Agatston`), `CCTA`, Dual GI Endoscopy | **OmegaQuant Portal API / batch CSV**; **SZ `DICOM 3.0` + HKSAR `eHealth (醫健通)` electronic deposit** | Encrypted digital archive + bilingual PDF | Kit barcode ID; MRI field strength (`3.0T`), `Agatston` score, senior radiologist sign-off |

#### Six Mandatory Analytical & Pre-Analytical Lab QC Gates (Pathology)
1. **Molar `Lp(a)` (`nmol/L`):** Must be **WHO/IFCC `SRM-2B` traceable, multi-calibrator isoform-insensitive (`nmol/L`)** — reject mass-only `mg/dL` assays.
2. **Athlete Renal Pair:** **IDMS-traceable enzymatic `Creatinine`** + in-house **IFCC `ERM-DA471` `Cystatin C` (`mg/L`)**.
3. **Southern Chinese `HbA1c` & `hs-CRP`:** **`NGSP`/`IFCC` `HPLC` or capillary electrophoresis `HbA1c`** + true **`hs-CRP` (`LoQ ≤ 0.3 mg/L`**, never standard `CRP <5.0`).
4. **Endocrine Methods & Zero Direct Free-T:** `LC-MS/MS` preferred for low-range steroids (`Total T`, male `E2`) & `25-OH Vit D`; **Vermeulen Calculated Free T** only (omit direct analog Free-T kits).
5. **`Homocysteine` `<30-Minute` Cold Spin & Fluoride-Oxalate Glucose:** Chill/centrifuge EDTA plasma within **`<30 minutes`** and draw fasting glucose in **sodium fluoride-oxalate (grey-top)** tubes.
6. **Zero Asymptomatic Tumor Markers / `ESR`:** Never auto-bundle `CEA`, `AFP`, `CA 19-9`, `CA-125`, or routine `ESR`.

### 3.4 Shenzhen Node 02 Cross-Border Logistics & PDPO/PIPL Custody
- Keep **100% of Cohort 10 core bloods onshore in HK** (single analyzer, clean HK PDPO custody, zero border friction for expats).
- For optional **Node 02 Heavy Imaging (`3.0T MRI`, `CAC/CCTA`, `Dual GI Endoscopy`)**, route via **SZ New Frontier UFH (`szu_sales@ufh.com.cn`)** and **HKU–Shenzhen Hospital IMC (`imc@hku-szh.org`)** under separate, explicit PDPO + PRC PIPL dual-jurisdiction consent, prioritizing **`DICOM 3.0` + HKSAR `eHealth (醫健通)` Cross-Boundary Health Record** digital interoperability.

### 3.5 Vendor Selection Doctrine: Headless Infrastructure + Brand Alignment vs. The Brand-Clash Blacklist

To protect `Baseline (基準)`'s Dieter Rams / sports-metrology brand authority, member custody, and wholesale margin, every prospective supplier must pass a **3-Gate Vendor Filter**:
1. **Gate A — Zero Brand or Business-Model Clash:** Pure B2B background reference laboratories, multi-district TPA diagnostic infrastructures, university exercise-physiology / optometry clinics, or complementary sports-physio / medical-device / tertiary hospital operators that **do not sell competing consumer longevity memberships, proprietary supplement stacks, IV vitamin drips, or lifestyle DNA kits**.
2. **Gate B — Large Multi-District Collection Network (or White-Label Mobile RN):** Self-operated or integrated blood-draw footprint covering **Central CBD, Admiralty, Quarry Bay / Taikoo Place, Causeway Bay, TST, Mong Kok, and NT hubs**, paired with white-label `07:45–09:15 AM` RN collection (`Evercare`).
3. **Gate C — True API / Structured Telemetry Readiness & Architectural Hygiene:** Modern ISO 15189 (`HOKLAS`) automation + structured `HL7`/`FHIR`/`.csv`/`DICOM` feeds, avoiding cramped legacy "body-check mall" waiting rooms.

| Excluded / Held-Back Entity | Category | Reason for Exclusion or Hold (`Do Not Send Wave-1 RFQ`) |
| :--- | :--- | :--- |
| ❌ **`Humansa` (`仁山優社`)** | Direct Competitor | Markets competing `"H+ Longevity"` memberships, `"Longevity Scores"`, tumor-marker checkups, and luxury beauty tie-ins. Zero B2B data sharing. |
| ❌ **`OT&P WellWorX Longevity`** (`wellness@otandp.com`) | Competing Clinic Arm | Sells competing Central consumer `"Longevity Services"` packages (`HK$6,120–19,800`). Retain strictly as a **public retail price benchmark** (§2.1); removed from Wave-1 RFQ outreach to prevent BOM leakage. |
| ❌ **`LifeClinic / LifeHub`, `IMI`, `Restore`, `Vitality`** | Boutique IV / Functional Clinics | "Intervention-as-Rent-Payer" P&L (`HK$2,980` IV drips, peptides, food-IgG4, in-house supplement dispensaries) — philosophically opposite to `Baseline`. |
| ❌ **`Prenetics / CircleDNA / IM8`** | Consumer Genomics / D2C Supplements | Sells low-penetrance consumer lifestyle DNA (`HK$2,499`) and daily supplement sachets explicitly critiqued in Session 01. |
| ❌ **Retail Checkup Supermarkets (`ESDlife`, `HKHC`, `Medtimes`, `re:HEALTH`, mass `Meinian`)** | Mass Voucher Aggregators | Fear-driven 100-item cancer-marker packages (`99.4%` FWER noise), down-market retail aesthetic, and consumer retargeting conflict. |
| ⏸️ **`PHC Medical Diagnostic Centre`** (`phclab.com.hk`) | *Held Back (Tier-2 Backup)* | Only 3 walk-in branches (**no Central walk-in branch** for `<30m` `Homocysteine` spin) and legacy fax / unencrypted HTTP E-report workflow; superseded by `KingMed HK` & `PathLab`. |
| ⏸️ **`Diagnostix Medical Centre`** (`diagnostix.com.hk`) | *Held Back (Superseded)* | Cramped legacy checkup waiting rooms (`1.4★` Melbourne Plaza public rating clashes with `Baseline` brand aesthetic) and static non-API portal; superseded by `KingMed HK` & `QHMS`. |

---

## 4. Complete Wave-1 Vendor Outreach Shortlist (15 API-Ready, Full-Physiology & Brand-Aligned Suppliers)

| # | Track & Physiology Scope | Vendor & Accreditation | Network Footprint & Hours | Verified Official Email & Phone | API / Data Ingestion & Wholesale RFQ Focus |
| :-: | :--- | :--- | :--- | :--- | :--- |
| **01** | **HK Headless API Lab #1**<br>*(Venous `SKU-A`/`SKU-B`)* | **KingMed Diagnostics (Hong Kong) (`金域檢驗香港`)**<br>*`HOKLAS 822S` · ISO 15189 · Pure-Play B2B Reference Giant* | **5 Direct Collection Centres** (`Central 48–52 Des Voeux Rd Central`, `CWB`, `TST`, `MK`, `Tsuen Wan`) + **70+ CDCC partner clinics (all 18 HK districts)**; HK Science Park Lab | **`sales@kingmed.com.hk`** · CC **`ma@kingmed.com.hk`**<br>Tel: `2919 7222` / `2786 2659` (Central) | **0% brand clash.** Live HKSAR `eHealth+`/`CDCC` **HL7 v2 / LIS API / CSV**, `3,000+` assays incl. in-house `LC-MS/MS`, true B2B wholesale pricing. |
| **02** | **HK Headless API Lab #2**<br>*(Venous + `12-Lead ECG`)* | **PathLab Medical Laboratories (`栢立醫學化驗所`)**<br>*`HOKLAS 805S` · ISO 15189:2022 · Doctor-Only Reference Lab* | **5 Self-Operated Labs** (`Central 1802 Melbourne Plaza` `09:00 AM`, `CWB`, `TST`, `MK`, `Fortress Hill HQ`) + `2×/day` courier | **`newac@pathlabhk.com`** · CC **`info@pathlabhk.com`**<br>Tel: `3983 1800` / **`3651 1200`** (Central) | **0% brand clash.** `LabdataMD` + clinic EMR **HL7 / CSV** feed, `SKU-A`/`SKU-B` rate card + **digital `12-Lead ECG` XML/PDF** at all 5 branches. |
| **03** | **HK Large-Network API Lab #3**<br>*(Venous + `ECG` + `Spirometry`)* | **Quality HealthCare Central Lab (`卓健醫療中央化驗室`)**<br>*`HOKLAS 819S` · `eHealth+` Silver API Accredited (Bupa)* | **100+ HK Clinics & Diagnostic Centres** incl. **Central (`10 Pottinger St`)**, **Admiralty**, **Taikoo Place (Quarry Bay)**, CWB, TST, MK | **`info@qhms.com`** *(Corporate Desk)*<br>Corp Hotline: **`2975 3282`** / Central: `2522 0108` | Massive 18-district reach + `eHealth+` **HL7 v2 / FHIR / DICOM** enterprise LIS API + **12-Lead ECG & Spirometry (`FEV1/FVC`)** + optional GP requisition. |
| **04** | **HK CBD Integrated Spine #4**<br>*(Venous + `DEXA` + `ECG`/`Spirometry`)* | **UMP Healthcare / ProCare Integrated Centres (`聯合醫務 / 普康`)** | Grade-A CBD centres in **Central (`One Chinachem` — same bldg as `°CRYO`)**, **CWB (`Lee Garden Two`)**, **Admiralty**, **TST**, **Jordan** | **`business@ump.com.hk`**<br>Tel: `2824 0231` / `2840 1636` | Single TPA contract bundling GP requisition, ProCare LIS (**HL7/CSV**), `12-Lead ECG`/`Spirometry`, & ProCare `DEXA` (`CSV/DICOM SR`). |
| **05** | **HK Pure-Play Physiology Lab #1**<br>*(`DEXA` + `VO₂ Max` + `Lactate` + `RMR` + `Strength`)* | **HKU Active Health Clinic (`港大主動健康診所`)** | Shek Tong Tsui (`1/F Novum Place, 460 QRC West`, HKU MTR Exit B1) | **`csehealth@hku.hk`** · CC **`activecse@hku.hk`**<br>Tel: `3910 2610` | Pure university sports science (`0%` clash). `HK$650`/`1,150` `DEXA`, `VO₂ max` + `lactate`, **`RMR`**, **grip/strength/isokinetic** + raw `.csv`/`.xlsx` telemetry export. |
| **06** | **HK Pure-Play Physiology Lab #2**<br>*(`VO₂ Max` + `Lactate` + `RMR` + `Grip/Force` + `Gait`)* | **Joint Dynamics Performance Lab** | Quarry Bay (`12/F Dorset House, Taikoo Place`) & Central (`5-6/F Asia Standard Tower, 59-65 QRC`) | **`admin@jointdynamics.com.hk`** | Exact athlete ethos (`0%` clash). Cohort block rates for `VO₂ max` + `lactate`, **`RMR`**, **grip/lower-limb force-plate (`Vald`) & `Optigait`** + raw `.csv`/`.xlsx` cart & force export. |
| **07** | **HK Central Axial `DEXA` #3**<br>*(CBD `Hologic Horizon`)* | **HKIDC (`香港醫學診斷中心`)** | Central (`Suite 515–519, 5/F Central Building, 1–3 Pedder St`) & TST | **`hkimaging@hk-imaging.com`** | Pure-play radiology in Central Building running **`Hologic Horizon® DXA`**. Corporate tariff, Cap. 303 form, & structured **`Hologic APEX` CSV / `DICOM SR`** (`InnerCore VAT g`). |
| **08** | **HK White-Label RN Phlebotomy**<br>*(Morning Draw + `DBS` + `BP`)* | **Evercare Health (`晨曦居家護理`)** | Territory-wide Home / Central Office RN Visits (`07:45–09:15 AM` executive window) | **`info@yourevercare.com`**<br>Tel: `3905 4000` · WhatsApp: `6114 7045` | White-label `Baseline` morning RN draws (single vs batched `3–5` Central route) delivering chilled tubes `<30m` into `KingMed HK` / `PathLab`. |
| **09** | **HK Lipidomics `DBS` (`M3`)**<br>*(RBC `Omega-3 Index`)* | **Lab Link Asia (`OmegaQuant` Distributor)** | Asia Practitioner Portal & HK Kit Fulfillment | **`info@lablink.asia`** | Pure B2B distributor. Practitioner account + `20` / `50–100+` bulk `OmegaQuant` DBS kits + **API / batch CSV/JSON** portal export. |
| **10** | **SZ Heavy Imaging #1 (`M5`)**<br>*(`3.0T MRI`, `CCTA/CAC`, Dual GI)* | **SZ New Frontier United Family Hospital (`深圳新風和睦家`)** | Futian (`4012 Fuqiang Rd`, minutes from Futian Port / HSR; JCI standard) | **`szu_sales@ufh.com.cn`** · CC **`szu_info@ufh.com.cn`**<br>Hotline: `4008-919191` | JCI hospital endpoint, 3–5d bilingual EN report, raw **`DICOM 3.0`** archive export, & HKSAR **`eHealth (醫健通)`** electronic deposit. |
| **11** | **SZ Heavy Imaging #2 (`M5`)**<br>*(`3.0T MRI`, `CCTA`, `DXA`, Dual GI)* | **HKU–Shenzhen Hospital IMC (`港大深圳醫院國際醫療中心`)** | Futian (`1 Haiyuan 1st Rd`, Grade-3A HK-governed IMC; `08:00–17:30` daily) | **`imc@hku-szh.org`**<br>Hotline: `+86-755-86913388` | HKU-governed tertiary IMC tariff, English report SLA, raw **`DICOM 3.0`** + `eHealth` interoperability, & Saturday HSR slots. |
| **12** | **HK 14-Day `CGM` (`M4-CGM`)**<br>*(Glycemic Telemetry Audit)* | **Abbott Diabetes Care Hong Kong (`FreeStyle Libre 2 / 3`)** | Official HK Supply + `LibreView` Practice Cloud | **`adc-cs.hk@abbott.com`** | Bulk B2B practitioner/corporate pricing (`20–100` 14-day sensors) + **`LibreView` Practice Account** & automated CSV/API telemetry feed. |
| **13** | **HK Home Sleep (`M4-Sleep`)**<br>*(`HSAT` / Portable PSG)* | **Celki VitalAire Hong Kong (`Air Liquide`)** | **Central (`Rm 1005 Melbourne Plaza` — same bldg as `PathLab`!)**, CWB, MK, Sha Tin | **`celki.celkimed@airliquide.com`** · CC **`celki.cs@airliquide.com`**<br>Tel: `2332 3366` / Central WA: `9482 0006` | B2B cohort tariff for **Home Sleep Apnea Testing (`HSAT` / Portable PSG)** + **structured digital sleep metrics (`AHI`/`ODI`/`SpO₂` CSV/XML/EDF + PDF)**. |
| **14** | **HK Retinal Vascular (`M4-Retina`)**<br>*(Wide-Field Fundus + `OCT/OCT-A`)* | **PolyU School of Optometry Clinic (`理大眼科視光學診所`)** | Hung Hom (`Rm A034, Core A, PolyU Campus`) | **`so.enquiry@polyu.edu.hk`**<br>Tel: `2766 5225` | Pure university optometry (`0%` clash). Cohort rates for **Non-Mydriatic Wide-Field Fundus + Posterior `OCT`/`OCT-Angiography`** + **raw `DICOM` / RNFL metrics CSV**. |
| **15** | **HK Home `BLE BP` & Grip Hardware**<br>*(`OMRON` BLE Cuff + `Jamar`)* | **Clinicon Medical Ltd. (`OMRON` Authorized HK Medical Distributor)** | Hong Kong Medical Device B2B Wholesale (est. 1980) | **`info@clinicon.com.hk`**<br>WhatsApp: `9320 9650` | Bulk B2B wholesale pricing (`20–50` units) on **validated `OMRON` Bluetooth BP cuffs (`OMRON Connect` / `Apple HealthKit` API sync)** + clinical **Jamar grip dynamometers**. |

---

## 5. Upgraded B2B RFQ Email Templates (Headless API + Full Physiology + Direct Contact)

> **Founder Signature Standard (All Outbound RFQs):**  
> **Thomas Hu** · Founder · Baseline (`基準`) Hong Kong  
> `+852 9573 7700` (Phone / WhatsApp) · `thomashu992@gmail.com`

### Template 1A — Hong Kong Headless Reference Lab / Large-Network LIS RFQ (English)

> **Subject:** B2B Reference Pathology, Multi-District Collection & HL7/API Integration Inquiry — Baseline (基準) Hong Kong
>
> Dear Business Development & Laboratory Information Systems (LIS) Team,
>
> We are launching **Baseline (`基準`)**, an institutional physiological measurement and longitudinal telemetry program in Central Hong Kong serving data-driven athletes and executives testing 2–4× per year. We operate strictly as an unconflicted measurement and coaching-calibration platform (zero retail clinics, IV drips, or supplements) and are selecting a **pure-play onshore B2B reference laboratory backbone** that we can integrate with programmatically—almost as a **headless pathology API endpoint** across a multi-district Hong Kong collection footprint.
>
> Could you share a **confidential B2B / corporate reference rate card**—covering **Phase-1 Founding Pilot pricing (10–30 draws/quarter, zero monthly volume minimum)** and **Phase-2 tiered volume pricing (100–300+ draws/year)**—for two standardized custom SKU codes?
>
> **Panel 1 — `SKU-A` Full Baseline Core (41 orderable codes):**
> - **Atherogenic Lipids (6):** Apolipoprotein B (`ApoB`), Lipoprotein(a) (`Lp(a)` — **molar `nmol/L`, WHO/IFCC SRM-2B isoform-insensitive**), Total Cholesterol, HDL-C, Direct LDL-C, Triglycerides
> - **Metabolic & Glycemic (4):** Fasting Glucose (**sodium fluoride-oxalate tube**), Fasting Insulin, `HbA1c` (**NGSP/IFCC HPLC or capillary electrophoresis**), Uric Acid
> - **Athlete-Safe Renal & Hepatic (14):** `Cystatin C` (**IFCC ERM-DA471 traceable**), **Enzymatic Creatinine (IDMS)**, Urea, Electrolytes (`Na, K, Cl, CO₂/HCO₃`), `ALT`, `AST`, `GGT`, `ALP`, Total Bilirubin, Albumin, Total Protein
> - **Hematology, Iron & Inflammation (4):** Complete Blood Picture with 5-part differential (`CBP + Diff`), Ferritin, Serum Iron + `TIBC` (with `TSAT %`), High-Sensitivity CRP (**`hs-CRP`, LoQ `≤ 0.3 mg/L`** — not standard CRP)
> - **Endocrine & Thyroid (8):** `TSH`, `Free T4`, `Free T3`, Total Testosterone, `SHBG`, Estradiol (`E2`), Morning Cortisol, `DHEA-S` *(note: we compute Vermeulen Free Testosterone from Total T + SHBG + Albumin, so please do **not** quote direct analog Free-T kits)*
> - **Micronutrients & Methylation (5):** `25-OH Vitamin D`, Vitamin B12 (or Active B12), Serum Folate, Plasma `Homocysteine`, Serum Magnesium
> *(Exclusion note: Please strip all asymptomatic tumor markers such as CEA/AFP/CA19-9/CA125 and routine ESR.)*
>
> **Panel 2 — `SKU-B` 90-Day High-Velocity Delta Panel (11 measured core analytes):**
> - `ApoB`, Lipid Profile (`TC, HDL-C, Direct LDL-C, TG`), Fasting Glucose (Fl-Ox), Fasting Insulin, `HbA1c`, `hs-CRP`, Ferritin, `25-OH Vitamin D`
> - *(Plus itemized B2B add-on prices for conditional modules: [a] `Total T + SHBG + Albumin + Cortisol + DHEA-S`; [b] `ALT + AST + GGT + Uric Acid`; [c] `Homocysteine`; [d] `CBP + Iron/TIBC`; [e] `CK + Reticulocytes + Zinc + RBC Magnesium`; [f] Female cycle `LH + FSH + E2 + Prolactin + Progesterone`; [g] Resting `12-Lead ECG` & `Spirometry FEV1/FVC` where available at draw centres.)*
>
> **Could you also confirm six API, network & analytical QC points?**
> 1. **Programmatic LIS / API Interoperability (`HL7 v2` / `FHIR` / `Webhook` / `SFTP JSON-CSV`):** What programmatic interfaces does your LIS currently expose for B2B clinic/platform accounts—specifically electronic order creation (`ORM^O01` / REST / pre-mapped `SKU-A`/`SKU-B` barcodes keyed on our unique clinic member ID) and automated structured result delivery (`ORU^R01` / `FHIR` / automated `SFTP` or `HTTPS` JSON/CSV feed in SI units with `LOINC`/test codes, analyzer IDs, and `HIL` QC flags alongside PDF)?
> 2. **Multi-District Collection Network & Morning Hours:** Confirm your full list of Hong Kong walk-in phlebotomy collection centres (specifically **Central, Admiralty, Quarry Bay / Taikoo Place, Causeway Bay, TST, and Mong Kok**), earliest weekday/Saturday morning opening hours, and courier drop-off/pickup workflow for `07:45–08:45 AM` chilled specimens drawn by our mobile Registered Nurses.
> 3. **In-House TAT vs. Send-Out:** Which analytes above run **in-house daily in Hong Kong (`24–48h` TAT)** vs. external referral?
> 4. **Analytical Platforms & Traceability:** Do you offer molar `Lp(a)` in `nmol/L`, IDMS enzymatic creatinine, IFCC `Cystatin C`, and `LC-MS/MS` (vs. `ECLIA`/`CMIA`) for low-range steroids (female `Total T` / male `E2`) and `25-OH Vitamin D`?
> 5. **Pre-Analytical `Homocysteine` Handling:** Across your Central and district collection centres, is EDTA plasma chilled on ice or centrifuged/separated within **`<30 minutes`** of venipuncture?
> 6. **Clinician Account & White-Label Workflow:** Onboarding requirements for our referring Hong Kong registered medical practitioner (or bundled network GP requisition option) so the member experience remains seamless and white-labeled under `Baseline`?
>
> Happy to review your itemized B2B rate schedule and LIS interface specification by email or jump on a 15-minute call this week.
>
> Warm regards,  
> Thomas Hu  
> Founder · Baseline (`基準`) Hong Kong  
> `+852 9573 7700` (Phone / WhatsApp) · `thomashu992@gmail.com`

---

### Template 1B — Hong Kong Headless Reference Lab / Large-Network LIS RFQ (Traditional Chinese `zh-HK`)

> **主旨：** B2B 參考化驗所批發報價、全港採血網絡及 LIS／HL7 API 系統對接查詢 — Baseline（基準）香港
>
> 業務拓展及化驗資訊系統（LIS）團隊您好：
>
> 我們正於中環籌備 **Baseline（基準）**——專為重視運動表現與數據追蹤之香港人士而設的縱向生理指標平台（會員每年定期進行 2 至 4 次標準化檢定）。我們定位為獨立客觀的生理數據平台（不設門市醫美、靜脈滴注或自有保健品銷售），現正遴選具備 **全港多區採血網絡** 及 **結構化系統對接能力（HL7／API／自動數據匯出）** 之香港認可大型參考化驗所作為長期後端基建夥伴。
>
> 誠邀貴方就以下兩個定制靜脈血液編號提供 **B2B 批發合作報價表**（請列明 **首階段先導計劃 10–30 人次／季［無最低月費承諾］** 及 **常規量級 100–300+ 人次／年** 之單價）：
>
> **組合一：`SKU-A` 全方位基準核心組合（共 41 項化驗編號）**
> - **進階血脂（6 項）：** 載脂蛋白 B（`ApoB`）、脂蛋白(a)（`Lp(a)` — **請註明是否提供 WHO/IFCC 摩爾單位 `nmol/L`**）、總膽固醇、HDL-C、直接 LDL-C、三酸甘油酯
> - **代謝及血糖（4 項）：** 空腹血糖（**灰蓋氟化鈉草酸鹽管**）、空腹胰島素、糖化血色素（`HbA1c`，**HPLC 或毛細管電泳法**）、尿酸
> - **運動員腎臟及肝臟指標（14 項）：** 胱抑素 C（`Cystatin C`，IFCC 標準）、**酵素法肌酸酐（Enzymatic Creatinine）**、尿素、電解質（`Na, K, Cl, CO₂`）、`ALT`、`AST`、`GGT`、`ALP`、總膽紅素、白蛋白、總蛋白
> - **血液、鐵質及高敏發炎（4 項）：** 全血球計數連五分類（`CBP + 5-part Diff`）、鐵蛋白（`Ferritin`）、血清鐵連 `TIBC`（計算 `TSAT %`）、高敏 C 反應蛋白（**`hs-CRP`，靈敏度下限 `≤ 0.3 mg/L`**）
> - **內分泌及甲狀腺（8 項）：** `TSH`、`Free T4`、`Free T3`、總睪固酮（`Total Testosterone`）、`SHBG`、雌二醇（`E2`）、晨間皮質醇（`Cortisol`）、`DHEA-S` *（註：我們採用 Vermeulen 公式由 Total T + SHBG + Albumin 計算游離睪固酮，無須報價直接游離睪固酮試劑。）*
> - **微量營養素及甲基化（5 項）：** `25-OH 維他命 D`、維他命 B12（或活性 B12）、血清葉酸、同型半胱氨酸（`Homocysteine`）、血清鎂
> *（排除聲明：請勿加入無症狀腫瘤標記如 CEA/AFP/CA19-9/CA125 或常規 ESR。）*
>
> **組合二：`SKU-B` 90 天高敏追蹤組合（11 項核心實測指標）**
> - `ApoB`、標準血脂（`TC, HDL-C, Direct LDL-C, TG`）、空腹血糖、空腹胰島素、`HbA1c`、`hs-CRP`、鐵蛋白、`25-OH 維他命 D`
> - *（另請提供按需加配單價：`Total T + SHBG + Albumin + Cortisol + DHEA-S`、`ALT/AST/GGT/尿酸`、`Homocysteine`、`CBP + Iron/TIBC`、`CK + 網狀紅血球 + 鋅 + 紅血球鎂`、女性週期荷爾蒙 `LH/FSH/E2/Prolactin/Progesterone`、靜息 12 導程心電圖 `ECG` 及肺功能 `Spirometry`。）*
>
> **同時懇請確認以下六項 API 系統對接、網絡及分析技術細節：**
> 1. **LIS／API 結構化數據對接：** 貴方系統目前支援哪些企業／診所系統介面（例如電子化驗單下單 `HL7 v2 ORM`／REST／專屬組合條碼，以及報告核發後自動回傳 **`HL7 ORU`／`FHIR`／`SFTP` 或 `HTTPS JSON/CSV` 結構化數據**，包含 SI 單位數值、儀器方法編號及溶血／脂血 QC 標記）？
> 2. **全港採血點網絡及晨間時段：** 請列明貴方於 **中環、金鐘、鰂魚涌／太古坊、銅鑼灣、尖沙咀及旺角** 等區之抽血中心名單與最早開放時間，以及合作註冊護士於早上 `7:45–8:45` 上門採血後之冷藏樣本速遞／交收安排。
> 3. **本地化驗時效（TAT）：** 上述項目中，哪些於香港本地實驗室每日檢測（`24–48 小時`出報告），哪些須外送？
> 4. **檢測平台與標準：** `Lp(a)` 是否支援 `nmol/L`？肌酸酐是否採用酵素法？`Total T`、`E2` 及維他命 D 採用 `LC-MS/MS` 抑或免疫分析法？
> 5. **`Homocysteine` 冷藏離心規範：** 各區抽血點能否確保 EDTA 血漿於抽血後 **`30 分鐘內`冷藏或離心分離**？
> 6. **註冊西醫轉介開戶：** 我們合作香港註冊西醫開立 B2B 機構轉介賬戶之流程（或貴網絡是否同時提供駐場西醫簽發轉介選項）？
>
> 期待貴方賜覆報價表及系統介面說明，亦歡迎本週安排 15 分鐘簡短通話詳談。
>
> 祝商祺  
> Thomas Hu  
> Founder · Baseline（基準）香港  
> `+852 9573 7700`（電話 / WhatsApp） · `thomashu992@gmail.com`

---

### Template 2 — HK Full Physiology Hardware & Raw Telemetry RFQ (`HKU Active Health` / `Joint Dynamics` / `HKIDC`)

> **Subject:** Cohort Block-Booking & Raw Telemetry Export Inquiry — Axial DEXA, VO₂ Max, RMR & Strength Physiology — Baseline (基準) HK
>
> Dear Team,
>
> We are organizing a recurring Founding Cohort (`10–30` data-driven athletes and executives in Central Hong Kong, scaling to `100+/yr`) under **Baseline (`基準`)**, running standardized `T0` and `T+180d` multi-modal physiological benchmarks.
>
> Could you share your **cohort / corporate block pricing, booking logistics, and structured raw telemetry export options** for:
> 1. **Whole-Body Axial `DEXA` (`Body Composition + Visceral Adipose Tissue mass in grams + Appendicular Lean Mass + Axial BMD`):**
>    - Exact scanner manufacturer/model & software version (`GE Lunar iDXA/Prodigy CoreScan` vs. `Hologic Horizon InnerCore`), Cap. 303 doctor referral form, and availability of **structured `APEX`/`enCORE` CSV/XML or `DICOM SR` export** alongside the multi-page report.
> 2. **Breath-by-Breath `VO₂ Max` + `VT1 / VT2 / FatMax` + Optional Capillary Lactate & `RMR` (Indirect Calorimetry):**
>    - Metabolic cart system (`COSMED` / `Cortex`), standalone + bundled `10-pack` / `50+/yr` rates for `VO₂ max`, capillary lactate step test, and morning-fasted **Resting Metabolic Rate (`RMR`)**, and confirmation that your lab can export **raw breath-by-breath / stage-by-stage `.csv` or `.xlsx` files** (`L/min`, `mL/kg/min`, `VCO₂`, `RER`, HR, wattage/pace, lactate `mmol/L`).
> 3. **Neuromuscular Strength, Force-Plate Symmetry & Gait (`Jamar` Grip, `Vald ForceDecks`/Isokinetic, `Optigait`, `Spirometry`):**
>    - Availability and bundled cohort pricing for objective grip strength (`kg`, L/R), lower-limb isometric/force-plate asymmetry, and gait/spirometry assessments, plus **raw `.csv` / API (`Vald Hub`) numeric export**.
>
> Thank you — happy to visit your facility or connect on a brief 15-minute call this week.
>
> Best regards,  
> Thomas Hu  
> Founder · Baseline (`基準`) Hong Kong  
> `+852 9573 7700` (Phone / WhatsApp) · `thomashu992@gmail.com`

---

### Template 3 — Shenzhen Node 02 Heavy Imaging & Endoscopy B2B Inquiry (`SZ New Frontier UFH` / `HKU-SZH IMC`)

> **Subject:** Hong Kong Preventative Cohort B2B Referral, DICOM & eHealth Inquiry — 3.0T MRI, CCTA/CAC & Sedated GI Endoscopy
>
> Dear International Medical / Corporate Business Development Team,
>
> We operate **Baseline (`基準`)**, an unconflicted preventative physiology and longitudinal performance platform based in Central Hong Kong. While our members complete routine blood pathology and functional physiology onshore in Hong Kong, a subset of our executive members (`ages 35–55+`) seek turnkey Saturday access in Shenzhen via West Kowloon HSR / Futian Port for high-resolution structural imaging and preventative GI endoscopy.
>
> Could you please share your **current 2026–2027 self-pay and corporate/partner referral tariffs** plus booking workflow for Hong Kong residents covering:
> 1. **3.0T MRI:** Per-region and multi-region / whole-body preventative protocols (exact `3.0T` scanner model, scan duration, and senior radiologist sign-off);
> 2. **Cardiac CT:** Coronary Artery Calcium Score (`CAC`) and Coronary CT Angiography (`CCTA`);
> 3. **Sedated GI Endoscopy:** Combined painless gastroscopy + colonoscopy (MAC anesthesia) day-procedure package and pre-procedure bowel-prep logistics for cross-border HK visitors;
> 4. **Digital Interoperability — Raw `DICOM 3.0`, Bilingual Reporting & HK `eHealth (醫健通)`:** Turnaround time for full **English / Traditional Chinese reports** (confirming any translation fee), **raw `DICOM 3.0`** archive download/export, international Visa/Mastercard/Octopus acceptance, and patient-consented electronic transfer to Hong Kong **`eHealth (醫健通)`**;
> 5. **Saturday Scheduling:** Typical lead time for Saturday morning appointments and whether you offer a B2B referral agreement (zero upfront volume commitment).
>
> Warm regards,  
> Thomas Hu  
> Founder · Baseline (`基準`) Hong Kong  
> `+852 9573 7700` (Phone / WhatsApp) · `thomashu992@gmail.com`

---

## 6. Pro-Forma Unit Economics Sanity Check (To Replace With Real RFQ Numbers)

> **Purpose:** Confirm our Cohort 10 commercial tests from [`docs/FIRST_10_COHORT_STRATEGY.md`](./FIRST_10_COHORT_STRATEGY.md) remain cash-safe *before* receiving final wholesale quotes. Replace all *Estimated* cells once RFQ replies land.

| Offer Tested on Cohort 10 | Retail Price (HKD) | Phase-1 Est. Direct COGS (`N=10` Pilot) | Phase-1 Gross Margin | Phase-2 Target Wholesale COGS (`100+/yr`) | Phase-2 Gross Margin |
| :--- | ---: | :--- | :---: | :--- | :---: |
| **Option A — Paired N=1 Cycle Pass (`T0 + T+90d`)**<br>*(1× `SKU-A` + 1× `SKU-B` + 2× Clinician Sign-Off + 1× HKU `DEXA`)* | **`HK$4,800`** *(test range `4,200–5,200`)* | `SKU-A` (~1,800) + `SKU-B` (~950) + Requisition/Review (2×250 = 500) + HKU `DEXA` (650) = **`~HK$3,900`** | **`~19%`** *(cash-positive pilot!)* | `SKU-A` (1,100) + `SKU-B` (550) + Review (300) + `DEXA` (575) = **`~HK$2,525`** | **`~47%`** *(or `51%` at `HK$5,200`)* |
| **Option B1 — `Assay 02 · 180-Day` Annual**<br>*(2× `SKU-A` + 2× Sign-Off + 1× HKU `DEXA` + 1× `VO₂ Max`)* | **`HK$7,800 / yr`** | 2× `SKU-A` (~3,600) + Review (500) + `DEXA` (650) + `VO₂` (~1,600) = **`~HK$6,350`** | **`~19%`** *(cash-positive pilot!)* | 2× `SKU-A` (2,200) + Review (300) + `DEXA` (575) + `VO₂` (1,100) = **`~HK$4,175`** | **`~46–55%`** *(higher if 2nd draw uses `SKU-B` + core!)* |
| **Option B2 — `Assay 04 · 90-Day` Annual**<br>*(2× `SKU-A` + 2× `SKU-B` + 4× Home RN + 4× Sign-Off + 2× `DEXA` + 2× `VO₂`)* | **`HK$16,800 / yr`** | 2× `SKU-A` (3,600) + 2× `SKU-B` (1,900) + 4× Home RN (2,400) + Review (1,000) + Pre/Post `DEXA` (1,150) + 2× `VO₂` (3,200) = **`~HK$13,250`** | **`~21%`** *(cash-positive pilot!)* | 2× `SKU-A` (2,200) + 2× `SKU-B` (1,100) + 4× RN (1,400) + Review (600) + 2× `DEXA` (1,150) + 2× `VO₂` (2,200) = **`~HK$8,650`** | **`~49%`** *(excluding optional Node 02 concierge fee)* |

**Key Economic Takeaway:**
Even at conservative **Phase-1 Pilot (`N=10`)** estimates, anchoring `DEXA` via **HKU Active Health (`HK$650` single / `HK$1,150` pair)** and using our **asymmetric `SKU-B` Delta panel** keeps every single Cohort 10 option **cash-positive from Member #1**, without requiring upfront wholesale volume commitments. The exact margin swings most heavily on **two quotes we need this week**: (1) `PathLab` / `PHC` / `Diagnostix` B2B quotes on `SKU-A` + `SKU-B`, and (2) `HKU Active Health` / `Joint Dynamics` cohort quotes on `VO₂ max`.
