import { useState, useRef, useEffect } from 'react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { BrandLogo } from './Navbar';
import {
  CONTACT_EMAIL,
  FOCUS_RING_SURFACE as focusRing,
} from '../constants/site';

export default function Footer({ onOpenContact }) {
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
    <footer className="relative pb-12 pt-8">
      <div className="mx-auto max-w-6xl px-6">
        {/* Closing CTA Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white px-6 py-14 text-center shadow-sm sm:px-12 sm:py-20 dark:border-white/[0.09] dark:bg-[#0B0C10] dark:shadow-none">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/[0.10] blur-[90px] dark:bg-indigo-500/[0.18]" />
          <div className="pointer-events-none absolute inset-x-16 -top-px h-px bg-gradient-to-r from-transparent via-indigo-500/45 to-transparent dark:via-indigo-400/60" />

          <div className="relative mx-auto max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-indigo-600 dark:text-indigo-300">
              Hablemos
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-4xl">
              ¿Querés una página web o un catálogo para tu negocio?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              Escribime y vemos juntos qué solución se adapta mejor a lo que ofrecés y a cómo
              trabajás hoy.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => onOpenContact('')}
                className={`group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 sm:w-auto ${focusRing}`}
              >
                Contame sobre tu proyecto
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              {/* Direct mailto link + separate copy button (stacked on mobile to prevent clipping) */}
              <div className="flex w-full max-w-full flex-col items-stretch rounded-2xl border border-zinc-200 bg-zinc-50 sm:inline-flex sm:w-auto sm:flex-row sm:items-center sm:rounded-full dark:border-white/12 dark:bg-white/[0.03]">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-t-2xl px-4 py-3 font-mono text-xs text-zinc-800 transition-colors hover:bg-zinc-100 hover:text-zinc-950 sm:w-auto sm:rounded-l-full sm:rounded-tr-none dark:text-zinc-200 dark:hover:bg-white/[0.06] dark:hover:text-white ${focusRing}`}
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-300" />
                  <span className="break-all sm:break-normal">{CONTACT_EMAIL}</span>
                </a>
                <span
                  aria-hidden="true"
                  className="h-px w-full bg-zinc-200 sm:h-5 sm:w-px dark:bg-white/12"
                />
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={`Copiar ${CONTACT_EMAIL}`}
                  className={`inline-flex w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-b-2xl px-4 py-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 sm:w-auto sm:rounded-r-full sm:rounded-bl-none sm:px-3.5 sm:py-3 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white ${focusRing}`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-300">
                        Correo copiado
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Correo copiado al portapapeles.' : ''}
              </span>
            </div>
          </div>
        </div>

        {/* Minimal Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200/80 pt-8 text-xs text-zinc-500 dark:border-white/[0.07] sm:flex-row">
          <BrandLogo />
          <p>© {new Date().getFullYear()} Mirez Studio. Páginas web y catálogos administrables.</p>
        </div>
      </div>
    </footer>
  );
}
