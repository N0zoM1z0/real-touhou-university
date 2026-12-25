import { describe, expect, test } from "bun:test";
import REAL_WORLD from "../public/content/world/walkable.json";
import { DEEDS } from "../src/client/mischief_text";
import { BUS_STOPS } from "../src/shared/bus_schedule";
import { Crowd } from "../src/shared/carrier";
import type { CampusField } from "../src/shared/field";
import { INTERIOR_DOORS } from "../src/shared/interior_doors";
import { bearingOf, BOWL, council, DEEP, FRUIT, GOES, HAUL_SEC, HERS, Kotatsu, KOTATSU, LAND_AT, onRoad, pace, pack, PLACES, REACH, ROOM, SIT_MS, slotAt, SLOTS, TUGS, Under, unpack, WIDE } from "../src/shared/kotatsu";
import { Season } from "../src/shared/season";
import { RING, SWEEP_POST } from "../src/shared/sweep";
import { campus, grid, open } from "./campus";

const WEST = 7, EAST = 3, NORTH = 1, SOUTH = 5;
const LOCALS: Array<[string, number, number]> = [["chen", 30, 0], ["reimu", 31, 0], ["suika", 32, 0]];

function set({ people = 1, residents = LOCALS, season = { on: true }, posted = true } = {}) {
  const c = campus(residents, Array.from({ length: people }, (_, i): [number, number, number] => [i + 1, KOTATSU.x - 1 + i * 0.4, KOTATSU.y + 1.5]));
  const field: CampusField = { ...c.field, fetch: c.field.find, free: () => (posted ? [] : c.field.free()) };
  const k = new Kotatsu(field, () => season.on);
  let now = 1_000_000;
  const aboard = new Set<number>();
  /** Browsers go where the table goes. */
  const pass = (sec: number, each?: () => void) => {
    for (let t = 0; t < sec; t += 0.05) {
      k.tick(0.05, (now += 50));
      for (const p of c.people) if (k.riders.some((r) => r.id === p.id)) {
        aboard.add(p.id);
        Object.assign(p, { x: k.x, y: k.y });
      }
      each?.();
    }
  };
  const who = (id: number) => c.people.find((p) => p.id === id)!;
  const ask = (id: number, a: Crowd, to = 0, tx?: number) => k.ask(who(id), { k: "kotatsu", x: 0, y: 0, a, to, tx }, now);
  const did = (what: Under) => c.said.filter((e) => e.k === "kotatsu" && e.a === Crowd.Act && e.to === what);
  const inside = (id: number) => k.riders.some((r) => r.id === id);
  pass(0.1);
  return { ...c, k, pass, ask, did, inside, who, season, now: () => now };
}
type Set = ReturnType<typeof set>;
/** Everybody in, and sitting where they are put. */
const seat = (c: Set, ...at: number[]) => at.forEach((slot, i) => {
  c.ask(i + 1, Crowd.In);
  expect(c.inside(i + 1)).toBe(true);
  c.k.slots.set(i + 1, slot);
});

