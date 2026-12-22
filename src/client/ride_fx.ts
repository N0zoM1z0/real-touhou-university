/**
 * What rides leave behind them (`ride_fx.ts`): stars, steam, skid marks, spray, and the lean into a turn. It works from
 * where somebody is and what the wire says about their ride, so friends look the same as we do.
 */
import { Dir } from "../shared/protocol";
import { Ride, TRICK_BOOST, TRICK_STALL } from "../shared/rides";
import type { SpriteRef } from "./sprites";
import { STEAM_GREEN, STEAM_LIMIT } from "./drive";
import { rideLook } from "./vehicles";

type Art = (w: number, h: number, draw: (box: (x: number, y: number, w: number, h: number, c: string) => void) => void) => SpriteRef;
type Board = (ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, rot?: number, alpha?: number) => void;

interface Rider {
  x: number;
  y: number;
  vx: number;
  vy: number;
  slowVx: number;
  speed: number;
  dir: Dir;
  ride: number;
  trick: number;
  lean: number;
  mountedAt: number;
  owed: number;
  markOwed: number;
  seenAt: number;
}

interface Bit {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  age: number;
  life: number;
  size: number;
  grow: number;
  spin: number;
  fall: number;
  ref: SpriteRef;
}

const MAX_BITS = 170;
const MAX_MARKS = 260;
const MARK_MS = 5200;
const HOP_MS = 260;
export const FACE: Record<number, readonly [number, number]> = { [Dir.Down]: [0, -1], [Dir.Up]: [0, 1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] };

function puff(ride: number): "star" | "petal" | "steam" | "dust" {
  return ride === Ride.Broom || ride === Ride.Ufo ? "star" : ride === Ride.Orb ? "petal" : ride === Ride.Genjii || ride === Ride.Barrow || ride === Ride.Bowl ? "dust" : "steam";
}

export class RideFx {
  private readonly riders = new Map<number, Rider>();
  private readonly bits: Bit[] = [];
  /** Skid marks on the ground: where, and when they fade. */
  readonly marks: Array<{ x: number; y: number; at: number }> = [];
  private markAt = 0;
  private readonly refs = new Map<string, SpriteRef>();

  constructor(private readonly art: Art, private readonly water: (x: number, y: number) => boolean) {}

  // ── Little pictures ──

