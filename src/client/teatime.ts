/** One cup of tea, please (`shared/teatime.ts`), and everything that comes with it. */
import { lacks, Tea, TEA_BELL, TEA_BELL_REACH, THINGS } from "../shared/teatime";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender, Unit as Going } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const COMING = ["Coming!", "Mind out! Hot!", "Who ordered this?", "I have it! I have it!", "Is it for here?", "One moment! One moment!"];
const DONE = ["Ta-daa.", "All that for one cup.", "Do we get one?", "I ran all the way.", "Is it nice?", "I only carried the tongs."];
const ORPHAN_MS = 45_000;

type Art = Parameters<OutingLender["art"]>[2];
interface Piece {
  w: number;
  h: number;
  draw: Art;
  /** Where it goes, from the middle of the table: tiles, and pixels up. */
  x: number;
  y: number;
  z: number;
  flat?: boolean;
}

const INK = "#2a1a14";
/** In the order of `THINGS`. */
const PIECES: readonly Piece[] = [
  { w: 18, h: 34, x: 2.1, y: 0.5, z: 17, draw: (box) => {
    box(8, 0, 2, 20, "#8c5a3a");
    box(4, 19, 10, 3, "#d13a4a");
    box(2, 22, 14, 11, "#b8903a");
    for (let i = 0; i < 5; i++) box(3 + i * 3, 24, 1, 10, "#7a5a20");
  } },
  { w: 128, h: 66, x: 0, y: 0, z: 0, flat: true, draw: (box) => {
    box(0, 0, 128, 66, "#7a1428");
    box(3, 3, 122, 60, "#c8344a");
    for (let i = 0; i < 12; i++) box(6 + i * 10, 6, 1, 54, "#b0283e");
    box(3, 5, 122, 2, "#e8c050");
    box(3, 59, 122, 2, "#e8c050");
  } },
  { w: 64, h: 26, x: 0, y: 0, z: 13, draw: (box) => {
    box(0, 0, 64, 11, INK);
    box(1, 1, 62, 8, "#a5703f");
    box(1, 1, 62, 3, "#c08a54");
    box(5, 10, 6, 16, INK);
    box(53, 10, 6, 16, INK);
    box(6, 11, 4, 14, "#7a4a30");
    box(54, 11, 4, 14, "#7a4a30");
  } },
  { w: 50, h: 15, x: 0, y: -0.02, z: 20, draw: (box) => {
    box(0, 0, 50, 10, "#f4f0fa");
    box(2, 10, 46, 3, "#dcd4ec");
    for (let i = 0; i < 9; i++) box(2 + i * 5, 13, 3, 2, "#dcd4ec");
    box(2, 2, 46, 1, "#c6d8f0");
  } },
  { w: 16, h: 5, x: 0, y: -0.06, z: 23, draw: (box) => {
    box(0, 0, 16, 4, "#4a5a8c");
    box(1, 0, 14, 3, "#ffffff");
    box(4, 1, 8, 1, "#b8c8ea");
  } },
  { w: 12, h: 10, x: 0, y: -0.08, z: 28, draw: (box) => {
    box(0, 0, 10, 9, "#4a5a8c");
    box(1, 1, 8, 7, "#ffffff");
    box(1, 4, 8, 1, "#6f8ad0");
    box(9, 2, 3, 5, "#4a5a8c");
    box(10, 3, 1, 3, "#ffffff");
  } },
  { w: 22, h: 17, x: -0.58, y: -0.05, z: 30, draw: (box) => {
    box(8, 0, 5, 3, INK);
    box(3, 3, 14, 13, INK);
    box(4, 4, 12, 11, "#5f8a6a");
    box(5, 5, 4, 5, "#8fbf9a");
    box(16, 6, 5, 3, INK);
    box(0, 5, 4, 2, INK);
    box(0, 6, 2, 6, INK);
  } },
  { w: 8, h: 14, x: -0.58, y: -0.08, z: 46, draw: (box) => {
    box(3, 0, 2, 4, "#ffffff");
    box(1, 4, 2, 4, "#e8e4f4");
    box(4, 8, 2, 5, "#ffffff");
  } },
  { w: 10, h: 13, x: -0.95, y: -0.1, z: 29, draw: (box) => {
    box(0, 2, 10, 11, INK);
    box(1, 3, 8, 9, "#2f6f4a");
    box(2, 5, 6, 4, "#f2e6cf");
    box(1, 0, 8, 3, INK);
    box(2, 1, 6, 1, "#c0b0a0");
  } },
  { w: 13, h: 11, x: 0.42, y: -0.06, z: 28, draw: (box) => {
    box(0, 4, 13, 7, "#4a5a8c");
    box(1, 5, 11, 5, "#ffffff");
    box(2, 1, 4, 4, "#ffffff");
    box(6, 0, 4, 5, "#f0ecf8");
    box(6, 0, 1, 4, "#c6bcd8");
  } },
  { w: 5, h: 12, x: 0.42, y: -0.1, z: 38, draw: (box) => {
    box(0, 0, 1, 11, "#8a90a8");
    box(4, 0, 1, 11, "#8a90a8");
    box(1, 0, 3, 2, "#c4cadc");
    box(1, 10, 1, 2, "#8a90a8");
    box(3, 10, 1, 2, "#8a90a8");
  } },
  { w: 18, h: 5, x: 0.78, y: -0.12, z: 22, draw: (box) => {
    box(1, 0, 16, 4, "#ffd6e4");
    for (let i = 0; i < 6; i++) box(i * 3, 4, 2, 1, "#ff9ac0");
  } },
  { w: 15, h: 4, x: 0.78, y: -0.14, z: 24, draw: (box) => {
    box(0, 0, 15, 4, "#8c1c30");
    box(1, 0, 13, 3, "#ffffff");
  } },
  { w: 10, h: 8, x: 0.78, y: -0.16, z: 29, draw: (box) => {
    box(0, 0, 10, 8, "#7a4a20");
    box(1, 1, 8, 6, "#d8a04a");
    box(3, 2, 1, 1, "#7a4a20");
    box(6, 2, 1, 1, "#7a4a20");
    box(4, 4, 3, 1, "#7a4a20");
  } },
  { w: 9, h: 13, x: 0.12, y: 0.12, z: 33, draw: (box) => {
    box(1, 0, 7, 13, "#2a3a6a");
    box(2, 1, 5, 11, "#5a78c8");
    box(0, 5, 9, 5, "#2a3a6a");
    box(1, 6, 7, 3, "#7a9ae0");
  } },
  { w: 11, h: 18, x: 0.12, y: 0.1, z: 45, draw: (box) => {
    box(5, 8, 1, 10, "#3f7a3a");
    box(6, 11, 3, 2, "#5fa347");
    box(3, 0, 5, 9, "#f0b02a");
    box(1, 2, 9, 5, "#f0b02a");
    box(4, 3, 3, 3, "#7a4a20");
  } },
];

