#!/usr/bin/env python3
"""Suzunaan, at the end of interiors.json, and the Hieda hall with its desks against the walls.

Usage: python3 scripts/build_books.py
Run it after build_mansion.py. The rules of the two are in src/shared/bookshop.ts and src/shared/terakoya.ts, the pictures in
src/client/interiorart/bookshop.ts and village_halls.ts.
"""
import json
from pathlib import Path

P = Path(__file__).resolve().parent.parent / "public/content/world/interiors.json"
D = [r for r in json.load(open(P)) if r["id"] != "suzunaan"]


def grid(w, h, props, doors, mats):
    g = [["#" if y in (0, h - 1, h - 2) or x in (0, w - 1) else "." for x in range(w)] for y in range(h)]
    x0, x1, y0, y1 = mats
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            g[y][x] = "R"
    for p in props:
        for x in range(p["x"], p["x"] + p["w"]):
            g[p["y"]][x] = "X"
    for x in doors:
        g[0][x] = "D"
    return ["".join(r) for r in reversed(g)]


def prop(i, sprite, x, y, w=1, who=None, facts=None, seats=None):
    d = {"id": i, "sprite": sprite, "x": x, "y": y, "w": w, "h": 1, "blocks": True}
    if who:
        d["interact"] = {"speaker": who, "facts": facts}
    if seats is not None:
        d["seats"] = [{"x": x + 0.15 + k, "y": y, "dir": seats} for k in range(w)]
    return d


def npc(i, name, s, x, y, d, lines):
    return {"id": i, "name": name, "sprite": f"characters/{s}.png", "dialogue": f"{s}.json", "x": x, "y": y, "dir": d, "lines": lines}


# The Hieda hall: whatever used to stand in the middle of it stands along the walls
W, H = 22, 14
hall = next(r for r in D if r["id"] == "hieda_history_hall")
old = {p["id"]: p for p in hall["props"]}
props = [
    {**old["hh_pinboard"], "x": 3, "y": 10}, {**old["hh_lectern"], "x": 10, "y": 10}, {**old["hh_rack_ne"], "x": 18, "y": 10},
    prop("hh_desk_1", "terakoya_desk", 2, 8, 2), prop("hh_bench_1", "terakoya_bench", 2, 6, 2, seats=2), prop("hh_desk_2", "terakoya_desk", 2, 4, 2),
    prop("hh_desk_3", "terakoya_desk", 18, 8, 2), prop("hh_bench_2", "terakoya_bench", 18, 6, 2, seats=1), prop("hh_desk_4", "terakoya_desk", 18, 4, 2),
    prop("hh_rack_sw", "hieda_scroll_rack", 2, 2, who="The Long One", facts=[
        "It is the only scroll in the rack with a lock on it. The lock is on the outside of the rack.",
        "The label says how long it is. The label is also rather long."]),
    {**old["hh_rack_se"], "x": 19, "y": 2},
]
doors = range(9, 13)
hall.update(width=W, height=H, spawn={"x": 11, "y": 2}, exitTiles=[{"x": x, "y": 0} for x in doors], props=props,
            subtitle="Edo Terakoya Classroom · Desks against the wall, please · Touhou University Entrance Exam",
            layout=grid(W, H, props, doors, (1, 20, 11, 11)))
AT = {"hieda_exam": (10, 9), "hieda_incidents": (4, 10), "hieda_chronicle": (17, 10)}
for s in hall["stations"]:
    s["x"], s["y"] = AT[s["id"]]
WHO = {"in_akyuu": (17, 6, 1), "in_keine": (11, 11, 0), "in_kosuzu": (4, 7, 2)}
for n in hall["npcs"]:
    n["x"], n["y"], n["dir"] = WHO[n["id"]]

# Suzunaan
W, H = 20, 14
props = [
    prop("sz_counter", "suzu_counter", 5, 10, 3, "The Counter", [
        "A bell, a ledger, and a jar of paste that somebody has been eating.",
        "“Lending: three days. Returning: *please*.”"]),
    prop("sz_shelf_1", "suzu_shelf", 2, 8, 2, "Shelf: Outside", [
        "Four hundred years of the outside world, in the order in which it fell into Gensokyo.",
        "Volume two of everything. Nobody has ever found a volume one."]),
    prop("sz_shelf_2", "suzu_shelf", 2, 5, 2, "Shelf: Do Not", [
        "It does not say what. It only says *do not*.",
        "One of them is breathing. The others are pretending that they have not noticed."]),
    prop("sz_shelf_3", "suzu_shelf", 2, 2, 2, "Shelf: Returned", [
        "Bitten, by the look of it. It is not clear which of them was bitten first.",
        "“Agatha Chris Q: *The Butler Did Not*.” There is a waiting list, and Akyuu asks about it rather often."]),
    prop("sz_novels", "suzu_table", 6, 6, 1, "New This Week", [
        "Novels in which everything has been written down already. Yours is on top.",
        "The bookmark is where you are standing."]),
    prop("sz_press", "suzu_press", 15, 10, 3, "The Press", [
        "It prints anything that lies still for long enough.",
        "In the tray it says YADNUS NO DESOLC. It will be right in the end."]),
]
doors = range(8, 12)
shop = {
    "id": "suzunaan", "title": "Suzunaan — Books Lent, Bound and Printed (鈴奈庵)", "doorLabel": "Suzunaan Bookshop",
    "subtitle": "Kosuzu's Lending Library · Please do not read the top shelf aloud", "theme": "bookshop", "art": "bookshop",
    "width": W, "height": H, "spawn": {"x": 10, "y": 2}, "exitTiles": [{"x": x, "y": 0} for x in doors], "returnDoor": {"x": 8, "y": -21},
    "layout": grid(W, H, props, doors, (9, 15, 4, 8)), "props": props,
    "stations": [{"id": "suzunaan_register", "x": 8, "y": 9, "kind": "guestbook", "label": "Lending Register", "icon": "📒", "accent": "#d97706"}],
    "initialActivity": {"notes": [{"author": "Kosuzu Motoori", "text": "Overdue: one night parade, illustrated. If it comes past your house, please send it home."}],
                        "highScore": 0, "highScoreBy": "", "counter": 9, "counterLabel": "Books out"},
    "buildingId": "bldg_16", "ambient": "library",
    "npcs": [npc("in_kosuzu_shop", "Kosuzu", "kosuzu", 6, 11, 0, [
        "Take anything you like. If it takes you, that is three days as well.",
        "I can read all of them. That is not always a good thing at night.",
        "The big sheet is for printing. You lie on it. Yes, *you*."])],
}
D.append(shop)
json.dump(D, open(P, "w"), ensure_ascii=False, indent=2)
open(P, "a").write("\n")
for r in (hall, shop):
    print(r["id"], *r["layout"], sep="\n")
