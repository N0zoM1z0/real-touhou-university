/**
 * The Weekly Incident: one mystery per calendar week, the same for everybody, generated from the week number alone.
 *
 * Three clues describe the culprit (hat, hair, wings or tail) and two testimonies clear innocent suspects. Together
 * they always leave exactly one name, which the tests check for hundreds of weeks.
 */
import { routineStops } from "./routines";
import { makeEmitter, PRESETS, sanitizeCard, type Emitter, type SpellCard } from "./spellcard";

export type Hair = "pale" | "dark" | "vivid";

export interface Suspect {
  id: string;
  name: string;
  hat: boolean;
  hair: Hair;
  /** Wings, a tail or animal ears */
  feral: boolean;
  /** Fixed post, for characters who do not wander */
  post?: string;
  confession: string;
}

const s = (id: string, name: string, hat: boolean, hair: Hair, feral: boolean, confession: string, post?: string): Suspect => ({ id, name, hat, hair, feral, confession, post });

export const SUSPECTS: ReadonlyArray<Suspect> = [
  s("marisa", "Marisa", true, "pale", false, "I was only borrowin' it! Everybody gets it back when I'm dead, ze.", "Seven-Day Magic Lab"),
  s("suwako", "Suwako", true, "pale", false, "Kero! In my day a god could do this on a whim and people said thank you."),
  s("flandre", "Flandre", true, "pale", true, "I was being careful! It is still in one piece. Mostly one."),
  s("ran", "Ran", true, "pale", true, "Lady Yukari told me to tidy up. She did not say whose."),
  s("sakuya", "Sakuya", false, "pale", false, "I stopped time to clean, and forgot where things went. It has never happened before. You will not repeat it."),
  s("alice", "Alice", false, "pale", false, "It was one of the dolls. I am proud and also very sorry."),
  s("youmu", "Youmu", false, "pale", false, "Lady Yuyuko asked for a snack. I may have misheard. I cut first and asked later."),
  s("mokou", "Mokou", false, "pale", false, "Thought Kaguya was hiding in there. She wasn't. This time.", "False Clearing (Bamboo Forest)"),
  s("rinnosuke", "Rinnosuke", false, "pale", false, "I appraised it as abandoned. My ability tells me a thing's use, not its owner.", "Kourindou Appraisal"),
  s("remilia", "Remilia", true, "vivid", true, "Fate demanded it. I merely arranged for fate to be entertained."),
  s("mystia", "Mystia", true, "vivid", true, "I needed something to keep the lamprey warm! It smelled wonderful, ask anyone.", "Mystia's Night Sparrow"),
  s("nitori", "Nitori", true, "vivid", false, "It's an upgrade! Version two will also have a lid.", "Kappa Joint Workshop"),
  s("meiling", "Meiling", true, "vivid", false, "I was guarding it. With my eyes closed. For better focus.", "Scarlet Annex Gate"),
  s("yuyuko", "Yuyuko", true, "vivid", false, "Oh my. I thought it was dessert."),
  s("reisen", "Reisen", false, "vivid", true, "Master needed a sample. I panicked and took the whole thing."),
  s("cirno", "Cirno", false, "vivid", true, "I did it because I'm the strongest! Also the smartest! You'd never have caught me if I hadn't told you!", "Cirno's Ice Fairy Islet"),
  s("sanae", "Sanae", false, "vivid", false, "It was a miracle! Miracles don't need permits. Do they?"),
  s("akyuu", "Akyuu", false, "vivid", false, "History needed a better chapter this week, so I helped it along."),
  s("kaguya", "Kaguya", false, "dark", false, "Call it the Sixth Impossible Request. You solved it, so I suppose I must marry you. No? Good."),
  s("chen", "Chen", true, "dark", true, "It moved! When something moves you have to pounce on it. That's the rule!"),
];

export interface Witness {
  id: string;
  name: string;
  place: string;
}

export const WITNESSES: ReadonlyArray<Witness> = [
  { id: "reimu", name: "Reimu", place: "Hakurei Shrine & Main Gate" },
  { id: "yukari", name: "Yukari", place: "Boundary Hall Grand Plaza" },
  { id: "keine", name: "Keine", place: "Hieda History Hall" },
  { id: "patchouli", name: "Patchouli", place: "Misty Lake Library" },
  { id: "eirin", name: "Eirin", place: "Eientei Lunar Clinic" },
  { id: "aya", name: "Aya", place: "Bunbunmaru Tengu Press" },
  { id: "kosuzu", name: "Kosuzu", place: "Suzunaan Bookshop" },
];

interface Plot {
  title: string;
  scene: string;
  when: string;
  minute: number;
  story: string;
}

