// Proxy del servidor de Geometry Dash (RobTop) para el port web. Existe porque las redes de colegio bloquean los proxies
// *.workers.dev del autor: este va en nuestro propio dominio. NO es un proxy abierto: solo POST a www.boomlings.com/database/*.php,
// cuerpo pequeño, límite por visitante, CORS solo para budsin.dev. Nunca registra ni guarda cuerpos (incluyen contraseñas de GD).
export const GD_HOSTS = new Set(["www.boomlings.com", "boomlings.com"]);
export const GD_PATH_RE = /^\/database\/(accounts\/)?[A-Za-z0-9_]{1,60}\.php$/;
export const MAX_BODY = 16 * 1024;
export const MAX_RESPONSE = 2 * 1024 * 1024;
export const MAX_LEVEL_RESPONSE = 8 * 1024 * 1024;   // downloadGJLevel22.php: los niveles grandes pasan de 2 MiB y cortados no se pueden leer
export const MAX_FILE = 25 * 1024 * 1024;   // canciones del CDN de RobTop
export const CDN_HOST = "geometrydashfiles.b-cdn.net";
export const CDN_PATH_RE = /^\/[A-Za-z0-9_\-./]{1,120}$/;
const FILE_TYPES = /^(audio\/[a-z0-9.+-]+|application\/(ogg|octet-stream)|text\/plain)\b/i;
export const PER_MINUTE = 120;
export const MAX_INFLIGHT = 25;
export const ORIGIN_RE = /^https:\/\/([a-z0-9-]+\.)*budsin\.dev$/;

/** Devuelve la URL de RobTop si el destino está permitido; si no, null. El juego a veces pide http://: se sube a https. */
export function gdTarget(raw: string | null): URL | null {
  if (!raw || raw.length > 300) return null;
  let u: URL;
  try { u = new URL(raw); } catch { return null; }
  if ((u.protocol !== "https:" && u.protocol !== "http:") || u.port || u.username || u.password || u.hash) return null;
  if (!GD_HOSTS.has(u.hostname) || !GD_PATH_RE.test(u.pathname)) return null;
  return new URL(`https://www.boomlings.com${u.pathname}${u.search}`);
}

/** Archivos (GET) del CDN de RobTop: canciones y datos del juego. Solo ese host, por https. */
export function cdnTarget(raw: string | null): URL | null {
  if (!raw || raw.length > 400) return null;
  let u: URL;
  try { u = new URL(raw); } catch { return null; }
  if ((u.protocol !== "https:" && u.protocol !== "http:") || u.port || u.username || u.password || u.hash) return null;
  if (u.hostname !== CDN_HOST || !CDN_PATH_RE.test(u.pathname) || u.pathname.includes("..")) return null;
  return new URL(`https://${CDN_HOST}${u.pathname}${u.search}`);
}

async function readCapped(res: Response, max: number): Promise<Uint8Array | null> {
  const reader = res.body?.getReader();
  if (!reader) return new Uint8Array(0);
  const chunks: Uint8Array[] = []; let n = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    n += value.length;
    if (n > max) { await reader.cancel().catch(() => {}); return null; }
    chunks.push(value);
  }
  const out = new Uint8Array(n); let o = 0;
  for (const c of chunks) { out.set(c, o); o += c.length; }
  return out;
}

/* Canciones de Newgrounds: el juego pide www.newgrounds.com/audio/download/<id>, que bloquea la IP del VPS. En su lugar se le pregunta
 * a la API de RobTop (getGJSongInfo) el enlace oficial de la canción, y solo se descarga si apunta a audio.ngfiles.com o al CDN propio de RobTop (geometrydashcontent.b-cdn.net/songs/<id>). */
