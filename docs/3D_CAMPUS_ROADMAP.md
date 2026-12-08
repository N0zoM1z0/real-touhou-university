# Real Touhou University — HD-2D 3D Campus Mode Roadmap

> **Status:** Complete (Phases 0–3 Implemented & Subagent-Verified)  
> **Tracking Issue:** [N0zoM1z0/real-touhou-university#2](https://github.com/N0zoM1z0/real-touhou-university/issues/2)  
> **Default Mode:** 2D Pixel Campus (zero-risk instant fallback; toggle to 3D via HUD `🗺 2D (V)` ↔ `🧊 3D (V)`, keyboard `V`, `?3d=1`, or persisted `rtu.viewMode`)  
> **Visual Direction:** **Option A — HD-2D Miniature Pixel Diorama** (*Octopath Traveler* / *Paper Mario* / *Link's Awakening* aesthetic)  
> **Rendering Backend:** Lazy-loaded **Three.js** (`import("./renderer3d/index")`), isolated on a dedicated WebGL2 canvas (`#game-3d`) + crisp screen-projected label overlay (`#game-3d-hud`), keeping the original 2D `TownRenderer` (`#game`) 100% untouched.

---

## 1. Architectural Summary

1. **Renderer-Agnostic Simulation (`src/shared/`):** The 15 Hz authoritative engine (`TownRoomEngine`), 88×56 walkability & A* (`TownGrid`), 28-character NPC commuter FSM (`NpcSystem`), and deterministic bus/cable timetables operate purely in grid coordinates `(x, y)`.
2. **Dual-Canvas Zero-Risk Isolation (`src/client/renderer_host.ts`):**
   - `#game` remains the untouched 2D `TownRenderer`.
   - `#game-3d` (WebGL2) + `#game-3d-hud` (2D screen-projected nameplates & chat bubbles) load strictly on demand via code-split dynamic `import()`.
   - Automatic fallback to 2D on interiors (preserving all 13 bespoke 16-bit interior zones), Map Editor (`F2`), missing WebGL2, or GPU context loss.
3. **Input & Feature Parity:**
   - Exact Ray-Plane (`Y = 0`) intersection for `screenToTile` & `screenToWorldPx` (click-to-walk, NPC clicking, catapult 360° aiming, boat steering).
   - Camera-relative WASD/Arrows rotation in `LocalPlayer` (`cameraYawRad`) + camera-relative 4-direction character sprite facing (`cameraRelativeDir`).
   - 3D camera controls: right-drag / middle-drag / Shift+drag orbit & tilt, wheel zoom, `Q`/`C` rotate, `0` reset North, `Shift+V` cycle presets (`◎ Diorama` / `◈ Scenic` / `△ Aerial`), plus touch-friendly `#cam3d-bar`.

---

## 2. Completed Delivery Roadmap

### Phase 0 — Dual-Mode Host & Three.js Infrastructure
- [x] Added `three` and `@types/three` to `package.json` and added `bun install --frozen-lockfile` to `.github/workflows/pages.yml`.
- [x] Extracted shared `RenderFrameOpts` / `Renderer3DHandle` (`src/client/render_types.ts`) and built `CampusRendererHost` (`src/client/renderer_host.ts`) wrapping `TownRenderer` untouched.
- [x] Added `#game-3d`, `#game-3d-hud`, `#view3d-btn` (`V`), and `#cam3d-bar` in `public/index.html` with `localStorage` persistence (`rtu.viewMode`, defaulting to `"2d"`) and `?3d=1` / `?2d=1` URL overrides.
- [x] Verified zero Three.js bytes in the 2D `main.js` entry bundle (isolated into a lazy code-split chunk).

### Phase 1 — HD-2D 3D Campus World MVP
- [x] **3D Terrain & Misty Lake (`src/client/renderer3d/terrain3d.ts`):** Baked 88×56 auto-tiled pixel-art ground texture with `TileMapRenderer.revision` + `forceRebuildAll` sync, sunken shader Misty Lake with distance-attenuated ripples & organic night moonbeam reflection, vertical stone embankment quay walls, shared-vertex elevated 3D Vermilion Bridges with crimson balustrades & golden finials, and surrounding Gensokyo mountain range.
- [x] **31 Buildings & 236 Props (`src/client/renderer3d/entities3d.ts`, `textures3d.ts`):** Crisp `NearestFilter` pixel-art front facades (`flipY = false` unified across `ImageBitmap` and `HTMLImageElement`) backed by color-matched 3D architectural volumes & clamped hip roofs, upright piers/stalls/benches, cylindrical billboard foliage/lanterns, bobbing water props, golden enterable doorway chevrons, and bridge-aware click-to-walk ring.
- [x] **28 Characters & Local Player (`src/client/renderer3d/characters3d.ts`):** Camera-relative 4-direction HD-2D billboards, smooth bridge-ramp elevation interpolation, shared-geometry 3D personal rides (Magic Broom, Kappa Scooter, Yin-Yang Hover-Orb), and crisp screen-projected nameplates & chat/thought bubbles on `#game-3d-hud`.
- [x] **3D Perspective Camera (`src/client/renderer3d/camera3d.ts`):** Damped follow, orbit/tilt/zoom, 3 presets (`Diorama`, `Scenic`, `Aerial`), screen shake, and Ray-Plane picking.
- [x] **Subagent QA Gate #1:** Audited 6 live Chromium screenshots & fixed bridge rail slits, upright piers, GPU cache/disposal, active toggle state semantics, touch targets, and water shimmer attenuation.

### Phase 2 — 3D Sea-Land-Air Transit & Incident Weather
- [x] **3D Transit (`src/client/renderer3d/transit3d.ts`):**
  - 2 stylized 3D vintage Japanese Campus Loop Buses (`Hakurei #1` & `Kappa #2` with steam chimney, window mullions, smooth bridge ramps, stacked passenger bubbles, and longitudinal-gradient Night headlight cones).
  - 4 elevated 3D Kappa Aerial Cable Car lines with `TubeGeometry` catenary steel cables and 8 miniature cedar-and-mullioned-window swaying gondolas aligned to span tangents (+ color-matched player cabin).
  - 3D Misty Lake Lotus Rowboat with animated oars and water-hugging wake passing physically underneath the 3D Vermilion Bridges.
  - 3D Kappa Catapult parabolic aiming arc, landing reticle, high-altitude spinning flight, and 3D Yukari Gap warp rings.
- [x] **4 Gensokyo Incident Weather Modes (`src/client/renderer3d/weather3d.ts`):**
  - Custom shader 3D sky dome with twinkling stars, luminous Imperishable Full Moon, smooth cross-fading sun/moon lighting & exponential fog across **Clear Day**, **Scarlet Mist**, **Imperishable Night** (dynamic nearest-6 lantern PointLights + additive halos across all 45+ lanterns/stalls/bonfires/cable towers), and **Cherry Blossom Snow**.
  - 340 depth-sorted 3D biome/weather particles with modulo teleport wrap and full Sakuya Time Stop freeze + chromatic wash parity.
- [x] **Subagent QA Gate #2:** Audited 5 live weather/transit screenshots & fixed async tileset rebaking (`TileMapRenderer.revision` + `forceRebuildAll`), bridge corner shared vertices, gondola texture/scale/tangent alignment, soft headlight alpha fades, NormalBlending sakura petals, and zero-alloc light scanning.

### Phase 3 — 3D FX, Critters, Bunbunmaru 3D Photo Mode & Bespoke Landmarks
- [x] **3D Spell-Card Fireworks, Passport Trails & Living Critters (`src/client/renderer3d/fx3d.ts`):**
  - Instanced 3D booming danmaku bursts & glowing shockwave torus rings for all 4 Spell-Card patterns.
  - 3D Passport unlockable cosmetic trails (*Yuyuko Butterflies*, *Sakuya Silver Sparkles*, and *Flandre's Seven-Color Crystal Wings*).
  - 3D Bamboo Forest Lunar Rabbits, Misty Lake Tricolor Koi, Kappa Submarine Periscope & Wakasagihime ripples, Shanghai & Hourai Dolls, luminous Myon spirits, and high-altitude flapping Tengu Crows.
- [x] **Bunbunmaru Newspaper 3D Snapshots (`src/client/camera_mode.ts`, `main.ts`, `renderer3d/index.ts`):** Composites live WebGL2 `#game-3d` + `#game-3d-hud` with 3D-projected viewfinder subject scanning to print downloadable 640×820 3D front-page newspapers!
- [x] **8 Bespoke Procedural 3D Landmarks (`src/client/renderer3d/landmarks3d.ts`):**
  - *Misty Lake Floating Torii*, *Scarlet Clock Tower*, *Myouren Temple Bronze Bell Pavilion*, *Hisoutensoku Monument*, *Festival Yagura*, *13 Full-Height Kappa Cable Towers* (physically meeting the 4.35-tile steel cables), *Hakurei Shrine*, and *Boundary Hall* (with central octagonal cupola spire).
- [x] **Automated Tests & Final Subagent QA Gate #3:** Added 3D coordinate & camera-relative facing unit tests (**84/84 tests passing**, 138,495+ assertions), resolved Boundary Hall / Hakurei Shrine roof Z-clamping, `Landmarks3DBuilder.clearGeometries()` rebuild hygiene, Koi heading orientation, and clean viewfinder photo state.

---

## 3. Progress Log

- **2026-12-08:** Architecture feasibility analysis & GitHub Issue #2 created.
- **2026-12-08:** Phase 0 completed — Three.js lazy-loaded dual-canvas host & `2D ↔ 3D` HUD toggle (`V`).
- **2026-12-08:** Phase 1 completed & verified by Subagent QA Gate #1 (all critical & polish items resolved).
- **2026-12-08:** Phase 2 completed & verified by Subagent QA Gate #2 (all critical & polish items resolved).
- **2026-12-08:** Phase 3 completed & verified by Final Subagent QA Gate #3 (all must-fix polish items resolved, 84/84 tests passing, clean production bundle built).
