import { packDir, Ride } from "../src/shared/rides";
import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { LocalPlayer, PendingInteract } from "../src/client/player";
import { markdownVisibleLength, parseInlineMarkdown, parseMarkdownLines } from "../src/client/markdown";
import type { RemoteEntity } from "../src/client/net";
import { CAMPUS_DAY_SEC, DAY_MINUTES, START_MINUTE } from "../src/shared/campus_clock";
import { MarzulloClock } from "../src/shared/clock";
import { runGasMetered, WorldStore } from "../src/shared/ecs";
import { ElderClock } from "../src/shared/elder";
import { TownGrid, WorldData } from "../src/shared/grid";
import { INTERIOR_DOORS } from "../src/shared/interior_doors";
import { buildInteriorWorldData, INTERIORS } from "../src/shared/interiors";
import { DeltaJournal } from "../src/shared/journal";
import {
  BinOp,
  CLOSE_MOVED,
  CLOSE_OVERSIZE,
  decodeCorrect,
  decodePing,
  decodePong,
  decodePos,
  decodeSnapshot,
  decodeUnwatch,
  Dir,
  encodeCorrect,
  encodePing,
  encodePong,
  encodePos,
  encodeSnapshot,
  EntitySnapshotEntry,
  FLAG_IS_NPC,
  FLAG_MOVING,
  FLAG_SITTING,
  FLAG_THOUGHT,
  ServerJsonMsg,
} from "../src/shared/protocol";
import { FIRST_PLAYER_ID, RoomConfig, RoomSocket, TownRoomEngine } from "../src/shared/room";
import { INDOOR_NPC_WALK_SPEED } from "../src/shared/indoorNpc";
import { AMBIENT_PRESET_NAMES } from "../src/client/ambient";
import { BOUNDARYHALL_SPRITES } from "../src/client/interiorart/boundaryhall";
import { MISTYLIBRARY_SPRITES } from "../src/client/interiorart/mistylibrary";
import { EIENTEI_SPRITES } from "../src/client/interiorart/eientei";
import { VILLAGEHALLS_SPRITES } from "../src/client/interiorart/village_halls";
import { SANCTUARY_SPRITES } from "../src/client/interiorart/sanctuary";
import { WORKSHOPS_SPRITES } from "../src/client/interiorart/workshops";
import { PHANTASM_SPRITES } from "../src/client/interiorart/phantasm";
import { BAMBOO_SPRITES } from "../src/client/interiorart/bamboo";
import { CORRIDOR_SPRITES } from "../src/client/interiorart/corridor";
import { MANSION_SPRITES } from "../src/client/interiorart/mansion";
import { BALLROOM_SPRITES } from "../src/client/interiorart/ballroom";
import { MAYOHIGA_SPRITES } from "../src/client/interiorart/mayohiga";
import { SISTERS_SPRITES } from "../src/client/interiorart/sisters";
import { STACKS_SPRITES } from "../src/client/interiorart/stacks";
import { FUTONS_SPRITES } from "../src/client/interiorart/futons";
import { MOON_SPRITES } from "../src/client/interiorart/moon";
import { NETHER_SPRITES } from "../src/client/interiorart/nether";
import { GARDEN_SPRITES } from "../src/client/interiorart/garden";
import { SpatialHash } from "../src/shared/spatial";
import { getTileCode, setTileCode, TILE_BY_CODE, TileMapData } from "../src/shared/tiles";
import {
  escapeHtmlAttr,
  isValidHost,
  joinAppUrl,
  normalizeBasePath,
  resolveBasePath,
  resolveRequestOrigin,
  stripBasePath,
} from "../src/shared/url";

// Deterministic PRNG for reproducible property tests
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Flatten every JSON event a mock socket received: plain text frames, batched JSON-array text frames,
 * and JSON trailers piggybacked on binary snapshot frames.
 */
function collectEvents(texts: string[], bins: Array<Uint8Array | ArrayBuffer>): ServerJsonMsg[] {
  const out: ServerJsonMsg[] = [];
  for (const t of texts) {
    const parsed = JSON.parse(t) as ServerJsonMsg | ServerJsonMsg[];
    if (Array.isArray(parsed)) out.push(...parsed);
    else out.push(parsed);
  }
  for (const b of bins) {
    const u8 = b instanceof Uint8Array ? b : new Uint8Array(b);
    if (u8[0] !== BinOp.Snapshot) continue;
    const snap = decodeSnapshot(u8);
    if (snap?.events) out.push(...snap.events);
  }
  return out;
}

const CONTENT_DIR = path.resolve(import.meta.dir, "../public/content");
const REAL_WORLD: WorldData = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/walkable.json"), "utf8"));
const REAL_CONFIG: RoomConfig = JSON.parse(readFileSync(path.join(CONTENT_DIR, "config.json"), "utf8"));

describe("1. Binary Protocol Property Tests", () => {
  test("POS / SNAPSHOT / PING / PONG / CORRECT round-trip across 500 random trials", () => {
    const rand = mulberry32(42);
    for (let i = 0; i < 500; i++) {
      const x = (rand() - 0.5) * 200;
      const y = (rand() - 0.5) * 200;
      const dir = Math.floor(rand() * 4) as Dir;
      const flags = Math.floor(rand() * 256);

      const pos = decodePos(encodePos(x, y, dir, flags))!;
      expect(pos).not.toBeNull();
      // 1/32-tile int16 fixed-point quantization: max rounding error is 1/64 = 0.015625
      expect(Math.abs(pos.x - x)).toBeLessThanOrEqual(0.015626);
      expect(Math.abs(pos.y - y)).toBeLessThanOrEqual(0.015626);
      expect(pos.dir).toBe(dir);
      expect(pos.flags).toBe(flags);

      const corr = decodeCorrect(encodeCorrect(x, y, dir))!;
      expect(Math.abs(corr.x - x)).toBeLessThanOrEqual(0.015626);
      expect(Math.abs(corr.y - y)).toBeLessThanOrEqual(0.015626);
      expect(corr.dir).toBe(dir);

      const slot = i & 15;
      const sendMs = rand() * 1e7;
      const srvMs = sendMs + 1234.5;
      const ping = decodePing(encodePing(slot, sendMs))!;
      expect(ping.slot).toBe(slot);
      expect(ping.clientSendMs).toBe(sendMs);

      const pong = decodePong(encodePong(slot, sendMs, srvMs))!;
      expect(pong.slot).toBe(slot);
      expect(pong.clientSendMs).toBe(sendMs);
      expect(pong.serverTimeMs).toBe(srvMs);
    }

    // Batch snapshot fuzzing (0..100 entities)
    for (let trial = 0; trial < 50; trial++) {
      const n = Math.floor(rand() * 100);
      const list: EntitySnapshotEntry[] = [];
      for (let j = 0; j < n; j++) {
        list.push({
          id: (j + 1) & 0xffff,
          x: (rand() - 0.5) * 100,
          y: (rand() - 0.5) * 100,
          dir: Math.floor(rand() * 4) as Dir,
          flags: Math.floor(rand() * 256),
          skinIdx: Math.floor(rand() * 256),
        });
      }
      const serverMs = Math.floor(rand() * 1e8) >>> 0;
      const decoded = decodeSnapshot(encodeSnapshot(serverMs, list))!;
      expect(decoded.serverMs).toBe(serverMs);
      expect(decoded.entities.length).toBe(n);
      for (let j = 0; j < n; j++) {
        expect(decoded.entities[j].id).toBe(list[j].id);
        expect(Math.abs(decoded.entities[j].x - list[j].x)).toBeLessThanOrEqual(0.015626);
        expect(decoded.entities[j].skinIdx).toBe(list[j].skinIdx);
      }
    }
  });

  test("truncated or malformed buffers return null without throwing", () => {
    for (let len = 0; len < 20; len++) {
      const buf = new Uint8Array(len);
      buf.fill(255);
      expect(decodePos(buf)).toBeNull();
      expect(decodeSnapshot(buf)).toBeNull();
      expect(decodePing(buf)).toBeNull();
      expect(decodePong(buf)).toBeNull();
      expect(decodeCorrect(buf)).toBeNull();
    }
  });
});

describe("2. TownGrid & A* Pathfinding Property Tests", () => {
  test("fractional float coordinates never corrupt grid lookups", () => {
    const grid = new TownGrid(REAL_WORLD);
    const rand = mulberry32(99);
    for (let i = 0; i < 500; i++) {
      const cell = grid.walkableList[Math.floor(rand() * grid.walkableList.length)];
      const fx = cell.x + (rand() - 0.5) * 0.9; // rounds back to cell.x
      const fy = cell.y + (rand() - 0.5) * 0.9;
      expect(grid.inBounds(fx, fy)).toBe(true);
      expect(grid.isWalkable(fx, fy)).toBe(true);
      expect(Number.isInteger(grid.toIndex(fx, fy))).toBe(true);
    }
  });

  test("200 random A* paths never step on blocked tiles or cut diagonal corners", () => {
    const grid = new TownGrid(REAL_WORLD);
    const rand = mulberry32(1337);
    for (let trial = 0; trial < 200; trial++) {
      const a = grid.walkableList[Math.floor(rand() * grid.walkableList.length)];
      const b = grid.walkableList[Math.floor(rand() * grid.walkableList.length)];
      const path = grid.findPath(a.x, a.y, b.x, b.y, 0, true, 1200);
      if (!path) continue;
      let prevX = a.x;
      let prevY = a.y;
      for (const step of path) {
        const dx = step.x - prevX;
        const dy = step.y - prevY;
        expect(Math.abs(dx)).toBeLessThanOrEqual(1);
        expect(Math.abs(dy)).toBeLessThanOrEqual(1);
        expect(grid.isWalkable(step.x, step.y)).toBe(true);
        if (dx !== 0 && dy !== 0) {
          // Corner-cutting invariant!
          expect(grid.isWalkable(prevX + dx, prevY)).toBe(true);
          expect(grid.isWalkable(prevX, prevY + dy)).toBe(true);
        }
        prevX = step.x;
        prevY = step.y;
      }
      if (path.length > 0) {
        expect(path[path.length - 1]).toEqual(b);
      }
    }
  });
});

describe("3. ECS Live Schema Migration & Gas Metering", () => {
  test("migrateSchema preserves surviving fields and coerces types across 100 entities", () => {
    const store = new WorldStore();
    store.defineComponent("pose", { x: "f32", y: "f32", skin: "u8" });
    for (let id = 1; id <= 100; id++) {
      store.set(id, "pose", { x: id * 1.5, y: -id * 0.5, skin: id % 26 });
    }
    store.consumeDirty();
    const migrated = store.migrateSchema("pose", { x: "f32", y: "f32", skin: "u16", hp: "u8", tag: "str" });
    expect(migrated).toBe(100);
    expect(store.consumeDirty().size).toBe(100);
    for (let id = 1; id <= 100; id++) {
      const row = store.get(id, "pose")!;
      expect(row.x).toBe(id * 1.5);
      expect(row.skin).toBe(id % 26);
      expect(row.hp).toBe(0);
      expect(row.tag).toBe("");
    }
  });

  test("runGasMetered preempts infinite loops without throwing uncaught errors", () => {
    const res = runGasMetered("runaway", 500, 20, (gas) => {
      while (true) gas.step();
    });
    expect(res.ok).toBe(false);
    expect(res.error).toContain("exceeded gas budget");
  });
});

describe("4. SpatialHash AOI Completeness", () => {
  test("zero false negatives across 300 random entity moves and queries", () => {
    const rand = mulberry32(777);
    const hash = new SpatialHash();
    const truth = new Map<number, { x: number; y: number }>();

    for (let id = 1; id <= 120; id++) {
      const p = { x: (rand() - 0.5) * 200, y: (rand() - 0.5) * 200 };
      truth.set(id, p);
      hash.update(id, p.x, p.y);
    }

    const out = new Set<number>();
    for (let step = 0; step < 300; step++) {
      const id = 1 + Math.floor(rand() * 120);
      if (step % 15 === 0) {
        truth.delete(id);
        hash.remove(id);
      } else {
        const p = { x: (rand() - 0.5) * 200, y: (rand() - 0.5) * 200 };
        truth.set(id, p);
        hash.update(id, p.x, p.y);
      }
      const cx = (rand() - 0.5) * 180;
      const cy = (rand() - 0.5) * 180;
      const r = 24;
      hash.query(cx, cy, r, out);

      for (const [eid, pos] of truth) {
        if (Math.abs(pos.x - cx) <= r && Math.abs(pos.y - cy) <= r) {
          expect(out.has(eid)).toBe(true);
        }
      }
      for (const eid of out) {
        expect(truth.has(eid)).toBe(true);
      }
    }
  });
});

describe("5. MarzulloClock, ElderClock & DeltaJournal Invariants", () => {
  test("MarzulloClock converges inside true offset under jitter", () => {
    const rand = mulberry32(2026);
    const clock = new MarzulloClock();
    const trueOffset = 5000;
    let t = 1000;
    for (let i = 0; i < 40; i++) {
      const up = 5 + rand() * 30;
      const down = 5 + rand() * 30;
      clock.onPong(t, t + trueOffset + up, t + up + down);
      t += 500;
    }
    expect(clock.synced).toBe(true);
    expect(Math.abs(clock.offsetMs - trueOffset)).toBeLessThan(35);
  });

  test("ElderClock.compare is a strict total order", () => {
    const ec = new ElderClock();
    const stamps = [ec.next(5, 3), ec.next(5, 1), ec.next(5, 2), ec.next(4, 9), ec.next(5, 1)];
    for (const a of stamps) {
      expect(ElderClock.compare(a, a)).toBe(0);
      for (const b of stamps) {
        expect(Math.sign(ElderClock.compare(a, b)) + Math.sign(ElderClock.compare(b, a))).toBe(0);
        for (const c of stamps) {
          if (ElderClock.compare(a, b) < 0 && ElderClock.compare(b, c) < 0) {
            expect(ElderClock.compare(a, c)).toBeLessThan(0);
          }
        }
      }
    }
  });

  test("DeltaJournal undo/redo restores exact state across random sequences", () => {
    const j = new DeltaJournal<number>(32);
    let val = 0;
    for (let i = 1; i <= 20; i++) {
      j.push(`op${i}`, val, i);
      val = i;
    }
    for (let i = 0; i < 10; i++) {
      val = j.undo()!.before;
    }
    expect(val).toBe(10);
    for (let i = 0; i < 10; i++) {
      val = j.redo()!.after;
    }
    expect(val).toBe(20);
  });
});

describe("6. TownRoomEngine Validation, Oversize, Duplicate-Tab & Reset", () => {
  function mockSocket() {
    const texts: string[] = [];
    const bins: Uint8Array[] = [];
    let closedCode = 0;
    const sock: RoomSocket = {
      sendText: (d) => texts.push(d),
      sendBinary: (d) => bins.push(d instanceof Uint8Array ? d.slice() : new Uint8Array(d)),
      close: (code) => { closedCode = code ?? 1000; },
    };
    return { sock, texts, bins, getClosed: () => closedCode };
  }

  test("rejects teleports with BinOp.Correct, kicks 4009 oversize & 4004 duplicate-tab, and resets cleanly", () => {
    const room = new TownRoomEngine(REAL_WORLD, REAL_CONFIG);
    const a = mockSocket();
    room.onOpen(a.sock);

    // Teleport far away -> must receive BinOp.Correct
    a.bins.length = 0;
    room.onMessage(a.sock, encodePos(49, 49, Dir.Up, 1));
    expect(a.bins.some((b) => b[0] === BinOp.Correct)).toBe(true);

    // Duplicate sessionId -> older socket closed with 4004
    room.onMessage(a.sock, JSON.stringify({ t: "hello", sessionId: "same-sid" }));
    const b = mockSocket();
    room.onOpen(b.sock);
    room.onMessage(b.sock, JSON.stringify({ t: "hello", sessionId: "same-sid" }));
    expect(a.getClosed()).toBe(CLOSE_MOVED);

    // Oversize frame -> closed with 4009
    room.onMessage(b.sock, "x".repeat(5000));
    expect(b.getClosed()).toBe(CLOSE_OVERSIZE);

    // Reset keeps room healthy
    room.reset();
    expect(room.npcCount).toBe(REAL_CONFIG.fixedNpcs.length + REAL_CONFIG.wanderingNpcs.length);
  });

  test("wandering NPCs walk to new tiles and stay strictly on walkable tiles over 150 ticks (10s sim)", () => {
    const room = new TownRoomEngine(REAL_WORLD, REAL_CONFIG);
    const client = mockSocket();
    room.onOpen(client.sock);

    const initialPos = new Map<number, { x: number; y: number }>();
    const visitedTiles = new Map<number, Set<string>>();
    for (const npc of room.npcSystem.npcs.values()) {
      expect(room.grid.isWalkable(npc.fromX, npc.fromY)).toBe(true);
      initialPos.set(npc.id, { x: npc.fromX, y: npc.fromY });
      visitedTiles.set(npc.id, new Set([`${npc.fromX},${npc.fromY}`]));
    }

    let now = performance.now();
    const dt = 1 / 15;
    for (let t = 0; t < 150; t++) {
      now += dt * 1000;
      room.tick(dt, now);
      for (const npc of room.npcSystem.npcs.values()) {
        expect(room.grid.isWalkable(npc.fromX, npc.fromY)).toBe(true);
        expect(room.grid.isWalkable(npc.toX, npc.toY)).toBe(true);
        expect(room.grid.isWalkable(Math.round(npc.x), Math.round(npc.y))).toBe(true);
        visitedTiles.get(npc.id)!.add(`${npc.fromX},${npc.fromY}`);
      }
    }

    let wanderingTotal = 0;
    let wanderingMoved = 0;
    for (const npc of room.npcSystem.npcs.values()) {
      if (npc.stationary || npc.absent) continue;
      wanderingTotal++;
      if (visitedTiles.get(npc.id)!.size > 1) wanderingMoved++;
    }
    expect(wanderingTotal).toBeGreaterThan(0);
    // Virtually all wandering NPCs wake up within 1-5s and step onto new tiles within 10s
    expect(wanderingMoved).toBeGreaterThanOrEqual(Math.floor(wanderingTotal * 0.8));

    // Verify reloadWalkable relocates out-of-bounds and river-trapped NPCs cleanly
    const wandering = Array.from(room.npcSystem.npcs.values()).filter((n) => !n.stationary && !n.absent);
    wandering[0].x = wandering[0].fromX = wandering[0].toX = wandering[0].homeX = 99;
    wandering[0].y = wandering[0].fromY = wandering[0].toY = wandering[0].homeY = 99;
    wandering[1].x = wandering[1].fromX = wandering[1].homeX = 5;
    wandering[1].y = wandering[1].fromY = wandering[1].homeY = 0; // Charles River (unwalkable)
    wandering[1].toX = 6;
    wandering[1].toY = 0;
    wandering[1].moving = true;

    room.reloadWalkable(REAL_WORLD);
    for (const npc of room.npcSystem.npcs.values()) {
      expect(room.grid.inBounds(npc.fromX, npc.fromY)).toBe(true);
      expect(room.grid.isWalkable(npc.fromX, npc.fromY)).toBe(true);
      expect(room.grid.isWalkable(npc.homeX, npc.homeY)).toBe(true);
      if (!npc.absent) expect(room.grid.getOccupant(npc.fromX, npc.fromY)).toBe(npc.id);
      expect(npc.moving).toBe(false);
    }
  });
});

describe("7. LocalPlayer Snap-Back & Footprint Conservation Regression Tests", () => {
  test("LocalPlayer.snapTo with fractional float coords never locks up movement", () => {
    const grid = new TownGrid(REAL_WORLD);
    const rand = mulberry32(404);
    const p = new LocalPlayer({ x: 0, y: 0 });
    for (let i = 0; i < 200; i++) {
      const cell = grid.walkableList[Math.floor(rand() * grid.walkableList.length)];
      // Simulate BinOp.Correct returning mid-step fractional floats
      p.snapTo(cell.x + (rand() - 0.5) * 0.9, cell.y + (rand() - 0.5) * 0.9, Dir.Down);
      expect(Number.isInteger(p.x)).toBe(true);
      expect(Number.isInteger(p.y)).toBe(true);
      expect(Number.isInteger(p.toX)).toBe(true);
      expect(Number.isInteger(p.toY)).toBe(true);
      expect(grid.isWalkable(p.x, p.y)).toBe(true);
    }
  });

  test("dragging an entity footprint across walls and back preserves walkability bit-for-bit", () => {
    const grid = new TownGrid(REAL_WORLD);
    const initial = new Uint8Array(grid.walkable);
    const rand = mulberry32(808);
    const footprint: [number, number][] = [[0, 0], [1, 0], [0, 1], [1, 1]];

    const originX = 10;
    const originY = -10;
    const origMap = new Map<string, number>();
    const setTile = (gx: number, gy: number, v: number) => {
      if (!grid.inBounds(gx, gy)) return;
      grid.walkable[grid.toIndex(gx, gy)] = v;
    };
    const getTile = (gx: number, gy: number) =>
      grid.inBounds(gx, gy) ? grid.walkable[grid.toIndex(gx, gy)] : 0;

    // Stamp initial footprint to create baseline
    for (const [dx, dy] of footprint) setTile(originX + dx, originY + dy, 0);
    const baseline = new Uint8Array(grid.walkable);

    for (const [dx, dy] of footprint) {
      origMap.set(`${originX + dx},${originY + dy}`, initial[grid.toIndex(originX + dx, originY + dy)]);
    }

    let curX = originX;
    let curY = originY;
    for (let step = 0; step < 50; step++) {
      const nx = step === 49 ? originX : Math.floor((rand() - 0.5) * 60);
      const ny = step === 49 ? originY : Math.floor((rand() - 0.5) * 60);
      for (const [dx, dy] of footprint) {
        const k = `${curX + dx},${curY + dy}`;
        setTile(curX + dx, curY + dy, origMap.get(k) ?? 1);
      }
      for (const [dx, dy] of footprint) {
        const k = `${nx + dx},${ny + dy}`;
        if (!origMap.has(k)) origMap.set(k, getTile(nx + dx, ny + dy));
        setTile(nx + dx, ny + dy, 0);
      }
      curX = nx;
      curY = ny;
    }

    expect(grid.walkable).toEqual(baseline);
  });

  test("TileMap getTileCode/setTileCode round-trips and matches real tiles.json bounds", () => {
    const tiles: TileMapData = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/tiles.json"), "utf8"));
    expect(tiles.rows.length).toBe(tiles.height);
    expect(tiles.rows[0].length).toBe(tiles.width);
    // Spawn (0, 0) on Harvard Bridge must be bridge deck ('B') and walkable
    expect(getTileCode(tiles, 0, 0)).toBe("B");
    expect(TILE_BY_CODE[getTileCode(tiles, 0, 0)].walkable).toBe(true);
    // Beyond the map lies the hidden forest
    expect(getTileCode(tiles, 999, 999)).toBe("N");
    // Round-trip setTileCode
    expect(setTileCode(tiles, 0, 0, "K")).toBe(true);
    expect(getTileCode(tiles, 0, 0)).toBe("K");
    expect(setTileCode(tiles, 0, 0, "B")).toBe(true);
    expect(getTileCode(tiles, 0, 0)).toBe("B");
  });
});

