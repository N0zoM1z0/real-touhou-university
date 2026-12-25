# Toys: How They Work, One by One

The companion of [`HANDOFF.md`](../HANDOFF.md), for everything on the campus one can play with. The first part is about all of them; after that there is a note for each, by place. Notes say what is not obvious from the code: who decides, what is sent, what breaks if one touches it. Some toys hide something. Do not write down here what, or where.

## How a Toy Is Built

Rules are in `src/shared/X.ts` and pictures, sounds and keys in `src/client/X.ts`. The server (or the room in the tab) decides who is in it and when it begins; whatever can be worked out from the server clock is worked out by everybody and not sent.

- `{ t: "play", k, … }` is the only message toys use. `TownRoomEngine.relayToy` first hands a kind to its referee, if it has one (`GAME_KINDS`, `HOUSE_KINDS`, `MAT_KINDS`, `MANSION_KINDS`, the old halls, the Netherworld and a few single ones). **A referee checks every number and limits the rate itself:** nothing has looked at them before. The other kinds in `TOY_KINDS` are checked and rounded there, allowed once per 250 ms (a signature once per 2.5 s) and passed to whoever is in view; anything but a flight happens where the server says the player is. Text only ever goes as code points, in `list`. The server may move residents; a player is only ever moved by their own browser.
- What a toy *looks* like is decided on each screen from shared pure functions (`flightShape`, `geyserAt`, `napAt`), so an eruption or a nap is the same moment for everybody without a message.
- `src/client/toys.ts` holds the state. `collect()` returns the frame's billboards (flyers, umbrellas, smoke, water) and both renderers draw that one list; add new effects there, not in a renderer.
- A flight is a series of legs in `transport.ts` (`leg` / `endLeg`): a rift, a roof or water at the end starts another one. Only the last landing is sent as `transport`. Use `throwPlayer` to launch somebody (yourself only).
- Looks from `DISGUISE_BASE` (240) up are things. Use `lookSprite(skins, skinIdx)`, never `skins[i % n]`, to turn a look into a sprite.
- `toys.solids` are toy pictures that people can stand behind; both renderers sort them among the characters. `collect()` is for what flies above everybody.
- Lines are in `toy_lines.ts`, loaded on first use. `tests/toys.test.ts` wants a startled line for every playable look.

### The Server Half

- `shared/campus_games.ts` holds the referees of the outdoor games. They all get the same `CampusField` (`field.ts`), which `room.ts` implements once: who is about, send, lift, carry, tell. `FAR_KINDS` are heard all over the campus, the rest by whoever can see it.
- **One large thing at a time:** cracks, a turnover, an oversleeping Yukari, Orin, the sun, the ship, the jump at midnight and the rope each take the whole campus. `quiet` in `campus_games.ts` asks each for `busy`, and keeps any of them from starting while another is on; `quiet("x", …)` names the ones that do not count, itself first. The queue and the noodle ask it too, but hold nobody else up. The next one of that size goes into that list.
- `CampusField.coax` is `send` for somebody with a post to keep, like Keine. Whoever uses it has to lead them home and then `dismiss` them.
- `CampusField.lift(id, true)` also picks up somebody with a post, on the same terms as `coax`. `Instants` keeps their posts and walks them back.
- `onTheWay` in `shared/sweep.ts` finds a resident for a game that needs one: somebody free whom nobody can see, or somebody indoors, set down just out of sight and sent. Every toy that needs residents uses it, because on an ordinary afternoon hardly anybody is free.
- `shared/carrier.ts` is several people in one thing that moves: they gather, the server drives, a pose goes out every 120 ms, and everybody comes out by flight or on foot. Each subclass of `Carrier` (`CoatWalk`, `GreatToad`, `Snowball`, `AntTrain`, `PairFlight`, `EndlessNight`, `HouseWalk`, `Kotatsu`, `LongScroll`) fills in how it drives and how it ends. Riders use the ordinary hitch, to its id in `carrier.ts`, so R lets go; `isCarrier` has to let a new id in, and `CampusGames.carrier()` has to know it. The sled and the treasure ship have ids there too, but referees of their own. The client half is `CrowdView` in `client/crowd.ts`. The `Crowd` numbers in `a` are only for these kinds: a `fly` event has a flight style there.
- `CrowdView.tick`: a browser that has stood still for half a second itself does not take the silence for the end of the ride.

### The Browser Half

- `client/outings.ts` is the loader for games that are modules of their own, each with its rules in `shared/`. `ENTRIES` has a line for each: `kinds`, `near` (when to fetch it), `load`, and, if a resident explains it, `who`, `prompt` and `when`. `ToyBox` does not need to know. `occupied()` keeps bamboo shoots from growing under people who stand still on purpose.
- `Outing` can lift people (`z`), turn them (`turns`), dress them (`wears`) and be shaken off with Shift+X (`drop`).
- `Outing` also has `inside` (not drawn, because they are in something), and `tall` (room for the name above it). `Outings.keyed` says who gets X: whoever is `urgent`, then whatever we are `inside`, then the first in `ENTRIES` that has a `label`. Two toys must not share a place: `tests/keep_apart.test.ts` and `tests/five_toys.test.ts` have lists of places, and only know what is in them.
- Whatever one is inside of gets X before everything else outdoors (`Outings.urgent`), or Koishi's telephone takes it.
- `Outings.floors()` may return several pictures, the last on top, and 3D keeps one mesh for each canvas. The order is the reverse of `ENTRIES`, so what lies under everything goes near the end of that list.
- `on`, `tick` and `collect` are the three every `Outing` has: what the server said, every frame, and handing pictures to `ToyBox`. `label` and `use` are what X says and does; `slip` is a line of status while it goes on. The others are there for toys that need them, with a comment each in the interface.
- `holds` keeps our feet where they are, `pulls` says something drags us, `bears` is something to stand on over water, `clutches` means the key is meant to be held, `hides` that a resident is not at their usual place. `forget` is a new connection: drop everything the server will say again.

## Adding One

1. **Rules:** `src/shared/X.ts`, with its place, an enum for what `a` means, and a referee that takes a `CampusField`: `ask`, `tick`, `emptied`, `left`, and `greet` if newcomers have to be told. Numbers, distance and rate are checked in `ask`. If it takes the whole campus, `get busy()`.
2. **Kind:** a word in `TOY_KINDS` (`src/shared/toys.ts`).
3. **Server:** in `src/shared/campus_games.ts`, `GAME_KINDS` (without it the kind goes round the referee, and nothing complains), `FAR_KINDS` if everybody should hear it, a field, the constructor with its season and `quiet(…)`, and lines in `ask`, `tick`, `greet`, `emptied` and `left`. If it is large, the list inside `quiet`.
4. **If people hold on to it:** extend `Carrier`, with an id that `isCarrier` lets in and a line in `CampusGames.carrier()`. The field has to be called what the kind is called. The client half extends `CrowdView`.
5. **Browser:** `src/client/X.ts`, a class that implements `Outing`, and a line in `ENTRIES` (`src/client/outings.ts`). The order of that list is the order for X, and the reverse of the order on the ground. `unit` and `ails` tell the terminal about it.
6. **Its place:** `KEEP` in `src/shared/legs.ts`, or `taken` in `campus_games.ts` if it is there for a season only, so that no house sits down on it; and `tests/keep_apart.test.ts`.
7. **If one can be ashamed of it:** a `Deed` and its `SLANDERS` in `src/client/mischief_text.ts`, and `host.note(…)`. Then, if it fits, `SINS` in `client/ferry.ts` and the end of the list in `client/daruma_lines.ts`.
8. **If somebody new appears in it:** characters who are no residents have ids picked by hand, from -30 down to -48 so far, and -60 (`grep` before taking one). They are only names in events.
9. **Tests:** `tests/X.test.ts`, with `tests/campus.ts` for a real room. The one never to leave out: everybody who was moved is given back, however it ends.
10. **Words:** a note here, a line in the README without giving anything away, `scripts/subset_fonts.py` for new kanji.

## Bumps, Pranks and Disguises

