# Manual de Mantenimiento — Mirez Studio

Guía práctica pensada para el director del estudio. Explica cómo actualizar textos en español e inglés, publicar nuevos proyectos en el portafolio, administrar el formulario de contacto y entender con total transparencia los costos operativos del sitio.

---

## 1. Cómo editar textos en español e inglés

Todos los textos visibles dentro de la interfaz React se encuentran centralizados en dos archivos JSON:

- **Español:** `src/i18n/es.json`
- **Inglés:** `src/i18n/en.json`

### Qué contiene cada bloque

- `meta`: título y descripción de la pestaña del navegador cuando el visitante cambia de idioma en vivo.
- `nav`: enlaces del menú superior, botones de tema (`Activar modo claro/oscuro`) y selector `ES / EN`.
- `hero`: titular principal, subtítulo y botones iniciales.
- `services`: tarjetas de los dos servicios vigentes (`paginas-web` y `catalogos-administrables`).
- `portfolio`: encabezados de sección y textos de cada proyecto (por ejemplo `projects.nubit`).
- `process`: los 3 pasos de trabajo y los 3 pilares de valor.
- `faq`: lista de preguntas frecuentes y sus respuestas.
- `footer`: llamado a la acción final y texto de derechos.
- `modal`: etiquetas, mensajes de validación, respuestas del servidor y confirmación de envío del formulario.

### Reglas importantes al editar (según `ESTANDAR-BILINGUE.md`)

1. **Mantener la misma estructura en ambos idiomas:** si agregas o quitas una clave o un punto de una lista en `src/i18n/es.json`, haz exactamente lo mismo en `src/i18n/en.json`. Nunca dejes claves vacías ni borres un campo en un solo idioma.
2. **Conservar los identificadores internos (`id`):** no cambies las claves `paginas-web`, `catalogos-administrables`, `asesoria`, ni los códigos dentro de `modal.serverErrors` (`VALIDATION_ERROR`, `RATE_LIMITED`, etc.), ya que conectan con el formulario y la lógica del sitio.
3. **Cuidar la voz de marca:** redacta siempre en **primera persona del plural** (*«Creamos…»* / *«We build…»*), en **español neutro** (sin voseo ni modismos locales) y en inglés claro y natural, evitando traducciones literales automáticas.
4. **Sincronizar HTML estático si cambias título o descripción SEO:** los buscadores y redes sociales leen primero las etiquetas del HTML antes de ejecutar JavaScript. Si modificas `meta.title` o `meta.description`, actualiza también las etiquetas `<title>`, `<meta name="description">`, Open Graph (`og:title`, `og:description`), Twitter Card y el bloque `application/ld+json` en:
   - `index.html` (para español)
   - `en/index.html` (para inglés)
5. **Validar siempre después de editar:** ejecuta `npm.cmd run build` y `npm.cmd run preview` (o `npm run build` / `npm run preview`) para confirmar que el JSON no tiene errores de comillas o comas y que ambos idiomas se ven bien en pantalla.

---

## 2. Cómo agregar un nuevo proyecto al portafolio

El portafolio está preparado para escalar de forma automática: cuando hay 1 proyecto se muestra en formato horizontal destacado y, a partir de 2 proyectos, cambia automáticamente a una cuadrícula de dos columnas actualizando también el contador superior.

### Paso 1: Preparar la imagen del proyecto

1. Guarda el archivo original en alta calidad dentro de `assets/originals/` (esta carpeta está ignorada por Git para no subir archivos pesados ni incluirlos en la web publicada).
2. Exporta una versión optimizada en formato **WebP** (recomendado alrededor de `320×320` px si es un logotipo cuadrado para el medallón circular, con peso ligero idealmente menor a `80 KB`) y guárdala en `src/assets/` (por ejemplo: `src/assets/logo-cliente.webp`).

### Paso 2: Registrar el proyecto en `src/components/Portfolio.jsx`

Abre `src/components/Portfolio.jsx`. Al inicio del archivo encontrarás el arreglo `PORTFOLIO_PROJECT_DEFS` y la importación de imágenes:

1. Importa la nueva imagen arriba del archivo:
   ```js
   import nuevoLogo from '../assets/logo-cliente.webp';
   ```
2. Agrega un nuevo objeto dentro de `PORTFOLIO_PROJECT_DEFS`:
   ```js
   {
     id: 'nombre-corto',
     index: '02',
     url: 'https://sitio-publico-del-cliente.com/',
     logo: nuevoLogo,
     logoWidth: 320,
     logoHeight: 320,
     inquiryServiceId: 'paginas-web', // o 'catalogos-administrables' o 'asesoria'
   },
   ```

**Reglas de seguridad para enlaces del portafolio:**
- Usa únicamente enlaces públicos que comiencen con **`https://`** (el componente ignora automáticamente cualquier enlace que no sea `https://`).
- Nunca publiques enlaces a paneles administrativos privados, credenciales demo ni rutas internas de gestión.

### Paso 3: Agregar los textos en español e inglés

En `src/i18n/es.json` (dentro de `portfolio.projects`) agrega la entrada usando exactamente el mismo `id` que pusiste en `PORTFOLIO_PROJECT_DEFS`:

