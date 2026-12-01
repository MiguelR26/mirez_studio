import { m, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { FOCUS_RING as focusRing } from '../constants/site';
import { useI18n } from '../i18n/I18nContext';

export default function Hero({ onOpenContact }) {
  const { t } = useI18n();
  const prefersReducedMotion = useReducedMotion();

  const subtleEnter = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay, ease: 'easeOut' },
        };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-28 pb-6 sm:pt-32 sm:pb-8 lg:pt-36"
    >
      {/* Sober architectural grid & single ambient glow (GPU-friendly radial gradient) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_75%_65%_at_25%_0%,#000_55%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-[4%] h-[620px] w-[920px] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08)_0%,rgba(99,102,241,0.03)_42%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.12)_0%,rgba(99,102,241,0.04)_42%,transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start text-left">
          {/* Official Approved H1 — visible from first paint (no opacity: 0) */}
          <h1 className="max-w-4xl font-display text-[36px] font-bold leading-[1.06] tracking-[-0.038em] sm:text-5xl lg:text-[60px] xl:text-[64px]">
            <span className="text-gradient-silver">{t('hero.h1Silver')}</span>
            <span className="text-gradient-accent">{t('hero.h1Accent')}</span>
          </h1>

          {/* Subtitle */}
          <m.p
            {...subtleEnter(0.06)}
            className="mt-5 max-w-2xl text-base leading-[1.7] text-zinc-700 sm:mt-6 sm:text-lg lg:text-[19px] dark:text-zinc-300"
          >
            {t('hero.subtitle')}
          </m.p>

          {/* Primary & Secondary CTAs */}
          <m.div
            {...subtleEnter(0.12)}
            className="mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={() => onOpenContact('')}
              className={`group inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:shadow-[0_0_30px_rgba(255,255,255,0.16)] dark:hover:bg-zinc-200 sm:w-auto ${focusRing}`}
            >
              <span>{t('hero.primaryCta')}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </button>

            <a
              href="#servicios"
              className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-medium text-zinc-800 transition-all duration-200 hover:border-zinc-400 hover:bg-zinc-50 dark:border-white/15 dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-white/30 dark:hover:bg-white/[0.06] sm:w-auto ${focusRing}`}
            >
              {t('hero.secondaryCta')}
            </a>
          </m.div>
        </div>

        {/* Architectural Footer Strip */}
        <m.div
          {...subtleEnter(0.16)}
          className="mt-12 flex flex-col gap-3 border-t border-zinc-200/90 pt-5 sm:mt-14 sm:flex-row sm:items-center sm:justify-between lg:mt-16 dark:border-white/[0.09]"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
            {t('hero.tagline')}
          </p>

          <a
            href="#portafolio"
            className={`group inline-flex min-h-[44px] items-center gap-2 self-start rounded-md px-1 text-xs font-medium text-indigo-700 transition-colors hover:text-indigo-950 sm:self-auto dark:text-indigo-300 dark:hover:text-white ${focusRing}`}
          >
            <span>{t('hero.portfolioLink')}</span>
            <ArrowDown
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </a>
        </m.div>
      </div>
    </section>
  );
}
