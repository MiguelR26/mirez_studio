import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Globe,
  ShoppingBag,
  CheckCircle2,
  SlidersHorizontal,
  MessageCircle,
} from 'lucide-react';
import { FOCUS_RING as focusRing } from '../constants/site';

const showcaseTabs = [
  {
    id: 'web',
    label: 'Página web',
    icon: Globe,
    tag: 'Presencia profesional',
    title: 'Tu negocio bien presentado y listo para recibir consultas',
    panelHeader: 'tunegocio.com',
    statusText: 'Lista para compartir',
    highlights: [
      { label: 'Enfoque', value: 'Servicios y trabajos' },
      { label: 'Contacto', value: 'WhatsApp y formulario' },
      { label: 'Dispositivos', value: 'Celular y computadora' },
    ],
    previewItems: [
      {
        title: 'Presentación clara de lo que hacés',
        detail: 'Tus clientes entienden tus servicios apenas entran.',
        badge: 'Portada',
      },
      {
        title: 'Muestra de tus trabajos',
        detail: 'Fotos y casos reales para transmitir confianza.',
        badge: 'Respaldo',
      },
      {
        title: 'Contacto en un toque',
        detail: 'Botón directo a WhatsApp y formulario simple.',
        badge: 'Consultas',
      },
    ],
    footerLeft: 'Carga rápida y diseño adaptable',
    footerRight: 'Hecha a medida',
  },
  {
    id: 'catalogo',
    label: 'Catálogo administrable',
    icon: ShoppingBag,
    tag: 'Panel propio + WhatsApp',
    title: 'Actualizá tus productos cuando quieras y recibí pedidos ordenados',
    panelHeader: 'panel / catálogo',
    statusText: 'Cambios al instante',
    highlights: [
      { label: 'Gestión', value: 'Fotos, precios y stock' },
      { label: 'Pedidos', value: 'Armados por WhatsApp' },
      { label: 'Caso real', value: 'Nubit (celulares)' },
    ],
    previewItems: [
      {
        title: 'Subí o editá productos desde tu panel',
        detail: 'Cambiá precios, fotos o disponibilidad en segundos.',
        badge: 'Panel',
      },
      {
        title: 'Catálogo cómodo desde el celular',
        detail: 'Tus clientes recorren productos y eligen lo que buscan.',
        badge: 'Catálogo',
      },
      {
        title: 'Pedido listo en tu WhatsApp',
        detail: 'Recibís el detalle elegido para cerrar la venta rápido.',
        badge: 'WhatsApp',
      },
    ],
    footerLeft: 'Sin depender de terceros para actualizar',
    footerRight: 'Administración simple',
  },
];

