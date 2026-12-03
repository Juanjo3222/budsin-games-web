// Budsin Data: datos pequeños del sitio en SQLite, para no depender de las cuotas de Firestore.
// Fase 1: contadores de popularidad. Además, /api/data/gd: proxy del servidor de Geometry Dash (ver lib/gdProxy.ts). Escucha solo en 127.0.0.1; Caddy reenvía /api/data/*.
import path from "node:path";
import { mkdirSync } from "node:fs";
import { PopularityDb } from "./lib/popularity";
import { gdProxy } from "./lib/gdProxy";

const port = Number(process.env.DATA_PORT) || 3106;
const dataDir = process.env.DATA_DIR || path.join(process.cwd(), "data");
mkdirSync(dataDir, { recursive: true });
const pop = new PopularityDb(path.join(dataDir, "data.sqlite"));

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...headers } });

/** Quién es el visitante, solo para los límites en memoria (nunca se guarda). */
function visitor(req: Request, ip: string | undefined): string {
  return req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || ip || "?";
}

export function handler(req: Request, ip?: string): Response | Promise<Response> {
  const url = new URL(req.url);
  if (url.pathname === "/api/data/gd") return gdProxy(req, visitor(req, ip));
  if (url.pathname === "/api/data/health") return json({ ok: true, games: Object.keys(pop.ranking().map).length });
  if (url.pathname === "/api/data/popularity" && req.method === "GET") {
    const r = pop.ranking();
    return json({ at: r.at, map: r.map }, 200, { "cache-control": "public, max-age=60" });
  }
  if (url.pathname === "/api/data/popularity/hit" && req.method === "POST") {
    return (async () => {
      const text = await req.text();
      if (text.length > 1024) return json({ error: "too big" }, 413);
      let b: { href?: unknown; name?: unknown };
      try { b = JSON.parse(text); } catch { return json({ error: "bad json" }, 400); }
      const r = pop.hit(visitor(req, ip), b.href, b.name);
      if (r === "bad") return json({ error: "invalid href" }, 400);
      if (r === "limit") return json({ error: "slow down" }, 429);
      if (r === "full") return json({ error: "full" }, 507);
      return json({ ok: true, counted: r === "ok" }, 200, { "cache-control": "no-store" });
    })();
  }
  return json({ error: "not found" }, 404);
}

if (import.meta.main) {
  Bun.serve({ hostname: "127.0.0.1", port, fetch: (req, server) => handler(req, server.requestIP(req)?.address) });
  console.log(`[data] listening on 127.0.0.1:${port}, db ${path.join(dataDir, "data.sqlite")}`);
}
