import type { Locale } from '../types';
import { buildEnDictionary } from './en';
import { buildZhHkDictionary } from './zh-HK';
import type { Dictionary } from './types';

export type { Dictionary, FaqItem, PillarCopy } from './types';

export const LOCALE_COOKIE_NAME = 'vela_lang';

export function getDictionary(locale: Locale): Dictionary {
  return locale === 'zh-HK' ? buildZhHkDictionary() : buildEnDictionary();
}

function normalizeLangTag(value: string | string[] | undefined | null): string {
  if (!value) return '';
  const raw = Array.isArray(value) ? value[0] : value;
  return raw ? raw.trim().toLowerCase() : '';
}

export function resolveLocale(input: {
  searchParamLang?: string | string[] | null;
  cookieLang?: string | null;
  acceptLanguage?: string | null;
}): Locale {
  const param = normalizeLangTag(input.searchParamLang);
  if (param === 'zh-hk' || param === 'zh-hant' || param === 'zh-tw' || param === 'zh') {
    return 'zh-HK';
  }
  if (param === 'en' || param.startsWith('en-')) {
    return 'en';
  }

  const cookie = normalizeLangTag(input.cookieLang);
  if (cookie === 'zh-hk' || cookie === 'zh-hant' || cookie === 'zh-tw' || cookie === 'zh') {
    return 'zh-HK';
  }
  if (cookie === 'en' || cookie.startsWith('en-')) {
    return 'en';
  }

  const accept = normalizeLangTag(input.acceptLanguage);
  if (accept) {
    // Respect first matching supported language preference in Accept-Language
    const tokens = accept.split(',').map((part) => part.split(';')[0]?.trim() || '');
    for (const token of tokens) {
      if (token === 'zh-hk' || token === 'zh-hant' || token === 'zh-tw' || token === 'zh') {
        return 'zh-HK';
      }
      if (token === 'en' || token.startsWith('en-')) {
        return 'en';
      }
    }
  }

  return 'en';
}
