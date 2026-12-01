import {
  CONTACT_EMAIL,
  SERVICE_OPTIONS,
  FIELD_LIMITS,
} from '../src/constants/site.js';

const DEFAULT_TO_EMAIL = CONTACT_EMAIL;
const DEFAULT_FROM_EMAIL = `Mirez Studio <${CONTACT_EMAIL}>`;
const DEFAULT_ALLOWED_ORIGINS =
  'https://mirezstudio.com,https://www.mirezstudio.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const MAX_BODY_BYTES = 16 * 1024; // 16 KB
export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RESEND_TIMEOUT_MS = 8000;

const rateLimitStore = new Map();

class RequestBodyError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = 'RequestBodyError';
    this.status = status;
    this.code = code;
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeSingleLine(value) {
  return String(value)
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

function extractOrigin(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.origin.toLowerCase();
  } catch {
    return null;
  }
}

function isLocalDevOrigin(origin) {
  try {
    const parsed = new URL(origin);
    return (
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
    );
  } catch {
    return false;
  }
}

function getAllowedOriginsSet(env = process.env) {
  const raw = env?.ALLOWED_ORIGINS?.trim() || DEFAULT_ALLOWED_ORIGINS;
  const origins = new Set();
  for (const entry of raw.split(',')) {
    const normalized = extractOrigin(entry);
    if (normalized) {
      origins.add(normalized);
    }
  }
  return origins;
}

function isOriginAllowed(req, env = process.env) {
  const originHeader = req.headers?.origin;
  const refererHeader = req.headers?.referer;

  const candidateRaw =
    originHeader !== undefined ? originHeader : refererHeader;

  // Allow requests without Origin/Referer headers (e.g. direct server tests)
  if (candidateRaw === undefined) {
    return true;
  }

  const candidateOrigin = extractOrigin(
    Array.isArray(candidateRaw) ? candidateRaw[0] : candidateRaw
  );
  if (!candidateOrigin) {
    return false;
  }

  if (isLocalDevOrigin(candidateOrigin)) {
    return true;
  }

  const hostHeader = req.headers?.host;
  if (typeof hostHeader === 'string' && hostHeader.trim()) {
    const normalizedHost = hostHeader.trim().toLowerCase();
    if (
      candidateOrigin === `http://${normalizedHost}` ||
      candidateOrigin === `https://${normalizedHost}`
    ) {
      return true;
    }
  }

  const allowedSet = getAllowedOriginsSet(env);
  return allowedSet.has(candidateOrigin);
}

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return String(forwarded[0]).split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip, now = Date.now()) {
  // Clean up expired entries across the store to prevent memory growth
  for (const [key, timestamps] of rateLimitStore.entries()) {
    const fresh = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (fresh.length === 0) {
      rateLimitStore.delete(key);
    } else if (fresh.length !== timestamps.length) {
      rateLimitStore.set(key, fresh);
    }
  }

  const existing = rateLimitStore.get(ip) || [];
  if (existing.length >= RATE_LIMIT_MAX) {
    const oldest = existing[0];
    const retryAfter = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    return { allowed: false, retryAfter };
  }

  existing.push(now);
  rateLimitStore.set(ip, existing);
  return { allowed: true, retryAfter: 0 };
}

export function resetRateLimitStore() {
  rateLimitStore.clear();
}

function isJsonContentType(contentTypeHeader) {
  if (typeof contentTypeHeader !== 'string') return false;
  const mediaType = contentTypeHeader.split(';')[0].trim().toLowerCase();
  return mediaType === 'application/json';
}

function parseJsonObject(raw) {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {};
  }
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    throw new RequestBodyError(
      400,
      'INVALID_JSON',
      'Formato de solicitud inválido.'
    );
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new RequestBodyError(
      400,
      'INVALID_JSON',
      'Formato de solicitud inválido.'
    );
  }
  return parsed;
}

