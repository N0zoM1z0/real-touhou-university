import { describe, expect, test } from "bun:test";
import CONFIG from "../public/content/config.json";
import WORLD from "../public/content/world/entities.json";
import { BELL } from "../src/shared/bell";
import { CAMPUS_DAY_SEC, campusMinute } from "../src/shared/campus_clock";
import { isCarrier, SHIP_ID, SLED_ID } from "../src/shared/carrier";
import { Eve, SHIP_AFTER_SEC, SHIP_BY, SUN_BY } from "../src/shared/newyear";
import { Season } from "../src/shared/season";
import { onRoad } from "../src/shared/sled_way";
import { ANCHOR, CHAIN_REACH, CLIMB_AT, CREW, EXTRA_MOST, FALL_SEC, FILL_SEC, HEAVE_SEC, LEAK_AT, pack, SAIL_AT, Ship, shipAt, SINK_SEC, skyIn, TreasureShip, unpack, Why } from "../src/shared/takarabune";
import { campus, clockAt, grid, open } from "./campus";

const CAST: Array<[string, number, number]> = ["cirno", "chen", "youmu", "sanae", "reisen", "marisa", "alice", "aya", "wriggle"].map((c, i) => [c, -6 + i * 2, 12]);
const NATURAL = LEAK_AT + FILL_SEC;

function morning(players: Array<[number, number, number]>, { risen = 330, residents = CAST } = {}) {
  const c = campus(residents, players), eve = new Eve();
  let on = true, quiet = true, now = 50_000, clock = clockAt(1, risen);
  eve.risen = clock;
  const ship = new TreasureShip(c.field, () => on, eve, () => quiet);
  const last = () => c.of(Ship.State).at(-1);
  const t = () => clock - (last()?.at ?? clock);
  const crew = () => unpack(last()?.list ?? []).crew;
  /** Whoever is aboard is carried by their own browser. */
  const step = () => {
    now += 66;
    clock += 0.066;
    c.arrive();
    for (const p of c.people) if (ship.hold.carries(p)) Object.assign(p, shipAt(t(), unpack(last()?.list ?? []).sink));
    ship.tick(clock, now);
  };
  const until = (sec: number) => { while (t() < sec) step(); };
  const sighted = () => { for (let i = 0; i < 900 && !last(); i++) step(); };
  const ask = (id: number, a: Ship, to?: number) => { now += 130; ship.ask(c.people.find((p) => p.id === id)!, { k: "ship", x: 0, y: 0, a, to }, now); };
  const pass = (sec: number) => { for (let s = 0; s < sec; s += 0.066) step(); };
  return { ...c, eve, ship, last, t, crew, until, sighted, ask, pass, clock: () => clock, set: (o: { on?: boolean; quiet?: boolean }) => { on = o.on ?? on; quiet = o.quiet ?? quiet; } };
}

describe("the anchor and the course", () => {
  test("the chain hangs over the monument that has always been there, and one can stand round it", () => {
    expect((WORLD as Array<{ id: string; x: number; y: number }>).some((e) => e.id === "bldg_palanquin_anchor" && e.x === ANCHOR.x && e.y === ANCHOR.y)).toBe(true);
    let room = 0;
    for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) if (Math.hypot(x, y) < CHAIN_REACH && grid.isWalkable(ANCHOR.x + x, ANCHOR.y + y)) room++;
    expect(room).toBeGreaterThan(CREW);
    // Clear of whoever wants to ring the bell
    expect(Math.hypot(BELL.x - ANCHOR.x, BELL.y - ANCHOR.y)).toBeGreaterThan(CHAIN_REACH + 2);
    for (const n of CONFIG.fixedNpcs) expect(Math.hypot(n.x - ANCHOR.x, n.y - ANCHOR.y)).toBeGreaterThan(1);
  });

  test("she sails once round, at a pace the server believes, and never off the map", () => {
    let far = 0;
    for (let t = SAIL_AT; t < NATURAL + EXTRA_MOST; t += 0.1) {
      const a = shipAt(t), b = shipAt(t + 0.1);
      expect(Math.hypot(b.x - a.x, b.y - a.y)).toBeLessThan(0.5);
      expect(a.x).toBeGreaterThan(-36);
      expect(a.x).toBeLessThan(43);
      expect(a.y).toBeGreaterThan(-22);
      expect(a.y).toBeLessThan(23);
      far += Math.hypot(b.x - a.x, b.y - a.y);
    }
    expect(far).toBeGreaterThan(130);
    // On the spot, once she has struck the surface of nothing
    expect(shipAt(90, 54)).toEqual(shipAt(54, 54));
  });

  test("holding on to her is holding on to a carrier, and what is packed comes out again", () => {
    expect(isCarrier(SHIP_ID)).toBe(true);
    expect(SHIP_ID).toBeLessThan(SLED_ID);
    const crew = [{ id: 7, skin: 3, seat: 2, since: 5.5, real: true }];
    expect(unpack(pack(61.3, crew))).toEqual({ sink: 61.3, crew });
  });
});

