#!/usr/bin/env python3
"""Recompute walkable.json from tiles.json and entity footprints, after moving props or repainting tiles by hand.

A tile that nobody could walk away from, like the corner behind a cable tower, is not walkable: people did land there.

`waterRows` marks water, its banks and bridge rails: where a ride that can cross water may be.
"""

import json
from pathlib import Path

WORLD = Path(__file__).resolve().parent.parent / "public" / "content" / "world"
SOLID = set("WSRN")
WET = set("WSR")


def reachable(rows: list[str]) -> list[str]:
    """Only the largest connected piece of ground."""
    left = {(x, y) for y, row in enumerate(rows) for x, c in enumerate(row) if c == "#"}
    best: set = set()
    while left:
        todo = [left.pop()]
        piece = set(todo)
        while todo:
            x, y = todo.pop()
            for p in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if p in left:
                    left.remove(p)
                    piece.add(p)
                    todo.append(p)
        best = max(best, piece, key=len)
    return ["".join("#" if (x, y) in best else "." for x in range(len(row))) for y, row in enumerate(rows)]


def derive(tiles: dict, entities: list) -> tuple[list[str], list[str]]:
    ox, oy = tiles["origin"]["x"], tiles["origin"]["y"]
    blocked = {(e["x"] + fx, e["y"] + fy) for e in entities for fx, fy in e.get("footprint") or []}
    rows = [
        "".join("." if code in SOLID or (x + ox, y + oy) in blocked else "#" for x, code in enumerate(row))
        for y, row in enumerate(tiles["rows"])
    ]
    water = [
        "".join("~" if code in WET and (x + ox, y + oy) not in blocked else "." for x, code in enumerate(row))
        for y, row in enumerate(tiles["rows"])
    ]
    return reachable(rows)[::-1], water[::-1]  # tiles start in the south, the walkable grid in the north


def main() -> None:
    read = lambda name: json.loads((WORLD / name).read_text())
    world = read("walkable.json")
    rows, water = derive(read("tiles.json"), read("entities.json"))
    changed = sum(a != b for p, q in zip(world["walkableRows"], rows) for a, b in zip(p, q))
    world["walkableRows"] = rows
    world["waterRows"] = water
    (WORLD / "walkable.json").write_text(json.dumps(world, indent=2) + "\n")
    print(f"walkable.json: {changed} tiles changed")


if __name__ == "__main__":
    main()
