/**
 * Rides under (and over) their riders. The sheets come from `scripts/draw_rides.py`: 64 x 56 cells, two frames behind
 * the rider and two in front, facing right, down and up.
 */
import { Dir, type VehicleKind } from "../shared/protocol";
import { Ride, rideSpec } from "../shared/rides";
import { charmOf, paintOf } from "../shared/kit";
import type { SpriteRef } from "./sprites";

export const RIDE_W = 64;
export const RIDE_H = 56;
/** Middle of a cell above the ground. */
export const RIDE_MID = 14;
/** The rider's centre in a cell. */
export const RIDE_CX = 32;
export const RIDE_CY = 30;

export interface RideLook {
  /** How far off the ground the rider sits, in pixels. */
  lift: number;
  /** Seat, forward of the middle when seen from the side. */
  seat: number;
  /** Rows of the rider hidden behind the ride. */
  crop: number;
  /** Bobs in the air rather than rolling. */
  hover: boolean;
  /** Half the width of the shadow. */
  shadow: number;
  /** A second seat this far behind, in tiles; without one the passenger is towed. */
  pillion?: number;
  /** The first three passengers sit in front, in the tray. */
  tray?: boolean;
  /** On their own two feet: pushing rather than riding. */
  walks?: boolean;
}

const PLAIN: RideLook = { lift: 0, seat: 0, crop: 0, hover: false, shadow: 9 };
const LOOKS: ReadonlyArray<RideLook> = [
  PLAIN,
  { lift: 4, seat: 0, crop: 3, hover: true, shadow: 17, pillion: 0.5 },
  { lift: 5, seat: -2, crop: 3, hover: false, shadow: 17, pillion: 0.42 },
  { lift: 8, seat: 0, crop: 0, hover: false, shadow: 11 },
  { lift: 5, seat: 0, crop: 5, hover: true, shadow: 17, pillion: 0.4 },
  { lift: 7, seat: -3, crop: 3, hover: false, shadow: 18, pillion: 0.4 },
  { lift: 0, seat: 0, crop: 0, hover: false, shadow: 12, walks: true, tray: true },
  { lift: 4, seat: -2, crop: 8, hover: false, shadow: 14 },
  { lift: 7, seat: 0, crop: 0, hover: true, shadow: 16, pillion: 0.4 },
  { lift: 5, seat: -4, crop: 3, hover: false, shadow: 19, pillion: 0.42 },
  { lift: 3, seat: -4, crop: 6, hover: true, shadow: 1 },
  { lift: 0, seat: 0, crop: 0, hover: true, shadow: 1 },
  { lift: 38, seat: 0, crop: 0, hover: false, shadow: 1 },
];

/** What a UFO can turn out to be. The sheets are `ufo0` onwards. */
const UFOS: ReadonlyArray<RideLook> = [
  { lift: 5, seat: 0, crop: 5, hover: true, shadow: 17, pillion: 0.4 },
  { lift: 7, seat: 0, crop: 8, hover: true, shadow: 13 },
  { lift: 4, seat: -3, crop: 9, hover: true, shadow: 17 },
  { lift: 6, seat: 0, crop: 5, hover: true, shadow: 17, pillion: 0.4 },
  { lift: 3, seat: 0, crop: 10, hover: true, shadow: 15 },
  { lift: 2, seat: 0, crop: 0, hover: true, shadow: 15 },
];
/** Drawn numbers from here on are UFOs. */
const UFO_BASE = 32;
/** Drawn for a ride that has been eaten from under somebody. */
const NOTHING = 48;
const ON_AIR: RideLook = { lift: 7, seat: 0, crop: 5, hover: true, shadow: 9 };
/** Who has not been told yet, 0 being us. */
export const unmade = new Set<number>();
const EYES = Math.floor(Math.random() * 1e6);

/** The ride as this pair of eyes sees it. It never stays what it was for long. */
export function seen(ride: VehicleKind, rider: number, now: number, kit = mine): VehicleKind {
  if (ride > 0 && unmade.has(rider)) return NOTHING as VehicleKind;
  // The kit rides along above the low byte. Nobody could agree what colour the UFO was, so it has none
  if (ride !== Ride.Ufo) return (ride > 0 && ride <= Ride.Motorcycle ? ride | ((kit & 63) << 8) : ride) as VehicleKind;
  const h = Math.imul(EYES + rider * 7919 + Math.floor(now / 38_000) * 104_729, 0x9e3779b1) >>> 16;
  return (UFO_BASE + (h % UFOS.length)) as VehicleKind;
}

