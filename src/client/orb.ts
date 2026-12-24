/** The ball of darkness in the ballroom (`orb.ts`, rules in `shared/orb.ts`), and two maids who are waiting for something. */
import { hash } from "../shared/field";
import { BALLROOM } from "../shared/mansion";
import { DRIFT, inOrb, ONE_SEC, Orb, ORB_R, orbAt } from "../shared/orb";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { DEEP } from "../shared/waltz";
import { armour } from "./interiorart/mansion";
import { mood } from "./interiorart/mood";
import { maid, MAID_H, MAID_W } from "./maid_art";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import type { WaltzView } from "./waltz";

const COUNTED = ["Nobody", "One.", "Two.", "Three.", "Four.", "Five.", "Six.", "Seven.", "Eight.", "Nine.", "Ten.", "Eleven.", "Twelve.", "Thirteen.", "Fourteen."];
const HERS = ["Ow.", "Is that a wall?", "Ow. そーなのかー.", "Who put that there?", "That was there last time.", "Can I eat it? …Ow."];
const CLOSE = ["Ohhh! So close!", "It was going in! It was going in!", "Nearly. NEARLY.", "I can't look."];
const THINGS = ["a suit of armour. It seems to have enjoyed it", "a mop", "the coat stand", "a small maid, who would like it back now", "a lobster. It got out of the kitchen on Tuesday", "a glove. There is nobody in it"];
const WATCH = [{ x: 31.2, y: 12 }, { x: 31.9, y: 11 }] as const;
const KEEP_MS = 5200;
const CHEER_MS = 5000;

interface Held {
  thing: number;
  who: number;
  /** When they came out into the light with it. */
  seen: number;
}

export class OrbView implements Part {
  readonly room = BALLROOM;
  readonly kinds = ["orb"] as const;
  private readonly held = new Map<number, Held>();
  private numbers: Array<{ id: number; to: number; tx: number; at: number }> = [];
  private counted = -Infinity;
  private bump = { x: -1, y: -1 };
  private ow = { text: "", until: 0 };
  private hope = { text: "", until: 0, k: 0 };
  private cheer = -Infinity;
  private n = 0;
  private wasIn = false;

  constructor(private readonly kit: Kit, private readonly waltz: WaltzView) {}

  reset(): void {
    this.held.clear();
    this.numbers = [];
    this.bump = { x: -1, y: -1 };
    this.wasIn = false;
    this.cheer = this.counted = -Infinity;
    mood.orb.r = 0;
    mood.orb.inside = false;
    mood.stares.length = 0;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { host } = this.kit.l;
    if (ev.a === Orb.Number) {
      if (ev.to === 1) this.numbers = [];
      this.numbers.push({ id: ev.id ? id : -1, to: ev.to ?? 0, tx: ev.tx ?? 0, at: ev.at ?? 0 });
      this.counted = now;
      if (id === 0 && ev.id) host.note("dark");
      return;
    }
    if (ev.a !== Orb.Hold) return;
    const who = ev.ty ? (ev.ty === host.myId() ? 0 : ev.ty) : -1;
    this.held.set(id, { thing: ev.to ?? 0, who, seen: 0 });
    if (id === 0) host.toast(who >= 0 ? "You put out a hand, and another one takes it. It is about the right size." : ["You put out a hand, and something takes it. It is rather cold.", "You put out a hand, and something takes it. It is damp.", "You put out a hand, and something takes it. It has a great many fingers."][(ev.to ?? 0) % 3]!, 3800);
  }

  private get grown(): number {
    return 1 - this.waltz.away(performance.now());
  }

  private inside(x: number, y: number, clock: number): boolean {
    return this.grown > 0.95 && inOrb(x, y, clock);
  }

