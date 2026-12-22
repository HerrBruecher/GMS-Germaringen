import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import B from './bilder.json';
import {SAELE,BILDER,WACHEN,RANG,FINALE,ABSPANN} from './daten.js';
import {figur,tanzen,tanzEnde,mat} from './figuren.js';
import {SHOP,anziehen,passend} from './kleidung.js';
import {kalkulon} from './kalkulon.js';
import {bauWelt,begehbar,raumVon,RAUM,TUER,LERN} from './welt.js';
import {STATIONEN,tafelFenster,LEXIKON} from './lernraum.js';
import {AUFGABEN,misch,HERZ} from './aufgaben.js';
import {ton,tonAn,tonUm,tonPause,partyAn,partyAus,partySchlag,partyProbe} from './ton.js';
const $=s=>document.querySelector(s),TEST=location.hash.startsWith('#test'),ECHT=location.hash!=='#test';
const FIG={wiki:{name:'WiKi',haut:'#1b8d84',s:.88},info:{name:'Info',haut:'#ec7a17',s:.72,info:true,b:.6,h:1.22}};
const GESAMT=22;
/* ---------- Code zum Weiterspielen: Figur, gekaufte Kleidung und alle Fehler der fertigen Säle ----------
   Die Sterne ergeben sich aus den Fehlern. Länge 6, 7 oder 10 Zeichen, je nach Zahl der fertigen Säle. */
const ALPH='ABCDEFGHJKLMNPRSTUVWXYZ2345789',LANG=[0,6,7,10];
const FRIDA='Frida Format',CHEFIN='Chefin Berta Bitmap',BITS=[[...SAELE[0].bilder,'f0','f1','f2','f3','Rita Raster'],[...SAELE[1].bilder,'Karla Kurve','Ludwig Lupe'],[...SAELE[2].bilder,...[0,1,2,3,4,5,6,7].map(i=>'k'+i),'Viktor Vektor']];
const code=(saele,figur,falsch,hat)=>{let n=0n,k=0n;const p=v=>{if(v)n|=1n<<k;k++};p(figur==='info');SHOP.forEach(x=>p(hat.has(x.id)));for(let i=0;i<saele;i++)BITS[i].forEach(q=>p(falsch.has(q)));
  const L=LANG[saele],pr=30n**BigInt(L)/(1n<<k),z=(n*7n+BigInt(saele))%pr;let v=n+z*(1n<<k);v=(v*7919n+12345n)%(30n**BigInt(L));let s='';for(let i=0;i<L;i++){s=ALPH[Number(v%30n)]+s;v/=30n}return s};
const inv=(a,m)=>{let[x,y,u,w]=[a%m,m,1n,0n];while(x>1n){const q=y/x;[y,x]=[x,y-q*x];[w,u]=[u,w-q*u];if(x===0n)return 0n}return(u%m+m)%m};
const codeLesen=c=>{c=c.toUpperCase().replace(/[^A-Z0-9]/g,'');if(c==='KULON7')return{a:4,f:S.figur,falsch:new Set(['scan','f0','Rita Raster']),hat:new Set()}; // Lehrkraft-Code: direkt zum Finale, mit drei Beispielfehlern
  if(c.length===4)return altLesen(c);const a=LANG.indexOf(c.length);if(a<1||[...c].some(z=>!ALPH.includes(z)))return null;let v=0n;for(const z of c)v=v*30n+BigInt(ALPH.indexOf(z));const m=30n**BigInt(c.length);v=((v-12345n)%m+m)%m*inv(7919n,m)%m;
  const e={a,f:'wiki',falsch:new Set(),hat:new Set()};let k=0n;const g=()=>(v>>k++)&1n;if(g())e.f='info';SHOP.forEach(x=>{if(g())e.hat.add(x.id)});for(let i=0;i<a;i++)BITS[i].forEach(q=>{if(g())e.falsch.add(q)});return code(a,e.f,e.falsch,e.hat)===c?e:null};
/* Codes aus der ersten Fassung (4 Zeichen: nur Säle, Sterne, Figur) */
const altLesen=c=>{for(let a=1;a<=3;a++)for(let p=0;p<=GESAMT;p++)for(const f of['wiki','info']){let n=((a*30+p)*2+(f==='info'?1:0)+37)*2741%810000,s='';for(let i=0;i<4;i++){s=ALPH[n%30]+s;n=Math.floor(n/30)}if(s===c)return{a,p,f,falsch:new Set(),hat:new Set()}}return null};
const codeZeig=c=>c.length===10?c.slice(0,5)+'-'+c.slice(5):c.slice(0,3)+'-'+c.slice(3);
/* ---------- Szene ---------- */
let ren;try{ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){$('#start').innerHTML='<div class="blatt"><h1>Das klappt hier leider nicht</h1><p>Dieser Browser kann keine 3D-Grafik (WebGL) anzeigen. Probier es mit einem aktuellen Chrome, Edge, Firefox oder Safari.</p></div>';throw e}
ren.outputColorSpace=T.SRGBColorSpace;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.02;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
$('#buehne').append(ren.domElement);
const scene=new T.Scene();scene.background=new T.Color('#9fc4e6');const cam=new T.PerspectiveCamera(60,1,.08,90);
{const p=new T.PMREMGenerator(ren);scene.environment=p.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.55}
scene.add(new T.HemisphereLight('#fff7ea','#8a7460',1.15));
const sonne=new T.DirectionalLight('#fff1d8',1.7);sonne.castShadow=true;sonne.shadow.mapSize.set(1024,1024);Object.assign(sonne.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30});sonne.shadow.bias=-.0006;sonne.shadow.normalBias=.03;scene.add(sonne,sonne.target);
let pr=Math.min(devicePixelRatio||1,1.75);
function groesse(){const w=innerWidth,h=$('#buehne').clientHeight;ren.setPixelRatio(pr);ren.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?74:60;cam.updateProjectionMatrix();if(S.shop)shopKamera()}
addEventListener('resize',groesse);
/* ---------- Welt ---------- */
const ordnung=SAELE.map((s,i)=>TEST?s.bilder:i===3?[s.bilder[0],...misch(s.bilder.slice(1))]:misch(s.bilder));
const W=bauWelt(scene,B,ordnung);
const wachen=WACHEN.map(d=>{const b=W.bilder.find(q=>q.saal===d.saal&&q.platz===d.platz),f=figur({haut:d.haut,b:d.chef?.74:.68,h:d.chef?1.86:1.66,wache:true,chef:d.chef});const sp=W.sperre(b);
  const punkt=(vor,seit)=>new T.Vector3(b.x+b.n[0]*vor+b.n[1]*seit,0,b.z+b.n[1]*vor-b.n[0]*seit);const w={...d,b,f,sp,erledigt:false,pos:punkt(2.5,.0),ziel:punkt(.75,-3.0),kr:null};f.g.position.copy(w.pos);f.g.rotation.y=b.ry;scene.add(f.g);b.wache=w;return w});
const S={figur:'wiki',falsch:new Set(),hat:new Set(),an_:[],aus:0,bonus:0,szene:'',sterne:0,saele:0,an:false,modal:false,spieler:null,freund:null,verlauf:{}};
const P={x:0,z:4,yaw:0,blick:Math.PI,v:0},K={yaw:0,pitch:.2,k:0,ziel:new T.Vector3(),pos:new T.Vector3()};
function figuren(){for(const k of['spieler','freund'])if(S[k])scene.remove(S[k].g);const a=S.figur,b=a==='wiki'?'info':'wiki',mk=n=>{const f=figur(FIG[n]);f.g.scale.setScalar(FIG[n].s);scene.add(f.g);return f};S.spieler=mk(a);S.freund=mk(b);S.freund.p={x:1.6,z:2.2,b:0,v:0};S.freund.name=FIG[b].name;S.freund.id=b;anziehen(S.spieler,S.an_)}
/* Porträts für die Auswahl */
function portraet(n,fig,cy=1.1,ab=0){const s=new T.Scene();s.environment=scene.environment;s.add(new T.HemisphereLight('#fff','#a98',1.5));const l=new T.DirectionalLight('#fff',2);l.position.set(2,3,4);s.add(l);const f=fig||figur(FIG[n]);f.update(0,0,0);f.g.rotation.y=-.3;s.add(f.g);const c=new T.PerspectiveCamera(27,1,.1,20);c.position.set(0,cy,ab||(n==='info'?4.3:4.5));c.lookAt(0,cy-.08,0);const r=new T.WebGLRenderTarget(320,320,{samples:4});r.texture.colorSpace=T.SRGBColorSpace;
  ren.setRenderTarget(r);ren.setClearColor(0,0);ren.clear();ren.render(s,c);const p=new Uint8Array(320*320*4);ren.readRenderTargetPixels(r,0,0,320,320,p);ren.setRenderTarget(null);const cv=document.createElement('canvas');cv.width=cv.height=320;const x=cv.getContext('2d'),d=x.createImageData(320,320);for(let y=0;y<320;y++)d.data.set(p.subarray((319-y)*1280,(320-y)*1280),y*1280);
  x.putImageData(d,0,0);r.dispose();return cv.toDataURL()}
