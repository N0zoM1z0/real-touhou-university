# Real Touhou University (幻想郷立東方大学)

A playable TypeScript + HTML5 Canvas pixel-art pocket-world of **Gensokyo National Touhou University**, in 2D or as an HD-2D diorama in 3D — built on a high-concurrency authoritative tick engine and grounded in the lore of [touhou-university](https://github.com/N0zoM1z0/touhou-university) and the `N0zoM1z0/th01..th20` source-reconstruction ecosystem.

> **Play live on GitHub Pages:** https://n0zom1z0.github.io/real-touhou-university/  
> Runs directly in any modern browser in **Solo Campus Mode** (powered by an in-browser loopback `TownRoomEngine` with all 30 Touhou characters, autonomous bus & aerial cable car NPC commuters, 12 enterable buildings, a bamboo forest to get lost in, full sea-land-air transport, dynamic Gensokyo incident weather, Bunbunmaru snapshot press mode, fishing Catchdex, stamp passport, living micro-life, and playable mini-games), and scales seamlessly to **Live Multiplayer** when hosted on Bun. (A Cloudflare Workers + Durable Objects version is in `src/server/worker.ts`, but the repository has no `wrangler` configuration for it yet.)

---

## Campus Highlights

### 88×56 Gensokyo University Pocket-World
Six themed districts radiating from **Vermilion Shrine Bridge `(0, 0)`** across **Misty Lake** and **Genbu Stream**, enriched with viewport-culled 60fps biome particles (sakura petals, Bamboo Forest fireflies, Youkai Mountain maple leaves, Forest of Magic spores, Misty Lake sunlit glints & fairy frost):

| Region | District | Key Landmarks, Scenic Spots & Enterable Halls |
| :--- | :--- | :--- |
| **North-West** | **Misty Lake & Forest of Magic** | **Misty Lake Library** *(enterable)*, **Seven-Day Elemental Lab** *(enterable)*, **the Scarlet Devil Mansion** *(enterable, past Meiling)*, Scarlet Clock Tower *(Time Stop!)*, Misty Lake Floating Torii & Angling Pier, Cirno's Ice Study Islet, Alice's Dollhouse, Witch's Bubbling Cauldron & Yakumo Gap Station |
| **North-Center** | **Boundary Hall & Phantasm Mist** | **Boundary Hall** *(3-zone enterable complex: Atrium → Sage's Gap Mezzanine → Spire Overlook)*, **Phantasm Dream Gate** *(enterable)*, Myouren Temple Bronze Bell Pavilion *(ringable!)*, Palanquin Ship Anchor Monument |
| **North-East** | **Youkai Mountain & Genbu Ravine** | **Kappa Joint Engineering Workshop** *(enterable)*, **Bunbunmaru Tengu Press** *(enterable)*, Moriya Shrine Sanctuary, Hisoutensoku Monument *(pump it up)*, Aki Sisters' Autumn Bonfire, Kappa Waterwheel & Yakumo Gap Station |
| **South-West** | **Hakurei Gate & Shrine Sanctuary** | **Hakurei Shrine** *(enterable)*, Hakurei Rear Hot Spring & Former Hell Geyser Shaft, Hakurei Donation Box & Omikuji, Saigyou Sakura Gazebo *(with a gap to the stairs of Hakugyokurou beside it)*, Torii Sandō, Drifted Outside-World Vending Machine, Yakumo Gap Station |
| **South-Center** | **Human Village & History Quarter** | **Mystia's Night Sparrow Dining Hall** *(enterable)*, **Hieda History Hall & Terakoya** *(enterable)*, **Kourindou Appraisal** *(enterable)*, **Suzunaan** *(enterable)*, Village Festival Yagura Drum Stage, Kingyo-Sukui Goldfish Stall, Suzunaan Bookstall, Terakoya Desk, Dragon God Square |
| **South-East** | **Bamboo Forest of the Lost & Eientei** | **Eientei Lunar Clinic & Pharmacy** *(enterable)*, **the Bamboo Forest of the Lost** *(enterable, and larger inside)*, Yuuka Kazami's Garden of the Sun, Eientei Lunar Mochi Mortars *(rhythm game!)*, Tewi's Secret Bamboo Pitfalls, Bamboo Dormitory, Rabbit Stop & Yakumo Gap Station |

### 13 Enterable Buildings · 24 Bespoke 16-Bit Interior Zones
Every interior features hand-crafted 16-bit Touhou pixel-art packs (`src/client/interiorart/`):
- **Boundary Hall Complex (3 zones):** `boundary_hall` → `boundary_mezzanine` → `boundary_roof` (`boundaryhall.ts`)
- **Misty Lake Library:** `misty_lake_library` (`mistylibrary.ts`)
- **Eientei Lunar Clinic:** `eientei_clinic` (`eientei.ts`)
- **Human Village Halls:** `mystia_izakaya`, `hieda_history_hall`, `kourindou` (`village_halls.ts`)
- **Suzunaan:** `suzunaan` (`bookshop.ts`)
- **Hakurei Sanctuary:** `hakurei_shrine` (`sanctuary.ts`)
- **Arcane & Engineering Workshops:** `seven_day_lab`, `kappa_workshop`, `tengu_press` (`workshops.ts`)
- **Phantasm Dream Hall:** `phantasm_hall` (`phantasm.ts`)
- **The Scarlet Devil Mansion (4 rooms):** `sdm_hall`, `sdm_gallery`, `sdm_dining`, `sdm_kitchen` (`mansion.ts`)
- **The Great Library (2 rooms):** `sdm_stacks`, and what is behind the iron door, `sdm_vault` (`stacks.ts`)
- **The sisters (2 rooms):** `sdm_salon` and `sdm_cellar` (`sisters.ts`)
- **Upstairs (2 rooms):** `sdm_ballroom`, and `sdm_over`, which is not indoors (`ballroom.ts`)

Eleven more places are not in any of these buildings (35 rooms in all): Yukari's house, under a mat (`mayohiga.ts`), and beyond the bamboo, four clearings, Eientei's garden, its corridor, the room at lights out and the moon (`bamboo.ts`, `garden.ts`, `corridor.ts`, `futons.ts`, `moon.ts`), and past the cherry gazebo, the stairs and Hakugyokurou (`nether.ts`).

### Sea-Land-Air Gensokyo Transport Network
- **Grand Campus Loop Bus (`Hakurei #1 · はくれい号` & `Kappa #2 · かっぱ号`):**
  - Two vintage Japanese commuter buses spaced 180° apart on a widened 216-tile, 3-tile-wide stone boulevard & bridge loop serving **9 named campus stops**.
  - **Autonomous Touhou NPC Commuters:** Wandering characters evaluate walk vs. bus travel cost, queue at stops, board open doors, ride visibly inside panoramic bus windows, chat in English/Japanese, and disembark at their destination district.
  - Wave down any passing bus on the street (`E`), board from any Bus Stop Sign with live ETAs and auto-exit selection, ring the next-stop bell (`SPACE`), or hop off anywhere (`E` / `ESC`).
- **4-Line Kappa Aerial Steam Cable Car Network** *(13 physical towers · 4 multi-line interchange hubs · 8 live gondolas)*:
  - Four synchronized aerial lines covering all six districts with swaying brass-and-cedar cabins, live minimap tracking, multi-line interchange transfer menus, and **autonomous Touhou NPC sky riders** gliding overhead.
- **Aimable Kappa Human-Catapult** *(2 launch pads)*: 360° mouse/WASD aiming, glowing parabolic trajectory preview with green/red landing reticle, spring-recoil launch, spinning high-altitude flight, and shockwave landing.
- **Free-Roaming Misty Lake Lotus Rowboat** *(4 lakeside piers)*: WASD/click steering across Misty Lake and Genbu Stream — glides smoothly underneath all 4 bridges, with animated oars, V-wake foam, `SPACE` oar dash, and **`F` (or Boat HUD button) to fish directly from the boat**.
- **The abandoned train:** every few minutes it comes out of a gap on the south road, waits a while and runs straight across half the campus into another. Anybody can climb on the roof.
- **Yukari Gap Rift Swirl-Warp** *(3 secret blinking rifts)* + **4 Yakumo Gap Express Stations**.

### Rides
- **Rides that ride differently (`B` to change, `Space` for the trick):**
  - **Magic broom:** drifts through corners. Hold `Space` and let go to dash, over water too, as long as you do not stop.
  - **Kappa scooter:** grips the road and leaves rubber on it. Hold `Space` for steam and let go in the green for a jet; hold it too long and it is soot and an apology.
  - **Yin-yang orb:** bounces off everything, residents included, and each bounce is faster until it tilts.
  - **Unidentified ride:** a saucer, a kettle, a bathtub, a carp, a cardboard box or the moon. Everybody sees something else, the rider included. `Space` blinks, round corners, without slowing.
  - **Genjii:** hopeless on land, where `Space` gets you a story about the old days. The fastest thing on campus in water.
  - **Orin's barrow:** `E` collects a resident who is not busy, up to six, and they are asleep before the first corner. Friends climb in by themselves.
  - **Tea bowl:** only for the thumb-sized, so ask the Miracle Mallet first. A needle for an oar, slow on land, quick on water, and over when the spell is.
  - **Unzan:** sit in the palm of his hand. Hold `Space` and he punches you onward, gently.
  - **Byakuren's motorcycle:** the fastest thing on the road. No brakes to speak of, and a sermon trailing out behind.
- **Campus circuit:** cross the line by the sign south of Misty Lake on any ride and the clock starts. Through the four gates, either way about, short cuts over water allowed. Each ride keeps its best time and a ghost of it, and Aya photographs the finish.
- **Trains:** press `E` beside a friend on a ride to get on behind them. The next one hooks a cushion on behind you, and so on. `Space` cheers, `R` lets go.
- **Bumps go both ways:** run into a friend on a ride and both of you feel it, by weight. A scooter leaves Genjii where he was, the saucer lifts people and puts them down again, Unzan flicks them away, and the barrow at a run scoops up whoever is in front of it.
- **Water-skiing:** press `E` near a friend in a rowboat.
- **Nitori's garage:** beside the kappa workshop. Seven paints, six charms and six horns (`N` to honk), and everybody else sees and hears them.
- **Residents ride too:** Marisa pops out at 09:35 and is late for her own class, Sanae has a licence from outside, Chen cannot stop the orb, and Reisen does her rounds with a barrow.

### The Scarlet Devil Mansion (紅魔館)
Behind Meiling's gate, in the north-west. Walk round her, or ask her whether anybody is at home.
- **The Long Gallery:** Sakuya has folded it. It is as long as it looks, but you get smaller on the way, and are the size of a teaspoon at the far door. It works from both ends: shake hands with whoever you meet.
- **The dumbwaiter:** climb in, in the kitchen. Dinner is served at the other end of it, under a silver dome.
- **The mirror:** there has been no glass in that frame for a hundred years, and nobody who lives there can tell. Stand in it, and do as Remilia does. Two people make two reflections. Get it wrong three times and she will want a word.
- **One finger:** spar with Meiling (`X`). Nothing happens. It is on its way, and until it arrives you can give it to somebody else.
- **The Great Library:** through the bookcase that is not quite shut in the Reading Hall, or half way along the gallery.
  - **Words have weight:** whatever you say falls on the floor in front of you. Capitals are heavier. Some letters roll, some fall over and take the next one with them, one of them is mostly spring, and a row of dashes is a plank. Say too much, and Patchouli coughs.
  - **Pressed:** there is a large book open on the carpet. Read it, and you are a page. Pages fit under doors, mind a draught, and can be folded by a friend.
  - **The returns trolley:** Koakuma puts back whatever she finds lying about. She will find a label for you as well. A friend can borrow you.
- **Her Ladyship's Salon:** down the left-hand stairs in the hall. Have your fortune told: in ten seconds you will fall over. You may stand still, you may run, and you may hide in the armour. It follows you to any other room in the house, and waits if you leave it.
- **The Cellar:** down the right-hand stairs, where Flandre lives.
  - **And then there were none:** blow out the candles. Each time they come back on there is one fewer at the party, and one more picture on the wall. If it is you, reach out for whoever walks past.
  - **Nine bats:** there is an eye on a cushion, and it is yours. Squeeze it and you come apart into nine, one of them always late. A friend can catch the slow one, and then they have your left leg.
- **The Ballroom:** up the big stairs in the hall, and through the doors.
  - **The ball of darkness:** Rumia is in it, and it goes where it likes. Once inside there is nothing to be seen but eyes. Count off, and there is one voice too many. Somebody will hold your hand, if you ask.
  - **The waltz that gets faster:** at midnight, or whenever somebody pushes the clock round to twelve, the whole house joins hands. The orchestra is Flandre, four times over, and nobody has told her that waltzes are slow. Sooner or later somebody lets go, and everybody leaves by the window.
  - **Over the lake:** that is where the window is. Steer with the arrows, or skip along the water like a flat stone. For a while afterwards the window is a way out for anybody.
- **Ten fairy maids:** between them they get about as much done as nobody would. Ask one the way.

### The Bamboo Forest & Eientei
The south-east corner: lunch by day, everything else after dark.
- **The Bamboo Forest of the Lost:** walk into the grove in the south-east and it is far larger inside. A clue in each clearing shows the way on; a wrong turn costs nothing, and one key always takes you out. At the end is Eientei's garden.
- **Things that grow:** stand still in the bamboo and a shoot lifts you above the canopy to look at the moon. One stalk glows each night, and somebody small lives in it.
- **Bent bamboo:** hold on to a stalk with friends and it comes down. Whoever lets go first stays; everybody else leaves by air.
- **Green stilts:** they lean on a rack at the way into the forest, and nobody has told the bamboo it was cut. They grow a joint every few steps, until your friends can see two poles. Let go and you come down like a tree, as far away as you were tall. Two people who bump into each other lean there, and neither can get down first.
- **Carried off by ants:** lie down on the moss at the south of the clearing. After a moment you begin to move. Wriggle stops the bus. At the other end is a hole the size of a coin, and they will try you head first, feet first, and with a run-up.
- **A war of two smells:** Mokou's chicken on one side of the clearing, Mystia's lamprey on the other. Fan a grill (`X`, and again) and the smoke becomes a hand; whoever it finds floats in, nose first. With both alight, whoever stands in the middle goes back and forth. In the end it reaches Yuyuko.
- **It is all one plant:** one bit of root lies bare. Shake it and a hump runs off underground, under stalks, rabbits, Mokou and the bus, and comes home from the other side. Where two humps meet, whoever stands there leaves the ground.
- **Kaguya and Mokou:** every night at 22:00, in the clearing, until both fall over. It is always a draw.
- **A test of courage:** ask Mokou after dark. Eight candles, three nerves; look at whatever rustles. Friends can hide in the bamboo and shake it.
- **Nagashi somen:** from 11:30 noodles float down a split bamboo in front of the Bamboo Dormitory. Upstream eats first, and Yuyuko got there early.
- **Sticky mochi:** take a lump from one of Eientei's mortars and stick the other end to a post, a resident, a friend who takes it, or the back of a bus. Walk away, let go, and find out what it remembers.
- **Eirin's trial:** four beakers, no labels. Hiccups are catching; a fright cures them.
- **Five impossible requests:** ask Kaguya, find something *like* each of her five treasures lying about the campus, and balance it all on your head on the way back.
- **Nine rabbits:** they rake, wash, nap and pound at Eientei, and fall in behind anybody who seems to be going somewhere. They do what you do, a beat later. One of them does it wrong. Mind the third stone. From 16:00 Tewi takes the front.
- **A scraped knee:** ask Reisen in the garden. A friend can take the loose end and run.
- **“Did you see that?”:** if something silly has just happened, tell Kaguya. She keeps four seconds of it, and they go on happening, and they are solid.
- **The corridor and the pond:** Eientei's corridor has no far end, and the way out is behind you. At night the moon in the pond is the way to the moon, where `X` leaps and a bump sends people a long way.
- **The longest floor:** `X` in Eientei's corridor puts a cloth down. Polished boards have no grip, and the corridor comes round again, so you meet your own work at speed. Whoever is standing there comes along.
- **Lights out:** one door in the corridor is ajar. Inside there are six rabbits and eight pillows. When you hear steps, lie down and do not touch anything.

### Imperishable Night, and Other Nights
The moon goes in threes: a false one, a full one, and one that is only the moon.
- **Imperishable Night:** one night in three the moon is a fake and the clock stops at eleven. Five hours are missing. One of a human and a youkai sees where each might be, the other sees which is real, and it swaps every hour, so talk. Alone, a resident comes along. The last one brings the sunrise to the whole campus.
- **The moon goes *clonk*:** that moon is not very far away. Sit in a Kappa catapult on a false night and aim at it with `X`. It keeps a dent in your exact shape, in the sky, for everybody. A few people later it comes off: hollow, enormous, and rolling home to Eientei. The real one was behind it all along.
- **The village that was never there:** on the night of a false moon Keine eats the Human Village, to be on the safe side. There is only grass, and every wall is exactly where it was. You find them with your nose. Knock, and somebody inside says there is nobody here.
- **Full moon:** the night after, she has horns, a ribbon on one of them, and a month of marking to do. Every so often she puts everything back at once, wherever people happen to be standing, so you may find yourself on a torii, or on the bookshop. Hand yourself in and she will mark you. Not three times.
- **Hanging on to eleven:** when the moon is real, from 21:45, hang from the hour hand of the Scarlet clock tower and the night stops for the whole campus. Tap `X` to keep your grip. Three hold it well; any more, and it creaks back to ten. Then Reimu comes to end the incident, by the ankles (or Marisa, if Reimu is already hanging there). Let go, and all the hours you held back cross the sky in three seconds.
- **The instant nobody had (須臾):** Kaguya lends you one a night. Everybody stops, except you. Pick people up, put them down nose to nose, let it go. They were walking, and now they are holding hands with Cirno. Only Sakuya turns her head.
- **Two as one (人妖の組):** two charms on a post south of the bridge. The human runs and steers. While the human holds `X` the youkai is solid and flies, slowly, over lakes and roofs, wherever the youkai likes. Alone, the right partner comes along, and has plans.
- **The moment before (決死結界):** something is about to land on you: a washbasin, a scooter, a giant finger. In the very last instant press `X`, and it happens to everybody around you instead. Too early, and you are hit in a magnificent pose.

### Hakugyokurou, and a Stolen Spring
- **The stairs of Hakugyokurou:** the gap beside the cherry gazebo leads to a flight of stairs that goes on for as long as you count them. Leave your body asleep on the bottom step and go up as a ghost (your friends have a brush), or come down again on a tea tray.
- **Hakugyokurou:** hold still near Youmu and get a haircut, or strike a pose and be praised as a shrub. Keep Yuyuko's table supplied, because when it runs out she looks at whoever sits closest. Catch Myon, or let it catch you. Be thrown into the blossom from a picnic sheet.
- **The Spring That Was Taken (春雪異変):** one day in three the campus is white. Carry the bits of spring that are lying about, and the snow melts under your feet; a bump, and they are everywhere. Enough of them at the shrine and it is spring again. Enough of them at the old cherry tree, and it is ninety-nine per cent open.

### The Hakurei Shrine
- **Fishing for Reimu:** there is a rod by the donation box, with a five-yen coin on the string. She walks straight at it, through whoever is in the way. Climb on her back, hold it in front of her nose, and she goes wherever you like, except slowly.
- **A hunch:** ask her whether there is an incident. There is. She does not know what it is, so she beats up everybody she meets, because that is how it is done, and you go round her and fire. In the end she finds out who it was.
- **The eleventh pot:** the tea on the shrine's veranda has been brewed ten times before. After a cup of it nothing has anything to do with you: not walls, not buses, and not the ground. Do not think of money.
- **Spring cleaning:** curl up in the big orb, and everybody else gets a stick. Every mat you roll over is turned.
- **The pillar in the corner is not straight.** Leave it.
- **Clap twice in front of the altar** and somebody comes. Everybody can see who, except you. A friend can see them out again, if the friend has any sense of rhythm.
- **The morning after:** early in the day there are dishes, and there are guests. The dishes go into the tub. For the guests there is a broom.

### Suzunaan and the Hieda House
- **A novel in which it is all written down already.** Borrow it from the little table in Suzunaan and open it outside, on yourself or on a friend. It says what you do while you do it. Then it says what happens.
- **A print in four colours:** four tubs of ink, a sheet of paper as large as a room, and nothing to print with except people. If all four come down on the same spot it is a portrait. It hangs outside the shop either way. Mind the walls on your way home.
- **Karuta:** twelve cards the size of a door on a polished floor, and a book that reads itself out. Whoever says the line is on one of them. So is Akyuu's pointer, if you think about it for too long.
- **The Long One** is in the rack in the corner of the Hieda hall, and is to be taken out with both hands. It is a picture scroll. Nobody has seen the end of it. Do not stand on it when somebody begins to tidy up.
- **Agatha Chris Q:** read the manuscript on the desk. The lamp goes out, somebody is lying there, and whoever you point at confesses. All of them do. One of them is right.

### The Garden of the Sun
- **Yuuka is in.** There is a flower bed, and a sign so small that one has to stand in the bed to read it. She heard that. She is on her way, on foot, through whatever is in between. She has never been known to run. Neither has anybody ever been known to get away, except by giving the petal on their shoe to somebody else.
- **The parasol:** she lends them out. The first of all Master Sparks comes out at the front. Whoever is holding it leaves at the back.
- **The Prismriver Ensemble** plays at the end of the garden. Take one of the three instruments and its ghost will watch. The violin gets everybody down, the trumpet gets everybody up, and the keyboard plays things that are not there, such as you.
- **Sunflower seeds,** from the tall one. As many as go into two cheeks. Mind who bumps into you.

### The Middle of the North
- **Whatever is printed is true.** The Bunbunmaru has its words lying about, in lead, each as large as a suitcase. Somebody, does something, to somebody. Carry them to the press and mind the order.
- **The lower half:** the gap on the mezzanine of Boundary Hall shuts a little early. Yours is over there, and still does what you tell it. The one you are on does what somebody else tells it.
- **From the roof:** every school has one, and one goes up there to say it. Those below want to know what. It comes down on them in letters.
- **Late for ninth period:** through the Dream Gate. The lecture has begun, your seat is over there, and walking does not work the way it did.
- **Murasa** is sitting by her anchor and would like to borrow a ladle. Only a small one. Do not give her a ladle.

### The Village and the Last Quiet Rooms
- **Goldfish:** from the south one takes a hoop of paper, and it does not last. From anywhere else one is nearly in the tub already, so why not. Whoever is scooped goes home in a bag.
- **The drum in the square** takes the ring one step on with every beat, whoever is in it. When you have had enough, stop. Then see whether it does.
- **For sale:** stand on the red stand in Kourindou. Rinnosuke knows the name and the use of anything that stands still. Bidding is open.
- **Hot pot in the dark,** at the Night Sparrow. Everybody puts something in, everybody eats what they find, and then the light comes on.
- **Marisa's heap** leans a little. Pull something out of it while it stands straight. Only the one thing.
- **Nitori's crane game** is as large as her workshop. The claw is exactly as strong as it always is, and does not ask whether one is a prize.
- **A very old book** in the library by the lake has dust on it. Do not blow. If you did: do not hold it in.
- **Leapfrog,** beside the steps of the Moriya Shrine. Five frogs, or four and a friend.

### University Life
- **Answering for the absent:** straight after homeroom Keine calls the names of everybody who is not there. Kneel on the right cushion and say "Here!" while she is writing on the board. If she turns round, the whole row goes down.
- **The borrowing race:** Tewi has a box of slips by the drum tower. "Somebody who has died." "A vampire (check the sun first)." Take one by the sleeve, by barrow or by bus, and bring them back before the time is up.
- **Practical magic:** read the spell aloud in Marisa's chalk circle, and everybody in it is wearing somebody else's body. `X` does what that body is used to doing. `Shift`+`X` gives it back.
- **The group project:** one enormous engine, four levers, four opinions, and a deadline at the library. Residents fill the empty seats, and they have ideas.
- **Three cheers:** pass a thesis (or get an A for the group project) and be thrown into the air three times by whoever is about. On the last one everybody looks at the camera.
- **The freshers' gauntlet:** from 15:00 the clubs line the road to the bridge. Every leaflet that finds you stays on your face, where you can read it.
- **Keine eats the bus:** after 13:20 she can be talked into a bite (`X` at her desk). She eats history. Lead her up to a bus, a bench or somebody's bicycle: one neat bite, and it has never existed. Whoever was on it has not been informed, and goes on along the road at the same speed, sitting on nothing. It comes back after a while, and so does she.

### All Over the Campus
- **The terminal:** on a bench in the Kappa Workshop, and after that wherever you like. Everybody out there is a process, and every hall is a file. It knows pipes, scripts, `man` pages for people, and a shorter way to walk (`gap`). Old buildings have permissions, too. `sudo` will be reported. It also has hands: `mv marisa /lake` is a glove that takes her by the collar, `marisa | alice` is a bamboo pipe with one of them in it, `kill` is a spell card. All of it works on friends. Mind how you spell `ls`. It has `tmux` as well, with gaps for borders and a shell behind each that goes on when you leave; `ncdu`, for finding out who ate the disk; and `htop`, `fzf`, `nano` and the others one always installs first. It is a real enough shell by now: loops and functions, `awk`, `sed`, `jq`, a small Python, `make`, `npm`, `cargo`, containers in Suika's gourd, and `git` with branches, conflicts and people who push before you do. There is a repository in `~/homework`, and it is wrong. If you would rather not: `shiki` is Ran, as a coding agent. Ask her to fix it. She runs the tests, shows you the change, asks before she does anything, and charges in fried tofu. She has a list of what she understands and no model behind it, and nothing you type to her leaves the page. It can be moved by its frame and made bigger by its edges (double-click the title to put it back), and what it says can be marked and copied. On a phone the keys that a phone does not have are under the glass.
- **Kourindou's television:** an old set on a crate outside the shop. Channel 1 is the campus, live, with Aya's kind of headlines under it. Channel 2 is the campus too, the same people in the same places at the same moment, only it does not keep up appearances. Turn the knob, step along from person to person, or find yourself (and think before turning round). Wherever it is looking there is an eye in the sky: people look up at it, you can knock on the glass, and anybody under it can throw things. On channel 2 the glass of the big set is soft: climb in. The campus is the other channel now, nobody out there can see you, and you can tap them on the shoulder. No disguise works in there. It carries nothing that players say. Once you have watched it, `L` opens a smaller one anywhere, and the terminal has `tv`.
- **A house with legs:** a thing that has been used for a hundred years gets a mind of its own, and a shop is a thing. After midnight one of them stands up and goes for a walk, over the trees, the lake and the bus. Wherever it sits down is where it is from then on, door and all. Take it by the rope and pull (two or three friends can win), or climb on the roof and lean. Do not stand where it is about to sit, unless you were going shopping.
- **Paths (獣道):** grass remembers feet. Go the same way often enough and it becomes a way; residents will use it too. Leave it alone and it grows over, slowly. You may not be the only one to use yours at night. If so, stand still.
- **The one who is bored:** twice a day something sits down near you on a rock from heaven. In half a minute she will stamp, sooner if you dare her. When the crack gets to you, jump: the bus does. Whoever does not is in it up to the neck, and somebody has to pull.
- **The ferry:** Komachi's boat lies on the south shore of the lake, among the red lilies. The river is as wide as you have been bad today, and everything you did floats past with its name on it. She rows, in principle.
- **Satori:** by the hot spring near the gate. If you let her, and only then, whatever you type in the chat box *and then delete* floats over your head for all to read. It ends when you walk away.
- **The girl who is asleep:** four times a day Sumireko nods off in a classroom outside, and is here. She has six stories. She has never been allowed to finish one, because somebody always makes a noi
- **Seija and the table (天地返し):** one evening a day she puts a small table down with the campus on it, and turns it over. For a minute down is up. Hold on to something, and swing from thing to thing with the arrow keys: whoever gets to the table can put it back. Whoever holds on to nothing falls into the sky, and afterwards it rains people.
- **Most mornings Yukari oversleeps,** and all of it stops: buses, people, the sun. It has to be started again by hand, and the order matters. Whoever is on the campus does it together. Reimu comes last, and wants tea first.
- **Ran's slips (式神の札):** on the grass by the dragon there is a low table with paper and ink. One stroke says when, one says what: when it is loud, hop. It goes on somebody's back, where they cannot reach it, and works until a friend peels it off, or a lake does. Three on one back are a schedule. Try it on a queue for the bus.
- **Cirno's sled:** beside the ferry, on runners of ice. It seats eight. Everybody who sits down makes the others move up, snowmen count, and the jizo in front has a board round his neck that says HOME: he brings you back to where you started. Ring for people. Mind who gets on last.
- **Orin collects:** a whistle hangs on a post with a sacred rope, on the paving in front of the old houses, east of the shrine gate. When she comes with her barrow (twice a day, or whenever somebody blows it) you have fourteen seconds to take somebody by the hand. It matters whose. Whoever would rather not play walks out of the ring.
- **After you:** a plank over the stream in the east, just west of the last bridge, one person wide. Somebody always wants to come the other way, and they have been brought up as well as you. Parsee watches.
- **Yukari's house (マヨヒガ):** there is a loose mat on the gravel north of Boundary Hall. Under it are one hundred rooms and twelve mats. Ran runs to put one under your foot before you notice, and is ahead of anybody who walks straight on. Turn sharply and she is not. Somewhere in there Yukari has kicked her quilt off. It gets interesting with friends who want to go different ways.
- **The red knife:** two of them hang on a board beside the Misty Lake Library. Stick one in the road and whoever crosses it stops in mid-stride. Poke them and they take one step. Turn them round, if you like. They go on when somebody pulls it out.
- **The door in somebody's back:** Okina puts one there up to three times a day. Everybody can see it except whoever has it, and it is used a great deal. It only comes off while nobody is inside.
- **Remilia's carpet:** by the Seven-Day Lab. She knows where you are going, and two fairies roll it out ahead of you. She knows because people usually go there. Friends can teach her otherwise.
- **Carriage by crow:** from the perch at the Moriya Shrine, anywhere on the campus, in five parts. All of you arrives. The order was never promised.
- **One cup of tea:** ring the bell beside Kourindou. It needs a saucer, which needs a cloth, which needs a table, and all of them come running.
- **One perfectly normal adult:** a long coat hangs by the Hieda History Hall. Whoever is first is the legs, everybody else climbs on top and leans. Mystia sells sake to adults, eighteen steps west.
- **The great toad:** get in, lean on the inside and it hops that way. Tickle it and find out how far it can spit. The fuller, the further.
- **A snowball with legs:** roll out of the heap by the Hakurei Shrine. It gets bigger as it goes, and picks up anybody who was not looking.
- **Mind your head:** Sekibanki's spare cape hangs west of Boundary Hall. Bump into somebody and your head comes off; you see from where it lies, and walk your body over to fetch it. Friends may take it for a ball.
- **The round mushroom:** beside Meiling's gate. You go round, and then up, and somebody had better take your string.
- **Eight crocodiles:** by day they line up from the angling pier to the path to Cirno's islet. Bubbles mean that one is about to dive. Do not tell them why you are counting.
- **The bell at Myouren:** `X` rings it, and the whole campus hears. Meiling was not asleep.
- **Race my ghost:** the sign at the lap round the lake puts your best time into a link. Whoever opens it finds you waiting at the line, pale, on your ride, and can go round against you on anything they like.
- **A letter by paper crane:** there is paper on the table east of the plaza. It watches you for ten seconds: where you walk, what you say, your `X`. Send the link. Opened, it unfolds into you, does it all again, bows, and flies off.

### By the Calendar
These come on by themselves, by the real date. [`?date=`](#local-development--verification) brings any of them forward.
- **Christmas (24 to 26 December, UTC):** there is something new on the grass by the lake, just west of the bridge. It would like to be left alone. And after nine in the evening, listen.
- **The three-day monk (30 December to 3 January):** a shelf of one-eyed daruma dolls on the grass west of Myouren Temple. Take one and it rolls after you: whatever silly thing you did last is what you have given up. It is watching. Professor Marisa has given something up too.
- **Two digits (30 December to 3 January):** a tray of mochi in front of Eientei. By the old custom nobody has a birthday: everybody is a year older at New Year, and gets it in a lump of rice. These ones are strong, and go by elevens. **X** feeds whoever is close, or you. It wears off, and Shift+X hurries it.
- **Nobody leaves the kotatsu:** from the 30th of December to the 3rd of January there is a low table with a big quilt at the edge of the grass south of Kourindou, and somebody is in it already. `X`, and only your head shows. Two who lean the same way (the direction keys) and the whole table shuffles off like a tortoise; two who do not, and it goes round. The mandarins are just out of reach, and somebody has to peel. Tap one direction again and again and your legs may agree to leave; `Shift`+`X` does not ask them. From outside a friend can be pulled out by the arms, and whoever pulls has the warm place. There is one pair of feet too many. `X` stretches your legs, a little further every time.
- **New Year (31 December to 3 January):** from nine in the evening the bell at Myouren Temple is rung a hundred and eight times, by residents and by anybody else who pulls the rope. The sooner it is done, the sooner the sun comes up. Pines at the gates, new fortunes in the box, and Reimu is *nice*.
- **First in line:** at New Year there is a queue at the Hakurei Shrine. In single file. Nobody in it knows what for. Stand at the end of it and shove (`X`) whoever is in front of you: it goes up the line from back to back, and only the first of them moves. How far depends on how many were behind it. In front, `X` is feet apart.
- **One noodle:** year-end soba, from half past seven until midnight, out of a big pot south of the Night Sparrow. The whole campus is eating the same one. Take an end (`X`) and walk: it lies wherever you went. Slurp (`X`, again and again) and it takes you back the same way, to whoever has the other end. `Shift+X` bites it through. It has to be finished before the year is.
- **The Horse will not hand over:** at midnight the old year hangs from a rope across the pond below the mountain. Saki has one end and wants another lap; Yuuma has the other, and a napkin. `X` takes hold on your bank, and `X` on the "HO" pulls. The losers go in like beads off a string. Who wins decides which year it is, until tomorrow at midnight. Cirno is on your side, and pulling.
- **Midnight itself:** the real one, by the clock on your own wall, comes once. Whoever has nothing else to do comes over and counts with you. Hold X to crouch, let go, and jump: the new year goes by underneath, and if you time it well you were *not on Earth at the time*, and hang there, still in the old one, until somebody pulls you down. (`?solo=1&date=12-31&midnight=60` brings it forward.)
- **Last year's you:** whoever you were for the last ten seconds is still standing there afterwards, counting. Nobody has told them. Take them by the sleeve, answer their question, and put them into the jar outside Eientei, where they keep until next 31 December. The lid gives you a link, in case your browser forgets.
- **Somebody has to push the sun:** the hundred and eighth stroke has died away, everybody is facing east, and nothing happens. The hell raven who looks after the sun has fallen asleep on it, in the village. Walk into it and it rolls; the more people, the faster and the worse the steering. It is day wherever it is. Do not stand in front.
- **The treasure ship:** some time after the sun is up, the anchor by the bell begins to pull. The Palanquin Ship has come for it, with room for seven lucky gods, and residents take whatever seats are left. Climb the chain and see the campus from above. Her captain is Minamitsu Murasa, who has never lost a ship by accident.
- **Setsubun (2 to 4 February):** throw beans at the oni by the shrine and she will leave. The oni is Suika. She likes beans, and there is more of her with every handful.

### Arriving
- **Admission letter:** newcomers sign their name, choose a look and step onto the bridge through one of Yukari's gaps.
- **Student Handbook (`H`):** student card, thesis, photo, stamps, sky, 3D and the rest live here, so the screen stays clear.

### 2D or 3D
- **HD-2D mode (`V`):** the same campus as a miniature diorama, with pixel-art characters among 3D buildings, bridges, buses and weather. It is fetched only when switched on; interiors stay in 2D. `Q` / `C` turn the camera, `0` faces north again, `Shift+V` changes the angle.

### The Living Timetable
- **Campus clock (`T`):** one shared 16-minute campus day with class periods, school bells and a timetable. Everyone on a server sees the same time; solo visitors can start at any hour with `?time=17:30`.
- **Natural sky:** dawn, noon, golden hour and lantern-lit night follow the clock in 2D and 3D, with shadows that swing as the sun crosses campus.
- **45 two-sided skits:** characters talk *to each other* according to who they are (Kaguya and Mokou, Sakuya and a sleeping Meiling), and wanderers keep routines: lectures by day, Mystia's by night.
- **Homeroom:** be near Dean Keine at Hieda Hall for the 08:30 bell. Late arrivals meet her forehead.
- **Koishi:** she is there until you look. Try the camera.

### The Danmaku Thesis
- **Write a spell card** at any Danmaku Practicum cabinet or from the timetable (`T`): up to four layers of rings, fans, aimed shots, rain and roses, with a live preview.
- **Survive it yourself:** a thesis only passes if its author clears it without a miss. Patchouli, Marisa and Yukari then mark it, and you can save the diploma.
- **Share the link:** the card and your defence fit in the URL. Readers can watch the proof, which their own browser re-checks, or challenge the card.

### The Weekly Incident
- **A new mystery every Monday**, the same for everyone. Open the case file from the Handbook.
- **Five clues:** search the scene, photograph it, and question three witnesses around campus. Some describe the culprit, some clear the innocent.
- **Accuse, duel, banquet:** name the culprit, beat their spell card, and collect the group picture from the shrine.

### Toys
No quests, no points. Friends nearby see all of it.
- **Hisoutensoku goes for a walk:** pump up the statue in the north-east (`E`, ten strokes, friends count), and it jumps off its plinth, tramps along the mountain road and wades into Misty Lake. Climb on its shoulders, hold a direction and press `Space` to leave on its fist. Anybody it treads on is flat for a moment and otherwise fine: officially, it is a weather balloon, and it goes home the way balloons do.
- **Shoot the gap:** aim the kappa catapult at one of Yukari's rifts and come out of another, still spinning, up to three in a row. Lakes and roofs are allowed now, and uncomfortable.
- **Okuu's geyser:** stand on the vent south of the hot spring and wait for the "CAUTION!". Hold a direction on the way up and land in the bath.
- **Don't wake Meiling:** tell her you could walk right up to her while she naps. Move only while she snores.
- **Kogasa's umbrella:** borrow it by the shrine path and open it right behind somebody (`X`). All 30 have their own way of being startled. From the front it is an umbrella.
- **One key, one nature:** `X` does what your character is known for, and all 30 have one. Marisa's Master Spark kicks her backwards, Yukari steps through a wall, Mokou goes up like a volcano, Alice's dolls march behind her, and nobody notices Koishi.
- **Onbashira ride:** sit on one of the four pillars at the Moriya Shrine. Kanako has been practising. It ends in the stream.
- **Human curling:** dare Cirno to freeze you, then push off and slide until something stops you. Hit a friend who is also a block of ice and they go on instead.
- **The miracle mallet**, by the Kourindou lane, makes you thumb-sized or enormous for a minute. Small things fly further; big ones land like an earthquake.
- **Tewi's shovel:** dig one pitfall and walk away. You will hear who found it, wherever you are.
- **Nokotta!** Bump the same person (or resident) on foot three times and Suika draws a ring round you both and referees. Out of the ring loses. `Space` charges.
- **The big one at the very bottom** of the Aki sisters' bonfire is a hot potato. Bump somebody to be rid of it before it goes off.
- **Do not pull** the rope beside the Hieda History Hall. Yukari hung it there, and somebody within eight tiles is about to meet a washbasin. The unluckier you have been today, the likelier it is you.
- **The tiny campus** on its table is not to be touched. Poke it, and an enormous finger comes down out of the sky, there.
- **Tell Cirno she is the strongest.** Nine times; friends count. Misty Lake freezes from bank to bank for two minutes. People slide, rides skid, and then the ice makes a remark.
- **A telephone** rings at night. You do not own a telephone.
- **A leaf on your head:** Mamizou's beginners' class turns you into a stone lantern, a jizo, a vending machine, a tanuki or somebody's umbrella. Residents notice, more or less.
- **Hide and seek:** ask at Mamizou's leaves. Chen (or whoever is free) counts to nine and comes looking for a minute. Seekers see anything that moves and sniff at what they pass. With friends about, one of you can seek instead.
- **The tiny night parade:** at 18:40 every campus evening Suika leaves the shrine with a lantern. Walk behind her and you get one too, along with whoever she passes on the long way round to Mystia's, where there is lamprey, singing and rather too many Suikas.

### Small Mischief
- **Today's paper:** Aya prints a front page about what you really did today, slightly slandered.
- **Donation box:** it remembers every coin, and so does Reimu.
- **Cirno's remedial class**, where only the ⑨ answer passes, and **Yukari's lost property**, which Rinnosuke can name but never operate.
- **A jizo that was given a dumpling** is right behind you. It never moves. Ask your friends.
- **Benches have feelings.** Sit on one for half a minute without a word and it takes you round the block at a gallop.
- **The Seven Wonders of Campus**, between midnight and six, campus time. There are six.

### The Campus Score
- **Original music, played live by the browser** with no audio files: switch on Music in the Handbook. Each district has its own melody and instrument, and they blend as you walk.
- The band follows the hour, from a sleepy music box after midnight to full swing during clubs, and joins in when you defend a thesis.

### Signature Touhou Gameplay Systems
- **Dynamic Gensokyo Incident Weather & Day/Night Cycle (`I`):** Smoothly cross-fade between the **Natural Sky**, **Scarlet Mist Incident (紅霧異変)**, **Imperishable Full Moon Night (永夜異変)** (with Misty Lake Full Moon reflection, boosted fireflies, and additive halos on lanterns, stalls, bonfires, vending machine, and bus headlights), and **Perfect Cherry Blossom Snow (春雪異変)** — persisted locally.
- **Outdoor Spell-Card Fireworks (`G` / `Shift+G` / `↻`):** Declare celebratory mini-danmaku rings across 4 canonical patterns (*Hakurei Ofuda Ring*, *Mini Master Spark Stars*, *Cirno's ⑨ Frost Ring*, *Yukari Gap Petals*) while nearby outdoor NPCs react with local cheer bubbles.
- **Aya's *Bunbunmaru Newspaper* Snapshot Mode (`P` — Shoot the Bullet):** Frame any campus moment (even mid-flight on a cable car, bus, or rowboat!) with a draggable live viewfinder and export a downloadable `640×820` vintage ***Bunbunmaru Shimbun (文々。新聞)*** front-page PNG featuring dynamically generated Aya headlines, reporter columns, captured NPCs/landmarks/rare critters, and a crimson Tengu Press hanko seal.
- **Misty Lake Fishing Mini-Game & 12-Catch Gensokyo Catchdex:** Interactive Cast → Bite → Precision Reel Bar triggered from the Misty Lake Angling Pier or aboard the Lotus Rowboat (`F`), persisting 12 whimsical catches across 4 rarity tiers (*Common* to *Legendary*) with speed-boost bonuses on rare catches.
- **Gensokyo Campus Stamp Rally Passport (*Stamp card* in the Handbook):** 12 persistent campus hanko stamps tracking districts, transit modes, Easter eggs, fishing, and photo scoops — unlocking 3 toggleable cosmetic player aura trails:
  - **4 Stamps:** 🌸 *Yuyuko's Phantom Butterflies*
  - **8 Stamps:** ⏱ *Sakuya's Silver Sparkles*
  - **12 Stamps:** 💎 *Flandre's Seven-Color Crystal Wings*

### Playable Outdoor Easter Eggs & Living Micro-Life
- **Outdoor Landmark Spectacles:** Trigger Sakuya's 3.5s **Time Stop** at Scarlet Clock Tower (freezing particles, water, critters & transit while you move freely), ring **Myouren Temple's Bronze Bell** (Case TU-IR-142 shockwave & gong), pump up **Hisoutensoku**, toss a 5-yen coin for **Hakurei Omikuji** fortunes & 45s auras, play the 8-beat **Eientei Lunar Mochi Rhythm Game**, or stumble into **Tewi's hidden Bamboo Forest pitfalls**.
- **Living Gensokyo Ambient Critters:** 4-frame 16-bit hopping **Bamboo Forest Lunar Rabbits** (with playful 3-hop flee chains), swimming **Misty Lake tricolor Koi** + periodic **Wakasagihime mermaid ripples** & **Nitori's Kappa Submarine Periscope**, hovering **Shanghai & Hourai mini dolls** patrolling Alice's Dollhouse, luminous **Myon half-phantom spirits** orbiting Saigyou Sakura Gazebo, and high-altitude **Tengu crow shadows** gliding across Youkai Mountain.

### 30 Playable Touhou Characters & Campus NPCs
All 30 characters feature custom 16-bit 3×4 (`96×128`) sprite sheets, distinct Touhou silhouettes, and campus dialogues (15 fixed faculty/staff + 14 wandering, bus-commuting & cable-car-riding characters + Wriggle, who has an office under a leaf):
- **8 Core Faculty:** Reimu Hakurei, Yukari Yakumo, Keine Kamishirasawa, Patchouli Knowledge, Marisa Kirisame, Eirin Yagokoro, Nitori Kawashiro, Aya Shameimaru
- **21 Staff, Scholars & Students:** Sakuya Izayoi, Remilia Scarlet, Flandre Scarlet, Cirno, Alice Margatroid, Youmu Konpaku, Yuyuko Saigyouji, Reisen U. Inaba, Kaguya Houraisan, Fujiwara no Mokou, Sanae Kochiya, Suwako Moriya, Hieda no Akyuu, Kosuzu Motoori, Rinnosuke Morichika, Mystia Lorelei, Hong Meiling, Ran Yakumo, Chen, Koishi Komeiji, Wriggle Nightbug
- **One of Each, With a Day of Their Own:** Everybody keeps hours. Keine takes homeroom outside and then goes in to teach, Patchouli gets one hour of evening air, Reimu sweeps the approach, Marisa and Aya sit on their roofs, Meiling dozes at the gate, and the Scarlets carry a parasol until sunset. Walk up to somebody wearing their own face and see what they say.

### Indoor Mini-Games & Clean-Room Audio
- **60fps Spell-Card Danmaku Practicum** (inside *Boundary Hall* and on its roof, *Seven-Day Lab*, *Kappa Workshop*, *Hakurei Shrine* and *Phantasm Hall*): `Shift` Focus Mode (slow precision + visible central hitbox), `Space` / `X` Spirit Bomb, Graze scoring across 4 Spell Cards (*Icicle Fall*, *Master Spark*, *Fantasy Seal*, *Wave & Particle*).
- **Kappa Engineering `thXX` & BYO Legal `thbgm.dat` Terminal** (inside *Kappa Workshop*): Links to **[TH08 Web (C++ → WASM)](https://th08-web.pages.dev/)** and `N0zoM1z0/th01..th20`, plus a clean-room browser-local audio loader for user-supplied `thbgm.dat` / `.wav` / `.mp3` / `.ogg` files (zero retail assets bundled or uploaded).
- **Synthesized Gensokyo BGM** (Web Audio Yo-Pentatonic & ZUNpet FM jukebox), **Keine's Entrance Exam**, **Hieda Chronicle Markdown Guestbook**, and **Hourai Herbal Tea / Mystia's Lamprey / Vending / Onsen speed boosts**.

---

## Controls

| Input | Action |
| :--- | :--- |
| `WASD` / Arrows / Click ground | Move / A* click-to-walk (or steer Lotus Rowboat / aim Catapult) |
| `E` / Click NPC, door, bench, stop, or vehicle | Talk, enter hall, sit, wave down bus, board pier/cable car/catapult, or open landmark/station |
| `B` / `Shift+B` / Handbook | Next ride / the one before |
| `Space` (on a ride) | Hold and let go: dash, steam or launch. Phones have a button |
| `N` (on a ride) | Horn |
| `R` | Get off a ride, bus, boat or cable car (`Esc` for the catapult) |
| `I` / Handbook | Cycle **Natural Sky** → **Scarlet Mist** → **Full Moon Night** → **Cherry Snow** |
| `G` / `Shift+G` (or `↻` / touch long-press) | Cast **Spell-Card Firework** / Cycle between 4 Touhou patterns |
| `X` / button by the corner | Use whatever is at hand or in your hands. With nothing about: what your character is known for |
| `Shift+X` / hold the button | Let go, put it down, get out |
| `H` / HUD Handbook | Open the Student Handbook |
| `T` / HUD clock | Open the campus timetable |
| `V` / Handbook | Switch between 2D and 3D |
| `Q` / `C` / `0` / `Shift+V` *(in 3D)* | Turn the camera / face north / next camera angle |
| `P` / Handbook | Open/close **Aya's Bunbunmaru Newspaper** live viewfinder (`SPACE` to snap!) |
| `` ` `` / Handbook | The terminal, once you have used the one in the Kappa Workshop. `Esc` gives the keys back to the campus |
| `L` / Handbook | The television, once you have watched the one outside Kourindou |
| `F` *(while boating)* | Cast fishing line from the **Lotus Rowboat** into Misty Lake |
| `Space` | Ring **Next-Stop Bell** (bus), **Oar Dash** (boat), **Hop off** (cable car), **Launch** (catapult), **Snap** (camera), **Reel** (fishing), **Pound** (mochi), or **Bomb** (Danmaku) |
| `M` | Toggle minimap (click to expand interactive click-to-walk map with live buses, 4 cable lines & scenic pins) |
| `Enter` | Focus chat box (`Shift+Enter` newline, supports Markdown) |
| `Esc` | Stand up, disembark, close modals/viewfinder, or exit interior hall |
| `F2` / `F3` | Toggle live Map Editor (outdoor) / Performance HUD |

---

## Local Development & Verification

Requires [Bun](https://bun.sh/). The only runtime dependency is Three.js, for the 3D mode. The offline art and world scripts need Python 3 with Pillow (`subset_fonts.py` wants fonttools and brotli instead). See [`HANDOFF.md`](./HANDOFF.md) for architecture, protocol and maintenance, and [`docs/TOYS.md`](./docs/TOYS.md) for how each toy works.

```bash
bun install     # Three.js and its types
bun run check   # TypeScript strict check of src/, unused code included (0 errors)
bun test        # Property, gameplay & regression tests
bun run build   # Code-split browser bundle -> public/dist/
bun run dev     # Build and start live multiplayer Bun server (http://localhost:3000)
```

The server reads `PORT`, `BIND_HOST`, `BASE_PATH`, `ADMIN_TOKEN` and `TRAILS_FILE`; `.env.example` says what each is for. Set `ADMIN_TOKEN` on any public host.

Handy while trying things out: `?solo=1` runs the whole campus in the tab, `?time=20:20` starts a solo visit at that hour, `?day=2` on the third day (which is a white one), `?date=12-31` on that date of the real calendar (New Year, Setsubun, Christmas), `?date=12-31&midnight=60` a minute before the year turns, `?3d=1` starts in 3D, `?edit` opens the map editor, `?ch=2` asks a server for channel 2 and `?perf` shows frame times. `time`, `day`, `date` and `midnight` belong to the campus in the tab, so on your own server they need `solo=1` as well.

### Changing the World & Its Art

`public/content/world/entities.json` and `tiles.json` have been edited by hand since they were generated, so edit them directly.

```bash
python3 scripts/derive_walkable.py             # After moving anything: walkability and water from tiles + footprints
python3 scripts/pack_atlases.py                # After changing a sprite: two-tier lossless WebP atlases
python3 scripts/render_map_qa.py               # Offline QA preview & doorway overlap audit
python3 scripts/generate_touhou_interiors.py && python3 scripts/build_lost.py && python3 scripts/build_mansion.py && python3 scripts/build_books.py   # interiors.json: the halls, the bamboo, the mansion, Suzunaan. Always all four
```

The `draw_*.py` scripts paint individual sprites; each says at the top what it writes. `generate_touhou_world.py`, `generate_touhou_characters.py` and `generate_touhou_dialogues.py` are first drafts, kept for the record: they would overwrite the campus, the sprites and the lines as they are now, and refuse to run without `--force`.

---

## Legal & Clean-Room Notice

This is an unofficial fan project inspired by Touhou Project (Team Shanghai Alice). It does **not** distribute retail Touhou executables, `.dat` archives, or extracted proprietary retail assets. Optional `thbgm.dat` playback reads user-supplied local files strictly inside browser memory.
