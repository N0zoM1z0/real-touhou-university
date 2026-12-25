import { describe, expect, test } from "bun:test";
import { DEEDS } from "../src/client/mischief_text";
import { After, BOW_MS, DANCE_SEC, ENDS, How, KNOWS, Manners, MIDDLE, PARSEE, PLANK_REACH, QUEUES, SHOVE_REACH, WALK_MS } from "../src/shared/after";
import { BANKS } from "../src/shared/ferry";
import { campus, grid, open } from "./campus";

const [S, N] = ENDS;

describe("one plank, two people", () => {
  function set(players: Array<[number, number, number]> = [[1, S.x, S.y]], residents: Array<[string, number, number]> = [["cirno", N.x + 1, N.y + 3], ["meiling", N.x, N.y + 9], ["reimu", S.x, S.y - 9]]) {
    const c = campus(residents, players), q = new Manners(c.field);
    let now = 50_000;
    const pass = (ms: number, each?: () => void) => { for (let t = 0; t < ms; t += 33) { q.tick((now += 33)); c.arrive(); each?.(); } };
    const ask = (id: number, a: After, to?: number) => q.ask(c.people.find((p) => p.id === id)!, { k: "after", x: 0, y: 0, a, to }, now);
    /** On, and nose to nose. */
    const meet = () => { pass(1500); ask(1, After.On); pass(WALK_MS * 2 + 1200); };
    /** Left, right, left, right. */
    const dance = (n: number, ms: number, first = 0) => { for (let i = 0; i < n; i++) { ask(1, After.Step, (i + first) % 2 ? 0 : 2); pass(ms); } };
    return { ...c, q, pass, ask, meet, dance };
  }

  test("somebody always comes the other way", () => {
    const c = set();
    c.meet();
    expect(c.of(After.On).map((e) => [e.id, e.to])).toEqual([[1, 0], [100, 1]]);
    expect(c.q.on.map((w) => w?.id)).toEqual([1, 100]);
    expect([...c.lifted]).toEqual([100]);
  });

  test("they step aside the same way, every time, and sooner and sooner", () => {
    const c = set();
    c.meet();
    c.dance(8, 700);
    c.ask(1, After.Step, 2);
    c.pass(300);
    const steps = c.of(After.Step);
    expect(steps.length).toBeGreaterThanOrEqual(14);
    expect(c.of(After.Past)).toEqual([]);
    c.ask(1, After.Past);
    expect(c.of(After.Past)).toEqual([]);
    expect(c.q.on[0]!.side).toBe(c.q.on[1]!.side);
  });

  test("miss a beat, and there is room", () => {
    const c = set();
    c.meet();
    c.dance(KNOWS + 1, 600);
    c.pass(200);
    expect(c.of(After.Step).at(-1)).toMatchObject({ id: 100, tx: 1 });
    c.ask(1, After.Past);
    expect(c.of(After.Past)[0]).toMatchObject({ id: 1, tx: How.Slipped });
    c.pass(3000);
    expect(c.lifted.size).toBe(0);
    expect(c.npcs[0]).toMatchObject({ x: S.x, y: S.y });
  });

  test("but not for long: they notice, and are sorry", () => {
    const c = set();
    c.meet();
    c.dance(KNOWS + 1, 600);
    c.pass(1300);
    c.ask(1, After.Past);
    expect(c.of(After.Past)).toEqual([]);
    expect(c.q.on[0]!.side).toBe(c.q.on[1]!.side);
  });

  test("whoever stands still is bowed to, until somebody behind them has had enough", () => {
    const c = set();
    c.meet();
    c.pass(BOW_MS * 2 + 200);
    expect(c.of(After.Bow).length).toBeGreaterThanOrEqual(2);
    expect(c.of(After.Past)).toEqual([]);
    c.pass(DANCE_SEC * 1000);
    expect(c.of(After.Shove).length).toBeGreaterThan(3);
    expect(c.of(After.Past)[0]).toMatchObject({ tx: How.Pushed });
    expect(c.lifted.size).toBe(0);
  });

  test("whoever is in the middle of a step when the push comes gets wet", () => {
    const c = set([[1, S.x, S.y], [2, S.x, S.y - 1]]);
    c.meet();
    for (let i = 0; i < 120 && c.of(After.Splash).length === 0; i++) { c.ask(1, After.Step, i % 2 ? 0 : 2); c.ask(2, After.Shove); c.pass(460); }
    expect(c.of(After.Splash).length).toBe(1);
    c.pass(2000);
    expect(c.said.some((e) => e.k === "fly" && e.id === 100)).toBe(true);
    expect(c.lifted.size).toBe(0);
  });

  test("one can always go back, whatever is going on", () => {
    for (const when of [200, 2000, 5000, 9000, 30_000]) {
      const c = set();
      c.pass(1500);
      c.ask(1, After.On);
      let i = 0;
      c.pass(when, () => { if (++i % 18 === 0) c.ask(1, After.Step, (i / 18) % 2 ? 0 : 2); });
      expect([when, c.q.on.some((w) => w?.id === 1)]).toEqual([when, true]);
      c.ask(1, After.Off);
      expect([when, c.q.busy]).toEqual([when, false]);
      c.pass(200);
      expect([when, c.lifted.size]).toEqual([when, 0]);
    }
  });

  test("and nobody is on it for ever, however they behave", () => {
    for (const beat of [130, 300, 550, 900, 1500, 2400, 1e9]) {
      const c = set();
      c.meet();
      let t = 0, i = 0;
      c.pass(DANCE_SEC * 1000 + 3000, () => { if ((t += 33) >= beat) { t = 0; c.ask(1, After.Step, i++ % 2 ? 0 : 2); } });
      expect([beat, c.of(After.Past).length + c.of(After.Splash).length > 0]).toEqual([beat, true]);
      expect([beat, c.lifted.size]).toEqual([beat, 0]);
    }
  });

  test("two friends can do it to each other, and get past each other", () => {
    const c = set([[1, S.x, S.y], [2, N.x, N.y]], []);
    c.ask(1, After.On);
    c.pass(300);
    c.ask(2, After.On);
    c.pass(WALK_MS + 200);
    c.ask(1, After.Step, 2);
    c.ask(2, After.Step, 2);
    c.pass(400);
    c.ask(1, After.Past);
    expect(c.of(After.Past)).toEqual([]);
    c.ask(2, After.Step, 0);
    c.ask(1, After.Past);
    expect(c.of(After.Past)).toEqual([]);
    c.pass(300);
    c.ask(1, After.Past);
    expect(c.of(After.Past).length).toBe(1);
    expect(c.q.busy).toBe(false);
  });

  test("with nobody there at all one simply gets across", () => {
    const c = set(undefined, []);
    c.meet();
    expect(c.of(After.Past)[0]).toMatchObject({ id: 1, tx: How.Alone });
  });

  test("going home, riding, and everybody going home", () => {
    const c = set();
    expect(c.q.greet(0)).toEqual([]);
    c.meet();
    expect(c.q.greet(0).map((e) => e.a)).toEqual([After.On, After.On]);
    c.q.left(1, 99_000);
    expect(c.q.busy).toBe(false);
    const d = set();
    d.meet();
    d.riding.add(1);
    d.pass(100);
    expect(d.of(After.Off).length).toBe(1);
    const e = set();
    e.meet();
    e.pass(20_000);
    e.q.emptied();
    expect([e.q.busy, e.lifted.size, e.errands.size]).toEqual([false, 0, 0]);
  });
});

