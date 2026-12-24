// GLSL of the film, in two lightings. uDay = 0: night, silver water and light, protons gold, neutrons ice blue.
// uDay = 1: daylight for weak projectors: blue water, ivory neutrons, gold protons (no bloom).
// uMesh shows the grid of the calculation; uSolve is the radius up to which the wave is solved, from the centre outwards.
// Red marks what is wrong in both, and nothing else.
export const ENV = /* glsl */`
uniform vec3 uGlow, uKey, uRim; uniform float uGlowI, uKeyI, uDay, uPaper;
const vec3 MIST=vec3(.83,.87,.885), INK=vec3(.012,.030,.055), BAD=vec3(.70,.030,.012);
vec3 sky(vec3 d){                         // daylight: pale and slightly warm at the horizon, blue above
  float a=clamp(.5+.5*dot(normalize(d.xz+vec2(1e-5)),uGlow.xz),0.,1.), h=max(d.y,0.);
  vec3 c=mix(mix(MIST,vec3(1.,.93,.82),pow(a,5.)*.8),vec3(.60,.755,.85),1.-exp(-h*4.2));
  c=mix(c,vec3(.17,.40,.62),smoothstep(.18,.95,h));
  return mix(c,vec3(.90,.915,.91),uPaper);
}
float glow(vec3 d){                       // light behind the horizon
  float a=clamp(.5+.5*dot(normalize(d.xz+vec2(1e-5)),uGlow.xz),0.,1.);
  float h=sqrt(d.y*d.y+.0003);
  return uGlowI*(exp(-h*30.)*(.003+.17*pow(a,14.))+exp(-h*7.)*.0045*pow(a,6.));
}
float envL(vec3 d){                       // the whole light rig: horizon, one softbox, one rim strip
  float kd=dot(d,uKey), key=smoothstep(.80,.93,kd)*(.28+1.0*smoothstep(.86,1.,kd));
  float rim=smoothstep(.90,.985,dot(d,uRim))*.8;
  return glow(d)+uKeyI*(key+rim)+.004+.012*max(d.y,0.);
}`

export const WAVE = /* glsl */`
uniform sampler2DArray uPsi; uniform float uL,uS,uAmp,uFront,uTime,uSolve;
float height(vec2 p){
  vec2 uv=vec2((p.x+uL)/(2.*uL),abs(p.y)/uL);
  float s=clamp(uS,0.,1.)*2., l0=min(floor(s),1.), k=s-l0;
  vec2 q=mix(texture(uPsi,vec3(uv,l0)).rg,texture(uPsi,vec3(uv,l0+1.)).rg,k);
  float w=q.x*cos(uTime)+q.y*sin(uTime);                       // Re[psi exp(-i w t)]
  float edge=smoothstep(uL-1.,uL-34.,length(p));
  return uAmp*w*edge*smoothstep(0.,9.,uFront-p.x)*smoothstep(uSolve,uSolve-10.,length(p));
}`

export const seaVert = /* glsl */`
${WAVE}
varying vec3 vP;
void main(){ vec3 p=(modelMatrix*vec4(position,1.)).xyz; p.y=height(p.xz); vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`

