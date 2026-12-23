/**
 * Who is behind whom (`convoy.ts`). Passengers hold on to a rider or to the last passenger; every browser puts them on
 * the path it has drawn for the one in front, so a train bends round corners and nobody lags behind. `0` is us.
 */
import type { Dir } from "../shared/protocol";
import { Ride } from "../shared/rides";
import { GIANT_ID } from "../shared/giant";
import { ENGINE_ID } from "../shared/project";
import { benchOf } from "../shared/strays";
import { TRAIN_ID } from "../shared/train";
import { rideLook } from "./vehicles";

export interface Head {
  x: number;
  y: number;
  dir: Dir;
  ride: number;
}

export interface Place {
  id: number;
  x: number;
  y: number;
  dir: Dir;
  ride: Ride.Ski | Ride.Roof | Ride.Aboard | Ride.Pillion | Ride.Tow;
  /** What the one in front stands on, for the rope. */
  fx: number;
  fy: number;
  /** At the front of it all. */
  root: number;
}

const GAP = 1.05;
const STEP = 0.07;
const TRAIL = 420;
/** A passenger we have not heard of for this long has let go. They say so every four seconds. */
const FORGET_MS = 11000;
const FACE_X = [0, -1, 1, 0];
const FACE_Y = [-1, 0, 0, 1];

class Trail {
  readonly x = new Float32Array(TRAIL);
  readonly y = new Float32Array(TRAIL);
  readonly dir = new Uint8Array(TRAIL);
  head = -1;
  len = 0;
  seenAt = 0;

  push(x: number, y: number, dir: Dir): void {
    if (this.head >= 0) {
      const d = Math.hypot(x - this.x[this.head]!, y - this.y[this.head]!);
      if (d < STEP) return;
      // Put somewhere else: there is no way from there to here
      if (d > 4) this.len = 0;
    }
    this.head = (this.head + 1) % TRAIL;
    this.x[this.head] = x;
    this.y[this.head] = y;
    this.dir[this.head] = dir;
    this.len = Math.min(TRAIL, this.len + 1);
  }
}

export class Convoy {
  private readonly links = new Map<number, { to: number; at: number; until: number }>();
  private readonly trails = new Map<number, Trail>();
  readonly places: Place[] = [];
  private readonly behind = new Map<number, number[]>();

  link(id: number, to: number, now: number): void {
    if (id === to || this.root(to) === id) return;
    this.links.set(id, { to, at: this.links.get(id)?.at ?? now, until: id === 0 ? Infinity : now + FORGET_MS });
    this.regroup();
  }

  /** Whoever was holding on to them takes hold of the one in front instead. */
  unlink(id: number): void {
    const l = this.links.get(id);
    this.links.delete(id);
    if (l) for (const o of this.links.values()) if (o.to === id) o.to = l.to;
    this.regroup();
  }

  aheadOf(id: number): number | null {
    return this.links.get(id)?.to ?? null;
  }

  root(id: number): number {
    let at = id;
    for (let n = 0; n < 64; n++) {
      const up = this.links.get(at);
      if (!up) return at;
      at = up.to;
    }
    return at;
  }

  private regroup(): void {
    this.behind.clear();
    for (const [id, l] of this.links) {
      const list = this.behind.get(l.to);
      if (list) list.push(id);
      else this.behind.set(l.to, [id]);
    }
    for (const list of this.behind.values()) list.sort((a, b) => a - b);
  }

  /** Everybody behind `id`, front to back. Two who took hold of the same person at once are put in a row. */
  train(id: number): number[] {
    const out: number[] = [];
    const add = (at: number) => {
      for (const next of this.behind.get(at) ?? []) {
        if (out.length >= 40 || out.includes(next)) continue;
        out.push(next);
        add(next);
      }
    };
    add(id);
    return out;
  }

  tail(id: number): number {
    const root = this.root(id);
    return this.train(root).at(-1) ?? root;
  }

