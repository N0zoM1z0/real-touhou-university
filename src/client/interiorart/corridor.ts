/**
 * The corridor of Eientei. Everything in it repeats every `DOOR` tiles, and what is behind a door depends on how many
 * doors one has passed since coming in, so that being put back by a few of them does not show.
 */
import { boardAt, ROW0, ROWS } from "../../shared/cloth";
import { DOOR, PERIOD } from "../../shared/moon";
import type { InteriorDef } from "../../shared/interiors";
import { getRabbitSheet } from "../critters";
import { puff } from "./bamboo";
import { mood } from "./mood";
import { ellipse, hash2, makeCanvas, px, rect, text3x5, type Ctx } from "./pixel";
import type { ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;
export const CORRIDOR_SPRITES: ReadonlySet<string> = new Set();

const TOP = 96;
const SILL = 224;
const EDGE = 320;
const SHADE = "#b8824a";

/** Somebody behind paper, `g` moved to the middle of the door at the sill. */
function shadow(g: Ctx, kind: number, t: number): void {
  const head = (x: number, y: number, r: number) => ellipse(g, x, y, r, r, SHADE);
  const body = (x: number, y: number, w: number, h: number) => rect(g, x - w / 2, y - h, w, h, SHADE);
  if (kind === 0) {
    // On the floor in front of a screen, playing something
    body(-14, -4, 18, 20);
    head(-14, -31, 8);
    rect(g, -22, -34, 5, 26, SHADE);
    rect(g, -6, -16 + Math.sin(t * 14) * 0.8, 9, 4, SHADE);
    rect(g, 14, -24, 18, 14, "#fff6cc");
    rect(g, 15 + ((t * 9) % 14), -20 + Math.sin(t * 7) * 5, 2, 2, SHADE);
  } else if (kind === 1) {
    // Rabbits, carrying a very long rice cake
    for (const s of [-24, 0, 24]) {
      const up = Math.abs(Math.sin(t * 5 + s)) * 3;
      body(s, -2 - up, 10, 18);
      head(s, -24 - up, 6);
      rect(g, s - 4, -42 - up, 2, 14, SHADE);
      rect(g, s + 2, -42 - up, 2, 14, SHADE);
    }
    rect(g, -36, -22 - Math.abs(Math.sin(t * 5)) * 2, 72, 5, "#fff6e0");
  } else if (kind === 2) {
    // A tall hat with a cross on it, and a large syringe
    body(0, -2, 18, 34);
    head(0, -42, 8);
    rect(g, -8, -56, 16, 8, SHADE);
    rect(g, 12, -40 + Math.sin(t * 2) * 2, 24, 5, SHADE);
    rect(g, 36, -38 + Math.sin(t * 2) * 2, 7, 1, SHADE);
  } else if (kind === 3) {
    // Waving
    body(0, -2, 16, 28);
    head(0, -37, 8);
    const a = Math.sin(t * 6) * 0.5;
    for (let k = 0; k < 14; k++) rect(g, 8 + Math.cos(a + 0.9) * k, -28 - Math.sin(a + 0.9) * k, 3, 3, SHADE);
  } else if (kind === 4) {
    // Asleep, breathing
    const up = Math.sin(t * 1.4) * 2;
    ellipse(g, 4, -7, 30, 7 + up, SHADE);
    head(-30, -8, 7);
  } else if (kind === 5) {
    // You, on your way
    body(0, -2, 14, 22);
    head(0, -30, 7);
    rect(g, -12, -36, 24, 3, SHADE);
    rect(g, -6, -46, 12, 10, SHADE);
  }
}

/** Behind the ones that open by themselves. */
function room(g: Ctx, kind: number, t: number): void {
  if (kind === 0) {
    rect(g, -44, -96, 88, 96, "#0a1030");
    for (let i = 0; i < 40; i++) px(g, -44 + ((i * 37) % 88), -96 + ((i * 53) % 92), i % 5 ? "#c8d4ff" : "#ffe9b0");
    ellipse(g, 14, -58, 15, 15, "#f8f0cc");
    ellipse(g, 19, -62, 5, 4, "#dccf9c");
  } else if (kind === 1) {
    rect(g, -44, -96, 88, 60, "#8ec8e8");
    rect(g, -44, -40, 88, 40, "#2f7fa8");
    for (let i = 0; i < 6; i++) rect(g, -44, -36 + i * 6 + Math.sin(t * 2 + i) * 1.5, 88, 1, "#a8dcec");
    rect(g, -44, -6, 88, 6, "#ecd9a4");
  } else if (kind === 2) {
    // The same corridor. Somebody a very long way off is looking through a door
    for (let i = 0; i < 9; i++) {
      const k = 1 - i / 9;
      rect(g, -44 * k, -48 - 48 * k, 88 * k, 96 * k, i % 2 ? "#5a3c28" : "#d8b070");
    }
    rect(g, -1, -51, 3, 5, "#1b1230");
  } else {
    rect(g, -44, -96, 88, 96, "#caa86c");
    for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) rect(g, -42 + j * 12.4, -92 + i * 18, 11, 15, ["#8a3a3a", "#3a5a8a", "#4a7a4a", "#c9a03a"][(i * 3 + j) % 4]!);
    rect(g, -44, -4, 88, 4, "#5a3c28");
  }
}