describe("where it is", () => {
  test("water under it, ground at both ends, and one can walk round", () => {
    for (const p of [...ENDS, ...QUEUES.flat()]) expect([p, grid.isWalkable(p.x, p.y)]).toEqual([p, true]);
    for (const y of [6, 7, 8]) expect(grid.isWalkable(MIDDLE.x, y)).toBe(false);
    for (const b of BANKS) for (const e of ENDS) expect(Math.hypot(b.sx - e.x, b.sy - e.y)).toBeGreaterThan(20);
    expect(Math.hypot(PARSEE.x - S.x, PARSEE.y - S.y)).toBeGreaterThan(PLANK_REACH);
    expect(SHOVE_REACH).toBeLessThan((N.y - S.y) / 2);
    const seen = new Set([`${S.x},${S.y}`]), next: Array<[number, number, number]> = [[S.x, S.y, 0]];
    let round = Infinity;
    for (const [x, y, d] of next) {
      if (x === N.x && y === N.y) { round = d; break; }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) if (grid.isWalkable(x + dx, y + dy) && !seen.has(`${x + dx},${y + dy}`)) { seen.add(`${x + dx},${y + dy}`); next.push([x + dx, y + dy, d + 1]); }
    }
    expect(round).toBeLessThan(30);
  });

  test("on the real campus, with a real resident", () => {
    const o = open(720), a = o.join();
    a.put(S.x, S.y);
    o.pass(9);
    a.say({ k: "after", a: After.On });
    o.pass(8);
    const mine = (k: After) => a.heard.filter((e) => e.k === "after" && e.a === k);
    expect(mine(After.On).length).toBe(2);
    for (let i = 0; i < 6; i++) { a.say({ k: "after", a: After.Step, to: i % 2 ? 0 : 2 }); o.pass(0.5); }
    expect(mine(After.Step).length).toBeGreaterThan(8);
    a.say({ k: "after", a: After.Off });
    o.pass(2);
    const { npcSystem, games } = o.room as unknown as { npcSystem: { carried: Map<number, number> }; games: { manners: Manners } };
    expect(games.manners.busy).toBe(false);
    expect(npcSystem.carried.size).toBe(0);
  });

  test("the paper has words for it", () => {
    for (const d of ["manners", "plank"]) expect(DEEDS as readonly string[]).toContain(d);
  });
});