const PLOTS: ReadonlyArray<Plot> = [
  { title: "The Silent Morning", scene: "Scarlet Clock Tower", when: "before the first bell", minute: 480, story: "The clapper of the clock tower bell is gone. Someone has replaced it with a very ripe daikon. The bell now goes *thup*." },
  { title: "The Great Cucumber Drought", scene: "Kappa Joint Workshop", when: "during 3rd Period", minute: 830, story: "Forty-one cucumbers have vanished from the Kappa Workshop's strategic reserve. A receipt was left behind. It says *IOU everything*." },
  { title: "The Rainbow Shelving", scene: "Misty Lake Library", when: "during 2nd Period", minute: 640, story: "Every book in the library has been reshelved by colour. It is beautiful. Patchouli has not blinked since." },
  { title: "The Dragon's New Moustache", scene: "Dragon God Square", when: "over lunch", minute: 750, story: "The Dragon God statue woke up with a curly moustache in permanent ink. The weather forecast has been smug all day." },
  { title: "The Page That Drew Back", scene: "Hieda History Hall", when: "during 1st Period", minute: 560, story: "One page of the Hieda Chronicle now holds a doodle of a duck. It is a good duck. That is not the point, says Keine." },
  { title: "The Turning of the Sunflowers", scene: "Garden of the Sun", when: "during club activities", minute: 960, story: "Every sunflower in the garden has been turned to face the wrong way. They look embarrassed. Yuuka has been informed." },
  { title: "The Newspaper from Next Tuesday", scene: "Bunbunmaru Tengu Press", when: "during 2nd Period", minute: 660, story: "This morning's Bunbunmaru was printed with next Tuesday's date, and next Tuesday's scandal. Aya wants a name before it happens." },
  { title: "The Lukewarm Onsen", scene: "Hakurei Rear Hot Spring", when: "after dark", minute: 1170, story: "The hot spring has gone lukewarm and there is a tea bag in it. A large one. The tea is reportedly not bad." },
  { title: "The Unscheduled Blossom", scene: "Saigyou Sakura Gazebo", when: "during club activities", minute: 940, story: "The Saigyou sakura bloomed for exactly nine minutes. Somebody watered it with sake. Attendance at club activities reached a record high." },
  { title: "The Drum That Would Not Stop", scene: "Human Village Festival Yagura", when: "after dark", minute: 1230, story: "The festival drum played all night with nobody on the platform. The rhythm was off by one beat, on purpose, every time." },
];

export type Clue =
  | { kind: "scene" | "photo"; text: string }
  | { kind: "witness"; witness: Witness; text: string; clears: string | null };

export interface Incident {
  week: number;
  title: string;
  story: string;
  scene: string;
  when: string;
  suspects: ReadonlyArray<Suspect>;
  culprit: string;
  /** Scene, photo, then three witnesses */
  clues: ReadonlyArray<Clue>;
}

/** Weeks since the epoch, turning over on Monday 00:00 UTC. */
export function weekOf(ms: number): number {
  return Math.floor((ms / 86_400_000 + 3) / 7);
}

type Trait = "hat" | "hair" | "feral";

function describe(trait: Trait, c: Suspect, source: "scene" | "photo" | "witness"): string {
  if (trait === "hat") {
    return {
      scene: c.hat ? "The dust on the low beam has been swept by a brim. Whoever leaned in here was **wearing a hat**." : "The low beam is dusty except where bare hair brushed it. The culprit wore **no hat**.",
      photo: c.hat ? "Developed: a blurred shape leaving in a hurry, one hand **holding on to a hat**." : "Developed: a blurred shape leaving in a hurry, **no hat** on its head.",
      witness: c.hat ? "I only saw them from behind. There was **a hat**, and it did not stop for questions." : "I only saw them from behind. **No hat**. In this sun, too.",
    }[source];
  }
  if (trait === "hair") {
    const seen = { pale: "**pale: blonde, silver or white**", dark: "**dark: black or brown**", vivid: "**a colour no barber admits to**" }[c.hair];
    return {
      scene: `A single hair is caught on the latch. It is ${seen}.`,
      photo: `Developed: mostly thumb, but the hair in the corner is ${seen}.`,
      witness: `Someone ran past me. I noticed the hair. It was ${seen}.`,
    }[source];
  }
  return {
    scene: c.feral ? "A vase was knocked over at hip height, on both sides at once. The culprit has **wings, a tail or animal ears**." : "They squeezed through a very narrow gap and touched nothing. **No wings, no tail, no ears** to catch.",
    photo: c.feral ? "Developed: the shadow on the wall has **more to it than arms and legs**. Wings, a tail or ears." : "Developed: a perfectly ordinary shadow on the wall. **No wings, tail or ears**.",
    witness: c.feral ? "The silhouette had **wings, or a tail, or ears**. I was busy. But something was wagging." : "A plain silhouette. **No wings, no tail, no ears**. Frankly a relief.",
  }[source];
}

