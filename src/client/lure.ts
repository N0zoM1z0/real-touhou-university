/** Fishing for Reimu (`shared/lure.ts`): a rod, five yen on a string, and what comes after it. */
import { Crowd, LURE_ID } from "../shared/carrier";
import { AHEAD, CLIMB_REACH, dangles, Do, GLEE, JUMPS, JUMPS_AT, LED, Lure, LURE_SEC, OVER, REELS, RODS, RODS_REACH, STALKS, TORN } from "../shared/lure";
import { Dir } from "../shared/protocol";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import { CrowdView, slice, stride } from "./crowd";
import { bearing, type OutingLender, type Unit } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

const REIMU = "characters/reimu.png";
const HEARD = ["…That was five yen.", "Clink?", "Somebody has dropped some money.", "I know that sound."];
const AFTER = ["FIVE YEN.", "Excuse me. Money.", "Coming through!", "Out of the way, please. OUT OF THE WAY.", "It is for the SHRINE."];
const STALKING = ["La la la.", "What a nice day.", "I have not seen anything.", "Tidying. Just tidying."];
const LED_ON = ["It is always a little further.", "Nearly.", "Is somebody on my back?", "Any moment now.", "It is running away from me. Money does."];
const TORN_BY = ["That one. No. THAT one.", "Left. Right. Left.", "TWO of them?", "This has never happened before."];
const JOY = ["Five yen! We are SAVED!", "Tea. No: tea AND a rice cracker.", "The gods provide.", "I will put it with the other one."];
const ROUND = ["Which way is down?", "I can see ten yen. No. Fifteen.", "Urgh."];
const BOWLED = ["What was THAT?", "Was that the shrine maiden?", "Somebody has dropped a coin again.", "Nobody stand near any money!", "She did not even look."];

interface Held {
  skin: number;
  /** Told again now and then. */
  heardAt: number;
}

export class LureView extends CrowdView {
  protected readonly enter = "Climb on her back";
  protected readonly intro = `She has not noticed, or she has and it is worth it. With a rod in your hand, the coin hangs in front of her nose: hold a direction, and that is where she goes. X lowers it, and she jumps. The string is good for ${JUMPS} of those.`;
  private readonly rods = new Map<number, Held>();
  private her = 0;
  private jumps = JUMPS;
  private jumpAt = -Infinity;
  private pressedAt = 0;
  private puffAt = 0;
  private spokeAt = 0;
  private was = 0;
  private up = 0;
  private nose = { x: 0, y: -1 };
  private ours = -Infinity;
  /** Where she was when we last heard, from however far away. */
  private sheIs: { x: number; y: number } | null = null;

  constructor(l: OutingLender) {
    super(l, "lure", LURE_ID, RODS);
  }

  protected get key(): string {
    return this.rods.has(0) ? "Lower the coin" : "Hold on";
  }

  protected reach(): number {
    return CLIMB_REACH - 0.2;
  }

  // ── What we are told ──

  private line(lines: readonly string[], now: number, ms = 2200): void {
    const e = this.her ? this.l.host.entities().get(this.her) : null;
    if (!e) return;
    this.spokeAt = now;
    e.chatText = lines[Math.floor(now / 700) % lines.length]!;
    e.chatUntil = now + ms;
  }

  protected override acted(what: number, ev: ToyEvent, near: boolean, now: number): void {
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id;
    if (what === Do.Rod) {
      const fresh = !this.rods.has(id);
      this.rods.set(id, { skin: ev.skin, heardAt: now });
      this.sheIs = ev.tx !== undefined ? { x: ev.tx, y: ev.ty ?? 0 } : null;
      if (!fresh) return;
      if (near) playSfx("coin");
      if (id === 0) host.toast("Five yen on a string, over your shoulder. She will have heard that. Keep your back to her, or she goes through you to get to it. When she is close, X gets you onto her back.", 7600);
    } else if (what === Do.Away) this.rods.delete(id);
    else if (what === Do.Her) {
      const fresh = this.her !== ev.id;
      this.her = ev.id;
      if (!fresh) return;
      this.jumps = JUMPS;
      this.up = 0;
      this.line(HEARD, now, 2600);
      if (this.rods.has(0)) host.toast(`Reimu has heard a coin. She is ${bearing(ev.x - host.me.x, ev.y - host.me.y)}, for now.`, 4600);
    } else if (what === Do.Jump) {
      this.jumps = ev.tx ?? 0;
      this.jumpAt = now;
      if (near) playSfx("boing");
      if (id === 0 && this.jumps === 1) host.toast("The string is down to a thread.", 2600);
    } else if (what === Do.Dizzy) {
      if (near) playSfx("gong");
      this.line(ROUND, now, 2800);
    } else if (what === Do.Got) {
      this.rods.delete(id);
      if (near) playSfx("coin");
      this.line(JOY, now, 2600);
      if (id === 0) {
        this.ours = now;
        host.note("lure");
      }
    } else if (what === Do.Knock) this.knock(id, ev, near, now);
  }

