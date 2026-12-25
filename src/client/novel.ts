/** Whoever is pointed at confesses (`shared/novel.ts`): the lamp, the body, the cliff by the sea. */
import { CAST, caseOf, CONFESS_MS, DARK_MS, DESK, DESK_REACH, HOURS as CLOCKS, Novel, POINT_REACH, TRIES } from "../shared/novel";
import { hash } from "../shared/field";
import { Dir } from "../shared/protocol";
import { CLASSROOM } from "../shared/terakoya";
import type { ToyEvent } from "../shared/toys";
import { slice } from "./crowd";
import { mood } from "./interiorart/mood";
import { AKYUU, COUNT_NAME, GUESTS, HOURS, how, INNOCENT, last, MOTIVES, WEAPONS, when } from "./novel_lines";
import type { Act, Kit, Part } from "./parts";
import { playSfx } from "./sfx";
import { wording, wordSize } from "./shade";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** The lamp comes on again, but it is evening now. */
const EVENING = 0.34;

export class NovelView implements Part {
  readonly room = CLASSROOM;
  readonly kinds = ["novel"] as const;
  private is: "shut" | "dark" | "open" = "shut";
  private seed = 0;
  private body = { id: -1, x: 0, y: 0 };
  private suspects: number[] = [];
  private wrong = 0;
  private until = 0;
  private readonly heard = new Set<number>();
  private readonly gone = new Set<number>();
  private accused: { i: number; at: number } | null = null;
  private pressedAt = 0;
  private gloom = 0;
  private dark = 0;

  constructor(private readonly kit: Kit, private readonly otherwise: () => boolean) {}

  reset(): void {
    this.shut();
    this.gloom = mood.gloom = 0;
  }

  private shut(): void {
    this.is = "shut";
    this.suspects = [];
    this.accused = null;
    this.heard.clear();
    this.gone.clear();
    this.body.id = -1;
  }

  get playing(): boolean {
    return this.is !== "shut";
  }

  private own(id: number): number {
    return id === this.kit.l.host.myId() ? 0 : id;
  }

  /** The four who came for the weekend. */
  private guest(n: number): (typeof GUESTS)[number] {
    const all = GUESTS.map((_, i) => i).sort((p, q) => hash(this.seed, 200 + p) - hash(this.seed, 200 + q));
    return GUESTS[all[n]!]!;
  }

  private nameOf(i: number): string {
    const { host } = this.kit.l, id = this.suspects[i] ?? -1;
    return id < 0 ? this.guest(-1 - id).name : (this.own(id) === 0 ? host.myName() : host.nameOf(id)) || "somebody";
  }

  private at(i: number): { x: number; y: number } | null {
    const id = this.suspects[i];
    return id === undefined ? null : id < 0 ? CAST[-1 - id]! : this.kit.l.where(this.own(id));
  }

  private get case(): ReturnType<typeof caseOf> {
    return caseOf(this.seed, this.suspects.length);
  }

  private get akyuu(): ReturnType<Kit["resident"]> {
    return this.kit.resident("akyuu");
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit, { host } = l, to = ev.to ?? 0;
    switch (ev.a) {
      case Novel.Dark:
        this.shut();
        this.is = "dark";
        this.dark = now;
        this.gloom = 1;
        playSfx("timestop");
        this.kit.says(this.akyuu, AKYUU[Math.floor(now / 1000) % AKYUU.length]!, now, DARK_MS);
        return host.toast("“The Mystery of the Hieda House”, by Agatha Chris Q. Chapter one. The lamp goes out.", 3600);
      case Novel.Body: {
        const fresh = this.is !== "open";
        this.is = "open";
        this.seed = to;
        this.wrong = ev.tx ?? 0;
        this.until = now + (ev.at ?? 0) * 1000;
        this.suspects = [...(ev.list ?? [])];
        this.body = { id: ev.id ? id : -2, x: ev.x, y: ev.y };
        this.gloom = EVENING;
        if (!fresh || now - this.dark > DARK_MS + 2500) return;
        playSfx("gong");
        host.shake(6, 300);
        if (id === 0 && ev.id) {
          host.settle();
          return host.toast("It was you. You have been murdered, and may lie there and listen. X, if you have had enough of it.", 6000);
        }
        return host.toast(`Somebody has murdered ${ev.id ? (host.nameOf(ev.id) ?? "somebody") : COUNT_NAME}! There is something lying next to them, and their watch has stopped. Point at people (X). They will confess. All of them will.`, 5600);
      }
      case Novel.Point:
        this.accused = { i: to, at: now - (ev.at ?? 0) * 1000 };
        this.heard.add(to);
        if (!ev.id) return;
        playSfx("taiko");
        l.hop(this.own(this.suspects[to] ?? 0), now);
        if (id === 0) host.note("confessed");
        else if (this.own(this.suspects[to] ?? -1) === 0) host.toast("You have been pointed at. You confess. One does.", 3600);
        return;
      case Novel.Arrest: {
        const who = this.nameOf(to);
        this.gone.add(to);
        this.accused = null;
        playSfx(ev.tx ? "schoolbell" : "headbutt");
        this.leaves(to, now);
        if (ev.tx) return;
        this.wrong++;
        return host.toast(`${who} goes quietly. ${INNOCENT[to % INNOCENT.length]!} ${this.wrong < TRIES ? "One more like that, and the readers will want their money back." : ""}`, 5200);
      }
      case Novel.Over:
        return this.over(to, ev.tx ?? 0);
    }
  }

