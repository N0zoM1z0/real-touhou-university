import { afterEach, describe, expect, test } from "bun:test";
import CONFIG from "../public/content/config.json";
import { BUS_STOPS, LAP_PERIOD_SEC, sampleBusAt } from "../src/shared/bus_schedule";
import { Crowd } from "../src/shared/carrier";
import { doorstep, HOUSES, onPlot, plot } from "../src/shared/houses";
import { INTERIOR_DOORS } from "../src/shared/interior_doors";
import { HAUNTS, HouseWalk, maySit, Moved, PACE, RISE_SEC, ROOF, Step } from "../src/shared/legs";
import { Report, RESOLVE_MS, Teletype, Tty } from "../src/shared/tty";
import { campus, clockAt, grid, open } from "./campus";

const SHOP = HOUSES[0]!;
const posts = [...CONFIG.fixedNpcs, ...CONFIG.transitStops, ...CONFIG.pois];
const openAt = (x: number, y: number) => grid.isWalkable(x, y);

/** On the compass that people pull by. */
const WEST = 7;

const used: HouseWalk[] = [];
/** The fake campus stands on the real ground, so whatever is moved has to go back. */
function walk(players: Array<[number, number, number]>, residents: Array<[string, number, number]> = []) {
  const c = campus(residents, players);
  const legs = new HouseWalk({ ...c.field, posts: () => posts });
  used.push(legs);
  let now = 10_000;
  const pass = (sec: number, each?: () => void) => {
    for (let t = 0; t < sec; t += 0.066) {
      now += 66;
      each?.();
      legs.tick(0.066, now);
    }
  };
  /** Until it sits, or for `sec`. */
  const sat = (sec = 120) => {
    for (let t = 0; t < sec && legs.which >= 0; t += 1) pass(1);
    return legs.which < 0;
  };
  return { ...c, legs, pass, sat, now: () => now, wake: (i = 0, to: { x: number; y: number } | null = null) => legs.wake(i, to, now) };
}
afterEach(() => used.splice(0).forEach((l) => l.emptied()));

describe("where a house may sit", () => {
  test("every haunt is allowed, and none is on a road, a door, a stop or a post", () => {
    for (const h of HAUNTS) {
      expect({ ...h, ok: maySit(h.x, h.y, openAt, posts) }).toEqual({ ...h, ok: true });
      for (const p of [...BUS_STOPS, ...INTERIOR_DOORS.map((d) => d.returnDoor), ...posts]) expect(onPlot(h, p.x, p.y)).toBe(false);
      for (let t = 0; t < LAP_PERIOD_SEC; t += 0.25) {
        const b = sampleBusAt(t, 0);
        expect(onPlot(h, b.x, b.y)).toBe(false);
      }
    }
  });

  test("nobody is cut off: every open tile that could be reached still can be", () => {
    const reach = () => {
      const seen = new Set<string>(["0,0"]), todo = [{ x: 0, y: 0 }];
      while (todo.length) {
        const p = todo.pop()!;
        for (const [x, y] of [[p.x + 1, p.y], [p.x - 1, p.y], [p.x, p.y + 1], [p.x, p.y - 1]] as const) {
          if (seen.has(`${x},${y}`) || !grid.isWalkable(x, y)) continue;
          seen.add(`${x},${y}`);
          todo.push({ x, y });
        }
      }
      return seen;
    };
    const before = reach();
    for (const h of HAUNTS) {
      grid.cover(plot(h.x, h.y), true);
      const after = reach();
      grid.cover(plot(h.x, h.y), false);
      const lost = [...before].filter((k) => !after.has(k) && !plot(h.x, h.y).some((p) => `${p.x},${p.y}` === k));
      expect({ at: h.name, lost }).toEqual({ at: h.name, lost: [] });
    }
  });
});

