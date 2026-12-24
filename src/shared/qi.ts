/**
 * It arrives later (`qi.ts`). Meiling puts one finger on somebody, and nothing happens. It is on its way. Until it gets
 * there it can be given to anybody one touches, and it is not particular about who has it at the time.
 */
import { hash, tenth, type Body, type CampusField } from "./field";
import { Flight, type ToyAsk, type ToyEvent } from "./toys";

export const enum Qi {
  /** Asked for beside Meiling, and told: `id` has it, and it arrives at `at`. */
  Touch = 0,
  /** `id` has given it to `to`. */
  Pass = 1,
  /** Here it is. `id` goes `tx`, `ty`. */
  Go = 2,
}

export const FUSE_SEC = 3.4;
export const QI_REACH = 2.4;
const TOUCH = 0.95;
/** Nobody can hand it straight back. */
const HOLD_SEC = 0.55;
const REST_SEC = 1.2;

interface Lot {
  id: number;
  from: number;
  since: number;
  at: number;
}

export class LatePalm {
  private readonly lots: Lot[] = [];
  private readonly restAt = new Map<number, number>();

  constructor(private readonly f: CampusField) {}

  private tell(a: Qi, b: Body, more: Partial<ToyEvent> = {}): void {
    this.f.tell({ k: "qi", id: b.id, skin: b.skinIdx, x: tenth(b.x), y: tenth(b.y), a, ...more });
  }

  ask(w: Body, msg: ToyAsk, clockSec: number): void {
    const m = this.f.find("meiling");
    if (msg.a !== Qi.Touch || !m || Math.hypot(m.x - w.x, m.y - w.y) > QI_REACH + 0.6) return;
    if (this.lots.length >= 6 || this.lots.some((l) => l.id === w.id) || clockSec - (this.restAt.get(w.id) ?? -Infinity) < REST_SEC) return;
    this.lots.push({ id: w.id, from: m.id, since: clockSec, at: clockSec + FUSE_SEC });
    this.tell(Qi.Touch, w, { at: clockSec + FUSE_SEC });
  }

  tick(clockSec: number): void {
    for (let i = this.lots.length - 1; i >= 0; i--) {
      const l = this.lots[i]!;
      const b = this.f.at(l.id);
      if (!b) {
        this.lots.splice(i, 1);
        continue;
      }
      if (clockSec >= l.at) {
        this.lots.splice(i, 1);
        if (this.restAt.size > 256) this.restAt.clear();
        this.restAt.set(l.id, clockSec);
        const a = this.way(b, clockSec);
        this.tell(Qi.Go, b, { tx: tenth(a.x), ty: tenth(a.y) });
        // A browser throws its own player. Those with a post to keep only leave the ground for a moment
        if (this.f.free().some((r) => r.id === b.id)) {
          this.f.tell({ k: "fly", id: b.id, skin: b.skinIdx, x: tenth(b.x), y: tenth(b.y), tx: a.x, ty: a.y, a: Flight.Kick });
          this.f.place(b.id, a.x, a.y);
        }
        continue;
      }
      if (clockSec - l.since < HOLD_SEC) continue;
      const next = this.f.near(b.x, b.y, TOUCH).find((o) => o.id !== l.id && o.id !== l.from && this.f.charOf(o.id) !== "meiling" && !this.lots.some((x) => x.id === o.id));
      if (!next) continue;
      this.tell(Qi.Pass, b, { to: next.id });
      l.from = l.id;
      l.id = next.id;
      l.since = clockSec;
    }
  }

  /** As far as it goes, over whatever is in between. */
  private way(b: Body, clockSec: number): { x: number; y: number } {
    const a0 = hash(Math.floor(clockSec * 10), b.id) * Math.PI * 2;
    for (let far = 12; far >= 4; far -= 2) for (let k = 0; k < 8; k++) {
      const a = a0 + (k * Math.PI) / 4;
      const x = Math.round(b.x + Math.cos(a) * far), y = Math.round(b.y + Math.sin(a) * far);
      if (this.f.open(x, y)) return { x, y };
    }
    return { x: b.x, y: b.y };
  }
}