export const NG_DL_RE = /^\/audio\/download\/(\d{1,9})$/;
export const SONG_HOST = "audio.ngfiles.com";
export const SONG_PATH_RE = /^\/\d{1,9}\/[A-Za-z0-9_.()%+,'!&\- ]{1,200}\.(mp3|ogg)$/i;
// RobTop ya sirve parte de las canciones desde su propio CDN (dic-2026): mismo dueño que geometrydashfiles.b-cdn.net, ruta estricta /songs/<id>.mp3|ogg.
export const SONG_CDN_HOST = "geometrydashcontent.b-cdn.net";
export const SONG_CDN_PATH_RE = /^\/songs\/\d{1,9}\.(mp3|ogg)$/i;
export const SONG_CACHE_BYTES = 40 * 1024 * 1024;
export const MAX_SONGS_INFLIGHT = 3;   // cada canción se guarda entera en memoria mientras baja
let songsInflight = 0;

export function ngSongId(raw: string | null): string | null {
  if (!raw || raw.length > 120) return null;
  let u: URL;
  try { u = new URL(raw); } catch { return null; }
  if ((u.protocol !== "https:" && u.protocol !== "http:") || u.port || u.username || u.password) return null;
  if (u.hostname !== "www.newgrounds.com" && u.hostname !== "newgrounds.com") return null;
  return NG_DL_RE.exec(u.pathname)?.[1] ?? null;
}

/** Saca el enlace del campo 10 de la respuesta de getGJSongInfo y lo valida. */
export function songUrlFromInfo(text: string): URL | null {
  const parts = text.split("~|~");
  for (let i = 0; i + 1 < parts.length; i += 2) {
    if (parts[i] !== "10") continue;
    try {
      const u = new URL(decodeURIComponent(parts[i + 1]));
      if (u.protocol !== "https:" && u.protocol !== "http:") return null;
      if (u.port || u.username || u.password) return null;
      const path = decodeURIComponent(u.pathname);
      if (u.hostname === SONG_HOST && SONG_PATH_RE.test(path)) return new URL(`https://${SONG_HOST}${u.pathname}${u.search}`);
      if (u.hostname === SONG_CDN_HOST && SONG_CDN_PATH_RE.test(path) && !path.includes("..")) return new URL(`https://${SONG_CDN_HOST}${u.pathname}${u.search}`);
      return null;
    } catch { return null; }
  }
  return null;
}

export class SongCache {
  private m = new Map<string, { b: Uint8Array; t: number; type: string }>();
  private bytes = 0;
  get(id: string, now = Date.now()) {
    const e = this.m.get(id);
    if (!e) return null;
    if (now - e.t > 3600_000) { this.bytes -= e.b.length; this.m.delete(id); return null; }
    this.m.delete(id); this.m.set(id, e);   // más reciente al final
    return e;
  }
  set(id: string, b: Uint8Array, type: string, now = Date.now()) {
    if (b.length > SONG_CACHE_BYTES / 2) return;
    while (this.bytes + b.length > SONG_CACHE_BYTES && this.m.size) { const k = this.m.keys().next().value as string; this.bytes -= this.m.get(k)!.b.length; this.m.delete(k); }
    this.m.set(id, { b, t: now, type }); this.bytes += b.length;
  }
  get size() { return this.m.size; }
}
export const songCache = new SongCache();

/** Cabeceras de un archivo de audio. `content-encoding: identity` evita que Caddy lo comprima con gzip (inútil con mp3, gasta CPU y retrasa el primer byte). */
function fileHeaders(cors: Record<string, string>, type: string, length?: number): Record<string, string> {
  const h: Record<string, string> = { ...cors, "content-type": type, "content-encoding": "identity", "cache-control": "no-store" };
  if (length !== undefined) h["content-length"] = String(length);
  return h;
}

export function corsHeaders(origin: string | null): Record<string, string> {
  const h: Record<string, string> = { Vary: "Origin", "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" };
  if (origin && ORIGIN_RE.test(origin)) h["Access-Control-Allow-Origin"] = origin;
  return h;
}

export class GdLimiter {
  private hits = new Map<string, { n: number; t: number }>();
  inflight = 0;
  allow(who: string, now = Date.now()): boolean {
    if (this.hits.size > 5000) for (const [k, v] of this.hits) if (now - v.t > 60_000) this.hits.delete(k);
    const h = this.hits.get(who);
    if (!h || now - h.t > 60_000) { this.hits.set(who, { n: 1, t: now }); return true; }
    return ++h.n <= PER_MINUTE;
  }
}
export const limiter = new GdLimiter();

export async function gdProxy(req: Request, who: string, fetchImpl: typeof fetch = fetch): Promise<Response> {
  const cors = corsHeaders(req.headers.get("origin"));
  const err = (status: number, msg: string) => new Response(msg, { status, headers: { ...cors, "content-type": "text/plain", "cache-control": "no-store" } });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST" && req.method !== "GET") return err(405, "GET or POST only");
  const param = new URL(req.url).searchParams.get("url");
  const songId = req.method === "GET" ? ngSongId(param) : null;
  const target = songId ? null : req.method === "GET" ? cdnTarget(param) : gdTarget(param);
  if (!target && !songId) return err(400, "target not allowed");
  const origin = req.headers.get("origin");
  if (origin && !ORIGIN_RE.test(origin)) return err(403, "origin not allowed");
  if (!limiter.allow(who)) return err(429, "slow down");
  if (limiter.inflight >= MAX_INFLIGHT) return err(503, "busy");
  if (songId) {
    const hit = songCache.get(songId);
    if (hit) return new Response(hit.b, { status: 200, headers: fileHeaders(cors, hit.type, hit.b.length) });
    if (songsInflight >= MAX_SONGS_INFLIGHT) return err(503, "busy");
    songsInflight++;
    limiter.inflight++;
    let handedOff = false;   // si la respuesta va en streaming, el contador se libera al terminar el stream
    try {
      const info = await fetchImpl(new URL("https://www.boomlings.com/database/getGJSongInfo.php"), { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": "" }, body: `secret=Wmfd2893gb7&songID=${songId}`, signal: AbortSignal.timeout(10_000), redirect: "manual" });
      const file = info.ok ? songUrlFromInfo((await info.text()).slice(0, 8192)) : null;
      if (!file) return err(404, "song not available");
      const up = await fetchImpl(file, { method: "GET", headers: { "User-Agent": "BudsinGD/1.0" }, signal: AbortSignal.timeout(90_000), redirect: "manual" });
      if (!up.ok) return err(up.status >= 400 && up.status < 600 ? up.status : 502, "upstream status");
      const type = up.headers.get("content-type") ?? "";
      if (!/^audio\//i.test(type)) return err(502, "unexpected type");
      const len = Number(up.headers.get("content-length"));
      if (up.body && Number.isFinite(len) && len > 0 && len <= MAX_FILE) {
        // Streaming: el alumno empieza a recibir mientras aún baja de Newgrounds (antes se esperaba al archivo entero).
        const reader = up.body.getReader();
        const chunks: Uint8Array[] = []; let n = 0; let released = false;
        const release = () => { if (!released) { released = true; songsInflight--; limiter.inflight--; } };
        handedOff = true;
        const stream = new ReadableStream<Uint8Array>({
          async pull(ctrl) {
            try {
              const { done, value } = await reader.read();
              if (done) {
                if (n === len) { const all = new Uint8Array(n); let o = 0; for (const c of chunks) { all.set(c, o); o += c.length; } songCache.set(songId, all, type); }
                ctrl.close(); release(); return;
              }
              n += value.length;
              if (n > len || n > MAX_FILE) { ctrl.error(new Error("too big")); reader.cancel().catch(() => {}); release(); return; }
              chunks.push(value); ctrl.enqueue(value);
            } catch (e) { ctrl.error(e); release(); }
          },
          cancel() { reader.cancel().catch(() => {}); release(); },
        });
        return new Response(stream, { status: 200, headers: fileHeaders(cors, type, len) });
      }
      const bytes = await readCapped(up, MAX_FILE);
      if (!bytes) return err(502, "file too big");
      songCache.set(songId, bytes, type);
      return new Response(bytes, { status: 200, headers: fileHeaders(cors, type, bytes.length) });
    } catch {
      return err(502, "upstream failed");
    } finally {
      if (!handedOff) { songsInflight--; limiter.inflight--; }
    }
  }
  if (req.method === "GET" && target) {
    limiter.inflight++;
    try {
      const up = await fetchImpl(target, { method: "GET", headers: { "User-Agent": "BudsinGD/1.0" }, signal: AbortSignal.timeout(20_000), redirect: "manual" });
      if (!up.ok) return err(up.status >= 400 && up.status < 600 ? up.status : 502, "upstream status");
      const type = up.headers.get("content-type") ?? "";
      if (!FILE_TYPES.test(type)) return err(502, "unexpected type");
      const bytes = await readCapped(up, MAX_FILE);
      if (!bytes) return err(502, "file too big");
      return new Response(bytes, { status: 200, headers: fileHeaders(cors, type, bytes.length) });
    } catch {
      return err(502, "upstream failed");
    } finally {
      limiter.inflight--;
    }
  }
  const body = await req.text();
  if (body.length > MAX_BODY) return err(413, "too big");
  if (!target) return err(400, "target not allowed");
  limiter.inflight++;
  try {
    const isLevel = target.pathname.endsWith("/downloadGJLevel22.php");
    const up = await fetchImpl(target, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": "" }, body, signal: AbortSignal.timeout(isLevel ? 25_000 : 10_000), redirect: "manual" });
    const text = await up.text();
    // Nunca se recorta en silencio: un nivel o una lista cortados a medias son basura para el juego; mejor un error claro.
    if (text.length > (isLevel ? MAX_LEVEL_RESPONSE : MAX_RESPONSE)) return err(502, "response too big");
    return new Response(text, { status: up.status >= 200 && up.status < 600 ? up.status : 502, headers: { ...cors, "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
  } catch {
    return err(502, "upstream failed");
  } finally {
    limiter.inflight--;
  }
}
