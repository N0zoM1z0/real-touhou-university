/** The moon goes clonk (`shared/clonk.ts`): the one in the corner of the sky, its dents, and the day it comes off. */
import { Clonk, CLONK_SEC, MOON_R, moonAt, moonUp, ROLL_SEC, DROP_SEC, SHOT_SEC } from "../shared/clonk";
import { Dir } from "../shared/protocol";
import { tumble } from "../shared/ram";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import { moonDisc } from "./canopy";
import { slice } from "./crowd";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const SIZE = 64;
const HEARD = ["Did the moon just go clonk?", "That is a dent. That is a PERSON-shaped dent.", "Hollow. I KNEW it.", "Is it supposed to ring like that?", "Somebody tell Eirin. Not me."];
const RUN = ["THE MOON IS COMING!", "Get off the road!", "It is hollow! It is still HEAVY!", "I am going to be run over by a moon.", "Left! Your other left!"];

interface Dent {
  id: number;
  skin: number;
  x: number;
  y: number;
  at: number;
  rung: boolean;
}

export class ClonkView implements Outing {
  readonly solids: Solid[] = [];
  private readonly dents: Dent[] = [];
  private offAt = 0;
  private readonly sky = document.createElement("canvas");
  private readonly speck = document.createElement("canvas");
  private key = "";
  private flying = 0;
  private knocked = 0;
  private landed = false;
  private arrived = false;
  private toldAt = 0;
  private shell: { ref: SpriteRef; n: number } | null = null;

  constructor(private readonly l: OutingLender) {
    this.sky.className = "false-moon mine";
    this.sky.width = this.sky.height = SIZE;
    this.speck.className = "moon-speck";
    this.speck.width = this.speck.height = 32;
    for (const c of [this.sky, this.speck]) c.setAttribute("aria-hidden", "true");
    document.body.append(this.sky, this.speck);
  }

  private get clock(): number {
    return this.l.host.clockSec(performance.now());
  }

  private get aiming(): boolean {
    return this.l.host.transport.mode === "catapult_aim" && !this.offAt && moonUp(this.clock);
  }

  /** Nobody on a catapult is thinking about anything else. */
  urgent(): boolean {
    return this.aiming;
  }

  label(): string | null {
    return this.aiming ? "Aim at the moon" : null;
  }

  use(now: number): boolean {
    if (!this.aiming) return false;
    const { host } = this.l;
    host.send({ k: "clonk", x: host.me.x, y: host.me.y, a: Clonk.Hit });
    return host.transport.fireAtMoon(host.grid, now);
  }

  on(ev: ToyEvent): void {
    if (ev.a === Clonk.Off) {
      this.offAt = ev.at ?? 0;
      this.landed = this.arrived = false;
      return;
    }
    if (this.dents.some((d) => d.at === ev.at && d.id === ev.id)) return;
    this.dents.push({ id: ev.id, skin: ev.skin, x: ev.tx ?? 0, y: ev.ty ?? 0, at: ev.at ?? 0, rung: ev.a === Clonk.Dent });
    if (ev.a === Clonk.Hit && ev.id === this.l.host.myId()) this.l.host.note("clonk");
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const clock = host.clockSec(now);
    if (!moonUp(clock)) {
      this.dents.length = 0;
      this.offAt = 0;
    }
    const s = this.offAt ? clock - this.offAt : -1;
    const gone = s >= 0;
    document.body.classList.toggle("moonless", gone);
    const show = outdoors && (this.dents.length > 0 || gone || this.aiming);
    this.sky.classList.toggle("on", show);
    this.shoot(clock, outdoors);
    if (show) this.paint(clock, gone);
    for (const d of this.dents) {
      if (d.rung || clock < d.at) continue;
      d.rung = true;
      if (outdoors) this.clonk(d, now);
    }
    if (gone && outdoors) this.roll(s, now);
  }

  private clonk(d: Dent, now: number): void {
    const { host } = this.l;
    playSfx("gong");
    window.setTimeout(() => playSfx("headbutt"), 90);
    this.sky.classList.remove("hit");
    void this.sky.offsetWidth;
    this.sky.classList.add("hit");
    this.l.react(host.me.x, host.me.y, 9, 2, HEARD, now);
    const mine = d.id === host.myId();
    if (mine) host.toast("Clonk. It is hollow, and it is not very far away. There is a dent in it now, and the dent is you.", 5600);
    else host.toast(`Clonk. The moon has a dent in it, in the exact shape of ${host.nameOf(d.id) ?? "somebody"}.`, 4600);
  }

