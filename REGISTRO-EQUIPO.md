# Registro del Equipo — Mirez Studio 2.0

Registro operativo de agentes, modelos reales utilizados y evidencias de pruebas del proyecto **Mirez Studio 2.0** (repositorio local `Marca`).

- **Estado actual:** **Etapa 1 (Estabilidad, Seguridad y Móvil Crítico) — CERRADA (`PASS`)**
- **Publicación:** **NO publicada** (todos los cambios permanecen en local para revisión del director).
- **Etapas 2 y 3:** **En pausa** (pendientes de autorización explícita del director).
- **Punto de restauración Git:** commit `00865d9` (etiqueta `restore-etapa1-pre-vercel`).

---

## 1. Línea base de rendimiento (Lighthouse 13.6.0)

Medición real ejecutada sobre el build de producción (`vite build` + `vite preview` en `http://127.0.0.1:4173`) con Chrome headless.  
*(Nota de transparencia: esta medición de referencia se ejecutó tras completar los archivos de la Etapa 1, antes de iniciar cualquier cambio de Etapas 2 y 3).*

| Entorno | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index | Peso transferido |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Móvil** | **90** | **94** | **96** | **91** | 2.2 s | 3.0 s | 170 ms | 0 | 2.2 s | 239 KiB |
| **Escritorio** | **98** | **94** | **96** | **91** | 0.6 s | 1.0 s | 0 ms | 0.001 | 0.7 s | 239 KiB |

---

## 2. Bitácora de ejecución por agente y modelo

| Fecha (local) | Fase / Actividad | Agente | Modelo real utilizado | Pruebas ejecutadas y evidencia | Resultado |
|---|---|---|---|---|---|
| 2026-11-30 | Auditoría técnica integral (solo lectura) | `mirez-qa-security` | Gemini 4 Neon (Medium) (`inherit`) | Lectura de código completa (9 ejes, 23 hallazgos priorizados) | **`FAIL`** (pre-Etapa 1) |
| 2026-11-30 | Auditoría UI/UX, móvil y conversión | `mirez-uiux` | Gemini 4 Neon (Medium) (`inherit`) | Revisión de componentes, contraste WCAG y CRO | Completado |
| 2026-11-30 | Auditoría en navegador real (línea base) | `browser` | Gemini Flash (`flash`) | `1280×800` y `390×844` (claro/oscuro); detectó recorte real del pill de correo en `Footer` a `390px` | Completado |
| 2026-11-30 | Plan de optimización en 3 etapas | `mirez-pm` | Gemini 4 Neon (Medium) (`inherit`) | Plan aprobado por el director (`auditoria_mirez_studio_2_0.md`) | Aprobado |
| 2026-11-30 | Comprobación previa obligatoria (Paso 7) | Coordinador | Gemini 4 Neon (High) | Verificado `"model": "gemini-4-neon-high"` en `transcript.jsonl` (`step_index: 142`) antes de delegar a `mirez-fullstack` | **`PASS`** |
| 2026-11-30 | Etapa 1 — Implementación base (seguridad, `vercel.json`, `Footer`, `ContactModal`, constantes) | `mirez-fullstack` | Gemini 4 Neon (High) (`inherit`) | `npm.cmd run build` (`exit 0`), hash SHA-256 CSP verificado, `10/10` pruebas Node en `api/contact.js` | **`PASS`** |
| 2026-11-30 | Propuesta visual Etapa 2 (Pausa 2, sin tocar código) | `mirez-uiux` | Gemini 4 Neon (High) (`inherit`) | Documento `diseno_etapa2_mirez_studio.md` preparado (pendiente de aprobación) | En espera |
| 2026-11-30 | Punto de restauración Git local | Coordinador | Gemini 4 Neon (High) | `git init` en `Marca`, commit `00865d9` y tag `restore-etapa1-pre-vercel` | Completado |
| 2026-11-30 | Etapa 1 — Endurecimiento compatible con Vercel Serverless | `mirez-fullstack` | Gemini 4 Neon (High) (`inherit`) | `npm.cmd run build` (`exit 0`, 4.48s), `18/18` pruebas Node sobre `api/contact.js` (`Origin`/`Referer` obligatorio, `x-forwarded-host`, `x-vercel-forwarded-for`, `startedAt`, Upstash Redis `/pipeline` + fallback en memoria) | **`PASS`** |
| 2026-11-30 | Medición Lighthouse (móvil y escritorio) | Coordinador | Gemini 4 Neon (High) | Lighthouse `13.6.0` sobre `vite preview` (móvil 90/94/96/91, escritorio 98/94/96/91) | Completado |
| 2026-11-30 | Verificación en navegador real — Etapa 1 | `browser` | Gemini Flash (`flash`) | `1280×800` y `390×844` (claro/oscuro): `0` errores de consola, `21/21` HTTP 200, `0` overflow, `Footer` sin recorte en `390px` (`283.2px` dentro de `284.8px`), `ContactModal` con scroll interno `max-h-[90dvh]`, `body` scroll lock, *focus trap* (12/11 Tabs), `Esc`/`X`/backdrop y error `503` preservando campos | **`PASS`** |
| 2026-11-30 | Auditoría independiente QA & Seguridad — Cierre Etapa 1 | `mirez-qa-security` | Gemini 4 Neon (High) (`inherit`) | Auditoría de solo lectura de todos los archivos de Etapa 1 + verificación LF (`\n`) del hash SHA-256 CSP (`Et9Gvv/Sj99D4n4FX4fvuClIuRmnMoZA+v2t9mARjSQ=`) | **`PASS`** |

