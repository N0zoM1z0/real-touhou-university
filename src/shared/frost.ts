/**
 * Cirno is the strongest (`frost.ts`). Told so nine times, she proves it: Misty Lake and everything that runs out of it
 * freezes over for two minutes, and then it does not. Who has said what is kept by the server; how it looks and how it
 * slides is up to every browser.
 */
export const PRAISES = 9;
/** After this long without a word she forgets where she was. She can only count to nine anyway. */
const FORGET_MS = 45_000;
export const FROST_SEC = 120;
/** Creaking, before it goes. */
export const CRACK_SEC = 9;
/** Tiles a second, outwards from where she stands. */
export const SPREAD = 15;
const REST_SEC = 150;
/** Close enough to be heard by somebody that small. */
export const PRAISE_REACH = 4.5;
/** For whoever is still out there when it goes: the server lets them be for this long, so that they can be fished out. */
export const THAW_GRACE_SEC = 2.5;

export class Frost {
  /** On the server clock; -1 is never. */
  at = -1;
  count = 0;
  private lastMs = -Infinity;

  /** True if that was the ninth. `count` is 0 while she is resting. */
  praise(nowMs: number, clockSec: number): boolean {
    if (this.at >= 0 && clockSec < this.at + FROST_SEC + REST_SEC) {
      this.count = 0;
      return false;
    }
    this.count = nowMs - this.lastMs > FORGET_MS ? 1 : this.count + 1;
    this.lastMs = nowMs;
    if (this.count < PRAISES) return false;
    this.at = clockSec;
    return true;
  }

  frozen(clockSec: number, grace = 0): boolean {
    return frozenAt(this.at, clockSec, grace);
  }
}

export function frozenAt(at: number, clockSec: number, grace = 0): boolean {
  return at >= 0 && clockSec >= at && clockSec < at + FROST_SEC + grace;
}
