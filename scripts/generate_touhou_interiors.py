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
    props = []
    pid = 0
    # Decorate blocked furniture tiles ('B', 'T', 'C') with crisp interior_props_atlas sprites
    used_cells: set[tuple[int, int]] = set()
    for row_idx, row in enumerate(layout):
        gy = h - 1 - row_idx
        for gx, ch in enumerate(row):
            if ch == "D":
                exit_tiles.append({"x": gx, "y": gy})
            elif ch in ("B", "T", "C") and (gx, gy) not in used_cells:
                # Group adjacent horizontal pairs so wide props don't stack every single tile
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

    d: dict = {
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

    # 1. BOUNDARY HALL — MAIN ATRIUM (Multi-zone hub!)
    rooms.append(make_room(
        room_id="boundary_hall",
        building_id="bldg_boundary_hall",
        title="Boundary Hall — Main Atrium",
        door_label="Boundary Hall",
        subtitle="Grand Academic Atrium · Stairway to Sage's Gap Mezzanine (North-East)",
        theme="rotunda",
        ambient="hall",
        return_door={"x": 12, "y": 14},
        spawn={"x": 9, "y": 2},
        layout=[
            "####################",
            "#BB..TT......TT..BB#",
            "#B................B#",
            "#....RRRRRRRRRR....#",
            "#....R........R....#",
            "#..C.R........R.C..#",
            "#..C.R........R.C..#",
            "#....R........R....#",
            "#....RRRRRRRRRR....#",
            "#..................#",
            "#..TT..........TT..#",
            "########DDDD########",
        ],
        portals=[
            {
                "id": "to_mezzanine",
                "tiles": [{"x": 16, "y": 9}, {"x": 17, "y": 9}],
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
                "x": 6,
                "y": 9,
                "kind": "tetris",
                "label": "Spell-Card Danmaku Practicum",
                "icon": "☯",
                "accent": "#ef4444",
            },
            {
                "id": "boundary_board",
                "x": 13,
                "y": 9,
                "kind": "whiteboard",
                "label": "Boundary Incident Ledger",
                "icon": "📜",
                "accent": "#a855f7",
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
                "x": 15,
                "y": 2,
                "kind": "plaque",
                "label": "Founding Charter Plaque",
                "icon": "⛩",
                "accent": "#eab308",
                "facts": [
                    "Charter of Gensokyo National Touhou University: Seven Schools united under one Great Hakurei Barrier.",
                    "Walk up the North-East stairs to visit Yukari's **Sage's Gap Mezzanine** and the **Boundary Spire Overlook**!"
                ],
            },
        ],
        npcs=[
            {
                "id": "in_ran",
                "name": "Ran Yakumo",
                "sprite": "characters/ran.png",
                "dialogue": "ran.json",
                "x": 9,
                "y": 7,
                "dir": 0,
                "patrol": [{"x": 7, "y": 7}, {"x": 12, "y": 7}, {"x": 12, "y": 4}, {"x": 7, "y": 4}],
                "lines": [
                    "All 4 bridges and Gap Stations operating within 0.2 ms tolerance.",
                    "Try the Spell-Card Danmaku Practicum on the north desk!",
                    "The stairs at the northeast corner lead up to Lady Yukari's Mezzanine."
                ],
            },
            {
                "id": "in_chen",
                "name": "Chen",
                "sprite": "characters/chen.png",
                "dialogue": "chen.json",
                "x": 14,
                "y": 5,
                "dir": 1,
                "lines": [
                    "Nyaa! Welcome to Boundary Hall!",
                    "Hold Shift inside the Danmaku Practicum to see your tiny hitbox!"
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

    # 2. BOUNDARY HALL — SAGE'S GAP MEZZANINE (Zone 2)
    rooms.append(make_room(
        room_id="boundary_mezzanine",
        title="Boundary Hall — Sage's Gap Mezzanine",
        door_label="Sage's Gap Mezzanine",
        subtitle="Upper Gallery · Stairs Down (SW) · Ladder to Spire Roof (NE)",
        theme="library",
        ambient="library",
        return_door={"x": 12, "y": 14},
        spawn={"x": 3, "y": 2},
        layout=[
            "################",
            "#BBB..TTTT..BBB#",
            "#B............B#",
            "#...RRRRRRRR...#",
            "#...R......R...#",
            "#...R......R...#",
            "#...RRRRRRRR...#",
            "#..............#",
            "#..C........C..#",
            "################",
        ],
        portals=[
            {
                "id": "down_to_atrium",
                "tiles": [{"x": 1, "y": 1}, {"x": 2, "y": 1}],
                "to": "boundary_hall",
                "toX": 15,
                "toY": 8,
                "dir": 0,
                "label": "Stairs down to Main Atrium",
            },
            {
                "id": "up_to_roof",
                "tiles": [{"x": 12, "y": 7}, {"x": 13, "y": 7}],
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
                "x": 7,
                "y": 7,
                "kind": "guestbook",
                "label": "Boundary Topology Seminar Notes",
                "icon": "✦",
                "accent": "#c084fc",
            },
            {
                "id": "mezz_quiz",
                "x": 10,
                "y": 7,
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
                "x": 8,
                "y": 5,
                "dir": 0,
                "lines": [
                    "You found the Mezzanine. Climb the northeast hatch for the finest view in Gensokyo.",
                    "Remember: the boundary between 'playable' and 'real' is wonderfully thin."
                ],
            }
        ],
        initial_notes=[
            {"author": "Yukari Yakumo", "text": "Midterm Prompt: Define the boundary between a game and a university."},
        ],
    ))

    # 3. BOUNDARY HALL — SPIRE ROOFTOP OVERLOOK (Zone 3)
    rooms.append(make_room(
        room_id="boundary_roof",
        title="Boundary Hall — Spire Rooftop Overlook",
        door_label="Boundary Spire Roof",
        subtitle="Open Sky Above Misty Lake & Youkai Mountain · Hatch Down (SW)",
        theme="radar",
        ambient="roof",
        return_door={"x": 12, "y": 14},
        spawn={"x": 3, "y": 2},
        layout=[
            "##############",
            "#............#",
            "#..RRRRRRRR..#",
            "#..R......R..#",
            "#..R..TT..R..#",
            "#..R......R..#",
            "#..RRRRRRRR..#",
            "#............#",
            "##############",
        ],
        portals=[
            {
                "id": "down_to_mezz",
                "tiles": [{"x": 2, "y": 1}, {"x": 3, "y": 1}],
                "to": "boundary_mezzanine",
                "toX": 12,
                "toY": 6,
                "dir": 1,
                "label": "Hatch down to Sage's Mezzanine",
            }
        ],
        stations=[
            {
                "id": "roof_danmaku",
                "x": 6,
                "y": 5,
                "kind": "tetris",
                "label": "Rooftop Spell-Card Duel",
                "icon": "☯",
                "accent": "#f43f5e",
            },
            {
                "id": "roof_plaque",
                "x": 8,
                "y": 5,
                "kind": "plaque",
                "label": "Yin-Yang Spire Telescope",
                "icon": "🔭",
                "accent": "#38bdf8",
                "facts": [
                    "From the Boundary Hall roof you can see Misty Lake's four vermilion bridges, Eientei's bamboo canopy, and the summit of Youkai Mountain.",
                    "A tiny note taped to the spire reads: 'Marisa was here — better view than my broom, ze!'"
                ],
            },
        ],
        npcs=[
            {
                "id": "in_koishi",
                "name": "Koishi",
                "sprite": "characters/koishi.png",
                "dialogue": "koishi.json",
                "x": 10,
                "y": 4,
                "dir": 1,
                "lines": [
                    "Hehe~ You actually climbed all the way up here!",
                    "The wind smells like sakura petals and roasted lamprey!"
                ],
            }
        ],
    ))

    # 4. MISTY LAKE LIBRARY (Scarlet Annex)
    rooms.append(make_room(
        room_id="misty_lake_library",
        building_id="bldg_library",
        title="Misty Lake Library — Scarlet Annex",
        door_label="Misty Lake Library",
        subtitle="36,000+ Arcane Volumes · Please Keep Elemental Resonance Quiet",
        theme="library",
        ambient="library",
        return_door={"x": -16, "y": 13},
        spawn={"x": 8, "y": 2},
        layout=[
            "##################",
            "#BBBB..TTTT..BBBB#",
            "#B..............B#",
            "#..BB..RRRR..BB..#",
            "#..BB..R..R..BB..#",
            "#......R..R......#",
            "#..TT..RRRR..TT..#",
            "#................#",
            "#..C..........C..#",
            "#######DDDD#######",
        ],
        stations=[
            {
                "id": "lib_guestbook",
                "x": 8,
                "y": 7,
                "kind": "guestbook",
                "label": "Interlibrary Loan & Grimoire Ledger",
                "icon": "📚",
                "accent": "#a855f7",
            },
            {
                "id": "lib_jukebox",
                "x": 4,
                "y": 2,
                "kind": "jukebox",
                "label": "Voile Chamber Jukebox",
                "icon": "♪",
                "accent": "#c084fc",
            },
            {
                "id": "lib_plaque",
                "x": 13,
                "y": 2,
                "kind": "plaque",
                "label": "Shelf 7 — Missing Grimoire Notice",
                "icon": "🔖",
                "accent": "#f43f5e",
                "facts": [
                    "Two Seven-Day Elemental monographs are currently listed as 'indefinitely accompanying Prof. Marisa Kirisame.'",
                    "Sakuya checks the return chute every hour on the hour."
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
                "y": 5,
                "dir": 1,
                "lines": [
                    "Silence in the stacks, please.",
                    "120 years is still insufficient to establish permanence."
                ],
            }
        ],
        initial_notes=[
            {"author": "Patchouli", "text": "Reminder: Return borrowed grimoires before the next century."},
            {"author": "Marisa", "text": "I'll bring 'em back right after I finish this Master Spark draft, ze!"},
        ],
    ))

    # 5. SEVEN-DAY ELEMENTAL LABORATORY
    rooms.append(make_room(
        room_id="seven_day_lab",
        building_id="bldg_seven_day",
        title="Seven-Day Elemental Laboratory",
        door_label="Seven-Day Lab",
        subtitle="School of Magic Theory & Applied Prototyping",
        theme="lab",
        ambient="hall",
        return_door={"x": -29, "y": 13},
        spawn={"x": 8, "y": 2},
        layout=[
            "##################",
            "#BB..TT....TT..BB#",
            "#................#",
            "#..TT..RRRR..TT..#",
            "#......R..R......#",
            "#..C...RRRR...C..#",
            "#................#",
            "#..BB........BB..#",
            "#######DDDD#######",
        ],
        stations=[
            {
                "id": "lab_danmaku",
                "x": 6,
                "y": 6,
                "kind": "tetris",
                "label": "Mini-Hakkero Danmaku Practicum",
                "icon": "★",
                "accent": "#facc15",
            },
            {
                "id": "lab_trainer",
                "x": 11,
                "y": 6,
                "kind": "ai_train",
                "label": "Elemental & thXX Calibration Deck",
                "icon": "⚡",
                "accent": "#38bdf8",
            },
            {
                "id": "lab_whiteboard",
                "x": 4,
                "y": 4,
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
                "x": 13,
                "y": 4,
                "dir": 1,
                "lines": [
                    "Step right up and test your dodging on my Master Spark simulator, ze!",
                    "Safety goggles are optional—starlight isn't!"
                ],
            }
        ],
        initial_notes=[
            {"author": "Marisa", "text": "Lab Rule #1: If it sparkles and shakes the roof tiles, log the parameters!"},
        ],
        initial_score=14200,
        initial_score_by="Marisa Kirisame",
        counter_label="Mini-Hakkero Runs",
    ))

    # 6. KAPPA ENGINEERING WORKSHOP (Home of thXX Reconstruction & BYO thbgm.dat Terminal!)
    rooms.append(make_room(
        room_id="kappa_workshop",
        building_id="bldg_kappa_workshop",
        title="Kappa Engineering Workshop (KPE)",
        door_label="Kappa Workshop",
        subtitle="Hisoutensoku Prototyping · th08-web & Legal thbgm.dat Terminal",
        theme="medialab",
        ambient="hall",
        return_door={"x": 27, "y": 13},
        spawn={"x": 8, "y": 2},
        layout=[
            "##################",
            "#TT..TT....TT..TT#",
            "#................#",
            "#..TT..RRRR..TT..#",
            "#......R..R......#",
            "#..C...RRRR...C..#",
            "#................#",
            "#..BB........BB..#",
            "#######DDDD#######",
        ],
        stations=[
            {
                "id": "kappa_thxx",
                "x": 6,
                "y": 6,
                "kind": "ai_train",
                "label": "thXX Reconstruction & Local thbgm.dat Terminal",
                "icon": "⚙",
                "accent": "#14b8a6",
            },
            {
                "id": "kappa_danmaku",
                "x": 11,
                "y": 6,
                "kind": "tetris",
                "label": "Danmaku Engine Benchmark Cabinet",
                "icon": "☯",
                "accent": "#f97316",
            },
            {
                "id": "kappa_jukebox",
                "x": 13,
                "y": 4,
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
                "x": 4,
                "y": 4,
                "dir": 2,
                "lines": [
                    "Check out the thXX Terminal! Launch th08-web or drop your own legal thbgm.dat locally!",
                    "Zero retail files bundled—100% clean-room Kappa engineering!"
                ],
            }
        ],
        initial_score=18500,
        initial_score_by="Nitori Kawashiro",
        counter_label="Hisoutensoku Builds",
    ))

    # 7. BUNBUNMARU TENGU PRESS
    rooms.append(make_room(
        room_id="tengu_press",
        building_id="bldg_tengu_press",
        title="Bunbunmaru Tengu Press & Media School",
        door_label="Bunbunmaru Press",
        subtitle="Breaking News Before It Happens · Campus Dispatch Desk",
        theme="stata",
        ambient="hall",
        return_door={"x": 39, "y": 13},
        spawn={"x": 7, "y": 2},
        layout=[
            "################",
            "#BB..TT..TT..BB#",
            "#..............#",
            "#..TT.RRRR.TT..#",
            "#.....RRRR.....#",
            "#..C........C..#",
            "#..............#",
            "######DDDD######",
        ],
        stations=[
            {
                "id": "press_board",
                "x": 7,
                "y": 5,
                "kind": "whiteboard",
                "label": "Bunbunmaru Scoop & Tip Board",
                "icon": "📰",
                "accent": "#ef4444",
            },
            {
                "id": "press_plaque",
                "x": 11,
                "y": 4,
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
                "x": 5,
                "y": 4,
                "dir": 2,
                "lines": [
                    "Ayaya! Leave a hot campus scoop on the newsroom board!",
                    "Remember: speed of publication beats verifying both sides!"
                ],
            }
        ],
        initial_notes=[
            {"author": "Aya Shameimaru", "text": "SCOOP: Mysterious transfer student spotted testing every bench on campus!"},
        ],
    ))

    # 8. EIENTEI CAMPUS CLINIC
    rooms.append(make_room(
        room_id="eientei_clinic",
        building_id="bldg_eientei",
        title="Eientei Campus Clinic & Lunar Pharmacy",
        door_label="Eientei Clinic",
        subtitle="School of Lunar Medicine · Hourai Herbal Tea Counter",
        theme="cafe",
        ambient="library",
        return_door={"x": -24, "y": -12},
        spawn={"x": 7, "y": 2},
        layout=[
            "################",
            "#BB..TTTTTT..BB#",
            "#..............#",
            "#..C..RRRR..C..#",
            "#.....R..R.....#",
            "#..C..RRRR..C..#",
            "#..............#",
            "######DDDD######",
        ],
        stations=[
            {
                "id": "eientei_tea",
                "x": 7,
                "y": 5,
                "kind": "coffee",
                "label": "Hourai Herbal Tea Counter (Speed Boost!)",
                "icon": "🍵",
                "accent": "#10b981",
            },
            {
                "id": "eientei_jukebox",
                "x": 12,
                "y": 5,
                "kind": "jukebox",
                "label": "Bamboo Moon-Viewing Jukebox",
                "icon": "♪",
                "accent": "#60a5fa",
            },
        ],
        npcs=[
            {
                "id": "in_reisen",
                "name": "Reisen",
                "sprite": "characters/reisen.png",
                "dialogue": "reisen.json",
                "x": 4,
                "y": 4,
                "dir": 2,
                "lines": [
                    "Welcome to Eientei Clinic! Have a cup of Hourai Herbal Tea for a speed boost!",
                    "Master Eirin double-checked the dosage—mostly."
                ],
            }
        ],
    ))

    # 9. MYSTIA'S NIGHT SPARROW IZAKAYA
    rooms.append(make_room(
        room_id="mystia_izakaya",
        building_id="bldg_mystia",
        title="Mystia's Night Sparrow Dining Hall",
        door_label="Night Sparrow Izakaya",
        subtitle="Campus Izakaya · Charcoal-Grilled Lamprey & Evening Songs",
        theme="pub",
        ambient="hall",
        return_door={"x": -9, "y": -12},
        spawn={"x": 7, "y": 2},
        layout=[
            "################",
            "#..TTTTTTTTTT..#",
            "#..............#",
            "#..C..RRRR..C..#",
            "#..T..RRRR..T..#",
            "#..C........C..#",
            "#..............#",
            "######DDDD######",
        ],
        stations=[
            {
                "id": "mystia_food",
                "x": 7,
                "y": 5,
                "kind": "coffee",
                "label": "Grilled Lamprey Skewers (Speed Boost!)",
                "icon": "🍢",
                "accent": "#f97316",
            },
            {
                "id": "mystia_jukebox",
                "x": 12,
                "y": 5,
                "kind": "jukebox",
                "label": "Night Sparrow Live Stage",
                "icon": "♪",
                "accent": "#ec4899",
            },
            {
                "id": "mystia_book",
                "x": 3,
                "y": 5,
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
                "x": 9,
                "y": 5,
                "dir": 0,
                "lines": [
                    "Irasshaimase! Grab a hot lamprey skewer before your evening classes!",
                    "Live song requests at the stage counter!"
                ],
            }
        ],
        initial_notes=[
            {"author": "Yuyuko", "text": "Five stars! Would eat twelve more skewers if Youmu stopped watching."},
            {"author": "Mokou", "text": "Best midnight stop in the Bamboo Quarter."},
        ],
    ))

    # 10. HIEDA HISTORY HALL & TERAKOYA
    rooms.append(make_room(
        room_id="hieda_history_hall",
        building_id="bldg_hieda",
        title="Hieda History Hall & Terakoya",
        door_label="Hieda History Hall",
        subtitle="School of History & Memory · Touhou University Entrance Exam",
        theme="amphitheater",
        ambient="library",
        return_door={"x": 11, "y": -12},
        spawn={"x": 8, "y": 2},
        layout=[
            "##################",
            "#BBBB..TTTT..BBBB#",
            "#................#",
            "#..TT..RRRR..TT..#",
            "#......R..R......#",
            "#..CC..RRRR..CC..#",
            "#................#",
            "#######DDDD#######",
        ],
        stations=[
            {
                "id": "hieda_exam",
                "x": 8,
                "y": 5,
                "kind": "hbs_quiz",
                "label": "Touhou University Entrance Exam",
                "icon": "🎓",
                "accent": "#38bdf8",
            },
            {
                "id": "hieda_chronicle",
                "x": 13,
                "y": 4,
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
                "x": 5,
                "y": 4,
                "dir": 2,
                "lines": [
                    "Try the Touhou University Entrance Exam at the center lectern!",
                    "Every visitor's entry in the Chronicle becomes part of Gensokyo history."
                ],
            }
        ],
        initial_notes=[
            {"author": "Hieda no Akyuu", "text": "Gensokyo Chronicle Vol. 9: Real Touhou University welcomed its first class today."},
        ],
    ))

    # 11. HAKUREI SHRINE SANCTUARY
    rooms.append(make_room(
        room_id="hakurei_shrine",
        building_id="bldg_hakurei",
        title="Hakurei Shrine — Founding Sanctuary",
        door_label="Hakurei Shrine",
        subtitle="Great Hakurei Barrier Origin · Spell-Card Practicum & Shrine Tea",
        theme="rotunda",
        ambient="hall",
        return_door={"x": 28, "y": -11},
        spawn={"x": 7, "y": 2},
        layout=[
            "################",
            "#..TT..TT..TT..#",
            "#..............#",
            "#...RRRRRRRR...#",
            "#...R......R...#",
            "#...RRRRRRRR...#",
            "#..............#",
            "######DDDD######",
        ],
        stations=[
            {
                "id": "hakurei_danmaku",
                "x": 7,
                "y": 5,
                "kind": "tetris",
                "label": "Hakurei Spell-Card Practicum",
                "icon": "☯",
                "accent": "#ef4444",
            },
            {
                "id": "hakurei_tea",
                "x": 3,
                "y": 5,
                "kind": "coffee",
                "label": "Shrine Veranda Green Tea",
                "icon": "🍵",
                "accent": "#22c55e",
            },
            {
                "id": "hakurei_ledger",
                "x": 11,
                "y": 5,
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
                "x": 7,
                "y": 4,
                "dir": 0,
                "lines": [
                    "Pour yourself some tea and try the Spell-Card Practicum.",
                    "Donations for roof repairs are always gratefully accepted."
                ],
            }
        ],
        initial_notes=[
            {"author": "Reimu Hakurei", "text": "Wishing for fewer incidents and slightly more donations this semester."},
        ],
        initial_score=21000,
        initial_score_by="Reimu Hakurei",
    ))

    return rooms


def main() -> None:
    rooms = build_interiors()
    OUT.write_text(json.dumps(rooms, indent=2, ensure_ascii=False) + "\n")
    print(f"Wrote {len(rooms)} Touhou University interior zones to {OUT}")


if __name__ == "__main__":
    main()
