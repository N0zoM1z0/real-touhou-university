/**
 * The pillar in the corner of the shrine is not straight (`roof.ts`). It has not been since the last time, and whoever
 * straightens it has the ceiling on their hands: everybody holds it up where they stand, somebody is dancing on top, and
 * it all goes down on the side where nobody is.
 */
import { hash, tenth } from "./field";
import type { Tenant } from "./household";
import type { Rite } from "./oldhall";
import type { HallField } from "./shrine";
import type { ToyAsk, ToyEvent } from "./toys";

export const PILLAR = { x: 16, y: 2 } as const;
export const PILLAR_REACH = 1.6;
/** The middle of it, and how far it is to the walls. */
export const MIDDLE = { x: 8.5, y: 5, w: 7.5, h: 4 } as const;
export const ROOF_SEC = 45;
/** It creaks first. */
export const CREAK_MS = 2600;
/** Nobody at all under it. */
const SLACK_MS = 2600;
const GIVES = 0.75, DAMP = 1.15;
const SHOUT = 0.34, SNEEZE = 0.42;
export const AH_MS = 1700;
const AH_EVERY_MS = 9500;
/** After that their hands are free again. */
const NOSE_MS = 900;
const DANCE = 1.15;
const POSE_MS = 120;
export const STUCK_MS = 5200;
/** More than that do not fit on. */
export const PATCHES = 9;
/** She does not do this for the first time. */
const HERS = 0.6;

export const enum Roof {
  /** Asked and told: straighten it. */
  Go = 1,
  /** Asked and told: `id` holds it up, or no longer. */
  Hold = 2,
  Let = 3,
  /** Whoever is on top is at x, y; it leans by `tx`, `ty` (1: it is down), for `to` more seconds. */
  Pose = 4,
  /** `id` is about to sneeze. */
  Ah = 5,
  Choo = 6,
  /** Somebody was loud. */
  Loud = 7,
  /** `to` 1: it is up, and stays there. `tx`: so many patches by now. */
  Over = 8,
}

/** As they are told outside. */
export const thatch = (n: number): ToyEvent => ({ k: "thatch", id: 0, skin: 0, x: -25, y: -10, to: n });

interface Spot {
  x: number;
  y: number;
}

export class Rafters implements Rite {
  patches = 0;
  readonly holders = new Map<number, number>();
  /** Whoever is on the roof. */
  readonly on: Spot = { x: MIDDLE.x, y: MIDDLE.y };
  readonly tilt: Spot = { x: 0, y: 0 };
  private readonly v: Spot = { x: 0, y: 0 };
  private to: Spot = { x: MIDDLE.x, y: MIDDLE.y };
  private since = 0;
  private stuckUntil = 0;
  private slack = 0;
  private stepAt = 0;
  private toldAt = 0;
  private ah: { id: number; at: number } | null = null;
  private ahAt = 0;
  private n = 0;
  private readonly noseUntil = new Map<number, number>();

  constructor(private readonly f: HallField, private readonly quiet: () => boolean) {}

  get busy(): boolean {
    return this.since !== 0 || this.stuckUntil !== 0;
  }

