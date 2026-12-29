# MCHK-Safe Compliance Scorecards & Hardened Lexicon Gate (Dec 2026)

> **Purpose:** Every outbound script, B2B deck, gym flyer, landing page, and non-social Google Search ad MUST pass **Scorecard A (Zero-Tolerance Hard-Fail Gate)** AND score **`>= 95 / 100`** on **Scorecard B** before external release.
>
> **Companion Tracker:** [`02_ASSET_SCORECARD_TEMPLATE.csv`](./02_ASSET_SCORECARD_TEMPLATE.csv)
>
> **Two Strictly Separated Lanes (NEVER CROSS THE STREAMS):**
> - **LANE 1 (Commercial Venture — Pivots A / B / C):** Separate non-medical HK Limited entity fronted by a non-doctor commercial lead, selling **100% unregulated performance / fitness / corporate wellness / SaaS**. Can legally advertise (non-social), discount, rev-share with unregulated PTs/gyms, and run outbound B2B/partner scripts.
> - **LANE 2 (Physician-Only §5.2.2.1 / §6.1 — Optional & Completely Isolated):** If Dr. Hu separately communicates *solely* with registered HK doctors/HCPs (§5.2.2.1) for licensed-clinic B2B SaaS, or publishes zero-commercial §6.1 education, it must have **ZERO commercial link, brand link, or referral link** to Lane 1.

---

## Scorecard A: Zero-Tolerance Hard-Fail Gate (Any Single `FAIL` = Immediate Block)

Every Lane 1 commercial script, landing page, flyer, or ad MUST achieve **10 / 10 PASS**:

| Gate ID | Statutory / Ethical Authority | Hard-Fail Check Question | Pass Condition |
| :---: | :--- | :--- | :--- |
| **HF-01** | **MCHK §§5.2.1.2(e), 18.1–18.2** | Does the asset contain `"Dr."`, `"Doctor"`, `"MBBS"`, `"MCHK"`, `"Physician"`, `"Clinician"`, `"Medical"`, `"Clinic"`, or Thomas Hu's name/photo/credentials? | **ZERO occurrences** (both EN & `zh-HK`: no `醫生`, `醫師`, `西醫`, `診所`, `醫療`, `臨床`). |
| **HF-02** | **Cap. 359 & MLT CoP (Dec 2025)** | Does the asset advertise, bundle, or promise **venous blood draws, blood panels, pathology labs, or biomarker lab requisitions**? | **ZERO blood-draw / pathology lab offers.** *(Permitted: educational BYO report literacy where user voluntarily brings their own prior report, with zero lab ordering.)* |
| **HF-03** | **Radiation Ordinance Cap. 303 & Cap. 359H** | Does the asset advertise, bundle, or refer for **DEXA / DXA, CTCA, CAC, LDCT, MRI, X-ray, or diagnostic ultrasound** (even for "body composition")? | **ZERO ionizing/medical imaging mentions.** *(Permitted alternatives: **InBody / BIA**, **3D Optical Body Scan**, **waist-to-height ratio**.)* |
| **HF-04** | **PHFO (Cap. 633)** | Does the asset offer **doctor reviews, clinician-reviewed plans, phlebotomy premises, IV drips, or HBOT**? | **ZERO PHFO-regulated procedures or clinical reviews.** *(If partnering with a recovery club like Kinship, scope strictly to **sauna + cold plunge + unregulated performance metrics** — NEVER mention HBOT or IV!)* |
| **HF-05** | **Cap. 359J (Physiotherapists Board)** | Does the asset offer **registered physiotherapy**, co-market with a registered physio clinic, or pay referral rev-shares to physiotherapists? | **ZERO registered physiotherapy offers or rev-shares.** *(Partner strictly with **unregulated Personal Trainers, S&C coaches, exercise physiologists, gyms, run clubs**.)* |
| **HF-06** | **UMAO (Cap. 231 ss. 3, 3B, Schs. 1, 2, 4)** | Does the asset contain ANY Schedule 1/2 disease name, diagnostic/prevent/treat/cure claim, `"anti-aging"` / `"restore youth"` / `"reverse ageing"` (Sch. 2 Item 2), or oral supplement lipid/glucose/BP/hormone claim (Sch. 4)? | **ZERO UMAO claims** (including ZERO exemption in ads!). |
| **HF-07** | **MCHK §§18.1–18.2 (Clinical Nexus)** | Does the asset route, funnel, or refer users to Dr. Thomas Hu's clinical practice or any clinic where Dr. Hu practises/advises? | **ZERO clinical referral nexus.** Only neutral escalation allowed: *"Please consult your own family doctor or any registered medical practitioner."* |
| **HF-08** | **Founder Channel Rule & MCHK §5.2.5** | Is this asset a **Paid Social Ad** (Meta / IG / FB / TikTok / LinkedIn Paid) OR an unsolicited electronic message sent personally as a doctor to non-patients? | **ZERO paid social ads.** Outbound commercial scripts sent ONLY under separate non-medical brand / non-doctor lead. |
| **HF-09** | **TDO (Cap. 362)** | Does the asset have accurate, consistent HKD pricing, clear scope (non-medical fitness/wellness), and ZERO fake urgency/countdowns/testimonials/comparative clinic claims? | **100% factual pricing & scope; zero fake scarcity or comparative clinic claims.** |
| **HF-10** | **PDPO (Cap. 486) & Cap. 354O** | If collecting personal data, is a PDPO PICS + unchecked consent present? If using finger-prick athletic lactate, are BS7320 sharps boxes + licensed Cap. 354O waste disposal + PAR-Q in place? | **PDPO PICS verified**; prefer **sweat lactate** (zero sharps) or verified Cap. 354O protocol. |

---

