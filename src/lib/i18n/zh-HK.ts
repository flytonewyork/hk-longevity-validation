import { BRAND_CONFIG } from '../../config/brand';
import type { Dictionary } from './types';

export function buildZhHkDictionary(): Dictionary {
  const brand = BRAND_CONFIG.nameZh;
  return {
    locale: 'zh-HK',
    meta: {
      title: `${brand} — 香港主動健康管理及長壽優化會籍`,
      description:
        '為香港成年人而設的70–120+項生物標記追蹤、DEXA 身體組成掃描、VO₂ max 心肺適能測試、生物年齡評估及專業臨床健康團隊審閱優化方案。',
    },
    nav: {
      brandTagline: '香港主動長壽健康平台',
      pillarsLink: '核心系統',
      pricingLink: '年度計劃',
      waitlistLink: '優先候補名單',
      faqLink: '常見問題',
      telemetryLink: '數據儀表板',
      langSwitchEn: 'EN',
      langSwitchZh: '繁體中文',
    },
    hero: {
      badge: '香港創始會員 · 2027 健康基準',
      headline: '從生物標記數據出發，直連香港實體健康與高端復原據點。',
      subheadline:
        '以清晰數據開啟 2027 — 將 70–120+ 項生物標記、化驗分析、DEXA 及 VO₂ max 測試，直接銜接香港實體運動表現訓練、運動物理護理、專業營養膳食指導及桑拿冷浴熱療復原空間，不止於被動建議。',
      primaryCta: '預留創始名額（HK$500 可退還訂金）',
      secondaryCta: '加入優先候補名單',
      trustPoints: [
        '70–120+ 項化驗、代謝、血脂及微量營養素生物標記分析',
        'DEXA、VO₂ max 及影像基準直連實體健康與體適能服務據點',
        '涵蓋高階體能訓練、運動物理護理、營養膳食及桑拿水療復原空間',
        'HK$500 創始預留訂金 100% 可退還 • 7 個工作天內原路退款保證',
      ],
    },
    pillars: {
      eyebrow: '實證數據 × 實體健康服務據點',
      title: '將可執行的健康數據，真正落實至實體健康與高端養生服務',
      subtitle:
        '不止於應用程式的被動建議或文字提醒。我們致力將實證生物標記與生理數據，直接對接香港實體訓練、膳食營養及熱療復原據點（現正為 2027 創始先導批次進行合作網絡籌備及協調）。',
      items: [
        {
          id: 'biomarkers',
          title: '實證化驗及生物標記分析',
          metric: '70–120+ 項指標',
          description:
            '經香港合作化驗所持續追蹤代謝、血脂、荷爾蒙、發炎及微量營養素數據，讓每一項優化方案皆建基於客觀實證指標。',
        },
        {
          id: 'functional',
          title: 'DEXA、VO₂ Max 與生理基準',
          metric: '身體組成 + 心肺適能',
          description:
            '量化淨肌肉量、內臟脂肪、骨質密度及最大攝氧量，將精密生理評估直接轉化為可量化的訓練與營養目標。',
        },
        {
          id: 'bioage',
          title: '對接實體健康與高端復原據點',
          metric: '訓練 · 膳食 · 桑拿',
          description:
            '從數據直接銜接真實服務據點，包括高階體能訓練中心、運動物理護理、專業營養膳食規劃，以及高端桑拿、冷浴及水療復原設施。',
        },
        {
          id: 'action_plan',
          title: '跨服務整合健康管理方案',
          metric: '超越被動建議',
          description:
            '由專業臨床健康團隊審閱數據並協調跨界服務路線圖，隨香港合作網絡就位，把檢測、訓練、膳食與復原緊密連結。',
        },
      ],
    },
    pricing: {
      eyebrow: '年度會員計劃',
      title: '清晰透明的香港年度會籍方案',
      subtitle:
        '以清晰數據開啟 2027 — 選擇適合您的年度計劃，並以 HK$500 可全額退還按金預留創始會員名額（絕不自動扣取餘額，享 7 個工作天退款保證）。',
      perYear: '/ 年',
      selectPlanCta: '選擇此計劃',
      selectedLabel: '已選計劃',
      biomarkersLabel: '生物標記頻率',
      functionalLabel: '身體效能測試',
      actionPlanLabel: '健康優化方案',
      remainingAfterDepositLabel: '正式啟動會籍時應付餘額',
      depositNote:
        '創始預留訂金：今日僅付 HK$500（於您確認啟動年度會籍時全額抵扣年費）。',
    },
    reservation: {
      eyebrow: '創始會員 · 2027 健康基準',
      title: '以 HK$500 可退還訂金鎖定創始先導名額',
      subtitle:
        '以清晰數據開啟 2027 — 以 HK$500 可全額退還按金預留創始會員名額，於香港合作檢測名額開放時獲發優先預約邀請。',
      selectedTierLabel: '已選年度計劃',
      depositAmountLabel: '今日支付可退還訂金',
      remainingBalanceLabel: '會籍餘額（今日不會扣款）',
      emailLabel: '電郵地址',
      emailPlaceholder: 'you@example.hk',
      submitCta: '前往支付 HK$500 可退還訂金',
      submittingCta: '正在準備預留結帳…',
      sandboxBadge: '沙盒測試驗證模式（不會實際扣款）',
      sandboxNotice:
        '此部署環境尚未設定正式收款金鑰。提交預留將執行沙盒模擬驗證並記錄系統流程，不會向您的付款方式收取任何費用。',
      earlyAccessTitle: '預售先導體驗及退款保障聲明',
      earlyAccessBullets: [
        '預售創始先導階段：結帳當日不會即時安排抽血、DEXA 掃描、VO₂ max 測試或臨床諮詢服務。',
        'HK$500 全額抵扣：您今日支付的 HK$500 訂金，將於創始會籍正式啟動時全額抵扣所選年度計劃費用。',
        '絕不自動扣除餘額：支付 HK$500 訂金並不授權自動收取年度計劃餘額；任何餘額只會在您明確確認啟動會籍後才作安排。',
        `7 個工作天 100% 退款保證：於會籍啟動前任何時間電郵至 ${BRAND_CONFIG.supportEmail}，即可於 ${BRAND_CONFIG.refundBusinessDays} 個工作天內透過原付款方式獲全額退還（若先導計劃未能成行亦將自動全額退款）。`,
      ],
      errorConsentRequired:
        '繼續前請先閱讀並勾選同意《收集個人資料聲明》（香港法例第 486 章）。',
      errorGeneric: '暫時未能建立預留申請，請稍後再試。',
    },
    waitlist: {
      eyebrow: '優先候補名單及資格登記',
      title: '想先加入候補名單了解詳情？',
      subtitle:
        '留下您的聯絡電郵與偏好計劃，我們將於香港創始先導批次開放時優先通知您。',
      emailLabel: '電郵地址',
      emailPlaceholder: 'you@example.hk',
      fullNameLabel: '姓名',
      fullNamePlaceholder: '選填（例如：陳大文）',
      ageBandLabel: '年齡組別',
      ageBandPlaceholder: '請選擇年齡組別（選填）',
      preferredTierLabel: '心儀年度會籍計劃',
      districtLabel: '香港居住或工作地區',
      districtPlaceholder: '請選擇地區（選填）',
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
      wellnessGoalLabel: '主要健康優化目標',
      wellnessGoalPlaceholder:
        '選填（例如：提升精力、VO₂ max 心肺表現、改善身體組成、睡眠恢復）',
      mandatoryTag: '必填',
      optionalTag: '選填',
      submitCta: '加入優先候補名單',
      submittingCta: '正在提交…',
      successTitle: '您已成功加入創始先導候補名單',
      successBody:
        '感謝您的登記！我們已記錄您偏好的年度計劃，並將於香港創始批次開放時與您聯絡。',
      errorConsentRequired: '提交前請必須勾選同意《收集個人資料聲明》。',
      errorGeneric: '提交失敗，請檢查輸入資料後再試。',
    },
    pdpo: {
      title: '收集個人資料聲明（香港《個人資料（私隱）條例》第 486 章）',
      purposesLabel: '收集資料目的',
      purposesBody:
        '用於評估先導體驗資格、處理優先候補名單及創始訂金預留申請、透過支付服務供應商處理可退還 HK$500 訂金，以及作內部匿名市場驗證數據分析。',
      transfereesLabel: '資料承轉人類別',
      transfereesBody:
        '獲授權之維康長壽團隊人員、雲端及數據分析基礎設施供應商，以及支付處理商（Stripe）。僅在您日後明確確認啟動正式會籍時，方會向香港合作化驗所或健康中心提供所需資料。',
      mandatoryVoluntaryLabel: '必須提供與自願提供項目',
      mandatoryVoluntaryBody:
        '電郵地址、心儀會籍計劃及私隱同意確認為必須提供項目；姓名、年齡組別、香港地區、健康優化目標及直接促銷同意均屬純粹自願提供。',
      accessRightsLabel: '查閱及改正個人資料權利',
      accessRightsBody: `根據香港《個人資料（私隱）條例》（第 486 章），您可隨時電郵至 ${BRAND_CONFIG.privacyEmail} 要求查閱或改正您的個人資料。`,
      consentCheckboxLabel:
        '本人已閱讀並同意上述《收集個人資料聲明》（第 486 章），授權處理本人的候補名單或預留申請。',
      marketingCheckboxLabel: `選填（PDPO 第 VIA 部直接促銷）：本人同意接收來自 ${BRAND_CONFIG.nameZh} 的先導體驗更新及主動健康管理會籍優惠資訊。您可隨時電郵至 ${BRAND_CONFIG.privacyEmail} 取消訂閱。`,
    },
    faq: {
      eyebrow: '常見問題',
      title: '預留名額前需要了解的細節',
      items: [
        {
          question: '支付 HK$500 創始預留訂金後會即時發生甚麼？',
          answer:
            '您的 HK$500 訂金可鎖定香港預售創始批次的優先邀請資格，並於您日後明確確認啟動會籍時全額抵扣年度費用。結帳當日不會安排抽血、DEXA 掃描、VO₂ max 測試或臨床諮詢，亦絕不會自動扣取餘額。',
        },
        {
          question: '100% 退款保證如何運作？',
          answer: `在會籍正式啟動前，您可隨時電郵至 ${BRAND_CONFIG.supportEmail} 申請全額退還 HK$500 訂金，款項將於 ${BRAND_CONFIG.refundBusinessDays} 個工作天內退回至原付款方式。若先導計劃未能順利開展，所有訂金亦會自動全額退還。`,
        },
        {
          question: '生物標記如何實際銜接香港的訓練、膳食及復原服務據點？',
          answer:
            '有別於只提供文字提醒的應用程式，維康長壽致力為 2027 創始先導會員協調港島及九龍的合作化驗所、影像及 DEXA／VO₂ max 測試中心，並直接對接實體體能訓練、運動物理護理、專業營養膳食及桑拿水療復原空間（現正就創始批次進行合作網絡籌備及協調）。',
        },
        {
          question: '這是否屬於醫療診所或疾病診療服務？',
          answer:
            '並非醫療診所。維康長壽是專注於主動健康管理及生物標記趨勢追蹤的會員平台，所有健康優化方案均由專業臨床健康團隊審閱，僅供日常飲食、睡眠、運動及生活方式優化參考。',
        },
        {
          question: '我的個人資料如何受香港法例保障？',
          answer: `所有個人資料均嚴格按照香港《個人資料（私隱）條例》（第 486 章）處理。直接促銷資訊採取自願選擇加入機制，您可隨時電郵至 ${BRAND_CONFIG.privacyEmail} 查閱、更改或刪除資料。`,
        },
      ],
    },
    footer: {
      umaoDisclaimer:
        '只供一般健康管理及資訊參考，並不構成醫療診斷、建議或治療。',
      tdoDisclosure:
        '此為香港預售創始先導市場驗證計劃。年度會費（HK$2,880 / HK$7,800 / HK$16,800）及 HK$500 可退還訂金均不會在未經明確確認前自動扣取餘額。',
      pdpoContact: `私隱及 PDPO 查詢：${BRAND_CONFIG.privacyEmail}`,
      supportContact: `會員支援及退款申請：${BRAND_CONFIG.supportEmail}`,
      telemetryLinkLabel: '市場驗證數據儀表板',
      copyright: `© 2026 ${BRAND_CONFIG.nameZh}。香港主動健康管理及長壽優化市場驗證計劃。`,
    },
    checkoutSuccess: {
      liveBadge: '正式創始預留已確認',
      sandboxBadge: '沙盒測試驗證完成（未實際扣款）',
      pendingBadge: '正在確認付款狀態',
      unpaidBadge: '付款尚未完成',
      liveTitle: '您的 HK$500 創始預留訂金已確認',
      sandboxTitle: '已記錄沙盒模擬預留驗證',
      pendingTitle: '正在核對 Stripe 付款結果',
      unpaidTitle: '尚未偵測到已完成之付款',
      liveBody:
        '感謝您支持香港創始先導計劃。您的 HK$500 訂金將於您明確確認啟動會籍時全額抵扣所選年度計劃。',
      sandboxBody:
        '本環境目前處於沙盒測試驗證模式（未有進行任何 Stripe 實際扣款），系統已驗證完整預留及數據記錄流程。',
      pendingBody:
        '系統正在與 Stripe 核對付款確認狀態，請稍後重新整理頁面或聯絡支援團隊。',
      unpaidBody:
        '此結帳工作階段未有完成付款記錄。您可以返回主頁重試，或改為免費加入優先候補名單。',
      tierLabel: '所選年度計劃',
      amountLabel: '預留訂金金額',
      referenceLabel: '預留參考編號',
      refundNotice: `於會籍啟動前隨時透過 ${BRAND_CONFIG.supportEmail} 申請，可於 ${BRAND_CONFIG.refundBusinessDays} 個工作天內獲 100% 原路退款；未經您明確確認，絕不會自動收取任何餘額。`,
      backHomeCta: '返回主頁',
    },
    checkoutCancel: {
      badge: '已取消預留結帳',
      title: '系統未有收取任何費用',
      body: '您已於付款前取消創始訂金結帳。我們已保留您所選擇的年度計劃及推廣來源參數，您可隨時重新預留或選擇加入免費候補名單。',
      refundReminder: `提示：HK$500 創始訂金於會籍啟動前隨時可享 ${BRAND_CONFIG.refundBusinessDays} 個工作天內 100% 退款保證。`,
      backHomeCta: '返回計劃及候補名單',
    },
    telemetry: {
      title: '市場驗證數據儀表板與整合就緒狀態',
      subtitle: '即時顯示香港市場驗證漏斗數據、UTM 推廣歸因及外部憑證整合狀態。',
      backHomeCta: '返回產品主頁',
      storageDurableLabel: '持久儲存已啟用',
      storageEphemeralLabel: '非持久備援儲存警告',
      integrationsTitle: '外部系統整合就緒狀態',
      funnelTitle: '驗證漏斗事件統計',
      ratesTitle: '轉化率與驗證假設指標對比',
      localeBreakdownTitle: '語言版本事件分佈',
      tierBreakdownTitle: '會籍級別意向分佈',
      utmBreakdownTitle: 'UTM 廣告活動歸因',
      recentEventsTitle: '近期去識別化事件記錄',
      noEventsLabel: '暫未有已記錄之遙測事件。',
      piiNotice:
        '私隱保護規範：所有電郵地址、姓名及 PDPO 同意時間戳記均嚴格排除於遙測報告之外。',
      targets: {
        tierIntentCtr: 'H1 目標 >= 18.0%',
        waitlistRate: 'H2 目標 >= 6.0%',
        liveDepositRate: 'H3 目標 >= 1.5%（僅計入真實付款）',
      },
    },
  };
}
