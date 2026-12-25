import { describe, expect, test } from "bun:test";
import { Crowd, HUNCH_ID, isCarrier, LURE_ID } from "../src/shared/carrier";
import { Do, GATHER_MS, Hunch, HUNCH_SEC, Incident, OPTIONS } from "../src/shared/hunch";
import { Do as Rod, Fishing, RODS } from "../src/shared/lure";
import { OnLoan } from "../src/shared/onloan";
import { sinOf } from "../src/client/sins";
import { campus, clockAt, grid, open } from "./campus";

const HOME = { x: -24, y: -15 };
const CROWD: Array<[string, number, number]> = [["cirno", -18, -8], ["chen", -16, -22], ["sanae", -30, -6], ["wriggle", -12, -12]];
const ask = (a: number, to = 0) => ({ k: "hunch" as const, x: 0, y: 0, a, to });

function setting(people: Array<[number, number, number]>, more = CROWD, quiet = true) {
  const h = campus([["reimu", HOME.x, HOME.y], ...more], people);
  h.field.posted = (id) => id === 100;
  const her = new OnLoan(h.field, "reimu"), g = new Incident(h.field, her, () => quiet);
  // She is not free: she has a shrine to keep
  const { free } = h.field;
  h.field.free = () => free().filter((r) => r.id !== 100);
  let now = 10_000;
  const pass = (sec: number, each: (now: number) => void = () => {}) => {
    for (let t = 0; t < sec; t += 0.05) {
      now += 50;
      for (const p of h.people) if (g.riders.some((r) => r.id === p.id)) Object.assign(p, { x: g.x, y: g.y });
      each(now);
      h.arrive();
      her.tick(now);
      g.tick(0.05, now);
    }
  };
  const does = (what: Do) => h.of(Crowd.Act).filter((e) => e.k === "hunch" && e.to === what);
  return { h, g, her, pass, does, ask: (i: number, a: number, to = 0) => g.ask(h.people[i]!, ask(a, to), now), at: () => now };
}

