import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  ShoppingBag,
  ArrowUpRight,
  Check,
  SlidersHorizontal,
  Smartphone,
  Handshake,
} from 'lucide-react';
import {
  SERVICE_OPTIONS,
  FOCUS_RING_SURFACE as focusRing,
} from '../constants/site';

const services = [
  {
    id: 'paginas-web',
    number: '01',
    icon: Globe,
    accent:
      'from-indigo-50 to-sky-50 text-indigo-700 border-indigo-200/80 dark:from-indigo-500/20 dark:to-cyan-500/5 dark:text-white dark:border-white/10',
    badge: 'Presencia y contacto',
    title: SERVICE_OPTIONS[0],
    description:
      'Presentá tus servicios, mostrá tu trabajo y facilitá que tus clientes te contacten.',
    deliverables: [
      'Diseño a medida pensado para transmitir confianza desde el primer segundo',
      'Secciones claras para mostrar lo que hacés, tus trabajos y cómo ubicarte',
      'Botón directo a WhatsApp, formulario de consulta y lectura cómoda en celular',
    ],
    calloutLabel: 'Ideal para',
    calloutText:
      'Negocios locales, estudios y profesionales que quieren ordenar su presencia online y convertir visitas en consultas reales.',
    tags: ['Diseño a medida', 'Celular y PC', 'Contacto directo'],
    ctaLabel: 'Consultar por una página web',
  },
  {
    id: 'catalogos-administrables',
    number: '02',
    icon: ShoppingBag,
    accent:
      'from-sky-50 to-indigo-50 text-indigo-700 border-sky-200/80 dark:from-cyan-500/20 dark:to-indigo-500/5 dark:text-white dark:border-white/10',
    badge: 'Panel propio + WhatsApp',
    title: SERVICE_OPTIONS[1],
    description:
      'Mostrá tus productos con fotos y precios, actualizá la disponibilidad desde tu panel y recibí pedidos por WhatsApp.',
    deliverables: [
      'Productos organizados con fotos claras, descripciones y precios actualizados',
      'Panel simple para cargar artículos, cambiar precios y controlar disponibilidad',
      'Pedido armado por el cliente que llega ordenado directo a tu WhatsApp',
    ],
    calloutLabel: 'Ejemplo real · Nubit',
    calloutText:
      'En Nubit, los clientes eligen sus celulares y preparan el pedido por WhatsApp. El encargado actualiza precios, fotos y disponibilidad desde su panel.',
    tags: ['Panel administrable', 'Fotos y precios', 'Pedidos por WhatsApp'],
    ctaLabel: 'Consultar por un catálogo',
  },
];

const principles = [
  {
    icon: SlidersHorizontal,
    title: 'Autonomía para tu negocio',
    description:
      'Te entrego una herramienta clara para que puedas actualizar precios, fotos o disponibilidad cuando lo necesites, sin depender de nadie.',
  },
  {
    icon: Smartphone,
    title: 'Pensado para el celular',
    description:
      'La mayoría de tus clientes te va a mirar desde el teléfono: cuido que todo cargue rápido, se lea bien y sea fácil de usar.',
  },
  {
    icon: Handshake,
    title: 'Trato directo y cercano',
    description:
      'Trabajo mano a mano con vos desde la idea hasta la publicación, enfocándome en lo que realmente ayuda a tu negocio a recibir consultas y pedidos.',
  },
];

function SpotlightCard({ service, index, onSelect }) {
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
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm transition-colors duration-300 hover:border-indigo-300/80 sm:p-8 dark:border-white/[0.08] dark:bg-[#0B0C10] dark:shadow-none dark:hover:border-white/[0.16]"
    >
      {/* Interactive Mouse Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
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
            <Icon className="h-5 w-5" />
          </div>
          <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
            {service.number}
          </span>
        </div>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-300/90">
          {service.badge}
        </p>

        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-[15px] dark:text-zinc-300">
          {service.description}
        </p>

        {/* Deliverables */}
        <ul className="mt-6 space-y-3 border-t border-zinc-200/80 pt-5 dark:border-white/[0.06]">
          {service.deliverables.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
            >
              <Check className="mt-1 h-4 w-4 shrink-0 text-indigo-600 dark:text-cyan-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Balanced Example / Use-Case Callout */}
        <div className="mt-6 rounded-xl border border-indigo-200/70 bg-indigo-50/55 p-4 dark:border-white/[0.07] dark:bg-white/[0.025]">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-700 dark:text-cyan-300">
            {service.calloutLabel}
          </span>
          <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-700 dark:text-zinc-300">
            {service.calloutText}
          </p>
        </div>
      </div>

      {/* Footer Tags + Action */}
      <div className="relative mt-7 border-t border-zinc-200/80 pt-4 dark:border-white/[0.06]">
        <div className="mb-5 flex flex-wrap gap-1.5">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onSelect(service.title)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md text-sm font-semibold text-indigo-700 transition-colors hover:text-indigo-900 dark:font-medium dark:text-white dark:hover:text-indigo-300 ${focusRing}`}
        >
          {service.ctaLabel}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </motion.article>
  );
}

export default function Services({ onOpenContact }) {
  return (
    <section id="servicios" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Servicios
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-4xl">
            Dos soluciones claras para que tu negocio venda y se muestre mejor.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Creo sitios a medida y sin vueltas: podés tener una página web para presentar tus
            servicios o un catálogo administrable para gestionar tus productos y recibir pedidos.
          </p>
        </div>

        {/* 2 Balanced Service Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
          {services.map((service, index) => (
            <SpotlightCard
              key={service.id}
              service={service}
              index={index}
              onSelect={onOpenContact}
            />
          ))}
        </div>

        {/* Enfoque / Value Proposition Strip */}
        <div
          id="enfoque"
          className="mt-20 grid gap-8 border-y border-zinc-200/80 py-12 dark:border-white/[0.07] md:grid-cols-3"
        >
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-col gap-3">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-indigo-300">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
