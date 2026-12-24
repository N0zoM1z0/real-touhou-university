import { describe, expect, test } from "bun:test";
import { DEEDS } from "../src/client/mischief_text";
import { TALES } from "../src/client/dream";
import { taken } from "../src/client/satori";
import { Dream, Dreamer, EAR, FLOAT_SEC, LINE_SEC, LINES, loud, naps, Noise, STORIES, SUMIREKO_ID, TALE_SEC } from "../src/shared/dream";
import { BANKS, boatAt, Crossing, Ferry, KOMACHI_ID, NARROW, WIDEST, widthOf } from "../src/shared/ferry";
import { Mind, Minds, READS, SATORI, thoughtOf } from "../src/shared/satori";
import { campus, clockAt, grid, open } from "./campus";

const S = BANKS[0], N = BANKS[1];

describe("the ferry", () => {
  function set(players: Array<[number, number, number]> = [[1, S.sx, S.sy], [2, S.sx + 1, S.sy], [3, N.sx, N.sy]]) {
    const c = campus([], players), q = new Crossing(c.field);
    let now = 50_000;
    const pass = (sec: number, each?: () => void) => { for (let t = 0; t < sec; t += 0.066) { q.tick((now += 66)); each?.(); } };
    const ask = (id: number, a: Ferry, to?: number) => q.ask(c.people.find((p) => p.id === id)!, { k: "ferry", x: 0, y: 0, a, to }, now);
    return { ...c, q, pass, ask };
  }

  test("has somewhere to stand on both sides, and water all the way", () => {
    for (const b of BANKS) for (const dx of [-1, 0, 1]) expect(grid.isWalkable(b.sx + dx, b.sy)).toBe(true);
    for (let u = 0.12; u < 0.9; u += 0.02) {
      const p = boatAt(0, u);
      for (const dx of [-0.8, 0, 0.8]) expect([u.toFixed(2), grid.isWalkable(Math.round(p.x + dx), Math.round(p.y))]).toEqual([u.toFixed(2), false]);
    }
    expect(boatAt(0, 0).y).toBeCloseTo(boatAt(1, 1).y, 6);
  });

  test("two strokes for the blameless, one more for everything else, and an end to it", () => {
    expect(widthOf(0)).toBe(NARROW);
    expect(widthOf(5)).toBe(NARROW + 5);
    expect(widthOf(9999)).toBe(WIDEST);
    expect(widthOf(NaN)).toBe(NARROW);
  });

  test("waits a little, and then she rows", () => {
    const c = set();
    c.ask(1, Ferry.Board, 0);
    c.pass(5);
    expect(c.of(Ferry.Go).length).toBe(0);
    c.pass(8);
    expect(c.of(Ferry.Stroke).map((e) => e.id)).toEqual([KOMACHI_ID, KOMACHI_ID]);
    expect(c.of(Ferry.Land)[0]!.tx).toBe(1);
    expect(c.q.crew.size).toBe(0);
  });

  test("is as wide as the worst of them", () => {
    const c = set();
    c.ask(1, Ferry.Board, 1);
    c.ask(2, Ferry.Board, 20);
    c.ask(3, Ferry.Board, 40);
    expect(c.q.crew.size).toBe(2);
    c.pass(0.5);
    c.ask(1, Ferry.Row);
    expect(c.of(Ferry.Go)[0]!.to).toBe(NARROW + 20);
  });

  test("on a wide one she falls asleep, and somebody small shouts; nobody is left out there", () => {
    const c = set();
    c.ask(1, Ferry.Board, WIDEST);
    c.pass(75);
    expect(c.of(Ferry.Doze).length).toBe(1);
    expect(c.of(Ferry.Wake).length).toBe(1);
    expect(c.of(Ferry.Land).length).toBe(1);
  });

  test("rowing helps, but only so fast, and only from inside", () => {
    const c = set();
    c.ask(1, Ferry.Board, WIDEST);
    c.pass(0.5);
    let t = 0;
    c.pass(12, () => { t += 0.066; c.ask(1, Ferry.Row); c.ask(3, Ferry.Row); });
    const mine = c.of(Ferry.Stroke).filter((e) => e.id === 1).length;
    expect(mine).toBeGreaterThan(20);
    expect(mine).toBeLessThan(12 / 0.32);
    expect(c.of(Ferry.Stroke).some((e) => e.id === 3)).toBe(false);
    c.pass(12, () => c.ask(1, Ferry.Row));
    expect(c.of(Ferry.Land).length).toBe(1);
  });

  test("comes when called, empty, and can be left before it goes", () => {
    const c = set();
    c.ask(1, Ferry.Call);
    expect(c.of(Ferry.Go).length).toBe(0);
    c.ask(3, Ferry.Call);
    c.pass(5);
    expect(c.of(Ferry.Land)[0]!.tx).toBe(1);
    c.pass(3);
    c.ask(3, Ferry.Board, 0);
    c.ask(3, Ferry.Leave);
    c.pass(12);
    expect(c.of(Ferry.Land).length).toBe(1);
  });

  test("somebody who goes home in the middle does not stop it, and a newcomer is told", () => {
    const c = set();
    expect(c.q.greet()).toEqual([]);
    c.ask(1, Ferry.Board, 12);
    c.ask(1, Ferry.Row);
    c.pass(1);
    c.ask(1, Ferry.Row);
    c.pass(7);
    expect(c.q.greet().map((e) => e.a)).toEqual([Ferry.Dock, Ferry.Board, Ferry.Go, Ferry.Stroke, Ferry.Doze]);
    c.q.left(1);
    c.pass(40);
    expect(c.of(Ferry.Land).length).toBe(1);
  });
});

