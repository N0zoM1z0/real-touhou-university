/** Puffball (`shared/puffball.ts`): round, up, and on a string. */
import { headingOf } from "../shared/project";
import { Dir } from "../shared/protocol";
import { PATCH, PATCH_REACH, Puff, STRING_REACH } from "../shared/puffball";
import { Flight, type ToyEvent } from "../shared/toys";
import { cutout } from "./crowd";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const FETCHED = ["I have them! I have them!", "Whose is this?", "Shall we go for a walk?", "You are very light for your size.", "Heel. …Is that right? Heel."];
const LOOK = ["Is that a person?", "Somebody is loose!", "Don't eat the mushrooms, they said.", "Up, up, up…"];
const SWELL_MS = 1600;
const UP = 46;
const SLICES = 7;
/** How long the string is before it pulls. */
const SLACK = 1.3;

interface Round {
  skin: number;
  since: number;
  until: number;
  holder: number;
}

export class PuffView implements Outing {
  readonly solids: Solid[] = [];
  private readonly round = new Map<number, Round>();
  private askedAt = 0;
  private frameAt = 0;

  constructor(private readonly l: OutingLender) {}

  private own(id: number): number {
    return id === this.l.host.myId() ? 0 : id;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = this.own(ev.id);
    const near = host.room() === "outside" && Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 14;
    if (ev.a === Puff.Eat) {
      if (this.round.has(id)) return;
      this.round.set(id, { skin: ev.skin, since: now, until: now + (ev.tx ?? 0) * 1000 + 2500, holder: -1 });
      if (near) {
        playSfx("boing");
        window.setTimeout(() => this.l.react(ev.x, ev.y, 9, 3, LOOK, performance.now()), 1400);
      }
      if (id !== 0) return;
      host.settle();
      host.toast("It tasted of nothing much. Then your shoes are a long way down. Somebody had better take your string. X lets the air out.", 6200);
      return;
    }
    const r = this.round.get(id);
    if (!r) return;
    if (ev.a === Puff.Hold) {
      const to = ev.to ? this.own(ev.to) : -1;
      const before = r.holder;
      if (to === before) return;
      r.holder = to;
      const e = to > 0 ? host.entities().get(to) : null;
      if (e?.isNpc) {
        e.chatText = FETCHED[to % FETCHED.length]!;
        e.chatUntil = now + 3400;
      }
      if (near) playSfx("catch");
      if (to === 0) host.toast(`You have ${host.nameOf(ev.id) ?? "somebody"} on a string. They go where you go. X lets go.`, 4600);
      else if (id === 0) host.toast(to > 0 ? `${host.nameOf(to) ?? "Somebody"} has your string.` : before >= 0 ? "Nobody has your string. Oh dear." : "", 3200);
      return;
    }
    if (ev.a !== Puff.Whoosh) return;
    this.round.delete(id);
    // Gone, and not through the air
    if (ev.tx === undefined) return;
    if (near) playSfx("catapult");
    this.gust(ev.x, ev.y, now);
    if (id !== 0 || host.carried()) return;
    host.note("puffball");
    host.toast("Pffffffffrrrrrrrt.", 2600);
    host.transport.throwPlayer(Flight.Kick, host.me.x, host.me.y, ev.tx ?? host.me.x, ev.ty ?? host.me.y, host.grid, now, [], "Pffffrrrt.");
  }

  forget(): void {
    this.round.clear();
  }

  private swell(r: Round, now: number): number {
    const u = Math.min(1, (now - r.since) / SWELL_MS);
    return 1 - (1 - u) * (1 - u) * Math.cos(u * 14);
  }

  z(id: number, now: number): number {
    const r = this.round.get(id);
    return r ? Math.max(0, this.swell(r, now) * UP + Math.sin(now * 0.0021 + id) * 4) : 0;
  }

  inside(id: number): boolean {
    return this.round.has(id);
  }

  tall(id: number): number {
    return this.round.has(id) ? 34 : 0;
  }

  pulls(): boolean {
    return this.round.has(0);
  }

  private string(): number {
    const { me } = this.l.host;
    for (const [id, r] of this.round) {
      const at = id ? this.l.where(id) : null;
      // From a resident it can be taken over
      if (at && (r.holder < 0 || this.l.host.entities().get(r.holder)?.isNpc) && Math.hypot(at.x - me.x, at.y - me.y) <= STRING_REACH - 0.2) return id;
    }
    return 0;
  }

  private get holding(): number {
    for (const [id, r] of this.round) if (r.holder === 0) return id;
    return 0;
  }

  label(): string | null {
    const { host } = this.l;
    if (!host.free()) return null;
    if (this.round.has(0)) return "Let the air out";
    if (this.holding) return "Let go of the string";
    if (this.string()) return "Take the string";
    return Math.hypot(host.me.x - PATCH.x, host.me.y - PATCH.y) <= PATCH_REACH - 0.2 ? "Eat the round one" : null;
  }

  use(now: number): boolean {
    if (now - this.askedAt < 400) return true;
    this.askedAt = now;
    const { host } = this.l;
    const ask = (a: Puff, to: number) => host.send({ k: "puff", x: host.me.x, y: host.me.y, a, to });
    if (this.round.has(0)) {
      const i = host.intent();
      ask(Puff.Whoosh, headingOf(i.x, i.y));
    } else if (this.holding) ask(Puff.Hold, 0);
    else if (this.string()) ask(Puff.Hold, this.string());
    else ask(Puff.Eat, 0);
    return true;
  }

