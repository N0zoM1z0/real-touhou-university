# Real Touhou University — Engineering Handoff Guide

This document summarizes the architecture, invariants, asset pipelines, and deployment setup of **Real Touhou University** (`real-touhou-university`) for maintainers taking over the codebase.

---

## 0. Where Things Stand (25 December 2026)

- **Everything built is on `main` and live** at https://n0zom1z0.github.io/real-touhou-university/ (last feature: PR #45). Issue #39 (a map that will not hold still, and a terminal) was built in five batches, PRs #40 to #44; #41 to #44 went into the branches below them, and #45 brought them all to `main`.
- **The last big rounds:** a New Year bell, Hakugyokurou, university life and toys (issue #18); Eientei and the bamboo (#24); a pass over bugs and speed (PRs #29 to #31); Christmas (#32); the Scarlet Devil Mansion (issue #33, PRs #34 to #37).
- **Still to do, if anybody wants to:** only the "Later" list of issue #24: the kotatsu snail, Reisen's eyes, a hairy night, running through the night. #18 and #33 are finished and closed; #24 stays open for that list.
- **The turn of the year** (issue #48): ten things for 30 December to 3 January. Section 3 has a note on each.
- **Not confirmed by a person:** section 5. Mostly sound, real phones, and more than two players at once.
- **Next by the calendar:** New Year (31 December to 3 January) and Setsubun (2 to 4 February) come on by themselves; try them with `?solo=1&date=12-31` (add `&midnight=60` for the real midnight) and `?solo=1&date=2-3`. Christmas goes by UTC and ends with 26 December.

**How work has been done here:** an issue in English with small batches, one branch and pull request for each, `feat` / `docs` / `build` commits, and the boxes ticked after the merge. A push to `main` deploys, so watch the run until it is green: a failed one leaves the old site up and tells nobody.

**Where to begin:** a new thing outdoors is an `Outing` (rules in `src/shared/`, a line in `ENTRIES` of `client/outings.ts`, a kind in `TOY_KINDS`). A new thing in Eientei or the mansion is a `Part` (`client/parts.ts`) with its rules handed out by `household.ts` or `mansion.ts`. A new room is written by one of the three scripts that make `interiors.json`, painted by an art pack in `client/interiorart/` and listed in its `loader.ts`. The notes on each are in section 3.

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
│   ├── lost.ts / grove.ts / moon.ts / imperishable.ts   # The bamboo, the corridor, the moon, Imperishable Night
│   ├── whip.ts / somen.ts / treasures.ts / wani.ts / courage.ts   # Rules of the outings (see `client/outings.ts`)
│   ├── bell.ts / season.ts / mochi.ts   # The bell and its hundred and eight; days of the real calendar; what sticks to what
│   ├── nether.ts / spring.ts   # The stairs and Hakugyokurou; the day spring was taken
│   ├── household.ts            # Eientei's referee: hands everything to hares / cloth / pillows / wraps / keeps (.ts)
│   ├── mansion.ts              # The mansion's referee: hands everything to fold / dinner / mirror and, in the library, letters / paper / trolley, and, for the sisters, fate / nobody / bats, and upstairs orb / waltz (.ts). `maids.ts` is a clock, `qi.ts` is outdoors
│   ├── stilts.ts / ants.ts / smells.ts / rhizome.ts   # The habits of the forest: rules (client modules of the same names)
│   ├── eaten.ts / village.ts / hakutaku.ts   # Keine: what she eats, the village she hides, the full moon (client modules of the same names)
│   ├── duo.ts / brink.ts / clonk.ts / instant.ts / needle.ts   # The night itself: two as one, the moment before, the false moon, a borrowed instant, the clock (client modules of the same names)
│   ├── campus_games.ts / field.ts   # The referees of university life, and what they may ask of the campus
│   ├── borrow.ts / rollcall.ts / cheer.ts / project.ts / bodies.ts / freshers.ts   # One set of rules each (client modules of the same names)
│   ├── carrier.ts / coat.ts / toad.ts / snowball.ts   # Several people in one thing that moves, and the three things
│   ├── sunball.ts              # New Year's morning: the sun, and who is under it
│   ├── takarabune.ts           # The treasure ship: her course, her crew, and how long she stays up
│   ├── heads.ts / puffball.ts   # Heads that come off; people on strings
│   ├── houses.ts / legs.ts      # Which houses do not stay put and where they are now; how one walks, and where it may sit
│   ├── hands.ts                # What a terminal may do to people: haul, pipe, signal, fork, train; who is left in peace
│   ├── trails.ts / quake.ts    # Grass that people wear down, and how it grows back; Tenshi, her crack, and who is in it
│   ├── ferry.ts / satori.ts / dream.ts   # Komachi and how wide the river is; who may be read, and by whom; Sumireko, and what is loud
│   ├── tenchi.ts               # Seija's table: who holds on, who has fallen, and when it rains them
│   ├── slips.ts                # Ran's slips: what sets one off, what it does, who notices, and when she has had enough
│   ├── sled.ts / sled_way.ts   # Cirno's sled: who sits where and what follows from it; where everybody belongs, and the way there over the lake
│   ├── panic.ts                # The morning nobody woke Yukari: what stops, and in which order it starts again
│   ├── knife.ts / backdoor.ts  # A breakpoint in the road; a door in somebody's back
│   ├── carpet.ts / crows.ts / teatime.ts   # What Remilia expects of a corner; five slices in any order; what a cup of tea depends on
│   ├── mats.ts                 # Yukari's house: a hundred rooms, twelve mats, and which of them Ran takes up next
│   ├── digits.ts               # New Year mochi: who has had how many, who is carried, who comes running
│   ├── daruma.ts               # Promises: who has made which, how often it was broken, and Marisa's, for forty seconds
│   ├── queue.ts                # New Year: the queue at the donation box, and how far the first of it goes
│   ├── noodle.ts               # New Year's Eve: one noodle, along the path of whoever has the end, and what is on the other one
│   ├── tug.ts                  # New Year: the rope across the pond, who holds it, and whose year it is
│   ├── kotatsu.ts              # New Year: who sits where, which way it goes, the mandarins, and who is asleep under it
│   ├── sweep.ts / after.ts     # Orin: who holds whose hand, and who gets to stay; two people on one plank
│   ├── tty.ts                  # The few numbers a terminal may send: typing, wake, sit, report
│   ├── linkcode.ts / keepsake.ts   # What goes into a link: bytes with a sum; a lap, a letter
│   ├── newyear.ts / leap.ts / past.ts   # When the year turns, for whom, and what comes after what; who is not on Earth; who was left behind
│   ├── yule.ts                 # Christmas: the globe, the sleigh's timetable, who opened what
│   ├── setsubun.ts             # Beans, Suika, and eight of her
│   ├── toys.ts                 # Toys both sides agree on: relayed events, flight arcs, geyser and nap clocks, disguises
│   ├── presence.ts             # Duty hours of everybody with an indoor post: one copy of each character at a time
│   ├── indoorNpc.ts            # Indoor NPC patrol & ambient chat simulation
│   ├── grid.ts                 # TownGrid walkability, occupancy claims & bounded A* pathfinding
│   ├── interiors.ts            # Interior zone schemas (34 rooms: 13 halls, 8 beyond the bamboo, 2 in the Netherworld, 10 in the mansion, Yukari's house) + runtime loader (`registerInteriors`)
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
│   ├── renderer3d/             # The HD-2D view (lazy): terrain, entities, characters, transit, weather, fx, toys
│   ├── interior.ts / interactions.ts / lost.ts   # Rooms, what `E` does, and finding one's way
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
│   ├── grove.ts / canopy.ts / trial.ts / moonwalk.ts / imperishable.ts   # Bamboo, Eientei and the long night (lazy)
│   ├── outings.ts              # `Outing`, and the loader (`ENTRIES`) for every outdoor toy that is a lazy module of its own
│   ├── parts.ts / house.ts / mansion.ts   # What the two houses share, and what each is furnished with (lazy)
│   ├── hare_row.ts / accidents.ts / ward.ts / again.ts / floors.ts / pillow_fight.ts   # Eientei, thing by thing
│   ├── fold, dinner, mirror, maids, qi, letters, paper, trolley, fate, nobody, bats, orb, waltz (.ts)   # The mansion: the same names as their rules in `shared/`
│   ├── banister.ts / over.ts / waltz_band.ts   # The mansion, client only: the banister, the flight over the lake, the orchestra
│   ├── hare_art.ts / maid_art.ts / yule_art.ts   # Rabbits, fairy maids and Christmas, drawn in code
│   ├── nether.ts / crowd.ts / shade.ts / link.ts   # Hakugyokurou; from inside a carrier; people who are not here; links
│   ├── legs.ts / report.ts      # The walking house; what others see of a terminal, and what `sudo` leads to
│   ├── hands.ts                 # The glove, the bamboo, the nap, Suika and the train, as everybody sees them
│   ├── trails.ts / quake.ts     # Bare earth, and what walks along it at night; Tenshi, the crack, necks
│   ├── ferry.ts / satori.ts / dream.ts   # The boat and what floats past it; thoughts; six stories, cut off in the middle of a w
│   ├── tenchi.ts / tenchi_sky.ts   # Hanging, swinging and falling; and the sky, a canvas of its own over the map
│   ├── slips.ts / slip_desk.ts / slip_art.ts / slip_sound.ts   # Paper on backs; the table; what is brushed on it, and people bowing; bells and sneezes
│   ├── sled.ts / sled_art.ts / sled_lines.ts / sled_sfx.ts   # The row, the jizo, the ice and the heap at the end; planks and snowmen; who says what; knocks and a cork
│   ├── panic.ts / knife.ts / backdoor.ts / carpet.ts / crows.ts / teatime.ts   # The client half of each
│   ├── mayohiga.ts / loosemat.ts   # Ran, Chen, Yukari and the way down; the mat on the grass
│   ├── digits.ts / digits_art.ts / digits_lines.ts / digits_sfx.ts   # Wheels and beards; every look at every age; what they say; what one hears
│   ├── daruma.ts / daruma_art.ts / daruma_lines.ts   # What rolls after us and hits us; a round thing with a face, any size; what there is to give up
│   ├── queue.ts                # Shoves, legs in a donation box, Reimu with somebody by the ankles
│   ├── noodle.ts               # The pot, the noodle and its curls, being reeled in, foreheads, Yuyuko with her mouth full
│   ├── slurps.ts               # What a noodle sounds like
│   ├── tug.ts                  # Both rows, the rope in straw, what is left of the numerals
│   ├── kotatsu.ts              # A quilt, heads round the edge of it, two feet in socks, and the way down
│   ├── sweep.ts / after.ts / tones.ts   # Arms, the flame, the barrow; the plank and Parsee; single notes for both
│   ├── diary.ts                 # What one has been up to today: Aya prints it, Komachi weighs it
│   ├── tty/                    # The terminal (lazy): syntax, shell, files, tools, programs, screens (whole-glass programs), wrapped, world (what is on the disk), pane, tree and mux (`tmux`), window
│   ├── leap.ts / past.ts / bygone.ts   # Midnight, whoever was left behind in it, and the colour they are
│   ├── yule.ts / yule_sky.ts / sunrise.ts   # Christmas, and what covers the whole screen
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
│   │   ├── workshops.ts        # Seven-Day Lab, Kappa Workshop, Bunbunmaru Tengu Press
│   │   ├── phantasm.ts         # Phantasm Hall
│   │   ├── bamboo.ts / bamboo_art.ts / garden.ts / corridor.ts / futons.ts / moon.ts   # Beyond the bamboo
│   │   ├── nether.ts           # The stairs and Hakugyokurou
│   │   ├── mansion.ts          # The hall, gallery, dining room and kitchen of the Scarlet Devil Mansion
│   │   ├── stacks.ts           # Its library and the vault
│   │   ├── sisters.ts          # The salon and the cellar
│   │   ├── ballroom.ts         # The ballroom, and the lake as seen from above
│   │   ├── mood.ts             # What the art packs need to know every frame, written by the parts
│   │   └── pixel.ts / floors.ts / types.ts   # Tools: dots and grain, boards and mats, the shape of a pack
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
├── draw_toys.py                # Kogasa's umbrella, the tanuki and his leaves
├── draw_places.py / draw_bamboo.py / draw_rides.py / draw_tewi.py / draw_wriggle.py / draw_hakutaku.py / draw_tenshi.py / draw_missing.py / draw_seija.py / draw_orin.py / draw_tug.py   # Gap Stations; bamboo; rides; Tewi; Wriggle; Keine with horns; Tenshi; Komachi, Satori and Sumireko; Seija; Orin and Parsee; Saki and Yuuma
├── build_giant_rig.py          # Cuts the statue into limbs, and writes src/client/giant_rig.ts
├── subset_fonts.py             # Cuts Shippori Mincho down to the characters the game shows
├── clean_cutouts.py            # Clears matte colour left inside sprite cut-outs; run before pack_atlases.py
├── process_touhou_characters.py / regame_char_pipeline.py / sprite_pipeline.py   # Raw art (in assets_raw/) to character sheets
├── generate_touhou_world.py / generate_touhou_characters.py / generate_touhou_dialogues.py
│                               # First drafts, long since edited by hand. They refuse to run without --force. `touhou_lore.json` is their source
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
├── lost.test.ts, grove, moon, imperishable, outings          # The bamboo, Eientei and what is played there
├── bell.test.ts, mochi.test.ts, digits.test.ts, daruma.test.ts   # The bell, New Year, sticky mochi, two digits, promises
├── household.test.ts           # Eientei: the rabbits' day, the floor, lights out, bandages, what Kaguya keeps
├── mansion.test.ts             # The maids, the fold, dinner, the mirror, Meiling's finger, a walk through the house, and the library: words, pages, the trolley, and the sisters: fate, the pictures, nine bats, and upstairs: the ball of dark, the waltz
├── forest.test.ts              # Stilts, ants, smells, the root, and Wriggle at home
├── night.test.ts               # Two as one, the last instant, dents in the moon, who is moved in no time, and who holds eleven
├── keine.test.ts               # Her calendar, what she eats, who is not at home, and what goes back where
├── nether.test.ts, spring.test.ts                           # The stairs, dinner, Myon; the stolen spring
├── university.test.ts          # The race, roll call, cheers, the group project, the swap, leaflets
├── five_toys.test.ts           # The coat, the toad, the snowball, heads, the puffball; no two toys want X in one place
├── legs.test.ts                # Where a house may sit, that nobody is cut off by it, rope and roof, its door, and what a terminal may ask
├── hands.test.ts               # Who is moved, where to, who is left alone, and that nobody is in two places when fetched from indoors
├── trails.test.ts, quake.test.ts   # Wear, regrowth, and residents who prefer a path; who falls in, who pulls, and that everybody gets out
├── tenchi.test.ts              # The table: once a day, nobody is left in the sky, and who may put it back
├── slips.test.ts               # Slips: a chain down the queue, a minute and no more, copies and their end, legs given back
├── sled.test.ts                # Eight seats, every way there is from them, and nobody left on a roof
├── panic.test.ts, inside6.test.ts, inside7.test.ts, mats.test.ts   # The order of the morning; knife and door; carpet, crows and tea; that there is a floor for whoever walks straight on
├── tug.test.ts                 # The rope: in time beats often, it always ends, and everybody is put back
├── kotatsu.test.ts             # The table: two can move it, nobody is kept, everybody comes out of the gap, and it finds its way home
├── sweep.test.ts, after.test.ts, keep_apart.test.ts   # How far the flame gets, and that everybody comes back; that one can always leave the plank; that neither is in the way of anything
├── queue.test.ts               # Who moves and how far, two shoves at once, feet apart, and that everybody in line is given back
├── noodle.test.ts              # Along the path and not across, foreheads, Yuyuko, bitten through, midnight, and that everybody is given back
├── missing.test.ts             # The river, who has said yes to Satori, and what wakes Sumireko
├── tty.test.ts                 # The shell's grammar, the pretend disk, every program with nothing and with nonsense
├── newyear.test.ts, leap.test.ts, past.test.ts   # The two midnights, who is up there, and the jar
├── yule.test.ts                # When Christmas is, the globe, parcels
├── company.test.ts             # Laps and letters in links, Setsubun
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
- On static hosts (`*.github.io`, `*.pages.dev`, `*.netlify.app`, `file://`, or `?solo=1`), `NetClient` instantiates `LoopbackWebSocket` (`src/client/localroom.ts`), which ticks the **exact same `TownRoomEngine`** at 15 Hz inside the browser tab.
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
- A passenger sends ride `Tow` (15) and their own positions, and repeats a `hitch` toy event every four seconds so that newcomers learn of it. The server believes `Tow` only while the one in front is within `TOW_REACH`. Every browser overrides the drawn place of passengers from the leader's trail (`Convoy`), in `riding.follow`, after `net.tickEntities`.
- Residents in the barrow are in `NpcSystem.carried`: the room moves them with the player every tick and puts them down on land when the barrow is gone. `hitch` with `a` 3 loads one, or tips everybody out.
- `seen()` in `vehicles.ts` turns the UFO into one of six drawings, by viewer, rider and time. Draw rides through it.
- `shared/train.ts` is a function of the server clock, like the parade: no messages, no entity. Passengers send `hitch` to `TRAIN_ID` (-1), and the server believes them only while `onTrain` does. Its road (`TRAIN_Y`) has to stay clear; a test holds it to that.
- `shared/giant.ts` is Hisoutensoku's walk: the server counts strokes of the pump (`GiantPump`, toy kind `giant`), tells the whole campus the moment it wakes (`at`, server clock) and tells late arrivals on joining. The rest is `giantAt(seconds since then)`. Passengers `hitch` to `GIANT_ID` (-2) and may cross buildings and water while `onGiant` holds. `client/giant.ts` (lazy) puts the body together from `hisoutensoku_rig.png` on one canvas, by whole pixels, only when the pose changes; the 3D view shows that same canvas. `scripts/build_giant_rig.py` cuts the parts out of the statue again.
- `shared/ram.ts` is a bump: toy kind `ram`, `to` whom, `a` = way and speed (`packRam`). The server checks reach and a rest per pair and passes it on; the browser of whoever was hit moves its own player (`client/scrum.ts`), by mass, and over free ground only (`tumble`). `Ride.Feet` (16) is a local-only ride for charging in the ring and for sliding on ice. It must never be sent: the ride field has four bits.
- `shared/strays.ts`: a bench on the run is `benchAt(gallopOf(i), seconds since it left)`, the same everywhere. Passengers `hitch` to `benchId(i)` (-10 and down). The original leaves `objectList` through `host.away`, which raises `awayVersion`: the prop indexes follow it, the terrain does not.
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
- Characters with an indoor post exist as two entities (indoor and outdoor), but only one is ever *present*. `presence.ts` holds the hours; `TownRoomEngine.updatePresence` flips both sides in one call, and only while no player can see either. Skip `absent` NPCs in any new loop over `npcSystem.npcs` or `indoorNpcs.list`.
- `tests/presence.test.ts` runs a whole campus day and fails on a doubled or missing character. A new indoor post needs an entry in `INDOOR_HOURS`. Keine must stay outside until homeroom ends at 10:15.
- `beat` on a fixed NPC in `config.json` is a list of tiles to potter between (Reimu's sweeping). Vampires (`SUN_SHY` in `npc.ts`) keep to the lakeside by day and never ride by daylight at boot.
- `src/client/habits.ts` is drawing only, shared by 2D and 3D: roof perches, the parasol, the broom, Meiling's nap. A perched character keeps their tile on the server, so `main.ts` leaves that tile unclaimed and sends clicks on the roof to it.
- There is no shared pool of chatter. A character says their own lines (`skits.ts`) or nothing. Signs are written in the voice of whoever would have put them up; no brochure copy.
- `generate_touhou_interiors.py`, `build_lost.py` and `build_mansion.py`, in that order, reproduce `interiors.json` byte for byte. Change indoor text in both the script and the file.
- The dragon statue's eyes follow `weather.dragonEye()`: white clear, blue rain or snow, grey cloud, red incident. In clear weather they are wrong about three days in ten, on purpose.

### Toys
- `{ t: "play", k, … }` is the only message toys use. `TownRoomEngine.relayToy` accepts the kinds in `TOY_KINDS`, checks and rounds every number, allows one per 250 ms and passes it to whoever is in view. It never carries text and never moves anybody. Anything other than a flight happens where the server says the player is.
- What a toy *looks* like is decided on each screen from shared pure functions (`flightShape`, `geyserAt`, `napAt`), so an eruption or a nap is the same moment for everybody without a message.
- `src/client/toys.ts` holds the state. `collect()` returns the frame's billboards (flyers, umbrellas, smoke, water) and both renderers draw that one list; add new effects there, not in a renderer.
- A flight is a series of legs in `transport.ts` (`leg` / `endLeg`): a rift, a roof or water at the end starts another one. Only the last landing is sent as `transport`. Use `throwPlayer` to launch somebody (yourself only).
- Looks from `DISGUISE_BASE` (240) up are things. Use `lookSprite(skins, skinIdx)`, never `skins[i % n]`, to turn a look into a sprite.
- `signatures.ts` (lazy, about 16 KB built) holds the 29 powers. `show` is drawn on every screen from a position, a facing and a 6-bit seed; `act` runs only for the owner and moves only through `SelfMoves`, which picks free tiles. Tests throw every power from all over the map and fail on a landing in a wall.
- `toys_rough.ts` holds the heavier toys. Ice: `slide` works out the whole run and flies it as `Flight.Ice`; a `bump` is only a message, and the other browser decides to move its own player, and only if that player asked to be frozen. Size is cosmetic, apart from the catapult's `reach`. Pitfalls belong to the server (`mayDig`, `springTraps` in `room.ts`): one each, ten minutes, never by a door, a stop, a post or the spawn; the hop is drawn, nobody is moved.
- `shared/hideseek.ts` is the referee for hide and seek: one game at a time, driven by `room.ts` through `SeekField`. It decides who is found; taking the leaf off is up to the browser of whoever was.
- `shared/parade.ts` is a function of the campus clock, so Suika is drawn by each browser and is not an entity. Whoever stands in the line has a lantern (`inParade`), with no message. Residents join through `NpcSystem.errands`, which overrides their day until it is deleted; use `isFree` before giving anybody one.
- `shared/sumo.ts` and `shared/potato.ts` are referees like hide and seek, told of every bump by `room.ts`; `client/brawl.ts` (lazy) is how both look. A wrestling resident is held by `NpcSystem.carried` with `WRESTLING` (-9), which is nobody's barrow.
- `shared/pranks.ts` and `client/pranks.ts` are the rope, the washbasin and the finger; `client/tabletop.ts` is the tiny campus. `client/squash.ts` flattens people, for these and for Hisoutensoku.
- A jizo's place is worked out on each screen from where its owner has been. For the owner it only moves while they look the other way.
- `shared/frost.ts` counts what Cirno is told (`praise`) and freezes the lake. While it is frozen, `TownRoomEngine.stands` and `ToyBox.ice` are the ground; use those and not `isWalkable` for anything that may happen on the lake, and `grid.isTaken` rather than `isBlocked`, which calls all water blocked. The server allows `THAW_GRACE_SEC` more, so that each browser can fish its own player out.
- `shared/lost.ts` is the way through the depths (`stray`: where a door really leads, asked by server and browser alike). Its rooms, the corridor and the moon are written into `interiors.json` by `scripts/build_lost.py`; edit the script and run it again.
- `shared/grove.ts` and `shared/moon.ts` are the bamboo (shoots, the shining stalk, the duel, all from the server clock) and the corridor's loop and light feet. `client/grove.ts`, `trial.ts`, `moonwalk.ts` and `canopy.ts` are lazy.
- `shared/imperishable.ts` is the night that does not end: `longNight` and `places` are functions of the clock and the night's number, `LongNight` in `room.ts` is the referee and tells late arrivals how many hours are back. The clock only looks stopped: campus time, classes and buses go on underneath. Who sees what is `eyesOf`, decided in the browser, so it is a game and not a secret.
- `client/outings.ts` is the loader for games that are modules of their own (`whip`, `somen`, `treasures`, `wani`, `courage`, each with its rules in `shared/`). A new one implements `Outing` and gets a line in `ENTRIES`; `ToyBox` does not need to know. `occupied()` keeps bamboo shoots from growing under people who stand still on purpose.
- `shared/season.ts` says which days of the real calendar are special (`?date=12-31` in solo play). `TownRoomEngine.season` is `None` unless the host sets it, so tests do not depend on the day they run. Over the New Year `hushNights` keeps Imperishable Night away; `Vigil` in `shared/bell.ts` counts the strokes, and residents walk up as ringers (`callRingers`).
- `shared/mochi.ts`: the server only decides who is on a strand with whom (a player only by their own key, and only with somebody holding a lump out). The pull is `LocalPlayer.tug` on each end's own feet, every frame, with `Ride.Feet` underneath; `towed` is for ends that move faster than legs. Buses are anchors with negative ids, placed from the timetable.
- `shared/nether.ts` is the referee for everything in `nether_stairs` and `hakugyokurou` (class `Nether`: bodies and doodles, the sheet, dinner, Myon). The rooms are written by `scripts/build_lost.py`; the stairs repeat every `STAIR_PERIOD` rows, and the `loop` portal puts people back by that much, which `tests/nether.test.ts` checks tile by tile. Everything the player sees and does is `client/nether.ts`, one lazy module. In these two rooms and at Eientei toy pictures are drawn indoors, and they are only that room's: `ToyBox.room` is whichever `RoomView` (`client/house.ts`) we are standing in.
- `shared/household.ts` is the referee for `eientei_garden`, `eientei_corridor` and `eientei_futons`, one class for each thing one can do there. The client half is `client/house.ts` (lazy): every `Part` belongs to one room, offers an `Act`, and the lowest `rank` gets X. `hare_row.ts`, `accidents.ts`, `ward.ts` and `again.ts` are the garden, `floors.ts` the corridor, `pillow_fight.ts` the futons. What the art packs need to know (polished boards, broken vases, marks in the gravel, who is behind the paper) goes through `interiorart/mood.ts`.
- `client/parts.ts` is what the two houses share: `Part`, `Kit` and `HouseView`. `house.ts` furnishes Eientei with it and `mansion.ts` the Scarlet Devil Mansion. A part with `room: null` is there in every room and keeps what it knows between them. What the server says about a room arrives *before* the room does, so a part that belongs to one room is wiped when that room is left, never when it is entered.
- `shared/mansion.ts` is the referee for the rooms called `sdm_*`. Size in the gallery is `foldSize(x, side)`: only the door somebody came in by is sent. `toys.sizeOf` and `toys.pace` take it from there. A door marked `shut` (the dumbwaiter) opens for nobody who has not asked: it is skipped by feet and by E, and used with `host.door(id)`.
- In `sdm_stacks` and `sdm_vault` what is said in chat becomes letters (`shared/letters.ts`): the engine hands `mansion.said` the text after it has been broadcast, and only code points go out, at most 24 for a remark and 80 on the floor. `cutOf` says what a character does. After a cough up to 70 of them lie in the vault. The first event of a greeting is `Word.Fresh`, which empties the floor.
- Somebody who is a page (`shared/paper.ts`) is let through the portal `crack`; `Mansion.bars` stops everybody else. The trolley is a clock (`trolleyAt`), and only who is on it or on a shelf is sent.
- Fate (`shared/fate.ts`) keeps a promise: the server picks *how* at the last moment, from whether they are moving, in armour, flat or in nine pieces. It is not kept while somebody is busy (mirror, dome, shelf, picture): `Mansion.busy` puts it off a second at a time. It goes with them from room to room, and outlasts leaving the house until they hang up (`Mansion.gone`).
- The party (`shared/nobody.ts`): the four guests are a clock (`guestAt`), and only who hangs in which frame is sent. `mood.dark` is how dark the cellar is and `mood.eyes` who looks out of it; the art pack draws both. What changes in the dark is applied a quarter of a second into it.
- The ball of darkness (`shared/orb.ts`) is a clock: two folded lines, 22 and 14 seconds from wall to wall, so that both end together, in a corner, every 154. `mood.orb` and `mood.stares` are what the art pack draws over everybody.
- The waltz (`shared/waltz.ts`): how far the ring has turned (`turned`) and which beat it is (`beatOf`) grow with the same exponent, so the band (`client/waltz_band.ts`) needs nothing but the clock. Only the strike, who joined and who let go are sent. A dancer's own feet stand still in the middle; where they are seen is `WaltzView.spot`. `order` and the ring go by server ids, not by "0 is us".
- The ballroom window is a shut portal. `Mansion.bars` opens it for those being thrown (from anywhere, `anywhere`) and, while it is broken, for whoever walks up to it. The way on from `sdm_over` leads outdoors, to the far shore.
- Over the lake everybody's own browser does its own falling (`client/over.ts`), with `tug(…, true)` and the arrow keys mixed in by hand.
- As nine bats one has no hands: `Mansion.ask` refuses everything but `bats` and having one's fortune told. The late one is where its owner was `LATE_SEC` ago, on both sides.
- `holds()` locks the feet, and feet that are locked cannot be towed. A part that carries its player calls `host.tug(…, true)` and must not hold them meanwhile.
- The ten maids are like the rabbits: `maidAt(k, clock)`, nothing sent. In the mirror the server sends a seed and a start, and both sides work out the moves from `moveOf` and `moveAt`.
- Nine rabbits: `hareAt(k, clock)` says where each is by itself, so nothing about that is sent. The server only decides who follows whom. A row is the leader's trail read a beat later, in each browser. Rabbits are not entities, and nobody can bump into them.
- Boards are numbered within one `PERIOD` (`boardAt`), which is why polish is still there the next time round. No grip is `DriveWorld.ice`; the corridor only counts it as turning back when the feet have hold of the floor (`sliding` in `client/lost.ts`).
- Pillows and the six in the futon room are simulated on the server at tick rate, but only told as events (grab, throw, run). `Hush` is the round; whoever moves by 0.16 tiles while the door is open is `Caught`, and `Cloth.punish` hands out the buckets. The `out` portal of that room works from anywhere in it.
- Kaguya keeps positions the *server* recorded, at five a second, so nobody can hand her something that did not happen. A copy is drawn by `ToyBox.shade`; each browser decides whether it has run over its own player.
- The clinic's back door leads to the garden once this browser has reached it on foot (`rtu.eientei` in `localStorage`). It is a courtesy, not a lock: the server lets anybody through.
- `shared/spring.ts`: `springAt` says which days are white (`day % 3 === 2`, never before a night with a fake moon), `StolenSpring` is the referee. Petals are picked up by walking, decided on the server; `bumped` is called from boo, bump and ram. Youmu adds one to the tree every `YOUMU_SEC`, so a day nobody plays still ends. The snow is one canvas for the whole campus (`Outing.floor`, sixteen dots to a tile): both renderers lay it over their ground, 3D uploads it at most ten times a second. `WeatherController.lend` is weather that is not saved as the visitor's choice.
- `shared/campus_games.ts` holds the referees of the outdoor games. They all get the same `CampusField` (`field.ts`), which `room.ts` implements once: who is about, send, lift, carry, tell. A new campus game needs a class, a line there and an entry in `client/outings.ts`. `FAR_KINDS` are heard all over the campus, the rest by whoever can see it.
- The roll call (`rollcall.ts`) and the leaflets (`freshers.ts`) are functions of the server clock. The server judges the roll call, with 0.4 s for the post; each browser decides what has hit its own face and only tells the others how many (`leaf`).
- The group project runs on the server (`GroupProject.drive`), which averages four levers and sends a pose every 120 ms. Riders use the ordinary hitch, to `ENGINE_ID`, so R lets go; `Riding.carriage` places them. Residents pull at `SENSE`, less than a player, and at full strength when they have an idea. Left alone it is late about every other time; `tests/university.test.ts` drives it.
- A swapped body is a look, not a change of player: `ToyBox.skinOf` is asked by both renderers and by `host.mySkin()`, so signatures follow the body. The name stays. The borrowing race counts the body, too.
- `shared/carrier.ts` is several people in one thing that moves: they gather, the server drives, a pose goes out every 120 ms, and everybody comes out by flight or on foot. `Coat`, `GreatToad` and `Snowball` each fill in how it drives and how it ends. Riders use the ordinary hitch, to `COAT_ID`, `TOAD_ID` or `BALL_ID`, so R lets go. The client half is `CrowdView` in `client/crowd.ts`. The `Crowd` numbers in `a` are only for these kinds: a `fly` event has a flight style there.
- The coat is an inverted pendulum (`CoatWalk`): the legs step under it, the others lean, and it sways by itself. Marching straight always falls and stepping the way it tips always arrives; `tests/five_toys.test.ts` holds both to it, so run it after touching the constants.
- A house that walks (`shared/legs.ts`) is a carrier that nobody has to be in. `Whereabouts` (`houses.ts`) says where each house is; the server and every browser keep one and change the ground by it (`grid.cover`). `maySit` is asked before it sits: open ground, no road, door, stop, post or other toy, not the village (Keine eats that), and whoever stands beside it can still walk round. `moveDoor` in `interiors.ts` moves the way in, in browsers only; the server asks `legs.places.door`. With nobody on the campus everything goes home. A second walking house is one line in `HOUSES`, if its plot is five by two.
- What a terminal does to people is asked of `Hands` (`shared/hands.ts`), which answers every order (`Hand.Answer`, to whoever asked and nobody else), so a program must `await` it and say what came back. Residents are named by their look (`byLook`), because a browser does not know the number of somebody out of sight. `CampusField.fetch` has a resident out of a hall, both sides of the door in one call as in `updatePresence`, never with a visitor in there, and `truants` keeps the timetable off them for a minute. Players are only told, and move themselves; after that they are left in peace for nine seconds, except by themselves. `Outing.adrift` says where somebody is while they are carried, for their name and whatever they hold.
- **Trails** (`shared/trails.ts`): the server counts players' steps on every tile, halves the count every two real days, and tells one of eight levels per tile. It does not know what is grass; `client/trails.ts` does, and paints only there. `TownGrid.wear` makes `findPath` prefer worn tiles, so residents take to a path and keep to it, but only players wear the ground. The counts are kept in `localStorage` (`rtu.trails`) in solo play, in `TRAILS_FILE` on a server (channel 1 only, off if not set) and in the storage of the Durable Object; `remember` and `recall` are the two ends of that.
- `Outings.floors()` may return several pictures, the last on top, and 3D keeps one mesh for each canvas. The order is the reverse of `ENTRIES`, so what lies under everything goes near the end of that list.
- **The crack** (`shared/quake.ts`): `crackOf` makes the same line on both sides from a place, a heading and a seed, and it runs at `RUN` tiles a second from `at`, so nothing is sent while it runs. Only the server says who is stuck. Whoever cannot fall in just then (carried, indoors) answers `Quake.Free`. Everybody is out after half a minute, or when it shuts. Tenshi comes twice a campus day (`visits`); for a look at her, `?solo=1&time=09:51`.
- **The ferry** (`shared/ferry.ts`): a crossing is a number of strokes, and `widthOf` makes that number from what the worst passenger has on their conscience. The browser counts that itself from today's diary (`diary.ts`) with the table `SINS` in `client/ferry.ts`; only the sum is sent, and what floats past is seen by nobody else. Whoever adds a `Deed` may add it there. `Outing.afloat` makes `host.carried()` true, so nothing else takes hold of a passenger.
- **Satori** (`shared/satori.ts`) **must stay opt-in.** `client/satori.ts` listens to the chat box only between `Mind.Open` and `Mind.Shut`, and only to what is deleted; the server refuses a thought from anybody who has not said yes, and forgets the yes when they go further than `READS`, indoors or away. Nothing is stored or logged on either side. `thoughtOf` strips control and format characters. If you change what is read, change what she says in `ask()` first.
- **The table** (`shared/tenchi.ts`): `host.tip(on)` turns the canvases by 180 degrees with CSS and mirrors what is pressed on them (`CampusRendererHost.under`); the world, the keys and everything above the canvas (HUD, notices) stay as they are, which is why the arrow keys seem to have turned over too. So whoever hangs is drawn with `rot` = pi. The browser decides whether its own player holds on or falls; the server keeps the list, lifts a few residents and puts every one of them down again (`rain`, also in `emptied`). Never together with a crack: `Turnover` and `Cracks` ask each other.
- **Ran's slips** (`shared/slips.ts`): a slip is `when | act << 3 | generation << 6 | slant << 11` and nothing else goes over the wire. `notice(when, x, y, id)` is how the campus tells it that something happened; room.ts calls it for chat, horns, spells and signatures, and `nudge` for what happens to one person. Whatever a slip makes somebody do is noticed in the same way, which is all there is to a chain. Limits: 1.2 s for each slip, a token bucket of 8 a second for the campus, `COPIES` of one slip or `MOST` altogether before `call()` sends for Ran (if she is not to be had, only her sleeves come). The server moves residents (`lift`/`carry`/`drop`; those with a post are walked home); a browser moves its own player with `host.tug`, and says itself when it has been in the lake. Buses hoot when they pull out: `Hooting` works that out from the clock on both sides. Marisa and Aya are drawn on their roofs, so they have no back (`NO_BACK`). The client exports `slipsOn()` (0 is us), the words are `WHENS` and `DOS`.
- **Cirno's sled** (`shared/sled.ts`): a row of eight and a jizo, and the ninth takes the place of the jizo. `HOMES` in `sled_way.ts` says where each character (and each of Mamizou's leaves) belongs; the server finds the way and sends its corners, and both sides get everything else from `Way`, `gone` and the server clock, so nothing is sent during a ride. Keep `pace` under 15 tiles a second, or the server stops believing the passengers. A new building or playable character wants a line in `HOMES`; the test goes everywhere. Sitters hold on through `SLED_ID` (`carrier.ts`). After a wrong trip somebody sits in front of the jizo for some minutes; there is a way round her, and the test knows it.
- **One large thing at a time:** cracks, a turnover, an oversleeping Yukari and Orin each take the whole campus. `quiet` in `campus_games.ts` keeps any of them from starting while another is on. The next one of that size goes into that list.
- **Yukari oversleeps** (`shared/panic.ts`): on some mornings after the first, at `stopsAt(day)`. `Oversleeping` lifts every free resident, so nobody walks; browsers stop buses and critters themselves (`ToyHost.halt`). Parts are started in the order of `Part`, each by `NEEDED` hands at its own place; too early is `Panic.Early` and starts nothing. With nobody to do it, it wakes by itself after a while. `z` in the client is gravity, `floor` is the ground that is missing.
- **The red knife** (`shared/knife.ts`): a resident is held by `lift`, and a player holds their own feet when told to. Knives never stand near `posts()`. `Backdoor` moves residents through one point by `lift`, `place` and `drop`; the wearer's own browser is told and says nothing.
- **The carpet** (`shared/carpet.ts`): `Habits` is a two-bit counter for every way into every block, on the server, for everybody. The first right guess is made before the corner, which is the whole joke; a wrong one is rolled up again.
- **Crows** (`shared/crows.ts`): the order is drawn on arrival, and sorting is by neighbours only (`swap`), so it takes as many presses as there are pairs the wrong way round. **Tea** (`shared/teatime.ts`): `THINGS` is the graph, `lacks` the first thing missing. With no residents to spare Rinnosuke has it all in his sleeves.
- **Yukari's house** (`shared/mats.ts`): the server knows where each of the twelve mats is and who stands where; browsers draw. `Fetch` says how long Ran will be, `Here` that it lies. Nobody is moved: whoever is on no mat is told `Fall`, and their own browser holds their feet until `Here`. She lays as many rooms ahead as somebody has gone straight on, three at most, takes up the one stood on least lately, and never one with a person or Chen on it. Where people come in there is always a floor. Rooms and their furniture come from `scripts/build_lost.py`; `THINGS` has to agree with it, and a test says so.
- **What the terminal sees of a toy:** an `Outing` may have `unit` (it is going on: a line in `incidentctl` and `dmesg`) and `ails` (what is the matter with somebody: `ps`, `/proc`, `lsof`, `strace`). Give the next one both and the terminal knows it.
- **Two digits** (`shared/digits.ts`): an age is a number under a hundred, a mouthful adds eleven, and the server keeps the list. Nothing is drawn over people. `client/digits_art.ts` paints a new character sheet for every look at every age, `clothe` puts it into the `SpriteBank` under a name of its own (`characters/marisa.png#7`), and `Outing.guise` says who wears one, so both renderers, buses and rides use it without being told. The face is found by its colour; a look without one (Yukari's) gets the usual place. `Outing.gait` is how fast we walk. The beard is a chain of twelve links in each browser, and whoever's own foot is on it says so (`Digit.Yank`). A baby in somebody's arms is moved by its own browser if it is a player, and by the server if not.
- **The three-day monk** (`shared/daruma.ts`): a promise is a number into the list in `client/daruma_lines.ts` (`vowOf` a deed, `sashOf` a number), so nothing anybody typed is ever sent. It lives in `rtu.vow` with the year it was made for, and `declare()` tells the server again after a reload. `noted()` in `client/diary.ts` keeps the last deed and tells whoever `overhear`s; talking, bumping, showing off and standing about are watched by `DarumaView.habits`. The dolls are painted dot by dot for any size, turn and mood (`daruma_art.ts`), and each browser rolls them for itself. New ones go at the END of the list. Marisa is borrowed from her post and walked home; her doll is never solid and turns to glass over whoever is behind it. On the third day the second eye is painted by hand and goes on the stamp card (`rtu.kept`); from `LAKE_AT` the broken ones follow `LAKE_WAY` by the clock, without a message.
- **First in line** (`shared/queue.ts`): the server has the order and nothing else; `placeOf(i)` is where number `i` stands, residents are carried there and a player is tugged there by their own client. A shove is one event with a time on it, and every screen lets it run up the line by itself (`STEP_SEC` from back to back); the server only waits until it arrives. `power` is the number of backs behind it, all shoves that arrive within `TEETER_SEC` added up, and `fate` turns it into what becomes of the first in line. While there is somebody in the box the line keeps one place away from it (`gap`, on both sides), or they stand in front of the best picture. Players land at (-25,-23), which is on the path: nobody is in line who has not `walked` there. Reimu is drawn by the client while she shakes somebody; the resident goes on sweeping behind it, hidden.
- **One noodle** (`shared/noodle.ts`): a strand is a list of points with an end at either side, and `follow` keeps it on both sides of the wire from where people walk: a new point every `GAP` tiles for whoever walks, and off with the points they pass while they eat. A player who slurps is pulled by their own client from point to point (`host.tug`), a resident is carried along by `eat` on the server; `Noodle.Lies` sends the whole list every two seconds, in case somebody has seen it differently. Two players are always put on the same one, even if Yuyuko has to get up again for it, as long as she has not begun. She begins after seven seconds, or as soon as one slurps, and `appetite` gets faster than anybody can walk. The curls are a displacement that depends on the place and not on the distance along it, or the whole noodle would wriggle whenever an end moves. After any end of it the client swallows `X` for a moment ("Full"): people slurp with all their might, and the same key is Master Spark. Seija does not turn the campus over in the New Year season, it would be in the middle of dinner; Tenshi may still shake it, and then the pot is put away until she has gone. `hushNights` is also called by the client (`outings.ts`): on a server it had only been told to the room, and the fake moon took the village away on screen.
- **The sun** (`shared/sunball.ts`, New Year's morning): the server rolls it and works out who leans on it and who is in front; players only ever walk, and are held against it or shoved aside by their own browser (`pulls` and `host.tug`). `Lie` is the campus as a ball three tiles across sees it: which tiles it fits on, and how far each is from the vent (`geyserAt`), with a detour round the back of buildings, where nobody would see it. It starts when `eve.struck` is set (at `BELL_BY` if nobody counted), sets `eve.risen`, and is up by `SUN_BY` whatever happens: untouched for `PATIENCE`, Okuu wakes up and does it herself. The day round it is `host.daylight(at)`, one `Daylight` in `client/weather.ts`: 2D cuts a hole in the night, 3D borrows a point light. The sunrise itself is the client's `host.sky`, given back when the ordinary morning has caught up. `client/solar.ts` paints the ball. A tan is a derived sheet (`#tan` in `client/sprites.ts`), as the other derived sheets are.
- **The treasure ship** (`shared/takarabune.ts`): where she is, how high and how full of sky all follow from the server clock and two numbers, `at` and `sink` (`shipAt`, `skyIn`), so nothing is sent while she sails. A ladle and a friend overboard move `sink`, up to `EXTRA_MOST` and never past `SHIP_BY`. Whoever is aboard holds on to `SHIP_ID`, a carrier like the sled, and really is where the ship's shadow is. `Ship.Down` is the only way off: the server picks free tiles, the browser of whoever falls puts them there at once (`thrown`, `elsewhere`) and draws the four seconds in between; `hold.left` turns every other way of letting go into the same thing. She counts as `busy` from the moment the sun is up, so that nothing else for the whole campus starts in between, and she does not put out after `LATEST`. In the browser the ship is one picture, painted every frame by `Portrait` in `client/takarabune_art.ts` with everybody in it (leaning, flooding and going under are one transform and one clip), and drawn as one board, which is why boards now also upload a canvas whose `rev` has changed.
- **The rope at New Year** (`shared/tug.ts`): once a campus night, from half a minute before midnight, in `Season.NewYear` only. The rope is one number (`p`, tiles to the north) and a speed, sent on every shove and slid in between by `slide` on both sides. Each row shouts on its own clock (`shoutAt`, half a beat apart); a browser sends how far off the shout it was, and `worth` makes of it what it is worth. Rubber: before `EARLY` whoever leads gets less out of it, after `LATE` more, so that it takes 15 to 35 seconds. `night` hashes a small lead for one of them; that is why pulling in time matters. Residents with a post (`KEEPERS`, Cirno first) are set back on it by `back`. `kept` is the only thing left over: Saki has won, there is a sign, and `greet` says so until the next midnight. Houses do not sit down on `LANE` in the season. The place was not a matter of taste: nowhere else on the map is there water with seven open tiles on both banks and no road. For a look, `?solo=1&date=12-31&time=23:15`.
- **The kotatsu** (`shared/kotatsu.ts`): a `Carrier` in `Season.YearEnd` and `Season.NewYear`, from its own id (`KOTATSU_ID`), and it runs whenever a player is near its place, so that there is always somebody in it. `REGULARS` are fetched only if nobody is with them, and go back to their posts (`back`) when it stops, or when somebody comes to see them there. Everything a browser has to know is one number in the pose (`pack`): which way round, where the bowl is, how much is peeled, and whether the seventh pair of feet is there. Slots are fixed to the table and turn with it; slot 6 is hers. `council` counts who leans where, `pace` is what two are worth. The same way tapped five times is a struggle (`wriggle`), held it is a lean. The dream has four stages on the server clock (asked, answered, `GAP_AT`, `LAND_AT`); the landing is told at both ends, every browser takes its own player there with `elsewhere`, and until they have had time to arrive nobody is counted as lost. `PLACES` are where it can come out, each with its bowls; `fits` keeps it off posts, walls and the fog, and on a road it hurries. Empty, it walks home, or falls through once more if there is no way. Orin does not come while somebody has their legs in it near her post (`about`).
- `CrowdView.tick`: a browser that has stood still for half a second itself does not take the silence for the end of the ride. Before, a slow machine threw its own player out of every carrier.
- **Orin** (`shared/sweep.ts`): hands are pairs of ids, and the post is number 0. `reached` walks them from the post, and is the whole rule: friends who only have each other are not reached, and Koishi (`hollow`) passes nothing on. The server works it out once, at the whistle, and sends one list (`Sweep.Whistle`): who is kept and how many hands along, then who is not and where they will land. Everything after that is `schedule` on the server clock, so every screen freezes, lights and sweeps in the same moment. During the call residents are carried and pull at each other's arms (`walk`); players walk on their own feet, and an arm longer than `TEAR` comes off. Only somebody who has taken a hand, or has been in the ring for `JOINED_SEC`, is collected. She never comes during a crack, the turned table or a long night: `Cracks`, `Turnover` and `Collection` ask each other. She comes by herself twice a day (`rounds`), and only for somebody who is as good as at the post: she takes up to nine residents, and other toys need them. The ring keeps clear of where people arrive. For a look, `?solo=1&time=09:10` and the whistle.
- `onTheWay` in the same file finds a resident for a game that needs one: somebody free whom nobody can see, or somebody indoors, set down just out of sight and sent. Both of these toys use it, because on an ordinary afternoon hardly anybody is free.
- **After you** (`shared/after.ts`): a resident mirrors each step after `REACT_MS`, and after `KNOWS` steps goes by your rhythm (`beat`) and not by your feet, so whoever breaks it has `GAP_MS` to slip past. Holding back, Shift+X, `PATIENCE` shoves from behind or `DANCE_SEC` end it in any case. The plank is a picture over water and nobody ever stands on it: whoever is on it is drawn by the toy, and moved to the bank afterwards.
- **Sumireko** (`shared/dream.ts`) comes at `naps`. The server knows only which story it is and when it began; the words are in `client/dream.ts`, and a test checks that each line fits its time. Whatever is loud calls `dreamer.noise`: chat (`loud`), signatures, fireworks, horns, rides close by.
- The terminal (`client/tty/`) is a toy from end to end: files are objects in memory, programs are functions in `tools.ts` and `programs.ts`, and nothing typed is evaluated or sent. All it can ask of the server is in `shared/tty.ts`. What it may do to the campus on its own screen is the `Campus` interface, filled in by `window.ts`. A new command is an entry in `programs.ts` and is in `/bin` by itself. Some of it is untidy on purpose, and `tests/tty.test.ts` keeps it so: please do not "fix" the permissions, and do not write down here what they lead to.
- One `Pane` (`tty/pane.ts`) is a glass, a line to type in and a `Shell`; `window.ts` is the box round them and what they may do to the campus. `mux.ts` cuts the box into panes: `tree.ts` says where each is (pure, tested), panes lie absolutely in one element and are never moved in the document, so they keep their focus and go on running when nobody is attached. Keys go to `Mux.takes` first and to the pane after it. A program that wants the whole glass (`screens.ts`) asks for keys one at a time with `io.read` and `io.key`, inside `whole()`, which gives the line back however it ends; the names it passes are the buttons under the glass on a phone. Some things in there are only there on some days of the year (`campus.yule()`; `?date=12-25`): do not list them either.
- `shared/ants.ts` is a carrier on a rail: `antAt(s)` is the way from the moss to the nest, and the number in each pose holds both what the ants are trying and how far along they are (`readGauge`). Whoever is tiny does fit, and comes out at `BACK_DOOR`. Wriggle is sent ahead of the procession and speaks through `Crowd.Say`.
- Wriggle is in `LOCALS` (`shared/routines.ts`): residents there wander within a few tiles of one spot, start the day there, and never take the bus or the cable car. They need no entry in `ROUTINES`.
- `shared/stilts.ts`: joints are counted from tiles walked on the server. Falling is an ordinary flight (`Flight.Topple`), and the poles are drawn with the same `flightZ`, so change both or neither. `ToyBox.lifted` keeps the camera at the height of the head in both renderers.
- `shared/smells.ts`: a grill has a heat that fans raise and time lowers, and `handReach` and `pullOf` follow from it. With both hands on somebody, `pullOf` swings by the server clock, and the hotter grill wins in the end. The server only says who is held; each browser pulls its own player (`pulls`), residents are sent. Mokou fans back when somebody fans Mystia's.
- `shared/rhizome.ts`: only the moment of a shake is sent. Where a hump is (`humpAt`) and where two meet (`meeting`) are functions of the server clock, and each browser jolts what stands there (`ToyBox.jolt`, `joltPx` for buses). A jolt is a picture; only a meeting launches anybody.
- Keine's nights come in threes (`moonNight` in `shared/eaten.ts`): false moon, full moon, plain. She is hungry by day and on plain evenings, hides the village under the false moon, and marks under the full one. `tests/keine.test.ts` fails if two of these ever overlap, or if she is indoors for one of them.
- Being eaten is a picture. The server only says what and when; the bus keeps its timetable, the bench its tile, the rider their speed. `LiveBus.gone` hides a bus in both renderers and `EatenView` draws who is on it; `unmade` in `vehicles.ts` does the same for rides; `host.vanish(who, ids)` takes things out of the world index and leaves walls and doors alone. `Outing.nowhere` hides the door markers.
- `CampusField.coax` is `send` for somebody with a post to keep, like Keine. Whoever uses it has to lead them home and then `dismiss` them.
- `CampusField.lift(id, true)` also picks up somebody with a post, on the same terms as `coax`. `Instants` keeps their posts and walks them back.
- `shared/instant.ts`: the instant exists only in the browser of whoever has it. `host.still` freezes entities, buses and critters there; everybody else plays on. The server keeps the wishes and tells everybody at the end, residents are put there, and each player's own browser decides whether it can go (`host.elsewhere`). Never tell anybody before the end, or somebody is held.
- `shared/needle.ts` is a carrier that does not move. The hour and how hard somebody pulls are in the number of each pose; the grip is kept by each browser for its own player. `eleven` is heard by the whole campus. Only the sky and the clock pill wait (`host.sky`, `host.stopClock`): timetable, classes and buses go on underneath, so nothing has to catch up afterwards.
- `shared/duo.ts` is a carrier with two seats and two sets of rules. The key counts as held from `Crowd.Act` 1 to `Crowd.Act` 0, so `DuoView` listens for the release itself. Whoever `runnerOf` picks has the key; ask it, not the order of seats.
- `shared/brink.ts`: whether something is about to hit us is only known in our own browser (`Pranks.coming`, `BrinkView.traffic`), so that is where the timing is judged. `Outing.urgent` gives X to whoever needs it now, before every other toy and even in a catapult. `Outing.spared` is asked by the basin, the finger and the ram before they hit us.
- `shared/clonk.ts`: a night's dents are kept by the server and told to newcomers. The sky moon is an element over the canvas, like the one of Imperishable Night, which it covers with its dents; `body.moonless` hides that one once the moon has come off. Where it rolls (`moonAt`) is a function of the clock, along roads: a test walks the whole way.
- Whatever one is inside of gets X before everything else outdoors (`Outings.urgent`), or Koishi's telephone takes it.
- `HORNED` in `shared/toys.ts` is a look nobody can choose: only `wears()` gives it.
- A head that is off (`heads.ts`) and a person who is round (`puffball.ts`) are states kept by the server. The body still walks with its own browser; `Outing.gaze` says where the camera looks instead. Whoever holds a string only lends their position, and the browser of the round person follows it. The wind moves only that person, and only over ground the server allows.
- **Links** (`client/link.ts`, `takeLink` in `main.ts`): `#thesis=`, `#lap=`, `#crane=`. Everything is after the `#`, so no server ever sees it, and a refresh returns to campus. `shared/keepsake.ts` refuses what is too long, too far or mangled. A lap is ridden again through `Lap` (`splitsOf`) before anybody is asked to beat it; that keeps out nonsense, not a determined liar.
- Whoever comes out of a link is only drawn, by `ToyBox.shade` (pictures in `client/shade.ts`). They are not an entity, nobody else sees them, and they walk through walls. A letter records positions five times a second, chat lines and signatures; playing a signature goes through the same code as somebody else's, with an id nobody has (`GUEST`).
- `shared/yule.ts` (24 to 26 December, **by UTC**: `seasonAt` treats Christmas apart from the other feasts, which go by the local date). Anybody may shake the globe, one shake every 24 s for the whole campus; if nobody does, somebody outside does it (id 0, Yukari) 50 s after the first student arrives and then every seven minutes. The server only says who, when and which way. `yule_sky.ts` draws hands and face on one DOM canvas over both renderers and turns `#game`, `#game-3d` and the 3D HUD with a CSS animation (none under reduced motion); notices are hushed until the face has been seen. The sleigh and the falling parcels are functions of the clock (`sleighAt`, `dropSec`); the server keeps one bit for each parcel opened that night. What is in the globe is this screen, copied in a microtask after the frame about nine times a second, and only within 16 tiles. A `SpriteRef` whose canvas is drawn again raises `rev`, or 3D keeps showing the first picture. Things hung on a prop stand 0.1 of a tile before it, because props are sorted two pixels lower than solids.
- **The turn of the year** (`shared/newyear.ts`): there are two midnights. The campus has one every sixteen minutes, and its night runs in order: noodles until 24:00, the tug-of-war, the hundred and eighth stroke, the sun, the ship. `Eve` (on `CampusGames`) carries what one part has to know about the one before: `struck`, `risen`; a night goes from noon to noon (`nightOf`), also for a tab that was asleep. `quiet` in `campus_games.ts` says which of the big things wait for which. The other midnight is the real one, by the clock of whoever is looking: `turnOfYear()`, `newYearIs()`, `feastDay()`. `Season.YearEnd` is the 30th, on which only the slow things are out; `festive()` is both. To see the real one with several players, run the server and the pages with a shifted `Date`.
- **Not on Earth** (`shared/leap.ts`, `client/leap.ts`): each browser jumps by its own clock, and tells the server only that it is still up there. A browser says `Leap.Call` when its midnight is less than two minutes away; `Leaps.busy` then keeps whole-campus events away (it is in the `quiet` list), and a few residents come over.
- **Last year's you** (`shared/past.ts`, `client/past.ts`): kept in `localStorage` under `rtu.past`, the ten seconds as a `Letter` (`keepsake.ts`). The server only passes on where they stand, and who has their sleeve. `client/bygone.ts` draws anybody in the colours of an old photograph.
- `shared/setsubun.ts`: Suika is moved by the server like a carrier, but nobody is in her. She is no resident and no entity. The eight small ones are a function of a seed and the clock (`impAt`); the server only decides who caught which. The day comes from `season.ts` (`?date=2-3` in solo play).
- `Outing` also has `inside` (not drawn, because they are in something), `tall` (room for the name above it) and `keyed`: what one is in the middle of gets X before what one is standing next to. Two toys must not share a place; there is a test for it.
- `Outing` can now lift people (`z`), turn them (`turns`), dress them (`wears`) and be shaken off with Shift+X (`drop`).
- Crocodiles are ground (`TownRoomEngine.stands`, `ToyBox.ice`), but not slippery: that is `ToyBox.slick`. The server ignores who is under water; the browser of whoever is standing there drops them in. Noodles are the only one of the five with a referee (`Lunch`).
- `toys.solids` are toy pictures that people can stand behind; both renderers sort them among the characters. `collect()` is for what flies above everybody.
- Lines are in `toy_lines.ts`, loaded on first use. `tests/toys.test.ts` wants a startled line for every playable look.

### Danmaku Thesis Determinism
- A link is `#thesis=<card>[.<replay>]`. The replay is only trusted after `runReplay` clears the card in the reader's browser.
- `SpellSim` must stay bit-for-bit reproducible: 60 Hz steps, the quantized sine table, no `Math.sin`, `Math.atan2` or `Math.random` inside it. Any change to movement, spawning or hit sizes breaks every shared proof, so bump `CARD_VERSION` and keep the old path.
- `PARAM_RANGE` is the wire format. Append only.

### Transport Mode Server Handshake
- `ClientJsonMsg` includes `{ t: "transport", mode: "catapult" | "cablecar" | "gap" | "boat" | "bus", toX, toY }` handled authoritatively in `TownRoomEngine.onMessage()` (`src/shared/room.ts`) with walkability validation and 600ms rate limiting.

### Hands, and Lost Connections
- **Buttons and key names:** on touch screens `src/client/touch.ts` is the one place that knows. `onPress()` acts when the finger lifts and tells a hold from a tap; `inHand()` turns "Tap X" into words for people without an X. Text shown to players goes through it. `act()` in `main.ts` is both E and the round button, so whatever can be left with a key can be left with a thumb.
- **Dropped connections** come back by themselves. Only a browser that was never let in plays alone, after three tries, and says so. On every welcome `toys.outings.forget()` drops all that the room may have forgotten; carriers and referees repeat what is still true every 4 s, and `emptied()` clears a room when the last person leaves.
- **Limits:** 30 messages a second per person with 90 to spare (`room.ts`), 4 MB per request and 4 KB for the forms (`server.ts`).
- **First load:** the server and `scripts/preload_page.ts` (GitHub Pages) preload every chunk `main.js` starts with (`src/server/preload.ts`). The solo engine is loaded only by somebody who plays alone. If a chunk is missing the page says so and offers to try again.

### Rendering, Z-Sort Stability & 60fps Performance Invariants
- **Strict Total-Order Y-Sort (`src/client/renderer.ts`):** `sortDrawPool` sorts every character, building, prop, and Bamboo Forest Lunar Rabbit by `(bottomY, layer, tieKey)` using immutable `entityId` (`0` = local, `r.id` = remote/NPC) and static placement indices, preventing Shell-sort Z-fighting flicker on equal-Y overlaps or horizontal character crossings.
- **Cached Radial Glows (`src/client/glow_cache.ts`):** `outdoor_fx.ts` and `weather.ts` blit pre-baked `64×64` offscreen radial glow canvases (temporarily enabling `ctx.imageSmoothingEnabled = true` and restoring `false`) instead of calling `ctx.createRadialGradient()` or allocating `rgba(...)` strings per frame.
- **Frame Pacing & Watchdog (`src/client/main.ts`):** Focused frame gate is `9.5ms`, just under one refresh at 100Hz (smoothly supporting 60/75/90/100Hz without vsync drops while halving 120Hz → 60fps, 144Hz → 72fps, 240Hz → 80fps); unfocused tabs throttle to `66ms` (~15fps) and pause `SlowFrameWatchdog` (`windowFocused && !document.hidden`) so background windows never falsely trigger DPR step-downs.
- **Rooms are painted behind the curtain:** `roomReady()` in `main.ts` is the only way into a room, for our own step through the door and for the server's word alike. It loads, waits until the curtain has been drawn, and only then bakes. Big floors go through `Dots` (`interiorart/pixel.ts`), one small picture scaled up, and `grain()` for noise; never a `fillRect` per dot.
- **Ground is painted ahead:** after the start, `TileMapRenderer.paintAhead()` does one chunk at a time while we stand still. The whole campus fits in `MAX_CHUNKS`.
- **`SpriteBank.campusVersion`** counts only `touhou/` art. The 3D campus is rebuilt by that one, so that a ride seen for the first time does not cost a rebuild.
- **A slow start:** `SlowFrameWatchdog` also steps down after 10 s under 20 fps, for machines that never had a better second to compare with.
- **Sakuya Time Stop Parity:** Outdoor FX (`tilemap`, `outdoor_fx`, `weather`, `transport`, `busSystem`, `critters`, `spellFx`) consume `fxNow` / `dt = 0` during active Time Stop while the local player moves freely.

### Client `localStorage` Keys (`src/client/stored.ts`)
- Core session: `regame.name`, `regame.skin`, `regame.tok`, `regame.state` (plus `sessionStorage`: `regame.sid`, `regame.ch`)
- Batch 3 persistence: `rtu.weather`, `rtu.spellStyle`, `rtu.catchdex`, `rtu.passport`
- Campus life: `rtu.homeroom`
- Thesis draft and its proof: `rtu.thesis`
- Small mischief: `rtu.diary` (today only) and `rtu.mischief` = "coins,lost bits,wonder bits"
- Weekly Incident: `rtu.incident` = "week,clues,wrong,state,closed"
- 2D or 3D: `rtu.viewMode`
- Rides: `rtu.kit` (paint, charm, horn) and `rtu.lap.<ride>` (best lap and its ghost)
- Kaguya's five requests: `rtu.five`; that this browser has walked to Eientei: `rtu.eientei`
- Somebody else's lap from a link: `rtu.rival`; the biggest snowball: `rtu.snowball`

### World & Road Invariants
- Every tile across the 3-tile-wide 216-tile Grand Campus Bus Loop must remain dry/paved (`K | H | V | A | B`) and walkable (`#` in `walkable.json`).
- `Boat` navigation (`isBoatWater` in `src/client/transport.ts`) permits water (`W`), bridge deck (`B`), and bridge rail (`R`) so rowboats pass cleanly under all four campus bridges.
- **Paper and ink (`public/index.html`):** all panels share the tokens in `:root` and the `.paper` class. No emoji on screen: strings may start with one, and `src/client/seal.ts` turns it into a kanji seal or drops it. Use `sealLabel`/`setValue`, `showNotice`/`showPlace` (`notices.ts`) and `openSheet` (`sheet.ts`) for anything new.
- **Fonts:** Shippori Mincho (OFL) is cut down to the characters in use. After adding a new kanji or kana, run `scripts/subset_fonts.py`; `tests/ui.test.ts` tells you when.
- **Places:** sunflowers belong to Yuuka's garden, sakura to the shrine, gazebo and Boundary Hall, maples to the mountain. Bamboo stands two tiles deep along the avenues; keep a rabbit's tile and the trail at y = -21 free. `scripts/draw_places.py` draws the Gap Stations and groves (then run `pack_atlases.py`).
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

`.bun-version` is the Bun that GitHub builds with. Another version cuts the bundle up differently, so what was tried here would not be what goes out. After `bun upgrade`, change the file, build again and try the game; `tests/polish.test.ts` fails until the two agree.

`public/dist` is in git. Clear it before building so that old hashed chunks do not pile up.

A push to `main` runs the same three steps, adds the preload tags and deploys to GitHub Pages; a failing test stops the deployment.

GitHub runs every test file in one process, and not in the order you see here. A test that turns something on for the whole program (`hushNights`, a fake `document`, `Math.random`) turns it off again. `tests/setup.ts` gives every test the same dice, because residents walk about at random and one may stand in the way; `DICE=7 bun test` rolls others, which is worth doing now and then.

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
