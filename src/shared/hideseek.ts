/**
 * Hide and seek with Mamizou's leaves (`hideseek.ts`), refereed by the server. One game at a time.
 *
 * The seeker counts to nine. Whoever is wearing a leaf by then is hiding. Chen seeks when nobody else will: she sees
 * anything that moves, and she sniffs at whatever she passes.
 */
export const COUNT_MS = 11_000;
export const SEEK_MS = 60_000;
/** Everybody playing is within this many tiles of where it began. */
export const SEEK_RANGE = 24;
const SEES_PEOPLE = 6.5;
const SEES_MOVING = 6;
const SNIFFS = 1.05;
/** A head start before she starts sniffing. */
const GRACE_MS = 3000;
const HUNCH = 0.04;
const TAG_REACH = 2.2;

export const enum Seek {
  Count = 1,
  Go = 2,
  /** Time is up and somebody is still a lantern. */
  Hidden = 3,
  AllFound = 4,
  /** Nobody hid, or the seeker left. */
  Off = 5,
}

export interface Hider {
  id: number;
  x: number;
  y: number;
  disguised: boolean;
  /** When they last moved. */
  movedAt: number;
}

export interface SeekField {
  /** Players outdoors. */
  players(): Hider[];
  /** Where the seeker is, or null if they have gone. */
  seekerAt(id: number): { x: number; y: number } | null;
  /** Ask a resident to go somewhere; only used when the seeker is one. */
  send(id: number, x: number, y: number): void;
  dismiss(id: number): void;
  tell(phase: Seek, seeker: number, x: number, y: number): void;
  tag(seeker: number, victim: number, x: number, y: number): void;
}

export class HideSeek {
  seeker = 0;
  phase: Seek | 0 = 0;
  readonly hiding = new Set<number>();
  private resident = false;
  private until = 0;
  private walkAt = 0;
  private x = 0;
  private y = 0;

  constructor(private readonly field: SeekField, private readonly rnd: () => number = Math.random) {}

  get busy(): boolean {
    return this.phase !== 0;
  }

  /** `cx, cy`: where it was proposed. Everybody near there plays, wherever the seeker is coming from. */
  start(seeker: number, resident: boolean, now: number, cx: number, cy: number): boolean {
    const at = this.field.seekerAt(seeker);
    if (this.busy || !at) return false;
    this.seeker = seeker;
    this.resident = resident;
    this.phase = Seek.Count;
    this.until = now + COUNT_MS;
    this.x = cx;
    this.y = cy;
    this.hiding.clear();
    // She counts on the way over, with her eyes mostly shut
    const d = Math.hypot(at.x - cx, at.y - cy);
    const k = d > 9 ? 9 / d : 1;
    if (resident) this.field.send(seeker, cx + (at.x - cx) * k, cy + (at.y - cy) * k);
    this.field.tell(Seek.Count, seeker, cx, cy);
    return true;
  }

  private stop(phase: Seek): void {
    this.field.tell(phase, this.seeker, this.x, this.y);
    if (this.resident) this.field.dismiss(this.seeker);
    this.phase = 0;
    this.seeker = 0;
    this.hiding.clear();
  }

  private find(id: number, x: number, y: number): void {
    this.hiding.delete(id);
    this.field.tag(this.seeker, id, x, y);
    if (this.hiding.size === 0) this.stop(Seek.AllFound);
  }

  /** A player who is seeking points at something. */
  point(seeker: number, victim: number): boolean {
    if (this.phase !== Seek.Go || seeker !== this.seeker || !this.hiding.has(victim)) return false;
    const at = this.field.seekerAt(seeker);
    const v = this.field.players().find((p) => p.id === victim);
    if (!at || !v || Math.hypot(at.x - v.x, at.y - v.y) > TAG_REACH) return false;
    this.find(victim, v.x, v.y);
    return true;
  }

  tick(now: number): void {
    if (!this.phase) return;
    const at = this.field.seekerAt(this.seeker);
    if (!at) return this.stop(Seek.Off);
    const players = this.field.players().filter((p) => p.id !== this.seeker);
    if (this.phase === Seek.Count) {
      if (now < this.until) return;
      for (const p of players) if (p.disguised && Math.hypot(p.x - this.x, p.y - this.y) <= SEEK_RANGE) this.hiding.add(p.id);
      if (this.hiding.size === 0) return this.stop(Seek.Off);
      this.phase = Seek.Go;
      this.until = now + SEEK_MS;
      this.walkAt = 0;
      this.field.tell(Seek.Go, this.seeker, this.x, this.y);
      return;
    }
    for (const id of [...this.hiding]) if (!players.some((p) => p.id === id)) this.hiding.delete(id);
    if (this.hiding.size === 0) return this.stop(Seek.Off);
    if (now >= this.until) return this.stop(Seek.Hidden);
    if (!this.resident) return;
    const left = (this.until - now) / SEEK_MS;
    const hiders = players.filter((p) => this.hiding.has(p.id));
    for (const p of hiders) {
      const d = Math.hypot(p.x - at.x, p.y - at.y);
      if ((d < SNIFFS && now >= this.until - SEEK_MS + GRACE_MS) || (d < SEES_MOVING && now - p.movedAt < 400) || (d < SEES_PEOPLE && !p.disguised)) return this.find(p.id, p.x, p.y);
    }
    if (now < this.walkAt) return;
    // She has a nose, and it gets better: round and round somebody, a little closer each time, and now and then
    // straight across on a hunch
    this.walkAt = now + 3000;
    const p = hiders[Math.floor(this.rnd() * hiders.length)]!;
    const r = 4.4 + 4 * left;
    const a = Math.atan2(at.y - p.y, at.x - p.x) + (this.rnd() < HUNCH ? Math.PI : (this.rnd() - 0.5) * 2.2);
    this.field.send(this.seeker, p.x + Math.cos(a) * r, p.y + Math.sin(a) * r);
  }
}
