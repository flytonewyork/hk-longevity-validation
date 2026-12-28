import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { NextRequest } from 'next/server';
import type Stripe from 'stripe';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { GET as getCheckoutStatus } from '@/app/api/checkout/status/route';
import { POST as postCheckout } from '@/app/api/checkout/route';
import { GET as getHealth } from '@/app/api/health/route';
import { GET as getTelemetryReport } from '@/app/api/telemetry/report/route';
import { POST as postTelemetry } from '@/app/api/telemetry/route';
import { POST as postWaitlist } from '@/app/api/waitlist/route';
import { POST as postStripeWebhook } from '@/app/api/webhooks/stripe/route';
import { getReservationByStripeSession, resetLocalStore } from '@/lib/storage';
import * as stripeModule from '@/lib/stripe';

function makeJsonRequest(url: string, method: string, body: unknown, headers: Record<string, string> = {}) {
  return new NextRequest(url, {
    method,
    headers: {
      'content-type': 'application/json',
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('API Routes, PDPO Validation, Stripe Checkout & Telemetry Integrity', () => {
  let tempRootDir: string;
  let cwdSpy: ReturnType<typeof vi.spyOn>;

  const savedEnv = {
    VERCEL: process.env.VERCEL,
    KV_REST_API_URL: process.env.KV_REST_API_URL,
    KV_REST_API_TOKEN: process.env.KV_REST_API_TOKEN,
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
    STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
  };

  beforeAll(() => {
    tempRootDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hk-longevity-api-test-'));
    cwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(tempRootDir);
  });

  afterAll(() => {
    cwdSpy.mockRestore();
    fs.rmSync(tempRootDir, { recursive: true, force: true });
    for (const [key, val] of Object.entries(savedEnv)) {
      if (val === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = val;
      }
    }
  });

  beforeEach(async () => {
    delete process.env.VERCEL;
    delete process.env.KV_REST_API_URL;
    delete process.env.KV_REST_API_TOKEN;
    delete process.env.STRIPE_SECRET_KEY;
    delete process.env.STRIPE_WEBHOOK_SECRET;
    await resetLocalStore();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    cwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(tempRootDir);
  });

  it('GET /api/health returns 200 ok', async () => {
    const res = await getHealth();
    expect(res.status).toBe(200);
    const json = (await res.json()) as { ok: boolean; service: string; timestamp: string };
    expect(json.ok).toBe(true);
    expect(json.service).toBe('hk-longevity-validation');
    expect(json.timestamp).toBeTruthy();
  });

  it('POST /api/telemetry accepts page_view & tier_selected, rejects server-authoritative events and malformed payloads', async () => {
    const pvRes = await postTelemetry(
      makeJsonRequest('http://localhost:3000/api/telemetry', 'POST', {
        event_name: 'page_view',
        session_id: 'sess-1',
        locale: 'en',
        page_path: '/',
        utm: { utm_source: 'meta', utm_campaign: 'hk_en_test' },
      })
    );
    expect(pvRes.status).toBe(200);
    const pvJson = (await pvRes.json()) as { ok: boolean; event_id: string };
    expect(pvJson.ok).toBe(true);
    expect(pvJson.event_id).toBeTruthy();

    const tierRes = await postTelemetry(
      makeJsonRequest('http://localhost:3000/api/telemetry', 'POST', {
        event_name: 'tier_selected',
        session_id: 'sess-1',
        locale: 'zh-HK',
        tier_id: 'core',
      })
    );
    expect(tierRes.status).toBe(200);

    for (const serverEvent of [
      'waitlist_submitted',
      'checkout_initiated',
      'deposit_completed_live',
      'deposit_completed_sandbox',
    ]) {
      const rejected = await postTelemetry(
        makeJsonRequest('http://localhost:3000/api/telemetry', 'POST', {
          event_name: serverEvent,
          session_id: 'sess-spoof',
          locale: 'en',
        })
      );
      expect(rejected.status).toBe(400);
      const errJson = (await rejected.json()) as { ok: boolean; error: string };
      expect(errJson.ok).toBe(false);
      expect(errJson.error).toBe('SERVER_AUTHORITATIVE_EVENT');
    }

    const malformed = await postTelemetry(
      makeJsonRequest('http://localhost:3000/api/telemetry', 'POST', '{bad json')
    );
    expect(malformed.status).toBe(400);
    expect(((await malformed.json()) as { error: string }).error).toBe('INVALID_TELEMETRY_PAYLOAD');

    const missingSession = await postTelemetry(
      makeJsonRequest('http://localhost:3000/api/telemetry', 'POST', {
        event_name: 'page_view',
        session_id: '',
        locale: 'en',
      })
    );
    expect(missingSession.status).toBe(400);
    expect(((await missingSession.json()) as { error: string }).error).toBe(
      'INVALID_TELEMETRY_PAYLOAD'
    );
  });

  it('POST /api/waitlist enforces PDPO consent, persists consent audit metadata, and increments waitlist_submitted once', async () => {
    const noConsent = await postWaitlist(
      makeJsonRequest('http://localhost:3000/api/waitlist', 'POST', {
        email: 'alex@example.hk',
        preferred_tier: 'core',
        pdpo_consent: false,
        locale: 'en',
        session_id: 'sess-w1',
      })
    );
    expect(noConsent.status).toBe(400);
    expect(((await noConsent.json()) as { error: string }).error).toBe('PDPO_CONSENT_REQUIRED');

    const omittedConsent = await postWaitlist(
      makeJsonRequest('http://localhost:3000/api/waitlist', 'POST', {
        email: 'alex@example.hk',
        preferred_tier: 'core',
        locale: 'en',
        session_id: 'sess-w1',
      })
    );
    expect(omittedConsent.status).toBe(400);
    expect(((await omittedConsent.json()) as { error: string }).error).toBe(
      'PDPO_CONSENT_REQUIRED'
    );

    const valid = await postWaitlist(
      makeJsonRequest('http://localhost:3000/api/waitlist', 'POST', {
        email: 'alex.chan@example.hk',
        full_name: 'Alex Chan',
        age_band: '30-39',
        preferred_tier: 'core',
        district_hk: 'Central & Western',
        wellness_goal: 'VO2 max optimization',
        pdpo_consent: true,
        marketing_opt_in: false,
        locale: 'en',
        session_id: 'sess-w1',
        utm: { utm_source: 'google', utm_campaign: 'hk_search_2026' },
      })
    );
    expect(valid.status).toBe(201);
    const validJson = (await valid.json()) as { ok: boolean; lead_id: string; preferred_tier: string };
    expect(validJson.ok).toBe(true);
    expect(validJson.lead_id).toMatch(/^lead_/);
    expect(validJson.preferred_tier).toBe('core');

    // Verify persisted lead record in isolated store contains pdpo_consent_at & pdpo_policy_version
    const storeRaw = JSON.parse(
      fs.readFileSync(path.join(tempRootDir, '.data', 'store.json'), 'utf8')
    ) as {
      leads: Record<
        string,
        {
          email: string;
          pdpo_consent: boolean;
          pdpo_consent_at: string;
          pdpo_policy_version: string;
          marketing_opt_in: boolean;
        }
      >;
    };
    const savedLead = storeRaw.leads[validJson.lead_id];
    expect(savedLead).toBeDefined();
    expect(savedLead.pdpo_consent).toBe(true);
    expect(savedLead.pdpo_consent_at).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(savedLead.pdpo_policy_version).toBe('2026-12-v1');
    expect(savedLead.marketing_opt_in).toBe(false);

    const reportRes = await getTelemetryReport();
    const report = (await reportRes.json()) as {
      funnel: { waitlist_submitted: number };
    };
    expect(report.funnel.waitlist_submitted).toBe(1);
  });

  it('POST /api/checkout enforces PDPO consent and creates sandbox_dry_run reservation when STRIPE_SECRET_KEY is unset', async () => {
    const noConsent = await postCheckout(
      makeJsonRequest('http://localhost:3000/api/checkout', 'POST', {
        tier_id: 'executive',
        email: 'member@example.hk',
        locale: 'zh-HK',
        session_id: 'sess-c1',
        pdpo_consent: false,
      })
    );
    expect(noConsent.status).toBe(400);
    expect(((await noConsent.json()) as { error: string }).error).toBe('PDPO_CONSENT_REQUIRED');

    const omittedConsent = await postCheckout(
      makeJsonRequest('http://localhost:3000/api/checkout', 'POST', {
        tier_id: 'executive',
        email: 'member@example.hk',
        locale: 'zh-HK',
        session_id: 'sess-c1',
      })
    );
    expect(omittedConsent.status).toBe(400);
    expect(((await omittedConsent.json()) as { error: string }).error).toBe(
      'PDPO_CONSENT_REQUIRED'
    );

    const sandboxRes = await postCheckout(
      makeJsonRequest('http://localhost:3000/api/checkout', 'POST', {
        tier_id: 'executive',
        email: 'member@example.hk',
        locale: 'zh-HK',
        session_id: 'sess-c1',
        pdpo_consent: true,
        utm: { utm_source: 'meta', utm_campaign: 'hk_zh_2026' },
      })
    );
    expect(sandboxRes.status).toBe(200);
    const json = (await sandboxRes.json()) as {
      ok: boolean;
      mode: string;
      reservation_id: string;
      checkout_url: string;
      amount_hkd: number;
    };
    expect(json.ok).toBe(true);
    expect(json.mode).toBe('sandbox_dry_run');
    expect(json.amount_hkd).toBe(500);
    expect(json.checkout_url).toContain('mode=sandbox_dry_run');
    expect(json.checkout_url).toContain(`reservation_id=${json.reservation_id}`);

    const statusRes = await getCheckoutStatus(
      new NextRequest(`http://localhost:3000/api/checkout/status?reservation_id=${json.reservation_id}`)
    );
    expect(statusRes.status).toBe(200);
    const statusJson = (await statusRes.json()) as {
      verified: boolean;
      mode: string;
      status: string;
    };
    expect(statusJson.verified).toBe(false);
    expect(statusJson.mode).toBe('sandbox_dry_run');
    expect(statusJson.status).toBe('sandbox_simulated');

    const report = (await (await getTelemetryReport()).json()) as {
      funnel: {
        checkout_initiated: number;
        deposit_completed_sandbox: number;
        deposit_completed_live: number;
      };
    };
    expect(report.funnel.checkout_initiated).toBe(1);
    expect(report.funnel.deposit_completed_sandbox).toBe(1);
    expect(report.funnel.deposit_completed_live).toBe(0);
  });

  it('handles mocked live Stripe checkout, redirect-before-webhook status reconciliation, and idempotent webhook verification', async () => {
    // 503 when Stripe webhook is unconfigured
    const unconfiguredWebhook = await postStripeWebhook(
      makeJsonRequest('http://localhost:3000/api/webhooks/stripe', 'POST', '{}')
    );
    expect(unconfiguredWebhook.status).toBe(503);
    expect(((await unconfiguredWebhook.json()) as { error: string }).error).toBe(
      'STRIPE_WEBHOOK_NOT_CONFIGURED'
    );

    process.env.STRIPE_SECRET_KEY = 'sk_test_mock_key';
    process.env.STRIPE_WEBHOOK_SECRET = 'whsec_mock_secret';

    const createSessionMock = vi.fn().mockResolvedValue({
      id: 'cs_test_live_123',
      url: 'https://checkout.stripe.com/c/pay/cs_test_live_123',
    });

    const retrieveSessionMock = vi.fn().mockResolvedValue({
      id: 'cs_test_live_123',
      payment_status: 'paid',
      payment_intent: 'pi_test_123',
      client_reference_id: 'sess-live-1',
      customer_email: 'payer@example.hk',
      metadata: {
        tier_id: 'core',
        locale: 'en',
        session_id: 'sess-live-1',
        utm_source: 'google',
        utm_campaign: 'hk_search_2026',
      },
    });

    const constructEventMock = vi.fn((rawBody: string, sig: string, secret: string) => {
      if (sig !== 'valid_sig' || secret !== 'whsec_mock_secret') {
        throw new Error('Invalid signature');
      }
      return JSON.parse(rawBody) as Stripe.Event;
    });

    const fakeStripe = {
      checkout: {
        sessions: {
          create: createSessionMock,
          retrieve: retrieveSessionMock,
        },
      },
      webhooks: {
        constructEvent: constructEventMock,
      },
    } as unknown as Stripe;

    vi.spyOn(stripeModule, 'getStripeClient').mockReturnValue(fakeStripe);

    const checkoutRes = await postCheckout(
      makeJsonRequest('http://localhost:3000/api/checkout', 'POST', {
        tier_id: 'core',
        email: 'payer@example.hk',
        locale: 'en',
        session_id: 'sess-live-1',
        pdpo_consent: true,
        utm: { utm_source: 'google', utm_campaign: 'hk_search_2026' },
      })
    );
    expect(checkoutRes.status).toBe(200);
    const checkoutJson = (await checkoutRes.json()) as {
      mode: string;
      session_id: string;
      checkout_url: string;
    };
    expect(checkoutJson.mode).toBe('live_stripe');
    expect(checkoutJson.session_id).toBe('cs_test_live_123');
    expect(createSessionMock).toHaveBeenCalledTimes(1);

    // Redirect-before-webhook reconciliation via GET /api/checkout/status
    const statusRes = await getCheckoutStatus(
      new NextRequest('http://localhost:3000/api/checkout/status?session_id=cs_test_live_123')
    );
    expect(statusRes.status).toBe(200);
    const statusJson = (await statusRes.json()) as {
      verified: boolean;
      mode: string;
      status: string;
      stripe_session_id: string;
    };
    expect(statusJson.verified).toBe(true);
    expect(statusJson.mode).toBe('live_stripe');
    expect(statusJson.status).toBe('paid');
    expect(statusJson.stripe_session_id).toBe('cs_test_live_123');

    // Invalid signature rejected
    const badSigWebhook = await postStripeWebhook(
      makeJsonRequest(
        'http://localhost:3000/api/webhooks/stripe',
        'POST',
        { id: 'evt_bad', type: 'checkout.session.completed' },
        { 'stripe-signature': 'wrong_sig' }
      )
    );
    expect(badSigWebhook.status).toBe(400);
    expect(((await badSigWebhook.json()) as { error: string }).error).toBe(
      'INVALID_STRIPE_SIGNATURE'
    );

    // Valid webhook arrives after status reconciliation — must be idempotent (still 1 deposit_completed_live)
    const webhookPayload = {
      id: 'evt_live_1',
      type: 'checkout.session.completed',
      data: {
        object: {
          id: 'cs_test_live_123',
          payment_status: 'paid',
          payment_intent: 'pi_test_123',
          metadata: { tier_id: 'core', locale: 'en', session_id: 'sess-live-1' },
        },
      },
    };
    const webhookRes1 = await postStripeWebhook(
      makeJsonRequest('http://localhost:3000/api/webhooks/stripe', 'POST', webhookPayload, {
        'stripe-signature': 'valid_sig',
      })
    );
    expect(webhookRes1.status).toBe(200);

    // Duplicate webhook event id is deduplicated
    const webhookRes2 = await postStripeWebhook(
      makeJsonRequest('http://localhost:3000/api/webhooks/stripe', 'POST', webhookPayload, {
        'stripe-signature': 'valid_sig',
      })
    );
    expect(webhookRes2.status).toBe(200);
    expect(((await webhookRes2.json()) as { deduplicated?: boolean }).deduplicated).toBe(true);

    const storedReservation = await getReservationByStripeSession('cs_test_live_123');
    expect(storedReservation?.status).toBe('paid');

    const report = (await (await getTelemetryReport()).json()) as {
      funnel: { checkout_initiated: number; deposit_completed_live: number };
    };
    expect(report.funnel.checkout_initiated).toBe(1);
    expect(report.funnel.deposit_completed_live).toBe(1);
  });

  it('GET /api/telemetry/report returns accurate funnel rates, storage status, and zero raw PII', async () => {
    await postTelemetry(
      makeJsonRequest('http://localhost:3000/api/telemetry', 'POST', {
        event_name: 'page_view',
        session_id: 'sess-r1',
        locale: 'en',
        utm: { utm_source: 'meta', utm_campaign: 'hk_en_2026' },
      })
    );
    await postTelemetry(
      makeJsonRequest('http://localhost:3000/api/telemetry', 'POST', {
        event_name: 'page_view',
        session_id: 'sess-r2',
        locale: 'zh-HK',
        utm: { utm_source: 'meta', utm_campaign: 'hk_zh_2026' },
      })
    );
    await postTelemetry(
      makeJsonRequest('http://localhost:3000/api/telemetry', 'POST', {
        event_name: 'tier_selected',
        session_id: 'sess-r1',
        locale: 'en',
        tier_id: 'core',
      })
    );
    await postWaitlist(
      makeJsonRequest('http://localhost:3000/api/waitlist', 'POST', {
        email: 'pii.secret@example.hk',
        full_name: 'Secret Person Name',
        preferred_tier: 'core',
        pdpo_consent: true,
        locale: 'en',
        session_id: 'sess-r1',
        utm: { utm_source: 'meta', utm_campaign: 'hk_en_2026' },
      })
    );

    const reportRes = await getTelemetryReport();
    expect(reportRes.status).toBe(200);
    const reportText = await reportRes.text();
    const report = JSON.parse(reportText) as {
      ok: boolean;
      storage_durable: boolean;
      storage_warning: string | null;
      funnel: { page_view: number; tier_selected: number; waitlist_submitted: number };
      rates: { tier_intent_ctr: number; waitlist_rate: number; live_deposit_rate: number };
    };

    expect(report.ok).toBe(true);
    expect(report.storage_durable).toBe(true);
    expect(report.storage_warning).toBeNull();
    expect(report.funnel.page_view).toBe(2);
    expect(report.funnel.tier_selected).toBe(1);
    expect(report.funnel.waitlist_submitted).toBe(1);
    expect(report.rates.tier_intent_ctr).toBe(0.5);
    expect(report.rates.waitlist_rate).toBe(0.5);
    expect(report.rates.live_deposit_rate).toBe(0);

    // Zero raw PII leaked in telemetry report
    expect(reportText).not.toContain('pii.secret@example.hk');
    expect(reportText).not.toContain('Secret Person Name');
    expect(reportText).not.toContain('pdpo_consent_at');

    // Vercel without KV reports storage_durable: false and explicit warning
    process.env.VERCEL = '1';
    const vercelReportRes = await getTelemetryReport();
    const vercelReport = (await vercelReportRes.json()) as {
      storage_durable: boolean;
      storage_warning: string | null;
    };
    expect(vercelReport.storage_durable).toBe(false);
    expect(vercelReport.storage_warning).toContain('KV_REST_API_URL');
  });
});
