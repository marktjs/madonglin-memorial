"""Split each Noto Serif SC slice into characters the built site uses and the rest.

Run after `npm run build`:  python scripts/split-fonts.py [folder with original slices]
Without the folder, characters that have come into use since the last run are moved out
of the "rest" files into small "added" files; the other font files stay as they are.
Needs fonttools and brotli. Pages then fetch only the small "used" files; characters
added later still load from the "rest" files until this script is run again.
"""
import glob, html, os, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont

SRC, OUT, CSS = (sys.argv[1] if len(sys.argv) > 1 else None), 'src/fonts', 'src/styles/fonts.css'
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

def face(name, cps):
    return ("@font-face {\n  font-family: 'Noto Serif SC Variable';\n  font-style: normal;\n  font-display: swap;\n  font-weight: 200 900;\n"
            f"  src: url('../fonts/{name}.woff2') format('woff2');\n  unicode-range: {ranges(cps)};\n}}")

if SRC is None:
    moved = 0
    for path in sorted(glob.glob(f'{OUT}/noto-serif-sc-*-rest.woff2')):
        name = os.path.basename(path)[:-6]
        # Browsers choose files by the ranges in the CSS, so those decide what a file supplies.
        old = next(b for b in re.findall(r'@font-face \{.*?\n\}', css, re.S) if f'/{name}.woff2' in b)
        cmap = set()
        for r in re.search(r'unicode-range: ([^;]+);', old)[1].split(', '):
            lo, _, hi = r[2:].partition('-'); cmap |= set(range(int(lo, 16), int(hi or lo, 16) + 1))
        new = cmap & used
        if not new: continue
        n = 1
        while os.path.exists(f'{OUT}/{name[:-5]}-added{n}.woff2'): n += 1
        added = f'{name[:-5]}-added{n}'
        cut(path, new, f'{OUT}/{added}.woff2')
        blocks = [face(added, new)]
        if cmap - new:
            cut(path, cmap - new, f'{path}.tmp'); os.replace(f'{path}.tmp', path); blocks.append(face(name, cmap - new))
        else: os.remove(path)
        css = css.replace(old, '\n\n'.join(blocks)); moved += len(new)
    open(CSS, 'w', encoding='utf8').write(css)
    print(moved, 'characters moved to small files')
    sys.exit()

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