  slip(now: number): string | null {
    const r = this.round.get(0);
    if (!r) return null;
    const who = r.holder > 0 ? (this.l.host.nameOf(r.holder) ?? "Somebody") : null;
    return `${who ? `${who} has your string` : "Adrift"} · ${Math.max(0, Math.ceil((r.until - 2500 - now) / 1000))} s of air left`;
  }

  tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.05, (now - this.frameAt) / 1000);
    this.frameAt = now;
    for (const [id, r] of this.round) if (now > r.until) this.round.delete(id);
    if (!outdoors) this.round.delete(0);
    const mine = this.round.get(0);
    if (!mine || !outdoors || !this.l.host.free()) return;
    const { host } = this.l;
    const at = mine.holder > 0 ? this.l.where(mine.holder) : null;
    if (at) {
      const dx = at.x - host.me.x, dy = at.y - host.me.y, d = Math.hypot(dx, dy);
      const pull = Math.min(34, Math.max(0, d - SLACK) * 16);
      if (pull > 0) host.tug((dx / d) * pull * dt, (dy / d) * pull * dt, d > SLACK + 1.6);
      return;
    }
    // A breath of wind, which changes its mind slowly, and only once we are up there
    const a = host.clockSec(now) * 0.21, w = 9.5 * Math.min(1, (now - mine.since) / 5000);
    host.tug(Math.cos(a) * w * dt, Math.sin(a * 1.3) * w * dt, false);
  }

  // ── Pictures ──

  private shroom: SpriteRef | null = null;
  private knot: SpriteRef | null = null;
  private air: SpriteRef | null = null;

  private gust(x: number, y: number, now: number): void {
    this.air ??= this.l.art(12, 10, (box) => {
      box(2, 0, 8, 10, "#d9ccee");
      box(0, 2, 12, 6, "#d9ccee");
      box(3, 2, 5, 4, "#ffffff");
    });
    const ref = this.air;
    this.l.addFx(1100, now, (u, _s, put) => {
      for (let i = 0; i < 10; i++) put(ref, x + Math.sin(i * 1.9) * u * 1.2, y, UP + 14 + Math.cos(i * 1.9) * u * 26 - u * 20, 8 + u * 12, 7 + u * 10, 0, (1 - u) * 0.9);
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { l } = this;
    const { host } = l;
    if (host.room() !== "outside") return;
    this.shroom ??= l.art(40, 26, (box) => {
      const cap = (x: number, y: number, r: number, c: string, d: string) => {
        box(x - 2, y, 5, 9, "#2a2433");
        box(x - 1, y, 3, 8, "#f1e6d0");
        for (let k = 0; k <= r; k++) {
          const half = Math.round(Math.sqrt(r * r - (r - k) * (r - k)));
          box(x - half - 1, y - r + k, half * 2 + 3, 1, "#2a2433");
          if (half > 0) box(x - half, y - r + k + 1, half * 2 + 1, 1, c);
        }
        box(x - 2, y - r + 3, 2, 2, d);
        box(x + 2, y - r + 5, 2, 2, d);
      };
      cap(8, 16, 7, "#b06ac9", "#f2d9ff");
      cap(32, 17, 6, "#b06ac9", "#f2d9ff");
      cap(20, 15, 11, "#e8c7f2", "#ffffff");
    });
    if (Math.abs(host.me.x - PATCH.x) < 24 && Math.abs(host.me.y - PATCH.y) < 18) this.solids.push({ ref: this.shroom, x: PATCH.x, y: PATCH.y, z: 13, w: 40, h: 26, rot: 0 });
    this.knot ??= l.art(2, 2, (box) => box(0, 0, 2, 2, "#fdf6dc"));
    for (const [id, r] of this.round) {
      const at = l.where(id);
      if (!at || Math.abs(at.x - host.me.x) > 24) continue;
      const look = id === 0 ? host.mySkin() : r.skin;
      const z = this.z(id, now), k = this.swell(r, now);
      const by = r.holder >= 0 ? l.where(r.holder) : null;
      // From the ankle to the hand, with a belly in it. Loose, it just hangs
      const end = by ? { x: by.x + 0.2, y: by.y, z: 17 } : { x: at.x + Math.sin(now * 0.002) * 0.15, y: at.y, z: Math.max(3, z - 34) };
      for (let i = 0; i <= 14; i++) {
        const u = i / 14, sag = by ? Math.sin(u * Math.PI) * 7 : 0;
        l.board(this.knot, at.x + (end.x - at.x) * u, at.y + (end.y - at.y) * u, z + 2 + (end.z - z - 2) * u - sag, 2, 2);
      }
      const rock = Math.sin(now * 0.0017 + id) * 0.12;
      // Their own clothes, a slice at a time, each as wide as a ball is at that height
      const high = 14 + k * 30, across = 24 + k * 32;
      for (let i = 0; i < SLICES; i++) {
        const v = ((i + 0.5) / SLICES) * 2 - 1;
        const slice = cutout(l, look, Dir.Down, 1, 18 + (i * 14) / SLICES, 18 + ((i + 1) * 14) / SLICES, 6);
        const w = across * (1 - k + k * Math.sqrt(1 - v * v * 0.86));
        if (slice) l.board(slice, at.x + (Math.sin(rock) * -v * high * 0.5) / 32, at.y, z + high * (0.5 - v / 2), w, high / SLICES + 1, 0);
      }
      const face = cutout(l, look, Dir.Down, 1, 1, 19);
      if (face) l.board(face, at.x + (Math.sin(rock) * high * 0.6) / 32, at.y, z + high + 6, 32 * (1 + k * 0.12), 18 * (1 + k * 0.12), rock);
    }
  }
}
