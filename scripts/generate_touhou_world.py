#!/usr/bin/env python3
"""
Generate the 88x56 Real Touhou University (幻想郷立東方大学) campus pocket-world:
  - public/content/world/tiles.json    (88x56 editable ASCII tilemap)
  - public/content/world/walkable.json (walkability derived from tiles + building footprints)
  - public/content/world/entities.json (zero-overlap Gensokyo University landmarks & props)
  - public/content/world/ground.png    (pre-rendered fallback / social preview)
  - public/content/config.json         (master config: skins, districts, transitStops, NPCs, POIs)
"""

import json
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

    def set_t(x: int, y: int, ch: str) -> None:
        lx, ly = x - OX, y - OY
        if 0 <= lx < W and 0 <= ly < H:
            grid[ly][lx] = ch

    def fill(x1: int, y1: int, x2: int, y2: int, ch: str) -> None:
        for y in range(y1, y2 + 1):
            for x in range(x1, x2 + 1):
                set_t(x, y, ch)

    # 1. Outer Misty Lake border (1 tile) + mossy stone embankment (1 tile)
    fill(OX, OY, OX + W - 1, OY, "W")
    fill(OX, OY + H - 1, OX + W - 1, OY + H - 1, "W")
    fill(OX, OY, OX, OY + H - 1, "W")
    fill(OX + W - 1, OY, OX + W - 1, OY + H - 1, "W")

    fill(OX + 1, OY + 1, OX + W - 2, OY + 1, "S")
    fill(OX + 1, OY + H - 2, OX + W - 2, OY + H - 2, "S")
    fill(OX + 1, OY + 1, OX + 1, OY + H - 2, "S")
    fill(OX + W - 2, OY + 1, OX + W - 2, OY + H - 2, "S")

    # 2. MISTY LAKE WATERWAY (y = -1..1) + stone embankments & lakeside gravel promenades
    fill(OX, -1, OX + W - 1, 1, "W")
    fill(OX + 1, 2, OX + W - 2, 2, "S")
    fill(OX + 1, -2, OX + W - 2, -2, "S")
    fill(OX + 2, 3, OX + W - 3, 3, "P")
    fill(OX + 2, -3, OX + W - 3, -3, "P")

    # 3. MAIN EAST-WEST CAMPUS AVENUES
    # Lakeside North Avenue (y = 4), flagstone walk at y = 5
    fill(-38, 4, 45, 4, "H")
    fill(-38, 5, 45, 5, "K")
    # Upper Academic Promenade (y = 19)
    fill(-38, 19, 45, 19, "P")
    # Lakeside South Avenue (y = -4), flagstone walk at y = -5
    fill(-38, -4, 45, -4, "H")
    fill(-38, -5, 45, -5, "K")

    # 4. NORTH-WEST: MISTY LAKE & SCARLET ACADEMIC QUARTER (x = -38..-2, y = 6..25)
    fill(-38, 6, -2, 25, "G")
    fill(-36, 6, -21, 10, "Q")      # Scarlet Gatehouse & Gap Station plaza
    fill(-34, 13, -11, 18, "Q")     # Seven-Day Lab & Misty Lake Library terrace
    fill(-19, 6, -13, 18, "K")      # Central Library stone walk
    fill(-31, 11, -27, 18, "K")     # Seven-Day Lab walk
    fill(-9, 6, -3, 10, "K")        # Suzunaan bookshop courtyard
    fill(-38, 12, -2, 12, "P")      # Cross gravel path
    for fx, fy in [(-22, 14), (-10, 14), (-21, 22), (-14, 22), (-3, 15)]:
        set_t(fx, fy, "F")

    # 5. NORTH-EAST: YOUKAI MOUNTAIN & KAPPA TECH DISTRICT (x = 2..45, y = 6..25)
    fill(2, 6, 45, 25, "G")
    fill(7, 6, 17, 18, "Q")         # Grand Boundary Hall Plaza
    fill(10, 6, 14, 15, "D")        # Ceremonial raked sand approach to Boundary Hall
    fill(22, 6, 44, 18, "K")        # Kappa Workshop & Tengu Press stone plaza
    fill(24, 13, 30, 17, "Q")       # Kappa Workshop apron
    fill(35, 13, 41, 17, "Q")       # Tengu Press apron
    fill(23, 20, 33, 25, "D")       # Moriya Shrine courtyard
    fill(18, 12, 44, 12, "P")       # Mountain footway
    for fx, fy in [(5, 8), (6, 15), (19, 9), (20, 22), (42, 21), (18, 15)]:
        set_t(fx, fy, "F")

    # 6. SOUTH-WEST: BAMBOO FOREST & LUNAR MEDICAL CAMPUS (x = -38..-2, y = -26..-6)
    fill(-38, -26, -2, -6, "C")     # Deep lush Bamboo Forest moss floor!
    fill(-38, -14, -2, -14, "P")    # Three-Breath Bamboo Way (E-W gravel path)
    fill(-27, -14, -21, -6, "Q")    # Eientei Campus Clinic arrival court
    fill(-28, -12, -20, -8, "D")    # Eientei raked bamboo courtyard
    fill(-13, -13, -5, -6, "K")     # Mystia's Night Sparrow dining plaza
    fill(-36, -13, -30, -6, "Q")    # Eientei Gap Station pavilion court
    fill(-23, -25, -21, -14, "P")   # South bamboo trail
    fill(-11, -25, -9, -14, "P")    # Night Sparrow south trail

    # 7. SOUTH-EAST: HAKUREI SHRINE, HUMAN VILLAGE & HISTORY QUARTER (x = 2..45, y = -26..-6)
    fill(2, -26, 45, -6, "G")
    fill(6, -14, 16, -6, "K")       # Hieda History Hall stone court
    fill(6, -25, 16, -17, "K")      # Kourindou antique plaza
    fill(2, -14, 45, -14, "P")      # Chronicle Stoneway (E-W gravel path)
    fill(22, -20, 34, -6, "D")      # Hakurei Shrine sacred gravel/sand precinct!
    fill(26, -25, 30, -6, "P")      # Hakurei Torii grand approach
    fill(36, -13, 43, -6, "Q")      # Hakurei Gap Station terrace
    fill(19, -25, 20, -6, "K")      # Village promenade from Kappa Bridge
    # Sakura petal meadows around Hakurei Shrine & Village
    for fx, fy in [
        (4, -8), (18, -8), (21, -11), (35, -8), (43, -17),
        (21, -22), (34, -22), (24, -23), (32, -23), (5, -22),
    ]:
        set_t(fx, fy, "F")

    # 8. CENTRAL VERMILION AVENUE (x = 0, flanked by flagstone walks at x = -1 and x = 1)
    fill(-1, -26, 1, 25, "K")
    fill(0, -26, 0, 25, "V")
    for iy in (4, -4):
        set_t(0, iy, "A")
        set_t(0, iy - 1, "Y")
        set_t(0, iy + 1, "Y")
        set_t(-1, iy, "X")
        set_t(1, iy, "X")
    set_t(0, -14, "Y")
    set_t(-1, -14, "P")
    set_t(1, -14, "P")
    set_t(0, 19, "Y")
    for bx in (-22, 19, 35):
        for iy in (4, -4):
            set_t(bx, iy, "X")

    # 9. FOUR WALKABLE 3-TILE VERMILION BRIDGES ACROSS MISTY LAKE (y = -2..2)
    for cx in (-22, 0, 19, 35):
        fill(cx - 1, -2, cx + 1, 2, "B")
        fill(cx - 2, -2, cx - 2, 2, "R")
        fill(cx + 2, -2, cx + 2, 2, "R")

    # 10. PLACE ALL TOUHOU UNIVERSITY BUILDINGS & LANDMARKS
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

    # === NORTH-WEST: MISTY LAKE & SCARLET ACADEMIC QUARTER ===
    add_building(
        "touhou/misty_lake_library.png", -16, 15, "Misty Lake Library",
        {
            "speaker": "Misty Lake Library (Scarlet Annex)",
            "portrait": "portraits/library-mobile.webp",
            "facts": [
                "Home to 36,000+ arcane volumes curated by Prof. Patchouli Knowledge. Several shelves hover politely out of reach during full moons.",
                "Step through the front doors to explore the Scarlet Reading Floor, consult the Spell-Card Archives, and sign the Interlibrary Ledger.",
                "Overdue policy: '120 years is insufficient to establish permanence.' (Currently under appeal by the Provost.)"
            ],
        },
        custom_id="bldg_library",
    )
    add_building(
        "touhou/seven_day_lab.png", -29, 15, "Seven-Day Elemental Lab",
        {
            "speaker": "Seven-Day Elemental Laboratory",
            "portrait": "portraits/seven-day-laboratory-mobile.webp",
            "facts": [
                "School of Magic Theory & Practice — where Prof. Marisa Kirisame teaches 'Reproducible Failure' and Alice Margatroid tests autonomous dolls.",
                "Enter to try the Mini-Hakkero Spell Calibration bench and the live Spell-Card Danmaku Practicum!",
                "Roof tile replacement budget: classified (Marisa insists the skylight was already open)."
            ],
        },
        custom_id="bldg_seven_day",
    )
    add_building(
        "touhou/scarlet_gatehouse.png", -33, 7, "Scarlet Gatehouse",
        {
            "speaker": "Scarlet Academic Gatehouse",
            "facts": [
                "Western academic entrance guarded by Hong Meiling. Visitor passes are checked with 100% vigilance between power naps.",
                "The wrought-iron crest depicts twin crimson wings framing an open grimoire.",
                "Marisa flies over this gate an average of 4.7 times per week."
            ],
        },
    )
    add_building(
        "touhou/gap_station.png", -24, 7, "Gap Station: Misty Lake",
        transit_station="misty_lake",
    )
    add_building(
        "touhou/suzunaan.png", -6, 7, "Suzunaan Bookshop",
        {
            "speaker": "Suzunaan Campus Bookshop",
            "facts": [
                "Run by Kosuzu Motoori — stocks official Touhou University textbooks, rare demon-script monographs, and Outside World computer science manuals.",
                "Carry the complete `N0zoM1z0/th01..th20` source-reconstruction study guides on Shelf 9.",
                "Please report any textbook that begins whispering in your backpack to Boundary Hall."
            ],
            "action": {"label": "Browse Touhou University Archive", "url": "https://github.com/N0zoM1z0/touhou-university"},
        },
    )
    add_building("touhou/campus_dorm_east.png", -32, 22)
    add_building("touhou/campus_dorm_west.png", -8, 22)

    # === NORTH-EAST: YOUKAI MOUNTAIN & KAPPA TECH DISTRICT ===
    add_building(
        "touhou/boundary_hall.png", 12, 16, "Boundary Hall",
        {
            "speaker": "Boundary Hall — Touhou University Main Complex",
            "portrait": "portraits/boundary-hall-mobile.webp",
            "facts": [
                "Flagship multi-zone complex of Gensokyo National Touhou University! Walk through the doors to explore Boundary Atrium, the Infinite Incident Corridor, the Sage's Mezzanine, and the Shrine Rooftop Overlook!",
                "Inside: Playable 60fps Spell-Card Danmaku Practicum, Hieda Chronicle Guestbook, and live faculty NPCs!",
                "Crowned with a golden Yin-Yang spire tuned by Yukari Yakumo to keep the campus simultaneously inside and outside common sense."
            ],
        },
        custom_id="bldg_boundary_hall",
    )
    add_building(
        "touhou/kappa_workshop.png", 27, 15, "Kappa Engineering Workshop",
        {
            "speaker": "Kappa Engineering Workshop (KPE)",
            "portrait": "portraits/kappa-lab-mobile.webp",
            "facts": [
                "Prof. Nitori Kawashiro's waterwheel-powered robotics & danmaku-engineering lab. Home of the Hisoutensoku Prototyping Club!",
                "Step inside to access the **Touhou Reconstruction & Local TH08 BGM Terminal** (`th08-web`, BYO legal `thbgm.dat` player, and Danmaku Practicum)!",
                "Powered 100% by Misty Lake hydro-turbines and suspiciously enthusiastic cucumbers."
            ],
        },
        custom_id="bldg_kappa_workshop",
    )
    add_building(
        "touhou/tengu_press.png", 39, 15, "Bunbunmaru Tengu Press",
        {
            "speaker": "Bunbunmaru Tengu Press & Media School",
            "facts": [
                "Headquarters of Prof. Aya Shameimaru's School of Tengu Journalism & Media. Headlines go to press approximately 30 seconds before events occur.",
                "Step inside to read the latest campus dispatches or drop an anonymous tip on the pressroom board!",
                "Motto: 'Fast as the wind, twice as dramatic, retractions available upon written appeal.'"
            ],
        },
        custom_id="bldg_tengu_press",
    )
    add_building(
        "touhou/moriya_shrine.png", 28, 22, "Moriya Faith & Policy Hall",
        {
            "speaker": "Moriya Hall — Faith, Pluralism & Public Life",
            "facts": [
                "School of Faith, Pluralism & Public Life, led by Sanae Kochiya, Kanako Yasaka, and Suwako Moriya.",
                "Houses the Comparative Miracles Seminar and the Hisoutensoku Civic Robotics Display.",
                "Their rooftop wind turbine generates 40% of East Campus's lantern power (and 100% of Hakurei Shrine's side-eye)."
            ],
        },
    )
    add_building(
        "touhou/gap_station.png", 39, 7, "Gap Station: Youkai Mountain",
        transit_station="youkai_mountain",
    )
    add_building("touhou/campus_dorm_east.png", 5, 22)

    # === SOUTH-WEST: BAMBOO FOREST & LUNAR MEDICAL CAMPUS ===
    add_building(
        "touhou/eientei_clinic.png", -24, -10, "Eientei Campus Clinic",
        {
            "speaker": "Eientei Campus Clinic & Lunar Pharmacy",
            "portrait": "portraits/eientei-clinic-mobile.webp",
            "facts": [
                "School of Lunar Medicine & Life Science directed by Prof. Eirin Yagokoro and Chief Resident Reisen Udongein Inaba.",
                "Walk inside for triage, Hourai Herbal Tea (grants a crisp movement speed boost!), and the Lunar Pharmacy jukebox.",
                "Warning: If the bamboo corridor outside suddenly loops twice, Tewi has been adjusting the welcome signs again."
            ],
        },
        custom_id="bldg_eientei",
    )
    add_building(
        "touhou/mystia_izakaya.png", -9, -10, "Mystia's Night Sparrow Izakaya",
        {
            "speaker": "Mystia's Night Sparrow Campus Dining Hall",
            "facts": [
                "Beloved lantern-lit campus dining pavilion run by Mystia Lorelei. Famous for charcoal-grilled lamprey skewers and late-night study ramen.",
                "Step inside for a warm skewer speed boost, Prismriver-style Jukebox tunes, and the dining guestbook!",
                "Yuyuko Saigyouji holds the all-time dining-hall record (undisputed since Orientation Week)."
            ],
        },
        custom_id="bldg_mystia",
    )
    add_building(
        "touhou/gap_station.png", -33, -10, "Gap Station: Eientei",
        transit_station="eientei",
    )
    add_building("touhou/campus_dorm_west.png", -28, -21)
    add_building("touhou/campus_dorm_east.png", -10, -21)

    # === SOUTH-EAST: HAKUREI SHRINE, HUMAN VILLAGE & HISTORY QUARTER ===
    add_building(
        "touhou/hakurei_shrine.png", 28, -9, "Hakurei Shrine",
        {
            "speaker": "Hakurei Shrine — Campus Founding Sanctuary",
            "facts": [
                "Ancestral shrine of Prof. Reimu Hakurei and ceremonial origin of the Great Hakurei Barrier.",
                "Enter to visit the Shrine Sanctuary, practice Spell-Card Rules, or leave a wish in the shrine ledger!",
                "Tea on the veranda is free; complaining about tuition in front of the shrine maiden is not advised."
            ],
        },
        custom_id="bldg_hakurei",
    )
    add_building(
        "touhou/hieda_history_hall.png", 11, -10, "Hieda History Hall",
        {
            "speaker": "Hieda History Hall & Terakoya",
            "portrait": "portraits/hieda-history-hall-mobile.webp",
            "facts": [
                "School of History, Memory & Village Studies — home of Dean Keine Kamishirasawa and Archivist Hieda no Akyuu.",
                "Step inside to take the **Touhou University Entrance Exam** and browse the Hieda Chronicle!",
                "Every room is audited weekly to verify no lectures were accidentally erased during the last full moon."
            ],
        },
        custom_id="bldg_hieda",
    )
    add_building(
        "touhou/kourindou.png", 11, -21, "Kourindou Curio & Appraisal",
        {
            "speaker": "Kourindou — Outside World Appraisal & Lost Property",
            "facts": [
                "Curated by Rinnosuke Morichika. Appraises Outside World drift artifacts, misplaced spell cards, and campus lost property.",
                "Currently displaying a 'Mechanical Keyboard' (classified as a loud percussion instrument) and a 'Game Boy' (classified as a pocket shrine).",
                "No item has ever successfully been purchased on the first visit."
            ],
        },
    )
    add_building(
        "touhou/gap_station.png", 39, -10, "Gap Station: Hakurei Gate",
        transit_station="hakurei_gate",
    )
    add_building("touhou/campus_dorm_west.png", 39, -21)

    # 11. PLACE PROPS (TREES, BAMBOO, TORII, LANTERNS, BENCHES, BOATS, ICE FLOE, NOTICE BOARDS)
    pid = 0

    def add_prop(
        sprite: str,
        x: int,
        y: int,
        fp: list[list[int]] | None = None,
        layer: int = 18,
        interact: dict | None = None,
        flip_x: bool = False,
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

    # Grand Torii Gates (walkable archways — only side pillars block or non-blocking decorative gates!)
    add_prop("touhou/props/torii_gate.png", 12, 7, fp=[[-1, 0], [1, 0]], layer=20)      # Boundary Hall Gate
    add_prop("touhou/props/torii_gate.png", 28, -18, fp=[[-1, 0], [1, 0]], layer=20)    # Hakurei Shrine Gate

    # Hakurei Donation Box (in Hakurei Shrine courtyard)
    add_prop("touhou/props/donation_box.png", 28, -13, fp=[[0, 0]], layer=18)

    # Campus Notice Boards (placed cleanly in plazas)
    add_prop("touhou/props/notice_board.png", 5, 7, fp=[[0, 0]])
    add_prop("touhou/props/notice_board.png", -16, 7, fp=[[0, 0]])
    add_prop("touhou/props/notice_board.png", 18, -8, fp=[[0, 0]])

    # 2-seat Campus Benches (layer 17 so sitters at layer 25 sort in front of backrest!)
    benches = [
        (-13, 10), (-20, 10), (8, 10), (16, 10),
        (23, 8), (33, 8), (-16, -7), (5, -7),
        (24, -16), (32, -16), (-4, 15), (43, -15),
    ]
    for bx, by in benches:
        add_prop("touhou/props/wooden_bench.png", bx, by, fp=[[0, 0]], layer=17)

    # Misty Lake Boats & Cirno's Study Ice Floe (floating on water y = 0!)
    add_prop("touhou/props/lotus_boat.png", -11, 0, layer=14)
    add_prop("touhou/props/lotus_boat.png", 9, 0, layer=14, flip_x=True)
    add_prop("touhou/props/lotus_boat.png", 27, 0, layer=14)
    add_prop("touhou/props/ice_floe.png", -31, 0, layer=14)
    add_prop("touhou/props/ice_floe.png", -15, 0, layer=14)

    # Sakura Cherry Blossom Trees (Hakurei Shrine, Boundary Hall & Lakeside)
    sakuras = [
        (7, 13), (17, 13), (22, -7), (34, -7),
        (23, -22), (33, -22), (-10, 15), (-22, 15),
        (4, -18), (18, -22), (-3, 21), (16, 22),
    ]
    for tx, ty in sakuras:
        add_prop("touhou/props/sakura_tree.png", tx, ty, fp=[[0, 0]])

    # Lush Bamboo Grove Clusters (SW Bamboo Forest around Eientei)
    bamboos = [
        (-36, -18), (-36, -24), (-32, -16), (-18, -17),
        (-16, -24), (-4, -17), (-4, -24), (-36, -6),
        (-18, -7), (-22, -24), (-3, -7),
    ]
    for tx, ty in bamboos:
        add_prop("touhou/props/bamboo_cluster.png", tx, ty, fp=[[0, 0]])

    # Autumn Maples (Youkai Mountain & Misty Lake edges)
    maples = [
        (21, 16), (33, 16), (44, 18), (35, 23),
        (-36, 16), (-23, 23), (20, 23), (44, 10),
    ]
    for tx, ty in maples:
        add_prop("touhou/props/autumn_maple.png", tx, ty, fp=[[0, 0]])

    # Sacred Cedar Trees (Shrine hills & outer avenues)
    cedars = [
        (44, -7), (44, -23), (23, -12), (33, -12),
        (-36, 23), (2, 15), (43, 23), (4, -24),
    ]
    for tx, ty in cedars:
        add_prop("touhou/props/cedar_tree.png", tx, ty, fp=[[0, 0]])

    # Stone Toro Lanterns (lining Shrine approach, Eientei path, Boundary Plaza)
    stone_lanterns = [
        (10, 9), (14, 9), (26, -16), (30, -16),
        (-26, -13), (-22, -13), (26, -11), (30, -11),
        (9, 13), (15, 13),
    ]
    for lx, ly in stone_lanterns:
        add_prop("touhou/props/stone_lantern.png", lx, ly, fp=[[0, 0]])

    # Paper Lantern Posts (along Misty Lake promenades & bridge heads)
    lantern_posts = [
        (-3, 3), (3, 3), (-3, -3), (3, -3),
        (-25, 3), (-19, 3), (16, 3), (22, 3),
        (32, 3), (38, 3), (-25, -3), (16, -3),
        (32, -3), (-14, -13), (-4, -13),
    ]
    for lx, ly in lantern_posts:
        add_prop("touhou/props/paper_lantern_post.png", lx, ly, fp=[[0, 0]])

    # 12. COMPUTE WALKABILITY GRID (from tiles + entity footprints)
    # Note: walkable.json rows[0] = maxY (+27), rows[H-1] = origin.y (-28), '#' = walkable, '.' = blocked!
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

    # 13. WRITE WORLD JSON FILES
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

    # 14. RENDER PRE-BAKED FALLBACK GROUND.PNG
    ground = Image.new("RGBA", (W * TS, H * TS), (70, 146, 196, 255))
    tiles_cache = [atlas.crop((i * TS, 0, (i + 1) * TS, TS)) for i in range(16)]
    for ly in range(H):
        py = (H - 1 - ly) * TS
        for lx in range(W):
            t_idx = TILE_INDEX.get(grid[ly][lx], 0)
            ground.paste(tiles_cache[t_idx], (lx * TS, py))
    ground.save(WORLD / "ground.png", optimize=True)

    # 15. WRITE MASTER CONFIG.JSON (28 playable Touhou skins, 8 fixed faculty, 16 wandering NPCs, POIs, districts, Gap Stations)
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
    ]

    # Fixed campus greeters & faculty on duty right outside their iconic buildings
    fixed_npcs = [
        {"id": "npc_reimu", "name": "Prof. Reimu", "x": 28, "y": -11, "facing": [0, -1], "sprite": "characters/reimu.png", "dialogue": "reimu.json"},
        {"id": "npc_yukari", "name": "Prof. Yukari", "x": 12, "y": 12, "facing": [0, -1], "sprite": "characters/yukari.png", "dialogue": "yukari.json"},
        {"id": "npc_keine", "name": "Dean Keine", "x": 11, "y": -12, "facing": [0, -1], "sprite": "characters/keine.png", "dialogue": "keine.json"},
        {"id": "npc_patchouli", "name": "Prof. Patchouli", "x": -16, "y": 13, "facing": [0, -1], "sprite": "characters/patchouli.png", "dialogue": "patchouli.json"},
        {"id": "npc_marisa", "name": "Prof. Marisa", "x": -29, "y": 13, "facing": [0, -1], "sprite": "characters/marisa.png", "dialogue": "marisa.json"},
        {"id": "npc_eirin", "name": "Prof. Eirin", "x": -24, "y": -12, "facing": [0, -1], "sprite": "characters/eirin.png", "dialogue": "eirin.json"},
        {"id": "npc_nitori", "name": "Prof. Nitori", "x": 27, "y": 13, "facing": [0, -1], "sprite": "characters/nitori.png", "dialogue": "nitori.json"},
        {"id": "npc_aya", "name": "Prof. Aya", "x": 39, "y": 13, "facing": [0, -1], "sprite": "characters/aya.png", "dialogue": "aya.json"},
        {"id": "npc_meiling", "name": "Meiling", "x": -33, "y": 5, "facing": [0, -1], "sprite": "characters/meiling.png", "dialogue": "meiling.json"},
        {"id": "npc_rinnosuke", "name": "Rinnosuke", "x": 11, "y": -23, "facing": [0, -1], "sprite": "characters/rinnosuke.png", "dialogue": "rinnosuke.json"},
        {"id": "npc_mystia", "name": "Mystia", "x": -9, "y": -12, "facing": [0, -1], "sprite": "characters/mystia.png", "dialogue": "mystia.json"},
        {"id": "npc_kosuzu", "name": "Kosuzu", "x": -6, "y": 5, "facing": [0, -1], "sprite": "characters/kosuzu.png", "dialogue": "kosuzu.json"},
    ]

    # Wandering Touhou characters commuting across bridges, libraries, shrines & cafes!
    wandering_npcs = [
        {"id": "npc_sakuya", "name": "Sakuya", "sprite": "characters/sakuya.png", "dialogue": "sakuya.json"},
        {"id": "npc_remilia", "name": "Remilia", "sprite": "characters/remilia.png", "dialogue": "remilia.json"},
        {"id": "npc_flandre", "name": "Flandre", "sprite": "characters/flandre.png", "dialogue": "flandre.json"},
        {"id": "npc_cirno", "name": "Cirno", "sprite": "characters/cirno.png", "dialogue": "cirno.json"},
        {"id": "npc_alice", "name": "Alice", "sprite": "characters/alice.png", "dialogue": "alice.json"},
        {"id": "npc_youmu", "name": "Youmu", "sprite": "characters/youmu.png", "dialogue": "youmu.json"},
        {"id": "npc_yuyuko", "name": "Yuyuko", "sprite": "characters/yuyuko.png", "dialogue": "yuyuko.json"},
        {"id": "npc_reisen", "name": "Reisen", "sprite": "characters/reisen.png", "dialogue": "reisen.json"},
        {"id": "npc_kaguya", "name": "Kaguya", "sprite": "characters/kaguya.png", "dialogue": "kaguya.json"},
        {"id": "npc_mokou", "name": "Mokou", "sprite": "characters/mokou.png", "dialogue": "mokou.json"},
        {"id": "npc_sanae", "name": "Sanae", "sprite": "characters/sanae.png", "dialogue": "sanae.json"},
        {"id": "npc_suwako", "name": "Suwako", "sprite": "characters/suwako.png", "dialogue": "suwako.json"},
        {"id": "npc_akyuu", "name": "Akyuu", "sprite": "characters/akyuu.png", "dialogue": "akyuu.json"},
        {"id": "npc_ran", "name": "Ran", "sprite": "characters/ran.png", "dialogue": "ran.json"},
        {"id": "npc_chen", "name": "Chen", "sprite": "characters/chen.png", "dialogue": "chen.json"},
        {"id": "npc_koishi", "name": "Koishi", "sprite": "characters/koishi.png", "dialogue": "koishi.json"},
    ]

    pois = [
        {"name": "Vermilion Shrine Bridge", "x": 0, "y": 0},
        {"name": "Boundary Hall Plaza", "x": 12, "y": 11},
        {"name": "Misty Lake Library", "x": -16, "y": 12},
        {"name": "Seven-Day Magic Lab", "x": -29, "y": 12},
        {"name": "Scarlet Academic Gate", "x": -33, "y": 4},
        {"name": "Suzunaan Bookshop", "x": -6, "y": 4},
        {"name": "Kappa Engineering Workshop", "x": 27, "y": 12},
        {"name": "Bunbunmaru Tengu Press", "x": 39, "y": 12},
        {"name": "Moriya Shrine Courtyard", "x": 28, "y": 20},
        {"name": "Eientei Campus Clinic", "x": -24, "y": -13},
        {"name": "Mystia's Night Sparrow", "x": -9, "y": -13},
        {"name": "Hakurei Shrine Courtyard", "x": 28, "y": -14},
        {"name": "Hieda History Hall", "x": 11, "y": -13},
        {"name": "Kourindou Appraisal", "x": 11, "y": -23},
        {"name": "Three-Breath Bamboo Way", "x": -18, "y": -14},
    ]

    districts = [
        {"name": "Misty Lake & Scarlet Quarter", "x1": -40, "y1": 3, "x2": -2, "y2": 27},
        {"name": "Youkai Mountain & Boundary Quad", "x1": 2, "y1": 3, "x2": 47, "y2": 27},
        {"name": "Bamboo Forest & Eientei Campus", "x1": -40, "y1": -28, "x2": -2, "y2": -3},
        {"name": "Hakurei Shrine & History Quarter", "x1": 2, "y1": -28, "x2": 47, "y2": -3},
        {"name": "Misty Lake Bridges", "x1": -40, "y1": -2, "x2": 47, "y2": 2},
    ]

    transit_stops = [
        {"id": "misty_lake", "name": "Misty Lake Library", "x": -24, "y": 5},
        {"id": "youkai_mountain", "name": "Youkai Mountain Workshop", "x": 39, "y": 5},
        {"id": "eientei", "name": "Eientei Bamboo Clinic", "x": -33, "y": -12},
        {"id": "hakurei_gate", "name": "Hakurei Shrine Gate", "x": 39, "y": -12},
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

    # Sanity-check all fixed NPCs, POIs, and transit stops are on walkable tiles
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

    print(f"Generated Touhou University world: {W}x{H}, {len(entities)} entities, {len(fixed_npcs)} fixed + {len(wandering_npcs)} wandering Touhou NPCs!")


if __name__ == "__main__":
    build_world()
