import { BRAND_CONFIG } from '../../config/brand';
import type { Dictionary } from './types';

export function buildZhHkDictionary(): Dictionary {
  const brand = BRAND_CONFIG.nameZh;
  const fullBrand = `${BRAND_CONFIG.nameEn} · ${brand}`;
  return {
    locale: 'zh-HK',
    meta: {
      title: `${fullBrand} — 以 180 天為節奏，實測你的生理基準。`,
      description:
        '香港全面靜脈血液檢定、DEXA 身體組成及 VO₂ max 實測。每年兩次精準測量，濃縮成一頁你與教練都能直接執行的方案。',
    },
    nav: {
      brandTagline: '香港',
      pillarsLink: '測量方式',
      pricingLink: '檢定週期',
      waitlistLink: '候補名單',
      faqLink: '細則',
      telemetryLink: '漏斗數據',
      langSwitchEn: 'EN',
      langSwitchZh: '繁體中文',
    },
    hero: {
      badge: 'Batch 01 · 香港',
      headline: '以 180 天為節奏，實測你的生理基準。',
      subheadline:
        '每年兩次於香港完成全面靜脈血液檢定、DEXA 身體組成及 VO₂ max 實測，濃縮成一頁清晰方案，直接對接你與教練的訓練週期。',
      primaryCta: '預留 Batch 01 — HK$500',
      secondaryCta: '加入候補名單',
      trustPoints: [
        '70–120+ 項靜脈血液檢定，涵蓋 ApoB、Lp(a)、空腹胰島素及鐵蛋白',
        '雙能 DEXA 內臟脂肪克數、骨質密度及呼吸代謝 VO₂ max 實測',
        '濃縮成一頁清晰執行方案，直接對接香港日常訓練、營養與恢復',
        'HK$500 Batch 01 訂金 100% 可退還 · 7 個工作天原路退款保證',
      ],
    },
    pillars: {
      eyebrow: '01 — 測量哲學',
      title: '實驗室精準檢定，化為日常訓練依據。',
      subtitle:
        '一年一次體檢只是靜態切片，手腕光學感應亦僅屬估算。以 180 天為固定節奏追蹤血液指標、身體組成與有氧上限，為訓練建立平靜而清晰的回饋閉環。',
      items: [
        {
          id: 'biomarkers',
          title: 'Baseline · 基準',
          metric: '70–120+ 項靜脈指標',
          description:
            '於香港認可化驗所精準量化 ApoB、Lp(a)、空腹胰島素、hs-CRP、鐵蛋白及荷爾蒙比例，對照同齡百分位掌握真實起點。',
        },
        {
          id: 'functional',
          title: 'Assay · 檢定',
          metric: '雙能 DEXA · VO₂ max',
          description:
            '量化內臟脂肪克數、左右肌力對稱度、骨質密度及真實 Zone 2 輸出功率上限。',
        },
        {
          id: 'bioage',
          title: 'Cadence · 週期',
          metric: '每 180 天一次',
          description:
            '每半年重新檢定一次，將縱向數據進幅濃縮成一頁清晰方案，讓你與教練按真實數據調整下一個訓練週期。',
        },
        {
          id: 'action_plan',
          title: '香港核心 ＋ 西九十四分鐘專線',
          metric: '73 香港 ＋ 40 灣區夥伴',
          description:
            '核心檢定全數於香港本地完成並受 PDPO 私隱保障；亦可按需啟動西九十四分鐘專線，單一週六完成 JCI 標準 3T 磁力共振及全日熱療復原。',
        },
      ],
    },
    pricing: {
      eyebrow: '02 — 會籍週期',
      title: '三種檢定節奏，清晰年度定價。',
      subtitle:
        '按你的訓練密度選擇年度、180 天或 90 天檢定週期。今日以 HK$500 可退還訂金鎖定 Batch 01 優先排程，啟動時全額抵扣，絕無自動扣款。',
      perYear: '/ 年',
      selectPlanCta: '選擇此週期',
      selectedLabel: '已選週期',
      biomarkersLabel: '靜脈檢定',
      functionalLabel: 'DEXA 與 VO₂ max',
      actionPlanLabel: '教練方案',
      remainingAfterDepositLabel: 'Batch 01 啟動時餘額',
      depositNote:
        '今日僅付 HK$500 可退還訂金，僅於你明確確認啟動年度會籍時全額抵扣。',
    },
    reservation: {
      eyebrow: '03 — Batch 01 席位預留',
      title: '以 HK$500 可退還訂金，預留你的 2027 檢定週期。',
      subtitle:
        '鎖定香港合作化驗所及測試中心首輪排程名額；於正式啟動前任何時間均可申請 7 個工作天內 100% 原路退款。',
      selectedTierLabel: '已選檢定週期',
      depositAmountLabel: '今日可退還訂金',
      remainingBalanceLabel: '啟動時餘額（今日不會扣款）',
      emailLabel: '電郵地址',
      emailPlaceholder: 'you@example.hk',
      submitCta: '預留 Batch 01 — HK$500 可退還訂金',
      submittingCta: '正在建立預留…',
      sandboxBadge: '沙盒測試模式（不會實際扣款）',
      sandboxNotice:
        '此環境尚未設定正式收款金鑰。提交預留將執行沙盒模擬驗證，不會向你的付款卡收取費用。',
      earlyAccessTitle: '預售先導體驗及退款保障聲明',
      earlyAccessBullets: [
        '預售創始先導階段（Batch 01）：結帳當日不會即時安排抽血、雙能 DEXA 掃描、VO₂ max 測試或諮詢服務。',
        'HK$500 全額抵扣：你今日支付的 HK$500 訂金，將於會籍正式啟動時全額抵扣所選年度費用。',
        '絕不自動扣除餘額：支付 HK$500 訂金並不授權自動收取年度餘額；任何餘額只會在你明確確認啟動後才作安排。',
        `7 個工作天 100% 退款保證：於正式啟動前任何時間電郵至 ${BRAND_CONFIG.supportEmail}，即可於 ${BRAND_CONFIG.refundBusinessDays} 個工作天內透過原付款方式獲全額退還（若 Batch 01 未能成行亦將自動全額退款）。`,
      ],
      errorConsentRequired:
        '繼續前請先閱讀並勾選同意《收集個人資料聲明》（香港法例第 486 章）。',
      errorGeneric: '暫時未能建立預留申請，請稍後再試。',
    },
    waitlist: {
      eyebrow: '免訂金候補登記',
      title: '想先加入候補名單？',
      subtitle: '留下電郵與心儀檢定週期，我們將於香港 Batch 01 排程開放時通知你。',
      emailLabel: '電郵地址',
      emailPlaceholder: 'you@example.hk',
      fullNameLabel: '姓名',
      fullNamePlaceholder: '選填（例如：陳大文）',
      ageBandLabel: '年齡組別',
      ageBandPlaceholder: '選填',
      preferredTierLabel: '心儀檢定週期',
      districtLabel: '香港地區',
      districtPlaceholder: '選填',
      districtOptions: [
        '中西區',
        '灣仔區',
        '東區',
        '南區',
        '油尖旺區',
        '深水埗區',
        '九龍城區',
        '黃大仙區',
        '觀塘區',
        '沙田區',
        '西貢區',
        '荃灣區',
        '屯門區',
        '元朗區',
        '大埔區',
        '北區',
        '葵青區',
        '離島區',
      ],
      wellnessGoalLabel: '主要訓練或健康目標',
      wellnessGoalPlaceholder: '例如：VO₂ max、內臟脂肪、ApoB',
      mandatoryTag: '必填',
      optionalTag: '選填',
      submitCta: '加入候補名單',
      submittingCta: '正在儲存…',
      successTitle: '已加入 Batch 01 候補名單',
      successBody:
        '我們已記錄你偏好的檢定週期，並將於香港化驗及 DEXA 時段開放時與你聯絡。',
      errorConsentRequired: '提交前請必須勾選同意《收集個人資料聲明》。',
      errorGeneric: '提交失敗，請檢查輸入資料後再試。',
    },
    pdpo: {
      title: '收集個人資料聲明（香港《個人資料（私隱）條例》第 486 章）',
      purposesLabel: '收集資料目的',
      purposesBody:
        '用於管理 Batch 01 創始席位配額、處理候補名單及訂金預留申請、透過支付服務供應商處理可退還 HK$500 訂金，以及作內部匿名需求統計分析。',
      transfereesLabel: '資料承轉人類別',
      transfereesBody:
        `獲授權之 ${fullBrand} 團隊人員、本地雲端基礎設施供應商，以及支付處理商（Stripe）。僅在你日後明確確認啟動年度會籍時，方會向香港合作化驗所或檢測中心提供所需預約資料。`,
      mandatoryVoluntaryLabel: '必須提供與自願提供項目',
      mandatoryVoluntaryBody:
        '電郵地址、心儀檢定週期及私隱同意確認為必須提供項目；姓名、年齡組別、香港地區、訓練目標及直接促銷同意均屬自願提供。',
      accessRightsLabel: '查閱及改正個人資料權利',
      accessRightsBody: `根據香港《個人資料（私隱）條例》（第 486 章），你可隨時電郵至 ${BRAND_CONFIG.privacyEmail} 要求查閱或改正個人資料。`,
      consentCheckboxLabel:
        '本人已閱讀並同意上述《收集個人資料聲明》（第 486 章），授權處理本人的候補名單或預留申請。',
      marketingCheckboxLabel: `選填（PDPO 第 VIA 部直接促銷）：本人同意接收來自 ${fullBrand} 的 Batch 01 排程更新及會籍邀請。可隨時電郵至 ${BRAND_CONFIG.privacyEmail} 取消訂閱。`,
    },
    faq: {
      eyebrow: '服務細則',
      title: '預留前的清晰條款。',
      items: [
        {
          question: '支付 HK$500 Batch 01 訂金後會即時發生甚麼？',
          answer:
            'HK$500 訂金可鎖定香港 Batch 01 優先排程名額，並於你日後明確確認啟動時全額抵扣年度費用。結帳當日不會安排抽血、DEXA 掃描、VO₂ max 測試或諮詢，亦絕不會自動扣取任何餘額。',
        },
        {
          question: '7 個工作天 100% 退款保證如何運作？',
          answer: `在正式確認啟動會籍前，隨時電郵至 ${BRAND_CONFIG.supportEmail} 即可申請全額退還 HK$500 訂金，款項將於 ${BRAND_CONFIG.refundBusinessDays} 個工作天內退回原付款方式。`,
        },
        {
          question: `${fullBrand} 與雲端 AI 健康程式或傳統體檢有何分別？`,
          answer:
            `${fullBrand} 以 180 天或 90 天為節奏，在香港完成全面靜脈檢定、雙能 DEXA 及 VO₂ max 實測，並濃縮成一頁你與教練都能直接執行的清晰方案，串聯香港 73 個及灣區 40 個合作空間。`,
        },
        {
          question: `${fullBrand} 是否屬於醫療診所？`,
          answer:
            `並非醫療診所。${fullBrand} 是專注於定量生理測量與主動健康管理的會籍服務，所有方案均由專業臨床健康團隊審閱，僅供日常訓練、營養、睡眠及恢復優化參考。`,
        },
        {
          question: '個人資料如何受香港《私隱條例》（第 486 章）保障？',
          answer: `所有核心記錄均嚴格按照香港《個人資料（私隱）條例》（第 486 章）於本地託管；任何跨境重型影像安排均須另行明確同意。隨時可透過 ${BRAND_CONFIG.privacyEmail} 查閱、更改或刪除資料。`,
        },
      ],
    },
    footer: {
      umaoDisclaimer:
        '只供一般健康管理及資訊參考，並不構成醫療診斷、建議或治療。',
      tdoDisclosure:
        '此為香港 2027 Batch 01 創始預售配額。年度費用（HK$2,880 / HK$7,800 / HK$16,800）及 HK$500 可退還訂金均不會在未經明確確認前自動扣取餘額。',
      pdpoContact: `私隱及 PDPO（第 486 章）：${BRAND_CONFIG.privacyEmail}`,
      supportContact: `支援及退款：${BRAND_CONFIG.supportEmail}`,
      telemetryLinkLabel: '漏斗數據',
      copyright: `© 2026 ${fullBrand} · 香港。`,
    },
    checkoutSuccess: {
      liveBadge: 'Batch 01 預留已確認',
      sandboxBadge: '沙盒測試驗證（未實際扣款）',
      pendingBadge: '正在確認付款',
      unpaidBadge: '付款尚未完成',
      liveTitle: '你的 HK$500 Batch 01 訂金已確認。',
      sandboxTitle: '已記錄沙盒模擬預留。',
      pendingTitle: '正在核對 Stripe 結算狀態。',
      unpaidTitle: '尚未偵測到已完成之付款。',
      liveBody:
        '你的香港 Batch 01 優先名額已保留。HK$500 訂金將於你明確確認啟動時全額抵扣所選年度費用。',
      sandboxBody:
        '本環境目前處於沙盒測試模式（未進行任何實際扣款），系統已驗證完整預留及漏斗記錄流程。',
      pendingBody: '系統正在核對付款狀態，請稍後重新整理頁面或聯絡支援團隊。',
      unpaidBody: '此結帳工作階段未有完成付款記錄。可返回主頁重試或加入免費候補名單。',
      tierLabel: '所選檢定週期',
      amountLabel: '可退還訂金',
      referenceLabel: '參考編號',
      refundNotice: `於會籍啟動前隨時透過 ${BRAND_CONFIG.supportEmail} 申請，可於 ${BRAND_CONFIG.refundBusinessDays} 個工作天內獲 100% 原路退款；未經明確確認，絕不自動扣取餘額。`,
      backHomeCta: '返回總覽',
    },
    checkoutCancel: {
      badge: '已取消結帳',
      title: '系統未有收取任何費用。',
      body: '你已於付款前退出結帳。所選檢定週期已保留，可隨時重新預留或加入免費候補名單。',
      refundReminder: `HK$500 Batch 01 訂金於啟動前享有 ${BRAND_CONFIG.refundBusinessDays} 個工作天內 100% 原路退款保證。`,
      backHomeCta: '返回總覽',
    },
    telemetry: {
      title: '漏斗數據與系統整合狀態',
      subtitle: '去識別化 Batch 01 轉化漏斗、UTM 歸因及整合狀態。',
      backHomeCta: '返回總覽',
      storageDurableLabel: '持久儲存已啟用',
      storageEphemeralLabel: '非持久備援儲存警告',
      integrationsTitle: '外部系統整合狀態',
      funnelTitle: '漏斗事件統計',
      ratesTitle: '轉化率與目標對比',
      localeBreakdownTitle: '語言分佈',
      tierBreakdownTitle: '檢定週期意向分佈',
      utmBreakdownTitle: 'UTM 活動歸因',
      recentEventsTitle: '近期去識別化事件',
      noEventsLabel: '暫未有事件記錄。',
      piiNotice:
        'PDPO 私隱規範：所有電郵地址、姓名及同意時間戳記均排除於報告之外。',
      targets: {
        tierIntentCtr: 'H1 目標 >= 18.0%',
        waitlistRate: 'H2 目標 >= 6.0%',
        liveDepositRate: 'H3 目標 >= 1.5%（真實付款）',
      },
    },
  };
}
