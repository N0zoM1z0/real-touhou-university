/** The village, the last of the quiet rooms, and five frogs. */
import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import INTERIORS from "../public/content/world/interiors.json";
import { STUFF } from "../src/client/heap";
import { MENU } from "../src/client/pot";
import { USES, VOICES as WHO } from "../src/client/price_lines";
import { Bon, DRUM, FAST, LOST, place, PLACES, Yagura } from "../src/shared/bon";
import { BAG_MS, Fish, HUNT_MS, Out, PAPER, PAW, Stall, TUB, WRIGGLES } from "../src/shared/fish";
import { DIGS, Heap, HEAP_AT, LAB, lean, STRAIGHT, THINGS, Tidiness } from "../src/shared/heap";
import type { Rite, RoomField } from "../src/shared/oldhall";
import { OneRite } from "../src/shared/onerite";
import { DarkPot, DINER, EACH, EAT_MS, FOODS, Pot, POT, PUT_MS, REGULARS } from "../src/shared/pot";
import { Auction, KOURINDOU, loot, MARISA_MS, OWNED_MS, Price, STAND_AT, VOICES } from "../src/shared/price";
import { headingOf } from "../src/shared/project";
import type { ToyEvent, ToyKind } from "../src/shared/toys";
import { DUE, FROM, LANE_Y, Leapfrog, PADS, speedOf, TO, Vault } from "../src/shared/vault";
import { campus, grid, open as real } from "./campus";
import { inside, standsIn } from "./hall";

function only<R extends Rite>(room: string, kind: ToyKind, people: Array<[number, number, number]>, make: (f: RoomField) => R) {
  let rite!: R;
  const h = inside(room, people, (f) => new OneRite(room, kind, (rite = make(f))));
  return { ...h, rite };
}
/** Time goes by, out of doors. */
function runs(tick: (dt: number, now: number) => void) {
  let now = 80_000;
  return { now: () => now, pass: (sec: number, each: () => void = () => {}) => { for (let t = 0; t < sec; t += 0.033) { now += 33; each(); tick(0.033, now); } } };
}

