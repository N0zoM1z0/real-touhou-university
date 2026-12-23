/** Snowball with legs (`shared/snowball.ts`). The legs are the interesting part. */
import { BALL_ID } from "../shared/carrier";
import { Dir } from "../shared/protocol";
import { Ball, BALL_ROOM, HEAP, HEAP_REACH } from "../shared/snowball";
import type { ToyEvent } from "../shared/toys";
import { CrowdView, cutout } from "./crowd";
import type { OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

const SCOOPED = ["Mmmf!", "Hey! HEY!", "I was STANDING there!", "Oh. Hello, everybody.", "Cold cold cold cold", "Is this the queue?", "I can see my feet. They are over THERE."];
const RUN = ["Is that a snowball?", "It has FEET.", "Run!", "Left! No, your OTHER left!", "Cirno!!"];

const BEST = "rtu.snowball";
const best = (): number => {
  try {
    return Number(localStorage.getItem(BEST)) || 0;
  } catch {
    return 0;
  }
};

export class SnowballView extends CrowdView {
  protected readonly enter = "Get into the snow";
  protected readonly key = "Stand up";
  protected readonly intro = "You are a snowball. Roll, with the direction keys. It gets bigger as it goes, and picks up anybody who was not looking. X to stand up, which nobody inside will be expecting.";
  private roll = 0;
  private lastX = HEAP.x as number;
  private ranAt = 0;

  constructor(l: OutingLender) {
    super(l, "ball", BALL_ID, HEAP);
  }

  private get r(): number {
    return this.running && this.gauge > 0 ? this.gauge / 100 : 0.55;
  }

  protected reach(): number {
    return this.running ? this.r + 1.4 : HEAP_REACH - 0.2;
  }

  override label(): string | null {
    const s = super.label();
    return s === this.enter && this.running ? "Dive in" : s;
  }

  protected override joined(id: number, now: number): void {
    const { host } = this.l;
    const e = id ? host.entities().get(id) : null;
    if (Math.hypot(host.me.x - this.x, host.me.y - this.y) > 14) return;
    playSfx("land");
    this.powder(this.x, this.y, 7, now);
    if (!e?.isNpc) return;
    e.chatText = SCOOPED[id % SCOOPED.length]!;
    e.chatUntil = now + 2400;
    if (this.aboard) host.shake(2, 120);
  }

  protected override over(how: number, ev: ToyEvent, mine: boolean, near: boolean, now: number): void {
    const { host } = this.l;
    const n = ev.tx ?? 0, tiles = ev.ty ?? 0;
    if (near) {
      this.powder(ev.x, ev.y, how === Ball.Burst ? 26 : 8, now);
      playSfx(how === Ball.Burst ? "catapult" : "splash");
      if (how === Ball.Burst) host.shake(mine ? 9 : 5, 420);
    }
    if (!mine || how === Ball.Empty) return;
    const feet = n * 2;
    const record = feet > best();
    if (record) {
      try {
        localStorage.setItem(BEST, String(feet));
      } catch { /* private window */ }
    }
    host.note("snowball");
    const tail = record && n > 1 ? " That is your best yet." : "";
    host.toast(how === Ball.Burst ? `Fwump. ${n === 1 ? "One person" : `${n} people`} in a star, ${tiles} tiles, ${feet} feet.${tail}` : `It has melted. ${n === 1 ? "You are" : `${n} of you are`} sitting in a puddle, ${tiles} tiles from where you were going.${tail}`, 6000);
    if (n >= 4) host.photo("Snowball with legs", `${feet} feet. One shoe unaccounted for.`, 1.7);
  }

  protected status(): string {
    if (this.left === 0) return "Packing the snow…";
    return `${this.riders.size * 2} feet sticking out${this.riders.size >= BALL_ROOM ? ", and no room for more" : ""} · Melts in ${this.left} s`;
  }

  protected height(): number {
    return this.r * 64 - 28;
  }

  // ── Pictures ──

  private ball: SpriteRef | null = null;
  private heap: SpriteRef | null = null;
  private flake: SpriteRef | null = null;

  private paint(): void {
    if (this.ball) return;
    this.ball = this.l.art(64, 64, (box) => {
      const disc = (cx: number, cy: number, r: number, c: string) => {
        for (let k = -r; k <= r; k++) {
          const half = Math.round(Math.sqrt(r * r - k * k));
          box(cx - half, cy + k, half * 2, 1, c);
        }
      };
      disc(32, 32, 31, "#8fa6c4");
      disc(32, 32, 30, "#d5e3f2");
      disc(30, 30, 26, "#eef5fc");
      // What it has been through
      for (const [x, y, w, h, c] of [[14, 22, 7, 2, "#c3d5e8"], [40, 14, 8, 2, "#c3d5e8"], [24, 44, 9, 2, "#c3d5e8"], [46, 36, 6, 2, "#c3d5e8"], [30, 28, 3, 5, "#6fa353"], [44, 46, 5, 3, "#8a6a4a"], [16, 36, 4, 2, "#8a6a4a"], [36, 20, 2, 2, "#6fa353"], [20, 14, 5, 3, "#ffffff"], [28, 10, 3, 2, "#ffffff"]] as const) box(x, y, w, h, c);
    });
    this.heap = this.l.art(76, 40, (box) => {
      const half = (k: number) => Math.round(37 * Math.sqrt(1 - ((38 - k) / 39) ** 2));
      for (let k = 0; k < 38; k++) box(38 - half(k), k + 1, half(k) * 2, 1, "#8fa6c4");
      for (let k = 2; k < 37; k++) box(39 - half(k - 1), k + 1, half(k - 1) * 2 - 2, 1, k > 27 ? "#d5e3f2" : "#f4f9ff");
      for (const [x, y] of [[14, 24], [30, 16], [24, 31], [60, 30], [40, 26]] as const) box(x, y, 7, 2, "#d5e3f2");
      // A sign, in somebody's best handwriting
      box(54, 8, 2, 26, "#6b4a35");
      box(46, 4, 20, 12, "#2a2433");
      box(47, 5, 18, 10, "#cfeaff");
      for (const y of [7, 10]) box(49, y, 13, 1, "#2f6fb0");
      box(49, 13, 6, 1, "#2f6fb0");
    });
    this.flake = this.l.art(8, 8, (box) => {
      box(1, 0, 6, 8, "#d5e3f2");
      box(0, 1, 8, 6, "#d5e3f2");
      box(2, 1, 4, 4, "#ffffff");
    });
  }

  private powder(x: number, y: number, n: number, now: number): void {
    this.paint();
    const ref = this.flake!;
    this.l.addFx(1000, now, (u, sec, put) => {
      for (let i = 0; i < n; i++) {
        const a = i * 2.4, far = 0.6 + (i % 5) * 0.45, s = 5 + (i % 4) * 2.5;
        put(ref, x + Math.cos(a) * u * far, y + Math.sin(a) * u * far * 0.7, 16 + (60 + (i % 3) * 30) * u * (1 - u) * 1.6 - 10 * u, s, s, sec * 4 + i, Math.min(1, (1 - u) * 3));
      }
    });
  }

  protected draw(now: number): void {
    this.paint();
    if (Math.abs(this.l.host.me.x - HEAP.x) < 26) this.add(this.heap, HEAP.x, HEAP.y + 0.6, 18, 76, 40, 0, false);
    const dx = this.x - this.lastX;
    this.lastX = this.x;
    if (!this.running) return;
    const { r } = this;
    if (Math.abs(dx) < 3) this.roll += dx / r + (Math.abs(this.vy) > Math.abs(this.vx) ? Math.abs(this.vy) * 0.016 / r : 0);
    if (now - this.ranAt > 2600 && Math.hypot(this.vx, this.vy) > 2) {
      this.ranAt = now;
      this.l.react(this.x + this.vx, this.y + this.vy, 5, 2, RUN, now);
    }
    const px = r * 32;
    const mid = px - 2;
    const all = this.inOrder;
    // Half of them behind, half in front, all of them running
    const limb = (i: number, front: boolean) => {
      const [id, who] = all[i % all.length]!;
      const a = this.roll + i * 2.39996;
      if (Math.sin(a * 0.5 + i) > 0 !== front) return;
      const out = front ? px * 0.7 : px + 4;
      // Mostly feet, and now and then whoever they belong to
      const feet = i >= all.length || i % 3 !== 1;
      const ref = cutout(this.l, this.look(id, who), Dir.Down, Math.floor(now / 110 + i) & 1 ? 2 : 0, feet ? 21 : 2, feet ? 32 : 18, 4);
      this.add(ref, this.x + (Math.sin(a) * out) / 32, this.y, mid + Math.cos(a) * out, 30, feet ? 15 : 20, feet ? a + Math.PI : a);
    };
    for (let i = 0; i < all.length * 2; i++) limb(i, false);
    this.add(this.ball, this.x, this.y, mid, px * 2, px * 2, this.roll, false);
    for (let i = 0; i < all.length * 2; i++) limb(i, true);
  }
}
