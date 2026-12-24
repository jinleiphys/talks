"""p + 208Pb elastic scattering, KD02, FRESCO. ap=0 is the KD02 radius convention, ap=1 is the slip.
usage: python3 run_fresco.py            # writes fresco_ap0.dat, fresco_ap1.dat (theta_cm, sigma/Ruth, sigma mb/sr)
Same deck as the agent's rehearsal run of 2026-10-28, only ap is changed."""
import os, re, subprocess, tempfile
OMP = os.path.expanduser("~/.claude/skills/fresco/scripts/omp.py")
FR = os.path.expanduser("~/bin/fresco"); HERE = os.path.dirname(os.path.abspath(__file__))
E = 30.3
pot0 = subprocess.run(["python3","-I",OMP,"--code","kd02","--proj","p","--target","208Pb","--energy",str(E)],
                      check=True,capture_output=True,text=True).stdout
def run(ap, hcm=0.025, rmatch=60.0, jtmax=60.0):
    pot = re.sub(r"\bap=0(\.0*)?\b", f"ap={ap}", pot0)
    assert f"ap={ap}" in pot
    deck = f"""p + 208Pb elastic, KD02 at {E} MeV, ap={ap}
NAMELIST
 &FRESCO hcm={hcm} rmatch={rmatch} jtmin=0.0 jtmax={jtmax} absend=-1
   thmin=1.00 thmax=180.00 thinc=0.50 chans=1 smats=2 xstabl=1 elab={E} /
 &PARTITION namep='p' massp=1.007276 zp=1 namet='208Pb' masst=207.976652 zt=82 qval=0.000 nex=1 /
 &STATES jp=0.5 bandp=1 ep=0.0000 cpot=1 jt=0.0 bandt=1 et=0.0000 /
 &partition /

{pot} &overlap /
 &coupling /
"""
    with tempfile.TemporaryDirectory() as d:
        p = subprocess.run([FR], input=deck, cwd=d, capture_output=True, text=True)
        out = p.stdout
        r = [l.split() for l in open(d+"/fort.201") if re.match(r"^\s*[\d.]", l)]
        sr = re.search(r"REACTION CROSS SECTION[^\d]*([\d.]+)", out, re.I) or re.search(r"Cumulative REACTION[^\n]*?([\d.]+)\s*$", out, re.I|re.M)
    return deck, p.returncode, out, [(float(x[0]), float(x[1])) for x in r], sr
if __name__ == "__main__":
    for ap in (0, 1):
        deck, rc, out, r, sr = run(ap)
        open(f"{HERE}/deck_ap{ap}.in","w").write(deck)
        with open(f"{HERE}/fresco_ap{ap}.dat","w") as f:
            f.write("# theta_cm  sigma/sigma_Ruth\n"); f.writelines(f"{t:.2f} {s:.8g}\n" for t,s in r)
        print("ap",ap,"exit",rc,"npts",len(r), "warn:", [l for l in out.splitlines() if re.search("warn|error",l,re.I)][:3])
        print([l.strip() for l in out.splitlines() if re.search("reaction",l,re.I)][:3])
        # convergence
        _,_,_,r2,_ = run(ap, hcm=0.0125, rmatch=80.0, jtmax=80.0)
        print("  max rel change, finer run:", max(abs(a[1]/b[1]-1) for a,b in zip(r,r2)))
