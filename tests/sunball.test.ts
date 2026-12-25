import { describe, expect, test } from "bun:test";
import CONFIG from "../public/content/config.json";
import { BELL } from "../src/shared/bell";
import { BUS_STOPS, LAP_PERIOD_SEC, sampleBusAt } from "../src/shared/bus_schedule";
import { CAMPUS_DAY_SEC, campusMinute } from "../src/shared/campus_clock";
import { INTERIOR_DOORS } from "../src/shared/interior_doors";
import { Eve, SUN_BY } from "../src/shared/newyear";
import { Season } from "../src/shared/season";
import { bounce, DAY_R, Lie, LAUNCH_SEC, pace, Sun, SUN_FROM, SUN_R, SUN_START, SunBall } from "../src/shared/sunball";
import { VENT } from "../src/shared/sweep";
import { campus, clockAt, grid, open } from "./campus";

const ground = new Lie({ open: (x, y) => grid.isWalkable(x, y), wet: (x, y) => grid.isWater(x, y) });
const lie = () => ground;
const CAST: Array<[string, number, number]> = [["cirno", 30, 10], ["chen", 31, 10], ["youmu", 32, 10], ["sanae", 33, 10], ["reisen", 34, 10], ["marisa", 35, 10], ["alice", 36, 10], ["aya", 30, 12]];

function night(players: Array<[number, number, number]>, { minute = 30, residents = CAST } = {}) {
  const c = campus(residents, players), eve = new Eve();
  let on = true, quiet = true, now = 10_000, clock = clockAt(1, minute);
  eve.struck = clock - 5;
  const sun = new SunBall(c.field, () => on, eve, () => quiet);
  const pass = (sec: number, each?: () => void) => {
    for (let t = 0; t < sec && eve.risen === null; t += 0.066) {
      now += 66;
      clock += 0.066;
      each?.();
      c.arrive();
      sun.tick(0.066, clock, now);
    }
  };
  /** Behind it, and shoving it the way it has to go. */
  const shove = () => {
    if (sun.phase !== "rolls") return;
    const w = lie().way(sun.x, sun.y);
    for (const p of c.people) {
      p.x = sun.x - w.x * (SUN_R + 0.4);
      p.y = sun.y - w.y * (SUN_R + 0.4);
      sun.ask(p, { k: "sun", x: p.x, y: p.y, a: Sun.Lean, tx: w.x, ty: w.y }, now);
    }
  };
  return { ...c, eve, sun, pass, shove, clock: () => clock, now: () => now, set: (o: { on?: boolean; quiet?: boolean }) => { on = o.on ?? on; quiet = o.quiet ?? quiet; } };
}

describe("where the sun lies", () => {
  test("on open ground, clear of everything, some thirty tiles from the vent", () => {
    const l = lie(), far = l.path(SUN_START.x, SUN_START.y, 1).length;
    expect(far).toBeGreaterThan(25);
    expect(far).toBeLessThan(38);
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) expect(grid.isWalkable(SUN_START.x + x, SUN_START.y + y)).toBe(true);
    for (const p of [...BUS_STOPS, ...INTERIOR_DOORS.map((d) => d.returnDoor), ...CONFIG.fixedNpcs, ...CONFIG.transitStops, BELL]) expect(Math.hypot(p.x - SUN_START.x, p.y - SUN_START.y)).toBeGreaterThan(SUN_R + 0.8);
  });

  test("nothing on the way crosses the road, and no house is in it", () => {
    const l = lie(), way = l.path(SUN_START.x, SUN_START.y, 1);
    expect(way.at(-1)).toEqual(VENT);
    for (const p of way.slice(1, -1)) {
      expect(l.fits(p.x, p.y)).toBe(true);
      for (let t = 0; t < LAP_PERIOD_SEC; t += 0.5) {
        const b = sampleBusAt(t, 0);
        expect(Math.hypot(b.x - p.x, b.y - p.y)).toBeGreaterThan(SUN_R);
      }
    }
  });
});

