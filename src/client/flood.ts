/** Everything under water (`shared/flood.ts`), and Murasa, who has never been happier. */
import { ANCHOR, ANCHOR_REACH, DRAIN_MS, Flood, HIGH_MS, RISE_MS, TUGS, WHIRL } from "../shared/flood";
import { hash } from "../shared/field";
import { Dir } from "../shared/protocol";
import { Flight, type ToyEvent } from "../shared/toys";
import type { Floor, Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { tone } from "./tones";

const MURASA = "characters/murasa.png";
/** Beside the chain, where she can see everybody. */
const POST = { x: 4.7, y: 20.9 } as const;
/** Picture dots to a tile. */
const PX = 8;
const DUNKED_MS = 1500;
const OUT = 0.7;
const PLEASE = ["Excuse me. You would not have a ladle on you?", "Only a small one. For… soup.", "Lend me a ladle. Lend me a ladle. LEND ME A LADLE.", "Everybody always asks why. Nobody ever asks how deep."];
const GLEE = ["Everybody in! It's LOVELY!", "One more ladleful! And one more!", "She floats! My ship! She was right!", "Nobody drowns. I checked. Twice.", "Is that the library? Say hello to the fish!"];
const WET = ["My tea has got bigger.", "I left the window open…", "Is this on the timetable?", "I can see my house from here! It is under me!", "Has anybody given somebody a ladle?", "I can walk on the lake! We are ALL the lake!"];

export class FloodView implements Outing {
  readonly solids: Solid[] = [];
  private since = 0;
  private drainAt = 0;
  private tugs = 0;
  private readonly dunked = new Map<number, number>();
  private readonly going = new Map<number, { x: number; y: number; from: { x: number; y: number }; thrown: boolean }>();
  private water: Floor | null = null;
  private pressedAt = 0;
  private spokeAt = 0;
  private lapAt = 0;
  private asks = 0;
  private tuggedAt = -Infinity;

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = ev.id === host.myId() ? 0 : ev.id;
    switch (ev.a) {
      case Flood.Ladle:
        this.since = now - (ev.at ?? 0);
        this.drainAt = this.tugs = 0;
        if (ev.at) return;
        playSfx("splash");
        host.toast(id === 0 ? "“THANK you,” says Murasa, and begins to pour. It is a small ladle. It does not seem to matter." : `${host.nameOf(ev.id) ?? "Somebody"} has given Murasa a ladle. One does not give Murasa a ladle.`, 6400);
        if (id === 0) host.note("ladle");
        return this.l.react(host.me.x, host.me.y, 11, 3, WET, now + 4200);
      case Flood.Tug:
        this.tugs = ev.to ?? 0;
        if (!ev.id) return;
        this.tuggedAt = now;
        if (this.near()) tone(120 + this.tugs * 5, 90 + this.tugs * 5, 0.09, 0.16, "square");
        return;
      case Flood.Dunk:
        this.dunked.set(id, now);
        if (this.near()) playSfx("splash");
        if (id === 0) host.toast("A ladleful, over your head. “Hands off my plug,” says Murasa, kindly.", 3000);
        return;
      case Flood.Ebb:
        this.ebb(now);
        return host.toast("The ladle has worn through. The water looks for somewhere else to be.", 5000);
      case Flood.Plug: {
        const list = ev.list ?? [];
        this.ebb(now);
        for (let i = 0; i + 2 < list.length; i += 3) {
          const who = list[i] === host.myId() ? 0 : list[i]!, p = this.l.where(who);
          if (p) this.going.set(who, { x: list[i + 1]! - 64, y: list[i + 2]! - 64, from: { x: p.x, y: p.y }, thrown: false });
        }
        playSfx("transit");
        for (let i = 0; i < 9; i++) tone(500 - i * 40, 160 - i * 9, 0.34, 0.13, "sawtooth", i * 0.38);
        return host.toast(this.going.has(0) ? "POP. The plug is out, and you are going the same way as everything else." : "POP. Somebody has pulled the plug out of the campus.", 5200);
      }
    }
  }

  private ebb(now: number): void {
    this.since = 0;
    this.drainAt = now + DRAIN_MS;
    // One was standing on it
    const { host } = this.l;
    if (host.room() === "outside" && host.grid.isWater(Math.round(host.me.x), Math.round(host.me.y)) && !this.l.frozen(Math.round(host.me.x), Math.round(host.me.y))) window.setTimeout(() => host.soak("There used to be more of it."), DRAIN_MS * 0.6);
  }

  forget(): void {
    this.since = this.drainAt = 0;
    this.going.clear();
  }

  private near(r = 16): boolean {
    const { host } = this.l;
    return host.room() === "outside" && Math.hypot(host.me.x - ANCHOR.x, host.me.y - ANCHOR.y) < r;
  }

  /** How high it stands, from 0 to 1. */
  private level(now: number): number {
    if (this.since) return Math.min(1, (now - this.since) / RISE_MS);
    return Math.max(0, Math.min(1, (this.drainAt - now) / DRAIN_MS));
  }

  floor(now: number): Floor | null {
    const k = this.level(now), land = this.l.host.land();
    if (k <= 0 || !land) return null;
    if (!this.water) {
      const canvas = document.createElement("canvas"), g = canvas.getContext("2d")!;
      canvas.width = land.w * PX;
      canvas.height = land.h * PX;
      g.fillStyle = "#2f86bd";
      g.fillRect(0, 0, canvas.width, canvas.height);
      // Long lines of light, none of them straight
      for (let i = 0; i < land.w * land.h * 0.5; i++) {
        const x = Math.floor(hash(i, 1) * canvas.width), y = Math.floor(hash(i, 2) * canvas.height), w = 3 + Math.floor(hash(i, 3) * 9);
        g.fillStyle = hash(i, 4) < 0.45 ? "#5cb4dd" : hash(i, 4) < 0.8 ? "#2774a8" : "#a5def2";
        g.fillRect(x, y, w, 1);
        g.fillRect(x + 2, y + 1, Math.max(1, w - 5), 1);
      }
      this.water = { canvas, rev: 1, alpha: 0 };
    }
    this.water.alpha = Math.min(0.8, k * 0.85);
    return this.water;
  }

  bears(x: number, y: number): boolean {
    return this.level(performance.now()) > 0.6 && this.l.host.grid.isWater(x, y);
  }

  gait(): number {
    return 1 - this.level(performance.now()) * 0.24;
  }

  z(id: number, now: number): number {
    const k = this.level(now), dunk = now - (this.dunked.get(id) ?? -Infinity);
    if (k <= 0) return 0;
    if (dunk < DUNKED_MS) return -14 * Math.sin((dunk / DUNKED_MS) * Math.PI);
    return k * (3 + Math.sin(now * 0.0026 + id * 1.7) * 3);
  }

  adrift(id: number, now: number): { x: number; y: number; z: number } | null {
    const g = this.going.get(id);
    if (!g || g.thrown) return null;
    const u = Math.min(1, 1 - (this.drainAt - now) / DRAIN_MS) / OUT, r0 = Math.max(0.6, Math.hypot(g.from.x - ANCHOR.x, g.from.y - ANCHOR.y + 1));
    const a = Math.atan2(g.from.y - ANCHOR.y + 1, g.from.x - ANCHOR.x) - u * u * 17, r = r0 * (1 - u * 0.88);
    return { x: ANCHOR.x + Math.cos(a) * r, y: ANCHOR.y - 1 + Math.sin(a) * r * 0.7, z: 0 };
  }

  turns(id: number, now: number): Dir | null {
    const g = this.going.get(id);
    return g && !g.thrown ? [Dir.Down, Dir.Left, Dir.Up, Dir.Right][Math.floor(now / 90) % 4]! : null;
  }

  // ── What we do ──

  private get at(): boolean {
    const { me } = this.l.host;
    return Math.hypot(me.x - ANCHOR.x, me.y - ANCHOR.y) < ANCHOR_REACH - 0.2;
  }

  label(): string | null {
    if (!this.at || !this.l.host.free() || this.drainAt) return null;
    if (!this.since) return this.asks < 1 ? "Ask what she wants" : "Give her a ladle";
    return performance.now() - this.since > RISE_MS ? "Pull the plug" : null;
  }

  /** There is a hole in the campus, and one is holding on to the plug. */
  urgent(): boolean {
    return this.since > 0 && this.at;
  }

  use(now: number): boolean {
    const { host } = this.l, what = this.label();
    if (!what) return false;
    if (now - this.pressedAt < (this.since ? 175 : 700)) return true;
    this.pressedAt = now;
    if (!this.since && this.asks++ < 1) {
      this.spokeAt = now;
      host.toast("“You would not have a ladle on you? Only a small one,” says the captain. Everybody knows that one does not give a ladle to a ship's phantom. There is one in your bag.", 7200);
    } else host.send({ k: "flood", x: host.me.x, y: host.me.y, a: this.since ? Flood.Tug : Flood.Ladle });
    return true;
  }

  holds(): boolean {
    return this.going.has(0) || performance.now() - (this.dunked.get(0) ?? -Infinity) < DUNKED_MS;
  }

  occupied(): boolean {
    return this.going.has(0);
  }

  slip(now: number): string | null {
    if (!this.since || now - this.since < RISE_MS) return null;
    if (this.at) return `The plug · ${Math.min(100, Math.round((this.tugs / TUGS) * 100))}% out · X, X, X`;
    return now - this.since < RISE_MS + 9000 ? "High water. There is a plug, under the anchor in the north." : null;
  }

  ails(id: number): readonly string[] {
    return this.going.has(id) ? ["is going down the drain"] : this.level(performance.now()) > 0.6 ? ["is afloat"] : [];
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    for (const [id, at] of this.dunked) if (now - at > DUNKED_MS) this.dunked.delete(id);
    if (this.since && now - this.since > RISE_MS + HIGH_MS + 4000) this.ebb(now);
    if (this.going.size && this.drainAt && 1 - (this.drainAt - now) / DRAIN_MS >= OUT) {
      const me = this.going.get(0);
      this.going.clear();
      if (me && outdoors && !host.carried()) {
        host.settle();
        host.transport.throwPlayer(Flight.Toss, ANCHOR.x, ANCHOR.y - 1, me.x, me.y, host.grid, now, [], "It has to come out somewhere.");
      }
    }
    if (this.drainAt && now > this.drainAt) {
      this.drainAt = 0;
      this.going.clear();
      if (outdoors) host.toast("Dry. There is a fish in your sleeve. It seems to know somebody.", 4200);
    }
    if (outdoors && this.level(now) > 0.5 && now - this.lapAt > 2600) {
      this.lapAt = now;
      tone(210 + Math.sin(now) * 40, 120, 0.7, 0.035);
    }
  }

  // ── Pictures ──

  private readonly refs = new Map<string, SpriteRef>();
  private ref(key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let r = this.refs.get(key);
    if (!r) this.refs.set(key, (r = this.l.art(w, h, draw)));
    return r;
  }

  private get skirt(): SpriteRef {
    return this.ref("skirt", 34, 14, (box) => {
      box(2, 3, 30, 11, "#2f86bd");
      box(0, 5, 34, 7, "#2f86bd");
      box(3, 2, 28, 2, "#d6f3fb");
      box(0, 4, 5, 2, "#a5def2");
      box(29, 4, 5, 2, "#a5def2");
      box(8, 7, 12, 1, "#5cb4dd");
      box(18, 10, 10, 1, "#5cb4dd");
    });
  }

  private get ladle(): SpriteRef {
    return this.ref("ladle", 24, 12, (box) => {
      box(0, 4, 16, 3, "#5b3a22");
      box(0, 4, 16, 1, "#b9784a");
      box(14, 1, 10, 10, "#5b3a22");
      box(15, 2, 8, 8, "#d79a5c");
      box(16, 2, 6, 3, "#a5def2");
    });
  }

  private get whirl(): SpriteRef {
    return this.ref("whirl", 97, 97, (box) => {
      for (let y = 0; y < 97; y++) for (let x = 0; x < 97; x++) {
        const px = x - 48, py = y - 48, r = Math.hypot(px, py), a = Math.atan2(py, px);
        if (r > 47) continue;
        const band = Math.sin(a * 3 + r * 0.32);
        if (r < 6) box(x, y, 1, 1, "#0e2f4a");
        else if (band > 0.55) box(x, y, 1, 1, r < 24 ? "#174f78" : "#d6f3fb");
        else if (band < -0.7) box(x, y, 1, 1, "#1f6796");
      }
    });
  }

  private get glint(): SpriteRef {
    return this.ref("glint", 26, 5, (box) => {
      box(4, 0, 14, 1, "#e9fbff");
      box(0, 2, 26, 1, "#bfeaf7");
      box(9, 4, 12, 1, "#e9fbff");
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l, { me } = host, k = this.level(now);
    if (host.room() !== "outside") return;
    if (this.near(26)) this.captain(now, k);
    if (k <= 0) return;
    // It is never quite still
    for (let i = 0; i < 16; i++) {
      const cycle = Math.floor(now / 2400 + i / 16), u = (now / 2400 + i / 16) % 1;
      const x = Math.round((me.x + (hash(i, cycle) - 0.5) * 26) * 2) / 2 + u * 0.8, y = me.y + (hash(cycle, i + 60) - 0.5) * 17;
      this.solids.push({ ref: this.glint, x, y, z: 0, w: 26, h: 5, rot: 0, flat: true, bare: true, alpha: Math.sin(u * Math.PI) * 0.8 * k });
    }
    for (const id of [0, ...[...host.entities().values()].map((e) => e.id)]) {
      const p = this.l.where(id);
      if (!p || Math.abs(p.x - me.x) > 17 || Math.abs(p.y - me.y) > 12) continue;
      this.l.board(this.skirt, p.x, p.y - 0.03, 5 * k + 1, 34, 14 * k, 0, 0.95);
    }
  }

  private captain(now: number, k: number): void {
    const pours = this.since > 0, a = now * 0.0011, x = pours && k >= 1 ? ANCHOR.x + Math.cos(a) * 3.6 : POST.x, y = pours && k >= 1 ? ANCHOR.y - 1.2 + Math.sin(a) * 1.1 : POST.y;
    const z = k * 5 + (pours ? Math.abs(Math.sin(now * 0.008)) * 5 : 0);
    this.l.standing(MURASA, x, y, z, pours && k >= 1 ? (Math.sin(a) > 0 ? Dir.Left : Dir.Right) : Dir.Down, 1, pours);
    if (pours) {
      const s = Math.sin(now * 0.009);
      this.l.board(this.ladle, x + 0.5, y - 0.02, z + 22 + s * 6, 24, 12, s * 0.7 - 0.2);
    }
    if (k > 0) {
      this.l.board(this.skirt, x, y - 0.03, 6 * k, 34, 14 * k);
      const out = this.drainAt > 0, r = out ? WHIRL * 34 * Math.min(1, k * 1.6) : 26 + (this.tugs / TUGS) * 90;
      this.solids.push({ ref: this.whirl, x: ANCHOR.x, y: ANCHOR.y - 1, z: 0, w: r * 1.2, h: r * 1.2, rot: -now * (out ? 0.011 : 0.002), flat: true, bare: true, alpha: out ? 0.9 : k * (0.35 + (this.tugs / TUGS) * 0.5) });
      const tug = Math.max(0, 1 - (now - this.tuggedAt) / 200);
      const link = this.ref("link", 7, 10, (box) => {
        box(0, 0, 7, 10, "#4a3408");
        box(1, 1, 5, 8, "#ecc254");
        box(3, 3, 1, 4, "#4a3408");
      });
      for (let i = 0; i < 6; i++) this.l.board(link, ANCHOR.x + Math.sin(now * 0.004 + i) * 0.03, ANCHOR.y - 0.1 - tug * 0.1, 4 + i * 9 + tug * 7, 7, 10, tug * 0.2);
    }
    const lines = pours ? GLEE : PLEASE;
    if (!this.near(12)) return;
    const n = Math.floor(now / 6800), u = (now % 6800) / 6800;
    if (u < 0.5 && now - this.spokeAt > 6000) this.l.words(lines[n % lines.length]!, x, y, z + 38);
  }
}