/* ---------- Eingabe ---------- */
const T_={};const TAST={KeyW:'v',ArrowUp:'v',KeyS:'z',ArrowDown:'z',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'};
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName)&&e.target.type!=='range')return;
  if(e.code==='Escape'&&!$('#lupe').hidden&&!L.frage){lupeZu();return}
  if(!S.an||S.modal)return;if(TAST[e.code]){T_[TAST[e.code]]=1;e.preventDefault();return}
  if(e.repeat)return;if(e.code==='KeyE'||e.code==='Enter'||e.code==='Space'){if(e.target.tagName==='BUTTON')return;const b=$('#karte .haupt')||$('#karte .lupenknopf');if(b){e.preventDefault();b.click()}}
  if(e.code==='KeyL'||e.code==='KeyP'||e.code==='KeyV')$({KeyL:'#karte .lupenknopf',KeyP:'#karte [data-a=p]',KeyV:'#karte [data-a=v]'}[e.code])?.click()});
addEventListener('keyup',e=>{if(TAST[e.code])T_[TAST[e.code]]=0});addEventListener('blur',()=>{for(const k in T_)T_[k]=0});
const stick={id:null,x0:0,y0:0,x:0,y:0},dreh={id:null,x:0,y:0};const bu=$('#buehne');
bu.addEventListener('pointerdown',e=>{if(!S.an||S.modal)return;document.activeElement?.blur?.();if(e.pointerType!=='mouse'&&e.clientX<innerWidth*.5&&stick.id===null){Object.assign(stick,{id:e.pointerId,x0:e.clientX,y0:e.clientY,x:0,y:0});const s=$('#stick');s.hidden=false;s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.firstElementChild.style.transform=''}else if(dreh.id===null)Object.assign(dreh,{id:e.pointerId,x:e.clientX,y:e.clientY});bu.setPointerCapture(e.pointerId)});
bu.addEventListener('pointermove',e=>{if(e.pointerId===stick.id){let x=(e.clientX-stick.x0)/52,y=(e.clientY-stick.y0)/52;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}stick.x=x;stick.y=y;$('#stick').firstElementChild.style.transform=`translate(${x*42}px,${y*42}px)`}
  else if(e.pointerId===dreh.id){K.yaw-=(e.clientX-dreh.x)*.0052;K.pitch=Math.max(-.12,Math.min(.62,K.pitch+(e.clientY-dreh.y)*.0035));dreh.x=e.clientX;dreh.y=e.clientY}});
const los=e=>{if(e.pointerId===stick.id){stick.id=null;stick.x=stick.y=0;$('#stick').hidden=true}if(e.pointerId===dreh.id)dreh.id=null};bu.addEventListener('pointerup',los);bu.addEventListener('pointercancel',los);bu.addEventListener('contextmenu',e=>e.preventDefault());
/* ---------- Bewegung ---------- */
const kreisweg=(p,r)=>{for(const k of W.kreise){const dx=p.x-k.x,dz=p.z-k.z,d=Math.hypot(dx,dz),m=k.r+r*(k.r>2?.35:1);if(d<m&&d>.001){p.x=k.x+dx/d*m;p.z=k.z+dz/d*m}}};
function schritt(p,dx,dz,r){const n={x:p.x,z:p.z};if(begehbar(n.x+dx,n.z,r,W.tueren))n.x+=dx;if(begehbar(n.x,n.z+dz,r,W.tueren))n.z+=dz;const vor={...n};kreisweg(n,r);if(!begehbar(n.x,n.z,r,W.tueren))Object.assign(n,begehbar(p.x,p.z,r,W.tueren)&&Math.hypot(vor.x-n.x,vor.z-n.z)>.001?{x:p.x,z:p.z}:vor);p.x=n.x;p.z=n.z}
const dreheZu=(a,b,t)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return a+d*t};
let zeit=0,schrittZeit=0;const v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3();
function bewegen(dt){
  let x=(T_.r||0)-(T_.l||0)+stick.x,z=(T_.z||0)-(T_.v||0)+stick.y;let l=Math.hypot(x,z);if(l>1){x/=l;z/=l;l=1}
  if(l>.12){S.gleit=null;if(S.sicht){S.sicht=null;karte()}}
  if(S.gleit){const g=S.gleit;g.t+=dt;K.yaw=dreheZu(K.yaw,g.yaw,Math.min(1,dt*7));K.pitch+=(.2-K.pitch)*Math.min(1,dt*5);const a=g.x-P.x,b=g.z-P.z,d=Math.hypot(a,b);if(d>.06){const s=Math.min(d,4.6*dt);schritt(P,a/d*s,b/d*s,.55);P.v=.8}P.blick=dreheZu(P.blick,g.yaw+Math.PI,Math.min(1,dt*9));if(g.t>.95)S.gleit=null}
  if(l>.12){const c=Math.cos(K.yaw),s=Math.sin(K.yaw),wx=x*c+z*s,wz=-x*s+z*c;const t=(K.k>.4&&nah.art==='bild'?3:4.7)*dt;schritt(P,wx*t,wz*t,.55);P.blick=dreheZu(P.blick,Math.atan2(wx,wz),Math.min(1,dt*11));if(dreh.id===null)K.yaw-=x*(z>.3?-1:1)*1.35*dt*Math.abs(l);P.v+=(l-P.v)*Math.min(1,dt*10);schrittZeit+=dt*l;if(schrittZeit>.3){schrittZeit=0;ton('schritt')}}else{P.v*=Math.max(0,1-dt*10)}
  S.spieler.g.position.set(P.x,0,P.z);S.spieler.g.rotation.y=P.blick;S.spieler.update(dt,P.v,zeit);
  const f=S.freund,q=f.p,dx=P.x-q.x,dz=P.z-q.z,d=Math.hypot(dx,dz);let fv=0;if(d>7.5){q.x=P.x+Math.sin(K.yaw)*2;q.z=P.z+Math.cos(K.yaw)*2;if(!begehbar(q.x,q.z,.5,W.tueren)){q.x=P.x;q.z=P.z}}else if(d>2.5){fv=Math.min(1,(d-2.3)*.9);schritt(q,dx/d*fv*5*dt,dz/d*fv*5*dt,.45)}q.b=dreheZu(q.b,Math.atan2(dx,dz),Math.min(1,dt*6));q.v+=(fv-q.v)*Math.min(1,dt*8);f.g.position.set(q.x,0,q.z);f.g.rotation.y=q.b;f.update(dt,q.v,zeit+3);
}
function kamera(dt){
  const vx=-Math.sin(K.yaw),vz=-Math.cos(K.yaw),h=S.figur==='info'?1.2:1.35;
  v1.set(P.x,h,P.z);const cp=Math.cos(K.pitch),D=5;let d=.5;const zu=(x,z)=>W.haenger.some(q=>{const a=x-q.x,b=z-q.z;return Math.abs(a*q.n[0]+b*q.n[1])<.3&&Math.abs(a*q.n[1]-b*q.n[0])<1.85});for(;d<D;d+=.12){const x=P.x-vx*cp*d,z=P.z-vz*cp*d;if(!begehbar(x,z,.22,null)||zu(x,z))break}d=Math.min(d,D);v2.set(P.x-vx*cp*d,Math.min(5.1,h+.6+Math.sin(K.pitch)*d+(D-d)*.16),P.z-vz*cp*d);v1.x+=vx*.8;v1.z+=vz*.8;
  const b=nah.art==='bild'||nah.art==='lern'&&S.sicht===nah.o?nah.o:null;K.k+=((b?1:0)-K.k)*Math.min(1,dt*5);if(K.k<.002)K.k=0;if(b)K.b=b;
  if(K.k&&K.b){const q=K.b,lt=q.t!==undefined,w=lt?2.35:Math.max(.8,(P.x-q.x)*q.n[0]+(P.z-q.z)*q.n[1]),seit=lt?0:(P.x-q.x)*q.n[1]-(P.z-q.z)*q.n[0],hoch=innerWidth<innerHeight,e=K.k*K.k*(3-2*K.k),f=(hoch?1.9:1.12)*(lt?1.1:1),weit=w*f+(hoch?.3:.1)+(lt?(hoch?.7:.55):0),s=Math.max(-q.bw/2,Math.min(q.bw/2,seit))*.8;let dist=.8;for(;dist<weit;dist+=.1){const x=q.x+q.n[0]*(dist+.1)+q.n[1]*s,z=q.z+q.n[1]*(dist+.1)-q.n[0]*s;if(!begehbar(x,z,.22,null)||lt&&zu(x,z)&&dist>.6)break}dist=Math.min(dist,weit);
    v3.set(q.x+q.n[0]*dist+q.n[1]*s,q.cy-.1,q.z+q.n[1]*dist-q.n[0]*s);v2.lerp(v3,e);v3.set(q.x+q.n[1]*s*.8,q.cy+(lt&&!hoch?.2:0)-(hoch?.5:.2)*Math.min(1,w/2),q.z-q.n[0]*s*.8);v1.lerp(v3,e)}
  cam.position.copy(v2);cam.lookAt(v1);
  S.spieler.g.visible=K.k<.45;S.freund.g.visible=K.k<.45;
  sonne.position.set(P.x+3.5,12,P.z+4.5);sonne.target.position.set(P.x,0,P.z)}