export const seaFrag = /* glsl */`
${WAVE}
${ENV}
uniform float uNuc,uShell,uRV,uRed,uFog,uSea,uMesh,uStretch; uniform sampler2D uAtlas; uniform vec2 uFwd;
varying vec3 vP;
float h12(vec2 p){ p=fract(p*vec2(.1031,.1130)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.); }
float digits(){                             // the computer at work: zeros and ones flicker on the ring where the wave is being solved, and nowhere else
  vec2 cs=vec2(1.15,1.62*uStretch), rt=vec2(-uFwd.y,uFwd.x), q=vec2(dot(vP.xz,rt),dot(vP.xz,uFwd))/cs;
  vec2 id=floor(q), f=q-id, w=rt*(id.x+.5)*cs.x+uFwd*(id.y+.5)*cs.y;
  float r=length(w), k=h12(id+7.), one=step(.5,h12(id+floor(uTime*3.+k*9.)*1.7)), lod=max(length(dFdx(q)),length(dFdy(q)));
  float g=textureGrad(uAtlas,vec2((clamp(f.x*1.12-.06,0.,1.)+one)*.5,f.y),vec2(dFdx(q).x*.5,dFdx(q).y),vec2(dFdy(q).x*.5,dFdy(q).y)).r;
  return mix(g,.30,smoothstep(.16,.42,lod))*exp(-pow((r-uSolve)/7.5,2.))*step(k,.86)*(.45+.55*k)*smoothstep(4.,12.,uSolve)*smoothstep(100.,84.,uSolve);
}
vec2 mesh(float px){                        // (lines, nodes) of the grid on which the equation is solved, in a finite box
  const float st=2.6; vec2 g=vP.xz/st, c=(fract(g+.5)-.5)*st; float wl=max(.035,px*.75), rn=max(.20,px*1.1), fd=smoothstep(94.,72.,length(vP.xz))/(1.+px*px*1.6);
  return vec2(max(smoothstep(wl,wl*.3,abs(c.x)),smoothstep(wl,wl*.3,abs(c.y))),smoothstep(rn,rn*.55,length(c)))*fd;
}
void main(){
  float px=length(fwidth(vP.xz));
  float e=max(.22,px*.7);
  float hx=(height(vP.xz+vec2(e,0.))-height(vP.xz-vec2(e,0.)))/(2.*e);
  float hz=(height(vP.xz+vec2(0.,e))-height(vP.xz-vec2(0.,e)))/(2.*e);
  float far=1./(1.+px*px*.5);
  vec3 N=normalize(vec3(-hx*far,1.,-hz*far));
  vec3 V=normalize(cameraPosition-vP), R=reflect(-V,N); R.y=abs(R.y)+.002; R=normalize(R);
  float r=length(vP.xz), dist=length(cameraPosition-vP), fog=1.-exp(-pow(dist/uFog,2.)), w=max(.075,px*.9), ln=smoothstep(w,0.,abs(r-uRV));
  vec3 D=normalize(vP-cameraPosition);
  if(uDay>.5){
    float f=.02+.98*pow(1.-max(dot(N,V),0.),5.);
    vec3 s=sky(R);
    float b=dot(vP,R), q=b*b-(dot(vP,vP)-49.);                              // nucleus mirrored in the water
    if(q>0.&&-b-sqrt(q)>0.){ vec3 n=normalize(vP+R*(-b-sqrt(q))); s=mix(s,vec3(.62,.47,.27)*(.25+.75*max(dot(n,uKey),0.)),uNuc*smoothstep(0.,20.,q)); }
    float t=-dot(vP,uKey), m=length(vP+uKey*t), sh=1.-uNuc*step(t,0.)*(1.-smoothstep(5.6,8.2,m))*.75;   // its shadow
    float up=smoothstep(-1.6,1.9,vP.y*far);
    vec3 body=mix(vec3(.004,.050,.105),vec3(.020,.215,.300),up)*(.45+.85*max(dot(N,uKey),0.))*sh;
    vec3 col=mix(body,s,f)+vec3(1.,.96,.88)*pow(max(dot(R,uKey),0.),260.)*1.6*sh*far;
    col*=mix(1.,smoothstep(5.2,8.6,r)*.75+.25,uNuc);
    if(uMesh>.01){ vec2 g=mesh(px); col=mix(col,vec3(.93,.97,1.),min(g.x*.30+g.y*.95,1.)*uMesh); }
    col=mix(col,vec3(.96,.99,1.),min(digits()*1.5,1.));
    col=mix(col,sky(vec3(D.x,.0,D.z)),max(fog,clamp((1.-uSea)*2.1,0.,.86)));
    col=mix(col,mix(vec3(1.),BAD,uRed),min(ln*uShell*1.2,1.));
    gl_FragColor=vec4(col,1.); return;
  }
  float F=mix(.34,1.,pow(1.-max(dot(N,V),0.),5.));
  float sv=smoothstep(uSolve+6.,uSolve-6.,r);                              // still water reflects the horizon only, the lamps come in with the wave
  float c=mix(glow(R)+.004+.012*R.y,envL(R)+.022*R.y,sv)*F;
  // mirror image of the nucleus, one analytic sphere
  float b=dot(vP,R), d=b*b-(dot(vP,vP)-49.);
  if(d>0.&&-b-sqrt(d)>0.){ vec3 n=normalize(vP+R*(-b-sqrt(d))); float m=.012+.10*min(envL(reflect(R,n)),.5); c=mix(c,m*F,uNuc*.9*smoothstep(0.,26.,d)); }
  c*=mix(1.,smoothstep(5.6,9.5,r),uNuc*.8);
  c=mix(c,glow(D),fog)*uSea;
  // half-depth radius of the potential, drawn on the water
  vec3 lc=mix(vec3(1.),vec3(1.6,.10,.03),uRed);
  vec3 cc=c*mix(mix(vec3(.50,.80,1.22),vec3(.34,.62,1.25),fog),vec3(.34,.62,1.25),fog)*(1.-.62*uMesh*(1.-fog));
  if(uMesh>.01){ vec2 g=mesh(px); float lift=.30+.70*smoothstep(-.2,1.5,vP.y); cc+=(vec3(.05,.12,.24)*g.x+vec3(.34,.74,1.25)*lift*g.y)*uMesh*uSea*mix(1.,smoothstep(6.5,9.,r),uNuc); }
  cc+=vec3(.55,1.05,1.65)*digits()*uSea*mix(1.,smoothstep(6.5,9.,r),uNuc);
  gl_FragColor=vec4(clamp(cc+lc*ln*uShell*1.5,0.,20.),1.);
}`