export class TeaTimeView implements Outing {
  readonly solids: Solid[] = [];
  private at: { x: number; y: number; by: number; much: number; since: number } | null = null;
  private readonly carries = new Map<number, number[]>();
  private readonly set = new Map<number, number>();
  private gone: { x: number; y: number; at: number; things: number[]; left: number } | null = null;
  private sipped = 0;
  private pressAt = 0;
  private readonly pics = new Map<number, SpriteRef>();
  private bell: SpriteRef | null = null;

  constructor(private readonly l: OutingLender) {}

  /** How many things there will be on that table, and round it. */
  private get wants(): number {
    return THINGS.filter((t) => t.with <= this.at!.much).length;
  }

  unit(): Going | null {
    return this.at ? { name: "one-cup-of-tea", text: `${this.set.size} of ${this.wants} dependencies satisfied` } : null;
  }

  talk(): void {
    const { host } = this.l, order = (to: number) => () => host.send({ k: "tea", x: host.me.x, y: host.me.y, a: Tea.Ask, to });
    host.dialogue("Rinnosuke Morichika (森近 霖之助)", "“One cup of tea. That is the simplest thing in the world. How would you like it?”", [
      { prompt: "Just tea", answer: "", onSelect: order(0) },
      { prompt: "With sugar", answer: "", onSelect: order(1) },
      { prompt: "With sugar, and a biscuit", answer: "", onSelect: order(2) },
    ]);
  }

