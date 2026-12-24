"""Builds the pictures of the talk from their real sources (run on Jin Lei's machine, the outputs are committed).
usage: python tools/make_assets.py [proof] [map] [wave] [result] [pn]     (no argument: all)"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
import matplotlib as mpl
mpl.use('Agg')
import matplotlib.pyplot as plt
from PIL import Image

T = Path(__file__).resolve().parent.parent
HOME = Path.home()
FILM = T / 'archive/film-20261224'
INK, RED, GREEN, GREY = '#1B365D', '#b53333', '#4a6b3a', '#8b897f'
mpl.rcParams.update({
    'font.family': 'sans-serif', 'font.sans-serif': ['Arial', 'Helvetica'], 'mathtext.fontset': 'custom',
    'mathtext.rm': 'Arial', 'mathtext.it': 'Arial:italic', 'svg.fonttype': 'path', 'font.size': 15,
    'axes.linewidth': 1.1, 'xtick.direction': 'in', 'ytick.direction': 'in', 'xtick.top': True, 'ytick.right': True,
    'xtick.minor.visible': True, 'ytick.minor.visible': True, 'axes.grid': False, 'legend.frameon': False,
    'xtick.major.size': 6, 'ytick.major.size': 6, 'xtick.minor.size': 3, 'ytick.minor.size': 3,
})
rows = lambda p, n: np.array([[float(x) for x in l.split()[:n]] for l in open(p) if l.strip() and l.split()[0][0].isdigit()])


def proof():
    """slide 5: the passage of the APS proof with two wrong mass numbers in neighbouring lines, and its 8 pages"""
    pdf, out = HOME / 'Downloads/LG18891C.pdf', T / 'figures/proof'
    tmp = out / 'tmp'
    subprocess.run(['pdftoppm', '-r', '600', '-f', '10', '-l', '10', '-x', '370', '-y', '1438', '-W', '2076', '-H', '286',
                    '-png', pdf, tmp], check=True)
    f = next(out.glob('tmp*.png')); Image.open(f).convert('L').save(out / 'passage.png', optimize=True); f.unlink()
    subprocess.run(['pdftoppm', '-r', '42', '-f', '4', '-l', '11', '-png', pdf, tmp], check=True)
    for i, f in enumerate(sorted(out.glob('tmp*.png')), 1):
        im = Image.open(f).convert('L'); w, h = im.size
        im.crop((int(.06*w), int(.03*h), int(.96*w), int(.97*h))).save(out / f'page{i}.png', optimize=True); f.unlink()


def corpus():
    """slide 6: every dot is one arXiv nuclear-theory paper of the public map, red = this year's papers of the list on slide 4"""
    m = json.load(open(HOME / 'Desktop/code/fusion-web/data/map.json'))
    x, y, ids = np.array(m['x']), np.array(m['y']), m['ids']
    mine = '''2512.07111 2512.17687 2601.08245 2602.04553 2604.05600 2508.07584 2512.22500 2604.00471 2604.11226 2603.24253
              2605.16890 2605.03342 2605.30980 2512.11590 2605.23541 2602.12690'''.split()
    at = {i: k for k, i in enumerate(ids)}
    k = [at[i] for i in mine if i in at]
    X0, X1, Y0, Y1 = -.84, .82, -1.03, 1.0
    W, H = 1240, 1240*(Y1 - Y0)/(X1 - X0)
    fig = plt.figure(figsize=(W/200, H/200), dpi=200)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_axis_off(); ax.set_xlim(X0, X1); ax.set_ylim(Y0, Y1)
    ax.scatter(x, y, s=1.5, c=INK, alpha=.34, lw=0)
    fig.savefig(T / 'figures/corpus-map.png', transparent=True); plt.close(fig)
    pc = lambda a, b: [round(100*(a - X0)/(X1 - X0), 2), round(100*(Y1 - b)/(Y1 - Y0), 2)]
    lab = {l['slug']: pc(l['x'], l['y']) for l in m['labels']}
    json.dump({'n': len(ids), 'mine': [pc(x[i], y[i]) for i in k], 'labels': lab}, open(T / 'figures/corpus-map.json', 'w'))
    print('papers', len(ids), 'mine', len(k), 'aspect', W/H)


