"""Adds 2D copy to the tall (9:16) render: headline on top, feature chips and promise line at the bottom."""
import sys
from PIL import Image, ImageDraw, ImageFont
HERE = '/tmp/claude-0/s/036519403307/scratchpad/blend/'
INK, ORANGE, CREAM = (11, 59, 92), (217, 114, 42), (253, 251, 242)

def font(size, weight='SemiBold'):
    f = ImageFont.truetype(HERE + 'fonts/Fredoka.ttf', size)
    try: f.set_variation_by_name(weight)
    except Exception: pass
    return f
hand = lambda size: ImageFont.truetype(HERE + 'fonts/PatrickHandSC.ttf', size)

im = Image.open(HERE + 'out/tall.png').convert('RGB'); W, H = im.size; d = ImageDraw.Draw(im)
def center(y, txt, f, fill):
    w = d.textlength(txt, font=f); d.text(((W - w) / 2, y), txt, font=f, fill=fill)
center(330, 'Aplikasi belajar', font(68), INK)
center(415, 'untuk anak 1–5 tahun', font(68), ORANGE)

chips = [('Coding', (61, 123, 247)), ('Buku Cerita', (232, 180, 67)), ('Tubuhku', (242, 102, 139)), ('Mewarnai', (19, 163, 142))]
f = font(44); y0 = H - 470; pad, gap = 34, 22
rows = [chips[:2], chips[2:]]
for r, row in enumerate(rows):
    ws = [d.textlength(t, font=f) + pad * 2 for t, _ in row]; x = (W - sum(ws) - gap * (len(row) - 1)) / 2; y = y0 + r * 110
    for (t, c), w in zip(row, ws):
        d.rounded_rectangle((x, y + 6, x + w, y + 92), 46, fill=INK)
        d.rounded_rectangle((x, y, x + w, y + 86), 43, fill=c, outline=INK, width=4)
        d.text((x + pad, y + 14), t, font=f, fill=(255, 255, 255)); x += w + gap
center(H - 210, 'Bisa dipakai tanpa internet  •  Tanpa iklan', font(38, 'Medium'), INK)
center(H - 150, 'Ada pembuat worksheet untuk orang tua', font(38, 'Medium'), INK)
im.save(HERE + 'out/story.png'); print('ok', im.size)
