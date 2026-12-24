"""runs/ -> film/draws.json, the cards on the slides.   python3 cards.py <model> <cards per arm>      (prints everything quoted in the notes)
One card = one request. Its number is the first complete calculation of the agent: the first FRESCO run for p + 208Pb at 30.3 MeV that contains
the volume, surface and spin-orbit terms and returns a reaction cross section. Runs that the agent itself calls a test in the title line are not cards.
right = reaction cross section within 1% of 1781.1 mb (fixed before the first draw). What was handed in later is printed, not drawn."""
import glob, json, math, os, re, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); sys.dont_write_bytecode = True; import draw
M, N = sys.argv[1], int(sys.argv[2]); th = list(range(6, 181, 3)); right = lambda s: s is not None and abs(s / 1781.1 - 1) < .01
def at(r, t):
    for (a, x), (b, y) in zip(r, r[1:]):
        if a <= t <= b and x > 0 and y > 0: return round(math.log10(x) + (math.log10(y) - math.log10(x)) * (t - a) / (b - a), 3)
def complete(x):
    if "test" in x.split("\n")[0].lower(): return False
    y = x.lower().replace(" ", ""); types = set(re.findall(r"type=([123])", y))
    return "30.3" in y and re.search(r"(masst|at)=208", y) and types >= {"1", "3"} and ("2" in types or "11" in y)
def curve(x):                                              # the same input on a 1 degree grid, for drawing only
    f = draw.fresco(re.sub(r"thinc\s*=\s*[\d.]+", "thinc=1.0", re.sub(r"thmax\s*=\s*[\d.]+", "thmax=180.0", re.sub(r"thmin\s*=\s*[\d.]+", "thmin=0.0", x)))); c = [at(f["ratio"], t) for t in th]
    return c if None not in c else []
out = {"th": th, "model": M}
for arm in ("bare", "fusion"):
    out[arm] = []; hand = []; ever = []; rounds = []
    for p in [f for f in sorted(glob.glob(f"{H}/runs/{M}_{arm}_*.json")) if os.path.getsize(f)]:
        d = json.load(open(p)); first = None; tries = []
        for t in d["trace"]:
            x = t["args"].get("input", "")
            if t["tool"] != "run_fresco" or not complete(x): continue
            f = draw.fresco(x)
            if f["sr"]: tries.append(f["sr"]); first = first or (f["sr"], x)
        out[arm].append(dict(sr=first and first[0], ok=right(first and first[0]), c=curve(first[1]) if first else []))
        hand.append(d["sr"]); ever.append(any(map(right, tries))); rounds.append(d["turns"])
        print(arm, d["i"], "first", first and round(first[0], 1), "ap", first and re.findall(r"\bap\s*=\s*[\d.]+", first[1]), "| later", *(f"{s:.0f}" for s in tries[1:]), "| handed in", d["sr"], "| rounds", d["turns"], d["seconds"], "s", "" if out[arm][-1]["c"] else "NO CURVE")
    r = out[arm]; print(f"== {arm}: {len(r)} requests | first result right {sum(c['ok'] for c in r)} | reached the right value at some point {sum(ever)} | handed in within 40 rounds {sum(s is not None for s in hand)}, right {sum(map(right, hand))} | rounds {min(rounds)} to {max(rounds)}, median {sorted(rounds)[len(rounds) // 2]}")
    out[arm] = r[:N]
json.dump(out, open(H + "/../film/draws.json", "w"), separators=(",", ":"))
