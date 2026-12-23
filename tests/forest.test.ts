import { describe, expect, test } from "bun:test";
import { AntTrain, antAt, ANT_LEN, ANT_PATH, Ants, BACK_DOOR, MOSS, MOSS_REACH, NEST, Order, Post, readGauge } from "../src/shared/ants";
import { ANTS_ID, Crowd, isCarrier } from "../src/shared/carrier";
import { GRILL_REACH, GRILLS, handReach, HELPINGS, pullOf, Smell, Smells } from "../src/shared/smells";
import { AFTER_YOU_MS, JOINT_TILES, LEAN_FROM, LEAN_MS, MOST_JOINTS, RACK, RACK_REACH, Stilt, stiltPx, Stilts } from "../src/shared/stilts";
import { benchOf } from "../src/shared/strays";
import { Flight, flightShape, flightZ, type ToyKind } from "../src/shared/toys";
import { humpAt, LAP_SEC, LAUNCH_REACH, meeting, Rhizome, Root, ROOT, ROOT_LEN, ROOT_LOOP, ROOT_REACH, rootAt } from "../src/shared/rhizome";
import { campus, grid, open } from "./campus";

const ask = (k: ToyKind, a: number, to = 0) => ({ k, x: 0, y: 0, a, to });

describe("Where it all is", () => {
  test("on solid ground, each with a key of its own", () => {
    for (const p of [RACK, MOSS, NEST, BACK_DOOR, ROOT, ...GRILLS]) expect([p, grid.isWalkable(Math.round(p.x), Math.round(p.y))]).toEqual([p, true]);
    const spots = [{ ...RACK, r: RACK_REACH }, { ...MOSS, r: MOSS_REACH }, { ...ROOT, r: ROOT_REACH }, ...GRILLS.map((g) => ({ ...g, r: GRILL_REACH }))];
    for (const [i, p] of spots.entries()) for (const q of spots.slice(i + 1)) expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeGreaterThan(p.r + q.r);
    expect([isCarrier(ANTS_ID), benchOf(ANTS_ID)]).toEqual([true, -1]);
  });
});

