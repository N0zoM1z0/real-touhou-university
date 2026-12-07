# Real Touhou University — Engineering Handoff Guide

This document summarizes the architecture, invariants, asset pipelines, and deployment setup of **Real Touhou University** (`real-touhou-university`) for maintainers taking over the codebase.

---

## 1. Project Constraints & Conventions

- **Zero npm runtime dependencies:** Everything runs on Bun + browser native Canvas 2D / Web Audio / WebSocket APIs. Only `typescript` is invoked via `bunx -p typescript tsc --noEmit`.
- **In-game language rule:** All in-game UI, signs, HUD badges, dialogues, NPC chatter, comments, commits, and documentation must be **English and/or authentic Japanese only** (no Simplified/Traditional Chinese text in-game).
- **Clean-room IP compliance:** Never commit `assets_raw/` (ignored in `.gitignore`) or any copyrighted retail Touhou `.dat` / `.exe` files.
- **GitHub Pages static deployment:** `.github/workflows/pages.yml` runs `bun run check`, `bun test`, `bun run build`, and publishes `public/` to `https://n0zom1z0.github.io/real-touhou-university/`.

---

## 2. Repository Layout

```text
src/
├── shared/                     # Authoritative simulation shared by Server, Solo Loopback & Client
│   ├── protocol.ts             # Compact binary WebSocket framing (7B Pos, 9B Snapshot entry) + JSON msgs
│   ├── room.ts                 # TownRoomEngine: authoritative 15Hz world, AOI, interiors, seats, transport
│   ├── npc.ts                  # NpcSystem: fixed & wandering NPCs + Multi-Modal Bus Commuter FSM
│   ├── bus_schedule.ts         # Deterministic periodic Campus Loop Bus timetable (C1 ease-in/out)
│   ├── indoorNpc.ts            # Indoor NPC patrol & ambient chat simulation
│   ├── grid.ts                 # TownGrid walkability, occupancy claims & bounded A* pathfinding
│   ├── interiors.ts            # 13 interior zone schemas + runtime loader (`registerInteriors`)
│   ├── interior_doors.ts       # Cold-start manifest of all 11 ground-level enterable building doors
│   ├── spatial.ts              # O(1) spatial hash for AOI & seat cap queries
│   ├── ecs.ts                  # Typed-array entity pose store & dirty epoch tracking
│   ├── tiles.ts                # 16 terrain tile definitions (Misty Lake, avenues, bridges, etc.)
│   ├── channels.ts / clock.ts / elder.ts / journal.ts / url.ts / verify.ts
│
├── client/                     # Browser runtime (entry: main.ts -> code-split public/dist/)
│   ├── main.ts                 # Bootstrap, input loop, dialogue/interact routing, bus/transport wiring
│   ├── localroom.ts            # LoopbackWebSocket: runs TownRoomEngine in-tab for Solo/GitHub Pages mode
│   ├── net.ts                  # NetClient: binary snapshot interpolation, clock sync, getBusClockSec()
│   ├── renderer.ts             # Y-sorted 3/4 Canvas 2D renderer, chunk culling, label atlas, bus rider pass
│   ├── bus.ts                  # CampusBusSystem: 2 live vintage buses, panoramic passenger windows, HUD
│   ├── transport.ts            # Kappa Catapult, 2 Aerial Cable Car lines, Misty Lake Rowboat, Yukari Gaps
│   ├── vehicles.ts             # Personal ride overlays (Magic Broom, Kappa Scooter, Yin-Yang Hover-Orb)
│   ├── outdoor_fx.ts           # Viewport-culled 60fps biome particles & landmark atmospheric FX
│   ├── minimap.ts              # Expandable click-to-walk campus map + live dashed bus loop & moving buses
│   ├── activities.ts           # Danmaku Practicum, Entrance Exam, Guestbook, BYO thbgm.dat player
│   ├── interiorart/            # 7 bespoke 16-bit Touhou interior art packs + registry (`loader.ts`)
│   │   ├── boundaryhall.ts     # Boundary Hall (3 zones: Atrium, Mezzanine, Spire Roof)
│   │   ├── mistylibrary.ts     # Misty Lake Library
│   │   ├── eientei.ts          # Eientei Lunar Clinic
│   │   ├── village_halls.ts    # Mystia's Izakaya, Hieda History Hall, Kourindou
│   │   ├── sanctuary.ts        # Hakurei Shrine
│   │   ├── workshops.ts        # Seven-Day Lab, Kappa Workshop, Bunbunmaru Tengu Press
│   │   └── phantasm.ts         # Phantasm Hall
│   └── sprites.ts / tilemap.ts / player.ts / hud.ts / dialogue.ts / editor.ts / sfx.ts / ambient.ts
│
├── server/
│   ├── server.ts               # Local/VPS Bun HTTP + WebSocket multiplayer server
│   └── worker.ts               # Cloudflare Workers + Durable Objects multi-channel edge deployment
│
scripts/                        # Offline Python 3 + Pillow generators & QA tools
├── generate_touhou_world.py    # Canonical 88x56 Gensokyo map, 3-tile bus boulevards, bridges, 227 entities
├── generate_touhou_interiors.py# Generates public/content/world/interiors.json (13 zones / 11 buildings)
├── generate_tileset.py         # Generates public/content/world/tileset.png (512x32, 16 tiles)
├── generate_touhou_characters.py / process_touhou_characters.py / regame_char_pipeline.py
├── generate_touhou_dialogues.py# Generates 28 character dialogue JSON trees in public/content/dialogues/
├── pack_atlases.py             # Packs sprites into two-tier WebP atlases (`spawn_atlas`, `touhou_atlas`)
└── render_map_qa.py            # Offline map composite & building-facade overlap checker -> assets_raw/qa/

tests/
└── engine.test.ts              # 74 comprehensive unit, property, crowd-scale & bus-commuter tests
```

