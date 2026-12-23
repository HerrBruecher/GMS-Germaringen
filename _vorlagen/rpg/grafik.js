/* =====================================================================
   WiKi Quest – Grafikstufen „Mittel“ und „Hoch“ (WebGL2)
   Sprites haben Farbe und Normalen. Erst entsteht ein Bild mit beidem, dann rechnet ein Shader das Licht.
   ===================================================================== */
const ATLAS=/*ATLAS*/;
const GRAFIK={stufe:1, namen:['Niedrig','Mittel','Hoch'], pfad:'wiki-quest-grafik/', bilder:{}, kaputt:false, verlust:0};
/* Stimmung je Welt: umg = Umgebungslicht, sonne = Farbe des Hauptlichts, r = Richtung, nebel = Farbe+Stärke, punkt = Schwebeteilchen */
const STIMMUNG={
  baum:{umg:[.38,.42,.62],sonne:[1.0,.80,.50],r:[-.62,.62,.10],nebel:[1,.82,.5,.10],strahl:.16,punkt:[1,.85,.45],licht:.6},
  kaktus:{umg:[.38,.31,.50],sonne:[.86,.56,.32],r:[-.72,.5,.18],nebel:[1,.62,.36,.12],strahl:.10,punkt:[1,.8,.5],licht:.6},
  tanne:{umg:[.30,.40,.62],sonne:[.42,.66,.74],r:[.5,.7,.12],nebel:[.3,.62,.72,.20],strahl:.20,punkt:[.75,1,.45],licht:1.15},
  kristall:{umg:[.36,.32,.60],sonne:[.36,.32,.56],r:[-.3,.9,.2],nebel:[.42,.28,.8,.16],strahl:0,punkt:[.75,.6,1],licht:1.9},
  schilf:{umg:[.36,.46,.54],sonne:[.60,.66,.46],r:[.6,.6,.2],nebel:[.5,.72,.62,.30],strahl:.12,punkt:[.8,1,.6],licht:1.1},
  saeule:{umg:[.38,.36,.62],sonne:[.62,.46,.42],r:[-.66,.58,.16],nebel:[1,.66,.8,.14],strahl:.14,punkt:[1,.92,.8],licht:.6},
  basalt:{umg:[.42,.28,.42],sonne:[.74,.36,.26],r:[.4,.62,.4],nebel:[1,.32,.14,.18],strahl:0,punkt:[1,.55,.2],licht:1.25}
};
function grafikBild(n){ return GRAFIK.bilder[n]??=new Promise((ok,nein)=>{ const b=new Image(); b.onload=()=>ok(b); b.onerror=()=>{ delete GRAFIK.bilder[n]; nein(new Error(n)); }; b.src=GRAFIK.pfad+n+'.webp'; }); }
const grafikVorladen=()=>{ if(GRAFIK.stufe&&location.protocol!=='file:') for(const n of ['figuren_f','figuren_n']) grafikBild(n).catch(()=>{}); };

