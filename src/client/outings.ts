/**
 * Things to do around Eientei that come with their own rules (`outings.ts`): each is a module of its own, fetched when
 * somebody is near it, talks about it, or is seen doing it. `ToyBox` asks here and does not know which is which.
 */
import type { ToyEvent, ToyKind } from "../shared/toys";
import { stalkBy } from "../shared/whip";
import { FLUME, lunchAt } from "../shared/somen";
import { crocsOut, ROW_Y } from "../shared/wani";
import { CANDLES, darkEnough } from "../shared/courage";
import { BELL } from "../shared/bell";
import { nearMortar } from "../shared/mochi";
import { Season, seasonNow } from "../shared/season";
import { springAt } from "../shared/spring";
import type { DialogueOption } from "./dialogue";
import type { Solid } from "./strays";
import type { PartyLender } from "./toys_party";

/** Something lying over the whole campus, one picture for all of it. `rev` goes up when it has changed. */
export interface Floor {
  canvas: HTMLCanvasElement;
  rev: number;
  alpha: number;
}

export interface Outing {
  on(ev: ToyEvent, now: number): void;
  tick(now: number, outdoors: boolean): void;
  collect(now: number): void;
  label?(): string | null;
  /** The key was meant for us. */
  use?(now: number): boolean;
  slip?(now: number): string | null;
  /** We are in the middle of it. No bamboo shoots, please. */
  occupied?(): boolean;
  /** Feet stay where they are. */
  holds?(): boolean;
  /** This resident is busy with us, and not where they usually stand. */
  hides?(id: number): boolean;
  /** Somebody asked about it. */
  talk?(): void;
  /** Something to stand on where there is only water. */
  bears?(x: number, y: number): boolean;
  /** Something has hold of us, and our feet slide. */
  pulls?(): boolean;
  /** We have had a fright. */
  scare?(now: number, by: null): void;
  /** What is on the ground today. */
  floor?(now: number): Floor | null;
  readonly solids?: ReadonlyArray<Solid>;
}

export interface OutingLender extends PartyLender {
  /** Out loud, for everybody. */
  hail(text: string): void;
  soak(why: string): void;
  /** Is this water ice just now? */
  frozen(x: number, y: number): boolean;
  /** Off the ground, and down again. */
  float(id: number, ms: number, px: number): void;
  /** The clock has stopped, and everybody has something better to do. */
  busyNight(): boolean;
}

interface Entry {
  kinds: readonly ToyKind[];
  /** Worth fetching before anybody does anything? */
  near(x: number, y: number, clock: number): boolean;
  load(l: OutingLender): Promise<Outing>;
  /** Who knows about it, and what to ask them. */
  who?: string;
  prompt?: string;
  when?(l: OutingLender, clock: number): boolean;
}

const ENTRIES: readonly Entry[] = [
  { kinds: ["bend"], near: (x, y) => stalkBy(x, y) >= 0, load: (l) => import("./whip").then((m) => new m.Whip(l)) },
  { kinds: ["somen"], near: (x, y, clock) => lunchAt(clock) !== null && Math.hypot(x - 38, y - FLUME.y) < 26, load: (l) => import("./somen").then((m) => new m.Somen(l)) },
  {
    kinds: ["gift"], near: () => hasErrand(), load: (l) => import("./treasures").then((m) => new m.Treasures(l)),
    who: "kaguya", prompt: "About those five things you wanted",
  },
  { kinds: ["wani"], near: (x, y, clock) => crocsOut(clock) && Math.hypot(x + 12.5, y - ROW_Y) < 26, load: (l) => import("./wani").then((m) => new m.Wani(l)) },
  {
    kinds: ["nerve"], near: () => false, load: (l) => import("./courage").then((m) => new m.Courage(l)),
    who: "mokou", prompt: "I heard there is a test of courage",
    when: (l, clock) => l.host.room() === "outside" && darkEnough(clock) && !l.busyNight() && Math.hypot(l.host.me.x - CANDLES[0]!.x, l.host.me.y - CANDLES[0]!.y) < 12,
  },
  { kinds: ["bell"], near: (x, y) => seasonNow() === Season.NewYear || Math.hypot(x - BELL.x, y - BELL.y) < 9, load: (l) => import("./bell").then((m) => new m.Bell(l)) },
  { kinds: ["mochi"], near: (x, y) => nearMortar(x, y, 7), load: (l) => import("./mochi").then((m) => new m.StickyMochi(l)) },
  { kinds: ["spring"], near: (_x, _y, clock) => springAt(clock) !== null, load: (l) => import("./spring").then((m) => new m.SpringView(l)) },
];

