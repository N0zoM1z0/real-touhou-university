/**
 * The Prismriver Ensemble plays in the garden (`band.ts`). There are three instruments, and whoever does not come leaves
 * theirs to its ghost. Lunasa's violin gets people down, Merlin's trumpet gets them up, and what Lyrica plays is not there.
 * Whichever is loudest has the audience; all three at the same height, and it is music.
 */
import { type Body, type CampusField, hash, tenth } from "./field";
import type { ToyAsk, ToyEvent } from "./toys";

export const STAGE = { x: 42, y: 7 } as const;
/** Violin, trumpet, keyboard. */
export const SEATS = [{ x: 40, y: 6 }, { x: 42, y: 6 }, { x: 44, y: 6 }] as const;
export const SEAT_REACH = 1.2;
/** From here one hears it. */
export const EARSHOT = 11;
export const SHOW_SEC = 75;
const OPEN_MS = 3000;
const NOTE_MS = 110;
/** What one note is worth, and how fast it goes. */
const LOUD = 9;
const FADE = 16;
export const TOP = 100;
/** This much louder than the others, and it has everybody. */
const OVER = 20;
/** All of them at least this loud: music. */
const CHORD = 24;
const TOLD_MS = 250;
const SEATED_MS = 2500;
/** One of the ghosts shows off for so long, and then another. */
const SOLO_MS = 9000;
const GUESTS = 6;
/** So many seconds of music, and they ask for more. */
export const ENCORE = 20;

export const enum Band {
  /** Asked for: instrument `to`, please. Told: `id` has it, or nobody (0), and then she plays it herself. */
  Take = 1,
  /** Asked for: a note, `to` from 0 to 9. Told: on instrument `tx`. */
  Note = 2,
  /** Asked for: that will do. */
  Leave = 3,
  /** How loud each of them is in `list`, and `to`: what that does. `at`: seconds left. `tx`: seconds of music so far. */
  Mood = 4,
  /** That was that, with `tx` seconds of music. */
  Over = 5,
}

export const enum Tune {
  None = 0,
  Violin = 1,
  Trumpet = 2,
  Keys = 3,
  Music = 4,
}

export function tuneOf(loud: readonly number[]): Tune {
  const [first, second, third] = [0, 1, 2].sort((a, b) => loud[b]! - loud[a]!) as [number, number, number];
  if (loud[first]! - loud[second]! > OVER) return (first + 1) as Tune;
  return loud[third]! >= CHORD ? Tune.Music : Tune.None;
}

interface Player {
  readonly id: number;
  readonly skin: number;
  noteAt: number;
}

export class Ensemble {
  readonly players: Array<Player | null> = [null, null, null];
  readonly loud = [0, 0, 0];
  music = 0;
  private running = false;
  private openAt = 0;
  private dueAt = 0;
  private toldAt = 0;
  private seatedAt = 0;
  private readonly ghostAt = [0, 0, 0];
  private readonly guests: number[] = [];
  private bar = 0;

  constructor(private readonly f: CampusField) {}

  get busy(): boolean {
    return this.running;
  }

