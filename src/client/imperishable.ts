/** What a night that will not end looks like, and who comes along (`imperishable.ts`). The rules are in `shared/`. */
import { CLAIM_REACH, Eyes, eyesOf, HOURS, longNight, partnerOf, places, realOne, WAY } from "../shared/imperishable";
import { Dir } from "../shared/protocol";
import { tumble } from "../shared/ram";
import { Flight, type ToyEvent } from "../shared/toys";
import { moonDisc } from "./canopy";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { PartyLender } from "./toys_party";

const NUMBER = ["One", "Two", "Three", "Four"];
const KANJI = ["一", "二", "三", "四"];
const NAMES: Readonly<Record<string, string>> = { yukari: "Yukari", reimu: "Reimu", alice: "Alice", marisa: "Marisa", remilia: "Remilia", sakuya: "Sakuya", yuyuko: "Yuyuko", youmu: "Youmu" };
/** How each of them reads a number off the moon. */
const READS: Readonly<Record<string, (n: string) => string>> = {
  yukari: (n) => `“It says ${n}. It has always said ${n}. Do keep up.”`,
  reimu: (n) => `“${n[0]!.toUpperCase()}${n.slice(1)}. Don't ask how I know.”`,
  alice: (n) => `“${n[0]!.toUpperCase()}${n.slice(1)}. I counted twice. You would not have.”`,
  marisa: (n) => `“${n[0]!.toUpperCase()}${n.slice(1)}, ze! Probably!”`,
  remilia: (n) => `“Fate says ${n}. So does the moon, for once.”`,
  sakuya: (n) => `“${n[0]!.toUpperCase()}${n.slice(1)}, by a stopped watch.”`,
  yuyuko: (n) => `“${n[0]!.toUpperCase()}${n.slice(1)}… dumplings. No, just ${n}.”`,
  youmu: (n) => `“${n[0]!.toUpperCase()}${n.slice(1)}! …Sorry, was that too loud?”`,
};
const DAWN = ["Is that… the sun?", "FINALLY.", "I had just got to sleep.", "My eyes!", "What time is it? No, really.", "Somebody owes me five hours.", "Good morning!"];
/** Alone for this long with only half of it, and they say so without being asked. */
const HELP_SEC = 9;
const CREW = 20;

export class Imperishable {
  private night = -1;
  private got = 0;
  private solved = false;
  private spots: Array<{ x: number; y: number }> = [];
  private hourAt = 0;
  private heard = false;
  private standing = 0;
  private asked = 0;
  private started = false;
  private px = NaN;
  private py = NaN;
  private pdir: Dir = Dir.Down;
  private pmoving = false;
  /** Hours somebody carries about until morning. */
  private readonly carried = new Map<number, number>();
  private readonly moon = document.createElement("canvas");
  private readonly tint = document.createElement("div");
  private moonKey = "";

  constructor(private readonly l: PartyLender, private readonly h: { stop(text: string | null): void; hail(text: string): void }) {
    this.moon.className = "false-moon";
    this.moon.width = this.moon.height = 64;
    this.moon.setAttribute("aria-hidden", "true");
    this.tint.className = "false-night";
    this.tint.setAttribute("aria-hidden", "true");
    document.body.append(this.tint, this.moon);
  }

  get active(): boolean {
    return this.night >= 0 && !this.solved;
  }

  private get skin(): string {
    return this.l.host.skins[this.l.host.mySkin()]?.id ?? "";
  }
  private get eyes(): Eyes {
    return eyesOf(this.skin, this.got);
  }
  private get partner(): string {
    return partnerOf(this.skin);
  }
  private get real(): number {
    return realOne(this.night, this.got);
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const night = ev.to ?? -1;
    const clock = host.clockSec(now);
    if (longNight(clock) !== night) return;
    if (night !== this.night) this.begin(night, now);
    const mine = ev.id === host.myId();
    if (ev.a === 0) {
      this.poof(ev.x, ev.y, now, false);
      if (!mine) return;
      playSfx("gong");
      host.shake(4, 260);
      this.l.hop(0, now);
      const to = tumble(host.me.x, host.me.y, 0, -1, 3, (x, y) => host.isFree(x, y));
      if (to && host.free() && host.onFoot()) host.transport.throwPlayer(Flight.Toss, host.me.x, host.me.y, to.x, to.y, host.grid, now);
      host.toast("A false hour. It goes off in your hands like an alarm clock.", 3400);
      return;
    }
    if (ev.id) {
      this.carried.set(ev.id, (this.carried.get(ev.id) ?? 0) + 1);
      this.poof(ev.x, ev.y, now, true);
    }
    this.got = ev.a ?? 0;
    this.newHour(now);
    if (this.got < HOURS) {
      if (ev.id && this.near()) {
        playSfx("coin");
        host.toast(`${mine ? "You have" : `${host.nameOf(ev.id) ?? "Somebody"} has`} an hour back. ${HOURS - this.got} to go: the next is by ${WAY[this.got]!.name}.`, 4200);
      }
      return;
    }
    this.solved = true;
    if (ev.id) this.dawn(now, ev.id);
  }