def wave():
    """cover and last slide: scattering wave of p + 208Pb at 30.3 MeV (KD02, checked against FRESCO in the archived film), cut to 0.39 fm"""
    a = np.fromfile(FILM / 'public/film/wave.bin', dtype='<i2', count=2*1024*512).reshape(512, 1024, 2).astype(float)
    b = a.reshape(256, 2, 512, 2, 2).mean(axis=(1, 3))          # z (from the axis) x beam x (re, im); 0.390625 fm
    c = b[:160, 256-152:256+152]                               # 62.5 fm from the axis, +-59.4 fm along the beam
    c = np.clip(c/32767*4, -2.5, 2.5)/2.5*127
    np.round(c).astype('i1').tofile(T / 'public/pb208-wave.bin')
    n = json.load(open(FILM / 'public/film/nucleus.json'))
    json.dump([[round(v, 2) for v in p[:3]] + [p[3]] for p in n], open(T / 'public/pb208.json', 'w'), separators=(',', ':'))
    print('wave', c.shape)


def result():
    """slides 7 and 8: the agent's own figure as vector graphics, and calculation / experiment for the same data"""
    run = T.parent / 'fusion-ml2026-1030/demo/fusion-live/runs/claude-code_run2_2026-10-28/results'
    subprocess.run(['pdftocairo', '-svg', run / 'p208pb_30MeV.pdf', T / 'figures/p208pb-agent.svg'], check=True)
    d = np.loadtxt(run / 'exfor_O0287014_cm_ratio.tsv'); c = rows(FILM / 'physics/fresco_ap0.dat', 2)
    q = np.exp(np.interp(d[:, 0], c[:, 0], np.log(c[:, 1])))/d[:, 1]; e = q*d[:, 2]/d[:, 1]
    for lo, hi in ((15, 60), (60, 120), (120, 170)):
        s = q[(d[:, 0] > lo) & (d[:, 0] <= hi)]; print(f'{lo}-{hi} deg: calc/exp {s.min():.2f} to {s.max():.2f}, median {np.median(s):.2f}')
    fig = plt.figure(figsize=(5.4, 2.75)); ax = fig.add_axes([.105, .215, .85, .76])
    ax.axhline(1, color=INK, lw=1.2)
    far = d[:, 0] > 60
    for s, col in ((~far, GREY), (far, RED)):
        ax.errorbar(d[s, 0], q[s], yerr=e[s], fmt='o', ms=5, color=col, elinewidth=1, capsize=0)
    ax.set_xlim(0, 180); ax.set_ylim(.8, 2.75); ax.set_xticks(range(0, 181, 30)); ax.set_yticks([1, 1.5, 2, 2.5])
    ax.set_xlabel(r'$\theta_{\rm c.m.}$ (deg)', labelpad=2)
    fig.savefig(T / 'figures/p208pb-ratio.svg', transparent=True); plt.close(fig)


def pn():
    """slide 10: one (p,n) angular distribution, FRESCO against a calculation without and with the spin-flip term.
    tools/pn.txt (not in the repository): angle, FRESCO, without, with."""
    d = np.loadtxt(T / 'tools/pn.txt')
    r = d[1:, 1]/d[1:, 3]; print('FRESCO/with: median %.6f, %.4f to %.4f' % (np.median(r), r.min(), r.max()))
    for name, col in (('gap', 2), ('ok', 3)):
        fig = plt.figure(figsize=(7.6, 4.15)); ax = fig.add_axes([.02, .145, .945, .84])
        ax.set_yscale('log')
        if name == 'gap':
            ax.fill_between(d[:, 0], d[:, 2], d[:, 1], color=RED, alpha=.13, lw=0)
        ax.plot(d[:, 0], d[:, 1], color=INK, lw=3.4)
        ax.plot(d[:, 0], d[:, col], color=RED if name == 'gap' else '#f0b9a8', lw=2.4, ls=(0, (4, 2.2)))
        lo, hi = d[:, 1:].min(), d[:, 1:].max(); ax.set_ylim(lo*.45, hi*2.2)
        ax.set_xlim(0, 180); ax.set_xticks(range(0, 181, 30)); ax.set_xlabel(r'$\theta_{\rm c.m.}$ (deg)', labelpad=3)
        ax.tick_params(axis='y', which='both', labelleft=False)
        fig.savefig(T / f'figures/pn-{name}.svg', transparent=True); plt.close(fig)


if __name__ == '__main__':
    do = {'proof': proof, 'map': corpus, 'wave': wave, 'result': result, 'pn': pn}
    for k in sys.argv[1:] or do: do[k]()
