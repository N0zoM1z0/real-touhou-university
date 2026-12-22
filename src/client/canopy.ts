/** The view from the top of a bamboo shoot (`canopy.ts`): a sea of leaves, the moon, and one's own two feet. */
import { duelAt } from "../shared/grove";
import { nightAmount } from "../shared/campus_clock";
import { ellipse, makeCanvas, mulberry32, rect, type Ctx } from "./interiorart/pixel";
import type { SpriteRef } from "./sprites";

/** Screen pixels to one of ours. */
const K = 3;
const SEA = 420;

/** One swell of bamboo tops, that tiles sideways. */
function swell(seed: number, dark: string, mid: string, light: string): HTMLCanvasElement {
  const [c, g] = makeCanvas(SEA, 90);
  const r = mulberry32(seed);
  rect(g, 0, 34, SEA, 56, dark);
  for (let i = 0; i < 150; i++) {
    const x = r() * SEA, y = 18 + r() * 34, s = 7 + r() * 9;
    for (const ox of [-SEA, 0, SEA]) {
      ellipse(g, x + ox, y + 4, s, s * 0.5, dark);
      for (let k = 0; k < 8; k++) {
        const a = (k / 7) * Math.PI;
        const n = s * (0.7 + ((k * 7) % 5) * 0.09);
        for (let q = 2; q < n; q += 1) {
          g.fillStyle = q > n * 0.6 ? light : mid;
          g.fillRect(Math.round(x + ox + Math.cos(a) * q), Math.round(y - Math.sin(a) * q * 0.45 + (q * q) / (n * 2.2)), 2, 1);
        }
      }
    }
  }
  for (let i = 0; i < 26; i++) {
    const x = Math.floor(r() * SEA), h = 8 + r() * 20;
    rect(g, x, 26 - h * 0.6, 1, h, mid);
    for (let q = 0; q < 6; q++) rect(g, x - q, 26 - h * 0.6 + q * 0.7, 2, 1, light);
  }
  return c;
}

export function moonDisc(r: number, fake: boolean): HTMLCanvasElement {
  const [c, g] = makeCanvas(r * 2 + 2, r * 2 + 2);
  const m = r + 1;
  ellipse(g, m, m, r, r, fake ? "#e8d27c" : "#e6dcb0");
  ellipse(g, m - 1, m - 1, r - 2, r - 2, fake ? "#f4e296" : "#f8f0cc");
  ellipse(g, m - r * 0.2, m - r * 0.2, r * 0.68, r * 0.68, fake ? "#fbeeb0" : "#fffbe6");
  // Somebody pounding rice, if one likes
  const sea = fake ? "#d8bf68" : "#d9cfa4";
  for (const [x, y, w, h] of [[0.24, -0.2, 0.26, 0.2], [0.04, 0.12, 0.3, 0.18], [-0.34, 0.3, 0.2, 0.14], [0.42, 0.22, 0.15, 0.2], [0.08, -0.46, 0.07, 0.2], [0.24, -0.5, 0.07, 0.2]] as const) ellipse(g, m + x * r, m + y * r, w * r, h * r, sea);
  return c;
}

export interface CanopyFrame {
  /** 0 in the leaves, 1 at the top. */
  up: number;
  minute: number;
  clock: number;
  fakeMoon: boolean;
  me: SpriteRef | null;
}

export class Canopy {
  private readonly el = document.createElement("canvas");
  private readonly g: Ctx;
  private readonly sea: Record<"day" | "night", HTMLCanvasElement[]>;
  private readonly moons = [moonDisc(34, false), moonDisc(34, true)];
  private readonly stars: Array<{ x: number; y: number; b: number }>;

  constructor() {
    this.el.className = "canopy";
    this.el.setAttribute("aria-hidden", "true");
    this.g = this.el.getContext("2d")!;
    this.sea = {
      day: [swell(1, "#7fae9c", "#93c0a8", "#a9d0b4"), swell(2, "#4f8c70", "#63a07c", "#7fb98a"), swell(3, "#2c6249", "#3f7d55", "#6aa860"), swell(4, "#173f34", "#2a6343", "#5b9a50")],
      night: [swell(1, "#24425e", "#2c4d68", "#3b6078"), swell(2, "#183650", "#22465c", "#37647a"), swell(3, "#0e2638", "#183a4a", "#2f5f6c"), swell(4, "#081a28", "#102d3a", "#24505a")],
    };
    const r = mulberry32(8);
    this.stars = Array.from({ length: 130 }, () => ({ x: r(), y: r() * r(), b: r() }));
    document.getElementById("game")?.after(this.el) ?? document.body.append(this.el);
  }

