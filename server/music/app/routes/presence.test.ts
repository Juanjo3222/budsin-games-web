import { afterEach, expect, test } from "bun:test";
import Fastify from "fastify";
import rateLimit from "@fastify/rate-limit";
import { clientKey, musicRoutes } from "./music";
import { presence } from "../lib/presence";

const env = { ...process.env };
afterEach(() => { process.env = { ...env }; presence.reset(); });

async function app() {
  const server = Fastify();
  await server.register(rateLimit, { global: false, keyGenerator: clientKey });
  await server.register(musicRoutes);
  return server;
}

test("heartbeat answers 204 and never needs a login", async () => {
  const server = await app();
  const r = await server.inject({ method: "POST", url: "/api/music/presence", payload: { sid: "sess-abcdef12", id: "1", title: "T", artist: "A", playing: true } });
  expect(r.statusCode).toBe(204);
  expect(presence.snapshot().listeners).toBe(1);
  await server.close();
});

test("admin view: 401 without a token, 401 with a bad one, never leaks data", async () => {
  process.env.MUSIC_ADMIN_EMAILS = "boss@x.y";
  const server = await app();
  await server.inject({ method: "POST", url: "/api/music/presence", payload: { sid: "sess-abcdef12", id: "1", title: "Secret", artist: "A", playing: true } });
  const none = await server.inject({ method: "GET", url: "/api/music/admin/live" });
  expect(none.statusCode).toBe(401); expect(none.body).not.toContain("Secret");
  const bad = await server.inject({ method: "GET", url: "/api/music/admin/live", headers: { authorization: "Bearer abc.def.ghi" } });
  expect(bad.statusCode).toBe(401); expect(bad.body).not.toContain("Secret");
  await server.close();
});