  private knock(id: number, ev: ToyEvent, near: boolean, now: number): void {
    const { host } = this.l, at = this.l.where(id);
    if (near) {
      playSfx("headbutt");
      this.l.react(ev.x, ev.y, 7, 1, BOWLED, now);
    }
    if (at) this.stars(at.x, at.y, now);
    if (id !== 0 || ev.tx === undefined || ev.ty === undefined) return this.l.hop(id, now);
    if (host.carried() || host.room() !== "outside") return;
    host.settle();
    host.transport.throwPlayer(Flight.Toss, host.me.x, host.me.y, ev.tx, ev.ty, host.grid, now, [], "You were standing between Reimu and five yen.");
  }

  protected override joined(id: number, now: number): void {
    this.l.hop(id, now);
    if (id === 0) playSfx("catch");
  }

  protected override over(how: number, ev: ToyEvent, mine: boolean, near: boolean, now: number): void {
    const part = mine || this.rods.has(0) || now - this.ours < 6000;
    this.sheIs = null;
    this.her = 0;
    if (!part) return;
    const { host } = this.l;
    const n = ev.ty ?? 0, sum = (ev.tx ?? 0) * 5;
    if (how !== Lure.Purse) return host.toast("She has lost the trail. She smells her fingers, and goes home.", 4200);
    if (near) playSfx("taiko");
    const people = n === 0 ? "and nobody was in the way" : n === 1 ? "over one person" : `over ${n} people`;
    host.toast(`She has ${sum} yen, ${people}. There is a plan for it already. The plan is tea.`, 5600);
  }

  override forget(): void {
    super.forget();
    this.rods.clear();
    this.her = 0;
  }

  // ── What we do ──

  private get post(): boolean {
    const { me } = this.l.host;
    return Math.hypot(me.x - RODS.x, me.y - RODS.y) <= RODS_REACH - 0.2;
  }

  private get steady(): boolean {
    return this.running && !(this.gauge & (GLEE | REELS));
  }

  override label(): string | null {
    const { host } = this.l;
    if (this.aboard) return super.label();
    if (!host.free()) return null;
    if (this.steady && Math.hypot(host.me.x - this.x, host.me.y - this.y) <= this.reach()) return this.enter;
    return !this.rods.has(0) && this.post ? "Take a rod" : null;
  }

  /** She will not stand still for it. */
  urgent(): boolean {
    return !this.aboard && this.rods.has(0) && this.label() === this.enter;
  }

  override use(now: number): boolean {
    if (this.aboard || this.label() === this.enter) return super.use(now);
    if (now - this.pressedAt < 500) return true;
    this.pressedAt = now;
    this.l.host.settle();
    this.ask(Crowd.Act, Do.Rod);
    return true;
  }

  override drop(): boolean {
    if (super.drop()) return true;
    if (!this.rods.has(0)) return false;
    this.ask(Crowd.Act, Do.Away);
    return true;
  }

  protected status(): string {
    if (this.gauge & GLEE) return "She has it. Give her a moment";
    if (!this.rods.has(0)) return `On Reimu's back · ${this.gauge & LED ? "Somebody else has the coin" : "She is after a coin, and does not mind you"} · ${this.left} of ${LURE_SEC} s`;
    return `Reimu goes where the coin is · X lowers it: ${this.jumps} left · ${this.left} of ${LURE_SEC} s`;
  }

