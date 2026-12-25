/**
 * Yukari's house: wooden sills with nothing between them but what is usually kept in a gap, and twelve mats, wherever
 * those are at the moment (`mood.mats`, written by `client/mayohiga.ts`).
 */
import type { InteriorDef } from "../../shared/interiors";
import { ACROSS, EDGE, MATS, ROOM } from "../../shared/mats";
import { mood } from "./mood";
import { bayer, ellipse, hash2, makeCanvas, px, rect, text3x5, type Ctx } from "./pixel";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;
const SIDE = ROOM * T;
const DROP_MS = 170;
const VOID = ["#150a24", "#1d0f31", "#27153f", "#331c50"];
const WOOD = ["#2a1a18", "#4a3026", "#6e4a36", "#94694a"];
const STRAW = ["#6f7a42", "#87914e", "#9da65c", "#b4ba6e"];

export const MAYOHIGA_SPRITES: ReadonlySet<string> = new Set(["yk_tv", "yk_post", "yk_kotatsu", "yk_vending", "yk_tansu", "yk_sign", "yk_clock", "yk_phone", "yk_door"]);

function eye(g: Ctx, x: number, y: number, r: number, open: number, to: number): void {
  ellipse(g, x, y, r, r * 0.55 * open + 0.6, "#0d0518");
  if (open < 0.25) return;
  ellipse(g, x, y, r - 1, r * 0.55 * open - 0.4, "#e9dcf2");
  ellipse(g, x + to * r * 0.35, y, r * 0.42, Math.min(r * 0.42, r * 0.5 * open), "#a3182f");
  ellipse(g, x + to * r * 0.35, y, r * 0.18, Math.min(r * 0.3, r * 0.4 * open), "#1a0710");
}

/** One large mat with a number sewn on, so that one can see how soon it is the same one again. */
function mat(k: number): HTMLCanvasElement {
  const w = SIDE - 4, h = SIDE - 4;
  const [c, g] = makeCanvas(w, h + 6);
  rect(g, 0, 4, w, h + 2, "#3a3a20");
  rect(g, 0, h, w, 5, "#55582c");
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x += 2) {
    const n = hash2(x >> 1, y >> 1, k + 3) * 0.7 + (y % 3 === 0 ? -0.28 : 0.12) + bayer(x >> 1, y) * 0.2;
    rect(g, x, y, 2, 1, STRAW[n < 0.12 ? 0 : n < 0.5 ? 1 : n < 0.82 ? 2 : 3]!);
  }
  const cloth = ["#2f4a3a", "#4a2f52", "#2f3f5a", "#5a2f38"][k % 4]!;
  for (const y of [0, h - 8]) {
    rect(g, 0, y, w, 8, cloth);
    for (let x = 4; x < w; x += 10) rect(g, x, y + 3, 4, 2, "#c8a85a");
  }
  rect(g, 0, 0, w, 1, "#c8d084");
  // A seam: it is really two
  rect(g, 0, h / 2 - 1, w, 1, STRAW[0]!);
  rect(g, 0, h / 2, w, 1, STRAW[3]!);
  const tag = String(k + 1);
  rect(g, w - 17, h - 21, 13, 10, "#efe6cc");
  rect(g, w - 17, h - 12, 13, 1, "#b8a878");
  text3x5(g, tag, w - 11 - tag.length * 2, h - 18, "#6a2432");
  return c;
}

const box = (g: Ctx, x: number, y: number, w: number, h: number, c: string, lit: string, ink = "#1c1218"): void => {
  rect(g, x, y, w, h, ink);
  rect(g, x + 1, y + 1, w - 2, h - 2, c);
  rect(g, x + 1, y + 1, w - 2, 2, lit);
};