describe("a house with legs", () => {
  test("gets up, leaves open ground behind, walks there by itself, and sits on it", () => {
    const c = walk([[1, 0, 0]]);
    expect(openAt(SHOP.x, SHOP.y)).toBe(false);
    expect(c.wake(0, HAUNTS[0]!)).toBe(true);
    expect(openAt(SHOP.x, SHOP.y)).toBe(true);
    expect(c.legs.places.away(SHOP.id)).toBe(true);
    c.pass(RISE_SEC - 0.2);
    expect(c.legs.x).toBe(SHOP.x);
    expect(c.sat()).toBe(true);
    expect(c.legs.places.at[0]).toEqual({ x: HAUNTS[0]!.x, y: HAUNTS[0]!.y });
    expect(openAt(HAUNTS[0]!.x, HAUNTS[0]!.y)).toBe(false);
    expect(c.legs.places.door(SHOP.id)).toEqual(doorstep(HAUNTS[0]!));
    expect(c.said.filter((e) => e.k === "moved").map((e) => e.a)).toEqual([Moved.Up, Moved.Sat]);
  });

  test("one at a time, and not at once again", () => {
    const c = walk([]);
    expect(c.wake(0)).toBe(true);
    expect(c.wake(1)).toBe(false);
    c.sat();
    expect(c.wake(1)).toBe(false);
    c.pass(5);
    expect(c.wake(1)).toBe(true);
  });

  test("told to sit, it does, somewhere near and allowed", () => {
    const c = walk([]);
    c.wake(0, HAUNTS[2]!);
    c.pass(6);
    c.legs.down(1, c.now());
    c.legs.down(0, c.now());
    const { x, y } = c.legs;
    expect(c.sat(40)).toBe(true);
    const at = c.legs.places.at[0]!;
    expect(Math.hypot(at.x - x, at.y - y)).toBeLessThan(13);
    expect(plot(at.x, at.y).some((p) => openAt(p.x, p.y))).toBe(false);
    c.legs.emptied();
    expect(c.legs.places.isHome(0)).toBe(true);
    expect(plot(SHOP.x, SHOP.y).some((p) => openAt(p.x, p.y))).toBe(false);
  });

  test("never where the other one lives", () => {
    const c = walk([]);
    c.wake(0, HAUNTS[0]!);
    c.sat();
    c.pass(5);
    c.wake(1, { x: SHOP.x + 1, y: SHOP.y });
    c.sat();
    const at = c.legs.places.at[1]!;
    expect(plot(at.x, at.y).some((p) => onPlot(SHOP, p.x, p.y))).toBe(false);
  });

  type Walk = ReturnType<typeof walk>;
  const along = (c: Walk) => () => c.people.forEach((p) => Object.assign(p, { x: c.legs.x, y: c.legs.y }));
  const say = (c: Walk, i: number, a: Crowd, to?: number) => c.legs.ask(c.people[i]!, { k: "legs", a, to, x: c.people[i]!.x, y: c.people[i]!.y }, c.now());
  const aboard = (n: number, to: { x: number; y: number }) => {
    const c = walk(Array.from({ length: n }, (_, i): [number, number, number] => [i + 1, SHOP.x + i - 1, SHOP.y - 3]));
    say(c, 0, Crowd.In);
    expect(c.legs.riders.length).toBe(0);
    c.wake(0, to);
    for (let i = 0; i < n; i++) say(c, i, Crowd.In);
    expect(c.legs.riders.length).toBe(n);
    c.pass(RISE_SEC, along(c));
    return c;
  };

  test("one on the rope is towed, and three of them tow the house", () => {
    const gone = (n: number) => {
      // It would like to go east. They would not
      const c = aboard(n, HAUNTS[6]!), x = c.legs.x;
      for (let i = 0; i < n; i++) say(c, i, Crowd.Want, WEST);
      c.pass(4, along(c));
      const dx = c.legs.x - x;
      c.legs.emptied();
      return dx;
    };
    expect(gone(1)).toBeGreaterThan(1);
    expect(gone(3)).toBeLessThan(-0.5);
  });

  test("whoever climbs on to the roof steers it, and pressing again sits it down", () => {
    const c = aboard(1, HAUNTS[6]!), x = c.legs.x;
    say(c, 0, Crowd.Act);
    expect(c.said.some((e) => e.k === "legs" && e.a === Crowd.Act && e.to === Step.Climb && e.id === 1)).toBe(true);
    say(c, 0, Crowd.Want, WEST);
    c.pass(4, along(c));
    expect(c.legs.x).toBeLessThan(x - 3);
    expect(c.said.some((e) => e.k === "legs" && e.a === Crowd.In && (e.to ?? 0) >= ROOF)).toBe(true);
    say(c, 0, Crowd.Act);
    expect(c.said.some((e) => e.k === "legs" && e.a === Crowd.Act && e.to === Step.Sit)).toBe(true);
    c.pass(30, along(c));
    expect(c.legs.which).toBe(-1);
  });

  test("everybody comes down on their feet", () => {
    const c = aboard(3, HAUNTS[8]!);
    say(c, 0, Crowd.Act);
    c.pass(3, along(c));
    c.legs.down(0, c.now());
    c.pass(40, along(c));
    const falls = c.said.filter((e) => e.k === "legs" && e.a === Crowd.Out);
    expect(new Set(falls.map((e) => e.id))).toEqual(new Set([1, 2, 3]));
    for (const f of falls) expect(openAt(f.tx!, f.ty!)).toBe(true);
  });

  test("residents step aside when it comes down on them", () => {
    const h = HAUNTS[0]!, c = walk([], [["cirno", h.x, h.y]]);
    c.wake(0, h);
    c.sat();
    expect(onPlot(h, c.npcs[0]!.x, c.npcs[0]!.y)).toBe(false);
  });

  test("it does not walk off the map, or faster than its legs", () => {
    const c = walk([]);
    c.wake(1, HAUNTS[8]!);
    let x = c.legs.x, y = c.legs.y;
    c.pass(20, () => {
      expect(Math.hypot(c.legs.x - x, c.legs.y - y)).toBeLessThan(PACE * 1.8 * 0.07);
      [x, y] = [c.legs.x, c.legs.y];
    });
  });
});