  // ── In the sky ──

  /** Somebody very small crosses the sky. */
  private shoot(clock: number, outdoors: boolean): void {
    let d: Dent | null = null;
    for (const q of this.dents) if (clock < q.at + SHOT_SEC - CLONK_SEC && clock > q.at - 1.5) d = q;
    this.speck.classList.toggle("on", Boolean(d) && outdoors);
    if (!d) {
      this.flying = 0;
      return;
    }
    if (this.flying !== d.at) {
      this.flying = d.at;
      const g = this.speck.getContext("2d")!;
      g.clearRect(0, 0, 32, 32);
      const ref = slice(this.l, lookSprite(this.l.host.skins, d.skin), Dir.Right, 0);
      if (ref) g.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 0, 0, 32, 32);
    }
    const box = this.sky.getBoundingClientRect();
    const k = box.width / SIZE;
    const tx = box.left + box.width / 2 + (d.x / 100) * 28 * k, ty = box.top + box.height / 2 + (d.y / 100) * 28 * k;
    const u = (clock - d.at) / 1.5;
    // Up from the bottom of the window, and then straight down, faster and faster
    const v = 1 + u;
    const x = u < 0 ? window.innerWidth * 0.42 + (tx - window.innerWidth * 0.42) * v : tx - u * 30;
    const y = u < 0 ? window.innerHeight + 40 + (ty - window.innerHeight - 40) * (1 - (1 - v) ** 2) : ty + u * u * window.innerHeight * 1.2;
    this.speck.style.transform = `translate(${x - 16}px, ${y - 16}px) rotate(${(u < 0 ? u * 9 : u * 14).toFixed(2)}rad) scale(${u < 0 ? 0.9 : 0.7})`;
  }

  private stamp(g: CanvasRenderingContext2D, d: Dent, r: number, cx: number, cy: number, size: number): void {
    const ref = slice(this.l, lookSprite(this.l.host.skins, d.skin), Dir.Down, 1);
    if (!ref) return;
    const c = document.createElement("canvas");
    c.width = c.height = 32;
    const q = c.getContext("2d")!;
    const x = cx + (d.x / 100) * r, y = cy + (d.y / 100) * r;
    // Lit along the lower edge, dark inside
    for (const [dx, dy, ink] of [[1.2, 1.4, "#fff6cc"], [0, 0, "#7d6426"], [0.6, 0.8, "#a5873a"]] as const) {
      q.globalCompositeOperation = "source-over";
      q.clearRect(0, 0, 32, 32);
      q.drawImage(ref.img, ref.sx, ref.sy, ref.w, ref.h, 0, 0, 32, 32);
      q.globalCompositeOperation = "source-in";
      q.fillStyle = ink;
      q.fillRect(0, 0, 32, 32);
      g.save();
      g.translate(x + dx * (size / 16), y + dy * (size / 16));
      g.rotate(((d.at * 7) % 1.2) - 0.6);
      const s = ink === "#a5873a" ? size * 0.82 : size;
      g.drawImage(c, -s / 2, -s / 2, s, s);
      g.restore();
    }
  }

  private paint(clock: number, gone: boolean): void {
    const there = this.dents.filter((d) => clock >= d.at);
    // The night that does not end has a moon of its own in this corner, with numbers on it
    const other = !gone && document.querySelector(".false-moon.on:not(.mine)") !== null;
    const ready = this.dents.every((d) => this.l.sprite(lookSprite(this.l.host.skins, d.skin)));
    const key = `${there.length}:${gone}:${other}:${ready}`;
    if (key === this.key) return;
    this.key = key;
    const g = this.sky.getContext("2d")!;
    g.clearRect(0, 0, SIZE, SIZE);
    if (gone) {
      // The real one was behind it all along
      g.drawImage(moonDisc(22, false), 9, 9);
      return;
    }
    if (!other) g.drawImage(moonDisc(30, true), 1, 1);
    for (const d of there) this.stamp(g, d, 28, 32, 32, 16);
  }

  // ── On the ground ──

  private roll(s: number, now: number): void {
    const { host } = this.l;
    const { me } = host;
    const m = moonAt(s);
    const d = Math.hypot(m.x - me.x, m.y - me.y);
    if (s < 1 && now - this.toldAt > 60_000) {
      this.toldAt = now;
      host.toast("It has come off. The real moon was behind it all along. The other one is on its way down.", 5200);
    }
    if (!this.landed && s >= DROP_SEC) {
      this.landed = true;
      if (s < DROP_SEC + 2 && d < 40) {
        playSfx("land");
        playSfx("gong");
        host.shake(Math.max(2, 12 - d * 0.4), 700);
      }
    }
    if (m.home && !this.arrived) {
      this.arrived = true;
      if (s < DROP_SEC + ROLL_SEC + 3) host.toast("It stops at the door of the clinic. Eirin: “Thank you. I was going to ask for that back.”", 5600);
    }
    if (s < DROP_SEC || m.home) return;
    if (d < 9 && Math.floor(now / 420) !== Math.floor((now - 17) / 420)) host.shake(4 - d * 0.35, 200);
    if (Math.floor(now / 1500) !== Math.floor((now - 17) / 1500)) this.l.react(m.x + m.vx * 0.8, m.y + m.vy * 0.8, 5, 2, RUN, now);
    for (const e of host.entities().values()) if (Math.hypot(e.x - m.x, e.y - m.y) < MOON_R * 0.7 && !e.sitting) this.l.hop(e.id, now);
    if (d > MOON_R * 0.8 || now - this.knocked < 2500 || !host.free() || !host.onFoot() || this.l.host.transport.isActive()) return;
    this.knocked = now;
    // To one side, whichever is nearer
    const v = Math.hypot(m.vx, m.vy) || 1;
    const side = (me.x - m.x) * -m.vy + (me.y - m.y) * m.vx >= 0 ? 1 : -1;
    const to = tumble(me.x, me.y, (-m.vy / v) * side + (m.vx / v) * 0.4, (m.vx / v) * side + (m.vy / v) * 0.4, 5, (x, y) => host.isFree(x, y));
    playSfx("headbutt");
    host.shake(7, 300);
    host.note("mooned");
    if (to) host.transport.throwPlayer(Flight.Kick, me.x, me.y, to.x, to.y, host.grid, now, [], "Run over by the moon. It will not happen twice. It might.");
  }

  /** Hollow, enormous, and with everybody's dents still in it. */
  private ball(): SpriteRef {
    const n = this.dents.length;
    if (this.shell?.n === n) return this.shell.ref;
    const c = document.createElement("canvas");
    c.width = c.height = 138;
    const g = c.getContext("2d")!;
    g.drawImage(moonDisc(68, true), 0, 0);
    // The seam, and the hole where it was screwed on
    g.strokeStyle = "#a88c3c";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(26, 16);
    for (const [x, y] of [[40, 38], [32, 58], [52, 80], [44, 104], [58, 134]] as const) g.lineTo(x, y);
    g.stroke();
    g.fillStyle = "#5c4818";
    g.beginPath();
    g.ellipse(100, 44, 12, 9, 0.5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#2c220c";
    g.beginPath();
    g.ellipse(101, 46, 9, 6, 0.5, 0, Math.PI * 2);
    g.fill();
    for (const d of this.dents) this.stamp(g, d, 60, 69, 69, 32);
    this.shell = { n, ref: { img: c, sx: 0, sy: 0, w: 138, h: 138 } };
    return this.shell.ref;
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    const s = this.offAt ? host.clockSec(now) - this.offAt : -1;
    if (s < 0 || host.room() !== "outside") return;
    const m = moonAt(s);
    if (Math.hypot(m.x - host.me.x, m.y - host.me.y) > 34) return;
    const spin = Math.abs(m.vx) >= Math.abs(m.vy) ? m.turn : m.turn * 0.7;
    this.solids.push({ ref: this.ball(), x: m.x, y: m.y - 0.3, z: MOON_R * 32 + m.z * 32, w: MOON_R * 64, h: MOON_R * 64, rot: spin });
    // It still shines, for somebody who has just been taken down
    const { me } = host;
    const over = m.y > me.y && Math.hypot(m.x - me.x, m.y + 1.5 - me.y) < MOON_R + 1;
    if (!over) this.l.board(this.ball(), m.x, m.y - 0.3, MOON_R * 32 + m.z * 32 - 14, MOON_R * 64, MOON_R * 64, spin, 0.6);
    for (let i = 0; i < 5; i++) this.l.light(m.x + Math.cos(i * 1.26) * 1.4, m.y, (MOON_R + m.z + Math.sin(i * 1.26) * 1.4) * 32);
  }
}
