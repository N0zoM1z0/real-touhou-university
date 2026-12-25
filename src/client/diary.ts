/** What one has been up to today (`diary.ts`), kept in this browser. Aya prints it, and Komachi weighs it. */
import type { Deed, Diary } from "./mischief_text";
import { safeLocalGet, safeLocalSet } from "./stored";

const KEY = "rtu.diary";

export const today = (): string => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

export function readDiary(): Diary {
  const [day = "", list = ""] = safeLocalGet(KEY).split("|"), out: Diary = {};
  if (day !== today()) return out;
  for (const pair of list.split(",")) {
    const [k = "", v] = pair.split(":"), n = Math.floor(Number(v));
    if (/^[a-z]+$/.test(k) && n > 0) out[k as Deed] = Math.min(999, n);
  }
  return out;
}

export function writeDiary(day: string, diary: Diary): void {
  safeLocalSet(KEY, `${day}|${Object.entries(diary).map(([k, v]) => `${k}:${v}`).join(",")}`);
}

const LAST = "rtu.last";
const ears = new Set<(deed: Deed) => void>();

/** Whoever wants to hear about it at once. */
export const overhear = (ear: (deed: Deed) => void): void => void ears.add(ear);

/** The latest one, on whichever day that was. */
export const lastDeed = (): string => (/^[a-z]+$/.exec(safeLocalGet(LAST)) ?? [""])[0];

export function noted(deed: Deed): void {
  // What came of a promise is nothing to promise
  if (deed === "kept" || deed === "monk") return;
  safeLocalSet(LAST, deed);
  for (const ear of ears) ear(deed);
}

const KEPT = "rtu.kept";

/** What somebody gave up at New Year and did not take up again: the year, and what it said on the sash. */
export const kept = (from = safeLocalGet(KEPT)): Array<{ year: number; sash: string }> => from.split("|").flatMap((v) => {
  const m = /^(\d{4}):([\w ’'“”.]{3,60})$/.exec(v);
  return m ? [{ year: Number(m[1]), sash: m[2]! }] : [];
});

export function keep(year: number, sash: string): void {
  safeLocalSet(KEPT, [...kept().filter((k) => k.year !== year), { year, sash }].map((k) => `${k.year}:${k.sash}`).join("|"));
}
