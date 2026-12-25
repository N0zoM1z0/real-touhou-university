import { describe, expect, test } from "bun:test";
import { DEEDS } from "../src/client/mischief_text";
import { Carpet, Carpets, CARPET_SEC, Habits, ROLL } from "../src/shared/carpet";
import { Crow, Crows, jumble, JUMBLED_SEC, pack, PERCH, SORTED, STOPS, swap, unpack, WHOLE_SEC } from "../src/shared/crows";
import { Dir } from "../src/shared/protocol";
import { lacks, Tea, TEA_BELL, TeaTime, THINGS, wanted } from "../src/shared/teatime";
import { campus, grid, open } from "./campus";

const everywhere = () => true;

describe("places", () => {
  test("stand on open ground, with room to walk up to them", () => {
    for (const p of [ROLL, PERCH, TEA_BELL]) for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) expect(grid.isWalkable(p.x + dx!, p.y + dy!)).toBe(true);
    for (const s of STOPS) expect([s.name, grid.isWalkable(s.x, s.y)]).toEqual([s.name, true]);
  });
});

describe("the carpet", () => {
  test("goes straight on for a stranger, and round the corner once two people have gone round it", () => {
    const h = new Habits();
    expect(h.lay(0, 0, Dir.Right, 6, everywhere).map((t) => t.y)).toEqual([0, 0, 0, 0, 0, 0]);
    h.learn(1, 0, Dir.Right, Dir.Up);
    expect(h.foresee(1, 0, Dir.Right)).toBe(Dir.Right);
    h.learn(1, 0, Dir.Right, Dir.Up);
    expect(h.foresee(1, 0, Dir.Right)).toBe(Dir.Up);
    const laid = h.lay(0, 0, Dir.Right, 7, everywhere);
    expect(laid.at(-1)!).toMatchObject({ x: 4, dir: Dir.Up });
    expect(laid.at(-1)!.y).toBeGreaterThan(1);
    // Somebody else, coming from elsewhere, is another matter
    expect(h.foresee(1, 0, Dir.Left)).toBe(Dir.Left);
  });

  test("one exception does not change her mind, two do, and friends can teach her nonsense", () => {
    const h = new Habits();
    for (let i = 0; i < 3; i++) h.learn(0, 0, Dir.Up, Dir.Left);
    h.learn(0, 0, Dir.Up, Dir.Up);
    expect(h.foresee(0, 0, Dir.Up)).toBe(Dir.Left);
    h.learn(0, 0, Dir.Up, Dir.Up);
    expect(h.foresee(0, 0, Dir.Up)).toBe(Dir.Up);
    const other = new Habits();
    for (let i = 0; i < 500; i++) for (let k = 0; k < 2; k++) h.learn(i, 1, Dir.Up, Dir.Down);
    expect(h.size).toBeLessThanOrEqual(240);
    other.load(h.list());
    expect(other.list()).toEqual(h.list());
  });

  test("is asked for, learns from whoever walks on it and from nobody else, and is rolled up again", () => {
    const c = campus([], [[1, 0, -8], [2, 4, -8]]), q = new Carpets(c.field), say = (id: number, m: object, now: number) => q.ask(c.people.find((p) => p.id === id)!, { k: "carpet", x: 0, y: 0, ...m } as never, 0, now);
    say(1, { a: Carpet.On }, 1000);
    const went = { a: Carpet.Went, x: 0, y: -3, to: Dir.Right, tx: Dir.Up };
    say(2, went, 1100);
    say(1, { ...went, x: 30 }, 1100);
    say(1, { ...went, tx: 9 }, 1100);
    expect(q.habits.size).toBe(0);
    say(1, went, 1200);
    expect(q.greet().map((e) => e.a)).toEqual([Carpet.Knows, Carpet.On]);
    q.tick(1000 + CARPET_SEC * 1000 + 1);
    expect(c.of(Carpet.Off).map((e) => e.id)).toEqual([1]);
  });
});