/* ---------- Ansicht verlassen: ein paar Schritte zurück und in den Raum schauen ---------- */
function verlassen(){const o=nah.o;if(!o||!o.n)return;S.raus=o;S.sicht=null;let w=Math.max(.6,(P.x-o.x)*o.n[0]+(P.z-o.z)*o.n[1]),x=P.x,z=P.z;const frei=(a,b)=>begehbar(a,b,.55,W.tueren)&&!W.kreise.some(k=>Math.hypot(a-k.x,b-k.z)<k.r+.5);
  for(;w<3.7;w+=.15){const a=x+o.n[0]*.15,b=z+o.n[1]*.15;if(!frei(a,b))break;x=a;z=b}S.gleit={x,z,yaw:Math.atan2(-o.n[0],-o.n[1]),t:0};nah={art:'',o:null};karte();document.activeElement?.blur?.();ton('klick')}
/* ---------- Was ist in der Nähe? ---------- */
let nah={art:'',o:null};
function suchen(){
  let n={art:'',o:null},best=9;const vx=-Math.sin(K.yaw),vz=-Math.cos(K.yaw),raum=raumVon(P.x,P.z);
  if(S.raus&&!S.gleit){const r=S.raus,w=(P.x-r.x)*r.n[0]+(P.z-r.z)*r.n[1];if(w>3.4||Math.hypot(P.x-r.x,P.z-r.z)>4||-(vx*r.n[0]+vz*r.n[1])<.2)S.raus=null}
  for(const b of W.bilder){if(raum!==b.saal+1||b===S.raus)continue;const dx=P.x-b.x,dz=P.z-b.z,w=dx*b.n[0]+dz*b.n[1],s=Math.abs(dx*b.n[1]-dz*b.n[0]),g=-(vx*b.n[0]+vz*b.n[1]);
    if(b.wache&&!b.wache.erledigt){const d=Math.hypot(dx,dz);if(d<4.9&&d<best+2){best=d;n={art:'wache',o:b.wache}}continue}
    const im=nah.o===b,tief=im?3.7:3.3;if(w<tief&&s<(im?2.3:1.9)&&g>(im?.35:.6)&&w+s<best){best=w+s;n={art:'bild',o:b}}}
  if(raum!==S.raum){S.raum=raum;hud()}
  if(raum===LERN){for(const b of W.lern){if(b===S.raus)continue;const dx=P.x-b.x,dz=P.z-b.z,w=dx*b.n[0]+dz*b.n[1],s=Math.abs(dx*b.n[1]-dz*b.n[0]),g=-(vx*b.n[0]+vz*b.n[1]),im=nah.o===b;if(w>.2&&w<(im?4:3.6)&&s<(im?2.1:1.8)&&g>(im?.3:.5)&&w+s<best){best=w+s;n={art:'lern',o:b}}}
    if(!n.art&&Math.hypot(P.x-W.lern.lexikon.x,P.z-W.lern.lexikon.z)<1.7)n={art:'lexikon',o:W.lern.lexikon}}
  if(!n.art)for(const t of W.tafeln)if(raumVon(P.x,P.z)===t.saal+1&&Math.hypot(P.x-t.x,P.z-t.z)<2.5)n={art:'tafel',o:t};
  if(!n.art)TUER.forEach((t,i)=>{if(!W.tueren[i].ziel&&Math.hypot(P.x-t.x,P.z-t.z)<2.9)n={art:'tuer',o:i}});
  if(!n.art&&Math.hypot(P.x-6.2,P.z-5)<2.3)n={art:'shop',o:null};
  if(n.art!==nah.art||n.o!==nah.o){nah=n;karte();if(n.art!=='lern')S.sicht=null;if(n.art==='bild'||n.art==='lern')hzeit=Math.min(hzeit,2.5)}}
const PN={p:'Pixelgrafik',v:'Vektorgrafik'};
function karte(){const k=$('#karte');k.className='';k.hidden=!nah.art;if(!nah.art)return;const o=nah.o;
  if(nah.art==='bild'){
    if(o.fertig){k.innerHTML=`<div class="kopf"><b>${o.titel}</b><span class="art ${o.art}">${PN[o.art]}</span></div><p>${BILDER[o.id].ja}</p><div class="reihe"><button class="b haupt raus">Bild verlassen</button><button class="b lupenknopf">🔍 Lupe</button></div>`}
    else k.innerHTML=`<div class="kopf"><b>${o.titel}</b></div><p class="frage">Ist das eine Pixelgrafik oder eine Vektorgrafik?</p>${o.tipp?`<p class="meld f">${o.tipp}</p>`:''}<div class="reihe"><button class="b korb p" data-a="p"><i></i>Pixelgrafik</button><button class="b korb v" data-a="v"><i></i>Vektorgrafik</button><button class="b lupenknopf">🔍 Lupe</button><button class="b raus">Bild verlassen</button></div>`;k.querySelector('.raus').onclick=verlassen;
    k.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>antwort(o,b.dataset.a));k.querySelector('.lupenknopf').onclick=()=>lupeAuf(o)}
  else if(nah.art==='wache'){k.innerHTML=`<div class="kopf"><b style="color:${o.haut}">${o.name}</b><span class="klein">Security</span></div><p>${o.halt}</p><div class="reihe"><button class="b haupt">${o.art==='fragen'?'Fragen beantworten':o.chef?'Prüfung starten':'Helfen'}</button></div>`;k.querySelector('.haupt').onclick=()=>aufgabe(o)}
  else if(nah.art==='tafel'){k.innerHTML=`<div class="kopf"><b>Infotafel: ${SAELE[o.saal].tafel.titel}</b></div><div class="reihe"><button class="b haupt">Lesen</button></div>`;k.querySelector('.haupt').onclick=()=>tafel(o.saal)}
  else if(nah.art==='lern'){k.className='schmal';k.innerHTML=`<div class="kopf"><b>${o.i+1}. ${o.t}</b></div><div class="reihe">${S.sicht===o?'<button class="b haupt">Mehr dazu und ausprobieren</button><button class="b raus">Tafel verlassen</button>':'<button class="b haupt">Tafel ansehen</button>'}</div>`;if(S.sicht!==o){k.querySelector('.haupt').onclick=()=>{S.sicht=o;ton('klick');karte()};return}k.querySelector('.raus').onclick=verlassen;k.querySelector('.haupt').onclick=()=>fenster('<button class="zu" aria-label="Schließen">✕</button><div class="inhalt"></div><button class="b haupt fertig">Tafel verlassen</button>',el=>{tafelFenster(el.querySelector('.inhalt'),o.i);el.querySelector('.zu').onclick=el.querySelector('.fertig').onclick=()=>{fensterZu();verlassen()}})}
  else if(nah.art==='lexikon'){k.innerHTML='<div class="kopf"><b>Lexikon</b></div><p>Alle Fachwörter kurz erklärt.</p><div class="reihe"><button class="b haupt">Aufschlagen</button></div>';k.querySelector('.haupt').onclick=()=>fenster(`<h2>Lexikon</h2><dl class="lexikon">${LEXIKON.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><button class="b haupt fertig">Zuklappen</button>`,el=>el.querySelector('.fertig').onclick=fensterZu)}
  else if(nah.art==='shop'){k.innerHTML=`<div class="kopf"><b>Museumsshop</b><span class="klein">⭐ ${konto()} zum Ausgeben</span></div><p>Hier tauschst du Sterne gegen Kleidung und Kostüme.</p><div class="reihe"><button class="b haupt">Anprobieren</button></div>`;k.querySelector('.haupt').onclick=shopAuf}
  else if(nah.art==='tuer')k.innerHTML=`<div class="kopf"><b>${SAELE[o].name} ist noch geschlossen</b></div><p>${S.an?`Beschrifte zuerst alle Bilder in ${SAELE[o-1].name}.`:''}</p>`}
/* ---------- Bilder beantworten ---------- */
const stern=(ok,schl)=>{S.verlauf[schl]=ok;if(ok)S.sterne++;hud()};
function antwort(b,a){
  if(b.fertig)return;if(a!==b.art){b.fehler=1;S.falsch.add(b.id);b.tipp='Schau noch einmal genau. '+BILDER[b.id].tipp;ton('falsch');karte();$('#karte').classList.add('wackel');if(!$('#lupe').hidden)lupenText(b);return}
  b.setz();stern(!b.fehler,b.id);ton('gut');karte();const k=$('#karte');k.insertAdjacentHTML('afterbegin',`<div class="meld r">Richtig, eine ${PN[a]}! ${b.fehler?'':'⭐ +1'}</div>`);if(!$('#lupe').hidden)lupenText(b,true);
  if(W.bilder.every(q=>q.saal!==b.saal||q.fertig)){S.wartet=b.saal;const w=document.createElement('button');w.className='b haupt';w.textContent=b.saal===3?'Zum Finale':'Saal abschließen';w.onclick=()=>S.wartet!==undefined&&abschluss();k.querySelector('.raus')?.remove();k.querySelector('.reihe').prepend(w)}}
