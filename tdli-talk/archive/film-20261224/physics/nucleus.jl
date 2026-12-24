# 82 protons and 126 neutrons packed in a sphere: soft repulsion plus a weak pull to the centre. Drawing only, not a density calculation:
# scaled so that the drawn surface sits just inside the KD02 half-depth radius, 7.32 fm.
using Random, Printf
Random.seed!(208); const A=208; const D=1.62
function pack(p)
for it in 1:900
    s=0.25*(1-it/950)+0.02
    F=[-0.035 .*q for q in p]
    for i in 1:A-1, j in i+1:A
        d=p[i].-p[j]; r=sqrt(sum(abs2,d))+1e-9
        r<D && (g=(D-r)/r*0.5 .*d; F[i].+=g; F[j].-=g)
    end
    for i in 1:A; p[i].+=s.*F[i]; end
end
p
end
p=pack([randn(3).*3.2 for _ in 1:A])
c=sum(p)./A; p=[q.-c for q in p]; R=maximum(sqrt(sum(abs2,q)) for q in p); rms=sqrt(sum(sum(abs2,q) for q in p)/A)
@printf("outermost centre %.2f fm, rms %.2f fm \n",R,rms)
S=6.45/R; k=shuffle([ones(Int,82);zeros(Int,126)])
open("../public/film/nucleus.json","w") do io; print(io,"[",join(("[$(round(S*q[1],digits=3)),$(round(S*q[2],digits=3)),$(round(S*q[3],digits=3)),$t]" for (q,t) in zip(p,k)),","),"]"); end
@printf("scaled by %.3f, outermost centre %.2f fm\n",S,S*R)