async function malerBauen(leinwand,VW,VH,hind,fluessig,M){
  const [bf,bn,bb]=await Promise.all(['figuren_f','figuren_n','boden_'+hind].map(grafikBild));
  const gl=leinwand.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'}); if(!gl) throw new Error('kein WebGL2');
  const F=1.5, W=Math.round(VW*F), H=Math.round(VH*F); // 48 Pixel je Feld
  const st=STIMMUNG[hind];
  const shader=(v,f)=>{ const p=gl.createProgram(); for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){ const o=gl.createShader(t); gl.shaderSource(o,'#version 300 es\nprecision highp float;precision highp sampler2D;\n'+s); gl.compileShader(o); if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost()) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(p,o); } gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p)); const u={}; const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS); for(let i=0;i<n;i++){ const q=gl.getActiveUniform(p,i).name.replace('[0]',''); u[q]=gl.getUniformLocation(p,q); } return {p,u}; };
  const tex=(quelle,w,h,filter,wrap)=>{ const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE); gl.pixelStorei(gl.UNPACK_ALIGNMENT,1); if(quelle instanceof Uint8Array) gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,quelle); else if(quelle) gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,quelle); else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null); for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,filter],[gl.TEXTURE_MAG_FILTER,filter],[gl.TEXTURE_WRAP_S,wrap],[gl.TEXTURE_WRAP_T,wrap]]) gl.texParameteri(gl.TEXTURE_2D,k,v); return t; };
  const N=gl.NEAREST, L=gl.LINEAR, C=gl.CLAMP_TO_EDGE;
  const ziel=(w,h,filter,n=1)=>{ const f=gl.createFramebuffer(), t=[]; gl.bindFramebuffer(gl.FRAMEBUFFER,f); for(let i=0;i<n;i++){ t.push(tex(null,w,h,filter,C)); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t[i],0); } return {f,t,w,h}; };
  const karte=new Uint8Array(M.W*M.H*4); for(let i=0;i<M.W*M.H;i++){ karte[i*4]=M.t[i]===1?255:0; karte[i*4+1]=M.t[i]===2?255:0; karte[i*4+2]=M.varianten[i]*80; karte[i*4+3]=255; }
  const T_={f:tex(bf,0,0,N,C),n:tex(bn,0,0,N,C),b:tex(bb,0,0,N,C),k:tex(karte,M.W,M.H,L,C)};
  const G=ziel(W,H,N,2), lit=ziel(W,H,L), b1=ziel(W>>2,H>>2,L), b2=ziel(W>>2,H>>2,L);
  const RAUSCH=`float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){return vn(p)*.5+vn(p*2.03+7.)*.3+vn(p*4.1+3.)*.2;}`;
  const VOLL='out vec2 v;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);v=p*.5+.5;gl_Position=vec4(p,0,1);}';
  const art=['wasser','tiefwasser','sumpf','lava','himmel'].indexOf(fluessig);
  /* --- Boden, Ufer und Flüssigkeit --- */
  const sBoden=shader(VOLL,`in vec2 v;uniform sampler2D b,k;uniform vec2 kam,gr,welt;uniform float t;layout(location=0) out vec4 o;layout(location=1) out vec4 n;${RAUSCH}
    float nass(vec2 p){vec2 q=p+vec2(vn(p*2.3)-.5,vn(p*2.3+9.)-.5)*.42+vec2(vn(p*7.)-.5,vn(p*7.+5.)-.5)*.12;return texture(k,q/welt).g;}
    void main(){vec2 px=floor(vec2(v.x,1.-v.y)*gr)+kam;vec2 p=(px+.5)/48.;vec4 ka=texture(k,p/welt);
      float m=nass(p);vec2 tx=mod(px,384.);
      float weg=smoothstep(.0,.02,fb(p*.33+4.)-.56+(vn(p*5.)-.5)*.10+ka.r*.0);
      vec2 uv=(tx+.5+vec2(weg*384.,0.))/768.;vec3 c=texture(b,uv).rgb;vec3 q=texture(b,uv+vec2(0.,.5)).rgb;float lx=q.b<.04?0.:q.b;vec2 nn=q.xy*2.-1.;
      c*=1.-.38*smoothstep(.15,.95,ka.r);c*=.93+.14*vn(p*.6+20.);float rand=smoothstep(.22,.5,m);c=mix(c,c*vec3(.62,.6,.62),rand*.75);
      if(m>.5){float tief=smoothstep(.5,.95,m);float ob=nass(p-vec2(0.,.34));
        vec2 f=p*vec2(1.6,2.6);float w1=vn(f+vec2(t*.35,t*.22)),w2=vn(f*1.9-vec2(t*.4,-t*.18)),w=w1*.6+w2*.4;nn=vec2(w1-w2,(w-.5)*1.4)*.55;lx=0.;
        ${[
        `c=mix(vec3(.20,.62,.80),vec3(.06,.26,.56),tief);c+=vec3(.35,.5,.45)*smoothstep(.68,.74,w)*.55;c=mix(c,vec3(.03,.16,.42),smoothstep(.34,.28,w)*.35);`,
        `c=mix(vec3(.14,.34,.62),vec3(.04,.07,.26),tief);float g=smoothstep(.70,.76,w);c+=vec3(.25,.55,.9)*g*.7;lx=g*.5;`,
        `c=mix(vec3(.30,.42,.20),vec3(.10,.20,.16),tief);float bl=smoothstep(.60,.63,vn(p*1.3+vec2(t*.03,0.)));c=mix(c,vec3(.36,.52,.22)*(.8+.4*vn(p*9.)),bl*.8);c+=vec3(.2,.25,.12)*smoothstep(.7,.75,w)*.5;`,
        `float r=vn(p*1.7+vec2(t*.10,t*.07)),s=vn(p*3.4-vec2(t*.13,t*.05));float ri=smoothstep(.10,.0,abs(r*.6+s*.4-.5));c=mix(vec3(.62,.10,.04),vec3(1.,.42,.06),clamp(ri*1.2+tief*.25,0.,1.));c=mix(c,vec3(1.,.88,.42),smoothstep(.6,1.,ri));float kr=smoothstep(.56,.62,vn(p*2.2+vec2(t*.05,3.)));c=mix(c,vec3(.20,.07,.08),kr*.85);lx=mix(.95,.12,kr);`,
        `vec2 h=px/48.*vec2(1.,1.4);float wo=fb(h*.42+vec2(t*.05,0.)),w3=fb(h*.9+vec2(t*.09,5.));c=mix(vec3(.24,.40,.80),vec3(.50,.66,.96),vn(h*.2+3.));c=mix(c,vec3(1.,.86,.92),smoothstep(.46,.66,wo)*.85);c=mix(c,vec3(1.),smoothstep(.55,.72,w3)*.6);nn=vec2(0.);lx=.28;`][art]}
        ${art===4?'':'float sch=smoothstep(.60,.5,m+(vn(p*6.+t*.5)-.5)*.10+sin(t*1.3+p.x*3.)*.012);'+(art===3?'c=mix(c,vec3(1.,.9,.5),sch*.8);':'c=mix(c,'+(art===2?'vec3(.52,.62,.34)':'vec3(.86,.96,1.)')+',sch*.75);')}
        if(ob<.5){float wd=smoothstep(.5,.36,ob);vec3 bk=mix(vec3(.30,.22,.20),vec3(.14,.10,.16),wd)*(.7+.6*vn(px/vec2(7.,3.)));${art===4?'bk=mix(vec3(.86,.88,1.),vec3(.52,.56,.86),wd)*(.85+.25*vn(px/vec2(9.,4.)));':art===3?'bk=mix(vec3(.30,.18,.18),vec3(.8,.26,.08),1.-wd);':''}c=bk;nn=vec2((vn(px/6.)-.5)*.8,.75);lx=0.;}
      }
      o=vec4(c,1.);n=vec4(nn*.5+.5,lx,0.);}`);
  /* --- Sprites --- */
  const ST=13; // x,y,u,v,basis,sin,cos,r,g,b,blitz,leucht,sicht
  const VS_=`layout(location=0) in vec2 a;layout(location=1) in vec2 u;layout(location=2) in vec3 d;layout(location=3) in vec3 f;layout(location=4) in vec3 e;uniform vec2 gr;out vec2 uv;out vec3 di;out vec3 fa;out vec3 ef;void main(){uv=u;di=d;fa=f;ef=e;gl_Position=vec4(a.x/gr.x*2.-1.,1.-a.y/gr.y*2.,0,1);}`;
  const sSprite=shader(VS_,`in vec2 uv;in vec3 di;in vec3 fa;in vec3 ef;uniform sampler2D a,b;uniform vec2 gr;uniform vec4 pl;layout(location=0) out vec4 o;layout(location=1) out vec4 n;
    float bayer(vec2 p){ivec2 i=ivec2(p)&3;int k=i.x+i.y*4;float m[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);return (m[k]+.5)/16.;}
    void main(){ivec2 q=ivec2(floor(uv));vec4 c=texelFetch(a,q,0);if(c.a<.5)discard;vec2 s=vec2(gl_FragCoord.x,gr.y-gl_FragCoord.y);
      float si=ef.z;if(si<0.){si=1.;if(di.x>pl.y+2.){vec2 r=(s-pl.zw)/vec2(34.,40.);si=clamp(dot(r,r)*1.1-.15,.12,1.);}}
      if(si<bayer(s))discard;vec4 m=texelFetch(b,q,0);vec2 k=m.xy*2.-1.;k=vec2(k.x*di.z-k.y*di.y,k.x*di.y+k.y*di.z);
      o=vec4(mix(c.rgb*fa,vec3(1.),ef.x),1.);n=vec4(k*.5+.5,max(max(m.z<.04?0.:m.z,ef.y),ef.x*.7),clamp((di.x-s.y)/128.,0.,1.));}`);
  const sSchatten=shader(VS_,`in vec2 uv;in vec3 di;in vec3 fa;in vec3 ef;uniform sampler2D a;out vec4 o;void main(){if(di.x<-900.){vec2 r=uv;float d=dot(r,r);if(d>1.)discard;o=vec4(0.,0.,.03,fa.x*smoothstep(1.,.55,d));return;}if(texelFetch(a,ivec2(floor(uv)),0).a<.5)discard;o=vec4(.02,.01,.08,fa.x);}`);
  /* --- Licht --- */
  const ML=22;
  const sLicht=shader(VOLL,`in vec2 v;uniform sampler2D a,b;uniform vec2 kam,gr;uniform float t;uniform int nl,hoch;uniform vec4 lp[${ML}];uniform vec3 lf[${ML}];uniform vec3 umg,so,ri;uniform vec4 ne;out vec4 o;${RAUSCH}
    void main(){vec2 s=vec2(gl_FragCoord.x,gr.y-gl_FragCoord.y);ivec2 q=ivec2(gl_FragCoord.xy);vec3 c=texelFetch(a,q,0).rgb;vec4 m=texelFetch(b,q,0);float h=m.w*128.;vec3 N=vec3(m.x*2.-1.,0.,m.y*2.-1.);N.y=sqrt(max(.02,1.-N.x*N.x-N.z*N.z));vec3 P=vec3(s.x,h,s.y+h);float lx=m.z;
      if(hoch==0){float d=max(0.,dot(N,normalize(vec3(-.5,.72,.42))));vec3 l=vec3(.50,.50,.58)+vec3(.72,.69,.60)*d;o=vec4((c*mix(l,vec3(1.12),lx))*.72,1.);return;}
      vec2 w=(vec2(P.x,P.z)+kam)/48.;vec3 L=normalize(vec3(ri.x,ri.y,ri.z));float wo=mix(.62,1.,smoothstep(.36,.60,fb(w*.16+vec2(t*.02,t*.012))));
      float d=max(0.,dot(N,L));vec3 l=umg*(.78+.22*N.y)+so*d*wo;
      vec3 V=vec3(0.,.67,.74);if(h>1.){float rim=pow(1.-max(0.,dot(N,V)),2.5)*max(0.,dot(N,normalize(vec3(L.x,.35,-.6)))+.25);l+=so*rim*1.5;}
      vec3 pt=vec3(0.);for(int i=0;i<nl;i++){vec3 r=vec3(lp[i].x,lp[i].z,lp[i].y)-P;r.y*=1.;float e=length(r)/lp[i].w;if(e>=1.)continue;float f=(1.-e*e);f*=f;float g=max(0.,dot(N,normalize(r)))*.8+.2;pt+=lf[i]*f*g;}l+=pt/(1.+dot(pt,vec3(.33))*.75)*mix(1.,.5,clamp(dot(l,vec3(.33))*1.4-.4,0.,1.))*(1.15-.65*dot(c,vec3(.33)));
      float st=(vn(s*.9)-.5)*.05;l=floor((l+st)*14.+.5)/14.;
      vec3 k=c*l*1.06;k=mix(k,c*1.55+.04,lx);
      float nb=fb(w*vec2(.22,.4)+vec2(t*.035,-t*.012));k=mix(k,ne.rgb*(umg+so*.6),ne.a*smoothstep(.35,.8,nb)*(1.-.75*lx)*(1.-m.w*.6));
      o=vec4(k*.5,1.);}`);
  const sHell=shader(VOLL,`in vec2 v;uniform sampler2D a;uniform vec2 px;out vec4 o;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=texture(a,v+px*(vec2(i&1,i>>1)*2.-1.)).rgb*.5;float h=max(c.r,max(c.g,c.b));o=vec4(c*smoothstep(.92,1.45,h),1.);}`);
  const sWeich=shader(VOLL,`in vec2 v;uniform sampler2D a;uniform vec2 px;out vec4 o;void main(){vec3 c=texture(a,v).rgb*.2;for(int i=1;i<5;i++){float g=float[5](0.,.17,.12,.07,.04)[i];c+=(texture(a,v+px*(float(i)*1.4)).rgb+texture(a,v-px*(float(i)*1.4)).rgb)*g;}o=vec4(c,1.);}`);
  const sBild=shader(VOLL,`in vec2 v;uniform sampler2D a,b;uniform int hoch;uniform float t,str;uniform vec2 kam;uniform vec3 so;out vec4 o;${RAUSCH}
    void main(){vec3 c=texture(a,v).rgb;if(hoch==0){o=vec4(c/.72*.98,1.);return;}c*=2.;c+=texture(b,v).rgb*1.15;
      vec2 u=vec2(v.x*1.6,1.-v.y);float x=u.x+u.y*.55+kam.x*.0009;float s=smoothstep(.52,.86,vn(vec2(x*5.,t*.05)))*.6+smoothstep(.55,.9,vn(vec2(x*13.,t*.07+5.)))*.4;c+=so*s*str*smoothstep(1.,.1,u.y);
      vec2 r=v-.5;c*=1.-dot(r,r)*.75;c=c/(1.+max(vec3(0.),c-.72)*.75);float g=dot(c,vec3(.3,.59,.11));c=mix(vec3(g),c,1.08);c=mix(c,c*c*(3.-2.*c),.30);o=vec4(c,1.);}`);
  const vao=gl.createVertexArray(), puffer=gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER,puffer); [[0,2,0],[1,2,2],[2,3,4],[3,3,7],[4,3,10]].forEach(([l,n,o])=>{ gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l,n,gl.FLOAT,false,ST*4,o*4); });
  const leer=gl.createVertexArray(); let D=new Float32Array(ST*6*2500), nS=0, E=new Float32Array(ST*6*900), nE=0, lichter=[], kx=0, ky=0, zeit=0, hoch=1, pl=[0,-1e4,0,0], tot=false;
  leinwand.addEventListener('webglcontextlost',e=>{ e.preventDefault(); tot=true; });
  const setz=(P,k,x,y,u,v,b,si,co,f,e)=>{ P[k]=x;P[k+1]=y;P[k+2]=u;P[k+3]=v;P[k+4]=b;P[k+5]=si;P[k+6]=co;P[k+7]=f[0];P[k+8]=f[1];P[k+9]=f[2];P[k+10]=e[0];P[k+11]=e[1];P[k+12]=e[2]; };
  const WEISS=[1,1,1];
  const maler={W,H,F, get tot(){return tot;},
    neu(x,y,t,stufe){ kx=Math.round(x*F); ky=Math.round(y*F); zeit=t; hoch=stufe===2?1:0; nS=nE=0; lichter=[]; },
    held(x,y){ pl=[0,Math.round(y*F-ky),Math.round(x*F-kx),Math.round((y-9)*F-ky)]; },
    /* x,y = Fußpunkt in Spielkoordinaten; o: flip, dreh, gross, h (Höhe über Boden), farbe, blitz, leucht, sicht (-1 = blendet um WiKi aus), basis, schatten */
    sprite(name,i,x,y,o={}){ const a=ATLAS.s[name]; if(!a) return; const q=a[((i|0)%a.length+a.length)%a.length], g=o.gross||1, X=Math.round(x*F-kx), Yb=Math.round(y*F-ky), Y=Yb-Math.round((o.h||0)*F), fl=o.flip?-1:1;
      const l=-q[4]*g, r=(q[2]-q[4])*g, ob=-q[5]*g, un=(q[3]-q[5])*g; if(X+Math.max(-l,r)*1.5<0||X-Math.max(-l,r)*1.5>W||Y+un+90<0||Y+ob-60>H) return;
      const si=Math.sin(o.dreh||0), co=Math.cos(o.dreh||0), ec=[[l,ob,q[0],q[1]],[r,ob,q[0]+q[2],q[1]],[l,un,q[0],q[1]+q[3]],[r,un,q[0]+q[2],q[1]+q[3]]], f=o.farbe||WEISS, e=[o.blitz||0,o.leucht||0,o.sicht??1], b=Yb+(o.basis||0)*F;
      if(nS<14900) for(const k of [0,1,2,2,1,3]){ const [p,s,u,v]=ec[k], P=p*fl; setz(D,nS*ST,X+P*co-s*si,Y+P*si+s*co,u,v,b,si,co,f,e); nS++; }
      if(o.schatten!==0&&!o.dreh&&nE<5300){ const s=o.schatten||1, br=Math.min(40,(r-l)*.42), ho=[0,0,1];
        for(const k of [0,1,2,2,1,3]){ const u=k%2?1:-1, v=k>1?1:-1; setz(E,nE*ST,X+u*br,Yb+v*br*.42,u,v,-999,0,1,[.34*s,0,0],ho); nE++; }
        if(hoch&&o.wurf!==0){ const sx=-st.r[0]*1.05, sy=.30; for(const k of [0,1,2,2,1,3]){ const [p,z,u,v]=ec[k], hh=Math.max(0,-z); setz(E,nE*ST,X+p*fl+hh*sx,Yb+(z>0?z*.4:-hh*sy),u,v,0,0,1,[.30*s,0,0],ho); nE++; } } } },
    punkt(x,y,f,gr=2,leucht=1,h=0,sicht=1){ if(nS>=14900) return; const q=ATLAS.s.weiss[0], X=Math.round(x*F-kx), Y=Math.round((y-h)*F-ky), g=gr*F/2; if(X<-9||X>W+9||Y<-9||Y>H+9) return; for(const k of [0,1,2,2,1,3]){ const u=k%2, v=k>1?1:0; setz(D,nS*ST,X+(u*2-1)*g,Y+(v*2-1)*g,q[0]+u*4,q[1]+v*4,Y+h*F,0,1,f,[0,leucht,sicht]); nS++; } },
    licht(x,y,h,r,f,s=1){ const X=x*F-kx, Y=y*F-ky; r*=F; if(X<-r||X>W+r||Y<-r||Y>H+r) return; lichter.push([X,Y,h*F,r,f[0]*s,f[1]*s,f[2]*s,Math.hypot(X-W/2,Y-H/2)-r*.5]); },
    fertig(){ if(tot) return;
      const an=(z,s)=>{ gl.bindFramebuffer(gl.FRAMEBUFFER,z?z.f:null); gl.viewport(0,0,z?z.w:leinwand.width,z?z.h:leinwand.height); gl.useProgram(s.p); }, bin=(i,t,u)=>{ gl.activeTexture(gl.TEXTURE0+i); gl.bindTexture(gl.TEXTURE_2D,t); gl.uniform1i(u,i); }, voll=()=>{ gl.bindVertexArray(leer); gl.drawArrays(gl.TRIANGLES,0,3); };
      const zt=zeit%1000;
      let s=sBoden; an(G,s); gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]); gl.disable(gl.BLEND); bin(0,T_.b,s.u.b); bin(1,T_.k,s.u.k); gl.uniform2f(s.u.kam,kx,ky); gl.uniform2f(s.u.gr,W,H); gl.uniform2f(s.u.welt,M.W,M.H); gl.uniform1f(s.u.t,zt); voll();
      gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER,puffer);
      if(nE){ s=sSchatten; an(G,s); gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.NONE]); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA); bin(0,T_.f,s.u.a); gl.uniform2f(s.u.gr,W,H); gl.bufferData(gl.ARRAY_BUFFER,E.subarray(0,nE*ST),gl.STREAM_DRAW); gl.drawArrays(gl.TRIANGLES,0,nE); gl.disable(gl.BLEND); }
      s=sSprite; an(G,s); gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]); bin(0,T_.f,s.u.a); bin(1,T_.n,s.u.b); gl.uniform2f(s.u.gr,W,H); gl.uniform4f(s.u.pl,...pl); gl.bufferData(gl.ARRAY_BUFFER,D.subarray(0,nS*ST),gl.STREAM_DRAW); gl.drawArrays(gl.TRIANGLES,0,nS);
      lichter.sort((a,b)=>a[7]-b[7]); lichter.length=Math.min(ML,lichter.length); const lp=new Float32Array(ML*4), lf=new Float32Array(ML*3); lichter.forEach((l,i)=>{ lp.set(l.slice(0,4),i*4); lf.set(l.slice(4,7),i*3); });
      s=sLicht; an(lit,s); bin(0,G.t[0],s.u.a); bin(1,G.t[1],s.u.b); gl.uniform2f(s.u.kam,kx,ky); gl.uniform2f(s.u.gr,W,H); gl.uniform1f(s.u.t,zt); gl.uniform1i(s.u.hoch,hoch); gl.uniform1i(s.u.nl,hoch?lichter.length:0); gl.uniform4fv(s.u.lp,lp); gl.uniform3fv(s.u.lf,lf); gl.uniform3f(s.u.umg,...st.umg); gl.uniform3f(s.u.so,...st.sonne); gl.uniform3f(s.u.ri,...st.r); gl.uniform4f(s.u.ne,...st.nebel); voll();
      if(hoch){ s=sHell; an(b1,s); bin(0,lit.t[0],s.u.a); gl.uniform2f(s.u.px,1/W,1/H); voll(); s=sWeich; for(let i=0;i<2;i++){ an(b2,s); bin(0,b1.t[0],s.u.a); gl.uniform2f(s.u.px,(1+i)/b1.w,0); voll(); an(b1,s); bin(0,b2.t[0],s.u.a); gl.uniform2f(s.u.px,0,(1+i)/b1.h); voll(); } }
      s=sBild; an(null,s); bin(0,lit.t[0],s.u.a); bin(1,b1.t[0],s.u.b); gl.activeTexture(gl.TEXTURE0); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,N); gl.uniform1i(s.u.hoch,hoch); gl.uniform1f(s.u.t,zt); gl.uniform1f(s.u.str,st.strahl); gl.uniform2f(s.u.kam,kx,ky); gl.uniform3f(s.u.so,...st.sonne); voll(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,lit.t[0]); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,L);
    },
    weg(){ gl.getExtension('WEBGL_lose_context')?.loseContext(); }
  };
  return maler;
}
