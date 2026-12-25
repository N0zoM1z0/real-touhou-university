/** The big sheet in Suzunaan (`shared/print.ts`): four tubs, and whoever throws themselves on it. */
import { SHOP } from "../shared/bookshop";
import { FLOP, INKS, RUN, type Plate, Print, SHEET, TUBS, TUB_REACH, WET_SEC } from "../shared/print";
import { Dir } from "../shared/protocol";
import { lookSprite, type ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import { mood } from "./interiorart/mood";
import { type Act, Glide, type Kit, type Part } from "./parts";
import { COLOURS, hex, portrait, PRINT_H, PRINT_W } from "./print_art";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const FLY_MS = 520;
/** The server has to have heard where we came to rest. */
const SETTLE_MS = 190;
const LIE_MS = 900;
const STEP: Record<Dir, readonly [number, number]> = { [Dir.Down]: [0, -1], [Dir.Up]: [0, 1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] };
const VERDICT = [
  ["Every colour in its place! I am hanging this in the WINDOW.", "In register. It is them, and nobody would dare to say otherwise. It hangs outside the shop now."],
  ["Oh, that is lovely. One can hardly see the edges.", "Nearly in register: there is a little blue where there should be none. It hangs outside the shop."],
  ["It is… lively. It has a great deal of movement.", "Four colours, in four opinions about where the nose is. It hangs outside the shop all the same."],
  ["I will call it modern. We will ask MORE for it.", "There may be somebody in it. It hangs outside the shop, where people hold it the other way up."],
] as const;
const FIRST = ["The first colour is dry. Anybody else?", "Yellow, red, blue and black. Somebody has to be black."];

export class PressView implements Part {
  readonly room = SHOP;
  readonly kinds = ["print"] as const;
  private skin = -1;
  private plates: Array<Plate | null> = Array.from({ length: INKS }, () => null);
  private wet: { ink: number; until: number } | null = null;
  private readonly lying = new Map<number, { x: number; y: number; from: number; until: number; rot: number; ink: number }>();
  private readonly glide = new Glide();
  private landAt = 0;
  /** Where we came down, before our feet found a place to stand. */
  private land = { x: 0, y: 0 };
  private last = { x: 0, y: 0, vx: 0, vy: 0 };
  private tilt = 0;
  private pressedAt = 0;
  private readonly g: CanvasRenderingContext2D;

  constructor(private readonly kit: Kit) {
    const c = document.createElement("canvas");
    c.width = PRINT_W;
    c.height = PRINT_H;
    this.g = c.getContext("2d")!;
    mood.sheet = c;
  }

  reset(): void {
    this.wipe();
    this.wet = null;
    this.lying.clear();
    this.glide.stop();
    this.landAt = 0;
  }

  private wipe(): void {
    this.skin = -1;
    this.plates.fill(null);
    this.g.clearRect(0, 0, PRINT_W, PRINT_H);
  }

  private repaint(): void {
    const { l } = this.kit, sheet = lookSprite(l.host.skins, this.skin), ref = l.sprite(sheet);
    this.g.clearRect(0, 0, PRINT_W, PRINT_H);
    if (ref) portrait(this.g, ref, sheet, this.plates);
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit, { host } = l, ink = ev.to ?? 0;
    if (ev.a === Print.Dip) {
      playSfx("splash");
      this.drops(ev.x, ev.y, ink, now);
      l.hop(id, now);
      if (id !== 0) return;
      this.wet = { ink, until: now + WET_SEC * 1000 };
      this.kit.once("print", `You are ${COLOURS[ink]} all over, for a while. Run at the big sheet and press X: flat on your front, with your middle on the mark.`, 6400);
    } else if (ev.a === Print.Flop) {
      this.skin = ev.ride ?? ev.skin;
      this.plates[ink] = { dx: ev.tx ?? 0, dy: ev.ty ?? 0, tilt: (ev.at ?? 0) / 100 };
      this.repaint();
      if (!ev.id) return;
      playSfx("stamp");
      if (id !== 0) this.lying.set(id, { x: ev.x, y: ev.y, from: now, until: now + LIE_MS, rot: (ev.at ?? 0) / 100, ink });
      const n = this.plates.filter(Boolean).length;
      if (n === 1 && id === 0) this.kit.says(this.kit.resident("kosuzu"), FIRST[ev.id % FIRST.length]!, now);
      else if (n < INKS && id === 0) host.toast(`That is ${n} of ${INKS} colours. ${n === 3 ? "One more." : "On the same spot, mind."}`, 2600);
    } else if (ev.a === Print.Done) {
      const [says, tells] = VERDICT[Math.min(VERDICT.length - 1, ink)]!;
      playSfx(ink === 0 ? "gong" : "schoolbell");
      this.kit.says(this.kit.resident("kosuzu"), says, now, 5200);
      const who = host.skins[this.skin]?.name ?? "somebody";
      host.toast(`A portrait of ${who}, in four colours, ${ev.tx ?? 0} pixels out. ${tells}`, 7000);
      if (id === 0) host.note("inked");
    } else if (ev.a === Print.Clean) {
      if (this.skin >= 0 && this.plates.some(Boolean) && host.room() === SHOP) playSfx("step");
      this.wipe();
    }
  }

  private onSheet(pad: number): boolean {
    const { me } = this.kit.l.host;
    return me.x > SHEET.x - 0.5 - pad && me.x < SHEET.x + SHEET.w - 0.5 + pad && me.y > SHEET.y - 0.5 - pad && me.y < SHEET.y + SHEET.h - 0.5 + pad;
  }

  tick(now: number, dt: number): void {
    const { host } = this.kit.l;
    if (this.wet && now > this.wet.until) this.wet = null;
    for (const [id, p] of this.lying) if (now > p.until) this.lying.delete(id);
    this.glide.tick(host, now, dt);
    const { me } = host, w = this.last, k = Math.min(1, dt * 10);
    if (dt > 0) {
      w.vx += ((me.x - w.x) / dt - w.vx) * k;
      w.vy += ((me.y - w.y) / dt - w.vy) * k;
    }
    [w.x, w.y] = [me.x, me.y];
    const mine = this.lying.get(0);
    if (!mine || !this.landAt) return;
    if (this.glide.on) this.land = { x: me.x, y: me.y };
    [mine.x, mine.y] = [this.land.x, this.land.y];
    const i = host.intent();
    // Whoever leans on the way down comes down crooked
    if (this.glide.on) this.tilt = Math.max(-0.35, Math.min(0.35, this.tilt + (host.me.dir === Dir.Up || host.me.dir === Dir.Down ? i.x : -i.y) * dt * 0.9));
    mine.rot = this.tilt;
    if (now < this.landAt) return;
    this.landAt = 0;
    host.shake(3, 160);
    host.send({ k: "print", x: this.land.x, y: this.land.y, a: Print.Flop, tx: this.tilt });
  }

  private flop(now: number): void {
    const { me } = this.kit.l.host, v = Math.hypot(this.last.vx, this.last.vy), far = FLOP + Math.min(12, v) * RUN;
    const [dx, dy] = v > 1 ? [this.last.vx / v, this.last.vy / v] : STEP[me.dir];
    this.glide.go(me, me.x + dx * far, me.y + dy * far, FLY_MS, now);
    this.land = { x: me.x, y: me.y };
    // Nobody takes off quite straight
    this.tilt = (Math.random() - 0.5) * 0.5;
    this.landAt = now + FLY_MS + SETTLE_MS;
    this.lying.set(0, { x: me.x, y: me.y, from: now, until: this.landAt + LIE_MS * 0.6, rot: 0, ink: this.wet!.ink });
    playSfx("boing");
  }

  footing(): boolean {
    // Wet feet, on paper
    return this.lying.has(0) || (this.wet !== null && this.onSheet(1.6));
  }

  holds(): boolean {
    return this.lying.has(0) && !this.glide.on;
  }

  hides(id: number): boolean {
    return this.lying.has(id);
  }

  act(): Act | null {
    const { host } = this.kit.l;
    if (this.lying.has(0)) return null;
    const ink = TUBS.findIndex((t) => Math.hypot(t.x - host.me.x, t.y - host.me.y) < TUB_REACH);
    if (ink >= 0 && this.wet?.ink !== ink) return {
      rank: 3, label: `Into the ${COLOURS[ink]}`, run: (now) => {
        if (now - this.pressedAt < 500) return;
        this.pressedAt = now;
        host.send({ k: "print", x: host.me.x, y: host.me.y, a: Print.Dip });
      },
    };
    return this.wet && this.onSheet(1.6) ? { rank: 4, label: "Flat on your front", run: (now) => this.flop(now) } : null;
  }

  slip(now: number): string | null {
    const n = this.plates.filter(Boolean).length;
    if (!this.wet) return n && n < INKS ? `${n} of ${INKS} colours are on the sheet` : null;
    const c = COLOURS[this.wet.ink]!;
    return `${c[0]!.toUpperCase()}${c.slice(1)} for ${Math.max(0, Math.ceil((this.wet.until - now) / 1000))} s · ${n} of ${INKS} colours are down · Lean to land straight`;
  }

  // ── Pictures ──

  private drops(x: number, y: number, ink: number, now: number): void {
    const drop = this.kit.ref(`ink${ink}`, 5, 5, (box) => {
      box(0, 1, 5, 3, hex(ink));
      box(1, 0, 3, 5, hex(ink));
      box(1, 1, 1, 1, hex(ink, 1));
    });
    this.kit.l.addFx(700, now, (u, _s, put) => {
      for (let i = 0; i < 16; i++) {
        const a = i * 2.4, r = (0.3 + (i % 4) * 0.25) * u;
        put(drop, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.6, 14 + Math.sin(u * Math.PI) * (16 + ((i * 7) % 18)) - u * 12, 5, 5, 0, 1 - u * u);
      }
    });
  }

  private tub(ink: number): SpriteRef {
    return this.kit.ref(`tub${ink}`, 44, 26, (box) => {
      box(1, 3, 42, 19, "#2a180f");
      box(4, 21, 36, 5, "#2a180f");
      box(3, 9, 38, 13, "#9a693c");
      for (let x = 7; x < 40; x += 7) box(x, 10, 1, 13, "#6d4525");
      box(3, 12, 38, 2, "#d8b25a");
      box(3, 19, 38, 2, "#d8b25a");
      box(4, 1, 36, 9, "#2a180f");
      box(2, 3, 40, 6, "#5b3a20");
      box(5, 3, 34, 6, hex(ink));
      box(10, 4, 14, 1, hex(ink, 1));
      box(27, 6, 7, 1, hex(ink, 1));
      box(33, 9, 3, 8, hex(ink));
      box(12, 9, 2, 5, hex(ink));
    });
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    TUBS.forEach((t, i) => solids.push({ ref: this.tub(i), x: t.x, y: t.y + 0.12, z: 12, w: 44, h: 26, rot: 0, bare: true }));
    for (const [id, p] of this.lying) {
      const sheet = this.kit.sheet(id), ref = slice(l, `${sheet}#ink${p.ink}`, Dir.Up, 1) ?? slice(l, sheet, Dir.Up, 1);
      if (!ref) continue;
      const u = Math.min(1, (now - p.from) / FLY_MS), up = id === 0 ? Math.sin(u * Math.PI) * 14 : 0;
      solids.push({ ref, x: p.x, y: p.y, z: 12 + up, w: 34, h: 32 - u * 4, rot: p.rot, bare: up < 1 });
    }
  }
}