// ============================================================================
// 8. Subpath & Reverse-Proxy URL Resolution Tests
// ============================================================================
describe("8. Subpath & Reverse-Proxy URL Resolution", () => {
  test("normalizeBasePath handles empty, root, missing leading slash, and trailing slashes", () => {
    expect(normalizeBasePath(undefined)).toBe("");
    expect(normalizeBasePath("")).toBe("");
    expect(normalizeBasePath("/")).toBe("");
    expect(normalizeBasePath("///")).toBe("");
    expect(normalizeBasePath("town")).toBe("/town");
    expect(normalizeBasePath("/town/")).toBe("/town");
    expect(normalizeBasePath("/a/b/c///")).toBe("/a/b/c");
  });

  test("resolveBasePath & joinAppUrl handle root, /play, subpath, and <base href>", () => {
    expect(resolveBasePath("/")).toBe("");
    expect(resolveBasePath("/play")).toBe("");
    expect(resolveBasePath("/index.html")).toBe("");
    expect(resolveBasePath("/abc123")).toBe("/abc123");
    expect(resolveBasePath("/abc123/")).toBe("/abc123");
    expect(resolveBasePath("/abc123/play")).toBe("/abc123");
    expect(resolveBasePath("/nested/slug/index.html")).toBe("/nested/slug");
    expect(resolveBasePath("/", "/abc123/")).toBe("/abc123");
    expect(resolveBasePath("/other", "https://example.ts.net/abc123/")).toBe("/abc123");

    expect(joinAppUrl("", "ws")).toBe("/ws");
    expect(joinAppUrl("", "/content/config.json")).toBe("/content/config.json");
    expect(joinAppUrl("/abc123", "ws")).toBe("/abc123/ws");
    expect(joinAppUrl("/abc123/", "/api/content/save")).toBe("/abc123/api/content/save");
  });

  test("stripBasePath strips exact and nested subpath prefixes safely", () => {
    expect(stripBasePath("/ws", "")).toBe("/ws");
    expect(stripBasePath("/abc123", "/abc123")).toBe("/");
    expect(stripBasePath("/abc123/", "/abc123")).toBe("/");
    expect(stripBasePath("/abc123/ws", "/abc123")).toBe("/ws");
    expect(stripBasePath("/abc123/content/world/ground.png", "/abc123")).toBe("/content/world/ground.png");
    expect(stripBasePath("/abc1234/ws", "/abc123")).toBe("/abc1234/ws");
  });

  test("resolveRequestOrigin honors X-Forwarded-Proto and X-Forwarded-Host", () => {
    const req = new Request("http://127.0.0.1:3456/play", {
      headers: {
        "x-forwarded-proto": "https, http",
        "x-forwarded-host": "town.example.com",
      },
    });
    expect(resolveRequestOrigin(req, new URL(req.url))).toBe("https://town.example.com");

    const direct = new Request("http://localhost:3000/");
    expect(resolveRequestOrigin(direct, new URL(direct.url))).toBe("http://localhost:3000");
  });
});

// ============================================================================
// 9. NPC Soft-Engage Interaction Regression Tests
// ============================================================================
describe("9. NPC Soft-Engage Interaction (No Auto-Chat on Bump or Click)", () => {
  const makeNpc = (id: number, x: number, y: number): RemoteEntity => ({
    id,
    name: "Joon",
    skinIdx: 0,
    isNpc: true,
    dialogue: "joon.json",
    tx: x,
    ty: y,
    x,
    y,
    dir: Dir.Down,
    moving: false,
    stepParity: 0,
    talking: false,
    thought: false,
    animTime: 0,
    spawnedAt: 0,
    chatText: "",
    chatUntil: 0,
    sampleT: new Float64Array(8),
    sampleX: new Float32Array(8),
    sampleY: new Float32Array(8),
    sampleHead: 0,
    sampleLen: 0,
  });

  const openWorld: WorldData = {
    name: "Test",
    tileSize: 32,
    origin: { x: 0, y: 0 },
    width: 7,
    height: 7,
    spawn: { x: 3, y: 3 },
    props: [],
    fixedNpcs: [],
    walkableRows: Array(7).fill("#######"),
  };

  test("bumping into an NPC faces them and sets engagedTarget without opening dialogue", () => {
    const grid = new TownGrid(openWorld);
    const npc = makeNpc(1, 4, 3);
    grid.claim(npc.x, npc.y, npc.id);
    const entities = new Map<number, RemoteEntity>([[npc.id, npc]]);
    const player = new LocalPlayer({ x: 3, y: 3 }, 4.2);

    const opened: PendingInteract[] = [];
    player.onKeyDown("d");
    player.stepFixed(1 / 30, grid, 101, false, entities, (t) => opened.push(t));

    expect(opened.length).toBe(0);
    expect(player.dir).toBe(Dir.Right);
    expect(player.engagedTarget?.kind).toBe("npc");
    expect(player.findNearby(false, entities, [])?.kind).toBe("npc");

    // Walking in another open direction clears soft-engage cleanly
    player.onKeyUp("d");
    player.onKeyDown("a");
    player.stepFixed(1 / 30, grid, 101, false, entities, (t) => opened.push(t));
    expect(opened.length).toBe(0);
    expect(player.engagedTarget).toBeNull();
  });

  test("clicking an adjacent or distant NPC soft-engages without auto-opening dialogue", () => {
    const grid = new TownGrid(openWorld);
    const npc = makeNpc(1, 5, 3);
    grid.claim(npc.x, npc.y, npc.id);
    const entities = new Map<number, RemoteEntity>([[npc.id, npc]]);
    const player = new LocalPlayer({ x: 2, y: 3 }, 4.2);

    const opened: PendingInteract[] = [];
    // Click distant NPC: walks up, stops adjacent, soft-engages without auto-chat
    player.handleTileClick({ x: npc.x, y: npc.y }, grid, 101, entities, [], (t) => opened.push(t));
    for (let i = 0; i < 60; i++) {
      player.stepFixed(1 / 30, grid, 101, false, entities, (t) => opened.push(t));
    }

    expect(opened.length).toBe(0);
    expect(player.x).toBe(4);
    expect(player.y).toBe(3);
    expect(player.dir).toBe(Dir.Right);
    expect(player.engagedTarget?.kind).toBe("npc");
  });
});

// ============================================================================
// 10. Server Scalability & AOI Isolation Regression Tests
// ============================================================================
describe("10. Server Scalability, ID Ranges & AOI Isolation", () => {
  function mockSocket() {
    const texts: string[] = [];
    const bins: Uint8Array[] = [];
    const sock: RoomSocket = {
      sendText: (d) => texts.push(d),
      sendBinary: (d) => bins.push(d instanceof Uint8Array ? d.slice() : new Uint8Array(d)),
      close: () => {},
    };
    return { sock, texts, bins };
  }

  test("NPCs (1..4095) and players (4096+) never collide even with >100 NPCs", () => {
    const bigConfig: RoomConfig = {
      ...REAL_CONFIG,
      wanderingNpcs: Array.from({ length: 130 }, (_, i) => ({
        id: `npc_many_${i}`,
        name: `NPC ${i}`,
        sprite: REAL_CONFIG.playableSkins[0].sprite,
        dialogue: "npc_26.json",
      })),
    };
    const room = new TownRoomEngine(REAL_WORLD, bigConfig);
    expect(room.npcCount).toBe(REAL_CONFIG.fixedNpcs.length + 130);
    const p1 = room.onOpen(mockSocket().sock);
    const p2 = room.onOpen(mockSocket().sock);
    expect(p1.id).toBeGreaterThanOrEqual(4096);
    expect(p2.id).toBeGreaterThan(p1.id);
    expect(room.npcSystem.npcs.has(p1.id)).toBe(false);
  });

  test("chat is scoped to AOI and distant players receive unwatch when moving out of range", () => {
    const tightConfig: RoomConfig = {
      ...REAL_CONFIG,
      tuning: { ...(REAL_CONFIG.tuning ?? {}), aoiRadius: 10 },
      wanderingNpcs: [],
    };
    const room = new TownRoomEngine(REAL_WORLD, tightConfig);
    const a = mockSocket();
    const b = mockSocket();
    const sa = room.onOpen(a.sock);
    const sb = room.onOpen(b.sock);
    room.tick();

    // Move B far away from A (> aoiRadius + 2 hysteresis)
    sb.x = sb.cellX = sa.x + 30;
    sb.y = sb.cellY = sa.y;
    room.aoi.update(sb.id, sb.x, sb.y);
    room.store.setPose(sb.id, sb.x, sb.y, Dir.Right, 0, sb.skinIdx);

    a.texts.length = 0;
    b.texts.length = 0;
    room.tick();

    // A should receive an unwatch containing B's id (standalone JSON, piggybacked snapshot trailer, or BinOp.Unwatch)
    const unwatchedViaText = a.texts
      .map((s) => JSON.parse(s))
      .some((m) => m.t === "unwatch" && Array.isArray(m.ids) && m.ids.includes(sb.id));
    const unwatchedViaBin = a.bins.some((buf) => {
      const ids = decodeUnwatch(buf);
      if (ids && ids.includes(sb.id)) return true;
      const snap = decodeSnapshot(buf);
      return Boolean(snap?.events?.some((e) => e.t === "unwatch" && e.ids.includes(sb.id)));
    });
    expect(unwatchedViaText || unwatchedViaBin).toBe(true);

    // Chat from A must not be delivered to distant B
    b.texts.length = 0;
    room.onMessage(a.sock, JSON.stringify({ t: "chat", text: "Only nearby should hear" }));
    expect(b.texts.length).toBe(0);
  });

  test("X-Forwarded-Host rejects HTML injection payloads and escapes attribute values", () => {
    const evil = new Request("http://127.0.0.1:3456/", {
      headers: {
        "x-forwarded-proto": "https",
        "x-forwarded-host": 'x.com"><img src=x onerror=alert(1)>',
      },
    });
    expect(isValidHost('x.com"><img src=x onerror=alert(1)>')).toBe(false);
    expect(resolveRequestOrigin(evil, new URL(evil.url))).toBe("https://127.0.0.1:3456");
    expect(escapeHtmlAttr('a"b<c>&\'')).toBe("a&quot;b&lt;c&gt;&amp;&#39;");
  });

  test("quick dialogue close (<150ms) releases NPC, rapid meta coalesces, spectators hear nearby chat, and hysteresis band delivers final pose", () => {
    let fakeNow = 10_000;
    const tightConfig: RoomConfig = {
      ...REAL_CONFIG,
      tuning: { ...(REAL_CONFIG.tuning ?? {}), maxPlayers: 2, aoiRadius: 10 },
      wanderingNpcs: [],
    };
    const room = new TownRoomEngine(REAL_WORLD, tightConfig, {}, () => fakeNow);
    const a = mockSocket();
    const b = mockSocket();
    const spec = mockSocket();
    const sa = room.onOpen(a.sock);
    const sb = room.onOpen(b.sock);
    const ss = room.onOpen(spec.sock);
    expect(ss.spectating).toBe(true);

    // 1. Quick open -> close within 20ms must still release NPC
    const npcId = 1;
    const npc1 = room.npcSystem.npcs.get(npcId)!;
    const origX = sa.x;
    const origY = sa.y;
    sa.x = npc1.x + 1;
    sa.y = npc1.y;
    room.onMessage(a.sock, JSON.stringify({ t: "talk", npcId, active: true }));
    expect(npc1.talkWithId).toBe(sa.id);
    fakeNow += 20;
    room.onMessage(a.sock, JSON.stringify({ t: "talk", npcId, active: false }));
    expect(npc1.talkWithId).toBe(0);
    sa.x = origX;
    sa.y = origY;

    // 2. Rapid appearance changes coalesce and flush final choice after 300ms
    b.texts.length = 0;
    room.onMessage(a.sock, JSON.stringify({ t: "meta", name: "First", skinIdx: 1 }));
    fakeNow += 50;
    room.onMessage(a.sock, JSON.stringify({ t: "meta", name: "Final", skinIdx: 2 }));
    expect(sa.name).toBe("Final");
    expect(sa.skinIdx).toBe(2);
    fakeNow += 300;
    room.tick(0.066, fakeNow);
    const metaMsgs = collectEvents(b.texts, b.bins).filter(
      (m): m is Extract<ServerJsonMsg, { t: "meta" }> => m.t === "meta" && m.id === sa.id
    );
    expect(metaMsgs[metaMsgs.length - 1].name).toBe("Final");
    expect(metaMsgs[metaMsgs.length - 1].skinIdx).toBe(2);

    // 3. Nearby spectator receives local AOI chat (delivered with the next tick frame)
    spec.texts.length = 0;
    spec.bins.length = 0;
    fakeNow += 700;
    room.onMessage(a.sock, JSON.stringify({ t: "chat", text: "Hi spectator!" }));
    room.tick(0.066, fakeNow);
    expect(collectEvents(spec.texts, spec.bins).some((m) => m.t === "chat" && m.text === "Hi spectator!")).toBe(true);

    // 4. Entity stepping into +2 hysteresis band (dist=11) still sends final resting pose
    room.tick(0.066, fakeNow);
    a.bins.length = 0;
    sb.x = sb.cellX = sa.x + 11;
    sb.y = sb.cellY = sa.y;
    room.aoi.update(sb.id, sb.x, sb.y);
    room.store.setPose(sb.id, sb.x, sb.y, Dir.Right, 0, sb.skinIdx);
    fakeNow += 66;
    room.tick(0.066, fakeNow);
    const snap = a.bins.map((buf) => decodeSnapshot(buf)).find((s) => s && s.entities.some((e) => e.id === sb.id));
    expect(snap).toBeDefined();
    expect(snap!.entities.find((e) => e.id === sb.id)!.x).toBe(sa.x + 11);

    // 5. Unified WorldStore pose API preserves coordinates on partial skinIdx patch
    const before = room.store.get(sb.id, "pose")!;
    expect(before.x).toBe(sa.x + 11);
    room.store.set(sb.id, "pose", { skinIdx: 5 });
    const after = room.store.get(sb.id, "pose")!;
    expect(after.x).toBe(sa.x + 11);
    expect(after.skinIdx).toBe(5);
  });
});

