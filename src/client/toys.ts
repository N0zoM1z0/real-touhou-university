/**
 * Toys (`toys.ts`): borrowing Kogasa's umbrella, wearing a leaf, standing on Okuu's vent, creeping up on Meiling, and
 * other people doing the same. State is here; both renderers draw what `collect` hands them.
 */
import type { TownGrid } from "../shared/grid";
import { Dir, type VehicleKind } from "../shared/protocol";
import {
  DISGUISE_BASE, DISGUISES, Flight, GEYSER_BLOW, GEYSER_WARNING, disguiseOf, flightShape, flightZ, geyserAt, lookSprite,
  type FlightShape, type ToyAsk, type ToyEvent,
} from "../shared/toys";
import type { DialogueOption } from "./dialogue";
import type { Whereabouts } from "../shared/houses";
import type { Deed } from "./mischief_text";
import { VENT } from "../shared/sweep";
import { napNow, napping } from "./habits";
import type { RemoteEntity } from "./net";
import { LEAP, MOON } from "../shared/moon";
import { HOUSE_KINDS, inHouse } from "../shared/household";
import { inMayohiga, MAT_KINDS } from "../shared/mats";
import { inNether } from "../shared/nether";
import { inShrine, SHRINE_KINDS } from "../shared/shrine";
import { inShop, SHOP_KINDS } from "../shared/bookshop";
import { MEZZANINE } from "../shared/halves";
import { LECTURE } from "../shared/late";
import { PRESSROOM } from "../shared/lead";
import { ROOFTOP } from "../shared/shout";
import { LIBRARY } from "../shared/choo";
import { WORKSHOP } from "../shared/claw";
import { LAB } from "../shared/heap";
import { DINER } from "../shared/pot";
import { KOURINDOU } from "../shared/price";
import { CLASSROOM_KINDS, inClassroom } from "../shared/terakoya";
import { inMansion, MANSION_KINDS } from "../shared/mansion";
import type { HouseLender, RoomView } from "./parts";
import { fakeMoonOn, longNight } from "../shared/imperishable";
import type { Grove } from "./grove";
import { Outings } from "./outings";
import { crocOn } from "../shared/wani";
import type { Imperishable } from "./imperishable";
import type { Moonwalk } from "./moonwalk";
import type { Trial } from "./trial";
import { playSfx } from "./sfx";
import { RoughToys } from "./toys_rough";
import { PartyToys } from "./toys_party";
import type { Brawl } from "./brawl";
import type { Pranks } from "./pranks";
import type { LiveBus } from "./bus";
import type { WorldEntityDef } from "./sprites";
import { squash } from "./squash";
import { shade as shadeOf, wording, wordSize } from "./shade";
import { seen as seenRide } from "./vehicles";
import type { FrostView } from "./frost";
import type { Solid, Strays } from "./strays";
import { JIZO, JIZO_REACH } from "../shared/strays";
import { Ride } from "../shared/rides";
import type { Riding } from "./riding";
import { nightAmount } from "../shared/campus_clock";
import type { SelfMoves, Signature, Stage } from "./signatures";
import { TAN, type SpriteBank, type SpriteRef } from "./sprites";
import type { Daylight } from "./weather";
import type { FlightReport, TransportController } from "./transport";
import type { Scenery } from "./tv/screen";

const HOP_MS = 560;
const HOP_PX = 26;
const BROLLY_MS = 1400;
const POOF_MS = 620;
export { VENT };
const GATE = { x: -33, y: 8 };
const LINE = { x: -32, y: -3 };
/** A step already begun may be finished after she looks up. */
const GRACE_SEC = 0.45;
/** How close to Mokou ice stops being ice. */
const WARMTH = 3.2;

/** A house of its own, fetched when somebody first walks in, or when there is news from it. */
class Wing {
  view: (RoomView & { on(ev: ToyEvent, now: number): void; tick(now: number, here: boolean): void }) | null = null;
  private loading = false;
  private readonly soon: ToyEvent[] = [];

  constructor(readonly kinds: ReadonlySet<string>, private readonly has: (room: string) => boolean, private readonly fetch: () => Promise<NonNullable<Wing["view"]>>) {}

  on(ev: ToyEvent | null, now: number): void {
    if (this.view) {
      if (ev) this.view.on(ev, now);
      return;
    }
    if (ev && this.soon.length < 160) this.soon.push(ev);
    if (this.loading) return;
    this.loading = true;
    void this.fetch().then((v) => {
      this.view = v;
      for (const e of this.soon.splice(0)) v.on(e, performance.now());
    }).catch(() => void (this.loading = false));
  }

  tick(now: number, room: string): void {
    const here = this.has(room);
    if (here && !this.view) this.on(null, now);
    this.view?.tick(now, here);
  }
}

const NETHER_KINDS: ReadonlySet<string> = new Set(["ghost", "tray", "trim", "sheet", "feast", "myon"]);

export interface ToyHost {
  readonly grid: TownGrid;
  readonly me: { x: number; y: number; dir: Dir; moving: boolean; chatText: string; chatUntil: number };
  myName(): string;
  readonly transport: TransportController;
  readonly skins: ReadonlyArray<{ id: string; name: string; sprite: string }>;
  entities(): Map<number, RemoteEntity>;
  clockSec(now: number): number;
  /** Outdoors with both feet on the ground, and nothing open. */
  free(): boolean;
  /** Something else is carrying us about: a bus, a boat, the catapult. */
  carried(): boolean;
  onFoot(): boolean;
  /** Off any ride and seat. */
  settle(): void;
  send(ask: ToyAsk): void;
  /** Wear this look, for everybody. -1 is one's own face. */
  wear(look: number): void;
  toast(text: string, ms?: number): void;
  say(text: string, ms?: number): void;
  dialogue(speaker: string, text: string, options: DialogueOption[]): void;
  fireworks(x: number, y: number, style: number): void;
  shake(px: number, ms: number): void;
  button(label: string | null, toy: boolean, ready: boolean): void;
  /** Whose nature we have. */
  mySkin(): number;
  isFree(x: number, y: number): boolean;
  stopTime(): void;
  hurry(ms: number, label: string): void;
  /** Name of the nearest thing with a name. */
  thing(): string | null;
  clockText(): string;
  myId(): number;
  minute(): number;
  day(): number;
  tileCode(x: number, y: number): string;
  /** Which way the keys or arrow buttons point, even while standing still. */
  intent(): { x: number; y: number };
  nameOf(id: number): string | null;
  places(): Iterable<{ name: string; x: number; y: number }>;
  namedThings(): Iterable<{ x: number; y: number }>;
  /** Eyes shut, or open again. */
  blind(on: boolean): void;
  /** A slip of paper at the foot of the screen, for as long as it matters. */
  slip(text: string | null, alarm?: boolean): void;
  /** The campus out of doors as it stands: for the television. */
  scenery(): Scenery;
  /** Lean over Alice's table. */
  tabletop(): void;
  /** These have left their places. */
  away(benches: number[], jizo: number[]): void;
  seatedAt(x: number, y: number): boolean;
  /** Into the water and out on the bank. */
  /** These things on the campus were never there, as far as `who` is concerned. Null: they are again. */
  vanish(who: string, ids: ReadonlySet<string> | null): void;
  /** House `i` (`shared/houses.ts`) stands here now, walls, door and all. Null: it is on its feet. */
  house(i: number, at: { x: number; y: number } | null): void;
  houses(): Whereabouts;
  /** In by its door, wherever that is. */
  enter(i: number): void;
  /** Everything on wheels stands still, for us alone. */
  still(on: boolean): void;
  /** The same for everybody, for as long as it takes. People walk about in it. */
  halt(on: boolean): void;
  /** Not a note of music, until further notice. */
  hush(on: boolean): void;
  /** We are somewhere else, and it took no time. False if there is nowhere to stand. */
  elsewhere(x: number, y: number): boolean;
  /** Are buildings as deep as they are wide, just now? */
  deep(): boolean;
  /** The sky has its own idea of the time (null: no longer). */
  sky(minute: number | null): void;
  things(): ReadonlyArray<WorldEntityDef>;
  buses(): ReadonlyArray<LiveBus>;
  /** Which bus we are on, or -1. */
  onBus(): number;
  soak(why: string): void;
  /** Which room, or "outside". */
  room(): string;
  /** Out by the way marked `id`. */
  door(id: string): void;
  shove(dx: number, dy: number): void;
  /** Quietly up or down by some tiles, where it all looks the same. */
  climb(dy: number): void;
  /** Drawn along, a little every frame. `towed`: so fast that there is nothing to do but slide. */
  tug(dvx: number, dvy: number, towed: boolean): void;
  /** Exactly that fast, for this frame. For rooms that are `deaf`. */
  drift(vx: number, vy: number): void;
  /** The clock on the wall, stopped at this. */
  stopClock(text: string | null): void;
  /** Out loud, for everybody. */
  hail(text: string): void;
  /** Rings in the air, as from a bell. */
  waves(x: number, y: number): void;
  /** One for the album. `wide`: from this much further back. */
  photo(title: string, line: string, wide?: number): void;
  /** Something Aya will want to know about. */
  note(deed: Deed): void;
  /** Where the campus is, in tiles. */
  land(): { x: number; y: number; w: number; h: number } | null;
  /** Something has gone by under this spot. Buses and rabbits mind. */
  bump(x: number, y: number): void;
  /** The picture on its head, or on its feet again. */
  tip(on: boolean): void;
  /** It is day round here, and only here. Null: it is whatever it is. */
  daylight(at: Daylight | null): void;
  /** Snow, or whatever it was before. */
  weather(snow: boolean): void;
}

