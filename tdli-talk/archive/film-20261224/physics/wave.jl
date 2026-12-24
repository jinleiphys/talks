# Scattering wave of p + 208Pb at 30.3 MeV (KD02), the "sea" of the film, checked against FRESCO.
# psi(r,th) = 1/(kr) sum_l i^l e^{i sigma_l} [(l+1) u_{l,l+1/2} + l u_{l,l-1/2}] P_l(cos th)   (spin-nonflip part)
# Three radius scales: x = 0, 1/2, 1 in R = r0 (x + At^{1/3}); x = 0 is KD02, x = 1 is the ap = 1 slip.
# usage: julia wave.jl   -> ../public/film/wave.bin (Int16), ../public/film/curves.json, printout of the check
using Printf
const HBARC=197.3269804; const AMU=931.49410242; const E2=1.43996448
const MP=1.007276; const MT=207.976652; const ZZ=82.0; const ELAB=30.3; const AT3=208.0^(1/3)
const ECM=ELAB*MT/(MP+MT); const MU=AMU*MP*MT/(MP+MT)
const K=sqrt(2MU*ECM)/HBARC; const ETA=ZZ*E2*MU/(HBARC^2*K)
# KD02 at 30.3 MeV, printed by omp.py of the FRESCO skill
const V,RV,AV,W=51.052696,1.235478,0.646870,2.278065
const WD,RD,AD=9.217865,1.248489,0.626964
const VSO,WSO,RSO,ASO=5.671701,-0.148124,1.076202,0.59
const RC=1.219634
f(r,R,a)=1/(1+exp((r-R)/a)); df(r,R,a)=(e=exp((r-R)/a); -e/(a*(1+e)^2))
function pot(r,x,ls2)           # ls2 = 2 l.s
    c=x+AT3; Rc=RC*c
    vc = r<Rc ? ZZ*E2*(3-(r/Rc)^2)/(2Rc) : ZZ*E2/r
    vc - (V+im*W)*f(r,RV*c,AV) + 4AD*im*WD*df(r,RD*c,AD) + 2.0*(VSO+im*WSO)*ls2*df(r,RSO*c,ASO)/r
end
# H+ for l = 0,1 from the asymptotic series at large rho, then upward recurrence (rho beyond every turning point)
function hplus(rho,lmax)
    H=zeros(ComplexF64,lmax+1)
    sig0=imag(lgam(1+im*ETA))
    for l in 0:1
        s=ComplexF64(1); t=ComplexF64(1)
        for n in 0:60
            tn=t*(im*ETA-l+n)*(im*ETA+l+1+n)/(2im*rho*(n+1)); abs(tn)>abs(t) && break
            t=tn; s+=t; abs(t)<1e-17 && break
        end
        sigl = l==0 ? sig0 : sig0+atan(ETA,1)
        H[l+1]=s*cis(rho-ETA*log(2rho)-l*pi/2+sigl)
    end
    for l in 1:lmax-1
        H[l+2]=((2l+1)*(ETA+l*(l+1)/rho)*H[l+1]-(l+1)*sqrt(l^2+ETA^2)*H[l])/(l*sqrt((l+1)^2+ETA^2))
    end
    H
end
function lgam(z)                # Stirling after shifting up
    s=0.0im; while real(z)<20; s-=log(z); z+=1; end
    s+(z-0.5)*log(z)-z+0.5log(2pi)+1/(12z)-1/(360z^3)+1/(1260z^5)
end
const H=0.02; const RM=160.0; const N=round(Int,RM/H); const LMAX=140
const Hp1=hplus(K*(N-1)*H,LMAX); const Hp2=hplus(K*N*H,LMAX)
function solve(l,ls2,x)
    u=zeros(ComplexF64,N+1); c=2MU/HBARC^2
    Q(i)=(r=i*H; K^2-l*(l+1)/r^2-c*pot(r,x,ls2))
    i0=max(1,floor(Int,0.35*l/K/H)); h12=H^2/12     # two-point start with u ~ r^(l+1)
    um=1e-20+0im; u[i0+1]=um; u[i0+2]=um*((i0+1)/i0)^(l+1); qm=Q(i0); q0=Q(i0+1); qp=q0
    for i in i0+1:N-1
        qp=Q(i+1)
        u[i+2]=((2-10h12*q0)*u[i+1]-(1+h12*qm)*um)/(1+h12*qp)
        um=u[i+1]; qm=q0; q0=qp
        if abs(u[i+2])>1e50; u.*=1e-50; um*=1e-50; end
    end
    a,b=u[N],u[N+1]; m1,m2=conj(Hp1[l+1]),conj(Hp2[l+1])
    S=(a*m2-b*m1)/(a*Hp2[l+1]-b*Hp1[l+1])        # u ~ H- - S H+
    u .*= (im/2)*(m2-S*Hp2[l+1])/b
    u,S
