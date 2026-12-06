#!/usr/bin/env python3
"""
Reusable 16-bit pixel-art sprite post-processing CLI for Boston & MIT Town (regame/).

Enforces the project's exact visual pipeline:
  1. Flood-fill remove solid white (#FFFFFF) background from outer edges
  2. Crop to tight non-transparent bounding box
  3. Dual-axis scale (min(max_w/w, max_h/h)) using NEAREST (zero anti-aliasing)
  4. MEDIANCUT RGB quantization (20-28 colors, Dither.NONE) + strict binary alpha (0 or 255)

Examples:
  python3 scripts/sprite_pipeline.py cut assets_raw/foo_raw.png public/content/sprites/boston/foo.png --max-w 216 --max-h 168
  python3 scripts/sprite_pipeline.py grid2x2 assets_raw/sheet_raw.png public/content/sprites/boston/props a.png b.png c.png d.png --max-w 56 --max-h 62
"""

import argparse
from collections import deque
from pathlib import Path
from PIL import Image


def flood_remove_white(im: Image.Image, thresh: int = 238) -> Image.Image:
    im = im.convert("RGBA")
    w, h = im.size
    px = im.load()
    visited = bytearray(w * h)
    q: deque[tuple[int, int]] = deque()

    def seed(x: int, y: int) -> None:
        if visited[y * w + x]:
            return
        r, g, b, _ = px[x, y]
        if r >= thresh and g >= thresh and b >= thresh:
            visited[y * w + x] = 1
            q.append((x, y))

    for x in range(w):
        seed(x, 0)
        seed(x, h - 1)
    for y in range(h):
        seed(0, y)
        seed(w - 1, y)

    while q:
        cx, cy = q.popleft()
        px[cx, cy] = (0, 0, 0, 0)
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h and not visited[ny * w + nx]:
                r, g, b, _ = px[nx, ny]
                if r >= thresh and g >= thresh and b >= thresh:
                    visited[ny * w + nx] = 1
                    q.append((nx, ny))
    return im


def process_image(
    im: Image.Image,
    max_w: int,
    max_h: int,
    colors: int = 26,
    thresh: int = 238,
) -> Image.Image:
    im = flood_remove_white(im, thresh=thresh)
    bbox = im.getbbox()
    if not bbox:
        raise RuntimeError("Sprite is completely transparent after background removal")
    im = im.crop(bbox)
    w, h = im.size
    scale = min(max_w / w, max_h / h)
    nw, nh = max(8, round(w * scale)), max(8, round(h * scale))
    im = im.resize((nw, nh), Image.Resampling.NEAREST)

    alpha = im.getchannel("A")
    rgb = (
        im.convert("RGB")
        .quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
        .convert("RGBA")
    )
    r_px, a_px = rgb.load(), alpha.load()
    for y in range(nh):
        for x in range(nw):
            if a_px[x, y] < 128:
                r_px[x, y] = (0, 0, 0, 0)
            else:
                r, g, b, _ = r_px[x, y]
                r_px[x, y] = (r, g, b, 255)
    return rgb


def main() -> None:
    p = argparse.ArgumentParser(description="16-bit pixel-art sprite pipeline")
    sub = p.add_subparsers(dest="cmd", required=True)

    c = sub.add_parser("cut", help="Cut and quantize a single sprite")
    c.add_argument("src", type=Path)
    c.add_argument("dst", type=Path)
    c.add_argument("--max-w", type=int, default=216)
    c.add_argument("--max-h", type=int, default=168)
    c.add_argument("--colors", type=int, default=26)
    c.add_argument("--thresh", type=int, default=238)

    g = sub.add_parser("grid2x2", help="Slice and quantize a 2x2 sprite sheet")
    g.add_argument("src", type=Path)
    g.add_argument("out_dir", type=Path)
    g.add_argument("names", nargs=4, help="4 output filenames: top-left top-right bottom-left bottom-right")
    g.add_argument("--max-w", type=int, default=56)
    g.add_argument("--max-h", type=int, default=62)
    g.add_argument("--colors", type=int, default=24)
    g.add_argument("--thresh", type=int, default=236)

    args = p.parse_args()
    if args.cmd == "cut":
        args.dst.parent.mkdir(parents=True, exist_ok=True)
        out = process_image(Image.open(args.src), args.max_w, args.max_h, args.colors, args.thresh)
        out.save(args.dst, optimize=True)
        print(f"Saved {args.dst} ({out.size[0]}x{out.size[1]})")
    elif args.cmd == "grid2x2":
        args.out_dir.mkdir(parents=True, exist_ok=True)
        sheet = Image.open(args.src)
        sw, sh = sheet.size
        mx, my = sw // 2, sh // 2
        boxes = [(0, 0, mx, my), (mx, 0, sw, my), (0, my, mx, sh), (mx, my, sw, sh)]
        for name, box in zip(args.names, boxes):
            out = process_image(sheet.crop(box), args.max_w, args.max_h, args.colors, args.thresh)
            dest = args.out_dir / name
            out.save(dest, optimize=True)
            print(f"Saved {dest} ({out.size[0]}x{out.size[1]})")


if __name__ == "__main__":
    main()
