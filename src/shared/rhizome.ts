/**
 * It is all one plant (`rhizome.ts`). Under the forest there is one root, and it goes all the way round. Shake the bit
 * that lies bare and a hump runs off along it, under whatever is standing there, and comes back from the other side.
 * Where a hump is follows from when it was sent, so only that is ever told, and where two of them met.
 */
import type { Body, CampusField } from "./field";
import { tenth } from "./field";
import { Flight, type ToyAsk, type ToyEvent } from "./toys";

export const ROOT = { x: 29, y: -17 } as const;
export const ROOT_REACH = 1.5;
/** Past Mokou, under both roads, round the back of the stop and the mortars, and home. */
export const ROOT_LOOP: ReadonlyArray<{ x: number; y: number }> = [
  ROOT, { x: 27, y: -19.6 }, { x: 27, y: -22 }, { x: 24, y: -19 }, { x: 22, y: -14 }, { x: 22, y: -8 }, { x: 28, y: -8 }, { x: 34, y: -9.6 },
  { x: 38, y: -9.6 }, { x: 39, y: -14 }, { x: 38, y: -18 }, { x: 33, y: -16.6 },
];
const LEGS = ROOT_LOOP.map((p, i) => {
  const q = ROOT_LOOP[(i + 1) % ROOT_LOOP.length]!;
  return Math.hypot(q.x - p.x, q.y - p.y);
});
export const ROOT_LEN = LEGS.reduce((a, b) => a + b, 0);
/** Tiles a second. A bus is slower. */
export const HUMP_SPEED = 6.5;
export const LAP_SEC = ROOT_LEN / HUMP_SPEED;
const MOST = 4;
const REST_MS = 600;
export const LAUNCH_REACH = 1.9;

export const enum Root {
  /** Asked for: shake it. Told: `id` did, at server clock `at`, and it went that way (`to` 0 or 1). */
  Shake = 1,
  /** Two of them met at x, y. */
  Meet = 2,
}

/** `d` tiles along, any number of times round, either way. */
export function rootAt(d: number): { x: number; y: number } {
  let left = ((d % ROOT_LEN) + ROOT_LEN) % ROOT_LEN;
  for (let i = 0; i < LEGS.length; i++) {
    const n = LEGS[i]!;
    if (left > n) {
      left -= n;
      continue;
    }
    const a = ROOT_LOOP[i]!, b = ROOT_LOOP[(i + 1) % ROOT_LOOP.length]!;
    return { x: a.x + ((b.x - a.x) * left) / n, y: a.y + ((b.y - a.y) * left) / n };
  }
  return ROOT;
}

export interface Hump {
  at: number;
  way: number;
}

/** How far along a hump is, or null once it is home. */
export function humpAt(h: Hump, clockSec: number): number | null {
  const sec = clockSec - h.at;
  if (sec < 0 || sec > LAP_SEC) return null;
  return h.way ? ROOT_LEN - sec * HUMP_SPEED : sec * HUMP_SPEED;
}

/** When two that run opposite ways meet, on the server clock, or null if they never do. */
export function meeting(a: Hump, b: Hump): number | null {
  if (a.way === b.way) return null;
  const t = (a.at + b.at + LAP_SEC) / 2;
  return t > Math.max(a.at, b.at) && t < Math.min(a.at, b.at) + LAP_SEC ? t : null;
}

export class Rhizome {
  readonly humps: Hump[] = [];
  private way = 0;
  private shookAt = -Infinity;
  private last = 0;

  constructor(private readonly f: CampusField) {}

  ask(b: Body, msg: ToyAsk, clockSec: number, now: number): void {
    if (msg.a !== Root.Shake || now - this.shookAt < REST_MS || this.humps.length >= MOST || Math.hypot(b.x - ROOT.x, b.y - ROOT.y) > ROOT_REACH) return;
    this.shookAt = now;
    const h = { at: Math.round(clockSec * 100) / 100, way: this.way };
    this.way = 1 - this.way;
    this.humps.push(h);
    this.f.tell({ k: "root", id: b.id, skin: b.skinIdx, x: ROOT.x, y: ROOT.y, a: Root.Shake, to: h.way, at: h.at });
  }

  tick(clockSec: number): void {
    const { humps } = this;
    const from = this.last;
    this.last = clockSec;
    if (humps.length === 0) return;
    for (let i = 0; i < humps.length; i++) for (let j = i + 1; j < humps.length; j++) {
      const t = meeting(humps[i]!, humps[j]!);
      if (t !== null && t > from && t <= clockSec) this.meet(rootAt(humpAt(humps[i]!, t) ?? 0));
    }
    for (let i = humps.length - 1; i >= 0; i--) if (clockSec - humps[i]!.at > LAP_SEC) humps.splice(i, 1);
  }

  private meet(p: { x: number; y: number }): void {
    this.f.tell({ k: "root", id: 0, skin: 0, x: tenth(p.x), y: tenth(p.y), a: Root.Meet });
    const players = new Set(this.f.players().map((b) => b.id));
    for (const b of this.f.near(p.x, p.y, LAUNCH_REACH)) {
      if (players.has(b.id)) continue;
      this.f.tell({ k: "fly", id: b.id, skin: b.skinIdx, x: tenth(b.x), y: tenth(b.y), tx: tenth(b.x), ty: tenth(b.y), a: Flight.Rise });
    }
  }

  /** For whoever comes round the corner while one is under way. */
  greet(): ToyEvent[] {
    return this.humps.map((h) => ({ k: "root", id: 0, skin: 0, x: ROOT.x, y: ROOT.y, a: Root.Shake, to: h.way, at: h.at }));
  }
}
