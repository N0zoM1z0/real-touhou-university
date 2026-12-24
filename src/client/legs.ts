/** A house with legs (`shared/legs.ts`): getting up, walking, sitting down somewhere else, and whoever is holding on. */
import { HOUSE_ID } from "../shared/carrier";
import { HOUSES, onPlot } from "../shared/houses";
import { HAUNTS, HOLD_ROOM, Moved, RISE_SEC, ROOF, ROPE, Step } from "../shared/legs";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { CrowdView, cutout, type Inside } from "./crowd";
import type { OutingLender } from "./outings";
import { bearing } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

/** From the soles to the floorboards, in pixels. */
const LEG = 46;
const BONE = 27;
/** Radians for every tile. */
const GAIT = 2.5;
const DROP_MS = 420;
/** Below the middle of the tile it stands on. */
const SUNK = 16;

const SEEN = ["Was that shop always there?", "It has KNEES.", "I still owe it money. It has come for me.", "Do not make eye contact with the building.", "Is it… wearing sandals?", "I only wanted a lamp.", "Somebody left the shop open. And running."];
const GONE = ["There was a shop here. I am nearly sure.", "Has anybody seen a building?", "It was right behind me."];
const TEA = ["The tea is leaning again.", "Please hold on to a shelf. Not that shelf.", "It only does this at night. It is at night, isn't it?", "We are not moving. The view is moving.", "That one is still not for sale."];
/** Where its face goes: the eye, and the door that the tongue comes out of, from the top left of the picture. */
const FACES = [{ ex: 82, ey: 24, tx: 52, ty: 88 }, { ex: 82, ey: 26, tx: 80, ty: 84 }] as const;

export class LegsView extends CrowdView {
  protected readonly enter = "Grab the rope";
  protected readonly key = "Climb up";
  protected readonly intro = "You have a house by the rope, and it has not noticed. Hold a direction and pull: with two or three friends it goes where you want. X climbs up on to the roof.";
  /** House `i` is up, as far as we know. -1: none. */
  private up = -1;
  private upAt = -Infinity;
  private trod = 0;
  private half = 0;
  private dropped: { i: number; x: number; y: number; at: number } | null = null;
  private inRoomAt = 0;
  private teaAt = 0;

  constructor(l: OutingLender) {
    super(l, "legs", HOUSE_ID, HOUSES[0]!);
  }

  protected reach(): number {
    return 4;
  }

  private onRoof(r: Inside | undefined): boolean {
    return r !== undefined && r.place >= ROOF;
  }

  private get above(): boolean {
    return this.onRoof(this.riders.get(0));
  }

  /** Nothing stands where it stood, and there is no way in. */
  nowhere(x: number, y: number): boolean {
    if (this.up < 0) return false;
    const door = this.stood[this.up]!;
    return Math.abs(x - door.x) < 0.5 && Math.abs(y - door.y + 2) < 0.5;
  }

  /** Where each was sitting last. */
  private readonly stood = HOUSES.map((h) => ({ x: h.x, y: h.y }));

  // ── What happened ──

  override on(ev: ToyEvent, now: number): void {
    if (ev.k !== "moved") return super.on(ev, now);
    const i = ev.to ?? -1;
    if (!HOUSES[i]) return;
    if (ev.a === Moved.Up) this.rise(i, ev, now);
    else if (ev.tx === undefined || ev.ty === undefined) return;
    else if (ev.a === Moved.Is) this.settled(i, ev.tx, ev.ty);
    else this.dropped = { i, x: ev.tx, y: ev.ty, at: now };
  }

