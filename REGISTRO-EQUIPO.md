# Registro del Equipo — Mirez Studio 2.0

Registro operativo de agentes, modelos reales utilizados, evolución de métricas y evidencias de pruebas del proyecto **Mirez Studio 2.0** (repositorio local `Marca`).

- **Estado actual:** **Etapa 1 (`PASS`) · Etapa 2 (`PASS`) · Etapa 3 (`PASS`) · Auditoría de Despliegue Técnico No Comercial en Vercel Hobby (`PASS` técnico) · Correcciones locales consolidadas (`Navbar.jsx` tablet/320px + correo oficial `contacto.mirezstudio@gmail.com`)**
- **Entorno en Vercel (prueba técnica no comercial, presupuesto `$0`):** proyecto `mirez-studio` (`prj_AkIHGvYGAqM2v5YWlF8muRgZXsWg`, equipo `SS` / `ss-978f`), despliegue `dpl_3jaLsQwCgTqyRf2fKNhNbkAEQVUE` (`READY`, rama `staging`, commit `c6cf9c3`), URL `https://mirez-studio.vercel.app`.
- **Producción comercial:** **NO publicada** (presupuesto actual `$0`; dominio `mirezstudio.com` mantenido como objetivo futuro sin contratar todavía; pendientes variables de entorno en Vercel, verificación DNS en Resend y promoción `staging` → `main`; las correcciones de `Navbar.jsx` y del correo oficial `contacto.mirezstudio@gmail.com` están consolidadas en local sin `git push`).
- **Plugin global del equipo:** Sin modificaciones.
- **Puntos de restauración Git locales:**
  - `00865d9` (`restore-etapa1-pre-vercel`) — previo al endurecimiento Vercel de Etapa 1.
  - `6d6cb1b` (`etapa1-completada`) — cierre verificado de Etapa 1.
  - `2125e15` (`restore-pre-etapa2-main`) — previo al traslado de Etapa 2 a la página principal.
  - `23ddc46` (`etapa2-completada`, `restore-pre-etapa3`) — cierre verificado de Etapa 2 y punto de restauración previo a Etapa 3.
  - Etiqueta `etapa3-completada` — cierre verificado de Etapa 3 en local.

---

## 1. Evolución de métricas reales (Lighthouse 13.6.0 sobre `vite preview`)

