import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import ENTITIES from "../public/content/world/entities.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { BASIN_RANGE, POKE_REST_MS, ROPE, ROPE_REST_MS, TABLE, unlucky } from "../src/shared/pranks";
import { BONFIRE } from "../src/shared/potato";
import { BinOp, decodeSnapshot, type ServerJsonMsg } from "../src/shared/protocol";
import { TownRoomEngine } from "../src/shared/room";
import type { ToyAsk, ToyEvent } from "../src/shared/toys";

function ear() {
  const heard: ToyEvent[] = [];
  const take = (m: ServerJsonMsg | ServerJsonMsg[]) => {
    for (const e of Array.isArray(m) ? m : [m]) if (e.t === "play") heard.push(e);
  };
  const sock = {
    sendText: (t: string) => take(JSON.parse(t)),
    sendBinary: (b: Uint8Array | ArrayBuffer) => {
      const u8 = b instanceof Uint8Array ? b : new Uint8Array(b);
      if (u8[0] === BinOp.Snapshot) take(decodeSnapshot(u8)?.events ?? []);
      return true;
    },
    close() {},
  };
  return { heard, sock: sock as never };
}

function campus() {
  let now = 50_000;
  const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
  const join = (x: number, y: number) => {
    const e = ear();
    const s = room.onOpen(e.sock);
    s.x = s.cellX = x;
    s.y = s.cellY = y;
    room.aoi.update(s.id, x, y);
    room.store.setPose(s.id, x, y, s.dir, 0, s.skinIdx);
    return { s, heard: e.heard, ask: (a: Partial<ToyAsk>) => room.onMessage(e.sock, JSON.stringify({ t: "play", x: 0, y: 0, ...a })) };
  };
  return { room, join, pass: (ms: number) => { now += ms; room.tick(0.066); } };
}

describe("Things with a sign on them", () => {
  test("are where the server thinks they are", () => {
    const at = (preset: string) => (ENTITIES as Array<{ interactPreset?: string; x: number; y: number }>).filter((e) => e.interactPreset === preset).map(({ x, y }) => ({ x, y }));
    expect(at("yukari_rope")).toEqual([ROPE]);
    expect(at("tiny_campus")).toEqual([TABLE]);
    expect(at("autumn_bonfire")).toEqual([BONFIRE]);
  });

  test("the rope: anybody near, sometimes whoever pulled it, and not from across the square", () => {
    expect(unlucky(1, [], () => 0.99)).toBe(1);
    expect(unlucky(1, [2], () => 0)).toBe(1);
    expect(unlucky(1, [2], () => 0.9)).toBe(2);
    const { join, pass } = campus();
    const a = join(ROPE.x, ROPE.y - 1);
    const far = join(ROPE.x - 8, ROPE.y);
    pass(100);
    far.ask({ k: "basin" });
    pass(100);
    const drops = () => a.heard.filter((e) => e.k === "basin");
    expect(drops()).toHaveLength(0);
    a.ask({ k: "basin" });
    a.ask({ k: "basin" });
    pass(100);
    expect(drops()).toHaveLength(1);
    expect(Math.hypot(drops()[0]!.x - ROPE.x, drops()[0]!.y - ROPE.y)).toBeLessThan(BASIN_RANGE + 1);
    pass(ROPE_REST_MS);
    a.ask({ k: "basin" });
    pass(100);
    expect(drops()).toHaveLength(2);
  });

  test("the finger lands where it was pointed, on the map, one poke at a time, and gently on whoever points at themselves", () => {
    const { join, pass } = campus();
    const a = join(TABLE.x + 1, TABLE.y);
    const b = join(20, 14);
    pass(100);
    const poke = (tx: number, ty: number) => {
      a.ask({ k: "poke", tx, ty });
      pass(POKE_REST_MS);
    };
    poke(20, 13);
    expect(b.heard.filter((e) => e.k === "poke").map((e) => [e.x, e.y, e.to])).toEqual([[20, 13, 0]]);
    expect(a.heard.filter((e) => e.k === "poke")).toHaveLength(1);
    poke(500, 13);
    b.ask({ k: "poke", tx: TABLE.x, ty: TABLE.y });
    pass(100);
    expect(a.heard.filter((e) => e.k === "poke")).toHaveLength(1);
    poke(TABLE.x + 2, TABLE.y);
    const self = a.heard.filter((e) => e.k === "poke").at(-1)!;
    expect([self.x, self.y, self.to]).toEqual([a.s.x, a.s.y, a.s.id]);
  });
});
