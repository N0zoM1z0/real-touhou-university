/** The scroll that would not stop (`shared/scroll.ts`), and whoever is in it by now. */
import { Crowd, SCROLL_ID } from "../shared/carrier";
import { Dir } from "../shared/protocol";
import { along, Did, LONG, onPaper, Phase, readGauge, WAY } from "../shared/scroll";
import { Flight, type ToyEvent } from "../shared/toys";
import { CrowdView, slice } from "./crowd";
import type { OutingLender, Unit } from "./outings";
import { ACROSS, piece, PIECE } from "./scroll_art";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

const ASIDE = ["It has its own idea of time!", "That was HISTORY!", "Whose is that?!", "Not the bridge!", "Akyuu! It is out again!", "I think I am in it."];
const IN = ["Mmmf.", "I was looking at that!", "This is the part with me in it.", "Left. No, your left.", "It smells of 1173."];

export class ScrollView extends CrowdView {
  protected readonly enter = "Wind it up";
  protected readonly key = "Wriggle";
  protected readonly intro = "Somebody is winding it up again, and you were standing on it. Now you are in it. Shift+X wriggles out.";
  protected override readonly glides = false;
  private s = 0;
  private phase = Phase.Out;
  private roll = 0;
  private at = 0;

  constructor(l: OutingLender) {
    super(l, "scroll", SCROLL_ID, WAY[0]);
  }

  protected reach(): number {
    return 2.2;
  }

  protected height(): number {
    return 26;
  }

