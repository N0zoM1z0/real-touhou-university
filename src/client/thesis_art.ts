/**
 * Danmaku Thesis visuals: bullets are baked once per kind, colour and pixel scale, so a full screen costs one
 * `drawImage` per bullet and no per-frame gradients or paths.
 */
import { BOSS_X, BOSS_Y, FIELD_H, FIELD_W, KIND_RADIUS, SpellSim, type SpellCard, type Verdict } from "../shared/spellcard";

/** [body, deep edge, light core] per colour in `COLORS` order. */
export const HUES: ReadonlyArray<readonly [string, string, string]> = [
  ["#f43f5e", "#881337", "#fff1f2"],
  ["#fb923c", "#7c2d12", "#fff7ed"],
  ["#facc15", "#713f12", "#fefce8"],
  ["#34d399", "#064e3b", "#ecfdf5"],
  ["#38bdf8", "#0c4a6e", "#f0f9ff"],
  ["#6366f1", "#1e1b4b", "#eef2ff"],
  ["#c084fc", "#4c1d95", "#faf5ff"],
  ["#f9a8d4", "#831843", "#fff5fa"],
];

const GREAT_ORB = 5;
const ART_R: ReadonlyArray<number> = [7, 9, 8, 11, 10, 15];

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  return [c, c.getContext("2d")!];
}

