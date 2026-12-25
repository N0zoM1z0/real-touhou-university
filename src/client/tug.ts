/** The rope across the pond, both rows, and what becomes of the year (`shared/tug.ts`). */
import { hash } from "../shared/field";
import { newYearIs } from "../shared/newyear";
import { Dir } from "../shared/protocol";
import { Season, seasonNow } from "../shared/season";
import { type ToyEvent, lookSprite } from "../shared/toys";
import { along, ANCHOR, BEAT, COUNT_SEC, EDGE, END_SEC, LONGEST, offBeat, OUT_SEC, placeAt, plopAt, POND, ROOM, Rope, shoutAt, type Side, sideOf, SIGN, slide } from "../shared/tug";
import { slice } from "./crowd";
import { bearing, type Outing, type OutingLender, type Unit } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { five, tone } from "./tones";

const SHEET = { [-1]: "characters/saki.png", 1: "characters/yuuma.png" } as Record<Side, string>;
const NAME = { [-1]: "Saki", 1: "Yuuma" } as Record<Side, string>;
/** Each in turn, so that it is one quarrel for everybody who hears it. */
const QUARREL: ReadonlyArray<readonly [Side, string]> = [
  [-1, "One more lap. It is MY year."], [1, "It is midnight. I have my napkin on."],
  [-1, "You only want to EAT it."], [1, "What else does one do with a year?"],
  [-1, "Twelve months! I was still warming up!"], [1, "You said that in March."],
  [-1, "Everybody! On MY end of the rope!"], [1, "There will be leftovers at mine."],
];
const QUARREL_SEC = 3.1;
const SPUR = { [-1]: ["Hooves in the ground!", "Whoa. WHOA!", "Pull like it is only October!"], 1: ["I can smell it already.", "Pull! It is getting cold!", "Chew. I mean, heave."] } as Record<Side, readonly string[]>;
const WET = ["It is January in here.", "I was only holding it for somebody.", "Is this what they mean by a splash?", "Something has my shoe.", "The water is from last year, too.", "I let go. Why did I not let go?"];
const HEAP = ["Whose elbow is that?", "We won. I think. I am under somebody.", "Do not get up yet. You are on my hair.", "Happy… oof."];
const HALF_SEC = 0.42;
const VIEW = 24;
const TILT = Math.atan2(-0.196, 0.981);

/** Five by seven, row by row. */
const GLYPHS: Record<string, readonly number[]> = {
  "0": [14, 17, 17, 17, 17, 17, 14], "1": [4, 12, 4, 4, 4, 4, 14], "2": [14, 17, 1, 6, 8, 16, 31], "3": [14, 17, 1, 6, 1, 17, 14], "4": [2, 6, 10, 18, 31, 2, 2],
  "5": [31, 16, 30, 1, 1, 17, 14], "6": [14, 16, 16, 30, 17, 17, 14], "7": [31, 1, 2, 2, 4, 4, 4], "8": [14, 17, 17, 14, 17, 17, 14], "9": [14, 17, 17, 15, 1, 1, 14],
  H: [17, 17, 17, 31, 17, 17, 17], E: [31, 16, 16, 30, 16, 16, 31], A: [14, 17, 17, 31, 17, 17, 17], V: [17, 17, 17, 17, 17, 10, 4], O: [14, 17, 17, 17, 17, 17, 14], "!": [4, 4, 4, 4, 4, 0, 4],
};

interface Hand {
  skin: number;
  side: Side;
  place: number;
  tugAt: number;
}
interface Pose {
  d: number;
  off: number;
  z: number;
  rot: number;
  /** Up to the neck in it. */
  wet: boolean;
  /** On their feet, and pulling. */
  row: boolean;
}

const mix = (a: number, b: number, u: number): number => a + (b - a) * u;
const clamp = (u: number): number => Math.max(0, Math.min(1, u));
const other = (s: Side): Side => (s < 0 ? 1 : -1);

export class TugView implements Outing {
  readonly solids: Solid[] = [];
  private bout: { at: number; go: number } | null = null;
  private readonly crew = new Map<number, Hand>();
  private rope = { p: 0, v: 0, at: 0 };
  private over: { at: number; won: Side; p: number } | null = null;
  private kept = false;
  /** How far the feet of each side have been dragged, and until when one can see it. */
  private mud = { lo: 0, hi: 0, until: -Infinity };
  private pressAt = -Infinity;
  private row = 0;
  private best = 0;
  private wasOut = false;
  private readonly rung = new Set<string>();
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  private get old(): number {
    return newYearIs() - 1;
  }