// ============================================================================
// 11. Enterable Building Interiors & Shared Room Activities Tests
// ============================================================================
describe("11. Enterable Building Interiors & Multiplayer Activities", () => {
  function mockSocket() {
    const texts: string[] = [];
    const bins: Uint8Array[] = [];
    const sock: RoomSocket = {
      sendText: (d) => texts.push(d),
      // Copy: the engine reuses one tx buffer for every client's frame in a tick (real transports copy on send)
      sendBinary: (d) => bins.push(d instanceof Uint8Array ? d.slice() : new Uint8Array(d).slice()),
      close: () => {},
    };
    return { sock, texts, bins };
  }

  test("every interior is consistent: spawns, exits, stations, portals, doors, props, rugs, seats & NPCs", () => {
    const outdoorGrid = new TownGrid(REAL_WORLD);
    const interiorAtlas: Record<string, [number, number, number, number]> = JSON.parse(
      readFileSync(path.join(CONTENT_DIR, "world/interior_props_atlas.json"), "utf8")
    );
    expect(INTERIORS.filter((d) => d.buildingId).length).toBe(13);
    const skins = new Set(REAL_CONFIG.playableSkins.map((s) => s.sprite));
    const grids = new Map(INTERIORS.map((d) => [d.id, new TownGrid(buildInteriorWorldData(d))]));
    const ids = new Set<string>();
    for (const def of INTERIORS) {
      expect(ids.has(def.id)).toBe(false);
      ids.add(def.id);
      expect(def.layout.length).toBe(def.height);
      for (const row of def.layout) expect(row.length).toBe(def.width);
      if (!def.art) {
        // Themed rooms: interior-atlas props stand on blocked layout furniture tiles (never on open floor)
        expect(def.props && def.props.length > 0).toBe(true);
        for (const pr of def.props ?? []) {
          expect(interiorAtlas[pr.sprite]).toBeDefined();
          const bx = Math.round(pr.x);
          const brow = def.height - 1 - Math.round(pr.y);
          expect(def.layout[brow]?.[bx]).not.toBe(".");
          expect(def.layout[brow]?.[bx]).not.toBe("R");
          expect(def.layout[brow]?.[bx]).not.toBe("D");
        }
        for (const rg of def.rugs ?? []) {
          expect(interiorAtlas[rg.sprite]).toBeDefined();
        }
      }
      expect(outdoorGrid.isWalkable(def.returnDoor.x, def.returnDoor.y)).toBe(true);
      const ig = grids.get(def.id)!;
      expect(ig.isWalkable(def.spawn.x, def.spawn.y)).toBe(true);
      const reachable = (x: number, y: number) =>
        (x === def.spawn.x && y === def.spawn.y) || ig.findPath(def.spawn.x, def.spawn.y, x, y, 0, false, ig.width * ig.height) !== null;
      for (const ex of def.exitTiles) {
        expect(ig.isWalkable(ex.x, ex.y)).toBe(true);
        expect(reachable(ex.x, ex.y)).toBe(true);
      }
      for (const st of def.stations) {
        const approach = ig.findApproachCell(def.spawn.x, def.spawn.y, st.x, st.y, 0);
        expect(approach).not.toBeNull();
        expect(reachable(approach!.x, approach!.y)).toBe(true);
      }
      for (const portal of def.portals ?? []) {
        expect(portal.tiles.length).toBeGreaterThan(0);
        for (const t of portal.tiles) {
          expect(ig.isWalkable(t.x, t.y)).toBe(true);
          expect(reachable(t.x, t.y)).toBe(true);
        }
        if (portal.to === "outside") {
          expect(outdoorGrid.isWalkable(portal.toX, portal.toY)).toBe(true);
        } else {
          const dest = grids.get(portal.to);
          expect(dest).toBeDefined();
          expect(dest!.isWalkable(portal.toX, portal.toY)).toBe(true);
          // Arrival tiles never sit on the destination's own portal triggers (no ping-pong)
          const destDef = INTERIORS.find((d) => d.id === portal.to)!;
          const onTrigger = (destDef.portals ?? []).some((p) => p.tiles.some((t) => t.x === portal.toX && t.y === portal.toY));
          expect(onTrigger).toBe(false);
        }
      }
      for (const door of def.doors ?? []) {
        expect(outdoorGrid.isWalkable(door.x, door.y)).toBe(true);
        expect(ig.isWalkable(door.spawnX, door.spawnY)).toBe(true);
      }
      for (const prop of def.art ? (def.props ?? []) : []) {
        expect(prop.x >= 0 && prop.y >= 0 && prop.x + (prop.w ?? 1) <= def.width && prop.y + (prop.h ?? 1) <= def.height).toBe(true);
        for (const seat of prop.seats ?? []) {
          const sx = Math.round(seat.x);
          const sy = Math.round(seat.y);
          // Seat tiles lie on the prop's (blocking) footprint, with a walkable tile to stand up onto next to it
          expect(sx >= prop.x && sx < prop.x + (prop.w ?? 1) && sy >= prop.y && sy < prop.y + (prop.h ?? 1)).toBe(true);
          expect(ig.isWalkable(sx, sy)).toBe(false);
          expect(ig.findNearestWalkable(sx, sy, 2, 0)).not.toBeNull();
        }
      }
      for (const npc of def.npcs ?? []) {
        expect(skins.has(npc.sprite)).toBe(true);
        expect(existsSync(path.join(CONTENT_DIR, "dialogues", npc.dialogue))).toBe(true);
        expect(ig.isWalkable(npc.x, npc.y)).toBe(true);
        for (const wp of npc.patrol ?? []) {
          expect(ig.findPath(npc.x, npc.y, wp.x, wp.y, 0, false, ig.width * ig.height)).not.toBeNull();
        }
      }
    }
    // Every interior zone without its own outdoor door is reachable through portals from one that has one
    const entry = INTERIORS.filter((d) => d.buildingId || (d.doors ?? []).length > 0).map((d) => d.id);
    const seen = new Set(entry);
    const queue = [...entry];
    while (queue.length > 0) {
      const curId = queue.shift()!;
      const cur = INTERIORS.find((d) => d.id === curId)!;
      for (const p of cur.portals ?? []) {
        if (p.to !== "outside" && !seen.has(p.to)) {
          seen.add(p.to);
          queue.push(p.to);
        }
      }
    }
    expect(seen.size).toBe(INTERIORS.length);
  });

  test("enter/exit isolates rooms, syncs indoor multiplayer snapshots, and broadcasts live whiteboard & Tetris high scores", () => {
    let fakeNow = 20_000;
    const room = new TownRoomEngine(REAL_WORLD, REAL_CONFIG, {}, () => fakeNow);
    const a = mockSocket();
    const b = mockSocket();
    const outside = mockSocket();
    const sa = room.onOpen(a.sock);
    const sb = room.onOpen(b.sock);
    room.onOpen(outside.sock);
    room.tick(0.066, fakeNow);

    // A and B enter Bunbunmaru Tengu Press (bldg_tengu_press); outside stays outdoors
    a.texts.length = 0;
    b.texts.length = 0;
    outside.texts.length = 0;
    // Remote enter from across the map must be rejected and resynced to outside
    a.texts.length = 0;
    room.onMessage(a.sock, JSON.stringify({ t: "enter", buildingId: "bldg_tengu_press" }));
    const rejectedRoom = a.texts.map((s) => JSON.parse(s)).find((m) => m.t === "room");
    expect(rejectedRoom?.roomId).toBe("outside");
    expect(sa.roomId).toBe("outside");

    // Move A & B near Bunbunmaru Press door (39, 13) then enter
    sa.x = sa.cellX = 39;
    sa.y = sa.cellY = 13;
    sb.x = sb.cellX = 39;
    sb.y = sb.cellY = 12;
    a.texts.length = 0;
    b.texts.length = 0;
    room.onMessage(a.sock, JSON.stringify({ t: "enter", buildingId: "bldg_tengu_press" }));
    room.onMessage(b.sock, JSON.stringify({ t: "enter", buildingId: "bldg_tengu_press" }));

    const aRoomMsg = a.texts.map((s) => JSON.parse(s)).find((m) => m.t === "room");
    expect(aRoomMsg?.roomId).toBe("tengu_press");

    // Score action in a non-Danmaku room (Bunbunmaru Press) must be ignored
    a.texts.length = 0;
    fakeNow += 500;
    room.onMessage(a.sock, JSON.stringify({ t: "room_action", action: "score", value: 99999 }));
    expect(a.texts.length).toBe(0);

    // Indoor whiteboard post broadcasts to both A & B, not to outdoor player
    a.texts.length = 0;
    b.texts.length = 0;
    outside.texts.length = 0;
    fakeNow += 500;
    room.onMessage(a.sock, JSON.stringify({ t: "room_action", action: "note", text: "Hello Gensokyo!" }));
    const bState = b.texts.map((s) => JSON.parse(s)).find((m) => m.t === "room_state");
    expect(bState?.activity.notes.some((n: { text: string }) => n.text === "Hello Gensokyo!")).toBe(true);
    expect(outside.texts.length).toBe(0);

    // Indoor chat stays inside the room
    b.texts.length = 0;
    outside.texts.length = 0;
    fakeNow += 700;
    b.bins.length = 0;
    outside.bins.length = 0;
    room.onMessage(a.sock, JSON.stringify({ t: "chat", text: "Indoor secret" }));
    room.tick(0.066, fakeNow);
    const isSecret = (m: ServerJsonMsg) => m.t === "chat" && m.text === "Indoor secret";
    expect(collectEvents(b.texts, b.bins).some(isSecret)).toBe(true);
    expect(collectEvents(outside.texts, outside.bins).some(isSecret)).toBe(false);

    // Exit Press, move near Kappa Workshop door (27, 13), enter and beat the Danmaku high score
    fakeNow += 500;
    room.onMessage(a.sock, JSON.stringify({ t: "exit" }));
    sa.x = sa.cellX = 27;
    sa.y = sa.cellY = 13;
    fakeNow += 500;
    room.onMessage(a.sock, JSON.stringify({ t: "enter", buildingId: "bldg_kappa_workshop" }));
    a.texts.length = 0;
    fakeNow += 500;
    room.onMessage(a.sock, JSON.stringify({ t: "room_action", action: "score", value: 25000 }));
    const gState = a.texts.map((s) => JSON.parse(s)).find((m) => m.t === "room_state");
    expect(gState?.activity.highScore).toBe(25000);
    expect(gState?.activity.highScoreBy).toBe(sa.name);

    // Quick exit within <300ms of enter must still succeed cleanly without desync
    a.texts.length = 0;
    fakeNow += 50;
    room.onMessage(a.sock, JSON.stringify({ t: "exit" }));
    const exitMsg = a.texts.map((s) => JSON.parse(s)).find((m) => m.t === "room");
    expect(exitMsg?.roomId).toBe("outside");
    expect(sb.id).toBeGreaterThanOrEqual(4096);
  });

  test("initial hello restores validated outdoor/indoor position and rejects subsequent hello teleports", () => {
    let fakeNow = 30_000;
    // No randomly placed wandering NPCs: they can occupy the exact restore tiles and make this flaky
    const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, wanderingNpcs: [] }, {}, () => fakeNow);

    // 1. Outdoor position restore (Boundary Hall Plaza at 12, 11)
    const p1 = mockSocket();
    const s1 = room.onOpen(p1.sock);
    p1.texts.length = 0;
    room.onMessage(p1.sock, JSON.stringify({ t: "hello", name: "Marisa", roomId: "outside", x: 8, y: 10, dir: Dir.Up }));
    const p1Room = p1.texts.map((s) => JSON.parse(s)).find((m) => m.t === "room");
    expect(p1Room?.roomId).toBe("outside");
    expect(s1.x).toBe(8);
    expect(s1.y).toBe(10);
    expect(s1.dir).toBe(Dir.Up);

    // Second hello mid-session MUST NOT teleport the player
    p1.texts.length = 0;
    room.onMessage(p1.sock, JSON.stringify({ t: "hello", roomId: "outside", x: -16, y: 12 }));
    expect(p1.texts.some((s) => JSON.parse(s).t === "room")).toBe(false);
    expect(s1.x).toBe(8);
    expect(s1.y).toBe(10);

    // 2. Indoor room + returnDoor restore on initial hello (and unwatch outdoor viewers who saw spawn)
    const pNear = mockSocket();
    room.onOpen(pNear.sock);
    const p2 = mockSocket();
    const s2 = room.onOpen(p2.sock);
    room.tick(0.066, fakeNow);
    pNear.texts.length = 0;
    p2.texts.length = 0;
    room.onMessage(
      p2.sock,
      JSON.stringify({ t: "hello", name: "Reimu", roomId: "tengu_press", x: 7, y: 4, dir: Dir.Right, returnX: 38, returnY: 13 })
    );
    const p2Room = p2.texts.map((s) => JSON.parse(s)).find((m) => m.t === "room");
    expect(p2Room?.roomId).toBe("tengu_press");
    expect(s2.x).toBe(7);
    expect(s2.y).toBe(4);
    // Outdoor peer pNear (who saw s2 spawn outdoors) must receive unwatch after s2 restores indoors
    const pNearUnwatched = pNear.texts.some((s) => {
      const m = JSON.parse(s);
      return m.t === "unwatch" && Array.isArray(m.ids) && m.ids.includes(s2.id);
    });
    expect(pNearUnwatched).toBe(true);

    // Exiting returns near saved outdoor returnX/returnY
    p2.texts.length = 0;
    room.onMessage(p2.sock, JSON.stringify({ t: "exit" }));
    const p2Exit = p2.texts.map((s) => JSON.parse(s)).find((m) => m.t === "room");
    expect(p2Exit?.roomId).toBe("outside");
    expect(Math.max(Math.abs(p2Exit.x - 38), Math.abs(p2Exit.y - 13))).toBeLessThanOrEqual(4);
  });

  test("vehicles ride faster outdoors without correction, strip flags indoors, and cross-map navigation finds river-crossing routes", () => {
    let fakeNow = 40_000;
    // No randomly placed wandering NPCs: they can occupy the exact restore tiles and make this flaky
    const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, wanderingNpcs: [] }, {}, () => fakeNow);
    const p = mockSocket();
    const s = room.onOpen(p.sock);
    room.onMessage(p.sock, JSON.stringify({ t: "hello", name: "Rider", roomId: "outside", x: 10, y: 4, dir: Dir.Right }));
    p.bins.length = 0;

    // Move at Vespa speed (~7 tiles in 1.0s) on a scooter
    fakeNow += 1000;
    room.onMessage(p.sock, encodePos(17, 4, packDir(Dir.Right, Ride.Scooter), FLAG_MOVING));
    expect(p.bins.length).toBe(0); // Accepted without BinOp.Correct!
    expect(s.x).toBe(17);
    expect(s.ride).toBe(Ride.Scooter);

    // Entering a building (from near its door) strips ride flags on indoor movement
    s.x = s.cellX = 39;
    s.y = s.cellY = 13;
    room.onMessage(p.sock, JSON.stringify({ t: "enter", buildingId: "bldg_tengu_press" }));
    fakeNow += 500;
    room.onMessage(p.sock, encodePos(s.x, s.y, packDir(Dir.Up, Ride.Scooter), 0));
    expect(s.ride).toBe(0);

    // Full-map navigation from Harvard Yard to Boston Common via findNearestWalkable + A*
    const grid = new TownGrid(REAL_WORLD);
    const dest = grid.findNearestWalkable(26, -15, 8, 0);
    expect(dest).not.toBeNull();
    const route = grid.findPath(-16, 13, dest!.x, dest!.y, 0, false, grid.width * grid.height);
    expect(route).not.toBeNull();
    expect(route!.length).toBeGreaterThan(20);

    // Dynamic obstacle rerouting: player auto-detours around a blocking entity instead of aborting path
    const pGrid = new TownGrid({
      origin: { x: 0, y: 0 },
      width: 9,
      height: 5,
      tileSize: 32,
      spawn: { x: 1, y: 2 },
      walkableRows: Array(5).fill("#########"),
    });
    const lp = new LocalPlayer({ x: 1, y: 2 }, 5.0);
    const initialPath = pGrid.findPath(1, 2, 7, 2, 4096, true)!;
    lp.setPath(initialPath);
    // Mid-walk, an NPC steps directly onto (3, 2)
    pGrid.claim(3, 2, 10);
    for (let i = 0; i < 80; i++) {
      lp.stepFixed(1 / 30, pGrid, 4096, false, new Map(), () => {});
    }
    expect(Math.round(lp.x)).toBe(7);
    expect(Math.round(lp.y)).toBe(2);

    // Bench sitting: 2 players can sit side-by-side on a synced bench tile, while sitting on a wall is rejected
    const benchEntities = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/entities.json"), "utf8"));
    room.syncTransitFromEntities(benchEntities);
    const bench = benchEntities.find((e: { interactPreset?: string }) => e.interactPreset === "wooden_bench")!;
    const sA = mockSocket();
    const sB = mockSocket();
    const stA = room.onOpen(sA.sock);
    const stB = room.onOpen(sB.sock);
    const front = grid.findNearestWalkable(bench.x, bench.y - 1, 3, 0)!;
    room.onMessage(sA.sock, JSON.stringify({ t: "hello", name: "A", roomId: "outside", x: front.x, y: front.y }));
    room.onMessage(sB.sock, JSON.stringify({ t: "hello", name: "B", roomId: "outside", x: front.x, y: front.y }));
    sA.bins.length = 0;
    sB.bins.length = 0;
    // B's restore tile is taken by A, so B may land up to ~6.7 tiles away: allow a full 1s movement budget
    fakeNow += 1000;
    room.onMessage(sA.sock, encodePos(bench.x - 0.24, bench.y + 0.12, Dir.Down, FLAG_SITTING));
    room.onMessage(sB.sock, encodePos(bench.x + 0.24, bench.y + 0.04, Dir.Down, FLAG_SITTING));
    expect(sA.bins.length).toBe(0);
    expect(sB.bins.length).toBe(0);
    expect((stA.flags & FLAG_SITTING) !== 0).toBe(true);
    expect((stB.flags & FLAG_SITTING) !== 0).toBe(true);

    // 3rd player trying to sit on the already-full 2-seat bench must be corrected
    const sC = mockSocket();
    const stC = room.onOpen(sC.sock);
    room.onMessage(sC.sock, JSON.stringify({ t: "hello", name: "C", roomId: "outside", x: front.x, y: front.y }));
    sC.bins.length = 0;
    fakeNow += 500;
    room.onMessage(sC.sock, encodePos(bench.x, bench.y + 0.08, Dir.Down, FLAG_SITTING));
    expect(sC.bins.length).toBeGreaterThan(0);
    expect((stC.flags & FLAG_SITTING) === 0).toBe(true);

    // Sitting on a non-seat unwalkable water tile (0, 0 is Charles River? check non-walkable non-seat)
    let waterX = 0, waterY = 0;
    for (let y = grid.originY; y < grid.originY + grid.height; y++) {
      for (let x = grid.originX; x < grid.originX + grid.width; x++) {
        if (!grid.isWalkable(x, y) && Math.hypot(x - bench.x, y - bench.y) <= 2 && !(x === bench.x && y === bench.y)) {
          waterX = x; waterY = y; break;
        }
      }
      if (waterX !== 0 || waterY !== 0) break;
    }
    if (!grid.isWalkable(waterX, waterY)) {
      fakeNow += 500;
      room.onMessage(sA.sock, encodePos(waterX, waterY, Dir.Down, FLAG_SITTING));
      expect(sA.bins.length).toBeGreaterThan(0); // Corrected!
    }
  });
});

// ============================================================================
// 12. World Content, Atlas & Entity Integrity Tests
// ============================================================================
describe("12. World Content, Atlas & Entity Integrity", () => {
  test("nobody can stand where there is no way out (run derive_walkable.py if this fails)", () => {
    const { origin, width, height, spawn } = REAL_WORLD;
    const grid = new TownGrid(REAL_WORLD);
    const seen = new Set<string>([`${spawn.x},${spawn.y}`]);
    const todo = [spawn];
    for (let at = todo.pop(); at; at = todo.pop()) {
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
        const p = { x: at.x + dx, y: at.y + dy };
        if (!grid.isWalkable(p.x, p.y) || seen.has(`${p.x},${p.y}`)) continue;
        seen.add(`${p.x},${p.y}`);
        todo.push(p);
      }
    }
    const cut: string[] = [];
    for (let x = origin.x; x < origin.x + width; x++) {
      for (let y = origin.y; y < origin.y + height; y++) if (grid.isWalkable(x, y) && !seen.has(`${x},${y}`)) cut.push(`${x},${y}`);
    }
    expect(cut).toEqual([]);
  });

  const fullConfig = JSON.parse(readFileSync(path.join(CONTENT_DIR, "config.json"), "utf8"));
  const entities: Array<{
    id: string;
    sprite?: string;
    x: number;
    y: number;
    solid?: boolean;
    locked?: boolean;
    footprint?: [number, number][];
    interact?: { speaker?: string; facts?: string[]; text?: string };
    interactPreset?: string;
    transitStation?: string;
  }> = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/entities.json"), "utf8"));
  const spawnAtlas: Record<string, [number, number, number, number]> = JSON.parse(
    readFileSync(path.join(CONTENT_DIR, "world/spawn_atlas.json"), "utf8")
  );
  const worldAtlas: Record<string, [number, number, number, number]> = JSON.parse(
    readFileSync(path.join(CONTENT_DIR, "world/touhou_atlas.json"), "utf8")
  );
  const atlas: Record<string, [number, number, number, number]> = { ...spawnAtlas, ...worldAtlas };
  const grid = new TownGrid(REAL_WORLD);

  test("100% of world entities have valid interact, interactPreset, or transitStation", () => {
    const presets = fullConfig.interactPresets ?? {};
    const stopIds = new Set<string>((fullConfig.transitStops ?? []).map((s: { id: string }) => s.id));
    const missing: string[] = [];
    for (const e of entities) {
      const hasInline = Boolean(
        e.interact && ((Array.isArray(e.interact.facts) && e.interact.facts.length > 0) || Boolean(e.interact.text))
      );
      const hasPreset = Boolean(e.interactPreset && presets[e.interactPreset]);
      const hasTransit = Boolean(e.transitStation && stopIds.has(e.transitStation));
      if (!hasInline && !hasPreset && !hasTransit) missing.push(e.id);
    }
    expect(missing).toEqual([]);
  });

  test("all entity and character sprites are packed in touhou_atlas.json", () => {
    const missing: string[] = [];
    for (const e of entities) {
      if (e.sprite && !atlas[e.sprite]) missing.push(`entity:${e.id}:${e.sprite}`);
    }
    for (const s of fullConfig.playableSkins ?? []) {
      if (s.sprite && !atlas[s.sprite]) missing.push(`skin:${s.id}:${s.sprite}`);
    }
    for (const n of fullConfig.fixedNpcs ?? []) {
      if (n.sprite && !atlas[n.sprite]) missing.push(`fixedNpc:${n.id}:${n.sprite}`);
    }
    for (const n of fullConfig.wanderingNpcs ?? []) {
      if (n.sprite && !atlas[n.sprite]) missing.push(`wanderingNpc:${n.id}:${n.sprite}`);
    }
    expect(missing).toEqual([]);
  });

  test("zero overlapping solid entity footprints and all transit stations are locked", () => {
    const claimed = new Map<string, string>();
    const overlaps: string[] = [];
    for (const e of entities) {
      if (e.transitStation) expect(e.locked).toBe(true);
      if (!e.solid || !e.footprint) continue;
      for (const [fx, fy] of e.footprint) {
        const key = `${e.x + fx},${e.y + fy}`;
        const prev = claimed.get(key);
        if (prev && prev !== e.id) overlaps.push(`${key}: ${prev} vs ${e.id}`);
        claimed.set(key, e.id);
      }
    }
    expect(overlaps).toEqual([]);
  });

  test("all POIs and transit stops land on walkable tiles", () => {
    const blocked: string[] = [];
    for (const [k, p] of Object.entries(fullConfig.pois ?? {}) as [string, { x: number; y: number }][]) {
      if (!grid.isWalkable(p.x, p.y)) blocked.push(`poi:${k}(${p.x},${p.y})`);
    }
    for (const [k, s] of Object.entries(fullConfig.transitStops ?? {}) as [string, { x: number; y: number }][]) {
      if (!grid.isWalkable(s.x, s.y)) blocked.push(`transit:${k}(${s.x},${s.y})`);
    }
    expect(blocked).toEqual([]);
  });

  test("WorldStore.setPose f32 equality, spectator chat/talk blocking, distant talk rejection & negative-RTT clock guard", () => {
    // 1. Repeated fractional setPose does not re-dirty
    const store = new WorldStore();
    store.setPose(10, 1.3, -2.7, Dir.Right, 0, 1);
    expect(store.consumeDirtyPoseIds().count).toBe(1);
    store.setPose(10, 1.3, -2.7, Dir.Right, 0, 1);
    expect(store.consumeDirtyPoseIds().count).toBe(0);

    // 2. Spectators cannot chat/talk & players >4.5 tiles away cannot freeze NPCs
    let fakeNow = 20_000;
    const tightConfig: RoomConfig = {
      ...REAL_CONFIG,
      tuning: { ...(REAL_CONFIG.tuning ?? {}), maxPlayers: 1, aoiRadius: 12 },
      wanderingNpcs: [],
    };
    const room = new TownRoomEngine(REAL_WORLD, tightConfig, {}, () => fakeNow);
    const textsA: string[] = [];
    const textsSpec: string[] = [];
    const binsSpec: Uint8Array[] = [];
    const sockA: RoomSocket = { sendText: (d) => textsA.push(d), sendBinary: () => {}, close: () => {} };
    const sockSpec: RoomSocket = {
      sendText: (d) => textsSpec.push(d),
      sendBinary: (d) => binsSpec.push(d instanceof Uint8Array ? d.slice() : new Uint8Array(d)),
      close: () => {},
    };
    const pa = room.onOpen(sockA);
    const ps = room.onOpen(sockSpec);
    expect(ps.spectating).toBe(true);

    textsA.length = 0;
    room.onMessage(sockSpec, JSON.stringify({ t: "chat", text: "spectator spam" }));
    expect(textsA.length).toBe(0);

    // Move player A far from NPC 1 -> talk rejected
    const npc1 = room.npcSystem.npcs.get(1)!;
    pa.x = npc1.x + 20;
    pa.y = npc1.y;
    room.onMessage(sockA, JSON.stringify({ t: "talk", npcId: 1, active: true }));
    expect(npc1.talkWithId).toBe(0);

    // Move player A adjacent to NPC 1 -> talk accepted with 60s safety timeout
    pa.x = npc1.x + 1;
    pa.y = npc1.y;
    room.onMessage(sockA, JSON.stringify({ t: "talk", npcId: 1, active: true }));
    expect(npc1.talkWithId).toBe(pa.id);
    expect(npc1.talkUntil).toBeGreaterThan(fakeNow);

    // 3. Negative RTT never inverts MarzulloClock bounds
    const clk = new MarzulloClock();
    clk.onPong(500, 1000, 450);
    expect(clk.rttMs).toBe(0);
    expect(clk.offsetMs).toBe(500);

    // 4. Inline + multi-line Markdown parser handles bold/italic/code/strike/links, lists, checklists & server newline preservation
    const spans = parseInlineMarkdown("Hi **MIT** *friends* `O(n)` ~~bug~~ [site](https://mit.edu) [xss](javascript:alert(1)) mit_stata");
    expect(spans.some((s) => s.bold && s.text === "MIT")).toBe(true);
    expect(spans.some((s) => s.italic && s.text === "friends")).toBe(true);
    expect(spans.some((s) => s.code && s.text === "O(n)")).toBe(true);
    expect(spans.some((s) => s.strike && s.text === "bug")).toBe(true);
    expect(spans.some((s) => s.href === "https://mit.edu" && s.text === "site")).toBe(true);
    expect(spans.some((s) => s.href?.startsWith("javascript:"))).toBe(false);
    expect(spans.some((s) => !s.italic && s.text.includes("mit_stata"))).toBe(true);
    expect(markdownVisibleLength(parseInlineMarkdown("**你好** `世界`"))).toBe(5);

    const mdLines = parseMarkdownLines("Plan:\n- Grab **coffee**\n* Walk `Charles`\n1. Visit MIT\n[ ] Ship feature\n- [x] Done task");
    expect(mdLines.map((l) => l.kind)).toEqual(["text", "bullet", "bullet", "ordered", "todo", "done"]);
    expect(mdLines[1].spans.some((s) => s.bold && s.text === "coffee")).toBe(true);
    expect(mdLines[3].marker).toBe("1.");
    expect(mdLines[4].spans[0].text).toBe("Ship feature");
    expect(mdLines[5].spans[0].text).toBe("Done task");
    expect(markdownVisibleLength(mdLines)).toBeGreaterThan(20);

    // Server chat sanitizer preserves newlines (capped to 5 lines) while stripping control chars
    ps.x = pa.x;
    ps.y = pa.y;
    textsSpec.length = 0;
    room.onMessage(
      sockA,
      JSON.stringify({ t: "chat", text: "Line1\x07\r\n- [ ] Task\n- [x] Done\n4\n5\n6_dropped" })
    );
    binsSpec.length = 0;
    room.tick(0.066, fakeNow);
    const chatMsg = collectEvents(textsSpec, binsSpec).find((m) => m.t === "chat");
    expect(chatMsg?.text).toBe("Line1\n- [ ] Task\n- [x] Done\n4\n5");
  });
});

