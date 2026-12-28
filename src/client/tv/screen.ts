/**
 * The glass (`screen.ts`): a picture of somewhere else on campus, drawn from the ground, what stands on it and whoever
 * is said to be there. It draws what it is given and decides nothing.
 */
import type { TownGrid } from "../../shared/grid";
import type { Dir } from "../../shared/protocol";
import type { SortedPlacement } from "../renderer";
import type { SpriteBank, SpriteRef } from "../sprites";
import type { TileMapRenderer } from "../tilemap";
import type { Billboard } from "../toys";

/** What the set needs of the campus, wherever one is standing. */
export interface Scenery {
  grid: TownGrid;
  tilemap: TileMapRenderer | null;
  /** Buildings, and whatever else stands about. */
  things: ReadonlyArray<ReadonlyArray<SortedPlacement>>;
  sprites: SpriteBank;
}

export interface Figure {
  x: number;
  y: number;
  sheet: string;
  dir: Dir;
  moving: boolean;
  /** A leaf on the head, where a disguise was. */
  leaf?: boolean;
  wave?: boolean;
  /** Not quite here. */
  faint?: boolean;
}

export interface Bubble {
  x: number;
  y: number;
  text: string;
  /** Thought, and not said aloud. */
  thought: boolean;
}

export interface Picture {
  cam: { x: number; y: number };
  figures: Figure[];
  /** What the toys have put up. */
  props: ReadonlyArray<Billboard>;
  bubbles: Bubble[];
  /** Where a second look shows something under somebody's feet. */
  gaps: ReadonlyArray<{ x: number; y: number }>;
  wisps: ReadonlyArray<{ x: number; y: number }>;
  /** The campus clock, in minutes. */
  minute: number;
  inside: boolean;
  late: boolean;
  /** All the colour goes, but for these. */
  still: Figure[] | null;
  /** The set out on the campus, should it be in its own picture. */
  set: { x: number; y: number; ref: SpriteRef };
  /** A knock, and how far along (0 to 1). */
  knock: { x: number; y: number; t: number } | null;
  splats: ReadonlyArray<{ u: number; v: number; colour: string; t: number }>;
}

/** Where the little screen is on the picture of the set. */
export const SET_GLASS = { x: 5, y: 10, w: 19, h: 14 } as const;
const TS = 32;
const TALL = 9 * TS;

export class Screen {
  readonly canvas = document.createElement("canvas");
  private readonly g = this.canvas.getContext("2d")!;
  private readonly snow = document.createElement("canvas");
  /** The left and top edge of the last picture, in world pixels, and how much it was blown up. */
  private view = { left: 0, top: 0, scale: 1, originX: 0, maxY: 0 };

  /** As many pixels as it is shown at. False if it cannot be seen. */
  private fit(): boolean {
    const k = Math.min(2, window.devicePixelRatio || 1), w = Math.round(this.canvas.clientWidth * k), h = Math.round(this.canvas.clientHeight * k);
    if (w < 2 || h < 2) return false;
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    return true;
  }

  /** The tile that is under a point of the glass, given from its left top corner in CSS pixels. */
  at(cssX: number, cssY: number): { x: number; y: number } {
    const { left, top, scale, originX, maxY } = this.view, k = this.canvas.width / Math.max(1, this.canvas.clientWidth);
    return { x: (left + (cssX * k) / scale) / TS - 0.5 + originX, y: maxY + 0.5 - (top + (cssY * k) / scale) / TS };
  }