  private over(end: number, culprit: number): void {
    const { host } = this.kit.l, was = this.is, { truth } = this.case;
    if (was === "shut") return;
    const who = this.suspects.length ? this.nameOf(culprit) : "nobody";
    this.gloom = 0;
    this.shut();
    if (end === 1) return host.toast(last(who, WEAPONS[truth.weapon]!, HOURS[truth.hour]!), 9000);
    playSfx("land");
    host.toast(end === 2 ? `Twice wrong. The detective is asked to leave the book. It was ${who}, who had said so.`
      : end === 4 ? "The body has got up, and would like some tea. It is hard to go on from there."
        : "Nobody was ever caught. Akyuu calls it literature.", 6400);
  }

  tick(now: number, dt: number): void {
    mood.gloom += (this.gloom - mood.gloom) * (1 - Math.exp(-dt * (this.is === "dark" ? 14 : 5)));
    if (this.accused && now - this.accused.at > CONFESS_MS) this.accused = null;
    // Told to nobody in particular, and nobody came
    if (this.is === "open" && now > this.until + 4000) {
      this.gloom = 0;
      this.shut();
    }
  }

  private send(a: Novel, to = 0): void {
    const { host } = this.kit.l;
    host.send({ k: "novel", x: host.me.x, y: host.me.y, a, to });
  }

  private nearest(): number {
    const { me } = this.kit.l.host;
    let best = -1, least = POINT_REACH;
    this.suspects.forEach((id, i) => {
      const p = this.gone.has(i) || this.own(id) === 0 ? null : this.at(i), d = p ? Math.hypot(p.x - me.x, p.y - me.y) : Infinity;
      if (d < least) [best, least] = [i, d];
    });
    return best;
  }

  act(): Act | null {
    const { me } = this.kit.l.host;
    const press = (a: Novel, to?: number) => (now: number) => {
      if (now - this.pressedAt < 450) return;
      this.pressedAt = now;
      this.send(a, to);
    };
    if (this.is === "shut") return !this.otherwise() && Math.hypot(DESK.x - me.x, DESK.y - me.y) < DESK_REACH ? { rank: 6, label: "Read the manuscript", run: press(Novel.Dark) } : null;
    if (this.is === "dark") return null;
    if (this.body.id === 0) return { rank: 1, label: "Get up", run: press(Novel.Up) };
    const i = this.nearest();
    if (i < 0) return null;
    const busy = this.accused !== null;
    if (!this.heard.has(i)) return busy ? null : { rank: 2, label: `Point at ${this.nameOf(i)}`, run: press(Novel.Point, i) };
    // Let them finish
    return this.accused?.i === i ? null : { rank: 2, label: `Arrest ${this.nameOf(i)}`, run: press(Novel.Arrest, i) };
  }

  /** Why, with what, and when. */
  private saying(now: number): string | null {
    const a = this.accused, s = a ? this.case.said[a.i] : null;
    if (!a || !s) return null;
    const third = Math.floor(((now - a.at) / CONFESS_MS) * 3);
    return third <= 0 ? MOTIVES[s.motive]! : third === 1 ? how(WEAPONS[s.weapon]!) : when(HOURS[s.hour]!);
  }

