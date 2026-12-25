/** Yuuka's parasols (`shared/parasol.ts`): hold it out, hold it back, and be somewhere else. */
import { Beam, BEAM_MS, LENGTH, LOADS, STAND, STAND_REACH, WIND_MS } from "../shared/parasol";
import { compass, headingOf } from "../shared/project";
import { Dir } from "../shared/protocol";
import { Flight, type ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { tone } from "./tones";

/** Held for this long, it goes off by itself. */
const HOLD_MS = 2300;
const STEPS = [0, 700, 1500] as const;
const STRENGTH = ["a cough", "a spark", "THE spark"] as const;
const SCORCHED_MS = 25_000;
const WAYS: Record<Dir, number> = { [Dir.Up]: 1, [Dir.Right]: 3, [Dir.Down]: 5, [Dir.Left]: 7 };
const SAW = ["That was the ORIGINAL.", "Which way did they go?", "It smells of flowers. And of me.", "I was only standing here.", "Aim it the other way! No! The OTHER way!"];
const COPY = ["Hey! That one's MINE, ze!", "I only borrowed it, ze!", "LOVE SIGN! …Uh oh."];

interface Held {
  loads: number;
  skin: number;
}

interface Aim {
  dir: number;
  power: number;
  at: number;
}

export class ParasolView implements Outing {
  readonly solids: Solid[] = [];
  private readonly held = new Map<number, Held>();
  private readonly aims = new Map<number, Aim>();
  private readonly beams: Array<{ x: number; y: number; dir: number; power: number; at: number }> = [];
  private readonly sooty = new Map<number, number>();
  /** We are holding it back since then. */
  private since = 0;
  private stepped = 0;
  private pressedAt = 0;

  constructor(private readonly l: OutingLender) {}

  private ref(key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let r = this.refs.get(key);
    if (!r) this.refs.set(key, (r = this.l.art(w, h, draw)));
    return r;
  }

  private readonly refs = new Map<string, SpriteRef>();

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id;
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 18;
    switch (ev.a) {
      case Beam.Take:
        if (!this.held.has(id) && id === 0) {
          playSfx("catch");
          host.toast(`It is heavier than it looks, and good for ${LOADS}. X to hold it back, a direction to point it, X again to let go. The longer, the further. It is quite safe: nothing ever happens to whoever holds it, except that they leave.`, 8200);
        }
        this.held.set(id, { loads: ev.to ?? LOADS, skin: ev.skin });
        break;
      case Beam.Back:
        if (!this.held.delete(id) || id !== 0) break;
        this.since = 0;
        host.toast(ev.to ? "That was the last of it. It folds itself up, and goes home." : "Back in the stand. She counts them, you know.", 3800);
        break;
      case Beam.Aim:
        this.aims.set(id, { dir: ev.to ?? 1, power: ev.tx ?? 1, at: now });
        if (near) tone(220, 220 * 2 ** (ev.tx ?? 1), WIND_MS / 1000, 0.12, "sawtooth");
        break;
      case Beam.Fire: {
        const [loads = 0, tx, ty] = ev.list ?? [], h = this.held.get(id);
        if (h) h.loads = loads;
        this.aims.delete(id);
        this.beams.push({ x: ev.x, y: ev.y, dir: ev.to ?? 1, power: ev.tx ?? 1, at: now });
        if (near) {
          playSfx("spell");
          host.shake(3 + (ev.tx ?? 1) * 3, 420);
          this.l.react(ev.x, ev.y, 9, 2, SAW, now);
        }
        if (id !== 0) break;
        host.note("parasol");
        if (tx !== undefined && ty !== undefined) this.away(tx - 64, ty - 64, (ev.tx ?? 1) > 2 ? "It did say the original." : null, now);
        break;
      }
      case Beam.Hit: {
        const behind = ev.to === 1;
        if (!behind) this.sooty.set(id, now + SCORCHED_MS);
        if (near) playSfx("headbutt");
        if (id !== 0) {
          if (ev.tx === undefined) this.l.hop(id, now);
        } else if (ev.tx === undefined || ev.ty === undefined) this.l.hop(0, now);
        else this.away(ev.tx, ev.ty, behind ? "You were standing behind somebody with a parasol. It seemed the safe side." : "It smells of flowers. So do you, and a little of smoke.", now);
        break;
      }
      case Beam.Clash: {
        if (near) {
          playSfx("gong");
          host.shake(14, 900);
          host.fireworks(ev.x, ev.y, 4);
        }
        const e = host.entities().get(ev.to ?? 0);
        if (e?.isNpc) {
          e.chatText = COPY[Math.floor(now / 700) % COPY.length]!;
          e.chatUntil = now + 3200;
        }
        if (id === 0 || ev.to === host.myId()) host.toast("Head to head. It has to go somewhere.", 3600);
        break;
      }
    }
  }

  private away(x: number, y: number, why: string | null, now: number): void {
    const { host } = this.l;
    if (host.carried() || host.room() !== "outside") return;
    host.settle();
    host.transport.throwPlayer(Flight.Toss, host.me.x, host.me.y, x, y, host.grid, now, [], why ?? "Backwards.");
  }

  forget(): void {
    this.held.clear();
    this.aims.clear();
    this.since = 0;
  }

  // ── What we do ──

  private power(now: number): number {
    const t = now - this.since;
    return t >= STEPS[2] ? 3 : t >= STEPS[1] ? 2 : 1;
  }

  /** Where it points: where the keys do, or where we look. */
  private way(): number {
    const { host } = this.l, i = host.intent();
    return headingOf(i.x, i.y) || WAYS[host.me.dir];
  }

  label(): string | null {
    const { host } = this.l;
    if (this.held.has(0)) return this.since ? "Let go" : host.free() && !this.aims.has(0) ? "Hold it back" : null;
    return host.free() && Math.hypot(host.me.x - STAND.x, host.me.y - STAND.y) < STAND_REACH - 0.2 ? "Borrow a parasol" : null;
  }

  urgent(): boolean {
    return this.since > 0;
  }

  use(now: number): boolean {
    const { host } = this.l;
    if (!this.label()) return false;
    if (now - this.pressedAt < 160) return true;
    this.pressedAt = now;
    if (!this.held.has(0)) host.send({ k: "parasol", x: host.me.x, y: host.me.y, a: Beam.Take });
    else if (this.since) this.fire(now);
    else {
      this.since = now;
      this.stepped = 1;
      tone(180, 200, 0.12, 0.1);
    }
    return true;
  }

  private fire(now: number): void {
    const { host } = this.l;
    host.send({ k: "parasol", x: host.me.x, y: host.me.y, a: Beam.Aim, to: this.way(), tx: this.power(now) });
    this.since = 0;
  }

  drop(): boolean {
    const { host } = this.l;
    if (!this.held.has(0)) return false;
    if (this.since) this.since = 0;
    else host.send({ k: "parasol", x: host.me.x, y: host.me.y, a: Beam.Back });
    return true;
  }

  slip(now: number): string | null {
    const h = this.held.get(0);
    if (!h) return null;
    if (this.since) return `Holding back ${STRENGTH[this.power(now) - 1]} · X lets go · You will go the other way`;
    return `Yuuka's parasol · ${h.loads} left in it · X holds it back · Shift+X returns it`;
  }

  holds(): boolean {
    return this.aims.has(0);
  }

  occupied(): boolean {
    return this.since > 0 || this.aims.has(0);
  }

  gait(): number {
    return this.since ? 0.35 : 1;
  }

  tans(id: number): boolean {
    return this.sooty.has(id);
  }

  ails(id: number): readonly string[] {
    return this.sooty.has(id) ? ["was in front of a parasol"] : this.held.has(id) ? ["is armed, with a parasol"] : [];
  }

  tick(now: number, outdoors: boolean): void {
    for (const [id, until] of this.sooty) if (now > until) this.sooty.delete(id);
    for (const [id, a] of this.aims) if (now - a.at > WIND_MS + 500) this.aims.delete(id);
    while (this.beams[0] && now - this.beams[0].at > BEAM_MS) this.beams.shift();
    if (!this.since) return;
    if (!outdoors || !this.held.has(0) || !this.l.host.free()) return void (this.since = 0);
    const p = this.power(now);
    if (p > this.stepped) {
      this.stepped = p;
      tone(180 * p, 240 * p, 0.16, 0.12);
    }
    if (now - this.since > HOLD_MS) this.fire(now);
  }

  // ── Pictures ──

  private get closed(): SpriteRef {
    return this.ref("closed", 34, 9, (box) => {
      // Handle to the left, point to the right
      box(0, 2, 3, 5, "#6b3a22");
      box(0, 5, 5, 2, "#6b3a22");
      box(3, 3, 8, 2, "#b9784a");
      for (let x = 10; x < 31; x++) {
        const h = 4 - Math.abs((x - 14) / 17) * 3.4;
        box(x, 4 - h, 1, h * 2 + 1, "#7a2440");
        if (h > 1) box(x, 5 - h, 1, h * 2 - 1, x % 5 < 2 ? "#e58aa4" : "#fbd3dc");
      }
      box(10, 1, 1, 7, "#fff4f4");
      box(31, 4, 3, 1, "#f0e4c0");
    });
  }

  private get glow(): SpriteRef {
    return this.ref("glow", 17, 17, (box) => {
      for (let y = 0; y < 17; y++) for (let x = 0; x < 17; x++) {
        const r = Math.hypot(x - 8, y - 8);
        if (r < 8.4) box(x, y, 1, 1, r < 3.4 ? "#ffffff" : r < 5.6 ? "#fff2a8" : "#ffb8d4");
      }
    });
  }

  private get beam(): SpriteRef {
    return this.ref("beam", 64, 21, (box) => {
      const rows = ["#ff8fb8", "#ffb8d4", "#ffe27a", "#fff2a8", "#fffbe0", "#ffffff"];
      for (let y = 0; y < 21; y++) box(0, y, 64, 1, rows[Math.min(5, Math.floor((10 - Math.abs(y - 10)) * 0.62))]!);
      for (let i = 0; i < 18; i++) box((i * 23) % 60, (i * 7) % 21, 5, 1, i % 2 ? "#ffffff" : "#ffd23c");
    });
  }

  private get petal(): SpriteRef {
    return this.ref("petal", 7, 5, (box) => {
      box(1, 0, 5, 5, "#e58aa4");
      box(0, 1, 7, 3, "#e58aa4");
      box(1, 1, 4, 2, "#fff4f4");
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l, { me } = host;
    if (host.room() !== "outside") return;
    const seen = (x: number, y: number) => Math.abs(me.x - x) < 28 && Math.abs(me.y - y) < 22;
    if (seen(STAND.x, STAND.y)) this.rack();
    for (const id of this.held.keys()) {
      const at = this.l.where(id);
      if (at && seen(at.x, at.y)) this.carried(id, at, now);
    }
    for (const b of this.beams) if (seen(b.x, b.y)) this.ray(b, now);
  }

  private rack(): void {
    const tub = this.ref("tub", 26, 38, (box) => {
      for (const [x, y] of [[4, 2], [11, 0], [18, 3]] as const) {
        for (let k = 0; k < 18; k++) {
          const w = 1 + k * 0.22;
          box(x + 2 - w, y + k, w * 2, 1, "#7a2440");
          if (w > 1.6) box(x + 3 - w, y + k, w * 2 - 2, 1, k % 5 < 2 ? "#e58aa4" : "#fbd3dc");
        }
        box(x + 1, y + 18, 2, 4, "#b9784a");
      }
      box(2, 19, 22, 19, "#33201a");
      box(3, 20, 20, 17, "#8a5a3a");
      for (const x of [7, 12, 17]) box(x, 20, 1, 17, "#6b4128");
      box(2, 23, 22, 2, "#c9992e");
      box(2, 33, 22, 2, "#c9992e");
    });
    this.solids.push({ ref: tub, x: STAND.x, y: STAND.y + 0.3, z: 19, w: 26, h: 38, rot: 0 });
  }

  private carried(id: number, at: { x: number; y: number; z: number }, now: number): void {
    const { host } = this.l;
    const aim = this.aims.get(id), back = id === 0 && this.since > 0;
    if (!aim && !back) {
      // Over the shoulder
      const s = (id ? host.entities().get(id)?.dir : host.me.dir) === Dir.Left ? 1 : -1;
      return void this.solids.push({ ref: this.closed, x: at.x + s * 0.24, y: at.y + 0.01, z: at.z + 22, w: 34, h: 9, rot: s > 0 ? -0.9 : -2.2, bare: true });
    }
    const u = compass(aim ? aim.dir : this.way()), rot = Math.atan2(-u.y, u.x);
    const p = aim ? aim.power : this.power(now), t = aim ? Math.min(1, (now - aim.at) / WIND_MS) : 0.4;
    const jig = Math.sin(now * 0.05) * p * 0.015;
    this.solids.push({ ref: this.closed, x: at.x + u.x * 0.6 + jig, y: at.y + u.y * 0.6 - 0.02, z: at.z + 15, w: 34, h: 9, rot, bare: true });
    const r = 6 + p * 5 + t * 8 + Math.sin(now * 0.03) * 2;
    this.l.board(this.glow, at.x + u.x * 1.15, at.y + u.y * 1.15, at.z + 15, r, r, now * 0.004, 0.85);
    // Everything goes in before it comes out
    for (let i = 0; i < 4 + p * 2; i++) {
      const v = 1 - ((now * 0.0016 + i * 0.13) % 1), a = i * 2.4;
      this.l.board(this.petal, at.x + u.x * 1.15 + Math.cos(a) * v * 1.2, at.y + u.y * 1.15, at.z + 15 + Math.sin(a) * v * 34, 7, 5, a + v * 5, 1 - v * 0.6);
    }
  }

  private ray(b: { x: number; y: number; dir: number; power: number; at: number }, now: number): void {
    const t = (now - b.at) / BEAM_MS, u = compass(b.dir), rot = Math.atan2(-u.y, u.x);
    const len = LENGTH[b.power - 1]! * Math.min(1, t * 5), thick = (10 + b.power * 9) * Math.min(1, (1 - t) * 2.2) * (0.9 + Math.sin(now * 0.08) * 0.12);
    const mx = b.x + u.x * (0.9 + len / 2), my = b.y + u.y * (0.9 + len / 2);
    this.l.board(this.beam, mx, my, 15, len * 32, thick, rot, 0.92);
    this.l.board(this.glow, b.x + u.x * 0.9, b.y + u.y * 0.9, 15, thick * 1.5, thick * 1.5, now * 0.01);
    this.l.board(this.glow, b.x + u.x * (0.9 + len), b.y + u.y * (0.9 + len), 15, thick * 1.2, thick * 1.2, -now * 0.01, 0.8);
    for (let i = 0; i < 8; i++) {
      const v = (t * 1.7 + i / 8) % 1, s = Math.sin(i * 9) * (10 + v * 22);
      this.l.board(this.petal, b.x + u.x * (1 + v * len) - u.y * (s / 32), b.y + u.y * (1 + v * len) + u.x * (s / 32), 15, 7, 5, v * 9 + i, 1 - t);
    }
  }
}
