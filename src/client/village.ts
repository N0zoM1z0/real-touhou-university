/** The village that was never there (`shared/village.ts`): grass, and walls one finds with one's nose. */
import { HOUSE_AT, HOUSES, inVillage, KNOCK_REACH, VILLAGE, villageGone } from "../shared/village";
import type { ToyEvent } from "../shared/toys";
import type { Floor, Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef, WorldEntityDef } from "./sprites";
import type { Solid } from "./strays";

const PX = 16;
/** How long a wall remembers that it was touched. */
const CHALK_MS = 9000;
/** How much of it, in pixels. */
const CHALK_R = 84;
const BLOCK = 16;
const ANSWERS = [
  ["There is nobody here.", "There has never been anybody here.", "Who would live in a field?", "The person who is not here is asleep.", "…Akyuu says she will remember this."],
  ["There is nobody here.", "There has never been a bookshop here.", "We are closed. Also, we are not.", "…Is it about the book you borrowed?", "It was due on Tuesday. Good night."],
  ["Nobody is up here.", "Don.", "That was the wind. The wind has rhythm.", "Nobody will be playing until morning.", "…Don don."],
] as const;
const GUARD = ["There is no village here. Walk on.", "I have eaten nothing.", "A field. A very ordinary field.", "Mind the… mind the grass."];
const OW = ["Ow.", "OW.", "That is a wall.", "My nose!"];
/** Not hers to eat: they are part of the timetable, or of somebody's toy. */
const KEPT = /cable_tower|bus_stop|miracle_mallet|yukari_rope|bamboo|dragon/;

interface Block {
  ref: SpriteRef;
  x: number;
  y: number;
  z: number;
}

export class VillageView implements Outing {
  readonly solids: Solid[] = [];
  private gone = false;
  private hidden: WorldEntityDef[] = [];
  private readonly walls = new Map<string, WorldEntityDef>();
  private readonly chalk = new Map<string, Block[]>();
  private readonly touched: Array<{ e: WorldEntityDef; x: number; y: number; at: number }> = [];
  /** Whom one has bumped into tonight, and may knock at. */
  private readonly met = new Set<number>();
  private readonly said = new Map<number, { text: string; at: number }>();
  private grass: Floor | null = null;
  private noseAt = 0;
  private guardAt = 0;
  private askedAt = 0;
  private told = false;
  /** Somebody has explained the grass. */
  private greeted = false;

  constructor(private readonly l: OutingLender) {}

  nowhere(x: number, y: number): boolean {
    return this.gone && inVillage(x, y);
  }

  private flip(): void {
    const { host } = this.l;
    this.gone = !this.gone;
    this.touched.length = 0;
    this.met.clear();
    this.greeted = false;
    if (!this.gone) {
      this.hidden = [];
      this.walls.clear();
      host.vanish("village", null);
      if (host.room() === "outside" && inVillage(host.me.x, host.me.y)) host.toast("There is a village here. There has always been a village here.", 4200);
      return;
    }
    this.hidden = host.things().filter((e) => e.sprite && e.kind !== "npc" && inVillage(e.x, e.y) && !KEPT.test(e.sprite));
    for (const e of this.hidden) for (const [dx, dy] of e.footprint ?? [[0, 0]]) this.walls.set(`${e.x + dx!},${e.y + dy!}`, e);
    host.vanish("village", new Set(this.hidden.map((e) => e.id)));
    this.grass ??= this.sow();
  }

  /** On the first step into it, one last look at where everything was. */
  private greet(now: number): void {
    this.greeted = true;
    playSfx("gap");
    for (const e of this.hidden) this.touched.push({ e, x: e.x, y: e.y, at: now - CHALK_MS * 0.55 });
    this.l.host.toast("Keine has eaten the village, to be on the safe side. The moon is wrong tonight. The walls have not been told.", 6000);
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    if (villageGone(host.clockSec(now)) !== this.gone) this.flip();
    if (!this.gone || !outdoors) return;
    while (this.touched.length > 0 && now - this.touched[0]!.at > CHALK_MS) this.touched.shift();
    const { me } = host;
    if (!this.greeted && inVillage(me.x, me.y)) this.greet(now);
    if (now > this.guardAt && inVillage(me.x, me.y)) {
      this.guardAt = now + 9000;
      for (const e of host.entities().values()) if (e.isNpc && e.name === "Dean Keine" && Math.hypot(e.x - me.x, e.y - me.y) < 6) {
        e.chatText = GUARD[Math.floor(now / 9000) % GUARD.length]!;
        e.chatUntil = now + 3200;
      }
    }
    const way = host.intent();
    if ((!way.x && !way.y) || me.moving || now < this.noseAt || !host.free()) return;
    const x = Math.round(me.x + Math.sign(way.x)), y = Math.round(me.y + Math.sign(way.y));
    const wall = this.walls.get(`${x},${y}`);
    if (!wall || host.grid.isWalkable(x, y)) return;
    this.noseAt = now + 1100;
    this.touched.push({ e: wall, x: (me.x + x) / 2, y: (me.y + y) / 2, at: now });
    if (this.touched.length > 24) this.touched.shift();
    playSfx("headbutt");
    host.shake(2, 120);
    host.say(OW[Math.floor(now / 1100) % OW.length]!, 1100);
    const i = (HOUSES as readonly string[]).indexOf(wall.id);
    if (i >= 0) this.met.add(i);
    if (this.told) return;
    this.told = true;
    host.note("village");
    host.toast(i >= 0 ? "You have found a house, with your nose. One could knock. (X)" : "You have found something, with your nose. It is still exactly where it was.", 4600);
  }

