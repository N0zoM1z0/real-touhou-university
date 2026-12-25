/**
 * Whoever is pointed at confesses (`novel.ts`). A mystery by Agatha Chris Q, read aloud: the light goes out, and when it
 * comes on again somebody is lying there. Anybody may point at anybody, and whoever is pointed at confesses, at length,
 * because that is how it is done. All but one of them are wrong about what they did it with, or when.
 */
import { hash, tenth } from "./field";
import type { Tenant } from "./household";
import type { Rite, RoomField } from "./oldhall";
import type { ToyAsk, ToyEvent } from "./toys";

/** Where the manuscript is: on Akyuu's side of the hall. */
export const DESK = { x: 17, y: 4 } as const;
export const DESK_REACH = 1.4;
/** Everybody who was in the house that night, and where they stand. */
export const CAST = [{ x: 6, y: 8 }, { x: 9, y: 8 }, { x: 12.5, y: 8 }, { x: 15.5, y: 8 }] as const;
/** Who it is, if nobody else can be spared. */
export const COUNT = { x: 11, y: 5 } as const;
export const WEAPONS = 8, HOURS = 8, MOTIVES = 12;
export const DARK_MS = 3200;
export const CONFESS_MS = 7600;
export const NOVEL_SEC = 150;
/** So many wrong ones, and the book ends. */
export const TRIES = 2;
export const POINT_REACH = 2.6;

export const enum Novel {
  /** Asked. Told: the light is out. */
  Dark = 1,
  /** Told: there lies `id` (0: the Count). `to` is the seed, `tx` how many wrong arrests so far, `at` seconds are left. `list`: who is suspected, in order. */
  Body = 2,
  /** Asked and told: `id` points at suspect `to`. Told with `at`: so many seconds they have been confessing. */
  Point = 3,
  /** Asked and told: `id` has suspect `to` taken away. `tx` 1: and is right. */
  Arrest = 4,
  /** Told: `to` 1: solved, 2: wrong once too often, 3: nobody ever found out, 4: the body has got up and gone. */
  Over = 5,
  /** Asked, by the body: I would like to go now. */
  Up = 6,
}

export interface Account {
  readonly weapon: number;
  readonly hour: number;
  readonly motive: number;
}

/** What happened, and what each of `n` people will say. Only one of them has it right. */
export function caseOf(seed: number, n: number): { truth: Account; culprit: number; said: Account[] } {
  const pick = (k: number, of: number) => Math.floor(hash(seed, k) * of);
  const truth = { weapon: pick(1, WEAPONS), hour: pick(2, HOURS), motive: pick(3, MOTIVES) };
  const culprit = pick(4, Math.max(1, n));
  const said = Array.from({ length: n }, (_, i): Account => {
    const motive = (truth.motive + i * 5) % MOTIVES;
    if (i === culprit) return { ...truth, motive };
    const weapon = (truth.weapon + 1 + pick(10 + i, WEAPONS - 1)) % WEAPONS, hour = (truth.hour + 1 + pick(40 + i, HOURS - 1)) % HOURS;
    // Half right is more convincing than wrong
    const half = hash(seed, 70 + i);
    return { weapon: half < 0.4 ? truth.weapon : weapon, hour: half >= 0.4 && half < 0.8 ? truth.hour : hour, motive };
  });
  return { truth, culprit, said };
}

export class Mystery implements Rite {
  private state: "shut" | "dark" | "open" = "shut";
  seed = 0;
  body = 0;
  /** The four of the cast are -1 to -4. */
  suspects: number[] = [];
  wrong = 0;
  private darkUntil = 0;
  private until = 0;
  private by = 0;
  accused = -1;
  private accusedAt = -Infinity;
  private readonly heard = new Set<number>();
  /** Taken away, and it was not them. */
  private readonly gone = new Set<number>();

  constructor(private readonly f: RoomField, private readonly quiet: () => boolean) {}

  get busy(): boolean {
    return this.state !== "shut";
  }

  private ev(a: Novel, s: Tenant | null, more: Partial<ToyEvent> = {}): ToyEvent {
    return { k: "novel", id: s?.id ?? 0, skin: s?.skinIdx ?? 0, x: tenth(s?.x ?? COUNT.x), y: tenth(s?.y ?? COUNT.y), a, ...more };
  }

