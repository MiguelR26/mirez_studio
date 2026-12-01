# Mirez Studio — Sitio Web Corporativo

Sitio web oficial de **Mirez Studio**, desarrollado como aplicación web bilingüe (`ES` / `EN`) con modo oscuro/claro, diseño editorial responsive y formulario de contacto conectado a un endpoint serverless real.

> **Estado del proyecto:** Preparado en entorno local para validación previa en Vercel Preview y posterior publicación en `https://mirezstudio.com/`. No incluye base de datos ni panel de administración propio en este sitio: el contenido estático y las traducciones se gestionan desde el repositorio.

---

## 1. Qué ofrece el sitio

- **Idiomas (`ES` / `EN`):** Rutas estáticas independientes en español (`/`) e inglés (`/en/`), con cambio instantáneo en pantalla, persistencia en `localStorage` (`mirez-locale`) y redirección permanente `308` de `/en` a `/en/`.
- **Apariencia (Modo oscuro / claro):** Cambio de tema persistente en `localStorage` (`mirez-theme`), inicializado antes del renderizado de React mediante `public/init.js` para evitar parpadeos visuales (oscuro por defecto).
- **Dos servicios vigentes:**
  1. **Páginas web para negocios** (`paginas-web`)
  2. **Catálogos administrables** (`catalogos-administrables`)
  *(Además de la opción «No estoy seguro / Quiero asesoría» dentro del modal de contacto).*
- **Portafolio real:** Presentación del proyecto **Nubit** (`https://nubit-tienda.onrender.com/`), con diseño adaptativo según la cantidad de proyectos publicados.
- **Formulario de contacto:** Modal accesible (`ContactModal.jsx`) conectado mediante `POST` a `/api/contact`, con envío de correos a través de **Resend** y enlace alternativo directo a `contacto.mirezstudio@gmail.com`.

---

## 2. Stack tecnológico y requisitos

### Requisitos del sistema

- **Node.js:** `>= 20` (requerido en `package.json` y utilizado por la función serverless para usar `fetch` y `AbortSignal.timeout` nativos).
- **Gestor de paquetes:** `npm` (incluido con Node.js).

### Tecnologías principales

| Área | Tecnología | Motivo de elección |
|---|---|---|
| Interfaz | **React 19** (`^19.0.0`) | Componentes modulares, carga diferida (`lazy` / `Suspense`) del modal de contacto y ecosistema estable. |
| Empaquetado | **Vite 6** (`^6.2.0`) | Compilación rápida en modo multi-página (`index.html` y `en/index.html`) y middleware local para `/api/contact`. |
| Estilos | **Tailwind CSS v4** (`^4.0.9`) | Utilidades CSS modernas con soporte nativo para variante `dark` por clase y CSS final reducido. |
| Animaciones | **Framer Motion** (`^12.4.7`) | Configurado con `LazyMotion` (`domAnimation`, modo `strict`) y `MotionConfig reducedMotion="user"` para reducir peso de JS y respetar preferencias de accesibilidad. |
| Iconografía | **Lucide React** (`^0.475.0`) | Iconos SVG ligeros con importación selectiva (tree-shaking). |
| Backend / Envío | **Vercel Serverless Function** (`api/contact.js`) + **Resend API** | Endpoint ligero en ES Modules sin SDKs externos en producción; se comunica directamente por `fetch` con Resend y opcionalmente con Upstash Redis. |

---

## 3. Estructura del repositorio

