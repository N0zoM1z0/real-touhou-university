/** Whoever has come when somebody clapped (`shared/kami.ts`). Everybody sees who it is but one. */
import { ALTAR, ALTAR_REACH, BEAT_MS, CAUGHT_SEC, FRIEND_REACH, God, Kami, MOST, OFF_MS, PROPER, RITE } from "../shared/kami";
import { HALL } from "../shared/shrine";
import type { ToyEvent } from "../shared/toys";
import { type Act, type Kit, Nudge, type Part } from "./parts";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

interface Known {
  name: string;
  /** To everybody else. */
  told: string;
  her: string;
  colour: string;
}
const WHO: Readonly<Record<number, Known>> = {
  [God.Uzume]: { name: "Ame-no-Uzume", told: "The one who danced until the sun came out to see. Do not stand next to them, it is catching.", her: "Clothes stay ON. This is a respectable shrine.", colour: "#ff9ac0" },
  [God.Kanayama]: { name: "Kanayamahiko", told: "Whatever is made of metal is his, and you have small change in your pocket.", her: "Stay exactly like that. Do not move. Let me count.", colour: "#e6c264" },
  [God.Sumiyoshi]: { name: "The three of Sumiyoshi", told: "They have brought the sea. All of it, by the look of the floor.", her: "The TATAMI!", colour: "#5ac8ff" },
  [God.Thunder]: { name: "Ho-no-Ikazuchi", told: "Thunder, in person. Shake hands with somebody else.", her: "Not near the paper. Not near ANY of the paper.", colour: "#ffe45a" },
  [God.Suwako]: { name: "Suwako, just passing", told: "She was in the neighbourhood.", her: "We have a frog already. We have a frog THREE TIMES a week.", colour: "#9adf6a" },
  [God.Shion]: { name: "Shion Yorigami", told: "That was not how one claps. She always comes when it is not done properly. Mind your step.", her: "OUT. Out, out, out. There is nothing here to lose!", colour: "#7f8fb8" },
};
const KERO = ["Kero.", "Ribbit?", "Kero kero.", "I have a craving for flies."];
const ROWING = ["Row!", "Man overboard!", "Is that a whale?", "I can see land. It is an altar."];
const HOME_BY = ["That is better. Who was it?", "It says thank you, and that it was drafty in there.", "Gone. It has left the light on."];

interface In {
  god: God;
  until: number;
}

export class KamiView implements Part {
  readonly room = HALL;
  readonly kinds = ["kami"] as const;
  private readonly up = new Map<number, In>();
  private readonly dancing = new Map<number, number>();
  private readonly nudge = new Nudge();
  private clapAt = 0;
  private claps = 0;
  /** How far we have got with asking it to go, for whom, and when the last bit was. */
  private rite = { of: -1, n: 0, at: 0 };
  private stepAt = 0;
  private n = 0;

  constructor(private readonly kit: Kit) {}