/** Not quiet. */
function dorm(g: Ctx, t: number): void {
  rect(g, -44, -96, 88, 96, "#1c2140");
  rect(g, -44, -14, 88, 14, "#5a78b8");
  rect(g, -44, -14, 88, 4, "#dfe8f8");
  const u = (t * 0.9) % 1;
  rect(g, -30 + u * 60, -40 - Math.sin(u * Math.PI) * 22, 14, 9, "#f8f4ee");
  for (const s of [-9, 9]) {
    const up = Math.max(0, Math.sin(t * 6 + s)) * 6;
    ellipse(g, s, -20 - up, 7, 7, "#0e1230");
    rect(g, s - 5, -38 - up, 3, 14, "#0e1230");
    rect(g, s + 2, -38 - up, 3, 14, "#0e1230");
  }
}

/** Boards somebody has been over: the doors stand in them upside down. */
function polish(c: Ctx, now: number, v: ViewRect, h: number): void {
  for (let row = 0; row < ROWS; row++) {
    const y = h - (ROW0 + row + 1) * T;
    for (let x = Math.max(2, Math.floor(v.minX / T)); x * T < v.maxX; x++) {
      const left = mood.shine[boardAt(x, ROW0 + row)]! - now;
      if (left <= 0) continue;
      const a = Math.min(1, left / 25_000);
      c.globalAlpha = 0.2 * a;
      c.fillStyle = "#ffe2a8";
      c.fillRect(x * T, y, T, T);
      c.globalAlpha = 0.34 * a;
      c.fillStyle = "#fff4d2";
      const sweep = (now * 0.05 + x * 9 + row * 21) % 96;
      if (sweep < T) c.fillRect(x * T + Math.floor(sweep), y + 2, 3, T - 6);
      c.fillRect(x * T + 5, y + 5, 18, 1);
      c.fillRect(x * T + 12, y + 20, 15, 1);
    }
  }
  c.globalAlpha = 1;
}

