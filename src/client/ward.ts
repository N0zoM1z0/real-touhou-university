/** First aid (`ward.ts`, rules in `shared/wraps.ts`): Reisen is thorough, and somebody always has the other end. */
import { GARDEN } from "../shared/lost";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import { DASH, END_REACH, NURSE_REACH, spinSec, Wrap } from "../shared/wraps";
import type { Accidents } from "./accidents";
import type { HareRow } from "./hare_row";
import type { Act, Kit, Part } from "./house";
import { mood } from "./interiorart/mood";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

const MARK_MS = 150_000;
const NURSE = ["“Hold still.” You hold still. You have no choice, by now.", "“There. Good as new.” You cannot see what she means. You cannot see.", "“That should do.” It has done."];

export class Ward implements Part {
  readonly room = GARDEN;
  readonly kinds = ["wrap"] as const;
  private readonly rolls = new Map<number, { by: number; run: { x: number; y: number; tx: number; ty: number; at: number; until: number } | null }>();
  private readonly spins = new Map<number, { at: number; sec: number; tiles: number; skin: string }>();
  private markAt = 0;

  constructor(private readonly kit: Kit, private readonly hares: HareRow, private readonly accidents: Accidents) {}

  reset(): void {
    this.rolls.clear();
    this.spins.clear();
  }

  on(ev: ToyEvent, id: number, now: number): void {
    const { l } = this.kit;
    const { host } = l;
    if (ev.a === Wrap.On) {
      this.rolls.set(id, { by: 0, run: null });
      l.hop(id, now);
      playSfx("spell");
      if (id !== 0) return;
      host.toast(NURSE[Math.floor(Math.random() * NURSE.length)]!, 4400);
      this.kit.says(this.kit.resident("reisen"), "It was only the knee? …It was only the knee.", now + 900, 3600);
    } else if (ev.a === Wrap.Off) {
      if (this.rolls.delete(id)) l.hop(id, now);
    } else if (ev.a === Wrap.Take) {
      const r = this.rolls.get(id);
      if (!r) return;
      // Nobody is number nought on the wire, and we are number nought in here
      r.by = ev.to === host.myId() ? 0.5 : (ev.to ?? 0);
      if (r.by < 0 && ev.tx !== undefined && ev.ty !== undefined) {
        const until = now + (Math.hypot(ev.tx - ev.x, ev.ty - ev.y) / DASH) * 1000;
        r.run = { x: ev.x, y: ev.y, tx: ev.tx, ty: ev.ty, at: now, until };
        this.hares.lend(-r.by - 1, ev.x, ev.y, ev.tx, ev.ty, now, until);
        if (id === 0) host.toast("A rabbit has found the loose end.", 2600);
      } else if (id === 0) host.toast("Somebody has the other end. You can feel them thinking.", 3200);
      playSfx("step");
    } else if (ev.a === Wrap.Pull) {
      this.rolls.delete(id);
      this.accidents.lastAt = now;
      const tiles = ev.tx ?? 1;
      const sec = spinSec(tiles);
      this.spins.set(id, { at: now, sec, tiles, skin: this.kit.sheet(id) });
      l.spin(id, now + sec * 1000);
      playSfx("catapult");
      const ribbon = this.ribbon;
      l.addFx(sec * 1000, now, (u, s, put) => {
        const p = l.where(id);
        if (p) for (let i = 0; i < 7; i++) put(ribbon, p.x + Math.cos(s * 13 + i * 0.5) * (0.5 + i * 0.12) * (1 - u * 0.5), p.y + Math.sin(s * 13 + i * 0.5) * 0.2, 14 + i * 3, 9, 4, Math.sin(s * 13 + i), 1 - u);
      });
      if (id !== 0) return;
      host.note("wrap");
      window.setTimeout(() => host.toast(`${Math.round(tiles)} tiles of bandage. Everything goes on turning for a while after you stop.`, 4400), sec * 1000);
    }
  }

  tick(now: number, dt: number): void {
    const { l } = this.kit;
    const { host } = l;
    for (const [id, s] of this.spins) {
      const t = (now - s.at) / 1000;
      if (t > s.sec) {
        this.spins.delete(id);
        continue;
      }
      if (id !== 0) continue;
      // Outwards, and round, and round
      const u = t / s.sec;
      const a = t * (7.5 - 2.5 * u);
      const pull = (15 + s.tiles * 4.2) * (0.5 + u) * (u > 0.85 ? (1 - u) / 0.15 : 1);
      host.tug(Math.cos(a) * pull * dt, Math.sin(a) * pull * dt, true);
    }
    if (now - this.markAt < 45) return;
    this.markAt = now;
    for (const id of this.spins.keys()) {
      const p = l.where(id);
      if (p) mood.marks.push({ x: p.x, y: p.y, until: now + MARK_MS });
    }
    while (mood.marks.length > 420 || (mood.marks[0] && now > mood.marks[0].until)) mood.marks.shift();
  }

  footing(): boolean {
    return this.spins.has(0);
  }

  /** Too tidy to be told apart. */
  hides(id: number): boolean {
    return this.rolls.has(id);
  }

