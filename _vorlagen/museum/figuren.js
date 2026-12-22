/* WiKi, Info und die Security als 3D-Figuren */
import * as T from 'three';
export const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.72,...o});
let koern=null;
function korn(){if(koern)return koern;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),d=x.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=110+Math.random()*90;d.data[i+3]=255}x.putImageData(d,0,0);koern=new T.CanvasTexture(c);koern.wrapS=koern.wrapT=T.RepeatWrapping;koern.repeat.set(5,4);return koern}
/* Radius des eiförmigen Körpers auf Höhe t (0 unten, 1 oben) */
export const radius=t=>{const m=.38;if(t<m){const u=(m-t)/m;return Math.pow(1-Math.pow(u,2.9),1/2.4)}const u=(t-m)/(1-m);return Math.pow(Math.max(0,1-Math.pow(u,2.25)),1/2.05)};
export const huelle=(b,h,t0=0,t1=1,dick=0)=>{const p=[];for(let i=0;i<=36;i++){const s=i/36,t=t0+(t1-t0)*(t1===1?Math.sin(s*Math.PI/2)*.5+s*.5:s);p.push(new T.Vector2(Math.max(.0001,radius(t)*b+dick),t*h))}return new T.LatheGeometry(p,48)};
const kugel=(r,s=20)=>new T.SphereGeometry(r,s,Math.round(s*.7));
/* Etwas auf der Körperoberfläche anbringen: Höhe t, Winkel a */
export const an=(F,g,t,a,obj,raus=0,kippen=0)=>{const r=radius(t)*F.b+raus;obj.position.set(Math.sin(a)*r,t*F.h,Math.cos(a)*r);obj.rotation.y=a;obj.rotation.x=kippen;g.add(obj);return obj};
function stern(r){const s=new T.Shape();for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}s.closePath();const g=new T.ExtrudeGeometry(s,{depth:r*.3,bevelEnabled:true,bevelSize:r*.14,bevelThickness:r*.14,bevelSegments:3});g.center();return g}
function glied(g,m,laenge,r){const o=new T.Group(),k=new T.Mesh(new T.CapsuleGeometry(r,laenge,6,14),m);k.position.y=-laenge/2;k.castShadow=true;o.add(k);g.add(o);return o}
export function figur({haut,b=.56,h=1.38,info=false,wache=false,chef=false}){
  const g=new T.Group(),k=new T.Group();g.add(k);k.position.y=.16;
  const m=mat(haut,{bumpMap:korn(),bumpScale:.6}),dunkel=mat(new T.Color(haut).multiplyScalar(.82),{bumpMap:korn(),bumpScale:.6});
  const leib=new T.Mesh(huelle(b,h),m);leib.castShadow=true;k.add(leib);
  const an=(t,a,obj,raus=0,kippen=0)=>{const r=radius(t)*b+raus;obj.position.set(Math.sin(a)*r,t*h,Math.cos(a)*r);obj.rotation.y=a;obj.rotation.x=kippen;k.add(obj);return obj};
  const uni=mat('#1d2a44',{roughness:.85}),weiss=mat('#fff',{roughness:.25}),schwarz=mat('#0b0b10',{roughness:.08});
  const lider=[];
  if(wache){
    const u=new T.Mesh(huelle(b,h,0.0,.5,.018),uni);u.castShadow=true;k.add(u);
    const gu=new T.Mesh(new T.TorusGeometry(radius(.17)*b+.022,.03,8,48),schwarz);gu.rotation.x=Math.PI/2;gu.position.y=.17*h;k.add(gu);
    an(.17,0,new T.Mesh(new T.BoxGeometry(.14,.1,.04),mat('#d8a83a',{metalness:.8,roughness:.3})),.03);
    const hemd=an(.41,0,new T.Mesh(kugel(.15),weiss),-.075);hemd.scale.set(.9,1.15,.7);const kr=an(.375,0,new T.Mesh(new T.ConeGeometry(.045,.24,4),mat(chef?'#d8a83a':'#c1272d')),.05);kr.rotation.x=Math.PI-.05;
    an(.37,-.62,new T.Mesh(stern(.075),mat('#f0c040',{metalness:.7,roughness:.3})),.04);
    const br=new T.Group();for(const s of[-1,1]){const l=new T.Mesh(new T.CapsuleGeometry(.075,.1,6,14),schwarz);l.rotation.z=Math.PI/2;l.position.set(s*.145,0,0);l.rotation.y=0;l.scale.z=.5;br.add(l)}const st=new T.Mesh(new T.BoxGeometry(.62,.03,.03),schwarz);st.position.set(0,.05,-.05);br.add(st);an(.665,0,br,.035,-.12);
    const kap=new T.Group(),kr1=new T.Mesh(new T.CylinderGeometry(b*.72,b*.62,.17,40),uni),de=new T.Mesh(kugel(b*.74,32),uni);de.scale.y=.2;de.position.y=.09;const ba=new T.Mesh(new T.CylinderGeometry(b*.635,b*.625,.07,40),mat(chef?'#d8a83a':'#0c1322'));ba.position.y=-.075;
    const sch=new T.Mesh(new T.CylinderGeometry(b*.62,b*.62,.025,32,1,false,-1,2),schwarz);sch.position.set(0,-.1,.13);sch.rotation.x=.18;const ab=new T.Mesh(stern(.07),mat('#f0c040',{metalness:.7,roughness:.3}));ab.position.set(0,.02,b*.69);kap.add(kr1,de,ba,sch,ab);kap.position.y=.895*h;kap.rotation.x=-.04;kap.traverse(o=>o.castShadow=true);k.add(kap);
  }else for(const s of[-1,1]){const e=new T.Group(),r=b*(info?.27:.25);const w=new T.Mesh(kugel(r,24),weiss);w.scale.z=.55;const i=new T.Mesh(kugel(r*.68,24),schwarz);i.scale.z=.5;i.position.set(-s*r*.12,r*.08,r*.3);const l=new T.Mesh(kugel(r*.17,10),new T.MeshBasicMaterial({color:'#fff'}));l.position.set(-s*r*.12+r*.22,r*.36,r*.6);e.add(w,i,l);an(info?.6:.66,s*.47,e,-r*.2,-.2);lider.push(e)}
  const bogen=new T.TorusGeometry(b*.13,.013,8,20,Math.PI*.8);const mu=new T.Mesh(bogen,mat('#2a1512'));an(wache?.55:info?.43:.505,0,mu,.0);mu.rotation.z=Math.PI+.1*Math.PI;mu.position.y+=.05;
  if(!wache)for(const s of[-1,1]){const w=an(info?.47:.54,s*.68,new T.Mesh(kugel(b*.13,14),mat(info?'#ff7d5a':'#f29aa8',{transparent:true,opacity:.55})),-.03);w.scale.set(1,.7,.35)}
  let licht=null,antenne=null;
  if(!wache){const kur=new T.CatmullRomCurve3([[0,.97,0],[-.01,1.1,0],[.05,1.22,0],[.16,1.28,0]].map(p=>new T.Vector3(p[0]*h*.8,p[1]*h,p[2])));const a=new T.Mesh(new T.TubeGeometry(kur,16,.032,10),dunkel);a.castShadow=true;k.add(a);antenne=a;
    licht=new T.Mesh(info?stern(.13):kugel(.1),new T.MeshStandardMaterial({color:'#ffe98a',emissive:'#ffcf3d',emissiveIntensity:1.6,roughness:.4}));licht.position.set(.17*h*.8,1.31*h,0);if(info)licht.position.y=1.35*h;k.add(licht)}
  const am=wache?uni:dunkel,al=h*.2,ar=b*.17,L=glied(k,am,al,ar),R=glied(k,am,al,ar);L.position.set(-b*.98,h*.5,0);R.position.set(b*.98,h*.5,0);L.rotation.z=-.32;R.rotation.z=.32;
  if(wache)for(const a of[L,R]){const hd=new T.Mesh(kugel(ar*1.15,14),m);hd.position.y=-al-ar*.4;a.add(hd)}
  const bm=wache?uni:dunkel,BL=glied(g,bm,.1,b*.24),BR=glied(g,bm,.1,b*.24);BL.position.set(-b*.42,.24,0);BR.position.set(b*.42,.24,0);
  for(const f of[BL,BR]){const s=new T.Mesh(kugel(b*.25,16),wache?schwarz:dunkel);s.scale.set(1,.55,1.35);s.position.set(0,-.17,.06);s.castShadow=true;f.add(s)}
  let ph=0,bl=2;
  return{g,k,b,h,L,R,BL,BR,licht,antenne,lichtOrt:licht&&licht.position.clone(),arme:[L.children[0],R.children[0]],armStoff:am,auge:info?.6:.66,mund:info?.43:.505,grundY:.16,armZ:.32,update(dt,v,t){ // v: Tempo 0..1
    ph+=dt*11*v;const s=Math.sin(ph)*v;BL.rotation.x=s*.75;BR.rotation.x=-s*.75;L.rotation.x=-s*.7;R.rotation.x=s*.7;k.position.y=.16+Math.abs(Math.cos(ph))*.07*v+Math.sin(t*2)*.008;k.rotation.z=Math.sin(ph)*.05*v;k.scale.y=1+Math.sin(t*2)*.006;
    if(licht)licht.rotation.y=t*1.2;bl-=dt;if(bl<0)bl=2+Math.random()*3;const z=bl<.12?.1:1;lider.forEach(e=>e.scale.y=z)}}}
