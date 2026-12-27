/**
 * One key, one nature (`signatures.ts`): what each character is known for, on `X`. Loaded the first time anybody near
 * uses theirs. `show` runs on every screen that sees it; `act` runs only for whoever pressed the key, and only through
 * `SelfMoves`, which never leaves anybody on a tile the grid refuses.
 */
import { Dir } from "../shared/protocol";
import { Flight } from "../shared/toys";
import type { SpriteRef } from "./sprites";

type Put = (ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, rot?: number, alpha?: number) => void;
type Draw = (u: number, sec: number, put: Put) => void;

/** What an effect may do to the picture. `id` 0 is the local player. */
export interface Stage {
  id: number;
  x: number;
  y: number;
  dir: Dir;
  /** 0..63, the same on every screen. */
  seed: number;
  sheet: string;
  fx(ms: number, draw: Draw): void;
  /** Where they are right now. */
  at(): { x: number; y: number };
  /** A copy of somebody's sprite. */
  person(put: Put, sheet: string, x: number, y: number, z: number, rot?: number): void;
  prop(path: string): SpriteRef | null;
  fade(ms: number, alpha: number): void;
  float(ms: number, px: number): void;
  spin(ms: number): void;
  /** Residents within reach: a hop, a line, or both. */
  react(radius: number, max: number, lines: readonly string[], hop?: boolean): void;
}

export interface SelfMoves {
  /** Fly to the farthest free tile straight ahead, up to `n` away. */
  go(n: number, style: Flight): boolean;
  back(n: number, style: Flight): boolean;
  /** Next to the nearest resident. */
  pounce(reach: number): boolean;
  /** Up, and down on the same spot. */
  rise(): void;
  blink(n: number): boolean;
  stopTime(): void;
  hurry(ms: number, label: string): void;
  toast(text: string): void;
  /** The nearest resident's name, and the nearest thing's. */
  who(): string | null;
  what(): string | null;
  clock(): string;
}

export interface Signature {
  name: string;
  cooldown: number;
  show(s: Stage): void;
  act?(m: SelfMoves, seed: number): void;
}

// ── Pixel art, drawn on first use ──

const arts = new Map<string, SpriteRef>();

function art(key: string, rows: readonly string[], pal: Readonly<Record<string, string>>): SpriteRef {
  let ref = arts.get(key);
  if (ref) return ref;
  const c = document.createElement("canvas");
  c.width = rows[0]!.length;
  c.height = rows.length;
  const g = c.getContext("2d")!;
  rows.forEach((row, y) => [...row].forEach((ch, x) => {
    if (ch === " ") return;
    g.fillStyle = pal[ch] ?? "#1e1228";
    g.fillRect(x, y, 1, 1);
  }));
  ref = { img: c, sx: 0, sy: 0, w: c.width, h: c.height };
  arts.set(key, ref);
  return ref;
}

const tint = (key: string, rows: readonly string[], a: string, b: string, w = "#ffffff") => art(`${key}${a}`, rows, { a, b, w });

