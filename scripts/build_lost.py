#!/usr/bin/env python3
"""Lay out the four clearings of the Forest of the Lost in interiors.json. Sizes and gates are those of src/shared/lost.ts."""

import json
import math
import random
from pathlib import Path

FILE = Path(__file__).resolve().parent.parent / "public" / "content" / "world" / "interiors.json"
W, H = 34, 24
GATES = {"n": (17, H - 1), "e": (W - 1, 12), "s": (17, 0), "w": (0, 12)}
STEP = {"n": (0, 1), "e": (1, 0), "s": (0, -1), "w": (-1, 0)}
DIR = {"n": 3, "e": 2, "s": 0, "w": 1}
FURNITURE = [
    [("lost_lantern", 14, 14, "A Stone Lantern", ["It is lit. Nobody has ever met whoever lights it.", "Somebody has scratched a tally into the base. It stops at forty-one."])],
    [("lost_jizo", 20, 14, "A Mossy Jizō (お地蔵様)", ["It faces the way you came. It did a moment ago, at least.", "There is half a rice cracker in front of it, and small teeth marks in the rice cracker."])],
    [("lost_grill", 13, 13, "Mokou's Grill (焼き鳥)", ["Bamboo charcoal, lit without a match.", "The sign says *yakitori*. Underneath, in Mystia's hand, it says *GRILLED LAMPREY ONLY*."])],
    [("lost_well", 21, 13, "A Dry Well", ["You drop a pebble in. After a while something drops it back out.", "The rope is new. The bucket is not."])],
]
TITLES = [
    ("The First Clearing", "Bamboo Forest of the Lost · It all looks the same from here"),
    ("The Same Clearing", "Bamboo Forest of the Lost · Or one very like it"),
    ("Somebody's Clearing", "Bamboo Forest of the Lost · Smells of charcoal"),
    ("The Last Clearing", "Bamboo Forest of the Lost · Probably"),
]


def layout(k: int) -> list[str]:
    r = random.Random(70 + k)
    cx, cy = 17, 12
    grid = [[" "] * W for _ in range(H)]  # south first
    lumps = [(r.uniform(0, 6.28), r.uniform(0.6, 1.3)) for _ in range(3)]
    for y in range(H):
        for x in range(W):
            a = math.atan2((y - cy) * 1.5, x - cx)
            reach = 8.4 + sum(math.sin(a * (n + 2) + p) * q for n, (p, q) in enumerate(lumps))
            if math.hypot(x - cx, (y - cy) * 1.55) < reach:
                grid[y][x] = "."
    for side, (gx, gy) in GATES.items():
        dx, dy = STEP[side]
        swing = r.choice((-1, 1)) * r.uniform(1.6, 2.4)
        n = 40
        for i in range(n + 1):
            u = i / n
            off = math.sin(u * math.pi) * math.sin(u * math.pi * 1.5) * swing
            x = cx + (gx - cx) * u + (off if dy else 0)
            y = cy + (gy - cy) * u + (off if dx else 0)
            for q in (-1, 0, 1):
                px, py = round(x + (q if dy else 0)), round(y + (q if dx else 0))
                if 0 <= px < W and 0 <= py < H:
                    grid[py][px] = "p"
    return ["".join(row) for row in reversed(grid)]


def zone(k: int) -> dict:
    title, sub = TITLES[k]
    name = f"lost_{k + 1}"
    nexts = [f"lost_{k + 2}" if k < 3 else "eientei_garden", name, f"lost_{k}", name]
    portals = []
    # Where these lead depends on the day (src/shared/lost.ts); what is written here only keeps the map in one piece
    for side, to in zip("nesw", nexts):
        if side == "s" and k == 0:
            continue
        gx, gy = GATES[side]
        dx, dy = STEP[side]
        x, y = (18, 2) if to == "eientei_garden" else (17, 12)
        portals.append({
            "id": side, "tiles": [{"x": gx + (q if dy else 0), "y": gy + (q if dx else 0)} for q in (-1, 0, 1)],
            "to": to, "toX": x, "toY": y, "dir": DIR[side], "label": "the Mist",
        })
    out = {
        "id": name, "title": title, "doorLabel": "Bamboo Forest of the Lost", "subtitle": sub, "theme": "cafe", "art": "bamboo",
        "width": W, "height": H, "spawn": {"x": 17, "y": 2 if k == 0 else 12},
        "exitTiles": [{"x": x, "y": 0} for x in (16, 17, 18)] if k == 0 else [],
        "returnDoor": {"x": 29, "y": -21}, "layout": layout(k),
        "props": [
            {"id": f"{name}_{s}", "sprite": s, "x": x, "y": y, "w": 1, "h": 1, "blocks": True, "interact": {"speaker": who, "facts": facts}}
            for s, x, y, who, facts in FURNITURE[k]
        ],
        "stations": [{"id": "lost_tewi", "x": 14, "y": 10, "kind": "tewi", "label": "Ask the rabbit the way", "icon": "🐇", "accent": "#f0a8b8"}] if k == 1 else [],
        "initialActivity": {"notes": [], "highScore": 0, "highScoreBy": "", "counter": 0, "counterLabel": ""},
        "portals": portals, "ambient": "bamboo",
    }
    if k == 0:
        out["buildingId"] = "bldg_bamboo_mouth"
    if k == 2:
        out["npcs"] = [{
            "id": "in_mokou_grill", "name": "Mokou", "sprite": "characters/mokou.png", "dialogue": "mokou.json", "x": 14, "y": 12, "dir": 0,
            "lines": ["Skewer? It's chicken. Probably. Don't tell the sparrow.", "If you're looking for Eientei, follow your nose the other way.", "I've been lost in here for three hundred years. You get used to it."],
        }]
    return out


