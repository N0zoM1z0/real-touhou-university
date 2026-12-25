/** Sunflower seeds (`shared/seeds.ts`): two cheeks, and what comes of it. */
import { Dir } from "../shared/protocol";
import { headingOf } from "../shared/project";
import { EAR_MS, FULL, Seed, TALL, TALL_REACH, VOLLEY } from "../shared/seeds";
import { sway } from "../shared/stroll";
import type { ToyEvent } from "../shared/toys";
import { flower, stalk } from "./garden_art";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { tone } from "./tones";

const WAYS: Record<Dir, number> = { [Dir.Up]: 1, [Dir.Right]: 3, [Dir.Down]: 5, [Dir.Left]: 7 };
const MMF = ["Mmf.", "Mm-mmf!", "Mf mmf mf.", "Mmmmmf?", "Mf."];
const HIT = ["Ow! …Is something growing?", "There is a FLOWER in my ear.", "Who spat that? WHO SPAT THAT?", "It tickles. It is still going.", "I can hear photosynthesis."];

export class SeedView implements Outing {
  readonly solids: Solid[] = [];
  private readonly cheeks = new Map<number, number>();
  private readonly ears = new Map<number, { at: number; until: number }>();
  private readonly field = new Map<number, { x: number; y: number; at: number }>();
  private readonly refs = new Map<string, SpriteRef>();
  private pressedAt = 0;
  private told = false;

  constructor(private readonly l: OutingLender) {}

  private ref(key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let r = this.refs.get(key);
    if (!r) this.refs.set(key, (r = this.l.art(w, h, draw)));
    return r;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id, n = ev.to ?? 0;
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 14;
    if (ev.a === Seed.Stuff) {
      if (!n) return void this.cheeks.delete(id);
      this.cheeks.set(id, n);
      if (near) tone(300 + n * 16, 210 + n * 12, 0.07, 0.12);
      if (id !== 0) return;
      if (n % 6 === 0) host.say(MMF[(n / 6) % MMF.length]!, 1400);
      if (n === 1 && !this.told) {
        this.told = true;
        host.toast(`One sunflower seed, in the left cheek. There is room for ${FULL}. Anywhere else, X lets them out again, ${VOLLEY} at a time. Do not let anybody bump into you.`, 6600);
      } else if (n === FULL) host.toast("Full. You can see your own cheeks.", 3200);
    } else if (ev.a === Seed.Spit) {
      const left = ev.ty ?? 0;
      if (left) this.cheeks.set(id, left);
      else this.cheeks.delete(id);
      if (near) this.spray(ev, now);
      if (id !== 0) return;
      host.note("seeds");
      if (!n) host.toast("Somebody bumped into you. All of them. In every direction.", 3600);
    } else if (ev.a === Seed.Ear) {
      this.ears.set(id, { at: now, until: now + EAR_MS });
      if (near) playSfx("boing");
      this.l.hop(id, now);
      if (id === 0) return host.toast("A sunflower seed has hit you in the ear, and has decided to stay.", 4200);
      const e = host.entities().get(id);
      if (!e?.isNpc) return;
      e.chatText = HIT[Math.floor(now / 500 + id) % HIT.length]!;
      e.chatUntil = now + 3000;
    } else if (ev.a === Seed.Up) this.field.set(n, { x: ev.x, y: ev.y, at: now });
    else if (ev.a === Seed.Down) this.field.delete(n);
  }

  private spray(ev: ToyEvent, now: number): void {
    const n = ev.tx ?? 1, all = !ev.to, a0 = all ? 0 : Math.PI / 2 - ((ev.to! - 1) / 8) * Math.PI * 2;
    for (let i = 0; i < Math.min(6, n); i++) tone(900 - i * 40, 300, 0.05, 0.1, "square", i * 0.045);
    if (all) playSfx("coin");
    const seed = this.seed, x = ev.x, y = ev.y;
    this.l.addFx(620, now, (u, _s, put) => {
      for (let i = 0; i < n; i++) {
        const v = Math.min(1, u * 1.35 - i * 0.03), a = all ? (i / n) * Math.PI * 2 : a0 + Math.sin(i * 12.9) * 0.3, r = (all ? 3.4 : 5 + (i % 4)) * v;
        if (v > 0 && v < 1) put(seed, x + Math.cos(a) * r, y + Math.sin(a) * r, 19 + Math.sin(v * Math.PI) * 13 - v * 14, 6, 4, -a);
      }
    });
  }