describe("A hunch", () => {
  test("has a number of its own", () => {
    expect(isCarrier(HUNCH_ID)).toBe(true);
    expect(HUNCH_ID).not.toBe(LURE_ID);
  });

  test("everybody she meets, and in the end whoever came along; all of them are given back", () => {
    const f = setting([[1, HOME.x, HOME.y]]);
    f.ask(0, Crowd.In, 3);
    f.pass(HUNCH_SEC + 25);
    const down = f.does(Do.Down);
    expect(new Set(down.map((e) => e.id))).toEqual(new Set([101, 102, 103, 104]));
    for (const e of down) expect(grid.isWalkable(e.tx!, e.ty!)).toBe(true);
    expect(f.does(Do.Found)).toMatchObject([{ id: 1, ty: 3 }]);
    expect(f.h.of(Crowd.Over)).toMatchObject([{ to: Hunch.Solved, tx: 1, ty: 4 }]);
    const out = f.h.of(Crowd.Out)[0]!;
    expect(grid.isWalkable(out.tx!, out.ty!)).toBe(true);
    expect(f.h.lifted.size + f.h.errands.size).toBe(0);
    expect(f.h.npcs[0]).toMatchObject(HOME);
  });

  test("people with a post are flat for a moment, and still at it", () => {
    const f = setting([[1, HOME.x, HOME.y]], [["meiling", -20, -10]]);
    f.h.field.posted = (id) => id >= 100;
    f.h.field.free = () => [];
    f.ask(0, Crowd.In);
    f.pass(30);
    expect(f.does(Do.Down)).toMatchObject([{ id: 101, x: -20, y: -10 }]);
    expect(f.does(Do.Down)[0]!.tx).toBeUndefined();
    expect(f.h.npcs[1]).toMatchObject({ x: -20, y: -10 });
    expect(f.h.of(Crowd.Over)).toHaveLength(1);
  });

  test("it is whoever has the most to answer for", () => {
    const f = setting([[1, HOME.x, HOME.y], [2, HOME.x, HOME.y], [3, HOME.x, HOME.y]]);
    f.ask(0, Crowd.In, 2);
    f.ask(1, Crowd.In, 9 | (5 << 8));
    f.ask(2, Crowd.In, 4);
    f.pass(HUNCH_SEC + 25);
    expect(f.does(Do.Found)).toMatchObject([{ id: 2, tx: 5, ty: 9 }]);
    expect(sinOf(5)).toBeString();
    expect(sinOf(0)).toBeNull();
  });

  test("firing along makes it quicker", () => {
    const time = (fire: boolean) => {
      const f = setting([[1, HOME.x, HOME.y]]);
      f.ask(0, Crowd.In);
      let at = 0;
      f.pass(60, (now) => {
        if (fire) f.ask(0, Crowd.Act);
        if (!at && f.does(Do.Down).length === 3) at = now;
      });
      return at;
    };
    expect(time(true)).toBeLessThan(time(false) - 3000);
  });

  test("a player she meets may run for it, or land somewhere", () => {
    const f = setting([[1, HOME.x, HOME.y], [2, -20, -12]], []);
    f.ask(0, Crowd.In);
    f.pass(12);
    expect(f.does(Do.Meets)[0]).toMatchObject({ id: 2, tx: 1 });
    expect(f.does(Do.Down)).toMatchObject([{ id: 2 }]);
    const g = setting([[1, HOME.x, HOME.y], [2, -20, -12]], []);
    g.ask(0, Crowd.In);
    g.pass(14, () => {
      if (g.does(Do.Meets).length) Object.assign(g.h.people[1]!, { x: g.h.people[1]!.x + 0.5 });
    });
    expect(g.does(Do.Lost)).toHaveLength(1);
  });

  test("she waits for company, but not in the middle, and there is only so much room", () => {
    const f = setting([1, 2, 3, 4, 5, 6].map((id) => [id, HOME.x, HOME.y]));
    for (let i = 0; i < 5; i++) f.ask(i, Crowd.In);
    expect(f.g.riders).toHaveLength(OPTIONS);
    f.pass(GATHER_MS / 1000 + 0.5);
    f.ask(0, Crowd.Out);
    f.ask(5, Crowd.In);
    expect(f.g.riders).toHaveLength(OPTIONS - 1);
  });

  test("one thing at a time: not while she is after a coin, and not while the world is ending", () => {
    const f = setting([[1, HOME.x, HOME.y], [2, RODS.x, RODS.y]]);
    const rod = new Fishing(f.h.field, f.her);
    rod.ask(f.h.people[1]!, { k: "lure", x: 0, y: 0, a: Crowd.Act, to: Rod.Rod }, f.at());
    rod.tick(0.05, f.at());
    f.ask(0, Crowd.In);
    expect(f.g.riders).toHaveLength(0);
    expect(f.h.answers).toMatchObject([{ k: "hunch", to: Do.Busy }]);
    const g = setting([[1, HOME.x, HOME.y]], CROWD, false);
    g.ask(0, Crowd.In);
    expect(g.h.lifted.size).toBe(0);
  });

  test("whoever leaves ends it if they were the last, and nobody is left in the air", () => {
    const f = setting([[1, HOME.x, HOME.y]]);
    f.ask(0, Crowd.In);
    f.pass(9);
    f.g.left(1);
    f.pass(2);
    expect(f.h.of(Crowd.Over)).toMatchObject([{ to: Hunch.Nobody }]);
    expect(f.h.lifted.size + f.h.errands.size).toBe(0);
    f.ask(0, Crowd.In);
    f.pass(9);
    f.g.emptied();
    expect(f.h.lifted.size + f.h.errands.size).toBe(0);
  });

  test("twice a day it comes to her by itself, if somebody is there to see", () => {
    const f = setting([[1, HOME.x + 3, HOME.y]]);
    f.g.hour(clockAt(0, 600), 20_000);
    f.g.hour(clockAt(0, 625), 22_000);
    expect(f.does(Do.Her)).toHaveLength(1);
    const g = setting([[1, 30, 10]]);
    g.g.hour(clockAt(0, 600), 20_000);
    g.g.hour(clockAt(0, 625), 22_000);
    expect(g.does(Do.Her)).toHaveLength(0);
  });

  test("on the real campus", () => {
    const c = open(9 * 60), p = c.join();
    p.put(HOME.x, HOME.y - 1);
    c.pass(1);
    p.say({ k: "hunch", a: Crowd.In, to: 7 });
    c.pass(20);
    const heard = p.heard.filter((e) => e.k === "hunch");
    expect(heard.some((e) => e.a === Crowd.In && e.id === p.s.id)).toBe(true);
    c.room.onClose([...(c.room as unknown as { clients: Map<never, unknown> }).clients.keys()][0]!);
    const sys = (c.room as unknown as { npcSystem: { byChar(c: string): Array<{ x: number; y: number }>; carried: Map<number, number> } }).npcSystem;
    expect(sys.carried.size).toBe(0);
    const out = sys.byChar("reimu")[0]!;
    expect(Math.hypot(out.x + 24, out.y + 16)).toBeLessThan(5);
  });
});
