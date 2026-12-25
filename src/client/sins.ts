/** What one has on one's conscience today (`sins.ts`). Komachi rows over it, and Reimu finds it out by accident. */
import { WIDEST } from "../shared/ferry";
import { readDiary } from "./diary";
import type { Deed } from "./mischief_text";

/** Nobody has more than this many of the same on their conscience. */
const EACH = 5;
/** What it is called on the river. Whatever is not here does not count. */
export const SINS: Partial<Record<Deed, string>> = {
  headbutt: "a headbutt", pitfall: "a hole you dug", catapult: "the catapult", fail: "a failed exam", wrong: "the wrong culprit", remedial: "nine, nine, nine", lost: "a lie about a toaster",
  lake: "that compliment", flop: "a belly-flop", bench: "a stolen bench", basin: "the basin", rope: "a bell rope", horseyear: "a year, kept back", trodden: "a very flat student", flat: "being trodden on, on purpose",
  sumo: "a pushed friend", potato: "a hot potato", crocodiles: "a tall story", bamboo: "a bent stalk", beaker: "what was in the beaker", mochi: "sticky fingers", stairs: "the stairs", tray: "somebody's dinner",
  doodle: "a doodle on a face", trim: "a hedge", sheet: "a borrowed sheet", dinner: "seconds, and thirds", spring: "a whole spring", borrow: "a thing you borrowed", here: "“Here!”, for a friend", caught: "“Here!”, twice",
  swap: "a body, not yours", clubs: "eleven leaflets", adult: "being an adult", toppled: "falling over as one", snowball: "a rolled-up friend", head: "a lost head", puffball: "a friend on a string",
  oni: "beans, at somebody", hares: "a queue you jumped", hole: "the other hole", cloth: "a wet floor", again: "again", pillow: "a pillow", smells: "a stolen customer", eaten: "a history", village: "a village, mislaid",
  marked: "red ink", duo: "somebody else's fault", brink: "an accident, passed on", clonk: "a dent in the moon", instant: "a borrowed instant", eleven: "eleven o'clock, for ages", globe: "a shaken globe",
  dome: "a teaspoon of tea", mirror: "a look in the mirror", qi: "a late palm", letters: "a sentence, dropped", paper: "a folded page", shelf: "a book, not returned", framed: "somebody else's alibi", bats: "nine bats",
  dark: "a hand in the dark", satupon: "a friend, sat upon", reported: "sudo", stuck: "a hole in the lawn", trail: "the poor grass", woke: "a girl, woken up", mind: "what you nearly said", slips: "a slip, on a friend's back", lure: "five yen, on a string", prayer: "a friend, hit with a stick", hunch: "everybody on the way there", aloof: "whoever was underneath", roof: "the roof of a shrine", kami: "a god, let in and not asked who", dishes: "a guest, swept out with a broom",
  narrated: "whatever the book said", inked: "your face, on a wall", karuta: "an elbow, on the way to a card", scroll: "a scroll, let go of", confessed: "somebody who only stood there", flower: "Hana-chan", petal: "a petal, on somebody else's shoe", parasol: "whoever was in front of it", encore: "a trumpet, at length", seeds: "a flower, in a friend's ear",
  printed: "all of it, in the paper", legs: "a long walk, on a friend", shout: "what you said, from up there", late: "eight other periods", ladle: "a ladle",
  scooped: "a goldfish, in a bag", drum: "a drum that you started", hotpot: "a boot, in the soup", sold: "a price, and somebody paid it", heap: "the one thing that was holding it up", vault: "five frogs", claw: "somebody soft, won and not fed", sneeze: "a whole library, for a moment",
};
const ALL = Object.keys(SINS) as Deed[];

export function conscience(): number {
  const diary = readDiary();
  let n = 0;
  for (const deed of ALL) n += Math.min(EACH, diary[deed] ?? 0);
  // Reimu has put in a word
  return Math.max(0, Math.min(WIDEST, n - Math.min(EACH, diary.coin ?? 0)));
}

/** The one there is most of, by number. 0: nothing. */
export function worst(): number {
  const diary = readDiary();
  let most = 0, at = 0;
  ALL.forEach((d, i) => {
    const n = diary[d] ?? 0;
    if (n > most) [most, at] = [n, i + 1];
  });
  return at;
}

export const sinOf = (i: number): string | null => SINS[ALL[i - 1]!] ?? null;
