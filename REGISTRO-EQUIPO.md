# Registro del Equipo — Mirez Studio 2.0

Registro operativo de agentes, modelos reales utilizados, métricas y evidencias de pruebas del proyecto **Mirez Studio 2.0** (repositorio local `Marca`).

- **Estado actual:** **Etapa 1 — APROBADA (`PASS`)** · **Etapa 2 (Diseño Editorial, Portafolio Nubit y Soporte Bilingüe `ES`/`EN` en Producción Local) — CERRADA (`PASS`)**
- **Publicación / Despliegue:** **NO publicada** (todos los cambios permanecen en local; sin `git push` ni despliegue en Vercel).
- **Etapa 3 (Rendimiento avanzado, SEO internacional y documentación final):** **En pausa** (pendiente de autorización expresa del director).
- **Puntos de restauración Git locales:**
  - `00865d9` (`restore-etapa1-pre-vercel`) — previo al endurecimiento Vercel de Etapa 1.
  - `6d6cb1b` (`etapa1-completada`) — cierre verificado de Etapa 1.
  - `2125e15` (`restore-pre-etapa2-main`) — previo al traslado de Etapa 2 a la página principal.
  - Etiqueta `etapa2-completada` — cierre verificado de Etapa 2 en producción local.

---

## 1. Evolución de métricas reales (Lighthouse 13.6.0 sobre `vite preview`)

| Entorno | Etapa | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Peso transferido |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Móvil** | Etapa 1 (base) | 90 | 94 | 96 | 91 | 2.2 s | 3.0 s | 170 ms | 0 | 239 KiB |
| **Móvil** | **Etapa 2 (actual)** | **97** | **100** | **96** | **92** | **2.1 s** | **2.1 s** | **10 ms** | **0** | 323 KiB *(incluye logo Nubit 76 KiB)* |
| **Escritorio** | Etapa 1 (base) | 98 | 94 | 96 | 91 | 0.6 s | 1.0 s | 0 ms | 0.001 | 239 KiB |
| **Escritorio** | **Etapa 2 (actual)** | **100** | **100** | **96** | **92** | **0.6 s** | **0.6 s** | **0 ms** | 0.012 | 323 KiB *(incluye logo Nubit 76 KiB)* |

---

## 2. Bitácora de ejecución por agente y modelo

