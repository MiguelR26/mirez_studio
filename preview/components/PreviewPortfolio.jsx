import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import nubitLogo from '../assets/logo-nubit.png';
import { FOCUS_RING_SURFACE as focusRing } from '../../src/constants/site';
import { useI18n } from '../i18n/I18nContext';

export const PORTFOLIO_PROJECT_DEFS = [
  {
    id: 'nubit',
    index: '01',
    url: 'https://nubit-tienda.onrender.com/',
    logo: nubitLogo,
    logoWidth: 320,
    logoHeight: 320,
    inquiryServiceId: 'catalogos-administrables',
  },
];

function isSafeHttpUrl(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function PortfolioProjectCard({ project, isFeaturedSingle, onOpenContact }) {
  const { t } = useI18n();
  const prefersReducedMotion = useReducedMotion();
  const safeUrl = isSafeHttpUrl(project.url) ? project.url : null;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`group relative overflow-hidden rounded-3xl border border-zinc-200/95 bg-white shadow-sm transition-colors duration-300 hover:border-indigo-300/80 dark:border-white/[0.10] dark:bg-[#0B0C10] dark:shadow-none dark:hover:border-white/20 ${
        isFeaturedSingle ? 'grid lg:grid-cols-12' : 'flex flex-col'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-indigo-500/45 to-transparent dark:via-violet-400/50"
      />

      {/* Editorial Logo Showcase */}
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-zinc-100/90 via-indigo-50/55 to-violet-50/75 p-10 sm:p-12 dark:from-[#0E1019] dark:via-[#0B0D15] dark:to-[#131024] ${
          isFeaturedSingle
            ? 'min-h-[260px] border-b border-zinc-200/85 lg:col-span-5 lg:min-h-[340px] lg:border-r lg:border-b-0 dark:border-white/[0.08]'
            : 'min-h-[240px] border-b border-zinc-200/85 dark:border-white/[0.08]'
        }`}
      >
        {/* Subtle architectural grid & violet ambient halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70 dark:opacity-55"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-52 w-52 rounded-full bg-violet-500/18 blur-3xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-violet-500/24"
        />

        {/* Project Index */}
        <span className="absolute top-5 left-5 rounded-md border border-zinc-200/90 bg-white/85 px-2.5 py-1 font-mono text-xs font-medium text-zinc-700 backdrop-blur-xs dark:border-white/12 dark:bg-[#0B0C10]/80 dark:text-zinc-300">
          {project.index}
        </span>

        {/* Double translucent ring + pure white circular medallion */}
        <div className="relative rounded-full border border-violet-300/60 bg-white/45 p-2.5 shadow-sm backdrop-blur-xs transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none dark:border-violet-400/25 dark:bg-white/[0.05]">
          <div className="h-36 w-36 overflow-hidden rounded-full bg-white p-1.5 shadow-md ring-1 ring-zinc-950/5 sm:h-44 sm:w-44">
            <img
              src={project.logo}
              alt={project.logoAlt}
              width={project.logoWidth}
              height={project.logoHeight}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Editorial Details */}
      <div
        className={`relative flex flex-col justify-between p-6 sm:p-8 lg:p-10 ${
          isFeaturedSingle ? 'lg:col-span-7' : 'flex-1'
        }`}
      >
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-700 dark:text-cyan-300">
            {project.category}
          </p>

          <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            {project.name}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-zinc-700 sm:text-[15px] dark:text-zinc-300">
            {project.description}
          </p>

          <div className="mt-6 border-t border-zinc-200/80 pt-5 dark:border-white/[0.08]">
            <span className="block font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              {t('portfolio.servicesHeading')}
            </span>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.services.map((serviceTag) => (
                <li
                  key={serviceTag}
                  className="rounded-md border border-zinc-200/95 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
                >
                  {serviceTag}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          {safeUrl && (
            <a
              href={safeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`group/btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:w-auto ${focusRing}`}
            >
              <span>{t('portfolio.visitProject')}</span>
              <span className="sr-only"> {t('portfolio.opensInNewTab')}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </a>
          )}

          <button
            type="button"
            onClick={() => onOpenContact(project.inquiryServiceId)}
            className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50 hover:text-zinc-950 dark:border-white/15 dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-white/30 dark:hover:bg-white/[0.06] dark:hover:text-white sm:w-auto ${focusRing}`}
          >
            {t('portfolio.similarProjectCta')}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function PreviewPortfolio({ onOpenContact }) {
  const { t, dict } = useI18n();

  const projects = PORTFOLIO_PROJECT_DEFS.map((def) => ({
    ...def,
    ...dict.portfolio.projects[def.id],
  }));

  const count = projects.length;
  const isFeaturedSingle = count === 1;
  const formattedCount = String(count).padStart(2, '0');
  const countLabel =
    count === 1
      ? `${formattedCount} ${t('portfolio.countSingular')}`
      : `${formattedCount} ${t('portfolio.countPlural')}`;

  return (
    <section
      id="portafolio"
      className="relative scroll-mt-28 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header + Dynamic Counter */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
              {t('portfolio.eyebrow')}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-4xl dark:text-white">
              {t('portfolio.title')}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t('portfolio.subtitle')}
            </p>
          </div>

          <p className="shrink-0 font-mono text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
            {countLabel}
          </p>
        </div>

        {/* Adaptive Layout: Featured horizontal for 1 project, balanced grid for 2+ */}
        <div
          className={
            isFeaturedSingle
              ? 'mt-12'
              : 'mt-12 grid gap-6 md:grid-cols-2 lg:gap-8'
          }
        >
          {projects.map((project) => (
            <PortfolioProjectCard
              key={project.id}
              project={project}
              isFeaturedSingle={isFeaturedSingle}
              onOpenContact={onOpenContact}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
