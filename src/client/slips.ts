/** Ran's slips, on people's backs (`shared/slips.ts`): the slap, the going off, the getting rid of them. */
import { hash } from "../shared/field";
import { Dir } from "../shared/protocol";
import {
  AHEAD, BACK, BACK_MAX, CALLS_SEC, COMES_SEC, COUNTS_SEC, Do, FLY_SEC, Gone, HAND_MAX, Hooting, LEAD_MS, NO_BACK, readOut, SIGH_SEC, Slip, SLIP_REACH, SLIP_TABLE, STEP_MS, STICK_REACH, strideAt, type Strip, stripOf, codeOf, RAN_SPOT,
} from "../shared/slips";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import { honk } from "./horns";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import { POSE_H, POSE_W, poseRef, STRIP_H, STRIP_W, stripRef } from "./slip_art";
import { openDesk } from "./slip_desk";
import { type SlipSound, slipSound } from "./slip_sound";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** On the way from a hand to a back, and from one back to another. */
const SMACK_MS = 130;
const HAND_ON_MS = 300;
/** Up over their head for all to read, and down again. */
const SHOW_MS = 1150;
const BOW_MS = 1000;
const SNEEZE_MS = 1150;
const SPIN_MS = 620;
const REACH_MS = 1500;
const OFF_MS = 900;
const BIRD_SEC = 0.85;
/** Three tries, and then the key is for something else again. */
const TRIES = 3;
const SULK_MS = 9000;
const GAP = "touhou/props/yukari_gap_rift.png";

const SLAPPED: Record<string, string> = {
  reimu: "If that says “donate”, leave it on.", cirno: "Somebody patted me! Because I am the STRONGEST!", sakuya: "I could stop time and look. I have decided not to know.", remilia: "A tribute. Naturally. From behind?",
  flandre: "Is it a game? It IS a game.", alice: "I know what it is to be on the other end of this.", patchouli: "That was paper. Eighty grams. Handmade.", youmu: "Who goes there? …Behind me. Obviously.", yuyuko: "Is it edible?", meiling: "I felt that. I was awake.",
  sanae: "Oh! Is this an outside-world thing? We had these. I had MANY of these.", nitori: "Is that going to be waterproof?", keine: "Whoever that was: in my office. After class.", mystia: "Mind the feathers!",
  mokou: "Paper. On me. Brave.", kaguya: "Another suitor. They used to bring presents.", eirin: "Hm. An injection would have been faster.", reisen: "Was that the princess? It was the princess.", suwako: "Ribbit?", yukari: "Ran wrote that. I taught her the loops.",
  yuuka: "Paper is only a plant that has been treated very badly.", chen: "Nya? That's MY trick!", akyuu: "I will remember who. I remember everything.", kosuzu: "Is there WRITING on it? What does it say?", rinnosuke: "Its use is unknown to me. It is on my back.", wriggle: "Something landed on me. For once.", suika: "Hic. Thanks. You too.",
};
const PATTED = ["Thank you. …For what?", "Yes? Hello?", "Was that a wasp?"];
/** From whoever is standing about. */
const SNICKER = ["Pff.", "Do not tell them.", "What does it say?", "Do NOT look at their back.", "Shh. Wait for the bus.", "Hee.", "Nothing. Nothing! Lovely weather.", "I saw nothing. I am seeing it now."];
const AGAIN = ["That was not me.", "I did not decide to do that.", "Why do I keep DOING that?", "It is the weather.", "Ignore it. I am.", "I meant that."];
const RAN_LINES = ["Two halves. When, and what. I was made with rather more.", "It does what it says. That is the danger of it.", "Do not write “pass it on”. Everybody writes “pass it on”.", "They come off in water. So do I, in a manner of speaking.", "Chen helps me with the ink. Check the strokes.", "One is a joke. Three are a schedule."];
const SIGHS = ["Haaah…", "…I turn my back for ONE hour.", "Who wrote “pass it on”? Everybody. Everybody did."];
const HOME = ["Come home, all of you.", "Enough. Sleeves. Now."];
const AFTER = ["Lady Yukari must not hear of this. She would want one.", "Please label them next time. No. Please do not.", "And one of them is a shopping list."];
const CAUGHT = ["Mine, I think. The loops are mine.", "A shikigami, on a shikigami? It would not know whose turn it is.", "Behind you is also behind me."];
const PLEASED = ["Nya ha ha.", "Tee hee. Act normal.", "I did NOT do that. Goodbye!"];

interface Worn extends Strip {
  n: number;
  /** When it landed, by our own clock, and from whom it came. */
  at: number;
  by: number;
  fired: number;
}
type Pose = "bow" | "sneeze";
interface Loose {
  s: Strip;
  x: number;
  y: number;
  z: number;
  at: number;
  how: Gone;
  to: number;
}

const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)]!;
const ease = (u: number): number => u * u * (3 - 2 * u);

let on: ReadonlyMap<number, readonly Strip[]> = new Map();

/** What each of them has on their back, 0 being us, for whoever is curious. The words are `WHENS` and `DOS`. */
export const slipsOn = (): ReadonlyMap<number, readonly Strip[]> => on;

export class SlipView implements Outing {
  readonly solids: Solid[] = [];
  private readonly hands = new Map<number, Strip[]>();
  private readonly backs = new Map<number, Worn[]>();
  private readonly posed = new Map<number, { what: Pose; at: number }>();
  private readonly spun = new Map<number, { at: number; from: Dir }>();
  private readonly chasing = new Map<number, number>();
  private readonly lunged = new Map<number, { at: number; dx: number; dy: number }>();
  private readonly marching = new Map<number, { at: number; steps: number; heard: number }>();
  private loose: Loose[] = [];
  private bills: Array<{ at: number; run(now: number): void }> = [];
  private readonly hooting = new Hooting();
  /** Ran, and who was wearing what when she came. */
  private sigh: { id: number; x: number; y: number; at: number; all: number; birds: Array<{ s: Strip; x: number; y: number; t: number; home: boolean }>; said: number } | null = null;
  /** We have done something we did not mean to. */
  private known = false;
  private tries = { n: 0, until: 0 };
  private march: { at: number; steps: number; x: number; y: number; dir: Dir; lx: number; ly: number } | null = null;
  private marchEnd = 0;
  private readonly chain = { n: 0, at: 0, who: new Set<number>() };
  private tickAt = 0;
  private pressAt = 0;
  private lineAt = 0;
  private snickerAt = 0;
  private told = false;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {
    on = this.backs;
  }

