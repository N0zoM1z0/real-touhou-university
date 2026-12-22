#!/usr/bin/env python3
"""Recompute walkable.json from tiles.json and entity footprints, after moving props or repainting tiles by hand."""

import json
from pathlib import Path

WORLD = Path(__file__).resolve().parent.parent / "public" / "content" / "world"
SOLID = set("WSRN")


def derive(tiles: dict, entities: list) -> list[str]:
    ox, oy = tiles["origin"]["x"], tiles["origin"]["y"]
    blocked = {(e["x"] + fx, e["y"] + fy) for e in entities for fx, fy in e.get("footprint") or []}
    rows = [
        "".join("." if code in SOLID or (x + ox, y + oy) in blocked else "#" for x, code in enumerate(row))
        for y, row in enumerate(tiles["rows"])
    ]
    return rows[::-1]  # tiles start in the south, the walkable grid in the north


def main() -> None:
    read = lambda name: json.loads((WORLD / name).read_text())
    world = read("walkable.json")
    rows = derive(read("tiles.json"), read("entities.json"))
    changed = sum(a != b for p, q in zip(world["walkableRows"], rows) for a, b in zip(p, q))
    world["walkableRows"] = rows
    (WORLD / "walkable.json").write_text(json.dumps(world, indent=2) + "\n")
    print(f"walkable.json: {changed} tiles changed")


if __name__ == "__main__":
    main()