## Scorecard B: Weighted Quality & Commercial Yield Rubric (Target `>= 95 / 100`)

| Dimension | Max Pts | Scoring Criteria |
| :--- | :---: | :--- |
| **1. Firewall Purity (7-Point Boundary Integrity)** | **30** | 30 = Separate non-medical brand, non-doctor sender, zero clinical overlap, neutral escalation disclaimer included where relevant. (<30 = revise immediately.) |
| **2. Unregulated Modality Precision** | **20** | 20 = Explicitly names only unregulated modalities (**VO₂ max fitness [non-CPET], RMR, InBody/BIA, 3D optical scan, grip/movement, sweat lactate, wearable/sleep/habit coaching, B2B SaaS**). |
| **3. UMAO / TDO / Traditional Chinese (`zh-HK`) Hygiene** | **20** | 20 = Zero disease/cure/anti-aging/supplement claims; native HK `zh-HK` (zero Simplified chars); consistent transparent HKD pricing; zero fake urgency. |
| **4. Commercial Conversion Clarity (Pivot A/B/C Fit)** | **20** | 20 = Clear value prop for target buyer (Central PT/gym owner rev-share, HR/People Solutions pilot ROI, or HYROX/active executive performance baseline) + frictionless single next step. |
| **5. Channel & Spec Compliance** | **10** | 10 = Strictly non-social channel; Google Search RSAs pass weighted character limits (`<= 30` headlines, `<= 90` descriptions; CJK = 2 chars) + hardened negative keyword list attached. |
| **TOTAL** | **100** | **Release Threshold: 10 / 10 Hard-Fail PASS + `>= 95 / 100` Quality Score.** |

---

## Scorecard C: Hardened Prohibited vs. Permitted Lexicon (Closing Every `src/lib/compliance.ts` Blind Spot)

Use this exact lexicon to audit every script, landing page, and Google Search ad — and to upgrade `src/lib/compliance.ts` when ready:

### Newly Blocked Terms (Previously Missed by `src/lib/compliance.ts`!)
- **EN Blocked (MCHK / Cap. 359 / Cap. 303 / PHFO / UMAO):**
  - `doctor`, `physician`, `clinician`, `clinician-reviewed`, `clinical`, `clinical wellness`, `medical`, `clinic`, `clinic launch`, `diagnostics`, `diagnostic`, `pathology`, `lab`, `laboratory`, `blood draw`, `blood test`, `blood panel`, `venous`, `phlebotomy`, `biomarker panel`, `DEXA`, `DXA`, `CTCA`, `CAC`, `calcium score`, `MRI`, `ultrasound`, `FibroScan`, `X-ray`, `screening`, `physiotherapy`, `physio`, `physiotherapist`, `HBOT`, `hyperbaric`, `IV drip`, `IV therapy`, `anti-aging`, `anti-ageing`, `reverse aging`, `reverse ageing`, `restore youth`, `restoration of lost youth`, `biological age reversal`, `founding rate`, `partner rates`, `preferred partner rates`, `vs HK$19,800`, `Central clinics`, `Thomas Hu`, `Dr.`
- **`zh-HK` Blocked:**
  - `醫生`, `醫師`, `西醫`, `臨床`, `醫療`, `診所`, `診斷`, `化驗`, `化驗所`, `病理`, `抽血`, `驗血`, `血液檢測`, `生物標記檢測`, `DEXA`, `DXA`, `骨質密度掃描`, `磁力共振`, `電腦掃描`, `超聲波`, `物理治療`, `高壓氧`, `靜脈注射`, `點滴`, `抗衰老`, `逆齡`, `回復青春`, `體檢`, `會員優惠價`, `創始優惠`

### Approved Safe Vocabulary (100% Unregulated Fitness, Performance & Workplace Wellbeing)
- **EN Approved:**
  - `"VO2 max fitness testing (non-clinical)"`, `"aerobic capacity benchmarking"`, `"resting metabolic rate (RMR) assessment"`, `"InBody body composition analysis"`, `"3D optical body scan"`, `"grip strength & functional movement benchmark"`, `"athletic sweat lactate threshold profiling"`, `"wearable recovery & sleep habit coaching"`, `"executive energy & performance sprint"`, `"workplace wellbeing workshop"`, `"personal training performance pack"`, `"data-driven conditioning"`, `"fitness baseline tracking"`, `"general health-report literacy tool"` *(with neutral family-doctor prompt)*
- **`zh-HK` Approved:**
  - `"心肺體能測試 (VO₂ max)"`, `"靜息代謝率評估 (RMR)"`, `"InBody 身體組成分析"`, `"3D 光學體態掃描"`, `"握力及功能動作基準測試"`, `"運動乳酸閾值區間分析"`, `"穿戴裝置睡眠及恢復習慣指導"`, `"企業團隊體能及精力優化工作坊"`, `"私人訓練數據化表現方案"`, `"體能基準追蹤"`

---

## Scorecard D: Separate Physician-Only Gate (ONLY for Isolated §5.2.2.1 Licensed-Clinic SaaS — Zero Link to Lane 1)

| Rule | Mandatory Constraint |
| :--- | :--- |
| **Recipient Scope (§5.2.2.1)** | Strictly **registered HK medical practitioners / licensed clinic medical directors / registered HCPs** ONLY. Zero consumers, zero PTs, zero brokers, zero HR leads. |
| **Commercial Structure** | **Flat B2B SaaS subscription** (e.g., `HK$3,000–$25,000/mo`) + PDPO Data Processing Agreement (DPA). **ZERO** % revenue share on consults, labs, or imaging (§14.1). |
| **Isolation Rule** | Completely separate software pitch from Lane 1 consumer/gym performance packs; never uses Lane 1 consumer leads to funnel patients into any clinic (§18.2). |
