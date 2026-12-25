import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import { DEEDS } from "../src/client/mischief_text";
import { sampleBusAt, LAP_PERIOD_SEC } from "../src/shared/bus_schedule";
import { ARM, BARROW, barrowAt, CALL_SEC, Collection, collects, ORIN_ID, POST_ID, reached, RING, rounds, schedule, Sweep, SWEEP_POST, UP_MS, VENT } from "../src/shared/sweep";
import { GEYSER_PERIOD } from "../src/shared/toys";
import { campus, clockAt, grid, open } from "./campus";

const P = SWEEP_POST, NOON = clockAt(0, 720);

describe("a small blue flame", () => {
  const who = (hands: Array<[number, number]>, hollow?: (id: number) => boolean) => [...reached(hands, hollow).keys()].sort((a, b) => a - b);

  test("goes from hand to hand, as far as there are hands", () => {
    expect(who([])).toEqual([]);
    expect(who([[1, POST_ID], [2, 1], [2, 3]])).toEqual([1, 2, 3]);
    const r = reached([[1, POST_ID], [2, 1], [2, 3], [4, POST_ID]]);
    expect([1, 2, 3, 4].map((id) => r.get(id)!.deep)).toEqual([1, 2, 3, 1]);
    expect(r.get(3)!.from).toBe(2);
  });

  test("does not care how many friends one has, if none of them has the post", () => {
    expect(who([[1, POST_ID], [2, 3]])).toEqual([1]);
    expect(who([[1, 2], [2, 3], [3, 4], [4, 1]])).toEqual([]);
  });

  test("goes round a ring once, and comes to an end", () => {
    expect(who([[1, POST_ID], [1, 2], [2, 3], [3, POST_ID]])).toEqual([1, 2, 3]);
  });

  test("goes out in the hand of somebody who is not there", () => {
    expect(who([[1, POST_ID], [1, 9], [9, 2], [2, 3]], (id) => id === 9)).toEqual([1]);
  });
});

