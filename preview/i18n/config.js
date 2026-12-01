export const SUPPORTED_LOCALES = ['es', 'en'];

export const DEFAULT_LOCALE = 'es';

export const LOCALE_STORAGE_KEY = 'mirez-preview-locale';

export const SERVICE_IDS = [
  'paginas-web',
  'catalogos-administrables',
  'asesoria',
];

// Prepared for Stage 3 international SEO without enabling routes yet
export const LOCALE_SEO_CONFIG = {
  es: { htmlLang: 'es', hreflang: 'es', pathPrefix: '' },
  en: { htmlLang: 'en', hreflang: 'en', pathPrefix: '/en' },
};

export function normalizeLocale(raw) {
  if (typeof raw !== 'string') return null;
  const base = raw.trim().toLowerCase().split('-')[0];
  return SUPPORTED_LOCALES.includes(base) ? base : null;
}

export function detectInitialLocale() {
  // 1. Persisted user preference in localStorage takes priority in preview
  try {
    const saved = normalizeLocale(localStorage.getItem(LOCALE_STORAGE_KEY));
    if (saved) return saved;
  } catch {
    // Ignore storage errors in restricted environments
  }

  // 2. Browser language preference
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

  // 3. Optional Stage 3 readiness: fallback check for ?lang= or /en path if no storage/browser match
  try {
    if (typeof window !== 'undefined' && window.location) {
      const params = new URLSearchParams(window.location.search);
      const queryLocale = normalizeLocale(params.get('lang'));
      if (queryLocale) return queryLocale;

      if (window.location.pathname.toLowerCase().startsWith('/en')) {
        return 'en';
      }
    }
  } catch {
    // Ignore URL parsing errors
  }

  return DEFAULT_LOCALE;
}
