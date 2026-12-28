/**
 * What the set says (`lines.ts`). Channel 1 has a paper's ticker, Channel 2 what somebody is really thinking about.
 * Everything here is made up by the set.
 */

/** For each resident: the news of them, and what goes on inside. */
export const PEOPLE: Readonly<Record<string, { news: readonly string[]; inside: readonly string[] }>> = {
  reimu: { news: ["Shrine maiden sweeps the same square metre since breakfast", "Hakurei denies that she is waiting for donations"], inside: ["If I look busy, somebody will pay me.", "Five yen. It was only five yen.", "I could exterminate that cloud."] },
  marisa: { news: ["Ordinary magician seen leaving, carrying more than she came with", "Kirisame: 'borrowed' is a matter of when one looks"], inside: ["It is not stealing if I go first.", "Act natural. There are three books on you.", "Whose mushroom was that."] },
  yukari: { news: ["Youkai of boundaries asleep, sources say", "Gap sighted. Nobody admits to having used it"], inside: ["zzz... I can see you... zzz", "Somebody moved a border. Oh. Me.", "Seventeen. Still seventeen."] },
  keine: { news: ["Teacher reports no homework handed in, again", "Village history said to be in good hands"], inside: ["I could make it so the homework was never set.", "Count the children. Count them again.", "History says I marked these already."] },
  patchouli: { news: ["Librarian spotted out of doors; witnesses being counselled", "Knowledge girl reads while walking, walks into knowledge"], inside: ["Stairs. Why are there stairs.", "If I do not move, I cannot be late.", "This book is reading me back."] },
  eirin: { news: ["Pharmacist calls new medicine 'perfectly ordinary'", "Rabbits decline to comment on clinical trial"], inside: ["A dose is a matter of opinion.", "The rabbit will not notice.", "I have forgotten nothing in ages. It is awful."] },
  nitori: { news: ["Kappa engineer unveils device; device unveils itself", "Cucumber futures steady"], inside: ["The self-destruct stays in.", "They paid for version one.", "Cucumber. Invoice. Cucumber."] },
  aya: { news: ["This newspaper's finest reporter is at work", "Exclusive: reporter found to be excellent"], inside: ["If it has not happened, I can manage it by lunch.", "That angle is worse. Good.", "Hatate must never see this."] },
  sakuya: { news: ["Head maid finishes day's work before it starts", "Mansion reports not one speck of dust, or else"], inside: ["Stopped time to sneeze. Nobody will ever know.", "The Mistress has spilt it again. Nine times.", "Fourteen knives. There should be fifteen."] },
  remilia: { news: ["Scarlet Devil takes the air under a parasol", "Mistress of the mansion fell off chair 'on purpose'"], inside: ["I meant to do that.", "Fate says: tomato juice.", "Is it night yet. Is it. Is it."] },
  flandre: { news: ["Younger Scarlet let out; campus reinforced", "Nothing broken so far, officials stress"], inside: ["I am being very good. Look how good.", "That would make a nice noise.", "Is somebody in the box? Hello, box."] },
  cirno: { news: ["Ice fairy declares herself strongest; no challengers reachable", "Local frog files complaint"], inside: ["Nine and nine is two nines. Checked.", "Strongest. Strongest. What was I doing.", "The frog started it."] },
  alice: { news: ["Puppeteer takes tea with unusually attentive dolls", "Seven-coloured magician seen having friends, says doll"], inside: ["It is normal to talk to dolls if they answer.", "Shanghai has been looking at me oddly.", "Nobody came to tea. Good. Good."] },
  youmu: { news: ["Gardener trims hedge, hedge, part of bench", "Half-phantom shopping for the third time today"], inside: ["If I cut it, I will understand it.", "Half of me is brave.", "Lady Yuyuko has eaten the shopping."] },
  yuyuko: { news: ["Ghost princess tours food stalls; stalls tour empty", "Netherworld denies shortage"], inside: ["Is that a very large dumpling? It is now.", "I have died already, so: seconds.", "Youmu is so easy."] },
  reisen: { news: ["Moon rabbit on errand avoids all eye contact", "Lunatic eyes 'fine', says rabbit, not looking"], inside: ["Do not look at anybody. Somebody is looking.", "A rabbit of the Moon, buying radishes.", "Master said 'only a little injection'."] },
  kaguya: { news: ["Princess goes outside; astronomers informed", "Lunar royal 'very busy', on a bench"], inside: ["Day nine of going outside. Terrible.", "I could do it tomorrow. I have all of them.", "One more level."] },
  mokou: { news: ["Immortal walks past, on fire only slightly", "Mokou denies looking for anybody in particular"], inside: ["Where is that princess. Not that I am looking.", "Dying would be quicker than walking.", "Charcoal. Everything is charcoal."] },
  sanae: { news: ["Wind priestess offers miracles, terms apply", "Moriya shrine reports faith up, Hakurei unavailable"], inside: ["Outside, this would have an app.", "Miracles by appointment.", "Is it common sense if I say it is not?"] },
  suwako: { news: ["Native god found sitting. Sitting continues", "Frog weather expected"], inside: ["Ribbit. (Nobody can prove anything.)", "Kanako thinks it is her shrine.", "All the ground is mine. Do not tell."] },
  akyuu: { news: ["Child of Miare records today's events, including this one", "Hieda chronicle 'completely impartial', says Hieda"], inside: ["I shall remember this. Unfortunately.", "Write it kinder. No. Write it.", "Tea first. History keeps."] },
  kosuzu: { news: ["Bookshop girl opens interesting book; shop evacuated", "Suzunaan has nothing forbidden in stock, officially"], inside: ["It only bites if read aloud. Reading it aloud.", "The book is fine. The book is not fine.", "Akyuu must not find out."] },
  rinnosuke: { news: ["Shopkeeper appraises passer-by; no sale", "Kourindou reports record week of nothing sold"], inside: ["It is called a television. It is looked at. By whom?", "If nobody buys it, it is a collection.", "Put it on whose tab?"] },
  mystia: { news: ["Night sparrow sings; several people lose their way", "Lamprey stall under new, identical management"], inside: ["Remember the song. Forget the price. Or...", "Night blindness, half price tonight.", "Sparrow is not on the menu. Never."] },
  meiling: { news: ["Gatekeeper maintains vigil with eyes closed", "Mansion gate 'never better guarded', says gatekeeper"], inside: ["(not asleep) (asleep)", "If a knife lands, I will wake.", "Guarding the insides of my eyelids."] },
  ran: { news: ["Nine-tailed fox does sums for two", "Shikigami observed buying fried tofu, officially for supper"], inside: ["Nine tails. So much conditioner.", "Five minutes, she said. That was spring.", "I am not her alarm clock. I am her alarm clock."] },
  chen: { news: ["Cat sits in box of no known purpose", "Shikigami of a shikigami pushes item off table"], inside: ["Box. BOX.", "I pushed it and it fell. Science.", "Ran-sama is watching. Be good for nine seconds."] },
  koishi: { news: ["No news", "Nothing to report"], inside: ["You can see me? You can SEE me.", "I am not thinking anything. Isn't it nice.", "Hello from right behind you."] },
  wriggle: { news: ["Insect leader calls for respect; is swatted at", "Firefly display rehearsing"], inside: ["I am NOT a cockroach.", "The fireflies want overtime.", "Somebody said bug spray. I heard."] },
  yuuka: { news: ["Flower youkai smiles; area cleared", "Sunflowers thriving, visitors less so"], inside: ["That one trod on a flower. I have the face.", "Smile. They hate it when I smile.", "Water, then vengeance."] },
};

