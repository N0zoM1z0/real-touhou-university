/**
 * The freshers' gauntlet, shinkan (`freshers.ts`). While the clubs are open, six of them have stalls along the road to the bridge,
 * and nobody gets past without a leaflet. Where every leaflet is at any moment follows from the clock.
 */
import { campusMinute } from "./campus_clock";
import { hash } from "./field";

export const CLUBS_FROM = 15 * 60;
export const CLUBS_UNTIL = 18 * 60;
/** Three on each side of the road down to the bridge, and which way they throw. */
export const STALLS = [
  { x: -3.4, y: 12.9, side: 1 }, { x: 2.7, y: 13.2, side: -1 }, { x: -3.4, y: 11, side: 1 },
  { x: 2.7, y: 9.5, side: -1 }, { x: -3.2, y: 9.1, side: 1 }, { x: 2.7, y: 5.4, side: -1 },
] as const;
export const GAUNTLET = { west: -2.4, east: 2.1, south: 4.6, north: 14.6 } as const;
const EVERY_SEC = 1.45;
const FAN = 3;
export const LEAFLET_SEC = 1.7;
const SPEED = 2.7;
export const HIT = 0.55;
/** After that they do not stick any more. */
export const FACE_FULL = 9;

export const clubsOpen = (clockSec: number): boolean => {
  const m = campusMinute(clockSec);
  return m >= CLUBS_FROM && m < CLUBS_UNTIL;
};

export const inGauntlet = (x: number, y: number): boolean => x > GAUNTLET.west && x < GAUNTLET.east && y > GAUNTLET.south && y < GAUNTLET.north;

export interface Leaflet {
  /** Never the same twice. */
  id: number;
  club: number;
  x: number;
  y: number;
  /** 0 when thrown, 1 when it has landed. */
  u: number;
}

/** Everything in the air. */
export function leaflets(clockSec: number): Leaflet[] {
  const out: Leaflet[] = [];
  STALLS.forEach((s, club) => {
    const t = clockSec / EVERY_SEC + club * 0.37;
    for (let back = 0; back < 2; back++) {
      const wave = Math.floor(t) - back;
      const age = (t - wave) * EVERY_SEC;
      if (age >= LEAFLET_SEC) continue;
      const aim = (hash(wave, club) - 0.5) * 1.3;
      for (let i = 0; i < FAN; i++) {
        const a = aim + (i - 1) * 0.55;
        const u = age / LEAFLET_SEC;
        out.push({ id: wave * 32 + club * 4 + i, club, x: s.x + s.side * (0.5 + Math.cos(a) * SPEED * age), y: s.y + Math.sin(a) * SPEED * age + Math.sin(age * 9 + i) * 0.12, u });
      }
    }
  });
  return out;
}
