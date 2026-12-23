/**
 * Misty Lake, frozen (`frost.ts`): what Cirno says about it, the ice itself for the flat view, and what becomes of
 * whoever is standing on it when it goes. Loaded the first time somebody pays her a compliment.
 */
import { CRACK_SEC, FROST_SEC, frozenAt, PRAISES, SPREAD } from "../shared/frost";
import type { ToyEvent } from "../shared/toys";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { PartyLender } from "./toys_party";

const COUNTING = [
  "One! …Go on.",
  "Two! I KNEW it!",
  "Three! That's nearly nine!",
  "Four! Is it getting colder, or am I getting STRONGER?",
  "Five! Say it louder!",
  "Six! Even my name is a big number!",
  "Seven! Or was that six? SEVEN!",
  "Eight! Everybody stand BACK!",
  "NINE!! PERFECT FREEZE!!!",
];
const RESTING = "Hee hee. The strongest needs a nap now. Tell me again later.";
const COLD = ["The LAKE. The whole LAKE.", "I had laundry out.", "Who told her she was strong?", "Skates! Does anybody have skates?", "My boat!", "It is June, Cirno.", "Do not lick it."];

const CHUNK = 8;
const TS = 32;

/**
 * Cracks run from the middle of one side of a tile to a knee somewhere inside it, so that they join up with whatever the
 * next tile has. Sixteen tiles across, one for each choice of sides; three knees down, thin and then wide.
 */
function cracked(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = TS * 16;
  c.height = TS * 6;
  const g = c.getContext("2d")!;
  const ends = [[16, 0], [32, 16], [16, 32], [0, 16]] as const;
  for (let row = 0; row < 6; row++) {
    const wide = row >= 3 ? 1 : 0;
    const kx = [11, 20, 15][row % 3]!;
    const ky = [19, 12, 22][row % 3]!;
    for (let n = 1; n < 16; n++) {
      g.save();
      g.beginPath();
      g.rect(n * TS, row * TS, TS, TS);
      g.clip();
      for (const [ink, off] of [["#f7fdff", 1], ["#3d7da6", 0]] as const) {
        g.fillStyle = ink;
        ends.forEach(([ex, ey], side) => {
          if (!(n & (1 << side))) return;
          for (let k = 0; k <= 20; k++) {
            const u = k / 20;
            // Straight at both ends, and undecided in between
            const wob = Math.round(Math.sin(u * Math.PI) * Math.sin(u * 9 + side * 2 + row) * 3);
            const x = Math.round(kx + (ex - kx) * u) + (side % 2 ? 0 : wob);
            const y = Math.round(ky + (ey - ky) * u) + (side % 2 ? wob : 0);
            g.fillRect(n * TS + x - wide + off, row * TS + y - wide + off, 2 + wide, 2 + wide);
          }
        });
      }
      g.restore();
    }
  }
  return c;
}

