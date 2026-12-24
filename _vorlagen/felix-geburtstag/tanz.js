/* =====================================================================
   Tanzsequenz: alle feiern Felix. Echtzeit-3D mit denselben Modellen wie im Level.
   Aufruf: FelixTanz(canvas,{tanz:[…],tier,zeige,schluss,sfx,takt}) → {stopp,ende}
   ===================================================================== */
import {T,M,G,an,kugel,rohr,zyl,kiste,FEIN} from './grafik/kern.js';
import * as F from './grafik/figuren.js'; import {PARTY,FEST,LAUNE} from './grafik/party.js'; import {kalkulon} from './grafik/kalkulon.js';
const PI=Math.PI, BUNT=['#ff4d8d','#ffd23f','#4fc3ff','#7ddc5a','#a56bff','#ff8a2b'], glatt=t=>{ t=Math.max(0,Math.min(1,t)); return t*t*(3-2*t); }, mix=(a,b,t)=>a+(b-a)*t;

/* ---------- Ein Material für alle Figuren: Farben und Eigenschaften stecken in den Eckpunkten ---------- */
const LICHT={lp:{value:[0,1,2].map(()=>new T.Vector3())},lf:{value:[0,1,2].map(()=>new T.Vector3())},hell:{value:1}};
const FIGMAT=new T.ShaderMaterial({side:T.DoubleSide,uniforms:LICHT,vertexShader:`attribute vec3 lok,c1,c2,c3;attribute vec4 e1;attribute vec2 e2;varying vec3 vN,vP,vW,a,b,d;varying vec4 q;varying vec2 r;
  void main(){vP=lok;a=c1;b=c2;d=c3;q=e1;r=e2;mat4 m=modelMatrix;
  #ifdef USE_INSTANCING
  m=modelMatrix*instanceMatrix;
  #endif
  vec4 w=m*vec4(position,1.);vW=w.xyz;vN=mat3(m)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`precision highp float;varying vec3 vN,vP,vW,a,b,d;varying vec4 q;varying vec2 r;uniform vec3 lp[3],lf[3];uniform float hell;
  float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
  void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(cameraPosition-vW);float f=n(vP*q.x*20.)*.6+n(vP*q.x*44.+3.)*.4;float t=smoothstep(.5-q.y,.5+q.y,f);
   vec3 A=a*a,c=mix(A,b*b,t);c=mix(c,d*d,clamp(-N.y*.5+.05,0.,.6));
   vec3 L=normalize(vec3(-.35,.75,.62));float di=max(0.,dot(N,L));vec3 l=vec3(.30,.26,.44)*hell+vec3(.86,.78,.72)*di*hell;
   for(int i=0;i<3;i++){vec3 R=lp[i]-vW;float e=dot(R,R);l+=lf[i]*(.25+.75*max(0.,dot(N,normalize(R))))/(1.+e*.09);}
   vec3 k=c*l;float s=pow(max(0.,dot(N,normalize(L+V))),36.);k+=q.w*smoothstep(.2,.7,s)*.55;float rim=pow(1.-max(0.,dot(N,V)),3.);k+=rim*(lf[0]*.16+lf[1]*.12)*max(0.,.6-N.z*.4);
   k=mix(k,c*1.25+.03,q.z);k=k/(1.+max(vec3(0.),k-.75)*.6);gl_FragColor=vec4(pow(clamp(k,0.,1.),vec3(1./2.2)),1.);}`});
/* Viele Einzelteile → ein Netz. bezug = Matrix, in deren Raum das Ergebnis liegt */
function backen(teile,bezug){
  const inv=new T.Matrix4().copy(bezug).invert(), P=[],N=[],K=[],C=[[],[],[]],E1=[],E2=[],I=[]; const v=new T.Vector3(), nm=new T.Matrix3(), m=new T.Matrix4(); let o=0;
  for(const t of teile){ const g=t.geometry, p=g.attributes.position, q=g.attributes.normal, u=t.material.uniforms; m.multiplyMatrices(inv,t.matrixWorld); nm.getNormalMatrix(m); const spiegel=m.determinant()<0;
    const far=[u.c1,u.c2,u.c3].map(c=>{ const s=c.value.clone().convertLinearToSRGB(); return [s.r,s.g,s.b].map(z=>Math.round(z*255)); });
    for(let i=0;i<p.count;i++){ v.fromBufferAttribute(p,i); K.push(v.x,v.y,v.z); v.applyMatrix4(m); P.push(v.x,v.y,v.z); v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize(); N.push(v.x*127,v.y*127,v.z*127); far.forEach((f,j)=>C[j].push(...f)); E1.push(Math.min(255,u.ns.value/20*255),u.nk.value*255,u.glow.value*255,Math.min(1,u.glanz.value)*255); E2.push(0,0); }
    const ix=g.index; const n=ix?ix.count:p.count; for(let i=0;i<n;i+=3){ const x=[0,1,2].map(z=>o+(ix?ix.getX(i+z):i+z)); if(spiegel) x.reverse(); I.push(...x); } o+=p.count; }
  const g=new T.BufferGeometry(), at=(n,A,arr,s,norm)=>g.setAttribute(n,new T.BufferAttribute(new A(arr),s,norm));
  at('position',Float32Array,P,3); at('normal',Int8Array,N,3,true); at('lok',Float32Array,K,3); at('c1',Uint8Array,C[0],3,true); at('c2',Uint8Array,C[1],3,true); at('c3',Uint8Array,C[2],3,true); at('e1',Uint8Array,E1,4,true); at('e2',Uint8Array,E2,2,true); g.setIndex(I); return g; }
const netze=g=>{ const l=[]; g.traverse(o=>{ if(o.isMesh) l.push(o); }); return l; };
/* Figur mit beweglichen Armen und Füßen, schaut nach vorn */
function figur(g){ g.rotation.y=0; g.updateMatrixWorld(true); const r=new T.Group(), gl=[]; g.traverse(o=>{ if(/^(arm|fuss)/.test(o.name)) gl.push(o); }); const weg=new Set(); for(const o of gl) for(const m of netze(o)) weg.add(m);
  const k=new T.Mesh(backen(netze(g).filter(m=>!weg.has(m)),new T.Matrix4()),FIGMAT); const leib=new T.Group(); leib.add(k); r.add(leib); const a={L:null,R:null}, f=[];
  for(const o of gl){ const p=new T.Vector3().setFromMatrixPosition(o.matrixWorld), rot=o.quaternion.clone(), b=new T.Matrix4().compose(p,rot,new T.Vector3(1,1,1)), m=new T.Mesh(backen(netze(o),b),FIGMAT); m.position.copy(p); m.quaternion.copy(rot); m.userData={p,z:o.rotation.z,x:o.rotation.x}; if(o.name.startsWith('arm')){ m.rotation.copy(o.rotation); a[o.name[3]]=m; leib.add(m); } else { f.push(m); r.add(m); } }
  return {r,leib,a,f}; }

/* ---------- Schilder ---------- */
function schrift(text,b,h,o={}){ const c=document.createElement('canvas'); c.width=b; c.height=h; const x=c.getContext('2d'); if(o.grund){ x.fillStyle=o.grund; x.fillRect(0,0,b,h); } x.textAlign='center'; x.textBaseline='middle'; let g=h*(o.g||.7); const f=()=>x.font=`900 ${g}px "Arial Rounded MT Bold","Nunito",system-ui,sans-serif`; f(); while(x.measureText(text).width>b*.93){ g*=.95; f(); } if(o.rand){ x.lineWidth=g*.16; x.lineJoin='round'; x.strokeStyle=o.rand; x.strokeText(text,b/2,h/2); } x.fillStyle=o.farbe||'#fff'; x.fillText(text,b/2,h/2); const t=new T.CanvasTexture(c); t.anisotropy=4; t.colorSpace=T.NoColorSpace; return t; }

window.FelixTanz=async function(cv,o){
  const ren=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'}); ren.outputColorSpace=T.LinearSRGBColorSpace; // Farben sind schon fertig gerechnet
  let dichte=Math.min(devicePixelRatio||1,1.75); const sz=new T.Scene(), kam=new T.PerspectiveCamera(42,1,.1,120);
  FEIN.k=.62; LAUNE.froh=true; let aktiv=true, fertig=false, raf=0;

  /* --- Nachthimmel mit Bergen, Schulhof, Schule --- */
  const himmel=new T.Mesh(new T.SphereGeometry(60,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{t:{value:0}},vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 p;uniform float t;float h(vec2 q){return fract(sin(dot(q,vec2(12.99,78.23)))*43758.5);}
    void main(){vec3 d=normalize(p);float y=d.y,a=atan(d.x,-d.z);vec3 c=mix(vec3(.42,.16,.44),vec3(.07,.05,.21),smoothstep(-.02,.5,y));vec2 g=vec2(a*42.,y*62.);vec2 i=floor(g),f=fract(g)-.5;float s=h(i);if(s>.93)c+=vec3(.9,.9,1.)*smoothstep(.16,.0,length(f-vec2(h(i+3.)-.5,h(i+7.)-.5)*.6))*(.55+.45*sin(t*1.5+s*400.));
    float b=.085+.05*sin(a*5.+1.)+.032*sin(a*13.)+.016*abs(sin(a*31.))+.01*sin(a*57.);if(y<b){c=mix(vec3(.17,.10,.32),vec3(.09,.06,.21),smoothstep(b,b-.12,y));if(y>b-.02-.012*sin(a*40.))c=vec3(.42,.36,.62);}gl_FragColor=vec4(c,1.);}`}));
  sz.add(himmel);
  const FB=12, FT=9; const boden=new T.Mesh(new T.PlaneGeometry(70,70).rotateX(-PI/2),new T.ShaderMaterial({uniforms:{b:{value:0},t:{value:0},lp:LICHT.lp,lf:LICHT.lf},vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 w;uniform float b,t;uniform vec3 lp[3],lf[3];float h(vec2 q){return fract(sin(dot(q,vec2(12.99,78.23)))*43758.5);}
    vec3 bunt(float x){return .5+.5*cos(6.283*(x+vec3(0.,.33,.67)));}
    void main(){vec2 p=w.xz;vec3 c;vec2 m=abs(p)-vec2(${FB/2}.,${FT/2});float au=max(m.x,m.y);
     if(au<0.){vec2 i=floor(p),f=fract(p);float k=floor(b/2.),z=smoothstep(0.,.8,fract(b/2.)*2.);float d=length(i+.5);float x0=mix(h(i+k*1.7),fract(d*.12-k*.25),step(.5,fract(k/8.))),x1=mix(h(i+(k+1.)*1.7),fract(d*.12-(k+1.)*.25),step(.5,fract((k+1.)/8.)));c=mix(bunt(x0),bunt(x1),z);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));float r=smoothstep(.015,.07,e);float gl=.42+.34*exp(-dot(f-.5,f-.5)*3.);c=c*c*gl*(.72+.28*exp(-fract(b)*2.5));c=mix(vec3(.03,.02,.07),c,r);}
     else if(au<.22){c=mix(vec3(1.,.75,.25),vec3(1.,.3,.6),step(.5,fract((p.x+p.y)*1.5-b*.5)))*.8;}
     else {vec2 q=p*1.4;q.x+=mod(floor(q.y),2.)*.5;vec2 f=fract(q);float e=min(min(f.x,1.-f.x),min(f.y,1.-f.y));c=mix(vec3(.05,.04,.09),vec3(.13,.11,.2)*(.8+.4*h(floor(q))),smoothstep(.0,.06,e));c+=vec3(.5,.15,.4)*exp(-au*.55)*.25;}
     for(int i=0;i<3;i++){vec2 r=p-lp[i].xz;c+=lf[i]*exp(-dot(r,r)*.35)*.12;}
     float a=atan(p.x,p.y+.001)+t*.25,l=length(p);vec2 g=vec2(a*7.,l*1.3-t*.0);vec2 gi=floor(g);vec2 gf=fract(g)-.5;c+=vec3(.9,.95,1.)*smoothstep(.2,.05,length(gf*vec2(max(.4,l*.24),1.)))*step(.45,h(gi))*.22*exp(-l*.12);
     c=mix(c,vec3(.10,.06,.2),smoothstep(12.,34.,l));gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`})); sz.add(boden);
  const flach=(b,h,t,f)=>new T.Mesh(new T.PlaneGeometry(b,h),new T.MeshBasicMaterial({map:t||null,color:f||'#fff',transparent:!!t,side:T.DoubleSide}));
  const schule=new T.Group(); { const c=document.createElement('canvas'); c.width=1024; c.height=384; const x=c.getContext('2d'); x.fillStyle='#4a3a63'; x.fillRect(0,0,1024,384); x.fillStyle='#3d2f55'; for(let i=0;i<14;i++) x.fillRect(0,i*28,1024,2); for(let r=0;r<3;r++)for(let i=0;i<13;i++){ if(r===2&&i===6) continue; const an_=((i*7+r*5)%4)!==0; x.fillStyle='#241a3a'; x.fillRect(22+i*77,26+r*120,58,74); const g=x.createLinearGradient(0,30+r*120,0,96+r*120); g.addColorStop(0,an_?'#ffd98a':'#30284f'); g.addColorStop(1,an_?'#ff9f5a':'#221b3c'); x.fillStyle=g; x.fillRect(26+i*77,30+r*120,50,66); x.fillStyle='#241a3a'; x.fillRect(49+i*77,30+r*120,4,66); } x.fillStyle='#ffe3a8'; x.fillRect(484,262,56,122); x.fillStyle='#241a3a'; x.fillRect(510,262,4,122);
    const t=new T.CanvasTexture(c); t.colorSpace=T.NoColorSpace; const w=flach(24,8.4,t); w.material.transparent=false; w.position.set(0,4.2,0); const d=new T.Mesh(new T.BoxGeometry(25,.5,5),new T.MeshBasicMaterial({color:new T.Color(.13,.08,.2)})); d.position.set(0,8.6,-1.9); schule.add(w,d);
    const s=flach(11,1.15,schrift('MITTELSCHULE GERMARINGEN',1400,146,{grund:'#1d1233',farbe:'#ffe9b0',g:.62})); s.position.set(0,6.1,.12); s.scale.setScalar(1.12); schule.add(s); schule.scale.setScalar(.74); schule.position.set(0,0,-11); sz.add(schule); }
  const banner=flach(2.1,.34,schrift('FELIX KÜGLE',900,146,{grund:'#c2255c',farbe:'#ffffff',g:.74})); banner.material.transparent=false; banner.position.set(0,.2,1.4); banner.rotation.x=-.12; sz.add(banner);

  /* --- Bühnenbau: Podest, große 30, Lichterketten, Lautsprecher, Discokugel --- */
  const fest=(...g)=>{ const q=G(...g); q.updateMatrixWorld(true); const m=new T.Mesh(backen(netze(q),new T.Matrix4()),FIGMAT); sz.add(m); return m; };
  const gold=M('#ffd23f',{c2:'#ffe680',c3:'#a85a00',glanz:1,glow:.25});
  fest(zyl(1.15,1.3,.36,M('#a56bff',{c2:'#8a4fe8',c3:'#2c1470',glanz:.5}),40),an(zyl(1.02,1.02,.05,M('#ffe3f0',{glow:.35}),40),0,.35,0),...[...Array(18)].map((_,i)=>an(kugel(.065,M(BUNT[i%6],{glow:1})),Math.sin(i/18*2*PI)*1.24,.19,Math.cos(i/18*2*PI)*1.24)));
  const zahl=[an(rohr([[-.55,1.9,0],[-.1,2.25,0],[.5,1.95,0],[.42,1.4,0],[.02,1.18,0],[.5,.95,0],[.58,.4,0],[0,0,0],[-.6,.35,0]],.24,gold,60),-1.05,0,0),an(rohr([...Array(17)].map((_,i)=>{const a=i/16*2*PI;return[Math.sin(a)*.62,1.12-Math.cos(a)*1.12,0]}),.24,gold,60),.95,0,0)];
  FEIN.k=1; const drei=fest(...zahl.flatMap(z=>[z])); drei.position.set(0,1.15,-4.95); FEIN.k=.62;
  fest(...[-1,1].flatMap(s=>[0,1].flatMap(i=>[an(kiste(1.1,1.1,.8,M('#241c38',{c3:'#0c0818'})),s*4.9,.55+i*1.12,-4.7),an(zyl(.4,.4,.05,M('#4b4466',{glanz:.5}),24),s*4.9,.55+i*1.12,-4.31,PI/2),an(zyl(.16,.2,.09,M('#ff4d8d',{glow:.5}),18),s*4.9,.55+i*1.12,-4.29,PI/2)])));
  for(const s of[-1,1]){ const a=fest(...[...Array(6)].flatMap((_,i)=>netze(FEST[i%2?'pakete':'ballons']()).length?[an(FEST[i%2?'pakete':'ballons'](),s*(6.9+(i%3)*.75),0,-4.4+i*1.35,0,0,0,1.15)]:[])); a.name='deko'; }
  { const l=[]; for(let k=0;k<4;k++){ const x0=-7.4,x1=7.4,z=-5.6+k*2.1; for(let i=0;i<=22;i++){ const t=i/22; l.push(an(kugel(.07,M(BUNT[(i+k)%6],{glow:1}),8),mix(x0,x1,t),6.2-Math.sin(t*PI)*1.0+(k%2)*.25,z)); } } for(const s of[-1,1])for(const z of[-5.6,.7])l.push(an(zyl(.06,.08,6.3,M('#5a4a7a')),s*7.4,0,z)); fest(...l); }
  const kugelG=figur((()=>{ const g=PARTY.disco(0); return g; })()); kugelG.r.scale.setScalar(1.7); kugelG.r.position.set(0,4.1,.2); sz.add(kugelG.r);
  /* Lichtkegel */
  const strahlen=[...Array(6)].map((_,i)=>{ const m=new T.Mesh(new T.ConeGeometry(1.15,8,24,1,true).translate(0,-4,0),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{f:{value:new T.Color(BUNT[i])},s:{value:.2}},vertexShader:'varying float h;varying vec3 n,v;void main(){h=-position.y/8.;vec4 w=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-w.xyz;gl_Position=projectionMatrix*w;}',fragmentShader:'varying float h;varying vec3 n,v;uniform vec3 f;uniform float s;void main(){float r=abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(f,s*r*r*(1.-h)*(1.-h*.3));}'})); m.position.set(-6+i*2.4,7.6,-4.2); sz.add(m); return m; });

  /* --- Die Gäste --- */
  const G_=[]; const dazu=(id,g,x,z,o2={})=>{ const f=figur(g); f.id=id; f.x=x; f.z=z; f.s=o2.s||1; f.y=o2.y||0; f.fest=o2.fest; f.ph=o2.ph||0; f.hoch=o2.hoch??1; f.r.scale.setScalar(f.s); sz.add(f.r); G_.push(f); return f; };
  const held=dazu('felix',F.wiki({krone:1}),0,0,{y:.4,s:1.25,fest:1});
  dazu('info',F.wiki({info:1}),1.95,1.5,{s:.85}); dazu('tier',F.TIER[o.tier||'hund'](0,{}),-1.95,1.5,{s:1.25});
  dazu('klara',F.bewohner('#d98cb3',0,0),-3.3,.5,{s:1.05}); dazu('toni',F.bewohner('#5a8fe0',1,0),3.3,.5,{s:1.05});
  dazu('kal',kalkulon(),3.55,-2.35,{s:.95}); dazu('torte',PARTY.torte(0),-3.45,-2.3,{s:1.35,hoch:.6});
  const tiere=['frosch','katze','hund','nilpferd'].filter(t=>t!==(o.tier||'hund')); [[-4.7,2.2],[4.7,2.2],[-4.0,3.75]].forEach((p,i)=>dazu(tiere[i],F.TIER[tiere[i]](0,{}),p[0],p[1],{s:1.1}));
  dazu('geschenk',PARTY.geschenk(0),-2.75,2.95); dazu('partyhut',PARTY.partyhut(0),2.75,2.95); dazu('kerze',PARTY.kerze(0),-4.95,-.75,{s:1.1}); dazu('troete',PARTY.troete(0),4.95,-.75,{s:1.05}); dazu('pinata',PARTY.pinata(0),-1.75,-2.75,{s:1.15}); dazu('kanone',PARTY.kanone(0),1.75,-2.75,{s:1.1,hoch:.3});
  dazu('b1',PARTY.ballon(0),-5.4,1,{hoch:.35,ph:.3}); dazu('b2',PARTY.ballon(0,{farbe:'#4fa8ff',f2:'#7cc4ff',f3:'#14307a'}),5.4,.9,{hoch:.35,ph:.6}); dazu('b3',PARTY.ballon(0,{farbe:'#ffc93c',f2:'#ffe07a',f3:'#8a4a10'}),-2.7,-4.0,{hoch:.35});
  const nach=Object.fromEntries(G_.map(g=>[g.id,g]));
  /* Publikum: viele kleine WiKis rundherum */
  FEIN.k=.4; const reihen=[]; { const farben=[0,'info'], platz=[]; for(let r=0;r<3;r++) for(let i=0;i<17;i++){ const t=(i+(r%2)*.5)/16.5; for(const s of[-1,1]) if(i<9) platz.push([s*(7.6+r*1.15+((i*7)%3)*.15),-3.5+i*1.05+(r%2)*.5]); }
    farben.forEach((f,k)=>{ const p=platz.filter((_,i)=>i%2===k), g=F.wiki(f?{info:1}:{}); g.rotation.y=0; g.updateMatrixWorld(true); const m=new T.InstancedMesh(backen(netze(g),new T.Matrix4()),FIGMAT,p.length); m.frustumCulled=false; m.userData.p=p; sz.add(m); reihen.push(m); }); }
  const schattenM=new T.InstancedMesh(new T.CircleGeometry(.5,20).rotateX(-PI/2),new T.MeshBasicMaterial({color:'#04000c',transparent:true,opacity:.42,depthWrite:false}),G_.length); schattenM.frustumCulled=false; sz.add(schattenM);

  /* --- Konfetti (fällt ununterbrochen, rechnet die Grafikkarte) --- */
  const NK=650, kg=new T.InstancedBufferGeometry(); kg.setAttribute('position',new T.BufferAttribute(new Float32Array([-.5,-.32,0,.5,-.32,0,.5,.32,0,-.5,.32,0]),3)); kg.setIndex([0,1,2,0,2,3]); kg.instanceCount=NK; { const a=new Float32Array(NK*4), f=new Float32Array(NK*3), c=new T.Color(); for(let i=0;i<NK;i++){ a.set([(Math.random()-.5)*17,Math.random()*9,(Math.random()-.5)*13,Math.random()],i*4); c.set(BUNT[i%6]).convertLinearToSRGB(); f.set([c.r,c.g,c.b],i*3); } kg.setAttribute('a',new T.InstancedBufferAttribute(a,4)); kg.setAttribute('f',new T.InstancedBufferAttribute(f,3)); }
  const kM=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:{value:0}},vertexShader:'attribute vec4 a;attribute vec3 f;uniform float t;varying vec3 c;void main(){float v=.7+a.w*.8,y=mod(a.y-t*v,9.);float w=t*(2.+a.w*5.)+a.w*40.;vec3 p=position*.13;float s=sin(w),k=cos(w);p=vec3(p.x,p.y*k,p.y*s);float q=w*.4;p.xz=mat2(cos(q),-sin(q),sin(q),cos(q))*p.xz;p+=vec3(a.x+sin(t*1.3+a.w*20.)*.35,y,a.z+cos(t+a.w*30.)*.3);c=f*(.75+.35*abs(k));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',fragmentShader:'varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}'});
  const konf=new T.Mesh(kg,kM); konf.frustumCulled=false; sz.add(konf);
  /* --- Feuerwerk und Konfettikanone: Punkte --- */
  const NP=4200, pp=new Float32Array(NP*3).fill(-99), pf=new Float32Array(NP*4), pv=new Float32Array(NP*3), pl=new Float32Array(NP*3); let zp=0; const pg=new T.BufferGeometry(); pg.setAttribute('position',new T.BufferAttribute(pp,3)); pg.setAttribute('f',new T.BufferAttribute(pf,4));
  const pM=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{g:{value:600}},vertexShader:'attribute vec4 f;varying vec4 c;uniform float g;void main(){c=f;vec4 w=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(g*.17/-w.z,1.5,26.);gl_Position=projectionMatrix*w;}',fragmentShader:'varying vec4 c;void main(){vec2 p=gl_PointCoord-.5;float d=dot(p,p)*4.;if(d>1.)discard;float k=1.-d;gl_FragColor=vec4(mix(c.rgb,vec3(1.),k*k*.7),c.a*k);}'});
  const punkte=new T.Points(pg,pM); punkte.frustumCulled=false; sz.add(punkte);
  const setze=(x,y,z,vx,vy,vz,l,f,br=1.1,gr=2.2)=>{ const i=zp; zp=(zp+1)%NP; pp.set([x,y,z],i*3); pv.set([vx,vy,vz],i*3); pl.set([l,l,br+gr*100],i*3); pf.set([f.r,f.g,f.b,1],i*4); };
  const farb=h=>new T.Color(h).convertLinearToSRGB(); const raketen=[];
  const rakete=(x,y,z)=>{ raketen.push({x:x??(Math.random()-.5)*20,z:z??-8.5-Math.random()*5,y:1,ziel:y??6.6+Math.random()*3.6,v:11,f:farb(BUNT[Math.floor(Math.random()*6)]),f2:farb(BUNT[Math.floor(Math.random()*6)])}); };
  const blitz={k:0,f:new T.Color()};
  const platz=(r,laut)=>{ const n=150, art=Math.floor(Math.random()*3); for(let i=0;i<n;i++){ const u=Math.random()*2-1, a=Math.random()*2*PI, q=Math.sqrt(1-u*u); let v=art===0?4.6:art===1?(i%3?5:2.6):3+Math.random()*2.2; let vx=Math.cos(a)*q, vy=u, vz=Math.sin(a)*q; if(art===2){ const t=i/n*2*PI; vx=.9*Math.pow(Math.sin(t),3); vy=(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/17; vz=0; v=4.6; } setze(r.x,r.y,r.z,vx*v,vy*v,vz*v,1.5+Math.random()*.6,i%3?r.f:r.f2); } blitz.k=1; blitz.f.copy(r.f); if(laut) o.sfx('knall'); };
  cv.addEventListener('pointerdown',e=>{ const q=cv.getBoundingClientRect(), v=new T.Vector3((e.clientX-q.left)/q.width*2-1,1-(e.clientY-q.top)/q.height*2,.5).unproject(kam).sub(kam.position).normalize(), k=Math.max(0,(-9-kam.position.z)/Math.min(-.05,v.z)), d=Math.min(k,26); const x=kam.position.x+v.x*d, y=Math.max(2.5,kam.position.y+v.y*d), z=kam.position.z+v.z*d; platz({x,y,z,f:farb(BUNT[Math.floor(Math.random()*6)]),f2:farb(BUNT[Math.floor(Math.random()*6)])},true); });

  /* --- Choreografie --- */
  const pose=(g,i,b,t,sprecher)=>{
    const ab=Math.floor(b/16)%5, inn=b%16, ph=g.ph+(g.fest?0:0); let hup=Math.abs(Math.sin(PI*(b+ph))), arm=.25, dreh=0, kipp=Math.sin(PI*(b+ph))*.12, dx=0, welle=0, kreis=0;
    if(ab===0){ arm=.55+.45*Math.sin(PI*b); }
    else if(ab===1){ const s=Math.floor(b/2)%2?1:-1, u=glatt((b%2)/.7); dx=s*mix(-.35,.35,u); kipp=s*.16*Math.sin(PI*Math.min(1,b%2)); arm=.5; welle=s; }
    else if(ab===2){ const w=Math.max(0,Math.sin(PI*(b*.5-g.x*.22))); hup=w*1.25; arm=w; kipp*=.4; }
    else if(ab===3){ kreis=glatt(inn/2)*glatt((16-inn)/2); arm=.85; }
    else { const u=(b%4); dreh=u>2?glatt((u-2)/1.6)*2*PI:0; arm=u>2?1:.35+.3*Math.sin(PI*b); if(u>2) hup=Math.sin(PI*Math.min(1,(u-2)/1.6))*1.5; }
    let x=g.x+dx, z=g.z, blick=0; if(g.fest){ x=dx*.5; z=0; kreis=0; blick=Math.sin(t*.5)*.35; }
    if(kreis&&!sprecher){ const n=G_.length-1, w=(i-1)/n*2*PI+Math.floor(b/80)*0+(inn-2)*.13, r=i%2?3.9:2.55; const kx=Math.sin(w)*r*1.2, kz=Math.cos(w)*r*.93; x=mix(x,kx,kreis); z=mix(z,kz,kreis); blick=(w+PI/2)*kreis%(2*PI); blick=Math.atan2(Math.sin(w+PI/2),Math.cos(w+PI/2))*kreis*.75; }
    if(sprecher){ x=g.x*.3; z=3.7; dreh=0; kipp*=.5; blick=0; arm=.45+.35*Math.sin(PI*b); hup*=.4; }
    return {x,z,y:g.y+hup*.32*g.hoch,dreh:dreh+blick,kipp,arm,welle,druck:1-.11*Math.pow(1-Math.min(1,hup),4)*g.hoch,hup}; };
  const jetzt={}; const O=new T.Object3D(), O2=new T.Object3D();
  const auf=(a,b,k)=>a+(b-a)*k;

  /* --- Kamera und Ablauf --- */
  let cue=-1, cueT=0, zeit=0, letzte=performance.now(), kx=0,ky=4.5,kz=14,zx=0,zy=2,zz=0, alterTakt=-1, takt0=0, n=0, lang=0, sprecher=null, ersterRahmen=true;
  const naechste=()=>{ cue++; cueT=0; if(cue>=o.tanz.length){ schluss(); return; } const z=o.tanz[cue]; sprecher=z.wer?nach[z.wer]:null; o.zeige(z); if(!z.wer){ for(let i=0;i<4;i++) rakete((i-1.5)*5); if(cue===0||cue>=6) o.sfx('jubel'); } else o.sfx('npc'); };
  const schluss=()=>{ if(fertig) return; fertig=true; sprecher=null; for(let i=0;i<8;i++) rakete((i-3.5)*2.8); o.sfx('jubel'); o.schluss(); };
  const groesse=()=>{ const b=cv.clientWidth||innerWidth, h=cv.clientHeight||innerHeight; ren.setPixelRatio(dichte); ren.setSize(b,h,false); kam.aspect=b/h; kam.fov=kam.aspect<.8?62:kam.aspect<1.2?52:42; kam.updateProjectionMatrix(); pM.uniforms.g.value=h*dichte; };
  addEventListener('resize',groesse); groesse();
  function kamera(dt){
    const hoch=kam.aspect<1, t=zeit; let px,py,pz,tx,ty,tz, k=1.6;
    if(sprecher){ const p=sprecher.r.position, gross=sprecher.id==='kal'?1.35:sprecher.id==='torte'?1.15:1, w=p.x>0?-.22:.22, d=(hoch?4.6:3.7)*gross; tx=p.x; ty=(sprecher.id==='kal'?1.3:sprecher.id==='torte'?.75:.62)*(hoch?1:.92)-(hoch?.1:.22); tz=p.z; px=tx+Math.sin(w+Math.sin(t*.5)*.12)*d; py=ty+.95*gross; pz=tz+Math.cos(w)*d; k=2.6; }
    else { const z=o.tanz[cue], art=fertig?9:cue===0?0:cue===4?1:cue===7?2:3; const w=Math.sin(t*.16)*.55, d=hoch?17:12.5;
      if(art===1){ tx=0; ty=hoch?1.6:1.75; tz=0; px=Math.sin(t*.35)*1.6; py=1.9; pz=hoch?7.4:5.6; k=2.4; }
      else if(art===2){ tx=0; ty=2; tz=-1; px=Math.sin(t*.3)*4; py=6.6; pz=hoch?15:11; }
      else if(art===0){ tx=0; ty=2.6; tz=-1; const u=glatt(cueT/4.5); px=mix(-3,1.5,u); py=mix(1.2,3.6,u); pz=mix(hoch?12:8.2,d,u); k=3; }
      else { tx=0; ty=hoch?3.6:3.15; tz=-1; px=Math.sin(w)*d; py=2.9+Math.sin(t*.21)*.9; pz=Math.cos(w)*d-.6; } }
    k=ersterRahmen?1:1-Math.exp(-k*dt); kx=auf(kx,px,k);ky=auf(ky,py,k);kz=auf(kz,pz,k);zx=auf(zx,tx,k);zy=auf(zy,ty,k);zz=auf(zz,tz,k); kam.position.set(kx,ky,kz); kam.lookAt(zx,zy,zz); ersterRahmen=false; }
  function bild(dt){
    zeit+=dt; cueT+=dt; if(!fertig&&(cue<0||cueT>=o.tanz[cue].d)) naechste();
    const at=o.takt&&o.takt(); if(at!=null) takt0=at-zeit*124/60; const b=Math.max(0,zeit*124/60+takt0), t=zeit;
    himmel.material.uniforms.t.value=t; boden.material.uniforms.t.value=t; boden.material.uniforms.b.value=b; kM.uniforms.t.value=t;
    for(let i=0;i<3;i++){ const a=t*(.7+i*.13)+i*2.1; LICHT.lp.value[i].set(Math.sin(a)*4.4,2.7,Math.cos(a*1.2)*3.2+1); const c=farb(BUNT[(i*2+Math.floor(b/8))%6]), v=LICHT.lf.value[i], k=.75+.35*Math.exp(-(b%1)*3); v.lerp(new T.Vector3(c.r*c.r*k,c.g*c.g*k,c.b*c.b*k),.12); }
    strahlen.forEach((s,i)=>{ s.rotation.z=Math.sin(t*.8+i*1.1)*.5+(i-2.5)*-.1; s.rotation.x=-.5+Math.sin(t*.6+i)*.25; s.material.uniforms.s.value=.20+.12*Math.exp(-((b+i*.5)%2)*1.6); });
    kugelG.r.rotation.y=t*.7; kugelG.r.position.y=4.1+Math.sin(t)*.06; drei.position.y=1.15+Math.abs(Math.sin(PI*b/2))*.09; drei.rotation.y=Math.sin(t*.5)*.14;
    G_.forEach((g,i)=>{ const p=pose(g,i,b,t,g===sprecher), j=jetzt[g.id]??={x:p.x,z:p.z,dreh:0}; const k=1-Math.exp(-(g===sprecher||(g.war=Math.max(0,(g===sprecher?1.5:(g.war||0)-dt)))>0?4.5:14)*dt); if(g===sprecher) g.war=1.5; j.x=auf(j.x,p.x,k); j.z=auf(j.z,p.z,k); const r=g.r; r.position.set(j.x,p.y,j.z); r.rotation.set(0,p.dreh+(['tier','frosch','katze','hund','nilpferd','pinata','troete'].includes(g.id)?(g.x>0?-.5:.5):0),0); g.leib.rotation.z=p.kipp; const q=p.druck; g.leib.scale.set(1/Math.sqrt(q),q,1/Math.sqrt(q));
      for(const [n_,s] of [['L',-1],['R',1]]){ const a=g.a[n_]; if(a){ const h=Math.max(0,Math.min(1,p.arm+(p.welle?p.welle*s*.35:0))); a.rotation.z=s*(.38+h*2.15+Math.sin(PI*b*2+s)*.12); a.rotation.x=0; } }
      g.f.forEach((f,m)=>{ f.position.y=f.userData.p.y+Math.max(0,Math.sin(PI*b+(m?PI:0)))*.1; });
      O.position.set(j.x,g.fest?.405:.012+i*.0006,j.z); const w=(g.id==='torte'||g.id==='kal'?1.35:.85)*(1-p.hup*.25); O.scale.set(w,1,w*.8); O.updateMatrix(); schattenM.setMatrixAt(i,O.matrix); }); schattenM.instanceMatrix.needsUpdate=true;
    for(const m of reihen){ m.userData.p.forEach(([x,z],i)=>{ const h=Math.abs(Math.sin(PI*(b*.5+((i*37)%10)/10*.5)))*.36; O2.position.set(x,h,z); O2.rotation.set(0,Math.atan2(-x,2.5-z)*.75,Math.sin(PI*b+i)*.1); O2.scale.setScalar(.82+((i*13)%5)*.05); O2.updateMatrix(); m.setMatrixAt(i,O2.matrix); }); m.instanceMatrix.needsUpdate=true; }
    // im Takt: Kanone schießt, Feuerwerk steigt
    const ta=Math.floor(b/8); if(ta!==alterTakt){ alterTakt=ta; rakete(); if(fertig||ta%2) rakete(); const p=nach.kanone.r.position; for(let i=0;i<110;i++){ const a=Math.random()*2*PI, v=Math.random()*1.5; setze(p.x,p.y+1.1,p.z+.3,Math.cos(a)*v,5+Math.random()*3.4,Math.sin(a)*v+.8,1.6+Math.random(),farb(BUNT[i%6]),.8,5); } }
    for(let i=raketen.length-1;i>=0;i--){ const r=raketen[i]; r.y+=r.v*dt; setze(r.x,r.y,r.z,(Math.random()-.5)*.6,-1.5,0,.35,farb('#ffdf9a')); if(r.y>=r.ziel){ raketen.splice(i,1); platz(r); } }
    for(let i=0;i<NP;i++){ const j=i*3; if(pl[j]<=0) continue; pl[j]-=dt; if(pl[j]<=0){ pp[j+1]=-99; pf[i*4+3]=0; continue; } const gr=Math.floor(pl[j+2]/10)/10, br=Math.exp(-(pl[j+2]-gr*100)*dt); pv[j]*=br; pv[j+1]=pv[j+1]*br-gr*dt; pv[j+2]*=br; pp[j]+=pv[j]*dt; pp[j+1]+=pv[j+1]*dt; pp[j+2]+=pv[j+2]*dt; pf[i*4+3]=Math.min(1,pl[j]/pl[j+1]*1.7); }
    pg.attributes.position.needsUpdate=true; pg.attributes.f.needsUpdate=true; blitz.k*=Math.exp(-4*dt); LICHT.hell.value=1+blitz.k*.18;
    kamera(dt); ren.render(sz,kam); }
  function lauf(jetzt_){ if(!aktiv) return; const e=(jetzt_-letzte)/1000; letzte=jetzt_; if(e<2&&e>0){ n++; lang+=e; if(n>=40){ const s=lang/n; if(s>.026&&dichte>.7){ dichte=Math.max(.7,dichte*.8); groesse(); } n=0; lang=0; } } bild(Math.min(.05,Math.max(.001,e))); raf=requestAnimationFrame(lauf); }
  cv.addEventListener('webglcontextlost',e=>e.preventDefault());
  bild(.016); raf=requestAnimationFrame(t=>{ letzte=t; lauf(t); });
  return { stopp(){ aktiv=false; cancelAnimationFrame(raf); removeEventListener('resize',groesse); ren.dispose(); ren.forceContextLoss(); }, ende:schluss, intern:{bild,ren,zahlen:()=>ren.info.render, set halt(v){ aktiv=!v; if(v) cancelAnimationFrame(raf); }, springe(c){ cue=c-1; naechste(); }, get cue(){return cue;}} };
};
