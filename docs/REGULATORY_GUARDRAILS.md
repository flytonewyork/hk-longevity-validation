# Hong Kong Regulatory Guardrails

Every piece of user-facing web copy (`src/`), campaign asset (`campaigns/`), and project documentation (`docs/`) must satisfy four Hong Kong statutory and professional regimes simultaneously. Automated checks in `src/lib/compliance.ts` and `tests/compliance.test.ts` enforce these rules on every PR and build.

---

## 1. Undesirable Medical Advertisements Ordinance (UMAO, Cap. 231)

### Statutory Rule
Marketing materials and public web pages must **not** advertise or claim that a service or assessment can diagnose, prevent, treat, cure, or mitigate any disease or condition listed in Schedules 1 & 2 of Cap. 231, nor promote diagnostic screening for scheduled conditions.

### Approved Product & Ad Framing
- **EN Approved Phrases**:
  - `"preventative wellness optimization"`
  - `"biomarker trend tracking"`
  - `"metabolic and cardiorespiratory fitness insights"`
  - `"biological age estimation"`
  - `"clinician-reviewed wellness action plan"`
  - `"evidence-informed lifestyle guidance"`
- **`zh-HK` Approved Phrases**:
  - `"主動健康管理及長壽優化"`
  - `"生物標記趨勢追蹤"`
  - `"代謝及心肺適能指標洞察"`
  - `"生物年齡評估"`
  - `"由專業臨床團隊審閱的個人健康優化方案"`

### Automated Lexicon Enforcement Scope
1. **Web Copy (`src/lib/i18n/*`, `src/components/*`)**:
   - All headline, value proposition, tier feature, FAQ, form, and CTA copy **outside** the static legal disclaimer element (`data-disclaimer="umao"`) must contain **zero** prohibited UMAO disease-claim or medical-action terms.
   - Word-boundary regex (`\b...\b`) is used for English checks so legitimate words like `"standard"` are not falsely flagged by `\bstd\b`, and disclaimer phrasing inside `data-disclaimer="umao"` (`"For general wellness and informational purposes only; not a substitute for professional medical diagnosis, advice, or treatment."` / `"只供一般健康管理及資訊參考，並不構成醫療診斷、建議或治療。"`) remains isolated from marketing claims.
2. **Ad Campaign Assets (`campaigns/meta/*`, `campaigns/google/*`)**:
   - **Zero exemption**: Prohibited disease and medical-action terms must not appear anywhere in ad headlines, primary text, descriptions, keywords, or URLs—even in disclaimer form—to prevent both Cap. 231 exposure and ad-platform policy rejections.
   - Google Search campaigns must attach `campaigns/google/negative_keywords.json` at campaign level to block disease/cure search queries.

### Prohibited Lexicon Reference (Blocked Outside `data-disclaimer="umao"`; Never Allowed in Ads)
- **EN Disease Claims**: `cancer`, `carcinoma`, `tumour`, `tumor`, `diabetes`, `hypertension`, `high blood pressure`, `heart disease`, `cardiovascular disease`, `coronary`, `stroke`, `kidney disease`, `renal failure`, `liver disease`, `cirrhosis`, `hepatitis`, `dementia`, `alzheimer`, `osteoporosis`, `arthritis`, `asthma`, `tuberculosis`, `hiv`, `aids`, `std`, `sti`, `depression`, `anxiety disorder`, `infertility`, `impotence`, `erectile dysfunction`.
- **EN Medical Action Claims**: `diagnose`, `diagnosis`, `prevent disease`, `disease prevention`, `treat`, `treatment`, `cure`, `heal`, `mitigate`, `detect cancer`, `cancer screening`, `screen for`, `medical advice`, `prescribe`, `clinical diagnosis`.
- **`zh-HK` Disease & Action Terms**: `癌症`, `腫瘤`, `惡性腫瘤`, `糖尿病`, `高血壓`, `心臟病`, `心血管疾病`, `冠心病`, `中風`, `腎病`, `肝病`, `肝炎`, `肝硬化`, `腦退化`, `阿茲海默`, `骨質疏鬆症`, `關節炎`, `哮喘`, `肺結核`, `愛滋病`, `性病`, `抑鬱症`, `焦慮症`, `不育`, `陽痿`, `病變`, `慢性病`, `高膽固醇血症`, `診斷`, `確診`, `預防疾病`, `預防慢性病`, `治癒`, `治療`, `醫治`, `根治`, `緩解病症`, `抗衰老治療`, `癌症篩查`, `疾病篩檢`, `篩查`, `篩檢`, `處方`, `醫療意見`.

