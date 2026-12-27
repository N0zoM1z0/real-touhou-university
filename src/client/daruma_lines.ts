/** What there is to give up, by the name of the deed in the diary, and a few things that everybody does without being printed. */
import { BOOKS } from "../shared/daruma";

export type Habit = "talk" | "bump" | "show" | "idle";

const LIST: ReadonlyArray<readonly [sash: string, ...deeds: string[]]> = [
  ["", ""],
  ["Every book goes back."],
  ["No more of THAT."],
  ["No more talking.", "talk"],
  ["No more bumping into people.", "bump"],
  ["No more showing off.", "show"],
  ["No more standing about.", "idle"],
  ["No more headbutting the Dean.", "headbutt"],
  ["No more being on time.", "present"],
  ["No more charity.", "coin"],
  ["No more photographs.", "photo"],
  ["No more falling into holes.", "pitfall", "hole", "stuck"],
  ["No more catapults.", "catapult"],
  ["No more belly flops.", "flop"],
  ["No more benches that walk.", "bench"],
  ["No more standing under things.", "basin", "flat", "trodden", "satupon", "mooned"],
  ["No more ropes marked DO NOT PULL.", "rope"],
  ["No more wrestling.", "sumo"],
  ["No more hot potatoes.", "potato"],
  ["No more walking on crocodiles.", "crocodiles"],
  ["No more being thrown by plants.", "bamboo", "sheet"],
  ["No more drinking what is in beakers.", "beaker"],
  ["No more ringing that bell.", "bell"],
  ["No more sticky mochi.", "mochi"],
  ["No more tea trays.", "tray"],
  ["No more moustaches on people.", "doodle"],
  ["No more posing as a shrub.", "pose", "trim"],
  ["No more being dinner.", "dinner", "dome", "eaten"],
  ["No more borrowing people.", "borrow"],
  ["No more answering for others.", "here", "caught"],
  ["No more being thrown in the air.", "cheer"],
  ["No more group projects.", "project"],
  ["No more being somebody else.", "swap"],
  ["No more joining things.", "clubs"],
  ["No more sleds.", "sled", "safe"],
  ["No more pretending to be tall.", "adult", "toppled", "stilts"],
  ["No more going into toads.", "toad"],
  ["No more snowballs.", "snowball"],
  ["No more losing my head.", "head"],
  ["No more round mushrooms.", "puffball"],
  ["No more following my nose.", "smells", "ants"],
  ["No more pillow fights.", "pillow"],
  ["No more hitting the moon.", "clonk"],
  ["No more hanging from clocks.", "eleven", "hung"],
  ["No more passing on accidents.", "brink"],
  ["No more noise in the library.", "letters", "paper", "shelf"],
  ["No more being poked with one finger.", "qi"],
  ["No more leaving by the window.", "waltz"],
  ["No more mirrors.", "mirror", "framed"],
  ["No more riding houses.", "housewalk"],
  ["No more sudo.", "reported"],
  ["No more short cuts.", "trail"],
  ["No more rowing.", "ferry"],
  ["No more almost saying things.", "mind"],
  ["No more waking people.", "woke"],
  ["No more falling into the sky.", "fell"],
  ["No more restarting the world.", "restart", "tooearly"],
  ["No more poking people.", "poked"],
  ["No more going in by the back.", "backdoor", "ajar"],
  ["No more doing it in five parts.", "crow"],
  ["No more cups of tea.", "tea"],
  ["No more paper on people's backs.", "slips"],
  ["No more doing what paper says.", "slipped"],
  ["No more letting go.", "dropped", "swept"],
  ["No more “after you”.", "manners", "plank"],
  ["No more feeding people years.", "aged"],
  ["No more standing on beards.", "beard"],
  ["No more ghosts.", "wonder", "dark"],
  ["No more losing to my homework.", "fail"],
  ["No more accusing people.", "wrong"],
  ["No more counting to nine.", "remedial"],
  ["No more throwing beans.", "oni"],
  ["No more running through the house.", "cloth", "fate", "fold"],
  ["No more compliments to fairies.", "lake"],
  ["No more teasing the shrine maiden.", "lure"],
  ["No more solving incidents.", "hunch"],
  ["No more floating away from it all.", "aloof"],
  ["No more straightening pillars.", "roof"],
  ["No more letting gods in.", "kami"],
  ["No more doing other people's dishes.", "dishes"],
  ["No more rolling about in shrines.", "prayer"],
  ["No more being the hero.", "narrated"],
  ["No more leaving one's face about.", "inked"],
  ["No more diving at cards.", "karuta"],
  ["No more taking things out of racks.", "scroll"],
  ["No more pointing at people.", "confessed"],
  ["No more walking on the grass.", "flower", "petal"],
  ["No more borrowing parasols.", "parasol"],
  ["No more solos.", "encore"],
  ["No more talking with my mouth full.", "seeds"],
  ["No more writing in the paper.", "printed"],
  ["No more walking off with people.", "legs"],
  ["No more raising my voice.", "shout"],
  ["No more being late.", "late"],
  ["No more lending people things.", "ladle"],
  ["No more goldfish.", "scooped"],
  ["No more starting things that do not stop.", "drum"],
  ["No more eating in the dark.", "hotpot"],
  ["No more being sold.", "sold"],
  ["No more pulling things out.", "heap"],
  ["No more going over people.", "vault"],
  ["No more just one more go.", "claw"],
  ["No more sneezing on people.", "sneeze"],
];
const ANY = 2;

export const WAYS = LIST.length;
export const sashOf = (vow: number): string => LIST[vow]?.[0] || "…";

/** Which number that is. Something that nobody has thought of is still something. */
export function vowOf(deed: string): number {
  const i = LIST.findIndex((v) => v.slice(1).includes(deed));
  return i > BOOKS ? i : ANY;
}

export const SWEARS = ["This year, every last book goes back. Da ze.", "See? It believes me."];
export const LATER = "Easy. I could do this for a WEEK.";
export const SLIPS = "…except this one.";
export const AFTER = ["That was forty seconds. That is a RECORD.", "It does not count if I am lying down.", "I will bring it back when I am dead. Soon, by the feel of it."];
export const WITNESS = ["An oni heard that.", "Hic. LIAR.", "Oni do not lie. It saves a lot of paint.", "I was the whole fog, and I saw all of it."];
export const SEEN = ["Oh dear.", "It heard.", "Two minutes. Not bad.", "Mine is in the lake.", "I gave up giving things up."];
export const SIGH = ["Haaah…", "Next year.", "They always say that.", "Glub."];
