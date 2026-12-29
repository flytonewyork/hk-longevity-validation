import type { BiomarkerCategoryId } from './hkBiomarkers';
import type { Locale } from '@/lib/types';

export interface KnowledgeGuide {
  id: string;
  slug: string;
  readMinutes: number;
  linkedSystem: BiomarkerCategoryId;
  linkedMarkerSlug: string;
  tag: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  hkContextNote: Record<Locale, string>;
  whatItReveals: Record<Locale, string[]>;
  limitationsAndRisks: Record<Locale, string[]>;
  balancedTakeaway: Record<Locale, string>;
  questionsForDoctor: Record<Locale, string[]>;
}

/**
 * Balanced Hong Kong Preventive Health & Performance Knowledge Base.
 * Strictly educational, objectively verifiable, explicitly balanced with pros,
 * cons, false-positive odds, and limitations; zero promotional CTA and zero
 * UMAO Schedule 1/2 disease claims.
 */
export const HK_KNOWLEDGE_GUIDES: KnowledgeGuide[] = [
  {
    id: 'hk-checkup-gaps',
    slug: 'hk-annual-checkup-gaps',
    readMinutes: 4,
    linkedSystem: 'metabolic',
    linkedMarkerSlug: 'fasting-insulin',
    tag: { en: 'Checkup Literacy · HK', 'zh-HK': '香港檢驗解讀' },
    title: {
      en: 'Why Standard Hong Kong Checkups Miss Early Shifts (and What They Over-Test)',
      'zh-HK': '香港標準年度檢查常見盲點：漏看哪些指標、又過度檢驗了什麼？',
    },
    summary: {
      en: 'Most corporate and executive packages in Hong Kong track basic cholesterol and fasting glucose while bundling low-yield non-specific markers—creating both blind spots and false-alarm noise.',
      'zh-HK': '香港不少年度套餐只包含基本血脂與空腹血糖，同時加入大量低效益的非特異性項目，既容易錯過早期代謝趨勢，亦可能帶來不必要的假警報。',
    },
    hkContextNote: {
      en: 'East Asian adults frequently show elevated visceral adiposity and post-meal glucose variability even at a standard BMI (< 23 kg/m²), while Hong Kong labs report lipids and glucose in SI units (mmol/L, g/L, pmol/L).',
      'zh-HK': '東亞成年人即使 BMI 處於標準水平（< 23 kg/m²），亦常見內臟脂肪偏高及餐後血糖波幅較大；香港化驗報告普遍採用 SI 國際單位（mmol/L、g/L、pmol/L）。',
    },
    whatItReveals: {
      en: [
        'Particle-level lipid context: Apolipoprotein B (ApoB) and one-time Lipoprotein(a) reveal lipoprotein traffic that standard LDL-C weight alone can miss.',
        'Earlier metabolic signals: Combining 90-day HbA1c, fasting insulin, and HOMA-IR captures rising metabolic workload years before fasting glucose drifts out of range.',
        'Functional reserve: Objective body composition, lean muscle mass, and cardiorespiratory fitness (VO₂ max) track real-world ageing trajectories far better than body weight alone.',
      ],
      'zh-HK': [
        '更立體的血脂視角：載脂蛋白 B（ApoB）與一次性脂蛋白(a)［Lp(a)］能呈現單靠 LDL-C 重量未必反映的脂蛋白顆粒數目。',
        '較早期的代謝訊號：同時檢視三個月 HbA1c、空腹胰島素與 HOMA-IR，比單看一次空腹血糖更早反映身體能量代謝負荷。',
        '機能儲備基準：客觀身體組成、淨肌肉量與心肺攝氧能力（VO₂ max），比單純體重更能反映長期體能變化。',
      ],
    },
    limitationsAndRisks: {
      en: [
        'More markers ≠ automatically better: By statistical definition, ~5% of healthy adults fall slightly outside a 95% lab reference interval on any single test—ordering 100+ markers blindly creates false alarms.',
        'Non-specific marker bundles can backfire: Bundling broad non-specific markers in healthy, asymptomatic adults often produces benign false positives that trigger anxiety and unnecessary repeat testing.',
        'Data without action changes nothing: Every additional test only adds value when there is a clear question and an evidence-informed next step.',
      ],
      'zh-HK': [
        '項目愈多不等於愈準確：按統計學定義，每項指標約有 5% 健康人士會偶然落於參考區間外，盲目追求大量項目反而容易製造虛驚。',
        '無症狀人士做非特異性組合易生假陽性：良性波動可引致焦慮、重複複驗甚至不必要跟進。',
        '沒有行動框架的數字缺乏意義：每項檢驗都應配合清晰目標與實際生活調整方向。',
      ],
    },
    balancedTakeaway: {
      en: 'An effective baseline is not the longest checklist—it is a targeted set of high-signal markers matched to your age, family history, Hong Kong lifestyle, and fitness goals.',
      'zh-HK': '理想的健康基準不在於項目清單最長，而在於按年齡、家族背景、香港生活節奏與體能目標，揀選真正具參考價值的核心指標。',
    },
    questionsForDoctor: {
      en: [
        'Which markers in my annual checkup would actually change my lifestyle, nutrition, or follow-up plan?',
        'Which bundled tests carry high false-positive rates in healthy adults without symptoms?',
      ],
      'zh-HK': [
        '這份清單中，哪些指標結果會真正改變我之後的飲食、運動或跟進安排？',
        '當中哪些項目對無症狀人士較容易出現假陽性或干擾？',
      ],
    },
  },
  {
    id: 'apob-lpa-hk',
    slug: 'apob-and-lpa-vs-ldl',
    readMinutes: 4,
    linkedSystem: 'heart',
    linkedMarkerSlug: 'apob',
    tag: { en: 'Heart & Lipids · SI Units', 'zh-HK': '心血管與血脂' },
    title: {
      en: 'ApoB & Lp(a) vs. Standard LDL-C: What Hong Kong Adults Should Know',
      'zh-HK': 'ApoB 與 Lp(a) 對比標準 LDL-C：香港成年人必讀的平衡指南',
    },
    summary: {
      en: 'LDL-C measures cholesterol weight, whereas ApoB counts the actual number of circulating lipoprotein particles (g/L in HK) and Lp(a) highlights a largely inherited lipid trait.',
      'zh-HK': '標準 LDL-C 量度膽固醇重量，ApoB 則直接數算血液中的脂蛋白顆粒總數（香港以 g/L 標示），而 Lp(a) 反映主要由遺傳決定的脂蛋白特徵。',
    },
    hkContextNote: {
      en: 'Hong Kong reference labs report ApoB in g/L (0.80 g/L = 80 mg/dL), LDL-C and triglycerides in mmol/L, and ideally report Lp(a) in molar units (nmol/L) rather than mass units (mg/dL).',
      'zh-HK': '香港化驗所一般以 g/L 標示 ApoB（0.80 g/L = 80 mg/dL），血脂與三酸甘油酯以 mmol/L 標示，而 Lp(a) 以摩爾單位（nmol/L）較重量單位（mg/dL）準確。',
    },
    whatItReveals: {
      en: [
        'Resolves LDL-C discordance: Roughly 15–20% of adults—especially those with higher triglycerides or refined-carb diets—have reassuring LDL-C yet elevated ApoB particle counts.',
        'One-time genetic context: Because Lp(a) levels remain relatively stable through adulthood, checking it once provides lifelong context for how tightly to manage modifiable habits.',
        'Responsive tracking: Fasting triglycerides and ApoB respond measurably within 8–12 weeks to post-meal walking, fibre, omega-3 intake, and moderating refined starches.',
      ],
      'zh-HK': [
        '釐清 LDL-C 與顆粒數的落差：約 15–20% 成年人（尤其三酸甘油酯偏高或精製澱粉攝取較多者）可能 LDL-C 正常但 ApoB 顆粒數偏高。',
        '一次性遺傳參考：Lp(a) 於成年後大致穩定，量度一次即可為長期血脂與生活管理目標提供清晰背景。',
        '可追蹤的生活回饋：三酸甘油酯與 ApoB 通常在調整飲食、增加步行與阻力訓練後 8 至 12 週反映變化。',
      ],
    },
    limitationsAndRisks: {
      en: [
        'Not always different from Non-HDL-C: For metabolically lean adults with low triglycerides (< 1.1 mmol/L), free Non-HDL-C (Total Cholesterol minus HDL-C) tracks ApoB fairly closely.',
        'Lp(a) barely moves with diet or exercise: Discovering a high inherited Lp(a) without calm, structured interpretation can create avoidable worry.',
        'Unit-conversion trap: Multiplying Lp(a) mg/dL by a rough constant to estimate nmol/L is inaccurate because particle isoform sizes vary genetically.',
      ],
      'zh-HK': [
        '未必人人與 Non-HDL-C 有顯著差異：對三酸甘油酯偏低（< 1.1 mmol/L）的代謝健康人士，免費計算的非高密度膽固醇已與 ApoB 相當接近。',
        'Lp(a) 極少受飲食運動改變：若缺乏清晰解讀，得知遺傳數值偏高可能帶來不必要壓力。',
        '單位換算陷阱：由於顆粒大小因人而異，將 mg/dL 粗略乘以常數換算為 nmol/L 並不準確。',
      ],
    },
    balancedTakeaway: {
      en: 'ApoB and a one-time molar Lp(a) measurement are high-signal additions to lipid literacy—most useful when read alongside blood pressure, glucose stability, and overall fitness rather than in isolation.',
      'zh-HK': 'ApoB 與一次性 nmol/L Lp(a) 是具高參考價值的血脂指標，最宜結合血壓、血糖穩定度與整體體能一併解讀，而非孤立看待。',
    },
    questionsForDoctor: {
      en: [
        'Does my Non-HDL-C already align with ApoB, or is particle-count discordance likely given my triglycerides?',
        'Is my lab reporting Lp(a) in nmol/L (molar) rather than mg/dL?',
      ],
      'zh-HK': [
        '以我的三酸甘油酯水平來看，Non-HDL-C 是否已足夠參考，抑或值得加測 ApoB？',
        '化驗報告的 Lp(a) 是採用 nmol/L 還是 mg/dL 單位？',
      ],
    },
  },
  {
    id: 'body-comp-beyond-bmi',
    slug: 'body-composition-beyond-bmi',
    readMinutes: 4,
    linkedSystem: 'fitness',
    linkedMarkerSlug: 'dexa-visceral-fat',
    tag: { en: 'Body Composition & Fitness', 'zh-HK': '體脂組成與體能' },
    title: {
      en: 'Visceral Fat, Lean Mass & VO₂ Max: Moving Beyond BMI in Hong Kong',
      'zh-HK': '內臟脂肪、淨肌肉量與 VO₂ Max：為何香港上班族不能只看 BMI',
    },
    summary: {
      en: 'BMI cannot distinguish skeletal muscle from abdominal visceral fat. Understanding the pros, prep rules, and limitations of InBody/BIA, 3D optical scans, VO₂ max, and bone-density assessments prevents noisy measurements.',
      'zh-HK': 'BMI 無法分辨骨骼肌與內臟脂肪。了解 InBody、3D 光學掃描、VO₂ max 與骨密度評估各自的優缺點與準備要求，才能避免被數據雜訊誤導。',
    },
    hkContextNote: {
      en: 'In Hong Kong, DEXA uses ionizing X-ray apparatus and requires medical referral under the Radiation Ordinance (Cap. 303), whereas fitness VO₂ max, RMR, InBody/BIA, and 3D optical body scans are non-ionizing performance benchmarks.',
      'zh-HK': '在香港，DEXA 屬於電離輻射儀器，須按《輻射條例》由註冊醫療專業人員轉介；而心肺 VO₂ max、靜息代謝率（RMR）、InBody 及 3D 光學掃描則屬無輻射體能基準評估。',
    },
    whatItReveals: {
      en: [
        'Visceral fat vs. scale weight: Quantifies metabolically active abdominal fat that frequently hides behind a "normal" suit size in desk-bound HK professionals.',
        'Muscle preservation benchmark: Tracking limb lean mass and grip strength establishes an objective baseline against age-related muscle decline after 40.',
        'Aerobic ceiling & training zones: Lab-measured VO₂ max and Zone 2 heart-rate mapping remove guesswork from weekly cardio and HYROX/endurance blocks.',
      ],
      'zh-HK': [
        '透視體重以外的內臟脂肪：量化久坐香港上班族常見、但在標準 BMI 下容易被忽略的腹部內臟脂肪趨勢。',
        '肌肉儲備基準：追蹤四肢肌肉量與握力，為 40 歲後維持肌力與行動力建立客觀起點。',
        '精準有氧上限與訓練區間：透過 VO₂ max 實測鎖定 Zone 2 與閾值心率，讓每週有氧與耐力訓練不再靠估。',
      ],
    },
    limitationsAndRisks: {
      en: [
        'Hydration & glycogen noise: Both BIA/InBody and X-ray body-comp scans measure water as "lean soft tissue"—a salty dinner, caffeine, or heavy workout can swing reported lean mass by 0.5–1.5 kg.',
        'Scanner mismatch: Comparing results across different machine brands or calibration algorithms creates artificial jumps—always repeat on the same device under identical morning fasting prep.',
        'Over-scanning wastes time and money: Meaningful muscle and bone shifts happen over 6–12 months; scanning every few weeks mostly measures water fluctuation.',
      ],
      'zh-HK': [
        '水份與飲食誤差：無論 BIA/InBody 抑或 X 光身體組成掃描，均會將水份計入「淨組織」——高鈉晚餐、咖啡或劇烈運動可令讀數波動 0.5–1.5 公斤。',
        '不同儀器不可直接對比：不同品牌演算法存在差異，縱向追蹤應固定同一部儀器與相同空腹狀態。',
        '過度頻密掃描毫無必要：肌肉與骨骼的實質變化以 6 至 12 個月計算，數週複測多數只反映水份起伏。',
      ],
    },
    balancedTakeaway: {
      en: 'Standardised morning prep on the same device every 6–12 months—paired with waist circumference, strength logs, and VO₂ max—delivers far clearer signal than frequent unstandardised scans.',
      'zh-HK': '每 6 至 12 個月於相同空腹狀態下以同一部儀器追蹤，配合腰圍、力量進度與 VO₂ max，比頻密而標準不一的掃描更具參考價值。',
    },
    questionsForDoctor: {
      en: [
        'Given my age and training history, do I need a dedicated hip/spine bone-density assessment, or are non-ionizing body-composition and VO₂ max benchmarks sufficient?',
        'What fasting and hydration routine should I follow so my 6-month comparison is accurate?',
      ],
      'zh-HK': [
        '按我的年齡與運動習慣，是否需要專門部位的骨質密度評估，抑或無輻射身體組成與 VO₂ max 已足夠？',
        '掃描前應如何統一空腹與飲水安排，確保半年後的對比準確？',
      ],
    },
  },
  {
    id: 'cardiac-ct-tradeoffs',
    slug: 'cardiac-imaging-cac-vs-ctca',
    readMinutes: 4,
    linkedSystem: 'heart',
    linkedMarkerSlug: 'lpa',
    tag: { en: 'Imaging Literacy · Trade-Offs', 'zh-HK': '影像評估利弊' },
    title: {
      en: 'Calcium Score (CAC) vs. CT Angiogram (CTCA): Understanding Radiation, Contrast & Limits',
      'zh-HK': '鈣化積分（CAC）對比血管造影 CT（CTCA）：輻射、顯影劑與適用界線',
    },
    summary: {
      en: 'Many 40–55 adults wonder whether to skip a non-contrast calcium score and go straight to a full contrast CT angiogram. International guidelines draw a clear line based on symptoms, radiation, contrast risk, and downstream cascades.',
      'zh-HK': '不少 40 至 55 歲人士疑惑是否應跳過無顯影劑鈣化積分而直接做血管造影 CT。國際指引會按症狀、輻射劑量、顯影劑風險及後續檢查負擔劃出清晰界線。',
    },
    hkContextNote: {
      en: 'Both CAC and CTCA require individual assessment and referral by a Hong Kong registered medical practitioner; contrast CT also requires checking renal filtration (eGFR / creatinine) beforehand.',
      'zh-HK': 'CAC 與 CTCA 均須由香港註冊醫療專業人員按個人情況評估及轉介；注射顯影劑前亦必須先檢驗腎臟過濾指標（eGFR／肌酸酐）。',
    },
    whatItReveals: {
      en: [
        'CAC Score (non-contrast): Fast, no IV line, no iodinated dye, low radiation (~0.5–1.5 mSv on modern scanners); widely endorsed in international guidelines to refine risk discussions in borderline/intermediate-risk adults aged 40+.',
        'CTCA (contrast): High-resolution 3D imaging of vessel walls and both calcified and non-calcified plaque—a strong non-invasive tool when evaluating relevant symptoms under specialist care.',
      ],
      'zh-HK': [
        '鈣化積分（CAC，無顯影劑）：過程快捷、免靜脈注射及顯影劑、輻射量較低（現代儀器約 0.5–1.5 mSv），國際指引常用於協助 40 歲以上處於邊緣風險人士作進一步評估。',
        '血管造影 CT（CTCA，含顯影劑）：可立體呈現血管壁及軟硬斑塊，對有相關症狀人士屬重要的無創評估工具。',
      ],
    },
    limitationsAndRisks: {
      en: [
        'CAC blind spot: Only detects calcified plaque; a score of 0 is reassuring for near-term risk but does not guarantee zero early non-calcified plaque in younger adults or those with strong family history.',
        'CTCA downsides in asymptomatic adults: Involves IV iodinated contrast (rare allergy / kidney caution), often heart-rate-lowering medication and vasodilators, higher radiation (~1–5 mSv), higher cost, and potential incidental findings triggering unnecessary invasive follow-up.',
        'Guideline consensus: Major cardiology bodies do not recommend routine CTCA in low-risk adults without symptoms.',
      ],
      'zh-HK': [
        'CAC 的盲點：只偵測已鈣化斑塊，0 分雖代表短期風險偏低，但不能百分之百排除極早期的未鈣化軟斑塊。',
        '無症狀人士做 CTCA 的代價：需靜脈注射含碘顯影劑（須留意過敏及腎功能）、常需配合調節心率藥物、輻射與費用較高，且偶然發現有機會引發額外焦慮與過度跟進。',
        '國際指引共識：主要心臟醫學指引並不建議低風險、無症狀人士常規進行 CTCA。',
      ],
    },
    balancedTakeaway: {
      en: 'No scan replaces fundamentals—blood pressure, lipid particles (ApoB), HbA1c, sleep, and VO₂ max. Any cardiac CT decision should start with a specific clinical question with your own doctor.',
      'zh-HK': '任何掃描都不能取代基礎指標——血壓、ApoB 血脂、HbA1c、睡眠與 VO₂ max 始終是核心；任何心臟影像決定都應先與註冊醫療專業人員釐清具體目標。',
    },
    questionsForDoctor: {
      en: [
        'Based on my age, blood pressure, family history, and ApoB/Lp(a), would a scan actually change what we do next?',
        'What is the estimated radiation dose and contrast requirement on the scanner being considered?',
      ],
      'zh-HK': [
        '結合我的年齡、血壓、家族史及 ApoB／Lp(a)，進行掃描會否實際改變後續安排？',
        '該中心儀器的估算輻射劑量與顯影劑要求如何？',
      ],
    },
  },
  {
    id: 'whole-body-mri-math',
    slug: 'whole-body-mri-honest-math',
    readMinutes: 4,
    linkedSystem: 'liver',
    linkedMarkerSlug: 'alt',
    tag: { en: 'Imaging Literacy · Honest Math', 'zh-HK': '全身掃描利弊' },
    title: {
      en: 'Whole-Body Non-Contrast MRI: Promise, Incidentalomas & Who Shouldn’t Rush Into One',
      'zh-HK': '全身無顯影劑 MRI：真實發現率、偶然結節（Incidentalomas）與四大盲點',
    },
    summary: {
      en: '"Zero radiation" does not mean zero risk. Published asymptomatic cohorts show roughly 1–2% clinically significant catches alongside 15–35%+ indeterminate benign findings that can trigger months of repeat scans and worry.',
      'zh-HK': '「無輻射」並不等於零代價。已發表的無症狀研究顯示，重大異常發現率約 1–2%，但高達 15–35%+ 會出現需覆檢的良性偶然發現，帶來數月等待與心理壓力。',
    },
    hkContextNote: {
      en: 'Private whole-body non-contrast MRI in Hong Kong typically costs HK$14,400–$21,000+ out of pocket and requires physician referral; major radiology bodies do not recommend it routinely for average-risk adults.',
      'zh-HK': '香港私家全身無顯影劑 MRI 自費費用普遍約 HK$14,400 至 $21,000+ 並須醫療專業人員轉介；國際主要放射醫學指引均不建議一般風險無症狀人士常規進行。',
    },
    whatItReveals: {
      en: [
        'Radiation-free soft-tissue overview of brain parenchyma, spine, liver, kidneys, pancreas, and pelvic structures.',
        'Established role in selected high-risk hereditary predisposition contexts under specialist supervision.',
        'Published asymptomatic series report ~1–2% significant unsuspected findings where timely specialist review can matter.',
      ],
      'zh-HK': [
        '無電離輻射下檢視腦部實質、脊柱、肝臟、腎臟、胰臟及盆腔軟組織結構。',
        '於專科醫療專業人員監督下，對特定高遺傳風險族群具明確臨床角色。',
        '無症狀研究文獻顯示約 1–2% 可發現具臨床意義的未察覺異常。',
      ],
    },
    limitationsAndRisks: {
      en: [
        '15–35%+ incidentaloma rate: Tiny benign liver haemangiomas, renal cysts, or thyroid/adrenal nodules commonly trigger follow-up contrast scans, blood work, biopsies, and prolonged anxiety.',
        'Major blind spots (false reassurance): Non-contrast whole-body MRI does NOT replace age-appropriate endoscopy/colonoscopy, targeted breast imaging, dermatology skin checks, cardiac vessel evaluation, or high-resolution chest CT where indicated.',
        'Practical constraints: 45–60 minutes in an enclosed bore (difficult with claustrophobia), incompatible with certain implants, and high out-of-pocket cost.',
      ],
      'zh-HK': [
        '15–35%+ 偶然發現率：細小良性肝血管瘤、腎囊腫或甲狀腺／腎上腺結節常引發覆掃、注射顯影劑甚至抽組織，造成長期焦慮。',
        '四大盲點（切忌誤當萬能）：無顯影劑全身 MRI 不能取代適齡腸胃鏡、專門乳房造影、皮膚檢查或針對性心肺掃描。',
        '實際限制：需於狹窄空間躺臥 45–60 分鐘（幽閉恐懼者較難承受），部份植入物不適用，且自費開支高昂。',
      ],
    },
    balancedTakeaway: {
      en: 'Master proven, high-yield basics first—blood pressure, ApoB, HbA1c, body composition, VO₂ max, and age-appropriate standard checks—and only discuss whole-body MRI with a registered doctor after understanding the exact incidentaloma odds.',
      'zh-HK': '先做好具充分實證的基礎項目（血壓、ApoB、HbA1c、體脂肌肉、VO₂ max 及適齡常規檢查）；若仍考慮全身 MRI，務必事前與註冊醫療專業人員充分了解假陽性機率與後續處理原則。',
    },
    questionsForDoctor: {
      en: [
        'Am I already completely up to date on proven, age-appropriate Hong Kong preventive checks before considering an elective whole-body scan?',
        'If a 6 mm indeterminate benign-looking spot appears, what is the exact follow-up pathway and cost?',
      ],
      'zh-HK': [
        '在考慮自費全身掃描前，我是否已完成所有具實證的適齡常規檢查？',
        '一旦報告出現 6 毫米未明性質細小結節，標準覆查流程、等待期與費用如何？',
      ],
    },
  },
];
