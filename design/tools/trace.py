"""Trace a multi-colour mark from a raster reference into one SVG.

Usage: python trace.py <image> <x0,y0,x1,y1> <out.svg> <name=#hex ...> [--bg #hex] [--scale 8] [--open 3]

Each colour layer is segmented by nearest reference colour, cleaned with a
morphological opening (removes anti-aliasing rings), traced with potrace,
and only connected shapes above a size threshold are kept.
Needs: Pillow, numpy, potrace on PATH.
"""
import re, subprocess, sys, tempfile, os
from PIL import Image, ImageFilter
import numpy as np

def hex2rgb(h):
    h = h.lstrip('#'); return np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], float)

def main():
    args = sys.argv[1:]
    img, box, out = args[0], [int(v) for v in args[1].split(',')], args[2]
    opts = {'--bg': None, '--scale': '8', '--open': '3', '--min': '0.02', '--blur': '0', '--mode': '0', '--close': '0', '--trim': '0'}
    layers = []
    i = 3
    while i < len(args):
        if args[i] in opts: opts[args[i]] = args[i + 1]; i += 2
        else: n, c = args[i].split('='); layers.append((n, c)); i += 1
    k, r = int(opts['--scale']), int(opts['--open'])
    im = Image.open(img).convert('RGB').crop(box)
    bg = hex2rgb(opts['--bg']) if opts['--bg'] else np.array(im.getpixel((0, 0)), float)
    big = im.resize((im.width * k, im.height * k), Image.LANCZOS)
    if float(opts['--blur']):
        big = big.filter(ImageFilter.GaussianBlur(float(opts['--blur'])))
    a = np.asarray(big, float)
    C = np.stack([hex2rgb(c) for _, c in layers] + [bg])
    dist = ((a[:, :, None, :] - C[None, None]) ** 2).sum(-1)
    lab = dist.argmin(-1)
    nb = len(layers)
    cl = int(opts['--close'])
    if cl:
        # close the silhouette so thin seams between layers are not background;
        # pixels inside it take the nearest non-background colour
        fg = Image.fromarray(np.where(lab != nb, 255, 0).astype('uint8'))
        fg = fg.filter(ImageFilter.MaxFilter(2 * cl + 1)).filter(ImageFilter.MinFilter(2 * cl + 1))
        inside = np.asarray(fg) > 0
        lab = np.where(inside & (lab == nb), dist[:, :, :nb].argmin(-1), lab)
    md = int(opts['--mode'])
    if md:
        lab = np.asarray(Image.fromarray(lab.astype('uint8')).filter(ImageFilter.ModeFilter(md)))
    tr = int(opts['--trim'])
    if tr:
        # anti-aliased edges against the background classify as light colours; trim that rim
        fgm = Image.fromarray(np.where(lab != nb, 255, 0).astype('uint8')).filter(ImageFilter.MinFilter(2 * tr + 1))
        lab = np.where(np.asarray(fgm) > 0, lab, nb)
    W, H = big.size
    parts = []
    with tempfile.TemporaryDirectory() as td:
        for idx, (name, col) in enumerate(layers):
            mask = Image.fromarray(np.where(lab == idx, 255, 0).astype('uint8'))
            if r:
                mask = mask.filter(ImageFilter.MinFilter(2 * r + 1)).filter(ImageFilter.MaxFilter(2 * r + 1))
            bmp = os.path.join(td, name + '.bmp')
            Image.fromarray(255 - np.asarray(mask)).save(bmp)
            svg = os.path.join(td, name + '.svg')
            turd = int(float(opts['--min']) * W * H / 100)
            subprocess.run(['potrace', bmp, '-s', '-t', str(turd), '-a', '1.1', '-O', '0.3', '--flat', '-o', svg], check=True)
            s = open(svg).read()
            g = re.search(r'<g transform="([^"]+)"[^>]*>(.*?)</g>', s, re.S)
            if not g: continue
            paths = re.findall(r'd="([^"]+)"', g.group(2))
            d = ' '.join(p.replace('\n', ' ') for p in paths)
            parts.append(f'<path class="{name}" fill="{col}" transform="{g.group(1)}" d="{d}"/>')
    ys, xs = np.nonzero(lab != nb)
    pad = 2 * k
    x0, y0 = max(int(xs.min()) - pad, 0), max(int(ys.min()) - pad, 0)
    x1, y1 = min(int(xs.max()) + pad, W), min(int(ys.max()) + pad, H)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0} {y0} {x1 - x0} {y1 - y0}">' + ''.join(parts) + '</svg>\n')
    open(out, 'w').write(svg)
    print(out, W, H, len(parts))

main()
