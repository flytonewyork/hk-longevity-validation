import type { Locale } from '../types';

export interface PillarCopy {
  id: 'biomarkers' | 'functional' | 'bioage' | 'action_plan';
  title: string;
  metric: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Dictionary {
  locale: Locale;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brandTagline: string;
    pillarsLink: string;
    pricingLink: string;
    waitlistLink: string;
    faqLink: string;
    telemetryLink: string;
    langSwitchEn: string;
    langSwitchZh: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    trustPoints: string[];
  };
  pillars: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: PillarCopy[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    perYear: string;
    selectPlanCta: string;
    selectedLabel: string;
    biomarkersLabel: string;
    functionalLabel: string;
    actionPlanLabel: string;
    remainingAfterDepositLabel: string;
    depositNote: string;
  };
  reservation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    selectedTierLabel: string;
    depositAmountLabel: string;
    remainingBalanceLabel: string;
    emailLabel: string;
    emailPlaceholder: string;
    submitCta: string;
    submittingCta: string;
    sandboxBadge: string;
    sandboxNotice: string;
    earlyAccessTitle: string;
    earlyAccessBullets: string[];
    errorConsentRequired: string;
    errorGeneric: string;
  };
  waitlist: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    ageBandLabel: string;
    ageBandPlaceholder: string;
    preferredTierLabel: string;
    districtLabel: string;
    districtPlaceholder: string;
    districtOptions: string[];
    wellnessGoalLabel: string;
    wellnessGoalPlaceholder: string;
    mandatoryTag: string;
    optionalTag: string;
    submitCta: string;
    submittingCta: string;
    successTitle: string;
    successBody: string;
    errorConsentRequired: string;
    errorGeneric: string;
  };
  pdpo: {
    title: string;
    purposesLabel: string;
    purposesBody: string;
    transfereesLabel: string;
    transfereesBody: string;
    mandatoryVoluntaryLabel: string;
    mandatoryVoluntaryBody: string;
    accessRightsLabel: string;
    accessRightsBody: string;
    consentCheckboxLabel: string;
    marketingCheckboxLabel: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  footer: {
    umaoDisclaimer: string;
    tdoDisclosure: string;
    pdpoContact: string;
    supportContact: string;
    telemetryLinkLabel: string;
    copyright: string;
  };
  checkoutSuccess: {
    liveBadge: string;
    sandboxBadge: string;
    pendingBadge: string;
    unpaidBadge: string;
    liveTitle: string;
    sandboxTitle: string;
    pendingTitle: string;
    unpaidTitle: string;
    liveBody: string;
    sandboxBody: string;
    pendingBody: string;
    unpaidBody: string;
    tierLabel: string;
    amountLabel: string;
    referenceLabel: string;
    refundNotice: string;
    backHomeCta: string;
  };
  checkoutCancel: {
    badge: string;
    title: string;
    body: string;
    refundReminder: string;
    backHomeCta: string;
  };
  telemetry: {
    title: string;
    subtitle: string;
    backHomeCta: string;
    storageDurableLabel: string;
    storageEphemeralLabel: string;
    integrationsTitle: string;
    funnelTitle: string;
    ratesTitle: string;
    localeBreakdownTitle: string;
    tierBreakdownTitle: string;
    utmBreakdownTitle: string;
    recentEventsTitle: string;
    noEventsLabel: string;
    piiNotice: string;
    targets: {
      tierIntentCtr: string;
      waitlistRate: string;
      liveDepositRate: string;
    };
  };
}
