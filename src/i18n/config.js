export const SUPPORTED_LOCALES = ['es', 'en'];

export const DEFAULT_LOCALE = 'es';

export const LOCALE_STORAGE_KEY = 'mirez-locale';

export const SITE_ORIGIN = 'https://mirezstudio.com';

export const LOCALE_SEO_CONFIG = {
  es: {
    htmlLang: 'es',
    hreflang: 'es',
    pathPrefix: '',
    path: '/',
    canonicalUrl: `${SITE_ORIGIN}/`,
  },
  en: {
    htmlLang: 'en',
    hreflang: 'en',
    pathPrefix: '/en',
    path: '/en/',
    canonicalUrl: `${SITE_ORIGIN}/en/`,
  },
};

export function normalizeLocale(raw) {
  if (typeof raw !== 'string') return null;
  const base = raw.trim().toLowerCase().split('-')[0];
  return SUPPORTED_LOCALES.includes(base) ? base : null;
}

export function getLocaleFromPathname(pathname) {
  if (typeof pathname !== 'string') return null;
  const normalized = pathname.trim().toLowerCase();
  if (normalized === '/en' || normalized.startsWith('/en/')) {
    return 'en';
  }
  return null;
}

export function detectInitialLocale() {
  // 1. Explicit localized route (/en or /en/...) always determines the initial locale
  try {
    if (typeof window !== 'undefined' && window.location) {
      const routeLocale = getLocaleFromPathname(window.location.pathname);
      if (routeLocale) return routeLocale;

      // 2. Explicit query parameter (?lang=es|en) on root route
      const params = new URLSearchParams(window.location.search);
      const queryLocale = normalizeLocale(params.get('lang'));
      if (queryLocale) return queryLocale;
    }
  } catch {
    // Ignore URL parsing errors
  }

  // 3. Explicit user preference stored in localStorage
  try {
    const saved = normalizeLocale(localStorage.getItem(LOCALE_STORAGE_KEY));
    if (saved) return saved;
  } catch {
    // Ignore storage errors in restricted environments
  }

  // 4. Browser language preference
  try {
    if (typeof navigator !== 'undefined') {
      const candidates =
        Array.isArray(navigator.languages) && navigator.languages.length > 0
          ? navigator.languages
          : [navigator.language];

      for (const candidate of candidates) {
        const matched = normalizeLocale(candidate);
        if (matched) return matched;
      }
    }
  } catch {
    // Ignore navigator errors
  }

  return DEFAULT_LOCALE;
}
