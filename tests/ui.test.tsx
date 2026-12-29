import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CompliancePageClient } from '@/components/CompliancePageClient';
import { LandingPageClient } from '@/components/LandingPageClient';
import { PrivacyPageClient } from '@/components/PrivacyPageClient';
import { SiteOfflineNotice } from '@/components/SiteOfflineNotice';

describe('Bilingual Landing Page, Privacy & Compliance UI', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) }));
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('renders LandingPageClient in EN with tiered HKD pricing, early-access/refund disclosures, unchecked PDPO checkboxes, tier selection, and compliance links', () => {
    render(
      <LandingPageClient
        initialLocale="en"
        initialTier="core"
        initialUtm={{ utm_source: 'meta', utm_campaign: 'hk_en_2026' }}
        stripeConfigured={false}
      />
    );

    expect(screen.getByText('HK$2,880')).toBeInTheDocument();
    expect(screen.getByText('HK$7,800')).toBeInTheDocument();
    expect(screen.getByText('HK$16,800')).toBeInTheDocument();
    expect(screen.getByText('Pre-Launch Early-Access & Refund Disclosures')).toBeInTheDocument();
    expect(screen.getAllByText(/7 business days/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/No automatic balance charge/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByTestId('sandbox-mode-banner')).toBeInTheDocument();

    // Unchecked-by-default PDPO PICS consent & marketing opt-in checkboxes
    const reservationConsent = document.getElementById('reservation-pdpo-consent') as HTMLInputElement;
    const waitlistConsent = document.getElementById('waitlist-pdpo-consent') as HTMLInputElement;
    const marketingOptIn = document.getElementById('waitlist-marketing-opt-in') as HTMLInputElement;
    expect(reservationConsent.checked).toBe(false);
    expect(waitlistConsent.checked).toBe(false);
    expect(marketingOptIn.checked).toBe(false);

    // Tier selection interaction updates active card and waitlist tier selector
    const execCard = screen.getByTestId('tier-card-executive');
    expect(execCard).toHaveAttribute('data-selected', 'false');
    const selectButtons = screen.getAllByRole('button', { name: 'Select This Plan' });
    fireEvent.click(selectButtons[1]); // executive is the second unselected card (core is initially selected)
    expect(screen.getByTestId('tier-card-executive')).toHaveAttribute('data-selected', 'true');
    expect((document.getElementById('waitlist-tier') as HTMLSelectElement).value).toBe('executive');

    // UMAO disclaimer block and links to /privacy & /compliance
    const umaoBlock = document.querySelector('[data-disclaimer="umao"]');
    expect(umaoBlock).not.toBeNull();
    expect(umaoBlock?.textContent).toContain('not a substitute for professional medical diagnosis');

    const links = screen.getAllByRole('link');
    expect(links.some((a) => a.getAttribute('href')?.startsWith('/privacy?'))).toBe(true);
    expect(links.some((a) => a.getAttribute('href')?.startsWith('/compliance?'))).toBe(true);
  });

  it('renders LandingPageClient in zh-HK with Traditional Chinese copy, unchecked PDPO boxes, and HKD pricing', () => {
    render(
      <LandingPageClient
        initialLocale="zh-HK"
        initialTier="essential"
        initialUtm={{ utm_source: 'google', utm_campaign: 'hk_zh_2026' }}
        stripeConfigured={true}
      />
    );

    expect(screen.getByText('基礎優化計劃')).toBeInTheDocument();
    expect(screen.getByText('核心長壽計劃')).toBeInTheDocument();
    expect(screen.getByText('尊尚全方位計劃')).toBeInTheDocument();
    expect(screen.getByText('HK$2,880')).toBeInTheDocument();
    expect(screen.getByText('預售先導體驗及退款保障聲明')).toBeInTheDocument();
    expect(screen.queryByTestId('sandbox-mode-banner')).not.toBeInTheDocument();

    const reservationConsent = document.getElementById('reservation-pdpo-consent') as HTMLInputElement;
    const waitlistConsent = document.getElementById('waitlist-pdpo-consent') as HTMLInputElement;
    expect(reservationConsent.checked).toBe(false);
    expect(waitlistConsent.checked).toBe(false);

    const umaoBlock = document.querySelector('[data-disclaimer="umao"]');
    expect(umaoBlock?.textContent).toContain('並不構成醫療診斷');
  });

  it('renders PrivacyPageClient and CompliancePageClient in both EN and zh-HK', () => {
    const { unmount: unmountPrivacyEn } = render(
      <PrivacyPageClient initialLocale="en" initialTier="core" initialUtm={{}} />
    );
    expect(
      screen.getByRole('heading', {
        name: /Privacy Policy & Personal Information Collection Statement/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/Direct Marketing Opt-In & Opt-Out/i)).toBeInTheDocument();
    unmountPrivacyEn();

    const { unmount: unmountPrivacyZh } = render(
      <PrivacyPageClient initialLocale="zh-HK" initialTier="core" initialUtm={{}} />
    );
    expect(
      screen.getByRole('heading', { name: /私隱政策及收集個人資料聲明/ })
    ).toBeInTheDocument();
    unmountPrivacyZh();

    const { unmount: unmountComplianceEn } = render(
      <CompliancePageClient initialLocale="en" initialTier={null} initialUtm={{}} />
    );
    expect(
      screen.getByRole('heading', {
        name: /Regulatory Disclaimers, Early-Access Scope & Refund Terms/i,
      })
    ).toBeInTheDocument();
    expect(document.querySelector('[data-disclaimer="umao"]')).not.toBeNull();
    unmountComplianceEn();

    render(
      <CompliancePageClient initialLocale="zh-HK" initialTier={null} initialUtm={{}} />
    );
    expect(
      screen.getByRole('heading', { name: /監管免責聲明、先導體驗範圍及退款條款/ })
    ).toBeInTheDocument();
    expect(document.querySelector('[data-disclaimer="umao"]')).not.toBeNull();
  });

  it('renders SiteOfflineNotice with zero doctor, clinical, or Stripe copy', () => {
    const { container } = render(<SiteOfflineNotice />);
    expect(screen.getByRole('heading', { name: /Site Currently Offline/i })).toBeInTheDocument();
    const text = container.textContent ?? '';
    expect(text).not.toMatch(/doctor|clinician|clinical|stripe|deposit|dexa|blood/i);
  });
});