describe("Orin", () => {
  const LOCALS: Array<[string, number, number]> = [["cirno", -18, -17], ["meiling", -14, -17], ["reimu", -13, -23], ["alice", -19, -25], ["marisa", -12, -20], ["sanae", -24, -24], ["youmu", 30, 20]];
  function set(residents = LOCALS, players: Array<[number, number, number]> = [[1, P.x, P.y - 1], [2, P.x + 1, P.y]], quiet = () => true) {
    const c = campus(residents, players), q = new Collection(c.field, quiet);
    let now = 500_000, clock = NOON;
    const pass = (sec: number, each?: () => void) => { for (let t = 0; t < sec; t += 0.066) { q.tick(0.066, (clock += 0.066), (now += 66)); c.arrive(); each?.(); } };
    const ask = (id: number, a: Sweep, to?: number) => q.ask(c.people.find((p) => p.id === id)!, { k: "sweep", x: 0, y: 0, a, to }, clock, (now += 300));
    const verdict = () => {
      const l = c.of(Sweep.Whistle).at(-1)!.list!, n = l[0]!, kept: number[] = [], lost: number[] = [], spots: Array<[number, number]> = [];
      for (let i = 0; i < n; i++) kept.push(l[1 + i * 2]!);
      for (let i = 1 + n * 2; i < l.length; i += 4) { lost.push(l[i]!); spots.push([l[i + 2]!, l[i + 3]!]); }
      return { kept, lost, spots };
    };
    return { ...c, q, pass, ask, verdict };
  }
  /** To the whistle, and no further. */
  const REST = CALL_SEC + 0.2;

  test("comes when somebody blows, and only from close by, in the daytime, on level ground", () => {
    const c = set();
    c.people[0]!.x = P.x + 9;
    c.ask(1, Sweep.Call);
    expect(c.said).toEqual([]);
    c.people[0]!.x = P.x;
    c.ask(1, Sweep.Call);
    expect(c.of(Sweep.Call).map((e) => e.id)).toEqual([ORIN_ID]);
    c.ask(1, Sweep.Call);
    expect(c.of(Sweep.Call).length).toBe(1);
    const d = set(LOCALS, undefined, () => false);
    d.ask(1, Sweep.Call);
    expect(d.said).toEqual([]);
    expect(collects(NOON)).toBe(true);
    expect(collects(clockAt(0, 23 * 60))).toBe(false);
    for (let day = 0; day < 40; day++) for (const m of rounds(day)) expect([day, collects(clockAt(day, m))]).toEqual([day, true]);
  });

  test("everybody near comes running, and takes the first hand there is", () => {
    const c = set();
    c.ask(1, Sweep.Call);
    c.pass(CALL_SEC - 1);
    expect(c.lifted.size).toBeGreaterThanOrEqual(5);
    expect(c.q.hands.length).toBeGreaterThanOrEqual(3);
    for (const id of [POST_ID, ...c.q.crowd.keys()]) expect(c.q.held(id)).toBeLessThanOrEqual(2);
    for (const m of c.q.crowd.values()) expect(grid.isWalkable(Math.round(m.x), Math.round(m.y))).toBe(true);
    // Nobody stands in anybody
    const l = [...c.q.crowd.values()];
    for (const a of l) for (const b of l) if (a !== b && !(a.real && b.real)) expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(0.5);
  });

  test("keeps the chain, and collects two friends who only have each other", () => {
    const c = set([], [[1, P.x, P.y - 1], [2, P.x + 1, P.y - 1], [3, P.x - 3, P.y], [4, P.x - 4, P.y]]);
    c.ask(1, Sweep.Call);
    c.pass(1);
    c.ask(1, Sweep.Hold, POST_ID);
    c.ask(2, Sweep.Hold, 1);
    c.ask(3, Sweep.Hold, 4);
    c.pass(REST);
    expect(c.verdict().kept).toEqual([1, 2]);
    expect(c.verdict().lost.sort()).toEqual([3, 4]);
    for (const [x, y] of c.verdict().spots) expect(grid.isWalkable(x, y)).toBe(true);
  });

  test("lets go at the last instant, and everybody behind goes", () => {
    const c = set([], [[1, P.x, P.y - 1], [2, P.x + 1, P.y - 1], [3, P.x + 2, P.y - 1]]);
    c.ask(1, Sweep.Call);
    c.pass(1);
    c.ask(1, Sweep.Hold, POST_ID);
    c.ask(2, Sweep.Hold, 1);
    c.ask(3, Sweep.Hold, 2);
    c.pass(CALL_SEC - 2.6);
    expect(c.of(Sweep.Whistle)).toEqual([]);
    c.ask(1, Sweep.Let, -1);
    c.ask(1, Sweep.Hold, POST_ID);
    c.pass(2);
    expect(c.verdict().kept).toEqual([1]);
    expect(c.verdict().lost.sort()).toEqual([2, 3]);
    expect(c.answers.map((e) => [e.a, e.to])).toEqual([[Sweep.Blame, 2]]);
    // And it is no use taking it again afterwards
    c.ask(2, Sweep.Hold, 1);
    expect(c.of(Sweep.Hold).length).toBe(4);
  });

  test("somebody who looks like Koishi lights nobody, and is not on her list", () => {
    const looks = REAL_CONFIG.playableSkins.map((s) => s.id);
    const c = set([], [[1, P.x, P.y - 1], [2, P.x + 1, P.y - 1], [3, P.x + 2, P.y - 1]]);
    (c.people[1] as { skinIdx: number }).skinIdx = looks.indexOf("koishi");
    c.ask(1, Sweep.Call);
    c.pass(1);
    c.ask(1, Sweep.Hold, POST_ID);
    c.ask(2, Sweep.Hold, 1);
    c.ask(3, Sweep.Hold, 2);
    c.pass(REST);
    expect(c.verdict()).toMatchObject({ kept: [1], lost: [3] });
  });

  test("nobody who is passing, has just come, or has walked out of the ring is collected", () => {
    const c = set([], [[1, P.x, P.y - 1], [2, P.x + 1, P.y - 1], [3, P.x + RING + 2, P.y], [4, P.x + RING + 3, P.y]]);
    c.ask(1, Sweep.Call);
    c.pass(5);
    c.people[1]!.x = P.x + RING + 2;
    c.pass(CALL_SEC - 7.5);
    c.people[2]!.x = P.x + 2;
    c.pass(4);
    expect(c.verdict()).toMatchObject({ kept: [], lost: [1] });
    // Shaking hands counts as having heard
    const d = set([], [[1, P.x, P.y - 1], [2, P.x + RING + 2, P.y - 1]]);
    d.ask(1, Sweep.Call);
    d.pass(CALL_SEC - 1.5);
    d.people[1]!.x = P.x + 1;
    d.ask(2, Sweep.Hold, 1);
    d.pass(3);
    expect(d.verdict().lost.sort()).toEqual([1, 2]);
  });

  test("two hands each, within reach, and an arm comes off if it is pulled too far", () => {
    const c = set([], [[1, P.x, P.y - 1], [2, P.x + 1, P.y - 1], [3, P.x - 1, P.y - 1], [4, P.x, P.y - 2], [5, P.x + 5, P.y]]);
    c.ask(1, Sweep.Call);
    c.pass(0.5);
    c.ask(1, Sweep.Hold, 5);
    c.ask(1, Sweep.Hold, 1);
    c.ask(1, Sweep.Hold, 77);
    expect(c.q.hands.length).toBe(0);
    c.ask(1, Sweep.Hold, 2);
    c.ask(2, Sweep.Hold, 1);
    c.ask(1, Sweep.Hold, 3);
    c.ask(4, Sweep.Hold, 1);
    expect(c.q.hands).toEqual([[1, 2], [1, 3]]);
    c.people[1]!.x += 3.5;
    c.pass(0.2);
    expect(c.q.hands).toEqual([[1, 3]]);
    c.ask(1, Sweep.Let, -1);
    expect(c.q.hands).toEqual([]);
  });

  test("a resident goes where they are pulled", () => {
    const c = set([["cirno", P.x + 1, P.y - 2]], [[1, P.x + 2, P.y - 2]]);
    c.ask(1, Sweep.Call);
    c.pass(0.5);
    c.ask(1, Sweep.Hold, 100);
    let y = P.y - 2;
    c.pass(1.5, () => { c.people[0]!.y = y = Math.min(P.y + 2, y + 0.18); });
    const r = c.q.crowd.get(100)!;
    expect(Math.hypot(r.x - c.people[0]!.x, r.y - c.people[0]!.y)).toBeLessThan(ARM + 0.7);
    expect(c.q.held(100)).toBeGreaterThan(0);
  });

  test("everybody gets back: those who are kept, those who are flung, and those who go home in the middle", () => {
    const c = set();
    c.ask(1, Sweep.Call);
    c.pass(CALL_SEC + 60);
    expect(c.lifted.size).toBe(0);
    expect(c.errands.size).toBe(0);
    expect(c.q.busy).toBe(false);
    expect(c.q.greet()).toEqual([]);
    const flung = c.said.filter((e) => e.k === "fly");
    expect(flung.map((e) => e.id).sort()).toEqual(c.verdict().lost.filter((id) => id >= 100).sort());
    for (const at of [3, CALL_SEC - 0.5, CALL_SEC + 2, CALL_SEC + 9]) {
      const d = set();
      d.ask(1, Sweep.Call);
      d.pass(at);
      expect(d.q.greet().length).toBeGreaterThan(0);
      d.q.left(1);
      d.q.emptied();
      expect([at, d.lifted.size, d.errands.size, d.q.busy, d.q.greet().length]).toEqual([at, 0, 0, false, 0]);
    }
  });

  test("leaves them in peace for a while afterwards", () => {
    const c = set([]);
    c.ask(1, Sweep.Call);
    c.pass(CALL_SEC + 16);
    c.ask(1, Sweep.Call);
    expect(c.of(Sweep.Call).length).toBe(1);
    c.pass(22);
    c.ask(1, Sweep.Call);
    expect(c.of(Sweep.Call).length).toBe(2);
  });

  test("takes less time than the vent does to get its breath back", () => {
    const t = schedule(8, 10);
    expect(t.end + UP_MS / 1000).toBeLessThan(GEYSER_PERIOD);
    expect(t.swept).toBeLessThan(11);
  });
});