  private ref(name: "star" | "steam" | "petal" | "pearl" | "dust" | "drop" | "soot" | "spark" | "white" | "green" | "amber" | "red" | "ink" | "rope" | "wisp" | "sutra" | "cloud"): SpriteRef {
    let r = this.refs.get(name);
    if (r) return r;
    const dot = (w: number, h: number, c: string) => this.art(w, h, (box) => box(0, 0, w, h, c));
    switch (name) {
      case "star":
        r = this.art(7, 7, (box) => {
          box(3, 0, 1, 7, "#fde047");
          box(0, 3, 7, 1, "#fde047");
          box(2, 2, 3, 3, "#fef9c3");
        });
        break;
      case "steam":
        r = this.art(12, 11, (box) => {
          box(3, 0, 6, 11, "#d7dde8");
          box(0, 3, 12, 5, "#d7dde8");
          box(1, 2, 10, 7, "#eef2f8");
          box(3, 1, 5, 5, "#ffffff");
        });
        break;
      case "soot":
        r = this.art(12, 11, (box) => {
          box(3, 0, 6, 11, "#2b2735");
          box(0, 3, 12, 5, "#2b2735");
          box(1, 2, 10, 7, "#423c50");
          box(3, 2, 4, 3, "#625a72");
        });
        break;
      case "sutra":
        r = this.art(20, 8, (box) => {
          box(0, 0, 20, 8, "#c9a24a");
          box(0, 1, 20, 6, "#fff6dc");
          for (const [x, y, w] of [[2, 2, 3], [3, 4, 1], [2, 5, 3], [7, 2, 1], [6, 3, 3], [7, 5, 2], [11, 2, 3], [12, 3, 1], [11, 5, 3], [16, 2, 2], [16, 4, 3]] as const) box(x, y, w, 1, "#5a3a78");
        });
        break;
      case "cloud":
        r = this.art(12, 10, (box) => {
          box(3, 0, 6, 10, "#f4b0be");
          box(0, 3, 12, 5, "#f4b0be");
          box(2, 1, 7, 5, "#ffdade");
        });
        break;
      case "wisp":
        r = this.art(5, 7, (box) => {
          box(2, 0, 1, 7, "#78beff");
          box(1, 2, 3, 5, "#78beff");
          box(0, 4, 5, 2, "#78beff");
          box(2, 3, 1, 3, "#eaf6ff");
        });
        break;
      case "petal":
        r = this.art(5, 4, (box) => {
          box(0, 1, 5, 2, "#f9a8d4");
          box(1, 0, 3, 4, "#fbcfe8");
        });
        break;
      case "pearl":
        r = this.art(5, 5, (box) => {
          box(1, 0, 3, 5, "#e11d48");
          box(0, 1, 5, 3, "#e11d48");
          box(1, 1, 2, 2, "#fecdd3");
        });
        break;
      case "dust":
        r = this.art(8, 6, (box) => {
          box(1, 1, 6, 4, "#cdb896");
          box(2, 0, 4, 6, "#ddcbad");
        });
        break;
      case "drop":
        r = this.art(5, 6, (box) => {
          box(2, 0, 1, 6, "#bae6fd");
          box(1, 2, 3, 3, "#e0f2fe");
        });
        break;
      case "spark":
        r = this.art(6, 2, (box) => {
          box(0, 0, 6, 2, "#fb923c");
          box(2, 0, 4, 1, "#fef08a");
        });
        break;
      case "green":
        r = dot(1, 1, "#4ade80");
        break;
      case "amber":
        r = dot(1, 1, "#fbbf24");
        break;
      case "red":
        r = dot(1, 1, "#e11d48");
        break;
      case "rope":
        r = dot(1, 1, "#e8c56a");
        break;
      case "ink":
        r = dot(1, 1, "#1c1420");
        break;
      default:
        r = dot(1, 1, "#fff8eb");
    }
    this.refs.set(name, r);
    return r;
  }

  private bit(ref: SpriteRef, x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, grow = 0, fall = 0, spin = 0): void {
    if (this.bits.length >= MAX_BITS) this.bits.shift();
    this.bits.push({ ref, x, y, z, vx, vy, vz, age: 0, life, size, grow, fall, spin });
  }

