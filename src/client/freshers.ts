/**
 * The freshers' gauntlet (`shared/freshers.ts`). Leaflets come across the road from both sides, and the ones that find
 * you stay on your face, where you can read them.
 */
import { CLUBS_FROM, clubsOpen, FACE_FULL, GAUNTLET, HIT, inGauntlet, leaflets, STALLS } from "../shared/freshers";
import { Dir } from "../shared/protocol";
import type { ToyEvent } from "../shared/toys";
import type { Outing, OutingLender } from "./outings";
import { playSfx } from "./sfx";
import type { SpriteRef } from "./sprites";
import type { Solid } from "./strays";

/** One for each stall. `who` is what is behind it. */
const CLUBS = [
  { name: "Crocodile Counting", line: "No experience needed. No fingers needed either.", hue: "#7fc48a", who: "characters/tewi.png", cry: "Count crocodiles with us!" },
  { name: "Drinking (Tea)", line: "It is tea. Ask anybody. Hic.", hue: "#e58f7a", who: "characters/suika.png", cry: "It's TEA! Mostly!" },
  { name: "Competitive Napping", line: "Trials daily under the gate. Bring nothing.", hue: "#f0c95c", who: "characters/tewi.png", cry: "Lie down with us!" },
  { name: "Unsolved Mysteries", line: "Where did our last members go? Join and find out.", hue: "#a98be0", who: "characters/suika.png", cry: "You look disposable!" },
  { name: "Bamboo Orienteering", line: "Founded 1885. First meeting still on its way back.", hue: "#6fb7c9", who: "characters/tewi.png", cry: "We've lost our map!" },
  { name: "Going Home", line: "The largest club on campus. Meets never.", hue: "#e59ac0", who: "characters/suika.png", cry: "Join and go home!" },
] as const;

const DRIFT_MS = 45_000;

export class Freshers implements Outing {
  readonly solids: Solid[] = [];
  /** What is on our face: the club, and the paper itself. */
  private readonly face: Array<{ club: number; el: HTMLElement; at: number }> = [];
  private readonly others = new Map<number, { n: number; until: number }>();
  private readonly joined = new Set<number>();
  private hits = new Set<number>();
  private layer: HTMLElement | null = null;
  private sentN = 0;
  private sentAt = 0;
  private peeledAt = 0;
  /** Which end we came in at, and how much stuck on the way. */
  private run: { north: boolean; got: number } | null = null;
  private toldDay = -1;
  private criedAt = 0;

  constructor(private readonly l: OutingLender) {}

  on(ev: ToyEvent, now: number): void {
    if (ev.id === this.l.host.myId()) return;
    if (ev.a) this.others.set(ev.id, { n: Math.min(FACE_FULL, ev.a), until: now + DRIFT_MS + 5000 });
    else this.others.delete(ev.id);
  }

  tick(now: number, outdoors: boolean): void {
    const { host } = this.l;
    const { me } = host;
    for (const [id, o] of this.others) if (now > o.until) this.others.delete(id);
    if (this.layer) this.layer.style.display = outdoors ? "block" : "none";
    if (!outdoors) return;
    if (this.face[0] && now - this.face[0].at > DRIFT_MS) this.peel(now, false);
    if (this.face.length !== this.sentN && now - this.sentAt > 450) {
      this.sentN = this.face.length;
      this.sentAt = now;
      host.send({ k: "leaf", x: me.x, y: me.y, a: this.sentN });
    }
    const clock = host.clockSec(now);
    if (!clubsOpen(clock)) {
      this.run = null;
      return;
    }
    if (Math.abs(me.x) < 14 && Math.abs(me.y - 9) < 14 && this.toldDay !== host.day()) {
      this.toldDay = host.day();
      host.toast(`${host.minute() < CLUBS_FROM + 20 ? "Club stalls are going up" : "The clubs are out"} on the road to the bridge. They have leaflets. They have so many leaflets.`, 5200);
    }
    if (Math.abs(me.x) < 9 && Math.abs(me.y - 9) < 9 && now - this.criedAt > 2600) {
      this.criedAt = now;
      this.cry = Math.floor(now / 2600) % CLUBS.length;
    }
    this.walk(now);
    if (!host.free() || !inGauntlet(me.x, me.y)) return;
    if (this.hits.size > 400) this.hits.clear();
    for (const p of leaflets(clock)) {
      if (p.u < 0.06 || Math.abs(p.x - me.x) > HIT || Math.abs(p.y - me.y) > HIT || this.hits.has(p.id)) continue;
      this.hits.add(p.id);
      this.stick(p.club, now);
    }
  }

  private cry = -1;

