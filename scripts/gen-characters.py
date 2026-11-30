#!/usr/bin/env python3
"""Mengubah assets/characters/*.svg menjadi data berlapis src/shared/art-kit/characters/data.ts.

Sumber kebenaran: SVG di assets/characters/. Jangan edit data.ts dengan tangan; ubah SVG atau LAYERS di bawah lalu jalankan:
    python3 scripts/gen-characters.py
Lapisan (indeks path dalam file SVG, mulai 0):
    shadow  = path 0 (bayangan lantai, tidak ikut bergerak)
    head    = rentang [awal, akhir] (ikut mengangguk)
    eyes    = indeks path mata (ikut berkedip)
    face    = path wajah (untuk titik putar kepala)
"""
import json, math, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets' / 'characters'
OUT = ROOT / 'src' / 'shared' / 'art-kit' / 'characters' / 'data.ts'

LAYERS = {
    'father':      dict(head=(22, 35), eyes=[29, 30], face=25),
    'mother':      dict(head=(14, 25), eyes=[20, 21], face=17),
    'grandfather': dict(head=(24, 43), eyes=[33, 34], face=26),
    'grandmother': dict(head=(18, 37), eyes=[28, 29], face=21),
    'uncle':       dict(head=(25, 38), eyes=[32, 33], face=28),
    'aunt':        dict(head=(15, 30), eyes=[22, 23], face=18),
    'boy':         dict(head=(24, 35), eyes=[30, 31], face=26),
    'girl':        dict(head=(22, 41), eyes=[30, 31], face=26),
    'baby':        dict(head=(8, 21), eyes=[13, 14], face=8),
    'soccer-ball': {}, 'basketball': {}, 'doll': {}, 'toy-car': {},
}

# Potongan anggota badan untuk Actor (tokoh berpose): indeks path dan sendi. Sudut "nat" = arah alami potongan dari sendi (derajat dari arah bawah, positif ke kiri layar).
RIG = {
    'boy': dict(legL=[7, 1, 2, 3], legR=[8, 4, 5, 6], hips=[9], torso=[12, 13, 14, 15], arm=[11, 19, 20, 21]),
}

def bbox(d):
    toks = re.findall(r'[MLCZHVmlczhv]|-?\d*\.?\d+', d)
    xs, ys, cmd, buf = [], [], 'M', []
    for t in toks:
        if t.isalpha():
            cmd = t
            continue
        v = float(t)
        if cmd == 'H': xs.append(v)
        elif cmd == 'V': ys.append(v)
        else: buf.append(v)
    xs += buf[0::2]; ys += buf[1::2]
    return min(xs), min(ys), max(xs), max(ys)

def rnd(d):
    """Bulatkan angka ke 1 desimal supaya berkas kecil (selisih <0,05 px, tak terlihat)."""
    def f(m):
        v = round(float(m.group(0)), 1)
        return str(int(v)) if v == int(v) else str(v)
    return re.sub(r'-?\d+\.\d+', f, d)

def attr(a, name):
    m = re.search(r'(?:^|\s)%s="([^"]*)"' % re.escape(name), a)
    return m.group(1) if m else None

def parse(svg):
    w, h = [float(v) for v in re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', svg).groups()]
    masks, clips, paths = {}, [], []
    for m in re.finditer(r'<mask id="([^"]+)"[^>]*>\s*<path d="([^"]+)"', svg):
        masks[m.group(1)] = m.group(2)
    body = re.sub(r'<mask.*?</mask>', '', svg, flags=re.S)
    stack = [{}]
    for t in re.finditer(r'<(/?)(g|path)\b([^>]*?)(/?)>', body):
        close, tag, a, selfc = t.groups()
        if tag == 'g':
            if close:
                stack.pop()
            else:
                ctx = dict(stack[-1])
                mk = attr(a, 'mask')
                if mk:
                    mid = re.search(r'#([^)]+)', mk).group(1)
                    d = masks[mid]
                    if d not in clips: clips.append(d)
                    ctx['clip'] = clips.index(d)
                if attr(a, 'opacity'): ctx['opacity'] = float(attr(a, 'opacity'))
                stack.append(ctx)
            continue
        p = {'d': rnd(attr(a, 'd'))}
        for src, key, cast in [('fill', 'fill', str), ('stroke', 'stroke', str), ('stroke-width', 'sw', float),
                               ('stroke-linecap', 'cap', str), ('stroke-linejoin', 'join', str),
                               ('stroke-miterlimit', 'miter', float), ('opacity', 'opacity', float)]:
            v = attr(a, src)
            if v is not None: p[key] = cast(v)
        if attr(a, 'fill-rule') == 'evenodd': p['evenodd'] = True
        if p.get('fill') == 'white': p['fill'] = '#FFFFFF'
        for k, v in stack[-1].items(): p.setdefault(k, v)
        paths.append(p)
    return w, h, clips, paths

out = {}
for name, lay in LAYERS.items():
    w, h, clips, paths = parse((SRC / f'{name}.svg').read_text())
    sb = bbox(paths[0]['d'])
    cx, bottom = (sb[0] + sb[2]) / 2, (sb[1] + sb[3]) / 2
    boxes = [bbox(p['d']) for p in paths[1:]]
    top = min(b[1] for b in boxes)
    left, right = min(b[0] for b in boxes), max(b[2] for b in boxes)
    d = dict(w=w, h=h, cx=round(cx, 1), bottom=round(bottom, 1), top=round(top, 1), left=round(left, 1), right=round(right, 1), clips=clips, paths=paths)
    if lay:
        fb = bbox(paths[lay['face']]['d'])
        d.update(head=list(lay['head']), eyes=lay['eyes'], pivot=[round((fb[0] + fb[2]) / 2, 1), round(fb[3] - 8, 1)])
    if name in RIG:
        rig = {}
        def box(ix):
            bs = [bbox(paths[i]['d']) for i in ix]
            return min(b[0] for b in bs), min(b[1] for b in bs), max(b[2] for b in bs), max(b[3] for b in bs)
        for part, ix in RIG[name].items():
            b0 = bbox(paths[ix[0]]['d'])
            ent = dict(idx=ix)
            if part.startswith('leg'):
                pv = ((b0[0] + b0[2]) / 2, b0[1] + 6)
                end = box(ix[1:])
            elif part == 'arm':
                sl = bbox(paths[ix[1]]['d'])
                pv = (sl[2] - 9, sl[1] + 9)
                end = bbox(paths[ix[0]]['d'])
            else:
                pv = None
            if pv:
                ex, ey = (end[0] + end[2]) / 2, (end[1] + end[3]) / 2
                ent['pivot'] = [round(pv[0], 1), round(pv[1], 1)]
                ent['nat'] = round(math.degrees(math.atan2(pv[0] - ex, ey - pv[1])), 1)
                ent['len'] = round(math.hypot(ex - pv[0], ey - pv[1]), 1)
            ent['box'] = [round(v, 1) for v in box(ix)]
            rig[part] = ent
        d['rig'] = rig
    out[name] = d

hdr = '''// DIBUAT oleh scripts/gen-characters.py dari assets/characters/*.svg. Jangan diedit dengan tangan.
import type { CharDef } from './types'

'''
body = 'export const CHARACTERS = ' + json.dumps(out, separators=(',', ':')) + ' as unknown as Record<string, CharDef>\n'
OUT.write_text(hdr + body)
print('ditulis', OUT.relative_to(ROOT), len(body) // 1024, 'KB', ', '.join(f"{k}:{v['top']}-{v['bottom']}" for k, v in out.items()))