interface Aloft {
  id: number;
  skin: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  at: number;
  shape: FlightShape;
  style: number;
}

/** One picture for a renderer to put into the world. Reused from frame to frame. */
export interface Billboard {
  ref: SpriteRef | null;
  /** Set for a person: the sheet to take a frame from. */
  sheet: string;
  x: number;
  y: number;
  /** Centre, in pixels above the ground. */
  z: number;
  w: number;
  h: number;
  rot: number;
  alpha: number;
  /** Which way a flyer is going, in screen radians, or `STANDING`. */
  heading: number;
  dir: Dir;
  moving: boolean;
}

/** On their feet: a copy of somebody rather than somebody in the air. */
export const STANDING = 99;

type Lines = typeof import("./toy_lines");
type Cast = Readonly<Record<string, Signature>>;
const MAX_BOARDS = 380;
const MAX_FX = 24;
const NOTHING: ReadonlyArray<Solid> = [];

let puffRef: SpriteRef | null = null;
let jetRef: SpriteRef | null = null;

export function pixelArt(w: number, h: number, draw: (box: (x: number, y: number, w: number, h: number, c: string) => void) => void): SpriteRef {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  draw((x, y, bw, bh, col) => {
    g.fillStyle = col;
    g.fillRect(x, y, bw, bh);
  });
  return { img: c, sx: 0, sy: 0, w, h };
}

function puff(): SpriteRef {
  return (puffRef ??= pixelArt(16, 14, (box) => {
    box(4, 1, 7, 12, "#d9d3e6");
    box(1, 4, 14, 7, "#d9d3e6");
    box(2, 3, 11, 8, "#f4f0fa");
    box(4, 2, 6, 10, "#f4f0fa");
    box(4, 4, 5, 3, "#ffffff");
  }));
}

function jet(): SpriteRef {
  return (jetRef ??= pixelArt(18, 32, (box) => {
    box(2, 0, 14, 32, "#8fd0ee");
    box(4, 0, 10, 32, "#c6ecfa");
    box(7, 0, 4, 32, "#ffffff");
    for (let y = 0; y < 32; y += 8) {
      box(0, y + 2, 3, 4, "#8fd0ee");
      box(15, y + 5, 3, 4, "#8fd0ee");
      box(5, y, 2, 5, "#ffffff");
      box(12, y + 4, 2, 4, "#e6f8ff");
    }
  }));
}

export class ToyBox {
  /** Kogasa's umbrella is with us. */
  umbrella = false;
  /** Index into the looks, or -1. */
  look = -1;
  private readonly hops = new Map<number, number>();
  private readonly brollies = new Map<number, number>();
  private readonly aloft: Aloft[] = [];
  private readonly poofs: Array<{ x: number; y: number; at: number }> = [];
  private readonly boards: Billboard[] = [];
  private boardCount = 0;
  private lines: Lines | null = null;
  private cast: Cast | null = null;
  private castLoading: Promise<Cast> | null = null;
  private sprites: SpriteBank | null = null;
  private myX = 0;
  private myY = 0;
  private readonly fx: Array<{ at: number; ms: number; draw: Parameters<Stage["fx"]>[1] }> = [];
  private readonly fades = new Map<number, { until: number; alpha: number }>();
  private readonly floats = new Map<number, { at: number; ms: number; px: number }>();
  private readonly spins = new Map<number, number>();
  private readyAt = 0;
  private lastBlow = -1;
  private lastWarn = -1;
  private lastBooAt = -Infinity;
  private lastButton: string | null = null;
  private lastSlip: string | null = null;
  private blinded = false;
  private noticeAt = 0;
  private stillSince = 0;
  private readonly noticed = new Set<number>();
  private creep: { since: number; tries: number; awake: boolean } | null = null;

  readonly rough: RoughToys;
  readonly party: PartyToys;
  readonly outings: Outings;
  /** Sumo and the hot potato, once there has been any. */
  brawl: Brawl | null = null;
  private readonly brawlSoon: ToyEvent[] = [];
  private pranks: Pranks | null = null;
  private readonly pranksSoon: ToyEvent[] = [];
  /** Misty Lake, if it has been frozen, or somebody is working on it. */
  frost: FrostView | null = null;
  private readonly frostSoon: ToyEvent[] = [];
  private strays: Strays | null = null;
  private readonly straysSoon: ToyEvent[] = [];
  /** Under something heavy: since when, and how flat. */
  private readonly squashed = new Map<number, { at: number; how: number }>();
  private readonly lender: ConstructorParameters<typeof PartyToys>[0];
  /** Set once the campus is up; both renderers read its pictures through us. */
  riding: Riding | null = null;
  /** Lanterns people are carrying, for the glow. */
  readonly lights: Array<{ x: number; y: number; z: number; r: number; a: number }> = [];
  lightCount = 0;

  constructor(private readonly host: ToyHost) {
    const lender = {
      host,
      hop: (id: number, now: number) => this.hop(id, now),
      react: (x: number, y: number, radius: number, max: number, lines: readonly string[], now: number) => this.react(x, y, 0, radius, max, lines, true, now, Math.floor(now / 1000)),
      addFx: (ms: number, now: number, draw: Parameters<Stage["fx"]>[1]) => this.addFx(ms, now, draw),
      art: pixelArt,
      board: (ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, rot?: number, alpha?: number) => this.board(ref, "", x, y, z, w, h, rot, alpha),
      person: (sheet: string, x: number, y: number, dir: Dir) => this.standing(sheet, x, y, 0, dir),
      standing: (sheet: string, x: number, y: number, z: number, dir: Dir, k: number, moving: boolean, rot = 0) => this.standing(sheet, x, y, z, dir, k, moving, rot),
      light: (x: number, y: number, z: number) => this.light(x, y, z, 34, 0.44),
      sizeOf: (id: number, now: number) => this.sizeOf(id, now),
      disguised: () => this.look >= 0,
      leafOff: () => this.wear(-1, performance.now()),
      sprite: (path: string) => this.sprites?.get(path) ?? null,
      where: (id: number) => this.where(id),
      ice: (x: number, y: number) => this.ice(x, y),
    };
    this.lender = lender;
    this.rough = new RoughToys(lender);
    this.party = new PartyToys(lender);
    this.outings = new Outings({ ...lender, hail: (text) => host.hail(text), soak: (why) => host.soak(why), frozen: (x, y) => this.slick(x, y), busyNight: () => this.busyNight, float: (id, ms, px) => void this.floats.set(id, { at: performance.now(), ms, px }), riding: () => this.riding, celebrate: () => this.celebrate(),
      shade: (who, x, y, z, dir, moving, bow) => this.shade(who, x, y, z, dir, moving, 0, 0, bow),
      words: (text, x, y, z) => this.words(text, x, y, z),
      signs: (id, skin, x, y, a) => this.perform(id, skin, x, y, a, performance.now()),
      px: (id) => this.floating(id, performance.now()) + this.jumpPx(id, performance.now()),
      facing: (id, dir) => this.dirOf(id, dir, performance.now()),
      jizo: (i) => this.strays?.whereabouts(i) ?? { ...JIZO[i]!, z: 0 },
      jolt: () => this.outings.scare(performance.now()),
      dread: (at) => this.pranks?.coming(at) ?? null,
      clothe: (key, sheet) => this.sprites?.lend(key, sheet),
      units: (at) => this.outings.units(at),
      scenery: () => host.scenery(),
      open: (k) => this.outings.open(k),
      drawn: () => ({ list: this.boards, count: this.boardCount }),
      ails: (id) => this.outings.ails(id),
      strike: (id, how, of) => {
        const at = performance.now();
        if (how < 1) this.squashed.set(id, { at, how });
        this.fright(id, at, of);
      },
    });
  }

  private light(x: number, y: number, z: number, r: number, a: number): void {
    const l = (this.lights[this.lightCount++] ??= { x: 0, y: 0, z: 0, r: 0, a: 0 });
    l.x = x;
    l.y = y;
    l.z = z;
    l.r = r;
    l.a = a;
  }

