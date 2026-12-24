import { describe, expect, test } from "bun:test";
import { type Best, GATES, ghostAt, readRival, splitsOf } from "../src/client/circuit";
import { ActKind, decodeLap, decodeLetter, encodeLap, encodeLetter, type Letter, letterAt, letterMs, LETTER_SEC, LETTER_STEP } from "../src/shared/keepsake";
import { Bean, BEAN_STAND, BOX, bulk, FULL, IMP_SEC, IMPS, impAt, ONI_HOME, ONI_ID, Setsubun, SLEEP_SEC, STAND_REACH, THROW_MS } from "../src/shared/setsubun";
import { isCarrier } from "../src/shared/carrier";
import { hushNights } from "../src/shared/imperishable";
import { benchOf } from "../src/shared/strays";
import { CRANE_REACH, CRANE_TABLE } from "../src/shared/toys";
import { Season, seasonOn } from "../src/shared/season";
import { campus, clockAt, grid, open } from "./campus";

/** Round the lake through these gates at so many tiles a second, setting off from a little way back. */
function lapOf(order: number[], pace: number): Best {
  const stops = [...order, order[0]!].map((i) => GATES[i]!);
  const path: number[] = [];
  let ms = 0;
  for (let i = 0; i + 1 < stops.length; i++) {
    const a = stops[i]!, b = stops[i + 1]!, steps = Math.round((Math.hypot(b.x - a.x, b.y - a.y) / pace) * 10);
    for (let k = 0; k < steps; k++, ms += 100) path.push(Math.round((a.x + ((b.x - a.x) * k) / steps) * 10), Math.round((a.y + ((b.y - a.y) * k) / steps) * 10));
  }
  return { ms, path };
}
/** The clock stops a gate's width before the gate. */
const timed = (b: Best, pace: number): Best => ({ ...b, ms: Math.round(b.ms - (2.4 / pace) * 1000) });

describe("A lap in a link", () => {
  const me = { name: "Hana 花", skin: 3, ride: 2, kit: 41 };

  test("arrives with its ghost where it was, and a link short enough to paste", () => {
    for (const pace of [4, 9, 16]) {
      const best = timed(lapOf([0, 1, 2, 3], pace), pace);
      const code = encodeLap({ ...me, ...best });
      expect(code.length).toBeLessThan(1000);
      const back = readRival(code)!;
      expect({ name: back.name, skin: back.skin, ride: back.ride, kit: back.kit, ms: back.ms }).toEqual({ ...me, ms: best.ms });
      for (let ms = 0; ms < best.ms - 300; ms += 370) {
        const p = ghostAt(best, ms)!, q = ghostAt(back, ms)!;
        expect(Math.hypot(p.x - q.x, p.y - q.y)).toBeLessThan(0.3 + pace * 0.06);
      }
      expect(back.splits.length).toBe(4);
      expect([...back.splits].sort((a, b) => a - b)).toEqual(back.splits);
    }
  });

  test("either way round, but not across the middle, and not faster than it was", () => {
    const pace = 9;
    expect(splitsOf(timed(lapOf([0, 3, 2, 1], pace), pace))).not.toBeNull();
    expect(splitsOf(timed(lapOf([0, 2, 1, 3], pace), pace))).toBeNull();
    expect(splitsOf(timed(lapOf([0, 1], pace), pace))).toBeNull();
    const honest = timed(lapOf([0, 1, 2, 3], pace), pace);
    expect(splitsOf({ ...honest, ms: honest.ms - 2000 })).toBeNull();
    expect(readRival(encodeLap({ ...me, ...honest, ms: honest.ms - 2000 }))).toBeNull();
  });

  test("a mangled one is nobody", () => {
    const code = encodeLap({ ...me, ...timed(lapOf([0, 1, 2, 3], 9), 9) });
    for (const bad of ["", "x", code.slice(0, -3), `${code}A`, code.replace(/.$/, (c) => (c === "A" ? "B" : "A")), "<img>", "A".repeat(9000)]) expect(decodeLap(bad)).toBeNull();
    // The last letter has bits to spare. Every other one matters
    for (let i = 0; i < code.length - 1; i++) expect(decodeLap(`${code.slice(0, i)}${code[i] === "Q" ? "R" : "Q"}${code.slice(i + 1)}`)).toBeNull();
  });
});

