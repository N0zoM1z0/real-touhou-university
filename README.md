# Real Touhou University (幻想郷立東方大学)

A playable, zero-dependency TypeScript + HTML5 Canvas 2D pixel-art pocket-world of **Gensokyo National Touhou University** — built on a high-concurrency authoritative tick engine and grounded in the lore of [touhou-university](https://github.com/N0zoM1z0/touhou-university) and the `N0zoM1z0/th01..th20` source-reconstruction ecosystem.

> **Play live on GitHub Pages:** https://n0zom1z0.github.io/real-touhou-university/  
> Runs directly in any modern browser in **Solo Campus Mode** (powered by an in-browser loopback `TownRoomEngine` with all 28 Touhou characters, autonomous bus-commuting NPCs, 11 enterable buildings / 13 bespoke interior zones, full sea-land-air transport, and playable mini-games), and scales seamlessly to **Live Multiplayer** when hosted on Bun or Cloudflare Workers + Durable Objects.

---

## Campus Highlights

### 88×56 Gensokyo University Pocket-World (227 Entities · 22 POIs)
Six themed districts radiating from **Vermilion Shrine Bridge `(0, 0)`** across **Misty Lake** and **Genbu Stream**, enriched with viewport-culled 60fps biome particles (sakura petals, Bamboo Forest fireflies, Youkai Mountain maple leaves, Magic Forest spores, Misty Lake sunlit glints & fairy frost):

| Region | District | Key Landmarks & Enterable Halls |
| :--- | :--- | :--- |
| **North-West** | **Misty Lake & Forest of Magic** | **Misty Lake Library** *(enterable)*, **Seven-Day Elemental Lab** *(enterable)*, Scarlet Clock Tower, Scarlet Academic Gatehouse, Alice's Dollhouse, Cirno's Ice Study Islet, **Phantasm Dream Gate** *(enterable)* |
| **North-Center** | **Boundary Quad & Sanctuary** | **Boundary Hall** *(3-zone enterable complex: Atrium → Sage's Gap Mezzanine → Spire Overlook)*, Myouren Bell Pavilion, Yakumo Gap Station |
| **North-East** | **Youkai Mountain Foothills** | **Kappa Joint Engineering Workshop** *(enterable)*, **Bunbunmaru Tengu Press** *(enterable)*, Moriya Shrine Sanctuary, Hisoutensoku Monument, Kappa Waterwheel |
| **South-West** | **Hakurei Shrine & Sakura Terrace** | **Hakurei Shrine** *(enterable)*, Saigyou Sakura Gazebo, Hakurei Donation Box, Torii Sandō, Yakumo Gap Station |
| **South-Center** | **Human Village & Academy Quarter** | **Mystia's Night Sparrow Dining Hall** *(enterable)*, **Hieda History Hall & Terakoya** *(enterable)*, **Kourindou Appraisal** *(enterable)*, Suzunaan Bookshop, Dragon God Square |
| **South-East** | **Bamboo Forest of the Lost & Eientei** | **Eientei Lunar Clinic & Pharmacy** *(enterable)*, Bamboo Dormitory & False Clearing, Eientei Mortar Courtyard, Rabbit Stop & Yakumo Gap Station |

### 11 Enterable Buildings · 13 Bespoke 16-Bit Interior Zones
Every interior features hand-crafted 16-bit Touhou pixel-art packs (`src/client/interiorart/`):
- **Boundary Hall Complex (3 zones):** `boundary_hall` → `boundary_mezzanine` → `boundary_roof` (`boundaryhall.ts`)
- **Misty Lake Library:** `misty_lake_library` (`mistylibrary.ts`)
- **Eientei Lunar Clinic:** `eientei_clinic` (`eientei.ts`)
- **Human Village Halls:** `mystia_izakaya`, `hieda_history_hall`, `kourindou` (`village_halls.ts`)
- **Hakurei Sanctuary:** `hakurei_shrine` (`sanctuary.ts`)
- **Arcane & Engineering Workshops:** `seven_day_lab`, `kappa_workshop`, `tengu_press` (`workshops.ts`)
- **Phantasm Dream Hall:** `phantasm_hall` (`phantasm.ts`)

### Sea-Land-Air Gensokyo Transport Network
- **Grand Campus Loop Bus (`Hakurei #1 · はくれい号` & `Kappa #2 · かっぱ号`):**
  - Two vintage Japanese commuter buses spaced 180° apart on a widened 216-tile, 3-tile-wide stone boulevard & bridge loop serving **9 named campus stops**.
  - **Autonomous Touhou NPC Commuters:** Wandering characters evaluate walk vs. bus travel cost, walk to stops, queue politely, board open doors, ride visibly inside illuminated panoramic bus windows, drop English/Japanese onboard banter, and disembark at their destination district.
  - Wave down any passing bus on the street (`E`), board from any Bus Stop Sign with live ETAs and auto-exit selection, ring the Japanese next-stop bell (`SPACE`), or hop off anywhere (`E` / `ESC`).
- **Aimable Kappa Human-Catapult** *(3 launch pads)*: 360° mouse/WASD aiming, glowing parabolic trajectory preview with green/red landing reticle, spring-recoil launch, spinning high-altitude flight, and shockwave landing.
- **2 Live Aerial Kappa Steam Cable Car Lines** *(6 towers)*: Continuous swaying aerial gondolas spanning Misty Lake and Hakurei–Bamboo ridges with rideable panoramic cabins.
- **Free-Roaming Misty Lake Lotus Rowboat** *(4 lakeside piers)*: WASD/click steering across Misty Lake and Genbu Stream — glides smoothly underneath all 4 bridges, with animated oars, V-wake foam, and `SPACE` oar dash.
- **4 Personal Ride Modes (`B` key):** Foot → Marisa's Magic Broom (+65%) → Kappa Steam Scooter (+80%) → Hakurei Yin-Yang Hover-Orb (+95%).
- **Yukari Gap Rift Swirl-Warp** *(3 secret blinking rifts)* + **4 Yakumo Gap Express Stations**.

### 28 Playable Touhou Characters & Campus NPCs
All 28 characters feature custom 16-bit 3×4 (`96×128`) sprite sheets, distinct Touhou silhouettes, and campus dialogues (14 fixed faculty/staff + 14 wandering & bus-commuting characters):
- **8 Core Faculty:** Reimu Hakurei, Yukari Yakumo, Keine Kamishirasawa, Patchouli Knowledge, Marisa Kirisame, Eirin Yagokoro, Nitori Kawashiro, Aya Shameimaru
- **20 Staff, Scholars & Students:** Sakuya Izayoi, Remilia Scarlet, Flandre Scarlet, Cirno, Alice Margatroid, Youmu Konpaku, Yuyuko Saigyouji, Reisen U. Inaba, Kaguya Houraisan, Fujiwara no Mokou, Sanae Kochiya, Suwako Moriya, Hieda no Akyuu, Kosuzu Motoori, Rinnosuke Morichika, Mystia Lorelei, Hong Meiling, Ran Yakumo, Chen, Koishi Komeiji

### Playable Mini-Games & Clean-Room Audio
- **60fps Spell-Card Danmaku Practicum** (inside *Boundary Hall*, *Seven-Day Lab*, *Kappa Workshop*, and *Hakurei Shrine*): `Shift` Focus Mode (slow precision + visible central hitbox), `Space` / `X` Spirit Bomb, Graze scoring across 4 Spell Cards (*Icicle Fall*, *Master Spark*, *Fantasy Seal*, *Wave & Particle*).
- **Kappa Engineering `thXX` & BYO Legal `thbgm.dat` Terminal** (inside *Kappa Workshop*): Links to **[TH08 Web (C++ → WASM)](https://th08-web.pages.dev/)** and `N0zoM1z0/th01..th20`, plus a clean-room browser-local audio loader for user-supplied `thbgm.dat` / `.wav` / `.mp3` / `.ogg` files (zero retail assets bundled or uploaded).
- **Synthesized Gensokyo BGM** (Web Audio Yo-Pentatonic & ZUNpet FM jukebox), **Keine's Entrance Exam**, **Hieda Chronicle Markdown Guestbook**, and **Hourai Herbal Tea / Mystia's Lamprey speed boosts**.

---

## Controls

| Input | Action |
| :--- | :--- |
| `WASD` / Arrows / Click ground | Move / A* click-to-walk (or steer Lotus Rowboat / aim Catapult) |
| `E` / Click NPC, door, bench, stop, or vehicle | Talk, enter hall, sit, wave down bus, board pier/cable car/catapult, or open station |
| `B` / HUD Ride button | Cycle **Foot** → **Magic Broom** → **Kappa Scooter** → **Yin-Yang Hover-Orb** |
| `R` | Dismount personal ride or exit active transport |
| `Space` | Ring **Next-Stop Bell** (bus), **Oar Dash** (boat), **Launch** (catapult), or **Bomb** (Danmaku) |
| `M` | Toggle minimap (click to expand interactive click-to-walk campus map with live bus loop) |
| `Enter` | Focus chat box (`Shift+Enter` newline, supports Markdown) |
| `Esc` | Stand up, disembark, close modals, or exit interior hall |
| `F2` / `F3` | Toggle live Map Editor (outdoor) / Performance HUD |

---

## Local Development & Verification

Requires [Bun](https://bun.sh/) (zero npm runtime dependencies) and Python 3 + Pillow for offline world/sprite regeneration scripts. See [`HANDOFF.md`](./HANDOFF.md) for full architecture, protocol, and maintenance notes.

```bash
bun run check   # TypeScript strict check (0 errors)
bun test        # 74 property & regression tests (~136,896 assertions)
bun run build   # Code-split browser bundle -> public/dist/
bun run dev     # Build and start live multiplayer Bun server (http://localhost:3000)
```

### Regenerating Content & Visual QA

```bash
python3 scripts/generate_tileset.py            # 16-tile 512x32 Gensokyo terrain atlas
python3 scripts/generate_touhou_characters.py  # 28 Touhou 3x4 character sprite sheets
python3 scripts/generate_touhou_dialogues.py   # 28 character dialogue JSON trees
python3 scripts/generate_touhou_world.py       # 88x56 campus map, walkability, entities & config
python3 scripts/generate_touhou_interiors.py   # 13 bespoke campus interior zone definitions
python3 scripts/pack_atlases.py                # Two-tier lossless WebP sprite atlases
python3 scripts/render_map_qa.py               # Offline QA preview & doorway overlap audit
```

---

## Legal & Clean-Room Notice

This is an unofficial fan project inspired by Touhou Project (Team Shanghai Alice). It does **not** distribute retail Touhou executables, `.dat` archives, or extracted proprietary retail assets. Optional `thbgm.dat` playback reads user-supplied local files strictly inside browser memory.
