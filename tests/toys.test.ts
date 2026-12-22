import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { BOO, NOTICED } from "../src/client/toy_lines";
import { isBehind } from "../src/client/toys";
import { exitGap, YUKARI_GAPS } from "../src/client/transport";
import { TownGrid } from "../src/shared/grid";
import { BinOp, decodeSnapshot, Dir, type ServerJsonMsg } from "../src/shared/protocol";
import { TownRoomEngine } from "../src/shared/room";
import {
  DISGUISE_BASE, DISGUISES, disguiseOf, flightShape, flightZ, FROM_GAP, GAP_Z, GEYSER_PERIOD, geyserAt, lookSprite, napAt, TO_GAP, type ToyEvent,
} from "../src/shared/toys";

const CONTENT = path.resolve(import.meta.dir, "../public/content");
const json = (p: string) => JSON.parse(readFileSync(path.join(CONTENT, p), "utf8"));
const WORLD = json("world/walkable.json");
const CONFIG = json("config.json");

function ear() {
  const heard: ToyEvent[] = [];
  const take = (m: ServerJsonMsg | ServerJsonMsg[]) => {
    for (const e of Array.isArray(m) ? m : [m]) if (e.t === "play") heard.push(e);
  };
  return {
    heard,
    sock: {
      sendText: (t: string) => take(JSON.parse(t)),
      sendBinary: (b: Uint8Array | ArrayBuffer) => {
        const u8 = b instanceof Uint8Array ? b : new Uint8Array(b);
        if (u8[0] === BinOp.Snapshot) take(decodeSnapshot(u8)?.events ?? []);
        return true;
      },
      close() {},
    },
  };
}

function campus() {
  let now = 50_000;
  const room = new TownRoomEngine(WORLD, { ...CONFIG, wanderingNpcs: [] }, {}, () => now);
  const put = (s: { id: number; x: number; y: number; cellX: number; cellY: number; dir: Dir; skinIdx: number }, x: number, y: number) => {
    s.x = s.cellX = x;
    s.y = s.cellY = y;
    room.aoi.update(s.id, x, y);
    room.store.setPose(s.id, x, y, s.dir, 0, s.skinIdx);
  };
  const [a, b] = [ear(), ear()];
  const [sa, sb] = [room.onOpen(a.sock), room.onOpen(b.sock)];
  const step = (ms = 300) => {
    now += ms;
    room.tick();
  };
  const play = (from: typeof a, msg: object) => {
    room.onMessage(from.sock, JSON.stringify({ t: "play", ...msg }));
    room.tick();
  };
  return { room, a, b, sa, sb, put, step, play };
}

describe("Toys on the wire", () => {
  test("a flight is seen from either end once, never by the flyer, and moves nobody", () => {
    const c = campus();
    c.put(c.sa, -25, -15);
    c.put(c.sb, 24, 8);
    c.step();
    const before = [c.sa.x, c.sa.y];
    c.play(c.a, { k: "fly", x: -25, y: -15, tx: 24, ty: 6, a: 0, text: "hello" });
    expect(c.b.heard).toEqual([{ t: "play", k: "fly", id: c.sa.id, skin: c.sa.skinIdx, x: -25, y: -15, a: 0, tx: 24, ty: 6 } as never]);
    expect(c.a.heard).toHaveLength(0);
    expect([c.sa.x, c.sa.y]).toEqual(before);
    // Standing where both ends are in view still means one flight
    c.put(c.sb, -24, -14);
    c.step();
    c.play(c.a, { k: "fly", x: -25, y: -15, tx: -22, ty: -15 });
    expect(c.b.heard).toHaveLength(2);
  });

  test("nonsense, floods and unknown toys stop at the server", () => {
    const c = campus();
    c.put(c.sa, -25, -15);
    c.put(c.sb, -24, -14);
    c.step();
    for (const bad of [{ k: "nuke", x: 0, y: 0 }, { k: "fly", x: 0, y: 0 }, { k: "fly", x: 0, y: 0, tx: 1e9, ty: 0 }, { k: "hop", x: "a", y: null }, { x: 1, y: 1 }]) c.play(c.a, bad);
    expect(c.b.heard).toHaveLength(0);
    for (let i = 0; i < 20; i++) c.play(c.a, { k: "hop", x: 0, y: 0 });
    expect(c.b.heard).toHaveLength(1);
    // Whatever the client claims, a hop happens where the hopper is
    expect([c.b.heard[0]!.x, c.b.heard[0]!.y]).toEqual([-25, -15]);
  });

  test("a fright needs somebody within reach, and leaves them alone for a while", () => {
    const c = campus();
    c.put(c.sa, -25, -15);
    c.put(c.sb, -25, -22);
    c.step();
    c.play(c.a, { k: "boo", x: 0, y: 0, to: c.sb.id });
    expect(c.b.heard).toHaveLength(0);
    c.put(c.sb, -25, -16);
    c.step();
    c.play(c.a, { k: "boo", x: 0, y: 0, to: c.sb.id });
    expect(c.b.heard.at(-1)?.to).toBe(c.sb.id);
    c.step(1000);
    c.play(c.a, { k: "boo", x: 0, y: 0, to: c.sb.id });
    expect(c.b.heard).toHaveLength(1);
    // An umbrella opened at nobody is still an umbrella
    c.step(1000);
    c.play(c.a, { k: "boo", x: 0, y: 0 });
    expect(c.b.heard.at(-1)?.to).toBeUndefined();
    c.step(5000);
    c.play(c.a, { k: "boo", x: 0, y: 0, to: c.sb.id });
    expect(c.b.heard.at(-1)?.to).toBe(c.sb.id);
    expect([c.sb.x, c.sb.y]).toEqual([-25, -16]);
  });

  test("a disguise survives the trip, and is not a person", () => {
    const c = campus();
    c.room.onMessage(c.a.sock, JSON.stringify({ t: "meta", name: "Leaf", skinIdx: DISGUISE_BASE + 2 }));
    c.step(2000);
    expect(c.sa.skinIdx).toBe(DISGUISE_BASE + 2);
    expect(disguiseOf(c.sa.skinIdx)?.id).toBe("vending");
    expect(disguiseOf(27)).toBeNull();
    expect(lookSprite(CONFIG.playableSkins, 0)).toBe(CONFIG.playableSkins[0].sprite);
    const atlas = json("world/touhou_atlas.json");
    const spawn = json("world/spawn_atlas.json");
    for (const d of DISGUISES) {
      expect(atlas[d.sprite] ?? spawn[d.sprite]).toBeDefined();
      expect(NOTICED[d.id]!.length).toBeGreaterThan(1);
    }
  });
});

