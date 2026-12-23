/**
 * Hisoutensoku out for a walk (`giant.ts`): its pictures, its squeaks, and what people have to say about it. Where it
 * is comes from `shared/giant.ts`. The body is put together from the parts in `giant_rig.ts` on one small canvas,
 * and only when it has moved.
 */
import { squash, SQUASH_SEC } from "./squash";
import { carries, Giant, GIANT_AT, GIANT_ROUND, giantAt, type GiantPose, onGiant, PLINTH_Z, PUMP_LEAK_MS, PUMPS, STRIDE } from "../shared/giant";
import type { ToyEvent } from "../shared/toys";
import type { RemoteEntity } from "./net";
import type { SortedPlacement } from "./renderer";
import { getSharedAudioContext, playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import { RIG, type Part } from "./giant_rig";

export const STATUE = "touhou/hisoutensoku_statue.png";
const SHEET = "touhou/hisoutensoku_rig.png";

export interface GiantHost {
  me(): { x: number; y: number };
  entities(): Map<number, RemoteEntity>;
  toast(text: string, ms?: number): void;
  shake(px: number, ms: number): void;
  hop(id: number): void;
  /** Somebody was under its boot. */
  trodden(id: number): void;
  sprite(path: string): SpriteRef | null;
  puff(x: number, y: number, n: number, spread: number, up: number): void;
  /** Visor flash and a jet of steam. */
  salute(x: number, y: number): void;
  aboard(): boolean;
}

/** The canvas is larger than the statue, for arms above its head. */
const PAD_X = 18;
const PAD_TOP = 34;
const CW = 134;
const CH = 150;
/** Soles of its boots on the canvas. */
const SOLE = PAD_TOP + 112;

/** Where passengers stand, from the middle of its feet: across, and up, in pixels. */
const SEATS: ReadonlyArray<readonly [number, number, number]> = [
  [0, 103, 0],
  [-31, 90, 13],
  [31, 90, -13],
  [-14, 101, 3],
  [14, 101, -3],
];

const NOISES = ["It squeaked.", "Is that… rubber?", "Mind your boots!", "I felt that in my tea.", "Who signed for this?", "It said it was a monument!", "Is this on the syllabus?", "Walk on the left!"];
const FANS: Readonly<Record<string, string>> = {
  Sanae: "HISOUTENSOKU!! LAUNCH!!",
  Nitori: "The pressure is fine! The pressure is FINE!",
  Kanako: "I ordered a weather balloon.",
  Suwako: "Make it hop! Make it hop!",
  Reimu: "It had better not be collecting donations.",
  Marisa: "I'm borrowin' that next.",
  Aya: "Front page! Hold still! No, keep walking!",
  Alice: "The joints are quite good. The taste is not.",
  Patchouli: "Too loud. Too large. Too inflated.",
  Mokou: "Has nobody told it about fire?",
  Yuyuko: "Is it filled with cream?",
  Meiling: "I was awake. I saw all of it.",
  Keine: "Nobody look out of the window. Page forty.",
  Chen: "It's so BIG!",
  Youmu: "Shall I cut its string?",
  Remilia: "I want one. In red.",
};

export class Colossus {
  trips = 0;
  private wokeAt = -1;
  private pumps = 0;
  private pumpedAt = -Infinity;
  pose: GiantPose | null = null;
  private clock = 0;
  private phase: Giant | -1 = -1;
  private step = 0;
  private readonly fists = [-Infinity, -Infinity];
  private readonly squashed = new Map<number, number>();
  private readonly said = new Set<number>();
  private icicle: { x: number; y: number; at: number } | null = null;

  constructor(private readonly host: GiantHost) {}

  // ── What the server says ──

  onEvent(ev: ToyEvent, now: number): void {
    const { host } = this;
    const near = this.distance() < 24;
    this.trips = ev.to ?? 0;
    this.wokeAt = ev.at ?? -1;
    if (ev.a) {
      this.pumps = ev.a;
      this.pumpedAt = now;
      if (!near) return;
      squeak(0.4 + this.pumps * 0.06, 300 + this.pumps * 46, 520 + this.pumps * 60);
      host.puff(GIANT_AT.x + (this.pumps % 2 ? 1.3 : -1.3), GIANT_AT.y - 0.4, 2, 6, 20);
      if (this.pumps === 1) host.toast("Hisoutensoku swells a little. Keep pumping: friends help.", 2600);
      return;
    }
    this.pumps = 0;
    if (ev.id === 0) return;
    this.said.clear();
    this.icicle = null;
    const by = host.entities().get(ev.id)?.name;
    if (near) {
      host.salute(GIANT_AT.x, GIANT_AT.y);
      host.toast("HISOUTENSOKU ONLINE. It would like to stretch its legs.", 4200);
    } else host.toast(`Something enormous has woken up on Youkai Mountain.${by ? ` ${by} was at the pump.` : ""}`, 5200);
  }

  private distance(): number {
    const { x, y } = this.host.me();
    const p = this.pose ?? GIANT_AT;
    return Math.hypot(p.x - x, p.y - y);
  }

  /** Standing at the plinth, what `E` would do. */
  prompt(now: number): string {
    const p = this.pose;
    if (p?.phase === Giant.Flat) return "Look for the hole";
    if (p) return "Look at the empty plinth";
    return this.swell(now) > 0 ? `Pump! ${this.pumps} of ${PUMPS}` : "Pump up Hisoutensoku";
  }

  /** `E` at the plinth. True if it was a stroke of the pump. */
  pull(facts: readonly string[], now: number): boolean {
    const p = this.pose;
    if (!p) return true;
    if (p.phase === Giant.Flat) {
      const left = Math.max(1, Math.ceil(GIANT_ROUND - (this.clock - this.wokeAt)));
      this.host.toast(`${this.trips === 1 ? "One sticking plaster" : `${this.trips} sticking plasters`}. Nitori says it will be round again in ${left > 60 ? `${Math.ceil(left / 60)} minutes` : `${left} seconds`}.`, 3600);
    } else this.host.toast(facts[Math.floor(now / 1000) % facts.length] ?? "Gone for a walk.", 3600);
    return false;
  }

  private swell(now: number): number {
    return now - this.pumpedAt < PUMP_LEAK_MS ? this.pumps : 0;
  }

  // ── Passengers ──

  /** Near enough to climb, and it is not about to go off. */
  offers(x: number, y: number): boolean {
    const p = this.pose;
    return carries(p) && p.phase !== Giant.Leap && onGiant(this.clock - this.wokeAt, x, y, p.phase === Giant.Stir ? 0.8 : 0.5);
  }

  carries(): boolean {
    return carries(this.pose);
  }

  /** Whose place that is, and how high above the ground. */
  seat(n: number): { x: number; y: number; up: number } {
    const p = this.pose!;
    const [dx, up, side] = SEATS[n % SEATS.length]!;
    const sway = p.phase === Giant.Walk || p.phase === Giant.Wade ? Math.sin((p.walked / STRIDE) * Math.PI) : 0;
    const bob = p.phase === Giant.Walk || p.phase === Giant.Wade ? -Math.abs(Math.cos((p.walked / STRIDE) * Math.PI)) * 2 : 0;
    const across = p.side ? dx * 0.6 + side * 0.3 - 3 : dx - sway * 2;
    return { x: p.x + across / 32, y: p.y - 0.01 - n * 0.001, up: Math.round(p.z + up + bob) };
  }

  /** The other fist, if the first is still out. Null when both are. */
  punch(now: number): number | null {
    const hand = now > this.fists[1]! ? 1 : now > this.fists[0]! ? 0 : -1;
    if (hand < 0) return null;
    this.fists[hand] = now + 4200;
    return hand;
  }

  /** Who is on it, and how high; filled by `riding.ts` each frame. */
  readonly riders = new Map<number, number>();

  /** Trodden on: 1 is as usual, less is flatter. */
  flat(id: number, now: number): number {
    const at = this.squashed.get(id);
    if (at === undefined) return 1;
    const s = (now - at) / 1000;
    if (s > SQUASH_SEC) this.squashed.delete(id);
    return squash(s);
  }

  // ── Every frame ──

  frame(now: number, clockSec: number, outdoors: boolean): void {
    this.clock = clockSec;
    this.now = now;
    this.pose = this.trips === 0 ? null : giantAt(clockSec - this.wokeAt);
    const p = this.pose;
    const phase = p ? p.phase : -1;
    if (phase !== this.phase) {
      const was = this.phase;
      this.phase = phase;
      this.step = 0;
      // Not for somebody who has only just come outside
      if (p && outdoors && (p.into < 1 || was === p.phase - 1)) this.begin(p, now);
    }
    if (!p || !outdoors) return;
    if (p.phase === Giant.Walk || (p.phase === Giant.Wade && p.z > -12)) {
      const step = Math.floor(p.walked / STRIDE + 0.5);
      if (step !== this.step) {
        this.step = step;
        this.tread(p, step, now, 1);
      }
    }
    if (p.phase === Giant.Loose && p.u < 0.94) this.host.puff(p.x, p.y + p.z / 32, 1, 5, 6);
  }

  private begin(p: GiantPose, now: number): void {
    const { host } = this;
    const d = this.distance();
    const near = d < 22;
    switch (p.phase) {
      case Giant.Leap:
        if (near) playSfx("catapult");
        break;
      case Giant.Stand:
        this.tread(p, 0, now, 2.4);
        host.puff(p.x, p.y - 0.2, 14, 30, 8);
        if (d < 26 && !host.aboard()) host.toast("It is standing on the mountain road. Press E at its feet to climb up.", 4600);
        break;
      case Giant.Salute:
        if (near) {
          host.salute(p.x, p.y - 1);
          host.toast("Hisoutensoku: “OBSERVATION COMPLETE. THERE IS WEATHER.”", 4400);
        }
        break;
      case Giant.Lake: {
        if (d < 26) host.toast("Hisoutensoku has an announcement to make.", 3200);
        const cirno = [...host.entities().values()].find((e) => e.isNpc && e.name.includes("Cirno") && Math.hypot(e.x - p.x, e.y - p.y) < 22);
        this.icicle = { x: cirno?.x ?? p.x + 6, y: cirno?.y ?? p.y + 6.6, at: now + 3600 };
        if (cirno) {
          cirno.chatText = "Daidarabotchi!! I'll beat you all by myself!";
          cirno.chatUntil = now + 4600;
        }
        break;
      }
      case Giant.Leak:
        if (d < 26) {
          host.toast("An icicle, from somewhere cold and very proud. Pssssss…", 3000);
          hiss(near ? 0.5 : 0.25, 2.3);
        }
        break;
      case Giant.Loose:
        if (d < 34) raspberry(near ? 0.6 : 0.3);
        break;
      case Giant.Flat:
        if (d < 30) host.toast(`Officially, it is a weather balloon. Nitori has ${this.trips === 1 ? "a sticking plaster" : "another sticking plaster"}.`, 4600);
        if (near) squeak(0.5, 420, 120);
        break;
    }
  }

  /** A boot comes down. */
  private tread(p: GiantPose, step: number, now: number, weight: number): void {
    const { host } = this;
    const d = this.distance();
    if (d > 26) return;
    const loud = Math.max(0, 1 - d / 17);
    if (loud > 0) {
      squeak(0.5 * loud, step % 2 ? 520 : 440, step % 2 ? 760 : 640);
      thud(0.8 * loud * Math.min(1.4, weight));
      host.shake((host.aboard() ? 1.2 : 3.4 * loud) * weight, 170 * weight);
    }
    host.puff(p.x + (step % 2 ? 0.4 : -0.4), p.y - 0.2, 3, 12, 6);
    const under = (id: number, x: number, y: number, npc: RemoteEntity | null) => {
      const far = Math.hypot(x - p.x, y - p.y);
      if (this.riders.has(id) || far > 3.4 * weight) return;
      if (far < 0.85) {
        this.squashed.set(id, now);
        host.trodden(id);
        if (npc) {
          npc.chatText = "…Ow. Oh. It weighs nothing.";
          npc.chatUntil = now + 3200;
        } else if (id === 0) host.toast("Trodden on. Surprisingly soft. It smells of new raincoat.", 3000);
        return;
      }
      host.hop(id);
    };
    const me = host.me();
    under(0, me.x, me.y, null);
    let talked = 0;
    for (const e of host.entities().values()) {
      if (e.sitting) continue;
      under(e.id, e.x, e.y, e.isNpc ? e : null);
      if (!e.isNpc || talked > 0 || this.said.has(e.id) || now < e.chatUntil || Math.hypot(e.x - p.x, e.y - p.y) > 9) continue;
      this.said.add(e.id);
      talked++;
      const fan = Object.keys(FANS).find((k) => e.name.includes(k));
      e.chatText = fan ? FANS[fan]! : NOISES[(e.id + step) % NOISES.length]!;
      e.chatUntil = now + 3600;
    }
  }

  // ── Pictures ──

  private now = 0;
  private canvas: HTMLCanvasElement | null = null;
  private key = "";
  private readonly plinth: SortedPlacement = { id: "giant_plinth", kind: "building", x: GIANT_AT.x, y: GIANT_AT.y, sprite: "", sortY: 0 } as unknown as SortedPlacement;
  private readonly body: SortedPlacement = { id: "giant_body", kind: "building", x: 0, y: 0, sprite: "", sortY: 0, _paint: (ctx: CanvasRenderingContext2D) => this.paint(ctx) } as unknown as SortedPlacement;
  private px = 0;
  private py = 0;

  /** Is the picture of the statue no longer the whole truth? */
  get up(): boolean {
    return this.pose !== null || this.trips > 0 || this.swell(this.now) > 0;
  }

  /**
   * The two things that stand in for the statue while it is up: the plinth, given where the statue was drawn, and the
   * body. Null until their picture has arrived.
   */
  stand(statue: SortedPlacement): SortedPlacement | null {
    const sheet = this.host.sprite(SHEET);
    if (!sheet) return null;
    const [sx, sy, w, h, x, y] = RIG.plinth;
    const p = this.plinth;
    p._img = { ...sheet, sx: sheet.sx + sx, sy: sheet.sy + sy, w, h };
    p._drawX = statue._drawX! + x;
    p._drawY = statue._drawY! + y;
    p._w = w;
    p._h = h;
    p._bottomY = statue._bottomY;
    return p;
  }

  /** Where the body goes on the 2D canvas: the point on the ground under it. */
  figure(px: number, py: number): SortedPlacement | null {
    if (!this.up || !this.host.sprite(SHEET)) return null;
    this.px = px;
    this.py = py;
    const { z, phase } = this.at();
    // In the air it is in front of whatever it passes over
    this.body._bottomY = py + (phase === Giant.Leap || phase === Giant.Loose ? 400 : z >= PLINTH_Z ? 17 : 12);
    return this.body;
  }

  /** Behind this line everybody on it is hidden. */
  get baseline(): number {
    return this.body._bottomY ?? 0;
  }

  at(): { x: number; y: number; z: number; phase: Giant | -1 } {
    const p = this.pose;
    return p ? p : { x: GIANT_AT.x, y: GIANT_AT.y, z: PLINTH_Z, phase: -1 };
  }

  /** How it is stretched just now: across, and up. */
  shape(): { w: number; h: number; rot: number } {
    const p = this.pose;
    const t = this.now / 1000;
    if (!p) {
      const n = this.swell(this.now);
      const beat = n > 0 ? Math.max(0, 1 - (this.now - this.pumpedAt) / 260) : 0;
      return { w: 1 + n * 0.018 + beat * 0.05, h: 1 + n * 0.008 - beat * 0.04, rot: 0 };
    }
    switch (p.phase) {
      case Giant.Leap: {
        const crouch = p.u < 0.18 ? Math.sin((p.u / 0.18) * Math.PI) : 0;
        return { w: 1 + crouch * 0.09, h: 1 - crouch * 0.16 + (p.u > 0.2 && p.u < 0.7 ? 0.05 : 0), rot: 0 };
      }
      case Giant.Stand: {
        const b = Math.exp(-p.into * 4) * Math.cos(p.into * 16);
        return { w: 1 + b * 0.12, h: 1 - b * 0.18, rot: 0 };
      }
      case Giant.Leak:
        return { w: 1 - p.u * 0.08 + Math.sin(t * 40) * 0.015, h: 1 - p.u * 0.05 + Math.sin(t * 46) * 0.012, rot: Math.sin(t * 34) * 0.03 * p.u };
      case Giant.Loose:
        return { w: p.air * (1 + Math.sin(t * 38) * 0.12), h: p.air * (1 - Math.sin(t * 38) * 0.12), rot: p.rot };
      case Giant.Flat: {
        // All of it on the floor of the plinth to begin with
        const b = p.into < 1.2 ? Math.exp(-p.into * 4) * Math.cos(p.into * 18) * 0.2 : 0;
        const puff = Math.sin(t * 2.6) * 0.012;
        return { w: 1.12 - 0.12 * p.air + b, h: Math.max(0.12, p.air - b + puff), rot: 0 };
      }
    }
    return { w: 1, h: 1, rot: 0 };
  }

  private paint(ctx: CanvasRenderingContext2D): void {
    const img = this.compose();
    if (!img) return;
    const { z } = this.at();
    const { w, h, rot } = this.shape();
    const wet = z < 0 ? Math.round(-z) : 0;
    if (z < PLINTH_Z - 0.5 || this.pose?.phase === Giant.Leap || this.pose?.phase === Giant.Loose) {
      if (wet === 0) {
        const k = Math.max(0.45, 1 - z / 260);
        ctx.globalAlpha = 0.26 * k;
        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.ellipse(this.px, this.py + 8, 34 * k, 11 * k, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else this.ripples(ctx);
    }
    const foot = Math.round(this.py + 12 - z);
    if (rot !== 0 || w !== 1 || h !== 1) {
      ctx.save();
      const mid = rot !== 0 && z > 0 ? 56 * h : 0;
      ctx.beginPath();
      if (wet) ctx.rect(this.px - 90, this.py - 200, 180, 212);
      if (wet) ctx.clip();
      ctx.translate(Math.round(this.px), foot - mid);
      ctx.rotate(rot);
      ctx.drawImage(img, 0, 0, CW, CH, (-CW / 2) * w, -SOLE * h + mid, CW * w, CH * h);
      ctx.restore();
    } else ctx.drawImage(img, 0, 0, CW, CH - wet, Math.round(this.px - CW / 2), foot - SOLE, CW, CH - wet);
  }

  private ripples(ctx: CanvasRenderingContext2D): void {
    ctx.strokeStyle = "#e0f2fe";
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      const u = (this.now / 1700 + i / 3) % 1;
      ctx.globalAlpha = (1 - u) * 0.6;
      ctx.beginPath();
      ctx.ellipse(this.px, this.py + 8, 24 + u * 34, 7 + u * 11, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  /** Its boots on the picture, in pixels from the top. */
  readonly sole = SOLE;

  /** The body as it is this moment, in a canvas used again and again; `version` says when it changed. */
  version = 0;

  compose(): HTMLCanvasElement | null {
    const sheet = this.host.sprite(SHEET);
    if (!sheet) return null;
    const p = this.pose;
    const { now } = this;
    const armL = now > this.fists[0]! ? 1 : 0;
    const armR = now > this.fists[1]! ? 1 : 0;
    const walking = p && (p.phase === Giant.Walk || p.phase === Giant.Wade);
    // Sixteen drawings to a double step
    const gait = walking ? Math.round((p.walked / STRIDE) * 8) & 15 : 0;
    const look = p?.phase === Giant.Stir ? Math.round(Math.sin(p.into * 2.6) * 3) : 0;
    const arms = p?.phase === Giant.Lake && p.into > 0.7 ? 2 : p?.phase === Giant.Salute ? 1 : p?.phase === Giant.Leap && p.u > 0.2 ? 3 : 0;
    const swell = this.swell(now);
    const lit = p ? p.phase !== Giant.Flat && (p.phase !== Giant.Stir || p.into > 0.9 || Math.floor(p.into * 12) % 2 === 0) : swell === 0 || Math.floor(now / 90) % 3 !== 0;
    const wave = arms === 1 ? Math.floor(p!.into * 5) & 1 : 0;
    const key = `${p?.side ? 1 : 0}${gait}|${look}${arms}${wave}${armL}${armR}${lit ? 1 : 0}|${Math.min(5, this.trips)}`;
    this.canvas ??= Object.assign(document.createElement("canvas"), { width: CW, height: CH });
    if (key === this.key) return this.canvas;
    this.key = key;
    this.version++;
    const g = this.canvas.getContext("2d")!;
    g.clearRect(0, 0, CW, CH);
    g.imageSmoothingEnabled = false;
    const put = (part: Part, dx = 0, dy = 0) => {
      const [sx, sy, w, h, x, y] = part;
      g.drawImage(sheet.img, sheet.sx + sx, sheet.sy + sy, w, h, PAD_X + x + dx, PAD_TOP + y + dy, w, h);
    };
    /** Upside down about `axis`, for an arm in the air. */
    const over = (part: Part, axis: number, dx = 0, dy = 0) => {
      const [sx, sy, w, h, x, y] = part;
      g.save();
      g.translate(0, 2 * (PAD_TOP + axis));
      g.scale(1, -1);
      g.drawImage(sheet.img, sheet.sx + sx, sheet.sy + sy, w, h, PAD_X + x + dx, PAD_TOP + y - dy, w, h);
      g.restore();
    };
    const th = (gait / 16) * Math.PI * 2;
    if (p?.side) {
      const s = Math.sin(th);
      const c = Math.cos(th);
      const bob = Math.round(Math.abs(c) * 2);
      // Near leg, far leg: forward along the ground, or up and through
      const near = { x: Math.round(c * 10), y: Math.round(Math.max(0, s) * 9) };
      const far = { x: Math.round(-c * 10), y: Math.round(Math.max(0, -s) * 9) };
      const swing = Math.round(c * 6);
      put(RIG.sUpFar, 14, 1 + bob);
      if (armL) put(RIG.sForeFar, 11 + swing, bob - Math.abs(swing >> 1));
      put(RIG.sThighFar, 5 + (far.x >> 1), bob - (far.y >> 1));
      put(RIG.sShinFar, 5 + far.x, -far.y);
      put(RIG.sThigh, 19 + (near.x >> 1), bob - (near.y >> 1));
      put(RIG.sShin, 19 + near.x, -near.y);
      put(RIG.sHips, 0, bob);
      put(RIG.sChest, -1, bob);
      this.plasters(put, bob, true);
      put(RIG.sHead, -4, bob + (s > 0 ? 1 : 0));
      if (!lit) this.dark(g, 34, 20 + bob);
      put(RIG.upR, -15, 2 + bob);
      if (armR) put(RIG.foreR, -16 - swing, 2 + bob - Math.abs(swing >> 1));
      return this.canvas;
    }
    const s = walking ? Math.sin(th) : 0;
    const up = { l: Math.round(Math.max(0, s) * 8), r: Math.round(Math.max(0, -s) * 8) };
    const bob = walking ? Math.round(Math.abs(Math.cos(th)) * 2) : 0;
    const lean = Math.round(-s * 2);
    const tuck = arms === 3 ? 6 : 0;
    put(RIG.thighL, 0, bob - (up.l >> 1) - (tuck >> 1));
    put(RIG.thighR, 0, bob - (up.r >> 1) - (tuck >> 1));
    put(RIG.shinL, 0, -up.l - tuck);
    put(RIG.shinR, 0, -up.r - tuck);
    put(RIG.hips, 0, bob);
    put(RIG.chest, lean, bob);
    this.plasters(put, bob, false);
    if (arms === 2) {
      over(RIG.upL, 29, lean, bob);
      over(RIG.upR, 29, lean, bob);
      if (armL) over(RIG.foreL, 27, lean + 3, bob);
      if (armR) over(RIG.foreR, 27, lean - 3, bob);
    } else {
      put(RIG.upL, lean, bob);
      if (armL) put(RIG.foreL, lean - (arms === 3 ? 3 : 0), bob - (s > 0 ? 0 : Math.round(-s * 5)) - (arms === 3 ? 7 : 0));
      if (arms === 1) {
        over(RIG.upR, 29, lean, bob);
        if (armR) over(RIG.foreR, 27, lean + (wave ? 3 : -3), bob);
      } else {
        put(RIG.upR, lean, bob);
        if (armR) put(RIG.foreR, lean + (arms === 3 ? 3 : 0), bob - (s < 0 ? 0 : Math.round(s * 5)) - (arms === 3 ? 7 : 0));
      }
    }
    put(RIG.head, lean + look, bob);
    if (!lit) this.dark(g, 39 + lean + look, 20 + bob);
    if (arms === 2) put(RIG.banner, 0, -32 + bob);
    return this.canvas;
  }

  /** Nobody in: the visor without its light. */
  private dark(g: CanvasRenderingContext2D, x: number, y: number): void {
    g.fillStyle = "#3b2a2c";
    g.fillRect(PAD_X + x, PAD_TOP + y - 1, 20, 5);
    g.fillStyle = "#5b4038";
    g.fillRect(PAD_X + x + 2, PAD_TOP + y + 1, 14, 1);
  }

  private plasters(put: (part: Part, dx?: number, dy?: number) => void, bob: number, side: boolean): void {
    const SPOTS = [[27, 40], [57, 48], [34, 51], [56, 29], [30, 32]] as const;
    for (let i = 0; i < Math.min(SPOTS.length, this.trips); i++) {
      const [x, y] = SPOTS[i]!;
      if (this.pose && this.pose.phase !== Giant.Flat && i === this.trips - 1) continue;
      put(RIG.plaster, x - 1 + (side ? 4 : 0), y - 2 + bob);
    }
  }

  /** What flies about it: the icicle, and a fist on its way. */
  collect(board: (ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, rot?: number, alpha?: number) => void, ice: () => SpriteRef): void {
    const i = this.icicle;
    if (!i || !this.pose || this.now < i.at) return;
    const u = (this.now - i.at) / 1500;
    if (u >= 1) {
      this.icicle = null;
      playSfx("land");
      this.host.puff(this.pose.x, this.pose.y + 1, 6, 16, 10);
      return;
    }
    const { x, y } = this.pose;
    const dx = x - i.x;
    const dy = y - i.y;
    board(ice(), i.x + dx * u, i.y + dy * u, 20 + 26 * u + 80 * u * (1 - u), 10, 30, Math.atan2(-dy, dx) + Math.PI / 2);
  }

  /** A fist in the air, as a picture of its own. */
  fist(): SpriteRef | null {
    const sheet = this.host.sprite(SHEET);
    const [sx, sy, w, h] = RIG.foreR;
    return sheet && { ...sheet, sx: sheet.sx + sx, sy: sheet.sy + sy, w, h };
  }

}

// ── Noises ──

function voice(loud: number): { ac: AudioContext; out: GainNode; t: number } | null {
  const ac = getSharedAudioContext();
  if (!ac || ac.state !== "running" || loud < 0.03) return null;
  const out = ac.createGain();
  out.gain.value = loud;
  out.connect(ac.destination);
  return { ac, out, t: ac.currentTime };
}

/** A boot made of rubber. */
function squeak(loud: number, from: number, to: number): void {
  const v = voice(loud * 0.22);
  if (!v) return;
  const o = v.ac.createOscillator();
  const g = v.ac.createGain();
  o.type = "triangle";
  o.frequency.setValueAtTime(from * 1.6, v.t);
  o.frequency.exponentialRampToValueAtTime(to * 1.9, v.t + 0.07);
  o.frequency.exponentialRampToValueAtTime(from * 1.5, v.t + 0.17);
  g.gain.setValueAtTime(0.0001, v.t);
  g.gain.linearRampToValueAtTime(1, v.t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, v.t + 0.2);
  o.connect(g).connect(v.out);
  o.start(v.t);
  o.stop(v.t + 0.22);
}

function thud(loud: number): void {
  const v = voice(loud * 0.5);
  if (!v) return;
  const o = v.ac.createOscillator();
  const g = v.ac.createGain();
  o.frequency.setValueAtTime(96, v.t);
  o.frequency.exponentialRampToValueAtTime(34, v.t + 0.2);
  g.gain.setValueAtTime(1, v.t);
  g.gain.exponentialRampToValueAtTime(0.0001, v.t + 0.26);
  o.connect(g).connect(v.out);
  o.start(v.t);
  o.stop(v.t + 0.28);
}

let noise: AudioBuffer | null = null;
function hiss(loud: number, sec: number): void {
  const v = voice(loud * 0.3);
  if (!v) return;
  if (!noise) {
    noise = v.ac.createBuffer(1, v.ac.sampleRate, v.ac.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const n = v.ac.createBufferSource();
  const f = v.ac.createBiquadFilter();
  const g = v.ac.createGain();
  n.buffer = noise;
  n.loop = true;
  f.type = "bandpass";
  f.frequency.setValueAtTime(5200, v.t);
  f.frequency.linearRampToValueAtTime(3000, v.t + sec);
  g.gain.setValueAtTime(0.2, v.t);
  g.gain.linearRampToValueAtTime(1, v.t + sec);
  g.gain.linearRampToValueAtTime(0, v.t + sec + 0.05);
  n.connect(f).connect(g).connect(v.out);
  n.start(v.t);
  n.stop(v.t + sec + 0.1);
}

/** Air leaving a balloon in a hurry. */
function raspberry(loud: number): void {
  const v = voice(loud * 0.16);
  if (!v) return;
  const sec = 7.4;
  const o = v.ac.createOscillator();
  const wob = v.ac.createOscillator();
  const depth = v.ac.createGain();
  const f = v.ac.createBiquadFilter();
  const g = v.ac.createGain();
  o.type = "sawtooth";
  o.frequency.setValueAtTime(240, v.t);
  o.frequency.linearRampToValueAtTime(150, v.t + sec * 0.6);
  o.frequency.linearRampToValueAtTime(52, v.t + sec);
  wob.frequency.setValueAtTime(23, v.t);
  wob.frequency.linearRampToValueAtTime(9, v.t + sec);
  depth.gain.value = 70;
  f.type = "bandpass";
  f.frequency.value = 900;
  f.Q.value = 0.8;
  g.gain.setValueAtTime(0.0001, v.t);
  g.gain.linearRampToValueAtTime(1, v.t + 0.05);
  g.gain.linearRampToValueAtTime(0.5, v.t + sec * 0.8);
  g.gain.linearRampToValueAtTime(0.0001, v.t + sec);
  wob.connect(depth).connect(o.frequency);
  o.connect(f).connect(g).connect(v.out);
  o.start(v.t);
  wob.start(v.t);
  o.stop(v.t + sec);
  wob.stop(v.t + sec);
}