const BALL = ["  ####  ", " #aaaa# ", "#awwaab#", "#awaaab#", "#aaaaab#", "#aaaabb#", " #abbb# ", "  ####  "];
const STAR = ["    #    ", "   #a#   ", "   #a#   ", "###awa###", "#aawwwaa#", " #aawaa# ", "  #aaa#  ", " #aa#aa# ", " ##   ## "];
const DISC = ["   aaaaaa   ", "  abbbbbba  ", " abbwwwwbba ", "abbwwwwwwbba", "abwwwwwwwwba", "abwwwwwwwwba", "abwwwwwwwwba", "abwwwwwwwwba", "abbwwwwwwbba", " abbwwwwbba ", "  abbbbbba  ", "   aaaaaa   "];
const ICE = ["  #  ", " #w# ", " #w# ", "#awb#", "#awb#", "#awb#", " #b# ", " #b# ", "  #  "];
const PETAL = [" bb ", "baab", "baab", " bb "];
const NOTE = ["   ###  ", "   #aa# ", "   #ba# ", "   # ## ", "   #    ", " ###    ", "#aa#    ", " ##     "];
const FLY_A = ["bb   bb", "baa aab", "baa#aab", " aa#aa ", "bbb#bbb", " b   b "];
const FLY_B = [" b   b ", " ba ab ", " ba#ab ", "  a#a  ", " bb#bb ", "  b b  "];
const FLAME = ["   #   ", "  #a#  ", "  #a## ", " #aab# ", "#aabba#", "#abwba#", "#abwwb#", " #bwb# ", "  ###  "];
const KNIFE = ["  #  ", " #w# ", " #w# ", " #wa#", " #wa#", " #a# ", "#bbb#", " #b# ", " #b# ", "  #  "];
const OFUDA = ["#####", "#www#", "#wbw#", "#bbb#", "#wbw#", "#wbw#", "#www#", "#####"];
const BAT_A = ["##     ##", "#a## ##a#", " #aa#aa# ", "  #aba#  ", "   ###   "];
const BAT_B = ["         ", "  ## ##  ", " #aa#aa# ", "##aabaa##", "#  ###  #"];
const PILL = [" ##### ", "#aawbb#", "#aaabb#", " ##### "];
const DOLL = [" ##### ", "#aaaaa#", "#awwwa#", "#a#w#a#", " #www# ", " #bbb# ", "#bbbbb#", " #w#w# "];
const FROG = [" ##  ## ", "#wa##aw#", "#aaaaaa#", "#abbbba#", "##a##a##"];
const FEATHER = ["    ##", "  ##a#", " #aab#", " #ab# ", "#ab#  ", "##    "];
const PAGE = ["#######", "#wwwww#", "#wbbbw#", "#wwwww#", "#wbbww#", "#wwwww#", "#wbbbw#", "#wwwww#", "#######"];
const PETALS = [".aa.aa.", "aaa.aaa", "aaabaaa", "..bbb..", "aaabaaa", "aaa.aaa", ".aa.aa."];
const ROSE = [" ### ", "#aba#", "#bab#", " ### ", "  c  ", " cc  "];
const LEAF = ["  ## ", " #aa#", "#aab#", "#ab# ", "##   "];
const EYE = ["  #####  ", " #wwwww# ", "#wwaaaww#", "#wwa#aww#", " #wwwww# ", "  #####  "];
const BLADE = ["          wwww          ", "     wwwwwwwwwwwwww     ", "wwwwwwwwwwwwwwwwwwwwwwww", "     aaaaaaaaaaaaaa     ", "          aaaa          "];

const RAINBOW = [["#f87171", "#b91c1c"], ["#fbbf24", "#b45309"], ["#a3e635", "#4d7c0f"], ["#38bdf8", "#0369a1"], ["#a78bfa", "#6d28d9"], ["#f472b6", "#be185d"], ["#5eead4", "#0f766e"]] as const;

// ── Building blocks ──

const vec = (d: Dir): [number, number] => (d === Dir.Left ? [-1, 0] : d === Dir.Right ? [1, 0] : d === Dir.Up ? [0, 1] : [0, -1]);
const TAU = Math.PI * 2;
/** Fixed noise, so that every screen shows the same shower. */
const r = (i: number, seed = 0) => {
  const v = Math.sin(i * 91.7 + seed * 17.3) * 43758.5453;
  return v - Math.floor(v);
};
const easeOut = (u: number) => 1 - (1 - u) * (1 - u);

/** Out in a ring from where it began. */
function burst(s: Stage, refs: readonly SpriteRef[], n: number, reach: number, ms: number, size = 1.6, turn = 0): void {
  s.fx(ms, (u, _t, put) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + turn * u;
      const d = reach * easeOut(u) * (0.75 + 0.25 * r(i));
      const ref = refs[i % refs.length]!;
      put(ref, s.x + Math.cos(a) * d, s.y + Math.sin(a) * d * 0.8, 16 + Math.sin(u * Math.PI) * 14, ref.w * size, ref.h * size, turn ? a : 0, u > 0.7 ? (1 - u) / 0.3 : 1);
    }
  });
}

/** Round and round whoever cast it, wherever they walk. */
function orbit(s: Stage, refs: readonly SpriteRef[], n: number, ms: number, radius = 0.95, size = 1.5, speed = 3.4): void {
  s.fx(ms, (u, t, put) => {
    const p = s.at();
    const k = Math.min(1, u * 6, (1 - u) * 6);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + t * speed;
      const ref = refs[i % refs.length]!;
      put(ref, p.x + Math.cos(a) * radius * k, p.y + Math.sin(a) * radius * 0.45 * k, 18 + Math.sin(t * 5 + i) * 3, ref.w * size, ref.h * size);
    }
  });
}

/** Down from above, over a patch of ground. */
function shower(s: Stage, refs: readonly SpriteRef[], n: number, ms: number, spread = 3.2, size = 1.6, spin = 0): void {
  s.fx(ms, (u, _t, put) => {
    for (let i = 0; i < n; i++) {
      const v = (u * 1.6 - r(i, s.seed) * 0.6);
      if (v <= 0 || v >= 1) continue;
      const ref = refs[Math.floor(r(i + 40, s.seed) * refs.length)]!;
      const z = 170 * (1 - v) + (v > 0.8 ? Math.sin((v - 0.8) * 5 * Math.PI) * 10 : 0);
      put(ref, s.x + (r(i + 7, s.seed) - 0.5) * 2 * spread + Math.sin(v * 5 + i) * 0.14, s.y + (r(i + 19, s.seed) - 0.5) * spread, z + 4, ref.w * size, ref.h * size, spin * v * (i % 2 ? 1 : -1), v > 0.9 ? (1 - v) * 10 : 1);
    }
  });
}