export function createArtPack(): ArtPack {
  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width * T, h = def.height * T;
      const [background, g] = makeCanvas(w, h);
      rect(g, 0, 0, w, h, "#120c12");
      // Beams and ranma
      rect(g, 0, TOP - 40, w, 40, "#2a1c18");
      rect(g, 0, TOP - 10, w, 10, "#5a3c28");
      rect(g, 0, TOP - 10, w, 2, "#80583a");
      for (let x = 0; x < w; x += 8) rect(g, x + 2, TOP - 34, 3, 20, "#4a3226");
      for (let x = 0; x < w; x += DOOR * T) {
        rect(g, x - 5, TOP - 40, 10, SILL - TOP + 40, "#5a3c28");
        rect(g, x - 5, TOP - 40, 3, SILL - TOP + 40, "#7c563a");
      }
      rect(g, 0, SILL - 4, w, 8, "#5a3c28");
      rect(g, 0, SILL - 4, w, 2, "#80583a");
      // Boards, laid the long way and polished by thirteen hundred years of socks
      for (let y = SILL + 4; y < EDGE; y += 8) {
        for (let x = 0; x < w; x += 2) {
          const n = hash2(Math.floor((((x + (y / 8) * 74) % (PERIOD * T)) + PERIOD * T) / 128) % 8, y, 6);
          g.fillStyle = n < 0.3 ? "#7e583c" : n < 0.6 ? "#8a6244" : n < 0.85 ? "#966c4a" : "#a27652";
          g.fillRect(x, y, 2, 7);
        }
        rect(g, 0, y + 7, w, 1, "#5a3f2c");
      }
      rect(g, 0, SILL + 4, w, 7, "rgba(20,10,14,.45)");
      rect(g, 0, EDGE, w, 5, "#6e4e38");
      rect(g, 0, EDGE + 5, w, 4, "#2a1c18");
      // Night garden on the other side
      for (let y = EDGE + 9; y < h; y += 2) for (let x = 0; x < w; x += 2) {
        const n = hash2(Math.floor((x % (PERIOD * T)) / 6), Math.floor(y / 5), 2);
        rect(g, x, y, 2, 2, n < 0.4 ? "#122420" : n < 0.8 ? "#162c26" : "#1d382e");
      }
      for (let x = 0; x < w; x += 256) for (const [ox, oy, r] of [[60, 26, 20], [84, 34, 13], [190, 40, 16]] as const) {
        ellipse(g, x + ox, EDGE + oy, r, r * 0.55, "#26382f");
        ellipse(g, x + ox - 2, EDGE + oy - 3, r - 3, r * 0.4, "#3a5040");
      }
      // The way out
      rect(g, 0, TOP - 40, 58, EDGE - TOP + 40, "#120c12");
      rect(g, 50, TOP - 40, 10, EDGE - TOP + 40, "#7c563a");
      rect(g, 6, TOP, 44, SILL - TOP + 60, "#24405a");
      for (let i = 0; i < 26; i++) px(g, 8 + ((i * 17) % 40), TOP + 4 + ((i * 29) % 130), "#7ca890");
      const glow = puff(160, "255,206,128");
      const [paper, pg] = makeCanvas(56, 96);
      rect(pg, 0, 0, 56, 96, "#5a3c28");
      rect(pg, 3, 3, 50, 68, "#ffd88e");
      rect(pg, 7, 7, 42, 58, "#ffe4a8");
      rect(pg, 3, 74, 50, 19, "#7c563a");
      rect(pg, 3, 74, 50, 2, "#a07650");
      const lattice = (c: Ctx, x: number, y: number) => {
        for (let k = 1; k < 4; k++) rect(c, x + 3 + k * 12.5, y + 3, 1, 68, "#a8713c");
        for (let k = 1; k < 5; k++) rect(c, x + 3, y + 3 + k * 14, 50, 1, "#a8713c");
      };
      const open = new Map<number, number>();
      return {
        background,
        objects: [],
        bgColor: "#120c12",
        drawUnder(c: Ctx, now: number, v: ViewRect): void {
          const t = now * 0.001;
          const step = DOOR * T;
          for (let k = Math.max(1, Math.floor(v.minX / step)); k <= Math.min(def.width / DOOR - 1, Math.ceil(v.maxX / step)); k++) {
            // How many doors in, counting the ones one was put back by
            const n = k + mood.rounds * (PERIOD / DOOR);
            const cx = k * step + step / 2;
            const seed = hash2(n, 7, 3);
            const slides = n > 3 && hash2(n, 1, 8) < 0.2;
            const near = Math.abs(mood.px - cx) < 58;
            const was = open.get(n) ?? 0;
            const futons = k % 8 === 5;
            const u = futons ? 0.32 : slides ? Math.max(0, Math.min(1, was + (near ? 0.05 : -0.03))) : 0;
            if (slides && !futons) open.set(n, u);
            if (open.size > 40) open.clear();
            if (u > 0) {
              c.save();
              c.beginPath();
              c.rect(cx - 44, SILL - 100, 88, 96);
              c.clip();
              c.translate(cx, SILL - 4);
              if (futons) dorm(c, t);
              else room(c, Math.floor(seed * 4), t);
              c.restore();
            }
            for (const s of [0, 1]) {
              const x = Math.round(cx - 56 + s * 56 + (s ? 1 : -1) * u * 46);
              c.save();
              c.beginPath();
              c.rect(cx - 59, SILL - 101, 118, 98);
              c.clip();
              c.drawImage(paper, x, SILL - 100);
              c.restore();
            }
            if (u < 0.05 && seed > 0.28) {
              c.save();
              c.beginPath();
              c.rect(cx - 53, SILL - 97, 50, 68);
              c.rect(cx + 3, SILL - 97, 50, 68);
              c.clip();
              c.translate(cx, SILL - 27);
              shadow(c, Math.floor(hash2(n, 2, 5) * 6), t + n);
              c.restore();
            }
            if (u < 0.05) {
              lattice(c, cx - 56, SILL - 100);
              lattice(c, cx, SILL - 100);
            }
            // Which door this is, on a small wooden tag
            rect(c, k * step - 11, TOP + 6, 22, 11, "#c8a468");
            rect(c, k * step - 11, TOP + 6, 22, 1, "#e8cc98");
            const tag = String(n);
            text3x5(c, tag, k * step - tag.length * 2 + 1, TOP + 9, "#3a2418");
            if (n % 4 === 2) {
              if (now > mood.broken[n % 8 === 2 ? 0 : 1]!) vase(c, k * step + 1, SILL + 12, n);
              else for (let i = 0; i < 9; i++) rect(c, k * step - 13 + ((i * 11) % 27), SILL + 8 + ((i * 5) % 9), 3, 2, i % 3 ? "#4a6aa8" : "#f4b6c8");
            }
          }
          polish(c, now, v, h);
          const sheet = getRabbitSheet();
          if (sheet) {
            // Going the other way, always, and in a hurry
            const x = v.maxX + 60 - ((t * 74) % 1500);
            const up = Math.abs(Math.sin(t * 7)) * 9;
            c.drawImage(sheet, 2 * (sheet.width / 4), sheet.height / 2, sheet.width / 4, sheet.height / 2, Math.round(x), Math.round(EDGE - 26 - up), 20, 22);
          }
        },
        drawOver(c: Ctx, now: number, v: ViewRect): void {
          c.globalAlpha = 0.34;
          c.fillStyle = "#1a1030";
          c.fillRect(v.minX, v.minY, v.maxX - v.minX, v.maxY - v.minY);
          c.globalCompositeOperation = "lighter";
          const step = DOOR * T;
          for (let k = Math.max(1, Math.floor(v.minX / step) - 1); k * step < v.maxX + step; k++) {
            const n = k + mood.rounds * (PERIOD / DOOR);
            // One in a while is nearly out
            const weak = hash2(n, 4, 4) < 0.16 ? (Math.sin(now * 0.02 + n) > 0.2 ? 0.25 : 0.05) : 1;
            c.globalAlpha = 0.42 * weak * (0.95 + 0.05 * Math.sin(now * 0.004 + n));
            c.drawImage(glow, k * step + step / 2 - 120, SILL - 110, 240, 200);
          }
          c.globalCompositeOperation = "source-over";
          c.globalAlpha = 1;
        },
      };
    },
  };
}

function vase(c: Ctx, x: number, y: number, n: number): void {
  const tone = ["#4a6aa8", "#a84a5a", "#5a8a6a", "#a8864a"][Math.floor(n / 4) % 4]!;
  rect(c, x - 9, y - 2, 18, 4, "#3a2418");
  ellipse(c, x, y - 9, 7, 8, tone);
  rect(c, x - 3, y - 20, 6, 6, tone);
  rect(c, x - 5, y - 14, 2, 8, "rgba(255,255,255,.4)");
  for (let k = 0; k < 14; k++) rect(c, x + Math.sin(k * 0.3) * 3, y - 21 - k, 1, 1, "#5c4030");
  for (let k = 0; k < 5; k++) ellipse(c, x + Math.sin(k * 2.1) * 6, y - 26 - k * 2.4, 2, 2, k % 2 ? "#f4b6c8" : "#ffe2ea");
}