export default function Hero({ onOpenContact }) {
  const [activeTab, setActiveTab] = useState(showcaseTabs[0]);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Subtle Architectural Grid & Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_68%_55%_at_50%_0%,#000_65%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-indigo-500/[0.11] blur-[120px] dark:bg-indigo-500/[0.14]" />
      <div className="pointer-events-none absolute top-24 left-1/2 h-[220px] w-[420px] -translate-x-1/2 rounded-full bg-sky-400/[0.10] blur-[95px] dark:bg-cyan-400/[0.08]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-zinc-200/90 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-xs backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:shadow-none"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 dark:bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            </span>
            <span>Disponible para nuevos proyectos</span>
            <span className="text-zinc-300 dark:text-zinc-600">·</span>
            <span className="font-mono text-[11px] text-indigo-600 dark:text-indigo-300">
              Mirez Studio
            </span>
          </motion.div>

          {/* Main Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-4xl font-bold tracking-[-0.035em] leading-[1.1] sm:text-5xl lg:text-[58px]"
          >
            <span className="text-gradient-silver">
              Creación de páginas web y catálogos{' '}
            </span>
            <span className="text-gradient-accent">
              que tu negocio puede administrar
            </span>
          </motion.h1>

          {/* Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
          >
            Diseño y desarrollo sitios claros, rápidos y pensados para el día a día de tu
            negocio. Podés presentar tus servicios con una web profesional o mostrar tus
            productos en un catálogo con panel propio para actualizar precios, fotos y
            recibir pedidos por WhatsApp.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-9 flex flex-col items-center gap-3.5 sm:flex-row"
          >
            <button
              type="button"
              onClick={() => onOpenContact('')}
              className={`group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:shadow-[0_0_30px_rgba(255,255,255,0.16)] dark:hover:bg-zinc-200 sm:w-auto ${focusRing}`}
            >
              Contame sobre tu negocio
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <a
              href="#servicios"
              className={`inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-medium text-zinc-800 transition-all duration-200 hover:border-zinc-400 hover:bg-zinc-50 dark:border-white/12 dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-white/25 dark:hover:bg-white/[0.06] sm:w-auto ${focusRing}`}
            >
              Ver servicios
            </a>
          </motion.div>
        </div>

        {/* Interactive Preview Window */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34 }}
          className="mx-auto mt-16 max-w-4xl"
        >
          <div className="relative rounded-2xl border border-zinc-200/90 bg-white/95 p-2 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-[#0B0C10]/90 dark:shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            <div className="pointer-events-none absolute inset-x-12 -top-px h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent dark:via-indigo-400/50" />

            {/* Window Chrome & Mode Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 px-4 py-3 dark:border-white/[0.07]">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-white/15" />
                <span className="ml-2 font-mono text-[11px] text-zinc-500">
                  mirez-studio / soluciones
                </span>
              </div>

              <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100/80 p-1 dark:border-white/[0.07] dark:bg-white/[0.02]">
                {showcaseTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab.id === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-200 ${focusRing} ${
                        isActive
                          ? 'bg-white text-zinc-950 shadow-xs dark:bg-white/10 dark:text-white dark:shadow-sm'
                          : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Panel Content */}
            <div className="p-5 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-6 md:grid-cols-5"
                >
                  {/* Left: Key Details */}
                  <div className="flex flex-col justify-between md:col-span-2">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                        {activeTab.id === 'web' ? (
                          <MessageCircle className="h-3 w-3" />
                        ) : (
                          <SlidersHorizontal className="h-3 w-3" />
                        )}
                        {activeTab.tag}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-zinc-950 dark:text-white">
                        {activeTab.title}
                      </h3>
                    </div>

                    <div className="mt-6 space-y-2.5">
                      {activeTab.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between rounded-lg border border-zinc-200/80 bg-zinc-50 px-3.5 py-2.5 dark:border-white/[0.06] dark:bg-white/[0.02]"
                        >
                          <span className="text-xs text-zinc-600 dark:text-zinc-400">
                            {item.label}
                          </span>
                          <span className="font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Business-Friendly Preview */}
                  <div className="flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-zinc-50/90 p-4 sm:p-5 md:col-span-3 dark:border-white/[0.07] dark:bg-[#060609]">
                    <div className="mb-4 flex items-center justify-between border-b border-zinc-200/80 pb-2.5 dark:border-white/[0.06]">
                      <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                        {activeTab.panelHeader}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" />
                        {activeTab.statusText}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {activeTab.previewItems.map((item) => (
                        <div
                          key={item.title}
                          className="flex items-start justify-between gap-3 rounded-lg border border-zinc-200/80 bg-white px-3.5 py-3 shadow-2xs dark:border-white/[0.06] dark:bg-white/[0.02] dark:shadow-none"
                        >
                          <div>
                            <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
                              {item.title}
                            </p>
                            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                              {item.detail}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-medium text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-300">
                            {item.badge}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-zinc-200/80 pt-3 text-[11px] text-zinc-500 dark:border-white/[0.06]">
                      <span>{activeTab.footerLeft}</span>
                      <span className="font-mono text-indigo-600 dark:text-indigo-300">
                        {activeTab.footerRight}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
