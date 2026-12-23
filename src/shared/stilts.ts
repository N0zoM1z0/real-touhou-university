/**
 * Green stilts (`stilts.ts`). Cut from this forest, and nobody has told the bamboo. They grow a joint every few steps,
 * and there is one way down.
 */
import type { Body, CampusField } from "./field";
import { tenth } from "./field";
import { compass } from "./project";
import type { ToyAsk, ToyEvent } from "./toys";
import { landing } from "./whip";

/** Where they lean, at the way into the bamboo. */
export const RACK = { x: 24, y: -15 } as const;
export const RACK_REACH = 1.7;
export const MOST_JOINTS = 12;
/** Tiles walked for each new joint. */
export const JOINT_TILES = 3.5;
const FOOT_PX = 18;
export const JOINT_PX = 15;
/** Tall enough to lean on somebody. */
export const LEAN_FROM = 3;
const LEAN_REACH = 1.25;
export const LEAN_MS = 9000;
/** After you. No, after you. */
export const AFTER_YOU_MS = 2400;
const LEAN_REST_MS = 5000;
const RETELL_MS = 4000;

export const enum Stilt {
  /** Asked for: up. Told: `id` is up, on `to` joints. */
  Up = 1,
  /** Asked for: down, that way (`to` as in `compass`). Told: timber, from x, y to `tx`, `ty`, off `to` joints. */
  Fall = 2,
  /** They are leaning on `to`. */
  Lean = 3,
  /** Told only: that was somebody saying "after you". */
  After = 4,
  /** Told only: off them, without any fuss. */
  Off = 5,
}

/** How high up one stands, in pixels. */
export const stiltPx = (joints: number): number => FOOT_PX + JOINT_PX * (joints - 1);

interface Walker {
  readonly id: number;
  readonly skin: number;
  joints: number;
  walked: number;
  x: number;
  y: number;
  toldAt: number;
  /** Whom they lean on, until when, and since when they have been polite about it. */
  on: number;
  until: number;
  rested: number;
}

export class Stilts {
  readonly up = new Map<number, Walker>();

  constructor(private readonly f: CampusField) {}

  private tell(w: Walker, a: Stilt, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "stilt", id: w.id, skin: w.skin, x: tenth(w.x), y: tenth(w.y), a, ...more });
  }

  ask(b: Body, msg: ToyAsk, now: number): void {
    const w = this.up.get(b.id);
    if (msg.a === Stilt.Up && !w && Math.hypot(b.x - RACK.x, b.y - RACK.y) <= RACK_REACH) {
      const fresh: Walker = { id: b.id, skin: b.skinIdx, joints: 1, walked: 0, x: b.x, y: b.y, toldAt: now, on: 0, until: 0, rested: 0 };
      this.up.set(b.id, fresh);
      this.tell(fresh, Stilt.Up, { to: 1 });
    } else if (msg.a === Stilt.Fall && w) {
      const o = this.up.get(w.on);
      if (o) {
        // Neither can get down first, and neither can stand it for long
        w.until = o.until = Math.min(w.until, now + AFTER_YOU_MS);
        return this.tell(w, Stilt.After, { to: o.id });
      }
      const c = compass(Math.max(0, Math.min(8, (msg.to ?? 0) | 0)));
      this.fall(w, c.x, c.y);
    }
  }

  private fall(w: Walker, dx: number, dy: number): void {
    this.up.delete(w.id);
    const tiles = Math.round(stiltPx(w.joints) / 32);
    const at = tiles >= 2 ? this.ground(w, dx, dy, tiles) : null;
    this.tell(w, at ? Stilt.Fall : Stilt.Off, at ? { tx: at.x, ty: at.y, to: w.joints } : {});
  }

  /** That way if there is anything to land on, or else some other way. */
  private ground(w: Walker, dx: number, dy: number, tiles: number): { x: number; y: number } | null {
    const a0 = dx || dy ? Math.atan2(dy, dx) : -Math.PI / 2;
    for (const turn of [0, 0.8, -0.8, 1.6, -1.6, 2.4, -2.4, Math.PI]) {
      const at = landing(w.x, w.y, Math.cos(a0 + turn), Math.sin(a0 + turn), tiles, (x, y) => this.f.open(x, y));
      if (at && Math.hypot(at.x - w.x, at.y - w.y) > tiles * 0.6) return at;
    }
    return null;
  }

  tick(now: number): void {
    if (this.up.size === 0) return;
    for (const w of [...this.up.values()]) {
      const b = this.f.at(w.id);
      if (!b) {
        this.left(w.id);
        continue;
      }
      const d = Math.hypot(b.x - w.x, b.y - w.y);
      w.x = b.x;
      w.y = b.y;
      // Whoever took a bus did not walk
      if (d < 1.5) w.walked += d;
      const joints = Math.min(MOST_JOINTS, 1 + Math.floor(w.walked / JOINT_TILES));
      if (joints === w.joints && now - w.toldAt < RETELL_MS) continue;
      w.joints = joints;
      w.toldAt = now;
      this.tell(w, Stilt.Up, { to: joints });
    }
    const all = [...this.up.values()];
    for (const [i, p] of all.entries()) {
      const o = this.up.get(p.on);
      if (o) {
        if (now < p.until || p.id > o.id) continue;
        // Away from each other, like a gate
        const n = Math.hypot(p.x - o.x, p.y - o.y);
        const ux = n > 0.05 ? (p.x - o.x) / n : 1, uy = n > 0.05 ? (p.y - o.y) / n : 0;
        this.fall(p, ux, uy);
        this.fall(o, -ux, -uy);
        continue;
      }
      if (p.on) {
        p.on = 0;
        p.rested = now + LEAN_REST_MS;
        continue;
      }
      for (const q of all.slice(i + 1)) {
        if (q.on || p.joints < LEAN_FROM || q.joints < LEAN_FROM || now < p.rested || now < q.rested || Math.hypot(p.x - q.x, p.y - q.y) > LEAN_REACH) continue;
        p.on = q.id;
        q.on = p.id;
        p.until = q.until = now + LEAN_MS;
        this.tell(p, Stilt.Lean, { to: q.id });
        this.tell(q, Stilt.Lean, { to: p.id });
        break;
      }
    }
  }

  greet(): ToyEvent[] {
    return [...this.up.values()].map((w) => ({ k: "stilt", id: w.id, skin: w.skin, x: tenth(w.x), y: tenth(w.y), a: Stilt.Up, to: w.joints }));
  }

  left(id: number): void {
    const w = this.up.get(id);
    if (!w) return;
    this.up.delete(id);
    this.tell(w, Stilt.Off);
  }
}
