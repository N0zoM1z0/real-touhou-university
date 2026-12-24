/**
 * Over the lake (`over.ts`). One arrives by the ballroom window, at some speed, holding whoever's hand it was. Everybody
 * flies as they please and comes down like a flat stone.
 */
import { hash } from "../shared/field";
import { OVER, SHORE } from "../shared/mansion";
import { Dir } from "../shared/protocol";
import { FLIGHT_SEC, HOUSE } from "../shared/waltz";
import { slice } from "./crowd";
import { mood } from "./interiorart/mood";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { housePic, type WaltzView } from "./waltz";

/** Where the water is, and as high as anybody gets, in tiles. */
const WATER = 5;
const TOP = 15.5;
const FALL = 5.4;
const BOUNCE = 5.6;
const HOUSE_HOP = 2.2;
/** Her number. */
const NINTH = 9;
const POP_MS = 4200;

const SAID: ReadonlyArray<readonly [k: number, text: string]> = [[0, "I meant to do that."], [2, "The window was due to be cleaned in any case."], [6, "*cough* …whee."], [4, "Zzz… am I at the gate?"], [1, "Again! AGAIN!"], [5, "There is a book overdue out here somewhere."], [8, "Is it night? It's always night."], [0, "We shall do this every midnight."]];

export class OverView implements Part {
  readonly room = OVER;
  readonly kinds = [] as const;
  private began = 0;
  private skips = 0;
  private skipAt = 0;
  private doorAt = 0;
  private readonly wet = new Map<number, boolean>();
  private vx = 0;
  private vy = 0;
  private last = { x: 0, y: 0 };
  private pop: { x: number; at: number } | null = null;

  constructor(private readonly kit: Kit, private readonly waltz: WaltzView) {}

  reset(): void {
    this.began = this.skips = this.skipAt = this.doorAt = this.vx = this.vy = 0;
    this.wet.clear();
    this.pop = null;
    mood.shore = mood.spun = 0;
  }

  on(): void {}

  tick(now: number, dt: number): void {
    const { host } = this.kit.l;
    const { me } = host;
    if (!this.began) {
      this.began = now;
      this.last = { x: me.x, y: me.y };
      host.settle();
      playSfx("gap");
      host.toast("You are over the lake. Nobody has thought about the next part. Leaning helps, a little.", 4600);
    }
    const t = (now - this.began) / 1000;
    mood.spun = t;
    mood.shore = Math.max(0, Math.min(1, (t - FLIGHT_SEC + 3.2) / 3));
    if (dt > 0) {
      const k = Math.min(1, dt * 14);
      this.vx += ((me.x - this.last.x) / dt - this.vx) * k;
      this.vy += ((me.y - this.last.y) / dt - this.vy) * k;
      this.last = { x: me.x, y: me.y };
    }
    const go = host.intent(), home = 20 + (hash(host.myId(), 5) - 0.5) * 7;
    const ax = go.x * 13 + (home - me.x) * 1.5 - this.vx * 1.8;
    let ay = go.y * 9 - FALL - (me.y > TOP ? 14 : 0) - (this.vy < -6 ? 6 : 0);
    if (me.y <= WATER && this.vy <= 0.5 && now - this.skipAt > 380) {
      this.skipAt = now;
      ay += (BOUNCE - this.vy) / Math.max(dt, 0.004);
      if (++this.skips === NINTH) {
        this.pop = { x: me.x + 2, at: now };
        this.kit.once("ninth", "The ninth time you touch the water, the water objects.", 4600);
      }
    } else if (me.y < WATER - 0.6) ay += 30;
    host.tug(ax * dt, ay * dt, true);
    for (const [id, p] of this.flyers()) {
      const low = p.y <= WATER + 0.12;
      if (low && this.wet.get(id) === false) this.splash(p.x, now, id === 0);
      this.wet.set(id, low || (this.wet.get(id) === true && p.y < WATER + 0.4));
    }
    if (t < FLIGHT_SEC || now < this.doorAt) return;
    this.ashore(now, "You come down in the reeds on the far side, one shoe short. It is very quiet, and a long way round to the gate.");
  }

  private ashore(now: number, why: string): void {
    const { host } = this.kit.l;
    if (!this.doorAt) host.toast(why, 5600);
    this.doorAt = now + 700;
    playSfx("splash");
    host.door(SHORE);
  }

  private *flyers(): Generator<[number, { x: number; y: number }]> {
    const { l } = this.kit;
    yield [0, l.host.me];
    for (const e of l.host.entities().values()) {
      const p = e.isNpc ? null : l.where(e.id);
      if (p) yield [e.id, p];
    }
    for (let k = 0; k < HOUSE && this.withHouse; k++) yield [-1 - k, this.mate(k)];
  }

