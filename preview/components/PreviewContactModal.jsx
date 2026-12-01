import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  CheckCircle2,
  Sparkles,
  Info,
  Mail,
  AlertCircle,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  FIELD_LIMITS,
  FOCUS_RING_MODAL as focusRing,
} from '../../src/constants/site';
import { SERVICE_IDS } from '../i18n/config';
import { useI18n } from '../i18n/I18nContext';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getFocusableElements(container) {
  if (!container) return [];
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) =>
      el.getAttribute('aria-hidden') !== 'true' &&
      !el.closest('[aria-hidden="true"]') &&
      el.tabIndex >= 0
  );
}

function resolveServiceId(candidate) {
  return candidate && SERVICE_IDS.includes(candidate)
    ? candidate
    : SERVICE_IDS[0];
}

export default function PreviewContactModal({
  isOpen,
  onClose,
  initialServiceId,
}) {
  const { t } = useI18n();
  const [selectedServiceId, setSelectedServiceId] = useState(() =>
    resolveServiceId(initialServiceId)
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const wasOpenRef = useRef(false);
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  const handleClose = useCallback(() => {
    setErrors({});
    if (submitted) {
      setSubmitted(false);
      setName('');
      setEmail('');
      setDetails('');
    }
    onClose();
  }, [onClose, submitted]);

  useEffect(() => {
    const justOpened = isOpen && !wasOpenRef.current;
    const justClosed = !isOpen && wasOpenRef.current;
    wasOpenRef.current = isOpen;

    if (justOpened) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      setSubmitted(false);
      setErrors({});
      setSelectedServiceId(resolveServiceId(initialServiceId));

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
  }, [isOpen, initialServiceId]);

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

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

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

  const clearFieldError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateForm = () => {
    const nextErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDetails = details.trim();

    if (!trimmedName) {
      nextErrors.name = 'modal.validation.nameRequired';
    } else if (trimmedName.length > FIELD_LIMITS.name) {
      nextErrors.name = 'modal.validation.nameMaxLength';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'modal.validation.emailRequired';
    } else if (trimmedEmail.length > FIELD_LIMITS.email) {
      nextErrors.email = 'modal.validation.emailMaxLength';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'modal.validation.emailInvalid';
    }

    if (!trimmedDetails) {
      nextErrors.details = 'modal.validation.detailsRequired';
    } else if (trimmedDetails.length > FIELD_LIMITS.details) {
      nextErrors.details = 'modal.validation.detailsMaxLength';
    }

    return nextErrors;
  };

  const handlePreviewSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstField = ['name', 'email', 'details'].find(
        (key) => validationErrors[key]
      );
      if (firstField) {
        document.getElementById(`preview-contact-${firstField}`)?.focus();
      }
      return;
    }

    setErrors({});
    // Isolated preview mode: never calls /api/contact or sends real emails
    setSubmitted(true);
  };

  const inputBaseClass =
    'w-full min-h-[44px] rounded-lg border border-[#85858F] bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder-zinc-600 outline-none transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/25 dark:border-white/35 dark:bg-[#07080B] dark:text-white dark:placeholder-zinc-400 dark:focus:border-indigo-400';

  const inputErrorClass =
    'border-rose-600 focus:border-rose-600 focus:ring-rose-500/25 dark:border-rose-400 dark:focus:border-rose-400';

  const selectedServiceLabel = t(`modal.services.${selectedServiceId}`);
  const trimmedName = name.trim();
  const greetingText = trimmedName
    ? t('modal.confirmation.greetingNamed', { name: trimmedName })
    : t('modal.confirmation.greetingAnonymous');

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-contact-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm dark:bg-black/75"
          />

          {/* Modal Card */}
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            className="relative flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl outline-none dark:border-white/15 dark:bg-[#0C0D12] dark:shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 -top-px h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent dark:via-indigo-400/60"
            />

            {/* Sticky Modal Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 px-6 pt-6 pb-4 sm:px-7 sm:pt-7">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {t('modal.badge')}
                </span>
                <h3
                  id="preview-contact-modal-title"
                  className="mt-1 font-display text-xl font-semibold text-zinc-950 dark:text-white"
                >
                  {t('modal.title')}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label={t('modal.closeAria')}
                className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-300 bg-zinc-50 text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/20 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:bg-white/[0.09] dark:hover:text-white ${focusRing}`}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="flex-1 overflow-y-auto px-6 pb-6 sm:px-7 sm:pb-7">
              {submitted ? (
                <div className="py-8 text-center" role="status" aria-live="polite">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-semibold text-zinc-950 dark:text-white">
                    {t('modal.confirmation.title')}
                  </h4>
                  <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                    {greetingText} {t('modal.confirmation.summaryBeforeService')}{' '}
                    <span className="font-medium text-zinc-950 dark:text-white">
                      {selectedServiceLabel}
                    </span>{' '}
                    {t('modal.confirmation.summaryMiddle')}{' '}
                    <span className="font-medium text-zinc-950 dark:text-white">
                      {email.trim()}
                    </span>
                    {t('modal.confirmation.summaryEnd')}
                  </p>

                  <div className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50/75 px-4 py-3 text-left text-xs leading-relaxed text-indigo-950 dark:border-indigo-400/25 dark:bg-indigo-500/10 dark:text-indigo-200">
                    <p className="flex items-start gap-2">
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700 dark:text-cyan-300"
                        aria-hidden="true"
                      />
                      <span>{t('modal.confirmation.previewNotice')}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className={`mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-zinc-950 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 ${focusRing}`}
                  >
                    {t('modal.confirmation.backButton')}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handlePreviewSubmit}
                  noValidate
                  className="mt-2 space-y-4"
                >
                  <fieldset className="m-0 border-0 p-0">
                    <legend className="mb-2 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                      {t('modal.serviceLegend')}
                    </legend>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {SERVICE_IDS.map((serviceId, idx) => (
                        <button
                          key={serviceId}
                          type="button"
                          onClick={() => setSelectedServiceId(serviceId)}
                          aria-pressed={selectedServiceId === serviceId}
                          className={`min-h-[44px] cursor-pointer rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-all ${focusRing} ${
                            idx === 2 ? 'sm:col-span-2' : ''
                          } ${
                            selectedServiceId === serviceId
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-950 dark:border-indigo-400 dark:bg-indigo-500/20 dark:text-white'
                              : 'border-[#85858F] bg-zinc-50 text-zinc-800 hover:border-zinc-700 hover:text-zinc-950 dark:border-white/25 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/40 dark:hover:text-white'
                          }`}
                        >
                          {t(`modal.services.${serviceId}`)}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="preview-contact-name"
                        className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        {t('modal.fields.nameLabel')}
                      </label>
                      <input
                        id="preview-contact-name"
                        type="text"
                        required
                        maxLength={FIELD_LIMITS.name}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          clearFieldError('name');
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'preview-contact-name-error' : undefined
                        }
                        placeholder={t('modal.fields.namePlaceholder')}
                        className={`${inputBaseClass} ${
                          errors.name ? inputErrorClass : ''
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="preview-contact-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1 text-xs text-rose-700 dark:text-rose-300"
                        >
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{t(errors.name)}</span>
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="preview-contact-email"
                        className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        {t('modal.fields.emailLabel')}
                      </label>
                      <input
                        id="preview-contact-email"
                        type="email"
                        required
                        maxLength={FIELD_LIMITS.email}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearFieldError('email');
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'preview-contact-email-error' : undefined
                        }
                        placeholder={t('modal.fields.emailPlaceholder')}
                        className={`${inputBaseClass} ${
                          errors.email ? inputErrorClass : ''
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="preview-contact-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1 text-xs text-rose-700 dark:text-rose-300"
                        >
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{t(errors.email)}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="preview-contact-details"
                      className="mb-1.5 block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {t('modal.fields.detailsLabel')}
                    </label>
                    <textarea
                      id="preview-contact-details"
                      rows={3}
                      required
                      maxLength={FIELD_LIMITS.details}
                      value={details}
                      onChange={(e) => {
                        setDetails(e.target.value);
                        clearFieldError('details');
                      }}
                      aria-invalid={Boolean(errors.details)}
                      aria-describedby={
                        errors.details ? 'preview-contact-details-error' : undefined
                      }
                      placeholder={t('modal.fields.detailsPlaceholder')}
                      className={`${inputBaseClass} resize-none ${
                        errors.details ? inputErrorClass : ''
                      }`}
                    />
                    {errors.details && (
                      <p
                        id="preview-contact-details-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs text-rose-700 dark:text-rose-300"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{t(errors.details)}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 ${focusRing}`}
                  >
                    <span>{t('modal.submit')}</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/80 pt-3 text-xs text-zinc-600 dark:border-white/[0.08] dark:text-zinc-400">
                    <span>{t('modal.isolatedNote')}</span>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded font-medium text-indigo-700 hover:text-indigo-950 dark:text-indigo-300 dark:hover:text-white ${focusRing}`}
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{CONTACT_EMAIL}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
