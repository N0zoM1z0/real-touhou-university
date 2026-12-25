import { describe, expect, test } from "bun:test";
import { Crowd } from "../src/shared/carrier";
import { along, Did, gaugeOf, HALF, LONG, LongScroll, LOOK_MS, onPaper, Phase, readGauge, WAY } from "../src/shared/scroll";
import { CLASSROOM, LONG_ONE } from "../src/shared/terakoya";
import { campus, clockAt, grid, open } from "./campus";

function rolling(residents: Array<[string, number, number]>, people: Array<[number, number, number]>, quiet = () => true) {
  const h = campus(residents, people), s = new LongScroll(h.field, quiet);
  let now = 10_000;
  const pass = (sec: number) => {
    for (let t = 0; t < sec; t += 0.066) {
      s.tick(0.066, (now += 66));
      // Whoever is in it goes where it goes
      for (const r of s.riders) if (!r.resident) Object.assign(h.people.find((p) => p.id === r.id)!, { x: s.x, y: s.y });
    }
  };
  return { h, s, pass, loose: () => s.loose(now), hour: (sec: number) => s.hour(sec, now), ask: (i: number, a: number, to = 0) => s.ask(h.people[i]!, { k: "scroll", x: 0, y: 0, a, to }, now), until: (p: Phase) => { for (let i = 0; i < 900 && s.phase !== p; i++) pass(0.07); } };
}

describe("The scroll that would not stop", () => {
  test("there is a street under all of it", () => {
    for (let s = 1; s <= LONG; s += 0.5) {
      const p = along(s);
      expect([s, grid.isWalkable(Math.round(p.x), Math.round(p.y))]).toEqual([s, true]);
      // At a corner it is a little further along, or a little less
      expect(Math.abs(onPaper(p.x, p.y, LONG) - s)).toBeLessThan(HALF + 0.01);
    }
    expect(along(LONG)).toMatchObject(WAY.at(-1)!);
    expect(onPaper(WAY[2].x + HALF + 0.2, 0, LONG)).toBe(-1);
    expect(readGauge(gaugeOf(17.25, Phase.Back))).toEqual({ s: 17.25, phase: Phase.Back });
  });

  test("out, a look, and back with whoever is on it", () => {
    const r = rolling([["cirno", 0, 2], ["chen", 3, 2]], [[1, 0, 5], [2, 6, 6]]);
    expect(r.loose()).toBe(true);
    expect(r.loose()).toBe(false);
    r.until(Phase.Look);
    expect(r.h.of(Crowd.Act).filter((e) => e.to === Did.Bump).map((e) => e.id).sort()).toEqual([1, 100]);
    r.pass(LOOK_MS / 1000 + 0.2);
    expect(r.s.phase).toBe(Phase.Back);
    r.pass(5.5);
    expect(r.s.riders.map((q) => q.id).sort((a, b) => a - b)).toEqual([1, 100]);
    r.pass(20);
    expect(r.s.busy).toBe(false);
    expect(r.h.lifted.size).toBe(0);
    const out = r.h.of(Crowd.Out);
    expect(out.map((e) => e.id).sort((a, b) => a - b)).toEqual([1, 100]);
    for (const e of out) expect(grid.isWalkable(e.tx!, e.ty!)).toBe(true);
    expect(r.h.of(Crowd.Over)).toMatchObject([{ to: 1, tx: 2 }]);
    // It has to be dusted first
    expect(r.loose()).toBe(false);
  });

  test("anybody at the far end may begin to wind; nobody can ask to be rolled in", () => {
    const r = rolling([], [[1, 0, 14.5], [2, 5, 5]]);
    r.loose();
    r.ask(0, Crowd.In);
    r.until(Phase.Look);
    r.pass(3);
    r.ask(1, Crowd.Act);
    expect(r.s.phase).toBe(Phase.Look);
    r.ask(0, Crowd.Act);
    expect(r.s.phase).toBe(Phase.Back);
    expect(r.h.of(Crowd.Act).at(-1)).toMatchObject({ id: 1, to: Did.Wind });
  });

  test("one may get out half way, and it goes on without anybody", () => {
    const r = rolling([], [[1, 0, 10]]);
    r.loose();
    r.until(Phase.Back);
    r.pass(3);
    expect(r.s.riders).toHaveLength(1);
    r.ask(0, Crowd.Out);
    r.h.people[0]!.x = 9;
    r.pass(25);
    expect(r.s.busy).toBe(false);
  });

  test("not while something larger is on, and whoever rides something is left alone", () => {
    expect(rolling([], [[1, 0, 0]], () => false).loose()).toBe(false);
    const r = rolling([], [[1, 0, 10]]);
    r.h.riding.add(1);
    r.loose();
    r.pass(60);
    expect(r.h.of(Crowd.Out)).toHaveLength(0);
  });

  test("it is taken out of the rack indoors, and everybody outside hears", () => {
    const h = open(1000), me = h.join(), you = h.join();
    you.put(8, -15);
    me.send({ t: "hello", name: "Hana", roomId: CLASSROOM, x: LONG_ONE.x + 1, y: LONG_ONE.y - 1, vw: 20, vh: 20 });
    h.pass(0.2);
    me.say({ k: "scroll", a: Crowd.Act });
    h.pass(1);
    expect(me.heard.some((e) => e.k === "scroll" && e.to === Did.Loose)).toBe(true);
    expect(you.heard.some((e) => e.k === "scroll" && e.a === Crowd.Pose)).toBe(true);
    // Whoever stays at the door goes on hearing of it when the roll is over the bridge
    h.pass(8);
    you.heard.length = 0;
    h.pass(1);
    expect(you.heard.filter((e) => e.k === "scroll" && e.a === Crowd.Pose).length).toBeGreaterThan(3);
  });

  test("it is aired once a day, in the afternoon, if anybody is about", () => {
    const r = rolling([], [[1, 8, -16]]);
    r.hour(clockAt(1, 700));
    expect(r.s.busy).toBe(false);
    r.hour(clockAt(1, 825));
    expect(r.s.busy).toBe(true);
    r.pass(160);
    r.hour(clockAt(1, 850));
    expect(r.s.busy).toBe(false);
    r.h.people.length = 0;
    r.hour(clockAt(2, 825));
    expect(r.s.busy).toBe(false);
  });
});
