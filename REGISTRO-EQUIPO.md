# Registro del Equipo — Mirez Studio 2.0

Registro operativo de agentes, modelos reales utilizados y evidencias de pruebas del proyecto **Mirez Studio 2.0** (repositorio local `Marca`).

- **Estado actual:** **Etapa 1 — APROBADA EN LOCAL (`PASS`)** · **Etapa 2 — En fase de Propuesta Visual Aislada (Pausa 2)**
- **Publicación:** **NO publicada** (todos los cambios permanecen en local para revisión del director).
- **Implementación de Etapas 2 y 3:** **En pausa** hasta recibir aprobación visual expresa del director.
- **Punto de restauración Git:** commit `00865d9` (etiqueta `restore-etapa1-pre-vercel`) · cierre Etapa 1: commit `6d6cb1b` (etiqueta `etapa1-completada`).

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

## 4. Pendientes técnicos de Etapa 1 (resolver antes de la publicación definitiva)

Registrados por indicación del director a partir de la auditoría independiente de `mirez-qa-security` (no bloqueantes del cierre local de Etapa 1, pero obligatorios antes de publicar en producción):

1. **[Pre-publicación · Medio] Verificación en vivo de cabeceras HTTP y CSP en Vercel Preview:** confirmar en el primer despliegue Preview de Vercel que `vercel.json` aplica todas las cabeceras (`CSP`, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`) y que el script inline de tema (hash SHA-256 ya verificado sobre LF `\n`: `Et9Gvv/Sj99D4n4FX4fvuClIuRmnMoZA+v2t9mARjSQ=`) se ejecuta con `0` errores de CSP en consola.
2. **[Pre-publicación · Bajo] Restringir `isLocalDevOrigin` en `api/contact.js`:** limitar el permiso de `http://localhost:*` / `127.0.0.1:*` únicamente cuando `env?.VERCEL !== '1'` (o cuando el `host` también sea local), evitando aceptar orígenes `localhost` en producción.
3. **[Pre-publicación · Bajo] Validación completa de errores de pipeline Upstash y margen de timeout:** validar `results.length < 3 || results.some((r) => r?.error)` en `checkDistributedRateLimit` y ajustar `RESEND_TIMEOUT_MS` a `6500–7000 ms` para garantizar holgura segura dentro del límite de `10 s` del plan Hobby de Vercel.
4. **[Pre-publicación · Bajo] Precedencia de `env` y `try/catch` en middleware de `vite.config.js`:** usar `{ ...serverEnv, ...process.env }` para priorizar variables del entorno real del proceso y envolver `await handleContactRequest(...)` en `try/catch` delegando a `next(err)`.

---

## 5. Registro de Fase de Propuesta Visual Aislada (Etapa 2)

- **Recuperación de trabajo previo:** se reutilizó directamente la especificación de `mirez-uiux` ([diseno_etapa2_mirez_studio.md](file:///C:/Users/Miguel%20Rios/.gemini/antigravity/brain/b32c0e5d-4910-4ce0-9a4f-4d86894ae544/diseno_etapa2_mirez_studio.md)) sin repetir el análisis visual.
- **Entorno aislado:** `/preview/etapa-2.html` (`preview/preview.css` con `@source` de Tailwind v4 para mantener `src/index.css` y la página principal `/` 100% intactos; excluido de `dist/` en `npm run build`).
- **Iteración 1 (preview inicial):** `mirez-fullstack` (Gemini 4 Neon High) construyó el preview aislado; `browser` (Gemini Flash) validó escritorio (`1280×800`) y móvil (`390×844`) en ambos temas.
- **Iteración 2 (revisión artística editorial + Portafolio Nubit oficial):**
  - Verificación HTTP con timeout acotado (`25s`): `https://nubit-tienda.onrender.com/` respondió `HTTP 200 OK` y se descargó su logo original oficial (`assets/logo-nubit.png`, `320×320` RGBA) en `preview/assets/logo-nubit.png` sin alterar su identidad.
  - **`mirez-uiux`** (Gemini 4 Neon High) definió la dirección artística editorial: Hero minimalista alineado a la izquierda (eliminando el esquema interactivo sin sustituirlo por dashboards) y sección reutilizable `PreviewPortfolio` (`PORTFOLIO_PROJECTS`) con vitrina circular para el logo original de Nubit y enlace externo `Visitar proyecto`.
  - **`mirez-fullstack`** (Gemini 4 Neon High) aplicó los ajustes exclusivamente en `preview/` (`PreviewHero.jsx`, `PreviewPortfolio.jsx`, `Stage2Preview.jsx`, `PreviewNavbar.jsx`, `PreviewServices.jsx`), dejando intacta la página principal y el build de producción (`npm.cmd run build` en verde, `dist/` sin `preview/`).
  - **`browser`** (Gemini Flash) validó `http://localhost:5173/preview/etapa-2.html` en `1280×800` y `390×844` (modo oscuro y claro): `0` errores de consola, `0` peticiones fallidas, `0` overflow horizontal, `tablistCount = 0`, `iframeCount = 0`, `logo-nubit.png` HTTP `200` nítido en ambos temas, enlace `Visitar proyecto` con `target="_blank" rel="noopener noreferrer"` sin URL visible (`hasDomainText = false`) y modal aislado funcional con `Escape`.
- **Iteración 3 (ajustes finales — simplificación del Hero y espaciado Hero → Servicios):**
  - **`mirez-uiux`** (Gemini 4 Neon High) definió las clases exactas de ritmo vertical para eliminar el exceso de espacio entre Hero y Servicios sin tocar el Portafolio de Nubit ni otras secciones.
  - **`mirez-fullstack`** (Gemini 4 Neon High) eliminó sin reemplazos la píldora superior (*«Disponible para nuevos proyectos · Mirez Studio»*) y la micro-garantía (*«Sin compromiso · Trato directo conmigo»*) en `preview/components/PreviewHero.jsx` y ajustó el `pt` de `preview/components/PreviewServices.jsx` (`npm.cmd run build` en verde `4.45s`, `dist/` sin `preview/`, página principal intacta).
  - **`browser`** (Gemini Flash) confirmó en `1280×800` y `390×844` (modo oscuro y claro): ausencia total de los textos eliminados en `#inicio` (con `Mirez Studio` intacto en Navbar y Footer), espacio Header → `<h1>` de `70.41px` (escritorio) y `33.91px` (móvil), espacio Hero → Servicios reducido a `77.60px` (escritorio) y `61.60px` (móvil), `#portafolio` intacto, `0` errores de consola, `0` peticiones fallidas y `0` overflow horizontal.
- **Iteración 4 (ajuste de comunicación de marca — español neutro y 1.ª persona del plural):**
  - Coordinador (Gemini 4 Neon High, edición puntual de copy): actualizados los textos comerciales en `preview/components/` (`PreviewHero.jsx`, `PreviewServices.jsx`, `PreviewProcess.jsx`, `PreviewFAQ.jsx`, `PreviewFooter.jsx`, `PreviewContactModal.jsx`) a español neutro y primera persona del plural (*«Creamos sitios claros y rápidos…»*, *«Cuéntanos sobre tu negocio»*), sin modificar diseño, espaciados, animaciones ni `PreviewPortfolio.jsx` (Nubit).
- **Iteración 5 (soporte bilingüe completo `ES` / `EN` en preview aislado):**
  - **`mirez-uiux`** (Gemini 4 Neon High) diseñó el selector minimalista `ES / EN` sin banderas junto al cambio de tema (`role="group"`, `aria-pressed`, `44px` táctiles y holgura de `34px` en `390px`).
  - **`mirez-fullstack`** (Gemini 4 Neon High) implementó `preview/i18n/` (`config.js`, `es.json`, `en.json`, `I18nContext.jsx`) sin dependencias nuevas, `161/161` claves pareadas, `LOCALE_SEO_CONFIG` preparado para SEO internacional (Etapa 3), detección `localStorage → navegador → es`, actualización dinámica de `<html lang>`, `<title>` y `<meta name="description">`, IDs estables de servicio y validación localizada en `PreviewContactModal.jsx` (`npm.cmd run build` `exit 0`, `dist/` sin `preview/`).
  - **`mirez-qa-security`** (Gemini 4 Neon High, solo lectura) emitió dictamen **`PASS`** (`0` críticos, `0` altos, `0` medios; `0` textos hardcodeados en español; 4 observaciones bajas opcionales registradas para Etapa 2 definitiva / Etapa 3: persistir `localStorage` solo al cambiar explícitamente, alinear `?lang=`/`/en` en el script inline cuando se active Etapa 3, restringir `isSafeHttpUrl` a `https:` y convertir `logo-nubit.png` a WebP en Etapa 3).
  - **`browser`** (Gemini Flash) validó las **8 combinaciones** (`ES/EN × Oscuro/Claro × 1280×800 / 390×844`): **8/8 `PASS`**, cambio instantáneo sin recarga (`50 == 50` requests), persistencia `EN` tras recarga, `0` textos sin traducir, navbar en `390×844` en 1 sola fila (`366.4px < 390px`), `0` errores de consola, `0` overflow horizontal, FAQ y validación del modal en inglés verificadas, y Portafolio Nubit intacto (`Visit project` → `https://nubit-tienda.onrender.com/`).
  - **Documentación permanente del proyecto:** creado [ESTANDAR-BILINGUE.md](file:///c:/Users/Miguel%20Rios/OneDrive/Escritorio/Marca/ESTANDAR-BILINGUE.md).
- **Estado:** Pendiente de aprobación visual definitiva del director antes de iniciar la implementación real de la Etapa 2 en la página principal (sin iniciar Etapa 3 ni desplegar en Vercel).