---

## 3. Key Architecture Notes

### Solo Mode vs. Live Multiplayer
- On static hosts (`*.github.io`, `*.pages.dev`, `*.netlify.app`, `file://`, or `?solo=1`), `NetClient` instantiates `LoopbackWebSocket` (`src/client/localroom.ts`), which ticks the **exact same `TownRoomEngine`** at 15 Hz inside the browser tab.
- Force live WebSocket mode with `?ws=1` or run `bun run dev` on `http://localhost:3000`.

### Deterministic Campus Bus Timetable & Zero-Overhead NPC Sync
- `src/shared/bus_schedule.ts` computes both buses' positions (`sampleBusAt(clockSec, busIdx)`) analytically from a periodic $C^1$ trapezoidal speed curve + 3.6s stop dwells (`LAP_PERIOD_SEC` ≈ 68s; Bus #1 and Bus #2 stay strictly 180° apart).
- Both `NpcSystem` (`serverMs = now - startTime`) and `CampusBusSystem` (`net.getBusClockSec(now)`) sample the same clock, guaranteeing pixel-exact synchronization with zero extra network packets.
- **8-bit Pose Flag Encoding (`src/shared/protocol.ts`):**
  - Human players use `FLAG_RIDE_BIKE (32)` / `FLAG_RIDE_MOTO (64)` (combined `96` = Yin-Yang Hover-Orb) and `FLAG_SITTING (128)` for benches.
  - Outdoor NPCs riding a Campus Bus set `FLAG_IS_NPC | FLAG_SITTING`, using `FLAG_RIDE_MOTO` for `busIdx` (`0 | 1`) and `(FLAG_RIDE_BIKE, FLAG_STEP_PARITY)` for `seatIdx` (`0 | 1 | 2`).
  - `renderer.ts` routes `isNpc && sitting` outdoor entities into `CampusBusSystem.drawBuses(...)` so they render cleanly inside the panoramic bus windows instead of on the road, and `player.ts` excludes them from ground click/talk targeting.
  - While the local player rides a bus, `main.ts` periodically sends `transport("bus", ...)` so the server AOI glides smoothly around the entire 216-tile loop.

### Transport Mode Server Handshake
- `ClientJsonMsg` includes `{ t: "transport", mode: "catapult" | "cablecar" | "gap" | "boat" | "bus", toX, toY }` handled authoritatively in `TownRoomEngine.onMessage()` (`src/shared/room.ts`) with walkability validation and 600ms rate limiting.

### World & Road Invariants
- Every tile across the 3-tile-wide 216-tile Grand Campus Bus Loop must remain dry/paved (`K | H | V | A | B`) and walkable (`#` in `walkable.json`).
- `Boat` navigation (`isBoatWater` in `src/client/transport.ts`) permits water (`W`), bridge deck (`B`), and bridge rail (`R`) so rowboats pass cleanly under all four campus bridges.
- After editing `scripts/generate_touhou_world.py`, always regenerate and inspect:
  ```bash
  python3 scripts/generate_touhou_world.py
  python3 scripts/render_map_qa.py   # verify 0 facade overlaps + inspect assets_raw/qa/qa_overview.png
  bun run check && bun test
  ```

---

## 4. Build, Test & Deploy Checklist

Before pushing to `main`:

```bash
bun run check             # 0 TypeScript errors
bun test                  # 74 pass, 0 fail (~136,896 assertions)
rm -rf public/dist/* && bun run build
```

> **Note:** Always clear `public/dist/*` before `bun run build` so old hashed JS chunks do not accumulate in git.