export const skyVert = /* glsl */`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`
export const skyFrag = /* glsl */`${ENV} uniform float uSea; varying vec3 vD; void main(){ vec3 d=normalize(vD); gl_FragColor=vec4(uDay>.5?sky(d):vec3(.34,.62,1.25)*glow(vec3(d.x,abs(d.y),d.z))*uSea*.80+vec3(.0022,.0050,.0150)*(.75+.25*d.y),1.); }`

export const nucVert = /* glsl */`
attribute float aKind,aPh; uniform float uTime,uNuc; varying vec3 vN,vP,vC; varying float vK;
void main(){
  vec3 c=instanceMatrix[3].xyz*.925; c+=.10*vec3(sin(uTime*.55+aPh),sin(uTime*.47+aPh*2.3),sin(uTime*.61+aPh*3.7));
  vK=aKind; vC=c; vec3 p=position*1.13+c; vP=p; p.y-=(1.-uNuc)*17.; /* rises out of the water */ vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`
export const nucFrag = /* glsl */`
${ENV} uniform float uNuc; varying vec3 vN,vP,vC; varying float vK;
void main(){
  vec3 N=normalize(vN),V=normalize(cameraPosition-vP),R=reflect(-V,N);
  float ao=smoothstep(4.0,6.9,length(vP)); ao=mix(.05,1.,ao*ao)*mix(.35,1.,smoothstep(-1.2,2.2,vP.y));
  float dif=max(dot(N,uKey)*.6+.4,0.)*.34*uKeyI+max(dot(N,uGlow)*.5+.5,0.)*.10*uGlowI+.02;
  float F=mix(mix(.05,.22,vK),1.,pow(1.-max(dot(N,V),0.),5.));
  if(uDay>.5){
    vec3 alb=mix(vec3(.80,.75,.66),vec3(.80,.36,.030),vK); float k=dot(N,uKey), nv=max(dot(N,V),0.);
    float o=mix(.22,1.,smoothstep(4.6,7.1,length(vP)))*mix(.55,1.,smoothstep(-1.,4.,vP.y));
    vec3 li=vec3(1.,.965,.90)*max(k*.86+.14,0.)*.92*smoothstep(.30,.95,o)+mix(vec3(.05,.13,.19),vec3(.33,.40,.46),N.y*.5+.5)*o;
    float fr=.045+.955*pow(1.-nv,5.);
    vec3 col=alb*li+sky(vec3(R.x,abs(R.y),R.z))*fr*.55*o+vec3(1.,.98,.94)*smoothstep(.955,.985,dot(R,uKey))*.55*o;
    gl_FragColor=vec4(col,1.); return;
  }
  float c=(mix(.42,.66,vK)*dif+envL(R)*F)*ao;
  vec3 t=mix(vec3(.60,.86,1.24),vec3(1.34,.84,.32),vK);
  float rimG=pow(1.-max(dot(N,V),0.),2.6)*ao;
  gl_FragColor=vec4(t*(c*1.12+rimG*.10)*smoothstep(0.,.5,uNuc),1.);
}`