/** Up and away, wandering. */
function rise(s: Stage, refs: readonly SpriteRef[], n: number, ms: number, size = 1.6): void {
  s.fx(ms, (u, t, put) => {
    for (let i = 0; i < n; i++) {
      const v = Math.min(1, u * (0.8 + r(i) * 0.5));
      const ref = refs[(i + (refs.length > 1 ? Math.floor(t * 9 + i) : 0)) % refs.length]!;
      put(ref, s.x + Math.sin(t * 1.7 + i * 1.3) * (0.3 + v * 1.6), s.y + Math.cos(t * 1.1 + i * 2.1) * v * 0.8, 8 + v * 110 + Math.sin(t * 6 + i) * 4, ref.w * size, ref.h * size, 0, v > 0.75 ? (1 - v) * 4 : 1);
    }
  });
}

/** In a line behind them, like ducklings. */
function follow(s: Stage, n: number, ms: number, each: (put: Put, i: number, x: number, y: number, hop: number, alpha: number) => void): void {
  const trail: Array<{ x: number; y: number }> = [];
  s.fx(ms, (u, t, put) => {
    const p = s.at();
    const last = trail[trail.length - 1];
    if (!last || Math.hypot(p.x - last.x, p.y - last.y) > 0.12) trail.push({ x: p.x, y: p.y });
    if (trail.length > 90) trail.shift();
    for (let i = 0; i < n; i++) {
      const q = trail[Math.max(0, trail.length - 1 - (i + 1) * 6)]!;
      // Standing about: they wait in a half circle
      const still = trail.length < (i + 1) * 6 + 1;
      const a = Math.PI * (0.15 + (0.7 * i) / Math.max(1, n - 1));
      const k = Math.min(1, u * 8, (1 - u) * 8);
      each(put, i, still ? s.x - Math.cos(a) * 1.1 : q.x, still ? s.y - Math.sin(a) * 0.8 : q.y, Math.abs(Math.sin(t * 7 + i * 0.8)) * 6, k);
    }
  });
}

function trailBehind(s: Stage, refs: readonly SpriteRef[], ms: number, size = 1.6): void {
  const [dx, dy] = vec(s.dir);
  s.fx(ms, (u, _t, put) => {
    for (let i = 0; i < 12; i++) {
      const v = u * 2 - i / 12;
      if (v <= 0 || v >= 1) continue;
      const ref = refs[i % refs.length]!;
      put(ref, s.x + dx * (i / 12) * 5 + (r(i) - 0.5) * 0.5, s.y + dy * (i / 12) * 5 + (r(i + 5) - 0.5) * 0.4, 14 + r(i + 9) * 14 + v * 10, ref.w * size, ref.h * size, v * 4 * (i % 2 ? 1 : -1), 1 - v);
    }
  });
}

const flame = () => [tint("flame", FLAME, "#f97316", "#fde047")];
const snow = () => tint("snow", ["#a#", "awa", "#a#"], "#bae6fd", "#7dd3fc");

// ── The cast ──

const COLD = ["C-c-cold!", "My tea has a lid on it. It is ice.", "Who opened the winter?", "Brrr. Nine out of ten."] as const;
const WIND = ["My hat!", "My papers!", "My OTHER hat!", "She does that every day."] as const;
const DANCE = ["♪", "♪ ~", "La la~ …why am I singing?", "♪ I can't see a thing ♪"] as const;
const DIZZY = ["The ground is on the left.", "Two moons. It is daytime.", "Whoa. Whoa whoa.", "I can hear purple."] as const;

const MIRACLES: ReadonlyArray<{ line: string; refs: () => SpriteRef[]; spin: number }> = [
  { line: "A miracle! It is raining frogs. Lady Suwako says they are hers.", refs: () => [tint("frog", FROG, "#65a30d", "#d9f99d")], spin: 0 },
  { line: "A miracle! Stars, in the daytime!", refs: () => RAINBOW.slice(1, 5).map(([a, b]) => tint("star", STAR, a, b)), spin: 5 },
  { line: "A miracle! …Leaves. It is a windy sort of miracle.", refs: () => [tint("leaf", LEAF, "#84cc16", "#4d7c0f"), tint("leaf", LEAF, "#f59e0b", "#b45309")], spin: 8 },
  { line: "A miracle! Cherry petals, out of season!", refs: () => [tint("petal", PETAL, "#fbcfe8", "#f472b6")], spin: 6 },
  { line: "A miracle! Somebody's omikuji are coming down. They all say “small blessing”.", refs: () => [tint("ofuda", OFUDA, "#fff", "#dc2626")], spin: 3 },
];

