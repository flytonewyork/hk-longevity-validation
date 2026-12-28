import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  trackCheckoutInitiated,
  trackPageView,
  trackTierSelected,
  trackVerifiedPurchase,
  trackWaitlistSubmitted,
} from '@/lib/analytics';
import {
  buildHrefWithParams,
  buildQueryString,
  extractUtmParams,
  hasUtmParams,
} from '@/lib/utm';

describe('UTM Attribution Helpers & Client Analytics', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.dataLayer = [];
    window.fbq = vi.fn();
    window.gtag = vi.fn();
    vi.restoreAllMocks();
  });

  it('extracts UTM params from URLSearchParams and plain objects, ignoring empty values', () => {
    const sp = new URLSearchParams(
      'lang=zh-HK&utm_source=meta&utm_medium=paid_social&utm_campaign=hk_q4&utm_content=v1&utm_term=+'
    );
    const extracted = extractUtmParams(sp);
    expect(extracted).toEqual({
      utm_source: 'meta',
      utm_medium: 'paid_social',
      utm_campaign: 'hk_q4',
      utm_content: 'v1',
    });
    expect(hasUtmParams(extracted)).toBe(true);
    expect(hasUtmParams({})).toBe(false);

    const fromRecord = extractUtmParams({
      utm_source: ['google', 'ignored'],
      utm_medium: 'cpc',
      utm_campaign: '  search_hk  ',
    });
    expect(fromRecord).toEqual({
      utm_source: 'google',
      utm_medium: 'cpc',
      utm_campaign: 'search_hk',
    });
  });

  it('preserves lang, tier, utm_*, and extra params in buildQueryString and buildHrefWithParams', () => {
    const qs = buildQueryString({
      lang: 'zh-HK',
      tier: 'executive',
      utm: {
        utm_source: 'google',
        utm_medium: 'cpc',
        utm_campaign: 'hk_longevity',
      },
      extra: { mode: 'sandbox_dry_run', empty: '   ' },
    });

    const parsed = new URLSearchParams(qs);
    expect(parsed.get('lang')).toBe('zh-HK');
    expect(parsed.get('tier')).toBe('executive');
    expect(parsed.get('utm_source')).toBe('google');
    expect(parsed.get('utm_medium')).toBe('cpc');
    expect(parsed.get('utm_campaign')).toBe('hk_longevity');
    expect(parsed.get('mode')).toBe('sandbox_dry_run');
    expect(parsed.has('empty')).toBe(false);

    const href = buildHrefWithParams('/privacy', {
      lang: 'en',
      tier: 'core',
      utm: { utm_source: 'meta', utm_campaign: 'en_v1' },
    });
    expect(href).toBe('/privacy?lang=en&tier=core&utm_source=meta&utm_campaign=en_v1');
    expect(buildHrefWithParams('/compliance', {})).toBe('/compliance');
  });

  it('posts /api/telemetry only for page_view & tier_selected, pushes dataLayer, and deduplicates Purchase per session', () => {
    const sendBeaconMock = vi.fn().mockReturnValue(true);
    Object.defineProperty(navigator, 'sendBeacon', {
      configurable: true,
      value: sendBeaconMock,
    });
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);

    trackPageView({
      locale: 'en',
      pagePath: '/',
      tierId: 'core',
      utm: { utm_source: 'meta', utm_campaign: 'en_2026' },
    });
    expect(sendBeaconMock).toHaveBeenCalledTimes(1);
    expect(sendBeaconMock.mock.calls[0][0]).toBe('/api/telemetry');
    expect(window.fbq).toHaveBeenCalledWith('track', 'PageView');
    expect(window.gtag).toHaveBeenCalledWith('event', 'page_view', {
      page_path: '/',
      locale: 'en',
    });

    trackTierSelected({
      locale: 'zh-HK',
      tierId: 'executive',
      annualPriceHkd: 16800,
    });
    expect(sendBeaconMock).toHaveBeenCalledTimes(2);
    expect(window.fbq).toHaveBeenCalledWith('track', 'ViewContent', {
      content_name: 'executive',
      content_category: 'longevity_membership',
      value: 16800,
      currency: 'HKD',
    });

    // Server-authoritative events must NOT hit /api/telemetry from client analytics
    trackWaitlistSubmitted({ locale: 'en', tierId: 'core' });
    trackCheckoutInitiated({ locale: 'en', tierId: 'core', depositAmountHkd: 500 });
    expect(sendBeaconMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).not.toHaveBeenCalled();

    // Purchase deduplication via sessionStorage
    const first = trackVerifiedPurchase({
      stripeSessionId: 'cs_live_dedup_1',
      tierId: 'core',
      locale: 'en',
      amountHkd: 500,
    });
    const second = trackVerifiedPurchase({
      stripeSessionId: 'cs_live_dedup_1',
      tierId: 'core',
      locale: 'en',
      amountHkd: 500,
    });
    expect(first).toBe(true);
    expect(second).toBe(false);

    const purchaseCalls = (window.fbq as ReturnType<typeof vi.fn>).mock.calls.filter(
      (c) => c[1] === 'Purchase'
    );
    expect(purchaseCalls).toHaveLength(1);
    expect(purchaseCalls[0][3]).toEqual({ eventID: 'cs_live_dedup_1' });

    const dataLayerEvents = (window.dataLayer ?? []).map((entry) => entry.event);
    expect(dataLayerEvents).toEqual([
      'page_view',
      'tier_selected',
      'waitlist_submitted',
      'checkout_initiated',
      'deposit_completed_live',
    ]);
  });
});