  reset(): void {
    this.up.clear();
    this.dancing.clear();
    this.nudge.stop();
    this.rite.n = this.claps = 0;
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit, { host } = l;
    switch (ev.a) {
      case Kami.In: {
        const until = now + (ev.at ?? 0) * 1000, old = this.up.get(id), god = ev.to as God, who = WHO[god];
        if (!who) return;
        if (old) return void (old.until = until);
        this.up.set(id, { god, until });
        playSfx("spell");
        const at = l.where(id) ?? ev;
        this.beams(at.x, at.y, who.colour, now);
        this.kit.says(this.kit.resident("reimu"), who.her, now, 4200);
        if (id === 0) {
          host.settle();
          host.note("kami");
          return host.toast("Somebody has come in. It would be rude to ask who, and everybody else can see it anyway. Watch their faces.", 6400);
        }
        return host.toast(`${who.name} is in ${host.nameOf(ev.id) ?? "somebody"}, who does not know. ${who.told}`, 6800);
      }
      case Kami.Out: {
        const v = this.up.get(id);
        this.up.delete(id);
        this.rite.n = 0;
        if (![...this.up.values()].some((u) => u.god === God.Uzume)) this.dancing.clear();
        if (!v) return;
        playSfx("gong");
        l.hop(id, now);
        if (ev.to === 2) this.kit.says(this.kit.resident("reimu"), "Go home. Yes, you in there. I have guests at eight.", now, 3600);
        if (id === 0) host.toast(`${ev.to === 1 ? HOME_BY[this.n++ % HOME_BY.length]! : "You are by yourself in here again."} It was ${WHO[v.god]!.name}.`, 6200);
        return;
      }
      case Kami.Caught:
        this.dancing.set(id, now + (ev.at ?? CAUGHT_SEC) * 1000);
        if (id === 0) host.toast("Your feet have heard something. It is catching.", 3600);
        return;
      case Kami.Zap: {
        const v = ev.to === host.myId() ? 0 : (ev.to ?? 0);
        playSfx("headbutt");
        l.hop(id, now);
        l.hop(v, now);
        this.spark(ev.x, ev.y, now);
        if (id === 0) {
          this.nudge.give((ev.tx ?? 0) * 6, (ev.ty ?? 0) * 6, now, 520);
          host.say("BZZT!", 1500);
        } else if (v === 0) this.nudge.give(-(ev.tx ?? 0) * 3.5, -(ev.ty ?? 0) * 3.5, now, 420);
        return;
      }
      case Kami.Trip:
        l.spin(id, now + 600);
        l.hop(id, now);
        if (id !== 0) return;
        playSfx("boing");
        this.nudge.give((ev.tx ?? 0) * 4.5, (ev.ty ?? 0) * 4.5, now, 480);
        host.say("There was nothing THERE!", 1700);
    }
  }

  private god(id: number): God | 0 {
    return this.up.get(id)?.god ?? 0;
  }

  private has(god: God): number | null {
    for (const [id, v] of this.up) if (v.god === god) return id;
    return null;
  }

  /** The sea is there for everybody but the one who has brought it. */
  private get afloat(): boolean {
    return this.up.size > 0 && this.has(God.Sumiyoshi) !== null && this.god(0) !== God.Sumiyoshi;
  }

  private dances(id: number, now: number): boolean {
    return this.god(id) === God.Uzume || now < (this.dancing.get(id) ?? 0);
  }

  private pulled(): number | null {
    const id = this.has(God.Kanayama);
    return id === 0 ? null : id;
  }

  footing(): boolean {
    return this.nudge.on || this.afloat || this.pulled() !== null || (this.up.size > 0 && this.dances(0, performance.now()));
  }

  slick(): boolean {
    return this.afloat;
  }

  pace(): number {
    const g = this.god(0);
    return g === God.Kanayama ? 0.55 : g === God.Suwako ? 0.8 : 1;
  }

  z(id: number, now: number): number {
    if (!this.up.size) return 0;
    const g = this.god(id), at = this.kit.l.where(id);
    if (this.dances(id, now)) return Math.abs(Math.sin(now * 0.009 + id)) * 9;
    if (g === God.Suwako) return Math.max(0, Math.sin(now * 0.0075)) * 20;
    if (this.has(God.Sumiyoshi) !== null && g !== God.Sumiyoshi && at) return 5 + this.wave(at.x, at.y, now);
    return 0;
  }

  private wave(x: number, y: number, now: number): number {
    return Math.sin(now * 0.0021 + x * 0.75) * 4 + Math.sin(now * 0.0013 + y * 1.1) * 2.5;
  }

  tick(now: number, dt: number): void {
    const { l } = this.kit, { host } = l, { me } = host;
    this.nudge.tick(host, now);
    for (const [id, v] of this.up) if (now > v.until + 5000) this.up.delete(id);
    if (this.rite.n && now - this.rite.at > BEAT_MS + OFF_MS) this.rite.n = 0;
    if (this.claps && now - this.clapAt > 1400) this.claps = 0;
    if (!this.up.size) return;
    const to = this.pulled(), at = to === null ? null : l.where(to);
    if (at) {
      const dx = at.x - me.x, dy = at.y - me.y, d = Math.hypot(dx, dy);
      // Close enough to hear it clink
      const by = d > 1.5 ? 9 : d < 1.1 && d > 0.05 ? -12 : 0;
      if (by && d < 9) host.tug((dx / d) * by * dt, (dy / d) * by * dt, false);
    }
    if (now < this.stepAt) return;
    this.stepAt = now + 430;
    if (this.dances(0, now)) {
      this.n++;
      const a = this.n * 2.1;
      host.shove(Math.cos(a) * 1.9, Math.sin(a) * 1.4);
    }
    for (const [id] of [...this.up, ...this.dancing]) if (this.dances(id, now) && this.n % 3 === 0) l.spin(id, now + 400);
    if (Math.floor(now / 430) % 11) return;
    if (this.god(0) === God.Suwako) host.say(KERO[this.n++ % KERO.length]!, 1700);
    else if (this.afloat) l.react(me.x, me.y, 7, 1, ROWING, now);
  }

