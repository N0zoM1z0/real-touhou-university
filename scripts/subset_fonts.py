#!/usr/bin/env python3
"""Cut Shippori Mincho (SIL OFL 1.1) down to the characters the game shows.

Usage: python3 scripts/subset_fonts.py <folder with ShipporiMincho-Regular.ttf and ShipporiMincho-SemiBold.ttf>
Needs fonttools and brotli. Run it when tests/ui.test.ts reports a kanji that is missing from the subset.
The originals are at https://github.com/fontdasu/ShipporiMincho
"""
import re
import sys
from pathlib import Path

from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/content/fonts"
CJK = re.compile(r"[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]")
LATIN = "".join(map(chr, range(0x20, 0x7F))) + "àâçéèêëîïôöùûüñōūŌŪ·•…—–‘’“”×→←▶♪✕✓°№"


def main(src: Path) -> None:
    text = [p.read_text() for p in (ROOT / "src").rglob("*.ts")]
    text += [(ROOT / "public/index.html").read_text()]
    text += [p.read_text() for p in (ROOT / "public/content").rglob("*.json")]
    cjk = "".join(sorted(set(CJK.findall("".join(text)))))
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "charset.txt").write_text(cjk + "\n")
    for name, weight, chars in (("Regular", 400, LATIN), ("SemiBold", 600, LATIN + cjk)):
        font = subset.load_font(str(src / f"ShipporiMincho-{name}.ttf"), subset.Options())
        opt = subset.Options(flavor="woff2", hinting=False, desubroutinize=True, layout_features=["kern", "liga", "palt"])
        cut = subset.Subsetter(opt)
        cut.populate(text=chars)
        cut.subset(font)
        path = OUT / f"shippori-{weight}.woff2"
        subset.save_font(font, str(path), opt)
        print(path.name, path.stat().st_size, "bytes,", len(chars), "characters")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
