import Stripe from 'stripe';
import type { Locale, TierId } from './types';

let cachedKey: string | null = null;
let cachedClient: Stripe | null = null;

export function getStripePaymentLinkUrl(tierId: TierId, locale: Locale): string | null {
  const tierKey = tierId.toUpperCase();
  const localeKey = locale === 'zh-HK' ? 'ZH' : 'EN';
  const candidates = [
    process.env[`STRIPE_PAYMENT_LINK_${tierKey}_${localeKey}`]?.trim(),
    process.env[`STRIPE_PAYMENT_LINK_${tierKey}`]?.trim(),
    process.env.STRIPE_PAYMENT_LINK_URL?.trim(),
  ];
  for (const url of candidates) {
    if (url && /^https:\/\//i.test(url)) {
      return url;
    }
  }
  return null;
}

export function hasAnyStripePaymentLink(): boolean {
  return Boolean(
    process.env.STRIPE_PAYMENT_LINK_URL?.trim() ||
      process.env.STRIPE_PAYMENT_LINK_ESSENTIAL?.trim() ||
      process.env.STRIPE_PAYMENT_LINK_CORE?.trim() ||
      process.env.STRIPE_PAYMENT_LINK_EXECUTIVE?.trim() ||
      process.env.STRIPE_PAYMENT_LINK_ESSENTIAL_EN?.trim() ||
      process.env.STRIPE_PAYMENT_LINK_CORE_EN?.trim() ||
      process.env.STRIPE_PAYMENT_LINK_EXECUTIVE_EN?.trim() ||
      process.env.STRIPE_PAYMENT_LINK_ESSENTIAL_ZH?.trim() ||
      process.env.STRIPE_PAYMENT_LINK_CORE_ZH?.trim() ||
      process.env.STRIPE_PAYMENT_LINK_EXECUTIVE_ZH?.trim()
  );
}

export function isStripeLiveConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim() || hasAnyStripePaymentLink());
}

export function isStripeWebhookConfigured(): boolean {
  return Boolean(process.env.STRIPE_WEBHOOK_SECRET?.trim());
}

export function getStripeClient(): Stripe | null {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secretKey) {
    return null;
  }

  if (cachedClient && cachedKey === secretKey) {
    return cachedClient;
  }

  cachedKey = secretKey;
  cachedClient = new Stripe(secretKey);
  return cachedClient;
}

export function sanitizeStripeMetadata(
  input: Record<string, string | number | boolean | undefined | null>
): Record<string, string> {
  const sanitized: Record<string, string> = {};

  for (const [rawKey, rawValue] of Object.entries(input)) {
    if (rawValue === undefined || rawValue === null) {
      continue;
    }
    const key = rawKey.trim().slice(0, 40);
    const value = String(rawValue).trim();
    if (!key || !value) {
      continue;
    }
    sanitized[key] = value.slice(0, 500);
  }

  return sanitized;
}
