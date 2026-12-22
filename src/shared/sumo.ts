/**
 * Nokotta! (`sumo.ts`). Run into the same person three times and Suika scratches a ring round the two of you. First one
 * out of it loses, and whoever walks out before it starts has only said no. Refereed by the server, one bout at a
 * time. A resident wrestles too, and then this is where they think.
 */
import { shareRam, TOUCH } from "./ram";

export const enum Sumo {
  Call = 1,
  Go = 2,
  /** Somebody is out; the event is about them, `to` is who is still in. */
  Out = 3,
  /** Nobody went, so she did. */
  Draw = 4,
  Off = 5,
}

/** In tiles, to the middle of the straw. */
export const RING = 2.4;
export const CALL_MS = 3800;
export const BOUT_MS = 12_000;
/** Three bumps in this long are an argument. */
export const QUARREL_MS = 9000;
const REST_MS = 9000;
/** This much of the rope has open ground on the other side, so that there is somewhere to be pushed. */
const WAY_OUT = 0.6;

export interface SumoField {
  at(id: number): { x: number; y: number } | null;
  open(x: number, y: number): boolean;
  /** False if they have something on. Always true for players. */
  enlist(id: number): boolean;
  resident(id: number): boolean;
  /** Only for residents. */
  place(id: number, x: number, y: number, tx: number): void;
  dismiss(id: number): void;
  ram(by: number, to: number, vx: number, vy: number): void;
  tell(phase: Sumo, a: number, b: number, x: number, y: number): void;
}

/** The nearest place with room for a ring, or null. */
export function ringNear(x: number, y: number, open: (x: number, y: number) => boolean): { x: number; y: number } | null {
  let best: { x: number; y: number } | null = null;
  let bestD = 9;
  const n = Math.floor(RING);
  for (let cx = Math.round(x) - 9; cx <= Math.round(x) + 9; cx++) {
    for (let cy = Math.round(y) - 9; cy <= Math.round(y) + 9; cy++) {
      const d = Math.hypot(cx - x, cy - y);
      if (d >= bestD) continue;
      let ok = true;
      for (let dx = -n; dx <= n && ok; dx++) for (let dy = -n; dy <= n && ok; dy++) if (dx * dx + dy * dy <= RING * RING && !open(cx + dx, cy + dy)) ok = false;
      if (!ok) continue;
      let out = 0;
      for (let i = 0; i < 16; i++) if (open(Math.round(cx + Math.cos(i * 0.3927) * (RING + 0.7)), Math.round(cy + Math.sin(i * 0.3927) * (RING + 0.7)))) out++;
      if (out < 16 * WAY_OUT) continue;
      best = { x: cx, y: cy };
      bestD = d;
    }
  }
  return best;
}

/** Where each of them starts. */
export function mark(x: number, first: boolean): number {
  return x + (first ? -1 : 1);
}

export class SumoReferee {
  phase: Sumo | 0 = 0;
  a = 0;
  b = 0;
  x = 0;
  y = 0;
  private until = 0;
  private restUntil = -Infinity;
  private readonly quarrels: Array<{ a: number; b: number; at: number }> = [];
  /** The resident's own feet. */
  private wx = 0;
  private wy = 0;
  private vx = 0;
  private vy = 0;
  private shovedAt = 0;
  /** Off balance for this many seconds more. */
  private reeling = 0;

  constructor(private readonly field: SumoField) {}

  has(id: number): boolean {
    return this.phase !== 0 && (id === this.a || id === this.b);
  }

  /** Are these two allowed to push each other with nothing but their hands? */
  engaged(by: number, to: number): boolean {
    return this.phase === Sumo.Go && by !== to && this.has(by) && this.has(to);
  }

  /** `by` has run into `to`. True if that makes it a bout. */
  bumped(by: number, to: number, now: number): boolean {
    if (this.phase !== 0 || now < this.restUntil) return false;
    const [a, b] = by < to ? [by, to] : [to, by];
    while (this.quarrels.length > 0 && (now - this.quarrels[0]!.at > QUARREL_MS || this.quarrels.length > 60)) this.quarrels.shift();
    this.quarrels.push({ a, b, at: now });
    if (this.quarrels.filter((q) => q.a === a && q.b === b).length < 3) return false;
    this.quarrels.length = 0;
    const p = this.field.at(by);
    const q = this.field.at(to);
    const spot = p && q && ringNear((p.x + q.x) / 2, (p.y + q.y) / 2, (x, y) => this.field.open(x, y));
    if (!spot || !this.field.enlist(to)) return false;
    this.phase = Sumo.Call;
    // Whoever is further left stays there
    [this.a, this.b] = p.x <= q.x ? [by, to] : [to, by];
    this.x = spot.x;
    this.y = spot.y;
    this.until = now + CALL_MS;
    const r = this.field.resident(to) ? q : null;
    if (r) {
      this.wx = r.x;
      this.wy = r.y;
      this.vx = this.vy = 0;
    }
    this.field.tell(Sumo.Call, this.a, this.b, spot.x, spot.y);
    return true;
  }

