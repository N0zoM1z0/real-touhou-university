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
  /** 24 to 26 December by Greenwich, so that it is there for the whole of the 25th, whichever way round the world one is. */
  Christmas = 3,
  /** 30 December: not yet, but one can see it from here. */
  YearEnd = 4,
}

/** `month` counts from 1. */
export function seasonOn(month: number, day: number): Season {
  if ((month === 12 && day === 31) || (month === 1 && day <= 3)) return Season.NewYear;
  if (month === 12 && day === 30) return Season.YearEnd;
  if (month === 12 && day >= 24 && day <= 26) return Season.Christmas;
  return month === 2 && day >= 2 && day <= 4 ? Season.Setsubun : Season.None;
}

/** The feasts go by the calendar on this computer's wall, except Christmas, which is on the same nights for everybody. */
export function seasonAt(ms: number): Season {
  const d = new Date(ms);
  if (seasonOn(d.getUTCMonth() + 1, d.getUTCDate()) === Season.Christmas) return Season.Christmas;
  const here = seasonOn(d.getMonth() + 1, d.getDate());
  return here === Season.Christmas ? Season.None : here;
}

let forced: { month: number; day: number } | null = null;
let known = Season.None;
let lookAgainAt = -Infinity;

/** Solo mode only (`?date=12-31`), for looking at it in June. */
export function setSeasonDate(mmdd: string | null): boolean {
  const m = /^(\d{1,2})-(\d{1,2})$/.exec(mmdd ?? "");
  forced = m ? { month: Number(m[1]), day: Number(m[2]) } : null;
  return forced !== null;
}

/** What it says on the calendar on this wall. */
export function calendar(ms = Date.now()): { month: number; day: number } {
  const d = new Date(ms);
  return forced ?? { month: d.getMonth() + 1, day: d.getDate() };
}

export function seasonNow(): Season {
  if (forced !== null) return seasonOn(forced.month, forced.day);
  const now = Date.now();
  if (now >= lookAgainAt || now < lookAgainAt - 60_000) {
    lookAgainAt = now + 30_000;
    known = seasonAt(now);
  }
  return known;
}

/** For a server, which has visitors from everywhere: it is the New Year as long as it is the New Year for any of them. */
export function seasonAbroad(): Season {
  const now = Date.now(), here = seasonNow();
  if (here === Season.NewYear || here === Season.Christmas) return here;
  const on = [14, 0, -12].map((h) => new Date(now + h * 3_600_000)).map((d) => seasonOn(d.getUTCMonth() + 1, d.getUTCDate()));
  return on.includes(Season.NewYear) ? Season.NewYear : on.includes(Season.YearEnd) ? Season.YearEnd : here;
}
