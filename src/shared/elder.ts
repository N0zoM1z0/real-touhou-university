/**
 * Deterministic creation/claim tie-breaker (inspired by Spawn's `kernel:elder`).
 * Pairs monotonic tick/sequence numbers with deterministic player-line ranks so
 * simultaneous actions on the same tick resolve identically on every client & server.
 */
export interface ElderStamp {
  tick: number;
  seq: number;
  rank: number; // deterministic player/entity rank (e.g. session order or ID)
}

export class ElderClock {
  private seq = 0;

  next(tick: number, rank: number): ElderStamp {
    return { tick, seq: ++this.seq, rank };
  }

  static compare(a: ElderStamp, b: ElderStamp): number {
    if (a.tick !== b.tick) return a.tick - b.tick;
    if (a.rank !== b.rank) return a.rank - b.rank;
    return a.seq - b.seq;
  }
}