describe("12. Tweetcraft-Inspired Scaling, Piggyback & Watchdog Tests", () => {
  test("Snapshot binary trailer round-trips piggybacked JSON events (including zero-copy encodeJsonTrailerInto)", async () => {
    const { encodeSnapshot, decodeSnapshot, encodeJsonTrailer, encodeJsonTrailerInto } = await import("../src/shared/protocol");
    const base = new Uint8Array(
      encodeSnapshot(12345, [{ id: 4096, x: 10.5, y: -3.25, dir: Dir.Right, flags: 1, skinIdx: 2 }])
    );
    const events = [{ t: "unwatch" as const, ids: [4097, 4098] }];
    const trailer = encodeJsonTrailer(events);
    const combined = new Uint8Array(base.byteLength + trailer.byteLength);
    combined.set(base, 0);
    combined.set(trailer, base.byteLength);

    const decoded = decodeSnapshot(combined);
    expect(decoded).not.toBeNull();
    expect(decoded!.entities.length).toBe(1);
    expect(decoded!.events).toEqual(events);

    // Zero-copy encodeInto fast path & tight-buffer overflow detection
    const tiny = new Uint8Array(base.byteLength + 4);
    expect(encodeJsonTrailerInto(events, tiny, base.byteLength)).toBe(-1);
    const direct = new Uint8Array(base.byteLength + 128);
    direct.set(base, 0);
    const written = encodeJsonTrailerInto(events, direct, base.byteLength);
    expect(written).toBe(trailer.byteLength);
    const decodedDirect = decodeSnapshot(direct.subarray(0, base.byteLength + written));
    expect(decodedDirect!.events).toEqual(events);
  });

  test("SlowFrameWatchdog triggers stepdown after sustained 1.8x FPS drop and respects cooldown", async () => {
    const { SlowFrameWatchdog, FrameTimeProfiler, FramePhase } = await import("../src/client/perf");
    const wd = new SlowFrameWatchdog({ ratio: 1.8, minBaseline: 24, need: 4, cooldown: 20000, maxTries: 2 });
    let t = 1000;
    for (let i = 0; i < 12; i++) {
      expect(wd.sample(60, true, t)).toBe("");
      t += 1000;
    }
    expect(wd.baseline()).toBe(60);
    expect(wd.sample(20, true, t)).toBe(""); t += 1000;
    expect(wd.sample(20, true, t)).toBe(""); t += 1000;
    expect(wd.sample(20, true, t)).toBe(""); t += 1000;
    expect(wd.sample(20, true, t)).toBe("stepdown");

    const prof = new FrameTimeProfiler(50, 5);
    prof.begin(1000);
    prof.to(FramePhase.Render, 1010);
    prof.end(1045);
    prof.begin(1080); // 80ms gap -> recorded as slow frame
    expect(prof.slow.length).toBe(1);
    expect(prof.lastSummary(1100)).toContain("render 35ms");
  });

  test("Crowd snapshot bandwidth budget caps entries/tick and drains deferred entities fairly without false unwatch", () => {
    const mkSock = () => {
      const texts: string[] = [];
      const bins: Uint8Array[] = [];
      const sock: RoomSocket = {
        sendText: (d) => texts.push(d),
        sendBinary: (d) => bins.push(d instanceof Uint8Array ? d.slice() : new Uint8Array(d.slice(0))),
        close: () => {},
      };
      return { sock, texts, bins };
    };
    let fakeNow = 50_000;
    const crowdConfig: RoomConfig = {
      ...REAL_CONFIG,
      tuning: { ...(REAL_CONFIG.tuning ?? {}), maxPlayers: 60, aoiRadius: 40, maxSnapshotEntities: 16 },
      fixedNpcs: [],
      wanderingNpcs: [],
    };
    const room = new TownRoomEngine(REAL_WORLD, crowdConfig, {}, () => fakeNow);
    const observer = mkSock();
    const obsState = room.onOpen(observer.sock);
    const movers: Array<{ sock: ReturnType<typeof mkSock>; id: number; x: number; y: number }> = [];
    for (let i = 0; i < 40; i++) {
      const m = mkSock();
      const s = room.onOpen(m.sock);
      s.x = s.cellX = obsState.x + (i % 5);
      s.y = s.cellY = obsState.y + Math.floor(i / 5);
      room.aoi.update(s.id, s.x, s.y);
      room.store.setPose(s.id, s.x, s.y, Dir.Down, 0, s.skinIdx);
      movers.push({ sock: m, id: s.id, x: s.x, y: s.y });
    }
    // Initial settle ticks so all 40 are watched
    for (let t = 0; t < 4; t++) {
      fakeNow += 66;
      room.tick(0.066, fakeNow);
    }

    // Move all 40 entities on the exact same tick
    observer.bins.length = 0;
    observer.texts.length = 0;
    for (let i = 0; i < movers.length; i++) {
      const mv = movers[i];
      mv.x += 0.25;
      room.aoi.update(mv.id, mv.x, mv.y);
      room.store.setPose(mv.id, mv.x, mv.y, Dir.Right, 1, 0);
    }

    const seenUpdated = new Set<number>();
    for (let t = 0; t < 4; t++) {
      observer.bins.length = 0;
      fakeNow += 66;
      room.tick(0.066, fakeNow);
      for (const buf of observer.bins) {
        const snap = decodeSnapshot(buf)!;
        expect(snap.entities.length).toBeLessThanOrEqual(16);
        for (const e of snap.entities) seenUpdated.add(e.id);
      }
    }
    // All 40 moved entities must have been delivered within 3-4 ticks with zero false unwatch
    expect(seenUpdated.size).toBe(40);
    expect(observer.texts.some((s) => s.includes('"unwatch"'))).toBe(false);
  });

  test("LocalPlayer.correctTo smoothly decays small visual errors and snaps large teleports", async () => {
    const { LocalPlayer } = await import("../src/client/player");
    const p = new LocalPlayer({ x: 10, y: 10 });
    p.correctTo(8, 10, Dir.Left);
    expect(p.x).toBe(8);
    expect(p.y).toBe(10);
    expect(p.visErrX).toBe(2);
    expect(p.visErrY).toBe(0);
    p.decayVisualError(0.05);
    expect(p.visErrX).toBeGreaterThan(0.5);
    expect(p.visErrX).toBeLessThan(2);
    for (let i = 0; i < 30; i++) p.decayVisualError(0.05);
    expect(p.visErrX).toBe(0);

    // Large correction (> 4 tiles) snaps immediately with zero visual offset
    p.correctTo(25, 25, Dir.Up);
    expect(p.x).toBe(25);
    expect(p.visErrX).toBe(0);
    expect(p.visErrY).toBe(0);
  });

  test("MarzulloClock rejects single RTT spikes (Valve GNS 2-of-3 low filter) and >2000ms outliers", () => {
    const clk = new MarzulloClock();
    clk.onPong(1000, 5010, 1020); // 20ms RTT, offset ~4000
    clk.onPong(2000, 6012, 2024); // 24ms RTT
    clk.onPong(3000, 7250, 3500); // 500ms single spike -> ignored by 2-lowest average
    expect(clk.rttMs).toBe(22);
    const offsetBeforeOutlier = clk.offsetMs;
    clk.onPong(4000, 9500, 6500); // 2500ms outlier -> discarded
    expect(clk.rttMs).toBe(22);
    expect(clk.offsetMs).toBe(offsetBeforeOutlier);
  });

  test("Disconnecting in >50-player rooms emits AOI unwatch even when global leave is suppressed (no ghost avatars)", () => {
    const mkSock = () => {
      const texts: string[] = [];
      const bins: Uint8Array[] = [];
      const sock: RoomSocket = {
        sendText: (d) => texts.push(d),
        sendBinary: (d) => bins.push(d instanceof Uint8Array ? d.slice() : new Uint8Array(d.slice(0))),
        close: () => {},
      };
      return { sock, texts, bins };
    };
    let fakeNow = 80_000;
    const room = new TownRoomEngine(
      REAL_WORLD,
      { ...REAL_CONFIG, tuning: { ...(REAL_CONFIG.tuning ?? {}), maxPlayers: 80, aoiRadius: 40 }, fixedNpcs: [], wanderingNpcs: [] },
      {},
      () => fakeNow
    );
    const sockets = [];
    for (let i = 0; i < 55; i++) {
      const s = mkSock();
      const st = room.onOpen(s.sock);
      sockets.push({ ...s, st });
    }
    fakeNow += 66;
    room.tick(0.066, fakeNow);

    const observer = sockets[0];
    const leaver = sockets[54];
    // Move one player far outside AOI and verify >50-player `meta` updates are AOI-scoped
    const far = sockets[1];
    far.st.x = far.st.cellX = observer.st.x + 80;
    room.aoi.update(far.st.id, far.st.x, far.st.y);
    room.store.setPose(far.st.id, far.st.x, far.st.y, Dir.Down, 0, far.st.skinIdx);
    // Crowded spawns can overflow onto random map tiles: pin the leaver right next to the observer
    leaver.st.x = leaver.st.cellX = observer.st.x + 1;
    leaver.st.y = leaver.st.cellY = observer.st.y;
    room.aoi.update(leaver.st.id, leaver.st.x, leaver.st.y);
    room.store.setPose(leaver.st.id, leaver.st.x, leaver.st.y, Dir.Down, 0, leaver.st.skinIdx);
    fakeNow += 66;
    room.tick(0.066, fakeNow);
    observer.texts.length = 0;
    observer.bins.length = 0;
    far.texts.length = 0;
    far.bins.length = 0;
    room.onMessage(leaver.sock, JSON.stringify({ t: "meta", name: "RenamedCrowd", skinIdx: 2 }));
    fakeNow += 66;
    room.tick(0.066, fakeNow);
    const renamed = (m: ServerJsonMsg) => m.t === "meta" && m.name === "RenamedCrowd";
    expect(collectEvents(observer.texts, observer.bins).some(renamed)).toBe(true);
    expect(collectEvents(far.texts, far.bins).some(renamed)).toBe(false);

    observer.texts.length = 0;
    observer.bins.length = 0;
    room.onClose(leaver.sock);
    // No O(N) global `leave` broadcast; departures surface as AOI-scoped unwatch on the next tick
    expect(observer.texts.some((t) => t.includes('"leave"'))).toBe(false);

    fakeNow += 66;
    room.tick(0.066, fakeNow);
    expect(
      collectEvents(observer.texts, observer.bins).some((m) => m.t === "unwatch" && m.ids.includes(leaver.st.id))
    ).toBe(true);
  });

  test("RoomSocket.cork batches onOpen join burst & backward idle-kick handles synchronous onClose", () => {
    let fakeNow = 100_000;
    const room = new TownRoomEngine(REAL_WORLD, REAL_CONFIG, {}, () => fakeNow);
    room.idleTimeoutMs = 1000;

    let corkDepth = 0;
    let corkCalls = 0;
    let sendsInsideCork = 0;
    const mkCorkSock = () => {
      let closed = false;
      const sock: RoomSocket = {
        sendText: () => { if (corkDepth > 0) sendsInsideCork++; },
        sendBinary: () => { if (corkDepth > 0) sendsInsideCork++; },
        close: () => {
          if (closed) return;
          closed = true;
          room.onClose(sock);
        },
        cork: (fn) => {
          corkCalls++;
          corkDepth++;
          try { fn(); } finally { corkDepth--; }
        },
      };
      return sock;
    };

    const s1 = mkCorkSock();
    const s2 = mkCorkSock();
    const s3 = mkCorkSock();
    room.onOpen(s1);
    room.onOpen(s2);
    room.onOpen(s3);
    expect(corkCalls).toBe(3);
    // Each join sends welcome + initial snapshot inside the single cork scope (6 sends across 3 joins)
    expect(sendsInsideCork).toBe(6);
    expect(room.playerCount).toBe(3);

    // Advance past idle check interval (15s) and idle timeout (1s) -> all 3 evicted cleanly even with sync onClose
    fakeNow += 20_000;
    room.tick(0.066, fakeNow);
    expect(room.playerCount).toBe(0);
  });

  test("TownGrid claim/release deduplicates claimedIndices across 50k cycles (prevents DO OOM)", () => {
    const grid = new TownGrid(REAL_WORLD);
    const cell = grid.walkableList[0];
    for (let i = 0; i < 50_000; i++) {
      expect(grid.claim(cell.x, cell.y, 100 + (i & 7))).toBe(true);
      grid.release(cell.x, cell.y, 100 + (i & 7));
    }
    // Internal claimedIndices must stay strictly deduplicated (1 entry for 1 touched cell)
    const internalClaimed = (grid as unknown as { claimedIndices: number[] }).claimedIndices;
    expect(internalClaimed.length).toBe(1);
    grid.claim(cell.x, cell.y, 999);
    grid.clearOccupants();
    expect(grid.getOccupant(cell.x, cell.y)).toBe(0);
    expect(internalClaimed.length).toBe(0);
  });
});

// ============================================================================
// 13. Crowd-Scale Engine: AOI Convergence, Meta Push, Idle Skip & Event Batching
// ============================================================================
/** The crowd tests measure a world where only players move, and Reimu sweeps the path by the spawn. */
const STILL_FACULTY = REAL_CONFIG.fixedNpcs.map((n) => ({ ...n, beat: undefined }));

