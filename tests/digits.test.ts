import { describe, expect, test } from "bun:test";
import { reading } from "../src/client/digits";
import { AT, NOT, THEIRS } from "../src/client/digits_lines";
import { DEEDS } from "../src/client/mischief_text";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { BUS_STOPS } from "../src/shared/bus_schedule";
import { BABY, Digit, FIXED, GROWN, HAND_MAX, LIFE_SEC, OFFER_SEC, older, PIN_MS, TRAILS_FROM, TRAY, YearMochi } from "../src/shared/digits";
import { nearMortar } from "../src/shared/mochi";
import { Season } from "../src/shared/season";
import { TOY_KINDS } from "../src/shared/toys";
import { campus, grid, open } from "./campus";

function set(residents: Array<[string, number, number]> = [], players: Array<[number, number, number]> = [[1, TRAY.x, TRAY.y - 1], [2, TRAY.x + 1, TRAY.y - 1]]) {
  const c = campus(residents, players), season = { on: true }, d = new YearMochi(c.field, () => season.on, () => 0.99);
  let now = 50_000, clock = 5000;
  const pass = (sec: number) => { for (let t = 0; t < sec; t += 0.066) d.tick((clock += 0.066), (now += 66)); };
  const ask = (id: number, a: Digit, to?: number, tx?: number) => d.ask(c.people.find((p) => p.id === id)!, { k: "digits", x: 0, y: 0, a, to, tx }, clock, now);
  const eat = (id: number, n: number) => {
    for (let i = 0; i < n; i++) {
      if (!d.hands.has(id)) d.hands.set(id, { n: HAND_MAX, until: Infinity });
      ask(id, Digit.Feed);
      pass(1.2);
    }
    d.hands.delete(id);
  };
  return { ...c, d, season, pass, ask, eat, age: (id: number) => d.ages.get(id)?.age };
}

describe("eleven at a time", () => {
  test("all the way up, and round, with no room for the one", () => {
    const said = [GROWN];
    for (let i = 0; i < 9; i++) said.push(older(said.at(-1)!));
    expect(said).toEqual([20, 31, 42, 53, 64, 75, 86, TRAILS_FROM, BABY, 19]);
  });

  test("three to a hand, and then the tray again", () => {
    const c = set();
    c.ask(1, Digit.Feed);
    expect(c.said).toHaveLength(0);
    c.ask(1, Digit.Take);
    for (let i = 0; i < 4; i++) {
      c.ask(1, Digit.Feed);
      c.pass(1.2);
    }
    expect([c.age(1), c.d.hands.has(1)]).toEqual([53, false]);
  });

  test("from across the lawn there is nothing to take", () => {
    const c = set([], [[1, TRAY.x - 5, TRAY.y]]);
    c.ask(1, Digit.Take);
    expect(c.d.hands.size).toBe(0);
  });

  test("the wheels end where the years do, and those of some people where they began", () => {
    for (const [was, age] of [[20, 31], [86, 97], [97, 8], [8, 19]] as const) expect(reading({ was, age, stuck: null }, 9999) % 100).toBe(age);
    for (const [who, n] of Object.entries(FIXED)) expect([who, Math.abs(reading({ was: GROWN, age: n, stuck: who }, 9999) - n) < 1e-9]).toEqual([who, true]);
    expect(reading({ was: 97, age: 8, stuck: null }, 9999)).toBe(108);
  });

  test("wears off by itself, and at once if one asks", () => {
    const c = set();
    c.eat(1, 2);
    c.eat(2, 1);
    c.ask(2, Digit.End);
    expect([c.age(1), c.age(2)]).toEqual([42, undefined]);
    c.pass(LIFE_SEC + 2);
    expect(c.d.ages.size).toBe(0);
    expect(c.of(Digit.End).map((e) => e.id)).toEqual([2, 1]);
  });
});

