import { motion } from 'framer-motion';
import {
  Smartphone,
  MessageCircle,
  SlidersHorizontal,
  ArrowRight,
  ArrowDown,
  Check,
  Info,
} from 'lucide-react';
import {
  SERVICE_OPTIONS,
  FOCUS_RING_SURFACE as focusRing,
} from '../../src/constants/site';

const NUBIT_FLOW_STEPS = [
  {
    step: '01 · Catálogo',
    title: 'Elección desde el celular',
    description:
      'Los clientes recorren los modelos disponibles con sus fotos y precios claros.',
    icon: Smartphone,
    accent:
      'border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-300',
  },
  {
    step: '02 · WhatsApp',
    title: 'Pedido armado y directo',
    description:
      'Cuando eligen lo que buscan, el pedido se prepara y llega ordenado al WhatsApp de Nubit.',
    icon: MessageCircle,
    accent:
      'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-300',
  },
  {
    step: '03 · Panel propio',
    title: 'Control diario sin depender',
    description:
      'El encargado actualiza precios, cambia fotos y marca disponibilidad desde su panel.',
    icon: SlidersHorizontal,
    accent:
      'border-sky-200 bg-sky-50 text-sky-700 dark:border-cyan-400/25 dark:bg-cyan-500/15 dark:text-cyan-300',
  },
];

const NUBIT_POINTS = [
  'Catálogo pensado para consultar modelos y precios cómodamente desde el teléfono.',
  'Pedido listo por WhatsApp para continuar la venta rápido y sin idas y vueltas.',
  'Panel propio donde el encargado actualiza precios, fotos y disponibilidad en minutos.',
];

export default function PreviewCaseNubit({ onOpenContact }) {
  return (
    <section
      id="caso-nubit"
      className="relative scroll-mt-28 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-6 shadow-sm sm:p-10 lg:p-12 dark:border-white/[0.09] dark:bg-[#0B0C10] dark:shadow-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-indigo-500/[0.08] blur-[90px] dark:bg-cyan-500/[0.10]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-indigo-500/45 to-transparent dark:via-cyan-400/50"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Column: Honest Editorial Story */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-indigo-700 dark:text-cyan-300">
                Caso real · Nubit
              </span>

              <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-3xl dark:text-white">
                Un catálogo que resuelve el día a día de un negocio real.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-zinc-700 sm:text-[15px] dark:text-zinc-300">
                En Nubit, los clientes eligen sus celulares y preparan el pedido por WhatsApp.
                El encargado actualiza precios, fotos y disponibilidad desde su panel, sin
                depender de terceros para mantener el catálogo al día.
              </p>

              <ul className="mt-6 space-y-3">
                {NUBIT_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-indigo-700 dark:text-cyan-300"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenContact(SERVICE_OPTIONS[1])}
                  className={`group inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:w-auto ${focusRing}`}
                >
                  <span>Quiero un catálogo así</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Right Column: 3-Node Real Flow Diagram + Clean Spec Bar */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-zinc-200/90 bg-zinc-50/90 p-5 sm:p-6 dark:border-white/[0.08] dark:bg-[#07080B]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-3.5 dark:border-white/[0.07]">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    Flujo real de trabajo · Nubit
                  </span>
                  <span className="font-mono text-[11px] font-medium text-indigo-700 dark:text-cyan-300">
                    3 pasos simples
                  </span>
                </div>

                {/* 3 Connected Flow Nodes */}
                <ol className="mt-5 flex flex-col gap-3">
                  {NUBIT_FLOW_STEPS.map((node, idx) => {
                    const Icon = node.icon;
                    const isLast = idx === NUBIT_FLOW_STEPS.length - 1;
                    return (
                      <li key={node.step} className="flex flex-col">
                        <div className="flex items-start gap-3.5 rounded-xl border border-zinc-200/95 bg-white p-4 shadow-2xs dark:border-white/12 dark:bg-[#0D1017] dark:shadow-none">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${node.accent}`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                              {node.step}
                            </span>
                            <h3 className="mt-0.5 font-display text-sm font-semibold text-zinc-950 dark:text-white">
                              {node.title}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-zinc-700 sm:text-[13px] dark:text-zinc-300">
                              {node.description}
                            </p>
                          </div>
                        </div>

                        {!isLast && (
                          <div
                            aria-hidden="true"
                            className="flex justify-center py-1 text-zinc-400 dark:text-zinc-600"
                          >
                            <ArrowDown className="h-4 w-4" />
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>

                {/* Clean Spec Bar + Modular Note */}
                <div className="mt-5 rounded-xl border border-zinc-200/95 bg-white px-4 py-3.5 dark:border-white/12 dark:bg-[#0D1017]">
                  <dl className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <dt className="font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                        Rubro:
                      </dt>
                      <dd className="font-medium text-zinc-950 dark:text-white">
                        Venta de celulares
                      </dd>
                    </div>
                    <span
                      aria-hidden="true"
                      className="hidden h-3.5 w-px bg-zinc-300 sm:inline-block dark:bg-white/15"
                    />
                    <div className="flex items-center gap-2">
                      <dt className="font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                        Solución:
                      </dt>
                      <dd className="font-medium text-zinc-950 dark:text-white">
                        Catálogo administrable + WhatsApp
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-2.5 flex items-start gap-2 border-t border-zinc-200/70 pt-2.5 text-[11px] leading-relaxed text-zinc-600 dark:border-white/[0.07] dark:text-zinc-400">
                    <Info
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-700 dark:text-indigo-300"
                      aria-hidden="true"
                    />
                    <span>
                      Este bloque está preparado para incorporar una captura real o enlace
                      verificado de Nubit cuando decidas sumarlos.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
