import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { Frost, FROST_SEC, frozenAt, PRAISES, THAW_GRACE_SEC } from "../src/shared/frost";
import { TownGrid } from "../src/shared/grid";
import { BinOp, decodeSnapshot, Dir, type ServerJsonMsg } from "../src/shared/protocol";
import { TownRoomEngine } from "../src/shared/room";
import type { ToyEvent } from "../src/shared/toys";

const GRID = new TownGrid(REAL_WORLD as never);

describe("The strongest", () => {
  test("nine in a row, no long pauses, and then she needs a rest", () => {
    const f = new Frost();
    for (let i = 1; i < PRAISES; i++) expect(f.praise(i * 1000, i)).toBe(false);
    expect(f.count).toBe(8);
    // She has lost count
    expect(f.praise(100_000, 100)).toBe(false);
    expect(f.count).toBe(1);
    for (let i = 2; i < PRAISES; i++) f.praise(100_000 + i * 1000, 100 + i);
    expect(f.praise(110_000, 110)).toBe(true);
    expect(f.frozen(110)).toBe(true);
    expect(f.frozen(110 + FROST_SEC)).toBe(false);
    expect(f.frozen(110 + FROST_SEC, THAW_GRACE_SEC)).toBe(true);
    expect(f.praise(120_000, 120)).toBe(false);
    expect(f.count).toBe(0);
    expect(frozenAt(-1, 5)).toBe(false);
  });

  test("two people count together, late arrivals are told, and the ice holds only while it is there", () => {
    let now = 50_000;
    const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
    const pass = (ms: number) => {
      now += ms;
      room.tick(0.066);
    };
    const join = (x: number, y: number) => {
      const heard: ToyEvent[] = [];
      const take = (m: ServerJsonMsg | ServerJsonMsg[]) => {
        for (const e of Array.isArray(m) ? m : [m]) if (e.t === "play" && e.k === "praise") heard.push(e);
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
      return { s, heard, go: (x: number, y: number) => room.onMessage(sock, JSON.stringify({ t: "transport", mode: "gap", toX: x, toY: y })), praise: () => room.onMessage(sock, JSON.stringify({ t: "play", k: "praise", x: 0, y: 0 })) };
    };
    const stands = (x: number, y: number) => (room as unknown as { stands(x: number, y: number, now: number): boolean }).stands(x, y, now);
    pass(100);
    const cirno = (room as unknown as { npcSystem: { byChar(id: string): Array<{ x: number; y: number }> } }).npcSystem.byChar("cirno")[0]!;
    const wet: Array<[number, number]> = [];
    for (let x = -30; x < 30; x++) for (let y = -30; y < 30; y++) if (GRID.isWater(x, y) && !GRID.isWalkable(x, y)) wet.push([x, y]);
    expect(wet.length).toBeGreaterThan(50);
    const [wx, wy] = wet[0]!;
    const a = join(cirno.x + 1, cirno.y);
    const b = join(cirno.x - 1, cirno.y);
    const far = join(cirno.x + 12, cirno.y);
    pass(100);
    far.praise();
    pass(500);
    expect(a.heard).toHaveLength(0);
    for (let i = 0; i < PRAISES; i++) {
      expect(stands(wx, wy)).toBe(false);
      (i % 2 ? b : a).praise();
      pass(1500);
    }
    expect(a.heard.map((e) => e.a)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(a.heard.map((e) => e.at !== undefined)).toEqual([...Array(8).fill(false), true]);
    expect(far.heard.at(-1)?.at).toBe(a.heard.at(-1)!.at!);
    expect(stands(wx, wy)).toBe(true);
    expect(join(0, -20).heard).toHaveLength(1);
    // Knocked across it, one lands on it
    a.go(wx, wy);
    expect([a.s.x, a.s.y]).toEqual([wx, wy]);
    pass((FROST_SEC + THAW_GRACE_SEC) * 1000);
    expect(stands(wx, wy)).toBe(false);
    expect(join(0, -20).heard).toHaveLength(0);
  });
});