describe("pushing it", () => {
  const took = (n: number) => {
    const c = night(Array.from({ length: n }, (_, i) => [i + 1, SUN_START.x, SUN_START.y + 2] as [number, number, number]));
    const from = c.clock();
    c.pass(200, c.shove);
    expect(c.eve.risen).not.toBeNull();
    expect(c.of(Sun.Alone)).toEqual([]);
    expect(c.lifted.size).toBe(0);
    expect(c.errands.size).toBe(0);
    return c.eve.risen! - from - LAUNCH_SEC;
  };

  test("one pair of hands and three residents need a minute, a group less than one", () => {
    const one = took(1), five = took(5);
    expect(one).toBeGreaterThan(35);
    expect(one).toBeLessThan(65);
    expect(five).toBeGreaterThan(18);
    expect(five).toBeLessThan(45);
    expect(pace(100)).toBeLessThan(2);
  }, 30_000);

  test("pulling does nothing, and neither does leaning on it from the far end of the campus", () => {
    const c = night([[1, SUN_START.x, SUN_START.y + 2.2]], { residents: [] });
    c.pass(1);
    const p = c.people[0]!;
    c.sun.ask(p, { k: "sun", x: 0, y: 0, a: Sun.Lean, tx: 0, ty: 1 }, c.now());
    expect(c.sun.leans.size).toBe(0);
    c.sun.ask({ ...p, x: 20 }, { k: "sun", x: 0, y: 0, a: Sun.Lean, tx: -1, ty: 0 }, c.now());
    expect(c.sun.leans.size).toBe(0);
    for (const bad of [Number.NaN, Infinity, undefined]) c.sun.ask(p, { k: "sun", x: 0, y: 0, a: Sun.Lean, tx: bad, ty: -1 }, c.now());
    expect(c.sun.leans.size).toBe(0);
    c.sun.ask(p, { k: "sun", x: 0, y: 0, a: Sun.Lean, tx: 0, ty: -1 }, c.now());
    expect(c.sun.leans.size).toBe(1);
  });

  test("whoever is in front of it is flat, once, and is left alone after that", () => {
    const c = night([[1, SUN_START.x, SUN_START.y], [2, SUN_START.x - 4, SUN_START.y]]);
    c.pass(20, () => {
      const p = c.people[0]!, s = c.sun;
      p.x = s.x + SUN_R + 0.4;
      p.y = s.y;
      s.ask(p, { k: "sun", x: 0, y: 0, a: Sun.Lean, tx: -1, ty: 0 }, c.now());
    });
    expect(c.of(Sun.Flat).filter((e) => e.id === 2)).toHaveLength(1);
    expect(c.of(Sun.Flat).filter((e) => e.id === 1)).toHaveLength(0);
  });

  test("into the lake it goes out, and it is back on the bank before anybody has got used to it", () => {
    const c = night([[1, SUN_START.x, SUN_START.y]]);
    c.pass(1);
    c.sun.x = -14;
    c.sun.y = -3;
    c.pass(0.1);
    expect(c.sun.phase).toBe("sinks");
    const [to] = c.of(Sun.Sink);
    expect(lie().fits(to!.tx!, to!.ty!)).toBe(true);
    c.pass(3);
    expect(c.sun.phase).toBe("rolls");
    expect([c.sun.x, c.sun.y]).toEqual([to!.tx!, to!.ty!]);
  });
});

describe("if nobody does", () => {
  test("she sees to it herself, and it is light when it has to be", () => {
    for (const minute of [30, 306, SUN_BY - 30]) {
      const c = night([[1, 20, 20]], { minute });
      c.pass(CAMPUS_DAY_SEC / 2);
      expect(c.of(Sun.Alone)).toHaveLength(1);
      expect(campusMinute(c.eve.risen!)).toBeLessThanOrEqual(SUN_BY);
      const list = c.of(Sun.Alone)[0]!.list!, path = Array.from({ length: list.length / 2 }, (_, i) => ({ x: list[i * 2]! / 10, y: list[i * 2 + 1]! / 10 }));
      expect(bounce(path, 1).x).toBeCloseTo(VENT.x, 1);
      expect(bounce(path, 0).z).toBeCloseTo(0, 5);
      expect(c.lifted.size).toBe(0);
    }
  });

  test("it waits for midnight and for its turn, but not until noon", () => {
    const early = night([[1, 0, 0]], { minute: 23 * 60 });
    early.pass(5);
    expect(early.sun.busy).toBe(false);
    early.pass(((60 + SUN_FROM) / 60) * 40);
    expect(early.sun.busy).toBe(true);
    const c = night([[1, 0, 0]], { minute: 200 });
    c.set({ quiet: false });
    c.pass(20);
    expect(c.sun.busy).toBe(false);
    c.pass(400);
    expect(campusMinute(c.eve.risen!)).toBeLessThanOrEqual(SUN_BY);
  });
});

describe("nobody is left behind", () => {
  test("residents who help or sleep go home, however it ends", () => {
    for (const end of ["season", "emptied"] as const) {
      const c = night([[1, SUN_START.x, SUN_START.y]]);
      c.pass(8, c.shove);
      expect(c.lifted.size).toBeGreaterThan(3);
      expect(c.sun.naps.size).toBeGreaterThan(0);
      if (end === "season") {
        c.set({ on: false });
        c.pass(0.1);
      } else c.sun.emptied();
      expect(c.lifted.size).toBe(0);
      expect(c.sun.busy).toBe(false);
      if (end === "season") expect(c.sun.greet()).toEqual([]);
    }
  });

  test("out of season there is nothing at all, in season the real campus gets its sun", () => {
    const plain = open(23 * 60 + 50), a = plain.join();
    plain.room.games.eve.struck = 1;
    plain.pass(20);
    expect(a.heard.some((e) => e.k === "sun")).toBe(false);
    const c = open(24 * 60 - 10);
    c.room.season = () => Season.NewYear;
    const me = c.join();
    me.put(SUN_START.x + 5, SUN_START.y);
    c.pass(12);
    c.room.games.eve.struck = clockAt(0, 24 * 60);
    // Whose year it is comes first
    c.pass(2);
    expect(c.room.games.tug.busy).toBe(true);
    expect(c.room.games.sun.phase).toBe(null);
    for (let i = 0; i < 24 && c.room.games.tug.busy; i++) c.pass(5);
    expect(c.room.games.tug.busy).toBe(false);
    c.pass(5);
    expect(c.room.games.sun.phase).toBe("rolls");
    expect(me.heard.some((e) => e.k === "sun" && e.a === Sun.Here)).toBe(true);
    expect(c.join().heard.some((e) => e.k === "sun" && e.a === Sun.Here)).toBe(true);
    expect(c.room.games.sun.helpers.length).toBeGreaterThan(0);
    for (let i = 0; i < 40 && c.room.games.eve.risen === null; i++) c.pass(5);
    expect(c.room.games.eve.risen).not.toBeNull();
    // Nobody leaves the kotatsu
    expect([...c.room.npcSystem.carried.keys()].filter((id) => !c.room.games.kotatsu.slots.has(id))).toEqual([]);
    expect(DAY_R).toBeGreaterThan(SUN_R * 2);
  }, 30_000);
});
