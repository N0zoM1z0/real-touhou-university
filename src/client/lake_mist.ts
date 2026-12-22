/** Bands of pale mist that drift low over Misty Lake, thickest just before sunrise. Shared by both renderers. */

/** Tile centre, size in tiles, how far it wanders and how fast. Rows avoid the shrine islet so Cirno stays visible. */
export const MIST_BANDS: ReadonlyArray<{ x: number; y: number; w: number; h: number; drift: number; speed: number }> = [
  { x: -21, y: 12.5, w: 11, h: 1.6, drift: 2, speed: 0.05 },
  { x: -14, y: 9.8, w: 14, h: 2, drift: 4, speed: 0.036 },
  { x: -24, y: 8, w: 9, h: 1.5, drift: 2.5, speed: 0.058 },
  { x: -6, y: 7.2, w: 13, h: 1.9, drift: 3, speed: 0.043 },
  { x: -23, y: 2.6, w: 12, h: 1.8, drift: 3.5, speed: 0.04 },
  { x: -11, y: 1.2, w: 16, h: 2.2, drift: 5, speed: 0.032 },
  { x: -18, y: -1.4, w: 13, h: 1.7, drift: 4, speed: 0.047 },
  { x: 9, y: 1.4, w: 10, h: 1.5, drift: 3, speed: 0.05 },
  { x: 34, y: 9.4, w: 9, h: 1.4, drift: 2, speed: 0.054 },
];

const ease = (a: number, b: number, v: number) => {
  const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** 0..1 by the campus clock: full at first light, a trace at noon, gathering again after dark. */
export function mistAmount(minute: number): number {
  const dawn = ease(3 * 60, 5 * 60, minute) * (1 - ease(6.5 * 60, 9.5 * 60, minute));
  const late = ease(18 * 60, 22 * 60, minute) + (1 - ease(0, 4 * 60, minute)) * (minute < 5 * 60 ? 1 : 0);
  return Math.min(1, 0.24 + dawn * 0.76 + Math.min(1, late) * 0.3);
}

export const MIST_W = 256;
export const MIST_H = 40;
let sheet: HTMLCanvasElement | null = null;

/** One long wisp in three flat steps of white, its rim cut in 2px steps like the rest of the pixel art. */
export function mistSprite(): HTMLCanvasElement {
  if (sheet) return sheet;
  const c = document.createElement("canvas");
  c.width = MIST_W;
  c.height = MIST_H;
  const g = c.getContext("2d")!;
  g.fillStyle = "#f1f6f5";
  for (const [k, alpha] of [[1, 0.3], [0.7, 0.34], [0.38, 0.38]] as const) {
    g.globalAlpha = alpha;
    for (let x = 0; x < MIST_W; x += 2) {
      const u = (x / MIST_W) * 2 - 1;
      const taper = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(u) / (0.55 + 0.45 * k), 2.4)));
      const swell = 0.62 + 0.22 * Math.sin(x * 0.043 + k * 4) + 0.16 * Math.sin(x * 0.117 + k * 9);
      const up = Math.round((taper * swell * k * MIST_H) / 4) * 2;
      const down = Math.round((taper * (1.25 - swell) * k * MIST_H) / 5) * 2;
      if (up + down > 0) g.fillRect(x, MIST_H * 0.55 - up, 2, up + down);
    }
  }
  sheet = c;
  return c;
}

export const mistX = (i: number, tSec: number): number => {
  const b = MIST_BANDS[i]!;
  return b.x + Math.sin(tSec * b.speed + i * 2.1) * b.drift;
};
