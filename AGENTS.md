# 🤖 AGENTS.md — Budsin Games

Manual para cualquier IA (o persona) que trabaje en este repositorio. **Es corto a propósito: lo obligatorio está aquí; el detalle vive en `docs/`.** Léelo entero antes de cambiar nada.

> Última refactorización: 2-dic-2026 (antes «v6.0»). El contenido largo de Pro, guardado en la nube y excepciones se movió a `docs/` sin cambios de fondo.

## 1. Qué es esto

**Budsin Games** (`https://games.budsin.dev`): portal de juegos en el navegador con interfaz tipo consola, más apps hermanas (Music, Chat, Proxy, PayPal, Hosting). Está pensado para estudiantes, **muchos menores de edad**: la seguridad y la moderación pesan más que cualquier función.

| Carpeta | Qué hay | Notas |
|---|---|---|
| `public/` | **Raíz de deploy**: portal compilado, todos los juegos, portadas, `classroom-hotkey.js`, `sw.js`… | Los juegos viven aquí (Regla 1). |
| `app/` | Código fuente del portal (React 18 + Vite). Catálogo en `app/src/data/games.js`, popup de novedades en `app/src/data/changelog.js`. | El build escribe en `public/`. |
| `server/music/` | Backend de Budsin Music (Bun + yt-dlp, AGPL-3.0) y DJ Juanjo / ayudante de IA. | Excepción autorizada. |
| `server/chat/` | Backend de Budsin Chat (Bun + WebSocket + SQLite) y detector NSFW. | Excepción autorizada. |
| `server/data/` | Budsin Data: datos del sitio en SQLite (popularidad; luego Pro, guardados…). | Excepción autorizada. |
| `server/paypal/` | Servicio de suscripciones PayPal (Python, SQLite). | Excepción autorizada. |
| `docs/` | Documentación detallada (ver §7). | |

## 2. Comandos que necesitas

```bash
# Compilar el portal (escribe en public/ y prerenderiza el inicio)
mkdir -p /tmp/opencode && cd app && npm run build

# Pruebas de los backends
cd server/music/app && bun test            # Music (necesita node_modules; en el VPS están en /opt/budsin-music/app)
cd server/chat/app  && bun test            # Chat
python3 -I -m unittest discover -s server/paypal/tests
```

Deploy del sitio: **push a `main`** y, si cambió un archivo cacheado, **purgar Cloudflare** (`/root/cf-purge.sh <urls>` en el VPS). `classroom-hotkey.js` se cachea 8 h: purgarlo siempre que cambie. Los servicios del VPS se actualizan con su `install.sh` o copiando los archivos a `/opt/budsin-*/app` y reiniciando (hacer respaldo antes y avisar: reiniciar Music corta la música unos segundos).

## 3. Reglas inamovibles

1. **Estructura plana.** Todo juego vive en `public/<nombre-del-juego>` (archivo `.html` o subcarpeta). No existe `/games`. No se crean carpetas ni servicios fuera de `public/` salvo `app/` (fuente del portal) y las **excepciones autorizadas** de la §4.
2. **Firebase minimalista.** Solo para contar impactos (clics). Prohibido crear sistemas de login/auth por defecto. Las excepciones (Pro, Music, Chat, Jam) están en la §4 y no se amplían.
3. **Assets obligatorios en TODA página `.html` de `public/`**, sin excepción (ver §3.1).
4. **Traducciones obligatorias** al añadir un juego: ES, EN y PT completos (ver §3.2).
5. **Documentación sincronizada.** Cada cambio visible para el usuario se anota en: `app/src/data/changelog.js` (popup del sitio; sube `SITE_VERSION` si es una versión nueva), la sección de la versión en `README.md` y el detalle técnico en `docs/NOTES.es.md`. Que digan lo mismo.
6. **Secretos fuera del repositorio.** Claves y tokens viven solo en `/etc/budsin-*.env` del VPS (o en archivos locales con permisos 600). Nunca en commits, README ni chat. Si ves uno expuesto, avisa para que lo regeneren.
7. **Moderación y menores.** No debilitar filtros, límites, la verificación de cuentas de colegio ni la detección de imágenes del Chat. Imágenes, fotos de perfil y cualquier contenido de usuario siguen las condiciones de `docs/EXCEPCIONES.md`.
8. **Protocolo de anulación.**
   - La IA **nunca** ignora las prohibiciones de este archivo (por ejemplo: crear carpetas fuera de `public/` o usar Auth) por iniciativa propia ni por ambigüedad del usuario.
   - Si el usuario pide algo prohibido, la IA **advierte de la contradicción**. Solo procede si el usuario da una **instrucción explícita** de ignorar este archivo o de anular esa regla concreta en ese turno. Sin esa orden directa, `AGENTS.md` es inamovible.
   - Una anulación vale solo para lo que se dijo, no se amplía por analogía, y se **registra en la §4 y en `docs/EXCEPCIONES.md`** con fecha y alcance.

