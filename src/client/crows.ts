/** Carriage by crow (`shared/crows.ts`): up in five slices, down in five slices, and not the same way up. */
import { Crow, DOWN_SEC, GAP_SEC, LATE_SEC, LIFT_SEC, pack, PERCH, PERCH_REACH, SLICES, SORTED, STOPS, swap, unpack, WHOLE_SEC } from "../shared/crows";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { cutout, stride } from "./crowd";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** A person is this many rows high from the soles up, and a slice so many of them. */
const TOP = 2;
const ROWS = 6;
const EEK = ["Your knees are above your hat.", "Is that a new look?", "You have been put down the wrong way.", "I did not know that you came apart.", "Which end do I say good morning to?"];

interface Trip {
  x: number;
  y: number;
  tx: number;
  ty: number;
  at: number;
  order: number[];
  heard: number;
}

const ease = (u: number): number => 1 - (1 - Math.min(1, Math.max(0, u))) ** 3;

export class CrowsView implements Outing {
  readonly solids: Solid[] = [];
  private readonly trips = new Map<number, Trip>();
  /** Put together, after a fashion. */
  private readonly jumbled = new Map<number, { order: number[]; skin: number; at: number }>();
  private moved = false;
  private pressAt = 0;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  ails(id: number): readonly string[] {
    return this.trips.has(id) ? ["in transit, in five parts"] : this.jumbled.has(id) ? ["delivered, not yet in order"] : [];
  }

  talk(): void {
    const { host } = this.l;
    host.dialogue("Aya's crows (文々。新聞)", "“Anywhere on the campus, in five parts. All of you will get there. We do not say in what order.”", STOPS.map((s, i) => ({ prompt: s.name, answer: "", onSelect: () => host.send({ k: "crow", x: host.me.x, y: host.me.y, a: Crow.Go, to: i }) })));
  }

  private look(id: number, skin: number): number {
    return id === 0 ? this.l.host.mySkin() : skin;
  }

  private near(x: number, y: number): boolean {
    const { host } = this.l;
    return host.room() === "outside" && Math.hypot(host.me.x - x, host.me.y - y) < 14;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, id = ev.id === host.myId() ? 0 : ev.id;
    if (ev.a === Crow.Go) {
      this.trips.set(id, { x: ev.x, y: ev.y, tx: ev.tx ?? ev.x, ty: ev.ty ?? ev.y, at: ev.at ?? host.clockSec(now), order: unpack(ev.to ?? SORTED), heard: 0 });
      this.jumbled.set(id, { order: unpack(ev.to ?? SORTED), skin: ev.skin, at: now + WHOLE_SEC * 1000 });
      if (this.near(ev.x, ev.y)) playSfx("catch");
      if (id !== 0) return;
      this.moved = false;
      host.settle();
      host.note("crow");
      host.toast("Five crows look you up and down, and agree on who takes what.", 3200);
    } else if (ev.a === Crow.Sort) {
      const was = this.jumbled.get(id), code = ev.to ?? SORTED;
      if (code !== SORTED) this.jumbled.set(id, { order: unpack(code), skin: ev.skin, at: was?.at ?? now });
      else this.jumbled.delete(id);
      const p = this.l.where(id);
      if (p && this.near(p.x, p.y)) playSfx(code === SORTED ? "coin" : "boing");
      if (id !== 0) return;
      this.l.float(0, 200, 8);
      if (code === SORTED) host.toast("That is all of you, and the right way up. You check twice.", 3400);
    }
  }

  forget(): void {
    this.trips.clear();
    this.jumbled.clear();
  }

  tick(now: number): void {
    const { host } = this.l, clock = host.clockSec(now);
    for (const [id, t] of this.trips) {
      const sec = clock - t.at;
      if (id === 0 && !this.moved && sec > DOWN_SEC - 0.7) {
        this.moved = true;
        host.elsewhere(t.tx, t.ty);
      }
      // A thud for each
      const down = t.order.filter((_, j) => sec > this.lands(j)).length;
      if (down > t.heard) {
        t.heard = down;
        if (this.near(t.tx, t.ty)) playSfx("land");
        if (down === SLICES - 1 && id === 0) host.toast("One of you is missing. The crow has seen something shiny.", 3000);
      }
      if (sec < WHOLE_SEC) continue;
      this.trips.delete(id);
      if (id === 0) host.toast("All of you has arrived. Press X to change places with yourself, until you look right.", 5200);
      if (this.near(t.tx, t.ty)) this.l.react(t.tx, t.ty, 6, 2, EEK, now);
    }
  }

