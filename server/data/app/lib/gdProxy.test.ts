import { expect, test } from "bun:test";
import { gdTarget, gdProxy, corsHeaders, MAX_BODY } from "./gdProxy";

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
  expect((await gdProxy(req(T("x.php"), { method: "GET" }), "ip-2", f)).status).toBe(405);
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