describe("the one that got away", () => {
  const stall = (...people: Array<[number, number, number]>) => {
    const c = campus([], people), s = new Stall(c.field), t = runs((dt, now) => s.tick(dt, now));
    const ask = (id: number, a: Fish, to?: number) => s.ask(c.people.find((p) => p.id === id)! as never, { x: 0, y: 0, k: "fish", a, to }, t.now());
    /** After it, until it is in the bag. */
    const chase = (by: number, whom: number, sec = 30) => t.pass(sec, () => {
      const h = s.all.find((q) => q.id === by), f = s.all.find((q) => q.id === whom);
      if (!h || !f) return;
      ask(by, Fish.Steer, Math.hypot(f.x - h.x, f.y - h.y) < 0.1 ? 0 : headingOf((f.x - h.x) * 9, (f.y - h.y) * 9));
      if (Math.hypot(f.x - h.x, f.y - h.y) < 0.14) ask(by, Fish.Dip);
    });
    return { c, s, ...t, ask, chase };
  };

  test("the tub stands where one can stand all round it", () => {
    for (const [dx, dy] of [[0, -2], [-2, 0], [0, 2]] as const) expect([dx, dy, grid.isWalkable(TUB.x + dx, TUB.y + dy)]).toEqual([dx, dy, true]);
  });

  test("somebody scoops somebody, and has them in a bag, until there is a lake", () => {
    const { c, s, ask, chase } = stall([1, 2, -16], [2, 0, -14]);
    ask(2, Fish.In);
    ask(1, Fish.Hoop);
    chase(1, 2);
    expect(s.bags.get(1)?.fish).toBe(2);
    expect(s.all.some((q) => q.id === 1 || q.id === 2)).toBe(false);
    let wet = { x: 0, y: 0 };
    for (let x = -40; x < 40 && !wet.x; x++) for (let y = -20; y < 40; y++) if (grid.isWater(x, y)) wet = { x, y };
    Object.assign(c.people[0]!, wet);
    ask(1, Fish.Out);
    expect(c.said.at(-1)).toMatchObject({ a: Fish.Out, id: 1, to: Out.Freed, tx: 2 });
    expect(s.bags.size).toBe(0);
  });

  test("a bag can be wriggled out of, and bursts by itself in the end", () => {
    const { s, ask, chase, pass } = stall([1, 2, -16], [2, 0, -14]);
    const again = () => { ask(2, Fish.In); ask(1, Fish.Hoop); chase(1, 2); expect(s.bags.size).toBe(1); };
    again();
    for (let i = 0; i < WRIGGLES; i++) ask(2, Fish.Dip);
    expect(s.bags.size).toBe(0);
    again();
    pass(BAG_MS / 1000 + 1);
    expect(s.bags.size).toBe(0);
  });

  test("the paper is good for so many dips, and no more", () => {
    const { c, s, ask, pass } = stall([1, 2, -16]);
    ask(1, Fish.Hoop);
    for (const q of s.all) if (!q.hoop) Object.assign(q, { x: 0, y: 0.9 });
    for (let i = 0; i < PAPER; i++) {
      pass(0.8, () => { for (const q of s.all) if (!q.hoop) Object.assign(q, { x: 0, y: 0.9 }); });
      ask(1, Fish.Dip);
    }
    expect(c.of(Fish.Out).at(-1)).toMatchObject({ id: 1, to: Out.Torn });
  });

  test("with nobody there it is a cat, and one can get away from a cat", () => {
    const idle = stall([2, 0, -14]);
    idle.ask(2, Fish.In);
    idle.pass(3);
    expect(idle.s.all.some((q) => q.id === PAW)).toBe(true);
    idle.pass(HUNT_MS / 1000);
    expect(idle.c.of(Fish.Out).at(-1)!.to).toBe(Out.Batted);
    const { c, s, ask, pass } = stall([2, 0, -14]);
    ask(2, Fish.In);
    pass(HUNT_MS / 1000 + 3, () => {
      const me = s.all.find((q) => q.id === 2), paw = s.all.find((q) => q.id === PAW);
      if (!me || !paw) return;
      // Round and round, away from it
      const a = Math.atan2(me.y, me.x) + 0.7, b = Math.atan2(me.y, me.x) - 0.7, far = (w: number) => Math.hypot(Math.cos(w) * 0.9 - paw.x, Math.sin(w) * 0.9 - paw.y), w = far(a) > far(b) ? a : b;
      ask(2, Fish.Steer, headingOf((Math.cos(w) * 0.9 - me.x) * 9, (Math.sin(w) * 0.9 - me.y) * 9));
      if (Math.hypot(me.x - paw.x, me.y - paw.y) < 0.35) ask(2, Fish.Dip);
    });
    expect(c.of(Fish.Out).at(-1)!.to).toBe(Out.Won);
  });

  test("whoever leaves takes nobody with them", () => {
    const { s, ask, chase } = stall([1, 2, -16], [2, 0, -14]);
    ask(2, Fish.In);
    ask(1, Fish.Hoop);
    chase(1, 2);
    s.left(1);
    expect(s.bags.size).toBe(0);
    s.left(2);
    expect(s.greet()).toEqual([]);
  });
});