```text
Marca/
├── api/
│   └── contact.js             # Endpoint serverless POST /api/contact (Resend + validaciones + rate limit)
├── assets/
│   └── originals/             # Respaldos originales de imágenes (excluido de Git y del bundle de producción)
├── en/
│   └── index.html             # Punto de entrada HTML en inglés (/en/) con SEO y JSON-LD propio
├── public/
│   ├── favicon.svg            # Ícono del sitio
│   ├── init.js                # Script temprano de tema (dark/light) e idioma (<html lang>)
│   ├── og-image-en.png        # Imagen Open Graph en inglés (1200×630)
│   ├── og-image-es.png        # Imagen Open Graph en español (1200×630)
│   ├── robots.txt             # Reglas de rastreo y ruta del sitemap
│   └── sitemap.xml            # Mapa del sitio bilingüe con enlaces alternos hreflang
├── src/
│   ├── assets/
│   │   └── logo-nubit.webp    # Logotipo optimizado en WebP (320×320) para el portafolio
│   ├── components/
│   │   ├── ContactModal.jsx   # Modal accesible de contacto con validación y estado persistente ante errores
│   │   ├── FAQ.jsx            # Preguntas frecuentes (acordeón de apertura única)
│   │   ├── Footer.jsx         # Pie de página, CTA final, correo directo y copia al portapapeles
│   │   ├── Hero.jsx           # Sección principal con H1 visible desde el primer pintado
│   │   ├── Navbar.jsx         # Barra superior con navegación, selector ES/EN, tema y menú móvil
│   │   ├── Portfolio.jsx      # Sección de portafolio (PORTFOLIO_PROJECT_DEFS)
│   │   ├── Process.jsx        # Pasos de trabajo y pilares de servicio
│   │   └── Services.jsx       # Tarjetas de los dos servicios vigentes
│   ├── constants/
│   │   └── site.js            # Correo oficial, IDs/opciones de servicio, límites de campos y anillos de foco
│   ├── i18n/
│   │   ├── config.js          # Rutas SEO, idiomas soportados y detección inicial de idioma
│   │   ├── I18nContext.jsx    # Proveedor React, sincronización de URL/document.title/meta y función t()
│   │   ├── es.json            # Diccionario completo en español neutro
│   │   └── en.json            # Diccionario completo en inglés internacional
│   ├── App.jsx                # Composición de secciones, estado de tema y apertura diferida del modal
│   ├── index.css              # Configuración de Tailwind v4, fuentes, gradientes y tema claro/oscuro
│   └── main.jsx               # Montaje raíz con StrictMode, LazyMotion y I18nProvider
├── .env.example               # Plantilla documentada de variables de entorno del servidor
├── .gitignore                 # Excluye node_modules, dist, .env* y assets/originals/
├── CHECKLIST-PUBLICACION.md   # Lista de verificación previa a Vercel Preview y producción
├── ESTANDAR-BILINGUE.md       # Normas permanentes de redacción y arquitectura bilingüe ES/EN
├── MANUAL-MANTENIMIENTO.md    # Manual práctico para editar textos, portafolio y costos operativos
├── REGISTRO-EQUIPO.md         # Bitácora técnica de etapas, agentes y métricas registradas
├── index.html                 # Punto de entrada HTML en español (/) con SEO y JSON-LD propio
├── package.json               # Dependencias, scripts y requisito Node.js >= 20
├── vercel.json                # Redirección /en -> /en/ y cabeceras HTTP de seguridad (incluida CSP)
└── vite.config.js             # Build multi-página y middleware local para /en y /api/contact
```

---

## 4. Ejecución y pruebas en local

1. **Instalar dependencias:**

   ```bash
   npm install
   ```

   *(En PowerShell de Windows, si la política de ejecución bloquea `npm.ps1`, utiliza `npm.cmd install`, `npm.cmd run dev`, `npm.cmd run build` y `npm.cmd run preview`).*

2. **Configurar variables de entorno locales (opcional para probar envío real de correos):**

   Copia `.env.example` a `.env` y completa los valores necesarios. Si no configuras `RESEND_API_KEY`, el sitio funcionará normalmente en local, pero al enviar el formulario `/api/contact` responderá con estado `503` (`PROVIDER_NOT_CONFIGURED`) mostrando en pantalla el botón alternativo `mailto:contacto.mirezstudio@gmail.com` sin borrar lo que el usuario escribió.

3. **Iniciar servidor de desarrollo:**

   ```bash
   npm run dev
   ```

   El plugin configurado en `vite.config.js` habilita automáticamente en local la redirección `308` de `/en` → `/en/` y el endpoint `POST /api/contact`.

4. **Generar compilación de producción:**

   ```bash
   npm run build
   ```

   Genera la carpeta `dist/` con ambas páginas compiladas (`index.html` y `en/index.html`).

5. **Previsualizar la compilación de producción en local:**

   ```bash
   npm run preview
   ```

   Sirve el resultado de `dist/` junto con el middleware local de `/api/contact` y la redirección `/en` → `/en/`. *(Nota: las cabeceras HTTP definidas en `vercel.json`, como `Content-Security-Policy`, se aplican en Vercel Preview/Producción, no en `vite preview`).*

---

## 5. Variables de entorno del servidor

Todas las variables sensibles residen **exclusivamente en el servidor** (Vercel Environment Variables o `.env` local ignorado por Git). Ninguna usa el prefijo `VITE_`, por lo que nunca se incluyen en el código del navegador.

| Variable | Obligatoria | Descripción |
|---|---|---|
| `RESEND_API_KEY` | Sí (para enviar correos) | Clave API generada en Resend (`https://resend.com/api-keys`). |
| `CONTACT_FROM_EMAIL` | Recomendada | Dirección remitente verificada en Resend (dominio propio verificado o `onboarding@resend.dev` en pruebas). Respaldo en código: `Mirez Studio <onboarding@resend.dev>`. |
| `CONTACT_TO_EMAIL` | Recomendada | Buzón donde se reciben las consultas. Respaldo en código: `contacto.mirezstudio@gmail.com`. |
| `ALLOWED_ORIGINS` | Recomendada | Orígenes permitidos separados por coma para `POST /api/contact`. Por defecto: `https://mirezstudio.com,https://www.mirezstudio.com`. |
| `UPSTASH_REDIS_REST_URL` | Opcional | URL REST de Upstash Redis para control de frecuencia distribuido entre instancias serverless en Vercel. |
| `UPSTASH_REDIS_REST_TOKEN` | Opcional | Token REST de Upstash Redis. Si falta alguna de las dos variables de Upstash, el endpoint usa respaldo automático en memoria por instancia. |

