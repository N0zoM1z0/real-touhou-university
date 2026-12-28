/**
 * The television outside Kourindou (`tv.ts`): the rules. A browser is only told of what is near it, so whoever watches
 * says where the set is looking, and is sent who is there: positions five times a second, everybody roughly every two.
 * Over whatever is looked at there is an eye, which everybody near is told of. Nothing that a player says is carried.
 *
 * One can also climb in. Whoever is inside is not drawn on anybody's campus, and is told of to everybody near, over and
 * over, so that nobody has to be told anything on arriving.
 */
import type { Body, CampusField } from "./field";
import { DISGUISE_BASE, type ToyAsk, type ToyKind } from "./toys";

export const TV_SET = { x: -6, y: -24 } as const;
export const TV_REACH = 1.7;
/** How far either way from where it looks the set is told of. */
export const SEE = { x: 11, y: 8 } as const;
/** Numbers for each body: who, what look, where (in sixteenths of a tile), and which way, plus 4 for one who plays. */
export const STRIDE = 5;
export const MOST_WATCHERS = 32;
const MOST_SENT = 120;
export const FRAME_MS = 200;
export const ROSTER_MS = 2000;
export const EYE_MS = 1000;
/** Nobody who is watching is this quiet. */
export const IDLE_MS = 5000;
export const KNOCK_REST_MS = 2000;
export const THROW_REST_MS = 1500;
export const THROW_REACH = 9;
export const WITHIN_MS = 400;
export const TAP_REACH = 1.8;
export const TAP_REST_MS = 1200;
export const WAVE_REST_MS = 1500;

export const enum Tv {
  /** Asked: the set is on, and looking at `x`, `y`. */
  Look = 1,
  /** Asked: it is off. */
  Off = 2,
  /** Told the watcher: who is near where they look. */
  Frame = 3,
  /** Told the watcher: everybody out of doors. */
  Roster = 4,
  /** Told whoever is near: `id` is looking at this spot. */
  Eye = 5,
  /** Asked: something at the eye of `to`. */
  Throw = 6,
  /** Told the watcher: `id` hit it. */
  Splat = 7,
  /** Asked, and told whoever is near: a knock on the sky. */
  Knock = 8,
  /** Told the watcher: what a resident said, in `list` as code points. */
  Heard = 9,
  /** Told the watcher: `id` has been up to something, the kind of it in `list`. */
  Saw = 10,
  /** Asked: climbing in, at the set, with it on. */
  In = 11,
  /** Asked: climbing out. Told whoever is near: `id` has. */
  Out = 12,
  /** Told whoever is near, over and over: `id` is in there. */
  Within = 13,
  /** Asked by one inside: a tap on the shoulder of `to`. Told whoever is near, at where they stand. */
  Tap = 14,
  /** Asked: a wave at the eye of `to`. Told whoever is near. */
  Wave = 15,
}

/** What anybody would want to be shown. Everything else is nobody's business, or nothing to look at. */
const MISCHIEF: ReadonlySet<ToyKind> = new Set<ToyKind>([
  "fly", "spell", "sig", "boo", "poof", "ice", "bump", "size", "giant", "ram", "sumo", "spud", "dig", "hitch", "horn", "bench", "jizo", "mochi", "bell",
  "coat", "toad", "ball", "head", "puff", "stilt", "ants", "smell", "root", "swap", "borrow", "shout", "quake", "carpet", "crow",
]);

export interface Seen {
  id: number;
  skin: number;
  x: number;
  y: number;
  dir: number;
  /** Somebody playing, and not a resident. */
  player: boolean;
  /** In the set, and so on no campus but its own. */
  within: boolean;
  /** Who is under the disguise, if they wear one. */
  under?: number;
}

export function pack(bodies: ReadonlyArray<Body>, players: ReadonlySet<number>, within: { has(id: number): boolean } = new Set<number>()): number[] {
  const out: number[] = [];
  for (const b of bodies) {
    const skin = b.skinIdx >= DISGUISE_BASE && b.under !== undefined ? b.skinIdx + 256 * (b.under + 1) : b.skinIdx;
    out.push(b.id, skin, Math.round(b.x * 16), Math.round(b.y * 16), (b.dir ?? 0) | (players.has(b.id) ? 4 : 0) | (within.has(b.id) ? 8 : 0));
  }
  return out;
}