describe("the drum that would not stop", () => {
  const drum = (residents: Array<[string, number, number]> = []) => {
    const c = campus(residents, [[1, DRUM.x, DRUM.y], [2, 3, -20]]), y = new Yagura(c.field), t = runs((_, now) => y.tick(now));
    const ask = (id: number, a: Bon) => y.ask(c.people.find((p) => p.id === id)! as never, { x: 0, y: 0, k: "bon", a }, t.now());
    const beat = (n: number, sec: number) => { for (let i = 0; i < n; i++) { ask(1, Bon.Beat); t.pass(sec); } };
    return { c, y, ...t, ask, beat };
  };

  test("one can stand at it, and every beat is one place on", () => {
    expect(grid.isWalkable(DRUM.x, DRUM.y)).toBe(true);
    const a = place(3, 4), b = place(4, 3);
    expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeLessThan(1e-9);
    expect(place(0, PLACES).x).toBeCloseTo(place(0, 0).x);
  });

  test("a few beats do nothing in particular. More, and it goes on", () => {
    const short = drum();
    short.beat(5, 0.5);
    short.pass(3);
    expect(short.y.busy).toBe(false);
    const { y, beat, pass, c } = drum();
    beat(12, 0.5);
    pass(2);
    expect(y.alive).toBe(true);
    const was = y.gap, n = y.beats;
    pass(6);
    expect(y.beats).toBeGreaterThan(n + 6);
    expect(y.gap).toBeLessThan(was);
    expect(c.of(Bon.Alive)[0]!.id).toBe(1);
  });

  test("out of time makes it lose its place, and in time does not", () => {
    const { y, beat, pass, ask, c } = drum();
    beat(12, 0.6);
    ask(2, Bon.Join);
    pass(2);
    let last = 0, since = 0;
    const at = (from: number, to: number, times: number) => {
      for (let done = 0, guard = 0; done < times && y.busy && guard < 4000; guard++) {
        pass(0.03);
        if (y.beats !== last) { last = y.beats; since = 0; done += 0; } else since += 33;
        const u = since / y.gap;
        if (u > from && u < to) { ask(1, Bon.Beat); done++; while (y.busy && y.beats === last) pass(0.03); }
      }
    };
    at(0.05, 0.2, 3);
    expect(y.alive).toBe(true);
    at(0.4, 0.6, LOST);
    expect(y.busy).toBe(false);
    const end = c.of(Bon.End).at(-1)!;
    expect(end.to).toBe(1);
    expect(end.list![0]).toBe(2);
    expect(grid.isWalkable(end.list![1]! - 64, end.list![2]! - 64)).toBe(true);
  });

  test("left alone it gets too fast for anybody, and they land where one can stand", () => {
    const { c, y, beat, pass, ask } = drum([["cirno", 4, -20], ["chen", -4, -21]]);
    beat(12, 0.35);
    ask(2, Bon.Join);
    expect(c.lifted.size).toBe(2);
    pass(60);
    expect(y.busy).toBe(false);
    const end = c.of(Bon.End).at(-1)!;
    expect(end.to).toBe(2);
    expect(end.list!.length).toBe(9);
    for (let i = 0; i < 9; i += 3) expect(grid.isWalkable(end.list![i + 1]! - 64, end.list![i + 2]! - 64)).toBe(true);
    expect(c.lifted.size).toBe(0);
    expect(FAST).toBeLessThan(300);
  });

  test("one can always let go of the ring", () => {
    const { y, beat, ask } = drum();
    beat(5, 0.5);
    ask(2, Bon.Join);
    expect(y.ring.has(2)).toBe(true);
    ask(2, Bon.Part);
    expect(y.ring.has(2)).toBe(false);
  });
});

