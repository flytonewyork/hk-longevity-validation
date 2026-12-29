import type Stripe from 'stripe';
import type { Locale, TierId } from './types';

export function getStripePaymentLinkUrl(tierId: TierId, locale: Locale): string | null {
  void tierId;
  void locale;
  return null;
}

export function hasAnyStripePaymentLink(): boolean {
  return false;
}

export function isStripeLiveConfigured(): boolean {
  return false;
}

export function isStripeWebhookConfigured(): boolean {
  return false;
}

export function getStripeClient(): Stripe | null {
  return null;
}

export function sanitizeStripeMetadata(
  input: Record<string, string | number | boolean | undefined | null>
): Record<string, string> {
  const sanitized: Record<string, string> = {};
  for (const [rawKey, rawValue] of Object.entries(input)) {
    if (rawValue === undefined || rawValue === null) continue;
    const key = rawKey.trim().slice(0, 40);
    const value = String(rawValue).trim();
    if (!key || !value) continue;
    sanitized[key] = value.slice(0, 500);
  }
  return sanitized;
}
