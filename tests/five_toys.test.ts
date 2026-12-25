import { describe, expect, test } from "bun:test";
import { BALL_ID, COAT_ID, Crowd, isCarrier, TOAD_ID } from "../src/shared/carrier";
import { BELL, BELL_REACH } from "../src/shared/bell";
import { CIRCLE, CIRCLE_R } from "../src/shared/bodies";
import { BOX, BOX_REACH } from "../src/shared/borrow";
import { Coat, COAT_HOOK, COAT_REACH, COUNTER, CoatWalk } from "../src/shared/coat";
import { CAPE, CAPE_REACH, Head, Heads, ROLL_MS } from "../src/shared/heads";
import { MORTAR_REACH, MORTARS } from "../src/shared/mochi";
import { BOARD_REACH, ENGINE_ID, headingOf, YARD } from "../src/shared/project";
import { PATCH, PATCH_REACH, Puff, PUFF_SEC, Puffs } from "../src/shared/puffball";
import { SLIP_REACH, SLIP_TABLE } from "../src/shared/slips";
import { Ball, HEAP, HEAP_REACH, R_MIN, Snowball } from "../src/shared/snowball";
import { BEAN_STAND, STAND_REACH } from "../src/shared/setsubun";
import { benchOf } from "../src/shared/strays";
import { GreatToad, Gulp, spitRange, Toad, TOAD_HOME, TOAD_REACH } from "../src/shared/toad";
import { CRANE_REACH, CRANE_TABLE, type ToyEvent } from "../src/shared/toys";
import type { Carrier } from "../src/shared/carrier";
import { campus, grid, open } from "./campus";

const ask = (a: number, to = 0) => ({ k: "coat" as const, x: 0, y: 0, a, to });

/** Everybody aboard keeps up, as their browsers would see to. */
function ride(h: ReturnType<typeof campus>, c: Carrier, from: number, sec: number, steer: (now: number) => void = () => {}): number {
  let now = from;
  for (; now < from + sec * 1000 && h.of(Crowd.Over).length === 0; now += 50) {
    h.arrive();
    for (const p of h.people) if (c.riders.some((r) => r.id === p.id)) Object.assign(p, { x: c.x, y: c.y });
    steer(now);
    c.tick(0.05, now);
  }
  return now;
}

describe("Where the toys are", () => {
  test("on solid ground, and nobody else answers to their numbers", () => {
    for (const p of [COAT_HOOK, COUNTER, TOAD_HOME, HEAP, CAPE, PATCH]) expect([p, grid.isWalkable(p.x, p.y)]).toEqual([p, true]);
    for (const id of [ENGINE_ID, COAT_ID, TOAD_ID, BALL_ID]) expect([isCarrier(id), benchOf(id)]).toEqual([true, -1]);
    expect(new Set([ENGINE_ID, COAT_ID, TOAD_ID, BALL_ID]).size).toBe(4);
    for (const id of [0, 5, -1, -2, -10, -99]) expect(isCarrier(id)).toBe(false);
  });
});

describe("One key", () => {
  test("means one thing wherever one stands", () => {
    const spots = [
      { ...BELL, r: BELL_REACH }, { ...BOX, r: BOX_REACH }, { ...YARD, r: BOARD_REACH - 0.6 }, { ...CIRCLE, r: CIRCLE_R }, ...MORTARS.map((m) => ({ ...m, r: MORTAR_REACH })),
      { ...COAT_HOOK, r: COAT_REACH }, { ...TOAD_HOME, r: TOAD_REACH }, { ...HEAP, r: HEAP_REACH }, { ...CAPE, r: CAPE_REACH }, { ...PATCH, r: PATCH_REACH }, { ...BEAN_STAND, r: STAND_REACH }, { ...CRANE_TABLE, r: CRANE_REACH }, { ...SLIP_TABLE, r: SLIP_REACH },
    ];
    // Two mortars side by side are one toy
    const mortar = (p: { r: number; x: number; y: number }) => MORTARS.some((m) => m.x === p.x && m.y === p.y);
    for (const [i, p] of spots.entries()) for (const q of spots.slice(i + 1)) if (!(mortar(p) && mortar(q))) expect([p, q, Math.hypot(p.x - q.x, p.y - q.y) > p.r + q.r]).toEqual([p, q, true]);
  });
});