describe("the kotatsu", () => {
  test("everything about it goes into one number, and comes out again", () => {
    for (const turn of [0, 63]) for (const peel of [0, FRUIT * GOES]) for (const feet of [true, false]) for (const bowl of [BOWL, { x: 46, y: 24 }, { x: -38, y: -26 }]) {
      expect(unpack(pack({ turn, peel, feet, bowl }))).toEqual({ turn, peel, feet, bowl });
    }
  });

  test("one can hardly move it, two can, and two who disagree go round", () => {
    const seats = [{ slot: 0, want: WEST }, { slot: 3, want: WEST }];
    const both = council(seats, 0);
    expect(Math.abs(both.y)).toBeLessThan(1e-9);
    expect([both.ayes, Math.round(both.x)]).toEqual([2, -1]);
    expect(pace(0)).toBe(0);
    expect(pace(1)).toBeLessThan(pace(2) / 3);
    expect(pace(3)).toBeGreaterThan(pace(2));
    // Opposite sides, opposite ways
    const [a, b] = [0, 3].map((slot) => slotAt(slot, 0));
    expect(Math.sign(a!.y)).toBe(-Math.sign(b!.y));
    const round = council([{ slot: 0, want: EAST }, { slot: 3, want: WEST }], 0);
    expect(round.ayes).toBe(0);
    expect(Math.abs(round.turn)).toBeGreaterThan(1.5);
    for (let i = 0; i < SLOTS; i++) expect(Math.hypot(slotAt(i, 1).x / WIDE, slotAt(i, 1).y / DEEP)).toBeCloseTo(1, 6);
    expect(bearingOf(0, 0)).toBeCloseTo(-Math.PI / 2, 6);
  });

  test("somebody is in it already, wherever they were, and they are put back when nobody is looking", () => {
    const c = set({ people: 1 });
    expect(c.k.riders.map((r) => r.resident)).toEqual([true, true]);
    expect(c.lifted.size).toBe(2);
    Object.assign(c.who(1), { x: 40, y: 20 });
    c.pass(0.2);
    expect([c.k.riders.length, c.lifted.size]).toEqual([0, 0]);
  });

  test("if hardly anybody is about it leaves them to the bell, all but one", () => {
    const c = set({ posted: false });
    expect(c.k.riders.map((r) => c.npcs.find((n) => n.id === r.id)?.charId)).toEqual(["chen"]);
  });

  test("two lean the same way and it goes there, with those who live here; two who do not, turn it", () => {
    const c = set({ people: 2, residents: [] });
    seat(c, 0, 3);
    c.ask(1, Crowd.Want, EAST);
    c.ask(2, Crowd.Want, WEST);
    c.pass(2);
    expect(Math.hypot(c.k.x - KOTATSU.x, c.k.y - KOTATSU.y)).toBeLessThan(0.3);
    expect(Math.abs(c.k.angle)).toBeGreaterThan(0.5);
    c.ask(1, Crowd.Want, WEST);
    c.pass(3);
    expect(c.k.x).toBeLessThan(KOTATSU.x - 2);
    // And alone, if one goes on about it
    const d = set({ people: 1 });
    seat(d, 0);
    d.ask(1, Crowd.Want, WEST);
    d.pass(5);
    expect(d.k.x).toBeLessThan(KOTATSU.x - 2);
  });

  test("it does not go into water, or houses, or the fog, and it does not stay on a road", () => {
    for (const way of [1, 2, 3, 4, 5, 6, 7, 8]) for (const from of PLACES) {
      const c = set({ people: 2, residents: [] });
      seat(c, 0, 3);
      c.k.x = from.x;
      c.k.y = from.y;
      let still = 0, longest = 0;
      for (const id of [1, 2]) c.ask(id, Crowd.Want, way);
      c.pass(25, () => {
        if (!c.k.fits(c.k.x, c.k.y)) throw new Error(`stuck in something at ${c.k.x}, ${c.k.y}`);
        still = onRoad(c.k.x, c.k.y) ? still + 0.05 : 0;
        longest = Math.max(longest, still);
      });
      expect(longest).toBeLessThan(9);
    }
  }, 30_000);

  test("the mandarins: getting there is a victory, somebody peels, and gets none", () => {
    const c = set({ people: 2, residents: [] });
    seat(c, 0, 3);
    expect(Math.hypot(BOWL.x - KOTATSU.x, BOWL.y - KOTATSU.y)).toBeGreaterThan(4);
    for (const id of [1, 2]) c.ask(id, Crowd.Want, WEST);
    c.pass(6);
    expect(c.did(Under.Bowl).length).toBe(1);
    for (const id of [1, 2]) c.ask(id, Crowd.Want, 0);
    for (let i = 0; i < FRUIT * GOES; i++) c.ask(1, Crowd.Act);
    const fed = c.did(Under.Peel).map((e) => e.tx).filter((id) => id !== -1);
    expect(fed).toEqual(Array(FRUIT).fill(2));
    // And there are more, over there
    expect(c.k.bowl).not.toEqual(BOWL);
    expect(c.k.peel).toBe(0);
    expect(DEEDS as readonly string[]).toContain("peeled");
  });

  test("a kick goes further every time, until it gets to somebody who is not there", () => {
    const c = set({ people: 2, residents: [] });
    seat(c, 2, 3);
    c.ask(1, Crowd.Act);
    expect(c.did(Under.Kick).at(-1)).toMatchObject({ tx: 3, ty: 0 });
    c.pass(0.5);
    c.ask(1, Crowd.Act);
    expect(c.did(Under.Spring).length).toBe(0);
    c.pass(0.5);
    c.ask(1, Crowd.Act);
    expect(c.did(Under.Kick).at(-1)).toMatchObject({ tx: HERS, ty: 1 });
    expect(c.did(Under.Spring).length).toBe(1);
  });

  test("woken, she asks, and drops the table somewhere else with everybody still in it", () => {
    const c = set({ people: 2 });
    seat(c, 5, 3);
    const locals = c.k.riders.filter((r) => r.resident).map((r) => r.id);
    c.ask(1, Crowd.Act);
    expect(c.did(Under.Spring).length).toBe(1);
    c.pass(LAND_AT + 0.2);
    expect([c.did(Under.Gap).length, c.did(Under.Land).length]).toEqual([1, 2]);
    expect(PLACES.some((p) => p.x === c.k.x && p.y === c.k.y)).toBe(true);
    expect(c.k.x === KOTATSU.x && c.k.y === KOTATSU.y).toBe(false);
    c.pass(4);
    for (const id of [1, 2, ...locals]) expect(c.inside(id)).toBe(true);
    expect(Math.hypot(c.k.bowl.x - c.k.x, c.k.bowl.y - c.k.y)).toBeGreaterThan(3);
    // She is left alone for a while
    c.ask(1, Crowd.Act);
    expect(c.did(Under.Spring).length).toBe(1);
    expect(DEEDS as readonly string[]).toContain("tablegap");
  });

  test("or after a while by herself, and the feet can be tickled from outside", () => {
    const c = set({ people: 1, residents: [] });
    seat(c, 0);
    c.pass(110);
    expect(c.did(Under.Spring).length).toBeGreaterThan(0);
    const d = set({ people: 1, residents: [] });
    d.pass(1);
    d.ask(1, Crowd.Act, Under.Kick);
    expect(d.did(Under.Spring).length).toBe(1);
  });

  test("nobody is kept: tapping the same way, Shift and X, leaving, and an end to all things", () => {
    const c = set({ people: 1, residents: [] });
    const tap = (way: number) => { c.ask(1, Crowd.Want, way); c.pass(0.1); c.ask(1, Crowd.Want, 0); c.pass(0.2); };
    seat(c, 0);
    // Steering is not struggling
    for (const way of [WEST, EAST, NORTH, SOUTH, WEST, EAST, NORTH]) tap(way);
    expect(c.did(Under.Tug).length).toBe(0);
    for (let i = 0; i < TUGS; i++) tap(SOUTH);
    expect([c.inside(1), c.did(Under.Tug).length]).toEqual([true, TUGS - 1]);
    tap(SOUTH);
    expect(c.inside(1)).toBe(false);
    const out = c.said.filter((e) => e.a === Crowd.Out && e.id === 1).at(-1)!;
    expect(grid.isWalkable(out.tx!, out.ty!)).toBe(true);

    for (const how of [(d: Set) => d.ask(1, Crowd.Out), (d: Set) => d.k.left(1), (d: Set) => d.k.emptied(), (d: Set) => { d.season.on = false; d.pass(0.1); }]) {
      const d = set({ people: 1 });
      seat(d, 0);
      how(d);
      expect(d.inside(1)).toBe(false);
      d.k.emptied();
      expect(d.lifted.size).toBe(0);
    }
    const e = set({ people: 1, residents: [] });
    seat(e, 0);
    e.pass(SIT_MS / 1000 + 1);
    expect(e.inside(1)).toBe(false);
  }, 20_000);

  test("Shift and X gets one out in the middle of a gap, too", () => {
    for (const at of [1, 5, LAND_AT + 0.3]) {
      const c = set({ people: 1 });
      seat(c, 5);
      c.ask(1, Crowd.Act);
      c.pass(at);
      c.ask(1, Crowd.Out);
      expect(c.inside(1)).toBe(false);
      c.k.emptied();
      expect(c.lifted.size).toBe(0);
    }
  });

  test("by the arms: out with one, and in with the other, in the same place", () => {
    const c = set({ people: 2, residents: [] });
    seat(c, 4);
    c.ask(2, Crowd.Act, Under.Haul, 1);
    c.pass(HAUL_SEC - 0.2);
    expect([c.inside(1), c.inside(2)]).toEqual([true, false]);
    c.pass(0.4);
    expect([c.inside(1), c.inside(2), c.k.slots.get(2)]).toEqual([false, true, 4]);
    // From over there one cannot
    const d = set({ people: 2, residents: [] });
    seat(d, 4);
    Object.assign(d.who(2), { x: KOTATSU.x + REACH + 2, y: KOTATSU.y });
    d.ask(2, Crowd.Act, Under.Haul, 1);
    d.pass(2);
    expect(d.inside(1)).toBe(true);
  });

  test("there is room for six, and those who live here make room", () => {
    const c = set({ people: ROOM + 1 });
    for (let i = 1; i <= ROOM + 1; i++) {
      c.ask(i, Crowd.In);
      c.pass(0.1);
    }
    expect(c.k.riders.length).toBe(ROOM);
    expect(c.k.riders.some((r) => r.resident)).toBe(false);
    expect(new Set(c.k.slots.values()).size).toBe(ROOM);
    expect(c.inside(ROOM + 1)).toBe(false);
  });

  test("when everybody has gone it walks home, and does not stop in anything", () => {
    const c = set({ people: 2, residents: [] });
    seat(c, 0, 3);
    for (const id of [1, 2]) c.ask(id, Crowd.Want, WEST);
    c.pass(8);
    expect(c.k.x).toBeLessThan(KOTATSU.x - 5);
    for (const id of [1, 2]) c.ask(id, Crowd.Out);
    c.pass(25, () => {
      if (!c.k.fits(c.k.x, c.k.y)) throw new Error("into something");
    });
    expect(Math.hypot(c.k.x - KOTATSU.x, c.k.y - KOTATSU.y)).toBeLessThan(0.2);
  });

  test("on the real campus: only over the New Year, and everybody gets their place back", () => {
    for (const [season, on] of [[Season.None, false], [Season.Christmas, false], [Season.YearEnd, true], [Season.NewYear, true]] as const) {
      const { room, join, pass } = open(12 * 60);
      (room as unknown as { season: () => Season }).season = () => season;
      const p = join(), k = room.games.kotatsu, { f } = k as unknown as { f: CampusField };
      p.put(KOTATSU.x, KOTATSU.y + 2);
      pass(1.5);
      p.say({ k: "kotatsu", x: KOTATSU.x, y: KOTATSU.y + 2, a: Crowd.In });
      pass(0.5);
      expect([season, k.riders.some((r) => r.id === p.s.id)]).toEqual([season, on]);
      expect(p.heard.some((e) => e.k === "kotatsu")).toBe(on);
      if (!on) continue;
      const locals = k.riders.filter((r) => r.resident).map((r) => r.id);
      expect(locals.length).toBeGreaterThan(0);
      // Nobody can pick up somebody who has been picked up
      const idle = () => locals.filter((id) => f.lift(id, true));
      const was = locals.map((id) => (k as unknown as { posts: Map<number, object> }).posts.get(id));
      expect(idle()).toEqual([]);
      p.say({ k: "kotatsu", x: 0, y: 0, a: Crowd.Out });
      p.put(40, 20);
      pass(1);
      expect(k.riders.length).toBe(0);
      expect(idle()).toEqual(locals);
      // Those who have a post are standing at it
      for (const [i, id] of locals.entries()) if (was[i]) expect(f.at(id)).toMatchObject(was[i]);
    }
  }, 30_000);

  test("Orin does not come round while somebody has their legs in it, or has only just got them back", () => {
    const c = set({ people: 1, residents: [] });
    expect(c.k.about(SWEEP_POST, RING + 3)).toBe(false);
    seat(c, 0);
    expect(c.k.about(SWEEP_POST, RING + 3)).toBe(true);
    c.ask(1, Crowd.Out);
    c.pass(3);
    expect(c.k.about(SWEEP_POST, RING + 3)).toBe(true);
    c.pass(16);
    expect(c.k.about(SWEEP_POST, RING + 3)).toBe(false);
  });

  test("it stands, lands and has its mandarins on open ground, and everybody can walk there", () => {
    const k = open(12 * 60).room.games.kotatsu, posts = (k as unknown as { f: CampusField }).f.posts();
    k.tick(0.05, 1);
    for (const p of PLACES) for (const s of [p, ...p.bowls]) {
      const at = `${s.x}, ${s.y}`;
      expect([at, grid.isWalkable(s.x, s.y), onRoad(s.x, s.y)]).toEqual([at, true, false]);
      for (const { returnDoor: d } of INTERIOR_DOORS) expect(Math.hypot(d.x - s.x, d.y - s.y)).toBeGreaterThan(2);
      for (const b of BUS_STOPS) expect(Math.hypot(b.x - s.x, b.y - s.y)).toBeGreaterThan(2);
      for (const q of posts) expect(Math.hypot(q.x - s.x, q.y - s.y)).toBeGreaterThan(1.5);
      expect(Math.hypot(REAL_WORLD.spawn.x - s.x, REAL_WORLD.spawn.y - s.y)).toBeGreaterThan(2);
    }
    for (const p of PLACES) expect(k.fits(p.x, p.y)).toBe(true);
    // And one can shuffle from each of them to all of its mandarins
    for (const p of PLACES) {
      const seen = new Map([[`${p.x},${p.y}`, p as { x: number; y: number }]]);
      for (const q of seen.values()) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
        const n = { x: q.x + dx, y: q.y + dy };
        if (Math.hypot(n.x - p.x, n.y - p.y) < 20 && k.fits(n.x, n.y)) seen.set(`${n.x},${n.y}`, seen.get(`${n.x},${n.y}`) ?? n);
      }
      for (const b of p.bowls) expect([b, [...seen.values()].some((q) => Math.hypot(q.x - b.x, q.y - b.y) <= 2)]).toEqual([b, true]);
    }
  });
});
