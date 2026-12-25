/** A hunch (`shared/hunch.ts`): Reimu, whoever goes round her, and everybody they meet. */
import { Crowd, HUNCH_ID } from "../shared/carrier";
import { ASK_REACH, Do, FOCUS, FOUND, Hunch, HUNCH_SEC, OPTIONS, REVEAL_MS, SEAL_MS, TALLY } from "../shared/hunch";
import { Dir } from "../shared/protocol";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import { CrowdView, slice } from "./crowd";
import type { OutingLender, Unit } from "./outings";
import { playSfx } from "./sfx";
import { conscience, sinOf, worst } from "./sins";
import type { SpriteRef } from "./sprites";

const REIMU = "characters/reimu.png";
const SETS_OUT = ["There is an incident.", "I have a hunch.", "Somebody is up to something. It is Thursday."];
const MEETS = ["You look like an incident.", "Is it you?", "You are in my way, which is suspicious.", "Nothing personal.", "Do you know anything? No? Then this will not take long.", "Somebody has to be it.", "I was going that way anyway.", "You were expecting me. That proves it."];
const NOT_THEM = ["Not that one. Next.", "Hm. It is still an incident.", "That felt right, though.", "Well, they will have done SOMETHING.", "One fewer."];
const WHY = ["I was only buying TOFU!", "What did I DO?!", "Pichuun.", "Not today! It wasn't me TODAY!", "She did not even ask!", "I had an umbrella up and everything."];
const RUNS = ["Hm. An innocent person would have run faster.", "Not that one, then.", "Too much walking."];
const WATCHES = ["Is there an incident?", "Do NOT catch her eye.", "Look innocent. No, not like that.", "It is that time of day again."];
const WAIT = "…Wait.";
/** As they go round, from the front. */
const SLOW = 0.0024;
const COLOURS = ["#ff5a5a", "#ffb04a", "#ffe45a", "#7be07b", "#5ac8ff", "#7a8bff", "#d07bff"];

interface Target {
  id: number;
  x: number;
  y: number;
  real: boolean;
  /** Told again now and then. */
  at: number;
}

export class HunchView extends CrowdView {
  protected readonly enter = "Go with her";
  protected readonly intro = "You are an option. That is an honour, and also a position: you go round Reimu, and X fires. Lean towards whoever you think it was. Nobody here knows any more than you do.";
  private her = 0;
  private target: Target | null = null;
  private squeeze = 0;
  private lastHers = 0;
  private found: { id: number; sin: string | null; sum: number; at: number } | null = null;
  private tally = 0;
  private spokenAt = -Infinity;
  private slowed = 0;

  constructor(l: OutingLender) {
    super(l, "hunch", HUNCH_ID, { x: -24, y: -15 });
  }

  protected get key(): string {
    return this.found ? "…" : "Fire";
  }

  protected reach(): number {
    return ASK_REACH - 0.3;
  }

  protected override fare(): number {
    return conscience() | (worst() << 8);
  }

  talk(): void {
    const { host } = this.l;
    host.dialogue("Reimu Hakurei (博麗 霊夢)", "“There is an incident.” She has her stick in her hand already. She does not say what kind, or how she knows, or why it has to be before tea.", [
      { prompt: "I'll come along", answer: "", onSelect: () => this.ask(Crowd.In, this.fare()) },
      { prompt: "How do you know?", answer: "“I have a hunch.” She has never been wrong. She has also never been right the first time, or the second." },
      { prompt: "Who are you going to ask?", answer: "“Everybody. In order of how close they are standing.”" },
    ]);
  }

  // ── What we are told ──

  private line(lines: readonly string[], now: number, ms = 1900): void {
    const e = this.her ? this.l.host.entities().get(this.her) : null;
    if (!e) return;
    this.spokenAt = now;
    e.chatText = lines[Math.floor(now / 900) % lines.length]!;
    e.chatUntil = now + ms;
  }