  override slip(): string | null {
    if (this.aboard) return this.status();
    if (!this.rods.has(0)) return null;
    const { me } = this.l.host;
    const at = this.running ? this : this.sheIs;
    if (!at) return "Five yen on a string · Jingle, jingle · Shift+X puts it back";
    const dx = at.x - me.x, dy = at.y - me.y;
    if (Math.hypot(dx, dy) < CLIMB_REACH) return this.gauge & STALKS ? "She has not seen it. No, really · X: onto her back" : "NOW · X: onto her back";
    return `Reimu is ${bearing(dx, dy)}, coming this way · Keep your back to her`;
  }

  unit(): Unit | null {
    return this.running ? { name: "five-yen", text: `${this.riders.size} on her back, ${this.rods.size} on a string` } : null;
  }

  ails(id: number): readonly string[] {
    return this.rods.has(id) ? ["has five yen on a string"] : [];
  }

  hides(id: number): boolean {
    return id === this.her && this.running;
  }

  adrift(id: number): { x: number; y: number; z: number } | null {
    return this.hides(id) ? { x: this.x, y: this.y, z: this.up } : null;
  }

  override tall(id: number): number {
    return this.hides(id) ? this.up + this.riders.size * 11 : super.tall(id);
  }

  protected height(): number {
    return this.up + 14 + this.riders.size * 11;
  }

  override tick(now: number, outdoors: boolean): void {
    super.tick(now, outdoors);
    for (const [id, r] of this.rods) if (now - r.heardAt > 6500) this.rods.delete(id);
    if (!this.running) return;
    const g = this.gauge, v = Math.hypot(this.vx, this.vy);
    const jump = Math.max(0, 1 - (now - this.jumpAt) / 650);
    const want = (g & OVER ? 26 : 0) + (g & JUMPS_AT || jump > 0 ? Math.sin(jump * Math.PI) * 30 : 0);
    this.up += (want - this.up) * 0.2;
    const i = this.l.host.intent();
    const mine = this.aboard && this.rods.has(0) && Math.hypot(i.x, i.y) > 0.2;
    const nx = mine ? i.x : this.vx, ny = mine ? i.y : this.vy, n = Math.hypot(nx, ny);
    if (n > (mine ? 0.2 : 1)) {
      this.nose.x += (nx / n - this.nose.x) * 0.16;
      this.nose.y += (ny / n - this.nose.y) * 0.16;
    }
    if (now < this.spokeAt + 3400 && g === this.was) return;
    if (g & STALKS && !(this.was & STALKS)) this.line(STALKING, now, 1500);
    else if (g & TORN && !(this.was & TORN)) this.line(TORN_BY, now, 2200);
    else if (now > this.spokeAt + 6500 && v > 3 && !(g & (GLEE | REELS | TORN | STALKS))) this.line(g & LED ? LED_ON : AFTER, now);
    this.was = g;
  }

  // ── Pictures ──

  private stand: SpriteRef | null = null;
  private pole: SpriteRef | null = null;
  private cord: SpriteRef | null = null;
  private coin: SpriteRef | null = null;
  private eye: SpriteRef | null = null;
  private dust: SpriteRef | null = null;
  private star: SpriteRef | null = null;

  private paint(): void {
    if (this.stand) return;
    this.stand = this.l.art(34, 44, (box) => {
      // Two posts and a rail, rods leaning on it, and what it costs
      for (const x of [3, 28]) {
        box(x, 18, 4, 26, "#33201a");
        box(x + 1, 19, 2, 24, "#a06a3e");
      }
      box(1, 21, 32, 4, "#33201a");
      box(2, 22, 30, 2, "#c48a54");
      for (const [x, h] of [[9, 40], [15, 43], [21, 38]] as const) {
        for (let k = 0; k < h; k++) box(x + Math.round(k * 0.12), 43 - k, 2, 1, k % 9 === 8 ? "#6c7a2f" : "#a9b84a");
      }
      box(8, 27, 18, 13, "#33201a");
      box(9, 28, 16, 11, "#fff3dc");
      box(13, 30, 8, 7, "#c9992e");
      box(12, 31, 10, 5, "#c9992e");
      box(14, 31, 6, 5, "#ffe08a");
      box(16, 32, 2, 3, "#33201a");
    });
    this.pole = this.l.art(46, 3, (box) => {
      box(0, 0, 46, 3, "#4a5220");
      box(0, 1, 46, 1, "#c2cf62");
      for (let x = 7; x < 46; x += 9) box(x, 0, 1, 3, "#6c7a2f");
    });
    this.cord = this.l.art(1, 1, (box) => box(0, 0, 1, 1, "#fdf6dc"));
    this.coin = this.l.art(11, 11, (box) => {
      box(3, 0, 5, 11, "#6b4a12");
      box(0, 3, 11, 5, "#6b4a12");
      box(1, 1, 9, 9, "#6b4a12");
      box(3, 1, 5, 9, "#f0b93a");
      box(1, 3, 9, 5, "#f0b93a");
      box(2, 2, 7, 7, "#f0b93a");
      box(3, 2, 4, 1, "#fff0b0");
      box(2, 3, 1, 3, "#fff0b0");
      box(4, 4, 3, 3, "#6b4a12");
    });
    this.eye = this.l.art(4, 4, (box) => {
      box(0, 0, 4, 4, "#c9992e");
      box(0, 0, 3, 3, "#ffe27a");
      box(1, 1, 2, 2, "#4a2f08");
    });
    this.dust = this.l.art(10, 9, (box) => {
      box(2, 0, 6, 9, "#e8ddc8");
      box(0, 2, 10, 5, "#e8ddc8");
      box(3, 2, 3, 2, "#ffffff");
    });
    this.star = this.l.art(7, 7, (box) => {
      box(3, 0, 1, 7, "#ffd75a");
      box(0, 3, 7, 1, "#ffd75a");
      box(2, 2, 3, 3, "#fff6c8");
    });
  }

