'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Clock, FlaskConical, XCircle } from 'lucide-react';
import { DEPOSIT_AMOUNT_HKD } from '@/config/brand';
import { formatHkd, getPlanById } from '@/config/plans';
import { trackVerifiedPurchase } from '@/lib/analytics';
import { getDictionary, resolveLocale } from '@/lib/i18n';
import type { Locale, ReservationMode, ReservationStatus, TierId } from '@/lib/types';
import { buildHrefWithParams, extractUtmParams } from '@/lib/utm';
import { ComplianceFooter } from '@/components/ComplianceFooter';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

interface CheckoutStatusResponse {
  ok: boolean;
  verified: boolean;
  mode: ReservationMode;
  status: ReservationStatus;
  stripe_session_id?: string;
  reservation_id: string;
  tier_id: TierId;
  amount_hkd: number;
}

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const initialLocale = resolveLocale({
    searchParamLang: searchParams.get('lang'),
  });
  const [locale, setLocale] = useState<Locale>(initialLocale);

  const sessionId = searchParams.get('session_id')?.trim() || '';
  const reservationId = searchParams.get('reservation_id')?.trim() || '';
  const queryMode = searchParams.get('mode')?.trim() || '';
  const rawTier = searchParams.get('tier')?.trim();
  const fallbackTier: TierId =
    rawTier === 'essential' || rawTier === 'core' || rawTier === 'executive'
      ? rawTier
      : 'core';
  const utm = extractUtmParams(searchParams);

  const [loading, setLoading] = useState<boolean>(Boolean(sessionId || reservationId));
  const [result, setResult] = useState<CheckoutStatusResponse | null>(() => {
    if (!sessionId && !reservationId && queryMode === 'sandbox_dry_run') {
      return {
        ok: true,
        verified: false,
        mode: 'sandbox_dry_run',
        status: 'sandbox_simulated',
        reservation_id: 'sandbox-preview',
        tier_id: fallbackTier,
        amount_hkd: DEPOSIT_AMOUNT_HKD,
      };
    }
    return null;
  });

  useEffect(() => {
    document.documentElement.lang = locale === 'zh-HK' ? 'zh-HK' : 'en';
  }, [locale]);

  useEffect(() => {
    if (!sessionId && !reservationId) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    const qs = new URLSearchParams();
    if (sessionId) qs.set('session_id', sessionId);
    if (reservationId) qs.set('reservation_id', reservationId);

    fetch(`/api/checkout/status?${qs.toString()}`)
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as CheckoutStatusResponse;
      })
      .then((data) => {
        if (cancelled) return;
        if (data && data.ok) {
          setResult(data);
          if (data.verified && data.status === 'paid' && data.stripe_session_id) {
            trackVerifiedPurchase({
              stripeSessionId: data.stripe_session_id,
              tierId: data.tier_id,
              locale,
              amountHkd: data.amount_hkd,
            });
          }
        }
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [sessionId, reservationId, locale]);

  const dict = getDictionary(locale);
  const activeTier: TierId = result?.tier_id ?? fallbackTier;
  const plan = getPlanById(activeTier);
  const homeHref = buildHrefWithParams('/', {
    lang: locale,
    tier: activeTier,
    utm,
  });

  const isLiveConfirmed =
    !loading &&
    result?.verified === true &&
    result?.mode === 'live_stripe' &&
    result?.status === 'paid';

  const isSandbox =
    !loading &&
    (result?.mode === 'sandbox_dry_run' ||
      result?.status === 'sandbox_simulated' ||
      (!sessionId && queryMode === 'sandbox_dry_run'));

  const isPending = loading || result?.status === 'pending';

  let badgeLabel = dict.checkoutSuccess.unpaidBadge;
  let title = dict.checkoutSuccess.unpaidTitle;
  let body = dict.checkoutSuccess.unpaidBody;
  let badgeClass = 'border-[#C26D82]/35 bg-[#C26D82]/12 text-[#9D4A5E]';
  let Icon = XCircle;

  if (isLiveConfirmed) {
    badgeLabel = dict.checkoutSuccess.liveBadge;
    title = dict.checkoutSuccess.liveTitle;
    body = dict.checkoutSuccess.liveBody;
    badgeClass = 'border-[#5A589C]/35 bg-[#5A589C]/12 text-[#5A589C]';
    Icon = CheckCircle2;
  } else if (isSandbox) {
    badgeLabel = dict.checkoutSuccess.sandboxBadge;
    title = dict.checkoutSuccess.sandboxTitle;
    body = dict.checkoutSuccess.sandboxBody;
    badgeClass = 'border-[#8A6FB8]/40 bg-[#8A6FB8]/12 text-[#5A589C]';
    Icon = FlaskConical;
  } else if (isPending) {
    badgeLabel = dict.checkoutSuccess.pendingBadge;
    title = dict.checkoutSuccess.pendingTitle;
    body = dict.checkoutSuccess.pendingBody;
    badgeClass = 'border-[#7E8CA5]/35 bg-[#E7EBF2] text-[#3E4756]';
    Icon = Clock;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-[#7E8CA5]/20 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href={homeHref}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5A589C] hover:text-[#141923]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{dict.checkoutSuccess.backHomeCta}</span>
          </Link>

          <LanguageSwitcher
            locale={locale}
            pathname="/checkout/success"
            tier={activeTier}
            utm={utm}
            extraParams={{
              session_id: sessionId || undefined,
              reservation_id: reservationId || undefined,
              mode: queryMode || undefined,
            }}
            variant="light"
            onLocaleChange={setLocale}
          />
        </div>
      </header>

      <main className="flex-1 py-16 sm:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="rounded-[2rem] border border-[#7E8CA5]/25 bg-white/95 p-7 shadow-[0_24px_60px_-28px_rgba(20,25,35,0.24)] sm:p-10">
            <div
              data-testid="checkout-status-badge"
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${badgeClass}`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{badgeLabel}</span>
            </div>

            <h1 className="mt-5 text-2xl font-semibold tracking-tight text-[#141923] sm:text-3xl">
              {title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">{body}</p>

            <dl className="mt-7 space-y-3 rounded-2xl border border-[#7E8CA5]/20 bg-[#F7F9FC] p-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-[#5A6578]">{dict.checkoutSuccess.tierLabel}</dt>
                <dd className="font-semibold text-[#141923]">
                  {plan.name[locale]} ({formatHkd(plan.annualPriceHkd)})
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[#7E8CA5]/15 pt-3">
                <dt className="text-[#5A6578]">{dict.checkoutSuccess.amountLabel}</dt>
                <dd className="font-semibold text-[#141923]">
                  {formatHkd(result?.amount_hkd ?? DEPOSIT_AMOUNT_HKD)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-[#7E8CA5]/15 pt-3">
                <dt className="text-[#5A6578]">{dict.checkoutSuccess.referenceLabel}</dt>
                <dd className="font-mono text-xs text-[#3E4756]">
                  {result?.stripe_session_id ||
                    result?.reservation_id ||
                    sessionId ||
                    reservationId ||
                    '—'}
                </dd>
              </div>
            </dl>

            <p className="mt-6 text-xs leading-relaxed text-[#4A5568]">
              {dict.checkoutSuccess.refundNotice}
            </p>

            <div className="mt-8">
              <Link
                href={homeHref}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5A589C] to-[#6E63B5] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{dict.checkoutSuccess.backHomeCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <ComplianceFooter locale={locale} dict={dict} tier={activeTier} utm={utm} />
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F3F5F8] text-sm text-[#4A5568]">
          Loading reservation status…
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
