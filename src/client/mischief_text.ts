/** Words for the small mischief: slandered front pages, Reimu's bookkeeping, Cirno's exam, lost property, ghost stories. */
import type { BunbunmaruStory } from "./camera_mode";

export type Deed =
  | "present" | "headbutt" | "coin" | "pitfall" | "catapult" | "photo" | "fail" | "thesis" | "wrong" | "solved" | "remedial" | "lost" | "wonder";

export type Diary = Partial<Record<Deed, number>>;

interface Slander {
  deed: Deed;
  /** Bigger news first */
  weight: number;
  kicker: string;
  headline(name: string, n: number): string;
  subhead(name: string, n: number): string;
  brief(name: string, n: number): string;
}

const times = (n: number) => (n === 1 ? "once" : n === 2 ? "twice" : `${n} times`);
const s = (n: number) => (n === 1 ? "" : "s");

const SLANDERS: ReadonlyArray<Slander> = [
  { deed: "solved", weight: 95, kicker: "CONVENIENT TIMING",
    headline: () => "DETECTIVE SOLVES CASE SUSPICIOUSLY WELL",
    subhead: (n) => `How did ${n} know? This paper asks what the culprit was too polite to ask.`,
    brief: (n) => `${n} closed this week's incident. Sources close to the culprit call it "rude".` },
  { deed: "headbutt", weight: 90, kicker: "SCHOOL VIOLENCE",
    headline: (_, n) => (n > 1 ? "DEAN'S FOREHEAD ATTACKED REPEATEDLY BY STUDENT" : "STUDENT ASSAULTS DEAN'S FOREHEAD WITH OWN HEAD"),
    subhead: (n, c) => `${n}, late for homeroom, struck the Dean ${times(c)}. The Dean is said to be fine.`,
    brief: (n) => `The Dean's forehead has asked for privacy after its encounter with ${n}.` },
  { deed: "wrong", weight: 84, kicker: "MISCARRIAGE OF JUSTICE",
    headline: () => "INNOCENT ACCUSED! ACCUSER 'PRETTY SURE' AT THE TIME",
    subhead: (n, c) => `${n} named the wrong culprit ${times(c)}. The falsely accused has requested cake.`,
    brief: (n, c) => `${n} has now accused ${c} innocent resident${s(c)}. Lock your doors, or at least your alibis.` },
  { deed: "thesis", weight: 80, kicker: "ACADEMIC SCANDAL",
    headline: () => "THESIS ACCEPTED! EXAMINERS DENY BEING THREATENED",
    subhead: (n) => `${n} defended a spell card by surviving it. The panel "clapped voluntarily".`,
    brief: (n) => `Asked about ${n}'s thesis, Marisa said she had "borrowed it for safekeeping".` },
  { deed: "pitfall", weight: 74, kicker: "GEOLOGY DESK",
    headline: () => "LOCAL SCHOLAR FOUND LIVING IN HOLE",
    subhead: (n, c) => `${n} visited the underside of the bamboo forest ${times(c)}. A rabbit was seen taking notes.`,
    brief: (n, c) => `${n} fell into a hole ${times(c)}. The hole declined to comment.` },
  { deed: "catapult", weight: 70, kicker: "AVIATION DISASTER NEARLY OCCURS",
    headline: () => "UNLICENSED STUDENT TERRORISES SKIES",
    subhead: (n, c) => `${n} left the ground by catapult ${times(c)}. Crows describe the technique as "bad".`,
    brief: (n) => `The tengu air office reminds ${n} that screaming is not a turn signal.` },
  { deed: "fail", weight: 62, kicker: "CAMPUS HEALTH",
    headline: (_, n) => (n > 4 ? "STUDENT LOSES TO OWN HOMEWORK, REPEATEDLY" : "STUDENT DEFEATED BY OWN HOMEWORK"),
    subhead: (n, c) => `${n} was struck down by a spell card ${times(c)} today. Some of them were ${n}'s own.`,
    brief: (n, c) => `The clinic has named a chair after ${n}, who was hit by danmaku ${times(c)}.` },
  { deed: "wonder", weight: 58, kicker: "THINGS THAT GO BUMP",
    headline: () => "GHOSTS COMPLAIN OF NIGHTLY VISITOR",
    subhead: (n) => `"We were here first," says apparition of ${n}, who refuses to stay in bed.`,
    brief: (n) => `Several ghosts have asked ${n} to knock.` },
  { deed: "remedial", weight: 52, kicker: "EDUCATION",
    headline: () => "TOP MARKS IN ARITHMETIC AWARDED BY FAIRY",
    subhead: (n) => `${n} is now officially as good at maths as Cirno. Parents have been notified.`,
    brief: (n) => `${n} graduated from Cirno's class with a perfect ⑨ out of ⑨.` },
  { deed: "lost", weight: 46, kicker: "SHOPPING",
    headline: () => "CUSTOMER CORRECTS SHOPKEEPER, IS ASKED TO LEAVE",
    subhead: (n, c) => `${n} identified ${c} foreign object${s(c)} at Kourindou, to the owner's visible distress.`,
    brief: (n) => `Kourindou has put up a sign that reads "Do not explain things to me, ${n}".` },
  { deed: "coin", weight: 40, kicker: "FINANCE",
    headline: (_, n) => (n > 5 ? "SHRINE MAIDEN SMILES; ECONOMISTS ALARMED" : "HAKUREI SHRINE RECEIVES MONEY"),
    subhead: (n, c) => `${n} put ${c * 5} yen in the donation box. Reimu has been seen looking at tiles for the roof.`,
    brief: (n, c) => `After ${n}'s ${c * 5} yen, the shrine is considering a second tea bag.` },
  { deed: "photo", weight: 30, kicker: "PRESS FREEDOM",
    headline: () => "AMATEUR STEALS PRESS PHOTOGRAPHER'S JOB",
    subhead: (n, c) => `${n} took ${c} photograph${s(c)} today. This newspaper took it personally.`,
    brief: (n, c) => `${n} used the camera ${times(c)}. The crow wants it back.` },
  { deed: "present", weight: 24, kicker: "UNUSUAL BEHAVIOUR",
    headline: () => "STUDENT ARRIVES ON TIME, REFUSES TO EXPLAIN",
    subhead: (n) => `${n} attended homeroom voluntarily. Experts do not rule out possession.`,
    brief: (n) => `${n} was on time this morning. The Dean is keeping an eye on it.` },
];

