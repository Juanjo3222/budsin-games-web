// Panel admin de Budsin Music: quién escucha qué, en vivo. SOLO en memoria, se borra a las 24 h (ver docs/EXCEPCIONES.md).
// Nunca guarda IP ni datos del dispositivo. Una sesión = una pestaña (id aleatorio del cliente).
import type { Claims } from "./firebaseAuth";

export const RETENTION_MS = 24 * 3600_000;
export const LIVE_MS = 75_000;          // una sesión cuenta como "escuchando ahora" si habló hace menos de esto
export const MAX_SESSIONS = 5000;
export const MAX_EVENTS = 30000;
export const MIN_GAP_MS = 8_000;        // máx. un latido cada 8 s por sesión

export const SID_RE = /^[A-Za-z0-9_-]{8,40}$/;

export interface Beat { sid: string; id: string; title: string; artist: string; playing: boolean }
export interface Session {
  sid: string; tag: string; first: number; last: number;
  uid?: string; email?: string; name?: string;
  id: string; title: string; artist: string; playing: boolean; since: number;
}
interface TrackEvent { t: number; sid: string; id: string; title: string; artist: string }

const clip = (v: unknown, n: number) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, n);

export class Presence {
  private sessions = new Map<string, Session>();
  private events: TrackEvent[] = [];
  private counter = 0;

  /** Registra un latido. Devuelve false si se ignora (id inválido, demasiado seguido o lleno). */
  beat(b: Beat, who: Claims | null, now = Date.now()): boolean {
    if (!b || !SID_RE.test(String(b.sid))) return false;
    this.sweep(now);
    let s = this.sessions.get(b.sid);
    if (s && now - s.last < MIN_GAP_MS) return false;
    if (!s) {
      if (this.sessions.size >= MAX_SESSIONS) return false;
      s = { sid: b.sid, tag: `oyente #${++this.counter}`, first: now, last: now, id: "", title: "", artist: "", playing: false, since: now };
      this.sessions.set(b.sid, s);
    }
    const id = clip(b.id, 80), title = clip(b.title, 140), artist = clip(b.artist, 140);
    if (id && id !== s.id) {
      s.since = now;
      this.events.push({ t: now, sid: s.sid, id, title, artist });
      if (this.events.length > MAX_EVENTS) this.events.splice(0, this.events.length - MAX_EVENTS);
    }
    s.id = id; s.title = title; s.artist = artist; s.playing = b.playing === true; s.last = now;
    if (who) { s.uid = who.uid; s.email = who.email; s.name = clip(who.name, 80); }
    return true;
  }

  sweep(now = Date.now()) {
    const cut = now - RETENTION_MS;
    for (const [k, s] of this.sessions) if (s.last < cut) this.sessions.delete(k);
    let i = 0;
    while (i < this.events.length && this.events[i].t < cut) i++;
    if (i) this.events.splice(0, i);
  }

  snapshot(now = Date.now()) {
    this.sweep(now);
    const live = [...this.sessions.values()].filter((s) => now - s.last <= LIVE_MS).sort((a, b) => b.last - a.last);
    const sessionTag = new Map([...this.sessions.values()].map((s) => [s.sid, s]));
    const per: Record<string, number> = {};
    for (const e of this.events) {
      if (now - e.t > 3600_000) continue;
      const m = Math.floor((now - e.t) / 60_000);
      per[m] = (per[m] ?? 0) + 1;
    }
    const perMinute = Array.from({ length: 60 }, (_, m) => per[59 - m] ?? 0);   // más viejo → más nuevo
    const top = new Map<string, { title: string; artist: string; plays: number }>();
    for (const e of this.events) {
      if (now - e.t > 3600_000) continue;
      const k = `${e.title}\u0000${e.artist}`;
      const cur = top.get(k) ?? { title: e.title, artist: e.artist, plays: 0 };
      cur.plays++; top.set(k, cur);
    }
    return {
      now,
      listeners: live.length,
      playing: live.filter((s) => s.playing).length,
      signedIn: live.filter((s) => s.uid).length,
      sessions24h: this.sessions.size,
      live: live.map((s) => ({ tag: s.tag, account: s.uid ? { email: s.email, name: s.name } : null, title: s.title, artist: s.artist, playing: s.playing, sinceSec: Math.round((now - s.since) / 1000), lastSec: Math.round((now - s.last) / 1000) })),
      recent: this.events.slice(-40).reverse().map((e) => { const s = sessionTag.get(e.sid); return { agoSec: Math.round((now - e.t) / 1000), tag: s?.tag ?? "?", account: s?.uid ? s.email : null, title: e.title, artist: e.artist }; }),
      perMinute,
      top: [...top.values()].sort((a, b) => b.plays - a.plays).slice(0, 12),
    };
  }

  reset() { this.sessions.clear(); this.events = []; this.counter = 0; }
}

export const presence = new Presence();

export function adminEmails(env = process.env.MUSIC_ADMIN_EMAILS): Set<string> {
  return new Set(String(env ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean));
}
