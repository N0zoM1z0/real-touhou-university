/**
 * The abandoned train (`train.ts`): out of one gap, along the south road, into another. It runs on the server clock, so
 * it is in the same place for everybody and nobody has to be told about it.
 */
export const TRAIN_Y = -6;
export const TRAIN_FROM = -36.5;
export const TRAIN_TO = 24.5;
/** Front to back, both carriages. */
export const TRAIN_LENGTH = 6.6;
/** Whom passengers say they hold on to. */
export const TRAIN_ID = -1;
const PERIOD = 200;
const HALT = -27.5;
const ARRIVE = 3;
const WAIT = 16;
const TOP = 9;
const ACCEL = 3;
const RUN_UP = TOP / ACCEL;
/** Quiet for this long after the server starts. */
const FIRST = 60;

export interface TrainPose {
  /** The front of it. */
  x: number;
  moving: boolean;
  /** Seconds since it came out of the gap. */
  into: number;
}

export function trainAt(clockSec: number): TrainPose | null {
  if (clockSec < FIRST) return null;
  const into = (clockSec - FIRST) % PERIOD;
  if (into < ARRIVE) {
    const u = 1 - (1 - into / ARRIVE) ** 2;
    return { x: TRAIN_FROM + (HALT - TRAIN_FROM) * u, moving: true, into };
  }
  const t = into - ARRIVE - WAIT;
  if (t < 0) return { x: HALT, moving: false, into };
  const x = HALT + (t < RUN_UP ? (ACCEL * t * t) / 2 : (TOP * RUN_UP) / 2 + TOP * (t - RUN_UP));
  return x > TRAIN_TO + TRAIN_LENGTH ? null : { x, moving: true, into };
}

/** Close enough to be on it, give or take `slack` tiles of delay. */
export function onTrain(clockSec: number, x: number, y: number, slack: number): boolean {
  const t = trainAt(clockSec);
  return t !== null && Math.abs(y - TRAIN_Y) < 1.5 + slack / 2 && x < t.x + slack && x > t.x - TRAIN_LENGTH - slack;
}