/** Something of Kaguya's is still to be found. */
function hasErrand(): boolean {
  try {
    return localStorage.getItem("rtu.five") !== null;
  } catch {
    return false;
  }
}

/** "9 steps north-west". */
export function bearing(dx: number, dy: number): string {
  const ns = Math.abs(dy) > Math.abs(dx) * 0.45 ? (dy > 0 ? "north" : "south") : "";
  const ew = Math.abs(dx) > Math.abs(dy) * 0.45 ? (dx > 0 ? "east" : "west") : "";
  return `${Math.round(Math.hypot(dx, dy))} steps ${ns}${ns && ew ? "-" : ""}${ew}`;
}

const NONE: ReadonlyArray<Solid> = [];

export class Outings {
  private readonly up: Array<Outing | null> = ENTRIES.map(() => null);
  private readonly loading: Array<Promise<Outing | null> | null> = ENTRIES.map(() => null);
  private readonly all: Solid[] = [];

  constructor(private readonly l: OutingLender) {}

  private fetch(i: number): Promise<Outing | null> {
    return (this.loading[i] ??= ENTRIES[i]!.load(this.l).then((o) => (this.up[i] = o)).catch(() => (this.loading[i] = null)));
  }

  /** For whoever is being talked to. */
  ask(charId: string): DialogueOption | null {
    const i = ENTRIES.findIndex((e) => e.who === charId);
    const e = ENTRIES[i];
    if (!e || (e.when && !e.when(this.l, this.l.host.clockSec(performance.now())))) return null;
    return { prompt: e.prompt!, answer: "", onSelect: () => void this.fetch(i).then((o) => o?.talk?.()) };
  }

  bears(x: number, y: number): boolean {
    return this.up.some((o) => o?.bears?.(x, y));
  }

  pulls(): boolean {
    return this.up.some((o) => o?.pulls?.());
  }

  scare(now: number): void {
    for (const o of this.up) o?.scare?.(now, null);
  }

  /** False if it is nothing of ours. */
  on(ev: ToyEvent, now: number): boolean {
    const i = ENTRIES.findIndex((e) => e.kinds.includes(ev.k));
    if (i < 0) return false;
    const o = this.up[i];
    if (o) o.on(ev, now);
    else void this.fetch(i).then((late) => late?.on(ev, performance.now()));
    return true;
  }

  tick(now: number, outdoors: boolean): void {
    const { me } = this.l.host;
    const clock = this.l.host.clockSec(now);
    ENTRIES.forEach((e, i) => {
      const o = this.up[i];
      if (o) o.tick(now, outdoors);
      else if (outdoors && !this.loading[i] && e.near(me.x, me.y, clock)) void this.fetch(i);
    });
  }

  collect(now: number): void {
    for (const o of this.up) o?.collect(now);
  }

  label(): string | null {
    for (const o of this.up) {
      const s = o?.label?.();
      if (s) return s;
    }
    return null;
  }

  use(now: number): boolean {
    return this.up.some((o) => Boolean(o?.label?.()) && Boolean(o?.use?.(now)));
  }

  slip(now: number): string | null {
    for (const o of this.up) {
      const s = o?.slip?.(now);
      if (s) return s;
    }
    return null;
  }

  floor(now: number): Floor | null {
    for (const o of this.up) {
      const f = o?.floor?.(now);
      if (f) return f;
    }
    return null;
  }

  holds(): boolean {
    return this.up.some((o) => o?.holds?.());
  }

  occupied(): boolean {
    return this.up.some((o) => o?.occupied?.() || o?.holds?.());
  }

  hides(id: number): boolean {
    return id !== 0 && this.up.some((o) => o?.hides?.(id));
  }

  get solids(): ReadonlyArray<Solid> {
    let any = false;
    for (const o of this.up) if (o?.solids?.length) any = true;
    if (!any) return NONE;
    this.all.length = 0;
    for (const o of this.up) if (o?.solids) this.all.push(...o.solids);
    return this.all;
  }
}
