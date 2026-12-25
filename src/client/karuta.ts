/** Karuta in the Hieda hall (`shared/karuta.ts`): cards on the floor, people on the cards. */
import { CARDS, cardAt, DIVE, DIVE_MS, Karuta, LECTERN, LECTERN_REACH, POINTERS } from "../shared/karuta";
import { Dir } from "../shared/protocol";
import { CLASSROOM } from "../shared/terakoya";
import type { ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import { CARD_H, CARD_W, cardRef } from "./karuta_art";
import { CARDS as LINES, DEAD, NAMES, SWATS } from "./karuta_lines";
import { type Act, Glide, type Kit, Nudge, type Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** Letters a second. One knows most of them before the end. */
const VOICE = 17;
const LIE_MS = 520;
const STEP: Record<Dir, readonly [number, number]> = { [Dir.Down]: [0, -1], [Dir.Up]: [0, 1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] };
const DOOR = { x: 10.5, y: 0.4 } as const;
const OOPS = ["Wrong one.", "It is stuck to my face.", "They were SMILING at me.", "I had the right idea."];

interface Diver {
  x: number;
  y: number;
  tx: number;
  ty: number;
  at: number;
}

export class KarutaView implements Part {
  readonly room = CLASSROOM;
  readonly kinds = ["karuta"] as const;
  private floor: number[] = [];
  private dealtAt = 0;
  private read: { who: number; line: number; at: number } | null = null;
  /** What was said last, while everybody looks at it. */
  private told = "";
  private readonly won = new Map<number, number>();
  private readonly divers = new Map<number, Diver>();
  /** Card on their face. */
  private readonly stuck = new Map<number, number>();
  private readonly glide = new Glide();
  private readonly nudge = new Nudge();
  private pressedAt = -Infinity;
  private n = 0;

  constructor(private readonly kit: Kit, private readonly otherwise: () => boolean) {}

  reset(): void {
    this.floor = [];
    this.read = null;
    this.divers.clear();
    this.stuck.clear();
    this.won.clear();
    this.glide.stop();
    this.nudge.stop();
  }

  get playing(): boolean {
    return this.floor.length > 0;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit, { host } = l, to = ev.to ?? -1;
    switch (ev.a) {
      case Karuta.Deal:
        this.reset();
        this.floor = [...(ev.list ?? [])];
        this.dealtAt = ev.at ? now : -Infinity;
        this.told = "";
        if (!ev.at) return;
        playSfx("transit");
        return host.toast("Twelve cards, and a book that reads itself out. Whoever says the line is on one of them. X: throw yourself at it. The first hand counts, and so does the first face.", 7600);
      case Karuta.Read:
        this.stuck.clear();
        this.read = { who: to, line: ev.tx ?? 0, at: now - (ev.at ?? 0) * 1000 };
        return playSfx("talk");
      case Karuta.Dive:
        playSfx("boing");
        if (id !== 0) this.divers.set(id, { x: ev.x, y: ev.y, tx: ev.tx ?? ev.x, ty: ev.ty ?? ev.y, at: now });
        return;
      case Karuta.Took:
        return this.took(ev, id, to, now);
      case Karuta.Foul: {
        const card = this.floor[to];
        if (card !== undefined) this.stuck.set(id, card);
        playSfx("land");
        if (id === 0) host.say(OOPS[this.n++ % OOPS.length]!, 2200);
        return;
      }
      case Karuta.Bowled:
        l.spin(id, now + 700);
        l.hop(id, now);
        playSfx("headbutt");
        if (id === 0 && !this.divers.has(0)) this.nudge.give((ev.tx ?? 0) * 7, (ev.ty ?? 0) * 7, now, 500);
        return;
      case Karuta.Dead:
        this.read = null;
        this.stuck.clear();
        this.told = DEAD;
        return playSfx("gong");
      case Karuta.Over:
        return this.over(ev.list ?? []);
    }
  }

  private took(ev: ToyEvent, id: number, slot: number, now: number): void {
    const { l } = this.kit, { host } = l, card = this.floor[slot];
    if (card === undefined || card < 0) return;
    this.floor[slot] = -1;
    const line = this.read ? LINES[card]![this.read.line as 0 | 1 | 2] : "";
    this.read = null;
    this.stuck.clear();
    this.told = `“${line}” ${NAMES[card]!}, of course.`;
    const hand = ev.id ? 0 : (ev.at ?? 0), her = hand ? this.kit.resident(POINTERS[hand - 1]!) : null, p = cardAt(slot);
    if (ev.id) {
      this.won.set(id, (this.won.get(id) ?? 0) + 1);
      playSfx("taiko");
      host.shake(id === 0 ? 4 : 2, 160);
      if (id === 0) host.note("karuta");
      else host.toast(`${host.nameOf(ev.id) ?? "Somebody"} has ${NAMES[card]!}.`, 2200);
      return this.flies(card, p.x, p.y, ev.tx ?? 0, ev.ty ?? -1, now);
    }
    playSfx("stamp");
    if (her) {
      this.kit.says(her, SWATS[(hand - 1) as 0 | 1 | 2][(card + slot) % 4]!, now, 2600);
      this.points(her, p, now);
    }
    this.flies(card, p.x, p.y, (her?.x ?? p.x) < p.x ? 1 : -1, 0.2, now, false);
  }

  /** Off the floor, round the room, and out through the door. */
  private flies(card: number, x: number, y: number, dx: number, dy: number, now: number, out = true): void {
    const ref = cardRef(this.kit.l, card);
    if (!ref) return;
    this.kit.l.addFx(out ? 1000 : 620, now, (u, _s, put) => {
      const a = Math.min(1, u / 0.35), b = out ? Math.max(0, (u - 0.35) / 0.65) ** 1.5 : 0, k = 1 - u * (out ? 0.55 : 0.2);
      const mx = x + dx * 1.6 * a, my = y + dy * 1.6 * a;
      put(ref, mx + (DOOR.x - mx) * b, my + (DOOR.y - my) * b, 8 + Math.sin(u * Math.PI) * 46, CARD_W * k, CARD_H * k * (0.35 + 0.65 * Math.abs(Math.cos(u * 13))), u * 9, out ? 1 : 1 - u);
    });
  }

  /** She has not got up. */
  private points(her: { x: number; y: number }, p: { x: number; y: number }, now: number): void {
    const cane = this.kit.ref("cane", 34, 5, (box) => {
      box(0, 0, 34, 5, "#4c3a14");
      box(0, 1, 34, 3, "#d3b04c");
      box(0, 1, 34, 1, "#f2dc8c");
      box(16, 0, 2, 5, "#8f7426");
    });
    const dx = p.x - her.x, dy = p.y - her.y, d = Math.hypot(dx, dy), rot = Math.atan2(-dy, dx);
    this.kit.l.addFx(620, now, (u, _s, put) => {
      const k = u < 0.25 ? u / 0.25 : u > 0.7 ? (1 - u) / 0.3 : 1, n = Math.max(1, Math.ceil(d * k));
      for (let i = 0; i < n; i++) put(cane, her.x + (dx / d) * (i + 0.6), her.y + (dy / d) * (i + 0.6), 14 * (1 - i / Math.max(1, d)) + 3, 34, 5, rot);
    });
  }

  private over(list: number[]): void {
    const { host } = this.kit.l;
    this.floor = [];
    this.read = null;
    this.stuck.clear();
    const mine = this.won.get(0) ?? 0, [who, most] = list;
    if (most === undefined) return host.toast("Every card went to the pointer. It is made of bamboo, and it has had ten lives of practice.", 5600);
    playSfx("schoolbell");
    const name = who === host.myId() ? "You have" : `${host.nameOf(who!) ?? "Somebody"} has`;
    host.toast(`${name} ${most} of ${CARDS} cards${who !== host.myId() && mine ? `, and you have ${mine}` : ""}. The rest went to the pointer, or home. The floor has never been so clean.`, 6600);
    if (mine) host.note("karuta");
  }

  private send(a: Karuta, tx?: number, ty?: number): void {
    const { host } = this.kit.l;
    host.send({ k: "karuta", x: host.me.x, y: host.me.y, a, ...(tx === undefined ? {} : { tx, ty: ty ?? 0 }) });
  }

  private dive(now: number): void {
    if (now - this.pressedAt < 760) return;
    this.pressedAt = now;
    const { host } = this.kit.l, { me } = host, i = host.intent(), d = Math.hypot(i.x, i.y);
    const [dx, dy] = d > 0.3 ? [i.x / d, i.y / d] : STEP[me.dir];
    const tx = me.x + dx * DIVE, ty = me.y + dy * DIVE;
    this.send(Karuta.Dive, tx, ty);
    this.divers.set(0, { x: me.x, y: me.y, tx, ty, at: now });
    this.glide.go(me, tx, ty, DIVE_MS, now);
    playSfx("boing");
  }

  tick(now: number, dt: number): void {
    const { host } = this.kit.l;
    this.nudge.tick(host, now);
    this.glide.tick(host, now, dt);
    for (const [id, d] of this.divers) if (now - d.at > DIVE_MS + LIE_MS) this.divers.delete(id);
  }

  footing(): boolean {
    return this.divers.has(0) || this.nudge.on;
  }

  holds(): boolean {
    return this.divers.has(0) && !this.glide.on;
  }

  hides(id: number): boolean {
    return this.divers.has(id);
  }

  act(): Act | null {
    const { me } = this.kit.l.host;
    if (this.playing) return me.y < 9.6 ? { rank: 2, label: "Dive!", run: (now) => this.dive(now) } : null;
    return !this.otherwise() && Math.hypot(LECTERN.x - me.x, LECTERN.y - me.y) < LECTERN_REACH ? {
      rank: 6, label: "Lay out the cards", run: (now) => {
        if (now - this.pressedAt < 600) return;
        this.pressedAt = now;
        this.send(Karuta.Deal);
      },
    } : null;
  }

  slip(now: number): string | null {
    if (!this.playing) return null;
    const r = this.read;
    if (!r) return this.told || "Look at them while you can.";
    const line = LINES[r.who]?.[r.line as 0 | 1 | 2] ?? "", n = Math.floor(((now - r.at) / 1000) * VOICE);
    return `“${line.slice(0, n)}${n < line.length ? "…" : "”"}`;
  }

  // ── Pictures ──

  private get smear(): SpriteRef {
    return this.kit.ref("smear", 40, 12, (box) => {
      box(0, 2, 40, 1, "rgba(255,255,255,0.7)");
      box(8, 6, 32, 1, "rgba(255,255,255,0.5)");
      box(3, 10, 30, 1, "rgba(255,255,255,0.6)");
    });
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    this.floor.forEach((c, i) => {
      const ref = c < 0 ? null : cardRef(l, c), p = cardAt(i), u = Math.min(1, Math.max(0, (now - this.dealtAt - i * 130) / 320));
      if (!ref || u <= 0) return;
      const tilt = Math.sin(i * 7.3) * 0.09;
      if (u < 1) solids.push({ ref, x: LECTERN.x + (p.x - LECTERN.x) * u, y: LECTERN.y + (p.y - LECTERN.y) * u, z: 30 * (1 - u) + 10, w: CARD_W, h: CARD_H, rot: (1 - u) * 6, bare: true });
      else solids.push({ ref, x: p.x, y: p.y, z: 0, w: CARD_W, h: CARD_H, rot: tilt, flat: true, bare: true });
    });
    for (const [id, d] of this.divers) {
      const u = Math.min(1, (now - d.at) / DIVE_MS), k = 1 - (1 - u) ** 2, at = id === 0 ? l.host.me : { x: d.x + (d.tx - d.x) * k, y: d.y + (d.ty - d.y) * k };
      const ref = slice(l, this.kit.sheet(id), Dir.Up, 1), rot = Math.atan2(d.tx - d.x, d.ty - d.y);
      if (u < 1) solids.push({ ref: this.smear, x: at.x - (d.tx - d.x) * 0.25, y: at.y - (d.ty - d.y) * 0.25, z: 4, w: 40, h: 12, rot: Math.atan2(-(d.ty - d.y), d.tx - d.x), bare: true, alpha: 1 - u });
      if (ref) solids.push({ ref, x: at.x, y: at.y, z: 10 + Math.sin(u * Math.PI) * 9, w: 32, h: 32, rot, bare: u < 1 });
    }
    for (const [id, c] of this.stuck) {
      const p = l.where(id), ref = cardRef(l, c);
      if (p && ref && !this.divers.has(id)) l.board(ref, p.x + Math.sin(now * 0.004) * 0.03, p.y - 0.04, p.z + 27, CARD_W * 0.55, CARD_H * 0.55, Math.sin(now * 0.005) * 0.12);
    }
  }
}
