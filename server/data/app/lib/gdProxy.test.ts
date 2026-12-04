import { expect, test } from "bun:test";
import { gdTarget, cdnTarget, gdProxy, corsHeaders, MAX_BODY, MAX_FILE, MAX_RESPONSE, MAX_LEVEL_RESPONSE, ngSongId, songUrlFromInfo, songCache } from "./gdProxy";

const T = (p: string) => `https://www.boomlings.com/database/${p}`;
test("only boomlings /database/*.php over https is allowed", () => {
  expect(gdTarget(T("getGJLevels21.php"))?.href).toBe(T("getGJLevels21.php"));
  expect(gdTarget(T("accounts/loginGJAccount.php"))).not.toBeNull();
  expect(gdTarget("https://boomlings.com/database/x.php")?.hostname).toBe("www.boomlings.com");
  expect(gdTarget("http://www.boomlings.com/database/getGJLevels21.php")?.href).toBe(T("getGJLevels21.php"));   // http se sube a https
  expect(gdTarget("http://evil.com/database/x.php")).toBeNull();
  for (const bad of ["ftp://www.boomlings.com/database/x.php", "https://evil.com/database/x.php", "https://www.boomlings.com.evil.com/database/x.php",
    "https://www.boomlings.com/other/x.php", "https://www.boomlings.com/database/../x.php", "https://www.boomlings.com:8080/database/x.php",
    "https://user:pw@www.boomlings.com/database/x.php", "https://www.boomlings.com/database/x.html", "https://127.0.0.1/database/x.php", "", "not a url"])
    expect(gdTarget(bad)).toBeNull();
});

test("CORS only for budsin.dev origins", () => {
  expect(corsHeaders("https://games.budsin.dev")["Access-Control-Allow-Origin"]).toBe("https://games.budsin.dev");
  expect(corsHeaders("https://evil.com")["Access-Control-Allow-Origin"]).toBeUndefined();
  expect(corsHeaders("https://budsin.dev.evil.com")["Access-Control-Allow-Origin"]).toBeUndefined();
});

const req = (url: string, init: RequestInit = {}) => new Request("https://games.budsin.dev/api/data/gd?url=" + encodeURIComponent(url), init);
test("forwards a POST body and returns the upstream text with CORS", async () => {
  let seen: { url: string; body: string } | null = null;
  const f = (async (u: URL, init: RequestInit) => { seen = { url: String(u), body: String(init.body) }; return new Response("1:2:3", { status: 200 }); }) as never;
  const r = await gdProxy(req(T("getGJLevels21.php"), { method: "POST", body: "secret=x&type=4", headers: { origin: "https://games.budsin.dev" } }), "ip-1", f);
  expect(r.status).toBe(200); expect(await r.text()).toBe("1:2:3");
  expect(r.headers.get("access-control-allow-origin")).toBe("https://games.budsin.dev");
  expect(seen!.url).toBe(T("getGJLevels21.php")); expect(seen!.body).toBe("secret=x&type=4");
});

test("rejects bad targets, methods, origins and big bodies without calling upstream", async () => {
  let calls = 0;
  const f = (async () => { calls++; return new Response("x"); }) as never;
  expect((await gdProxy(req("https://evil.com/database/x.php", { method: "POST", body: "a" }), "ip-2", f)).status).toBe(400);
  expect((await gdProxy(req(T("x.php"), { method: "PUT" }), "ip-2", f)).status).toBe(405);
  expect((await gdProxy(req("https://www.newgrounds.com/other/1", { method: "GET" }), "ip-2", f)).status).toBe(400);   // GET solo al CDN de RobTop y a /audio/download/<id>
  expect((await gdProxy(req(T("x.php"), { method: "POST", body: "a", headers: { origin: "https://evil.com" } }), "ip-2", f)).status).toBe(403);
  expect((await gdProxy(req(T("x.php"), { method: "POST", body: "a".repeat(MAX_BODY + 1) }), "ip-2", f)).status).toBe(413);
  expect((await gdProxy(req(T("x.php"), { method: "OPTIONS", headers: { origin: "https://games.budsin.dev" } }), "ip-2", f)).status).toBe(204);
  expect(calls).toBe(0);
});

test("rate limit per visitor and upstream failure is a 502", async () => {
  const ok = (async () => new Response("ok")) as never;
  let last = 200;
  for (let i = 0; i < 125; i++) last = (await gdProxy(req(T("x.php"), { method: "POST", body: "a" }), "ip-rate", ok)).status;
  expect(last).toBe(429);
  const boom = (async () => { throw new Error("net"); }) as never;
  expect((await gdProxy(req(T("x.php"), { method: "POST", body: "a" }), "ip-3", boom)).status).toBe(502);
});

