import { describe, expect, test } from "bun:test";
import { buildInteriorWorldData, getInteriorById } from "../src/shared/interiors";
import { TownGrid } from "../src/shared/grid";
import { apart, beyond, LOOSE_MAT, Mat, MATS, Mats, MAYOHIGA, middle, NOWHERE, roomAt, ROOMS, THINGS } from "../src/shared/mats";
import { Dir } from "../src/shared/protocol";
import type { ToyEvent } from "../src/shared/toys";
import { open } from "./campus";

function house(...people: Array<[number, number, number]>) {
  let now = 1000;
  const said: ToyEvent[] = [];
  const souls = people.map(([id, x, y]) => ({ id, skinIdx: 0, roomId: MAYOHIGA, x, y, dir: Dir.Up as number }));
  const m = new Mats({ souls: () => souls, tell: (_r, ev) => void said.push(ev) });
  const pass = (ms: number, each: (dt: number) => void = () => {}) => {
    for (let t = 0; t < ms; t += 50) {
      now += 50;
      each(0.05);
      m.tick(now);
      const rooms = m.at.filter((r) => r >= 0);
      expect(new Set(rooms).size).toBe(rooms.length);
      expect(rooms.length).toBeGreaterThanOrEqual(MATS - 1);
    }
  };
  const step = { [Dir.Up]: [0, 1], [Dir.Down]: [0, -1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] } as Record<number, [number, number]>;
  /** As far as people can walk, which is not at all without a floor. */
  const walk = (i: number, dir: Dir, tiles: number, speed = 4.2) => {
    const s = souls[i]!;
    s.dir = dir;
    let left = tiles;
    pass((tiles / speed) * 1000 + 50, (dt) => {
      if (m.fell(s.id)) return;
      const d = Math.min(left, speed * dt);
      left -= d;
      s.x += step[dir]![0] * d;
      s.y += step[dir]![1] * d;
    });
  };
  return { m, said, souls, pass, walk, falls: () => said.filter((e) => e.a === Mat.Fall).length, now: () => now };
}

describe("Yukari's house", () => {
  test("a hundred rooms, all of them to be walked through", () => {
    const def = getInteriorById(MAYOHIGA)!;
    const g = new TownGrid(buildInteriorWorldData(def));
    for (let r = 0; r < ROOMS; r++) {
      const c = middle(r);
      expect(roomAt(c.x, c.y)).toBe(r);
      expect(g.isWalkable(c.x, c.y)).toBe(true);
      expect(g.findPath(16, 1, c.x, c.y, 0, false, 34 * 34)).not.toBeNull();
    }
    expect(roomAt(16, 1)).toBe(NOWHERE);
    expect(def.props!.map((p) => [roomAt(p.x, p.y), p.sprite]).sort()).toEqual(THINGS.map((t) => [t.room, t.id]).sort() as never);
    expect([beyond(9, Dir.Right), beyond(0, Dir.Down), beyond(9, Dir.Up)]).toEqual([NOWHERE, NOWHERE, 19]);
    expect(apart(0, 99)).toBe(18);
  });

  test("straight on there is always a floor, all the way across", () => {
    const h = house([1, 15, 1]);
    h.walk(0, Dir.Up, 29);
    expect(roomAt(h.souls[0]!.x, h.souls[0]!.y)).toBe(94);
    expect(h.falls()).toBe(0);
  });

  test("round a corner there is not, and then there is, with an apology", () => {
    const h = house([1, 15, 1]);
    h.walk(0, Dir.Up, 17);
    h.walk(0, Dir.Left, 2.4);
    expect(h.falls()).toBe(1);
    expect(h.m.fell(1)).toBe(true);
    h.pass(1600);
    expect(h.m.fell(1)).toBe(false);
    expect(h.m.floor(roomAt(h.souls[0]!.x, h.souls[0]!.y))).toBe(true);
    // She has seen which way it goes now
    h.walk(0, Dir.Left, 9);
    expect(h.falls()).toBe(1);
  });

  test("whoever stops and looks first is all right", () => {
    const h = house([1, 15, 1]);
    h.walk(0, Dir.Up, 17);
    for (const d of [Dir.Left, Dir.Up, Dir.Right]) {
      h.souls[0]!.dir = d;
      h.pass(900);
      h.walk(0, d, 3);
    }
    expect(h.falls()).toBe(0);
  });

  test("nobody's mat is taken from under them, and Chen's is not either", () => {
    const h = house([1, 15, 1], [2, 18, 1], [3, 15, 1]);
    h.walk(1, Dir.Up, 4);
    const stands = roomAt(h.souls[1]!.x, h.souls[1]!.y), cat = h.m.cat;
    h.walk(0, Dir.Up, 29);
    expect(h.m.floor(stands)).toBe(true);
    expect(h.m.floor(cat)).toBe(true);
    expect(h.falls()).toBe(0);
  });

  test("with enough people going every way she does nothing but run", () => {
    const h = house(...Array.from({ length: 8 }, (_, i) => [i + 1, 13 + i, 1] as [number, number, number]));
    let seed = 7;
    h.pass(25_000, (dt) => {
      for (const s of h.souls) {
        if ((seed = (seed * 48271) % 2147483647) % 14 === 0) s.dir = seed % 5 === 0 ? Dir.Down : [Dir.Up, Dir.Left, Dir.Right][seed % 3]!;
        if (h.m.fell(s.id)) continue;
        const [dx, dy] = [[0, -1], [-1, 0], [1, 0], [0, 1]][s.dir]!;
        s.x = Math.max(2, Math.min(31, s.x + dx! * 4.2 * dt));
        s.y = Math.max(1, Math.min(31, s.y + dy! * 4.2 * dt));
      }
    });
    expect(h.falls()).toBeGreaterThan(12);
    expect(h.said.some((e) => e.a === Mat.Busy)).toBe(true);
  });

  test("she is tucked in from beside the bed only, and is then somewhere else", () => {
    const h = house([1, 15, 1]);
    const tuck = () => h.m.ask(h.souls[0]!, { k: "mat", x: 0, y: 0, a: Mat.Tuck }, h.now());
    tuck();
    expect(h.said.some((e) => e.a === Mat.Tuck)).toBe(false);
    for (let i = 0; i < 12; i++) {
      const bed = h.m.bed;
      Object.assign(h.souls[0]!, middle(bed));
      h.pass(3000);
      expect(h.m.fell(1)).toBe(false);
      tuck();
      tuck();
      expect(h.said.filter((e) => e.a === Mat.Tuck).length).toBe(i + 1);
      h.pass(6000);
      expect(apart(h.m.bed, bed)).toBeGreaterThanOrEqual(6);
      expect(THINGS.some((t) => t.room === h.m.bed)).toBe(false);
    }
  });

  test("on the campus: in under the mat, told where the floor is, and out on the grass again", () => {
    const o = open(720), a = o.join();
    a.put(LOOSE_MAT.x, LOOSE_MAT.y);
    a.send({ t: "enter", buildingId: "", door: "loose_mat" });
    o.pass(0.5);
    expect(a.s.roomId).toBe(MAYOHIGA);
    expect(a.heard.filter((e) => e.k === "mat" && e.a === Mat.Here).length).toBeGreaterThanOrEqual(MATS);
    o.pass(1);
    a.send({ t: "exit" });
    o.pass(0.2);
    expect([a.s.roomId, a.s.x, a.s.y]).toEqual(["outside", LOOSE_MAT.x, LOOSE_MAT.y]);
  });
});