- `signatures.ts` (lazy, about 16 KB built) holds the 29 powers. `show` is drawn on every screen from a position, a facing and a 6-bit seed; `act` runs only for the owner and moves only through `SelfMoves`, which picks free tiles. Tests throw every power from all over the map and fail on a landing in a wall.
- `toys_rough.ts` holds the heavier toys. Ice: `slide` works out the whole run and flies it as `Flight.Ice`; a `bump` is only a message, and the other browser decides to move its own player, and only if that player asked to be frozen. Size is cosmetic, apart from the catapult's `reach`. Pitfalls belong to the server (`mayDig`, `springTraps` in `room.ts`): one each, ten minutes, never by a door, a stop, a post or the spawn; the hop is drawn, nobody is moved.
- `shared/hideseek.ts` is the referee for hide and seek: one game at a time, driven by `room.ts` through `SeekField`. It decides who is found; taking the leaf off is up to the browser of whoever was.
- `shared/parade.ts` is a function of the campus clock, so Suika is drawn by each browser and is not an entity. Whoever stands in the line has a lantern (`inParade`), with no message. Residents join through `NpcSystem.errands`, which overrides their day until it is deleted; use `isFree` before giving anybody one.
- `shared/sumo.ts` and `shared/potato.ts` are referees like hide and seek, told of every bump by `room.ts`; `client/brawl.ts` (lazy) is how both look. A wrestling resident is held by `NpcSystem.carried` with `WRESTLING` (-9), which is nobody's barrow.
- `shared/pranks.ts` and `client/pranks.ts` are the rope, the washbasin and the finger; `client/tabletop.ts` is the tiny campus. `client/squash.ts` flattens people, for these and for Hisoutensoku.
- A jizo's place is worked out on each screen from where its owner has been. For the owner it only moves while they look the other way.
- `shared/frost.ts` counts what Cirno is told (`praise`) and freezes the lake. While it is frozen, `TownRoomEngine.stands` and `ToyBox.ice` are the ground; use those and not `isWalkable` for anything that may happen on the lake, and `grid.isTaken` rather than `isBlocked`, which calls all water blocked. The server allows `THAW_GRACE_SEC` more, so that each browser can fish its own player out.
- Crocodiles are ground (`TownRoomEngine.stands`, `ToyBox.ice`), but not slippery: that is `ToyBox.slick`. The server ignores who is under water; the browser of whoever is standing there drops them in. Of the first five outings (`whip`, `somen`, `treasures`, `wani`, `courage`) only `somen` has a referee (`Lunch`).

## The Bamboo Forest

- `shared/lost.ts` is the way through the depths (`stray`: where a door really leads, asked by server and browser alike). Its rooms, the corridor and the moon are written into `interiors.json` by `scripts/build_lost.py`; edit the script and run it again.
- `shared/grove.ts` and `shared/moon.ts` are the bamboo (shoots, the shining stalk, the duel, all from the server clock) and the corridor's loop and light feet. `client/grove.ts`, `trial.ts`, `moonwalk.ts` and `canopy.ts` are lazy.
- `shared/ants.ts` is a carrier on a rail: `antAt(s)` is the way from the moss to the nest, and the number in each pose holds both what the ants are trying and how far along they are (`readGauge`). Whoever is tiny does fit, and comes out at `BACK_DOOR`. Wriggle is sent ahead of the procession and speaks through `Crowd.Say`.
- Wriggle is in `LOCALS` (`shared/routines.ts`): residents there wander within a few tiles of one spot, start the day there, and never take the bus or the cable car. They need no entry in `ROUTINES`.
- `shared/stilts.ts`: joints are counted from tiles walked on the server. Falling is an ordinary flight (`Flight.Topple`), and the poles are drawn with the same `flightZ`, so change both or neither. `ToyBox.lifted` keeps the camera at the height of the head in both renderers.
- `shared/smells.ts`: a grill has a heat that fans raise and time lowers, and `handReach` and `pullOf` follow from it. With both hands on somebody, `pullOf` swings by the server clock, and the hotter grill wins in the end. The server only says who is held; each browser pulls its own player (`pulls`), residents are sent. Mokou fans back when somebody fans Mystia's.
- `shared/rhizome.ts`: only the moment of a shake is sent. Where a hump is (`humpAt`) and where two meet (`meeting`) are functions of the server clock, and each browser jolts what stands there (`ToyBox.jolt`, `joltPx` for buses). A jolt is a picture; only a meeting launches anybody.
- `shared/mochi.ts`: the server only decides who is on a strand with whom (a player only by their own key, and only with somebody holding a lump out). The pull is `LocalPlayer.tug` on each end's own feet, every frame, with `Ride.Feet` underneath; `towed` is for ends that move faster than legs. Buses are anchors with negative ids, placed from the timetable.

## Two Houses: What They Share

- `client/parts.ts` is what the houses share: `Part`, `Kit` and `HouseView`. `house.ts` furnishes Eientei with it and `mansion.ts` the Scarlet Devil Mansion, and `mayohiga.ts` Yukari's house. A part with `room: null` is there in every room and keeps what it knows between them. What the server says about a room arrives *before* the room does, so a part that belongs to one room is wiped when that room is left, never when it is entered.
- `holds()` locks the feet, and feet that are locked cannot be towed. A part that carries its player calls `host.tug(…, true)` and must not hold them meanwhile.

## Eientei

- `shared/household.ts` is the referee for `eientei_garden`, `eientei_corridor` and `eientei_futons`, one class for each thing one can do there. The client half is `client/house.ts` (lazy): every `Part` belongs to one room, offers an `Act`, and the lowest `rank` gets X. `hare_row.ts`, `accidents.ts`, `ward.ts` and `again.ts` are the garden, `floors.ts` the corridor, `pillow_fight.ts` the futons. What the art packs need to know (polished boards, broken vases, marks in the gravel, who is behind the paper) goes through `interiorart/mood.ts`.
- Nine rabbits: `hareAt(k, clock)` says where each is by itself, so nothing about that is sent. The server only decides who follows whom. A row is the leader's trail read a beat later, in each browser. Rabbits are not entities, and nobody can bump into them.
- Boards are numbered within one `PERIOD` (`boardAt`), which is why polish is still there the next time round. No grip is `DriveWorld.ice`; the corridor only counts it as turning back when the feet have hold of the floor (`sliding` in `client/lost.ts`).
- Pillows and the six in the futon room are simulated on the server at tick rate, but only told as events (grab, throw, run). `Hush` is the round; whoever moves by 0.16 tiles while the door is open is `Caught`, and `Cloth.punish` hands out the buckets. The `out` portal of that room works from anywhere in it.
- Kaguya keeps positions the *server* recorded, at five a second, so nobody can hand her something that did not happen. A copy is drawn by `ToyBox.shade`; each browser decides whether it has run over its own player.
- The clinic's back door leads to the garden once this browser has reached it on foot (`rtu.eientei` in `localStorage`). It is a courtesy, not a lock: the server lets anybody through.

## The Scarlet Devil Mansion

- `shared/mansion.ts` is the referee for the rooms called `sdm_*`. Size in the gallery is `foldSize(x, side)`: only the door somebody came in by is sent. `toys.sizeOf` and `toys.pace` take it from there. A door marked `shut` (the dumbwaiter) opens for nobody who has not asked: it is skipped by feet and by E, and used with `host.door(id)`.
- The ten maids are like the rabbits: `maidAt(k, clock)`, nothing sent. In the mirror the server sends a seed and a start, and both sides work out the moves from `moveOf` and `moveAt`.
- In `sdm_stacks` and `sdm_vault` what is said in chat becomes letters (`shared/letters.ts`): the engine hands `mansion.said` the text after it has been broadcast, and only code points go out, at most 24 for a remark and 80 on the floor. `cutOf` says what a character does. After a cough up to 70 of them lie in the vault. The first event of a greeting is `Word.Fresh`, which empties the floor.
- Somebody who is a page (`shared/paper.ts`) is let through the portal `crack`; `Mansion.bars` stops everybody else. The trolley is a clock (`trolleyAt`), and only who is on it or on a shelf is sent.
- Fate (`shared/fate.ts`) keeps a promise: the server picks *how* at the last moment, from whether they are moving, in armour, flat or in nine pieces. It is not kept while somebody is busy (mirror, dome, shelf, picture, waltz): `Mansion.busy` puts it off a second at a time. It goes with them from room to room, and outlasts leaving the house until they hang up (`Mansion.gone`).
- The party (`shared/nobody.ts`): the four guests are a clock (`guestAt`), and only who hangs in which frame is sent. `mood.dark` is how dark the cellar is and `mood.eyes` who looks out of it; the art pack draws both. What changes in the dark is applied a quarter of a second into it.
- As nine bats one has no hands: `Mansion.ask` refuses everything but `bats` and having one's fortune told. The late one is where its owner was `LATE_SEC` ago, on both sides.
- The ball of darkness (`shared/orb.ts`) is a clock: two folded lines, 22 and 14 seconds from wall to wall, so that both end together, in a corner, every 154. `mood.orb` and `mood.stares` are what the art pack draws over everybody.
- The waltz (`shared/waltz.ts`): how far the ring has turned (`turned`) and which beat it is (`beatOf`) grow with the same exponent, so the band (`client/waltz_band.ts`) needs nothing but the clock. Only the strike, who joined and who let go are sent. A dancer's own feet stand still in the middle; where they are seen is `WaltzView.spot`. `order` and the ring go by server ids, not by "0 is us".
- The ballroom window is a shut portal. `Mansion.bars` opens it for those being thrown (from anywhere, `anywhere`) and, while it is broken, for whoever walks up to it. The way on from `sdm_over` leads outdoors, to the far shore.
- Over the lake everybody's own browser does its own falling (`client/over.ts`), with `tug(…, true)` and the arrow keys mixed in by hand.

## Imperishable Night, Keine and the Moon

