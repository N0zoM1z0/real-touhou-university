/**
 * The group project, from the driving seat, of which there are four (`shared/project.ts`). The server says where the
 * engine is a few times a second; this keeps it rolling in between.
 */
import { BOARD_REACH, CREW, ENGINE_ID, gradeOf, HAND_IN, headingOf, PIECES, Project, seatAt, YARD } from "../shared/project";
import { Dir } from "../shared/protocol";
import { Ride } from "../shared/rides";
import type { ToyEvent } from "../shared/toys";
import type { Head } from "./convoy";
import { bearing, type Outing, type OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** By idea (`IDEAS` in the rules): what they say as they pull the lever. */
const OPINIONS = [
  ["South! It wants to be near water.", "The lake. It needs COOLING."],
  ["East. All good science is in the east.", "Back a bit. I dropped my pencil."],
  ["North! It is uphill, so it must be right.", "I know a shortcut. Trust me."],
  ["Mystia's stall is open!", "Can we stop for lunch?"],
  ["No no no. The OTHER left.", "I have read about this. Turn round."],
  ["I am not steering. I am supervising.", "Wait. What is the assignment again?"],
] as const;
const OUCH = ["That was not important.", "Was that load-bearing?", "It was like that before.", "Somebody write that down.", "We can say it is a feature."];

export class GroupProjectView implements Outing {
  readonly solids: Solid[] = [];
  private x: number = YARD.x;
  private y: number = YARD.y;
  private vx = 0;
  private vy = 0;
  private heard = { x: YARD.x as number, y: YARD.y as number, at: -Infinity };
  private frameAt = 0;
  private pieces = PIECES;
  private left = 0;
  private bangedAt = -Infinity;
  private readonly seats = new Map<number, number>();
  private sent = { want: 0, at: 0 };
  private askedAt = 0;
  private told = false;

  constructor(private readonly l: OutingLender) {}

  private get running(): boolean {
    return performance.now() - this.heard.at < 1500;
  }

  private get aboard(): boolean {
    return this.seats.has(0);
  }

  private own(id: number): number {
    return id === this.l.host.myId() ? 0 : id;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = this.own(ev.id);
    const near = Math.hypot(host.me.x - ev.x, host.me.y - ev.y) < 14;
    switch (ev.a) {
      case Project.Pose:
        if (!this.running) {
          this.x = ev.x;
          this.y = ev.y;
        }
        this.heard = { x: ev.x, y: ev.y, at: now };
        this.vx = ev.tx ?? 0;
        this.vy = ev.ty ?? 0;
        this.pieces = ev.to ?? PIECES;
        this.left = ev.at ?? 0;
        return;
      case Project.Seat: {
        const fresh = !this.seats.has(id);
        this.seats.set(id, ev.to!);
        if (id !== 0) return this.l.riding()?.hold(id, ENGINE_ID, now);
        if (!fresh) return;
        host.settle();
        this.l.riding()?.takeHold(ENGINE_ID, now);
        host.toast(this.told ? "Your lever is still warm." : "One engine, four levers. It goes wherever the four of you agree. Hold a direction, get it to the library before the deadline, and mind the furniture. R to walk out.", 7200);
        this.told = true;
        return;
      }
      case Project.Down:
        this.seats.delete(id);
        if (id !== 0) this.l.riding()?.release(id);
        return;
      case Project.Opinion: {
        const e = host.entities().get(ev.id);
        const said = OPINIONS[ev.tx ?? 0];
        if (!e || !said) return;
        e.chatText = said[(ev.id + this.left) % said.length]!;
        e.chatUntil = now + 2300;
        return;
      }
      case Project.Bang:
        this.shed(this.pieces - 1, now);
        this.pieces = ev.to ?? this.pieces;
        this.bangedAt = now;
        if (!near) return;
        playSfx("headbutt");
        host.shake(this.aboard ? 6 : 3, 240);
        this.l.react(ev.x, ev.y, 5, 1, OUCH, now);
        return;
      case Project.Done:
        if (near) {
          playSfx("spell");
          host.fireworks(ev.x, ev.y + 3, 3);
        }
        this.finish(ev.to ?? 0, ev.tx ?? 0);
        return;
      case Project.Off:
        if (this.aboard) host.toast("The deadline goes past at walking pace. Patchouli closes the hand-in box and does not look up.", 5200);
        this.end();
    }
  }

  private finish(pieces: number, spare: number): void {
    const { host } = this.l;
    const mine = this.aboard;
    this.end();
    if (!mine) return;
    const grade = gradeOf(pieces);
    host.note("project");
    host.toast(`Handed in with ${spare} seconds to spare and ${pieces} of ${PIECES} pieces. Patchouli walks round it once. “${grade}. Who did the work?” Four hands go up.`, 7600);
    if (grade.startsWith("A")) window.setTimeout(() => this.l.celebrate(), 3200);
  }

  private end(): void {
    const mine = this.aboard;
    for (const id of this.seats.keys()) if (id) this.l.riding()?.release(id);
    this.seats.clear();
    this.heard.at = -Infinity;
    if (mine) this.l.riding()?.letGo();
    this.x = YARD.x;
    this.y = YARD.y;
    this.vx = this.vy = 0;
    this.pieces = PIECES;
  }

  /** For the riders, who sit on it. */
  head(): Head | null {
    return this.running ? { x: this.x, y: this.y, dir: Math.abs(this.vx) > Math.abs(this.vy) ? (this.vx < 0 ? Dir.Left : Dir.Right) : this.vy > 0.3 ? Dir.Up : Dir.Down, ride: Ride.Boat } : null;
  }

  seat(id: number): { x: number; y: number; up: number } {
    const i = this.seats.get(id) ?? 0;
    const at = seatAt(i);
    return { x: this.x + at.x, y: this.y + at.y, up: (i < 2 ? 27 : 10) + this.jolt(performance.now()) };
  }

  private jolt(now: number): number {
    const t = (now - this.bangedAt) / 1000;
    return Math.abs(Math.sin(now * 0.021)) * Math.min(2, Math.hypot(this.vx, this.vy) * 0.5) + (t < 0.4 ? Math.sin((t / 0.4) * Math.PI) * 9 : 0);
  }

  tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.1, (now - this.frameAt) / 1000);
    this.frameAt = now;
    this.l.riding()?.carriage(ENGINE_ID, this.running ? this : null);
    if (!this.running) {
      if (this.seats.size > 0) this.end();
      return;
    }
    const age = Math.min(0.3, (now - this.heard.at) / 1000);
    const k = 1 - Math.exp(-dt * 11);
    this.x += this.vx * dt + (this.heard.x + this.vx * age - this.x) * k;
    this.y += this.vy * dt + (this.heard.y + this.vy * age - this.y) * k;
    if (!this.aboard || !outdoors) return;
    const { host } = this.l;
    const i = host.intent();
    const want = headingOf(i.x, i.y);
    if (want === this.sent.want ? now - this.sent.at < 1200 : now - this.sent.at < 90) return;
    this.sent = { want, at: now };
    host.send({ k: "project", x: host.me.x, y: host.me.y, a: Project.Opinion, to: want });
  }

  label(): string | null {
    const { host } = this.l;
    if (this.aboard || !host.free() || Math.hypot(host.me.x - this.x, host.me.y - this.y) > BOARD_REACH - 0.6) return null;
    return this.running ? "Take a lever" : "Start the group project";
  }

  use(now: number): boolean {
    if (now - this.askedAt < 400) return true;
    this.askedAt = now;
    const { host } = this.l;
    host.send({ k: "project", x: host.me.x, y: host.me.y, a: Project.Seat });
    return true;
  }

  slip(): string | null {
    if (!this.aboard) return null;
    if (this.left === 0) return `Waiting for the rest of the group · ${this.seats.size} of ${CREW}`;
    return `Library ${bearing(HAND_IN.x - this.x, HAND_IN.y - this.y)} · ${this.pieces} of ${PIECES} pieces · Deadline in ${this.left} s`;
  }

  // ── Pictures ──

  private readonly bodies = new Map<number, SpriteRef>();
  private readonly bits = new Map<number, SpriteRef>();
  private wheel: SpriteRef | null = null;

  /** What it loses, first to last, and where it was: x, y, w, h on the picture, and a colour. */
  private static readonly PARTS = [
    [40, 26, 16, 14, "#b4552d"], [6, 34, 8, 22, "#8f98a8"], [82, 34, 8, 22, "#8f98a8"], [60, 20, 12, 12, "#d9b44a"], [22, 20, 12, 12, "#7fc4a0"],
    [70, 4, 8, 20, "#6d7485"], [18, 6, 8, 18, "#6d7485"], [44, 4, 10, 24, "#4f5566"], [30, 14, 6, 8, "#c94f4f"],
  ] as const;

  private body(n: number): SpriteRef {
    let ref = this.bodies.get(n);
    if (!ref) {
      this.bodies.set(n, (ref = this.l.art(96, 72, (box) => {
        for (let i = 1; i < n; i++) {
          const [x, y, w, h, c] = GroupProjectView.PARTS[i]!;
          box(x - 1, y - 1, w + 2, h + 2, "#2a2433");
          box(x, y, w, h, c);
          box(x + 1, y + 1, Math.max(1, w >> 2), h - 2, "#ffffff55");
        }
        // The boiler, which is not coming off
        box(10, 24, 76, 36, "#2a2433");
        box(12, 26, 72, 32, "#3c7f74");
        box(12, 28, 72, 5, "#74bdae");
        box(12, 50, 72, 8, "#2b5f57");
        for (const x of [24, 46, 68]) box(x, 26, 3, 32, "#c9a24a");
        for (let x = 15; x < 82; x += 6) box(x, 54, 2, 2, "#d9e6e2");
        box(32, 36, 12, 12, "#2a2433");
        box(34, 38, 8, 8, "#fdf6dc");
        box(37, 39, 1, 4, "#b5342c");
        box(52, 38, 12, 9, "#ffb347");
        box(54, 40, 8, 5, "#ffe27a");
        if (n > 0) {
          const [x, y, w, h, c] = GroupProjectView.PARTS[0];
          box(x, y - 14, w, h, "#2a2433");
          box(x + 1, y - 13, w - 2, h - 2, c);
        }
      })));
    }
    return ref;
  }

  private bit(i: number): SpriteRef {
    let ref = this.bits.get(i);
    const [, , w, h, c] = GroupProjectView.PARTS[i]!;
    if (!ref) this.bits.set(i, (ref = this.l.art(w + 2, h + 2, (box) => {
      box(0, 0, w + 2, h + 2, "#2a2433");
      box(1, 1, w, h, c);
    })));
    return ref;
  }

  /** Something comes off, and goes its own way. */
  private shed(i: number, now: number): void {
    if (i < 0 || i >= PIECES) return;
    const ref = this.bit(i);
    const { x, y } = this;
    const a = i * 2.3;
    this.l.addFx(1500, now, (u, sec, put) => put(ref, x + Math.cos(a) * u * 2.6, y + Math.sin(a) * u * 1.2, Math.max(6, 30 + 230 * u * (1 - u) - 24 * u), ref.w, ref.h, sec * 7, Math.min(1, (1 - u) * 4)));
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { l } = this;
    if (l.host.room() !== "outside" || Math.abs(l.host.me.x - this.x) > 26 || Math.abs(l.host.me.y - this.y) > 20) return;
    const jolt = this.running ? this.jolt(now) : 0;
    const ref = this.body(this.pieces);
    this.solids.push({ ref, x: this.x, y: this.y - 0.1, z: 38 + jolt, w: 96, h: 72, rot: Math.sin(now * 0.013) * 0.012 * Math.min(3, Math.abs(this.vx)) });
    this.wheel ??= l.art(20, 20, (box) => {
      for (let k = -9; k < 10; k++) {
        const half = Math.round(Math.sqrt(100 - k * k));
        box(10 - half, 10 + k, half * 2, 1, "#2a2433");
        if (half > 3) box(12 - half, 10 + k, half * 2 - 4, 1, "#a5703f");
      }
      box(9, 1, 2, 18, "#2a2433");
      box(1, 9, 18, 2, "#2a2433");
      box(8, 8, 4, 4, "#ffd95c");
    });
    for (const s of [-1, 1]) this.solids.push({ ref: this.wheel, x: this.x + s * 0.86, y: this.y - 0.14, z: 11, w: 20, h: 20, rot: (this.x + this.y) * 3.2 });
    if (!this.running) return;
    this.steam(now);
  }

  private steam(now: number): void {
    const { l } = this;
    this.cloud ??= l.art(12, 10, (box) => {
      box(2, 0, 8, 10, "#e6e1f0");
      box(0, 2, 12, 6, "#e6e1f0");
      box(3, 2, 5, 4, "#ffffff");
    });
    for (let i = 0; i < 4; i++) {
      const u = (now * 0.0007 + i / 4) % 1;
      l.board(this.cloud, this.x - this.vx * u * 0.3 + Math.sin(i * 2.4 + u * 4) * 0.2, this.y, 78 + u * 40, 10 + u * 14, 8 + u * 12, 0, (1 - u) * 0.7);
    }
  }

  private cloud: SpriteRef | null = null;
}
