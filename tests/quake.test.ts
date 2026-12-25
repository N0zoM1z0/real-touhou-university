import { describe, expect, test } from "bun:test";
import { Cracks, crackOf, gapAt, GRIP, OPEN_SEC, Quake, RUN, TENSHI_ID, visits, WAIT_SEC, WINDUP } from "../src/shared/quake";
import { campus, clockAt, grid, open } from "./campus";

function set(residents: Array<[string, number, number]> = [], players: Array<[number, number, number]> = [[1, 0, -6]]) {
  const c = campus(residents, players), q = new Cracks(c.field);
  let now = 100_000;
  // Three in the morning, when she is in bed
  const base = clockAt(0, 180 + 24 * 60) - now / 1000;
  const clock = () => base + now / 1000;
  const pass = (sec: number) => {
    for (let t = 0; t < sec; t += 0.066) q.tick(((now += 66), clock()), now);
  };
  const ask = (a: Quake, more: object = {}, id = 1) => {
    const w = c.people.find((p) => p.id === id)!;
    q.ask(w, { k: "quake", x: w.x, y: w.y, a, ...more }, clock(), now);
  };
  const heard = (a: Quake) => c.said.filter((e) => e.k === "quake" && e.a === a);
  /** Down she comes, and stamps. */
  const stamp = () => {
    for (let i = 0; i < 20 && !q.come(clock(), now); i++) now += 100;
    q.stamp(clock(), now);
    return heard(Quake.Stamp).at(-1)!;
  };
  return { ...c, q, pass, ask, heard, stamp, now: () => now, clock, wait: (ms: number) => (now += ms) };
}

describe("a crack", () => {
  test("is the same for everybody, has no jumps, and opens from her foot outwards", () => {
    expect(crackOf(3, 4, 1.2, 77)).toEqual(crackOf(3, 4, 1.2, 77));
    for (const arm of crackOf(0, 0, 2, 5)) for (let i = 1; i < arm.length; i++) expect(Math.hypot(arm[i]!.x - arm[i - 1]!.x, arm[i]!.y - arm[i - 1]!.y)).toBeCloseTo(1, 5);
    const arms = crackOf(0, 0, 0, 9), far = arms[0]!.at(-1)!;
    expect(far.x).toBeGreaterThan(18);
    expect(gapAt(arms, 5, far.x, far.y).off).toBeGreaterThan(8);
    expect(gapAt(arms, 99, far.x, far.y).off).toBeLessThan(1.01);
    expect(gapAt(arms, 0, 0, 0).off).toBe(Infinity);
  });
});

describe("Tenshi", () => {
  test("comes down on open ground near somebody, waits, and stamps by herself", () => {
    const c = set();
    expect(c.q.come(c.clock(), c.now())).toBe(true);
    expect(c.q.come(c.clock(), c.now())).toBe(false);
    const h = c.heard(Quake.Here)[0]!;
    expect(grid.isWalkable(h.x, h.y)).toBe(true);
    expect(Math.hypot(h.x, h.y + 6)).toBeLessThan(9);
    c.pass(WAIT_SEC - 1);
    expect(c.heard(Quake.Stamp).length).toBe(0);
    c.pass(1.5);
    expect(c.heard(Quake.Stamp)[0]).toMatchObject({ x: h.x, y: h.y, id: TENSHI_ID });
  });

  test("does it at once if she is dared to, by somebody who is there", () => {
    const c = set();
    c.q.come(c.clock(), c.now());
    const h = c.heard(Quake.Here)[0]!;
    c.pass(2);
    Object.assign(c.people[0]!, { x: h.x + 9, y: h.y });
    c.ask(Quake.Dare);
    expect(c.heard(Quake.Stamp).length).toBe(0);
    Object.assign(c.people[0]!, { x: h.x + 2, y: h.y });
    c.ask(Quake.Dare);
    // Past them, and not straight at them
    expect(Math.abs(c.heard(Quake.Stamp)[0]!.tx!)).toBeGreaterThan(3);
  });

  test("twice a day at different hours, and never to an empty campus", () => {
    for (let d = 0; d < 40; d++) {
      const [a, b] = visits(d);
      expect(a).toBeGreaterThanOrEqual(9 * 60);
      expect(b).toBeGreaterThan(a + 180);
      expect(b).toBeLessThan(20 * 60);
    }
    const c = set([], []);
    expect(c.q.come(c.clock(), c.now())).toBe(false);
  });
});

/** Somebody in it up to the neck. */
function fallen(residents: Array<[string, number, number]> = []) {
  for (let i = 0; i < 40; i++) {
    const c = set(residents, [[1, 0, -6], [2, 0, -40]]);
    c.wait(i * 137);
    const s = c.stamp(), arms = crackOf(s.x, s.y, s.tx!, s.to!);
    const p = arms[0]!.find((q) => q.d > 5 && grid.isWalkable(Math.round(q.x), Math.round(q.y)) && grid.isWalkable(Math.round(q.x) + 1, Math.round(q.y)));
    if (!p) continue;
    Object.assign(c.people[0]!, { x: p.x, y: p.y });
    c.pass(WINDUP + p.d / RUN + 0.3);
    return { ...c, s, p, arms };
  }
  throw new Error("nobody fell");
}

