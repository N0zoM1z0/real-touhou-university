/** What there is above the campus, for those who fall into it (`tenchi.ts`). A picture of its own, over the map. */
import { hash } from "../shared/field";
import type { SpriteRef } from "./sprites";
import { CALM } from "./touch";

/** Somebody else who is falling. `x` runs from -1 to 1. */
export interface Fellow {
  id: number;
  name: string;
  ref: SpriteRef | null;
  x: number;
  /** When they let go. */
  at: number;
  line: string;
}

export interface SkyLender {
  me(): SpriteRef | null;
  fellows(): Iterable<Fellow>;
  sprite(path: string): SpriteRef | null;
  intent(): { x: number; y: number };
  tile(x: number, y: number): string;
  land(): { x: number; y: number; w: number; h: number } | null;
  /** What is being said, by whoever that is (0 is us). */
  said(id: number, now: number): string;
  caught(name: string, n: number): void;
}

/** What has come loose, and who lets it. */
const LOOSE: ReadonlyArray<readonly [string, string]> = [
  ["props/donation_box.png", "Reimu's donation box. It is as light as ever"], ["props/kogasa_umbrella.png", "an umbrella that is glad of the company"],
  ["props/tea_parasol_set.png", "tea for two, still hot"], ["props/wooden_bench.png", "a bench. It is pretending nothing has happened"],
  ["props/terakoya_desk.png", "a desk, with homework in it"], ["props/festival_dango_stall.png", "a whole dango stall"],
  ["props/touhou_bus_stop.png", "a bus stop. The bus is due in four minutes"], ["props/outside_vending.png", "a vending machine. It still wants a coin"],
  ["props/witch_cauldron.png", "Marisa's soup"], ["props/paper_lantern_post.png", "a lantern, lit"], ["props/stone_jizo_statue.png", "a jizo. He has seen worse"],
  ["props/marisa_broom_rack.png", "four brooms. Of course THEY can fly"], ["props/kingyo_stall.png", "goldfish, who think this is a very big bowl"],
  ["props/notice_board.png", "a notice: LOOSE THINGS MUST BE TIED DOWN"], ["props/lotus_boat.png", "a boat. For once it is no help"],
];
/** What one falls past, by the second. */
const SIGHTS: ReadonlyArray<readonly [number, string]> = [
  [2, "That was the campus."], [9, "Clouds. They are damp."], [18, "Heaven. Somebody up here asks you to keep it down."], [27, "It is getting dark, and rather quiet."],
  [36, "The moon. A rabbit with a clipboard writes down your name."], [45, "A sign: END OF SKY. PLEASE TURN ROUND."], [53, "There is a hum, as of a very large table."],
];
/** The colour of it, top and bottom, by the second. */
const HUES: ReadonlyArray<readonly [number, readonly number[], readonly number[]]> = [
  [0, [120, 190, 236], [176, 224, 248]], [10, [150, 206, 240], [236, 244, 250]], [18, [246, 196, 168], [250, 226, 178]], [27, [84, 74, 150], [226, 140, 150]], [36, [20, 20, 58], [58, 50, 116]], [60, [8, 8, 26], [24, 20, 58]],
];
const PIX = 2;
const GROUND: Record<string, string> = { W: "#3f86c0", S: "#e2d3a4", R: "#a4543c", B: "#a4543c", N: "#1d4a3a", P: "#cdbb92", D: "#bd9d74" };

interface Thing {
  n: number;
  x: number;
  y: number;
  vy: number;
  rot: number;
  gone: number;
}

export class SkyFall {
  private readonly el = document.createElement("canvas");
  private readonly g = this.el.getContext("2d")!;
  private readonly things: Thing[] = [];
  private chart: HTMLCanvasElement | null = null;
  private readonly clouds: HTMLCanvasElement[] = [];
  private last = 0;
  private next = 0;
  private made = 0;
  private y = 0;
  private vx = 0;
  private vy = 0;
  private rot = 0;
  private count = 0;
  private backAt = 0;
  private note = { text: "", at: -Infinity };
  /** From -1 to 1. */
  x = 0;

