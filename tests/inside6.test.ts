import { describe, expect, test } from "bun:test";
import { DEEDS } from "../src/client/mischief_text";
import { Back, Backdoor, DOOR_SEC, HANDS_SEC, INSIDE_SEC, itches } from "../src/shared/backdoor";
import { Knife, KNIVES, MOST_MS, PATIENCE_MS, pokes, RedKnives, WARY_MS } from "../src/shared/knife";
import { Dir } from "../src/shared/protocol";
import { campus, clockAt, grid, open } from "./campus";

function road(quiet = false) {
  const c = campus(quiet ? [] : [["cirno", -10, -8], ["meiling", 20, -8]], [[1, -14, -8], [2, -14, -7]]), k = new RedKnives(c.field);
  let now = 50_000;
  const pass = (sec: number) => { for (let t = 0; t < sec; t += 0.066) k.tick((now += 66)); };
  const who = (id: number) => c.people.find((p) => p.id === id)!;
  const ask = (id: number, a: Knife, to?: number, tx?: number) => k.ask(who(id), { k: "knife", x: 0, y: 0, a, to, tx }, now);
  /** Westward, over whatever is there. */
  const walk = (i: number, n: number) => { for (let s = 0; s < n / 0.2; s++) if (!k.stuck.has(100 + i)) { c.npcs[i]!.x -= 0.2; pass(0.07); } };
  return { ...c, k, pass, ask, who, walk, wait: (ms: number) => void (now += ms) };
}

describe("the red knife", () => {
  test("hangs on open ground", () => {
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) expect(grid.isWalkable(KNIVES.x + dx!, KNIVES.y + dy!)).toBe(true);
  });

  test("stops whoever walks over it, and lets them go in the end, and then not again for a while", () => {
    const c = road();
    c.ask(1, Knife.Stick);
    c.walk(0, 6);
    expect(c.of(Knife.Caught)).toHaveLength(1);
    expect(c.of(Knife.Caught)[0]).toMatchObject({ id: 100, to: 1, tx: Dir.Left });
    expect(c.lifted.has(100)).toBe(true);
    c.pass(PATIENCE_MS / 1000 + 0.3);
    expect(c.of(Knife.Free).map((e) => e.id)).toEqual([100]);
    expect(c.lifted.size).toBe(0);
    c.npcs[0]!.x = -13;
    c.walk(0, 2);
    expect(c.of(Knife.Caught)).toHaveLength(1);
    c.pass(WARY_MS / 1000);
    c.npcs[0]!.x = -12;
    c.walk(0, 3);
    expect(c.of(Knife.Caught)).toHaveLength(2);
  });

  test("a poke from behind is one step, from the side a quarter turn", () => {
    expect([pokes(Dir.Left, 1, 0.2), pokes(Dir.Left, 0.2, 1), pokes(Dir.Up, 0, -1), pokes(Dir.Up, -1, 0)]).toEqual(["step", "turn", "step", "turn"]);
    const c = road();
    c.ask(1, Knife.Stick);
    c.walk(0, 6);
    const s = c.k.stuck.get(100)!, x = s.x;
    Object.assign(c.who(2), { x: s.x + 1, y: s.y });
    c.ask(2, Knife.Step, 100);
    c.ask(2, Knife.Step, 100);
    expect(c.npcs[0]!.x).toBe(x - 1);
    Object.assign(c.who(2), { x: s.x, y: s.y + 1 });
    c.wait(400);
    c.ask(2, Knife.Step, 100);
    expect(c.of(Knife.Turn)[0]).toMatchObject({ id: 100, tx: Dir.Up });
  });

  test("however much one pokes, there is an end to it, and pulling it out is the end at once", () => {
    const c = road();
    c.ask(1, Knife.Stick);
    c.walk(0, 6);
    for (let t = 0; t < MOST_MS + 2000 && c.k.stuck.size > 0; t += 1000) {
      const s = c.k.stuck.get(100)!;
      Object.assign(c.who(2), { x: s.x + 1, y: s.y });
      c.ask(2, Knife.Step, 100);
      c.pass(1);
    }
    expect(c.k.stuck.size).toBe(0);
    c.pass(WARY_MS / 1000);
    c.npcs[0]!.x = -12;
    c.walk(0, 3);
    expect(c.k.stuck.size).toBe(1);
    Object.assign(c.who(2), { x: -13, y: -8 });
    c.ask(2, Knife.Pull, 1);
    expect([c.k.stuck.size, c.k.knives.size, c.lifted.size]).toEqual([0, 0, 0]);
  });

  test("a person says for themselves that they have crossed it; whoever put it there has to go away first", () => {
    const c = road(true);
    c.ask(1, Knife.Stick);
    c.ask(1, Knife.Caught, 1, Dir.Left);
    expect(c.k.stuck.size).toBe(0);
    c.ask(2, Knife.Caught, 1, Dir.Right);
    expect(c.k.stuck.get(2)).toMatchObject({ real: true, dir: Dir.Right });
    expect(c.k.greet().map((e) => e.a)).toEqual([Knife.Stick, Knife.Caught]);
    c.ask(2, Knife.Free);
    expect(c.k.stuck.size).toBe(0);
    Object.assign(c.who(1), { x: -17 });
    c.pass(0.1);
    Object.assign(c.who(1), { x: -14.4 });
    c.ask(1, Knife.Caught, 1, Dir.Right);
    expect(c.k.stuck.has(1)).toBe(true);
    c.k.left(1, 0);
    expect([c.k.stuck.size, c.k.knives.size]).toEqual([0, 0]);
    expect(c.k.greet()).toEqual([]);
  });
});

