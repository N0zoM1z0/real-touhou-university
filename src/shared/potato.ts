/**
 * Hot potato (`potato.ts`). The big one at the bottom of the Aki sisters' bonfire is far too hot to hold. Whoever has
 * it wants to be rid of it, and the only way is to touch somebody. When it has cooled it belongs to whoever is holding
 * it, which is suddenly a good thing. Kept by the server, one potato at a time.
 */
export const enum Spud {
  Take = 1,
  Pass = 2,
  /** Cool enough: the event is about whoever eats it. */
  Eaten = 3,
  /** Yuyuko. */
  Gone = 4,
  /** For whoever has only just come within sight. */
  Still = 5,
  /** Its holder went through a door. */
  Dropped = 6,
}

export const BONFIRE = { x: 18, y: 21 };
export const SPUD_REACH = 5;
export const COOL_MS = 38_000;
const PASS_REACH = 1.12;
/** Nobody can hand it straight on, nor straight back. */
const JUGGLE_MS = 1000;
const NO_BACK_MS = 3500;
const LOOK = 16;
const PACE = 4.9;

export interface SpudBody {
  id: number;
  x: number;
  y: number;
  resident: boolean;
  /** For residents. */
  who: string;
}

export interface SpudField {
  at(id: number): SpudBody | null;
  around(x: number, y: number, r: number): SpudBody[];
  /** Residents only: run there. */
  send(id: number, x: number, y: number, pace: number): void;
  dismiss(id: number): void;
  tell(phase: Spud, holder: number, from: number, x: number, y: number, coolAt: number): void;
}

export class HotPotato {
  holder = 0;
  private from = 0;
  private since = 0;
  private coolAt = 0;
  private lookAt = 0;
  private toldAt = 0;

  constructor(private readonly field: SpudField) {}

  get about(): boolean {
    return this.holder !== 0;
  }

  take(id: number, now: number): boolean {
    const p = this.field.at(id);
    if (this.holder || !p) return false;
    this.coolAt = now + COOL_MS;
    this.give(p, 0, Spud.Take, now);
    return true;
  }

  private give(p: SpudBody, from: number, phase: Spud, now: number): void {
    const last = this.holder && this.field.at(this.holder);
    if (last && last.resident) this.field.dismiss(last.id);
    this.holder = p.id;
    this.from = from;
    this.since = this.toldAt = now;
    this.lookAt = now + 500;
    this.field.tell(phase, p.id, from, p.x, p.y, this.coolAt);
    if (p.who === "yuyuko") this.end(Spud.Gone, p);
  }

  private end(phase: Spud, p: SpudBody | null): void {
    const id = this.holder;
    this.holder = 0;
    if (p?.resident) this.field.dismiss(id);
    this.field.tell(phase, id, this.from, p?.x ?? BONFIRE.x, p?.y ?? BONFIRE.y, 0);
  }

  /** A bump counts from further away than a touch. */
  bumped(by: number, to: number, now: number): void {
    if (by !== this.holder || now - this.since < JUGGLE_MS) return;
    const p = this.field.at(to);
    if (p) this.give(p, by, Spud.Pass, now);
  }

  tick(now: number): void {
    if (!this.holder) return;
    const p = this.field.at(this.holder);
    if (!p) return this.end(Spud.Dropped, null);
    if (now >= this.coolAt) return this.end(Spud.Eaten, p);
    if (now - this.toldAt > 3000) {
      this.toldAt = now;
      this.field.tell(Spud.Still, p.id, this.from, p.x, p.y, this.coolAt);
    }
    // Mokou has not noticed that it is hot
    if (p.who === "mokou" || now - this.since < JUGGLE_MS) return;
    const back = now - this.since < NO_BACK_MS ? this.from : 0;
    let next: SpudBody | null = null;
    let best = LOOK;
    for (const o of this.field.around(p.x, p.y, LOOK)) {
      if (o.id === p.id || o.id === back) continue;
      const d = Math.hypot(o.x - p.x, o.y - p.y);
      if (d <= PASS_REACH) return this.give(o, p.id, Spud.Pass, now);
      // Friends are worth a longer run
      const cost = d - (o.resident ? 0 : 6);
      if (cost >= best) continue;
      best = cost;
      next = o;
    }
    if (!p.resident || !next || now < this.lookAt) return;
    this.lookAt = now + 350;
    this.field.send(p.id, Math.round(next.x), Math.round(next.y), PACE);
  }
}
