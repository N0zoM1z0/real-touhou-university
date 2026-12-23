/** Full moon (`shared/hakutaku.ts`): Keine with horns, a hill of homework, and whatever has just turned up underneath. */
import { DESK_REACH, Grade, hornsAt, Mark, PUT_MS, PUT_REACH, THINGS, untilPut, WARNING_SEC } from "../shared/hakutaku";
import { KEINE } from "../shared/rollcall";
import { Flight, HORNED, type ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const RISE_MS = 260;
const SINK_MS = 220;
const STAMP_MS = 45_000;
const ENOUGH = ["ENOUGH. Everything back where it was!", "Who moved the Heian period?!", "Back! All of it! In ORDER!", "I am putting this ALL back."];
const UP = ["Where did THIS come from?", "I was standing there!", "I can see my house. I am on it.", "Is this… mine?", "Nobody move.", "This was in 1896."];
const MARKED = [
  ["A flower. You did well.", "Five petals and a spiral. Do not let it go to your head."],
  ["A triangle. See me.", "Nearly. A triangle."],
  ["A tick.", "Tick. Tick. Tick. Tick."],
] as const;
const TOLD = [
  "A red flower, over your head, where everybody can see it. Very well done.",
  "A red triangle, over your head. It means almost.",
  "A red tick, over your head. In this school that means wrong.",
] as const;

interface Under {
  thing: number;
  at: number;
  x: number;
  y: number;
  /** Since when it has been on its way out. */
  off: number;
}

export class HakutakuView implements Outing {
  readonly solids: Solid[] = [];
  /** Who is on top of what, 0 being us. */
  private readonly up = new Map<number, Under>();
  private readonly stamps = new Map<number, { grade: Grade; at: number }>();
  private keine = 0;
  private askedAt = 0;
  private warned = -1;
  private told = false;
  private landed = 0;

  constructor(private readonly l: OutingLender) {}

  private own(id: number): number {
    return id === this.l.host.myId() ? 0 : id;
  }

  private at(id: number): { x: number; y: number } | null {
    return id === 0 ? this.l.host.me : (this.l.host.entities().get(id) ?? null);
  }

  private says(text: string, now: number): void {
    const e = this.l.host.entities().get(this.keine);
    if (!e) return;
    e.chatText = text;
    e.chatUntil = now + 2800;
  }

  private get horned(): boolean {
    return hornsAt(this.l.host.clockSec(performance.now())) !== null;
  }

  private get close(): boolean {
    const { me } = this.l.host;
    return this.l.host.room() === "outside" && Math.hypot(me.x - KEINE.x, me.y - KEINE.y) < PUT_REACH + 3;
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const clock = host.clockSec(now);
    for (const [id, u] of this.up) {
      if ((u.off && now - u.off > SINK_MS) || now - u.at > PUT_MS + 2500 || !this.at(id) || (id === 0 && !outdoors)) this.up.delete(id);
    }
    if (hornsAt(clock) === null) {
      this.warned = -1;
      return;
    }
    this.keine = 0;
    for (const e of host.entities().values()) if (e.isNpc && e.name === "Dean Keine") this.keine = e.id;
    if (!outdoors || !this.close) return;
    if (!this.told) {
      this.told = true;
      host.toast("Full moon. Keine has horns, a ribbon on one of them, and a month of marking to do. She will put everything back tonight, wherever people happen to be standing.", 6500);
    }
    const left = untilPut(clock)!;
    const round = Math.floor((clock + left) / 10);
    if (left > WARNING_SEC || this.warned === round) return;
    this.warned = round;
    playSfx("gong");
    this.says(ENOUGH[round % ENOUGH.length]!, now);
  }

  wears(id: number): number | null {
    return id !== 0 && id === this.keine && this.horned ? HORNED : null;
  }

  // ── On top of it ──

  z(id: number, now: number): number {
    const u = this.up.get(id);
    if (!u) return 0;
    const high = THINGS[u.thing]!.up;
    if (u.off) return high * (1 - ((now - u.off) / SINK_MS) ** 2);
    const t = (now - u.at) / RISE_MS;
    // Up like a cork, a little further than it should, and down onto it
    return t < 1 ? high * t : high + Math.max(0, Math.sin(Math.min(1, (t - 1) / 1.6) * Math.PI)) * 16;
  }

  holds(): boolean {
    return this.up.has(0);
  }

  label(): string | null {
    const u = this.up.get(0);
    if (u) return u.off ? null : "Climb down";
    const { host } = this.l;
    const e = host.entities().get(this.keine);
    return this.horned && e && host.free() && Math.hypot(e.x - host.me.x, e.y - host.me.y) <= DESK_REACH - 0.3 ? "Hand yourself in" : null;
  }

  use(now: number): boolean {
    if (now - this.askedAt < 500) return true;
    this.askedAt = now;
    const { host } = this.l;
    host.send({ k: "mark", x: host.me.x, y: host.me.y, a: this.up.has(0) ? Mark.Down : Mark.Hand });
    return true;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = this.own(ev.id);
    const near = this.close && Math.hypot(ev.x - host.me.x, ev.y - host.me.y) < 15;
    if (ev.a === Mark.Under) {
      if (id === 0 && (!host.free() || !host.onFoot())) return;
      this.up.set(id, { thing: Math.min(THINGS.length - 1, ev.to ?? 0), at: now, x: ev.x, y: ev.y, off: 0 });
      if (near && now - this.landed > 200) {
        this.landed = now;
        playSfx("headbutt");
        host.shake(4, 220);
      }
      if (id === 0) {
        host.note("putback");
        host.toast(ev.to === THINGS.length - 1 ? "Suzunaan is back. It went back underneath you. (X to climb down)" : "It is back where it was, and you are on it. (X to climb down)", 4600);
      } else if (near && Math.random() < 0.5) this.l.react(ev.x, ev.y, 1, 1, UP, now);
      return;
    }
    if (ev.a === Mark.Down) {
      const u = this.up.get(id);
      if (!u || u.off) return;
      u.off = now;
      if (near) playSfx("gap");
      return;
    }
    if (ev.a === Mark.Hand) {
      const grade = Math.min(2, ev.to ?? 0) as Grade;
      this.stamps.set(id, { grade, at: now });
      if (near) playSfx("stamp");
      this.says(MARKED[grade][Math.floor(now / 1000) % 2]!, now);
      if (id === 0) {
        host.note("marked");
        host.toast(TOLD[grade], 4600);
      }
      return;
    }
    if (ev.a !== Mark.Horns) return;
    this.says("I have SEEN this homework. Twice.", now);
    if (near) {
      playSfx("headbutt");
      host.shake(6, 300);
    }
    if (id !== 0 || !host.free() || host.transport.isActive()) return;
    const { me } = host;
    const e = this.at(this.keine) ?? KEINE;
    const d = Math.hypot(me.x - e.x, me.y - e.y) || 1;
    for (const far of [9, 7, 5, 3]) {
      const to = host.grid.findNearestWalkable(me.x + ((me.x - e.x) / d) * far, me.y + ((me.y - e.y) / d) * far, 3);
      if (!to || Math.hypot(to.x - me.x, to.y - me.y) < 2.5) continue;
      host.transport.throwPlayer(Flight.Toss, me.x, me.y, to.x, to.y, host.grid, performance.now(), [], "Horns, this time. There is a ribbon mark on you.");
      return;
    }
  }

  // ── Pictures ──

  private readonly inks: SpriteRef[] = [];
  private pile: SpriteRef | null = null;
  private page: SpriteRef | null = null;

  private stamp(g: Grade): SpriteRef {
    return (this.inks[g] ??= this.l.art(15, 15, (box) => {
      const RED = "#e0263c";
      const dot = (x: number, y: number) => box(Math.round(x), Math.round(y), 1, 1, RED);
      if (g === Grade.Flower) {
        for (let i = 0; i < 90; i++) {
          const a = (i / 90) * Math.PI * 2;
          const r = 5.6 + Math.abs(Math.sin(a * 3)) * 1.4;
          dot(7 + Math.cos(a) * r, 7 + Math.sin(a) * r);
        }
        for (let i = 0; i < 50; i++) dot(7 + Math.cos(i * 0.22) * (i / 50) * 4, 7 + Math.sin(i * 0.22) * (i / 50) * 4);
      } else if (g === Grade.Triangle) {
        for (let i = 0; i <= 12; i++) {
          dot(1 + i, 13);
          dot(1 + i / 2, 13 - i);
          dot(13 - i / 2, 13 - i);
          dot(1 + i, 12);
        }
      } else {
        for (let i = 0; i < 5; i++) box(1 + i, 7 + i, 2, 2, RED);
        for (let i = 0; i < 9; i++) box(5 + i, 11 - i, 2, 2, RED);
      }
    }));
  }

  private papers(): SpriteRef {
    return (this.pile ??= this.l.art(30, 58, (box) => {
      for (let i = 0; i < 18; i++) {
        const x = 3 + Math.round(Math.sin(i * 1.9) * 2), y = 55 - i * 3;
        box(x, y, 24, 3, "#8d7a58");
        box(x + 1, y, 22, 2, i % 4 === 1 ? "#e6d4ac" : "#fbf5e4");
        if (i % 5 === 2) box(x + 17, y, 4, 2, "#e0263c");
      }
    }));
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { l } = this;
    if (l.host.room() !== "outside") return;
    for (const [id, u] of this.up) {
      const t = THINGS[u.thing]!, ref = l.sprite(t.sprite), at = this.at(id);
      if (!ref || !at) continue;
      const k = u.off ? 1 - (now - u.off) / SINK_MS : Math.min(1, (now - u.at) / RISE_MS);
      if (k <= 0) continue;
      // Behind the feet that are on it
      this.solids.push({ ref, x: at.x, y: at.y + 0.12, z: (ref.h * k) / 2 - 6, w: ref.w * (1.25 - k * 0.25), h: ref.h * k, rot: 0 });
    }
    for (const [id, s] of this.stamps) {
      const p = l.where(id);
      if (now - s.at > STAMP_MS || !p) {
        this.stamps.delete(id);
        continue;
      }
      const fresh = Math.max(0, 1 - (now - s.at) / 220);
      const size = 13 + fresh * 26;
      this.solids.push({ ref: this.stamp(s.grade), x: p.x, y: p.y - 0.04, z: p.z + 57 + this.z(id, now), w: size, h: size, rot: 0.16, bare: true });
    }
    if (!this.horned || Math.hypot(l.host.me.x - KEINE.x, l.host.me.y - KEINE.y) > 26) return;
    for (const [i, x] of [-1.35, 1.3, 2.15].entries()) this.solids.push({ ref: this.papers(), x: KEINE.x + x, y: KEINE.y + 0.3 - i * 0.12, z: 29 - i * 5, w: 30, h: 58 - i * 10, rot: 0 });
    // Faster and higher, the nearer it is
    const left = untilPut(l.host.clockSec(now))!;
    const storm = Math.max(0, 1 - left / 7);
    this.page ??= l.art(9, 11, (box) => {
      box(0, 0, 9, 11, "#b8a888");
      box(1, 0, 8, 10, "#fdf8ea");
      for (const y of [2, 4, 6]) box(2, y, y === 4 ? 4 : 5, 1, "#7a6a54");
      box(6, 7, 2, 2, "#e0263c");
    });
    const n = 5 + Math.round(storm * 13);
    for (let i = 0; i < n; i++) {
      const a = now * (0.0011 + storm * 0.0022) + i * 2.399;
      const r = 1.1 + (i % 5) * 0.28 + storm * 1.5;
      l.board(this.page, KEINE.x + Math.cos(a) * r, KEINE.y + Math.sin(a) * r * 0.55, 24 + ((i * 17) % 40) + Math.sin(now * 0.002 + i) * 6 + storm * 22, 9, 11, a * 1.7, 0.95);
    }
  }
}