- `shared/imperishable.ts` is the night that does not end: `longNight` and `places` are functions of the clock and the night's number, `LongNight` in `room.ts` is the referee and tells late arrivals how many hours are back. The clock only looks stopped: campus time, classes and buses go on underneath. Who sees what is `eyesOf`, decided in the browser, so it is a game and not a secret.
- Keine's nights come in threes (`moonNight` in `shared/eaten.ts`): false moon, full moon, plain. She is hungry by day and on plain evenings, hides the village under the false moon, and marks under the full one. `tests/keine.test.ts` fails if two of these ever overlap, or if she is indoors for one of them.
- Being eaten is a picture. The server only says what and when; the bus keeps its timetable, the bench its tile, the rider their speed. `LiveBus.gone` hides a bus in both renderers and `EatenView` draws who is on it; `unmade` in `vehicles.ts` does the same for rides; `host.vanish(who, ids)` takes things out of the world index and leaves walls and doors alone. `Outing.nowhere` hides the door markers.
- `HORNED` in `shared/toys.ts` is a look nobody can choose: only `wears()` gives it.
- `shared/instant.ts`: the instant exists only in the browser of whoever has it. `host.still` freezes entities, buses and critters there; everybody else plays on. The server keeps the wishes and tells everybody at the end, residents are put there, and each player's own browser decides whether it can go (`host.elsewhere`). Never tell anybody before the end, or somebody is held.
- `shared/needle.ts` is a carrier that does not move. The hour and how hard somebody pulls are in the number of each pose; the grip is kept by each browser for its own player. `eleven` is heard by the whole campus. Only the sky and the clock pill wait (`host.sky`, `host.stopClock`): timetable, classes and buses go on underneath, so nothing has to catch up afterwards.
- `shared/duo.ts` is a carrier with two seats and two sets of rules. The key counts as held from `Crowd.Act` 1 to `Crowd.Act` 0, so `DuoView` listens for the release itself. Whoever `runnerOf` picks has the key; ask it, not the order of seats.
- `shared/brink.ts`: whether something is about to hit us is only known in our own browser (`Pranks.coming`, `BrinkView.traffic`), so that is where the timing is judged. `Outing.urgent` gives X to whoever needs it now, before every other toy and even in a catapult. `Outing.spared` is asked by the basin, the finger and the ram before they hit us.
- `shared/clonk.ts`: a night's dents are kept by the server and told to newcomers. The sky moon is an element over the canvas, like the one of Imperishable Night, which it covers with its dents; `body.moonless` hides that one once the moon has come off. Where it rolls (`moonAt`) is a function of the clock, along roads: a test walks the whole way.

## Hakugyokurou and the Stolen Spring

- `shared/nether.ts` is the referee for everything in `nether_stairs` and `hakugyokurou` (class `Nether`: bodies and doodles, the sheet, dinner, Myon). The rooms are written by `scripts/build_lost.py`; the stairs repeat every `STAIR_PERIOD` rows, and the `loop` portal puts people back by that much, which `tests/nether.test.ts` checks tile by tile. Everything the player sees and does is `client/nether.ts`, one lazy module. In these two rooms, at Eientei, in the mansion and in Yukari's house toy pictures are drawn indoors, and they are only that room's: `ToyBox.room` is whichever `RoomView` (`client/parts.ts`) we are standing in. A new house needs a `Wing` in `client/toys.ts`.
- `shared/spring.ts`: `springAt` says which days are white (`day % 3 === 2`, never before a night with a fake moon), `StolenSpring` is the referee. Petals are picked up by walking, decided on the server; `bumped` is called from boo, bump and ram. Youmu adds one to the tree every `YOUMU_SEC`, so a day nobody plays still ends. The snow is one canvas for the whole campus (`Outing.floor`, sixteen dots to a tile): both renderers lay it over their ground, 3D uploads it at most ten times a second. `WeatherController.lend` is weather that is not saved as the visitor's choice.

## The Hakurei Shrine

There is one Reimu. Out of doors `OnLoan` (`shared/onloan.ts`) lends her to one toy at a time and walks her home; whoever asks second is told no. In the hall she only helps if `presence.ts` has her in.

**In an old hall** (`shared/oldhall.ts`): `OldHall` hands each of its kinds to one `Rite` (`ask`, `tick`, `greet`, `left`, `busy`), through a `RoomField` that `room.ts` makes with `roomField(id)`. The shrine, Suzunaan and the Hieda hall are each one, in the list `halls` in `room.ts`. `quiet()` lets one of them go on at a time. No rite moves a player. The pictures are `Part`s, as at Eientei, in the list in `client/shrine.ts`, `client/bookshop.ts` or `client/terakoya.ts`; `ToyBox.wings` knows which kinds belong to which. The next old hall is one more of these, and a line in both lists. `tests/hall.ts` is a hall without a server. In the shrine (`shared/shrine.ts`) the dishes do not count for `quiet`, so that they never keep a party from happening, and `Shrine.said` hears the chat.

- **Fishing for Reimu** (`shared/lure.ts`): a `Carrier` with her in it. She goes at the nearest coin in a straight line and through walls, and whoever is in between lands somewhere free. With somebody on her back the coin hangs where that rider looks (`dangles`), so steering is only turning round. The string has `JUMPS` in it, so it always ends.
- **A hunch** (`shared/hunch.ts`): a `Carrier` too, twice a day by itself or when she is asked. The server picks her next one and the way there; who was behind it is worked out from what each rider's own browser says is on their conscience (`client/sins.ts`, the same as on the ferry), as a number for the sin and one for how much. Residents at a post are knocked flat where they are and not moved. After `EMPTY` looks with nobody in sight it ends early.
- **Aloof** (`shared/aloof.ts`): the cup is handed out in the hall and drunk outdoors, `KEEPS_MS` at most in between. While `lets()` is true the server accepts positions nobody could stand on (anything `grid.has`), and a little longer (`LATE_MS`), because the browser has to find its own way down. `Outing.weightless` lets the browser do the same, `faint` is how solid somebody is drawn. Whoever is afloat counts as riding, so no other toy picks them up.
- **The orb** (`shared/prayer.ts`): the server rolls it. The mats are one number with a bit for each of the 24, and its best time is kept as long as the room is.
- **The pillar** (`shared/roof.ts`): the ceiling is a plane with two leanings; everybody who holds it pushes where they stand, and somebody on top pushes the other way. Chat jolts it, however it was meant. Patches (`thatch`) are told to the whole campus and drawn on the building outside by `client/thatch.ts`, in front of it by `FRONT`, or the building covers them.
- **Two claps** (`shared/kami.ts`): the server deals the gods from a shuffled bag and says whose is whose; `client/kami.ts` shows it to everybody but the one it is about. The five beats are timed in the browser of the friend, `BEAT_MS` apart and `OFF_MS` either way.
- **The morning after** (`shared/dishes.ts`): between `MORNING` by the campus clock, once a day. A stack wobbles by how fast its bearer goes, how sharply they turn and how high it is, and settles when they stand. Guests slide and knock each other on as stones do, on the server; between messages each browser slides them by itself. The guests are only people who do not live on the campus, or they would be in two places. The door is `atDoor`, which is not a tile one can stand on.

## Suzunaan and the Hieda House

Suzunaan's room and the furniture of the Hieda hall are written by `scripts/build_books.py`, after the other three. The middle of the Hieda hall is empty on purpose: `cardAt`, `CAST` and `COUNT` are places on that floor, and the tests stand on them.

- **The narrator** (`shared/tale.ts`): borrowed indoors, read outdoors, `LOAN_MS` at most in between. Sentences are numbers into `client/tale_lines.ts`, so nobody can put words into anybody's mouth, and the order of that list is part of the protocol. The browser of whoever it is about watches what they do and picks the sentence; what happens to them (`Twist`) only comes from whoever reads, which is themselves if Kosuzu does. They are “they” in every line. `write` paints a page once and uncovers its rows from the left, so that no picture is made again for each letter.
- **The print** (`shared/print.ts`): feet stop on whole tiles, so on the sheet a wet player is on `Ride.Feet` and slides, and the browser says where they came down, which the server believes within `AWRY`. How good it is (`outBy`) is how far the plates are from each other and not from the mark. `client/print_art.ts` takes a portrait apart into four plates and lays them over each other with `multiply`; the sheet is `mood.sheet`, painted by `client/press.ts` and laid on the floor by the art pack. The last one is told to the whole campus (`hung`).
- **Not dry yet** (`shared/ink.ts`): the shop tells the outdoor referee who has been in which tub, and it speaks up once they are out of the door. A stamp has to be on a tile nobody can stand on. `client/ink.ts` dresses people with `guise`, indoors as well.
- **Karuta** (`shared/karuta.ts`): a dive is a line, and the first card on it, not behind the feet, is the one that is touched. A wrong one costs the rest of the line. About one line in six is on no card. Whoever of `POINTERS` is in takes a card nobody has taken, sooner towards the end. A card that is won leaves by the door: `ClassField.fling` finds whoever is nearest outside (kind `card`).
- **The Long One** (`shared/scroll.ts`): a `Carrier` nobody can get into by asking. How much of it is out and what it is doing are one number (`gaugeOf`), and `along` turns that into a place on `WAY`; `tests/scroll.test.ts` walks all of it, so move `WAY` when the street changes. The kind is in `FAR_KINDS`: the paper is longer than anybody can see, and whoever stands at the house still has to hear where the roll is. Whoever is within `BITE` of the roll when it comes back is in it, residents by `lift`. Once a campus day, from `AIRING`, it goes by itself if anybody is near.
- **The mystery** (`shared/novel.ts`): the server sends one seed, and `caseOf` gives the truth and what each of them will say, the same on both sides. Exactly one has both the weapon and the hour right. Living players are suspects only when there are two of them, because nobody can point at themselves. The four guests are people who do not live here, for the same reason as at the shrine. How dark it is, is `mood.gloom`.