---

## 6. Seguridad, SEO internacional y rendimiento

### Seguridad implementada

- **Cabeceras HTTP (`vercel.json`):** Política `Content-Security-Policy` estricta (`default-src 'self'`, `script-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, `form-action 'self'`, `upgrade-insecure-requests`), además de `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin` y `Permissions-Policy`.
- **Inicialización sin scripts inline:** `public/init.js` se carga como archivo externo (`<script src="/init.js">`) para mantener `script-src 'self'` sin `'unsafe-inline'`.
- **Protección de `/api/contact` (`api/contact.js`):**
  - Solo acepta método `POST` (`405` en otros métodos).
  - Verifica cabecera `Origin` o `Referer` (`403` si falta o no coincide con el host/orígenes permitidos). En entornos de Vercel (`VERCEL === '1'`), los orígenes `localhost` / `127.0.0.1` no reciben exención automática de desarrollo local.
  - Limita el cuerpo a `16 KB` (`413`) y exige `Content-Type: application/json` (`415`).
  - Incluye protección anti-bot mediante campo trampa (*honeypot* `website`) y tiempo mínimo de llenado (`1500 ms` desde que se abre el modal).
  - Control de frecuencia (*rate limiting*): máximo `5` solicitudes cada `10 minutos` por IP (`429` con cabecera `Retry-After`).
  - Valida longitudes máximas (`nombre: 100`, `correo: 254`, `detalles: 2000`), formato de correo, servicio permitido, elimina saltos de línea en asunto/campos de una línea y escapa caracteres HTML antes de construir el correo.
  - Timeouts explícitos (`6500 ms` para Resend y `2500 ms` para Upstash) y respuestas con `Cache-Control: no-store`.
- **Enlaces externos seguros:** `Portfolio.jsx` valida con `isSafeHttpsUrl()` que las URLs de proyectos comiencen exclusivamente con `https://` y añade `rel="noopener noreferrer"`.

### SEO internacional (`ES` / `EN`)

- **Páginas HTML independientes:** `index.html` (`/`, `lang="es"`) y `en/index.html` (`/en/`, `lang="en"`), con redirección permanente `308` de `/en` hacia `/en/`.
- **Etiquetas canónicas y `hreflang`:** Cada entrada declara su `<link rel="canonical">` y los alternos `hreflang="es"`, `hreflang="en"` y `hreflang="x-default"`.
- **Metadatos sociales y datos estructurados:** Etiquetas Open Graph (`og-image-es.png` y `og-image-en.png` en `1200×630`), Twitter Card y bloques JSON-LD (`WebSite` + `ProfessionalService`) en cada idioma.
- **Rastreo:** `public/robots.txt` y `public/sitemap.xml` configurados para `https://mirezstudio.com/` y `https://mirezstudio.com/en/`.

### Optimizaciones de rendimiento aplicadas

- **Carga diferida del modal:** `ContactModal.jsx` se importa con `React.lazy` y `Suspense`, por lo que su código y lógica solo se descargan cuando el usuario abre el formulario.
- **Animaciones ligeras:** `LazyMotion` carga únicamente `domAnimation` en modo estricto y respeta la preferencia del sistema `prefers-reduced-motion`.
- **Imágenes optimizadas:** El logotipo de Nubit se sirve en `WebP` (`src/assets/logo-nubit.webp`) con dimensiones explícitas (`320×320`), `loading="lazy"` y `decoding="async"` para evitar saltos de diseño (CLS); los originales se resguardan fuera del bundle en `assets/originals/`.
- **Estilos y efectos eficientes:** El efecto de iluminación en tarjetas de servicio (`Services.jsx`) actualiza variables CSS directamente sobre el nodo DOM sin provocar re-renderizados de React; los fondos usan gradientes radiales livianos y las fuentes de Google Fonts cargan únicamente los pesos utilizados (`Inter` 400/500/600, `Plus Jakarta Sans` 600/700, `JetBrains Mono` 400/500).
- **Mediciones verificadas (Lighthouse 13.6.0 sobre `vite preview`, cierre de Etapa 3):** `/` (ES) Móvil **99/100/100/100** (`LCP 1.6 s`, `CLS 0`, `245 KiB`), `/` Escritorio **100/100/100/100**, `/en/` (EN) Móvil **98/100/100/100** (`LCP 2.0 s`, `245 KiB`), `/en/` Escritorio **100/100/100/100**. Antes de pasar a producción pública, confirmar también las cabeceras CSP reales en Vercel Preview según [CHECKLIST-PUBLICACION.md](CHECKLIST-PUBLICACION.md).
