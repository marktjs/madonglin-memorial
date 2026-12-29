import pathlib
P = []
# 東 (left column, top)
P += ['M68 70 V103 H272 V70', 'M170 62 V278', 'M68 140 H272 V214 H68 Z', 'M68 177 H272', 'M68 278 V248 H272 V278']
# 林 (left column, bottom)
for x in (115, 225):
    P += [f'M{x} 326 V540', f'M{x-45} 330 V390 H{x+45} V330', f'M{x-45} 540 V434 H{x+45} V540']
# 馬 (right column): head with three mane strokes, then body with legs and tail hook
P += ['M344 76 H530', 'M344 76 V300 H428', 'M428 76 V300', 'M344 150 H530', 'M344 224 H530',
      'M428 300 H530 V540 H506', 'M344 372 H530', 'M344 372 V540', 'M386 372 V540', 'M428 372 V540', 'M470 372 V540']
body = ''.join(f'<path d="{d}"/>' for d in P)
RED, PAPER = '#a4302a', '#fbf7ee'
pathlib.Path(__file__).with_name('madonglin-baiwen.svg').write_text(f'''<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
<title>馬東林</title>
<defs><filter id="stone" x="-5%" y="-5%" width="110%" height="110%">
<feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="7" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="11" result="s"/>
<feColorMatrix in="s" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -14 0 0 0 11.6" result="m"/>
<feComposite in="d" in2="m" operator="in"/></filter></defs>
<rect width="600" height="600" fill="{PAPER}"/>
<g filter="url(#stone)">
<rect x="10" y="10" width="580" height="580" rx="10" fill="{RED}"/>
<g fill="none" stroke="{PAPER}" stroke-width="28" stroke-linecap="square" stroke-linejoin="miter">{body}</g>
</g></svg>''')