export async function readJsonBody(req, maxBytes = MAX_BODY_BYTES) {
  const contentType = req.headers?.['content-type'];
  const contentLengthHeader = req.headers?.['content-length'];

  if (contentLengthHeader !== undefined) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      throw new RequestBodyError(
        413,
        'PAYLOAD_TOO_LARGE',
        'La solicitud supera el tamaño máximo permitido.'
      );
    }
  }

  // Handle pre-populated req.body (e.g. serverless runtimes or tests)
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > maxBytes) {
        throw new RequestBodyError(
          413,
          'PAYLOAD_TOO_LARGE',
          'La solicitud supera el tamaño máximo permitido.'
        );
      }
      if (req.body.trim() === '') {
        return {};
      }
      if (!isJsonContentType(contentType)) {
        throw new RequestBodyError(
          415,
          'UNSUPPORTED_MEDIA_TYPE',
          'El tipo de contenido debe ser application/json.'
        );
      }
      return parseJsonObject(req.body);
    }

    if (Buffer.isBuffer(req.body)) {
      if (req.body.length > maxBytes) {
        throw new RequestBodyError(
          413,
          'PAYLOAD_TOO_LARGE',
          'La solicitud supera el tamaño máximo permitido.'
        );
      }
      if (req.body.length === 0) {
        return {};
      }
      if (!isJsonContentType(contentType)) {
        throw new RequestBodyError(
          415,
          'UNSUPPORTED_MEDIA_TYPE',
          'El tipo de contenido debe ser application/json.'
        );
      }
      return parseJsonObject(req.body.toString('utf8'));
    }

    if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) {
      const serializedSize = Buffer.byteLength(
        JSON.stringify(req.body),
        'utf8'
      );
      if (serializedSize > maxBytes) {
        throw new RequestBodyError(
          413,
          'PAYLOAD_TOO_LARGE',
          'La solicitud supera el tamaño máximo permitido.'
        );
      }
      if (
        Object.keys(req.body).length > 0 &&
        !isJsonContentType(contentType)
      ) {
        throw new RequestBodyError(
          415,
          'UNSUPPORTED_MEDIA_TYPE',
          'El tipo de contenido debe ser application/json.'
        );
      }
      return req.body;
    }

    throw new RequestBodyError(
      400,
      'INVALID_JSON',
      'Formato de solicitud inválido.'
    );
  }

  // Stream reading with strict byte limit
  const chunks = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const bufferChunk =
      typeof chunk === 'string' ? Buffer.from(chunk, 'utf8') : chunk;
    totalBytes += bufferChunk.length;
    if (totalBytes > maxBytes) {
      throw new RequestBodyError(
        413,
        'PAYLOAD_TOO_LARGE',
        'La solicitud supera el tamaño máximo permitido.'
      );
    }
    chunks.push(bufferChunk);
  }

  if (totalBytes === 0) {
    return {};
  }

  if (!isJsonContentType(contentType)) {
    throw new RequestBodyError(
      415,
      'UNSUPPORTED_MEDIA_TYPE',
      'El tipo de contenido debe ser application/json.'
    );
  }

  const raw = Buffer.concat(chunks, totalBytes).toString('utf8');
  return parseJsonObject(raw);
}

function isHoneypotTriggered(payload) {
  return typeof payload?.website === 'string' && payload.website.trim().length > 0;
}

