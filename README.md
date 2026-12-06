# Real Touhou University (幻想郷立東方大学)

A playable, zero-dependency TypeScript + HTML5 Canvas 2D pixel-art pocket-world of **Gensokyo National Touhou University** — built on the high-concurrency `regame` engine and grounded in the lore of [touhou-university](https://github.com/N0zoM1z0/touhou-university) and the `N0zoM1z0/th01..th20` source-reconstruction ecosystem.

> **Play live on GitHub Pages:** runs directly in any modern browser in **Solo Campus Mode** (powered by an in-browser loopback `TownRoomEngine` with all 28 Touhou NPCs, 11 enterable interior zones, and playable mini-games), and seamlessly scales to **Live Multiplayer** when hosted on Bun or Cloudflare Workers + Durable Objects.

---

## Campus Highlights

### 88×56 Gensokyo University Pocket-World
Four interconnected districts radiating from **Vermilion Shrine Bridge `(0, 0)`** across **Misty Lake**:

| Quadrant | District | Key Landmarks & Enterable Halls |
| :--- | :--- | :--- |
| **North-West** | **Misty Lake & Scarlet Quarter** | **Misty Lake Library** *(enterable)*, **Seven-Day Elemental Lab** *(enterable)*, Scarlet Academic Gatehouse, Suzunaan Campus Bookshop, Yakumo Gap Station, Cirno's Ice Study Floe |
| **North-East** | **Youkai Mountain & Boundary Quad** | **Boundary Hall** *(3-zone enterable complex: Atrium → Sage's Gap Mezzanine → Spire Overlook)*, **Kappa Engineering Workshop** *(enterable)*, **Bunbunmaru Tengu Press** *(enterable)*, Moriya Faith & Policy Hall, Yakumo Gap Station |
| **South-West** | **Bamboo Forest & Eientei Campus** | **Eientei Campus Clinic & Lunar Pharmacy** *(enterable)*, **Mystia's Night Sparrow Dining Hall** *(enterable)*, Three-Breath Bamboo Way, Yakumo Gap Station |
| **South-East** | **Hakurei Shrine & History Quarter** | **Hakurei Shrine** *(enterable)*, **Hieda History Hall & Terakoya** *(enterable)*, Kourindou Appraisal & Lost Property, Hakurei Donation Box, Sakura Grove, Yakumo Gap Station |

### 28 Playable Touhou Characters & Campus NPCs
All 28 characters feature custom 16-bit 3×4 (`96×128`) walking sprite sheets, distinct Touhou silhouettes, and campus dialogues (with canonical faculty portraits from `touhou-university`):
- **8 Core Faculty:** Reimu Hakurei, Yukari Yakumo, Keine Kamishirasawa, Patchouli Knowledge, Marisa Kirisame, Eirin Yagokoro, Nitori Kawashiro, Aya Shameimaru
- **20 Staff, Scholars & Students:** Sakuya Izayoi, Remilia Scarlet, Flandre Scarlet, Cirno, Alice Margatroid, Youmu Konpaku, Yuyuko Saigyouji, Reisen U. Inaba, Kaguya Houraisan, Fujiwara no Mokou, Sanae Kochiya, Suwako Moriya, Hieda no Akyuu, Kosuzu Motoori, Rinnosuke Morichika, Mystia Lorelei, Hong Meiling, Ran Yakumo, Chen, Koishi Komeiji

### Authentic Touhou Gameplay & Clean-Room Ecosystem Integration
- **Playable 60fps Spell-Card Danmaku Practicum** (inside *Boundary Hall*, *Seven-Day Lab*, *Kappa Workshop*, and *Hakurei Shrine*):
  - Move with `WASD` / Arrows or pointer drag, hold **`Shift` for Focus Mode** (slow precision speed + visible central red hitbox), press **`Space` / `X` for Spirit Bomb**, rack up **Graze** bonuses across 4 cycling Spell Cards (*Icicle Fall*, *Master Spark*, *Fantasy Seal*, *Wave & Particle*).
- **Kappa Engineering `thXX` & BYO Legal `thbgm.dat` Terminal** (inside *Kappa Workshop*):
  - Links directly to **[TH08 Web (C++ → WASM)](https://th08-web.pages.dev/)** and the `N0zoM1z0/th01..th20` source-reconstruction repositories.
  - **Clean-room local audio loader:** drop your own legally owned `thbgm.dat` (or `.wav`/`.mp3`/`.ogg`) locally in your browser to stream authentic PCM audio directly via Web Audio API. Zero retail assets are bundled or uploaded.
- **Prismriver & ZUN-Style Synthesized Touhou BGM:** built-in Web Audio Yo-Pentatonic & ZUNpet FM jukebox ready out of the box.
- **Keine's Touhou University Entrance Exam**, **Hieda Chronicle Markdown Guestbook**, **Hourai Herbal Tea & Mystia's Lamprey speed boosts**, **Marisa's Magic Broom & Kappa Steam Scooter rides**, and **Yakumo Gap Express fast travel**.

---

## Controls

| Input | Action |
| :--- | :--- |
| `WASD` / Arrows / Click ground | Move / A* click-to-walk |
| `E` / Click NPC, door, bench, or station | Talk, enter hall, inspect plaque, sit, use Gap Express, or open mini-game |
| `B` / HUD Ride button | Cycle **Foot** → **Marisa's Magic Broom** → **Kappa Steam Scooter** |
| `R` | Dismount ride |
| `M` | Toggle minimap (click to expand interactive click-to-walk campus map) |
| `Enter` | Focus chat box (`Shift+Enter` newline, supports Markdown) |
| `Esc` | Stand up, close modals, or exit hall |
| `F2` / `F3` | Toggle live Map Editor (outdoor) / Performance HUD |

---

## Local Development & Verification

Requires [Bun](https://bun.sh/) (zero npm runtime dependencies) and Python 3 + Pillow for world/sprite regeneration scripts.

```bash
bun run check   # TypeScript strict check (0 errors)
bun test        # 72 property & regression tests (~130,000 assertions)
bun run build   # Code-split browser bundle -> public/dist/
bun run dev     # Build and start live multiplayer Bun server (http://localhost:3000)
```

### Regenerating Content & Visual QA

```bash
python3 scripts/generate_tileset.py            # 16-tile 512x32 Gensokyo terrain atlas
python3 scripts/generate_touhou_characters.py  # 28 Touhou 3x4 character sprite sheets
python3 scripts/generate_touhou_dialogues.py   # 28 character dialogue JSON trees
python3 scripts/generate_touhou_world.py       # 88x56 campus map, walkability, entities & config
python3 scripts/generate_touhou_interiors.py   # 11 enterable campus interior zones
python3 scripts/pack_atlases.py                # Two-tier lossless WebP sprite atlases
python3 scripts/render_map_qa.py               # Offline QA preview & doorway overlap check
```

---

## Legal & Clean-Room Notice

This is an unofficial fan project inspired by Touhou Project (Team Shanghai Alice). It does **not** distribute retail Touhou executables, `.dat` archives, or extracted proprietary retail assets. Optional `thbgm.dat` playback reads user-supplied local files strictly inside browser memory.