  private ev(a: Roof, id = 0, skin = 0, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "roof", id, skin, x: tenth(this.on.x), y: tenth(this.on.y), a, ...more };
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (msg.a === Roof.Go) {
      if (!this.quiet() || Math.hypot(s.x - PILLAR.x, s.y - PILLAR.y) > PILLAR_REACH + 0.3) return;
      this.since = now;
      this.holders.clear();
      this.noseUntil.clear();
      Object.assign(this.on, { x: MIDDLE.x, y: MIDDLE.y });
      this.tilt.x = this.tilt.y = this.v.x = this.v.y = 0;
      this.slack = 0;
      this.stepAt = now + CREAK_MS;
      this.ah = null;
      this.ahAt = now + CREAK_MS + AH_EVERY_MS;
      this.n++;
      this.f.tell(this.ev(Roof.Go, s.id, s.skinIdx));
    } else if (!this.since) return;
    else if (msg.a === Roof.Hold && !this.holders.has(s.id) && now >= (this.noseUntil.get(s.id) ?? 0)) {
      this.holders.set(s.id, s.skinIdx);
      this.f.tell(this.ev(Roof.Hold, s.id, s.skinIdx));
    } else if (msg.a === Roof.Let) this.lets(s.id);
  }

  private lets(id: number): void {
    const skin = this.holders.get(id);
    if (skin === undefined) return;
    this.holders.delete(id);
    this.f.tell(this.ev(Roof.Let, id, skin));
  }

  /** It carries very well in here. */
  said(s: Tenant, isLoud: boolean, now: number): void {
    if (!this.since || !isLoud || now < this.since + CREAK_MS) return;
    this.jolt(s, SHOUT);
    this.f.tell(this.ev(Roof.Loud, s.id, s.skinIdx));
  }

  /** Away from them, which is to say that it comes down over there. */
  private jolt(s: Spot, by: number): void {
    const dx = (MIDDLE.x - s.x) / MIDDLE.w, dy = (MIDDLE.y - s.y) / MIDDLE.h, d = Math.hypot(dx, dy);
    const a = hash(this.n, Math.floor(s.x * 10)) * Math.PI * 2;
    this.v.x += (d > 0.1 ? dx / d : Math.cos(a)) * by;
    this.v.y += (d > 0.1 ? dy / d : Math.sin(a)) * by;
  }

  tick(dt: number, now: number): void {
    if (this.stuckUntil && now > this.stuckUntil) this.stuckUntil = 0;
    if (!this.since || now < this.since + CREAK_MS) return;
    const step = Math.min(0.1, dt);
    this.dance(step, now);
    const under: Array<Spot & { w: number }> = [];
    for (const s of this.f.souls()) if (this.holders.has(s.id)) under.push({ x: s.x, y: s.y, w: 1 });
    this.slack = under.length ? 0 : this.slack + step * 1000;
    const her = this.f.at("reimu");
    if (her) under.push({ ...her, w: HERS });
    const all = under.reduce((n, u) => n + u.w, 0);
    const { on, tilt, v } = this;
    const at = all ? { x: under.reduce((n, u) => n + u.x * u.w, 0) / all, y: under.reduce((n, u) => n + u.y * u.w, 0) / all } : { x: 2 * MIDDLE.x - on.x, y: 2 * MIDDLE.y - on.y };
    const k = Math.exp(-DAMP * step);
    v.x = (v.x + ((on.x - at.x) / MIDDLE.w) * GIVES * step) * k;
    v.y = (v.y + ((on.y - at.y) / MIDDLE.h) * GIVES * step) * k;
    tilt.x += v.x * step;
    tilt.y += v.y * step;
    this.nose(now);
    if (Math.hypot(tilt.x, tilt.y) >= 1 || this.slack > SLACK_MS) return this.over(0, now);
    if (now > this.since + CREAK_MS + ROOF_SEC * 1000) return this.over(1, now);
    if (now - this.toldAt < POSE_MS) return;
    this.toldAt = now;
    this.f.tell(this.pose(now));
  }

  private pose(now: number): ToyEvent {
    const { tilt } = this;
    return this.ev(Roof.Pose, 0, 0, { tx: Math.round(tilt.x * 100) / 100, ty: Math.round(tilt.y * 100) / 100, to: Math.max(0, Math.ceil((this.since + CREAK_MS + ROOF_SEC * 1000 - now) / 1000)) });
  }

  /** From one end to the other, as the song has it. */
  private dance(dt: number, now: number): void {
    const { on, to } = this;
    if (now >= this.stepAt) {
      this.n++;
      this.stepAt = now + 2600 + hash(this.n, 3) * 3200;
      const a = hash(this.n, 1) * Math.PI * 2, r = 0.25 + hash(this.n, 2) * 0.5;
      this.to = { x: MIDDLE.x + Math.cos(a) * r * MIDDLE.w, y: MIDDLE.y + Math.sin(a) * r * MIDDLE.h };
    }
    const dx = to.x - on.x, dy = to.y - on.y, d = Math.hypot(dx, dy), go = Math.min(d, DANCE * dt);
    if (d < 0.01) return;
    on.x += (dx / d) * go;
    on.y += (dy / d) * go;
  }

  /** There is a lot of dust up there. Whoever lets go in time sneezes at the floor. */
  private nose(now: number): void {
    const { ah } = this;
    if (ah) {
      if (now < ah.at + AH_MS) return;
      this.ah = null;
      this.ahAt = now + AH_EVERY_MS;
      let who: Tenant | null = null;
      for (const s of this.f.souls()) if (s.id === ah.id) who = s;
      if (!who) return;
      const held = this.holders.has(who.id);
      this.f.tell(this.ev(Roof.Choo, who.id, who.skinIdx, { x: tenth(who.x), y: tenth(who.y), to: held ? 1 : 0 }));
      if (!held) return;
      this.noseUntil.set(who.id, now + NOSE_MS);
      this.jolt(who, SNEEZE);
      return this.lets(who.id);
    }
    if (now < this.ahAt || this.holders.size === 0) return;
    const ids = [...this.holders.keys()], id = ids[Math.floor(hash(this.n, 7) * ids.length)]!;
    this.ah = { id, at: now };
    this.f.tell(this.ev(Roof.Ah, id, this.holders.get(id)!));
  }

  private over(how: 0 | 1, now: number): void {
    this.since = 0;
    this.stuckUntil = how ? now + 1200 : now + STUCK_MS;
    this.holders.clear();
    this.patches = Math.min(PATCHES, this.patches + (how ? 1 : 2));
    this.f.tell(this.pose(now));
    this.f.tell(this.ev(Roof.Over, 0, 0, { to: how, tx: this.patches }));
    this.f.patched(this.patches);
  }

  greet(now: number): ToyEvent[] {
    if (!this.since) return [];
    return [this.ev(Roof.Go), this.pose(now), ...[...this.holders].map(([id, skin]) => this.ev(Roof.Hold, id, skin))];
  }

  left(id: number): void {
    this.lets(id);
    if (this.ah?.id === id) this.ah = null;
  }
}