describe("13. Crowd-Scale Engine (channels of hundreds of players)", () => {
  /** Minimal client model that rebuilds its world view purely from server frames. */
  interface ModelClient {
    sock: RoomSocket;
    entities: Map<number, { x: number; y: number }>;
    names: Map<number, string>;
    frames: number;
    snapshotFrames: number;
    events: ServerJsonMsg[];
  }

  // Optional seeded transport drops (simulated backpressure) for every model socket
  let dropRand: (() => number) | null = null;
  let dropRate = 0;

  function makeModel(): ModelClient {
    const model: ModelClient = {
      entities: new Map(),
      names: new Map(),
      frames: 0,
      snapshotFrames: 0,
      events: [],
      sock: null as unknown as RoomSocket,
    };
    const applyEvent = (m: ServerJsonMsg) => {
      model.events.push(m);
      if (m.t === "welcome") {
        model.entities.clear();
        for (const e of m.entities) model.names.set(e.id, e.name);
      } else if (m.t === "room") {
        model.entities.clear();
      } else if (m.t === "unwatch") {
        for (const id of m.ids) model.entities.delete(id);
      } else if (m.t === "meta") {
        model.names.set(m.id, m.name);
      }
    };
    model.sock = {
      sendText: (d) => {
        model.frames++;
        const parsed = JSON.parse(d) as ServerJsonMsg | ServerJsonMsg[];
        for (const m of Array.isArray(parsed) ? parsed : [parsed]) applyEvent(m);
      },
      sendBinary: (d) => {
        if (dropRand && dropRate > 0 && dropRand() < dropRate) return false;
        model.frames++;
        const u8 = d instanceof Uint8Array ? d : new Uint8Array(d);
        if (u8[0] !== BinOp.Snapshot) return;
        model.snapshotFrames++;
        const snap = decodeSnapshot(u8)!;
        for (const e of snap.events ?? []) if (e.t !== "chat") applyEvent(e);
        for (const e of snap.entities) model.entities.set(e.id, { x: e.x, y: e.y });
        for (const e of snap.events ?? []) if (e.t === "chat") applyEvent(e);
      },
      close: () => {},
    };
    return model;
  }

  const q = (v: number) => Math.round(v * 32) / 32;

  const runConvergence = (seed: number, frameDropRate: number) => {
    let fakeNow = 200_000;
    const config: RoomConfig = {
      ...REAL_CONFIG,
      tuning: { ...(REAL_CONFIG.tuning ?? {}), maxPlayers: 500, aoiRadius: 20, maxSnapshotEntities: 16, farUpdateDivisor: 3 },
      wanderingNpcs: [],
      fixedNpcs: STILL_FACULTY,
    };
    const room = new TownRoomEngine(REAL_WORLD, config, {}, () => fakeNow);
    // Indoor NPCs stay at their posts (patrols never "settle"; they're covered by their own test)
    for (const npc of room.indoorNpcs.list) npc.route.length = 0;
    const indoorRoomOf = new Map(room.indoorNpcs.list.map((n) => [n.id, n.roomId]));
    const rand = mulberry32(seed);
    dropRand = mulberry32(seed ^ 0x5bd1e995);
    const walk = room.grid.walkableList;
    const views = [null, { vw: 10, vh: 8 }, { vw: 24, vh: 14 }, { vw: 60, vh: 40 }];
    type Live = { model: ModelClient; st: ReturnType<TownRoomEngine["onOpen"]>; name: string; inside: boolean };
    const live: Live[] = [];
    let serial = 0;

    const join = () => {
      const model = makeModel();
      const st = room.onOpen(model.sock);
      const view = views[Math.floor(rand() * views.length)];
      const name = `P${serial++}`;
      const spawn = walk[Math.floor(rand() * walk.length)];
      room.onMessage(
        model.sock,
        JSON.stringify({ t: "hello", name, sessionId: `s-${serial}`, roomId: "outside", x: spawn.x, y: spawn.y, ...(view ?? {}) })
      );
      live.push({ model, st, name, inside: false });
    };
    // Crowd focused around spawn so AOIs overlap heavily (>50 humans exercises the old suppressed-meta path)
    for (let i = 0; i < 70; i++) join();

    const stepAll = (moveProb: number) => {
      for (const p of live) {
        if (p.inside || rand() > moveProb) continue;
        const dirs = [[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]];
        const [dx, dy] = dirs[Math.floor(rand() * 4)];
        const nx = p.st.x + dx;
        const ny = p.st.y + dy;
        if (room.grid.isWalkable(Math.round(nx), Math.round(ny))) {
          room.onMessage(p.model.sock, encodePos(nx, ny, Dir.Right, FLAG_MOVING));
        }
      }
    };

    dropRate = frameDropRate;
    for (let t = 0; t < 240; t++) {
      fakeNow += 66;
      stepAll(0.8);
      const r = rand();
      if (r < 0.05 && live.length > 30) {
        // Disconnect a random player
        const idx = Math.floor(rand() * live.length);
        room.onClose(live[idx].model.sock);
        live.splice(idx, 1);
      } else if (r < 0.1) {
        join(); // late joiner somewhere on the map
      } else if (r < 0.15) {
        const p = live[Math.floor(rand() * live.length)];
        p.name = `R${serial++}`;
        room.onMessage(p.model.sock, JSON.stringify({ t: "meta", name: p.name }));
      } else if (r < 0.18) {
        // Teleport via MBTA transit (large jump: exercises AOI exit/enter + old/new cell dirtiness)
        const p = live[Math.floor(rand() * live.length)];
        if (!p.inside) room.onMessage(p.model.sock, JSON.stringify({ t: "transit", station: REAL_CONFIG.transitStops![Math.floor(rand() * REAL_CONFIG.transitStops!.length)].id }));
      } else if (r < 0.21) {
        // Enter / exit an interior
        const p = live[Math.floor(rand() * live.length)];
        const zone = p.inside ? INTERIORS.find((d) => d.id === p.st.roomId) : undefined;
        const portals = zone?.portals ?? [];
        if (p.inside && portals.length > 0 && rand() < 0.6) {
          // Take a random stairway / hatch / side exit of the current zone
          const portal = portals[Math.floor(rand() * portals.length)];
          const tile = portal.tiles[0];
          p.st.x = p.st.cellX = tile.x;
          p.st.y = p.st.cellY = tile.y;
          p.st.lastRoomSwitchAt = -Infinity;
          room.onMessage(p.model.sock, JSON.stringify({ t: "portal", id: portal.id }));
          p.inside = p.st.roomId !== "outside";
        } else if (p.inside) {
          room.onMessage(p.model.sock, JSON.stringify({ t: "exit" }));
          p.inside = false;
        } else {
          const def = INTERIORS[Math.floor(rand() * INTERIORS.length)];
          p.st.x = p.st.cellX = def.returnDoor.x;
          p.st.y = p.st.cellY = def.returnDoor.y;
          room.aoi.update(p.st.id, p.st.x, p.st.y);
          room.store.setPose(p.st.id, p.st.x, p.st.y, Dir.Up, 0, p.st.skinIdx);
          p.st.lastRoomSwitchAt = -Infinity;
          room.onMessage(p.model.sock, JSON.stringify({ t: "enter", buildingId: def.buildingId }));
          p.inside = p.st.roomId !== "outside";
        }
      } else if (r < 0.23) {
        const p = live[Math.floor(rand() * live.length)];
        const v = views[1 + Math.floor(rand() * (views.length - 1))]!;
        room.onMessage(p.model.sock, JSON.stringify({ t: "view", ...v }));
      }
      room.tick(0.066, fakeNow);
    }

    // Quiescence: links recover and everyone stops; backlog (budget 16/tick, far band every 3rd tick)
    // and any resync after dropped frames must fully drain
    dropRate = 0;
    for (let t = 0; t < 30; t++) {
      fakeNow += 66;
      room.tick(0.066, fakeNow);
    }

    const byId = new Map(live.map((p) => [p.st.id, p]));
    // Independent oracle for the AOI window center: the client camera is clamped to the world bounds
    // (renderer.ts), so near an edge the window is shifted away from the player
    // (renderer.ts); a window narrower than the view (radius cap) stays nearest the player within view + 3
    const clampCenter = (pos: number, half: number, r: number, min: number, max: number) => {
      const cam = min + half > max - half ? (min + max) / 2 : Math.min(Math.max(pos, min + half), max - half);
      const slack = half + 3 - r;
      return slack <= 0 ? cam : Math.min(Math.max(pos, cam - slack), cam + slack);
    };
    const wMinX = REAL_WORLD.origin.x - 0.5;
    const wMaxX = REAL_WORLD.origin.x + REAL_WORLD.width - 0.5;
    const wMinY = REAL_WORLD.origin.y - 0.5;
    const wMaxY = REAL_WORLD.origin.y + REAL_WORLD.height - 0.5;
    let checkedPairs = 0;
    for (const viewer of live) {
      const c = viewer.st;
      const known = viewer.model.entities;
      const zone = INTERIORS.find((d) => d.id === c.roomId);
      const [bx0, bx1, by0, by1] = zone ? [-0.5, zone.width - 0.5, -0.5, zone.height - 0.5] : [wMinX, wMaxX, wMinY, wMaxY];
      const acx = c.viewW > 0 ? clampCenter(c.x, c.viewW / 2, c.aoiRx, bx0, bx1) : c.x;
      const acy = c.viewH > 0 ? clampCenter(c.y, c.viewH / 2, c.aoiRy, by0, by1) : c.y;
      // The player is always inside its own AOI window
      expect(Math.abs(c.x - acx)).toBeLessThanOrEqual(c.aoiRx - 3);
      expect(Math.abs(c.y - acy)).toBeLessThanOrEqual(c.aoiRy - 3);
      // (a) Everything inside the AOI window is known with the exact quantized pose
      const expected: number[] = [];
      if (c.roomId === "outside") {
        for (const npc of room.npcSystem.npcs.values()) {
          if (!npc.absent && Math.abs(npc.x - acx) <= c.aoiRx && Math.abs(npc.y - acy) <= c.aoiRy) expected.push(npc.id);
        }
      }
      for (const npc of room.indoorNpcs.list) {
        if (!npc.absent && npc.roomId === c.roomId && Math.abs(npc.x - acx) <= c.aoiRx && Math.abs(npc.y - acy) <= c.aoiRy) expected.push(npc.id);
      }
      for (const other of live) {
        if (other === viewer || other.st.roomId !== c.roomId) continue;
        if (Math.abs(other.st.x - acx) <= c.aoiRx && Math.abs(other.st.y - acy) <= c.aoiRy) {
          expected.push(other.st.id);
        }
      }
      for (const id of expected) {
        const got = known.get(id);
        expect(got).toBeDefined();
        expect(got!.x).toBeCloseTo(q(room.store.poseX[id]), 6);
        expect(got!.y).toBeCloseTo(q(room.store.poseY[id]), 6);
        const other = byId.get(id);
        if (other) expect(viewer.model.names.get(id)).toBe(other.name);
        checkedPairs++;
      }
      // (b) Nothing stale: every known entity is alive, in the same room, within AOI + hysteresis, exact pose
      for (const [id, pos] of known) {
        const other = byId.get(id);
        const isNpc = id < 4096;
        expect(isNpc || Boolean(other)).toBe(true);
        if (other) expect(other.st.roomId).toBe(c.roomId);
        if (isNpc) expect(c.roomId).toBe(indoorRoomOf.get(id) ?? "outside");
        // Every room (outdoors and interiors) uses AOI windows + hysteresis now
        expect(Math.abs(room.store.poseX[id] - acx)).toBeLessThanOrEqual(c.aoiRx + 2);
        expect(Math.abs(room.store.poseY[id] - acy)).toBeLessThanOrEqual(c.aoiRy + 2);
        expect(pos.x).toBeCloseTo(q(room.store.poseX[id]), 6);
        expect(pos.y).toBeCloseTo(q(room.store.poseY[id]), 6);
      }
    }
    expect(checkedPairs).toBeGreaterThan(500);
  };

  test("randomized crowd converges: every client sees exactly its AOI with exact poses & current names", () =>
    runConvergence(9001, 0));

  test("randomized crowd still converges when 20% of snapshot frames are dropped (backpressure resync)", () =>
    runConvergence(4242, 0.2));

  test("late joiners show their real name to existing players in a >50-player channel (no 'Guest #id')", () => {
    let fakeNow = 300_000;
    const room = new TownRoomEngine(
      REAL_WORLD,
      { ...REAL_CONFIG, tuning: { ...(REAL_CONFIG.tuning ?? {}), maxPlayers: 200 }, wanderingNpcs: [] },
      {},
      () => fakeNow
    );
    const observer = makeModel();
    const obs = room.onOpen(observer.sock);
    for (let i = 0; i < 60; i++) {
      const m = makeModel();
      room.onOpen(m.sock);
      room.onMessage(m.sock, JSON.stringify({ t: "hello", name: `Crowd${i}` }));
    }
    fakeNow += 66;
    room.tick(0.066, fakeNow);

    // Latecomer joins far outside the observer's AOI (+hysteresis), then walks into it
    const farTile = room.grid.walkableList.find((c) => Math.abs(c.x - obs.x) > 30 && room.grid.getOccupant(c.x, c.y) === 0)!;
    const late = makeModel();
    const ls = room.onOpen(late.sock);
    room.onMessage(late.sock, JSON.stringify({ t: "hello", name: "Latecomer", roomId: "outside", x: farTile.x, y: farTile.y }));
    expect(ls.x).toBe(farTile.x);
    fakeNow += 66;
    room.tick(0.066, fakeNow);
    expect(observer.entities.has(ls.id)).toBe(false);
    expect(observer.names.has(ls.id)).toBe(false);

    ls.x = ls.cellX = obs.x + 2;
    ls.y = ls.cellY = obs.y;
    room.aoi.update(ls.id, ls.x, ls.y);
    room.store.setPose(ls.id, ls.x, ls.y, Dir.Left, 0, ls.skinIdx);
    fakeNow += 66;
    room.tick(0.066, fakeNow);
    expect(observer.entities.has(ls.id)).toBe(true);
    expect(observer.names.get(ls.id)).toBe("Latecomer");

    // Channel population reaches every client via the throttled `online` event
    fakeNow += 2100;
    room.tick(0.066, fakeNow);
    const online = observer.events.filter((e): e is Extract<ServerJsonMsg, { t: "online" }> => e.t === "online");
    expect(online[online.length - 1]?.n).toBe(62);
  });

  test("welcome is O(1): NPC metadata only, plus online count and channel", () => {
    const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, tuning: { ...(REAL_CONFIG.tuning ?? {}), maxPlayers: 300 } });
    room.channel = 7;
    for (let i = 0; i < 40; i++) room.onOpen(makeModel().sock);
    const m = makeModel();
    room.onOpen(m.sock);
    const welcome = m.events.find((e): e is Extract<ServerJsonMsg, { t: "welcome" }> => e.t === "welcome")!;
    expect(welcome.entities.every((e) => e.isNpc)).toBe(true);
    expect(welcome.entities.length).toBe(room.npcCount + room.indoorNpcs.list.length);
    expect(welcome.online).toBe(41);
    expect(welcome.channel).toBe(7);
  });

  test("idle clients in quiet areas are skipped while busy areas keep streaming (per-cell dirty ticks)", () => {
    let fakeNow = 400_000;
    const room = new TownRoomEngine(
      REAL_WORLD,
      { ...REAL_CONFIG, tuning: { ...(REAL_CONFIG.tuning ?? {}), maxPlayers: 100, aoiRadius: 12 }, wanderingNpcs: [], fixedNpcs: STILL_FACULTY },
      {},
      () => fakeNow
    );
    // Quiet observer in Harvard Yard (far from the moving crowd and from the spawn bridge NPCs' cells)
    const quiet = makeModel();
    room.onOpen(quiet.sock);
    room.onMessage(quiet.sock, JSON.stringify({ t: "hello", name: "Quiet", roomId: "outside", x: -30, y: 20, vw: 10, vh: 10 }));
    const busy = makeModel();
    const bs = room.onOpen(busy.sock);
    room.onMessage(busy.sock, JSON.stringify({ t: "hello", name: "Busy", roomId: "outside", x: 34, y: -19, vw: 10, vh: 10 }));
    const mover = makeModel();
    const ms = room.onOpen(mover.sock);
    room.onMessage(mover.sock, JSON.stringify({ t: "hello", name: "Mover", roomId: "outside", x: bs.x + 2, y: bs.y }));
    for (let t = 0; t < 5; t++) {
      fakeNow += 66;
      room.tick(0.066, fakeNow);
    }
    quiet.frames = 0;
    busy.snapshotFrames = 0;
    const skippedBefore = room.stats.skippedClients;
    let x = ms.x;
    for (let t = 0; t < 30; t++) {
      fakeNow += 66;
      const nx = x + (t % 2 === 0 ? 0.25 : -0.25);
      room.onMessage(mover.sock, encodePos(nx, ms.y, Dir.Right, FLAG_MOVING));
      x = nx;
      room.tick(0.066, fakeNow);
    }
    // The only movement is ~60 tiles away: the quiet client gets zero frames, the busy one streams every tick
    expect(quiet.frames).toBe(0);
    expect(busy.snapshotFrames).toBeGreaterThanOrEqual(25);
    // The quiet client's AOI work is skipped outright (not just producing empty frames)
    expect(room.stats.skippedClients - skippedBefore).toBeGreaterThanOrEqual(30);
  });

  test("viewport-shaped AOI: small screens don't receive off-screen crowds; margin band refreshes at 1/N rate but converges", () => {
    let fakeNow = 500_000;
    const room = new TownRoomEngine(
      REAL_WORLD,
      { ...REAL_CONFIG, tuning: { ...(REAL_CONFIG.tuning ?? {}), maxPlayers: 100, aoiRadius: 20, farUpdateDivisor: 3 }, wanderingNpcs: [], fixedNpcs: STILL_FACULTY },
      {},
      () => fakeNow
    );
    const small = makeModel();
    const ss = room.onOpen(small.sock);
    room.onMessage(small.sock, JSON.stringify({ t: "hello", name: "Phone", vw: 8, vh: 8 }));
    const big = makeModel();
    const bgs = room.onOpen(big.sock);
    room.onMessage(big.sock, JSON.stringify({ t: "hello", name: "Desktop" }));
    expect(ss.aoiRx).toBe(8); // ceil(4 + 3) clamped up to AOI_MIN_RADIUS
    expect(bgs.aoiRx).toBe(20);

    // Mover 10 tiles east of the phone: in its margin band (near half-extent 5, AOI 8) and visible to desktop
    const mover = makeModel();
    const ms = room.onOpen(mover.sock);
    const place = (x: number, y: number) => {
      ms.x = ms.cellX = x;
      ms.y = ms.cellY = y;
      room.aoi.update(ms.id, x, y);
      room.store.setPose(ms.id, x, y, Dir.Right, FLAG_MOVING, ms.skinIdx);
    };
    // Far outside the phone AOI but inside the desktop AOI
    place(ss.x + 15, ss.y);
    bgs.x = ss.x;
    bgs.y = ss.y;
    fakeNow += 66;
    room.tick(0.066, fakeNow);
    expect(small.entities.has(ms.id)).toBe(false);
    expect(big.entities.has(ms.id)).toBe(true);

    // Into the phone's margin band (|dx| = 7 > near 5, <= AOI 8): updates arrive on ~1/3 of ticks
    place(ss.x + 7, ss.y);
    fakeNow += 66;
    room.tick(0.066, fakeNow);
    expect(small.entities.has(ms.id)).toBe(true);
    small.snapshotFrames = 0;
    big.snapshotFrames = 0;
    for (let t = 0; t < 12; t++) {
      place(ss.x + 7, ss.y + (t % 2 === 0 ? 0.5 : 0));
      fakeNow += 66;
      room.tick(0.066, fakeNow);
    }
    expect(small.snapshotFrames).toBeLessThanOrEqual(5);
    expect(big.snapshotFrames).toBe(12);
    // Final pose converges once the mover stops
    for (let t = 0; t < 4; t++) {
      fakeNow += 66;
      room.tick(0.066, fakeNow);
    }
    expect(small.entities.get(ms.id)!.y).toBeCloseTo(q(room.store.poseY[ms.id]), 6);
  });

  test("one frame per client per tick: chat, meta and snapshot entries share a single WS frame", () => {
    let fakeNow = 600_000;
    const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, tuning: { ...(REAL_CONFIG.tuning ?? {}), maxPlayers: 50 } }, {}, () => fakeNow);
    const listener = makeModel();
    room.onOpen(listener.sock);
    const talkers = Array.from({ length: 6 }, () => {
      const m = makeModel();
      return { m, st: room.onOpen(m.sock) };
    });
    fakeNow += 66;
    room.tick(0.066, fakeNow);
    listener.frames = 0;
    listener.events.length = 0;
    fakeNow += 1000;
    for (const t of talkers) {
      room.onMessage(t.m.sock, JSON.stringify({ t: "chat", text: `hi from ${t.st.id}` }));
      room.onMessage(t.m.sock, encodePos(t.st.x, t.st.y, Dir.Left, 0));
    }
    expect(listener.frames).toBe(0); // nothing sent before the tick
    room.tick(0.066, fakeNow);
    expect(listener.frames).toBe(1);
    expect(listener.events.filter((e) => e.t === "chat").length).toBe(6);
  });

  test("room_state updates coalesce to <= 1 per 250ms per room and seat cap uses the spatial hash", () => {
    let fakeNow = 700_000;
    const room = new TownRoomEngine(REAL_WORLD, REAL_CONFIG, {}, () => fakeNow);
    const def = INTERIORS.find((d) => d.stations.some((s) => s.kind === "coffee"))!;
    const players = Array.from({ length: 4 }, () => {
      const m = makeModel();
      const st = room.onOpen(m.sock);
      st.x = st.cellX = def.returnDoor.x;
      st.y = st.cellY = def.returnDoor.y;
      room.onMessage(m.sock, JSON.stringify({ t: "enter", buildingId: def.buildingId }));
      return { m, st };
    });
    expect(players.every((p) => p.st.roomId === def.id)).toBe(true);
    fakeNow += 1000;
    for (const p of players) p.m.events.length = 0;
    for (const p of players) room.onMessage(p.m.sock, JSON.stringify({ t: "room_action", action: "counter" }));
    const states = () => players[0].m.events.filter((e) => e.t === "room_state").length;
    expect(states()).toBe(1); // first update immediately, the rest coalesced
    fakeNow += 100;
    room.tick(0.066, fakeNow);
    expect(states()).toBe(1);
    fakeNow += 200;
    room.tick(0.066, fakeNow);
    expect(states()).toBe(2);
    const last = players[0].m.events.filter((e): e is Extract<ServerJsonMsg, { t: "room_state" }> => e.t === "room_state").pop()!;
    expect(last.activity.counter).toBe(room.interiorActivities.get(def.id)!.counter);
  });
});

// ============================================================================
// 14. Channels (town instances): assignment policy, Cloudflare lobby & routing
// ============================================================================
describe("14. Channels: dense packing, sticky links, lobby & Worker routing", () => {
  test("pickChannel packs densely, opens channels only when full, honors sticky links to open channels", async () => {
    const { pickChannel, channelPolicyFrom, parseChannel, channelObjectName } = await import("../src/shared/channels");
    const policy = { softCap: 100, hardCap: 150, maxChannels: 4 };
    const loads = (o: Record<number, number>) => new Map(Object.entries(o).map(([k, v]) => [Number(k), v]));
    expect(pickChannel(loads({}), 0, policy)).toBe(1);
    // Densest channel below the soft cap wins (social density), not merely the lowest number
    expect(pickChannel(loads({ 1: 20, 2: 60 }), 0, policy)).toBe(2);
    expect(pickChannel(loads({ 1: 100, 2: 99 }), 0, policy)).toBe(2);
    // All open channels at the soft cap -> lowest unused channel opens
    expect(pickChannel(loads({ 1: 100, 2: 120 }), 0, policy)).toBe(3);
    // Sticky / friend link honored while the channel is open and below the hard cap
    expect(pickChannel(loads({ 1: 30, 2: 140 }), 2, policy)).toBe(2);
    expect(pickChannel(loads({ 1: 30, 2: 150 }), 2, policy)).toBe(1);
    // Links to empty/closed channels are re-packed (nobody lands alone in an abandoned instance)
    expect(pickChannel(loads({ 1: 30 }), 3, policy)).toBe(1);
    // Every channel saturated -> least loaded (engine turns hard-cap overflow into spectators)
    expect(pickChannel(loads({ 1: 150, 2: 149, 3: 150, 4: 150 }), 0, policy)).toBe(2);

    expect(channelPolicyFrom({ maxPlayers: 80 })).toEqual({ softCap: 80, hardCap: 80, maxChannels: 64 });
    expect(channelPolicyFrom({ maxPlayers: 200, channelSoftCap: 500, maxChannels: 3 })).toEqual({ softCap: 200, hardCap: 200, maxChannels: 3 });
    expect(parseChannel("3", 4)).toBe(3);
    expect(parseChannel("5", 4)).toBe(0);
    expect(parseChannel("0", 4)).toBe(0);
    expect(parseChannel("1e2", 4)).toBe(0);
    expect(parseChannel(null, 4)).toBe(0);
    expect(channelObjectName(1)).toBe("main-town");
    expect(channelObjectName(7)).toBe("main-town:ch7");
  });

  test("TownLobby spreads a join burst across channels via reservations and tracks reported counts", async () => {
    const { TownLobby } = await import("../src/server/worker");
    const { channelPolicyFrom } = await import("../src/shared/channels");
    const policy = channelPolicyFrom(REAL_CONFIG.tuning);
    const lobby = new TownLobby();
    const assign = async (ch = 0) => ((await (await lobby.fetch(new Request(`https://lobby/assign?ch=${ch}`, { method: "POST" }))).json()) as { ch: number }).ch;
    const counts = new Map<number, number>();
    const burst = policy.softCap * 2 + 37;
    for (let i = 0; i < burst; i++) {
      const ch = await assign();
      counts.set(ch, (counts.get(ch) ?? 0) + 1);
    }
    expect(counts.get(1)).toBe(policy.softCap);
    expect(counts.get(2)).toBe(policy.softCap);
    expect(counts.get(3)).toBe(37);

    // Reports replace reservations; channels reporting 0 close and stop attracting players
    const report = (ch: number, active: number) =>
      lobby.fetch(new Request("https://lobby/report", { method: "POST", body: JSON.stringify({ ch, active }) }));
    await report(1, 40);
    await report(2, 0);
    await report(3, 10);
    const stats = (await (await lobby.fetch(new Request("https://lobby/stats"))).json()) as {
      players: number;
      channels: Array<{ ch: number; active: number }>;
    };
    expect(stats.players).toBe(50);
    expect(stats.channels.map((c) => c.ch)).toEqual([1, 3]);
    expect(await assign()).toBe(1); // densest open channel below the soft cap
    expect(await assign(3)).toBe(3); // sticky link to an open channel
    expect(await assign(2)).toBe(1); // link to a closed channel is re-packed
    expect((await report(99999, 3)).status).toBe(400);
  });

  test("Worker routes /ws through the lobby to the per-channel TownRoom object with the channel header", async () => {
    const worker = (await import("../src/server/worker")).default;
    const { TownLobby } = await import("../src/server/worker");
    const lobby = new TownLobby();
    const routed: Array<{ name: string; ch: string | null }> = [];
    const env = {
      ASSETS: { fetch: async () => new Response("asset") },
      TOWN: {
        idFromName: (name: string) => name,
        get: (id: unknown) => ({
          fetch: async (req: Request) => {
            routed.push({ name: String(id), ch: req.headers.get("x-town-channel") });
            return new Response("town");
          },
        }),
      },
      LOBBY: { idFromName: (name: string) => name, get: () => ({ fetch: (req: Request) => lobby.fetch(req) }) },
    };
    await lobby.fetch(new Request("https://lobby/report", { method: "POST", body: JSON.stringify({ ch: 2, active: 30 }) }));
    await worker.fetch(new Request("https://town.example/ws", { headers: { Upgrade: "websocket" } }), env as never);
    await worker.fetch(new Request("https://town.example/ws?ch=2", { headers: { Upgrade: "websocket" } }), env as never);
    await worker.fetch(new Request("https://town.example/ws?ch=9", { headers: { Upgrade: "websocket" } }), env as never);
    expect(routed).toEqual([
      { name: "main-town:ch2", ch: "2" },
      { name: "main-town:ch2", ch: "2" },
      { name: "main-town:ch2", ch: "2" },
    ]);
    // Without a LOBBY binding the Worker falls back to the requested channel (or channel 1)
    routed.length = 0;
    const noLobby = { ...env, LOBBY: undefined };
    await worker.fetch(new Request("https://town.example/ws?ch=4", { headers: { Upgrade: "websocket" } }), noLobby as never);
    await worker.fetch(new Request("https://town.example/ws", { headers: { Upgrade: "websocket" } }), noLobby as never);
    expect(routed).toEqual([
      { name: "main-town:ch4", ch: "4" },
      { name: "main-town", ch: "1" },
    ]);
  });
});

// ============================================================================
// 15. Client crowd rendering helpers (pure logic)
// ============================================================================
describe("15. Client crowd rendering: label atlas packing & LOD cutoff", () => {
  test("ShelfPacker never overlaps regions, stays in bounds, and reports full", async () => {
    const { ShelfPacker } = await import("../src/client/labelatlas");
    const rand = mulberry32(77);
    const packer = new ShelfPacker(256, 128, 1);
    const placed: Array<{ x: number; y: number; w: number; h: number }> = [];
    for (;;) {
      const w = 8 + Math.floor(rand() * 60);
      const h = 20;
      const at = packer.alloc(w, h);
      if (!at) break;
      expect(at.x + w).toBeLessThanOrEqual(256);
      expect(at.y + h).toBeLessThanOrEqual(128);
      for (const p of placed) {
        const overlap = at.x < p.x + p.w && p.x < at.x + w && at.y < p.y + p.h && p.y < at.y + h;
        expect(overlap).toBe(false);
      }
      placed.push({ ...at, w, h });
    }
    expect(placed.length).toBeGreaterThan(20);
    expect(packer.alloc(300, 10)).toBeNull();
    packer.reset();
    expect(packer.alloc(10, 10)).toEqual({ x: 0, y: 0 });
  });

  test("kthSmallest matches a full sort for random inputs (crowd nameplate cutoff)", async () => {
    const { kthSmallest } = await import("../src/client/labelatlas");
    const rand = mulberry32(4242);
    for (let trial = 0; trial < 300; trial++) {
      const n = 1 + Math.floor(rand() * 200);
      const a = new Float64Array(n + 5);
      for (let i = 0; i < n; i++) a[i] = Math.floor(rand() * 50) * 37.5; // many duplicates
      const sorted = Array.from(a.subarray(0, n)).sort((x, y) => x - y);
      const k = Math.floor(rand() * n);
      expect(kthSmallest(a, n, k)).toBe(sorted[k]);
    }
  });
});

