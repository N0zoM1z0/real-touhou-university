/** And then there were none (`nobody.ts`, rules in `shared/nobody.ts`): the cake, the dark, and the pictures. */
import { CELLAR } from "../shared/mansion";
import { ARM, BIG_FRAME, CAKE, CAKE_REACH, DARK_SEC, FRAME_Y, FRAMES, guestAt, GUESTS, None } from "../shared/nobody";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import { mood } from "./interiorart/mood";
import { maid, MAID_H, MAID_W } from "./maid_art";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** Hung on the wall, and where that is on the screen: `py` down from the top of the room. */
const WALL_Y = 11.6;
const footOf = (y: number): number => (15.5 - y) * 32 + 14;
const zAt = (py: number, y = WALL_Y): number => footOf(y) - py;
const ARM_MS = 700;
/** The one nobody asked. */
const STRANGER = "characters/koishi.png";

const COUNT = ["Weren't there more of us?", "I was holding somebody's hand. I'm still holding a *glove*.", "Has anybody seen… oh. Who was I going to say?", "That picture is new.", "I don't like this game. How do we win?"];
const HERS = ["Somebody's missing! I didn't do it. This time.", "One, two… I had more fingers than this.", "Don't look at the pictures. They don't like it.", "It's a good game! Everybody stays *still*!"];

interface Figure {
  guest: number;
  sheet: string;
}

