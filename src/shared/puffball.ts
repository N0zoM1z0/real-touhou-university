/**
 * Puffball (`puffball.ts`): the wrong mushroom. Whoever eats it goes round, and then up, and has to be held on to. A friend
 * can take the string; if none does, a resident will, and takes them for a walk.
 */
import type { Body, CampusField } from "./field";
import { hash, tenth } from "./field";
import { compass } from "./project";
import type { ToyAsk, ToyEvent } from "./toys";

export const PATCH = { x: -35, y: 9 } as const;
export const PATCH_REACH = 1.9;
export const PUFF_SEC = 50;
export const STRING_REACH = 2.6;
/** The string snaps. */
const SNAP = 9;
const LONELY_MS = 2600;
const STROLL_MS = 5200;
const WHOOSH = 9;
const RETELL_MS = 4000;

export const enum Puff {
  /** `id` has eaten one, and is round for `tx` seconds. */
  Eat = 1,
  /** Asked for: I have the string of `to` (0: not any more). Told: `to` has the string of `id`. */
  Hold = 2,
  /** Asked for: let the air out, that way (`to`). Told: off they go, to `tx`, `ty`, or just gone. */
  Whoosh = 3,
}

interface Round {
  skin: number;
  until: number;
  holder: number;
  /** Resident on the way to the string, or walking. */
  guest: number;
  since: number;
  /** Where they were last, and when that was last mentioned. */
  x: number;
  y: number;
  toldAt: number;
}

export class Puffs {
  readonly round = new Map<number, Round>();

  constructor(private readonly f: CampusField, private readonly rnd: () => number = Math.random) {}

  private ev(a: Puff, id: number, skin: number, more: Partial<ToyEvent> = {}): ToyEvent {
    const w = this.f.at(id);
    return { k: "puff", id, skin, x: tenth(w?.x ?? PATCH.x), y: tenth(w?.y ?? PATCH.y), a, ...more };
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const to = (msg.to ?? 0) | 0;
    if (msg.a === Puff.Eat) {
      if (this.round.has(w.id) || Math.hypot(w.x - PATCH.x, w.y - PATCH.y) > PATCH_REACH) return;
      // Whatever they were holding goes up on its own
      this.letGo(w.id, now);
      this.round.set(w.id, { skin: w.skinIdx, until: now + PUFF_SEC * 1000, holder: 0, guest: 0, since: now, x: w.x, y: w.y, toldAt: now });
      this.f.tell(this.ev(Puff.Eat, w.id, w.skinIdx, { tx: PUFF_SEC }));
    } else if (msg.a === Puff.Whoosh) this.whoosh(w.id, to);
    else if (msg.a === Puff.Hold) {
      this.letGo(w.id, now);
      const r = this.round.get(to), b = this.f.at(to);
      if (!r || !b || this.round.has(w.id) || Math.hypot(b.x - w.x, b.y - w.y) > STRING_REACH) return;
      if (r.holder && r.holder !== r.guest) return;
      this.excuse(r);
      this.give(to, r, w.id);
    }
  }

  private give(id: number, r: Round, holder: number): void {
    r.holder = holder;
    this.f.tell(this.ev(Puff.Hold, id, r.skin, { to: holder }));
  }

  /** The resident may go. */
  private excuse(r: Round): void {
    if (r.guest) this.f.dismiss(r.guest);
    r.guest = 0;
  }

  private letGo(id: number, now: number): void {
    for (const [who, r] of this.round) {
      if (r.holder !== id) continue;
      r.since = now;
      this.give(who, r, 0);
    }
  }

  private whoosh(id: number, dir: number): void {
    const r = this.round.get(id), w = this.f.at(id);
    if (!r) return;
    this.round.delete(id);
    this.excuse(r);
    if (!w) return this.f.tell(this.ev(Puff.Whoosh, id, r.skin, { x: tenth(r.x), y: tenth(r.y) }));
    const a = this.rnd() * Math.PI * 2;
    const go = dir >= 1 && dir <= 8 ? compass(dir) : { x: Math.cos(a), y: Math.sin(a) };
    let to = { x: Math.round(w.x), y: Math.round(w.y) };
    for (let d = WHOOSH; d > 0; d--) {
      const p = { x: Math.round(w.x + go.x * d), y: Math.round(w.y + go.y * d) };
      if (!this.f.open(p.x, p.y)) continue;
      to = p;
      break;
    }
    this.f.tell(this.ev(Puff.Whoosh, id, r.skin, { tx: to.x, ty: to.y }));
  }

  tick(now: number): void {
    for (const [id, r] of this.round) {
      const w = this.f.at(id);
      if (!w || now >= r.until) {
        this.whoosh(id, 0);
        continue;
      }
      r.x = w.x;
      r.y = w.y;
      if (now - r.toldAt > RETELL_MS) {
        r.toldAt = now;
        for (const ev of this.news(id, r, now)) this.f.tell(ev);
      }
      const h = r.holder ? this.f.at(r.holder) : null;
      if (r.holder && (!h || Math.hypot(h.x - w.x, h.y - w.y) > SNAP)) {
        this.excuse(r);
        r.since = now;
        this.give(id, r, 0);
      } else if (!r.holder) this.fetch(id, r, w, now);
      else if (r.guest && now - r.since > STROLL_MS) {
        r.since = now;
        const a = hash(id, Math.floor(now / 1000)) * Math.PI * 2;
        for (const d of [7, 5, 3]) {
          const x = Math.round(w.x + Math.cos(a) * d), y = Math.round(w.y + Math.sin(a) * d);
          if (!this.f.open(x, y)) continue;
          this.f.send(r.guest, x, y, 2.4);
          break;
        }
      }
    }
  }

  /** Somebody has seen a person going up, and thinks that somebody should do something. */
  private fetch(id: number, r: Round, w: Body, now: number): void {
    if (now - r.since < LONELY_MS) return;
    const g = r.guest ? this.f.at(r.guest) : null;
    if (!g) {
      const near = this.f.free().map((q) => ({ id: q.id, d: Math.hypot(q.x - w.x, q.y - w.y) })).filter((q) => q.d < 30).sort((p, q) => p.d - q.d)[0];
      r.guest = near?.id ?? 0;
      if (!near) r.since = now;
    } else if (Math.hypot(g.x - w.x, g.y - w.y) < 1.9) {
      r.since = now;
      this.give(id, r, g.id);
      return;
    }
    if (r.guest) this.f.send(r.guest, Math.round(w.x), Math.round(w.y), 6);
  }

  greet(now: number): ToyEvent[] {
    return [...this.round].flatMap(([id, r]) => this.news(id, r, now));
  }

  private news(id: number, r: Round, now: number): ToyEvent[] {
    return [this.ev(Puff.Eat, id, r.skin, { tx: Math.ceil((r.until - now) / 1000) }), ...(r.holder ? [this.ev(Puff.Hold, id, r.skin, { to: r.holder })] : [])];
  }

  left(id: number, now: number): void {
    this.letGo(id, now);
    const r = this.round.get(id);
    if (!r) return;
    this.excuse(r);
    this.round.delete(id);
    this.f.tell(this.ev(Puff.Whoosh, id, r.skin, { x: tenth(r.x), y: tenth(r.y) }));
  }
}
