/** What people say on a full sled (`sled_lines.ts`). */

/** How somebody sits. */
export const enum Pose {
  Calm = 0,
  /** Cannot keep still. */
  Bounce = 1,
  /** Asleep before it has left. */
  Doze = 2,
  /** Not quite touching it. */
  Hover = 3,
  /** The wrong way round. */
  Back = 4,
  /** As straight as a sword. */
  Stiff = 5,
}

interface Lines {
  /** Sitting down. */
  readonly sit: string;
  /** With a board round their neck. */
  readonly home: string;
  /** Once everybody has landed there. */
  readonly there: string;
  readonly pose?: Pose;
}

const LINES: Readonly<Record<string, Lines>> = {
  reimu: { sit: "Is there a donation box on this?", home: "Why does it say HOME on me?", there: "While you are all up here: mind the tiles. They cost money." },
  marisa: { sit: "I'll only be borrowing the seat.", home: "Hey, free sign!", there: "I know this chimney. We have met.", pose: Pose.Bounce },
  yukari: { sit: "Eight, nine. Where one draws the line is up to me.", home: "Oh my. A boundary with a string.", there: "I had left the window open. In the sky.", pose: Pose.Hover },
  keine: { sit: "Everybody sit up straight, please.", home: "This is spelled correctly. Good.", there: "Since you are all here. Page nine." },
  patchouli: { sit: "Is it far? I have eleven steps in me.", home: "It is touching my book.", there: "Nobody touch the weather vane. *Mukyuu.*" },
  eirin: { sit: "I shall sit where I can see all of you.", home: "This is a tag. I usually write those.", there: "Form a queue. Bruises on the left.", pose: Pose.Stiff },
  nitori: { sit: "No springs? No brakes? I could FIX this.", home: "Ooh. Analogue navigation!", there: "Blub! Blub blub. Blub?" },
  aya: { sit: "Off the record, scoot over.", home: "Nobody take a picture. That's MY job.", there: "Exclusive! Nine land on newspaper! Oh. OUR newspaper." },
  sakuya: { sit: "I was already sitting here.", home: "I do not recall putting this on.", there: "We are precisely on time. Please do not lean on the hand.", pose: Pose.Stiff },
  remilia: { sit: "The front is mine. Wherever I sit is the front.", home: "It suits me. Everything suits me.", there: "Welcome. You may look at the moon. It is also mine." },
  flandre: { sit: "What happens if I push?", home: "It says HOME! I never get to go OUT!", there: "Aw. It's my house. From the wrong side, though!", pose: Pose.Bounce },
  cirno: { sit: "I am the STRONGEST passenger!", home: "I live EVERYWHERE that is cold!", there: "My castle! Wipe your feet! Do NOT all stand on one side!", pose: Pose.Bounce },
  alice: { sit: "Careful. There are eleven of us, if you count Shanghai.", home: "The lettering is dreadful.", there: "I would have put the kettle on, if anybody had written." },
  youmu: { sit: "My other half needs a seat, too.", home: "I must be home before supper. Lady Yuyuko's, not mine.", there: "The petals here want sweeping. I shall just… while we are up here.", pose: Pose.Stiff },
  yuyuko: { sit: "Will there be something to eat on the way?", home: "Does it come with a home-cooked meal?", there: "Only the stairs are left. Who is carrying me?", pose: Pose.Hover },
  reisen: { sit: "I was told there would be NO running today.", home: "Please don't tell Master about this.", there: "Quietly. If she hears us we will all be given medicine." },
  kaguya: { sit: "I have not been outside since… is this outside?", home: "I have been sent home before. It did not take.", there: "I have never seen the house from here. It has a roof!", pose: Pose.Doze },
  mokou: { sit: "If it tips over, I'll live.", home: "Nobody's asked me home in ages.", there: "This is it. No, there is no house. That IS the house." },
  sanae: { sit: "In the outside world we have belts for this!", home: "Is this a miracle? I am counting it as a miracle.", there: "Two bows, two claps! The gods are directly below us!" },
  suwako: { sit: "Kero. Budge up.", home: "The hat stays on. The sign goes under the hat.", there: "Say hello to the big one. He was here first.", pose: Pose.Bounce },
  akyuu: { sit: "I shall remember every one of these elbows.", home: "I have been home a hundred and twenty years. With breaks.", there: "In the entry it will say that we came by the door." },
  kosuzu: { sit: "Is this one of THOSE sleds? It has a smell of demon book.", home: "I can read this one! It says HOME.", there: "Please walk on the ridge. Under the rest of it there are books." },
  rinnosuke: { sit: "Its name is SLED. Its use is… to be regretted.", home: "I can tell what it is for, and I would rather not.", there: "As you are here: everything is for sale except what you want.", pose: Pose.Stiff },
  mystia: { sit: "Who is watching my grill?", home: "I'm a shop sign? But I HAVE a shop sign!", there: "Nine! Nine at once! Sit, sit, SIT!" },
  meiling: { sit: "I am on my break.", home: "Zzz… five more… hm? Is it heavy, or is it me?", there: "Nobody got in while I was away. Unless they did.", pose: Pose.Doze },
  ran: { sit: "Nine passengers, one and a half square metres. It does not go. We are sitting on it.", home: "Correct in nine places out of nine.", there: "A torii is for walking UNDER. I wish that to be noted.", pose: Pose.Stiff },
  chen: { sit: "It's cold! It's cold! It's COLD!", home: "Is there a mouse in it?", there: "I can get up things. I never said DOWN.", pose: Pose.Bounce },
  koishi: { sit: "Nobody has noticed that I was here first.", home: "Home is where nobody is looking.", there: "I do not live here. But they have never noticed.", pose: Pose.Back },
  wriggle: { sit: "There are more of me than you think.", home: "All of us live there, yes.", there: "Mind the bees. The bees say mind you." },
  yuuka: { sit: "I do hope this does not go over any flowers.", home: "There. I had left the kettle on.", there: "Thank you. You may go now. Slowly." },
};