export class NobodyView implements Part {
  readonly room = CELLAR;
  readonly kinds = ["none"] as const;
  private readonly framed = new Map<number, { id: number; who: Figure }>();
  private group: Figure[] = [];
  private playing = false;
  private darkAt = -Infinity;
  /** What will be different when the candles are back. */
  private then: (() => void) | null = null;
  private arm: { frame: number; x: number; y: number; at: number } | null = null;
  private said: { guest: number; text: string; until: number } | null = null;
  private hungAt = 0;
  private n = 0;
  private snuffed = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.fresh();
    mood.dark = 0;
    mood.eyes.length = 0;
  }

  private fresh(): void {
    this.framed.clear();
    this.group = [];
    this.playing = false;
    this.darkAt = -Infinity;
    this.then = this.arm = this.said = null;
  }

  private figure(ev: ToyEvent): Figure {
    const { host } = this.kit.l;
    return { guest: ev.id ? -1 : (ev.tx ?? 0), sheet: host.skins[ev.skin % Math.max(1, host.skins.length)]?.sprite ?? "characters/player.png" };
  }

  private mine(): number {
    for (const [k, f] of this.framed) if (f.id === 0 && f.who.guest < 0) return k;
    return -1;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const to = ev.to ?? 0;
    switch (ev.a) {
      case None.Fresh:
        return this.fresh();
      case None.Start: {
        this.playing = true;
        this.group = [];
        if ((ev.at ?? 0) - host.clockSec(now) < 3) return;
        playSfx("shutter");
        const her = this.kit.resident("flandre");
        this.kit.says(her, "Everybody counted? No? *I'll* count.", now, 4200);
        return host.toast("You blow. The candles lean over, and think about it. Count who is here.", 4200);
      }
      case None.Dark: {
        const who = this.figure(ev);
        this.darkAt = ev.at ?? 0;
        this.then = () => {
          this.framed.set(to, { id: who.guest < 0 ? id : -1, who });
          if (id === 0 && who.guest < 0) this.taken(now);
          this.remark(performance.now());
        };
        return;
      }
      case None.Hung:
        this.playing = true;
        this.framed.set(to, { id: ev.id ? id : -1, who: this.figure(ev) });
        return;
      case None.Out:
        this.framed.delete(to);
        l.hop(id, now);
        if (id === 0) host.toast("You climb down. There is a little varnish on you.", 2600);
        return;
      case None.Reach: {
        const guest = ev.tx ?? -1, id2 = ev.ty === host.myId() ? 0 : (ev.ty ?? 0), out = this.framed.get(to);
        const p = guest >= 0 ? guestAt(guest, host.clockSec(now)) : l.where(id2);
        this.arm = { frame: to, x: p?.x ?? FRAMES[to]!, y: p?.y ?? FRAME_Y, at: now };
        const sheet = guest >= 0 ? "" : this.kit.sheet(id2);
        this.framed.set(to, { id: guest >= 0 ? -1 : id2, who: { guest, sheet } });
        playSfx("boing");
        l.hop(id, now);
        if (out?.id === 0) host.toast(guest >= 0 ? "You have her by the apron. Up she goes, and down you come." : `Up goes ${host.nameOf(ev.ty ?? 0) ?? "somebody"}, and down you come.`, 3600);
        if (guest < 0 && id2 === 0) {
          this.taken(now);
          host.toast("An arm comes out of the picture, and it has your collar.", 3600);
        }
        return;
      }
      case None.End: {
        this.darkAt = ev.at ?? 0;
        const last = ev.id ? (id === 0 ? "you" : (host.nameOf(ev.id) ?? "somebody")) : (ev.tx ?? -1) >= 0 ? "one small maid" : "";
        this.then = () => {
          this.playing = false;
          this.framed.clear();
          if (last) host.toast(`And then there was ${last}. The candles come back, and everybody is here. There is a new picture over the cake. Count the people in it.`, 7000);
        };
        return;
      }
      case None.Group: {
        const who = this.figure(ev);
        if (to === 0) this.group = [];
        this.group[to] = who;
      }
    }
  }

  private taken(now: number): void {
    const { host } = this.kit.l;
    this.hungAt = now;
    host.settle();
    host.note("framed");
    this.kit.once("framed", "In the dark, somebody takes your hand. When the candles come back you are hanging on the wall, and it is a good likeness.", 6200);
  }

  private remark(now: number): void {
    const her = this.kit.resident("flandre"), left = this.guests();
    if (her && this.n % 2 === 0) this.kit.says(her, HERS[(this.n >> 1) % HERS.length]!, now, 3400);
    else if (left.length) this.said = { guest: left[this.n % left.length]!, text: COUNT[this.n % COUNT.length]!, until: now + 3400 };
    this.n++;
  }

  private guests(): number[] {
    const gone = new Set([...this.framed.values()].map((f) => f.who.guest));
    return Array.from({ length: GUESTS }, (_, k) => k).filter((k) => !gone.has(k));
  }

  /** Somebody close enough to that frame to be sorry. */
  private near(frame: number, now: number): { x: number; y: number } | null {
    const { l } = this.kit;
    const { host } = l;
    const x = FRAMES[frame]!, clock = host.clockSec(now);
    let best: { x: number; y: number } | null = null, d = ARM;
    const look = (p: { x: number; y: number }) => {
      const far = Math.hypot(p.x - x, p.y - FRAME_Y);
      if (far < d) {
        d = far;
        best = { x: p.x, y: p.y };
      }
    };
    const hung = new Set([...this.framed.values()].filter((f) => f.id >= 0).map((f) => f.id));
    if (!hung.has(0)) look(host.me);
    for (const e of host.entities().values()) if (!e.isNpc && !hung.has(e.id)) look(l.where(e.id) ?? e);
    for (const k of this.guests()) look(guestAt(k, clock));
    return best;
  }

  tick(now: number, dt: number): void {
    const { host } = this.kit.l;
    const { me } = host;
    const s = host.clockSec(now) - this.darkAt;
    // They gutter first
    mood.dark = s < -0.35 || s > DARK_SEC + 0.25 ? 0 : s < 0 ? (Math.sin(now * 0.07) > 0 ? 0.55 : 0.1) : s > DARK_SEC ? 1 - (s - DARK_SEC) * 4 : 1;
    if (s >= 0 && s < DARK_SEC && this.snuffed !== this.darkAt) {
      this.snuffed = this.darkAt;
      playSfx("shutter");
    }
    if (this.then && s > 0.25) {
      const go = this.then;
      this.then = null;
      go();
    }
    mood.eyes.length = 0;
    if (mood.dark > 0.5) for (const k of this.framed.keys()) mood.eyes.push((FRAMES[k]! + 0.5) * 32 + this.turn(k, now) * 3, 77);
    if (this.arm && now - this.arm.at > ARM_MS) this.arm = null;
    const k = this.mine();
    if (k < 0) return;
    const dx = FRAMES[k]! - me.x, dy = FRAME_Y - me.y, d = Math.hypot(dx, dy);
    if (d > 0.3 && now - this.hungAt < 2600) host.tug((dx / d) * Math.min(60, d * 34) * dt, (dy / d) * Math.min(60, d * 34) * dt, true);
  }

  footing(): boolean {
    return this.mine() >= 0;
  }

  holds(now: number): boolean {
    const k = this.mine(), { me } = this.kit.l.host;
    return k >= 0 && (now - this.hungAt >= 2600 || Math.hypot(FRAMES[k]! - me.x, FRAME_Y - me.y) <= 0.3);
  }

  hides(id: number): boolean {
    for (const f of this.framed.values()) if (f.id === id) return true;
    return false;
  }

  slip(): string | null {
    if (!this.playing) return null;
    const { host } = this.kit.l;
    let n = this.guests().length + (this.mine() < 0 ? 1 : 0);
    for (const e of host.entities().values()) if (!e.isNpc && !this.hides(e.id)) n++;
    return n === 1 ? "And then there was one" : `And then there were ${["none", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"][n] ?? "a great many"}`;
  }

  act(now: number): Act | null {
    const { host } = this.kit.l;
    const { me } = host;
    const send = (a: None) => () => host.send({ k: "none", x: me.x, y: me.y, a });
    const k = this.mine();
    if (k >= 0) return this.near(k, now) ? { rank: 1, label: "Reach out", run: send(None.Reach) } : { rank: 1, label: "Climb out", run: send(None.Out) };
    if (this.playing || Math.hypot(me.x - CAKE.x, me.y - CAKE.y) > CAKE_REACH) return null;
    return { rank: 5, label: "Blow out the candles", run: send(None.Start) };
  }

  /** Which way that picture is looking just now. */
  private turn(frame: number, now: number): number {
    const p = this.near(frame, now) ?? this.kit.l.host.me;
    const dx = p.x - FRAMES[frame]!;
    return this.framed.get(frame)?.id === 0 ? 0 : dx < -0.9 ? -1 : dx > 0.9 ? 1 : 0;
  }

  private bust(who: Figure, turn: number, rows = 24): SpriteRef | null {
    const dir = turn < 0 ? Dir.Left : turn > 0 ? Dir.Right : Dir.Down;
    if (who.guest < 0) return slice(this.kit.l, who.sheet, dir, 1, 0, rows, 4);
    const m = maid(who.guest * 2 + 1, dir, 0);
    return { ...m, h: m.h * 0.78 };
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const clock = l.host.clockSec(now);
    for (const k of this.guests()) {
      const g = guestAt(k, clock), step = 1 + (Math.floor(now / 170 + k) & 1);
      solids.push({ ref: maid(k * 2 + 1, g.dir, step), x: g.x, y: g.y, z: MAID_H / 2 + Math.abs(Math.sin(now * 0.009 + k)) * 2, w: MAID_W, h: MAID_H, rot: 0 });
      if (this.said?.guest === k && now < this.said.until) l.words(this.said.text, g.x, g.y, 30);
    }
    const hang = (who: Figure, x: number, foot: number, k: number, turn: number, alpha = 1) => {
      const ref = this.bust(who, turn);
      if (!ref) return;
      const w = 24 * k, h = who.guest < 0 ? 24 * k : (24 * k * ref.h) / ref.w;
      solids.push({ ref, x, y: WALL_Y, z: zAt(foot - h / 2), w, h, rot: 0, bare: true, alpha });
    };
    for (const [k, f] of this.framed) {
      const x = FRAMES[k]!;
      hang(f.who, x, 97, 1.5, this.turn(k, now));
      const p = this.near(k, now);
      if (!p || this.arm?.frame === k) continue;
      for (const s of [-1, 1]) solids.push({ ref: this.hand, x: x + (s * 11 + Math.sin(now * 0.008 + s) * 3) / 32, y: WALL_Y - 0.04, z: zAt(101 + Math.sin(now * 0.011 + s * 2) * 4), w: 9, h: 19, rot: (x - p.x) * 0.2, bare: true });
    }
    const all = this.group.filter(Boolean);
    if (all.length && !this.playing) {
      all.forEach((who, i) => {
        const back = i % 2 === 0, n = Math.ceil(all.length / 2), j = i >> 1;
        hang(who, BIG_FRAME + ((j - (n - 1) / 2) * 27 + (back ? 0 : 13)) / 32, back ? 86 : 104, back ? 1.15 : 1.25, 0);
      });
      // Nobody painted her. Nobody remembers who she is
      hang({ guest: -1, sheet: STRANGER }, BIG_FRAME + 57 / 32, 84, 1.05, 0, 0.55 + Math.sin(now * 0.0008) * 0.35);
    }
    if (this.arm) this.reaching(this.arm, now, solids);
  }

  private reaching(a: NonNullable<NobodyView["arm"]>, now: number, solids: Solid[]): void {
    const u = (now - a.at) / ARM_MS, long = Math.sin(Math.min(1, u) * Math.PI);
    const ax = FRAMES[a.frame]! * 32, ay = 88, bx = a.x * 32, by = footOf(a.y) - 20;
    const dx = (bx - ax) * long, dy = (by - ay) * long, y = Math.min(a.y, WALL_Y) - 0.1, h = Math.hypot(dx, dy) + 8;
    solids.push({ ref: this.sleeve, x: (ax + dx / 2) / 32, y, z: zAt(ay + dy / 2, y), w: 11, h, rot: -Math.atan2(dx, dy), bare: true });
  }

  private get hand(): SpriteRef {
    return this.kit.ref("hand", 9, 19, (box) => {
      box(1, 0, 7, 12, "#24110f");
      box(2, 0, 5, 11, "#6d1b2f");
      box(1, 10, 7, 3, "#fff4f0");
      box(2, 13, 5, 4, "#fbe0cc");
      for (const x of [1, 4, 7]) box(x, 15, 1, 4, "#e9b9a0");
    });
  }
  private get sleeve(): SpriteRef {
    return this.kit.ref("sleeve", 11, 64, (box) => {
      box(1, 0, 9, 54, "#24110f");
      box(2, 0, 7, 53, "#6d1b2f");
      box(3, 0, 2, 53, "#a8354a");
      box(1, 50, 9, 5, "#fff4f0");
      box(2, 55, 7, 6, "#fbe0cc");
      for (const x of [0, 3, 6, 9]) box(x, 58, 2, 6, "#e9b9a0");
    });
  }
}
