"""Builds the ExpoVidya app icons (Ink Line bulb on cream) for the PWA manifest.

Run from the repo root:  python3 tools/make_pwa_icons.py
Needs rsvg-convert (librsvg). Writes PNGs into img/.
The bulb is the same drawing as logo() in index.html (viewBox 0 0 100 118).
"""
import os, subprocess, tempfile

CREAM, INK = '#FAF6EE', '#1A1C20'

def svg(size, bulb_h, thick=1.0, cy=0.47):
    # bulb drawing spans about x 12.5..87.5, y 2.5..104.8 in its own units
    s = bulb_h / 102.3                    # px per unit
    cx_u, cy_u = 50, 53.6                 # middle of the drawing
    tx, ty = size / 2 - cx_u * s, size * cy - cy_u * s
    w1, w2, w3 = 3 * thick, 2.4 * thick, 2.6 * thick
    st = f'stroke="{INK}" fill="none" stroke-linecap="round" stroke-linejoin="round"'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 {size} {size}">
<rect width="{size}" height="{size}" fill="{CREAM}"/>
<g transform="translate({tx:.3f} {ty:.3f}) scale({s:.5f})">
<path {st} stroke-width="{w1}" d="M34 76C34 71 31 68 26 63C20 57 14 50 14 38C14 18 30 4 50 4C70 4 86 18 86 38C86 50 80 57 74 63C69 68 66 71 66 76"/>
<path {st} stroke-width="{w2}" d="M40.6 36L50 57L59.4 36M50 57L50 76"/>
<rect {st} stroke-width="{w3}" x="33" y="78" width="34" height="6.5" rx="2.6"/>
<rect {st} stroke-width="{w3}" x="35.5" y="87.5" width="29" height="6" rx="2.6"/>
<rect {st} stroke-width="{w3}" x="33" y="97" width="34" height="6.5" rx="2.6"/>
</g></svg>'''

def render(name, size, bulb_ratio, thick=1.0, cy=0.47):
    with tempfile.NamedTemporaryFile('w', suffix='.svg', delete=False) as f:
        f.write(svg(size, size * bulb_ratio, thick, cy))
    subprocess.run(['rsvg-convert', '-w', str(size), '-h', str(size), '-o', os.path.join('img', name), f.name], check=True)
    os.unlink(f.name)

# "any" icons: same look as the existing icon-192/512 (bulb about 54% of the height)
for n in (48, 72, 96, 128, 144, 152, 256, 384):
    render(f'icon-{n}.png', n, 0.54, thick=1.6 if n <= 72 else 1.25 if n <= 128 else 1.0)
# maskable icons: bulb kept inside the central safe circle (Android crops to circle/squircle)
for n in (192, 512):
    render(f'icon-maskable-{n}.png', n, 0.5, cy=0.5)
# browser tab icons (thicker lines below 32 px, per the logo guidelines)
render('favicon-32.png', 32, 0.72, thick=1.9, cy=0.5)
render('favicon-16.png', 16, 0.8, thick=2.4, cy=0.5)
