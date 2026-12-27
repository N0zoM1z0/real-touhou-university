/**
 * Somebody with a post to keep, lent to a game (`onloan.ts`). There is one of them, so whoever asks second goes without,
 * and in the end they are walked home, and put there if they do not get there by themselves.
 */
import type { Body, CampusField } from "./field";

const HOME_MS = 50_000;
const PACE = 5;

interface Spot {
  readonly x: number;
  readonly y: number;
}

export class OnLoan {
  /** Whoever it is, for as long as somebody has them. */
  id = 0;
  private walker = 0;
  private home: Spot | null = null;
  private since = 0;
  private askAt = 0;

  constructor(private readonly f: CampusField, private readonly who: string, private readonly pace = PACE) {}

  /** Off their feet from now on. Null if they are busy, or indoors with somebody. */
  take(): Body | null {
    if (this.id) return null;
    if (this.walker) this.f.dismiss(this.walker);
    const b = this.f.find(this.who) ?? this.f.fetch(this.who);
    if (!b || this.f.rides(b.id) || !this.f.lift(b.id, true)) return null;
    // Still on the way back from the last time
    this.home = this.walker === b.id ? this.home : this.f.posted(b.id) ? { x: Math.round(b.x), y: Math.round(b.y) } : null;
    this.walker = 0;
    this.id = b.id;
    return b;
  }

  move(x: number, y: number): void {
    if (this.id) this.f.carry(this.id, x, y);
  }

  give(now: number): void {
    if (!this.id) return;
    this.f.drop(this.id);
    if (this.home) {
      this.walker = this.id;
      this.since = now;
      this.askAt = 0;
    }
    this.id = 0;
  }

  tick(now: number): void {
    const { walker, home } = this;
    if (!walker || !home) return;
    const b = this.f.at(walker);
    if (!b) this.walker = 0;
    else if (Math.hypot(b.x - home.x, b.y - home.y) < 0.8) {
      this.walker = 0;
      this.f.dismiss(walker);
      this.f.place(walker, home.x, home.y);
    } else if (now - this.since > HOME_MS) this.end();
    else if (now >= this.askAt) {
      this.askAt = now + 500;
      this.f.coax(walker, home.x, home.y, this.pace);
    }
  }

  /** Home, now. */
  end(): void {
    if (this.id) this.give(0);
    if (!this.walker) return;
    this.f.dismiss(this.walker);
    if (this.home && this.f.at(this.walker)) this.f.place(this.walker, this.home.x, this.home.y);
    this.walker = 0;
  }
}