| Fecha (local) | Fase / Actividad | Agente | Modelo real utilizado | Pruebas ejecutadas y evidencia | Resultado |
|---|---|---|---|---|---|
| 2026-11-30 | Auditoría integral inicial (código, UX, navegador) | `mirez-qa-security`, `mirez-uiux`, `browser` | Gemini 4 Neon (Medium) / Flash | Revisión 9 ejes + `1280×800` y `390×844` | **`FAIL`** (pre-Etapa 1) |
| 2026-11-30 | Plan de optimización en 3 etapas | `mirez-pm` | Gemini 4 Neon (Medium) (`inherit`) | Plan aprobado (`auditoria_mirez_studio_2_0.md`) | Aprobado |
| 2026-11-30 | Comprobación previa obligatoria (Paso 7) | Coordinador | Gemini 4 Neon (High) | Verificado `"model": "gemini-4-neon-high"` en `transcript.jsonl` (`step_index: 142`) | **`PASS`** |
| 2026-11-30 | Etapa 1 — Estabilidad, seguridad Vercel y móvil crítico | `mirez-fullstack` | Gemini 4 Neon (High) (`inherit`) | `npm.cmd run build` (`exit 0`), `18/18` pruebas Node `api/contact.js`, CSP SHA-256 verificado | **`PASS`** |
| 2026-11-30 | Etapa 1 — Verificación independiente (navegador + QA) | `browser`, `mirez-qa-security` | Flash / Gemini 4 Neon (High) | Lighthouse base + `1280×800`/`390×844` claro/oscuro + auditoría solo lectura | **`PASS`** (aprobada) |
| 2026-12-01 | Etapa 2 — Propuesta visual aislada, dirección artística editorial, Portafolio Nubit, español neutro y soporte bilingüe `ES`/`EN` | `mirez-uiux`, `mirez-fullstack`, `browser`, `mirez-qa-security` | Gemini 4 Neon (High) / Flash | 5 iteraciones sobre preview aislado, URL `https://nubit-tienda.onrender.com/` verificada (`HTTP 200`), 8/8 combinaciones, `PASS` en QA bilingüe y creación de [ESTANDAR-BILINGUE.md](file:///c:/Users/Miguel%20Rios/OneDrive/Escritorio/Marca/ESTANDAR-BILINGUE.md) | Aprobada por director |
| 2026-12-01 | Punto de restauración Git previo al traslado | Coordinador | Gemini 4 Neon (High) | Commit `2125e15` (`restore-pre-etapa2-main`) | Completado |
| 2026-12-01 | Etapa 2 — Traslado definitivo a página principal (`index.html`, `src/`, `src/i18n/`, `vercel.json`) y limpieza de `preview/` | `mirez-fullstack` | Gemini 4 Neon (High) (`inherit`) | `npm.cmd run build` (`exit 0`, 4.20s), paridad `157/157` claves (`11/11` `serverErrors`), CSP SHA-256 LF idéntico (`8k0lQ/Ykx3UyN3xaOq/EE4l8L9KUI4+2TeyqUcaKJXk=`), `18/18` pruebas Node `api/contact.js`, 0 referencias residuales a `preview/` | **`PASS`** |
| 2026-12-01 | Etapa 2 — Lighthouse en producción local (`vite preview`) | Coordinador | Gemini 4 Neon (High) | Lighthouse `13.6.0`: Móvil **97/100/96/92** · Escritorio **100/100/96/92** | **`PASS`** |
| 2026-12-01 | Etapa 2 — Validación de las 8 combinaciones en navegador real (`http://localhost:5173/`) | `browser` | Gemini Flash (`flash`) | **8/8 `PASS`** (`ES`/`EN` × Oscuro/Claro × `1280×800`/`390×844`): `0` errores consola en carga, `0` overflow, `0` restos de preview, `0` textos sin traducir, navbar `390px` en 1 fila (`16..366.4px`), cambio `ES↔EN` sin recarga + persistencia tras recarga, FAQ single-open, Portafolio Nubit intacto y `POST /api/contact` real (`503`) verificado en `EN` y `ES` con datos preservados y focus trap | **`PASS`** |
| 2026-12-01 | Etapa 2 — Auditoría independiente QA & Seguridad (solo lectura) | `mirez-qa-security` | Gemini 4 Neon (High) (`inherit`) | Auditoría completa de `index.html`, `vercel.json`, `api/contact.js`, `src/**`, `dist/index.html` y captura real `final_step_24.png`; 0 Críticos, 0 Altos, 0 Medios | **`PASS`** |

---

## 3. Resumen de archivos de la Etapa 2 en producción local

- **Creados:** `src/assets/logo-nubit.png`, `src/i18n/config.js`, `src/i18n/I18nContext.jsx`, `src/i18n/es.json`, `src/i18n/en.json`, `src/components/Portfolio.jsx`, `src/components/Process.jsx`, `src/components/FAQ.jsx`, `ESTANDAR-BILINGUE.md`.
- **Modificados:** `index.html`, `vercel.json` (solo hash SHA-256 del script inline), `src/main.jsx`, `src/App.jsx`, `src/constants/site.js`, `src/components/Navbar.jsx`, `src/components/Hero.jsx`, `src/components/Services.jsx`, `src/components/Footer.jsx`, `src/components/ContactModal.jsx`.
- **Eliminados (autorizado):** carpeta temporal `preview/` completa (18 archivos de preview aislado).
- **Intactos:** `package.json` (0 dependencias nuevas), `api/contact.js`, `vite.config.js`, `.env.example`, `.gitignore`.

---

## 4. Pendientes consolidados (Etapa 3 y pre-publicación)

### A. Planificados para Etapa 3 (Rendimiento, SEO Internacional y Documentación)
1. **SEO técnico internacional:** favicon SVG/ICO, imagen Open Graph (`1200×630`), etiquetas OG/Twitter, `canonical`, `hreflang` (`es`/`en`/`x-default`), `robots.txt`, `sitemap.xml`, JSON-LD (`ProfessionalService`) y coincidencia estricta de segmento `/en` (`pathname === '/en' || pathname.startsWith('/en/')`) actualizando el hash CSP si se modifica `index.html`.
2. **Optimización de imágenes y assets:** convertir `src/assets/logo-nubit.png` (`76 KiB`) a WebP/AVIF conservando el original fuera del bundle de producción, eliminar pesos no usados en Google Fonts (`300` y `800`), optimizar `framer-motion` (`LazyMotion` o CSS nativo) y reemplazar `blur-[120px]`/`90px` por gradientes radiales livianos + `SpotlightCard` sin re-renders en `mousemove`.
3. **Pulido menor opcional:** elevar el enlace `mailto:` dentro del banner de error de `ContactModal.jsx` de `min-h-[36px]` a `min-h-[44px]`.
4. **Documentación de entrega (`mirez-docs`):** `README.md`, manual de operación, costos de mantenimiento y checklist pre-publicación.

### B. Pendientes técnicos de Etapa 1 (obligatorios antes de publicar en Vercel)
1. **Restringir `isLocalDevOrigin` en `api/contact.js`:** permitir `http://localhost:*` / `127.0.0.1:*` únicamente fuera de producción (`env?.VERCEL !== '1'`).
2. **Pipeline Upstash y margen de timeout:** validar `results.length < 3 || results.some((r) => r?.error)` y ajustar `RESEND_TIMEOUT_MS` a `6500–7000 ms` para holgura dentro de los `10 s` del plan Hobby de Vercel.
3. **Middleware Vite (`vite.config.js`):** priorizar `{ ...serverEnv, ...process.env }` y envolver `handleContactRequest` en `try/catch` delegando a `next(err)`.
4. **Configuración de variables y verificación en Vercel Preview:** cargar `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `ALLOWED_ORIGINS` (y opcionalmente `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`), verificar SPF/DKIM/DMARC de `mirezstudio.com` en Resend, confirmar `0` errores de CSP en el primer Vercel Preview y realizar una prueba real de llegada a `contacto@mirezstudio.com`.