  tick(now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const clock = host.clockSec(now), o = orbAt(clock), g = this.grown, dancing = this.waltz.running(now);
    mood.orb.x = (o.x + 0.5) * 32;
    mood.orb.y = (DEEP - 0.5 - o.y) * 32 - 10;
    mood.orb.r = g > 0.02 ? ORB_R * 32 * g : 0;
    const me = this.inside(host.me.x, host.me.y, clock);
    mood.orb.inside = me;
    if (me && !this.wasIn) this.kit.once("in-orb", "It goes dark. There is nothing to be seen in here but eyes. Somebody ought to count them.", 4600);
    this.wasIn = me;
    this.stare(now, clock, o, g);
    for (const [id, h] of this.held) {
      const p = l.where(id);
      if (!p) this.held.delete(id);
      else if (!h.seen) {
        if (this.inside(p.x, p.y, clock)) continue;
        h.seen = now;
        if (id === 0) host.toast(h.who >= 0 ? `The light comes back. You have been holding hands with ${host.nameOf(h.who) ?? "somebody"}. Neither of you says anything.` : `The light comes back. You have been holding hands with ${THINGS[h.thing % THINGS.length]}.`, 5200);
      } else if (now - h.seen > KEEP_MS) this.held.delete(id);
    }
    if (dancing || g < 1) return;
    const bx = Math.floor(clock / DRIFT.across), by = Math.floor(clock / DRIFT.up), first = this.bump.x < 0;
    const hx = bx !== this.bump.x, hy = by !== this.bump.y;
    this.bump = { x: bx, y: by };
    if (first || (!hx && !hy)) return;
    // How long until, or since, the other wall
    const off = hx ? Math.abs(clock / DRIFT.up - Math.round(clock / DRIFT.up)) * DRIFT.up : Math.abs(clock / DRIFT.across - Math.round(clock / DRIFT.across)) * DRIFT.across;
    if (off < 0.2) return this.corner(now, o);
    this.n++;
    this.ow = { text: HERS[this.n % HERS.length]!, until: now + 2200 };
    if (Math.hypot(host.me.x - o.x, host.me.y - o.y) < 9) playSfx("land");
    if (off < 1.7) this.hope = { text: CLOSE[this.n % CLOSE.length]!, until: now + 3000, k: this.n & 1 };
  }

  /** Every couple of minutes, for as long as there has been a ballroom. */
  private corner(now: number, o: { x: number; y: number }): void {
    if (now - this.cheer < 3000) return;
    this.cheer = now;
    this.ow = { text: "Ow. Ow.", until: now + 2600 };
    playSfx("coin");
    playSfx("boing");
    this.kit.l.host.shake(4, 260);
    const bit = this.paper;
    this.kit.l.addFx(2600, now, (u, _t, put) => {
      for (let i = 0; i < 26; i++) put(bit[i % bit.length]!, o.x + (hash(i, 2) - 0.5) * 9 * Math.min(1, u * 3), o.y + (hash(i, 3) - 0.5) * 4, 90 * (1 - u) + 60 * Math.sin(Math.min(1, u * 2) * Math.PI), 5, 7, u * 12 + i, 1 - u * u);
    });
    this.kit.once("corner", "It went exactly into the corner. Two maids have been waiting all day for this.", 5200);
  }