  private where(id: number): { x: number; y: number; z: number } | null {
    const away = this.outings.adrift(id, performance.now());
    if (away) return away;
    if (id === 0) return { x: this.myX, y: this.myY, z: this.host.transport.flightZ };
    const f = this.aloft.find((a) => a.id === id);
    if (f) {
      const u = Math.max(0, Math.min(1, (performance.now() - f.at) / f.shape.durMs));
      return { x: f.x + (f.tx - f.x) * u, y: f.y + (f.ty - f.y) * u, z: flightZ(f.shape, u) };
    }
    const e = this.host.entities().get(id);
    return e ? { x: e.x, y: e.y, z: 0 } : null;
  }

  /** Somebody who is not here, feet at `z`, with their name over them. `bow` runs from 0 to 1. */
  shade(who: { name: string; skin: number }, x: number, y: number, z: number, dir: Dir, moving: boolean, ride: VehicleKind = 0, kit = 0, bow = 0): void {
    const now = performance.now();
    const s = this.sprites && shadeOf(this.sprites, lookSprite(this.host.skins, who.skin), dir, moving && ride === 0 ? (Math.floor(now / 160) & 1 ? 2 : 0) : 1, seenRide(ride, who.skin, now, kit));
    if (!s) return;
    const side = dir === Dir.Left ? -1 : dir === Dir.Right ? 1 : 0;
    // Sideways it is a bow. To the front it is somebody getting shorter, politely
    const low = side ? 0 : bow * 0.22;
    this.board(s.ref, "", x + side * bow * 0.18, y, z + s.z * (1 - low) - side * side * bow * 4, s.w, s.h * (1 - low), side * bow * 0.7, 0.82);
    const plate = wording(who.name, false), size = wordSize(plate);
    this.board(plate, "", x, y, z + 44 + (ride ? 8 : 0) - bow * 8, size.w, size.h, 0, 0.9);
  }

  private words(text: string, x: number, y: number, z: number): void {
    const ref = wording(text, true), size = wordSize(ref);
    this.board(ref, "", x, y, z + size.h / 2, size.w, size.h);
  }

  /** Rooted to the spot, whatever the keys say. */
  holdsStill(): boolean {
    return this.rough.frozen.has(0) || this.party.blind || (this.grove?.aloft ?? false) || this.outings.holds();
  }

  sizeOf(id: number, now: number): number {
    return this.rough.sizeOf(id, now) * (this.room?.size?.(id, now) ?? 1);
  }

  /** Short legs take longer about it, and so do old ones. */
  pace(now: number): number {
    if (this.host.room() === "outside") return this.outings.gait();
    return (this.room?.size?.(0, now) ?? 1) ** 0.55 * (this.room?.pace?.() ?? 1);
  }

  private addFx(ms: number, now: number, draw: Parameters<Stage["fx"]>[1]): void {
    if (this.fx.length >= MAX_FX) this.fx.shift();
    this.fx.push({ at: now, ms, draw });
  }

  private react(x: number, y: number, self: number, radius: number, max: number, lines: readonly string[], hop: boolean, now: number, seed: number): void {
    let n = 0;
    for (const e of this.host.entities().values()) {
      if (n >= max) break;
      if (!e.isNpc || e.sitting || e.talking || e.id === self || Math.hypot(e.x - x, e.y - y) > radius) continue;
      n++;
      if (hop) this.hops.set(e.id, now + n * 60);
      if (now < e.chatUntil && e.chatText) continue;
      e.chatText = lines[(seed + e.id) % lines.length]!;
      e.chatUntil = now + 3200 + n * 200;
    }
  }

  private withLines(fn: (l: Lines) => void): void {
    if (this.lines) return fn(this.lines);
    void import("./toy_lines").then((l) => fn((this.lines = l))).catch(() => {});
  }

  private onBrawl(ev: ToyEvent, now: number): void {
    if (this.brawl) {
      if (ev.k === "sumo") this.brawl.onSumo(ev, now);
      else this.brawl.onSpud(ev, now);
      return;
    }
    this.brawlSoon.push(ev);
    if (this.brawlSoon.length > 1) return;
    void import("./brawl").then((m) => {
      this.brawl = new m.Brawl(this.lender);
      for (const e of this.brawlSoon.splice(0)) this.onBrawl(e, performance.now());
    }).catch(() => void this.brawlSoon.splice(0));
  }

  private onPrank(ev: ToyEvent, now: number): void {
    if (this.pranks) return this.pranks.on(ev, now);
    this.pranksSoon.push(ev);
    if (this.pranksSoon.length > 1) return;
    void import("./pranks").then((m) => {
      this.pranks = new m.Pranks({ ...this.lender, squash: (id, at, how) => void this.squashed.set(id, { at, how }), fright: (id, at, of) => this.fright(id, at, of), spared: (at, id) => this.outings.spared(at, id) });
      for (const e of this.pranksSoon.splice(0)) this.onPrank(e, performance.now());
    }).catch(() => void this.pranksSoon.splice(0));
  }

  private onStray(ev: ToyEvent, now: number): void {
    if (this.strays) return this.strays.on(ev, now);
    this.straysSoon.push(ev);
    if (this.straysSoon.length > 1) return;
    void import("./strays").then((m) => {
      const { host } = this;
      this.strays = new m.Strays({ ...this.lender, away: (b, j) => host.away(b, j), seatedAt: (x, y) => host.seatedAt(x, y), climb: (id) => {
        host.settle();
        this.riding?.takeHold(id, performance.now());
      } });
      if (this.riding) this.riding.strays = this.strays;
      for (const e of this.straysSoon.splice(0)) this.onStray(e, performance.now());
    }).catch(() => void this.straysSoon.splice(0));
  }

  private onFrost(ev: ToyEvent | null, now: number): void {
    if (this.frost) {
      if (ev) this.frost.on(ev, now);
      return;
    }
    if (ev) this.frostSoon.push(ev);
    if (this.frostLoading) return;
    this.frostLoading = true;
    void import("./frost").then((m) => {
      const { host } = this;
      this.frost = new m.FrostView({ ...this.lender, soak: (why) => host.soak(why), onIce: () => host.grid.isWater(host.me.x, host.me.y) && !host.grid.isWalkable(host.me.x, host.me.y) && !host.transport.isActive() });
      for (const e of this.frostSoon.splice(0)) this.onFrost(e, performance.now());
    }).catch(() => void (this.frostLoading = false));
  }
  private frostLoading = false;

  // ── Eirin's trial, and the moon ──

  private trial: Trial | null = null;
  private trialLoading: Promise<Trial | null> | null = null;
  private loadTrial(): Promise<Trial | null> {
    return (this.trialLoading ??= import("./trial").then((m) => (this.trial = new m.Trial({ ...this.lender, lift: (id, now) => (id === 0 ? 0 : this.hopPx(id, now)) }))).catch(() => (this.trialLoading = null)));
  }

  /** For Eirin. */
  volunteer(charId: string): DialogueOption | null {
    if (charId !== "eirin") return null;
    void this.loadTrial();
    return {
      prompt: "I am here for the trial",
      answer: "",
      onSelect: () => void this.loadTrial().then((t) => t && this.host.dialogue("Eirin Yagokoro (八意 永琳)", "Four beakers, no labels. “That is what makes it science. Pick one.”", t.options())),
    };
  }

  private moon: Moonwalk | null = null;
  private moonLoading = false;
  private get onMoon(): boolean {
    return this.host.room() === MOON;
  }
  private landOnMoon(): void {
    if (this.moon || this.moonLoading) return;
    this.moonLoading = true;
    void import("./moonwalk").then((m) => void (this.moon = new m.Moonwalk({ ...this.lender, shove: (dx, dy) => this.host.shove(dx, dy) }))).catch(() => {}).finally(() => (this.moonLoading = false));
  }

  // ── Houses that play along ──