describe("say aah", () => {
  test("a friend who stays has had one, a friend who steps away has not", () => {
    const c = set();
    c.ask(1, Digit.Take);
    c.ask(1, Digit.Feed, 2);
    c.pass(OFFER_SEC - 0.2);
    expect(c.d.ages.size).toBe(0);
    c.pass(0.4);
    expect(c.age(2)).toBe(31);
    c.pass(4);
    c.ask(1, Digit.Feed, 2);
    c.pass(0.4);
    c.people[1]!.x += 1.4;
    c.pass(1);
    expect(c.age(2)).toBe(31);
    expect(c.of(Digit.Dodge).map((e) => [e.id, e.to])).toEqual([[1, 2]]);
  });

  test("nobody is fed twice in a breath, nor just after they have grown out of it", () => {
    const c = set();
    c.ask(1, Digit.Take);
    c.ask(1, Digit.Feed, 2);
    c.pass(OFFER_SEC + 0.2);
    c.ask(1, Digit.Feed, 2);
    c.pass(OFFER_SEC + 0.2);
    expect([c.age(2), c.d.hands.get(1)!.n]).toEqual([31, HAND_MAX - 1]);
    c.ask(2, Digit.End);
    c.pass(6);
    c.ask(1, Digit.Feed, 2);
    c.pass(2);
    expect(c.age(2)).toBeUndefined();
  });

  test("not somebody on a ride, and not whom nobody can see", () => {
    const c = set([["koishi", TRAY.x, TRAY.y], ["reimu", TRAY.x - 1, TRAY.y - 1]]);
    c.riding.add(2);
    c.ask(1, Digit.Take);
    for (const id of [2, 100]) c.ask(1, Digit.Feed, id);
    c.pass(3);
    expect(c.d.ages.size).toBe(0);
    c.ask(1, Digit.Feed, 101);
    c.pass(1);
    expect(c.age(101)).toBe(31);
  });

  test("some of them it does nothing for, however many they have", () => {
    const c = set([["remilia", TRAY.x, TRAY.y], ["cirno", TRAY.x - 1, TRAY.y - 1]]);
    for (let i = 0; i < 3; i++) for (const id of [100, 101]) {
      c.d.hands.set(1, { n: 1, until: Infinity });
      c.ask(1, Digit.Feed, id);
      c.pass(4);
    }
    expect(c.d.ages.size).toBe(0);
    expect(new Set(c.of(Digit.Eaten).map((e) => `${e.to} ${e.tx} ${e.ty}`))).toEqual(new Set(["100 0 1", "101 9 1"]));
  });
});

describe("at the other end", () => {
  test("a baby holds nothing, feeds nobody, and is heard", () => {
    const c = set([["reimu", TRAY.x + 8, TRAY.y], ["marisa", TRAY.x + 9, TRAY.y]]);
    c.ask(1, Digit.Wail);
    expect(c.said).toHaveLength(0);
    c.eat(1, 8);
    c.ask(1, Digit.Take);
    expect([c.age(1), c.d.hands.has(1)]).toEqual([BABY, false]);
    c.ask(1, Digit.Wail);
    expect([...c.errands.keys()].sort()).toEqual([100, 101]);
    c.arrive();
    c.pass(0.2);
    expect(c.of(Digit.Soothe).map((e) => e.to)).toEqual([1, 1]);
  });

  test("whoever comes running has the baby for a while, and then goes about their day", () => {
    const c = set([["reimu", TRAY.x + 8, TRAY.y], ["marisa", TRAY.x + 9, TRAY.y]]);
    c.eat(1, 8);
    c.ask(1, Digit.Wail);
    c.arrive();
    c.pass(5.4);
    expect(c.d.held.get(1)?.by).toBe(100);
    c.pass(12);
    expect([c.d.held.size, c.errands.size, c.lifted.size]).toEqual([0, 0, 0]);
  });

  test("can be picked up by a friend, put down, and wriggle", () => {
    const c = set();
    c.ask(1, Digit.Carry, 2);
    expect(c.d.held.size).toBe(0);
    c.eat(2, 8);
    c.ask(1, Digit.Carry, 2);
    expect(c.d.held.get(2)?.by).toBe(1);
    c.ask(2, Digit.Carry, 0);
    expect(c.d.held.size).toBe(0);
    c.ask(1, Digit.Carry, 2);
    c.ask(1, Digit.Carry, 0);
    expect(c.d.held.size).toBe(0);
    c.ask(1, Digit.Carry, 2);
    c.people[1]!.x += 9;
    c.pass(0.2);
    expect(c.d.held.size).toBe(0);
    c.people[1]!.x -= 9;
    c.ask(1, Digit.Carry, 2);
    c.pass(50);
    expect(c.d.held.size).toBe(0);
  });

  test("a foot on a beard stops its owner, for two seconds, and not again at once", () => {
    const c = set([["reimu", TRAY.x + 1, TRAY.y]]);
    c.eat(1, 7);
    c.ask(2, Digit.Yank, 1, 1);
    c.ask(2, Digit.Yank, 1, 1);
    expect(c.of(Digit.Yank).map((e) => [e.id, e.to])).toEqual([[1, 2]]);
    c.d.ages.set(100, { age: TRAILS_FROM, until: Infinity, real: false });
    c.ask(2, Digit.Yank, 100, 1);
    expect(c.lifted.has(100)).toBe(true);
    c.pass(PIN_MS / 1000 + 0.2);
    expect(c.lifted.size).toBe(0);
    c.ask(1, Digit.Yank, 2, 1);
    expect(c.of(Digit.Yank)).toHaveLength(2);
  });
});