  /** Whose eyes, where, and which way they are looking. */
  private stare(now: number, clock: number, o: { x: number; y: number }, g: number): void {
    const s = mood.stares;
    s.length = 0;
    if (g < 0.95) return;
    const { l } = this.kit;
    const { host } = l;
    const ps: Array<{ x: number; y: number }> = [];
    const eyes = (x: number, y: number, whose: number, way: number, seed: number) => {
      const blink = (now * 0.001 + seed * 1.7) % (3.1 + (seed % 3) * 0.6);
      s.push((x + 0.5) * 32, (DEEP - 0.5 - y) * 32 - 4, whose, Math.max(-1, Math.min(1, way)), blink < 0.14 ? 0 : 1);
    };
    if (mood.orb.inside) {
      ps.push(host.me);
      eyes(host.me.x, host.me.y, 0, host.me.dir === Dir.Left ? -1 : host.me.dir === Dir.Right ? 1 : 0, 1);
    }
    for (const e of host.entities().values()) {
      const p = e.isNpc ? null : l.where(e.id);
      if (!p || !this.inside(p.x, p.y, clock)) continue;
      ps.push(p);
      eyes(p.x, p.y, 0, e.dir === Dir.Left ? -1 : e.dir === Dir.Right ? 1 : 0, e.id % 7);
    }
    const near = ps[0];
    // From outside she only looks out now and then
    if (near || clock % 6 < 1.6) eyes(o.x, o.y + 0.5, 1, near ? near.x - o.x : Math.sin(clock), 3);
    if (!near) return;
    // One pair too many. It does not blink, and it shuts when anybody comes to see
    const a = clock * 0.22, x = o.x + Math.cos(a) * 1.5, y = o.y + Math.sin(a) * 1.2;
    if (!ps.some((p) => Math.hypot(p.x - x, p.y - y) < 0.8)) s.push((x + 0.5) * 32, (DEEP - 0.5 - y) * 32 - 10, 2, Math.max(-1, Math.min(1, near.x - x)), 1);
  }

  /** And from inside, everybody who is not in here as well. */
  hides(id: number): boolean {
    if (mood.orb.inside) return true;
    const p = this.kit.l.where(id);
    return p !== null && this.inside(p.x, p.y, this.kit.l.host.clockSec(performance.now()));
  }

