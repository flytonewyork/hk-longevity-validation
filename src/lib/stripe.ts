import Stripe from 'stripe';

let cachedKey: string | null = null;
let cachedClient: Stripe | null = null;

export function isStripeLiveConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim());
}

export function isStripeWebhookConfigured(): boolean {
  return Boolean(
    process.env.STRIPE_SECRET_KEY?.trim() && process.env.STRIPE_WEBHOOK_SECRET?.trim()
  );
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
