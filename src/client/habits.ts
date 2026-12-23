/**
 * What people are doing when nobody is asking them anything: Marisa and Aya up on their roofs, Meiling asleep on duty,
 * Reimu with her broom, and a parasol over whichever Scarlet is out in the sun. Shared by both renderers.
 */
import { Dir } from "../shared/protocol";
import { JOLT_SEC } from "../shared/bell";
import { napAt } from "../shared/toys";

export interface Perch {
  /** Building tile, offset from its centre and height above its foot, in world pixels. */
  readonly bx: number;
  readonly by: number;
  readonly dx: number;
  readonly up: number;
}

const PERCHES: Readonly<Record<string, Perch>> = {
  "characters/marisa.png": { bx: -31, by: 20, dx: 18, up: 106 },
  "characters/aya.png": { bx: 38, by: 16, dx: -14, up: 116 },
};

/** Faculty who sit on their own roof. They still talk to whoever stands below. */
export function perchOf(sprite: string, isNpc: boolean, moving: boolean): Perch | null {
  return isNpc && !moving ? (PERCHES[sprite] ?? null) : null;
}

/** The tile to click for: whoever is drawn up on a roof at `tile`, or the tile itself. */
export function clickThroughPerch(
  tile: { x: number; y: number },
  people: Iterable<{ x: number; y: number; isNpc: boolean; moving: boolean; skinIdx: number }>,
  spriteOf: (skinIdx: number) => string
): { x: number; y: number } {
  for (const e of people) {
    const p = perchOf(spriteOf(e.skinIdx), e.isNpc, e.moving);
    if (p && Math.hypot(tile.x - (p.bx + p.dx / 32), tile.y - (p.by - 0.5 + p.up / 32)) <= 1.1) return { x: Math.round(e.x), y: Math.round(e.y) };
  }
  return tile;
}

/** The server clock Meiling naps by, so that she wakes at the same moment for everybody. */
export const napping = {
  clock: 0,
  /** When the bell last woke her, by the same clock, and who was at the rope if it was not us. */
  jolt: -Infinity,
  by: null as string | null,
};

/** Her nap, bells included. */
export function napNow(clock: number): { asleep: boolean; into: number } {
  const since = clock - napping.jolt;
  return since >= 0 && since < JOLT_SEC ? { asleep: false, into: since } : napAt(clock);
}

/** Meiling, between visitors. */
export function dozing(sprite: string, isNpc: boolean, busy: boolean): string {
  if (!isNpc || busy || sprite !== "characters/meiling.png") return "";
  const nap = napNow(napping.clock);
  return nap.asleep ? "z ".repeat(Math.min(3, 1 + Math.floor(nap.into / 0.5))).trim() : "";
}

/** How far a parasol pushes the name plate up, in world pixels. */
export const PARASOL_HEADROOM = 22;

export type Accessory = "parasol" | "broom";

export function accessoryOf(sprite: string, isNpc: boolean, moving: boolean, talking: boolean, riding: boolean, sun: boolean): Accessory | null {
  if (riding) return null;
  if (sun && (sprite === "characters/remilia.png" || sprite === "characters/flandre.png")) return "parasol";
  if (isNpc && !moving && !talking && sprite === "characters/reimu.png") return "broom";
  return null;
}

/** Where the accessory's sprite goes, from the character's centre, in world pixels (+y down). */
export function accessoryOffset(kind: Accessory, dir: Dir, now: number): { x: number; y: number } {
  if (kind === "parasol") return { x: -21 + (dir === Dir.Left ? -2 : dir === Dir.Right ? 2 : 0), y: -39 };
  return { x: 3 + Math.round(Math.sin(now * 0.005) * 4), y: -10 };
}

const sheets = new Map<Accessory, HTMLCanvasElement>();

export function accessorySprite(kind: Accessory): HTMLCanvasElement {
  let c = sheets.get(kind);
  if (c) return c;
  c = document.createElement("canvas");
  const g = c.getContext("2d")!;
  const box = (x: number, y: number, w: number, h: number, fill: string) => {
    g.fillStyle = fill;
    g.fillRect(x, y, w, h);
  };
  if (kind === "parasol") {
    c.width = 42;
    c.height = 44;
    box(20, 0, 2, 4, "#3a2030");
    // Dome: rows widen quickly, then the lace edge
    for (let y = 0; y < 14; y++) {
      const half = Math.round(20 * Math.sqrt(1 - Math.pow(1 - (y + 1) / 14, 2)));
      box(21 - half - 1, y + 3, half * 2 + 2, 1, "#3a2030");
      for (let x = -half; x < half; x++) {
        const rib = Math.floor(((x + half) / Math.max(1, half * 2)) * 6);
        box(21 + x, y + 3, 1, 1, rib % 2 ? "#f6d3dc" : y < 4 ? "#fffafa" : "#fbeaee");
      }
    }
    for (let x = 1; x < 41; x += 4) {
      box(x, 17, 4, 3, "#3a2030");
      box(x + 1, 16, 2, 3, "#fffafa");
    }
    box(9, 13, 4, 3, "#c81e3a");
    box(29, 13, 4, 3, "#c81e3a");
    box(26, 20, 2, 22, "#3a2030");
  } else {
    c.width = 18;
    c.height = 26;
    // A bamboo broom, held low
    for (let i = 0; i < 16; i++) {
      box(3 + Math.floor(i / 3), i, 3, 1, "#3a2a18");
      box(4 + Math.floor(i / 3), i, 1, 1, "#c79a58");
    }
    box(7, 15, 6, 2, "#a02438");
    for (let y = 0; y < 8; y++) {
      const w = 6 + y;
      box(9 - Math.floor(w / 2) + 1, 17 + y, w, 1, "#5a4020");
      for (let x = 1; x < w - 1; x += 2) box(9 - Math.floor(w / 2) + 1 + x, 17 + y, 1, 1, "#d8b06a");
    }
  }
  sheets.set(kind, c);
  return c;
}
