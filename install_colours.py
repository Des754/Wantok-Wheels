import os

CSS = 'src/app/(frontend)/globals.css'
LAYOUT = 'src/app/(frontend)/layout.tsx'
HOME = 'src/app/(frontend)/page.tsx'
MARK = '/* ---- Wantok Wheels brand ---- */'

def rd(p):
    return open(p, newline='').read().replace('\r', '')

if not os.path.isdir('node_modules/@fontsource/chakra-petch'):
    print('STOP: the font package is not installed yet.')
    print('Run this first:  npm install @fontsource/chakra-petch')
    raise SystemExit(1)

css = rd(CSS)
lay = rd(LAYOUT)

IMPORT_OLD = "import './globals.css'\n"
IMPORT_NEW = (
    "import './globals.css'\n"
    "import '@fontsource/chakra-petch/600.css'\n"
    "import '@fontsource/chakra-petch/700.css'\n"
)
if "@fontsource/chakra-petch" not in lay and lay.count(IMPORT_OLD) != 1:
    print('NOT FOUND: ' + IMPORT_OLD.strip() + ' in ' + LAYOUT)
    raise SystemExit(1)

BRAND = MARK + """
:root {
  --brand-navy: oklch(27.7% 0.084 253deg);
  --brand-orange: oklch(76.8% 0.171 65deg);
  --heading: var(--brand-navy);
  --primary: var(--brand-navy);
  --primary-foreground: oklch(99% 0 0deg);
  --accent: oklch(95.5% 0.05 75deg);
  --accent-foreground: var(--brand-navy);
  --ring: var(--brand-orange);
  --sidebar-primary: var(--brand-navy);
}

[data-theme='dark'] {
  --heading: oklch(98.5% 0 0deg);
  --primary: var(--brand-orange);
  --primary-foreground: oklch(20% 0.06 255deg);
  --ring: var(--brand-orange);
  --sidebar-primary: var(--brand-orange);
}

@theme inline {
  --color-brand-navy: var(--brand-navy);
  --color-brand-orange: var(--brand-orange);
}

@theme {
  --font-heading: 'Chakra Petch', var(--font-geist-sans), sans-serif;
}

@layer base {
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-family: var(--font-heading);
    font-weight: 700;
    color: var(--heading);
    letter-spacing: 0.01em;
  }
}

footer {
  border-top: 4px solid var(--brand-orange);
}
"""

if MARK not in css:
    open(CSS, 'w', newline='\n').write(css.rstrip('\n') + '\n\n' + BRAND)
    print('updated', CSS)
else:
    print('colours already in', CSS)

if "@fontsource/chakra-petch" not in lay:
    open(LAYOUT, 'w', newline='\n').write(lay.replace(IMPORT_OLD, IMPORT_NEW))
    print('updated', LAYOUT)
else:
    print('fonts already in', LAYOUT)

# Homepage banner: keep the headline white on the navy banner, and use the exact logo colours
if os.path.exists(HOME):
    h = rd(HOME)
    n = h
    H1_OLD = '<h1 className="text-4xl md:text-5xl font-bold leading-tight">'
    H1_NEW = '<h1 className="text-4xl md:text-5xl font-bold leading-tight text-white">'
    if H1_OLD in n:
        n = n.replace(H1_OLD, H1_NEW)
    elif H1_NEW not in n:
        print('WARNING: homepage headline not found. It may show dark on the navy banner.')
    n = n.replace('#0b2a5b', '#012850').replace('#f7941d', '#fc9905')
    if n != h:
        open(HOME, 'w', newline='\n').write(n)
        print('updated', HOME)
print('done')