GW, GH = 36, 28


def garden() -> dict:
    grid = [[" "] * GW for _ in range(GH)]  # south first
    r = random.Random(5)
    for y in range(3, 18):
        for x in range(GW):
            lim = 4 + 1.4 * math.sin(y * 0.8) + (2.5 if y < 5 else 0)
            if lim < x < GW - 1 - lim:
                grid[y][x] = "g"
    for y in range(0, 18):
        for q in (-1, 0, 1):
            grid[y][round(18 + math.sin(y * 0.45) * (1.2 if 2 < y < 15 else 0)) + q] = "p"
    # The house, its veranda, and one way in
    for x in range(5, 31):
        grid[18][x] = grid[19][x] = "w"
    for x in (17, 18, 19):
        grid[17][x] = "p"
    # A pond, and flat stones out to the middle of it, where the moon is
    for y in range(6, 14):
        for x in range(21, 30):
            if ((x - 25) / 4.4) ** 2 + ((y - 9.5) / 3.6) ** 2 <= 1:
                grid[y][x] = "X"
    for x in (21, 22, 23, 24):
        grid[9][x] = "s"
    for x, y in ((8, 9), (7, 14), (30, 15)):
        grid[y][x] = "X"
    return {
        "id": "eientei_garden", "title": "Eientei (永遠亭)", "doorLabel": "Eientei",
        "subtitle": "The House of Eternity · You were not expected until yesterday",
        "theme": "cafe", "art": "garden", "width": GW, "height": GH, "spawn": {"x": 18, "y": 4}, "exitTiles": [],
        "returnDoor": {"x": 29, "y": -21}, "layout": ["".join(q) for q in reversed(grid)],
        "props": [
            {"id": "garden_mortar", "sprite": "garden_mortar", "x": 8, "y": 9, "blocks": True, "interact": {"speaker": "Moon Rabbits, Working", "facts": ["Pettan. Pettan. They have been at it since before the calendar.", "One of them offers you the mallet. It is heavier than you are."]}},
            {"id": "garden_lantern", "sprite": "garden_lantern", "x": 7, "y": 14, "blocks": True, "interact": {"speaker": "Snow-Viewing Lantern", "facts": ["It has never snowed here. The lantern is patient."]}},
            {"id": "garden_pine", "sprite": "garden_pine", "x": 30, "y": 15, "blocks": True, "interact": {"speaker": "A Very Small Pine", "facts": ["A thousand and three hundred years old. Kaguya waters it when she remembers.", "It is on its third pot."]}},
        ],
        "stations": [],
        "initialActivity": {"notes": [], "highScore": 0, "highScoreBy": "", "counter": 0, "counterLabel": ""},
        "portals": [{"id": "s", "tiles": [{"x": x, "y": 0} for x in (17, 18, 19)], "to": "lost_4", "toX": 17, "toY": 12, "dir": 0, "label": "the Bamboo"},
            {"id": "door", "tiles": [{"x": x, "y": 19} for x in (17, 18, 19)], "to": "eientei_corridor", "toX": 5, "toY": 5, "dir": 2, "label": "the Corridor"},
            {"id": "moon", "tiles": [{"x": 24, "y": 9}], "to": "lunar_sea", "toX": 20, "toY": 11, "dir": 0, "label": "the Moon in the Pond"}],
        "npcs": [{
            "id": "in_kaguya_garden", "name": "Princess Kaguya", "sprite": "characters/kaguya.png", "dialogue": "kaguya.json", "x": 14, "y": 18, "dir": 0,
            "patrol": [{"x": 9, "y": 18}, {"x": 14, "y": 18}],
            "lines": ["You walked? Nobody walks. How charming.", "That moon in the pond is the real one. The other is on loan.", "I would offer tea, but it takes about eighty years to do properly."],
        }],
        "ambient": "bamboo",
    }


