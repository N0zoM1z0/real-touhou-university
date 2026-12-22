import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { TownGrid } from "../src/shared/grid";
import { Eyes, eyesOf, HOURS, longNight, LongNight, partnerOf, places, realOne, WAY, WRONG_MS } from "../src/shared/imperishable";
import { TownRoomEngine } from "../src/shared/room";

const grid = new TownGrid(REAL_WORLD as never);
const open = (x: number, y: number) => grid.isWalkable(x, y);
const at = (min: number) => ((min - 470) / 1440) * 960;

describe("A night that does not end", () => {
  test("it is one night in three, the first included, and midnight does not break it", () => {
    expect([longNight(at(22 * 60 + 59)), longNight(at(23 * 60 + 1)), longNight(at(26 * 60)), longNight(at(29 * 60))]).toEqual([null, 0, 0, null]);
    expect([longNight(at(47 * 60)), longNight(at(71.5 * 60)), longNight(at(95.5 * 60))]).toEqual([null, null, 3]);
  });

  test("every hour has four separate places one can walk to from the last", () => {
    for (let night = 0; night < 60; night += 3) {
      let from = { x: 28, y: -23 };
      for (let h = 0; h < HOURS; h++) {
        const four = places(night, h, open);
        for (let i = 0; i < 4; i++) {
          const p = four[i]!;
          expect(open(p.x, p.y)).toBe(true);
          expect(Math.hypot(p.x - WAY[h]!.x, p.y - WAY[h]!.y)).toBeLessThan(13);
          for (let j = 0; j < i; j++) expect(Math.hypot(p.x - four[j]!.x, p.y - four[j]!.y)).toBeGreaterThan(3);
          expect(grid.findPath(from.x, from.y, p.x, p.y, 0, false, grid.width * grid.height)).not.toBeNull();
        }
        from = four[realOne(night, h)]!;
      }
    }
    expect(new Set(Array.from({ length: 40 }, (_, n) => realOne(n, 2))).size).toBe(4);
  });

  test("people and youkai never see the same half, and halves see both", () => {
    for (let h = 0; h < HOURS; h++) {
      expect(eyesOf("reimu", h)).not.toBe(eyesOf("yukari", h));
      expect(eyesOf("youmu", h)).toBe(Eyes.Both);
      for (const s of (REAL_CONFIG as { playableSkins: { id: string }[] }).playableSkins) {
        const mine = eyesOf(s.id, h);
        if (mine !== Eyes.Both) expect(eyesOf(partnerOf(s.id), h)).not.toBe(mine);
      }
    }
  });

  test("the referee: only the real one counts, and a false one costs everybody a moment", () => {
    const n = new LongNight();
    const clock = at(23.5 * 60);
    const four = places(0, 0, open);
    const real = realOne(0, 0);
    const wrong = four[(real + 1) % 4]!;
    expect(n.claim(at(12 * 60), 0, four[real]!.x, four[real]!.y, open)).toBeNull();
    expect(n.claim(clock, 0, wrong.x, wrong.y, open)).toBe(false);
    expect(n.claim(clock, 10, four[real]!.x, four[real]!.y, open)).toBeNull();
    expect(n.claim(clock, WRONG_MS + 10, four[real]!.x, four[real]!.y, open)).toBe(true);
    expect([n.got, n.running(clock), n.running(at(36 * 60))]).toEqual([1, true, false]);
  });

  test("five hours on a real server: everybody hears, whoever comes later is told, and there is no sixth", () => {
    let t = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => t);
    const heard: string[][] = [];
    const join = (roomId = "outside") => {
      const said: string[] = [];
      heard.push(said);
      const sock = { sendText: (m: string) => said.push(m), sendBinary: () => true, close() {} } as never;
      const s = room.onOpen(sock);
      room.onMessage(sock, JSON.stringify({ t: "hello", name: "T", roomId, x: 28, y: -23 }));
      return { s, sock };
    };
    const a = join();
    const far = join("seven_day_lab");
    t = 50_000 + at(23 * 60 + 10) * 1000;
    const hours = (e: string[]) => e.filter((m) => m.includes('"hour"')).length;
    for (let h = 0; h < HOURS; h++) {
      const p = places(0, h, open)[realOne(0, h)]!;
      a.s.x = p.x;
      a.s.y = p.y;
      t += 3000;
      room.onMessage(a.sock, JSON.stringify({ t: "play", k: "hour", x: 0, y: 0, a: 0 }));
      expect(hours(a.s.events) + hours(heard[0]!)).toBeGreaterThan(h);
    }
    expect(hours(far.s.events) + hours(heard[1]!)).toBe(HOURS);
    const before = hours(a.s.events);
    t += 3000;
    room.onMessage(a.sock, JSON.stringify({ t: "play", k: "hour", x: 0, y: 0, a: 0 }));
    expect(hours(a.s.events)).toBe(before);
  });
});
