/** The morning after the party in the shrine (`shared/dishes.ts`): plates, a tub, a broom, and the guests. */
import { BROOM_REACH, Dish, invited, Is, MOST_DISHES, PILE_REACH, PILES, TUB } from "../shared/dishes";
import { Dir } from "../shared/protocol";
import { HALL } from "../shared/shrine";
import type { ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** Whoever does not live on the campus does not have to be anywhere in the morning. */
const PEOPLE = [
  { sheet: "characters/suika.png", name: "Suika", wakes: "Is it morning? Then it is the NEXT party." },
  { sheet: "characters/murasa.png", name: "Murasa", wakes: "Who is steering? …Cheers." },
  { sheet: "characters/okuu.png", name: "Okuu", wakes: "Did I drink the sun again?" },
  { sheet: "characters/yuuma.png", name: "Yuuma", wakes: "Is anybody going to eat that plate?" },
  { sheet: "characters/saki.png", name: "Saki", wakes: "I was NOT asleep. I was winning." },
  { sheet: "characters/tenshi.png", name: "Tenshi", wakes: "At last! In heaven nobody ever drops anything." },
  { sheet: "characters/seija.png", name: "Seija", wakes: "I hate parties. Another!" },
  { sheet: "characters/orin.png", name: "Orin", wakes: "Is anybody dead? No? Then pour." },
  { sheet: "characters/komachi.png", name: "Komachi", wakes: "Five more minutes. And one more cup." },
  { sheet: "characters/parsee.png", name: "Parsee", wakes: "You were all having fun without me. In front of me." },
] as const;
const CRASH = ["It was like that!", "That was only one plate. Sixteen times.", "Shh. SHH.", "…Nobody heard that."];

interface Lying {
  x: number;
  y: number;
  /** As told. */
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  is: Is;
  at: number;
  rot: number;
}

interface Stack {
  n: number;
  wobble: number;
  seen: number;
}

export class DishesView implements Part {
  readonly room = HALL;
  readonly kinds = ["dishes"] as const;
  private morning = false;
  private piles: number[] = PILES.map(() => 0);
  private tub = 0;
  private broken = 0;
  private readonly guests: Lying[] = [];
  private readonly hands = new Map<number, Stack>();
  private who: number[] = [];
  private pressedAt = 0;
  private n = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.morning = false;
    this.guests.length = 0;
    this.hands.clear();
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit, { host } = l, n = ev.to ?? 0;
    switch (ev.a) {
      case Dish.Count:
        this.morning = true;
        this.piles = PILES.map((_, i) => (n >> (i * 5)) & 31);
        this.tub = ev.tx ?? 0;
        this.broken = ev.ty ?? 0;
        return;
      case Dish.Guest:
        return this.guest(n, ev, now);
      case Dish.Pose: {
        const h = this.hands.get(id);
        if (n === 0) return void this.hands.delete(id);
        if (!h || n > h.n) playSfx("step");
        if (h) Object.assign(h, { n, wobble: ev.tx ?? 0 });
        else this.hands.set(id, { n, wobble: ev.tx ?? 0, seen: 0 });
        return;
      }
      case Dish.Tub:
        this.hands.delete(id);
        playSfx("splash");
        this.drops(ev.x, ev.y, now);
        if (id === 0) {
          host.note("dishes");
          this.kit.once("dishes-tub", "In they go. Somebody will wash them. Not today.", 3600);
        }
        return;
      case Dish.Crash: {
        const at = l.where(id) ?? ev;
        this.hands.delete(id);
        playSfx("crunch");
        host.shake(id === 0 ? 7 : 4, 320);
        this.shards(at.x, at.y, n, now);
        if (id !== 0) return;
        host.say(CRASH[this.n++ % CRASH.length]!, 2400);
        host.toast(`${n} dishes, in rather more pieces. Whoever that wakes will want a drink, and a clean plate.`, 4600);
        return;
      }
      case Dish.Shove: {
        const at = l.where(id) ?? ev, g = this.guests[n];
        playSfx("land");
        if (g) this.sweeps(at.x, at.y, Math.atan2(g.y - at.y, g.x - at.x), now);
        if (id === 0) host.note("dishes");
        return;
      }
      case Dish.Over:
        this.morning = false;
        this.hands.clear();
        this.guests.length = 0;
        if (n === 1) {
          playSfx("gong");
          return host.toast(`The hall is clean. ${this.broken ? `${this.broken} dishes will not be missed.` : "Not one dish is broken, which nobody will believe."} Reimu will think that it cleans itself. She has always thought so.`, 7000);
        }
        return host.toast("Too late. She is coming, with the broom. Everybody has remembered that they have to be somewhere.", 5200);
    }
  }

  private guest(i: number, ev: ToyEvent, now: number): void {
    const { host } = this.kit.l, is = (ev.at ?? 0) as Is;
    if (!this.who.length || i === 0) this.who = invited(host.day(), PEOPLE.length);
    const g = (this.guests[i] ??= { x: ev.x, y: ev.y, tx: ev.x, ty: ev.y, vx: 0, vy: 0, is, at: now, rot: i % 2 ? 1.4 : -1.5 });
    const was = g.is;
    Object.assign(g, { tx: ev.x, ty: ev.y, vx: ev.tx ?? 0, vy: ev.ty ?? 0, is, at: now });
    if (is === was) return;
    const p = PEOPLE[this.who[i]!]!;
    if (is === Is.Out) {
      playSfx("gap");
      host.toast(`${p.name} is out in the sun, and has not noticed. ${this.inside === 0 ? "That was the last of them." : `${this.inside} to go.`}`, 3200);
    } else if (is === Is.Awake) playSfx("talk");
  }

  private get inside(): number {
    return this.guests.filter((g) => g.is !== Is.Out).length;
  }

  private send(a: Dish, to = 0): void {
    const { host } = this.kit.l;
    host.send({ k: "dishes", x: host.me.x, y: host.me.y, a, to });
  }

  tick(now: number, dt: number): void {
    if (!this.morning) return;
    if (this.kit.l.host.room() === HALL) this.kit.once("dishes", "There was a party last night. The dishes go into the tub, the guests go out of the door, and nobody is to wake them. There is a broom. X.", 8000);
    const k = 1 - Math.exp(-dt * 12);
    for (const g of this.guests) {
      const age = Math.min(0.3, (now - g.at) / 1000);
      g.x += g.vx * dt + (g.tx + g.vx * age - g.x) * k;
      g.y += g.vy * dt + (g.ty + g.vy * age - g.y) * k;
      g.rot += Math.hypot(g.vx, g.vy) * dt * (g.vx < 0 ? -1.3 : 1.3);
    }
    for (const h of this.hands.values()) h.seen += (h.wobble - h.seen) * (1 - Math.exp(-dt * 8));
  }

  private nearest(): number {
    const { me } = this.kit.l.host;
    let best = -1, least: number = BROOM_REACH;
    this.guests.forEach((g, i) => {
      const d = Math.hypot(g.x - me.x, g.y - me.y);
      if (g.is === Is.Asleep && d < least) [best, least] = [i, d];
    });
    return best;
  }

  act(): Act | null {
    if (!this.morning) return null;
    const { me } = this.kit.l.host, mine = this.hands.get(0)?.n ?? 0;
    const press = (a: Dish, to?: number) => (at: number) => {
      if (at - this.pressedAt < 240) return;
      this.pressedAt = at;
      this.send(a, to);
    };
    const pile = PILES.findIndex((p, i) => this.piles[i]! > 0 && Math.hypot(p.x - me.x, p.y - me.y) < PILE_REACH);
    if (pile >= 0 && mine < MOST_DISHES) return { rank: 4, label: mine ? "A few more" : "Take some dishes", run: press(Dish.Take) };
    if (mine) return null;
    const g = this.nearest();
    return g >= 0 ? { rank: 4, label: "Sweep them out", run: press(Dish.Shove, g) } : null;
  }

  quit(): boolean {
    if (!this.hands.has(0)) return false;
    this.send(Dish.Down);
    return true;
  }

  slip(): string | null {
    if (!this.morning) return null;
    const left = this.piles.reduce((a, b) => a + b, 0), h = this.hands.get(0);
    if (h) return `${h.n} dishes · ${h.wobble > 0.7 ? "STAND STILL" : h.wobble > 0.35 ? "They are swaying: stand still for a moment" : "To the tub, by the door"}`;
    return `${left ? `${left} dirty dishes${this.tub ? `, ${this.tub} in the tub` : ""}` : "No more dishes"} · ${this.inside ? `${this.inside} asleep on the floor` : "Nobody left on the floor"}${this.broken ? ` · ${this.broken} in pieces` : ""}`;
  }

  // ── Pictures ──

  /** One plate from the side, of three kinds. */
  private plate(kind: number): SpriteRef {
    return this.kit.ref(`plate${kind}`, 20, 5, (box) => {
      const [rim, body] = ([["#ffffff", "#d9d2c0"], ["#7fa7d8", "#efe9da"], ["#d2373c", "#e9e0cd"]] as const)[kind]!;
      box(0, 0, 20, 3, "#3a2a20");
      box(4, 3, 12, 2, "#3a2a20");
      box(1, 0, 18, 1, rim);
      box(1, 1, 18, 1, body);
      box(5, 2, 10, 2, body);
    });
  }

  private get shard(): SpriteRef {
    return this.kit.ref("shard", 6, 5, (box) => {
      box(0, 1, 5, 3, "#3a2a20");
      box(1, 0, 4, 4, "#ffffff");
    });
  }

  private get drop(): SpriteRef {
    return this.kit.ref("drop", 4, 4, (box) => box(0, 0, 4, 4, "#bfe6fb"));
  }

  private get broom(): SpriteRef {
    return this.kit.ref("broom", 34, 14, (box) => {
      box(0, 5, 22, 4, "#4a2c1a");
      box(1, 6, 20, 1, "#b07a48");
      box(20, 2, 4, 10, "#c62f35");
      box(23, 0, 11, 14, "#8a6a2c");
      for (let y = 1; y < 13; y += 3) box(24, y, 10, 1, "#e2c478");
    });
  }

  private get basin(): SpriteRef {
    return this.kit.ref("basin", 56, 30, (box) => {
      box(0, 4, 56, 22, "#3a2214");
      box(3, 26, 50, 4, "#3a2214");
      box(2, 9, 52, 16, "#a8713e");
      for (let x = 6; x < 54; x += 8) box(x, 10, 1, 15, "#7d4f28");
      box(2, 13, 52, 2, "#d8b25a");
      box(2, 21, 52, 2, "#d8b25a");
      box(3, 3, 50, 7, "#5a3a20");
      box(5, 4, 46, 5, "#9fd8f0");
      for (const [x, w] of [[7, 9], [22, 6], [36, 11]] as const) box(x, 3, w, 3, "#ffffff");
    });
  }

  private drops(x: number, y: number, now: number): void {
    const { drop } = this;
    this.kit.l.addFx(560, now, (u, _s, put) => {
      for (let i = 0; i < 12; i++) put(drop, x + (i - 5.5) * 0.14 * (0.4 + u), y, 22 + Math.sin(u * Math.PI) * (12 + ((i * 7) % 17)) - u * 14, 4, 4, 0, 1 - u);
    });
  }

  private shards(x: number, y: number, n: number, now: number): void {
    const { shard } = this;
    this.kit.l.addFx(1500, now, (u, _s, put) => {
      const f = Math.min(1, u * 2.6);
      for (let i = 0; i < Math.min(22, 6 + n); i++) {
        const a = i * 2.4, r = (0.3 + (i % 5) * 0.22) * f;
        put(shard, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.6, 2 + Math.sin(f * Math.PI) * (16 + (i % 4) * 7), 6, 5, a + f * 5, u < 0.75 ? 1 : (1 - u) * 4);
      }
    });
  }

  private sweeps(x: number, y: number, a: number, now: number): void {
    const { broom } = this, side = Math.cos(a) < 0 ? -1 : 1;
    this.kit.l.addFx(300, now, (u, _s, put) => put(broom, x + Math.cos(a) * (0.3 + u * 0.5), y + Math.sin(a) * (0.2 + u * 0.4) - 0.1, 10, 34 * side, 14, side < 0 ? 0.3 - u * 0.7 : -0.3 + u * 0.7));
  }

  /** `n` of them, from `z` up, leaning by `lean` over the whole height. */
  private heap(n: number, x: number, y: number, z: number, lean: number, solids: Solid[]): void {
    for (let i = 0; i < n; i++) {
      const k = i / MOST_DISHES;
      solids.push({ ref: this.plate((i * 7 + n) % 3), x: x + lean * k * k * 1.5 + Math.sin(i * 2.1) * 0.02, y: y - 0.02 - i * 0.0005, z: z + i * 3.4, w: 20, h: 5, rot: lean * k * 0.7, bare: true });
    }
  }

  draw(now: number, solids: Solid[]): void {
    if (!this.morning) return;
    const { kit } = this, { l } = kit;
    solids.push({ ref: this.basin, x: TUB.x, y: TUB.y, z: 15, w: 56, h: 30, rot: 0 });
    PILES.forEach((p, i) => {
      const n = this.piles[i]!;
      // In two heaps, since nobody planned it
      const a = Math.ceil(n * 0.6);
      this.heap(a, p.x - 0.28, p.y, 4, Math.sin(now * 0.0011 + i) * 0.05, solids);
      this.heap(n - a, p.x + 0.36, p.y - 0.12, 4, Math.sin(now * 0.0013 + i * 2) * 0.05, solids);
    });
    for (const [id, h] of this.hands) {
      const at = l.where(id);
      if (!at) continue;
      const sway = Math.sin(now * (0.006 + h.seen * 0.004)) * h.seen * 0.75;
      this.heap(h.n, at.x, at.y - 0.05, 24, sway, solids);
    }
    this.guests.forEach((g, i) => this.body(g, i, now, solids));
  }

  private body(g: Lying, i: number, now: number, solids: Solid[]): void {
    if (g.is === Is.Out) return;
    const { kit } = this, { l } = kit, p = PEOPLE[this.who[i]!]!, up = g.is === Is.Awake;
    const ref = slice(l, p.sheet, Dir.Down, 1);
    if (!ref) return;
    if (up) {
      solids.push({ ref, x: g.x, y: g.y, z: 16 + Math.abs(Math.sin(now * 0.008)) * 4, w: 32, h: 32, rot: Math.sin(now * 0.004) * 0.18 });
      if (now - g.at < 3600) l.words(p.wakes, g.x, g.y, 42);
      return;
    }
    const breath = Math.sin(now * 0.002 + i * 1.7);
    solids.push({ ref, x: g.x, y: g.y, z: 10, w: 32, h: 32 + breath, rot: g.rot, bare: true });
    for (let k = 0; k < 2; k++) {
      const u = ((now * 0.00042 + k * 0.5 + i * 0.31) % 1 + 1) % 1;
      l.board(kit.zed, g.x + 0.35 + u * 0.3, g.y, 18 + u * 20, 5 + u * 3, 5 + u * 3, 0, 1 - u);
    }
  }
}
