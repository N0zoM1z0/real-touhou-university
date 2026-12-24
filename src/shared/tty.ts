/**
 * What the terminal may ask of the real campus (`tty.ts`). Everything else that is typed there stays in the browser it was
 * typed in (`client/tty`): nothing of it is ever sent, and only these few numbers are.
 */
import type { Body, CampusField } from "./field";
import { HOUSES } from "./houses";
import type { HouseWalk } from "./legs";
import type { ToyAsk } from "./toys";

export const enum Tty {
  /** Asked and told: standing there, typing. Said again now and then. */
  On = 1,
  Off = 2,
  /** House `to` may be executed, or no longer. */
  Wake = 3,
  Sit = 4,
  /** This incident will be reported. */
  Report = 5,
}

/** Told as `report`, to everybody. */
export const enum Report {
  /** It is in the paper. */
  Filed = 1,
  /** `id` is out of doors, and so is she. */
  Resolved = 2,
}

/** Long enough to read the headline. */
export const RESOLVE_MS = 4200;
/** From the sky to the top of somebody's head. */
export const SWOOP_MS = 900;
const REPORT_REST_MS = 25_000;
const WAKE_REST_MS = 1500;

export class Teletype {
  private readonly wanted = new Map<number, number>();
  private readonly reportedAt = new Map<number, number>();
  private wokeAt = -Infinity;

  constructor(private readonly f: CampusField, private readonly legs: HouseWalk) {}

  ask(w: Body, msg: ToyAsk, now: number): void {
    if (msg.a === Tty.On || msg.a === Tty.Off) {
      // Indoors there is nobody on the campus to see it
      if (this.f.at(w.id)) this.f.tell({ k: "tty", id: w.id, skin: w.skinIdx, x: w.x, y: w.y, a: msg.a });
    } else if (msg.a === Tty.Wake || msg.a === Tty.Sit) {
      const i = typeof msg.to === "number" ? msg.to | 0 : -1;
      if (!HOUSES[i] || now - this.wokeAt < WAKE_REST_MS) return;
      this.wokeAt = now;
      if (msg.a === Tty.Wake) this.legs.wake(i, null, now);
      else this.legs.down(i, now);
    } else if (msg.a === Tty.Report) {
      if (this.wanted.has(w.id) || now - (this.reportedAt.get(w.id) ?? -Infinity) < REPORT_REST_MS) return;
      this.reportedAt.set(w.id, now);
      this.wanted.set(w.id, now + RESOLVE_MS);
      this.f.tell({ k: "report", id: w.id, skin: w.skinIdx, x: Math.round(w.x), y: Math.round(w.y), a: Report.Filed });
    }
  }

  tick(now: number): void {
    for (const [id, due] of this.wanted) {
      // She does not go in after anybody. She waits outside
      const b = now >= due ? this.f.at(id) : null;
      if (!b) continue;
      this.wanted.delete(id);
      this.f.tell({ k: "report", id, skin: b.skinIdx, x: b.x, y: b.y, a: Report.Resolved });
    }
  }

  left(id: number): void {
    this.wanted.delete(id);
    this.reportedAt.delete(id);
  }
}