  private rise(i: number, ev: ToyEvent, now: number): void {
    const { host } = this.l;
    if (this.dropped) this.land(now);
    this.up = i;
    this.upAt = ev.at ? -Infinity : now;
    this.x = ev.x;
    this.y = ev.y;
    this.trod = 0;
    this.stood[i] = { x: ev.x, y: ev.y };
    host.house(i, null);
    if (ev.at) return;
    const inside = host.room() === HOUSES[i]!.room;
    const d = Math.hypot(host.me.x - ev.x, host.me.y - ev.y);
    if (inside) {
      playSfx("land");
      host.shake(5, 700);
      return host.toast("The floor tilts, then thinks better of it. The windows are rather higher up than they were.", 5600);
    }
    if (host.room() !== "outside") return;
    if (d > 16) return host.toast(`${HOUSES[i]!.name} has got up and gone for a walk.`, 4200);
    playSfx("land");
    host.shake(5, 900);
    this.dust(ev.x, ev.y, 14, now);
    this.l.react(ev.x, ev.y, 10, 3, SEEN, now + 600);
    host.toast("It has been a shop for a hundred years, and would like to stretch its legs. X near it takes hold of the rope.", 6200);
  }

  private settled(i: number, x: number, y: number): void {
    this.stood[i] = { x, y };
    if (this.up === i) this.up = -1;
    this.l.host.house(i, { x, y });
  }

  private land(now: number): void {
    const d = this.dropped!;
    this.dropped = null;
    this.settled(d.i, d.x, d.y);
    const { host } = this.l;
    const h = HOUSES[d.i]!;
    const home = h.x === d.x && h.y === d.y;
    if (host.room() === h.room) {
      host.shake(6, 300);
      playSfx("land");
      return host.toast(home ? "A bump. Everything on the shelves is where it was, give or take." : "A bump. The door opens on somewhere else now.", 4800);
    }
    if (host.room() !== "outside") return;
    const far = Math.hypot(host.me.x - d.x, host.me.y - d.y);
    if (far < 15) {
      playSfx("land");
      host.shake(Math.max(2, 9 - far * 0.5), 360);
      this.dust(d.x, d.y, 18, now);
      this.l.react(d.x, d.y, 9, 2, SEEN, now + 500);
    }
    if (!this.riders.has(0) && now - this.rodeAt > 2500 && onPlot(d, host.me.x, host.me.y) && !host.carried()) {
      host.enter(d.i);
      window.setTimeout(() => host.toast(`${h.name} has sat down on you. You are in it now. Welcome.`, 5200), 700);
      return host.note("satupon");
    }
    if (home) return host.toast(`${h.name} is back where it belongs, and has never been anywhere.`, 4200);
    const known = HAUNTS.find((s) => s.x === d.x && s.y === d.y)?.name;
    host.toast(`${h.name} has sat down${known ? ` ${known}` : far > 6 ? `, ${bearing(d.x - host.me.x, d.y - host.me.y)} of here` : ""}. That is where it is now.`, 5200);
  }

  protected override acted(what: number, ev: ToyEvent, near: boolean): void {
    const { host } = this.l;
    if (what === Step.Climb) {
      const id = ev.id === host.myId() ? 0 : ev.id;
      const r = this.riders.get(id);
      if (r) r.place = (r.place % ROOF) + ROOF;
      if (near) playSfx("step");
      if (id === 0) host.toast("Up on the roof. Hold a direction and lean, and it goes that way. X tells it to sit.", 5600);
    } else if (what === Step.Sit) {
      if (near) playSfx("step");
      if (this.aboard) host.toast("It has seen a nice place, and is not taking questions.", 3200);
    }
  }

  protected over(_how: number, _ev: ToyEvent, mine: boolean): void {
    if (!mine) return;
    this.l.host.note("housewalk");
  }

  private rodeAt = -Infinity;

  protected status(): string {
    const n = this.riders.size;
    return this.above ? `On the roof · Lean to steer · X to make it sit · ${n} of ${HOLD_ROOM}` : `On the rope · Pull · ${n} of ${HOLD_ROOM} holding on`;
  }

  protected height(): number {
    return 6;
  }

  override label(): string | null {
    const { host } = this.l;
    // The rope is within reach from the first creak on
    if (this.up < 0 || this.dropped || (!this.running && performance.now() - this.upAt > RISE_SEC * 1000)) return null;
    if (this.aboard) return this.above ? "Make it sit" : this.key;
    return host.free() && Math.hypot(host.me.x - this.x, host.me.y - this.y) <= this.reach() ? this.enter : null;
  }

