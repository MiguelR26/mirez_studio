import { motion } from 'framer-motion';
import {
  MessageSquare,
  Layers,
  Rocket,
  SlidersHorizontal,
  Smartphone,
  Handshake,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

const STEP_ICONS = [MessageSquare, Layers, Rocket];

const PILLAR_ICONS = {
  autonomia: SlidersHorizontal,
  celular: Smartphone,
  trato: Handshake,
};

export default function PreviewProcess() {
  const { t, dict } = useI18n();
  const steps = dict.process.steps;
  const pillars = dict.process.pillars;

  return (
    <section
      id="proceso"
      className="relative scroll-mt-28 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
            {t('process.eyebrow')}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-4xl">
            {t('process.title')}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t('process.subtitle')}
          </p>
        </div>

        {/* 3 Clear Steps */}
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = STEP_ICONS[index] || MessageSquare;
            return (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-xs dark:border-white/[0.09] dark:bg-[#0B0C10] dark:shadow-none"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-white/12 dark:bg-white/[0.04] dark:text-indigo-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>

        {/* Integrated 3 Pillars Strip */}
        <div
          id="enfoque"
          className="mt-14 grid gap-8 border-y border-zinc-200/90 py-10 md:grid-cols-3 dark:border-white/[0.08]"
        >
          {pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || SlidersHorizontal;
            return (
              <div key={pillar.id} className="flex flex-col gap-3">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-white/12 dark:bg-white/[0.04] dark:text-cyan-300">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