  private readonly wings: readonly Wing[] = [
    new Wing(NETHER_KINDS, inNether, () => import("./nether").then((m) => new m.NetherView(this.houseLender))),
    new Wing(HOUSE_KINDS, inHouse, () => import("./house").then((m) => m.open(this.houseLender))),
    new Wing(MAT_KINDS, inMayohiga, () => import("./mayohiga").then((m) => m.open(this.houseLender))),
    new Wing(MANSION_KINDS, inMansion, () => import("./mansion").then((m) => m.open(this.houseLender))),
    new Wing(SHRINE_KINDS, inShrine, () => import("./shrine").then((m) => m.open(this.houseLender))),
    new Wing(CLASSROOM_KINDS, inClassroom, () => import("./terakoya").then((m) => m.open(this.houseLender))),
    new Wing(new Set(["lead"]), (r) => r === PRESSROOM, () => import("./lead").then((m) => m.open(this.houseLender))),
    new Wing(new Set(["half"]), (r) => r === MEZZANINE, () => import("./halves").then((m) => m.open(this.houseLender))),
    new Wing(new Set(["ahem"]), (r) => r === ROOFTOP, () => import("./rooftop").then((m) => m.open(this.houseLender))),
    new Wing(new Set(["late"]), (r) => r === LECTURE, () => import("./late").then((m) => m.open(this.houseLender))),
    new Wing(new Set(["heap"]), (r) => r === LAB, () => import("./heap").then((m) => m.open(this.houseLender))),
    new Wing(new Set(["pot"]), (r) => r === DINER, () => import("./pot").then((m) => m.open(this.houseLender))),
    new Wing(new Set(["claw"]), (r) => r === WORKSHOP, () => import("./claw").then((m) => m.open(this.houseLender))),
    new Wing(new Set(["choo"]), (r) => r === LIBRARY, () => import("./choo").then((m) => m.open(this.houseLender))),
    new Wing(new Set(["price"]), (r) => r === KOURINDOU, () => import("./price").then((m) => m.open(this.houseLender))),
    new Wing(SHOP_KINDS, inShop, () => import("./bookshop").then((m) => m.open(this.houseLender))),
  ];

  private get houseLender(): HouseLender {
    return {
      ...this.lender,
      spin: (id, until) => void this.spins.set(id, until),
      shade: (who, x, y, z, dir, moving) => this.shade(who, x, y, z, dir, moving),
      words: (text, x, y, z) => this.words(text, x, y, z),
      door: (id) => this.host.door(id),
    };
  }

  /** The room we are in, if it is one of those that play along. */
  get room(): RoomView | null {
    for (const w of this.wings) if (w.view?.inside) return w.view;
    return null;
  }

  // ── The night that does not end ──

  private long: Imperishable | null = null;
  private longLoading = false;
  /** Not the moment for a ghost story. */
  get busyNight(): boolean {
    return this.long?.active ?? false;
  }
  private readonly longSoon: ToyEvent[] = [];
  private onLong(ev: ToyEvent | null, now: number): void {
    if (this.long) {
      if (ev) this.long.on(ev, now);
      return;
    }
    if (ev) this.longSoon.push(ev);
    if (this.longLoading) return;
    this.longLoading = true;
    void import("./imperishable").then((m) => {
      this.long = new m.Imperishable(this.lender, { stop: (t) => this.host.stopClock(t), hail: (t) => this.host.hail(t) });
      for (const e of this.longSoon.splice(0)) this.long.on(e, performance.now());
    }).catch(() => void (this.longLoading = false));
  }

  // ── The bamboo ──

  private grove: Grove | null = null;
  private groveLoading = false;
  private readonly groveSoon: ToyEvent[] = [];
  private onGrove(ev: ToyEvent | null, now: number): void {
    if (this.grove) {
      if (ev) this.grove.on(ev, now);
      return;
    }
    if (ev && this.groveSoon.length < 32) this.groveSoon.push(ev);
    if (this.groveLoading) return;
    this.groveLoading = true;
    void import("./grove").then((m) => {
      this.grove = new m.Grove(this.lender);
      for (const e of this.groveSoon.splice(0)) this.grove.on(e, performance.now());
    }).catch(() => void (this.groveLoading = false));
  }

  /** Water that will hold somebody up, just now. */
  ice(x: number, y: number): boolean {
    return this.slick(x, y) || this.outings.bears(x, y);
  }

  /** The slippery kind. */
  slick(x: number, y: number): boolean {
    return this.frost !== null && this.frost.covers(x, y, performance.now());
  }

  /** For Cirno. Stays in the conversation, since once is not going to be enough. */
  praise(charId: string): DialogueOption | null {
    if (charId !== "cirno" || this.host.room() !== "outside") return null;
    this.onFrost(null, 0);
    const box = this;
    return {
      prompt: "You're the strongest!",
      get answer() {
        return box.frost?.next ?? "Cirno: “I KNOW!”";
      },
      onChosen: () => void window.setTimeout(() => this.host.send({ k: "praise", x: this.host.me.x, y: this.host.me.y }), 0),
    };
  }

  /** Things of ours that people can stand in front of. */
  get solids(): ReadonlyArray<Solid> {
    const { room } = this;
    if (room) return room.solids;
    const strays = this.strays?.solids ?? NOTHING;
    const ours = this.outings.solids;
    return ours.length === 0 ? strays : strays.length === 0 ? ours : [...strays, ...ours];
  }

  celebrate(): void {
    this.outings.open("cheer");
  }

  /** The sheet that goes with it. Some of them have aged, and some are browner. */
  sheetOf(id: number, skin: number): string {
    const sheet = this.outings.guise(id, lookSprite(this.host.skins, id === 0 ? skin : this.skinOf(id, skin)));
    return sheet.startsWith("characters/") && this.outings.tans(id) ? sheet + TAN : sheet;
  }

  /** The look they have on, which is not always the one they came in. */
  skinOf(id: number, skin: number): number {
    return skin >= DISGUISE_BASE ? skin : (this.outings.wears(id) ?? skin);
  }

  /** Where our head is, if that is somewhere else. */
  eyes(now: number): { x: number; y: number } | null {
    return this.outings.gaze(now);
  }

  /** How tall somebody is just now: 1 is as usual. */
  flat(id: number, now: number): number {
    const k = this.riding?.giant?.flat(id, now) ?? 1;
    const s = this.squashed.size > 0 ? this.squashed.get(id) : undefined;
    if (!s) return k;
    const sec = (now - s.at) / 1000;
    const stay = s.how < 0.3 ? 1.1 : 0.25;
    if (sec > stay + 0.6) this.squashed.delete(id);
    return Math.min(k, squash(sec, s.how, stay));
  }

