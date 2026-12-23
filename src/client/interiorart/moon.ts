/** The Sea of Tranquillity, or near enough. No air: black sky, hard shadows, and footprints that stay. */
import type { InteriorDef } from "../../shared/interiors";
import { getRabbitSheet } from "../critters";
import { grain } from "./bamboo";
import { mood } from "./mood";
import { bayer, Dots, ellipse, makeCanvas, mulberry32, px, rect, type Ctx } from "./pixel";
import type { ArtObject, ArtPack, BakedZone, ViewRect } from "./types";

const T = 32;
export const MOON_SPRITES: ReadonlySet<string> = new Set(["moon_flag", "moon_car", "moon_mortar", "moon_golf", "moon_sign", "moon_rock"]);

const DUST = ["#3a3d4a", "#555967", "#737887", "#9297a5", "#b1b6c1", "#cfd3da"];
/** Centre and radius in tiles, from the south-west. The same as in `scripts/build_lost.py`. */
const CRATERS = [[8, 13, 3.2], [32, 14, 4.2], [17, 5, 2.6], [37, 5, 3], [25, 8, 1.8], [5, 5, 2]] as const;
const HORIZON = 8.2;
const EARTH = { x: 20.5, y: 7.5 };

function earth(g: Ctx, cx: number, cy: number, r: number): void {
  const ground = grain(21), sky = grain(33);
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = Math.hypot(x, y);
    if (d > r) continue;
    const z = Math.sqrt(1 - (d / r) ** 2);
    const u = x / r / (0.5 + z * 0.5), v = y / r;
    const land = ground(u * 2.6 + 5, v * 3 + 2);
    const cloud = sky(u * 3 + v * 2 + 9, v * 7);
    const lit = 0.25 + 0.95 * Math.max(0, (-x * 0.55 - y * 0.4) / r + z * 0.7);
    const c = cloud > 0.62 ? [236, 244, 250] : Math.abs(v) > 0.86 ? [230, 240, 246] : land > 0.56 ? [84, 142, 82] : [42, 104, 178];
    const k = Math.min(1.1, lit) + (bayer(x + 64, y + 64) - 0.5) * 0.08;
    g.fillStyle = `rgb(${c.map((q) => Math.max(0, Math.min(255, Math.round(q * k)))).join(",")})`;
    g.fillRect(Math.round(cx + x), Math.round(cy + y), 1, 1);
  }
}

function prop(sprite: string, g: Ctx): void {
  if (sprite === "moon_flag") {
    rect(g, 30, 6, 2, 56, "#d8dce4");
    rect(g, 32, 7, 26, 1, "#b0b4c0");
    for (let y = 0; y < 17; y++) rect(g, 32, 8 + y, 25 + Math.sin(y * 0.8) * 1.4, 1, y % 4 < 2 ? "#f2f0ec" : "#dcdad8");
    rect(g, 32, 8, 10, 8, "#c4c8d4");
    rect(g, 22, 40, 12, 14, "#ecd9a4");
    rect(g, 24, 43, 8, 1, "#8a3a3a");
    for (let i = 0; i < 3; i++) rect(g, 24, 46 + i * 2, 7, 1, "#6a5a4a");
  } else if (sprite === "moon_car") {
    for (const x of [8, 48]) {
      ellipse(g, x, 54, 8, 8, "#4a4d5a");
      ellipse(g, x, 54, 5, 5, "#8a8f9c");
      ellipse(g, x, 54, 2, 2, "#d8a040");
    }
    rect(g, 4, 42, 50, 6, "#c8b070");
    rect(g, 4, 42, 50, 2, "#eed89a");
    for (const x of [14, 28]) {
      rect(g, x, 28, 9, 14, "#8a8f9c");
      rect(g, x + 1, 29, 7, 12, "#b4b8c4");
    }
    rect(g, 46, 24, 2, 18, "#d8dce4");
    ellipse(g, 47, 20, 10, 4, "#e4e8f0");
    ellipse(g, 47, 19, 8, 2, "#a8b0c0");
    for (let i = 0; i < 5; i++) rect(g, 40 + (i % 2), 37 - i * 2, 7, 5, i % 2 ? "#fff2c8" : "#f4d8a0");
  } else if (sprite === "moon_mortar") {
    rect(g, 21, 44, 22, 16, "#6e5038");
    rect(g, 21, 44, 5, 16, "#8a6848");
    ellipse(g, 32, 44, 11, 5, "#a67c58");
  } else if (sprite === "moon_golf") {
    ellipse(g, 32, 58, 3, 3, "#ffffff");
    px(g, 33, 59, "#b0b4c0");
    rect(g, 42, 58, 9, 3, "#4a4d5a");
    rect(g, 43, 57, 7, 1, "#cfd3da");
  } else if (sprite === "moon_sign") {
    rect(g, 30, 24, 4, 38, "#8a8f9c");
    rect(g, 30, 24, 1, 38, "#cfd3da");
    for (const [y, s] of [[26, 1], [38, -1]] as const) {
      rect(g, 14, y, 36, 9, "#e8e4d8");
      rect(g, 14, y + 8, 36, 1, "#8a8478");
      for (let i = 0; i < 5; i++) rect(g, s > 0 ? 50 + i : 13 - i, y + i, 1, 9 - i * 2, "#e8e4d8");
      rect(g, 18, y + 3, 22, 1, "#4a4458");
      rect(g, 18, y + 5, 16, 1, "#4a4458");
    }
  } else {
    ellipse(g, 32, 52, 17, 11, DUST[1]!);
    ellipse(g, 29, 49, 13, 8, DUST[3]!);
    ellipse(g, 25, 46, 6, 3, DUST[5]!);
  }
}