  /** There is a cliff behind them. */
  look(): number {
    return this.accused ? 52 : 0;
  }

  slip(now: number): string | null {
    if (this.is !== "open") return null;
    const speech = this.saying(now);
    if (speech) return `${this.nameOf(this.accused!.i)}: “${speech}”`;
    const { truth, said } = this.case, found = `Found: ${WEAPONS[truth.weapon]!}, and a watch that stopped at ${HOURS[truth.hour]!}`;
    if (this.body.id === 0) return "You are dead. It is quite restful";
    const i = this.nearest(), s = i >= 0 && this.heard.has(i) && this.accused?.i !== i ? said[i] : null;
    if (s) return `${found} · ${this.nameOf(i)} says: ${WEAPONS[s.weapon]!}, at ${HOURS[s.hour]!}`;
    return `${found} · ${this.heard.size} of ${this.suspects.length} have confessed · ${Math.max(0, Math.ceil((this.until - now) / 1000))} s`;
  }

  holds(): boolean {
    return this.is === "open" && (this.body.id === 0 || (this.accused !== null && this.own(this.suspects[this.accused.i] ?? -1) === 0));
  }

  hides(id: number): boolean {
    return this.is === "open" && id === this.body.id;
  }

  // ── Pictures ──

  /** Off to one side, between two people who are not drawn. */
  private leaves(i: number, now: number): void {
    const id = this.suspects[i] ?? 0, { l } = this.kit;
    if (id >= 0) return void l.hop(this.own(id), now);
    const p = CAST[-1 - id]!, ref = slice(l, this.guest(-1 - id).sheet, Dir.Down, 1), { cuffs } = this;
    if (ref) l.addFx(1900, now, (u, _s, put) => {
      const y = p.y - u * 7.5, a = u > 0.8 ? (1 - u) * 5 : 1, z = 16 + Math.abs(Math.sin(u * 22)) * 3;
      put(ref, p.x, y, z, 32, 32, 0, a);
      put(cuffs, p.x, y - 0.02, z - 6, 14, 7, 0, a);
    });
  }

  private get cuffs(): SpriteRef {
    return this.kit.ref("cuffs", 14, 7, (box) => {
      for (const x of [0, 8]) {
        box(x, 0, 6, 7, "#3a3f4c");
        box(x + 1, 1, 4, 5, "#c9d0dc");
        box(x + 2, 2, 2, 3, "#3a3f4c");
      }
      box(5, 3, 4, 1, "#c9d0dc");
    });
  }

  private get chalk(): SpriteRef {
    return this.kit.ref("chalk", 62, 46, (box) => {
      const c = "#fbf7ea";
      // Somebody drew round them in a hurry
      for (const [x, y, w, h] of [[6, 14, 2, 14], [8, 12, 10, 2], [8, 28, 10, 2], [18, 4, 2, 10], [20, 2, 6, 2], [26, 4, 2, 10], [28, 13, 18, 2], [18, 28, 2, 10], [20, 38, 6, 2], [26, 28, 2, 10], [28, 27, 14, 2], [46, 10, 10, 2], [56, 12, 2, 5], [46, 17, 10, 2], [42, 29, 2, 6], [44, 35, 12, 2], [56, 30, 2, 5], [46, 28, 10, 2]] as const) box(x, y, w, h, c);
    });
  }

  /** Made of straw, and dressed for dinner. */
  private get count(): SpriteRef {
    return this.kit.ref("count", 32, 32, (box) => {
      box(9, 1, 14, 13, "#3a2a14");
      box(10, 2, 12, 11, "#dcb765");
      box(10, 2, 12, 2, "#2a2230");
      for (const x of [12, 18]) {
        box(x, 7, 3, 1, "#3a2a14");
        box(x + 1, 6, 1, 3, "#3a2a14");
      }
      box(13, 10, 6, 1, "#3a2a14");
      box(8, 14, 16, 13, "#17131c");
      box(14, 14, 4, 9, "#ffffff");
      box(13, 15, 6, 2, "#b32234");
      box(4, 15, 5, 4, "#17131c");
      box(23, 15, 5, 4, "#17131c");
      box(1, 15, 3, 4, "#dcb765");
      box(28, 15, 3, 4, "#dcb765");
      box(10, 27, 4, 5, "#17131c");
      box(18, 27, 4, 5, "#17131c");
    });
  }