  private begin(night: number, now: number): void {
    this.night = night;
    this.got = 0;
    this.solved = false;
    this.started = false;
    this.carried.clear();
    this.newHour(now);
  }

  private newHour(now: number): void {
    const { grid } = this.l.host;
    this.spots = this.got < HOURS ? places(this.night, this.got, (x, y) => grid.isWalkable(x, y)) : [];
    this.hourAt = 0;
    this.standing = 0;
    this.heard = false;
    this.asked = now;
  }

  private distance(): number {
    const w = WAY[this.got];
    return w ? Math.hypot(w.x - this.l.host.me.x, w.y - this.l.host.me.y) : Infinity;
  }
  private near(): boolean {
    return this.distance() < CREW;
  }

  /** Somebody real whose eyes are the other kind. */
  private company(): boolean {
    const { host } = this.l;
    for (const e of host.entities().values()) {
      if (e.isNpc || Math.hypot(e.x - host.me.x, e.y - host.me.y) > CREW) continue;
      const eyes = eyesOf(host.skins[e.skinIdx]?.id ?? "", this.got);
      if (eyes !== this.eyes) return true;
    }
    return false;
  }

  label(): string | null {
    if (!this.active || this.distance() > 11 || this.eyes === Eyes.Both) return null;
    return this.eyes === Eyes.Which ? `Say “${NUMBER[this.real]!.toLowerCase()}”` : "Ask which";
  }

  use(now: number): boolean {
    if (this.label() === null) return false;
    if (now - this.asked < 900) return true;
    this.asked = now;
    const word = NUMBER[this.real]!;
    this.h.hail(this.eyes === Eyes.Which ? `${word}! It's number ${word.toLowerCase()}!` : "Which one is it?");
    if (!this.company()) this.answer(now);
    return true;
  }

  private answer(_now: number): void {
    if (this.heard) return;
    this.heard = true;
    const { host } = this.l;
    const p = this.partner;
    if (this.eyes === Eyes.Where) host.toast(`${NAMES[p]}: ${READS[p]!(NUMBER[this.real]!.toLowerCase())}`, 4200);
    else host.toast(`${NAMES[p]}: “${NUMBER[this.real]}? That one is over there. Follow me.”`, 3600);
  }

  slip(): string | null {
    if (!this.active || !this.near() || !this.l.host.free()) return null;
    const head = `Hour ${this.got + 1} of ${HOURS}`;
    if (this.distance() > 11) return `${head} · it is by ${WAY[this.got]!.name}, ${this.compass()}`;
    const word = NUMBER[this.real]!.toLowerCase();
    if (this.eyes === Eyes.Both) return `${head} · half of you sees the lanterns, the other half sees that it is number ${word}`;
    if (this.eyes === Eyes.Where) return `${head} · you see where. ${this.heard && !this.company() ? `Number ${word}, says ${NAMES[this.partner]}` : "Somebody else sees which. X to ask"}`;
    return `${head} · the moon says ${word}. You cannot see where. X to say so`;
  }

  private compass(): string {
    const w = WAY[this.got]!;
    const { me } = this.l.host;
    const dx = w.x - me.x, dy = w.y - me.y;
    return `${Math.round(Math.hypot(dx, dy))} steps ${Math.abs(dy) > Math.abs(dx) * 0.5 ? (dy > 0 ? "north" : "south") : ""}${Math.abs(dx) > Math.abs(dy) * 0.5 ? (dx > 0 ? "east" : "west") : ""}`;
  }