export const shellVert = /* glsl */`uniform float uRV; varying vec3 vN,vP; void main(){ vP=position*uRV; vN=position; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`
export const shellFrag = /* glsl */`
${ENV} uniform float uShell,uRed; varying vec3 vN,vP;
void main(){
  if(vP.y<0.) discard;
  float nv=abs(dot(normalize(vN),normalize(cameraPosition-vP)));
  float a=pow(1.-clamp(nv,0.,1.),3.4)*.55+.010;
  if(uDay>.5){ float e=pow(1.-clamp(nv,0.,1.),2.2); gl_FragColor=vec4(mix(vec3(.95,.98,1.),vec3(.80,.035,.015),uRed),clamp((e*.80+mix(.05,.13,uRed))*uShell,0.,1.)); return; }
  vec3 c=mix(vec3(.85),vec3(1.5,.085,.025),uRed);
  gl_FragColor=vec4(c*a*uShell,1.);
}`

// detector ring that unrolls into a graph: x = scattering angle, height = log10(cross section / Rutherford)
export const POSE = /* glsl */`
uniform float uUnroll;
vec3 pose(float th,float v){
  const float R=34.; float a=(th-90.)*0.017453293*R, k=(1.-uUnroll)/R;
  float x,z; if(k<1e-4){ x=-a; z=R; } else { x=-sin(k*a)/k; z=R-(1.-cos(k*a))/k; }
  float y=mix(2.,6.5,uUnroll)+(v+2.)*mix(7.,16.,uUnroll);
  return vec3(x,y,z);
}`
export const curveVert = /* glsl */`
${POSE}
attribute vec2 aA,aB; attribute float aSide,aEnd; uniform vec2 uRes; uniform float uW; varying float vT,vS;
void main(){
  vec4 a=projectionMatrix*viewMatrix*vec4(pose(aA.x,aA.y),1.), b=projectionMatrix*viewMatrix*vec4(pose(aB.x,aB.y),1.);
  vec2 d=normalize((b.xy/b.w-a.xy/a.w)*uRes+vec2(1e-6)), n=vec2(-d.y,d.x);
  vec4 p=mix(a,b,aEnd); p.xy+=(n*aSide+d*(aEnd*2.-1.)*.5)*uW/uRes*p.w; vT=mix(aA.x,aB.x,aEnd); vS=aSide; gl_Position=p;
}`
export const curveFrag = /* glsl */`
${ENV}
uniform float uDraw,uI,uRed,uDash; uniform vec3 uTint,uNight; varying float vT,vS;
void main(){
  if(vT>uDraw*182.||fract(vT/4.6)<uDash) discard;
  float e=smoothstep(1.,.45,abs(vS)); float tip=1.+3.*exp(-pow((uDraw*182.-vT)/3.,2.))*step(uDraw,.995);
  if(uDay>.5){ gl_FragColor=vec4(mix(uTint,BAD,uRed),smoothstep(1.,.62,abs(vS))*clamp(uI*1.06,0.,1.)); return; }
  vec3 c=mix(uNight,vec3(1.3,.07,.02),uRed);
  gl_FragColor=vec4(c*uI*e*tip,1.);
}`

