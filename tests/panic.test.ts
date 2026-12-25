import { describe, expect, test } from "bun:test";
import { DEEDS } from "../src/client/mischief_text";
import { DAY_MINUTES } from "../src/shared/campus_clock";
import { CORD_MS, CUP_MS, NEEDED, Oversleeping, Panic, Part, PATIENCE_SEC, READ_SEC, stopsAt } from "../src/shared/panic";
import { campus, clockAt, grid, open } from "./campus";

const MORNING = clockAt(1, stopsAt(1) + 1);

function set(quiet = () => true) {
  const c = campus([["cirno", -24, -7], ["reimu", 30, 20]], [[1, -10, -8], [2, -9, -8]]), p = new Oversleeping(c.field, quiet);
  let now = 80_000, clock = MORNING;
  const pass = (sec: number) => { for (let t = 0; t < sec; t += 0.066) p.tick((clock += 0.066), (now += 66)); };
  const places = () => c.of(Panic.Here).slice(-5);
  const at = (id: number, part: Part) => {
    const s = places()[part]!, who = c.people.find((q) => q.id === id)!;
    Object.assign(who, { x: s.x + 1, y: s.y });
    p.ask(who, { k: "panic", x: 0, y: 0, a: Panic.Work, to: part }, clock, now);
  };
  const wait = (ms: number) => void (now += ms);
  const work = (id: number, part: Part, gap = 900) => { for (let i = 0; i < NEEDED[part as 0]; i++) { at(id, part); wait(gap); } };
  return { ...c, p, pass, at, wait, work, places, stop: (id: number) => p.ask(c.people.find((q) => q.id === id)!, { k: "panic", x: 0, y: 0, a: Panic.Stop }, clock, now) };
}

describe("the morning nobody woke Yukari", () => {
  test("everything stops once a day, with five things lying where one can get at them", () => {
    const c = set();
    c.pass(1);
    expect(c.of(Panic.Stop).length).toBe(1);
    const five = c.places();
    expect(five.map((e) => e.to)).toEqual([0, 1, 2, 3, 4]);
    for (const [i, s] of five.entries()) {
      expect(grid.isWalkable(s.x, s.y)).toBe(true);
      for (const o of five.slice(i + 1)) expect(Math.hypot(o.x - s.x, o.y - s.y)).toBeGreaterThan(3);
    }
    expect(c.lifted.size).toBe(2);
    expect(c.npcs[1]).toMatchObject({ x: five[3]!.x, y: five[3]!.y });
  });

  test("not while the ground is busy, not for nobody, and not twice because somebody asks", () => {
    const c = set(() => false);
    c.pass(3);
    expect(c.said).toEqual([]);
    const d = set();
    d.stop(1);
    expect(d.of(Panic.Stop).length).toBe(1);
    d.p.emptied();
    d.stop(2);
    d.pass(3);
    expect(d.of(Panic.Stop).length).toBe(1);
  });

  test("ground, gravity, sun, tea: in that order, and each by hand", () => {
    const c = set();
    c.pass(1);
    c.at(1, Part.Ground);
    expect(c.of(Panic.Work).length).toBe(0);
    c.pass(READ_SEC);
    for (const part of [Part.Gravity, Part.Sun, Part.Reimu, Part.Kettle]) {
      c.wait(300);
      c.at(1, part);
    }
    expect(c.of(Panic.Early).map((e) => e.to)).toEqual([1, 2, 3, 4]);
    expect(c.of(Panic.Up).length).toBe(0);
    c.wait(300);
    for (const part of [Part.Ground, Part.Gravity, Part.Sun]) c.work(1, part);
    expect(c.of(Panic.Up).map((e) => e.to)).toEqual([0, 1, 2]);
    // Whoever has the tea is whoever may give it to her
    c.at(1, Part.Kettle);
    c.at(2, Part.Reimu);
    expect(c.of(Panic.Over).length).toBe(0);
    c.wait(300);
    c.at(1, Part.Reimu);
    expect(c.of(Panic.Over).map((e) => [e.id, e.to])).toEqual([[1, 4]]);
    expect(c.lifted.size).toBe(0);
    expect(c.p.greet()).toEqual([]);
  });

  test("the cord wants to be let back in, and tea gets cold", () => {
    const c = set();
    c.pass(1 + READ_SEC);
    c.work(1, Part.Ground);
    c.work(1, Part.Gravity);
    c.work(1, Part.Sun, CORD_MS[0] - 200);
    c.wait(1000);
    c.work(1, Part.Sun, CORD_MS[1] + 100);
    expect(c.p.running).toBe(2);
    c.work(1, Part.Sun);
    expect(c.p.running).toBe(3);
    c.at(1, Part.Kettle);
    c.wait(CUP_MS + 1);
    c.at(1, Part.Reimu);
    expect(c.of(Panic.Early).at(-1)!.to).toBe(Part.Reimu);
    expect(c.p.busy).toBe(true);
  });

  test("whatever nobody does is done in the end, and nobody is left in the dark", () => {
    const c = set();
    c.pass(READ_SEC + PATIENCE_SEC * 4 + 3);
    expect(c.of(Panic.Up).map((e) => [e.id, e.to])).toEqual([[0, 0], [0, 1], [0, 2], [0, 3]]);
    expect(c.of(Panic.Over)[0]!.to).toBe(0);
    expect(c.lifted.size).toBe(0);
  });

  test("somebody new is told how far it has got; an empty campus is awake", () => {
    const c = set();
    c.pass(1 + READ_SEC);
    c.work(1, Part.Ground);
    c.at(1, Part.Gravity);
    expect(c.p.greet().map((e) => e.a)).toEqual([Panic.Stop, ...Array(5).fill(Panic.Here), Panic.Up, Panic.Work]);
    c.p.emptied();
    expect(c.p.busy).toBe(false);
    expect(c.lifted.size).toBe(0);
  });

  test("not on the very first morning", () => {
    const o = open(stopsAt(0) - 3), a = o.join();
    a.put(-12, -8);
    o.pass(8);
    expect(a.heard.some((e) => e.k === "panic")).toBe(false);
  });

  test("on the real campus, for a real player, and everybody walks again afterwards", () => {
    const o = open(DAY_MINUTES + stopsAt(1) - 3), a = o.join();
    a.put(-12, -8);
    o.pass(5);
    const heard = (k: Panic) => a.heard.filter((e) => e.k === "panic" && e.a === k);
    expect(heard(Panic.Stop).length).toBe(1);
    const carried = (o.room as unknown as { npcSystem: { carried: Map<number, number> } }).npcSystem.carried;
    expect(carried.size).toBeGreaterThan(5);
    o.pass(READ_SEC);
    const g = heard(Panic.Here)[0]!;
    a.put(g.x + 1, g.y);
    for (let i = 0; i < NEEDED[0]; i++) {
      a.say({ k: "panic", a: Panic.Work, to: 0 });
      o.pass(0.4);
    }
    expect(heard(Panic.Up).map((e) => e.id)).toEqual([a.s.id]);
    o.pass(PATIENCE_SEC * 3 + 4);
    expect(heard(Panic.Over).length).toBe(1);
    expect(carried.size).toBeLessThan(5);
  });

  test("the paper has words for it", () => {
    for (const d of ["restart", "tooearly"] as const) expect(DEEDS).toContain(d);
  });
});
