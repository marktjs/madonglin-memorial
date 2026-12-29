# 東林館 seal, white on red. Glyphs: Wikimedia Commons "<字>-seal.svg" (small seal script, public domain), in glyphs/.
import re, pathlib, xml.etree.ElementTree as E
here = pathlib.Path(__file__).parent

def bbox(d):
    tok = re.findall(r'[A-Za-z]|-?(?:\d*\.\d+|\d+)(?:e-?\d+)?', d)
    i = 0; cmd = None; x = y = sx = sy = 0; xs = []; ys = []
    size = dict(m=2, l=2, h=1, v=1, c=6, s=4, q=4, t=2, a=7)
    while i < len(tok):
        if tok[i].isalpha():
            cmd = tok[i]; i += 1
            if cmd in 'zZ': x, y = sx, sy; continue
        k = cmd.lower(); n = [float(t) for t in tok[i:i+size[k]]]; i += size[k]
        ox, oy = (x, y) if cmd.islower() else (0, 0)
        if k == 'h': x = ox + n[0]
        elif k == 'v': y = oy + n[0]
        else:
            pts = [(ox+n[j], oy+n[j+1]) for j in range(5 if k == 'a' else 0, len(n), 2)]
            for px, py in pts: xs.append(px); ys.append(py)
            x, y = pts[-1]
        xs.append(x); ys.append(y)
        if k == 'm': sx, sy = x, y; cmd = 'l' if cmd == 'm' else 'L'
    return min(xs), min(ys), max(xs), max(ys)

def glyph(char, x, y, w, h):
    d = next(e for e in E.parse(here/'glyphs'/f'{char}-seal.svg').getroot().iter() if e.tag.endswith('path')).get('d')
    a, b, c, e = bbox(d)
    return (f'<path transform="translate({x} {y}) scale({w/(c-a):.4f} {h/(e-b):.4f}) translate({-a:.2f} {-b:.2f})" '
            f'd="{d}" vector-effect="non-scaling-stroke"/>')

RED, PAPER = '#a4302a', '#fbf7ee'
body = glyph('東', 322, 76, 200, 212) + glyph('林', 318, 318, 208, 206) + glyph('館', 80, 76, 196, 448)
(here/'donglinguan-baiwen-v3.svg').write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
<title>東林館</title>
<defs><filter id="stone" x="-5%" y="-5%" width="110%" height="110%">
<feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="7" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="11" result="s"/>
<feColorMatrix in="s" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -14 0 0 0 11.1" result="m"/>
<feComposite in="d" in2="m" operator="in"/></filter></defs>
<rect width="600" height="600" fill="{PAPER}"/>
<g filter="url(#stone)">
<rect x="10" y="10" width="580" height="580" rx="22" fill="{RED}"/>
<rect x="30" y="30" width="540" height="540" rx="10" fill="none" stroke="{PAPER}" stroke-width="7"/>
<g fill="{PAPER}" stroke="{PAPER}" stroke-width="7" stroke-linejoin="round">{body}</g>
</g></svg>''')