  protected override acted(what: number, ev: ToyEvent, near: boolean, now: number): void {
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id;
    switch (what) {
      case Do.Busy:
        return host.toast("“Not now,” says Reimu. That is a hunch, too.", 3000);
      case Do.Her: {
        const fresh = this.her !== ev.id;
        this.her = ev.id;
        if (!fresh) return;
        this.found = this.target = null;
        this.tally = 0;
        this.line(SETS_OUT, now, 3200);
        if (near) {
          playSfx("spell");
          this.l.react(ev.x, ev.y, 9, 1, WATCHES, now);
        }
        if (near && !this.aboard) this.l.host.toast("Reimu has a hunch. X, next to her, if you would like to be one of her options.", 5200);
        return;
      }
      case Do.Shot:
        return this.fire(id, near, now);
      case Do.Meets: {
        const fresh = this.target?.id !== id;
        this.target = { id, x: ev.x, y: ev.y, real: ev.tx === 1, at: now };
        if (!fresh) return;
        this.line(MEETS, now, 2300);
        if (near) playSfx("timestop");
        if (id === 0) host.toast("Reimu is standing in front of you, and has decided that it was you. You could run.", 4200);
        return;
      }
      case Do.Lost:
        this.target = null;
        this.line(RUNS, now);
        if (id === 0) host.toast("You have got away. It feels like an admission.", 3600);
        return;
      case Do.Down:
        return this.fell(id, ev, near, now);
      case Do.Found:
        this.target = null;
        this.found = { id, sin: sinOf(ev.tx ?? 0), sum: ev.ty ?? 0, at: now };
        this.line([WAIT], now, 1200);
        if (near) playSfx("timestop");
    }
  }

  private fell(id: number, ev: ToyEvent, near: boolean, now: number): void {
    const { host } = this.l;
    this.target = null;
    this.line(NOT_THEM, now);
    this.burst(ev.x, ev.y, now);
    if (near) playSfx("headbutt");
    const e = id ? host.entities().get(id) : null;
    if (e?.isNpc) {
      e.chatText = WHY[(id + this.tally) % WHY.length]!;
      e.chatUntil = now + 2600;
    }
    if (ev.tx === undefined) this.l.strike(id, 0.35, "hunch");
    if (id !== 0 || host.carried() || host.room() !== "outside" || ev.tx === undefined || ev.ty === undefined) return;
    host.settle();
    host.toast("It was not you. She does not say sorry. She says “next”.", 4600);
    host.transport.throwPlayer(Flight.Toss, host.me.x, host.me.y, ev.tx, ev.ty, host.grid, now, [], "You were in the way of an incident.");
  }

  protected override over(how: number, ev: ToyEvent, mine: boolean, near: boolean, now: number): void {
    const { host } = this.l, f = this.found, n = ev.ty ?? 0;
    this.her = 0;
    this.target = this.found = null;
    if (near && how === Hunch.Solved) {
      playSfx("gong");
      host.shake(mine ? 8 : 5, 420);
      this.burst(ev.x, ev.y, now);
    }
    if (!mine) return;
    host.note("hunch");
    if (how !== Hunch.Solved) return host.toast("There is nobody left to suspect. She goes home and has tea.", 4200);
    const others = n === 0 ? "nobody else" : n === 1 ? "one other person, who had nothing to do with it" : `${n} other people, who had nothing to do with it`;
    host.toast(f?.id === 0 ? `Incident solved. It was you. Also beaten up: ${others}.` : `Incident solved. It was ${host.nameOf(f?.id ?? 0) ?? "one of you"}, who was right beside you the whole time. Also beaten up: ${others}.`, 6800);
  }

  override forget(): void {
    super.forget();
    this.her = 0;
    this.target = this.found = null;
  }

  // ── What we do ──

  override label(): string | null {
    if (this.aboard) return this.found ? null : super.label();
    // Nobody joins in the middle
    return this.running && this.left === 0 ? super.label() : null;
  }

  /** It will not wait. */
  urgent(): boolean {
    return !this.aboard && this.label() !== null;
  }

  private pressedAt = 0;
  override use(now: number): boolean {
    if (!this.aboard) return super.use(now);
    if (now - this.pressedAt < 110) return true;
    this.pressedAt = now;
    this.ask(Crowd.Act);
    return true;
  }

  protected status(): string {
    const n = this.gauge >> TALLY;
    if (this.found) return "…";
    if (this.left === 0) return `Reimu's options: ${this.riders.size} of ${OPTIONS} · She is about to go`;
    const tally = n === 0 ? "" : ` · ${n} down, all innocent`;
    const who = this.target ? (this.target.id === 0 ? "you" : (this.l.host.nameOf(this.target.id) ?? "somebody")) : null;
    return `${who ? `It might be ${who} · X fires` : "On the way to the incident · Lean towards whoever it was"}${tally} · ${Math.max(0, this.left - 12)} of ${HUNCH_SEC} s`;
  }

  override slip(): string | null {
    if (this.aboard) return this.status();
    return this.target?.id === 0 && performance.now() - this.target.at < 6000 ? "Reimu thinks it was you · RUN" : null;
  }

  unit(): Unit | null {
    return this.running ? { name: "incident", text: `${this.gauge >> TALLY} suspects down, cause unknown` } : null;
  }

  hides(id: number): boolean {
    return id === this.her && this.running;
  }