test("CDN targets: only geometrydashfiles.b-cdn.net, no tricks", () => {
  expect(cdnTarget("https://geometrydashfiles.b-cdn.net/music/574484.ogg")?.href).toBe("https://geometrydashfiles.b-cdn.net/music/574484.ogg");
  expect(cdnTarget("http://geometrydashfiles.b-cdn.net/news/news_version.txt?token=a&expires=1")?.protocol).toBe("https:");
  expect(cdnTarget("https://geometrydashfiles.b-cdn.net/a/../../etc")?.hostname).toBe("geometrydashfiles.b-cdn.net");   // el parser normaliza y sigue en el mismo host
  for (const bad of ["https://evil.com/a.ogg", "https://geometrydashfiles.b-cdn.net.evil.com/a", "https://geometrydashfiles.b-cdn.net:8443/a", "https://u:p@geometrydashfiles.b-cdn.net/a", "", "x"])
    expect(cdnTarget(bad)).toBeNull();
});

test("CDN GET streams a binary file intact and enforces type and size", async () => {
  const bin = new Uint8Array([0, 255, 1, 254, 79, 103, 103, 83]);
  const ok = (async () => new Response(bin, { status: 200, headers: { "content-type": "audio/ogg" } })) as never;
  const r = await gdProxy(req("https://geometrydashfiles.b-cdn.net/music/1.ogg", { method: "GET", headers: { origin: "https://games.budsin.dev" } }), "ip-cdn", ok);
  expect(r.status).toBe(200); expect(new Uint8Array(await r.arrayBuffer())).toEqual(bin);
  const html = (async () => new Response("<html>", { status: 200, headers: { "content-type": "text/html" } })) as never;
  expect((await gdProxy(req("https://geometrydashfiles.b-cdn.net/x", { method: "GET" }), "ip-cdn2", html)).status).toBe(502);
  const big = (async () => new Response(new Uint8Array(MAX_FILE + 10), { status: 200, headers: { "content-type": "audio/ogg" } })) as never;
  expect((await gdProxy(req("https://geometrydashfiles.b-cdn.net/x", { method: "GET" }), "ip-cdn3", big)).status).toBe(502);
  const nf = (async () => new Response("no", { status: 404 })) as never;
  expect((await gdProxy(req("https://geometrydashfiles.b-cdn.net/x", { method: "GET" }), "ip-cdn4", nf)).status).toBe(404);
});

const INFO = (u: string) => `1~|~574484~|~2~|~F-777 - Sonic Blaster~|~3~|~286~|~10~|~${encodeURIComponent(u)}~|~16~|~`;
test("song ids and the official link from getGJSongInfo", () => {
  expect(ngSongId("https://www.newgrounds.com/audio/download/574484")).toBe("574484");
  expect(ngSongId("https://newgrounds.com/audio/download/9")).toBe("9");
  for (const bad of ["https://evil.com/audio/download/1", "https://www.newgrounds.com/audio/download/abc", "https://www.newgrounds.com/portal/view/1", ""]) expect(ngSongId(bad)).toBeNull();
  expect(songUrlFromInfo(INFO("https://audio.ngfiles.com/574000/574484_F-777---Sonic-Blaster.mp3?f1398531790"))?.hostname).toBe("audio.ngfiles.com");
  for (const bad of ["https://evil.com/574000/a.mp3", "https://audio.ngfiles.com.evil.com/574000/a.mp3", "https://audio.ngfiles.com/x/a.mp3", "https://audio.ngfiles.com/574000/a.html", "file:///etc/passwd"]) expect(songUrlFromInfo(INFO(bad))).toBeNull();
  expect(songUrlFromInfo("garbage")).toBeNull();
});

test("Newgrounds song: asks RobTop for the link, downloads from audio.ngfiles.com, then serves from cache", async () => {
  const bin = new Uint8Array([73, 68, 51, 4, 0, 255]);
  const calls: string[] = [];
  const f = (async (u: URL, init: RequestInit) => {
    calls.push(`${init.method} ${u.hostname}`);
    if (u.hostname === "www.boomlings.com") return new Response(INFO("https://audio.ngfiles.com/9000/9_Song.mp3?f1"), { status: 200 });
    return new Response(bin, { status: 200, headers: { "content-type": "audio/mpeg" } });
  }) as never;
  const u = "https://www.newgrounds.com/audio/download/9";
  const r1 = await gdProxy(req(u, { method: "GET", headers: { origin: "https://games.budsin.dev" } }), "ip-song1", f);
  expect(r1.status).toBe(200); expect(new Uint8Array(await r1.arrayBuffer())).toEqual(bin);
  const r2 = await gdProxy(req(u, { method: "GET" }), "ip-song2", f);
  expect(r2.status).toBe(200); expect(calls).toEqual(["POST www.boomlings.com", "GET audio.ngfiles.com"]);   // la segunda sale del caché
  expect(songCache.size).toBeGreaterThan(0);
});