  /** A push at the resident. */
  shoved(vx: number, vy: number): void {
    const { push } = shareRam(1, 0, 0);
    this.vx += vx * push;
    this.vy += vy * push;
    this.reeling = 0.35;
  }

  private stop(phase: Sumo, a: number, b: number, now: number): void {
    this.phase = 0;
    this.restUntil = now + REST_MS;
    for (const id of [this.a, this.b]) if (this.field.resident(id)) this.field.dismiss(id);
    this.field.tell(phase, a, b, this.x, this.y);
  }

  tick(now: number, dt: number): void {
    if (this.phase === 0) return;
    const { a, b } = this;
    for (const [id, foe] of [[a, b], [b, a]] as const) if (this.field.resident(id)) this.wrestle(id, foe, now, Math.min(0.1, dt));
    const p = this.field.at(a);
    const q = this.field.at(b);
    if (!p || !q) {
      // Gone home, or through a door
      if (this.phase === Sumo.Go && (p || q)) this.stop(Sumo.Out, p ? b : a, p ? a : b, now);
      else this.stop(Sumo.Off, a, b, now);
      return;
    }
    const da = Math.hypot(p.x - this.x, p.y - this.y);
    const db = Math.hypot(q.x - this.x, q.y - this.y);
    if (this.phase === Sumo.Call) {
      if (now < this.until) return;
      if (da > RING || db > RING) return this.stop(Sumo.Off, a, b, now);
      this.phase = Sumo.Go;
      this.until = now + BOUT_MS;
      this.shovedAt = now;
      this.field.tell(Sumo.Go, a, b, this.x, this.y);
      return;
    }
    if (da > RING + 0.15 || db > RING + 0.15) return this.stop(Sumo.Out, da > db ? a : b, da > db ? b : a, now);
    if (now >= this.until) this.stop(Sumo.Draw, a, b, now);
  }

  private wrestle(id: number, foe: number, now: number, dt: number): void {
    const f = this.field.at(foe);
    if (!f) return;
    let tx = mark(this.x, id === this.a);
    let ty = this.y;
    let top = 4;
    if (this.phase === Sumo.Go) {
      // At them, but from the middle: nobody wins by standing on the rope
      tx = f.x + (this.x - f.x) * 0.12;
      ty = f.y + (this.y - f.y) * 0.12;
      top = 3.1;
    }
    const dx = tx - this.wx;
    const dy = ty - this.wy;
    const d = Math.hypot(dx, dy);
    const want = d < 0.05 ? 0 : Math.min(top, d * 6);
    this.reeling = Math.max(0, this.reeling - dt);
    const k = Math.min(1, dt * (this.phase !== Sumo.Go ? 8 : this.reeling > 0 ? 0.6 : 2.6));
    this.vx += ((d > 0 ? (dx / d) * want : 0) - this.vx) * k;
    this.vy += ((d > 0 ? (dy / d) * want : 0) - this.vy) * k;
    const fx = f.x - this.wx;
    const fy = f.y - this.wy;
    const near = Math.hypot(fx, fy) || 1;
    const into = (this.vx * fx + this.vy * fy) / near;
    if (this.phase === Sumo.Go && near < TOUCH && into > 0) {
      // Nobody walks through anybody
      this.vx -= (fx / near) * into;
      this.vy -= (fy / near) * into;
    }
    const nx = this.wx + this.vx * dt;
    const ny = this.wy + this.vy * dt;
    // The apron is clear ground, but there may be something beyond it
    if (this.field.open(Math.round(nx), Math.round(ny)) || this.phase === Sumo.Call) {
      this.wx = nx;
      this.wy = ny;
    } else this.vx = this.vy = 0;
    this.field.place(id, this.wx, this.wy, f.x);
    const gx = f.x - this.wx;
    const gy = f.y - this.wy;
    const g = Math.hypot(gx, gy);
    if (this.phase !== Sumo.Go || g > TOUCH + 0.25 || now - this.shovedAt < 1100) return;
    this.shovedAt = now;
    const n = g || 1;
    this.field.ram(id, foe, (gx / n) * 5.5, (gy / n) * 5.5);
    this.vx -= (gx / n) * 1.5;
    this.vy -= (gy / n) * 1.5;
  }
}
