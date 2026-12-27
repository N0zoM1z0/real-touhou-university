#!/usr/bin/env python3
"""
Generate the 88x56 Real Touhou University (幻想郷立東方大学) Gensokyo campus world, as it was first laid out.

It knows nothing of what has been placed by hand since (rides, toys, the bamboo forest, `waterRows`) and would delete it,
so it does nothing without --force. For everyday edits change entities.json or tiles.json and run derive_walkable.py.

Writes:
  - public/content/world/tiles.json    (88x56 editable ASCII tilemap)
  - public/content/world/walkable.json (walkability derived from tiles + building footprints)
  - public/content/world/entities.json (zero-overlap Gensokyo landmarks, shrines, groves & props)
  - public/content/world/ground.png    (pre-rendered fallback / social preview)
  - public/content/config.json         (master config: 28 skins, 6 districts, transitStops, NPCs, POIs)

Canonical Touhou University geography (grounded in N0zoM1z0/touhou-university):
  - NW : Organic curving Misty Lake (霧の湖), Ice Fairy Islet, Scarlet Gatehouse,
         Misty Lake Library (Voile Annex) & Forest of Magic Seven-Day Lab (starry moss + glowing mushrooms)
  - NE : Youkai Mountain Foothills & Genbu Ravine (妖怪の山・玄武の沢), autumn maple turf,
         winding Genbu Mountain Stream feeding Misty Lake, Moriya Shrine, Kappa Workshop & Tengu Press
  - N  : Hidden Phantasm Dream Gate (幻想門 — Ninth Period entrance) tucked in the northern mountain mist
  - C  : Boundary Hall Grand Terrace (境界講堂), Human Village Cobblestone Quarter (人里),
         Hieda History Hall, Suzunaan Bookshop, Kourindou Antiques & Mystia's Night Sparrow Izakaya
  - SW : Hakurei Gate & Great Hakurei Shrine (博麗門・博麗神社) on a ceremonial sakura-lined stone sando
  - SE : Bamboo Forest of the Lost (迷いの竹林) with Rabbit Stop, Lantern Fork, False Clearing & Eientei Clinic
"""

import json
import math
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "public" / "content"
WORLD = CONTENT / "world"
SPRITES = CONTENT / "sprites"

TS = 32
W, H = 88, 56
OX, OY = -40, -28  # x in [-40, 47], y in [-28, 27]

TILE_INDEX = {
    "W": 0, "S": 1, "B": 2, "R": 3, "G": 4, "F": 5, "P": 6, "K": 7,
    "Q": 8, "A": 9, "H": 10, "V": 11, "X": 12, "Y": 13, "C": 14, "D": 15,
}
WALKABLE_TILES = set("BGFPKQAHVXYCD")

LORE_DATA = json.loads((Path(__file__).resolve().parent / "touhou_lore.json").read_text())
INTERACT_PRESETS: dict[str, dict] = LORE_DATA["presets"]
SPRITE_TO_PRESET: dict[str, str] = LORE_DATA["spriteToPreset"]