## The Garden of the Sun

Yuuka has a post on the path, and `OnLoan` lends her out like Reimu, at her own pace.

- **She does not run** (`shared/stroll.ts`): the server looks at every player's tile, so nobody has to say that they have stepped on anything. Whoever did goes into `guilty`, and she sees to them in that order: straight at them, through everything, at `PACE`, by `OnLoan.move`. The petal is only who is in that list. Behind a door she waits for `DOOR_MS`, which is why `left` keeps the first one. What happens at the end depends on `still` and which way they face, and the README says no more about it than that nobody has tried. Whoever is planted is `inside` a mound, and she waters them herself every `CAN_MS`, so nobody is ever stuck. Flowers from seeds count (`crush`).
- **The parasol** (`shared/parasol.ts`): a shot is announced `WIND_MS` before it goes off, and that is what makes two at once possible. The landing of whoever holds it is in `list`, 64 added to each so that it is never negative. Players throw themselves; residents are lifted, thrown and dropped at once.
- **The Prismrivers** (`shared/band.ts`): every instrument has a loudness that notes raise and time lowers, and `tuneOf` turns the three into what the audience does. All of that happens in the browser, from one number four times a second. A seat with nobody in it is played by its ghost, a little quieter than the living, except every other `SOLO_MS`. `scripts/draw_prismriver.py` draws them.
- **Seeds** (`shared/seeds.ts`): `bumped` is called wherever `Slips.nudge` is. Not more than `FIELD_MOST` flowers at once, and never where somebody stands.

## The Middle of the North

A hall with one thing to do in it needs only a `Rite`: `OneRite` (`shared/onerite.ts`) is the rest. A room that wants the keys for something else says `deaf`, and moves its player with `host.drift`.

- **Whatever is printed is true** (`shared/lead.ts`): seven names and five verbs, so 245 sentences, and none of them is written down anywhere. The server knows where the words are and whether it `reads`; what it means is `cast` and `paint` in `client/lead.ts`, for everybody or everything that takes part, whether they are a player, a resident, or were not there before. The words are kicked across the room afterwards, so the next one starts from somewhere else.
- **The lower half** (`shared/halves.ts`): every torso has the legs of the next one in the list, and each browser moves its own player by what the owner of those legs has asked for (`Want`). Nobody has theirs back before they have been `off` the gap. Alone, `loose` is a pair of legs that the server walks about, away from their owner.
- **From the roof** (`shared/shout.ts`): one referee and two names for its news: `shout` for the campus, `ahem` for the roof, because a room and the campus do not hear each other. If nobody asks, somebody passing does. Where the letters come down is worked out in the browser (`shout_art.ts`), and so is who was under one.
- **Late for ninth period** (`shared/late.ts`): `steps` is the whole secret: where the keys take one, by the way of the day. All four ways come round before any of them does twice. For `Still` the desk does the walking. Koishi gives a hint after a while. Shift+X is to pinch oneself.
- **A ladle** (`shared/flood.ts`): one of the large things, so it waits for the others and they for it. The water is a `Floor` like the trails. While it is `high`, the lake can be stood on, here and on the server. `TUGS` is for one person with patience; more people are faster, and Murasa only ever sees to whoever pulled last.

## The Village and the Last Quiet Rooms

Three `Outing`s, and five halls with a `OneRite` each.

- **The one that got away** (`shared/fish.ts`): everything in the tub swims on the server, in half tubs (-1 to 1), and is told every `TOLD_MS`; the browser smooths it. A person counts before a goldfish when both are under the hoop. With nobody at a hoop it is a paw (`PAW`), which hangs for `AIM_MS` before it comes down: that is when to dart. Whoever is in a bag is `adrift` beside the holder, and comes out where the bag has got to.
- **The drum that would not stop** (`shared/bon.ts`): a place in the ring is a number, and `place(i, beats)` is where that is, so one beat moves everybody and nothing else is sent. After `LEARNT` beats it goes on by itself, `KEEN` times quicker each time, until it is hit `LOST` times between two beats or is faster than `FAST`. The `while` in `tick` is for beats shorter than a tick.
- **Leapfrog** (`shared/vault.ts`): the runner runs by the server clock. The last two pads and the top speed belong together: `tests/village.test.ts` runs nine times in a row and has to get over all of them. A press that comes a moment before one is down counts (`EAGER_MS`). The lane is where it is because roofs hide what is behind them, in 3D more than in 2D.
- **Everything is where it belongs** (`shared/heap.ts`): `lean` is a function of the server clock and of how much is gone, so what one sees is what is judged. Whoever is under it digs, and somebody outside digs twice as fast.
- **Dark hot pot** (`shared/pot.ts`): what somebody holds is whispered to them alone, and `Put` and `Bite` say who and never what, so nobody can read it off the wire before the light. Two dishes work at the same time (`full` is a list for each person). The dark is `mood.gloom`, which the hall draws; it belongs to the Hieda hall as well.
- **For sale** (`shared/price.ts`): the owned one is moved by their own browser, towards whoever has them (`drift`). Marisa is not a resident when she carries somebody off: she is `loot(t)`, on both sides. Whoever adds a playable character adds their use to `USES` in `client/price_lines.ts`; a test asks for it.
- **Exactly as strong as they always are** (`shared/claw.ts`): how far it gets is decided when it closes, and sent with it; `carried` is the way from there. Every fourth try holds. If somebody stands in the box and nobody is at the buttons, it is started by id 0. Shift+X takes the soft ones off one's head.
- **A sneeze** (`shared/choo.ts`): `held` makes it larger and makes it come faster, and past `FULL` there is no holding it, so it always comes. The sneezer is thrown the other way by their own browser, and so is everybody the server names. That can be out of the door, and is meant to be.

## University Life

- The roll call (`rollcall.ts`) and the leaflets (`freshers.ts`) are functions of the server clock. The server judges the roll call, with 0.4 s for the post; each browser decides what has hit its own face and only tells the others how many (`leaf`).
- The group project runs on the server (`GroupProject.drive`), which averages four levers and sends a pose every 120 ms. Riders use the ordinary hitch, to `ENGINE_ID`, so R lets go; `Riding.carriage` places them. Residents pull at `SENSE`, less than a player, and at full strength when they have an idea. Left alone it is late about every other time; `tests/university.test.ts` drives it.
- A swapped body is a look, not a change of player: `ToyBox.skinOf` is asked by both renderers and by `host.mySkin()`, so signatures follow the body. The name stays. The borrowing race counts the body, too.

## Things One Gets Into

- The coat is an inverted pendulum (`CoatWalk`): the legs step under it, the others lean, and it sways by itself. Marching straight always falls and stepping the way it tips always arrives; `tests/five_toys.test.ts` holds both to it, so run it after touching the constants.
- A head that is off (`heads.ts`) and a person who is round (`puffball.ts`) are states kept by the server. The body still walks with its own browser; `Outing.gaze` says where the camera looks instead. Whoever holds a string only lends their position, and the browser of the round person follows it. The wind moves only that person, and only over ground the server allows.

## A Map That Will Not Hold Still

