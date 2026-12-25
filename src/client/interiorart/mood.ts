/** What a room that is really an outdoors wants to know every frame. `main.ts` writes it, the art packs read it. */
import { BOARDS, VASES } from "../../shared/cloth";
import type { Side } from "../../shared/lost";
import { MATS } from "../../shared/mats";
import { Hush } from "../../shared/pillows";
import { FLOOR_MATS } from "../../shared/prayer";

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
  /** In Eientei's corridor: until when each board has no grip, and until when a vase is not a vase. */
  shine: new Float64Array(BOARDS),
  broken: new Float64Array(VASES.length),
  /** In its garden: where somebody spun over the gravel. */
  marks: [] as Array<{ x: number; y: number; until: number }>,
  /** In Flandre's cellar: how dark it is, from 0 to 1. */
  dark: 0,
  /** And who is looking out of the pictures meanwhile, in room pixels, two numbers each. */
  eyes: [] as number[],
  /** In the ballroom: the ball of dark, in room pixels, whether we are in it, and who is looking out of it: x, y, whose, which way, how wide. */
  orb: { x: 0, y: 0, r: 0, inside: false },
  stares: [] as number[],
  /** How scarlet it has got, from 0 to 1, how fast the floor goes round, and by how much. */
  scarlet: 0,
  spun: 0,
  /** Over the lake: how much of the other side has come into view. */
  shore: 0,
  /** In Yukari's house: which room each mat is in (-1: up on somebody's head), and since when. */
  mats: Array.from({ length: MATS }, () => ({ room: -1, at: 0 })),
  /** In the Hakurei Shrine: when each mat was turned (below 0: when it was turned back; 0: long ago). */
  turned: new Float64Array(FLOOR_MATS),
  /** In Suzunaan: what has been printed on the big sheet so far. */
  sheet: null as HTMLCanvasElement | null,
  /** And whether we have the novel that stands on the table there. */
  lent: false,
  /** In the Hieda hall, and at the Night Sparrow: how dark it is, from 0 to 1. */
  gloom: 0,
  /** Behind the paper after lights out. */
  hush: { state: Hush.Fight as Hush, at: 0, ms: 0, left: false },
};