export async function processContactRequest(payload, env = process.env) {
  if (isHoneypotTriggered(payload)) {
    return {
      status: 200,
      body: {
        ok: true,
        id: null,
      },
    };
  }

  const name = typeof payload?.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload?.email === 'string' ? payload.email.trim() : '';
  const service =
    typeof payload?.service === 'string' ? payload.service.trim() : '';
  const details =
    typeof payload?.details === 'string' ? payload.details.trim() : '';

  if (!name || !email || !service || !details) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Completá todos los campos antes de enviar tu consulta.',
      },
    };
  }

  if (
    name.length > FIELD_LIMITS.name ||
    email.length > FIELD_LIMITS.email ||
    details.length > FIELD_LIMITS.details
  ) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'FIELD_TOO_LONG',
        error: 'Alguno de los campos supera la longitud máxima permitida.',
      },
    };
  }

  if (!EMAIL_REGEX.test(email)) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'INVALID_EMAIL',
        error: 'Ingresá un correo electrónico válido para poder responderte.',
      },
    };
  }

  if (!SERVICE_OPTIONS.includes(service)) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'INVALID_SERVICE',
        error: 'Seleccioná un servicio válido del listado.',
      },
    };
  }

  const safeName = sanitizeSingleLine(name);
  const safeService = sanitizeSingleLine(service);

  if (!safeName) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'Completá todos los campos antes de enviar tu consulta.',
      },
    };
  }

  const apiKey = env?.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      status: 503,
      body: {
        ok: false,
        code: 'PROVIDER_NOT_CONFIGURED',
        error:
          'El servicio de envío todavía no está configurado en el servidor.',
      },
    };
  }

  const toEmail = env?.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
  const fromEmail = env?.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  const subject = sanitizeSingleLine(
    `Nueva consulta (${safeService}) — ${safeName}`
  );
  const text = [
    'Nueva consulta desde Mirez Studio',
    '--------------------------------',
    `Nombre: ${safeName}`,
    `Correo: ${email}`,
    `Servicio elegido: ${safeService}`,
    '',
    'Mensaje:',
    details,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #18181b; line-height: 1.6; max-width: 600px;">
      <h2 style="margin: 0 0 16px; color: #111827;">Nueva consulta desde Mirez Studio</h2>
      <table style="border-collapse: collapse; width: 100%; margin-bottom: 16px;">
        <tr>
          <td style="padding: 8px 0; color: #52525b; width: 140px;"><strong>Nombre:</strong></td>
          <td style="padding: 8px 0;">${escapeHtml(safeName)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #52525b;"><strong>Correo:</strong></td>
          <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #52525b;"><strong>Servicio:</strong></td>
          <td style="padding: 8px 0;">${escapeHtml(safeService)}</td>
        </tr>
      </table>
      <div style="padding: 14px 16px; background: #f4f4f5; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(details)}</div>
    </div>
  `.trim();

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      console.error('[api/contact] Resend API error', {
        status: response.status,
        code: data?.name || data?.code || 'PROVIDER_ERROR',
      });
      return {
        status: 502,
        body: {
          ok: false,
          code: 'PROVIDER_ERROR',
          error:
            'No pudimos enviar tu consulta en este momento. Probá nuevamente o escribime directo por correo.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        id: data?.id ?? null,
      },
    };
  } catch (err) {
    console.error('[api/contact] Resend request failed', {
      status: 502,
      code: err?.name || err?.code || 'NETWORK_ERROR',
    });
    return {
      status: 502,
      body: {
        ok: false,
        code: 'NETWORK_ERROR',
        error:
          'Hubo un problema de conexión con el servidor de correo. Probá nuevamente o escribime directo.',
      },
    };
  }
}

function sendJson(res, status, body, extraHeaders = {}) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  for (const [key, value] of Object.entries(extraHeaders)) {
    res.setHeader(key, value);
  }
  res.end(JSON.stringify(body));
}

export async function handleContactRequest(req, res, customEnv = process.env) {
  if (req.method !== 'POST') {
    sendJson(
      res,
      405,
      { ok: false, code: 'METHOD_NOT_ALLOWED', error: 'Método no permitido.' },
      { Allow: 'POST' }
    );
    return;
  }

  if (!isOriginAllowed(req, customEnv)) {
    sendJson(res, 403, {
      ok: false,
      code: 'FORBIDDEN_ORIGIN',
      error: 'Origen de solicitud no permitido.',
    });
    return;
  }

  let payload;
  try {
    payload = await readJsonBody(req, MAX_BODY_BYTES);
  } catch (err) {
    if (err instanceof RequestBodyError) {
      sendJson(res, err.status, {
        ok: false,
        code: err.code,
        error: err.message,
      });
      return;
    }
    sendJson(res, 400, {
      ok: false,
      code: 'INVALID_JSON',
      error: 'Formato de solicitud inválido.',
    });
    return;
  }

  if (isHoneypotTriggered(payload)) {
    sendJson(res, 200, { ok: true, id: null });
    return;
  }

  const clientIp = getClientIp(req);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    sendJson(
      res,
      429,
      {
        ok: false,
        code: 'RATE_LIMITED',
        error:
          'Enviaste demasiadas consultas en poco tiempo. Esperá unos minutos e intentá nuevamente.',
      },
      { 'Retry-After': String(rate.retryAfter) }
    );
    return;
  }

  const result = await processContactRequest(payload, customEnv);
  sendJson(res, result.status, result.body);
}

export default async function handler(req, res) {
  return handleContactRequest(req, res, process.env);
}