  constructor(private readonly l: SkyLender, private readonly fellAt: number, private readonly seed: number) {
    this.el.className = "sky-fall";
    document.body.appendChild(this.el);
    requestAnimationFrame(() => this.el.classList.add("on"));
  }

  get total(): number {
    return this.count;
  }

  /** Arms, used as wings. It helps for as long as one believes in it. */
  flap(): void {
    this.vy = -1.5;
    this.rot += 0.5;
  }

  /** The way we came. */
  back(now: number): void {
    this.backAt = now;
  }

  end(): void {
    this.el.classList.remove("on");
    window.setTimeout(() => this.el.remove(), 500);
  }

  /** The campus from below, or rather from above: one dot for each tile. */
  private map(): HTMLCanvasElement | null {
    const land = this.l.land();
    if (this.chart || !land) return this.chart;
    const c = document.createElement("canvas");
    c.width = land.w;
    c.height = land.h;
    const g = c.getContext("2d")!;
    for (let y = 0; y < land.h; y++) for (let x = 0; x < land.w; x++) {
      g.fillStyle = GROUND[this.l.tile(land.x + x, land.y + y)] ?? "#63a552";
      g.fillRect(x, land.h - 1 - y, 1, 1);
    }
    return (this.chart = c);
  }

  private sprite(ref: SpriteRef | null, x: number, y: number, h: number, rot: number, cell = false): void {
    if (!ref) return;
    const sw = cell ? 32 : ref.w, sh = cell ? 32 : ref.h, k = h / sh;
    this.g.save();
    this.g.translate(Math.round(x), Math.round(y));
    this.g.rotate(rot);
    this.g.drawImage(ref.img, ref.sx, ref.sy, sw, sh, (-sw * k) / 2, -h / 2, sw * k, h);
    this.g.restore();
  }