export const DEEDS: ReadonlyArray<Deed> = SLANDERS.map((x) => x.deed);

/** Today's front page about one person. Everything in it happened. None of it happened like that. */
export function composeFrontPage(name: string, diary: Diary, issueNo: number): BunbunmaruStory {
  const news = SLANDERS.filter((x) => (diary[x.deed] ?? 0) > 0).sort((a, b) => b.weight - a.weight);
  const lead = news[0];
  if (!lead) {
    return {
      kicker: "NOTHING TO SEE HERE",
      headline: "LOCAL STUDENT DOES NOTHING ALL DAY. WHAT ARE THEY PLANNING?",
      subhead: `${name} was seen standing around, exactly as an innocent person would.`,
      caption: `${name}, moments before doing nothing.`,
      colLeft: `Our reporter followed ${name} all day at great personal cost. ${name} walked a little, stopped, and looked at some water. When asked for a scandal, ${name} said "what?". This paper considers that a confession.`,
      colRight: `EDITOR'S NOTE: "Readers who wish to appear on a better front page may be late for homeroom, visit the shrine, or fall into something. We are not fussy." Aya Shameimaru`,
      issueNo,
    };
  }
  const n = (x: Slander) => diary[x.deed]!;
  const [second, third, fourth] = news.slice(1);
  return {
    kicker: lead.kicker,
    headline: lead.headline(name, n(lead)),
    subhead: lead.subhead(name, n(lead)),
    caption: `${name}, photographed while regretting nothing.`,
    colLeft: second
      ? `ALSO TODAY. ${second.brief(name, n(second))} ${third ? third.brief(name, n(third)) : `Asked for a statement, ${name} said "is that a camera?" and the rest is history.`}`
      : `Eyewitnesses are divided. Half say it was ${name}. The other half were not there but feel strongly. Asked for a statement, ${name} said "is that a camera?" and the rest is history.`,
    colRight: `${fourth ? `IN BRIEF. ${fourth.brief(name, n(fourth))} ` : ""}CORRECTION: yesterday's paper called ${name} "dangerous". We meant "delicious". No, "diligent". We regret the lunch break. Aya Shameimaru, editor`,
    issueNo,
  };
}