- A house that walks (`shared/legs.ts`) is a carrier that nobody has to be in. `Whereabouts` (`houses.ts`) says where each house is; the server and every browser keep one and change the ground by it (`grid.cover`). `maySit` is asked before it sits: open ground, no road, door, stop, post or other toy, not the village (Keine eats that), and whoever stands beside it can still walk round. `moveDoor` in `interiors.ts` moves the way in, in browsers only; the server asks `legs.places.door`. With nobody on the campus everything goes home. There are two; another one is one line in `HOUSES`, if its plot is five by two. It knows the places of other toys only from `KEEP`, and those of a season from `taken` in `campus_games.ts`.
- **Trails** (`shared/trails.ts`): the server counts players' steps on every tile, halves the count every two real days, and tells one of eight levels per tile. It does not know what is grass; `client/trails.ts` does, and paints only there. `TownGrid.wear` makes `findPath` prefer worn tiles, so residents take to a path and keep to it, but only players wear the ground. The counts are kept in `localStorage` (`rtu.trails`) in solo play, in `TRAILS_FILE` on a server (channel 1 only, off if not set) and in the storage of the Durable Object; `remember` and `recall` are the two ends of that.
- **The crack** (`shared/quake.ts`): `crackOf` makes the same line on both sides from a place, a heading and a seed, and it runs at `RUN` tiles a second from `at`, so nothing is sent while it runs. Only the server says who is stuck. Whoever cannot fall in just then (carried, indoors) answers `Quake.Free`. Everybody is out after half a minute, or when it shuts. Tenshi comes twice a campus day (`visits`); for a look at her, `?solo=1&time=09:51`.
- **The table** (`shared/tenchi.ts`): `host.tip(on)` turns the canvases by 180 degrees with CSS and mirrors what is pressed on them (`CampusRendererHost.under`); the world, the keys and everything above the canvas (HUD, notices) stay as they are, which is why the arrow keys seem to have turned over too. So whoever hangs is drawn with `rot` = pi. The browser decides whether its own player holds on or falls; the server keeps the list, lifts a few residents and puts every one of them down again (`rain`, also in `emptied`). Never together with another large thing (`quiet`), and never over the New Year.
- **The ferry** (`shared/ferry.ts`): a crossing is a number of strokes, and `widthOf` makes that number from what the worst passenger has on their conscience. The browser counts that itself from today's diary (`diary.ts`) with the table `SINS` in `client/ferry.ts`; only the sum is sent, and what floats past is seen by nobody else. Whoever adds a `Deed` may add it there. `Outing.afloat` makes `host.carried()` true, so nothing else takes hold of a passenger.
- **Satori** (`shared/satori.ts`) **must stay opt-in.** `client/satori.ts` listens to the chat box only between `Mind.Open` and `Mind.Shut`, and only to what is deleted; the server refuses a thought from anybody who has not said yes, and forgets the yes when they go further than `READS`, indoors or away. Nothing is stored or logged on either side. `thoughtOf` strips control and format characters. If you change what is read, change what she says in `ask()` first.
- **Sumireko** (`shared/dream.ts`) comes at `naps`. The server knows only which story it is and when it began; the words are in `client/dream.ts`, and a test checks that each line fits its time. Whatever is loud calls `dreamer.noise`: chat (`loud`), signatures, fireworks, horns, rides close by.

## The Terminal

- The terminal (`client/tty/`) is a toy from end to end: files are objects in memory, programs are functions (`tools.ts`, `programs.ts`, `screens.ts`, `turn.ts`, `wrapped.ts`), and nothing typed is evaluated. Nothing typed is sent either, but for `wall`, which says it out loud as ordinary chat (`Campus.hail`). What it asks of the server goes through `window.ts`, as toy events: `tty` (`shared/tty.ts`), `hand`, `panic` and `quake`. What it may do to the campus on its own screen is the `Campus` interface, filled in by `window.ts`. A new command is an entry in `programs.ts` and is in `/bin` by itself. Some of it is untidy on purpose, and `tests/tty.test.ts` keeps it so: please do not "fix" the permissions, and do not write down here what they lead to.
- One `Pane` (`tty/pane.ts`) is a glass, a line to type in and a `Shell`; `window.ts` is the box round them and what they may do to the campus. `mux.ts` cuts the box into panes: `tree.ts` says where each is (pure, tested), panes lie absolutely in one element and are never moved in the document, so they keep their focus and go on running when nobody is attached. Keys go to `Mux.takes` first and to the pane after it. A program that wants the whole glass (`screens.ts`) asks for keys one at a time with `io.read` and `io.key`, inside `whole()`, which gives the line back however it ends; the names it passes are the buttons under the glass on a phone. Some things in there are only there on some days of the year (`campus.yule()`; `?date=12-25`): do not list them either.
- What a terminal does to people is asked of `Hands` (`shared/hands.ts`), which answers every order (`Hand.Answer`, to whoever asked and nobody else), so a program must `await` it and say what came back. Residents are named by their look (`byLook`), because a browser does not know the number of somebody out of sight. `CampusField.fetch` has a resident out of a hall, both sides of the door in one call as in `updatePresence`, never with a visitor in there, and `truants` keeps the timetable off them for 70 seconds. Players are only told, and move themselves; after that they are left in peace for nine seconds (residents for one and a half), except by themselves. `Outing.adrift` says where somebody is while they are carried, for their name and whatever they hold.
- **What the terminal sees of a toy:** an `Outing` may have `unit` (it is going on: a line in `incidentctl` and `dmesg`) and `ails` (what is the matter with somebody: `ps`, `/proc`, `lsof`, `strace`). Give the next one both and the terminal knows it.

## The Inside of a Computer, Out on the Grass

- **Ran's slips** (`shared/slips.ts`): a slip is `when | act << 3 | generation << 6 | slant << 11` and nothing else goes over the wire. `notice(when, x, y, id)` is how the campus tells it that something happened; room.ts calls it for chat, horns, spells and signatures, and `nudge` for what happens to one person. Whatever a slip makes somebody do is noticed in the same way, which is all there is to a chain. Limits: 1.2 s for each slip, a token bucket of 8 a second for the campus, `COPIES` of one slip or `MOST` altogether before `call()` sends for Ran (if she is not to be had, only her sleeves come). The server moves residents (`lift`/`carry`/`drop`; those with a post are walked home); a browser moves its own player with `host.tug`, and says itself when it has been in the lake. Buses hoot when they pull out: `Hooting` works that out from the clock on both sides. Marisa and Aya are drawn on their roofs, so they have no back (`NO_BACK`). The client exports `slipsOn()` (0 is us), the words are `WHENS` and `DOS`.
- **Cirno's sled** (`shared/sled.ts`): a row of eight and a jizo, and the ninth takes the place of the jizo. `HOMES` in `sled_way.ts` says where each character (and each of Mamizou's leaves) belongs; the server finds the way and sends its corners, and both sides get everything else from `Way`, `gone` and the server clock, so nothing is sent during a ride. Keep `pace` under 15 tiles a second, or the server stops believing the passengers. A new building or playable character wants a line in `HOMES`; the test goes everywhere. Sitters hold on through `SLED_ID` (`carrier.ts`). After a wrong trip somebody sits in front of the jizo for some minutes; there is a way round her, and the test knows it.
- **Orin** (`shared/sweep.ts`): hands are pairs of ids, and the post is number 0. `reached` walks them from the post, and is the whole rule: friends who only have each other are not reached, and Koishi (`hollow`) passes nothing on. The server works it out once, at the whistle, and sends one list (`Sweep.Whistle`): who is kept and how many hands along, then who is not and where they will land. Everything after that is `schedule` on the server clock, so every screen freezes, lights and sweeps in the same moment. During the call residents are carried and pull at each other's arms (`walk`); players walk on their own feet, and an arm longer than `TEAR` comes off. Only somebody who has taken a hand, or has been in the ring for `JOINED_SEC`, is collected. She never comes during another large thing (`quiet`), a long night or a stopped clock (`collects`), or while somebody is in the kotatsu next to her post. She comes by herself twice a day (`rounds`), and only for somebody who is as good as at the post: she takes up to nine residents, and other toys need them. The ring keeps clear of where people arrive. For a look, `?solo=1&time=09:10` and the whistle.
- **After you** (`shared/after.ts`): a resident mirrors each step after `REACT_MS`, and after `KNOWS` steps goes by your rhythm (`beat`) and not by your feet, so whoever breaks it has `GAP_MS` to slip past. Holding back, Shift+X, `PATIENCE` shoves from behind or `DANCE_SEC` end it in any case. The plank is a picture over water and nobody ever stands on it: whoever is on it is drawn by the toy, and moved to the bank afterwards.
- **Yukari's house** (`shared/mats.ts`): the server knows where each of the twelve mats is and who stands where; browsers draw. `Fetch` says how long Ran will be, `Here` that it lies. Nobody is moved: whoever is on no mat is told `Fall`, and their own browser holds their feet until `Here`. She lays as many rooms ahead as somebody has gone straight on, three at most, takes up the one stood on least lately, and never one with a person or Chen on it. Where people come in there is always a floor. Rooms and their furniture come from `scripts/build_lost.py`; `THINGS` has to agree with it, and a test says so.
- **The red knife** (`shared/knife.ts`): a resident is held by `lift`, and a player holds their own feet when told to. Knives never stand near `posts()`. `Backdoor` moves residents through one point by `lift`, `place` and `drop`; the wearer's own browser is told and says nothing.
- **The carpet** (`shared/carpet.ts`): `Habits` is a two-bit counter for every way into every block, for everybody, kept by the server and, the same, by every browser. The first right guess is made before the corner, which is the whole joke; a wrong one is rolled up again.
- **Crows** (`shared/crows.ts`): the order is drawn on arrival, and sorting is by neighbours only (`swap`), so it takes as many presses as there are pairs the wrong way round. **Tea** (`shared/teatime.ts`): `THINGS` is the graph, `lacks` the first thing missing. With no residents to spare Rinnosuke has it all in his sleeves.
- **Yukari oversleeps** (`shared/panic.ts`): every campus morning from the second on, at `stopsAt(day)`, if somebody is about and nothing else is going on; never over the New Year. `Oversleeping` lifts every free resident, so nobody walks; browsers stop buses and critters themselves (`ToyHost.halt`). Parts are started in the order of `Part`, each by `NEEDED` hands at its own place; too early is `Panic.Early` and starts nothing. With nobody to do it, it wakes by itself after a while. `z` in the client is gravity, `floor` is the ground that is missing.