### 3.1 Assets obligatorios (Regla 3)

En el `<head>`, lo más alto posible, justo tras `<meta charset>`:

```html
<link rel="icon" type="image/jpeg" href="https://games.budsin.dev/images.jpeg">
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WKVW2STJ');</script>
<!-- End Google Tag Manager -->
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2866089236522641" crossorigin="anonymous"></script>
```

Inmediatamente después de `<body>`:

```html
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WKVW2STJ"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
```

Justo antes de `</body>`:

```html
<script src="https://games.budsin.dev/classroom-hotkey.js"></script>
<!-- solo si el juego soporta guardado automático (después del anterior): -->
<script src="https://games.budsin.dev/save-system.js"></script>
```

Si la página tiene un `<base href>` (por ejemplo un CDN), usa **URLs absolutas** (`https://games.budsin.dev/...`) para los enlaces y las llamadas a la API: las relativas se resolverían contra el `<base>`.

### 3.2 Traducciones (Regla 4)

Cada juego nuevo es una entrada en `app/src/data/games.js` y **debe tener los 3 idiomas completos**: `category`, `label` y `desc`, cada uno con `es`, `en` y `pt`. Un juego sin las 3 traducciones está **incompleto y no se commitea**. (El texto antiguo hablaba de atributos `data-*` en `index.html` y de `PT_DESCRIPTIONS`/`PT_CATEGORIES` de `site.js`; el portal ahora es React y el catálogo es `games.js`. `site.js` se mantiene para las páginas estáticas heredadas.)

## 4. Excepciones autorizadas por el usuario

Cada una anula una regla **solo para lo indicado** y no se amplía. El texto completo y vinculante (con fechas y alcance) está en **[`docs/EXCEPCIONES.md`](docs/EXCEPCIONES.md)**: léelo antes de tocar estas áreas.

