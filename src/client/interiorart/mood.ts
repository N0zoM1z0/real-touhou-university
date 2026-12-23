/** What a room that is really an outdoors wants to know every frame. `main.ts` writes it, the art packs read it. */
import type { Side } from "../../shared/lost";

export const mood = {
  /** Campus minute of the day, and the day. */
  minute: 720,
  day: 0,
  /** Seconds on the server clock. */
  clock: 0,
  /** Our own player, in room pixels. */
  px: 0,
  py: 0,
  moving: false,
  /** In the forest: the side that leads on, how it shows, and how often we have come round again. */
  way: null as Side | null,
  clue: 0,
  rounds: 0,
  /** How far off the ground we are, in pixels. */
  lift: 0,
  /** On the stairs of the Netherworld: how much of the way up has been taken away again, in room pixels. */
  climbed: 0,
  /** What the curtain between two rooms is made of. */
  curtain: "#0c0a09",
};