  private who(id: number): Tenant | null {
    for (const s of this.f.souls()) if (s.id === id) return s;
    return null;
  }

  ask(s: Tenant, msg: ToyAsk, now: number): void {
    if (msg.a === Novel.Dark) this.begin(s, now);
    if (this.state !== "open") return;
    if (msg.a === Novel.Up && s.id === this.body) return this.over(4);
    if (s.id === this.body) return;
    const to = (msg.to ?? -1) | 0, id = this.suspects[to];
    if (id === undefined || id === s.id || this.gone.has(to)) return;
    const at = id < 0 ? CAST[-1 - id]! : this.who(id);
    if (!at || Math.hypot(at.x - s.x, at.y - s.y) > POINT_REACH + 0.5) return;
    if (msg.a === Novel.Point) {
      if (now - this.accusedAt < CONFESS_MS && this.accused >= 0) return;
      this.accused = to;
      this.accusedAt = now;
      this.heard.add(to);
      this.f.tell(this.ev(Novel.Point, s, { to, at: 0 }));
    } else if (msg.a === Novel.Arrest && this.heard.has(to)) this.arrest(s, to);
  }

  private begin(s: Tenant, now: number): void {
    if (this.busy || !this.quiet() || Math.hypot(s.x - DESK.x, s.y - DESK.y) > DESK_REACH + 0.5) return;
    this.state = "dark";
    this.by = s.id;
    this.seed = Math.floor(now) % 100_000;
    this.darkUntil = now + DARK_MS;
    this.f.tell(this.ev(Novel.Dark, s));
  }

  private opens(now: number): void {
    const here = [...this.f.souls()], others = here.filter((s) => s.id !== this.by);
    // Whoever is reading has to be able to go on reading
    this.body = others.length ? others[Math.floor(hash(this.seed, 99) * others.length)]!.id : 0;
    const alive = here.filter((s) => s.id !== this.body).slice(0, 6);
    // Nobody can point at themselves, so it takes two
    this.suspects = [-1, -2, -3, -4, ...(alive.length > 1 ? alive.map((s) => s.id) : [])];
    this.state = "open";
    this.wrong = 0;
    this.accused = -1;
    this.accusedAt = -Infinity;
    this.heard.clear();
    this.gone.clear();
    this.until = now + NOVEL_SEC * 1000;
    this.f.tell(this.found(now));
  }

  private found(now: number): ToyEvent {
    return this.ev(Novel.Body, this.body ? this.who(this.body) : null, { to: this.seed, tx: this.wrong, at: Math.max(1, Math.ceil((this.until - now) / 1000)), list: [...this.suspects] });
  }

  private arrest(s: Tenant, to: number): void {
    const right = caseOf(this.seed, this.suspects.length).culprit === to;
    this.f.tell(this.ev(Novel.Arrest, s, { to, tx: right ? 1 : 0 }));
    if (right) return this.over(1);
    this.gone.add(to);
    this.accused = -1;
    this.accusedAt = -Infinity;
    if (++this.wrong >= TRIES) this.over(2);
  }

  private over(how: number): void {
    const culprit = this.state === "open" ? caseOf(this.seed, this.suspects.length).culprit : 0;
    this.state = "shut";
    this.body = 0;
    this.f.tell(this.ev(Novel.Over, null, { to: how, tx: culprit }));
  }

  tick(_dt: number, now: number): void {
    if (this.state === "shut") return;
    if ([...this.f.souls()].length === 0) return this.over(3);
    if (this.state === "dark" && now >= this.darkUntil) this.opens(now);
    else if (this.state === "open" && now > this.until) this.over(3);
  }

  greet(now: number): ToyEvent[] {
    if (this.state !== "open") return [];
    const age = (now - this.accusedAt) / 1000;
    return [this.found(now), ...(this.accused >= 0 && age * 1000 < CONFESS_MS ? [this.ev(Novel.Point, null, { to: this.accused, at: tenth(age) })] : [])];
  }

  left(id: number): void {
    if (this.state === "open" && id === this.body) return this.over(4);
    // If it was them, nobody will ever know
    if (this.state === "open" && this.suspects[caseOf(this.seed, this.suspects.length).culprit] === id) this.over(3);
  }
}
