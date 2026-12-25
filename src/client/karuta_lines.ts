/** What is read out (`shared/karuta.ts`), three lines for each card, in the order of `DECK`. Whoever says it is on the card. */
export const CARDS: ReadonlyArray<readonly [string, string, string]> = [
  ["The donation box is empty again. So is my teacup.", "It was a youkai. I have not looked yet, but it was.", "I will solve it after tea."],
  ["I am only borrowing it, until I die, da ze.", "A mushroom is ordinary until one has eaten it.", "If it is not flashy, it is not magic."],
  ["I'm the strongest! Count again!", "The answer is ⑨. What was the question?", "I froze it so that it would keep."],
  ["Tea is ready. It was ready yesterday, too.", "Who has been at my knives, in the moment nobody noticed?", "I stop time to dust it."],
  ["Tonight the moon is red, because I told it to be.", "Fate brought you here. I sent it.", "Bring the parasol. No, the BIG one."],
  ["Do you want to play? The last one broke.", "Four of me, and still nobody to talk to.", "I have been downstairs for 495 years. It is quite nice."],
  ["Quiet in the— *cough* —library.", "I had a spell for that, and no breath to say it.", "She has taken another one. Bolt the window."],
  ["I was not asleep. I was guarding with my eyes shut.", "One more step, and— zzz.", "The gate is closed, but the wall is easy."],
  ["What cannot be cut by this sword is almost nothing.", "Half of me is ready. The other half is behind the tree.", "The stairs are swept. All of them."],
  ["The blossoms are lovely. Are they edible?", "I have been dead for a thousand years, and never missed lunch.", "Just one more dumpling, for each of us, and there is only me."],
  ["Mind the gap. It minds you.", "Five more minutes. Wake me in spring.", "I am seventeen, and I have been for a long time."],
  ["Nine tails, and all of the paperwork.", "I have calculated the length of the river Sanzu. She was asleep.", "Fried tofu is not a bribe. It is a salary."],
  ["Don't call me with that thing. All right, I'm coming.", "I am a shikigami, until it rains.", "My cats listen to me. When there is fish."],
  ["Every one of them is sewn by hand. They wave with theirs.", "I always keep a little strength back. You need not know how much.", "Shanghai, show the guest where the door is."],
  ["Look into my eyes. No, not THERE, where are you going?", "I deserted the moon, and now I sell medicine from door to door.", "Do not step there. Or there. She has been out all night, digging."],
  ["Take this twice a day. I will watch what happens.", "I made an elixir once. Nobody has ever finished getting over it.", "The night was too short, so I took it out."],
  ["Bring me the bowl of the Buddha, and be home for dinner.", "I have lived forever, and spent most of it indoors.", "Five suitors, five questions, no weddings."],
  ["It only burns for a moment. Then I start again.", "I will see you out of the forest. Mind the rabbit holes.", "She killed me on Tuesday. It is my turn."],
  ["Homework. NOW. Or it is the head.", "It is all in the history. I ate the rest.", "On a night with a full moon, do not hand it in late."],
  ["EXTRA! EXTRA! I have not checked any of it!", "The fastest in Gensokyo, and still past the deadline.", "One photograph, please. Look guilty."],
  ["Humans are our sworn friends. Do you have a cucumber?", "It is perfectly safe. Stand over there.", "I took it apart, and it was happier."],
  ["In Gensokyo one must not be held back by common sense!", "I moved the shrine, the lake, and my television.", "Faith is up eight percent this week!"],
  ["Ribbit. I was a god before it was cool.", "This hat can see you.", "The frogs were here first. So was I."],
  ["I was behind you the whole time.", "I do not know why I am here either. Isn't it nice?", "I phoned. You did not turn round."],
  ["You were about to say “no”. And then a rude word.", "I know which card you want. I know which one you will hit.", "Nobody visits me. I can hear them deciding."],
  ["Lamprey is better than chicken, chicken, chicken!", "Sing along, and you will not find the way home.", "It gets dark so early at my stall. Only there."],
  ["I'm a firefly. Say “beetle” once more.", "Wake-up calls at any hour, by nine thousand of my friends.", "I am a girl. It is a CAPE."],
  ["You look lucky! That will be five yen.", "Health is important. Especially before the hole.", "I never lie. That was one."],
  ["I know what it is called and what it is for. Not how.", "It is not for sale. None of it is. Welcome.", "Three months, and she has not paid for the tea."],
  ["I can read this. It says “do not read this aloud”.", "Late fees are two sen a day, and your soul.", "It arrived without an author. It has teeth."],
];
export const NAMES = ["Reimu", "Marisa", "Cirno", "Sakuya", "Remilia", "Flandre", "Patchouli", "Meiling", "Youmu", "Yuyuko", "Yukari", "Ran", "Chen", "Alice", "Reisen", "Eirin", "Kaguya", "Mokou", "Keine", "Aya", "Nitori", "Sanae", "Suwako", "Koishi", "Satori", "Mystia", "Wriggle", "Tewi", "Rinnosuke", "Kosuzu"] as const;
/** By whoever has the pointer: Akyuu, Keine, Kosuzu. */
export const SWATS = [
  ["There. I have known that one for nine lives.", "I remember where every card was in the year 1173.", "You were thinking. That is the mistake.", "I shall write that nobody else moved."],
  ["Too slow. You will copy that line out a hundred times.", "It was in last week's lesson.", "This one is mine. Sit up straight.", "Somebody did not do the reading."],
  ["I got one! I got one!", "Sorry! It was RIGHT there.", "I read a lot.", "That is what the pointer is for."],
] as const;
export const DEAD = "That one is not on the floor, and never was. Anybody lying down may get up again.";