def build_world() -> None:
    atlas = Image.open(WORLD / "tileset.png").convert("RGBA")
    grid = [["G" for _ in range(W)] for _ in range(H)]

    def get_t(x: int, y: int) -> str:
        lx, ly = x - OX, y - OY
        if 0 <= lx < W and 0 <= ly < H:
            return grid[ly][lx]
        return "W"

    def set_t(x: int, y: int, ch: str) -> None:
        lx, ly = x - OX, y - OY
        if 0 <= lx < W and 0 <= ly < H:
            grid[ly][lx] = ch

    def fill(x1: int, y1: int, x2: int, y2: int, ch: str) -> None:
        for y in range(min(y1, y2), max(y1, y2) + 1):
            for x in range(min(x1, x2), max(x1, x2) + 1):
                set_t(x, y, ch)

    def fill_ellipse(cx: float, cy: float, rx: float, ry: float, ch: str) -> None:
        for y in range(int(math.floor(cy - ry - 1)), int(math.ceil(cy + ry + 1)) + 1):
            for x in range(int(math.floor(cx - rx - 1)), int(math.ceil(cx + rx + 1)) + 1):
                dx = (x - cx) / rx
                dy = (y - cy) / ry
                if dx * dx + dy * dy <= 1.0:
                    set_t(x, y, ch)

    # ========================================================================
    # 1. SIX DISTINCT GENSOKYO BIOME BASE LAYERS (ZERO BOSTON GRID!)
    # ========================================================================
    # Default: sunlit Gensokyo Meadow ('G')
    # NW West edge: Forest of Magic enchanted starry moss ('X') extending south to Alice's Dollhouse!
    fill_ellipse(-31, 14, 14, 15, "X")
    fill(-38, -4, -29, 25, "X")
    fill(-38, 4, -22, 25, "X")
    # NE: Youkai Mountain Foothills autumn maple highland turf ('Y')
    fill(17, 2, 45, 25, "Y")
    fill_ellipse(24, 18, 12, 10, "Y")
    # SW: Hakurei Shrine & Gate sakura petal meadows ('F')
    fill(-38, -26, -12, -4, "F")
    fill_ellipse(-20, -14, 16, 12, "F")
    # SE: Bamboo Forest of the Lost deep jade moss ('C')
    fill(17, -26, 45, -2, "C")
    fill_ellipse(26, -15, 16, 13, "C")
    # Scatter natural sakura petals in central Academic Quad & meadow transitions
    for fx, fy in [
        (-8, 15), (-4, 21), (10, 14), (16, 17), (15, 9), (-10, -8),
        (-6, -18), (6, -9), (12, -19), (2, 22), (8, 23), (-14, 22),
    ]:
        fill_ellipse(fx, fy, 2.3, 1.8, "F")

    # ========================================================================
    # 2. ORGANIC CURVING MISTY LAKE (NW) + GENBU MOUNTAIN STREAM (NE)
    # ========================================================================
    # Outer Gensokyo Misty Lake border (1 tile) + mossy stone rim (1 tile)
    fill(OX, OY, OX + W - 1, OY, "W")
    fill(OX, OY + H - 1, OX + W - 1, OY + H - 1, "W")
    fill(OX, OY, OX, OY + H - 1, "W")
    fill(OX + W - 1, OY, OX + W - 1, OY + H - 1, "W")

    # Organic Misty Lake basin in NW/West-Center (irregular natural shoreline!)
    fill_ellipse(-18, 5, 15.5, 8.2, "W")
    fill_ellipse(-11, 2, 11.5, 5.2, "W")
    fill_ellipse(-26, 2, 8.5, 4.5, "W")
    fill_ellipse(-22, 10, 8.0, 4.0, "W")

    # Channel narrowing smoothly through (0, 0) under Central Vermilion Shrine Bridge!
    for x in range(-6, 46):
        # Smooth organic S-curve climbing gently from Misty Lake (y=0) northeast up Genbu Ravine!
        if x <= 6:
            cy = 0.0
            half_w = 1.6
        elif x <= 26:
            t = (x - 6) / 20.0
            cy = 4.2 * math.sin(t * math.pi * 0.5)
            half_w = 1.6
        else:
            t = (x - 26) / 20.0
            cy = 4.2 + 5.8 * t + 1.2 * math.sin(t * math.pi)
            half_w = 1.5
        for y in range(int(math.floor(cy - half_w)), int(math.ceil(cy + half_w)) + 1):
            if abs(y - cy) <= half_w:
                set_t(x, y, "W")

    # Cute walkable Ice-Fairy Lotus Peninsula / Islet inside Misty Lake (connected via mini stepping pier!)
    fill_ellipse(-18, 5, 3.2, 2.2, "D")

    # Auto-place organic mossy granite shoreline ('S') around all interior water edges (4-way border)
    water_mask = [[get_t(OX + lx, OY + ly) == "W" for lx in range(W)] for ly in range(H)]
    for ly in range(1, H - 1):
        for lx in range(1, W - 1):
            if water_mask[ly][lx]:
                continue
            x, y = OX + lx, OY + ly
            if any(
                water_mask[ly + dy][lx + dx]
                for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1))
            ):
                set_t(x, y, "S")

    # ========================================================================
    # 3. CEREMONIAL KYOTO FLAGSTONE SANDŌ, VILLAGE COBBLESTONES & BAMBOO TRAILS
    #    (100% Traditional Japanese stonework — ZERO modern asphalt/crosswalks!)
    # ========================================================================
    # --- Central North-South Grand Shrine Sandō (x = -1..1, y = -22..18) ---
    fill(-1, -22, 1, 18, "K")
    fill(0, -22, 0, 18, "V")

    # --- Southern Cross-Campus Sandō (Hakurei Gate SW -> Village Center -> Bamboo Forest SE) ---
    fill(-32, -8, 16, -6, "K")
    fill(-32, -7, 16, -7, "H")
    # Yin-Yang barrier medallion junction at South-Center Crossroads (0, -7)
    fill(-1, -8, 1, -6, "Q")
    set_t(0, -7, "A")

    # --- Northern Cross-Campus Academic Sandō (Forest of Magic -> Misty Lake Library -> Boundary Hall -> Kappa Ravine) ---
    fill(-34, 15, 16, 17, "K")
    fill(-34, 16, 16, 16, "H")
    fill(-1, 15, 1, 17, "Q")
    set_t(0, 16, "A")

    # --- SW: Hakurei Gate & Grand Shrine Approach (canonical SW origin!) ---
    fill(-28, -24, -22, -7, "D")     # Sacred raked zen sand shrine courtyard & approach
    fill(-26, -24, -24, -7, "V")     # Ceremonial stone sandō leading straight into Hakurei Shrine!
    set_t(-25, -7, "A")              # Hakurei Gate arrival medallion
    fill(-36, -15, -30, -8, "Q")     # Hakurei Gap Station terrace
    # Hakurei Rear Hot Spring & Former Hell Geyser sanctuary (SW meadow!)
    fill(-37, -25, -30, -17, "D")    # Mossy zen gravel hot-spring garden
    fill(-31, -19, -27, -18, "P")    # Stone garden path linking Hakurei Onsen to Shrine Sandō
    fill(-17, -23, -10, -16, "Q")    # Sakura Tea-House Dorm courtyard
    fill(-23, -19, -15, -18, "P")    # Sakura garden footpath connecting Dorm & Shrine

    # --- NW: Forest of Magic, Misty Lake Library & Scarlet Clock Tower Terraces ---
    fill(-35, 15, -26, 23, "Q")      # Seven-Day Magic Lab starry clearing terrace
    fill(-24, 15, -13, 23, "Q")      # Misty Lake Library lakeside terrace
    fill(-13, 20, -7, 24, "Q")       # Scarlet Devil Clock Tower lakeside plaza
    fill(-11, 17, -9, 20, "V")       # Ceremonial steps down from Scarlet Clock Tower
    fill(-36, 7, -30, 14, "Q")       # Scarlet Gatehouse west arrival plaza
    fill(-33, 6, -32, 16, "P")       # Forest footpath from Scarlet Gate to Seven-Day Lab
    fill(-37, -4, -31, 1, "Q")       # Alice's Dollhouse Forest Glade courtyard!
    fill(-34, 1, -33, 7, "P")        # Enchanted forest path connecting Alice's Dollhouse to Scarlet Gate
    fill(-31, -3, -27, -2, "P")      # Forest path linking Alice's Dollhouse to Scarlet Lake Bridge
    # West Forest of Magic Witch Cauldron glade & Outside-World Vending Machine nook!
    fill(-37, 3, -34, 5, "X")
    fill(-36, -6, -32, -4, "Q")
    fill(-34, -8, -33, -4, "P")      # Path linking Hakurei Gap Terrace -> Vending Nook -> Alice's Dollhouse
    fill(-12, 14, -5, 19, "Q")       # Misty Lake Gap Station terrace
    # Misty Lake NE Peninsula Angling Terrace & Pier overlooking Floating Torii!
    fill(-9, 12, -4, 14, "Q")
    fill(-8, 10, -6, 11, "B")
    # Lakeside wooden pier out to Cirno's Ice Fairy Islet!
    fill(-19, 7, -17, 15, "B")
    fill(-20, 8, -20, 14, "R")
    fill(-16, 8, -16, 14, "R")

    # --- North-Center: Boundary Hall Grand Sanctuary, Myouren Bell Hill & Hidden Phantasm Cove ---
    fill(2, 5, 15, 17, "Q")          # Grand Boundary Hall Stone Plaza
    fill(6, 5, 10, 14, "D")          # Ceremonial raked sand Torii approach to Boundary Hall
    fill(7, 5, 9, 13, "V")           # Central stone steps up to Boundary Hall doors
    set_t(8, 5, "A")                 # Boundary Plaza medallion
    # Myouren Temple Bronze Bell Pavilion terrace perched north of Boundary Hall!
    fill(6, 19, 14, 24, "D")         # Serene zen gravel belfry courtyard
    fill(9, 17, 11, 20, "V")         # Stone steps climbing north from Boundary Plaza to Bell Hill
    # Palanquin Ship Anchor Monument zen clearing (between Phantasm Cove & Bell Hill!)
    fill(1, 20, 5, 24, "D")
    fill(0, 21, 6, 22, "P")          # Mountain ridge path linking Phantasm Cove -> Anchor -> Bell Hill
    # Aki Sisters' Autumn Bonfire trail linking Bell Hill east to Moriya Shrine!
    fill(16, 20, 20, 23, "Y")        # Autumn maple turf around bonfire clearing
    fill(14, 21, 22, 22, "P")        # Continuous mountain trail linking Bell Hill -> Bonfire -> Moriya
    fill(16, 20, 20, 20, "P")        # Walkable earthen apron in front of bonfire
    # Secret misty path heading north from Boundary Hall & Library to the Phantasm Dream Gate!
    fill(-4, 17, -2, 23, "P")
    fill(-6, 21, 0, 25, "X")         # Mystical starry twilight clearing around Phantasm Gate!
    fill(-4, 21, -2, 24, "D")

    # --- NE: Youkai Mountain Foothills, Kappa Ravine, Moriya Shrine & Hisoutensoku Summit ---
    fill(17, 12, 31, 18, "Q")        # Kappa Engineering Workshop riverside terrace
    fill(16, 14, 42, 15, "P")        # Mountain trail along Genbu Ravine
    fill(32, 13, 43, 19, "Q")        # Bunbunmaru Tengu Press overlook terrace
    fill(22, 20, 34, 25, "D")        # Moriya Shrine high mountain raked zen sanctuary!
    fill(26, 15, 28, 22, "V")        # Ceremonial mountain stone steps up to Moriya Shrine
    fill(36, 20, 42, 24, "Q")        # Hisoutensoku Giant Automaton monument platform!
    fill(34, 21, 37, 22, "P")        # Mountain trail linking Moriya Shrine to Hisoutensoku Summit
    fill(38, 18, 40, 21, "V")        # Stone steps up from Tengu Press to Hisoutensoku Summit
    fill(17, 2, 25, 7, "Q")          # Youkai Mountain Gap Station terrace (south of ravine)
    fill(2, 4, 26, 5, "H")           # Promenade from Vermilion Bridge east toward Kappa Bridge & Gap Station

    # --- South-Center & SW: Human Village, Dragon God Square & Saigyou Sakura Gazebo ---
    fill(-20, -14, -14, -9, "D")     # Saigyou Sakura Tea Gazebo zen blossom court!
    fill(-18, -9, -16, -7, "P")      # Blossom path from Saigyou Gazebo to Hakurei Sandō
    fill(-17, -16, -16, -13, "P")    # Blossom path from Saigyou Gazebo to Sakura Dorm
    fill(7, -5, 13, -1, "Q")         # Human Village Dragon God Riverside Plaza!
    set_t(10, -5, "A")               # Dragon God Plaza Yin-Yang medallion
    fill(-12, -16, -3, -8, "K")      # Mystia's Night Sparrow cozy lantern dining plaza
    fill(2, -16, 14, -8, "K")        # Hieda History Hall stone courtyard
    fill(-12, -24, -3, -17, "K")     # Kourindou antique appraisal courtyard
    fill(3, -24, 13, -17, "K")       # Suzunaan bookshop stone courtyard
    fill(-12, -17, 14, -17, "H")     # Human Village lower cobblestone lane
    set_t(0, -17, "A")               # Village lantern square medallion
    # Human Village Southern Festival Yagura Square (anchoring the Central Sandō!)
    fill(-3, -26, 3, -22, "K")
    set_t(0, -22, "A")               # Festival Yagura courtyard medallion
    # Yuuka Kazami's Garden of the Sun (sunflower terrace between Genbu Stream & Eientei!)
    fill(26, -3, 34, 2, "G")
    fill(27, -2, 33, 1, "P")
    fill(23, -1, 36, -1, "P")        # Garden stroll path linking Kappa Trail -> Sunflower Field -> Tengu Ridge
    # East Genbu Ridge Cable Car Overlook landing pad (connected to Tengu Valley Ridge!)
    fill(39, 0, 42, 1, "P")

    # --- SE: Bamboo Forest of the Lost & Eientei Labyrinth (from eientei-map.js!) ---
    # Winding golden earthen bamboo trails: East Gate -> Rabbit Stop -> Lantern Fork -> False Clearing & Eientei!
    fill(16, -7, 24, -6, "P")        # East Gate bamboo trail entry
    fill(22, -13, 24, -6, "P")       # Southbound trail to Rabbit Express Stop (兎停)
    fill(22, -14, 33, -12, "P")      # Lantern Fork (灯) main east trail
    fill(26, -24, 28, -13, "P")      # Detour south to False Clearing (偽の開け地) & Bamboo Dorm!
    fill(24, -24, 32, -20, "D")      # False Clearing zen circle (Mokou's lantern clearing!)
    fill(34, -24, 43, -18, "Q")      # Bamboo Pavilion Dorm terrace
    fill(30, -21, 36, -20, "P")      # Footpath to Bamboo Dorm
    fill(30, -13, 42, -5, "D")       # Eientei Lunar Clinic serene raked zen bamboo courtyard!
    fill(33, -13, 39, -11, "Q")      # Eientei entry stone steps
    fill(17, -14, 21, -9, "Q")       # Rabbit Express / Eientei Gap Station terrace
    fill(36, -5, 38, 4, "P")         # Eastern bamboo ridge trail climbing north to Tengu Bridge!

    # ========================================================================
    # 4. VERMILION JAPANESE DRUM-BRIDGES ACROSS MISTY LAKE & GENBU STREAM
    # ========================================================================
    # Bridge 1: Central Vermilion Shrine Bridge at (0, 0) — SPAWN POINT!
    fill(-1, -3, 1, 3, "B")
    fill(-2, -2, -2, 2, "R")
    fill(2, -2, 2, 2, "R")

    # Bridge 2: Western Scarlet Lake Bridge (spans entire western arm of Misty Lake x = -27, y = -4..14!)
    fill(-28, -4, -26, 14, "B")
    fill(-29, -3, -29, 13, "R")
    fill(-25, -3, -25, 13, "R")
    # Seamless wooden T-junction spur connecting Scarlet Gatehouse plaza (-30, 8..10) onto the bridge!
    fill(-30, 8, -28, 10, "B")
    # Connect southern bridgehead directly down to Hakurei Sandō
    fill(-28, -7, -26, -4, "K")

    # Bridge 3: Kappa Ravine Timber Bridge (connects Bamboo Forest SE <-> Boundary Promenade <-> Kappa Workshop NE)
    fill(21, 1, 23, 7, "B")
    fill(20, 2, 20, 3, "R")          # South-west bridge railing (north-west y=4..6 opens smoothly to Boundary Promenade!)
    fill(20, 4, 21, 6, "B")          # Seamless wooden T-junction deck merging Boundary Promenade onto Kappa Bridge!
    fill(24, 2, 24, 6, "R")
    fill(21, -6, 23, 1, "P")
    fill(21, 7, 23, 14, "P")

    # Bridge 4: Eastern Tengu Valley Bridge (connects Eientei Bamboo Ridge SE <-> Tengu Press NE at x = 37)
    fill(36, 4, 38, 12, "B")
    fill(35, 5, 35, 11, "R")
    fill(39, 5, 39, 11, "R")
    fill(36, 12, 38, 14, "P")

    # ========================================================================
    # 4b. WIDENED 3-TILE-WIDE GRAND CAMPUS LOOP BUS BOULEVARD (ALL 6 DISTRICTS!)
    #     Traditional Kyoto stone curb ('K') + central tram/bus flagstone ('H'/'V')
    #     Preserves all Vermilion Bridge decks ('B'/'R') while paving every land segment!
    # ========================================================================
    def pave_bus_h(x1: int, x2: int, cy: int) -> None:
        for x in range(min(x1, x2), max(x1, x2) + 1):
            for dy, ch in ((-1, "K"), (0, "H"), (1, "K")):
                cur = get_t(x, cy + dy)
                if cur not in ("W", "B", "R"):
                    set_t(x, cy + dy, ch)

    def pave_bus_v(cx: int, y1: int, y2: int) -> None:
        for y in range(min(y1, y2), max(y1, y2) + 1):
            for dx, ch in ((-1, "K"), (0, "V"), (1, "K")):
                cur = get_t(cx + dx, y)
                if cur not in ("W", "B", "R"):
                    set_t(cx + dx, y, ch)

    pave_bus_v(-27, -7, 16)    # West Scarlet Avenue (Hakurei -> Scarlet Gate -> Forest of Magic)
    pave_bus_h(-27, 0, 16)     # North Library Boulevard (7-Day Lab -> Library -> Central Sando)
    pave_bus_v(0, 5, 16)       # Central Grand Sando (Library -> Boundary Promenade)
    pave_bus_h(0, 22, 5)       # Boundary Grand Promenade (Boundary Plaza -> Kappa Bridge)
    pave_bus_v(22, 5, 13)      # Kappa Ravine Northbound (Kappa Bridge -> Kappa Workshop)
    pave_bus_h(22, 37, 13)     # Youkai Mountain Ridge (Kappa Workshop -> Tengu Press)
    pave_bus_v(37, -3, 13)     # Tengu Valley Bridge & Eastern Ridge (Tengu Press -> Bamboo NE)
    pave_bus_h(37, 43, -3)     # Bamboo East Ring Turn
    pave_bus_v(43, -14, -3)    # Bamboo East Ring Southbound (east of Eientei Clinic)
    pave_bus_h(22, 43, -14)    # Eientei South Boulevard (Eientei Clinic & Dorm -> Rabbit Stop)
    pave_bus_v(22, -14, -7)    # Rabbit Stop Northbound -> South Village Boulevard
    pave_bus_h(-27, 22, -7)    # South Village Boulevard (Bamboo -> Hieda -> Mystia -> Hakurei)

    # Ornate Yin-Yang junction medallions at key bus corners & stops
    for jx, jy in [(-27, -7), (-27, 16), (0, 16), (0, 5), (8, 5), (22, 13), (37, 13), (36, -14), (22, -14), (0, -7)]:
        if get_t(jx, jy) not in ("W", "B", "R"):
            set_t(jx, jy, "A")

    # ========================================================================
    # 5. PLACE ALL 17 TOUHOU UNIVERSITY BUILDINGS & LANDMARKS
    # ========================================================================
    entities: list[dict] = []
    bid = 0

    def add_building(
        sprite: str,
        x: int,
        y: int,
        label: str = "",
        interact: dict | None = None,
        transit_station: str | None = None,
        custom_id: str | None = None,
        interact_range: float | None = None,
    ) -> str:
        nonlocal bid
        im = Image.open(SPRITES / sprite)
        w, h = im.size
        half_w = max(1, round((w / TS) / 2))
        fp = [[fx, fy] for fy in (0, 1) for fx in range(-half_w + 1, half_w)]
        eid = custom_id or f"bldg_{bid}"
        ent: dict = {
            "id": eid,
            "kind": "building",
            "layer": 19,
            "sprite": sprite,
            "x": x,
            "y": y,
            "pivotX": round(w / 2, 2),
            "pivotY": 16,
            "footprint": fp,
        }
        if label:
            ent["label"] = label
        if interact_range is not None:
            ent["interactRange"] = interact_range
        if transit_station:
            ent["transitStation"] = transit_station
            ent["locked"] = True
        elif interact:
            ent["interact"] = interact
        elif sprite in SPRITE_TO_PRESET:
            ent["interactPreset"] = SPRITE_TO_PRESET[sprite]
        entities.append(ent)
        bid += 1
        return eid

    # === NORTH-WEST: MISTY LAKE, SCARLET SHORE & FOREST OF MAGIC ===
    add_building(
        "touhou/misty_lake_library.png", -18, 20, "Misty Lake Library",
        {
            "speaker": "Misty Lake Library (Voile Grand Reading Hall)",
            "portrait": "portraits/library-mobile.webp",
            "facts": [
                "Home to 36,000+ arcane volumes curated by Prof. Patchouli Knowledge, overlooking the northern mist of Misty Lake.",
                "Step through the crimson doors to explore the expanded **Voile Grand Reading Hall** with 7-element glowing bookcases, stained-glass lake views, and the Grimoire Archive!",
                "Overdue policy: '120 years is insufficient to establish permanence.' (Currently under appeal by the Provost.)"
            ],
        },
        custom_id="bldg_library",
    )
    add_building(
        "touhou/seven_day_lab.png", -31, 20, "Seven-Day Elemental Lab",
        {
            "speaker": "Seven-Day Elemental Laboratory",
            "portrait": "portraits/seven-day-laboratory-mobile.webp",
            "facts": [
                "School of Magic Theory & Practice in the Forest of Magic — where Prof. Marisa Kirisame teaches 'Reproducible Failure' and Alice tests autonomous dolls.",
                "Enter to try the Mini-Hakkero Spell Calibration bench and the live 60fps **Spell-Card Danmaku Practicum**!",
                "Roof tile replacement budget: classified (Marisa insists the skylight was already open)."
            ],
        },
        custom_id="bldg_seven_day",
    )
    add_building(
        "touhou/scarlet_gatehouse.png", -33, 10, "Scarlet Gatehouse",
        {
            "speaker": "Scarlet Academic Gatehouse",
            "facts": [
                "Western lakeside gate guarded by Hong Meiling. Visitor passes are checked with 100% vigilance between power naps.",
                "Just north lies the Forest of Magic; just south crosses Scarlet Lake Bridge to Hakurei Gate.",
                "Marisa flies over this gate an average of 4.7 times per week."
            ],
        },
    )
    add_building(
        "touhou/gap_station.png", -8, 18, "Gap Station: Misty Lake",
        transit_station="misty_lake",
    )

    # === NORTH-CENTER: BOUNDARY HALL & HIDDEN PHANTASM DREAM GATE ===
    add_building(
        "touhou/boundary_hall.png", 8, 14, "Boundary Hall",
        {
            "speaker": "Boundary Hall — Touhou University Main Complex",
            "portrait": "portraits/boundary-hall-mobile.webp",
            "facts": [
                "Flagship 3-zone complex of Gensokyo National Touhou University! Walk through the doors to explore **Boundary Atrium**, **Sage's Gap Mezzanine**, and the **Spire Rooftop Overlook**!",
                "Inside: Playable 60fps **Spell-Card Danmaku Practicum**, **Gensokyo Incident Investigation Board (`TU-IR-142`)**, Hieda Chronicle, and live faculty NPCs!",
                "Crowned with a golden Yin-Yang spire tuned by Yukari Yakumo to keep the campus simultaneously inside and outside common sense."
            ],
        },
        custom_id="bldg_boundary_hall",
    )
    add_building(
        "touhou/phantasm_gate.png", -3, 22, "Phantasm Dream Gate",
        {
            "speaker": "Phantasm Dream Gate (幻想門 · Ninth Period)",
            "facts": [
                "A shimmering twilight torii hidden in the misty northern cove between Misty Lake and Boundary Hall.",
                "Step through the archway to enter the hidden **Ninth Period Dream Lecture Hall** ('Practicum in Routes Not Taken', Doremy Sweet, −3/+3 credits)!",
                "Complete campus activities (Exam, Danmaku, Kourindou Appraisal, Eientei Triage, Incident TU-IR-142, Chronicle) to awaken all **Six Phantasm Seals (答・票・異・鍵・課・路)**!"
            ],
        },
        custom_id="bldg_phantasm_gate",
    )

    # === NORTH-EAST: YOUKAI MOUNTAIN FOOTHILLS & GENBU RAVINE ===
    add_building(
        "touhou/kappa_workshop.png", 23, 15, "Kappa Joint Workshop",
        {
            "speaker": "Kappa Joint Workshop (Genbu Ravine)",
            "portrait": "portraits/kappa-lab-mobile.webp",
            "facts": [
                "Prof. Nitori Kawashiro's waterwheel-powered robotics & danmaku-engineering lab beside the rushing Genbu Mountain Stream.",
                "Step inside for the **Touhou Reconstruction & Local TH08 BGM Terminal** (`th08-web`, BYO legal `thbgm.dat` player, and Danmaku Practicum)!",
                "Powered 100% by Genbu Ravine hydro-turbines and suspiciously enthusiastic cucumbers."
            ],
        },
        custom_id="bldg_kappa_workshop",
    )
    add_building(
        "touhou/tengu_press.png", 38, 16, "Bunbunmaru Tengu Press",
        {
            "speaker": "Bunbunmaru Tengu Press & Media School",
            "facts": [
                "Headquarters of Prof. Aya Shameimaru's School of Tengu Journalism & Media on the eastern mountain wind-ridge.",
                "Step inside to investigate **Incident Case TU-IR-142** (Bunbunmaru printed 'Late Bell Rings' nine minutes *before* the bell rang!) or post an anonymous scoop!",
                "Motto: 'Fast as the wind, twice as dramatic, retractions available upon written appeal.'"
            ],
        },
        custom_id="bldg_tengu_press",
    )
    add_building(
        "touhou/moriya_shrine.png", 28, 22, "Moriya Faith & Policy Hall",
        {
            "speaker": "Moriya Shrine — Faith, Pluralism & Public Life",
            "facts": [
                "Perched high on the Youkai Mountain autumn maple terrace, led by Sanae Kochiya, Kanako Yasaka, and Suwako Moriya.",
                "Houses the Comparative Miracles Seminar and the Hisoutensoku Civic Robotics Display.",
                "Their ridge wind-shrine generates 40% of East Campus's lantern power (and 100% of Hakurei Shrine's side-eye)."
            ],
        },
    )
    add_building(
        "touhou/gap_station.png", 17, 8, "Gap Station: Youkai Mountain",
        transit_station="youkai_mountain",
    )

    # === SOUTH-WEST: HAKUREI GATE & GREAT HAKUREI SHRINE (CANONICAL ORIGIN) ===
    add_building(
        "touhou/hakurei_shrine.png", -25, -10, "Hakurei Shrine",
        {
            "speaker": "Hakurei Shrine & Main Gate — Campus Founding Sanctuary",
            "portrait": "portraits/campus-hero-mobile.webp",
            "facts": [
                "Canonical southwest origin of Gensokyo National Touhou University — 'From Hakurei Gate, never mistake a shortcut for the same road.'",
                "Step inside to visit the expanded **Hakurei Shrine Sanctuary**, practice Spell-Card Rules, or leave an offering in the ledger!",
                "Tea on the veranda is free; low-altitude broom flight within 12 paces of the Torii is strictly prohibited."
            ],
        },
        custom_id="bldg_hakurei",
    )
    add_building(
        "touhou/gap_station.png", -33, -11, "Gap Station: Hakurei Gate",
        transit_station="hakurei_gate",
    )
    add_building("touhou/campus_dorm_west.png", -14, -19, "Sakura Tea-House Dorm")

    # === SOUTH-CENTER: HUMAN VILLAGE & HISTORY QUARTER ===
    add_building(
        "touhou/hieda_history_hall.png", 8, -11, "Hieda History Hall",
        {
            "speaker": "Hieda History Hall & Terakoya",
            "portrait": "portraits/hieda-history-hall-mobile.webp",
            "facts": [
                "School of History, Memory & Village Studies — home of Dean Keine Kamishirasawa and Archivist Hieda no Akyuu.",
                "Step inside to take the **Touhou University Entrance Exam**, investigate **Incident Case TU-IR-142**, and browse the Hieda Chronicle!",
                "Every room is audited weekly to verify no lectures were accidentally erased during the last full moon."
            ],
        },
        custom_id="bldg_hieda",
    )
    add_building(
        "touhou/mystia_izakaya.png", -7, -11, "Mystia's Night Sparrow",
        {
            "speaker": "Mystia's Night Sparrow Campus Izakaya",
            "facts": [
                "Lantern-lit village dining pavilion run by Mystia Lorelei. Famous for charcoal-grilled lamprey skewers and late-night study ramen.",
                "Step inside for a warm skewer speed boost, Prismriver-style Jukebox tunes, and the dining guestbook!",
                "Yuyuko Saigyouji holds the all-time dining-hall record (undisputed since Orientation Week)."
            ],
        },
        custom_id="bldg_mystia",
    )
    add_building(
        "touhou/kourindou.png", -7, -20, "Kourindou Antiques",
        {
            "speaker": "Kourindou — Outside-Object Appraisal Desk",
            "facts": [
                "Curated by Rinnosuke Morichika. Step inside to run **Outside-Object Appraisals** — inspect drifting Outside World artifacts, test tsukumogami agency, and receive Rinnosuke's canonical ruling!",
                "Currently displaying a cracked 'Pocket Glass Slab' and a 'Solar Calculating Talisman' (both marked 'not for sale yet').",
                "No item has ever successfully been purchased on the first visit."
            ],
        },
        custom_id="bldg_kourindou",
    )
    add_building(
        "touhou/suzunaan.png", 8, -20, "Suzunaan Bookshop",
        {
            "speaker": "Suzunaan Campus Bookshop",
            "facts": [
                "Run by Kosuzu Motoori — stocks official Touhou University textbooks, rare demon-script monographs, and `N0zoM1z0/th01..th20` source-reconstruction study guides.",
                "Please report any textbook that begins whispering in your backpack to Boundary Hall.",
                "Rumor says returning a forbidden overdue book opens one of the Six Phantasm Seals."
            ],
            "action": {"label": "Browse Touhou University Website", "url": "https://github.com/N0zoM1z0/touhou-university"},
        },
    )

    # === SOUTH-EAST: BAMBOO FOREST OF THE LOST & EIENTEI CLINIC ===
    add_building(
        "touhou/eientei_clinic.png", 36, -8, "Eientei Lunar Clinic",
        {
            "speaker": "Eientei University Hospital & Lunar Pharmacy",
            "portrait": "portraits/eientei-clinic-mobile.webp",
            "facts": [
                "School of Lunar Medicine & Life Science nestled deep in the Bamboo Forest of the Lost, directed by Prof. Eirin Yagokoro and Chief Resident Reisen U. Inaba.",
                "Step inside the expanded **Eientei Tatami Clinic & Moonlit Bamboo Pavilion** for the interactive **Eientei Triage Desk**, Hourai Herbal Tea speed boost, and Lunar Pharmacy!",
                "Open 24 hours; full-moon traffic diverts through the pharmacy corridor."
            ],
        },
        custom_id="bldg_eientei",
    )
    add_building(
        "touhou/gap_station.png", 19, -11, "Gap Station: Rabbit Stop",
        transit_station="eientei",
    )
    add_building("touhou/campus_dorm_east.png", 39, -20, "Bamboo Pavilion Dorm")

    # === 6 NEW ICONIC GENSOKYO CAMPUS LANDMARKS ===
    add_building("touhou/scarlet_clock_tower.png", -10, 22, "Scarlet Clock Tower")
    add_building("touhou/alice_dollhouse.png", -34, -2, "Alice's Dollhouse")
    add_building("touhou/myouren_bell_pavilion.png", 10, 22, "Myouren Bell Pavilion")
    add_building("touhou/hisoutensoku_statue.png", 39, 22, "Hisoutensoku Monument")
    add_building("touhou/saigyou_gazebo.png", -17, -11, "Saigyou Sakura Gazebo")
    add_building("touhou/dragon_statue.png", 10, -3, "Dragon God Statue")

    # === BATCH 1 SCENIC DISTRICT LANDMARKS (FILLING ALL 6 CAMPUS OPEN ZONES!) ===
    add_building("touhou/hakurei_onsen.png", -34, -20, "Hakurei Rear Hot Spring", custom_id="bldg_hakurei_onsen")
    add_building("touhou/sunflower_arbor.png", 30, 0, "Garden of the Sun Arbor", custom_id="bldg_sunflower_arbor")
    add_building("touhou/festival_yagura.png", 0, -24, "Village Festival Yagura", custom_id="bldg_festival_yagura")
    add_building("touhou/floating_torii.png", -7, 5, "Misty Lake Floating Torii", custom_id="bldg_floating_torii", interact_range=5.2)
    add_building("touhou/palanquin_anchor.png", 3, 22, "Palanquin Ship Anchor", custom_id="bldg_palanquin_anchor")

    # ========================================================================
    # 6. PLACE ATMOSPHERIC GENSOKYO PROPS (ZERO OVERLAP WITH FACADES/DOORS!)
    # ========================================================================
    pid = 0

    def add_prop(
        sprite: str,
        x: int,
        y: int,
        fp: list[list[int]] | None = None,
        layer: int = 18,
        interact: dict | None = None,
        flip_x: bool = False,
        off_x: float | None = None,
    ) -> None:
        nonlocal pid
        im = Image.open(SPRITES / sprite)
        w, h = im.size
        ent: dict = {
            "id": f"prop_{pid}",
            "kind": "prop",
            "layer": layer,
            "sprite": sprite,
            "x": x,
            "y": y,
            "pivotX": round(w / 2, 2),
            "pivotY": 16,
        }
        if off_x is not None:
            ent["offX"] = off_x
        if fp:
            ent["footprint"] = fp
        if flip_x:
            ent["flipX"] = True
        if interact:
            ent["interact"] = interact
        elif sprite in SPRITE_TO_PRESET:
            ent["interactPreset"] = SPRITE_TO_PRESET[sprite]
        entities.append(ent)
        pid += 1

    # Grand Vermilion Torii Gates (walkable central archways — only outer pillars block!)
    add_prop("touhou/props/torii_gate.png", 8, 7, fp=[[-1, 0], [1, 0]], layer=20)        # Boundary Hall Torii
    add_prop("touhou/props/torii_gate.png", -25, -21, fp=[[-1, 0], [1, 0]], layer=20)    # Hakurei Main Gate Outer Torii
    add_prop("touhou/props/torii_gate.png", -25, -16, fp=[[-1, 0], [1, 0]], layer=20)    # Hakurei Inner Shrine Torii
    add_prop("touhou/props/torii_gate.png", 27, 17, fp=[[-1, 0], [1, 0]], layer=20)      # Moriya Mountain Torii

    # Hakurei Donation Box (in Hakurei Shrine courtyard)
    add_prop("touhou/props/donation_box.png", -25, -13, fp=[[0, 0]], layer=18)

    # Campus Incident & Notice Boards
    add_prop("touhou/props/notice_board.png", 3, 7, fp=[[0, 0]])
    add_prop("touhou/props/notice_board.png", -13, 18, fp=[[0, 0]])
    add_prop("touhou/props/notice_board.png", 2, -10, fp=[[0, 0]])

    # Eientei Bamboo Forest Wooden Signposts (canonical eientei-map.js trail markers!)
    add_prop("touhou/props/wooden_signpost.png", 20, -5, fp=[[0, 0]])    # East Gate -> Rabbit Stop
    add_prop("touhou/props/wooden_signpost.png", 26, -12, fp=[[0, 0]])   # Lantern Fork (灯)
    add_prop("touhou/props/wooden_signpost.png", 29, -22, fp=[[0, 0]], interact={
        "speaker": "False Clearing Stone Marker (偽の開け地)",
        "facts": [
            "You have wandered into the canonical **False Clearing** from the Eientei Bamboo Map! Every bamboo stalk here looks faintly like the previous one.",
            "Carved on the back in hasty rabbit handwriting: 'Definitely NOT Eientei — turn back north to Lantern Fork and head east! — Tewi'",
            "Fujiwara no Mokou sometimes guides lost freshmen back toward the main lanterns from here."
        ],
    })

    # Forest of Magic Glowing Mushroom Groves (around Seven-Day Lab, Alice's Dollhouse & Phantasm Cove!)
    mushrooms = [
        (-36, 17), (-35, 22), (-25, 22), (-36, 12), (-36, 14),
        (-37, 20), (-5, 24), (0, 24), (-37, 0), (-31, 0), (-36, -4),
        (-38, 5), (-35, 2),
    ]
    for mx, my in mushrooms:
        add_prop("touhou/props/mushroom_grove.png", mx, my, fp=[[0, 0]])

    # --- 12 NEW ICONIC TOUHOU OUTDOOR PROPS & INTERACTIVE EASTER EGGS ---
    # 1. Shrine Chōzuya Purification Water Basins (Hakurei Shrine & Moriya Shrine)
    add_prop("touhou/props/shrine_water_basin.png", -22, -14, fp=[[0, 0], [1, 0]])
    add_prop("touhou/props/shrine_water_basin.png", 24, 21, fp=[[0, 0], [1, 0]])

    # 2. Moriya Shrine's 4 Towering Sacred Onbashira Pillars!
    for ox_p, oy_p in [(22, 24), (34, 24), (22, 20), (34, 20)]:
        add_prop("touhou/props/onbashira_pillar.png", ox_p, oy_p, fp=[[0, 0]])

    # 3. Japanese Festival Dango & Takoyaki Yatai Carts (Village, Boundary Plaza & Hakurei Approach!)
    add_prop("touhou/props/festival_dango_stall.png", -4, -14, fp=[[0, 0], [1, 0]])
    add_prop("touhou/props/festival_dango_stall.png", 14, 9, fp=[[0, 0], [1, 0]])
    add_prop("touhou/props/festival_dango_stall.png", -30, -14, fp=[[0, 0], [1, 0]])

    # 4. Red Wagasa Tea Parasols & Sakura Mochi Seats (Gazebo, Eientei, Village & Scarlet Shore!)
    for tx, ty in [(-15, -13), (-19, -13), (32, -8), (40, -8), (-11, -13), (-12, 20)]:
        add_prop("touhou/props/tea_parasol_set.png", tx, ty, fp=[[0, 0]])

    # 5. Yukari's Bobbing, Blinking Floating Boundary Gaps (Phantasm Cove, Bell Hill & False Clearing!)
    for gx_r, gy_r in [(-6, 21), (5, 20), (25, -23)]:
        add_prop("touhou/props/yukari_gap_rift.png", gx_r, gy_r, fp=[[0, 0]], layer=19)

    # 6. Cirno's Sparkling Frozen Frog & "9" Ice Sculptures (Ice Fairy Islet & Misty Lake Shore!)
    add_prop("touhou/props/cirno_ice_sculpture.png", -16, 5, fp=[[0, 0]])
    add_prop("touhou/props/cirno_ice_sculpture.png", -15, 14, fp=[[0, 0]])

    # 7. Genbu Ravine Wooden Hydro Waterwheels beside Kappa Workshop!
    add_prop("touhou/props/kappa_waterwheel.png", 26, 9, fp=[[0, 0]], layer=17)
    add_prop("touhou/props/kappa_waterwheel.png", 19, 10, fp=[[0, 0]], layer=17)

    # 8. Witch Broom Parking Racks ("No Low-Altitude Flying Inside!")
    add_prop("touhou/props/marisa_broom_rack.png", -28, 18, fp=[[0, 0]])
    add_prop("touhou/props/marisa_broom_rack.png", -22, 18, fp=[[0, 0]])
    add_prop("touhou/props/marisa_broom_rack.png", 4, 9, fp=[[0, 0]])

    # 9. Lunar Rabbit Mochi-Pounding Usu Mortars (Eientei Clinic & Rabbit Express Stop!)
    add_prop("touhou/props/eientei_mortar.png", 34, -10, fp=[[0, 0]])
    add_prop("touhou/props/eientei_mortar.png", 38, -10, fp=[[0, 0]])
    add_prop("touhou/props/eientei_mortar.png", 24, -11, fp=[[0, 0]])

    # 10. Mossy Roadside Stone Jizō Guardian Statues with Red Bibs
    for jx, jy in [(-31, 6), (31, 16), (25, -10), (-27, -21)]:
        add_prop("touhou/props/stone_jizo_statue.png", jx, jy, fp=[[0, 0]])

    # 11. Shrine Ema Prayer Plaque Racks (Hakurei Shrine, Moriya Shrine & Hieda Exam Hall!)
    add_prop("touhou/props/ema_wish_rack.png", -28, -14, fp=[[0, 0]])
    add_prop("touhou/props/ema_wish_rack.png", 31, 20, fp=[[0, 0]])
    add_prop("touhou/props/ema_wish_rack.png", 12, -13, fp=[[0, 0]])

    # 12. Yuuka's Radiant Golden Sunflower & Wildflower Meadow Patches
    for fx, fy in [
        (4, -3), (15, -3), (-15, -5), (-31, -5),
        (44, 1), (-4, 12), (15, 20), (45, -12), (-17, -24),
        # Lush Garden of the Sun sunflower sea cleanly framing Yuuka's Floral Arbor & fences!
        (26, 0), (27, 2), (33, 2), (34, 0), (25, -3), (35, -3),
    ]:
        add_prop("touhou/props/flower_sunflower_patch.png", fx, fy, fp=[[0, 0]])

    # 12b. Batch 1 Interactive Touhou Scenic Props across all 6 newly populated zones!
    # SW: Former Hell Subterranean Geyser Vent beside Hakurei Hot Spring
    add_prop("touhou/props/geyser_vent.png", -35, -24, fp=[[0, 0]], layer=18)
    # SE North Lawn: Yuuka's White Picket Garden Fences & Warning Signs
    add_prop("touhou/props/garden_fence.png", 27, -2, fp=[[0, 0]], layer=18)
    add_prop("touhou/props/garden_fence.png", 33, -2, fp=[[0, 0]], layer=18)
    # South-Center Human Village: Goldfish Scooping Stall, Suzunaan Bookstall & Terakoya Chalkboard
    add_prop("touhou/props/kingyo_stall.png", 4, -14, fp=[[0, 0], [1, 0]], layer=18, off_x=0.5)
    add_prop("touhou/props/suzunaan_bookstall.png", 12, -21, fp=[[0, 0]], layer=18)
    add_prop("touhou/props/terakoya_desk.png", 4, -11, fp=[[0, 0]], layer=18)
    # Misty Lake NE Peninsula: Angling Pier Deck seated cleanly in the waterline facing the Floating Torii!
    add_prop("touhou/props/fishing_deck.png", -7, 9, fp=[[0, 0]], layer=18)
    # North Ridge: Aki Sisters' Roasted Sweet-Potato Autumn Bonfire
    add_prop("touhou/props/autumn_bonfire.png", 18, 21, fp=[[0, 0]], layer=18)
    # West Forest of Magic: Bubbling Witch Cauldron & Drifted Outside-World Vending Machine (tucked cleanly off-path!)
    add_prop("touhou/props/witch_cauldron.png", -36, 4, fp=[[0, 0]], layer=18)
    add_prop("touhou/props/outside_vending.png", -35, -5, fp=[[0, 0]], layer=19)

    # 13. Nitori's Interactive Aimable Kappa Human-Launcher Catapults (3 scenic launchpads!)
    for cx_p, cy_p in [(12, 8), (28, 11), (-22, -16)]:
        add_prop("touhou/props/kappa_catapult.png", cx_p, cy_p, fp=[[0, 0]], layer=19)

    # 14. Kappa Aerial Steam Cable Car Station Towers (4 full-campus lines · 13 towers · 4 interchange hubs!)
    for tx_p, ty_p in [
        # North Ridge Express (7-Day Lab <-> Misty Library <-> Boundary Hall <-> Kappa Ravine <-> Tengu Press)
        (-34, 18), (-21, 18), (2, 15), (20, 16), (42, 17),
        # Moriya High Ridge & Mid-Campus West/East Scenic Skyway Stations
        (21, 22), (-32, 1), (41, 1),
        # South Panorama Line (Hakurei Onsen <-> Hakurei Shrine <-> Human Village <-> Eientei <-> Bamboo Dorm)
        (-36, -15), (-21, -9), (4, -9), (30, -11), (35, -21),
    ]:
        add_prop("touhou/props/kappa_cable_tower.png", tx_p, ty_p, fp=[[0, 0]], layer=20)

    # 15. Misty Lake & Genbu Stream Wooden Boat Piers (press E to launch a free-roaming rowboat!)
    for bx_p, by_p in [(5, 3), (-13, 14), (-17, 6), (30, 8)]:
        add_prop("touhou/props/boat_pier.png", bx_p, by_p, fp=[[0, 0]], layer=18)

    # 16. Retro Japanese Touhou University Campus Loop Bus Stop Signs (9 commuter stops!)
    for bs_x, bs_y in [
        (-25, -5), (-29, 15), (-16, 18), (10, 7), (26, 15),
        (35, 15), (36, -12), (20, -14), (2, -5),
    ]:
        add_prop("touhou/props/touhou_bus_stop.png", bs_x, bs_y, fp=[[0, 0]], layer=19)

    # 2-seat Campus Cedar Benches (layer 17 so sitters at layer 25 sort cleanly in front!)
    benches = [
        (4, 11), (12, 11), (-14, 18), (-23, 18),
        (-21, -12), (-29, -12), (-3, -10), (13, -10),
        (31, -10), (41, -10), (20, 14), (34, 16),
        (-32, -22), (18, 23), (-5, -22),
    ]
    for bx, by in benches:
        add_prop("touhou/props/wooden_bench.png", bx, by, fp=[[0, 0]], layer=17)

    # Misty Lake Lotus Boats & Cirno's Ice Floes (floating on organic Misty Lake & Genbu Stream!)
    add_prop("touhou/props/lotus_boat.png", -11, 4, layer=14)
    add_prop("touhou/props/lotus_boat.png", -23, 8, layer=14, flip_x=True)
    add_prop("touhou/props/lotus_boat.png", 12, 2, layer=14)
    add_prop("touhou/props/ice_floe.png", -14, 7, layer=14)
    add_prop("touhou/props/ice_floe.png", -22, 3, layer=14)
    add_prop("touhou/props/ice_floe.png", -8, 1, layer=14)

    # Sakura Cherry Blossom Trees (Hakurei Shrine, Boundary Hall, Village & Sakura Dorm!)
    sakuras = [
        (-30, -16), (-20, -16), (-30, -23), (-20, -23),
        (-19, -20), (-9, -22), (4, 15), (13, 15),
        (3, 11), (14, 11), (-12, 21), (-24, 21),
        (13, -15), (-13, -15), (-4, -25), (4, -25), (14, -23),
    ]
    for tx, ty in sakuras:
        add_prop("touhou/props/sakura_tree.png", tx, ty, fp=[[0, 0]])

    # Dense Bamboo Grove Clusters (SE Bamboo Forest of the Lost around Eientei & False Clearing!)
    bamboos = [
        (18, -17), (21, -21), (20, -25), (24, -17), (31, -16),
        (34, -17), (45, -16), (45, -8), (43, -24), (33, -24),
        (23, -25), (30, -25), (18, -23), (44, -18), (31, -4),
        (45, -3), (26, -7), (29, -9), (18, -3),
    ]
    for tx, ty in bamboos:
        add_prop("touhou/props/bamboo_cluster.png", tx, ty, fp=[[0, 0]])

    # Blazing Autumn Maples (NE Youkai Mountain Foothills & Genbu Ravine!)
    maples = [
        (19, 19), (21, 25), (35, 25), (36, 20), (44, 19),
        (44, 13), (31, 17), (18, 11), (43, 24), (29, 10),
        (32, 10), (14, 23),
    ]
    for tx, ty in maples:
        add_prop("touhou/props/autumn_maple.png", tx, ty, fp=[[0, 0]])

    # Sacred Mountain Cedar Trees (Shrine sanctuaries, Forest of Magic perimeter & Phantasm Cove!)
    cedars = [
        (-38, -16), (-38, -25), (-37, -7), (-37, 15), (-37, 24),
        (-13, 25), (1, 25), (17, 24), (44, 22), (44, 3),
        (-28, 24), (-20, 24),
    ]
    for tx, ty in cedars:
        add_prop("touhou/props/cedar_tree.png", tx, ty, fp=[[0, 0]])

    # Mossy Stone Toro Lanterns (Shrine approaches, Eientei lanterns, Boundary Hall & Phantasm Cove!)
    stone_lanterns = [
        (6, 9), (10, 9), (6, 12), (10, 12),
        (-27, -18), (-23, -18), (-27, -14), (-23, -14),
        (25, 19), (29, 19), (-5, 22), (-1, 22),
        (32, -11), (40, -11), (26, -21),
        (-31, -18), (-37, -21), (1, 21),
    ]
    for lx, ly in stone_lanterns:
        add_prop("touhou/props/stone_lantern.png", lx, ly, fp=[[0, 0]])

    # Warm Paper Chochin Lantern Posts (bridgeheads, village lanes & bamboo lantern fork!)
    lantern_posts = [
        (-2, 4), (2, 3), (-2, -4), (2, -4),
        (-29, -5), (-25, -4), (-29, 14), (-25, 14),
        (20, 8), (24, 8), (20, 0), (24, 0),
        (35, 3), (39, 3), (35, 11), (39, 13),
        (-3, -16), (3, -16), (25, -12), (29, -12),
        (-3, -22), (3, -22), (-11, -21), (-9, 12),
    ]
    for lx, ly in lantern_posts:
        add_prop("touhou/props/paper_lantern_post.png", lx, ly, fp=[[0, 0]])

    # ========================================================================
    # 7. COMPUTE WALKABILITY GRID (rows[0]=maxY, '#' = walkable, '.' = blocked)
    # ========================================================================
    walk = [[grid[ly][lx] in WALKABLE_TILES for lx in range(W)] for ly in range(H)]
    for ent in entities:
        fp = ent.get("footprint")
        if not fp:
            continue
        ex, ey = int(ent["x"]), int(ent["y"])
        for dx, dy in fp:
            lx = ex + dx - OX
            ly = ey + dy - OY
            if 0 <= lx < W and 0 <= ly < H:
                walk[ly][lx] = False

    walkable_rows = []
    for ly in range(H - 1, -1, -1):
        walkable_rows.append("".join("#" if walk[ly][lx] else "." for lx in range(W)))

    # ========================================================================
    # 8. WRITE WORLD JSON FILES & FALLBACK GROUND.PNG
    # ========================================================================
    tiles_json = {
        "tileSize": TS,
        "origin": {"x": OX, "y": OY},
        "width": W,
        "height": H,
        "rows": ["".join(row) for row in grid],
    }
    walkable_json = {
        "tileSize": TS,
        "origin": {"x": OX, "y": OY},
        "width": W,
        "height": H,
        "spawn": {"x": 0, "y": 0},
        "walkableRows": walkable_rows,
    }
    (WORLD / "tiles.json").write_text(json.dumps(tiles_json, indent=2) + "\n")
    (WORLD / "walkable.json").write_text(json.dumps(walkable_json, indent=2) + "\n")
    (WORLD / "entities.json").write_text(json.dumps(entities, indent=2, ensure_ascii=False) + "\n")

    ground = Image.new("RGBA", (W * TS, H * TS), (66, 138, 188, 255))
    tiles_cache = [atlas.crop((i * TS, 0, (i + 1) * TS, TS)) for i in range(16)]
    for ly in range(H):
        py = (H - 1 - ly) * TS
        for lx in range(W):
            t_idx = TILE_INDEX.get(grid[ly][lx], 0)
            ground.paste(tiles_cache[t_idx], (lx * TS, py))
    ground.save(WORLD / "ground.png", optimize=True)

    # ========================================================================
    # 9. WRITE MASTER CONFIG.JSON (28 skins, 12 fixed + 16 wandering NPCs, 6 districts)
    # ========================================================================
    playable_skins = [
        {"id": "reimu", "name": "Reimu Hakurei", "sprite": "characters/reimu.png"},
        {"id": "marisa", "name": "Marisa Kirisame", "sprite": "characters/marisa.png"},
        {"id": "yukari", "name": "Yukari Yakumo", "sprite": "characters/yukari.png"},
        {"id": "keine", "name": "Keine Kamishirasawa", "sprite": "characters/keine.png"},
        {"id": "patchouli", "name": "Patchouli Knowledge", "sprite": "characters/patchouli.png"},
        {"id": "eirin", "name": "Eirin Yagokoro", "sprite": "characters/eirin.png"},
        {"id": "nitori", "name": "Nitori Kawashiro", "sprite": "characters/nitori.png"},
        {"id": "aya", "name": "Aya Shameimaru", "sprite": "characters/aya.png"},
        {"id": "sakuya", "name": "Sakuya Izayoi", "sprite": "characters/sakuya.png"},
        {"id": "remilia", "name": "Remilia Scarlet", "sprite": "characters/remilia.png"},
        {"id": "flandre", "name": "Flandre Scarlet", "sprite": "characters/flandre.png"},
        {"id": "cirno", "name": "Cirno", "sprite": "characters/cirno.png"},
        {"id": "alice", "name": "Alice Margatroid", "sprite": "characters/alice.png"},
        {"id": "youmu", "name": "Youmu Konpaku", "sprite": "characters/youmu.png"},
        {"id": "yuyuko", "name": "Yuyuko Saigyouji", "sprite": "characters/yuyuko.png"},
        {"id": "reisen", "name": "Reisen U. Inaba", "sprite": "characters/reisen.png"},
        {"id": "kaguya", "name": "Kaguya Houraisan", "sprite": "characters/kaguya.png"},
        {"id": "mokou", "name": "Fujiwara no Mokou", "sprite": "characters/mokou.png"},
        {"id": "sanae", "name": "Sanae Kochiya", "sprite": "characters/sanae.png"},
        {"id": "suwako", "name": "Suwako Moriya", "sprite": "characters/suwako.png"},
        {"id": "akyuu", "name": "Hieda no Akyuu", "sprite": "characters/akyuu.png"},
        {"id": "kosuzu", "name": "Kosuzu Motoori", "sprite": "characters/kosuzu.png"},
        {"id": "rinnosuke", "name": "Rinnosuke Morichika", "sprite": "characters/rinnosuke.png"},
        {"id": "mystia", "name": "Mystia Lorelei", "sprite": "characters/mystia.png"},
        {"id": "meiling", "name": "Hong Meiling", "sprite": "characters/meiling.png"},
        {"id": "ran", "name": "Ran Yakumo", "sprite": "characters/ran.png"},
        {"id": "chen", "name": "Chen", "sprite": "characters/chen.png"},
        {"id": "koishi", "name": "Koishi Komeiji", "sprite": "characters/koishi.png"},
        {"id": "wriggle", "name": "Wriggle Nightbug", "sprite": "characters/wriggle.png"},
        {"id": "yuuka", "name": "Yuuka Kazami", "sprite": "characters/yuuka.png"},
    ]

    # Fixed campus faculty & iconic greeters placed cleanly in front of their canonical landmarks!
    fixed_npcs = [
        {"id": "npc_reimu", "name": "Prof. Reimu", "x": -25, "y": -12, "facing": [0, -1], "sprite": "characters/reimu.png", "dialogue": "reimu.json"},
        {"id": "npc_yukari", "name": "Prof. Yukari", "x": 8, "y": 11, "facing": [0, -1], "sprite": "characters/yukari.png", "dialogue": "yukari.json"},
        {"id": "npc_keine", "name": "Dean Keine", "x": 8, "y": -13, "facing": [0, -1], "sprite": "characters/keine.png", "dialogue": "keine.json"},
        {"id": "npc_patchouli", "name": "Prof. Patchouli", "x": -18, "y": 18, "facing": [0, -1], "sprite": "characters/patchouli.png", "dialogue": "patchouli.json"},
        {"id": "npc_marisa", "name": "Prof. Marisa", "x": -31, "y": 18, "facing": [0, -1], "sprite": "characters/marisa.png", "dialogue": "marisa.json"},
        {"id": "npc_eirin", "name": "Prof. Eirin", "x": 36, "y": -10, "facing": [0, -1], "sprite": "characters/eirin.png", "dialogue": "eirin.json"},
        {"id": "npc_nitori", "name": "Prof. Nitori", "x": 23, "y": 13, "facing": [0, -1], "sprite": "characters/nitori.png", "dialogue": "nitori.json"},
        {"id": "npc_aya", "name": "Prof. Aya", "x": 38, "y": 14, "facing": [0, -1], "sprite": "characters/aya.png", "dialogue": "aya.json"},
        {"id": "npc_meiling", "name": "Meiling", "x": -31, "y": 9, "facing": [0, -1], "sprite": "characters/meiling.png", "dialogue": "meiling.json"},
        {"id": "npc_rinnosuke", "name": "Rinnosuke", "x": -7, "y": -22, "facing": [0, -1], "sprite": "characters/rinnosuke.png", "dialogue": "rinnosuke.json"},
        {"id": "npc_mystia", "name": "Mystia", "x": -7, "y": -13, "facing": [0, -1], "sprite": "characters/mystia.png", "dialogue": "mystia.json"},
        {"id": "npc_kosuzu", "name": "Kosuzu", "x": 8, "y": -22, "facing": [0, -1], "sprite": "characters/kosuzu.png", "dialogue": "kosuzu.json"},
        {"id": "npc_mokou_guide", "name": "Mokou", "x": 27, "y": -22, "facing": [0, -1], "sprite": "characters/mokou.png", "dialogue": "mokou.json"},
        {"id": "npc_cirno_islet", "name": "Cirno (9)", "x": -18, "y": 5, "facing": [0, 1], "sprite": "characters/cirno.png", "dialogue": "cirno.json"},
        {"id": "npc_yuuka", "name": "Yuuka", "x": 28, "y": -1, "facing": [0, -1], "sprite": "characters/yuuka.png", "dialogue": "yuuka.json"},
    ]

    wandering_npcs = [
        {"id": "npc_sakuya", "name": "Sakuya", "sprite": "characters/sakuya.png", "dialogue": "sakuya.json"},
        {"id": "npc_remilia", "name": "Remilia", "sprite": "characters/remilia.png", "dialogue": "remilia.json"},
        {"id": "npc_flandre", "name": "Flandre", "sprite": "characters/flandre.png", "dialogue": "flandre.json"},
        {"id": "npc_alice", "name": "Alice", "sprite": "characters/alice.png", "dialogue": "alice.json"},
        {"id": "npc_youmu", "name": "Youmu", "sprite": "characters/youmu.png", "dialogue": "youmu.json"},
        {"id": "npc_yuyuko", "name": "Yuyuko", "sprite": "characters/yuyuko.png", "dialogue": "yuyuko.json"},
        {"id": "npc_reisen", "name": "Reisen", "sprite": "characters/reisen.png", "dialogue": "reisen.json"},
        {"id": "npc_kaguya", "name": "Kaguya", "sprite": "characters/kaguya.png", "dialogue": "kaguya.json"},
        {"id": "npc_sanae", "name": "Sanae", "sprite": "characters/sanae.png", "dialogue": "sanae.json"},
        {"id": "npc_suwako", "name": "Suwako", "sprite": "characters/suwako.png", "dialogue": "suwako.json"},
        {"id": "npc_akyuu", "name": "Akyuu", "sprite": "characters/akyuu.png", "dialogue": "akyuu.json"},
        {"id": "npc_ran", "name": "Ran", "sprite": "characters/ran.png", "dialogue": "ran.json"},
        {"id": "npc_chen", "name": "Chen", "sprite": "characters/chen.png", "dialogue": "chen.json"},
        {"id": "npc_koishi", "name": "Koishi", "sprite": "characters/koishi.png", "dialogue": "koishi.json"},
        {"id": "npc_wriggle", "name": "Wriggle", "sprite": "characters/wriggle.png", "dialogue": "wriggle.json"},
    ]

    pois = [
        {"name": "Vermilion Shrine Bridge", "x": 0, "y": 0},
        {"name": "Hakurei Shrine & Main Gate", "x": -25, "y": -14},
        {"name": "Boundary Hall Grand Plaza", "x": 8, "y": 10},
        {"name": "Misty Lake Library", "x": -18, "y": 17},
        {"name": "Seven-Day Magic Lab", "x": -31, "y": 17},
        {"name": "Cirno's Ice Fairy Islet", "x": -18, "y": 6},
        {"name": "Phantasm Dream Gate", "x": -3, "y": 21},
        {"name": "Kappa Joint Workshop", "x": 23, "y": 12},
        {"name": "Moriya Shrine Sanctuary", "x": 28, "y": 20},
        {"name": "Bunbunmaru Tengu Press", "x": 38, "y": 13},
        {"name": "Hieda History Hall", "x": 8, "y": -14},
        {"name": "Kourindou Appraisal", "x": -7, "y": -23},
        {"name": "Mystia's Night Sparrow", "x": -7, "y": -14},
        {"name": "Suzunaan Bookshop", "x": 8, "y": -23},
        {"name": "Eientei Lunar Clinic", "x": 36, "y": -11},
        {"name": "False Clearing (Bamboo Forest)", "x": 27, "y": -21},
        {"name": "Scarlet Clock Tower", "x": -10, "y": 19},
        {"name": "Alice's Dollhouse", "x": -34, "y": -4},
        {"name": "Myouren Bell Pavilion", "x": 10, "y": 19},
        {"name": "Hisoutensoku Monument", "x": 39, "y": 19},
        {"name": "Saigyou Sakura Gazebo", "x": -17, "y": -14},
        {"name": "Dragon God Square", "x": 10, "y": -5},
        {"name": "Hakurei Rear Hot Spring", "x": -34, "y": -22},
        {"name": "Garden of the Sun", "x": 30, "y": -2},
        {"name": "Human Village Festival Yagura", "x": 0, "y": -21},
        {"name": "Misty Lake Angling Pier", "x": -7, "y": 10},
        {"name": "Palanquin Ship Anchor", "x": 3, "y": 20},
        {"name": "Aki Sisters' Autumn Bonfire", "x": 18, "y": 20},
        {"name": "Outside-World Vending Machine", "x": -34, "y": -5},
    ]

    districts = [
        {"name": "Misty Lake & Forest of Magic", "x1": -40, "y1": 2, "x2": -4, "y2": 27},
        {"name": "Boundary Hall & Phantasm Mist", "x1": -3, "y1": 3, "x2": 16, "y2": 27},
        {"name": "Youkai Mountain & Genbu Ravine", "x1": 17, "y1": 2, "x2": 47, "y2": 27},
        {"name": "Hakurei Gate & Shrine Sanctuary", "x1": -40, "y1": -28, "x2": -13, "y2": -3},
        {"name": "Human Village & History Quarter", "x1": -12, "y1": -28, "x2": 16, "y2": -3},
        {"name": "Bamboo Forest of the Lost & Eientei", "x1": 17, "y1": -28, "x2": 47, "y2": -2},
    ]

    transit_stops = [
        {"id": "misty_lake", "name": "Misty Lake Library", "x": -8, "y": 15},
        {"id": "youkai_mountain", "name": "Youkai Mountain Ravine", "x": 17, "y": 3},
        {"id": "hakurei_gate", "name": "Hakurei Gate (Origin)", "x": -33, "y": -13},
        {"id": "eientei", "name": "Rabbit Stop · Eientei", "x": 19, "y": -13},
    ]

    config = {
        "townName": "Real Touhou University",
        "audio": "",
        "tuning": {
            "playerSpeed": 4.4,
            "npcSpeed": 2.2,
            "aoiRadius": 20,
            "maxPlayers": 200,
            "channelSoftCap": 150,
            "maxChannels": 64,
            "fallbackHosts": [],
        },
        "pois": pois,
        "playableSkins": playable_skins,
        "fixedNpcs": fixed_npcs,
        "wanderingNpcs": wandering_npcs,
        "districts": districts,
        "transitStops": transit_stops,
        "interactPresets": INTERACT_PRESETS,
    }
    (CONTENT / "config.json").write_text(json.dumps(config, indent=2, ensure_ascii=False) + "\n")

    # Sanity-check walkability of all fixed NPCs, POIs, and transit stops
    def is_walk(gx: int, gy: int) -> bool:
        lx, ly = gx - OX, gy - OY
        return 0 <= lx < W and 0 <= ly < H and walk[ly][lx]

    bad = []
    for n in fixed_npcs:
        if not is_walk(n["x"], n["y"]):
            bad.append(f"fixedNpc {n['id']} ({n['x']},{n['y']})")
    for p in pois:
        if not is_walk(p["x"], p["y"]):
            bad.append(f"poi {p['name']} ({p['x']},{p['y']})")
    for s in transit_stops:
        if not is_walk(s["x"], s["y"]):
            bad.append(f"transit {s['id']} ({s['x']},{s['y']})")
    if bad:
        raise RuntimeError("Unwalkable anchors detected:\n  " + "\n  ".join(bad))

    print(f"Generated canonical Gensokyo Touhou University world: {W}x{H}, {len(entities)} entities, {len(fixed_npcs)} fixed + {len(wandering_npcs)} wandering NPCs!")


if __name__ == "__main__":
    if "--force" not in sys.argv[1:]:
        sys.exit("This would overwrite the hand-edited campus with its first layout. Pass --force if that is what you want.")
    build_world()
