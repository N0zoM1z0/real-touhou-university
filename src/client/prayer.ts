/** The orb in the shrine (`shared/prayer.ts`): one person in it, and everybody else with a stick. */
import { BALL_R, CUSHION, CUSHION_REACH, FLOOR_MATS, HIT_REACH, HIT_REST_MS, KICK_REST_MS, Pray, PRAYER_SEC } from "../shared/prayer";
import { headingOf } from "../shared/project";
import { Dir } from "../shared/protocol";
import { HALL } from "../shared/shrine";
import type { ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import { mood } from "./interiorart/mood";
import { type Act, type Kit, Nudge, type Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const HERS = ["Hup.", "It helps if one means it.", "This is a sacred rite. Hup.", "Mind the altar.", "Harder. It cannot feel it."];
const DONE = ["There. That is the cleaning done.", "And now the other side again.", "Nobody tell them that I used to do this alone."];
const OW = ["Ow.", "It came BACK!", "Is that thing consecrated?", "Whose turn is it to be hit?"];
const SIZE = 46;
/** After it is over the mats lie as they are for a moment. */
const BACK_MS = 6500;

export class PrayerView implements Part {
  readonly room = HALL;
  readonly kinds = ["prayer"] as const;
  /** Who is in it (0 is us), or -1. */
  private rider = -1;
  private x: number = CUSHION.x;
  private y: number = CUSHION.y;
  private vx = 0;
  private vy = 0;
  private heard = { x: 0, y: 0, at: 0 };
  private roll = 0;
  private mats = 0;
  private sec = 0;
  private sent = { want: 0, at: 0 };
  private pressedAt = -Infinity;
  private backAt = 0;
  private n = 0;
  private readonly nudge = new Nudge();

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.rider = -1;
    this.mats = this.backAt = 0;
    this.nudge.stop();
    mood.turned.fill(0);
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit, { host } = l;
    switch (ev.a) {
      case Pray.In:
        this.rider = id;
        this.x = ev.x;
        this.y = ev.y;
        this.vx = this.vy = this.sec = 0;
        this.heard = { x: ev.x, y: ev.y, at: now };
        this.mats = this.backAt = 0;
        mood.turned.fill(0);
        playSfx("gap");
        if (id === 0) {
          host.settle();
          host.toast("It is hollow, and just the right size. Lean, and X kicks. Everybody else has a stick. Every mat you roll over is a mat turned.", 6400);
        } else this.kit.once("prayer", `${host.nameOf(ev.id) ?? "Somebody"} is in the orb. X hits it. There are sticks for everybody.`, 5200);
        return;
      case Pray.Pose:
        this.heard = { x: ev.x, y: ev.y, at: now };
        if (Math.sign(ev.tx ?? 0) * Math.sign(this.vx) < 0 || Math.sign(ev.ty ?? 0) * Math.sign(this.vy) < 0) this.knocks();
        this.vx = ev.tx ?? 0;
        this.vy = ev.ty ?? 0;
        this.sec = ev.at ?? 0;
        return this.turn(ev.to ?? 0, now);
      case Pray.Hit:
        return this.hit(ev, id, now);
      case Pray.Bonk:
        return this.bonk(ev, id, now);
      case Pray.Over:
        return this.over(ev, id, now);
    }
  }

  private knocks(): void {
    const { me } = this.kit.l.host;
    if (Math.hypot(this.vx, this.vy) > 1.5 && Math.hypot(me.x - this.x, me.y - this.y) < 14) playSfx("land");
  }

  private turn(mask: number, now: number): void {
    const fresh = mask & ~this.mats;
    this.mats = mask;
    for (let i = 0; i < FLOOR_MATS; i++) if (fresh & (1 << i)) mood.turned[i] = now;
    if (fresh) playSfx("step");
  }

  private hit(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    this.heard = { x: ev.x, y: ev.y, at: now };
    this.vx = ev.tx ?? 0;
    this.vy = ev.ty ?? 0;
    playSfx("taiko");
    const her = ev.id === 0 ? this.kit.resident("reimu") : null;
    if (her) this.kit.says(her, HERS[this.n++ % HERS.length]!, now, 1800);
    if (ev.id !== 0 && id === this.rider) return;
    const at = her ?? l.where(id);
    if (!at) return;
    const { stick } = this, { x, y } = at, a = Math.atan2(ev.y - y, ev.x - x), side = Math.cos(a) < 0 ? -1 : 1;
    l.addFx(260, now, (u, _s, put) => put(stick, x + Math.cos(a) * 0.5, y + Math.sin(a) * 0.3 - 0.1, 18 + Math.sin(u * Math.PI) * 6, 34, 16, side * (-1.3 + u * 2.4) + (side < 0 ? Math.PI : 0)));
    if (id === 0 && ev.id !== 0) l.host.note("prayer");
  }

  private bonk(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    l.hop(id, now);
    l.spin(id, now + 900);
    playSfx("headbutt");
    if (id !== 0) return;
    this.nudge.give((ev.tx ?? 0) * 1.1, (ev.ty ?? 0) * 1.1, now, 600);
    l.host.say(OW[this.n++ % OW.length]!, 1800);
  }

  private over(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit, { host } = l, mine = this.rider === 0;
    this.rider = -1;
    this.backAt = now + BACK_MS;
    this.vx = this.vy = 0;
    l.spin(id, now + 1500);
    l.hop(id, now);
    if (ev.to !== 1) {
      if (mine) host.toast(`You uncurl. ${this.done} of ${FLOOR_MATS} mats are the other way up, and so are you.`, 4600);
      return;
    }
    playSfx("gong");
    host.shake(5, 300);
    if (mine) host.note("prayer");
    const sec = ev.tx ?? 0, best = ev.ty ?? sec;
    this.kit.says(this.kit.resident("reimu"), DONE[Math.floor(sec) % DONE.length]!, now, 4200);
    host.toast(`Every mat is turned. That was the spring cleaning, in ${sec.toFixed(1)} seconds. ${sec <= best ? "Nobody has been quicker." : `The shrine record is ${best.toFixed(1)}.`}`, 6400);
  }

  private get done(): number {
    let n = 0;
    for (let i = 0; i < FLOOR_MATS; i++) if (this.mats & (1 << i)) n++;
    return n;
  }

  private send(a: Pray, to = 0): void {
    const { host } = this.kit.l;
    host.send({ k: "prayer", x: host.me.x, y: host.me.y, a, to });
  }

  tick(now: number, dt: number): void {
    const { host } = this.kit.l, { me } = host;
    this.nudge.tick(host, now);
    if (this.backAt && now > this.backAt) {
      this.backAt = this.mats = 0;
      // One after the other, by somebody who is not to be seen
      for (let i = 0; i < FLOOR_MATS; i++) if (mood.turned[i]! > 0) mood.turned[i] = -(now + i * 45);
    }
    if (this.rider < 0) return;
    if (now - this.heard.at > 4000) return void (this.rider = -1);
    const age = Math.min(0.25, (now - this.heard.at) / 1000), k = 1 - Math.exp(-dt * 14);
    this.x += this.vx * dt + (this.heard.x + this.vx * age - this.x) * k;
    this.y += this.vy * dt + (this.heard.y + this.vy * age - this.y) * k;
    this.roll += ((this.vx - this.vy * 0.4) * dt) / BALL_R;
    if (this.rider !== 0) return;
    const dx = this.x - me.x, dy = this.y - me.y, d = Math.hypot(dx, dy);
    if (d > 0.1) host.tug((dx / d) * Math.min(120, d * 62) * dt, (dy / d) * Math.min(120, d * 62) * dt, true);
    const i = host.intent(), want = headingOf(i.x, i.y);
    if (want === this.sent.want ? now - this.sent.at < 1500 : now - this.sent.at < 90) return;
    this.sent = { want, at: now };
    this.send(Pray.Lean, want);
  }

  footing(): boolean {
    return this.rider === 0 || this.nudge.on;
  }

  hides(id: number): boolean {
    return id === this.rider;
  }

  act(now: number): Act | null {
    const { me } = this.kit.l.host;
    const press = (a: Pray, rest: number) => (at: number) => {
      if (at - this.pressedAt < rest) return;
      this.pressedAt = at;
      this.send(a);
    };
    if (this.rider === 0) return { rank: 1, label: "Kick", run: press(Pray.Hit, KICK_REST_MS) };
    if (this.rider > 0) return Math.hypot(this.x - me.x, this.y - me.y) < HIT_REACH ? { rank: 1, label: "Hit it", run: press(Pray.Hit, HIT_REST_MS) } : null;
    return now > this.backAt && Math.hypot(CUSHION.x - me.x, CUSHION.y - me.y) < CUSHION_REACH - 0.1 ? { rank: 6, label: "Curl up in the orb", run: press(Pray.In, 500) } : null;
  }

  quit(): boolean {
    if (this.rider !== 0) return false;
    this.send(Pray.Out);
    return true;
  }

  slip(): string | null {
    if (this.rider < 0) return null;
    const { me } = this.kit.l.host, tally = `${this.done} of ${FLOOR_MATS} mats · ${this.sec} s`;
    if (this.rider === 0) return `${tally} of ${PRAYER_SEC} · Lean, and X kicks · Shift+X: out`;
    return Math.hypot(this.x - me.x, this.y - me.y) < 7 ? `${tally} · Hit it over the ones that are left` : tally;
  }

  // ── Pictures ──

  private get stick(): SpriteRef {
    return this.kit.ref("gohei", 34, 16, (box) => {
      box(0, 7, 26, 3, "#4a2c1a");
      box(1, 8, 24, 1, "#b07a48");
      for (const [y, s] of [[1, 0], [9, 1]] as const) {
        box(22 + s, y, 5, 4, "#f8f4ea");
        box(25 + s, y + 2, 5, 4, "#ffffff");
        box(28 + s, y, 5, 4, "#e2dccd");
      }
    });
  }

  private get orb(): SpriteRef {
    return this.kit.ref("orb", SIZE, SIZE, (box) => {
      const c = SIZE / 2 - 0.5, R = SIZE / 2 - 1;
      for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
        const dx = x - c, dy = y - c, d = Math.hypot(dx, dy);
        if (d > R) continue;
        const top = Math.hypot(dx, dy + R / 2), low = Math.hypot(dx, dy - R / 2);
        // One half runs into the other, and each has an eye of the other's
        let red = dx > 0;
        if (top < R / 2) red = true;
        if (low < R / 2) red = false;
        if (top < R / 7 || low < R / 7) red = !red;
        const lit = dx + dy < -R * 0.55;
        box(x, y, 1, 1, d > R - 1.6 ? "#2a1518" : red ? (lit ? "#ea5a58" : "#c62f35") : lit ? "#ffffff" : "#efe6d8");
      }
    });
  }

  private get cushion(): SpriteRef {
    return this.kit.ref("cushion", 40, 16, (box) => {
      box(2, 3, 36, 12, "#3a1a3c");
      box(0, 6, 40, 7, "#3a1a3c");
      box(3, 4, 34, 9, "#7a3f8e");
      box(6, 5, 28, 3, "#a566bb");
      for (const x of [0, 35]) box(x, 11, 5, 4, "#e6c264");
    });
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    solids.push({ ref: this.cushion, x: CUSHION.x, y: CUSHION.y + 0.1, z: 6, w: 40, h: 16, rot: 0, bare: true });
    const { orb } = this;
    if (this.rider < 0) {
      solids.push({ ref: orb, x: CUSHION.x, y: CUSHION.y, z: 30 + Math.sin(now * 0.002) * 1.2, w: SIZE, h: SIZE, rot: Math.sin(now * 0.0009) * 0.08, bare: true });
      return;
    }
    const { x, y, roll } = this, z = SIZE / 2 - 1;
    // Whoever is in it is still to be seen, and goes round with it
    const who = slice(l, this.kit.sheet(this.rider), Dir.Down, 1);
    solids.push({ ref: orb, x, y, z, w: SIZE, h: SIZE, rot: roll });
    if (who) solids.push({ ref: who, x, y: y - 0.002, z, w: 30, h: 30, rot: roll, bare: true });
    solids.push({ ref: orb, x, y: y - 0.004, z, w: SIZE, h: SIZE, rot: roll, bare: true, alpha: 0.42 });
  }
}
