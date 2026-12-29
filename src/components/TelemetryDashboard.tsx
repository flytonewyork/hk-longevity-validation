'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Database,
  RefreshCw,
  Shield,
} from 'lucide-react';
import { getDictionary } from '@/lib/i18n';
import type { Locale, TelemetryReport } from '@/lib/types';
import { LanguageSwitcher } from './LanguageSwitcher';

export interface TelemetryDashboardProps {
  initialLocale?: Locale;
}

function formatPercent(rate: number): string {
  return `${(rate * 100).toFixed(1)}%`;
}

export function TelemetryDashboard({ initialLocale = 'en' }: TelemetryDashboardProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [report, setReport] = useState<TelemetryReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const dict = getDictionary(locale);

  useEffect(() => {
    document.documentElement.lang = locale === 'zh-HK' ? 'zh-HK' : 'en';
  }, [locale]);

  const fetchReport = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/telemetry/report', { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as TelemetryReport;
      setReport(data);
    } catch {
      setError('Unable to load telemetry report.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchReport();
  }, [fetchReport]);

  const integrationEntries: Array<{ key: string; label: string; enabled: boolean }> = report
    ? [
        { key: 'stripe_live', label: 'Stripe Live', enabled: report.integrations.stripe_live },
        {
          key: 'stripe_webhook',
          label: 'Stripe Webhook',
          enabled: report.integrations.stripe_webhook,
        },
        { key: 'meta_pixel', label: 'Meta Pixel', enabled: report.integrations.meta_pixel },
        { key: 'meta_capi', label: 'Meta CAPI', enabled: report.integrations.meta_capi },
        { key: 'ga4', label: 'GA4 Client', enabled: report.integrations.ga4 },
        { key: 'ga4_mp', label: 'GA4 Measurement Protocol', enabled: report.integrations.ga4_mp },
        { key: 'google_ads', label: 'Google Ads', enabled: report.integrations.google_ads },
      ]
    : [];

  return (
    <div className="min-h-screen bg-[#F2F3F1] text-[#111213]">
      <header className="border-b border-[#252A32] bg-[#111317] text-[#F5F7F9]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href={locale === 'zh-HK' ? '/?lang=zh-HK' : '/'}
              className="rams-ease inline-flex items-center gap-1.5 rounded-[4px] border border-[#252A32] bg-[#181B20] px-3 py-1.5 text-xs font-medium text-[#E1E6F0] hover:border-[#49505B] hover:bg-[#22262E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.telemetry.backHomeCta}</span>
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#36D399]" aria-hidden="true" />
                <span className="font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-[#8E95A0]">
                  BASELINE [基準] · FUNNEL TELEMETRY
                </span>
              </div>
              <h1 className="mt-0.5 text-base font-semibold tracking-tight sm:text-lg">
                {dict.telemetry.title}
              </h1>
              <p className="text-xs text-[#9DA3AE]">{dict.telemetry.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void fetchReport()}
              disabled={loading}
              className="rams-ease inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#252A32] bg-[#181B20] px-3 py-1.5 font-mono-tabular text-xs font-medium text-[#F5F7F9] hover:border-[#49505B] hover:bg-[#22262E] disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </button>
            <LanguageSwitcher
              locale={locale}
              pathname="/telemetry"
              variant="dark"
              onLocaleChange={setLocale}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 rounded-[6px] border border-[#D4D7D2] bg-white px-4 py-3 text-xs text-[#3C3F44]">
          <Shield className="h-4 w-4 shrink-0 text-[#12805C]" aria-hidden="true" />
          <span>{dict.telemetry.piiNotice}</span>
        </div>

        {error ? (
          <div className="rounded-[6px] border border-[#C93B2B]/40 bg-[#C93B2B]/10 p-4 text-sm text-[#8F2418]">
            {error}
          </div>
        ) : null}

        {report ? (
          <>
            {/* Storage durability banner */}
            {!report.storage_durable ? (
              <div
                role="alert"
                data-testid="storage-warning-banner"
                className="flex items-start gap-3 rounded-[6px] border border-[#E04F26]/45 bg-[#E04F26]/10 p-4 text-sm text-[#8F2418]"
              >
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#E04F26]" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{dict.telemetry.storageEphemeralLabel}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3C3F44]">
                    {report.storage_warning ||
                      'Ephemeral file fallback active; configure KV_REST_API_URL and KV_REST_API_TOKEN for durable serverless persistence.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between rounded-[6px] border border-[#D4D7D2] bg-white px-4 py-3 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#111213]">
                  <Database className="h-4 w-4 text-[#12805C]" aria-hidden="true" />
                  <span>
                    {dict.telemetry.storageDurableLabel} ({report.storage_backend.toUpperCase()})
                  </span>
                </div>
                <span className="font-mono-tabular text-[#686C73]">{report.generated_at}</span>
              </div>
            )}

            {/* Funnel Counts */}
            <section className="rounded-[6px] border border-[#D4D7D2] bg-white p-6">
              <h2 className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[#686C73]">
                {dict.telemetry.funnelTitle}
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {[
                  { label: 'page_view', value: report.funnel.page_view },
                  { label: 'tier_selected', value: report.funnel.tier_selected },
                  { label: 'waitlist_submitted', value: report.funnel.waitlist_submitted },
                  { label: 'checkout_initiated', value: report.funnel.checkout_initiated },
                  {
                    label: 'deposit_completed_live',
                    value: report.funnel.deposit_completed_live,
                  },
                  {
                    label: 'deposit_completed_sandbox',
                    value: report.funnel.deposit_completed_sandbox,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[4px] border border-[#D4D7D2] bg-[#F2F3F1] p-4"
                  >
                    <p className="font-mono-tabular text-[11px] text-[#686C73]">{item.label}</p>
                    <p className="mt-2 font-mono-tabular text-2xl font-semibold text-[#111213]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Rates vs Hypotheses */}
            <section className="rounded-[6px] border border-[#D4D7D2] bg-white p-6">
              <h2 className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[#686C73]">
                {dict.telemetry.ratesTitle}
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div className="rounded-[4px] border border-[#D4D7D2] bg-[#F2F3F1] p-4">
                  <p className="text-xs font-medium text-[#686C73]">Tier Intent CTR</p>
                  <p className="mt-1.5 font-mono-tabular text-2xl font-semibold text-[#111213]">
                    {formatPercent(report.rates.tier_intent_ctr)}
                  </p>
                  <p className="mt-1 font-mono-tabular text-xs text-[#12805C]">
                    {dict.telemetry.targets.tierIntentCtr}
                  </p>
                </div>
                <div className="rounded-[4px] border border-[#D4D7D2] bg-[#F2F3F1] p-4">
                  <p className="text-xs font-medium text-[#686C73]">Waitlist Conversion Rate</p>
                  <p className="mt-1.5 font-mono-tabular text-2xl font-semibold text-[#111213]">
                    {formatPercent(report.rates.waitlist_rate)}
                  </p>
                  <p className="mt-1 font-mono-tabular text-xs text-[#12805C]">
                    {dict.telemetry.targets.waitlistRate}
                  </p>
                </div>
                <div className="rounded-[4px] border border-[#D4D7D2] bg-[#F2F3F1] p-4">
                  <p className="text-xs font-medium text-[#686C73]">Live Deposit Rate</p>
                  <p className="mt-1.5 font-mono-tabular text-2xl font-semibold text-[#111213]">
                    {formatPercent(report.rates.live_deposit_rate)}
                  </p>
                  <p className="mt-1 font-mono-tabular text-xs text-[#E04F26]">
                    {dict.telemetry.targets.liveDepositRate}
                  </p>
                </div>
              </div>
            </section>

            {/* Integrations & Breakdowns */}
            <div className="grid gap-5 lg:grid-cols-2">
              <section className="rounded-[6px] border border-[#D4D7D2] bg-white p-6">
                <h2 className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[#686C73]">
                  {dict.telemetry.integrationsTitle}
                </h2>
                <ul className="mt-4 space-y-2 text-sm">
                  {integrationEntries.map((item) => (
                    <li
                      key={item.key}
                      className="flex items-center justify-between rounded-[4px] border border-[#D4D7D2] bg-[#F2F3F1] px-4 py-2.5"
                    >
                      <span className="font-medium text-[#111213]">{item.label}</span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-0.5 font-mono-tabular text-[11px] font-semibold ${
                          item.enabled
                            ? 'bg-[#12805C]/12 text-[#12805C]'
                            : 'bg-[#EAECE8] text-[#686C73]'
                        }`}
                      >
                        {item.enabled ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Configured</span>
                          </>
                        ) : (
                          <span>Not Configured</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="space-y-5">
                <section className="rounded-[6px] border border-[#D4D7D2] bg-white p-6">
                  <h2 className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[#686C73]">
                    {dict.telemetry.localeBreakdownTitle}
                  </h2>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-[4px] border border-[#D4D7D2] bg-[#F2F3F1] p-3.5">
                      <p className="text-xs text-[#686C73]">English (en)</p>
                      <p className="mt-1 font-mono-tabular text-xl font-semibold">
                        {report.by_locale.en}
                      </p>
                    </div>
                    <div className="rounded-[4px] border border-[#D4D7D2] bg-[#F2F3F1] p-3.5">
                      <p className="text-xs text-[#686C73]">繁體中文 (zh-HK)</p>
                      <p className="mt-1 font-mono-tabular text-xl font-semibold">
                        {report.by_locale['zh-HK']}
                      </p>
                    </div>
                  </div>
                </section>

                <section className="rounded-[6px] border border-[#D4D7D2] bg-white p-6">
                  <h2 className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[#686C73]">
                    {dict.telemetry.tierBreakdownTitle}
                  </h2>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <div className="rounded-[4px] border border-[#D4D7D2] bg-[#F2F3F1] p-3.5">
                      <p className="font-mono-tabular text-xs text-[#686C73]">M01 · essential</p>
                      <p className="mt-1 font-mono-tabular text-xl font-semibold">
                        {report.by_tier.essential}
                      </p>
                    </div>
                    <div className="rounded-[4px] border border-[#D4D7D2] bg-[#F2F3F1] p-3.5">
                      <p className="font-mono-tabular text-xs text-[#686C73]">M02 · core</p>
                      <p className="mt-1 font-mono-tabular text-xl font-semibold">
                        {report.by_tier.core}
                      </p>
                    </div>
                    <div className="rounded-[4px] border border-[#D4D7D2] bg-[#F2F3F1] p-3.5">
                      <p className="font-mono-tabular text-xs text-[#686C73]">M04 · executive</p>
                      <p className="mt-1 font-mono-tabular text-xl font-semibold">
                        {report.by_tier.executive}
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>

            {/* UTM Attribution */}
            <section className="rounded-[6px] border border-[#D4D7D2] bg-white p-6">
              <h2 className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[#686C73]">
                {dict.telemetry.utmBreakdownTitle}
              </h2>
              {Object.keys(report.by_utm_campaign).length === 0 ? (
                <p className="mt-3 text-xs text-[#686C73]">{dict.telemetry.noEventsLabel}</p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#D4D7D2] font-mono-tabular text-[#686C73]">
                        <th className="py-2 pr-4 font-semibold">utm_campaign</th>
                        <th className="py-2 pr-4 font-semibold">page_view</th>
                        <th className="py-2 pr-4 font-semibold">waitlist_submitted</th>
                        <th className="py-2 font-semibold">deposit_completed_live</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAECE8] font-mono-tabular">
                      {Object.entries(report.by_utm_campaign).map(([campaign, counts]) => (
                        <tr key={campaign}>
                          <td className="py-2.5 pr-4 font-medium">{campaign}</td>
                          <td className="py-2.5 pr-4">{counts.page_view}</td>
                          <td className="py-2.5 pr-4">{counts.waitlist_submitted}</td>
                          <td className="py-2.5">{counts.deposit_completed_live}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* Recent Events */}
            <section className="rounded-[6px] border border-[#D4D7D2] bg-white p-6">
              <h2 className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[#686C73]">
                {dict.telemetry.recentEventsTitle}
              </h2>
              {report.recent_events.length === 0 ? (
                <p className="mt-3 text-xs text-[#686C73]">{dict.telemetry.noEventsLabel}</p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#D4D7D2] font-mono-tabular text-[#686C73]">
                        <th className="py-2 pr-4 font-semibold">timestamp</th>
                        <th className="py-2 pr-4 font-semibold">event_name</th>
                        <th className="py-2 pr-4 font-semibold">locale</th>
                        <th className="py-2 pr-4 font-semibold">tier_id</th>
                        <th className="py-2 font-semibold">utm_source / campaign</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EAECE8] font-mono-tabular">
                      {report.recent_events.map((ev) => (
                        <tr key={ev.event_id}>
                          <td className="py-2 pr-4 text-[#686C73]">{ev.timestamp}</td>
                          <td className="py-2 pr-4 font-medium">{ev.event_name}</td>
                          <td className="py-2 pr-4">{ev.locale}</td>
                          <td className="py-2 pr-4">{ev.tier_id ?? '—'}</td>
                          <td className="py-2 text-[#686C73]">
                            {[ev.utm?.utm_source, ev.utm?.utm_campaign].filter(Boolean).join(' / ') ||
                              '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        ) : null}
      </main>
    </div>
  );
}
