/** The tub in front of the goldfish stall (`shared/fish.ts`), whoever is in it, and whoever is over it. */
import { BAG_MS, Fish, HUNT_MS, Out, PAPER, PAW, TUB, TUB_H, TUB_REACH, TUB_W, WRIGGLES } from "../shared/fish";
import { hash } from "../shared/field";
import { headingOf } from "../shared/project";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { tone } from "./tones";

interface Swimmer {
  id: number;
  hoop: boolean;
  /** Where it is, in half tubs, and where it is drawn. */
  x: number;
  y: number;
  sx: number;
  sy: number;
  left: boolean;
}

const HANDS = ["#f4c9a4", "#f2b98e"] as const;
const COLOURS = ["#e8452f", "#f27a2a", "#d9322f", "#f2a13a"] as const;
const GOT = ["It looked at me!", "I shall call it Lunch. No. I shall call it Sir.", "It is heavier than it was in there."];

export class FishView implements Outing {
  readonly solids: Solid[] = [];
  private all: Swimmer[] = [];
  private readonly paper = new Map<number, number>();
  private readonly dips = new Map<number, number>();
  private readonly bags = new Map<number, { fish: number; at: number }>();
  /** Out of the tub by paw, and not amused. */
  private readonly flopping = new Map<number, number>();
  private pressedAt = 0;
  private steered = 0;
  private steerAt = 0;
  private wriggled = 0;
  private inAt = 0;
  private last = 0;

  constructor(private readonly l: OutingLender) {}

  private own(id: number): number {
    return id === this.l.host.myId() ? 0 : id;
  }

  /** Us: a fish, a hoop, in a bag. */
  private get me(): Swimmer | undefined {
    return this.all.find((s) => s.id === 0);
  }

  private get holder(): number | null {
    for (const [id, b] of this.bags) if (b.fish === 0) return id;
    return null;
  }

  private near(r = 15): boolean {
    const { me, room } = this.l.host;
    return room() === "outside" && Math.hypot(me.x - TUB.x, me.y - TUB.y) < r;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = this.own(ev.id);
    switch (ev.a) {
      case Fish.In:
        if (this.near()) playSfx("splash");
        if (id !== 0) return;
        this.inAt = now;
        this.wriggled = 0;
        host.settle();
        return host.toast("You are small, and red, and there is water in both of your ears. Steer with the keys, X darts. Somebody up there has paper. Somebody under the stall has claws.", 7600);
      case Fish.Hoop:
        this.paper.set(id, PAPER);
        if (id !== 0) return;
        playSfx("catch");
        return host.toast(`One hoop, with paper in it. Move it over a goldfish with the keys, and X. It is good for ${PAPER} dips, if one is lucky, and for none if one hurries.`, 7000);
      case Fish.Dip:
        this.paper.set(id, ev.to ?? 0);
        this.dips.set(id, now);
        if (this.near()) tone(520, 300, 0.12, 0.12);
        return;
      case Fish.Tub: {
        const list = ev.list ?? [], was = this.all;
        this.all = [];
        for (let i = 0; i + 3 < list.length; i += 4) {
          const who = list[i] ? this.own(list[i]!) : -100 - i, x = (list[i + 2]! - 100) / 100, y = (list[i + 3]! - 100) / 100, old = was.find((s) => s.id === who);
          this.all.push({ id: who, hoop: list[i + 1] === 1, x, y, sx: old?.sx ?? x, sy: old?.sy ?? y, left: old ? (Math.abs(x - old.x) > 0.01 ? x < old.x : old.left) : false });
        }
        return;
      }
      case Fish.Bag: {
        const fish = ev.to ? this.own(ev.to) : -100;
        this.bags.set(id, { fish, at: now });
        this.wriggled = 0;
        if (this.near()) playSfx("catch");
        if (id === 0) {
          host.note("scooped");
          host.say(GOT[Math.floor(now) % GOT.length]!, 2600);
          return host.toast(fish === -100 ? "Got it! It goes into a bag, and the bag goes with you. It would like to be somewhere larger. There is a lake." : `You have ${host.nameOf(ev.to!) ?? "somebody"}, in a bag. They go where you go. X beside water lets them out.`, 6400);
        }
        if (fish === 0) host.toast(`${host.nameOf(ev.id) ?? "Somebody"} has you in a bag. You can see everything from here, and all of it is curved. X to wriggle.`, 6400);
        return;
      }
      case Fish.Out:
        return this.out(ev, id, now);
    }
  }

