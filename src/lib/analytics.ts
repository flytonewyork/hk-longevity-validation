'use client';

import type { Locale, TierId, UtmParams } from './types';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    va?: (...args: unknown[]) => void;
  }
}

const SESSION_STORAGE_KEY = 'vela_session_id';
const PURCHASE_TRACKED_PREFIX = 'vela_purchase_tracked:';

let memorySessionId: string | null = null;

function generateSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `vela-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') {
    if (!memorySessionId) {
      memorySessionId = generateSessionId();
    }
    return memorySessionId;
  }

  try {
    const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing && existing.trim()) {
      return existing;
    }
    const created = generateSessionId();
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, created);
    return created;
  } catch {
    if (!memorySessionId) {
      memorySessionId = generateSessionId();
    }
    return memorySessionId;
  }
}

function ensureDataLayer(): Array<Record<string, unknown>> | null {
  if (typeof window === 'undefined') return null;
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

function pushDataLayer(payload: Record<string, unknown>): void {
  const dl = ensureDataLayer();
  if (dl) {
    dl.push(payload);
  }
}

function safeFbq(...args: unknown[]): void {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    try {
      window.fbq(...args);
    } catch {
      // Ignore pixel runtime errors when blocked by browser extensions
    }
  }
}

function safeGtag(...args: unknown[]): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    try {
      window.gtag(...args);
    } catch {
      // Ignore gtag runtime errors when blocked by browser extensions
    }
  }
}

function safeVa(name: string, data?: Record<string, string | number | boolean>): void {
  if (typeof window !== 'undefined' && typeof window.va === 'function') {
    try {
      window.va('event', data ? { name, data } : { name });
    } catch {
      // Ignore Vercel Analytics runtime errors
    }
  }
}

function postClientTelemetry(payload: {
  event_name: 'page_view' | 'tier_selected';
  session_id: string;
  locale: Locale;
  tier_id?: TierId;
  page_path?: string;
  utm?: UtmParams;
  metadata?: Record<string, string | number | boolean>;
}): void {
  if (typeof window === 'undefined') return;
  const body = JSON.stringify(payload);

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([body], { type: 'application/json' });
      const queued = navigator.sendBeacon('/api/telemetry', blob);
      if (queued) return;
    }
  } catch {
    // Fall back to keepalive fetch
  }

  if (typeof fetch === 'function') {
    void fetch('/api/telemetry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {
      // Non-blocking telemetry
    });
  }
}

export function trackPageView(input: {
  locale: Locale;
  pagePath?: string;
  utm?: UtmParams;
  tierId?: TierId;
}): void {
  const sessionId = getOrCreateSessionId();
  const pagePath =
    input.pagePath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');

  pushDataLayer({
    event: 'page_view',
    locale: input.locale,
    page_path: pagePath,
    ...(input.tierId ? { tier_id: input.tierId } : {}),
    ...(input.utm && Object.keys(input.utm).length > 0 ? { utm: input.utm } : {}),
  });

  safeFbq('track', 'PageView');
  safeGtag('event', 'page_view', {
    page_path: pagePath,
    locale: input.locale,
  });

  postClientTelemetry({
    event_name: 'page_view',
    session_id: sessionId,
    locale: input.locale,
    tier_id: input.tierId,
    page_path: pagePath,
    utm: input.utm,
  });
}

export function trackTierSelected(input: {
  locale: Locale;
  tierId: TierId;
  annualPriceHkd: number;
  utm?: UtmParams;
}): void {
  const sessionId = getOrCreateSessionId();

  pushDataLayer({
    event: 'tier_selected',
    locale: input.locale,
    tier_id: input.tierId,
    value: input.annualPriceHkd,
    currency: 'HKD',
  });

  safeFbq('track', 'ViewContent', {
    content_name: input.tierId,
    content_category: 'longevity_membership',
    value: input.annualPriceHkd,
    currency: 'HKD',
  });

  safeGtag('event', 'select_item', {
    item_list_name: 'longevity_membership_tiers',
    currency: 'HKD',
    value: input.annualPriceHkd,
    items: [
      {
        item_id: input.tierId,
        item_name: input.tierId,
        price: input.annualPriceHkd,
      },
    ],
  });

  safeVa('tier_selected', {
    tier: input.tierId,
    locale: input.locale,
    annual_price_hkd: input.annualPriceHkd,
  });

  postClientTelemetry({
    event_name: 'tier_selected',
    session_id: sessionId,
    locale: input.locale,
    tier_id: input.tierId,
    page_path: typeof window !== 'undefined' ? window.location.pathname : '/',
    utm: input.utm,
    metadata: {
      annual_price_hkd: input.annualPriceHkd,
    },
  });
}

export function trackWaitlistSubmitted(input: {
  locale: Locale;
  tierId: TierId;
}): void {
  pushDataLayer({
    event: 'waitlist_submitted',
    locale: input.locale,
    tier_id: input.tierId,
  });

  safeFbq('track', 'Lead', {
    content_name: input.tierId,
    content_category: 'waitlist',
  });

  safeGtag('event', 'generate_lead', {
    tier_id: input.tierId,
    locale: input.locale,
  });

  safeVa('waitlist_submitted', {
    tier: input.tierId,
    locale: input.locale,
  });
}

export function trackCheckoutInitiated(input: {
  locale: Locale;
  tierId: TierId;
  depositAmountHkd?: number;
}): void {
  const value = input.depositAmountHkd ?? 500;

  pushDataLayer({
    event: 'checkout_initiated',
    locale: input.locale,
    tier_id: input.tierId,
    value,
    currency: 'HKD',
  });

  safeFbq('track', 'InitiateCheckout', {
    content_name: input.tierId,
    content_category: 'founding_deposit',
    value,
    currency: 'HKD',
  });

  safeGtag('event', 'begin_checkout', {
    currency: 'HKD',
    value,
    items: [
      {
        item_id: input.tierId,
        item_name: `founding_deposit_${input.tierId}`,
        price: value,
      },
    ],
  });

  safeVa('checkout_initiated', {
    tier: input.tierId,
    locale: input.locale,
    deposit_hkd: value,
  });
}

export function trackVerifiedPurchase(input: {
  stripeSessionId: string;
  tierId: TierId;
  locale: Locale;
  amountHkd?: number;
}): boolean {
  if (typeof window === 'undefined' || !input.stripeSessionId.trim()) {
    return false;
  }

  const storageKey = `${PURCHASE_TRACKED_PREFIX}${input.stripeSessionId}`;
  try {
    if (window.sessionStorage.getItem(storageKey) === '1') {
      return false;
    }
    window.sessionStorage.setItem(storageKey, '1');
  } catch {
    // Continue if sessionStorage is unavailable
  }

  const value = input.amountHkd ?? 500;

  pushDataLayer({
    event: 'deposit_completed_live',
    transaction_id: input.stripeSessionId,
    tier_id: input.tierId,
    locale: input.locale,
    value,
    currency: 'HKD',
  });

  safeFbq(
    'track',
    'Purchase',
    {
      value,
      currency: 'HKD',
      content_name: input.tierId,
      content_category: 'founding_deposit',
    },
    { eventID: input.stripeSessionId }
  );

  safeGtag('event', 'purchase', {
    transaction_id: input.stripeSessionId,
    value,
    currency: 'HKD',
    items: [
      {
        item_id: input.tierId,
        item_name: `founding_deposit_${input.tierId}`,
        price: value,
      },
    ],
  });

  safeVa('deposit_completed_live', {
    tier: input.tierId,
    locale: input.locale,
    amount_hkd: value,
  });

  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
  const adsLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL?.trim();
  if (adsId && adsLabel) {
    safeGtag('event', 'conversion', {
      send_to: `${adsId}/${adsLabel}`,
      value,
      currency: 'HKD',
      transaction_id: input.stripeSessionId,
    });
  }

  return true;
}