  /** From one end to the other. */
  private walk(now: number): void {
    const { host } = this.l;
    const { me } = host;
    const inside = inGauntlet(me.x, me.y);
    const mid = (GAUNTLET.north + GAUNTLET.south) / 2;
    if (inside) {
      if (!this.run) this.run = { north: me.y > mid, got: 0 };
      return;
    }
    const { run } = this;
    this.run = null;
    // Out at the side, or back where we came from
    if (!run || (me.y > GAUNTLET.north) === run.north || (me.y < GAUNTLET.south) === !run.north) return;
    if (run.got === 0) {
      playSfx("spell");
      host.fireworks(me.x, me.y + 2, 2);
      host.note("unrecruited");
      host.toast("Through, and not one leaflet. Six clubs write down your face for next year.", 5200);
      return;
    }
    const names = [...this.joined].map((c) => CLUBS[c]!.name);
    host.note("clubs");
    this.joined.clear();
    host.toast(`You came out at the other end a member of ${names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`}. The first meeting is tonight. All of them are.`, 7200);
    this.sentAt = Math.min(this.sentAt, now - 1000);
  }

  private stick(club: number, now: number): void {
    const { host } = this.l;
    if (this.run) this.run.got++;
    this.joined.add(club);
    playSfx("shutter", 0.7);
    if (this.face.length === 0) host.toast("A leaflet, on your face. X to peel it off.", 3200);
    if (this.face.length >= FACE_FULL) return;
    if (!this.layer) {
      this.layer = document.createElement("div");
      this.layer.id = "leaflets";
      this.layer.setAttribute("aria-hidden", "true");
      document.body.appendChild(this.layer);
    }
    const c = CLUBS[club]!;
    const el = document.createElement("div");
    // Over the eyes last
    const i = this.face.length;
    const a = i * 2.4 + 0.6, r = [34, 30, 36, 28, 32, 24, 18, 10, 3][i]!;
    el.style.left = `${50 + Math.cos(a) * r}%`;
    el.style.top = `${48 + Math.sin(a) * r * 0.95}%`;
    el.style.setProperty("--turn", `${((i * 47) % 38) - 19}deg`);
    el.style.setProperty("--hue", c.hue);
    const head = document.createElement("b");
    head.textContent = `${c.name} Club`;
    const text = document.createElement("span");
    text.textContent = c.line;
    el.append(head, text);
    this.layer.appendChild(el);
    this.face.push({ club, el, at: now });
  }

  private peel(now: number, byHand: boolean): void {
    const top = byHand ? this.face.pop() : this.face.shift();
    if (!top) return;
    top.el.classList.add("off");
    window.setTimeout(() => top.el.remove(), 420);
    if (byHand) playSfx("shutter", 0.8);
    this.peeledAt = now;
  }

  label(): string | null {
    return this.face.length > 0 ? (this.face.length === 1 ? "Peel it off" : `Peel one off (${this.face.length})`) : null;
  }

  use(now: number): boolean {
    if (now - this.peeledAt > 140) this.peel(now, true);
    return true;
  }

  // ── Pictures ──

  private readonly stalls: SpriteRef[] = [];
  private readonly papers: SpriteRef[] = [];

  private stall(i: number): SpriteRef {
    return (this.stalls[i] ??= this.l.art(48, 40, (box) => {
      const { hue } = CLUBS[i]!;
      box(2, 16, 44, 23, "#4a3020");
      box(3, 17, 42, 6, "#c98f55");
      box(3, 23, 42, 15, hue);
      box(3, 34, 42, 4, "#00000022");
      box(8, 25, 32, 8, "#fff9ea");
      for (let k = 0; k < 4; k++) box(11 + k * 7, 28, 5, 2, "#6b5f74");
      for (const [x, h] of [[7, 5], [17, 8], [28, 4], [36, 7]] as const) {
        box(x, 17 - h, 7, h, "#8d8494");
        box(x, 16 - h, 7, h, "#fffdf4");
        box(x + 1, 17 - h, 5, 1, hue);
      }
    }));
  }

  private paper(club: number): SpriteRef {
    return (this.papers[club] ??= this.l.art(11, 14, (box) => {
      box(0, 0, 11, 14, "#6b5f74");
      box(1, 1, 9, 12, "#fffdf4");
      box(1, 1, 9, 3, CLUBS[club]!.hue);
      box(3, 6, 5, 1, "#8d8494");
      box(3, 8, 5, 1, "#8d8494");
      box(3, 10, 3, 1, "#8d8494");
    }));
  }

  collect(now: number): void {
    this.solids.length = 0;
    const { l } = this;
    const { me } = l.host;
    if (l.host.room() !== "outside") return;
    const seen = (id: number, n: number): void => {
      const p = l.where(id);
      if (!p || Math.abs(p.x - me.x) > 20 || Math.abs(p.y - me.y) > 16) return;
      for (let i = 0; i < n; i++) l.board(this.paper((id + i) % CLUBS.length), p.x + (((i * 5) % 7) - 3) * 0.075, p.y - 0.02, p.z + 12 + ((i * 7) % 15), 9, 11, (((i * 47) % 38) - 19) / 40);
    };
    if (this.face.length > 0) seen(0, this.face.length);
    for (const [id, o] of this.others) seen(id, o.n);
    const clock = l.host.clockSec(now);
    if (!clubsOpen(clock) || Math.abs(me.x) > 26 || Math.abs(me.y - 9) > 24) return;
    STALLS.forEach((s, i) => {
      this.solids.push({ ref: this.stall(i), x: s.x, y: s.y - 0.35, z: 20, w: 48, h: 40, rot: 0 });
      const shout = i === this.cry && now - this.criedAt < 900;
      l.standing(CLUBS[i]!.who, s.x, s.y + 0.1, 12 + (shout ? Math.abs(Math.sin(now * 0.012)) * 7 : 0), s.side > 0 ? Dir.Right : Dir.Left, 1, shout);
    });
    for (const p of leaflets(clock)) l.board(this.paper(p.club), p.x, p.y, 20 + Math.sin(p.u * Math.PI) * 12 - p.u * 14, 11, 14, p.u * 9 + p.id, p.u > 0.85 ? (1 - p.u) / 0.15 : 1);
  }
}
