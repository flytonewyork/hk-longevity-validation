'use client';

import { buildHrefWithParams } from '@/lib/utm';
import { LOCALE_COOKIE_NAME } from '@/lib/i18n';
import type { Locale, TierId, UtmParams } from '@/lib/types';

export interface LanguageSwitcherProps {
  locale: Locale;
  pathname?: string;
  tier?: TierId;
  utm?: UtmParams;
  extraParams?: Record<string, string | undefined | null>;
  labelEn?: string;
  labelZh?: string;
  variant?: 'dark' | 'light';
  onLocaleChange?: (nextLocale: Locale) => void;
}

function setLocaleCookie(locale: Locale): void {
  if (typeof document === 'undefined') return;
  document.cookie = `${LOCALE_COOKIE_NAME}=${encodeURIComponent(locale)}; path=/; max-age=31536000; SameSite=Lax`;
  document.documentElement.lang = locale === 'zh-HK' ? 'zh-HK' : 'en';
}

export function LanguageSwitcher({
  locale,
  pathname = '/',
  tier,
  utm,
  extraParams,
  labelEn = 'EN',
  labelZh = '繁體中文',
  variant = 'dark',
  onLocaleChange,
}: LanguageSwitcherProps) {
  const enHref = buildHrefWithParams(pathname, {
    lang: 'en',
    tier,
    utm,
    extra: extraParams,
  });

  const zhHref = buildHrefWithParams(pathname, {
    lang: 'zh-HK',
    tier,
    utm,
    extra: extraParams,
  });

  const handleClick = (
    targetLocale: Locale,
    href: string,
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    setLocaleCookie(targetLocale);
    if (onLocaleChange) {
      event.preventDefault();
      if (typeof window !== 'undefined' && typeof window.history?.replaceState === 'function') {
        window.history.replaceState({}, '', href);
      }
      onLocaleChange(targetLocale);
    }
  };

  const wrapperClass =
    variant === 'dark'
      ? 'inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-white/15 bg-white/5 p-0.5 backdrop-blur-md'
      : 'inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-[#7E8CA5]/25 bg-white/90 p-0.5 shadow-xs';

  const activeClass =
    variant === 'dark'
      ? 'bg-[#6E63B5] text-white shadow-xs'
      : 'bg-[#5A589C] text-white shadow-xs';

  const inactiveClass =
    variant === 'dark'
      ? 'text-[#C8D0E0] hover:text-white'
      : 'text-[#4A5568] hover:text-[#141923]';

  return (
    <div
      className={wrapperClass}
      role="group"
      aria-label="Language switcher"
      data-testid="language-switcher"
    >
      <a
        href={enHref}
        hrefLang="en"
        lang="en"
        onClick={(e) => handleClick('en', enHref, e)}
        aria-current={locale === 'en' ? 'true' : undefined}
        className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium tracking-wide transition-colors duration-200 ${
          locale === 'en' ? activeClass : inactiveClass
        }`}
      >
        {labelEn}
      </a>
      <a
        href={zhHref}
        hrefLang="zh-HK"
        lang="zh-HK"
        onClick={(e) => handleClick('zh-HK', zhHref, e)}
        aria-current={locale === 'zh-HK' ? 'true' : undefined}
        className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium tracking-wide transition-colors duration-200 ${
          locale === 'zh-HK' ? activeClass : inactiveClass
        }`}
      >
        {labelZh}
      </a>
    </div>
  );
}
