"""Make the grey toolbar icons (extension/icons/icon{16,32}-off.png) from the colour ones.

The toolbar shows them where the extension does nothing: not on a DEGIRO tab and the background check off.
Run again after changing the colour icons:  python3 scripts/grey-icons.py
"""
from pathlib import Path

from PIL import Image

ICONS = Path(__file__).resolve().parent.parent / 'extension' / 'icons'
BG_GREY = 138  # the blue background's grey: light enough to read on a dark toolbar, white stays white


def grey(src: Path, dst: Path) -> None:
    im = Image.open(src).convert('RGBA')
    lum = im.convert('L')
    # the darkest opaque pixel is the background; stretch [bg .. 255] to [BG_GREY .. 255]
    alpha = im.getchannel('A')
    w, h = im.size
    bg = min(lum.getpixel((x, y)) for x in range(w) for y in range(h) if alpha.getpixel((x, y)) > 200)
    span = max(255 - bg, 1)
    lum = lum.point(lambda l: round(BG_GREY + (max(l, bg) - bg) * (255 - BG_GREY) / span))
    Image.merge('RGBA', (lum, lum, lum, alpha)).save(dst, optimize=True)


for size in (16, 32):
    grey(ICONS / f'icon{size}.png', ICONS / f'icon{size}-off.png')