  private far(x: number = POND.x, y: number = POND.y): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(x - host.me.x, y - host.me.y) : Infinity;
  }

  private clock(now = performance.now()): number {
    return this.l.host.clockSec(now);
  }

  /** Seconds since it is over, or -1. */
  private since(clock: number): number {
    return this.over ? clock - this.over.at : -1;
  }

  private send(a: Rope, more: { to?: number; tx?: number } = {}): void {
    const { host } = this.l;
    host.send({ k: "rope", x: host.me.x, y: host.me.y, a, ...more });
  }

  /** True the first time only. */
  private once(what: string): boolean {
    if (this.rung.has(what)) return false;
    this.rung.add(what);
    return true;
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, clock = this.clock(now), id = ev.id === host.myId() ? 0 : ev.id;
    switch (ev.a) {
      case Rope.Come: {
        this.clear();
        this.bout = { at: ev.at ?? clock, go: ev.tx ?? clock };
        this.rope = { p: 0, v: 0, at: clock };
        this.mud = { lo: 0, hi: 0, until: -Infinity };
        if (clock - this.bout.at > 3) break;
        playSfx("taiko");
        const d = this.far();
        if (d === Infinity) host.toast("Outside, two people are shouting about whose year it is.", 4200);
        else if (d > 14) host.toast(`Two voices, all over the campus. “One more lap. It is MY year!” “It is midnight. I have my napkin on.” They are at the pond below the mountain, ${bearing(POND.x - host.me.x, POND.y - host.me.y)}.`, 7600);
        else host.toast("Saki has one end of a rope and Yuuma the other. The year is in the middle. Take a side.", 5200);
        break;
      }
      case Rope.Hold: {
        const was = this.crew.get(id);
        this.crew.set(id, { skin: ev.skin, side: ev.to === 1 ? 1 : -1, place: Math.max(0, Math.min(ROOM - 1, ev.tx ?? 0)), tugAt: was?.tugAt ?? -Infinity });
        if (id !== 0 || was) break;
        host.settle();
        this.row = this.best = 0;
        playSfx("catch");
        host.toast("You have the rope. They shout HEAVE, and then HO. X on the HO, with everybody else. Shift+X lets go.", 6200);
        break;
      }
      case Rope.Let:
        this.crew.delete(id);
        break;
      case Rope.Pull:
        this.rope = { p: ev.tx ?? 0, v: ev.ty ?? 0, at: ev.at ?? clock };
        break;
      case Rope.Over:
        this.end(ev.to === 1 ? 1 : -1, ev.at ?? clock, ev.tx ?? 0, clock);
        break;
      case Rope.End:
        if (this.crew.has(0)) this.leave(now);
        this.clear();
        this.kept = ev.to === 1;
        break;
      case Rope.Kept:
        this.kept = true;
        if (this.once("told")) host.toast(`Happy OLD year! Saki has won the rope, and it stays ${this.old} here until midnight.`, 5200);
        break;
    }
  }

  private end(won: Side, at: number, p: number, clock: number): void {
    const { host } = this.l, mine = this.crew.get(0);
    this.over = { at, won, p };
    this.wasOut = false;
    this.kept = won < 0;
    if (clock - at > 4) return;
    if (this.far() < 20 || mine) playSfx("gong");
    const what = won > 0 ? `Yuuma has the rope, and ${this.old} is supper.` : `Saki has the rope. It stays ${this.old} until tomorrow at midnight.`;
    if (!mine) return void (this.far() > 20 && host.toast(`From the pond, a cheer and a great deal of splashing. ${what}`, 5600));
    host.toast(mine.side === won ? `They let go! ${what}` : `${NAME[won]}'s side has not let go. Yours is about to wish it had.`, 4600);
    host.note(mine.side !== won ? "roped" : won > 0 ? "sheepyear" : "horseyear");
  }

  private clear(): void {
    this.bout = this.over = null;
    this.crew.clear();
    this.rung.clear();
  }

  forget(): void {
    this.clear();
    this.kept = false;
  }

  // ── Us ──

  inside(id: number): boolean {
    return this.bout !== null && this.crew.has(id) && this.since(this.clock()) < OUT_SEC;
  }

  holds(): boolean {
    return this.inside(0);
  }

  afloat(): boolean {
    return this.inside(0);
  }

  occupied(): boolean {
    return this.inside(0);
  }

  adrift(id: number, now: number): { x: number; y: number; z: number } | null {
    const h = this.crew.get(id);
    if (!h || !this.inside(id)) return null;
    const s = this.pose(h, this.clock(now)), at = along(s.d, s.off);
    return { ...at, z: s.wet ? s.z - 14 : s.z };
  }

  gaze(now: number): { x: number; y: number } | null {
    const h = this.crew.get(0);
    if (!h || !this.inside(0)) return null;
    // Both ends of it, if the screen is tall enough, and otherwise rather more of ours
    const at = along(this.at(this.clock(now)) * 0.4 + h.side * 0.45);
    return { x: at.x, y: at.y - 0.1 };
  }

  /** Which row we are standing at. */
  private side(): Side | null {
    const { host } = this.l;
    if (!this.bout || this.over || !host.free() || !host.onFoot()) return null;
    const { x, y } = host.me, rel = { x: x - POND.x, y: y - POND.y }, s = rel.y - rel.x * 0.2 < 0 ? -1 : 1;
    let near = Infinity;
    for (let d = placeAt(0) - 0.4; d <= ANCHOR + 0.6; d += 0.4) {
      const p = along(s * d);
      near = Math.min(near, Math.hypot(p.x - x, p.y - y));
    }
    return near < 2.3 ? s : null;
  }

  label(): string | null {
    const now = performance.now(), h = this.crew.get(0);
    if (h) {
      if (this.over || !this.bout) return null;
      const sec = this.clock(now) - this.bout.go;
      return sec > COUNT_SEC - 0.4 && Math.abs(offBeat(h.side, sec)) < 0.17 ? "HO!" : "Pull";
    }
    const s = this.side();
    return s ? `Pull for ${NAME[s]}` : null;
  }

  use(now: number): boolean {
    const h = this.crew.get(0);
    if (!h) {
      if (this.side() === null) return false;
      if (now - this.pressAt > 400) this.send(Rope.Hold);
      this.pressAt = now;
      return true;
    }
    if (!this.bout || this.over || now - this.pressAt < 60) return true;
    const sec = this.clock(now) - this.bout.go, rest = now - this.pressAt;
    this.pressAt = h.tugAt = now;
    if (sec < COUNT_SEC - 0.4) return true;
    const off = offBeat(h.side, sec), good = Math.abs(off) < 0.16 && rest > 430;
    this.send(Rope.Pull, { tx: Math.round(off * 1000) / 1000 });
    this.row = good ? this.row + 1 : 0;
    this.best = Math.max(this.best, this.row);
    if (good) tone(five(Math.min(9, this.row), 330), five(Math.min(9, this.row), 330), 0.16, 0.13);
    else playSfx("step");
    return true;
  }

  drop(): boolean {
    if (!this.crew.has(0) || this.over) return false;
    this.send(Rope.Let);
    return true;
  }

  slip(now: number): string | null {
    const h = this.crew.get(0);
    if (!h || !this.bout) return null;
    const sec = this.clock(now) - this.bout.go;
    if (this.over) return null;
    if (sec < 0) return `On ${NAME[h.side]}'s side · They start in ${Math.ceil(-sec)}`;
    const p = this.at(this.clock(now)) * h.side;
    const how = p > 0.45 ? "They are slipping" : p < -0.45 ? "Your row is slipping" : "Nobody gives way";
    return `${how} · ${this.row > 1 ? `${this.row} in time` : "X on the HO"}`;
  }

  unit(now: number): Unit | null {
    if (!this.bout) return null;
    const p = Math.round(this.at(this.clock(now)) * 32);
    return { name: "handover", text: this.over ? (this.over.won > 0 ? `${this.old} has been eaten` : `held back by kurokoma until tomorrow, 00:00`) : `rope at ${p >= 0 ? "+" : ""}${p}, ${this.crew.size} hands on it` };
  }

  ails(id: number): readonly string[] {
    const h = this.crew.get(id);
    if (!h || !this.inside(id)) return [];
    return this.over ? [this.over.won === h.side ? "under several others" : "in the pond"] : [`pulling for ${NAME[h.side]}`];
  }

  /** Back on our own feet, on our own bank. */
  private leave(now: number): void {
    const { host } = this.l, h = this.crew.get(0);
    this.wasOut = true;
    if (!h) return;
    const s = this.pose(h, this.clock(now)), at = along(h.side * Math.max(3, Math.abs(s.d)), s.off);
    host.elsewhere(Math.round(at.x), Math.round(at.y));
    if (this.over && this.over.won !== h.side) host.toast("You wring out your sleeves.", 2600);
  }

  // ── All the time ──

  private at(clock: number): number {
    return slide(this.rope.p, this.rope.v, clock - this.rope.at);
  }

  tick(now: number, outdoors: boolean): void {
    if (this.kept && seasonNow() !== Season.NewYear) this.kept = false;
    const b = this.bout;
    if (!b) return;
    const { host } = this.l, clock = this.clock(now), sec = clock - b.go, t = this.since(clock), near = outdoors && this.far() < VIEW;
    if (this.over ? t > END_SEC + 4 : sec > LONGEST + 12) {
      if (this.crew.has(0) && !this.wasOut) this.leave(now);
      return this.clear();
    }
    if (this.crew.has(0) && !outdoors) this.send(Rope.Let);
    if (this.over) {
      if (t >= OUT_SEC && !this.wasOut) this.leave(now);
      if (near) this.aftermath(t, now);
      return;
    }
    const p = this.at(clock);
    if (sec > COUNT_SEC) {
      this.mud.lo = Math.min(this.mud.lo, p);
      this.mud.hi = Math.max(this.mud.hi, p);
      this.mud.until = now + 60_000;
    }
    if (sec > -9 && sec < -6 && !near && this.once("soon")) host.toast(outdoors ? `The rope is up. ${bearing(POND.x - host.me.x, POND.y - host.me.y)}, and hurry.` : "Outside, somebody is counting backwards.", 3600);
    if (!near) return;
    if (sec > 0 && sec < 1 && this.once("go")) {
      playSfx("gong");
      host.toast(`Midnight. ${this.old} is in the middle, and nobody lets go.`, 3000);
    }
    const mine = this.crew.get(0)?.side;
    for (const s of [-1, 1] as const) {
      const n = Math.floor((sec - shoutAt(s, 0)) / BEAT);
      if (n < 0 || sec - shoutAt(s, n) > 0.4 || !this.once(`ho${s}:${n}`)) continue;
      const loud = mine === s ? 1 : mine ? 0.35 : 0.6;
      // The whole row, from the boots up
      for (const f of [98, 131, 165]) tone(f * (s > 0 ? 1.12 : 1), f * 0.72, 0.2, 0.09 * loud, "sawtooth");
      playSfx("step", loud);
      this.dig(s, now);
    }
  }

  /** Clods from under everybody's heels. */
  private dig(s: Side, now: number): void {
    const clod = this.clod(), p = this.at(this.clock(now)), all = [...this.crew.values()].filter((h) => h.side === s && h.place % 2 === Math.floor(now / 300) % 2);
    this.l.addFx(520, now, (u, _t, put) => {
      for (const h of all) for (let k = 0; k < 2; k++) {
        const at = along(s * (placeAt(h.place) - 0.25 - u * 0.5) + p, sideOf(h.place) + (k - 0.5) * 0.5);
        put(clod, at.x, at.y, 3 + 60 * u * (1 - u), 7, 6, u * 6 + k, 1 - u * 0.6);
      }
    });
  }

  private aftermath(t: number, now: number): void {
    const { host } = this.l, o = this.over!, lose = other(o.won), n = this.rank(lose);
    for (let i = 0; i <= n; i++) {
      const at = plopAt(i, n) + 0.42;
      if (t < at || t > at + 1 || !this.once(`plop${i}`)) continue;
      playSfx("splash", i === n ? 1 : 0.7);
      if (i === n) host.shake(5, 260);
      const p = this.pool(i, n);
      this.splash(along(p.d * lose, p.off), i === n ? 1.8 : 1, now);
    }
    if (t > 0.95 && t < 2 && this.once("heap")) {
      playSfx("land");
      host.shake(4, 240);
    }
    if (o.won > 0) this.supper(t, now);
    else this.encore(t, now);
  }

  private supper(t: number, now: number): void {
    const { host } = this.l, m = along(1.5);
    for (let i = 0; i < 8; i++) if (t > 4.3 + i * 0.4 && t < 9 && this.once(`bite${i}`)) {
      playSfx("crunch");
      this.crumbs(m.x + (Math.floor(i / 2) - 1.5) * 0.78, m.y, now);
    }
    if (t > 8.1 && t < 9.5 && this.once("burp")) {
      tone(150, 52, 0.75, 0.24, "sawtooth");
      tone(97, 44, 0.8, 0.16, "square");
      host.shake(3, 500);
    }
    for (let i = 0; i < 4; i++) if (t > 9.1 + i * 0.28 && t < 12 && this.once(`thud${i}`)) {
      playSfx("land");
      host.shake(4, 160);
      tone(five(i * 2 + 2, 330), five(i * 2 + 2, 330), 0.5, 0.16);
    }
    if (t > 10.6 && t < 12 && this.once("cheer")) this.cheer(["Happy new year!", "Happy new year! It is still warm.", "Was that all of it?", "Happy… is she looking at US now?"], now);
  }

  private encore(t: number, now: number): void {
    const { host } = this.l;
    for (let i = 0; i < 2; i++) if (t > 5 + i * 1.7 && t < 9 && this.once(`boing${i}`)) {
      playSfx("boing");
      host.shake(3, 180);
    }
    if (t > 9.4 && t < 11 && this.once("cheer")) this.cheer(["Happy OLD year!", "Happy old year! Same to you, again.", "I have only just thrown out the calendar.", `${this.old}? Still?`], now);
  }

  private cheer(lines: readonly string[], now: number): void {
    const { host } = this.l;
    this.l.react(host.me.x, host.me.y, 13, 4, lines, now);
    for (const [dx, k] of [[-3, 1], [2, 3]] as const) host.fireworks(POND.x + dx, POND.y + 1, k);
    playSfx("schoolbell");
  }

  // ── Where everybody is ──

  /** How many of them there are on that side, bar the one at the end. */
  private rank(s: Side): number {
    let n = 0;
    for (const h of this.crew.values()) if (h.side === s) n++;
    return n;
  }

  /** From the front. */
  private order(h: Hand): number {
    let n = 0;
    for (const o of this.crew.values()) if (o.side === h.side && o.place < h.place) n++;
    return n;
  }

  /** Where in the pond, by order of arrival. The end of the row gets the middle of it. */
  private pool(i: number, n: number): { d: number; off: number } {
    return i >= n ? { d: 0.35, off: 0.1 } : { d: 1.2 - (i % 3) * 0.62, off: [-1.5, 1.25, -0.75, 2.2, 0.75, -2, 1.75, 0][i % 8]! };
  }

  /** As if everybody in the row had one back between them: forward on "heave", and then not. */
  private lean(s: Side, sec: number): number {
    if (sec < 0) return 0.3 + Math.sin(sec * 1.7 + s) * 0.06;
    if (sec < shoutAt(s, 0) - BEAT * 0.5) return 0.45;
    const x = offBeat(s, sec);
    if (x < -0.13) return mix(0.35, -0.25, clamp((x + BEAT / 2) / 0.3));
    return x < 0.07 ? mix(-0.25, 1, (x + 0.13) / 0.2) : mix(1, 0.35, clamp((x - 0.07) / (BEAT / 2 - 0.07)));
  }

  private pose(h: { side: Side; place: number }, clock: number, anchor = false): Pose {
    const t = this.since(clock), s = h.side, home = anchor ? ANCHOR : placeAt(h.place), off = anchor ? 0 : sideOf(h.place), p = this.over ? this.over.p : this.at(clock);
    const own = home + p * s;
    if (!this.over || t < 0) return { d: own * s, off, z: 0, rot: 0, wet: false, row: true };
    const n = this.rank(s), i = anchor ? n : this.order(h as Hand);
    const dry = { d: (home + (anchor ? 0 : 0.4)) * s, off: off * 2.2 };
    if (s !== this.over.won) {
      const go = plopAt(i, n), to = this.pool(i, n);
      // Pulled along, faster and faster
      if (t < go) return { d: mix(own, EDGE + 0.05, clamp(t / go) ** 1.6) * s, off, z: 0, rot: 0, wet: false, row: true };
      const u = (t - go) / 0.42;
      if (u < 1) return { d: mix(EDGE, to.d, u) * s, off: mix(off, to.off, u), z: 76 * u * (1 - u) * (anchor ? 1.5 : 1), rot: (off < 0 || anchor ? -1 : 1) * u * Math.PI * 1.5, wet: false, row: false };
      const back = clamp((t - OUT_SEC + 0.75 - i * 0.04) / 0.6);
      if (back <= 0) return { d: to.d * s, off: to.off, z: Math.sin(clock * 2.4 + i * 1.7) * 1.6, rot: Math.sin(clock * 1.9 + i) * 0.1, wet: true, row: false };
      return { d: mix(to.d * s, dry.d, back), off: mix(to.off, dry.off, back), z: 84 * back * (1 - back), rot: 0, wet: false, row: false };
    }
    // Nothing is pulling at the other end any more
    const heap = { d: ANCHOR - 0.5 + (i % 3) * 0.3, off: ((i * 5) % 7) * 0.2 - 0.6, z: 10 + Math.floor(i / 3) * 9 };
    const u = clamp((t - 0.1) / 0.85), up = clamp((t - 3.1 - (n - i) * 0.09) / 0.45);
    if (up <= 0) return { d: mix(own, heap.d, u) * s, off: mix(off, heap.off, u), z: heap.z * u + 50 * u * (1 - u), rot: (i % 2 ? 1 : -1) * u * (1.35 + (i % 3) * 0.2) + (u === 1 ? Math.sin(t * 9 + i) * 0.07 : 0), wet: false, row: false };
    const end = anchor ? { d: 2.7 * s, off: 0 } : dry, hop = up === 1 ? Math.abs(Math.sin(t * 7 + i)) * (anchor ? 0 : 7) : 0;
    const walk = anchor ? clamp((t - 3.3) / 0.8) : up;
    return { d: mix(heap.d * s, end.d, walk), off: mix(heap.off, end.off, walk), z: heap.z * (1 - up) + hop, rot: (1 - up) * (i % 2 ? 1.4 : -1.4), wet: false, row: false };
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(name);
    if (!p) this.pics.set(name, (p = this.l.art(w, h, draw)));
    return p;
  }

  private add(ref: SpriteRef | null, x: number, y: number, z: number, w: number, h: number, more: Partial<Solid> = {}): void {
    if (ref) this.solids.push({ ref, x, y, z, w, h, rot: 0, bare: true, ...more });
  }

  private straw(k: number): SpriteRef {
    return this.pic(`straw${k}`, 14, 13, (box) => {
      box(1, 1, 12, 11, "#3a2814");
      box(0, 3, 14, 7, "#3a2814");
      for (let y = 2; y < 11; y++) for (let x = 1; x < 13; x++) {
        const v = (x * 2 + y * 3 + k * 7) % 14;
        box(x, y, 1, 1, v < 2 ? "#8a6a30" : v < 7 ? "#d9ba72" : v < 11 ? "#f0dc9c" : "#c39d52");
      }
    });
  }

  private shide(): SpriteRef {
    return this.pic("shide", 11, 20, (box) => {
      const zig = [[3, 0], [0, 4], [4, 8], [1, 12], [5, 15]] as const;
      for (const [x, y] of zig) box(x, y, 6, 5, "#3a3440");
      for (const [i, [x, y]] of zig.entries()) box(x + 1, y + (i ? 0 : 1), 4, 4, i % 2 ? "#dfe4f2" : "#ffffff");
    });
  }

  private tassel(): SpriteRef {
    return this.pic("tassel", 12, 18, (box) => {
      box(3, 0, 6, 5, "#3a2814");
      box(4, 0, 4, 4, "#c8372f");
      box(1, 4, 10, 13, "#3a2814");
      for (let x = 2; x < 10; x++) box(x, 5, 1, 9 + ((x * 5) % 4), x % 3 ? "#e3c67e" : "#b48f48");
    });
  }

  private clod(): SpriteRef {
    return this.pic("clod", 7, 6, (box) => {
      box(1, 0, 5, 6, "#3f2a18");
      box(0, 1, 7, 4, "#3f2a18");
      box(1, 1, 4, 3, "#7a5432");
      box(4, 0, 2, 1, "#4f8a3f");
    });
  }

  /** What two heels leave of a lawn: bare earth, and what was in it thrown out to both sides. */
  private furrow(k: number): SpriteRef {
    return this.pic(`furrow${k}`, 36, 96, (box) => {
      const rag = (y: number, i: number) => Math.round((hash(y >> 2, i + k * 9) - 0.5) * 4);
      for (let y = 0; y < 96; y++) {
        // It does not begin or end anywhere in particular
        const thin = Math.round(Math.max(0, 7 - Math.min(y, 95 - y)) * 0.9);
        for (const x of [6, 20]) {
          const l = x + rag(y, x) + thin * 0.5, w = 10 - thin + rag(y, x + 1) * 0.5;
          if (w < 2) continue;
          box(l, y, w, 1, "#6d4c2e");
          box(l + 2, y, Math.max(1, w - 5), 1, y % 7 < 2 ? "#4d3420" : "#573b24");
        }
      }
      for (let i = 0; i < 34; i++) {
        const y = 3 + hash(i, k) * 88, x = i % 3 ? (i % 2 ? hash(k, i) * 5 : 29 + hash(k, i) * 5) : 15 + hash(k, i) * 4, w = 2 + (i % 3);
        box(x, y, w, 2, "#7d5a37");
        box(x, y + 2, w, 1, "#432c1a");
        if (i % 4 === 0) box(x, y - 1, 2, 1, "#4f8a3f");
      }
    });
  }

  private ring(): SpriteRef {
    return this.pic("ring", 40, 20, (box) => {
      for (let y = 0; y < 20; y++) for (let x = 0; x < 40; x++) {
        const d = Math.hypot((x - 19.5) / 19.5, (y - 9.5) / 9.5);
        if (d < 1 && d > 0.84) box(x, y, 1, 1, "#d6ecff");
        else if (d < 0.6 && d > 0.48) box(x, y, 1, 1, "#9cc8f0");
      }
    });
  }

  private drop1(): SpriteRef {
    return this.pic("drop", 6, 8, (box) => {
      box(2, 0, 2, 8, "#bfe0ff");
      box(1, 2, 4, 5, "#bfe0ff");
      box(0, 4, 6, 2, "#bfe0ff");
      box(2, 3, 1, 3, "#ffffff");
    });
  }

  private spork(): SpriteRef {
    return this.pic("spork", 18, 54, (box) => {
      box(2, 2, 14, 19, INK);
      box(1, 5, 16, 12, INK);
      for (const x of [2, 7, 12]) box(x, 0, 4, 6, INK);
      box(5, 20, 8, 3, INK);
      box(7, 22, 4, 32, INK);
      for (const x of [3, 8, 13]) box(x, 1, 2, 6, "#d5dce8");
      box(3, 6, 12, 13, "#aab4c6");
      box(3, 6, 5, 10, "#eef3fa");
      box(11, 9, 3, 9, "#7f8aa0");
      box(6, 19, 6, 2, "#aab4c6");
      box(8, 21, 2, 32, "#c3ccda");
      box(9, 21, 1, 32, "#8e98ac");
      box(7, 46, 4, 7, "#a92f3c");
    });
  }

  /** One numeral, or as much as is left of it. */
  private numeral(n: string, fresh: boolean, bites: number): SpriteRef {
    const K = 4, [edge, dark, mid, light] = fresh ? ["#5a1018", "#b3202e", "#e8424a", "#ffd3b8"] : ["#4a2c0c", "#b4781f", "#edb83c", "#fff0a8"];
    return this.pic(`${n}:${fresh}:${bites}`, 24, 32, (box) => {
      const on = (x: number, y: number): boolean => {
        const gx = Math.floor((x - 2) / K), gy = Math.floor((y - 2) / K);
        if (x < 2 || y < 2 || gx > 4 || gy > 6 || !((GLYPHS[n]![gy]! >> (4 - gx)) & 1)) return false;
        // Teeth leave a scalloped edge
        const from = bites > 1 ? 21 : bites ? 9 : -1;
        return y > from + Math.abs(((x + bites * 3) % 8) - 4) * 0.9;
      };
      for (let y = 0; y < 32; y++) for (let x = 0; x < 24; x++) {
        if (on(x, y)) {
          const top = !on(x, y - 2), low = !on(x, y + 2) || !on(x + 1, y);
          box(x, y, 1, 1, top ? light! : low ? dark! : mid!);
        } else if (on(x + 1, y) || on(x - 1, y) || on(x, y + 1) || on(x, y - 1) || on(x - 1, y - 1) || on(x + 1, y + 1)) box(x, y, 1, 1, edge!);
      }
    });
  }

  private word(text: string, big: boolean, s: Side): SpriteRef {
    const K = big ? 3 : 2, w = text.length * 6 * K + 2;
    return this.pic(`${text}:${big}:${s}`, w, 7 * K + 4, (box) => {
      const each = (dx: number, dy: number, c: string) => [...text].forEach((ch, i) => GLYPHS[ch]!.forEach((bits, y) => {
        for (let x = 0; x < 5; x++) if ((bits >> (4 - x)) & 1) box(1 + dx + (i * 6 + x) * K, 1 + dy + y * K, K, K, c);
      }));
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 2], [0, 2]] as const) each(dx, dy, INK);
      each(0, 0, big ? (s < 0 ? "#ffcf5c" : "#ff8d84") : "#f3ead8");
    });
  }

  private board(): SpriteRef {
    return this.pic("board", 58, 52, (box) => {
      box(27, 14, 6, 38, INK);
      box(28, 14, 4, 37, "#7a5230");
      box(0, 12, 58, 26, INK);
      box(1, 13, 56, 24, "#c99a5b");
      box(1, 13, 56, 2, "#e6c083");
      box(1, 34, 56, 3, "#9a6d3c");
      [...String(this.old)].forEach((ch, i) => GLYPHS[ch]!.forEach((bits, y) => {
        for (let x = 0; x < 5; x++) if ((bits >> (4 - x)) & 1) box(5 + (i * 6 + x) * 2, 17 + y * 2, 2, 2, "#4a2410");
      }));
      // A tick, in red. It has been checked
      for (const [x, y] of [[53, 18], [52, 20], [51, 22], [50, 24], [49, 26], [48, 28]] as const) box(x, y, 2, 3, "#c22f2f");
      // And her hat on the corner
      box(4, 9, 24, 5, INK);
      box(5, 10, 22, 3, "#8a5630");
      box(9, 2, 14, 8, INK);
      box(10, 3, 12, 7, "#a96e40");
      box(15, 3, 3, 2, INK);
      box(10, 7, 12, 2, "#c43034");
    });
  }

  private splash(at: { x: number; y: number }, k: number, now: number): void {
    const drop = this.drop1();
    this.l.addFx(900, now, (u, _t, put) => {
      for (let i = 0; i < 14; i++) {
        const a = i * 0.9, r = (0.3 + (i % 4) * 0.25) * k * u;
        put(drop, at.x + Math.cos(a) * r, at.y + Math.sin(a) * r * 0.6, 4 + (110 + (i % 5) * 34) * k * u * (1 - u), 6, 8, 0, 1 - u * u);
      }
    });
  }

  private crumbs(x: number, y: number, now: number): void {
    const bit = this.pic("crumb", 5, 5, (box) => {
      box(0, 0, 5, 5, "#4a2c0c");
      box(1, 1, 3, 3, "#edb83c");
    });
    this.l.addFx(700, now, (u, _t, put) => {
      for (let i = 0; i < 9; i++) put(bit, x + Math.cos(i * 2.1) * u * 1.1, y - 0.2, 40 + 50 * u * (1 - u) - 34 * u + (i % 3) * 5, 5, 5, u * 9 + i, 1);
    });
  }

  // ── The scene ──

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    const clock = this.clock(now);
    if (this.kept && (!this.over || this.since(clock) > 10.4) && this.far(SIGN.x, SIGN.y) < VIEW) this.add(this.board(), SIGN.x, SIGN.y, 26, 58, 52, { bare: false });
    if (this.far() > VIEW) return;
    if (now < this.mud.until) this.furrows(now);
    if (!this.bout) return;
    const sec = clock - this.bout.go, t = this.since(clock);
    this.theRope(clock, t);
    this.theYear(clock, t);
    for (const [id, h] of this.crew) if (t < OUT_SEC) this.hand(id, h, clock, sec, now);
    for (const s of [-1, 1] as const) this.l.light(along(s * 4).x, along(s * 4).y, 26);
    for (const s of [-1, 1] as const) this.boss(s, clock, sec, t, now);
    if (!this.over) this.shouts(sec, clock);
    else if (t < OUT_SEC) this.remarks(t, clock);
  }

  private furrows(now: number): void {
    const { lo, hi } = this.mud, fade = Math.min(1, (this.mud.until - now) / 9000);
    if (hi - lo < 0.08) return;
    // One pair of ruts for each file, from the first heel to the last
    const rut = (s: Side, near: number, far: number, off: number) => {
      const a = Math.max(EDGE + 0.25, near + Math.min(lo * s, hi * s)), b = far + Math.max(lo * s, hi * s), m = along((s * (a + b)) / 2, off);
      this.add(this.furrow(off < 0 ? 0 : 1), m.x, m.y - 0.32, 0, 36, (b - a + 0.3) * 32, { flat: true, rot: TILT, alpha: fade });
    };
    for (const s of [-1, 1] as const) {
      for (const off of [sideOf(0), sideOf(1)]) rut(s, placeAt(0), placeAt(5), off);
      rut(s, ANCHOR, ANCHOR, 0);
    }
  }

  private theRope(clock: number, t: number): void {
    const won = this.over?.won ?? 0, p = this.over ? this.over.p : this.at(clock), sec = clock - this.bout!.go;
    if (t > OUT_SEC) return;
    // Taut on every shout
    const taut = this.over ? 0 : Math.max(0, this.lean(-1, sec), this.lean(1, sec));
    const slack = this.over ? clamp(t / 0.7) : 0;
    const from = -ANCHOR - 0.7, to = ANCHOR + 0.7;
    for (let d = from, i = 0; d <= to; d += 0.17, i++) {
      const lost = won !== 0 && d * won < 0, wide = Math.max(0, 1 - Math.abs(d) / (EDGE + 0.8));
      // Theirs goes in after them
      const x = d + p + (lost ? won * slack * 1.1 : won * slack * 0.7), wet = Math.abs(x) < EDGE;
      if (lost && !wet && t > 1.6) continue;
      const wave = Math.sin(d * 2.2 + clock * 3) * (this.over ? 0.16 * slack : 0.012), at = along(x, wave);
      const z = mix(15 - Math.sin((wide * Math.PI) / 2) * 6 * (1 - taut) + Math.sin(clock * 44 + d * 5) * taut * 0.7, wet ? 1 : 4, slack);
      this.add(this.straw(i % 7), at.x, at.y - 0.02, z, 11, 10, { rot: TILT });
      if (i % 9 === 4 && !(lost && t > 0.8)) this.add(this.shide(), at.x + 0.01, at.y - 0.03, z - 12 + (this.over ? 8 * slack : 0), 11, 20, { rot: Math.sin(clock * 4 + d) * (0.12 + taut * 0.2) });
    }
    for (const s of [-1, 1] as const) if (!this.over || s === won) {
      const at = along(s * (ANCHOR + 0.78) + p + won * slack * 0.7);
      this.add(this.tassel(), at.x, at.y - 0.03, mix(9, 5, slack), 12, 18, { rot: Math.sin(clock * 5 + s) * 0.2 });
    }
  }

  private theYear(clock: number, t: number): void {
    const now = String(this.old + 1), was = String(this.old), won = this.over?.won ?? 0;
    const p = this.over ? mix(this.over.p, won * 1.5, clamp((t - 2.6) / 1.2)) : this.at(clock), at = along(p), sec = clock - this.bout!.go;
    const jig = this.over ? 0 : Math.max(this.lean(-1, sec), this.lean(1, sec)) * 2;
    const place = (i: number) => at.x + (i - 1.5) * 0.78;
    // Before anybody has touched it there is only the rope
    const come = clamp((clock - this.bout!.at) / 0.6);
    for (const dx of [-1.2, 1.2]) this.l.light(at.x + dx, at.y - 0.3, 40);
    for (let i = 0; i < 4; i++) {
      let bites = 0, z = 34 + jig + (1 - come) ** 2 * 260 + Math.sin(clock * 2 + i) * 0.8, h = 32, fall = -1;
      if (won > 0) {
        bites = Math.max(0, Math.min(3, Math.floor((t - 4.3 - i * 0.8) / 0.4) + 1));
        fall = t - 8.75 - i * 0.28;
      } else if (won < 0 && t > 9) z += Math.abs(Math.sin(t * 6 + i * 0.7)) * 9;
      if (won < 0 && now[i] !== was[i]) {
        // The next one would like to sit down here. It is taken
        for (let k = 0; k < 2; k++) {
          const u = t - 5 - k * 1.7;
          if (u > -0.6 && u < 0) this.add(this.numeral(now[i]!, true, 0), place(i), at.y - 0.11, 66 + (u / 0.6) ** 2 * 300, 24, 32);
          else if (u >= 0 && u < 0.24) {
            const q = Math.sin((u / 0.24) * Math.PI);
            h = 32 - q * 17;
            z -= q * 8;
            this.add(this.numeral(now[i]!, true, 0), place(i), at.y - 0.11, 66 - q * 24, 24 + q * 6, 32 - q * 8);
          } else if (u >= 0.24 && u < 1.4) this.add(this.numeral(now[i]!, true, 0), place(i) + (u - 0.24) * (k ? 7 : 3.4), at.y - 0.11, 66 + (u - 0.24) * (k ? 460 : 330) - (k ? 0 : 230 * (u - 0.24) ** 2), 24, 32, { rot: (u - 0.24) * 14 });
        }
      }
      if (bites < 3) this.add(this.numeral(was[i]!, false, bites), place(i), at.y - 0.1, z, 24, h);
      if (fall > 0) {
        const u = clamp(fall / 0.35), sq = fall > 0.35 && fall < 0.6 ? Math.sin(((fall - 0.35) / 0.25) * Math.PI) * 9 : 0, up = Math.max(0, t - END_SEC + 1.2);
        this.add(this.numeral(now[i]!, true, 0), place(i), at.y - 0.1, 34 + (1 - u * u) * 320 - sq / 2 + up ** 2 * 260, 24 + sq * 0.6, 32 - sq);
      }
    }
  }

  private mute(id: number): boolean {
    return id !== 0 && Boolean(this.l.host.entities().get(id)?.isNpc);
  }

  private hand(id: number, h: Hand, clock: number, sec: number, now: number): void {
    const { host } = this.l, skin = id === 0 ? host.mySkin() : h.skin, path = lookSprite(host.skins, skin), s = this.pose(h, clock);
    // Somebody has not understood which end is hers
    const wrong = this.mute(id) && host.skins[skin]?.id === "cirno";
    const kick = clamp(1 - (now - h.tugAt) / 260), lean = Math.max(this.lean(h.side, sec), kick);
    this.body(path, h.side, s, wrong && s.row ? -Math.abs(lean) * 0.9 : lean, sideOf(h.place) < 0 ? -1 : 1, clock, wrong);
    if (!wrong || !s.row || this.over || sec < 0) return;
    const u = (sec - COUNT_SEC) % 9, at = along(s.d, s.off);
    if (u > 1 && u < 3.4) this.l.words("Cirno. The OTHER way.", at.x + 1.6, at.y + 1.1, 18);
    else if (u > 3.6 && u < 6) this.l.words("I AM pulling! I am pulling the MOST!", at.x, at.y, 40);
  }

  private body(path: string, side: Side, s: Pose, lean: number, out: -1 | 1 | 0, clock: number, turned = false): void {
    const at = along(s.d, s.off), away = side > 0 !== turned, dir = away ? Dir.Down : Dir.Up;
    if (s.wet) {
      this.add(this.ring(), at.x, at.y - 0.05, 0, 40 + Math.sin(clock * 3 + s.off) * 6, 20, { flat: true, alpha: 0.75 });
      this.add(slice(this.l, path, Dir.Down, 1, 0, 19), at.x, at.y, 9 + s.z, 32, 19, { rot: s.rot });
      return;
    }
    if (!s.row) return this.add(slice(this.l, path, s.rot ? Dir.Down : dir, s.z > 1 ? 0 : 1), at.x, at.y, 16 + s.z, 32, 32, { rot: s.rot, bare: s.z > 2 });
    // Feet forward and the rest of them back: away from us on the far bank, and towards us on this one
    const step = lean > 0.7 ? 0 : 1, rot = out * lean * 0.13;
    const legs = slice(this.l, path, dir, step, 22), top = slice(this.l, path, dir, step, 0, 23);
    if (away) {
      this.add(top, at.x, at.y, 20.5 + lean * 2, 32, 23 - Math.max(0, lean) * 2, { rot });
      this.add(legs, at.x, at.y - 0.01, 5 - lean * 3, 32, 10 + Math.max(0, lean) * 3, { bare: false });
    } else {
      this.add(legs, at.x, at.y, 5 + lean * 2, 32, 10, { bare: false });
      this.add(top, at.x, at.y - 0.01 - Math.max(0, lean) * 0.05, 20.5 - lean * 5, 32, 23 - Math.max(0, lean) * 1.5, { rot: rot * 1.2 });
    }
    if (out) for (const k of [0.12, 0.3]) {
      const f = along(s.d - side * (k + 0.1), out * 0.13);
      this.add(this.fist(), f.x, f.y - 0.05, 15, 6, 5);
    }
  }

  private fist(): SpriteRef {
    return this.pic("fist", 6, 5, (box) => {
      box(0, 0, 6, 5, INK);
      box(1, 1, 4, 3, "#ffdcb8");
      box(1, 3, 4, 1, "#d9a27c");
    });
  }

  private boss(s: Side, clock: number, sec: number, t: number, now: number): void {
    const o = this.over, come = clamp((clock - this.bout!.at) / 0.9), pose = this.pose({ side: s, place: 0 }, clock, true), at = along(pose.d, pose.off);
    const away = o ? clamp((t - END_SEC + 1.3) / 1.3) : 0;
    if (o && t > OUT_SEC && o.won !== s) {
      // Dignity, on the way home
      const far = clamp((t - OUT_SEC) / 5);
      if (far < 1) this.add(slice(this.l, SHEET[s], Dir.Right, Math.floor(now / 160) & 1 ? 2 : 0), at.x + far * 6, at.y, 16, 32, 32, { alpha: Math.min(1, (1 - far) * 4), bare: false });
      return;
    }
    const lift = (1 - come) ** 2 * 300 + away ** 2 * 420;
    if (pose.row) {
      if (lift > 2) this.add(slice(this.l, SHEET[s], s > 0 ? Dir.Down : Dir.Up, 1), at.x, at.y, 16 + lift, 32, 32);
      else this.body(SHEET[s], s, pose, sec < 0 ? 0.05 : this.lean(s, sec) * 1.15, 0, clock);
    } else if (pose.wet || pose.rot || !o || t < 3.4) this.body(SHEET[s], s, pose, 0, 0, clock);
    else {
      const fed = s > 0 && t > 4 && t < 7.6, chew = fed ? Math.abs(Math.sin((t - 4.3) * Math.PI / 0.4)) : 0, gulp = s > 0 && t > 8 && t < 8.8 ? Math.sin((t - 8) * 24) * 2 : 0;
      const side = fed ? Math.floor((t - 4.3) / 0.8) - 1.5 : 0, x = at.x + (fed ? side * 0.6 : 0), glad = o.won === s && t > 9 ? Math.abs(Math.sin(t * 7)) * 8 : 0;
      this.add(slice(this.l, SHEET[s], s > 0 || t > 7.6 ? Dir.Down : Dir.Up, 1), x, at.y, 16 + lift + glad + chew * 3, 32 + gulp * 2, 32 - gulp, { bare: lift > 2 });
      if (s > 0 && lift < 300) this.add(this.spork(), x + (fed ? 0.1 : 0.55), at.y - 0.02, 30 + lift + glad + chew * 7, 18, 54, { rot: fed ? 2.6 + chew * 0.5 : 0.18 });
    }
    // It stands behind her until it is wanted
    if (s > 0 && (!o || t < 3.4) && lift < 200) {
      const b = o ? along((ANCHOR + 0.5) * s + o.p, 0.95) : along(pose.d + 0.2, 0.95);
      this.add(this.spork(), b.x, b.y, 27 + lift, 18, 54, { rot: 0.1 });
    }
    this.speech(s, at, clock, sec, t, pose);
  }

  private speech(s: Side, at: { x: number; y: number }, clock: number, sec: number, t: number, pose: Pose): void {
    const say = (text: string) => this.l.words(text, at.x, at.y, pose.wet ? 24 : 40 + pose.z);
    if (this.over) {
      if (this.over.won !== s) return void (t > 4 && t < OUT_SEC - 0.8 && say(s < 0 ? "I only slipped. It was a photo finish." : "…My napkin is wet."));
      if (s > 0) {
        if (t > 3.5 && t < 4.3) say("Itadakimasu.");
        else if (t > 8.1 && t < 9.3) say("…BURP.");
        else if (t > 10.4 && t < 13.2) say("A bit dry in the middle. Next.");
      } else if (t > 3.6 && t < 5) say("Mine. Down, year.");
      else if (t > 8.4 && t < 12.6) say("One more lap. It is MY year.");
      return;
    }
    if (sec < -0.5) {
      const n = Math.floor((clock - this.bout!.at - 1.2) / QUARREL_SEC), q = QUARREL[n % QUARREL.length], u = (clock - this.bout!.at - 1.2) % QUARREL_SEC;
      if (n >= 0 && q![0] === s && u < QUARREL_SEC - 0.25) say(q![1]);
      return;
    }
    const n = Math.floor((sec - 5) / 6), u = (sec - 5) % 6;
    if (n >= 0 && (n % 2 ? 1 : -1) === s && u < 2.3) say(SPUR[s][(n >> 1) % SPUR[s].length]!);
  }

  /** What the row shouts, where one is looking anyway. */
  private shouts(sec: number, clock: number): void {
    const p = this.at(clock), mine = this.crew.get(0)?.side;
    if (sec > 0 && sec < COUNT_SEC - 0.6) return;
    if (sec <= 0) return;
    for (const s of [-1, 1] as const) {
      const x = offBeat(s, sec), ho = x > -0.02 && x < HALF_SEC, heave = x > -HALF_SEC - 0.1 && x <= -0.02;
      if ((!ho && !heave) || (ho && sec < COUNT_SEC - 0.1)) continue;
      const at = along(s * (s < 0 ? 2.9 : 4.1) + p, s < 0 ? -2 : 2.1), pop = ho ? 1 + Math.max(0, 0.12 - x) * 5 : 1, k = (mine && mine !== s ? 0.7 : 1) * pop;
      const ref = this.word(ho ? "HO!" : "HEAVE", ho, s);
      this.add(ref, at.x, at.y - 3, 118 + (ho ? 0 : (x + HALF_SEC) * 8), ref.w * k, ref.h * k, { rot: s * 0.06 });
    }
  }

  private remarks(t: number, clock: number): void {
    const wet = [...this.crew.values()].filter((h) => h.side !== this.over!.won), dry = [...this.crew.values()].filter((h) => h.side === this.over!.won);
    const tell = (all: Hand[], lines: readonly string[], from: number, till: number, k: number) => {
      const h = all[k % Math.max(1, all.length)];
      if (!h || t < from || t > till) return;
      const s = this.pose(h, clock), at = along(s.d, s.off);
      this.l.words(lines[Math.floor(this.over!.at + k) % lines.length]!, at.x, at.y, s.wet ? 24 : 30 + s.z);
    };
    tell(dry, HEAP, 1.4, 3.1, 1);
    tell(wet, WET, 2.6, 3.9, 0);
  }
}

const INK = "#1d130d";
