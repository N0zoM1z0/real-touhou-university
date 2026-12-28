# Real Touhou University: Engineering Handoff

For whoever works on **Real Touhou University** next: where things stand, what must stay true, how it is built, and how to ship it. The notes on single toys are in [`docs/TOYS.md`](docs/TOYS.md).

---

## 0. Where Things Stand (28 December 2026)

- **Climbing into the television (#63)** is on `feat/tv-climb`, not merged yet.
- **Everything else built is on `main` and live** at https://n0zom1z0.github.io/real-touhou-university/.
- **The big rounds, oldest first:**

| Round | Issue | Pull requests |
| :--- | :--- | :--- |
| Campus time, theses, incidents, toys, rides, bumps and pranks, the Bamboo Forest | | #4 to #17 |
| A New Year bell, Hakugyokurou, university life, five toys, links | #18, closed | #19 to #23 |
| Eientei, the forest, Keine, Imperishable Night | #24, **open** | #25 to #28 |
| Bugs and speed, and the deployment | | #29 to #31 |
| Christmas | | #32 |
| The Scarlet Devil Mansion | #33, closed | #34 to #37 |
| Walking houses, the terminal, paths, the ferry, Seija | #39, closed | #40 to #45 |
| `tmux` and the rest, slips, the sled, Orin, Yukari's house, the morning when it all stops | #46, closed | #47 |
| The turn of the year | #48, closed | #49 |
| The Hakurei Shrine | #51, closed | #52 |
| Suzunaan and the Hieda house | #53, closed | #54 |
| The Garden of the Sun | #55, closed | #58 |
| The middle of the north | #56, closed | #58 |
| The village and the last quiet rooms | #57, closed | #58 |
| A shell that is one, git, docker, and a fox who does it for you | | #59 |
| The terminal can be copied from, moved and made bigger | | #60 |
| A television that shows the campus as it is, and as it also is | #61, closed | #62 |
| Climbing into the television | #63 | |

- **Still to do, if anybody wants to:** only the "Later" list of issue #24, which is why it is open: the kotatsu snail (the New Year kotatsu is a different thing, but has a quilt to borrow), Reisen's eyes, a hairy night, running through the night.
- **Where it is thinnest now,** if anybody looks for the next thing: every old hall and every corner of the map now has something of its own, though most of the old halls have one thing and the shrine and the mansion have many. Kanako is hardly used, and the dango stall next to the goldfish still only answers. A hall that has a `OneRite` and wants a second thing needs an `OldHall` of its own (`shared/oldhall.ts`).
- **Not confirmed by a person:** section 5. Mostly sound, real phones, and more than two players at once.
- **By the calendar,** all by itself: Christmas (24 to 26 December, UTC), the end of the year (30 December), New Year (31 December to 3 January), Setsubun (2 to 4 February). To see them on another day: `?solo=1&date=12-25`, `12-30`, `12-31` (add `&midnight=60` for the real midnight), `2-3`.

**How work has been done here:** an issue in English with small batches, one branch and pull request for each, `feat` / `fix` / `docs` / `build` commits, and the boxes ticked after the merge. If a pull request is based on another one, change its base to `main` before merging it; `gh pr edit --base` fails on this repository, `gh api -X PATCH repos/OWNER/REPO/pulls/N -f base=main` works. A push to `main` deploys, so watch the run until it is green: a failed one leaves the old site up and tells nobody.

**Where to begin:** a new thing outdoors is an `Outing`; the first part of [`docs/TOYS.md`](docs/TOYS.md) goes through it step by step. A new thing in Eientei, the mansion or an old hall is a `Part` (`client/parts.ts`) with its rules handed out by `household.ts`, `mansion.ts`, or an `OldHall` such as `shrine.ts`. A new room is written by one of the four scripts that make `interiors.json`, painted by an art pack in `client/interiorart/` and listed in its `loader.ts`.

---

## 1. Project Constraints & Conventions

- **One runtime dependency:** Three.js, for the 3D mode only, in a chunk that is not fetched until somebody switches it on. Everything else is Bun and what browsers have: Canvas 2D, Web Audio, WebSocket. Think twice before adding a second.
- **2D first:** the 2D canvas is the default and gets new things first; 3D follows, from the same shared functions. Interiors are always 2D.
- **Small first load:** anything not needed on arrival is a lazy `import()`.
- **No dead code:** `bun run check` fails on unused locals, parameters and imports. It reads `src/` only; `tests/` and `scripts/` are not type-checked.
- **In-game language rule:** All in-game UI, signs, HUD badges, dialogues, newspaper prints, NPC chatter, comments, commits, and documentation must be **English and/or authentic Japanese only** (no Simplified/Traditional Chinese text in-game).
- **Clean-room IP compliance:** Never commit `assets_raw/` (ignored in `.gitignore`) or any copyrighted retail Touhou `.dat` / `.exe` files.
- **GitHub Pages static deployment:** `.github/workflows/pages.yml` uses a two-job `build` → `deploy` pipeline (`bun run check`, `bun test`, `rm -rf public/dist/* && bun run build`, `scripts/preload_page.ts`, upload artifact, then separate `actions/deploy-pages@v4` job) publishing `public/` to `https://n0zom1z0.github.io/real-touhou-university/`. *(If a deploy ever needs a manual re-trigger, use `gh workflow run pages.yml` rather than `gh run rerun --failed` to avoid duplicate `github-pages` artifacts.)*

---

## 2. Repository Layout

```text
src/
├── shared/                     # Authoritative simulation shared by Server, Solo Loopback & Client
│   ├── protocol.ts             # Compact binary WebSocket framing (7B Pos, 9B Snapshot entry) + JSON msgs
│   ├── room.ts                 # TownRoomEngine: authoritative 15Hz world, AOI, interiors, seats, transport
│   ├── npc.ts                  # NpcSystem: fixed & wandering NPCs + Multi-Modal Bus & Cable Car Commuter FSM
│   ├── bus_schedule.ts         # Deterministic periodic Campus Loop Bus timetable (C1 ease-in/out, 9 stops)
│   ├── cable_schedule.ts       # Deterministic 4-line, 13-tower, 4-interchange-hub Aerial Cable Car schedule
│   ├── campus_clock.ts         # Campus time, periods and daylight curves as pure functions of the server clock
│   ├── routines.ts             # Where each wandering character goes, by time of day (POI names)
│   ├── skits.ts                # Two-sided skits keyed by character pair + per-character small talk
│   ├── incidents.ts            # Weekly mystery generator, suspects and their duel cards
│   ├── spellcard.ts            # Danmaku Thesis: card format, share-link codec, deterministic simulator, marking
│   ├── rides.ts / kit.ts       # Every ride and its cap; paint, charm and horn in nine bits
│   ├── ram.ts / sumo.ts / potato.ts / hideseek.ts   # Bumps, and the referees of games between people
│   ├── commute.ts / train.ts / parade.ts / giant.ts / strays.ts   # Things that move by the server clock
│   ├── pranks.ts / frost.ts    # The rope, the finger; the frozen lake
│   ├── bell.ts / season.ts / mochi.ts   # The bell and its hundred and eight; days of the real calendar; what sticks to what
│   ├── campus_games.ts / field.ts   # The list of all outdoor referees, where each is asked, ticked, greeted and emptied; and what they may ask of the campus
│   ├── (one file or more per toy)   # Rules of the outdoor toys, the bamboo, Eientei, the mansion, the New Year: listed at the end of docs/TOYS.md
│   ├── carrier.ts / coat.ts / toad.ts / snowball.ts   # Several people in one thing that moves, and the three things
│   ├── tty.ts                  # The few numbers a terminal may send: typing, wake, sit, report
│   ├── linkcode.ts / keepsake.ts   # What goes into a link: bytes with a sum; a lap, a letter
│   ├── toys.ts                 # Toys both sides agree on: relayed events, flight arcs, geyser and nap clocks, disguises
│   ├── presence.ts             # Duty hours of everybody with an indoor post: one copy of each character at a time
│   ├── indoorNpc.ts            # Indoor NPC patrol & ambient chat simulation
│   ├── grid.ts                 # TownGrid walkability, occupancy claims & bounded A* pathfinding
│   ├── interiors.ts            # Interior zone schemas (35 rooms: 14 halls, 8 beyond the bamboo, 2 in the Netherworld, 10 in the mansion, Yukari's house) + runtime loader (`registerInteriors`)
│   ├── interior_doors.ts       # Cold-start manifest of the 13 doors on the ground: 12 buildings (the mansion is `bldg_2`) and the bamboo
│   ├── spatial.ts              # O(1) spatial hash for AOI & seat cap queries
│   ├── ecs.ts                  # Typed-array entity pose store & dirty epoch tracking
│   ├── tiles.ts                # 17 terrain tile definitions (Misty Lake, avenues, bridges, etc.)
│   └── channels.ts / clock.ts / elder.ts / journal.ts / url.ts / verify.ts
│
├── client/                     # Browser runtime (entry: main.ts -> code-split public/dist/)
│   ├── main.ts                 # Bootstrap, input loop, dialogue/interact routing, and the wiring of everything else
│   ├── touch.ts                # Buttons under a thumb: tap or hold, and what to call the keys on a phone
│   ├── statichost.ts           # Is there a server behind this page at all
│   ├── localroom.ts            # LoopbackWebSocket: runs TownRoomEngine in-tab for Solo/GitHub Pages mode
│   ├── net.ts                  # NetClient: binary snapshot interpolation, clock sync, getBusClockSec()
│   ├── renderer_host.ts        # Switches between 2D and 3D, and falls back to 2D
│   ├── renderer3d/             # The HD-2D view (lazy): `X3d.ts` for terrain, entities, landmarks, characters, transit, weather, fx, toys, camera and textures; `coords.ts` and `geom_utils.ts`
│   ├── interior.ts / interactions.ts   # Rooms, and what `E` does
│   ├── renderer.ts             # Strictly Y-sorted 3/4 Canvas 2D renderer, chunk culling, label atlas, transit passes
│   ├── bus.ts                  # CampusBusSystem: 2 live vintage buses, panoramic passenger windows, HUD
│   ├── transport.ts            # Kappa Catapult, 4 Aerial Cable Car lines (8 cabins), Misty Lake Rowboat, Yukari Gaps
│   ├── drive.ts                # How rides handle: velocity, grip, bounces, the Space trick (no DOM, tested)
│   ├── convoy.ts               # Who is behind whom, and where that puts them (no DOM, tested)
│   ├── circuit.ts              # The timed lap: gates, ghost, records in localStorage (`rtu.lap.<ride>`)
│   ├── photo_finish.ts         # Aya's print of the finish
│   ├── riding.ts               # The local rider: bumps, splashes, hints
│   ├── ride_fx.ts              # Trails, skid marks, lean, lamps; same for local and remote riders
│   ├── ride_sound.ts           # One quiet voice pitched by speed
│   ├── garage.ts / horns.ts    # Nitori's garage, and what comes out of it
│   ├── toys.ts                 # `ToyBox`: toy state, and one list of pictures for both renderers
│   ├── toys_rough.ts / toys_party.ts / toy_lines.ts / signatures.ts   # Ice, mallet, pitfalls; hide and seek, parade; words; the 29 powers
│   ├── scrum.ts / brawl.ts / squash.ts / pranks.ts / tabletop.ts / giant.ts   # Bumps, sumo and potato, flat people, the rope, the tiny campus, Hisoutensoku
│   ├── tty/ and tv/            # The terminal, and the television (both lazy)
│   ├── movable.ts / box.ts     # A box on screen that can be moved and made bigger
│   ├── outings.ts              # `Outing`, and the loader (`ENTRIES`) for every outdoor toy that is a lazy module of its own
│   ├── (one file or more per toy)   # What they look like and what X does: `X.ts` here goes with `X.ts` in shared/, with `_art`, `_lines`, `_sfx` beside it. Listed at the end of docs/TOYS.md
│   ├── parts.ts / house.ts / mansion.ts   # What the houses share, and what Eientei and the mansion are furnished with (lazy)
│   ├── hare_art.ts / maid_art.ts / yule_art.ts   # Rabbits, fairy maids and Christmas, drawn in code
│   ├── nether.ts / crowd.ts / shade.ts / link.ts   # Hakugyokurou; from inside a carrier; people who are not here; links
│   ├── diary.ts                 # What one has been up to today: Aya prints it, Komachi weighs it
│   ├── habits.ts / dolls.ts / lookalike.ts   # What residents do unasked; Shanghai and Hourai; meeting your own face
│   ├── notices.ts / sheet.ts / seal.ts   # Slips of paper, sheets of paper, and red seals instead of emoji
│   ├── ground_art.ts / window_light.ts / lake_mist.ts   # Painted ground, lit windows, mist: shared by 2D and 3D
│   ├── vehicles.ts             # Ride sprites and seats (`sprites/rides/*.png` from `scripts/draw_rides.py`)
│   ├── glow_cache.ts           # Pre-baked 64x64 offscreen radial glow texture cache (zero per-frame gradient allocs)
│   ├── outdoor_fx.ts           # Viewport-culled 60fps biome particles & landmark atmospheric FX
│   ├── easter_eggs.ts          # Time Stop, Myouren Bell, Hisoutensoku Salute, Hakurei Omikuji, Mochi Rhythm, Tewi traps
│   ├── campus_music.ts         # Generative district score: shared tempo & progression, blended by position and hour
│   ├── campus_life.ts          # Clock pill, bells, timetable & Keine's homeroom (`rtu.homeroom`)
│   ├── handbook.ts             # Student Handbook panel; holds the former HUD pills under their old ids
│   ├── arrival.ts              # First-visit admission letter and gap (lazy chunk)
│   ├── portraits.ts            # Pixel portraits painted from sprites for characters without an illustration
│   ├── incident.ts             # Weekly Incident case file, clue tracking and banquet picture (lazy chunk)
│   ├── mischief.ts             # Diary & front page, donation ledger, remedial class, lost property, wonders (lazy chunk)
│   ├── mischief_text.ts        # Their words, pure and unit-tested
│   ├── thesis.ts               # Danmaku Thesis Office UI (lazy chunk, full screen)
│   ├── thesis_art.ts           # Baked bullet sprites, stage painter and diploma
│   ├── unnoticed.ts            # Koishi's visibility rule (shared by 2D, 3D and the camera)
│   ├── weather.ts              # 4 Gensokyo Incident Weather modes, Misty Lake Full Moon reflection & night light blooms
│   ├── spell_fx.ts             # 4 switchable Spell-Card Fireworks patterns (zero-alloc pool) + local NPC cheers
│   ├── camera_mode.ts          # Aya's Bunbunmaru Newspaper draggable viewfinder & 640x820 front-page PNG generator
│   ├── fishing.ts              # Misty Lake interactive fishing mini-game & persistent 12-catch Gensokyo Catchdex
│   ├── passport.ts             # 12-stamp Campus Stamp Rally Passport + 3 unlockable cosmetic player aura trails
│   ├── critters.ts             # Living micro-life: 4-frame Lunar Rabbits, Koi/Wakasagihime/Periscope, Dolls, Myon, Crows
│   ├── minimap.ts              # Expandable click-to-walk map + live buses, 4 aerial cable car lines & scenic pins
│   ├── activities.ts           # Danmaku Practicum, Entrance Exam, Guestbook, BYO thbgm.dat player
│   ├── interiorart/            # Bespoke 16-bit interior art packs + registry (`loader.ts`)
│   │   ├── boundaryhall.ts     # Boundary Hall (3 zones: Atrium, Mezzanine, Spire Roof)
│   │   ├── mistylibrary.ts     # Misty Lake Library
│   │   ├── eientei.ts          # Eientei Lunar Clinic
│   │   ├── village_halls.ts    # Mystia's Izakaya, Hieda History Hall, Kourindou
│   │   ├── sanctuary.ts        # Hakurei Shrine
│   │   ├── bookshop.ts         # Suzunaan
│   │   ├── workshops.ts        # Seven-Day Lab, Kappa Workshop, Bunbunmaru Tengu Press
│   │   ├── phantasm.ts         # Phantasm Hall
│   │   ├── bamboo.ts / bamboo_art.ts / garden.ts / corridor.ts / futons.ts / moon.ts   # Beyond the bamboo
│   │   ├── nether.ts           # The stairs and Hakugyokurou
│   │   ├── mansion.ts          # The hall, gallery, dining room and kitchen of the Scarlet Devil Mansion
│   │   ├── stacks.ts           # Its library and the vault
│   │   ├── sisters.ts          # The salon and the cellar
│   │   ├── ballroom.ts         # The ballroom, and the lake as seen from above
│   │   ├── mood.ts             # What the art packs need to know every frame, written by the parts
│   │   └── pixel.ts / floors.ts / types.ts   # Tools: dots, boards and mats, the shape of a pack. `grain()` is in bamboo.ts
│   └── sprites.ts / tilemap.ts / player.ts / hud.ts / dialogue.ts / editor.ts / sfx.ts / ambient.ts / stored.ts
│       # small helpers: base.ts (subpath), haptics.ts, labelatlas.ts, markdown.ts, perf.ts, render_types.ts, turnstile.ts, webview.ts
│
├── server/
│   ├── server.ts               # Local/VPS Bun HTTP + WebSocket multiplayer server
│   └── worker.ts               # Cloudflare Workers + Durable Objects version. Type-checked, but there is no wrangler config in the repository
│
scripts/                        # Offline Python 3 + Pillow generators & QA tools
├── generate_batch1_sprites.py  # Generates 14 bespoke 16-bit Touhou scenic landmark sprites
├── generate_touhou_interiors.py# interiors.json, the 13 halls. Always run build_lost.py straight after it
├── build_lost.py               # interiors.json, the clearings, the garden, the corridor and the moon
├── build_mansion.py            # interiors.json, the Scarlet Devil Mansion. After build_lost.py
├── generate_tileset.py         # Generates public/content/world/tileset.png (512x32, 16 tiles)
├── derive_walkable.py          # Recomputes walkable.json from tiles + footprints; run after every layout edit
├── draw_toys.py                # The umbrella, the tanuki and his leaf, mallet, shovel, rope, the tiny campus, Suika
├── draw_places.py / draw_bamboo.py / draw_rides.py / draw_tewi.py / draw_wriggle.py / draw_hakutaku.py / draw_tenshi.py / draw_missing.py / draw_seija.py / draw_orin.py / draw_tug.py / draw_okuu.py   # Gap Stations; bamboo; rides; Tewi; Wriggle; Keine with horns; Tenshi; Komachi, Satori and Sumireko; Seija; Orin and Parsee; Saki and Yuuma; Okuu and Murasa
├── build_giant_rig.py          # Cuts the statue into limbs, and writes src/client/giant_rig.ts
├── subset_fonts.py             # Cuts Shippori Mincho down to the characters the game shows
├── clean_cutouts.py            # Clears matte colour left inside sprite cut-outs; run before pack_atlases.py
├── process_touhou_characters.py / regame_char_pipeline.py / sprite_pipeline.py   # Raw art (in assets_raw/) to character sheets
├── generate_touhou_world.py / generate_touhou_characters.py / generate_touhou_dialogues.py
│                               # First drafts, long since edited by hand. They refuse to run without --force. `touhou_lore.json` is read by the world script only
├── preload_page.ts             # Run by the Pages workflow after the build: writes the preload tags into index.html
├── pack_atlases.py             # Packs sprites into two-tier WebP atlases (`spawn_atlas`, `touhou_atlas`)
└── render_map_qa.py            # Offline map composite & building-facade overlap checker -> assets_raw/qa/

tests/
├── engine.test.ts              # The engine, interiors, transport, landmarks, crowds; everything older than the files below
├── mischief.test.ts            # Front pages, quizzes and wonder sites
├── campus_music.test.ts        # Themes stay in key, blends sum to one
├── incidents.test.ts           # 600 weeks solvable, every duel clearable
├── rides.test.ts, ram, giant, strays, frost, pranks, brawl   # Rides, bumps and pranks
├── toys.test.ts                # Toys, the 29 powers, hide and seek, the parade
├── presence.test.ts            # Everybody in one place at a time
├── (one per toy, or per round of toys)   # Listed at the end of docs/TOYS.md
├── polish.test.ts              # Regressions from the bug and speed pass, and that `.bun-version` is the Bun in use
├── setup.ts                    # Loaded before every test (`bunfig.toml`): the same dice each time
├── campus.ts                   # A real room, a clock to turn and people in it, for the tests of games
├── ui.test.ts                  # Every kanji on screen is in the font subset
├── solver.ts                   # Look-ahead player used by the spell-card tests
├── spellcard.test.ts           # Link codec, simulator, a solver that clears every reference card
└── campus_life.test.ts         # Clock, skits, routines, homeroom, Koishi + a simulated campus day
```

---

## 3. Key Architecture Notes

### Solo Mode vs. Live Multiplayer
- On static hosts (`*.github.io`, `*.pages.dev`, `*.netlify.app`, `file://`, or `?solo=1`), and after three failed connections anywhere else, `NetClient` instantiates `LoopbackWebSocket` (`src/client/localroom.ts`), which ticks the **exact same `TownRoomEngine`** at 15 Hz inside the browser tab.
- Force live WebSocket mode with `?ws=1` or run `bun run dev` on `http://localhost:3000`.

### Deterministic Bus & Cable Car Timetables + Zero-Overhead NPC Sync
- **`src/shared/bus_schedule.ts`:** Computes both buses' positions (`sampleBusAt(clockSec, busIdx)`) analytically from a periodic $C^1$ trapezoidal speed curve + 3.6s stop dwells (`LAP_PERIOD_SEC` ≈ 68s; Bus #1 and Bus #2 stay strictly 180° apart across 9 stops).
- **`src/shared/cable_schedule.ts`:** Computes all 8 overhead Kappa Steam Gondolas across 4 aerial lines (13 physical towers, 4 shared interchange hubs) from the same synchronized `serverMs` clock with 2.6s station dwells.
- **8-bit Pose Flag Encoding (`src/shared/protocol.ts`):**
  - The direction byte of a position is `packDir(dir, ride, trick)`: 2 bits of direction, 4 of ride (`shared/rides.ts`), 2 of trick. Humans no longer use the `FLAG_RIDE_*` flags; `FLAG_SITTING (128)` is for benches.
  - **Outdoor NPC riding a Campus Bus:** sets `FLAG_IS_NPC | FLAG_SITTING` (`moving = false`), using `FLAG_RIDE_MOTO` for `busIdx` (`0 | 1`) and `(FLAG_RIDE_BIKE, FLAG_STEP_PARITY)` for `seatIdx` (`0 | 1 | 2`).
  - **Outdoor NPC riding an Aerial Cable Car:** sets `FLAG_IS_NPC | FLAG_SITTING | FLAG_MOVING` (`moving = true`), using `(FLAG_RIDE_BIKE, FLAG_RIDE_MOTO)` for `lineIdx` (`0..3`) and `FLAG_STEP_PARITY` for `cabinIdx` (`0 | 1`).
  - `renderer.ts` routes bus and cable-car NPC riders cleanly into `CampusBusSystem.drawBuses(...)` and `TransportController.drawOverWorld(...)` respectively, and `player.ts` excludes them from ground click/talk targeting.
  - While the local player rides a bus or cable car, `main.ts` periodically sends `transport("bus" | "cablecar", ...)` so server AOI glides smoothly across the map.

### Rides & Things That Move
- The server only checks `cap` (tiles a second) and where a ride may be: `waterRows` in `walkable.json` (from `derive_walkable.py`) is open to rides with `water: true`. `tests/rides.test.ts` holds every ride to its cap.
- A passenger sends ride `Tow` (15) and their own positions, and repeats a `hitch` toy event every four seconds so that newcomers learn of it. The server believes `Tow` behind a player only within `TOW_REACH`; behind the train, the giant, a bench or a carrier (`isCarrier`), that thing's own check decides. Every browser overrides the drawn place of passengers from the leader's trail (`Convoy`), in `riding.follow`, after `net.tickEntities`.
- Residents in the barrow are in `NpcSystem.carried`: the room moves them with the player every tick and puts them down on land when the barrow is gone. `hitch` with `a` 3 loads one, or tips everybody out.
- `seen()` in `vehicles.ts` turns the UFO into one of six drawings, by viewer, rider and time. Draw rides through it.
- `shared/train.ts` is a function of the server clock, like the parade: no messages, no entity. Passengers send `hitch` to `TRAIN_ID` (-1), and the server believes them only while `onTrain` does. Its road (`TRAIN_Y`) has to stay clear; a test holds it to that.
- `shared/giant.ts` is Hisoutensoku's walk: the server counts strokes of the pump (`GiantPump`, toy kind `giant`), tells the whole campus the moment it wakes (`at`, server clock) and tells late arrivals on joining. The rest is `giantAt(seconds since then)`. Passengers `hitch` to `GIANT_ID` (-2) and may cross buildings and water while `onGiant` holds. `client/giant.ts` (lazy) puts the body together from `hisoutensoku_rig.png` on one canvas, by whole pixels, only when the pose changes; the 3D view shows that same canvas. `scripts/build_giant_rig.py` cuts the parts out of the statue again.
- `shared/ram.ts` is a bump: toy kind `ram`, `to` whom, `a` = way and speed (`packRam`). The server checks reach and a rest per pair and passes it on; the browser of whoever was hit moves its own player (`client/scrum.ts`), by mass, and over free ground only (`tumble`). `Ride.Feet` (16) is a local-only ride for charging in the ring, for sliding on ice, on the moon and wherever a floor or a toy asks for it. It must never be sent: the ride field has four bits.
- `shared/strays.ts`: a bench on the run is `benchAt(gallopOf(i), seconds since it left)`, the same everywhere. Passengers `hitch` to `benchId(i)` (-10 and down; carriers begin at -20). The original leaves `objectList` through `host.away`, which raises `awayVersion`: the prop indexes follow it, the terrain does not.
- `client/dolls.ts` draws Shanghai and Hourai for both views.
- Somebody rowing sends the boat's position with ride `Boat` (10). `Ski`, `Roof`, `Aboard` and `Pillion` are only ever drawn, never sent.
- `shared/kit.ts` packs paint, charm and horn into nine bits. They travel in `meta`, and the server alone decides which horn a `horn` event has. `seen()` puts the paint and charm above the low byte of the drawn ride, and `rideArt()` in `vehicles.ts` paints the sheet once and keeps it, for both views. A new ride needs a line in `COATS` and `HOOKS`.
- `shared/commute.ts` lists which resident rides what, when and where. While somebody is on the way, `updatePresence` leaves them alone, so a late Marisa is not in two places. Every stop has to be walkable; a test runs the whole day.
- Click-to-walk on a ride still goes tile by tile; keys and the d-pad go through `LocalPlayer.driveFixed`.

### Campus Clock, Skits & Natural Light
- Campus time is `f(serverMs)` in `campus_clock.ts`, like the bus timetable. Never store it or send it over the wire. One day is 960 s and server clock 0 is 07:50.
- `NpcSystem` owns skits: the wanderer who starts one is the host and speaks for both sides; `talkWithId` on both NPCs must stay linked or the skit is dropped (a player talking to either side breaks it cleanly). At least one side of every skit must be a wandering NPC, because fixed NPCs never move.
- Weather mode `clear` means *natural sky*. Use `weather.visualMode()` when you only need day or night, and `weather.natural` to blend palettes.
- 2D cast shadows are baked silhouettes drawn with one sheared `drawImage` each; add flat or floating sprites to `FLAT_OR_AFLOAT` in `renderer.ts`.

### Residents: One of Each, With Habits
- A character has one outdoor entity and one for each indoor post (up to three), but only one of them is ever *present*. `presence.ts` holds the hours; `TownRoomEngine.updatePresence` flips them in one call, and only while no player can see either side (except on an empty campus, and when a toy has somebody fetched). Skip `absent` NPCs in any new loop over `npcSystem.npcs` or `indoorNpcs.list`.
- `tests/presence.test.ts` runs a whole campus day and fails on a doubled or missing character. A new indoor post needs an entry in `INDOOR_HOURS`. Keine must stay outside until homeroom ends at 10:15.
- `beat` on a fixed NPC in `config.json` is a list of tiles to potter between (Reimu's sweeping). Vampires (`SUN_SHY` in `npc.ts`) keep to the lakeside by day and never ride by daylight at boot.
- `src/client/habits.ts` is drawing only, shared by 2D and 3D: roof perches, the parasol, the broom, Meiling's nap. A perched character keeps their tile on the server, so `main.ts` leaves that tile unclaimed and sends clicks on the roof to it.
- There is no shared pool of chatter. A character says their own lines (`skits.ts`) or nothing. Signs are written in the voice of whoever would have put them up; no brochure copy.
- `generate_touhou_interiors.py`, `build_lost.py` and `build_mansion.py`, in that order, reproduce `interiors.json` byte for byte. Change indoor text in both the script and the file.
- The dragon statue's eyes follow `weather.dragonEye()`: white clear, blue rain or snow, grey cloud, red incident. In clear weather they are wrong about three days in ten, on purpose.

### Toys

How a toy is built, how to add one, and a note on every one there is: [`docs/TOYS.md`](docs/TOYS.md). Read its first part before touching `toys.ts`, `outings.ts`, `campus_games.ts` or `carrier.ts`.

### Danmaku Thesis Determinism
- A link is `#thesis=<card>[.<replay>]`. The replay is only trusted after `runReplay` clears the card in the reader's browser.
- `SpellSim` must stay bit-for-bit reproducible: 60 Hz steps, the quantized sine table, no `Math.sin`, `Math.atan2` or `Math.random` inside it. Any change to movement, spawning or hit sizes breaks every shared proof, so bump `CARD_VERSION` and keep the old path.
- `PARAM_RANGE` is the wire format, with no count in it. Any change, appending included, needs a new `CARD_VERSION` and a decoder that still reads the old one; today `decodeCard` refuses every version but its own.

### Transport Mode Server Handshake
- `ClientJsonMsg` includes `{ t: "transport", mode: "catapult" | "cablecar" | "gap" | "boat" | "bus", toX, toY }` handled authoritatively in `TownRoomEngine.onMessage()` (`src/shared/room.ts`) with walkability validation and 600ms rate limiting.

### Hands, and Lost Connections
- **Buttons and key names:** on touch screens `src/client/touch.ts` is the one place that knows. `onPress()` acts when the finger lifts and tells a hold from a tap; `inHand()` turns "Tap X" into words for people without an X. Text shown to players goes through it. `act()` in `main.ts` is both E and the round button, so whatever can be left with a key can be left with a thumb.
- **Dropped connections** come back by themselves, except when the same session was opened in another tab, or after ten idle minutes. A full campus is tried again and never turns into solo play. Only a browser that was never let in plays alone, after three tries, and says so. On every welcome `toys.outings.forget()` drops all that the room may have forgotten; every referee then says what is true (`greet()`), carriers repeat who is inside every 2.5 s and some others repeat themselves every 4 s, and `emptied()` clears a room when the last person leaves.
- **Limits:** 30 messages a second per person with 90 to spare and a message over 4 KB closes the connection (`room.ts`); 2 MB for saving the campus, 4 MB for any request and 4 KB for the forms (`server.ts`).
- **First load:** the server and `scripts/preload_page.ts` (GitHub Pages) preload every chunk `main.js` starts with (`src/server/preload.ts`). The solo engine is loaded only by somebody who plays alone. If a chunk is missing the page says so and offers to try again.

### Rendering, Z-Sort Stability & 60fps Performance Invariants
- **Strict Total-Order Y-Sort (`src/client/renderer.ts`):** `sortDrawPool` sorts every character, building, prop, and Bamboo Forest Lunar Rabbit by `(bottomY, layer, tieKey)` using immutable `entityId` (`0` = local, `r.id` = remote/NPC) and static placement indices, preventing Shell-sort Z-fighting flicker on equal-Y overlaps or horizontal character crossings.
- **Cached Radial Glows (`src/client/glow_cache.ts`):** `outdoor_fx.ts` and `weather.ts` blit pre-baked `64×64` offscreen radial glow canvases (temporarily enabling `ctx.imageSmoothingEnabled = true` and restoring `false`) (but for the sun's own light in `weather.ts`) instead of calling `ctx.createRadialGradient()` or allocating `rgba(...)` strings per frame.
- **Frame Pacing & Watchdog (`src/client/main.ts`):** Focused frame gate is `9.5ms`, just under one refresh at 100Hz (smoothly supporting 60/75/90/100Hz without vsync drops while halving 120Hz → 60fps, 144Hz → 72fps, 240Hz → 80fps); unfocused tabs throttle to `66ms` (~15fps) and pause `SlowFrameWatchdog` (`windowFocused && !document.hidden`) so background windows never falsely trigger DPR step-downs.
- **Rooms are painted behind the curtain:** `roomReady()` in `main.ts` is the only way into a room, for our own step through the door and for the server's word alike. It loads, waits until the curtain has been drawn, and only then bakes. Big floors go through `Dots` (`interiorart/pixel.ts`), one small picture scaled up, and `grain()` (`interiorart/bamboo.ts`) for noise; never a `fillRect` per dot.
- **Ground is painted ahead:** after the start, `TileMapRenderer.paintAhead()` does one chunk at a time while we stand still. The whole campus fits in `MAX_CHUNKS`.
- **`SpriteBank.campusVersion`** counts only `touhou/` art. The 3D campus is rebuilt by that one, so that a ride seen for the first time does not cost a rebuild.
- **A slow start:** `SlowFrameWatchdog` also steps down after 10 s under 20 fps, for machines that never had a better second to compare with.
- **Sakuya Time Stop Parity:** Outdoor FX (`tilemap`, `outdoor_fx`, `weather`, `transport`, `busSystem`, `critters`, `spellFx`) consume `fxNow` / `dt = 0` during active Time Stop while the local player moves freely.

### Client `localStorage` Keys
Storage may be missing, full or forbidden, so no access may throw. `src/client/stored.ts` has wrappers for that, and drops damaged `regame.*` values at the start.

| Key | What is in it |
| :--- | :--- |
| `regame.name`, `regame.skin`, `regame.tok`, `regame.state` | Who we are and where we were (`regame` is the name of an older project; renaming it would forget everybody). In `sessionStorage`: `regame.sid`, `regame.ch` |
| `rtu.viewMode`, `rtu.weather`, `rtu.spellStyle` | 2D or 3D, the sky, the firework |
| `rtu.catchdex`, `rtu.passport`, `rtu.homeroom` | Fish, stamps and trail, homeroom |
| `rtu.thesis` | The draft and its proof |
| `rtu.incident` | "week,clues,wrong,state,closed" |
| `rtu.diary`, `rtu.last`, `rtu.mischief` | Today's deeds; the latest one, as one word; "coins,lost bits,wonder bits" |
| `rtu.kit`, `rtu.lap.<ride>`, `rtu.rival` | Paint, charm and horn; best lap and its ghost; somebody else's lap from a link |
| `rtu.five`, `rtu.eientei`, `rtu.snowball`, `rtu.legends` | Kaguya's requests; has walked to Eientei; the biggest snowball; which of Sumireko's stories were heard out |
| `rtu.vow`, `rtu.kept`, `rtu.past` | This year's promise; the ones that were kept; up to four of last year's you |
| `rtu.trails` | Worn paths, in solo play only |
| `rtu.tty` | The terminal in the workshop has been used, so it opens anywhere |
| `rtu.tty.box` | Where the terminal has been dragged to, and how big |
| `rtu.tv`, `rtu.tv.box` | The set outside Kourindou has been watched, so `L` opens one anywhere; where that one is, and how big |
| `rtu:phantasm_seals` | Seals found in Phantasm Hall (with a colon) |

### World & Road Invariants
- Rows in `tiles.json` run from south to north; `walkableRows` and `waterRows` in `walkable.json` run from north to south. A larger `y` is north.
- Every tile across the 3-tile-wide 216-tile Grand Campus Bus Loop (except the outer corners of the bends) must remain dry/paved (`K | H | V | A | B`) and walkable (`#` in `walkable.json`).
- `Boat` navigation (`isBoatWater` in `src/client/transport.ts`) permits water (`W`), bridge deck (`B`), and bridge rail (`R`) so rowboats pass cleanly under all four campus bridges.
- **Paper and ink (`public/index.html`):** all panels share the tokens in `:root` and the `.paper` class. No emoji on screen: strings may start with one, and `src/client/seal.ts` turns it into a kanji seal or drops it. Use `sealLabel`/`setValue`, `showNotice`/`showPlace` (`notices.ts`) and `openSheet` (`sheet.ts`) for anything new.
- **Fonts:** Shippori Mincho (OFL) is cut down to the characters in use. After adding a new kanji or kana, run `scripts/subset_fonts.py`; `tests/ui.test.ts` tells you when.
- **Places:** sunflowers belong to Yuuka's garden, sakura to the shrine, gazebo and Boundary Hall, maples to the mountain. Bamboo stands two tiles deep along the avenues; keep a rabbit's tile and the trail at y = -21 free. `scripts/draw_places.py` draws the Gap Station and `draw_bamboo.py` the groves (then run `pack_atlases.py`).
- **Arrival:** `walkable.json` `spawn` is the foot of the Hakurei approach, and first-time players face north.
- **Lake mist (`lake_mist.ts`):** one list of bands for both renderers, thickest at first light.
- **Indoor floors (`interiorart/floors.ts`):** `paintPlanks` for boards, `paintTatamiMat` for staggered 1x2 mats.
- **Hidden forest (`N`):** the outer two rings of `tiles.json`. Never walkable; everything outside the map counts as `N`. `src/client/ground_art.ts` paints its treetops and mist, `terrain3d.ts` continues it as instanced treetops, and `LocalPlayer.turnAround` walks you back out. Water (`W`) exists only inside the map.
- **Baked ground (`src/client/ground_art.ts`):** village earth, the borders where one ground creeps over another (`RANK`) and the forest edge are painted once per chunk. Keep per-frame ground work at zero.
- **Lit windows (`src/client/window_light.ts`):** a new building needs its window boxes listed in `LIT`; both renderers use the same overlay.
- **The campus is edited by hand:** change `entities.json` and `tiles.json` directly, then run `derive_walkable.py` and `bun test`. `generate_touhou_world.py` is only the first layout and would remove everything placed since.

---

## 4. Build, Test & Deploy Checklist

Before pushing to `main`:

```bash
bun run check             # 0 TypeScript errors, unused code included
bun test                  # 0 fail
rm -rf public/dist/* && bun run build
```

- `public/dist` is in git. Clear it before building so that old hashed chunks do not pile up, and commit it last and on its own (`build: the browser bundle`). Even a changed comment changes the names of some chunks.
- `.bun-version` is the Bun that GitHub builds with. Another version cuts the bundle up differently, so what was tried here would not be what goes out. After `bun upgrade`, change the file, build again and try the game; `tests/polish.test.ts` fails until the two agree. TypeScript is not pinned: `bun run check` fetches the current one, so a new release may complain about old code.
- A push to `main` runs the same three steps, adds the preload tags and deploys to GitHub Pages; a failing test stops the deployment. `gh run list --workflow pages.yml` shows the run.
- GitHub runs every test file in one process, and not in the order you see here. A test that turns something on for the whole program (`hushNights`, a fake `document`, `Math.random`) turns it off again. `tests/setup.ts` gives every test the same dice, because residents walk about at random and one may stand in the way; `DICE=7 bun test` rolls others, which is worth doing now and then.
- Changing a room: run all three scripts, in order (`generate_touhou_interiors.py`, `build_lost.py`, `build_mansion.py`), and look at the difference in `interiors.json`. There should be none but yours.

---

## 5. Not Yet Seen by Anybody

Covered by tests or tried in 2D by one player, but worth a look before building on it:

- **Over the New Year:** nobody has listened to any of it. More than two people on one rope, noodle, sun, ship or table, somebody else being pulled out of the kotatsu, a full table of six, and the ship going down in 3D have only been tried in tests or not at all. The real midnight has been seen with two browsers and a shifted clock, never at midnight. In 3D the roof of the bell tower sticks into the stern of the treasure ship while she is at the anchor.
- **In 3D:** sticky mochi, the pines at New Year, belly-flops on the ice, bent bamboo, the five requests, the test of courage, the end of Imperishable Night, and noodles from close by. (Crocodiles, the flume, the cracked moon and the white day have been looked at, and are fine; the cherry tree at ninety-nine per cent has not. University life has been looked at, all six of it, and is fine. So have the coat, the toad, the snowball, a head on the grass, somebody round, a ghost at the line, a letter being read, Suika at every size, the four habits of the forest, Keine's three, two as one, the false moon rolling, and the hour hand.)
- **Known, in 3D:** at the southern edge of the map (about y = -25) the treetops of the hidden forest stand between the camera and the player.
- **On the ground:** a path worn by many people over many days, how it looks after a week of nobody, and three or more in one crack have only been tried in tests or with made-up numbers. The Durable Object storage for paths has not been run at Cloudflare.
- **Upside down:** riding the bus through that minute has been written and not looked at.
- **With Orin and on the plank:** more than two real people have not tried either; a chain of six players, a queue of real people pushing, and what happens with Koishi in the chain when a player is the one behind that hand are only in tests.
- **On the river:** three or four in one boat, only in tests. Deleting with the keyboard of a real phone beside Satori (input methods there report it in their own ways) has not been tried at all.
- **At Eientei:** rows of rabbits meeting, several people on one back, three keepsakes at once, and lights out with more than two people.
- **Upstairs:** two friends finding each other's hand in the dark (only in tests), five or more guests in the ring, and the orchestra with the sound on.
- **With the sisters:** three or more at the party, and one chandelier for two, only in tests.
- **In the library:** more than two people, a plank with somebody else on the end of it, and three on the trolley have only been tried in tests or not at all.
- **At the mansion:** a handshake between two real people in the gallery, three guests on the table at once, a friend lifting the lid, Flandre at the mirror, and Meiling's finger passed on in a real crowd have only been tried in tests.
- **In the forest:** Yuyuko coming for both grills has been seen in tests and in passing, not watched from beginning to end; somebody tiny being posted by the ants, and more than two players on one procession, only in tests.
- **Keine's bite:** a player's own ride eaten by somebody else, and another player sitting on an eaten bus, have not been seen, only a resident's ride and one's own seat on the bus.
- **The night itself:** more than two people on the hour hand (so the creak back to ten), Marisa pulling in 3D, a scooter or a giant finger passed on at the last instant, and somebody carried overhead in 3D have only been tried in tests or not at all.
- **With two real people:** two or more on the engine at once, a race with several runners, a full row at roll call, bent bamboo, somen, shaking the bamboo at somebody on a test of courage, being swept down the stairs by somebody's tray, a dinner with several people passing, and stealing spring from each other, being scooped up by somebody's snowball, three or more in one coat or toad, and Setsubun with several people throwing. The messages are tested on the server only. (Sticky mochi, drawing on a sleeping friend, swapping bodies and throwing a friend into the air, two in the coat, two in the toad, holding a friend's string, kicking a friend's head, two on stilts leaning on each other, two carried off by ants, somebody between two fanned grills, an eaten bench, knocking at a house that is not there, two people put on top of things at once, one steering while the other holds the key, a washbasin passed on to a friend, a friend moved in no time, and the night stopping for somebody at the other end of campus have been tried with two browsers on one room, and work.)
- **On a real phone, and with the sound on:** everything from the bamboo forest onward. Buttons, prompts and layout have been tried at 390x844, 360x640 and 844x390, but in an emulator.
- **On a real display and a weak GPU:** the 9.5 ms gate at 100 and 200 Hz has only been simulated, and the bamboo clearings, which cover the screen eight or nine times over with mist, only timed in software.