  override forget(): void {
    super.forget();
    // Whatever is somewhere else will be told again, and the rest is at home
    this.dropped = null;
    HOUSES.forEach((h, i) => {
      if (this.up === i || this.stood[i]!.x !== h.x || this.stood[i]!.y !== h.y) this.settled(i, h.x, h.y);
    });
    this.up = -1;
  }

  // ── Every frame ──

  override tick(now: number, outdoors: boolean): void {
    const was = { x: this.x, y: this.y };
    super.tick(now, outdoors);
    if (this.aboard) this.rodeAt = now;
    if (this.dropped && now - this.dropped.at > DROP_MS) this.land(now);
    if (this.up < 0) return;
    if (this.dropped) {
      this.x = this.dropped.x;
      this.y = this.dropped.y;
      return;
    }
    if (!this.running) {
      // Out of earshot. It is somewhere, and somebody will say so
      this.rocking(now);
      return;
    }
    const d = Math.hypot(this.x - was.x, this.y - was.y);
    if (d < 1) this.trod += d;
    const step = Math.floor((this.trod * GAIT) / Math.PI);
    if (step === this.half) return;
    this.half = step;
    const { host } = this.l;
    const far = Math.hypot(host.me.x - this.x, host.me.y - this.y);
    if (!outdoors || far > 13) return;
    playSfx("step");
    if (!this.aboard) host.shake(Math.max(0.6, 3 - far * 0.25), 110);
    const side = step & 1 ? 1 : -1;
    this.dust(this.x + side * 0.9, this.y - 0.2, 4, now);
    if (step % 9 === 0) this.l.react(this.x, this.y, 8, 1, SEEN, now);
    const from = this.stood[this.up]!;
    if (step % 14 === 5) this.l.react(from.x, from.y, 5, 1, GONE, now);
  }

  /** Inside, everything sways, and everybody is polite about it. */
  private rocking(now: number): void {
    const { host } = this.l;
    if (host.room() !== HOUSES[this.up]!.room || now - this.upAt < RISE_SEC * 1000) return;
    if (now - this.inRoomAt > 640) {
      this.inRoomAt = now;
      host.shake(1.8, 200);
      playSfx("step");
    }
    if (now < this.teaAt) return;
    this.teaAt = now + 6500;
    const hosts = [...host.entities().values()].filter((e) => e.isNpc);
    const e = hosts[Math.floor(now / 6500) % Math.max(1, hosts.length)];
    if (!e) return;
    e.chatText = TEA[Math.floor(now / 6500) % TEA.length]!;
    e.chatUntil = now + 3400;
  }

  // ── Where everybody is ──

  private get lift(): number {
    const now = performance.now();
    if (this.dropped) return LEG * Math.max(0, 1 - ((now - this.dropped.at) / DROP_MS) ** 2);
    const u = Math.min(1, (now - this.upAt) / (RISE_SEC * 1000));
    // Twice it nearly manages, and then it does
    const e = u < 0.7 ? 0.3 * Math.abs(Math.sin((u / 0.7) * Math.PI * 2)) : ((u - 0.7) / 0.3) ** 0.6;
    return LEG * e + (u === 1 ? Math.abs(Math.cos(this.trod * GAIT)) * 3 : 0);
  }

  private get behind(): { x: number; y: number } {
    const v = Math.hypot(this.vx, this.vy);
    return v < 0.3 ? this.tail : (this.tail = { x: this.tail.x * 0.94 - (this.vx / v) * 0.06, y: this.tail.y * 0.94 - (this.vy / v) * 0.06 });
  }

  private tail = { x: 0, y: -1 };

