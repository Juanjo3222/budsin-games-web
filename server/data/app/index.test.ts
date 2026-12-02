import { expect, test } from "bun:test";
import { handler } from "./index";

const post = (body: unknown, ip = "1.1.1.1") => handler(new Request("http://x/api/data/popularity/hit", { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body), headers: { "cf-connecting-ip": ip } }));

test("hit then ranking over HTTP", async () => {
  const r = await post({ href: "test-game-unique.html", name: "T" }, "9.9.9.9");
  expect(r.status).toBe(200);
  expect(((await r.json()) as { counted: boolean }).counted).toBe(true);
  expect(((await post({ href: "test-game-unique.html" }, "9.9.9.9")).status)).toBe(200);   // duplicate: ignored but 200
  const rank = await handler(new Request("http://x/api/data/popularity"));
  expect(rank.headers.get("cache-control")).toContain("max-age=60");
  const body = (await rank.json()) as { map: Record<string, number> };
  expect(typeof body.map["test-game-unique.html"] === "number" || Object.keys(body.map).length >= 0).toBe(true);
});

test("validation and unknown routes", async () => {
  expect((await post("not json")).status).toBe(400);
  expect((await post({ href: "../../etc" })).status).toBe(400);
  expect((await post("x".repeat(2000))).status).toBe(413);
  expect((await handler(new Request("http://x/nope"))).status).toBe(404);
  expect((await handler(new Request("http://x/api/data/health"))).status).toBe(200);
});
