import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FOCUS_RING_SURFACE as focusRing } from '../constants/site';
import { useI18n } from '../i18n/I18nContext';

export default function FAQ() {
  const { t, dict } = useI18n();
  const [openId, setOpenId] = useState(null);

  const items = dict.faq.items;

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="preguntas" className="relative scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
            {t('faq.eyebrow')}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-4xl">
            {t('faq.title')}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t('faq.subtitle')}
          </p>
        </div>

        <div className="mt-10 divide-y divide-zinc-200/90 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-xs dark:divide-white/[0.08] dark:border-white/[0.09] dark:bg-[#0B0C10] dark:shadow-none">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `${item.id}-button`;
            const panelId = `${item.id}-panel`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className={`flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 bg-transparent px-5 py-4 text-left transition-colors hover:bg-zinc-50 sm:px-6 dark:bg-transparent dark:hover:bg-white/[0.04] ${focusRing}`}
                  >
                    <span className="font-display text-sm font-semibold text-zinc-950 sm:text-base dark:text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-zinc-600 transition-transform duration-200 motion-reduce:transition-none dark:text-zinc-400 ${
                        isOpen
                          ? 'rotate-180 text-indigo-700 dark:text-cyan-300'
                          : ''
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? 'visible grid-rows-[1fr] opacity-100'
                      : 'invisible grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-700 sm:px-6 sm:text-[15px] dark:text-zinc-300">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