  /** Whoever comes along is where they usually are for everybody else, so not for us. */
  alpha(id: number): number {
    if (id === 0 || !this.partnerHere) return 1;
    const e = this.l.host.entities().get(id);
    return e?.isNpc && this.l.host.skins[e.skinIdx]?.id === this.partner ? 0 : 1;
  }
  private partnerHere = false;

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const clock = host.clockSec(now);
    const night = longNight(clock);
    if (night === null) {
      if (this.active && outdoors) host.toast("Morning, all by itself. Five hours are still missing. Nobody seems to have noticed.", 4600);
      if (this.night >= 0) {
        this.night = -1;
        this.carried.clear();
      }
    } else if (night !== this.night) this.begin(night, now);
    this.h.stop(this.active ? "23:00" : null);
    const show = this.active && outdoors;
    this.tint.classList.toggle("on", show);
    this.moon.classList.toggle("on", show);
    this.partnerHere = false;
    if (!show) return;
    if (!this.started && host.free()) {
      this.started = true;
      playSfx("timestop");
      host.toast(`The clock has stopped at eleven, and that is not the real moon. Five hours are missing. The next one is by ${WAY[this.got]!.name}.`, 6400);
    }
    this.face();
    if (!this.near()) {
      this.px = NaN;
      return;
    }
    const { me } = host;
    const eyes = this.eyes;
    const close = this.distance() < 11;
    if (close && !this.hourAt) this.hourAt = now;
    const alone = !this.company() && eyes !== Eyes.Both;
    if (alone) {
      if (close && !this.heard && now - this.hourAt > HELP_SEC * 1000) this.answer(now);
      this.follow(now, eyes);
    } else this.px = NaN;
    // Whoever sees where can be wrong. Whoever does not can only be lucky
    const i = this.spots.findIndex((p) => Math.hypot(p.x - me.x, p.y - me.y) < CLAIM_REACH * 0.62);
    if (i < 0 || !host.free() || (eyes === Eyes.Which && i !== this.real)) {
      this.standing = 0;
      return;
    }
    if (!this.standing) this.standing = now;
    else if (now - this.standing > 550) {
      this.standing = now + 1600;
      host.send({ k: "hour", x: me.x, y: me.y, a: i });
    }
  }

  /** They keep up, on the outside of every corner. When it is up to them, they go ahead. */
  private follow(now: number, eyes: Eyes): void {
    const { me } = this.l.host;
    this.partnerHere = true;
    if (Number.isNaN(this.px) || Math.hypot(this.px - me.x, this.py - me.y) > 16) {
      this.px = me.x + 1;
      this.py = me.y;
    }
    const goal = eyes === Eyes.Which && this.heard ? { x: this.spots[this.real]!.x + 0.9, y: this.spots[this.real]!.y + 0.3 } : null;
    const tx = goal ? goal.x : me.x + (this.px > me.x ? 0.95 : -0.95), ty = goal ? goal.y : me.y + 0.15;
    const dx = tx - this.px, dy = ty - this.py;
    const d = Math.hypot(dx, dy);
    const dt = Math.min(0.05, (now - this.lastAt) / 1000);
    this.lastAt = now;
    this.pmoving = d > 0.3;
    if (this.pmoving) {
      const v = Math.min(d, (goal ? 6.5 : 3 + d * 2.4) * dt);
      this.px += (dx / d) * v;
      this.py += (dy / d) * v;
      this.pdir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? Dir.Right : Dir.Left) : dy > 0 ? Dir.Up : Dir.Down;
    } else this.pdir = Dir.Down;
  }
  private lastAt = 0;

  /** The moon in the corner, with a number on it for those who can read it. */
  private face(): void {
    const n = this.eyes !== Eyes.Where ? this.real : -1;
    const key = `${n}`;
    if (key === this.moonKey) return;
    this.moonKey = key;
    const g = this.moon.getContext("2d")!;
    g.clearRect(0, 0, 64, 64);
    g.drawImage(moonDisc(30, true), 1, 1);
    // One can see where it was put together
    g.strokeStyle = "#a88c3c";
    g.beginPath();
    g.moveTo(14, 8);
    for (const [x, y] of [[20, 17], [16, 26], [25, 35], [21, 46], [28, 60]] as const) g.lineTo(x, y);
    g.stroke();
    if (n < 0) return;
    g.font = "600 30px 'Shippori Mincho', serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = "#7a1c2c";
    g.fillText(KANJI[n]!, 32, 34);
  }

  private dawn(now: number, by: number): void {
    const { host } = this.l;
    this.h.stop(null);
    playSfx("schoolbell");
    const sun = document.createElement("div");
    sun.className = "sunrise";
    sun.setAttribute("aria-hidden", "true");
    sun.innerHTML = "<i></i><b></b>";
    document.body.append(sun);
    window.setTimeout(() => sun.remove(), 13_000);
    if (by === host.myId()) host.note("sunrise");
    const who = by === host.myId() ? "You bring" : `${host.nameOf(by) ?? "Somebody"} brings`;
    host.toast(`${who} the last hour home, and the sun comes up on the whole campus.`, 5600);
    window.setTimeout(() => host.toast("Yukari: “That was yesterday's sunrise. It was overdue. The rest of the night is yours.”", 5600), 9_500);
    for (let i = 0; i < 5; i++) window.setTimeout(() => host.fireworks(host.me.x - 4 + i * 2, host.me.y + 3 + (i % 2) * 2, i % 4), 1500 + i * 700);
    this.l.react(host.me.x, host.me.y, 14, 6, DAWN, now);
  }

  private poof(x: number, y: number, now: number, good: boolean): void {
    const ref = good ? this.lamp(0) : this.spark;
    this.l.addFx(1400, now, (u, _s, put) => {
      if (good) put(ref, x, y, 20 + u * 90, 24, 30, 0, 1 - u);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + u;
        put(this.spark, x + Math.cos(a) * u * 2.2, y + Math.sin(a) * u * 1.2, 16 + u * 30, 6 * (1 - u), 6 * (1 - u), 0, 1 - u);
      }
    });
  }

  private sparkRef: SpriteRef | null = null;
  private get spark(): SpriteRef {
    return (this.sparkRef ??= this.l.art(6, 6, (box) => {
      box(2, 0, 2, 6, "#ffe48a");
      box(0, 2, 6, 2, "#ffe48a");
      box(2, 2, 2, 2, "#ffffff");
    }));
  }

  private readonly lamps: SpriteRef[] = [];
  /** A paper lantern with a number. 0 is without. */
  private lamp(n: number): SpriteRef {
    return (this.lamps[n] ??= this.l.art(24, 30, (box) => {
      box(8, 0, 8, 3, "#3a2418");
      box(8, 27, 8, 3, "#3a2418");
      for (let y = 3; y < 27; y++) {
        const w = Math.round(Math.sin(((y - 1) / 28) * Math.PI) * 11);
        box(12 - w, y, w * 2, 1, "#8a3a2c");
        box(13 - w, y, w * 2 - 2, 1, y % 5 === 0 ? "#e8b878" : "#fbe4ae");
      }
      const ink = "#5a1424";
      if (n === 1) box(6, 14, 12, 2, ink);
      if (n === 2) {
        box(8, 11, 8, 2, ink);
        box(6, 18, 12, 2, ink);
      }
      if (n === 3) {
        box(7, 9, 10, 2, ink);
        box(8, 14, 8, 2, ink);
        box(6, 19, 12, 2, ink);
      }
      if (n === 4) {
        box(6, 9, 12, 2, ink);
        box(6, 9, 2, 12, ink);
        box(16, 9, 2, 12, ink);
        box(6, 19, 12, 2, ink);
        box(10, 11, 1, 5, ink);
        box(13, 11, 1, 5, ink);
      }
    }));
  }

  collect(now: number): void {
    const t = now * 0.001;
    if (this.night < 0) return;
    for (const [id, n] of this.carried) {
      const at = this.l.where(id === this.l.host.myId() ? 0 : id);
      if (!at) continue;
      for (let i = 0; i < n; i++) {
        const a = t * 1.2 + (i / n) * Math.PI * 2;
        this.l.board(this.spark, at.x + Math.cos(a) * 0.75, at.y + Math.sin(a) * 0.2, at.z + 22 + Math.sin(a) * 6, 7, 7);
      }
    }
    if (!this.active || !this.near()) return;
    const eyes = this.eyes;
    if (eyes !== Eyes.Which) this.spots.forEach((p, i) => {
      const z = 26 + Math.sin(t * 1.6 + i * 1.7) * 3;
      this.l.board(this.lamp(i + 1), p.x, p.y, z, 24, 30, Math.sin(t * 1.1 + i) * 0.06);
      this.l.light(p.x, p.y, z);
    });
    else if (this.heard && this.partnerHere) {
      const p = this.spots[this.real]!;
      for (let i = 0; i < 3; i++) this.l.board(this.spark, p.x + Math.cos(t * 2 + i * 2.1) * 0.5, p.y + Math.sin(t * 2 + i * 2.1) * 0.25, 8 + i * 4, 6, 6, 0, 0.8);
    }
    if (this.partnerHere && !Number.isNaN(this.px)) this.l.standing(`characters/${this.partner}.png`, this.px, this.py, 0, this.pdir, 1, this.pmoving);
  }
}
