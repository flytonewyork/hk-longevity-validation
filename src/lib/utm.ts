import type { Locale, TierId, UtmParams } from './types';

export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

export function extractUtmParams(
  input?:
    | URLSearchParams
    | Record<string, string | string[] | undefined | null>
    | null
): UtmParams {
  const result: UtmParams = {};
  if (!input) return result;

  for (const key of UTM_KEYS) {
    let raw: string | null | undefined;
    if (input instanceof URLSearchParams) {
      raw = input.get(key);
    } else {
      const value = input[key];
      raw = Array.isArray(value) ? value[0] : value;
    }
    const trimmed = raw?.trim();
    if (trimmed) {
      result[key] = trimmed;
    }
  }

  return result;
}

export function hasUtmParams(utm?: UtmParams | null): boolean {
  if (!utm) return false;
  return UTM_KEYS.some((k) => Boolean(utm[k]?.trim()));
}

export function buildQueryString(options: {
  lang?: Locale;
  tier?: TierId;
  utm?: UtmParams | null;
  extra?: Record<string, string | undefined | null>;
}): string {
  const params = new URLSearchParams();

  if (options.lang) {
    params.set('lang', options.lang);
  }
  if (options.tier) {
    params.set('tier', options.tier);
  }
  if (options.utm) {
    for (const key of UTM_KEYS) {
      const value = options.utm[key]?.trim();
      if (value) {
        params.set(key, value);
      }
    }
  }
  if (options.extra) {
    for (const [key, value] of Object.entries(options.extra)) {
      const trimmed = value?.trim();
      if (trimmed) {
        params.set(key, trimmed);
      }
    }
  }

  return params.toString();
}

export function buildHrefWithParams(
  pathname: string,
  options: {
    lang?: Locale;
    tier?: TierId;
    utm?: UtmParams | null;
    extra?: Record<string, string | undefined | null>;
  }
): string {
  const qs = buildQueryString(options);
  return qs ? `${pathname}?${qs}` : pathname;
}
