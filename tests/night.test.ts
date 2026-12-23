import { describe, expect, spyOn, test } from "bun:test";
import { mulberry32 } from "../src/client/interiorart/pixel";
import { arrival, Borders, Brink, Threat } from "../src/shared/brink";
import { Crowd } from "../src/shared/carrier";
import { Clonk, CLONK_SEC, DROP_SEC, FalseMoon, FEWEST, MOON_R, moonAt, moonUp, MOST, ROLL_SEC, WAY_HOME } from "../src/shared/clonk";
import { Duo, FOCUS, OVER, PairFlight, POST, runnerOf, WHIMS } from "../src/shared/duo";
import { moonNight } from "../src/shared/eaten";
import { hushNights } from "../src/shared/imperishable";
import { Instant, INSTANT_SEC, Instants, MOVES, nightNumber, PUZZLED_MS } from "../src/shared/instant";
import { clockWaits, Eleven, EndlessNight, GRIP_TAP, gripAfter, HANG_SEC, HANGERS, HOLDS, hourHand, TOWER } from "../src/shared/needle";
import type { ToyKind } from "../src/shared/toys";
import CONFIG from "../public/content/config.json";
import { campus, clockAt, grid, open } from "./campus";

const ask = (k: ToyKind, a = 0, to = 0, more = {}) => ({ k, x: 0, y: 0, a, to, ...more });
const skin = (id: string) => CONFIG.playableSkins.findIndex((s) => s.id === id);
const FAKE = clockAt(0, 22 * 60);
const REAL = clockAt(1, 23 * 60);

describe("Two as one", () => {
  const set = (looks: string[]) => {
    const h = campus([], looks.map((_, i) => [i + 1, POST.x, POST.y] as [number, number, number]));
    h.people.forEach((p, i) => (p.skinIdx = skin(looks[i]!)));
    const d = new PairFlight(h.field);
    let now = 0;
    const run = (sec: number) => {
      for (let t = 0; t < sec; t += 0.05) {
        now += 50;
        d.tick(0.05, now);
        // Hitched: their browsers keep them in it
        for (const p of h.people) if (d.riders.some((r) => r.id === p.id)) Object.assign(p, { x: d.x, y: d.y });
      }
    };
    for (const p of h.people) d.ask(p, ask("duo", Crowd.In), 0);
    run(3.6);
    return { h, d, run, want: (i: number, to: number) => d.ask(h.people[i]!, ask("duo", Crowd.Want, to), now), key: (i: number, on: boolean) => d.ask(h.people[i]!, ask("duo", Crowd.Act, on ? 1 : 0), now) };
  };

  test("the post stands where two can meet, and every whim is on the map", () => {
    expect(grid.isWalkable(POST.x, POST.y)).toBe(true);
    for (const w of WHIMS) expect([w.name, w.x > -37 && w.x < 44 && w.y > -25 && w.y < 24]).toEqual([w.name, true]);
  });

  test("whoever is human runs, whichever of them came first", () => {
    expect(runnerOf(["yukari", "reimu"])).toBe(1);
    expect(runnerOf(["reimu"])).toBe(0);
    expect(runnerOf(["yukari"])).toBe(-1);
    expect(runnerOf(["yukari", "remilia"])).toBe(0);
  });

  test("on the ground the human steers and walls are walls", () => {
    const g = set(["yukari", "reimu"]);
    g.want(0, 1);
    g.run(1);
    expect(Math.hypot(g.d.x - POST.x, g.d.y - POST.y)).toBeLessThan(0.1);
    for (let dir = 1; dir <= 8; dir++) {
      g.want(1, dir);
      g.run(1.2);
      expect(grid.isWalkable(g.d.x, g.d.y)).toBe(true);
    }
    expect(Math.hypot(g.d.x - POST.x, g.d.y - POST.y)).toBeGreaterThan(0.5);
  });

  test("while the key is held the youkai flies them over the water; let go, and they are in it", () => {
    const g = set(["reimu", "yukari"]);
    g.key(1, true); // not theirs to hold
    g.run(0.3);
    expect(g.h.said.at(-1)!.to! & FOCUS).toBe(0);
    g.key(0, true);
    g.want(0, 5);
    g.want(1, 1);
    g.run(2);
    expect(g.d.y).toBeGreaterThan(POST.y + 3);
    let wet = false;
    for (let i = 0; i < 200 && !wet; i++) {
      g.want(1, 8);
      g.run(0.1);
      wet = grid.isWater(g.d.x, g.d.y);
    }
    expect(wet).toBe(true);
    expect(g.h.of(Crowd.Pose).some((e) => e.to! & OVER && e.to! & FOCUS)).toBe(true);
    expect(g.h.of(Crowd.Over)).toEqual([]);
    g.key(0, false);
    g.run(0.6);
    expect(g.h.of(Crowd.Over).at(-1)!.to).toBe(Duo.Wet);
    expect(g.h.of(Crowd.Out)).toHaveLength(2);
    expect(g.d.riders).toHaveLength(0);
  });

  test("alone, the partner goes where the partner likes", () => {
    const g = set(["reimu"]);
    g.key(0, true);
    g.run(1);
    const w = WHIMS[g.d.whim]!;
    const before = Math.hypot(w.x - g.d.x, w.y - g.d.y);
    g.run(4);
    expect(Math.hypot(w.x - g.d.x, w.y - g.d.y)).toBeLessThan(before - 2);
  });

  test("a youkai alone is held up by a thumb that gets tired, and never quite over water without warning", () => {
    const g = set(["yukari"]);
    g.run(4);
    expect(g.h.of(Crowd.Pose).some((e) => e.to! & FOCUS)).toBe(true);
    g.run(6);
    const f = g.h.of(Crowd.Pose).map((e) => e.to! & FOCUS);
    expect(f.lastIndexOf(0)).toBeGreaterThan(f.indexOf(FOCUS));
  });
});

