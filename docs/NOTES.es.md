> **Nota:** este archivo era el `README.md` completo. El README principal ahora es un resumen corto en inglés; aquí se conservan todas las notas técnicas y el changelog detallado. Las referencias a «README» en otros documentos apuntan a este archivo.

# 🎮 Budsin Games - osi

<p align="center">
  <img src="https://img.shields.io/badge/Status-Active-brightgreen" />
  <img src="https://img.shields.io/badge/Games-87-blue" />
  <img src="https://img.shields.io/badge/Frontend-React-orange" />
  <img src="https://img.shields.io/badge/Version-7.6-purple" />
  <img src="https://img.shields.io/badge/License-MIT-lightgrey" />
</p>

<p align="center">
  Portal de juegos en navegador con experiencia tipo consola 🎮  
</p>

---

## 🚀 Demo

🔗 https://games.budsin.dev

---

## 🧠 Sobre el proyecto

**Budsin Games** es una plataforma web de juegos accesibles directamente desde el navegador.
Inspirada en interfaces de consola (como Nintendo Switch), prioriza velocidad, diseño visual y facilidad de uso.

---

## ✨ Features

* 🎮 **80+ juegos jugables al instante**
* ⚡ **Sin descargas ni instalación**
* ⭐ **Budsin Pro**: suscripción manual con Firebase Auth (Google Sign-In). Sin anuncios, badge Pro y panel admin en `/admin.html`.
* 🧩 **UI tipo consola (portadas interactivas)**
* ⭐ **Sistema de favoritos (localStorage)**
* 📊 **Ranking de popularidad con Firebase**
* 🧠 **Filtros por categorías**
* 🔍 **Búsqueda en tiempo real**
* 🌐 **Soporte multilenguaje (ES / EN / PT)**
* ⚙️ **Ajustes para URL de Classroom Hotkey (guardado local)**

---

## 🗂️ Categorías

* ⚔️ Acción
* 💤 Idle / Clicker
* 🌐 Multiplayer
* 🧱 Clásicos

---

## 🎯 Catálogo completo (40 juegos)

> **4-dic-2026:** los 7 juegos de emulador (`clsupermariobros`, `clsupermario64`, `clsupermarioworld`, `clsupersmashbros`, `clgalaga`, `clcentipedearcade`, `Cooking Mama 3`) no cargaban: jsDelivr bloqueó al usuario `genizy` («User genizy is blocked», 403) y de ahí salía el EmulatorJS (`genizy/emu@master`). Ahora cargan el emulador desde el CDN oficial `https://cdn.emulatorjs.org/stable/data/` (EmulatorJS 4.2.3, CORS abierto, mismos núcleos: fceumm, snes9x, parallel_n64/mupen64plus_next, fbneo, melonds/desmume). Las ROMs y `cloak.js` siguen en jsDelivr de otros usuarios (siguen en 200). Si ese CDN cayera, el respaldo sería alojar EmulatorJS (GPL) en `public/`.

> **4-dic-2026:** `Brawl Simulator 3D` y `clescaperoad3` cargaban todo su contenido desde repos de `genizy` en jsDelivr (bloqueado, 403). Ahora su `<base>` apunta a forks de otros usuarios con el **commit fijado** (no `@main`), después de comprobar que los archivos son idénticos al original comparando los hashes de git: Brawl → `taskmaster773/google-class@60509e8` (carpeta `brawl-3d/`, 12/12 archivos idénticos), Escape Road 3 → `sigmaangelo/escape-road-34@70fcdbb` (29/29 idénticos; el fork solo añade un `index.html` que no se usa). Ojo: jsDelivr aplica su límite de 50 MB por paquete de forma intermitente, así que **la primera petición en frío de una pieza grande puede dar 403 una vez** y luego 200; tras desplegar se «calientan» todas las piezas. Si un fork desaparece, buscar otro con la misma comprobación de hashes.

> **4-dic-2026:** nuevo **R.E.P.O** (`r-e-p-o.html`, categoría Port, etiqueta Prueba): port web no oficial de terceros de un juego de **terror** cooperativo (build de Unity WebGL de `genizy/web-port`, carpeta `repo/`, sin licencia declarada). Los archivos (~368 MB: 16 partes de datos de 20,3 MB + 3 de wasm de 14,6 MB) **no están en el repo**: salen de `raw.githubusercontent.com/generalbeep/web-port/a8bea5fd…/repo/` (commit fijado; 30/30 archivos idénticos al original comparando hashes de git; otros forks idénticos: huhagd, ck5fw4cv6m-coder, eaglermeow). Se eligió raw y no jsDelivr porque jsDelivr devolvía 403 al azar (límite de 50 MB; 19–25 de 30 en frío) y raw lo sirve desde un nodo de Lima (30/30, ~9 MB/s, sin 429 en ráfaga de 25). Raw sirve JS/CSS como `text/plain` + `nosniff`: la página carga el loader de Unity con un `Blob`. La página es propia: barra de progreso real por bytes, 3 reintentos por parte y mensaje de error. **Sin verificar en navegador real**; el juego original es multijugador (Photon/Steam), pero en el wasm no hay `PhotonNetwork` ni WebSocket propio, así que no se promete multijugador. Si el fork desaparece, buscar otro idéntico por hash.

> **4-dic-2026:** nuevo **Project Zomboid (demo técnica)** (`project-zomboid.html`, categoría Port, etiqueta Prueba): port web no oficial de terceros (`mtnskye/ProjectZomboidTechDemoPort`, sin licencia; el README advierte de los derechos de The Indie Stone) de un juego de supervivencia con zombis, **con violencia**. Corre un Java dentro de un JVM escrito en JavaScript (Doppio) con renderizado WebGL: el propio autor mide ~20 fps en su máquina, así que puede ir lento en equipos modestos. Los archivos (~100 MB: `pz-web.jar` 27 MB, `rt.jar` 65 MB, más librerías pequeñas y 3 scripts) **no están en el repo**: salen de `raw.githubusercontent.com/mtnskye/ProjectZomboidTechDemoPort/550054fd…/` (commit fijado; todos 200 con CORS abierto). La página es propia: raw sirve JS como `text/plain` + `nosniff`, así que `browserfs.js`, `doppio.js` y `pzcore.js` se cargan con un `Blob` y las rutas `work/doppio/` y `pz-web.jar` se vuelven absolutas hacia raw. Lleva aviso de violencia y de carga pesada. **Sin verificar en navegador real.** Si el repo desaparece, el juego deja de cargar (no hay copia nuestra): quitar la entrada del catálogo.

> **4-dic-2026:** **logo propio de Budsin Games**. El icono de las pestañas (`images.jpeg`/`images.ico`, la URL que exige la §3.1 de `AGENTS.md`) era el de Google Classroom; ahora es el logo del mando. También se reemplazaron `icon-192.png`, `icon-512.png`, `favicon.png` y `favicon.ico` (antes un logo ajeno de «EC2»). La caché del service worker pasó a `budsin-v4` para que las instalaciones refresquen los iconos. El modo oculto no cambia: sus disfraces (Classroom, Drive…) toman el icono de los servidores de Google. En la barra superior del portal, el emoji 🎮 se sustituyó por el logo redondo (`public/budsin-logo.png`, 96×96).

> **4-dic-2026:** nuevo **webcraft** (`webcraft.html`, categoría Port, etiqueta Prueba): el juego se abre **directo** en `webcraft/` (sin iframe ni página envoltorio; el catálogo enlaza a `webcraft/`, `webcraft.html` se eliminó). `public/webcraft/index.html` es una **copia alojada por Budsin** (descargada el 4-dic-2026 de `https://chiikabu.moe/minecraft/`, proyecto de chiikabu, Apache-2.0, ~83 MB: 67 MB son audio) con solo los assets obligatorios de la Regla 3 añadidos; no se actualiza sola (hay que volver a bajarla). Motivo: la carga desde `chiikabu.moe` era lenta y sin caché. Budsin no está afiliado a Mojang/Microsoft. **Teclado (4-dic-2026):** con el iframe, WASD y escribir no llegaban al juego (solo el mouse); se corrigió el robo de foco de `classroom-hotkey.js` en iframes del mismo origen y, al seguir fallando, se quitó el iframe y se abre directo (el juego trae su propia barra de carga). `classroom-hotkey.js` robaba el foco cada 350 ms a cualquier iframe de juego (truco para que la tecla de ocultar funcione con iframes de otro dominio), así que WASD y escribir no llegaban al juego y solo andaba el mouse; ahora el truco se salta los iframes del mismo origen (`isSameOriginFrame`). Los iframes de otro dominio (p. ej. Isaac) conservan el comportamiento anterior. Portada: `portadas/webcraft.webp` (banner del proyecto sobre fondo difuminado). Pantalla de carga propia (barra animada, contador de segundos, consejos y enlace «abrir en pestaña nueva» tras 15 s): no hay progreso real porque `chiikabu.moe` no envía `Content-Length` ni CORS; se oculta con el `load` del iframe.

> **4-dic-2026:** nuevo **The Browsing of Isaac** (`binding-of-isaac.html`, categoría Port): página que **incrusta** `https://tboi.online/` en un `<iframe>` (port web no oficial de *The Binding of Isaac: Repentance+*, proyecto GPL-3.0 de chiikabu). Budsin **no aloja el juego ni sus archivos**: el proyecto exige que cada jugador use su propia copia. Portada: `portadas/binding-of-isaac.webp` (banner del README del proyecto, centrado sobre fondo difuminado).

> **4-dic-2026:** se quitó **Footsin** del catálogo (entrada en `games.js`, `public/footsin.html`, que solo redirigía a `footsin.budsin.dev`, y su portada). El subdominio `footsin.budsin.dev` no está en este repo y no se tocó.

| Juego                          | Categoría   |
| ------------------------------ | ----------- |
| Escape Road                    | Acción      |
| Minecraft 1.12.2               | Acción      |
| Minecraft 1.8                  | Multiplayer |
| Minecraft 1.21.x               | Acción      |
| Cookie Clicker                 | Idle        |
| Cookie Clicker Legacy Edition  | Idle        |
| Bitcoin Clicker                | Idle        |
| Geometry Dash                  | Acción      |
| Monster Tracks                 | Acción      |
| Hollow Knight                  | Acción      |
| Hollow Knight Silksong         | Acción      |
| Eggy Car                       | Acción      |
| Level Devil                    | Acción      |
| Drive Mad                      | Acción      |
| Stickman Hook                  | Acción      |
| SuperHot                       | Acción      |
| Vex 7                          | Acción      |
| Recoil                         | Acción      |
| Among Us                       | Multiplayer |
| Fireboy And Watergirl 1        | Multiplayer |
| Smash Karts                    | Multiplayer |
| Rocket Goal                    | Multiplayer |
| Friday Night Funkin            | Clásicos    |
| Subway Surfers                 | Clásicos    |
| Red Ball                       | Clásicos    |
| Snow Rider                     | Clásicos    |
| Stacktris                      | Clásicos    |
| UNDERTALE                      | Clásicos    |
| We Become What We Behold       | Clásicos    |
| Super Mario 64                 | Clásicos    |
| Super Mario Bros               | Clásicos    |
| Super Mario World              | Clásicos    |
| Pac-Man                        | Clásicos    |
| Galaga                         | Clásicos    |
| Centipede Arcade               | Clásicos    |
| Half-Life                      | Clásicos    |
| Cooking Mama                   | Clásicos    |
| Cooking Mama 2                 | Clásicos    |
| Cooking Mama 3                 | Clásicos    |
| RubDy                          | Clásicos    |
| Soundboard                     | Clásicos    |
| Budsin AI                      | Clásicos    |

---

## 🆕 Ports añadidos desde wasm.rip (33 juegos)