// straight segments in world space with a width in pixels (grid, citation links, gap bars)
export const segVert = /* glsl */`
attribute vec3 aA,aB; attribute float aSide,aEnd,aPh; uniform vec2 uRes; uniform float uW,uGrow; varying float vS,vG;
void main(){
  float g=clamp(uGrow*1.6-aPh*.6,0.,1.); vec3 B=mix(aA,aB,g*g*(3.-2.*g));
  vec4 a=projectionMatrix*viewMatrix*vec4(aA,1.), b=projectionMatrix*viewMatrix*vec4(B,1.);
  a.w=max(a.w,.1); b.w=max(b.w,.1);
  vec2 d=normalize((b.xy/b.w-a.xy/a.w)*uRes+vec2(1e-6)), n=vec2(-d.y,d.x);
  vec4 p=mix(a,b,aEnd); p.xy+=n*aSide*uW/uRes*p.w; vS=aSide; vG=g; gl_Position=p;
}`
export const segFrag = /* glsl */`${ENV} uniform vec3 uCol; uniform float uI; varying float vS,vG; void main(){ if(uDay>.5){ float re=step(uCol.g,.5); gl_FragColor=vec4(mix(vec3(.02,.10,.20),BAD,re),clamp(uI*mix(2.1,1.15,re),0.,1.)*step(.001,vG)*smoothstep(1.,.5,abs(vS))); return; } gl_FragColor=vec4(uCol*uI*step(.001,vG)*smoothstep(1.,.3,abs(vS)),1.); }`

// measured points: billboards that fall onto the graph
export const dataVert = /* glsl */`
${POSE}
attribute vec2 aD; attribute float aPh; uniform float uData; varying vec2 vQ; varying float vO;
void main(){
  float t=clamp(uData*2.2-aPh*1.2,0.,1.), k=1.-pow(1.-t,3.); vO=smoothstep(0.,.25,t); vQ=position.xy;
  vec4 p=viewMatrix*vec4(pose(aD.x,aD.y)+vec3(0.,(1.-k)*34.,0.),1.); p.xy+=position.xy*.72*(1.+(1.-k)*.6); gl_Position=projectionMatrix*p;
}`
export const dataFrag = /* glsl */`${ENV} uniform float uI; varying vec2 vQ; varying float vO; void main(){ float r=length(vQ); if(r>1.) discard; float c=smoothstep(1.,.86,r); float core=smoothstep(.66,.56,r); if(uDay>.5){ core=smoothstep(.76,.66,r); gl_FragColor=vec4(mix(vec3(.93,.95,.955),INK,core),c*vO*uI); return; } gl_FragColor=vec4(vec3(core*1.0*uI*vO),c*vO*min(uI*1.4,1.)); }`