  /** Where number `i` is, on its way round. */
  private seatAt(i: number, now: number): { x: number; y: number; z: number } {
    const a = this.slowed + (i / OPTIONS) * Math.PI * 2, r = 1.75 - this.squeeze * 1.05;
    return { x: this.x + Math.cos(a) * r, y: this.y + Math.sin(a) * r * 0.72, z: this.up(now) + 2 };
  }

  private up(now: number): number {
    return 24 + Math.sin(now * 0.004) * 3;
  }

  adrift(id: number, now: number): { x: number; y: number; z: number } | null {
    if (this.hides(id)) return { x: this.x, y: this.y, z: this.up(now) };
    const r = this.inside(id) ? this.riders.get(id) : null;
    return r ? this.seatAt(r.place, now) : null;
  }

  override tall(id: number): number {
    return this.hides(id) || this.inside(id) ? 26 : 0;
  }

  protected height(): number {
    return 26;
  }

  override tick(now: number, outdoors: boolean): void {
    super.tick(now, outdoors);
    if (!this.running) return;
    this.tally = this.gauge >> TALLY;
    const focus = this.gauge & (FOCUS | FOUND) ? 1 : 0;
    this.squeeze += (focus - this.squeeze) * 0.12;
    this.slowed = now * SLOW;
    const f = this.found;
    if (!f) return;
    const t = now - f.at;
    // It comes to her a little at a time
    const say = (at: number, text: string) => {
      if (t > at && this.spokenAt < f.at + at) this.line([text], now, 1700);
    };
    const who = f.id === 0 ? this.l.host.myName() : (this.l.host.nameOf(f.id) ?? "you");
    say(1200, `${who}. It was YOU.`);
    if (t > 2300) say(2300, f.sin ? `You have been right here the whole time. And there is the matter of ${f.sin}.` : "You have been right here the whole time. And there is NOTHING against you. How suspicious is THAT?");
  }

  // ── Pictures ──

  private amulet: SpriteRef | null = null;
  private orb: SpriteRef | null = null;
  private dot: SpriteRef | null = null;
  private spark: SpriteRef | null = null;
  private balls: SpriteRef[] = [];
  private mark: SpriteRef | null = null;

  private paint(): void {
    if (this.amulet) return;
    this.amulet = this.l.art(7, 12, (box) => {
      box(0, 0, 7, 12, "#c62f35");
      box(1, 1, 5, 10, "#fff6ea");
      box(2, 3, 3, 1, "#c62f35");
      box(3, 3, 1, 6, "#c62f35");
    });
    this.orb = this.l.art(18, 18, (box) => {
      for (let y = 0; y < 18; y++) for (let x = 0; x < 18; x++) {
        const dx = x - 8.5, dy = y - 8.5, d = Math.hypot(dx, dy);
        if (d > 9) continue;
        let red = dx > 0;
        if (Math.hypot(dx, dy + 4) < 4) red = true;
        if (Math.hypot(dx, dy - 4) < 4) red = false;
        if (Math.hypot(dx, dy + 4) < 1.6 || Math.hypot(dx, dy - 4) < 1.6) red = !red;
        box(x, y, 1, 1, d > 7.8 ? "#2a1518" : red ? "#d2373c" : "#fbf4e6");
      }
    });
    this.dot = this.l.art(8, 8, (box) => {
      box(1, 0, 6, 8, "#d63a3a");
      box(0, 1, 8, 6, "#d63a3a");
      box(2, 2, 4, 4, "#ffffff");
    });
    this.spark = this.l.art(7, 7, (box) => {
      box(3, 0, 1, 7, "#fff0b0");
      box(0, 3, 7, 1, "#fff0b0");
      box(2, 2, 3, 3, "#ffffff");
    });
    this.balls = COLOURS.map((c) => this.l.art(22, 22, (box) => {
      for (let y = 0; y < 22; y++) {
        const half = Math.sqrt(Math.max(0, 121 - (y - 10.5) ** 2)), core = Math.sqrt(Math.max(0, 42 - (y - 10.5) ** 2));
        box(11 - half, y, half * 2, 1, c);
        if (core > 0) box(11 - core, y, core * 2, 1, "#ffffff");
      }
    }));
    this.mark = this.l.art(6, 16, (box) => {
      box(0, 0, 6, 11, "#3a1518");
      box(1, 1, 4, 9, "#ff5a4a");
      box(0, 12, 6, 4, "#3a1518");
      box(1, 13, 4, 2, "#ff5a4a");
    });
  }

  private burst(x: number, y: number, now: number): void {
    this.paint();
    const { spark, amulet } = this;
    this.l.addFx(620, now, (u, _s, put) => {
      for (let i = 0; i < 12; i++) {
        const a = i * 0.524, r = u * (1.1 + (i % 3) * 0.4);
        put(i % 3 ? spark! : amulet!, x + Math.cos(a) * r, y, 18 + Math.sin(a) * r * 26, 9, 9, u * 5 + i, 1 - u);
      }
    });
  }