Ports web de [wasm.rip](https://github.com/wasmdotrip/wasm.rip). Cada juego vive en `public/<nombre>/` y carga sus archivos desde el repositorio de su porter, por lo que dependen de que ese origen siga disponible.

PEAK carga directamente desde jsDelivr (`wasmdotrip/Peak-Port`, fijado al commit `f1924c4`) con su propio cargador en `public/peak/index.html`; ya no depende de `truffled.lol`, que algunas redes bloquean.

| Juego | Categoría | Port por |
| ----- | --------- | -------- |
| MiSide | Port | crackers |
| Baldi's Basics Birthday Bash | Port | crackers |
| Boil Noodles at Night | Port | sexyplankton |
| Cheese Rolling | Acción | sexyplankton |
| Brotato Paws n' Claws | Acción | dude |
| OneShot: World Machine Edition | Port | shayder |
| Helltaker | Port | shxyder |
| Stardew Valley | Port | cirsius |
| Dice A Million | Port | NotRexed |
| The Man From The Window 2 | Port | dude |
| Fez | Port | gurtmuncher |
| Beatblock | Port | sunsuke |
| Azahar | Herramientas | sexyplankton |
| Happy Room | Port | gurtmuncher |
| Inscryption | Port | reeyuki |
| Lobotomy Corporation | Port | reeyuki |
| Ages of Conflict | Port | sexyplankton |
| While True: Learn() | Port | dasher |
| Granny 3 | Port | crax |
| GTA 3 | Port | shxyder |
| ClusterTruck | Acción | NotRexed |
| How To Fish | Port | NotRexed |
| Global Strike (CS 1.6) | Acción | crackers |
| Crashout Crew | Acción | x8r |
| RimWorld | Port | sexyplankton |
| The Message From Deep Space | Port | dasher |
| Dude, Stop | Acción | dasher |
| Hill Climb Racing | Acción | NotRexed |
| Toasterball | Acción | dasher |
| Superflight | Acción | zay |
| Keep Talking And Nobody Explodes | Port | zay |
| PEAK | Port | dasher |
| Horsey Game | Port | crackers |
| Meccha Chameleon | Port | crax |
| The Stanley Parable: Ultra Deluxe | Port | apollo |

---

## 🚗 GTA V (proxificado)

GTA V está disponible en `https://games.budsin.dev/gta-5/` mediante un proxy de Caddy hacia `gta5-87g.pages.dev`. Sus archivos grandes permanecen en el hosting remoto; Budsin Games solo sirve localmente la portada (`public/portadas/gta-5.png`).

**Requisitos del navegador:** WebGPU, memoria WebAssembly de 64 bits y compresión de texturas BC. El motor exige además aislamiento entre orígenes, así que la ruta `/gta-5/` (y sus recursos) debe responder con `Cross-Origin-Opener-Policy: same-origin` y `Cross-Origin-Embedder-Policy: require-corp`; sin ellas la página muestra «not cross-origin isolated» y el juego no arranca. Las envía el servidor (Caddy o Cloudflare), no este repositorio.

**Chromebook:** `public/gta-5/index.html` detecta ChromeOS y, si la URL no trae `low`, `scale`, `res` ni `fps`, arranca con `?low=1&scale=0.75` (perfil de poca memoria: sin sombras, texturas a un cuarto y 2 hilos; dibuja al 75 %). Para anularlo, abre `/gta-5/?low=0&scale=1`. Otras opciones del juego: `?scale=0.5` (más rápido), `?res=1280x720` (tamaño fijo) y `?shadows=1` (sombras al mínimo).

---

## 🕶️ Budsin Proxy (InvisiProxy LTS)

`proxy.budsin.dev` es [InvisiProxy LTS](https://github.com/InvisiProxy/InvisiProxyLTS) (AGPL-3.0, sin modificar, fijado en el commit `c075470`): Scramjet 2 + su propio servidor Wisp (`wispurr`), todo en un único proceso Node ≥ 26. Sustituye al antiguo proxy de Scramjet 1 + Wisp de Render. `/proxy.html` redirige a `https://proxy.budsin.dev/working`.

| Pieza (en el VPS) | Detalle |
|---|---|
| `/opt/node/` | Node 26 (tarball oficial) + pnpm; no toca el Node del sistema. Requiere `libatomic1`. |
| `/opt/invisiproxy/app/` | Clon del repo (usuario `invisiproxy`), `config.json` con `title` y `port: 8081`. Build: `pnpm install --frozen-lockfile && pnpm exec vite build --configLoader native`. |
| `invisiproxy.service` | systemd: usuario sin privilegios, `ProtectSystem=strict`, `MemoryMax=1200M`, `TasksMax=512`. No hay Tor ni regiones. |
| `/etc/invisiproxy.nft` | Tabla nftables cargada por el servicio: el puerto 8081 solo admite loopback (el servidor escucha en `0.0.0.0` y no es configurable) y el usuario `invisiproxy` no puede abrir conexiones nuevas a servicios locales (solo a sus 4 Wisp internos, 4432-4435) ni a la red local/rangos privados. Así ni el Wisp alcanza el servicio de Hosting, PayPal, Caddy o la LAN. |
| Caddy `http://proxy.budsin.dev:8080` | `reverse_proxy 127.0.0.1:8081` (con `X-Forwarded-For`/`X-Real-IP` = `CF-Connecting-IP`) y `/webblox/*` estático. InvisiProxy recomienda NGINX; por eso las reglas de red de arriba. |

**Actualizar**: `git pull` + build como `invisiproxy`, `systemctl restart invisiproxy` y `bash app/scripts/invisiproxy-info.sh` (cada build cambia las rutas aleatorias). Sin el cron de rebuild de pm2, las rutas solo cambian al reconstruir a mano.

**Riesgo asumido**: el tráfico saliente del proxy sale por la IP de la casa. Se bloquean IPs privadas, IP directa, SMTP (25/465/587) y todo salvo los puertos 80/443 (config por defecto de InvisiProxy).

---

## 🧱 WebBlox (Roblox en el navegador)

`public/webblox/` ejecuta el **cliente web oficial de Roblox** (`WebClientApp`, una build de Emscripten/wasm con pthreads). No es un port nuestro: se descarga de la CDN de Roblox y se sirve desde este origen. No está afiliado ni respaldado por Roblox Corporation.

**Desde el 20-nov-2026 el host es el de [x8rr/webblox-built](https://github.com/x8rr/webblox-built)** (sustituyó al nuestro, que escribimos aparte). Su repo no trae archivo de licencia pero se presenta como «úsalo en tu sitio» (README: *Drop it into your site*); aquí va con crédito y adaptado. **Conviene pedirle a x8rr que añada una licencia explícita.** Se mantiene el crédito en la cabecera de `host.js`, en el pie del lanzador («Basado en webblox-built de x8rr») y aquí.

| Archivo | Función |
|---|---|
| `index.html` + `host.css` | Página host (de x8rr) con los assets obligatorios de Budsin. **`classroom-hotkey.js` va con `async`**: `host.js` es un módulo y no corre hasta terminar de leer la página; en una red que deja colgados GTM/AdSense/classroom-hotkey (Fortinet) la pantalla se quedaba en «…» para siempre. **Todos los `id` los busca `WasmPlayer.js`: no se tocan.** Sirve de lanzador (buscar o pegar un enlace) y, con `?placeId=`, de reproductor. Debe abrirse en su propia pestaña, nunca en un iframe. |
| `host.js` | Relé (service worker → epoxy → Wisp), jar de cookies en `localStorage`, sesión, lanzador y arranque del motor. Adaptado: Wisp desde `proxy.json`, textos ES/EN/PT, cookie pegada marcada como **insegura**. |
| `sw.js` | Service worker (scope `/webblox/`, de x8rr): entrega a la página toda petición cross-origin del motor (`*.roblox.com`, `*.rbxcdn.com`) y sirve las flags fijadas. |
| `epoxy.js` | Cliente epoxy (nuestro, UMD): el TLS termina en el navegador, así el Wisp no ve la sesión. |
| `player.html` | Solo redirige a `./` (conserva `?placeId=`): enlaces antiguos. |
| `engine/` | El motor (~255 MB, **no está en git**) + `PinnedFlags.json` + `version.json`. Se baja con `python3 app/scripts/webblox-fetch.py`. |

**Despliegue**
1. WebBlox se sirve desde **`proxy.budsin.dev/webblox/`** (mismo origen que Budsin Proxy, para poder leer su jar de cookies); `games.budsin.dev/webblox/*` redirige allí. Caddy sirve `public/webblox/` en ese host con `Cross-Origin-Opener-Policy: same-origin` y `Cross-Origin-Embedder-Policy: credentialless` (el motor usa pthreads sobre `WebAssembly.Memory` compartida; `credentialless` y no `require-corp` —que usa x8rr— para que sigan cargando AdSense y GTM, regla 5 de `AGENTS.md`; Safari no lo soporta y verá un aviso). Opcional: `precompressed gzip` en ese `file_server` para que se use `WebClient.wasm.gz`.
2. **Motor — hay que volver a bajarlo** (el formato de carpetas cambió: antes `engine/<versión>/`, ahora plano). En el VPS, como `github-runner`: `python3 app/scripts/webblox-fetch.py --root /var/www/budsin-games-web/public/webblox version-1ef59424f70d4932` (la **0.748**, la actual el 20-nov-2026). Si da problemas al jugar, vuelve a la **0.747** (`version-f807b21caba84809`, `KNOWN_GOOD` en el script): bajar otra versión reemplaza la carpeta entera (~2 min). Borra también las carpetas `engine/version-*/` del formato anterior.
   - **Por qué la 0.748 «no se podía bajar»**: Roblox cambió **la lista de archivos del motor**. Hasta la 0.747 es `WebClient.metadata.json`; desde la 0.748 es **`WebClient.fsindex.txt`** (texto `rbxfsindex 1`, una ruta por línea con el **prefijo comprimido**: `<bytes que comparte con la ruta anterior>\t<resto>\t<tamaño>`), y el `metadata.json` de esa versión devuelve 403. `WasmPlayer.js` ya no lo menciona. El script prueba el formato nuevo y cae al viejo; si una versión no tiene ninguna lista, lo dice **antes de borrar nada** y deja el motor que funciona.
   - **Comprobado** (20-nov-2026): la 0.748 se baja completa (2913 archivos, los tamaños coinciden uno por uno), y con el host de Budsin (mismo contrato `engineBase`/`channel`/`server` que la 0.747) los dos motores cargan, toman las flags fijadas y piden su lista. **No se pudo comprobar un juego real** con ninguna de las dos (sin acceso a Roblox desde el entorno de pruebas).
3. `bash app/scripts/invisiproxy-info.sh` escribe `public/webblox/proxy.json` con la ruta del Wisp de InvisiProxy (se aleatoriza en cada build). No está en git. Sin él, `host.js` usa `/wisp/` en el mismo host (o `?wisp=wss://…`, que recuerda).
4. El reproductor necesita WebTransport (el tráfico de juego va directo a `*.qdmux.roblox.com`, no por Wisp) y `?placeId=` en la URL (`&gameInstanceId=` para un servidor concreto).

**Inicio de sesión** (hace falta una sesión de Roblox: sin ella `gamejoin` responde 524):
- **Recomendado: por Budsin Proxy.** El usuario abre `proxy.budsin.dev`, escribe `roblox.com/login` e inicia sesión. **La contraseña funcionó** en una prueba real del 20-nov-2026 (el README de x8rr dice que el inicio con contraseña no pasa por el proxy: puede variar según la red; si no entra, usar **«código único por correo»**). **Si sale un CAPTCHA, usar el modo audio**; con 2FA, «More options» → «Email». `host.js` lee `.ROBLOSECURITY` del jar de Scramjet 2 (`__scramjet_controller` → `state` → `cookies`).
- **⚠️ Pegar la cookie `.ROBLOSECURITY` (INSEGURO).** Existe porque el CAPTCHA del proxy bloquea a algunos usuarios, pero va escondido en un bloque rojo, con el aviso completo y **una casilla obligatoria** («Entiendo el riesgo»). Esa cookie es la llave de la cuenta: quien la tenga entra sin contraseña. Queda en el `localStorage` del navegador y solo se envía a Roblox por TLS que termina en el navegador; Budsin no la recibe. Roblox puede avisar o sancionar por usar un cliente modificado. Con menores en el sitio, es la opción que menos conviene fomentar; para quitarla basta borrar el bloque `<details class="insecure">` de `askForSession` en `host.js`.

**Dónde busca la sesión**: `proxySession()` en `host.js` lee el jar de cookies de Scramjet (1.x: `$scramjet`/`cookies`; 2.x: `__scramjet_controller`/`state`) y, como **InvisiProxy ofusca el nombre de esa base en cada compilación** (p. ej. `v2faww7t`), recorre además las bases que ya existen buscando la estructura (almacén `state`, clave `cookies`). Es **solo lectura y solo sobre bases existentes** (crear una vacía rompe al proxy: «'config' is not a known object store name»). El host original de x8rr solo miraba `__scramjet_controller` y por eso no encontraba la sesión aquí.

**No recargar con Ctrl+Shift+R**: esa recarga forzada carga la página **sin service worker** y WebBlox lo necesita («el service worker no tomó el control de la página»). `host.js` ya lo detecta y recarga una vez por su cuenta (`controlled()`); si aun así falla, F5 o cerrar y abrir la pestaña.

**Qué se perdió respecto a nuestro WebBlox anterior** (no existe en el de x8rr): «unirse a un amigo» por presencia, el indicador de «sesión detectada» y el lanzador con diseño propio. El de x8rr trae a cambio: un plugin de Scramjet 2 para interceptar el botón «Jugar» de roblox.com (**no está integrado aquí todavía**), `?gameInstanceId=` y pruebas.

**Probado el 20-nov-2026 en producción** (`proxy.budsin.dev/webblox/`, Chromium, motor 0.748): la página queda aislada (`crossOriginIsolated`), el lanzador sale en español con los avisos, **la búsqueda de juegos funciona de verdad por el Wisp de InvisiProxy** (30 resultados), sin sesión sale el formulario de inicio, la cookie pegada exige la casilla de riesgo, **Roblox rechaza una cookie falsa** («Roblox rechazó esa sesión») y esa cookie **no se queda guardada**. Los dos motores (0.747 y 0.748) cargan y piden su lista de archivos con este host. **Sin verificar**: iniciar sesión con una cuenta real y **entrar a un juego** (hace falta una cuenta y WebTransport hacia `*.qdmux.roblox.com`; en redes con filtro como Fortinet es probable que ese tramo falle, porque no pasa por el Wisp).

---

## 💳 Pagos con PayPal (suscripción Pro)

El botón «Suscríbete con PayPal» de **Ajustes** cobra $2.99 USD al mes. La suscripción queda atada al `uid` de Google del usuario y el Pro se activa sin intervención del admin. El alta manual desde `/admin.html` sigue funcionando: un usuario es Pro si Firestore **o** PayPal lo dicen.

Como la web es estática, hay un pequeño servicio en el VPS (`server/paypal/`, Python sin dependencias + SQLite) que:

* valida la sesión del usuario con Firebase Auth (solo como identidad; no escribe en Firebase);
* consulta a PayPal con el Secret y comprueba plan, estado y propietario de cada suscripción;
* expone `/api/paypal/status`, `/subscribe`, `/cancel`, `/webhook` y `/health` a través de Caddy.

**Instalar o actualizar en el VPS** (desde `server/paypal/`; el Secret se guarda aparte con `sudo budsin-paypal-set-secret`):

```bash
cd server/paypal && ssh root@VPS 'mkdir -p /root/budsin-paypal-install' && scp budsin_paypal.py env.example budsin-paypal.service install.sh caddy-snippet.txt root@VPS:/root/budsin-paypal-install/ && ssh root@VPS 'bash /root/budsin-paypal-install/install.sh'
```

Pruebas del servicio: `python3 -I -m unittest discover -s server/paypal/tests`. Funciona en **producción (Live)**. Para volver a probar en Sandbox hay que cambiar `PAYPAL_API_BASE`, `PAYPAL_CLIENT_ID`, `PAYPAL_PLAN_ID` y `PAYPAL_WEBHOOK_ID` en `/etc/budsin-paypal.env` (y el Secret) y `PAYPAL_CLIENT_ID`/`PAYPAL_PLAN_ID` en `app/src/lib/paypal.js`.

---

## 📸 Preview

<p align="center">
  <img src="Snapshot18-1.jpg" alt="Budsin Games Preview" width="800" />
</p>

---

## 🛠️ Tech Stack

* React 18 + React Router 6 (SPA)
* Vite 5 (build directo a `public/`)
* CSS3 glassmorphism
* Firebase (conteo de popularidad, Auth para Budsin Pro)
* Github Pages / Firebase Hosting

---

## 📁 Estructura del Proyecto

```bash
/
├── README.md
├── AGENTS.md
├── .firebaserc
├── firebase.json
├── app/                      ← Código fuente React (Vite)
│   └── src/
│       ├── components/
│       ├── context/
│       ├── data/
│       ├── lib/
│       ├── pages/
│       └── styles/
└── public/                   ← Build de producción (raíz de deploy)
    ├── index.html
    ├── 404.html              ← Fallback SPA para GitHub Pages
    ├── settings.html         ← Stub de redirect → /#/settings
    ├── [juego].html          ← Páginas de cada juego (estructura plana)
    ├── react-assets/         ← JS/CSS generados por Vite
    └── [portadas].jpg/jpeg/webp/avif/png/svg
```

> ⚠️ **Regla de estructura**: Todo juego vive en `public/[nombre-del-juego]` (archivo `.html` o subcarpeta).
> No se usa la carpeta `/games`.

---

## ⭐ Favoritos

Los usuarios pueden marcar juegos como favoritos ⭐
Estos se almacenan localmente usando:

```js
localStorage.setItem("budsin_favorites", JSON.stringify([...]))
```

---

## 📊 Ranking de Popularidad

Sistema de "Más jugados" integrado con Firebase Firestore.

* Conteo atómico de clics por juego
* Ranking dinámico en tiempo real
* Sin Login ni Auth — solo contadores anónimos
* Colección Firebase: `game_popularity`

---

## 🔧 Instalación local

```bash
git clone https://github.com/tu-usuario/budsin-games.git
cd budsin-games/public
```

Abrir en navegador:

```bash
index.html
```

---

## 🧪 Desarrollo

Proyecto **100% frontend**, sin backend requerido para uso básico.
Firebase se usa únicamente para el conteo de popularidad.

---

## 🎵 Cuentas en Budsin Music

Budsin Music usa **la misma cuenta de Google que Budsin Games** (mismo proyecto de Firebase, `juanjo-games`). Como `/musica/` y el portal comparten origen (`games.budsin.dev`), la sesión iniciada en uno vale en el otro. Budsin Hosting vive en otro origen (`budsin.dev`): comparte el *uid* (mismo proyecto), pero cada sitio pide iniciar sesión.

**Qué se sincroniza** (siempre local-first: sin sesión todo funciona en `localStorage`): ♥, álbumes guardados, playlists, gustos y preferencias.
Los **gustos** son un resumen agregado por artista y género con decaimiento (vida media de 21 días). Por orden explícita del usuario (17-nov-2026) con la sesión iniciada también se sincronizan, dentro de `kv/taste`, la **actividad reciente** (últimas 40 entradas), las **canciones ya escuchadas** (últimas 150) y los **saltos** (hasta 300 canciones), para que el algoritmo y «Tus gustos» sigan al usuario entre dispositivos. «Borrar lo que aprendió de mí» y «Borrar mis datos de la nube» los eliminan. Lo que llega de la nube se valida (tipos y tamaños) antes de aplicarse.

| Ruta en Firestore | Contenido |
|---|---|
| `music_profiles/{uid}/kv/likes` | `items` (hasta 1000 canciones), `updatedAt` |
| `music_profiles/{uid}/kv/albums` | `items` (álbumes guardados, hasta 500), `updatedAt` |
| `music_profiles/{uid}/kv/taste` | `artists`, `genres`, `updatedAt` |
| `music_profiles/{uid}/kv/prefs` | autoplay, visualizador, ajustes de letras, `updatedAt` |
| `music_profiles/{uid}/playlists/{id}` | `name`, `tracks` (hasta 1000), `updatedAt` |

Gana la escritura más reciente (`updatedAt`). Al iniciar sesión por primera vez en un navegador con datos locales se **unen** con los de la nube; si en el navegador había datos de **otra** cuenta, se reemplazan (nunca se mezclan). Al cerrar sesión (aquí o en Games) se borran del navegador los datos de la cuenta. «Borrar mis datos de la nube» elimina todo `music_profiles/{uid}`.

### ⚠️ Reglas de Firestore (se publican en la consola de Firebase, no desde este repositorio)

**Las reglas que había eran `allow read, write: if true;` para toda la base de datos.** Con eso cualquiera que tenga la clave pública del proyecto (está en el JS del sitio) puede leer y escribir todo: darse de alta con `pro: true`, ponerse Pro, leer los correos de todos los usuarios, sobrescribir los guardados de otros o inflar el ranking. Con esas reglas abiertas, el apartado de Music también «funciona», pero sin ninguna protección.

`firestore.rules.proposed` las sustituye por unas que cubren cada colección que usa el sitio (inventario hecho leyendo `app/src`, `public/site.js`, `public/save-system.js` y `public/musica/index.html`) y **deniegan todo lo demás**:

| Colección | Quién puede |
|---|---|
| `users/{uid}` | leer: el dueño o un admin. Crear: solo el dueño y siempre con `pro:false`. Actualizar: un admin; el dueño solo para **quitarse un Pro vencido** o **activar la prueba de 7 días una única vez** |
| `game_popularity/{id}` | leer: todos. Escribir: cualquiera, solo sumas de 1 a 5 y sin tocar nada más |
| `game_leaderboards/{juego}` y `/scores` | leer: todos. Escribir: solo usuarios con `pro: true` en su documento |
| `game_requests/{id}` | crear: cualquiera (siempre `pending`, y a su propio nombre o `anonymous`). Leer, aprobar o borrar: admin |
| `gamesaves/{uid}_{juego}` y `/chunks` | solo su dueño (el id empieza por su uid) |
| `music_profiles/{uid}/**` | solo su dueño |

Admins (mismos correos que el panel): `juvaldiviam@gmail.com`, `juanjoseguravegamail@gmail.com`, con correo verificado. El mismo par de correos está en `ADMIN_EMAILS` de Budsin Hosting.

**Quién más usa este proyecto de Firebase**: todo Budsin comparte `juanjo-games`. **Budsin Hosting** (repositorio `Juanjo3222/budsin.dev`) usa solo **Firebase Auth** (inicio de sesión con Google; su servicio verifica el token con Identity Toolkit) y guarda sus datos en `/var/lib/budsin-hosting`: no toca Firestore, así que estas reglas no le afectan. Si alguna aplicación nueva usa Firestore en este proyecto, hay que añadir su bloque de reglas **antes** de publicar (lo no listado queda denegado).

**Pruebas**: `firestore.rules.test.mjs` (60 comprobaciones: lo que el sitio hace y los ataques que hoy se permiten) contra el emulador oficial. Con las reglas propuestas pasan 60/60; con las abiertas de hoy fallan 37 (los ataques). Cómo correrlas está en la cabecera del archivo.

**Antes de publicar**
1. Publica en Firestore › Reglas. La consola guarda un historial para revertir al instante.
2. Prueba, con una cuenta Free y con la de admin: iniciar sesión, ver el estado Pro en Ajustes, activar la prueba, el panel `/admin`, un guardado en la nube, el ranking y Budsin Music (♥, playlist).

**Lo que las reglas no pueden arreglar** (son límites del diseño actual, donde el navegador decide): el tope de 5 guardados para Free es solo del cliente; la prueba gratuita se puede repetir con otra cuenta de Google; cualquiera puede sumar clics a la popularidad (acotado a 5 por escritura). Las reglas de **Firebase Storage** (guardados grandes de Unity) son aparte y conviene revisarlas igual.

---

## 📝 Changelog

### v7.6
* **Geometry Dash completo**: ahora se juega el Geometry Dash real (versión 2.2091, port web de Ale7208) con niveles oficiales, editor de niveles, niveles online de la comunidad y progreso guardado. Se abre a pantalla completa dentro del sitio (solo el juego; el texto informativo está en el botón ℹ️ Info). Pide un Chrome o Edge reciente (JSPI).
* **Juegos nuevos**: **Gamer's Mod** (sandbox estilo Garry's Mod con mapas y modos; no es el GMod oficial) y **GTA Vice City** (tarjeta que abre el port de ArmDev en otra pestaña, con modo demo).
* **Arreglos**: **Cuphead** vuelve a funcionar y tiene barra de carga (la primera vez baja ~1.3 GB); **Rocket Goal** ahora usa nitro.car (partidas en vivo); **Budsin AI** estrena logo y lleva a `aif.budsin.dev`.
* **Modo oculto renovado** (`public/classroom-hotkey.js`, reescrito): varios disfraces con su título e ícono (Documentos, Classroom, Drive, Presentaciones, Desmos, Khan Academy, GeoGebra o tu propia URL), tecla de pánico que te saca a otra URL, ocultar al cambiar de pestaña, auto-ocultar tras inactividad y gestos (`Ctrl+Shift+<` / `Ctrl+Shift+>` y doble clic en la esquina superior derecha). Todo se configura en Ajustes → «Modo oculto».
* Pequeñas mejoras en **Budsin Music** y **Budsin Chat**.
* **Notas técnicas** (qué se hizo y qué no se pudo probar):
  * **Modo oculto v2** (`public/classroom-hotkey.js`, 539 líneas): se conservan las llaves de `localStorage` (`budsin_hotkey`, `budsin_url_list`, `budsin_classroom_url`, `budsin_quick_toggle_visible`, `budsin_auto_disguise_ms`), los ids (`#juanjo-classroom-overlay`, `#juanjo-classroom-quick-toggle`, `body.juanjo-classroom-open`) y la API `window.BudsinClassroomHotkey` porque dependen `site.js`, `musica/index.html` y la app de React; las opciones nuevas van en `budsin_cover` (JSON). **Bug corregido**: Ajustes guardaba el auto-disfraz en *segundos* dentro de `budsin_auto_disguise_ms` y el script lo leía como milisegundos (poner 30 ocultaba a los 30 ms); ahora se guarda en `budsin_auto_disguise_s` y la clave antigua <1000 se lee como segundos. Classroom y Drive devuelven `X-Frame-Options: DENY`, así que esos disfraces usan su título/ícono pero muestran un documento incrustable (Docs `/preview`, Desmos, Khan, GeoGebra). Un iframe de otro origen no pasa las teclas a la página: se mantiene el truco del foco de la v1 y la tecla de pánico funciona igual. Probado en Chromium (27 comprobaciones del script y 15 de Ajustes); **`pacman.html` tiene un error de sintaxis propio que impide cargar cualquier versión del script** (anterior a este cambio) y **no se probó con un teclado físico real ni en una Chromebook**.
  * **Budsin AI con logo nuevo y a `aif.budsin.dev`**: nueva portada `public/portadas/budsin-ai.svg` (orbe luminoso con anillo orbital y destellos, SVG vectorial) y `public/budsinai.html` redirige ahora a `https://aif.budsin.dev/` (antes `ai.budsin.dev`), con los assets obligatorios.
  * **Rocket Goal ahora juega con [nitro.car](https://nitro.car/)** (fútbol con coches, multijugador en vivo 1v1 a 4v4 y bots) dentro del iframe de `public/rocket-goal.html`. La versión anterior (Apps Script de Google) queda en los botones «Alt». Probado el 26-nov-2026 en Chromium: carga en el iframe y muestra jugadores en línea; **no se probó una partida completa**. Es un sitio externo con sus propios anuncios y analítica de Google.
  * **Tarjeta «GTA Vice City» (enlace externo)**: `public/gta-vice-city.html` abre en otra pestaña el port web de DOS.Zone alojado por ArmDev (`gtavc.armdev.cn`, respaldo `gta-vc.armdev.cn`). **No se incrusta ni se copia**: esa página manda `x-frame-options: SAMEORIGIN` y sus archivos los reenvía su servidor a la CDN de DOS.Zone. Trae modo demo; la versión completa pide subir la copia original del juego. Portada propia en `public/portadas/gta-vice-city.svg`. No se probó una partida: es un sitio de terceros y Cloudflare bloquea mis pruebas automáticas.
  * **Easter egg «GTA VI»**: escribir exactamente `GTA VI` / `GTA 6` / `gta6` / `Grand Theft Auto VI` en el buscador (portal y vista consola) muestra una tarjeta oculta que NO está en `GAMES`: vive en `app/src/data/easter.js` (`EASTER_EGGS` + `eggsFor(query)`, coincidencia exacta tras normalizar; con «gta» a secas no sale). Abre `public/gta-vi.html`, que incrusta en un iframe a pantalla completa `https://grandtheftgta.com/` (broma de terceros: pantalla de carga falsa con videos; sin X-Frame-Options, no es redirección). `noindex`; portada propia `public/portadas/gta-vi.svg`. Usa arte de Rockstar en el sitio externo, no lo alojamos; si lo cambian o bloquean el iframe, quitar la entrada de `easter.js`.
  * **Botón 🤖 «Pregúntale a la IA sobre este juego»** (para todos, sin Pro): `ensureAiButton()` en `public/classroom-hotkey.js` lo inyecta en las páginas de juego (a la izquierda del 💬; no en portal, `/chat/`, `/musica/`, ajustes/admin ni iframes; se apaga con `localStorage.bai_gamebtn = "0"`) y **solo aparece si `/api/music/dj/status` dice `ai:true`**. Abre un panel pequeño; manda solo `{game, question, lang}` a `POST /api/music/ai/game` (`server/music/app/lib/gameAsk.ts`; 6/min por visitante, cuerpo ≤ 2 KB, pregunta ≤ 200 caracteres). Usa el **mismo gateway, clave, tope diario (cuesta 2 unidades), pausa de emergencia y límite de llamadas simultáneas que DJ Juanjo**; caché de 6 h por juego+pregunta; las respuestas se limpian (sin URLs ni `<>`) y el prompt manda responder solo sobre ese juego, en ≤ 70 palabras, admitir dudas y no inventar trucos. El título del juego sale de `document.title`. Riesgo: la IA puede equivocarse (el panel lo avisa). Teclear en el panel no llega al juego (se frena `keydown/keyup/keypress`). **Traducción de letras con IA** (`lib/translate.ts`): si la IA del DJ está activa y no en pausa, traduce primero con el modelo (JSON `{src, lines}` con exactamente una cadena por línea; 4 unidades de presupuesto); ante cualquier fallo (tope, pausa, caída, respuesta con otro número de líneas) cae al traductor gtx de antes. `aif.budsin.dev` no se integra en Music/Chat (decisión del usuario).
  * **Budsin Data (fase 1: popularidad fuera de Firestore)**: `server/data/` (Bun + SQLite, `127.0.0.1:3106`, Caddy `/api/data/*`, `install.sh`, copia diaria con temporizador). Motivo: el `onSnapshot` de `game_popularity` leía los ~97 documentos en cada visita y reconectaba a los 30 min, y llevó a 345 mil lecturas en un día (límite gratis: 50 mil). `app/src/lib/firebase.js`: `incrementRemotePopularity` hace `POST /api/data/popularity/hit` con `keepalive` (la página cambia justo después), `subscribePopularity`/`fetchPopularity` piden `GET /api/data/popularity`, con caché de 5 min en `localStorage` (`budsin_pop_cache`) y refresco cada 10 min solo con la pestaña visible. **Los contadores históricos se importan una vez** con `bun server/data/app/import-popularity.ts <json>` (suma a lo que haya; el JSON sale de la API REST pública de Firestore cuando la cuota se reinicia, medianoche del Pacífico). Pruebas: `cd server/data/app && bun test`. Las fases siguientes (Pro, guardados, Music/Jam) siguen en Firebase por ahora; ver `docs/EXCEPCIONES.md`.
  * **Cuphead arreglado, con barra de carga**: el anterior estaba roto (`Build/UnityLoader.js` daba 404 en producción). Ahora `public/Cuphead.html` usa el port de [wasm.rip](https://wasm.rip/files/cuphead/index.html) (archivos de `woahhcrackers/CupheadWeb` en GitHub) con **cargador propio**: GitHub sirve `loader.js`/`framework.js` como `text/plain` + `nosniff` y Chrome no los ejecuta, así que se bajan con `fetch` y se cargan como blob (por eso la página original de wasm.rip se quedaba en «Loading»). Barra con %, MB y velocidad; descarga en 4 hilos, reintenta, y guarda las partes en Cache Storage (la segunda vez carga casi al instante). **Pesa ~1.3 GB** (26 partes de 50 MB): pide PC con buena memoria y no funciona en celular. Probado en Chromium el 26-nov-2026: descarga completa y arranca Unity (splash); **no se jugó una partida**.
  * **Tarjeta «Gamer's Mod» (sandbox estilo Garry's Mod)**: `public/gamers-mod.html` es una página propia que carga el port de [OnyxSoul-1/GMod-Port](https://github.com/OnyxSoul-1/GMod-Port) (fijado al commit `69f848b`) **desde jsDelivr**, no desde `github.io` (bloqueado en algunas redes). **No es Garry's Mod**: es *Gamer's Mod* de Its Jason Studio (versión oficial en Yandex Games, enlazada en la propia página). Los archivos «.br» de ese port en realidad **no están comprimidos**; jsDelivr los sirve como `octet-stream` y Chrome no ejecuta así el framework, por eso se bajan con `fetch` y se envuelven en blobs con el tipo correcto. Probado en Chromium el 26-nov-2026: llega al menú principal; **no se jugó una partida**. **jsDelivr no sirve para este port**: el repo pesa 487 MB y jsDelivr responde 403 «Package size exceeded the configured limit of 50 MB» a archivos al azar (por eso los mapas volvían al menú), así que todo se carga de `raw.githubusercontent.com` (fijado al commit) con jsDelivr solo de respaldo; ahí el `loader.js` se envuelve en un blob porque raw lo sirve como `text/plain`. Verificado en Chromium: entra a `gm_flatgrass` con todos sus bundles en 200. Aviso: es un port no oficial (sus archivos salieron del juego original) y con assets de Valve: si el repo cae por DMCA, la tarjeta deja de funcionar.
  * **Geometry Dash completo** ([Ale7208/Geometry-Dash-webport](https://github.com/Ale7208/Geometry-Dash-webport), GD 2.2091 compilado a WASM, con niveles online, editor y guardado): `public/geometry-dash.html` ya no redirige tras 8 s a `budsin-dash.pages.dev`: es **solo el juego a pantalla completa** (iframe de **nuestra copia** `public/geometry-dash-play.html`, con los botones «← Portal» y «ℹ️ Info»; el texto informativo para AdSense va dentro del panel Info) (mismo dominio: no depende de `pages.dev`, que algunas redes bloquean). Esa copia es el `index.html` del autor con los assets de Budsin y su service worker desactivado; su `<base href>` apunta a `Ale7208/geometry-dash-wasm` en jsDelivr, así que **los archivos del juego (≈290 MB) se piden siempre a la rama `main` del autor** (con respaldo a `raw.githubusercontent.com` incluido en su código). **Riesgo asumido**: si el autor cambia los assets y su HTML nuevo ya no coincide con nuestra copia, el juego deja de cargar; para resincronizar: `python3 app/scripts/gd-sync.py` (y `--check` dice si su HTML cambió). **Resincronizado el 30-nov-2026** (el autor publicó cambios en su HTML y en los assets; la copia anterior seguía funcionando, pero `gd-sync.py` ya no reconocía su HTML porque cambió el favicon a un `data:` incrustado: el script ahora reemplaza cualquier `<link rel="icon">`). Respaldos enlazados en la página: la versión oficial (`gd-webport.pages.dev`) y la anterior. Pide un navegador con **JSPI** (Chrome/Edge recientes). Probado en Chromium el 26-nov-2026: carga el menú del juego desde la copia propia; **no se jugó un nivel**.

### v7.5
* **Dos ports nuevos de [wasm.rip](https://github.com/wasm-rip/wasmrip)**: **Meccha Chameleon** (port de crax; escondite multijugador: los que se esconden se pintan para camuflarse con el escenario) y **The Stanley Parable: Ultra Deluxe** (port de apollo; aventura con narrador). Carpetas `public/meccha-chameleon/` y `public/the-stanley-parable-ultra-deluxe/` (la página original de cada port con los assets obligatorios de Budsin; los archivos del juego los sirve jsDelivr desde los repos de los porters), portadas en `public/portadas/` y tarjetas en `app/src/data/games.js` (ES/EN/PT). **Meccha Chameleon reintenta solo por otros espejos** (`gcore`/`fastly` de jsDelivr y `raw.githubusercontent.com`) cuando `cdn.jsdelivr.net` responde 403, y habla con un relé externo (`aetheris.win`) para el multijugador. Probados el 20-nov-2026 en Chromium (arrancan: Stanley muestra su pantalla de idioma, Meccha su pantalla de título); **no se probó el multijugador ni jugar una partida**. Popup de novedades en la versión 7.5.

### v7.4
* **Juego nuevo: That's Not My Neighbor** (Godot 4.5, sin hilos): eres el portero de un edificio en 1955 y tienes que descubrir a los dobles antes de que entren. Carpeta `public/thats-not-my-neighbor/`, portada `public/portadas/thats-not-my-neighbor.webp` (arte oficial de la página del juego en itch.io) y tarjeta en `app/src/data/games.js` (ES/EN/PT). Los archivos grandes (`ThatNot.pck` 448 MB y `ThatNot.wasm` 36 MB) **no van en git**: se descargan en el VPS con `python3 app/scripts/tnmn-fetch.py --root /var/www/budsin-games-web/public/thats-not-my-neighbor` (ver «That's Not My Neighbor» abajo). El popup de novedades pasó a la versión 7.4 con un enlace al juego. El Service Worker ya no guarda `.pck` para el modo sin conexión de Pro.
* **WebBlox reemplazado por el de x8rr/webblox-built** (adaptado: Wisp de InvisiProxy, ES/EN/PT, cookie pegada marcada como insegura). Hay que volver a bajar el motor en el VPS: ver «WebBlox».
* **Soundboard (arreglado)**: no sonaba nada porque jsDelivr bloquea el repo `genizy/soundboard` (403) y el `main.js` original **tiene escrita a mano** esa dirección para reproducir y descargar cada sonido, así que cambiar solo la `<base>` no bastaba. Ahora la página usa los archivos de `bubblfan/soundboard` (mismos 1 800 sonidos; los MP3 viven en ese repo, no en myinstants) y una copia propia de `main.js` en `public/clsoundboard-main.js` donde la dirección está en una sola constante `CDN` (si ese repo cambia o se bloquea, se corrige ahí). Se agregó el HTML del panel de texto a voz que el `main.js` exige (`#ttsToggle`/`#ttsPanel`; sin él daba un error de JS). Se conservan los assets de Budsin y el panel de información.

### v7.3
* **Budsin Chat** en el portal: tarjeta nueva (ES/EN/PT, categoría «Social») que abre `/chat/`, chat en tiempo real solo para cuentas de colegio o universidad (ver «Budsin Chat»).
* **Popup de novedades** restaurado (`ChangelogModal`, una vez por versión; el botón de cerrar se activa a los 3 s), con enlaces directos a **Budsin Music** y **Budsin Chat**. Los textos viven en `app/src/data/changelog.js` (ES/EN/PT); subir `SITE_VERSION` lo vuelve a mostrar.
* Budsin Music: botón **💬 Compartir en Budsin Chat** y la música sigue sonando en el chat; ver video oficial; Jam; Radio Focus y menú de música dentro de los juegos.
* El portal se recompiló con `cd app && npm ci && npm run build` (genera `public/react-assets/` y reinyecta el prerender en `public/index.html`); la compilación sin cambios reproduce exactamente lo publicado.

### v7.2
* **Pagos con PayPal**: suscripción Pro de $2.99 USD/mes desde Ajustes, con servicio propio en el VPS (`server/paypal/`). Se puede cancelar desde el sitio y el Pro sigue hasta el fin del periodo pagado. Ver la sección «Pagos con PayPal».
* El Service Worker ya no cachea las rutas `/api/`.
* **WebBlox** (`public/webblox/`): Roblox en el navegador con el cliente web oficial. Ver la sección «WebBlox».
* **Budsin Music** (`public/musica/`): buscador y reproductor de música. Backend propio en el VPS (`server/music/`, basado en [x8rr/music](https://github.com/x8rr/music), AGPL-3.0, con un parche para escuchar solo en `127.0.0.1`), detrás de Caddy en `/api/music/*`. El audio sale de YouTube Music vía yt-dlp y la búsqueda de Tidal. Tarjeta nueva en el portal (ES/EN/PT) y enlace al código fuente en la propia página.
* **Budsin Music, segunda tanda**: rediseño tipo streaming (catálogo por género, álbum/artista/similares, playlists, ♥, cola); **visualizador** de audio (6 modos, 4 paletas y una personalizable); **letras sincronizadas** desde LRCLIB a través del backend (`/api/music/lyrics`), con ajuste de sincronía y selector de versión; **mini-reproductor en el portal** (`public/bm-mini.js`) que sigue sonando al ir a Budsin Games o desde otra pestaña; **recomendaciones «Para ti», radio y autoplay** calculadas en el navegador; **portadas de playlist editables** (mosaico por defecto; la de una canción, una imagen propia recortada a cuadrado y ligera, o color y emoji; se sincronizan con la cuenta); **álbumes guardados** en la biblioteca (el + de cada portada o «Guardar álbum»); fotos de artista con respaldo (búsqueda, o inicial sobre degradado); y **cuentas**: inicio de sesión con Google (misma cuenta y sesión que Budsin Games) con sincronización en Firestore. Ver «Cuentas en Budsin Music».
* **Budsin Music, «Tus gustos»** (`#/taste`): pantalla de transparencia del algoritmo. Muestra qué artistas y géneros pesan, lo que sueles saltar, la actividad reciente con el porqué de cada punto (escuchada entera, saltada, ♥…) y las reglas de decisión; permite «Olvidar» un artista. Las tarjetas de «Para ti» explican su motivo al pasar el cursor. La actividad reciente (`log`), `seen` y `skips` se quedan en el navegador: a la nube solo viajan artistas y géneros agregados.
* **Budsin Music, enlaces de Spotify y YouTube**: pegar un enlace en el buscador (canción o álbum de Spotify, vídeo de YouTube / YouTube Music) lo convierte en una búsqueda por «artista título». Lo resuelve el backend (`/api/music/resolve`, `lib/resolveLink.ts`): solo lee título y artista públicos, solo de una lista fija de hosts (sin SSRF) y no reproduce nada de allí. Requiere `sudo bash server/music/install.sh` en el VPS.
* **Budsin Music, navegación a artista y álbum**: el artista y el álbum de cada canción son siempre enlaces, también en las de YouTube Music (que no traen ids del catálogo: la página se busca por nombre al hacer clic, con `lookup/artist` y `lookup/album`). El menú ⋯ de cada canción siempre ofrece «Ir al artista» e «Ir al álbum», que es la vía en el móvil.
* **Budsin Music, color de la portada y tipografía**: el acento, el segundo color y un brillo en la parte alta de la página siguen la portada de la canción que suena (se lee a través de `/api/music/art`, mismo origen, en un canvas de 32×32; portadas grises o casi negras dejan el verde original). Se apaga en Biblioteca («Colores de la portada», `localStorage` `bm_dyn`). Tipografía Inter (Google Fonts) con respaldo del sistema.
* **Budsin Music, clic derecho y varios artistas**: clic derecho (o pulsación larga) en una canción, una tarjeta o el reproductor abre el mismo menú que ⋯ en el puntero (cola, radio, ♥, playlists, ir al artista/álbum, quitar de la playlist). Si una canción tiene varios artistas («A & B», «A, B», «A feat. B»), cada uno es su propio enlace y el menú ofrece «Ir al artista: X» por cada uno; antes solo se podía entrar al primero.
* **Budsin Music, mini ventana flotante y números**: botón opcional (icono de ventana en la barra del reproductor) que abre una mini ventana siempre visible sobre otras aplicaciones, con portada, título, la línea de letra actual, barra de progreso y anterior/play/siguiente. Usa la API Document Picture-in-Picture (Chrome/Edge de escritorio y ChromeOS); donde no existe, el botón no aparece. Arreglo: una fila que ya estaba sonando al dibujar la lista (playlist, álbum…) perdía su número al cambiar de canción (`data-n` ahora siempre se guarda).
* **Budsin Music, traducción de letras, color en todo el reproductor y espejo**: botón «🌐 Traducir» en el panel de letras (a ES/EN/PT según el idioma de la app) que pone la traducción bajo cada línea; también sale en el subtítulo del visualizador y en la mini ventana. La traduce el backend (`POST /api/music/lyrics/translate`, `lib/translate.ts`, una petición por canción, en caché 24 h, 12/min por IP) con el endpoint público de Google Translate, que **no es oficial** (sin clave ni garantía: si deja de responder, la letra queda sin traducir). Si la letra ya está en tu idioma lo avisa. Además: el título del reproductor, las barras de progreso y volumen y la línea actual de la letra usan el color de la portada; el visualizador tiene control de «Sensibilidad» y el modo Espejo usa una curva que ya no se llena al máximo. Requiere `sudo bash server/music/install.sh` en el VPS.
* **Budsin Music, panel «reproduciendo», PiP adaptable y mejor color**: (1) botón en el reproductor que abre un panel lateral estilo Spotify con portada, título, artista y la letra sincronizada (con la traducción si está activa), apagado por defecto, recordado (`bm_npv`) y solo en pantallas de 1000 px o más; (2) la mini ventana flotante (PiP) ahora se escala con el tamaño de la ventana (primero oculta la letra, luego los tiempos y la portada, los controles siempre caben), usa todo el espacio sin márgenes y suma control de volumen con porcentaje; la barra superior con el dominio la dibuja Chrome y no se puede quitar; (3) el punto de la barra de avance es siempre visible; (4) el color de la portada ahora lo decide el área que ocupa cada color (antes pesaba la saturación y un detalle pequeño y vivo podía ganar).
* **Budsin Music, Ajustes, tema claro/oscuro y degradado personalizable**: nueva pantalla `#/settings` (enlace «Ajustes» en la barra lateral). (1) Tema Oscuro / Claro / Automático (sigue al sistema), recordado en `bm_theme` y aplicado antes de pintar para evitar parpadeos; el visualizador, la letra y el hero se mantienen oscuros en el tema claro. (2) Colores y degradado de la página: «De la portada» (sigue la portada de la canción), «Paleta» (10 paletas de dos colores o dos colores propios, con intensidad ajustable de 0 a 50 % y la opción de usar el color también como acento) o «Predeterminado». (3) Interruptor del panel lateral. Todo se guarda en el navegador (`bm_lookmode`, `bm_lc1`, `bm_lc2`, `bm_lstr`, `bm_lacc`); no se sincroniza con la cuenta. Además: el panel lateral se puede ensanchar arrastrando su borde (260–560 px, doble clic lo restablece), la fila de volumen del PiP se ve también en ventanas pequeñas y una portada sin color (negra, gris o blanca) usa un tono neutro en vez del verde.
* **Budsin Music, actividad y algoritmo en la cuenta**: `kv/taste` ahora incluye también `seen`, `skips` y `log` además del resumen por artista y género (ver «Cuentas en Budsin Music»). Los textos de «Tus gustos» y de la biblioteca lo dicen con claridad. Además: barras de progreso y volumen visibles en el tema oscuro (una variable CSS se referenciaba a sí misma), porcentaje de volumen en el reproductor, ajuste «Portadas sin color» (arcoíris / color de Budsin / neutro), panel lateral con la portada fija y la letra que baja sola, emojis sustituidos por iconos simples que siguen el color de la página y un PiP rehecho al estilo de letras mini (línea anterior, actual y siguiente; se ve la letra incluso en ventanas pequeñas).
* **Budsin Music, mini ventana configurable y huevo de pascua**: (1) la mini ventana (PiP) tiene corazón de favoritos, tres diseños (Completa / Letra / Mini; se cambian con el botón de la esquina de la ventana o en Ajustes), ajuste para mostrar u ocultar la portada y letra actual con degradado horizontal sacado de la paleta de la portada (el fondo se desvanece en vertical: patrón opuesto; es un degradado estático, sin animaciones); se guarda en `bm_pipcover`, `bm_pippreset` y `bm_pipgrad` y se aplica en vivo a una ventana abierta. (2) Huevo de pascua: «Hopes and Dreams», «SAVE the World», «His Theme», «Final Power» y «Burn in Despair!» de Toby Fox ponen siempre el arcoíris (solo con el modo «De la portada»), una etiqueta «Asriel Dreemurr» en el panel lateral y un aviso una vez por sesión.
* **Budsin Music, pantalla completa «Reproduciendo», loop/casa en el PiP y animaciones**: (1) nuevo botón (o tecla `F`) que abre una vista a pantalla completa dentro del sitio con la portada grande, la letra grande que baja sola (actual / anterior / pasadas, con traducción si está activa; clic en una línea salta a ese momento) y controles completos (corazón, aleatorio, anterior, play, siguiente, loop, volumen con %); arriba tiene botón Casa (cierra y va a Inicio), botón de pantalla completa real del navegador (Fullscreen API) y cerrar; `Esc` la cierra. Fondo con degradado (sin desenfoque, para no cargar la GPU) y se mantiene oscura en el tema claro. (2) El PiP suma botón de loop (apagado / todo / una) y botón Casa (enfoca la pestaña y va a Inicio). (3) Animaciones al cambiar de línea: en el PiP la línea nueva entra deslizándose y las vecinas se mueven; en el panel lateral y la pantalla completa la línea actual se desplaza o escala con transición; se respeta `prefers-reduced-motion`.
* **Budsin Music, «DJ Juanjo»**: una radio personal con comentarios hablados entre canciones (inspirada en el DJ de Spotify, que no es una playlist sino una sesión). Se inicia desde la tarjeta de Inicio (con un cuadro para pedirle algo: «tranquilo», «rock», «fiesta»…, que se traduce a búsquedas) o con el botón de auriculares del reproductor. Rellena la cola con el algoritmo (gustos + autoplay + radio); la presentación inicial usa una plantilla (la música arranca al instante) y, mientras suena cada canción, se prepara la línea de la siguiente (con IA tarda 5–10 s, por eso se pide con tiempo); al terminar, la dice con la voz del navegador (`speechSynthesis`) y recién entonces pasa a la siguiente. Si eliges otra canción mientras habla, se calla. **Idiomas**: el DJ tiene su propio idioma (automático = el del navegador, o uno de 16 a elegir); con IA habla en cualquiera, y las plantillas locales existen en ES, EN y PT (cualquier otro idioma cae en inglés); si el dispositivo no tiene voz para ese idioma, el comentario sale solo como texto. **IA opcional**: `POST /api/music/dj` (`lib/dj.ts`) llama a un gateway compatible con OpenAI (por defecto `gpt-6-luna`), con límite de 10/min por visitante, tope diario (`DJ_DAILY_MAX`, 2000), caché de 6 h y los datos de la canción dentro de etiquetas `<data>` con la orden de no tratarlos como instrucciones; la clave (`DJ_API_KEY`, ver `server/music/env.example`) vive **solo** en `/etc/budsin-music.env` del VPS. Sin clave, o ante cualquier error, el sitio usa las plantillas. **Selección de canciones con IA** (`POST /api/music/dj/pick`, 4/min por visitante): para un pedido («algo tranquilo para estudiar») el navegador arma una lista numerada de candidatos (búsqueda + «Para ti») y manda solo título, artista y una marca `fav` (si el artista está entre los favoritos del oyente; sin ids ni historial); el modelo devuelve un JSON con números de esa lista y una razón por canción, y el servidor **descarta cualquier número que no esté en la lista**, repetidos y textos inválidos, así que la IA ordena y elige pero no puede inventar canciones. **Pedido de un artista** («Toby Fox», «Peso Pluma»): si el nombre coincide con un artista (`lookup/artist` + su página), la cola se arma con sus canciones populares (filtrando las que no lo tienen acreditado: nada de nombres parecidos ni ruido), 12 seguidas de él y luego sus pendientes alternados con canciones de artistas parecidos (24 en total, sin el tope de 3 por artista); la IA recibe `mode:"artist"` y ordena con «las del artista primero, varias seguidas» (se usa la razón de apertura `artist`, con plantillas ES/EN/PT en la página y en `bm-dj.js`). Un pedido de ánimo («algo tranquilo») o que no es un artista sigue el camino de siempre. **Nadie espera a la IA** (tarda 5–20 s con el proveedor): tanto en un inicio normal como con un pedido, la música arranca al instante (con el algoritmo, o con el orden de la búsqueda y de tu rincón del género) y, en segundo plano, la IA elige y ordena lo que sigue; su respuesta reemplaza la parte pendiente de la cola cuando llega, salvo que el oyente haya editado la cola mientras tanto o la sesión haya cambiado. El tope de la selección en el servidor es de 30 s. Sin IA, o ante un error, se usa el orden del algoritmo/búsqueda. **Control de gasto** (el proveedor cobra también las llamadas que fallan o caducan): el tope diario es en unidades (un comentario = 1, una selección = 4; `DJ_DAILY_MAX`, por defecto 5000, unas 1250 selecciones al día), máximo 4 llamadas simultáneas (`DJ_MAX_CONCURRENT`), 30 candidatos como máximo y la selección ya no pide una razón por canción (la página no la muestra); y un interruptor de emergencia: 3 fallos o caducidades en 5 minutos pausan la IA 10 minutos (el estado `/api/music/dj/status` pasa a `ai:false` y la página usa plantillas y el orden del algoritmo). Ajustes → «DJ Juanjo»: frecuencia (seguido / de vez en cuando / sin voz), idioma, voz, IA sí/no y «Probar la voz». Requiere `sudo bash server/music/install.sh` para la parte de IA.
* **Budsin Music, ♥ y álbumes entre dispositivos**: arreglo de «los ♥ no se sincronizan» y mezcla automática. Causa: Firestore rechaza los valores `undefined` (los ♥ guardados traen campos como `album` o `isrc` vacíos) y el error ocurría dentro de un temporizador, así que nunca se subía nada y el estado se quedaba en «Sincronizando…» hasta recargar; ahora todo se limpia (`fbClean`) antes de escribir y cualquier error se captura. Además, los ♥ y los álbumes guardados dejan de ser «gana el último que escribe» y pasan a **unirse**: lo que un dispositivo tiene y el otro no se añade en ambos (aunque se editen a la vez, o un dispositivo vuelva con más canciones tras estar sin conexión). Cada elemento nuevo lleva `at` y lo quitado viaja como «tumba» con fecha (`removed` en `kv/likes` y `kv/albums`, máx. 500 y 120 días), de modo que quitar un ♥ en un dispositivo lo quita en todos y no resucita; dar ♥ otra vez después de quitarlo gana a la tumba. Los ♥ antiguos sin fecha se tratan como los más viejos. Las playlists siguen con «gana la última edición» por playlist. Sin cambios en el backend ni en las reglas de Firestore.
* **Budsin Music, reproducción más rápida**: medido en producción (373 reproducciones en 12 h), una canción nueva tardaba una mediana de ~7 s (p90 12 s) en sonar. Causa: el primer cliente de yt-dlp (`web_embedded`) respondía «Requested format is not available» con todas las canciones probadas y cada fallo costaba 3-5 s antes de probar el siguiente, que sí servía el archivo en ~3 s. Ahora el orden por defecto es `default,tv_embedded,web_embedded,web_safari,mweb,ios` (`YTM_PLAYER_CLIENTS` sigue mandando) y el cliente que sirvió la última canción pasa al primer lugar (si YouTube cambia qué clientes funcionan, se corrige solo tras una canción lenta). Además, **precarga**: mientras suena una canción, la página pide a `/api/music/stream` (rango `bytes=0-1`, sin descargar audio) las dos siguientes de la cola, de una en una y tras 2,5 s de reproducción, para que el servidor ya las tenga en disco cuando toque el cambio; no se hace con aleatorio ni repetir una, ni con «ahorro de datos». El streaming por trozos se descartó: con el arreglo de clientes una canción nueva baja en ~3 s, de los cuales ~2,5 s son resolver el enlace (no se puede trocear), así que ganaría menos de 1 s a cambio de reescribir el servidor de rangos. Requiere `sudo bash server/music/install.sh` en el VPS para la parte del servidor.
* **Budsin Music, navegación, DJ personalizado y ventana flotante**: botones atrás / adelante / inicio junto al buscador (siguen el historial del navegador y se apagan sin destino cuando el navegador lo indica). Con los colores de la portada activos, el panel «Destacado» sigue el color de la página en vez del de su propia portada. La ventana flotante: la letra de dos versos en una línea se reduce para caber (antes se perdía por combinar `line-clamp` con el degradado del texto) y se puede hacer clic en la línea anterior o siguiente para saltar a ella. DJ Juanjo: un pedido de género o ánimo («trap argentino») se personaliza con lo que escuchas: los artistas que ya oyes dentro de ese género, sus canciones y los artistas parecidos van primero.
* **Budsin Music, DJ Juanjo como botón con su propia interfaz**: la tarjeta grande del inicio desaparece. Ahora hay un botón «🎧 DJ Juanjo» (primero en la fila de chips del inicio, con un punto que parpadea mientras está en el aire) y el de los auriculares del reproductor; ambos abren la misma ventana: estado (en el aire / apagado), caja de pedido con «Iniciar DJ» / «Cambiar pedido», ideas rápidas (Tranquilo, Fiesta, Estudiar, Gym, Triste, Romántico), cuánto habla (seguido / de vez en cuando / sin voz), interruptor de comentarios con IA, botón Detener y enlace a los ajustes completos. Esc o clic fuera la cierra y el DJ sigue sonando.
* **Budsin Music, voces del DJ (navegador, Fish Audio y ElevenLabs)**: en la ventana del DJ hay una sección «Voz» con tres motores y un ▶ para probar cada uno (para recoger opiniones). El navegador sigue siendo el predeterminado y el respaldo. Fish Audio y ElevenLabs los llama el **backend** (`lib/tts.ts`, `GET /api/music/dj/voices` y `POST /api/music/dj/tts`): las claves viven solo en `/etc/budsin-music.env` (`FISH_API_KEY`, `ELEVENLABS_API_KEY`; ver `env.example`), el navegador nunca las ve; un motor sin clave aparece desactivado. Límites: 20 peticiones/min por IP, texto de hasta 240 caracteres, caché por frase (7 días) y un **tope diario por motor** (`FISH_DAILY_BYTES`, `ELEVENLABS_DAILY_CHARS`); al agotarse o fallar, habla la voz del navegador. La frase se pide a la nube mientras suena la canción anterior, así que no hay silencio. Solo se envía la frase del DJ al tercero. Idiomas: los 16 del DJ (ElevenLabs recibe el código de idioma y, si lo rechaza, reintenta sin él; Fish lo detecta). **Pendiente de revisar antes de depender de ello: el plan gratis de ambos puede no permitir uso comercial** (el sitio tiene anuncios). Requiere `sudo bash server/music/install.sh` y poner las claves en el VPS.
* **Budsin Music, el DJ sigue en Budsin Games**: si el DJ está encendido al salir de `/musica/` (mismo tab, atrás o cerrando la pestaña), el mini-reproductor del portal (`public/bm-mini.js`) lo sigue: la sesión (`bm_session`) lleva una bandera `dj` y `public/bm-dj.js` (solo se descarga cuando hace falta) hace lo del DJ en el portal: comentarios entre canciones (plantillas, IA y voz del navegador / Fish Audio / ElevenLabs según lo elegido, con la voz pedida mientras suena la canción anterior) y la cola que se extiende sola con canciones parecidas. El mini-reproductor muestra la frase del DJ en su segunda línea, tiene un botón de auriculares para encender o apagar el DJ desde el portal y, al volver a Music, el DJ se recupera con la canción que iba sonando. Lee los ajustes y los gustos de `localStorage`; las claves de las voces nunca salen del servidor. **Las plantillas `DJT` están copiadas en `bm-dj.js`** (una prueba del backend, `djTemplates.test.ts`, falla si se desincronizan). Limitación: en el portal la voz del navegador puede ser rechazada por Chrome hasta que la página reciba un clic (entonces se ve la frase pero no se oye); las voces de Fish y ElevenLabs no tienen ese problema.
* **Budsin Music, DJ Juanjo es un hombre**: las voces en la nube pasan a ser masculinas por defecto (ElevenLabs: Liam; Fish Audio: «Adam», una voz de locutor de su biblioteca pública), cambiables con `ELEVENLABS_VOICE_ID` y `FISH_VOICE_ID`; la IA recibe la instrucción de hablar de sí mismo en masculino; y, si no se eligió una voz del navegador, se prefiere una con nombre masculino. Cuidado al elegir voces de la biblioteca de Fish: muchas imitan a famosos o personajes (derechos); usar voces genéricas.
* **Budsin Music, rediseño inspirado en la guía de diseño de Spotify (`DESIGN.md`)**: superficies casi negras (`#121212` / `#181818` / `#1f1f1f`, hover `#2a2a2a`), texto blanco y gris plata `#b3b3b3`; botones en píldora con la etiqueta en mayúsculas y espaciado ancho (los secundarios, contorno gris); buscador en píldora con el borde interior de la guía; tarjetas de 8 px que se aclaran con sombra al pasar el cursor; menús y ventanas con sombra pesada y sin borde; barras (lateral, reproductor, cola) separadas por sombra y no por línea; titulares más compactos y rótulos decorativos en gris (el color de acento queda para lo funcional: reproducir, activo, ♥). Se mantiene el acento de Budsin y los colores de la portada, Inter en lugar de la tipografía propietaria de Spotify, y el tema claro con sus propios valores. Todo el bloque está al final de la hoja de estilos, bajo «Design system inspired by Spotify».
* **Apps instalables (PWA) sin tienda**: se pueden instalar desde el navegador (Chrome, Edge, Android; en iPhone, «Compartir > Añadir a pantalla de inicio»), sin Google Play. **Budsin Music** pasa a ser una app independiente: `public/musica/manifest.webmanifest` (scope `/musica/`, ventana propia, íconos 192/512 y maskable, accesos directos a Buscar / Biblioteca / Me gusta), registra el service worker raíz y tiene botón «📲 Instalar app» en la barra lateral y una caja en Ajustes (en iPhone explica el gesto; dentro de la app instalada dice que ya está instalada). **Budsin Games** ya era instalable (`manifest.json`); `public/pwa-install.js` (cargado en las páginas del portal, sin reconstruir React) muestra un aviso pequeño «Instala Budsin como app» cuando el navegador lo permite, descartable y sin volver en 14 días, y que no sale dentro de `/musica/` ni si ya está instalada. Se comprobó con `Page.getInstallabilityErrors` de Chrome (sin errores). Limitación: un Chromebook administrado puede bloquear la instalación por política del administrador.
* **Budsin Music, rediseño UI/UX (fase 1 del plan de mejoras)**: **barra lateral**: sin tarjeta de cuenta ni texto legal; ícono (i) junto al logo que abre el aviso de terceros con el enlace al código fuente (AGPL), que además está en Ajustes > Acerca de y al pie de cada vista; «Tu biblioteca» con píldoras Playlists / Álbumes / Artistas (se recuerda la elegida, `bm_libfilter`) y portadas de 48 px con 4 px de radio. **Perfil** circular de 36 px arriba a la derecha con menú (Cuenta, Ajustes, Instalar app, Sincronización, Cerrar sesión); la cuenta también está en Ajustes. **Inicio**: el degradado de arriba se funde a 350 px y, si no suena nada, toma el color de la portada del banner; cuadrícula de accesos rápidos de 3×2 (Me gusta, playlists, lo reciente) de 56 px; chips de vidrio (`rgba(255,255,255,.1)` + `blur(12px)`, sin borde); el banner «Destacado» ya no tiene caja (portada con sombra profunda y texto sobre el degradado). **Panel derecho** con pestañas SIGUIENTE (cola que se reordena arrastrando y se vacía con ✕) / LETRA (con botón Expandir a pantalla completa) / SIMILARES (radio de la canción, con ＋ para añadir a la cola), con la canción y su contenido en tarjetas separadas de 12 px y `#18181b`; los botones Cola y Letra lo abren en pantallas anchas. **Letras**: la línea activa en blanco puro, peso 700 y `scale(1.03)`; las demás a `opacity .35` con `transition: all .3s ease` (sustituye al tinte de acento en la línea activa). **Reproductor**: barras de progreso y volumen en blanco en reposo y en el acento al pasar el cursor, con el círculo indicador solo en ese momento (se mantiene el acento propio de Budsin, no un morado fijo); el botón «Ocultar» del portal es un círculo oscuro con ⌄ en la esquina de la portada que solo aparece al pasar el cursor; a la derecha solo Letra, Cola, Volumen y Pantalla completa, y el resto (Visualizador, DJ, Vista de reproducción, Mini ventana) en un menú ⋮ (`MORE_EXTRA` para que otros módulos añadan entradas).
* **Budsin Music, audio, DJ y social (fase 2 del plan de mejoras)**: **ecualizador** de 5 bandas (60 Hz, 230 Hz, 910 Hz, 3,6 kHz, 14 kHz, `BiquadFilterNode`) con presets Plano / Bass Boost / Vocal / Electrónica (menú ⋮, se guarda; el audio pasa por un grafo de Web Audio compartido con el visualizador, que solo se crea desde un clic). **Temporizador** de 15 / 30 / 45 min o fin de la canción, con fundido de salida de 10 s antes de pausar. **Crossfade con la voz del DJ**: cuando le tocan comentario, entra ~5 s antes del final, la música baja al 25 % bajo su voz y la siguiente canción sube poco a poco sin silencio (`GainNode`, o `audio.volume` si no hay grafo). **«¿Por qué?»** abre un popover que explica el algoritmo con tus artistas («Basado en tus reproducciones recientes de A y B»). **Fuente visual** del panel derecho: Portada o Canvas (animación que reacciona a la música; no se ofrece vídeo de YouTube por sus términos). **Compartir frase**: al seleccionar de 1 a 4 líneas de la letra aparece el botón y se genera una tarjeta PNG de 1080×1920 (colores de la portada, portada, versos y logo; en móvil usa el menú de compartir). **Crear playlist con IA** (barra lateral y Biblioteca): describes un escenario y DJ Juanjo arma 20 canciones personalizadas con portada (degradado + emoji) y descripción (la de la IA si está activa; si no, una plantilla); las playlists ahora tienen `description` y se sincroniza con la cuenta.
* **Budsin Music, Radio Focus y menú dentro de los juegos (fase 3)**: (1) Explorar tiene la sección «Modo Gaming · Radio Focus» con 4 estaciones sin voz (Phonk, Lo-Fi Beats, Synthwave, Instrumental; `public/bm-stations.js`): cola continua que se extiende sola con canciones de la misma estación. (2) Todos los juegos (`classroom-hotkey.js`, que ya carga cada página) inyectan `bm-mini.js?game=1`: un botón flotante 🎵 abajo a la derecha que abre un menú con portada, controles, volumen, las 4 estaciones, «Reanudar la última sesión», mini ventana flotante (Picture-in-Picture, solo Chrome/Edge de escritorio) y enlace a Budsin Music. El menú del overlay de Budsin y la mini ventana son intercambiables (al abrir una se cierra la otra y la música no se corta; «↩ Volver al menú» en la mini ventana). Los scripts usan URLs absolutas (juegos con `<base href>` de un CDN). Se apaga en Budsin Music › perfil › «Menú de música en los juegos» (`localStorage bm_gamemenu=0`).
* **Budsin Music, Jam (escuchar juntos, fase 3)**: perfil › «🎧 Jam · Escuchar juntos» (`#/jam`). La anfitriona crea una sala con código de 6 caracteres y comparte el enlace `…/musica/#/jam/CODIGO`; quien entra oye la misma canción a la vez (sigue pausa, salto y cambio de canción; corrige la deriva con el reloj del servidor de Firestore). Barra flotante con código, nº de oyentes, «Copiar enlace» y «Terminar»/«Salir». Datos en Firestore `music_jams/{código}` + `members/{uid}`: **excepción de la Regla 4 solo para Jam** (ver AGENTS.md). **Requiere pegar las reglas nuevas de `firestore.rules.proposed` en la consola de Firebase** (bloque «Jam»); sin ellas Jam no funciona. Pruebas: `firestore.rules.test.mjs` (78 casos) y Playwright con Firestore simulado (dos navegadores).
* **Budsin Music, video oficial**: si la canción tiene video musical oficial en YouTube Music aparece el botón 🎬 en el reproductor (y «Ver video oficial» en el menú ⋮). Lo busca el backend (`GET /api/music/video?title&artist&duration`, `lib/ytmVideo.ts`): búsqueda de YouTube Music filtrada a videos, y solo acepta filas marcadas `MUSIC_VIDEO_TYPE_OMV` del mismo artista, misma canción y misma versión (sin «Live», «Remix»…); si no hay, no sale el botón. El video **no usa el reproductor de YouTube** (muchas redes de colegio/oficina, p. ej. Fortinet, bloquean youtube.com): el backend lo descarga con yt-dlp (360p, h264+aac unidos con ffmpeg, ~10 MB) y lo sirve desde el propio sitio en `GET /api/music/video/file/:id` con Range; solo acepta ids que haya validado la búsqueda anterior, comparte el cupo de descargas del audio y su carpeta (`data/ytm-cache/video`) se limita a 500 MB (`YTM_VIDEO_CACHE_MB`). Mientras se ve, la música de Budsin se pausa y **no hay letras** (ni panel, ni pestaña, ni pantalla completa, ni línea del PiP). Al abrirlo, el video arranca en el segundo por el que iba la canción (más la intro del video). Al cerrar el video —o al irse a Budsin Games con él abierto— la canción sigue **solo como audio desde el punto al que llegó el video** (se resta la diferencia de duración, hasta 90 s, porque los videos suelen traer intro); si el video estaba en pausa, el audio queda en pausa. **Requiere `sudo bash server/music/install.sh` en el VPS** (endpoints nuevos; el instalador añade `ffmpeg`).
* **Budsin Chat (fase 1)**: chat en tiempo real en `public/chat/` (aún sin enlace en el portal). Backend propio en el VPS (`server/chat/`: Bun + WebSocket + SQLite, sin dependencias; ver «Budsin Chat» más abajo y la excepción de `AGENTS.md`). Cuenta de Google obligatoria (el servidor verifica el token de Firebase con las claves públicas de Google, sin librerías). Salas: **global** y **una por juego** (se crean al entrar: `/chat/#/game/<slug>/<nombre>`). Nombres únicos y filtrados (`Ana_Gamer` ≈ `Ana.Gamer` ≈ `An4gamer`), avatares prediseñados (sin subir imágenes). Moderación: filtro de groserías/enlaces/teléfonos/contactos, 5 mensajes/10 s y 30/min, sin repetidos, reportes (3 distintos ocultan el mensaje), silenciar/banear/renombrar para admins (correo verificado), mensajes borrados a los 14 días. **Grupos de clase (fase 2)**: cualquiera puede crear hasta 3 (y estar en 8); son **privados** (no salen en ninguna lista: se entra con un código de 8 caracteres o un enlace `/chat/#/class/CODIGO`) y el **nombre es único** sin importar mayúsculas, tildes, espacios ni símbolos (`3A Matemáticas` = `3°A - matematicas`; si ya existe, se pide el código a los compañeros). La dueña puede expulsar; si se va, pasa al miembro más antiguo; si se va el último, el grupo se borra y el nombre queda libre. **Amigos y mensajes directos (fase 3)**: los privados son **solo entre amigos aceptados** (solicitud por nombre de usuario exacto, sin mensaje; máx. 30 amigos, 20 solicitudes pendientes y 10 solicitudes por hora). Mismo filtro y anti-spam que en las salas. Reportar un mensaje privado lo oculta al instante y llega al admin con su texto. **Bloquear** (clic en un nombre o en «⋯» del chat privado) borra la amistad, cierra el chat, oculta sus mensajes en las salas públicas y no deja volver a pedirla; quien fue bloqueado recibe el mismo «no encontré a nadie» que si el nombre no existiera. Quien no tiene el chat abierto recibe un aviso con contador. **Panel de moderación (fase 4)**: `/chat/admin.html` (no está dentro del `/admin.html` de React porque ese panel va compilado en `public/react-assets` y tocarlo obliga a recompilar el portal; si quieres, se enlaza desde `AdminPage.jsx` en la próxima compilación). Solo entran los correos de `CHAT_ADMIN_EMAILS` con Google verificado (el servidor lo exige, no la página). Pestañas: **Reportes** (texto, motivo, quién reportó; borrar mensaje, descartar, quitar nombre/avatar, silenciar 10 min/1 h/24 h/7 días, banear), **Usuarios** (buscar por nombre o correo; silenciar, quitar silencio, quitar nombre/avatar, banear) y **Grupos y salas** (borrar un grupo o sala inapropiado con sus mensajes). **Botón 💬 en los juegos** (`classroom-hotkey.js`, junto al 🎵): abre `/chat/#/game/<slug>/<nombre>` en otra pestaña, es decir, la sala de ese juego; se apaga desde el menú del chat («Botón de chat en los juegos», `localStorage bc_gamebtn=0`).
* **Service Worker**: las páginas HTML van red-primero (antes se servía siempre la copia guardada de cualquier ruta y las páginas nuevas no llegaban a quien ya había visitado el sitio). `CACHE` pasa a `budsin-v3`.
* **Budsin Proxy** pasa a [InvisiProxy LTS](https://github.com/InvisiProxy/InvisiProxyLTS) autoalojado en `proxy.budsin.dev` (ver sección «Budsin Proxy»); WebBlox se sirve desde ese mismo origen.
* **Proxy**: corregida la carrera de IndexedDB (`'config' is not a known object store name`: la base `$scramjet` se creaba vacía si el service worker llegaba antes que el controlador) y el transporte epoxy (`/epoxy/transport.js`, envoltorio ES que BareMux puede importar). `/proxy/?go=<url>` abre una URL al cargar. Además: `sw.js` carga la configuración de Scramjet desde IndexedDB antes de servir `/scramjet/…` (Scramjet 1.1.0 solo fija su configuración global en `loadConfig()`, y fallaba con «reading 'prefix'»), y `epoxy/transport.js` adapta las cabeceras entre BareMux 2.1.9 (objeto) y epoxy (lista de pares). El proxy crea la base `$scramjet` con sus 5 almacenes antes de registrar el service worker.
* **Anuncio de vídeo** pequeño al pie de la portada (`public/promo/`): silenciado por defecto, con botón de sonido y de cerrar; se oculta a los usuarios Pro.
* Botones **Pro** (solo para quien no es Pro) y **Donar** en el dock del menú principal.
* Tarjeta **Apoya el proyecto** en Ajustes con enlaces de donación a `paypal.me/juanbrew` ($1, $3, $5 u otro monto).
* **Aviso de Budsin Hosting** (anuncio) abajo a la izquierda de la portada, en ES/EN/PT: enlaza a `budsin.dev/hosting/`, se puede cerrar y se oculta a los usuarios Pro (`app/src/components/HostingNotice.jsx`).

### v7.1
* **33 juegos nuevos** (ports de [wasm.rip](https://github.com/wasmdotrip/wasm.rip)): MiSide, Stardew Valley, Fez, Inscryption, RimWorld, PEAK, Superflight, Hill Climb Racing, Keep Talking And Nobody Explodes y más. Ver la tabla de ports más arriba.
* Cada página incluye favicon, Google Tag Manager, AdSense y Classroom Hotkey, y todas las portadas están en `public/portadas/`.
* How To Fish: en Chromebook (o equipos con ≤4 GB de RAM / ≤4 núcleos) renderiza al 0.75× de resolución en vez de la nativa. Ajustable con `?scale=1` o `?q=high`.
* PEAK: descarga en paralelo (4 partes a la vez) y guarda los ~250 MB en la caché del navegador; desde la segunda visita arranca sin volver a descargar.
* The Message From Deep Space: corregido el error 404 al cargar; ahora carga sus archivos desde jsDelivr (`dashiellbenton/ports`, fijado a un commit).
* GTA V: la página ahora incluye los recursos obligatorios y, en Chromebook, arranca con un perfil ligero (`?low=1&scale=0.75`).

### v7.0
* Nuevo diseño **glassmorphism** construido con **React**: más rápido, limpio y totalmente responsive.
* Migradas a React **todas las páginas** del sitio: portal, ajustes, admin, acerca de, privacidad, términos y contacto.
* Enrutamiento SPA con hash (`/#/settings`, `/#/admin`…) compatible con GitHub Pages y Firebase Hosting sin configurar rewrites.
* Las URLs antiguas (`/settings.html`, `/admin.html`, `/about.html`, etc.) redirigen automáticamente al portal React.

### v6.4
* Corregidos errores de indexación SEO: eliminadas etiquetas noindex, añadido canonical y robots.txt optimizado.

---

## 💡 Roadmap

* 🔍 Buscador avanzado de juegos
* 📊 Ranking público visible
* 👤 Sistema de cuentas (opcional)
* 🏆 Leaderboards
* 💾 Guardado de progreso en la nube
* 🎮 Más juegos

---

## ⚠️ Disclaimer

Este proyecto actúa como portal de acceso a juegos web.
Todos los juegos pertenecen a sus respectivos creadores.

---

## 👨‍💻 Autor

**Budsin**
🚀 Creador de Budsin Games

---

## 🤝 Contribuciones

¿Ideas o mejoras?
👉 [Aquí](https://forms.gle/bUHTy8Lt6Kz1qkAx8)

---

## ⭐ Support

Si te gusta el proyecto, dale una estrella ⭐ en GitHub

---

## 📌 Estado

🟢 Activo — En desarrollo constante


## 💬 Budsin Chat

Chat en tiempo real para los jugadores de Budsin Games. Código en `server/chat/` (backend) y `public/chat/index.html` (página).

**Arquitectura**: la página abre un WebSocket a `/api/chat/ws` (Caddy lo reenvía a `127.0.0.1:3104`). El primer mensaje es `{t:"auth", token}` con el token de Firebase del usuario; el servidor comprueba la firma RS256 con los certificados públicos de Google, el proyecto (`juanjo-games`) y la caducidad. Todo lo demás (perfil, unirse a salas, enviar, historial, reportar, comandos de admin) va por ese canal en JSON. Datos en SQLite (`/var/lib/budsin-chat/chat.sqlite`).

**Instalación / actualización en el VPS** (idempotente; no toca `/etc/budsin-chat.env` ni la base de datos):

```bash
sudo bash -c 'set -e; d=$(mktemp -d); trap "rm -rf $d" EXIT; git clone -q --depth 1 --filter=blob:none --sparse https://github.com/Juanjo3222/budsin-games-web.git "$d/r"; cd "$d/r"; git sparse-checkout set server/chat; bash server/chat/install.sh'
```

Comprobar: `curl -s https://games.budsin.dev/api/chat/health` → `{"ok":true,...}`. Cloudflare debe tener WebSockets activados (Network → WebSockets; viene activado por defecto).

**Pruebas**: `cd server/chat/app && bun test` (filtro, verificación de tokens, y un test de integración con WebSockets reales: cuentas, salas, filtro, anti-spam, reportes y administración).

**Variables** (`/etc/budsin-chat.env`, ver `server/chat/env.example`): `CHAT_ADMIN_EMAILS` (admins), `CHAT_ORIGINS` (orígenes permitidos del WebSocket), `FIREBASE_PROJECT_ID`.

### 💬 Budsin Chat: imágenes, stickers y notas de voz

**Estado por defecto: las imágenes y los stickers propios están APAGADOS (`CHAT_IMAGES=0`).** Funcionan siempre: los **stickers predefinidos** (4 packs de emoji grande, no se sube nada) y las **notas de voz** (solo en chats privados entre amigos y en grupos de clase; máx. 30 s; el archivo se re-codifica a M4A; límites de ritmo y de cuota diaria).

**⚠️ CSAM: por qué no se activan las imágenes sin más.** Este sitio lo usan muchos menores. Subir imágenes abre dos riesgos graves que el filtro automático NO resuelve: (1) material de abuso sexual infantil (CSAM) subido por terceros y (2) imágenes íntimas que un menor se toma de sí mismo (también cuentan como CSAM y son el caso más común entre adolescentes). El detector incluido (`server/chat/scan`, modelo ONNX NSFW) mira desnudez en general; **no está hecho para detectar CSAM, no es fiable para ello y no sustituye la detección por hashes ni la revisión humana**. Antes de poner `CHAT_IMAGES=1` hace falta, como mínimo:
- **Detección por hashes de material conocido**: p. ej. la herramienta gratuita *CSAM Scanning Tool* de Cloudflare (solo escanea contenido que Cloudflare tiene en caché; los archivos del chat se sirven con `Cache-Control: private`, hay que cambiarlo a propósito), Microsoft PhotoDNA, Google CSAI Match o Thorn Safer. Solo detectan material ya conocido, no el nuevo ni el autogenerado.
- **Un procedimiento legal**: quién revisa los reportes, cómo se conserva la evidencia y a quién se denuncia (en EE. UU. el CyberTipline de NCMEC; en otros países, la línea nacional o INHOPE). **Si aparece material de este tipo no se descarga, no se reenvía ni se muestra a más personas: se denuncia.** Conviene consultarlo con un abogado y revisar los Términos del sitio y la edad mínima.
- Valorar que las imágenes queden **retenidas hasta que un admin las apruebe** (hoy se publican al pasar el detector).

Lo que ya hace el código cuando se activan: tipo de archivo comprobado por sus bytes; re-codificación siempre (quita EXIF/GPS y archivos disfrazados; los GIF quedan quietos); detector NSFW con umbral conservador (35 %) que **falla cerrado** (si el detector no responde, no se acepta nada); las cuentas nuevas esperan 30 min; 1 imagen cada 15 s y 20/h; 3 rechazos o reportes en 24 h quitan el permiso 24 h; las imágenes llegan **desenfocadas** en salas públicas; **un solo reporte oculta la imagen o el audio al instante** hasta que un admin la revise (el panel `/chat/admin.html` pide un clic para verla); los archivos se borran a los 14 días salvo stickers de una biblioteca y lo reportado sin revisar. Instalar el detector (solo si algún día se activan): `WITH_SCAN=1 bash server/chat/install.sh` (modelo con revisión y SHA-256 fijos; `onnxruntime-node` debe ser exactamente la 1.31.1).

Pruebas: `cd server/chat/app && bun test` (91 casos, incluida la subida real con ffmpeg y el flujo de reportes) y Playwright de extremo a extremo.

### 🏫 Budsin Chat: solo cuentas de colegio

Por defecto solo entran cuentas de Google **de colegios y universidades con el correo verificado**: dominios `*.edu`, `*.edu.<país de 2 letras>` (ucv.edu.pe, unam.edu.mx…) y `*.ac.<país>` (ox.ac.uk). Los correos de admin entran siempre. Se comprueba **en el servidor** (WebSocket y subida de archivos), no en la página, y un correo sin verificar no entra. Un Gmail ve «Budsin Chat es solo para cuentas de colegio o universidad».

- **Diseño**: el chat usa la paleta y proporciones de un `DESIGN.md` tipo Discord que aportó el usuario (fondos grises en capas `#1e1f22/#2b2d31/#313338`, acento azul-violeta `#5865F2`, avatares redondos de 40 px, texto 15 px); solo colores y medidas, sin logos ni marca. Claro/oscuro/auto.
- **Enlaces permitidos**: por defecto solo `budsin.dev`, `google.com` y `prescott.edu.pe` (y sus subdominios, máx. 2 por mensaje), definidos en `CHAT_ALLOWED_LINKS` de `/etc/budsin-chat.env` (lista separada por comas; vacío = ninguno). Se valida el servidor real del enlace (no cuenta `google.com.malo.com`, `https://google.com@malo.com`, IDN ni IP) y se rechazan las redirecciones de esos sitios (`google.com/url?q=…`, Traductor). Correos, @usuarios y teléfonos siguen bloqueados. Al salir de Budsin el chat pide confirmación.
- **Colegio con dominio propio** (p. ej. `@colegiosanjose.com`): se agrega en `/etc/budsin-chat.env` → `CHAT_ALLOWED_DOMAINS=*.edu,*.edu.??,*.ac.??,colegiosanjose.com` y `sudo systemctl restart budsin-chat`. Un dominio sin comodín acepta también sus subdominios (`alumnos.colegiosanjose.com`). Abrirlo a todos: `CHAT_ALLOWED_DOMAINS=*`.
- **Por qué no `*.edu.*`**: cualquiera puede registrar `edu.xyz` y crear una cuenta de Google Workspace verificada con ese dominio. Por eso solo se aceptan `.edu`, `.edu.??` y `.ac.??`.
- **Es una barrera, no una prueba de edad ni de identidad**: los profesores también tienen cuenta de colegio, y un adulto con un dominio de colegio (o con un dominio propio bajo un `.edu.xx` abierto de su país) también pasaría. Sirve porque la cuenta de colegio la gestiona el colegio, que puede suspenderla.

### 🎵💬 Compartir música de Budsin Music en Budsin Chat

En Budsin Music, con una canción cargada, el botón **💬** del reproductor (y «Compartir en Budsin Chat» en el menú ⋮ y en el clic derecho) guarda la canción (`localStorage bc_share`, válida 15 min) y abre `/chat/#/share`. El chat pregunta **dónde** compartirla (Sala global, tus grupos de clase, tus amigos o las salas de juego en las que estás) y publica una **tarjeta** con portada, título, artista, ▶ (suena con el mini-reproductor) y ↗ (abre la canción en Budsin Music). **La música sigue sonando al llegar al chat**: `chat/index.html` carga `bm-mini.js` igual que el portal (retoma la sesión de Music y deja el reproductor abajo; el diseño reserva su espacio para no taparte el campo de escribir) y `classroom-hotkey.js` no inyecta en `/chat/` su botón 🎵 para no duplicarlo. `bm-mini.js` expone `window.BmMini.play(tracks, i)`, que usa la tarjeta.

Seguridad: lo que llega al servidor se trata como dato no confiable (`cleanTrack` en `server/chat/app/lib/server.ts`): `id` de 1 a 40 caracteres alfanuméricos, título y artista de hasta 90 caracteres que **pasan el mismo filtro que un mensaje** (si el título es un enlace, un teléfono o una grosería, no se comparte), portada solo de `resources.tidal.com`, `i.ytimg.com`, `yt3.ggpht.com` o `*.googleusercontent.com`, ISRC y fuente validados. Se puede reportar como cualquier mensaje (el admin ve «🎵 Título — Artista»). **Requiere volver a ejecutar `install.sh` del chat en el VPS** (el servidor cambió).

### 💬 Budsin Chat v2: funciones de mensajes y rediseño

Se investigó qué traen los chats que funcionan (editar/borrar, responder, reacciones, «escribiendo…», no leídos, menciones, fijados, separadores de día, agrupar mensajes, «ir al final», modo lento) y se añadió lo que faltaba, pensando en un sitio de colegios:

- **Editar** (solo texto propio, durante 15 min): pasa otra vez por el filtro, marca «(editado)» y **el texto anterior queda guardado: el admin lo ve en el reporte** («Ver cómo era antes»), para que nadie edite algo ofensivo después de que lo reporten. **Eliminar** (lo propio; quien administra un grupo o el admin, lo ajeno): si una imagen estaba reportada, se oculta pero el archivo se conserva para la revisión.
- **Responder** (cita el mensaje; si el original se borra queda «Mensaje eliminado»), **reacciones** (8 emoji, máx. 8 distintos por mensaje; al pasar el cursor salen los nombres), **«X está escribiendo…»**, **@menciones** (solo valen nombres exactos de personas del chat y avisan a quien las recibe; cualquier otro «@algo» sigue bloqueado como contacto externo), **mensajes fijados** (hasta 3; los fija quien administra el grupo, o el admin en las salas públicas), **modo lento** por sala (5/10/30/60 s; no aplica a admins ni a quien administra el grupo).
- **Interfaz**: separadores de día, mensajes seguidos del mismo autor agrupados, barra de acciones al pasar el cursor (reaccionar, responder, editar, eliminar, más), contadores de no leídos por sala (y en el título de la pestaña), separador «Nuevos mensajes», botón «ir al final» con contador, sugerencias al escribir `@`, selector de emoji, ↑ para editar el último mensaje, Esc para cancelar.
- **Diseño**: se rehízo la interfaz para que deje de parecer genérica: paleta cálida de papel y tinta con un solo acento verde oscuro, tema claro u oscuro según el sistema (y fijable en el menú de tu perfil), esquinas de 6 px en vez de cápsulas, sin degradados ni brillos, avatares de color plano, iconos de línea propios en vez de emojis en la interfaz (los emoji quedan para el contenido: reacciones, stickers, avatares), tipografía del sistema y densidad tipo Slack.

Servidor: `server/chat/app/lib/server.ts` (comandos `edit`, `delete`, `react`, `typing`, `pin`/`unpin`, `room.slow`, `admin.edits`; el campo `reply` de `send`) y `lib/db.ts` (tablas `message_edits`, `reactions`, `pins`; columnas `edited`, `reply_to`, `slow`). **Requiere volver a ejecutar `install.sh` del chat en el VPS.** Pruebas: `cd server/chat/app && bun test` (111 casos) y Playwright de extremo a extremo.

### 🖼️ Budsin Chat: imágenes y fotos de perfil (activadas por el usuario, 20-nov-2026)

El usuario ordenó activarlas y confirmó que usa la **Cloudflare CSAM Scanning Tool**. Cómo queda:

- **Encender**: en el VPS, `sudo bash -c '… WITH_SCAN=1 bash server/chat/install.sh'` (instala el detector NSFW) y en `/etc/budsin-chat.env` poner `CHAT_IMAGES=1`; luego `sudo systemctl restart budsin-chat`. El código sigue apagado por defecto. Si el detector no responde, **las subidas fallan cerradas** (nada se acepta).
- **Fotos de perfil** (`kind=avatar`): se recortan cuadradas a 256×256 WebP (sin metadatos), pasan por el detector NSFW y se guardan como `m:<id>` en el perfil. Máx. 5 subidas por hora, cuentas con 30 min o más, cuota diaria compartida. Al cambiar de foto o de avatar prediseñado, la anterior se borra; la retención de 14 días no borra la foto en uso. «Quitar nombre y avatar» (admin) también borra el archivo. **Sin revisión humana previa** (decisión del usuario).
- **Cloudflare**: las imágenes se sirven `Cache-Control: public` y con URL terminada en `.webp` (`/api/chat/media/<id>.webp`), para que pasen por la caché de Cloudflare. Hay que activar la herramienta en el panel de Cloudflare (Caching → Configuration → CSAM Scanning Tool, con un correo de contacto). El audio sigue privado.
- **Límites reales de esa herramienta**: (1) solo compara imágenes **que ya están en caché**, es decir, **después** de que alguien las vea, no antes de publicarse; (2) si hay coincidencia, bloquea la URL y **te escribe** con la ruta: tienes que borrar la imagen (en el panel de moderación «ocultar/borrar», o `admin.rename` para una foto de perfil) y **denunciarlo** a la autoridad de tu país (en EE. UU., NCMEC CyberTipline; en Perú, la Policía Nacional / Ministerio Público). No lo hagas tú mismo con la imagen: no la descargues ni la compartas; (3) solo detecta material **ya conocido**, no el nuevo. Por eso siguen existiendo reportes de usuarios (3 reportes ocultan), el detector NSFW con umbral conservador, la pérdida del permiso de subir tras un bloqueo y el acceso solo con cuentas escolares.

### ⚖️ Términos de Uso y Política de Privacidad (20-nov-2026)

**Viven solo en budsin.dev** (repo `Juanjo3222/budsin.dev`: `terminos.html`, `privacidad.html`; textos nuevos en `hosting/lang/site-*.js`, claves `s301`+, en es/en/pt/fr/de). El portal ya no tiene páginas legales propias: los enlaces «Privacidad» y «Términos» del pie apuntan a `https://budsin.dev/privacidad` y `https://budsin.dev/terminos`, y las rutas antiguas `#/terms` y `#/privacidad` (y los stubs `terms.html`/`privacidad.html`) redirigen allí (`components/ExternalRedirect.jsx`); se quitaron del `sitemap.xml`. El inicio de sesión del chat enlaza a ambos y a las normas (`budsin.dev/terminos#normas`).

Contenido: Budsin Chat, Budsin Music (Firestore, Jam), Budsin Pro (PayPal), fotos de perfil/imágenes (Cloudflare), publicidad, menores, retención de 14 días, derechos y contacto (`budsinjys@gmail.com`). **Al cambiar algo del sitio que afecte a datos personales (nuevo servicio, colección o proveedor), hay que actualizar esos textos y su fecha en budsin.dev.** **No son asesoría legal**: conviene que los revise un abogado, sobre todo la ley aplicable, la edad mínima y los datos de menores (Perú: Ley 29733; EE. UU.: COPPA; UE: RGPD).

### 🗑️ Budsin Chat: eliminar mi cuenta del chat (20-nov-2026)

Menú del perfil (clic en tu nombre abajo a la izquierda) → **«Eliminar mi cuenta del chat»** (rojo). Hay que escribir el nombre de usuario para activar el botón; el servidor lo vuelve a comprobar (`account.delete` con `confirm`). Qué hace (`ChatDb.eraseUser` + `eraseAccount` en `server.ts`):

- Borra el usuario (**correo, nombre, avatar o foto**), sus amistades y bloqueos, reacciones, fijados, stickers y **todos sus archivos** (imágenes, notas de voz, fotos de perfil: se borran también del disco).
- Sus **mensajes** quedan vacíos y marcados como borrados (las filas se mantienen para que las respuestas sigan funcionando) y desaparecen **en vivo** para los demás.
- **Grupos de clase**: si era dueña, pasa a la persona más antigua; si era la última, se borra el grupo y se libera el nombre.
- **Se conserva** únicamente lo que está en un **reporte abierto** (el mensaje reportado y su archivo) hasta que un admin lo cierre; luego lo borra la retención de 14 días.
- **Una sanción activa no se borra así**: con silencio o suspensión de medios vigentes responde `delete_blocked_sanction`. Un baneado no puede conectarse, así que no puede borrarse.
- La cuenta de Google **no se toca**; al volver a entrar se empieza de cero (cuenta nueva, con sus esperas para subir archivos).
- Los otros dispositivos con la sesión abierta reciben `account_deleted` y vuelven a la pantalla de entrada. Borrar los datos locales `bc_*` es automático.
- Esto cumple lo que prometen la Política de Privacidad (budsin.dev) y el derecho de supresión; para el chat ya no hace falta escribir al correo, aunque sigue disponible.

Pruebas: 4 en `server.test.ts` («eliminar mi cuenta del chat») y la prueba de navegador `t71`.

### 👤 That's Not My Neighbor (nuevo, 20-nov-2026)

Juego de terror y deducción hecho con Godot 4.5 (exportación web **sin hilos**, así que **no necesita** las cabeceras COOP/COEP). La página `public/thats-not-my-neighbor/index.html` es la original del juego con los assets obligatorios de Budsin (favicon, GTM, AdSense, `classroom-hotkey.js`) y sin el Rocket Loader de Cloudflare. El motor (`ThatNot.js`, 272 KB) y los worklets de audio sí están en git; **`ThatNot.pck` y `ThatNot.wasm` están en `.gitignore`**.

**Instalar o actualizar en el VPS** (como el usuario que despliega, p. ej. `github-runner`; solo la primera vez o si el juego cambia):

```bash
python3 app/scripts/tnmn-fetch.py --root /var/www/budsin-games-web/public/thats-not-my-neighbor
```

El script baja los dos archivos de la fuente original, comprueba el tamaño exacto (448 327 748 y 36 145 869 bytes) y renombra solo al terminar. Si el juego se actualiza, cambian los tamaños: se corrigen en `FILES` del script (los declara `GODOT_CONFIG.fileSizes` de la página original). Cloudflare cachea archivos de hasta 512 MB en el plan gratuito, así que el `.pck` entra. Probado el 20-nov-2026 en Chromium: descarga, carga y llega a la pantalla de título.

Contenido de terceros: pertenece a sus creadores (Nacho Collective); si lo piden, se retira (ver Términos, derechos de autor).

### 🔊 Soundboard con MyInstants (20-nov-2026)

**Problema:** muchas redes de colegio (Fortinet) bloquean `myinstants.com`, así que el navegador no puede pedirle nada. **Solución:** el navegador le pide los sonidos a `games.budsin.dev` y el servidor de Budsin Music (que ya existe) los baja de MyInstants, los guarda en disco y los entrega. Excepción autorizada por el usuario a la regla de «nada de servidores fuera de `public/`» (ver `AGENTS.md`).

- **Rutas** (bajo `/api/music/*`, así que Caddy no cambia): `GET /api/music/sb/search?q=` (vacío = tendencias; 36–60 resultados, caché 10 min, 30 por minuto) y `GET /api/music/sb/mp3/<nombre>.mp3` (audio con Range, caché en disco, 180 por minuto). Código en `server/music/app/lib/instants.ts`.
- **No es un proxy abierto:** el host es fijo y solo se pide `/media/sounds/<nombre>.mp3` con `NAME_RE` (`[A-Za-z0-9_.%-]`, sin `..` ni `/`), máx. 3 MB, tiene que contestar `audio/*`. Un fallo se recuerda 10 min para no insistir. MyInstants no tiene API pública: la búsqueda lee su HTML; si cambia, la búsqueda devuelve vacío y el soundboard usa su lista original.
- **Soundboard** (`public/clsoundboard.html` + `public/clsoundboard-main.js`): al abrir muestra las tendencias de MyInstants; al escribir en el buscador (350 ms) busca en MyInstants. Etiqueta «🌐 MyInstants». **Si el servidor, MyInstants o la red fallan (o tardan más de 6 s), vuelve la lista original** (los 1 800 sonidos de `bubblfan/soundboard`, etiqueta «📁 Lista original») y no se reintenta durante 60 s; si MyInstants contesta sin resultados, se busca en la lista original. Favoritos y descarga funcionan con ambos orígenes.
- **Instalar en el VPS:** `sudo bash server/music/install.sh` (idempotente) para que el servicio cargue las rutas nuevas. Hasta entonces el soundboard usa la lista original sin errores. Variables opcionales: `INSTANTS_BASE`, `INSTANTS_CACHE_DIR`, `INSTANTS_CACHE_MAX_GB` (1), `INSTANTS_TIMEOUT_MS` (8000), `INSTANTS_MAX_BYTES`.
- **Pruebas:** `lib/instants.test.ts` (6) y `routes/instants.test.ts` (3); más una prueba de navegador con el servidor caído, con 502 y funcionando. Los sonidos son de terceros: si lo piden, se retiran (ver Términos).

## Panel admin de Budsin Music (3-dic-2026)
- **Qué es**: `public/musica/admin.html` (solo administradores; `noindex`) muestra en vivo, cada 5 s: oyentes ahora, cuántos suenan, cuántos con cuenta, canciones por minuto (última hora), más pedidas, últimos cambios y salud del servicio.
- **De dónde salen los datos**: el reproductor manda un latido `POST /api/music/presence` cada 30 s y al dar play/pausa: `sid` (id aleatorio de la pestaña, `sessionStorage`), canción (`id`, `title`, `artist`) y `playing`; con `Authorization: Bearer <token de Firebase>` solo si hay sesión. Nunca IP ni dispositivo.
- **Dónde viven**: `lib/presence.ts`, **solo en memoria** del servicio, 24 h (máx. 5000 sesiones y 30 000 eventos). Un reinicio los borra.
- **Acceso**: `GET /api/music/admin/live` verifica el token de Firebase (`lib/firebaseAuth.ts`, copia del verificador del chat) y exige que el correo esté verificado y figure en `MUSIC_ADMIN_EMAILS` (`/etc/budsin-music.env`). Sin token o con otro correo: 401/403 y ningún dato.
- Excepción y límites: `docs/EXCEPCIONES.md`. Pendiente: avisar en la política de privacidad.
- **Posición y «saltadas» (3-dic-2026)**: el latido incluye `pos` y `dur` (segundos). Al cambiar de canción se calcula cuánto de la anterior se oyó; menos del 30 % cuenta como «saltada». El panel muestra el % medio escuchado, el % de saltadas, una barra de progreso por oyente y el % de cada cambio. Rediseño del panel con tarjetas, chips de color y gráfica por minuto.

## Proxy de Geometry Dash (3-dic-2026)
- `server/data/app/lib/gdProxy.ts`, ruta `POST /api/data/gd?url=<URL de RobTop codificada>`. Mismo formato que los proxies del autor (`base + encodeURIComponent(url)`), así que el port no necesita más cambios que añadir la base a `__gdProxyBases` y `__gdAccountProxyBases`; eso lo hace `app/scripts/gd-sync.py` (constante `OWN_PROXY`).
- Reglas y límites: `docs/EXCEPCIONES.md`. Pruebas: `server/data/app/lib/gdProxy.test.ts`.
- Canciones: el juego pide `GET geometrydashfiles.b-cdn.net/...` por el mismo proxy; `gdProxy.ts` las descarga con tope de 25 MB y tipo comprobado. Las de Newgrounds (`/audio/download/<id>`) se resuelven con el enlace oficial de `getGJSongInfo` (`audio.ngfiles.com`), porque newgrounds.com da 403 a la IP del VPS. `MemoryMax` de `budsin-data` subido a 384 MB (cada canción se guarda entera en memoria mientras baja). Desde el 4-dic-2026 RobTop sirve parte de las canciones desde `geometrydashcontent.b-cdn.net/songs/<id>`: `songUrlFromInfo` también acepta ese host (ruta estricta); antes esas canciones daban 404 «song not available».
- **Niveles grandes (4-dic-2026):** `gdProxy.ts` cortaba en silencio toda respuesta POST a 2 MiB (`slice`), así que los niveles grandes llegaban cortados y el juego decía «level download failed» (5 en 24 h cortados justo en el tope y 83 rozándolo). Ahora `downloadGJLevel22.php` admite hasta 8 MiB (`MAX_LEVEL_RESPONSE`, tiempo de espera 25 s) y ya **nada se recorta en silencio**: si una respuesta pasa del tope, el proxy devuelve 502 «response too big». Prueba nueva en `gdProxy.test.ts` (14 en verde).
- Velocidad de las canciones: se envían en streaming mientras bajan de Newgrounds (con `content-length`) y con `content-encoding: identity`, porque Caddy les aplicaba gzip (inútil con mp3, retrasaba el primer byte ~2 s). Mediciones: 7,3 MB en frío 7,8 s → 4,4 s; en caché 3,3 s → 2,1 s.