export function unpack(list: ReadonlyArray<number>): Seen[] {
  const out: Seen[] = [];
  for (let i = 0; i + STRIDE <= list.length; i += STRIDE) {
    const skin = list[i + 1]!, how = list[i + 4]!;
    const s: Seen = { id: list[i]!, skin: skin & 255, x: list[i + 2]! / 16, y: list[i + 3]! / 16, dir: how & 3, player: (how & 4) !== 0, within: (how & 8) !== 0 };
    if (skin > 255) s.under = (skin >> 8) - 1;
    out.push(s);
  }
  return out;
}

export const letters = (text: string): number[] => [...text].slice(0, 120).map((c) => c.codePointAt(0)!);

interface Watch {
  x: number;
  y: number;
  asked: number;
  framed: number;
  rostered: number;
  eyed: number;
  knocked: number;
}

interface Within {
  told: number;
  tapped: number;
}

const onCampus = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n) && Math.abs(n) < 200;

export class Television {
  /** Hide and seek is on: nobody who plays is shown to anybody else. */
  shy: () => boolean = () => false;
  private readonly watching = new Map<number, Watch>();
  private readonly threw = new Map<number, number>();
  private readonly waved = new Map<number, number>();
  private readonly within = new Map<number, Within>();

  constructor(private readonly field: CampusField) {}

  get watchers(): number {
    return this.watching.size;
  }

  get insiders(): number {
    return this.within.size;
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const mine = this.watching.get(w.id);
    if (msg.a === Tv.Off) {
      this.watching.delete(w.id);
    } else if (msg.a === Tv.Look) {
      if (!onCampus(msg.x) || !onCampus(msg.y) || (!mine && this.watching.size >= MOST_WATCHERS)) return;
      if (mine) Object.assign(mine, { x: msg.x, y: msg.y, asked: now });
      else this.watching.set(w.id, { x: msg.x, y: msg.y, asked: now, framed: -Infinity, rostered: -Infinity, eyed: -Infinity, knocked: -Infinity });
    } else if (msg.a === Tv.Knock) {
      // Only on the glass of what one is looking at
      if (!mine || !onCampus(msg.x) || !onCampus(msg.y) || Math.abs(msg.x - mine.x) > SEE.x || Math.abs(msg.y - mine.y) > SEE.y || now - mine.knocked < KNOCK_REST_MS) return;
      mine.knocked = now;
      this.field.tell({ k: "tv", id: w.id, skin: w.skinIdx, x: msg.x, y: msg.y, a: Tv.Knock });
    } else if (msg.a === Tv.Throw) {
      const to = typeof msg.to === "number" ? msg.to : 0, eye = this.watching.get(to);
      if (!eye || Math.hypot(w.x - eye.x, w.y - eye.y) > THROW_REACH || now - (this.threw.get(w.id) ?? -Infinity) < THROW_REST_MS) return;
      this.threw.set(w.id, now);
      this.field.whisper(to, { k: "tv", id: w.id, skin: w.skinIdx, x: eye.x, y: eye.y, a: Tv.Splat });
    } else if (msg.a === Tv.Wave) {
      const to = typeof msg.to === "number" ? msg.to : 0, eye = this.watching.get(to);
      if (!eye || Math.hypot(w.x - eye.x, w.y - eye.y) > THROW_REACH || now - (this.waved.get(w.id) ?? -Infinity) < WAVE_REST_MS) return;
      this.waved.set(w.id, now);
      this.field.tell({ k: "tv", id: w.id, skin: w.skinIdx, x: w.x, y: w.y, a: Tv.Wave });
      this.news("wave", w, to);
    } else if (msg.a === Tv.In) {
      // Only through the big one, only with it on, and not to hide
      if (!mine || this.shy() || this.within.has(w.id) || Math.hypot(w.x - TV_SET.x, w.y - TV_SET.y) > TV_REACH + 0.5) return;
      this.within.set(w.id, { told: now, tapped: -Infinity });
      this.tell(w, Tv.Within);
      this.news("climb", w);
    } else if (msg.a === Tv.Out) {
      if (this.within.delete(w.id)) this.tell(w, Tv.Out);
    } else if (msg.a === Tv.Tap) {
      const me = this.within.get(w.id), to = typeof msg.to === "number" ? this.field.at(msg.to) : null;
      if (!me || !to || to.id === w.id || now - me.tapped < TAP_REST_MS || Math.hypot(to.x - w.x, to.y - w.y) > TAP_REACH) return;
      me.tapped = now;
      this.field.tell({ k: "tv", id: w.id, skin: w.skinIdx, x: to.x, y: to.y, a: Tv.Tap, to: to.id });
      this.news("tap", to);
    }
  }

