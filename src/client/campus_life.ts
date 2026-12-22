/**
 * Campus clock HUD, school bells and Dean Keine's homeroom (`campus_life.ts`).
 * Time itself comes from the shared deterministic clock; this only reacts to it.
 */
import {
  campusDay,
  campusMinute,
  formatCampusTime,
  periodAt,
  PERIODS,
  WEEKDAYS,
  type CampusPeriod,
  type PeriodId,
} from "../shared/campus_clock";
import type { DialogueOption } from "./dialogue";
import { playSfx } from "./sfx";
import { safeLocalGet, safeLocalSet } from "./stored";

const HOMEROOM_START = 8 * 60 + 30;
/** Campus minutes after the bell during which the roll is still being called. */
const HOMEROOM_GRACE = 8;
const HOMEROOM_END = 10 * 60 + 15;
const IN_CLASS_RADIUS = 5;
const CAUGHT_RADIUS = 3.2;
const STORE_KEY = "rtu.homeroom";

export type HomeroomResult = "present" | "late" | null;

/** Pure homeroom rule: distance to Keine and the time decide between a mark and a headbutt. */
export function judgeHomeroom(minute: number, dist: number, settled: boolean): HomeroomResult {
  if (settled || minute < HOMEROOM_START || minute >= HOMEROOM_END) return null;
  if (minute < HOMEROOM_START + HOMEROOM_GRACE) return dist <= IN_CLASS_RADIUS ? "present" : null;
  return dist <= CAUGHT_RADIUS ? "late" : null;
}

export interface CampusLifeCallbacks {
  onToast(text: string, durationMs?: number): void;
  onPresent(total: number): void;
  onHeadbutt(total: number): void;
}

export class CampusLifeController {
  minute = 0;
  day = 0;
  private period: PeriodId | null = null;
  private settledDay = -1;
  /** Day whose first bell this player was here for. Nobody is late for a bell they could not have heard. */
  private bellDay = -1;
  private present = 0;
  private headbutts = 0;
  private lastPill = "";
  private readonly pill = document.getElementById("clock-pill");

  constructor(private cb: CampusLifeCallbacks) {
    const m = /^(\d{1,5}),(\d{1,5})$/.exec(safeLocalGet(STORE_KEY));
    if (m) {
      this.present = Number(m[1]);
      this.headbutts = Number(m[2]);
    }
  }

  /** `quiet` suppresses announcements (boot, modal open) without losing track of the period. */
  tick(clockSec: number, quiet: boolean): void {
    this.minute = campusMinute(clockSec);
    this.day = campusDay(clockSec);
    const p = periodAt(this.minute);
    if (p.id !== this.period) {
      const first = this.period === null;
      this.period = p.id;
      if (!first && p.id === "first") this.bellDay = this.day;
      if (!first && !quiet) this.announce(p);
    }
    const text = `${p.icon} ${WEEKDAYS[this.day % 7]!.kanji} ${formatCampusTime(this.minute, 5)}`;
    if (text !== this.lastPill && this.pill) {
      this.lastPill = text;
      this.pill.textContent = text;
      this.pill.title = `${p.title} — open the campus timetable (T)`;
    }
  }

  private announce(p: CampusPeriod): void {
    if (p.bell === "full") playSfx("schoolbell");
    else if (p.bell === "short") playSfx("classbell");
    this.cb.onToast(`${p.icon} ${p.announce}`, 4600);
  }

  /** Call while the player is on foot outdoors; `dist` is the distance to Dean Keine in tiles. */
  checkHomeroom(dist: number): void {
    const res = judgeHomeroom(this.minute, dist, this.settledDay === this.day || this.bellDay !== this.day);
    if (!res) return;
    this.settledDay = this.day;
    if (res === "present") this.present++;
    else this.headbutts++;
    safeLocalSet(STORE_KEY, `${this.present},${this.headbutts}`);
    if (res === "present") this.cb.onPresent(this.present);
    else this.cb.onHeadbutt(this.headbutts);
  }

  timetable(): { speaker: string; text: string; options: DialogueOption[] } {
    const now = periodAt(this.minute);
    const day = WEEKDAYS[this.day % 7]!;
    const rows = PERIODS.filter((p) => p.id !== "witching")
      .map((p) => `${p.id === now.id ? "▶" : "·"} ${formatCampusTime(p.start)}  ${p.id === now.id ? `**${p.title}**` : p.title}`)
      .join("\n");
    return {
      speaker: `${now.icon} Timetable — ${day.kanji}曜日 ${formatCampusTime(this.minute)}`,
      text: `${rows}\n\nHomeroom: **${this.present}** present · **${this.headbutts}** headbutt${this.headbutts === 1 ? "" : "s"}`,
      options: [],
    };
  }
}