  override on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    // Said twice: to the hall, by whoever let go, and to everybody else by nobody
    if (ev.a === Crowd.Act && ev.to === Did.Loose && ev.id) {
      if (host.room() === "outside") return;
      playSfx("transit");
      if (ev.id === host.myId()) host.note("scroll");
      return host.toast(`${ev.id === host.myId() ? "It slips out of your hands" : "Somebody has dropped the Long One. It goes"}, over the step, and down the street. It does not seem to be stopping. Go and look.`, 6000);
    }
    super.on(ev, now);
  }

  protected acted(what: number, ev: ToyEvent, near: boolean, now: number): void {
    const { host } = this.l, id = ev.id === host.myId() ? 0 : ev.id;
    if (what === Did.Loose) {
      this.s = 0;
      if (host.room() !== "outside" || Math.hypot(host.me.x - ev.x, host.me.y - ev.y) > 34) return;
      playSfx("transit");
      return host.toast("A picture scroll has got out of the Hieda house. It is a good deal longer than the street.", 5200);
    }
    if (what === Did.Wind) {
      if (near) playSfx("taiko");
      if (id === 0 && ev.id) {
        host.note("scroll");
        host.toast("You roll. It comes. So does everybody who is standing on it.", 4200);
      }
      return;
    }
    if (what !== Did.Bump) return;
    this.l.hop(id, now);
    if (near) playSfx("headbutt");
    const e = id ? host.entities().get(id) : null;
    if (e?.isNpc) {
      e.chatText = ASIDE[(e.id + Math.floor(now / 1000)) % ASIDE.length]!;
      e.chatUntil = now + 2600;
    }
    if (id === 0 && host.free()) {
      const to = host.grid.findNearestWalkable(Math.round(host.me.x + (ev.tx ?? 0) * 3), Math.round(host.me.y + (ev.ty ?? 0) * 3), 3);
      if (to) host.transport.throwPlayer(Flight.Kick, host.me.x, host.me.y, to.x, to.y, host.grid, now, [], "The Long One was coming through.");
    }
  }

  protected override joined(id: number, now: number): void {
    const e = id ? this.l.host.entities().get(id) : null;
    if (e?.isNpc) {
      e.chatText = IN[e.id % IN.length]!;
      e.chatUntil = now + 2400;
    }
    if (Math.hypot(this.l.host.me.x - this.x, this.l.host.me.y - this.y) < 14) playSfx("land");
  }

  protected over(_how: number, ev: ToyEvent, mine: boolean, near: boolean): void {
    const { host } = this.l, n = ev.tx ?? 0;
    this.s = 0;
    if (near) {
      playSfx("schoolbell");
      this.l.react(WAY[0].x, WAY[0].y, 6, 3, ["Again next year.", "Who is going to write all this down?", "One, two, three… who is that?"], performance.now());
    }
    if (mine) {
      host.note("scroll");
      host.toast(`It is back in one piece, and ${n === 1 ? "you were the only thing in it" : `${n} people fell out of it`}. Akyuu says that she will have to put you in.`, 6000);
    } else if (near) host.toast(n ? `${n} ${n === 1 ? "person" : "people"} fell out. It goes back in the rack.` : "Nobody was in it. It goes back in the rack.", 4000);
  }

  protected status(): string {
    const n = this.riders.size - 1;
    return `Rolled up in a history of Gensokyo${n > 0 ? `, with ${n} other${n === 1 ? "" : "s"}` : ""} · Shift+X: wriggle out`;
  }

  override label(): string | null {
    if (this.aboard) return null;
    return this.running && this.phase === Phase.Look ? super.label() : null;
  }

  override use(): boolean {
    if (!this.label()) return false;
    this.ask(Crowd.Act);
    return true;
  }

  override slip(): string | null {
    if (this.aboard) return this.status();
    const { me } = this.l.host;
    if (!this.running || onPaper(me.x, me.y, this.s) < 0) return null;
    return this.phase === Phase.Back ? "SOMEBODY IS WINDING IT UP. You are standing on it" : this.phase === Phase.Look ? "It is all of them, on their way somewhere. The far end is to the north" : null;
  }

  unit(): Unit | null {
    return this.running ? { name: "scroll", text: `${this.s.toFixed(0)} of ${LONG.toFixed(0)} steps unrolled, ${this.riders.size} in it` } : null;
  }

  override tick(now: number, outdoors: boolean): void {
    const dt = Math.min(0.1, (now - this.at) / 1000);
    this.at = now;
    super.tick(now, outdoors);
    if (!this.running) return;
    const g = readGauge(this.gauge), v = Math.hypot(this.vx, this.vy) * (g.phase === Phase.Back ? -1 : 1);
    this.phase = g.phase;
    const to = Math.max(0, Math.min(LONG, g.s + v * Math.min(0.3, (now - this.heard.at) / 1000)));
    // Whoever has only just come round the corner sees where it is, not how it got there
    const was = this.s;
    this.s = Math.abs(to - this.s) > 5 ? to : this.s + v * dt + (to - this.s) * (1 - Math.exp(-dt * 9));
    this.roll += (this.s - was) * 32;
    const p = along(this.s);
    this.x = p.x;
    this.y = p.y;
  }

  override collect(now: number): void {
    this.solids.length = 0;
    const { host } = this.l;
    if (host.room() !== "outside" || !this.running) return;
    this.draw(now);
  }

  protected draw(now: number): void {
    const { host } = this.l, far = (x: number, y: number): boolean => Math.abs(host.me.x - x) > 24 || Math.abs(host.me.y - y) > 18;
    for (let i = 0; i * PIECE < this.s - 0.3; i++) {
      const from = i * PIECE, to = Math.min(this.s, from + PIECE), a = along(from + 0.01), m = along((from + to) / 2);
      if (far(m.x, m.y)) continue;
      const across = a.dx !== 0, ref = piece(this.l, host.skins, i, across, across ? Dir.Left : Dir.Up);
      if (!ref) continue;
      const part = (to - from) / PIECE, w = across ? PIECE * 32 * part : ACROSS, h = across ? ACROSS : PIECE * 32 * part;
      // The part that is out already: from the house end
      const cut = across ? { ...ref, sx: ref.w * (1 - part), w: ref.w * part } : { ...ref, sy: ref.h * (1 - part), h: ref.h * part };
      this.solids.push({ ref: part < 1 ? cut : ref, x: m.x, y: m.y, z: 0, w, h, rot: 0, flat: true, bare: true });
    }
    if (far(this.x, this.y)) return;
    const p = along(this.s), across = p.dx !== 0, thick = 9 + 13 * (1 - this.s / LONG) + this.riders.size * 1.3, turn = this.roll / thick;
    // Lying across the way it goes
    const roller = across ? this.upright(Math.round(turn * 2) & 3) : this.level(Math.round(turn * 2) & 3);
    this.inOrder.forEach(([id, r], i) => {
      const e = host.skins[this.look(id, r) % host.skins.length]?.sprite, side = i % 2 ? 1 : -1, feet = i % 4 > 1;
      const ref = e ? slice(this.l, e, Dir.Down, 1, feet ? 19 : 0, feet ? 32 : 19) : null, k = side * (ACROSS / 64 + 0.12 + (i % 3) * 0.05), wag = Math.sin(turn + i * 1.9) * 0.5;
      if (!ref) return;
      const x = across ? this.x + Math.sin(turn + i * 2) * 0.12 : this.x + k, y = across ? this.y + k : this.y;
      this.solids.push({ ref, x, y: y + (across && side > 0 ? 0.02 : -0.04), z: thick + (across ? 0 : Math.cos(turn + i * 2) * 5), w: 32, h: feet ? 13 : 19, rot: across ? wag + (side < 0 ? Math.PI : 0) : side * (Math.PI / 2) * (feet ? -1 : 1) + wag, bare: true });
    });
    if (across) this.solids.push({ ref: roller, x: this.x, y: this.y - 1.1, z: ACROSS / 2 + thick * 0.4, w: thick * 2, h: ACROSS + thick * 0.8, rot: 0 });
    else this.solids.push({ ref: roller, x: this.x, y: this.y - 0.05, z: thick, w: ACROSS + 14, h: thick * 2, rot: 0 });
    if (Math.abs(this.vx) + Math.abs(this.vy) > 1) this.dust(now, thick);
  }

  private readonly refs = new Map<string, SpriteRef>();
  private ref(key: string, w: number, h: number, draw: Parameters<OutingLender["art"]>[2]): SpriteRef {
    let r = this.refs.get(key);
    if (!r) this.refs.set(key, (r = this.l.art(w, h, draw)));
    return r;
  }

  private dust(now: number, thick: number): void {
    const puff = this.ref("puff", 8, 6, (box) => {
      box(1, 0, 6, 6, "#d8c39a");
      box(0, 1, 8, 4, "#d8c39a");
      box(2, 1, 3, 2, "#f1e4c4");
    });
    const p = along(this.s), back = this.phase === Phase.Back ? -1 : 1;
    for (let i = 0; i < 6; i++) {
      const u = (now * 0.002 + i * 0.17) % 1, off = ((i * 5) % 6) / 2.5 - 1;
      this.l.board(puff, this.x + p.dx * back * 0.5 + p.dy * off - p.dx * back * u * 0.4, this.y + p.dy * back * 0.5 + p.dx * off, 3 + u * thick, 8 + u * 6, 6 + u * 4, 0, 0.8 - u * 0.8);
    }
  }

  /** From the front: a roll of paper with a knob at either end, and a line on it that goes round. */
  private level(step: number): SpriteRef {
    return this.ref(`level${step}`, 88, 24, (box) => {
      for (const x of [0, 80]) {
        box(x, 6, 8, 12, "#2b1a12");
        box(x + 1, 7, 6, 10, "#a4552f");
        box(x + 1, 8, 6, 3, "#d58a55");
      }
      box(6, 0, 76, 24, "#2b1a12");
      box(7, 1, 74, 22, "#d9c596");
      box(7, 2, 74, 9, "#f3e6c4");
      box(7, 4, 74, 3, "#fffaf0");
      for (let k = 0; k < 4; k++) box(7, 2 + ((k * 6 + step * 1.5) % 21), 74, 1, "#b79c68");
      for (const x of [7, 75]) box(x, 1, 6, 22, "#7d3140");
    });
  }

  /** And from the side it is coming from. */
  private upright(step: number): SpriteRef {
    return this.ref(`up${step}`, 24, 88, (box) => {
      for (const y of [0, 80]) {
        box(6, y, 12, 8, "#2b1a12");
        box(7, y + 1, 10, 6, "#a4552f");
        box(8, y + 1, 3, 6, "#d58a55");
      }
      box(0, 6, 24, 76, "#2b1a12");
      box(1, 7, 22, 74, "#d9c596");
      box(2, 7, 9, 74, "#f3e6c4");
      box(4, 7, 3, 74, "#fffaf0");
      for (let k = 0; k < 4; k++) box(2 + ((k * 6 + step * 1.5) % 21), 7, 1, 74, "#b79c68");
      for (const y of [7, 75]) box(1, y, 22, 6, "#7d3140");
    });
  }
}
