import { INPUT_CODES, SpellSim, type SpellCard } from "../src/shared/spellcard";

/** Receding-horizon player: hold each move for a few frames, look ahead, prefer survival then room to breathe. */
export function solve(card: SpellCard, horizon: number, hold = 6): Uint8Array | null {
  const real = new SpellSim(card);
  const look = new SpellSim(card);
  const out = new Uint8Array(real.total);
  while (!real.over) {
    let best = 0;
    let bestScore = -Infinity;
    for (let code = 0; code < INPUT_CODES; code++) {
      if (code === 9) continue;
      look.copyFrom(real);
      let f = 0;
      for (; f < horizon && !look.over; f++) look.step(f < hold * 2 ? code : code >= 9 ? 9 : 0);
      const survived = look.hit ? f : horizon;
      const room = -Math.abs(look.px - 144) * 0.02 - Math.abs(look.py - 330) * 0.03 - (look.graze - real.graze) * 0.05;
      const score = survived * 10 + room;
      if (score > bestScore) { bestScore = score; best = code; }
    }
    for (let i = 0; i < hold && !real.over; i++) { out[real.frame] = best; real.step(best); }
  }
  return real.cleared ? out : null;
}