  act(now: number): Act | null {
    if (!mood.orb.inside) return null;
    const { host } = this.kit.l;
    const { me } = host;
    const send = (a: Orb) => () => host.send({ k: "orb", x: me.x, y: me.y, a });
    if (now - this.counted > 14_000) return { rank: 2, label: "Count off", run: send(Orb.Count) };
    return this.held.has(0) ? null : { rank: 2, label: "Take somebody's hand", run: send(Orb.Hold) };
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const clock = l.host.clockSec(now), o = orbAt(clock);
    if (this.grown > 0.95) {
      for (const n of this.numbers) {
        const since = clock - n.at;
        if (since < 0 || since > 3.2) continue;
        if (n.id >= 0) {
          const p = l.where(n.id);
          if (p) l.words(COUNTED[n.to] ?? "…", p.x, p.y, 34);
        } else if (n.tx === 0) {
          // Until she has done the sum
          if (since < 1.6 + ONE_SEC) l.words(COUNTED[n.to] ?? "…", o.x, o.y + 0.5, 34);
        } else {
          const a = clock * 0.22;
          l.words((COUNTED[n.to] ?? "…").toLowerCase(), o.x + Math.cos(a) * 1.5, o.y + Math.sin(a) * 1.2, 38);
          if (since > 1.6) l.words(`There are only ${(COUNTED[n.to - 1] ?? "…").toLowerCase().replace(".", "")} of us.`, o.x, o.y + 0.5, 34);
        }
      }
      if (now < this.ow.until) l.words(this.ow.text, o.x, o.y + 0.5, 34);
    }
    const glad = now - this.cheer < CHEER_MS;
    WATCH.forEach((p, k) => {
      const dx = o.x - p.x, dy = o.y - p.y, dir = glad ? Dir.Down : Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? Dir.Right : Dir.Left) : dy > 0 ? Dir.Up : Dir.Down;
      if (this.waltz.running(now)) return;
      solids.push({ ref: maid(k * 2 + 7, dir, glad ? 1 + (Math.floor(now / 110 + k) & 1) : 0), x: p.x, y: p.y, z: MAID_H / 2 + (glad ? Math.abs(Math.sin(now * 0.012 + k * 1.3)) * 13 : 0), w: MAID_W, h: MAID_H, rot: 0 });
      if (glad) l.words(k ? "IT WENT IN!" : "THE CORNER! THE CORNER!", p.x - 1.4 * k, p.y, 34 + k * 14);
      else if (this.hope.k === k && now < this.hope.until) l.words(this.hope.text, p.x - 1, p.y, 32);
    });
    for (const [id, h] of this.held) if (h.seen) this.beside(id, h, now, solids);
  }

  private beside(id: number, h: Held, now: number, solids: Solid[]): void {
    if (h.who >= 0) return;
    const p = this.kit.l.where(id);
    if (!p) return;
    const side = p.x < orbAt(this.kit.l.host.clockSec(now)).x ? -1 : 1, x = p.x + 0.82 * side, y = p.y - 0.02, sway = Math.sin(now * 0.006) * 0.05, alpha = Math.min(1, (KEEP_MS - now + h.seen) / 500);
    const thing = h.thing % THINGS.length;
    if (thing === 0) {
      const c = (this.suit ??= armour(1));
      solids.push({ ref: { img: c, sx: 0, sy: 0, w: c.width, h: 66 }, x: x + 0.1 * side, y, z: 33, w: 34, h: 66, rot: sway, alpha });
    } else if (thing === 3) solids.push({ ref: maid(4, Dir.Left, 0), x, y, z: MAID_H / 2, w: MAID_W, h: MAID_H, rot: 0, alpha });
    else {
      const r = this.junk(thing);
      solids.push({ ref: r, x, y, z: thing === 5 ? 17 : r.h, w: r.w * 2, h: r.h * 2, rot: sway * 2, alpha });
    }
    solids.push({ ref: this.grip, x: p.x + 0.45 * side, y: y - 0.03, z: 13, w: 12, h: 4, rot: sway, bare: true, alpha });
  }

  private suit: HTMLCanvasElement | null = null;

  private junk(k: number): SpriteRef {
    if (k === 1) return this.kit.ref("mop", 9, 24, (box) => {
      box(4, 0, 2, 17, "#94603c");
      box(1, 16, 8, 3, "#532b20");
      for (let i = 0; i < 4; i++) box(1 + i * 2, 18, 1, 6 - (i & 1), "#e8e0d0");
    });
    if (k === 2) return this.kit.ref("stand", 13, 27, (box) => {
      box(6, 1, 2, 23, "#70402b");
      box(2, 4, 10, 1, "#a06c22");
      box(1, 2, 2, 3, "#a06c22");
      box(11, 2, 2, 3, "#a06c22");
      box(2, 24, 10, 2, "#3a1d18");
      box(8, 5, 4, 10, "#3a5ab0");
      box(1, 0, 5, 3, "#c0243a");
    });
    if (k === 4) return this.kit.ref("lobster", 15, 12, (box) => {
      box(4, 4, 8, 5, "#c0301c");
      box(5, 4, 6, 1, "#ff7a50");
      box(11, 5, 4, 3, "#a02414");
      box(0, 0, 4, 4, "#d8402a");
      box(1, 0, 1, 2, "#fbe0cc");
      box(3, 3, 2, 3, "#a02414");
      for (const x of [5, 7, 9]) box(x, 9, 1, 3, "#a02414");
      box(4, 3, 1, 1, "#120818");
    });
    return this.kit.ref("glove", 8, 7, (box) => {
      box(3, 1, 5, 5, "#fff8f0");
      box(0, 1, 3, 1, "#fff8f0");
      box(0, 3, 3, 1, "#fff8f0");
      box(1, 5, 3, 1, "#fff8f0");
      box(7, 0, 1, 7, "#c0243a");
    });
  }

  private get grip(): SpriteRef {
    return this.kit.ref("grip", 12, 4, (box) => {
      box(0, 0, 12, 4, "#24110f");
      box(1, 1, 10, 2, "#fbe0cc");
    });
  }

  private get paper(): SpriteRef[] {
    return ["#f5cf6e", "#ff6a7a", "#8ad0f0", "#fff4e0", "#b08af0"].map((c, i) => this.kit.ref(`bit${i}`, 5, 7, (box) => box(0, 0, 5, 7, c)));
  }
}
