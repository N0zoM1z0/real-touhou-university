/** Things that once left somebody stuck, and must not again. */
import { describe, expect, test } from "bun:test";
import { SlowFrameWatchdog } from "../src/client/perf";
import { SpriteBank } from "../src/client/sprites";
import { inHand } from "../src/client/touch";
import { bootChunks, preloadTags } from "../src/server/preload";
import { Crowd } from "../src/shared/carrier";
import { hushNights, hushed } from "../src/shared/imperishable";
import { Head, Heads } from "../src/shared/heads";
import { Eleven, EndlessNight, HANG_SEC, TOWER } from "../src/shared/needle";
import { PATCH, Puff, PUFF_SEC, Puffs } from "../src/shared/puffball";
import { CAPE } from "../src/shared/heads";
import { campus, open } from "./campus";

describe("somebody has gone", () => {
  const eaten = () => {
    const h = campus([], [[1, PATCH.x, PATCH.y], [2, PATCH.x + 1, PATCH.y]]);
    const p = new Puffs(h.field, () => 0.3);
    p.ask(h.people[0]!, { k: "puff", x: 0, y: 0, a: Puff.Eat }, 0);
    p.ask(h.people[1]!, { k: "puff", x: 0, y: 0, a: Puff.Hold, to: 1 }, 0);
    return { h, p };
  };
  const over = (h: ReturnType<typeof campus>) => h.of(Puff.Whoosh).at(-1);

  test("a balloon that leaves the campus lets whoever has the string know, where they are", () => {
    for (const how of ["left", "indoors"] as const) {
      const { h, p } = eaten();
      p.tick(66);
      h.people.shift();
      if (how === "left") p.left(1, 100);
      else p.tick(132);
      expect(over(h)).toMatchObject({ id: 1, x: PATCH.x, y: PATCH.y });
      expect(over(h)!.tx).toBeUndefined();
      expect(p.round.size).toBe(0);
    }
  });

  test("a balloon and a cape are mentioned again, for whoever has only just walked up", () => {
    const { h, p } = eaten();
    for (let t = 0; t < PUFF_SEC * 1000 - 100; t += 66) p.tick(t);
    expect(h.of(Puff.Eat).length).toBeGreaterThan(8);
    const c = campus([], [[1, CAPE.x, CAPE.y]]);
    const heads = new Heads(c.field);
    heads.ask(c.people[0]!, { k: "head", x: 0, y: 0, a: Head.Cape, to: 1 }, 0);
    for (let t = 0; t < 20_000; t += 66) heads.tick(t);
    expect(c.of(Head.Cape).length).toBeGreaterThan(3);
  });

  test("a night nobody is there to hold is not held", () => {
    const { room, join, pass } = open(22 * 60 + 40);
    pass(960);
    const a = join();
    pass(1);
    a.put(TOWER.x, TOWER.y);
    a.say({ k: "needle", a: Crowd.In });
    pass(6);
    expect(a.heard.some((e) => e.k === "eleven" && e.a === Eleven.Stop)).toBe(true);
    room.onClose(a.s.sock);
    const b = join();
    pass(3);
    expect(b.heard.some((e) => e.k === "eleven")).toBe(false);
    expect(HANG_SEC).toBeGreaterThan(9);
    expect(EndlessNight.ID).toBeLessThan(0);
  });
});

test("one browser cannot make two hundred listen to it", () => {
  const { room, join, pass } = open(12 * 60);
  const a = join(), b = join();
  pass(1);
  a.put(0, 0);
  b.put(1, 0);
  for (let i = 0; i < 400; i++) room.onMessage(a.s.sock, JSON.stringify({ t: "chat", text: `${i}` }));
  expect(a.s.allowance).toBeLessThan(1);
  pass(4);
  room.onMessage(a.s.sock, JSON.stringify({ t: "view", vw: 30, vh: 20 }));
  expect(a.s.allowance).toBeGreaterThan(80);
});

test("every chunk the game starts with is asked for at once, and nothing else", () => {
  const js = 'import{a as b}from"./main-aaaa1111.js";import"./main-bbbb2222.js";import{c}from"./main-aaaa1111.js";const l=()=>import("./main-cccc3333.js");';
  expect(bootChunks(js)).toEqual(["main-aaaa1111.js", "main-bbbb2222.js"]);
  expect(preloadTags(bootChunks(js)).match(/modulepreload/g)).toHaveLength(2);
});

test("nobody is told to press a key they do not have", () => {
  const g = globalThis as { document?: unknown }, before = g.document;
  g.document = { getElementById: () => null };
  const say = (s: string) => inHand(s, true);
  expect(say("Tap X to keep your grip. Shift+X lets go.")).toBe("Tap the button to keep your grip. Holding the button down lets go.");
  expect(say("X lets the air out.")).toBe("The button lets the air out.");
  expect(say("Hold Space, let go.")).toBe("Hold the red button, let go.");
  expect(inHand("Tap X.", false)).toBe("Tap X.");
  g.document = before;
});

test("a machine that is slow from the start gets an easier picture, and one that hiccups does not", () => {
  const run = (fps: (sec: number) => number, secs: number) => {
    const dog = new SlowFrameWatchdog();
    const at: number[] = [];
    for (let s = 1; s <= secs; s++) if (dog.sample(fps(s), true, s * 1000) === "stepdown") at.push(s);
    return at;
  };
  expect(run(() => 14, 120)).toEqual([10, 30]);
  expect(run(() => 30, 120)).toEqual([]);
  expect(run((s) => (s % 9 ? 60 : 12), 120)).toEqual([]);
});

test("somebody else's scooter does not rebuild the campus", () => {
  const bank = new SpriteBank();
  const seen = () => [bank.loadedVersion, bank.campusVersion];
  const commit = (path: string) => (bank as unknown as { changed(p: string): void }).changed(path);
  const [a, b] = seen();
  commit("rides/scooter.png");
  expect(seen()).toEqual([a! + 1, b!]);
  commit("touhou/shrine.png");
  expect(seen()).toEqual([a! + 2, b! + 1]);
});

test("a room that closed over New Year does not keep the moon quiet for the next one", () => {
  hushNights(true);
  const { room, join, pass } = open(12 * 60);
  room.season = () => 0;
  join();
  pass(1);
  expect(hushed()).toBe(false);
});

test("the Bun here is the Bun that GitHub builds the site with", async () => {
  expect(Bun.version).toBe((await Bun.file(".bun-version").text()).trim());
});