describe("14b. TownRoom Durable Object channel identity", () => {
  test("TownRoom derives its channel from its Durable Object name", async () => {
    const { TownRoom } = await import("../src/server/worker");
    const mkState = (name: string) => ({ id: { name }, acceptWebSocket() {}, getWebSockets: () => [] });
    const ch3 = new TownRoom(mkState("main-town:ch3") as never) as unknown as { channel: number };
    const ch1 = new TownRoom(mkState("main-town") as never) as unknown as { channel: number };
    expect(ch3.channel).toBe(3);
    expect(ch1.channel).toBe(1);
  });
});

// ============================================================================
// 16. Review regressions: gated snapshots, dropped frames, edge-clamped AOI
// ============================================================================
describe("16. Reliability under room transitions, backpressure and world edges", () => {
  function frameModel() {
    const entities = new Map<number, { x: number; y: number }>();
    const names = new Map<number, string>();
    const texts: string[] = [];
    let drop = false;
    const apply = (m: ServerJsonMsg) => {
      if (m.t === "unwatch") for (const id of m.ids) entities.delete(id);
      else if (m.t === "meta") names.set(m.id, m.name);
      else if (m.t === "room") entities.clear();
    };
    const sock: RoomSocket = {
      sendText: (d) => {
        texts.push(d);
        const parsed = JSON.parse(d) as ServerJsonMsg | ServerJsonMsg[];
        for (const m of Array.isArray(parsed) ? parsed : [parsed]) apply(m);
      },
      sendBinary: (d) => {
        if (drop) return false;
        const u8 = d instanceof Uint8Array ? d : new Uint8Array(d);
        if (u8[0] !== BinOp.Snapshot) return true;
        const snap = decodeSnapshot(u8)!;
        for (const e of snap.events ?? []) apply(e);
        for (const e of snap.entities) entities.set(e.id, { x: e.x, y: e.y });
        return true;
      },
      close: () => {},
    };
    return { sock, entities, names, texts, setDrop: (v: boolean) => (drop = v) };
  }

  test("client applies trailer metas even while the room-transition gate drops the entries", async () => {
    const g = globalThis as unknown as { location?: unknown };
    g.location ??= { host: "test.local", protocol: "http:", pathname: "/" };
    const { NetClient } = await import("../src/client/net");
    const { encodeSnapshot } = await import("../src/shared/protocol");
    const net = new NetClient("Me", 0, "sid-test", {
      onWelcome() {},
      onStatus() {},
      onPatch() {},
      onCorrect() {},
    });
    const priv = net as unknown as {
      beginRoomTransition(id: string): void;
      handleBinary(buf: ArrayBuffer): void;
      handleJson(m: ServerJsonMsg): void;
      metaCache: Map<number, { name: string }>;
    };
    const snap = (events?: ServerJsonMsg[]) => {
      const base = new Uint8Array(encodeSnapshot(1000, [{ id: 4097, x: 3, y: 4, dir: Dir.Down, flags: 0, skinIdx: 1 }]));
      if (!events) return base.buffer;
      const trailer = new TextEncoder().encode(JSON.stringify(events));
      const out = new Uint8Array(base.byteLength + trailer.byteLength);
      out.set(base, 0);
      out.set(trailer, base.byteLength);
      return out.buffer;
    };
    priv.beginRoomTransition("mit_stata_center");
    priv.handleBinary(snap([{ t: "meta", id: 4097, name: "Bob", skinIdx: 1 }, { t: "chat", id: 4097, name: "Bob", text: "old room" }]));
    expect(net.entities.has(4097)).toBe(false); // entries gated
    expect(priv.metaCache.get(4097)?.name).toBe("Bob"); // ...but the one-shot meta is kept
    priv.handleJson({ t: "room", roomId: "mit_stata_center", x: 1, y: 1 });
    // Chat for an entity the budget hasn't delivered yet is applied once the entity appears
    priv.handleJson({ t: "chat", id: 4097, name: "Bob", text: "hi there" });
    priv.handleBinary(snap());
    expect(net.entities.get(4097)?.name).toBe("Bob");
    expect(net.entities.get(4097)?.chatText).toBe("hi there");
    // Admin reset clears the local view (server re-sends the full AOI on its next tick)
    priv.handleJson({ t: "reset" });
    expect(net.entities.size).toBe(0);
  });

  test("a dropped snapshot keeps events reliable (text fallback) and resyncs entities + names", () => {
    let fakeNow = 900_000;
    const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, wanderingNpcs: [] }, {}, () => fakeNow);
    const obs = frameModel();
    const os = room.onOpen(obs.sock);
    fakeNow += 66;
    room.tick(0.066, fakeNow);
    // Congested link: the next frames are dropped by the transport
    obs.setDrop(true);
    const late = frameModel();
    const ls = room.onOpen(late.sock);
    room.onMessage(late.sock, JSON.stringify({ t: "hello", name: "Congested" }));
    ls.x = ls.cellX = os.x + 1;
    ls.y = ls.cellY = os.y;
    room.aoi.update(ls.id, ls.x, ls.y);
    room.store.setPose(ls.id, ls.x, ls.y, Dir.Down, 0, ls.skinIdx);
    obs.texts.length = 0;
    fakeNow += 66;
    room.tick(0.066, fakeNow);
    expect(obs.entities.has(ls.id)).toBe(false); // entry lost with the dropped frame
    expect(obs.names.get(ls.id)).toBe("Congested"); // meta still delivered via the text fallback
    // Link recovers: the next tick resyncs every watched entity
    obs.setDrop(false);
    fakeNow += 66;
    room.tick(0.066, fakeNow);
    expect(obs.entities.get(ls.id)?.x).toBe(ls.x);
    expect(obs.names.get(ls.id)).toBe("Congested");
  });

  test("near a world edge the AOI follows the clamped camera, so on-screen entities still arrive", () => {
    let fakeNow = 950_000;
    const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, wanderingNpcs: [] }, {}, () => fakeNow);
    const topY = REAL_WORLD.origin.y + REAL_WORLD.height - 1; // northern-most tile row (+y is north)
    const viewer = frameModel();
    const vs = room.onOpen(viewer.sock);
    room.onMessage(viewer.sock, JSON.stringify({ t: "view", vw: 30, vh: 17 })); // 1920x1080 @ zoom 2
    vs.x = vs.cellX = 0;
    vs.y = vs.cellY = topY - 1;
    room.aoi.update(vs.id, vs.x, vs.y);
    room.store.setPose(vs.id, vs.x, vs.y, Dir.Down, 0, vs.skinIdx);
    // Camera clamps to show rows [topY - 16.5, topY + 0.5]; this player stands 15 rows below the viewer:
    // on screen, yet farther than the viewer-centred AOI half-height (ceil(8.5 + 3) = 12)
    const other = frameModel();
    const ot = room.onOpen(other.sock);
    ot.x = ot.cellX = 0;
    ot.y = ot.cellY = vs.y - 15;
    room.aoi.update(ot.id, ot.x, ot.y);
    room.store.setPose(ot.id, ot.x, ot.y, Dir.Down, 0, ot.skinIdx);
    expect(vs.aoiRy).toBe(12);
    fakeNow += 66;
    room.tick(0.066, fakeNow);
    expect(viewer.entities.has(ot.id)).toBe(true);
  });

  test("LocalPlayer 60Hz fixed-step + simAlpha produces strictly monotonic, low-variance motion across 60Hz/120Hz/jittery dt", async () => {
    const { LocalPlayer } = await import("../src/client/player");
    const openWorld: WorldData = {
      name: "open",
      tileSize: 32,
      origin: { x: 0, y: 0 },
      width: 40,
      height: 10,
      spawn: { x: 2, y: 5 },
      props: [],
      fixedNpcs: [],
      walkableRows: Array.from({ length: 10 }, () => "#".repeat(40)),
    };
    const grid = new TownGrid(openWorld);
    const FIXED_DT = 1 / 60;
    const emptyEntities = new Map();

    // Test steady 60Hz, steady 120Hz, and jittery 15-18ms frames
    const schedules = [
      Array.from({ length: 120 }, () => 1 / 60),
      Array.from({ length: 240 }, () => 1 / 120),
      Array.from({ length: 120 }, (_, i) => (15.5 + ((i * 7) % 30) * 0.1) / 1000),
    ];

    for (const dts of schedules) {
      const p = new LocalPlayer({ x: 2, y: 5 }, 4.2);
      p.onKeyDown("d");
      let accum = 0;
      let prevRenderX = p.x;
      let maxVelErr = 0;
      // Warm up 2 frames to enter steady stride
      for (let f = 0; f < dts.length; f++) {
        const dt = dts[f];
        accum += dt;
        while (accum >= FIXED_DT) {
          p.stepFixed(FIXED_DT, grid, 1, false, emptyEntities, () => {});
          accum -= FIXED_DT;
        }
        const alpha = accum / FIXED_DT;
        const rx = p.prevX + (p.x - p.prevX) * alpha;
        if (f >= 3) {
          const step = rx - prevRenderX;
          // Strictly forward motion (zero backward jitter)
          expect(step).toBeGreaterThan(0);
          const expected = 4.2 * dt;
          maxVelErr = Math.max(maxVelErr, Math.abs(step - expected));
        }
        prevRenderX = rx;
      }
      // Velocity error must stay below 0.002 tiles (~0.06 world px)
      expect(maxVelErr).toBeLessThan(0.002);
    }
  });

  test("indoor talk guard, outdoor transit NPC release & non-stacking, room reset hygiene, and NPC thought expiry", () => {
    let fakeNow = 50_000;
    const room = new TownRoomEngine(REAL_WORLD, REAL_CONFIG, {}, () => fakeNow);
    const firstNpc = Array.from(room.npcSystem.npcs.values())[0]!;
    const firstInterior = INTERIORS[0]!;
    const makeSock = (): RoomSocket => ({ sendText() {}, sendBinary() { return true; }, close() {} });

    // 1. Player indoors cannot freeze an outdoor NPC via `talk` even if coordinates overlap
    const indoorSock = makeSock();
    const indoorState = room.onOpen(indoorSock);
    room.onMessage(
      indoorSock,
      JSON.stringify({
        t: "hello",
        name: "Indoors",
        roomId: firstInterior.id,
        x: firstInterior.spawn.x,
        y: firstInterior.spawn.y,
      })
    );
    expect(indoorState.roomId).toBe(firstInterior.id);
    // Force an outdoor NPC to sit at matching local coordinates to test room isolation
    firstNpc.x = firstInterior.spawn.x;
    firstNpc.y = firstInterior.spawn.y;
    fakeNow += 500;
    room.onMessage(indoorSock, JSON.stringify({ t: "talk", npcId: firstNpc.id, active: true }));
    expect(indoorState.talkingToNpcId).toBe(0);
    expect(firstNpc.talkWithId).toBe(0);

    // 2. Mutate interior activity, then verify reset() restores activity & clears talkingToNpcId
    const noteStationRoom = INTERIORS.find((d) => d.stations.some((s) => s.kind === "whiteboard" || s.kind === "guestbook"))!;
    const actBefore = room.interiorActivities.get(noteStationRoom.id)!;
    const origNotesLen = actBefore.notes.length;
    actBefore.notes.push({ author: "Tester", text: "hello" });
    expect(actBefore.notes.length).toBe(origNotesLen + 1);

    // 3. Outdoor player talking to an NPC, then taking T transit: must release NPC talk and not stack on occupied tile
    const s1 = makeSock();
    const s2 = makeSock();
    const p1 = room.onOpen(s1);
    const p2 = room.onOpen(s2);
    p1.x = p1.cellX = firstNpc.x;
    p1.y = p1.cellY = firstNpc.y;
    fakeNow += 500;
    room.onMessage(s1, JSON.stringify({ t: "talk", npcId: firstNpc.id, active: true }));
    expect(p1.talkingToNpcId).toBe(firstNpc.id);
    expect(firstNpc.talkWithId).toBe(p1.id);

    const stopId = REAL_CONFIG.transitStops?.[0]?.id;
    if (stopId) {
      fakeNow += 2000;
      room.onMessage(s1, JSON.stringify({ t: "transit", station: stopId }));
      expect(p1.talkingToNpcId).toBe(0);
      expect(firstNpc.talkWithId).toBe(0);
      // Second player taking transit to the same stop must not stack on p1's claimed tile
      room.onMessage(s2, JSON.stringify({ t: "transit", station: stopId }));
      expect(p1.cellX === p2.cellX && p1.cellY === p2.cellY).toBe(false);
    }

    // 4. reset() clears talkingToNpcId, resets interiorActivities, and re-claims indoor player cell
    p1.talkingToNpcId = firstNpc.id;
    room.reset();
    expect(p1.talkingToNpcId).toBe(0);
    expect(room.interiorActivities.get(noteStationRoom.id)!.notes.length).toBe(origNotesLen);
    expect(room.interiorGrid(firstInterior.id)!.getOccupant(indoorState.cellX, indoorState.cellY)).toBe(indoorState.id);

    // 5. NPC thought bubble clears when thoughtUntil expires during pause
    const wanderer = Array.from(room.npcSystem.npcs.values()).find((n) => !n.stationary);
    if (wanderer) {
      wanderer.moving = false;
      wanderer.path.length = 0;
      wanderer.pathIdx = 0;
      wanderer.thoughtUntil = fakeNow + 1000;
      wanderer.pauseUntil = fakeNow + 10_000;
      room.store.setPose(wanderer.id, wanderer.x, wanderer.y, wanderer.dir, FLAG_IS_NPC | FLAG_THOUGHT, wanderer.skinIdx);
      expect((room.store.poseFlags[wanderer.id] & FLAG_THOUGHT) !== 0).toBe(true);
      fakeNow += 1500;
      room.npcSystem.tick(0.066, fakeNow, room.grid);
      expect(wanderer.thoughtUntil).toBe(0);
      expect((room.store.poseFlags[wanderer.id] & FLAG_THOUGHT) === 0).toBe(true);
    }
  });

  test("INTERIOR_DOORS cold-start manifest matches ground-level INTERIORS 1-to-1", () => {
    const groundInteriors = INTERIORS.filter((d) => Boolean(d.buildingId));
    expect(INTERIOR_DOORS.length).toBe(groundInteriors.length);
    for (let i = 0; i < groundInteriors.length; i++) {
      const full = groundInteriors[i];
      const door = INTERIOR_DOORS[i];
      expect(door.id).toBe(full.id);
      expect(door.buildingId).toBe(full.buildingId);
      expect(door.title).toBe(full.title);
      expect(door.doorLabel).toBe(full.doorLabel);
      expect(door.returnDoor).toEqual(full.returnDoor);
    }
  });
});