  private lands(j: number): number {
    return DOWN_SEC + GAP_SEC * j + (j === SLICES - 1 ? LATE_SEC : 0);
  }

  // ── Us ──

  private get flying(): boolean {
    return this.trips.has(0);
  }

  /** Somebody in a muddle, within reach. Ourselves first. */
  private muddle(): number | null {
    const { host } = this.l;
    if (this.jumbled.has(0) && !this.flying) return 0;
    for (const id of this.jumbled.keys()) {
      const p = this.l.where(id);
      if (p && !this.trips.has(id) && Math.hypot(p.x - host.me.x, p.y - host.me.y) < 2) return id;
    }
    return null;
  }

  label(): string | null {
    const { host } = this.l;
    if (this.flying) return null;
    const id = this.muddle();
    if (id === 0) return "Sort yourself out";
    if (!host.free() || host.carried() || !host.onFoot()) return null;
    if (id !== null) return `Sort ${host.nameOf(id) ?? "them"} out`;
    return Math.hypot(host.me.x - PERCH.x, host.me.y - PERCH.y) < PERCH_REACH ? "Be delivered" : null;
  }

  use(now: number): boolean {
    const { host } = this.l;
    if (!this.label()) return false;
    if (now - this.pressAt < 190) return true;
    this.pressAt = now;
    const id = this.muddle();
    if (id === null) this.talk();
    else host.send({ k: "crow", x: host.me.x, y: host.me.y, a: Crow.Sort, to: id || host.myId() });
    return true;
  }

  holds(): boolean {
    return this.flying;
  }

  occupied(): boolean {
    return this.flying;
  }

  urgent(): boolean {
    return this.jumbled.has(0) && !this.flying;
  }

  inside(id: number): boolean {
    return this.trips.has(id) || this.jumbled.has(id);
  }

  slip(now: number): string | null {
    const t = this.trips.get(0);
    if (t) return `Delivered: ${t.order.filter((_, j) => this.l.host.clockSec(now) - t.at > this.lands(j)).length} of ${SLICES}`;
    const j = this.jumbled.get(0);
    if (!j) return null;
    let n = 0;
    for (let o = j.order; pack(o) !== SORTED; o = swap(o)) n++;
    return `In the wrong order · ${n} to go`;
  }

  // ── Pictures ──

  private crow(up: boolean): SpriteRef {
    const key = up ? "up" : "down";
    let ref = this.pics.get(key);
    if (!ref) this.pics.set(key, (ref = this.l.art(24, 16, (box) => {
      if (up) {
        box(2, 1, 6, 5, "#17141f");
        box(16, 1, 6, 5, "#17141f");
        box(5, 4, 5, 4, "#17141f");
        box(14, 4, 5, 4, "#17141f");
      } else {
        box(1, 8, 7, 4, "#17141f");
        box(16, 8, 7, 4, "#17141f");
        box(4, 6, 6, 4, "#17141f");
        box(14, 6, 6, 4, "#17141f");
      }
      box(8, 5, 8, 7, "#17141f");
      box(9, 3, 6, 5, "#262133");
      box(11, 7, 2, 2, "#e8a83a");
      box(10, 5, 1, 1, "#ffffff");
      box(13, 5, 1, 1, "#ffffff");
      box(10, 12, 1, 4, "#e8a83a");
      box(13, 12, 1, 4, "#e8a83a");
      // The press card
      box(11, 10, 3, 2, "#d13a4a");
    })));
    return ref;
  }