def corridor() -> dict:
    w, h = 96, 14
    rows = [" " * w if y not in (4, 5, 6) else "  " + "w" * (w - 4) + "  " for y in range(h)]
    return {
        "id": "eientei_corridor", "title": "The Corridor of Eientei", "doorLabel": "The Corridor",
        "subtitle": "It is longer than the house",
        "theme": "cafe", "art": "corridor", "width": w, "height": h, "spawn": {"x": 5, "y": 5}, "exitTiles": [],
        "returnDoor": {"x": 29, "y": -21}, "layout": list(reversed(rows)), "props": [], "stations": [],
        "initialActivity": {"notes": [], "highScore": 0, "highScoreBy": "", "counter": 0, "counterLabel": ""},
        "portals": [
            {"id": "out", "tiles": [{"x": 2, "y": y} for y in (4, 5, 6)], "to": "eientei_garden", "toX": 18, "toY": 17, "dir": 0, "label": "the Garden"},
            {"id": "loop", "tiles": [{"x": 76, "y": y} for y in (4, 5, 6)], "to": "eientei_corridor", "toX": 44, "toY": 5, "dir": 2, "label": "the Rest of the Corridor"},
        ],
        "npcs": [], "ambient": "library",
    }


CRATERS = [(8, 13, 3.2), (32, 14, 4.2), (17, 5, 2.6), (37, 5, 3.0), (25, 8, 1.8), (5, 5, 2.0)]


def moon() -> dict:
    w, h = 44, 28
    grid = [[" "] * w for _ in range(h)]
    for y in range(1, 19):
        for x in range(1, w - 1):
            if 1 + (2 if y in (1, 18) else 0) < x < w - 2 - (2 if y in (1, 18) else 0):
                grid[y][x] = "g"
    things = [
        ("moon_flag", 27, 14, "A Flag, Faded White", ["It was here when the Lunar Capital did its last stocktaking. A notice is tied to it: *Littering. Second reminder.*", "Somebody has been very careful not to step on the footprints around it."]),
        ("moon_car", 35, 9, "A Very Old Car", ["Four wheels, no roof, one careful owner. Parked since 1971.", "Under the wiper there is a parking ticket. Under that there are fifty-three years of parking tickets."]),
        ("moon_mortar", 13, 9, "Moon Rabbits, Working", ["Pet… tan. Pet… tan. The mochi goes up, and one has time for a conversation before it comes down.", "They would like to know whether Reisen is eating properly."]),
        ("moon_golf", 21, 15, "A Golf Ball", ["Miles and miles and miles, he said. It is about two hundred metres from the flag.", "The Lunar Capital has asked, in writing, that divots be replaced."]),
        ("moon_sign", 5, 9, "Signpost", ["→ *Lunar Capital, 38 km. By appointment.*  ← *Earth, 384,400 km. Mind the gap.*"]),
        ("moon_rock", 38, 14, "A Rock", ["Eirin has one exactly like it on her desk. She says it is a souvenir. She will not say of what."]),
    ]
    for _, x, y, *_r in things:
        grid[y][x] = "X"
    return {
        "id": "lunar_sea", "title": "The Sea of Tranquillity, More or Less (静かの海)", "doorLabel": "The Moon",
        "subtitle": "The other side of the pond",
        "theme": "roof", "art": "moon", "width": w, "height": h, "spawn": {"x": 20, "y": 11}, "exitTiles": [],
        "returnDoor": {"x": 29, "y": -21}, "layout": ["".join(r) for r in reversed(grid)],
        "props": [{"id": i, "sprite": i, "x": x, "y": y, "blocks": True, "interact": {"speaker": sp, "facts": f}} for i, x, y, sp, f in things],
        "stations": [],
        "initialActivity": {"notes": [], "highScore": 0, "highScoreBy": "", "counter": 0, "counterLabel": ""},
        "portals": [{"id": "earth", "tiles": [{"x": 20, "y": 7}], "to": "eientei_garden", "toX": 22, "toY": 9, "dir": 1, "label": "the Earth in the Puddle"}],
        "npcs": [], "ambient": "roof",
    }


MINE = ("lost_", "eientei_garden", "eientei_corridor", "lunar_sea")


def main() -> None:
    rooms = [r for r in json.loads(FILE.read_text()) if not r["id"].startswith(MINE)]
    rooms += [zone(k) for k in range(4)] + [garden(), corridor(), moon()]
    FILE.write_text(json.dumps(rooms, indent=2, ensure_ascii=False) + "\n")
    print("\n".join(garden()["layout"]))


if __name__ == "__main__":
    main()
