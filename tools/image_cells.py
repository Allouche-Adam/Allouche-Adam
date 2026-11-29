# Picture -> ASCII cells (one character + one color per cell), saved as JSON for the scenes.
# Node has no image decoder here, so this step runs once in Python (Pillow) and the
# build only reads the JSON.
#   python tools/image_cells.py <src image> <out.json> <cols> <rows> [gain] [x1 y1 x2 y2 crop]
# gain > 1 lifts dark pictures (characters are thin, so mid-tones vanish otherwise).
import json, sys
from PIL import Image

RAMP = " .:-=+*#%@"

src, out, cols, rows = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
gain = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0
im = Image.open(src).convert("RGB")
if len(sys.argv) > 6: im = im.crop(tuple(int(v) for v in sys.argv[6:10]))
im = im.resize((cols, rows), Image.LANCZOS)

lines = []
for y in range(rows):
    row = []
    for x in range(cols):
        r, g, b = im.getpixel((x, y))
        v = max(r, g, b) / 255          # brightest channel, so a saturated red still counts as light
        if v < 0.09: row.append(None); continue   # near-black stays empty sky
        v2 = min(1, v ** (1 / gain))     # gain lifts the mid-tones for the character choice
        ch = RAMP[max(1, round(v2 * (len(RAMP) - 1)))]
        k = 1.25 * v2 / v                 # characters are thin: brighten so the color still reads
        q = lambda c: min(255, int(c * k) // 12 * 12)   # fewer distinct colors = smaller SVG
        row.append([ch, "#%02X%02X%02X" % (q(r), q(g), q(b))])
    lines.append(row)
json.dump({"cols": cols, "rows": rows, "lines": lines}, open(out, "w"), separators=(",", ":"))
print(f"{out}: {cols}x{rows}")