  private perch(): SpriteRef {
    let ref = this.pics.get("perch");
    if (!ref) this.pics.set("perch", (ref = this.l.art(48, 52, (box) => {
      box(22, 8, 5, 44, "#2a1a14");
      box(23, 9, 3, 42, "#7a4a30");
      box(2, 10, 44, 5, "#2a1a14");
      box(3, 11, 42, 3, "#8c5a3a");
      box(12, 24, 24, 16, "#2a1a14");
      box(13, 25, 22, 14, "#f2e6cf");
      box(15, 27, 18, 2, "#2a2433");
      for (let i = 0; i < 5; i++) box(16 + (i * 7) % 5, 31 + i, 14 - ((i * 7) % 5), 1, i % 2 ? "#d13a4a" : "#6a6478");
    })));
    return ref;
  }

  private slab(id: number, skin: number, s: number, x: number, y: number, z: number, dir: Dir, moving: boolean, now: number, rot = 0): void {
    const ref = cutout(this.l, this.look(id, skin), dir, stride(now, moving), TOP + s * ROWS, TOP + (s + 1) * ROWS);
    if (ref) this.solids.push({ ref, x, y, z, w: 32, h: ROWS, rot, bare: true });
  }

  private flight(id: number, t: Trip, skin: number, now: number): void {
    const sec = this.l.host.clockSec(now) - t.at, flap = Math.floor(now / 120) & 1;
    if (sec < DOWN_SEC) {
      // From the hat down, each to its crow
      for (let s = 0; s < SLICES; s++) {
        const u = Math.max(0, sec - 0.35 - s * LIFT_SEC), z = (SLICES - 1 - s) * ROWS + 3 + u * u * 170;
        if (z > 460) continue;
        const wob = u > 0 ? Math.sin(now * 0.008 + s * 2) * 0.12 : 0, x = t.x + wob * 2 + u * (s - 2) * 0.25;
        this.slab(id, skin, s, x, t.y, z, Dir.Down, false, now, wob);
        const come = Math.min(1, sec / (0.35 + s * LIFT_SEC));
        this.solids.push({ ref: this.crow(flap === (s & 1)), x: x + (1 - come) * (s % 2 ? 3 : -3), y: t.y - 0.02, z: z + 9 + (1 - come) * 90, w: 24, h: 16, rot: 0, bare: true });
      }
      return;
    }
    t.order.forEach((s, j) => {
      const at = this.lands(j), u = (sec - at + 1.1) / 1.1;
      if (u < 0) return;
      const z = j * ROWS + 3 + (1 - ease(u)) * 260, side = (j % 2 ? 1 : -1) * (1 - ease(u)) * 1.6;
      this.slab(id, skin, s, t.tx + side, t.ty - j * 0.002, z, Dir.Down, false, now, u < 1 ? Math.sin(now * 0.01) * 0.1 : 0);
      const gone = Math.max(0, sec - at);
      if (gone < 1.4) this.solids.push({ ref: this.crow(flap === (j & 1)), x: t.tx + side + gone * (j % 2 ? 3 : -3), y: t.ty - 0.05, z: z + 10 + gone * gone * 130, w: 24, h: 16, rot: 0, bare: true });
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    if (Math.hypot(host.me.x - PERCH.x, host.me.y - PERCH.y) < 26) {
      this.solids.push({ ref: this.perch(), x: PERCH.x, y: PERCH.y + 0.8, z: 26, w: 48, h: 52, rot: 0 });
      for (let i = 0; i < 3; i++) this.solids.push({ ref: this.crow(Math.sin(now * 0.0013 + i * 2.2) > 0.97), x: PERCH.x - 0.5 + i * 0.5, y: PERCH.y + 0.78, z: 49 + (Math.sin(now * 0.0017 + i * 1.7) > 0.93 ? 2 : 0), w: 20, h: 14, rot: 0, bare: true });
    }
    for (const [id, m] of this.jumbled) {
      const t = this.trips.get(id);
      if (t) {
        this.flight(id, t, m.skin, now);
        continue;
      }
      const at = this.l.where(id), who = id === 0 ? host.me : host.entities().get(id);
      if (!at || !who) continue;
      m.order.forEach((s, j) => {
        const sway = Math.sin(now * (who.moving ? 0.016 : 0.004) + j * 0.9) * (who.moving ? 0.05 : 0.02);
        this.slab(id, m.skin, s, at.x + sway, at.y - 0.02 - j * 0.002, at.z + j * ROWS + 3, this.l.facing(id, who.dir), who.moving, now);
      });
    }
  }
}
