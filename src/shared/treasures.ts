/**
 * Five impossible requests (`treasures.ts`). Kaguya has been asking for the same five things for thirteen hundred years,
 * and the campus has been dropping things about as good as those for nearly as long. On the wire it is one small number:
 * which of the five somebody is carrying, and whether they are wearing what comes of it.
 */
export interface Treasure {
  /** What she asked for. */
  asked: string;
  /** What there is. */
  found: string;
  x: number;
  y: number;
  clue: string;
  /** On picking it up. */
  picked: string;
  verdict: string;
}

export const FIVE: readonly Treasure[] = [
  {
    asked: "The Stone Begging Bowl of the Buddha", found: "a chipped lamprey bowl", x: -9, y: -13,
    clue: "Near the Night Sparrow, where nobody ever washes up.",
    picked: "A chipped bowl. It has been begging for something, mostly soap.",
    verdict: "“It is supposed to glow with a holy light. …It is glowing *slightly*. What was in it?”",
  },
  {
    asked: "A Jewelled Branch from Hōrai", found: "a twig with fairy lights", x: -2, y: -20,
    clue: "Under the festival tower, among the leftover decorations.",
    picked: "A twig, wound with fairy lights. Two of them still work.",
    verdict: "“Roots of silver, stem of gold, fruit of… is that a *battery*? I have one of these at home. Mine flickers less.”",
  },
  {
    asked: "The Robe of the Fire-Rat", found: "an oven glove", x: 21, y: 11,
    clue: "Outside the kappa workshop, where things are proved to be fireproof.",
    picked: "An oven glove. The label says: *fireproof (one side)*.",
    verdict: "“We shall have to test it. Mokou! MOKOU! …It passed. The table did not.”",
  },
  {
    asked: "The Jewel from a Dragon's Neck", found: "a glass marble", x: 8, y: -6,
    clue: "At the feet of the Dragon God, who drops things.",
    picked: "A glass marble with five colours in it. The statue looks the other way.",
    verdict: "“Five colours. I counted. Did you fight for it?” You say that the Dragon was asleep. “They always say that.”",
  },
  {
    asked: "The Easy-Delivery Shell of the Swallow", found: "a pistachio shell", x: 6, y: -22,
    clue: "Under the eaves of the Suzunaan, below the nest.",
    picked: "A pistachio shell. A swallow looks down at you with great suspicion.",
    verdict: "“The last man who tried this fell off a roof. You bent down.” She turns it over. “…It is *salted*.”",
  },
];

/** `a` of a "gift": a bit for each of the five, and one for the end of it. */
export const ALL_FIVE = 31;
export const CROWN = 32;
export const PICK_REACH = 1.7;
