import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import esDict from './es.json';
import enDict from './en.json';
import {
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  LOCALE_SEO_CONFIG,
  normalizeLocale,
  detectInitialLocale,
} from './config';

const DICTIONARIES = {
  es: esDict,
  en: enDict,
};

function getByPath(obj, path) {
  if (!obj || typeof path !== 'string') return undefined;
  return path.split('.').reduce((acc, part) => {
    if (acc && Object.prototype.hasOwnProperty.call(acc, part)) {
      return acc[part];
    }
    return undefined;
  }, obj);
}

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(detectInitialLocale);

  // Persist user preference only on explicit manual language selection
  const setLocale = useCallback((nextLocale) => {
    const normalized = normalizeLocale(nextLocale);
    if (!normalized) return;
    setLocaleState(normalized);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, normalized);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const dict = DICTIONARIES[locale] || DICTIONARIES[DEFAULT_LOCALE];

  useEffect(() => {
    const seoConfig =
      LOCALE_SEO_CONFIG[locale] || LOCALE_SEO_CONFIG[DEFAULT_LOCALE];

    if (typeof document !== 'undefined') {
      document.documentElement.lang = seoConfig.htmlLang;

      if (dict?.meta?.title) {
        document.title = dict.meta.title;
      }

      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription && dict?.meta?.description) {
        metaDescription.setAttribute('content', dict.meta.description);
      }
    }
  }, [locale, dict]);

  const t = useCallback(
    (key, params) => {
      const value =
        getByPath(dict, key) ?? getByPath(DICTIONARIES[DEFAULT_LOCALE], key);

      if (typeof value !== 'string') {
        return value !== undefined ? value : key;
      }

      if (!params) return value;

      return value.replace(/\{(\w+)\}/g, (match, token) =>
        Object.prototype.hasOwnProperty.call(params, token)
          ? String(params[token])
          : match
      );
    },
    [dict]
  );

  const contextValue = useMemo(
    () => ({
      locale,
      setLocale,
      t,
      dict,
      supportedLocales: SUPPORTED_LOCALES,
    }),
    [locale, setLocale, t, dict]
  );

  return (
    <I18nContext.Provider value={contextValue}>{children}</I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return ctx;
}
