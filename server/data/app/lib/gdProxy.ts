// Proxy del servidor de Geometry Dash (RobTop) para el port web. Existe porque las redes de colegio bloquean los proxies
// *.workers.dev del autor: este va en nuestro propio dominio. NO es un proxy abierto: solo POST a www.boomlings.com/database/*.php,
// cuerpo pequeño, límite por visitante, CORS solo para budsin.dev. Nunca registra ni guarda cuerpos (incluyen contraseñas de GD).
export const GD_HOSTS = new Set(["www.boomlings.com", "boomlings.com"]);
export const GD_PATH_RE = /^\/database\/(accounts\/)?[A-Za-z0-9_]{1,60}\.php$/;
export const MAX_BODY = 16 * 1024;
export const MAX_RESPONSE = 2 * 1024 * 1024;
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

export function corsHeaders(origin: string | null): Record<string, string> {
  const h: Record<string, string> = { Vary: "Origin", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" };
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
  if (req.method !== "POST") return err(405, "POST only");
  const target = gdTarget(new URL(req.url).searchParams.get("url"));
  if (!target) return err(400, "target not allowed");
  const origin = req.headers.get("origin");
  if (origin && !ORIGIN_RE.test(origin)) return err(403, "origin not allowed");
  if (!limiter.allow(who)) return err(429, "slow down");
  if (limiter.inflight >= MAX_INFLIGHT) return err(503, "busy");
  const body = await req.text();
  if (body.length > MAX_BODY) return err(413, "too big");
  limiter.inflight++;
  try {
    const up = await fetchImpl(target, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": "" }, body, signal: AbortSignal.timeout(10_000), redirect: "manual" });
    const text = (await up.text()).slice(0, MAX_RESPONSE);
    return new Response(text, { status: up.status >= 200 && up.status < 600 ? up.status : 502, headers: { ...cors, "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
  } catch {
    return err(502, "upstream failed");
  } finally {
    limiter.inflight--;
  }
}