describe("Green stilts", () => {
  /** On their feet from the rack, `tiles` far, there and back. */
  const stroll = (s: Stilts, p: { x: number; y: number }, tiles: number, from: number): number => {
    let now = from;
    for (let d = 0; d < tiles; d += 0.25) {
      p.x += Math.floor(d / 3) % 2 ? -0.25 : 0.25;
      s.tick((now += 60));
    }
    return now;
  };

  test("grow a joint every few steps, and stop somewhere", () => {
    const h = campus([], [[1, RACK.x, RACK.y]]);
    const s = new Stilts(h.field);
    s.ask(h.people[0]!, ask("stilt", Stilt.Up), 0);
    let now = stroll(s, h.people[0]!, JOINT_TILES * 3 + 0.5, 0);
    expect(s.up.get(1)!.joints).toBe(4);
    now = stroll(s, h.people[0]!, JOINT_TILES * 30, now);
    expect(s.up.get(1)!.joints).toBe(MOST_JOINTS);
    expect(h.of(Stilt.Up).at(-1)!.to).toBe(MOST_JOINTS);
    // A gap in the air is not a walk
    const t = new Stilts(h.field);
    Object.assign(h.people[0]!, RACK);
    t.ask(h.people[0]!, ask("stilt", Stilt.Up), 0);
    h.people[0]!.x += 30;
    t.tick(100);
    expect(t.up.get(1)!.joints).toBe(1);
  });

  test("nobody gets on from the other side of the forest", () => {
    const h = campus([], [[1, RACK.x + 5, RACK.y]]);
    const s = new Stilts(h.field);
    s.ask(h.people[0]!, ask("stilt", Stilt.Up), 0);
    expect(s.up.size).toBe(0);
  });

  test("the way down is as long as they are tall, and ends on the ground", () => {
    for (let to = 0; to <= 8; to++) {
      const h = campus([], [[1, RACK.x, RACK.y]]);
      const s = new Stilts(h.field);
      s.ask(h.people[0]!, ask("stilt", Stilt.Up), 0);
      const now = stroll(s, h.people[0]!, JOINT_TILES * 12, 0);
      s.ask(h.people[0]!, ask("stilt", Stilt.Fall, to), now);
      const [fall] = h.of(Stilt.Fall);
      expect(grid.isWalkable(fall!.tx!, fall!.ty!)).toBe(true);
      const far = Math.hypot(fall!.tx! - fall!.x, fall!.ty! - fall!.y);
      expect(far).toBeGreaterThan((stiltPx(MOST_JOINTS) / 32) * 0.55);
      expect(far).toBeLessThan(stiltPx(MOST_JOINTS) / 32 + 2.5);
      expect(s.up.size).toBe(0);
    }
  });

  test("fall like a tree: from the top, and round, more or less", () => {
    const s = flightShape(Flight.Topple, 5);
    expect([flightZ(s, 0), Math.round(flightZ(s, 1))]).toEqual([160, 0]);
    for (const u of [0.25, 0.5, 0.75]) expect(Math.abs(flightZ(s, u) - 160 * Math.sqrt(1 - u * u))).toBeLessThan(17);
  });

  const pair = () => {
    const h = campus([], [[1, RACK.x, RACK.y], [2, RACK.x, RACK.y - 1]]);
    const s = new Stilts(h.field);
    for (const p of h.people) s.ask(p, ask("stilt", Stilt.Up), 0);
    h.people[1]!.x += 5;
    let now = 0;
    for (const p of h.people) now = stroll(s, p, JOINT_TILES * LEAN_FROM + 1, now);
    expect(h.of(Stilt.Lean)).toEqual([]);
    Object.assign(h.people[1]!, { x: h.people[0]!.x + 1, y: h.people[0]!.y });
    s.tick((now += 60));
    expect(h.of(Stilt.Lean).map((e) => [e.id, e.to])).toEqual([[1, 2], [2, 1]]);
    return { h, s, now };
  };

  test("two who meet hold each other up until somebody has been polite for long enough", () => {
    const { h, s, now } = pair();
    s.ask(h.people[0]!, ask("stilt", Stilt.Fall), now + 100);
    expect(h.of(Stilt.After).length).toBe(1);
    s.tick(now + AFTER_YOU_MS);
    expect(s.up.size).toBe(2);
    s.tick(now + AFTER_YOU_MS + 200);
    const falls = h.of(Stilt.Fall);
    expect(falls.map((e) => e.id).sort()).toEqual([1, 2]);
    // Away from each other
    expect(falls.find((e) => e.id === 1)!.tx!).toBeLessThan(falls.find((e) => e.id === 2)!.tx!);
  });

  test("and nobody is held for longer than a moment, or by somebody who has left", () => {
    const a = pair();
    a.s.tick(a.now + LEAN_MS + 10);
    expect(a.s.up.size).toBe(0);
    const b = pair();
    b.s.left(2);
    b.s.tick(b.now + 100);
    b.s.ask(b.h.people[0]!, ask("stilt", Stilt.Fall), b.now + 200);
    expect(b.h.of(Stilt.Fall).map((e) => e.id)).toEqual([1]);
  });
});

