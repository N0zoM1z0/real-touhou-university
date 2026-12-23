/**
 * What time of year it is outside the window (`season.ts`). The campus has its own clock, but it shares its calendar with
 * everybody else: whoever runs the room looks at the date, and nobody has to be told twice.
 */
export const enum Season {
  None = 0,
  /** 31 December to 3 January. */
  NewYear = 1,
  /** 2 to 4 February, since it is not on the same day every year. */
  Setsubun = 2,
}

/** `month` counts from 1. */
export function seasonOn(month: number, day: number): Season {
  if ((month === 12 && day === 31) || (month === 1 && day <= 3)) return Season.NewYear;
  return month === 2 && day >= 2 && day <= 4 ? Season.Setsubun : Season.None;
}

let forced: Season | null = null;
let known = Season.None;
let lookAgainAt = -Infinity;

/** Solo mode only (`?date=12-31`), for looking at it in June. */
export function setSeasonDate(mmdd: string | null): boolean {
  const m = /^(\d{1,2})-(\d{1,2})$/.exec(mmdd ?? "");
  forced = m ? seasonOn(Number(m[1]), Number(m[2])) : null;
  return forced !== null;
}

/** By the calendar on this computer's wall. */
export function seasonNow(): Season {
  if (forced !== null) return forced;
  const now = Date.now();
  if (now >= lookAgainAt || now < lookAgainAt - 60_000) {
    lookAgainAt = now + 30_000;
    const d = new Date(now);
    known = seasonOn(d.getMonth() + 1, d.getDate());
  }
  return known;
}
