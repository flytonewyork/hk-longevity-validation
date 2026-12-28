import { beforeEach, describe, expect, it } from 'vitest';
import { NextRequest } from 'next/server';
import { POST as checkoutPost } from '@/app/api/checkout/route';
import { GET as healthGet } from '@/app/api/health/route';
import { GET as reportGet } from '@/app/api/telemetry/report/route';
import { POST as telemetryPost } from '@/app/api/telemetry/route';
import { POST as waitlistPost } from '@/app/api/waitlist/route';
import { POST as webhookPost } from '@/app/api/webhooks/stripe/route';
import { resetLocalStore } from '@/lib/storage';
import {
  getStripeClient,
  getStripePaymentLinkUrl,
  isStripeLiveConfigured,
  isStripeWebhookConfigured,
} from '@/lib/stripe';

function makeJsonRequest(url: string, body: unknown): NextRequest {
  return new NextRequest(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('API Routes (Offline Lockdown & Stripe Disabled)', () => {
  beforeEach(async () => {
    await resetLocalStore();
  });

  it('GET /api/health returns 200 ok', async () => {
    const res = await healthGet();
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.ok).toBe(true);
    expect(json.service).toBe('hk-longevity-validation');
  });

  it('hard-disables all Stripe client, Payment Link, and webhook helpers', () => {
    expect(isStripeLiveConfigured()).toBe(false);
    expect(isStripeWebhookConfigured()).toBe(false);
    expect(getStripeClient()).toBeNull();
    expect(getStripePaymentLinkUrl('core', 'en')).toBeNull();
  });

  it('POST /api/checkout returns 503 CHECKOUT_DISABLED', async () => {
    const res = await checkoutPost();
    expect(res.status).toBe(503);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.error).toBe('CHECKOUT_DISABLED');
  });

  it('POST /api/webhooks/stripe returns 503 STRIPE_DISABLED', async () => {
    const res = await webhookPost();
    expect(res.status).toBe(503);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.error).toBe('STRIPE_DISABLED');
  });

  it('POST /api/waitlist returns 503 WAITLIST_DISABLED', async () => {
    const res = await waitlistPost();
    expect(res.status).toBe(503);
    const json = await res.json();
    expect(json.ok).toBe(false);
    expect(json.error).toBe('WAITLIST_DISABLED');
  });

  it('POST /api/telemetry rejects server-authoritative events and GET /api/telemetry/report reports stripe disabled', async () => {
    const badRes = await telemetryPost(
      makeJsonRequest('http://localhost:3000/api/telemetry', {
        event_name: 'deposit_completed_live',
        session_id: 'sess-1234',
        locale: 'en',
      })
    );
    expect(badRes.status).toBe(400);

    const reportRes = await reportGet();
    expect(reportRes.status).toBe(200);
    const report = await reportRes.json();
    expect(report.ok).toBe(true);
    expect(report.integrations.stripe_live).toBe(false);
    expect(report.integrations.stripe_webhook).toBe(false);
  });
});
