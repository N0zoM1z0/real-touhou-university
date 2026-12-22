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
import { sealMark } from "./seal";
import { playSfx } from "./sfx";
import { closeSheet, openSheet } from "./sheet";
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
  /** What the clock says while it is not going. */
  private stopped: string | null = null;
  private readonly pill = document.getElementById("clock-pill");

  constructor(private cb: CampusLifeCallbacks) {
    const m = /^(\d{1,5}),(\d{1,5})$/.exec(safeLocalGet(STORE_KEY));
    if (m) {
      this.present = Number(m[1]);
      this.headbutts = Number(m[2]);
    }
  }

  stop(text: string | null): void {
    if (text === this.stopped) return;
    this.stopped = text;
    this.lastPill = "";
    this.pill?.classList.toggle("stopped", text !== null);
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
    const day = WEEKDAYS[this.day % 7]!.kanji;
    const text = this.stopped ?? formatCampusTime(this.minute, 5);
    if (text + day !== this.lastPill && this.pill) {
      this.lastPill = text + day;
      const time = document.createElement("b"), note = document.createElement("small");
      time.textContent = text;
      note.textContent = p.title;
      this.pill.replaceChildren(sealMark(day), time, note);
      this.pill.setAttribute("aria-label", `${text}, ${p.title}. Open the timetable`);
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

  /** The printed timetable. `onThesis` leads to the examiners. */
  openTimetable(onThesis: () => void): void {
    const now = periodAt(this.minute);
    const day = WEEKDAYS[this.day % 7]!;
    const rows = PERIODS.filter((p) => p.id !== "witching").map((p) => {
      const [, note = ""] = p.announce.split(" — ");
      return `<tr${p.id === now.id ? ' class="now" aria-current="time"' : ""}><td>${formatCampusTime(p.start)}</td><td><b>${p.title}</b><small>${note.charAt(0).toUpperCase()}${note.slice(1)}</small></td></tr>`;
    }).join("");
    const body = document.createElement("div");
    body.innerHTML = `<h2>Timetable</h2><p class="sub">${day.name} (${day.kanji}曜日), ${formatCampusTime(this.minute)}</p><table>${rows}</table>
      <div class="foot"><span>Homeroom: ${this.present} present, ${this.headbutts} headbutt${this.headbutts === 1 ? "" : "s"}</span><button type="button" class="btn">Danmaku Thesis Office</button></div>`;
    body.querySelector("button")!.addEventListener("click", () => { closeSheet(); onThesis(); });
    openSheet({ label: "Timetable", body, shutKey: "t" });
  }
}
