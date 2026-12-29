import pathlib
P = []
# 東
P += ['M346 70 V103 H518 V70', 'M432 62 V278', 'M346 140 H518 V214 H346 Z', 'M346 177 H518', 'M346 278 V248 H518 V278']
# 林
for x in (378, 486):
    P += [f'M{x} 326 V540', f'M{x-37} 330 V390 H{x+37} V330', f'M{x-37} 540 V434 H{x+37} V540']
# 館: 食
P += ['M62 128 V108 L106 68 L150 108 V128', 'M90 146 H122', 'M106 146 V182', 'M70 182 H144 V340 H70 Z', 'M70 261 H144',
      'M106 340 V438 H148 V540', 'M106 396 H70 V540']
# 館: 官
P += ['M243 62 V104', 'M184 344 V106 H302 V344', 'M216 154 H266', 'M216 154 V540',
      'M216 204 H264 V298 H216', 'M216 372 H296', 'M216 418 H278 V498 H216']
body = ''.join(f'<path d="{d}"/>' for d in P)
RED, PAPER = '#a4302a', '#fbf7ee'
pathlib.Path(__file__).with_name('donglinguan-baiwen-v4.svg').write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
<title>東林館</title>
<defs><filter id="stone" x="-5%" y="-5%" width="110%" height="110%">
<feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="7" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="11" result="s"/>
<feColorMatrix in="s" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -14 0 0 0 11.6" result="m"/>
<feComposite in="d" in2="m" operator="in"/></filter></defs>
<rect width="600" height="600" fill="{PAPER}"/>
<g filter="url(#stone)">
<rect x="10" y="10" width="580" height="580" rx="10" fill="{RED}"/>
<g fill="none" stroke="{PAPER}" stroke-width="25" stroke-linecap="square" stroke-linejoin="miter">{body}</g>
</g></svg>''')