  private send(a: Kami, to: number): void {
    const { host } = this.kit.l;
    host.send({ k: "kami", x: host.me.x, y: host.me.y, a, to });
  }

  /** Whoever is in need of it: a friend within reach, or ourselves in front of the altar. */
  private patient(): number | null {
    const { l } = this.kit, { me } = l.host;
    if (!this.up.size) return null;
    for (const id of this.up.keys()) {
      const at = id ? l.where(id) : null;
      if (at && Math.hypot(at.x - me.x, at.y - me.y) < FRIEND_REACH) return id;
    }
    return this.up.has(0) && this.front ? 0 : null;
  }

  private get front(): boolean {
    const { me } = this.kit.l.host;
    return Math.hypot(me.x - ALTAR.x, me.y - ALTAR.y) < ALTAR_REACH;
  }

  act(): Act | null {
    const of = this.patient();
    if (of !== null) return { rank: 3, label: RITE[this.rite.of === of ? this.rite.n : 0] === "bow" ? "Bow" : "Clap", run: (now) => this.beat(of, now) };
    return this.front && !this.up.has(0) && this.up.size < MOST ? { rank: 7, label: this.claps ? "And again" : "Clap", run: (now) => this.clap(now) } : null;
  }

  private clap(now: number): void {
    const gap = now - this.clapAt, { host } = this.kit.l;
    this.clapAt = now;
    playSfx("taiko");
    this.puff(host.me.x, host.me.y, now);
    if (!this.claps) return void (this.claps = 1);
    this.claps = 0;
    this.send(Kami.Clap, gap >= PROPER[0] && gap <= PROPER[1] ? 1 : 0);
  }

  private beat(of: number, now: number): void {
    const { l } = this.kit, { host } = l, r = this.rite;
    if (r.of !== of) Object.assign(r, { of, n: 0 });
    if (r.n && Math.abs(now - r.at - BEAT_MS) > OFF_MS) {
      r.n = 0;
      host.say("No. From the beginning.", 1300);
    }
    if (RITE[r.n] === "clap") {
      playSfx("taiko");
      this.puff(host.me.x, host.me.y, now);
    } else {
      playSfx("step");
      host.say("*bows*", 520);
    }
    r.n++;
    r.at = now;
    if (r.n < RITE.length) return;
    r.n = 0;
    this.send(Kami.Home, of || host.myId());
  }

  slip(now: number): string | null {
    const of = this.patient(), mine = this.up.get(0), left = mine ? `${Math.max(0, Math.ceil((mine.until - now) / 1000))} s` : "";
    if (of !== null && this.rite.of === of && this.rite.n) {
      const due = Math.abs(now - this.rite.at - BEAT_MS) < OFF_MS ? " · NOW" : "";
      return `${RITE.map((r, i) => (i < this.rite.n ? "·" : i === this.rite.n ? r.toUpperCase() : r)).join("  ")}${due}`;
    }
    if (mine) return `There is somebody in you · ${left} ${of === 0 ? " · X, five times, evenly, sees them out" : this.kit.resident("reimu") ? " · Ask the others who · Reimu could see them out" : " · Ask the others who"}`;
    if (of !== null) return "Two bows, two claps, one bow, evenly, and it will go home · X";
    return this.afloat ? "This is the sea" : null;
  }

  // ── Pictures ──

  private get ray(): SpriteRef {
    return this.kit.ref("ray", 5, 120, (box) => {
      box(0, 0, 5, 120, "#fff2c0");
      box(2, 0, 1, 120, "#ffffff");
    });
  }

  private get star(): SpriteRef {
    return this.kit.ref("star", 7, 7, (box) => {
      box(3, 0, 1, 7, "#ffe45a");
      box(0, 3, 7, 1, "#ffe45a");
      box(2, 2, 3, 3, "#ffffff");
    });
  }