  private aim(): { x: number; y: number; z: number } | null {
    const t = this.target;
    if (!t) return null;
    const p = this.l.where(t.id);
    return p ? { x: p.x, y: p.y, z: p.z + 16 } : { x: t.x, y: t.y, z: 16 };
  }

  private fly(from: { x: number; y: number; z: number }, now: number, bend: number): void {
    this.paint();
    const ref = this.amulet!, to = this.aim() ?? { x: from.x + (this.vx >= 0 ? 6 : -6), y: from.y, z: from.z };
    // Homing: it sets off to the side, and then thinks better of it
    this.l.addFx(300, now, (u, _s, put) => {
      const b = Math.sin(u * Math.PI) * bend;
      put(ref, from.x + (to.x - from.x) * u * u + b * 0.6, from.y + (to.y - from.y) * u * u, from.z + (to.z - from.z) * u * u + b * 22, 7, 12, u * 7, 1);
    });
  }

  private fire(id: number, near: boolean, now: number): void {
    const r = this.riders.get(id);
    if (!r || !near) return;
    this.fly(this.seatAt(r.place, now), now, r.place % 2 ? 1 : -1);
    if (id === 0) playSfx("step");
  }

  protected draw(now: number): void {
    if (!this.running) return;
    this.paint();
    const { x, y } = this, up = this.up(now), found = this.found;
    const focus = Boolean(this.gauge & FOCUS), aim = this.aim();
    const dir = found ? Dir.Down : focus && aim ? (Math.abs(aim.x - x) > Math.abs(aim.y - y) * 0.7 ? (aim.x < x ? Dir.Left : Dir.Right) : aim.y > y ? Dir.Up : Dir.Down) : this.facing();
    const lean = focus || found ? 0 : Math.max(-0.35, Math.min(0.35, this.vx * 0.05));
    // Those at the back first
    const seats = Array.from({ length: OPTIONS }, (_, i) => ({ i, at: this.seatAt(i, now) })).sort((p, q) => q.at.y - p.at.y);
    const taken = new Map([...this.riders].map(([id, r]) => [r.place, { id, r }]));
    let she = false;
    const her = () => {
      she = true;
      const ref = slice(this.l, REIMU, dir, 1);
      if (ref) this.solids.push({ ref, x, y, z: 16 + up, w: 34, h: 34, rot: lean });
    };
    for (const { i, at } of seats) {
      if (!she && at.y < y) her();
      const who = taken.get(i), guilty = found && who?.id === found.id;
      const shake = guilty ? Math.sin(now * 0.05) * 0.05 : 0;
      this.solids.push({ ref: this.orb!, x: at.x, y: at.y + 0.01, z: 16 + at.z, w: who ? 38 : 18, h: who ? 38 : 18, rot: now * 0.004, bare: true, alpha: who ? 0.32 : 1 });
      const ref = who ? slice(this.l, lookSprite(this.l.host.skins, this.look(who.id, who.r)), Dir.Down, 1) : null;
      if (ref) this.solids.push({ ref, x: at.x + shake, y: at.y, z: 16 + at.z, w: 26, h: 26, rot: Math.sin(now * 0.003 + i) * 0.1, bare: true });
      if (guilty) this.seal(at, now);
    }
    if (!she) her();
    if (focus) this.l.board(this.dot!, x, y - 0.1, 13 + up, 8, 8);
    if (aim && focus) {
      this.l.board(this.mark!, aim.x, aim.y, aim.z + 34 + Math.abs(Math.sin(now * 0.01)) * 5, 6, 16);
      if (now - this.lastHers > 170) {
        this.lastHers = now;
        this.fly({ x, y, z: 18 + up }, now, Math.floor(now / 170) % 2 ? 0.5 : -0.5);
      }
    }
  }

  /** Seven colours, all of them coming here. */
  private seal(at: { x: number; y: number; z: number }, now: number): void {
    const t = now - this.found!.at;
    if (t > 900) this.l.board(this.mark!, at.x, at.y, at.z + 48, 6, 16);
    if (t < SEAL_MS) return;
    const u = Math.min(1, (t - SEAL_MS) / (REVEAL_MS - SEAL_MS)), r = 3.6 * (1 - u * u);
    this.balls.forEach((ref, i) => {
      const a = i * 0.898 + t * 0.004, s = 30 + u * 26;
      this.l.board(ref, at.x + Math.cos(a) * r, at.y, at.z + 16 + Math.sin(a) * r * 24, s, s, 0, Math.min(1, u * 5) * 0.85);
    });
  }
}