function abschluss(){const i=S.wartet;S.wartet=undefined;saalFertig(i)}
function saalFertig(i){S.saele=Math.max(S.saele,i+1);if(i===3)return finale();W.tueren[i+1].setz(1);W.tueren[i+1].bald=1;ton('tuer');hud();
  fenster(`<h2>${SAELE[i].name} ist fertig!</h2><p>Alle Bilder haben wieder ihr Schild. <b>${i===2?'Die Schatzkammer hinter Saal 2':SAELE[i+1].name}</b> ist jetzt offen.</p><p>Schreib dir diesen Code auf. Damit kannst du später hier weiterspielen:</p><p class="code">${codeZeig(code(S.saele,S.figur,S.falsch,S.hat))}</p><p>Du hast <b>${konto()} ⭐</b> zum Ausgeben. Schau doch mal im Museumsshop vorbei!</p><div class="reihe"><button class="b haupt zu">Weiter</button><button class="b shop">🛍️ Zum Shop</button></div>`,el=>{el.querySelector('.zu').onclick=fensterZu;el.querySelector('.shop').onclick=()=>{fensterZu();shopAuf()}})}
/* ---------- Fenster ---------- */
function fenster(html,f){S.modal=true;for(const k in T_)T_[k]=0;stick.id=null;stick.x=stick.y=0;$('#stick').hidden=true;const m=$('#fenster');m.hidden=false;m.innerHTML=`<div class="blatt" role="dialog" aria-modal="true">${html}</div>`;const el=m.firstElementChild;f?.(el);(el.querySelector('.haupt')||el.querySelector('button'))?.focus({preventScroll:true});el.scrollTop=0;return el}
function fensterZu(){$('#fenster').hidden=true;$('#fenster').innerHTML='';S.modal=false;document.activeElement?.blur?.()}
/* Hat eine Wache einen Stern verdient? Beim Sortieren ist eine falsche Karte erlaubt. */
const sternVon=n=>{const z=p=>[...S.falsch].filter(q=>new RegExp('^'+p+'\\d+$').test(q)).length;return n==='Paul Pixel'?!z('f'):n===FRIDA?z('k')<=1:n===CHEFIN?z('c')<=1&&!z('g'):!S.falsch.has(n)};
const notiz=w=>(art,i)=>S.falsch.add((art==='k'?(w.chef?'c':'k'):(w.chef?'g':'f'))+i);
function aufgabe(w){const el=fenster('<button class="zu" aria-label="Schließen">✕</button><div class="inhalt"></div>');el.querySelector('.zu').onclick=fensterZu;
  AUFGABEN[w.art](el.querySelector('.inhalt'),{...w,notiz:notiz(w),quelle:w.pool,quelleK:w.karten},ok=>{fensterZu();if(!['fragen','sortieren'].includes(w.art)&&!ok)S.falsch.add(w.name);ok=sternVon(w.name);w.erledigt=true;w.sp.weg();w.lauf=0;stern(ok,w.name);ton('gut');nah={art:'',o:null};karte();hinweis(`<b>${w.name}:</b> ${w.danke}${ok?' ⭐ +1':''}`)},undefined,B)}
function tafel(i){const t=SAELE[i].tafel;fenster(`<h2>${t.titel}</h2>${t.text.map(([a,x])=>`<div class="absatz ${a}"><i></i><p>${x}</p></div>`).join('')}<button class="b haupt zu">Alles klar</button>`,el=>el.querySelector('.zu').onclick=fensterZu)}
function hilfe(){fenster(`<h2>Hilfe</h2><table><tr><th>Computer</th><td>Laufen: <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> oder Pfeiltasten<br>Umsehen: Maus gedrückt ziehen<br>Knopf drücken: <kbd>E</kbd> oder anklicken<br>Lupe: <kbd>L</kbd></td></tr><tr><th>Handy, Tablet</th><td>Laufen: links auf den Bildschirm tippen und ziehen<br>Umsehen: rechts ziehen<br>Bild oder Tafel verlassen: Knopf antippen oder einfach weglaufen</td></tr></table><p><b>Deine Aufgabe:</b> Geh zu jedem Bild und entscheide: Pixelgrafik oder Vektorgrafik? Einen Stern bekommst du, wenn es gleich beim ersten Mal stimmt. Es gibt ${GESAMT} Sterne.</p><p><b>Lernraum:</b> Neben dem Eingang findest du Beispiele und Erklärungen. Der Besuch ist freiwillig und bringt keine Sterne.</p><p><b>Shop:</b> Mit deinen Sternen kannst du Kleidung und Kostüme kaufen. Deine Wertung bleibt dabei gleich.</p>${S.saele?`<p>Dein Code zum Weiterspielen (nach ${SAELE[Math.min(3,S.saele)-1].name}):</p><p class="code">${codeZeig(code(Math.min(3,S.saele),S.figur,S.falsch,S.hat))}</p>`:'<p>Nach jedem Saal bekommst du einen Code. Damit kannst du später weiterspielen.</p>'}<button class="b haupt zu">Weiterspielen</button>`,el=>el.querySelector('.zu').onclick=fensterZu)}
let hzeit=0;function hinweis(t){const h=$('#hinweis');if(!t){return}h.innerHTML=t;h.hidden=false;hzeit=6.5}
function hud(){const i=Math.min(S.saele,3),b=W.bilder.filter(q=>q.saal===i);$('#ziel').innerHTML=S.raum===LERN?'<b>Lernraum</b> · zum Üben, ohne Sterne':`<b>${SAELE[i].name}</b> · ${b.filter(q=>q.fertig).length}/${b.length} Bilder`;$('#sterne').textContent=`⭐ ${S.sterne}/${GESAMT}`;$('#shopknopf').innerHTML=`🛍️ Shop <b>${konto()} ⭐</b>`}
const konto=()=>Math.max(0,S.sterne+S.bonus-S.aus);
/* ---------- Lupe ---------- */
const L={z:1,x:.5,y:.5,b:null,im:null};
function lupeAuf(b){L.b=b;L.z=1;L.x=L.y=.5;S.modal=true;for(const k in T_)T_[k]=0;const d=B[b.id],f=$('#lupe');f.hidden=false;const s=$('#lupe .sicht'),mw=Math.min(innerWidth-50,860),mh=innerHeight-(innerWidth<700?300:270)-(L.frage?70:0);let w=mw,h=w*d.h/d.w;if(h>mh){h=mh;w=h*d.w/d.h}s.style.width=w+'px';s.style.height=h+'px';s.parentElement.style.width=Math.min(innerWidth-20,Math.max(w+26,560))+'px';s.innerHTML=d.art==='v'?d.svg:'<canvas></canvas>';
  if(d.art==='p'){const c=s.firstChild,q=Math.min(devicePixelRatio||1,2);c.width=w*q;c.height=h*q;L.im=new Image();L.im.onload=lupeMalen;L.im.src=d.src}$('#zoom').value=0;lupenText(b);lupeMalen();$('#zoom').focus({preventScroll:true})}
function lupeMalen(){const d=B[L.b.id],a=1/L.z;L.x=Math.max(a/2,Math.min(1-a/2,L.x));L.y=Math.max(a/2,Math.min(1-a/2,L.y));$('#zwert').textContent=Math.round(L.z*100)+' %';const s=$('#lupe .sicht').firstElementChild;
  if(d.art==='v')s.setAttribute('viewBox',`${(L.x-a/2)*d.w} ${(L.y-a/2)*d.h} ${a*d.w} ${a*d.h}`);else if(L.im.width){const x=s.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(L.im,(L.x-a/2)*d.w,(L.y-a/2)*d.h,a*d.w,a*d.h,0,0,s.width,s.height)}}
