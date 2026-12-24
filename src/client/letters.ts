/** What has been said in the stacks (`letters.ts`, rules in `shared/letters.ts`): a heap of it, and the people in it. */
import { Cut, cutOf, DASH, DROP_SEC, rolled, Word } from "../shared/letters";
import { STACKS, VAULT } from "../shared/mansion";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import { type Act, type Kit, Nudge, type Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const FALL_SEC = 0.22;
const COUGH_MS = 1700;
/** Where it all goes. */
const GAP = { x: 31.5, y: 19.3 } as const;
/** With a chain on. */
const TOME = { x: 9.5, y: 5 } as const;
/** Each speaker has a colour of their own. */
const TINTS = ["#f4e6c8", "#ffc8c0", "#c8e0ff", "#d0f0c0", "#e8d0ff", "#ffe39a", "#c0f0ec"];
const HUSH = ["*COUGH* …Thank you.", "*cough cough COUGH*", "I said *silence*. *COUGH*", "That was all adverbs. *COUGH*"];
/** Said as a name: “an F”, “a B”. */
const AN = /^[aefhilmnorsx8]$/i;

const glyphs = new Map<string, SpriteRef>();

/** One character, cut out of something heavy. */
function glyph(cp: number, big: boolean, tint: number): SpriteRef {
  const key = `${cp}:${big}:${tint}`;
  let ref = glyphs.get(key);
  if (ref) return ref;
  if (glyphs.size > 400) glyphs.clear();
  const text = String.fromCodePoint(cp), c = document.createElement("canvas"), g = c.getContext("2d")!;
  const font = `700 ${big ? 30 : 19}px Georgia, "Hiragino Mincho ProN", "Songti SC", "Noto Serif CJK JP", serif`;
  g.font = font;
  const m = g.measureText(text);
  const left = Math.ceil(m.actualBoundingBoxLeft), up = Math.ceil(m.actualBoundingBoxAscent);
  c.width = Math.max(3, left + Math.ceil(m.actualBoundingBoxRight)) + 5;
  c.height = Math.max(3, up + Math.ceil(m.actualBoundingBoxDescent)) + 6;
  g.font = font;
  const put = (x: number, y: number, col: string) => {
    g.fillStyle = col;
    g.fillText(text, left + 2 + x, up + 2 + y);
  };
  for (const [x, y] of [[-1, 0], [1, 0], [0, -1], [-1, 2], [1, 2], [0, 3]] as const) put(x, y, "#1c1024");
  put(0, 1, "#8a7488");
  put(0, 0, TINTS[tint % TINTS.length]!);
  glyphs.set(key, (ref = { img: c, sx: 0, sy: 0, w: c.width, h: c.height }));
  return ref;
}

interface Letter {
  cut: Cut;
  big: boolean;
  len: number;
  ref: SpriteRef;
  x: number;
  y: number;
  at: number;
  from: { x: number; y: number } | null;
  going: { x: number; y: number; dx: number; dy: number; far: number; at: number } | null;
  spun: number;
  down: number;
  downAt: number;
  /** On top of how many others. */
  up: number;
  thud: boolean;
  swung: number;
  tilt: number;
}

export class LettersView implements Part {
  readonly room = null;
  readonly kinds = ["word"] as const;
  private readonly letters = new Map<number, Letter>();
  private blown: { all: Letter[]; at: number } | null = null;
  private readonly air = new Map<number, { at: number; ms: number; high: number }>();
  private readonly deep = new Map<number, number>();
  private readonly nudge = new Nudge();
  private countedAt = 0;
  private spokeAt = -Infinity;
  private coughs = 0;
  /** The last thing we said in here, and what the book with the chain on is saying. */
  private mine = "";
  private told: { text: string; until: number } | null = null;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.letters.clear();
    this.deep.clear();
    this.air.clear();
    this.blown = null;
    this.nudge.stop();
  }

  private get here(): boolean {
    const room = this.kit.l.host.room();
    return room === STACKS || room === VAULT;
  }

  private spot(l: Letter, clock: number): { x: number; y: number; went: number } {
    const g = l.going;
    if (!g) return { x: l.x, y: l.y, went: 0 };
    const s = rolled(g.far, clock - g.at);
    return { x: g.x + g.dx * s, y: g.y + g.dy * s, went: s };
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    const clock = host.clockSec(now), to = ev.to ?? 0, at = ev.at ?? clock;
    switch (ev.a) {
      case Word.Fresh:
        return this.reset();
      case Word.Fall: {
        const cp = ev.tx ?? 63, big = (to & 1) === 1, cut = cutOf(cp), len = ev.ty ?? 1;
        const p = at > clock - 0.2 ? l.where(id) : null;
        let up = 0;
        for (const o of this.letters.values()) if (Math.abs(o.x - ev.x) < 0.45 && Math.abs(o.y - ev.y) < 0.35) up++;
        const ref = cut === Cut.Plank ? this.plank(len) : glyph(cp, big, ev.skin);
        this.letters.set(to >> 1, { cut, big, len, ref, x: ev.x, y: ev.y, at, from: p && { x: p.x, y: p.y }, going: null, spun: 0, down: 0, downAt: 0, up: Math.min(up, 7), thud: p === null, swung: -Infinity, tilt: (((to * 37) % 11) / 11 - 0.5) * 0.5 });
        // Once for the lot
        if (id === 0 && now - this.spokeAt > 500) host.note("letters");
        if (id === 0) {
          this.mine = (now - this.spokeAt > 200 ? "" : this.mine) + (cut === Cut.Plank ? "-" : String.fromCodePoint(cp));
          this.spokeAt = now;
        }
        return;
      }
      case Word.Move: {
        const o = this.letters.get(to);
        if (!o) return;
        const dx = (ev.tx ?? ev.x) - ev.x, dy = (ev.ty ?? ev.y) - ev.y, far = Math.hypot(dx, dy);
        const was = this.spot(o, clock);
        o.spun += was.went * (o.going && o.going.dx < 0 ? -1 : 1);
        o.x = ev.x + dx;
        o.y = ev.y + dy;
        o.up = 0;
        o.going = far > 0.05 ? { x: ev.x, y: ev.y, dx: dx / far, dy: dy / far, far, at } : null;
        return;
      }
      case Word.Topple: {
        const o = this.letters.get(to);
        if (!o) return;
        o.down = ev.tx ?? 1;
        o.downAt = at;
        if (clock - at < 1) playSfx("step");
        return;
      }
      case Word.Spring:
        this.up(id, now, 640, 58);
        playSfx("boing");
        if (id !== 0) return;
        this.nudge.give((ev.tx ?? 0) * 8, (ev.ty ?? 0) * 8, now, 640);
        return this.kit.once("spring", "You have trodden on an S. They are mostly spring.", 3400);
      case Word.Skid:
        l.spin(id, now + 620);
        playSfx("step");
        if (id !== 0) return;
        this.nudge.give((ev.tx ?? 0) * 8.5, (ev.ty ?? 0) * 8.5, now, 900);
        return this.kit.once("skid", "Somebody has left a sentence unfinished on the floor, and you have found the full stop.", 4200);
      case Word.Fling: {
        const p = this.letters.get(to);
        if (p) p.swung = now;
        this.up(id, now, 1150, 130);
        l.spin(id, now + 900);
        playSfx("headbutt");
        if (id !== 0) return;
        host.shake(4, 220);
        this.nudge.give((ev.tx ?? 1) * 9, 0, now, 1150);
        host.note("letters");
        return host.toast("Something was said at the other end of the plank, and you were at this one.", 4000);
      }
      case Word.Bonk: {
        l.hop(id, now);
        playSfx("headbutt");
        const o = this.letters.get(to);
        if (id !== 0) return;
        host.shake(3, 180);
        if (ev.tx || ev.ty) this.nudge.give((ev.tx ?? 0) * 6, (ev.ty ?? 0) * 6, now, 520);
        return host.toast(o ? `You have been hit by ${this.called(o)}.` : "You have been hit by something somebody said.", 2600);
      }
      case Word.Dig:
        l.hop(id, now);
        return playSfx("land");
      case Word.Gone:
        this.letters.delete(to);
        return;
      case Word.Cough:
        this.blown = { all: [...this.letters.values()], at: now };
        this.letters.clear();
        this.deep.clear();
        this.cough(now);
    }
  }

  private called(l: Letter): string {
    for (const [key, ref] of glyphs) if (ref === l.ref) {
      const c = String.fromCodePoint(Number(key.slice(0, key.indexOf(":"))));
      return `${AN.test(c) ? "an" : "a"} ${c}`;
    }
    return "a plank";
  }

  private cough(now: number): void {
    const { host } = this.kit.l;
    playSfx("gap");
    host.shake(6, 420);
    const her = this.kit.resident("patchouli");
    this.kit.says(her, HUSH[this.coughs++ % HUSH.length]!, now, 4200);
    if (her) {
      const dx = host.me.x - her.x, dy = host.me.y - her.y, d = Math.hypot(dx, dy) || 1;
      if (d < 11) this.nudge.give((dx / d) * 8, (dy / d) * 8, now, 700);
    }
    this.kit.once("cough", her ? "Patchouli coughs. Everything that has been said goes out under the far door, and it is quiet again." : "Somebody coughs, behind a great many shelves, and it all goes out under the far door.", 5200);
  }

  private up(id: number, at: number, ms: number, high: number): void {
    this.air.set(id, { at, ms, high });
  }

  tick(now: number): void {
    const { l } = this.kit;
    const { host } = l;
    this.nudge.tick(host, now);
    for (const [id, a] of this.air) if (now - a.at > a.ms) this.air.delete(id);
    if (this.blown && now - this.blown.at > COUGH_MS) this.blown = null;
    if (!this.here) return;
    if (host.room() === STACKS) this.kit.once("hush", "It is very quiet in here. Somebody ought to say something.", 5200);
    else this.kit.once("vault", "So this is where it goes. All of it. You can see one or two of your own.", 5200);
    if (now - this.countedAt < 160) return;
    this.countedAt = now;
    this.deep.clear();
    const clock = host.clockSec(now);
    const sink = (id: number, x: number, y: number) => {
      let n = 0;
      for (const o of this.letters.values()) if (clock > o.at && !o.going && Math.hypot(o.x - x, o.y - y) < 0.95) n += o.big ? 1.5 : 1;
      if (n > 6) this.deep.set(id, Math.min(1, (n - 6) / 7));
    };
    sink(0, host.me.x, host.me.y);
    for (const e of host.entities().values()) if (!e.isNpc) sink(e.id, e.x, e.y);
    if (this.deep.get(0) === 1) this.kit.once("deep", "You are up to the neck in it.", 3200);
  }

  footing(): boolean {
    return this.nudge.on;
  }

  pace(): number {
    return 1 - (this.deep.get(0) ?? 0) * 0.6;
  }

  holds(): boolean {
    return this.deep.get(0) === 1;
  }

  hides(id: number): boolean {
    return this.deep.get(id) === 1;
  }

  z(id: number, now: number): number {
    const a = this.air.get(id);
    if (!a) return 0;
    const u = (now - a.at) / a.ms;
    return u < 1 ? u * (1 - u) * 4 * a.high : 0;
  }

  act(): Act | null {
    const { host } = this.kit.l;
    if (host.room() === VAULT && (this.deep.get(0) ?? 0) < 0.5 && Math.hypot(host.me.x - TOME.x, host.me.y - TOME.y) < 2) return { rank: 6, label: "Put an ear to it", run: () => this.listen() };
    if (!this.here || (this.deep.get(0) ?? 0) < 0.5) return null;
    return { rank: this.deep.get(0) === 1 ? 1 : 8, label: "Dig yourself out", run: () => host.send({ k: "word", x: host.me.x, y: host.me.y, a: Word.Dig }) };
  }

  /** It has been listening as well. */
  private listen(): void {
    const { host } = this.kit.l;
    const back = [...this.mine.toLowerCase()].reverse().join("");
    this.told = { text: back ? `…${back}…` : "…", until: performance.now() + 4200 };
    playSfx("talk");
    host.toast(back ? "It is your own voice, from the other side." : "It is holding its breath. It would like you to go first.", 4200);
  }

  draw(now: number, solids: Solid[]): void {
    if (!this.here) return;
    const { l } = this.kit;
    if (this.told && now < this.told.until && l.host.room() === VAULT) l.words(this.told.text, TOME.x, TOME.y, 30);
    const { host } = l;
    const clock = host.clockSec(now);
    for (const o of this.letters.values()) this.one(o, clock, now, solids);
    for (const [id, d] of this.deep) {
      if (d < 1) continue;
      const p = l.where(id);
      const head = p && slice(l, this.kit.sheet(id), Dir.Down, 1, 0, 21);
      if (head) solids.push({ ref: head, x: p.x, y: p.y - 0.3, z: 40 + Math.sin(now * 0.005) * 0.8, w: 32, h: 21, rot: Math.sin(now * 0.003) * 0.06, bare: true });
    }
    const b = this.blown;
    if (!b) return;
    const u = (now - b.at) / COUGH_MS;
    b.all.forEach((o, i) => {
      const v = Math.min(1, Math.max(0, (u - (i % 9) * 0.03) / 0.75)), e = v * v * (3 - 2 * v);
      if (v >= 1) return;
      const x = o.x + (GAP.x - o.x) * e, y = o.y + (GAP.y - o.y) * e + Math.sin(v * 6 + i) * (1 - v) * v * 3;
      const z = 8 + Math.sin(v * Math.PI) * (26 + (i % 7) * 9), k = 1 - e * 0.5;
      solids.push({ ref: o.ref, x, y, z, w: o.ref.w * k, h: o.ref.h * (v > 0.85 ? 0.4 : k), rot: v * (i % 2 ? 11 : -9), bare: true });
    });
  }

  private one(o: Letter, clock: number, now: number, solids: Solid[]): void {
    const { w, h } = o.ref;
    const early = o.at - clock;
    if (early > 0) {
      if (early > DROP_SEC || !o.from) return;
      const u = 1 - early / DROP_SEC;
      const k = 0.35 + u * 0.65;
      solids.push({ ref: o.ref, x: o.from.x + (o.x - o.from.x) * u, y: o.from.y + (o.y - o.from.y) * u - 0.04, z: 26 * (1 - u) + Math.sin(u * Math.PI) * 38 + h / 2, w: w * k, h: h * k, rot: (1 - u) * 4, bare: true });
      return;
    }
    if (!o.thud) {
      o.thud = true;
      const { me } = this.kit.l.host;
      if (Math.hypot(me.x - o.x, me.y - o.y) < 9) {
        playSfx(o.big ? "headbutt" : "step");
        if (o.big) this.kit.l.host.shake(1.6, 90);
      }
    }
    const p = this.spot(o, clock);
    if (o.going && p.went >= o.going.far - 0.001) {
      o.spun += o.going.far * (o.going.dx < 0 ? -1 : 1);
      o.going = null;
      p.went = 0;
    }
    const bounce = -early < 0.24 ? Math.abs(Math.sin((-early / 0.24) * Math.PI)) * 5 : 0;
    let rot = o.tilt, z = h * 0.42, dx = 0;
    if (o.cut === Cut.Round) {
      rot = ((o.spun + p.went * (o.going && o.going.dx < 0 ? -1 : 1)) * 32) / (h / 2);
      z = h / 2 - 1;
    } else if (o.cut === Cut.Tall) {
      const u = o.down ? Math.min(1, (clock - o.downAt) / FALL_SEC) : 0;
      rot = o.down * u * u * (Math.PI / 2);
      z = (h / 2) * Math.cos(rot) + (w / 2) * Math.abs(Math.sin(rot)) - 1;
      dx = (Math.sin(rot) * h) / 2;
    } else if (o.cut === Cut.Plank) {
      const s = now - o.swung;
      rot = s < 700 ? Math.sin((s / 700) * Math.PI) * 0.35 : 0;
      z = h / 2;
    } else if (o.going) {
      z += Math.abs(Math.sin(p.went * 4)) * 9;
      rot += p.went * 2;
    }
    solids.push({ ref: o.ref, x: p.x + dx / 32, y: p.y, z: z + bounce + o.up * 4, w, h, rot, bare: o.up > 0 || o.cut !== Cut.Tall });
  }

  /** So many dashes in a row. */
  private plank(len: number): SpriteRef {
    const w = Math.round(len * DASH * 32);
    return this.kit.ref(`plank${len}`, w, 9, (box) => {
      box(0, 0, w, 9, "#1c1024");
      box(1, 1, w - 2, 4, "#c89a68");
      box(1, 1, w - 2, 1, "#efcb98");
      box(1, 5, w - 2, 3, "#8a5c38");
      for (let x = 9; x < w - 4; x += 16) box(x, 2, 6, 1, "#a87a4c");
    });
  }
}
