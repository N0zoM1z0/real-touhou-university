import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import ENTITIES from "../public/content/world/entities.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { CAMPUS_DAY_SEC, campusMinute } from "../src/shared/campus_clock";
import { DUEL_SEC, duelAt, Fighter, fighterAt, GROW_SEC, inGrove, nightOf, PERCH_SEC, SHOOT_Z, shootZ, shiningStalk, SLIDE_SEC, STALKS, strikes } from "../src/shared/grove";
import { TownGrid } from "../src/shared/grid";
import { TownRoomEngine } from "../src/shared/room";

const grid = new TownGrid(REAL_WORLD as never);

describe("The bamboo at night", () => {
  test("there is one duel a night, at ten, and it is over in well under a minute", () => {
    let starts = 0, on = 0, was = false;
    for (let t = 0; t < CAMPUS_DAY_SEC * 3; t += 0.5) {
      const d = duelAt(t);
      if (d) {
        on += 0.5;
        expect(Math.floor(campusMinute(t) / 60)).toBe(22);
      }
      if (d && !was) starts++;
      was = d !== null;
    }
    expect(starts).toBe(3);
    expect(on / 3).toBeCloseTo(DUEL_SEC, 0);
    expect(DUEL_SEC).toBeLessThan(60);
  });

  test("nobody jumps about in the air, and both end up on the ground", () => {
    for (const who of [Fighter.Mokou, Fighter.Kaguya]) for (let day = 0; day < 6; day++) {
      let p = fighterAt(who, 0, day);
      for (let s = 0.05; s < DUEL_SEC; s += 0.05) {
        const q = fighterAt(who, s, day);
        expect(Math.hypot((q.x - p.x) * 32, (q.y - p.y) * 32, q.z - p.z)).toBeLessThan(26);
        expect(q.z).toBeGreaterThanOrEqual(0);
        p = q;
      }
      expect([p.z < 1, Math.abs(p.rot) < 0.01]).toEqual([true, true]);
    }
  });

  test("what comes down comes down where people can stand, and gives them time between", () => {
    for (let day = 0; day < 40; day++) {
      const list = strikes(day);
      list.forEach((s, i) => {
        expect(grid.isWalkable(s.x, s.y)).toBe(true);
        if (i) expect(s.at - list[i - 1]!.at).toBeGreaterThan(3);
      });
    }
  });

  test("the shining stalk is a real one, by a path, and moves from night to night", () => {
    for (const s of STALKS) {
      expect(ENTITIES.some((e) => e.x === s.x && e.y === s.y && e.sprite?.includes("bamboo") && e.interactPreset?.startsWith("bamboo_"))).toBe(true);
      expect(inGrove(s.x, s.y)).toBe(true);
      let near = 0;
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) if (grid.isWalkable(s.x + dx, s.y + dy)) near++;
      expect(near).toBeGreaterThan(0);
    }
    expect(new Set(Array.from({ length: 40 }, (_, n) => STALKS.indexOf(shiningStalk(n) as never))).size).toBeGreaterThan(5);
    // Midnight is the middle of a night, not the end of one
    const at = (min: number) => ((min - 470) / 1440) * CAMPUS_DAY_SEC;
    expect(nightOf(at(23 * 60))).toBe(nightOf(at(25 * 60)));
    expect(nightOf(at(12 * 60))).toBeNull();
  });

  test("a shoot goes up, waits, and always comes down again", () => {
    expect(shootZ(0, null)).toBe(0);
    expect(shootZ(GROW_SEC + 1, null)).toBe(SHOOT_Z);
    expect(shootZ(GROW_SEC + PERCH_SEC + SLIDE_SEC, null)).toBe(0);
    expect(shootZ(3 + SLIDE_SEC, 3)).toBe(0);
    expect(shootZ(1 + SLIDE_SEC, 1)).toBe(0);
  });

  test("shoots only grow in the forest", () => {
    let t = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => t);
    const open = (x: number, y: number) => {
      const sock = { sendText: () => {}, sendBinary: () => true, close() {} } as never;
      const s = room.onOpen(sock);
      room.onMessage(sock, JSON.stringify({ t: "hello", name: "T", roomId: "outside", x, y }));
      return { sock, s };
    };
    const a = open(28, -23), b = open(29, -24), c = open(0, 0), d = open(1, 0);
    t += 2000;
    const heard = (s: { events: string[] }) => s.events.filter((e) => e.includes('"shoot"')).length;
    for (const p of [a, c]) room.onMessage(p.sock, JSON.stringify({ t: "play", k: "shoot", x: 28, y: -23, a: 1 }));
    expect([heard(b.s), heard(d.s)]).toEqual([1, 0]);
  });
});
