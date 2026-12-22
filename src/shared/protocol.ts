import type { ToyAsk, ToyEvent } from "./toys";
import type { RoomActivityState } from "./interiors";

/**
 * Compact binary WebSocket protocol + lightweight JSON control messages.
 *
 * Facing direction enum (matches SpriteSheetSlicer row order):
 *   0 = Down, 1 = Left, 2 = Right, 3 = Up
 */
export const enum Dir {
  Down = 0,
  Left = 1,
  Right = 2,
  Up = 3,
}

export const enum BinOp {
  Pos = 1,      // C -> S: 7 B   [u8 op, i16 x*32, i16 y*32, u8 dir, u8 flags]
  Snapshot = 2, // S -> C: 7+N*9 B [u8 op, u32 serverMs, u16 count, (u16 id, i16 x*32, i16 y*32, u8 dir, u8 flags, u8 skinIdx)*N]
  Ping = 3,     // C -> S: 10 B  [u8 op, u8 slot, f64 clientSendMs]
  Pong = 4,     // S -> C: 18 B  [u8 op, u8 slot, f64 clientSendMs, f64 serverTimeMs]
  Correct = 5,  // S -> C: 10 B  [u8 op, f32 x, f32 y, u8 dir]
  Unwatch = 6,  // S -> C: 3+N*2 B [u8 op, u16 count, u16 id*N]
}

export const CLOSE_FULL = 4002;
export const CLOSE_MOVED = 4004;
export const CLOSE_IDLE = 4008;
export const CLOSE_OVERSIZE = 4009;

export const FLAG_MOVING = 1;
export const FLAG_STEP_PARITY = 2;
export const FLAG_IS_NPC = 4;
export const FLAG_TALKING = 8;
export const FLAG_THOUGHT = 16;
export const FLAG_RIDE_BIKE = 32;
export const FLAG_RIDE_MOTO = 64;
export const FLAG_SITTING = 128;

/** 0 is on foot; the rest are in `rides.ts`. */
export type VehicleKind = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;

export interface EntitySnapshotEntry {
  id: number;
  x: number;
  y: number;
  dir: Dir;
  flags: number;
  skinIdx: number;
}

export interface PlayerMeta {
  id: number;
  name: string;
  skinIdx: number;
  isNpc?: boolean;
  dialogue?: string;
  kit?: number;
}

export type ServerJsonMsg =
  | {
      t: "welcome";
      id: number;
      name: string;
      skinIdx: number;
      x: number;
      y: number;
      spectating: boolean;
      /** Static NPC metadata only; player metadata is pushed as `meta` when a player first enters the client's AOI. */
      entities: PlayerMeta[];
      hashes: Record<string, string>;
      rt?: string;
      /** Active (non-spectating) humans in this channel. */
      online?: number;
      /** Channel (town instance) number this socket was assigned to. */
      channel?: number;
    }
  | { t: "online"; n: number }
  | { t: "unwatch"; ids: number[] }
  | { t: "meta"; id: number; name: string; skinIdx: number; kit?: number }
  | { t: "chat"; id: number; name: string; text: string }
  | ({ t: "play" } & ToyEvent)
  /** `resync`: the server rejected a transition and re-sends the current room (+ a full snapshot). */
  | { t: "room"; roomId: string; x: number; y: number; activity?: RoomActivityState; resync?: boolean }
  | { t: "room_state"; roomId: string; activity: RoomActivityState }
  | { t: "patch"; version: number; changed: string[]; hashes: Record<string, string> }
  | { t: "challenge"; sitekey: string }
  | { t: "busy" | "full"; retryAfter?: number }
  | { t: "reset" };

export type ClientJsonMsg =
  | {
      t: "hello";
      name?: string;
      skinIdx?: number;
      sessionId?: string;
      rt?: string;
      turnstile?: string;
      challenge?: boolean;
      roomId?: string;
      x?: number;
      y?: number;
      dir?: Dir;
      returnX?: number;
      returnY?: number;
      /** What Nitori has done to their rides (`kit.ts`). */
      kit?: number;
      /** Client viewport size in tiles (drives the per-client AOI window). */
      vw?: number;
      vh?: number;
    }
  | { t: "view"; vw: number; vh: number }
  | { t: "meta"; name?: string; skinIdx?: number; kit?: number }
  | { t: "chat"; text: string }
  | { t: "talk"; npcId: number; active: boolean }
  | ({ t: "play" } & ToyAsk)
  | { t: "transit"; station: string }
  | { t: "enter"; buildingId: string; door?: string }
  | { t: "portal"; id: string }
  | { t: "exit" }
  | { t: "room_action"; action: "note" | "score" | "counter"; text?: string; value?: number }
  | { t: "transport"; mode: "catapult" | "cablecar" | "gap" | "boat" | "bus"; toX: number; toY: number };