  private out(ev: ToyEvent, id: number, now: number): void {
    const { host } = this.l, how = ev.to ?? 0, bag = this.bags.get(id), fish = bag ? bag.fish : id, mine = fish === 0;
    this.bags.delete(id);
    if (!bag) this.all = this.all.filter((s) => s.id !== id);
    if (Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 14) playSfx(how === Out.Torn ? "crunch" : "splash");
    if (bag && mine) {
      // Wherever the bag had got to
      const at = this.l.where(id);
      if (at) host.elsewhere(Math.round(at.x), Math.round(at.y));
      this.l.float(0, 500, 14);
      return host.toast(how === Out.Freed ? "Splash. The lake is a good deal larger than a tub. You would have stayed, but there is a second period." : "The bag has burst. You are your own size again, and wet on the inside.", 5200);
    }
    if (bag && id === 0) return host.toast(how === Out.Freed ? (fish === -100 ? "Splash. It looks back once. It is going to tell them everything." : "You have let them out. They look back once.") : "The bag has burst. It is only wet now.", 4600);
    if (id !== 0) {
      if (how === Out.Batted) this.flopping.set(id, now);
      return;
    }
    if (how === Out.Batted) {
      this.flopping.set(0, now);
      host.toast("A paw. You are on the ground, and Chen is looking down at you. You are rather larger than you were. She has not seen anything, and neither have you.", 6400);
    } else if (how === Out.Torn) host.toast("That was the last of the paper. The goldfish are holding a meeting about it.", 4200);
    else if (how === Out.Won) {
      host.note("scooped");
      this.l.celebrate();
      host.toast("Nobody has caught you. The others bow. You are the one that got away, and they will not believe you at home.", 6000);
    }
  }

  forget(): void {
    this.all = [];
    this.bags.clear();
    this.paper.clear();
  }

  // ── What we do ──

  label(): string | null {
    const { host } = this.l, me = this.me;
    if (me) return me.hoop ? "Scoop" : "Dart";
    if (this.holder !== null) return "Wriggle";
    if (!host.free()) return null;
    if (this.bags.has(0)) return this.wet() ? "Let it out" : null;
    const d = Math.hypot(host.me.x - TUB.x, host.me.y - TUB.y);
    if (d > TUB_REACH - 0.3) return null;
    // From the south one is looking at it, and from anywhere else one is nearly in it
    return host.me.y < TUB.y - 0.4 ? "Take a hoop" : "Be a goldfish";
  }