describe("Carried off by ants", () => {
  const go = (h: ReturnType<typeof campus>, a: AntTrain, sec: number, from = 0, steer: (now: number) => void = () => {}) => {
    let now = from;
    for (; now < from + sec * 1000 && h.of(Crowd.Over).length === 0; now += 50) {
      for (const p of h.people) if (a.riders.some((r) => r.id === p.id)) Object.assign(p, { x: a.x, y: a.y });
      steer(now);
      a.tick(0.05, now);
    }
    return now;
  };

  test("the way there is in one piece and mostly on the ground", () => {
    expect(antAt(0)).toMatchObject(MOSS);
    expect(antAt(ANT_LEN)).toMatchObject(NEST);
    for (let s = 0; s < ANT_LEN - 0.1; s += 0.1) {
      const p = antAt(s), q = antAt(s + 0.1);
      expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeLessThan(0.11);
    }
    for (const p of ANT_PATH) expect([p, grid.isWalkable(Math.round(p.x), Math.round(p.y))]).toEqual([p, true]);
  });

  test("three tries, and then back where people go", () => {
    const h = campus([["wriggle", 28, -22], ["chen", 27, -23]], [[1, MOSS.x, MOSS.y]]);
    const a = new AntTrain(h.field);
    a.ask(h.people[0]!, ask("ants", Crowd.In), 0);
    const posts = new Set<Post>();
    const end = go(h, a, 60, 0, () => {
      h.arrive();
      const g = h.of(Crowd.Pose).at(-1)?.to;
      if (g !== undefined) posts.add(readGauge(g).post);
    });
    expect(end).toBeLessThan(32_000);
    expect([...posts]).toEqual([Post.March, Post.HeadFirst, Post.FeetFirst, Post.RunUp]);
    expect(h.of(Crowd.Over)[0]).toMatchObject({ to: Ants.Returned, tx: 2 });
    for (const e of h.of(Crowd.Out)) expect(grid.isWalkable(e.tx!, e.ty!)).toBe(true);
    // Wriggle directs, and does not ride
    expect(h.of(Crowd.In).some((e) => e.id === 100)).toBe(false);
    expect(h.of(Crowd.Say).map((e) => e.to)).toEqual([Order.Go, Order.Road, Order.Head, Order.Feet, Order.Run, Order.Sorry]);
    expect([h.errands.size, h.lifted.size]).toEqual([0, 0]);
  });

  test("whoever is three inches tall fits, and there is a back door", () => {
    const h = campus([], [[1, MOSS.x, MOSS.y], [2, MOSS.x, MOSS.y]]);
    const a = new AntTrain(h.field);
    a.ask(h.people[0]!, ask("ants", Crowd.In, 1), 0);
    a.ask(h.people[1]!, ask("ants", Crowd.In), 0);
    go(h, a, 60);
    const out = Object.fromEntries(h.of(Crowd.Out).map((e) => [e.id, e]));
    expect([out[1]!.tx, out[1]!.ty, out[1]!.to]).toEqual([BACK_DOOR.x, BACK_DOOR.y, Flight.Dash]);
    expect(out[2]!.to).toBe(Flight.Toss);
  });

  test("one word gets anybody up, before it moves or after", () => {
    const h = campus([], [[1, MOSS.x, MOSS.y]]);
    const a = new AntTrain(h.field);
    a.ask(h.people[0]!, ask("ants", Crowd.In), 0);
    a.ask(h.people[0]!, ask("ants", Crowd.Act), 500);
    expect(a.riders.length).toBe(0);
    a.tick(0.05, 600);
    expect(h.of(Crowd.Over)[0]!.to).toBe(Ants.Up);
    h.said.length = 0;
    a.ask(h.people[0]!, ask("ants", Crowd.In), 1000);
    const now = go(h, a, 9, 1000);
    a.ask(h.people[0]!, ask("ants", Crowd.Act), now);
    expect(a.riders.length).toBe(0);
  });
});