  private stars(x: number, y: number, now: number): void {
    this.paint();
    const ref = this.star!;
    this.l.addFx(520, now, (u, _s, put) => {
      for (let i = 0; i < 6; i++) put(ref, x + Math.cos(i * 1.05) * u * 1.1, y, 18 + Math.sin(i * 1.05) * u * 24, 9, 9, u * 4, 1 - u);
    });
  }

  /** From the hand, `z` high, to the tip and down to the coin. Everything in tiles, and pixels up. */
  private rod(from: { x: number; y: number; z: number }, to: { x: number; y: number }, tip: number, hangs: number, now: number): void {
    const dx = (to.x - from.x) * 32, up = (to.y - from.y) * 32 + tip - from.z, len = Math.hypot(dx, up);
    const y = Math.min(from.y, to.y) - 0.1, lift = (v: number, z: number) => (v - y) * 32 + z;
    this.solids.push({ ref: this.pole!, x: (from.x + to.x) / 2, y, z: (lift(from.y, from.z) + lift(to.y, tip)) / 2, w: len, h: 3, rot: Math.atan2(-up, dx), bare: true });
    const sway = Math.sin(now * 0.006 + from.x) * 0.06, bottom = hangs + Math.sin(now * 0.009) * 1.5;
    this.solids.push({ ref: this.cord!, x: to.x + sway / 2, y: y - 0.001, z: lift(to.y, (tip + bottom) / 2), w: 1, h: Math.max(1, tip - bottom), rot: 0, bare: true });
    // It turns on its string, and flashes
    const face = Math.abs(Math.cos(now * 0.004));
    this.solids.push({ ref: this.coin!, x: to.x + sway, y: y - 0.002, z: lift(to.y, bottom - 4), w: 2 + 9 * face, h: 11, rot: 0, bare: true });
    if (Math.floor(now / 90) % 9 === 0) this.l.board(this.star!, to.x + sway, to.y, bottom - 2, 9, 9, now * 0.01);
  }

  override collect(now: number): void {
    this.solids.length = 0;
    if (this.l.host.room() === "outside") this.draw(now);
  }

  protected draw(now: number): void {
    const { host } = this.l, { me } = host;
    const seen = (x: number, y: number) => Math.abs(me.x - x) < 26 && Math.abs(me.y - y) < 20;
    this.paint();
    if (seen(RODS.x, RODS.y)) this.solids.push({ ref: this.stand!, x: RODS.x, y: RODS.y + 0.35, z: 22, w: 34, h: 44, rot: 0 });
    for (const [id] of this.rods) {
      const at = this.inside(id) ? null : this.l.where(id);
      if (!at || !seen(at.x, at.y)) continue;
      const to = dangles(at.x, at.y, id ? (host.entities().get(id)?.dir ?? Dir.Down) : me.dir);
      this.rod({ x: at.x, y: at.y, z: at.z + 13 }, to, at.z + 36, at.z + 16, now);
    }
    if (this.running && seen(this.x, this.y)) this.reimu(now);
  }