/* Tanzen im Takt: b = Schläge seit Beginn, stil 0–3, x/z = Platz auf der Tanzfläche */
export function tanzen(F,b,stil,x,z,ry=0){const f=b%1,hop=Math.abs(Math.sin(b*Math.PI)),w=Math.sin(b*Math.PI),w2=Math.sin(b*Math.PI/2),t=Math.floor(b/8)+stil,s=t%4;let px=x,dy=0,dreh=0;const a=F.armZ;
  F.L.rotation.set(0,0,-a);F.R.rotation.set(0,0,a);F.BL.rotation.x=F.BR.rotation.x=0;F.k.rotation.z=0;F.k.scale.y=1-.07*(1-hop);
  if(s===0){dy=hop*.14;F.L.rotation.z=-2.5-w*.35;F.R.rotation.z=2.5-w*.35;F.k.rotation.z=w*.1}
  else if(s===1){px=x+w2*.4;dy=hop*.08;F.L.rotation.x=-1.4*Math.max(0,w);F.R.rotation.x=-1.4*Math.max(0,-w);F.BL.rotation.x=w*.6;F.BR.rotation.x=-w*.6;F.k.rotation.z=-w2*.14}
  else if(s===2){const q=(b%4)/4;dreh=q>.5?(q-.5)*2:0;dreh=dreh*dreh*(3-2*dreh)*Math.PI*2;dy=hop*.12;F.L.rotation.z=-1.5;F.R.rotation.z=1.5;F.L.rotation.x=w*.4;F.R.rotation.x=-w*.4}
  else{const oben=Math.floor(b)%2;dy=hop*.06;F.R.rotation.z=oben?2.7:.7;F.L.rotation.z=oben?-.5:-1;F.R.rotation.x=oben?0:-.9;dreh=w2*.35;F.k.rotation.z=(oben?1:-1)*.09*Math.min(1,f*5)}
  F.g.position.set(px,0,z);F.k.position.y=F.grundY+dy;F.g.rotation.y=ry+dreh;for(const q of[F.BL,F.BR])q.position.y=(q.y0??=q.position.y)+dy*.8;if(F.licht)F.licht.rotation.y=b}
