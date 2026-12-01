import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, ShoppingBag, ArrowUpRight, ArrowDown, Check } from 'lucide-react';
import { FOCUS_RING_SURFACE as focusRing } from '../../src/constants/site';
import { useI18n } from '../i18n/I18nContext';

const SERVICE_META = [
  {
    id: 'paginas-web',
    icon: Globe,
    accent:
      'from-indigo-50 to-sky-50 text-indigo-700 border-indigo-200/80 dark:from-indigo-500/20 dark:to-cyan-500/10 dark:text-white dark:border-white/15',
    caseHref: null,
  },
  {
    id: 'catalogos-administrables',
    icon: ShoppingBag,
    accent:
      'from-sky-50 to-indigo-50 text-indigo-700 border-sky-200/80 dark:from-cyan-500/20 dark:to-indigo-500/10 dark:text-white dark:border-white/15',
    caseHref: '#portafolio',
  },
];

function ServiceSpotlightCard({ service, index, onSelect }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const Icon = service.icon;

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm transition-colors duration-300 hover:border-indigo-300/80 sm:p-8 dark:border-white/[0.09] dark:bg-[#0B0C10] dark:shadow-none dark:hover:border-white/20"
    >
      {/* Subtle Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300 motion-reduce:hidden"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(460px circle at ${coords.x}px ${coords.y}px, rgba(99, 102, 241, 0.10), transparent 65%)`,
        }}
      />

      <div className="relative">
        {/* Card Header */}
        <div className="flex items-center justify-between">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br ${service.accent}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {service.number}
          </span>
        </div>

        <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
          {service.badge}
        </p>

        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-[15px] dark:text-zinc-300">
          {service.description}
        </p>

        {/* Deliverables */}
        <ul className="mt-6 space-y-3 border-t border-zinc-200/80 pt-5 dark:border-white/[0.08]">
          {service.deliverables.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
            >
              <Check
                className="mt-1 h-4 w-4 shrink-0 text-indigo-700 dark:text-cyan-300"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Callout */}
        <div className="mt-6 rounded-xl border border-indigo-200/80 bg-indigo-50/55 p-4 dark:border-white/[0.09] dark:bg-white/[0.03]">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-700 dark:text-cyan-300">
            {service.calloutLabel}
          </span>
          <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-700 dark:text-zinc-300">
            {service.calloutText}
          </p>
          {service.caseHref && service.caseAnchorLabel && (
            <a
              href={service.caseHref}
              className={`mt-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-md text-xs font-semibold text-indigo-800 underline decoration-indigo-400/70 underline-offset-4 transition-colors hover:text-indigo-950 dark:text-cyan-300 dark:decoration-cyan-400/50 dark:hover:text-white ${focusRing}`}
            >
              <span>{service.caseAnchorLabel}</span>
              <ArrowDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Footer Tags + Accessible CTA */}
      <div className="relative mt-7 border-t border-zinc-200/80 pt-4 dark:border-white/[0.08]">
        <div className="mb-4 flex flex-wrap gap-1.5">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onSelect(service.id)}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-1 text-sm font-semibold text-indigo-700 transition-colors hover:text-indigo-950 dark:font-medium dark:text-white dark:hover:text-indigo-300 ${focusRing}`}
        >
          <span>{service.ctaLabel}</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  );
}

export default function PreviewServices({ onOpenContact }) {
  const { t, dict } = useI18n();

  const services = SERVICE_META.map((meta) => ({
    ...meta,
    ...dict.services.items[meta.id],
  }));

  return (
    <section
      id="servicios"
      className="relative scroll-mt-28 pt-8 pb-20 sm:pt-10 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
            {t('services.eyebrow')}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-4xl">
            {t('services.title')}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {services.map((service, index) => (
            <ServiceSpotlightCard
              key={service.id}
              service={service}
              index={index}
              onSelect={onOpenContact}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