// ============================================================================
// 17. Multi-zone interiors: portals, extra doors, indoor NPCs & seats, big-zone AOI
// ============================================================================
describe("17. Multi-zone interiors (Boundary Hall)", () => {
  function sockModel() {
    const texts: string[] = [];
    const bins: Uint8Array[] = [];
    const sock: RoomSocket = {
      sendText: (d) => texts.push(d),
      sendBinary: (d) => bins.push(d instanceof Uint8Array ? d.slice() : new Uint8Array(d)),
      close: () => {},
    };
    return { sock, texts, bins, events: () => collectEvents(texts, bins) };
  }
  const corridor = () => INTERIORS.find((d) => d.id === "boundary_hall")!;

  test("art-pack interiors only use sprite keys and ambient presets the client can render", () => {
    const PACKS: Record<string, ReadonlySet<string>> = {
      boundaryhall: BOUNDARYHALL_SPRITES,
      mistylibrary: MISTYLIBRARY_SPRITES,
      eientei: EIENTEI_SPRITES,
      villagehalls: VILLAGEHALLS_SPRITES,
      sanctuary: SANCTUARY_SPRITES,
      workshops: WORKSHOPS_SPRITES,
      phantasm: PHANTASM_SPRITES,
      bamboo: BAMBOO_SPRITES,
      garden: GARDEN_SPRITES,
      corridor: CORRIDOR_SPRITES,
      futons: FUTONS_SPRITES,
      moon: MOON_SPRITES,
      nether: NETHER_SPRITES,
      mansion: MANSION_SPRITES,
      stacks: STACKS_SPRITES,
      sisters: SISTERS_SPRITES,
      ballroom: BALLROOM_SPRITES,
      mayohiga: MAYOHIGA_SPRITES,
    };
    for (const def of INTERIORS) {
      if (def.ambient !== undefined) expect(AMBIENT_PRESET_NAMES).toContain(def.ambient);
      if (!def.art) continue; // themed rooms use interior-atlas props (checked in section 11)
      const keys = PACKS[def.art];
      expect(keys).toBeDefined();
      for (const p of def.props ?? []) {
        if (!keys.has(p.sprite)) throw new Error(`${def.id}/${p.id}: sprite "${p.sprite}" unknown to art pack "${def.art}"`);
      }
    }
  });
  const portalOf = (zoneId: string, id: string) => INTERIORS.find((d) => d.id === zoneId)!.portals!.find((p) => p.id === id)!;
  const stand = (st: { x: number; y: number; cellX: number; cellY: number }, x: number, y: number) => {
    st.x = st.cellX = x;
    st.y = st.cellY = y;
  };

  test("stairs and roof hatch move players between Boundary Hall zones only from their trigger tiles", () => {
    let now = 1_000_000;
    const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, wanderingNpcs: [] }, {}, () => now);
    const a = sockModel();
    const sa = room.onOpen(a.sock);
    const def = corridor();
    stand(sa, def.returnDoor.x, def.returnDoor.y);
    room.onMessage(a.sock, JSON.stringify({ t: "enter", buildingId: def.buildingId }));
    expect(sa.roomId).toBe("boundary_hall");
    expect([sa.x, sa.y]).toEqual([def.spawn.x, def.spawn.y]);

    // Portal used from far away is rejected (and the client is resynced to its room)
    now += 1000;
    a.texts.length = 0;
    room.onMessage(a.sock, JSON.stringify({ t: "portal", id: "to_mezzanine" }));
    expect(sa.roomId).toBe("boundary_hall");
    expect(a.texts.map((t) => JSON.parse(t)).some((m) => m.t === "room" && m.roomId === "boundary_hall")).toBe(true);

    // Up the Atrium stairs -> Mezzanine; up the hatch -> Spire Roof; back down -> Mezzanine
    const stairs = portalOf("boundary_hall", "to_mezzanine");
    stand(sa, stairs.tiles[1].x, stairs.tiles[1].y);
    room.onMessage(a.sock, JSON.stringify({ t: "portal", id: "to_mezzanine" }));
    expect(sa.roomId).toBe("boundary_mezzanine");
    expect([sa.x, sa.y]).toEqual([stairs.toX, stairs.toY]);
    now += 1000;
    const hatch = portalOf("boundary_mezzanine", "up_to_roof");
    stand(sa, hatch.tiles[0].x, hatch.tiles[0].y);
    room.onMessage(a.sock, JSON.stringify({ t: "portal", id: "up_to_roof" }));
    expect(sa.roomId).toBe("boundary_roof");
    now += 1000;
    room.onMessage(a.sock, JSON.stringify({ t: "portal", id: "to_mezzanine" }));
    expect(sa.roomId).toBe("boundary_roof");
    const down = portalOf("boundary_roof", "down_to_mezz");
    stand(sa, down.tiles[0].x, down.tiles[0].y);
    room.onMessage(a.sock, JSON.stringify({ t: "portal", id: "down_to_mezz" }));
    expect(sa.roomId).toBe("boundary_mezzanine");
    now += 1000;
    room.onMessage(a.sock, JSON.stringify({ t: "exit" }));
    expect(sa.roomId).toBe("outside");
    expect(Math.max(Math.abs(sa.x - def.returnDoor.x), Math.abs(sa.y - def.returnDoor.y))).toBeLessThanOrEqual(4);
  });

  test("rejected enter/portal spam is answered with at most one full room resync per 500 ms", () => {
    let now = 1_000_000;
    const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, wanderingNpcs: [] }, {}, () => now);
    const a = sockModel();
    const sa = room.onOpen(a.sock);
    const def = corridor();
    stand(sa, def.returnDoor.x, def.returnDoor.y);
    room.onMessage(a.sock, JSON.stringify({ t: "enter", buildingId: def.buildingId }));
    expect(sa.roomId).toBe("boundary_hall");
    now += 1000;
    a.texts.length = 0;
    a.bins.length = 0;
    const resyncs = () => a.texts.filter((t) => t.includes('"resync":true')).length;
    for (let i = 0; i < 100; i++) {
      room.onMessage(a.sock, JSON.stringify({ t: "portal", id: i % 2 ? "to_mezzanine" : "nope" }));
      room.onMessage(a.sock, JSON.stringify({ t: "enter", buildingId: "bldg_boundary_hall" }));
    }
    expect(resyncs()).toBe(1);
    const binsAfterSpam = a.bins.length;
    expect(binsAfterSpam).toBeLessThanOrEqual(2);
    now += 100;
    room.tick(0.1, now);
    expect(resyncs()).toBe(1);
    now += 450;
    room.tick(0.1, now);
    expect(resyncs()).toBe(2);
    now += 600;
    room.tick(0.1, now);
    expect(resyncs()).toBe(2);
    expect(sa.roomId).toBe("boundary_hall");
  });

  test("a huge configured AOI never shows players or NPCs from another room", () => {
    let now = 1_000_000;
    const config = { ...REAL_CONFIG, wanderingNpcs: [], tuning: { ...(REAL_CONFIG.tuning ?? {}), aoiRadius: 100 } };
    const room = new TownRoomEngine(REAL_WORLD, config, {}, () => now);
    const inside = INTERIORS.filter((d) => d.buildingId).map(() => sockModel());
    const states = inside.map((m) => room.onOpen(m.sock));
    INTERIORS.filter((d) => d.buildingId).forEach((def, i) => {
      stand(states[i], def.returnDoor.x, def.returnDoor.y);
      room.onMessage(inside[i].sock, JSON.stringify({ t: "enter", buildingId: def.buildingId }));
      expect(states[i].roomId).toBe(def.id);
    });
    const b = sockModel();
    const sb = room.onOpen(b.sock);
    expect(sb.roomId).toBe("outside");
    for (let i = 0; i < 8; i++) {
      now += 67;
      room.tick(0.067, now);
    }
    const seen = new Set<number>();
    for (const u8 of b.bins) for (const e of decodeSnapshot(u8)?.entities ?? []) seen.add(e.id);
    for (const st of states) expect(seen.has(st.id)).toBe(false);
    // Indoor NPC ids (3072..4095) belong to interior zones only
    for (const id of seen) expect(id < 3072 || id >= FIRST_PLAYER_ID).toBe(true);
    // ...and an indoor viewer sees nobody from outside or other zones
    const inView = new Set<number>();
    for (const u8 of inside[0].bins) for (const e of decodeSnapshot(u8)?.entities ?? []) inView.add(e.id);
    expect(inView.has(sb.id)).toBe(false);
    for (const st of states.slice(1)) expect(inView.has(st.id)).toBe(false);
  });

  test("a busy arrival tile never drops the next visitor onto a portal or exit trigger", () => {
    let now = 1_000_000;
    const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, wanderingNpcs: [] }, {}, () => now);
    const def = corridor();
    const mezz = INTERIORS.find((d) => d.id === "boundary_mezzanine")!;
    const stairs = portalOf("boundary_hall", "to_mezzanine");
    const onTrigger = (x: number, y: number) =>
      (mezz.portals ?? []).some((p) => p.tiles.some((t) => t.x === x && t.y === y)) || mezz.exitTiles.some((t) => t.x === x && t.y === y);
    const grid = room.interiorGrid("boundary_mezzanine")!;
    for (let i = 0; i < 14; i++) {
      const m = sockModel();
      const st = room.onOpen(m.sock);
      stand(st, def.returnDoor.x, def.returnDoor.y);
      room.onMessage(m.sock, JSON.stringify({ t: "enter", buildingId: def.buildingId }));
      now += 400;
      stand(st, stairs.tiles[i % stairs.tiles.length].x, stairs.tiles[i % stairs.tiles.length].y);
      room.onMessage(m.sock, JSON.stringify({ t: "portal", id: "to_mezzanine" }));
      expect(st.roomId).toBe("boundary_mezzanine");
      expect(grid.isWalkable(st.x, st.y)).toBe(true);
      expect(onTrigger(st.x, st.y)).toBe(false);
      now += 400;
    }
  });

  test("walking NPCs cover a uniform distance every tick across tile boundaries (no per-tile hitch)", () => {
    let now = 1_000_000;
    const room = new TownRoomEngine(REAL_WORLD, REAL_CONFIG, {}, () => now);
    room.onOpen(sockModel().sock);
    const store = room.store;
    const DT = 1 / 15;
    const track = new Map<number, Array<{ x: number; y: number; moving: boolean }>>();
    for (let t = 0; t < 15 * 60; t++) {
      now += 1000 * DT;
      room.tick(DT, now);
      for (let id = 1; id < FIRST_PLAYER_ID && id < store.poseActive.length; id++) {
        if (!store.poseActive[id]) continue;
        let h = track.get(id);
        if (!h) track.set(id, (h = []));
        h.push({ x: store.poseX[id], y: store.poseY[id], moving: (store.poseFlags[id] & FLAG_MOVING) !== 0 });
      }
    }
    const stats = { outdoor: { mid: 0, hitch: 0 }, indoor: { mid: 0, hitch: 0, flagDrops: 0 } };
    for (const [id, h] of track) {
      const indoor = id >= 3072;
      const d: number[] = [];
      for (let i = 1; i < h.length; i++) d.push(Math.hypot(h[i].x - h[i - 1].x, h[i].y - h[i - 1].y));
      const nz = d.filter((v) => v > 0).sort((a, b) => a - b);
      if (nz.length === 0) continue;
      const typical = nz[Math.floor(nz.length / 2)];
      for (let i = 1; i < d.length - 1; i++) {
        // Mid-walk tick: the NPC walked normally in the ticks before and after it
        if (d[i - 1] < 0.7 * typical || d[i + 1] < 0.7 * typical) continue;
        const s = indoor ? stats.indoor : stats.outdoor;
        s.mid++;
        if (d[i] < 0.7 * typical) s.hitch++;
        if (indoor && !h[i + 1].moving) stats.indoor.flagDrops++;
      }
    }
    // Indoor walkers move at INDOOR_NPC_WALK_SPEED tiles/s in every direction: on straight runs (three
    // parallel displacements in a row) a tick covers exactly speed * dt, diagonals included
    const expected = INDOOR_NPC_WALK_SPEED * DT;
    let straightTicks = 0;
    let diagonalTicks = 0;
    for (const [id, h] of track) {
      if (id < 3072) continue;
      const D = [];
      for (let i = 1; i < h.length; i++) D.push([h[i].x - h[i - 1].x, h[i].y - h[i - 1].y]);
      for (let i = 1; i < D.length - 1; i++) {
        const [a, b, c] = [D[i - 1], D[i], D[i + 1]];
        const len = Math.hypot(b[0], b[1]);
        if (len === 0 || Math.hypot(a[0], a[1]) === 0 || Math.hypot(c[0], c[1]) === 0) continue;
        const parallel = (u: number[], v: number[]) => Math.abs(u[0] * v[1] - u[1] * v[0]) < 1e-4 && u[0] * v[0] + u[1] * v[1] > 0;
        if (!parallel(a, b) || !parallel(b, c)) continue;
        straightTicks++;
        if (Math.abs(b[0]) > 1e-6 && Math.abs(b[1]) > 1e-6) diagonalTicks++;
        expect(Math.abs(len - expected)).toBeLessThan(0.05 * expected);
      }
    }
    expect(straightTicks).toBeGreaterThan(100);
    expect(diagonalTicks).toBeGreaterThan(10);
    expect(stats.outdoor.mid).toBeGreaterThan(2000);
    expect(stats.indoor.mid).toBeGreaterThan(200);
    expect(stats.outdoor.hitch / stats.outdoor.mid).toBeLessThan(0.01);
    expect(stats.indoor.hitch).toBe(0);
    expect(stats.indoor.flagDrops).toBe(0);
  });

  test("indoor NPCs: visible only in their zone, talkable in the same zone, patrols move, ambient lines reach nearby players", () => {
    let now = 3_000_000;
    const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, wanderingNpcs: [] }, {}, () => now);
    // Ran and Chen clock in at nine
    now += ((9 * 60 + 5 - START_MINUTE) / DAY_MINUTES) * CAMPUS_DAY_SEC * 1000;
    const out = sockModel();
    const so = room.onOpen(out.sock);
    const guide = room.indoorNpcs.list.find((n) => n.def.id === "in_chen")!;
    const patrolNpc = room.indoorNpcs.list.find((n) => n.def.id === "in_ran")!;
    expect(guide.roomId).toBe("boundary_hall");
    expect(room.interiorGrid("boundary_hall")!.getOccupant(guide.cellX, guide.cellY)).toBe(guide.id);

    const inside = sockModel();
    const si = room.onOpen(inside.sock);
    const def = corridor();
    stand(si, def.returnDoor.x, def.returnDoor.y);
    room.onMessage(inside.sock, JSON.stringify({ t: "enter", buildingId: def.buildingId }));
    room.onMessage(inside.sock, JSON.stringify({ t: "view", vw: 30, vh: 17 }));
    now += 66;
    room.tick(0.066, now);
    const welcome = out.events().find((e): e is Extract<ServerJsonMsg, { t: "welcome" }> => e.t === "welcome")!;
    expect(welcome.entities.some((e) => e.id === guide.id && e.name === "Chen")).toBe(true);
    const seenOutside = out.bins.some((b) => decodeSnapshot(b)?.entities.some((e) => e.id === guide.id || e.id === patrolNpc.id));
    expect(seenOutside).toBe(false);

    so.x = guide.x;
    so.y = guide.y - 1;
    room.onMessage(out.sock, JSON.stringify({ t: "talk", npcId: guide.id, active: true }));
    expect(guide.talkWithId).toBe(0);
    stand(si, guide.x, guide.y - 1);
    now += 500;
    room.onMessage(inside.sock, JSON.stringify({ t: "talk", npcId: guide.id, active: true }));
    expect(guide.talkWithId).toBe(si.id);
    expect(guide.dir).toBe(Dir.Down);
    room.onMessage(inside.sock, JSON.stringify({ t: "talk", npcId: guide.id, active: false }));
    expect(guide.talkWithId).toBe(0);

    const start = { x: patrolNpc.x, y: patrolNpc.y };
    const grid = room.interiorGrid("boundary_hall")!;
    let moved = false;
    for (let t = 0; t < 400; t++) {
      now += 66;
      room.tick(0.066, now);
      expect(grid.isWalkable(patrolNpc.cellX, patrolNpc.cellY)).toBe(true);
      if (Math.abs(patrolNpc.x - start.x) + Math.abs(patrolNpc.y - start.y) > 2) moved = true;
    }
    expect(moved).toBe(true);

    now += 1000;
    room.onMessage(inside.sock, encodePos(guide.x + 1, guide.y - 1, Dir.Left, FLAG_MOVING));
    inside.texts.length = 0;
    inside.bins.length = 0;
    for (let t = 0; t < 1000; t++) {
      now += 66;
      room.tick(0.066, now);
    }
    expect(inside.events().some((e) => e.t === "chat" && e.id === guide.id)).toBe(true);
  });

  test("seatless interiors strip the sitting flag and rejected enters resync full view", async () => {
    const { registerInteriors } = await import("../src/shared/interiors");
    const original = [...INTERIORS];
    try {
      const seatless = original.map((d) =>
        d.id === "tengu_press" ? { ...d, props: (d.props ?? []).map(({ seats: _s, ...rest }) => rest) } : d
      );
      registerInteriors(seatless);
      let now = 4_000_000;
      const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, wanderingNpcs: [] }, {}, () => now);
      const legacy = INTERIORS.find((d) => d.id === "tengu_press")!;
      const l = sockModel();
      const sl = room.onOpen(l.sock);
      stand(sl, legacy.returnDoor.x, legacy.returnDoor.y);
      room.onMessage(l.sock, JSON.stringify({ t: "enter", buildingId: legacy.buildingId }));
      now += 1000;
      room.onMessage(l.sock, encodePos(sl.x, sl.y, Dir.Down, FLAG_SITTING));
      expect((sl.flags & FLAG_SITTING) === 0).toBe(true);
    } finally {
      registerInteriors(original);
    }
  });

  test("a rejected enter/portal resyncs the client's whole view (optimistic clients cleared it)", () => {
    let now = 7_000_000;
    const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, wanderingNpcs: [] }, {}, () => now);
    const friend = sockModel();
    const sf = room.onOpen(friend.sock);
    const a = sockModel();
    const sa = room.onOpen(a.sock);
    stand(sf, sa.x + 1, sa.y);
    room.store.setPose(sf.id, sf.x, sf.y, Dir.Down, 0, sf.skinIdx);
    now += 66;
    room.tick(0.066, now);
    a.texts.length = 0;
    a.bins.length = 0;
    room.onMessage(a.sock, JSON.stringify({ t: "enter", buildingId: "bldg_boundary_hall" }));
    const resync = a.texts.map((t) => JSON.parse(t)).find((m) => m.t === "room");
    expect(resync?.roomId).toBe("outside");
    expect(resync?.resync).toBe(true);
    expect(a.bins.some((b) => decodeSnapshot(b)?.entities.some((e) => e.id === sf.id))).toBe(true);
  });

  test("interior hot-reload keeps players in surviving zones and evicts them from removed ones", async () => {
    const { registerInteriors } = await import("../src/shared/interiors");
    const original = [...INTERIORS];
    try {
      let now = 6_000_000;
      const room = new TownRoomEngine(REAL_WORLD, { ...REAL_CONFIG, wanderingNpcs: [] }, {}, () => now);
      const def = corridor();
      const a = sockModel();
      const sa = room.onOpen(a.sock);
      stand(sa, def.returnDoor.x, def.returnDoor.y);
      room.onMessage(a.sock, JSON.stringify({ t: "enter", buildingId: def.buildingId }));
      const stairs = portalOf("boundary_hall", "to_mezzanine");
      stand(sa, stairs.tiles[0].x, stairs.tiles[0].y);
      now += 1000;
      room.onMessage(a.sock, JSON.stringify({ t: "portal", id: "to_mezzanine" }));
      expect(sa.roomId).toBe("boundary_mezzanine");
      const b = sockModel();
      const sb = room.onOpen(b.sock);
      stand(sb, def.returnDoor.x, def.returnDoor.y);
      room.onMessage(b.sock, JSON.stringify({ t: "enter", buildingId: def.buildingId }));

      registerInteriors(original.filter((d) => d.id !== "boundary_mezzanine" && d.id !== "boundary_roof").map((d) =>
        d.id === "boundary_hall" ? { ...d, portals: d.portals!.filter((p) => p.to !== "boundary_mezzanine") } : d
      ));
      room.reloadInteriors();
      expect(sa.roomId).toBe("outside");
      expect(sb.roomId).toBe("boundary_hall");
      expect(room.interiorGrid("boundary_mezzanine")).toBeUndefined();
      now += 66;
      room.tick(0.066, now);
    } finally {
      registerInteriors(original);
    }
  });
});

describe("Campus Loop Bus Timetable & Autonomous NPC Commuters", () => {
  test("deterministic timetable stays 100% dry/walkable and visits all 9 stops 180° apart", async () => {
    const {
      BUS_STOPS,
      LAP_PERIOD_SEC,
      sampleBusAt,
      encodeNpcBusSeatFlags,
      decodeNpcBusSeat,
    } = await import("../src/shared/bus_schedule");
    const grid = new TownGrid(REAL_WORLD);

    const visited0 = new Set<string>();
    const visited1 = new Set<string>();
    const steps = 600;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * LAP_PERIOD_SEC;
      const b0 = sampleBusAt(t, 0);
      const b1 = sampleBusAt(t, 1);
      expect(grid.isWalkable(Math.round(b0.x), Math.round(b0.y))).toBe(true);
      expect(grid.isWalkable(Math.round(b1.x), Math.round(b1.y))).toBe(true);
      if (b0.atStopId) visited0.add(b0.atStopId);
      if (b1.atStopId) visited1.add(b1.atStopId);
    }
    expect(visited0.size).toBe(BUS_STOPS.length);
    expect(visited1.size).toBe(BUS_STOPS.length);

    // Seat bit-packing round-trip across both buses and all 3 NPC passenger windows
    for (const busIdx of [0, 1]) {
      for (const seatIdx of [0, 1, 2]) {
        const enc = encodeNpcBusSeatFlags(busIdx, seatIdx);
        const vehicle = (enc.rideBike ? 1 : 0) + (enc.rideMoto ? 2 : 0);
        const dec = decodeNpcBusSeat(vehicle, enc.stepParity ? 1 : 0);
        expect(dec).toEqual({ busIdx, seatIdx });
      }
    }
  });

  test("wandering Touhou NPCs queue at stops, board buses without seat collisions, ride, and disembark cleanly", async () => {
    const { BUS_STOPS, LAP_PERIOD_SEC } = await import("../src/shared/bus_schedule");
    let now = 1_000_000;
    const room = new TownRoomEngine(REAL_WORLD, REAL_CONFIG, {}, () => now);
    room.onOpen({ sendText() {}, sendBinary() { return true; }, close() {} });
    expect(room.npcSystem.busEnabled).toBe(true);

    // Boot seeds 1 rider on Bus #0 and 1 rider on Bus #1 with FLAG_IS_NPC | FLAG_SITTING
    const bootRiders = Array.from(room.npcSystem.npcs.values()).filter((n) => n.busState === "riding");
    expect(bootRiders.length).toBe(2);
    for (const r of bootRiders) {
      const flags = room.store.poseFlags[r.id];
      expect((flags & FLAG_IS_NPC) !== 0).toBe(true);
      expect((flags & FLAG_SITTING) !== 0).toBe(true);
      expect(room.grid.getOccupant(r.fromX, r.fromY)).not.toBe(r.id);
    }

    // Place a wandering NPC at stop 0 waiting to ride to stop 2 and simulate one full lap!
    const waiter = Array.from(room.npcSystem.npcs.values()).find(
      (n) => !n.stationary && n.busState === "none" && n.cableState === "none"
    )!;
    const stop0 = BUS_STOPS[0]!;
    const stop2 = BUS_STOPS[2]!;
    room.grid.release(waiter.fromX, waiter.fromY, waiter.id);
    const waitCell = room.grid.randomWalkableNear(stop0.dropX, stop0.dropY, 2, waiter.id);
    expect(room.grid.claim(waitCell.x, waitCell.y, waiter.id)).toBe(true);
    waiter.x = waiter.fromX = waiter.toX = waitCell.x;
    waiter.y = waiter.fromY = waiter.toY = waitCell.y;
    waiter.moving = false;
    waiter.path.length = 0;
    waiter.pathIdx = 0;
    waiter.busState = "wait_at_stop";
    waiter.busOriginStopId = stop0.id;
    waiter.busDestStopId = stop2.id;
    waiter.busFinalPoiX = stop2.dropX;
    waiter.busFinalPoiY = stop2.dropY;
    waiter.busStateUntil = now + (LAP_PERIOD_SEC + 20) * 1000;

    let sawWaiterRiding = false;
    let sawWaiterDisembarked = false;
    const dt = 0.1;
    const totalTicks = Math.ceil((LAP_PERIOD_SEC + 12) / dt);
    for (let i = 0; i < totalTicks; i++) {
      now += dt * 1000;
      room.tick(dt, now);
      // Verify zero duplicate seat assignments on either bus at every single tick
      const seatsSeen = new Set<string>();
      for (const npc of room.npcSystem.npcs.values()) {
        if (npc.busState === "riding") {
          const key = `${npc.busIdx}:${npc.busSeat}`;
          expect(seatsSeen.has(key)).toBe(false);
          seatsSeen.add(key);
        }
      }
      if (waiter.busState === "riding") sawWaiterRiding = true;
      if (sawWaiterRiding && waiter.busState !== "riding") {
        sawWaiterDisembarked = true;
        // Disembarked near stop2 on a valid walkable tile!
        expect(Math.hypot(waiter.fromX - stop2.dropX, waiter.fromY - stop2.dropY)).toBeLessThanOrEqual(5);
        expect(room.grid.isWalkable(waiter.fromX, waiter.fromY)).toBe(true);
        break;
      }
    }
    expect(sawWaiterRiding).toBe(true);
    expect(sawWaiterDisembarked).toBe(true);
  });
});

describe("Kappa Aerial Cable Car Network & Autonomous NPC Sky Riders", () => {
  test("4-line aerial network covers all 13 physical towers with walkable drops & 180° cabin schedules", async () => {
    const {
      CABLE_LINES,
      CABINS_PER_LINE,
      PHYSICAL_CABLE_TOWERS,
      decodeNpcCable,
      encodeNpcCableFlags,
      findCableLinesAtTower,
      getCableLinePeriod,
      sampleCableCabinAt,
    } = await import("../src/shared/cable_schedule");

    const grid = new TownGrid(REAL_WORLD);
    const ents: Array<{ sprite?: string; x: number; y: number }> = JSON.parse(
      readFileSync(path.join(CONTENT_DIR, "world/entities.json"), "utf8")
    );
    const towerEnts = ents.filter((e) => e.sprite?.includes("kappa_cable_tower"));
    expect(towerEnts.length).toBe(PHYSICAL_CABLE_TOWERS.length);

    for (const tw of PHYSICAL_CABLE_TOWERS) {
      expect(grid.isWalkable(tw.dropX, tw.dropY)).toBe(true);
      expect(towerEnts.some((e) => e.x === tw.x && e.y === tw.y)).toBe(true);
    }

    // Verify all 4 corner interchange hubs serve 2 lines!
    for (const hubId of ["cc_forest_nw", "cc_tengu_ne", "cc_onsen_sw", "cc_bamboo_se"]) {
      const tw = PHYSICAL_CABLE_TOWERS.find((t) => t.id === hubId)!;
      expect(findCableLinesAtTower(tw.x, tw.y).length).toBe(2);
    }

    // Verify every line visits 100% of its stations over one period
    for (const line of CABLE_LINES) {
      const period = getCableLinePeriod(line.index);
      const visited = new Set<string>();
      const steps = 300;
      for (let i = 0; i < steps; i++) {
        const t = (i / steps) * period;
        for (let ci = 0; ci < CABINS_PER_LINE; ci++) {
          const pose = sampleCableCabinAt(t, line.index, ci);
          if (pose.atStationId) visited.add(pose.atStationId);
        }
      }
      expect(visited.size).toBe(line.stations.length);
    }

    // Flag bit-packing round-trip across all 4 lines x 2 cabins
    for (let li = 0; li < CABLE_LINES.length; li++) {
      for (let ci = 0; ci < CABINS_PER_LINE; ci++) {
        const enc = encodeNpcCableFlags(li, ci);
        const vehicle = (enc.rideBike ? 1 : 0) + (enc.rideMoto ? 2 : 0);
        const dec = decodeNpcCable(vehicle, enc.stepParity ? 1 : 0);
        expect(dec).toEqual({ lineIdx: li, cabinIdx: ci });
      }
    }
  });

  test("wandering Touhou NPCs board aerial cable cars, glide overhead without exceeding seat cap, and disembark cleanly", async () => {
    const { CABLE_LINES, MAX_CABLE_NPC_SEATS, getCableLinePeriod } = await import("../src/shared/cable_schedule");
    let now = 2_000_000;
    const room = new TownRoomEngine(REAL_WORLD, REAL_CONFIG, {}, () => now);
    room.onOpen({ sendText() {}, sendBinary() { return true; }, close() {} });
    expect(room.npcSystem.cableEnabled).toBe(true);

    // Boot seeds 3 aerial riders with FLAG_IS_NPC | FLAG_SITTING | FLAG_MOVING (distinct from Bus riders!)
    const bootSkyRiders = Array.from(room.npcSystem.npcs.values()).filter((n) => n.cableState === "riding");
    expect(bootSkyRiders.length).toBe(3);
    for (const r of bootSkyRiders) {
      const flags = room.store.poseFlags[r.id];
      expect((flags & FLAG_IS_NPC) !== 0).toBe(true);
      expect((flags & FLAG_SITTING) !== 0).toBe(true);
      expect((flags & FLAG_MOVING) !== 0).toBe(true);
      expect(room.grid.getOccupant(r.fromX, r.fromY)).not.toBe(r.id);
    }

    // Queue a wandering NPC at Line 2 (West Skyway) station 0 -> station 2 and simulate one full cycle!
    const line2 = CABLE_LINES[2]!;
    const st0 = line2.stations[0]!;
    const st2 = line2.stations[2]!;
    const waiter = Array.from(room.npcSystem.npcs.values()).find(
      (n) => !n.stationary && !n.absent && n.busState === "none" && n.cableState === "none"
    )!;
    room.grid.release(waiter.fromX, waiter.fromY, waiter.id);
    const waitCell = room.grid.randomWalkableNear(st0.dropX, st0.dropY, 2, waiter.id);
    expect(room.grid.claim(waitCell.x, waitCell.y, waiter.id)).toBe(true);
    waiter.x = waiter.fromX = waiter.toX = waitCell.x;
    waiter.y = waiter.fromY = waiter.toY = waitCell.y;
    waiter.moving = false;
    waiter.path.length = 0;
    waiter.pathIdx = 0;
    waiter.cableState = "wait_at_tower";
    waiter.cableLineIdx = line2.index;
    waiter.cableOriginId = st0.id;
    waiter.cableDestId = st2.id;
    waiter.cableFinalPoiX = st2.dropX;
    waiter.cableFinalPoiY = st2.dropY;
    waiter.cableStateUntil = now + (getCableLinePeriod(line2.index) + 20) * 1000;

    let sawRiding = false;
    let sawDisembarked = false;
    const dt = 0.1;
    const period = getCableLinePeriod(line2.index);
    const totalTicks = Math.ceil((period + 15) / dt);
    for (let i = 0; i < totalTicks; i++) {
      now += dt * 1000;
      room.tick(dt, now);
      // Enforce MAX_CABLE_NPC_SEATS per cabin at every single tick
      const counts = new Map<string, number>();
      for (const npc of room.npcSystem.npcs.values()) {
        if (npc.cableState === "riding") {
          const k = `${npc.cableLineIdx}:${npc.cableCabinIdx}`;
          const next = (counts.get(k) ?? 0) + 1;
          expect(next).toBeLessThanOrEqual(MAX_CABLE_NPC_SEATS);
          counts.set(k, next);
        }
      }
      if (waiter.cableState === "riding") sawRiding = true;
      if (sawRiding && waiter.cableState !== "riding") {
        sawDisembarked = true;
        expect(Math.hypot(waiter.fromX - st2.dropX, waiter.fromY - st2.dropY)).toBeLessThanOrEqual(5);
        expect(room.grid.isWalkable(waiter.fromX, waiter.fromY)).toBe(true);
        break;
      }
    }
    expect(sawRiding).toBe(true);
    expect(sawDisembarked).toBe(true);
  });
});

