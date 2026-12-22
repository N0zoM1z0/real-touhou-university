/** Lunch in the bamboo (`somen.ts`): the flume, what floats down it, and Yuyuko. */
import { Dir } from "../shared/protocol";
import { beside, BUNDLES, FLUME, GAP_SEC, lunchAt, Noodle, noodleKind, noodleX, YUYUKO_X, yuyukoTakes } from "../shared/somen";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const Z = 24;
const YUYUKO = "characters/yuyuko.png";
const ATE: Readonly<Record<number, readonly string[]>> = {
  [Noodle.Plain]: ["Slurp.", "Cold, and gone at once.", "That one was yours. Nobody can prove otherwise."],
  [Noodle.Pink]: ["The pink one! That is good luck, or beetroot."],
  [Noodle.Chilli]: ["That was not somen. That was CHILLI."],
  [Noodle.Ice]: ["An ice cube with one noodle in it. Cirno has been helping."],
};
const MISSED = ["Water.", "Bamboo. You bit the bamboo.", "It went past while you were aiming.", "Somebody upstream says thank you."];
const YUM = ["Mmm.", "Was that somebody's?", "And another.", "I am only here for the company.", "Youmu, my other chopsticks.", "They come to me. I did not ask them to."];

export class Somen implements Outing {
  readonly solids: Solid[] = [];
  private day = -1;
  private readonly gone = new Set<number>();
  private readonly bowls = new Map<number, number>();
  private poked = -Infinity;
  private waiting = 0;
  private yum = -1;
  private greeted = -1;
  private open = false;

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const n = ev.a ?? -1;
    this.gone.add(n);
    this.bowls.set(ev.id, (this.bowls.get(ev.id) ?? 0) + 1);
    const mine = ev.id === host.myId();
    this.lift(n, mine ? 0 : ev.id, now);
    if (!mine) return;
    this.waiting = 0;
    const kind = noodleKind(this.day, n);
    playSfx("catch");
    host.toast(ATE[kind]![n % ATE[kind]!.length]!, 2400);
    if (kind === Noodle.Chilli) {
      host.hurry(9000, "Chilli");
      host.shake(3, 300);
      this.l.hop(0, now);
      host.say("HOT! HOT! HOT!", 2400);
    } else if (kind === Noodle.Ice) host.say("My HEAD.", 2200);
    else if (kind === Noodle.Pink) host.fireworks(host.me.x, host.me.y + 3, 0);
  }

  /** Out of the water and into somebody. */
  private lift(n: number, id: number, now: number): void {
    const ref = this.bundle(noodleKind(this.day, n));
    const to = this.l.where(id);
    if (!to) return;
    const { x, y } = to;
    this.l.addFx(520, now, (u, _s, put) => put(ref, x, FLUME.y + (y - FLUME.y) * u, Z + 4 + Math.sin(u * Math.PI * 0.7) * 26 - u * 6, 15 * (1 - u * 0.6), 12 * (1 - u * 0.6)));
  }

  label(): string | null {
    const { host } = this.l;
    return this.open && beside(host.me.x, host.me.y) && host.free() ? "Chopsticks!" : null;
  }

  use(now: number): boolean {
    if (now - this.poked < 700) return true;
    this.poked = this.waiting = now;
    const { host } = this.l;
    host.send({ k: "somen", x: host.me.x, y: host.me.y });
    playSfx("step");
    return true;
  }

  slip(now: number): string | null {
    const { host } = this.l;
    if (!this.open || !beside(host.me.x, host.me.y)) return null;
    const at = lunchAt(host.clockSec(now));
    if (!at) return null;
    const left = BUNDLES - 1 - Math.floor(at.sec / GAP_SEC);
    const n = this.bowls.get(host.myId()) ?? 0;
    return `${n} ${n === 1 ? "mouthful" : "mouthfuls"} · ${left > 0 ? `${left} still to come` : "that was the last of it"}${host.me.x < YUYUKO_X ? " · Yuyuko is upstream of you" : ""}`;
  }

  occupied(): boolean {
    const { me } = this.l.host;
    return this.open && beside(me.x, me.y);
  }

  hides(id: number): boolean {
    if (!this.open) return false;
    const { host } = this.l;
    const e = host.entities().get(id);
    return Boolean(e?.isNpc && host.skins[e.skinIdx]?.id === "yuyuko");
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const at = lunchAt(host.clockSec(now));
    const near = outdoors && Math.hypot(host.me.x - 38, host.me.y - FLUME.y) < 26;
    if (this.waiting && now - this.waiting > 600) {
      this.waiting = 0;
      host.toast(MISSED[Math.floor(now) % MISSED.length]!, 1700);
    }
    if (!at) {
      if (this.open && near) this.finish();
      this.open = false;
      this.solids.length = 0;
      return;
    }
    if (at.day !== this.day) {
      this.day = at.day;
      this.gone.clear();
      this.bowls.clear();
      this.yum = -1;
    }
    this.open = true;
    if (!near) {
      this.solids.length = 0;
      return;
    }
    if (this.greeted !== at.day && Math.hypot(host.me.x - 38, host.me.y - FLUME.y) < 11) {
      this.greeted = at.day;
      host.toast("Lunch: somen, down a split bamboo, cold water included. Stand beside it and press X when something floats past.", 5200);
    }
    this.lay(at.sec, at.day, now);
  }

  private finish(): void {
    const { host } = this.l;
    let best = -1, most = 0;
    for (const [id, n] of this.bowls) if (n > most) [best, most] = [id, n];
    if (most === 0) return;
    host.toast(`Lunch is over. ${best === host.myId() ? "You" : (host.nameOf(best) ?? "Somebody")} had the most, not counting Yuyuko: ${most}. Nobody counts Yuyuko.`, 5000);
    this.bowls.clear();
  }

  private lay(sec: number, day: number, now: number): void {
    const out = this.solids;
    out.length = 0;
    for (let x = FLUME.x1; x <= FLUME.x0; x++) {
      const tilt = (x - FLUME.x1) * 0.9;
      if (x % 3 === 1) out.push({ ref: this.trestle, x, y: FLUME.y + 0.01, z: 11 + tilt / 2, w: 22, h: 24 + tilt, rot: 0 });
      out.push({ ref: this.pipe(Math.floor(now / 160 + x) % 4), x, y: FLUME.y, z: Z + tilt, w: 33, h: 13, rot: 0 });
    }
    const newest = Math.floor(sec / GAP_SEC);
    for (let n = Math.max(0, newest - 3); n <= newest; n++) {
      const x = noodleX(n, sec);
      if (x === null || this.gone.has(n)) continue;
      if (x < YUYUKO_X && yuyukoTakes(day, n)) {
        if (this.yum < n) {
          this.yum = n;
          const ref = this.bundle(noodleKind(day, n));
          this.l.addFx(480, now, (u, _s, put) => put(ref, YUYUKO_X, FLUME.y + 0.6 * u, Z + 4 + Math.sin(u * 2.4) * 24, 15 * (1 - u * 0.5), 12 * (1 - u * 0.5)));
          if (n % 3 === 0) this.line = { text: YUM[(n / 3) % YUM.length]!, until: now + 2300 };
        }
        continue;
      }
      out.push({ ref: this.bundle(noodleKind(day, n)), x, y: FLUME.y - 0.03, z: Z + 5 + (x - FLUME.x1) * 0.9 + Math.sin(now * 0.01 + n) * 0.8, w: 17, h: 11, rot: Math.sin(now * 0.004 + n) * 0.14 });
    }
  }
  private line: { text: string; until: number } | null = null;

  // ── Pictures ──

  private readonly pipes: SpriteRef[] = [];
  private pipe(f: number): SpriteRef {
    return (this.pipes[f] ??= this.l.art(33, 13, (box) => {
      box(0, 2, 33, 11, "#2c5a38");
      box(0, 3, 33, 4, "#8fd0ee");
      box(0, 3, 33, 1, "#5fa8cc");
      for (let i = 0; i < 4; i++) box((i * 9 + 27 - f * 2) % 30, 4 + (i % 2) * 2, 4, 1, "#eafaff");
      box(0, 7, 33, 5, "#74ac4c");
      box(0, 8, 33, 1, "#b4d874");
      box(0, 1, 33, 2, "#a8cc74");
      box(15, 1, 2, 12, "#dfe8aa");
      box(17, 7, 1, 6, "#3c7a44");
    }));
  }
  private trestleRef: SpriteRef | null = null;
  private get trestle(): SpriteRef {
    return (this.trestleRef ??= this.l.art(22, 24, (box) => {
      for (let i = 0; i < 24; i++) {
        box(Math.round(3 + i * 0.6), i, 3, 1, "#8a6a3c");
        box(Math.round(16 - i * 0.6), i, 3, 1, "#a8844c");
      }
      box(7, 11, 8, 3, "#e8dcb8");
    }));
  }
  private readonly bundles: SpriteRef[] = [];
  private bundle(kind: Noodle): SpriteRef {
    return (this.bundles[kind] ??= this.l.art(17, 11, (box) => {
      const [dark, light] = kind === Noodle.Chilli ? ["#8c1c14", "#f0442c"] : kind === Noodle.Ice ? ["#7cc0e4", "#e6f8ff"] : ["#c8b88c", "#fffaf0"];
      if (kind === Noodle.Ice) {
        box(3, 0, 11, 11, dark!);
        box(4, 1, 9, 9, light!);
        box(5, 2, 3, 3, "#ffffff");
        box(5, 7, 7, 1, "#fffaf0");
        return;
      }
      for (let i = 0; i < 5; i++) {
        box(1 + (i % 2), i * 2, 15 - (i % 2) * 2, 2, dark!);
        box(2 + (i % 2), i * 2, 13 - (i % 2) * 2, 1, light!);
      }
      if (kind === Noodle.Pink) box(2, 4, 13, 2, "#f08cb0");
      if (kind === Noodle.Chilli) box(12, 0, 3, 3, "#5a9a3c");
    }));
  }
  private stickRef: SpriteRef | null = null;
  private get sticks(): SpriteRef {
    return (this.stickRef ??= this.l.art(8, 20, (box) => {
      for (let i = 0; i < 20; i++) {
        box(Math.round(1 + i * 0.12), i, 1, 1, "#7a1c2c");
        box(Math.round(6 - i * 0.12), i, 1, 1, "#7a1c2c");
      }
    }));
  }

  collect(now: number): void {
    if (this.solids.length === 0) return;
    const { host } = this.l;
    const { me } = host;
    this.l.standing(YUYUKO, YUYUKO_X, FLUME.y + 1.15, 0, Dir.Down, 1, false);
    if (this.line && now < this.line.until) this.balloon(this.line.text);
    if (now - this.poked < 260) {
      const u = (now - this.poked) / 260;
      this.l.board(this.sticks, me.x, FLUME.y + (me.y - FLUME.y) * 0.3, Z + 14 - Math.sin(u * Math.PI) * 9, 8, 20, (me.y > FLUME.y ? 1 : -1) * 0.3);
    }
  }

  /** She is a picture here, so whatever she says is one, too. */
  private readonly said = new Map<string, SpriteRef>();
  private balloon(text: string): void {
    let ref = this.said.get(text);
    if (!ref) {
      const w = Math.ceil(text.length * 7) + 22;
      ref = this.l.art(w, 36, (box) => {
        box(0, 0, w, 30, "#3a2418");
        box(2, 2, w - 4, 26, "#fbf4e4");
        box(w / 2 - 4, 28, 8, 4, "#fbf4e4");
        box(w / 2 - 2, 32, 4, 3, "#fbf4e4");
      });
      const g = (ref.img as HTMLCanvasElement).getContext("2d")!;
      g.font = "15px 'Shippori Mincho', serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = "#3a2418";
      g.fillText(text, w / 2, 16, w - 12);
      this.said.set(text, ref);
    }
    this.l.board(ref, YUYUKO_X, FLUME.y + 1.15, 46, ref.w / 2, ref.h / 2);
  }
}