describe("Satori", () => {
  const letters = (s: string) => [...s].map((c) => c.codePointAt(0)!);
  const word = (e: { list?: number[] }) => String.fromCodePoint(...e.list!);
  function set() {
    const c = campus([], [[1, SATORI.x + 1, SATORI.y], [2, SATORI.x + 3, SATORI.y]]), q = new Minds(c.field);
    let now = 10_000;
    const ask = (id: number, a: Mind, text?: string) => q.ask(c.people.find((p) => p.id === id)!, { k: "mind", x: 0, y: 0, a, list: text === undefined ? undefined : letters(text) }, (now += 1000));
    return { ...c, q, ask, wait: (ms: number) => (now += ms) };
  }

  test("reads nobody who has not said yes", () => {
    const c = set();
    c.ask(1, Mind.Think, "a secret");
    expect(c.said).toEqual([]);
    c.ask(1, Mind.Open);
    c.ask(2, Mind.Think, "another secret");
    c.ask(1, Mind.Think, "not a secret");
    expect(c.of(Mind.Think).map(word)).toEqual(["not a secret"]);
  });

  test("a yes is asked for close by, can be taken back, and is over when one walks away or leaves", () => {
    const c = set();
    c.ask(2, Mind.Open);
    expect(c.q.open.size).toBe(0);
    for (const end of [() => c.ask(1, Mind.Shut), () => { c.people[0]!.x += READS + 1; c.q.tick(); c.people[0]!.x -= READS + 1; }, () => c.q.left(1), () => c.q.emptied()]) {
      c.ask(1, Mind.Open);
      expect(c.q.open.size).toBe(1);
      end();
      c.said.length = 0;
      c.ask(1, Mind.Think, "gone");
      expect(c.said).toEqual([]);
    }
  });

  test("nothing odd gets through", () => {
    const seen = (s: string) => { const l = thoughtOf(letters(s)); return l && String.fromCodePoint(...l); };
    expect(seen("two\nlines\u0000")).toBe("two lines");
    expect(seen("ab\u202Ecd\u200B")).toBe("abcd");
    expect(seen(" x ")).toBeNull();
    expect(seen("か。き")).toBe("か。き");
    expect(seen("a".repeat(100))!.length).toBe(60);
    for (const bad of [null, "text", [1.5, 2], [-1, 5], [0xd800, 65], [0x110000, 65], Array(9999).fill(65), [{}, 65]]) expect(thoughtOf(bad)).toBeNull();
  });

  test("what has been taken out, wherever that was", () => {
    expect(taken("I love you", "I ")).toBe("love you");
    expect(taken("you are not wrong", "you are wrong")).toBe("not ");
    expect(taken("all of it", "")).toBe("all of it");
    expect(taken("aaa", "aa")).toBe("a");
  });
});