describe("A war of two smells", () => {
  const [W, E] = GRILLS;
  const mid = { x: 28, y: -21 };

  /** Fanned like mad, by whoever is given, until `sec` are over. Players with `led` go where their noses do. */
  const war = (h: ReturnType<typeof campus>, s: Smells, sec: number, fans: number[], led: number[] = [], lazy: number[] = []) => {
    const been: number[] = [];
    for (let now = 0; now < sec * 1000; now += 50) {
      if (now % 250 === 0) for (const id of fans) s.ask(h.people.find((p) => p.id === id)!, ask("smell", Smell.Fan), now);
      if (now % 1000 === 0) for (const id of lazy) s.ask(h.people.find((p) => p.id === id)!, ask("smell", Smell.Fan), now);
      s.tick(0.05, now, now / 1000);
      for (const id of led) {
        const p = h.people.find((q) => q.id === id)!;
        const v = pullOf([0, 1].map((g) => (s.has[g as 0 | 1] === id ? s.heat[g as 0 | 1] : 0)), p.x, p.y, now / 1000);
        p.x += v.x * 0.05;
        p.y += v.y * 0.05;
        been.push(p.x);
      }
    }
    return been;
  };

  test("a cold grill has hold of nobody", () => {
    expect(handReach(0)).toBe(0);
    const h = campus([], [[1, W.x + 1, W.y], [2, mid.x, mid.y]]);
    const s = new Smells(h.field);
    s.tick(0.05, 0, 0);
    expect(h.said).toEqual([]);
  });

  test("whoever is in reach floats in, eats, and is let go", () => {
    const h = campus([["chen", mid.x, mid.y]], [[1, W.x, W.y - 1]]);
    const s = new Smells(h.field);
    war(h, s, 8, [1]);
    expect(h.of(Smell.Bite).map((e) => [e.id, e.to])).toEqual([[100, 0]]);
    expect(h.lifted.size).toBe(0);
    expect(Math.hypot(h.npcs[0]!.x - W.x, h.npcs[0]!.y - W.y)).toBeLessThan(1.5);
    // The one with the fan smells nothing
    expect(h.of(Smell.Hand).some((e) => e.id === 1)).toBe(false);
  });

  test("two fans, and the one in the middle goes back and forth", () => {
    const h = campus([], [[1, W.x, W.y - 1], [2, E.x, E.y - 1], [3, mid.x, mid.y]]);
    const s = new Smells(h.field);
    const been = war(h, s, 8, [1, 2], [3]).slice(20);
    expect([...s.has]).toEqual([3, 3]);
    expect(h.of(Smell.Bite)).toEqual([]);
    expect(Math.max(...been) - Math.min(...been)).toBeGreaterThan(2);
  });

  test("whoever fans harder has them in the end", () => {
    for (const [hard, soft] of [[1, 2], [2, 1]] as const) {
      const h = campus([], [[1, W.x, W.y - 1], [2, E.x, E.y - 1], [3, mid.x, mid.y]]);
      const s = new Smells(h.field);
      war(h, s, 14, [hard], [3], [soft]);
      expect(h.of(Smell.Bite)[0]).toMatchObject({ id: 3, to: hard - 1 });
    }
  });

  test("a held nose is respected", () => {
    const h = campus([], [[1, W.x, W.y - 1], [3, mid.x, mid.y]]);
    const s = new Smells(h.field);
    war(h, s, 2, [1]);
    expect(s.has[0]).toBe(3);
    s.ask(h.people[1]!, ask("smell", Smell.Nose), 2000);
    s.tick(0.05, 2050, 2.05);
    expect(s.has[0]).toBe(0);
  });

  test("Mokou answers for Mystia's grill, and then it is whoever fanned who is hungry", () => {
    const h = campus([["mokou", 27, -22]], [[1, E.x, E.y - 1]]);
    const s = new Smells(h.field);
    war(h, s, 4, [1]);
    expect(h.of(Smell.Fan).some((e) => e.id === 100 && e.to === 0)).toBe(true);
  });

  test("it ends with Yuyuko, who has both", () => {
    for (const at of [[["yuyuko", 0, 0]], []] as Array<Array<[string, number, number]>>) {
      const h = campus(at, [[1, W.x, W.y - 1], ...Array.from({ length: HELPINGS }, (_, i) => [10 + i, W.x + 3, W.y + 1] as [number, number, number])]);
      const s = new Smells(h.field);
      war(h, s, 24, [1], h.people.filter((p) => p.id >= 10).map((p) => p.id));
      expect(h.of(Smell.Coming).length).toBeGreaterThan(0);
      expect(h.of(Smell.Gone).slice(0, 2).map((e) => [e.to, e.id])).toEqual([[1, at.length ? 100 : 0], [0, at.length ? 100 : 0]]);
    }
  });
});

