/** A ring of people, and a drum that has a mind of its own (`shared/bon.ts`). */
import { Bon, DRUM, DRUM_REACH, LOST, place, PLACES, RING_REACH, TOWER } from "../shared/bon";
import { Dir } from "../shared/protocol";
import { Flight, type ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { five, tone } from "./tones";

const FEET = ["My feet are not asking me.", "Left, clap, right, clap…", "Who IS that on the drum?", "I have been round four times.", "This is my third summer in this ring.", "Do not stop. If you stop it stops. I think."];
const ALIVE = ["It is still going.", "Nobody is up there.", "It is QUICKER now.", "Somebody hit it! Wrong!"];
/** A tune for it, one note a beat. */
const TUNE = [7, 9, 7, 5, 4, 5, 7, 7, 5, 4, 2, 4, 5, 4, 2, 0] as const;

export class BonView implements Outing {
  readonly solids: Solid[] = [];
  private readonly ring = new Map<number, number>();
  private beats = 0;
  private beatAt = 0;
  private gap = 600;
  private alive = false;
  private wrong = 0;
  private pressedAt = 0;
  private hitAt = -Infinity;
  private quakedAt = 0;

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = ev.id === host.myId() ? 0 : ev.id;
    switch (ev.a) {
      case Bon.Beat: {
        this.beats = ev.to ?? 0;
        this.beatAt = now;
        this.gap = ev.at ?? 600;
        if (!this.near(24)) return;
        playSfx("taiko", this.near(9) ? 1 : 0.4);
        if (this.ring.size) tone(five(TUNE[this.beats % TUNE.length]!, 330), five(TUNE[this.beats % TUNE.length]!, 330), 0.16, 0.06, "square", 0.02);
        if (this.beats % 9 === 0 && this.ring.size) this.l.react(TOWER.x, TOWER.y, 6, 1, this.alive ? ALIVE : FEET, now);
        return;
      }
      case Bon.Join:
        this.ring.set(id, ev.to ?? 0);
        if (id !== 0) return;
        host.settle();
        host.note("drum");
        return host.toast("You are in the ring. Your feet are the drum's now. Shift+X, if you can find the end of it.", 5200);
      case Bon.Part: {
        const p = this.l.where(id);
        this.ring.delete(id);
        if (id === 0 && p) host.elsewhere(Math.round(p.x), Math.round(p.y));
        return;
      }
      case Bon.Alive:
        this.alive = true;
        this.wrong = 0;
        if (this.near(20)) {
          playSfx("gong");
          host.toast("Nobody is drumming any more. The drum is. It has got the hang of it, and it would like to go a little faster.", 6400);
        }
        return;
      case Bon.Off:
        this.wrong = ev.to ?? 0;
        this.hitAt = now;
        if (!this.near(20)) return;
        tone(ev.tx ? 190 : 110, 60, 0.2, 0.3, "square");
        if (id === 0) host.toast(ev.tx ? "That was right on the beat. It is delighted. It goes faster." : `Wrong! Wonderful. It has noticed. ${this.wrong} of ${LOST}`, 2200);
        return;
      case Bon.End:
        return this.end(ev, now);
    }
  }

  private end(ev: ToyEvent, now: number): void {
    const { host } = this.l, list = ev.list ?? [], how = ev.to ?? 0, here = this.near(20);
    for (let i = 0; i + 2 < list.length; i += 3) {
      const id = list[i] === host.myId() ? 0 : list[i]!, from = this.l.where(id), x = list[i + 1]! - 64, y = list[i + 2]! - 64;
      this.ring.delete(id);
      if (!from) continue;
      if (id !== 0) {
        if (how === 2) this.l.float(id, 700, 46);
        continue;
      }
      if (how !== 2) host.elsewhere(x, y);
      else if (!host.carried()) host.transport.throwPlayer(Flight.Toss, from.x, from.y, x, y, host.grid, now, [], "The ring has let go of you.");
    }
    this.ring.clear();
    this.beats = 0;
    this.alive = false;
    if (!here) return;
    playSfx(how ? "gong" : "chat");
    if (how === 1) host.toast("It has lost its place. It tries once more, very quietly: don. And then it is only a drum.", 6000);
    if (how === 2) {
      host.shake(10, 600);
      host.toast("Faster than people can go round. So they go straight on.", 4600);
    }
  }

  forget(): void {
    this.ring.clear();
    this.beats = 0;
    this.alive = false;
  }

  private near(r: number): boolean {
    const { me, room } = this.l.host;
    return room() === "outside" && Math.hypot(me.x - TOWER.x, me.y - TOWER.y) < r;
  }

  // ── What we do ──

  private get drums(): boolean {
    const { me } = this.l.host;
    return Math.hypot(me.x - DRUM.x, me.y - DRUM.y) < DRUM_REACH - 0.1;
  }

  label(): string | null {
    if (!this.l.host.free() || this.ring.has(0)) return null;
    if (this.drums) return this.alive ? "Hit it. Wrong" : "DON";
    return this.beats && this.near(RING_REACH - 0.3) ? "Into the ring" : null;
  }

  urgent(): boolean {
    return this.beats > 0 && this.drums;
  }

  use(now: number): boolean {
    const { host } = this.l, what = this.label();
    if (!what) return false;
    if (now - this.pressedAt < 95) return true;
    this.pressedAt = now;
    host.send({ k: "bon", x: host.me.x, y: host.me.y, a: what === "Into the ring" ? Bon.Join : Bon.Beat });
    return true;
  }

  drop(): boolean {
    const { host } = this.l;
    if (!this.ring.has(0)) return false;
    host.send({ k: "bon", x: host.me.x, y: host.me.y, a: Bon.Part });
    return true;
  }

  holds(): boolean {
    return this.ring.has(0);
  }

  occupied(): boolean {
    return this.ring.has(0);
  }

  slip(): string | null {
    if (this.ring.has(0)) return this.alive ? "Nobody is at the drum. It goes on. Somebody has to hit it, out of time." : `Round and round · beat ${this.beats} · Shift+X lets go`;
    if (this.drums && this.alive) return `Between two beats, when it does not expect it · ${this.wrong} of ${LOST}`;
    return this.drums && this.beats ? `${Math.round(60_000 / this.gap)} a minute · ${this.ring.size} in the ring` : null;
  }

  ails(id: number): readonly string[] {
    return this.ring.has(id) ? ["is dancing, and cannot help it"] : [];
  }

  /** Between one step and the next. */
  private step(now: number): number {
    const u = Math.min(1, (now - this.beatAt) / Math.min(330, this.gap * 0.8));
    return this.beats - 1 + u * u * (3 - 2 * u);
  }

  adrift(id: number, now: number): { x: number; y: number; z: number } | null {
    const i = this.ring.get(id);
    if (i === undefined) return null;
    const p = place(i, this.step(now)), u = Math.min(1, (now - this.beatAt) / 260);
    return { ...p, z: Math.sin(u * Math.PI) * 7 };
  }

  gaze(now: number): { x: number; y: number } | null {
    return this.ring.has(0) ? this.adrift(0, now) : null;
  }

  turns(id: number): Dir | null {
    const i = this.ring.get(id);
    if (i === undefined) return null;
    // Two steps forward, one look at the tower, one look at the moon
    const a = ((i + this.beats) / PLACES) * Math.PI * 2 - Math.PI / 2, k = this.beats % 4;
    if (k === 2) return Math.abs(Math.cos(a)) > 0.7 ? (Math.cos(a) > 0 ? Dir.Left : Dir.Right) : Math.sin(a) > 0 ? Dir.Down : Dir.Up;
    if (k === 3) return Dir.Down;
    return Math.abs(Math.sin(a)) > 0.7 ? (Math.sin(a) > 0 ? Dir.Left : Dir.Right) : Math.cos(a) > 0 ? Dir.Up : Dir.Down;
  }

  tick(now: number): void {
    if (this.alive && this.near(8) && this.gap < 330 && now - this.quakedAt > 400) {
      this.quakedAt = now;
      this.l.host.shake(2, 200);
    }
  }

  // ── Pictures ──

  private readonly refs = new Map<string, SpriteRef>();
  private ref(key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let r = this.refs.get(key);
    if (!r) this.refs.set(key, (r = this.l.art(w, h, draw)));
    return r;
  }

  collect(now: number): void {
    this.solids.length = 0;
    if (!this.near(24)) return;
    const small = this.ref("drum", 40, 40, (box) => {
      for (let y = 0; y < 34; y++) for (let x = 0; x < 40; x++) {
        const r = Math.hypot((x - 19.5) / 19.5, (y - 16.5) / 16.5);
        if (r > 1) continue;
        const e = Math.hypot((x - 19.5) / 16, (y - 16.5) / 13.5);
        box(x, y, 1, 1, r > 0.93 ? "#33120c" : e > 1 ? (Math.floor(Math.atan2(y - 16.5, x - 19.5) * 5) % 2 ? "#d8432f" : "#a12420") : e < 0.3 ? "#8a5a3a" : e < 0.42 ? "#f8efd8" : "#efe0bd");
      }
      box(6, 30, 5, 10, "#5b3a22");
      box(29, 30, 5, 10, "#5b3a22");
    });
    const stick = this.ref("stick", 22, 4, (box) => {
      box(0, 0, 22, 4, "#33211a");
      box(1, 1, 20, 2, "#e8c48c");
    });
    const kick = this.beats ? Math.max(0, 1 - (now - this.beatAt) / 180) : 0, hit = Math.max(0, 1 - (now - this.hitAt) / 260);
    this.solids.push({ ref: small, x: DRUM.x, y: DRUM.y + 0.55, z: 20 + (this.alive ? kick * 12 : 0), w: 40 * (1 + kick * 0.16), h: 40 * (1 - kick * 0.1 + hit * 0.2), rot: (this.alive ? Math.sin(now * 0.02) * 0.08 : 0) + hit * 0.4 });
    if (this.alive) {
      // Held by nobody at all
      for (const s of [-1, 1]) this.l.board(stick, DRUM.x + s * 0.55, DRUM.y + 0.4, 46 - (this.beats % 2 === (s > 0 ? 1 : 0) ? kick * 22 : 0), 22, 4, s * (0.7 - kick * 0.5));
      const eye = this.ref("eye", 14, 8, (box) => {
        box(0, 1, 14, 6, "#1a0a0a");
        box(1, 2, 12, 4, "#fff6d8");
        box(5, 2, 4, 4, "#d8432f");
      });
      for (const s of [-1, 1]) this.l.board(eye, DRUM.x + s * 0.27, DRUM.y + 0.5, 28 + kick * 12, 14, now % 3100 < 140 ? 2 : 8, s * 0.2);
    }
    if (!this.beats) return;
    const wave = Math.min(1, (now - this.beatAt) / 420);
    const loop = this.ref("loop", 96, 56, (box) => {
      for (let i = 0; i < 200; i++) {
        const a = (i / 200) * Math.PI * 2;
        box(48 + Math.cos(a) * 46, 28 + Math.sin(a) * 26, 3, 2, "#fff3b0");
      }
    });
    this.solids.push({ ref: loop, x: TOWER.x, y: TOWER.y, z: 0, w: 96 + wave * 260, h: 56 + wave * 170, rot: 0, flat: true, bare: true, alpha: (1 - wave) * 0.6 });
  }
}