describe("The moment before", () => {
  test("something is coming, or it is going past", () => {
    expect(arrival(5, 0, -5, 0)!).toBeCloseTo(844, -1);
    expect(arrival(5, 0, 5, 0)).toBeNull();
    expect(arrival(5, 2, -5, 0)).toBeNull();
    expect(arrival(5, 0, -1, 0)).toBeNull();
  });

  test("is passed on once, and never as anything else", () => {
    const { field, said, people } = campus([], [[1, 0, -9]]);
    const b = new Borders(field);
    b.ask(people[0]!, ask("brink", Brink.Held, Threat.Basin), 0);
    b.ask(people[0]!, ask("brink", Brink.Held, Threat.Basin), 300);
    b.ask(people[0]!, ask("brink", 9, 0), 3000);
    b.ask(people[0]!, ask("brink", Brink.Held, 77), 3000);
    expect(said).toHaveLength(1);
    expect(said[0]).toMatchObject({ k: "brink", id: 1, a: Brink.Held, to: Threat.Basin });
  });
});

describe("The moon goes clonk", () => {
  test("only when it is a fake", () => {
    expect(moonUp(FAKE)).toBe(true);
    expect(moonUp(REAL)).toBe(false);
    expect(moonUp(clockAt(0, 12 * 60))).toBe(false);
    expect(moonUp(clockAt(1, 2 * 60))).toBe(true);
  });

  test("keeps every dent, and comes off in the end", () => {
    const { field, said, people } = campus([], Array.from({ length: 12 }, (_, i) => [i + 1, 12, 8] as [number, number, number]));
    const m = new FalseMoon(field);
    people.forEach((p, i) => m.ask(p, ask("clonk", Clonk.Hit), FAKE + i, i * 1000));
    const hits = said.filter((e) => e.a === Clonk.Hit);
    expect(hits.length).toBeGreaterThanOrEqual(FEWEST);
    expect(hits.length).toBeLessThanOrEqual(MOST);
    expect(new Set(hits.map((e) => `${e.tx},${e.ty}`)).size).toBe(hits.length);
    for (const e of hits) expect(Math.hypot(e.tx!, e.ty!)).toBeLessThan(80);
    expect(hits[0]!.at).toBeCloseTo(FAKE + CLONK_SEC, 1);
    const off = said.filter((e) => e.a === Clonk.Off);
    expect(off).toHaveLength(1);
    expect(off[0]!.at!).toBeGreaterThan(hits.at(-1)!.at!);
    // Whoever comes later sees the same moon, and the next one is new
    expect(m.greet(FAKE + 60)).toHaveLength(hits.length + 1);
    expect(m.greet(clockAt(3, 22 * 60))).toEqual([]);
  });

  test("rolls home by road, and stops there", () => {
    expect(moonAt(0).z).toBeGreaterThan(10);
    expect(moonAt(DROP_SEC).z).toBeCloseTo(0, 1);
    let last = moonAt(DROP_SEC);
    for (let s = DROP_SEC; s < DROP_SEC + ROLL_SEC; s += 0.1) {
      const m = moonAt(s);
      expect(Math.hypot(m.x - last.x, m.y - last.y)).toBeLessThan(0.6);
      expect([m.x, m.y, grid.isWalkable(m.x, m.y)]).toEqual([m.x, m.y, true]);
      last = m;
    }
    expect(moonAt(9999)).toMatchObject({ ...WAY_HOME.at(-1)!, home: true, vx: 0, vy: 0 });
    expect(MOON_R).toBeGreaterThan(1);
  });
});