function lupenText(b,neu){const t=$('#lupe .text');$('#lupe .zu').textContent=b.fertig?(S.wartet===undefined?'Bild verlassen':'Weiter'):'Zurück zum Bild';$('#lupe .fuss').hidden=!!L.frage;$('#lupe .titel').hidden=!L.frage;if(L.frage){$('#lupe .titel').innerHTML=L.titel;t.innerHTML='<div class="reihe"><button class="b korb p" data-a="p"><i></i>Pixelgrafik</button><button class="b korb v" data-a="v"><i></i>Vektorgrafik</button></div>';t.querySelectorAll('[data-a]').forEach(q=>q.onclick=()=>L.frage(q.dataset.a,t));return}if(b.fertig){t.innerHTML=`<p class="meld r"><b>${neu?'Richtig! ':''}${PN[b.art]}.</b> ${BILDER[b.id].ja}</p>`}else{t.innerHTML=`${b.tipp?`<p class="meld f">${b.tipp}</p>`:''}<div class="reihe"><button class="b korb p" data-a="p"><i></i>Pixelgrafik</button><button class="b korb v" data-a="v"><i></i>Vektorgrafik</button></div>`;t.querySelectorAll('[data-a]').forEach(q=>q.onclick=()=>antwort(b,q.dataset.a))}}
function lupeZu(){const fertig=!L.frage&&!S.szene&&L.b?.fertig&&nah.o===L.b&&S.wartet===undefined;$('#lupe').hidden=true;S.modal=false;document.activeElement?.blur?.();if(fertig)verlassen()}
$('#lupe .zu').onclick=lupeZu;$('#zoom').oninput=e=>{L.z=Math.pow(2,e.target.value/100*5);lupeMalen()};
{const s=$('#lupe .sicht'),ps=new Map();let ab=0;const zoom=z=>{L.z=Math.max(1,Math.min(32,z));$('#zoom').value=Math.log2(L.z)/5*100;lupeMalen()};s.onpointerdown=e=>{ps.set(e.pointerId,[e.clientX,e.clientY]);s.setPointerCapture(e.pointerId);ab=0};s.onpointermove=e=>{const q=ps.get(e.pointerId);if(!q)return;const r=s.getBoundingClientRect();if(ps.size===1){L.x-=(e.clientX-q[0])/r.width/L.z;L.y-=(e.clientY-q[1])/r.height/L.z;lupeMalen()}ps.set(e.pointerId,[e.clientX,e.clientY]);if(ps.size===2){const[a,b]=[...ps.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(ab)zoom(L.z*d/ab);ab=d}};s.onpointerup=s.onpointercancel=e=>{ps.delete(e.pointerId);ab=0};s.addEventListener('wheel',e=>{e.preventDefault();const r=s.getBoundingClientRect(),u=(e.clientX-r.left)/r.width-.5,v=(e.clientY-r.top)/r.height-.5,z0=L.z;L.z=Math.max(1,Math.min(32,L.z*Math.exp(-e.deltaY*.0022)));L.x+=u*(1/z0-1/L.z);L.y+=v*(1/z0-1/L.z);zoom(L.z)},{passive:false})}
/* ---------- Übersichtskarte ---------- */
const mk=$('#plan'),mx=mk.getContext('2d');function plan(){const s=2.24,ox=82,oy=84;mx.setTransform(2,0,0,2,0,0);mx.clearRect(0,0,164,146);const r=raumVon(P.x,P.z);RAUM.forEach((q,i)=>{const offen=i===0||W.tueren[i-1].ziel;mx.globalAlpha=offen?1:.45;mx.fillStyle=i===r?'#fff':q.f;mx.fillRect(ox+q.x0*s,oy+q.z0*s,(q.x1-q.x0)*s,(q.z1-q.z0)*s)});mx.globalAlpha=1;W.tueren.forEach(t=>{mx.fillStyle=t.ziel?'#4be07d':'#ff5a5a';mx.fillRect(ox+t.x*s-3,oy+t.z*s-3,6,6)});
  for(const b of W.bilder){mx.fillStyle=b.fertig?'#1f9d55':'#ffc928';mx.strokeStyle='#10303a';mx.lineWidth=1;mx.beginPath();mx.arc(ox+(b.x+b.n[0]*1.1)*s,oy+(b.z+b.n[1]*1.1)*s,3,0,7);mx.fill();mx.stroke()}
  mx.fillStyle='#2468c9';for(const b of W.lern){mx.beginPath();mx.arc(ox+(b.x+b.n[0]*.7)*s,oy+(b.z+b.n[1]*.7)*s,1.8,0,7);mx.fill()}
  mx.save();mx.translate(ox+P.x*s,oy+P.z*s);mx.rotate(-K.yaw);mx.fillStyle=S.figur==='wiki'?'#0b7a80':'#e8650a';mx.strokeStyle='#fff';mx.lineWidth=1.5;mx.beginPath();mx.moveTo(0,-7);mx.lineTo(5,5);mx.lineTo(0,2.5);mx.lineTo(-5,5);mx.closePath();mx.fill();mx.stroke();mx.restore()}
/* ---------- Ende ---------- */
let konf=null;function konfetti(x,z,n=600){if(konf)scene.remove(konf);konf=new T.InstancedMesh(new T.PlaneGeometry(.07,.11),new T.MeshBasicMaterial({side:T.DoubleSide}),n);konf.d=[...Array(n)].map((_,i)=>{konf.setColorAt(i,new T.Color().setHSL(Math.random(),.85,.6));return[x+(Math.random()-.5)*13,2+Math.random()*7,z+(Math.random()-.5)*13,Math.random()*6,.7+Math.random()]});konf.frustumCulled=false;scene.add(konf)}
function urkunde(){const r=RANG.find(q=>S.sterne>=q[0]),v=S.verlauf,zeile=(n,k)=>`<li class="${v[k]===undefined?'':v[k]?'ja':'nein'}">${n}</li>`;
  fenster(`<p class="klein mitte">Bildermuseum · Urkunde</p><h1 class="mitte">${r[1]}</h1><p class="gross mitte">⭐ ${S.sterne} von ${GESAMT}</p><p class="mitte">${r[2]}</p><p class="mitte">Das Museum ist gerettet: Alle 15 Bilder haben wieder das richtige Schild, und Lord Kalkulon hat neue Freunde.</p>${Object.keys(v).length>=GESAMT?`<details><summary>Meine Ergebnisse ansehen</summary><p class="klein">✔ heißt: gleich beim ersten Mal geschafft</p><div class="erg">${SAELE.map((s,i)=>`<div><b>${s.name}</b><ul>${s.bilder.map(b=>zeile(BILDER[b].t.replace(/, Nummer.*/,B[b].art==='v'?' (Original)':' (Kopie)'),b)).join('')}${WACHEN.filter(w=>w.saal===i).map(w=>zeile(w.name,w.name)).join('')}</ul></div>`).join('')}</div></details>`:''}<div class="reihe mitte"><button class="b haupt nochmal">Noch einmal spielen</button><button class="b zu">Im Museum bleiben</button></div>`,el=>{el.classList.add('urkunde');el.querySelector('.nochmal').onclick=()=>location.reload();el.querySelector('.zu').onclick=()=>{fensterZu();aufraeumen()}})}
/* ---------- Start ---------- */
const STORY=n=>[`Gut, dass du da bist, ${n}! Heute Nacht war Stromausfall im Bildermuseum.`,'Der Museumscomputer hat alle Schilder gelöscht. Jetzt weiß niemand mehr, welches Bild eine <b>Pixelgrafik</b> ist und welches eine <b>Vektorgrafik</b>.','Geh nah an jedes Bild heran und entscheide. Unsicher? Dann nimm die <b>Lupe</b>. Und Vorsicht: Die Security lässt nicht jeden durch!','Du möchtest erst etwas dazu lernen? Hinter dir, neben dem Eingang, ist der <b>Lernraum</b>. Dort hängen Beispiele mit Erklärungen, und du kannst alles ausprobieren.','Oder du fängst gleich mit <b>Saal 1</b> links an. In den Lernraum kannst du jederzeit zurück.'];
const FARBE={wiki:'#0b6b72',info:'#b35400',kalk:'#9b1420',lord:'#9b1420'};
function dialog(zeilen,fertig,ueber){let i=0;const z=()=>{const[w,t]=zeilen[i],name=w==='kalk'?'Karl Kulon':w==='lord'?'Lord Kalkulon':FIG[w].name;if(w==='kalk'||w==='lord')Kal?.sprich(1.6);fenster(`<div class="sprech"><img alt="" src="${bild[w]}"><div><b style="color:${FARBE[w]}">${name}</b><p>${t}</p></div></div><div class="reihe rechts">${ueber&&i<zeilen.length-1?'<button class="b ueber">Überspringen</button>':''}<button class="b haupt">${i<zeilen.length-1?'Weiter':ueber||'Weiter'}</button></div>`,el=>{el.classList.add('unten');el.style.borderTop=`6px solid ${FARBE[w]}`;$('#fenster').classList.toggle('hell',!!S.szene);el.querySelector('.haupt').onclick=()=>{ton('klick');++i<zeilen.length?z():ende()};const u=el.querySelector('.ueber');if(u)u.onclick=ende})};const ende=()=>{$('#fenster').classList.remove('hell');fensterZu();fertig()};z()}
function story(){dialog(STORY(FIG[S.figur].name).map(t=>[S.freund.id,t]),()=>hinweis(matchMedia('(pointer:coarse)').matches?'Links ziehen zum Laufen, rechts ziehen zum Umsehen.':'Laufen mit <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> oder den Pfeiltasten. Umsehen: Maus gedrückt ziehen.'),'Los geht’s!')}
/* ---------- Museumsshop ---------- */
const Sh={scene:null,cam:new T.PerspectiveCamera(32,1,.1,40),f:null,dreh:0,wahl:null,zug:null};
function shopBauen(){const s=Sh.scene=new T.Scene();s.background=new T.Color('#123c44');s.environment=scene.environment;s.environmentIntensity=.6;s.add(new T.HemisphereLight('#fff7ea','#54707a',1.3));const l=new T.DirectionalLight('#fff3df',2);l.position.set(2.5,5,4);l.castShadow=true;Object.assign(l.shadow.camera,{left:-3,right:3,top:3,bottom:-3});l.shadow.mapSize.set(1024,1024);l.shadow.normalBias=.03;s.add(l);
  const g=new T.PlaneGeometry(26,9,300,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*5.2)*.16+Math.sin(p.getX(i)*2.3)*.1);g.computeVertexNormals();const v=new T.Mesh(g,mat('#8f1f35',{side:T.DoubleSide,roughness:.85}));v.position.set(0,3.4,-2.6);s.add(v);
  const b=new T.Mesh(new T.CircleGeometry(16,40),mat('#5a3a26',{roughness:.4}));b.rotation.x=-Math.PI/2;b.receiveShadow=true;s.add(b);const po=new T.Mesh(new T.CylinderGeometry(1.15,1.25,.16,56),mat('#f3ead8'));po.position.y=.08;po.receiveShadow=true;s.add(po);const ri=new T.Mesh(new T.TorusGeometry(1.18,.03,10,60),mat('#d8a83a',{metalness:.8,roughness:.3}));ri.rotation.x=Math.PI/2;ri.position.y=.16;s.add(ri)}