  z(id: number, now: number): number {
    const p = this.rolls.has(id) ? this.kit.l.host : null;
    if (!p) return 0;
    const moving = id === 0 ? p.me.moving : (p.entities().get(id)?.moving ?? false);
    return moving ? Math.abs(Math.sin(now * 0.013)) * 11 : 0;
  }

  act(): Act | null {
    const { l } = this.kit;
    const { host } = l;
    const { me } = host;
    const send = (a: Wrap, to = 0) => () => host.send({ k: "wrap", x: me.x, y: me.y, a, to });
    if (this.rolls.has(0)) return { rank: 1, label: "Shrug it off", run: send(Wrap.Off) };
    for (const [id, r] of this.rolls) {
      if (r.by === 0.5) return { rank: 1, label: "Pull!", run: send(Wrap.Pull) };
      const p = r.by === 0 ? l.where(id) : null;
      if (p && Math.hypot(p.x - me.x, p.y - me.y) <= END_REACH) return { rank: 2, label: "Take the loose end", run: () => {
        send(Wrap.Take, id)();
        this.kit.once("end", "You have one end of somebody. Run. The further you get, the longer they spin.", 4600);
      } };
    }
    const nurse = this.spins.has(0) ? null : this.kit.resident("reisen");
    return nurse && Math.hypot(nurse.x - me.x, nurse.y - me.y) <= NURSE_REACH ? { rank: 7, label: "Show her your knee", run: send(Wrap.On) } : null;
  }

  slip(): string | null {
    for (const r of this.rolls.values()) if (r.by === 0.5) return "Run, then pull";
    return null;
  }

  /** Is this somebody in the middle of coming undone? */
  turning(id: number): boolean {
    return this.spins.has(id);
  }

  draw(now: number, solids: Solid[]): void {
    const { l } = this.kit;
    for (const [id, r] of this.rolls) {
      const p = l.where(id);
      if (!p) continue;
      const z = this.z(id, now);
      const blink = (now + id * 700) % 3100 < 130;
      const dir = id === 0 ? l.host.me.dir : (l.host.entities().get(id)?.dir ?? Dir.Down);
      solids.push({ ref: this.mummy(blink ? 3 : dir === Dir.Left ? 1 : dir === Dir.Right ? 2 : dir === Dir.Up ? 4 : 0), x: p.x, y: p.y, z: 17 + z, w: 24, h: 36, rot: z > 0 ? Math.sin(now * 0.013) * 0.12 : 0 });
      const holder = r.by === 0.5 ? l.where(0) : r.by > 0 ? l.where(r.by) : null;
      const run = r.run;
      const u = run ? Math.min(1, (now - run.at) / Math.max(1, run.until - run.at)) : 0;
      const end = holder ?? (run ? { x: run.x + (run.tx - run.x) * u, y: run.y + (run.ty - run.y) * u } : { x: p.x - 1.1, y: p.y - 0.25 });
      const low = holder || run ? 12 : 1;
      const n = Math.max(3, Math.ceil((Math.hypot(end.x - p.x, end.y - p.y) * 32) / 13));
      // Screen pixels from their middle, hanging a little
      const at = (k: number) => ({ x: (end.x - p.x) * 32 * k, y: (p.y - end.y) * 32 * k + (12 - low) * k + Math.sin(k * Math.PI) * (holder || run ? 5 : 3) });
      for (let i = 0; i < n; i++) {
        const a = at(i / n), b = at((i + 1) / n);
        const dx = b.x - a.x, dy = b.y - a.y;
        solids.push({ ref: this.ribbon, x: p.x + (a.x + dx / 2) / 32, y: p.y - 0.02, z: 12 - (a.y + dy / 2), w: Math.hypot(dx, dy) + 2, h: 4, rot: Math.atan2(dy, dx), bare: true });
      }
    }
  }

  private get ribbon(): SpriteRef {
    return this.kit.ref("ribbon", 12, 4, (box) => {
      box(0, 0, 12, 4, "#cfc8bc");
      box(0, 0, 12, 3, "#fbf8f0");
    });
  }
  private mummy(look: number): SpriteRef {
    return this.kit.ref(`mummy${look}`, 24, 36, (box) => {
      box(4, 0, 16, 36, "#3a2c34");
      box(2, 3, 20, 31, "#3a2c34");
      box(3, 3, 18, 31, "#f4f0e6");
      box(5, 1, 14, 34, "#f4f0e6");
      for (let y = 4; y < 35; y += 5) {
        box(3, y, 18, 1, "#cfc6b6");
        box(3 + (y % 3), y + 2, 12, 1, "#e2dccf");
      }
      box(18, 3, 3, 31, "#dcd4c6");
      if (look === 4) return;
      const at = look === 1 ? 4 : look === 2 ? 9 : 6;
      box(at, 8, 12, 7, "#3a2c34");
      if (look === 3) return void box(at + 1, 11, 10, 1, "#fbdcc2");
      box(at + 1, 9, 10, 5, "#fbdcc2");
      for (const x of [2, 7]) {
        box(at + x, 9, 3, 5, "#ffffff");
        box(at + x + (look === 1 ? 0 : 1), 10, 2, 3, "#2a2030");
      }
    });
  }
}