describe("The instant nobody had", () => {
  const set = () => {
    const h = campus([["cirno", 3, -9], ["reimu", 5, -9], ["sakuya", 7, -9]], [[1, 4, -9], [2, 6, -9]]);
    return { h, i: new Instants(h.field), me: h.people[0]! };
  };

  test("is lent once a night, and only at night", () => {
    const { h, i, me } = set();
    expect(nightNumber(clockAt(0, 12 * 60))).toBeNull();
    expect(nightNumber(clockAt(1, 60))).toBe(nightNumber(clockAt(0, 22 * 60)));
    i.ask(me, ask("still", Instant.Begin), clockAt(0, 12 * 60), 0);
    expect(h.said).toEqual([]);
    i.ask(me, ask("still", Instant.Begin), FAKE, 0);
    i.ask(me, ask("still", Instant.End), FAKE, 100);
    i.ask(me, ask("still", Instant.Begin), FAKE + 9, 9000);
    expect(h.said.map((e) => e.a)).toEqual([Instant.Begin, Instant.End, Instant.Spent]);
    i.ask(me, ask("still", Instant.Begin), REAL, 99_000);
    expect(h.of(Instant.Begin)).toHaveLength(2);
  });

  test("nobody hears anything until it is over; then residents are there, and players are told", () => {
    const { h, i, me } = set();
    i.ask(me, ask("still", Instant.Begin), FAKE, 0);
    const to = { tx: 1, ty: -9 };
    expect(grid.isWalkable(1, -9)).toBe(true);
    i.ask(me, ask("still", Instant.Move, 100, to), FAKE, 10);
    i.ask(me, ask("still", Instant.Move, 2, { tx: 2, ty: -9 }), FAKE, 20);
    i.ask(me, ask("still", Instant.Move, 1, to), FAKE, 20); // not oneself
    i.ask(me, ask("still", Instant.Move, 101, { tx: 150, ty: 0 }), FAKE, 20); // not that far
    expect(h.said).toHaveLength(1);
    expect(h.npcs[0]!.x).toBe(3);
    i.ask(me, ask("still", Instant.End), FAKE, 5000);
    expect(h.npcs[0]).toMatchObject({ x: 1, y: -9 });
    expect(h.people[1]).toMatchObject({ x: 6, y: -9 });
    expect(h.of(Instant.Moved).map((e) => [e.id, e.tx, e.to])).toEqual([[100, 1, 0], [2, 2, 1]]);
    expect(h.of(Instant.End)[0]!.to).toBe(2);
    expect(h.lifted.has(100)).toBe(true);
    i.tick(5000 + PUZZLED_MS + 1);
    expect(h.lifted.size).toBe(0);
  });

  test("ends by itself, does not take more than a handful, and leaves riders alone", () => {
    const h = campus(Array.from({ length: 9 }, (_, n) => ["cirno", n, -9] as [string, number, number]), [[1, 4, -9]]);
    const i = new Instants(h.field);
    h.riding.add(100);
    i.ask(h.people[0]!, ask("still", Instant.Begin), FAKE, 0);
    for (let n = 0; n < 9; n++) i.ask(h.people[0]!, ask("still", Instant.Move, 100 + n, { tx: n, ty: -8 }), FAKE, n);
    i.tick((INSTANT_SEC + 4) * 1000);
    expect(h.of(Instant.Moved)).toHaveLength(MOVES - 1);
    expect(h.of(Instant.End)).toHaveLength(1);
  });
});