export const starVert = /* glsl */`
attribute vec2 aS; attribute vec4 aG; uniform float uGal; uniform vec3 uGC,uGA,uGB; uniform float uPx,uStars,uTime,uFocus,uHi; varying float vA,vB; varying vec3 vCol,vN;
void main(){
  float gk=clamp(uGal*1.5-aS.x*.5,0.,1.); gk=gk*gk*(3.-2.*gk);                       // each star leaves the spiral at its own moment
  float ga=aG.y+uTime*.004; vec3 gp=uGC+(uGA*cos(ga)+uGB*sin(ga))*aG.x*225.+cross(uGA,uGB)*aG.z*225.;
  vec4 v=viewMatrix*vec4(mix(position,gp,gk),1.); float d=-v.z; gl_Position=projectionMatrix*v;
  vec3 q=normalize(position); float s1=smoothstep(-.42,.42,dot(q,vec3(.768,0.,.640))), s2=smoothstep(-.40,.40,dot(q,vec3(-.399,.780,.480)));
  vCol=mix(mix(vec3(.0,.24,.27),vec3(.60,.27,.0),s1),mix(vec3(.02,.13,.50),vec3(.30,.05,.36),s1),s2);     // daylight: colour = place on the map
  vCol=mix(vCol,mix(vec3(.62,.27,.01),vec3(.03,.13,.42),smoothstep(.06,.26,aG.x)),gk);
  float c=aS.y;                                                  // citations, 0..1 (log)
  float s=(1.05+4.6*c*c)*uPx*(330./max(d,1.));
  float core=max(s,1.25*uPx);
  float blur=clamp(abs(1./max(d,1.)-1./uFocus)*260.,0.,15.)*uPx*step(d,uFocus);
  float haze=step(aS.x,.035)*gk; core=mix(core,30.*uPx,haze); blur*=1.-gk;
  gl_PointSize=min(core+blur,64.*uPx); vB=blur/(core+blur);
  float tw=.86+.14*sin(uTime*(.6+aS.x*1.7)+aS.x*90.);
  float dim=min(s/core,1.); dim*=dim;
  vA=uStars*tw*(.16+1.9*c*c)*mix(.45,1.,dim)*pow(core/(core+blur),2.1)*smoothstep(2.,12.,d);
  vec3 arm=mix(vec3(1.35,.84,.44),mix(vec3(.40,.70,1.55),mix(vec3(1.15,1.05,.95),vec3(1.15,.52,1.05),step(.5,fract(aS.x*91.))),step(.80,fract(aS.x*37.))),smoothstep(.08,.38,aG.x));
  vN=mix(vec3(.80,.92,1.10)*mix(vec3(1.),vCol*4.2+.10,.72),arm,gk);
  vA=mix(vA,uStars*tw*(haze>.5?.014*(1.7-aG.x):(.34+1.5*c*c)*(.70+.9*exp(-aG.x*3.))),gk);
}`
export const starFrag = /* glsl */`uniform float uDay; varying float vA,vB; varying vec3 vCol,vN; void main(){ float r=length(gl_PointCoord*2.-1.); float s=max(exp(-r*r*4.5)-.0112,0.), b=smoothstep(1.,.86,r)*(.55+.45*smoothstep(.4,1.,r)); if(uDay>.5){ gl_FragColor=vec4(vCol,clamp(vA*1.5*mix(smoothstep(1.,.45,r)*.9,smoothstep(1.,.9,r)*.5,vB),0.,.92)); return; } gl_FragColor=vec4(vN*vA*mix(s,b,vB),1.); }`

export const postFrag = /* glsl */`
uniform sampler2D tA; uniform float uT,uExpo,uGrain,uScrim,uDay,uFlash; uniform vec2 uRes; varying vec2 vUv;
float h21(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; return float(v.x>>8)/16777216.; }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){
  if(uDay>.5){                              // no curve, no grain: what is lit is what is shown. Mist instead of shade behind text
    vec3 d=max(texture2D(tA,vUv).rgb,0.); vec3 mist=vec3(.86,.89,.90);
    d=mix(d,mist,uScrim*.90*(1.-smoothstep(.34,.66,vUv.x))); d=mix(d,mist,clamp((1.12-uExpo)*1.25,0.,.9));
    d=mix(d,1.-exp(-d*1.9),smoothstep(.75,1.3,max(d.r,max(d.g,d.b)))*.6);
    d=mix(d,vec3(.93,.74,.42),uFlash*.9); d=pow(clamp(d,0.,1.),vec3(1./2.2)); d+=(h21(uvec3(gl_FragCoord.xy,7u))-.5)/255.; gl_FragColor=vec4(d,1.); return;
  }
  vec2 q=vUv-.5; vec3 c=min(texture2D(tA,vUv).rgb,vec3(40.))*uExpo;
  c*=1.-.62*smoothstep(.18,.78,dot(q*vec2(1.,.8),q*vec2(1.,.8))*2.2);
  c*=mix(1.,.05+.95*smoothstep(.46,.72,vUv.x),uScrim);                    // light falls off behind the text
  c=mix(c,vec3(.62,.30,.075)*(1.-.9*dot(q,q)),uFlash*.94);                                     // passing through a star
  c=aces(c); float l=dot(c,vec3(.3,.59,.11));
  c*=mix(vec3(.90,.98,1.08),vec3(1.02,1.,.965),smoothstep(.02,.6,l));        // cool shadows, warm highlights
  c=pow(max(c,0.),vec3(1./2.2));
  uint f=uint(uT*24.); uvec2 g=uvec2(vUv*uRes/1.25);
  float n=h21(uvec3(g,f))+h21(uvec3(g,f+4099u))-1.;
  c+=n*uGrain*(.35+1.1*sqrt(l)*(1.-l)); gl_FragColor=vec4(c,1.);
}`
