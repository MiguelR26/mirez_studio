import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  Loader2,
  Mail,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  SERVICE_OPTIONS,
  FIELD_LIMITS,
  FOCUS_RING_MODAL as focusRing,
} from '../constants/site';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container) {
  if (!container) return [];
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) =>
      el.getAttribute('aria-hidden') !== 'true' &&
      !el.closest('[aria-hidden="true"]') &&
      el.tabIndex >= 0
  );
}

export default function ContactModal({ isOpen, onClose, initialService }) {
  const [selectedService, setSelectedService] = useState(
    initialService && SERVICE_OPTIONS.includes(initialService)
      ? initialService
      : SERVICE_OPTIONS[0]
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Track active modal session and requests so late responses never mutate a newly opened modal
  const wasOpenRef = useRef(false);
  const openedAtRef = useRef(0);
  const sessionRef = useRef(0);
  const requestIdRef = useRef(0);
  const abortControllerRef = useRef(null);
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  const handleClose = useCallback(() => {
    sessionRef.current += 1;
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }

    setSubmitting(false);
    setErrorMessage('');

    if (submitted) {
      setSubmitted(false);
      setName('');
      setEmail('');
      setDetails('');
      setWebsite('');
    }

    onClose();
  }, [onClose, submitted]);

  // Reset transient state, capture trigger focus on open, and restore focus on close
  useEffect(() => {
    const justOpened = isOpen && !wasOpenRef.current;
    const justClosed = !isOpen && wasOpenRef.current;
    wasOpenRef.current = isOpen;

    if (justOpened) {
      openedAtRef.current = Date.now();
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      sessionRef.current += 1;
      setSubmitting(false);
      setErrorMessage('');
      setSubmitted(false);
      setSelectedService(
        initialService && SERVICE_OPTIONS.includes(initialService)
          ? initialService
          : SERVICE_OPTIONS[0]
      );

      const frameId = requestAnimationFrame(() => {
        const focusables = getFocusableElements(modalRef.current);
        if (focusables.length > 0) {
          focusables[0].focus();
        } else {
          modalRef.current?.focus();
        }
      });

      return () => cancelAnimationFrame(frameId);
    }

    if (justClosed) {
      const target = previousFocusRef.current;
      previousFocusRef.current = null;
      if (target && target.isConnected) {
        requestAnimationFrame(() => {
          target.focus();
        });
      }
    }
  }, [isOpen, initialService]);

  // Keep focus inside the dialog when transitioning to the submitted confirmation view
  useEffect(() => {
    if (!isOpen || !submitted) return;
    const frameId = requestAnimationFrame(() => {
      const focusables = getFocusableElements(modalRef.current);
      const last = focusables[focusables.length - 1];
      if (last) {
        last.focus();
      } else {
        modalRef.current?.focus();
      }
    });
    return () => cancelAnimationFrame(frameId);
  }, [isOpen, submitted]);

  // Lock body scroll while the modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Unified Esc close behavior and Tab / Shift+Tab focus trap
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusables = getFocusableElements(modalRef.current);
        if (focusables.length === 0) {
          e.preventDefault();
          modalRef.current.focus();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (active === first || !modalRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !modalRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, handleClose]);

  // Abort pending request on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const currentSession = sessionRef.current;
    const currentRequestId = ++requestIdRef.current;

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setSubmitting(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service: selectedService,
          details: details.trim(),
          website,
          startedAt: openedAtRef.current,
        }),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);

      // Ignore stale responses if the modal was closed, reopened, or superseded
      if (
        sessionRef.current !== currentSession ||
        requestIdRef.current !== currentRequestId
      ) {
        return;
      }

      if (!response.ok || !data?.ok) {
        setErrorMessage(
          data?.error ||
            'No pudimos enviar tu consulta en este momento. Tus datos siguen guardados abajo.'
        );
        return;
      }

      setSubmitted(true);
    } catch (err) {
      if (err?.name === 'AbortError') return;
      if (
        sessionRef.current !== currentSession ||
        requestIdRef.current !== currentRequestId
      ) {
        return;
      }
      setErrorMessage(
        'No se pudo conectar con el servidor de envío. Tus datos siguen acá para que no los pierdas.'
      );
    } finally {
      if (
        sessionRef.current === currentSession &&
        requestIdRef.current === currentRequestId
      ) {
        setSubmitting(false);
        abortControllerRef.current = null;
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-zinc-950/55 backdrop-blur-sm dark:bg-black/75"
          />

          {/* Modal Card */}
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            className="relative flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl outline-none dark:border-white/12 dark:bg-[#0C0D12] dark:shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
          >
            <div className="pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent dark:via-indigo-400/60" />

            {/* Sticky Modal Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 px-6 pt-6 pb-4 sm:px-7 sm:pt-7">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                  <Sparkles className="h-3 w-3" />
                  Mirez Studio
                </span>
                <h3
                  id="contact-modal-title"
                  className="mt-1 font-display text-xl font-semibold text-zinc-950 dark:text-white"
                >
                  Contame sobre tu negocio
                </h3>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Cerrar formulario"
                className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-white ${focusRing}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="flex-1 overflow-y-auto px-6 pb-6 sm:px-7 sm:pb-7">
              {submitted ? (
                <div className="py-10 text-center" role="status" aria-live="polite">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-semibold text-zinc-950 dark:text-white">
                    Consulta enviada
                  </h4>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    Gracias{name ? `, ${name}` : ''}. Recibí tu consulta sobre{' '}
                    <span className="font-medium text-zinc-900 dark:text-zinc-200">
                      {selectedService}
                    </span>{' '}
                    y te voy a responder a{' '}
                    <span className="font-medium text-zinc-900 dark:text-zinc-200">{email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className={`mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-zinc-950 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 ${focusRing}`}
                  >
                    Volver al sitio
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-2 space-y-4">
                  {/* Honeypot field hidden from human users and assistive technologies */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="contact-website">Sitio web</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <fieldset className="m-0 border-0 p-0">
                    <legend className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      ¿Qué necesitás para tu negocio?
                    </legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {SERVICE_OPTIONS.map((option, idx) => (
                        <button
                          key={option}
                          type="button"
                          disabled={submitting}
                          onClick={() => setSelectedService(option)}
                          aria-pressed={selectedService === option}
                          className={`cursor-pointer rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-60 ${focusRing} ${
                            idx === 2 ? 'sm:col-span-2' : ''
                          } ${
                            selectedService === option
                              ? 'border-indigo-500 bg-indigo-50 text-indigo-950 dark:border-indigo-400/60 dark:bg-indigo-500/15 dark:text-white'
                              : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-400 dark:hover:border-white/20 dark:hover:text-zinc-200'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        Nombre
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.name}
                        disabled={submitting}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tu nombre"
                        className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60 dark:border-white/10 dark:bg-[#07080B] dark:text-white dark:placeholder-zinc-600 dark:focus:border-indigo-400/60"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email}
                        disabled={submitting}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@correo.com"
                        className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60 dark:border-white/10 dark:bg-[#07080B] dark:text-white dark:placeholder-zinc-600 dark:focus:border-indigo-400/60"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      Detalles del proyecto
                    </label>
                    <textarea
                      id="contact-details"
                      rows={3}
                      required
                      maxLength={FIELD_LIMITS.details}
                      disabled={submitting}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Contame brevemente a qué se dedica tu negocio y qué te gustaría mostrar o vender..."
                      className="w-full resize-none rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-400 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-60 dark:border-white/10 dark:bg-[#07080B] dark:text-white dark:placeholder-zinc-600 dark:focus:border-indigo-400/60"
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs leading-relaxed text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                        <div>
                          <p className="font-medium">{errorMessage}</p>
                          <a
                            href={`mailto:${CONTACT_EMAIL}`}
                            className={`mt-2 inline-flex items-center gap-1.5 rounded font-semibold text-rose-800 underline underline-offset-2 hover:text-rose-950 dark:text-rose-200 dark:hover:text-white ${focusRing}`}
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Escribir a {CONTACT_EMAIL}
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 ${focusRing}`}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando…
                      </>
                    ) : (
                      <>
                        Enviar consulta
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