const NOBODY: Lines = { sit: "Room for one more?", home: "Me?", there: "Is this where we wanted to go?" };
/** Someone with a leaf on their head. */
const THING: Lines = { sit: "…", home: "…!", there: "… …" };

export const linesOf = (who: string, thing: boolean): Lines => (thing ? THING : (LINES[who] ?? NOBODY));
export const poseOf = (who: string): Pose => LINES[who]?.pose ?? Pose.Calm;

export const COUNT = ["One!", "Two!", "Three!", "Four!", "Five!", "Six!", "Seven!", "EIGHT! Full!", "NINE! See?"];
export const SQUEEZED = ["Oof.", "That is my foot.", "Whose elbow is this?", "Breathe in!", "I can feel somebody's sword.", "There. Plenty of room.", "Is it always this full?", "Hup."];
export const ALONG = ["Wheee!", "Lean! LEAN!", "Who is steering?", "Is anybody steering?!", "My hat!", "Mind the BUS!", "I can see my house!", "Is this ice NEW?", "Do not let go! Of ME!"];
export const CREW = ["Nobody freezes roads faster!", "Left! No, the OTHER left!", "Hold on, I am still making this bit!", "The lake is MINE, we can go where we like!"];
export const PLACED = ["Ow.", "Again!", "Whose leg is that?", "I meant to do that.", "Is this it?", "Nobody move. I have lost a shoe."];
export const EEP = ["Eep!", "Was that a BENCH?", "I felt a breeze.", "Seven, eight… nine?"];
export const AFTER = ["After you.", "No, no. You first."];
export const GUARDING = ["If I'm not sitting right here when it goes, I scream.", "She said to sit here and not to move. I only get up for customers.", "He wobbles. Is he supposed to wobble?", "Eight behind me. I have been told to count."];
export const FRYING = ["Coming right up! Nobody leave!", "One lamprey! Keep my seat!"];
export const FRIED = ["Here you are, hot! Now, where was I… here?", "There! Shove up, shove up."];
export const SQUASHED = ["…!", "This is MY s… mmf!"];
export const TWICE = ["I am here ALREADY? Then I can go home."];