  private get seed(): SpriteRef {
    return this.ref("seed", 6, 4, (box) => {
      box(1, 0, 4, 4, "#2a2024");
      box(0, 1, 6, 2, "#2a2024");
      box(1, 1, 4, 1, "#e8e0d0");
    });
  }

  forget(): void {
    this.cheeks.clear();
    this.ears.clear();
    this.field.clear();
  }

  // ── What we do ──

  private get under(): boolean {
    const { me } = this.l.host;
    return Math.hypot(me.x - TALL.x, me.y - TALL.y) < TALL_REACH - 0.2;
  }

  label(): string | null {
    const n = this.cheeks.get(0) ?? 0;
    if (!this.l.host.free()) return null;
    return this.under && n < FULL ? (n ? "One more" : "Try a seed") : n ? "Ptoo" : null;
  }

  use(now: number): boolean {
    const { host } = this.l, what = this.label();
    if (!what) return false;
    if (now - this.pressedAt < 165) return true;
    this.pressedAt = now;
    const i = host.intent();
    host.send(what === "Ptoo" ? { k: "seed", x: host.me.x, y: host.me.y, a: Seed.Spit, to: headingOf(i.x, i.y) || WAYS[host.me.dir] } : { k: "seed", x: host.me.x, y: host.me.y, a: Seed.Stuff });
    return true;
  }

  slip(): string | null {
    const n = this.cheeks.get(0);
    return n ? `${n} of ${FULL} seeds in two cheeks · ${this.under ? "X: one more" : "X: out with them"}` : null;
  }

  drop(): boolean {
    return this.ears.delete(0);
  }

  ails(id: number): readonly string[] {
    return [...(this.cheeks.has(id) ? ["has their mouth full"] : []), ...(this.ears.has(id) ? ["has a flower in one ear"] : [])];
  }

  tick(now: number): void {
    for (const [id, e] of this.ears) if (now > e.until) this.ears.delete(id);
  }

