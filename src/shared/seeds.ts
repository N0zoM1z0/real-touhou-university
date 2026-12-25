/**
 * Sunflower seeds (`seeds.ts`). There is one flower in the garden that is taller than the arbor, and whoever stands under it
 * can put as many into their cheeks as will go. They come out again the way one is looking, eight at a time, or all at
 * once if somebody bumps into one. They are seeds: they come up where they fall, and on whomever they hit.
 */
import { type Body, type CampusField, hash, tenth } from "./field";
import { compass } from "./project";
import type { ToyAsk, ToyEvent } from "./toys";

export const TALL = { x: 35, y: 1 } as const;
export const TALL_REACH = 1.8;
export const FULL = 24;
export const VOLLEY = 8;
const RANGE = 7;
/** Half as wide as this either side, as the cosine of it. */
const CONE = 0.93;
const STUFF_MS = 160;
const SPIT_MS = 380;
export const EAR_MS = 60_000;
const FIELD_MS = 100_000;
const FIELD_MOST = 24;
const KEEPS_MS = 300_000;

export const enum Seed {
  /** Asked for: one more. Told: `id` has `to` of them in there. */
  Stuff = 1,
  /** Asked for: out, that way (`to` as in `compass`, 0: all round). Told: `tx` of them, from `id`, who has `ty` left. */
  Spit = 2,
  /** `id` has a flower in one ear from now on. */
  Ear = 3,
  /** Flower `to` has come up at x, y. */
  Up = 4,
  /** And is gone again. */
  Down = 5,
}

export class Seeds {
  readonly cheeks = new Map<number, { n: number; at: number; skin: number }>();
  readonly field = new Map<number, { x: number; y: number; until: number }>();
  private readonly ears = new Map<number, number>();
  private readonly due: Array<{ at: number; run: () => void }> = [];
  private next = 1;
  private now = 0;

  constructor(private readonly f: CampusField, private readonly taken: (x: number, y: number) => boolean) {}

  private ev(a: Seed, b: Body, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "seed", id: b.id, skin: b.skinIdx, x: tenth(b.x), y: tenth(b.y), a, ...more };
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    this.now = now;
    const c = this.cheeks.get(w.id);
    if (msg.a === Seed.Stuff) {
      if ((c && (now - c.at < STUFF_MS || c.n >= FULL)) || Math.hypot(w.x - TALL.x, w.y - TALL.y) > TALL_REACH) return;
      const n = (c?.n ?? 0) + 1;
      this.cheeks.set(w.id, { n, at: now, skin: w.skinIdx });
      this.f.tell(this.ev(Seed.Stuff, w, { to: n }));
    } else if (msg.a === Seed.Spit && c && now - c.at >= SPIT_MS) {
      const dir = (msg.to ?? 0) | 0;
      if (dir >= 1 && dir <= 8) this.out(w, dir, Math.min(VOLLEY, c.n), now);
    }
  }

  /** Somebody has walked into `id`. */
  bumped(id: number, now: number): void {
    const c = this.cheeks.get(id), b = this.f.at(id);
    if (c && b && now - c.at > 300) this.out(b, 0, c.n, now);
  }

  private out(w: Body, dir: number, n: number, now: number): void {
    const c = this.cheeks.get(w.id)!;
    c.n -= n;
    c.at = now;
    if (c.n <= 0) this.cheeks.delete(w.id);
    this.f.tell(this.ev(Seed.Spit, w, { to: dir, tx: n, ty: c.n }));
    const u = compass(dir), hits = [...this.f.players(), ...this.f.free()].filter((p) => {
      const d = Math.hypot(p.x - w.x, p.y - w.y);
      return p.id !== w.id && d < RANGE && d > 0.01 && (!dir || (p.x - w.x) * u.x + (p.y - w.y) * u.y > d * CONE);
    }).slice(0, n);
    // They take as long to come up as they do to land
    this.due.push({ at: now + 420, run: () => {
      for (const p of hits) {
        const b = this.f.at(p.id);
        if (!b) continue;
        this.ears.set(p.id, this.now + EAR_MS);
        this.f.tell(this.ev(Seed.Ear, b));
      }
      const loose = Math.min(dir ? 3 : 9, n - hits.length);
      for (let i = 0; i < loose; i++) {
        const s = this.next * 7 + i, a = dir ? Math.atan2(u.y, u.x) + (hash(s, 1) - 0.5) * 0.7 : (i / loose) * Math.PI * 2, r = 2 + hash(s, 2) * (dir ? RANGE - 2 : 2.5);
        this.sow(Math.round(w.x + Math.cos(a) * r), Math.round(w.y + Math.sin(a) * r));
      }
    } });
  }

  private sow(x: number, y: number): void {
    if (!this.f.open(x, y) || this.taken(x, y) || this.f.near(x, y, 0.8).length || [...this.field.values()].some((q) => q.x === x && q.y === y)) return;
    if (this.field.size >= FIELD_MOST) this.pull(this.field.keys().next().value!);
    const i = this.next++;
    this.field.set(i, { x, y, until: this.now + FIELD_MS });
    this.f.tell({ k: "seed", id: 0, skin: 0, x, y, a: Seed.Up, to: i });
  }

  private pull(i: number): void {
    const p = this.field.get(i);
    if (!p) return;
    this.field.delete(i);
    this.f.tell({ k: "seed", id: 0, skin: 0, x: p.x, y: p.y, a: Seed.Down, to: i });
  }

  /** Is there one here? There was. */
  crush(x: number, y: number): boolean {
    for (const [i, p] of this.field) if (p.x === x && p.y === y) {
      this.pull(i);
      return true;
    }
    return false;
  }

  tick(now: number): void {
    this.now = now;
    for (const d of this.due.filter((q) => now >= q.at)) {
      this.due.splice(this.due.indexOf(d), 1);
      d.run();
    }
    for (const [i, p] of this.field) if (now > p.until) this.pull(i);
    for (const [id, until] of this.ears) if (now > until) this.ears.delete(id);
    for (const [id, c] of this.cheeks) if (now - c.at > KEEPS_MS) this.swallow(id);
  }

  private swallow(id: number): void {
    const c = this.cheeks.get(id);
    if (!c) return;
    this.cheeks.delete(id);
    this.f.tell({ k: "seed", id, skin: c.skin, x: TALL.x, y: TALL.y, a: Seed.Stuff, to: 0 });
  }

  greet(): ToyEvent[] {
    const out: ToyEvent[] = [...this.field].map(([i, p]) => ({ k: "seed" as const, id: 0, skin: 0, x: p.x, y: p.y, a: Seed.Up, to: i }));
    for (const [id, c] of this.cheeks) {
      const b = this.f.at(id);
      if (b) out.push(this.ev(Seed.Stuff, b, { to: c.n }));
    }
    for (const id of this.ears.keys()) {
      const b = this.f.at(id);
      if (b) out.push(this.ev(Seed.Ear, b));
    }
    return out;
  }

  left(id: number): void {
    this.swallow(id);
    this.ears.delete(id);
  }

  emptied(): void {
    this.cheeks.clear();
    this.ears.clear();
    this.field.clear();
    this.due.length = 0;
  }
}