export function createArtPack(): ArtPack {
  return {
    bake(def: InteriorDef): BakedZone {
      const w = def.width * T, h = def.height * T;
      const [background, g] = makeCanvas(w, h);
      rect(g, 0, 0, w, h, "#05060e");
      const r = mulberry32(14);
      for (let i = 0; i < 420; i++) px(g, r() * w, r() * HORIZON * T * 1.1, r() < 0.12 ? "#ffe2b0" : r() < 0.4 ? "#8c98c0" : "#e8eeff");
      earth(g, 21 * T, 6.4 * T, 66);
      const ridge = grain(4), broad = grain(5), fine = grain(6);
      const dots = new Dots(w, h);
      const line = (x: number) => HORIZON * T + Math.sin(x * 0.011) * 12 + Math.sin(x * 0.031 + 2) * 6 + ridge(x / 40, 1) * 14;
      const edge = Array.from({ length: w >> 1 }, (_, i) => line(i * 2));
      for (let y = Math.floor(Math.min(...edge) / 2) * 2; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const top = edge[x >> 1]!;
          if (y < Math.floor(top / 2) * 2) continue;
          const tx = x / T, ty = y / T;
          const n = broad(tx * 1.3, ty * 2) * 0.55 + fine(tx * 4.5, ty * 6) * 0.45;
          let v = 1.4 + n * 2.6;
          if (y < top + 5) v = 4.6;
          const by = def.height - ty;
          for (const [cx, cy, cr] of CRATERS) {
            const dx = tx - cx - 0.5, dy = (by - cy - 0.5) * 1.5;
            if (Math.abs(dx) > cr * 1.18 || Math.abs(dy) > cr * 1.18) continue;
            const d = Math.hypot(dx, dy) / cr;
            if (d > 1.18) continue;
            // Lit from the upper left: the near wall is dark, the far wall is bright
            const side = (dx * 0.7 - dy * 0.7) / (cr * Math.max(0.2, d));
            if (d > 0.82) v = d > 1 ? v + 1.2 - (d - 1) * 6 : 2.4 + side * 2.6;
            else v = Math.min(v, 1.9) - 0.7 + n + side * d * 0.9;
          }
          dots.put(x, y, DUST[Math.max(0, Math.min(5, Math.floor(v + bayer(x >> 1, y >> 1) * 0.5 - 0.25)))]!);
        }
      }
      dots.lay(g);
      for (let i = 0; i < 260; i++) {
        const x = r() * w, y = HORIZON * T + 30 + r() * (h - HORIZON * T - 30), s = 1 + Math.floor(r() * 4);
        rect(g, x + 1, y + 1, s + 2, s, "#33363f");
        rect(g, x, y, s, s, DUST[4]!);
        px(g, x, y, DUST[5]!);
      }
      // Bootprints round the flag. Nobody has touched them
      for (let i = 0; i < 22; i++) {
        const a = i * 0.55, d = 22 + i * 3.2;
        rect(g, 27.5 * T + Math.cos(a) * d, (def.height - 14.3) * T + Math.sin(a) * d * 0.55, 3, 5, "#4a4d5a");
      }
      // A puddle with the Earth in it
      const ex = EARTH.x * T, ey = (def.height - EARTH.y) * T;
      ellipse(g, ex, ey, 34, 18, DUST[1]!);
      ellipse(g, ex, ey + 1, 30, 15, "#0a1226");
      const objects: ArtObject[] = [];
      for (const p of def.props ?? []) {
        const [img, q] = makeCanvas(64, 64);
        prop(p.sprite, q);
        const baseY = (def.height - p.y) * T - 2;
        // Shadows up here are black, and go on for a while
        g.fillStyle = "rgba(6,8,18,.72)";
        for (let k = 0; k < 26; k++) g.fillRect(p.x * T + 8 + k * 2, baseY - 4 + k * 0.7, 16 - k * 0.4, 3);
        objects.push({ img, x: p.x * T - 16, y: baseY - 62, w: 64, h: 64, baseY });
      }
      const [prints, pg] = makeCanvas(w, h);
      let lx = NaN, ly = NaN, foot = 1;
      const mortar = def.props!.find((p) => p.id === "moon_mortar")!;
      return {
        background,
        objects,
        bgColor: "#05060e",
        drawUnder(c: Ctx, now: number): void {
          const t = now * 0.001;
          if (Number.isNaN(lx)) {
            lx = mood.px;
            ly = mood.py;
          }
          if (mood.moving && mood.lift < 4 && Math.hypot(mood.px - lx, mood.py - ly) > 15) {
            const a = Math.atan2(mood.py - ly, mood.px - lx);
            foot = -foot;
            rect(pg, mood.px - Math.sin(a) * 4 * foot - 2, mood.py + 13 + Math.cos(a) * 3 * foot, 4, 4, "rgba(40,43,54,.75)");
            rect(pg, mood.px - Math.sin(a) * 4 * foot - 2, mood.py + 13 + Math.cos(a) * 3 * foot, 4, 1, "rgba(210,214,222,.6)");
            lx = mood.px;
            ly = mood.py;
          }
          c.drawImage(prints, 0, 0);
          // The Earth in the puddle, in rows
          for (let i = -11; i <= 11; i++) {
            const half = Math.sqrt(121 - i * i) * 1.5;
            const off = Math.sin(t * 1.4 + i * 0.7) * 1.5;
            rect(c, ex - half + off, ey + 1 + i, half * 2, 1, i % 5 === 0 ? "#e4eef6" : i > 2 && i < 7 ? "#5a9a5a" : "#3a78c0");
          }
          const sheet = getRabbitSheet();
          const mx = (mortar.x + 0.5) * T, my = (def.height - mortar.y) * T - 22;
          const u = (t % 3.4) / 3.4;
          ellipse(c, mx, my - 4 * 74 * u * (1 - u), 9, 5, "#f6f2e6");
          if (sheet) for (const s of [0, 1]) {
            const up = Math.abs(Math.sin((t / 3.4) * Math.PI + (s * Math.PI) / 2)) * 20;
            c.drawImage(sheet, (up > 4 ? 2 : 0) * (sheet.width / 4), s * (sheet.height / 2), sheet.width / 4, sheet.height / 2, Math.round(mx + (s ? 16 : -40)), Math.round(my - 6 - up), 24, 27);
          }
        },
        drawOver(c: Ctx, now: number, v: ViewRect): void {
          // Something small goes by, a long way up
          const t = now * 0.001;
          const u = (t % 19) / 1.2;
          if (u < 1) for (let k = 0; k < 14; k++) {
            c.globalAlpha = (1 - k / 14) * (1 - u);
            px(c, v.minX + u * 420 - k * 4, 40 + u * 90 - k, "#ffffff");
          }
          c.globalAlpha = 1;
        },
      };
    },
  };
}