const PAINT: Record<string, { w: number; h: number; draw(g: Ctx): void }> = {
  yk_tv: { w: 34, h: 38, draw(g) {
    rect(g, 10, 0, 1, 8, "#8a8a98");
    rect(g, 22, 0, 1, 8, "#8a8a98");
    box(g, 1, 7, 32, 26, "#7a4a30", "#a06a46");
    rect(g, 4, 11, 20, 17, "#12202c");
    rect(g, 5, 12, 18, 15, "#5a92b4");
    for (let i = 0; i < 9; i++) rect(g, 6 + ((i * 7) % 16), 13 + ((i * 5) % 12), 1, 3, "#c8e4f0");
    rect(g, 5, 22, 18, 5, "#4a6a5a");
    for (const y of [12, 17]) ellipse(g, 28, y + 1, 2, 2, "#e4d4a8");
    rect(g, 6, 33, 3, 5, "#1c1218");
    rect(g, 25, 33, 3, 5, "#1c1218");
  } },
  yk_post: { w: 24, h: 48, draw(g) {
    box(g, 4, 10, 16, 32, "#c42a30", "#e65a54");
    ellipse(g, 12, 9, 11, 6, "#1c1218");
    ellipse(g, 12, 9, 10, 5, "#d83a3c");
    ellipse(g, 9, 7, 4, 2, "#f28a7a");
    rect(g, 7, 16, 10, 3, "#1c1218");
    rect(g, 7, 22, 10, 8, "#f0e8d8");
    rect(g, 9, 24, 6, 1, "#c42a30");
    rect(g, 11, 24, 2, 5, "#c42a30");
    box(g, 2, 41, 20, 6, "#8a2028", "#b03038");
  } },
  yk_kotatsu: { w: 60, h: 36, draw(g) {
    ellipse(g, 30, 23, 30, 12, "#1c1218");
    ellipse(g, 30, 22, 29, 11, "#a83a58");
    for (let i = 0; i < 9; i++) rect(g, 4 + i * 6, 20 + (i % 3) * 3, 3, 3, "#e8a0b4");
    box(g, 10, 6, 40, 14, "#94603c", "#c08a58");
    rect(g, 12, 9, 36, 8, "#a87048");
    for (const [x, y] of [[24, 7], [30, 7], [27, 3]] as const) {
      ellipse(g, x, y + 3, 4, 3, "#c85a18");
      ellipse(g, x - 1, y + 2, 2, 1, "#f8a848");
    }
    rect(g, 40, 9, 5, 5, "#e8f0f4");
  } },
  yk_vending: { w: 30, h: 54, draw(g) {
    box(g, 1, 1, 28, 51, "#c8d4e0", "#f0f6fa");
    rect(g, 4, 5, 22, 24, "#20344a");
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) {
      rect(g, 6 + i * 5, 7 + r * 11, 3, 7, ["#d84a4a", "#4aa86a", "#e8b84a", "#6a8ad8"][(i + r) % 4]!);
      rect(g, 6 + i * 5, 15 + r * 11, 3, 1, "#f8f4c8");
    }
    rect(g, 5, 33, 12, 4, "#8a98a8");
    rect(g, 21, 32, 4, 8, "#3a4a5a");
    rect(g, 5, 41, 20, 7, "#1c2430");
  } },
  yk_tansu: { w: 42, h: 42, draw(g) {
    box(g, 1, 3, 40, 36, "#6a3c26", "#94603c");
    for (let r = 0; r < 3; r++) {
      box(g, 4, 7 + r * 10, r === 1 ? 16 : 34, 9, "#7e4a30", "#a8704a");
      if (r === 1) box(g, 22, 17, 16, 9, "#7e4a30", "#a8704a");
      for (const x of r === 1 ? [12, 30] : [21]) rect(g, x - 3, 11 + r * 10, 6, 2, "#2a2a30");
    }
    rect(g, 1, 3, 4, 4, "#2a2a30");
    rect(g, 37, 3, 4, 4, "#2a2a30");
    rect(g, 29, 25, 2, 6, "#d880a8");
  } },
  yk_sign: { w: 44, h: 48, draw(g) {
    rect(g, 7, 20, 4, 28, "#4a5260");
    rect(g, 33, 20, 4, 28, "#4a5260");
    box(g, 0, 4, 44, 22, "#f4f2ea", "#ffffff");
    rect(g, 3, 9, 26, 3, "#22242c");
    rect(g, 3, 14, 18, 1, "#7a7c88");
    rect(g, 1, 18, 42, 4, "#7a3a9a");
    rect(g, 20, 17, 6, 6, "#f4f2ea");
  } },
  yk_clock: { w: 24, h: 60, draw(g) {
    box(g, 2, 6, 20, 52, "#5a3424", "#8a5a3c");
    rect(g, 6, 1, 12, 6, "#6e4430");
    ellipse(g, 12, 17, 7, 7, "#c8a048");
    ellipse(g, 12, 17, 6, 6, "#f4ecd4");
    rect(g, 12, 12, 1, 6, "#1c1218");
    rect(g, 12, 17, 4, 1, "#1c1218");
    rect(g, 7, 28, 10, 24, "#22140e");
    rect(g, 12, 28, 1, 14, "#c8a048");
    ellipse(g, 12, 44, 3, 3, "#e8c868");
  } },
  yk_phone: { w: 26, h: 36, draw(g) {
    box(g, 4, 16, 18, 18, "#7a4a30", "#a06a46");
    ellipse(g, 13, 13, 9, 7, "#16161c");
    rect(g, 1, 3, 24, 5, "#16161c");
    rect(g, 1, 5, 6, 6, "#16161c");
    rect(g, 19, 5, 6, 6, "#16161c");
    ellipse(g, 13, 13, 4, 4, "#d8d0c0");
    ellipse(g, 13, 13, 1, 1, "#16161c");
    rect(g, 4, 4, 14, 1, "#5a5a68");
  } },
  yk_door: { w: 32, h: 60, draw(g) {
    box(g, 1, 1, 30, 57, "#3a5a4a", "#5a806a");
    for (const [x, y, h] of [[5, 6, 18], [17, 6, 18], [5, 29, 24], [17, 29, 24]] as const) box(g, x, y, 10, h, "#46695a", "#2c463a", "#263a32");
    ellipse(g, 26, 31, 2, 2, "#e8c868");
  } },
};

