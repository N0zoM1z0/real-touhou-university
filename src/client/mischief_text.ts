/** Words for the small mischief: slandered front pages, Reimu's bookkeeping, Cirno's exam, lost property, ghost stories. */
import type { BunbunmaruStory } from "./camera_mode";

export type Deed =
  | "present" | "headbutt" | "coin" | "pitfall" | "catapult" | "photo" | "fail" | "thesis" | "wrong" | "solved" | "remedial" | "lost" | "wonder"
  | "lake" | "flop" | "bench" | "basin" | "rope" | "trodden" | "flat" | "sumo" | "potato" | "crocodiles" | "bamboo" | "beaker" | "sunrise" | "bell" | "mochi" | "stairs" | "tray" | "doodle" | "trim" | "pose" | "sheet" | "dinner" | "myon" | "spring"
  | "borrow" | "here" | "caught" | "cheer" | "project" | "swap" | "clubs" | "unrecruited"
  | "adult" | "toppled" | "toad" | "snowball" | "head" | "puffball"
  | "rival" | "crane" | "oni"
  | "stone" | "hares" | "hole" | "cloth" | "wrap" | "again" | "pillow"
  | "stilts" | "ants" | "smells" | "root"
  | "eaten" | "village" | "putback" | "marked"
  | "duo" | "brink" | "clonk" | "mooned" | "instant" | "eleven" | "globe"
  | "fold" | "dome" | "mirror" | "qi" | "letters" | "paper" | "shelf" | "fate" | "framed" | "bats" | "dark" | "waltz"
  | "housewalk" | "satupon" | "reported"
  | "trail" | "stuck" | "peach"
  | "ferry" | "mind" | "woke" | "legend";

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
  { deed: "eleven", weight: 94, kicker: "TIME, STOPPED",
    headline: () => "IT WAS ELEVEN O'CLOCK FOR AGES",
    subhead: (n) => `${n} was seen hanging from the hour hand. The night filed a complaint, late.`,
    brief: (n, k) => `${n} held up the night ${times(k)}, by the hour hand.` },
  { deed: "clonk", weight: 92, kicker: "ASTRONOMY, PERCUSSIVE",
    headline: () => "THE MOON IS HOLLOW, AND DENTED",
    subhead: (n) => `The dent is the exact shape of ${n}. The moon could not be reached. ${n} could.`,
    brief: (n, k) => `${n} hit the moon ${times(k)}. It went clonk.` },
  { deed: "mooned", weight: 86, kicker: "ROAD SAFETY",
    headline: (n) => `MOON RUNS OVER ${n.toUpperCase()}`,
    subhead: () => "It did not stop. It did not signal. It was on its way home.",
    brief: (n, k) => `${n} was run over by the moon ${times(k)}.` },
  { deed: "instant", weight: 81, kicker: "MISSING TIME",
    headline: () => "STUDENTS FOUND HOLDING HANDS, CANNOT SAY WHY",
    subhead: (n) => `Everybody was walking, and then they were not. ${n} saw nothing. ${n} said so before we asked.`,
    brief: (n, k) => `${n} had ${k} instant${s(k)} that nobody else had.` },
  { deed: "brink", weight: 67, kicker: "INSURANCE",
    headline: () => "ACCIDENT HAPPENS TO WRONG PEOPLE",
    subhead: (n) => `It was about to happen to ${n}. Then it was happening to everybody else.`,
    brief: (n, k) => `${n} passed on ${k} accident${s(k)} to the neighbours.` },
  { deed: "duo", weight: 48, kicker: "AIR TRAFFIC",
    headline: () => "TWO PEOPLE COUNTED AS ONE",
    subhead: (n) => `${n} crossed the lake by thumb. Opinion is divided on whose fault the landing was.`,
    brief: (n, k) => `${n} travelled as half of somebody ${times(k)}.` },
  { deed: "solved", weight: 95, kicker: "CONVENIENT TIMING",
    headline: () => "DETECTIVE SOLVES CASE SUSPICIOUSLY WELL",
    subhead: (n) => `How did ${n} know? This paper asks what the culprit was too polite to ask.`,
    brief: (n) => `${n} closed this week's incident. Sources close to the culprit call it "rude".` },
  { deed: "sunrise", weight: 93, kicker: "ASTRONOMY",
    headline: () => "SUN RISES AT ELEVEN IN THE EVENING; ONE HELD",
    subhead: (n) => `${n} returned five missing hours and declined to say where they had been.`,
    brief: (n) => `The rooster has lodged a complaint against ${n}.` },
  { deed: "lake", weight: 92, kicker: "CLIMATE",
    headline: () => "LAKE FROZEN SOLID AFTER RECKLESS COMPLIMENT",
    subhead: (n) => `${n} told a fairy she was the strongest. Witnesses confirm the fairy agreed.`,
    brief: (n) => `The carp of Misty Lake would like a word with ${n}, when they can move.` },
  { deed: "bench", weight: 91, kicker: "FURNITURE",
    headline: () => "STUDENT ABDUCTED BY BENCH; BENCH DECLINES COMMENT",
    subhead: (n, c) => `${n} was carried round the block ${times(c)}. The bench has since pretended nothing happened.`,
    brief: (n) => `Asked why it ran, a bench would only say that ${n} "never talks".` },
  { deed: "trodden", weight: 88, kicker: "WEATHER DESK",
    headline: () => "WEATHER BALLOON STEPS ON STUDENT",
    subhead: (n, c) => `${n} was flattened ${times(c)} by what the kappa insist is a cloud with boots.`,
    brief: (n) => `${n} is reported to be back to the usual height.` },
  { deed: "headbutt", weight: 90, kicker: "SCHOOL VIOLENCE",
    headline: (_, n) => (n > 1 ? "DEAN'S FOREHEAD ATTACKED REPEATEDLY BY STUDENT" : "STUDENT ASSAULTS DEAN'S FOREHEAD WITH OWN HEAD"),
    subhead: (n, c) => `${n}, late for homeroom, struck the Dean ${times(c)}. The Dean is said to be fine.`,
    brief: (n) => `The Dean's forehead has asked for privacy after its encounter with ${n}.` },
  { deed: "wrong", weight: 84, kicker: "MISCARRIAGE OF JUSTICE",
    headline: () => "INNOCENT ACCUSED! ACCUSER 'PRETTY SURE' AT THE TIME",
    subhead: (n, c) => `${n} named the wrong culprit ${times(c)}. The falsely accused has requested cake.`,
    brief: (n, c) => `${n} has now accused ${c} innocent resident${s(c)}. Lock your doors, or at least your alibis.` },
  { deed: "flop", weight: 82, kicker: "WINTER SPORTS",
    headline: () => "DIVER MISSES WATER, HITS LAKE",
    subhead: (n, c) => `${n} landed on the ice stomach first ${times(c)}. The judges gave it a ⑨.`,
    brief: (n) => `The dent in Misty Lake is exactly the shape of ${n}.` },
  { deed: "thesis", weight: 80, kicker: "ACADEMIC SCANDAL",
    headline: () => "THESIS ACCEPTED! EXAMINERS DENY BEING THREATENED",
    subhead: (n) => `${n} defended a spell card by surviving it. The panel "clapped voluntarily".`,
    brief: (n) => `Asked about ${n}'s thesis, Marisa said she had "borrowed it for safekeeping".` },
  { deed: "crocodiles", weight: 78, kicker: "WILDLIFE",
    headline: () => "CROCODILES COUNTED WITHOUT PERMISSION",
    subhead: (n) => `Eight residents of the lake say ${n} walked all over them, out loud.`,
    brief: (n) => `A rabbit has offered ${n} legal advice, for a fee, in advance.` },
  { deed: "basin", weight: 76, kicker: "FALLING OBJECTS",
    headline: (_, n) => (n > 2 ? "SAME HEAD STRUCK BY SAME WASHBASIN AGAIN" : "WASHBASIN FALLS FROM CLEAR SKY, FINDS HEAD"),
    subhead: (n, c) => `${n} was struck ${times(c)}. The washbasin was brass. The note was a B flat.`,
    brief: (n) => `${n} can still hear it.` },
  { deed: "pitfall", weight: 74, kicker: "GEOLOGY DESK",
    headline: () => "LOCAL SCHOLAR FOUND LIVING IN HOLE",
    subhead: (n, c) => `${n} visited the underside of the bamboo forest ${times(c)}. A rabbit was seen taking notes.`,
    brief: (n, c) => `${n} fell into a hole ${times(c)}. The hole declined to comment.` },
  { deed: "sumo", weight: 73, kicker: "SPORT",
    headline: () => "SCUFFLE DECLARED ANCIENT RITUAL BY DRUNK REFEREE",
    subhead: (n, c) => `${n} wrestled ${times(c)} in a ring that nobody had asked for. The referee won.`,
    brief: (n) => `The oni describes ${n}'s footwork as "present".` },
  { deed: "flat", weight: 72, kicker: "THEOLOGY",
    headline: () => "ENORMOUS FINGER DESCENDS, SELECTS LOCAL STUDENT",
    subhead: (n) => `Why ${n}? Three shrines have claimed the finger. A dollmaker has asked them to stop.`,
    brief: (n) => `${n} says being chosen by the heavens "mostly hurts".` },
  { deed: "bamboo", weight: 71, kicker: "FORESTRY",
    headline: () => "TREE THROWS STUDENT; BOTANISTS SIDE WITH TREE",
    subhead: (n, c) => `${n} was launched by a stalk of bamboo ${times(c)}. It is technically a grass.`,
    brief: (n) => `The bamboo would like it known that ${n} was holding on first.` },
  { deed: "catapult", weight: 70, kicker: "AVIATION DISASTER NEARLY OCCURS",
    headline: () => "UNLICENSED STUDENT TERRORISES SKIES",
    subhead: (n, c) => `${n} left the ground by catapult ${times(c)}. Crows describe the technique as "bad".`,
    brief: (n) => `The tengu air office reminds ${n} that screaming is not a turn signal.` },
  { deed: "rope", weight: 66, kicker: "CRIME",
    headline: () => "ROPE MARKED 'DO NOT PULL' PULLED",
    subhead: (n, c) => `${n} did it ${times(c)}, and somebody else paid. There was a sign. There was a second side to the sign.`,
    brief: (n) => `Half the village is looking for whoever pulled the rope. This paper is looking at ${n}.` },
  { deed: "beaker", weight: 64, kicker: "MEDICINE",
    headline: () => "VOLUNTEER DRINKS BEAKER, CLINIC 'DELIGHTED'",
    subhead: (n, c) => `${n} took part in science ${times(c)}. Science has asked for a larger spoon.`,
    brief: (n) => `The clinic is keeping ${n}'s chart in the drawer marked "Ha".` },
  { deed: "potato", weight: 63, kicker: "FOOD",
    headline: () => "HOT POTATO ENDS IN SMUGNESS",
    subhead: (n) => `${n} was left holding it when it cooled, and has not stopped mentioning it since.`,
    brief: (n) => `${n} did not offer anybody a bite.` },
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
  { deed: "stairs", weight: 44, kicker: "TRAVEL",
    headline: () => "STAIRS END, SAYS PERSON WHO STOPPED COUNTING",
    subhead: (n) => `${n} is the first visitor this term to reach Hakugyokurou without being dead or a gardener.`,
    brief: (n) => `${n} would not say how many steps there are. Nobody who knows has ever arrived.` },
  { deed: "tray", weight: 62, kicker: "SPORT",
    headline: (_, n) => (n > 3 ? "NETHERWORLD RUNS OUT OF TEA TRAYS" : "TEA TRAY CLOCKED AT SPEED OF REGRET"),
    subhead: (n, c) => `${n} left the Netherworld ${times(c)}, sitting down. Residents below ask for a bell.`,
    brief: (n) => `Hakugyokurou would like its tray back from ${n}, and the tea.` },
  { deed: "doodle", weight: 58, kicker: "ARTS",
    headline: (name) => `${name.toUpperCase()} WOKE UP WITH A MOUSTACHE`,
    subhead: (n) => `${n} left a body lying about on some steps. The work is unsigned, but the brush was still wet.`,
    brief: (n) => `The whiskers suit ${n}. This paper will not be taking questions.` },
  { deed: "trim", weight: 53, kicker: "GARDENING",
    headline: () => "VISITOR PRUNED IN BROAD DAYLIGHT",
    subhead: (n, c) => `${n} stood still near Youmu ${times(c)}. "In my defence," says the gardener, "it had very good posture."`,
    brief: (n) => `${n} is expected to grow back by spring.` },
  { deed: "pose", weight: 47, kicker: "GARDENING",
    headline: () => "PRIZE SHRUB GETS UP AND LEAVES",
    subhead: (n) => `Judges gave ${n} nine out of ten, and then went to fetch the watering can.`,
    brief: (n) => `The empty place in the garden has been labelled *${n}, deciduous*.` },
  { deed: "sheet", weight: 55, kicker: "SOCIETY",
    headline: () => "BLOSSOM VIEWED FROM INSIDE",
    subhead: (n, c) => `${n} was thrown into the Saigyou Ayakashi ${times(c)} by a picnic. The tree declined to comment.`,
    brief: (n) => `${n} reports that it is very pink up there and that there is a nest.` },
  { deed: "dinner", weight: 60, kicker: "FOOD",
    headline: () => "DINNER ENDS WITH GUEST",
    subhead: (n) => `Hostess Yuyuko Saigyouji "only had a nibble" of ${n}. The kitchen has apologised to both.`,
    brief: (n) => `${n} is said to taste of spring onions and unfinished essays.` },
  { deed: "myon", weight: 50, kicker: "LOST AND FOUND",
    headline: () => "HALF A GARDENER RETURNED TO OWNER",
    subhead: (n) => `${n} held on to it all the way round the garden. "It was more that it held on to them," says Youmu.`,
    brief: () => "Anybody who finds the other half is asked to hand it in at the gate." },
  { deed: "borrow", weight: 71, kicker: "ATHLETICS",
    headline: () => "RESIDENT BORROWED, RETURNED WITH ONE SLEEVE LONGER",
    subhead: (n, c) => `${n} brought somebody home by the sleeve ${times(c)}. The slip has been classified.`,
    brief: (n) => `Residents who see ${n} reading a small piece of paper are advised to run.` },
  { deed: "here", weight: 68, kicker: "ATTENDANCE",
    headline: () => "CLASS FULL OF PEOPLE WHO WERE SEEN ELSEWHERE",
    subhead: (n, c) => `A voice very like ${n}'s answered for somebody else ${times(c)}. Several somebodies.`,
    brief: (n) => `Kaguya thanks ${n} for her perfect attendance, from bed.` },
  { deed: "caught", weight: 76, kicker: "SCHOOL VIOLENCE",
    headline: () => "ONE FOREHEAD, SIX CASUALTIES",
    subhead: (n, c) => `${n} said "Here!" at the wrong moment ${times(c)}. The row went down like dominoes.`,
    brief: () => "Five of the injured were made of cardboard and are expected to recover." },
  { deed: "cheer", weight: 70, kicker: "CELEBRATIONS",
    headline: () => "SCHOLAR THROWN INTO AIR, CAUGHT, TO GENERAL SURPRISE",
    subhead: (n, c) => `${n} went up three times and came down three times. That makes ${c * 3}.`,
    brief: (n) => `In the photograph everybody is smiling except ${n}, who is looking for the ground.` },
  { deed: "project", weight: 79, kicker: "ENGINEERING",
    headline: () => "ENORMOUS ENGINE HANDED IN; NOBODY KNOWS WHAT IT DOES",
    subhead: (n) => `${n} and three others deny having chosen the direction.`,
    brief: (n) => `Asked who did the work, ${n} pointed. So did the other three.` },
  { deed: "swap", weight: 83, kicker: "MAGIC",
    headline: () => "ENTIRE CIRCLE LEAVES IN EACH OTHER'S BODIES",
    subhead: (n, c) => `${n} was somebody else ${times(c)}. Nobody noticed at first, which hurt.`,
    brief: (n) => `If ${n} owes you money, please make sure it was ${n}.` },
  { deed: "clubs", weight: 66, kicker: "CLUBS",
    headline: () => "STUDENT JOINS EVERYTHING ON WAY TO BRIDGE",
    subhead: (n) => `${n} was seen walking into a lamp post with several leaflets where a face should be.`,
    brief: (n) => `${n} is expected at four first meetings tonight.` },
  { deed: "unrecruited", weight: 74, kicker: "CLUBS",
    headline: () => "ONE STUDENT GOT THROUGH",
    subhead: (n) => `${n} crossed the club stalls without taking a leaflet. The clubs have formed a club about it.`,
    brief: (n) => `The clubs would like ${n} to know that it is not over.` },
  { deed: "adult", weight: 82, kicker: "BUSINESS",
    headline: () => "TALL STRANGER BUYS SAKE, WALKS LIKE SEVERAL PEOPLE",
    subhead: (n) => `He gave his name as Mr ${n}, and then, from about the third button, a different one.`,
    brief: (n) => `The tall gentleman seen at Mystia's is not known to ${n}, says ${n}, from inside a coat.` },
  { deed: "toppled", weight: 67, kicker: "ACCIDENTS",
    headline: () => "ADULT FALLS APART IN PUBLIC",
    subhead: (n, c) => `${n} was among the pieces ${times(c)}. No adults were hurt, or present.`,
    brief: (n) => `A hat and a moustache have been handed in. ${n} may collect them.` },
  { deed: "toad", weight: 71, kicker: "WILDLIFE",
    headline: (name) => `TOAD RETURNS ${name.toUpperCase()}, UNOPENED`,
    subhead: (n, c) => `${n} has now been inside ${times(c)} and describes it as "warm". The toad had no comment and a wide smile.`,
    brief: (n) => `Would ${n} please rinse before using the library.` },
  { deed: "stilts", weight: 72, kicker: "FORESTRY",
    headline: (name) => `${name.toUpperCase()} FELLED IN BAMBOO FOREST`,
    subhead: (n, c) => `The student came down ${times(c)}, full length. Foresters counted the joints and put the age of ${n} at eleven days.`,
    brief: (n) => `Lost: two poles, still growing. Ask ${n}.` },
  { deed: "ants", weight: 70, kicker: "POST",
    headline: (name) => `${name.toUpperCase()} UNDELIVERABLE`,
    subhead: (n) => `${n} did not fit head first, or feet first, or at a run. The ants regret nothing and will try again.`,
    brief: (n) => `Would whoever keeps lying down on the moss please be ${n} somewhere else.` },
  { deed: "smells", weight: 66, kicker: "FOOD",
    headline: (name) => `${name.toUpperCase()} LED TO LUNCH BY NOSE`,
    subhead: (n) => `Two chefs claim ${n} as a regular. ${n} claims to have been on the way to a lecture.`,
    brief: () => "The Night Sparrow wishes it known that its grill in the forest is *not* self-service." },
  { deed: "root", weight: 64, kicker: "GEOLOGY",
    headline: () => "FOREST CONFIRMED TO BE ONE PLANT, TICKLISH",
    subhead: (n) => `Two waves met under ${n}, who went up and came down on the same spot and would like that noted.`,
    brief: (n) => `The bus company has written to ${n}.` },
  { deed: "eaten", weight: 78, kicker: "TRANSPORT",
    headline: () => "NOTHING MISSING, SAYS BUS COMPANY THAT NEVER WAS",
    subhead: (n) => `${n} was seen with Dean Keine shortly before nothing happened. Four people arrived at the library sitting down.`,
    brief: (n) => `Found: a ticket. Nobody knows what for. It has ${n}'s name on it.` },
  { deed: "housewalk", weight: 79, kicker: "PROPERTY",
    headline: () => "SHOP LAST SEEN HEADING NORTH, AT A JOG",
    subhead: (n) => `${n} was holding on to it at the time. The owner says that he was in all evening, and that it is a very steady shop.`,
    brief: (n) => `Would ${n} please return one antique shop, undamaged, to where it was.` },
  { deed: "satupon", weight: 77, kicker: "PROPERTY",
    headline: (name) => `BUILDING SITS ON ${name.toUpperCase()}`,
    subhead: (n) => `${n} describes the experience as sudden, dark and full of clocks. The building has not apologised.`,
    brief: (n) => `${n} is reminded that one enters a shop by the door.` },
  { deed: "reported", weight: 81, kicker: "INCIDENT",
    headline: (name) => `${name.toUpperCase()} NOT IN SUDOERS FILE`,
    subhead: (n, c) => `The incident was reported ${times(c)}. The Hakurei maiden resolved it with the usual instrument, and ${n} has a bump.`,
    brief: () => "What is a sudoers file? Our science desk is still looking for the science desk." },
  { deed: "legend", weight: 79, kicker: "FOREIGN NEWS",
    headline: () => "GIRL FROM OUTSIDE FINISHES A SENTENCE",
    subhead: (n, c) => `${n} kept quiet for half a minute, ${times(c)}. Experts had called it impossible.`,
    brief: (n) => `${n} has heard a story from outside, to the end, and will not stop telling it.` },
  { deed: "woke", weight: 63, kicker: "FOREIGN NEWS",
    headline: () => "PUPIL DISAPPEARS MID-SENT",
    subhead: (n, c) => `${n} woke her ${times(c)}. She has been given extra homework, and knows whom to thank.`,
    brief: (n) => `A girl outside would like ${n} to be quieter during history.` },
  { deed: "mind", weight: 61, kicker: "CORRECTIONS",
    headline: (n) => `WHAT ${n.toUpperCase()} ALMOST SAID`,
    subhead: (n) => `${n} deleted it. It was read by everybody. This paper prints only the full stop.`,
    brief: (n) => `${n} thought better of something, out loud.` },
  { deed: "ferry", weight: 46, kicker: "SHIPPING",
    headline: () => "RIVER WIDENS WITHOUT WARNING",
    subhead: (n, c) => `${n} crossed ${times(c)}. The ferryman blames the passengers. The passengers were rowing.`,
    brief: (n) => `${n} owes the ferry six mon.` },
  { deed: "stuck", weight: 80, kicker: "SEISMOLOGY",
    headline: (name) => `${name.toUpperCase()} FOUND GROWING NEAR FOOTPATH`,
    subhead: (n, c) => `${n} was planted up to the neck ${times(c)}. Asked for a comment, a celestial said: "Ha ha ha ha ha."`,
    brief: (n) => `Gardening: ${n} wants plenty of water, and somebody to pull.` },
  { deed: "peach", weight: 72, kicker: "SEISMOLOGY",
    headline: () => "CELESTIAL FALLS INTO OWN EARTHQUAKE",
    subhead: (n) => `She says it was on purpose. ${n} pulled her out and was given a peach, so that there would be no witnesses.`,
    brief: (n) => `${n} has had a peach of heaven, and reports that it tastes of nothing.` },
  { deed: "trail", weight: 41, kicker: "NATURE",
    headline: () => "GRASS GIVES UP",
    subhead: (n) => `${n} has gone the same way so often that it is now a way. The animals have been told.`,
    brief: (n) => `A new path has opened. ${n} opened it, with both feet.` },
  { deed: "village", weight: 74, kicker: "PROPERTY",
    headline: (name) => `${name.toUpperCase()} WALKS INTO OPEN FIELD, BREAKS NOSE`,
    subhead: (n, c) => `${n} struck nothing at all ${times(c)}. Residents of the area do not exist and could not be reached.`,
    brief: () => "For rent: house in meadow. View from inside only." },
  { deed: "putback", weight: 73, kicker: "HISTORY",
    headline: (name) => `HISTORY RETURNED, ${name.toUpperCase()} ON TOP OF IT`,
    subhead: (n) => `Everything went back exactly where it had been. ${n} had been there since.`,
    brief: (n) => `Would ${n} kindly come down from there.` },
  { deed: "marked", weight: 58, kicker: "EDUCATION",
    headline: (name) => `${name.toUpperCase()} MARKED`,
    subhead: (n, c) => `${n} was handed in ${times(c)}. The pen was red, and the mark can be seen from the library.`,
    brief: (n) => `Results are out. ${n} is wearing them.` },
  { deed: "snowball", weight: 69, kicker: "TRAFFIC",
    headline: () => "SNOWBALL FLEES SCENE ON FOOT, SEVERAL FEET",
    subhead: (n) => `Witnesses counted the shoes. ${n} was wearing two of them.`,
    brief: (n) => `Cirno would like her snow back, and says ${n} knows which snow.` },
  { deed: "head", weight: 76, kicker: "LOST PROPERTY",
    headline: (name) => `${name.toUpperCase()} LOSES HEAD, REMAINS CALM`,
    subhead: (n, c) => `${n} was in two places ${times(c)}. The head gave this interview. The body was looking for it in the pond.`,
    brief: (n) => `Football practice is cancelled. ${n} knows why.` },
  { deed: "fold", weight: 58, kicker: "HOUSE AND HOME",
    headline: () => "CORRIDOR LONGER FOR SOME THAN OTHERS",
    subhead: (n, c) => `${n} shook hands across the Long Gallery ${times(c)}, and says the other party had an enormous thumb. The other party says the same of ${n}, but smaller.`,
    brief: (n) => `A teaspoon has been found in the Long Gallery. It is asking for ${n}.` },
  { deed: "dome", weight: 79, kicker: "RESTAURANTS",
    headline: (name) => `${name.toUpperCase()} “A LITTLE TOUGH”, SAYS MISTRESS`,
    subhead: (n, c) => `${n} was served at the Scarlet Devil Mansion ${times(c)}, on a bed of parsley. The apple has been praised.`,
    brief: (n) => `The kitchen would like ${n} to know that there is a front door.` },
  { deed: "mirror", weight: 74, kicker: "SOCIETY",
    headline: () => "“I HAVE NEVER LOOKED BETTER”, SAYS VAMPIRE",
    subhead: (n) => `The mistress of the mansion has seen herself for the first time in five hundred years. ${n} could not be reached for comment, and was wearing a hat.`,
    brief: (n) => `For sale: cardboard wings, worn once. Ask for ${n}.` },
  { deed: "fate", weight: 69, kicker: "FORECAST",
    headline: (name) => `${name.toUpperCase()} FELL OVER, AS ANNOUNCED`,
    subhead: (n, c) => `${n} was told, and did it anyway, ${times(c)}. The chandelier is being washed.`,
    brief: (n) => `Tomorrow: dry, with ${n} lying down later.` },
  { deed: "waltz", weight: 89, kicker: "HIGH SOCIETY",
    headline: () => "ENTIRE BALL LEAVES BY WINDOW",
    subhead: (n) => `${n} was seen over the lake at midnight, holding hands. The glazier has been sent for. So has a boat.`,
    brief: (n, k) => `${n} left a party by the window ${times(k)}.` },
  { deed: "dark", weight: 66, kicker: "ARITHMETIC",
    headline: () => "COUNT OF PEOPLE IN DARK COMES OUT WRONG",
    subhead: (n) => `${n} counted twice. It was one too many both times, and the last voice was nobody's.`,
    brief: (n, k) => `${n} counted off in the dark ${times(k)}. Nobody answered, in turn.` },
  { deed: "framed", weight: 72, kicker: "ARTS",
    headline: () => "NEW PORTRAIT “ALMOST ALIVE”, SAY CRITICS",
    subhead: (n, c) => `${n} hung in a private collection ${times(c)}. Visitors report being held by the collar.`,
    brief: (n) => `The picture of ${n} has moved. It was not moved.` },
  { deed: "bats", weight: 71, kicker: "WILDLIFE",
    headline: (name) => `${name.toUpperCase()} SEEN FLYING SOUTH, EAST AND NORTH`,
    subhead: (n, c) => `${n} went to pieces ${times(c)}. A left leg was seen following at some distance.`,
    brief: (n) => `Lost: one left leg. It knows the way to ${n}.` },
  { deed: "letters", weight: 68, kicker: "NOISE",
    headline: () => "SEVERAL HURT BY REMARK",
    subhead: (n, c) => `${n} spoke in the library ${times(c)}. Staff have asked for shorter words, and a broom.`,
    brief: (n) => `Found: one capital letter, heavy. ${n} may collect it.` },
  { deed: "paper", weight: 70, kicker: "BOOKS",
    headline: (name) => `${name.toUpperCase()} HARD TO PUT DOWN`,
    subhead: (n, c) => `${n} was closed in a grimoire ${times(c)}, and is said to be thinner than last year's volume.`,
    brief: (n) => `Do not leave ${n} near an open window.` },
  { deed: "shelf", weight: 64, kicker: "LIBRARY NOTES",
    headline: (name) => `${name.toUpperCase()} FOUND, WAS ON SHELF ALL ALONG`,
    subhead: (n, c) => `${n} was catalogued ${times(c)}. The library thanks whoever returned them.`,
    brief: (n) => `${n} is due back on Thursday.` },
  { deed: "qi", weight: 66, kicker: "SPORT",
    headline: (name) => `${name.toUpperCase()} LEAVES, EVENTUALLY`,
    subhead: (n, c) => `Meiling touched ${n} with one finger ${times(c)}. Witnesses report that nothing happened, and that it then happened.`,
    brief: (n) => `If ${n} bumps into you, do not thank them.` },
  { deed: "globe", weight: 90, kicker: "HOLIDAY EDITION",
    headline: () => "CAMPUS FOUND TO BE ORNAMENT",
    subhead: (n) => `Our university stands in a glass ball on the grass by the lake, says this reporter, who was also in it. ${n} was seen on both sides of the glass.`,
    brief: (n) => `${n} wishes all readers a merry Christmas, and asks them to hold on.` },
  { deed: "oni", weight: 77, kicker: "SETSUBUN",
    headline: () => "ONI DRIVEN OUT. ONI RETURNS FOR SECONDS",
    subhead: (n) => `${n} threw beans at Suika until there was a great deal more of her. The luck, we are told, is in.`,
    brief: (n) => `The shrine asks ${n} to throw the beans, and not to *serve* them.` },
  { deed: "rival", weight: 61, kicker: "SPORT",
    headline: () => "STUDENT BEATS SOMEBODY WHO WAS NOT THERE",
    subhead: (n) => `${n} went round the lake faster than a ghost. The ghost has asked for its link back.`,
    brief: (n) => `${n} would like it known that the ghost had a head start. It did not.` },
  { deed: "crane", weight: 44, kicker: "POST",
    headline: () => "LETTER DELIVERS ITSELF, BOWS",
    subhead: (n) => `${n} folded ten seconds of their life into a crane. Readers may wish to consider what theirs would hold.`,
    brief: (n) => `This paper would remind ${n} that Aya also delivers.` },
  { deed: "hares", weight: 59, kicker: "PROCESSIONS",
    headline: () => "NINE RABBITS CANNOT BE WRONG",
    subhead: (n) => `${n} was seen at the head of a column at Eientei. Asked where it was going, ${n} said they had thought *it* knew.`,
    brief: (n) => `${n} stopped suddenly. The rabbits send their regrets.` },
  { deed: "stone", weight: 46, kicker: "GARDENS",
    headline: () => "THIRD STONE CLAIMS ANOTHER",
    subhead: (n, c) => `${n} went into the pond at Eientei ${times(c)}. The stone has been loose for thirteen hundred years and sees no reason to stop.`,
    brief: (n) => `A hat was found in a pond. ${n} was under it.` },
  { deed: "hole", weight: 53, kicker: "LEADERSHIP",
    headline: () => "TEN FALL IN HOLE, IN ORDER",
    subhead: (n) => `${n} joined the back of a march without asking its purpose. Its purpose was the hole.`,
    brief: (n) => `Tewi denies knowing ${n}, the hole, or what a shovel is.` },
  { deed: "cloth", weight: 66, kicker: "HOUSEWORK",
    headline: () => "CORRIDOR SPOTLESS, PRICELESS VASE LESS SO",
    subhead: (n, c) => `${n} cleaned the longest floor in Gensokyo at a dead run and met their own work coming the other way. Something broke ${times(c)}.`,
    brief: (n) => `Eientei thanks ${n} for the floor, and asks them to stay off it.` },
  { deed: "wrap", weight: 49, kicker: "HEALTH",
    headline: () => "KNEE SAVED. PATIENT STILL TURNING",
    subhead: (n) => `${n} went to Reisen with a scratch and came away as a spinning top. The gravel has been raked again.`,
    brief: (n) => `${n} is stable, in the sense that a top is.` },
  { deed: "again", weight: 71, kicker: "ETERNITY",
    headline: (name) => `${name.toUpperCase()} RUN OVER BY OWN PAST`,
    subhead: (n) => `Princess Kaguya has kept four seconds of ${n}, for ever or until Thursday. She says they were the best four.`,
    brief: (n) => `${n} did it again. And again. And again.` },
  { deed: "pillow", weight: 58, kicker: "EIENTEI AT NIGHT",
    headline: () => "ALL WERE ASLEEP, SAY ALL",
    subhead: (n) => `Feathers were found on the ceiling. ${n} says they were asleep the whole time, and can name six rabbits who will say so.`,
    brief: (n) => `Anybody who has seen a bucket is asked to look for ${n} under it.` },
  { deed: "puffball", weight: 62, kicker: "AVIATION",
    headline: () => "ROUND STUDENT SEEN ABOVE FOREST",
    subhead: (n) => `${n} ate the one mushroom that was already round. Traffic control has asked for a longer string.`,
    brief: (n) => `${n} came down behind the workshop, making a noise we cannot print.` },
  { deed: "spring", weight: 72, kicker: "WEATHER",
    headline: () => "SPRING RETURNED, SLIGHTLY USED",
    subhead: (n) => `${n} carried it across campus in both hands. The lawn has asked for a receipt.`,
    brief: (n) => `Lost property would like ${n} to know that seasons do not fit on the shelf.` },
  { deed: "mochi", weight: 57, kicker: "FOOD",
    headline: (name) => `${name.toUpperCase()} RETURNED TO SENDER BY RICE CAKE`,
    subhead: (n, c) => `${n} walked away from a lump of mochi ${times(c)}. The mochi did not agree.`,
    brief: (n) => `Eientei says its mochi is for eating. ${n} says it was, briefly, transport.` },
  { deed: "bell", weight: 48, kicker: "NOISE",
    headline: (_, n) => (n > 20 ? "BELL ASKS FOR A DAY OFF" : "TEMPLE BELL RUNG BY SOMEBODY WHO 'JUST WANTED TO'"),
    subhead: (n, c) => `${n} rang it ${times(c)}. Residents as far away as the bamboo have put down their tea.`,
    brief: (n) => `The gatekeeper would like to know what ${n} has against sleep.` },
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

