/**
 * Toys (`toys.ts`): what both sides of the wire agree on. A toy event is a preset with a few numbers, never text.
 * The server relays it to whoever is near; every browser draws it for itself. It never moves anybody.
 */

/** A flight, a hop, fireworks, a fright, a puff of smoke, and what somebody is known for.
 * Then: into or out of a block of ice, one block hitting another, the mallet, a pitfall dug and a pitfall found,
 * hide and seek (`a` is the phase), somebody found, and holding on behind somebody (`a` 0 lets go, 1 takes hold,
 * 2 is still there). Last, Hisoutensoku: one stroke of its pump (`a` so far), or awake since `at` for the `to`th time.
 * And one ride running into somebody (`ram.ts`), a sumo ring (`sumo.ts`) and a hot potato (`potato.ts`).
 * A rope pulled and a tiny campus poked (`pranks.ts`): `to` is who gets it.
 * A bench that has had enough (`strays.ts`, `a` says which, `at` since when), and a jizo that follows (`a` is which,
 * from 1, or 0 when it goes home).
 * And a compliment for Cirno (`frost.ts`, `a` so far; with `at`, that was the ninth).
 * In the bamboo (`grove.ts`): up a shoot (`a` 1) and down (0), in and out of a hollow stalk, and something thrown.
 * And a beaker of whatever Eirin is trying out (`trial.ts`, `a` is which, or 0 when it wears off).
 * And an hour of a night that has stopped (`imperishable.ts`, `a` found so far or 0 for a false one, `to` the night).
 * A stalk pulled down (`whip.ts`, `a` 1 takes hold, 0 lets go) and a mouthful of noodles (`somen.ts`, `a` which).
 * What somebody is carrying to Kaguya (`treasures.ts`, `a` is a bit for each), a word to the crocodiles (`wani.ts`), and
 * how brave somebody still is (`courage.ts`). And the spring somebody has in their arms (`spring.ts`, `a` is a `Spring`).
 * And university life (`campus_games.ts`): a slip of paper, an answer for somebody else, three cheers, one enormous
 * engine and somebody else's body; and how many leaflets are on somebody's face (`freshers.ts`, `a`).
 * And five toys: a coat with several people in it, a toad with several people in it, a snowball with several people in it
 * (`carrier.ts`), a head on its own (`heads.ts`) and somebody on a string (`puffball.ts`).
 * And at home with Eientei (`household.ts`): rabbits in a row, a floor-cloth, pillows, bandages, an accident, and again.
 * And what the forest is like (`stilts.ts`, `ants.ts`, `smells.ts`, `rhizome.ts`): it grows, it carries, it beckons, it runs.
 * And Keine: a bite, a knock and a mark (`eaten.ts`, `village.ts`, `hakutaku.ts`).
 * And the night itself: two as one (`duo.ts`), the moment before (`brink.ts`), a dent in the moon (`clonk.ts`), an instant
 * nobody had (`instant.ts`), and who is hanging from the clock (`needle.ts`).
 * And a bench on ice that seats eight (`sled.ts`).
 * And who holds whose hand (`sweep.ts`), and who goes first (`after.ts`).
 * And a television outside Kourindou (`tv.ts`).
 * And the turn of the year (`newyear.ts`): a queue, a noodle, a rope, the sun, a ship; who is in the air at midnight and who
 * is left over from last year; a kotatsu, an age and a promise.
 * And Reimu: five yen on a string (`lure.ts`), a hunch (`hunch.ts`), floating away (`aloof.ts`), how the roof of the shrine is doing (`roof.ts`), and what one can do in her hall (`shrine.ts`): somebody in an orb. */