  private ev(a: Band, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "band", id: 0, skin: 0, x: STAGE.x, y: STAGE.y, a, ...more };
  }

  ask(w: Body, msg: ToyAsk, now: number): void {
    const i = this.players.findIndex((p) => p?.id === w.id);
    if (msg.a === Band.Take) {
      const n = (msg.to ?? -1) | 0, s = SEATS[n];
      if (i >= 0 || !s || this.players[n] || Math.hypot(w.x - s.x, w.y - s.y) > SEAT_REACH || this.f.rides(w.id)) return;
      this.players[n] = { id: w.id, skin: w.skinIdx, noteAt: 0 };
      this.seat(n);
      if (!this.running) this.start(now);
    } else if (msg.a === Band.Leave && i >= 0) this.leave(i);
    else if (msg.a === Band.Note && i >= 0 && this.running) {
      const p = this.players[i]!;
      if (now - p.noteAt < NOTE_MS || now < this.openAt) return;
      p.noteAt = now;
      this.note(i, Math.max(0, Math.min(9, (msg.to ?? 0) | 0)), LOUD, w.id);
    }
  }

  private seat(i: number): void {
    const p = this.players[i];
    this.f.tell(this.ev(Band.Take, { id: p?.id ?? 0, skin: p?.skin ?? 0, to: i }));
  }

  private leave(i: number): void {
    this.players[i] = null;
    this.seat(i);
  }

  private note(i: number, n: number, worth: number, id: number): void {
    this.loud[i] = Math.min(TOP, this.loud[i]! + worth);
    this.f.tell(this.ev(Band.Note, { id, to: n, tx: i }));
  }

  private start(now: number): void {
    this.running = true;
    this.openAt = now + OPEN_MS;
    this.dueAt = this.openAt + SHOW_SEC * 1000;
    this.music = this.bar = 0;
    this.loud.fill(0);
    this.seatedAt = now;
    [0, 1, 2].forEach((i) => this.seat(i));
    const near = this.f.free().map((r) => ({ id: r.id, d: Math.hypot(r.x - STAGE.x, r.y - STAGE.y) })).filter((r) => r.d < 36).sort((p, q) => p.d - q.d);
    let k = 0;
    for (const r of near) {
      if (this.guests.length >= GUESTS) break;
      let at: { x: number; y: number } | null = null;
      for (; k < 18 && !at; k++) {
        const p = { x: STAGE.x - 3 + (k % 6), y: STAGE.y - 3 - Math.floor(k / 6) };
        if (this.f.open(p.x, p.y)) at = p;
      }
      if (!at) break;
      this.guests.push(r.id);
      this.f.send(r.id, at.x, at.y, 5);
    }
  }

  tick(dt: number, now: number): void {
    if (!this.running) return;
    this.players.forEach((p, i) => {
      if (!p) return;
      const b = this.f.at(p.id), s = SEATS[i]!;
      if (!b || Math.hypot(b.x - s.x, b.y - s.y) > SEAT_REACH + 1.2) this.leave(i);
    });
    // Ghosts do not play to an empty stage
    if (this.players.every((p) => !p)) return this.stop();
    if (now >= this.dueAt) return this.stop();
    if (now >= this.openAt) {
      this.haunt(now);
      const tune = tuneOf(this.loud);
      if (tune === Tune.Music) this.music += dt;
      for (let i = 0; i < 3; i++) this.loud[i] = Math.max(0, this.loud[i]! - FADE * dt);
    }
    if (now - this.seatedAt > SEATED_MS) {
      this.seatedAt = now;
      [0, 1, 2].forEach((i) => this.seat(i));
    }
    if (now - this.toldAt < TOLD_MS) return;
    this.toldAt = now;
    this.f.tell(this.ev(Band.Mood, { to: tuneOf(this.loud), tx: tenth(this.music), at: Math.max(1, Math.ceil((this.dueAt - now) / 1000)), list: this.loud.map(Math.round) }));
  }

  /** Whoever is not there plays anyway: about as loud as the living, except when it is their turn. */
  private haunt(now: number): void {
    const ghosts = [0, 1, 2].filter((i) => !this.players[i]);
    if (ghosts.length === 0) return;
    const living = this.players.reduce((m, p, i) => (p ? Math.max(m, this.loud[i]!) : m), 0);
    const turn = Math.floor((now - this.openAt) / SOLO_MS), solo = turn % 2 ? ghosts[turn % ghosts.length]! : -1;
    for (const i of ghosts) {
      if (now < this.ghostAt[i]!) continue;
      const want = i === solo ? 72 : Math.max(34, Math.min(80, living - 4));
      this.ghostAt[i] = now + 300 + Math.floor(hash(i, this.bar) * 160);
      if (this.loud[i]! < want) this.note(i, Math.floor(hash(this.bar++, i + 5) * 10), LOUD + (i === solo ? 4 : 0), 0);
    }
  }

  private stop(): void {
    this.running = false;
    for (const id of this.guests.splice(0)) this.f.dismiss(id);
    this.players.fill(null);
    this.loud.fill(0);
    this.f.tell(this.ev(Band.Over, { tx: Math.round(this.music) }));
  }

  greet(): ToyEvent[] {
    return this.running ? [0, 1, 2].map((i) => this.ev(Band.Take, { id: this.players[i]?.id ?? 0, skin: this.players[i]?.skin ?? 0, to: i })) : [];
  }

  left(id: number): void {
    const i = this.players.findIndex((p) => p?.id === id);
    if (i >= 0) this.leave(i);
  }

  emptied(): void {
    if (this.running) this.stop();
  }
}