describe("the lawn", () => {
  test("has room for a crowd, away from the road, and a way to the vent", () => {
    let n = 0, all = 0;
    for (let x = P.x - RING; x <= P.x + RING; x++) for (let y = P.y - RING; y <= P.y + RING; y++) if (Math.hypot(x - P.x, y - P.y) <= RING) { all++; if (grid.isWalkable(x, y)) n++; }
    expect(n / all).toBeGreaterThan(0.8);
    for (let u = 0; u <= 1; u += 0.02) expect(grid.isWalkable(Math.round(barrowAt(u).x), BARROW.y)).toBe(true);
    for (let t = 0; t < LAP_PERIOD_SEC; t += 0.5) {
      const b = sampleBusAt(t, 0);
      expect(Math.hypot(b.x - P.x, b.y - P.y)).toBeGreaterThan(RING + 2);
    }
    expect(Math.hypot(VENT.x - barrowAt(1).x, VENT.y - barrowAt(1).y)).toBeLessThan(2);
  });

  test("on the real campus, with real residents, and all of them find their way home", () => {
    const o = open(850), a = o.join(), b = o.join();
    a.put(P.x, P.y - 1);
    b.put(P.x + RING + 6, P.y);
    o.pass(1);
    a.say({ k: "sweep", a: Sweep.Call });
    o.pass(CALL_SEC - 1);
    const mine = (k: Sweep) => a.heard.filter((e) => e.k === "sweep" && e.a === k);
    expect(mine(Sweep.Call).length).toBe(1);
    expect(mine(Sweep.Hold).length).toBeGreaterThan(1);
    o.pass(2);
    const l = mine(Sweep.Whistle)[0]!.list!;
    expect(l[0]! + (l.length - 1 - l[0]! * 2) / 4).toBeGreaterThanOrEqual(6);
    expect(l).toContain(a.s.id);
    expect(l).not.toContain(b.s.id);
    o.pass(40);
    const { npcSystem, games } = o.room as unknown as { npcSystem: { carried: Map<number, number> }; games: { sweep: Collection } };
    expect(games.sweep.busy).toBe(false);
    expect(npcSystem.carried.size).toBe(0);
  });

  test("she comes by herself, twice a day, if there is anybody", () => {
    const o = open(rounds(0)[0] - 1), a = o.join();
    a.put(P.x + RING + 0.5, P.y);
    o.pass(3);
    expect(a.heard.filter((e) => e.k === "sweep" && e.a === Sweep.Call).length).toBe(1);
    expect(a.heard.find((e) => e.k === "sweep")!.id).toBe(ORIN_ID);
  });

  test("the paper has words for it", () => {
    for (const d of ["swept", "dropped"]) expect(DEEDS as readonly string[]).toContain(d);
  });
});
