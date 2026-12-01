# Estándar Bilingüe Permanente — Mirez Studio (`ES` / `EN`)

Estándar oficial de internacionalización (i18n) y comunicación bilingüe establecido para el sitio y futuros desarrollos de **Mirez Studio**.

---

## 1. Principios de comunicación y calidad lingüística

- **Idiomas oficiales:** Español neutro (`es`, idioma de respaldo) e Inglés internacional (`en`).
- **Voz de marca:** Primera persona del plural en ambos idiomas (*«Creamos…»* / *«We build…»*), con tono profesional, claro, cercano y natural.
- **Cero traducciones literales ni automáticas:** Prohibido utilizar Google Translate, traducción automática en tiempo real o APIs externas de traducción en el cliente. Cada versión se redacta de forma nativa para clientes locales e internacionales.
- **Sin regionalismos ni datos inventados:** Evitar voseo o modismos locales en español; no inventar tamaño del equipo, clientes, testimonios, estadísticas ni canales no verificados.
- **Identidad preservada:** Conservar intactos en todos los idiomas los nombres de marca (`Mirez Studio`, `Nubit`), sus logotipos oficiales, enlaces verificados y correo oficial (`contacto.mirezstudio@gmail.com`).

### Glosario base de referencia

| Español (`es`) | Inglés (`en`) |
|---|---|
| Cuéntanos sobre tu negocio | Tell us about your business |
| Cómo trabajamos | Our process |
| Portafolio | Our work |
| Consultar proyecto | Let's talk |
| Páginas web para negocios | Business websites |
| Catálogos administrables | Manageable catalogs |
| Visitar proyecto | Visit project |

---

## 2. Arquitectura técnica (i18n nativo sin dependencias)

- **Diccionarios centralizados e independientes:** `es.json` y `en.json` con paridad estructural del 100 % (mismas claves y listas, cero claves vacías y cero textos hardcodeados en JSX).
- **IDs estables para entidades dinámicas:** Servicios (`paginas-web`, `catalogos-administrables`, `asesoria`), proyectos del portafolio, preguntas frecuentes y errores de validación se referencian por `id`/clave para que el cambio de idioma en caliente conserve el estado seleccionado.
- **Cambio instantáneo sin recarga:** Contexto React ligero (`I18nProvider` / `useI18n`) con búsqueda segura (`Object.prototype.hasOwnProperty`) y respaldo automático a `es`.
- **Detección y persistencia:**
  1. Ruta explícita (`/en` o `/en/...` tiene máxima prioridad para garantizar rastreo consistente e indexación SEO).
  2. Parámetro de consulta opcional (`?lang=es|en`).
  3. Preferencia guardada explícitamente por el visitante en `localStorage` (`mirez-locale`).
  4. Idioma del navegador (`navigator.languages` / `navigator.language`) en la primera visita.
  5. Español (`es`) como respaldo universal.
- **Sincronización del documento:** Actualización dinámica de `<html lang="es|en">`, `document.title` y `<meta name="description">`, acompañada de inicialización temprana en `<head>` antes del montaje de React.
- **Validación de formularios localizada:** Uso de `noValidate` + validación controlada con mensajes traducidos (`role="alert"`, `aria-invalid`, `aria-describedby`) para no depender del idioma del sistema operativo del visitante.

---

## 3. Estándar de interfaz y accesibilidad del selector `ES / EN`

- **Sin banderas:** Representar idiomas exclusivamente con tipografía minimalista (`ES / EN`).
- **Ubicación:** Junto al selector de modo claro/oscuro en la barra de navegación, visible tanto en escritorio como en móvil (`390px`) en una sola fila sin desbordamiento ni compresión del logo.
- **Accesibilidad obligatoria:**
  - Contenedor `role="group"` con `aria-label` localizado.
  - Botones independientes `type="button"` con `aria-pressed`, `lang="es"` / `lang="en"`, `aria-label` descriptivo, altura táctil mínima de `44px` (`h-11`) y foco visible por teclado.
  - Todas las etiquetas `aria-label`, `title`, `alt`, `placeholder` y anuncios `sr-only` traducidos en ambos idiomas.

---

## 4. SEO internacional implementado (`/` y `/en/`)

La configuración `LOCALE_SEO_CONFIG` mantiene centralizados `htmlLang`, `hreflang` y `pathPrefix` (`''` para `es`, `'/en'` para `en`) respaldados por build multi-página de Vite (`index.html` y `en/index.html`):
- Rutas localizadas rastreables (`/`, `/en/` con redirección permanente `308` desde `/en`).
- Metadatos independientes por idioma (`title`, `description`, Open Graph con `og-image-es.png` / `og-image-en.png`, Twitter Cards, `canonical` y JSON-LD).
- Etiquetas recíprocas `<link rel="alternate" hreflang="es|en|x-default">` en ambos HTML y en `public/sitemap.xml`.

---

## 5. Criterio obligatorio de QA bilingüe

Ninguna entrega bilingüe se aprueba sin verificar en navegador real las **8 combinaciones** (`ES/EN × Modo Oscuro/Claro × Escritorio/Móvil`):
- `0` textos sin traducir, `0` errores de consola, `0` desbordamiento horizontal, `0` botones cortados, `<html lang>` sincronizado y persistencia tras recarga verificada.