  private wet(): boolean {
    const { grid, me } = this.l.host;
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) if (grid.isWater(Math.round(me.x) + dx, Math.round(me.y) + dy)) return true;
    return false;
  }

  use(now: number): boolean {
    const { host } = this.l, what = this.label();
    if (!what) return false;
    if (now - this.pressedAt < (what === "Wriggle" ? 110 : 260)) return true;
    this.pressedAt = now;
    if (what === "Wriggle") {
      this.wriggled++;
      tone(300 + this.wriggled * 30, 260, 0.06, 0.12);
    }
    const a = what === "Take a hoop" ? Fish.Hoop : what === "Be a goldfish" ? Fish.In : what === "Let it out" ? Fish.Out : Fish.Dip;
    host.send({ k: "fish", x: host.me.x, y: host.me.y, a });
    return true;
  }

  urgent(): boolean {
    return this.inside(0) || this.me !== undefined;
  }

  drop(): boolean {
    const { host } = this.l;
    if (!this.me && this.holder === null && !this.bags.has(0)) return false;
    host.send({ k: "fish", x: host.me.x, y: host.me.y, a: Fish.Out });
    return true;
  }

  holds(): boolean {
    return this.me !== undefined || this.holder !== null || this.flopping.has(0);
  }

  occupied(): boolean {
    return this.me !== undefined || this.holder !== null;
  }

  inside(id: number): boolean {
    if (this.all.some((s) => s.id === id && !s.hoop)) return true;
    for (const b of this.bags.values()) if (b.fish === id) return true;
    return this.flopping.has(id);
  }

  adrift(id: number): { x: number; y: number; z: number } | null {
    for (const [holder, b] of this.bags) {
      if (b.fish !== id) continue;
      const p = holder === id ? null : this.l.where(holder);
      return p ? { x: p.x + 0.45, y: p.y, z: 10 } : null;
    }
    const s = this.all.find((q) => q.id === id && !q.hoop);
    return s ? { x: TUB.x + s.sx * TUB_W, y: TUB.y + s.sy * TUB_H, z: 6 } : null;
  }

  gaze(): { x: number; y: number } | null {
    return this.holder !== null ? this.adrift(0) : null;
  }

  slip(now: number): string | null {
    const me = this.me, bag = this.bags.get(0);
    if (me?.hoop) return `Paper: ${"▮".repeat(this.paper.get(0) ?? 0) || "none"} · X scoops · Shift+X puts it back`;
    if (me) return this.all.some((s) => s.id === PAW) ? `There is a paw. ${Math.max(0, Math.ceil((HUNT_MS - (now - this.inAt)) / 1000))} s · X darts` : "X darts · Shift+X gets out";
    if (this.holder !== null) return `In a bag · wriggle, X · ${Math.min(100, Math.round((this.wriggled / WRIGGLES) * 100))}%`;
    return bag ? `In your bag: ${bag.fish === -100 ? "a goldfish" : (this.l.host.nameOf(bag.fish) ?? "somebody")} · let it out in the lake` : null;
  }

  ails(id: number): readonly string[] {
    if (this.all.some((s) => s.id === id && !s.hoop)) return ["is a goldfish"];
    for (const b of this.bags.values()) if (b.fish === id) return ["is in a bag"];
    return [];
  }

  tick(now: number): void {
    const { host } = this.l, dt = Math.min(0.05, (now - this.last) / 1000), k = 1 - Math.exp(-dt * 9);
    this.last = now;
    for (const s of this.all) {
      s.sx += (s.x - s.sx) * k;
      s.sy += (s.y - s.sy) * k;
    }
    for (const [id, at] of this.flopping) if (now - at > 2200) this.flopping.delete(id);
    for (const [id, b] of this.bags) if (now - b.at > BAG_MS + 5000) this.bags.delete(id);
    if (!this.me) return;
    const i = host.intent(), to = headingOf(i.x, i.y);
    if (to === this.steered || now - this.steerAt < 80) return;
    this.steered = to;
    this.steerAt = now;
    host.send({ k: "fish", x: host.me.x, y: host.me.y, a: Fish.Steer, to });
  }

  // ── Pictures ──

  private readonly refs = new Map<string, SpriteRef>();
  private ref(key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let r = this.refs.get(key);
    if (!r) this.refs.set(key, (r = this.l.art(w, h, draw)));
    return r;
  }

  private get tub(): SpriteRef {
    const w = Math.round(TUB_W * 64) + 16, h = Math.round(TUB_H * 64) + 14;
    return this.ref("tub", w, h, (box) => {
      for (let y = 0; y < h; y++) {
        const half = Math.sqrt(Math.max(0, 1 - ((y - h / 2) / (h / 2)) ** 2)) * (w / 2), row = (inset: number, c: string) => box(w / 2 - half + inset, y, Math.max(0, half * 2 - inset * 2), 1, c);
        row(0, "#16344f");
        row(2, y < h * 0.4 ? "#7cc4e8" : "#3f8fc4");
        if (y > 4 && y < h - 5) row(7, "#1c5c86");
        if (y > 6 && y < h - 6) row(9, y < h * 0.42 ? "#63c2df" : "#86d6ea");
      }
      for (const [x, y, n] of [[30, 20, 14], [70, 34, 18], [44, 50, 12], [90, 20, 10], [20, 40, 9]] as const) box(x, y, n, 1, "#d9f6fb");
    });
  }

  private fish(colour: string, look: number): SpriteRef {
    return this.ref(`fish${colour}${look}`, 18, 11, (box) => {
      box(2, 2, 10, 7, "#5a1210");
      box(3, 1, 7, 9, "#5a1210");
      box(3, 3, 9, 5, colour);
      box(4, 2, 5, 7, colour);
      box(4, 6, 6, 2, "#ffd9b0");
      box(12, 1, 5, 4, "#5a1210");
      box(12, 6, 5, 4, "#5a1210");
      box(12, 2, 4, 3, colour);
      box(12, 6, 4, 3, colour);
      box(4, 3, 2, 2, look ? "#ffffff" : "#1a0a0a");
      if (look) box(4, 4, 1, 1, "#1a0a0a");
    });
  }

  private hoop(paper: number): SpriteRef {
    return this.ref(`hoop${paper}`, 30, 22, (box) => {
      for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) {
        const r = Math.hypot(x - 9.5, y - 9.5);
        if (r > 9.6) continue;
        const torn = paper < PAPER && hash(x >> 2, y >> 2) < (PAPER - paper) * 0.26;
        if (r > 7.4) box(x, y, 1, 1, "#d8432f");
        else if (!torn) box(x, y, 1, 1, "rgba(255,255,255,0.82)");
      }
      box(18, 9, 12, 3, "#8f2417");
      box(18, 9, 12, 1, "#e8705a");
    });
  }

  private get paw(): SpriteRef {
    return this.ref("paw", 26, 40, (box) => {
      box(6, 0, 14, 28, "#33211a");
      box(7, 0, 12, 28, "#8a4b24");
      box(7, 0, 4, 28, "#a9642f");
      box(3, 22, 20, 16, "#33211a");
      box(4, 23, 18, 14, "#fff6ea");
      for (const x of [5, 11, 17]) {
        box(x, 34, 4, 5, "#fff6ea");
        box(x + 1, 38, 2, 2, "#33211a");
      }
      box(9, 27, 8, 5, "#f4a6b0");
    });
  }

  private get bag(): SpriteRef {
    return this.ref("bag", 24, 32, (box) => {
      box(11, 0, 2, 8, "#d8432f");
      box(8, 7, 8, 3, "#d8432f");
      for (let y = 9; y < 32; y++) {
        const half = Math.sqrt(Math.max(0, 1 - ((y - 20) / 12) ** 2)) * 11.5;
        box(12 - half, y, half * 2, 1, "rgba(217,246,251,0.95)");
        if (half > 2) box(12 - half + 1, y, half * 2 - 2, 1, y < 15 ? "rgba(230,250,255,0.55)" : "rgba(110,196,224,0.85)");
      }
      box(5, 14, 2, 8, "#ffffff");
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l, { me } = host;
    if (host.room() !== "outside") return;
    if (Math.abs(me.x - TUB.x) < 26 && Math.abs(me.y - TUB.y) < 20) this.scene(now);
    for (const [holder, b] of this.bags) {
      const p = this.l.where(holder);
      if (!p) continue;
      const s = Math.sin(now * 0.006) * 0.12, shakes = b.fish === 0 && now - this.pressedAt < 120 ? 0.25 : 0;
      this.l.board(this.bag, p.x + 0.45 + s * 0.1, p.y - 0.03, p.z + 13, 24, 32, s + shakes);
      this.l.board(this.fish(b.fish === -100 ? COLOURS[1] : COLOURS[0], b.fish === -100 ? 0 : 1), p.x + 0.45 + Math.sin(now * 0.003) * 0.1, p.y - 0.04, p.z + 9 + Math.sin(now * 0.005) * 2, Math.sin(now * 0.003) > 0 ? -15 : 15, 9);
    }
    for (const [id, at] of this.flopping) {
      const p = this.l.where(id), u = (now - at) / 2200;
      if (p) this.l.board(this.fish(COLOURS[0], 1), p.x, p.y, 6 + Math.abs(Math.sin(u * 22)) * 16, 30, 19, Math.sin(u * 22) * 0.9);
    }
  }

  private scene(now: number): void {
    const { solids } = this, tub = this.tub;
    solids.push({ ref: tub, x: TUB.x, y: TUB.y, z: 0, w: tub.w, h: tub.h, rot: 0, flat: true, bare: true });
    const swim = this.all.filter((s) => !s.hoop), shown = swim.length ? swim : Array.from({ length: 4 }, (_, i) => {
      // They go round, when nobody is about
      const a = now * 0.0006 * (i % 2 ? -1 : 1) + i * 1.6, r = 0.45 + (i % 3) * 0.16;
      return { id: -100 - i, hoop: false, x: 0, y: 0, sx: Math.cos(a) * r, sy: Math.sin(a) * r, left: (Math.sin(a) > 0) !== (i % 2 === 1) };
    });
    shown.forEach((s, i) => {
      const own = s.id > -100, k = own ? 1.45 : 1, ref = this.fish(COLOURS[own ? Math.abs(s.id) % 2 : i % 4]!, own ? 1 : 0), wag = Math.sin(now * 0.014 + i * 2) * 0.14;
      const x = TUB.x + s.sx * TUB_W, y = TUB.y + s.sy * TUB_H;
      solids.push({ ref, x, y, z: 2, w: ref.w * k * (s.left ? 1 : -1), h: ref.h * k, rot: wag, bare: true });
      if (own) this.l.words(s.id === 0 ? "you" : (this.l.host.nameOf(s.id) ?? "?"), x, y, 15);
    });
    for (const h of this.all.filter((s) => s.hoop)) {
      const x = TUB.x + h.sx * TUB_W, y = TUB.y + h.sy * TUB_H, t = now - (this.dips.get(h.id) ?? -Infinity), z = t < 520 ? 20 - Math.sin((t / 520) * Math.PI) * 19 : 20 + Math.sin(now * 0.004) * 2;
      if (h.id === PAW) {
        solids.push({ ref: this.paw, x, y: y - 0.02, z: z + 20, w: 26, h: 40, rot: Math.sin(now * 0.003) * 0.1 });
        continue;
      }
      solids.push({ ref: this.hoop(this.paper.get(h.id) ?? PAPER), x: x + 0.15, y: y - 0.02, z: z + 5, w: 34, h: 24, rot: 0 });
      this.l.board(this.ref("hand", 7, 6, (box) => {
        box(0, 0, 7, 6, "#5a3426");
        box(1, 1, 5, 4, HANDS[0]);
        box(1, 3, 5, 2, HANDS[1]);
      }), x + 0.6, y - 0.03, z + 5, 8, 7);
    }
  }
}