describe("A letter by paper crane", () => {
  const samples = (LETTER_SEC * 1000) / LETTER_STEP + 1;
  const letter: Letter = {
    name: "Hana", skin: 7,
    path: Array.from({ length: samples }, (_, i) => [Math.round(Math.sin(i / 5) * 30), i * 2, i === 20 ? 25 : 0]).flat(),
    acts: [{ at: 12, kind: ActKind.Say, a: 0, text: "Hello! お元気?" }, { at: 40, kind: ActKind.Sig, a: 201, text: "" }],
  };

  test("says and does what was said and done", () => {
    const code = encodeLetter(letter);
    expect(code.length).toBeLessThan(500);
    expect(decodeLetter(code)).toEqual(letter);
    expect(letterMs(letter)).toBe(LETTER_SEC * 1000);
    expect(letterAt(letter, 0)).toEqual({ x: 0, y: 0, z: 0 });
    expect(letterAt(letter, 20 * LETTER_STEP).z).toBe(100);
    expect(letterAt(letter, 1e9).y).toBe(((samples - 1) * 2) / 10);
  });

  test("is not a way to write an essay, or to stand on somebody from the far side of the map", () => {
    const long = decodeLetter(encodeLetter({ ...letter, name: "N".repeat(500), acts: Array.from({ length: 40 }, () => ({ at: 1, kind: ActKind.Say, a: 0, text: "word ".repeat(100) })) }))!;
    expect([long.name.length <= 40, long.acts.length, long.acts.every((a) => a.text.length <= 72)]).toEqual([true, 6, true]);
    expect(decodeLetter(encodeLetter({ ...letter, path: [0, 0, 0, 3000, 0, 0] }))).toBeNull();
    expect(decodeLetter(encodeLetter({ ...letter, path: [] }))).toBeNull();
    expect(decodeLetter(encodeLap({ name: "x", skin: 1, ride: 1, kit: 0, ms: 9000, path: [0, 0, 1, 1] }))).toBeNull();
  });

  test("one step long, it still stands somewhere", () => {
    const one = { ...letter, path: [0, 0, 0], acts: [] };
    expect(letterAt(decodeLetter(encodeLetter(one))!, 500)).toEqual({ x: 0, y: 0, z: 0 });
  });
});