  draw(now: number, f: CanopyFrame): void {
    const w = Math.ceil(window.innerWidth / K), h = Math.ceil(window.innerHeight / K);
    if (this.el.width !== w || this.el.height !== h) {
      this.el.width = w;
      this.el.height = h;
    }
    const { g } = this;
    g.imageSmoothingEnabled = false;
    const t = now * 0.001;
    const night = nightAmount(f.minute);
    const shown = Math.max(0, Math.min(1, (f.up - 0.38) / 0.3));
    this.el.style.opacity = String(shown);
    this.el.style.display = shown > 0 ? "block" : "none";
    if (shown <= 0) return;
    // Still coming up through the leaves
    const rise = Math.max(0, Math.min(1, (f.up - 0.45) / 0.55));
    const drop = (1 - rise) * h * 1.15;
    const horizon = Math.round(h * 0.56 - (1 - rise) * h * 0.2);
    const sky = g.createLinearGradient(0, 0, 0, horizon);
    const dusk = night > 0.02 && night < 0.98;
    if (night > 0.5) {
      sky.addColorStop(0, "#0a1030");
      sky.addColorStop(0.6, "#1a2a58");
      sky.addColorStop(1, dusk ? "#a05a6a" : "#3c5a80");
    } else {
      sky.addColorStop(0, dusk ? "#46508c" : "#4f93c8");
      sky.addColorStop(0.7, dusk ? "#d8806a" : "#9ccbe0");
      sky.addColorStop(1, dusk ? "#f6bc80" : "#e4f0e4");
    }
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);
    if (night > 0.3) for (const s of this.stars) {
      g.globalAlpha = night * (0.35 + 0.65 * Math.abs(Math.sin(t * (0.5 + s.b) + s.b * 20)));
      g.fillStyle = s.b > 0.85 ? "#ffe9b8" : "#e8f0ff";
      g.fillRect(Math.floor(s.x * w), Math.floor(s.y * horizon), s.b > 0.93 ? 2 : 1, 1);
    }
    // The moon, up for the occasion
    const mx = Math.round(w * 0.5 + Math.min(70, w * 0.2)), my = Math.round(Math.max(56, horizon * 0.5));
    const glow = g.createRadialGradient(mx, my, 20, mx, my, 120);
    glow.addColorStop(0, f.fakeMoon ? "rgba(255,214,110,.5)" : "rgba(214,226,255,.42)");
    glow.addColorStop(1, "rgba(200,214,255,0)");
    g.globalAlpha = 0.25 + night * 0.75;
    g.fillStyle = glow;
    g.fillRect(mx - 120, my - 120, 240, 240);
    g.globalAlpha = 0.3 + night * 0.7;
    g.drawImage(this.moons[f.fakeMoon ? 1 : 0]!, mx - 35, my - 35);
    // Thin cloud across it
    for (let i = 0; i < 7; i++) {
      g.globalAlpha = 0.16 + 0.05 * (i % 3);
      g.fillStyle = night > 0.5 ? "#8aa0d0" : "#ffffff";
      const cw = 50 + ((i * 37) % 70);
      const cx = ((((i * 131 + t * (2 + (i % 3))) % (w + 160)) + w + 160) % (w + 160)) - 120;
      g.fillRect(Math.round(cx), Math.round(horizon * (0.2 + i * 0.09)), cw, 2);
      g.fillRect(Math.round(cx + 12), Math.round(horizon * (0.2 + i * 0.09)) - 2, cw * 0.5, 2);
    }
    g.globalAlpha = 1;
    // The Mountain, and the rest of the campus with its lights on
    const far = night > 0.5 ? "#20345c" : "#8fb4c4";
    for (let x = 0; x < w; x += 2) {
      const q = Math.max(0, 46 - Math.abs(x - w * 0.2) * 0.75) + Math.sin(x * 0.21) * 2 + Math.max(0, 16 - Math.abs(x - w * 0.42) * 0.3);
      rect(g, x, horizon - q - 4, 2, q + 12, far);
      if (q > 38) rect(g, x, horizon - q - 4, 2, 5, night > 0.5 ? "#8fa4cc" : "#ffffff");
    }
    if (night > 0.3) for (let i = 0; i < 16; i++) rect(g, w * 0.3 + ((i * 53) % Math.max(1, Math.round(w * 0.3))), horizon - 2 - (i % 4), 1, 1, i % 3 ? "#ffd890" : "#ff9a70");
    const layers = this.sea[night > 0.5 ? "night" : "day"];
    layers.forEach((img, i) => {
      const y = horizon - 12 + i * i * h * 0.032 + i * 14 + drop * (0.12 + i * 0.3) + Math.sin(t * 0.9 + i * 1.7) * (1 + i * 0.8);
      const x = (((Math.sin(t * 0.5 + i) * (2 + i * 2) + i * 97) % SEA) + SEA) % SEA;
      if (i === 2) this.house(g, w * 0.24, y + 4, night);
      for (let ox = -x; ox < w; ox += SEA) g.drawImage(img, Math.round(ox), Math.round(y - 18));
      g.fillStyle = ["#24425e", "#183650", "#0e2638", "#081a28"][i]!;
      if (night <= 0.5) g.fillStyle = ["#7fae9c", "#4f8c70", "#2c6249", "#173f34"][i]!;
      g.fillRect(0, Math.round(y + 70), w, h);
      // Mist lies between them, and wind goes over in long strokes
      g.globalAlpha = 0.13;
      g.fillStyle = night > 0.5 ? "#a8c4e0" : "#ffffff";
      g.fillRect(0, Math.round(y + 14), w, 3);
      const wind = ((t * 46 + i * 160) % (w + 260)) - 130;
      for (let k = 0; k < 24; k++) g.fillRect(Math.round(wind + k * 5), Math.round(y - 2 + Math.sin(k * 0.6) * 4), 4, 1);
      g.globalAlpha = 1;
    });
    // Two people who cannot die, some way off
    const duel = duelAt(f.clock);
    if (duel) for (let i = 0; i < 9; i++) {
      const p = Math.sin(duel.sec * 3 + i * 1.9);
      if (p < 0.1) continue;
      g.globalAlpha = p;
      rect(g, w * 0.78 + Math.sin(duel.sec * 0.9 + i) * 22, horizon + 4 - Math.abs(Math.cos(duel.sec + i * 2)) * 30, 2, 2, ["#ff8a3c", "#ffd35a", "#8ad8ff", "#e89aff"][i % 4]!);
    }
    g.globalAlpha = 1;
    this.perch(g, w, h, t, rise, f.me);
  }

  /** The roof of Eientei, which is not on any map. */
  private house(g: Ctx, x: number, y: number, night: number): void {
    const [hi, mid, lo] = night > 0.5 ? ["#4c5f8c", "#33446a", "#22304e"] : ["#7a8cb4", "#56688e", "#3c4a6a"];
    for (let i = 0; i < 13; i++) {
      const half = 18 + i * 1.8 + (i > 10 ? 3 : 0);
      rect(g, x - half, y - 16 + i, half * 2, 1, i < 2 ? hi! : i % 3 ? mid! : lo!);
    }
    rect(g, x - 17, y - 3, 34, 8, night > 0.3 ? "#ffcf80" : "#e8dcc0");
    for (let i = 0; i < 9; i++) rect(g, x - 17 + i * 4, y - 3, 1, 8, "#3a2a22");
  }

  private perch(g: Ctx, w: number, h: number, t: number, rise: number, me: SpriteRef | null): void {
    const sway = Math.sin(t * 1.1) * 5 + Math.sin(t * 2.3) * 2;
    const topY = Math.round(h * 0.68 + (1 - rise) * 6);
    const at = (y: number) => w / 2 + sway * (1 - ((y - topY) / (h - topY)) ** 2 * 0.9);
    for (let y = topY; y < h; y++) {
      const x = Math.round(at(y));
      const ring = (y - topY) % 17;
      rect(g, x - 2, y, 5, 1, ring === 0 ? "#d6e2a0" : ring === 1 ? "#2c5a38" : "#6da648");
      rect(g, x - 2, y, 1, 1, "#a8d068");
      rect(g, x + 2, y, 1, 1, "#3c7a44");
    }
    for (const [dy, side, n] of [[4, 1, 26], [9, -1, 30], [22, 1, 22], [30, -1, 20]] as const) {
      for (let k = 0; k < n; k++) {
        const x = at(topY + dy) + side * (3 + k), y = topY + dy + Math.sin((k / n) * 2.4) * -5 + (k * k) / (n * 1.6);
        rect(g, x, y, 2, 1, "#4f8c4c");
        if (k % 5 === 2) for (let q = 0; q < 8; q++) rect(g, x + side * q * 0.7, y + q * 0.8, 2, 1, q < 5 ? "#5fa650" : "#8cc866");
      }
    }
    if (me) g.drawImage(me.img, me.sx, me.sy, 32, 32, Math.round(at(topY) - 16), topY - 28, 32, 32);
  }

  remove(): void {
    this.el.remove();
  }
}
