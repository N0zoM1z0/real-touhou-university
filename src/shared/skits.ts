/**
 * Two-sided campus skits keyed by character pair (`skits.ts`).
 * `a` and `b` are character ids (dialogue file name without extension). Each line is [speaker, text].
 */
export type SkitWhen = "any" | "day" | "night";

export interface Skit {
  a: string;
  b: string;
  when?: SkitWhen;
  lines: ReadonlyArray<readonly ["a" | "b", string]>;
}

export const SKITS: ReadonlyArray<Skit> = [
  // Scarlet Devil Mansion
  { a: "sakuya", b: "meiling", lines: [["b", "Zzz… no intruders… zzz…"], ["a", "Meiling."], ["b", "I'M AWAKE! I was guarding with my eyes closed!"], ["a", "The knife was only a reminder."]] },
  { a: "remilia", b: "meiling", when: "night", lines: [["a", "Gatekeeper. Report."], ["b", "Nobody got past me, my lady! Except Marisa. Twice."], ["a", "…I foresaw that. Obviously."]] },
  { a: "flandre", b: "meiling", lines: [["a", "Meiling, wanna play?"], ["b", "Does it have rules this time?"], ["a", "It has ONE rule!"], ["b", "I'll fetch my hat. And a will."]] },
  { a: "remilia", b: "sakuya", lines: [["a", "Sakuya, why is it so bright out?"], ["b", "That is the sun, my lady."], ["a", "Have it dimmed."], ["b", "The paperwork takes three days."]] },
  { a: "flandre", b: "remilia", lines: [["a", "Sister, I passed Demolition!"], ["b", "We don't offer Demolition."], ["a", "Not any more!"]] },
  { a: "sakuya", b: "patchouli", lines: [["a", "Your tea, Professor."], ["b", "I only just thought of asking for it."], ["a", "Yes. It has been ready for an hour."]] },
  { a: "flandre", b: "patchouli", when: "night", lines: [["a", "Patchy, is this book overdue?"], ["b", "It is on fire."], ["a", "So… yes?"]] },
  { a: "remilia", b: "reimu", when: "night", lines: [["a", "I came all this way to see you, Reimu!"], ["b", "Donation box is on the left."], ["a", "…I am the box's fate now."], ["b", "Then get in it."]] },

  // Magicians
  { a: "alice", b: "marisa", lines: [["a", "Marisa, my grimoire. Now."], ["b", "I'm just borrowin' it, ze!"], ["a", "Until when?"], ["b", "Until I die. It's a very clear policy."]] },
  { a: "alice", b: "patchouli", lines: [["a", "Did Marisa visit the library again?"], ["b", "Shelf 7 is now a draught."], ["a", "I'll bring the dolls. You bring the invoice."]] },
  { a: "sakuya", b: "marisa", lines: [["a", "You used the window again."], ["b", "The door had a gatekeeper on it."], ["a", "She was asleep."], ["b", "Didn't wanna wake her, ze."]] },
  { a: "flandre", b: "marisa", lines: [["a", "One coin?"], ["b", "One coin only buys you one try, ze."], ["a", "I meant one coin for you."]] },

  // Netherworld
  { a: "youmu", b: "yuyuko", lines: [["b", "Youmu, I'm hungry."], ["a", "You ate during attendance, Lady Yuyuko."], ["b", "That was the attendance snack."]] },
  { a: "yuyuko", b: "mystia", when: "night", lines: [["a", "One of everything, please~"], ["b", "One of every dish?"], ["a", "I was looking at you, but dishes are fine."], ["b", "…H-here's a menu!"]] },
  { a: "youmu", b: "mystia", lines: [["b", "Welcome! Where's your mistress?"], ["a", "I came to apologise in advance."], ["b", "I'll hide the eels."]] },
  { a: "youmu", b: "reisen", lines: [["a", "Your eyes make me dizzy."], ["b", "Your ghost makes ME dizzy."], ["a", "It is half of me."], ["b", "Then I'm half dizzy."]] },
  { a: "youmu", b: "aya", lines: [["a", "You printed that I am afraid of ghosts!"], ["b", "Are you?"], ["a", "…That is not the point."], ["b", "Front page, then!"]] },

  // Eientei
  { a: "kaguya", b: "mokou", when: "day", lines: [["b", "You're in my sunlight."], ["a", "You're in my century."], ["b", "Behind the bamboo. Five minutes."], ["a", "Make it ten, I have a seminar."]] },
  { a: "kaguya", b: "mokou", when: "night", lines: [["a", "Same time tomorrow?"], ["b", "Same time for the next thousand years."], ["a", "…Lamprey after?"], ["b", "You're paying."]] },
  { a: "reisen", b: "eirin", lines: [["b", "Udonge, did you label the samples?"], ["a", "Yes, Master! 'Medicine' and 'Not medicine'."], ["b", "Which one did you give the dean?"], ["a", "…I'll go and check on the dean."]] },
  { a: "kaguya", b: "eirin", lines: [["a", "Eirin, I attended a lecture today!"], ["b", "Princess, that was a video game."], ["a", "It had a tutorial."]] },
  { a: "reisen", b: "mokou", lines: [["a", "Um, which way to the clinic?"], ["b", "You LIVE there."], ["a", "The bamboo moved again!"]] },

  // Shrines
  { a: "sanae", b: "reimu", lines: [["a", "Our shrine had forty visitors today!"], ["b", "Mine had one. She was lost."], ["a", "I could lend you a rope!"], ["b", "I could lend you an amulet. Forehead height."]] },
  { a: "suwako", b: "sanae", lines: [["a", "Sanae, common sense check!"], ["b", "In Gensokyo you can't be bound by common sense!"], ["a", "Kero. Full marks."]] },
  { a: "suwako", b: "cirno", lines: [["b", "I froze a frog!"], ["a", "Did you."], ["b", "…It's a very well-treated frog."], ["a", "It had better be."]] },
  { a: "sanae", b: "nitori", lines: [["a", "Is that a REAL giant robot?!"], ["b", "It's an advertising balloon."], ["a", "Please don't say that in front of it."]] },
  { a: "suwako", b: "nitori", lines: [["a", "How's the reactor?"], ["b", "It's a kettle now."], ["a", "And the kettle?"], ["b", "…Let's not discuss the kettle."]] },

  // Yakumo household
  { a: "ran", b: "yukari", when: "day", lines: [["a", "Lady Yukari, it is past noon."], ["b", "Is it? I'll read yesterday's report tomorrow."], ["a", "I submitted it next week, as requested."]] },
  { a: "ran", b: "chen", lines: [["b", "Lady Ran! I got nine out of ten!"], ["a", "PERFECT. Wonderful. I am framing it."], ["b", "The tenth was my name."], ["a", "A trick question. Framing it."]] },
  { a: "chen", b: "yukari", lines: [["a", "Lady Yukari, where does the gap go?"], ["b", "Under your bed, dear."], ["a", "…"], ["b", "It's where the socks come from."]] },
  { a: "chen", b: "cirno", lines: [["b", "What's nine times nine?"], ["a", "Eighty-one!"], ["b", "WRONG! It's ⑨⑨! That's twice as strong!"]] },

  // Human Village
  { a: "akyuu", b: "kosuzu", lines: [["a", "Kosuzu, what is that humming?"], ["b", "A rare book!"], ["a", "Books don't hum."], ["b", "The rare ones do!"]] },
  { a: "akyuu", b: "keine", lines: [["b", "Your chronicle disagrees with my syllabus."], ["a", "I remember it perfectly."], ["b", "I ate that part of history."], ["a", "Then please cite your lunch."]] },
  { a: "chen", b: "keine", when: "day", lines: [["b", "Chen, your homework?"], ["a", "A cat ate it!"], ["b", "You are the cat."], ["a", "I know! I'm really sorry!"]] },
  { a: "alice", b: "rinnosuke", lines: [["b", "A telephone, for speaking with people far away."], ["a", "Does it work?"], ["b", "I have sat with it for a week. Neither of us has called."]] },
  { a: "remilia", b: "rinnosuke", when: "night", lines: [["a", "I'll take the most fearsome item you have."], ["b", "An alarm clock."], ["a", "…Wrap it. Slowly."]] },

  // Nobody is quite sure about this one
  { a: "koishi", b: "keine", lines: [["b", "Everyone is present. Thirty names, thirty-one chairs…"], ["a", "Here!"], ["b", "…Must be a draught."]] },
  { a: "koishi", b: "aya", lines: [["b", "Strange. There's an extra hat in every photo this week."], ["a", "It's a nice hat!"], ["b", "And now the hat has a voice-over."]] },
  { a: "koishi", b: "reimu", lines: [["b", "Who keeps leaving flowers in the donation box?"], ["a", "They're money, for flowers!"], ["b", "…The wind's chatty today."]] },
  { a: "yuuka", b: "wriggle", lines: [["a", "One of yours has been eating one of mine."], ["b", "I'll talk to him! Today! NOW!"], ["a", "No hurry. I have already talked to him."]] },
  { a: "yuuka", b: "cirno", lines: [["b", "I'm the strongest!"], ["a", "Are you standing on the grass?"], ["b", "…I'm the strongest over HERE."]] },
  { a: "yuuka", b: "marisa", lines: [["b", "That spark of mine is an original, ze."], ["a", "Is it."], ["b", "…It is a very respectful copy, ze."]] },
  { a: "wriggle", b: "mystia", lines: [["a", "I am here on behalf of several insects."], ["b", "I only cook eels! Honest!"], ["a", "They were hoping for a table by the window."]] },
  { a: "wriggle", b: "mokou", lines: [["a", "Could you burn slightly less, after dark?"], ["b", "Why? Am I scaring your lot?"], ["a", "They keep proposing to you."]] },
  { a: "wriggle", b: "cirno", lines: [["b", "I'm the strongest! What are you?"], ["a", "An insect. We carry fifty times our own weight."], ["b", "…I'm the SECOND strongest until Tuesday."]] },
  { a: "wriggle", b: "akyuu", lines: [["a", "About my entry."], ["b", "Harmless, common, found under stones?"], ["a", "*I* was looking for something I had dropped."]] },
  { a: "wriggle", b: "reisen", when: "night", lines: [["a", "Your eyes are glowing."], ["b", "So are you."], ["a", "…At the front?"], ["b", "No."]] },
  { a: "flandre", b: "koishi", lines: [["a", "Koishi! I can see you!"], ["b", "You can? How?"], ["a", "I just look where nobody is!"]] },
];

