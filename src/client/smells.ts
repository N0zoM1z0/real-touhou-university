/** A war of two smells (`shared/smells.ts`): two grills, two hands made of smoke, and whoever is in the middle. */
import { Dir } from "../shared/protocol";
import { Grill, GRILL_REACH, GRILLS, handReach, pullOf, SHUT_MS, Smell } from "../shared/smells";
import { lookSprite, type ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const FOOD = ["yakitori", "lamprey"] as const;
const MUNCH = [
  ["Mmf. Chicken. Definitely chicken.", "Hot hot hot hot.", "I was on my way to class.", "How did I get here?"],
  ["Mmf. Eel. Nearly eel.", "I can see in the dark now. It is noon.", "Who is minding this stall?", "One more. For the road I was on."],
] as const;
const MOKOU = ["Oh, it's like THAT, is it.", "Amateur. Watch the wrist.", "Three hundred years I've been fanning."];
const SMOKE = [["#a8623c", "#e6b488"], ["#74609c", "#c0aede"]] as const;
/** Grip of one's own feet, more or less: what it takes to be drawn along at a tile a second. */
const GRIP = 5.4;

export class SmellView implements Outing {
  readonly solids: Solid[] = [];
  private readonly heat = [0, 0];
  private readonly shown = [0, 0];
  private readonly has: [number, number] = [-1, -1];
  private readonly fannedAt = [-Infinity, -Infinity];
  private readonly emptyAt = [-Infinity, -Infinity];
  private readonly heardAt = [-Infinity, -Infinity];
  private readonly bites = new Map<number, { g: Grill; at: number }>();
  private readonly tips: Array<{ x: number; y: number }> = GRILLS.map((p) => ({ x: p.x, y: p.y }));
  private guest = -1;
  private told = false;
  private hinted = false;
  private askedAt = 0;
  private frameAt = 0;

  constructor(private readonly l: OutingLender) {}

  private own(id: number): number {
    return id === 0 ? -1 : id === this.l.host.myId() ? 0 : id;
  }

  private at(id: number): { x: number; y: number } | null {
    return id === 0 ? this.l.host.me : id > 0 ? this.l.where(id) : null;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const g = (ev.to === 1 ? 1 : 0) as Grill;
    const id = this.own(ev.id);
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 14;
    const say = (who: number, line: string) => {
      const e = who > 0 ? host.entities().get(who) : null;
      if (!e?.isNpc) return;
      e.chatText = line;
      e.chatUntil = now + 2600;
    };
    switch (ev.a) {
      case Smell.Fan:
        this.fannedAt[g] = now;
        if (near) playSfx("step");
        if (id > 0 && Math.random() < 0.3) say(id, MOKOU[Math.floor(now / 700) % MOKOU.length]!);
        return;
      case Smell.Hand: {
        const before = this.has[g];
        this.heat[g] = (ev.tx ?? 0) / 100;
        this.has[g] = id;
        this.heardAt[g] = now;
        if (id !== 0 || before === 0) return;
        if (this.has[1 - g] === 0) host.toast("Chicken. No, eel. No, chicken.", 2600);
        else if (!this.told) {
          this.told = true;
          host.toast(`Something warm has hold of your nose. It smells of ${FOOD[g]}. Your feet are not in this. X holds your nose.`, 5000);
        }
        return;
      }
      case Smell.Bite:
        this.bites.set(id, { g, at: now });
        if (near) playSfx("coin");
        say(id, MUNCH[g][Math.abs(id + Math.floor(now / 1000)) % MUNCH[g].length]!);
        if (id !== 0) return;
        host.note("smells");
        host.hurry(7000, g === Grill.Mokou ? "Yakitori" : "Lamprey");
        host.toast(g === Grill.Mokou ? "You are holding a skewer, and it is already half empty. Mokou puts a coin in Mystia's jar, for the look of it." : "You are holding a skewer. A note on the grill says: “Back soon. Do not let that phoenix near it. M.”", 4800);
        return;
      case Smell.Coming:
        this.guest = id;
        if (near) {
          playSfx("spell");
          host.toast("It has gone quiet. There are butterflies on the smoke.", 4200);
        }
        return;
      case Smell.Gone:
        this.emptyAt[g] = now;
        this.heat[g] = 0;
        if (near) playSfx("gap");
        if (id > 0) say(id, g === Grill.Mystia ? "Only a little, to be polite." : "And this one for the walk home~");
        if (g !== Grill.Mokou) return;
        this.guest = -1;
        if (near) host.toast(id > 0 ? "Both grills are empty. So is the charcoal bag. She thanks you for the smell." : "Both grills are empty. Nobody saw anything. There is a butterfly on the charcoal.", 5000);
    }
  }

  /** Who is being led, and by which grills. */
  private led(id: number): number[] {
    return [0, 1].map((g) => (this.has[g] === id ? this.heat[g]! : 0));
  }

  inside(id: number): boolean {
    return (this.has[0] === id || this.has[1] === id) && this.at(id) !== null;
  }

  pulls(): boolean {
    return this.inside(0);
  }

  occupied(): boolean {
    return this.inside(0) || this.grill >= 0;
  }

  z(id: number): number {
    return id > 0 && id === this.guest ? 14 : 0;
  }

  private get grill(): number {
    const { me } = this.l.host;
    return GRILLS.findIndex((p) => Math.hypot(p.x - me.x, p.y - me.y) <= GRILL_REACH - 0.15);
  }

  label(): string | null {
    if (this.inside(0)) return "Hold your nose";
    const g = this.l.host.free() ? this.grill : -1;
    return g >= 0 && performance.now() - this.emptyAt[g]! > SHUT_MS ? "Fan the grill" : null;
  }

  use(now: number): boolean {
    if (now - this.askedAt < 190) return true;
    this.askedAt = now;
    const { host } = this.l;
    const nose = this.inside(0);
    host.send({ k: "smell", x: host.me.x, y: host.me.y, a: nose ? Smell.Nose : Smell.Fan });
    if (nose) host.toast("You hold your nose. The hand feels about, and shrugs.", 2600);
    else if (!this.hinted) {
      this.hinted = true;
      host.toast("Keep fanning. The hotter it gets, the further it can smell people.", 3800);
    }
    return true;
  }

  tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.05, (now - this.frameAt) / 1000);
    this.frameAt = now;
    for (const [id, b] of this.bites) if (now - b.at > 4200) this.bites.delete(id);
    for (const g of [0, 1] as const) {
      if (now - this.heardAt[g]! > 1500) {
        this.heat[g] = 0;
        this.has[g] = -1;
      }
      this.shown[g]! += (this.heat[g]! - this.shown[g]!) * (1 - Math.exp(-dt * 5));
      this.reach(g, dt, now);
    }
    if (!outdoors || !this.inside(0) || !this.l.host.free()) return;
    const { me } = this.l.host;
    const p = pullOf(this.led(0), me.x, me.y, this.l.host.clockSec(now));
    this.l.host.tug(p.x * GRIP * dt, p.y * GRIP * dt, false);
  }

  /** The hand goes to whoever it has, or feels about. */
  private reach(g: Grill, dt: number, now: number): void {
    const home = GRILLS[g], tip = this.tips[g]!;
    const who = this.at(this.has[g]!);
    const long = handReach(this.shown[g]!);
    let x = home.x, y = home.y;
    if (who) {
      const d = Math.hypot(who.x - home.x, who.y - home.y) || 1, k = Math.max(0, d - 0.75) / d;
      x += (who.x - home.x) * k;
      y += (who.y - home.y) * k;
    } else if (long > 0) {
      const a = Math.sin(now * 0.0009 + g * 2) * 0.7;
      x += (g === Grill.Mokou ? 1 : -1) * Math.cos(a) * long * 0.55;
      y += Math.sin(a) * long * 0.4;
    }
    const k = 1 - Math.exp(-dt * (who ? 7 : 2.5));
    tip.x += (x - tip.x) * k;
    tip.y += (y - tip.y) * k;
  }

  // ── Pictures ──

  private stoves: SpriteRef[] = [];
  private puffs: SpriteRef[][] = [];
  private hands: SpriteRef[][] = [];
  private fan: SpriteRef | null = null;
  private skewers: SpriteRef[] = [];
  private fly: SpriteRef | null = null;

  private paint(): void {
    if (this.fan) return;
    const line = "#24161a";
    this.stoves = [Grill.Mokou, Grill.Mystia].map((g) => this.l.art(44, 40, (box) => {
      // A lantern on a pole, so that one can tell whose it is
      box(38, 2, 2, 36, line);
      box(33, 6, 10, 13, line);
      box(34, 7, 8, 11, g === Grill.Mokou ? "#d8402c" : "#6a4aa0");
      box(35, 8, 3, 9, g === Grill.Mokou ? "#f58a50" : "#a98ad8");
      box(35, 5, 6, 1, "#c9a04a");
      box(35, 19, 6, 1, "#c9a04a");
      // The grill
      for (const x of [5, 27]) box(x, 30, 3, 9, line);
      box(1, 18, 33, 13, line);
      box(2, 19, 31, 11, "#5a4a48");
      box(2, 19, 31, 2, "#8a7672");
      box(3, 26, 29, 3, "#7a2a18");
      for (let i = 0; i < 9; i++) box(4 + i * 3, 26 + (i % 2), 2, 2, i % 3 ? "#ff8a3c" : "#ffd27a");
      for (let i = 0; i < 6; i++) {
        box(4 + i * 5, 12, 1, 9, "#d8b878");
        if (g === Grill.Mokou) for (const y of [13, 16]) {
          box(3 + i * 5, y, 3, 2, "#8a4a20");
          box(3 + i * 5, y, 2, 1, "#d08a44");
        }
        else {
          box(3 + i * 5, 13, 3, 6, "#5a2e1c");
          box(3 + i * 5, 13, 1, 5, "#b0683a");
          box(4 + i * 5, 14 + (i % 2), 2, 1, "#7c4426");
        }
      }
    }));
    this.puffs = SMOKE.map(([dark, light]) => [dark, light].map((c) => this.l.art(16, 14, (box) => {
      box(4, 0, 8, 14, c);
      box(1, 3, 14, 8, c);
      box(2, 1, 12, 12, c);
      box(4, 2, 5, 3, "#fff8ec");
    })));
    // Palm up, and one finger that comes and goes
    this.hands = SMOKE.map(([dark, light]) => [0, 1, 2].map((k) => this.l.art(26, 24, (box) => {
      const finger = (x: number, y: number, w: number, h: number) => {
        box(x - 1, y - 1, w + 2, h + 2, dark);
        box(x, y, w, h, light);
      };
      box(1, 9, 16, 14, dark);
      box(2, 10, 14, 12, light);
      finger(3, 14, 13, 3);
      finger(4, 18, 11, 3);
      box(4, 11, 7, 1, "#fff8ec");
      finger(2, 5, 4, 6);
      if (k === 0) finger(15, 9, 10, 3);
      else if (k === 1) {
        finger(15, 9, 6, 3);
        finger(19, 4, 3, 6);
      } else {
        finger(15, 9, 4, 3);
        finger(15, 4, 3, 5);
        finger(12, 3, 4, 3);
      }
    })));
    this.fan = this.l.art(18, 22, (box) => {
      box(8, 12, 2, 10, "#8a5a30");
      box(2, 1, 14, 12, line);
      box(3, 2, 12, 10, "#f0dca8");
      box(6, 4, 6, 6, "#c9402c");
      box(3, 2, 12, 1, "#fff6da");
    });
    this.skewers = ["#8a4a20", "#5a2e1c"].map((c) => this.l.art(5, 18, (box) => {
      box(2, 0, 1, 18, "#d8b878");
      for (const y of [2, 6, 10]) {
        box(0, y, 5, 3, c);
        box(0, y, 3, 1, "#d08a44");
      }
    }));
    this.fly = this.l.art(9, 7, (box) => {
      box(0, 0, 4, 4, "#f7b6dc");
      box(5, 0, 4, 4, "#f7b6dc");
      box(1, 4, 3, 3, "#c98ae0");
      box(5, 4, 3, 3, "#c98ae0");
      box(4, 1, 1, 5, "#4a2a55");
    });
  }

  private add(ref: SpriteRef | null, x: number, y: number, z: number, w: number, h: number, rot = 0, alpha = 1, bare = true): void {
    if (ref) this.solids.push({ ref, x, y, z, w, h, rot, bare, alpha });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    const { me } = host;
    if (host.room() !== "outside" || Math.abs(me.x - 28) > 26 || Math.abs(me.y + 21) > 20) return;
    this.paint();
    for (const g of [Grill.Mokou, Grill.Mystia]) this.smoke(g, now);
    const led = new Set(this.has.filter((id) => id >= 0));
    for (const id of led) this.floater(id, now);
    for (const [id, b] of this.bites) {
      const at = this.at(id);
      if (!at) continue;
      const u = (now - b.at) / 4200;
      this.add(this.skewers[b.g]!, at.x + 0.28, at.y - 0.05, 16 + Math.abs(Math.sin(now * 0.012)) * 3, 5, 18 * (1 - u * 0.5), 0.5, Math.min(1, (1 - u) * 5));
    }
    const y = this.guest >= 0 ? this.at(this.guest) : null;
    if (y) for (let i = 0; i < 9; i++) {
      const a = now * 0.0016 + i * 0.7;
      const flap = 0.4 + Math.abs(Math.sin(now * 0.014 + i)) * 0.6;
      this.add(this.fly, y.x + Math.cos(a) * (0.7 + (i % 3) * 0.35), y.y - 0.05 + Math.sin(a) * 0.3, 26 + Math.sin(a * 1.7 + i) * 18, 9 * flap, 7);
    }
  }

  private smoke(g: Grill, now: number): void {
    const p = GRILLS[g], heat = this.shown[g]!, tip = this.tips[g]!;
    const gone = now - this.emptyAt[g]! < SHUT_MS;
    this.add(this.stoves[g]!, p.x + 0.1, p.y + 0.35, 20, 44, 40, 0, gone ? 0.75 : 1, false);
    const flap = now - this.fannedAt[g]!;
    if (flap < 420) this.add(this.fan, p.x - 0.55, p.y + 0.2, 20, 18, 22, Math.sin(flap * 0.035) * 0.7);
    if (gone) return;
    const [dark, light] = this.puffs[g]!;
    // A little, always, straight up
    for (let i = 0; i < 4; i++) {
      const u = (now * 0.00035 + i / 4) % 1;
      this.add(i & 1 ? dark! : light!, p.x - 0.1 + Math.sin(now * 0.002 + i * 2) * 0.08 + u * 0.2, p.y + 0.3, 28 + u * 40, 6 + u * 9, 5 + u * 8, 0, (1 - u) * 0.5);
    }
    if (heat < 0.12) return;
    const dx = tip.x - p.x, dy = tip.y - p.y, d = Math.hypot(dx, dy);
    if (d < 0.6) return;
    const n = Math.min(26, Math.round(d * 3.4));
    const wave = (u: number) => Math.sin(u * 7 - now * 0.005 + g * 2) * 0.22 * Math.sin(u * Math.PI);
    for (let i = 0; i < n; i++) {
      const u = (i + ((now * 0.0022) % 1)) / n;
      const w = wave(u), size = 12 + heat * 6 + Math.sin(i * 2.1 + now * 0.004) * 2 - u * 3;
      this.add(i % 3 ? light! : dark!, p.x + dx * u - (dy / d) * w, p.y + dy * u + (dx / d) * w * 0.5, 30 - u * 6 + Math.sin(u * 9 - now * 0.004) * 3, size, size * 0.85, 0, 0.5 + heat * 0.35);
    }
    // Come here. Come here. Come here
    const k = [0, 1, 2, 1][Math.floor(now / 170) % 4]!;
    const left = dx < 0;
    const s = 1 + heat * 0.25;
    this.add(this.mirror(g, k, left), tip.x, tip.y - 0.12, 26 + Math.sin(now * 0.005) * 3, 26 * s, 24 * s, 0, 0.95);
  }

  private readonly turned = new Map<number, SpriteRef>();

  /** The same hand from the other side. */
  private mirror(g: Grill, k: number, left: boolean): SpriteRef {
    const ref = this.hands[g]![k]!;
    if (!left) return ref;
    const key = g * 3 + k;
    let out = this.turned.get(key);
    if (!out) {
      const c = document.createElement("canvas");
      c.width = ref.w;
      c.height = ref.h;
      const ctx = c.getContext("2d")!;
      ctx.scale(-1, 1);
      ctx.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, -ref.w, 0, ref.w, ref.h);
      this.turned.set(key, (out = { img: c, sx: 0, sy: 0, w: ref.w, h: ref.h }));
    }
    return out;
  }

  /** Nose first, eyes shut. */
  private floater(id: number, now: number): void {
    const { host } = this.l;
    const at = this.at(id);
    const e = id ? host.entities().get(id) : null;
    if (!at || (id && !e)) return;
    const p = pullOf(this.led(id), at.x, at.y, this.l.host.clockSec(now));
    const right = p.x >= 0;
    const strong = Math.min(1, Math.hypot(p.x, p.y) / 2);
    const body = slice(this.l, lookSprite(host.skins, id ? e!.skinIdx : host.mySkin()), right ? Dir.Right : Dir.Left, Math.floor(now / 300) & 1 ? 0 : 2);
    this.add(body, at.x, at.y, 24 + Math.sin(now * 0.004 + id) * 3, 32, 32, (right ? 1 : -1) * (0.35 + strong * 0.8) + Math.sin(now * 0.006) * 0.06, 1, false);
  }
}
