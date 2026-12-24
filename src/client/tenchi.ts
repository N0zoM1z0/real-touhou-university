/** Seija, her table, and which way is up (`shared/tenchi.ts`). */
import { hash } from "../shared/field";
import { Dir } from "../shared/protocol";
import { HEAVES, SAT_SEC, TABLE_REACH, Turn, TURN_SEC, WARN_SEC } from "../shared/tenchi";
import { Flight, lookSprite, type ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";
import { SkyFall } from "./tenchi_sky";

const SEIJA = "characters/seija.png";
/** An arm's length. Houses have eaves. */
const ARM = 2.5;
const EAVES = 4.4;
const SWING = 7;
/** To find out what is going on, and take hold of something. */
const GRACE_MS = 1700;
const NEW_MS = 7000;
const SLIP_MS = 2800;
const DROP_MS = 1150;
const NAMES: Record<string, string> = {
  stone_lantern: "a stone lantern", paper_lantern_post: "a lantern post", cedar_tree: "a cedar", sakura_tree: "a cherry tree", autumn_maple: "a maple", bamboo_low: "some bamboo", bamboo_thin: "one bamboo", bamboo_cluster: "some bamboo", bamboo_grove: "some bamboo",
  touhou_bus_stop: "the bus stop", wooden_bench: "a bench", torii_gate: "a torii", stone_jizo_statue: "a jizo, who does not mind", tea_parasol_set: "a parasol", mushroom_grove: "a mushroom", notice_board: "the notice board", donation_box: "the donation box. It is empty",
  kappa_cable_tower: "a cable tower", onbashira_pillar: "a pillar of Kanako's", flower_sunflower_patch: "a sunflower", outside_vending: "a vending machine", hisoutensoku_statue: "one very large foot",
};
const BEFORE = ["What a nice, flat campus.", "Nothing is going to happen.", "You can trust me.", "Everything is so well arranged here. It is disgusting.", "Do NOT hold on to anything."];
const DURING = ["Now the weak are on top!", "This is the right way up. It always was.", "I hate it. It is perfect.", "Thank you! I mean: go away!", "Get your hands off my table."];
const AFTER = ["Down again. How ordinary.", "I wanted you to do that.", "I have had a terrible time. Thank you.", "Next time I shall turn it over TWICE."];
const WALKERS = ["Everybody here can fly. Did nobody tell you?", "Is something the matter?", "The floor is lower than usual.", "My tea has gone up.", "Is this for a class?", "Do not look down. I mean up."];
const FALLERS = ["I can fly. I forgot.", "Is this your first time?", "I was asleep a moment ago.", "Which way is the campus?", "I left the stove on.", "Mind your head. Mind mine, too.", "Does one get credits for this?"];
const LANDED = ["It is raining me.", "I remember now. I can fly.", "Ten out of ten.", "That was the ground. I know it well.", "Whose hat is this?"];
/** What else comes down. */
const JUNK = ["donation_box", "kogasa_umbrella", "wooden_bench", "terakoya_desk", "stone_jizo_statue", "paper_lantern_post", "witch_cauldron", "tea_parasol_set"];

interface Other {
  skin: number;
  x: number;
  y: number;
  at: number;
  drift: number;
}

interface Drop {
  skin: number;
  x: number;
  y: number;
  /** When it is on the ground. */
  at: number;
  junk: string;
  done: boolean;
}

const pick = (lines: readonly string[]): string => lines[Math.floor(Math.random() * lines.length)]!;

export class TenchiView implements Outing {
  readonly solids: Solid[] = [];
  private table: { x: number; y: number; at: number; heaves: number; heaveAt: number } | null = null;
  /** Server clock. */
  private over = 0;
  private gone: { x: number; y: number; at: number } | null = null;
  private mode: "feet" | "hold" | "sky" | "rain" = "feet";
  private readonly hung = new Map<number, Other>();
  private readonly fell = new Map<number, Other>();
  private readonly drops = new Map<number, Drop>();
  private sky: SkyFall | null = null;
  private line = { text: "", until: 0, next: 0 };
  private looseAt = 0;
  private modeAt = 0;
  private slipAt = 0;
  private heldAt = 0;
  private heldTo = "";
  private pressAt = 0;
  private driftAt = 0;
  private bareHands = false;
  private spoke = 0;
  private belted = false;
  private readonly pics = new Map<string, SpriteRef>();

  constructor(private readonly l: OutingLender) {}

  private far(x: number, y: number): number {
    const { host } = this.l;
    return host.room() === "outside" ? Math.hypot(x - host.me.x, y - host.me.y) : Infinity;
  }

  private send(a: Turn, tx?: number): void {
    const { host } = this.l;
    host.send({ k: "turn", x: host.me.x, y: host.me.y, a, tx });
  }

  private say(lines: readonly string[], now: number): void {
    this.line = { text: pick(lines), until: now + 3400, next: now + 6500 + Math.random() * 4000 };
  }

  // ── What we are told ──

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l, clock = host.clockSec(now), mine = ev.id === host.myId();
    switch (ev.a) {
      case Turn.Set:
        this.table = { x: ev.x, y: ev.y, at: ev.at ?? clock, heaves: 0, heaveAt: -Infinity };
        this.over = 0;
        this.say(BEFORE, now);
        if (clock - this.table.at > 3 || host.room() !== "outside") break;
        playSfx("gong");
        host.toast("Seija has put a small table down, with the whole campus on it. She has both hands under the edge. Hold on to something.", 7600);
        break;
      case Turn.Flip:
        this.flip(ev.at ?? clock, clock, now);
        break;
      case Turn.Hold:
        if (!mine) {
          this.fell.delete(ev.id);
          this.hung.set(ev.id, { skin: ev.skin, x: ev.x, y: ev.y, at: now, drift: 0 });
        }
        break;
      case Turn.Fall:
        if (mine) break;
        this.hung.delete(ev.id);
        if (this.over && ev.to !== -1) this.fell.set(ev.id, { skin: ev.skin, x: ev.x, y: ev.y, at: now, drift: ((ev.id * 0.618) % 1 - 0.5) * 1.6 });
        else this.fell.delete(ev.id);
        break;
      case Turn.Drift: {
        const o = this.fell.get(ev.id);
        if (o) o.drift = ev.tx ?? 0;
        break;
      }
      case Turn.Heave:
        if (!this.table) break;
        this.table.heaves = ev.to ?? 0;
        this.table.heaveAt = now;
        if (this.far(ev.x, ev.y) < 14) playSfx("step");
        break;
      case Turn.Right:
        this.right(ev.to ?? 0, now);
        break;
      case Turn.Rain:
        this.fell.delete(ev.id);
        this.drops.set(ev.id, { skin: ev.skin, x: ev.tx ?? ev.x, y: ev.ty ?? ev.y, at: now + (ev.to ?? 2000), junk: "", done: false });
        break;
    }
  }

  private flip(at: number, clock: number, now: number): void {
    const { host } = this.l, fresh = clock - at < 3;
    this.over = at;
    this.belted = false;
    this.looseAt = now + (fresh ? GRACE_MS : NEW_MS);
    if (this.mode === "hold") this.grip(now, false);
    this.say(DURING, now);
    host.tip(true);
    if (fresh) {
      playSfx("mecha");
      host.shake(9, 700);
      this.l.jolt();
    }
    if (host.room() !== "outside") host.toast("Down is up. Indoors there is a ceiling, and you are standing on it. Do not go out.", 5200);
    else if (!fresh) host.toast("You have come at a bad moment. The campus is upside down. Hold on to something, quickly.", 5200);
    else host.toast(this.mode === "hold" ? "Down is up! So are your arrow keys. Swing with them." : "Down is up!", this.mode === "hold" ? 4200 : 1800);
  }

  private right(by: number, now: number): void {
    const { host } = this.l, was = this.mode, held = now - this.heldAt, table = this.table;
    if (!table) return;
    this.gone = { x: table.x, y: table.y, at: now };
    this.table = null;
    this.over = 0;
    this.hung.clear();
    this.say(AFTER, now);
    host.tip(false);
    playSfx("mecha");
    for (const [id, o] of this.fell) if (id > 0 && !this.drops.has(id) && !host.entities().get(id)?.isNpc) this.drops.set(id, { skin: o.skin, x: o.x, y: o.y, at: now + 3000, junk: "", done: false });
    this.fell.clear();
    if (was === "sky") {
      this.mode = "rain";
      this.modeAt = now;
      this.sky?.back(now);
    } else {
      this.mode = "feet";
      if (was === "hold") this.l.float(0, 500, 18);
    }
    if (host.room() !== "outside") return;
    this.shower(now + (was === "sky" ? 1700 : 500));
    if (by === host.myId()) {
      host.note("righted");
      this.l.celebrate();
      host.toast("You have put the campus back on its feet. It is about to rain people.", 5600);
      return;
    }
    const who = by ? (host.nameOf(by) ?? "Somebody") : "";
    host.toast(who ? `${who} has put the table back. It is about to rain people.` : "She has got tired of it. Down is down again, and it is about to rain people.", 5200);
    if (was === "hold" && held > 40_000) {
      host.note("hung");
      this.l.celebrate();
    }
  }

  /** Things, all round us. */
  private shower(from: number): void {
    const { me } = this.l.host;
    for (let i = 0; i < 14; i++) {
      const x = me.x + (Math.random() - 0.5) * 20, y = me.y + (Math.random() - 0.5) * 12;
      if (this.l.host.isFree(Math.round(x), Math.round(y))) this.drops.set(-1000 - i, { skin: 0, x, y, at: from + DROP_MS + Math.random() * 3600, junk: JUNK[i % JUNK.length]!, done: false });
    }
  }

  forget(): void {
    if (this.over) this.l.host.tip(false);
    this.sky?.end();
    this.sky = this.table = this.gone = null;
    this.over = 0;
    this.mode = "feet";
    for (const m of [this.hung, this.fell, this.drops]) m.clear();
  }

  // ── Holding on ──

  /** What there is to hold on to from here, and where it is. */
  private hold(x: number, y: number): { x: number; y: number; name: string } | null {
    const { table } = this;
    let best: { x: number; y: number; name: string } | null = null, near = Infinity;
    const see = (tx: number, ty: number, name: string, arm: number) => {
      const d = Math.hypot(tx - x, ty - y);
      if (d > arm || d / arm > near) return;
      near = d / arm;
      best = { x: tx, y: ty, name };
    };
    for (const t of this.l.host.things()) {
      if (t.kind !== "prop" && t.kind !== "building") continue;
      see(t.x, t.y, NAMES[t.sprite?.split("/").pop()?.replace(".png", "") ?? ""] ?? (t.kind === "building" ? "the edge of a roof" : "it"), t.kind === "building" ? EAVES : ARM);
    }
    if (table) see(table.x, table.y, "the table itself", TABLE_REACH);
    return best;
  }

  private atTable(): boolean {
    return this.table !== null && this.far(this.table.x, this.table.y) < TABLE_REACH - 0.1;
  }

  /** A fresh grip. Bare ground gives way sooner, and she kicks at fingers. */
  private grip(now: number, bare: boolean): void {
    this.bareHands = bare;
    this.slipAt = now + (bare ? 1500 : this.atTable() ? 4200 : 6500) + Math.random() * (bare ? 500 : 2800);
  }

  private take(now: number): void {
    const { host } = this.l, h = this.hold(host.me.x, host.me.y);
    if (!h) return;
    host.settle();
    this.mode = "hold";
    this.heldAt = this.modeAt = now;
    this.heldTo = h.name;
    this.grip(now, false);
    this.send(Turn.Hold);
    playSfx("catch");
    host.toast(this.over ? `You are holding on to ${h.name}.` : `You are holding on to ${h.name}. People are looking.`, 3200);
  }

  /** Hand over hand, to the next thing that way, or along the grass. */
  private swing(now: number): void {
    const { host } = this.l, { me } = host, way = host.intent(), size = Math.hypot(way.x, way.y);
    if (!size || now - this.modeAt < 420) return;
    const ux = way.x / size, uy = way.y / size;
    let to: { x: number; y: number } | null = null, best = Infinity;
    const aim = (tx: number, ty: number, arm: number, worth = 1) => {
      const d = Math.hypot(tx - me.x, ty - me.y), along = ((tx - me.x) * ux + (ty - me.y) * uy) / d;
      const cost = d / along ** 2 / worth;
      if (d < 1.2 || d > SWING + arm || along < (worth > 1 ? 0.6 : 0.72) || cost > best) return;
      // Beside it, on our side if there is room
      for (let i = 0; i < 24; i++) {
        const a = Math.atan2(me.y - ty, me.x - tx) + ((i % 12 + 1) >> 1) * 0.55 * (i & 1 ? 1 : -1), r = i < 12 ? 1.2 : arm - 0.4;
        const p = { x: Math.round(tx + Math.cos(a) * r), y: Math.round(ty + Math.sin(a) * r) };
        if (Math.hypot(p.x - tx, p.y - ty) > arm || !host.isFree(p.x, p.y) || (p.x - me.x) * ux + (p.y - me.y) * uy < 0.9) continue;
        best = cost;
        to = p;
        return;
      }
    };
    for (const t of host.things()) if ((t.kind === "prop" || t.kind === "building") && Math.abs(t.x - me.x) < 12 && Math.abs(t.y - me.y) < 12) aim(t.x, t.y, t.kind === "building" ? EAVES : ARM);
    // Where everybody wants to get to
    if (this.table && !this.atTable()) aim(this.table.x, this.table.y, TABLE_REACH - 0.3, 3);
    let bare = false;
    if (!to) {
      const p = { x: Math.round(me.x + ux * 1.6), y: Math.round(me.y + uy * 1.6) };
      if (!host.isFree(p.x, p.y)) return;
      to = p;
      bare = this.hold(p.x, p.y) === null;
    }
    const p: { x: number; y: number } = to;
    this.modeAt = now;
    host.transport.throwPlayer(Flight.Leap, me.x, me.y, p.x, p.y, host.grid, now, [], bare ? "Grass. It will not hold for long." : "Got it.");
    this.heldTo = bare ? "some grass" : (this.hold(p.x, p.y)?.name ?? "it");
    this.grip(now + 700, bare);
    window.setTimeout(() => {
      if (this.mode === "hold") this.send(Turn.Hold);
    }, 800);
  }

  // ── Not holding on ──

  private fall(now: number, why: string): void {
    const { host } = this.l;
    host.settle();
    this.mode = "sky";
    this.modeAt = now;
    this.send(Turn.Fall);
    playSfx("catapult");
    host.note("fell");
    host.toast(why, 3600);
    this.sky = new SkyFall({
      me: () => this.l.sprite(lookSprite(host.skins, host.mySkin())),
      fellows: () => [...this.fell].map(([id, o]) => ({ id, name: host.nameOf(id) || (host.skins[o.skin]?.name ?? ""), ref: this.l.sprite(lookSprite(host.skins, o.skin)), x: o.drift, at: o.at, line: host.entities().get(id)?.isNpc ? FALLERS[Math.floor(hash(id, 8) * FALLERS.length)]! : "" })),
      sprite: (path) => this.l.sprite(path),
      intent: () => host.intent(),
      tile: (x, y) => host.tileCode(x, y),
      land: () => host.land(),
      said: (id, at) => {
        const who = id ? host.entities().get(id) : host.me;
        return who && at < who.chatUntil ? who.chatText : "";
      },
      caught: () => playSfx("coin"),
    }, now, Math.floor(now));
  }

  /** Out of the sky, a little to one side of where we went into it. */
  private down(now: number): void {
    const { host } = this.l, { me } = host, sky = this.sky!;
    const x = Math.round(me.x + sky.x * 7);
    if (Math.abs(sky.x) > 0.15) host.elsewhere(x, me.y);
    sky.end();
    this.drops.set(0, { skin: host.mySkin(), x: me.x, y: me.y, at: now + DROP_MS, junk: "", done: false });
  }

  private landed(id: number, d: Drop, now: number): void {
    const { host } = this.l;
    d.done = true;
    if (this.far(d.x, d.y) < 13) playSfx("land");
    if (id === 0) {
      const n = this.sky?.total ?? 0;
      this.sky = null;
      this.mode = "feet";
      host.shake(8, 340);
      this.l.strike(0, 0.4, "the ground");
      host.toast(n ? `You are back, and so ${n === 1 ? "is the thing" : `are the ${n} things`} you caught. ${n === 1 ? "It has" : "They have"} gone home by ${n === 1 ? "itself" : "themselves"}.` : "You are back. The ground is where you left it.", 5200);
      return;
    }
    if (d.junk) return;
    this.l.strike(id, 0.5, "the ground");
    const e = host.entities().get(id);
    if (!e?.isNpc) return;
    e.chatText = pick(LANDED);
    e.chatUntil = now + 3400;
  }

  // ── Us ──

  inside(id: number): boolean {
    if (id === 0) return this.mode === "sky" || this.mode === "rain" || (this.mode === "hold" && this.over > 0);
    return (this.over > 0 && this.hung.has(id)) || this.fell.has(id) || this.drops.get(id)?.done === false;
  }

  hides(id: number): boolean {
    return this.fell.has(id) || this.drops.get(id)?.done === false;
  }

  holds(): boolean {
    return this.inside(0);
  }

  occupied(): boolean {
    return this.inside(0) || this.table !== null;
  }

  tall(id: number): number {
    return this.over && (id === 0 ? this.mode === "hold" : this.hung.has(id)) ? 6 : 0;
  }

  urgent(): boolean {
    return this.inside(0) || (this.table !== null && this.label() !== null);
  }

  label(): string | null {
    const { host } = this.l, now = performance.now();
    if (this.mode === "sky") return "Flap";
    if (this.mode === "rain" || !this.table) return null;
    if (this.mode === "hold") {
      if (!this.over) return null;
      if (now > this.slipAt && !host.transport.isActive()) return "Get a grip";
      return this.atTable() && host.clockSec(now) - this.over > SAT_SEC ? "Turn it back" : "Hold tight";
    }
    return host.room() === "outside" && !host.carried() && this.hold(host.me.x, host.me.y) ? "Hold on" : null;
  }

  use(now: number): boolean {
    const what = this.label();
    if (!what) return false;
    if (now - this.pressAt < (what === "Hold on" ? 300 : 245)) return true;
    this.pressAt = now;
    if (what === "Hold on") this.take(now);
    else if (what === "Flap") this.sky?.flap();
    else if (what === "Turn it back") this.send(Turn.Heave);
    else if (what === "Get a grip") {
      this.grip(now, this.bareHands);
      playSfx("catch");
    }
    return true;
  }

  drop(): boolean {
    if (this.mode !== "hold") return false;
    if (this.over) this.fall(performance.now(), "You have let go. On purpose. Well.");
    else this.letGo();
    return true;
  }

  private letGo(): void {
    this.mode = "feet";
    this.send(Turn.Fall);
  }

  slip(now: number): string | null {
    const { table: t } = this, { host } = this.l;
    if (!t || (host.room() !== "outside" && !this.over)) return null;
    const clock = host.clockSec(now);
    if (!this.over) return `${this.mode === "hold" ? "Holding on" : "Hold on to something"}: ${Math.max(0, Math.ceil(WARN_SEC - (clock - t.at)))}`;
    const left = Math.max(0, Math.ceil(TURN_SEC - (clock - this.over)));
    if (this.mode === "sky") return `Falling: ${left}. Things caught: ${this.sky?.total ?? 0}`;
    if (this.mode !== "hold") return `Upside down: ${left}`;
    if (now > this.slipAt) return "Your fingers are slipping!";
    if (!this.atTable()) return `${left}. Holding ${this.heldTo.split(".")[0]}. Table: ${Math.round(this.far(t.x, t.y))} steps, hand over hand`;
    return clock - this.over > SAT_SEC ? `${left}. The table is up by ${Math.round((t.heaves / HEAVES) * 100)}%` : `${left}. She is still sitting on it`;
  }

  // ── All the time ──

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l, clock = host.clockSec(now);
    if (this.gone && now - this.gone.at > 5200) this.gone = null;
    if (now > this.line.next && (this.table || this.gone)) this.say(this.over ? DURING : this.table ? BEFORE : AFTER, now);
    for (const [id, d] of this.drops) {
      if (!d.done && now >= d.at) this.landed(id, d, now);
      if (now > d.at + 900) this.drops.delete(id);
    }
    if (this.mode === "sky" && this.sky) {
      this.sky.frame(now);
      if (now - this.driftAt > 400) {
        this.driftAt = now;
        this.send(Turn.Drift, this.sky.x);
      }
    } else if (this.mode === "rain" && this.sky && !this.drops.has(0)) {
      this.sky.frame(now);
      if (now - this.modeAt > 1500) this.down(now);
    }
    // It was the last we heard of it
    if (this.table && clock - (this.over || this.table.at) > TURN_SEC + 12) return this.right(0, now);
    if (!this.over) {
      if (this.mode === "hold" && !this.hold(host.me.x, host.me.y)) this.letGo();
      return;
    }
    if (outdoors && now - this.spoke > 2600) {
      this.spoke = now;
      this.l.react(host.me.x, host.me.y, 12, 1, WALKERS, now);
    }
    if (this.mode === "hold") {
      if (host.transport.isActive()) return;
      if (now > this.slipAt + SLIP_MS) return this.fall(now, this.bareHands ? "The grass came with you." : "Your fingers have let go. They are sorry.");
      return this.swing(now);
    }
    if (this.mode !== "feet") return;
    if (!outdoors) this.looseAt = now + GRACE_MS;
    else if (host.carried()) {
      this.looseAt = now + GRACE_MS;
      if (!this.belted && host.onBus() >= 0) host.toast("The bus has seat belts. Nobody had ever wondered why.", 4200);
      this.belted = true;
    } else if (now > this.looseAt) this.fall(now, "There was nothing in your hands.");
  }

  // ── Pictures ──

  private pic(name: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let p = this.pics.get(name);
    if (!p) this.pics.set(name, (p = this.l.art(w, h, draw)));
    return p;
  }

  /** Round and low, with the campus on it. */
  private tableTop(): SpriteRef {
    return this.pic("table", 46, 26, (box) => {
      for (const x of [6, 35]) {
        box(x, 13, 5, 12, "#3b2114");
        box(x + 1, 13, 2, 11, "#6b3d22");
      }
      box(4, 3, 38, 12, "#3b2114");
      box(1, 5, 44, 8, "#3b2114");
      box(5, 4, 36, 9, "#a8683a");
      box(2, 6, 42, 5, "#a8683a");
      box(4, 12, 38, 2, "#7a4526");
      // Lawns, a lake, a shrine and a clock tower, very small
      box(8, 4, 30, 7, "#5da34e");
      box(18, 6, 11, 4, "#4a94cf");
      box(11, 2, 5, 4, "#c8323e");
      box(12, 5, 3, 2, "#f7efdc");
      box(31, 0, 3, 7, "#8a1c2c");
      box(31, 1, 3, 2, "#f7efdc");
      box(21, 3, 4, 3, "#7e5432");
    });
  }

  /** That way. */
  private hand(): SpriteRef {
    return this.pic("hand", 22, 14, (box) => {
      for (let i = 0; i < 7; i++) box(13 + i, i, 1, 14 - i * 2, "#c81e3a");
      box(1, 4, 13, 6, "#c81e3a");
      box(3, 6, 12, 2, "#ffe9e0");
    });
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside") return;
    const { me } = host, at = this.table ?? this.gone, shut = this.gone && !this.table;
    if (at && this.far(at.x, at.y) < 30) this.seija(at, Boolean(shut), now);
    const t = this.table;
    if (t && this.over && this.mode === "hold" && !this.atTable() && Math.floor(now / 400) % 3) {
      const a = Math.atan2(t.y - me.y, t.x - me.x);
      this.solids.push({ ref: this.hand(), x: me.x + Math.cos(a) * 1.5, y: me.y + Math.sin(a) * 1.5, z: 4, w: 22, h: 14, rot: -a, bare: true });
    }
    // Their hands are where their feet were
    if (this.over && this.mode === "hold" && !host.transport.isActive()) {
      const loose = now > this.slipAt ? 0.3 : 0.1;
      this.l.standing(lookSprite(host.skins, host.mySkin()), me.x, me.y, 2, Dir.Down, 1, now > this.slipAt, Math.PI + Math.sin(now * (loose > 0.2 ? 0.02 : 0.003)) * loose);
    }
    if (this.over) for (const [id, o] of this.hung) {
      const e = host.entities().get(id);
      if (e && this.far(e.x, e.y) < 26) this.l.standing(lookSprite(host.skins, o.skin), e.x, e.y, 2, Dir.Down, 1, false, Math.PI + Math.sin(now * 0.003 + id) * 0.1);
    }
    for (const o of this.fell.values()) this.lifting(o.skin, o.x, o.y, now - o.at);
    if (this.mode === "sky") this.lifting(host.mySkin(), me.x, me.y, now - this.modeAt);
    for (const d of this.drops.values()) this.falling(d, now);
  }

  private lifting(skin: number, x: number, y: number, ms: number): void {
    const z = (ms / 1000) ** 2 * 420;
    if (z < 900 && this.far(x, y) < 26) this.l.standing(lookSprite(this.l.host.skins, skin), x, y, z, Dir.Down, 1, true, Math.PI * Math.min(1, ms / 500) + ms * 0.0012);
  }

  private falling(d: Drop, now: number): void {
    const left = d.at - now;
    if (left > DROP_MS || this.far(d.x, d.y) > 24) return;
    const u = Math.max(0, left / DROP_MS), z = u * 760, over = left < 0 ? -left / 900 : 0;
    if (d.junk) {
      const ref = this.l.sprite(`touhou/props/${d.junk}.png`);
      if (!ref) return;
      // Things bounce, once, and are then found to have been in their places all along
      const k = 38 / ref.h, hop = over ? Math.sin(Math.min(1, over) * Math.PI) * 20 : 0;
      this.solids.push({ ref, x: d.x, y: d.y, z: z + 19 + hop, w: ref.w * k, h: 38, rot: u * 5 + over * 2, bare: over > 0.6, alpha: 1 - over });
    } else if (!d.done) this.l.standing(lookSprite(this.l.host.skins, d.skin), d.x, d.y, z, Dir.Down, 1, true, u * 7);
  }

  private seija(at: { x: number; y: number }, shut: boolean, now: number): void {
    const t = this.table, clock = this.l.host.clockSec(now), up = this.over > 0;
    const ready = t && !up ? Math.max(0, (clock - t.at) / WARN_SEC) : 0, heave = t ? t.heaves / HEAVES : 0;
    const shake = ready > 0.75 || (t && now - t.heaveAt < 160) ? Math.sin(now * 0.06) * 0.06 : 0;
    this.solids.push({ ref: this.tableTop(), x: at.x, y: at.y, z: 13, w: 46, h: 26, rot: (up ? Math.PI * (1 - heave) : 0) + shake });
    if (shut && this.gone && now - this.gone.at > 4300) return;
    // She is the only one who is the right way up
    const sits = up && clock - this.over < SAT_SEC, x = at.x + (sits ? 0 : 1.05), hop = now < this.line.until ? Math.abs(Math.sin(now * 0.011)) * 3 : 0;
    this.l.standing(SEIJA, x, at.y + (sits ? -0.02 : 0.1), (sits ? 22 : 0) + hop, sits || up ? Dir.Down : Dir.Left, 1, false, up ? Math.PI : 0);
    if (now < this.line.until) this.l.words(this.line.text, x, at.y, sits ? 60 : 42);
  }
}