---

## 3. Compatibilidad de protección anti-abuso con Vercel Serverless

| Capa de protección | Compatibilidad en Vercel | Detalle técnico |
|---|---|---|
| Honeypot invisible (`website`) | 100% compatible (stateless) | Devuelve `200 { ok: true, id: null }` sin llamar a Resend |
| Tiempo mínimo humano (`startedAt`, `>= 1500 ms`) | 100% compatible (stateless) | Descarta silenciosamente envíos en `< 1.5s` o timestamps manipulados (`> 60s` futuro) |
| Validación estricta `Origin` / `Referer` + `x-forwarded-host` | 100% compatible | Bloquea `POST` sin `Origin`/`Referer` (`403`) y soporta dominio propio y preview deploys `*.vercel.app` |
| Límite de tamaño `16 KB` (`413`) + `Content-Type` (`415`) + whitelist + `maxLength` + sanitización `\r\n` | 100% compatible | Funciona tanto con `req.body` pre-parseado por `@vercel/node` como con streaming |
| Rate-limiting híbrido (`x-vercel-forwarded-for`) | Compatible (distribuido opcional + respaldo local) | Con `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN` usa Upstash Redis `/pipeline` distribuido entre todas las instancias; sin esas variables usa respaldo en memoria por instancia caliente |

---

## 4. Observaciones menores anotadas (no bloqueantes de Etapa 1)

1. **Verificación en vivo de `vercel.json`:** el hash SHA-256 del script inline de tema en `index.html` ya se confirmó idéntico sobre LF (`\n`), pero las cabeceras de `vercel.json` deberán comprobarse en el primer deploy Preview de Vercel.
2. **Mejoras bajas opcionales registradas por QA para el próximo ciclo:** restringir `isLocalDevOrigin` solo fuera de `VERCEL === '1'`, verificar `results.some((r) => r?.error)` en la respuesta del pipeline de Upstash, ajustar `RESEND_TIMEOUT_MS` a `6500–7000ms` para mayor margen dentro de los 10s del plan Hobby de Vercel, e invertir precedencia `{ ...serverEnv, ...process.env }` en `vite.config.js`.