  // ── Pictures ──

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l, { me } = host;
    if (host.room() !== "outside") return;
    const seen = (x: number, y: number) => Math.abs(me.x - x) < 26 && Math.abs(me.y - y) < 20;
    if (seen(TALL.x, TALL.y)) this.bertha(now);
    for (const [i, f] of this.field) {
      if (!seen(f.x, f.y)) continue;
      const k = Math.min(1, (now - f.at) / 700), lean = sway(i, now) * 0.07;
      this.solids.push({ ref: stalk(this.l), x: f.x, y: f.y, z: 8 * k, w: 11, h: 18 * k, rot: lean, bare: true });
      this.solids.push({ ref: flower(this.l, 0, 0), x: f.x + lean * 0.5, y: f.y - 0.005, z: 21 * k, w: 15 * k, h: 15 * k, rot: lean });
    }
    for (const [id, n] of this.cheeks) {
      const at = this.l.where(id);
      if (at && seen(at.x, at.y)) this.full(id, n, at, now);
    }
    for (const [id, e] of this.ears) {
      const at = this.l.where(id);
      if (!at || !seen(at.x, at.y)) continue;
      const k = Math.min(1, (now - e.at) / 500) * Math.min(1, (e.until - now) / 500), wag = Math.sin(now * 0.005 + id) * 0.12;
      this.solids.push({ ref: stalk(this.l), x: at.x - 0.27, y: at.y - 0.02, z: at.z + 27, w: 7, h: 10 * k, rot: -0.5 + wag, bare: true });
      this.l.board(flower(this.l, 0, 0), at.x - 0.36 + wag * 0.2, at.y - 0.02, at.z + 33, 12 * k, 12 * k, wag - 0.3);
    }
  }

  /** Taller than the arbor, and it leans over to see who it is. */
  private bertha(now: number): void {
    const lean = Math.sin(now * 0.0009) * 0.03;
    const trunk = this.ref("trunk", 22, 78, (box) => {
      box(8, 0, 6, 78, "#1f5a2c");
      box(9, 0, 3, 78, "#4c9a3a");
      box(9, 0, 1, 78, "#8ad45a");
      for (const [y, s] of [[18, 1], [34, -1], [50, 1], [64, -1]] as const) {
        const x = s > 0 ? 13 : 0;
        box(x, y, 9, 6, "#1f5a2c");
        box(x + 1, y + 1, 7, 3, "#5fb044");
      }
    });
    const head = this.ref("head", 57, 57, (box) => {
      for (let y = 0; y < 57; y++) for (let x = 0; x < 57; x++) {
        const px = x - 28, py = y - 28, r = Math.hypot(px, py), a = Math.atan2(py, px), edge = 24 + Math.cos(a * 17) * 3.6;
        if (r > edge) continue;
        const spiral = (Math.floor(r / 2.4) + Math.round((a * 8) / Math.PI)) % 2;
        box(x, y, 1, 1, r > edge - 1.5 ? "#8a4a12" : r < 16 ? (r < 5 ? "#3a1c0c" : spiral ? "#6e3b18" : "#2e1a10") : r < 17.5 ? "#c9801a" : Math.cos(a * 17) > 0.2 ? "#ffd23c" : "#f0a51e");
      }
      for (const s of [-1, 1]) {
        box(28 + s * 6 - 1, 22, 3, 6, "#fff8e0");
        box(28 + s * 6 - 1, 25, 2, 3, "#2a1408");
      }
      for (let x = -5; x <= 5; x++) box(28 + x, 34 - Math.round(x * x * 0.09), 1, 2, "#ffcf8a");
    });
    this.solids.push({ ref: trunk, x: TALL.x, y: TALL.y + 0.3, z: 39, w: 22, h: 78, rot: lean });
    this.solids.push({ ref: head, x: TALL.x + lean * 1.6, y: TALL.y + 0.29, z: 88 - Math.abs(Math.sin(now * 0.0013)) * 2, w: 57, h: 57, rot: lean * 2 });
  }

  private full(id: number, n: number, at: { x: number; y: number; z: number }, now: number): void {
    const { host } = this.l;
    const dir = id ? (host.entities().get(id)?.dir ?? Dir.Down) : host.me.dir;
    const cheek = this.ref("cheek", 13, 12, (box) => {
      for (let y = 0; y < 12; y++) for (let x = 0; x < 13; x++) {
        const r = Math.hypot((x - 6) / 6.5, (y - 5.5) / 6);
        if (r <= 1) box(x, y, 1, 1, r > 0.84 ? "#5a2f24" : y > 7 ? "#eebb98" : x > 3 && x < 8 && y > 3 && y < 7 ? "#f7a9a0" : "#fbd9bd");
      }
    });
    const g = 3 + (n / FULL) * 10, wob = Math.sin(now * 0.012 + id) * (n / FULL) * 0.8, z = at.z + 16.5;
    const put = (dx: number, dy: number) => this.solids.push({ ref: cheek, x: at.x + dx / 32, y: at.y + dy, z: z + wob * 0.4, w: g + wob, h: g * 0.92 - wob, rot: 0, bare: true });
    if (dir === Dir.Up) for (const s of [-1, 1]) put(s * (7 + g * 0.3), 0.02);
    else if (dir === Dir.Down) for (const s of [-1, 1]) put(s * (4.5 + g * 0.36), -0.015);
    else put((dir === Dir.Left ? -1 : 1) * (2 + g * 0.3), -0.015);
  }
}
