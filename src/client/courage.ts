/** Round the bamboo with a candle (`courage.ts`). Whatever rustles is only frightening to people who do not look at it. */
import { behind, CANDLE_REACH, CANDLES, COMPASS, DONE, LOOK_SEC, NERVE, onTheWay, RUSTLE, RUSTLE_REACH, STEP, towards, darkEnough } from "../shared/courage";
import { inGrove } from "../shared/grove";
import { Dir } from "../shared/protocol";
import { tumble } from "../shared/ram";
import { Flight, type ToyEvent } from "../shared/toys";
import { bearing, type Outing, type OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

/** Who is in the bamboo, what they say when looked at, and what they do otherwise. */
const SPOOKS = [
  { skin: "reisen", seen: "Reisen, in a bedsheet. “You were *supposed* to scream.”", boo: "Something white with very long ears." },
  { skin: "youmu", seen: "Youmu, eyes shut, sword out. “Is it gone? Is the ghost gone?” She is half a ghost.", boo: "Something screams. It is Youmu. She was more frightened than you were." },
  { skin: "cirno", seen: "Cirno, with one hand out. “I was going to touch your NECK!”", boo: "An ice-cold hand on the back of your neck." },
  { skin: "koishi", seen: "Nobody. You look a little longer. Koishi waves.", boo: "“I have been behind you since the gate,” says somebody." },
  { skin: "yukari", seen: "A gap, with a hand holding a slab of konnyaku on a string. The hand withdraws, with dignity.", boo: "Something cold and wet goes *slap*. Konnyaku." },
  { skin: "marisa", seen: "Marisa, up to the waist in a hole. “Tewi dug it. I'm just, er, checking it.”", boo: "A hole with a hat in it shouts “ZE!”" },
  { skin: "remilia", seen: "Remilia, holding her arms up. “Gao! …You could at least *pretend*.”", boo: "“GAO!” It was not even a good one. You jump all the same." },
  { skin: "chen", seen: "Two eyes, low down. Chen. “Is this the way to the ghosts?”", boo: "Two eyes in the dark, and something runs over your feet." },
];
const END: Readonly<Record<number, string>> = {
  3: "Not one scream. Mokou looks you over, carefully, for a pulse.",
  2: "One scream, quite a small one. The bamboo will tell nobody.",
  1: "Pale, barefoot and victorious. Your candle is mostly a stump.",
};
const FLED = "You remember an essay. You are out of the bamboo before the candle is.";
const MOKOU = "Fujiwara no Mokou (藤原 妹紅)";

interface Spook {
  dir: Dir;
  at: number;
  x: number;
  y: number;
  /** A friend with a branch, or 0. */
  by: number;
  kind: number;
}

export class Courage implements Outing {
  /** What is left of ours; 0 is not taking part. */
  private nerve = 0;
  private next = 0;
  private haunted = -1;
  private spook: Spook | null = null;
  private shown: { kind: number; x: number; y: number; until: number; boo: boolean } | null = null;
  private calmUntil = 0;
  private toldAt = 0;
  private rustledAt = -Infinity;
  private outdoors = false;
  private readonly others = new Map<number, { nerve: number; until: number }>();
  private readonly dark = document.createElement("div");

  constructor(private readonly l: OutingLender) {
    this.dark.className = "dare-dark";
    this.dark.setAttribute("aria-hidden", "true");
    document.body.append(this.dark);
  }

  // ── Mokou ──

  talk(): void {
    const { host } = this.l;
    if (this.nerve) {
      host.dialogue(MOKOU, "“You're still in the middle of it. That way.” She points at the darkest part.", [{ prompt: "I would like to stop.", answer: "", onSelect: () => this.leave("You blow out the candle. Something in the bamboo says “aww”.") }]);
      return;
    }
    host.dialogue(MOKOU, "“Eight candles, all the way round to the clinic. I'll give you one to carry.” It lights by itself. “If something rustles, *look at it*. That's the whole trick. Been doing it for thirteen hundred years.”", [
      { prompt: "Give me the candle.", answer: "", onSelect: () => this.begin(performance.now()) },
      { prompt: "What is in there?", answer: "“Rabbits, mostly. And your friends, if you have any. They can hide in the bamboo and shake it.”" },
      { prompt: "Perhaps tomorrow.", answer: "“Sure. I'll be here.” She means it." },
    ]);
  }

  private begin(now: number): void {
    this.nerve = NERVE;
    this.next = 0;
    this.haunted = -1;
    this.spook = null;
    this.calmUntil = now + 2500;
    this.tell(now, NERVE);
    playSfx("spell");
    this.l.host.toast("One candle and three nerves. When something rustles, turn to face it before it reaches you.", 5200);
  }

  private tell(now: number, a: number): void {
    this.toldAt = now;
    const { me } = this.l.host;
    this.l.host.send({ k: "nerve", x: me.x, y: me.y, a });
  }

  private leave(why: string): void {
    this.nerve = 0;
    this.spook = null;
    this.tell(performance.now(), 0);
    this.l.host.toast(why, 3800);
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    if (ev.id === host.myId()) return;
    const a = ev.a ?? 0;
    if (a === RUSTLE) {
      const d = Math.hypot(ev.x - host.me.x, ev.y - host.me.y);
      if (this.nerve && !this.spook && now > this.calmUntil && d < RUSTLE_REACH && d > 0.5) this.stir(now, towards(ev.x - host.me.x, ev.y - host.me.y), ev.id, ev.x, ev.y);
      return;
    }
    const before = this.others.get(ev.id)?.nerve ?? 0;
    if (a === DONE) {
      this.others.delete(ev.id);
      if (Math.hypot(ev.x - host.me.x, ev.y - host.me.y) < 14) host.fireworks(ev.x, ev.y + 3, 1);
      return;
    }
    if (a < before && now - this.rustledAt < 5000) {
      this.rustledAt = -Infinity;
      host.toast(`It worked. ${host.nameOf(ev.id) ?? "Somebody"} is ${a ? "one nerve poorer" : "running"}.`, 3000);
    }
    if (a) this.others.set(ev.id, { nerve: a, until: now + 40_000 });
    else this.others.delete(ev.id);
  }

  // ── Something rustles ──

  private stir(now: number, dir: Dir, by: number, x: number, y: number): void {
    const mine = this.l.host.skins[this.l.host.mySkin()]?.id;
    let kind = Math.floor(Math.random() * SPOOKS.length);
    if (SPOOKS[kind]!.skin === mine) kind = (kind + 1) % SPOOKS.length;
    this.spook = { dir, at: now, x, y, by, kind };
    playSfx("step");
  }

  private faced(s: Spook, now: number): void {
    this.spook = null;
    this.calmUntil = now + 3500;
    if (s.by) {
      this.l.host.toast(`${this.l.host.nameOf(s.by) ?? "Somebody"}, holding a branch. You both pretend not to have seen anything.`, 3400);
      return;
    }
    this.shown = { kind: s.kind, x: s.x, y: s.y, until: now + 2600, boo: false };
    this.l.host.toast(SPOOKS[s.kind]!.seen, 3600);
  }

  /** Also what Kogasa's umbrella does. */
  scare(now: number, s: Spook | null): void {
    if (!this.nerve) return;
    const { host } = this.l;
    const { me } = host;
    this.spook = null;
    this.calmUntil = now + 4500;
    this.nerve--;
    playSfx("gong");
    host.shake(6, 380);
    host.say("KYAAA!", 1500);
    this.l.hop(0, now);
    if (s) {
      const [dx, dy] = STEP[s.dir];
      if (!s.by) this.shown = { kind: s.kind, x: me.x + dx * 0.9, y: me.y + dy * 0.9, until: now + 1500, boo: true };
      const to = tumble(me.x, me.y, -dx, -dy, this.nerve ? 3 : 6, (x, y) => host.isFree(x, y));
      if (to && host.free() && host.onFoot() && !host.transport.isActive()) host.transport.throwPlayer(Flight.Leap, me.x, me.y, to.x, to.y, host.grid, now);
    }
    if (!this.nerve) {
      this.leave(FLED);
      return;
    }
    this.tell(now, this.nerve);
    host.toast(`${s ? (s.by ? `It was ${host.nameOf(s.by) ?? "somebody"} all along.` : SPOOKS[s.kind]!.boo) : "It was only an umbrella."} ${this.nerve === 1 ? "One nerve left." : "Two nerves left."}`, 3400);
  }

  private prey(now: number): boolean {
    if (this.nerve || !this.outdoors || now - this.rustledAt < 5500 || !this.l.host.free()) return false;
    const { me } = this.l.host;
    if (!inGrove(me.x, me.y)) return false;
    for (const id of this.others.keys()) {
      const e = this.l.host.entities().get(id);
      const d = e ? Math.hypot(e.x - me.x, e.y - me.y) : Infinity;
      if (d < RUSTLE_REACH && d > 1.2) return true;
    }
    return false;
  }

  label(): string | null {
    return this.others.size > 0 && this.prey(performance.now()) ? "Shake the bamboo" : null;
  }

  use(now: number): boolean {
    if (!this.prey(now)) return false;
    this.rustledAt = now;
    this.tell(now, RUSTLE);
    playSfx("step");
    this.l.host.toast("You shake a branch, and keep very still.", 2000);
    return true;
  }

  slip(): string | null {
    if (!this.nerve || !this.l.host.free()) return null;
    if (this.spook) return `Something rustles to the ${COMPASS[this.spook.dir]}. LOOK AT IT.`;
    const c = CANDLES[this.next]!;
    const { me } = this.l.host;
    return `Candle ${this.next + 1} of ${CANDLES.length} · ${bearing(c.x - me.x, c.y - me.y)} · ${"●".repeat(this.nerve)}${"○".repeat(NERVE - this.nerve)}`;
  }

  occupied(): boolean {
    return this.nerve > 0;
  }

  tick(now: number, outdoors: boolean): void {
    this.outdoors = outdoors;
    const { host } = this.l;
    const { me } = host;
    for (const [id, o] of this.others) if (now > o.until || !host.entities().has(id)) this.others.delete(id);
    if (this.shown && now > this.shown.until) this.shown = null;
    this.dark.classList.toggle("on", this.nerve > 0 && outdoors);
    if (!this.nerve) return;
    if (!outdoors || !onTheWay(me.x, me.y)) return this.leave("You leave the bamboo. The candle goes out, relieved.");
    if (!darkEnough(host.clockSec(now)) || this.l.busyNight()) return this.leave("The night has other plans. Mokou takes the candle back.");
    if (now - this.toldAt > 15_000) this.tell(now, this.nerve);
    const s = this.spook;
    if (s) {
      if (me.dir === s.dir && now - s.at > 160) this.faced(s, now);
      else if (now - s.at > LOOK_SEC * 1000) this.scare(now, s);
      return;
    }
    if (host.transport.isActive()) return;
    const c = CANDLES[this.next]!;
    const d = Math.hypot(c.x - me.x, c.y - me.y);
    if (d < CANDLE_REACH) {
      this.next++;
      playSfx("coin");
      if (this.next < CANDLES.length) return;
      const left = this.nerve;
      this.nerve = 0;
      this.tell(now, DONE);
      host.toast(`All eight. ${END[left]!}`, 5200);
      host.fireworks(me.x, me.y + 3, 1);
      return;
    }
    // One for every stretch of the way, somewhere in the middle of it
    if (this.haunted < this.next && now > this.calmUntil && d < 5 && me.moving) {
      this.haunted = this.next;
      const dir = behind(me.dir, now);
      const [dx, dy] = STEP[dir];
      this.stir(now, dir, 0, me.x + dx * 2.4, me.y + dy * 2.4);
    }
  }

  // ── Pictures ──

  private candleRef: SpriteRef | null = null;
  private get candle(): SpriteRef {
    return (this.candleRef ??= this.l.art(9, 12, (box) => {
      box(0, 9, 9, 3, "#3a2418");
      box(1, 9, 7, 2, "#a87844");
      box(2, 1, 5, 9, "#3a2418");
      box(3, 1, 3, 8, "#fff4dc");
      box(5, 2, 1, 6, "#e0c8a0");
    }));
  }
  private flameRef: SpriteRef | null = null;
  private get flame(): SpriteRef {
    return (this.flameRef ??= this.l.art(7, 11, (box) => {
      box(3, 0, 1, 11, "#ff9a3c");
      box(2, 3, 3, 8, "#ff9a3c");
      box(1, 5, 5, 5, "#ff9a3c");
      box(2, 5, 3, 5, "#ffe48a");
      box(3, 6, 1, 4, "#ffffff");
    }));
  }
  private eyesRef: SpriteRef | null = null;
  private get eyes(): SpriteRef {
    return (this.eyesRef ??= this.l.art(18, 8, (box) => {
      for (const x of [0, 11]) {
        box(x, 1, 7, 6, "#1a1024");
        box(x + 1, 2, 5, 4, "#ffd84a");
        box(x + 3, 2, 1, 4, "#1a1024");
      }
    }));
  }
  private leafRef: SpriteRef | null = null;
  private get leaf(): SpriteRef {
    return (this.leafRef ??= this.l.art(14, 5, (box) => {
      box(0, 2, 14, 1, "#2c5a38");
      box(2, 1, 9, 3, "#4f8c44");
      box(4, 1, 5, 1, "#8cc866");
    }));
  }

  private light(x: number, y: number, z: number, nerve: number, now: number): void {
    this.l.board(this.candle, x, y, z, 9, 12);
    const k = 0.55 + nerve * 0.18 + Math.sin(now * 0.017 + x) * 0.07;
    this.l.board(this.flame, x, y - 0.01, z + 9, 7 * k, 11 * k, Math.sin(now * 0.009 + y) * 0.16);
    this.l.light(x, y, z + 8);
    if (nerve > 1) this.l.light(x, y, z);
  }

  collect(now: number): void {
    const hand = (id: number, nerve: number) => {
      const p = this.l.where(id);
      if (p) this.light(p.x + 0.4, p.y - 0.05, p.z + 14, nerve, now);
    };
    if (this.nerve) hand(0, this.nerve);
    for (const [id, o] of this.others) hand(id, o.nerve);
    if (this.nerve) for (let i = this.next; i < Math.min(CANDLES.length, this.next + 2); i++) this.light(CANDLES[i]!.x, CANDLES[i]!.y, 6, i === this.next ? 3 : 1, now);
    const s = this.spook;
    if (s) {
      const u = (now - s.at) / 1000 / LOOK_SEC;
      for (let i = 0; i < 9; i++) this.l.board(this.leaf, s.x + Math.sin(i * 2.4) * 0.6, s.y, 10 + i * 5 + Math.sin(now * 0.04 + i) * 3, 14, 5, Math.sin(now * 0.05 + i * 2) * 0.9);
      if (!s.by) this.l.board(this.eyes, s.x, s.y - 0.05, 20 + Math.sin(now * 0.01) * 2, 14 + u * 8, 6 + u * 4);
    }
    const w = this.shown;
    if (!w) return;
    const sheet = this.l.host.skins.find((k) => k.id === SPOOKS[w.kind]!.skin)?.sprite;
    if (!sheet) return;
    const { me } = this.l.host;
    this.l.standing(sheet, w.x, w.y, w.boo ? Math.abs(Math.sin(now * 0.012)) * 9 : 0, towards(me.x - w.x, me.y - w.y), w.boo ? 1.35 : 1, false);
  }
}
