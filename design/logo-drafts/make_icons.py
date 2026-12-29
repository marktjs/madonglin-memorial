# Clean (no texture) small-icon versions of the v4 seal, plus a one-character 東 variant, and a size sheet.
import re, pathlib
here = pathlib.Path(__file__).parent
RED, PAPER = '#a4302a', '#fbf7ee'
full = re.search(r'<g fill="none"[^>]*>(.*)</g>\n</g></svg>', (here/'donglinguan-baiwen-v4.svg').read_text(), re.S).group(1)
def seal(body, width):
    return (f'<rect x="0" y="0" width="600" height="600" rx="40" fill="{RED}"/>'
            f'<g fill="none" stroke="{PAPER}" stroke-width="{width}" stroke-linecap="square">{body}</g>')
one = ''.join(f'<path d="{d}"/>' for d in ['M140 90 V184 H460 V90', 'M300 80 V520', 'M140 262 H460 V410 H140 Z', 'M140 336 H460', 'M140 530 V478 H460 V530'])
icons = {'icon-donglinguan': seal(full, 26), 'icon-dong': seal(one, 52)}
def doc(inner, w, h, vb): return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="{vb}">{inner}</svg>'
sheet = f'<rect width="600" height="600" fill="#ffffff"/>'
for row, (name, inner) in enumerate(icons.items()):
    (here/f'{name}.svg').write_text(doc(inner, 600, 600, '0 0 600 600'))
    x, y = 20, 30 + row*260
    sheet += f'<text x="20" y="{y}" font-family="sans-serif" font-size="14">{"東林館" if row==0 else "單字 東"}</text>'
    for n in (180, 96, 64, 48, 32, 16):
        sheet += f'<svg x="{x}" y="{y+14}" width="{n}" height="{n}" viewBox="0 0 600 600">{inner}</svg>'
        sheet += f'<text x="{x}" y="{y+212}" font-family="sans-serif" font-size="12" fill="#666">{n}px</text>'
        x += n + 24
(here/'icon-preview.svg').write_text(doc(sheet, 600, 600, '0 0 600 600'))