export function createArtPack(): ArtPack {
  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width * T, h = def.height * T;
      const [background, g] = makeCanvas(w, h);
      for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) {
        const n = Math.sin(x / 140 + Math.sin(y / 90) * 1.7) * 0.5 + Math.sin(y / 110 - x / 260) * 0.5;
        rect(g, x, y, 4, 4, VOID[Math.max(0, Math.min(3, Math.floor((n + 1) * 1.7 + bayer(x >> 2, y >> 2) * 0.9 - 0.3)))]!);
      }
      // What one finds in a gap: signs for somewhere else
      for (let i = 0; i < 46; i++) {
        const x = hash2(i, 3, 1) * w, y = hash2(i, 5, 2) * h, k = i % 4;
        g.globalAlpha = 0.3;
        if (k === 0) { ellipse(g, x, y, 9, 9, "#8a2a3a"); rect(g, x - 6, y - 2, 12, 4, "#c8b8d0"); }
        else if (k === 1) { rect(g, x, y, 3, 34, "#6a6480"); rect(g, x - 9, y, 21, 9, "#5a6a9a"); }
        else if (k === 2) for (let j = 0; j < 6; j++) { rect(g, x + j * 9, y + j * 4, 7, 3, "#8a7aa8"); }
        else { ellipse(g, x, y, 7, 7, "#7a7490"); ellipse(g, x, y, 5, 5, "#2a1c40"); rect(g, x, y - 4, 1, 5, "#7a7490"); }
        g.globalAlpha = 1;
      }
      const x0 = EDGE * T, y0 = (def.height - EDGE) * T - ACROSS * SIDE;
      const beam = (x: number, y: number, bw: number, bh: number): void => {
        rect(g, x, y + 3, bw, bh, "rgba(8,3,14,.55)");
        rect(g, x, y, bw, bh, WOOD[1]!);
        rect(g, x, y, bw, 1, WOOD[3]!);
        rect(g, x, y + bh - 1, bw, 1, WOOD[0]!);
      };
      for (let i = 0; i <= ACROSS; i++) {
        beam(x0 - 3, y0 + i * SIDE - 3, ACROSS * SIDE + 6, 5);
        beam(x0 + i * SIDE - 3, y0 - 3, 5, ACROSS * SIDE + 6);
      }
      for (let r = 0; r <= ACROSS; r++) for (let c = 0; c <= ACROSS; c++) {
        rect(g, x0 + c * SIDE - 5, y0 + r * SIDE - 6, 9, 10, WOOD[0]!);
        rect(g, x0 + c * SIDE - 4, y0 + r * SIDE - 6, 7, 8, WOOD[2]!);
        rect(g, x0 + c * SIDE - 4, y0 + r * SIDE - 6, 7, 2, WOOD[3]!);
      }
      // Which room, on a tag hung from the sill
      for (let r = 0; r < ACROSS; r++) for (let c = 0; c < ACROSS; c++) {
        const x = x0 + c * SIDE + SIDE / 2, y = y0 + (ACROSS - 1 - r) * SIDE - 4, tag = String(r * ACROSS + c + 1);
        rect(g, x - 8, y - 1, 16, 9, "#c8a468");
        rect(g, x - 8, y - 1, 16, 1, "#e8cc98");
        text3x5(g, tag, x - tag.length * 2 + 1, y + 1, "#3a2418");
      }
      // The veranda, and the hole one came in by
      const vy = (def.height - 2) * T;
      rect(g, 12 * T - 4, vy + 4, 10 * T + 8, 2 * T - 4, WOOD[0]!);
      for (let y = vy + 4; y < h; y += 8) for (let x = 12 * T; x < 22 * T; x += 4) rect(g, x, y, 4, 7, WOOD[hash2(Math.floor((x + y * 9) / 90), y, 4) < 0.5 ? 2 : 3]!);
      for (const x of [12 * T - 4, 22 * T - 4]) rect(g, x, vy - 10, 8, 2 * T + 10, WOOD[2]!);
      rect(g, 14 * T, h - 14, 5 * T, 14, "#d8f0c0");
      for (let x = 14 * T; x < 19 * T; x += 3) rect(g, x, h - 14 - hash2(x, 1, 1) * 6, 2, 8, hash2(x, 2, 1) < 0.5 ? "#6aa04a" : "#8cc05c");

      const mats = Array.from({ length: MATS }, (_, k) => mat(k));
      const objects: ArtObject[] = [];
      for (const p of def.props ?? []) {
        const a = PAINT[p.sprite];
        if (!a) continue;
        const [img, c] = makeCanvas(a.w, a.h);
        a.draw(c);
        const base = (def.height - p.y) * T - 4;
        objects.push({ img, x: p.x * T + T / 2 - a.w / 2, y: base - a.h, w: a.w, h: a.h, baseY: base });
      }
      return {
        background,
        objects,
        bgColor: VOID[0]!,
        drawUnder(c: Ctx, now: number, v: ViewRect): void {
          const t = now * 0.001;
          for (let i = 0; i < 90; i++) {
            const x = hash2(i, 11, 4) * w, y = hash2(i, 13, 4) * h;
            if (x < v.minX - 20 || x > v.maxX + 20 || y < v.minY - 20 || y > v.maxY + 20) continue;
            const s = Math.sin(t * (0.25 + hash2(i, 1, 6) * 0.4) + i * 2.3);
            const open = s < -0.55 ? 0 : Math.min(1, (s + 0.55) * 4) * (Math.sin(t * 2.7 + i * 5) > 0.985 ? 0.1 : 1);
            if (open > 0) eye(c, Math.round(x), Math.round(y), 6 + hash2(i, 2, 6) * 8, open, Math.max(-1, Math.min(1, (mood.px - x) / 160)));
          }
          for (const [k, m] of mood.mats.entries()) {
            if (m.room < 0) continue;
            const x = x0 + (m.room % ACROSS) * SIDE + 2, y = y0 + (ACROSS - 1 - Math.floor(m.room / ACROSS)) * SIDE + 1;
            if (x > v.maxX || x + SIDE < v.minX || y > v.maxY || y + SIDE < v.minY - 40) continue;
            const u = Math.min(1, (now - m.at) / DROP_MS);
            c.drawImage(mats[k]!, x, Math.round(y - (1 - u * u) * 26));
            if (u < 1) continue;
            const puffs = 1 - (now - m.at - DROP_MS) / 260;
            if (puffs <= 0) continue;
            c.globalAlpha = puffs * 0.7;
            for (let i = 0; i < 8; i++) rect(c, x + 4 + i * 11, y + SIDE - 3 + (1 - puffs) * 7, 5, 3, "#e8dcb8");
            c.globalAlpha = 1;
          }
          for (let i = 0; i < 24; i++) px(c, v.minX + ((hash2(i, 1, 9) * 900 + t * 9 * (1 + (i % 3))) % Math.max(1, v.maxX - v.minX)), v.minY + ((hash2(i, 2, 9) * 700 - t * 6 + 9000) % Math.max(1, v.maxY - v.minY)), "#b48ad8");
        },
      };
    },
  };
}