describe("Setsubun", () => {
  const ask = (a: Bean, to = 0) => ({ k: "bean" as const, x: 0, y: 0, a, to });
  const day = clockAt(0, 10 * 60);
  const party = (residents: Array<[string, number, number]> = []) => {
    const h = campus(residents, [[1, BEAN_STAND.x, BEAN_STAND.y]]);
    let on = true;
    const s = new Setsubun(h.field, () => on);
    let now = 1000;
    const run = (sec: number) => { for (const end = now + sec * 1000; now < end; now += 50) s.tick(0.05, day + now / 1000, now); };
    const asks = (a: Bean, to = 0) => s.ask(h.people[0]!, ask(a, to), day + now / 1000, now);
    run(0.1);
    return { h, s, run, asks, stop: () => void (on = false), clock: () => day + now / 1000 };
  };

  test("is three days in February, and none of New Year's business", () => {
    expect([[2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [1, 2], [12, 31]].map(([m, d]) => seasonOn(m!, d!))).toEqual([Season.None, Season.Setsubun, Season.Setsubun, Season.Setsubun, Season.None, Season.NewYear, Season.NewYear]);
  });

  test("there is somewhere to stand, and she is nobody else", () => {
    for (const p of [BEAN_STAND, ONI_HOME, CRANE_TABLE]) expect([p, grid.isWalkable(p.x, p.y)]).toEqual([p, true]);
    expect([isCarrier(ONI_ID), benchOf(ONI_ID)]).toEqual([false, -1]);
    expect(Math.hypot(BEAN_STAND.x - CRANE_TABLE.x, BEAN_STAND.y - CRANE_TABLE.y)).toBeGreaterThan(STAND_REACH + CRANE_REACH);
  });

  test("no beans without a box, and a box has a bottom", () => {
    const { h, run, asks, s } = party();
    asks(Bean.Throw, 1);
    expect(h.of(Bean.Throw).length).toBe(0);
    asks(Bean.Box);
    asks(Bean.Box);
    expect(h.of(Bean.Box).length).toBe(1);
    // Straight down, where there is nobody
    for (let i = 0; i < BOX + 5; i++) {
      asks(Bean.Throw, 5);
      asks(Bean.Throw, 5);
      run(THROW_MS / 1000 + 0.05);
    }
    expect([h.of(Bean.Throw).length, s.boxes.size]).toEqual([BOX, 0]);
    asks(Bean.Box);
    expect(s.boxes.get(1)).toBe(BOX);
  });

  /** At her, until she has had enough. */
  const feast = (p: ReturnType<typeof party>) => {
    for (let i = 0; i < 400 && p.h.of(Bean.Full).length === 0; i++) {
      const w = p.h.people[0]!;
      Object.assign(w, BEAN_STAND);
      p.asks(Bean.Box);
      const dx = p.s.x - w.x, dy = p.s.y - w.y;
      p.asks(Bean.Throw, (Math.round((Math.atan2(dx, dy) / (Math.PI * 2)) * 8 + 8) % 8) + 1);
      p.run(THROW_MS / 1000 + 0.05);
    }
  };

  test("she comes to be fed, gets bigger, and one person alone can fill her", () => {
    const p = party([["reimu", -30, -9]]);
    feast(p);
    expect(p.h.of(Bean.Full).length).toBeGreaterThan(0);
    const sizes = p.h.of(Bean.Oni).map((e) => e.to!);
    expect(Math.max(...sizes)).toBe(FULL - 1);
    expect(bulk(FULL)).toBeGreaterThan(3);
    expect(p.h.of(Bean.Throw).some((e) => e.id === 100)).toBe(true);
    for (const e of p.h.of(Bean.Oni)) expect(grid.isWalkable(Math.round(e.x), Math.round(e.y))).toBe(true);
  });

  test("eight of her can be caught, once each, by whoever is there", () => {
    const p = party();
    feast(p);
    const f = p.h.of(Bean.Full)[0]!;
    p.asks(Bean.Catch, 0);
    expect(p.h.of(Bean.Catch).length).toBe(0);
    p.run(SLEEP_SEC + 2);
    const w = p.h.people[0]!;
    Object.assign(w, { x: f.x + 30, y: f.y });
    p.asks(Bean.Catch, 0);
    expect(p.h.of(Bean.Catch).length).toBe(0);
    for (let i = 0; i < IMPS; i++) {
      Object.assign(w, impAt(f.x, f.y, f.to!, i, p.clock() - f.at! - SLEEP_SEC));
      p.asks(Bean.Catch, i);
      p.asks(Bean.Catch, i);
    }
    expect(p.h.of(Bean.Catch).map((e) => e.tx)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    p.run(1);
    expect(p.h.of(Bean.Over).length).toBeGreaterThan(0);
    expect(p.s.eaten).toBeLessThan(3);
  });

  test("uncaught, they put themselves back together; and when it is over it is over", () => {
    const p = party();
    feast(p);
    p.run(SLEEP_SEC + IMP_SEC + 2);
    expect(p.h.of(Bean.Over).length).toBeGreaterThan(0);
    p.asks(Bean.Box);
    p.stop();
    p.run(0.2);
    expect(p.s.boxes.size).toBe(0);
    const said = p.h.said.length;
    p.asks(Bean.Box);
    p.run(5);
    expect([p.h.said.length, p.s.greet()]).toEqual([said, []]);
  });

  test("on the real campus, on the real day, and not on any other", () => {
    for (const [season, heard] of [[Season.Setsubun, true], [Season.None, false], [Season.NewYear, false]] as const) {
      const c = open(10 * 60);
      c.room.season = () => season;
      const w = c.join();
      w.put(BEAN_STAND.x, BEAN_STAND.y);
      c.pass(3);
      w.say({ k: "bean", a: Bean.Box, x: BEAN_STAND.x, y: BEAN_STAND.y });
      c.pass(1);
      const got = [...w.heard, ...w.s.events.map((e) => JSON.parse(e))].filter((e) => e.k === "bean");
      expect([season, got.length > 0]).toEqual([season, heard]);
    }
    hushNights(false);
  });
});