  private get watch(): SpriteRef {
    return this.kit.ref(`watch${this.case.truth.hour % CLOCKS}`, 13, 15, (box) => {
      box(5, 0, 3, 3, "#6b4d12");
      box(1, 3, 11, 12, "#6b4d12");
      box(0, 5, 13, 8, "#6b4d12");
      box(1, 5, 11, 8, "#e8c45e");
      box(3, 5, 7, 8, "#fffaf0");
      box(6, 6, 1, 3, "#2a2230");
      box(6, 8, 3, 1, "#2a2230");
      box(4, 11, 3, 1, "#c33");
    });
  }

  private weapon(i: number): SpriteRef {
    return this.kit.ref(`weapon${i}`, 28, 18, (box) => {
      const o = "#241a22";
      if (i === 0) {
        box(3, 5, 18, 9, o); box(20, 3, 6, 13, o); box(4, 6, 16, 7, "#6d9fc4"); box(4, 10, 16, 3, "#dcecf4"); box(21, 4, 4, 11, "#4f7fa6"); box(6, 7, 2, 2, "#fff"); box(10, 5, 1, 4, "#355f82"); box(14, 5, 1, 4, "#355f82"); box(1, 1, 2, 2, "#dff4fd"); box(17, 1, 2, 2, "#dff4fd");
      } else if (i === 1) {
        box(6, 4, 16, 12, o); box(1, 6, 6, 4, o); box(21, 5, 6, 8, o); box(11, 1, 6, 4, o); box(7, 5, 14, 10, "#4f8f78"); box(8, 6, 5, 3, "#8fd0b6"); box(2, 7, 5, 2, "#4f8f78"); box(23, 7, 2, 4, "#e6d6ae"); box(12, 2, 4, 2, "#8fd0b6");
      } else if (i === 2) {
        box(0, 7, 28, 6, o); box(1, 8, 13, 4, "#f7f7ea"); box(12, 8, 8, 4, "#9fd08a"); box(19, 5, 8, 4, "#3f8f4f"); box(19, 10, 8, 4, "#4fa55f"); box(1, 8, 2, 4, "#d8c9a0");
      } else if (i === 3) {
        box(5, 4, 18, 12, o); box(3, 14, 22, 4, o); box(6, 7, 16, 8, "#f3cf6a"); box(6, 4, 16, 4, "#7a3f1c"); box(9, 5, 5, 1, "#c98a4f"); box(4, 15, 20, 2, "#fff");
      } else if (i === 4) {
        box(0, 3, 28, 5, o); box(3, 7, 22, 10, o); box(1, 4, 26, 3, "#f3dc8c"); box(4, 8, 20, 8, "#cfa445"); box(6, 9, 5, 6, "#ecc865");
      } else if (i === 5) {
        box(6, 0, 16, 18, o); box(4, 5, 20, 12, o); box(7, 1, 14, 16, "#c9302c"); box(5, 6, 18, 10, "#c9302c"); box(9, 4, 10, 7, "#f7e3c8"); box(10, 6, 2, 2, o); box(16, 6, 2, 2, "#fff"); box(11, 13, 6, 2, "#e6bf5a");
      } else if (i === 6) {
        box(1, 5, 26, 9, o); box(2, 6, 24, 7, "#e9e4d6"); for (let x = 5; x < 24; x += 3) box(x, 7, 1, 5, "#8d8778"); box(2, 6, 3, 7, "#c9c2b0");
      } else {
        box(2, 6, 24, 9, o); box(3, 7, 22, 7, "#d98a9c"); box(3, 7, 11, 4, "#f2c0cb"); box(17, 9, 7, 3, "#8f4f60"); box(6, 8, 2, 2, "#fff");
      }
    });
  }

