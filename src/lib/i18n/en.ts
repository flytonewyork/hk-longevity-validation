import { BRAND_CONFIG } from '../../config/brand';
import type { Dictionary } from './types';

export function buildEnDictionary(): Dictionary {
  const brand = BRAND_CONFIG.nameEn;
  return {
    locale: 'en',
    meta: {
      title: `${brand} — Your biology, on a 180-day cadence.`,
      description:
        'Comprehensive blood assays, DEXA, and VO₂ max in Hong Kong. Measured properly twice a year, distilled into one page for you and your coach.',
    },
    nav: {
      brandTagline: 'Hong Kong',
      pillarsLink: 'Method',
      pricingLink: 'Assays',
      waitlistLink: 'Waitlist',
      faqLink: 'Details',
      telemetryLink: 'Telemetry',
      langSwitchEn: 'EN',
      langSwitchZh: '繁體中文',
    },
    hero: {
      badge: 'Batch 01 · Hong Kong',
      headline: 'Your biology, on a 180-day cadence.',
      subheadline:
        'Comprehensive blood assays, DEXA, and VO₂ max in Hong Kong. Measured properly twice a year, distilled into one page for you and your coach.',
      primaryCta: 'Reserve Batch 01 — HK$500',
      secondaryCta: 'Join the waitlist',
      trustPoints: [
        '70–120+ venous blood markers including ApoB, Lp(a), fasting insulin, and ferritin',
        'Axial DEXA visceral fat mass in grams, bone density, and breath-by-breath VO₂ max',
        'One-page coach plan built directly for how you train, eat, and recover in Hong Kong',
        '100% refundable HK$500 Batch 01 deposit · 7-business-day refund guarantee',
      ],
    },
    pillars: {
      eyebrow: '01 — Method',
      title: 'Assayed in the lab. Built for how you train.',
      subtitle:
        'One blood panel a year is a static snapshot, and a wrist strap is an optical estimate. Sampling your chemistry, body composition, and aerobic ceiling on a 180-day cadence turns physiology into a calm, closed loop.',
      items: [
        {
          id: 'biomarkers',
          title: 'Baseline',
          metric: '70–120+ venous markers',
          description:
            'Establish where you actually stand across ApoB, Lp(a), fasting insulin, hs-CRP, ferritin, thyroid, and hormones at accredited Hong Kong laboratories.',
        },
        {
          id: 'functional',
          title: 'Assay',
          metric: 'Axial DEXA · VO₂ max',
          description:
            'Quantify visceral adipose mass in grams, left-right lean symmetry, axial bone density, and your true Zone 2 wattage ceiling.',
        },
        {
          id: 'bioage',
          title: 'Cadence',
          metric: 'Every 180 days',
          description:
            'Re-assay twice a year so every training block and nutrition adjustment is measured against real longitudinal movement—distilled onto one clear page.',
        },
        {
          id: 'action_plan',
          title: 'Hong Kong + 14 min north',
          metric: '73 HK + 40 GBA partners',
          description:
            'Run 100% onshore in Hong Kong under PDPO custody, with optional single-Saturday access 14 minutes from West Kowloon to JCI-standard 3T MRI and thermal recovery.',
        },
      ],
    },
    pricing: {
      eyebrow: '02 — Membership cadence',
      title: 'Three cadences. Clear annual pricing.',
      subtitle:
        'Choose an annual, 180-day, or 90-day assay cadence. Reserve Batch 01 priority scheduling today with a refundable HK$500 deposit—credited in full upon activation, with no automatic balance charge.',
      perYear: '/ yr',
      selectPlanCta: 'Select This Plan',
      selectedLabel: 'Selected cadence',
      biomarkersLabel: 'Venous assay',
      functionalLabel: 'DEXA & VO₂ max',
      actionPlanLabel: 'Coach plan',
      remainingAfterDepositLabel: 'Balance upon Batch 01 activation',
      depositNote:
        'HK$500 refundable deposit today, credited in full toward your annual cadence only upon your explicit confirmation.',
    },
    reservation: {
      eyebrow: '03 — Batch 01 reservation',
      title: 'Reserve your 2027 cadence with a refundable HK$500 deposit.',
      subtitle:
        'Hold priority Batch 01 scheduling across our Hong Kong partner laboratories and ergometry spaces, fully refundable within 7 business days anytime prior to activation.',
      selectedTierLabel: 'Selected assay cadence',
      depositAmountLabel: 'Refundable deposit today',
      remainingBalanceLabel: 'Balance on activation (not charged today)',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@example.hk',
      submitCta: 'Reserve Batch 01 — HK$500 refundable',
      submittingCta: 'Preparing reservation…',
      sandboxBadge: 'Sandbox dry-run mode (no live charge)',
      sandboxNotice:
        'Live payment keys are not configured on this deployment. Submitting runs a sandbox dry-run check without charging a card.',
      earlyAccessTitle: 'Pre-Launch Early-Access & Refund Disclosures',
      earlyAccessBullets: [
        'Pre-launch founding cohort (Batch 01): No immediate blood draw, DEXA scan, VO₂ max session, or consultation is delivered at checkout.',
        'HK$500 reservation credit: Your HK$500 deposit is credited in full toward your chosen annual cadence upon cohort activation.',
        'No automatic balance charge: Paying HK$500 today never authorizes automatic billing of the remaining annual balance; balance settlement occurs only after your explicit activation confirmation.',
        `100% refund within ${BRAND_CONFIG.refundBusinessDays} business days: Email ${BRAND_CONFIG.supportEmail} anytime prior to activation for a full refund to your original payment method (or automatic refund if Batch 01 does not proceed).`,
      ],
      errorConsentRequired:
        'Please confirm the Personal Information Collection Statement (PDPO) consent box before proceeding.',
      errorGeneric: 'Unable to initiate reservation right now. Please try again.',
    },
    waitlist: {
      eyebrow: 'Waitlist without deposit',
      title: 'Prefer to join the waitlist first?',
      subtitle:
        'Leave your email and preferred cadence to receive Hong Kong Batch 01 scheduling updates.',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@example.hk',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'Optional (e.g., Alex Chan)',
      ageBandLabel: 'Age band',
      ageBandPlaceholder: 'Optional',
      preferredTierLabel: 'Preferred cadence',
      districtLabel: 'Hong Kong district',
      districtPlaceholder: 'Optional',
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
      wellnessGoalLabel: 'Training or health focus',
      wellnessGoalPlaceholder: 'e.g. VO₂ max, visceral fat, ApoB',
      mandatoryTag: 'Required',
      optionalTag: 'Optional',
      submitCta: 'Join the waitlist',
      submittingCta: 'Saving…',
      successTitle: 'You are on the Batch 01 waitlist',
      successBody:
        'We have recorded your preferred cadence and will write as Hong Kong Batch 01 laboratory and DEXA windows open.',
      errorConsentRequired:
        'Please tick the mandatory PDPO consent checkbox before submitting.',
      errorGeneric: 'Unable to submit your waitlist request. Please check your details and try again.',
    },
    pdpo: {
      title: 'Personal Information Collection Statement (PDPO Cap. 486)',
      purposesLabel: 'Purposes of Collection',
      purposesBody:
        'To administer Batch 01 early-access allocations, manage waitlist and reservation requests, process refundable HK$500 deposits via our payment processor, and compile anonymized demand metrics.',
      transfereesLabel: 'Classes of Transferees',
      transfereesBody:
        `Authorized ${brand} personnel, onshore cloud infrastructure providers, and payment processors (Stripe). Data is shared with Hong Kong partner laboratories or testing centres only if and when you explicitly activate an annual membership.`,
      mandatoryVoluntaryLabel: 'Mandatory vs. Voluntary Data',
      mandatoryVoluntaryBody:
        'Email address, preferred cadence, and PDPO consent are mandatory to register or reserve. Full name, age band, Hong Kong district, training focus, and marketing opt-in are strictly voluntary.',
      accessRightsLabel: 'Data Access & Correction Rights',
      accessRightsBody: `Under the Personal Data (Privacy) Ordinance (Cap. 486), you may request access to or correction of your personal data at any time by emailing ${BRAND_CONFIG.privacyEmail}.`,
      consentCheckboxLabel:
        'I have read and agree to the Personal Information Collection Statement (PDPO Cap. 486) above for processing my waitlist or reservation request.',
      marketingCheckboxLabel: `Optional (PDPO Part VIA Direct Marketing): I agree to receive Batch 01 scheduling updates and membership invitations from ${BRAND_CONFIG.nameEn}. Unsubscribe anytime via ${BRAND_CONFIG.privacyEmail}.`,
    },
    faq: {
      eyebrow: 'Operational details',
      title: 'Clear terms before you reserve.',
      items: [
        {
          question: 'What happens immediately after I pay the HK$500 Batch 01 deposit?',
          answer:
            'Your HK$500 deposit holds priority Batch 01 scheduling in Hong Kong and credits in full toward your chosen annual cadence upon activation. No blood draw, DEXA scan, VO₂ max session, or consultation takes place at checkout, and no remaining balance is ever billed automatically.',
        },
        {
          question: 'How does the 7-business-day 100% refund policy work?',
          answer: `Email ${BRAND_CONFIG.supportEmail} anytime prior to activating your annual membership for a 100% HK$500 refund returned to your original payment method within ${BRAND_CONFIG.refundBusinessDays} business days. If Batch 01 does not proceed, all deposits refund automatically.`,
        },
        {
          question: `How is ${brand} different from AI longevity apps and annual checkups?`,
          answer:
            `${brand} pairs biannual or quarterly venous assays, axial DEXA, and breath-by-breath VO₂ max testing in Hong Kong with a single clear page built for you and your coach—connected across 73 Hong Kong and 40 Greater Bay partner spaces.`,
        },
        {
          question: `Is ${brand} a medical clinic?`,
          answer:
            `No. ${brand} is a non-diagnostic physiological measurement and proactive wellness membership. All 180-day plans are reviewed by our clinical wellness team strictly for general training, nutrition, sleep, and recovery optimization.`,
        },
        {
          question: 'How is my personal data protected under Hong Kong PDPO (Cap. 486)?',
          answer: `All core records remain onshore in Hong Kong under Personal Data (Privacy) Ordinance (Cap. 486) custody. Optional 14-minute cross-border imaging routing occurs strictly upon separate affirmative opt-in. Request access, correction, or deletion anytime via ${BRAND_CONFIG.privacyEmail}.`,
        },
      ],
    },
    footer: {
      umaoDisclaimer:
        'For general wellness and informational purposes only; not a substitute for professional medical diagnosis, advice, or treatment.',
      tdoDisclosure:
        'Pre-launch Batch 01 founding allocation. Annual fees (HK$2,880 / HK$7,800 / HK$16,800) and HK$500 refundable deposit exclude automatic balance billing prior to explicit activation.',
      pdpoContact: `Privacy & PDPO (Cap. 486): ${BRAND_CONFIG.privacyEmail}`,
      supportContact: `Support & Refunds: ${BRAND_CONFIG.supportEmail}`,
      telemetryLinkLabel: 'Funnel telemetry',
      copyright: `© 2026 ${BRAND_CONFIG.nameEn} (${BRAND_CONFIG.nameZh}) · Hong Kong.`,
    },
    checkoutSuccess: {
      liveBadge: 'Batch 01 reservation confirmed',
      sandboxBadge: 'Sandbox dry-run verification (no payment charged)',
      pendingBadge: 'Verifying payment',
      unpaidBadge: 'Payment not completed',
      liveTitle: 'Your HK$500 Batch 01 deposit is confirmed.',
      sandboxTitle: 'Sandbox dry-run reservation recorded.',
      pendingTitle: 'Confirming Stripe settlement.',
      unpaidTitle: 'Reservation payment not yet completed.',
      liveBody:
        'Your priority Batch 01 allocation in Hong Kong is held. Your HK$500 deposit credits in full toward your selected annual cadence only upon your explicit confirmation.',
      sandboxBody:
        'This deployment is running in sandbox dry-run mode (no live Stripe charge processed). The reservation flow and funnel telemetry have been verified.',
      pendingBody:
        'Confirming your Stripe Checkout settlement status. Please refresh shortly or write to support if needed.',
      unpaidBody:
        'No settled payment was detected for this session. Return to the overview to retry or join the waitlist without a deposit.',
      tierLabel: 'Selected cadence',
      amountLabel: 'Refundable deposit',
      referenceLabel: 'Reference',
      refundNotice: `100% refundable within ${BRAND_CONFIG.refundBusinessDays} business days via ${BRAND_CONFIG.supportEmail}. Zero automatic balance billing without your explicit confirmation.`,
      backHomeCta: 'Return to overview',
    },
    checkoutCancel: {
      badge: 'Checkout cancelled',
      title: 'No charge was processed.',
      body: 'You exited checkout prior to payment. Your selected cadence remains preserved if you would like to resume or join the waitlist instead.',
      refundReminder: `The HK$500 Batch 01 deposit carries a ${BRAND_CONFIG.refundBusinessDays}-business-day 100% refund guarantee anytime before activation.`,
      backHomeCta: 'Return to overview',
    },
    telemetry: {
      title: 'Funnel telemetry & integration status',
      subtitle: 'Sanitized Batch 01 conversion funnel, UTM attribution, and integration readiness.',
      backHomeCta: 'Back to overview',
      storageDurableLabel: 'Durable storage active',
      storageEphemeralLabel: 'Ephemeral fallback storage warning',
      integrationsTitle: 'Integration readiness',
      funnelTitle: 'Funnel counts',
      ratesTitle: 'Conversion rates vs. targets',
      localeBreakdownTitle: 'Events by locale',
      tierBreakdownTitle: 'Cadence distribution',
      utmBreakdownTitle: 'UTM campaign attribution',
      recentEventsTitle: 'Recent sanitized events',
      noEventsLabel: 'No events recorded yet.',
      piiNotice:
        'PDPO guardrail: Email addresses, names, and consent timestamps are excluded from telemetry reports.',
      targets: {
        tierIntentCtr: 'H1 target >= 18.0%',
        waitlistRate: 'H2 target >= 6.0%',
        liveDepositRate: 'H3 target >= 1.5% (live)',
      },
    },
  };
}