  /** They came out of the window as well, if it was that sort of evening. */
  private get withHouse(): boolean {
    return this.kit.l.host.clockSec(performance.now()) < this.waltz.brokeAt + 45 && this.waltz.brokeAt < Infinity;
  }

  /** One of the house, skipping along: the wave goes down the line. */
  private mate(k: number): { x: number; y: number; vy: number } {
    const clock = this.kit.l.host.clockSec(performance.now()), u = (((clock * 0.62 - k * 0.13) % 1) + 1) % 1;
    return { x: 9 + k * 3 + Math.sin(clock * 0.8 + k) * 0.5, y: WATER + HOUSE_HOP * 4 * u * (1 - u) + (k % 3) * 0.02, vy: 1 - 2 * u };
  }

  private splash(x: number, now: number, mine: boolean): void {
    const { l } = this.kit;
    const drop = this.drop, wave = this.wave;
    l.addFx(620, now, (u, _t, put) => {
      put(wave, x - u * 2.4, WATER - 0.1, 2, 26 + u * 46, 5 + u * 6, 0, 1 - u);
      for (let i = 0; i < 7; i++) put(drop, x - u * 1.8 + (i - 3) * 0.24 * (0.4 + u), WATER - 0.12, 8 + (60 + (i % 3) * 26) * u * (1 - u) * 1.6, 4, 6, 0, 1 - u * 0.6);
    });
    if (!mine) return;
    playSfx("splash");
    l.host.shake(2, 120);
  }

  footing(): boolean {
    return true;
  }

  hides(): boolean {
    return true;
  }

  act(now: number): Act | null {
    return now - this.began < 700 ? null : { rank: 0, label: "Let go", run: () => this.ashore(now, "You let go, and the lake lets you know about it. You wade ashore on the far side.") };
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    const fly = (ref: SpriteRef, x: number, y: number, vy: number, w: number, h: number, seed: number, spin = true) => {
      solids.push({ ref, x, y, z: 16, w, h, rot: spin ? 1.2 - Math.max(-0.6, Math.min(0.6, vy * 0.5)) + Math.sin(now * 0.006 + seed) * 0.08 : 0, bare: true });
      // What the lake makes of it
      solids.push({ ref, x, y: WATER - 0.6, z: -Math.max(0, y - WATER) * 14 - 10, w, h: h * 0.5, rot: spin ? 1.9 : 0, bare: true, alpha: 0.22 });
    };
    for (const [id, p] of this.flyers()) {
      if (id < 0) {
        const k = -1 - id, m = this.mate(k), pic = housePic(this.kit, k, Dir.Right, 1 + (Math.floor(now / 170 + k) & 1));
        if (pic) fly(pic.ref, m.x, m.y, m.vy, pic.w, pic.h, k, k !== HOUSE - 1);
        continue;
      }
      const e = id ? l.host.entities().get(id) : null, ref = slice(l, this.kit.sheet(id), Dir.Right, 1);
      if (ref) fly(ref, p.x, p.y, id ? ((e?.ty ?? p.y) - p.y) * 0.4 : this.vy * 0.16, 32, 32, id);
    }
    const t = (now - this.began) / 1000;
    if (this.withHouse && t > 1.5) {
      const n = Math.floor((t - 1.5) / 2.7), [k, text] = SAID[n % SAID.length]!, m = this.mate(k);
      if (t - 1.5 - n * 2.7 < 2.3) l.words(text, m.x, m.y, 38);
    }
    if (!this.pop) return;
    const u = (now - this.pop.at) / POP_MS, ref = slice(l, "characters/cirno.png", Dir.Down, 1, 0, 24);
    if (u >= 1 || !ref) return void (this.pop = null);
    const up = Math.min(1, u * 9) * Math.min(1, (1 - u) * 6), x = this.pop.x - u * 3;
    solids.push({ ref, x, y: WATER - 0.7, z: -8 + 32 * up, w: 34, h: 25, rot: Math.sin(now * 0.01) * 0.08, bare: true, alpha: up });
    solids.push({ ref: this.wave, x, y: WATER - 0.72, z: 7, w: 48, h: 8, rot: 0, bare: true, alpha: up });
    if (u > 0.06) l.words("NINE! That's MY number!", x, WATER - 0.7, 48);
  }

  private get drop(): SpriteRef {
    return this.kit.ref("drop", 4, 6, (box) => {
      box(1, 0, 2, 6, "#ffd8d8");
      box(0, 2, 4, 3, "#ffb0b8");
    });
  }

  private get wave(): SpriteRef {
    return this.kit.ref("wave", 30, 6, (box) => {
      box(6, 0, 18, 1, "#ffe8e0");
      box(1, 2, 28, 1, "#ff9aa4");
      box(5, 4, 20, 1, "#ffc8c8");
    });
  }
}
