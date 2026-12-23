#!/usr/bin/env python3
"""
Generate all 28 Touhou University NPC dialogue trees in public/content/dialogues/.
Grounded in the canonical lore of Touhou University (Seven Schools, Eight Faculty,
campus incidents, fieldwork, clubs, and authentic Touhou Project character voices).
"""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "content" / "dialogues"

DIALOGUES: dict[str, dict] = {
    "reimu": {
        "speakerName": "Prof. Reimu Hakurei — Boundary & Incident Studies",
        "portrait": "portraits/reimu-mobile.webp",
        "greetings": [
            "Welcome to Touhou University. If you see the donation box wandering off campus again, leave it alone—it knows the way home.",
            "Oh, a new student? Good. Keep the barrier intact, obey the Spell-Card Rules, and please don't start an incident before lunch."
        ],
        "options": [
            {
                "prompt": "What do you teach in Incident Studies?",
                "answer": "BIS-101 Incident De-escalation and Hakurei Barrier Practicum. Usually I find the culprit before the report is finished, then remember students still need notes on the method."
            },
            {
                "prompt": "Can I practice Spell-Card Danmaku here?",
                "answer": "Step right inside **Boundary Hall**! We built a live Spell-Card Practicum simulator inside. Hold `Shift` to focus your hitbox, graze bullets for points, and try not to break the furniture."
            },
            {
                "prompt": "Why is there an arrow painted under the repair box?",
                "answer": "Administration got tired of chaining it down after I carried it back to the shrine three times this month. Honestly, it belongs by the steps."
            }
        ]
    },
    "yukari": {
        "speakerName": "Prof. Yukari Yakumo — Founding Sage of Boundary Studies",
        "portrait": "portraits/yukari-mobile.webp",
        "greetings": [
            "Ara, you crossed the Vermilion Bridge right on time. Boundaries are most interesting precisely where everyone assumes they are fixed.",
            "Welcome to Gensokyo's premier university. Mind the Gap Stations—I tuned them myself so commuters arrive slightly before they regret walking."
        ],
        "options": [
            {
                "prompt": "Wait—did a classroom really disappear last week?",
                "answer": "I merely moved Room 204 between presence and absence to prove the syllabus never says a lecture hall must remain on campus. The make-up notice is still taped inside."
            },
            {
                "prompt": "How do the Yakumo Gap Transit Pavilions work?",
                "answer": "Walk up to any purple-glowing **Gap Station** on campus and press **E**. You can fold straight across Misty Lake, Youkai Mountain, Eientei, or Hakurei Gate in a heartbeat."
            },
            {
                "prompt": "What is on your Boundary Topology midterm?",
                "answer": "Question One asks you to redraw the boundary of Question One. Most students stare at the paper for forty minutes—and that is already half the lesson."
            }
        ]
    },
    "keine": {
        "speakerName": "Dean Keine Kamishirasawa — History & Records",
        "portrait": "portraits/keine-mobile.webp",
        "greetings": [
            "Good day! Have you logged your attendance? Please do not tell me history ate your homework—I know very well what I have and haven't eaten.",
            "Welcome to the History Quarter. Remember: distinguish what happened, what was recorded, and what people were permitted to remember."
        ],
        "options": [
            {
                "prompt": "Can I take the Touhou University Entrance Exam?",
                "answer": "Step inside **Hieda History Hall**! The Terakoya Examination Desk is open to all visitors—test your Gensokyo scholarship and sign the Hieda Chronicle."
            },
            {
                "prompt": "What happened to last week's roll call?",
                "answer": "After students claimed history erased their tardiness, I held an unannounced roll call. Somehow *that* roll call vanished from two archives by sunset."
            },
            {
                "prompt": "Any advice for freshmen?",
                "answer": "Visit Hieda no Akyuu in the archives, respect the Village curfew on full-moon nights, and never cite a Bunbunmaru headline as a primary source."
            }
        ]
    },
    "patchouli": {
        "speakerName": "Prof. Patchouli Knowledge — Elemental Magic Theory",
        "portrait": "portraits/patchouli-mobile.webp",
        "greetings": [
            "Keep your voice down near Misty Lake Library. Seven-day elemental resonance does not tolerate shouting or damp umbrellas.",
            "Ah, a visitor. If you see Marisa leaving with armfuls of 'self-propelled' grimoires, kindly alert Sakuya immediately."
        ],
        "options": [
            {
                "prompt": "Tell me about Misty Lake Library.",
                "answer": "Thirty-six thousand catalogued volumes across the Scarlet Annex—though several shelves prefer hovering near the ceiling during full moons. Step inside to browse the reading floor."
            },
            {
                "prompt": "Why does Interlibrary Loans list you as a 'high-risk precedent'?",
                "answer": "Because I rejected an overdue notice on the grounds that 120 years is statistically insufficient to establish permanence. I stand by my methodology."
            },
            {
                "prompt": "What is Seven-Day Elemental Theory?",
                "answer": "Fire, Water, Wood, Metal, Earth, Sun, and Moon—composed cleanly without blowing holes in the roof. Unlike *certain* Applied Magic labs next door."
            }
        ]
    },
    "marisa": {
        "speakerName": "Prof. Marisa Kirisame — Applied Magic & Prototyping",
        "portrait": "portraits/marisa-mobile.webp",
        "greetings": [
            "Yo! Welcome to the flashiest campus in Gensokyo, ze! Wanna see how fast a Magic Broom clears Misty Lake?",
            "Heya! Grab a broom from the rack or drop by the **Seven-Day Lab**—we're testing a totally reproducible Master Spark prototype!"
        ],
        "options": [
            {
                "prompt": "How do I ride a Magic Broom on campus?",
                "answer": "Look for the **Magic Broom** button in the top HUD (or press `R` to dismount)! You'll zip across campus with a trail of gold stars—just don't fly low through Hakurei Gate, da ze!"
            },
            {
                "prompt": "Patchouli says two grimoires are missing from Revision 7...",
                "answer": "Whoa, hey! I didn't *borrow* 'em—the books followed me out the door! I'm returning them right after I finish my thesis... eventually."
            },
            {
                "prompt": "What is your class 'Reproducible Failure' about?",
                "answer": "Anyone can make a magic circle explode once. Real scientists document the blast radius, tune the mini-hakkero, and make it explode *prettily* on command!"
            }
        ]
    },
    "eirin": {
        "speakerName": "Prof. Eirin Yagokoro — Lunar Medicine & Life Science",
        "portrait": "portraits/eirin-mobile.webp",
        "greetings": [
            "Welcome to Eientei Campus Clinic. Please state your symptoms clearly before crossing the bamboo path—and no, 'danmaku fatigue' does not require an Hourai Elixir.",
            "Good afternoon. Our Lunar Pharmacy dispenses remedies for spell-card burns, mist-induced drowsiness, and midterm panic."
        ],
        "options": [
            {
                "prompt": "Can I visit inside Eientei Clinic?",
                "answer": "Certainly. Walk right through the main shoji doors. We have an Hourai Herbal Tea counter that will put an extra spring in your step—completely side-effect free. Mostly."
            },
            {
                "prompt": "Why does the Moon-Rabbit Shuttle timetable vanish during emergencies?",
                "answer": "Tewi edits the schedule whenever she thinks it will be amusing. Use the **Gap Station** if you prefer deterministic arrival times."
            },
            {
                "prompt": "Is the Bamboo Forest safe for students?",
                "answer": "Stay on the stone lanterns along the Three-Breath Bamboo Way and you will arrive cleanly. Wander off-trail and Mokou will have to escort you back."
            }
        ]
    },
    "nitori": {
        "speakerName": "Prof. Nitori Kawashiro — Kappa Engineering",
        "portrait": "portraits/nitori-mobile.webp",
        "greetings": [
            "Ally! Welcome to Youkai Mountain's finest engineering lab! Have you tried our Kappa Steam Scooter or the **thXX Reconstruction Arcade** inside?",
            "Hey, fellow tinkerer! Step inside **Kappa Engineering Workshop**—I wired up a Hisoutensoku calibration console and a genuine Touhou local DAT jukebox!"
        ],
        "options": [
            {
                "prompt": "What's inside the Kappa Engineering Workshop?",
                "answer": "Three things: our Hisoutensoku reactor tuner, the Spell-Card Danmaku Practicum cabinet, and our **Touhou Source Reconstruction Terminal** linking straight to `th08-web` and `N0zoM1z0/th01..th20`!"
            },
            {
                "prompt": "Wait—can I play original TH08 music in here?",
                "answer": "Yep! We never distribute retail files, of course—strictly clean-room! Drop your own legally owned `thbgm.dat` into the Workshop Jukebox and it streams straight from your browser memory!"
            },
            {
                "prompt": "Tell me about the Kappa Steam Scooter.",
                "answer": "Click **Kappa Scooter** in the top HUD! Brass chassis, optical camo turn signals (invisible to critics), and cucumber-cooled suspension."
            }
        ]
    },
    "aya": {
        "speakerName": "Prof. Aya Shameimaru — Tengu Journalism & Media",
        "portrait": "portraits/aya-mobile.webp",
        "greetings": [
            "Ayaya! Hold that pose—'Transfer Student Spotted Exploring Real Touhou University!' That's front-page gold!",
            "Welcome to the Bunbunmaru Bureau! Fast windways, faster headlines, and retractions printed in a tasteful 4-point font!"
        ],
        "options": [
            {
                "prompt": "What's the biggest campus story today?",
                "answer": "Rumors say someone built an entire playable 16-bit Gensokyo University with zero dependencies! Also, Cirno claims she aced an exam by writing `9` on every line."
            },
            {
                "prompt": "How fast is the Tengu Express Windway?",
                "answer": "Faster than a Magic Broom, slightly slower than Yukari's gaps—and we provide complimentary wind-tousled hair on arrival."
            },
            {
                "prompt": "Can I visit the Bunbunmaru Press office?",
                "answer": "Doors are wide open right here on Youkai Mountain! Leave a tip on our press guestbook inside—anonymous sources always welcome."
            }
        ]
    },
    "sakuya": {
        "speakerName": "Sakuya Izayoi — Chief Steward, Scarlet Annex",
        "greetings": [
            "Welcome to the Misty Lake Quarter. Everything here runs on time—even when I have to pause time to make sure it does.",
            "Mind your step near the Library archives. Lady Patchouli is resting, and I have just polished the flagstones."
        ],
        "options": [
            {
                "prompt": "How do you manage both the Mansion and the University Annex?",
                "answer": "Simple scheduling. A stopwatch helps tremendously when thirty students decide to turn in lab notebooks simultaneously."
            },
            {
                "prompt": "Have you seen Marisa nearby?",
                "answer": "She flew past two minutes ago carrying a suspiciously heavy satchel. I am giving her a thirty-second head start out of academic courtesy."
            }
        ]
    },
    "remilia": {
        "speakerName": "Remilia Scarlet — Patron of the Scarlet Annex",
        "greetings": [
            "Hm? A scholar strolling beneath my parasol's shadow? Very well—enjoy Misty Lake Library; I funded the stained glass myself.",
            "Fate decrees that you will have an extraordinary semester here. You may thank me later with black tea."
        ],
        "options": [
            {
                "prompt": "Why does the Scarlet Devil Mansion have an annex on campus?",
                "answer": "Keeping Patchouli's thirty-six thousand books in one basement was charming, but watching scholars cross the lake to admire our architecture is far more entertaining."
            },
            {
                "prompt": "Are you planning another Scarlet Mist incident?",
                "answer": "Heavens, no—not during midterms! The Ethics Review Board makes you fill out fourteen forms in triplicate now."
            }
        ]
    },
    "flandre": {
        "speakerName": "Flandre Scarlet — Independent Study Fellow",
        "greetings": [
            "Ooh! A new friend! Wanna play a Spell-Card game inside Boundary Hall? I promise not to squeeze too hard!",
            "Sakuya let me come out to see the campus lanterns! They sparkle almost as much as my wings!"
        ],
        "options": [
            {
                "prompt": "What are you studying at Touhou University?",
                "answer": "Applied Structural Disassembly! Professor Marisa said my prototype results are 'statistically alarming'—which sounds like an A+ to me!"
            },
            {
                "prompt": "Are your crystal wings real?",
                "answer": "Yep! One color for every school at the university... plus one extra just because!"
            }
        ]
    },
    "cirno": {
        "speakerName": "Cirno — President, Ice-Math Study Club",
        "greetings": [
            "Aha! Gaze upon the STRONGEST honor student at Touhou University! I built my own study floe right on Misty Lake!",
            "Hey! If you need tutoring in Perfect Math, I charge two shaved-ice cones per theorem!"
        ],
        "options": [
            {
                "prompt": "What is your favorite Spell Card?",
                "answer": "Ice Sign 'Icicle Fall'! Go try dodging it in the **Boundary Hall Danmaku Practicum**—bet you can't beat my high score of 9,999!"
            },
            {
                "prompt": "Wait—isn't there a blind spot right in front of you on Easy mode?",
                "answer": "T-THAT IS AN INTENTIONAL PEDAGOGICAL FEATURE FOR FRESHMEN! Next question!"
            }
        ]
    },
    "alice": {
        "speakerName": "Alice Margatroid — Autonomous Doll Robotics Lecturer",
        "greetings": [
            "Hello there. Watch your ankles—Shanghai and Hourai are calibrating autonomous pathfinding along the courtyard.",
            "Welcome to the Seven-Day Quarter. Precision beats raw firepower, no matter what Marisa tells the freshmen."
        ],
        "options": [
            {
                "prompt": "Are your dolls running A* pathfinding?",
                "answer": "Four-ary heap A* across every bridge on campus, thank you very much. Though Shanghai still insists on stopping by Mystia's stall for grilled skewers."
            },
            {
                "prompt": "What's your joint project with Kappa Engineering?",
                "answer": "Multi-agent puppet choreography! Nitori brings the gears; I bring the elegance."
            }
        ]
    },
    "youmu": {
        "speakerName": "Youmu Konpaku — Campus Fencing & Garden Instructor",
        "greetings": [
            "Good day! I am trimming the sakura hedges along Hakurei Way—and trying to keep Lady Yuyuko from raiding Mystia's kitchen.",
            "Ah, a student! Remember: there are very few exams that cannot be cut cleanly in half with steady focus."
        ],
        "options": [
            {
                "prompt": "Is that white floating orb your phantom half?",
                "answer": "Yes, please don't poke it—it gets shy around freshmen and hides inside the sakura blossoms."
            },
            {
                "prompt": "How is the Hakugyokurou exchange program going?",
                "answer": "Wonderful! Though half the exchange students linger at Night Sparrow Izakaya instead of climbing the Netherworld stairs."
            }
        ]
    },
    "yuyuko": {
        "speakerName": "Yuyuko Saigyouji — Visiting Chair of Seasonal Aesthetics",
        "greetings": [
            "Oh my, what a lovely breeze~ The sakura petals here taste almost as sweet as Mystia's honey dango.",
            "Hello, dear scholar! Have you smelled the grilled lamprey drifting over from the Bamboo Quarter? Pure poetry."
        ],
        "options": [
            {
                "prompt": "Wait—are you actually teaching a seminar?",
                "answer": "Of course! 'Spring Delays and Poetic Patience.' Every lecture concludes with tea and three plates of wagashi."
            },
            {
                "prompt": "Where is Youmu right now?",
                "answer": "Probably guarding the kitchen door so I don't sample dinner early. Such a diligent gardener~"
            }
        ]
    },
    "reisen": {
        "speakerName": "Reisen Udongein Inaba — Chief Resident, Eientei Clinic",
        "greetings": [
            "Welcome to Eientei Campus Clinic! Please fill out triage form 4-A—and don't stare directly at my eyes if you're already dizzy.",
            "Oh, hi! Master Eirin sent me to check the herb deliveries. Let me know if you need lunar eye drops after too much danmaku practice."
        ],
        "options": [
            {
                "prompt": "How is your Ethics Board case going?",
                "answer": "Ugh, don't remind me! One little acoustic-wave calibration test and suddenly five committee chairs write twelve pages of dissenting opinions."
            },
            {
                "prompt": "What does Eientei's Hourai Tea do?",
                "answer": "Step inside the clinic and grab a cup—it grants a crisp campus movement boost! Zero immortality side effects, Master checked twice."
            }
        ]
    },
    "kaguya": {
        "speakerName": "Kaguya Houraisan — Chair of Impossible Requests",
        "greetings": [
            "Welcome to the Bamboo Quarter! Tell me—which of my Five Impossible Requests would you pick for a senior capstone?",
            "Ah, a fresh face! I was just debating whether to host another Moon-Viewing Exhibition or challenge Mokou to a sprint across the bridge."
        ],
        "options": [
            {
                "prompt": "What are the Five Impossible Capstone Topics?",
                "answer": "A Jeweled Branch from Hourai, a Fire-Rat Robe, a Dragon's Neck Jewel... or getting all seven Touhou University deans to agree on one budget."
            },
            {
                "prompt": "How is Eientei's Wi-Fi—er, boundary signal?",
                "answer": "Flawless! Though Nitori keeps trying to inspect our lunar receivers."
            }
        ]
    },
    "mokou": {
        "speakerName": "Fujiwara no Mokou — Bamboo Forest Trail Guide",
        "greetings": [
            "Hey. Lost in the Bamboo Quarter? Stick to the gravel walk and the stone lanterns and you won't end up walking in circles.",
            "Need a light for a camp lantern or directions to Mystia's stall? I walk this beat every evening."
        ],
        "options": [
            {
                "prompt": "You guide freshmen through the Bamboo Forest?",
                "answer": "Someone's gotta do it. Eientei's rabbits think sending first-years into ditches counts as 'orientation.'"
            },
            {
                "prompt": "Any tips for surviving Touhou University?",
                "answer": "Eat well at Mystia's, don't pick fights with Kaguya before coffee, and take a breather by the lake when things get noisy."
            }
        ]
    },
    "sanae": {
        "speakerName": "Sanae Kochiya — Lecturer, Moriya Faith & Public Life",
        "greetings": [
            "Welcome to the Youkai Mountain campus! Remember: you mustn't be held back by common sense in Gensokyo—or in freshman seminar!",
            "Hi! Are you here for Faith, Pluralism & Public Life, or to admire our giant Hisoutensoku engineering model?"
        ],
        "options": [
            {
                "prompt": "What do you teach at Moriya Hall?",
                "answer": "FCP-104 Comparative Miracles & Civic Policy! Plus I advise the **Hisoutensoku Robotics Club**—giant robots are totally valid public outreach!"
            },
            {
                "prompt": "How's the friendly rivalry with Hakurei Shrine?",
                "answer": "Completely collegial! Though Reimu did glare when we put a faith-registration QR—er, talisman—on her notice board."
            }
        ]
    },
    "suwako": {
        "speakerName": "Suwako Moriya — Professor Emeritus of Native Faith",
        "greetings": [
            "Kero-kero! Enjoying the stroll around campus? Nice stone paths you've got here—very earthy!",
            "Heya! Don't let Kanako bury you in grant proposals—come sit by the river and watch the frogs."
        ],
        "options": [
            {
                "prompt": "Love your hat! Do the eyes really blink?",
                "answer": "Only when a student tries to sneak out of lecture early. Works better than attendance sheets!"
            },
            {
                "prompt": "What's your favorite spot on campus?",
                "answer": "The Misty Lake waterfront! Good water, lively fairies, and close enough to smell Mystia's food stall."
            }
        ]
    },
    "akyuu": {
        "speakerName": "Hieda no Akyuu — Chief Archivist, Hieda Knowledge Graph",
        "greetings": [
            "Welcome! Every event at Touhou University appears differently in official minutes, Bunbunmaru, and campus rumors. My job is keeping the red thread intact.",
            "Good day! If you discover an undocumented campus easter egg, please log it at Hieda History Hall."
        ],
        "options": [
            {
                "prompt": "What is the Hieda Campus Index?",
                "answer": "Our living chronicle linking every building, professor, incident, and spell card across Gensokyo. Step inside Hieda Hall to sign our guestbook!"
            },
            {
                "prompt": "How accurate are Aya's newspapers?",
                "answer": "Roughly 40% fact, 40% dramatic wind physics, and 20% quotes nobody remembers saying—still essential primary sources!"
            }
        ]
    },
    "kosuzu": {
        "speakerName": "Kosuzu Motoori — Curator, Suzunaan Campus Bookshop",
        "greetings": [
            "Welcome to Suzunaan! Looking for textbooks, rare demon-script monographs, or a slightly cursed study guide?",
            "Ooh, hi! We just got a crate of Outside World computer manuals—something about 'TypeScript' and 'WebAssembly'! Want a peek?"
        ],
        "options": [
            {
                "prompt": "Are any of your books... dangerous?",
                "answer": "Reimu checks the back shelf every Tuesday! Only three books tried to float away this week, which is a new campus record."
            },
            {
                "prompt": "Do you carry the Touhou Source Reconstruction volumes?",
                "answer": "Yes! Volumes TH01 through TH20, cross-referenced with Kappa Workshop's live `th08-web` terminal!"
            }
        ]
    },
    "rinnosuke": {
        "speakerName": "Rinnosuke Morichika — Director, Kourindou Appraisal & Lost Property",
        "greetings": [
            "Welcome to Kourindou. Before you ask—no, that glowing Outside World rectangle in your pocket is not a spell card, though it behaves like one.",
            "Ah, a visitor. If you lost an umbrella, a grimoire, or a miniature hakkero, check our Campus Lost Property ledger."
        ],
        "options": [
            {
                "prompt": "What's the strangest Outside World artifact on display?",
                "answer": "A tiny box marked 'USB-C' that Marisa insists is a 'Universal Spell-Card Battery.' I haven't had the heart to correct her yet."
            },
            {
                "prompt": "Can I buy anything at Kourindou?",
                "answer": "Everything here is priceless... meaning I usually decide not to sell it right after you express interest."
            }
        ]
    },
    "mystia": {
        "speakerName": "Mystia Lorelei — Chef-Owner, Night Sparrow Dining Hall",
        "greetings": [
            "Irasshaimase!! Welcome to Night Sparrow Izakaya! Fresh grilled lamprey skewers, herbal broth, and live evening songs!",
            "Hungry from crossing all four quadrants? Step inside my dining pavilion for a warm meal and a speed boost!"
        ],
        "options": [
            {
                "prompt": "What's on tonight's campus special?",
                "answer": "Charcoal-grilled Lamprey Skewers (great for night-blindness during Imperishable Night!) paired with Eientei ginger tea."
            },
            {
                "prompt": "How is the Night Sparrow Culinary Club doing?",
                "answer": "Thirty-nine members strong! Mostly because Yuyuko signed up under four different aliases."
            }
        ]
    },
    "meiling": {
        "speakerName": "Hong Meiling — Gatekeeper, Scarlet Academic Gatehouse",
        "greetings": [
            "Halt—oh, a Touhou University student! Welcome to the Scarlet Gate! And no, I was NOT napping—I was meditating with my eyes closed!",
            "Lovely afternoon by the lake, isn't it? Keep an eye out for Sakuya for me, will you?"
        ],
        "options": [
            {
                "prompt": "Do you teach Martial Arts on campus?",
                "answer": "Tai Chi by Misty Lake every morning at 6 AM! Best way to warm up before a full day of dodging danmaku."
            },
            {
                "prompt": "Does Marisa ever try to sneak past your gate?",
                "answer": "She flies straight OVER it on her broom! Honestly, what's the point of a grand wrought-iron gate when half the faculty can fly?!"
            }
        ]
    },
    "ran": {
        "speakerName": "Ran Yakumo — Chief Systems Architect & Shikigami",
        "greetings": [
            "Welcome to Boundary Hall! I maintain the spatial-hash timetables, Gap Station routing, and Lady Yukari's nap schedule.",
            "Every bridge crossing and NPC route across this 88×56 campus is balanced to the millisecond. Please enjoy your visit!"
        ],
        "options": [
            {
                "prompt": "Wait—you calculate the entire campus simulation?",
                "answer": "Naturally! 64×64 spatial hashing, 4-ary heap A* pathfinding, and 15 Hz ticks—all without waking Lady Yukari."
            },
            {
                "prompt": "Where is Chen right now?",
                "answer": "Chasing fallen sakura petals around Hakurei Courtyard! Please give her a headpat if you see her."
            }
        ]
    },
    "chen": {
        "speakerName": "Chen — Junior Campus Messenger",
        "greetings": [
            "Nyaa! Welcome to Touhou University! Lady Ran told me to greet visitors—and NOT to chase the lotus boats!",
            "Hi!! Have you tried riding a Magic Broom yet? It goes super zoomy across Vermilion Bridge!"
        ],
        "options": [
            {
                "prompt": "What's your favorite place to explore?",
                "answer": "The rooftop overlook of Boundary Hall! You can see all the way from Misty Lake to Youkai Mountain!"
            },
            {
                "prompt": "Are you studying here too?",
                "answer": "Uh-huh! Intro to Shikigami Arithmetic! I already beat Cirno at counting to ten!"
            }
        ]
    },
    "koishi": {
        "speakerName": "Koishi Komeiji — Unregistered Auditor",
        "greetings": [
            "Oh! You actually noticed me! Usually people walk right past until I tap their shoulder~",
            "Hehe~ I don't enroll in classes—I just wander into whichever lecture smells like snacks!"
        ],
        "options": [
            {
                "prompt": "How did you get from Old Hell to campus?",
                "answer": "Through a gap, or maybe a shortcut behind the shrine—I forgot halfway here and ended up at Mystia's food stall!"
            },
            {
                "prompt": "What's your favorite campus secret?",
                "answer": "Try clicking **Boundary Hall** and climbing all the way up to the **Shrine Rooftop Overlook**! The breeze up there is wonderful~"
            }
        ]
    }
}


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    # Remove any stale non-touhou dialogues
    for old in OUT.glob("*.json"):
        old.unlink()
    for cid, data in DIALOGUES.items():
        path = OUT / f"{cid}.json"
        path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    print(f"Generated {len(DIALOGUES)} Touhou NPC dialogue files in {OUT}")


if __name__ == "__main__":
    if "--force" not in sys.argv[1:]:
        sys.exit("This would undo the lines rewritten by hand in dialogues/*.json. Pass --force if that is what you want.")
    main()