describe("It is all one plant", () => {
  test("the root goes all the way round", () => {
    expect(rootAt(0)).toMatchObject(ROOT);
    expect(rootAt(ROOT_LEN)).toMatchObject(ROOT);
    for (let d = 0; d < ROOT_LEN; d += 0.2) {
      const p = rootAt(d), q = rootAt(d + 0.2);
      expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeLessThan(0.21);
    }
    expect(ROOT_LOOP.length).toBeGreaterThan(6);
    // Under Mokou
    let near = 9;
    for (let d = 0; d < ROOT_LEN; d += 0.1) near = Math.min(near, Math.hypot(rootAt(d).x - 27, rootAt(d).y + 22));
    expect(near).toBeLessThan(0.3);
  });

  test("two humps the opposite way round meet in one place, whoever does the sums", () => {
    const a = { at: 100, way: 0 }, b = { at: 103, way: 1 };
    const t = meeting(a, b)!;
    const p = rootAt(humpAt(a, t)!), q = rootAt(humpAt(b, t)!);
    expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeLessThan(0.01);
    expect(meeting(a, { at: 101, way: 0 })).toBeNull();
    expect(meeting(a, { at: 100 + LAP_SEC, way: 1 })).toBeNull();
    expect(humpAt(a, 100 + LAP_SEC + 0.1)).toBeNull();
  });

  test("whoever stands there goes up, once; players see to themselves", () => {
    const at = rootAt(humpAt({ at: 0, way: 0 }, meeting({ at: 0, way: 0 }, { at: 1, way: 1 })!)!);
    const h = campus([["chen", at.x, at.y], ["ran", at.x + LAUNCH_REACH + 1, at.y]], [[1, ROOT.x, ROOT.y], [2, at.x, at.y]]);
    const r = new Rhizome(h.field);
    r.tick(-0.05);
    r.ask(h.people[0]!, ask("root", Root.Shake), 0, 0);
    r.ask(h.people[0]!, ask("root", Root.Shake), 0.2, 200);
    r.ask(h.people[0]!, ask("root", Root.Shake), 1, 1000);
    expect(h.of(Root.Shake).map((e) => [e.at, e.to])).toEqual([[0, 0], [1, 1]]);
    expect(r.greet().length).toBe(2);
    for (let c = 0; c < LAP_SEC + 2; c += 0.05) r.tick(c);
    expect(h.of(Root.Meet).length).toBe(1);
    expect(h.said.filter((e) => e.k === "fly").map((e) => e.id)).toEqual([100]);
    expect(r.humps.length).toBe(0);
  });
});

describe("The real forest", () => {
  test("Wriggle keeps to the clearing, all day", () => {
    for (const minute of [8 * 60, 13 * 60, 21 * 60]) {
      const { room, join, pass } = open(minute);
      join().put(28, -20);
      const [w] = (room as unknown as { npcSystem: { byChar(id: string): Array<{ x: number; y: number }> } }).npcSystem.byChar("wriggle");
      for (let i = 0; i < 12; i++) {
        pass(10);
        expect(Math.hypot(w!.x - 29, w!.y + 23)).toBeLessThan(9);
      }
    }
  });

  test("all four answer", () => {
    const { join, pass } = open(11 * 60);
    pass(3);
    const a = join();
    const heard = (k: string, n: number) => a.heard.some((e) => e.k === k && e.a === n);
    for (const [at, k, n] of [[RACK, "stilt", Stilt.Up], [ROOT, "root", Root.Shake], [GRILLS[1], "smell", Smell.Fan], [MOSS, "ants", Crowd.In]] as const) {
      a.put(at.x, at.y);
      pass(0.7);
      a.say({ k, a: n });
      pass(0.7);
      expect([k, heard(k, n)]).toEqual([k, true]);
    }
  });
});
