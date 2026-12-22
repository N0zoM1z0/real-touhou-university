/**
 * Two things with a note on them asking you not to (`pranks.ts`): the rope that hangs out of Yukari's gap, and the
 * campus on Alice's garden table. The server decides who gets it and where; every browser decides whether its own
 * player was standing there.
 */
export const ROPE = { x: 10, y: -14 };
export const TABLE = { x: -32, y: -4 };
/** Close enough to reach either. */
export const REACH = 3.2;

/** From the pull to the washbasin's arrival. Its shadow is there first. */
export const BASIN_MS = 1500;
export const ROPE_REST_MS = 3200;
/** How far away the unlucky one may be. */
export const BASIN_RANGE = 8;
/** Under it. */
export const BASIN_HIT = 0.85;

/** From the poke to the finger touching the ground. */
export const FINGER_MS = 1150;
/** How long it stays, and how long it takes to go. */
export const FINGER_STAY_MS = 450;
export const FINGER_GO_MS = 650;
export const POKE_REST_MS = 4500;
/** Right under it, and near enough to be knocked over. */
export const FINGER_FLAT = 0.9;
export const FINGER_WIDE = 2.7;
/** Poke this close to yourself and it comes down gently, behind you. */
export const FINGER_SELF = 2.5;

/** Whose turn it is. Whoever pulled is in the hat only once; everybody else, twice. */
export function unlucky(puller: number, others: readonly number[], rnd: () => number): number {
  const hat = [puller, ...others, ...others];
  return hat[Math.min(hat.length - 1, Math.floor(rnd() * hat.length))]!;
}