  /** It is let down on two strings wherever anybody confesses. */
  private get cliff(): SpriteRef {
    return this.kit.ref("cliff", 128, 84, (box) => {
      box(0, 0, 128, 84, "#2b1a12");
      for (let y = 0; y < 44; y++) box(3, 3 + y, 122, 1, ["#3b4668", "#5a5578", "#8a6276", "#c47a62", "#eaa35c", "#f8cf82"][Math.min(5, Math.floor(y / 7.4))]!);
      box(82, 33, 20, 14, "#fff0b0");
      box(86, 29, 12, 18, "#fff0b0");
      box(3, 47, 122, 34, "#2e5578");
      for (let i = 0; i < 26; i++) box(4 + ((i * 47) % 114), 49 + ((i * 13) % 30), 5 + (i % 4) * 2, 1, i % 3 ? "#5f8fb4" : "#f8cf82");
      // The cliff, and what the sea does to it
      for (let y = 0; y < 48; y++) box(3, 33 + y, 40 - y * 0.35 + Math.sin(y * 0.9) * 3, 1, y < 4 ? "#6f8a4c" : y % 6 < 2 ? "#4c4038" : "#62544a");
      for (const [x, y, w] of [[36, 72, 14], [32, 76, 22], [44, 68, 6]] as const) box(x, y, w, 3, "#eef6fa");
      for (const x of [60, 68, 104]) {
        box(x, 18 + (x % 5), 4, 1, "#2b2433");
        box(x + 4, 17 + (x % 5), 1, 1, "#2b2433");
        box(x + 5, 18 + (x % 5), 4, 1, "#2b2433");
      }
      box(0, 0, 128, 4, "#7a4a2a");
      box(0, 80, 128, 4, "#7a4a2a");
    });
  }

  private get lamp(): SpriteRef {
    return this.kit.ref("lamp", 64, 110, (box) => {
      for (let y = 0; y < 110; y += 2) {
        const w = 12 + (y / 110) * 52;
        box(32 - w / 2, y, w, 2, `rgba(255,240,190,${(0.08 + (y / 110) * 0.14).toFixed(3)})`);
      }
    });
  }

  draw(now: number, solids: Solid[]): void {
    if (this.is !== "open") return;
    const { l } = this.kit, { truth, said } = this.case, b = this.body, x = b.x, y = b.y;
    solids.push({ ref: this.chalk, x, y, z: 0, w: 62, h: 46, rot: 0, flat: true, bare: true });
    const who = b.id < 0 ? this.count : slice(l, this.kit.sheet(b.id), Dir.Down, 1);
    if (who) solids.push({ ref: who, x, y, z: 9, w: 32, h: 32, rot: -Math.PI / 2, bare: true });
    solids.push({ ref: this.weapon(truth.weapon), x: x + 1.35, y: y - 0.25, z: 8, w: 28, h: 18, rot: 0.12 });
    solids.push({ ref: this.watch, x: x - 1.3, y: y - 0.45, z: 6, w: 13, h: 15, rot: -0.4 });
    this.suspects.forEach((id, i) => {
      if (id >= 0 || this.gone.has(i)) return;
      const p = CAST[-1 - id]!, g = this.guest(-1 - id), on = this.accused?.i === i, ref = slice(l, g.sheet, Dir.Down, 1);
      if (ref) solids.push({ ref, x: p.x, y: p.y, z: (on ? 12 : 16) + (on ? Math.abs(Math.sin(now * 0.02)) : 0), w: 32, h: on ? 25 : 32, rot: on ? Math.sin(now * 0.02) * 0.03 : 0 });
      const plate = wording(g.name, false), size = wordSize(plate);
      if (!on) l.board(plate, p.x, p.y, 42, size.w, size.h);
    });
    const a = this.accused, p = a ? this.at(a.i) : null, s = a ? said[a.i] : null;
    if (!a || !p || !s) return;
    const age = now - a.at, drop = Math.min(1, age / 420, (CONFESS_MS - age) / 420), bounce = age < 700 ? Math.abs(Math.sin(age * 0.012)) * (1 - age / 700) * 8 : 0;
    solids.push({ ref: this.cliff, x: p.x, y: p.y + 0.45, z: 42 + (1 - drop) * 150 + bounce, w: 128, h: 84, rot: 0, bare: true });
    l.board(this.lamp, p.x, p.y - 0.01, 55, 64, 110, 0, drop);
    l.words(this.saying(now)!, p.x, p.y - 0.05, 46);
  }
}