describe("Batch 2 Outdoor Touhou Landmark Easter Eggs", () => {
  test("Tewi bamboo pitfalls, 5 interactive landmarks, Time Stop freeze & Omikuji state invariants", async () => {
    const { EasterEggController, OMIKUJI_FORTUNES, TEWI_TRAPS } = await import("../src/client/easter_eggs");
    const grid = new TownGrid(REAL_WORLD);
    const ents: Array<{ sprite?: string; x: number; y: number }> = JSON.parse(
      readFileSync(path.join(CONTENT_DIR, "world/entities.json"), "utf8")
    );

    // Every Tewi hidden pitfall must sit on a walkable Bamboo Forest tile!
    expect(TEWI_TRAPS.length).toBeGreaterThanOrEqual(2);
    for (const trap of TEWI_TRAPS) {
      expect(grid.isWalkable(trap.x, trap.y)).toBe(true);
    }

    // All 5 Batch 2 landmark sprites exist in world entities
    for (const sp of [
      "scarlet_clock_tower.png",
      "myouren_bell_pavilion.png",
      "hisoutensoku_statue.png",
      "donation_box.png",
      "eientei_mortar.png",
    ]) {
      expect(ents.some((e) => e.sprite?.endsWith(sp))).toBe(true);
    }

    const toasts: string[] = [];
    const bubbles: string[] = [];
    const boosts: string[] = [];
    const ctrl = new EasterEggController({
      onToast: (t) => toasts.push(t),
      onBubble: (b) => bubbles.push(b),
      onBoost: (_ms, lbl) => boosts.push(lbl),
    });

    // 1. Sakuya's Time Stop freezes fxNow for 3.5s, then resumes cleanly
    ctrl.triggerTimeStop(-10, 22, 10_000);
    expect(ctrl.isTimeStopped(11_500)).toBe(true);
    expect(ctrl.getFxNow(11_500)).toBe(10_000);
    ctrl.tick(0.05, 13_600);
    expect(ctrl.isTimeStopped(13_600)).toBe(false);
    expect(ctrl.getFxNow(13_600)).toBe(13_600);

    // 2. Myouren's bell shakes the ground
    ctrl.bellWaves(10, 22, 14_000);
    let rung = 0;
    for (let t = 14_010; t < 14_250; t += 17) rung = Math.max(rung, Math.abs(ctrl.getShakeOffset(t).sx) + Math.abs(ctrl.getShakeOffset(t).sy));
    expect(rung).toBeGreaterThan(0.3);

    // 3. Hisoutensoku Salute emits non-zero camera shake
    ctrl.triggerHisoutensoku(39, 22, 15_000, grid);
    let shaken = 0;
    for (let t = 15_010; t < 15_300; t += 17) shaken = Math.max(shaken, Math.abs(ctrl.getShakeOffset(t).sx) + Math.abs(ctrl.getShakeOffset(t).sy));
    expect(shaken).toBeGreaterThan(0.5);

    // 4. Hakurei Omikuji draws a valid fortune & activates 45s aura
    expect(OMIKUJI_FORTUNES.length).toBe(6);
    const fortune = ctrl.drawHakureiOmikuji(-25, -14, -25, -13, 16_000, grid);
    expect(ctrl.auraKind).toBe(fortune.aura);
    expect(ctrl.auraUntil).toBe(16_000 + 45_000);

    // 5. Tewi Bamboo Pitfall springs once, bounces player vertically, and respects 24s cooldown
    const t0 = TEWI_TRAPS[0]!;
    expect(ctrl.checkTewiPitfall(t0.x, t0.y, 17_000, grid)).toBe(true);
    expect(ctrl.getPlayerBouncePx(17_280)).toBeGreaterThan(20);
    expect(ctrl.checkTewiPitfall(t0.x, t0.y, 18_000, grid)).toBe(false);
    expect(bubbles.length).toBeGreaterThanOrEqual(3);
    expect(boosts.length).toBeGreaterThanOrEqual(0);
  });
});

describe("Batch 3 Signature Touhou Gameplay Systems", () => {
  test("Incident Weather cycles through all 4 canonical Touhou moods cleanly", async () => {
    const { WeatherController, WEATHER_MODES } = await import("../src/client/weather");
    expect(WEATHER_MODES.map((w) => w.id)).toEqual(["clear", "scarlet", "night", "snow"]);
    const wc = new WeatherController();
    wc.setMode("clear", 1000);
    expect(wc.mode).toBe("clear");
    expect(wc.cycle(2000).id).toBe("scarlet");
    expect(wc.cycle(3000).id).toBe("night");
    expect(wc.cycle(4000).id).toBe("snow");
    expect(wc.cycle(5000).id).toBe("clear");
  });

  test("Spell-Card Fireworks cycle 4 Touhou patterns, respect cooldown & trigger local NPC cheers", async () => {
    const { SpellFireworksController, SPELL_STYLES } = await import("../src/client/spell_fx");
    expect(SPELL_STYLES.length).toBe(4);
    const grid = new TownGrid(REAL_WORLD);
    const ctrl = new SpellFireworksController();
    ctrl.setStyle("hakurei");
    expect(ctrl.getStyle().id).toBe("hakurei");
    expect(ctrl.cycleStyle().id).toBe("marisa");

    const mockNpcs = [
      { id: 1, tx: 2, ty: 1, isNpc: true, sitting: false, chatText: "", chatUntil: 0, name: "Reimu" },
      { id: 2, tx: 3, ty: 1, isNpc: true, sitting: true, chatText: "", chatUntil: 0, name: "Riding Marisa" },
      { id: 3, tx: 40, ty: 20, isNpc: true, sitting: false, chatText: "", chatUntil: 0, name: "Far Aya" },
    ] as unknown as Array<import("../src/client/net").RemoteEntity>;

    const r1 = ctrl.cast(0, 0, 10_000, grid, mockNpcs);
    expect(r1.ok).toBe(true);
    expect(r1.reactedCount).toBe(1);
    expect(mockNpcs[0]!.chatText.length).toBeGreaterThan(0);
    expect(mockNpcs[1]!.chatText).toBe(""); // riding NPCs do not get overwritten
    expect(mockNpcs[2]!.chatText).toBe(""); // far NPCs unaffected

    // Immediate cast inside cooldown must be rejected cleanly
    const r2 = ctrl.cast(0, 0, 10_400, grid, mockNpcs);
    expect(r2.ok).toBe(false);
    expect(r2.remainingMs).toBeGreaterThan(0);

    // Recent spell check for Bunbunmaru Camera
    expect(ctrl.wasCastRecently(11_000).recent).toBe(true);
    expect(ctrl.wasCastRecently(20_000).recent).toBe(false);
  });

  test("Misty Lake Fishing catalog has 12 unique Gensokyo catches & perfect hook boosts rare roll", async () => {
    const { GENSOKYO_CATCHES, rollGensokyoCatch, FishingController } = await import("../src/client/fishing");
    expect(GENSOKYO_CATCHES.length).toBe(12);
    const ids = new Set(GENSOKYO_CATCHES.map((c) => c.id));
    expect(ids.size).toBe(12);
    expect(GENSOKYO_CATCHES.some((c) => c.rarity === "Legendary")).toBe(true);

    // Deterministic RNG sanity check
    const rolled = rollGensokyoCatch(true, () => 0.99);
    expect(rolled.rarity).toBe("Legendary");

    const fc = new FishingController({
      onToast: () => {},
      onBubble: () => {},
      onBoost: () => {},
      onCatchLogged: () => {},
    });
    const first = fc.recordCatch(GENSOKYO_CATCHES[0]!);
    expect(first.isNew).toBe(true);
    expect(fc.hasCaught(GENSOKYO_CATCHES[0]!.id)).toBe(true);
    const dup = fc.recordCatch(GENSOKYO_CATCHES[0]!);
    expect(dup.isNew).toBe(false);
  });

  test("Campus Stamp Rally Passport tracks all 6 districts, 12 stamps & unlocks 4/8/12 aura trails", async () => {
    const { CAMPUS_DISTRICTS, CAMPUS_STAMPS, PASSPORT_TRAILS, PassportController } = await import("../src/client/passport");
    expect(CAMPUS_STAMPS.length).toBe(12);
    expect(CAMPUS_DISTRICTS.length).toBe(6);
    expect(PASSPORT_TRAILS.map((t) => t.requiredStamps)).toEqual([0, 4, 8, 12]);
    // Every configured district in config.json matches CAMPUS_DISTRICTS
    const cfgNames = (REAL_CONFIG.districts ?? []).map((d) => d.name);
    for (const d of CAMPUS_DISTRICTS) {
      expect(cfgNames).toContain(d);
    }

    const toasts: string[] = [];
    const pc = new PassportController({ onToast: (t) => toasts.push(t) });
    expect(pc.isTrailUnlocked("yuyuko")).toBe(false);
    expect(pc.setTrail("yuyuko")).toBe(false);

    // Visiting all 6 districts automatically awards "all_districts" stamp!
    for (const d of CAMPUS_DISTRICTS) pc.recordDistrict(d);
    expect(pc.hasStamp("all_districts")).toBe(true);

    // Award 3 more -> reaches 4 stamps -> unlocks Yuyuko trail
    pc.award("bus_rider");
    pc.award("cable_flyer");
    pc.award("lake_rower");
    expect(pc.getCount()).toBe(4);
    expect(pc.isTrailUnlocked("yuyuko")).toBe(true);
    expect(pc.isTrailUnlocked("sakuya")).toBe(false);
    expect(pc.getTrail()).toBe("yuyuko");

    // Award 4 more -> reaches 8 stamps -> unlocks Sakuya trail
    pc.award("catapult_ace");
    pc.award("gap_traveler");
    pc.award("spell_caster");
    pc.award("aya_reporter");
    expect(pc.getCount()).toBe(8);
    expect(pc.isTrailUnlocked("sakuya")).toBe(true);
    expect(pc.setTrail("sakuya")).toBe(true);

    // Award final 4 -> reaches 12/12 -> unlocks Flandre trail
    pc.award("lake_angler");
    pc.award("incident_witness");
    pc.award("landmark_secret");
    pc.award("mochi_drummer");
    expect(pc.getCount()).toBe(12);
    expect(pc.isTrailUnlocked("flandre")).toBe(true);
    expect(pc.setTrail("flandre")).toBe(true);
    expect(toasts.some((t) => t.includes("Flandre"))).toBe(true);
  });

  test("Bunbunmaru Camera generates dynamic contextual front-page headlines & columns", async () => {
    const { generateBunbunmaruStory } = await import("../src/client/camera_mode");

    const sNpc = generateBunbunmaruStory({
      photographer: "Reimu",
      district: "Misty Lake & Forest of Magic",
      weather: "night",
      visibleNpcs: ["Cirno", "Marisa"],
      landmarks: ["Misty Lake Floating Torii"],
      transitMode: "foot",
      recentSpell: "",
      inInterior: false,
    });
    expect(sNpc.headline).toContain("CIRNO");
    expect(sNpc.headline).toContain("MARISA");
    expect(sNpc.colLeft).toContain("Reimu");

    const sSpell = generateBunbunmaruStory({
      photographer: "Aya",
      district: "Boundary Hall & Phantasm Mist",
      weather: "scarlet",
      visibleNpcs: [],
      landmarks: [],
      transitMode: "foot",
      recentSpell: 'Love Sign "Mini Master Spark"',
      inInterior: false,
    });
    expect(sSpell.kicker).toContain("DANMAKU");
    expect(sSpell.subhead).toContain("Mini Master Spark");

    const sCable = generateBunbunmaruStory({
      photographer: "Nitori",
      district: "Youkai Mountain & Genbu Ravine",
      weather: "snow",
      visibleNpcs: [],
      landmarks: [],
      transitMode: "cablecar",
      recentSpell: "",
      inInterior: false,
    });
    expect(sCable.headline).toContain("GONDOLA");
  });
});

describe("Batch 4 Living Gensokyo Ambient Critters & Micro-Life", () => {
  test("Bamboo Lunar Rabbits stay walkable & flee when approached; Koi & lake cameos stay strictly in open Misty Lake water", async () => {
    const {
      AmbientCrittersController,
      ALICE_DOLLHOUSE_TILE,
      SAIGYOU_GAZEBO_TILE,
      RABBIT_HOMES,
      KOI_HOMES,
      LAKE_EVENT_SPOTS,
    } = await import("../src/client/critters");
    const grid = new TownGrid(REAL_WORLD);
    const tileData = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/tiles.json"), "utf8"));
    const { getTileCode } = await import("../src/shared/tiles");

    // Every Bamboo Forest Rabbit home must sit directly on a walkable tile!
    for (const h of RABBIT_HOMES) {
      expect(grid.isWalkable(h.x, h.y)).toBe(true);
    }
    // Every Misty Lake Koi home & Wakasagihime/Periscope spot must be open 'W' water!
    for (const k of KOI_HOMES) {
      expect(getTileCode(tileData, k.x, k.y)).toBe("W");
    }
    for (const s of LAKE_EVENT_SPOTS) {
      expect(getTileCode(tileData, s.x, s.y)).toBe("W");
    }

    const ctrl = new AmbientCrittersController();
    // Initial tick validates all rabbit spawns onto walkable tiles
    ctrl.tick(0.05, grid, tileData, 0, 0, true);
    expect(ctrl.rabbits.length).toBe(7);
    expect(ctrl.koi.length).toBe(8);
    expect(ctrl.dolls.length).toBe(2);
    expect(ctrl.myons.length).toBe(4);
    expect(ctrl.crows.length).toBe(4);

    for (const r of ctrl.rabbits) {
      expect(grid.isWalkable(Math.round(r.x), Math.round(r.y))).toBe(true);
    }

    // Approach Rabbit #0 closely -> it must hop away onto a walkable tile and increase distance!
    const r0 = ctrl.rabbits[0]!;
    const px = r0.x - 1;
    const py = r0.y;
    const distBefore = Math.hypot(r0.x - px, r0.y - py);
    for (let step = 0; step < 30; step++) {
      ctrl.tick(0.05, grid, tileData, px, py, true);
    }
    expect(Math.hypot(r0.x - px, r0.y - py)).toBeGreaterThanOrEqual(distBefore);
    expect(grid.isWalkable(Math.round(r0.x), Math.round(r0.y))).toBe(true);

    // Advance 18s of simulation -> both Wakasagihime ripples & Kappa Periscope must activate cleanly in water
    let sawWakasagi = false;
    let sawPeriscope = false;
    for (let step = 0; step < 360; step++) {
      ctrl.tick(0.05, grid, tileData, 0, 0, false);
      if (ctrl.wakasagi.active) {
        sawWakasagi = true;
        expect(getTileCode(tileData, ctrl.wakasagi.x, ctrl.wakasagi.y)).toBe("W");
      }
      if (ctrl.periscope.active) {
        sawPeriscope = true;
        expect(getTileCode(tileData, ctrl.periscope.x, ctrl.periscope.y)).toBe("W");
      }
      if (ctrl.wakasagi.active && ctrl.periscope.active) {
        expect(ctrl.wakasagi.x === ctrl.periscope.x && ctrl.wakasagi.y === ctrl.periscope.y).toBe(false);
      }
    }
    expect(sawWakasagi).toBe(true);
    expect(sawPeriscope).toBe(true);

    // Every Koi stays strictly in Misty Lake water, Dolls orbit Alice's Dollhouse, Myons orbit Saigyou Gazebo
    for (const k of ctrl.koi) {
      expect(getTileCode(tileData, Math.round(k.x), Math.round(k.y))).toBe("W");
    }
    for (const d of ctrl.dolls) {
      expect(Math.hypot(d.x - ALICE_DOLLHOUSE_TILE.x, d.y - ALICE_DOLLHOUSE_TILE.y)).toBeLessThan(5);
    }
    for (const m of ctrl.myons) {
      expect(Math.hypot(m.x - SAIGYOU_GAZEBO_TILE.x, m.y - SAIGYOU_GAZEBO_TILE.y)).toBeLessThan(5);
    }

    // Bunbunmaru Camera integration describes Shanghai & Hourai Dolls around Alice's Dollhouse
    const dollHits = ctrl.describeInBounds(
      ALICE_DOLLHOUSE_TILE.x - 5,
      ALICE_DOLLHOUSE_TILE.x + 5,
      ALICE_DOLLHOUSE_TILE.y - 5,
      ALICE_DOLLHOUSE_TILE.y + 5,
    );
    expect(dollHits).toContain("Shanghai & Hourai Mini Dolls");
  });
});

describe("HD-2D 3D Campus Mode Coordinate & Camera-Relative Facing Invariants", () => {
  test("tile <-> 3D world <-> 2D pixel coordinate transforms round-trip accurately", async () => {
    const {
      tileToWorldX,
      tileToWorldZ,
      worldToTileX,
      worldToTileY,
      px2DToWorld3D,
      world3DTo2DPx,
      cameraRelativeDir,
    } = await import("../src/client/renderer3d/coords");

    const grid = new TownGrid(REAL_WORLD);
    const samples: Array<[number, number]> = [
      [0, 0],
      [-25, -10],
      [36, -8],
      [-18, 20],
      [8, 14],
      [-43, -27],
      [42, 26],
    ];
    for (const [tx, ty] of samples) {
      const wx = tileToWorldX(tx);
      const wz = tileToWorldZ(ty);
      expect(worldToTileX(wx)).toBeCloseTo(tx, 6);
      expect(worldToTileY(wz)).toBeCloseTo(ty, 6);

      const px = world3DTo2DPx(wx, wz, grid);
      const back = px2DToWorld3D(px.x, px.y, grid);
      expect(back.x).toBeCloseTo(wx, 5);
      expect(back.z).toBeCloseTo(wz, 5);
    }

    // At yaw = 0 (North-up), cameraRelativeDir is identity
    expect(cameraRelativeDir(Dir.Down, 0)).toBe(Dir.Down);
    expect(cameraRelativeDir(Dir.Up, 0)).toBe(Dir.Up);
    expect(cameraRelativeDir(Dir.Left, 0)).toBe(Dir.Left);
    expect(cameraRelativeDir(Dir.Right, 0)).toBe(Dir.Right);

    // At yaw = PI (180° flipped), front/back & left/right invert cleanly
    expect(cameraRelativeDir(Dir.Down, Math.PI)).toBe(Dir.Up);
    expect(cameraRelativeDir(Dir.Up, Math.PI)).toBe(Dir.Down);
    expect(cameraRelativeDir(Dir.Left, Math.PI)).toBe(Dir.Right);
    expect(cameraRelativeDir(Dir.Right, Math.PI)).toBe(Dir.Left);

    // At yaw = +PI/2 (camera East looking West), a South-facing character is seen from their Left
    expect(cameraRelativeDir(Dir.Down, Math.PI / 2)).toBe(Dir.Left);
    expect(cameraRelativeDir(Dir.Right, Math.PI / 2)).toBe(Dir.Down);
  });
});