describe("Hanging on to eleven", () => {
  const set = (n: number, residents: Array<[string, number, number]> = []) => {
    const h = campus(residents, Array.from({ length: n }, (_, i) => [i + 1, TOWER.x, TOWER.y] as [number, number, number]));
    const e = new EndlessNight(h.field);
    let now = 0;
    const run = (sec: number) => {
      for (let t = 0; t < sec; t += 0.05) {
        now += 50;
        h.arrive();
        e.tick(0.05, now);
      }
    };
    for (const p of h.people) e.askAt(p, ask("needle", Crowd.In), REAL, 0);
    return { h, e, run };
  };
  const hour = (h: ReturnType<typeof campus>) => (h.of(Crowd.Pose).filter((e) => e.k === "needle").at(-1)!.to! & 511) / 20;

  test("needs a real moon and a late hour", () => {
    expect(clockWaits(REAL)).toBe(true);
    expect(clockWaits(FAKE)).toBe(false);
    expect(clockWaits(clockAt(1, 15 * 60))).toBe(false);
    for (let d = 0; d < 6; d++) for (let m = 0; m < 1440; m += 15) if (moonNight(clockAt(d, m)) === "fake") expect(clockWaits(clockAt(d, m))).toBe(false);
    hushNights(true);
    expect(clockWaits(REAL)).toBe(false);
    hushNights(false);
    expect(hourHand(REAL)).toBeCloseTo(11, 5);
    expect(grid.isWalkable(TOWER.x, TOWER.y)).toBe(true);
  });

  test("the night stops, and goes on with everything it owes", () => {
    const { h, e, run } = set(1);
    run(3.5);
    expect(h.said.filter((q) => q.k === "eleven").map((q) => q.a)).toEqual([Eleven.Stop]);
    expect(e.greet()).toHaveLength(1);
    run(20);
    expect(hour(h)).toBeCloseTo(11, 1);
    e.ask(h.people[0]!, ask("needle", Crowd.Out), 0);
    run(0.2);
    const go = h.said.filter((q) => q.k === "eleven" && q.a === Eleven.Go);
    expect(go).toHaveLength(1);
    expect(go[0]!.to).toBeGreaterThan(18);
    expect(go[0]!.to).toBeLessThan(23);
    expect(e.greet()).toEqual([]);
    const out = h.of(Crowd.Out)[0]!;
    expect(grid.isWalkable(out.tx!, out.ty!)).toBe(true);
  });

  test("three hold it, five are too many", () => {
    const a = set(HOLDS);
    a.run(12);
    expect(hour(a.h)).toBeCloseTo(11, 1);
    const b = set(5);
    b.run(12);
    expect(hour(b.h)).toBeLessThan(10.1);
    const c = set(HANGERS + 1);
    c.run(12);
    expect(c.e.riders).toHaveLength(HANGERS);
    expect(hour(c.h)).toBeGreaterThan(7);
  });

  test("somebody comes to end it, and at the very latest it ends itself", () => {
    const { h, run } = set(2, [["cirno", TOWER.x + 2, TOWER.y - 1]]);
    run(12);
    expect(h.of(Crowd.In).some((e) => e.id === 100)).toBe(true);
    const pulls = () => h.of(Crowd.Pose).filter((e) => e.k === "needle").map((e) => e.to! >> 9);
    run(HANG_SEC);
    expect([...new Set(pulls())]).toEqual([0, 1, 2]);
    expect(h.lifted.size).toBe(0);
    expect(h.said.filter((q) => q.k === "eleven")).toHaveLength(2);
  });

  test("a grip goes by itself, faster with somebody on one's ankles, and tapping keeps it", () => {
    const hang = (taps: number, pull: number, n: number) => {
      let grip = 100, t = 0;
      for (; grip > 0 && t < HANG_SEC; t += 0.05) {
        grip = gripAfter(grip, 0.05, pull, n, t);
        if (Math.floor(t * taps) !== Math.floor((t - 0.05) * taps)) grip = Math.min(100, grip + GRIP_TAP);
      }
      return t;
    };
    expect(hang(0, 0, 1)).toBeGreaterThan(30);
    expect(hang(0, 1, 1)).toBeLessThan(12);
    expect(hang(0, 1, 3)).toBeGreaterThan(hang(0, 1, 1));
    expect(hang(4, 1, 1)).toBeGreaterThan(60);
    // Both hands: even the determined tire in the end
    expect(hang(4, 2, 1)).toBeLessThan(60);
  });
});