## By the Calendar

- `shared/season.ts` says which days of the real calendar are special (`?date=12-31` in solo play). `TownRoomEngine.season` is `None` unless the host sets it, so tests do not depend on the day they run. Over the New Year `hushNights` keeps Imperishable Night away; `Vigil` in `shared/bell.ts` counts the strokes, and residents walk up as ringers (`callRingers`).
- `shared/yule.ts` (24 to 26 December, **by UTC**: `seasonAt` treats Christmas apart from the other feasts, which go by the local date). Anybody may shake the globe, one shake every 24 s for the whole campus; if nobody does, somebody outside does it (id 0, Yukari) 50 s after the first student arrives and then every seven minutes. The server only says who, when and which way. `yule_sky.ts` draws hands and face on one DOM canvas over both renderers and turns `#game`, `#game-3d` and the 3D HUD with a CSS animation (none under reduced motion); notices are hushed until the face has been seen. The sleigh and the falling parcels are functions of the clock (`sleighAt`, `dropSec`); the server keeps one bit for each parcel opened that night. What is in the globe is this screen, copied in a microtask after the frame about nine times a second, and only within 16 tiles. A `SpriteRef` whose canvas is drawn again raises `rev`, or 3D keeps showing the first picture. Things hung on a prop stand 0.1 of a tile before it, because props are sorted two pixels lower than solids.
- `shared/setsubun.ts`: Suika is moved by the server like a carrier, but nobody is in her. She is no resident and no entity. The eight small ones are a function of a seed and the clock (`impAt`); the server only decides who caught which. The day comes from `season.ts` (`?date=2-3` in solo play).

## The Turn of the Year

Each night of it runs in this order: noodles, the rope, midnight, the bell, the sun, the ship. The other four are there all day.

