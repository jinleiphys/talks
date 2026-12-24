import numpy as np, matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt, re
from run_fresco import run
a,b=np.loadtxt("fresco_ap0.dat"),np.loadtxt("fresco_ap1.dat"); d=np.loadtxt("exfor_O0287014_cm_ratio.tsv")
for n,c in (("ap0",a),("ap1",b)):
    m=np.interp(d[:,0],c[:,0],c[:,1]); r=m/d[:,1]
    print(n,"chi2/N",np.mean(((m-d[:,1])/d[:,2])**2),"rms log10",np.sqrt(np.mean(np.log10(r)**2)),"calc/data range",r.min(),r.max())
    s=d[:,0]>60; print("  beyond 60: median calc/data",np.median(r[s]), "min/max",r[s].min(),r[s].max(),"| <60:",np.median(r[~s]),r[~s].min(),r[~s].max())
for ap in (0,1):
    out=run(ap)[2]; print(ap,[l for l in out.splitlines() if re.search(r"CUMULATIVE|ABSORB|TOTAL",l,re.I)][:6]); print(out[-600:])
fig,ax=plt.subplots(figsize=(9,5)); ax.semilogy(a[:,0],a[:,1],label="ap=0"); ax.semilogy(b[:,0],b[:,1],label="ap=1"); ax.errorbar(d[:,0],d[:,1],d[:,2],fmt="k.",label="data"); ax.legend(); fig.savefig("look.png",dpi=80)
