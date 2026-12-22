/**
 * Residents with somewhere to be and something to get there on (`commute.ts`). Each does it once a day, if they are
 * free; whoever stops one for a chat makes them later still.
 */
import type { TownGrid } from "./grid";
import type { NpcSystem } from "./npc";
import { Ride } from "./rides";

interface Leg {
  x: number;
  y: number;
  /** Not before this minute of the day. */
  at?: number;
  say?: string;
}

export interface Commute {
  who: string;
  ride: Ride;
  /** Tiles a second. */
  pace: number;
  /** Minute of the day. */
  start: number;
  legs: ReadonlyArray<Leg>;
  /** On arrival. */
  end: string;
  /** Arrives into something rather than at it. */
  crash?: boolean;
}

const at = (h: number, m: number) => h * 60 + m;

export const COMMUTES: ReadonlyArray<Commute> = [
  {
    who: "marisa", ride: Ride.Broom, pace: 8.5, start: at(9, 35), end: "Made it! What do you mean, twenty past?",
    legs: [
      { x: -7, y: -21, say: "Just off to borrow something. Back before the bell, ze!" },
      { x: -31, y: 18, at: at(10, 15), say: "Is that the BELL? Late, late, late!" },
    ],
  },
  {
    who: "sanae", ride: Ride.Scooter, pace: 7, start: at(14, 5), crash: true, end: "That tree was not there yesterday.",
    legs: [{ x: 31, y: 16, say: "I have a licence! From outside! It still counts!" }],
  },
  {
    who: "chen", ride: Ride.Orb, pace: 8, start: at(15, 30), end: "…Everything is still going round.",
    legs: [
      { x: 8, y: 6, say: "I can't stop! I don't want to stop!" },
      { x: -10, y: -6 },
      { x: 8, y: -6, say: "Wheeeee!" },
      { x: 8, y: 10 },
    ],
  },
  {
    who: "reisen", ride: Ride.Barrow, pace: 5, start: at(16, 0), end: "Two boxes short. I am not going back.",
    legs: [
      { x: 8, y: -14, say: "Medicine! Mind your toes!" },
      { x: -7, y: -14, say: "Next house! Mind your toes again!" },
    ],
  },
];

/** Real time before somebody stuck gives up and walks. */
const PATIENCE_MS = 45_000;
/** Minutes after the start of it in which they may still set off: long enough to wait for a cable car, ride it and get off. */
const WINDOW = 80;

interface Going {
  c: Commute;
  leg: number;
  said: boolean;
  since: number;
}

export interface CommuteHooks {
  say(id: number, text: string): void;
  crash(id: number, x: number, y: number): void;
}

export class Commuters {
  private readonly going = new Map<number, Going>();
  private readonly done = new Map<Commute, number>();

  constructor(private readonly npcs: NpcSystem, private readonly hooks: CommuteHooks) {}

  has(id: number): boolean {
    return this.going.has(id);
  }

  reset(): void {
    this.going.clear();
    this.done.clear();
  }

  tick(day: number, minute: number, now: number, grid: TownGrid): void {
    for (const c of COMMUTES) {
      if (minute < c.start || minute >= c.start + WINDOW || this.done.get(c) === day) continue;
      const npc = this.npcs.byChar(c.who).find((n) => this.npcs.canRide(n));
      if (!npc) continue;
      this.done.set(c, day);
      this.going.set(npc.id, { c, leg: 0, said: false, since: now });
      this.npcs.mount(npc.id, c.ride, now);
    }
    for (const [id, g] of this.going) {
      const npc = this.npcs.npcs.get(id);
      const leg = g.c.legs[g.leg];
      if (!npc || npc.absent || !leg) {
        this.off(id, now);
        continue;
      }
      // Somebody has stopped them for a chat, or it is not time yet
      if (npc.talkWithId !== 0 || (leg.at !== undefined && minute < leg.at)) {
        g.since = now;
        continue;
      }
      if (!g.said) {
        g.said = true;
        g.since = now;
        if (leg.say) this.hooks.say(id, leg.say);
      }
      const near = !npc.moving && Math.hypot(npc.x - leg.x, npc.y - leg.y) < (npc.stationary && g.leg === g.c.legs.length - 1 ? 0.5 : 2.2);
      if (!near && now - g.since < PATIENCE_MS) {
        this.npcs.errand(id, leg.x, leg.y, g.c.pace);
        continue;
      }
      g.leg++;
      g.said = false;
      if (g.leg < g.c.legs.length) continue;
      this.off(id, now);
      if (npc.stationary && !near) {
        // Never leave a desk empty
        this.npcs.setAbsent(npc, true, grid, now);
        this.npcs.setAbsent(npc, false, grid, now);
      }
      this.hooks.say(id, g.c.end);
      if (g.c.crash && near) this.hooks.crash(id, npc.x, npc.y);
    }
  }

  private off(id: number, now: number): void {
    this.going.delete(id);
    this.npcs.errands.delete(id);
    this.npcs.mount(id, Ride.Foot, now);
  }
}