  private reimu(now: number): void {
    const g = this.gauge, v = Math.hypot(this.vx, this.vy), { up } = this;
    let dir = this.facing(), x = this.x, tilt = 0;
    if (g & REELS) dir = [Dir.Down, Dir.Left, Dir.Up, Dir.Right][Math.floor(now / 130) % 4]!;
    else if (g & TORN) dir = Math.floor(now / 170) % 2 ? Dir.Left : Dir.Right;
    else if (g & GLEE) dir = Dir.Down;
    else if (g & STALKS && v < 2) x += Math.sin(now * 0.004) * 0.05;
    if (v > 3 && !(g & GLEE)) tilt = (dir === Dir.Right ? 1 : dir === Dir.Left ? -1 : 0) * 0.14;
    const joy = g & GLEE ? Math.abs(Math.sin(now * 0.011)) * 7 : 0;
    const step = g & (GLEE | REELS) ? 1 : v > 0.5 ? (v > 3 ? (Math.floor(now / 80) & 1 ? 2 : 0) : stride(now, true)) : 1;
    const z = 16 + up + joy;
    if (up > 2) this.solids.push({ ref: this.dust!, x, y: this.y, z: 2, w: 20, h: 6, rot: 0, bare: true, alpha: 0.25 });
    const low = g & STALKS && v < 2 ? 5 : 0;
    const back = dir === Dir.Down;
    const riders = () => this.pack(x, back ? this.y + 0.12 : this.y - 0.02, z - low, dir, now);
    if (back) riders();
    this.solids.push({ ref: slice(this.l, REIMU, dir, step) ?? this.dust!, x, y: this.y, z: z - low / 2, w: 32 + low / 2, h: 32 - low, rot: tilt, bare: up > 2 });
    // One thing on her mind
    if (!(g & REELS) && dir !== Dir.Up) {
      const eyes = dir === Dir.Down ? [-2.5, 3] : [dir === Dir.Left ? -6 : 6];
      for (const e of eyes) this.solids.push({ ref: this.eye!, x: x + e / 32, y: this.y - 0.01, z: z - low / 2 + (dir === Dir.Down ? 1.5 : 3), w: 4, h: 4, rot: tilt, bare: true });
    }
    if (!back) riders();
    if (g & GLEE) this.l.board(this.coin!, x, this.y, z + 24, 11, 11, Math.sin(now * 0.008) * 0.3);
    if (g & (REELS | TORN)) for (let i = 0; i < 4; i++) {
      const a = now * 0.007 + i * 1.57;
      this.l.board(g & TORN ? this.coin! : this.star!, x + Math.cos(a) * 0.55, this.y, z + 18 + Math.sin(a) * 4, 7, 7, a);
    }
    if (g & JUMPS_AT || v > 4) this.dusty(now, up);
  }

  private dusty(now: number, up: number): void {
    if (now - this.puffAt < 90 || up > 14) return;
    this.puffAt = now;
    const ref = this.dust!, { x, y } = this, side = (Math.floor(now / 90) % 3) - 1;
    this.l.addFx(460, now, (u, _s, put) => put(ref, x + side * 0.2, y - 0.1, 4 + u * 9, 8 + u * 9, 7 + u * 7, 0, (1 - u) * 0.75));
  }

  /** Whoever is on her back, one on top of the other. */
  private pack(x: number, y: number, z: number, dir: Dir, now: number): void {
    const { nose } = this;
    this.inOrder.forEach(([id, r], i) => {
      const lean = Math.sin(now * 0.008 + i) * 0.05 * (i + 1);
      const px = x + (dir === Dir.Left ? 0.2 : dir === Dir.Right ? -0.2 : 0) + lean, pz = z + 11 + i * 12;
      const who = slice(this.l, lookSprite(this.l.host.skins, this.look(id, r)), dir, 1, 0, 26);
      if (who) this.solids.push({ ref: who, x: px, y: y - i * 0.004, z: pz + 3, w: 32, h: 26, rot: lean, bare: true });
      if (this.rods.has(id)) this.rod({ x: px, y, z: pz - 2 }, { x: x + nose.x * AHEAD, y: this.y + nose.y * AHEAD }, pz + 14, 14 + this.up - (this.gauge & JUMPS_AT ? 8 : 0), now);
    });
  }
}