function back(residents: Array<[string, number, number]> = [["cirno", -12, -8], ["youmu", 36, 20], ["alice", 38, 21], ["aya", 39, 19]]) {
  const c = campus(residents, [[1, -14, -8], [2, -13, -8]]), d = new Backdoor(c.field);
  let now = 50_000;
  const pass = (sec: number) => { for (let t = 0; t < sec; t += 0.1) d.tick(0, (now += 100)); };
  const ask = (id: number, a: Back, to?: number) => d.ask(c.people.find((p) => p.id === id)!, { k: "back", x: 0, y: 0, a, to }, now);
  return { ...c, d, pass, ask, itch: () => d.itch(now), wait: (ms: number) => void (now += ms) };
}

describe("the door in somebody's back", () => {
  test("people who were somewhere else come out of it, until it is shut again", () => {
    const c = back();
    expect(c.itch()).toBe(true);
    expect(c.of(Back.On)).toHaveLength(1);
    c.pass(DOOR_SEC / 2);
    const out = c.of(Back.Out);
    expect(out.length).toBeGreaterThan(1);
    const at = c.field.at(c.d.wearer)!;
    for (const e of out) expect(Math.hypot(e.x - at.x, e.y - at.y)).toBeLessThan(2);
    c.pass(DOOR_SEC / 2 + INSIDE_SEC);
    expect(c.of(Back.Gone)).toHaveLength(1);
    expect([c.d.wearer, c.lifted.size, c.d.greet().length]).toEqual([0, 0, 0]);
  });

  test("whoever goes in comes out where the other has got to, and it is not to be taken off meanwhile", () => {
    const c = back([]);
    c.itch();
    const w = c.d.wearer, me = w === 1 ? 2 : 1, body = c.people.find((p) => p.id === w)!;
    c.ask(w, Back.In, w);
    expect(c.d.inside.size).toBe(0);
    c.ask(me, Back.In, w);
    expect(c.d.greet().map((e) => e.a)).toEqual([Back.On, Back.In]);
    c.ask(me, Back.Off, w);
    c.d.ask({ id: 3, skinIdx: 0, x: body.x, y: body.y }, { k: "back", x: 0, y: 0, a: Back.Off }, 90_000);
    expect(c.of(Back.Busy).map((e) => e.id)).toEqual([3]);
    Object.assign(body, { x: 6, y: -8 });
    c.pass(0.3);
    c.ask(me, Back.Out);
    const out = c.of(Back.Out)[0]!;
    expect(Math.hypot(out.x - 6, out.y + 8)).toBeLessThan(2);
    expect(grid.isWalkable(out.x, out.y)).toBe(true);
  });

  test("it comes off, and goes on to somebody else, or stops being a door", () => {
    const c = back([["cirno", -12, -8]]);
    c.itch();
    if (c.d.wearer === 100) {
      c.ask(1, Back.Off);
      c.ask(1, Back.Put, 2);
    }
    const w = c.d.wearer, me = w === 1 ? 2 : 1;
    c.wait(1000);
    c.ask(me, Back.Off, w);
    expect(c.of(Back.Off).at(-1)!.id).toBe(me);
    c.ask(w, Back.Put, me);
    expect(c.d.wearer).toBe(0);
    c.ask(me, Back.Put, 100);
    expect(c.d.wearer).toBe(100);
    c.wait(1000);
    c.ask(me, Back.Off, 100);
    c.pass(HANDS_SEC + 0.5);
    expect(c.of(Back.Gone)).toHaveLength(1);
  });

  test("nobody stays in there: not for long, and not when the back goes home", () => {
    const c = back([]);
    c.itch();
    const w = c.d.wearer, me = w === 1 ? 2 : 1;
    c.ask(me, Back.In, w);
    c.pass(INSIDE_SEC + 0.3);
    expect(c.of(Back.Out).map((e) => e.id)).toEqual([me]);
    c.ask(me, Back.In, w);
    c.d.left(w, 0);
    expect(c.of(Back.Out)).toHaveLength(2);
    expect(c.d.greet()).toEqual([]);
  });

  test("on the real campus, for a real player, three times a day", () => {
    const o = open(itches(0)[0]! - 2), a = o.join();
    a.put(-14, -12);
    o.pass(40);
    const heard = (k: Back) => a.heard.filter((e) => e.k === "back" && e.a === k);
    expect(heard(Back.On)).toHaveLength(1);
    expect(heard(Back.In).length + heard(Back.Out).length).toBeGreaterThan(0);
    o.pass(DOOR_SEC + INSIDE_SEC);
    expect(heard(Back.Gone)).toHaveLength(1);
  });

  test("the paper has words for both", () => {
    for (const d of ["poked", "backdoor", "ajar"] as const) expect(DEEDS).toContain(d);
  });
});
