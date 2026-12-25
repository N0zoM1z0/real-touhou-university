/** The Prismriver Ensemble (`shared/band.ts`): three instruments, three ghosts, and what it does to people. */
import { Band, EARSHOT, ENCORE, SEAT_REACH, SEATS, SHOW_SEC, STAGE, TOP, Tune } from "../shared/band";
import { headingOf } from "../shared/project";
import { Dir } from "../shared/protocol";
import { lookSprite, type ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import type { Outing, OutingLender, Unit } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { five, tone } from "./tones";

const WHO = [
  { name: "Lunasa", sheet: "characters/lunasa.png", thing: "violin", tint: "#e8c65a" },
  { name: "Merlin", sheet: "characters/merlin.png", thing: "trumpet", tint: "#8ab8ff" },
  { name: "Lyrica", sheet: "characters/lyrica.png", thing: "keyboard", tint: "#ff7a6a" },
] as const;
/** People take this long to be got down. */
const SINK_MS = 1800;
const SWAP_MS = 1500;
const BEAT_MS = 460;
const SAID: Record<Tune, readonly string[]> = {
  [Tune.None]: [],
  [Tune.Violin]: ["It is all so far away.", "I had a goldfish once.", "Leave me here. It is a good floor.", "Everything ends. Even lunch."],
  [Tune.Trumpet]: ["I CAN'T STOP!", "HAHAHA! WHY!", "My knees are NOT asking me!", "HIGHER!"],
  [Tune.Keys]: ["Who are you? Who am I?", "I can hear a colour.", "I had different hands this morning.", "That bird does not exist."],
  [Tune.Music]: ["Oh! It is a SONG!", "Encore!", "I know this one!", "Which of them is alive?"],
};

export class BandView implements Outing {
  readonly solids: Solid[] = [];
  private readonly seats: Array<{ id: number; skin: number } | null> = [null, null, null];
  private loud: readonly number[] = [0, 0, 0];
  private tune = Tune.None;
  private tunedAt = 0;
  private heardAt = -Infinity;
  private left = 0;
  private music = 0;
  private spokeAt = 0;
  private pressedAt = 0;
  private readonly playedAt = [0, 0, 0];
  private readonly refs = new Map<string, SpriteRef>();
  private readonly told = new Set<string>();

  constructor(private readonly l: OutingLender) {}

  private get on_(): boolean {
    return performance.now() - this.heardAt < 3500;
  }

  private ref(key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let r = this.refs.get(key);
    if (!r) this.refs.set(key, (r = this.l.art(w, h, draw)));
    return r;
  }

  private once(key: string, text: string, ms: number): void {
    if (this.told.has(key)) return;
    this.told.add(key);
    this.l.host.toast(text, ms);
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const id = ev.id === host.myId() ? 0 : ev.id, i = ev.to ?? 0;
    const near = this.hears(0);
    switch (ev.a) {
      case Band.Take: {
        if (!this.on_ && near) playSfx("classbell");
        this.heardAt = now;
        const was = this.seats[i];
        this.seats[i] = ev.id ? { id, skin: ev.skin } : null;
        if (id === 0 && ev.id && was?.id !== 0) {
          playSfx("catch");
          host.settle();
          host.toast(`${WHO[i]!.name} has let you have the ${WHO[i]!.thing}. X is a note, and the way you lean is which. Louder than both of the others, and the audience is yours. As loud as the others, and it is music.`, 8200);
        }
        break;
      }
      case Band.Note: {
        const seat = ev.tx ?? 0;
        this.playedAt[seat] = now;
        if (near) this.sound(seat, i, now);
        break;
      }
      case Band.Mood: {
        this.heardAt = now;
        this.loud = ev.list ?? this.loud;
        this.left = ev.at ?? 0;
        this.music = ev.tx ?? 0;
        if (i !== this.tune) {
          this.tune = i as Tune;
          this.tunedAt = now;
          if (near) this.changed(now);
        }
        break;
      }
      case Band.Over: {
        const mine = this.seats.some((s) => s?.id === 0);
        this.seats.fill(null);
        this.heardAt = -Infinity;
        this.tune = Tune.None;
        if (!near && !mine) break;
        const n = ev.tx ?? 0;
        if (mine) host.note("encore");
        if (n >= ENCORE) {
          this.l.celebrate();
          host.fireworks(STAGE.x, STAGE.y, 3);
        }
        host.toast(n >= ENCORE ? `${n} seconds of music. They want another. The sisters say that this has never happened, and that they are dead.` : n > 4 ? `${n} seconds of music, and the rest was feelings.` : "Not one bar of music. Everybody felt a great deal.", 5600);
        break;
      }
    }
  }

  private changed(now: number): void {
    if (this.tune === Tune.Music) playSfx("taiko");
    this.l.react(STAGE.x, STAGE.y - 3, EARSHOT, 3, SAID[this.tune].length ? SAID[this.tune] : ["…Oh."], now);
    if (this.seats.some((s) => s?.id === 0)) return;
    if (this.tune === Tune.Violin) this.once("v", "The violin has everybody. It is all so sad, and the ground is so near.", 3600);
    else if (this.tune === Tune.Trumpet) this.once("t", "The trumpet has everybody. Your feet have not asked you.", 3600);
    else if (this.tune === Tune.Keys) this.once("k", "What Lyrica plays is not there. Neither, in a way, are you.", 3600);
  }

  private sound(seat: number, n: number, now: number): void {
    if (seat === 0) tone(five(n, 220), five(n, 220) * 0.995, 0.7, 0.05, "sawtooth");
    else if (seat === 1) tone(five(n, 392) * 0.97, five(n, 392), 0.22, 0.05, "square");
    else for (const [k, gain] of [[0, 0.09], [0.16, 0.045], [0.32, 0.02]] as const) tone(five(n, 523), five(n, 523), 0.3, gain, "sine", k);
    const glyph = this.notes(seat), at = SEATS[seat]!;
    this.l.addFx(1500, now, (u, _s, put) => put(glyph, at.x + Math.sin(u * 5 + n) * 0.35 + (n - 4.5) * 0.05, at.y, 34 + u * 46, 9, 12, Math.sin(u * 6 + n) * 0.3, 1 - u * u));
  }

  private notes(seat: number): SpriteRef {
    return this.ref(`note${seat}`, 9, 12, (box) => {
      box(3, 0, 2, 9, "#1c1420");
      box(4, 0, 5, 3, "#1c1420");
      box(0, 7, 5, 5, "#1c1420");
      box(1, 8, 3, 3, WHO[seat]!.tint);
      box(5, 1, 3, 1, WHO[seat]!.tint);
    });
  }

  forget(): void {
    this.seats.fill(null);
    this.heardAt = -Infinity;
    this.tune = Tune.None;
  }

  // ── What we do ──

  private get mine(): number {
    return this.seats.findIndex((s) => s?.id === 0);
  }

  /** Listening: near enough, and not playing. */
  private hears(id: number): boolean {
    const { host } = this.l;
    const at = id === 0 ? host.me : host.entities().get(id);
    return Boolean(at) && host.room() === "outside" && Math.hypot(at!.x - STAGE.x, at!.y - STAGE.y) < EARSHOT;
  }

  private moved(id: number): boolean {
    return this.on_ && this.hears(id) && !this.seats.some((s) => s?.id === id) && (id !== 0 || !this.l.host.carried());
  }

  private get seat(): number {
    const { me } = this.l.host;
    return SEATS.findIndex((s, i) => !this.seats[i] && Math.hypot(s.x - me.x, s.y - me.y) < SEAT_REACH - 0.1);
  }

  label(): string | null {
    const i = this.mine;
    if (i >= 0) return i === 0 ? "Bow" : i === 1 ? "Blow" : "Press";
    return this.l.host.free() && this.seat >= 0 ? `Play the ${WHO[this.seat]!.thing}` : null;
  }

  urgent(): boolean {
    return this.mine >= 0;
  }

  use(now: number): boolean {
    const { host } = this.l;
    if (!this.label()) return false;
    if (now - this.pressedAt < 115) return true;
    this.pressedAt = now;
    if (this.mine < 0) host.send({ k: "band", x: host.me.x, y: host.me.y, a: Band.Take, to: this.seat });
    else {
      const i = host.intent(), lean = headingOf(i.x, i.y);
      // Straight on, it goes up and down by itself
      host.send({ k: "band", x: host.me.x, y: host.me.y, a: Band.Note, to: lean ? lean : [0, 2, 4, 2, 5, 4, 2, 1][Math.floor(now / 240) % 8]! });
    }
    return true;
  }

  drop(): boolean {
    const { host } = this.l;
    if (this.mine < 0) return false;
    host.send({ k: "band", x: host.me.x, y: host.me.y, a: Band.Leave });
    return true;
  }

  slip(): string | null {
    const i = this.mine;
    if (i < 0) return this.on_ && this.hears(0) && this.tune ? ["", "Down", "UP", "Somebody else", "Music"][this.tune]! + ` · ${this.left} of ${SHOW_SEC} s` : null;
    const top = Math.max(...this.loud), me = this.loud[i]!;
    const how = this.tune === Tune.Music ? "MUSIC. Keep it there" : this.tune === i + 1 ? "They are yours" : this.tune ? `${WHO[this.tune - 1]!.name}'s ${WHO[this.tune - 1]!.thing} has them` : me < top - 8 ? "Louder" : "Nearly";
    return `${how} · ${Math.round(this.music)} s of music · ${this.left} s to go · Shift+X gives it back`;
  }

  holds(): boolean {
    return this.mine >= 0;
  }

  occupied(): boolean {
    return this.mine >= 0;
  }

  gait(): number {
    if (!this.moved(0)) return 1;
    return this.tune === Tune.Violin ? 0.3 : this.tune === Tune.Trumpet ? 1.5 : 1;
  }

  /** Flat on their backs. Whoever has somewhere to go can still go there, slowly. */
  private down(id: number, now: number): boolean {
    if (this.tune !== Tune.Violin || now - this.tunedAt < SINK_MS + (Math.abs(id) % 5) * 260 || !this.moved(id)) return false;
    return id === 0 ? !this.l.host.me.moving : !this.l.host.entities().get(id)?.moving;
  }

  inside(id: number): boolean {
    return this.down(id, performance.now());
  }

  z(id: number, now: number): number {
    if (!this.moved(id)) return 0;
    const up = Math.min(1, (now - this.tunedAt) / 1500);
    if (this.tune === Tune.Trumpet) return Math.abs(Math.sin(now * 0.0075 + Math.abs(id) * 1.7)) * (8 + 26 * up);
    // All of them at once
    return this.tune === Tune.Music ? Math.max(0, Math.sin((now / BEAT_MS) * Math.PI)) * 9 : 0;
  }

  turns(id: number, now: number): Dir | null {
    if (this.tune === Tune.Trumpet && this.moved(id)) return [Dir.Down, Dir.Left, Dir.Up, Dir.Right][(Math.floor(now / 210) + Math.abs(id)) % 4]!;
    return this.tune === Tune.Music && id !== 0 && this.moved(id) ? Dir.Up : null;
  }

  wears(id: number): number | null {
    if (this.tune !== Tune.Keys || !this.moved(id)) return null;
    const now = performance.now(), n = this.l.host.skins.length;
    return (Math.abs(id) * 7 + Math.floor((now - this.tunedAt) / SWAP_MS) * 5 + 3) % Math.min(29, n);
  }

  unit(): Unit | null {
    return this.on_ ? { name: "ensemble", text: `${["tuning", "in tears", "airborne", "not themselves", "in time"][this.tune]}, ${this.left} s left` } : null;
  }

  tick(now: number): void {
    if (!this.on_ && this.seats.some(Boolean)) this.seats.fill(null);
    if (!this.on_ || !this.tune || now < this.spokeAt + 4500 || !this.hears(0)) return;
    this.spokeAt = now;
    this.l.react(STAGE.x, STAGE.y - 3, EARSHOT, 1, SAID[this.tune], now);
  }

  // ── Pictures ──

  private add(ref: SpriteRef, x: number, y: number, z: number, w: number, h: number, more: Partial<Solid> = {}): void {
    this.solids.push({ ref, x, y, z, w, h, rot: 0, bare: true, ...more });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l, { me } = host;
    if (host.room() !== "outside" || Math.abs(me.x - STAGE.x) > 28 || Math.abs(me.y - STAGE.y) > 22) return;
    this.boards();
    WHO.forEach((w, i) => this.sister(w.sheet, i, now));
    if (this.on_ && this.tune === Tune.Violin) this.weepers(now);
  }

  private boards(): void {
    this.add(this.ref("boards", 176, 62, (box) => {
      box(0, 0, 176, 62, "#3a2418");
      for (let y = 2, r = 0; y < 50; y += 8, r++) for (let x = r % 2 ? -22 : 2; x < 174; x += 48) box(Math.max(2, x), y, Math.min(174, x + 46) - Math.max(2, x), 7, (x + y) % 3 ? "#a8744a" : "#b98458");
      box(2, 50, 172, 10, "#6b4128");
      for (let x = 6; x < 168; x += 14) box(x, 52, 6, 6, "#8a5636");
      box(2, 49, 172, 1, "#e0b07a");
    }), STAGE.x, STAGE.y - 0.7, 0, 176, 62, { flat: true });
    // A crescent over the middle of it, on two poles
    for (const s of [-1, 1]) this.add(this.ref("post", 5, 84, (box) => {
      box(0, 0, 5, 84, "#33201a");
      box(1, 0, 2, 84, "#c48a54");
    }), STAGE.x + s * 2.65, STAGE.y + 0.25, 42, 5, 84);
    this.add(this.ref("banner", 171, 26, (box) => {
      for (let x = 0; x < 171; x++) {
        const y = Math.round(Math.sin((x / 171) * Math.PI) * 7), c = Math.floor(x / 19) % 3;
        box(x, y, 1, 14, ["#2c2836", "#f0c0d4", "#b02a30"][c]!);
        if (x % 19 > 3 && x % 19 < 15) box(x, y + 14, 1, Math.round(6 - Math.abs((x % 19) - 9)), ["#2c2836", "#f0c0d4", "#b02a30"][c]!);
        box(x, y, 1, 1, "#fff4e0");
      }
    }), STAGE.x, STAGE.y + 0.24, 76, 171, 26);
  }

  private thing(i: number): SpriteRef {
    if (i === 0) return this.ref("violin", 26, 13, (box) => {
      for (const [x, r] of [[6, 6], [13, 5]] as const) for (let y = -r; y <= r; y++) box(x - Math.sqrt(r * r - y * y), 6 + y, 2 * Math.sqrt(r * r - y * y), 1, Math.abs(y) === r ? "#4a1c0c" : "#b4602a");
      box(4, 5, 21, 3, "#2a1408");
      box(8, 4, 2, 5, "#ffd9a0");
      box(23, 4, 3, 5, "#4a1c0c");
    });
    if (i === 1) return this.ref("trumpet", 28, 13, (box) => {
      box(3, 4, 19, 3, "#8a5a12");
      box(3, 4, 19, 1, "#ffe08a");
      box(9, 6, 9, 5, "#8a5a12");
      box(11, 7, 5, 2, "#ffe9a8");
      for (const x of [10, 13, 16]) box(x, 1, 2, 4, "#fff6d8");
      for (let k = 0; k < 6; k++) box(21 + k, 5 - k, 1, 2 + k * 2, k === 5 ? "#8a5a12" : "#f0b93a");
      box(0, 4, 3, 3, "#fff6d8");
    });
    return this.ref("keys", 38, 13, (box) => {
      box(0, 0, 38, 13, "#1c1420");
      box(1, 1, 36, 3, "#c0303a");
      for (let x = 2; x < 36; x += 4) {
        box(x, 5, 3, 7, "#fffaf0");
        if (x % 12) box(x + 2, 5, 2, 4, "#1c1420");
      }
      box(3, 2, 4, 1, "#ffe08a");
    });
  }

  private sister(sheet: string, i: number, now: number): void {
    const s = SEATS[i]!, taken = this.seats[i], on = this.on_;
    const hit = Math.max(0, 1 - (now - this.playedAt[i]!) / 160), bob = Math.sin(now * 0.0022 + i * 2.1) * 3;
    const loud = on ? this.loud[i]! / TOP : 0;
    // Whoever has lent it out watches from behind, with her arms folded
    const back = taken ? 0.75 : 0, x = s.x + (taken ? 0.55 : 0), y = s.y + 0.55 + back, z = 24 + bob + (taken ? 10 : 0) + hit * 3;
    const who = slice(this.l, sheet, Dir.Down, 1);
    if (who) this.add(who, x, y, z, 32, 32, { alpha: taken ? 0.6 : 0.88 });
    const at = taken ? this.l.where(taken.id) : null, ox = i === 0 ? 0.1 : i === 1 ? 0.12 : 0;
    const tx = (at?.x ?? s.x) + ox, ty = (at?.y ?? s.y + 0.5) - 0.03, tz = (at ? at.z + (i === 2 ? 11 : 15) : z - (i === 2 ? 6 : 2)) + hit * 2;
    const ref = this.thing(i), rot = i === 0 ? -0.5 + hit * 0.12 : i === 1 ? 0.12 - loud * 0.5 : 0;
    this.add(ref, tx, ty, tz, (i === 0 ? 26 : i === 1 ? 28 : 38) * (1 + hit * 0.12), 13 * (1 + hit * 0.12), { rot });
    if (i === 0) this.add(this.ref("bow", 26, 2, (box) => {
      box(0, 0, 26, 1, "#6b3a22");
      box(1, 1, 24, 1, "#fff6e8");
    }), tx + Math.sin(now * 0.012) * 0.2 * (hit > 0 ? 1 : 0.1), ty - 0.005, tz + 2, 26, 2, { rot: 0.7 });
    // How loud, as a row of lamps along the front
    for (let k = 0; k < 5; k++) this.add(this.ref(loud * 5 > k + 0.3 ? `lamp${i}` : "lamp", 6, 6, (box) => {
      const c = loud * 5 > k + 0.3 ? WHO[i]!.tint : "#4a3a34";
      box(1, 0, 4, 6, "#1c1420");
      box(0, 1, 6, 4, "#1c1420");
      box(1, 1, 4, 4, c);
      box(1, 1, 2, 1, "#ffffff");
    }), s.x + (k - 2) * 0.26, STAGE.y - 1.55, 3, 6, 6);
  }

  /** On the floor, all of them, looking at the sky. */
  private weepers(now: number): void {
    const { host } = this.l, tear = this.ref("tear", 3, 4, (box) => box(0, 0, 3, 4, "#8fd4ff"));
    for (const e of [{ id: 0, x: host.me.x, y: host.me.y, skinIdx: host.mySkin() }, ...host.entities().values()]) {
      if (!this.down(e.id, now)) continue;
      const side = Math.abs(e.id) % 2 ? 1 : -1, ref = slice(this.l, lookSprite(host.skins, e.skinIdx), Dir.Down, 1);
      if (ref) this.add(ref, e.x, e.y, 9, 32, 32, { rot: (side * Math.PI) / 2 });
      for (let i = 0; i < 2; i++) {
        const v = (now * 0.0013 + i * 0.5 + Math.abs(e.id) * 0.13) % 1;
        this.l.board(tear, e.x + side * (0.22 + v * 0.35), e.y - 0.05, 13 + Math.sin(v * Math.PI) * 9 - v * 8, 3, 4, 0, 1 - v);
      }
    }
  }
}