describe("leapfrog", () => {
  const lane = () => {
    const c = campus([], [[1, FROM, LANE_Y], [2, PADS[2], LANE_Y]]), v = new Leapfrog(c.field), t = runs((_, now) => v.tick(now));
    const ask = (id: number, a: Vault) => v.ask(c.people.find((p) => p.id === id)! as never, { x: 0, y: 0, k: "vault", a }, t.now());
    /** Somebody who is good at it. */
    const clean = (runsBefore: number) => {
      const v0 = speedOf(runsBefore), from = t.now();
      let next = 0;
      ask(1, Vault.Run);
      t.pass((TO - FROM) / v0 + 0.3, () => {
        const x = FROM + ((t.now() - from) / 1000) * v0;
        if (next < PADS.length && (PADS[next]! - x) / v0 < DUE + 0.12) { ask(1, Vault.Leap); next++; }
      });
      t.pass(1);
    };
    return { c, v, ...t, ask, clean };
  };

  test("the lane is clear", () => {
    for (let x = FROM; x < TO; x++) expect([x, grid.isWalkable(x, LANE_Y)]).toEqual([x, true]);
  });

  test("over all of them, and quicker each time, and it can still be done", () => {
    const { c, clean } = lane();
    for (let i = 0; i < 9; i++) clean(i);
    expect(c.of(Vault.Home).map((e) => e.to)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(c.of(Vault.Crash)).toEqual([]);
  });

  test("whoever does nothing runs into the first, and whoever is a frog behind it goes over", () => {
    const { c, v, ask, pass } = lane();
    ask(2, Vault.Sit);
    expect(v.pads[2]).toBe(2);
    ask(1, Vault.Run);
    pass(3);
    expect(c.of(Vault.Crash)[0]).toMatchObject({ id: 1, to: 0 });
    expect(v.pads.every((p) => p === 0)).toBe(true);
    expect(v.busy).toBe(false);
  });

  test("a frog can stand up again, and one that goes home is only missed by the others", () => {
    const { v, ask } = lane();
    ask(2, Vault.Sit);
    ask(2, Vault.Up);
    expect(v.pads[2]).toBe(0);
    ask(2, Vault.Sit);
    v.left(2);
    expect(v.greet()).toEqual([]);
  });
});

describe("everything is where it belongs", () => {
  const lab = (...people: Array<[number, number, number]>) => {
    const h = only(LAB, "heap", people, (f) => new Tidiness(f)), from = h.clock.at;
    /** When it stands like that. */
    const when = (ok: (a: number) => boolean) => {
      const gone = THINGS - h.rite.pile.length;
      for (let s = 0; s < 60; s += 0.05) if (ok(Math.abs(lean(from + s, gone)))) return void (h.clock.at = from + s);
      throw new Error("it never does");
    };
    return { ...h, when };
  };

  test("it stands where one can get at it, and everything in it is something", () => {
    const open = standsIn(LAB);
    expect(open(HEAP_AT.x, HEAP_AT.y)).toBe(true);
    expect(STUFF.length).toBe(THINGS);
    for (const n of INTERIORS.find((d) => d.id === LAB)!.npcs) expect(Math.hypot(n.x - HEAP_AT.x, n.y - HEAP_AT.y)).toBeGreaterThan(1.5);
  });

  test("whoever waits for it gets nearly all of it, one after the other", () => {
    const h = lab([1, 9, 3]);
    for (let left = THINGS; left > 2; left--) {
      h.when((a) => a < STRAIGHT * 0.5);
      h.ask(1, { k: "heap", a: Heap.Pull });
      h.pass(0.5);
    }
    const got = h.of("heap", Heap.Pull).map((e) => e.to);
    expect(new Set(got).size).toBe(THINGS - 2);
    expect(h.of("heap", Heap.Fall)).toEqual([]);
    h.ask(1, { k: "heap", a: Heap.Pull });
    expect(h.of("heap", Heap.Fall).length).toBe(1);
  });

  test("whoever does not has everybody under it, and from outside it is quicker", () => {
    const h = lab([1, 9, 3], [2, 10, 4], [3, 2, 2]);
    h.when((a) => a > STRAIGHT * 1.1);
    h.ask(1, { k: "heap", a: Heap.Pull });
    expect(h.of("heap", Heap.Fall)[0]!.list).toEqual([1, 2]);
    h.pass(0.5);
    let own = 0, other = 0;
    while (h.rite.under.has(1) && own < 50) { h.ask(1, { k: "heap", a: Heap.Dig, to: 0 }); h.pass(0.2); own++; }
    while (h.rite.under.has(2) && other < 50) { h.ask(3, { k: "heap", a: Heap.Dig, to: 2 }); h.pass(0.2); other++; }
    expect(own).toBe(DIGS);
    expect(other).toBe(Math.ceil(DIGS / 2));
    h.pass(15);
    expect(h.rite.pile.length).toBe(THINGS);
    expect(h.of("heap", Heap.Tidy).length).toBe(1);
  });
});

describe("dark hot pot", () => {
  const diner = (...ids: number[]) => {
    const heard: Array<[number, ToyEvent]> = [];
    const h = only(DINER, "pot", ids.map((i) => [i, 8, 3]), (f) => new DarkPot(f, (id, ev) => void heard.push([id, ev])));
    return { ...h, heard };
  };

  test("the pot stands on the mats, and out of everybody's way", () => {
    expect(standsIn(DINER)(Math.round(POT.x), Math.round(POT.y))).toBe(true);
    for (const n of INTERIORS.find((d) => d.id === DINER)!.npcs) expect(Math.hypot(n.x - POT.x, n.y - POT.y)).toBeGreaterThan(1.5);
    expect(Object.keys(MENU).length).toBe(FOODS);
  });

  test("everybody puts something in, everybody eats, and nobody hears what before the light", () => {
    const h = diner(1, 2);
    h.ask(1, { k: "pot", a: Pot.Dark });
    expect(h.heard.map(([id]) => id)).toEqual([1, 2]);
    for (let i = 0; i < EACH; i++) for (const id of [1, 2]) h.ask(id, { k: "pot", a: Pot.Put });
    for (const ev of h.of("pot", Pot.Put)) expect(ev.to).toBeUndefined();
    h.pass(3.5);
    expect(h.of("pot", Pot.Eat).length).toBe(1);
    for (let i = 0; i < EACH; i++) for (const id of [1, 2]) h.ask(id, { k: "pot", a: Pot.Bite });
    h.pass(3);
    const list = h.of("pot", Pot.Light)[0]!.list!;
    expect(list.length).toBe((REGULARS.length + EACH * 2) * 3);
    expect(list.filter((v, i) => i % 3 === 2 && v === 1).length).toBe(EACH);
    expect(h.rite.busy).toBe(false);
  });

  test("with nobody doing anything the light still comes back", () => {
    const h = diner(1);
    h.ask(1, { k: "pot", a: Pot.Dark });
    h.pass((PUT_MS + EAT_MS) / 1000 + 1);
    expect(h.of("pot", Pot.Light).length).toBe(1);
  });
});

describe("for sale", () => {
  const shop = (...people: Array<[number, number, number]>) => only(KOURINDOU, "price", people, (f) => new Auction(f));

  test("the stand is on the carpet, everybody has a use, and every voice is somebody", () => {
    expect(standsIn(KOURINDOU)(Math.round(STAND_AT.x), STAND_AT.y)).toBe(true);
    expect(REAL_CONFIG.playableSkins.map((s) => s.id).filter((id) => !USES[id])).toEqual([]);
    expect(WHO.length).toBe(VOICES);
  });

  test("Marisa's way out is round the shelves, and does not lead out", () => {
    const open = standsIn(KOURINDOU);
    for (let t = 0; t <= 1; t += 0.01) {
      const p = loot(t);
      expect([t, p, open(Math.round(p.x), Math.round(p.y))]).toEqual([t, p, true]);
    }
    expect(loot(1).x).toBeCloseTo(STAND_AT.x, 1);
  });

  test("alone one goes to Marisa, and is brought back", () => {
    const h = shop([1, 8, 5]);
    h.ask(1, { k: "price", a: Price.Up });
    h.pass(5);
    expect(h.of("price", Price.Label)[0]!.to).toBeGreaterThanOrEqual(100);
    h.pass(20);
    expect(h.of("price", Price.Sold)[0]).toMatchObject({ id: -1, to: 1 });
    h.pass(MARISA_MS / 1000 + 1);
    expect(h.of("price", Price.Free).at(-1)).toMatchObject({ id: 1, to: 1 });
    expect(h.rite.owned.size).toBe(0);
  });

  test("whoever says the most has them, and nobody bids against themselves", () => {
    const h = shop([1, 8, 5], [2, 6, 3], [3, 11, 3]);
    h.ask(1, { k: "price", a: Price.Up });
    h.pass(4.6);
    h.ask(2, { k: "price", a: Price.Bid });
    h.pass(0.4);
    h.ask(3, { k: "price", a: Price.Bid });
    h.pass(0.4);
    const was = h.rite.price;
    h.ask(3, { k: "price", a: Price.Bid });
    h.ask(1, { k: "price", a: Price.Bid });
    expect(h.rite.price).toBe(was);
    h.pass(9);
    expect(h.of("price", Price.Sold)[0]).toMatchObject({ id: 3, to: 1, tx: was });
    h.pass(OWNED_MS / 1000 + 1);
    expect(h.rite.owned.size).toBe(0);
  });

  test("one can always say no, and whoever loses their owner is free", () => {
    const h = shop([1, 8, 5], [2, 6, 3]);
    h.ask(1, { k: "price", a: Price.Up });
    h.ask(1, { k: "price", a: Price.Free });
    expect(h.rite.lot).toBe(0);
    h.ask(1, { k: "price", a: Price.Up });
    h.pass(4.6);
    h.ask(2, { k: "price", a: Price.Bid });
    h.pass(9);
    expect(h.rite.owned.get(1)?.by).toBe(2);
    h.rite.left(2, h.now());
    expect(h.rite.owned.size).toBe(0);
  });
});

test("the real campus passes all of it on", () => {
  const { join, pass } = real(700), a = join(), b = join();
  a.put(FROM, LANE_Y);
  b.put(PADS[3], LANE_Y);
  pass(0.2);
  b.say({ k: "vault", a: Vault.Sit });
  a.say({ k: "vault", a: Vault.Run });
  pass(2);
  expect(b.heard.filter((e) => e.k === "vault").map((e) => e.a)).toEqual([Vault.Sit, Vault.Run, Vault.Crash]);
  a.put(TUB.x, TUB.y - 2);
  a.say({ k: "fish", a: Fish.In });
  a.put(DRUM.x, DRUM.y);
  a.say({ k: "bon", a: Bon.Beat });
  pass(0.5);
  expect(a.heard.some((e) => e.k === "fish" && e.a === Fish.Tub)).toBe(true);
  expect(a.heard.some((e) => e.k === "bon" && e.a === Bon.Beat)).toBe(true);
});