export const TOY_KINDS = ["fly", "hop", "spell", "boo", "poof", "sig", "ice", "bump", "size", "dig", "fell", "seek", "tag", "hitch", "horn", "crash", "giant", "ram", "sumo", "spud", "basin", "poke", "bench", "jizo", "praise", "shoot", "husk", "lob", "dose", "hour", "bend", "somen", "gift", "wani", "nerve", "bell", "mochi", "ghost", "tray", "trim", "sheet", "feast", "myon", "spring", "borrow", "roll", "cheer", "project", "swap", "leaf", "coat", "toad", "ball", "head", "puff", "crane", "bean", "hare", "cloth", "pillow", "wrap", "oops", "again", "stilt", "ants", "smell", "root", "eat", "knock", "mark", "duo", "brink", "clonk", "still", "needle", "eleven", "yule", "fold", "dinner", "mirror", "word", "page", "shelf", "doom", "none", "bats", "orb", "waltz", "qi", "legs", "moved", "tty", "report", "hand", "trail", "quake", "ferry", "mind", "dream", "turn", "panic", "knife", "back", "carpet", "crow", "tea", "mat", "slip", "sled", "sweep", "after", "queue", "noodle", "rope", "sun", "ship", "leap", "past", "kotatsu", "digits", "daruma", "lure", "hunch", "aloof", "thatch", "prayer", "roof", "kami", "dishes", "tale", "print", "ink", "hung", "karuta", "card", "novel", "scroll", "stroll", "parasol", "seed", "band", "lead", "half", "shout", "ahem", "late", "flood", "fish", "bon", "vault", "heap", "pot", "price", "claw", "choo", "tv"] as const;
export type ToyKind = (typeof TOY_KINDS)[number];

/** What a player asks for. */
export interface ToyAsk {
  k: ToyKind;
  /** From and to, in tiles. Only flights use the second pair. */
  x: number;
  y: number;
  tx?: number;
  ty?: number;
  /** Flight style and flags, which fireworks, or facing (2 bits) and a seed (6 bits). */
  a?: number;
  /** Who got the fright. */
  to?: number;
  /** Many numbers at once: how bare the ground is, or the letters of a thought. */
  list?: number[];
}

/** What everybody near hears. */
export interface ToyEvent extends ToyAsk {
  id: number;
  skin: number;
  /** Server clock, in seconds. */
  at?: number;
  /** What they were riding when they ran into somebody. */
  ride?: number;
}

export function isToyKind(k: unknown): k is ToyKind {
  return typeof k === "string" && (TOY_KINDS as readonly string[]).includes(k);
}

// ── Letters ──

/** Where the paper is. */
export const CRANE_TABLE = { x: 13, y: -2 } as const;
export const CRANE_REACH = 2;

// ── Flights ──

export const enum Flight {
  Catapult = 0,
  Geyser = 1,
  Kick = 2,
  /** Tossed ashore, or sliding off a roof. */
  Toss = 3,
  /** Along the ground, too fast to see. */
  Dash = 4,
  Leap = 5,
  /** Up, and down on the same spot. */
  Rise = 6,
  /** On ice, turning. */
  Slip = 7,
  /** Astride an onbashira, bumping downhill. */
  Log = 8,
  /** Inside a block, along the ground. */
  Ice = 9,
  /** Astride Hisoutensoku's fist, from its shoulder. */
  Fist = 10,
  /** Over, like a tree, from as high up as it is far. */
  Topple = 11,
  /** At the moon, and back. */
  Moon = 12,
}
/** Flags on top of the style: the end of the arc that is not on the ground. */
export const FROM_GAP = 16;
export const TO_GAP = 32;
export const FROM_ROOF = 64;
export const TO_ROOF = 128;

/** How high a rift and a roof are, in pixels. */
export const GAP_Z = 34;
export const ROOF_Z = 74;

export interface FlightShape {
  durMs: number;
  peak: number;
  /** Whole-flight spin in radians. */
  spin: number;
  z0: number;
  z1: number;
}