let mine = 0;
/** Our own, which the drawing code has no entity to ask about. */
export function setMyKit(kit: number): void {
  mine = kit;
}

const ABOARD: RideLook = { lift: -4, seat: 0, crop: 13, hover: false, shadow: 1 };
const CUSHION: RideLook = { lift: 3, seat: 0, crop: 4, hover: true, shadow: 11 };
const BEHIND: RideLook = { lift: 5, seat: 0, crop: 5, hover: false, shadow: 1 };

export function rideLook(drawn: number): RideLook {
  const ride = drawn & 255;
  if (ride === NOTHING) return ON_AIR;
  return LOOKS[ride] ?? UFOS[ride - UFO_BASE] ?? (ride === Ride.Aboard ? ABOARD : ride === Ride.Tow ? CUSHION : ride === Ride.Pillion ? BEHIND : PLAIN);
}

/** Empty when there is nothing to draw but the rider. */
export function rideSheet(drawn: number): string {
  const ride = drawn & 255;
  if (ride === NOTHING) return "";
  if (ride >= UFO_BASE) return `rides/ufo${ride - UFO_BASE}.png`;
  if (ride === Ride.Ski) return "rides/ski.png";
  const { key } = rideSpec(ride);
  return key && `rides/${key}.png`;
}

/** The sheet, with whatever Nitori has done to it. */
export function rideArt(get: (path: string) => SpriteRef | null, drawn: number): SpriteRef | null {
  const path = rideSheet(drawn);
  const ref = path ? get(path) : null;
  if (!ref || drawn < 256) return ref;
  let art = done.get(drawn);
  if (!art) {
    if (done.size >= 48) done.delete(done.keys().next().value!);
    done.set(drawn, (art = workshop(ref, drawn & 255, paintOf(drawn >> 8), charmOf(drawn >> 8))));
  }
  return art;
}

const done = new Map<number, SpriteRef>();

/** Which of its colours is the coat: a hue, and how far either side of it. */
const COATS: ReadonlyArray<readonly [hue: number, spread: number] | null> = [null, [42, 9], [178, 12], [355, 12], null, [29, 9], [32, 7], [205, 13], [346, 16], [272, 8]];
/** Hue, saturation, and lightness as `a + b * l`. */
const COLOURS: ReadonlyArray<readonly [h: number, s: number, a: number, b: number]> = [
  [0, 0, 0, 1], [355, 0.68, 0, 0.95], [42, 0.86, 0.05, 1], [112, 0.42, 0, 0.88], [174, 0.66, 0, 0.92], [210, 0.66, 0.05, 0.95], [272, 0.5, 0.04, 0.92], [262, 0.16, 0.03, 0.5],
];
/** Where a charm hangs from, facing right, down and up. */
const HOOKS: ReadonlyArray<ReadonlyArray<readonly [x: number, y: number]>> = [
  [], [[50, 39], [38, 42], [38, 36]], [[47, 31], [40, 30], [40, 34]], [[40, 40], [40, 40], [40, 40]], [], [[50, 35], [40, 38], [40, 36]], [[50, 35], [42, 34], [42, 34]], [[24, 36], [23, 36], [23, 36]], [[44, 44], [44, 44], [44, 44]], [[43, 29], [42, 31], [41, 38]],
];

/** Paint it, then hang the charm on, one cell at a time. */
function workshop(ref: SpriteRef, ride: number, paint: number, charm: number): SpriteRef {
  const c = document.createElement("canvas");
  c.width = RIDE_W * 4;
  c.height = RIDE_H * 3;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(ref.img, ref.sx, ref.sy, c.width, c.height, 0, 0, c.width, c.height);
  const coat = COATS[ride];
  if (paint > 0 && coat) {
    const px = g.getImageData(0, 0, c.width, c.height);
    const d = px.data;
    const [h, s, a, b] = COLOURS[paint]!;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3]! < 128) continue;
      const hi = Math.max(d[i]!, d[i + 1]!, d[i + 2]!);
      const lo = Math.min(d[i]!, d[i + 1]!, d[i + 2]!);
      const l = (hi + lo) / 510;
      // Not the outline, and nothing grey
      if (l < 0.17 || hi - lo < 26) continue;
      const off = Math.abs(((hueOf(d[i]!, d[i + 1]!, d[i + 2]!, hi, hi - lo) - coat[0] + 540) % 360) - 180);
      if (off > coat[1]) continue;
      const nl = Math.min(0.94, a + b * l);
      const k = s * Math.min(nl, 1 - nl);
      const ch = (n: number) => {
        const t = (n + h / 30) % 12;
        return Math.round(255 * (nl - k * Math.max(-1, Math.min(t - 3, 9 - t, 1))));
      };
      d[i] = ch(0);
      d[i + 1] = ch(8);
      d[i + 2] = ch(4);
    }
    g.putImageData(px, 0, 0);
  }
  const hooks = HOOKS[ride];
  if (charm > 0 && hooks) {
    for (let row = 0; row < 3; row++) {
      for (let f = 0; f < 2; f++) {
        const at = hooks[row];
        if (at) hang(g, charm, (2 + f) * RIDE_W + at[0], row * RIDE_H + at[1], f);
      }
    }
  }
  return { img: c, sx: 0, sy: 0, w: c.width, h: c.height };
}