/** What Reimu thinks of the coins you have given so far. */
export function reimuOnDonations(coins: number): string {
  if (coins <= 0) return "The donation box? It's right there. It's been right there the whole time. I'm not saying anything. I'm just saying where it is.";
  if (coins < 3) return `${coins * 5} yen. From you. I wrote it down. I have a very thin book for this.`;
  if (coins < 9) return `That's ${coins * 5} yen so far. I had **tea with an actual leaf in it** this morning. Don't let it go to your head.`;
  if (coins < 25) return `${coins * 5} yen! Sit down. Do you want the good cushion? It's the only cushion. **Take the cushion.**`;
  if (coins < 100) return `${coins * 5} yen… I fixed the roof over the donation box. Not over me. **One has to have priorities.**`;
  return `${coins * 5} yen. I've been thinking of renaming the shrine after you. Marisa says I'm being dramatic. **Marisa has given nothing.**`;
}

export interface Question {
  ask: string;
  options: ReadonlyArray<string>;
  right: number;
  praise: string;
  scold: string;
}

/** Cirno's paper. One answer per question is correct, and it is never the correct one. */
export const REMEDIAL: ReadonlyArray<Question> = [
  { ask: "Question one! What's 4 + 5?", options: ["Nine", "⑨", "It depends on the base"], right: 1, praise: "Right! It has to have the circle!", scold: "Wrong! Where's the CIRCLE? No circle, no marks!" },
  { ask: "Question two! What's 1 + 1?", options: ["2", "11", "⑨, if you're strong enough"], right: 2, praise: "Yes!! You really get it!", scold: "Pfft. That's what everybody says. That's why everybody isn't the strongest." },
  { ask: "Question three! A bus leaves with seven passengers. At the next stop two get on. How cold is the lake?", options: ["The question is missing information", "⑨ degrees", "Nine passengers"], right: 1, praise: "I checked it with my foot! ⑨ exactly!", scold: "Who cares about the BUS? I was talking about the LAKE!" },
  { ask: "Question four! Who's the strongest?", options: ["Cirno", "Yuuka, realistically", "⑨"], right: 2, praise: "That's me! That's my number! You remembered!", scold: "I mean… it's… no! You have to write it the way it's in the ANSWER BOOK!" },
  { ask: "Last one! How many questions were there?", options: ["Five", "Four and this one", "⑨"], right: 2, praise: "PERFECT SCORE! ⑨ out of ⑨!", scold: "Did you count them? That's cheating!" },
];

export interface LostItem {
  look: string;
  /** Rinnosuke's confident reading */
  claim: string;
  options: readonly [string, string, string];
  right: 0 | 1 | 2;
  after: string;
}

