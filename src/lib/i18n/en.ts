import { BRAND_CONFIG } from '../../config/brand';
import type { Dictionary } from './types';

export function buildEnDictionary(): Dictionary {
  const brand = BRAND_CONFIG.nameEn;
  return {
    locale: 'en',
    meta: {
      title: `${brand} — Preventative Wellness & Longevity Membership (Hong Kong)`,
      description:
        'Proactive 70–120+ biomarker intelligence, DEXA body composition, VO₂ max fitness benchmarking, biological age tracking, and clinician-reviewed wellness action plans in Hong Kong.',
    },
    nav: {
      brandTagline: 'Hong Kong Preventative Longevity',
      pillarsLink: 'Platform',
      pricingLink: 'Plans',
      waitlistLink: 'Waitlist',
      faqLink: 'FAQ',
      telemetryLink: 'Telemetry',
      langSwitchEn: 'EN',
      langSwitchZh: '繁體中文',
    },
    hero: {
      badge: 'Hong Kong Founding Cohort · 2027 Baseline',
      headline: 'From biomarker intelligence to real physical wellness endpoints.',
      subheadline:
        'Begin 2027 with clarity — bridge 70–120+ longitudinal biomarkers, pathology panels, DEXA, and VO₂ max directly with real Hong Kong physical endpoints across performance training, physiotherapy, clinical dietetics, and thermal sauna recovery.',
      primaryCta: 'Reserve Founding Access (HK$500)',
      secondaryCta: 'Join Priority Waitlist',
      trustPoints: [
        '70–120+ pathology, metabolic, lipid & micronutrient biomarkers',
        'DEXA, VO₂ max & imaging linked to real physical wellness endpoints',
        'Performance training, physiotherapy, dietetics & sauna/cold-plunge recovery',
        '100% refundable HK$500 founding deposit • 7-business-day refund guarantee',
      ],
    },
    pillars: {
      eyebrow: 'Evidence-Informed Care + Real Physical Endpoints',
      title: 'Actionable health data bridged to real-world wellness services',
      subtitle:
        'Beyond passive app tips or behavioural nudges. We connect evidence-based biomarker and physiological analysis directly with coordinated Hong Kong training, dietetics, recovery, and wellness endpoints—now onboarding partner sites for our 2027 Founding Cohort.',
      items: [
        {
          id: 'biomarkers',
          title: 'Pathology & Biomarker Analysis',
          metric: '70–120+ Markers',
          description:
            'Track metabolic, lipid, hormone, inflammation, and micronutrient panels across Hong Kong partner laboratories so every protocol starts from objective blood data.',
        },
        {
          id: 'functional',
          title: 'DEXA, VO₂ Max & Imaging',
          metric: 'Physiological Baseline',
          description:
            'Quantify lean muscle mass, visceral fat, bone mineral density, and peak aerobic capacity—translating physiological testing into measurable training and nutrition targets.',
        },
        {
          id: 'bioage',
          title: 'Real Physical Wellness Endpoints',
          metric: 'Training · Diet · Sauna',
          description:
            'Connect your data directly with real-world sessions—high-end strength and conditioning, physiotherapy, clinical dietetics, and thermal sauna, cold-plunge, or spa recovery spaces.',
        },
        {
          id: 'action_plan',
          title: 'Integrated Management Protocols',
          metric: 'Beyond Passive Advice',
          description:
            'Clinician-reviewed wellness protocols that coordinate biomarker re-testing, nutrition, performance training, and recovery endpoints across one unified roadmap as our HK partner network onboards.',
        },
      ],
    },
    pricing: {
      eyebrow: 'Annual Membership Tiers',
      title: 'Transparent Hong Kong annual plans',
      subtitle:
        'Opening 2027 with clarity — choose your preferred tier and reserve founding-member onboarding with a 100% refundable HK$500 deposit (no automatic balance charge, 7-business-day refund guarantee).',
      perYear: '/ year',
      selectPlanCta: 'Select This Plan',
      selectedLabel: 'Selected Plan',
      biomarkersLabel: 'Biomarker Cadence',
      functionalLabel: 'Functional Testing',
      actionPlanLabel: 'Wellness Guidance',
      remainingAfterDepositLabel: 'Remaining balance upon cohort activation',
      depositNote:
        'Founding deposit: HK$500 today (credited in full toward your annual plan only when you confirm activation).',
    },
    reservation: {
      eyebrow: 'Founding Cohort · 2027 Baseline',
      title: 'Lock in priority onboarding with a HK$500 refundable deposit',
      subtitle:
        'Opening 2027 with clarity — reserve founding-member onboarding with a 100% refundable HK$500 deposit and receive first-wave scheduling invitations when Hong Kong partner slots open.',
      selectedTierLabel: 'Selected Annual Plan',
      depositAmountLabel: 'Refundable Deposit Today',
      remainingBalanceLabel: 'Remaining Plan Balance (Not Charged Today)',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.hk',
      submitCta: 'Proceed to HK$500 Refundable Deposit',
      submittingCta: 'Preparing Reservation…',
      sandboxBadge: 'Sandbox Dry-Run Mode (No Live Charge)',
      sandboxNotice:
        'Live payment keys are not currently configured on this deployment. Submitting will record a sandbox dry-run verification without charging your card.',
      earlyAccessTitle: 'Pre-Launch Early-Access & Refund Disclosures',
      earlyAccessBullets: [
        'Pre-launch founding cohort: No immediate blood draw, DEXA scan, VO₂ max test, or clinical consultation is delivered at checkout.',
        'HK$500 reservation credit: Your HK$500 deposit is credited in full toward your chosen annual membership upon cohort activation.',
        'No automatic balance charge: Paying HK$500 today never authorizes automatic billing of the remaining annual balance; balance payment happens only after your explicit activation confirmation.',
        `100% refund within ${BRAND_CONFIG.refundBusinessDays} business days: Email ${BRAND_CONFIG.supportEmail} anytime prior to activation for a full refund to your original payment method (or automatic refund if the cohort does not proceed).`,
      ],
      errorConsentRequired:
        'Please confirm the Personal Information Collection Statement (PDPO) consent box before proceeding.',
      errorGeneric: 'Unable to initiate reservation right now. Please try again.',
    },
    waitlist: {
      eyebrow: 'Priority Waitlist & Eligibility',
      title: 'Prefer to join the waitlist without a deposit?',
      subtitle:
        'Share your preferred tier and wellness focus to receive Hong Kong founding-cohort updates and launch scheduling.',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.hk',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Optional (e.g., Alex Chan)',
      ageBandLabel: 'Age Band',
      ageBandPlaceholder: 'Select age band (optional)',
      preferredTierLabel: 'Preferred Membership Tier',
      districtLabel: 'Hong Kong District',
      districtPlaceholder: 'Select district (optional)',
      districtOptions: [
        'Central & Western',
        'Wan Chai',
        'Eastern',
        'Southern',
        'Yau Tsim Mong',
        'Sham Shui Po',
        'Kowloon City',
        'Wong Tai Sin',
        'Kwun Tong',
        'Sha Tin',
        'Sai Kung',
        'Tsuen Wan',
        'Tuen Mun',
        'Yuen Long',
        'Tai Po',
        'North',
        'Kwai Tsing',
        'Islands',
      ],
      wellnessGoalLabel: 'Primary Wellness Focus',
      wellnessGoalPlaceholder:
        'Optional (e.g., energy optimization, VO₂ max fitness, body composition, sleep recovery)',
      mandatoryTag: 'Required',
      optionalTag: 'Optional',
      submitCta: 'Join Priority Waitlist',
      submittingCta: 'Submitting…',
      successTitle: 'You are on the Founding Cohort Waitlist',
      successBody:
        'Thank you for registering your interest. We have recorded your preferred tier and will contact you as Hong Kong onboarding waves open.',
      errorConsentRequired:
        'Please tick the mandatory PDPO consent checkbox before submitting.',
      errorGeneric: 'Unable to submit your waitlist request. Please check your details and try again.',
    },
    pdpo: {
      title: 'Personal Information Collection Statement (PDPO Cap. 486)',
      purposesLabel: 'Purposes of Collection',
      purposesBody:
        'To evaluate early-access cohort eligibility, manage waitlist and reservation requests, process refundable HK$500 deposits via our payment processor, and conduct internal anonymized market-validation analytics.',
      transfereesLabel: 'Classes of Transferees',
      transfereesBody:
        'Authorized VelaHealth HK personnel, cloud and analytics infrastructure providers, and payment processors (Stripe). Data is shared with Hong Kong partner laboratories or wellness centres only if and when you explicitly activate a membership.',
      mandatoryVoluntaryLabel: 'Mandatory vs. Voluntary Data',
      mandatoryVoluntaryBody:
        'Email address, preferred membership tier, and PDPO consent are mandatory to register or reserve. Full name, age band, Hong Kong district, wellness goals, and marketing opt-in are strictly voluntary.',
      accessRightsLabel: 'Data Access & Correction Rights',
      accessRightsBody: `Under the Personal Data (Privacy) Ordinance (Cap. 486), you may request access to or correction of your personal data at any time by emailing ${BRAND_CONFIG.privacyEmail}.`,
      consentCheckboxLabel:
        'I have read and agree to the Personal Information Collection Statement (PDPO Cap. 486) above for processing my waitlist or reservation request.',
      marketingCheckboxLabel: `Optional (PDPO Part VIA Direct Marketing): I would like to receive early-access cohort updates and preventative wellness membership offers from ${BRAND_CONFIG.nameEn}. You may unsubscribe anytime via ${BRAND_CONFIG.privacyEmail}.`,
    },
    faq: {
      eyebrow: 'Frequently Asked Questions',
      title: 'Clear answers before you reserve',
      items: [
        {
          question: 'What happens immediately after I pay the HK$500 founding deposit?',
          answer:
            'Your HK$500 deposit secures priority onboarding in our Hong Kong pre-launch founding cohort and is credited in full toward your chosen annual membership upon activation. No blood draw, DEXA scan, VO₂ max test, or consultation is scheduled at checkout, and no remaining balance is charged automatically.',
        },
        {
          question: 'How does the 100% refund policy work?',
          answer: `You may request a full HK$500 refund anytime before your membership activates by emailing ${BRAND_CONFIG.supportEmail}. Refunds are returned to your original payment method within ${BRAND_CONFIG.refundBusinessDays} business days. If the founding cohort does not proceed, deposits are refunded automatically.`,
        },
        {
          question: 'How do biomarkers connect with real training, dietetics, and recovery endpoints in Hong Kong?',
          answer:
            'Unlike passive habit apps that stop at general tips, VelaHealth HK coordinates partner pathology labs, imaging, and DEXA/VO₂ max testing directly with physical wellness endpoints—including high-end exercise training, physiotherapy, clinical dietetics, and thermal sauna/recovery spaces across Hong Kong Island and Kowloon as our 2027 Founding Cohort partner network onboards.',
        },
        {
          question: 'Is this a medical clinic or diagnostic service?',
          answer:
            'No. VelaHealth HK is a preventative wellness optimization and biomarker tracking membership. All wellness action plans are reviewed by our institutional clinical wellness team for general lifestyle, nutrition, sleep, and fitness guidance only.',
        },
        {
          question: 'How is my personal data protected under Hong Kong law?',
          answer: `All personal data is handled in accordance with the Hong Kong Personal Data (Privacy) Ordinance (Cap. 486). Direct marketing communications are strictly opt-in, and you can request access, correction, or deletion anytime at ${BRAND_CONFIG.privacyEmail}.`,
        },
      ],
    },
    footer: {
      umaoDisclaimer:
        'For general wellness and informational purposes only; not a substitute for professional medical diagnosis, advice, or treatment.',
      tdoDisclosure:
        'Pre-launch founding-cohort validation offer. Annual prices (HK$2,880 / HK$7,800 / HK$16,800) and HK$500 refundable deposit exclude automatic balance billing prior to explicit activation.',
      pdpoContact: `Privacy & PDPO Inquiries: ${BRAND_CONFIG.privacyEmail}`,
      supportContact: `Member Support & Refunds: ${BRAND_CONFIG.supportEmail}`,
      telemetryLinkLabel: 'Validation Telemetry Dashboard',
      copyright: `© 2026 ${BRAND_CONFIG.nameEn}. Hong Kong Preventative Health & Longevity Validation.`,
    },
    checkoutSuccess: {
      liveBadge: 'Live Reservation Confirmed',
      sandboxBadge: 'Sandbox Dry-Run Verification (No Payment Charged)',
      pendingBadge: 'Payment Verification Pending',
      unpaidBadge: 'Payment Not Completed',
      liveTitle: 'Your HK$500 Founding Deposit is Confirmed',
      sandboxTitle: 'Sandbox Dry-Run Reservation Recorded',
      pendingTitle: 'Checking Reservation Payment Status',
      unpaidTitle: 'Reservation Payment Not Yet Completed',
      liveBody:
        'Thank you for reserving priority founding-cohort access. Your HK$500 deposit will be credited in full toward your selected annual plan upon your explicit activation confirmation.',
      sandboxBody:
        'This environment is running in explicit sandbox dry-run mode (no Stripe charge was processed). The full reservation flow and telemetry pipeline have been verified.',
      pendingBody:
        'We are confirming your Stripe Checkout payment status. Please refresh in a few moments or contact support if needed.',
      unpaidBody:
        'No completed payment was detected for this checkout session. You may return to the landing page to retry or join the free waitlist.',
      tierLabel: 'Selected Plan',
      amountLabel: 'Reservation Deposit',
      referenceLabel: 'Reference ID',
      refundNotice: `100% refundable within ${BRAND_CONFIG.refundBusinessDays} business days via ${BRAND_CONFIG.supportEmail}. No automatic balance charge will ever occur without your explicit confirmation.`,
      backHomeCta: 'Return to Overview',
    },
    checkoutCancel: {
      badge: 'Checkout Cancelled',
      title: 'No charge was made',
      body: 'You cancelled the founding-deposit checkout before payment. Your selected tier and campaign parameters have been preserved if you wish to continue or join the waitlist instead.',
      refundReminder: `Whenever you are ready, the HK$500 deposit remains 100% refundable within ${BRAND_CONFIG.refundBusinessDays} business days prior to activation.`,
      backHomeCta: 'Return to Plans & Waitlist',
    },
    telemetry: {
      title: 'Market-Validation Telemetry & Integration Readiness',
      subtitle:
        'Live funnel performance, UTM attribution, and credential readiness for Hong Kong validation.',
      backHomeCta: 'Back to Landing Page',
      storageDurableLabel: 'Durable Storage Active',
      storageEphemeralLabel: 'Ephemeral Fallback Storage Warning',
      integrationsTitle: 'Integration Readiness Matrix',
      funnelTitle: 'Validation Funnel Counts',
      ratesTitle: 'Conversion Rates vs. Hypotheses',
      localeBreakdownTitle: 'Events by Locale',
      tierBreakdownTitle: 'Tier Interest Distribution',
      utmBreakdownTitle: 'UTM Campaign Attribution',
      recentEventsTitle: 'Recent Sanitized Events',
      noEventsLabel: 'No telemetry events recorded yet.',
      piiNotice:
        'Privacy guardrail: Email addresses, names, and PDPO consent timestamps are strictly excluded from telemetry reports.',
      targets: {
        tierIntentCtr: 'H1 Target >= 18.0%',
        waitlistRate: 'H2 Target >= 6.0%',
        liveDepositRate: 'H3 Target >= 1.5% (Live Only)',
      },
    },
  };
}