/** 0 to 1, always the same for the same side of the same tile. */
function chance(x: number, y: number, side: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7 + side * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

export class FrostView {
  /** Server clock at which it froze. */
  at = -1;
  count = 0;
  private x = -18;
  private y = 5;
  private wasFrozen = false;
  private crackle = 0;
  private slippedAt = 0;
  private readonly chunks = new Map<number, HTMLCanvasElement | null>();
  private flake: SpriteRef | null = null;
  private crackSheet: HTMLCanvasElement | null = null;

  constructor(private readonly l: PartyLender & { soak(why: string): void; onIce(): boolean }) {}

  private cirno(text: string, now: number, ms: number): void {
    for (const e of this.l.host.entities().values()) {
      if (!e.isNpc || !e.name.startsWith("Cirno")) continue;
      e.chatText = text;
      e.chatUntil = now + ms;
    }
  }

  /** What she will say to one more. */
  get next(): string {
    const clock = this.l.host.clockSec(performance.now());
    if (this.at >= 0 && clock < this.at + FROST_SEC + 150) return `Cirno: “${RESTING}”`;
    return `Cirno: “${COUNTING[Math.min(PRAISES - 1, this.count)]!}”`;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    this.count = (ev.a ?? 0) % PRAISES;
    if (ev.at === undefined) {
      this.cirno(ev.a ? COUNTING[ev.a - 1]! : RESTING, now, 3600);
      if (ev.a) playSfx("coin");
      return;
    }
    this.at = ev.at;
    this.x = ev.x;
    this.y = ev.y;
    const clock = host.clockSec(now);
    if (!frozenAt(ev.at, clock) || clock - ev.at > 3) return;
    if (ev.id === host.myId()) host.note("lake");
    this.cirno(COUNTING[PRAISES - 1]!, now, 5200);
    playSfx("timestop");
    host.shake(8, 700);
    host.fireworks(ev.x, ev.y, 2);
    host.toast("Misty Lake is frozen solid. Go and slide on it. It will not last.", 5200);
    this.l.react(host.me.x, host.me.y, 14, 5, COLD, now);
  }

  frozen(now: number): boolean {
    return this.at >= 0 && frozenAt(this.at, this.l.host.clockSec(now));
  }

  /** How far it has got, in tiles from where she stands. */
  reach(now: number): number {
    return this.frozen(now) ? (this.l.host.clockSec(now) - this.at) * SPREAD : 0;
  }

  get centre(): { x: number; y: number } {
    return { x: this.x, y: this.y };
  }

  /** 0 is sound, 1 is about to go. */
  cracks(now: number): number {
    if (this.at < 0) return 0;
    return Math.max(0, Math.min(1, (this.l.host.clockSec(now) - this.at - FROST_SEC + CRACK_SEC) / CRACK_SEC));
  }

  covers(x: number, y: number, now: number): boolean {
    return this.at >= 0 && Math.hypot(x - this.x, y - this.y) < this.reach(now) && this.l.host.grid.isWater(x, y);
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const on = this.frozen(now);
    const c = this.cracks(now);
    const near = outdoors && host.grid.isWater(host.me.x, host.me.y);
    if (on && c > 0 && now > this.crackle) {
      this.crackle = now + 1700 - c * 1200;
      if (outdoors) {
        if (near) host.shake(1 + c * 3, 160);
        playSfx("step");
        if (c < 0.3 && near) host.toast("The ice has made a remark. Get to the bank.", 3200);
      }
    }
    if (this.wasFrozen && !on) {
      this.chunks.clear();
      if (outdoors) {
        playSfx("splash");
        host.shake(5, 400);
        this.cirno("Hmph. I was getting bored of it anyway.", now, 4200);
        if (this.l.onIce()) this.l.soak("The ice is gone. You were on it.");
      }
    }
    this.wasFrozen = on;
    if (on && near && host.me.moving && now > this.slippedAt) {
      this.slippedAt = now + 9000 + Math.random() * 9000;
      this.l.react(host.me.x, host.me.y, 9, 2, COLD, now);
    }
  }

  // ── The ice, for the flat view ──

  private chunk(cx: number, cy: number, code: (x: number, y: number) => string): HTMLCanvasElement | null {
    const key = cx * 4096 + cy;
    const old = this.chunks.get(key);
    if (old !== undefined) return old;
    const c = document.createElement("canvas");
    c.width = c.height = CHUNK * TS;
    const g = c.getContext("2d")!;
    const rnd = (n: number) => {
      const s = Math.sin((cx * 57 + cy * 131 + n) * 127.1) * 43758.5453;
      return s - Math.floor(s);
    };
    let any = false;
    const wet = (x: number, y: number) => code(x, y) === "W";
    for (let j = 0; j < CHUNK; j++) {
      for (let i = 0; i < CHUNK; i++) {
        const x = cx * CHUNK + i;
        const y = cy * CHUNK + (CHUNK - 1 - j);
        if (!wet(x, y)) continue;
        any = true;
        const px = i * TS;
        const py = j * TS;
        g.fillStyle = "#b5dff1";
        g.fillRect(px, py, TS, TS);
        // Plates of it, a little lighter and a little darker, none of them on the tile grid
        g.fillStyle = "#c8ebf8";
        const n = (x * 7 + y * 13) & 7;
        g.fillRect(px + (n * 3) % 9, py + n, 18, 9);
        g.fillRect(px + 9 - (n % 5), py + 18 - (n % 3), 20, 7);
        g.fillStyle = "#a3d2ea";
        g.fillRect(px + 20 - n, py + 27, 10, 2);
        g.fillRect(px + n * 2, py + 14, 7, 2);
        // Snow along the banks
        g.fillStyle = "#f3fbff";
        if (!wet(x, y + 1)) for (let k = 0; k < TS; k += 4) g.fillRect(px + k, py, 4, 3 + ((k * 5 + x * 3) % 4));
        if (!wet(x, y - 1)) for (let k = 0; k < TS; k += 4) g.fillRect(px + k, py + TS - 3 - ((k * 3 + x) % 3), 4, 6);
        if (!wet(x - 1, y)) for (let k = 0; k < TS; k += 4) g.fillRect(px, py + k, 3 + ((k + y * 5) % 3), 4);
        if (!wet(x + 1, y)) for (let k = 0; k < TS; k += 4) g.fillRect(px + TS - 3 - ((k * 3 + y) % 3), py + k, 6, 4);
      }
    }
    if (any) {
      g.globalCompositeOperation = "source-atop";
      // Long scratches, as if somebody had been practising
      for (let n = 0; n < 5; n++) {
        let x = rnd(n) * CHUNK * TS;
        let y = rnd(n + 20) * CHUNK * TS;
        const dx = rnd(n + 40) - 0.5;
        const dy = (rnd(n + 60) - 0.5) * 0.6;
        g.fillStyle = n % 2 ? "#ffffff" : "#8fc3df";
        for (let k = 0; k < 26; k++) g.fillRect(Math.round((x += dx * 5)), Math.round((y += dy * 5)), 3, 1);
      }
      g.globalCompositeOperation = "source-over";
    }
    const out = any ? c : null;
    this.chunks.set(key, out);
    return out;
  }

  /** Between the ground and everything that stands on it. */
  draw(g: CanvasRenderingContext2D, now: number, x0: number, y0: number, x1: number, y1: number): void {
    if (!this.frozen(now)) return;
    const { host } = this.l;
    const { originX, originY, height } = host.grid;
    const top = originY + height;
    const reach = this.reach(now) * TS;
    const mx = (this.x + 0.5 - originX) * TS;
    const my = (top - this.y - 0.5) * TS;
    g.save();
    // Only while the edge of it can be seen
    const far = Math.hypot(Math.max(Math.abs(x0 - mx), Math.abs(x1 - mx)), Math.max(Math.abs(y0 - my), Math.abs(y1 - my)));
    if (reach * 0.8 < far) {
      g.beginPath();
      // It grows in spikes
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const r = reach * (i % 2 ? 1 : 0.86 + 0.06 * Math.sin(i * 5));
        g.lineTo(mx + Math.cos(a) * r, my + Math.sin(a) * r);
      }
      g.clip();
    }
    const c = this.cracks(now);
    const code = (x: number, y: number) => host.tileCode(x, y);
    for (let cx = Math.floor((x0 / TS + originX) / CHUNK); cx <= Math.floor((x1 / TS + originX) / CHUNK); cx++) {
      for (let cy = Math.floor((top - 1 - y1 / TS) / CHUNK); cy <= Math.floor((top - y0 / TS) / CHUNK); cy++) {
        const px = (cx * CHUNK - originX) * TS;
        const py = (top - (cy + 1) * CHUNK) * TS;
        const side = CHUNK * TS;
        // It has not come this far yet
        if (Math.hypot(Math.max(px - mx, 0, mx - px - side), Math.max(py - my, 0, my - py - side)) > reach) continue;
        const pic = this.chunk(cx, cy, code);
        if (pic) g.drawImage(pic, px, py);
      }
    }
    if (c > 0) {
      const sheet = (this.crackSheet ??= cracked());
      for (let ty = Math.floor(y0 / TS); ty <= Math.floor(y1 / TS); ty++) {
        for (let tx = Math.floor(x0 / TS); tx <= Math.floor(x1 / TS); tx++) {
          if (code(tx + originX, top - 1 - ty) !== "W") continue;
          const p = c * 0.62;
          const n = (chance(tx, ty, 0) < p ? 1 : 0) | (chance(tx + 1, ty, 1) < p ? 2 : 0) | (chance(tx, ty + 1, 0) < p ? 4 : 0) | (chance(tx, ty, 1) < p ? 8 : 0);
          if (n > 0) g.drawImage(sheet, n * TS, ((((tx * 7 + ty * 13) % 3) + 3) % 3 + (c > 0.6 ? 3 : 0)) * TS, TS, TS, tx * TS, ty * TS, TS, TS);
        }
      }
    }
    g.restore();
  }

  collect(now: number): void {
    if (!this.frozen(now)) return;
    this.flake ??= this.l.art(7, 7, (box) => {
      box(3, 0, 1, 7, "#ffffff");
      box(0, 3, 7, 1, "#ffffff");
      box(1, 1, 1, 1, "#d8f2ff");
      box(5, 1, 1, 1, "#d8f2ff");
      box(1, 5, 1, 1, "#d8f2ff");
      box(5, 5, 1, 1, "#d8f2ff");
    });
    const { me } = this.l.host;
    const t = now * 0.001;
    for (let i = 0; i < 16; i++) {
      const x = me.x + ((i * 5.3 + t * 0.4) % 20) - 10;
      const y = me.y + ((i * 3.7) % 12) - 6;
      if (!this.covers(Math.round(x), Math.round(y), now)) continue;
      const u = (t * 0.3 + i * 0.13) % 1;
      this.l.board(this.flake, x, y, 6 + u * 30, 7, 7, u * 3, Math.sin(u * Math.PI));
    }
  }
}