```json
"nombre-corto": {
  "category": "Página web para negocio · Rubro",
  "name": "Nombre del Cliente",
  "description": "Breve descripción clara del trabajo realizado y su objetivo para el negocio.",
  "services": [
    "Diseño a medida",
    "Lectura cómoda en celular",
    "Formulario de consulta"
  ],
  "logoAlt": "Logo de Nombre del Cliente"
}
```

Haz lo mismo dentro de `portfolio.projects` en `src/i18n/en.json` con su redacción nativa en inglés.

---

## 3. Cómo gestionar el formulario de contacto

El modal de contacto (`src/components/ContactModal.jsx`) envía las consultas a la ruta `/api/contact`, que ejecuta la función serverless `api/contact.js` y despacha el correo mediante la API de **Resend**.

### Cómo cambiar el correo que recibe las consultas

1. **En producción (Vercel):**
   - Entra a tu proyecto en Vercel → **Settings → Environment Variables**.
   - Edita la variable `CONTACT_TO_EMAIL` con la nueva dirección de destino.
   - Si también quieres cambiar la dirección que aparece como remitente, actualiza `CONTACT_FROM_EMAIL` (debe pertenecer a un dominio verificado en Resend).
   - Realiza un **Redeploy** en Vercel para que los cambios entren en vigor.
2. **En el sitio visible (respaldo directo y pie de página):**
   - Actualiza `CONTACT_EMAIL` en `src/constants/site.js`.
   - Actualiza el texto del botón alternativo `modal.emailFallbackCta` en `src/i18n/es.json` y `src/i18n/en.json`.
   - Actualiza el campo `"email"` dentro del bloque `<script type="application/ld+json">` en `index.html` y `en/index.html`.

### Cómo activar Upstash Redis (control de envíos distribuido)

Por seguridad, `/api/contact` limita los envíos a **5 consultas cada 10 minutos por dirección IP**.

- **Sin Upstash Redis:** el límite funciona de manera automática en la memoria de cada instancia activa del servidor (suficiente para arrancar sin costo ni configuración extra, aunque en Vercel pueden existir varias instancias simultáneas bajo tráfico alto).
- **Con Upstash Redis (recomendado en producción):** el contador es compartido entre todas las instancias de Vercel.

Para activarlo:
1. Crea una cuenta gratuita en [Upstash Console](https://console.upstash.com/) y crea una base Redis en la región más cercana a tus visitantes o a tu despliegue de Vercel.
2. Copia los valores `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`.
3. Agrégalos como variables de entorno en Vercel (**Settings → Environment Variables**) y vuelve a desplegar el proyecto.

---

## 4. Desglose transparente de costos operativos estimados

Este sitio fue diseñado deliberadamente sin base de datos ni servidor dedicado permanente para mantener el costo mensual al mínimo posible.

| Concepto | Estado inicial | Costo estimado | Cuándo podría generar costo |
|---|---|---|---|
| **Pruebas locales** (`npm run dev` / `preview`) | Incluido | **$0** | Nunca. |
| **Dominio propio** (`mirezstudio.com`) | **Costo externo obligatorio** | **Anual** (habitualmente ~USD 10–20/año para `.com`, según registrador y renovación) | Renovación anual ante tu registrador de dominios. |
| **Alojamiento web + Serverless** (Vercel) | **Plan Hobby gratuito** | **$0 / mes** | Si decides pasar al plan **Pro** por requisitos comerciales de equipo, mayor límite de ancho de banda o SLA avanzado (tarifa mensual vigente de Vercel). |
| **Envío de correos** (Resend) | **Plan gratuito inicial** | **$0 / mes** | Solo si el volumen de consultas supera la cuota gratuita diaria/mensual establecida por Resend. |
| **Rate-limiting distribuido** (Upstash Redis, opcional) | **Plan gratuito inicial** | **$0 / mes** | Solo si el tráfico supera la cuota gratuita de comandos/almacenamiento de Upstash (y es opcional porque existe respaldo en memoria). |

> **Resumen claro:** El único gasto obligatorio desde el inicio es la renovación anual del dominio `mirezstudio.com`. Toda la infraestructura técnica (alojamiento en Vercel Hobby, envíos iniciales en Resend y Upstash opcional) puede operar inicialmente con **$0 de costo mensual**, sujeto siempre a los límites y términos vigentes de cada proveedor externo.

---

## 5. Mantenimiento recomendado

- **Al actualizar imágenes nuevas:** nunca subas fotos sin comprimir ni archivos PNG gigantes a `src/assets/` o `public/`. Convierte primero a **WebP**, ajusta al tamaño real en el que se mostrará en pantalla y guarda el original en `assets/originals/`.
- **Revisión trimestral de enlaces del portafolio:** abre cada proyecto enlazado (actualmente `https://nubit-tienda.onrender.com/`) para confirmar que sigue en línea y responde por HTTPS sin errores.
- **Salud del correo y DNS:** revisa de forma periódica en el panel de Resend que el dominio `mirezstudio.com` mantenga verificados sus registros **SPF, DKIM y DMARC** para evitar que los mensajes de clientes potenciales terminen en correo no deseado.
- **Verificación tras cambios:** después de editar `es.json`, `en.json` o agregar un proyecto, prueba en local las dos rutas (`/` y `/en/`), el cambio de idioma, el modo claro/oscuro y la vista móvil antes de autorizar una nueva publicación.