---

## 2. Medical Council of Hong Kong (MCHK) Ethical Rules

### Rule
Advertisements and pre-launch validation pages must **not** name, profile, quote, photograph, publish registration numbers of, or solicit on behalf of any individual Hong Kong registered medical practitioner or specific private clinic/hospital.

### Required Framing
- Use strictly institutional phrasing: `"clinician-reviewed wellness action plans"`, `"reviewed by our clinical wellness team"` / `"由專業臨床健康團隊審閱"`.
- Enforce zero individual `Dr.` / `醫生` / `醫師` names, HKMC registration numbers, or named clinics across `src/` and `campaigns/`.

---

## 3. Personal Data (Privacy) Ordinance (PDPO, Cap. 486)

Every data-collection endpoint (`POST /api/waitlist`, `POST /api/checkout`) and form UI must satisfy PDPO Data Protection Principle 1(3) and Part VIA (Direct Marketing):

1. **Personal Information Collection Statement (PICS / 收集個人資料聲明)** rendered visibly above submission controls in both EN and `zh-HK`, specifying:
   - **Purposes of Collection**: Evaluating early-access cohort eligibility, managing waitlist/reservation requests, processing refundable deposits via Stripe, and internal anonymized market-validation analytics.
   - **Classes of Transferees**: Authorized VelaHealth HK personnel, cloud/analytics infrastructure providers, and payment processors (Stripe); partner laboratory/wellness providers only if and when a member activates a plan.
   - **Mandatory vs. Voluntary Fields**: Clearly marked (`*` Mandatory: Email, Preferred Tier, PDPO Consent; Voluntary: Full Name, Age Band, HK District, Wellness Goals, Direct Marketing Opt-In).
   - **Data Access & Correction**: Right to request access to or correction of personal data via `privacy@velahealth.hk`.
2. **Affirmative Unchecked-by-Default Consent**:
   - `pdpo_consent`: unchecked by default (`false`); required (`true`) before submission. Server returns HTTP `400 { ok: false, error: 'PDPO_CONSENT_REQUIRED' }` if not `true`.
   - `marketing_opt_in` (Part VIA): unchecked by default (`false`), strictly optional, accompanied by scope (`early-access cohort updates and preventative wellness membership offers from VelaHealth HK`) and opt-out contact (`privacy@velahealth.hk`).
3. **Audit Persistence & Privacy Isolation**:
   - Server records `pdpo_consent: true`, `pdpo_consent_at` (ISO-8601 UTC), `pdpo_policy_version: '2026-12-v1'`, and `marketing_opt_in`.
   - `GET /api/telemetry/report` must **never** expose raw PII (`email`, `full_name`) or consent timestamps.

---

## 4. Trade Descriptions Ordinance (Cap. 362)

1. **Accurate Pricing & Scope**:
   - Display exact HKD annual prices (`HK$2,880/yr`, `HK$7,800/yr`, `HK$16,800/yr`) and exact reservation deposit (`HK$500`).
   - Disclose **Founding Cohort (Pre-Launch Early Access)** status, **no automatic charging** of remaining annual balances (`HK$2,380` / `HK$7,300` / `HK$16,300`), and **no immediate blood draw, DEXA scan, or VO₂ max test** at checkout.
   - Disclose **100% refund within 7 business days** on request to `support@velahealth.hk`.
2. **Zero Deceptive Urgency or Fabricated Social Proof**:
   - **Zero** fake countdown timers, **zero** fabricated remaining-spot counters, and **zero** fabricated customer testimonials or unverified clinical badges.

---

## 5. Traditional Chinese (`zh-HK`) Integrity

- All Chinese UI copy, legal disclosures, and ad assets must be written in native Hong Kong Traditional Chinese (`zh-HK`).
- Automated compliance tests assert zero Simplified-only Chinese characters across `src/lib/i18n/zh-HK.ts` and `campaigns/**/*zh*`.
