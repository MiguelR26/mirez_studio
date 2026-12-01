import { useState, useRef, useEffect } from 'react';
import { ArrowRight, ArrowLeft, Check, Copy, Mail } from 'lucide-react';
import { PreviewBrandLogo } from './PreviewNavbar';
import {
  CONTACT_EMAIL,
  FOCUS_RING_SURFACE as focusRing,
} from '../../src/constants/site';
import { useI18n } from '../i18n/I18nContext';

export default function PreviewFooter({ onOpenContact }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copyEmail = async () => {
    if (!navigator?.clipboard?.writeText) {
      return;
    }
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="relative pt-8 pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Closing CTA Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white px-5 py-14 text-center shadow-sm sm:px-12 sm:py-20 dark:border-white/[0.09] dark:bg-[#0B0C10] dark:shadow-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/[0.10] blur-[90px] dark:bg-indigo-500/[0.18]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-16 -top-px h-px bg-gradient-to-r from-transparent via-indigo-500/45 to-transparent dark:via-indigo-400/60"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
              {t('footer.eyebrow')}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-4xl">
              {t('footer.title')}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              {t('footer.subtitle')}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => onOpenContact('')}
                className={`group inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:w-auto ${focusRing}`}
              >
                <span>{t('footer.primaryCta')}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </button>

              {/* Direct mailto link + separate copy button (stacked on mobile to prevent clipping) */}
              <div className="flex w-full max-w-full flex-col items-stretch rounded-2xl border border-zinc-300/90 bg-zinc-50 sm:inline-flex sm:w-auto sm:flex-row sm:items-center sm:rounded-full dark:border-white/15 dark:bg-white/[0.03]">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-t-2xl px-4 py-2.5 font-mono text-xs text-zinc-800 transition-colors hover:bg-zinc-100 hover:text-zinc-950 sm:w-auto sm:rounded-l-full sm:rounded-tr-none dark:text-zinc-200 dark:hover:bg-white/[0.06] dark:hover:text-white ${focusRing}`}
                >
                  <Mail
                    className="h-3.5 w-3.5 shrink-0 text-indigo-700 dark:text-indigo-300"
                    aria-hidden="true"
                  />
                  <span className="break-all sm:break-normal">{CONTACT_EMAIL}</span>
                </a>
                <span
                  aria-hidden="true"
                  className="h-px w-full bg-zinc-300/80 sm:h-5 sm:w-px dark:bg-white/15"
                />
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={`${t('footer.copyAriaPrefix')} ${CONTACT_EMAIL}`}
                  className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-b-2xl px-4 py-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 sm:w-auto sm:rounded-r-full sm:rounded-bl-none sm:px-4 dark:text-zinc-200 dark:hover:bg-white/[0.06] dark:hover:text-white ${focusRing}`}
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span className="text-emerald-800 dark:text-emerald-300">
                        {t('footer.copied')}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-3.5 w-3.5 shrink-0 text-zinc-600 dark:text-zinc-400"
                        aria-hidden="true"
                      />
                      <span>{t('footer.copy')}</span>
                    </>
                  )}
                </button>
              </div>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? t('footer.copiedAnnouncement') : ''}
              </span>
            </div>
          </div>
        </div>

        {/* Minimal Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200/80 pt-8 text-xs text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400 sm:flex-row">
          <PreviewBrandLogo />
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {t('footer.copyright')}
          </p>
          <a
            href="/"
            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-2 font-medium text-indigo-700 transition-colors hover:text-indigo-950 dark:text-indigo-300 dark:hover:text-white ${focusRing}`}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('footer.backToCurrent')}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