describe("Toys on the ground", () => {
  const grid = new TownGrid(WORLD);

  test("flights start and end where they should, and go up in between", () => {
    for (let style = 0; style < 4; style++) {
      const s = flightShape(style, 12);
      expect(flightZ(s, 0)).toBe(0);
      expect(flightZ(s, 1)).toBeCloseTo(0);
      expect(flightZ(s, 0.5)).toBeGreaterThan(60);
    }
    const gap = flightShape(FROM_GAP | TO_GAP, 12);
    expect([flightZ(gap, 0), flightZ(gap, 1)]).toEqual([GAP_Z, GAP_Z]);
  });

  test("a gap throws you out of another gap, the same way every time, inside the campus, three at most", () => {
    for (let deg = 0; deg < 360; deg += 5) {
      const [dx, dy] = [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
      for (let first = 0; first < YUKARI_GAPS.length; first++) {
        const used = [first];
        let out = exitGap(used, dx, dy, 24, grid);
        expect(out).toEqual(exitGap([first], dx, dy, 24, grid));
        expect(out.gap).not.toBe(first);
        while (out.into >= 0) {
          expect(used).not.toContain(out.into);
          used.push(out.into);
          out = exitGap(used, dx, dy, 24, grid);
        }
        expect(used.length).toBeLessThanOrEqual(3);
        expect(out.x).toBeGreaterThanOrEqual(grid.originX);
        expect(out.x).toBeLessThan(grid.originX + grid.width);
        expect(out.y).toBeGreaterThanOrEqual(grid.originY);
        expect(out.y).toBeLessThan(grid.originY + grid.height);
      }
    }
  });

  test("Meiling's nap: the same for everybody, uneven, never too short to cross and never endless", () => {
    const naps: number[] = [];
    let run = 0;
    for (let t = 0; t < 960; t += 0.05) {
      if (napAt(t).asleep) run += 0.05;
      else if (run > 0) {
        naps.push(run);
        run = 0;
      }
    }
    expect(Math.min(...naps)).toBeGreaterThan(1);
    expect(Math.max(...naps)).toBeLessThan(3);
    expect(Math.max(...naps) - Math.min(...naps)).toBeGreaterThan(1);
  });

  test("the creeping course and the vent can be stood on, and there is a way from the line to the gate", () => {
    expect(grid.isWalkable(-35, -24)).toBe(true);
    const route = grid.findPath(-32, -3, -33, 7, 0, true);
    expect(route).not.toBeNull();
    expect(route!.length).toBeLessThan(18);
    expect(geyserAt(GEYSER_PERIOD * 3 + 1)).toEqual({ until: GEYSER_PERIOD - 1, since: 1, n: 3 });
  });

  test("behind is behind", () => {
    expect(isBehind(0, 1, Dir.Down)).toBe(true);
    expect(isBehind(0, -1, Dir.Down)).toBe(false);
    expect(isBehind(1, 0, Dir.Left)).toBe(true);
    expect(isBehind(1, 0, Dir.Right)).toBe(false);
    expect(isBehind(1, 0, Dir.Up)).toBe(false);
  });

  test("everybody has their own way of being startled", () => {
    const ids = CONFIG.playableSkins.map((s: { id: string }) => s.id);
    expect(Object.keys(BOO).sort()).toEqual([...ids].sort());
    expect(new Set(Object.values(BOO)).size).toBe(ids.length);
  });
});
