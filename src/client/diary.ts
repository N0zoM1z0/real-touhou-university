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