const TREASURES = [
  "Find me an umbrella that has never been forgotten.",
  "Bring me the last dumpling. Any plate. The last one.",
  "I want Tuesday. Not this one. That one.",
  "Find me a rabbit that is telling the truth.",
  "Bring me a quiet afternoon at the Hakurei Shrine.",
];

const PURPOSES = [
  "to be looked at by people who are waiting for something else",
  "holding down this exact piece of ground",
  "unclear, but it was expensive",
  "music. Do not ask me how",
  "keeping rain off a smaller thing",
  "to be borrowed by Marisa",
  "war. Or possibly soup",
  "reminding you of something you left at home",
];

const REMARKS = [
  "is standing very still and thinks nobody has noticed.",
  "looked at me. Then at the notebook. Then away.",
  "has the same shoes on as in my last life.",
  "is taller than on page twelve. Correct page twelve.",
  "said good morning. It was not entirely sincere.",
  "owes somebody something. It is in the walk.",
];

export const SIGNATURES: Readonly<Record<string, Signature>> = {
  reimu: {
    name: "Fantasy Nature", cooldown: 7000,
    show(s) {
      s.float(3600, 22);
      orbit(s, RAINBOW.map(([a, b]) => tint("ball", BALL, a, b)), 7, 3600, 1.15, 1.8);
      s.react(4, 1, ["She's doing it again. The floating.", "It isn't an incident, is it?"]);
    },
  },
  marisa: {
    name: "Master Spark", cooldown: 6000,
    show(s) {
      const [dx, dy] = vec(s.dir);
      const { x, y } = s;
      s.fx(1100, (u, t, put) => {
        const k = Math.min(1, u * 8, (1 - u) * 3);
        for (let i = 0; i < 18; i++) {
          const d = 0.7 + i * 0.42;
          const [a, b] = RAINBOW[(i + Math.floor(t * 20)) % 7]!;
          const w = (34 + Math.sin(t * 40 + i) * 5) * k * Math.min(1, 0.5 + i * 0.12);
          put(tint("disc", DISC, a, b), x + dx * d, y + dy * d, 17, w, w);
        }
        // The white core goes over all of it, so that it reads as one beam
        for (let i = 0; i < 18; i++) {
          const w = 19 * k * Math.min(1, 0.5 + i * 0.12);
          put(tint("disc", DISC, "#fffbe6", "#ffffff"), x + dx * (0.7 + i * 0.42), y + dy * (0.7 + i * 0.42), 17, w, w);
        }
      });
      burst(s, [tint("star", STAR, "#fde047", "#ca8a04")], 8, 2.4, 900, 1.8, 3);
      s.react(6, 2, ["That was my wall!", "Mind the laundry!", "Is it loud over there or is it just me?"], true);
    },
    act: (m) => void m.back(3, Flight.Toss),
  },
  yukari: {
    name: "Spiriting Away", cooldown: 5000,
    show(s) {
      const gap = s.prop("touhou/props/yukari_gap_rift.png");
      if (gap) s.fx(900, (u, _t, put) => {
        const k = Math.sin(u * Math.PI);
        put(gap, s.x, s.y, 26, gap.w * 0.9 * k, gap.h * 0.9);
      });
    },
    act: (m) => { if (!m.blink(6)) m.toast("There is nowhere to come out."); },
  },
  keine: {
    name: "Headbutt", cooldown: 5000,
    show(s) {
      const [dx, dy] = vec(s.dir);
      s.x += dx * 1.5;
      s.y += dy * 1.5;
      burst(s, [tint("star", STAR, "#fde047", "#ca8a04")], 8, 1.3, 700, 1.7, 2);
      s.react(2.6, 1, ["OW! I handed it IN!", "OW! It was *history* homework!", "My head! My *homework*!"], true);
    },
    act: (m) => void m.go(2, Flight.Dash),
  },
  patchouli: {
    name: "Royal Flare, briefly", cooldown: 8000,
    show(s) {
      orbit(s, RAINBOW.slice(0, 5).map(([a, b]) => tint("ice", ICE, a, b)), 5, 3000, 1.2, 1.9, 4.5);
      s.fx(3400, (u, _t, put) => {
        if (u < 0.86) return;
        const p = s.at();
        put(tint("page", PAGE, "#fff", "#7c5aa8"), p.x + 0.5, p.y, 40 + (u - 0.86) * 60, 12, 15, 0, (1 - u) * 7);
      });
      s.react(5, 1, ["Shh. She'll cough.", "Somebody get her a chair."]);
    },
    act: (m) => m.toast("Five elements, one breath. Then you have to sit down for a bit. Mukyu."),
  },
  eirin: {
    name: "Arrow, then Medicine", cooldown: 8000,
    show(s) {
      const shaft = tint("knife", KNIFE, "#cbd5e1", "#7f1d1d");
      s.fx(700, (u, _t, put) => put(shaft, s.x, s.y, 20 + u * u * 330, 12, 26));
      s.fx(2800, (u, t, put) => {
        if (u < 0.22) return;
        const refs = [tint("pill", PILL, "#ef4444", "#fef3c7"), tint("pill", PILL, "#3b82f6", "#e0f2fe"), tint("pill", PILL, "#22c55e", "#f0fdf4")];
        for (let i = 0; i < 22; i++) {
          const v = (u - 0.22) * 1.9 - r(i, s.seed) * 0.5;
          if (v <= 0 || v >= 1) continue;
          put(refs[i % 3]!, s.x + (r(i + 3) - 0.5) * 5, s.y + (r(i + 8) - 0.5) * 3, 4 + 190 * (1 - v), 12, 7, t * 6 + i, v > 0.9 ? (1 - v) * 10 : 1);
        }
      });
      s.react(5, 2, ["Twice a day, she said. From the *sky*.", "Is that one mine? It's purple.", "I feel better. I wasn't ill."]);
    },
    act: (m) => m.hurry(9000, "Fresh from the sky"),
  },
  nitori: {
    name: "Optical Camouflage", cooldown: 11000,
    show(s) {
      s.fade(6500, 0.13);
      rise(s, [tint("ball", BALL, "#bae6fd", "#38bdf8")], 9, 1200, 1.2);
    },
    act: (m) => m.toast("Optical camouflage: on. The boots still squeak."),
  },
  aya: {
    name: "Fastest in Gensokyo", cooldown: 4000,
    show(s) {
      trailBehind(s, [tint("feather", FEATHER, "#312e4a", "#1e1b2e"), tint("leaf", LEAF, "#84cc16", "#4d7c0f")], 1100, 1.9);
      s.react(5, 2, WIND, true);
    },
    act: (m) => void m.go(8, Flight.Dash),
  },
  sakuya: {
    name: "The World", cooldown: 14000,
    show(s) {
      const knife = tint("knife", KNIFE, "#94a3b8", "#1e3a8a");
      s.fx(3500, (u, _t, put) => {
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * TAU;
          // They hang there, and then they do not
          const d = u < 0.12 ? (u / 0.12) * 2.3 : u < 0.82 ? 2.3 : 2.3 + (u - 0.82) * 16;
          put(knife, s.x + Math.cos(a) * d, s.y + Math.sin(a) * d * 0.8, 20, 9, 18, Math.PI / 2 - a, u > 0.94 ? (1 - u) * 16 : 1);
        }
      });
    },
    act: (m) => m.stopTime(),
  },
  remilia: {
    name: "A Hundred Bats", cooldown: 5000,
    show(s) {
      const bats = [tint("batA", BAT_A, "#7f1d3a", "#ef4444"), tint("batB", BAT_B, "#7f1d3a", "#ef4444")];
      const [dx, dy] = vec(s.dir);
      s.fx(1500, (u, t, put) => {
        for (let i = 0; i < 14; i++) {
          const a = i * 2.4 + t * 2;
          const d = Math.sin(u * Math.PI) * (0.8 + r(i) * 1.2);
          put(bats[Math.floor(t * 10 + i) % 2]!, s.x + dx * 5 * Math.min(1, u * 2) + Math.cos(a) * d, s.y + dy * 5 * Math.min(1, u * 2) + Math.sin(a) * d * 0.7, 26 + Math.sin(t * 7 + i) * 12, 18, 10, 0, u > 0.85 ? (1 - u) * 6 : 1);
        }
      });
      s.fade(700, 0);
    },
    act: (m) => void m.go(5, Flight.Dash),
  },
  flandre: {
    name: "Four of a Kind", cooldown: 9000,
    show(s) {
      s.fx(5200, (u, _t, put) => {
        const p = s.at();
        const k = Math.min(1, u * 7, (1 - u) * 7);
        [[-1.05, 0.25], [1.05, 0.25], [0, 0.85]].forEach(([ox, oy]) => s.person(put, s.sheet, p.x + ox! * k, p.y + oy! * k, 16));
      });
      s.react(5, 2, ["Four?!", "I had one eye shut and there were STILL four.", "Which one do I run from?"]);
    },
  },
  cirno: {
    name: "Perfect Freeze", cooldown: 4500,
    show(s) {
      burst(s, [tint("ice", ICE, "#7dd3fc", "#0ea5e9")], 9, 2.6, 1100, 2);
      shower(s, [snow()], 26, 1900, 3.4, 2);
      s.react(4.5, 2, COLD, true);
    },
    act: (m) => void m.go(4, Flight.Slip),
  },
  alice: {
    name: "Doll Parade", cooldown: 9000,
    show(s) {
      const dress = [["#fde047", "#2563eb"], ["#fde047", "#dc2626"], ["#fcd34d", "#16a34a"], ["#fbbf24", "#9333ea"], ["#fef08a", "#111827"]] as const;
      follow(s, 5, 8000, (put, i, x, y, hop, k) => {
        const [a, b] = dress[i]!;
        put(tint(`doll${b}`, DOLL, a, b, "#ffe8d6"), x, y, 8 + hop, 15 * k, 17 * k);
      });
      s.react(4, 1, ["One of them bowed to me.", "Shanghai~", "The third one is out of step."]);
    },
  },
  youmu: {
    name: "Slash Clearing the Six Senses", cooldown: 4500,
    show(s) {
      const [dx, dy] = vec(s.dir);
      const blade = art("blade", BLADE, { w: "#ffffff", a: "#a7f3d0" });
      s.fx(520, (u, _t, put) => put(blade, s.x + dx * 2.4, s.y + dy * 2.4, 18, 170 * Math.min(1, u * 5), 12 * (1 - u), dy ? Math.PI / 2 : 0, 1 - u));
      s.fx(1500, (u, _t, put) => {
        if (u < 0.25) return;
        for (let i = 0; i < 12; i++) put(tint("petal", PETAL, "#fbcfe8", "#f472b6"), s.x + dx * (i / 12) * 5 + (r(i) - 0.5) * u, s.y + dy * (i / 12) * 5 + (r(i + 4) - 0.5) * u, 34 * (1 - u) + 4, 8, 8, u * 6 + i, 1 - u);
      });
      s.react(3.5, 1, ["You missed. …My sash!", "What did it cut?", "Next to nothing, apparently."]);
    },
    act: (m) => void m.go(5, Flight.Dash),
  },
  yuyuko: {
    name: "Butterfly Dream", cooldown: 7000,
    show(s) {
      s.float(3000, 14);
      rise(s, [tint("flyA", FLY_A, "#f9a8d4", "#c084fc"), tint("flyB", FLY_B, "#f9a8d4", "#c084fc")], 16, 3600, 1.7);
      s.react(5, 2, ["How pretty. Why am I cold?", "Don't touch them. Don't *follow* them.", "She's looking at my lunch."]);
    },
  },
  reisen: {
    name: "Lunatic Eyes", cooldown: 7000,
    show(s) {
      s.fx(1700, (u, _t, put) => {
        for (let j = 0; j < 3; j++) {
          const v = u * 1.5 - j * 0.2;
          if (v <= 0 || v >= 1) continue;
          for (let i = 0; i < 18; i++) put(tint("ball", BALL, "#f43f5e", "#9f1239"), s.x + Math.cos((i / 18) * TAU) * v * 4.4, s.y + Math.sin((i / 18) * TAU) * v * 3.4 + Math.sin(i * 2 + v * 9) * 0.15, 16, 9, 9, 0, 1 - v);
        }
      });
      s.react(5, 3, DIZZY, true);
    },
  },
  kaguya: {
    name: "Impossible Request", cooldown: 6000,
    show(s) {
      const jewels = RAINBOW.slice(0, 5).map(([a, b]) => tint("ball", BALL, a, b));
      s.fx(3000, (u, t, put) => {
        const p = s.at();
        const k = Math.min(1, u * 6, (1 - u) * 5);
        for (let i = 0; i < 5; i++) put(jewels[i]!, p.x + (i - 2) * 0.32, p.y, 52 + Math.sin(i * 0.8) * 9 + Math.sin(t * 3 + i) * 2, 13 * k, 13 * k);
      });
      s.react(5, 1, ["…How soon?", "I know a shop.", "She means it.", "The last fellow is still looking."]);
    },
    act: (m, seed) => m.toast(TREASURES[seed % TREASURES.length]!),
  },
  mokou: {
    name: "Fujiyama Volcano", cooldown: 7000,
    show(s) {
      const f = flame();
      s.fx(1700, (u, t, put) => {
        const z = 4 * 130 * u * (1 - u);
        for (let i = 0; i < 9; i++) {
          const v = (t * 2 + i / 9) % 1;
          put(f[0]!, s.x + Math.sin(i * 2.2 + t * 9) * 0.22, s.y, Math.max(6, z - v * 60), 20 * (1 - v * 0.6), 24 * (1 - v * 0.6), 0, 1 - v);
        }
        // Wings
        for (const side of [-1, 1]) for (let i = 1; i < 5; i++) put(f[0]!, s.x + side * i * 0.36, s.y, z + 16 + i * 7 * Math.sin(t * 12), 20 - i * 2, 24 - i * 2);
      });
      burst(s, f, 10, 1.8, 700, 2);
      s.react(5, 2, ["Again?", "She'll be down in a minute.", "I brought sweet potatoes, in case."]);
    },
    act: (m) => m.rise(),
  },
  sanae: {
    name: "A Miracle", cooldown: 7000,
    show(s) {
      const m = MIRACLES[s.seed % MIRACLES.length]!;
      shower(s, m.refs(), 26, 3000, 3.6, 2, m.spin);
      s.react(5, 2, ["Is this covered by the shrine's insurance?", "Ooh!", "That's the other mountain god's job."]);
    },
    act: (m, seed) => m.toast(MIRACLES[seed % MIRACLES.length]!.line),
  },
  suwako: {
    name: "Frog Leap", cooldown: 4500,
    show(s) {
      const frog = tint("frog", FROG, "#65a30d", "#d9f99d");
      s.fx(1300, (u, _t, put) => {
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * TAU;
          const hop = Math.abs(Math.sin(u * Math.PI * 3 + i));
          put(frog, s.x + Math.cos(a) * u * 2.4, s.y + Math.sin(a) * u * 1.8, 6 + hop * 18, 18, 12, 0, u > 0.85 ? (1 - u) * 6 : 1);
        }
      });
      s.react(3.5, 1, ["Kero?", "The puddle has a hat on.", "That was a *god*."], true);
    },
    act: (m) => void m.go(6, Flight.Leap),
  },
  akyuu: {
    name: "Take a Note", cooldown: 4000,
    show(s) {
      const page = tint("page", PAGE, "#fff", "#64748b");
      s.fx(1800, (u, t, put) => {
        const p = s.at();
        put(page, p.x + 0.55, p.y, 26 + Math.sin(t * 14) * 1.5, 16, 20, Math.sin(t * 14) * 0.08, u > 0.8 ? (1 - u) * 5 : 1);
      });
    },
    act: (m, seed) => {
      const who = m.who();
      m.toast(who ? `${m.clock()}. ${who} ${REMARKS[seed % REMARKS.length]!}` : `${m.clock()}. Nobody about. I shall remember it anyway.`);
    },
  },
  kosuzu: {
    name: "Youma Book, Wrong Page", cooldown: 9000,
    show(s) {
      const page = tint("page", PAGE, "#fff", "#b45309");
      burst(s, [page], 8, 1.6, 900, 1.7, 5);
      const things = ["touhou/props/kogasa_open.png", "touhou/props/paper_lantern_post.png", "touhou/props/tanuki_leaves.png"].map((p) => s.prop(p));
      follow(s, 3, 6500, (put, i, x, y, hop, k) => {
        const ref = things[i];
        if (ref) put(ref, x, y, ref.h * 0.22 + hop * 1.4, ref.w * 0.45 * k, ref.h * 0.45 * k, Math.sin(hop + i) * 0.12);
      });
      s.react(5, 2, ["Close it! Close the book!", "That lantern has feet.", "Is it due back today?"], true);
    },
    act: (m) => m.toast("You read one word aloud. Only one. They seem friendly."),
  },
  rinnosuke: {
    name: "Name and Purpose", cooldown: 3500,
    show(s) {
      const eye = tint("eye", EYE, "#d97706", "#92400e");
      s.fx(1300, (u, _t, put) => {
        const p = s.at();
        put(eye, p.x, p.y, 48, 22 * Math.min(1, u * 6), 15 * Math.min(1, u * 6), 0, u > 0.8 ? (1 - u) * 5 : 1);
      });
    },
    act: (m, seed) => m.toast(`Name: ${m.what() ?? "grass"}. Purpose: ${PURPOSES[seed % PURPOSES.length]!}.`),
  },
  mystia: {
    name: "Night Sparrow's Song", cooldown: 7000,
    show(s) {
      rise(s, [tint("note", NOTE, "#f0abfc", "#a21caf"), tint("note", NOTE, "#fde047", "#a16207"), tint("note", NOTE, "#7dd3fc", "#0369a1")], 14, 3200, 1.6);
      s.react(6.5, 5, DANCE, true);
    },
  },
  meiling: {
    name: "Rainbow Kick", cooldown: 4500,
    show(s) {
      const [dx, dy] = vec(s.dir);
      s.fx(1100, (u, _t, put) => {
        for (let i = 0; i < 17; i++) {
          const f = i / 17;
          if (f > u * 3) break;
          RAINBOW.forEach(([a, b], j) => j < 6 && put(tint("dot", ["aa", "aa"], a, b), s.x + dx * f * 4.4, s.y + dy * f * 4.4, 22 + Math.sin(f * Math.PI) * 26 - j * 4, 8, 5, 0, u > 0.6 ? (1 - u) * 2.5 : 1));
        }
      });
      s.react(3.5, 1, ["She's awake!", "Good form. Terrible aim.", "HAI-yah yourself!"], true);
    },
    act: (m) => void m.go(4, Flight.Leap),
  },
  ran: {
    name: "Twelve Generals", cooldown: 7000,
    show(s) {
      s.spin(2600);
      orbit(s, [tint("flame", FLAME, "#60a5fa", "#e0f2fe")], 9, 2800, 1.3, 1.8, 7);
      s.react(4.5, 2, ["Nine. I counted the tails and there were nine. Then there were *lots*.", "Chen would be so proud.", "She'll be dizzy at dinner."]);
    },
  },
  chen: {
    name: "Pounce", cooldown: 3500,
    show(s) {
      const paw = art("paw", ["# # #", "     ", " ### ", " ### "], { "#": "#7c4a2d" });
      const [dx, dy] = vec(s.dir);
      s.fx(2400, (u, _t, put) => {
        for (let i = 0; i < 6; i++) put(paw, s.x + dx * i * 0.6 + (i % 2 ? 0.14 : -0.14), s.y + dy * i * 0.6 + (dx ? (i % 2 ? 0.12 : -0.12) : 0), 2, 13, 10, 0, 1 - u);
      });
      s.react(8, 1, ["EEP! Cat!", "That was a very good one, Chen.", "My shoelace!"], true);
    },
    act: (m) => { if (!m.pounce(7)) m.go(3, Flight.Leap); },
  },
  wriggle: {
    name: "Firefly Hour", cooldown: 7000,
    show(s) {
      const fly = tint("dot", ["aa", "aa"], "#eaff7a", "#9adf3a");
      s.fx(4200, (u, sec, put) => {
        const at = s.at();
        for (let i = 0; i < 26; i++) {
          const a = i * 2.4 + sec * (0.5 + (i % 5) * 0.12), r = Math.min(1, u * 4) * (0.6 + (i % 7) * 0.42);
          const lit = Math.max(0, Math.sin(sec * 2.6 + i * 0.35));
          put(fly, at.x + Math.cos(a) * r, at.y + Math.sin(a) * r * 0.6, 14 + (i % 6) * 9 + Math.sin(sec * 1.7 + i) * 6, 2 + lit * 3, 2 + lit * 3, 0, (0.25 + lit * 0.75) * Math.min(1, (1 - u) * 4));
        }
      });
      s.react(5, 2, ["They are all blinking together!", "Is it summer?", "One of them is on my nose.", "Shh. Count them."]);
    },
  },
  yuuka: {
    name: "Everything in Bloom", cooldown: 9000,
    show(s) {
      const bloom = [["#ffd64a", "#6a3a12"], ["#f28aa8", "#fff0c0"], ["#ffffff", "#f0b93a"], ["#c08af0", "#ffe27a"]].map(([a, b]) => tint("petals", PETALS, a!, b!));
      s.fx(5200, (u, sec, put) => {
        const at = s.at();
        for (let i = 0; i < 34; i++) {
          // Outwards, one ring after the other
          const ring = 1 + Math.floor(i / 9), a = i * 2.4, up = Math.max(0, Math.min(1, u * 9 - ring * 0.7)), k = up * Math.min(1, (1 - u) * 5);
          if (k > 0) put(bloom[i % 4]!, at.x + Math.cos(a) * ring * 0.62, at.y + Math.sin(a) * ring * 0.45, 3 + Math.sin(sec * 2 + i) * 1.2, 11 * k, 11 * k, Math.sin(sec * 1.4 + i) * 0.3, k);
        }
      });
      s.react(5, 2, ["Mind where you put your feet. MIND WHERE YOU PUT YOUR FEET.", "It is December.", "They are all looking at me.", "Nobody move."]);
    },
  },
  koishi: {
    name: "Nobody's Here", cooldown: 11000,
    show(s) {
      s.fade(6500, 0.1);
      rise(s, [art("rose", ROSE, { a: "#fb7185", b: "#be123c", c: "#15803d" })], 9, 2600, 2);
      s.react(5, 2, ["…Was somebody here?", "I had the end of a sentence for someone.", "Why am I holding a rose?"]);
    },
    act: (m) => m.toast("Nobody is looking at you. Nobody was."),
  },
};
