# Draft seal logo 東林館: hand-drawn small-seal strokes (not from a font).
P = []
# 東 (right column, top)
P += ['M425 68 V288', 'M360 74 C360 112 390 124 425 124 C460 124 490 112 490 74',
      'M356 158 Q356 144 370 144 H480 Q494 144 494 158 V212 Q494 226 480 226 H370 Q356 226 356 212 Z', 'M356 185 H494',
      'M344 288 C344 254 380 244 425 244 C470 244 506 254 506 288']
# 林 (right column, bottom)
for x in (371, 479):
    P += [f'M{x} 320 V536', f'M{x-38} 326 C{x-38} 378 {x-20} 396 {x} 396 C{x+20} 396 {x+38} 378 {x+38} 326',
          f'M{x-38} 536 C{x-38} 474 {x-20} 450 {x} 450 C{x+20} 450 {x+38} 474 {x+38} 536']
# 館 = 食
P += ['M119 68 C106 102 90 126 68 148', 'M119 68 C132 102 148 126 170 148', 'M94 146 H144',
      'M119 180 L84 214 V306 H154 V214 Z', 'M84 260 H154',
      'M84 306 V494 Q84 532 120 532 H166', 'M160 362 C142 396 112 412 84 416']
# 館 = 官
P += ['M240 68 V104', 'M188 204 V146 C188 116 210 104 240 104 C270 104 292 116 292 146 V204',
      'M208 196 V536', 'M208 236 H250 C292 236 292 340 250 340 H208', 'M208 374 H250 C296 374 296 508 250 508 H208']
RED = '#a4302a'
def svg(white_on_red):
    bg = RED if white_on_red else '#fbf7ee'
    ink = '#fbf7ee' if white_on_red else RED
    frame = (f'<rect x="30" y="30" width="540" height="540" rx="10" fill="none" stroke="{ink}" stroke-width="7"/>'
             if white_on_red else
             f'<rect x="20" y="20" width="560" height="560" rx="18" fill="none" stroke="{ink}" stroke-width="22"/>')
    strokes = ''.join(f'<path d="{d}"/>' for d in P)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
<title>東林館</title>
<defs><filter id="stone" x="-5%" y="-5%" width="110%" height="110%">
<feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="7" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.22" numOctaves="2" seed="11" result="s"/>
<feColorMatrix in="s" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -9 0 0 0 6.9" result="m"/>
<feComposite in="d" in2="m" operator="in"/></filter></defs>
<rect width="600" height="600" fill="#fbf7ee"/>
<g filter="url(#stone)">
<rect x="10" y="10" width="580" height="580" rx="22" fill="{bg}"/>{frame}
<g transform="translate(30 30) scale(0.9)" fill="none" stroke="{ink}" stroke-width="{24 if white_on_red else 21}" stroke-linecap="round" stroke-linejoin="round">{strokes}</g>
</g></svg>'''
import pathlib
here = pathlib.Path(__file__).parent
(here/'donglinguan-baiwen.svg').write_text(svg(True))
(here/'donglinguan-zhuwen.svg').write_text(svg(False))
