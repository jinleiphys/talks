"""The sky of the film: one star per arXiv nucl-th paper in the FUSION literature library (kb branch, 2026-12-10).
Position: the citation map of fusion-web (t-SNE of the citation graph, 55,850 papers); a paper added since then sits at the
mean position of the papers it is linked to; a paper with no links goes to the rim. Depth: publication date. Size: citations.
usage: python sky.py <kb dir>   -> ../public/film/sky.bin (uint16 x4 per star), sky.json"""
import sys, os, json, numpy as np
from concurrent.futures import ThreadPoolExecutor
KB=sys.argv[1]; MAP=os.path.expanduser("~/Desktop/code/fusion-web/data/map.json"); OUT="../public/film/"
ids=sorted(f[:-3] for f in os.listdir(KB+"/papers"))
def head(fn):                                   # arxiv id and date from the frontmatter
    a=d=t=""
    with open(f"{KB}/papers/{fn}.md",encoding="utf8") as f:
        for i,l in enumerate(f):
            if l.startswith("arxiv:"): a=l[6:].strip().strip('"')
            elif l.startswith("date:"): d=l[5:].strip().strip('"')
            elif l.startswith("title:"): t=l[6:].strip().strip('"')
            if i>12: break
    return a,d,t
with ThreadPoolExecutor(16) as ex: H=list(ex.map(head,ids))
key={h[0]:i for i,h in enumerate(H)}; n=len(H)
yr=np.array([int(h[1][:4])+(int(h[1][5:7])-.5)/12 for h in H])
cite=np.zeros(n,int); nb=[[] for _ in range(n)]; links=0
with open(KB+"/citations.tsv") as f:
    next(f)
    for l in f:
        a,b=l.rstrip("\n").split("\t"); links+=1
        i,j=key.get(a),key.get(b)
        if i is None or j is None: continue
        cite[j]+=1; nb[i].append(j); nb[j].append(i)
m=json.load(open(MAP)); P=np.full((n,2),np.nan)
for s,x,y in zip(m["ids"],m["x"],m["y"]):
    if s in key: P[key[s]]=x,y
placed=int((~np.isnan(P[:,0])).sum()); rng=np.random.default_rng(208)
for _ in range(3):
    new={}
    for i in np.where(np.isnan(P[:,0]))[0]:
        q=[j for j in nb[i] if not np.isnan(P[j,0])]
        if q: new[i]=np.median(P[q],axis=0)+rng.normal(0,.012,2)
    for i,p in new.items(): P[i]=p
rim=np.where(np.isnan(P[:,0]))[0]; a=rng.uniform(0,2*np.pi,len(rim)); r=rng.normal(1.02,.05,len(rim)); P[rim]=np.c_[r*np.cos(a),r*np.sin(a)]
print("papers",n,"links",links,"on the published map",placed,"at the rim",len(rim),"extent",np.abs(P).max(),"years",yr.min(),yr.max(),"max cited",cite.max(),H[int(cite.argmax())])
y0,y1=1992.,2027.; q=lambda v:np.clip(np.round(v*65535),0,65535).astype("<u2")
order=np.argsort(yr,kind="stable"); inv=np.empty(n,int); inv[order]=np.arange(n)
B=np.c_[q((P[:,0]+1.3)/2.6),q((P[:,1]+1.3)/2.6),q((yr-y0)/(y1-y0)),q(np.log1p(cite)/np.log1p(cite.max()))][order]
os.makedirs(OUT,exist_ok=True); B.tofile(OUT+"sky.bin")
star=key["1701.00547"]; N=sorted({int(inv[j]) for j in nb[star]})
json.dump(dict(n=n,links=links,y0=y0,y1=y1,ext=1.3,star=int(inv[star]),neighbours=N,
  labels=[dict(t=l["slug"].replace("-"," "),x=l["x"],y=l["y"],n=l["n"]) for l in m["labels"]]),open(OUT+"sky.json","w"))
print("star",H[star],"neighbours",len(N),"cited",cite[star]); print([(l["slug"],l["n"],l["x"],l["y"]) for l in m["labels"]])