describe("In the real campus", () => {
  test("everybody hears the moon, and whoever comes later sees the dent", () => {
    const { join, pass } = open(22 * 60 + 40);
    // The first night has a false moon, so nobody holds anything
    pass(0.2);
    const a = join(), far = join();
    pass(0.2);
    a.put(TOWER.x, TOWER.y);
    far.put(30, -10);
    a.say({ k: "needle", a: Crowd.In });
    pass(0.4);
    expect(a.heard.some((e) => e.k === "needle")).toBe(false);
    a.put(12, 8);
    a.say({ k: "clonk", a: Clonk.Hit });
    pass(0.4);
    expect(far.heard.filter((e) => e.k === "clonk")).toHaveLength(1);
    const late = join();
    pass(0.3);
    expect(late.heard.filter((e) => e.k === "clonk" && e.a === Clonk.Dent)).toHaveLength(1);
  });

  test("somebody hanging from the clock stops the night for the other end of campus", () => {
    const { join, pass } = open(22 * 60 + 40);
    pass(960);
    const a = join(), far = join();
    pass(0.2);
    a.put(TOWER.x, TOWER.y);
    far.put(30, -10);
    a.say({ k: "needle", a: Crowd.In });
    pass(4);
    expect(far.heard.filter((e) => e.k === "eleven").map((e) => e.a)).toEqual([Eleven.Stop]);
    a.say({ k: "needle", a: Crowd.Out });
    pass(0.4);
    expect(far.heard.filter((e) => e.k === "eleven").map((e) => e.a)).toEqual([Eleven.Stop, Eleven.Go]);
  });

  test.each([true, false])("an instant moves a resident (with a post: %p), and they go back to what they did", (posted) => {
    // The same people about the same business every time: somebody who strikes up a talk just then is not moved, and rightly
    const dice = spyOn(Math, "random").mockImplementation(mulberry32(5));
    const { room, join, pass } = open(20 * 60);
    pass(0.2);
    const a = join();
    pass(0.2);
    const who = [...room.npcSystem.npcs.values()].find((n) => n.stationary === posted && room.npcSystem.canRide(n) && (!posted || n.charId === "cirno"))!;
    const home = { x: who.x, y: who.y };
    const to = [[2, 0], [-2, 0], [0, 2], [0, -2], [3, 0], [-3, 0]].map(([x, y]) => ({ tx: Math.round(who.x) + x!, ty: Math.round(who.y) + y! })).find((p) => grid.isWalkable(p.tx, p.ty))!;
    a.put(to.tx, to.ty);
    a.say({ k: "still", a: Instant.Begin });
    pass(0.2);
    a.say({ k: "still", a: Instant.Move, to: who.id, ...to });
    pass(0.1);
    a.say({ k: "still", a: Instant.End });
    pass(0.2);
    expect(a.heard.filter((e) => e.k === "still" && e.a === Instant.Moved).map((e) => e.id)).toEqual([who.id]);
    expect([Math.round(who.x), Math.round(who.y)]).toEqual([to.tx, to.ty]);
    expect(a.heard.filter((e) => e.k === "still" && e.a === Instant.End)).toHaveLength(1);
    pass(60);
    if (who.stationary) expect(Math.hypot(who.x - home.x, who.y - home.y)).toBeLessThan(0.03);
    else expect(room.npcSystem.carried.has(who.id)).toBe(false);
    dice.mockRestore();
  });
});
