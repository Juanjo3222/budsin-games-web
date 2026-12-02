import { expect, test } from "bun:test";
import { PopularityDb } from "./popularity";

const mk = () => { const t = { v: 1_000_000 }; return { t, db: new PopularityDb(":memory:", () => t.v) }; };

test("counts hits per game and returns the ranking", () => {
  const { db } = mk();
  expect(db.hit("a", "mario.html", "Mario")).toBe("ok");
  expect(db.hit("b", "mario.html", "Mario")).toBe("ok");
  expect(db.hit("a", "pacman/index.html", "Pacman")).toBe("ok");
  expect(db.ranking().map).toEqual({ "mario.html": 2, "pacman/index.html": 1 });
});

test("the same visitor and game within 20 s is ignored, then counts again", () => {
  const { t, db } = mk();
  expect(db.hit("a", "x.html", "")).toBe("ok");
  t.v += 5_000;
  expect(db.hit("a", "x.html", "")).toBe("dup");
  t.v += 20_000;
  expect(db.hit("a", "x.html", "")).toBe("ok");
  t.v += 31_000;   // the cached ranking expires after 30 s
  expect(db.ranking().map["x.html"]).toBe(2);
});

test("rejects bad hrefs and limits hits per minute", () => {
  const { t, db } = mk();
  for (const bad of ["", "../etc/passwd", "a<b>.html", "x".repeat(200), 5, null, "a\nb"]) expect(db.hit("a", bad as never, "")).toBe("bad");
  let last = "ok";
  for (let i = 0; i < 70; i++) last = db.hit("spam", `g${i}.html`, "");
  expect(last).toBe("limit");
  t.v += 61_000;
  expect(db.hit("spam", "other.html", "")).toBe("ok");
});

test("importing adds to the counters and ignores invalid rows", () => {
  const { db } = mk();
  db.hit("a", "mario.html", "Mario");
  const n = db.importCounts([{ href: "mario.html", hits: 10 }, { href: "zelda.html", name: "Zelda", hits: 5 }, { href: "../x", hits: 1 }, { href: "n.html", hits: -3 }]);
  expect(n).toBe(2);
  expect(db.ranking().map).toEqual({ "mario.html": 11, "zelda.html": 5 });
});
