export const DEPOSIT_AMOUNT_HKD = 500;
export const DEPOSIT_AMOUNT_CENTS = 50000;
export const PDPO_POLICY_VERSION = '2026-12-v1';
export const REFUND_BUSINESS_DAYS = 7;

export interface BrandConfig {
  nameEn: string;
  nameZh: string;
  siteUrl: string;
  privacyEmail: string;
  supportEmail: string;
  depositAmountHkd: number;
  depositAmountCents: number;
  pdpoPolicyVersion: string;
  refundBusinessDays: number;
}

export function getBrandConfig(): BrandConfig {
  return {
    nameEn: process.env.NEXT_PUBLIC_BRAND_NAME_EN?.trim() || 'Baseline',
    nameZh: process.env.NEXT_PUBLIC_BRAND_NAME_ZH?.trim() || '基準',
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'http://localhost:3000',
    privacyEmail: process.env.NEXT_PUBLIC_PRIVACY_EMAIL?.trim() || 'privacy@baseline.hk',
    supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || 'support@baseline.hk',
    depositAmountHkd: DEPOSIT_AMOUNT_HKD,
    depositAmountCents: DEPOSIT_AMOUNT_CENTS,
    pdpoPolicyVersion: PDPO_POLICY_VERSION,
    refundBusinessDays: REFUND_BUSINESS_DAYS,
  };
}

export const BRAND_CONFIG: BrandConfig = getBrandConfig();
