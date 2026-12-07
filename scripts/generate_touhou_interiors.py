#!/usr/bin/env python3
"""
Generate public/content/world/interiors.json for Real Touhou University.
Includes 11 richly furnished interior zones across 9 enterable campus buildings:
  - Boundary Hall Multi-Zone Complex:
      1. boundary_hall      (Main Atrium — Ran & Chen patrolling, Danmaku Practicum, Hieda Chronicle)
      2. boundary_mezzanine (Sage's Gap Mezzanine — Yukari Yakumo, Boundary Guestbook, Jukebox)
      3. boundary_roof      (Boundary Spire Overlook — Scenic rooftop, Spell-Card Practicum)
  - 4. misty_lake_library   (Scarlet Annex — Patchouli Knowledge, Archives Guestbook, Jukebox)
  - 5. seven_day_lab        (Magic Lab — Marisa Kirisame, Danmaku Practicum, Mini-Hakkero Calibrator)
  - 6. kappa_workshop       (Kappa Engineering — Nitori Kawashiro, thXX & thbgm.dat Terminal, Danmaku Practicum)
  - 7. tengu_press          (Bunbunmaru Press — Aya Shameimaru, Press Tip Board)
  - 8. eientei_clinic       (Lunar Clinic — Reisen U. Inaba, Hourai Herbal Tea, Lunar Jukebox)
  - 9. mystia_izakaya       (Night Sparrow Dining — Mystia Lorelei, Lamprey Skewers, Jukebox, Guestbook)
  -10. hieda_history_hall   (Terakoya & Archives — Hieda no Akyuu, Touhou Entrance Exam, Chronicle)
  -11. hakurei_shrine       (Founding Sanctuary — Reimu Hakurei, Danmaku Practicum, Shrine Wish Ledger, Tea)
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "content" / "world" / "interiors.json"


def make_room(
    room_id: str,
    title: str,
    door_label: str,
    subtitle: str,
    theme: str,
    return_door: dict,
    layout: list[str],
    spawn: dict,
    stations: list[dict],
    building_id: str | None = None,
    ambient: str | None = None,
    art: str | None = None,
    custom_props: list[dict] | None = None,
    portals: list[dict] | None = None,
    npcs: list[dict] | None = None,
    initial_notes: list[dict] | None = None,
    initial_score: int = 0,
    initial_score_by: str = "",
    counter_label: str = "Calibrations",
) -> dict:
    h = len(layout)
    w = len(layout[0])
    assert all(len(r) == w for r in layout), f"Ragged layout in {room_id}"
    exit_tiles = []
    for row_idx, row in enumerate(layout):
        gy = h - 1 - row_idx
        for gx, ch in enumerate(row):
            if ch == "D":
                exit_tiles.append({"x": gx, "y": gy})

    if art is not None:
        d: dict = {
            "id": room_id,
            "title": title,
            "doorLabel": door_label,
            "subtitle": subtitle,
            "theme": theme,
            "art": art,
            "width": w,
            "height": h,
            "spawn": spawn,
            "exitTiles": exit_tiles,
            "returnDoor": return_door,
            "layout": layout,
            "props": custom_props or [],
            "stations": stations,
            "initialActivity": {
                "notes": initial_notes or [],
                "highScore": initial_score,
                "highScoreBy": initial_score_by,
                "counter": 9,
                "counterLabel": counter_label,
            },
        }
        if building_id:
            d["buildingId"] = building_id
        if ambient:
            d["ambient"] = ambient
        if portals:
            d["portals"] = portals
        if npcs:
            d["npcs"] = npcs
        return d

    props = []
    pid = 0
    # Decorate blocked furniture tiles ('B', 'T', 'C') with crisp interior_props_atlas sprites
    used_cells: set[tuple[int, int]] = set()
    for row_idx, row in enumerate(layout):
        gy = h - 1 - row_idx
        for gx, ch in enumerate(row):
            if ch in ("B", "T", "C") and (gx, gy) not in used_cells:
                used_cells.add((gx, gy))
                if gx + 1 < w and row[gx + 1] == ch:
                    used_cells.add((gx + 1, gy))
                if ch == "B":
                    spr = "interiors/mahogany_bookshelf.png"
                elif ch == "C":
                    spr = "interiors/bookshop_reading_chair.png" if theme in ("library", "amphitheater", "rotunda") else "interiors/lounge_armchair.png"
                else:
                    if theme == "pub":
                        spr = "interiors/pub_mahogany_bar.png"
                    elif theme == "cafe":
                        spr = "interiors/cafe_espresso_counter.png"
                    elif theme in ("lab", "medialab"):
                        spr = "interiors/robotic_arm_bench.png" if pid % 2 == 0 else "interiors/tetris_arcade_console.png"
                    elif theme == "amphitheater":
                        spr = "interiors/hbs_case_podium.png"
                    elif theme == "radar":
                        spr = "interiors/tetris_arcade_console.png"
                    else:
                        spr = "interiors/widener_oak_lamp_table.png" if pid % 2 == 0 else "interiors/guestbook_podium.png"
                props.append({"id": f"{room_id}_p{pid}", "sprite": spr, "x": gx, "y": gy})
                pid += 1

    # Add a central ornate rug if the room has 'R' rug tiles
    rugs = []
    rx_list, ry_list = [], []
    for row_idx, row in enumerate(layout):
        gy = h - 1 - row_idx
        for gx, ch in enumerate(row):
            if ch == "R":
                rx_list.append(gx)
                ry_list.append(gy)
    if rx_list:
        cx = (min(rx_list) + max(rx_list)) / 2.0
        cy = (min(ry_list) + max(ry_list)) / 2.0
        rug_spr = (
            "interiors/rug_rotunda_medallion.png"
            if theme in ("rotunda", "radar")
            else "interiors/rug_tech_grid.png"
            if theme in ("lab", "medialab")
            else "interiors/rug_persian_runner.png"
        )
        rugs.append({"sprite": rug_spr, "x": round(cx, 2), "y": round(cy, 2)})

    d = {
        "id": room_id,
        "title": title,
        "doorLabel": door_label,
        "subtitle": subtitle,
        "theme": theme,
        "width": w,
        "height": h,
        "spawn": spawn,
        "exitTiles": exit_tiles,
        "returnDoor": return_door,
        "layout": layout,
        "props": props,
        "rugs": rugs,
        "stations": stations,
        "initialActivity": {
            "notes": initial_notes or [],
            "highScore": initial_score,
            "highScoreBy": initial_score_by,
            "counter": 9,
            "counterLabel": counter_label,
        },
    }
    if building_id:
        d["buildingId"] = building_id
    if ambient:
        d["ambient"] = ambient
    if portals:
        d["portals"] = portals
    if npcs:
        d["npcs"] = npcs
    return d


def build_interiors() -> list[dict]:
    rooms: list[dict] = []

    # 1. BOUNDARY HALL — MAIN ATRIUM (HD "boundaryhall" Art Pack!)
    # 24x14 tiles: top 3 rows (y=11..13) are the grand north wall face for the giant Hakurei Barrier Mural!
    rooms.append(make_room(
        room_id="boundary_hall",
        building_id="bldg_boundary_hall",
        title="Boundary Hall — Main Atrium",
        door_label="Boundary Hall",
        subtitle="Grand Academic Atrium · Great Hakurei Barrier Mural · Stairs to Sage's Mezzanine (NE)",
        theme="rotunda",
        ambient="hall",
        art="boundaryhall",
        return_door={"x": 8, "y": 12},
        spawn={"x": 11, "y": 2},
        layout=[
            "########################",  # y=13 north wall cornice
            "########################",  # y=12 north wall mural band
            "########################",  # y=11 north wall wainscot
            "#mmmmmmmmmmmmmmmmmmmmmm#",  # y=10 marble north gallery
            "#mwwwwwwwwwwwwwwwwwwwwm#",  # y=9  hinoki planks
            "#mwwwwRRRRRRRRRRRRwwwwm#",  # y=8  crimson runner
            "#mwwwwRmmmmmmmmmmRwwwwm#",  # y=7  Yin-Yang medallion court
            "#mwwwwRmmmmmmmmmmRwwwwm#",  # y=6  Yin-Yang medallion court
            "#mwwwwRmmmmmmmmmmRwwwwm#",  # y=5  Yin-Yang medallion court
            "#mwwwwRmmmmmmmmmmRwwwwm#",  # y=4  Yin-Yang medallion court
            "#mwwwwRRRRRRRRRRRRwwwwm#",  # y=3  crimson runner
            "#mwwwwwwwwwwwwwwwwwwwwm#",  # y=2  entry hall
            "#mmmmmmmmmmmmmmmmmmmmmm#",  # y=1  south marble entry
            "##########DDDD##########",  # y=0  double shrine exit doors
        ],
        custom_props=[
            # Giant 8-tile Hakurei Great Barrier Mural centerpiece on North Wall!
            {"id": "bh_mural", "sprite": "mural_hakurei_barrier", "x": 8, "y": 11, "w": 8, "h": 1, "blocks": False,
             "interact": {"speaker": "Great Hakurei Barrier Mural", "facts": [
                 "A monumental fresco depicting Gensokyo's Great Hakurei Barrier: crimson sun, crescent moon, Mount Youkai, and the vermilion Torii.",
                 "Commissioned jointly by Yukari Yakumo and Reimu Hakurei — though Reimu refused to pose for longer than five minutes."
             ]}},
            {"id": "bh_shim_w", "sprite": "wall_shimenawa", "x": 2, "y": 11, "w": 4, "h": 1, "blocks": False},
            {"id": "bh_shim_e", "sprite": "wall_shimenawa", "x": 18, "y": 11, "w": 4, "h": 1, "blocks": False},
            # Grand inlaid Hakurei Yin-Yang Medallion (4x4 floor decal in center!)
            {"id": "bh_medallion", "sprite": "medallion_yinyang", "x": 10, "y": 4, "w": 4, "h": 4, "blocks": False},
            # 4 Y-sorted Vermilion Lacquered Shrine Pillars (players walk behind them!)
            {"id": "bh_pil_nw", "sprite": "pillar_vermilion", "x": 6, "y": 8, "w": 1, "h": 1, "blocks": True},
            {"id": "bh_pil_ne", "sprite": "pillar_vermilion", "x": 17, "y": 8, "w": 1, "h": 1, "blocks": True},
            {"id": "bh_pil_sw", "sprite": "pillar_vermilion", "x": 6, "y": 3, "w": 1, "h": 1, "blocks": True},
            {"id": "bh_pil_se", "sprite": "pillar_vermilion", "x": 17, "y": 3, "w": 1, "h": 1, "blocks": True},
            # Glowing paper lantern stands flanking the mural & entrance
            {"id": "bh_lan_nw", "sprite": "lantern_stand", "x": 7, "y": 10, "w": 1, "h": 1, "blocks": True},
            {"id": "bh_lan_ne", "sprite": "lantern_stand", "x": 16, "y": 10, "w": 1, "h": 1, "blocks": True},
            {"id": "bh_lan_sw", "sprite": "lantern_stand", "x": 9, "y": 1, "w": 1, "h": 1, "blocks": True},
            {"id": "bh_lan_se", "sprite": "lantern_stand", "x": 14, "y": 1, "w": 1, "h": 1, "blocks": True},
            # Scroll & Grimoire bookshelves along west & east walls
            {"id": "bh_shelf_w", "sprite": "bookshelf_scrolls", "x": 1, "y": 10, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Boundary Hall Reference Scrolls", "facts": [
                 "Contains the complete Touhou University Course Catalog and 14 revisions of the Spell-Card Rules."
             ]}},
            {"id": "bh_shelf_e", "sprite": "bookshelf_scrolls", "x": 21, "y": 10, "w": 2, "h": 1, "blocks": True},
            # Interactive station furniture
            {"id": "bh_danmaku_cab", "sprite": "danmaku_console", "x": 4, "y": 9, "w": 1, "h": 1, "blocks": True},
            {"id": "bh_ledger_desk", "sprite": "ledger_desk", "x": 13, "y": 9, "w": 2, "h": 1, "blocks": True},
            {"id": "bh_koto", "sprite": "koto_jukebox", "x": 3, "y": 2, "w": 1, "h": 1, "blocks": True},
            # Two 2-seat Sitable Vermilion Cedar Benches!
            {"id": "bh_bench_w", "sprite": "shrine_bench", "x": 2, "y": 6, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 2.15, "y": 6, "dir": 0}, {"x": 3.15, "y": 6, "dir": 0}],
             "interact": {"speaker": "Atrium Cedar Bench", "facts": [
                 "Plush vermilion cushions overlooking the Great Hakurei Yin-Yang Seal. Seats two scholars!"
             ]}},
            {"id": "bh_bench_e", "sprite": "shrine_bench", "x": 20, "y": 6, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 20.15, "y": 6, "dir": 0}, {"x": 21.15, "y": 6, "dir": 0}],
             "interact": {"speaker": "Atrium Cedar Bench", "facts": [
                 "Ideal vantage point for watching Ran Yakumo audit the campus spatial hash."
             ]}},
            # Potted Sakura Bonsai Trees
            {"id": "bh_bonsai_w", "sprite": "sakura_bonsai", "x": 1, "y": 2, "w": 1, "h": 1, "blocks": True},
            {"id": "bh_bonsai_e", "sprite": "sakura_bonsai", "x": 22, "y": 2, "w": 1, "h": 1, "blocks": True},
        ],
        portals=[
            {
                "id": "to_mezzanine",
                "tiles": [{"x": 19, "y": 9}, {"x": 20, "y": 9}],
                "to": "boundary_mezzanine",
                "toX": 3,
                "toY": 2,
                "dir": 3,
                "label": "Stairs to Sage's Gap Mezzanine",
            }
        ],
        stations=[
            {
                "id": "danmaku_atrium",
                "x": 4,
                "y": 8,
                "kind": "tetris",
                "label": "Spell-Card Danmaku Practicum",
                "icon": "☯",
                "accent": "#ef4444",
            },
            {
                "id": "boundary_board",
                "x": 13,
                "y": 8,
                "kind": "whiteboard",
                "label": "Boundary Incident Ledger",
                "icon": "📜",
                "accent": "#a855f7",
            },
            {
                "id": "atrium_incidents",
                "x": 15,
                "y": 9,
                "kind": "incidents",
                "label": "Incident Investigation Desk (TU-IR-142)",
                "icon": "🔔",
                "accent": "#f59e0b",
            },
            {
                "id": "atrium_jukebox",
                "x": 4,
                "y": 2,
                "kind": "jukebox",
                "label": "Prismriver Chamber Jukebox",
                "icon": "♪",
                "accent": "#f59e0b",
            },
            {
                "id": "atrium_plaque",
                "x": 11,
                "y": 10,
                "kind": "plaque",
                "label": "Great Hakurei Barrier Charter",
                "icon": "⛩",
                "accent": "#eab308",
                "facts": [
                    "Charter of Gensokyo National Touhou University: Seven Schools united under the Great Hakurei Barrier.",
                    "Climb the North-East stairs to visit Yukari's **Sage's Gap Mezzanine** and the **Boundary Spire Overlook** (panoramic Mount Youkai & Imperishable Moon vista)!"
                ],
            },
        ],
        npcs=[
            {
                "id": "in_ran",
                "name": "Ran Yakumo",
                "sprite": "characters/ran.png",
                "dialogue": "ran.json",
                "x": 11,
                "y": 6,
                "dir": 0,
                "patrol": [{"x": 9, "y": 7}, {"x": 14, "y": 7}, {"x": 14, "y": 4}, {"x": 9, "y": 4}],
                "lines": [
                    "All 4 Misty Lake bridges and Gap Stations operating within 0.2 ms tolerance.",
                    "Try the Spell-Card Danmaku Practicum on the northwest arcade cabinet!",
                    "Take the northeast stairs up to Lady Yukari's Gap Mezzanine and the Spire Overlook."
                ],
            },
            {
                "id": "in_chen",
                "name": "Chen",
                "sprite": "characters/chen.png",
                "dialogue": "chen.json",
                "x": 16,
                "y": 5,
                "dir": 1,
                "lines": [
                    "Nyaa! Welcome to Boundary Hall! Look at the giant Hakurei Barrier mural!",
                    "Hold Shift inside the Danmaku Practicum to see your tiny red hitbox!"
                ],
            },
        ],
        initial_notes=[
            {"author": "Prof. Yukari", "text": "Room 204 has been temporarily folded into Tuesday. Make-up slips are inside."},
            {"author": "Prof. Reimu", "text": "Stop leaving offering coins on the Danmaku console—put them in the shrine box!"},
        ],
        initial_score=9999,
        initial_score_by="Cirno (claimed)",
    ))

    # 2. BOUNDARY HALL — SAGE'S GAP MEZZANINE (HD "boundaryhall" Art Pack — Twilight Gallery!)
    # 20x12 tiles: top 3 rows (y=9..11) are twilight plum wall with Yukari's animated blinking Gap Mural!
    rooms.append(make_room(
        room_id="boundary_mezzanine",
        title="Boundary Hall — Sage's Gap Mezzanine",
        door_label="Sage's Gap Mezzanine",
        subtitle="Yukari's Twilight Gallery · Stairs Down (SW) · Ladder to Spire Overlook (NE)",
        theme="library",
        ambient="library",
        art="boundaryhall",
        return_door={"x": 8, "y": 12},
        spawn={"x": 3, "y": 2},
        layout=[
            "####################",  # y=11 north cornice
            "####################",  # y=10 north stained glass & gap mural
            "####################",  # y=9  north wainscot
            "#wwwwwwwwwwwwwwwwww#",  # y=8  twilight wood gallery
            "#wwwwRRRRRRRRRRwwww#",  # y=7  purple gap carpet
            "#wwwwRwwwwwwwwRwwww#",  # y=6  gap seal court
            "#wwwwRwwwwwwwwRwwww#",  # y=5  gap seal court
            "#wwwwRwwwwwwwwRwwww#",  # y=4  gap seal court
            "#wwwwRRRRRRRRRRwwww#",  # y=3  purple gap carpet
            "#wwwwwwwwwwwwwwwwww#",  # y=2  south gallery
            "#wwwwwwwwwwwwwwwwww#",  # y=1  portal landing
            "####################",  # y=0  south wall
        ],
        custom_props=[
            # Yukari's Animated Blinking Boundary Gap Mural!
            {"id": "bm_gap_mural", "sprite": "mural_yukari_gap", "x": 8, "y": 9, "w": 4, "h": 1, "blocks": False,
             "interact": {"speaker": "Yukari's Boundary Rift", "facts": [
                 "Yes, it really did just blink at you. Please do not poke the crimson ribbons.",
                 "Connects directly to the space between syllabus deadlines and actual submission dates."
             ]}},
            # Moonlit Violet Stained-Glass Windows
            {"id": "bm_win_w", "sprite": "wall_window_gap", "x": 4, "y": 9, "w": 2, "h": 1, "blocks": False},
            {"id": "bm_win_e", "sprite": "wall_window_gap", "x": 14, "y": 9, "w": 2, "h": 1, "blocks": False},
            # Inlaid Purple Gap Seal floor decal
            {"id": "bm_floor_seal", "sprite": "gap_portal_floor", "x": 8, "y": 4, "w": 4, "h": 3, "blocks": False},
            # Flanking grimoire shelves & Yukari's lacquer seminar desk
            {"id": "bm_shelf_w", "sprite": "bookshelf_scrolls", "x": 1, "y": 8, "w": 2, "h": 1, "blocks": True},
            {"id": "bm_shelf_e", "sprite": "bookshelf_scrolls", "x": 17, "y": 8, "w": 2, "h": 1, "blocks": True},
            {"id": "bm_gap_desk", "sprite": "gap_table", "x": 9, "y": 7, "w": 2, "h": 1, "blocks": True},
            {"id": "bm_pil_w", "sprite": "pillar_vermilion", "x": 5, "y": 6, "w": 1, "h": 1, "blocks": True},
            {"id": "bm_pil_e", "sprite": "pillar_vermilion", "x": 14, "y": 6, "w": 1, "h": 1, "blocks": True},
            {"id": "bm_bench_w", "sprite": "shrine_bench", "x": 2, "y": 4, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 2.15, "y": 4, "dir": 0}, {"x": 3.15, "y": 4, "dir": 0}]},
            {"id": "bm_lantern_w", "sprite": "lantern_stand", "x": 6, "y": 8, "w": 1, "h": 1, "blocks": True},
            {"id": "bm_lantern_e", "sprite": "lantern_stand", "x": 13, "y": 8, "w": 1, "h": 1, "blocks": True},
            {"id": "bm_bonsai", "sprite": "sakura_bonsai", "x": 17, "y": 2, "w": 1, "h": 1, "blocks": True},
        ],
        portals=[
            {
                "id": "down_to_atrium",
                "tiles": [{"x": 1, "y": 1}, {"x": 2, "y": 1}],
                "to": "boundary_hall",
                "toX": 18,
                "toY": 8,
                "dir": 0,
                "label": "Stairs down to Main Atrium",
            },
            {
                "id": "up_to_roof",
                "tiles": [{"x": 16, "y": 7}, {"x": 17, "y": 7}],
                "to": "boundary_roof",
                "toX": 3,
                "toY": 2,
                "dir": 3,
                "label": "Hatch to Boundary Spire Overlook",
            },
        ],
        stations=[
            {
                "id": "gap_guestbook",
                "x": 9,
                "y": 6,
                "kind": "guestbook",
                "label": "Boundary Topology Seminar Notes",
                "icon": "✦",
                "accent": "#c084fc",
            },
            {
                "id": "mezz_quiz",
                "x": 10,
                "y": 6,
                "kind": "hbs_quiz",
                "label": "Boundary Seminar Cold-Call",
                "icon": "🎓",
                "accent": "#818cf8",
            },
        ],
        npcs=[
            {
                "id": "in_yukari",
                "name": "Prof. Yukari",
                "sprite": "characters/yukari.png",
                "dialogue": "yukari.json",
                "x": 10,
                "y": 5,
                "dir": 0,
                "lines": [
                    "You found the Mezzanine. Climb the northeast hatch for the Imperishable Moon & Mount Youkai panorama.",
                    "The boundary between a playable pixel campus and a real university is wonderfully thin."
                ],
            }
        ],
        initial_notes=[
            {"author": "Yukari Yakumo", "text": "Midterm Prompt: Define the boundary between a game and a university."},
        ],
    ))

    # 3. BOUNDARY HALL — SPIRE ROOFTOP OVERLOOK (HD "boundaryhall" Art Pack — Panoramic Gensokyo Vista!)
    # 22x13 tiles: top 5 rows (y=8..12) are the sweeping Gensokyo Twilight Panorama (Mount Youkai, Imperishable Moon, Misty Lake, SDM!)
    rooms.append(make_room(
        room_id="boundary_roof",
        title="Boundary Hall — Spire Rooftop Overlook",
        door_label="Boundary Spire Roof",
        subtitle="Mount Youkai & Imperishable Moon Panorama · Central Yin-Yang Spire · Hatch Down (SW)",
        theme="radar",
        ambient="roof",
        art="boundaryhall",
        return_door={"x": 8, "y": 12},
        spawn={"x": 3, "y": 2},
        layout=[
            "######################",  # y=12 twilight stars & Imperishable Moon
            "######################",  # y=11 Mount Youkai summit & Moriya lantern
            "######################",  # y=10 distant ridges & Scarlet Mansion spire
            "######################",  # y=9  Misty Lake moon reflection
            "######################",  # y=8  vermilion rooftop balustrade
            "#rrrrrrrrrrrrrrrrrrrr#",  # y=7  north observation deck
            "#rrrrrrrrXXXXrrrrrrrr#",  # y=6  Yin-Yang Pagoda Spire dome base
            "#rrrrrrrrXXXXrrrrrrrr#",  # y=5  Yin-Yang Pagoda Spire dome base
            "#rrrrrrrrXXXXrrrrrrrr#",  # y=4  Yin-Yang Pagoda Spire dome base
            "#rrrrrrrrrrrrrrrrrrrr#",  # y=3  south roof terrace
            "#rrrrrrrrrrrrrrrrrrrr#",  # y=2  landing deck
            "#rrrrrrrrrrrrrrrrrrrr#",  # y=1  hatch deck
            "######################",  # y=0  south parapet
        ],
        custom_props=[
            # Giant 4x3 Central Pagoda Yin-Yang Spire Dome!
            {"id": "br_spire_dome", "sprite": "spire_dome", "x": 9, "y": 4, "w": 4, "h": 3, "blocks": True,
             "interact": {"speaker": "Boundary Hall Yin-Yang Pagoda Spire", "facts": [
                 "The crowned octagonal dome atop Boundary Hall — visible from every bridge on Misty Lake!",
                 "A tiny weatherproof note taped to the brass finial reads: 'Marisa was here — even better view than my broom, ze!'"
             ]}},
            # Brass Telescope aimed at Mount Youkai & the Imperishable Full Moon!
            {"id": "br_telescope", "sprite": "telescope", "x": 15, "y": 7, "w": 1, "h": 1, "blocks": True},
            # Rooftop Spell-Card Duel Console
            {"id": "br_danmaku", "sprite": "danmaku_console", "x": 5, "y": 7, "w": 1, "h": 1, "blocks": True},
            # Sitable Rooftop Stargazing Bench!
            {"id": "br_bench", "sprite": "shrine_bench", "x": 15, "y": 3, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 15.15, "y": 3, "dir": 3}, {"x": 16.15, "y": 3, "dir": 3}],
             "interact": {"speaker": "Spire Stargazing Bench", "facts": [
                 "Sit back and gaze across Misty Lake toward Scarlet Devil Mansion and Mount Youkai."
             ]}},
            # Corner Rooftop Lanterns
            {"id": "br_lan_nw", "sprite": "lantern_stand", "x": 2, "y": 7, "w": 1, "h": 1, "blocks": True},
            {"id": "br_lan_ne", "sprite": "lantern_stand", "x": 19, "y": 7, "w": 1, "h": 1, "blocks": True},
            {"id": "br_lan_se", "sprite": "lantern_stand", "x": 19, "y": 2, "w": 1, "h": 1, "blocks": True},
        ],
        portals=[
            {
                "id": "down_to_mezz",
                "tiles": [{"x": 1, "y": 1}, {"x": 2, "y": 1}],
                "to": "boundary_mezzanine",
                "toX": 15,
                "toY": 6,
                "dir": 1,
                "label": "Hatch down to Sage's Mezzanine",
            }
        ],
        stations=[
            {
                "id": "roof_danmaku",
                "x": 5,
                "y": 6,
                "kind": "tetris",
                "label": "Rooftop Spell-Card Duel",
                "icon": "☯",
                "accent": "#f43f5e",
            },
            {
                "id": "roof_plaque",
                "x": 15,
                "y": 6,
                "kind": "plaque",
                "label": "Gensokyo Panorama Telescope",
                "icon": "🔭",
                "accent": "#38bdf8",
                "facts": [
                    "Through the brass eyepiece: Mount Youkai's summit torii glows beneath the Imperishable Full Moon, while Scarlet Devil Mansion's clock tower glints across Misty Lake.",
                    "A faint purple ribbon flutters from the railing — Yukari's unofficial weather vane."
                ],
            },
        ],
        npcs=[
            {
                "id": "in_koishi",
                "name": "Koishi",
                "sprite": "characters/koishi.png",
                "dialogue": "koishi.json",
                "x": 17,
                "y": 5,
                "dir": 1,
                "lines": [
                    "Hehe~ You climbed all the way up to the spire! Look at the moon over Mount Youkai!",
                    "The evening breeze up here carries sakura petals straight from Hakurei Shrine!"
                ],
            }
        ],
    ))

    # 4. MISTY LAKE LIBRARY — VOILE GRAND READING HALL (Expanded 20x14 HD "mistylibrary" Art Pack!)
    rooms.append(make_room(
        room_id="misty_lake_library",
        building_id="bldg_library",
        title="Misty Lake Library — Voile Grand Reading Hall",
        door_label="Misty Lake Library",
        subtitle="36,000+ Arcane Volumes · Seven-Element Bookcases · Moonlit Lake Stained Glass",
        theme="library",
        ambient="library",
        art="mistylibrary",
        return_door={"x": -18, "y": 18},
        spawn={"x": 10, "y": 2},
        layout=[
            "####################",  # y=13 north gothic wall (stained glass & book bays)
            "####################",  # y=12 north gothic wall lower
            "#..................#",  # y=11 north gallery aisle
            "#..XX...RRRR...XX..#",  # y=10 glowing 7-element bookcases + crimson carpet
            "#.......RRRR.......#",  # y=9  central aisle
            "#..XX..RRRRRR..XX..#",  # y=8  study tables + Patchouli's astrolabe podium
            "#......RRRRRR......#",  # y=7  reading carpet
            "#..XX..RRRRRR..XX..#",  # y=6  velvet benches
            "#......RRRRRR......#",  # y=5  reading carpet
            "#..XX...RRRR...XX..#",  # y=4  south bookcases
            "#.......RRRR.......#",  # y=3  entry hall
            "#..................#",  # y=2  entry hall
            "#..................#",  # y=1  threshold
            "########DDDD########",  # y=0  exit doors
        ],
        custom_props=[
            {"id": "vl_shelf_nw", "sprite": "voile_bookshelf", "x": 3, "y": 10, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Fire & Water Grimoire Stack", "facts": [
                 "Curated by Prof. Patchouli Knowledge. Top shelf: 'Seven-Day Elemental Resonance Vol. IV (Do Not Open Near Open Flames).'"
             ]}},
            {"id": "vl_shelf_ne", "sprite": "voile_bookshelf", "x": 15, "y": 10, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Sun, Moon & Boundary Stack", "facts": [
                 "Contains two empty gaps where Marisa left polite sticky notes reading 'Borrowed till I die, ze!'"
             ]}},
            {"id": "vl_shelf_sw", "sprite": "voile_bookshelf", "x": 3, "y": 4, "w": 2, "h": 1, "blocks": True},
            {"id": "vl_shelf_se", "sprite": "voile_bookshelf", "x": 15, "y": 4, "w": 2, "h": 1, "blocks": True},
            {"id": "vl_table_w", "sprite": "voile_table", "x": 3, "y": 8, "w": 2, "h": 1, "blocks": True},
            {"id": "vl_table_e", "sprite": "voile_table", "x": 15, "y": 8, "w": 2, "h": 1, "blocks": True},
            {"id": "vl_bench_w", "sprite": "voile_bench", "x": 3, "y": 6, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 3.15, "y": 6, "dir": 0}, {"x": 4.15, "y": 6, "dir": 0}],
             "interact": {"speaker": "Voile Velvet Reading Bench", "facts": [
                 "Soft crimson velvet seating warmed by subtle fire-element floor runes."
             ]}},
            {"id": "vl_bench_e", "sprite": "voile_bench", "x": 15, "y": 6, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 15.15, "y": 6, "dir": 0}, {"x": 16.15, "y": 6, "dir": 0}]},
            {"id": "vl_podium", "sprite": "voile_podium", "x": 9, "y": 10, "w": 2, "h": 1, "blocks": True},
            {"id": "vl_gramophone", "sprite": "voile_gramophone", "x": 1, "y": 2, "w": 1, "h": 1, "blocks": True},
            {"id": "vl_banner_w", "sprite": "voile_banner", "x": 1, "y": 11, "w": 1, "h": 1, "blocks": False},
            {"id": "vl_banner_e", "sprite": "voile_banner", "x": 18, "y": 11, "w": 1, "h": 1, "blocks": False},
        ],
        stations=[
            {
                "id": "lib_guestbook",
                "x": 9,
                "y": 9,
                "kind": "guestbook",
                "label": "Interlibrary Loan & Grimoire Ledger",
                "icon": "📚",
                "accent": "#a855f7",
            },
            {
                "id": "lib_incidents",
                "x": 15,
                "y": 7,
                "kind": "incidents",
                "label": "Voile Incident Archive (TU-IR-142)",
                "icon": "🔔",
                "accent": "#f59e0b",
            },
            {
                "id": "lib_jukebox",
                "x": 2,
                "y": 2,
                "kind": "jukebox",
                "label": "Voile Chamber Gramophone",
                "icon": "♪",
                "accent": "#c084fc",
            },
            {
                "id": "lib_plaque",
                "x": 4,
                "y": 7,
                "kind": "plaque",
                "label": "Shelf 7 — Missing Grimoire Notice",
                "icon": "🔖",
                "accent": "#f43f5e",
                "facts": [
                    "Two Seven-Day Elemental monographs are currently listed as 'indefinitely accompanying Prof. Marisa Kirisame.'",
                    "Sakuya checks the return chute every hour on the hour.",
                    "Phantasm Clue: Returning a forgotten book is said to resonate with the northern mist."
                ],
            },
        ],
        npcs=[
            {
                "id": "in_patchouli",
                "name": "Prof. Patchouli",
                "sprite": "characters/patchouli.png",
                "dialogue": "patchouli.json",
                "x": 11,
                "y": 9,
                "dir": 0,
                "lines": [
                    "Welcome to the Voile Grand Reading Hall. Please keep elemental sparks away from the parchment.",
                    "If you spot Marisa carrying three glowing books, kindly tell her they are due this century."
                ],
            },
            {
                "id": "in_sakuya_lib",
                "name": "Sakuya",
                "sprite": "characters/sakuya.png",
                "dialogue": "sakuya.json",
                "x": 8,
                "y": 5,
                "dir": 2,
                "patrol": [{"x": 7, "y": 5}, {"x": 12, "y": 5}, {"x": 12, "y": 3}, {"x": 7, "y": 3}],
                "lines": [
                    "Fresh Darjeeling tea is served at the reading tables on the hour.",
                    "I paused time for three seconds just now to straighten Shelf 4."
                ],
            },
        ],
        initial_notes=[
            {"author": "Patchouli", "text": "Reminder: Return borrowed grimoires before the next century."},
            {"author": "Marisa", "text": "I'll bring 'em back right after I finish this Master Spark draft, ze!"},
        ],
    ))

    # 5. SEVEN-DAY ELEMENTAL LABORATORY (Expanded 18x12 HD "workshops" Art Pack — Marisa's Witch Cottage!)
    rooms.append(make_room(
        room_id="seven_day_lab",
        building_id="bldg_seven_day",
        title="Seven-Day Elemental Laboratory",
        door_label="Seven-Day Lab",
        subtitle="Marisa's Forest-of-Magic Spellcraft Lab · Golden Star-Pentacle & Mini-Hakkero Calibrator",
        theme="lab",
        ambient="hall",
        art="workshops",
        return_door={"x": -31, "y": 18},
        spawn={"x": 9, "y": 2},
        layout=[
            "##################",  # y=11 north witch cottage wall (forest windows, grimoire shelf, mushrooms)
            "##################",  # y=10 north wall lower
            "#................#",  # y=9  north aisle
            "#..XX..X..X..XX..#",  # y=8  hakkero bench (W), cauldrons, hakkero bench (E)
            "#................#",  # y=7  open floor
            "#..X..RRRRRR..X..#",  # y=6  book pile (W) + star magic circle carpet + broom rack (E)
            "#.....RRRRRR.....#",  # y=5  star magic circle center
            "#.....RRRRRR.....#",  # y=4  star magic circle lower
            "#..XX........XX..#",  # y=3  star-velvet witch benches (sitable!)
            "#................#",  # y=2  entry floor
            "#................#",  # y=1  threshold
            "#######DDDD#######",  # y=0  exit doors
        ],
        custom_props=[
            {"id": "sd_hakkero_w", "sprite": "witch_hakkero_bench", "x": 3, "y": 8, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Mini-Hakkero Calibration Workbench", "facts": [
                 "Scorch marks around the octagonal furnace read: 'Attempt #9 — Master Spark output exceeded syllabus ceiling, ze!'"
             ]}},
            {"id": "sd_cauldron_w", "sprite": "witch_cauldron", "x": 7, "y": 8, "w": 1, "h": 1, "blocks": True,
             "interact": {"speaker": "Forest-of-Magic Glowing Brew", "facts": [
                 "Simmering with luminescent blue mushrooms collected near Alice's house. Smells faintly like ozone and starlight."
             ]}},
            {"id": "sd_cauldron_e", "sprite": "witch_cauldron", "x": 10, "y": 8, "w": 1, "h": 1, "blocks": True},
            {"id": "sd_hakkero_e", "sprite": "witch_hakkero_bench", "x": 13, "y": 8, "w": 2, "h": 1, "blocks": True},
            {"id": "sd_books", "sprite": "witch_book_pile", "x": 3, "y": 6, "w": 1, "h": 1, "blocks": True,
             "interact": {"speaker": "Precariously Stacked 'Borrowed' Grimoires", "facts": [
                 "Every single volume has a Voile Library call slip stamped 'OVERDUE — PLEASE RETURN IMMEDIATELY (P.K.)'."
             ]}},
            {"id": "sd_broom", "sprite": "witch_broom_rack", "x": 14, "y": 6, "w": 1, "h": 1, "blocks": True,
             "interact": {"speaker": "Marisa's Starlight Broom", "facts": [
                 "Freshly waxed bamboo bristles sprouting tiny glowing Forest-of-Magic spores along the tail."
             ]}},
            {"id": "sd_bench_w", "sprite": "witch_bench", "x": 3, "y": 3, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 3.15, "y": 3, "dir": 0}, {"x": 4.15, "y": 3, "dir": 0}]},
            {"id": "sd_bench_e", "sprite": "witch_bench", "x": 13, "y": 3, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 13.15, "y": 3, "dir": 0}, {"x": 14.15, "y": 3, "dir": 0}]},
        ],
        stations=[
            {
                "id": "lab_danmaku",
                "x": 4,
                "y": 7,
                "kind": "tetris",
                "label": "Mini-Hakkero Danmaku Practicum",
                "icon": "★",
                "accent": "#facc15",
            },
            {
                "id": "lab_trainer",
                "x": 13,
                "y": 7,
                "kind": "ai_train",
                "label": "Elemental & thXX Calibration Deck",
                "icon": "⚡",
                "accent": "#38bdf8",
            },
            {
                "id": "lab_whiteboard",
                "x": 8,
                "y": 7,
                "kind": "whiteboard",
                "label": "Reproducible Failure Chalkboard",
                "icon": "✎",
                "accent": "#a78bfa",
            },
        ],
        npcs=[
            {
                "id": "in_marisa",
                "name": "Prof. Marisa",
                "sprite": "characters/marisa.png",
                "dialogue": "marisa.json",
                "x": 6,
                "y": 5,
                "dir": 2,
                "lines": [
                    "Step right up and test your dodging on my Master Spark simulator, ze!",
                    "Safety goggles are optional—starlight isn't!"
                ],
            },
            {
                "id": "in_alice",
                "name": "Alice Margatroid",
                "sprite": "characters/alice.png",
                "dialogue": "alice.json",
                "x": 12,
                "y": 5,
                "dir": 1,
                "patrol": [{"x": 11, "y": 5}, {"x": 12, "y": 6}, {"x": 12, "y": 4}],
                "lines": [
                    "Marisa, if your cauldron melts one more Shanghai doll ribbon I am moving my workshop across Misty Lake.",
                    "Still, the star-pentacle magic circle on the floor is surprisingly well calibrated."
                ],
            },
        ],
        initial_notes=[
            {"author": "Marisa", "text": "Lab Rule #1: If it sparkles and shakes the roof tiles, log the parameters!"},
        ],
        initial_score=14200,
        initial_score_by="Marisa Kirisame",
        counter_label="Mini-Hakkero Runs",
    ))

    # 6. KAPPA ENGINEERING WORKSHOP (Expanded 20x13 HD "workshops" Art Pack — Genbu Hydro Lab!)
    rooms.append(make_room(
        room_id="kappa_workshop",
        building_id="bldg_kappa_workshop",
        title="Kappa Engineering Workshop (KPE)",
        door_label="Kappa Workshop",
        subtitle="Genbu Hydro-Engineering Lab · Hisoutensoku Blueprint · th08-web & Legal thbgm.dat Terminal",
        theme="medialab",
        ambient="hall",
        art="workshops",
        return_door={"x": 23, "y": 13},
        spawn={"x": 10, "y": 2},
        layout=[
            "####################",  # y=12 north hydro-dam wall (waterfall wheel, Hisoutensoku blueprint, pipes)
            "####################",  # y=11 north hydro trench base
            "#..................#",  # y=10 north walkway beside hydro canal
            "#..XX..XX..XX..XX..#",  # y=9  CRT terminals & hydro workbenches
            "#..................#",  # y=8  open floor
            "#..X...RRRRRR...X..#",  # y=7  cucumber crate (W) + riveted work bay + danmaku rig (E)
            "#......RRRRRR......#",  # y=6  riveted engineering bay
            "#......RRRRRR......#",  # y=5  riveted engineering bay
            "#..XX..........XX..#",  # y=4  kappa padded benches (sitable!)
            "#..................#",  # y=3  entry aisle
            "#..................#",  # y=2  spawn aisle
            "#..................#",  # y=1  threshold
            "########DDDD########",  # y=0  exit doors
        ],
        custom_props=[
            {"id": "kp_crt_w", "sprite": "kappa_crt_terminal", "x": 3, "y": 9, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Genbu Telemetry CRT Array", "facts": [
                 "Live oscilloscope feed from Genbu Ravine's hydro-turbines and the clean-room thXX reconstruction bench."
             ]}},
            {"id": "kp_wb_w", "sprite": "kappa_workbench", "x": 7, "y": 9, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Hisoutensoku Blueprint Bench", "facts": [
                 "Scale blueprints for a 'completely peaceful weather-observing giant automaton.' Includes cupholders for cucumbers."
             ]}},
            {"id": "kp_wb_e", "sprite": "kappa_workbench", "x": 11, "y": 9, "w": 2, "h": 1, "blocks": True},
            {"id": "kp_crt_e", "sprite": "kappa_crt_terminal", "x": 15, "y": 9, "w": 2, "h": 1, "blocks": True},
            {"id": "kp_cuke", "sprite": "kappa_cucumber_crate", "x": 3, "y": 7, "w": 1, "h": 1, "blocks": True,
             "interact": {"speaker": "Emergency Kappa Cucumber Reserve", "facts": [
                 "Strictly for late-night debugging fuel. Nitori insists crisp cucumbers raise FPS by 9%."
             ]}},
            {"id": "kp_rig", "sprite": "kappa_danmaku_rig", "x": 16, "y": 7, "w": 1, "h": 1, "blocks": True},
            {"id": "kp_bench_w", "sprite": "kappa_bench", "x": 3, "y": 4, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 3.15, "y": 4, "dir": 0}, {"x": 4.15, "y": 4, "dir": 0}]},
            {"id": "kp_bench_e", "sprite": "kappa_bench", "x": 15, "y": 4, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 15.15, "y": 4, "dir": 0}, {"x": 16.15, "y": 4, "dir": 0}]},
        ],
        stations=[
            {
                "id": "kappa_thxx",
                "x": 4,
                "y": 8,
                "kind": "ai_train",
                "label": "thXX Reconstruction & Local thbgm.dat Terminal",
                "icon": "⚙",
                "accent": "#14b8a6",
            },
            {
                "id": "kappa_danmaku",
                "x": 15,
                "y": 7,
                "kind": "tetris",
                "label": "Danmaku Engine Benchmark Cabinet",
                "icon": "☯",
                "accent": "#f97316",
            },
            {
                "id": "kappa_jukebox",
                "x": 15,
                "y": 8,
                "kind": "jukebox",
                "label": "Kappa FM / Local TH08 Jukebox",
                "icon": "♪",
                "accent": "#22d3ee",
            },
        ],
        npcs=[
            {
                "id": "in_nitori",
                "name": "Prof. Nitori",
                "sprite": "characters/nitori.png",
                "dialogue": "nitori.json",
                "x": 9,
                "y": 7,
                "dir": 0,
                "patrol": [{"x": 8, "y": 7}, {"x": 11, "y": 7}, {"x": 11, "y": 5}, {"x": 8, "y": 5}],
                "lines": [
                    "Check out the thXX Terminal! Launch th08-web or drop your own legal thbgm.dat locally!",
                    "Zero retail files bundled—100% clean-room Kappa engineering!"
                ],
            },
            {
                "id": "in_cirno_lab",
                "name": "Cirno",
                "sprite": "characters/cirno.png",
                "dialogue": "cirno.json",
                "x": 6,
                "y": 5,
                "dir": 2,
                "lines": [
                    "Nitori said my ice magic is the STRONGEST liquid-cooling system in Gensokyo!",
                    "Wait—why did the pressure gauge just freeze at ⑨?!"
                ],
            },
        ],
        initial_score=18500,
        initial_score_by="Nitori Kawashiro",
        counter_label="Hisoutensoku Builds",
    ))

    # 7. BUNBUNMARU TENGU PRESS (Expanded 18x12 HD "workshops" Art Pack — Bunbunmaru Newsroom!)
    rooms.append(make_room(
        room_id="tengu_press",
        building_id="bldg_tengu_press",
        title="Bunbunmaru Tengu Press & Media School",
        door_label="Bunbunmaru Press",
        subtitle="Bunbunmaru Newsroom · Red-String Scoop Wall · Iron Rotary Printing Press",
        theme="stata",
        ambient="hall",
        art="workshops",
        return_door={"x": 38, "y": 14},
        spawn={"x": 9, "y": 2},
        layout=[
            "##################",  # y=11 north newsroom wall (mountain maple windows & red-string scoop wall)
            "##################",  # y=10 north wall lower
            "#................#",  # y=9  north press gallery
            "#..XX..XX....XX..#",  # y=8  rotary press (W), scoop desk (C), rotary press (E)
            "#................#",  # y=7  open floor
            "#..X..RRRRRR..X..#",  # y=6  camera tripod (W) + crimson press runner + newspaper stack (E)
            "#.....RRRRRR.....#",  # y=5  editorial runner
            "#.....RRRRRR.....#",  # y=4  editorial runner
            "#..XX........XX..#",  # y=3  Bunbunmaru press benches (sitable!)
            "#................#",  # y=2  entry floor
            "#................#",  # y=1  threshold
            "#######DDDD#######",  # y=0  exit doors
        ],
        custom_props=[
            {"id": "tp_press_w", "sprite": "tengu_press_machine", "x": 3, "y": 8, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Bunbunmaru Rotary Printing Press", "facts": [
                 "Prints 900 copies per minute — fast enough to report on an incident before the culprit finishes monologuing."
             ]}},
            {"id": "tp_desk", "sprite": "tengu_scoop_desk", "x": 7, "y": 8, "w": 2, "h": 1, "blocks": True},
            {"id": "tp_press_e", "sprite": "tengu_press_machine", "x": 13, "y": 8, "w": 2, "h": 1, "blocks": True},
            {"id": "tp_camera", "sprite": "tengu_camera_tripod", "x": 3, "y": 6, "w": 1, "h": 1, "blocks": True,
             "interact": {"speaker": "Aya's High-Speed Tengu Camera", "facts": [
                 "Shutter speed rated for capturing danmaku mid-flight. The flash bulb still smells slightly like ozone."
             ]}},
            {"id": "tp_stacks", "sprite": "tengu_news_stack", "x": 14, "y": 6, "w": 1, "h": 1, "blocks": True},
            {"id": "tp_bench_w", "sprite": "tengu_bench", "x": 3, "y": 3, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 3.15, "y": 3, "dir": 0}, {"x": 4.15, "y": 3, "dir": 0}]},
            {"id": "tp_bench_e", "sprite": "tengu_bench", "x": 13, "y": 3, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 13.15, "y": 3, "dir": 0}, {"x": 14.15, "y": 3, "dir": 0}]},
        ],
        stations=[
            {
                "id": "press_incidents",
                "x": 4,
                "y": 7,
                "kind": "incidents",
                "label": "Bunbunmaru Extra Desk (Case TU-IR-142)",
                "icon": "🔔",
                "accent": "#f59e0b",
            },
            {
                "id": "press_board",
                "x": 8,
                "y": 7,
                "kind": "whiteboard",
                "label": "Bunbunmaru Scoop & Tip Board",
                "icon": "📰",
                "accent": "#ef4444",
            },
            {
                "id": "press_plaque",
                "x": 13,
                "y": 7,
                "kind": "plaque",
                "label": "Front-Page Archive Wall",
                "icon": "📷",
                "accent": "#f59e0b",
                "facts": [
                    "Headline #104: 'EXTRA! REAL TOUHOU UNIVERSITY OPENS ALL FOUR BRIDGES — FAIRIES DEMAND ICE LANE!'",
                    "Headline #105: 'SCANDAL? CIRNO CAUGHT STUDYING — CLAIMS IT WAS STRICTLY FOR 9 MINUTES!'"
                ],
            },
        ],
        npcs=[
            {
                "id": "in_aya",
                "name": "Prof. Aya",
                "sprite": "characters/aya.png",
                "dialogue": "aya.json",
                "x": 7,
                "y": 5,
                "dir": 2,
                "lines": [
                    "Ayaya! Leave a hot campus scoop on the newsroom board!",
                    "Remember: speed of publication beats verifying both sides!"
                ],
            },
            {
                "id": "in_sanae_press",
                "name": "Sanae",
                "sprite": "characters/sanae.png",
                "dialogue": "sanae.json",
                "x": 11,
                "y": 5,
                "dir": 1,
                "lines": [
                    "Aya! Yesterday's Moriya Shrine headline was 80% exaggeration—though our donations did go up!",
                    "Wait, are you taking my photo right now?!"
                ],
            },
        ],
        initial_notes=[
            {"author": "Aya Shameimaru", "text": "SCOOP: Mysterious transfer student spotted testing every bench on campus!"},
        ],
    ))

    # 8. EIENTEI CAMPUS CLINIC & LUNAR PHARMACY (Expanded 20x14 HD "eientei" Art Pack!)
    rooms.append(make_room(
        room_id="eientei_clinic",
        building_id="bldg_eientei",
        title="Eientei University Hospital & Lunar Pharmacy",
        door_label="Eientei Lunar Clinic",
        subtitle="Open 24 Hours · Bamboo Moon Pavilion · Interactive Lunar Triage & Hourai Tea",
        theme="cafe",
        ambient="library",
        art="eientei",
        return_door={"x": 36, "y": -10},
        spawn={"x": 10, "y": 2},
        layout=[
            "####################",  # y=13 north bamboo & Imperishable Full Moon veranda wall
            "####################",  # y=12 north shoji wall lower
            "#RRRRRRRRRRRRRRRRRR#",  # y=11 polished hinoki engawa corridor
            "#..XX....XX....XX..#",  # y=10 apothecary tansu + golden lunar byobu + tansu
            "#..................#",  # y=9  tatami consultation room
            "#.......XXXX.......#",  # y=8  central Eientei Triage & Pharmacy Counter
            "#..................#",  # y=7  tatami floor
            "#..XX..........XX..#",  # y=6  cedar waiting benches with indigo zabuton cushions
            "#..................#",  # y=5  tatami floor
            "#..X............X..#",  # y=4  Hourai tea brazier (W) + bamboo music box (E)
            "#..................#",  # y=3  entry tatami
            "#.......RRRR.......#",  # y=2  entry hinoki runner
            "#.......RRRR.......#",  # y=1  entry hinoki runner
            "########DDDD########",  # y=0  exit doors
        ],
        custom_props=[
            {"id": "ei_tansu_w", "sprite": "eientei_tansu", "x": 3, "y": 10, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Lunar Apothecary Tansu", "facts": [
                 "Drawers labeled: 'Danmaku Abrasion Salve', 'Hakkero Burn Ointment', 'Mushroom Counter-Spore', and 'Definitely Not Hourai Elixir (Locked).'"
             ]}},
            {"id": "ei_byobu", "sprite": "eientei_byobu", "x": 9, "y": 10, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Imperishable Moon Byobu Screen", "facts": [
                 "Gold-leaf folding screen commissioned by Kaguya Houraisan. Depicts the five impossible requests beneath a bamboo moon."
             ]}},
            {"id": "ei_tansu_e", "sprite": "eientei_tansu", "x": 15, "y": 10, "w": 2, "h": 1, "blocks": True},
            {"id": "ei_counter_w", "sprite": "eientei_counter", "x": 8, "y": 8, "w": 2, "h": 1, "blocks": True},
            {"id": "ei_counter_e", "sprite": "eientei_counter", "x": 10, "y": 8, "w": 2, "h": 1, "blocks": True},
            {"id": "ei_bench_w", "sprite": "eientei_bench", "x": 3, "y": 6, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 3.15, "y": 6, "dir": 0}, {"x": 4.15, "y": 6, "dir": 0}]},
            {"id": "ei_bench_e", "sprite": "eientei_bench", "x": 15, "y": 6, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 15.15, "y": 6, "dir": 0}, {"x": 16.15, "y": 6, "dir": 0}]},
            {"id": "ei_tea", "sprite": "eientei_tea", "x": 3, "y": 4, "w": 1, "h": 1, "blocks": True},
            {"id": "ei_music", "sprite": "eientei_gramophone", "x": 16, "y": 4, "w": 1, "h": 1, "blocks": True},
        ],
        stations=[
            {
                "id": "eientei_triage",
                "x": 9,
                "y": 7,
                "kind": "clinic",
                "label": "Eientei Triage & Lunar Prescription Desk",
                "icon": "🩺",
                "accent": "#38bdf8",
            },
            {
                "id": "eientei_tea_st",
                "x": 4,
                "y": 4,
                "kind": "coffee",
                "label": "Hourai Herbal Tea (Speed Boost!)",
                "icon": "🍵",
                "accent": "#34d399",
            },
            {
                "id": "eientei_jukebox",
                "x": 15,
                "y": 4,
                "kind": "jukebox",
                "label": "Bamboo Moon Music Box",
                "icon": "♪",
                "accent": "#a78bfa",
            },
        ],
        npcs=[
            {
                "id": "in_reisen",
                "name": "Reisen",
                "sprite": "characters/reisen.png",
                "dialogue": "reisen.json",
                "x": 10,
                "y": 9,
                "dir": 0,
                "lines": [
                    "Welcome to Eientei Hospital! Step up to the Triage Desk if you've suffered danmaku abrasion or mushroom exposure.",
                    "Master Eirin brewed fresh Hourai Herbal Tea on the western brazier!"
                ],
            },
            {
                "id": "in_kaguya",
                "name": "Princess Kaguya",
                "sprite": "characters/kaguya.png",
                "dialogue": "kaguya.json",
                "x": 14,
                "y": 11,
                "dir": 0,
                "patrol": [{"x": 13, "y": 11}, {"x": 17, "y": 11}, {"x": 13, "y": 11}],
                "lines": [
                    "The Imperishable Moon looks lovely from the engawa tonight, doesn't it?",
                    "If Mokou asks where I am, tell her I am reviewing five impossible theses."
                ],
            },
        ],
    ))

    # 9. MYSTIA'S NIGHT SPARROW IZAKAYA (Expanded 18x12 HD "villagehalls" Art Pack!)
    rooms.append(make_room(
        room_id="mystia_izakaya",
        building_id="bldg_mystia",
        title="Mystia's Night Sparrow Dining Hall",
        door_label="Night Sparrow Izakaya",
        subtitle="Warm Cedar Izakaya · Crimson Noren · Charcoal Lamprey Grill & Live Stage",
        theme="pub",
        ambient="hall",
        art="villagehalls",
        return_door={"x": -7, "y": -13},
        spawn={"x": 9, "y": 2},
        layout=[
            "##################",  # y=11 north izakaya wall (crimson noren, glowing chochin lanterns, hearth)
            "##################",  # y=10 north wall lower
            "#................#",  # y=9  kitchen counter service lane
            "#..X.XX..XX..XX..#",  # y=8  sake barrel, grill counter (W), grill counter (C), live stage (E)
            "#................#",  # y=7  open dining aisle
            "#..XX.RRRRRR.XX..#",  # y=6  chabudai low tables & woven tatami dining zone
            "#.....RRRRRR.....#",  # y=5  tatami dining zone
            "#..XX.RRRRRR.XX..#",  # y=4  sitable izakaya benches
            "#................#",  # y=3  entry aisle
            "#..X..........X..#",  # y=2  sake barrels flanking entry
            "#................#",  # y=1  threshold
            "#######DDDD#######",  # y=0  exit doors
        ],
        custom_props=[
            {"id": "my_barrel_nw", "sprite": "izakaya_barrel", "x": 3, "y": 8, "w": 1, "h": 1, "blocks": True,
             "interact": {"speaker": "Gensokyo Plum Sake Cask", "facts": [
                 "Brewed in the Human Village — Suika and Yuugi are legally restricted to two ladles per visit."
             ]}},
            {"id": "my_grill_w", "sprite": "izakaya_grill_counter", "x": 5, "y": 8, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Charcoal Lamprey Grill Counter", "facts": [
                 "Sizzling skewers glazed in Mystia's secret sweet-soy tare! Instant remedy for late-night studying."
             ]}},
            {"id": "my_grill_c", "sprite": "izakaya_grill_counter", "x": 9, "y": 8, "w": 2, "h": 1, "blocks": True},
            {"id": "my_stage", "sprite": "izakaya_stage", "x": 13, "y": 8, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Night Sparrow Acoustic Stage", "facts": [
                 "Mystia's midnight karaoke & punk-bird performance corner — occasionally joined by Kyouko!"
             ]}},
            {"id": "my_table_w", "sprite": "izakaya_low_table", "x": 3, "y": 6, "w": 2, "h": 1, "blocks": True},
            {"id": "my_table_e", "sprite": "izakaya_low_table", "x": 13, "y": 6, "w": 2, "h": 1, "blocks": True},
            {"id": "my_bench_w", "sprite": "izakaya_bench", "x": 3, "y": 4, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 3.15, "y": 4, "dir": 0}, {"x": 4.15, "y": 4, "dir": 0}]},
            {"id": "my_bench_e", "sprite": "izakaya_bench", "x": 13, "y": 4, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 13.15, "y": 4, "dir": 0}, {"x": 14.15, "y": 4, "dir": 0}]},
            {"id": "my_barrel_sw", "sprite": "izakaya_barrel", "x": 3, "y": 2, "w": 1, "h": 1, "blocks": True},
            {"id": "my_barrel_se", "sprite": "izakaya_barrel", "x": 14, "y": 2, "w": 1, "h": 1, "blocks": True},
        ],
        stations=[
            {
                "id": "mystia_food",
                "x": 9,
                "y": 7,
                "kind": "coffee",
                "label": "Grilled Lamprey Skewers (Speed Boost!)",
                "icon": "🍢",
                "accent": "#f97316",
            },
            {
                "id": "mystia_jukebox",
                "x": 13,
                "y": 7,
                "kind": "jukebox",
                "label": "Night Sparrow Live Stage",
                "icon": "♪",
                "accent": "#ec4899",
            },
            {
                "id": "mystia_book",
                "x": 5,
                "y": 7,
                "kind": "guestbook",
                "label": "Diner Review Book",
                "icon": "📖",
                "accent": "#fbbf24",
            },
        ],
        npcs=[
            {
                "id": "in_mystia",
                "name": "Mystia",
                "sprite": "characters/mystia.png",
                "dialogue": "mystia.json",
                "x": 8,
                "y": 9,
                "dir": 0,
                "patrol": [{"x": 6, "y": 9}, {"x": 11, "y": 9}, {"x": 6, "y": 9}],
                "lines": [
                    "Irasshaimase! Grab a hot lamprey skewer before your evening classes!",
                    "Live song requests at the stage counter!"
                ],
            },
            {
                "id": "in_yuyuko_diner",
                "name": "Yuyuko",
                "sprite": "characters/yuyuko.png",
                "dialogue": "yuyuko.json",
                "x": 6,
                "y": 5,
                "dir": 3,
                "lines": [
                    "Mmm~ The aroma of charcoal-grilled lamprey drifted all the way to Hakugyokurou!",
                    "Mystia dear, put us down for twelve more plates—no, make it twenty!"
                ],
            },
            {
                "id": "in_youmu_diner",
                "name": "Youmu",
                "sprite": "characters/youmu.png",
                "dialogue": "youmu.json",
                "x": 11,
                "y": 5,
                "dir": 1,
                "lines": [
                    "Lady Yuyuko, our dining hall meal plan only covers six skewers per evening!",
                    "Excuse me, transfer student—please don't encourage her second order!"
                ],
            },
        ],
        initial_notes=[
            {"author": "Yuyuko", "text": "Five stars! Would eat twelve more skewers if Youmu stopped watching."},
            {"author": "Mokou", "text": "Best midnight stop in the Bamboo Quarter."},
        ],
    ))

    # 10. HIEDA HISTORY HALL & TERAKOYA (Expanded 18x12 HD "villagehalls" Art Pack!)
    rooms.append(make_room(
        room_id="hieda_history_hall",
        building_id="bldg_hieda",
        title="Hieda History Hall & Terakoya",
        door_label="Hieda History Hall",
        subtitle="Edo Terakoya Classroom · Hanging Chronicle Scrolls · Touhou University Entrance Exam",
        theme="amphitheater",
        ambient="library",
        art="villagehalls",
        return_door={"x": 8, "y": -13},
        spawn={"x": 9, "y": 2},
        layout=[
            "##################",  # y=11 north Terakoya wall (chalk timeline blackboard & hanging scrolls)
            "##################",  # y=10 north wall lower
            "#RRRRRRRRRRRRRRRR#",  # y=9  polished cedar teacher's dais
            "#..X....XX....X..#",  # y=8  incident pinboard (W), Terakoya lectern (C), scroll rack (E)
            "#................#",  # y=7  tatami lecture aisle
            "#..XX...XX...XX..#",  # y=6  front row of Edo wooden brush-ink student desks (symmetric!)
            "#................#",  # y=5  student seating aisle
            "#..XX...XX...XX..#",  # y=4  sitable Terakoya tatami benches (symmetric!)
            "#................#",  # y=3  rear aisle
            "#.X............X.#",  # y=2  chronicle scroll racks flanking corners
            "#................#",  # y=1  threshold
            "#######DDDD#######",  # y=0  exit doors
        ],
        custom_props=[
            {"id": "hh_pinboard", "sprite": "incident_pinboard", "x": 3, "y": 8, "w": 1, "h": 1, "blocks": True,
             "interact": {"speaker": "Terakoya Roll-Book Incident Board", "facts": [
                 "Notes on Case TU-IR-142: 'A bell rang between 8th period and sunset; Keine remembers eating it twice.'"
             ]}},
            {"id": "hh_lectern", "sprite": "terakoya_lectern", "x": 8, "y": 8, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Terakoya Head Lecturer's Podium", "facts": [
                 "Stack of freshly inked Gensokyo Entrance Exams and a well-worn bamboo pointer."
             ]}},
            {"id": "hh_rack_ne", "sprite": "hieda_scroll_rack", "x": 14, "y": 8, "w": 1, "h": 1, "blocks": True},
            {"id": "hh_desk_1", "sprite": "terakoya_desk", "x": 3, "y": 6, "w": 2, "h": 1, "blocks": True},
            {"id": "hh_desk_2", "sprite": "terakoya_desk", "x": 8, "y": 6, "w": 2, "h": 1, "blocks": True},
            {"id": "hh_desk_3", "sprite": "terakoya_desk", "x": 13, "y": 6, "w": 2, "h": 1, "blocks": True},
            {"id": "hh_bench_1", "sprite": "terakoya_bench", "x": 3, "y": 4, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 3.15, "y": 4, "dir": 3}, {"x": 4.15, "y": 4, "dir": 3}]},
            {"id": "hh_bench_2", "sprite": "terakoya_bench", "x": 8, "y": 4, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 8.15, "y": 4, "dir": 3}, {"x": 9.15, "y": 4, "dir": 3}]},
            {"id": "hh_bench_3", "sprite": "terakoya_bench", "x": 13, "y": 4, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 13.15, "y": 4, "dir": 3}, {"x": 14.15, "y": 4, "dir": 3}]},
            {"id": "hh_rack_sw", "sprite": "hieda_scroll_rack", "x": 2, "y": 2, "w": 1, "h": 1, "blocks": True},
            {"id": "hh_rack_se", "sprite": "hieda_scroll_rack", "x": 15, "y": 2, "w": 1, "h": 1, "blocks": True},
        ],
        stations=[
            {
                "id": "hieda_exam",
                "x": 8,
                "y": 7,
                "kind": "hbs_quiz",
                "label": "Touhou University Entrance Exam",
                "icon": "🎓",
                "accent": "#38bdf8",
            },
            {
                "id": "hieda_incidents",
                "x": 4,
                "y": 8,
                "kind": "incidents",
                "label": "Roll-Book Incident Audit (TU-IR-142)",
                "icon": "🔔",
                "accent": "#f59e0b",
            },
            {
                "id": "hieda_chronicle",
                "x": 13,
                "y": 8,
                "kind": "guestbook",
                "label": "Hieda Campus Chronicle",
                "icon": "📜",
                "accent": "#fbbf24",
            },
        ],
        npcs=[
            {
                "id": "in_akyuu",
                "name": "Akyuu",
                "sprite": "characters/akyuu.png",
                "dialogue": "akyuu.json",
                "x": 14,
                "y": 5,
                "dir": 1,
                "lines": [
                    "Try the Touhou University Entrance Exam at the center lectern!",
                    "Every visitor's entry in the Chronicle becomes part of Gensokyo history."
                ],
            },
            {
                "id": "in_keine",
                "name": "Prof. Keine",
                "sprite": "characters/keine.png",
                "dialogue": "keine.json",
                "x": 9,
                "y": 9,
                "dir": 0,
                "lines": [
                    "Take a seat at any Terakoya desk! Today's lecture covers the founding of the Great Hakurei Barrier.",
                    "And yes, Cirno—there WILL be a pop quiz on why nine is not the only prime number."
                ],
            },
            {
                "id": "in_kosuzu",
                "name": "Kosuzu",
                "sprite": "characters/kosuzu.png",
                "dialogue": "kosuzu.json",
                "x": 6,
                "y": 5,
                "dir": 3,
                "lines": [
                    "I brought three newly deciphered demon-script volumes from Suzunaan to compare with Akyuu's Chronicle!",
                    "Don't worry, Prof. Keine checked that none of them bite anymore."
                ],
            },
        ],
        initial_notes=[
            {"author": "Hieda no Akyuu", "text": "Gensokyo Chronicle Vol. 9: Real Touhou University welcomed its first class today."},
        ],
    ))

    # 11. HAKUREI SHRINE SANCTUARY (Expanded 18x12 HD "sanctuary" Art Pack!)
    rooms.append(make_room(
        room_id="hakurei_shrine",
        building_id="bldg_hakurei",
        title="Hakurei Shrine — Founding Sanctuary",
        door_label="Hakurei Shrine",
        subtitle="Hakurei Honden Altar · Braided Shimenawa · Sakura Engawa & Spell-Card Practicum",
        theme="rotunda",
        ambient="hall",
        art="sanctuary",
        return_door={"x": -25, "y": -12},
        spawn={"x": 9, "y": 2},
        layout=[
            "##################",  # y=11 north Honden wall (sakura engawa windows, shimenawa, Yin-Yang mirror)
            "##################",  # y=10 north wall lower
            "#................#",  # y=9  hinoki shrine walkway
            "#..X....XX....X..#",  # y=8  lanterns flanking main Hakurei Altar
            "#....RRRRRRRR....#",  # y=7  crimson-hemmed sanctuary tatami
            "#..X.RRRRRRRR.XX.#",  # y=6  danmaku stand (W) + tatami + saisen box (E)
            "#....RRRRRRRR....#",  # y=5  Yin-Yang medallion tatami center
            "#..XX........XX..#",  # y=4  veranda tea table (W) & festival shrine bench (E)
            "#................#",  # y=3  open veranda aisle
            "#..XX.X....X.....#",  # y=2  sitable veranda bench (W) + entry lanterns flanking doors
            "#................#",  # y=1  threshold
            "#######DDDD#######",  # y=0  exit doors
        ],
        custom_props=[
            {"id": "hs_lan_nw", "sprite": "shrine_lantern", "x": 3, "y": 8, "w": 1, "h": 1, "blocks": True},
            {"id": "hs_altar", "sprite": "shrine_altar", "x": 8, "y": 8, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Hakurei Main Altar", "facts": [
                 "Consecrated to the Great Hakurei Barrier. Polished to a mirror sheen—mostly when Reimu expects visitors."
             ]}},
            {"id": "hs_lan_ne", "sprite": "shrine_lantern", "x": 14, "y": 8, "w": 1, "h": 1, "blocks": True},
            {"id": "hs_danmaku", "sprite": "shrine_danmaku_stand", "x": 3, "y": 6, "w": 1, "h": 1, "blocks": True},
            {"id": "hs_saisen", "sprite": "shrine_saisen", "x": 14, "y": 6, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Hakurei Offering Box & Wish Ledger", "facts": [
                 "A hand-painted sign reads: '100,000 yen donations receive instant incident-resolution priority!'"
             ]}},
            {"id": "hs_tea_tbl", "sprite": "shrine_tea_table", "x": 3, "y": 4, "w": 2, "h": 1, "blocks": True},
            {"id": "hs_bench_e", "sprite": "shrine_bench", "x": 13, "y": 4, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 13.15, "y": 4, "dir": 0}, {"x": 14.15, "y": 4, "dir": 0}]},
            {"id": "hs_bench_w", "sprite": "shrine_bench", "x": 3, "y": 2, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 3.15, "y": 2, "dir": 3}, {"x": 4.15, "y": 2, "dir": 3}]},
            {"id": "hs_lan_sw", "sprite": "shrine_lantern", "x": 6, "y": 2, "w": 1, "h": 1, "blocks": True},
            {"id": "hs_lan_se", "sprite": "shrine_lantern", "x": 11, "y": 2, "w": 1, "h": 1, "blocks": True},
        ],
        stations=[
            {
                "id": "hakurei_danmaku",
                "x": 4,
                "y": 6,
                "kind": "tetris",
                "label": "Hakurei Spell-Card Practicum",
                "icon": "☯",
                "accent": "#ef4444",
            },
            {
                "id": "hakurei_tea",
                "x": 5,
                "y": 4,
                "kind": "coffee",
                "label": "Shrine Veranda Green Tea",
                "icon": "🍵",
                "accent": "#22c55e",
            },
            {
                "id": "hakurei_ledger",
                "x": 13,
                "y": 6,
                "kind": "guestbook",
                "label": "Shrine Wish & Incident Ledger",
                "icon": "⛩",
                "accent": "#f59e0b",
            },
        ],
        npcs=[
            {
                "id": "in_reimu",
                "name": "Prof. Reimu",
                "sprite": "characters/reimu.png",
                "dialogue": "reimu.json",
                "x": 8,
                "y": 6,
                "dir": 0,
                "lines": [
                    "Pour yourself some tea and try the Spell-Card Practicum.",
                    "Donations for roof repairs are always gratefully accepted."
                ],
            },
            {
                "id": "in_suwako",
                "name": "Prof. Suwako",
                "sprite": "characters/suwako.png",
                "dialogue": "suwako.json",
                "x": 11,
                "y": 5,
                "dir": 1,
                "lines": [
                    "Kero kero~ Just dropping by from Moriya Shrine for some veranda tea and sakura petals!",
                    "Don't tell Reimu, I slipped a shiny gold coin into her saisen box."
                ],
            },
        ],
        initial_notes=[
            {"author": "Reimu Hakurei", "text": "Wishing for fewer incidents and slightly more donations this semester."},
        ],
        initial_score=21000,
        initial_score_by="Reimu Hakurei",
    ))

    # 12. KOURINDOU CURIO SHOP & OUTSIDE-OBJECT APPRAISAL DESK (Expanded 18x12 HD "villagehalls" Art Pack!)
    rooms.append(make_room(
        room_id="kourindou",
        building_id="bldg_kourindou",
        title="Kourindou — Outside-Object Appraisal & Curio Shop",
        door_label="Kourindou Antiques",
        subtitle="Rinnosuke's Antique Curio Shop · Glass Relic Cases ('NOT FOR SALE') & Kotatsu Hearth",
        theme="bookshop",
        ambient="library",
        art="villagehalls",
        return_door={"x": -7, "y": -22},
        spawn={"x": 9, "y": 2},
        layout=[
            "##################",  # y=11 north curio wall (antique shelves, twilight window, pendulum clock)
            "##################",  # y=10 north wall lower
            "#................#",  # y=9  behind counter
            "#..XX...XX...XX..#",  # y=8  relic shelf (W), Rinnosuke's appraisal counter (C), relic shelf (E)
            "#................#",  # y=7  appraisal aisle
            "#..XX.RRRRRR.XX..#",  # y=6  Outside World glass curio cases + indigo-gold antique rug
            "#.....RRRRRR.....#",  # y=5  antique rug center
            "#..XX.RRRRRR.XX..#",  # y=4  cozy sitable Kourindou kotatsu benches!
            "#................#",  # y=3  entry aisle
            "#..XX........XX..#",  # y=2  south antique shelves
            "#................#",  # y=1  threshold
            "#######DDDD#######",  # y=0  exit doors
        ],
        custom_props=[
            {"id": "kr_shelf_nw", "sprite": "kourindou_shelf", "x": 3, "y": 8, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Shelf 3 — 'Not For Sale Yet'", "facts": [
                 "Contains a solar calculator, a mechanical keyboard, and a miniature fan Rinnosuke calls a 'pocket typhoon shrine.'"
             ]}},
            {"id": "kr_counter", "sprite": "kourindou_counter", "x": 8, "y": 8, "w": 2, "h": 1, "blocks": True},
            {"id": "kr_shelf_ne", "sprite": "kourindou_shelf", "x": 13, "y": 8, "w": 2, "h": 1, "blocks": True},
            {"id": "kr_disp_w", "sprite": "kourindou_display", "x": 3, "y": 6, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Outside-World Glass Curio Case", "facts": [
                 "Inside sits a glowing glass rectangle labeled 'Pocket Oracle Slab — NOT FOR SALE (Awaiting Naming Certainty).'"
             ]}},
            {"id": "kr_disp_e", "sprite": "kourindou_display", "x": 13, "y": 6, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Tsukumogami Quarantine Case", "facts": [
                 "Houses a cassette tape player that occasionally hums Touhou melodies when nobody is looking."
             ]}},
            {"id": "kr_kotatsu_w", "sprite": "kourindou_kotatsu", "x": 3, "y": 4, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 3.15, "y": 4, "dir": 0}, {"x": 4.15, "y": 4, "dir": 0}]},
            {"id": "kr_kotatsu_e", "sprite": "kourindou_kotatsu", "x": 13, "y": 4, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 13.15, "y": 4, "dir": 0}, {"x": 14.15, "y": 4, "dir": 0}]},
            {"id": "kr_shelf_sw", "sprite": "kourindou_shelf", "x": 3, "y": 2, "w": 2, "h": 1, "blocks": True},
            {"id": "kr_shelf_se", "sprite": "kourindou_shelf", "x": 13, "y": 2, "w": 2, "h": 1, "blocks": True},
        ],
        stations=[
            {
                "id": "kourindou_appraisal",
                "x": 8,
                "y": 7,
                "kind": "appraisal",
                "label": "Outside-Object Appraisal Desk",
                "icon": "🔍",
                "accent": "#f59e0b",
            },
            {
                "id": "kourindou_ledger",
                "x": 13,
                "y": 7,
                "kind": "guestbook",
                "label": "Kourindou Lost-Property Ledger",
                "icon": "📒",
                "accent": "#eab308",
            },
            {
                "id": "kourindou_plaque",
                "x": 4,
                "y": 7,
                "kind": "plaque",
                "label": "Shelf 3 — 'Not For Sale Yet'",
                "icon": "🏷",
                "accent": "#38bdf8",
                "facts": [
                    "Items currently awaiting Rinnosuke's naming certainty: one solar calculator, one mechanical keyboard, and a miniature heater he insists is a 'portable sun-shrine.'",
                    "If an object begins humming or objecting to disposition, place it immediately into a Deferred-Operation Seal Bag."
                ],
            },
        ],
        npcs=[
            {
                "id": "in_rinnosuke",
                "name": "Rinnosuke",
                "sprite": "characters/rinnosuke.png",
                "dialogue": "rinnosuke.json",
                "x": 9,
                "y": 9,
                "dir": 0,
                "lines": [
                    "Step up to the Appraisal Desk if you've found an Outside World relic drifting across campus.",
                    "Fair warning: even after I name its true purpose, I will probably mark it 'not for sale yet.'"
                ],
            },
            {
                "id": "in_mokou_shop",
                "name": "Mokou",
                "sprite": "characters/mokou.png",
                "dialogue": "mokou.json",
                "x": 11,
                "y": 5,
                "dir": 1,
                "lines": [
                    "Dropped by to warm up by Rinnosuke's kotatsu after guiding lost students out of the Bamboo Forest.",
                    "Hands off that weird glowing keyboard—I still don't trust objects that light up in rainbow colors."
                ],
            },
        ],
        initial_notes=[
            {"author": "Rinnosuke Morichika", "text": "Catalogued one 'USB-C Cable' — appears to be a ritual serpent that only fits on the third rotation."},
        ],
    ))

    # 13. HIDDEN PHANTASM DREAM LECTURE HALL (Expanded 18x12 HD "phantasm" Art Pack!)
    rooms.append(make_room(
        room_id="phantasm_hall",
        building_id="bldg_phantasm_gate",
        title="Ninth Period — Phantasm Dream Lecture Hall",
        door_label="Phantasm Dream Gate",
        subtitle="Ninth Period Dream Horizon · Giant Six-Seal Magic Circle · Imperishable Moon & Boundary Gaps",
        theme="radar",
        ambient="roof",
        art="phantasm",
        return_door={"x": -3, "y": 20},
        spawn={"x": 9, "y": 2},
        layout=[
            "##################",  # y=11 north Dream Horizon wall (Imperishable Moon, Escher stairs, Boundary Gaps)
            "##################",  # y=10 north wall lower balustrade
            "#................#",  # y=9  starry astral gallery
            "#..X....XX....X..#",  # y=8  dream orbs flanking the Six-Seal Phantasm Altar
            "#....RRRRRRRR....#",  # y=7  six-seal magic circle sanctuary
            "#..X.RRRRRRRR.XX.#",  # y=6  extra-stage orb (W) + magic circle + dream ledger stand (E)
            "#....RRRRRRRR....#",  # y=5  six-seal magic circle center
            "#....RRRRRRRR....#",  # y=4  six-seal magic circle south
            "#..XX........XX..#",  # y=3  plush twilight cloud benches (sitable!)
            "#.....X....X.....#",  # y=2  entry dream orbs flanking south portal
            "#................#",  # y=1  threshold
            "#######DDDD#######",  # y=0  exit doors
        ],
        custom_props=[
            {"id": "ph_orb_nw", "sprite": "phantasm_dream_orb", "x": 3, "y": 8, "w": 1, "h": 1, "blocks": True,
             "interact": {"speaker": "Doremy's Crimson Dream Orb", "facts": [
                 "Inside swirls a dream where every student arrived early to Ninth Period and somehow still missed roll call."
             ]}},
            {"id": "ph_seal_altar", "sprite": "phantasm_seal_altar", "x": 8, "y": 8, "w": 2, "h": 1, "blocks": True,
             "interact": {"speaker": "Six Phantasm Seals Altar", "facts": [
                 "Six hovering moon-crystal gems resonate with Hakurei Shrine, Voile Library, Eientei, Kourindou, Mystia's Izakaya, and Boundary Hall."
             ]}},
            {"id": "ph_orb_ne", "sprite": "phantasm_dream_orb", "x": 14, "y": 8, "w": 1, "h": 1, "blocks": True},
            {"id": "ph_extra_orb", "sprite": "phantasm_extra_orb", "x": 3, "y": 6, "w": 1, "h": 1, "blocks": True},
            {"id": "ph_ledger", "sprite": "phantasm_ledger_stand", "x": 14, "y": 6, "w": 2, "h": 1, "blocks": True},
            {"id": "ph_bench_w", "sprite": "phantasm_cloud_bench", "x": 3, "y": 3, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 3.15, "y": 3, "dir": 3}, {"x": 4.15, "y": 3, "dir": 3}]},
            {"id": "ph_bench_e", "sprite": "phantasm_cloud_bench", "x": 13, "y": 3, "w": 2, "h": 1, "blocks": True,
             "seats": [{"x": 13.15, "y": 3, "dir": 3}, {"x": 14.15, "y": 3, "dir": 3}]},
            {"id": "ph_orb_sw", "sprite": "phantasm_dream_orb", "x": 6, "y": 2, "w": 1, "h": 1, "blocks": True},
            {"id": "ph_orb_se", "sprite": "phantasm_dream_orb", "x": 11, "y": 2, "w": 1, "h": 1, "blocks": True},
        ],
        stations=[
            {
                "id": "phantasm_altar",
                "x": 8,
                "y": 7,
                "kind": "phantasm",
                "label": "Six Phantasm Seals & Ninth Period Defence",
                "icon": "🌙",
                "accent": "#c084fc",
            },
            {
                "id": "phantasm_guestbook",
                "x": 13,
                "y": 6,
                "kind": "guestbook",
                "label": "Dream Historiography Ledger",
                "icon": "✦",
                "accent": "#a855f7",
            },
            {
                "id": "phantasm_danmaku",
                "x": 4,
                "y": 6,
                "kind": "tetris",
                "label": "Phantasm Extra Stage Practicum",
                "icon": "☯",
                "accent": "#f43f5e",
            },
        ],
        npcs=[
            {
                "id": "in_koishi_dream",
                "name": "Koishi (Ninth Period)",
                "sprite": "characters/koishi.png",
                "dialogue": "koishi.json",
                "x": 10,
                "y": 5,
                "dir": 0,
                "patrol": [{"x": 7, "y": 5}, {"x": 11, "y": 5}, {"x": 11, "y": 4}, {"x": 7, "y": 4}],
                "lines": [
                    "You found the Ninth Period room! Fourth floor, downstairs from the north stair~",
                    "Check the Six Phantasm Seals Altar — every campus adventure lights up another seal!"
                ],
            },
            {
                "id": "in_flandre_dream",
                "name": "Flandre",
                "sprite": "characters/flandre.png",
                "dialogue": "flandre.json",
                "x": 6,
                "y": 6,
                "dir": 2,
                "lines": [
                    "Ooh, a secret Extra-Stage classroom! Can I play the Phantasm Danmaku Practicum next?",
                    "Don't tell Remi I snuck out of Scarlet Annex for Ninth Period!"
                ],
            },
        ],
        initial_notes=[
            {"author": "Doremy Sweet", "text": "Grading rubric: Absence 40% · Non-submission 30% · Punctual arrival at the wrong room 30%."},
            {"author": "Yukari Yakumo", "text": "If you can read this ledger while awake, you have already passed."},
        ],
        initial_score=33333,
        initial_score_by="Yukari Yakumo",
    ))

    return rooms


def main() -> None:
    rooms = build_interiors()
    OUT.write_text(json.dumps(rooms, indent=2, ensure_ascii=False) + "\n")
    print(f"Wrote {len(rooms)} Touhou University interior zones to {OUT}")


if __name__ == "__main__":
    main()