  /** A ring of something, thrown outwards. */
  ring(name: "green" | "star" | "steam" | "petal" | "drop" | "soot" | "dust" | "spark", x: number, y: number, z: number, n: number, speed: number, up = 40): void {
    const ref = this.ref(name);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + (i % 3) * 0.2;
      const s = speed * (0.6 + ((i * 37) % 10) / 16);
      this.bit(ref, x, y, z, Math.cos(a) * s, Math.sin(a) * s * 0.6, up * (0.5 + ((i * 53) % 10) / 12), 0.45 + ((i * 29) % 10) / 30, ref.w, name === "steam" || name === "soot" ? 14 : 0, name === "steam" || name === "soot" ? 0 : 190);
    }
  }

  // ── Following people ──

  private rider(id: number, x: number, y: number, now: number): Rider {
    let r = this.riders.get(id);
    if (!r) {
      r = { x, y, vx: 0, vy: 0, slowVx: 0, speed: 0, dir: Dir.Down, ride: 0, trick: 0, lean: 0, mountedAt: -Infinity, owed: 0, markOwed: 0, seenAt: now };
      this.riders.set(id, r);
    }
    return r;
  }

  track(now: number, dt: number, id: number, x: number, y: number, dir: Dir, ride: number, trick: number): void {
    if (dt <= 0) return;
    if (ride === 0 && !this.riders.has(id)) return;
    const r = this.rider(id, x, y, now);
    const gone = now - r.seenAt > 1000 || Math.hypot(x - r.x, y - r.y) > 4;
    r.seenAt = now;
    const k = Math.min(1, dt * 14);
    const vx = gone ? 0 : (x - r.x) / dt;
    const vy = gone ? 0 : (y - r.y) / dt;
    r.vx += (vx - r.vx) * k;
    r.vy += (vy - r.vy) * k;
    r.x = x;
    r.y = y;
    r.dir = dir;
    r.slowVx += (r.vx - r.slowVx) * Math.min(1, dt * 3.2);
    r.speed = Math.hypot(r.vx, r.vy);
    if (ride !== r.ride) {
      if (!gone) {
        r.mountedAt = now;
        const seat = ride >= Ride.Ski || r.ride >= Ride.Ski;
        // Falling off into the lake has its own splash
        if (!seat && (ride !== 0 || !this.water(x, y))) this.ring(puff(ride), x, y, 8, 8, 1.8, 24);
      }
      r.ride = ride;
    }
    const want = ride === 0 ? 0 : Math.max(-0.3, Math.min(0.3, (r.vx - r.slowVx) * 0.05));
    r.lean += (want - r.lean) * Math.min(1, dt * 12);
    const rose = trick & ~r.trick;
    r.trick = trick;
    if (ride === 0) {
      if (now - r.mountedAt > HOP_MS && r.speed < 0.1) this.riders.delete(id);
      return;
    }
    const [fx, fy] = FACE[dir]!;
    const lift = rideLook(ride).lift;
    if (rose & TRICK_BOOST) {
      const n = r.speed > 0.1 ? r.speed : 1;
      const [hx, hy] = r.speed > 0.1 ? [r.vx / n, r.vy / n] : [fx, fy];
      this.ring(this.water(x, y) ? "drop" : puff(ride), x - hx * 0.6, y - hy * 0.5, 8, 14, 3.4, 34);
    }
    if (rose & TRICK_STALL) this.ring("soot", x, y, 22, 12, 2.2, 46);
    this.trail(now, dt, r, fx, fy, lift);
  }

  private trail(now: number, dt: number, r: Rider, fx: number, fy: number, lift: number): void {
    const boost = (r.trick & TRICK_BOOST) !== 0;
    if (r.trick & TRICK_STALL) {
      r.owed += dt * 9;
      while (r.owed >= 1) {
        r.owed--;
        this.bit(this.ref("soot"), r.x + (Math.random() - 0.5) * 0.4, r.y, 26 + lift, (Math.random() - 0.5) * 0.5, 0, 30, 0.8, 8, 12);
      }
      return;
    }
    if (r.speed < 1.4) {
      r.owed = 0;
      return;
    }
    const wet = this.water(r.x, r.y);
    r.owed += dt * (r.speed * (boost ? 5 : 1.7) + (wet ? 14 : 0));
    const hx = r.vx / r.speed;
    const hy = r.vy / r.speed;
    while (r.owed >= 1) {
      r.owed--;
      const j = Math.random() - 0.5;
      const bx = r.x - hx * 0.8 - hy * j * 0.4;
      const by = r.y - hy * 0.55 + hx * j * 0.4;
      if (wet && Math.random() < 0.7) {
        const side = j > 0 ? 1 : -1;
        this.bit(this.ref("drop"), r.x - hy * side * 0.25, r.y + hx * side * 0.2 - 0.25, 1, -hy * side * 1.9 + hx * 0.8, hx * side * 1.3, 46 + r.speed * 3, 0.5, 5, 0, 230);
        continue;
      }
      if (r.ride === Ride.Broom) this.bit(this.ref("star"), bx, by, 5 + Math.random() * 8, -hx * 0.8 + j, -hy * 0.5, 8, 0.55 + Math.random() * 0.4, boost ? 10 : 6, -7, 14, j * 6);
      else if (r.ride === Ride.Scooter) this.bit(this.ref(boost && j > 0 ? "spark" : "steam"), bx, by, 14 + Math.random() * 6, -hx * (boost ? 3 : 0.7), -hy * (boost ? 3 : 0.7), 22, 0.6, boost ? 9 : 5, 11);
      else if (r.ride === Ride.Orb) this.bit(this.ref(j > 0.2 ? "pearl" : "petal"), bx, by, 4 + Math.random() * 10, j * 1.2, 0.2, 12, 0.7, 5, -2, 30, j * 8);
      else if (r.ride === Ride.Ufo) this.bit(this.ref(j > 0.17 ? "red" : j < -0.17 ? "green" : "amber"), bx, by, 3 + Math.random() * 6, j, 0, 5, 0.7, boost ? 5 : 3, -3);
      else if (r.ride === Ride.Barrow && Math.random() < 0.4) this.bit(this.ref("wisp"), r.x + j * 0.8, r.y, 14 + Math.random() * 14, -hx * 0.4, 0, 20, 0.9, 5, -3);
      else if (r.ride === Ride.Motorcycle) this.bit(this.ref("sutra"), bx + j * 0.3, by, 12 + Math.random() * 26, -hx * 0.5, j * 0.3, 5, 1.1, 20);
      else if (r.ride === Ride.Unzan && Math.random() < 0.6) this.bit(this.ref("cloud"), bx, by, 4 + Math.random() * 6, j, 0, 6, 0.8, 6, 9);
      else if (r.ride === Ride.Genjii && Math.random() < 0.3) this.bit(this.ref("dust"), bx, by, 1, j, 0, 8, 0.6, 5, 9);
    }
    // Sideways, or stopping in a hurry: rubber on the road, dust from the wheels
    const lateral = Math.abs(r.vx * fy - r.vy * fx);
    if ((r.ride === Ride.Scooter || r.ride === Ride.Motorcycle) && !wet && (lateral > 1.6 || boost)) {
      r.markOwed += r.speed * dt;
      while (r.markOwed > 0.09) {
        r.markOwed -= 0.09;
        this.mark(r.x - hy * 0.12, r.y + hx * 0.12 - 0.36, now);
        this.mark(r.x + hy * 0.12, r.y - hx * 0.12 - 0.36, now);
        if (Math.random() < 0.16) this.bit(this.ref("dust"), r.x, r.y - 0.3, 2, -hx * 0.6, 0.2, 14, 0.5, 6, 12);
      }
    }
  }

  private mark(x: number, y: number, now: number): void {
    const m = (this.marks[this.markAt] ??= { x: 0, y: 0, at: -Infinity });
    this.markAt = (this.markAt + 1) % MAX_MARKS;
    m.x = x;
    m.y = y;
    m.at = now;
  }

  markAlpha(m: { at: number }, now: number): number {
    const u = (now - m.at) / MARK_MS;
    return u < 0 || u >= 1 ? 0 : 0.34 * Math.min(1, (1 - u) * 2.5);
  }

  leanOf(id: number): number {
    return this.riders.get(id)?.lean ?? 0;
  }

  speedOf(id: number): number {
    return this.riders.get(id)?.speed ?? 0;
  }

  /** The hop up, or down. */
  hopPx(id: number, now: number): number {
    const r = this.riders.get(id);
    const u = r ? (now - r.mountedAt) / HOP_MS : 1;
    return u >= 0 && u < 1 ? Math.sin(u * Math.PI) * 9 : 0;
  }

  tick(now: number, dt: number): void {
    for (let i = this.bits.length - 1; i >= 0; i--) {
      const b = this.bits[i]!;
      b.age += dt;
      if (b.age >= b.life) {
        this.bits.splice(i, 1);
        continue;
      }
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.z = Math.max(0, b.z + b.vz * dt);
      b.vz -= b.fall * dt;
      b.size = Math.max(0, b.size + b.grow * dt);
    }
    for (const [id, r] of this.riders) if (now - r.seenAt > 3000) this.riders.delete(id);
  }

  collect(board: Board): void {
    for (const b of this.bits) {
      const u = b.age / b.life;
      board(b.ref, b.x, b.y, b.z, b.size, (b.size * b.ref.h) / b.ref.w, b.spin ? b.age * b.spin : 0, u > 0.6 ? (1 - u) / 0.4 : 1);
    }
  }

  /** Lamps after dark. */
  lamps(light: (x: number, y: number, z: number, r: number) => void): void {
    for (const r of this.riders.values()) {
      if (r.ride === 0 || r.ride >= Ride.Boat) continue;
      const [fx, fy] = FACE[r.dir]!;
      light(r.x + fx * 0.8, r.y + fy * 0.5, 10, 26);
      if (r.ride === Ride.Scooter || r.ride === Ride.Motorcycle) light(r.x + fx * 2, r.y + fy * 1.7, 0, 44);
    }
  }

  /** A tear in the air, wide enough for a train. */
  rift(board: Board, x: number, y: number, open: number): void {
    let r = this.refs.get("rift");
    if (!r) {
      r = this.art(30, 74, (box) => {
        for (let i = 0; i < 74; i++) {
          const w = Math.round(Math.sin(((i + 0.5) / 74) * Math.PI) * 14);
          box(15 - w, i, w * 2, 1, "#d8b4fe");
          if (w > 2) box(17 - w, i, w * 2 - 4, 1, i % 9 < 2 ? "#3b1466" : "#24093f");
        }
        for (const [ex, ey] of [[11, 18], [18, 30], [10, 42], [17, 54]] as const) {
          box(ex - 3, ey, 7, 3, "#f5f3ff");
          box(ex, ey, 2, 3, "#dc2626");
        }
        // Ribbons
        box(9, 0, 12, 3, "#e11d48");
        box(9, 71, 12, 3, "#e11d48");
      });
      this.refs.set("rift", r);
    }
    board(r, x, y, 26, 30 * open, 74);
  }

  /** From the one in front to the cushion. */
  rope(board: Board, ax: number, ay: number, bx: number, by: number): void {
    const dx = bx - ax;
    const dy = by - ay;
    const d = Math.hypot(dx, dy);
    if (d > 0.5) board(this.ref("rope"), ax + dx * 0.55, ay + dy * 0.55, 1, (d - 0.55) * 32, 2, Math.atan2(-dy, dx));
  }

  /** The gauge at the rider's feet. */
  gauge(board: Board, x: number, y: number, ride: number, charge: number): void {
    if (charge <= 0.03) return;
    const W = 26;
    const steam = ride === Ride.Scooter;
    const full = steam ? STEAM_LIMIT : 1;
    const bar = (name: "white" | "green" | "amber" | "red" | "ink", from: number, to: number, h: number) => {
      const w = (to - from) * W;
      if (w > 0.4) board(this.ref(name), x + ((from + to) / 2 - 0.5) * (W / 32), y - 0.52, 0, w, h);
    };
    bar("ink", -0.05, 1.05, 6);
    bar("white", 0, 1, 4);
    if (steam) bar("green", STEAM_GREEN[0] / full, STEAM_GREEN[1] / full, 4);
    const u = Math.min(1, charge / full);
    const good = steam ? charge >= STEAM_GREEN[0] && charge <= STEAM_GREEN[1] : u >= 1;
    bar(steam && charge > STEAM_GREEN[1] ? "red" : "amber", 0, u, good ? 4 : 2);
    if (steam && good) bar("green", 0, u, 2);
  }
}
