/** The great toad (`shared/toad.ts`): in, along, and out again. */
import { TOAD_ID } from "../shared/carrier";
import { Gulp, HOP_SEC, Toad, TOAD_HOME, TOAD_REACH, TOAD_ROOM } from "../shared/toad";
import type { ToyEvent } from "../shared/toys";
import { CrowdView, cutout } from "./crowd";
import type { OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

const INSIDE = ["It is roomier than it looks.", "Whose elbow is that?", "There is a lamp in here. And a chair.", "It smells of rain.", "I have stayed in worse inns.", "Does anybody have a frog in their throat? No? Other way round?"];
const WATCHING = ["Did that toad just EAT somebody?", "It looks so pleased.", "Lady Suwako! It is doing it again!", "Kero.", "I shall come back later."];
const LANDED = ["Incoming!", "Is it raining people?", "Ew. Ew, ew, ew.", "Nine for distance, two for hygiene."];

export class ToadView extends CrowdView {
  protected readonly enter = "Look into its mouth";
  protected readonly key = "Tickle it";
  protected readonly intro = "Gulp. It is dark, warm and not unfriendly. Hold a direction to lean on the inside, and it hops that way. X tickles it, and then you find out how far it can spit. The fuller, the further.";
  protected override readonly glides = false;
  private from: { x: number; y: number } = TOAD_HOME;
  private to: { x: number; y: number } = TOAD_HOME;
  private hopAt = -Infinity;
  private hicAt = -Infinity;
  private gulpAt = -Infinity;
  private spatAt = -Infinity;
  private flip = false;

  constructor(l: OutingLender) {
    super(l, "toad", TOAD_ID, TOAD_HOME);
  }

  protected reach(): number {
    return TOAD_REACH - 0.2;
  }

  protected override joined(id: number, now: number): void {
    this.gulpAt = now;
    if (Math.hypot(this.l.host.me.x - this.x, this.l.host.me.y - this.y) < 12) playSfx("gap");
    const e = id ? this.l.host.entities().get(id) : null;
    if (e?.isNpc) {
      e.chatText = INSIDE[id % INSIDE.length]!;
      e.chatUntil = now + 3000;
    } else this.l.react(this.x, this.y, 7, 2, WATCHING, now);
  }

  protected override acted(what: number, ev: ToyEvent, near: boolean, now: number): void {
    if (what === Gulp.Hiccup) {
      this.hicAt = now;
      if (near) playSfx("boing");
      if (this.aboard) this.l.host.toast("Hic.", 1200);
      return;
    }
    this.from = { x: ev.x, y: ev.y };
    this.to = { x: ev.tx ?? ev.x, y: ev.ty ?? ev.y };
    this.hopAt = now;
    if (Math.abs(this.to.x - this.from.x) > 0.3) this.flip = this.to.x < this.from.x;
    if (near) window.setTimeout(() => playSfx("step"), HOP_SEC * 1000);
  }

  protected override over(how: number, ev: ToyEvent, mine: boolean, near: boolean, now: number): void {
    if (how !== Toad.Spat) return;
    const { host } = this.l;
    const n = ev.tx ?? 1;
    this.spatAt = now;
    if (near) {
      playSfx("catapult");
      host.shake(mine ? 8 : 4, 300);
      window.setTimeout(() => this.l.react(host.me.x, host.me.y, 6, 2, LANDED, performance.now()), 1300);
    }
    if (!mine) return;
    host.note("toad");
    host.toast(n >= TOAD_ROOM ? "Ptoo! All four of you, and it was a full toad. Suwako is taking measurements." : `Ptoo! ${n === 1 ? "Only you in there. A toad does its best work full." : `${n} of you, in one breath.`}`, 5200);
  }

  protected status(): string {
    if (this.left === 0) return `Somebody else is looking in · ${this.riders.size} of ${TOAD_ROOM} inside`;
    return `Inside the toad · ${this.riders.size} of ${TOAD_ROOM} · It is getting tired of you: ${this.left} s`;
  }

  override tick(now: number, outdoors: boolean): void {
    const u = Math.max(0, Math.min(1, (now - this.hopAt) / 1000 / HOP_SEC));
    this.x = this.from.x + (this.to.x - this.from.x) * u;
    this.y = this.from.y + (this.to.y - this.from.y) * u;
    super.tick(now, outdoors);
  }

  protected height(): number {
    return 30 + this.riders.size * 4;
  }

  // ── Pictures ──

  private body: SpriteRef | null = null;
  private bodyLeft: SpriteRef | null = null;
  private mouth: SpriteRef | null = null;
  private sack: SpriteRef | null = null;

  private paint(): void {
    if (this.body) return;
    const [line, dark, skin, light, belly] = ["#22332a", "#4c7a45", "#6fa353", "#93c46a", "#e9e6b8"];
    const toad = (left: boolean) => this.l.art(72, 52, (put) => {
      const box = (x: number, y: number, w: number, h: number, c: string) => put(left ? 72 - x - w : x, y, w, h, c);
      const blob = (cx: number, cy: number, rx: number, ry: number, c: string) => {
        for (let k = -ry; k <= ry; k++) {
          const half = Math.round(rx * Math.sqrt(1 - (k / (ry + 0.5)) ** 2));
          box(cx - half, cy + k, half * 2, 1, c);
        }
      };
      // Back legs, then all of it, then the face
      blob(12, 42, 12, 9, line);
      blob(12, 42, 10, 7, dark);
      blob(34, 32, 33, 20, line);
      blob(34, 32, 31, 18, skin);
      blob(30, 25, 22, 9, light);
      blob(40, 41, 22, 8, belly);
      for (const [x, y] of [[12, 26], [20, 19], [28, 24], [17, 34], [36, 17]] as const) {
        box(x, y, 4, 3, dark);
        box(x + 1, y, 2, 1, light);
      }
      for (const x of [40, 57]) {
        blob(x, 13, 8, 8, line);
        blob(x, 13, 6, 6, "#f0c94a");
        box(x - 4, 12, 8, 3, line);
        box(x - 3, 9, 2, 2, "#ffffff");
      }
      // Very pleased with itself
      box(30, 33, 34, 2, line);
      box(28, 31, 3, 3, line);
      box(63, 30, 3, 4, line);
      for (const x of [24, 50]) {
        box(x, 46, 14, 6, line);
        box(x + 1, 47, 12, 4, skin);
        box(x + 4, 49, 1, 3, line);
        box(x + 8, 49, 1, 3, line);
      }
    });
    this.body = toad(false);
    this.bodyLeft = toad(true);
    this.mouth = this.l.art(36, 20, (box) => {
      box(3, 0, 30, 20, line);
      box(0, 4, 36, 12, line);
      box(4, 2, 28, 16, "#7a2f3d");
      box(2, 5, 32, 10, "#7a2f3d");
      box(9, 11, 18, 7, "#d9707c");
      box(12, 12, 10, 2, "#eb96a0");
    });
    this.sack = this.l.art(24, 16, (box) => {
      box(3, 0, 18, 16, line);
      box(0, 3, 24, 10, line);
      box(4, 1, 16, 14, belly);
      box(1, 4, 22, 8, belly);
      box(6, 3, 6, 3, "#fbfadf");
    });
  }

  protected draw(now: number): void {
    this.paint();
    const u = (now - this.hopAt) / 1000 / HOP_SEC;
    const far = Math.hypot(this.to.x - this.from.x, this.to.y - this.from.y);
    const up = u < 1 ? 4 * (14 + far * 9) * u * (1 - u) : 0;
    const flat = u >= 1 && u < 1.35 ? 1 - Math.sin(((u - 1) / 0.35) * Math.PI) * 0.22 : 1;
    const n = this.running ? this.riders.size : 0;
    const gulp = Math.max(0, 1 - (now - this.gulpAt) / 420), hic = now - this.hicAt < 900, spat = Math.max(0, 1 - (now - this.spatAt) / 380);
    const shake = hic ? Math.sin(now * 0.05) * 0.05 : 0;
    const breath = Math.sin(now * 0.0022) * 0.02;
    const w = 72 * (1 + n * 0.11 + breath + gulp * 0.12 + (hic ? 0.12 : 0) - spat * 0.18) * (2 - flat);
    const h = 52 * (1 + n * 0.06 - breath + (u < 1 ? 0.06 : 0) - gulp * 0.1) * flat;
    const side = this.flip ? -1 : 1;
    this.add(this.flip ? this.bodyLeft : this.body, this.x + shake, this.y, up + h / 2 - 2, w, h, 0, false);
    // Open for visitors, and on the way out
    const { me } = this.l.host;
    const open = Math.max(gulp, spat, !this.running && up === 0 && Math.hypot(me.x - this.x, me.y - this.y) < this.reach() ? 0.75 + Math.sin(now * 0.004) * 0.12 : 0);
    const mx = this.x + (side * w * 0.17) / 32;
    if (open > 0.05) this.add(this.mouth, mx, this.y, up + h * 0.36, 36, 20 * open);
    else if (n > 0) {
      const all = this.inOrder;
      const [id, who] = all[Math.floor(now / 1700) % all.length]!;
      // Somebody would like a look at the view
      if (now % 1700 < 1000) {
        this.add(this.mouth, mx, this.y, up + h * 0.36, 30, 11);
        this.add(cutout(this.l, this.look(id, who), 0, 1, 8, 17, 6), mx, this.y, up + h * 0.36, 20, 9);
      }
    } else if (now % 5200 < 700) this.add(this.sack, this.x + (side * w * 0.14) / 32, this.y, h * 0.24, 24 * (0.6 + Math.sin(((now % 5200) / 700) * Math.PI) * 0.6), 16);
  }
}
