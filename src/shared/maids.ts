/**
 * The fairy maids (`maids.ts`). There are ten of them, and between them they get about as much done as nobody would.
 * Where each one is, and what she is getting wrong, comes from the server clock, so nobody has to be told.
 */
import { hash } from "./field";
import { Dir } from "./protocol";

export const MAIDS = 10;

export const enum Chore {
  /** The same spot, for years. */
  Sweep = 0,
  Nap = 1,
  /** Plates, a great many, until she trips. */
  Plates = 2,
  Walk = 3,
  Stand = 4,
  /** Out of the pot, when she thinks nobody is looking. */
  Taste = 5,
  Stir = 6,
}

interface Post {
  room: string;
  chore: Chore;
  x: number;
  y: number;
  /** The other end of it, for those who go to and fro. */
  tx?: number;
  ty?: number;
  dir?: Dir;
}

const POSTS: readonly Post[] = [
  { room: "sdm_hall", chore: Chore.Sweep, x: 7, y: 6 },
  { room: "sdm_hall", chore: Chore.Nap, x: 16.6, y: 14.4 },
  { room: "sdm_hall", chore: Chore.Plates, x: 25, y: 13, tx: 5, ty: 4 },
  { room: "sdm_gallery", chore: Chore.Walk, x: 4, y: 5, tx: 39, ty: 5 },
  { room: "sdm_gallery", chore: Chore.Walk, x: 39, y: 2.6, tx: 4, ty: 2.6 },
  { room: "sdm_dining", chore: Chore.Stand, x: 6, y: 9, dir: Dir.Down },
  { room: "sdm_dining", chore: Chore.Plates, x: 23, y: 3.6, tx: 4, ty: 3.4 },
  { room: "sdm_kitchen", chore: Chore.Stir, x: 11.5, y: 9, dir: Dir.Up },
  { room: "sdm_kitchen", chore: Chore.Taste, x: 13.4, y: 9, dir: Dir.Up },
  { room: "sdm_kitchen", chore: Chore.Plates, x: 16, y: 3, tx: 3, ty: 2.4 },
];

export const maidsIn = (room: string): number[] => POSTS.flatMap((p, k) => (p.room === room ? [k] : []));

const PACE = 1.6;
/** Flat on her face, and then picking up what there is to pick up. */
export const TRIP_SEC = 3.4;
const REST_SEC = 2.5;

export interface Maid {
  x: number;
  y: number;
  dir: Dir;
  moving: boolean;
  chore: Chore;
  /** Seconds since she went over, or -1. */
  fell: number;
  /** Which way she is going, for those in the gallery: 0 from the west. */
  side: number;
}

export function maidAt(k: number, clockSec: number): Maid {
  const p = POSTS[k]!;
  const still = { x: p.x, y: p.y, dir: p.dir ?? Dir.Down, moving: false, chore: p.chore, fell: -1, side: 0 };
  if (p.tx === undefined || p.ty === undefined) {
    if (p.chore !== Chore.Sweep) return still;
    const s = Math.sin(clockSec * 0.7);
    return { ...still, x: p.x + s * 0.5, dir: Math.cos(clockSec * 0.7) > 0 ? Dir.Right : Dir.Left, moving: true };
  }
  const go = Math.hypot(p.tx - p.x, p.ty - p.y) / PACE;
  const trips = p.chore === Chore.Plates;
  const leg = go + REST_SEC + (trips ? TRIP_SEC : 0);
  const n = Math.floor(clockSec / leg);
  const s = clockSec - n * leg;
  const out = n % 2 === 0;
  // Never in the same place twice running
  const at = trips ? go * (0.3 + 0.45 * hash(n, k)) : Infinity;
  const fell = s > at && s < at + TRIP_SEC ? s - at : -1;
  const u = Math.min(1, (s <= at ? s : fell >= 0 ? at : s - TRIP_SEC) / go);
  const v = out ? u : 1 - u;
  const dx = (p.tx - p.x) * (out ? 1 : -1), dy = (p.ty - p.y) * (out ? 1 : -1);
  return {
    x: p.x + (p.tx - p.x) * v,
    y: p.y + (p.ty - p.y) * v,
    dir: Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? Dir.Right : Dir.Left) : dy > 0 ? Dir.Up : Dir.Down,
    moving: u < 1 && fell < 0,
    // She only sets out with a stack
    chore: trips && s > at ? Chore.Walk : p.chore,
    fell,
    side: dx > 0 ? 0 : 1,
  };
}