export const POS_BYTES = 7;
export const SNAPSHOT_HEADER_BYTES = 7;
export const SNAPSHOT_ENTRY_BYTES = 9;
export const COORD_SCALE = 32; // 1/32 tile = 1px precision across [-1024, +1023.97] tiles

function packCoord(v: number): number {
  const q = Math.round(v * COORD_SCALE);
  return q < -32768 ? -32768 : q > 32767 ? 32767 : q;
}

/** `dir` may carry a ride as well: see `packDir`. */
export function writePosInto(v: DataView, x: number, y: number, dir: number, flags: number): void {
  v.setUint8(0, BinOp.Pos);
  v.setInt16(1, packCoord(x), true);
  v.setInt16(3, packCoord(y), true);
  v.setUint8(5, dir & 255);
  v.setUint8(6, flags & 255);
}

export function encodePos(x: number, y: number, dir: number, flags: number): ArrayBuffer {
  const buf = new ArrayBuffer(POS_BYTES);
  writePosInto(new DataView(buf), x, y, dir, flags);
  return buf;
}

export function writeSnapshotHeader(v: DataView, serverMs: number, count: number): void {
  v.setUint8(0, BinOp.Snapshot);
  v.setUint32(1, serverMs >>> 0, true);
  v.setUint16(5, count, true);
}

export function writeSnapshotEntry(
  v: DataView,
  off: number,
  id: number,
  x: number,
  y: number,
  dir: number,
  flags: number,
  skinIdx: number
): void {
  v.setUint16(off, id, true);
  v.setInt16(off + 2, packCoord(x), true);
  v.setInt16(off + 4, packCoord(y), true);
  v.setUint8(off + 6, dir & 255);
  v.setUint8(off + 7, flags & 255);
  v.setUint8(off + 8, skinIdx & 255);
}

export function decodePos(buf: ArrayBuffer | Uint8Array): { x: number; y: number; dir: Dir; flags: number } | null {
  const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  if (u8.byteLength < POS_BYTES || u8[0] !== BinOp.Pos) return null;
  const v = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  return {
    x: v.getInt16(1, true) / COORD_SCALE,
    y: v.getInt16(3, true) / COORD_SCALE,
    dir: (v.getUint8(5) & 3) as Dir,
    flags: v.getUint8(6),
  };
}

export function encodeSnapshot(serverMs: number, entities: EntitySnapshotEntry[]): ArrayBuffer {
  const n = entities.length;
  const buf = new ArrayBuffer(SNAPSHOT_HEADER_BYTES + n * SNAPSHOT_ENTRY_BYTES);
  const v = new DataView(buf);
  writeSnapshotHeader(v, serverMs, n);
  let off = SNAPSHOT_HEADER_BYTES;
  for (let i = 0; i < n; i++) {
    const p = entities[i];
    writeSnapshotEntry(v, off, p.id, p.x, p.y, p.dir, p.flags, p.skinIdx);
    off += SNAPSHOT_ENTRY_BYTES;
  }
  return buf;
}

export function decodeSnapshot(buf: ArrayBuffer | Uint8Array): { serverMs: number; entities: EntitySnapshotEntry[]; events?: ServerJsonMsg[] } | null {
  const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  if (u8.byteLength < SNAPSHOT_HEADER_BYTES || u8[0] !== BinOp.Snapshot) return null;
  const v = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const serverMs = v.getUint32(1, true);
  const n = v.getUint16(5, true);
  const dataEnd = SNAPSHOT_HEADER_BYTES + n * SNAPSHOT_ENTRY_BYTES;
  if (u8.byteLength < dataEnd) return null;
  const entities: EntitySnapshotEntry[] = new Array(n);
  let off = SNAPSHOT_HEADER_BYTES;
  for (let i = 0; i < n; i++) {
    entities[i] = {
      id: v.getUint16(off, true),
      x: v.getInt16(off + 2, true) / COORD_SCALE,
      y: v.getInt16(off + 4, true) / COORD_SCALE,
      dir: (v.getUint8(off + 6) & 3) as Dir,
      flags: v.getUint8(off + 7),
      skinIdx: v.getUint8(off + 8),
    };
    off += SNAPSHOT_ENTRY_BYTES;
  }
  const events = decodeSnapshotTrailer(u8, dataEnd);
  return events ? { serverMs, entities, events } : { serverMs, entities };
}

const textDecoder = new TextDecoder();
const textEncoder = new TextEncoder();

export function encodeJsonTrailer(events: ServerJsonMsg[]): Uint8Array {
  return textEncoder.encode(JSON.stringify(events));
}

/**
 * Zero-allocation UTF-8 JSON trailer encoder writing directly into `dst` starting at `offset`.
 * Returns bytes written, or `-1` if `dst` does not have enough remaining capacity.
 */
export function encodeJsonTrailerInto(events: ServerJsonMsg[], dst: Uint8Array, offset: number): number {
  const json = JSON.stringify(events);
  const avail = dst.byteLength - offset;
  if (avail < json.length) return -1;
  const { read, written } = textEncoder.encodeInto(json, dst.subarray(offset));
  return read === json.length ? written : -1;
}