  /** `head` gives where somebody is drawn, or null when they are gone. */
  update(now: number, head: (id: number) => Head | null, riders: Iterable<number>, wet: (x: number, y: number) => boolean = () => false): void {
    this.places.length = 0;
    for (const [id, l] of [...this.links]) {
      const h = head(id);
      // Their own word for it can be a moment behind the news
      if (now > l.until || !h || (h.ride < Ride.Ski && now - l.at > 1500)) this.unlink(id);
    }
    for (const id of riders) {
      if (this.links.has(id)) continue;
      const h = head(id);
      if (!h || h.ride === 0 || h.ride === Ride.Tow) continue;
      let t = this.trails.get(id);
      if (!t) this.trails.set(id, (t = new Trail()));
      t.seenAt = now;
      t.push(h.x, h.y, h.dir);
      if (this.behind.has(id)) this.line(id, h, t, wet);
    }
    for (const [id, t] of this.trails) if (now - t.seenAt > 4000) this.trails.delete(id);
  }

  private line(root: number, h: Head, t: Trail, wet: (x: number, y: number) => boolean): void {
    const { pillion, tray } = rideLook(h.ride);
    let aboard = 0;
    // A rowboat needs a longer rope
    let dist = h.ride === Ride.Boat ? 1.6 : 0.25;
    let walked = 0;
    let k = 0;
    let px = h.x;
    let py = h.y;
    let front: { x: number; y: number } = h;
    let first = true;
    for (const id of this.train(root)) {
      if (root === GIANT_ID || root === ENGINE_ID || benchOf(root) >= 0) {
        // `riding.ts` knows the seats
        this.places.push({ id, x: h.x, y: h.y, dir: h.dir, ride: Ride.Pillion, fx: h.x, fy: h.y, root });
        continue;
      }
      if (root === TRAIN_ID) {
        this.places.push({ id, x: h.x - 1.3 - aboard++ * 0.95, y: h.y - 0.02, dir: h.dir, ride: Ride.Roof, fx: h.x, fy: h.y, root });
        continue;
      }
      if (tray && aboard < 3) {
        // Squeezed in at the front. Seen from the side the tray hides their knees
        const across = FACE_X[h.dir]!;
        const n = aboard++;
        this.places.push({ id, x: h.x + (across ? across * (0.72 + n * 0.3) : (n - 0.5 - (n > 1 ? 1 : 0)) * 0.34), y: h.y + (across ? 0.02 : FACE_Y[h.dir]! * 0.42) + n * 0.004, dir: h.dir, ride: Ride.Aboard, fx: h.x, fy: h.y, root });
        continue;
      }
      if (first && pillion) {
        first = false;
        const side = FACE_X[h.dir]! !== 0;
        // Always drawn before whoever is steering, unless we see their backs
        const p: Place = { id, x: h.x - FACE_X[h.dir]! * pillion, y: h.y + (side ? 0.02 : -FACE_Y[h.dir]! * pillion * 0.55), dir: h.dir, ride: Ride.Pillion, fx: h.x, fy: h.y, root };
        this.places.push(p);
        continue;
      }
      first = false;
      dist += GAP;
      let dir = h.dir;
      while (k < t.len) {
        const i = (t.head - k + TRAIL) % TRAIL;
        const nx = t.x[i]!;
        const ny = t.y[i]!;
        const d = Math.hypot(nx - px, ny - py);
        dir = t.dir[i] as Dir;
        if (walked + d >= dist) {
          const u = (dist - walked) / (d || 1);
          px += (nx - px) * u;
          py += (ny - py) * u;
          walked = dist;
          break;
        }
        walked += d;
        px = nx;
        py = ny;
        k++;
      }
      this.places.push({ id, x: px, y: py, dir, ride: wet(px, py) ? Ride.Ski : Ride.Tow, fx: front.x, fy: front.y, root });
      front = { x: px, y: py };
    }
  }
}