  private spotOf(r: Inside): { x: number; y: number; up: number } {
    const n = r.place % ROOF;
    const h = this.l.sprite(HOUSES[Math.max(0, this.up)]!.sprite)?.h ?? 122;
    const side = (n % 2 ? 1 : -1) * Math.ceil(n / 2);
    if (this.onRoof(r)) return { x: this.x + side * 0.72 + (n ? 0 : 0.02), y: this.y - 0.1, up: this.lift + h - SUNK - 14 };
    const t = this.tail, m = Math.max(0.01, Math.hypot(t.x, t.y)), far = ROPE + n * 0.35;
    return { x: this.x + (t.x / m) * far - (t.y / m) * side * 0.5, y: this.y + (t.y / m) * far * 0.8 + (t.x / m) * side * 0.5, up: 0 };
  }

  override seat(id = 0): { x: number; y: number; up: number } {
    const r = this.riders.get(id);
    return r ? this.spotOf(r) : { x: this.x, y: this.y, up: 0 };
  }

  // ── Pictures ──

  private bone: SpriteRef | null = null;
  private shin: SpriteRef | null = null;
  private white: SpriteRef | null = null;
  private lid: SpriteRef | null = null;
  private pupil: SpriteRef | null = null;
  private tongue: SpriteRef | null = null;
  private knot: SpriteRef | null = null;
  private puff: SpriteRef | null = null;
  private earth: SpriteRef | null = null;

  private paint(): void {
    if (this.bone) return;
    const line = "#4a2b20", skin = "#e8b48c", dark = "#c98d66", light = "#f6cfab";
    this.bone = this.l.art(16, 32, (box) => {
      box(1, 0, 14, 32, line);
      box(0, 4, 16, 22, line);
      box(2, 1, 12, 30, skin);
      box(1, 5, 14, 20, skin);
      box(2, 2, 3, 28, light);
      box(11, 3, 3, 27, dark);
      // It has not shaved for a century
      for (const [x, y] of [[6, 9], [9, 14], [5, 19], [8, 24]] as const) box(x, y, 1, 3, line);
    });
    this.shin = this.l.art(30, 36, (box) => {
      box(9, 0, 12, 28, line);
      box(10, 0, 10, 27, skin);
      box(10, 1, 3, 25, light);
      box(17, 1, 3, 26, dark);
      for (const [x, y] of [[13, 7], [15, 13], [12, 18]] as const) box(x, y, 1, 3, line);
      // Foot, thong, sandal
      box(3, 23, 24, 8, line);
      box(4, 24, 22, 6, skin);
      for (const x of [8, 12, 17, 21]) box(x, 27, 1, 3, dark);
      box(9, 23, 3, 5, "#b3262b");
      box(18, 23, 3, 5, "#b3262b");
      box(12, 26, 6, 2, "#b3262b");
      box(2, 30, 26, 3, "#7a4a24");
      box(2, 30, 26, 1, "#b98148");
      for (const x of [6, 19]) box(x, 33, 5, 3, "#5d3619");
    });
    this.white = this.l.art(34, 24, (box) => {
      box(6, 0, 22, 24, line);
      box(2, 4, 30, 16, line);
      box(0, 8, 34, 8, line);
      box(7, 2, 20, 20, "#fffaf0");
      box(3, 6, 28, 12, "#fffaf0");
      box(2, 9, 30, 6, "#fffaf0");
      box(5, 17, 24, 2, "#e4d6c4");
    });
    this.pupil = this.l.art(12, 14, (box) => {
      box(2, 0, 8, 14, "#7a3b12");
      box(0, 2, 12, 10, "#7a3b12");
      box(2, 2, 8, 10, "#d98a2b");
      box(4, 3, 4, 8, "#1c1311");
      box(3, 3, 2, 2, "#ffffff");
    });
    this.lid = this.l.art(34, 24, (box) => {
      box(6, 6, 22, 12, line);
      box(2, 8, 30, 8, line);
      box(4, 9, 26, 5, "#6b5545");
      for (const x of [7, 13, 20, 26]) box(x, 17, 1, 4, line);
    });
    this.tongue = this.l.art(18, 40, (box) => {
      box(0, 0, 18, 32, "#7a2130");
      box(2, 32, 14, 5, "#7a2130");
      box(5, 37, 8, 3, "#7a2130");
      box(1, 0, 16, 31, "#d9505f");
      box(3, 31, 12, 5, "#d9505f");
      box(8, 0, 2, 30, "#b23a4a");
      box(3, 4, 2, 22, "#f08a92");
    });
    this.knot = this.l.art(6, 4, (box) => {
      box(0, 0, 6, 4, "#6d4c22");
      box(1, 0, 4, 3, "#d8b06a");
      box(1, 0, 2, 1, "#f1d79b");
    });
    this.puff = this.l.art(16, 12, (box) => {
      box(3, 0, 10, 12, "#cdbb9a");
      box(0, 3, 16, 7, "#cdbb9a");
      box(4, 1, 7, 5, "#e8dabd");
    });
    this.earth = this.l.art(168, 70, (box) => {
      for (let y = 0; y < 70; y += 2) {
        const k = Math.sqrt(Math.max(0, 1 - ((y - 35) / 36) ** 4)), w = Math.round((82 * k + Math.sin(y * 0.7) * 2) / 2) * 2;
        box(84 - w, y, w * 2, 2, y < 4 || y > 64 ? "#8a6d4a" : (y >> 2) & 1 ? "#a4845b" : "#a98a60");
      }
      // Four posts stood here, and these things rolled under them years ago
      for (const x of [18, 60, 102, 144]) box(x, 46, 8, 6, "#6f5538");
      box(40, 24, 5, 5, "#e0b13c");
      box(41, 25, 2, 2, "#8a5a16");
      box(112, 18, 12, 4, "#e9e2d0");
      box(120, 14, 4, 6, "#e9e2d0");
      box(82, 34, 8, 2, "#c23a30");
      box(26, 14, 3, 8, "#4d8a58");
    });
  }