export const LOST_PROPERTY: ReadonlyArray<LostItem> = [
  { look: "A flat grey stick with thirty rubber buttons. One says *VOL*.", claim: "A wand for commanding *volcanoes*. I keep it away from the window.", options: ["A television remote", "A very small piano", "A pocket calculator"], right: 0, after: "Remote… control? Of *what*? It isn't connected to anything. Exactly like a wand, then." },
  { look: "A clear umbrella with a cracked handle and a train station's name on it.", claim: "Armour for ghosts. You can see right through both.", options: ["A greenhouse", "A cheap station umbrella", "A jellyfish"], right: 1, after: "Bought in the rain, forgotten in the sun. So it *is* a kind of ghost." },
  { look: "A plastic egg on a chain. It beeps. It sounds hungry.", claim: "A sealed youkai of the lowest rank. I have been feeding it rice.", options: ["An alarm clock", "A tamagotchi", "A smoke detector"], right: 1, after: "It is a *pet*? …Then I owe it an apology, and I should stop calling it Exhibit C." },
  { look: "A card with a magnetic stripe and somebody's smiling photograph.", claim: "A portrait miniature from the court. The sitter was clearly important: they look exhausted.", options: ["A student ID", "A love letter", "A playing card"], right: 0, after: "A real university gave this out? Then ours should have them. I shall draft a proposal, and lose it." },
  { look: "Two white beans on no string at all, in a box that snaps shut.", claim: "Medicine for the ears. One each. I felt no better afterwards.", options: ["Wireless earphones", "Mints", "Dice without dots"], right: 0, after: "Music goes *in* and no one else hears it? What a lonely invention. Prismriver must never know." },
  { look: "A paper cup with a cardboard sleeve. Someone has written *Yukaree* on it.", claim: "A ceremonial vessel. The name is a spelling from before the Great Barrier.", options: ["An urn", "A takeaway coffee cup", "A telephone"], right: 1, after: "And they *throw it away*? After writing her name on it? No wonder she came home in a mood." },
  { look: "A key ring with one key, a bottle opener, and a tiny plush frog.", claim: "Proof that Lady Suwako is worshipped abroad.", options: ["A bicycle key", "A fishing lure", "A temple bell"], right: 0, after: "There is a bicycle somewhere in the Outside World, waiting. That is the saddest thing in this shop." },
  { look: "A folded paper map of underground tunnels in eleven colours.", claim: "The nervous system of a very large snake.", options: ["A subway map", "Knitting instructions", "A family tree"], right: 0, after: "They ride *inside* it? Every day? …I stand by the snake." },
  { look: "A small white card. *BUY ⑨ GET 1 FREE*. Eight stamps.", claim: "A contract with a demon, very nearly fulfilled.", options: ["A tram ticket", "A bookmark", "A loyalty card"], right: 2, after: "One stamp away. She came all the way back over one stamp. Leave it on the counter, she'll be in again." },
];

export interface Wonder {
  place: string;
  title: string;
  story: string;
}

export const WONDERS: ReadonlyArray<Wonder> = [
  { place: "Scarlet Clock Tower", title: "The Thirteenth Stroke", story: "The tower strikes midnight. You count twelve. Then, a little embarrassed, it strikes **once more**. Somewhere inside, a very tidy person says “tch”." },
  { place: "Misty Lake Library", title: "The Reader on the Top Floor", story: "One window is lit. A page turns, and turns, and turns back. Patchouli says it isn't her. Patchouli says **the library has no top floor**." },
  { place: "Vermilion Shrine Bridge", title: "The Extra Plank", story: "You cross and count the planks. You cross back and count again. **There is one more going home.** It is warm, as if someone had been standing on it." },
  { place: "False Clearing (Bamboo Forest)", title: "The Polite Lantern", story: "You pass a stone lantern. You pass it again. The third time **it bows**, and you find that you have already bowed back." },
  { place: "Hakurei Shrine & Main Gate", title: "The Coin That Fell Upwards", story: "The donation box rattles in the dark. A coin climbs out, looks around, and **leaves**. Far away, Reimu sits up in bed." },
  { place: "Boundary Hall Grand Plaza", title: "The Orchestra Without a Hall", story: "Music, very faint. A waltz, a little too slow. The programme at your feet lists the players, the pieces, and **your name, under Audience**." },
];

export const SEVENTH_WONDER =
  "Akyuu's chronicle says there are **seven**. Keine teaches seven. Everybody you ask remembers seven.\n\nYou have found all six.\n\nThat is the seventh.";
