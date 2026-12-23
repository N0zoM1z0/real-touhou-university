/**
 * Deterministic Gensokyo campus clock (`campus_clock.ts`).
 *
 * Campus time is a pure function of the synchronized server clock that already drives the bus and
 * cable car timetables, so server, Solo loopback and every client agree without any extra messages.
 * One campus day lasts 16 real minutes (40 s per campus hour).
 */

export const CAMPUS_DAY_SEC = 960;
export const DAY_MINUTES = 1440;
/** Campus time when the server clock reads 0: early enough to walk to homeroom before the first bell. */
export const START_MINUTE = 7 * 60 + 50;

export type PeriodId =
  | "witching"
  | "morning"
  | "first"
  | "second"
  | "lunch"
  | "third"
  | "clubs"
  | "evening"
  | "night";

export interface CampusPeriod {
  id: PeriodId;
  start: number;
  title: string;
  icon: string;
  /** Bell pattern: a full chime opens and closes the school day, a short one separates periods. */
  bell: "full" | "short" | null;
  announce: string;
}

export const PERIODS: ReadonlyArray<CampusPeriod> = [
  { id: "witching", start: 0, title: "Witching Hour", icon: "🕯", bell: null, announce: "Witching Hour (丑三つ時) — sensible students are asleep. You are awake." },
  { id: "morning", start: 6 * 60, title: "Morning", icon: "🌅", bell: null, announce: "Morning — homeroom with Dean Keine at 08:30, outside Hieda History Hall." },
  { id: "first", start: 8 * 60 + 30, title: "1st Period · History", icon: "📜", bell: "full", announce: "1st Period — Dean Keine is calling the roll at Hieda History Hall!" },
  { id: "second", start: 10 * 60 + 15, title: "2nd Period · Magic", icon: "🔮", bell: "short", announce: "2nd Period — Elemental Theory at the Seven-Day Lab." },
  { id: "lunch", start: 12 * 60, title: "Lunch", icon: "🍡", bell: "short", announce: "Lunch — the queue at Mystia's Night Sparrow is already moving." },
  { id: "third", start: 13 * 60 + 15, title: "3rd Period · Engineering", icon: "⚙", bell: "short", announce: "3rd Period — Kappa Engineering. Goggles are mandatory. Cucumbers are not." },
  { id: "clubs", start: 15 * 60, title: "Club Activities", icon: "🎏", bell: "full", announce: "Classes dismissed — clubs are open until dusk (放課後)!" },
  { id: "evening", start: 18 * 60, title: "Evening", icon: "🏮", bell: null, announce: "Evening — lanterns up, grills lit at the Night Sparrow." },
  { id: "night", start: 21 * 60, title: "Night", icon: "🌙", bell: null, announce: "Night — the campus belongs to the youkai now. Mind the bamboo." },
];

/** Gensokyo weeks start with the moon, as any lunarian will remind you. */
export const WEEKDAYS: ReadonlyArray<{ kanji: string; name: string }> = [
  { kanji: "月", name: "Moon-day" },
  { kanji: "火", name: "Fire-day" },
  { kanji: "水", name: "Water-day" },
  { kanji: "木", name: "Wood-day" },
  { kanji: "金", name: "Metal-day" },
  { kanji: "土", name: "Earth-day" },
  { kanji: "日", name: "Sun-day" },
];

let epochMinute = START_MINUTE;

/** Solo mode only (`?time=17:30`, and `?day=2` for the third day): the in-tab engine and the client share this module, so both move together. */
export function setCampusEpoch(hhmm: string | null, day: string | null = null): boolean {
  const m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(hhmm ?? "");
  epochMinute = (m ? Number(m[1]) * 60 + Number(m[2]) : START_MINUTE) + (/^\d$/.test(day ?? "") ? Number(day) * DAY_MINUTES : 0);
  return Boolean(m);
}

/** Total campus minutes since midnight of day 0. */
function totalMinutes(clockSec: number): number {
  return epochMinute + (Math.max(0, clockSec) / CAMPUS_DAY_SEC) * DAY_MINUTES;
}

/** Campus day number (0-based). */
export function campusDay(clockSec: number): number {
  return Math.floor(totalMinutes(clockSec) / DAY_MINUTES);
}

/** Minute of the campus day in [0, 1440), fractional. */
export function campusMinute(clockSec: number): number {
  return totalMinutes(clockSec) % DAY_MINUTES;
}

export function periodAt(minute: number): CampusPeriod {
  let cur = PERIODS[0]!;
  for (let i = 1; i < PERIODS.length; i++) {
    if (minute < PERIODS[i]!.start) break;
    cur = PERIODS[i]!;
  }
  return cur;
}

export function formatCampusTime(minute: number, stepMin = 1): string {
  const m = Math.floor(minute / stepMin) * stepMin;
  const hh = Math.floor(m / 60) % 24;
  const mm = Math.floor(m % 60);
  return `${hh < 10 ? "0" : ""}${hh}:${mm < 10 ? "0" : ""}${mm}`;
}

export function isSchoolHours(minute: number): boolean {
  return minute >= 8 * 60 + 30 && minute < 15 * 60;
}

export function isAfterDark(minute: number): boolean {
  return minute >= 18 * 60 + 30 || minute < 5 * 60;
}

function smooth(lo: number, hi: number, v: number): number {
  const u = Math.max(0, Math.min(1, (v - lo) / (hi - lo)));
  return u * u * (3 - 2 * u);
}

/** 0 = full daylight, 1 = deep night. */
export function nightAmount(minute: number): number {
  return minute < 12 * 60 ? 1 - smooth(4.75 * 60, 6.5 * 60, minute) : smooth(18.25 * 60, 20 * 60, minute);
}

/** 0..1 warmth of the low sun at sunrise and sunset. */
export function goldenAmount(minute: number): number {
  const dawn = smooth(5 * 60, 6.25 * 60, minute) * (1 - smooth(6.5 * 60, 8 * 60, minute));
  const dusk = smooth(15.75 * 60, 17.75 * 60, minute) * (1 - smooth(18.25 * 60, 19.5 * 60, minute));
  return Math.max(dawn * 0.75, dusk);
}

/**
 * Horizontal shadow lean: -1 at sunrise (sun in the east, shadows fall west), 0 at noon, +1 at sunset.
 */
export function sunLean(minute: number): number {
  return Math.max(-1, Math.min(1, (minute - 12.25 * 60) / (6 * 60)));
}