  private dust(x: number, y: number, n: number, now: number): void {
    this.paint();
    const ref = this.puff!;
    this.l.addFx(720, now, (u, _t, put) => {
      if (u <= 0) return;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + i, d = (1 - (1 - u) ** 2) * (n > 8 ? 3 : 0.7);
        put(ref, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.4, 6 + u * 10, 16 * (0.6 + u * 0.8), 12 * (0.6 + u * 0.8), 0, (1 - u) * 0.8);
      }
    });
  }

  override collect(now: number): void {
    super.collect(now);
    const { me, room } = this.l.host;
    if (room() !== "outside") return;
    HOUSES.forEach((h, i) => {
      const at = this.stood[i]!;
      if ((this.up !== i && at.x === h.x && at.y === h.y) || Math.abs(me.x - h.x) > 26 || Math.abs(me.y - h.y) > 20) return;
      this.paint();
      this.solids.push({ ref: this.earth!, x: h.x, y: h.y + 0.5, z: 0, w: 168, h: 70, rot: 0, flat: true, bare: true });
    });
  }

  /** A bone from `a` to `b`, both in pixels from where it stands. */
  private limb(ref: SpriteRef, a: { x: number; z: number }, b: { x: number; z: number }, w: number, h: number): void {
    this.add(ref, this.x + (a.x + b.x) / 64, this.y, (a.z + b.z) / 2, w, h, Math.atan2(a.x - b.x, a.z - b.z));
  }

  protected draw(now: number): void {
    if (this.up < 0 || (!this.running && !this.dropped && now - this.upAt > 3000)) return;
    this.paint();
    const h = HOUSES[this.up]!, body = this.l.sprite(h.sprite), face = FACES[this.up]!;
    if (!body) return;
    void this.behind;
    const lift = this.lift, p = this.trod * GAIT;
    const sway = Math.sin(p) * 0.035 + (now - this.upAt < RISE_SEC * 1000 ? Math.sin(now * 0.03) * 0.03 : 0);
    const flat = this.dropped ? 0 : Math.min(1, Math.hypot(this.vx, this.vy) / 1.2);
    for (const side of [-1, 1]) {
      const a = p + (side > 0 ? Math.PI : 0);
      const hip = { x: side * 34, z: lift - SUNK + 14 };
      const foot = { x: hip.x + Math.cos(a) * 11 * flat * Math.sign(this.vx || 1) * Math.min(1, Math.abs(this.vx)), z: 8 + Math.max(0, Math.sin(a)) * 13 * flat - SUNK * 0.4 };
      const dx = foot.x - hip.x, dz = foot.z - hip.z, d = Math.min(BONE * 2 - 1, Math.max(4, Math.hypot(dx, dz)));
      // Knees go outwards, like a crab's, or an old man's
      const out = Math.sqrt(BONE * BONE - (d / 2) ** 2) * side;
      const knee = { x: (hip.x + foot.x) / 2 + out * Math.abs(dz / d), z: (hip.z + foot.z) / 2 + 2 };
      this.limb(this.bone!, hip, knee, 16, 32);
      this.limb(this.shin!, knee, foot, 30, 36);
    }
    const cz = lift + body.h / 2 - SUNK, tilt = (x: number, z: number) => ({ x: x + z * sway, z: z - x * sway });
    this.add(body, this.x, this.y, cz, body.w, body.h, sway, false);
    const eye = tilt(face.ex - body.w / 2, body.h / 2 - face.ey);
    const blink = now % 4300 < 130 || (now - this.upAt < 900);
    this.add(blink ? this.lid : this.white, this.x + eye.x / 32, this.y, cz + eye.z, 34, 24, sway);
    if (!blink) this.add(this.pupil, this.x + (eye.x + Math.max(-9, Math.min(9, this.vx * 5))) / 32, this.y, cz + eye.z + Math.max(-4, Math.min(4, this.vy * 2.4)), 12, 14, sway);
    const mouth = tilt(face.tx - body.w / 2, body.h / 2 - face.ty);
    const lick = 30 + Math.sin(now * 0.006) * 7;
    this.add(this.tongue, this.x + mouth.x / 32 + Math.sin(now * 0.004) * 0.03, this.y, cz + mouth.z - lick / 2, 18, lick, sway + Math.sin(now * 0.004) * 0.14);
    for (const [id, r] of this.inOrder) this.holder(id, r, now, lift);
  }

  private holder(id: number, r: Inside, now: number, lift: number): void {
    const at = this.spotOf(r), look = this.look(id, r);
    if (this.onRoof(r)) {
      this.add(cutout(this.l, look, this.facing(), Math.floor(now / 200 + r.place) & 1 ? 1 : 0, 0, 32), at.x, this.y, at.up + 14 + Math.abs(Math.sin(now * 0.008 + r.place)) * 3, 32, 32, Math.sin(now * 0.005 + r.place) * 0.12);
      return;
    }
    // Heels in the ground, leaning back
    const dx = this.x - at.x, dy = this.y - at.y;
    const dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? Dir.Left : Dir.Right) : dy > 0 ? Dir.Up : Dir.Down;
    for (let i = 1; i < 12; i++) {
      const u = i / 12, sag = Math.sin(u * Math.PI) * 5;
      this.solids.push({ ref: this.knot!, x: at.x + dx * u, y: at.y + dy * u - 0.02, z: 15 + (lift + 8 - 15) * u - sag, w: 6, h: 4, rot: 0, bare: true });
    }
    const ref = cutout(this.l, look, dir, 1, 0, 32);
    if (ref) this.solids.push({ ref, x: at.x, y: at.y, z: 13, w: 32, h: 32, rot: Math.max(-0.5, Math.min(0.5, -dx * 0.18)) + Math.sin(now * 0.02) * 0.05, bare: false });
    if (Math.hypot(this.vx, this.vy) > 0.6 && now - this.scuffAt > 260) {
      this.scuffAt = now;
      this.dust(at.x, at.y, 3, now);
    }
  }

  private scuffAt = 0;

  protected override joined(id: number, now: number): void {
    if (id === 0) this.rodeAt = now;
    playSfx("step");
  }
}