describe("One perfectly normal adult", () => {
  const near: Array<[string, number, number]> = [["cirno", 10, -11], ["chen", 12, -11]];
  const walk = (careful: boolean) => {
    const h = campus(near, [[1, COAT_HOOK.x, COAT_HOOK.y]]);
    const c = new CoatWalk(h.field);
    c.ask(h.people[0]!, ask(Crowd.In), 1000);
    ride(h, c, 1000, 80, (now) => {
      const d = Math.hypot(COUNTER.x - c.x, COUNTER.y - c.y);
      let want = d < 1.4 ? 0 : headingOf(COUNTER.x - c.x, COUNTER.y - c.y);
      if (careful && Math.abs(c.lean) > 0.35) want = c.lean > 0 ? 3 : 7;
      c.ask(h.people[0]!, ask(Crowd.Want, want), now);
    });
    return { h, c };
  };

  test("gets served, if the legs listen to the rest", () => {
    const { h, c } = walk(true);
    expect(h.of(Crowd.Over)[0]).toMatchObject({ to: Coat.Served, tx: 3 });
    expect(c.riders).toHaveLength(0);
    expect(h.lifted.size + h.errands.size).toBe(0);
  });

  test("falls over, if they do not, and everybody lands somewhere", () => {
    const { h } = walk(false);
    expect(h.of(Crowd.Over)[0]).toMatchObject({ to: Coat.Fell, tx: 3 });
    const out = h.of(Crowd.Out);
    expect(out).toHaveLength(3);
    for (const e of out) expect(grid.isWalkable(e.tx!, e.ty!)).toBe(true);
    expect(h.lifted.size).toBe(0);
  });

  test("a friend takes a resident's place, and one person is not enough", () => {
    const h = campus([...near, ["sanae", 11, -11]], [[1, COAT_HOOK.x, COAT_HOOK.y], [2, COAT_HOOK.x, COAT_HOOK.y], [3, COAT_HOOK.x, COAT_HOOK.y], [4, COAT_HOOK.x, COAT_HOOK.y]]);
    const c = new CoatWalk(h.field);
    c.ask(h.people[0]!, ask(Crowd.In), 1000);
    ride(h, c, 1000, 2.5);
    expect(c.riders.map((r) => r.resident)).toEqual([false, true, true]);
    for (const p of h.people.slice(1)) c.ask(p, ask(Crowd.In), 4000);
    expect(c.riders.map((r) => r.id)).toEqual([1, 2, 3, 4]);
    expect(h.lifted.size).toBe(0);
    const lone = campus([], [[1, COAT_HOOK.x, COAT_HOOK.y]]);
    const d = new CoatWalk(lone.field);
    d.ask(lone.people[0]!, ask(Crowd.In), 1000);
    ride(lone, d, 1000, 9);
    expect(lone.of(Crowd.Over)[0]!.to).toBe(Coat.Short);
  });
});