/** Solo lines used when two characters meet without a skit of their own. */
export const SMALL_TALK: Readonly<Record<string, ReadonlyArray<string>>> = {
  sakuya: ["I have four minutes. I can make it four hours.", "The clock tower is running late. I had a word with it."],
  remilia: ["Fate says you were about to compliment my hat.", "Elegance, charisma, and SPF 9000."],
  flandre: ["I only broke TWO things today!", "Do you think the bus is sturdy?"],
  alice: ["Shanghai says hello. Hourai says something ruder.", "I'm not lonely. I have a seating plan."],
  youmu: ["What cannot be cut by this blade is almost nothing. The cafeteria bread counts.", "I'm not lost. I'm patrolling."],
  yuyuko: ["Do you smell dango? I always smell dango.", "Lovely day to be dead~"],
  reisen: ["Please don't look at my eyes. It's in the campus safety leaflet.", "Tewi swept the path for me. I'm taking the bus."],
  kaguya: ["I've been meaning to graduate for about thirteen hundred years.", "Attendance is a very short kind of eternity."],
  sanae: ["Miracles are ten percent off for students!", "The gods are great and so is the ropeway!"],
  suwako: ["Kero.", "I used to run this whole valley, you know."],
  akyuu: ["I'll be writing this down.", "Nine lifetimes and there's still a reading list."],
  ran: ["This route is 4.7% longer than it needs to be.", "Has anyone seen Chen eat lunch today? A proper lunch?"],
  chen: ["I'm an honour student AND a shikigami!", "I did NOT fall in the pond. The pond moved."],
  yuuka: ["Good. Nobody has been here. I should have heard.", "This one has grown. This one has not. We shall have a word, you and I."],
  wriggle: ["Left! LEFT! …Not you. The four hundred behind you.", "Office hours are from dusk until somebody turns on a lamp."],
  koishi: ["Nobody asked, so I answered!", "I've been in this class all year!"],
};

export function pairKey(x: string, y: string): string {
  return x < y ? `${x}|${y}` : `${y}|${x}`;
}

const BY_PAIR = new Map<string, Skit[]>();
for (const s of SKITS) {
  const k = pairKey(s.a, s.b);
  const list = BY_PAIR.get(k);
  if (list) list.push(s);
  else BY_PAIR.set(k, [s]);
}

/** Skits available to this pair at this hour. */
export function skitsFor(x: string, y: string, dark: boolean): Skit[] {
  const list = BY_PAIR.get(pairKey(x, y));
  if (!list) return [];
  return list.filter((s) => !s.when || s.when === "any" || (s.when === "night") === dark);
}

/** Characters this one has something to say to, at any hour. */
export function skitPartners(id: string): string[] {
  const out = new Set<string>();
  for (const s of SKITS) {
    if (s.a === id) out.add(s.b);
    else if (s.b === id) out.add(s.a);
  }
  return [...out];
}

/** Reading time for one skit line before the other character replies. */
export function skitLineMs(text: string): number {
  return Math.min(4600, 1500 + text.length * 42);
}