  private text(text: string, x: number, y: number, size: number, box: boolean): void {
    const { g } = this;
    g.font = `600 ${size}px "Shippori Mincho", serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const wide = this.el.width / PIX - 16, lines: string[] = [];
    for (const word of text.split(" ")) {
      const on = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
      if (lines.length && g.measureText(on).width <= Math.min(wide, 230)) lines[lines.length - 1] = on;
      else lines.push(word);
    }
    const w = Math.max(...lines.map((s) => g.measureText(s).width)), h = lines.length * (size + 3);
    const cx = Math.max(w / 2 + 8, Math.min(this.el.width / PIX - w / 2 - 8, x));
    if (box) {
      g.fillStyle = "#2b2020";
      g.fillRect(Math.round(cx - w / 2 - 6), Math.round(y - h / 2 - 4), Math.round(w + 12), h + 8);
      g.fillStyle = "#f7efdc";
      g.fillRect(Math.round(cx - w / 2 - 5), Math.round(y - h / 2 - 3), Math.round(w + 10), h + 6);
    }
    lines.forEach((s, i) => {
      const at = y - h / 2 + (i + 0.5) * (size + 3);
      if (!box) {
        g.fillStyle = "rgba(20, 14, 40, 0.8)";
        g.fillText(s, cx + 1, at + 1);
      }
      g.fillStyle = box ? "#2b2020" : "#fffaf0";
      g.fillText(s, cx, at);
    });
  }

  frame(now: number): void {
    const { el, g } = this, w = Math.max(160, Math.round(innerWidth / PIX)), h = Math.max(160, Math.round(innerHeight / PIX));
    // Letters want every dot the screen has
    if (el.width !== w * PIX || el.height !== h * PIX) {
      el.width = w * PIX;
      el.height = h * PIX;
    }
    g.setTransform(PIX, 0, 0, PIX, 0, 0);
    g.imageSmoothingEnabled = false;
    const dt = Math.min(0.05, (now - (this.last || now)) / 1000), sec = (now - this.fellAt) / 1000;
    this.last = now;
    const back = this.backAt ? Math.min(1, (now - this.backAt) / 1500) : 0;
    // Everything one has passed, again, and faster
    const high = sec * (1 - back) ** 1.6, speed = back ? -900 : Math.min(300, 90 + sec * 60);

    let k = 0;
    while (k + 2 < HUES.length && HUES[k + 1]![0] < high) k++;
    const [t0, a0, b0] = HUES[k]!, [t1, a1, b1] = HUES[k + 1]!, u = Math.max(0, Math.min(1, (high - t0) / (t1 - t0)));
    const mix = (p: readonly number[], q: readonly number[]) => `rgb(${p.map((c, i) => Math.round(c + (q[i]! - c) * u)).join(",")})`;
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, mix(a0, a1));
    sky.addColorStop(1, mix(b0, b1));
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);

    const drop = (now / 1000) * speed * (CALM ? 0.35 : 1);
    if (high > 22) {
      g.fillStyle = "#fff8dc";
      g.globalAlpha = Math.min(1, (high - 22) / 10);
      for (let i = 0; i < 90; i++) {
        const y = (((hash(i, 2) * h - drop * (0.04 + hash(i, 3) * 0.1)) % h) + h) % h, d = i % 9 ? 1 : 2;
        g.fillRect(Math.floor(hash(i, 1) * w), Math.floor(y), d, d);
      }
      g.globalAlpha = 1;
    }
    if (high > 32 && high < 50) this.moon(w * 0.74, h * (1.25 - (high - 32) / 13), Math.min(w, h) * 0.2);
    this.campus(w, high);
    if (high < 33) for (let i = 0; i < 13; i++) {
      const near = 0.35 + hash(i, 6) * 0.9, span = h + 120, y = (((hash(i, 7) * span - drop * near) % span) + span) % span - 60;
      g.globalAlpha = Math.min(0.85, 0.25 + high * 0.05) * Math.min(1, (33 - high) / 7);
      this.cloud(hash(i, 8) * w, y, 26 + near * 44, i);
    }
    g.globalAlpha = 1;
    g.fillStyle = "rgba(255, 255, 255, 0.4)";
    for (let i = 0; i < 16; i++) {
      const y = (((hash(i, 9) * h - drop * 2.2) % h) + h) % h;
      g.fillRect(Math.floor(hash(i, 10) * w), Math.floor(y), 1, 12 + Math.floor(hash(i, 11) * 18));
    }

    // Us
    const way = this.l.intent(), edge = 0.9;
    this.vx += (way.x * 1.15 - this.vx) * Math.min(1, dt * 4);
    this.vy += ((-way.y * 0.6 - this.y * 0.8) - this.vy) * Math.min(1, dt * 3);
    this.x = Math.max(-edge, Math.min(edge, this.x + this.vx * dt));
    this.y = Math.max(-0.7, Math.min(0.7, this.y + this.vy * dt));
    this.rot += dt * (CALM ? 0.2 : 0.7 + this.vx * 1.6);
    const mx = w * (0.5 + this.x * 0.5), my = h * (0.47 + this.y * 0.38);
    this.drift(now, dt, w, h, speed, sec, back, mx, my);

    let i = 0;
    for (const f of this.l.fellows()) {
      i++;
      // Whoever let go first is further down
      const lead = Math.max(-0.34, Math.min(0.36, (this.fellAt - f.at) / 9000 + (hash(f.id, 4) - 0.5) * 0.7));
      const x = w * (0.5 + f.x * 0.47), y = h * (0.47 + lead) + Math.sin(now * 0.0011 + f.id) * 9;
      this.sprite(f.ref, x, y, 44, Math.sin(now * 0.0007 + f.id * 2) * 2.4, true);
      this.text(f.name, x, y - 32, 9, false);
      const say = this.l.said(f.id, now) || ((Math.floor(now / 3400) + i) % 4 === 0 ? f.line : "");
      if (say) this.text(say, x, y - 50, 9, true);
    }
    this.sprite(this.l.me(), mx, my, 52, this.rot, true);
    const mine = this.l.said(0, now);
    if (mine) this.text(mine, mx, my - 44, 9, true);

    const sight = back ? null : [...SIGHTS].reverse().find((s) => sec >= s[0] && sec < s[0] + 4.6);
    if (now - this.note.at < 2300) this.text(this.note.text, w / 2, h * 0.8, 10, true);
    else if (back) this.text("Down is down again.", w / 2, h * 0.8, 11, true);
    else if (sight) this.text(sight[1], w / 2, h * 0.8, 10, true);
  }

  /** Up there, where we left it. */
  private campus(w: number, high: number): void {
    const c = this.map(), k = 5 / (1 + high * 0.5);
    if (!c || k < 0.18) return;
    const { g } = this;
    g.save();
    g.translate(w / 2, 26 + 60 / (1 + high));
    g.scale(k, -k * 0.62);
    g.fillStyle = "#6b4a30";
    g.fillRect(-c.width / 2 - 1, -c.height / 2 - 1, c.width + 2, c.height + 3);
    g.drawImage(c, -c.width / 2, -c.height / 2);
    g.restore();
  }

  /** Three of them, in dots, and used again. */
  private cloud(x: number, y: number, r: number, i: number): void {
    const n = i % 3;
    let c = this.clouds[n];
    if (!c) {
      c = this.clouds[n] = document.createElement("canvas");
      c.width = 44;
      c.height = 20;
      const g = c.getContext("2d")!, puffs = [0, 1, 2, 3, 4].map((j) => ({ x: 7 + j * 7.5, y: 12 - Math.sin((j + 0.5) * 0.63) * 4 * hash(n, j + 3), r: 4 + Math.sin((j + 0.5) * 0.63) * 4.5 + hash(n, j + 9) * 1.5 }));
      for (let py = 0; py < 18; py++) for (let px = 0; px < 44; px++) {
        const deep = Math.max(...puffs.map((q) => q.r - Math.hypot(px - q.x, (py - q.y) * 1.15)));
        if (deep <= 0) continue;
        g.fillStyle = py > 14 ? "#cfdcee" : deep < 1.4 && py > 10 ? "#e4edf8" : "#ffffff";
        g.fillRect(px, py, 1, 1);
      }
    }
    this.g.drawImage(c, Math.round(x - r), Math.round(y - r * 0.45), Math.round(r * 2), Math.round(r * 0.9));
  }

  private moon(x: number, y: number, r: number): void {
    const { g } = this;
    g.fillStyle = "#f6e6a8";
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#dcc67e";
    for (const [dx, dy, s] of [[-0.4, -0.3, 0.2], [0.3, 0.1, 0.27], [-0.2, 0.45, 0.16], [0.45, -0.45, 0.12]] as const) {
      g.beginPath();
      g.arc(x + dx * r, y + dy * r, s * r, 0, Math.PI * 2);
      g.fill();
    }
  }

  /** Whatever else was not nailed down. It falls more slowly than we do. */
  private drift(now: number, dt: number, w: number, h: number, speed: number, sec: number, back: number, mx: number, my: number): void {
    if (!back && now > this.next && sec > 1.4) {
      const n = this.made++, first = Math.floor(hash(this.seed, 1) * LOOSE.length);
      this.next = now + 900 + hash(this.seed, n + 30) * 700;
      this.things.push({ n: (first + n) % LOOSE.length, x: 0.08 + hash(this.seed, n + 90) * 0.84, y: h + 40, vy: 0.24 + hash(this.seed, n + 150) * 0.22, rot: hash(this.seed, n + 210) * 6, gone: 0 });
    }
    for (const t of this.things) {
      t.y -= Math.max(-900, speed * t.vy + 30) * dt;
      t.rot += dt * (t.n % 2 ? 0.9 : -0.7);
      const [path, name] = LOOSE[t.n]!, x = t.x * w, r = t.gone ? 1 - (now - t.gone) / 260 : 1;
      if (r <= 0) continue;
      this.sprite(this.l.sprite(`touhou/${path}`), t.gone ? x + (mx - x) * (1 - r) : x, t.y, 42 * r, t.rot);
      if (t.gone || back || Math.hypot(x - mx, t.y - my) > 34) continue;
      t.gone = now;
      this.count++;
      this.note = { text: `You have caught ${name}.`, at: now };
      this.l.caught(name, this.count);
    }
    while (this.things.length && (this.things[0]!.y < -60 || (this.things[0]!.gone && now - this.things[0]!.gone > 300))) this.things.shift();
  }
}