describe("The great toad", () => {
  const go = (pals: number) => {
    const h = campus((["alice", "sanae"] as const).slice(0, pals).map((c, i) => [c, 17 + i, 6]), [[1, TOAD_HOME.x, TOAD_HOME.y]]);
    const t = new GreatToad(h.field);
    t.ask(h.people[0]!, ask(Crowd.In), 1000);
    let now = ride(h, t, 1000, 5, (at) => t.ask(h.people[0]!, ask(Crowd.Want, 7), at));
    t.ask(h.people[0]!, ask(Crowd.Act), now);
    const from = { x: 0 };
    now = ride(h, t, now, 2, () => (from.x = t.x));
    return { h, t, now, far: from.x - h.of(Crowd.Out).find((e) => e.id === 1)!.tx! };
  };

  test("hops where it is told, spits further when it is fuller, and goes home by itself", () => {
    const one = go(0), three = go(2);
    expect(one.h.of(Crowd.Act).some((e) => e.to === Gulp.Hop && e.tx! < TOAD_HOME.x)).toBe(true);
    expect(one.h.of(Crowd.Over)[0]).toMatchObject({ to: Toad.Spat, tx: 1 });
    expect(three.h.of(Crowd.Over)[0]).toMatchObject({ to: Toad.Spat, tx: 3 });
    expect(three.far).toBeGreaterThan(one.far + 3);
    expect(spitRange(4)).toBeGreaterThan(spitRange(1));
    for (const e of three.h.of(Crowd.Out)) expect(grid.isWalkable(e.tx!, e.ty!)).toBe(true);
    expect(one.t.greet()).toHaveLength(1);
    for (let t = one.now; t < one.now + 20_000; t += 50) one.t.tick(0.05, t);
    expect([one.t.x, one.t.y]).toEqual([TOAD_HOME.x, TOAD_HOME.y]);
    expect(one.t.greet()).toHaveLength(0);
  });
});

describe("Snowball with legs", () => {
  test("grows, picks up residents but not players, and bursts on request", () => {
    const h = campus([["alice", -15, -7], ["sanae", -12, -7]], [[1, HEAP.x, HEAP.y], [2, -14, -7]]);
    // Nobody comes along at first
    const free = h.field.free;
    h.field.free = () => [];
    const b = new Snowball(h.field);
    b.ask(h.people[0]!, ask(Crowd.In), 1000);
    let now = ride(h, b, 1000, 1.7);
    h.field.free = free;
    now = ride(h, b, now, 5, (at) => b.ask(h.people[0]!, ask(Crowd.Want, 3), at));
    expect(b.riders.map((r) => r.id).sort((p, q) => p - q)).toEqual([1, 100, 101]);
    expect(b.r).toBeGreaterThan(R_MIN + 0.14);
    b.ask(h.people[0]!, ask(Crowd.Act), now);
    expect(h.of(Crowd.Over)[0]).toMatchObject({ to: Ball.Burst, tx: 3 });
    expect(new Set(h.of(Crowd.Out).map((e) => `${e.tx},${e.ty}`)).size).toBe(3);
    expect(h.lifted.size).toBe(0);
  });
});

describe("Mind your head", () => {
  const start = () => {
    const h = campus([], [[1, CAPE.x, CAPE.y], [2, CAPE.x, CAPE.y - 1]]);
    const heads = new Heads(h.field);
    heads.ask(h.people[0]!, ask(Head.Off, 3), 1000);
    expect(heads.loose.size).toBe(0);
    heads.ask(h.people[0]!, ask(Head.Cape, 1), 1000);
    heads.ask(h.people[0]!, ask(Head.Off, 3), 2000);
    return { h, heads, at: heads.loose.get(1)! };
  };

  test("only with the cape on; it can be kicked, and is found by walking up to it", () => {
    const { h, heads, at } = start();
    expect(at.x).toBeGreaterThan(CAPE.x + 2);
    // From over there, and then from beside it
    heads.ask(h.people[1]!, ask(Head.Kick, 1), 4000);
    expect(at.kicks).toBe(0);
    const before = { ...at };
    Object.assign(h.people[1]!, { x: at.x - 1, y: at.y });
    heads.ask(h.people[1]!, ask(Head.Kick, 1), 4000);
    expect([at.kicks, at.x > before.x, grid.isWalkable(at.x, at.y)]).toEqual([1, true, true]);
    Object.assign(h.people[0]!, { x: at.x, y: at.y });
    heads.tick(4000 + ROLL_MS - 1);
    expect(heads.loose.size).toBe(1);
    heads.tick(4000 + ROLL_MS + 1);
    expect(h.of(Head.On)[0]).toMatchObject({ id: 1, to: 1, tx: 0 });
  });

  test("somebody brings it back in the end, and handing the cape in puts everything right", () => {
    const { h, heads } = start();
    expect(heads.greet().map((e) => e.a)).toEqual([Head.Cape, Head.Off]);
    heads.tick(60_000);
    expect(h.of(Head.On)[0]!.tx).toBe(1);
    heads.ask(h.people[0]!, ask(Head.Cape, 0), 61_000);
    expect(heads.greet()).toHaveLength(0);
  });
});