function hueOf(r: number, g: number, b: number, hi: number, d: number): number {
  return ((hi === r ? (g - b) / d + 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60) % 360;
}

/** Rows of a charm: colour by letter, a dot for nothing. */
const CHARM_ART: ReadonlyArray<ReadonlyArray<string>> = [
  [],
  ["..ww..", ".www..", "..www.", ".www..", "..www.", "..ww.."],
  ["..ll..", ".lggg.", ".ggdg.", ".gggg.", ".gdgg.", "..gg.."],
  ["..w...", ".wcw..", "wccbw.", ".cbc..", "..b..."],
  [".ppp..", ".ppp..", ".www..", ".www..", ".lll..", ".lll..", "..o..."],
  ["..y...", ".yyy..", ".yyo..", "yyyyo.", "..r..."],
  ["..k...", ".kkk..", ".www..", "kkkkkk"],
];
const INKS: Readonly<Record<string, string>> = { w: "#faf6f0", l: "#a8d878", g: "#5aa048", d: "#3c7838", c: "#c8f0ff", b: "#78beff", p: "#f9a8d4", o: "#b27a24", y: "#f2c24a", r: "#d63c4a", k: "#342c48" };

/** The charm on its string. It swings a pixel. */
export function hang(g: CanvasRenderingContext2D, charm: number, x: number, y: number, frame: number): void {
  const art = CHARM_ART[charm] ?? [];
  g.fillStyle = "#1e1228";
  g.fillRect(x, y, 1, 3);
  const left = x - 3 + frame;
  const top = y + 3;
  for (const pass of [0, 1]) {
    art.forEach((line, j) => {
      for (let i = 0; i < line.length; i++) {
        const ink = INKS[line[i]!];
        if (!ink) continue;
        if (pass) {
          g.fillStyle = ink;
          g.fillRect(left + i, top + j, 1, 1);
        } else g.fillRect(left + i - 1, top + j - 1, 3, 3);
      }
    });
  }
}

/** One cell of a sheet. */
export function rideCell(ref: SpriteRef, dir: Dir, frame: number, front: boolean): SpriteRef {
  const row = dir === Dir.Down ? 1 : dir === Dir.Up ? 2 : 0;
  return { img: ref.img, sx: ref.sx + ((front ? 2 : 0) + frame) * RIDE_W, sy: ref.sy + row * RIDE_H, w: RIDE_W, h: RIDE_H };
}

export class VehicleRenderer {
  constructor(private readonly get: (path: string) => SpriteRef | null) {}

  draw(ctx: CanvasRenderingContext2D, cx: number, cy: number, dir: Dir, ride: VehicleKind, frame: number, front: boolean): void {
    const ref = rideArt(this.get, ride);
    if (!ref) return;
    const row = dir === Dir.Down ? 1 : dir === Dir.Up ? 2 : 0;
    const sx = ref.sx + ((front ? 2 : 0) + frame) * RIDE_W;
    const sy = ref.sy + row * RIDE_H;
    if (dir !== Dir.Left) {
      ctx.drawImage(ref.img, sx, sy, RIDE_W, RIDE_H, cx - RIDE_CX, cy - RIDE_CY, RIDE_W, RIDE_H);
      return;
    }
    ctx.scale(-1, 1);
    ctx.drawImage(ref.img, sx, sy, RIDE_W, RIDE_H, -cx - RIDE_CX, cy - RIDE_CY, RIDE_W, RIDE_H);
    ctx.scale(-1, 1);
  }
}
