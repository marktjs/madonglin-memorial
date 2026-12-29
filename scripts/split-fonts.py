"""Split each Noto Serif SC slice into characters the built site uses and the rest.

Run after `npm run build`:  python scripts/split-fonts.py <folder with original slices>
Needs fonttools and brotli. Pages then fetch only the small "used" files; characters
added later still load from the "rest" files until this script is run again.
"""
import glob, html, os, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont

SRC, OUT, CSS = sys.argv[1], 'src/fonts', 'src/styles/fonts.css'
used = set()
for f in glob.glob('dist/**/*.html', recursive=True):
    t = re.sub(r'<(script|style).*?</\1>', '', open(f, encoding='utf8').read(), flags=re.S)
    used |= {ord(c) for c in html.unescape(t)}

def ranges(cps):
    out, cps = [], sorted(cps)
    for c in cps:
        if out and c == out[-1][1] + 1: out[-1][1] = c
        else: out.append([c, c])
    return ', '.join(f'U+{a:X}' if a == b else f'U+{a:X}-{b:X}' for a, b in out)

def cut(path, cps, dest):
    opt = subset.Options(); opt.flavor = 'woff2'; opt.layout_features = ['*']; opt.notdef_outline = True
    font = TTFont(path); s = subset.Subsetter(opt); s.populate(unicodes=cps); s.subset(font)
    subset.save_font(font, dest, opt)

css = open(CSS, encoding='utf8').read()
others = [b for b in re.findall(r'@font-face \{.*?\n\}', css, re.S) if 'Noto Serif SC' not in b]
faces = []
for f in glob.glob(f'{OUT}/noto-serif-sc-*.woff2'): os.remove(f)
for path in sorted(glob.glob(f'{SRC}/noto-serif-sc-*.woff2')):
    cmap = set(TTFont(path).getBestCmap())
    name = os.path.basename(path)[:-6]
    # Characters below U+0100 recur in several slices; only the Latin slice supplies them.
    if '-latin-wght' not in name: cmap = {c for c in cmap if c > 0xFF}
    for tag, cps in (('used', cmap & used), ('rest', cmap - used)):
        if not cps: continue
        cut(path, cps, f'{OUT}/{name}-{tag}.woff2')
        faces.append("@font-face {\n  font-family: 'Noto Serif SC Variable';\n  font-style: normal;\n  font-display: swap;\n  font-weight: 200 900;\n"
                     f"  src: url('../fonts/{name}-{tag}.woff2') format('woff2');\n  unicode-range: {ranges(cps)};\n}}")
head = css[:css.index('@font-face')]
open(CSS, 'w', encoding='utf8').write(head + '\n\n'.join(faces + others) + '\n')
print(len(used), 'characters in use;', len(faces), 'files')