describe("Puffball", () => {
  test("a resident takes the string, a friend takes it over, and out it all goes", () => {
    const h = campus([["alice", PATCH.x + 3, PATCH.y]], [[1, PATCH.x, PATCH.y], [2, PATCH.x + 1, PATCH.y]]);
    const p = new Puffs(h.field, () => 0);
    const [me, pal] = h.people as [typeof h.people[0], typeof h.people[0]];
    p.ask(me, ask(Puff.Eat), 1000);
    p.tick(2000);
    expect(h.errands.size).toBe(0);
    p.tick(4000);
    h.arrive();
    p.tick(4100);
    expect(p.round.get(1)!.holder).toBe(100);
    p.ask(pal, ask(Puff.Hold, 1), 5000);
    expect([p.round.get(1)!.holder, h.errands.size]).toEqual([2, 0]);
    // Nobody pulls it out of a player's hand
    p.ask(h.people[1]!, ask(Puff.Hold, 0), 6000);
    expect(p.round.get(1)!.holder).toBe(0);
    p.ask(me, ask(Puff.Whoosh, 3), 7000);
    const off = h.of(Puff.Whoosh)[0]!;
    expect([off.tx! > me.x, grid.isWalkable(off.tx!, off.ty!)]).toEqual([true, true]);
    expect(p.round.size).toBe(0);
  });

  test("the air runs out by itself", () => {
    const h = campus([], [[1, PATCH.x, PATCH.y]]);
    const p = new Puffs(h.field);
    p.ask(h.people[0]!, ask(Puff.Eat), 1000);
    p.tick(1000 + PUFF_SEC * 1000);
    expect(h.of(Puff.Whoosh)).toHaveLength(1);
  });
});

describe("On the real campus", () => {
  const told = (p: { heard: ToyEvent[] }, k: string, a: number) => p.heard.filter((e) => e.k === k && e.a === a);

  test("anybody inside may let go, and residents get their legs back", () => {
    for (const [k, id, at] of [["coat", COAT_ID, COAT_HOOK], ["toad", TOAD_ID, TOAD_HOME], ["ball", BALL_ID, HEAP]] as const) {
      const { room, join, pass } = open(12 * 60);
      const a = join();
      pass(1);
      a.say({ k, a: Crowd.In });
      expect(told(a, k, Crowd.In)).toHaveLength(0);
      a.put(at.x, at.y);
      a.say({ k, a: Crowd.In });
      a.say({ k: "hitch", a: 1, to: id });
      expect([k, a.s.hitch]).toEqual([k, id]);
      pass(1);
      expect(told(a, k, Crowd.Pose).length).toBeGreaterThan(3);
      a.say({ k: "hitch", a: 0 });
      pass(0.4);
      expect([k, told(a, k, Crowd.Over).length, room.npcSystem.carried.size]).toEqual([k, 1, 0]);
      expect(room.npcSystem.errands.size).toBe(0);
    }
  });

  test("nobody can say they are in a thing they are not in", () => {
    const { join, pass } = open(12 * 60);
    const a = join();
    pass(1);
    a.put(TOAD_HOME.x, TOAD_HOME.y);
    a.say({ k: "hitch", a: 1, to: TOAD_ID });
    expect(a.s.hitch).toBe(0);
  });

  test("a cape and a round person are news to whoever comes in late", () => {
    const { join, pass } = open(12 * 60);
    const a = join(), b = join();
    pass(1);
    a.put(CAPE.x, CAPE.y);
    b.put(PATCH.x, PATCH.y);
    a.say({ k: "head", a: Head.Cape, to: 1 });
    b.say({ k: "puff", a: Puff.Eat });
    pass(0.2);
    const c = join();
    expect([told(c, "head", Head.Cape)[0]?.id, told(c, "puff", Puff.Eat)[0]?.id]).toEqual([a.s.id, b.s.id]);
  });
});