  draw(s: Scenery, p: Picture, now: number): void {
    if (!this.fit()) return;
    const { g, canvas } = this, { grid } = s;
    const originX = grid.originX, maxY = grid.originY + grid.height - 1, scale = canvas.height / TALL;
    const wide = canvas.width / scale;
    const px = (x: number): number => (x + 0.5 - originX) * TS, py = (y: number): number => (maxY - y + 0.5) * TS;
    const edge = (c: number, half: number, all: number): number => (all <= half * 2 ? all / 2 - half : Math.max(0, Math.min(all - half * 2, c - half)));
    const left = edge(px(p.cam.x), wide / 2, grid.width * TS), top = edge(py(p.cam.y), TALL / 2, grid.height * TS);
    this.view = { left, top, scale, originX, maxY };
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = "source-over";
    g.fillStyle = "#1b1918";
    g.fillRect(0, 0, canvas.width, canvas.height);
    g.setTransform(scale, 0, 0, scale, -left * scale, -top * scale);
    g.imageSmoothingEnabled = false;
    if (s.tilemap) s.tilemap.draw(g, left, top, left + wide, top + TALL, now);
    else {
      g.fillStyle = "#7fb35c";
      g.fillRect(left, top, wide, TALL);
    }

    for (const w of p.gaps) this.gap(px(w.x), py(w.y) + 12, now);

    // Everything that stands, the far before the near
    const standing: Array<{ y: number; draw: () => void }> = [];
    for (const list of s.things) {
      for (const e of list) {
        const x = px(e.x + (e.offX ?? 0)), y = py(e.y + (e.offY ?? 0));
        if (x < left - 320 || x > left + wide + 320 || y < top - 200 || y > top + TALL + 420) continue;
        standing.push({ y: e.sortY, draw: () => {
          const ref = e.sprite ? s.sprites.get(e.sprite) : null;
          if (ref) g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, Math.round(x - (e.pivotX ?? ref.w / 2)), Math.round(y - (e.pivotY ?? ref.h / 2)), ref.w, ref.h);
        } });
      }
    }
    const setX = px(p.set.x), setY = py(p.set.y);
    standing.push({ y: setY + 16, draw: () => {
      const r = p.set.ref, x = Math.round(setX - r.w / 2), y = Math.round(setY + 16 - r.h);
      g.drawImage(r.img, r.sx, r.sy, r.w, r.h, x, y, r.w, r.h);
      // It is on this channel, too
      g.drawImage(canvas, x + SET_GLASS.x, y + SET_GLASS.y, SET_GLASS.w, SET_GLASS.h);
    } });
    const person = (f: Figure): void => {
      const phase = f.moving ? (now / 240) % 1 : 0;
      if (f.faint) g.globalAlpha = 0.6;
      s.sprites.drawCharacter(g, f.sheet, px(f.x), py(f.y), f.dir, f.moving, Math.floor(now / 240) % 2, phase);
      g.globalAlpha = 1;
      const x = Math.round(px(f.x)), y = Math.round(py(f.y));
      if (f.leaf) {
        g.fillStyle = "#3f8f3a";
        g.fillRect(x - 6, y - 27, 12, 4);
        g.fillRect(x - 3, y - 30, 6, 10);
        g.fillStyle = "#8fd070";
        g.fillRect(x - 1, y - 29, 2, 9);
      }
      if (f.wave) {
        const up = Math.round(Math.sin(now / 160) * 4);
        g.fillStyle = "#2c1f12";
        g.fillRect(x + 10, y - 15 + up, 8, 9);
        g.fillStyle = "#ffe0c2";
        g.fillRect(x + 11, y - 14 + up, 6, 7);
      }
    };
    for (const f of p.figures) standing.push({ y: py(f.y) + 16, draw: () => person(f) });
    for (const b of p.props) {
      const x = px(b.x), y = py(b.y);
      if (x < left - 200 || x > left + wide + 200 || y < top - 200 || y > top + TALL + 200) continue;
      standing.push({ y: y + 17, draw: () => this.prop(s.sprites, b, x, y, now) });
    }
    for (const t of standing.sort((a, b) => a.y - b.y)) t.draw();

    for (const [i, w] of p.wisps.entries()) {
      const x = px(w.x) - 18 + Math.sin(now / 430 + i * 2) * 8, y = py(w.y) - 8 + Math.cos(now / 310 + i) * 6;
      for (const [r, a] of [[9, 0.18], [6, 0.35], [3, 0.9]] as const) {
        g.fillStyle = `rgba(220, 250, 255, ${a})`;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();
      }
    }
    if (p.knock) {
      g.strokeStyle = `rgba(255, 255, 255, ${1 - p.knock.t})`;
      g.lineWidth = 2;
      for (const r of [p.knock.t * 40, p.knock.t * 22]) {
        g.beginPath();
        g.arc(px(p.knock.x), py(p.knock.y), 4 + r, 0, Math.PI * 2);
        g.stroke();
      }
    }