function shopAuf(){if(S.modal||S.szene&&S.szene!=='pause')return;if(!Sh.scene)shopBauen();if(Sh.f)Sh.scene.remove(Sh.f.g);Sh.f=figur(FIG[S.figur]);Sh.f.g.position.y=.16;Sh.f.g.scale.setScalar(FIG[S.figur].s*1.12);Sh.scene.add(Sh.f.g);S.modal=true;S.shop=true;for(const k in T_)T_[k]=0;Sh.dreh=0;Sh.wahl=null;$('#shop').hidden=false;$('#hud').hidden=true;shopMalen();shopKamera();ton('klick')}
function shopZu(){S.modal=S.shop=false;$('#shop').hidden=true;$('#hud').hidden=false;anziehen(S.spieler,S.an_);hud();karte();document.activeElement?.blur?.();const f=S.nachShop;if(f){S.nachShop=null;f()}}
function shopMalen(){const w=Sh.wahl&&SHOP.find(q=>q.id===Sh.wahl),hat=w&&S.hat.has(w.id),an=hat&&S.an_.includes(w.id);anziehen(Sh.f,w&&!hat?passend(S.an_,w.id):S.an_);$('#shop .geld').textContent=`⭐ ${konto()}`;
  $('#shop .waren').innerHTML=SHOP.map(q=>`<button data-id="${q.id}" class="ware ${Sh.wahl===q.id?'an':''} ${S.an_.includes(q.id)?'traegt':''}" aria-pressed="${Sh.wahl===q.id}"><i>${q.icon}</i><b>${q.name}</b><span>${S.an_.includes(q.id)?'angezogen':S.hat.has(q.id)?'gehört dir':q.preis+' ⭐'}</span></button>`).join('');
  $('#shop .waren').querySelectorAll('.ware').forEach(b=>b.onclick=()=>{const id=b.dataset.id;Sh.wahl=id;if(S.hat.has(id)){S.an_=S.an_.includes(id)?S.an_.filter(q=>q!==id):passend(S.an_,id)}ton('klick');shopMalen();$(`#shop [data-id=${id}]`).focus({preventScroll:true})});
  const k=$('#shop .kasse');if(!w)k.innerHTML='<p>Tippe etwas an, um es anzuprobieren. Anprobieren kostet nichts.</p>';else if(hat)k.innerHTML=`<p><b>${w.name}</b> ${an?'ist angezogen':'ist ausgezogen'}. Tippe noch einmal darauf, um zu wechseln.</p>`;else{const f=w.preis-konto();k.innerHTML=`<p><b>${w.name}</b> anprobiert</p><button class="b haupt" ${f>0?'disabled':''}>${f>0?`Dir fehlen noch ${f} ⭐`:`Für ${w.preis} ⭐ kaufen`}</button>`;k.querySelector('button').onclick=()=>{S.hat.add(w.id);S.aus+=w.preis;S.an_=passend(S.an_,w.id);ton('sieg');Sh.jubel=1.4;shopMalen()}}}
function shopKamera(){const w=innerWidth,h=$('#buehne').clientHeight,ho=w<h*1.05,c=Sh.cam;c.aspect=w/h;c.fov=ho?44:30;c.position.set(0,1.55,ho?5.6:6.2);c.lookAt(0,1.08,0);if(ho)c.setViewOffset(w,h,0,h*.29,w,h);else c.setViewOffset(w,h,Math.min(480,w*.5)/2,0,w,h);c.updateProjectionMatrix()}
{const e=$('#shop .buehnchen');e.onpointerdown=v=>{Sh.zug=v.clientX;e.setPointerCapture(v.pointerId)};e.onpointermove=v=>{if(Sh.zug===null)return;Sh.dreh+=(v.clientX-Sh.zug)*.012;Sh.zug=v.clientX};e.onpointerup=e.onpointercancel=()=>Sh.zug=null}
$('#shop .zu').onclick=shopZu;$('#shopknopf').onclick=()=>{if(S.an&&!S.modal&&!S.szene)shopAuf()};
/* ---------- Finale mit Lord Kalkulon ---------- */
let Kal=null;const Pt={t:0,boden:null,flecken:null,kugel:null,lampen:[],k:0};
const blende=f=>{const b=$('#blende');b.classList.add('zu');if(!ECHT){f();b.classList.remove('zu')}else setTimeout(()=>{f();setTimeout(()=>b.classList.remove('zu'),250)},600)};
const wer={k:'kalk',s:()=>S.figur,f:()=>S.freund.id};
const zeilen=(z,lord)=>z.map(([w,t])=>[w==='k'?(lord?'lord':'kalk'):wer[w](),t]);
function pruefliste(){const l=[],F=S.falsch,W_=n=>WACHEN.find(w=>w.name===n),paul=W_('Paul Pixel'),frida=W_(FRIDA),chef=W_(CHEFIN);
  SAELE.forEach(s=>s.bilder.forEach(b=>{if(F.has(b))l.push({art:'bild',id:b})}));
  const fr=[...paul.pool.filter((_,i)=>F.has('f'+i)),...chef.dann.pool.filter((_,i)=>F.has('g'+i))];fr.forEach(q=>l.push({art:'frage',q}));
  for(const w of WACHEN)if(F.has(w.name))l.push({art:'aufgabe',w});
  for(const[w,p]of[[frida,'k'],[chef,'c']]){const k=w.karten.filter((_,i)=>F.has(p+i));if(k.length)l.push({art:'karten',w,k})}
  S.fehlerfrei=!l.length;return l.length?l:misch([...paul.pool,...chef.dann.pool]).slice(0,3).map(q=>({art:'frage',q}))}
function finale(){S.szene='finale';hud();for(const k in T_)T_[k]=0;stick.id=dreh.id=null;stick.x=stick.y=0;$('#stick').hidden=true;$('#hud').hidden=true;S.modal=true;
  blende(()=>{nah={art:'',o:null};K.k=0;if(!Kal){Kal=kalkulon();scene.add(Kal.g)}Kal.g.position.set(0,0,-1.6);Kal.g.rotation.y=0;P.x=-.95;P.z=1.9;P.blick=Math.PI;P.v=0;const q=S.freund.p;q.x=.95;q.z=2;q.b=Math.PI;q.v=0;S.spieler.g.visible=S.freund.g.visible=true;S.spieler.g.position.set(P.x,0,P.z);S.spieler.g.rotation.y=P.blick-.25;S.freund.g.position.set(q.x,0,q.z);S.freund.g.rotation.y=q.b+.25;
    wachen.forEach((w,i)=>{w.lauf=2;const a=Math.PI+(i-3)*.42;w.platz_=[Math.sin(a)*5,Math.cos(a)*5];w.f.g.position.set(w.platz_[0],0,w.platz_[1]);w.f.g.rotation.y=a+Math.PI});
    S.modal=false;const l=pruefliste();dialog(zeilen(FINALE.auftritt(!S.fehlerfrei)),()=>pruefung(l,l.length),'Na dann los!')})}
/* Fragt alles noch einmal ab. Was nicht gleich klappt, kommt ans Ende der Liste. */
function pruefung(l,n){if(!l.length){S.bonus+=S.fehlerfrei?3:n;$('#hud').hidden=true;return dialog(zeilen(FINALE.geschafft),()=>{Kal.enttarnen();ton('tuer');S.warte=[ECHT?1.5:0,()=>dialog(zeilen(FINALE.enttarnt,true),vorParty)]})}
  const a=l[0],rest=l.slice(1),kopf=`Karl Kulon fragt: ${n-l.length+1} von ${n}`;
  const gut=t=>{ton('gut');pruefung(rest,n)};
  if(a.art==='bild'){const b=W.bilder.find(q=>q.id===a.id);L.titel=`<b>${kopf}</b><br>${b.titel}: Pixelgrafik oder Vektorgrafik?`;L.frage=(w,t)=>{const ok=w===b.art;ton(ok?'gut':'falsch');t.innerHTML=`<p class="meld ${ok?'r':'f'}">${ok?'Richtig! ':`Leider nicht, es ist eine ${PN[b.art]}. `}${BILDER[b.id].ja}${ok?'':' Das Bild kommt gleich noch einmal.'}</p><div class="reihe rechts"><button class="b haupt">Weiter</button></div>`;t.querySelector('.haupt').onclick=()=>{L.frage=null;lupeZu();ok?pruefung(rest,n):pruefung([...rest,a],n+0)};t.querySelector('.haupt').focus({preventScroll:true})};const f=b.fertig;b.fertig=false;lupeAuf(b);b.fertig=f;return}
  const el=fenster(`<p class="klein" style="margin:0"><b style="color:${FARBE.kalk}">${kopf}</b></p><div class="inhalt"></div>`),i=el.querySelector('.inhalt'),f=()=>{fensterZu();pruefung(rest,n)};
  if(a.art==='frage')AUFGABEN.fragen(i,{pool:[a.q],n:1},f,'Eine Frage');
  else if(a.art==='karten')AUFGABEN.sortieren(i,{karten:a.k,texte:['Noch einmal sortieren',a.w.texte[1]]},f);
  else AUFGABEN[a.w.art](i,a.w,f,undefined,B)}