  private far(x: number, y: number): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(host.me.x - x, host.me.y - y) : Infinity;
  }

  private says(id: number, text: string, now: number, ms = 2600): void {
    const e = this.l.host.entities().get(id);
    if (!e?.isNpc) return;
    e.chatText = text;
    e.chatUntil = now + ms;
  }

  private pick(lines: readonly string[]): string {
    return lines[Math.floor(Math.random() * lines.length)]!;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, near = this.far(ev.x, ev.y) < 15, to = ev.to ?? 0;
    switch (ev.a) {
      case Tea.Ask:
        this.at = { x: ev.x, y: ev.y, by: ev.id, much: to, since: now };
        this.gone = null;
        this.sipped = 0;
        this.carries.clear();
        this.set.clear();
        if (near) playSfx("classbell");
        if (ev.id === host.myId()) host.toast("“One tea!” Somebody repeats it further off. Somebody else repeats it further off than that. Then you hear feet.", 5200);
        break;
      case Tea.Bring: {
        const has = this.carries.get(ev.id);
        if (has) has.push(to);
        else this.carries.set(ev.id, [to]);
        if (near && this.carries.size % 3 === 1) this.says(ev.id, this.pick(COMING), now);
        break;
      }
      case Tea.Set: {
        this.set.set(to, now);
        for (const [id, has] of this.carries) if (has.includes(to)) {
          this.carries.set(id, has.filter((t) => t !== to));
          this.says(id, `${THINGS[to]!.name[0]!.toUpperCase()}${THINGS[to]!.name.slice(1)}!`, now, 1300);
        }
        if (near) playSfx(to === 0 ? "step" : to === 7 ? "splash" : "land");
        break;
      }
      case Tea.Sip:
        this.sipped = now;
        if (near) playSfx("coin");
        for (const id of this.carries.keys()) this.says(id, this.pick(DONE), now, 3600);
        if (ev.id !== host.myId()) break;
        host.note("tea");
        this.l.celebrate();
        host.toast(`One sip. It took ${to} things and ${this.carries.size} people. It is very good tea.`, 5600);
        break;
      case Tea.Over:
        if (this.at && this.set.size > 0) this.gone = { x: this.at.x, y: this.at.y, at: now, things: [...this.set.keys()], left: to };
        this.at = null;
        this.carries.clear();
        this.set.clear();
        break;
    }
  }

  forget(): void {
    this.at = this.gone = null;
    this.carries.clear();
    this.set.clear();
  }

  tick(now: number): void {
    if (this.gone && now - this.gone.at > ORPHAN_MS) this.gone = null;
    if (!this.at || this.far(this.at.x, this.at.y) > 16) return;
    // Everybody is standing there with something that has nowhere to go
    const { x, y } = this.at, done = new Set(this.set.keys());
    for (const [id, has] of this.carries) {
      const e = this.l.host.entities().get(id), t = has[0];
      if (!e || t === undefined || e.moving || now < e.chatUntil || Math.hypot(e.x - x, e.y - y) > 4.4) continue;
      const need = lacks(t, done);
      if (need !== null && Math.random() < 0.02) this.says(id, `This wants ${THINGS[need]!.name} first.`, now, 2200);
    }
  }

  private get ready(): boolean {
    return this.at !== null && !this.sipped && THINGS.every((t, i) => t.with > this.at!.much || this.set.has(i));
  }

  label(): string | null {
    const { host } = this.l;
    if (!host.free() || host.carried()) return null;
    if (this.at) return this.ready && this.far(this.at.x, this.at.y) < 3 ? "Have a sip" : null;
    return this.far(TEA_BELL.x, TEA_BELL.y) < TEA_BELL_REACH ? "Ring for tea" : null;
  }

  use(now: number): boolean {
    const { host } = this.l;
    if (!this.label()) return false;
    if (now - this.pressAt < 500) return true;
    this.pressAt = now;
    if (this.at) host.send({ k: "tea", x: host.me.x, y: host.me.y, a: Tea.Sip });
    else this.talk();
    return true;
  }

  slip(): string | null {
    if (!this.at || this.sipped || this.far(this.at.x, this.at.y) > 9) return null;
    return this.ready ? "One cup of tea" : `One cup of tea · ${this.set.size} of ${this.wants}`;
  }

  // ── Pictures ──

  private pic(i: number): SpriteRef {
    let ref = this.pics.get(i);
    if (!ref) this.pics.set(i, (ref = this.l.art(PIECES[i]!.w, PIECES[i]!.h, PIECES[i]!.draw)));
    return ref;
  }

  private put(i: number, x: number, y: number, drop: number, alpha = 1): void {
    const p = PIECES[i]!;
    this.solids.push({ ref: this.pic(i), x: x + p.x, y: y + p.y, z: p.z + drop, w: p.w, h: p.h, rot: 0, flat: p.flat, bare: i > 2 || p.flat, alpha });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (this.far(TEA_BELL.x, TEA_BELL.y) < 26) {
      this.bell ??= this.l.art(18, 34, (box) => {
        box(7, 12, 4, 22, INK);
        box(8, 13, 2, 20, "#7a4a30");
        box(1, 10, 16, 4, INK);
        box(2, 11, 14, 2, "#a5703f");
        box(4, 3, 10, 7, "#7a5a10");
        box(5, 2, 8, 7, "#e8c050");
        box(6, 3, 2, 4, "#fff0b0");
        box(8, 0, 2, 2, "#7a5a10");
      });
      this.solids.push({ ref: this.bell, x: TEA_BELL.x, y: TEA_BELL.y + 0.6, z: 17, w: 18, h: 34, rot: 0 });
    }
    const { at, gone } = this;
    if (at && this.far(at.x, at.y) < 26) {
      for (const [i, when] of this.set) {
        const u = Math.min(1, (now - when) / 260);
        this.put(i, at.x, at.y, PIECES[i]!.flat ? 0 : (1 - u) ** 2 * 34, PIECES[i]!.flat ? u : 1);
      }
      for (const [id, has] of this.carries) {
        const p = this.l.where(id), e = host.entities().get(id);
        if (!p || !e) continue;
        has.forEach((t, j) => {
          const q = PIECES[t]!, k = Math.min(1, 30 / q.w);
          this.l.board(this.pic(t), p.x, p.y - 0.03, p.z + 40 + j * 13 + (e.moving ? Math.abs(Math.sin(now * 0.012 + id)) * 3 : 0), q.w * k, q.h * k, Math.sin(now * 0.01 + id) * (e.moving ? 0.14 : 0.03));
        });
      }
    }
    if (!gone || this.far(gone.x, gone.y) > 26) return;
    // Cleared from the top down, and one thing falls off the table that is not there any more
    gone.things.forEach((t, i) => {
      const u = Math.max(0, (now - gone.at - (gone.things.length - i) * 130) / 260);
      if (t === gone.left) this.put(t, gone.x, gone.y, -Math.min(1, u * u) * (PIECES[t]!.z - PIECES[t]!.h / 2));
      else if (u < 1) this.put(t, gone.x, gone.y, u * 14, 1 - u);
    });
  }
}