    g.setTransform(1, 0, 0, 1, 0, 0);
    if (p.still) {
      g.globalCompositeOperation = "saturation";
      g.fillStyle = "#808080";
      g.fillRect(0, 0, canvas.width, canvas.height);
      g.globalCompositeOperation = "source-over";
      g.setTransform(scale, 0, 0, scale, -left * scale, -top * scale);
      for (const f of p.still) person(f);
      g.setTransform(1, 0, 0, 1, 0, 0);
    }
    this.light(p);
    this.speak(p, (x) => (px(x) - left) * scale, (y) => (py(y) - 20 - top) * scale);
    this.splatter(p.splats);
  }

  /** One of the toys' pictures, roughly as the campus draws it. */
  private prop(sprites: SpriteBank, b: Billboard, x: number, y: number, now: number): void {
    const { g } = this;
    g.save();
    g.globalAlpha = b.alpha;
    g.translate(x, y + (b.ref ? 12 : 16) - b.z);
    if (b.rot) g.rotate(b.rot);
    if (b.ref) g.drawImage(b.ref.img, b.ref.sx, b.ref.sy, b.ref.w, b.ref.h, -b.w / 2, -b.h / 2, b.w, b.h);
    else {
      g.scale(b.w / 32, b.w / 32);
      sprites.drawCharacter(g, b.sheet, 0, 0, b.dir, b.moving, Math.floor(now / 160) & 1, 0);
    }
    g.restore();
  }

  /** The hour of the day, or on the other channel the colour of it. */
  private light(p: Picture): void {
    const { g, canvas } = this, { width: w, height: h } = canvas;
    const hour = p.minute / 60;
    if (p.inside) {
      g.globalCompositeOperation = "multiply";
      g.fillStyle = p.late ? "#c2506a" : "#c4aef0";
      g.fillRect(0, 0, w, h);
      g.globalCompositeOperation = "source-over";
      // There is a moon in here at any hour
      g.fillStyle = p.late ? "#ff3b4e" : "#fff2c4";
      g.beginPath();
      g.arc(w * 0.86, h * 0.14, h * 0.07, 0, Math.PI * 2);
      g.fill();
    } else {
      const dark = hour >= 20 || hour < 5 ? 0.45 : hour >= 18 ? (hour - 18) * 0.2 : hour < 7 ? (7 - hour) * 0.2 : 0;
      if (dark > 0) {
        g.fillStyle = `rgba(16, 24, 66, ${Math.min(0.45, dark)})`;
        g.fillRect(0, 0, w, h);
      }
    }
  }

  private gap(x: number, y: number, now: number): void {
    const { g } = this, open = 0.75 + Math.sin(now / 700 + x) * 0.25;
    g.fillStyle = "#1c0b2b";
    g.beginPath();
    g.ellipse(x, y, 20, 7 * open, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#ff4b5c";
    for (const d of [-9, 1, 10]) g.fillRect(Math.round(x + d), Math.round(y - 1 + (d % 3)), 2, 2);
  }

  private speak(p: Picture, sx: (x: number) => number, sy: (y: number) => number): void {
    const { g, canvas } = this, k = canvas.width / Math.max(1, canvas.clientWidth), size = Math.round(11 * k);
    g.font = `600 ${size}px "Shippori Mincho", serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    for (const b of p.bubbles) {
      // Nothing is heard from somebody who is not in the picture
      if (sx(b.x) < 0 || sx(b.x) > canvas.width || sy(b.y) < 0 || sy(b.y) > canvas.height) continue;
      const lines = wrap(b.text, (t) => g.measureText(t).width, Math.min(170 * k, canvas.width * 0.6));
      const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 10 * k, h = lines.length * size * 1.25 + 6 * k;
      const x = Math.max(w / 2 + 2, Math.min(canvas.width - w / 2 - 2, sx(b.x))), y = Math.max(24 * k, sy(b.y) - h - 6 * k);
      g.fillStyle = b.thought ? "rgba(38, 16, 56, 0.92)" : "rgba(255, 250, 240, 0.95)";
      g.fillRect(x - w / 2, y, w, h);
      // A thought comes up in bubbles; what is said has a tail
      if (b.thought) for (const [dy, r] of [[h + 3 * k, 2.5 * k], [h + 8 * k, 1.5 * k]] as const) {
        g.beginPath();
        g.arc(sx(b.x), y + dy, r, 0, Math.PI * 2);
        g.fill();
      } else {
        g.beginPath();
        g.moveTo(sx(b.x) - 4 * k, y + h);
        g.lineTo(sx(b.x), y + h + 6 * k);
        g.lineTo(sx(b.x) + 4 * k, y + h);
        g.fill();
      }
      g.fillStyle = b.thought ? "#f0dcff" : "#2b2118";
      lines.forEach((l, i) => g.fillText(l, x, y + 3 * k + size * 1.25 * (i + 0.5)));
    }
  }

  private splatter(splats: Picture["splats"]): void {
    const { g, canvas } = this, r = canvas.height * 0.11;
    for (const s of splats) {
      g.globalAlpha = Math.min(1, (1 - s.t) * 2.5);
      g.fillStyle = s.colour;
      const x = s.u * canvas.width, y = s.v * canvas.height + s.t * r * 1.5;
      for (let i = 0; i < 9; i++) {
        const a = i * 2.4, d = i === 0 ? 0 : r * (0.5 + ((i * 37) % 10) / 14);
        g.beginPath();
        g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, i === 0 ? r : r * (0.12 + ((i * 53) % 7) / 30), 0, Math.PI * 2);
        g.fill();
      }
      g.globalAlpha = 1;
    }
  }

  /** Nothing on this one. */
  noise(now: number): void {
    if (!this.fit()) return;
    const { g, canvas, snow } = this;
    snow.width = 96;
    snow.height = 64;
    const s = snow.getContext("2d")!, img = s.createImageData(96, 64);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 190 + (Math.floor(i / 384 + now / 40) % 17 === 0 ? 60 : 0);
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    s.putImageData(img, 0, 0);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = "source-over";
    g.imageSmoothingEnabled = false;
    g.drawImage(snow, 0, 0, canvas.width, canvas.height);
  }

  /** A room that is not on campus, seen from the side of whatever its owner is looking at. `hour` is theirs. */
  room(now: number, hour: number): void {
    if (!this.fit()) return;
    const { g, canvas } = this, W = 96, H = 64;
    g.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
    g.globalCompositeOperation = "source-over";
    const box = (x: number, y: number, w: number, h: number, c: string): void => {
      g.fillStyle = c;
      g.fillRect(x, y, w, h);
    };
    const night = hour >= 19 || hour < 6, dusk = !night && (hour >= 17 || hour < 8);
    box(0, 0, W, H, night ? "#1d1b2e" : "#6a5f57");
    box(8, 6, 26, 22, "#3a2c22");
    box(10, 8, 22, 18, night ? "#0d1636" : dusk ? "#e8945a" : "#9fd0f0");
    if (night) {
      box(26, 11, 3, 3, "#fff4c8");
      for (const [x, y] of [[13, 11], [18, 19], [30, 22], [15, 23]] as const) box(x, y, 1, 1, "#cfd8ff");
    } else box(13 + ((now / 900) % 14), 13, 7, 3, "#ffffffcc");
    box(20, 8, 2, 18, "#3a2c22");
    // Somebody, lit from in front
    const lean = Math.sin(now / 2600) > 0.86 ? 2 : 0, sip = now % 13_000 < 1600;
    box(40, 34 + lean, 26, 18, "#40556e");
    box(44, 18 + lean, 18, 19, "#e3b896");
    box(42, 14 + lean, 22, 8, "#2c2124");
    box(42, 20 + lean, 4, 12, "#2c2124");
    box(60, 20 + lean, 4, 12, "#2c2124");
    const shut = now % 3700 < 140;
    for (const x of [48, 55]) box(x, 26 + lean, 3, shut ? 1 : 3, "#2c2124");
    box(50, 32 + lean, 6, 1, "#8a4b45");
    box(44, 24 + lean, 18, 10, `rgba(150, 200, 255, ${0.12 + Math.random() * 0.04})`);
    // The desk, and the back of their screen
    box(0, 50, W, 14, "#5a3a24");
    box(0, 50, W, 2, "#8a5630");
    box(36, 42, 34, 14, "#23242a");
    box(38, 44, 30, 10, "#34363f");
    box(51, 46, 4, 4, "#9fd8ff");
    if (sip) {
      box(63, 30 + lean, 7, 8, "#d8d3c8");
      box(66, 37 + lean, 5, 8, "#e3b896");
    } else box(74, 45, 7, 8, "#d8d3c8");
  }
}

function wrap(text: string, width: (t: string) => number, most: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && width(next) > most) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}