export const tanzEnde=F=>{F.k.rotation.set(0,0,0);F.k.scale.y=1;F.L.rotation.set(0,0,-F.armZ);F.R.rotation.set(0,0,F.armZ);for(const q of[F.BL,F.BR]){q.rotation.x=0;if(q.y0!==undefined)q.position.y=q.y0}};
/* WiKi aus Würfeln: die "Pixel-Statue" */
export function klotzWiki(haut,g=.105){const B=.56,H=1.38,p=[],f=[],c=new T.Color(),n=Math.ceil(.9/g);
  const dr=(x,y,z)=>{const t=(y-.16)/H;if(t>=0&&t<=1&&Math.hypot(x,z)<radius(t)*B)return haut;if(Math.hypot(Math.abs(x)-.24,z)<.15&&y<.25)return'#148178';if(Math.hypot(Math.abs(x)-.62,z)<.11&&y>.5&&y<.9)return'#148178';if(Math.abs(x)<.06&&Math.abs(z)<.06&&y>1.4&&y<1.75)return'#148178';if(Math.hypot(x-.1,y-1.86,z)<.13)return'#ffd84d';return null};
  for(let i=-n;i<=n;i++)for(let j=0;j<20;j++)for(let k=-n;k<=n;k++){const x=i*g,y=(j+.5)*g,z=k*g;let q=dr(x,y,z);if(!q)continue;if(dr(x+g,y,z)&&dr(x-g,y,z)&&dr(x,y+g,z)&&dr(x,y-g,z)&&dr(x,y,z+g)&&dr(x,y,z-g))continue;
    if(z>.2&&!dr(x,y,z+g)){const u=Math.abs(i);if(j>=9&&j<=11&&(u===2||u===3))q=u===2&&j<11?'#101018':'#ffffff';if((j===6&&u<=1)||(j===7&&u===2))q='#2a1512'}p.push([x,y,z]);f.push(q)}
  const m=new T.InstancedMesh(new T.BoxGeometry(g*.95,g*.95,g*.95),mat('#fff',{roughness:.45}),p.length),M=new T.Matrix4();p.forEach((q,i)=>{m.setMatrixAt(i,M.makeTranslation(...q));m.setColorAt(i,c.set(f[i]))});m.castShadow=true;return m}