end
sigc=[imag(lgam(l+1+im*ETA)) for l in 0:LMAX]
legendre(c)=(P=ones(LMAX+1);P[2]=c;for l in 1:LMAX-1;P[l+2]=((2l+1)*c*P[l+1]-l*P[l])/(l+1);end;P)
function legendre1(c)           # P_l^1 without Condon-Shortley phase
    s=sqrt(1-c^2);Q=zeros(LMAX+1);Q[2]=s;for l in 1:LMAX-1;Q[l+2]=((2l+1)*c*Q[l+1]-(l+1)*Q[l])/l;end;Q end
function run(x)
    up=Vector{Vector{ComplexF64}}(undef,LMAX+1); um=similar(up); Sp=zeros(ComplexF64,LMAX+1); Sm=ones(ComplexF64,LMAX+1)
    Threads.@threads for l in 0:LMAX
        up[l+1],Sp[l+1]=solve(l,l,x)
        l>0 && ((um[l+1],Sm[l+1])=solve(l,-(l+1),x))
        l==0 && (um[1]=zeros(ComplexF64,N+1))
    end
    sigR=10pi/K^2*sum((l+1)*(1-abs2(Sp[l+1]))+l*(1-abs2(Sm[l+1])) for l in 0:LMAX)
    function ratio(th)
        c=cosd(th);P=legendre(c);P1=legendre1(c); s2=sind(th/2)^2
        fc=-ETA/(2K*s2)*cis(-ETA*log(s2)+2sigc[1])
        A=fc+sum(cis(2sigc[l+1])*((l+1)*(Sp[l+1]-1)+l*(Sm[l+1]-1))*P[l+1] for l in 0:LMAX)/(2im*K)
        B=sum(cis(2sigc[l+1])*(Sp[l+1]-Sm[l+1])*P1[l+1] for l in 1:LMAX)/(2im*K)
        (abs2(A)+abs2(B))/abs2(fc)
    end
    up,um,sigR,ratio
end
rd(fn)=[parse.(Float64,split(l)) for l in eachline(fn) if !startswith(l,"#")]
const NX,NZ,L=1024,512,100.0      # x (beam) in [-L,L], distance from the axis in [0,L]
function field(up,um)
    F=zeros(ComplexF64,NX,NZ)
    Threads.@threads for j in 1:NZ
        for i in 1:NX
            X=-L+2L*(i-0.5)/NX; Z=L*(j-0.5)/NZ; r=hypot(X,Z); P=legendre(X/r)
            q=r/H; n=floor(Int,q); t=q-n; s=0.0im
            for l in 0:LMAX
                a=(l+1)*((1-t)*up[l+1][n+1]+t*up[l+1][n+2])+l*((1-t)*um[l+1][n+1]+t*um[l+1][n+2])
                s+=(im)^(l%4)*cis(sigc[l+1])*a*P[l+1]
            end
            F[i,j]=s/(K*r)
        end
    end
    F
end
mkpath("../public/film"); ths=collect(4.0:0.5:180.0); cur=[]; sr=Float64[]
open("../public/film/wave.bin","w") do io
    for (n,x) in enumerate((0.0,0.5,1.0))
        up,um,sigR,ratio=run(x); push!(sr,sigR); push!(cur,ratio.(min.(ths,179.999)))
        if x in (0.0,1.0)
            d=filter(p->p[1]>=5&&p[1]<180,rd("fresco_ap$(Int(x)).dat")); e=[abs(ratio(p[1])/p[2]-1) for p in d]
            @printf("x=%g sigma_R=%.2f mb  max|this/FRESCO-1| for 5..179.5 deg: %.2e (median %.2e)\n",x,sigR,maximum(e),sort(e)[end÷2])
        end
        F=field(up,um); @printf("  max|psi|=%.3f\n",maximum(abs,F))
        out=zeros(Int16,2,NX,NZ); for j in 1:NZ,i in 1:NX; out[1,i,j]=round(Int16,clamp(real(F[i,j])/4,-1,1)*32767); out[2,i,j]=round(Int16,clamp(imag(F[i,j])/4,-1,1)*32767); end
        write(io,out)
    end
end
data=[p[1:3] for p in rd("exfor_O0287014_cm_ratio.tsv")]
js(v)="["*join((@sprintf("%.5g",z) for z in v),",")*"]"
open("../public/film/curves.json","w") do io
    print(io,"{\"k\":",K,",\"RV\":",RV*AT3,",\"RVslip\":",RV*(AT3+1),",\"sigR\":",js(sr),",\"nx\":$NX,\"nz\":$NZ,\"L\":$L,\"th\":",js(ths),",\"curves\":[",join(js.(cur),","),"],\"data\":[",join(js.(data),","),"]}")
end
@printf("k=%.4f fm^-1  lambda=%.3f fm  eta=%.3f  R_V=%.3f -> %.3f fm (+%.1f%%)\n",K,2pi/K,ETA,RV*AT3,RV*(AT3+1),100/AT3)
