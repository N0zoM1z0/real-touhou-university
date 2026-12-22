import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import path from "node:path";
import { BOO, NOTICED } from "../src/client/toy_lines";
import { SIGNATURES, type SelfMoves } from "../src/client/signatures";
import { isBehind, ToyBox, type ToyHost } from "../src/client/toys";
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

describe("One key, one nature", () => {
  const grid = new TownGrid(WORLD);
  const skins = CONFIG.playableSkins as Array<{ id: string; sprite: string }>;

  /** A toy box with nothing real around it: where it throws people is all that is recorded. */
  function box(me: { x: number; y: number; dir: Dir; moving: boolean }) {
    const flights: Array<{ x: number; y: number }> = [];
    const person = { id: 7, name: "Mystia", isNpc: true, sitting: false, talking: false, x: me.x + 2, y: me.y, dir: 0, skinIdx: 23, chatText: "", chatUntil: 0 };
    const host = {
      grid, me, skins,
      transport: {
        isActive: () => false,
        getCameraTarget: () => null,
        throwPlayer: (_s: number, _x: number, _y: number, x: number, y: number) => flights.push({ x, y }),
        startGapWarp: (_x: number, _y: number, d: { dropX: number; dropY: number }) => flights.push({ x: d.dropX, y: d.dropY }),
      },
      entities: () => new Map([[7, person]]),
      clockSec: () => 0,
      isFree: (x: number, y: number) => grid.isWalkable(x, y),
      thing: () => "Lamp",
      clockText: () => "08:00",
      stopTime() {}, hurry() {}, toast() {}, settle() {},
    } as unknown as ToyHost;
    return { toys: new ToyBox(host), flights, person };
  }

  test("everybody has one, with a name of their own and a pause after it", () => {
    expect(Object.keys(SIGNATURES).sort()).toEqual(skins.map((s) => s.id).sort());
    expect(new Set(Object.values(SIGNATURES).map((s) => s.name)).size).toBe(skins.length);
    for (const s of Object.values(SIGNATURES)) expect(s.cooldown).toBeGreaterThanOrEqual(2500);
  });

  test("every show runs from start to finish without leaving its canvas or filling the screen", () => {
    let outside = 0;
    const g = globalThis as { document?: unknown };
    const before = g.document;
    g.document = {
      createElement: () => {
        const c = { width: 0, height: 0, getContext: () => ({ fillStyle: "", fillRect: (x: number, y: number) => void (x >= c.width || y >= c.height ? outside++ : 0) }) };
        return c;
      },
    };
    try {
      const sprites = { get: () => ({ img: null, sx: 0, sy: 0, w: 40, h: 40 }) } as never;
      skins.forEach((s, skin) => {
        for (const dir of [0, 1, 2, 3]) {
          const { toys } = box({ x: -25, y: -15, dir, moving: false });
          toys.collect(0, -25, -15, sprites);
          SIGNATURES[s.id]!.show(toys["stage"](0, s.sprite, -25, -15, dir as Dir, dir * 13, 0));
          let most = 0;
          for (let t = 0; t < 9000; t += 90) {
            const { list, count } = toys.collect(t, -25 + t / 3000, -15, sprites);
            most = Math.max(most, count);
            for (let i = 0; i < count; i++) expect(Number.isFinite(list[i]!.x + list[i]!.y + list[i]!.z + list[i]!.w + list[i]!.rot)).toBe(true);
          }
          expect(most, s.id).toBeLessThanOrEqual(130);
          expect(most + toys["fades"].size + toys["spins"].size, s.id).toBeGreaterThan(0);
        }
      });
    } finally {
      g.document = before;
    }
    expect(outside).toBe(0);
  });

  test("no power ever puts anybody where the campus does not let them stand", () => {
    let moved = 0;
    for (let x = -38; x <= 46; x += 3) {
      for (let y = -26; y <= 26; y += 3) {
        if (!grid.isWalkable(x, y)) continue;
        for (const s of skins) {
          const { toys, flights } = box({ x, y, dir: ((x * 7 + y) & 3) as Dir, moving: false });
          SIGNATURES[s.id]!.act?.(toys["moves"](0) as SelfMoves, 5);
          for (const f of flights) {
            moved++;
            expect(grid.isWalkable(Math.round(f.x), Math.round(f.y)), `${s.id} ${x},${y}`).toBe(true);
            expect(Math.hypot(f.x - x, f.y - y)).toBeLessThanOrEqual(9);
          }
        }
      }
    }
    expect(moved).toBeGreaterThan(1000);
  });

  test("on the wire: often enough to be fun, not often enough to be weather", () => {
    const c = campus();
    c.put(c.sa, -25, -15);
    c.put(c.sb, -24, -14);
    c.step();
    for (let i = 0; i < 10; i++) {
      c.play(c.a, { k: "sig", x: 0, y: 0, a: 9 });
      c.play(c.a, { k: "fly", x: -25, y: -15, tx: -25, ty: -12, a: 4 });
      c.step(300);
    }
    const kinds = c.b.heard.map((e) => e.k);
    expect(kinds.filter((k) => k === "sig")).toHaveLength(2);
    // The dash that goes with it is not swallowed
    expect(kinds.slice(0, 2)).toEqual(["sig", "fly"]);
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