describe("in it up to the neck", () => {
  test("not before it is there", () => {
    const c = set();
    c.stamp();
    c.pass(WINDUP - 0.2);
    expect(c.heard(Quake.Stuck).filter((e) => e.id === 1)).toEqual([]);
  });

  test("a friend is worth four wriggles, and out one comes, clear of it", () => {
    const c = fallen();
    expect(c.heard(Quake.Stuck).some((e) => e.id === 1)).toBe(true);
    // Not from over there
    c.ask(Quake.Pull, { to: 1 }, 2);
    expect(c.heard(Quake.Pull).length).toBe(0);
    Object.assign(c.people[1]!, { x: c.p.x + 1.5, y: c.p.y });
    let pulls = 0;
    while (c.q.stuck.has(1) && pulls < 20) {
      c.ask(Quake.Pull, { to: 1 }, 2);
      c.ask(Quake.Pull, { to: 1 }, 2);
      pulls++;
      c.wait(450);
    }
    expect(pulls).toBe(Math.ceil(GRIP / 4));
    const out = c.heard(Quake.Out).find((e) => e.id === 1)!;
    expect(out.to).toBe(2);
    expect(grid.isWalkable(out.tx!, out.ty!)).toBe(true);
    expect(gapAt(c.arms, 99, out.tx!, out.ty!).off).toBeGreaterThan(0.6);
  });

  test("alone, one wriggles", () => {
    const c = fallen();
    let n = 0;
    while (c.q.stuck.has(1) && n < 60) {
      c.ask(Quake.Wriggle);
      c.wait(180);
      n++;
    }
    expect(n).toBe(GRIP);
  });

  test("or somebody who lives here comes and pulls", () => {
    const c = fallen([["marisa", 0, -7], ["alice", 0, -14], ["sanae", 9, -6]]);
    // They are wherever they were asked to be a moment later
    for (let i = 0; i < 24 && c.q.stuck.has(1); i++) {
      c.pass(1);
      c.arrive();
    }
    expect(c.heard(Quake.Out).find((e) => e.id === 1)?.to).toBeGreaterThanOrEqual(100);
  });

  test("whoever jumps is not taken, and whoever is elsewhere is let go", () => {
    const c = fallen();
    c.ask(Quake.Free);
    expect(c.q.stuck.has(1)).toBe(false);
    const d = set(), s = d.stamp(), p = crackOf(s.x, s.y, s.tx!, s.to!)[0]![4]!;
    Object.assign(d.people[0]!, { x: p.x, y: p.y });
    d.pass(WINDUP + p.d / RUN - 0.4);
    if (d.q.stuck.has(1)) return;
    d.ask(Quake.Jump);
    d.pass(0.9);
    expect(d.q.stuck.has(1)).toBe(false);
  });

  test("it shuts, and everybody is out", () => {
    const c = fallen([["marisa", 3, -6], ["cirno", 5, -6], ["sanae", 7, -6]]);
    c.pass(OPEN_SEC + 1);
    expect(c.q.stuck.size).toBe(0);
    expect(c.lifted.size).toBe(0);
    expect(c.heard(Quake.Gone).length).toBe(1);
    expect(c.q.greet()).toEqual([]);
    expect(c.q.come(c.clock(), c.now())).toBe(true);
  });

  test("now and then she is in it herself, and pays with a peach", () => {
    for (let i = 0; i < 60; i++) {
      const c = set();
      c.wait(i * 311);
      const s = c.stamp();
      c.pass(WINDUP + 0.2);
      expect(c.q.stuck.has(TENSHI_ID)).toBe(s.to! % 3 === 0);
      if (s.to! % 3) continue;
      c.ask(Quake.Free);
      Object.assign(c.people[0]!, { x: s.x + 2, y: s.y });
      for (let k = 0; k < 4; k++) {
        c.ask(Quake.Pull, { to: TENSHI_ID });
        c.wait(450);
      }
      if (c.q.stuck.has(1)) continue;
      expect(c.heard(Quake.Out).at(-1)).toMatchObject({ id: TENSHI_ID, to: 1 });
      // Nothing can hurt us now
      const p = crackOf(s.x, s.y, s.tx!, s.to!)[0]![6]!;
      Object.assign(c.people[0]!, { x: p.x, y: p.y });
      c.pass(3);
      expect(c.q.stuck.has(1)).toBe(false);
      return;
    }
    throw new Error("she never was");
  });
});

test("on the real campus she comes by herself, and nobody is left hanging", () => {
  const { room, join, pass } = open(visits(0)[0] - 1);
  const { npcSystem, games } = room as unknown as { npcSystem: { carried: Map<number, number>; errands: Map<number, object> }; games: { cracks: Cracks } };
  const a = join();
  a.put(0, -6);
  pass(4);
  const h = a.heard.find((e) => e.k === "quake" && e.a === Quake.Here)!;
  expect(h).toBeDefined();
  pass(WAIT_SEC + 6);
  expect(a.heard.some((e) => e.k === "quake" && e.a === Quake.Stamp)).toBe(true);
  const b = join();
  expect(b.heard.some((e) => e.k === "quake" && e.a === Quake.Stamp)).toBe(true);
  const helped = new Set<number>(), stuck = new Set<number>();
  for (let i = 0; i < OPEN_SEC; i++) {
    pass(1);
    for (const id of games.cracks.stuck.keys()) stuck.add(id);
    for (const s of games.cracks.stuck.values()) if (s.helper) helped.add(s.helper);
  }
  for (const id of stuck) expect(npcSystem.carried.has(id)).toBe(false);
  // Whoever came to pull goes about their own business again
  expect(helped.size).toBeGreaterThan(0);
  for (const id of helped) expect(npcSystem.errands.has(id)).toBe(false);
  // Once is enough for one morning
  pass(30);
  expect(a.heard.filter((e) => e.k === "quake" && e.a === Quake.Here).length).toBe(1);
});
