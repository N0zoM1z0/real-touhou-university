/** Yuuka goes for a walk (`shared/stroll.ts`): flowers that look round, a parasol coming nearer, and people up to the neck. */
import { Dir } from "../shared/protocol";
import { BED, NEEDS, PACE, PASS_REACH, SIGN, Stroll, sway, WATER_REACH } from "../shared/stroll";
import { lookSprite, type ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import { flower, stalk } from "./garden_art";
import { bearing, type Outing, type OutingLender, type Unit } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { tone } from "./tones";

const YUUKA = "characters/yuuka.png";
/** The six large patches, and where the faces are in the picture of one, in pixels from its foot. */
const PATCHES = [[26, 0], [27, 2], [33, 2], [34, 0], [25, -3], [35, -3]] as const;
const FACES = [[-18, 24], [-3, 30], [8.5, 25.5], [21, 25], [-4, 17], [10.5, 17]] as const;
const SETS_OUT = ["Oh dear. Somebody has stepped on Hana-chan.", "I heard that.", "One moment. I shall just put down the can.", "Ah. A visitor. With feet."];
const COMING = ["Lovely weather for it.", "Do not get up.", "I am only walking.", "What a nice shoe that must be.", "There is no hurry at all.", "Mm-hm-hmm. ♪", "Everybody has to stop somewhere."];
const AT_DOOR = ["I can wait. I am very good at waiting. I garden.", "It is quite all right. I shall stand here.", "They have to come out for lunch."];
const PLANTS = ["There. You will like it here. Good drainage.", "Now you know how it looks from down there.", "Stand up straight. As if you had a choice.", "A little water, and we shall say no more about it."];
const SPARES = ["…You did not run.", "And you looked at me. How long has it been?", "Then it was an accident. Here. This one is for you."];
const AWAY = ["Good day to you all.", "Well. That was nice.", "Tea, I think."];
const SEEN = ["She is WALKING.", "Do not run. It does not help.", "Whose shoe is it? WHOSE SHOE IS IT?", "I was never on the grass.", "She smiled at me. I would like to go home."];
const NECKS = ["It is quite warm, actually.", "There is a worm. It is being polite.", "I can see everybody's shoes.", "Do NOT let the rabbits see me."];

interface Neck {
  x: number;
  y: number;
  skin: number;
  water: number;
  at: number;
  wetAt: number;
}

export class StrollView implements Outing {
  readonly solids: Solid[] = [];
  private bed = 0;
  private her = 0;
  private at = { x: 0, y: 0, vx: 0, vy: 0 };
  private heardAt = -Infinity;
  /** Whose shoe it is, 0 being ours. Null: nobody's, or nobody we know of. */
  private shoe: number | null = null;
  private door = 0;
  private steps = 0;
  private spokeAt = 0;
  private pressedAt = 0;
  private readonly necks = new Map<number, Neck>();
  /** One flower, given and not taken. */
  private readonly gifts = new Map<number, number>();
  private readonly refs = new Map<string, SpriteRef>();
  private readonly told = new Set<string>();

  constructor(private readonly l: OutingLender) {}

  private get out(): boolean {
    return performance.now() - this.heardAt < 2500;
  }

  private once(key: string, text: string, ms: number): void {
    if (this.told.has(key)) return;
    this.told.add(key);
    this.l.host.toast(text, ms);
  }

  private line(lines: readonly string[], now: number, ms = 3000): void {
    const e = this.her ? this.l.host.entities().get(this.her) : null;
    this.spokeAt = now;
    if (!e) return;
    e.chatText = lines[Math.floor(now / 700) % lines.length]!;
    e.chatUntil = now + ms;
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, me = host.myId();
    const id = ev.id === me ? 0 : ev.id, to = ev.to === me ? 0 : (ev.to ?? 0);
    const mine = ev.to === me;
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 14;
    switch (ev.a) {
      case Stroll.Bed:
        this.bed = ev.tx ?? 0;
        break;
      case Stroll.Trod:
        this.bed = ev.tx ?? 0;
        if (near) playSfx("crunch");
        if (id !== 0) break;
        host.note("flower");
        this.once("trod", "Crunch. There was a sign. Every flower in the garden has turned round to look at you, and there is a petal on your shoe.", 6400);
        break;
      case Stroll.Walk: {
        const fresh = !this.out;
        this.her = ev.id;
        if (fresh) {
          this.at = { x: ev.x, y: ev.y, vx: 0, vy: 0 };
          this.line(SETS_OUT, now, 3600);
          if (near) this.l.react(ev.x, ev.y, 9, 3, SEEN, now);
        }
        const was = this.shoe;
        this.shoe = ev.to ? to : null;
        this.at.vx = ev.tx ?? 0;
        this.at.vy = ev.ty ?? 0;
        // Where she is now, near enough, and without a jump
        const off = Math.hypot(ev.x - this.at.x, ev.y - this.at.y);
        if (off > 1.5) Object.assign(this.at, { x: ev.x, y: ev.y });
        else if (off > 0.15) {
          this.at.x += (ev.x - this.at.x) * 0.3;
          this.at.y += (ev.y - this.at.y) * 0.3;
        }
        this.heardAt = now;
        if (this.shoe === 0 && was !== 0) this.once("walks", "Yuuka would like to see whose shoe it is. She walks. She does not stop for walls. X next to somebody makes it their petal, and there is one more thing one could do, but nobody ever has.", 8600);
        if (!this.door && ev.at) this.line(AT_DOOR, now, 4200);
        this.door = ev.at ?? 0;
        break;
      }
      case Stroll.Pass:
        if (near) playSfx("coin");
        this.l.hop(to, now);
        if (mine) host.toast(`${host.nameOf(ev.id) ?? "Somebody"} has put a petal on your shoe. She is ${bearing(this.at.x - host.me.x, this.at.y - host.me.y)}.`, 5200);
        else if (id === 0) {
          host.toast("It is their petal now. Walk away. Walk normally.", 3600);
          host.note("petal");
        }
        if (this.l.host.entities().get(to)?.isNpc) this.says(to, ["What is this on my… oh no. Oh NO.", "This is not mine! It was GIVEN to me!", "Why is everybody backing away?"], now);
        break;
      case Stroll.Plant: {
        const fresh = !this.necks.has(to);
        this.her = ev.id || this.her;
        const skin = mine ? host.mySkin() : (host.entities().get(ev.to ?? 0)?.skinIdx ?? ev.skin);
        this.necks.set(to, { x: ev.x, y: ev.y, skin, water: ev.tx ?? 0, at: fresh ? now : this.necks.get(to)!.at, wetAt: -Infinity });
        if (!fresh) break;
        if (near) {
          playSfx("land");
          this.crumbs(ev.x, ev.y, now);
        }
        this.line(PLANTS, now, 4200);
        if (mine) {
          host.settle();
          host.toast(`You have been planted. It takes ${NEEDS} cans of water to come up. A friend can do it faster than she does, and she is in no hurry.`, 7000);
        }
        break;
      }
      case Stroll.Water: {
        const n = this.necks.get(to);
        if (!n) break;
        n.water = ev.tx ?? n.water;
        n.wetAt = now;
        if (near) {
          playSfx("splash");
          this.pour(n, id === this.her ? this.at : (this.l.where(id) ?? n), now);
        }
        if (mine) this.says(0, NECKS, now);
        break;
      }
      case Stroll.Up: {
        const n = this.necks.get(to);
        this.necks.delete(to);
        if (!n) break;
        if (near) {
          playSfx("boing");
          this.crumbs(n.x, n.y, now);
        }
        this.l.float(to, 700, 46);
        if (n.water >= NEEDS) this.gifts.set(to, now + 90_000);
        if (mine) host.toast(n.water >= NEEDS ? "Pop. You have grown a little. There is a flower on your head, and it would be rude to take it off." : "You have climbed out by yourself. She has seen it. She sees everything that grows.", 5600);
        break;
      }
      case Stroll.Spared:
        this.gifts.set(to, now + 300_000);
        this.line(SPARES, now, 4600);
        if (near) for (let i = 0; i < 3; i++) tone(520 * 1.26 ** i, 520 * 1.26 ** i, 0.5, 0.08, "sine", i * 0.16);
        if (mine) {
          this.l.celebrate();
          host.toast("You stood still, and looked at her. She has put a flower in your hair. All the others are nodding.", 6400);
        }
        break;
      case Stroll.Home:
        this.line(AWAY, now, 3000);
        this.shoe = null;
        this.heardAt = -Infinity;
        break;
    }
  }

  private says(id: number, lines: readonly string[], now: number): void {
    const text = lines[Math.floor(now / 900) % lines.length]!;
    if (id === 0) return this.l.host.say(text, 2600);
    const e = this.l.host.entities().get(id);
    if (!e) return;
    e.chatText = text;
    e.chatUntil = now + 2800;
  }

  forget(): void {
    this.bed = 0;
    this.shoe = null;
    this.heardAt = -Infinity;
    this.necks.clear();
    this.gifts.clear();
  }

  // ── What we do ──

  private get mine(): boolean {
    return this.out && this.shoe === 0;
  }

  /** Whoever is nearest and has no petal yet. */
  private victim(): number {
    const { host } = this.l;
    let best = PASS_REACH - 0.15, who = 0;
    for (const e of host.entities().values()) {
      const d = Math.hypot(e.x - host.me.x, e.y - host.me.y);
      if (d < best && e.id !== this.her && !this.necks.has(e.id)) {
        best = d;
        who = e.id;
      }
    }
    return who;
  }

  private thirsty(): number {
    const { me } = this.l.host;
    for (const [id, n] of this.necks) if (id !== 0 && Math.hypot(n.x - me.x, n.y - me.y) < WATER_REACH - 0.15) return id;
    return 0;
  }

  label(): string | null {
    const { host } = this.l;
    if (this.necks.has(0) || !host.free()) return null;
    const dry = this.thirsty();
    if (dry) return `Water ${host.nameOf(dry) ?? "them"}`;
    return this.mine && this.victim() ? "Give them the petal" : null;
  }

  /** With her behind us, nothing else is. */
  urgent(): boolean {
    return this.mine && this.label() !== null;
  }

  use(now: number): boolean {
    const { host } = this.l;
    if (!this.label()) return false;
    if (now - this.pressedAt < 350) return true;
    this.pressedAt = now;
    const dry = this.thirsty();
    host.send({ k: "stroll", x: host.me.x, y: host.me.y, a: dry ? Stroll.Water : Stroll.Pass, to: dry || this.victim() });
    return true;
  }

  drop(): boolean {
    const { host } = this.l;
    if (this.necks.has(0)) host.send({ k: "stroll", x: host.me.x, y: host.me.y, a: Stroll.Up });
    else if (!this.gifts.delete(0)) return false;
    return true;
  }

  slip(): string | null {
    const n = this.necks.get(0), { me } = this.l.host;
    if (n) return `Planted · ${n.water} of ${NEEDS} cans · Shift+X: climb out, if you must`;
    if (!this.mine) return null;
    const d = Math.hypot(this.at.x - me.x, this.at.y - me.y);
    return d < 1.8 ? "She is here" : `Yuuka is ${bearing(this.at.x - me.x, this.at.y - me.y)} · She is walking`;
  }

  holds(): boolean {
    return this.necks.has(0);
  }

  occupied(): boolean {
    return this.necks.has(0) || this.mine;
  }

  inside(id: number): boolean {
    return this.necks.has(id);
  }

  hides(id: number): boolean {
    return id === this.her && this.out;
  }

  adrift(id: number): { x: number; y: number; z: number } | null {
    return this.hides(id) ? { ...this.at, z: 0 } : null;
  }

  tall(id: number): number {
    const n = this.necks.get(id);
    return n ? 2 + n.water * 5 : this.hides(id) ? 20 : this.gifts.has(id) ? 5 : 0;
  }

  unit(): Unit | null {
    return this.out ? { name: "stroll", text: this.door ? "outside a door, waiting" : "on foot, at the usual speed" } : null;
  }

  ails(id: number): readonly string[] {
    return this.necks.has(id) ? ["is planted"] : this.out && this.shoe === id ? ["has a petal on one shoe"] : this.gifts.has(id) ? ["has a flower, a present"] : [];
  }

  tick(now: number): void {
    for (const [id, until] of this.gifts) if (now > until) this.gifts.delete(id);
    if (!this.out) return;
    const dt = Math.min(0.05, Math.max(0, (now - this.movedAt) / 1000));
    this.movedAt = now;
    const v = Math.hypot(this.at.vx, this.at.vy);
    this.at.x += this.at.vx * dt;
    this.at.y += this.at.vy * dt;
    if (v < 0.3) return;
    // One hears her before one sees her
    const was = Math.floor(this.steps);
    this.steps += dt * PACE * 1.25;
    const { host } = this.l, d = Math.hypot(this.at.x - host.me.x, this.at.y - host.me.y);
    if (Math.floor(this.steps) !== was && host.room() === "outside" && d < 20) tone(was % 2 ? 150 : 172, 70, 0.09, 0.22 * (1 - d / 21), "triangle");
    if (now > this.spokeAt + 9000 && d < 16) this.line(COMING, now);
  }

  private movedAt = 0;

  // ── Pictures ──

  private ref(key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let r = this.refs.get(key);
    if (!r) this.refs.set(key, (r = this.l.art(w, h, draw)));
    return r;
  }

  private get squashed(): SpriteRef {
    return this.ref("squashed", 26, 14, (box) => {
      box(2, 8, 20, 2, "#1f5a2c");
      box(4, 10, 8, 2, "#58a83e");
      for (const [x, y] of [[12, 2], [18, 3], [22, 7], [18, 10], [11, 9]] as const) {
        box(x, y, 4, 3, "#8a4a12");
        box(x, y, 3, 2, "#ffd23c");
      }
      box(14, 5, 6, 5, "#5a2f14");
      box(15, 6, 1, 1, "#fff8e0");
      box(18, 7, 1, 1, "#fff8e0");
    });
  }

  private get soil(): SpriteRef {
    return this.ref("soil", 164, 68, (box) => {
      box(2, 0, 160, 68, "#5b3a26");
      box(0, 2, 164, 64, "#5b3a26");
      for (let i = 0; i < 90; i++) box((i * 47) % 158 + 2, (i * 29) % 62 + 2, 3, 2, i % 3 ? "#6f4a30" : "#442a1b");
      for (let y = 10; y < 66; y += 16) for (let x = 4; x < 158; x += 6) box(x, y + (x % 4 ? 0 : 1), 5, 2, "#4a2e1d");
      for (let x = 0; x < 164; x += 9) {
        box(x, 0, 7, 4, "#c9b99a");
        box(x + 1, 1, 5, 1, "#efe4cc");
        box(x, 64, 7, 4, "#a8977a");
        box(x + 1, 65, 5, 1, "#d8c9ab");
      }
    });
  }

  private get sign(): SpriteRef {
    return this.ref("sign", 24, 22, (box) => {
      box(10, 9, 3, 13, "#4a2e1d");
      box(0, 0, 24, 11, "#4a2e1d");
      box(1, 1, 22, 9, "#fff6e0");
      // “Please.” It does not say what
      const say = ["##.#..###..#.", "#.##..#.#.#.#", "##.#..##..#.#", "#..##.###.#.#"];
      say.forEach((r, y) => [...r].forEach((c, x) => c === "#" && box(5 + x, 3 + y, 1, 1, "#8c2338")));
    });
  }

  private get parasol(): SpriteRef {
    return this.ref("parasol", 46, 24, (box) => {
      for (let x = 0; x < 46; x++) {
        const u = (x - 22.5) / 23, h = Math.sqrt(Math.max(0, 1 - u * u)) * 18, rib = Math.abs(((x / 46) * 6) % 1 - 0.5);
        box(x, 21 - h, 1, h, "#7a2440");
        if (h > 2) box(x, 22 - h, 1, h - 2, rib > 0.42 ? "#e58aa4" : u < -0.2 ? "#fbd3dc" : u < 0.45 ? "#f6b4c4" : "#e79ab0");
        // Lace
        box(x, 20, 1, x % 6 < 3 ? 4 : 2, "#fff4f4");
      }
      box(22, 0, 2, 4, "#7a2440");
    });
  }

  private get pole(): SpriteRef {
    return this.ref("pole", 2, 26, (box) => {
      box(0, 0, 2, 26, "#6b3a22");
      box(0, 0, 1, 26, "#b9784a");
    });
  }

  private crumbs(x: number, y: number, now: number): void {
    const bit = this.ref("crumb", 5, 4, (box) => {
      box(0, 0, 5, 4, "#442a1b");
      box(1, 0, 3, 2, "#7a5236");
    });
    this.l.addFx(620, now, (u, _s, put) => {
      for (let i = 0; i < 12; i++) put(bit, x + Math.cos(i * 2.3) * u * (0.5 + (i % 4) * 0.22), y, 6 + Math.sin(u * Math.PI) * (16 + (i % 5) * 7), 6, 5, u * 5 + i, 1 - u * u);
    });
  }

  private pour(n: Neck, from: { x: number; y: number }, now: number): void {
    const drop = this.ref("drop", 3, 5, (box) => box(0, 0, 3, 5, "#8fd4ff"));
    const can = this.ref("can", 18, 13, (box) => {
      box(5, 3, 10, 10, "#6b4a12");
      box(6, 4, 8, 8, "#e0a93a");
      box(6, 4, 3, 8, "#ffe08a");
      box(0, 2, 6, 3, "#c48a24");
      box(14, 5, 4, 2, "#6b4a12");
      box(16, 5, 2, 6, "#6b4a12");
    });
    const s = from.x < n.x ? -1 : 1;
    this.l.addFx(1100, now, (u, _s, put) => {
      put(can, n.x + s * 0.55, n.y - 0.2, 40, 18, 13, s < 0 ? 0.5 : -0.5, Math.min(1, (1 - u) * 5));
      for (let i = 0; i < 9; i++) {
        const v = (u * 2.6 + i / 9) % 1;
        if (u < 0.85) put(drop, n.x + s * (0.3 - v * 0.2) + Math.sin(i * 5) * 0.1, n.y - 0.2, 36 - v * 28, 3, 5, 0, 1 - v * 0.4);
      }
    });
  }

  private add(ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, more: Partial<Solid> = {}): void {
    this.solids.push({ ref, x, y, z, w, h, rot: 0, bare: true, ...more });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l, { me } = host;
    if (host.room() !== "outside") return;
    const seen = (x: number, y: number) => Math.abs(me.x - x) < 26 && Math.abs(me.y - y) < 20;
    if (seen(SIGN.x, SIGN.y)) this.garden(now);
    for (const [id, n] of this.necks) if (seen(n.x, n.y)) this.neck(id, n, now);
    for (const id of this.gifts.keys()) {
      const at = this.necks.has(id) || this.l.where(id);
      if (at && at !== true && seen(at.x, at.y)) this.l.board(flower(this.l, 0, 0), at.x + 0.22, at.y, at.z + 29, 10, 10, 0.2);
    }
    if (this.out && seen(this.at.x, this.at.y)) this.lady(now);
  }

  /** Whoever they are all looking at. */
  private get looked(): { x: number; y: number } | null {
    if (!this.out) return null;
    const at = this.shoe === null ? this.at : this.l.where(this.shoe);
    return at ?? this.at;
  }

  private garden(now: number): void {
    const to = this.looked;
    const turn = (x: number, y: number): [number, number] => {
      if (!to) return [0, 0];
      const d = Math.hypot(to.x - x, to.y - y) || 1, dx = (to.x - x) / d, dy = (to.y - y) / d;
      return [Math.abs(dx) > 0.38 ? Math.sign(dx) : 0, Math.abs(dy) > 0.38 ? -Math.sign(dy) : 0];
    };
    this.add(this.soil, 30, -3.5, 0, 164, 68, { flat: true });
    this.add(this.sign, SIGN.x, SIGN.y - 0.2, 11, 24, 22);
    BED.forEach((b, i) => {
      if (this.bed & (1 << i)) return this.add(this.squashed, b.x, b.y, 2, 26, 14, { flat: true });
      for (const [k, ox, oy] of [[0, -0.24, 0.16], [1, 0.22, -0.18]] as const) {
        const lean = to ? 0 : sway(i * 2 + k, now) * 0.05, x = b.x + ox, y = b.y + oy;
        const [dx, dy] = turn(x, y), nod = to && this.gifts.has(this.shoe ?? -1) ? Math.abs(Math.sin(now * 0.006 + i)) * 3 : 0;
        this.add(stalk(this.l), x, y, 9, 13, 22, { rot: lean });
        this.add(flower(this.l, dx, dy), x + lean * 0.5 + dx * 0.05, y - 0.005, 24 - nod, 17, 17, { rot: lean });
      }
    });
    if (!to) return;
    // The big ones have been watching all along
    const eye = this.ref("eye", 6, 3, (box) => {
      box(0, 0, 2, 3, "#fff8e0");
      box(4, 0, 2, 3, "#fff8e0");
    });
    for (const [x, y] of PATCHES) {
      const [dx, dy] = turn(x, y);
      for (const [fx, z] of FACES) this.add(eye, x + (fx + dx * 2) / 32, y - 0.02, z - dy * 1.6, 6, 3);
    }
  }

  private neck(id: number, n: Neck, now: number): void {
    const { host } = this.l;
    const sink = Math.min(1, (now - n.at) / 500), wet = Math.max(0, 1 - (now - n.wetAt) / 900);
    const mound = this.ref("mound", 38, 14, (box) => {
      for (let y = 0; y < 14; y++) {
        const w = Math.sqrt(1 - ((13 - y) / 14) ** 2) * 19;
        box(19 - w, y, w * 2, 1, y < 3 ? "#7a5236" : y < 9 ? "#5b3a26" : "#442a1b");
      }
      for (const [x, y] of [[9, 6], [22, 5], [29, 9], [14, 10]] as const) box(x, y, 3, 2, "#8a6242");
    });
    const dir = id === 0 ? host.me.dir : (host.entities().get(id)?.dir ?? Dir.Down);
    const wag = Math.sin(now * 0.004 + n.x) * 0.05 + wet * Math.sin(now * 0.03) * 0.08;
    const down = (1 - sink) * 18;
    const head = slice(this.l, lookSprite(host.skins, n.skin), dir, 1, 0, 19);
    if (head) this.add(head, n.x, n.y, 15 + down, 32, 19, { rot: wag });
    this.add(mound, n.x, n.y - 0.06, 5, 38, 14);
    // As tall as it has had water
    const h = 6 + n.water * 5 + wet * 3, top = 24 + down;
    this.add(stalk(this.l), n.x + wag * 0.4, n.y - 0.01, top + h / 2, 9, h, { rot: wag });
    const k = 9 + n.water * 2;
    this.add(flower(this.l, 0, 0), n.x + wag * 1.1, n.y - 0.02, top + h, k, k, { rot: wag * 2 });
  }

  private lady(now: number): void {
    const { x, y, vx, vy } = this.at, v = Math.hypot(vx, vy);
    const dir = v < 0.3 ? this.stands() : Math.abs(vx) > Math.abs(vy) ? (vx > 0 ? Dir.Right : Dir.Left) : vy > 0 ? Dir.Up : Dir.Down;
    // Slowly: one foot, and then the other
    const beat = Math.floor(this.steps) % 2, step = v > 0.3 ? (beat ? 2 : 0) : 1, bob = v > 0.3 ? Math.abs(Math.sin(this.steps * Math.PI)) * 1.5 : 0;
    const who = slice(this.l, YUUKA, dir, step);
    const side = dir === Dir.Left ? -0.12 : dir === Dir.Right ? 0.12 : 0.2, tilt = side * 0.5 + Math.sin(this.steps * Math.PI) * 0.03;
    const behind = dir === Dir.Up ? -0.02 : 0.02;
    this.add(this.pole, x + side, y + behind, 28 + bob, 2, 26, { rot: tilt });
    if (who) this.add(who, x, y, 16 + bob, 32, 32, { bare: false });
    this.add(this.parasol, x + side * 1.3, y - 0.03, 46 + bob, 46, 24, { rot: tilt, alpha: 1 });
    if (this.gifts.size && v < 0.3) this.l.board(flower(this.l, 0, 0), x - 0.35, y, 14, 9, 9, 0.3);
    if (now % 1400 < 20 && v > 0.3) this.petal(x, y, now);
  }

  private stands(): Dir {
    const to = this.looked;
    if (!to) return Dir.Down;
    const dx = to.x - this.at.x, dy = to.y - this.at.y;
    return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? Dir.Right : Dir.Left) : dy > 0 ? Dir.Up : Dir.Down;
  }

  private petal(x: number, y: number, now: number): void {
    const ref = this.ref("petal", 5, 4, (box) => {
      box(0, 1, 5, 2, "#ffd23c");
      box(1, 0, 3, 4, "#ffe27a");
    });
    this.l.addFx(1600, now, (u, s, put) => put(ref, x + 0.4 + Math.sin(s * 4) * 0.12, y, 44 - u * 42, 5, 4, s * 2, 1 - u * u));
  }
}