const ALIBIS: ReadonlyArray<(n: string, at: string, when: string) => string> = [
  (n, at, when) => `${n}? No. I can vouch for that one: **${n} was at ${at}** ${when}.`,
  (n, at, when) => `You can cross out ${n}. **${n} was at ${at}** ${when}, being loud about it.`,
  (n, at, when) => `Not ${n}. I had my eye on ${at} ${when}, and **${n} never left**.`,
];

function rng(seed: number): () => number {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(list: ReadonlyArray<T>, rnd: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

const looksLike = (a: Suspect, b: Suspect) => a.hat === b.hat && a.hair === b.hair && a.feral === b.feral;

/** Where a suspect would have been at that hour, if somewhere other than the scene. */
function whereabouts(x: Suspect, minute: number, scene: string): string | null {
  const stops = x.post ? [x.post] : routineStops(x.id, minute) ?? [];
  return stops.find((p) => p !== scene) ?? null;
}

export function weeklyIncident(week: number): Incident {
  const n = SUSPECTS.length;
  const mod = (v: number, m: number) => ((v % m) + m) % m;
  // Both lists are walked in coprime strides, so nothing repeats two weeks running
  const plot = PLOTS[mod(week * 3, PLOTS.length)]!;
  const culprit = SUSPECTS[mod(week * 7 + Math.floor(week / n), n)]!;
  const rnd = rng(week + 9);

  const others = shuffled(SUSPECTS.filter((x) => x !== culprit && whereabouts(x, plot.minute, plot.scene) !== null), rnd);
  // One or two lookalikes, so appearances alone cannot settle it
  const doubles = others.filter((x) => looksLike(x, culprit)).slice(0, 1 + Math.floor(rnd() * 2));
  const rest = others.filter((x) => !looksLike(x, culprit)).slice(0, 5 - doubles.length);
  const cleared = [...doubles, ...rest].slice(0, 2);
  const witnesses = shuffled(WITNESSES.filter((w) => w.place !== plot.scene), rnd).slice(0, 3);
  const traits = shuffled<Trait>(["hat", "hair", "feral"], rnd);

  const said: Clue[] = [
    { kind: "witness", witness: witnesses[0]!, clears: null, text: describe(traits[2]!, culprit, "witness") },
    ...cleared.map((x, i): Clue => ({
      kind: "witness", witness: witnesses[i + 1]!, clears: x.id,
      text: ALIBIS[Math.floor(rnd() * ALIBIS.length)]!(x.name, whereabouts(x, plot.minute, plot.scene)!, plot.when),
    })),
  ];
  return {
    week, title: plot.title, story: plot.story, scene: plot.scene, when: plot.when,
    suspects: shuffled([culprit, ...doubles, ...rest], rnd),
    culprit: culprit.id,
    clues: [
      { kind: "scene", text: describe(traits[0]!, culprit, "scene") },
      { kind: "photo", text: describe(traits[1]!, culprit, "photo") },
      ...shuffled(said, rnd),
    ],
  };
}

const duel = (name: string, author: string, ems: Partial<Emitter>[], climax = 20): SpellCard =>
  sanitizeCard({ name, author, skin: 0, duration: 20, climax, seed: 9, emitters: ems.map(makeEmitter) });

/** What each culprit throws at you once accused. Tests prove every one can be cleared. */
const DUELS: Record<string, SpellCard> = {
  suwako: duel("Frog Sign “Pond Rights Dispute”", "Suwako", [
    { shape: 3, kind: 0, color: 3, count: 1, interval: 12, speed: 30, spread: 20 },
    { shape: 0, kind: 5, color: 3, count: 6, interval: 100, speed: 24, spin: 25, start: 4 },
  ]),
  flandre: duel("Taboo “Four of a Kind, One of Them Sorry”", "Flandre", [
    { shape: 0, kind: 0, color: 0, count: 6, interval: 34, speed: 30, spin: 13, offset: 12, mirror: 1 },
    { shape: 4, kind: 2, color: 2, count: 10, interval: 90, speed: 26, spin: 9, start: 8 },
  ]),
  ran: duel("Shikigami’s Shot “Tidy, Tidier, Tidiest”", "Ran", [
    { shape: 0, kind: 1, color: 2, count: 9, interval: 30, speed: 34, spin: 20 },
    { shape: 2, kind: 0, color: 5, count: 3, interval: 80, speed: 32, spread: 8, spin: 0, start: 6 },
  ]),
  alice: duel("Puppeteer Sign “It Was the Doll”", "Alice", [
    { shape: 1, kind: 3, color: 4, count: 5, interval: 40, speed: 32, spread: 20, spin: 0, offset: 16, mirror: 1 },
    { shape: 0, kind: 0, color: 7, count: 10, interval: 70, speed: 26, spin: 12, start: 5 },
  ]),
  youmu: duel("Human Realm Sword “Cut First, Ask Later”", "Youmu", [
    { shape: 1, kind: 3, color: 3, count: 9, interval: 50, speed: 40, spread: 28, spin: 17 },
    { shape: 0, kind: 1, color: 4, count: 10, interval: 64, speed: 26, spin: -14, start: 6 },
  ]),
  mokou: duel("Fire Bird “Wrong Bamboo”", "Mokou", [
    { shape: 2, kind: 4, color: 1, count: 5, interval: 70, speed: 30, spread: 14, spin: 0 },
    { shape: 0, kind: 0, color: 0, count: 9, interval: 40, speed: 28, spin: 16, curve: 10 },
  ]),
  rinnosuke: duel("Appraisal Sign “Use Unknown, Possibly Sharp”", "Rinnosuke", [
    { shape: 0, kind: 5, color: 5, count: 5, interval: 70, speed: 24, spin: 31 },
    { shape: 3, kind: 3, color: 4, count: 1, interval: 14, speed: 30, spread: 12, start: 4 },
  ]),
  remilia: duel("Divine Spear “Fate Would Like a Word”", "Remilia", [
    { shape: 2, kind: 5, color: 0, count: 1, interval: 60, speed: 44, spin: 0 },
    { shape: 0, kind: 1, color: 0, count: 10, interval: 40, speed: 28, spin: 11 },
  ]),
  mystia: duel("Night Bird “Lamprey Will Be Ready Shortly”", "Mystia", [
    { shape: 4, kind: 4, color: 6, count: 10, interval: 56, speed: 28, spin: 14 },
    { shape: 1, kind: 1, color: 1, count: 5, interval: 60, speed: 34, spread: 16, spin: 9, start: 5 },
  ]),
  nitori: duel("Water Sign “Firmware Update, Do Not Unplug”", "Nitori", [
    { shape: 0, kind: 1, color: 4, count: 6, interval: 22, speed: 32, spin: 10, curve: 12 },
    { shape: 0, kind: 0, color: 5, count: 8, interval: 84, speed: 22, spin: -13, start: 8 },
  ]),
  meiling: duel("Colourful Sign “Definitely Awake”", "Meiling", [
    { shape: 4, kind: 1, color: 0, count: 10, interval: 50, speed: 28, spin: 10 },
    { shape: 4, kind: 1, color: 2, count: 10, interval: 50, speed: 28, spin: -10, start: 2 },
    { shape: 4, kind: 1, color: 3, count: 5, interval: 90, speed: 24, spin: 21, start: 10 },
  ]),
  reisen: duel("Lunatic Sign “Sample Size: All of It”", "Reisen", [
    { shape: 1, kind: 1, color: 0, count: 7, interval: 44, speed: 36, spread: 30, spin: 8 },
    { shape: 0, kind: 0, color: 6, count: 10, interval: 72, speed: 24, spin: 15, start: 5, curve: -10 },
  ]),
  sanae: duel("Miracle “Permit Pending”", "Sanae", [
    { shape: 4, kind: 2, color: 3, count: 15, interval: 60, speed: 28, spin: 12 },
    { shape: 3, kind: 2, color: 4, count: 1, interval: 20, speed: 28, spread: 16, start: 6 },
  ]),
  akyuu: duel("Memory Sign “Citation Needed”", "Akyuu", [
    { shape: 0, kind: 1, color: 7, count: 11, interval: 46, speed: 28, spin: 8 },
    { shape: 1, kind: 4, color: 6, count: 4, interval: 80, speed: 30, spread: 14, spin: 0, offset: 14, mirror: 1, start: 6 },
  ]),
  kaguya: duel("Impossible Request “Sixth, Unlisted”", "Kaguya", [
    { shape: 0, kind: 0, color: 2, count: 8, interval: 40, speed: 28, spin: 12, mirror: 1 },
    { shape: 2, kind: 2, color: 7, count: 3, interval: 90, speed: 30, spread: 8, spin: 0, start: 8 },
  ]),
  chen: duel("Oni Sign “It Moved”", "Chen", [
    { shape: 2, kind: 0, color: 3, count: 3, interval: 50, speed: 34, spread: 10, spin: 0 },
    { shape: 0, kind: 1, color: 1, count: 8, interval: 36, speed: 28, spin: 17 },
  ]),
};

export function duelCard(charId: string): SpellCard {
  return DUELS[charId] ?? PRESETS.find((p) => p.charId === charId)!.card;
}
