"""The two FRESCO input files behind curves B and A. They differ in one number, ap in the line that sets the radii:
ap=0 (deck_right.in): R = r A^(1/3), as KD02 defines them.   ap=1 (deck_wrong.in): R = r (A^(1/3) + 1), the usual habit of FRESCO.
Checks that nothing else differs and reruns both."""
import os, re, subprocess, tempfile
H = os.path.dirname(os.path.abspath(__file__)); D = {k: open(f"{H}/deck_{k}.in").read() for k in ("right", "wrong")}
d = [i for i, (a, b) in enumerate(zip(D["right"], D["wrong"])) if a != b]
assert len(D["right"]) == len(D["wrong"]) and len(d) == 1; print("differ only in:", *(repr(D[k][d[0] - 3:d[0] + 1]) for k in D))
for k, x in D.items():
    with tempfile.TemporaryDirectory() as t: o = subprocess.run([os.path.expanduser("~/bin/fresco")], input=x, cwd=t, capture_output=True, text=True).stdout
    print(k, "reaction cross section", re.findall(r"Cumulative REACTION[^\n]*?=\s*([\d.]+)", o, re.I)[-1], "mb")
