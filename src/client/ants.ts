/** Carried off by ants (`shared/ants.ts`): flat on one's back, on some thousands of feet. */
import { antAt, ANT_GAP, ANT_LEN, Ants, BACK_DOOR, MOSS, MOSS_REACH, NEST, Order, Post, readGauge } from "../shared/ants";
import { ANTS_ID } from "../shared/carrier";
import { Dir } from "../shared/protocol";
import { lookSprite, type ToyEvent } from "../shared/toys";
import { CrowdView, slice, type Inside } from "./crowd";
import type { OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import { SMALL } from "./toys_rough";

const ORDERS: Readonly<Record<number, string>> = {
  [Order.Go]: "Column, MARCH! And watch the elbows!",
  [Order.Road]: "HALT, bus! Nine thousand crossing!",
  [Order.Head]: "Head first. In you go. …In you GO.",
  [Order.Feet]: "Turn it round! Other end!",
  [Order.Run]: "Stand back. They want a run-up.",
  [Order.Sorry]: "I am so sorry. I *asked* them to measure.",
};
const WATCHING = ["Is that person all right?", "They look so peaceful.", "Should we help the ants?", "That is one way to miss class.", "Somebody ordered a student?"];
const POSTED = ["Return to sender!", "It does not FIT!", "Have they tried folding?"];

export class AntView extends CrowdView {
  protected readonly enter = "Lie down on the moss";
  protected readonly key = "Get up";
  protected readonly intro = "Just for a moment. The moss is soft, and it is quiet, and the clearing is moving slightly.";
  private s = 0;
  private post = Post.March;
  private postAt = 0;
  private bonkAt = -Infinity;
  private small = false;
  private seen = 0;

  constructor(l: OutingLender) {
    super(l, "ants", ANTS_ID, MOSS);
  }

  protected reach(): number {
    return MOSS_REACH - 0.2;
  }

  /** Told at the start, because ants never ask. */
  protected override fare(): number {
    this.small = this.l.sizeOf(0, performance.now()) <= SMALL + 0.1;
    return this.small ? 1 : 0;
  }

  protected override said(line: number): string | null {
    return ORDERS[line] ?? null;
  }

  override label(): string | null {
    return this.aboard ? this.key : super.label();
  }

  occupied(): boolean {
    return this.label() !== null;
  }

  protected override over(how: number, _ev: ToyEvent, mine: boolean, near: boolean, now: number): void {
    if (how !== Ants.Returned) return;
    this.bonkAt = now;
    if (near) {
      playSfx("headbutt");
      window.setTimeout(() => this.l.react(NEST.x, NEST.y, 8, 2, POSTED, performance.now()), 500);
    }
    if (!mine) return;
    const { host } = this.l;
    host.note("ants");
    host.shake(7, 260);
    host.toast(this.small
      ? "You fit. Nobody was ready for that. There is a hall, and a queen, and a form, and the back door is on the other side of the forest."
      : "Undeliverable. The ants put you back where people go, and one of them pats your ankle.", 5600);
  }

  protected status(): string {
    if (this.post) return ["", "At the nest · head first", "At the nest · feet first", "At the nest · with a run-up"][this.post]!;
    return this.left === 0 ? "Lying down · perfectly still" : `Carried off · ${Math.max(1, Math.round(ANT_LEN - this.s))} tiles to the nest`;
  }

  /** Where number `i` in the row is. */
  private lies(i: number): { x: number; y: number; dx: number; dy: number } {
    const s = this.s - i * ANT_GAP;
    const p = antAt(s);
    // Behind the moss, for as long as nobody has moved
    return s >= 0 ? p : { ...p, x: p.x + p.dx * s, y: p.y + p.dy * s };
  }

  override seat(id = 0): { x: number; y: number; up: number } {
    const i = this.riders.get(id)?.place ?? 0;
    return { ...this.lies(i), up: 0 };
  }

  override tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.1, (now - this.seen) / 1000);
    this.seen = now;
    if (this.running) {
      const g = readGauge(this.gauge);
      if (g.post !== this.post) {
        this.post = g.post;
        this.postAt = now;
        if (this.post && Math.hypot(this.l.host.me.x - NEST.x, this.l.host.me.y - NEST.y) < 13) playSfx("boing");
      }
      // Between one word from the server and the next
      const pace = Math.min(12, Math.hypot(this.vx, this.vy));
      this.s += (g.s - this.s) * (1 - Math.exp(-dt * 10)) + (this.post === Post.March && this.left > 0 ? pace * dt * 0.5 : 0);
    } else {
      this.s = 0;
      this.post = Post.March;
    }
    super.tick(now, outdoors);
    if (this.running && this.post === Post.March && this.left > 0 && now % 5000 < dt * 1000) this.l.react(this.x, this.y, 7, 1, WATCHING, now);
  }

  protected height(): number {
    return 4;
  }

  // ── Pictures ──

  private ant: [SpriteRef, SpriteRef] | null = null;
  private moss: SpriteRef | null = null;
  private hill: SpriteRef | null = null;
  private bump: SpriteRef | null = null;

  private paint(): void {
    if (this.ant) return;
    const ant = (k: number) => this.l.art(6, 5, (box) => {
      box(0, 1, 2, 2, "#1a0f0c");
      box(2, 2, 1, 1, "#1a0f0c");
      box(3, 1, 3, 2, "#2c1712");
      box(4, 1, 1, 1, "#6a4030");
      for (const x of k ? [0, 3, 5] : [1, 2, 4]) box(x, 3, 1, 2, "#1a0f0c");
    });
    this.ant = [ant(0), ant(1)];
    this.moss = this.l.art(56, 26, (box) => {
      const blob = (cx: number, cy: number, rx: number, ry: number, c: string) => {
        for (let k = -ry; k <= ry; k++) {
          const half = Math.round(rx * Math.sqrt(1 - (k / (ry + 0.5)) ** 2));
          box(cx - half, cy + k, half * 2, 1, c);
        }
      };
      blob(28, 13, 27, 12, "#2f6b34");
      blob(27, 12, 25, 10, "#4a8f3c");
      blob(24, 11, 18, 7, "#6cb04a");
      for (let i = 0; i < 26; i++) box(6 + ((i * 17) % 44), 4 + ((i * 7) % 17), 2, 1, i % 3 ? "#8fcb5e" : "#2f6b34");
      for (const [x, y] of [[12, 8], [40, 15], [33, 6]] as const) {
        box(x, y, 2, 2, "#fff4d8");
        box(x, y + 2, 1, 1, "#d8c48a");
      }
    });
    const hill = (w: number, h: number, hole: number) => this.l.art(w, h, (box) => {
      for (let y = 0; y < h; y++) {
        const half = Math.round((w / 2) * Math.sqrt((y + 1) / h));
        box(w / 2 - half, y, half * 2, 1, "#4a2f1e");
        if (half > 2) box(w / 2 - half + 1, y, half * 2 - 2, 1, y < h * 0.35 ? "#c39a63" : y < h * 0.7 ? "#a87d4c" : "#8c643a");
      }
      for (let i = 0; i < w; i++) box((i * 13) % (w - 8) + 4, Math.round(h * 0.45) + ((i * 5) % Math.round(h * 0.5)), 1, 1, i % 2 ? "#6f4b2b" : "#dcb67c");
      box(w / 2 - hole, 1, hole * 2, 2, "#170d0a");
    });
    this.hill = hill(46, 18, 3);
    this.bump = hill(26, 10, 2);
  }

  /** `n` ants on their way, all of them certain. */
  private crowd(now: number, n: number, at: (i: number) => { x: number; y: number }): void {
    const [a, b] = this.ant!;
    for (let i = 0; i < n; i++) {
      const p = at(i);
      this.solids.push({ ref: (Math.floor(now / 90) + i) & 1 ? a : b, x: p.x, y: p.y, z: 2, w: 6, h: 5, rot: 0, bare: true });
    }
  }

  protected draw(now: number): void {
    this.paint();
    this.solids.push({ ref: this.moss!, x: MOSS.x, y: MOSS.y, z: 0, w: 56, h: 26, rot: 0, flat: true, bare: true });
    const wob = Math.max(0, 1 - (now - this.bonkAt) / 500);
    this.solids.push({ ref: this.hill!, x: NEST.x, y: NEST.y + 0.1, z: 8 - wob * 2, w: 46 * (1 + wob * 0.2), h: 18 * (1 - wob * 0.3), rot: 0, bare: true });
    this.solids.push({ ref: this.bump!, x: BACK_DOOR.x, y: BACK_DOOR.y + 0.1, z: 4, w: 26, h: 10, rot: 0, bare: true });
    // There is always somebody coming back for more
    const t = now * 0.001;
    this.crowd(now, 14, (i) => {
      const u = (t * 0.55 + i * 0.5) % 7;
      const p = antAt(i % 2 ? u : ANT_LEN - u);
      return { x: p.x + p.dy * (i % 2 ? 0.12 : -0.12), y: p.y - p.dx * 0.1 + Math.sin(i * 5) * 0.05 };
    });
    if (!this.running) return;
    for (const [id, who] of this.inOrder) this.rider(id, who, now);
  }

  private rider(id: number, who: Inside, now: number): void {
    const p = this.lies(who.place);
    const k = this.l.sizeOf(id, now);
    const path = lookSprite(this.l.host.skins, this.look(id, who));
    const first = who.place === 0 && this.post !== Post.March;
    const sec = (now - this.postAt) / 1000;
    const moving = this.left > 0 && this.post === Post.March;
    if (first && this.post !== Post.RunUp) {
      // They do try
      const push = Math.abs(Math.sin(sec * 5.2));
      const head = this.post === Post.HeadFirst;
      const body = slice(this.l, path, Dir.Down, 1);
      const h = 32 * k * (1 - push * 0.16);
      if (body) this.solids.push({ ref: body, x: NEST.x, y: NEST.y, z: 13 + h / 2 + push * 3, w: 32 * k * (1 + push * 0.1), h, rot: (head ? Math.PI : 0) + Math.sin(sec * 9) * 0.12, bare: true });
      this.crowd(now, 12, (i) => ({ x: NEST.x + Math.cos(i * 0.52 + sec * 0.6) * 0.62, y: NEST.y + Math.sin(i * 0.52 + sec * 0.6) * 0.3 }));
      return;
    }
    const bob = moving || this.post === Post.RunUp ? Math.sin(now * 0.02 + who.place * 1.7) * 1.2 : 0;
    // Flat out, whichever way it is going. Upright they would only look as if they were standing
    const flip = p.dx < -0.3 ? -1 : 1;
    const body = slice(this.l, path, Dir.Down, 1);
    const rot = flip * (Math.PI / 2) + Math.sin(now * 0.006 + who.place) * 0.05;
    if (body) this.solids.push({ ref: body, x: p.x, y: p.y - 0.02, z: 12 + bob, w: 32 * k, h: 32 * k, rot, bare: true });
    this.crowd(now, 11, (i) => {
      const along = (i / 10 - 0.5) * 0.86 * k, across = ((i * 7) % 5) / 5 - 0.4;
      return { x: p.x + along, y: p.y - 0.05 + across * 0.22 };
    });
  }
}
