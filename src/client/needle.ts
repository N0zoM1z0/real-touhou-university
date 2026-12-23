/** Hanging on to eleven (`shared/needle.ts`): the hand, whoever is on it, whoever wants them off it, and the sky. */
import { NEEDLE_ID } from "../shared/carrier";
import { clockWaits, Eleven, GRIP_TAP, gripAfter, HANGERS, HOLDS, hourHand, TOWER, TOWER_REACH } from "../shared/needle";
import { Dir } from "../shared/protocol";
import { lookSprite, type ToyEvent } from "../shared/toys";
import { CrowdView, slice } from "./crowd";
import type { OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

/** The middle of the clock face, in pixels above the feet of somebody at `TOWER`. */
const FACE = 104;
/** The same clock where the tower is a building: clear of the eaves, and as much higher as that is nearer. */
const DEEP = { y: TOWER.y, face: 135 } as const;
const HAND = 92;
const HELD_AT = 23 * 60;
const RUSH_MS = 3000;
const BELOW = ["Get DOWN from there!", "Is it still eleven?", "I have an essay due at midnight. Keep holding.", "It has been eleven for ages.", "Who is that on the clock?", "Take your time!"];
const PULLS = ["“Let. Go. Of. The. Clock.”", "“This is an incident. I end incidents.”", "“I was asleep! I was nearly asleep!”", "“Do you know what time it is? NO. NOBODY DOES.”"];
const ZE = ["“Sorry, sorry! Somebody has to, ze!”", "“You owe me a night's sleep, ze!”", "“Wow, you two are STUCK on there!”"];
const DROPPED = ["Finally!", "Morning?!", "I blinked.", "Where did the night go?", "Ow, my eyes."];

export class NeedleView extends CrowdView {
  protected readonly enter = "Hang from the hour hand";
  protected readonly key = "Hold on!";
  protected readonly intro = "Eleven o'clock, and it is staying that way. Tap X to keep your grip. Up to three of you hold it well; any more, and it creaks back to ten. Shift+X lets go.";
  private grip = 100;
  private stoppedAt = 0;
  private since = 0;
  private rushAt = 0;
  private frame = 0;
  private spokeAt = 0;
  private wasPull = 0;
  private creaked = 0;
  private hour = 11;

  constructor(l: OutingLender) {
    super(l, "needle", NEEDLE_ID, TOWER);
  }

  protected reach(): number {
    return TOWER_REACH - 0.2;
  }

  protected height(): number {
    return FACE + 40;
  }

  private get pull(): number {
    return this.running ? this.gauge >> 9 : 0;
  }

  /** Whoever comes, it is not somebody who is already up there. */
  private get cross(): string {
    return [...this.riders].some(([id, r]) => this.l.host.skins[this.look(id, r)]?.id === "reimu") ? "marisa" : "reimu";
  }

  override on(ev: ToyEvent, now: number): void {
    if (ev.k !== "eleven") return super.on(ev, now);
    if (ev.a === Eleven.Stop) this.halt(now);
    else this.go(ev.to ?? 0, now);
  }

  private halt(now: number): void {
    if (this.stoppedAt) return;
    const { host } = this.l;
    this.stoppedAt = now;
    this.since = host.minute();
    this.rushAt = 0;
    host.stopClock("23:00");
    host.sky(this.since);
    playSfx("timestop");
    if (!this.aboard) host.toast("It is eleven o'clock. It is still eleven o'clock. Somebody is hanging from the clock tower.", 5600);
  }

  override forget(): void {
    super.forget();
    if (this.stoppedAt || this.rushAt) this.release();
  }

  private release(): void {
    this.stoppedAt = this.rushAt = 0;
    this.l.host.stopClock(null);
    this.l.host.sky(null);
  }

  private go(held: number, now: number): void {
    if (!this.stoppedAt) return;
    const { host } = this.l;
    this.stoppedAt = 0;
    this.rushAt = now;
    const min = Math.round(held * 1.5);
    const text = min < 60 ? `${min} minutes` : `${Math.floor(min / 60)} hour${min >= 120 ? "s" : ""}${min % 60 ? ` and ${min % 60} minutes` : ""}`;
    host.toast(`The night was held for ${text}. Here they come, all at once.`, 5200);
    playSfx("gong");
    if (host.room() === "outside") {
      const sky = document.createElement("div");
      sky.className = "sky-rush";
      sky.setAttribute("aria-hidden", "true");
      sky.innerHTML = "<i></i><b></b><b></b><b></b>";
      document.body.append(sky);
      window.setTimeout(() => sky.remove(), RUSH_MS + 200);
      this.l.react(host.me.x, host.me.y, 10, 3, DROPPED, now + 1);
    }
  }

  protected override over(_how: number, _ev: ToyEvent, mine: boolean, near: boolean): void {
    if (near) playSfx("land");
    if (mine) this.l.host.note("eleven");
  }

  protected override joined(id: number, now: number): void {
    if (id === 0) this.grip = 100;
    playSfx("boing");
    if (this.riders.size === HOLDS + 1) {
      this.creaked = now;
      if (this.aboard) this.l.host.toast("Creeeak. That is one person too many.", 3000);
    }
  }

  override use(now: number): boolean {
    if (!this.aboard) return super.use(now);
    this.grip = Math.min(100, this.grip + GRIP_TAP);
    return true;
  }

  override tick(now: number, outdoors: boolean): void {
    super.tick(now, outdoors);
    const { host } = this.l;
    const dt = Math.min(0.1, (now - this.frame) / 1000);
    this.frame = now;
    this.sweep(now);
    if (!this.running) return;
    const want = (this.gauge & 511) / 20;
    this.hour += ((this.left > 0 ? want : 11) - this.hour) * (1 - Math.exp(-dt * 5));
    if (this.stoppedAt) {
      const m = Math.round((this.hour * 60) / 5) * 5 + 12 * 60;
      host.stopClock(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`);
    }
    const { pull } = this;
    if (pull !== this.wasPull) {
      this.wasPull = pull;
      if (pull && Math.hypot(host.me.x - TOWER.x, host.me.y - TOWER.y) < 16) {
        playSfx("spell");
        const who = this.cross === "reimu" ? "Reimu" : "Marisa";
        if (this.aboard) host.toast(pull === 1 ? `${who} has come to end the incident. ${who} has you by the ankles. Tap X!` : `${who} is using both hands now.`, 3600);
      }
    }
    if (Math.floor(now / 4200) !== Math.floor((now - dt * 1000) / 4200)) this.l.react(TOWER.x, TOWER.y - 2, 8, 1, BELOW, now);
    if (!this.aboard || this.left === 0) return;
    this.grip = gripAfter(this.grip, dt, pull, this.riders.size, now / 1000);
    if (this.grip > 0) return;
    this.grip = 100;
    host.toast("Your fingers have voted.", 2600);
    this.drop();
  }

  /** All of it, in three seconds. */
  private sweep(now: number): void {
    const { host } = this.l;
    if (this.stoppedAt && now - this.stoppedAt > 110_000) {
      // Nobody told us how it ended
      this.release();
    }
    if (!this.rushAt) return;
    const u = (now - this.rushAt) / RUSH_MS;
    if (u >= 1) {
      this.release();
      return;
    }
    const e = u * u * (3 - 2 * u);
    const late = (host.minute() - this.since + 1440) % 1440;
    host.sky((this.since + late * e) % 1440);
    const shown = (HELD_AT + ((host.minute() - HELD_AT + 1440) % 1440) * e) % 1440;
    host.stopClock(`${String(Math.floor(shown / 60)).padStart(2, "0")}:${String(Math.floor(shown % 60)).padStart(2, "0")}`);
  }

  protected status(): string {
    if (this.left === 0) return `Up you go · ${this.riders.size} of ${HANGERS} on the hand`;
    const n = Math.max(0, Math.ceil(this.grip / 12.5));
    const bar = "■".repeat(n) + "□".repeat(8 - n);
    return `${this.hour > 10.8 ? "Still eleven" : this.hour > 9.8 ? "Creaking back to ten" : "It is nearly nine. Too many of you"} · Grip ${bar}`;
  }

  override label(): string | null {
    if (!this.aboard && !clockWaits(this.l.host.clockSec(performance.now()))) return null;
    return super.label();
  }

  /** We look at it from the height of the thing itself. */
  gaze(): { x: number; y: number } | null {
    return this.aboard && this.running ? { x: TOWER.x, y: TOWER.y + 4.2 } : null;
  }

  /** They cannot be asleep at the shrine as well. */
  hides(id: number): boolean {
    if (!this.pull) return false;
    const e = this.l.host.entities().get(id);
    return Boolean(e?.isNpc) && this.l.host.skins[e!.skinIdx]?.id === this.cross;
  }

  // ── Pictures ──

  private hand: SpriteRef | null = null;
  private hub: SpriteRef | null = null;

  private paint(): void {
    if (this.hand) return;
    // Gothic, gilt, and quite a lot longer than it was this morning. The hub is at the bottom
    this.hand = this.l.art(22, HAND + 10, (box) => {
      const h = HAND + 10;
      box(8, 18, 6, h - 18, "#2a1016");
      box(10, 18, 2, h - 20, "#e8c25a");
      for (let i = 0; i < 11; i++) box(11 - i, i * 1.6, i * 2, 2, "#2a1016");
      for (let i = 0; i < 9; i++) box(11 - i, 3 + i * 1.6, i * 2, 2, "#d63a4a");
      for (let i = 0; i < 9; i++) box(2 + i, 18 + i, 18 - i * 2, 1, "#2a1016");
      box(10, 5, 2, 12, "#ffe9a3");
      for (const y of [40, 62]) {
        box(4, y, 14, 6, "#2a1016");
        box(6, y + 2, 10, 2, "#e8c25a");
      }
    });
    this.hub = this.l.art(18, 18, (box) => {
      box(4, 0, 10, 18, "#2a1016");
      box(0, 4, 18, 10, "#2a1016");
      box(2, 2, 14, 14, "#2a1016");
      box(4, 3, 10, 12, "#e8c25a");
      box(3, 4, 12, 10, "#e8c25a");
      box(6, 6, 6, 6, "#d63a4a");
    });
  }

  protected draw(now: number): void {
    const { host } = this.l;
    const clock = host.clockSec(now);
    if (!this.running && !clockWaits(clock)) return;
    this.paint();
    const creak = now - this.creaked < 700 ? Math.sin(now * 0.08) * 0.05 : 0;
    const shiver = this.running ? Math.sin(now * 0.02) * 0.006 * (1 + this.pull * 2) : 0;
    const a = ((this.running ? this.hour : hourHand(clock)) / 12) * Math.PI * 2 + creak + shiver;
    const sx = Math.sin(a), up = Math.cos(a);
    const deep = host.deep();
    const y = deep ? DEEP.y : TOWER.y - 0.1;
    const face = deep ? DEEP.face : FACE;
    this.solids.push({ ref: this.hand!, x: TOWER.x + (sx * (HAND / 2 - 2)) / 32, y, z: face + up * (HAND / 2 - 2), w: 22, h: HAND + 10, rot: a, bare: true });
    this.add(this.hub, TOWER.x, y - 0.01, face, 18, 18);
    if (!this.running) return;
    for (const d of [0, HAND * 0.8]) this.l.light(TOWER.x + (sx * d) / 32, TOWER.y, face + up * d);
    const all = this.inOrder;
    const beat = Math.max(0, Math.sin((now / 1000) * 3.7)) ** 4;
    const feet: Array<{ x: number; z: number }> = [];
    all.forEach(([id, r], i) => {
      // From the tip inwards, either side of it
      const d = HAND - 12 - i * 10;
      const side = i % 2 ? 1 : -1;
      const swing = Math.sin(now * 0.0032 + i * 1.7) * (0.16 + this.pull * 0.05);
      const px = sx * d + side * 5 + Math.sin(swing) * 16;
      const z = face + up * d - 15;
      this.add(slice(this.l, lookSprite(host.skins, this.look(id, r)), i % 2 ? Dir.Left : Dir.Right, Math.floor(now / 300 + i) & 1 ? 0 : 2), TOWER.x + px / 32, y - 0.02, z, 32, 32, swing);
      feet.push({ x: px + Math.sin(swing) * 14, z: z - 16 });
    });
    if (!this.pull || feet.length === 0) return;
    // One pair of ankles at a time
    const who = this.cross;
    const f = feet[Math.floor(now / 2600) % feet.length]!;
    const x = TOWER.x + f.x / 32, z = f.z - 10 - beat * (this.pull === 2 ? 9 : 5);
    this.add(slice(this.l, `characters/${who}.png`, Dir.Up, beat > 0.4 ? 0 : 1), x, y - 0.06, z, 32, 32, Math.sin(now * 0.01) * 0.1);
    const lines = who === "reimu" ? PULLS : ZE;
    if (now - this.spokeAt > 5200) this.spokeAt = now;
    if (now - this.spokeAt < 2600) this.l.words(lines[Math.floor(this.spokeAt / 5200) % lines.length]!, x + 1.2, y, z - 6);
  }
}
