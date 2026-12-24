/** The fairy maids (`maids.ts`, their day in `shared/maids.ts`), and what they will tell you if you ask. */
import { Chore, maidAt, maidsIn, TRIP_SEC, type Maid } from "../shared/maids";
import { GALLERY } from "../shared/mansion";
import { foldSize } from "../shared/fold";
import { Dir } from "../shared/protocol";
import { maid, MAID_H, MAID_W } from "./maid_art";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const REACH = 1.7;
const WAY = [
  "The library? Second left. Or that was yesterday.", "I'm new. I've been new for sixty years.", "Upstairs is asleep. All of it.", "Sakuya knows! Don't tell her I don't.",
  "If you find the laundry, we would like it back.", "It's through the door. One of the doors.", "I'm not allowed near the good plates. These are the good plates.", "The house was smaller on Tuesday.",
];
const DOZE = ["…five more minutes…", "…I'm dusting…", "…yes, Head Maid… no, Head Maid…"];
const OOPS = ["Oh no.", "They were like that!", "That's eleven today. That's GOOD.", "Nobody saw. YOU didn't see."];
const TINY = ["Eek! A giant!", "Mind your FEET!", "It has shoes like BOATS!"];
const VAST = ["Did I drop a button?", "Oh! A button that waves!", "Somebody has left a guest on the floor."];
const TASTE = ["It needs salt.", "It needs… something else.", "Now it needs soup."];