  ails(id: number): readonly string[] {
    return (on.get(id) ?? []).map((s) => `a slip on the back: ${readOut(s)}`);
  }

  private far(x: number, y: number): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(x - host.me.x, y - host.me.y) : Infinity;
  }

  private at(id: number): { x: number; y: number; z: number; dir: Dir; skin: number } | null {
    const { host } = this.l;
    if (id === 0) return { x: host.me.x, y: host.me.y, z: 0, dir: this.l.facing(0, host.me.dir), skin: host.mySkin() };
    const e = host.entities().get(id), p = e && this.l.where(id);
    return p && !e.sitting ? { ...p, dir: this.l.facing(id, e.dir), skin: e.skinIdx } : null;
  }

  private moves(id: number): boolean {
    const { host } = this.l;
    return id === 0 ? host.me.moving : Boolean(host.entities().get(id)?.moving);
  }

  private loud(id: number, reach = 15): number {
    const p = this.at(id);
    return p ? Math.max(0, 1 - this.far(p.x, p.y) / reach) : 0;
  }

  private sound(kind: SlipSound, id: number, n = 0): void {
    slipSound(kind, this.loud(id), n);
  }

  private send(a: Slip, to?: number): void {
    const { host } = this.l;
    host.send({ k: "slip", x: host.me.x, y: host.me.y, a, to });
  }

  private later(ms: number, run: (now: number) => void): void {
    this.bills.push({ at: performance.now() + ms, run });
  }

  private say(id: number, text: string, now: number, ms = 3400): void {
    const e = this.l.host.entities().get(id);
    if (!e?.isNpc) return;
    e.chatText = text;
    e.chatUntil = now + ms;
  }

  private char(id: number): string {
    const e = this.l.host.entities().get(id);
    return e?.isNpc ? (this.l.host.skins[e.skinIdx]?.id ?? "") : "";
  }

  /** Somebody close by who is not wearing it, and has something to say. */
  private snicker(id: number, now: number): void {
    const p = this.at(id);
    if (!p || now < this.snickerAt) return;
    const near = [...this.l.host.entities().values()].filter((e) => e.isNpc && e.id !== id && !e.sitting && now > e.chatUntil && Math.hypot(e.x - p.x, e.y - p.y) < 5);
    if (near.length === 0) return;
    this.snickerAt = now + 5200;
    this.say(near[Math.floor(Math.random() * near.length)]!.id, pick(SNICKER), now, 2800);
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, mine = (id: number | undefined) => (id === host.myId() ? 0 : (id ?? 0)), id = mine(ev.id);
    switch (ev.a) {
      case Slip.Hand: {
        const list = (ev.list ?? []).map(stripOf).filter((s) => s !== null);
        if (list.length) this.hands.set(id, list);
        else this.hands.delete(id);
        break;
      }
      case Slip.Stick:
        this.stuck(ev, id, mine(ev.to), now);
        break;
      case Slip.Fire:
        this.fire(id, ev, now);
        break;
      case Slip.Off:
        this.off(id, ev.tx ?? 0, ev.to ?? Gone.Late);
        break;
      case Slip.Reach:
        this.chasing.set(id, now);
        this.sound("whirl", id);
        if (id === 0) this.missed(now);
        break;
      case Slip.Sigh:
        this.called(ev, now);
        break;
      case Slip.Caught: {
        const s = stripOf(ev.ty);
        this.lunge(id, mine(ev.to), now);
        this.sound("take", mine(ev.to));
        if (s) this.let(s, mine(ev.to), Gone.Peeled, mine(ev.to));
        this.say(ev.to ?? 0, pick(CAUGHT), now, 4200);
        break;
      }
      case Slip.Not:
        host.toast("They have had enough of that for the moment.", 2800);
        break;
    }
  }

  private stuck(ev: ToyEvent, by: number, to: number, now: number): void {
    const s = stripOf(ev.ty), { host } = this.l;
    if (!s) return;
    const worn = this.backs.get(to) ?? [];
    if (worn.some((w) => w.n === ev.tx)) return;
    // A greeting: it has been there for a while
    const old = ev.id === 0, handed = !old && s.gen > 0 && this.backs.get(by)?.some((w) => w.when === s.when && w.act === s.act);
    const ms = old ? 0 : handed ? HAND_ON_MS : SMACK_MS;
    worn.push({ ...s, n: ev.tx ?? 0, at: now + ms, by: old ? -1 : by, fired: 0 });
    this.backs.set(to, worn);
    if (old) return;
    if (handed) this.sound("copy", by);
    else this.lunge(by, to, now);
    if (by === 0 && !handed) {
      host.note("slips");
      if (!this.told) host.toast(`It is on. ${host.nameOf(to) ?? "They"} cannot reach it. Now: when ${readOut(s).slice(5)}.`, 4600);
      this.told = true;
    }
    // Whoever has it on their own back is the last to hear about it
    if (to === 0) {
      this.later(1900, (then) => {
        this.snicker(0, then);
        if (this.char(by) === "chen") this.say(by, pick(PLEASED), then);
      });
      return;
    }
    this.later(ms, () => this.sound("slap", to));
    this.later(ms + 500, (then) => {
      const char = this.char(to);
      if (char && !handed) this.say(to, SLAPPED[char] ?? pick(PATTED), then);
    });
    this.later(2600, (then) => this.snicker(to, then));
  }

  /** Quickly over there, and back, as if nothing had happened. */
  private lunge(by: number, to: number, now: number): void {
    const a = this.at(by), b = this.at(to);
    if (!a || !b) return;
    const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    this.lunged.set(by, { at: now, dx: ((b.x - a.x) / d) * 0.42, dy: ((b.y - a.y) / d) * 0.42 });
    if (to !== 0) this.lunged.set(to, { at: now + SMACK_MS, dx: ((b.x - a.x) / d) * 0.14, dy: ((b.y - a.y) / d) * 0.14 });
  }

  private fire(id: number, ev: ToyEvent, now: number): void {
    const w = this.backs.get(id)?.find((s) => s.n === ev.tx), act = ev.ty as Do, { host } = this.l;
    if (!w) return;
    w.fired = now;
    // In the middle of a sentence, if need be
    const e = host.entities().get(id);
    if (e?.isNpc) e.chatUntil = Math.min(e.chatUntil, now);
    const c = this.chain;
    if (now - c.at > 1500) {
      this.unchain();
      c.n = 0;
      c.who.clear();
    }
    c.at = now;
    c.who.add(id);
    this.sound("bell", id, c.n++);
    this.later(LEAD_MS, (then) => this.act(id, act, ev.to ?? 0, then));
    if (id === 0) {
      if (this.known) return;
      this.later(LEAD_MS + 1300, () => {
        if (this.known || !this.backs.has(0)) return;
        this.known = true;
        host.note("slipped");
        host.toast("You did not mean to do that. There is something on your back.", 4600);
      });
    } else if (this.char(id) && Math.random() < 0.3) this.later(LEAD_MS + 1100, (then) => this.say(id, pick(AGAIN), then, 2600));
    this.later(1500, (then) => this.snicker(id, then));
  }

  private unchain(): void {
    if (this.chain.who.size >= 4) this.l.host.toast(`${this.chain.who.size} in a row.`, 2600);
  }

  private act(id: number, act: Do, to: number, now: number): void {
    const { host } = this.l;
    // Our own feet are ours again as soon as there is something better to do with them
    if (id === 0 && !host.free()) return;
    switch (act) {
      case Do.Hop:
        this.l.hop(id, now);
        this.sound("step", id);
        this.later(540, () => this.dust(id));
        break;
      case Do.Bow:
        this.posed.set(id, { what: "bow", at: now });
        this.sound("bow", id);
        break;
      case Do.Turn: {
        const p = this.at(id);
        if (!p) return;
        this.spun.set(id, { at: now, from: p.dir });
        if (id === 0) host.me.dir = BACK[host.me.dir];
        this.sound("whirl", id);
        break;
      }
      case Do.Walk:
        this.marching.set(id, { at: now, steps: Math.max(1, to), heard: -1 });
        if (id !== 0 || to === 0 || !host.onFoot()) break;
        host.settle();
        this.march = { at: now, steps: to, x: host.me.x, y: host.me.y, dir: host.me.dir, lx: host.me.x, ly: host.me.y };
        break;
      case Do.Sneeze:
        this.posed.set(id, { what: "sneeze", at: now });
        this.sound("ah", id);
        this.later(430, (then) => this.choo(id, then));
        break;
    }
  }

  private dust(id: number): void {
    const p = this.at(id);
    if (!p || this.far(p.x, p.y) > 16) return;
    this.sound("step", id, 1);
    this.l.addFx(380, performance.now(), (u, _s, put) => {
      for (const s of [-1, 1]) put(this.puff(), p.x + s * (0.2 + u * 0.4), p.y - 0.05, 3 + u * 3, 9 * (1 - u) + 3, 7 * (1 - u) + 2, 0, 0.9 - u * 0.6);
    });
  }

  private choo(id: number, now: number): void {
    const p = this.at(id);
    if (!p) return;
    this.sound("choo", id);
    if (id === 0) this.l.host.shake(3, 160);
    const [dx, dy] = AHEAD[p.dir];
    this.lunged.set(id, { at: now, dx: -dx * 0.3, dy: -dy * 0.3 });
    this.l.addFx(760, now, (u, _s, put) => {
      const go = 1 - (1 - u) ** 3;
      for (let i = 0; i < 7; i++) {
        const side = (hash(i, 4) - 0.5) * 1.1, r = 0.35 + go * (0.5 + hash(i, 9) * 0.9), k = 9 + hash(i, 2) * 8;
        put(this.puff(), p.x + dx * r + (dx ? 0 : side * go), p.y + dy * r * 0.8, 17 + (dx ? side * go * 14 : 0) + u * 8, k * (0.7 + go * 0.7) * (1 - u * u), k * (0.6 + go * 0.6) * (1 - u * u), 0, 1 - u * u * 0.8);
      }
    });
  }

  private off(id: number, n: number, how: Gone): void {
    const worn = this.backs.get(id), w = worn?.find((s) => s.n === n), { host } = this.l;
    if (!worn || !w) return;
    worn.splice(worn.indexOf(w), 1);
    if (worn.length === 0) this.backs.delete(id);
    this.let(w, id, how, 0);
    if (id !== 0) {
      this.sound(how === Gone.Peeled ? "peel" : how === Gone.Wet ? "drip" : "take", id);
      return;
    }
    const said = `It said: “${readOut(w)}.”`;
    slipSound(how === Gone.Peeled ? "peel" : how === Gone.Wet ? "drip" : "take");
    if (host.room() === "outside") host.toast(how === Gone.Peeled ? `Somebody has peeled a slip of paper off your back. ${said}` : how === Gone.Wet ? `The water has washed a slip of paper off your back. ${said}` : this.known ? `It has come off by itself. ${said}` : `A slip of paper falls off your back. It has been there for a minute. ${said} Nobody told you.`, 6200);
    if (!this.backs.has(0)) this.known = false;
  }

  /** Off a back, and on its way to the ground, or into somebody's hand. */
  private let(s: Strip, from: number, how: Gone, to: number): void {
    const p = this.at(from);
    if (p && this.loose.length < 24) this.loose.push({ s, x: p.x, y: p.y, z: p.z + 14, at: performance.now(), how, to });
  }

  private missed(now: number): void {
    const { host } = this.l;
    if (++this.tries.n >= TRIES) this.tries = { n: 0, until: now + SULK_MS };
    this.later(REACH_MS, () => {
      if (this.backs.has(0)) host.toast(this.tries.n === 1 ? "You can very nearly reach it. Somebody else could." : this.tries.n === 2 ? "Round the other way. No." : "It is no use. It needs a friend, or a lake.", 3400);
    });
  }

  // ── Ran ──

  private called(ev: ToyEvent, now: number): void {
    const { host } = this.l, sec = host.clockSec(now) - (ev.at ?? 0);
    if (sec > SIGH_SEC) return;
    const all = [...this.backs].flatMap(([id, worn]) => worn.map((s) => ({ id, s })));
    this.sigh = { id: ev.id, x: ev.x, y: ev.y, at: ev.at ?? host.clockSec(now), all: ev.to ?? all.length, birds: [], said: 0 };
    this.march = null;
    this.bills = [];
    for (const m of [this.posed, this.spun]) m.clear();
    if (this.far(ev.x, ev.y) < 18) playSfx("gap");
    if (this.backs.size > 0 || this.far(ev.x, ev.y) < 18) slipSound("stand", this.backs.has(0) ? 1 : Math.max(0.2, 1 - this.far(ev.x, ev.y) / 24));
  }

  private collecting(now: number): void {
    const g = this.sigh;
    if (!g) return;
    const { host } = this.l, sec = host.clockSec(now) - g.at, near = this.far(g.x, g.y);
    const said = (n: number, at: number): boolean => {
      if (g.said >= n || sec < at) return false;
      g.said = n;
      return true;
    };
    // Nobody has anything to say while she is there
    for (const e of host.entities().values()) if (e.isNpc && e.id !== g.id && Math.hypot(e.x - g.x, e.y - g.y) < 7) e.chatUntil = Math.min(e.chatUntil, now);
    if (said(1, COMES_SEC + 0.35)) this.line(SIGHS, now, 1500);
    if (said(2, CALLS_SEC - 0.4)) this.line(HOME, now, 2200);
    if (said(3, CALLS_SEC)) {
      const all = [...this.backs].flatMap(([id, worn]) => worn.map((s) => ({ id, s })));
      for (const { id, s } of all) {
        const p = this.at(id) ?? { x: g.x, y: g.y };
        g.birds.push({ s, x: p.x, y: p.y, t: 0, home: false });
      }
      // The nearest first, and all of them before she counts
      g.birds.sort((a, b) => Math.hypot(a.x - g.x, a.y - g.y) - Math.hypot(b.x - g.x, b.y - g.y));
      g.birds.forEach((b, i) => (b.t = CALLS_SEC + (i / g.birds.length) * (FLY_SEC - BIRD_SEC - 0.1)));
      const mine = this.backs.get(0);
      this.backs.clear();
      if (mine?.length) this.later(2600, () => host.toast(`Something has just let go of your back. It said: “${readOut(mine[0]!)}.”`, 5600));
      this.known = false;
    }
    g.birds.forEach((b, i) => {
      if (b.home || sec < b.t + BIRD_SEC) return;
      b.home = true;
      slipSound("home", Math.max(0, 1 - near / 18), 9 - (i % 10));
    });
    if (said(4, COUNTS_SEC + 0.3)) this.line([g.all === 1 ? "One. All this for ONE?" : `${g.all}. There was one this morning.`], now, 2100);
    if (said(5, COUNTS_SEC + 2.3)) this.line(AFTER, now, 3600);
    if (said(6, SIGH_SEC - 0.5) && near < 18) playSfx("gap");
    if (sec > SIGH_SEC) this.sigh = null;
  }

  private spoken = { text: "", until: 0 };
  /** Hers, or out of the gap, if only her sleeves are here. */
  private line(lines: readonly string[], now: number, ms: number): void {
    const g = this.sigh!;
    if (g.id) this.say(g.id, pick(lines), now, ms);
    else this.spoken = { text: pick(lines), until: now + ms };
  }

  forget(): void {
    for (const m of [this.hands, this.backs, this.posed, this.spun, this.chasing, this.lunged, this.marching]) m.clear();
    this.sigh = this.march = null;
    this.bills = [];
    this.loose = [];
    this.known = false;
  }

  // ── The key ──

  /** The closest back there is room on. */
  private back(want: (id: number) => boolean): number {
    const { host } = this.l;
    let best = 0, near = STICK_REACH;
    for (const e of host.entities().values()) {
      const p = e.sitting || !want(e.id) ? null : this.l.where(e.id);
      const d = p && p.z < 20 ? this.far(p.x, p.y) : Infinity;
      if (d < near) {
        near = d;
        best = e.id;
      }
    }
    return best;
  }

  private get holding(): Strip[] {
    return this.hands.get(0) ?? [];
  }

  private what(): { label: string; run(now: number): void } | null {
    const { host } = this.l;
    if (!host.free() || !host.onFoot() || this.march || this.sigh) return null;
    const full = this.holding.length;
    const to = full ? this.back((id) => (this.backs.get(id)?.length ?? 0) < BACK_MAX && !NO_BACK.has(this.char(id))) : 0;
    if (to) return { label: "Slap it on", run: () => this.send(Slip.Stick, to) };
    if (full < HAND_MAX && this.far(SLIP_TABLE.x, SLIP_TABLE.y) < SLIP_REACH) return { label: "Brush a slip", run: () => this.desk() };
    const off = full < HAND_MAX ? this.back((id) => this.backs.has(id)) : 0;
    if (off) return { label: "Peel it off", run: () => this.send(Slip.Peel, off) };
    const now = performance.now();
    if (this.known && this.backs.has(0) && now > this.tries.until && !this.chasing.has(0)) return { label: "Reach back", run: () => this.send(Slip.Reach) };
    return null;
  }

  label(): string | null {
    return this.what()?.label ?? null;
  }

  use(now: number): boolean {
    const w = this.what();
    if (!w) return false;
    if (now - this.pressAt < 320) return true;
    this.pressAt = now;
    w.run(now);
    return true;
  }

  private desk(): void {
    const { host } = this.l, had = this.holding.length;
    let n = had;
    openDesk({
      held: () => n,
      take: (s) => {
        n++;
        this.send(Slip.Take, codeOf(s));
      },
      onClose: () => {
        if (n > had && !this.told) host.toast("Get close to somebody and press X. It goes on their back. Shift+X throws away what is in your hand.", 5600);
      },
    });
  }

  drop(): boolean {
    if (this.holding.length > 0) {
      this.send(Slip.Drop);
      this.l.host.toast("You crumple them up. Somewhere a table fills up again.", 2600);
      return true;
    }
    if (!this.known || !this.backs.has(0) || this.chasing.has(0) || !this.l.host.free()) return false;
    this.send(Slip.Reach);
    return true;
  }

  slip(): string | null {
    const [s, ...more] = this.holding;
    return s ? `${readOut(s)}${more.length ? ` · ${more.length} more` : ""}` : null;
  }

  // ── Where people are, and which way round ──

  inside(id: number): boolean {
    return this.posed.has(id) && this.pose(id, performance.now()) !== null;
  }

  adrift(id: number, now: number): { x: number; y: number; z: number } | null {
    const g = this.lunged.get(id), c = this.chasing.get(id);
    if (!g && c === undefined) return null;
    const e = id ? this.l.host.entities().get(id) : this.l.host.me;
    if (!e) return null;
    if (c !== undefined) {
      const u = (now - c) / REACH_MS, a = u * u * Math.PI * 9, r = 0.3 * Math.sin(Math.min(1, u * 1.15) * Math.PI);
      return { x: e.x + Math.cos(a) * r, y: e.y + Math.sin(a) * r * 0.7, z: 0 };
    }
    const u = (now - g!.at) / 260, k = u <= 0 || u >= 1 ? 0 : u < 0.4 ? u / 0.4 : (1 - u) / 0.6;
    return { x: e.x + g!.dx * k, y: e.y + g!.dy * k, z: 0 };
  }

  turns(id: number, now: number): Dir | null {
    const c = this.chasing.get(id);
    if (c !== undefined) return ROUND[Math.floor(((now - c) / REACH_MS) ** 1.6 * 17) % 4]!;
    const s = this.spun.get(id);
    if (!s) return null;
    // Once round, and half as far again
    const n = Math.min(6, Math.floor(ease(Math.min(1, (now - s.at) / SPIN_MS)) * 6.99));
    return ROUND[(ROUND.indexOf(s.from) + n) % 4]!;
  }

  pulls(): boolean {
    return this.march !== null || performance.now() < this.marchEnd;
  }

  // ── All the time ──

  tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.05, (now - this.tickAt) / 1000), { host } = this.l;
    this.tickAt = now;
    if (this.bills.length > 0) {
      const due = this.bills.filter((b) => now >= b.at);
      this.bills = this.bills.filter((b) => now < b.at);
      for (const b of due) b.run(now);
    }
    const over = (m: Map<number, { at: number }>, ms: number) => {
      for (const [id, v] of m) if (now - v.at > ms) m.delete(id);
    };
    over(this.posed, SNEEZE_MS);
    over(this.spun, SPIN_MS + 260);
    over(this.lunged, 500);
    for (const [id, at] of this.chasing) if (now - at > REACH_MS) this.chasing.delete(id);
    if (this.loose.length > 0) this.loose = this.loose.filter((s) => now - s.at < OFF_MS);
    if (this.chain.n > 0 && now - this.chain.at > 1500) {
      this.unchain();
      this.chain.n = 0;
      this.chain.who.clear();
    }
    this.steps(now);
    this.collecting(now);
    for (const at of this.hooting.tick(host.clockSec(now))) {
      const d = outdoors ? this.far(at.x, at.y) : Infinity;
      if (d < 17) honk(1, (1 - d / 17) * 0.8);
    }
    if (!outdoors) {
      this.march = null;
      return;
    }
    this.stroll(dt, now);
    // Into the lake, by whatever means
    const { transport } = host;
    if (this.backs.has(0) && transport.isActive() && transport.flightStyle === Flight.Toss) {
      const p = this.l.where(0);
      if (p && host.grid.isWater(Math.round(p.x), Math.round(p.y)) && now > this.pressAt + 600) {
        this.pressAt = now;
        this.send(Slip.Wash);
      }
    }
    if (now > this.lineAt && this.far(SLIP_TABLE.x, SLIP_TABLE.y) < 7) {
      this.lineAt = now + 9000 + Math.random() * 6000;
      for (const e of host.entities().values()) if (this.char(e.id) === "ran" && Math.hypot(e.x - RAN_SPOT.x, e.y - RAN_SPOT.y) < 0.6) this.say(e.id, pick(RAN_LINES), now, 4200);
    }
    if (this.backs.has(0) && !this.known && Math.random() < dt / 7) this.snicker(0, now);
  }

  /** One foot, then the other, whether they like it or not. */
  private steps(now: number): void {
    for (const [id, m] of this.marching) {
      const ms = now - m.at, n = Math.floor(ms / STEP_MS), e = this.l.host.entities().get(id);
      if (n > m.heard && n < m.steps) {
        m.heard = n;
        this.sound("step", id, n);
      }
      const goes = n < m.steps && (ms / STEP_MS) % 1 < 0.75;
      if (e?.isNpc) {
        e.moving = goes;
        e.stepParity = n & 1;
      }
      if (n >= m.steps) this.marching.delete(id);
    }
  }

  private stroll(dt: number, now: number): void {
    const m = this.march, { host } = this.l;
    if (!m || dt <= 0) return;
    const [dx, dy] = AHEAD[m.dir], ms = now - m.at;
    if (!host.free() || ms > m.steps * STEP_MS + 120) {
      this.march = null;
      this.marchEnd = now + 260;
      return;
    }
    const { me } = host, went = (me.x - m.x) * dx + (me.y - m.y) * dy, v = ((me.x - m.lx) * dx + (me.y - m.ly) * dy) / dt;
    m.lx = me.x;
    m.ly = me.y;
    me.dir = m.dir;
    const push = ((strideAt(ms, m.steps) - went) * 13 - v) * Math.min(1, dt * 16);
    host.tug(dx * push, dy * push, true);
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(name);
    if (!p) this.pics.set(name, (p = this.l.art(w, h, draw)));
    return p;
  }

  private add(ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, more: Partial<Solid> = {}): void {
    this.solids.push({ ref, x, y, z, w, h, rot: 0, bare: true, ...more });
  }

  private puff(): SpriteRef {
    return this.pic("puff", 14, 12, (box) => {
      box(4, 0, 6, 12, "#a9b4c8");
      box(1, 3, 12, 7, "#a9b4c8");
      box(0, 5, 14, 3, "#a9b4c8");
      box(4, 1, 6, 10, "#f2f6fc");
      box(1, 5, 12, 3, "#f2f6fc");
      box(2, 3, 10, 6, "#f2f6fc");
      box(4, 2, 4, 3, "#ffffff");
    });
  }

  private flame(i: number): SpriteRef {
    return this.pic(`flame${i & 1}`, 7, 10, (box) => {
      const s = i & 1;
      box(3 - s, 0, 1, 2, "#3f7df0");
      box(2, 2, 3, 2, "#3f7df0");
      box(1, 4, 5, 5, "#3f7df0");
      box(2, 9, 3, 1, "#3f7df0");
      box(2 + s, 4, 2, 4, "#a9dcff");
      box(2, 6, 3, 2, "#eefaff");
    });
  }

  private smack(): SpriteRef {
    return this.pic("smack", 21, 21, (box) => {
      for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0], [0.7, -0.7], [0.7, 0.7], [-0.7, 0.7], [-0.7, -0.7]] as const) for (let r = 5; r < 10; r++) {
        box(Math.round(10 + dx * r), Math.round(10 + dy * r), 1, 1, r < 8 ? "#fff6c8" : "#f0a63c");
      }
    });
  }

  private star(): SpriteRef {
    return this.pic("star", 7, 7, (box) => {
      box(3, 0, 1, 7, "#f0a63c");
      box(0, 3, 7, 1, "#f0a63c");
      box(2, 2, 3, 3, "#ffe27a");
      box(3, 3, 1, 1, "#ffffff");
    });
  }

  /** Out of rows of letters, with a line drawn round it. */
  private cut(name: string, rows: readonly string[], ink: Readonly<Record<string, string>>): SpriteRef {
    return this.pic(name, rows[0]!.length + 2, rows.length + 2, (box) => {
      const each = (run: (x: number, y: number, c: string) => void) => rows.forEach((row, y) => [...row].forEach((c, x) => c !== "." && run(x + 1, y + 1, ink[c]!)));
      each((x, y) => {
        box(x - 1, y, 3, 1, "#3a2c3a");
        box(x, y - 1, 1, 3, "#3a2c3a");
      });
      each((x, y, c) => box(x, y, 1, 1, c));
    });
  }

  /** Folded in a hurry, from the side, with the seal still on it. */
  private bird(wings: 0 | 1, left: boolean): SpriteRef {
    const rows = wings
      ? [".....w......", ".....ww.....", ".....www....", "w....wwd..ww", "wwd..wdd.wwd", ".wwdwwwwwwd.", "..wwwwrrwd..", "....wwwwd..."]
      : ["............", "............", "w.........ww", "wwd......wwd", ".wwdwwwwwwd.", "..wdddrrwd..", "...wdddwd...", "....wdd.....", "....wd......"];
    return this.cut(`bird${wings}${left}`, left ? rows.map((r) => [...r].reverse().join("")) : rows, { w: "#fffaf0", d: "#d9c9a2", r: "#d02440" });
  }

  private desktop(): SpriteRef {
    return this.pic("desk", 46, 30, (box) => {
      // A low table with turned-up ends
      box(1, 12, 44, 5, "#3a2216");
      box(2, 13, 42, 3, "#a5683c");
      box(2, 13, 42, 1, "#cf9156");
      box(0, 10, 4, 4, "#3a2216");
      box(42, 10, 4, 4, "#3a2216");
      box(1, 11, 2, 2, "#cf9156");
      box(43, 11, 2, 2, "#cf9156");
      for (const x of [4, 37]) {
        box(x, 17, 5, 12, "#3a2216");
        box(x + 1, 17, 3, 11, "#8a5230");
      }
      box(9, 19, 28, 2, "#3a2216");
      box(9, 19, 28, 1, "#8a5230");
      // Blank slips, squared off
      box(6, 6, 14, 7, "#4a3a34");
      box(7, 7, 12, 2, "#fffaf0");
      box(7, 9, 12, 3, "#e8dcc0");
      box(7, 10, 12, 1, "#c9b48a");
      box(7, 7, 3, 1, "#c81e3a");
      // Ink stone, and the brush across it
      box(24, 8, 10, 5, "#1d1a24");
      box(25, 9, 8, 2, "#3a3648");
      box(27, 9, 4, 1, "#0c0a10");
      for (let i = 0; i < 9; i++) box(30 + i, 8 - i, 2, 1, i < 2 ? "#1d1a24" : i === 2 ? "#e6d4a8" : "#c0263a");
      // A saucer of cinnabar
      box(37, 10, 5, 3, "#4a3a34");
      box(38, 10, 3, 1, "#d8304c");
    });
  }

  /** A pole, and a string to dry them on. */
  private pole(): SpriteRef {
    return this.pic("pole", 5, 46, (box) => {
      box(0, 0, 5, 46, "#2f4a22");
      box(1, 1, 3, 44, "#7fa04c");
      box(1, 1, 1, 44, "#aac872");
      for (const y of [11, 24, 37]) box(0, y, 5, 1, "#2f4a22");
    });
  }

  private string(): SpriteRef {
    return this.pic("string", 34, 5, (box) => {
      for (let x = 0; x < 34; x++) box(x, Math.round(Math.sin((x / 33) * Math.PI) * 3.4), 1, 1, "#c81e3a");
    });
  }

  /** An arm held out, in a sleeve one could lose a cat in. */
  private sleeve(side: 1 | -1): SpriteRef {
    const rows = [
      "wwwwwwwwwwwwwwwb", "wwwwwwwwwwwwwwwb", "wwwwwwwwwwwwwwwb", "swwwwwwwwwwwwwkb", "sswwwwwwwwwwwkkb", ".sswwwwwwwwwwkkb", "..sswwwwwwwwwkkb", "...sswwwwwwwwkkb",
      "....swwwwwwwwkkb", "....sswwwwwwwkkb", ".....swwwwwwwkkb", ".....sswwwwwwwkb", "......sswwwwwwwb", ".......ssswwwwbb", ".........bbbbbb.",
    ];
    return this.cut(`sleeve${side}`, side < 0 ? rows.map((r) => [...r].reverse().join("")) : rows, { w: "#fbfbff", s: "#c4c6dc", b: "#3f56b4", k: "#2a2140" });
  }

  /** How bent somebody is just now. Null: they are standing up. */
  private pose(id: number, now: number): { bend: -1 | 1 | 2; ref: SpriteRef; p: { x: number; y: number; dir: Dir } } | null {
    const q = this.posed.get(id), p = q && this.at(id);
    if (!q || !p) return null;
    const ms = now - q.at;
    const bend = q.what === "bow" ? (ms < 110 ? 1 : ms < 700 ? 2 : ms < BOW_MS ? 1 : 0) : ms < 430 ? -1 : ms < 640 ? 2 : ms < 860 ? 1 : 0;
    const path = lookSprite(this.l.host.skins, p.skin), sheet = bend && path.startsWith("characters/") ? this.l.sprite(path) : null;
    return sheet && bend ? { bend, ref: poseRef(sheet, path, p.dir, bend), p } : null;
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    this.table(now);
    for (const id of this.posed.keys()) {
      const q = this.pose(id, now);
      if (q) this.add(q.ref, q.p.x, q.p.y, 2 + POSE_H / 2, POSE_W, POSE_H, { bare: false });
    }
    for (const [id, worn] of this.backs) if (id !== 0 || this.known) this.wearing(id, worn, now);
    for (const [id, hand] of this.hands) this.fan(id, hand, now);
    for (const [id, at] of this.chasing) this.dizzy(id, at, now);
    for (const s of this.loose) this.falling(s, now);
    this.ran(now);
  }

  private table(now: number): void {
    const { x, y } = SLIP_TABLE;
    if (this.far(x, y) > 26) return;
    this.add(this.desktop(), x, y, 15, 46, 30, { bare: false });
    // What she has written this morning, drying
    const lx = x + 1.08, ly = y + 0.1;
    for (const dx of [0, 1.08]) this.add(this.pole(), lx + dx, ly, 25, 5, 46);
    this.add(this.string(), lx + 0.54, ly - 0.01, 43, 34, 5);
    for (let i = 0; i < 3; i++) {
      const s: Strip = { when: i as Strip["when"], act: ((i * 2 + 1) % 5) as Do, gen: 0, slant: false }, sway = Math.sin(now * 0.0016 + i * 0.9);
      this.add(stripRef(s, Math.round(sway * 1.4), false), lx + 0.2 + i * 0.34, ly - 0.02, i === 1 ? 31 : 32, STRIP_W + 8, STRIP_H, { rot: sway * 0.05 });
    }
  }

  /** On somebody's back, whichever way they are looking. */
  private wearing(id: number, worn: readonly Worn[], now: number): void {
    const p = this.at(id);
    if (!p || this.far(p.x, p.y) > 24) return;
    const [fx, fy] = AHEAD[p.dir], q = this.pose(id, now), z0 = p.z + this.l.px(id), g = this.sigh, up = g ? Math.max(0, Math.min(1, (this.l.host.clockSec(now) - g.at - 0.15) * 3)) : 0;
    worn.forEach((w, i) => {
      const age = now - w.at, side = i - (worn.length - 1) / 2, wind = Math.sin(now * 0.004 + w.n * 1.7) + (this.moves(id) ? Math.sin(now * 0.021 + w.n) : 0);
      const lit = now - w.fired < 700 || g !== null, show = now - w.fired;
      // Behind them, whatever that is from here
      let x = p.x - fx * 0.27 + (fx ? 0 : side * 0.24), y = p.y - 0.16 - i * 0.01, z = z0 + 18 + (fx ? side * -4 : 0), rot = side * (fx ? 0.05 : 0.16) + wind * 0.05 + fx * -0.18, k = 1;
      if (fy < 0) {
        // From the front there is only a corner of it to see, over one shoulder
        y = p.y + 0.12;
        x += 0.3 + i * 0.16;
        rot += 0.5 + i * 0.22 + wind * 0.06;
      }
      if (q && q.bend > 0) {
        z += fx ? (q.bend === 2 ? 3 : 1) : -q.bend * 1.5;
        rot += fx * 0.55 * q.bend;
        x += fx * 0.16 * q.bend;
      }
      if (age < 0) {
        // Still on its way
        const from = this.at(w.by), ms = -age, all = ms > SMACK_MS ? HAND_ON_MS : SMACK_MS, u = 1 - ms / all;
        if (!from) return;
        x = from.x + (x - from.x) * u;
        y = Math.min(from.y, y) - 0.05;
        z = 16 + Math.sin(u * Math.PI) * 16 + this.l.px(w.by);
        rot = u * 5;
      } else if (age < 260) {
        k = 1.35 - 0.35 * (age / 260);
        if (w.by >= 0 && age < 130) this.add(this.smack(), x, y - 0.03, z, 21 + age * 0.12, 21 + age * 0.12);
      }
      const rise = show < SHOW_MS ? ease(Math.min(1, show / 170, (SHOW_MS - show) / 220)) : up;
      if (rise > 0) {
        x += (p.x + side * 0.42 - x) * rise;
        y += (p.y - 0.04 - y) * rise;
        z += (z0 + 58 + Math.sin(now * 0.02 + i) * (up ? 1 : 0.6) - z) * rise;
        rot *= 1 - rise;
        for (let f = 0; f < 3; f++) {
          const a = now * 0.007 + f * 2.09 + w.n;
          this.add(this.flame(Math.floor(now / 90) + f), x + Math.cos(a) * 0.4, y + Math.sin(a) * 0.03, z - 2 + Math.sin(a * 1.3) * 7, rise > 0.5 ? 7 : 4, rise > 0.5 ? 10 : 6);
        }
      }
      const ref = stripRef(w, Math.max(-2, Math.min(2, Math.round(wind * (rise > 0.5 ? 0.4 : 1.4)))), lit);
      // Seen from the side it is only an edge, until the wind gets under it
      const thin = fx && rise < 0.3 ? 0.62 + Math.abs(wind) * 0.16 : 1;
      this.add(ref, x, y, z, ref.w * k * thin, ref.h * k, { rot });
    });
  }

  /** What is left in somebody's hand, held out of sight, or so they think. */
  private fan(id: number, hand: readonly Strip[], now: number): void {
    const p = this.at(id);
    if (!p || this.far(p.x, p.y) > 20) return;
    const side = p.dir === Dir.Left ? -1 : 1, front = p.dir === Dir.Up ? 0.1 : -0.14;
    hand.forEach((s, i) => {
      const a = (i - (hand.length - 1) / 2) * 0.3 + side * 0.24;
      this.add(stripRef(s, 0, false), p.x + side * 0.4 + a * 0.18, p.y + front - i * 0.004, p.z + this.l.px(id) + (p.dir === Dir.Up ? 11 : 17) + Math.sin(now * 0.003) * 0.6, 19 * 0.8, STRIP_H * 0.8, { rot: a });
    });
  }

  private dizzy(id: number, at: number, now: number): void {
    const p = this.at(id), u = (now - at) / REACH_MS;
    if (!p || u < 0.55) return;
    for (let i = 0; i < 3; i++) {
      const a = now * 0.008 + i * 2.09;
      this.add(this.star(), p.x + Math.cos(a) * 0.38, p.y + Math.sin(a) * 0.08, 37 + Math.sin(a) * 2, 7, 7);
    }
  }

  private falling(f: Loose, now: number): void {
    const u = (now - f.at) / OFF_MS;
    if (u < 0) return;
    const ref = stripRef(f.s, Math.round(Math.sin(u * 16) * 2), false);
    if (f.how === Gone.Peeled) {
      // Held up, looked at
      const k = ease(Math.min(1, u * 3));
      this.add(ref, f.x + 0.25 * k, f.y - 0.05, f.z + 16 * k, ref.w * (1 + 0.3 * k), ref.h * (1 + 0.3 * k), { rot: Math.sin(u * 14) * 0.2 * (1 - u), alpha: u > 0.8 ? (1 - u) * 5 : 1 });
      return;
    }
    const swing = Math.sin(u * (f.how === Gone.Wet ? 5 : 11));
    this.add(ref, f.x + 0.3 + swing * 0.3, f.y - 0.08, f.z * (1 - u) + 5, ref.w, ref.h * (1 - u * 0.25), { rot: swing * 0.8, alpha: u > 0.75 ? (1 - u) * 4 : 1 });
  }

  /** Out of a gap, sleeves first. */
  private ran(now: number): void {
    const g = this.sigh;
    if (!g) return;
    const sec = this.l.host.clockSec(now) - g.at, gap = this.l.sprite(GAP);
    const open = (from: number, to: number): number => ease(Math.max(0, Math.min(1, (sec - from) * 3.2, (to - sec) * 3.2)));
    const wide = g.id ? Math.max(open(0, COMES_SEC + 1.1), open(SIGH_SEC - 0.7, SIGH_SEC + 0.2)) : open(0, SIGH_SEC);
    if (gap && wide > 0.02) this.add(gap, g.x, g.y + 0.06, 26, gap.w * wide, gap.h * (0.3 + 0.7 * wide));
    if (now < this.spoken.until) this.l.words(this.spoken.text, g.x, g.y, 54);
    if (sec < COMES_SEC) return;
    const arms = ease(Math.max(0, Math.min(1, (sec - CALLS_SEC + 0.45) * 3.4, (COUNTS_SEC + 0.35 - sec) * 3.4)));
    const busy = g.birds.some((b) => b.home && sec - b.t - BIRD_SEC < 0.12) ? 1.5 : 0;
    if (arms > 0) for (const s of [-1, 1] as const) {
      const ref = this.sleeve(s);
      this.add(ref, g.x + s * (0.12 + arms * 0.32), g.y - 0.05, (g.id ? 10 : 22) + busy, ref.w * arms, ref.h);
    }
    // She lets her head hang while she sighs, and does it properly before she goes
    const low = sec < CALLS_SEC - 0.5 ? (sec > COMES_SEC + 0.45 && sec < COMES_SEC + 1.25 ? 1 : 0) : sec > SIGH_SEC - 1.5 && sec < SIGH_SEC - 0.75 ? 2 : 0;
    if (g.id && low !== this.nod) {
      this.nod = low;
      if (low) this.posed.set(g.id, { what: "bow", at: now - (low === 1 ? 700 : 0) });
    }
    if (g.id && low === 1) {
      const u = (sec - COMES_SEC - 0.45) / 0.8;
      this.add(this.puff(), g.x + 0.3 + u * 0.4, g.y - 0.06, 17 - u * 3, 10 + u * 5, 8 + u * 4, { alpha: 1 - u * 0.7 });
    }
    for (const [i, b] of g.birds.entries()) {
      const u = (sec - b.t) / BIRD_SEC;
      if (b.home || u >= 1) continue;
      const wait = u < 0, k = Math.max(0, u), e = k * k * (3 - 2 * k), side = i % 2 ? 1 : -1;
      if (wait) {
        this.add(stripRef(b.s, 0, true), b.x, b.y - 0.04, 58 + Math.sin(now * 0.05 + i) * 1.4, STRIP_W + 8, STRIP_H);
        continue;
      }
      const bx = b.x + (g.x + side * 0.45 - b.x) * e + Math.sin(k * Math.PI) * side * 1.3, by = b.y + (g.y - b.y) * e, z = 58 + Math.sin(k * Math.PI) * 44 - e * 46;
      const w = k > 0.82 ? 1 - (k - 0.82) * 4 : 1;
      const ref = this.bird(((Math.floor(now / 85) + i) % 2) as 0 | 1, g.x + side * 0.45 < b.x);
      this.add(ref, bx, Math.min(by, g.y) - 0.08, z, ref.w * w, ref.h * w);
    }
  }

  private nod = 0;
}

const ROUND: readonly Dir[] = [Dir.Down, Dir.Left, Dir.Up, Dir.Right];
