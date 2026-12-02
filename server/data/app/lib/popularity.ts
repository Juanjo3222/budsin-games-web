// Contadores de popularidad («Más jugados»): sustituye a la colección `game_popularity` de Firestore (que gastaba
// ~97 lecturas por cada visita al portal). Aquí son un contador por juego en SQLite; el ranking se sirve desde memoria.
//
// Son datos públicos y de bajo valor (un número por juego), así que las defensas son solo contra abuso grueso:
// el href tiene formato acotado, hay un tope de juegos distintos, un mismo visitante no suma dos veces el mismo juego
// en 20 s y cada visitante tiene un máximo de golpes por minuto. No se guarda IP ni nada personal.
import { Database } from "bun:sqlite";

export const HREF_RE = /^[A-Za-z0-9._\-/ %()+,'!&]{1,160}$/;
export const validHref = (h: unknown): h is string => typeof h === "string" && HREF_RE.test(h) && !h.includes("..");
export const MAX_GAMES = 2000;
const DEDUPE_MS = 20_000;
const PER_MINUTE = 60;

export class PopularityDb {
  private db: Database;
  private cache: { at: number; map: Record<string, number> } | null = null;
  private seen = new Map<string, number>();   // `${visitor}|${href}` -> last hit (ms)
  private minute = new Map<string, { start: number; n: number }>();
  private games: number;

  constructor(path: string, private now: () => number = Date.now) {
    this.db = new Database(path, { create: true });
    this.db.exec("PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL;");
    this.db.exec(`CREATE TABLE IF NOT EXISTS popularity (
      href TEXT PRIMARY KEY, name TEXT NOT NULL DEFAULT '', hits INTEGER NOT NULL DEFAULT 0, updated_at INTEGER NOT NULL DEFAULT 0
    )`);
    this.games = (this.db.query("SELECT COUNT(*) AS n FROM popularity").get() as { n: number }).n;
  }

  /** "ok" (counted), "dup" (same visitor and game within 20 s: ignored), "limit" (too many hits per minute), "bad" (invalid), "full". */
  hit(visitor: string, hrefIn: unknown, nameIn: unknown): "ok" | "dup" | "limit" | "bad" | "full" {
    if (!validHref(hrefIn)) return "bad";
    const href = hrefIn;
    const name = String(nameIn ?? "").replace(/[\u0000-\u001f\u007f<>]/g, " ").trim().slice(0, 80);
    const t = this.now();
    const w = this.minute.get(visitor);
    if (!w || t - w.start >= 60_000) this.minute.set(visitor, { start: t, n: 1 });
    else if (++w.n > PER_MINUTE) return "limit";
    const key = `${visitor}|${href}`;
    const last = this.seen.get(key);
    if (last !== undefined && t - last < DEDUPE_MS) return "dup";
    const row = this.db.query("SELECT 1 FROM popularity WHERE href = ?").get(href);
    if (!row && this.games >= MAX_GAMES) return "full";
    this.db.query(
      `INSERT INTO popularity (href, name, hits, updated_at) VALUES (?, ?, 1, ?)
       ON CONFLICT(href) DO UPDATE SET hits = hits + 1, name = CASE WHEN excluded.name != '' THEN excluded.name ELSE name END, updated_at = excluded.updated_at`,
    ).run(href, name, t);
    if (!row) this.games++;
    this.seen.set(key, t);
    if (this.seen.size > 20_000) this.sweep(t);
    return "ok";
  }

  /** Cumulative counters as {href: hits}, kept in memory for 30 s. */
  ranking(): { at: number; map: Record<string, number> } {
    const t = this.now();
    if (this.cache && t - this.cache.at < 30_000) return this.cache;
    const map: Record<string, number> = {};
    for (const r of this.db.query("SELECT href, hits FROM popularity").all() as { href: string; hits: number }[]) map[r.href] = r.hits;
    this.cache = { at: t, map };
    return this.cache;
  }

  /** One-time import (adds to what is there). Returns how many games were written. */
  importCounts(rows: { href: string; name?: string; hits: number }[]): number {
    const stmt = this.db.query(
      `INSERT INTO popularity (href, name, hits, updated_at) VALUES (?, ?, ?, ?)
       ON CONFLICT(href) DO UPDATE SET hits = hits + excluded.hits`,
    );
    let n = 0;
    this.db.transaction(() => {
      for (const r of rows) {
        if (!validHref(r.href) || !Number.isFinite(r.hits) || r.hits < 0) continue;
        stmt.run(r.href, String(r.name ?? "").slice(0, 80), Math.floor(r.hits), this.now());
        n++;
      }
    })();
    this.games = (this.db.query("SELECT COUNT(*) AS n FROM popularity").get() as { n: number }).n;
    this.cache = null;
    return n;
  }

  private sweep(t: number) {
    for (const [k, v] of this.seen) if (t - v > DEDUPE_MS) this.seen.delete(k);
    for (const [k, v] of this.minute) if (t - v.start > 60_000) this.minute.delete(k);
  }

  close() { this.db.close(); }
}