describe("a voyage", () => {
  test("she comes some time after the sun, and residents take the seats that are left", () => {
    const c = morning([[1, 3, 20], [2, 2, 20]]);
    c.pass(SHIP_AFTER_SEC - 1);
    expect(c.last()).toBeUndefined();
    c.sighted();
    c.ask(1, Ship.Climb);
    expect(c.crew().length).toBe(0);
    c.until(CLIMB_AT + 0.2);
    c.ask(1, Ship.Climb);
    c.ask(2, Ship.Climb);
    c.until(SAIL_AT + 1);
    expect(c.crew().length).toBe(CREW);
    expect(new Set(c.crew().map((h) => h.seat)).size).toBe(CREW);
    expect(c.crew().filter((h) => h.real).map((h) => h.id)).toEqual([1, 2]);
    // Whoever did not get a seat is let go of
    expect(c.errands.size).toBe(0);
    expect(c.lifted.size).toBe(CREW - 2);
  });

  test("a resident makes room for somebody who is really here, and not the other way round", () => {
    const c = morning([[1, 3, 20], [2, 2, 20]]);
    c.sighted();
    c.until(SAIL_AT - 1);
    expect(c.crew().length).toBe(CREW);
    c.ask(1, Ship.Climb);
    c.pass(0.5);
    expect(c.crew().length).toBe(CREW);
    expect(c.crew().some((h) => h.id === 1)).toBe(true);
    c.until(SAIL_AT + 0.1);
    c.ask(2, Ship.Climb);
    expect(c.crew().some((h) => h.id === 2)).toBe(false);
  });

  test("she goes down by herself, and everybody comes down on a free tile of their own", () => {
    const c = morning([[1, 3, 20]]);
    c.sighted();
    c.until(CLIMB_AT + 0.2);
    c.ask(1, Ship.Climb);
    c.until(NATURAL + SINK_SEC + 0.2);
    const down = c.of(Ship.Down).at(-1)!, tiles: string[] = [];
    expect(down.to).toBe(Why.Sunk);
    expect(down.list!.length).toBe(CREW * 3);
    for (let i = 0; i < down.list!.length; i += 3) {
      const [x, y] = [down.list![i + 1]!, down.list![i + 2]!];
      expect(grid.isWalkable(x, y)).toBe(true);
      expect(onRoad(x, y)).toBe(false);
      tiles.push(`${x},${y}`);
    }
    expect(new Set(tiles).size).toBe(CREW);
    // In the air they are still ours
    expect(c.lifted.size).toBe(CREW - 1);
    c.pass(FALL_SEC + 0.2);
    expect(c.lifted.size).toBe(0);
    expect(c.ship.busy).toBe(false);
    expect(c.ship.greet()).toEqual([]);
    const said = c.said.length;
    c.pass(30);
    expect(c.said.length).toBe(said);
  });

  test("nothing at all is sent while she sails", () => {
    const c = morning([[1, 3, 20]]);
    c.sighted();
    c.until(SAIL_AT + 1);
    const said = c.said.length;
    c.until(LEAK_AT + 5);
    expect(c.said.length).toBe(said);
  });
});

describe("keeping her up", () => {
  const leaking = () => {
    const c = morning([[1, 3, 20], [2, 2, 20]]);
    c.sighted();
    c.until(CLIMB_AT + 0.2);
    c.ask(1, Ship.Climb);
    c.ask(2, Ship.Climb);
    c.until(LEAK_AT + 6);
    return c;
  };
  const sink = (c: ReturnType<typeof morning>) => { c.pass(0.4); return unpack(c.last()!.list!).sink; };

  test("ladles are worth a few seconds in all, however hard one tries", () => {
    const c = leaking();
    for (let i = 0; i < 10; i++) c.ask(1, Ship.Bail);
    const some = sink(c) - NATURAL;
    expect(some).toBeGreaterThan(1);
    expect(some).toBeLessThan(2);
    for (let i = 0; i < 300; i++) c.ask(1, Ship.Bail);
    expect(sink(c) - NATURAL).toBeLessThan(HEAVE_SEC);
  });

  test("a neighbour is worth ten, and lands gently; nobody can reach past one", () => {
    const c = leaking(), me = c.crew().find((h) => h.id === 1)!;
    const next = c.crew().find((h) => h.seat === me.seat + 1)!, after = c.crew().find((h) => h.seat === me.seat + 2)!;
    c.ask(1, Ship.Heave, after.id);
    expect(sink(c)).toBe(NATURAL);
    c.ask(1, Ship.Heave, next.id);
    expect(sink(c)).toBe(NATURAL + HEAVE_SEC);
    expect(c.crew().some((h) => h.id === next.id)).toBe(false);
    const down = c.of(Ship.Down).at(-1)!;
    expect([down.to, down.id, down.list![0]]).toEqual([Why.Heaved, 1, next.id]);
    // Now there is nobody in between
    c.ask(1, Ship.Heave, after.id);
    c.pass(FALL_SEC + 1);
    expect(c.lifted.has(after.id)).toBe(false);
    expect(sink(c)).toBe(NATURAL + 2 * HEAVE_SEC);
    for (const h of c.crew()) c.ask(1, Ship.Heave, h.id);
    expect(sink(c)).toBeLessThanOrEqual(NATURAL + EXTRA_MOST);
  });

  test("before she leaks, neither", () => {
    const c = morning([[1, 3, 20]]);
    c.sighted();
    c.until(CLIMB_AT + 0.2);
    c.ask(1, Ship.Climb);
    c.until(SAIL_AT + 2);
    c.ask(1, Ship.Bail);
    c.ask(1, Ship.Heave, c.crew().find((h) => !h.real)!.id);
    expect(c.crew().length).toBe(CREW);
    expect(sink(c)).toBe(NATURAL);
  });

  test("the hold fills up, and is emptier after somebody has gone", () => {
    expect(skyIn(LEAK_AT - 1, NATURAL)).toBe(0);
    expect(skyIn(NATURAL, NATURAL)).toBe(1);
    expect(skyIn(NATURAL - 5, NATURAL + HEAVE_SEC)).toBeLessThan(skyIn(NATURAL - 5, NATURAL) - 0.3);
  });
});