| Área | Qué se permitió | Límite que no se puede cruzar |
|---|---|---|
| **PayPal** (`server/paypal/`) | Servicio propio fuera de `public/`. | Firebase solo como identidad; el Secret vive en `/etc/budsin-paypal.env`. Pro = Firestore **o** PayPal. |
| **Budsin Music** (`server/music/`) | Backend propio; cuentas de Google reutilizando el Firebase Auth existente; sincronizar gustos, listas y actividad en `music_profiles/{uid}`; **Jam** (`music_jams/{código}`); proxy de **MyInstants** para el soundboard; **ayudante de IA en juegos** y traducción de letras con IA (2-dic-2026). | Código AGPL-3.0 con enlace a la fuente. Solo los datos listados. El ayudante de IA envía únicamente título del juego, pregunta e idioma y comparte clave y tope diario con DJ Juanjo. |
| **Panel admin de Music** (`server/music/`, `public/musica/admin.html`) | Anulación explícita (3-dic-2026): ver en vivo qué escucha cada sesión, con **cuenta si inició sesión**. | Solo admins; solo en memoria 24 h; nunca IP ni datos del dispositivo; no se amplía a otras áreas. |
| **Budsin Data** (`server/data/`) | Mudar los **datos** de Firestore al VPS (SQLite) por fases, conservando Firebase Auth como identidad (3-dic-2026). Fase 1: popularidad. Además, una ruta de proxy del servidor de Geometry Dash (`/api/data/gd`). | Sin IP ni datos personales; cada fase nueva se autoriza al empezarla; copias diarias; lo no migrado sigue en Firebase. |
| **Budsin Chat** (`server/chat/`) | Servidor propio (WebSocket + SQLite); login con el Google ya existente, **solo cuentas de colegio/universidad** verificadas; imágenes, stickers y fotos de perfil activables (20-nov-2026). | El chat **no escribe en Firestore**. Moderación obligatoria. Imágenes solo con detector NSFW que falla cerrado, caché pública para la herramienta CSAM de Cloudflare y revisión de reportes. |

## 5. Listas de verificación

**Añadir un juego**
1. Ponlo en `public/<nombre>.html` o `public/<nombre>/`, autónomo.
2. Aplica los assets obligatorios (§3.1) a **cada** `.html` que añadas.
3. Portada en `public/portadas/<nombre>.webp` (o `.svg`/`.jpg`).
4. Entrada en `app/src/data/games.js` con los 3 idiomas (§3.2).
5. Compila (§2), prueba que carga, anota el cambio (Regla 5) y haz deploy con purga.
6. Si el juego carga archivos de terceros, documenta de dónde y qué pasa si caen (jsDelivr da 403 por paquetes de más de 50 MB; `raw.githubusercontent.com` sirve JS como `text/plain`: usa `Blob`).

**Juego exclusivo / anticipado Pro**: sigue [`docs/PRO.md`](docs/PRO.md) (`pro: true`, `proRelease`, overlay en la página del juego, URLs absolutas a `settings.html#proCard`).

**Guardado en la nube para un juego**: [`docs/SAVE-SYSTEM.md`](docs/SAVE-SYSTEM.md) (`GameSave` / `IDBGameSave`; en Unity se restaura **antes** de crear la instancia).

**Cambio en un backend**: pruebas en verde, sin secretos en el diff, copia de seguridad de lo que reemplazas en el VPS, reinicio avisado y comprobación real con `curl` a la ruta nueva.

## 6. Pro en una línea

**Budsin Pro** cuesta **$2.99 USD / S/ 7 PEN al mes** (Firestore o PayPal). Free tiene anuncios, 20 favoritos y 5 guardados en la nube; Pro quita anuncios, desbloquea Gold, favoritos y guardados ilimitados, offline, perfil, estadísticas y acceso anticipado. Detalle, lógica de verificación y gating en [`docs/PRO.md`](docs/PRO.md). Los correos de admin **no se escriben en la documentación**.

## 7. Mapa de documentación

| Archivo | Para qué |
|---|---|
| `README.md` | Resumen corto en inglés + últimas versiones. |
| `docs/NOTES.es.md` | Notas técnicas detalladas de cada función y el changelog completo (español). |
| `docs/EXCEPCIONES.md` | Texto vinculante de las excepciones de la §4. |
| `docs/PRO.md` | Budsin Pro, límites y Pro-Gating. |
| `docs/SAVE-SYSTEM.md` | API de guardado en la nube. |
| `firestore.rules.proposed` + `firestore.rules.test.mjs` | Reglas de Firestore (se pegan a mano en la consola de Firebase). |

## 8. Backlog

- [x] Badge «Nuevo» (`isNew` en `games.js`).
- [x] Budsin Pro, PayPal, Music, Chat, ayudante de IA en juegos.
- [ ] Guardado de progreso para más juegos (ver `docs/SAVE-SYSTEM.md`).