/** Four days a year, people come. */
export function reimuAtNewYear(coins: number): string {
  if (coins <= 0) return "Happy New Year! Isn't it a lovely morning? Have some sweet sake. The box? What box? Oh, *that* box. I had not even noticed it. **It is right there.**";
  if (coins < 9) return `Happy New Year! ${coins * 5} yen last year. I looked you up. I am sure this one will be **even better for both of us**.`;
  return `Happy New Year! ${coins * 5} yen. I put your name on a little wooden board, by the door, where the other shrine can see it. **Do come every day. There are four of them.**`;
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
  /** He knows its name and its purpose. How it works is another matter. */
  claim: string;
  /** How to use it */
  options: readonly [string, string, string];
  right: 0 | 1 | 2;
  after: string;
}

export const LOST_PROPERTY: ReadonlyArray<LostItem> = [
  { look: "A flat grey stick with thirty rubber buttons.", claim: "This is a *remote control*, for commanding things from afar. It has not said which things. I have been pointing it at Marisa.", options: ["Point it at a television", "Shout into the end of it", "Leave it out under a full moon"], right: 0, after: "At a *television*? Then it commands one thing only, and only from the sofa. What a small kingdom." },
  { look: "A clear umbrella with a train station's name on the handle.", claim: "This is an *umbrella*, for keeping off the rain. But you can see through it. Evidently the rain is meant to be watched.", options: ["Stand under it until spring", "Buy it wet, forget it dry", "Wear it as a hat"], right: 1, after: "So every one of them is on its way to being lost. That explains how many I receive." },
  { look: "A plastic egg on a chain. It beeps. It sounds hungry.", claim: "This is a *virtual pet*, for being looked after. I have offered it rice, twice daily. It prefers to scream.", options: ["Let it out for a walk", "Press the buttons to feed it", "Sit on it until it hatches"], right: 1, after: "The food is *inside as well*? Then I owe it an apology and three weeks of dinner." },
  { look: "A card with a magnetic stripe and somebody's exhausted photograph.", claim: "This is a *student identity card*, for proving that one is a student. The portrait is so tired that I believe it.", options: ["Show it for cheaper noodles", "Swear an oath on it", "Hang it in the family shrine"], right: 0, after: "It is good for *noodles*? Ours should do that. I shall draft a proposal, and lose it." },
  { look: "Two white beans in a box that snaps shut.", claim: "These are *wireless earphones*, for hearing music alone. I put one in each ear and heard nothing at all. It was very fine.", options: ["Plant them and wait", "Hold them up to a seashell", "Introduce them to a phone first"], right: 2, after: "So the music lives in the telephone and only *visits* the beans. Please don't tell the Prismrivers." },
  { look: "A paper cup with a cardboard sleeve. Someone has written *Yukaree* on it.", claim: "This is a *disposable cup*, for drinking from once. It has her name on it, so I take it to be an heirloom.", options: ["Drink, then throw it away", "Refill it for a thousand years", "Drink from the bottom"], right: 0, after: "They write her name on it and *then throw it away*? No wonder she came home in a mood." },
  { look: "A key ring with one key and a tiny plush frog.", claim: "This is a *bicycle key*, for unlocking a bicycle. I have no bicycle. I try it on other things, so that it keeps in practice.", options: ["Bury it by the lake", "Give it to Lady Suwako", "Take it back to its bicycle"], right: 2, after: "Then there is a bicycle somewhere in the Outside World, waiting. That is the saddest thing in this shop." },
  { look: "A folded paper map of underground tunnels in eleven colours.", claim: "This is a *subway map*, for travelling under the ground. I followed the red line out of the door and walked into the well.", options: ["Dig along the coloured lines", "Ride the trains it describes", "Hold it up to the light"], right: 1, after: "The trains are *already down there*? Then this is not a set of instructions. It is a warning." },
  { look: "A small white card. *BUY ⑨ GET 1 FREE*. Eight stamps.", claim: "This is a *loyalty card*, for proving one's loyalty. Eight stamps' worth. I don't know to whom, but I admire it.", options: ["Carry it into battle", "Burn it to seal the pact", "Buy one more, get one free"], right: 2, after: "One stamp away. She came all the way back over one stamp. Leave it on the counter, she'll be in again." },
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
