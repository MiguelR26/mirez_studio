# Checklist Pre-Publicación — Mirez Studio

Lista de comprobación obligatoria antes de publicar **Mirez Studio** en `https://mirezstudio.com/`.

> **Regla operativa:** Ningún cambio debe publicarse ni subirse con `git push` sin autorización explícita del director. Sigue las tres secciones en orden: primero la configuración externa, luego la validación completa en **Vercel Preview**, y finalmente la publicación y verificación post-despliegue.

---

## Sección 1 — Configuraciones externas (requieren acción del director)

- [ ] **Dominio adquirido y DNS preparados:** Confirmar titularidad de `mirezstudio.com` (y `www.mirezstudio.com`) con acceso al panel DNS del registrador o proveedor DNS.
- [ ] **Cuenta de Resend y verificación de dominio:**
  - [ ] Crear cuenta en [Resend](https://resend.com/) y agregar el dominio `mirezstudio.com`.
  - [ ] Cargar los registros DNS **SPF**, **DKIM** y **DMARC** indicados por Resend y esperar a que aparezcan en estado **Verified**.
  - [ ] Generar la clave API (`RESEND_API_KEY`) con permisos de envío.
- [ ] **Variables de entorno en Vercel (nunca en el código cliente):**
  - En Vercel → **Project Settings → Environment Variables** (sin prefijo `VITE_`), configurar para *Preview* y *Production*:
    - [ ] `RESEND_API_KEY`: clave secreta generada en Resend.
    - [ ] `CONTACT_FROM_EMAIL`: remitente sobre dominio verificado en Resend (o `"Mirez Studio <onboarding@resend.dev>"` únicamente para pruebas iniciales; no usar `@gmail.com` como remitente).
    - [ ] `CONTACT_TO_EMAIL`: `contacto.mirezstudio@gmail.com` (bandeja destino real).
    - [ ] `ALLOWED_ORIGINS`: `https://mirezstudio.com,https://www.mirezstudio.com`
- [ ] **Opcional (recomendado para producción): Upstash Redis:**
  - [ ] Crear base Redis gratuita en [Upstash Console](https://console.upstash.com/).
  - [ ] Cargar `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN` en Vercel para habilitar rate-limiting distribuido entre instancias serverless.
- [ ] **Higiene del repositorio antes de subir:**
  - [ ] Confirmar que no existen archivos `.env` con secretos ni `assets/originals/` rastreados por Git.
  - [ ] Confirmar compilación limpia en local (`npm.cmd run build` sin errores).

---

## Sección 2 — Verificación obligatoria en Vercel Preview (antes de pasar a producción)

Despliega primero en una rama o entorno **Vercel Preview** y verifica cada punto sobre la URL `https://<preview>.vercel.app`:

- [ ] **Cero errores de CSP y seguridad en consola (`vercel.json` activo):**
  - [ ] Abrir DevTools del navegador (pestaña **Console** y **Network**) en `/` y `/en/`.
  - [ ] Confirmar **`0` errores de Content-Security-Policy (CSP)** y que cargan sin bloqueos `/init.js`, estilos, Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) y el favicon `/favicon.svg`.
  - [ ] Verificar en las cabeceras de respuesta HTTP que estén presentes `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy` y `Permissions-Policy`.
- [ ] **Rutas bilingües y redirección `308`:**
  - [ ] Abrir `https://<preview>/` y confirmar que carga en español (`<html lang="es">`).
  - [ ] Abrir `https://<preview>/en/` y confirmar que carga en inglés (`<html lang="en">`).
  - [ ] Abrir `https://<preview>/en` (sin barra final) y comprobar que redirige con código HTTP **`308`** a `/en/`.
- [ ] **Comprobación visual y funcional en escritorio y móvil:**
  - [ ] Probar el selector `ES / EN`, el interruptor de modo oscuro/claro, el acordeón FAQ y el menú móvil sin desbordamiento horizontal ni botones cortados.
  - [ ] Verificar que el enlace del portafolio **Nubit** (`https://nubit-tienda.onrender.com/`) abre correctamente en una nueva pestaña.
- [ ] **Previsualización Open Graph (WhatsApp / LinkedIn / X):**
  - [ ] Verificar que `https://<preview>/og-image-es.png` y `https://<preview>/og-image-en.png` cargan correctamente (`1200×630`).
  - [ ] Inspeccionar el HTML renderizado de `/` y `/en/` comprobando que las etiquetas `og:title`, `og:description`, `og:image`, `twitter:image`, `canonical` y `hreflang` apuntan a las URLs esperadas para español e inglés. *(Nota: como las meta etiquetas `og:image` apuntan al dominio final `https://mirezstudio.com/og-image-*.png`, la validación externa con depuradores de WhatsApp/LinkedIn sobre el dominio definitivo debe repetirse inmediatamente tras conectar el dominio en la Sección 3).*
- [ ] **Prueba real del formulario de contacto y confirmación de llegada efectiva:**
  - [ ] Abrir el formulario en `https://<preview>/` (esperar más de 2 segundos antes de enviar para no activar el filtro anti-bot `MIN_FORM_FILL_MS`).
  - [ ] Enviar una consulta real de prueba y verificar que `/api/contact` responde **`HTTP 200`** con `{ "ok": true, "id": "..." }`.
  - [ ] **Confirmación en bandeja real:** Abrir directamente el buzón de **`contacto.mirezstudio@gmail.com`** (revisando bandeja de entrada y spam) y comprobar que el correo **llegó efectivamente** con remitente, asunto, datos del formulario y botón de respuesta (`Reply-To`) funcionando. *(Importante: que Resend acepte la petición con `200 OK` no sustituye comprobar la llegada real al buzón destino).*

---

## Sección 3 — Publicación final y post-despliegue

Una vez aprobada la Sección 2 y con autorización expresa del director:

- [ ] **Conectar dominio definitivo en Vercel:**
  - [ ] Asignar `mirezstudio.com` (y redirección desde `www.mirezstudio.com` si aplica) al despliegue de producción en Vercel y verificar certificado SSL/HTTPS activo.
- [ ] **Validación inmediata en dominio final (`https://mirezstudio.com/`):**
  - [ ] Verificar `https://mirezstudio.com/`, `https://mirezstudio.com/en/` y redirección `308` de `https://mirezstudio.com/en` → `/en/`.
  - [ ] Ejecutar una última prueba real del formulario sobre `https://mirezstudio.com/` y confirmar llegada efectiva a `contacto.mirezstudio@gmail.com` (validando también que `ALLOWED_ORIGINS` permite el dominio final).
  - [ ] Probar cómo se ven los enlaces `https://mirezstudio.com/` y `https://mirezstudio.com/en/` al compartirlos en WhatsApp y en **LinkedIn Post Inspector**, confirmando que muestran `og-image-es.png` y `og-image-en.png`.
- [ ] **Indexación y SEO técnico:**
  - [ ] Confirmar acceso público `200 OK` a `https://mirezstudio.com/robots.txt`.
  - [ ] Confirmar acceso público `200 OK` a `https://mirezstudio.com/sitemap.xml`.
  - [ ] Dar de alta la propiedad en **Google Search Console** y enviar `https://mirezstudio.com/sitemap.xml`.
  - [ ] Validar las etiquetas **`hreflang`** (`es`, `en`, `x-default`) y `canonical` en ambas rutas.
  - [ ] Validar el marcado estructurado **JSON-LD** (`WebSite` y `ProfessionalService`) en la herramienta de resultados enriquecidos de Google / validador de Schema.org sin errores de sintaxis.
