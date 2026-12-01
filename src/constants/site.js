export const CONTACT_EMAIL = 'contacto.mirezstudio@gmail.com';

export const SERVICE_OPTIONS = [
  'Páginas web para negocios',
  'Catálogos administrables',
  'No estoy seguro / Quiero asesoría',
];

export const SERVICE_IDS = [
  'paginas-web',
  'catalogos-administrables',
  'asesoria',
];

export const SERVICE_ID_TO_CANONICAL = {
  'paginas-web': SERVICE_OPTIONS[0],
  'catalogos-administrables': SERVICE_OPTIONS[1],
  asesoria: SERVICE_OPTIONS[2],
};

export const FIELD_LIMITS = {
  name: 100,
  email: 254,
  details: 2000,
};

export const FOCUS_RING_BASE =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2';

export const FOCUS_RING = `${FOCUS_RING_BASE} focus-visible:ring-offset-[#F8F9FC] dark:focus-visible:ring-offset-[#060608]`;

export const FOCUS_RING_SURFACE = `${FOCUS_RING_BASE} focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0B0C10]`;

export const FOCUS_RING_MODAL = `${FOCUS_RING_BASE} focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0C0D12]`;