- **The turn of the year** (`shared/newyear.ts`): there are two midnights. The campus has one every sixteen minutes, and its night runs in order: noodles until 24:00, the tug-of-war, the hundred and eighth stroke, the sun, the ship. `Eve` (on `CampusGames`) carries what one part has to know about the one before: `struck`, `risen`; a night goes from noon to noon (`nightOf`), also for a tab that was asleep. `quiet` in `campus_games.ts` says which of the big things wait for which. The other midnight is the real one, by the clock of whoever is looking: `turnOfYear()`, `newYearIs()`, `feastDay()`. `Season.YearEnd` is the 30th, on which only the slow things are out; `festive()` is both. To see the real one alone, `?solo=1&date=12-31&midnight=60`; with several players, run the server and the pages with a shifted `Date`.
- **Not on Earth** (`shared/leap.ts`, `client/leap.ts`): each browser jumps by its own clock, and tells the server only that it is still up there. A browser says `Leap.Call` when its midnight is less than two minutes away; `Leaps.busy` then keeps whole-campus events away (it is in the `quiet` list), and a few residents come over.
- **Last year's you** (`shared/past.ts`, `client/past.ts`): kept in `localStorage` under `rtu.past`, the ten seconds as a `Letter` (`keepsake.ts`). The server only passes on where they stand, and who has their sleeve. `client/bygone.ts` draws anybody in the colours of an old photograph.
- **Two digits** (`shared/digits.ts`): an age is a number under a hundred, a mouthful adds eleven, and the server keeps the list. Nothing is drawn over people. `client/digits_art.ts` paints a new character sheet for every look at every age, `clothe` puts it into the `SpriteBank` under a name of its own (`characters/marisa.png#7`), and `Outing.guise` says who wears one, so both renderers, buses and rides use it without being told. The face is found by its colour; a look without one (Yukari's) gets the usual place. `Outing.gait` is how fast we walk. The beard is a chain of twelve links in each browser, and whoever's own foot is on it says so (`Digit.Yank`). A baby in somebody's arms is moved by its own browser if it is a player, and by the server if not.
- **The three-day monk** (`shared/daruma.ts`): a promise is a number into the list in `client/daruma_lines.ts` (`vowOf` a deed, `sashOf` a number), so nothing anybody typed is ever sent. It lives in `rtu.vow` with the year it was made for, and `declare()` tells the server again after a reload. `noted()` in `client/diary.ts` keeps the last deed and tells whoever `overhear`s; talking, bumping, showing off and standing about are watched by `DarumaView.habits`. The dolls are painted dot by dot for any size, turn and mood (`daruma_art.ts`), and each browser rolls them for itself. New ones go at the END of the list. Marisa is borrowed from her post and walked home; her doll is never solid and turns to glass over whoever is behind it. On the third day the second eye is painted by hand and goes on the stamp card (`rtu.kept`); from `LAKE_AT` the broken ones follow `LAKE_WAY` by the clock, without a message.
- **First in line** (`shared/queue.ts`): the server has the order and nothing else; `placeOf(i)` is where number `i` stands, residents are carried there and a player is tugged there by their own client. A shove is one event with a time on it, and every screen lets it run up the line by itself (`STEP_SEC` from back to back); the server only waits until it arrives. `power` is the number of backs behind it, all shoves that arrive within `TEETER_SEC` added up, and `fate` turns it into what becomes of the first in line. While there is somebody in the box the line keeps one place away from it (`gap`, on both sides), or they stand in front of the best picture. Players land at (-25,-23), which is on the path: nobody is in line who has not `walked` there. Reimu is drawn by the client while she shakes somebody; the resident goes on sweeping behind it, hidden.
- **The kotatsu** (`shared/kotatsu.ts`): a `Carrier` in `Season.YearEnd` and `Season.NewYear`, from its own id (`KOTATSU_ID`), and it runs whenever a player is near its place, so that there is always somebody in it. `REGULARS` are fetched only if nobody is with them, and go back to their posts (`back`) when it stops, or when somebody comes to see them there. Everything a browser has to know is one number in the pose (`pack`): which way round, where the bowl is, how much is peeled, and whether the seventh pair of feet is there. Slots are fixed to the table and turn with it; slot 6 is hers. `council` counts who leans where, `pace` is what two are worth. The same way tapped five times is a struggle (`wriggle`), held it is a lean. The dream has four stages on the server clock (asked, answered, `GAP_AT`, `LAND_AT`); the landing is told at both ends, every browser takes its own player there with `elsewhere`, and until they have had time to arrive nobody is counted as lost. `PLACES` are where it can come out, each with its bowls; `fits` keeps it off posts, walls and the fog, and on a road it hurries. Empty, it walks home, or falls through once more if there is no way. Orin does not come while somebody has their legs in it near her post (`about`).
- **One noodle** (`shared/noodle.ts`): a strand is a list of points with an end at either side, and `follow` keeps it on both sides of the wire from where people walk: a new point every `GAP` tiles for whoever walks, and off with the points they pass while they eat. A player who slurps is pulled by their own client from point to point (`host.tug`), a resident is carried along by `eat` on the server; `Noodle.Lies` sends the whole list every two seconds, in case somebody has seen it differently. Two players are always put on the same one, even if Yuyuko has to get up again for it, as long as she has not begun. She begins after seven seconds, or as soon as one slurps, and `appetite` gets faster than anybody can walk. The curls are a displacement that depends on the place and not on the distance along it, or the whole noodle would wriggle whenever an end moves. After any end of it the client swallows `X` for a moment ("Full"): people slurp with all their might, and the same key is Master Spark. Seija does not turn the campus over in the New Year season, it would be in the middle of dinner; Tenshi may still shake it, and then the pot is put away until she has gone. `hushNights` is also called by the client (`outings.ts`): on a server it had only been told to the room, and the fake moon took the village away on screen.
- **The rope at New Year** (`shared/tug.ts`): once a campus night, from half a minute before midnight, in `Season.NewYear` only. The rope is one number (`p`, tiles to the north) and a speed, sent on every shove and slid in between by `slide` on both sides. Each row shouts on its own clock (`shoutAt`, half a beat apart); a browser sends how far off the shout it was, and `worth` makes of it what it is worth. Rubber: before `EARLY` whoever leads gets less out of it, after `LATE` more, so that it takes 15 to 35 seconds. `night` hashes a small lead for one of them; that is why pulling in time matters. Residents with a post (`KEEPERS`, Cirno first) are set back on it by `back`. `kept` is the only thing left over: Saki has won, there is a sign, and `greet` says so until the next midnight. Houses do not sit down on `LANE` in the season. The place was not a matter of taste: nowhere else on the map is there water with seven open tiles on both banks and no road. For a look, `?solo=1&date=12-31&time=23:15`.
- **The sun** (`shared/sunball.ts`, New Year's morning): the server rolls it and works out who leans on it and who is in front; players only ever walk, and are held against it or shoved aside by their own browser (`pulls` and `host.tug`). `Lie` is the campus as a ball three tiles across sees it: which tiles it fits on, and how far each is from the vent (`geyserAt`), with a detour round the back of buildings, where nobody would see it. It starts when `eve.struck` is set (at `BELL_BY` if nobody counted), sets `eve.risen`, and is up by `SUN_BY` whatever happens: untouched for `PATIENCE`, Okuu wakes up and does it herself. The day round it is `host.daylight(at)`, one `Daylight` in `client/weather.ts`: 2D cuts a hole in the night, 3D borrows a point light. The sunrise itself is the client's `host.sky`, given back when the ordinary morning has caught up. `client/solar.ts` paints the ball. A tan is a derived sheet (`#tan` in `client/sprites.ts`), as the other derived sheets are.
- **The treasure ship** (`shared/takarabune.ts`): where she is, how high and how full of sky all follow from the server clock and two numbers, `at` and `sink` (`shipAt`, `skyIn`), so nothing is sent while she sails. A ladle and a friend overboard move `sink`, up to `EXTRA_MOST` and never past `SHIP_BY`. Whoever is aboard holds on to `SHIP_ID`, a carrier like the sled, and really is where the ship's shadow is. `Ship.Down` is the only way off: the server picks free tiles, the browser of whoever falls puts them there at once (`thrown`, `elsewhere`) and draws the four seconds in between; `hold.left` turns every other way of letting go into the same thing. She counts as `busy` from the moment the sun is up, so that nothing else for the whole campus starts in between, and she does not put out after `LATEST`. In the browser the ship is one picture, painted every frame by `Portrait` in `client/takarabune_art.ts` with everybody in it (leaning, flooding and going under are one transform and one clip), and drawn as one board, which is why boards now also upload a canvas whose `rev` has changed.

## Links

- **Links** (`client/link.ts`, `takeLink` in `main.ts`): `#thesis=`, `#lap=`, `#crane=`, `#jar=`. Everything is after the `#`, so no server ever sees it, and a refresh returns to campus. `shared/keepsake.ts` refuses what is too long, too far or mangled. A lap is ridden again through `Lap` (`splitsOf`) before anybody is asked to beat it; that keeps out nonsense, not a determined liar.
- Whoever comes out of a link is only drawn, by `ToyBox.shade` (pictures in `client/shade.ts`). They are not an entity, nobody else sees them, and they walk through walls. A letter records positions five times a second, chat lines and signatures; playing a signature goes through the same code as somebody else's, with an id nobody has (`GUEST`).

---

## Which File Is What

Only the files of single toys; the rest is in section 2 of [`HANDOFF.md`](../HANDOFF.md).

**Rules (`src/shared/`)**

- `lost.ts`, `grove.ts`, `moon.ts`, `imperishable.ts`: The bamboo, the corridor, the moon, Imperishable Night
- `whip.ts`, `somen.ts`, `treasures.ts`, `wani.ts`, `courage.ts`: Rules of the outings (see `client/outings.ts`)
- `nether.ts`, `spring.ts`: The stairs and Hakugyokurou; the day spring was taken
- `household.ts`: Eientei's referee: hands everything to hares / cloth / pillows / wraps / keeps (.ts)
- `mansion.ts`: The mansion's referee: hands everything to fold / dinner / mirror and, in the library, letters / paper / trolley, and, for the sisters, fate / nobody / bats, and upstairs orb / waltz (.ts). `maids.ts` is a clock, `qi.ts` is outdoors
- `stilts.ts`, `ants.ts`, `smells.ts`, `rhizome.ts`: The habits of the forest: rules (client modules of the same names)
- `eaten.ts`, `village.ts`, `hakutaku.ts`: Keine: what she eats, the village she hides, the full moon (client modules of the same names)
- `duo.ts`, `brink.ts`, `clonk.ts`, `instant.ts`, `needle.ts`: The night itself: two as one, the moment before, the false moon, a borrowed instant, the clock (client modules of the same names)
- `borrow.ts`, `rollcall.ts`, `cheer.ts`, `project.ts`, `bodies.ts`, `freshers.ts`: One set of rules each (client modules of the same names)
- `sunball.ts`: New Year's morning: the sun, and who is under it
- `takarabune.ts`: The treasure ship: her course, her crew, and how long she stays up
- `heads.ts`, `puffball.ts`: Heads that come off; people on strings
- `houses.ts`, `legs.ts`: Which houses do not stay put and where they are now; how one walks, and where it may sit
- `hands.ts`: What a terminal may do to people: haul, pipe, signal, fork, train; who is left in peace
- `trails.ts`, `quake.ts`: Grass that people wear down, and how it grows back; Tenshi, her crack, and who is in it
- `ferry.ts`, `satori.ts`, `dream.ts`: Komachi and how wide the river is; who may be read, and by whom; Sumireko, and what is loud
- `tenchi.ts`: Seija's table: who holds on, who has fallen, and when it rains them
- `slips.ts`: Ran's slips: what sets one off, what it does, who notices, and when she has had enough
- `sled.ts`, `sled_way.ts`: Cirno's sled: who sits where and what follows from it; where everybody belongs, and the way there over the lake
- `panic.ts`: The morning nobody woke Yukari: what stops, and in which order it starts again
- `knife.ts`, `backdoor.ts`: A breakpoint in the road; a door in somebody's back
- `carpet.ts`, `crows.ts`, `teatime.ts`: What Remilia expects of a corner; five slices in any order; what a cup of tea depends on
- `mats.ts`: Yukari's house: a hundred rooms, twelve mats, and which of them Ran takes up next
- `digits.ts`: New Year mochi: who has had how many, who is carried, who comes running
- `daruma.ts`: Promises: who has made which, how often it was broken, and Marisa's, for forty seconds
- `queue.ts`: New Year: the queue at the donation box, and how far the first of it goes
- `noodle.ts`: New Year's Eve: one noodle, along the path of whoever has the end, and what is on the other one
- `tug.ts`: New Year: the rope across the pond, who holds it, and whose year it is
- `kotatsu.ts`: New Year: who sits where, which way it goes, the mandarins, and who is asleep under it
- `sweep.ts`, `after.ts`: Orin: who holds whose hand, and who gets to stay; two people on one plank
- `newyear.ts`, `leap.ts`, `past.ts`: When the year turns, for whom, and what comes after what; who is not on Earth; who was left behind
- `yule.ts`: Christmas: the globe, the sleigh's timetable, who opened what
- `setsubun.ts`: Beans, Suika, and eight of her
- `lure.ts`, `hunch.ts`, `aloof.ts`, `onloan.ts`: Reimu out of doors: after a coin, after everybody, after nothing; and who has her
- `oldhall.ts`: What the three old halls with toys have in common
- `shrine.ts`: The shrine's referee: hands everything to prayer / roof / kami / dishes (.ts)
- `bookshop.ts`, `terakoya.ts`: Suzunaan's: print (.ts); the Hieda hall's: karuta / novel (.ts)
- `onerite.ts`, `lead.ts`, `halves.ts`, `late.ts`: A hall with one thing in it; the press; the gap that shuts early; ninth period
- `shout.ts`, `flood.ts`: From the roof; what Murasa does with a ladle
- `fish.ts`, `bon.ts`, `vault.ts`: The goldfish tub, the drum and its ring, five frogs
- `heap.ts`, `pot.ts`, `price.ts`, `claw.ts`, `choo.ts`: One each for the lab, the izakaya, Kourindou, the workshop and the library
- `stroll.ts`, `parasol.ts`, `band.ts`, `seeds.ts`: Yuuka on foot; her parasols; the Prismrivers; two cheeks
- `tale.ts`, `ink.ts`, `scroll.ts`: What comes out of those two: the narrator, wet faces, and the Long One

**Pictures, sounds and keys (`src/client/`)**

- `grove.ts`, `canopy.ts`, `trial.ts`, `moonwalk.ts`, `imperishable.ts`: Bamboo, Eientei and the long night (lazy)
- `hare_row.ts`, `accidents.ts`, `ward.ts`, `again.ts`, `floors.ts`, `pillow_fight.ts`: Eientei, thing by thing
- `fold.ts`, `dinner.ts`, `mirror.ts`, `maids.ts`, `qi.ts`, `letters.ts`, `paper.ts`, `trolley.ts`, `fate.ts`, `nobody.ts`, `bats.ts`, `orb.ts`, `waltz.ts`: The mansion: the same names as their rules in `shared/`
- `banister.ts`, `over.ts`, `waltz_band.ts`: The mansion, client only: the banister, the flight over the lake, the orchestra
- `legs.ts`, `report.ts`: The walking house; what others see of a terminal, and what `sudo` leads to
- `hands.ts`: The glove, the bamboo, the nap, Suika and the train, as everybody sees them
- `trails.ts`, `quake.ts`: Bare earth, and what walks along it at night; Tenshi, the crack, necks
- `ferry.ts`, `satori.ts`, `dream.ts`: The boat and what floats past it; thoughts; six stories, cut off in the middle of a w
- `tenchi.ts`, `tenchi_sky.ts`: Hanging, swinging and falling; and the sky, a canvas of its own over the map
- `slips.ts`, `slip_desk.ts`, `slip_art.ts`, `slip_sound.ts`: Paper on backs; the table; what is brushed on it, and people bowing; bells and sneezes
- `sled.ts`, `sled_art.ts`, `sled_lines.ts`, `sled_sfx.ts`: The row, the jizo, the ice and the heap at the end; planks and snowmen; who says what; knocks and a cork
- `panic.ts`, `knife.ts`, `backdoor.ts`, `carpet.ts`, `crows.ts`, `teatime.ts`: The client half of each
- `mayohiga.ts`, `loosemat.ts`: Ran, Chen, Yukari and the way down; the mat on the grass
- `digits.ts`, `digits_art.ts`, `digits_lines.ts`, `digits_sfx.ts`: Wheels and beards; every look at every age; what they say; what one hears
- `daruma.ts`, `daruma_art.ts`, `daruma_lines.ts`: What rolls after us and hits us; a round thing with a face, any size; what there is to give up
- `queue.ts`: Shoves, legs in a donation box, Reimu with somebody by the ankles
- `noodle.ts`: The pot, the noodle and its curls, being reeled in, foreheads, Yuyuko with her mouth full
- `slurps.ts`: What a noodle sounds like
- `tale.ts`, `tale_lines.ts`: The page over somebody's head, and what is on it; the film ends in a circle
- `press.ts`, `print_art.ts`, `ink.ts`: The tubs and the big sheet; how a person becomes four plates; who is yellow, and where they have been
- `karuta.ts`, `karuta_art.ts`, `karuta_lines.ts`, `card.ts`: Dives and the pointer; a card; ninety lines; the one that got out
- `scroll.ts`, `scroll_art.ts`: The roll and the feet in it; the procession, with Akyuu's notes
- `lead.ts`, `halves.ts`, `late.ts`, `rooftop.ts`, `shout.ts`, `shout_art.ts`, `shout_lines.ts`, `flood.ts`: The middle of the north
- `fish.ts`, `bon.ts`, `vault.ts`, `heap.ts`, `pot.ts`, `price.ts`, `price_lines.ts`, `claw.ts`, `choo.ts`: The village and the last quiet rooms: the same names as their rules, and what everybody is for
- `pic.ts`: Pictures with letters in them
- `stroll.ts`, `parasol.ts`, `band.ts`, `seeds.ts`, `garden_art.ts`: The same names as their rules, and the flowers they share
- `novel.ts`, `novel_lines.ts`: The lamp, the chalk, the cliff; why, with what, and when
- `tug.ts`: Both rows, the rope in straw, what is left of the numerals
- `kotatsu.ts`: A quilt, heads round the edge of it, two feet in socks, and the way down
- `sweep.ts`, `after.ts`, `tones.ts`: Arms, the flame, the barrow; the plank and Parsee; single notes for both
- `tty`: The terminal (lazy): `campus` (what it knows of the campus and may do to it), syntax, shell, files, tools, programs, screens (whole-glass programs), wrapped, world (what is on the disk), say (colours), turn (days of the year), pids, pane, tree and mux (`tmux`), window
- `leap.ts`, `past.ts`, `bygone.ts`: Midnight, whoever was left behind in it, and the colour they are
- `yule.ts`, `yule_sky.ts`, `sunrise.ts`: Christmas, and what covers the whole screen
- `sunball.ts`, `solar.ts`: New Year's morning; the sun from close by
- `takarabune.ts`, `takarabune_art.ts`: The treasure ship, and the one picture of her with everybody in it
- `crane.ts`: The letter by paper crane
- `duo.ts`, `brink.ts`, `clonk.ts`, `instant.ts`, `needle.ts`: The night itself
- `lure.ts`, `hunch.ts`, `aloof.ts`, `thatch.ts`: Reimu out of doors, and what has been done to her roof
- `prayer.ts`, `roof.ts`, `kami.ts`, `dishes.ts`: The hall of the shrine: the same names as their rules in `shared/`
- `sins.ts`: What there is to have on one's conscience, for the ferry and for a hunch
- `stilts.ts`, `ants.ts`, `smells.ts`, `rhizome.ts`: The habits of the forest
- `eaten.ts`, `village.ts`, `hakutaku.ts`: Keine
- `borrow.ts`, `rollcall.ts`, `cheer.ts`, `project.ts`, `bodies.ts`, `freshers.ts`: University life
- `coat.ts`, `toad.ts`, `snowball.ts`, `heads.ts`, `puffball.ts`: Five toys
- `whip.ts`, `somen.ts`, `treasures.ts`, `wani.ts`, `courage.ts`, `mochi.ts`, `spring.ts`, `setsubun.ts`, `bell.ts`: The same names as their rules

**Tests (`tests/`)**

- `lost.test.ts`, `grove`, `moon`, `imperishable`, `outings`: The bamboo, Eientei and what is played there
- `bell.test.ts`, `mochi.test.ts`, `digits.test.ts`, `daruma.test.ts`: The bell, New Year, sticky mochi, two digits, promises
- `household.test.ts`: Eientei: the rabbits' day, the floor, lights out, bandages, what Kaguya keeps
- `mansion.test.ts`: The maids, the fold, dinner, the mirror, Meiling's finger, a walk through the house, and the library: words, pages, the trolley, and the sisters: fate, the pictures, nine bats, and upstairs: the ball of dark, the waltz
- `forest.test.ts`: Stilts, ants, smells, the root, and Wriggle at home
- `night.test.ts`: Two as one, the last instant, dents in the moon, who is moved in no time, and who holds eleven
- `keine.test.ts`: Her calendar, what she eats, who is not at home, and what goes back where
- `nether.test.ts`, `spring.test.ts`: The stairs, dinner, Myon; the stolen spring
- `village.test.ts`: The tub, the drum, frogs, the heap, the pot, the auction, the crane game, a sneeze
- `university.test.ts`: The race, roll call, cheers, the group project, the swap, leaflets
- `five_toys.test.ts`: The coat, the toad, the snowball, heads, the puffball; no two toys want X in one place
- `legs.test.ts`: Where a house may sit, that nobody is cut off by it, rope and roof, its door, and what a terminal may ask
- `hands.test.ts`: Who is moved, where to, who is left alone, and that nobody is in two places when fetched from indoors
- `trails.test.ts`, `quake.test.ts`: Wear, regrowth, and residents who prefer a path; who falls in, who pulls, and that everybody gets out
- `tenchi.test.ts`: The table: once a day, nobody is left in the sky, and who may put it back
- `slips.test.ts`: Slips: a chain down the queue, a minute and no more, copies and their end, legs given back
- `sled.test.ts`: Eight seats, every way there is from them, and nobody left on a roof
- `panic.test.ts`, `inside6.test.ts`, `inside7.test.ts`, `mats.test.ts`: The order of the morning; knife and door; carpet, crows and tea; that there is a floor for whoever walks straight on
- `tug.test.ts`: The rope: in time beats often, it always ends, and everybody is put back
- `kotatsu.test.ts`: The table: two can move it, nobody is kept, everybody comes out of the gap, and it finds its way home
- `sweep.test.ts`, `after.test.ts`, `keep_apart.test.ts`: How far the flame gets, and that everybody comes back; that one can always leave the plank; that neither is in the way of anything
- `queue.test.ts`: Who moves and how far, two shoves at once, feet apart, and that everybody in line is given back
- `noodle.test.ts`: Along the path and not across, foreheads, Yuyuko, bitten through, midnight, and that everybody is given back
- `lure.test.ts`, `hunch.test.ts`, `aloof.test.ts`: That she gets it, that it was somebody, that nobody comes down inside a wall; and that she is walked home
- `prayer.test.ts`, `roof.test.ts`, `kami.test.ts`, `dishes.test.ts`: The hall of the shrine, on a floor without a server (`hall.ts`)
- `garden.test.ts`: The Garden of the Sun
- `ninth.test.ts`: The middle of the north
- `books.test.ts`, `terakoya.test.ts`, `scroll.test.ts`: The narrator, the print and wet ink; cards and confessions; the Long One, all the way
- `missing.test.ts`: The river, who has said yes to Satori, and what wakes Sumireko
- `tty.test.ts`: The shell's grammar, the pretend disk, every program with nothing and with nonsense
- `newyear.test.ts`, `leap.test.ts`, `past.test.ts`: The two midnights, who is up there, and the jar
- `yule.test.ts`: When Christmas is, the globe, parcels
- `company.test.ts`: Laps and letters in links, Setsubun
- `sunball`, `takarabune`: Where the sun lies, who can push it, and that it gets light in any case; her course, her seats, and that she goes down and everybody with her comes back