  /** What our feet are doing, if it is not ordinary walking. */
  footing(): number {
    if (this.brawl?.wrestling || this.outings.pulls()) return Ride.Feet;
    const { grid, me } = this.host;
    // Onto a crocodile, or off one
    for (let dx = -1; dx <= 1; dx++) if (this.outings.bears(me.x + dx, me.y) || crocOn(me.x + dx, me.y) >= 0) return Ride.Feet;
    if (!this.frost?.frozen(performance.now())) return 0;
    // From the last step on the bank, too
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) if (grid.isWater(me.x + dx, me.y + dy)) return Ride.Feet;
    return 0;
  }

  // ── From other people ──

  onEvent(ev: ToyEvent, now: number): void {
    if (this.outings.on(ev, now)) return;
    for (const w of this.wings) if (w.kinds.has(ev.k)) return w.on(ev, now);
    switch (ev.k) {
      case "fly": {
        if (ev.tx === undefined || ev.ty === undefined) return;
        const i = this.aloft.findIndex((f) => f.id === ev.id);
        if (i >= 0) this.aloft.splice(i, 1);
        if (this.aloft.length >= 12) this.aloft.shift();
        const shape = flightShape(ev.a ?? 0, Math.hypot(ev.tx - ev.x, ev.ty - ev.y));
        if (((ev.a ?? 0) & 15) === Flight.Fist) this.riding?.giant?.punch(now);
        this.aloft.push({ id: ev.id, skin: ev.skin, x: ev.x, y: ev.y, tx: ev.tx, ty: ev.ty, at: now, shape, style: (ev.a ?? 0) & 15 });
        break;
      }
      case "hop":
        if (ev.a === LEAP) this.moon?.on(ev, now);
        else this.hops.set(ev.id, now);
        break;
      case "spell":
        this.host.fireworks(ev.x, ev.y, ev.a ?? 0);
        break;
      case "poof":
        this.poof(ev.x, ev.y, now);
        break;
      case "sig":
        this.perform(ev.id, this.skinOf(ev.id, ev.skin), ev.x, ev.y, ev.a ?? 0, now);
        break;
      case "seek":
        this.party.onSeek(ev.a ?? 0, ev.id, ev.skin, ev.x, ev.y, now);
        break;
      case "hitch":
        this.riding?.onHitch(ev, now);
        break;
      case "horn":
        this.riding?.onHorn(ev, now);
        break;
      case "giant":
        this.riding?.onGiant(ev, now);
        break;
      case "sumo":
      case "spud":
        this.onBrawl(ev, now);
        break;
      case "praise":
        this.onFrost(ev, now);
        break;
      case "hour":
        this.onLong(ev, now);
        break;
      case "dose":
        void this.loadTrial().then((t) => t?.on(ev, performance.now()));
        break;
      case "shoot":
      case "husk":
      case "lob":
        this.onGrove(ev, now);
        break;
      case "bench":
      case "jizo":
        this.onStray(ev, now);
        break;
      case "basin":
      case "poke":
        this.onPrank(ev, now);
        break;
      case "ram":
        if (ev.to === this.host.myId() && this.outings.spared(now)) break;
        this.riding?.scrum.onRam(ev, now);
        break;
      case "crash":
        this.riding?.onCrash(ev);
        break;
      case "tag":
        this.party.onTag(ev.id, ev.to ?? 0, now);
        break;
      case "ice":
        this.rough.onIce(ev.id, ev.a === 1, ev.x, ev.y, now);
        break;
      case "bump":
        if (ev.to === this.host.myId()) this.rough.onBump((ev.a ?? 0) & 3, now);
        break;
      case "size":
        this.rough.setSize(ev.id, ev.a ?? 0, now);
        break;
      case "dig":
        this.rough.onDig(ev.a === 1, ev.x, ev.y, now);
        break;
      case "fell":
        this.rough.onFell(ev.id, ev.to ?? 0, ev.x, ev.y, now);
        break;
      case "boo":
        this.brollies.set(ev.id, now);
        if (ev.to) this.startle(ev.to, now);
        break;
    }
  }

  /** `id` 0 is us. */
  hop(id: number, now: number): void {
    this.hops.set(id, now);
  }

  hopPx(id: number, now: number): number {
    return this.jumpPx(id, now) + (this.grove?.z(id, now) ?? 0) + (this.moon?.z(id, now) ?? 0) + (this.room?.z(id, now) ?? 0) + this.lifted(id, now);
  }

  /** Off the ground by somebody else's doing. */
  lifted(id: number, now: number): number {
    return this.outings.z(id, now) + this.floating(id, now);
  }

  private floating(id: number, now: number): number {
    const f = this.floats.size > 0 ? this.floats.get(id) : undefined;
    if (!f) return 0;
    const u = (now - f.at) / f.ms;
    if (u >= 1) {
      this.floats.delete(id);
      return 0;
    }
    return f.px * Math.min(1, u * 5, (1 - u) * 5) + Math.sin(now * 0.005) * 2 * Math.min(1, u * 5, (1 - u) * 5);
  }

  /** How solid somebody looks. */
  alphaOf(id: number, now: number): number {
    if (this.outings.hides(id) || this.outings.inside(id)) return 0;
    const hidden = Math.min(this.long?.alpha(id) ?? 1, this.grove?.alpha(id) ?? 1, this.trial?.alpha(id) ?? 1, this.room?.alpha(id) ?? 1, this.outings.faint(id, now));
    if (hidden < 1) return hidden;
    const f = this.fades.get(id);
    if (!f) return 1;
    if (now >= f.until) {
      this.fades.delete(id);
      return 1;
    }
    // One can always just about see oneself
    return id === 0 ? Math.max(0.35, f.alpha) : f.alpha;
  }

  dirOf(id: number, dir: Dir, now: number): Dir {
    const until = this.spins.get(id);
    if (until === undefined) return this.outings.turns(id, now) ?? dir;
    if (now >= until) {
      this.spins.delete(id);
      return dir;
    }
    return TWIRL[Math.floor(now / 70) % 4]!;
  }

  private jumpPx(id: number, now: number): number {
    const at = this.hops.get(id);
    if (at === undefined) return 0;
    const u = (now - at) / HOP_MS;
    if (u >= 1) {
      this.hops.delete(id);
      return 0;
    }
    return Math.max(0, 4 * HOP_PX * u * (1 - u));
  }

  /** Where somebody's name goes, if not over their feet. */
  adrift(id: number, now: number): { x: number; y: number } | null {
    return this.outings.adrift(id, now);
  }

  /** An open umbrella pushes the name plate up. */
  headroom(id: number): number {
    return (this.brollies.has(id) ? 40 : 0) + this.outings.tall(id);
  }

  /** In the air, so not standing where the server last saw them. */
  isAloft(id: number): boolean {
    for (const f of this.aloft) if (f.id === id) return true;
    return false;
  }

  private poof(x: number, y: number, now: number): void {
    if (this.poofs.length >= 8) this.poofs.shift();
    this.poofs.push({ x, y, at: now });
    playSfx("gap");
  }

  // ── Kogasa's umbrella ──

  /** Good for hiccups, whatever it was. */
  fright(id: number, now: number, of: string): void {
    this.trial?.fright(id, now, of);
  }

  private startle(id: number, now: number): void {
    this.withLines((l) => {
      const e = this.host.entities().get(id);
      const mine = !e;
      this.hops.set(mine ? 0 : id, now);
      this.fright(mine ? 0 : id, now, "umbrella");
      if (mine) this.outings.scare(now);
      playSfx("boing");
      if (!e) {
        this.host.shake(4, 200);
        return;
      }
      const who = this.host.skins.find((s) => s.sprite === lookSprite(this.host.skins, e.skinIdx))?.id ?? "";
      e.chatText = disguiseOf(e.skinIdx) ? l.BOO_THING : (l.BOO[who] ?? l.BOO_ANYONE);
      e.chatUntil = now + 4200;
    });
  }

  /** Open it. Behind somebody it works; anywhere else it is an umbrella. */
  private boo(now: number): void {
    if (now - this.lastBooAt < 1500) return;
    this.lastBooAt = now;
    this.brollies.set(0, now);
    const { me } = this.host;
    let best: RemoteEntity | null = null;
    let bestD = 2.3;
    for (const e of this.host.entities().values()) {
      if (e.sitting) continue;
      const d = Math.hypot(e.x - me.x, e.y - me.y);
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    }
    if (best && isBehind(me.x - best.x, me.y - best.y, best.dir)) {
      this.host.send({ k: "boo", x: me.x, y: me.y, to: best.id });
      this.startle(best.id, now);
      return;
    }
    this.host.send({ k: "boo", x: me.x, y: me.y });
    playSfx("step");
    this.host.say("Urameshiyaaa!", 1500);
    const seen = best;
    if (seen) {
      this.withLines((l) => {
        seen.chatText = l.BOO_FRONT[Math.floor(Math.random() * l.BOO_FRONT.length)]!;
        seen.chatUntil = now + 2600;
      });
    }
  }

  // ── One key, one nature ──

  /** Fetched when the browser has nothing better to do, or on first sight. */
  loadCast(): Promise<Cast> {
    return (this.castLoading ??= import("./signatures").then((m) => (this.cast = m.SIGNATURES)));
  }

  private perform(id: number, skin: number, x: number, y: number, a: number, now: number): void {
    const who = this.host.skins[skin % this.host.skins.length];
    if (!who || skin >= DISGUISE_BASE) return;
    void this.loadCast().then((cast) => cast[who.id]?.show(this.stage(id, who.sprite, x, y, (a & 3) as Dir, a >> 2, now))).catch(() => {});
    if (who.id === "mokou" && Math.hypot(x - this.host.me.x, y - this.host.me.y) < WARMTH) this.rough.melt(now, this.host.nameOf(id));
  }

  private stage(id: number, sheet: string, x: number, y: number, dir: Dir, seed: number, now: number): Stage {
    const stand = { x, y };
    return {
      id, x, y, dir, seed, sheet,
      fx: (ms, draw) => this.addFx(ms, now, draw),
      at: () => {
        const e = id ? this.host.entities().get(id) : null;
        if (!id || e) {
          stand.x = e ? e.x : this.myX;
          stand.y = e ? e.y : this.myY;
        }
        return stand;
      },
      person: (_put, who, px, py, z, rot = 0) => {
        const e = id ? this.host.entities().get(id) : null;
        this.board(null, who, px, py, z, 32, 32, rot, 1, STANDING);
        const b = this.boards[this.boardCount - 1]!;
        b.dir = e ? e.dir : this.host.me.dir;
        b.moving = e ? e.moving : this.host.me.moving;
      },
      prop: (path) => this.sprites?.get(path) ?? null,
      fade: (ms, alpha) => void this.fades.set(id, { until: now + ms, alpha }),
      float: (ms, px) => void this.floats.set(id, { at: now, ms, px }),
      spin: (ms) => void this.spins.set(id, now + ms),
      react: (radius, max, lines, hop) => this.react(x, y, id, radius, max, lines, Boolean(hop), now, seed),
    };
  }

  private moves(now: number): SelfMoves {
    const { host } = this;
    const { me, transport, grid } = host;
    const step: Record<number, [number, number]> = { [Dir.Down]: [0, -1], [Dir.Up]: [0, 1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] };
    const x = Math.round(me.x);
    const y = Math.round(me.y);
    const far = (n: number, sign: number): { x: number; y: number } | null => {
      const [dx, dy] = step[me.dir]!;
      for (let i = n; i > 0; i--) {
        const p = { x: x + dx * i * sign, y: y + dy * i * sign };
        if (host.isFree(p.x, p.y)) return p;
      }
      return null;
    };
    const go = (n: number, style: Flight, sign: number): boolean => {
      const p = far(n, sign);
      if (p) transport.throwPlayer(style, me.x, me.y, p.x, p.y, grid, now);
      return p !== null;
    };
    const near = (reach: number): RemoteEntity | null => {
      let best: RemoteEntity | null = null;
      for (const e of host.entities().values()) {
        const d = Math.hypot(e.x - me.x, e.y - me.y);
        if (e.isNpc && !e.sitting && d < reach) {
          reach = d;
          best = e;
        }
      }
      return best;
    };
    return {
      go: (n, style) => go(n, style, 1),
      back: (n, style) => go(n, style, -1),
      pounce: (reach) => {
        const e = near(reach);
        const spot = e && [[0, -1], [1, 0], [-1, 0], [0, 1]].map(([dx, dy]) => ({ x: Math.round(e.x) + dx!, y: Math.round(e.y) + dy! })).find((p) => host.isFree(p.x, p.y));
        if (spot) transport.throwPlayer(Flight.Leap, me.x, me.y, spot.x, spot.y, grid, now);
        return Boolean(spot);
      },
      rise: () => transport.throwPlayer(Flight.Rise, me.x, me.y, x, y, grid, now),
      blink: (n) => {
        const p = far(n, 1);
        if (p) transport.startGapWarp(me.x, me.y, { name: "", dropX: p.x, dropY: p.y }, now);
        return p !== null;
      },
      stopTime: () => host.stopTime(),
      hurry: (ms, label) => host.hurry(ms, label),
      toast: (text) => host.toast(text, 4200),
      who: () => near(6)?.name ?? null,
      what: () => host.thing(),
      clock: () => host.clockText(),
    };
  }

  private signature(now: number): void {
    if (now < this.readyAt || !this.host.free()) return;
    const skin = this.host.mySkin();
    const who = this.host.skins[skin % this.host.skins.length];
    if (!who) return;
    this.readyAt = now + 800;
    void this.loadCast().then((cast) => {
      const sig = cast[who.id];
      if (!sig || !this.host.free()) return;
      const at = performance.now();
      const { me } = this.host;
      const seed = Math.floor(Math.random() * 64);
      this.readyAt = at + sig.cooldown;
      this.host.settle();
      this.host.send({ k: "sig", x: me.x, y: me.y, a: me.dir | (seed << 2) });
      playSfx("spell");
      sig.show(this.stage(0, who.sprite, me.x, me.y, me.dir, seed, at));
      this.outings.signed(me.dir | (seed << 2));
      sig.act?.(this.moves(at), seed);
      if (who.id === "mokou" && this.rough.icedNear(me.x, me.y, WARMTH)) this.host.toast("Something nearby goes ping, and then “thank you”.", 3000);
    }).catch(() => {});
  }

  // ── The leaf ──

  wear(look: number, now: number): void {
    if (look === this.look) return;
    this.look = look;
    this.noticed.clear();
    this.noticeAt = now + 2500;
    if (look >= 0) this.host.settle();
    this.host.wear(look >= 0 ? DISGUISE_BASE + look : -1);
    this.poof(this.host.me.x, this.host.me.y, now);
    this.host.send({ k: "poof", x: this.host.me.x, y: this.host.me.y });
  }

  private residentsNotice(now: number): void {
    const { me } = this.host;
    if (me.moving) this.stillSince = now;
    if (this.look < 0 || now < this.noticeAt) return;
    this.noticeAt = now + 900;
    for (const e of this.host.entities().values()) {
      if (!e.isNpc || e.sitting || e.talking || this.noticed.has(e.id) || now < e.chatUntil) continue;
      if (Math.hypot(e.x - me.x, e.y - me.y) > 4) continue;
      this.noticed.add(e.id);
      this.noticeAt = now + 5200;
      const moved = now - this.stillSince < 700;
      const thing = DISGUISES[this.look]!.id;
      this.withLines((l) => {
        const pool = moved ? l.MOVED : l.NOTICED[thing]!;
        e.chatText = pool[Math.floor(Math.random() * pool.length)]!;
        e.chatUntil = now + 3800;
      });
      if (this.noticed.size > 12) this.noticed.clear();
      return;
    }
  }

  // ── Meiling ──

  /** Her dare, offered in conversation. */
  dare(charId: string): DialogueOption | null {
    const ice = this.rough.offer(charId);
    if (ice) return ice;
    if (charId !== "meiling" || !this.host.onFoot()) return null;
    return {
      prompt: this.creep ? "One more try." : "I could walk right up to you while you nap.",
      answer: "",
      onSelect: () => {
        this.creep = { since: 0, tries: 0, awake: true };
        this.kick(performance.now(), "Oh? From the line, then. HAI-YAH!");
      },
    };
  }

  private kick(now: number, line: string): void {
    const c = this.creep!;
    c.tries++;
    c.since = now;
    this.meilingSays(line, now);
    playSfx("headbutt");
    this.host.settle();
    this.host.transport.throwPlayer(Flight.Kick, this.host.me.x, this.host.me.y, LINE.x, LINE.y, this.host.grid, now);
  }

  private meilingSays(text: string, now: number): void {
    for (const e of this.host.entities().values()) {
      if (e.isNpc && lookSprite(this.host.skins, e.skinIdx) === "characters/meiling.png") {
        e.chatText = text;
        e.chatUntil = now + 3200;
      }
    }
  }

  private creepTick(now: number, clock: number): void {
    const c = this.creep;
    if (!c || this.host.transport.isActive()) return;
    const { me } = this.host;
    const d = Math.hypot(me.x - GATE.x, me.y - GATE.y);
    if (d > 18 || now - c.since > 90_000 || !this.host.onFoot()) {
      this.creep = null;
      return;
    }
    const nap = napNow(clock);
    if (c.awake === nap.asleep) {
      c.awake = !nap.asleep;
      if (c.awake) {
        const rung = clock - napping.jolt < 0.5;
        this.meilingSays(rung ? "I'm awake! I was AWAKE!" : "…!", now - (rung ? 1400 : 2300));
        if (rung && napping.by) this.host.toast(`${napping.by} rang the bell. Just now. Surely not on purpose.`, 2600);
        playSfx("chat");
      }
    }
    if (d <= 1.6) {
      this.creep = null;
      playSfx("stamp");
      this.withLines((l) => this.meilingSays(l.MEILING_LOST[c.tries % l.MEILING_LOST.length]!, now));
      this.host.toast(`You put a flower on Meiling's hat. ${c.tries === 1 ? "First try" : `${c.tries} tries`}, ${((now - c.since) / 1000).toFixed(1)} seconds.`, 4200);
      return;
    }
    // Only between the line and the gate, so walking off is always allowed
    if (!nap.asleep && nap.into > GRACE_SEC && me.moving && me.y > LINE.y - 2) {
      this.withLines((l) => this.creep && this.kick(now, l.MEILING_CAUGHT[(c.tries - 1) % l.MEILING_CAUGHT.length]!));
    }
  }

  // ── Okuu ──

  private geyserTick(now: number, clock: number): void {
    const { me } = this.host;
    const near = Math.hypot(me.x - VENT.x, me.y - VENT.y);
    const g = geyserAt(clock);
    if (near > 9) {
      this.lastBlow = g.n;
      return;
    }
    if (this.lastBlow === g.n && g.until < GEYSER_WARNING && this.lastWarn !== g.n) {
      this.lastWarn = g.n;
      playSfx("mecha");
      if (this.host.free()) this.host.toast("From a long way down: “CAUTION! CAUTION!”", 2600);
    }
    if (g.until < GEYSER_WARNING) this.host.shake(near < 4 ? 1.6 : 0.8, 90);
    if (this.lastBlow !== g.n) {
      // Only when the hour comes round while we are here, not when the clock is set for the first time
      const next = g.n === this.lastBlow + 1 && this.lastBlow >= 0;
      this.lastBlow = g.n;
      if (!next || g.since > 1) return;
      playSfx("splash");
      this.host.shake(7, 420);
      if (near <= 1.6 && this.host.free()) {
        this.host.settle();
        const a = Math.random() * Math.PI * 2;
        this.host.transport.throwPlayer(Flight.Geyser, me.x, me.y, VENT.x + 1 + Math.cos(a) * 2.5, VENT.y + 1 + Math.sin(a), this.host.grid, now);
        playSfx("catapult");
      }
    }
  }

  // ── Interactions ──

  interact(preset: string | undefined, now: number): boolean {
    if (preset?.startsWith("bamboo_") && this.grove?.interact(now)) return true;
    if (this.rough.interact(preset) || this.riding?.interact(preset, this.host.dialogue)) return true;
    if (preset === "kogasa_umbrella") {
      this.host.dialogue(
        "Lost Umbrella",
        this.umbrella ? "The stand is empty. The umbrella is on your shoulder, breathing." : "It has been leaning here since morning. It has one eye open. The tag says: *If found, please be surprised.*",
        [
          this.umbrella
            ? { prompt: "Put it back", answer: "", onSelect: () => { this.umbrella = false; this.host.toast("It pretends to be asleep.", 2200); } }
            : { prompt: "Borrow it", answer: "", onSelect: () => { this.umbrella = true; this.withLines(() => {}); this.host.toast("Get right behind somebody and press X. From the front it is only an umbrella. Shift+X sends it home.", 5200); } },
          { prompt: "Whose is it?", answer: "Kogasa Tatara's. She *is* it, more or less. She lives on being a surprise and has not eaten since Tuesday." },
        ]
      );
      return true;
    }
    if (preset === "tanuki_leaves") {
      this.host.dialogue("Mamizou's Leaves", "A sign in a neat old hand. *Beginners' class. Take one leaf, put it on your head, think of furniture.*", [
        ...(this.look >= 0 ? [{ prompt: "Take the leaf off", answer: "", onSelect: () => this.wear(-1, performance.now()) }] : []),
        ...this.party.options(),
        ...DISGUISES.flatMap((d, i) => (i === this.look ? [] : [{ prompt: d.name, answer: "", onSelect: () => { this.wear(i, performance.now()); this.host.toast("Stand still and nobody will know. X takes the leaf off.", 3600); } }])),
      ]);
      return true;
    }
    if (preset === "stone_jizo_statue" && JIZO.some((j) => Math.hypot(j.x - this.host.me.x, j.y - this.host.me.y) <= JIZO_REACH)) {
      const with_ = this.strays?.following;
      this.host.dialogue("Mossy Roadside Jizō (お地蔵様)", with_ ? "This one is not yours. Yours is behind you." : "It has a red bib and a patient face. There is an empty dish in front of it.", [
        with_
          ? { prompt: "Ask yours to go home", answer: "", onSelect: () => this.host.send({ k: "jizo", x: this.host.me.x, y: this.host.me.y, a: 0 }) }
          : { prompt: "Leave a dumpling", answer: "", onSelect: () => this.host.send({ k: "jizo", x: this.host.me.x, y: this.host.me.y, a: 1 }) },
        { prompt: "Whose bib is that?", answer: "Somebody changes it every season. Nobody has ever seen them do it, and everybody assumes it was somebody else." },
      ]);
      return true;
    }
    if (preset === "yukari_rope") {
      this.host.dialogue("Do-Not-Pull Rope", "It hangs out of a small gap in the air and swings a little, although there is no wind. The handle is worn smooth. The sign says: *Do not pull.*", [
        { prompt: "Pull it", answer: "", onSelect: () => this.host.send({ k: "basin", x: this.host.me.x, y: this.host.me.y }) },
        { prompt: "Why not?", answer: "The other side of the sign says: *You know why.*" },
      ]);
      return true;
    }
    if (preset === "tiny_campus") {
      this.host.dialogue("Alice's Tiny Campus", "All of it, on a garden table, down to the last lamp post. The people are the size of rice grains, and they are walking about.", [
        { prompt: "Lean in", answer: "", onSelect: () => this.host.tabletop() },
        { prompt: "How does she do it?", answer: "Alice: \"Thread, felt, patience. The people came by themselves.\"" },
      ]);
      return true;
    }
    if (preset === "geyser_vent") {
      const wait = Math.ceil(geyserAt(this.host.clockSec(now)).until);
      this.host.dialogue("Hot Air Vent (旧地獄間欠泉)", `Warm air, and somebody humming two miles down. The rock is worn smooth in the shape of two feet. Next one in about ${wait} seconds.`, [
        { prompt: "What happens then?", answer: "You go up. Hold a direction on the way and you can choose what you land in. The hot spring is just north." },
        { prompt: "Who is humming?", answer: "Okuu. She is supposed to shout *Caution!* first, and she does, but she is two miles down." },
      ]);
      return true;
    }
    return false;
  }

  /** X, or the button. */
  use(now: number): boolean {
    if (this.moon && this.onMoon) {
      this.moon.use(now);
      return true;
    }
    if (this.outings.urgent() && this.outings.use(now)) return true;
    if (this.host.room() === "outside" && this.outings.waiting()) return true;
    if (this.room?.use(now)) return true;
    if (this.rough.use(now) || this.party.use(now) || this.long?.use(now) || this.grove?.use(now) || this.outings.use(now)) return true;
    if (this.look >= 0) {
      this.wear(-1, now);
      return true;
    }
    if (this.umbrella) {
      if (this.host.free()) this.boo(now);
      return true;
    }
    this.signature(now);
    return true;
  }

  /** Shift+X, or holding the button. */
  letGo(): void {
    if (this.room?.quit?.() || this.outings.drop()) return;
    if (this.umbrella) {
      this.umbrella = false;
      this.host.toast("The umbrella hops home by itself. On one leg, obviously.", 2800);
    }
  }

  landed(f: FlightReport, bath: boolean): void {
    this.rough.landed(f, performance.now());
    if (f.style === Flight.Geyser) {
      this.host.toast(bath ? "Straight into the hot spring. Okuu is told, and is delighted." : `${f.tiles} tiles, and a little damp.`, 3200);
    } else if (bath) {
      this.host.toast("Straight into the hot spring. Nobody was using it. They are now.", 3200);
    }
  }

  tick(now: number, outdoors: boolean): void {
    for (let i = this.aloft.length - 1; i >= 0; i--) {
      if (now - this.aloft[i]!.at >= this.aloft[i]!.shape.durMs) this.aloft.splice(i, 1);
    }
    for (let i = this.poofs.length - 1; i >= 0; i--) if (now - this.poofs[i]!.at >= POOF_MS) this.poofs.splice(i, 1);
    for (const [id, at] of this.brollies) if (now - at >= BROLLY_MS) this.brollies.delete(id);
    const clock = this.host.clockSec(now);
    napping.clock = clock;
    if (outdoors) {
      this.geyserTick(now, clock);
      this.creepTick(now, clock);
      this.residentsNotice(now);
    } else this.creep = null;
    const c = this.creep;
    const slip = c && !this.host.transport.isActive() ? (c.awake ? "She is awake. Do not move." : "z z z  Meiling is asleep. Go.") : (this.room?.slip(now) ?? this.brawl?.slip(now) ?? (outdoors ? this.long?.slip() : null) ?? this.grove?.slip(now) ?? this.outings.slip(now) ?? this.party.slip(now));
    if (slip !== this.lastSlip) this.host.slip((this.lastSlip = slip), Boolean(c?.awake));
    for (let i = this.fx.length - 1; i >= 0; i--) if (now - this.fx[i]!.at >= this.fx[i]!.ms) this.fx.splice(i, 1);
    this.rough.tick(now, outdoors);
    this.party.tick(now, outdoors);
    this.brawl?.tick(now, outdoors);
    this.pranks?.tick(now);
    this.strays?.frame(now, outdoors);
    this.frost?.tick(now, outdoors);
    if (outdoors && !this.grove && this.host.me.x > 2 && this.host.me.y < -4) this.onGrove(null, now);
    this.grove?.tick(now, outdoors);
    if (!this.long && longNight(clock) !== null) this.onLong(null, now);
    this.long?.tick(now, outdoors);
    if (this.grove) {
      this.grove.fakeMoon = fakeMoonOn(clock);
      this.grove.occupied = this.outings.occupied();
    }
    if (this.onMoon) this.landOnMoon();
    this.moon?.tick(now, this.onMoon);
    for (const w of this.wings) w.tick(now, this.host.room());
    this.trial?.tick(now);
    this.outings.tick(now, outdoors);
    if (this.party.blind !== this.blinded) this.host.blind((this.blinded = this.party.blind));
    const now1st = outdoors && this.outings.urgent() ? this.outings.label() : null;
    // Aboard something that has not set off yet, or without a head: there is nothing to press
    const waiting = outdoors && this.outings.waiting();
    const carried = this.host.carried();
    const toy = now1st ?? (carried || waiting ? null : this.within(outdoors));
    const label = toy ?? (outdoors && this.cast && !carried && !waiting ? (this.cast[this.host.skins[this.host.mySkin()]?.id ?? ""]?.name ?? null) : null);
    const ready = toy !== null || now >= this.readyAt;
    const key = `${label}|${ready}`;
    if (key !== this.lastButton) {
      this.lastButton = key;
      this.host.button(label, toy !== null, ready);
    }
  }

  /** What X would do here, before it is our signature. */
  private within(outdoors: boolean): string | null {
    const here = (this.onMoon ? this.moon?.label() : null) ?? this.room?.label() ?? this.rough.label() ?? this.party.label();
    const outside = outdoors ? (this.long?.label() ?? this.grove?.label() ?? this.outings.label()) : null;
    return here ?? outside ?? (this.look >= 0 ? "Leaf off" : this.umbrella && outdoors ? "Boo!" : null);
  }

  // ── Pictures ──

  private board(ref: SpriteRef | null, sheet: string, x: number, y: number, z: number, w: number, h: number, rot = 0, alpha = 1, heading = 0): void {
    if (this.boardCount >= MAX_BOARDS) return;
    const b = (this.boards[this.boardCount] ??= { ref: null, sheet: "", x: 0, y: 0, z: 0, w: 0, h: 0, rot: 0, alpha: 1, heading: 0, dir: Dir.Down, moving: false });
    this.boardCount++;
    b.ref = ref;
    b.sheet = sheet;
    b.x = x;
    b.y = y;
    b.z = z;
    b.w = w;
    b.h = h;
    b.rot = rot;
    b.alpha = alpha;
    b.heading = heading;
  }

  private readonly put: Parameters<Parameters<Stage["fx"]>[1]>[2] = (ref, x, y, z, w, h, rot = 0, alpha = 1) => {
    if (w > 0.5 && h > 0.5 && alpha > 0.02) this.board(ref, "", x, y, z, w, h, rot, alpha);
  };

  /** Everything the toys add to the world this frame; the first `count` entries of `list` are valid. */
  collect(now: number, myX: number, myY: number, sprites: SpriteBank): { list: ReadonlyArray<Billboard>; count: number } {
    this.boardCount = 0;
    this.lightCount = 0;
    this.sprites = sprites;
    this.myX = this.host.transport.isActive() ? (this.host.transport.getCameraTarget()?.x ?? myX) : myX;
    this.myY = this.host.transport.isActive() ? (this.host.transport.getCameraTarget()?.y ?? myY) : myY;
    // Outdoors and indoors count their tiles from different corners, so nothing may follow us through a door
    const { room } = this;
    for (const f of this.fx) {
      if (room && f.at < room.since) continue;
      const sec = (now - f.at) / 1000;
      const u = (sec * 1000) / f.ms;
      if (u >= 0 && u < 1) f.draw(u, sec, this.put);
    }
    if (room) {
      room.collect(now);
      return { list: this.boards, count: this.boardCount };
    }
    for (const f of this.aloft) {
      if (f.style === Flight.Log || f.style === Flight.Fist) continue;
      const u = Math.max(0, Math.min(1, (now - f.at) / f.shape.durMs));
      this.board(null, lookSprite(this.host.skins, f.skin), f.x + (f.tx - f.x) * u, f.y + (f.ty - f.y) * u, flightZ(f.shape, u), 32, 32, u * f.shape.spin * (f.style === Flight.Topple && f.tx < f.x ? -1 : 1), 1, Math.atan2(f.y - f.ty, f.tx - f.x));
    }
    const t = this.host.transport;
    if (t.flightStyle === Flight.Log || t.flightStyle === Flight.Fist) this.astride(t.flightStyle, this.host.mySkin(), this.myX, this.myY, t.flightZ, t.flightHeading, now);
    for (const f of this.aloft) {
      if (f.style !== Flight.Log && f.style !== Flight.Fist) continue;
      const u = Math.max(0, Math.min(1, (now - f.at) / f.shape.durMs));
      this.astride(f.style, f.skin, f.x + (f.tx - f.x) * u, f.y + (f.ty - f.y) * u, flightZ(f.shape, u), Math.atan2(f.y - f.ty, f.tx - f.x), now);
    }
    this.rough.collect(now);
    this.party.collect(now);
    this.brawl?.collect(now);
    this.pranks?.collect(now);
    this.strays?.collect(now);
    this.frost?.collect(now);
    this.grove?.collect(now);
    this.trial?.collect(now);
    this.long?.collect(now);
    this.outings.collect(now);
    this.riding?.collect(this.put, myX, myY);
    const night = nightAmount(this.host.minute());
    if (night > 0.05) this.riding?.fx.lamps((x, y, z, r) => this.light(x, y, z, r, 0.4 * night));
    if (Math.hypot(myX - VENT.x, myY - VENT.y) < 30) this.collectGeyser(now);
    for (const [id, at] of this.brollies) {
      const e = id ? this.host.entities().get(id) : null;
      if (id && !e) continue;
      const u = (now - at) / BROLLY_MS;
      const k = Math.min(1, u * 9) * (u > 0.85 ? (1 - u) / 0.15 : 1);
      const ref = sprites.get("touhou/props/kogasa_open.png");
      if (ref) this.board(ref, "", e ? e.x : myX, e ? e.y : myY, 30 + 6 * k, ref.w * (0.3 + 0.7 * k), ref.h * k, Math.sin(now * 0.03) * 0.06);
    }
    for (const p of this.poofs) {
      const u = (now - p.at) / POOF_MS;
      for (let i = 0; i < 7; i++) {
        const a = i * 0.9 + 0.4;
        const r = 6 + u * 20;
        const s = (1 - u) * (i % 2 ? 17 : 13) + 3;
        this.board(puff(), "", p.x + (Math.cos(a) * r) / 32, p.y, 12 + Math.sin(a) * r * 0.7 + u * 10, s, s * 0.88, 0, 1 - u * u);
      }
    }
    return { list: this.boards, count: this.boardCount };
  }

  /** A pillar (or a very large fist) with somebody on it, and the rider in front. */
  private astride(on: Flight, skin: number, x: number, y: number, z: number, heading: number, now: number): void {
    const fist = on === Flight.Fist ? this.riding?.giant?.fist() : null;
    if (fist) {
      for (let i = 1; i < 5; i++) {
        const s = 6 + i * 3 + Math.sin(now * 0.03 + i) * 2;
        this.board(puff(), "", x - (Math.cos(heading) * (16 + i * 9)) / 32, y, z + 4 + Math.sin(heading) * (16 + i * 9), s, s * 0.88, 0, 1 - i * 0.16);
      }
      this.board(fist, "", x, y, z + 4, fist.w, fist.h, heading - Math.PI / 2);
    }
    const log = on === Flight.Log ? this.sprites?.get("touhou/props/onbashira_pillar.png") : null;
    if (log) this.board(log, "", x, y, z + 4, log.w, log.h, heading + Math.PI / 2 + Math.sin(now * 0.02) * 0.05);
    this.standing(lookSprite(this.host.skins, skin), x, y, z + 14, Math.abs(Math.cos(heading)) > 0.8 ? (Math.cos(heading) > 0 ? Dir.Right : Dir.Left) : Dir.Down);
  }

  /** Somebody flying past. */
  passing(sheet: string, x: number, y: number, z: number, dir: Dir): void {
    this.standing(sheet, x, y, z, dir, 1, true);
  }

  /** Somebody on their feet, feet at `z`. */
  private standing(sheet: string, x: number, y: number, z: number, dir: Dir, k = 1, moving = false, rot = 0): void {
    this.board(null, sheet, x, y, z + 16 * k, 32 * k, 32 * k, rot, 1, STANDING);
    const b = this.boards[this.boardCount - 1]!;
    b.dir = dir;
    b.moving = moving;
  }

  private collectGeyser(now: number): void {
    const g = geyserAt(this.host.clockSec(now));
    const t = now * 0.001;
    // Always a wisp or two, more as the time comes
    const warm = g.until < GEYSER_WARNING ? 1 : 0;
    for (let i = 0; i < 2 + warm * 3; i++) {
      const u = (t * (0.28 + warm * 0.4) + i * 0.37) % 1;
      this.board(puff(), "", VENT.x + Math.sin(i * 2.1 + u * 3) * 0.22, VENT.y, 6 + u * (30 + warm * 26), 7 + u * 8, 6 + u * 7, 0, (1 - u) * 0.7);
    }
    if (g.since >= GEYSER_BLOW) return;
    const k = Math.min(1, g.since * 5) * Math.min(1, (GEYSER_BLOW - g.since) * 1.4);
    const top = 150 * k + Math.sin(t * 21) * 5;
    for (let z = 0; z < top; z += 30) this.board(jet(), "", VENT.x, VENT.y, Math.min(top, z + 16), 18 + Math.sin(t * 24 + z) * 2.4, 32);
    for (let i = 0; i < 9; i++) {
      const u = (t * 1.6 + i / 9) % 1;
      const a = i * 2.4;
      this.board(puff(), "", VENT.x + Math.cos(a) * (0.2 + u * 0.9), VENT.y, Math.max(4, top - u * u * top * 0.8 + 6), 15 - u * 7, 13 - u * 6, 0, 0.95 - u * 0.5);
    }
  }
}

const TWIRL: readonly Dir[] = [Dir.Down, Dir.Left, Dir.Up, Dir.Right];

/** `dx, dy` runs from the victim to the prankster. */
export function isBehind(dx: number, dy: number, dir: Dir): boolean {
  const fx = dir === Dir.Left ? -1 : dir === Dir.Right ? 1 : 0;
  const fy = dir === Dir.Down ? -1 : dir === Dir.Up ? 1 : 0;
  const len = Math.hypot(dx, dy) || 1;
  return (dx * fx + dy * fy) / len < -0.35;
}