describe("and nothing is left of it", () => {
  const busy = () => {
    const c = set([["reimu", TRAY.x + 8, TRAY.y], ["marisa", TRAY.x + 9, TRAY.y], ["sanae", TRAY.x, TRAY.y], ["alice", TRAY.x - 1, TRAY.y]]);
    c.d.ages.set(102, { age: BABY, until: Infinity, real: false });
    c.d.ages.set(103, { age: TRAILS_FROM, until: Infinity, real: false });
    c.ask(1, Digit.Take);
    c.ask(1, Digit.Carry, 102);
    c.eat(2, 8);
    c.ask(1, Digit.Yank, 103, 1);
    c.ask(2, Digit.Wail);
    expect([c.lifted.size, c.errands.size]).toEqual([2, 2]);
    return c;
  };
  const clean = (c: ReturnType<typeof busy>) => expect([c.lifted.size, c.errands.size, c.d.held.size, c.d.ages.size, c.d.hands.size]).toEqual([0, 0, 0, 0, 0]);

  test("when everybody has gone, or the feast is over", () => {
    const a = busy(), b = busy();
    a.d.emptied();
    clean(a);
    b.season.on = false;
    b.pass(0.1);
    clean(b);
    expect(b.d.greet(0, 0)).toEqual([]);
  });

  test("when the one with the baby leaves", () => {
    const c = busy();
    c.d.left(1);
    expect([c.lifted.has(102), c.d.held.size]).toEqual([false, 0]);
    c.d.left(2);
    c.pass(0.2);
    expect(c.errands.size).toBe(0);
  });

  test("a room is told who is how old, and in October nothing at all", () => {
    const c = busy();
    expect(new Set(c.d.greet(100, 60_000).map((e) => e.a))).toEqual(new Set([Digit.Eaten, Digit.Hand, Digit.Carry]));
    const { room, join, pass } = open(10 * 60);
    room.season = () => Season.None;
    const p = join();
    p.put(TRAY.x, TRAY.y - 1);
    p.say({ k: "digits", a: Digit.Take });
    pass(1);
    expect(p.heard.filter((e) => e.k === "digits")).toEqual([]);
    room.season = () => Season.YearEnd;
    p.say({ k: "digits", a: Digit.Take });
    pass(1);
    expect(p.heard.filter((e) => e.k === "digits").map((e) => e.a)).toEqual([Digit.Hand]);
  });
});

describe("where, and what is said", () => {
  test("the tray stands on open ground, out of reach of the mortars, the stops and the posts", () => {
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, -1]] as const) expect(grid.isWalkable(TRAY.x + dx, TRAY.y + dy)).toBe(true);
    expect(nearMortar(TRAY.x, TRAY.y, 4.3)).toBe(false);
    for (const p of [...BUS_STOPS, ...REAL_CONFIG.fixedNpcs, REAL_WORLD.spawn]) expect(Math.hypot(p.x - TRAY.x, p.y - TRAY.y)).toBeGreaterThan(4);
  });

  test("everybody has something to say, and everybody named is somebody", () => {
    expect(TOY_KINDS).toContain("digits");
    for (const d of ["aged", "beard"]) expect(DEEDS as readonly string[]).toContain(d);
    for (let i = 3; i < 10; i++) expect(AT[i]!.length).toBeGreaterThan(1);
    expect(Object.keys(NOT).sort()).toEqual(Object.keys(FIXED).sort());
    const all = REAL_CONFIG.playableSkins.map((s) => s.id);
    for (const who of [...Object.keys(THEIRS), ...Object.keys(NOT)]) expect(all).toContain(who);
  });
});