| Ruta / Entorno | Etapa | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Peso transferido |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` (ES) · Móvil | Etapa 1 (base) | 90 | 94 | 96 | 91 | 2.2 s | 3.0 s | 170 ms | 0 | 239 KiB |
| `/` (ES) · Móvil | Etapa 2 | 97 | 100 | 96 | 92 | 2.1 s | 2.1 s | 10 ms | 0 | 323 KiB |
| **`/` (ES) · Móvil** | **Etapa 3 (final)** | **99** | **100** | **100** | **100** | **1.6 s** | **1.6 s** | **10 ms** | **0** | **245 KiB** |
| **`/en/` (EN) · Móvil** | **Etapa 3 (final)** | **98** | **100** | **100** | **100** | **2.0 s** | **2.0 s** | **0 ms** | **0.019** | **245 KiB** |
| `/` (ES) · Escritorio | Etapa 1 (base) | 98 | 94 | 96 | 91 | 0.6 s | 1.0 s | 0 ms | 0.001 | 239 KiB |
| `/` (ES) · Escritorio | Etapa 2 | 100 | 100 | 96 | 92 | 0.6 s | 0.6 s | 0 ms | 0.012 | 323 KiB |
| **`/` (ES) · Escritorio** | **Etapa 3 (final)** | **100** | **100** | **100** | **100** | **0.6 s** | **0.6 s** | **0 ms** | **0.012** | **245 KiB** |
| **`/en/` (EN) · Escritorio** | **Etapa 3 (final)** | **100** | **100** | **100** | **100** | **0.6 s** | **0.6 s** | **0 ms** | **0.010** | **245 KiB** |

### Reducción de peso de recursos (Etapa 2 → Etapa 3)

| Recurso | Antes (Etapa 2) | Después (Etapa 3) | Mejora |
|---|---:|---:|---:|
| JS principal (`dist/assets/`) | 432.08 kB | 367.61 kB *(+19.45 kB `ContactModal` diferido)* | **-14.9 %** inicial |
| Logo Nubit (`src/assets/`) | 76.29 kB (PNG) | 12.99 kB (WebP, original en `assets/originals/`) | **-83.0 %** |
| Transferencia total móvil (Lighthouse) | 323 KiB | 245 KiB | **-24.1 % (-78 KiB)** |

---

## 2. Bitácora de ejecución por agente y modelo

| Fecha (local) | Fase / Actividad | Agente | Modelo real utilizado | Pruebas ejecutadas y evidencia | Resultado |
|---|---|---|---|---|---|
| 2026-11-30 | Auditoría integral inicial y plan en 3 etapas | `mirez-qa-security`, `mirez-uiux`, `browser`, `mirez-pm` | Gemini 4 Neon (Medium) / Flash | Revisión 9 ejes, `1280×800` y `390×844`, plan aprobado | Aprobado |
| 2026-11-30 | Comprobación previa obligatoria (Paso 7) | Coordinador | Gemini 4 Neon (High) | Verificado `"model": "gemini-4-neon-high"` en `transcript.jsonl` (`step_index: 142`) | **`PASS`** |
| 2026-11-30 | Etapa 1 — Estabilidad, seguridad Vercel y móvil crítico | `mirez-fullstack`, `browser`, `mirez-qa-security` | Gemini 4 Neon (High) / Flash | Build `0`, `18/18` pruebas Node, Lighthouse base, navegador real y QA | **`PASS`** (aprobada) |
| 2026-12-01 | Etapa 2 — Diseño editorial, Portafolio Nubit, soporte bilingüe `ES`/`EN` y traslado a producción local | `mirez-uiux`, `mirez-fullstack`, `browser`, `mirez-qa-security` | Gemini 4 Neon (High) / Flash | Preview aislado (5 iteraciones), traslado a `src/`, `157/157` paridad i18n, `8/8` combinaciones navegador, Lighthouse 97–100 y QA | **`PASS`** (aprobada) |
| 2026-12-01 | Etapa 3 — Punto de restauración Git + generación de assets (`logo-nubit.webp`, `og-image-es.png`, `og-image-en.png`) | Coordinador | Gemini 4 Neon (High) | Tag `restore-pre-etapa3`; WebP `-83%` sin pérdida visual perceptible; respaldo en `assets/originals/logo-nubit.png`; OG `1200×630` inspeccionadas | Completado |
| 2026-12-01 | Etapa 3 — Rendimiento, SEO internacional multi-página y pendientes de seguridad | `mirez-fullstack` | Gemini 4 Neon (High) (`inherit`) | `npm.cmd run build` (`3.90s`, `exit 0`), `dist/` multi-página (`index.html` + `en/index.html`) sin `logo-nubit.png`, `26/26` pruebas Node + middlewares `vite.config.js` | **`PASS`** |
| 2026-12-01 | Etapa 3 — Documentación de entrega | `mirez-docs` | Gemini Flash (`flash`) | Creados [README.md](README.md), [MANUAL-MANTENIMIENTO.md](MANUAL-MANTENIMIENTO.md) y [CHECKLIST-PUBLICACION.md](CHECKLIST-PUBLICACION.md) | Completado |
| 2026-12-01 | Etapa 3 — Lighthouse final (`/` y `/en/`, móvil y escritorio) | Coordinador | Gemini 4 Neon (High) | Lighthouse `13.6.0` sobre `vite preview`: `/` Móvil **99/100/100/100**, `/en/` Móvil **98/100/100/100**, Escritorio `/` y `/en/` **100/100/100/100** | **`PASS`** |
| 2026-12-01 | Etapa 3 — Validación en navegador real (`http://localhost:5173/` y `/en/`) | `browser` | Gemini Flash (`flash`) | `/` y `/en` → `/en/` (`308`), `0` errores consola, `0` failed requests (`/favicon.svg`, `/init.js`, `logo-nubit.webp` HTTP `200`), `canonical` + 3 `hreflang`, cambio `ES↔EN` con `0` requests y sync de URL, `8/8` combinaciones con `0` overflow, `ContactModal` diferido (`503`) con `mailto:` medido en `237.55px × 44px` | **`PASS`** |
| 2026-12-01 | Etapa 3 — Auditoría independiente QA & Seguridad (solo lectura) | `mirez-qa-security` | Gemini 4 Neon (High) (`inherit`) | Inspección de código, `dist/`, `vercel.json`, `api/contact.js`, SEO, rendimiento, documentación y captura `final_step_28.png`: **0 Críticos, 0 Altos, 0 Medios** (3 observaciones documentales sincronizadas al cierre) | **`PASS`** |
| 2026-12-01 | Preparación GitHub — Rama `staging` | Coordinador | Gemini 4 Neon (High) | Push seguro sin `--force` de `c6cf9c3` a `https://github.com/MiguelR26/mirez_studio` (`refs/heads/staging`); `0` secretos en historial | Completado |
| 2026-12-01 | Auditoría del despliegue técnico en Vercel Hobby (`https://mirez-studio.vercel.app`) | Coordinador (`vercel-plugin` MCP), `browser`, `mirez-qa-security` | Gemini 4 Neon (High) / Flash | MCP solo lectura sobre `mirez-studio` (`prj_AkIHGvYGAqM2v5YWlF8muRgZXsWg`); sondas HTTP (`/`, `/en` → `308 /en/`, `/en/`, SEO assets, CSP `script-src 'self'`, HSTS, `/api/contact` `405`/`403`/`503` con bloqueo `localhost` en `VERCEL='1'`); Lighthouse 13.6.0 en vivo (**97/100/100/100** en las 4 combinaciones ES/EN móvil y escritorio, `CLS 0` en móvil); `browser` real (`0` errores consola, `0` violaciones CSP, `0` overflow `1280×800` y `390×844`, `ContactModal` diferido + `mailto:` `44px`); QA solo lectura detectó recorte del CTA del Navbar en ancho tablet intermedio (`768px–920px`) | **`PASS`** *(técnico no comercial)* |
| 2026-12-01 | Corrección responsive tablet/ultra-móvil en `src/components/Navbar.jsx` (commit local sin `git push`) | `mirez-fullstack`, `browser`, `mirez-qa-security` | Gemini 4 Neon (High) / Flash | Punto de restauración `c21a096` (`restore-pre-navbar-tablet-fix`); breakpoint `md:` → `lg:` (`1024px`) + auto-cierre `matchMedia` + ajuste `min-[360px]:` para `320px`; `npm.cmd run build` (`4.64s`, `exit 0`), paridad i18n, suite `api/contact.js` (`10/10`); `browser` validó **11/11 anchos** (`320, 375, 390, 430, 768, 820, 920, 1023, 1024, 1280, 1920 px`) en ES/EN y claro/oscuro (`0` recorte, `0` solapamiento, `0` overflow, `0` errores consola, drawer y auto-cierre `1023→1024px`); QA solo lectura con captura `final_step_12.png` | **`PASS`** |
| 2026-12-01 | Cambio de correo oficial a `contacto.mirezstudio@gmail.com` y consolidación local (sin `git push`) | Coordinador, `browser` | Gemini 4 Neon (High) / Flash | Actualizados `site.js`, `api/contact.js` (`DEFAULT_TO_EMAIL` a Gmail y `DEFAULT_FROM_EMAIL` a `onboarding@resend.dev`), `es.json`/`en.json`, JSON-LD en `index.html`/`en/index.html`, `.env.example`, `og-image-es.png`/`og-image-en.png` y documentación activa; `npm.cmd run build` (`3.90s`, `exit 0`), suite automatizada completa **`19/19 PASS`** (API seguridad/Resend/Upstash/rate-limit, paridad i18n, `Navbar.jsx`, `dist/` SEO y `0` restos del correo anterior); `browser` verificó `mailto:contacto.mirezstudio@gmail.com` en `Footer` y fallback de `ContactModal` en ES/EN (`1280×800` y `390×844`, `0` errores consola, `0` overflow, captura `final_step_25.png`) | **`PASS`** |

