/** Not dry yet (`shared/ink.ts`): people in one colour, their faces on walls, and what hangs in front of Suzunaan. */
import { Wet } from "../shared/ink";
import { unpack } from "../shared/print";
import { Dir } from "../shared/protocol";
import { lookSprite, type ToyEvent } from "../shared/toys";
import type { Outing, OutingLender, Unit } from "./outings";
import { COLOURS, dyed, facePrint, portrait, PRINT_H, PRINT_W, stamped } from "./print_art";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const STEP: Record<Dir, readonly [number, number]> = { [Dir.Down]: [0, -1], [Dir.Up]: [0, 1], [Dir.Left]: [-1, 0], [Dir.Right]: [1, 0] };
const TOUCH = 0.85;
/** In front of the shop, to either side of its door, the newest one first. */
const PEGS = [{ x: 10.4, y: -20.6 }, { x: 5.6, y: -20.6 }] as const;
const BIG_W = 60, BIG_H = 44;
const YUCK = ["Is that your FACE?", "This was CLEAN.", "You are still wet!", "What have you got on— what have I got on?", "It does suit me.", "I will never get that out."];

export class InkView implements Outing {
  readonly solids: Solid[] = [];
  private readonly wet = new Map<number, { ink: number; until: number }>();
  private readonly faced = new Map<number, { ink: number; skin: number; until: number }>();
  private readonly walls: Array<{ x: number; y: number; ref: SpriteRef | null; skin: number; ink: number }> = [];
  private readonly made = new Set<string>();
  private readonly hung: number[][] = [];
  private readonly shown = new Map<string, SpriteRef>();
  private pushed = 0;
  private askedAt = 0;
  private toldAt = 0;
  private last = { x: 0, y: 0 };

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, own = (id: number): number => (id === host.myId() ? 0 : id), id = own(ev.id);
    if (ev.k === "hung") {
      if (!ev.list) return;
      if (this.hung[0]?.join() !== ev.list.join()) this.hung.unshift(ev.list);
      if (this.hung.length > PEGS.length) this.hung.pop();
      return;
    }
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 15;
    if (ev.a === Wet.Is) {
      if (ev.at) this.wet.set(id, { ink: ev.to ?? 0, until: now + ev.at * 1000 });
      else this.wet.delete(id);
      if (id === 0 && host.room() === "outside" && now - this.toldAt > 60_000) {
        this.toldAt = now;
        host.toast(`You are still ${COLOURS[ev.to ?? 0]}, and not dry. Whatever you walk into will remember you. So will whoever.`, 5600);
      }
    } else if (ev.a === Wet.Wall) {
      this.walls.push({ x: ev.x, y: ev.y, ref: null, skin: ev.skin, ink: ev.to ?? 0 });
      if (this.walls.length > 40) this.walls.shift();
      if (near) playSfx("stamp");
    } else if (ev.a === Wet.Face) {
      const to = own(ev.to ?? 0);
      this.faced.set(to, { ink: ev.tx ?? 0, skin: ev.skin, until: now + (ev.at ?? 30) * 1000 });
      if (near) playSfx("stamp");
      const e = to ? host.entities().get(to) : null;
      if (e?.isNpc) {
        e.chatText = YUCK[(e.id + ev.id) % YUCK.length]!;
        e.chatUntil = now + 3000;
      }
      this.l.hop(to, now);
      if (to === 0) host.toast(`${host.nameOf(ev.id) ?? "Somebody"} was not dry yet. You have their face on yours, in ${COLOURS[ev.tx ?? 0]}.`, 4600);
      if (id === 0) host.note("inked");
    }
  }

  forget(): void {
    this.wet.clear();
    this.faced.clear();
    this.walls.length = 0;
  }

  guise(id: number, sheet: string): string | null {
    if (!this.wet.size && !this.faced.size) return null;
    const now = performance.now(), w = this.wet.get(id), f = this.faced.get(id);
    if (!sheet.startsWith("characters/")) return null;
    if (w && w.until > now) return this.paint(`${sheet}#ink${w.ink}`, sheet, (ref) => dyed(ref, w.ink));
    if (!f || f.until < now) return null;
    const by = lookSprite(this.l.host.skins, f.skin), face = this.l.sprite(by);
    return face && by.startsWith("characters/") ? this.paint(`${sheet}#by${f.skin}.${f.ink}`, sheet, (ref) => stamped(ref, facePrint(face, f.ink))) : null;
  }

  private paint(key: string, sheet: string, how: (ref: SpriteRef) => HTMLCanvasElement): string | null {
    if (this.made.has(key)) return key;
    const ref = this.l.sprite(sheet);
    if (!ref) return null;
    this.l.clothe(key, how(ref));
    this.made.add(key);
    return key;
  }

  tick(now: number, outdoors: boolean): void {
    for (const [id, w] of this.wet) if (now > w.until) this.wet.delete(id);
    for (const [id, f] of this.faced) if (now > f.until) this.faced.delete(id);
    const { host } = this.l, { me } = host;
    if (!outdoors || !this.wet.has(0) || !host.free()) return;
    const i = host.intent(), went = Math.hypot(me.x - this.last.x, me.y - this.last.y);
    this.last = { x: me.x, y: me.y };
    this.pushed = Math.hypot(i.x, i.y) > 0.3 && went < 0.004 ? this.pushed || now : 0;
    if (now - this.askedAt < 900) return;
    for (const e of host.entities().values()) {
      if (Math.hypot(e.x - me.x, e.y - me.y) > TOUCH || this.faced.has(e.id) || this.wet.has(e.id)) continue;
      this.askedAt = now;
      return host.send({ k: "ink", x: me.x, y: me.y, a: Wet.Face, to: e.id });
    }
    if (!this.pushed || now - this.pushed < 140 || me.dir === Dir.Down) return;
    const [dx, dy] = STEP[me.dir];
    for (const d of [0.55, 0.8, 1.05]) {
      const x = me.x + dx * d, y = me.y + dy * d;
      if (host.grid.isWalkable(Math.round(x), Math.round(y)) || host.grid.isWater(Math.round(x), Math.round(y))) continue;
      this.askedAt = now;
      host.note("inked");
      return host.send({ k: "ink", x, y, a: Wet.Wall });
    }
  }

  unit(): Unit | null {
    return this.wet.size || this.walls.length ? { name: "ink", text: `${this.wet.size} not dry, ${this.walls.length} on walls` } : null;
  }

  ails(id: number): readonly string[] {
    const w = this.wet.get(id);
    return [...(w ? [`is ${COLOURS[w.ink]}`] : []), ...(this.faced.has(id) ? ["has somebody's face on theirs"] : [])];
  }

  // ── Pictures ──

  private picture(list: number[]): SpriteRef | null {
    const key = list.join(), had = this.shown.get(key);
    if (had) return had;
    const { skin, plates } = unpack(list), sheet = lookSprite(this.l.host.skins, skin), ref = this.l.sprite(sheet);
    if (!ref) return null;
    const k = 0.5, c = document.createElement("canvas"), w = PRINT_W * k + 12, h = PRINT_H * k + 18;
    c.width = w;
    c.height = h;
    const g = c.getContext("2d")!, rect = (x: number, y: number, rw: number, rh: number, ink: string): void => {
      g.fillStyle = ink;
      g.fillRect(x, y, rw, rh);
    };
    rect(4, 4, w - 8, h - 10, "#2a180f");
    rect(6, 6, w - 12, h - 14, "#f6ecd0");
    // Two sticks to roll it on
    for (const y of [0, h - 9]) {
      rect(0, y, w, 8, "#2a180f");
      rect(2, y + 1, w - 4, 6, "#a4693a");
      rect(2, y + 2, w - 4, 2, "#d59a62");
    }
    g.save();
    g.beginPath();
    g.rect(6, 8, w - 12, h - 17);
    g.clip();
    g.translate(6, 8);
    portrait(g, ref, sheet, plates, k);
    g.restore();
    rect(w - 20, h - 26, 9, 11, "#c0302f");
    rect(w - 18, h - 24, 5, 1, "#f6ecd0");
    rect(w - 18, h - 21, 5, 1, "#f6ecd0");
    const made = { img: c, sx: 0, sy: 0, w, h };
    if (this.shown.size > 6) this.shown.clear();
    this.shown.set(key, made);
    return made;
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    const far = (x: number, y: number): boolean => Math.abs(host.me.x - x) > 24 || Math.abs(host.me.y - y) > 20;
    this.hung.forEach((list, i) => {
      const p = PEGS[i]!, ref = far(p.x, p.y) ? null : this.picture(list);
      if (ref) this.solids.push({ ref, x: p.x, y: p.y, z: 34, w: BIG_W, h: BIG_H, rot: Math.sin(now * 0.0012 + i) * 0.02, bare: true });
    });
    for (const s of this.walls) {
      if (far(s.x, s.y)) continue;
      if (!s.ref) {
        const sheet = lookSprite(host.skins, s.skin), from = sheet.startsWith("characters/") ? this.l.sprite(sheet) : null;
        if (!from) continue;
        const img = facePrint(from, s.ink);
        s.ref = { img, sx: 0, sy: 0, w: img.width, h: img.height };
      }
      // On the front of whatever it was, at the height of a face
      this.solids.push({ ref: s.ref, x: s.x, y: Math.round(s.y) - 0.56, z: 27, w: 24, h: 20, rot: ((s.x * 37) % 1) * 0.3 - 0.15, bare: true });
    }
  }
}