describe("nobody is left up there", () => {
  test("whoever jumps, or lets go, comes down; whoever has gone home does not", () => {
    const c = morning([[1, 3, 20], [2, 2, 20]]);
    c.sighted();
    c.until(CLIMB_AT + 0.2);
    c.ask(1, Ship.Climb);
    c.ask(2, Ship.Climb);
    c.until(SAIL_AT + 4);
    c.ask(1, Ship.Off);
    expect(c.of(Ship.Down).at(-1)!.list![0]).toBe(1);
    c.ship.hold.left(2);
    expect(c.of(Ship.Down).at(-1)!.list![0]).toBe(2);
    c.pass(0.4);
    expect(c.crew().every((h) => !h.real)).toBe(true);
    const falls = c.of(Ship.Down).length;
    c.people.length = 0;
    c.ship.left(1);
    c.ship.left(2);
    expect(c.of(Ship.Down).length).toBe(falls);
  });

  test("when the last visitor leaves, or the season does, everybody is put down", () => {
    for (const how of ["emptied", "season"] as const) for (const at of [8, SAIL_AT + 5, NATURAL + 2]) {
      const c = morning([[1, 3, 20]]);
      c.sighted();
      c.until(at);
      if (how === "emptied") c.ship.emptied();
      else {
        c.set({ on: false });
        c.pass(0.2);
      }
      expect([how, at, c.lifted.size, c.errands.size]).toEqual([how, at, 0, 0]);
      expect(c.ship.busy).toBe(false);
    }
  });

  test("the latest sun there is still leaves time for her, and she is gone when she has to be", () => {
    const c = morning([[1, 3, 20]], { risen: SUN_BY });
    c.sighted();
    c.until(CLIMB_AT + 0.2);
    c.ask(1, Ship.Climb);
    c.until(LEAK_AT + 3);
    for (const h of c.crew()) if (!h.real) c.ask(1, Ship.Heave, h.id);
    for (let i = 0; i < 1500 && c.ship.busy; i++) c.pass(0.066);
    expect(c.ship.busy).toBe(false);
    expect(campusMinute(c.clock())).toBeLessThanOrEqual(SHIP_BY + 1);
  });

  test("she waits for other disasters, but not until noon, and comes once a year", () => {
    const c = morning([[1, 3, 20]]);
    c.set({ quiet: false });
    c.pass(SHIP_AFTER_SEC + 5);
    expect(c.last()).toBeUndefined();
    expect(c.ship.busy).toBe(true);
    c.pass(CAMPUS_DAY_SEC / 7);
    expect(c.ship.busy).toBe(false);
    c.set({ quiet: true });
    c.pass(20);
    expect(c.last()).toBeUndefined();
  });
});

test("on the real campus: seven aboard, nobody missing afterwards; and in any other season not a word", () => {
  for (const season of [Season.NewYear, Season.None]) {
    const c = open(30 * 60), clock = clockAt(0, 30 * 60);
    c.room.season = () => season;
    c.join().put(3, 20);
    c.room.games.eve.struck = clock - 60;
    c.room.games.eve.risen = clock - SHIP_AFTER_SEC;
    let most = 0;
    for (let i = 0; i < 80; i++) {
      c.pass(1);
      const [s] = c.room.games.ship.greet();
      if (s) most = Math.max(most, unpack(s.list!).crew.length);
    }
    expect(most).toBe(season === Season.NewYear ? CREW : 0);
    expect(c.room.games.ship.busy).toBe(false);
    expect(c.room.games.ship.greet()).toEqual([]);
  }
}, 60_000);
