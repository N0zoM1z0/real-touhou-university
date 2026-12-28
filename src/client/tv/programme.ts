/**
 * What is on (`programme.ts`): where Channel 1 points, and what Channel 2 does to the time. Pure, so that it can be
 * tested.
 */
import type { Seen } from "../../shared/tv";

export const enum Channel {
  Live = 0,
  Inside = 1,
  Nothing = 2,
  Outside = 3,
}
/** As the knob goes round. The last is not on it. */
export function turned(c: Channel): Channel {
  return c === Channel.Live ? Channel.Inside : c === Channel.Inside ? Channel.Nothing : Channel.Live;
}
/** Knocks on an empty channel before something answers. */
export const KNOCKS = 3;

/** How long it stays with somebody to whom nothing is happening. */
export const DWELL_MS = 9000;
/** How long something that has happened is still news. */
export const NEWS_MS = 5000;

export interface Happening {
  id: number;
  /** When it was heard of. */
  at: number;
  /** A line for the ticker, ready made. */
  line: string;
}

export interface Shot {
  id: number;
  /** Null: the set says what it likes about them. */
  line: string | null;
  since: number;
}

/**
 * Who it is on now. Whatever has just happened comes first; otherwise it stays `DWELL_MS`, and then goes on to the next,
 * every fifth one being whoever is watching.
 */
export function direct(now: number, roster: ReadonlyArray<Seen>, news: ReadonlyArray<Happening>, me: number, was: Shot | null, turn: number): Shot | null {
  const there = (id: number): boolean => roster.some((p) => p.id === id);
  for (let i = news.length - 1; i >= 0; i--) {
    const n = news[i]!;
    if (now - n.at < NEWS_MS && there(n.id)) {
      // Not away from something that has only just been put on
      if (was && was.id !== n.id && was.line && now - was.since < 2500) return was;
      return was?.id === n.id && was.line === n.line ? was : { id: n.id, line: n.line, since: now };
    }
  }
  if (was && there(was.id) && now - was.since < DWELL_MS) return was;
  if (turn % 5 === 4 && there(me)) return { id: me, line: null, since: now };
  const others = roster.filter((p) => p.id !== me).sort((a, b) => a.id - b.id);
  if (!others.length) return there(me) ? { id: me, line: null, since: now } : null;
  const after = others.find((p) => p.id > (was?.id ?? 0)) ?? others[0]!;
  return { id: after.id, line: null, since: now };
}

/** The next one along from `id`, by the number, either way. */
export function along(roster: ReadonlyArray<Seen>, id: number, by: 1 | -1): number {
  const ids = roster.map((p) => p.id).sort((a, b) => a - b);
  if (!ids.length) return id;
  const i = ids.indexOf(id);
  return ids[i < 0 ? (by > 0 ? 0 : ids.length - 1) : (i + by + ids.length) % ids.length]!;
}

export interface Stage {
  /** Late at night, by the campus clock. */
  late: boolean;
  /** Time has stopped, for everybody but one. */
  stopped: boolean;
  /** Everybody has turned to look at the glass. */
  stare: boolean;
}

export function stage(ms: number, minute: number): Stage {
  const late = minute >= 21 * 60 || minute < 5 * 60;
  const stare = late && ms % 29_000 > 25_500;
  return { late, stare, stopped: !stare && ms % 41_000 > 34_000 };
}
