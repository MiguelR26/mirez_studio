import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react';
import { FOCUS_RING as focusRing } from '../../src/constants/site';
import { useI18n } from '../i18n/I18nContext';

export function PreviewBrandLogo({ className = '' }) {
  return (
    <a
      href="#inicio"
      className={`group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-1 ${focusRing} ${className}`}
    >
      <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white shadow-xs transition-all duration-300 group-hover:border-indigo-400/60 dark:border-white/15 dark:bg-white/[0.04] dark:shadow-[0_0_20px_rgba(99,102,241,0.18)] dark:group-hover:border-indigo-400/40 dark:group-hover:shadow-[0_0_24px_rgba(99,102,241,0.35)]">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="text-zinc-900 dark:text-white"
        >
          <path
            d="M4 19V5L12 13L20 5V19"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="18.5"
            r="1.6"
            className="fill-indigo-600 dark:fill-[#67E8F9]"
          />
        </svg>
      </div>
      <span className="font-display text-[15px] font-semibold tracking-tight text-zinc-950 dark:text-white">
        Mirez
        <span className="font-normal text-zinc-600 dark:text-zinc-400">
          {' '}
          Studio
        </span>
      </span>
    </a>
  );
}

function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

  const options = [
    {
      code: 'es',
      label: 'ES',
      ariaLabel: t('nav.language.switchToEs'),
    },
    {
      code: 'en',
      label: 'EN',
      ariaLabel: t('nav.language.switchToEn'),
    },
  ];

  return (
    <div
      role="group"
      aria-label={t('nav.language.groupLabel')}
      className="inline-flex h-11 shrink-0 items-center rounded-lg border border-zinc-300/90 bg-white px-1 shadow-xs dark:border-white/15 dark:bg-white/[0.04] dark:shadow-none"
    >
      {options.map((opt, idx) => {
        const isActive = locale === opt.code;
        return (
          <div key={opt.code} className="inline-flex items-center">
            <button
              type="button"
              lang={opt.code}
              aria-pressed={isActive}
              aria-label={opt.ariaLabel}
              onClick={() => setLocale(opt.code)}
              className={`inline-flex h-11 min-w-[34px] cursor-pointer items-center justify-center font-mono text-xs ${focusRing}`}
            >
              <span
                className={
                  isActive
                    ? 'rounded-[5px] bg-zinc-100 px-1.5 py-1 font-semibold text-zinc-950 dark:bg-white/[0.12] dark:text-white'
                    : 'rounded-[5px] px-1.5 py-1 font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }
              >
                {opt.label}
              </span>
            </button>
            {idx === 0 && (
              <span
                aria-hidden="true"
                className="select-none px-0.5 font-mono text-[11px] text-zinc-400 dark:text-zinc-600"
              >
                /
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ThemeToggleButton({ theme, onToggleTheme }) {
  const { t } = useI18n();
  const isDark = theme === 'dark';
  const label = isDark ? t('nav.theme.toLight') : t('nav.theme.toDark');

  return (
    <button
      type="button"
      onClick={onToggleTheme}
      aria-label={label}
      title={label}
      className={`inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-300/90 bg-white text-zinc-700 shadow-xs transition-colors duration-200 hover:border-zinc-400 hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/15 dark:bg-white/[0.04] dark:text-zinc-200 dark:shadow-none dark:hover:border-white/25 dark:hover:bg-white/[0.08] dark:hover:text-white ${focusRing}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}

export default function PreviewNavbar({ theme, onToggleTheme, onOpenContact }) {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t('nav.links.services'), href: '#servicios' },
    { label: t('nav.links.portfolio'), href: '#portafolio' },
    { label: t('nav.links.process'), href: '#proceso' },
    { label: t('nav.links.faq'), href: '#preguntas' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Discreet isolated preview ribbon */}
      <div
        role="note"
        aria-label={t('previewBanner.ariaLabel')}
        className="border-b border-indigo-200/80 bg-indigo-50/95 text-zinc-800 backdrop-blur-md dark:border-white/10 dark:bg-[#0B0D18]/95 dark:text-zinc-200"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-xs sm:px-6">
          <p className="flex items-center gap-2 leading-snug text-zinc-800 dark:text-zinc-200">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600 dark:bg-cyan-300"
            />
            <span>
              <strong className="font-semibold text-indigo-950 dark:text-white">
                {t('previewBanner.badge')}
              </strong>{' '}
              · {t('previewBanner.title')}{' '}
              <span className="hidden text-zinc-700 sm:inline dark:text-zinc-300">
                {t('previewBanner.unchangedNote')}
              </span>
            </span>
          </p>
          <a
            href="/"
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-medium text-indigo-800 underline decoration-indigo-400/70 underline-offset-2 transition-colors hover:text-indigo-950 dark:text-indigo-300 dark:decoration-indigo-400/60 dark:hover:text-white ${focusRing}`}
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t('previewBanner.backToCurrent')}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'border-b border-zinc-200/90 bg-[#F8F9FC]/90 backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#060608]/85'
            : 'border-b border-transparent bg-[#F8F9FC]/70 backdrop-blur-md dark:bg-[#060608]/60'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <PreviewBrandLogo />

          <nav
            aria-label={t('nav.ariaLabel')}
            className="hidden items-center gap-5 md:flex lg:gap-7"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-md px-1.5 text-sm font-medium text-zinc-700 transition-colors duration-200 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white ${focusRing}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Controls: LanguageSwitcher -> ThemeToggleButton -> CTA */}
          <div className="hidden items-center gap-2.5 md:flex">
            <LanguageSwitcher />
            <ThemeToggleButton theme={theme} onToggleTheme={onToggleTheme} />
            <button
              type="button"
              onClick={() => onOpenContact('')}
              className={`group inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-zinc-900 bg-zinc-950 px-5 text-sm font-medium text-white transition-all duration-200 hover:bg-zinc-800 dark:border-white/15 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 ${focusRing}`}
            >
              <span>{t('nav.cta')}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Mobile Controls: LanguageSwitcher -> ThemeToggleButton -> Menu */}
          <div className="flex items-center gap-1.5 md:hidden">
            <LanguageSwitcher />
            <ThemeToggleButton theme={theme} onToggleTheme={onToggleTheme} />
            <button
              type="button"
              aria-label={mobileOpen ? t('nav.menu.close') : t('nav.menu.open')}
              aria-expanded={mobileOpen}
              aria-controls="preview-mobile-menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-300/90 bg-white text-zinc-700 shadow-xs transition-colors hover:bg-zinc-100 dark:border-white/15 dark:bg-white/[0.04] dark:text-zinc-200 dark:shadow-none dark:hover:bg-white/[0.08] ${focusRing}`}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="preview-mobile-menu"
          className="border-b border-zinc-200 bg-white/98 px-6 py-5 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-[#0A0A0E]/98 dark:shadow-none md:hidden"
        >
          <nav aria-label={t('nav.mobileAriaLabel')} className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`inline-flex min-h-[44px] items-center rounded-lg px-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-200 dark:hover:bg-white/[0.05] dark:hover:text-white ${focusRing}`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact('');
              }}
              className={`mt-3 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 ${focusRing}`}
            >
              <span>{t('nav.cta')}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
