#!/usr/bin/env python3
"""
Pack two-tier lossless WebP sprite atlases for Real Touhou University:
  - public/content/world/spawn_atlas.webp/.json  (Tier 1: all 29 Touhou characters + spawn-area props)
  - public/content/world/touhou_atlas.webp/.json (Tier 2: all 16 Touhou buildings + remaining props)

Uses a simple deterministic shelf packer with 2px padding to prevent UV bleed.
"""

import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SPRITES = ROOT / "public" / "content" / "sprites"
WORLD = ROOT / "public" / "content" / "world"

PAD = 2


def pack_atlas(entries: list[tuple[str, Path]], out_stem: Path, max_w: int = 1024) -> None:
    items: list[tuple[str, Image.Image]] = []
    for key, path in entries:
        im = Image.open(path).convert("RGBA")
        items.append((key, im))

    # Sort tallest-first for compact shelf packing
    items.sort(key=lambda kv: (-kv[1].height, -kv[1].width, kv[0]))

    x, y, row_h = PAD, PAD, 0
    placements: list[tuple[str, Image.Image, int, int]] = []
    used_w = PAD
    for key, im in items:
        w, h = im.size
        if x + w + PAD > max_w and x > PAD:
            x = PAD
            y += row_h + PAD
            row_h = 0
        placements.append((key, im, x, y))
        x += w + PAD
        used_w = max(used_w, x)
        row_h = max(row_h, h)

    total_w = min(max_w, used_w)
    total_h = y + row_h + PAD
    canvas = Image.new("RGBA", (total_w, total_h), (0, 0, 0, 0))
    frames: dict[str, list[int]] = {}
    for key, im, px, py in placements:
        canvas.paste(im, (px, py))
        frames[key] = [px, py, im.width, im.height]

    webp_path = out_stem.with_suffix(".webp")
    json_path = out_stem.with_suffix(".json")
    canvas.save(webp_path, format="WEBP", lossless=True, quality=100, method=6)
    json_path.write_text(json.dumps(frames, indent=2) + "\n")
    print(f"Packed {webp_path.name}: {total_w}x{total_h} ({len(frames)} sprites, {webp_path.stat().st_size // 1024} KB)")


def main() -> None:
    spawn_entries: list[tuple[str, Path]] = []
    for p in sorted((SPRITES / "characters").glob("*.png")):
        spawn_entries.append((f"characters/{p.name}", p))
    # Include common spawn-area props in Tier-1 atlas for instant bridge reveal
    for pname in ("torii_gate.png", "sakura_tree.png", "donation_box.png", "shrine_water_basin.png", "ema_wish_rack.png", "paper_lantern_post.png", "stone_lantern.png", "wooden_bench.png", "lotus_boat.png"):
        p = SPRITES / "touhou" / "props" / pname
        if p.exists():
            spawn_entries.append((f"touhou/props/{p.name}", p))

    world_entries: list[tuple[str, Path]] = []
    for p in sorted((SPRITES / "touhou").glob("*.png")):
        world_entries.append((f"touhou/{p.name}", p))
    for p in sorted((SPRITES / "touhou" / "props").glob("*.png")):
        key = f"touhou/props/{p.name}"
        if not any(k == key for k, _ in spawn_entries):
            world_entries.append((key, p))

    pack_atlas(spawn_entries, WORLD / "spawn_atlas", max_w=1200)
    pack_atlas(world_entries, WORLD / "touhou_atlas", max_w=1024)


if __name__ == "__main__":
    main()