describe("Sumireko", () => {
  function set() {
    const c = campus([], [[1, 0, -12], [2, 30, -12]]), q = new Dreamer(c.field);
    let now = 100_000;
    const base = clockAt(0, 180 + 24 * 60) - now / 1000, clock = () => base + now / 1000;
    const pass = (sec: number) => { for (let t = 0; t < sec; t += 0.066) q.tick(((now += 66), clock()), now); };
    for (let i = 0; i < 30 && !q.nod(clock(), now, 2); i++) now += 100;
    const at = c.of(Dream.Here)[0]!;
    const noise = (kind: Noise, dx = 1, id = 1) => q.noise(kind, at.x + dx, at.y, id, now);
    return { ...c, q, pass, at, noise, clock, now: () => now };
  }

  test("tells it to the end if nobody makes a noise, and then the bell goes", () => {
    const c = set();
    expect(grid.isWalkable(c.at.x, c.at.y)).toBe(true);
    c.pass(TALE_SEC - 1);
    expect(c.said.length).toBe(1);
    c.pass(1.5);
    expect(c.of(Dream.End).length).toBe(1);
    // Now that it is over, shouting is allowed
    c.noise(Noise.Shout);
    expect(c.of(Dream.Gone).length).toBe(0);
    c.pass(FLOAT_SEC);
    expect(c.of(Dream.Gone)[0]!.to).toBe(Noise.Bell);
    c.pass(60);
    expect(c.of(Dream.Here).length).toBe(1);
  });

  test("a noise close by wakes her; she has another go at the same story, but not for ever", () => {
    const c = set();
    c.pass(3);
    c.noise(Noise.Shout, EAR + 2);
    expect(c.of(Dream.Gone).length).toBe(0);
    for (let i = 1; i <= 3; i++) {
      const at = c.of(Dream.Here).at(-1)!;
      expect(at.to).toBe(2);
      c.q.noise(Noise.Spell, at.x, at.y, 1, c.now());
      expect(c.of(Dream.Gone).length).toBe(i);
      c.pass(20);
    }
    expect(c.of(Dream.Here).length).toBe(3);
  });

  test("so do wheels, and a pinch from somebody who is there", () => {
    const c = set();
    c.pass(3);
    c.people[0]!.x = c.at.x + 1;
    c.people[0]!.y = c.at.y;
    c.riding.add(1);
    c.pass(0.2);
    expect(c.of(Dream.Gone)[0]).toMatchObject({ to: Noise.Wheels, tx: 1 });
    const d = set();
    d.q.ask(d.people[1]!, { k: "dream", x: 0, y: 0, a: Dream.Pinch }, d.now());
    expect(d.of(Dream.Gone).length).toBe(0);
    Object.assign(d.people[1]!, { x: d.at.x, y: d.at.y });
    d.q.ask(d.people[1]!, { k: "dream", x: 0, y: 0, a: Dream.Pinch }, d.now());
    expect(d.of(Dream.Gone)[0]).toMatchObject({ to: Noise.Pinch, tx: 2 });
  });

  test("what counts as loud", () => {
    for (const t of ["Hello!", "HELLO", "おい！", "stop THAT"]) expect(loud(t)).toBe(true);
    for (const t of ["hello", "I am at SDM", "おい", "?"]) expect(loud(t)).toBe(false);
  });

  test("her stories fit their lines", () => {
    expect(TALES.length).toBe(STORIES);
    for (const t of TALES) {
      expect(t.length).toBe(LINES);
      // All of it on show for a second and a half, at least
      for (const line of t) expect([line, line.length / 27 < LINE_SEC - 1.5]).toEqual([line, true]);
    }
  });
});

test("on the real campus: she comes four times a day, and somebody's shout wakes her", () => {
  const { join, pass } = open(naps(0)[0]! - 1);
  const a = join();
  a.put(0, -12);
  pass(5);
  const here = a.heard.find((e) => e.k === "dream" && e.a === Dream.Here)!;
  expect(here.id).toBe(SUMIREKO_ID);
  a.put(here.x + 1, here.y);
  a.chat("good morning");
  pass(1);
  expect(a.heard.some((e) => e.k === "dream" && e.a === Dream.Gone)).toBe(false);
  a.chat("GOOD MORNING");
  pass(0.2);
  expect(a.heard.some((e) => e.k === "dream" && e.a === Dream.Gone && e.to === Noise.Shout)).toBe(true);
});

test("there are more things on the list than anybody can carry", () => {
  for (const d of ["ferry", "mind", "woke", "legend"]) expect(DEEDS as readonly string[]).toContain(d);
});
