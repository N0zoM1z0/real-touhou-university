import { describe, expect, test } from "bun:test";
import REAL_CONFIG from "../public/content/config.json";
import ENTITIES from "../public/content/world/entities.json";
import REAL_WORLD from "../public/content/world/walkable.json";
import { TownGrid } from "../src/shared/grid";
import { BinOp, decodeSnapshot, Dir, FLAG_SITTING, type ServerJsonMsg } from "../src/shared/protocol";
import { rideSpec, Ride } from "../src/shared/rides";
import { TownRoomEngine } from "../src/shared/room";
import { BENCHES, benchAt, benchId, benchOf, gallopOf, JIZO, JIZO_MS } from "../src/shared/strays";
import type { ToyAsk, ToyEvent } from "../src/shared/toys";

const GRID = new TownGrid(REAL_WORLD as never);
const open = (x: number, y: number) => GRID.isWalkable(x, y);
const at = (sprite: string) => (ENTITIES as Array<{ sprite?: string; x: number; y: number }>).filter((e) => e.sprite?.endsWith(sprite)).map(({ x, y }) => ({ x, y }));

function campus() {
  let now = 50_000;
  const room = new TownRoomEngine(REAL_WORLD as never, REAL_CONFIG as never, {}, () => now);
  const join = (x: number, y: number) => {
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
    } as never;
    const s = room.onOpen(sock);
    const put = (px: number, py: number) => {
      s.x = s.cellX = px;
      s.y = s.cellY = py;
      room.aoi.update(s.id, px, py);
      room.store.setPose(s.id, px, py, Dir.Down, 0, s.skinIdx);
    };
    put(x, y);
    return { s, heard, put, sock, ask: (a: Partial<ToyAsk>) => room.onMessage(sock, JSON.stringify({ t: "play", x: 0, y: 0, ...a })) };
  };
  return { room, join, pass: (ms: number) => { now += ms; room.tick(0.066); } };
}

describe("The bench has had enough", () => {
  test("benches and jizo are where the world has them", () => {
    expect(at("wooden_bench.png")).toEqual([...BENCHES]);
    expect(at("stone_jizo_statue.png")).toEqual([...JIZO]);
    expect(BENCHES.map((_, i) => benchOf(benchId(i)))).toEqual(BENCHES.map((_, i) => i));
    expect([benchOf(0), benchOf(-1), benchOf(-2), benchOf(4096)]).toEqual([-1, -1, -1, -1]);
  });

  test("every bench has a lap: over walkable ground, home again, no faster than a passenger may go", () => {
    for (let i = 0; i < BENCHES.length; i++) {
      const g = gallopOf(i, open);
      expect(g).toEqual(gallopOf(i, open));
      expect(g.length).toBeGreaterThan(20);
      expect(g.sec).toBeLessThan(16);
      let last = benchAt(g, 0)!;
      let off = 0;
      for (let t = 0.05; t < g.sec; t += 0.05) {
        const p = benchAt(g, t)!;
        expect(Math.hypot(p.x - last.x, p.y - last.y) / 0.05).toBeLessThan(rideSpec(Ride.Tow).cap);
        if (t > 1.6 && t < g.sec - 0.6 && !open(Math.round(p.x), Math.round(p.y))) off++;
        last = p;
      }
      expect(off).toBeLessThan(3);
      expect(Math.hypot(last.x - BENCHES[i]!.x, last.y - BENCHES[i]!.y)).toBeLessThan(0.3);
      expect(benchAt(g, g.sec)).toBeNull();
    }
  });

  test("only bolts under somebody who is sitting on it, not twice, and takes passengers while it runs", () => {
    const { room, join, pass } = campus();
    const b = BENCHES[0]!;
    const a = join(b.x, b.y);
    pass(100);
    const gone = () => a.heard.filter((e) => e.k === "bench").length;
    a.ask({ k: "bench" });
    pass(100);
    expect(gone()).toBe(0);
    a.s.flags |= FLAG_SITTING;
    a.ask({ k: "bench" });
    a.ask({ k: "bench" });
    pass(100);
    expect(gone()).toBe(1);
    a.s.flags = 0;
    a.ask({ k: "hitch", a: 1, to: benchId(1) });
    expect(a.s.hitch).toBe(0);
    pass(400);
    a.ask({ k: "hitch", a: 1, to: benchId(0) });
    expect(a.s.hitch).toBe(benchId(0));
    // Whoever comes in now is told that it is out
    const late = join(0, -20);
    expect(late.heard.filter((e) => e.k === "bench")).toHaveLength(1);
    pass(30_000);
    expect(join(0, -20).heard.filter((e) => e.k === "bench")).toHaveLength(0);
    expect(room).toBeDefined();
  });
});

describe("The jizo that follow you home", () => {
  test("one each, for a dumpling, until they have had enough or you leave", () => {
    const { room, join, pass } = campus();
    const j = JIZO[0]!;
    const a = join(j.x, j.y - 1);
    const b = join(j.x + 1, j.y - 1);
    pass(100);
    a.ask({ k: "jizo", a: 1 });
    a.ask({ k: "jizo", a: 1 });
    b.ask({ k: "jizo", a: 1 });
    pass(100);
    const heard = () => b.heard.filter((e) => e.k === "jizo").map((e) => [e.id, e.a]);
    expect(heard()).toEqual([[a.s.id, 1]]);
    a.ask({ k: "jizo", a: 0 });
    b.ask({ k: "jizo", a: 1 });
    pass(100);
    expect(heard()).toEqual([[a.s.id, 1], [a.s.id, 0], [b.s.id, 1]]);
    pass(JIZO_MS + 100);
    pass(100);
    expect(heard().at(-1)).toEqual([b.s.id, 0]);
    a.ask({ k: "jizo", a: 1 });
    room.onClose(a.sock);
    pass(100);
    pass(100);
    expect(heard().slice(-2)).toEqual([[a.s.id, 1], [a.s.id, 0]]);
  });
});
