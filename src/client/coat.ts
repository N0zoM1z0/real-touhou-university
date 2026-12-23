/** One perfectly normal adult (`shared/coat.ts`), and how it looks from the outside, which is wrong. */
import { COAT_ID } from "../shared/carrier";
import { Coat, COAT_HOOK, COAT_REACH, COUNTER, COUNTER_REACH, Look, STARE_SEC } from "../shared/coat";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { CrowdView, cutout, stride } from "./crowd";
import { bearing, type OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

/** By number (`DISTRACTIONS` in the rules). */
const ASIDES = ["Oh, look, a butterfly.", "I can see my house from here.", "Who is standing on my hand?", "Somebody down there smells of fish.", "Achoo!", "Are we there yet?"];
const PASSERSBY = ["Good evening, sir.", "What a tall gentleman.", "He has very small feet.", "Sir, your stomach is talking.", "Is that a moustache?", "Business seems to be going well.", "I think he winked at me. With a button."];
const FELL = ["The adult has come apart!", "There were FOUR of him?", "Sir! SIR! …Sirs!", "I KNEW it.", "Somebody call an adult. Another one."];
const STARES = ["…You are very tall.", "Do you have anything that says how old you are?", "“Business,” you say.", "Hmm. The moustache checks out."];

const WIDE = 30;
const TIER = 13;

export class CoatView extends CrowdView {
  protected readonly enter = "Put on the long coat";
  protected readonly key = "Say something adult";
  protected readonly intro = "One coat, one adult, several of you. Whoever is first is the legs; everybody else leans left and right to keep it upright. If it tips, step the way it is falling. Mystia sells sake to adults. R to climb out.";
  private stareAt = -Infinity;
  private remarkAt = 0;

  constructor(l: OutingLender) {
    super(l, "coat", COAT_ID, COAT_HOOK);
  }

  protected reach(): number {
    return COAT_REACH;
  }

  private get lean(): number {
    return this.running ? this.gauge / 100 : 0;
  }

  protected override said(line: number): string {
    return ASIDES[line % ASIDES.length]!;
  }

  override use(now: number): boolean {
    if (!this.aboard) return super.use(now);
    if (now - this.remarkAt < 1500) return true;
    this.remarkAt = now;
    const lines = ["I am a businessman. I do business.", "Taxes, am I right?", "In my day, everything was smaller. So was I.", "I would like one alcohol, please.", "My back hurts. All of my backs.", "The weather is very… economic."];
    this.l.host.say(lines[Math.floor(Math.random() * lines.length)]!, 2600);
    this.l.react(this.x, this.y, 6, 2, PASSERSBY, now);
    return true;
  }

  protected override acted(what: number, _ev: ToyEvent, near: boolean, now: number): void {
    const mystia = [...this.l.host.entities().values()].find((e) => e.isNpc && e.name.includes("Mystia"));
    if (what === Look.Begins) {
      this.stareAt = now;
      if (near && mystia) {
        mystia.chatText = STARES[Math.floor(now / 1000) % STARES.length]!;
        mystia.chatUntil = now + STARE_SEC * 1000;
      }
      if (this.aboard) this.l.host.toast("Mystia looks up from the counter. Then further up. Nobody move.", 3600);
    } else {
      this.stareAt = -Infinity;
      if (this.aboard) this.l.host.toast("Adults stand still while they are being served. She starts again from the shoes.", 3400);
    }
  }

  protected override over(how: number, ev: ToyEvent, mine: boolean, near: boolean, now: number): void {
    const { host } = this.l;
    const n = ev.tx ?? 0;
    this.stareAt = -Infinity;
    if (how === Coat.Fell) {
      if (near) {
        playSfx("headbutt");
        host.shake(mine ? 7 : 3, 320);
        window.setTimeout(() => this.l.react(ev.x, ev.y, 9, 4, FELL, performance.now()), 700);
      }
      this.flying(ev.x, ev.y, now);
      if (!mine) return;
      host.note("toppled");
      host.toast(`The adult comes down in ${n} pieces. They get up in different directions and pretend not to know each other.`, 5600);
    } else if (how === Coat.Served) {
      if (near) {
        playSfx("coin");
        host.fireworks(ev.x, ev.y + 3, 2);
      }
      if (!mine) return;
      host.note("adult");
      host.photo("One perfectly normal adult", `Served at Mystia's. ${n} straws.`, 2.4);
      host.toast(`“One sake for the gentleman.” She puts ${n} straws in it without looking up.`, 6400);
    } else if (mine && how === Coat.Short) host.toast("One person in a very long coat is only one person in a very long coat. Find somebody to stand on you.", 5000);
    else if (mine && how === Coat.TooWarm) host.toast("It is very warm in here, and somebody has been eating garlic. The adult dissolves by mutual agreement.", 5000);
  }

  protected status(): string {
    if (this.left === 0) return `Climbing up · ${this.riders.size} of 4`;
    const now = performance.now();
    if (now - this.stareAt < STARE_SEC * 1000) return `Do not move · ${Math.max(0, STARE_SEC - (now - this.stareAt) / 1000).toFixed(1)} s`;
    const legs = this.riders.get(0)?.place === 0;
    const l = this.lean;
    const tilt = Math.abs(l) < 0.3 ? "Upright, more or less" : `${Math.abs(l) > 0.65 ? "FALLING" : "Leaning"} ${l > 0 ? "right" : "left"}: ${legs ? "step" : "lean"} ${(l > 0) === legs ? "right" : "left"}`;
    const there = Math.hypot(this.x - COUNTER.x, this.y - COUNTER.y) <= COUNTER_REACH;
    return `${legs ? "You are the legs" : "You are leaning"} · ${tilt} · ${there ? "Stand still at the counter" : `Sake ${bearing(COUNTER.x - this.x, COUNTER.y - this.y)}`}`;
  }

  protected height(): number {
    return 26 + this.riders.size * TIER;
  }

  // ── Pictures ──

  private tier: SpriteRef | null = null;
  private hem: SpriteRef | null = null;
  private collar: SpriteRef | null = null;
  private hat: SpriteRef | null = null;
  private lip: SpriteRef | null = null;
  private peek: SpriteRef | null = null;
  private stand: SpriteRef | null = null;

  private paint(): void {
    if (this.tier) return;
    const { l } = this;
    const [line, dark, cloth, light] = ["#2a2433", "#6b4a35", "#8f6545", "#ab7f58"];
    this.tier = l.art(WIDE, TIER + 2, (box) => {
      box(0, 0, WIDE, TIER + 2, line);
      box(1, 0, WIDE - 2, TIER + 2, cloth);
      box(1, 0, 3, TIER + 2, dark);
      box(WIDE - 6, 0, 3, TIER + 2, light);
      box(14, 0, 1, TIER + 2, dark);
      box(17, 4, 3, 3, line);
      box(18, 5, 1, 1, "#e6c26a");
    });
    this.hem = l.art(WIDE + 4, 9, (box) => {
      box(0, 0, WIDE + 4, 9, line);
      box(1, 0, WIDE + 2, 8, cloth);
      box(1, 0, 3, 8, dark);
      box(15, 0, 2, 9, line);
      box(WIDE - 3, 0, 3, 8, light);
    });
    this.collar = l.art(WIDE - 2, 8, (box) => {
      box(2, 0, WIDE - 6, 8, line);
      box(3, 1, 8, 7, light);
      box(WIDE - 13, 1, 8, 7, light);
      box(11, 2, 6, 6, "#f4efe4");
      box(13, 2, 2, 6, "#b5342c");
    });
    this.hat = l.art(26, 13, (box) => {
      box(5, 0, 16, 10, line);
      box(6, 1, 14, 8, "#4d4658");
      box(6, 6, 14, 2, "#b5342c");
      box(0, 9, 26, 4, line);
      box(1, 10, 24, 2, "#5d5569");
    });
    this.lip = l.art(14, 5, (box) => {
      box(1, 0, 5, 3, line);
      box(8, 0, 5, 3, line);
      box(6, 1, 2, 2, line);
      box(0, 2, 3, 3, line);
      box(11, 2, 3, 3, line);
    });
    this.peek = l.art(10, 5, (box) => {
      box(0, 0, 10, 5, "#1b1722");
      box(1, 1, 3, 3, "#ffffff");
      box(6, 1, 3, 3, "#ffffff");
      box(2, 2, 1, 2, "#2a2433");
      box(7, 2, 1, 2, "#2a2433");
    });
    this.stand = l.art(34, 62, (put) => {
      const box = (x: number, y: number, w: number, h: number, c: string) => put(x, y + 4, w, h, c);
      box(15, 0, 4, 56, line);
      box(16, 0, 2, 55, "#a5703f");
      box(6, 54, 22, 4, line);
      box(5, 6, 24, 38, line);
      box(6, 7, 22, 36, cloth);
      box(6, 7, 3, 36, dark);
      box(16, 7, 1, 36, dark);
      box(12, 5, 10, 5, light);
      for (const y of [16, 25, 34]) box(18, y, 2, 2, "#e6c26a");
      box(8, 0, 18, 4, line);
      box(11, -4, 12, 6, "#4d4658");
    });
  }

  protected draw(now: number): void {
    this.paint();
    if (!this.running || this.riders.size === 0) {
      this.add(this.stand, COAT_HOOK.x, COAT_HOOK.y, 31, 34, 62, 0, false);
      return;
    }
    const all = this.inOrder;
    const moving = Math.hypot(this.vx, this.vy) > 0.5;
    const dir = this.facing();
    const step = stride(now, moving);
    const bob = moving ? Math.abs(Math.sin(now * 0.0098)) * 1.5 : 0;
    // It bends more the further up it goes
    const lean = Math.max(-1, Math.min(1, this.lean));
    const bend = (z: number) => (lean * Math.pow(z / 60, 1.35) * 34) / 32;
    const tilt = (z: number) => lean * 0.5 * Math.min(1, z / 40);
    this.add(cutout(this.l, this.look(...all[0]!), dir, step, 25, 32), this.x, this.y, 5, 32, 7, 0, false);
    this.add(this.hem, this.x, this.y, 11 + bob, WIDE + 4, 9);
    let z = 21 + bob;
    all.slice(0, -1).forEach(([id], i) => {
      this.add(this.tier, this.x + bend(z), this.y, z, WIDE, TIER + 2, tilt(z));
      // Whoever is in there would like to see where they are going
      if (i > 0 && (Math.floor(now / 900) + id) % 4 !== 0) this.add(this.peek, this.x + bend(z), this.y, z + 2, 10, 5, tilt(z));
      z += TIER;
    });
    this.add(this.tier, this.x + bend(z), this.y, z, WIDE, TIER + 2, tilt(z));
    z += TIER - 2;
    const top = all.at(-1)!;
    this.add(cutout(this.l, this.look(...top), dir, 1, 1, 20), this.x + bend(z + 9), this.y, z + 9, 32, 19, tilt(z));
    this.add(this.collar, this.x + bend(z), this.y, z, WIDE - 2, 8, tilt(z));
    if (dir !== Dir.Up) this.add(this.lip, this.x + bend(z + 5) + (dir === Dir.Left ? -0.12 : dir === Dir.Right ? 0.12 : 0), this.y, z + 5, 14, 5, tilt(z));
    this.add(this.hat, this.x + bend(z + 22), this.y, z + 21, 26, 13, tilt(z) * 1.2);
  }

  /** The coat itself takes no side in this. */
  private flying(x: number, y: number, now: number): void {
    this.paint();
    const hat = this.hat!, coat = this.tier!;
    const s = Math.sign(this.lean) || 1;
    this.l.addFx(1500, now, (u, sec, put) => {
      put(hat, x + s * u * 3.4, y, 70 + 160 * u * (1 - u) - 60 * u, 26, 13, sec * 6 * s, Math.min(1, (1 - u) * 4));
      put(coat, x + s * u * 0.8, y, 40 * (1 - u) + 6, WIDE + 14 * u, 34 - 22 * u, s * u * 1.2, Math.min(1, (1 - u) * 4));
    });
  }
}
