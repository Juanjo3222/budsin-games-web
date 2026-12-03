import { expect, test } from "bun:test";
import { Presence, RETENTION_MS, adminEmails } from "./presence";

const beat = (sid: string, id = "t1", playing = true) => ({ sid, id, title: "Song " + id, artist: "Art", playing });
const claims = { uid: "u1", email: "a@b.c", emailVerified: true, name: "Ana" };

test("anonymous session gets a tag; signed-in shows the account", () => {
  const p = new Presence(); const t = 1_000_000;
  expect(p.beat(beat("sess-aaaaaa"), null, t)).toBe(true);
  expect(p.beat(beat("sess-bbbbbb"), claims, t)).toBe(true);
  const s = p.snapshot(t + 1000);
  expect(s.listeners).toBe(2); expect(s.signedIn).toBe(1);
  expect(s.live.find((x) => x.tag === "oyente #1")?.account).toBeNull();
  expect(s.live.find((x) => x.tag === "oyente #2")?.account).toEqual({ email: "a@b.c", name: "Ana" });
});

test("bad session ids and too-frequent beats are ignored", () => {
  const p = new Presence(); const t = 5_000_000;
  expect(p.beat(beat("x"), null, t)).toBe(false);
  expect(p.beat(beat("../../etc/passwd"), null, t)).toBe(false);
  expect(p.beat(beat("sess-aaaaaa"), null, t)).toBe(true);
  expect(p.beat(beat("sess-aaaaaa", "t2"), null, t + 2000)).toBe(false);
  expect(p.beat(beat("sess-aaaaaa", "t2"), null, t + 9000)).toBe(true);
});

test("a track change is one event; sessions leave 'live' after 75 s", () => {
  const p = new Presence(); const t = 9_000_000;
  p.beat(beat("sess-aaaaaa", "t1"), null, t);
  p.beat(beat("sess-aaaaaa", "t1"), null, t + 10_000);   // mismo tema: sin evento nuevo
  p.beat(beat("sess-aaaaaa", "t2"), null, t + 20_000);
  const s = p.snapshot(t + 30_000);
  expect(s.recent.length).toBe(2); expect(s.top.length).toBe(2);
  expect(p.snapshot(t + 20_000 + 76_000).listeners).toBe(0);
});

test("everything is dropped after 24 h", () => {
  const p = new Presence(); const t = 20_000_000;
  p.beat(beat("sess-aaaaaa"), claims, t);
  const s = p.snapshot(t + RETENTION_MS + 1);
  expect(s.sessions24h).toBe(0); expect(s.recent.length).toBe(0);
});

test("text is clipped and control chars removed; no ip field exists", () => {
  const p = new Presence(); const t = 30_000_000;
  p.beat({ sid: "sess-aaaaaa", id: "x", title: "a\n" + "b".repeat(500), artist: "c", playing: true }, null, t);
  const s = p.snapshot(t);
  expect(s.live[0].title.length).toBeLessThanOrEqual(140); expect(s.live[0].title.includes("\n")).toBe(false);
  expect(JSON.stringify(s)).not.toMatch(/"ip"/);
});

test("admin list parses emails case-insensitively", () => {
  expect(adminEmails(" A@b.c , d@e.f ,").has("a@b.c")).toBe(true);
  expect(adminEmails("").size).toBe(0);
});

test("leaving a track early is a skip; finishing most of it is not", () => {
  const p = new Presence(); const t = 40_000_000;
  p.beat({ ...beat("sess-aaaaaa", "t1"), pos: 5, dur: 200 }, null, t);
  p.beat({ ...beat("sess-aaaaaa", "t2"), pos: 3, dur: 180 }, null, t + 10_000);      // dejó t1 al 2.5 %
  p.beat({ ...beat("sess-aaaaaa", "t2"), pos: 150, dur: 180 }, null, t + 40_000);
  p.beat({ ...beat("sess-aaaaaa", "t3"), pos: 1, dur: 210 }, null, t + 60_000);      // dejó t2 al 83 %
  const s = p.snapshot(t + 61_000);
  const byTitle = Object.fromEntries(s.recent.map((e) => [e.title, e]));
  expect(byTitle["Song t1"].skipped).toBe(true);
  expect(byTitle["Song t2"].skipped).toBe(false); expect(byTitle["Song t2"].listenedPct).toBe(83);
  expect(byTitle["Song t3"].listenedPct).toBeNull();                                  // sigue sonando
  expect(s.skipPct).toBe(50);
  expect(s.live[0].pct).toBe(0);
});

test("garbage positions are ignored", () => {
  const p = new Presence(); const t = 50_000_000;
  p.beat({ ...beat("sess-aaaaaa", "t1"), pos: -5, dur: Infinity }, null, t);
  p.beat({ ...beat("sess-aaaaaa", "t2"), pos: NaN as never, dur: 1e12 }, null, t + 10_000);
  expect(p.snapshot(t + 11_000).live[0].pct).toBeNull();
});