export const STRANGER = { news: ["A student is going about", "Student seen not attending anything"], inside: ["Is anybody watching me?", "I should be in class.", "I left something on."] };

/** The paper on what somebody has been up to. `{who}` is them. */
export const DEEDS: Readonly<Record<string, string>> = {
  climb: "{who} has climbed into the television",
  tap: "{who} swears that somebody touched them",
  wave: "{who} is waving at you",
  fly: "{who} is in the air", spell: "{who} declares a spell card", sig: "{who} does the thing they are known for", boo: "{who} has given somebody a fright", poof: "{who} is now something else",
  ice: "{who} is skating, not by choice", bump: "Collision! {who} involved", size: "{who} is the wrong size", giant: "Something very large on campus; {who} at the scene", ram: "{who} has run into somebody",
  sumo: "{who} takes up wrestling", spud: "{who} holds something hot", dig: "{who} is digging where they should not", hitch: "{who} is being towed", horn: "{who} sounds the horn, and sounds it", bench: "{who} has done something to a bench",
  jizo: "{who} makes an offering to a statue", mochi: "{who} is stuck to somebody", bell: "The bell! {who} did it", coat: "A very tall stranger is several people, {who} among them", toad: "A toad of unusual size; {who} is inside",
  ball: "Snowball rolling with {who} in it", head: "{who} has mislaid their head", puff: "{who} is round", stilt: "{who} walks tall", ants: "Ants making off with {who}", smell: "{who} is drawn to a grill against their will",
  root: "{who} shakes the bamboo, the bamboo answers", swap: "{who} is not who they were", borrow: "{who} is borrowing in a hurry", shout: "{who} is shouting at the mountain", quake: "The ground moves; {who} blamed", carpet: "{who} is aboard a carpet", crow: "{who} is being carried off by crows",
};

/** What is thrown at the glass. */
export const THROWN: Readonly<Record<string, string>> = {
  cirno: "a frozen frog", marisa: "a star", reimu: "an amulet", mystia: "a lamprey", sakuya: "one knife, exactly", yuyuko: "nothing; she ate it first", youmu: "half of something",
  nitori: "a cucumber", chen: "a fish bone", suwako: "mud", aya: "a late edition", yuuka: "a very heavy sunflower", eirin: "a syringe", flandre: "something that used to be a chair", ran: "fried tofu, then went to get it back",
};

/** Said back to a knock on the sky. */
export const KNOCKED: readonly string[] = ["Who is knocking on the sky?", "Come in? No. Do not come in.", "If that is Yukari, I am out.", "The sky said knock knock.", "I did not order anything.", "...Hello?"];
/** And to the eye. */
export const NOTICED: readonly string[] = ["Is the sky looking at me?", "Rude.", "Have I got something on my face?", "Hello up there!", "...Yukari?", "Do not look now. Look now.", "My good side is the other one."];

/** A hand that is not there, on a shoulder that is. */
export const STARTLED: readonly string[] = ["WHO. Who did that.", "Eep!", "Very funny. Very, very funny.", "I did not scream. That was a sneeze.", "...Koishi?", "Something touched me. Somebody take a note.", "Not again. Not from behind."];

/** What the channel from outside has to say about whoever is out there. `{m}` is minutes. */
export const OUTSIDE = {
  long: "They have been at this for {m} minutes.",
  late: ["It is very late out there. Somebody should tell them.", "They should be asleep. So should we."],
  morning: ["They have not had breakfast. One can tell."],
  any: ["They seem to be playing something. It has a shrine in it.", "Do they know we can see the window?", "That is no way to sit. Eirin agrees.", "Drink some water. — Ran", "They keep talking to us. We keep answering."],
};