---

## 3. Pendientes externos y pre-producción comercial (requieren autorización del director)

1. **Subir las correcciones locales pendientes cuando se autorice:** actualmente consolidadas solo en la rama local `master` (sin `git push` a `staging` para no activar despliegues automáticos en Vercel):
   - Corrección responsive tablet/320px de `src/components/Navbar.jsx` (commit `b727ea3`, auditado en 11 anchos).
   - Actualización del correo oficial de contacto a `contacto.mirezstudio@gmail.com` en código, traducciones, SEO, imágenes OG y documentación.
2. **Vínculo local CLI opcional (`.vercel/project.json`):** el proyecto ya se consulta vía el plugin oficial MCP de Vercel, pero si se desea el vínculo local de CLI en disco se requiere autorización para ejecutar `npx.cmd vercel link --project mirez-studio` y añadir `.vercel` a `.gitignore`.
3. **Configurar variables de entorno en Vercel** (actualmente `0` configuradas, solo servidor, sin prefijo `VITE_`): `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (`Mirez Studio <onboarding@resend.dev>` en etapa de prueba o remitente de dominio propio verificado en el futuro; nunca `@gmail.com`), `CONTACT_TO_EMAIL=contacto.mirezstudio@gmail.com`, `ALLOWED_ORIGINS=https://mirezstudio.com,https://www.mirezstudio.com` (y temporalmente la URL de Vercel si se prueba allí), y opcionalmente `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` para rate-limiting distribuido.
4. **Dominio propio futuro (`mirezstudio.com`, sin contratar todavía — presupuesto actual `$0`):** cuando se autorice su contratación e inversión, conectar `mirezstudio.com` (+ `www`) en Vercel, verificar DNS (`SPF`, `DKIM`, `DMARC`) en Resend y validar `200 OK` en `/og-image-es.png` y `/og-image-en.png` bajo el dominio final.
5. **Rama de producción y Deployment Protection:** promover `staging` → `main` y configurar `main` como *Production Branch* en Vercel (dejando `staging` como preview protegido). Mientras `mirez-studio.vercel.app` siga como prueba técnica sin dominio propio, considerar cambiar *Vercel Authentication* de `all_except_custom_domains` a `all` (gratis en Hobby) si se desea privacidad total y evitar indexación del subdominio `*.vercel.app`.
6. **Verificación final end-to-end y post-publicación:** confirmar la **llegada efectiva** de un correo real a `contacto.mirezstudio@gmail.com`, registrar `https://mirezstudio.com/sitemap.xml` en Google Search Console cuando el dominio esté activo y, opcionalmente, restringir `http://` de mismo host en `api/contact.js` cuando `VERCEL === '1'` y unificar a español neutro los mensajes JSON crudos de respaldo del backend.