  private tell(of: Body, a: Tv): void {
    this.field.tell({ k: "tv", id: of.id, skin: of.skinIdx, x: of.x, y: of.y, a });
  }

  /** Those inside stay there while they are out of doors, and nobody is hiding and seeking. */
  private keep(now: number): void {
    const out = new Map(this.field.players().map((p) => [p.id, p]));
    for (const [id, w] of this.within) {
      const p = out.get(id);
      if (!p || this.shy()) {
        this.within.delete(id);
        const gone = p ?? this.field.at(id);
        const ev = { k: "tv" as const, id, skin: gone?.skinIdx ?? 0, x: gone?.x ?? 0, y: gone?.y ?? 0, a: Tv.Out };
        this.field.whisper(id, ev);
        if (p) this.field.tell(ev);
      } else if (now - w.told >= WITHIN_MS) {
        w.told = now;
        this.tell(p, Tv.Within);
      }
    }
  }

  tick(now: number): void {
    if (this.within.size) this.keep(now);
    if (!this.watching.size) return;
    let all: Body[] | null = null, players: Set<number> | null = null;
    for (const [id, w] of this.watching) {
      if (now - w.asked > IDLE_MS) {
        this.watching.delete(id);
        continue;
      }
      if (now - w.framed < FRAME_MS) continue;
      w.framed = now;
      all ??= this.field.near(0, 0, 1000);
      players ??= new Set(this.field.players().map((p) => p.id));
      const hush = this.shy();
      const shown = hush ? all.filter((b) => b.id === id || !players!.has(b.id)) : all;
      const near = shown.filter((b) => Math.abs(b.x - w.x) <= SEE.x && Math.abs(b.y - w.y) <= SEE.y);
      this.field.whisper(id, { k: "tv", id, skin: 0, x: w.x, y: w.y, a: Tv.Frame, list: pack(near.slice(0, MOST_SENT), players, this.within) });
      if (now - w.rostered >= ROSTER_MS) {
        w.rostered = now;
        this.field.whisper(id, { k: "tv", id, skin: 0, x: w.x, y: w.y, a: Tv.Roster, list: pack(shown.slice(0, MOST_SENT), players, this.within) });
      }
      if (now - w.eyed >= EYE_MS) {
        w.eyed = now;
        this.field.tell({ k: "tv", id, skin: 0, x: w.x, y: w.y, a: Tv.Eye });
      }
    }
  }

  /** Somebody out there has used one of the toys. */
  saw(kind: ToyKind, by: Body): void {
    if (MISCHIEF.has(kind)) this.news(kind, by);
  }

  /** To every set that is on, or only to the one of `only`. */
  private news(what: string, by: Body, only?: number): void {
    if (this.shy()) return;
    for (const id of this.watching.keys()) if (only === undefined || id === only) this.field.whisper(id, { k: "tv", id: by.id, skin: by.skinIdx, x: by.x, y: by.y, a: Tv.Saw, list: letters(what) });
  }

  /** A resident has said something to another. */
  heard(who: number, x: number, y: number, text: string): void {
    for (const [id, w] of this.watching) {
      if (Math.abs(x - w.x) <= SEE.x && Math.abs(y - w.y) <= SEE.y) this.field.whisper(id, { k: "tv", id: who, skin: 0, x, y, a: Tv.Heard, list: letters(text) });
    }
  }

  left(id: number): void {
    this.watching.delete(id);
    this.threw.delete(id);
    this.waved.delete(id);
    this.within.delete(id);
  }

  emptied(): void {
    this.watching.clear();
    this.threw.clear();
    this.waved.clear();
    this.within.clear();
  }
}
