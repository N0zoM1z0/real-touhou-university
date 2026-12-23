/**
 * The night that does not end (`imperishable.ts`). One night in three the moon is a fake and the clock stops at eleven.
 * Five hours are missing. Each lies in one of four places, and nobody can see both where they are and which is real:
 * people see one, youkai the other, and it changes every hour. So they have to talk.
 */
import { campusDay, campusMinute } from "./campus_clock";

export const NIGHT_FROM = 23 * 60;
/** By then somebody has noticed, and it is dawn whether anybody found the hours or not. */
export const NIGHT_UNTIL = 4 * 60 + 50;
export const HOURS = 5;
export const PLACES = 4;
export const CLAIM_REACH = 1.7;
/** After a wrong one, everybody has to wait a moment. */
export const WRONG_MS = 2500;

let quiet = false;
/** Over the New Year the moon is left alone: the nights belong to the bell. */
export function hushNights(on: boolean): void {
  quiet = on;
}
export const hushed = (): boolean => quiet;

/** The number of the night if it is one of those, or null. */
export function longNight(clockSec: number): number | null {
  if (quiet) return null;
  const m = campusMinute(clockSec);
  const day = campusDay(clockSec);
  const n = m >= NIGHT_FROM ? day : m < NIGHT_UNTIL ? day - 1 : -1;
  return n >= 0 && n % 3 === 0 ? n : null;
}

/** Is the moon a fake tonight? It goes up long before the clock stops. */
export function fakeMoonOn(clockSec: number): boolean {
  if (quiet) return false;
  const m = campusMinute(clockSec);
  const day = m < NIGHT_UNTIL ? campusDay(clockSec) - 1 : campusDay(clockSec);
  return day >= 0 && day % 3 === 0;
}

function noise(n: number): number {
  const s = Math.sin(n * 78.233 + 5.7) * 43758.5453;
  return s - Math.floor(s);
}

/** From the bamboo to the bridge, one hour after another. */
export const WAY: ReadonlyArray<{ x: number; y: number; name: string }> = [
  { x: 28, y: -22, name: "the False Clearing" },
  { x: 19, y: -13, name: "the bamboo road" },
  { x: 8, y: -19, name: "the Human Village" },
  { x: 0, y: -8, name: "the road south of the bridge" },
  { x: 7, y: 6, name: "the Grand Plaza" },
];

/** Which of the four is real. */
export function realOne(night: number, hour: number): number {
  return Math.floor(noise(night * 31 + hour * 7) * PLACES);
}

/** The four places of an hour, each on open ground, one in each direction. */
export function places(night: number, hour: number, open: (x: number, y: number) => boolean): Array<{ x: number; y: number }> {
  const c = WAY[hour]!;
  const turn = noise(night * 17 + hour) * Math.PI * 2;
  const out: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < PLACES; i++) {
    const a = turn + (i / PLACES) * Math.PI * 2;
    const wx = c.x + Math.cos(a) * 5.5, wy = c.y + Math.sin(a) * 4.5;
    let best: { x: number; y: number } | null = null;
    let bd = Infinity;
    for (let y = Math.round(wy) - 7; y <= wy + 7; y++) for (let x = Math.round(wx) - 7; x <= wx + 7; x++) {
      const d = Math.hypot(x - wx, y - wy);
      if (d >= bd || !open(x, y) || out.some((o) => Math.hypot(o.x - x, o.y - y) < 3.6)) continue;
      if (!open(x + 1, y) || !open(x - 1, y) || !open(x, y - 1)) continue;
      bd = d;
      best = { x, y };
    }
    out.push(best ?? { x: c.x, y: c.y });
  }
  return out;
}

// ── Eyes ──

export const enum Eyes {
  /** Sees four lanterns with numbers, and not which one it is. */
  Where = 0,
  /** Reads the number off the moon, and sees no lanterns. */
  Which = 1,
  Both = 2,
}

const HUMAN = new Set(["reimu", "marisa", "sakuya", "sanae", "akyuu", "kosuzu"]);
/** Half of them sees one thing, and the other half the other. Mokou is still a person, whatever she says. */
const HALF = new Set(["youmu", "keine", "rinnosuke"]);

/** Half of one counts. Whoever is on nobody's list walks on two feet, and that will do. */
export function humanAt(charId: string): boolean {
  return HUMAN.has(charId) || HALF.has(charId) || charId === "mokou" || charId === "";
}

export function eyesOf(skinId: string, hour: number): Eyes {
  if (HALF.has(skinId)) return Eyes.Both;
  const human = HUMAN.has(skinId) || skinId === "mokou";
  return human === (hour % 2 === 0) ? Eyes.Where : Eyes.Which;
}

/** Who comes along when nobody else is about. */
const PARTNER: Readonly<Record<string, string>> = {
  reimu: "yukari", yukari: "reimu", marisa: "alice", alice: "marisa", sakuya: "remilia", remilia: "sakuya", youmu: "yuyuko", yuyuko: "youmu",
};
export function partnerOf(skinId: string): string {
  return PARTNER[skinId] ?? (eyesOf(skinId, 0) === Eyes.Where ? "yukari" : "reimu");
}

// ── The referee ──

export class LongNight {
  night = -1;
  got = 0;
  /** Server clock when the last hour came home. */
  doneAt = -1;
  private quietUntil = -Infinity;

  /** `null`: nothing there. Otherwise whether it was the real one. */
  claim(clockSec: number, nowMs: number, x: number, y: number, open: (x: number, y: number) => boolean): boolean | null {
    const n = longNight(clockSec);
    if (n === null) return null;
    if (n !== this.night) {
      this.night = n;
      this.got = 0;
      this.doneAt = -1;
    }
    if (this.got >= HOURS || nowMs < this.quietUntil) return null;
    const i = places(n, this.got, open).findIndex((p) => Math.hypot(p.x - x, p.y - y) <= CLAIM_REACH);
    if (i < 0) return null;
    if (i !== realOne(n, this.got)) {
      this.quietUntil = nowMs + WRONG_MS;
      return false;
    }
    this.got++;
    if (this.got === HOURS) this.doneAt = clockSec;
    return true;
  }

  /** Worth telling somebody who has only just come in. */
  running(clockSec: number): boolean {
    return this.night >= 0 && this.got > 0 && longNight(clockSec) === this.night;
  }
}
