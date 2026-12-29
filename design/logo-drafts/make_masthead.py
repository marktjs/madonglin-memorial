"""Outline 马东林纪念史料馆 from a font file: make_masthead.py font out.svg [stroke] [gap]"""
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
TEXT = '马东林纪念史料馆'
src, out = sys.argv[1:3]; stroke = float(sys.argv[3]) if len(sys.argv) > 3 else 0; gap = float(sys.argv[4]) if len(sys.argv) > 4 else 0
f = TTFont(src); gs = f.getGlyphSet(); cm = f.getBestCmap(); k = 1000 / f['head'].unitsPerEm
x = 0; ds = []; box = None
for c in TEXT:
    g = gs[cm[ord(c)]]; t = (k, 0, 0, -k, x, 0)
    p = SVGPathPen(gs, ntos=lambda v: str(round(v))); g.draw(TransformPen(p, t)); ds.append(p.getCommands())
    b = BoundsPen(gs); g.draw(TransformPen(b, t)); b = b.bounds
    box = b if box is None else (min(box[0], b[0]), min(box[1], b[1]), max(box[2], b[2]), max(box[3], b[3]))
    x += g.width * k + gap
m = stroke / 2; vb = [round(v) for v in (box[0]-m, box[1]-m, box[2]-box[0]+stroke, box[3]-box[1]+stroke)]
s = f' stroke="#1d1b18" stroke-width="{stroke:g}" stroke-linejoin="round"' if stroke else ''
open(out, 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(map(str, vb))}"><title>{TEXT}</title><path fill="#1d1b18"{s} d="{"".join(ds)}"/></svg>\n')
print(out, vb, len(''.join(ds)))