/** Bullets point right at angle 0. */
function paintBullet(g: CanvasRenderingContext2D, kind: number, color: number): void {
  const [body, deep, core] = HUES[color] ?? HUES[0]!;
  const r = KIND_RADIUS[kind]!;
  g.lineJoin = "round";
  if (kind === 1 || kind === 3) {
    g.beginPath();
    if (kind === 1) g.ellipse(0, 0, 7, 3.4, 0, 0, Math.PI * 2);
    else { g.moveTo(10, 0); g.lineTo(-1, -3); g.lineTo(-3, -3); g.lineTo(-3, 3); g.lineTo(-1, 3); g.closePath(); }
    g.fillStyle = kind === 1 ? body : core;
    g.strokeStyle = deep;
    g.lineWidth = 1.2;
    g.fill();
    g.stroke();
    if (kind === 1) {
      g.fillStyle = core;
      g.beginPath();
      g.ellipse(0.6, 0, 4.4, 1.6, 0, 0, Math.PI * 2);
      g.fill();
    } else {
      g.fillStyle = body;
      g.fillRect(-9, -1.7, 6, 3.4);
      g.strokeRect(-9, -1.7, 6, 3.4);
      g.fillRect(-3.6, -4, 1.8, 8);
    }
    return;
  }
  if (kind === 2) {
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const q = i % 2 === 0 ? 7 : 3.3;
      g.lineTo(Math.cos(a) * q, Math.sin(a) * q);
    }
    g.closePath();
    g.fillStyle = body;
    g.strokeStyle = deep;
    g.lineWidth = 1.2;
    g.fill();
    g.stroke();
    g.fillStyle = core;
    g.beginPath();
    g.arc(0, 0, 2.3, 0, Math.PI * 2);
    g.fill();
    return;
  }
  if (kind === 4) {
    g.fillStyle = body;
    g.strokeStyle = deep;
    g.lineWidth = 1;
    for (const s of [-1, 1]) {
      g.beginPath();
      g.ellipse(2.4, s * 4.6, 4.9, 3.4, s * 0.75, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.beginPath();
      g.ellipse(-3.4, s * 3.4, 3.5, 2.4, -s * 0.6, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
    g.fillStyle = core;
    g.beginPath();
    g.ellipse(0, 0, 5.4, 1.5, 0, 0, Math.PI * 2);
    g.fill();
    for (const s of [-1, 1]) {
      g.beginPath();
      g.arc(3.4, s * 5, 1.3, 0, Math.PI * 2);
      g.fill();
    }
    return;
  }
  const out = kind === GREAT_ORB ? r + 4 : r + 2;
  const grad = g.createRadialGradient(0, 0, 0, 0, 0, out);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.45, core);
  grad.addColorStop(0.62, body);
  grad.addColorStop(0.88, body);
  grad.addColorStop(1, deep);
  g.fillStyle = grad;
  g.beginPath();
  g.arc(0, 0, out, 0, Math.PI * 2);
  g.fill();
}

export class ThesisArt {
  private readonly cache = new Map<number, HTMLCanvasElement>();
  private backdrop: HTMLCanvasElement | null = null;
  private circle: HTMLCanvasElement | null = null;
  private circleHue = -1;

  constructor(readonly k: number) {}

  bullet(kind: number, color: number): HTMLCanvasElement {
    const key = kind * 8 + color;
    let c = this.cache.get(key);
    if (!c) {
      const half = Math.ceil((ART_R[kind]! + 1) * this.k);
      const [cv, g] = makeCanvas(half * 2, half * 2);
      g.translate(half, half);
      g.scale(this.k, this.k);
      paintBullet(g, kind, color);
      this.cache.set(key, (c = cv));
    }
    return c;
  }

  private getBackdrop(): HTMLCanvasElement {
    if (this.backdrop) return this.backdrop;
    const [c, g] = makeCanvas(FIELD_W * this.k, FIELD_H * this.k);
    g.scale(this.k, this.k);
    const sky = g.createLinearGradient(0, 0, 0, FIELD_H);
    sky.addColorStop(0, "#1a1436");
    sky.addColorStop(0.55, "#120f28");
    sky.addColorStop(1, "#0b0a1a");
    g.fillStyle = sky;
    g.fillRect(0, 0, FIELD_W, FIELD_H);
    let s = 41;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 90; i++) {
      g.fillStyle = `rgba(226, 232, 255, ${0.08 + rnd() * 0.32})`;
      const q = rnd() < 0.12 ? 1.6 : 0.9;
      g.fillRect(rnd() * FIELD_W, rnd() * FIELD_H, q, q);
    }
    return (this.backdrop = c);
  }

  /** Magic circle: two rings, a hexagram and ticks standing in for runes. */
  private getCircle(hue: number): HTMLCanvasElement {
    if (this.circle && this.circleHue === hue) return this.circle;
    const R = 62;
    const [c, g] = makeCanvas(R * 2 * this.k, R * 2 * this.k);
    g.scale(this.k, this.k);
    g.translate(R, R);
    g.strokeStyle = HUES[hue]![0];
    g.globalAlpha = 0.5;
    g.lineWidth = 1.4;
    for (const r of [60, 50, 29]) { g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke(); }
    g.lineWidth = 1;
    for (let t = 0; t < 2; t++) {
      g.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + t * Math.PI;
        g.lineTo(Math.cos(a) * 50, Math.sin(a) * 50);
      }
      g.closePath();
      g.stroke();
    }
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const q = i % 3 === 0 ? 52 : 55;
      g.beginPath();
      g.moveTo(Math.cos(a) * q, Math.sin(a) * q);
      g.lineTo(Math.cos(a) * 58, Math.sin(a) * 58);
      g.stroke();
    }
    this.circle = c;
    this.circleHue = hue;
    return c;
  }

  draw(g: CanvasRenderingContext2D, sim: SpellSim, o: StageOptions): void {
    const k = this.k;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalAlpha = 1;
    g.drawImage(this.getBackdrop(), 0, 0);

    const circle = this.getCircle(sim.card.emitters[0]!.color);
    const rot = sim.frame * 0.008;
    g.setTransform(Math.cos(rot), Math.sin(rot), -Math.sin(rot), Math.cos(rot), BOSS_X * k, BOSS_Y * k);
    g.drawImage(circle, -circle.width / 2, -circle.height / 2);

    g.setTransform(k, 0, 0, k, 0, 0);
    g.imageSmoothingEnabled = false;
    const bob = Math.sin(sim.frame * 0.05) * 2;
    drawSheet(g, o.boss, 0, BOSS_X, BOSS_Y + bob, 40);
    if (o.player) {
      if (o.playerAlpha < 1) g.globalAlpha = o.playerAlpha;
      drawSheet(g, o.player, 3, sim.px, sim.py, 32);
      g.globalAlpha = 1;
    }

    g.imageSmoothingEnabled = true;
    this.bullets(g, sim, true);
    this.bullets(g, sim, false);

    g.setTransform(k, 0, 0, k, 0, 0);
    if (o.player && o.hitbox) {
      g.fillStyle = "#ffffff";
      g.strokeStyle = "#ef4444";
      g.lineWidth = 1.4;
      g.beginPath();
      g.arc(sim.px, sim.py, 2.8, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
    if (o.burst > 0) {
      g.strokeStyle = "#fecdd3";
      g.lineWidth = 4 * (1 - o.burst) + 0.5;
      g.globalAlpha = 1 - o.burst;
      for (const q of [28, 64]) { g.beginPath(); g.arc(sim.px, sim.py, q * o.burst + 3, 0, Math.PI * 2); g.stroke(); }
      g.globalAlpha = 1;
    }
    g.fillStyle = "rgba(255, 255, 255, 0.14)";
    g.fillRect(0, 0, FIELD_W, 3);
    g.fillStyle = HUES[sim.card.emitters[0]!.color]![0];
    g.fillRect(0, 0, FIELD_W * (1 - sim.frame / sim.total), 3);
  }

  private bullets(g: CanvasRenderingContext2D, sim: SpellSim, great: boolean): void {
    const k = this.k;
    const faded: number[] = [];
    for (let i = 0; i < sim.n; i++) {
      const kind = sim.kind[i]!;
      if ((kind === GREAT_ORB) !== great) continue;
      if (sim.age[i]! < 8) { faded.push(i); continue; }
      const c = this.bullet(kind, sim.color[i]!);
      const x = sim.x[i]! * k;
      const y = sim.y[i]! * k;
      if (kind === 0 || kind === GREAT_ORB) g.setTransform(1, 0, 0, 1, x, y);
      else {
        const a = kind === 2 ? sim.age[i]! * 0.07 : sim.ang[i]! * (Math.PI / 2048);
        const cs = Math.cos(a);
        const sn = Math.sin(a);
        g.setTransform(cs, sn, -sn, cs, x, y);
      }
      g.drawImage(c, -c.width / 2, -c.height / 2);
    }
    // Fresh bullets bloom in, so a volley reads as a flash at the source
    for (const i of faded) {
      const c = this.bullet(sim.kind[i]!, sim.color[i]!);
      const t = sim.age[i]! / 8;
      const z = 2 - t;
      g.globalAlpha = 0.35 + t * 0.65;
      g.setTransform(z, 0, 0, z, sim.x[i]! * k, sim.y[i]! * k);
      g.drawImage(c, -c.width / 2, -c.height / 2);
    }
    g.globalAlpha = 1;
  }
}

export interface StageOptions {
  boss: HTMLImageElement | null;
  player: HTMLImageElement | null;
  playerAlpha: number;
  hitbox: boolean;
  /** 0-1 progress of the hit effect, 0 = none */
  burst: number;
}

/** Standing frame of a 3x4 character sheet; row 0 faces the viewer, row 3 faces away. */
export function drawSheet(g: CanvasRenderingContext2D, img: HTMLImageElement | null, row: number, x: number, y: number, size: number): void {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const w = img.naturalWidth / 3;
  const h = img.naturalHeight / 4;
  g.drawImage(img, w, h * row, w, h, x - size / 2, y - size / 2, size, size);
}

function fitText(g: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, size: number, style: string): void {
  let s = size;
  do { g.font = `${style} ${s}px Georgia, "Hiragino Mincho ProN", "Noto Serif CJK JP", serif`; } while (g.measureText(text).width > max && --s > 14);
  g.fillText(text, x, y, max);
}

/** The diploma: a still from the busiest moment of the author's own defence, the marks and the seal. */
export function paintDiploma(card: SpellCard, replay: Uint8Array, graze: number, v: Verdict, boss: HTMLImageElement | null): HTMLCanvasElement {
  const [c, g] = makeCanvas(1200, 800);
  g.fillStyle = "#f7efdc";
  g.fillRect(0, 0, 1200, 800);
  g.strokeStyle = "#8a1c2c";
  g.lineWidth = 6;
  g.strokeRect(24, 24, 1152, 752);
  g.lineWidth = 1.5;
  g.strokeRect(36, 36, 1128, 728);

  const sim = new SpellSim(card);
  const best = new SpellSim(card);
  for (let i = 0; i < replay.length && !sim.over; i++) {
    sim.step(replay[i]!);
    if (sim.n >= best.n) best.copyFrom(sim);
  }
  const art = new ThesisArt(1.5);
  const [shot, sg] = makeCanvas(FIELD_W * 1.5, FIELD_H * 1.5);
  art.draw(sg, best, { boss, player: boss, playerAlpha: 1, hitbox: true, burst: 0 });
  g.fillStyle = "#3b2f2f";
  g.fillRect(74, 106, FIELD_W * 1.5 + 12, FIELD_H * 1.5 + 12);
  g.drawImage(shot, 80, 112);

  const x = 570;
  g.fillStyle = "#8a1c2c";
  fitText(g, "Real Touhou University", x, 142, 560, 40, "bold");
  g.fillStyle = "#5b4a3f";
  fitText(g, "幻想郷大学  ·  Department of Danmaku Studies", x, 178, 560, 21, "italic");
  g.fillText("The examiners have watched the defence of", x, 246);
  g.fillStyle = "#241a1a";
  fitText(g, card.name, x, 300, 560, 38, "bold");
  g.fillStyle = "#5b4a3f";
  fitText(g, "written, and survived, by", x, 344, 560, 21, "italic");
  g.fillStyle = "#241a1a";
  fitText(g, card.author, x, 390, 560, 34, "bold");
  v.panel.forEach((p, i) => {
    const y = 462 + i * 62;
    g.fillStyle = "#241a1a";
    fitText(g, `${p.subject}  ${p.score}`, x, y, 330, 24, "bold");
    g.fillStyle = "#5b4a3f";
    fitText(g, `${p.examiner}: “${p.remark}”`, x, y + 25, 360, 17, "italic");
  });
  g.fillStyle = "#5b4a3f";
  fitText(g, `${card.duration} seconds  ·  ${graze} graze  ·  no misses`, x, 672, 360, 19, "italic");

  g.save();
  g.translate(1050, 610);
  g.rotate(-0.12);
  g.strokeStyle = g.fillStyle = "#c81e3a";
  g.lineWidth = 7;
  g.strokeRect(-66, -66, 132, 132);
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `bold 104px "Hiragino Mincho ProN", "Noto Serif CJK JP", serif`;
  g.fillText(v.grade, 0, 6);
  g.restore();
  g.textAlign = "center";
  g.fillStyle = "#8a1c2c";
  fitText(g, v.honours, 1050, 722, 220, 21, "bold");
  g.textAlign = "left";
  return c;
}