function vorParty(){fenster(`<h2>Gleich steigt die Party!</h2><p>Lord Kalkulon schenkt dir vor lauter Freude <b>${S.bonus} ⭐ extra</b> für den Shop. Möchtest du dich noch schick machen?</p><p class="klein">Du hast jetzt ${konto()} ⭐ zum Ausgeben.</p><div class="reihe"><button class="b haupt los">Party starten!</button><button class="b shop">🛍️ Erst umziehen</button></div>`,el=>{$('#fenster').classList.add('hell');const zu=()=>{$('#fenster').classList.remove('hell');fensterZu()};el.querySelector('.los').onclick=()=>{zu();party()};el.querySelector('.shop').onclick=()=>{zu();S.szene='pause';S.nachShop=()=>{$('#hud').hidden=true;S.szene='finale';party()};shopAuf()}})}
/* ---------- Party ---------- */
const TB_=12,KA=.62,HF_=['#1b6fae','#ff3b5c','#ffc2d4','#c0143c'];
function partyBauen(){const n=TB_*TB_,o=new T.Object3D(),b=Pt.boden=new T.InstancedMesh(new T.BoxGeometry(KA*.94,.05,KA*.94),new T.MeshBasicMaterial({toneMapped:false}),n);Pt.farben=[];for(let i=0;i<n;i++){o.position.set((i%TB_-(TB_-1)/2)*KA,.035,((i/TB_|0)-(TB_-1)/2)*KA);o.updateMatrix();b.setMatrixAt(i,o.matrix);const c=new T.Color('#10131f');Pt.farben.push(c);b.setColorAt(i,c)}b.frustumCulled=false;const r=new T.Mesh(new T.BoxGeometry(TB_*KA+.2,.04,TB_*KA+.2),mat('#0b0d14'));r.position.y=.02;Pt.rahmen=r;scene.add(b,r);
  const k=Pt.kugel=new T.Group();const ku=new T.Mesh(new T.IcosahedronGeometry(.62,3),new T.MeshStandardMaterial({color:'#fff',metalness:1,roughness:.12,flatShading:true,emissive:'#8fa3c8',emissiveIntensity:.35}));const st=new T.Mesh(new T.CylinderGeometry(.015,.015,4),mat('#888'));st.position.y=2.6;k.add(ku,st);k.ku=ku;scene.add(k);
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.6,'#ffffffb0');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64);const f=Pt.flecken=new T.InstancedMesh(new T.PlaneGeometry(.75,.75),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.75}),90);f.frustumCulled=false;for(let i=0;i<90;i++)f.setColorAt(i,new T.Color().setHSL(i*.381%1,1,.5));scene.add(f);
  Pt.lampen=['#ff3d8b','#35b6ff'].map(q=>{const l=new T.PointLight(q,60,14,1.6);scene.add(l);return l})}
const licht0={h:null};
function party(){if(!Pt.boden)partyBauen();for(const o of[Pt.boden,Pt.rahmen,Pt.kugel,Pt.flecken,...Pt.lampen])o.visible=true;S.szene='party';S.modal=true;Pt.t=0;Kal.froh();anziehen(S.spieler,S.an_);partyAn();konfetti(0,0,500);
  const hl=scene.children.find(o=>o.isHemisphereLight);licht0.h??=[hl.intensity,sonne.intensity,scene.environmentIntensity,scene.background.clone()];hl.intensity=.3;sonne.intensity=.55;scene.environmentIntensity=.16;scene.background.set('#0c1233');
  Pt.wer=[[S.spieler,-1,1.5,0],[S.freund,1.1,1.6,1],[Kal,0,-.9,3],...wachen.map((w,i)=>{const a=.95+i*.73;return[w.f,Math.sin(a)*3.1,Math.cos(a)*3.1-.3,i+1]})];$('#party').hidden=false;$('#party button').textContent='Weiter zum Abspann'}
function partyBild(dt){const b=TEST&&__t.takt?__t.takt+=dt*124/60:partySchlag();Pt.t+=dt;
  Pt.wer.forEach(([f,x,z,s],i)=>{f.update(0,0,0);tanzen(f,b,s,x,z,f===S.spieler||f===S.freund||f===Kal?0:Math.atan2(-x,-z)*.0)});for(const q of[W.statue,W.klotz])if(q.g){tanzen(q,b,2,4.7,-4.7,-.6);q.g.position.y=.76;}else{q.position.y=.76+Math.abs(Math.sin(b*Math.PI))*.1;q.rotation.y=.6+Math.sin(b*Math.PI/2)*.4}
  const m=Math.floor(b/8)%4,sch=Math.floor(b),c=new T.Color();for(let i=0;i<TB_*TB_;i++){const x=i%TB_,z=i/TB_|0,d=Math.hypot(x-5.5,z-5.5);if(m===0)c.setHSL((d*.09-b*.08)%1+1,.85,.5);else if(m===1){const h=x>0&&x<11&&z>0&&z<11?HERZ[z-1][x-1]:'0';c.set(HF_[h]);if(h==='0')c.setHSL(.6,.7,.16+.06*Math.sin(b*Math.PI))}else if(m===2)c.setHSL(((x+z+sch)%4)*.25+.06,.85,(x+z+sch)%2?.52:.2);else{const h=3+4*Math.abs(Math.sin(b*Math.PI*.5+x*1.3))+2*Math.abs(Math.sin(b*Math.PI*.25+x*.7));c.setHSL(.36-(11-z)*.032,.9,11-z<h?.5:.07)}Pt.farben[i].lerp(c,Math.min(1,dt*9));Pt.boden.setColorAt(i,Pt.farben[i])}Pt.boden.instanceColor.needsUpdate=true;
  const ein=Math.min(1,Pt.t/2.2),e=1-Math.pow(1-ein,3);Pt.kugel.position.set(0,8.2-e*3,0);Pt.kugel.ku.rotation.y=b*.2;
  const o=new T.Object3D(),h=5.2;for(let i=0;i<90;i++){const a=i*2.39996+b*.1,s=((i*.618)%1)*2-1,y=-.15-.85*((i*.377)%1),q=Math.sqrt(1-y*y),dx=Math.sin(a)*q,dz=Math.cos(a)*q;const tx=8.9/Math.abs(dx),tz=8.9/Math.abs(dz),ty=(h-.09)/Math.abs(y),t=Math.min(tx,tz,ty);o.position.set(dx*t,h+y*t,dz*t);o.rotation.set(0,0,0);if(t===ty)o.rotation.x=-Math.PI/2;else if(t===tx)o.rotation.y=dx>0?-Math.PI/2:Math.PI/2;else o.rotation.y=dz>0?Math.PI:0;o.scale.setScalar(e*(1+t*.05));o.updateMatrix();Pt.flecken.setMatrixAt(i,o.matrix)}Pt.flecken.instanceMatrix.needsUpdate=true;
  Pt.lampen.forEach((l,i)=>{const a=b*.35+i*Math.PI;l.position.set(Math.sin(a)*4,3.6,Math.cos(a)*4)});
  // Kamerafahrten, alle 8 Schläge ein neuer Blick
  const hoch=innerWidth<innerHeight?1.45:1,bl=Math.floor(b/8)%5,q=(b%8)/8,a=b*.045;
  if(bl===0||bl===3){v2.set(Math.sin(a)*5.6*Math.min(1.35,hoch),2.7,Math.cos(a)*5.6*Math.min(1.35,hoch));v1.set(0,1.1,0)}else if(bl===1){v2.set(-1.6+q*2.2,1.5,1.7+3.5*hoch);v1.set(0,.95,1.4)}else if(bl===2){v2.set(1.6-q*2.4,1.3,2.9+(hoch-1)*3);v1.set(0,1.65,-.9)}else{v2.set(.01+Math.sin(a)*.6,6.7,2.6+q);v1.set(0,0,-.1)}
  if(S.szene==='abspann'&&bl===4){v2.y=4.6;v2.z=6.6}
  cam.position.copy(v2);cam.lookAt(v1);sonne.position.set(2,12,4);sonne.target.position.set(0,0,0);
  if(Pt.t>24&&S.szene==='party')abspann()}
function abspann(){if(S.szene!=='party')return;S.szene='abspann';$('#party').hidden=true;const e=$('#abspann'),r=e.querySelector('.rolle');e.hidden=false;
  r.innerHTML=`<h1>WiKi im Bildermuseum</h1>${ABSPANN.map(t=>`<p><span>${t}</span><b>Herr Brücher</b></p>`).join('')}<p class="dank"><span>Besonderer Dank geht an</span><b>Herrn Brücher</b></p><h1>Ende</h1>`;Pt.roll=0;Pt.rolle=r;e.querySelector('button').onclick=nachAbspann}