describe("carriage by crow", () => {
  test("nobody arrives the right way up, and changing places with oneself always gets there", () => {
    expect(unpack(SORTED)).toEqual([4, 3, 2, 1, 0]);
    for (let i = 0; i < 60; i++) {
      let o = jumble(i * 31), n = 0;
      expect([...o].sort()).toEqual([0, 1, 2, 3, 4]);
      expect(unpack(pack(o))).toEqual(o);
      for (; pack(o) !== SORTED; n++) o = swap(o);
      expect(n).toBeGreaterThan(4);
      expect(n).toBeLessThan(11);
    }
  });

  test("a friend may help, nobody may before the last slice is there, and in the end it is put right", () => {
    const c = campus([], [[1, PERCH.x, PERCH.y], [2, STOPS[0].x + 1, STOPS[0].y]]), q = new Crows(c.field), say = (id: number, a: Crow, to: number, now: number) => q.ask(c.people.find((p) => p.id === id)!, { k: "crow", x: 0, y: 0, a, to }, 0, now);
    say(1, Crow.Go, 9, 0);
    expect(c.said).toEqual([]);
    say(1, Crow.Go, 0, 0);
    say(1, Crow.Go, 1, 10);
    expect(c.of(Crow.Go)).toHaveLength(1);
    say(1, Crow.Sort, 1, 500);
    expect(c.of(Crow.Sort)).toHaveLength(0);
    Object.assign(c.people[0]!, { x: STOPS[0].x, y: STOPS[0].y });
    say(2, Crow.Sort, 1, WHOLE_SEC * 1000 + 10);
    expect(c.of(Crow.Sort)).toHaveLength(1);
    expect(q.greet()).toHaveLength(1);
    q.tick((WHOLE_SEC + JUMBLED_SEC) * 1000 + 20);
    expect(c.of(Crow.Sort).at(-1)!.to).toBe(SORTED);
    expect(q.greet()).toEqual([]);
  });
});

describe("one cup of tea, please", () => {
  function shop(residents: Array<[string, number, number]>) {
    const c = campus(residents, [[1, -11, -17]]), q = new TeaTime(c.field);
    let now = 10_000;
    return { ...c, q, pass: (sec: number) => { for (let t = 0; t < sec; t += 0.1) q.tick((now += 100)); }, ask: (a: Tea, to = 0) => q.ask(c.people[0]!, { k: "tea", x: 0, y: 0, a, to }, now) };
  }
  const eight: Array<[string, number, number]> = ["cirno", "youmu", "sanae", "alice", "chen", "tewi", "aya", "suwako"].map((n, i) => [n, -20 + i * 3, -8]);

  test("nothing needs anything that never comes", () => {
    for (const much of [0, 1, 2]) {
      const all = wanted(much), set = new Set<number>();
      for (let i = 0; i < all.length; i++) set.add(all.find((t) => !set.has(t) && lacks(t, set) === null)!);
      expect([...set].sort((a, b) => a - b)).toEqual(all);
    }
    expect(wanted(2)).toHaveLength(THINGS.length);
  });

  test("everybody comes running, everything waits for what it needs, and there is a sip in the end", () => {
    const c = shop(eight);
    c.ask(Tea.Ask, 2);
    expect(c.of(Tea.Bring).map((e) => e.to).sort((a, b) => a! - b!)).toEqual(wanted(2));
    expect(c.errands.size).toBe(8);
    c.pass(3);
    expect(c.of(Tea.Set)).toHaveLength(0);
    c.arrive();
    c.pass(14);
    const done = new Set<number>();
    for (const e of c.of(Tea.Set)) {
      expect(lacks(e.to!, done)).toBe(null);
      done.add(e.to!);
    }
    expect(done.size).toBe(THINGS.length);
    c.ask(Tea.Sip);
    c.ask(Tea.Sip);
    expect(c.of(Tea.Sip)).toHaveLength(1);
    c.pass(6);
    expect(c.of(Tea.Over)).toHaveLength(1);
    expect([c.errands.size, c.q.greet().length]).toEqual([0, 0]);
  });

  test("without anybody to carry it, and with nobody to drink it, it is over all the same", () => {
    const c = shop([]);
    c.ask(Tea.Ask, 0);
    c.pass(30);
    expect(c.q.ready).toBe(true);
    const d = shop(eight);
    d.ask(Tea.Ask, 0);
    d.pass(90);
    expect(d.q.ready).toBe(false);
    expect(d.of(Tea.Over)).toHaveLength(1);
    expect(d.errands.size).toBe(0);
  });
});

test("all three on the real campus, for a real player", () => {
  const o = open(800), a = o.join(), heard = (k: string, n: number) => a.heard.filter((e) => e.k === k && e.a === n);
  a.put(TEA_BELL.x, TEA_BELL.y - 1);
  a.say({ k: "tea", a: Tea.Ask, to: 1 });
  o.pass(40);
  expect(heard("tea", Tea.Set).length).toBe(wanted(1).length);
  a.say({ k: "tea", a: Tea.Sip });
  o.pass(7);
  expect(heard("tea", Tea.Over).length).toBe(1);
  a.say({ k: "crow", a: Crow.Go, to: 2 });
  a.say({ k: "carpet", a: Carpet.On });
  o.pass(0.2);
  expect([heard("crow", Crow.Go).length, heard("carpet", Carpet.On).length]).toEqual([1, 1]);
});

test("the paper has words for it", () => {
  for (const d of ["foreseen", "unforeseen", "crow", "tea"] as const) expect(DEEDS).toContain(d);
});
