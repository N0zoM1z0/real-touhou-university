/**
 * Mind your head (`heads.ts`). Sekibanki has left a red cape out, and whoever borrows it has a head that comes off. It
 * keeps looking, wherever it rolls. The body has to come and find it, and anybody passing can give it a kick.
 */
import type { Body, CampusField } from "./field";
import { tenth } from "./field";
import { compass, headingOf } from "./project";
import type { ToyAsk, ToyEvent } from "./toys";

export const CAPE = { x: -3, y: 18 } as const;
export const CAPE_REACH = 1.9;
export const ROLL_MS = 900;
export const KICK_REACH = 1.8;
const THROW = 5;
const KICK = 4;
/** Further than this from its body, and it is not going any further. */
const LEASH = 13;
const FOUND = 1.05;
const LOST_MS = 45_000;
const RETELL_MS = 4000;

export const enum Head {
  /** Asked for: the cape on (`to` 1) or off (0). Told the same. */
  Cape = 1,
  /** Asked for: mine comes off, that way (`to` as in `compass`). Told: `id`'s goes from x, y to `tx`, `ty`; `to` kicked it. */
  Off = 2,
  /** Asked for: kick the one that belongs to `to`. */
  Kick = 3,
  /** Back on, after `to` kicks. `tx`: somebody had to bring it. */
  On = 4,
}

interface Loose {
  x: number;
  y: number;
  movedAt: number;
  since: number;
  kicks: number;
}

export class Heads {
  private readonly capes = new Map<number, number>();
  readonly loose = new Map<number, Loose>();
  private toldAt = 0;

  constructor(private readonly f: CampusField) {}

  private ev(a: Head, id: number, skin: number, x: number, y: number, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "head", id, skin, x: tenth(x), y: tenth(y), a, ...more };
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const to = (msg.to ?? 0) | 0;
    if (msg.a === Head.Cape) {
      if (to === 0) return this.undress(w.id);
      if (this.capes.has(w.id) || Math.hypot(w.x - CAPE.x, w.y - CAPE.y) > CAPE_REACH) return;
      this.capes.set(w.id, w.skinIdx);
      this.f.tell(this.ev(Head.Cape, w.id, w.skinIdx, w.x, w.y, { to: 1 }));
    } else if (msg.a === Head.Off) {
      if (!this.capes.has(w.id) || this.loose.has(w.id)) return;
      const h: Loose = { x: w.x, y: w.y, movedAt: -Infinity, since: now, kicks: 0 };
      this.loose.set(w.id, h);
      this.roll(w.id, h, compass(to || 5), THROW, 0, now);
    } else if (msg.a === Head.Kick) {
      const h = this.loose.get(to);
      if (h && now - h.movedAt > ROLL_MS && Math.hypot(w.x - h.x, w.y - h.y) <= KICK_REACH) this.kick(to, h, w, now);
    }
  }

  private kick(id: number, h: Loose, by: Body, now: number): void {
    h.kicks++;
    this.roll(id, h, compass(headingOf(h.x - by.x, h.y - by.y) || 1), KICK, by.id, now);
  }

  private roll(id: number, h: Loose, dir: { x: number; y: number }, far: number, by: number, now: number): void {
    const body = this.f.at(id);
    const from = { x: h.x, y: h.y };
    // As far as there is something to come down on
    for (let d = far; d >= 1; d--) {
      const x = Math.round(from.x + dir.x * d), y = Math.round(from.y + dir.y * d);
      if (!this.f.open(x, y) || (body && Math.hypot(x - body.x, y - body.y) > LEASH)) continue;
      h.x = x;
      h.y = y;
      break;
    }
    if (!this.f.open(Math.round(h.x), Math.round(h.y)) && body) Object.assign(h, { x: body.x, y: body.y });
    h.movedAt = now;
    this.f.tell(this.ev(Head.Off, id, this.capes.get(id) ?? 0, from.x, from.y, { tx: tenth(h.x), ty: tenth(h.y), to: by }));
  }

  tick(now: number): void {
    for (const id of [...this.capes.keys()]) if (!this.f.at(id)) this.undress(id);
    if (now - this.toldAt > RETELL_MS) {
      this.toldAt = now;
      for (const ev of this.greet()) this.f.tell(ev);
    }
    for (const [id, h] of this.loose) {
      const w = this.f.at(id)!;
      const idle = now - h.movedAt;
      if (idle < ROLL_MS) continue;
      if (Math.hypot(w.x - h.x, w.y - h.y) <= FOUND) this.on(id, 0);
      else if (now - h.since > LOST_MS) this.on(id, 1);
      else if (idle > 2600) {
        const by = this.f.near(h.x, h.y, 0.9).find((b) => b.id !== id && this.f.free().some((r) => r.id === b.id));
        if (by) this.kick(id, h, by, now);
      }
    }
  }

  private on(id: number, brought: number): void {
    const h = this.loose.get(id);
    if (!h) return;
    this.loose.delete(id);
    this.f.tell(this.ev(Head.On, id, this.capes.get(id) ?? 0, h.x, h.y, { to: h.kicks, tx: brought }));
  }

  private undress(id: number): void {
    if (!this.capes.has(id)) return;
    this.on(id, 1);
    this.capes.delete(id);
    const w = this.f.at(id);
    this.f.tell(this.ev(Head.Cape, id, 0, w?.x ?? CAPE.x, w?.y ?? CAPE.y, { to: 0 }));
  }

  greet(): ToyEvent[] {
    return [...this.capes].flatMap(([id, skin]) => {
      const w = this.f.at(id), h = this.loose.get(id);
      return [this.ev(Head.Cape, id, skin, w?.x ?? 0, w?.y ?? 0, { to: 1 }), ...(h ? [this.ev(Head.Off, id, skin, h.x, h.y, { tx: h.x, ty: h.y, to: 0 })] : [])];
    });
  }

  left(id: number): void {
    this.undress(id);
  }
}