/**
 * Write an already-serialized JSON string into `dst` at `offset` as UTF-8.
 * Returns bytes written, or `-1` if `dst` does not have enough remaining capacity.
 */
export function encodeStringInto(json: string, dst: Uint8Array, offset: number): number {
  const avail = dst.byteLength - offset;
  if (avail < json.length) return -1;
  const { read, written } = textEncoder.encodeInto(json, dst.subarray(offset));
  return read === json.length ? written : -1;
}

export function decodeSnapshotTrailer(u8: Uint8Array, dataEnd: number): ServerJsonMsg[] | null {
  if (dataEnd >= u8.byteLength) return null;
  try {
    const parsed = JSON.parse(textDecoder.decode(u8.subarray(dataEnd)));
    return Array.isArray(parsed) ? (parsed as ServerJsonMsg[]) : null;
  } catch {
    return null;
  }
}

export const PING_BYTES = 10;

export function writePingInto(v: DataView, slot: number, clientSendMs: number): void {
  v.setUint8(0, BinOp.Ping);
  v.setUint8(1, slot & 15);
  v.setFloat64(2, clientSendMs, true);
}

export function encodePing(slot: number, clientSendMs: number): ArrayBuffer {
  const buf = new ArrayBuffer(PING_BYTES);
  writePingInto(new DataView(buf), slot, clientSendMs);
  return buf;
}

export function decodePing(buf: ArrayBuffer | Uint8Array): { slot: number; clientSendMs: number } | null {
  const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  if (u8.byteLength < 10 || u8[0] !== BinOp.Ping) return null;
  const v = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  return { slot: v.getUint8(1) & 15, clientSendMs: v.getFloat64(2, true) };
}

export const PONG_BYTES = 18;
export const CORRECT_BYTES = 10;

export function writePongInto(v: DataView, slot: number, clientSendMs: number, serverTimeMs: number): void {
  v.setUint8(0, BinOp.Pong);
  v.setUint8(1, slot & 15);
  v.setFloat64(2, clientSendMs, true);
  v.setFloat64(10, serverTimeMs, true);
}

export function encodePong(slot: number, clientSendMs: number, serverTimeMs: number): ArrayBuffer {
  const buf = new ArrayBuffer(PONG_BYTES);
  writePongInto(new DataView(buf), slot, clientSendMs, serverTimeMs);
  return buf;
}

export function decodePong(
  buf: ArrayBuffer | Uint8Array
): { slot: number; clientSendMs: number; serverTimeMs: number } | null {
  const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  if (u8.byteLength < 18 || u8[0] !== BinOp.Pong) return null;
  const v = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  return {
    slot: v.getUint8(1) & 15,
    clientSendMs: v.getFloat64(2, true),
    serverTimeMs: v.getFloat64(10, true),
  };
}

export function writeCorrectInto(v: DataView, x: number, y: number, dir: Dir): void {
  v.setUint8(0, BinOp.Correct);
  v.setFloat32(1, x, true);
  v.setFloat32(5, y, true);
  v.setUint8(9, dir & 3);
}

export function encodeCorrect(x: number, y: number, dir: Dir): ArrayBuffer {
  const buf = new ArrayBuffer(CORRECT_BYTES);
  writeCorrectInto(new DataView(buf), x, y, dir);
  return buf;
}

export function decodeCorrect(buf: ArrayBuffer | Uint8Array): { x: number; y: number; dir: Dir } | null {
  const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  if (u8.byteLength < 10 || u8[0] !== BinOp.Correct) return null;
  const v = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  return { x: v.getFloat32(1, true), y: v.getFloat32(5, true), dir: (v.getUint8(9) & 3) as Dir };
}

export function encodeUnwatch(ids: number[], count = ids.length): ArrayBuffer {
  const n = Math.min(count, 65535);
  const buf = new ArrayBuffer(3 + n * 2);
  const v = new DataView(buf);
  v.setUint8(0, BinOp.Unwatch);
  v.setUint16(1, n, true);
  for (let i = 0; i < n; i++) {
    v.setUint16(3 + i * 2, ids[i] & 0xffff, true);
  }
  return buf;
}

export function decodeUnwatch(buf: ArrayBuffer | Uint8Array): number[] | null {
  const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  if (u8.byteLength < 3 || u8[0] !== BinOp.Unwatch) return null;
  const v = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const n = v.getUint16(1, true);
  if (u8.byteLength < 3 + n * 2) return null;
  const out = new Array<number>(n);
  for (let i = 0; i < n; i++) {
    out[i] = v.getUint16(3 + i * 2, true);
  }
  return out;
}

export function vecToDir(dx: number, dy: number, fallback: Dir): Dir {
  if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return fallback;
  if (Math.abs(dx) >= Math.abs(dy)) return dx > 0 ? Dir.Right : Dir.Left;
  return dy > 0 ? Dir.Up : Dir.Down;
}
