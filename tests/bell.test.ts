import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { ARMS_MS, BELL, BELL_REACH, EVERY_SEC, Peal, ROPE_END, STROKES, Vigil, vigilAt } from "../src/shared/bell";
import { CAMPUS_DAY_SEC, DAY_MINUTES, START_MINUTE } from "../src/shared/campus_clock";
import { TownGrid } from "../src/shared/grid";
import { hushNights, longNight } from "../src/shared/imperishable";
import { BinOp, decodeSnapshot, Dir, type ServerJsonMsg } from "../src/shared/protocol";
import { TownRoomEngine } from "../src/shared/room";
import { Season, seasonNow, seasonOn, setSeasonDate } from "../src/shared/season";
import type { ToyEvent } from "../src/shared/toys";

const at = (day: number, minute: number) => ((day * DAY_MINUTES + minute - START_MINUTE) / DAY_MINUTES) * CAMPUS_DAY_SEC;
const NINE = at(0, 21 * 60);

describe("The calendar", () => {
  test("four days of New Year, and ordinary days after it", () => {
    expect([[12, 30], [12, 31], [1, 1], [1, 3], [1, 4], [6, 1]].map(([m, d]) => seasonOn(m!, d!))).toEqual([4, 1, 1, 1, 0, 0]);
    expect(setSeasonDate("12-31")).toBe(true);
    expect(seasonNow()).toBe(Season.NewYear);
    expect(setSeasonDate("6-1")).toBe(true);
    expect(seasonNow()).toBe(Season.None);
    expect(setSeasonDate("soon")).toBe(false);
  });
});

describe("A hundred and eight", () => {
  const run = (help: (v: Vigil, sec: number) => number | null) => {
    const v = new Vigil();
    let last = -1;
    let counted = 0;
    for (let t = 0; t < 420 && last < 0; t += 1 / 15) {
      for (const f of [v.tick(NINE + t, t * 1000), help(v, t)]) {
        if (f === null) continue;
        if (f & Peal.Counts) counted++;
        if (f & Peal.Last) last = t;
      }
    }
    expect(counted).toBe(STROKES);
    expect(v.done).toBe(true);
    return last;
  };

  test("residents alone need until morning, one pair of hands halves it, and nobody misses the end", () => {
    const alone = run(() => null);
    expect(vigilAt(NINE + alone)).not.toBeNull();
    expect(alone).toBeGreaterThan((STROKES - 2) * EVERY_SEC);
    const helped = run((v, t) => v.ring(7, t * 1000, NINE + t));
    expect(helped).toBeLessThan(alone * 0.55);
  });

  test("a rope has to be let go of, and afterwards it is only a bell", () => {
    const v = new Vigil();
    expect(v.ring(1, 0, null)).toBe(Peal.Wakes);
    expect(v.ring(2, 300, null)).toBeNull();
    expect(v.ring(1, ARMS_MS - 1, null)).toBeNull();
    expect(v.ring(1, ARMS_MS, null)).toBe(0);
    expect(v.count).toBe(0);
    // A server that starts at midnight is told how far they have got
    v.tick(at(0, 24 * 60) + 0.5, 60_000);
    expect(v.count).toBe(41);
  });

  test("a counter holds what it holds, and the residents do not begin again", () => {
    const v = new Vigil();
    v.tick(NINE, 0);
    let ms = 1000, id = 0;
    const pull = () => v.ring(++id, (ms += 800), NINE + 1)!;
    while (!v.done) pull();
    expect(v.count).toBe(STROKES);
    while (v.count < 127) expect(pull() & (Peal.Counts | Peal.Last | Peal.Under)).toBe(0);
    expect(pull() & Peal.Under).toBe(Peal.Under);
    expect(v.count).toBe(-128);
    expect(v.tick(NINE + 60, ms + 60_000)).toBeNull();
    expect(pull() & (Peal.Last | Peal.Under)).toBe(0);
    v.tick(NINE + CAMPUS_DAY_SEC, ms + 900_000);
    expect(v.done).toBe(false);
  });

  test("nights have numbers on both sides of midnight, and the moon keeps out of it", () => {
    expect(vigilAt(at(0, 12 * 60))).toBeNull();
    expect(vigilAt(at(0, 22 * 60))!.night).toBe(0);
    expect(vigilAt(at(1, 2 * 60))!.night).toBe(0);
    expect(longNight(at(0, 23 * 60 + 30))).toBe(0);
    hushNights(true);
    expect(longNight(at(0, 23 * 60 + 30))).toBeNull();
    hushNights(false);
  });

  test("there is somewhere to stand", () => {
    const grid = new TownGrid(REAL_WORLD as never);
    expect(grid.isWalkable(ROPE_END.x, ROPE_END.y)).toBe(true);
    expect(Math.hypot(ROPE_END.x - BELL.x, ROPE_END.y - BELL.y)).toBeLessThan(BELL_REACH);
  });
});

describe("The bell in the room", () => {
  const setup = (season: Season) => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
    room.season = () => season;
    const join = (x: number, y: number) => {
      const heard: ToyEvent[] = [];
      const take = (m: ServerJsonMsg | ServerJsonMsg[]) => {
        for (const e of Array.isArray(m) ? m : [m]) if (e.t === "play" && e.k === "bell") heard.push(e);
      };
      const sock = {
        sendText: (t: string) => take(JSON.parse(t)),
        sendBinary: (b: Uint8Array | ArrayBuffer) => {
          const u8 = b instanceof Uint8Array ? b : new Uint8Array(b);
          if (u8[0] === BinOp.Snapshot) take(decodeSnapshot(u8)?.events ?? []);
          return true;
        },
        close() {},
      } as never;
      const s = room.onOpen(sock);
      s.x = s.cellX = x;
      s.y = s.cellY = y;
      room.aoi.update(s.id, x, y);
      room.store.setPose(s.id, x, y, Dir.Down, 0, s.skinIdx);
      return { s, heard, ring: () => room.onMessage(sock, JSON.stringify({ t: "play", k: "bell", x: 0, y: 0 })) };
    };
    return { join, pass: (ms: number, n = 1) => { for (let i = 0; i < n; i++) { now += ms; room.tick(ms / 1000); } }, room };
  };

  test("on any other day: whoever is beside it rings it, and everybody hears", () => {
    const c = setup(Season.None);
    const [a, far] = [c.join(ROPE_END.x, ROPE_END.y), c.join(-30, -20)];
    c.pass(100);
    far.ring();
    c.pass(100);
    expect(a.heard).toHaveLength(0);
    a.ring();
    a.ring();
    c.pass(100);
    expect(a.heard).toHaveLength(1);
    expect(far.heard).toEqual([{ t: "play", k: "bell", id: a.s.id, skin: a.s.skinIdx, ...BELL, a: Peal.Wakes, to: 0 }] as never);
  });

  test("over the New Year residents walk up to it and take turns", () => {
    const c = setup(Season.NewYear);
    c.pass(100);
    const a = c.join(-30, -20);
    expect(a.heard).toMatchObject([{ a: Peal.Quiet }]);
    // To nine in the evening, in strides, and then forty seconds of it
    c.pass(500, Math.round((NINE - 1) * 2));
    a.heard.length = 0;
    c.pass(66, 700);
    expect(a.heard.length).toBeGreaterThan(12);
    expect(a.heard.map((e) => e.to)).toEqual(a.heard.map((_, i) => i + a.heard[0]!.to!));
    expect(new Set(a.heard.slice(-6).map((e) => e.id)).size).toBeGreaterThan(2);
    expect(a.heard.at(-1)!.id).not.toBe(0);
    hushNights(false);
  });
});