  private get yen(): SpriteRef {
    return this.kit.ref("yen", 7, 7, (box) => {
      box(1, 0, 5, 7, "#8a6220");
      box(0, 1, 7, 5, "#8a6220");
      box(1, 1, 5, 5, "#f2d274");
      box(3, 3, 1, 1, "#5a3c12");
    });
  }

  private get swell(): SpriteRef {
    return this.kit.ref("swell", 64, 9, (box) => {
      for (let x = 0; x < 64; x++) {
        const y = Math.round(3 + Math.sin((x / 64) * Math.PI * 2) * 2.4);
        box(x, y, 1, 2, "#dff4fd");
        box(x, y + 2, 1, 7 - y, "#3f86c8");
      }
    });
  }

  private get water(): SpriteRef {
    return this.kit.ref("water", 512, 32, (box) => box(0, 0, 512, 32, "#2f78c0"));
  }

  private beams(x: number, y: number, colour: string, now: number): void {
    const { ray, star } = this, tint = this.kit.ref(`tint${colour}`, 30, 5, (box) => box(0, 0, 30, 5, colour));
    this.kit.l.addFx(900, now, (u, _s, put) => {
      for (let i = -2; i <= 2; i++) put(ray, x + i * 0.22, y, 60, 5, 120, i * 0.06, (1 - u) * 0.8);
      put(tint, x, y, 2, 30 + u * 60, 5, 0, 1 - u);
      for (let i = 0; i < 8; i++) put(star, x + Math.cos(i * 0.785) * u * 1.5, y, 14 + Math.sin(i * 0.785) * u * 30, 7, 7, u * 4, 1 - u);
    });
  }

  private puff(x: number, y: number, now: number): void {
    const { star } = this;
    this.kit.l.addFx(260, now, (u, _s, put) => {
      for (const s of [-1, 1]) put(star, x + s * (0.1 + u * 0.4), y - 0.05, 20 + u * 8, 7, 7, 0, 1 - u);
    });
  }

  private spark(x: number, y: number, now: number): void {
    const { star } = this;
    this.kit.l.addFx(420, now, (u, _s, put) => {
      for (let i = 0; i < 10; i++) {
        const a = i * 0.63 + Math.floor(u * 6);
        put(star, x + Math.cos(a) * (0.3 + u), y, 16 + Math.sin(a) * (10 + u * 24), 8, 8, a, 1 - u);
      }
    });
  }

  draw(now: number, solids: Solid[]): void {
    if (!this.up.size) return;
    const { l } = this.kit;
    if (this.afloat) {
      for (let y = 1; y <= 9; y++) {
        const z = 8 + this.wave(8, y, now) * 0.5;
        solids.push({ ref: this.water, x: 8.5, y: y - 0.45, z, w: 512, h: 32, rot: 0, bare: true, alpha: 0.34 });
        for (let i = 0; i < 6; i++) {
          const x = ((i * 2.9 + y * 1.37 + now * 0.00055) % 15) + 1.2;
          solids.push({ ref: this.swell, x, y: y - 0.46, z: 12 + this.wave(x, y, now), w: 64, h: 9, rot: 0, bare: true, alpha: 0.6 });
        }
      }
    }
    for (const [id, v] of this.up) {
      const at = l.where(id);
      if (!at) continue;
      if (v.god === God.Kanayama) {
        // What everybody has on them, and what there was in the box
        const n = Math.min(26, 4 + Math.floor((40_000 - (v.until - now)) / 1100));
        for (let i = 0; i < n; i++) l.board(this.yen, at.x + Math.sin(i * 2.4) * 0.36, at.y - 0.02 + Math.cos(i * 1.3) * 0.02, 5 + ((i * 7) % 27), 7, 7, i);
      }
      if (v.god === God.Thunder) for (let i = 0; i < 6; i++) if ((Math.floor(now / 90) + i * 3) % 5 < 2) l.board(this.star, at.x + Math.sin(now * 0.01 + i * 2) * 0.5, at.y - 0.03, 8 + ((Math.floor(now / 90) * 7 + i * 11) % 30), 11, 11, i);
      // It is written all over them, if one is somebody else
      if (id !== 0) l.words(WHO[v.god]!.name, at.x, at.y, 54 + this.z(id, now));
    }
  }
}
