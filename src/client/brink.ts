/** The moment before (`shared/brink.ts`): a border that closes, and whose problem it is after that. */
import { arrival, Brink, BRINK_MS, DREAD_MS, HELD_MS, POSE_MS, SHARED, Threat } from "../shared/brink";
import { Dir } from "../shared/protocol";
import { Ride } from "../shared/rides";
import { tumble } from "../shared/ram";
import { Flight, type ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";

const OF = ["washbasin", "finger", "bicycle"];
const WHY_ME = ["That was NOT aimed at me!", "What did I do?!", "It turned a corner!", "I was only standing here!", "Who dodged that?", "Excuse me?!"];
const PROUD = ["…You saw nothing.", "Not yet.", "Too slow, universe.", "Spirit sign."];
/** What other people's rides were doing a moment ago. */
interface Track {
  x: number;
  y: number;
  at: number;
  vx: number;
  vy: number;
}

export class BrinkView implements Outing {
  private readonly tracks = new Map<number, Track>();
  private due: { what: Threat; ms: number } | null = null;
  private heldUntil = 0;
  private heldAt = 0;
  private poseUntil = 0;
  private told = false;
  /** Other people's borders, and until when. */
  private readonly theirs = new Map<number, number>();

  constructor(private readonly l: OutingLender) {}

  /** Whoever is coming this way on something fast. */
  private traffic(now: number): number | null {
    const { host } = this.l;
    const { me } = host;
    let soonest: number | null = null;
    for (const e of host.entities().values()) {
      if (e.vehicle === 0 || e.vehicle > Ride.Motorcycle || e.sitting || Math.hypot(e.x - me.x, e.y - me.y) > 14) {
        this.tracks.delete(e.id);
        continue;
      }
      const t = this.tracks.get(e.id);
      if (!t) {
        this.tracks.set(e.id, { x: e.x, y: e.y, at: now, vx: 0, vy: 0 });
        continue;
      }
      const dt = (now - t.at) / 1000;
      if (dt >= 0.08) {
        t.vx = (t.vx + (e.x - t.x) / dt) / 2;
        t.vy = (t.vy + (e.y - t.y) / dt) / 2;
        t.x = e.x;
        t.y = e.y;
        t.at = now;
      }
      const ms = arrival(e.x - me.x, e.y - me.y, t.vx, t.vy);
      if (ms !== null && (soonest === null || ms < soonest)) soonest = ms;
    }
    return soonest;
  }

  tick(now: number, outdoors: boolean): void {
    this.due = null;
    const { host } = this.l;
    if (!outdoors || !host.free() || !host.onFoot()) return;
    const above = this.l.dread(now);
    const ms = this.traffic(now);
    const due = ms !== null && (!above || ms < above.ms) ? { what: Threat.Ride, ms } : above;
    if (due && due.ms < DREAD_MS) this.due = due;
  }

  /** Nothing else matters just now. */
  urgent(): boolean {
    return this.label() !== null;
  }

  label(): string | null {
    const now = performance.now();
    return this.due && now > this.heldUntil && now > this.poseUntil ? (this.due.ms <= BRINK_MS ? "NOW" : "The moment before") : null;
  }

  use(now: number): boolean {
    const { due } = this;
    if (!due || this.label() === null) return false;
    const { host } = this.l;
    const held = due.ms <= BRINK_MS;
    host.send({ k: "brink", x: host.me.x, y: host.me.y, a: held ? Brink.Held : Brink.Pose, to: due.what });
    if (held) {
      this.heldAt = now;
      this.heldUntil = now + due.ms + HELD_MS;
      host.note("brink");
      host.toast("The last instant there was. It is happening to everybody around you instead.", 4200);
    } else {
      this.poseUntil = now + POSE_MS;
      host.toast("Much too early. It is a very good pose, though.", 3200);
    }
    return true;
  }

  spared(now: number, id: number): boolean {
    if (id) return now < (this.theirs.get(id) ?? 0);
    if (now > this.heldUntil) return false;
    if (!this.told) this.l.host.say(PROUD[Math.floor(now / 400) % PROUD.length]!, 2400);
    this.told = true;
    return true;
  }

  /** In a pose, one does not run away. */
  holds(): boolean {
    return performance.now() < this.poseUntil;
  }

  turns(id: number, now: number): Dir | null {
    return id === 0 && now < this.poseUntil ? Dir.Down : null;
  }

  on(ev: ToyEvent, now: number): void {
    const { host } = this.l;
    const mine = ev.id === host.myId();
    const d = Math.hypot(host.me.x - ev.x, host.me.y - ev.y);
    if (d > 16) return;
    const id = mine ? 0 : ev.id;
    if (ev.a === Brink.Pose) return this.pose(id, now);
    if (mine) this.told = false;
    else this.theirs.set(ev.id, now + BRINK_MS + HELD_MS);
    playSfx("timestop");
    this.border(id, ev.x, ev.y, now);
    window.setTimeout(() => this.share(ev, mine, performance.now()), BRINK_MS);
  }

  /** To everybody but one. */
  private share(ev: ToyEvent, mine: boolean, now: number): void {
    const { host } = this.l;
    const what = (ev.to ?? 0) as Threat;
    const how = what === Threat.Basin ? 0.55 : what === Threat.Finger ? 0.18 : 1;
    let hit = 0, said = 0;
    playSfx(what === Threat.Basin ? "gong" : "headbutt");
    host.shake(5, 260);
    for (const e of host.entities().values()) {
      if (e.id === ev.id || e.sitting || Math.hypot(e.x - ev.x, e.y - ev.y) > SHARED) continue;
      hit++;
      this.l.strike(e.id, how, OF[what]!);
      if (how === 1) this.l.hop(e.id, now);
      this.fall(what, e.x, e.y, now);
      if (!e.isNpc || said++ > 2) continue;
      e.chatText = WHY_ME[(e.id + Math.floor(now / 800)) % WHY_ME.length]!;
      e.chatUntil = now + 3000 + said * 200;
    }
    if (mine) {
      if (hit === 0) host.toast("There was nobody else about, so it did not happen at all. Somewhere, somebody is confused.", 3800);
      return;
    }
    const { me } = host;
    const dx = me.x - ev.x, dy = me.y - ev.y, d = Math.hypot(dx, dy) || 1;
    if (d > SHARED || !host.free() || !host.onFoot() || this.spared(now, 0)) return;
    this.fall(what, me.x, me.y, now);
    this.l.strike(0, how, OF[what]!);
    host.toast(`That was meant for ${host.nameOf(ev.id) ?? "somebody else"}.`, 3600);
    if (how < 1) return;
    const to = tumble(me.x, me.y, dx / d, dy / d, 3, (x, y) => host.isFree(x, y));
    if (to) host.transport.throwPlayer(Flight.Toss, me.x, me.y, to.x, to.y, host.grid, now, [], "Wrong person.");
  }

  // ── Pictures ──

  private ring: SpriteRef | null = null;
  private leaf: SpriteRef | null = null;
  private pan: SpriteRef | null = null;
  private ray: SpriteRef | null = null;

  private circle(): SpriteRef {
    return (this.ring ??= this.l.art(64, 64, (box) => {
      for (let i = 0; i < 220; i++) {
        const a = (i / 220) * Math.PI * 2;
        const c = i % 22 < 14 ? "#ff5a8a" : "#ffe3ec";
        for (const r of [30, 29]) box(Math.round(32 + Math.cos(a) * r), Math.round(32 + Math.sin(a) * r), 1, 1, c);
        // A square inside it, and another one
        if (i % 2) box(Math.round(32 + Math.cos(a) * 22), Math.round(32 + Math.sin(a) * 22), 1, 1, "#8fb8ff");
      }
      for (let i = -15; i <= 15; i++) for (const s of [-15, 15]) {
        box(32 + i, 32 + s, 1, 1, "#ffb3c8");
        box(32 + s, 32 + i, 1, 1, "#ffb3c8");
      }
    }));
  }

  private border(id: number, x: number, y: number, now: number): void {
    const ring = this.circle();
    this.leaf ??= this.l.art(8, 8, (box) => {
      box(1, 0, 6, 8, "#ffb0c6");
      box(0, 2, 8, 4, "#ffb0c6");
      box(2, 2, 3, 3, "#fff0f5");
    });
    this.l.addFx(900, now, (u, _s, put) => {
      const p = this.l.where(id) ?? { x, y };
      const k = u < 0.3 ? 1 - u / 0.3 : 0;
      const out = Math.max(0, (u - 0.36) / 0.64);
      if (u < 0.36) put(ring, p.x, p.y - 0.1, 16, 46 + k * 130, 46 + k * 130, u * 7, 1 - k * 0.5);
      else {
        put(ring, p.x, p.y - 0.1, 16, 46 + out * SHARED * 52, (46 + out * SHARED * 52) * 0.75, u * 7, 1 - out);
        for (let i = 0; i < 16; i++) {
          const a = i * 0.3927 + u;
          put(this.leaf!, p.x + Math.cos(a) * out * SHARED, p.y + Math.sin(a) * out * SHARED * 0.7, 16 + Math.sin(out * 3) * 12, 8, 8, a * 3, 1 - out);
        }
      }
    });
  }

  /** A small one of whatever it was, for each of them. */
  private fall(what: Threat, x: number, y: number, now: number): void {
    if (what !== Threat.Basin) return;
    const ref = (this.pan ??= this.l.art(28, 12, (box) => {
      box(0, 0, 28, 4, "#3a2412");
      box(3, 3, 22, 9, "#3a2412");
      box(1, 1, 26, 2, "#ffe9a3");
      box(4, 3, 20, 7, "#d9a441");
      box(6, 4, 4, 5, "#f8d777");
    }));
    this.l.addFx(900, now, (u, _s, put) => put(ref, x + u * 0.8, y - 0.05, 40 * (1 - u) + 6 + Math.sin(u * Math.PI) * 30, 28, 12, u * 10, 1 - Math.max(0, u - 0.8) * 5));
  }

  /** Rays, and a sparkle. Somebody practised this. */
  private pose(id: number, now: number): void {
    playSfx("spell");
    const ray = (this.ray ??= this.l.art(6, 40, (box) => {
      for (let y = 0; y < 40; y++) {
        const w = 1 + Math.floor((y / 40) * 5);
        box(3 - Math.floor(w / 2), y, w, 1, y % 3 ? "#ffe27a" : "#fff6cf");
      }
    }));
    this.l.addFx(POSE_MS, now, (u, _s, put) => {
      const p = this.l.where(id);
      if (!p) return;
      const k = Math.min(1, u * 8, (1 - u) * 6);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + u * 0.6;
        put(ray, p.x + (Math.sin(a) * 34 * k) / 32, p.y + 0.12, 16 + Math.cos(a) * 34 * k, 6, 36 * k, a, 0.8 * k);
      }
    });
    this.l.hop(id, now);
  }

  collect(now: number): void {
    const { due } = this;
    if (!due || now < this.poseUntil || now < this.heldUntil) {
      if (now < this.heldUntil && now > this.heldAt + 900) this.l.board(this.circle(), this.l.host.me.x, this.l.host.me.y - 0.1, 16, 44, 44, now * 0.003, 0.5);
      return;
    }
    // It closes, and when it fits, that is when
    const { me } = this.l.host;
    const k = Math.max(0, due.ms - BRINK_MS) / (DREAD_MS - BRINK_MS);
    const size = 44 + k * 120;
    this.l.board(this.circle(), me.x, me.y - 0.1, 16, size, size, now * 0.004, due.ms <= BRINK_MS ? 1 : 0.45);
  }
}
