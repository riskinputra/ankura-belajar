#!/usr/bin/env python3
"""Buat ulang aset merek: brand/*.svg, src/shared/brand/brandAssets.ts, dan ikon di index.html.

Satu sumber kebenaran untuk bentuk logo ada di berkas ini. Teks diubah menjadi path
supaya tampil sama di GitHub, README, dan layar tanpa font terpasang.

Pakai (perlu fonttools; brotli hanya jika memakai .woff2):
  python3 scripts/gen-brand.py --font path/lexend-latin-700-normal.woff \
      --font-mid path/lexend-latin-500-normal.woff
Ganti nama merek:
  python3 scripts/gen-brand.py --name Pradipa --font ... --font-mid ...
"""
import argparse, base64, json, re, urllib.parse
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = Path(__file__).resolve().parent.parent
INK, CREAM, SUN, TEAL, LEAF2 = '#1B2A4E', '#FFF3D6', '#FFC83D', '#1FA38A', '#35C2A5'

# Bentuk tanda (kotak 128 x 128): buku terbuka dengan tunas.
MARK = {
    'pageL': 'M64 101C52 93 36 91 21 95V62C36 58 52 60 64 69Z',
    'pageR': 'M64 101C76 93 92 91 107 95V62C92 58 76 60 64 69Z',
    'stem': 'M64 69V47',
    'leafL': 'M64 50C52 50 40 42 38 27C52 26 62 34 64 50Z',
    'leafR': 'M64 46C75 46 87 38 90 24C76 23 66 31 64 46Z',
}
# Ikon kecil (kotak 64 x 64): hanya tunas, agar terbaca di 16 px.
FAV = {
    'stem': 'M32 51V30',
    'leafL': 'M32 36C22 36 14 30 13 18C24 17 31 24 32 36Z',
    'leafR': 'M32 31C42 31 50 25 52 13C41 12 33 19 32 31Z',
    'ground': 'M20 51H44',
}


def outline(font, text, size):
    gs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font['hmtx']
    s = size / font['head'].unitsPerEm
    x, parts = 0.0, []
    for ch in text:
        g = cmap[ord(ch)]
        pen = SVGPathPen(gs, ntos=lambda v: ('%.2f' % v).rstrip('0').rstrip('.'))
        gs[g].draw(TransformPen(pen, (s, 0, 0, -s, x, 0)))
        parts.append(pen.getCommands())
        x += hmtx[g][0] * s
    return ' '.join(p for p in parts if p), x


def mark_svg(extra=''):
    return f'''<rect width="128" height="128" rx="34" fill="{SUN}"/>
<g stroke="{INK}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
<path d="{MARK['pageL']}" fill="#fff"/>
<path d="{MARK['pageR']}" fill="#fff"/>
<path d="{MARK['stem']}" fill="none"/>
<path d="{MARK['leafL']}" fill="{TEAL}"/>
<path d="{MARK['leafR']}" fill="{LEAF2}"/>
</g>{extra}'''


def fav_svg():
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="{SUN}"/><g stroke="{INK}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"><path d="{FAV['ground']}" fill="none"/><path d="{FAV['stem']}" fill="none"/><path d="{FAV['leafL']}" fill="{TEAL}"/><path d="{FAV['leafR']}" fill="{LEAF2}"/></g></svg>'''


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--name', default='Ankura')
    ap.add_argument('--tagline', default='MEDIA BELAJAR')
    ap.add_argument('--font', required=True, help='Lexend 700 (.woff/.ttf)')
    ap.add_argument('--font-mid', required=True, help='Lexend 500 (.woff/.ttf)')
    a = ap.parse_args()

    bold, mid = TTFont(a.font), TTFont(a.font_mid)
    word_d, word_w = outline(bold, a.name, 76)
    tag_d, tag_w = outline(mid, a.tagline, 17)
    # jarak huruf tagline dilonggarkan lewat skala x agar lebar sama dengan nama
    tx = max(1.0, (word_w * 0.98) / tag_w)

    def lockup(ink):
        h = 128
        left = 150
        w = int(left + max(word_w, tag_w * tx)) + 8
        return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="{a.name}">
<title>{a.name}</title>
<g>{mark_svg()}</g>
<path transform="translate({left} 76)" d="{word_d}" fill="{ink}"/>
<path transform="translate({left} 108) scale({tx:.4f} 1)" d="{tag_d}" fill="{ink}" opacity=".78"/>
</svg>
'''

    (ROOT / 'brand').mkdir(exist_ok=True)
    (ROOT / 'brand/logo-mark.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="{a.name}"><title>{a.name}</title>{mark_svg()}</svg>\n')
    (ROOT / 'brand/favicon.svg').write_text(fav_svg() + '\n')
    (ROOT / 'brand/logo.svg').write_text(lockup(INK))
    (ROOT / 'brand/logo-dark.svg').write_text(lockup(CREAM))

    assets = {
        'name': a.name,
        'tagline': a.tagline.capitalize(),
        'mark': MARK,
        'colors': {'ink': INK, 'cream': CREAM, 'sun': SUN, 'teal': TEAL, 'leaf2': LEAF2},
        'wordmark': {'d': word_d, 'w': round(word_w, 1), 'h': 76},
    }
    (ROOT / 'src/shared/brand/brandAssets.ts').write_text(
        '// Dibuat oleh scripts/gen-brand.py. Jangan diedit tangan.\n'
        f'export const BRAND = {json.dumps(assets, indent=2, ensure_ascii=False)} as const\n'
    )

    fav = fav_svg()
    uri = 'data:image/svg+xml,' + urllib.parse.quote(fav, safe="/:=,;'()- ").replace(' ', '%20').replace("'", '%27')
    idx = ROOT / 'index.html'
    html = idx.read_text()
    link = f'<link rel="icon" type="image/svg+xml" href="{uri}">'
    html = re.sub(r'<link rel="icon"[^>]*>\n?', '', html)
    html = re.sub(r'<title>.*?</title>', f'<title>{a.name} · Media belajar</title>\n{link}', html, count=1, flags=re.S)
    idx.write_text(html)
    print('ok', a.name, 'lebar nama', round(word_w), 'tagline', round(tag_w * tx))


main()