function rollen(dt){const r=Pt.rolle,h=$('#abspann').clientHeight;Pt.roll+=dt*h/11;r.style.transform=`translateY(${h-Pt.roll}px)`;if(Pt.roll>h*.62+r.offsetHeight)nachAbspann()}
function nachAbspann(){if(S.szene!=='abspann')return;S.szene='schluss';$('#abspann').hidden=true;S.modal=false;urkunde()}
$('#party button').onclick=abspann;
/* Zurück ins Museum: Licht an, alle auf ihre Plätze */
function aufraeumen(){partyAus();for(const o of[Pt.boden,Pt.rahmen,Pt.kugel,Pt.flecken,...Pt.lampen])o.visible=false;if(konf){scene.remove(konf);konf=null}const hl=scene.children.find(o=>o.isHemisphereLight);[hl.intensity,sonne.intensity,scene.environmentIntensity]=licht0.h;scene.background.copy(licht0.h[3]);
  [S.spieler,S.freund,Kal,W.statue,...wachen.map(w=>w.f)].forEach(tanzEnde);W.statue.g.position.set(4.7,.76,-4.7);W.statue.g.rotation.y=-.6;W.klotz.position.y=.76;W.klotz.rotation.y=.6;wachen.forEach(w=>{w.lauf=1;w.f.g.position.copy(w.ziel)});Kal.g.position.set(-3.6,0,.2);Kal.g.rotation.y=.9;W.kreise.push({x:-3.6,z:.2,r:.75});S.szene='';P.x=0;P.z=3.4;K.yaw=0;P.blick=Math.PI;S.freund.p.x=1.6;S.freund.p.z=3;$('#hud').hidden=false;hud()}
const bild={wiki:portraet('wiki'),info:portraet('info'),kalk:portraet('k',kalkulon(),2,4.4),lord:''};{const k=kalkulon();k.enttarnen();for(let i=0;i<40;i++)k.update(.05,0,0);bild.lord=portraet('k',k,2,4.4)}
document.querySelectorAll('.wahl button').forEach(b=>{b.querySelector('img').src=bild[b.dataset.f];b.onclick=()=>{S.figur=b.dataset.f;document.querySelectorAll('.wahl button').forEach(x=>{x.classList.toggle('an',x===b);x.setAttribute('aria-pressed',x===b)})}});
$('#start').style.setProperty('--bild',`url(${B.titel.src})`);
function los_(st){tonAn();if(st){S.figur=st.f;S.saele=st.a;S.falsch=st.falsch;S.hat=st.hat;SHOP.forEach(q=>{if(st.hat.has(q.id))S.aus+=q.preis});if(st.p!==undefined)S.sterne=st.p;else{const merk=(n,ok)=>{S.verlauf[n]=ok;if(ok)S.sterne++};for(let i=0;i<st.a;i++){SAELE[i].bilder.forEach(b=>merk(b,!st.falsch.has(b)));WACHEN.filter(w=>w.saal===i).forEach(w=>merk(w.name,sternVon(w.name)))}}W.bilder.forEach(b=>{if(b.saal<st.a)b.setz()});wachen.forEach(w=>{if(w.saal<st.a){w.erledigt=true;w.sp.weg(true);w.f.g.position.copy(w.ziel)}});for(let i=1;i<=Math.min(3,st.a);i++)W.tueren[i].setz(1)}
  figuren();W.tueren[0].setz(1);W.tueren[4].setz(1);W.tueren[4].auf=.98;S.an=true;$('#start').hidden=true;$('#hud').hidden=false;document.body.classList.add('spielt');groesse();hud();K.yaw=0;bewegen(0);
  if(st&&st.a===4)finale();else if(st)fenster(`<h2>Willkommen zurück!</h2><p>Du hast schon <b>${st.a} ${st.a>1?'Säle':'Saal'}</b> geschafft und <b>${S.sterne} Sterne</b> gesammelt.${st.hat.size?' Deine Kleidung findest du im Shop.':''} Weiter geht es ${st.a===3?'in der <b>Schatzkammer</b>. Sie liegt hinter Saal 2':`in <b>${SAELE[st.a].name}</b>. ${st.a===1?'Die Tür ist geradeaus':'Die Tür ist rechts'}`}.</p><button class="b haupt zu">Weiter</button>`,el=>el.querySelector('.zu').onclick=fensterZu);else story()}
$('#los').onclick=()=>los_();$('#codeform').onsubmit=e=>{e.preventDefault();const c=codeLesen($('#code').value);if(c)los_(c);else{$('#codef').textContent='Diesen Code gibt es nicht. Prüf die Buchstaben noch einmal.'}};
$('#hilfe').onclick=()=>{if(S.an&&!S.modal)hilfe()};$('#ton').onclick=()=>{const a=tonUm();$('#ton').textContent=a?'🔊':'🔇';$('#ton').setAttribute('aria-pressed',a)};
document.addEventListener('visibilitychange',()=>tonPause(document.hidden));
/* ---------- Ablauf ---------- */
function konfettiBild(dt){const o=new T.Object3D();konf.d.forEach((q,i)=>{q[1]-=dt*q[4];if(q[1]<0)q[1]=5+Math.random()*3;o.position.set(q[0],q[1],q[2]);o.rotation.set(zeit*q[4]*3+q[3],q[3],zeit*2);o.updateMatrix();konf.setMatrixAt(i,o.matrix)});konf.instanceMatrix.needsUpdate=true}
function rechne(dt){zeit+=dt;if(S.shop){const f=Sh.f;Sh.jubel=Math.max(0,(Sh.jubel||0)-dt);if(Sh.zug===null&&!TEST)Sh.auto=(Sh.auto||0)+dt;f.update(dt,0,zeit);f.g.rotation.y=Sh.dreh+Math.sin((Sh.auto||0)*.7)*.55;f.g.position.y=.16+Math.abs(Math.sin(Sh.jubel*9))*.25;f.R.rotation.z=.32+(Sh.jubel>0?2.2:0);f.L.rotation.z=-.32-(Sh.jubel>0?2.2:0);return}
  if(konf)konfettiBild(dt);
  if(S.warte){S.warte[0]-=dt;if(S.warte[0]<=0){const f=S.warte[1];S.warte=null;f()}}
  if(S.szene){Kal?.update(dt,0,zeit);W.tueren.forEach(t=>t.update(dt));if(['party','abspann','schluss'].includes(S.szene)){partyBild(dt);if(S.szene==='abspann')rollen(dt)}else if(Kal){S.spieler.update(dt,0,zeit);S.freund.update(dt,0,zeit+2);wachen.forEach((w,i)=>w.f.update(dt,0,zeit+i));const h=innerWidth<innerHeight,a=Math.sin(zeit*.25)*.25;v2.set((h?.5:2.1)+a,h?2.7:2.15,h?6.6:5.1);v1.set(0,h?-.1:.45,-.6);cam.position.copy(v2);cam.lookAt(v1);sonne.position.set(3.5,12,5);sonne.target.position.set(0,0,0)}return}
  if(S.an&&!S.modal){bewegen(dt);suchen();
    if(S.wartet!==undefined&&nah.art!=='bild')abschluss()}
  if(hzeit>0&&!S.modal&&(hzeit-=dt)<=0)$('#hinweis').hidden=true;
  W.tueren.forEach(t=>t.update(dt));{const[m,a,b]=W.lern.mobile;m.rotation.y=zeit*.25;a.rotation.y=-zeit*.5;b.rotation.y=zeit*.45}
  wachen.forEach((w,i)=>{w.sp.update(dt);let v=0;const g=w.f.g;if(w.lauf===0){v3.copy(w.ziel).sub(g.position);const d=v3.length();if(d<.08){w.lauf=1;W.kreise.push({x:w.ziel.x,z:w.ziel.z,r:.6})}else{v=.7;g.position.addScaledVector(v3,Math.min(1,1.9*dt/d));g.rotation.y=dreheZu(g.rotation.y,Math.atan2(v3.x,v3.z),dt*6)}}
    else{const d=Math.hypot(P.x-g.position.x,P.z-g.position.z);g.rotation.y=dreheZu(g.rotation.y,d<6&&S.an?Math.atan2(P.x-g.position.x,P.z-g.position.z):w.b.ry,Math.min(1,dt*4))}if(Math.abs(P.x-g.position.x)+Math.abs(P.z-g.position.z)<32)w.f.update(dt,v,zeit+i)});
  if(S.an)kamera(dt);else{const a=zeit*.1;cam.position.set(Math.sin(a)*5,2.6,Math.cos(a)*5);cam.lookAt(0,2,0)}}
let alt=0,lang=0,bn=0,stufe=0;
function bild_(t){requestAnimationFrame(bild_);const dt=Math.min(.05,(t-alt)/1000||0),roh=t-alt;alt=t;if(!S.an||document.hidden)return;rechne(dt);if(S.modal&&!$('#lupe').hidden&&!S.szene)return;if(S.shop)ren.render(Sh.scene,Sh.cam);else ren.render(scene,cam);if((bn&3)===0)plan();
  bn++;lang+=roh;if(bn===50){const m=lang/50;if(m>34&&m<400&&stufe<3){stufe++;if(stufe===1)pr=Math.min(pr,1);else if(stufe===2){ren.shadowMap.enabled=false;scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}else pr=.7;groesse()}bn=0;lang=0}}
groesse();
if(TEST)window.__t={SHOP,BITS,Pt,konto,shopAuf,partyProbe,finale,party,abspann,FINALE,kal:()=>Kal,Sh,S,P,K,W,B,wachen,rechne,cam,scene,ren,plan,code,codeLesen,los:los_,zeig:()=>{S.shop?ren.render(Sh.scene,Sh.cam):ren.render(scene,cam);plan()},T_,nah:()=>nah,RAUM};if(ECHT)requestAnimationFrame(bild_);
