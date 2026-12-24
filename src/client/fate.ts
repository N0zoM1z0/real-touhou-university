/** In ten seconds you will fall over (`fate.ts`, rules in `shared/fate.ts`): the chandelier, the rug and the armour. */
import { Doom, How, MARCH_SEC, MARCH_TILES, SUIT_REACH, SUITS, TEA, TEA_REACH } from "../shared/fate";
import { DINING, HALL, SALON } from "../shared/mansion";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import { armour, chandelier } from "./interiorart/mansion";
import { type Act, type Kit, Nudge, type Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const FALL_SEC = 2.7;
/** From the ceiling, in pixels and seconds. */
const HIGH = 230;
const DROP_SEC = 0.3;
const LOOM_SEC = 5;
const STAYS_SEC = 3.2;
/** Until somebody has put it back together. */
const MEND_MS = 6500;

const SAID: Readonly<Record<How, string>> = {
  [How.Chandelier]: "You stood perfectly still. That was what it had been waiting for.",
  [How.Rug]: "And there is the rug.",
  [How.Armour]: "The armour had somewhere to be, and it was the floor.",
  [How.Flat]: "You were flat already. Fate accepts this, on a technicality.",
  [How.Bat]: "One of you falls over. The other eight look away.",
  [How.Too]: "That was somebody else's fate. There was room for two.",
};
const AFTER = ["As foreseen.", "I did tell you. I was quite *clear*.", "Ten seconds. I am never late.", "They always look so surprised."];

interface Fall {
  at: number;
  how: How;
  x: number;
  y: number;
  way: number;
  thud: boolean;
}

interface Crown {
  x: number;
  y: number;
  at: number;
  down: boolean;
}

export class FateView implements Part {
  readonly room = null;
  readonly kinds = ["doom"] as const;
  private readonly told = new Map<number, number>();
  private readonly falls = new Map<number, Fall>();
  private readonly crowns = new Map<number, Crown>();
  private readonly suits = new Map<number, number>();
  private readonly marches = new Map<number, number>();
  private readonly mending = [0, 0, 0, 0];
  private readonly rattled = [0, 0, 0, 0];
  private readonly nudge = new Nudge();
  private squeakAt = 0;
  private n = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.told.clear();
    this.falls.clear();
    this.crowns.clear();
    this.suits.clear();
    this.marches.clear();
    this.nudge.stop();
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const to = ev.to ?? 0, at = ev.at ?? 0, clock = host.clockSec(now);
    switch (ev.a) {
      case Doom.Fresh:
        this.suits.clear();
        this.marches.clear();
        return;
      case Doom.Told: {
        const again = this.told.has(id);
        this.told.set(id, at);
        this.crowns.delete(id);
        if (again || id !== 0) return;
        if (at - clock < 9) return host.toast("It has waited for you.", 3000);
        const her = this.kit.resident("remilia");
        if (her) this.kit.says(her, "In ten seconds, you will fall over.", now, 4200);
        host.toast(her ? "She says it as one might mention the weather. You could always not." : "The leaves have settled into a small picture of you, lying down. Underneath it says: ten seconds.", 5200);
        return;
      }
      case Doom.Fell: {
        this.told.delete(id);
        this.marches.delete(id);
        const how = to as How, dir = id === 0 ? host.me.dir : (host.entities().get(id)?.dir ?? Dir.Down);
        if (clock - at > FALL_SEC) return;
        this.falls.set(id, { at, how, x: ev.x, y: ev.y, way: dir === Dir.Left ? -1 : 1, thud: false });
        if (how === How.Armour || how === How.Too) this.crowns.delete(id);
        if (id !== 0) return;
        host.settle();
        host.note("fate");
        if (how === How.Rug) host.toast("It missed! You have got away with it. You have beaten fate.", 1500);
        return;
      }
      case Doom.In:
        this.suits.set(id, to);
        playSfx("step");
        if (id !== 0) return;
        host.settle();
        return this.kit.once("suit", "You close the visor. Nobody will think of looking in here. It smells of duster.", 4600);
      case Doom.Out:
        this.suits.delete(id);
        this.marches.delete(id);
        if (!this.falls.has(id)) l.hop(id, now);
        return;
      case Doom.March:
        this.marches.set(id, at);
        this.told.set(id, at);
        this.crowns.delete(id);
        if (id === 0) host.toast("The armour has remembered something it had to do.", 3000);
        return;
      case Doom.Knock:
        this.rattled[to] = now;
        playSfx("coin");
        for (const [who, suit] of this.suits) if (suit === to && who === 0) host.toast("Somebody has knocked. You are armour. You say nothing.", 2600);
    }
  }

  tick(now: number, dt: number): void {
    const { l } = this.kit;
    const { host } = l;
    const { me } = host;
    const clock = host.clockSec(now);
    this.nudge.tick(host, now);
    for (const [id, at] of this.told) {
      const p = l.where(id), left = at - clock;
      if (!p || left > LOOM_SEC || this.suits.has(id)) continue;
      let c = this.crowns.get(id);
      if (!c) this.crowns.set(id, (c = { x: p.x, y: p.y, at, down: false }));
      // It follows on its rail, and is not quick
      const k = Math.min(1, dt * 2.4);
      if (left > DROP_SEC) {
        c.x += (p.x - c.x) * k;
        c.y += (p.y - c.y) * k;
        if (now - this.squeakAt > 900 && id === 0) {
          this.squeakAt = now;
          playSfx("step", 0.5);
        }
      }
      if (id === 0 && host.room() !== HALL && host.room() !== DINING && host.room() !== SALON) this.kit.once("crown", "There has never been a chandelier in this room. There is one now.", 4200);
    }
    for (const [id, c] of this.crowns) {
      if (clock > c.at + STAYS_SEC + 1.2) this.crowns.delete(id);
      else if (!c.down && clock >= c.at) {
        c.down = true;
        if (Math.hypot(c.x - me.x, c.y - me.y) > 14) continue;
        playSfx("headbutt");
        playSfx("coin", 0.7);
        host.shake(6, 320);
      }
    }
    for (const [id, f] of this.falls) {
      const s = clock - f.at;
      if (s > FALL_SEC) {
        this.falls.delete(id);
        l.hop(id, now);
      } else if (s >= 0 && !f.thud) {
        f.thud = true;
        this.thud(id, f, now);
      }
    }
    if (this.suits.size) for (const [id, at] of this.marches) {
      if (id !== 0) continue;
      const suit = this.suits.get(0);
      if (suit === undefined) continue;
      const t = this.marchAt(suit, at, clock), dx = t.x - me.x, dy = t.y - me.y, d = Math.hypot(dx, dy);
      if (d > 0.12) host.tug((dx / d) * Math.min(60, d * 34) * dt, (dy / d) * Math.min(60, d * 34) * dt, true);
    }
  }

  private marchAt(suit: number, at: number, clock: number): { x: number; y: number; u: number } {
    const p = SUITS[suit]!, u = Math.max(0, Math.min(1, 1 - (at - clock) / MARCH_SEC));
    return { x: p.x, y: p.y - 1 - u * MARCH_TILES, u };
  }

  private thud(id: number, f: Fall, now: number): void {
    const { host } = this.kit.l;
    const near = Math.hypot(f.x - host.me.x, f.y - host.me.y) < 12;
    if (f.how === How.Armour) {
      let suit = 0;
      for (const [k, p] of SUITS.entries()) if (Math.abs(p.x - f.x) < Math.abs(SUITS[suit]!.x - f.x)) suit = k;
      this.mending[suit] = now + MEND_MS;
      this.scatter(f, now);
      if (near) playSfx("coin");
    } else if (f.how === How.Rug) {
      this.pull(id, f, now);
      if (id === 0) this.nudge.give(host.me.dir === Dir.Left ? -8 : host.me.dir === Dir.Right ? 8 : 0, host.me.dir === Dir.Up ? 8 : host.me.dir === Dir.Down ? -8 : 0, now, 620);
    }
    if (near) playSfx("headbutt");
    if (id === 0) {
      host.shake(5, 260);
      host.toast(SAID[f.how], 4200);
    }
    const her = this.kit.resident("remilia");
    if (her && near) setTimeout(() => this.kit.says(her, AFTER[this.n++ % AFTER.length]!, performance.now(), 3200), 900);
  }

  /** Out from under them, backwards. */
  private pull(id: number, f: Fall, now: number): void {
    const { l } = this.kit;
    const p = l.where(id) ?? f, { rug } = this;
    f.x = p.x;
    f.y = p.y;
    this.kit.l.addFx(900, now, (u, s, put) => put(rug, p.x - f.way * Math.min(3.4, s * 7), p.y - 0.1, 4 + Math.abs(Math.sin(s * 14)) * 7, 74, 15, Math.sin(s * 14) * 0.14, u > 0.8 ? (1 - u) * 5 : 1));
  }

  private scatter(f: Fall, now: number): void {
    const { bits } = this;
    this.kit.l.addFx(2600, now, (u, s, put) => {
      bits.forEach((b, i) => {
        const v = Math.min(1, s / (0.4 + (i % 3) * 0.14)), a = (i / bits.length) * 6.28;
        put(b, f.x + Math.cos(a) * v * 1.7, f.y + Math.sin(a) * v * 1.1, 6 + Math.sin(v * Math.PI) * 34, b.w, b.h, v < 1 ? s * 11 + i : i, u > 0.85 ? (1 - u) * 6.6 : 1);
      });
    });
  }

  footing(): boolean {
    return this.nudge.on || (this.marches.has(0) && this.suits.has(0));
  }

  holds(now: number): boolean {
    if (this.suits.has(0)) return !this.marches.has(0);
    const f = this.falls.get(0);
    if (!f || f.how === How.Flat || f.how === How.Bat) return false;
    const s = this.kit.l.host.clockSec(now) - f.at;
    // Not while the rug still has the say
    return s > (f.how === How.Rug ? 0.66 : 0) && s < FALL_SEC - 0.5;
  }

  hides(id: number): boolean {
    if (this.suits.has(id)) return true;
    const f = this.falls.get(id);
    return f !== undefined && f.how !== How.Flat && f.how !== How.Bat && this.kit.l.host.clockSec(performance.now()) >= f.at;
  }

  slip(now: number): string | null {
    const at = this.told.get(0);
    if (at === undefined) return null;
    const left = Math.ceil(at - this.kit.l.host.clockSec(now));
    return left > 0 ? `You will fall over in ${left}` : null;
  }

  act(): Act | null {
    const { host } = this.kit.l;
    const { me } = host;
    if (host.room() !== SALON) return null;
    const send = (a: Doom, to = 0) => () => host.send({ k: "doom", x: me.x, y: me.y, a, to });
    if (this.suits.has(0)) return this.marches.has(0) ? null : { rank: 1, label: "Open the visor", run: send(Doom.Out) };
    for (const [k, p] of SUITS.entries()) {
      if (Math.hypot(me.x - p.x, me.y - p.y) > SUIT_REACH || this.mending[k]! > performance.now()) continue;
      return [...this.suits.values()].includes(k) ? { rank: 5, label: "Knock on it", run: send(Doom.Knock, k) } : { rank: 5, label: "Hide in the armour", run: send(Doom.In, k) };
    }
    if (this.told.has(0) || Math.hypot(me.x - TEA.x, me.y - TEA.y) > TEA_REACH) return null;
    return { rank: 6, label: this.kit.resident("remilia") ? "Ask for your fortune" : "Read the tea leaves", run: send(Doom.Told) };
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const clock = l.host.clockSec(now);
    if (l.host.room() === SALON) this.armoury(clock, now, solids);
    for (const [id, f] of this.falls) if (clock >= f.at) this.fallen(id, f, clock - f.at, now, solids);
    for (const c of this.crowns.values()) this.crown(c, clock, now, solids);
  }

  private armoury(clock: number, now: number, solids: Solid[]): void {
    const who = new Map([...this.suits].map(([id, k]) => [k, id]));
    SUITS.forEach((p, k) => {
      if (this.mending[k]! > now) return;
      const id = who.get(k), at = id === undefined ? undefined : this.marches.get(id), rattle = now - this.rattled[k]! < 400 ? Math.sin(now * 0.09) * 0.05 : 0;
      const m = at === undefined ? { x: p.x, y: p.y, u: 0 } : this.marchAt(k, at, clock);
      const off = at !== undefined && m.u > 0;
      const rot = rattle + (off ? Math.sin(now * 0.013) * 0.14 : 0), z = 32 + (off ? Math.abs(Math.sin(now * 0.013)) * 5 : 6);
      const y = off ? m.y : p.y;
      solids.push({ ref: this.suit(k), x: m.x, y, z, w: 34, h: 64, rot });
      if (id === undefined) return;
      const look = Math.round(Math.sin(now * 0.0017 + k) * 2);
      if (now % 3400 > 140) solids.push({ ref: this.eyes, x: m.x + (look + Math.sin(rot) * 18) / 32, y: y - 0.02, z: z + 17, w: 9, h: 3, rot, bare: true });
    });
  }

  private fallen(id: number, f: Fall, s: number, now: number, solids: Solid[]): void {
    if (f.how === How.Flat || f.how === How.Bat) return;
    const { l } = this.kit;
    const p = l.where(id) ?? f, k = l.sizeOf(id, now) || 1;
    const body = slice(l, this.kit.sheet(id), Dir.Down, 1);
    if (!body) return;
    const fly = f.how === How.Rug ? 0.62 : 0.16, u = Math.min(1, s / fly);
    const rot = f.way * (Math.PI / 2) * (f.how === How.Rug ? u * 5 : u);
    const z = f.how === How.Rug ? 16 + Math.sin(u * Math.PI) * 46 - u * 7 : 16 - u * 7;
    solids.push({ ref: body, x: p.x, y: p.y, z: z * k, w: 32 * k, h: 32 * k * (u < 1 ? 1 : 0.94), rot });
    if (u < 1) return;
    for (let i = 0; i < 4; i++) {
      const a = now * 0.005 + (i / 4) * Math.PI * 2;
      solids.push({ ref: this.star, x: p.x + ((f.way * 13 + Math.cos(a) * 13) * k) / 32, y: p.y - Math.sin(a) * 0.05 - 0.02, z: (22 + Math.sin(a) * 4) * k, w: 7 * k, h: 7 * k, rot: a, bare: true });
    }
  }

  private crown(c: Crown, clock: number, now: number, solids: Solid[]): void {
    const left = c.at - clock, s = -left;
    const near = Math.max(0, Math.min(1, 1 - left / LOOM_SEC));
    const up = Math.max(0, s - STAYS_SEC) / 1.2;
    const z = left > DROP_SEC ? HIGH - near * 40 : left > 0 ? 190 * (left / DROP_SEC) ** 0.6 + 30 : 30 + (s < 0.3 ? Math.abs(Math.sin(s * 18)) * 9 * (1 - s / 0.3) : 0) + up * up * HIGH;
    const rot = left > 0 ? Math.sin(now * 0.004) * 0.1 : up ? 0 : 0.07;
    solids.push({ ref: this.shadow, x: c.x, y: c.y, z: 0, w: 40 + near * 84, h: 14 + near * 30, rot: 0, flat: true, bare: true, alpha: up ? 0.4 * (1 - up) : 0.15 + near * 0.35 });
    solids.push({ ref: this.lustre, x: c.x, y: c.y - 0.06, z: z + 22, w: 135, h: 77, rot, bare: true, alpha: up ? Math.max(0, 1 - up) : left > 0 ? Math.min(1, near * 4) : 1 });
  }

  // ── Pictures ──

  private readonly suitRefs: SpriteRef[] = [];
  private suit(k: number): SpriteRef {
    // Without what it stands on
    return (this.suitRefs[k] ??= { img: armour(k), sx: 0, sy: 0, w: 34, h: 64 });
  }
  private lustreRef: SpriteRef | null = null;
  private get lustre(): SpriteRef {
    return (this.lustreRef ??= { img: chandelier(), sx: 0, sy: 0, w: 168, h: 96 });
  }
  private get shadow(): SpriteRef {
    return this.kit.ref("gloom", 62, 22, (box) => {
      for (let y = 0; y < 22; y++) {
        const half = Math.sqrt(Math.max(0, 1 - ((y - 10.5) / 11) ** 2)) * 31;
        box(31 - half, y, half * 2, 1, "#0a0208");
      }
    });
  }
  private get eyes(): SpriteRef {
    return this.kit.ref("visor", 9, 3, (box) => {
      box(0, 0, 3, 3, "#ffffff");
      box(6, 0, 3, 3, "#ffffff");
      box(1, 1, 1, 1, "#1c0c14");
      box(7, 1, 1, 1, "#1c0c14");
    });
  }
  private get star(): SpriteRef {
    return this.kit.ref("dizzy", 7, 7, (box) => {
      box(3, 0, 1, 7, "#fff0b8");
      box(0, 3, 7, 1, "#fff0b8");
      box(2, 2, 3, 3, "#f5cf6e");
    });
  }
  private get rug(): SpriteRef {
    return this.kit.ref("rug", 74, 15, (box) => {
      box(0, 0, 74, 15, "#5a0f20");
      box(1, 1, 72, 13, "#a02238");
      box(4, 3, 66, 9, "#d59d3a");
      box(6, 4, 62, 7, "#8c1a2e");
      for (let x = 10; x < 64; x += 9) box(x, 6, 4, 3, "#f5cf6e");
      for (const x of [0, 73]) for (let y = 0; y < 15; y += 2) box(x, y, 1, 1, "#fff0b8");
    });
  }
  private get bits(): SpriteRef[] {
    const whole = this.suit(1), part = (sx: number, sy: number, w: number, h: number): SpriteRef => ({ img: whole.img, sx, sy, w, h });
    return [part(8, 0, 18, 23), part(7, 23, 21, 22), part(9, 44, 9, 20), part(17, 44, 9, 20), part(2, 22, 8, 24), part(24, 22, 8, 24)];
  }
}