export class Maids implements Part {
  readonly room = null;
  readonly kinds = [] as const;
  private said: { k: number; text: string; until: number } | null = null;
  private fallen = new Set<number>();
  private spokeAt = 0;
  private asked = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.said = null;
    this.fallen.clear();
  }

  on(): void {}

  *here(now: number): Generator<[number, Maid, number]> {
    const { host } = this.kit.l;
    const room = host.room(), clock = host.clockSec(now);
    for (const k of maidsIn(room)) {
      const m = maidAt(k, clock);
      yield [k, m, room === GALLERY ? foldSize(m.x, m.side) : 1];
    }
  }

  say(k: number, text: string, now: number, ms = 3200): void {
    this.said = { k, text, until: now + ms };
    this.spokeAt = now;
  }

  tick(now: number): void {
    const { l } = this.kit;
    const { me } = l.host;
    for (const [k, m, size] of this.here(now)) {
      const d = Math.hypot(m.x - me.x, m.y - me.y);
      if (m.fell < 0) this.fallen.delete(k);
      else if (!this.fallen.has(k)) {
        this.fallen.add(k);
        if (m.fell > 0.6) continue;
        this.smash(m, now);
        if (d < 12) playSfx("splash", 0.5);
        if (d < 12) playSfx("coin", 0.6);
        this.say(k, OOPS[Math.floor(Math.random() * OOPS.length)]!, now + 500, 2600);
      }
      if (now - this.spokeAt < 7000 || d > 2.4) continue;
      const ratio = (l.sizeOf(0, now) || 1) / size;
      if (ratio > 2) this.say(k, TINY[Math.floor(Math.random() * TINY.length)]!, now);
      else if (ratio < 0.5) this.say(k, VAST[Math.floor(Math.random() * VAST.length)]!, now);
      else if (m.chore === Chore.Taste) this.say(k, TASTE[this.asked++ % TASTE.length]!, now);
    }
  }

  private smash(m: Maid, now: number): void {
    const { plate } = this;
    const way = m.dir === Dir.Left ? -1 : 1;
    this.kit.l.addFx(TRIP_SEC * 1000 * 0.8, now, (u, s, put) => {
      for (let i = 0; i < 11; i++) {
        const v = Math.min(1, s / (0.35 + (i % 4) * 0.12));
        put(plate, m.x + way * (0.4 + v * (0.5 + (i % 5) * 0.42)), m.y + ((i * 7) % 5 - 2) * 0.2 * v, 3 + Math.sin(v * Math.PI) * (16 + i * 2), 11, 5, v < 1 ? s * 14 + i : (i % 3) * 0.3, u > 0.8 ? (1 - u) * 5 : 1);
      }
    });
  }

  act(now: number): Act | null {
    const { me } = this.kit.l.host;
    let best: { k: number; m: Maid; d: number } | null = null;
    for (const [k, m] of this.here(now)) {
      const d = Math.hypot(m.x - me.x, m.y - me.y);
      if (d < REACH && (!best || d < best.d)) best = { k, m, d };
    }
    if (!best) return null;
    const { k, m } = best;
    const doze = m.chore === Chore.Nap;
    return { rank: 9, label: doze ? "Wake her" : "Ask the way", run: (at) => {
      const from = doze ? DOZE : WAY;
      this.say(k, from[(this.asked++ + k) % from.length]!, at);
      playSfx("talk");
    } };
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    for (const [k, m, size] of this.here(now)) {
      const w = MAID_W * size, h = MAID_H * size;
      const at = (ref: SpriteRef, dx: number, z: number, rw = ref.w, rh = ref.h, rot = 0, front = 0.02) => solids.push({ ref, x: m.x + (dx * size) / 32, y: m.y - front, z: z * size, w: rw * size, h: rh * size, rot, bare: true });
      if (m.chore === Chore.Nap) {
        solids.push({ ref: maid(k, Dir.Down, 0), x: m.x, y: m.y, z: 12, w, h, rot: 0.16 });
        for (const o of [0, 0.5]) {
          const u = (now * 0.0005 + o) % 1;
          l.board(this.kit.zed, m.x + 0.35 + u * 0.35, m.y, 24 + u * 22, 5 + u * 4, 5 + u * 4, 0, 1 - u);
        }
      } else if (m.fell >= 0) {
        const flat = m.fell < TRIP_SEC - 0.7;
        solids.push({ ref: maid(k, flat ? Dir.Down : m.dir, 0), x: m.x, y: m.y, z: flat ? 8 : h / 2, w, h, rot: flat ? (m.dir === Dir.Left ? -1 : 1) * Math.PI * 0.5 : 0 });
      } else {
        const step = m.moving ? 1 + (Math.floor(now / 150 + k * 0.5) & 1) : 0;
        const bob = m.moving && m.chore !== Chore.Sweep ? Math.abs(Math.sin(now * 0.01 + k)) * 2 : 0;
        solids.push({ ref: maid(k, m.dir, step), x: m.x, y: m.y, z: h / 2 + bob, w, h, rot: 0 });
        const face = m.dir === Dir.Left ? -1 : m.dir === Dir.Right ? 1 : 0;
        if (m.chore === Chore.Sweep) at(this.broom, face * 12, 14, 9, 30, Math.sin(now * 0.004) * 0.35);
        else if (m.chore === Chore.Plates) for (let i = 0; i < 8; i++) at(this.plate, face * 11 + Math.sin(now * 0.006 + k) * i * 0.7, 13 + bob + i * 3, 13, 5, 0, 0.03 + i * 0.002);
        else if (m.chore === Chore.Stir) at(this.ladle, Math.sin(now * 0.005) * 6, 24, 4, 16, Math.sin(now * 0.005) * 0.4, -0.03);
      }
      if (this.said?.k === k && now < this.said.until && now >= this.said.until - 3400) l.words(this.said.text, m.x, m.y, Math.max(14, 30 * size));
    }
  }

  private get plate(): SpriteRef {
    return this.kit.ref("plate", 13, 5, (box) => {
      box(1, 0, 11, 5, "#7a8aa8");
      box(0, 1, 13, 2, "#7a8aa8");
      box(1, 1, 11, 2, "#ffffff");
      box(3, 3, 7, 1, "#cfdcec");
    });
  }
  private get broom(): SpriteRef {
    return this.kit.ref("maidbroom", 9, 30, (box) => {
      box(3, 0, 3, 20, "#3a1d18");
      box(4, 0, 1, 20, "#a8764a");
      box(1, 19, 7, 11, "#5a3a14");
      box(2, 20, 5, 9, "#e0b45a");
      box(1, 21, 7, 2, "#c0243a");
    });
  }
  private get ladle(): SpriteRef {
    return this.kit.ref("ladle", 4, 16, (box) => {
      box(1, 0, 2, 13, "#b4c0d0");
      box(0, 12, 4, 4, "#7d8a9e");
    });
  }
}