describe("on the real campus", () => {
  test("one goes out after midnight, whoever comes later is told, and with nobody there it is home", () => {
    const { room, join, pass } = open(24 * 60 + 25);
    const a = join();
    pass(15);
    expect(a.heard.some((e) => e.k === "moved" && e.a === Moved.Up)).toBe(true);
    pass(80);
    expect(a.heard.some((e) => e.k === "moved" && e.a === Moved.Sat)).toBe(true);
    const b = join();
    pass(1);
    expect(b.heard.some((e) => e.k === "moved" && e.a === Moved.Is)).toBe(true);
    void room;
  });

  test("nobody goes in by a door that is not there, and the way out is where the house is", () => {
    const { room, join, pass } = open(12 * 60);
    const a = join(), games = (room as unknown as { games: { legs: HouseWalk } }).games;
    const sock = (room as unknown as { clientList: Array<{ roomId: string }> }).clientList[0]!;
    a.put(SHOP.x, SHOP.y - 2);
    pass(1);
    a.say({ t: "enter", buildingId: SHOP.id });
    expect(sock.roomId).toBe(SHOP.room);
    a.say({ k: "tty", a: Tty.Wake, to: 0 });
    pass(1);
    expect(games.legs.which).toBe(0);
    pass(90);
    expect(games.legs.which).toBe(-1);
    a.say({ t: "exit" });
    const at = games.legs.places.at[0]!;
    expect(sock.roomId).toBe("outside");
    expect(Math.hypot(a.s.x - at.x, a.s.y - at.y)).toBeLessThan(6);
    // Home is an empty lot now, and there is no door on it
    a.put(SHOP.x, SHOP.y - 2);
    pass(1);
    if (Math.hypot(at.x - SHOP.x, at.y - SHOP.y) > 9) {
      a.say({ t: "enter", buildingId: SHOP.id });
      expect(sock.roomId).toBe("outside");
    }
  });
});

describe("what a terminal may ask for", () => {
  test("typing is seen out of doors only, and an incident waits outside", () => {
    const c = walk([[1, 3, 3]]), t = new Teletype(c.field, c.legs), me = c.people[0]!;
    t.ask(me, { k: "tty", a: Tty.On, x: 3, y: 3 }, c.now());
    expect(c.said.filter((e) => e.k === "tty").length).toBe(1);
    t.ask(me, { k: "tty", a: Tty.Report, x: 3, y: 3 }, 1000);
    t.ask(me, { k: "tty", a: Tty.Report, x: 3, y: 3 }, 1100);
    c.people.length = 0;
    t.tick(1000 + RESOLVE_MS + 10);
    expect(c.said.filter((e) => e.k === "report").map((e) => e.a)).toEqual([Report.Filed]);
    t.ask(me, { k: "tty", a: Tty.On, x: 3, y: 3 }, c.now());
    expect(c.said.filter((e) => e.k === "tty").length).toBe(1);
    c.people.push(me);
    t.tick(90_000);
    expect(c.said.filter((e) => e.k === "report").map((e) => e.a)).toEqual([Report.Filed, Report.Resolved]);
  });

  test("no house that is not one", () => {
    const c = walk([[1, 3, 3]]), t = new Teletype(c.field, c.legs);
    for (const to of [-1, 2, 99, "0", null, undefined]) t.ask(c.people[0]!, { k: "tty", a: Tty.Wake, x: 0, y: 0, to } as never, 5000);
    expect(c.legs.which).toBe(-1);
  });
});