export function flightShape(a: number, dist: number): FlightShape {
  const z0 = a & FROM_GAP ? GAP_Z : a & FROM_ROOF ? ROOF_Z : 0;
  const z1 = a & TO_GAP ? GAP_Z : a & TO_ROOF ? ROOF_Z : 0;
  switch (a & 15) {
    case Flight.Geyser:
      return { durMs: 2700, peak: 215, spin: Math.PI * 2, z0, z1 };
    case Flight.Kick:
      return { durMs: 560 + dist * 34, peak: 60 + dist * 5, spin: Math.PI * 6, z0, z1 };
    case Flight.Toss:
      return { durMs: 480 + dist * 40, peak: 34 + dist * 6, spin: Math.PI * 2, z0, z1 };
    case Flight.Dash:
      return { durMs: 130 + dist * 48, peak: 3, spin: 0, z0, z1 };
    case Flight.Leap:
      return { durMs: 420 + dist * 60, peak: 44 + dist * 8, spin: 0, z0, z1 };
    case Flight.Rise:
      return { durMs: 1700, peak: 130, spin: 0, z0, z1 };
    case Flight.Slip:
      return { durMs: 300 + dist * 130, peak: 1, spin: Math.PI * 4, z0, z1 };
    case Flight.Log:
      return { durMs: 230 + dist * 88, peak: 13, spin: 0, z0, z1 };
    case Flight.Fist:
      return { durMs: 420 + dist * 46, peak: 22, spin: 0, z0: 78, z1 };
    case Flight.Topple:
      return { durMs: 520 + dist * 105, peak: dist * 13.2, spin: Math.PI / 2, z0: dist * 32, z1 };
    case Flight.Moon:
      return { durMs: 5400, peak: 2300, spin: Math.PI * 14, z0, z1 };
    case Flight.Ice:
      return { durMs: 180 + dist * 70, peak: 0, spin: 0, z0, z1 };
    default:
      return { durMs: Math.max(850, Math.min(1850, 620 + dist * 38)), peak: Math.min(240, 88 + dist * 4.6), spin: Math.PI * 4.5, z0, z1 };
  }
}

/** Height in pixels at `u` of the way. */
export function flightZ(s: FlightShape, u: number): number {
  return s.z0 + (s.z1 - s.z0) * u + 4 * s.peak * u * (1 - u);
}

// ── Clockwork: everybody sees the same eruption and the same nap ──

function noise(n: number): number {
  const s = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return s - Math.floor(s);
}

export const GEYSER_PERIOD = 36;
export const GEYSER_WARNING = 5;
export const GEYSER_BLOW = 2.6;

/** Okuu's geyser at a server clock: seconds until the next eruption, and seconds since the last. */
export function geyserAt(clockSec: number): { until: number; since: number; n: number } {
  const n = Math.floor(clockSec / GEYSER_PERIOD);
  const since = clockSec - n * GEYSER_PERIOD;
  return { until: GEYSER_PERIOD - since, since, n };
}

const NAP_CYCLE = 4;

/** Meiling's nap: asleep at the start of each cycle, awake at a moment nobody can count on. */
export function napAt(clockSec: number): { asleep: boolean; into: number } {
  const n = Math.floor(clockSec / NAP_CYCLE);
  const t = clockSec - n * NAP_CYCLE;
  const sleep = 1.2 + noise(n) * 1.6;
  return t < sleep ? { asleep: true, into: t } : { asleep: false, into: t - sleep };
}

// ── A leaf on your head ──

/** Looks from here up are things, not people. They travel as an ordinary look. */
export const DISGUISE_BASE = 240;
export const DISGUISES = [
  { id: "lantern", name: "A stone lantern", sprite: "touhou/props/stone_lantern.png" },
  { id: "jizo", name: "A jizo", sprite: "touhou/props/stone_jizo_statue.png" },
  { id: "vending", name: "A vending machine", sprite: "touhou/props/outside_vending.png" },
  { id: "tanuki", name: "A tanuki. Very brave", sprite: "touhou/props/tanuki_leaves.png" },
  { id: "umbrella", name: "Somebody's umbrella", sprite: "touhou/props/kogasa_umbrella.png" },
] as const;

export function disguiseOf(skinIdx: number): (typeof DISGUISES)[number] | null {
  return skinIdx >= DISGUISE_BASE ? (DISGUISES[skinIdx - DISGUISE_BASE] ?? DISGUISES[0]) : null;
}

/** Not to be had in any shop: Keine, once a month. */
export const HORNED = DISGUISE_BASE - 1;

/** The sprite for a look, person or thing. */
export function lookSprite(skins: ReadonlyArray<{ sprite: string }>, skinIdx: number): string {
  const d = disguiseOf(skinIdx);
  if (d) return d.sprite;
  if (skinIdx === HORNED) return "characters/keine_moon.png";
  return skins[skinIdx % Math.max(1, skins.length)]?.sprite ?? "characters/player.png";
}