test("Newgrounds song with an unexpected link or a missing song is not fetched", async () => {
  const hosts: string[] = [];
  const f = (async (u: URL) => { hosts.push(u.hostname); return new Response(INFO("https://evil.com/1/a.mp3"), { status: 200 }); }) as never;
  expect((await gdProxy(req("https://www.newgrounds.com/audio/download/77", { method: "GET" }), "ip-song3", f)).status).toBe(404);
  expect(hosts).toEqual(["www.boomlings.com"]);
});

test("song streams with content-length and identity encoding, and the cache still fills", async () => {
  songCache.set("seed", new Uint8Array(1), "audio/mpeg");
  const bin = new Uint8Array(300_000).map((_, i) => i % 251);
  const f = (async (u: URL) => {
    if (u.hostname === "www.boomlings.com") return new Response(INFO("https://audio.ngfiles.com/9000/55_Song.mp3?f1"), { status: 200 });
    return new Response(bin, { status: 200, headers: { "content-type": "audio/mpeg", "content-length": String(bin.length) } });
  }) as never;
  const u = "https://www.newgrounds.com/audio/download/55";
  const r = await gdProxy(req(u, { method: "GET" }), "ip-stream1", f);
  expect(r.headers.get("content-encoding")).toBe("identity"); expect(r.headers.get("content-length")).toBe(String(bin.length));
  expect(new Uint8Array(await r.arrayBuffer())).toEqual(bin);
  await new Promise((res) => setTimeout(res, 20));
  const r2 = await gdProxy(req(u, { method: "GET" }), "ip-stream2", (async () => { throw new Error("no debe llamar"); }) as never);
  expect(r2.status).toBe(200); expect(new Uint8Array(await r2.arrayBuffer())).toEqual(bin);
});

test("an aborted stream frees the song slot", async () => {
  const f = (async (u: URL) => {
    if (u.hostname === "www.boomlings.com") return new Response(INFO("https://audio.ngfiles.com/9000/66_Song.mp3?f1"), { status: 200 });
    return new Response(new Uint8Array(500_000), { status: 200, headers: { "content-type": "audio/mpeg", "content-length": "500000" } });
  }) as never;
  for (let i = 0; i < 6; i++) {
    const r = await gdProxy(req(`https://www.newgrounds.com/audio/download/${700 + i}`, { method: "GET" }), `ip-abort${i}`, f);
    expect(r.status).toBe(200);
    await r.body!.cancel();   // el alumno cerró la pestaña a medias
  }
});

test("songUrlFromInfo: also accepts RobTop's own song CDN with a strict path, nothing else", () => {
  const INFO = (url: string) => `1~|~7~|~2~|~X~|~10~|~${encodeURIComponent(url)}~|~7~|~1`;
  expect(songUrlFromInfo(INFO("https://geometrydashcontent.b-cdn.net/songs/467339.mp3"))?.href).toBe("https://geometrydashcontent.b-cdn.net/songs/467339.mp3");
  expect(songUrlFromInfo(INFO("https://geometrydashcontent.b-cdn.net/songs/12.ogg"))?.hostname).toBe("geometrydashcontent.b-cdn.net");
  for (const bad of ["https://geometrydashcontent.b-cdn.net/other/467339.mp3", "https://geometrydashcontent.b-cdn.net/songs/../x.mp3", "https://geometrydashcontent.b-cdn.net/songs/a.mp3", "https://geometrydashcontent.b-cdn.net/songs/1.html", "https://geometrydashcontent.b-cdn.net:8443/songs/1.mp3", "https://geometrydashcontent.b-cdn.net.evil.com/songs/1.mp3", "https://evil.b-cdn.net/songs/1.mp3"]) expect(songUrlFromInfo(INFO(bad))).toBeNull();
});

test("big levels (over 2 MiB) arrive whole; nothing is silently truncated; other endpoints keep the 2 MiB cap", async () => {
  const mk = (n: number) => (async () => new Response("x".repeat(n), { status: 200 })) as unknown as typeof fetch;
  const post = (path: string) => new Request(`https://games.budsin.dev/api/data/gd?url=${encodeURIComponent(T(path))}`, { method: "POST", body: "levelID=1", headers: { origin: "https://games.budsin.dev" } });
  const level = await gdProxy(post("downloadGJLevel22.php"), "lvl-a", mk(MAX_RESPONSE + 500_000));
  expect(level.status).toBe(200);
  expect((await level.text()).length).toBe(MAX_RESPONSE + 500_000);
  const huge = await gdProxy(post("downloadGJLevel22.php"), "lvl-b", mk(MAX_LEVEL_RESPONSE + 1));
  expect(huge.status).toBe(502);
  const list = await gdProxy(post("getGJLevels21.php"), "lvl-c", mk(MAX_RESPONSE + 1));
  expect(list.status).toBe(502);
  const ok = await gdProxy(post("getGJLevels21.php"), "lvl-d", mk(MAX_RESPONSE));
  expect(ok.status).toBe(200);
});