  // ── Knocking ──

  private get door(): number {
    const { host } = this.l;
    if (!this.gone || !host.free()) return -1;
    return HOUSE_AT.findIndex((h, i) => this.met.has(i) && Math.hypot(h.x - host.me.x, h.y - host.me.y) <= KNOCK_REACH - 0.3);
  }

  label(): string | null {
    return this.door >= 0 ? "Knock" : null;
  }

  use(now: number): boolean {
    const i = this.door;
    if (i < 0) return false;
    if (now - this.askedAt < 950) return true;
    this.askedAt = now;
    const { host } = this.l;
    host.send({ k: "knock", x: host.me.x, y: host.me.y, to: i });
    return true;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const i = ev.to ?? 0;
    if (Math.hypot(ev.x - host.me.x, ev.y - host.me.y) > 14 || !ANSWERS[i]) return;
    playSfx("taiko");
    window.setTimeout(() => playSfx("taiko"), 170);
    this.said.set(i, { text: ANSWERS[i][(ev.a ?? 0) % ANSWERS[i].length]!, at: now + 600 });
  }

  // ── Pictures ──

  floor(): Floor | null {
    return this.gone ? this.grass : null;
  }

  /** A meadow where the streets were, ragged at the edge. */
  private sow(): Floor | null {
    const land = this.l.host.land();
    if (!land) return null;
    const canvas = document.createElement("canvas");
    canvas.width = land.w * PX;
    canvas.height = land.h * PX;
    const g = canvas.getContext("2d")!;
    const rnd = (x: number, y: number) => {
      const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return s - Math.floor(s);
    };
    const x0 = (VILLAGE.x0 - land.x) * PX, x1 = (VILLAGE.x1 + 1 - land.x) * PX;
    const y0 = (land.y + land.h - 1 - VILLAGE.y1) * PX, y1 = (land.y + land.h - VILLAGE.y0) * PX;
    const img = g.createImageData(x1 - x0, y1 - y0);
    const px = new Uint32Array(img.data.buffer);
    for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) {
      const edge = Math.min(x, y, img.width - 1 - x, img.height - 1 - y);
      const tx = land.x + (x0 + x) / PX, ty = land.y + land.h - 1 - Math.floor((y0 + y) / PX);
      if ("WBN".includes(this.l.host.tileCode(Math.floor(tx), ty)) || edge < 7 + Math.sin(x * 0.11 + y * 0.09) * 3 + Math.sin(x * 0.037 - y * 0.05) * 4 + rnd(x >> 1, y >> 1) * 4) continue;
      const n = rnd(x, y), wave = Math.sin(x * 0.045 + Math.sin(y * 0.06) * 2) + Math.sin(y * 0.071);
      // ABGR
      px[y * img.width + x] = n > 0.997 ? 0xff9ad8d2 : n > 0.94 ? 0xff4f9a63 : wave > 0.9 ? 0xff47894f : wave < -0.9 ? 0xff366f3f : n < 0.12 ? 0xff34693c : 0xff3f7d48;
    }
    g.putImageData(img, x0, y0);
    // Tufts, all leaning the same way
    for (let i = 0; i < 620; i++) {
      const x = Math.round(x0 + 8 + rnd(i, 1) * (img.width - 16)), y = Math.round(y0 + 8 + rnd(i, 2) * (img.height - 16));
      g.fillStyle = i % 3 ? "#6cb060" : "#2c5a34";
      g.fillRect(x, y, 1, 3);
      g.fillRect(x + 1, y - 2, 1, 3);
      g.fillRect(x - 2, y + 1, 1, 2);
      if (i % 9) continue;
      g.fillStyle = i % 2 ? "#f2e7a0" : "#e9f1ff";
      g.fillRect(x + 1, y - 3, 2, 1);
    }
    return { canvas, rev: 1, alpha: 1 };
  }

  /** The edge of its picture in chalk, cut into squares so that one can feel along it. */
  private outline(e: WorldEntityDef): Block[] {
    let out = this.chalk.get(e.id);
    if (out) return out;
    const ref = this.l.sprite(e.sprite!);
    if (!ref) return [];
    out = [];
    const c = document.createElement("canvas");
    c.width = ref.w;
    c.height = ref.h;
    const g = c.getContext("2d", { willReadFrequently: true })!;
    g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 0, 0, ref.w, ref.h);
    const img = g.getImageData(0, 0, c.width, c.height), was = new Uint8ClampedArray(img.data);
    const full = (x: number, y: number) => x >= 0 && y >= 0 && x < c.width && y < c.height && was[(y * c.width + x) * 4 + 3]! > 100;
    const lum = (x: number, y: number) => {
      const i = (y * c.width + x) * 4;
      return full(x, y) ? was[i]! * 0.3 + was[i + 1]! * 0.59 + was[i + 2]! * 0.11 : 0;
    };
    const used = new Set<number>();
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
      const i = (y * c.width + x) * 4;
      const rim = full(x, y) && [1, 2].some((d) => !full(x - d, y) || !full(x + d, y) || !full(x, y - d) || !full(x, y + d));
      const crease = full(x, y) && Math.abs(lum(x, y) - lum(x, y - 1)) > 78 && (x + y) % 3 !== 0;
      img.data[i] = 236;
      img.data[i + 1] = 244;
      img.data[i + 2] = 255;
      img.data[i + 3] = rim ? 255 : crease ? 170 : 0;
      if (rim || crease) used.add(Math.floor(y / BLOCK) * 1000 + Math.floor(x / BLOCK));
    }
    g.putImageData(img, 0, 0);
    const px = e.pivotX ?? ref.w / 2, py = e.pivotY ?? ref.h / 2;
    for (const k of used) {
      const bx = (k % 1000) * BLOCK, by = Math.floor(k / 1000) * BLOCK;
      const w = Math.min(BLOCK, ref.w - bx), h = Math.min(BLOCK, ref.h - by);
      out.push({ ref: { img: c, sx: bx, sy: by, w, h }, x: e.x + (e.offX ?? 0) + (bx + w / 2 - px) / 32, y: e.y + (e.offY ?? 0), z: ref.h - py - by - h / 2 });
    }
    this.chalk.set(e.id, out);
    return out;
  }

  private slot: SpriteRef | null = null;

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (!this.gone || host.room() !== "outside") return;
    // Each square once, as bright as the freshest touch makes it
    const lit = new Map<Block, number>();
    for (const t of this.touched) {
      const k = Math.min(1, (CHALK_MS - (now - t.at)) / 2600);
      if (k <= 0) continue;
      const wide = t.x === t.e.x && t.y === t.e.y;
      for (const b of this.outline(t.e)) {
        const d = Math.hypot((b.x - t.x) * 32, (b.y - t.y) * 32 + b.z);
        const a = wide ? k * 0.8 : k * Math.min(1, (CHALK_R - d) / 22);
        if (a > 0.05 && a > (lit.get(b) ?? 0)) lit.set(b, a);
      }
    }
    for (const [b, a] of lit) this.solids.push({ ref: b.ref, x: b.x, y: b.y, z: b.z, w: b.ref.w, h: b.ref.h, rot: 0, bare: true, alpha: a });
    for (const [i, s] of this.said) {
      const t = now - s.at;
      if (t > 3000) this.said.delete(i);
      if (t < 0 || t > 3000) continue;
      const h = HOUSE_AT[i]!;
      // A slot opens in the night, and somebody looks out of it
      this.slot ??= this.l.art(26, 12, (box) => {
        box(0, 0, 26, 12, "#3a2414");
        box(2, 2, 22, 8, "#ffd98a");
        for (const x of [7, 16]) {
          box(x, 3, 4, 6, "#fffaf0");
          box(x + 1, 4, 2, 4, "#1c1311");
        }
      });
      const open = Math.min(1, t / 160, (3000 - t) / 160);
      this.solids.push({ ref: this.slot, x: h.x, y: h.y - 0.56, z: 34, w: 26, h: 12 * open, rot: 0, bare: true });
      this.l.light(h.x, h.y - 0.56, 34);
      this.l.words(s.text, h.x, h.y - 0.56, 46);
    }
  }
}
