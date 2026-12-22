import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import B from './bilder.json';
import {SAELE,BILDER,WACHEN,RANG} from './daten.js';
import {figur} from './figuren.js';
import {bauWelt,begehbar,raumVon,RAUM,TUER} from './welt.js';
import {AUFGABEN,misch} from './aufgaben.js';
import {ton,tonAn,tonUm,tonPause} from './ton.js';
const $=s=>document.querySelector(s),TEST=location.hash==='#test';
const FIG={wiki:{name:'WiKi',haut:'#1b8d84',s:.88},info:{name:'Info',haut:'#ec7a17',s:.72,info:true,b:.6,h:1.22}};
const GESAMT=22;
/* ---------- Code zum Weiterspielen: Säle, Sterne und Figur ---------- */
const ALPH='ABCDEFGHJKLMNPRSTUVWXYZ2345789';
const code=(saele,sterne,f)=>{let n=((saele*30+sterne)*2+(f==='info'?1:0)+37)*2741%810000,s='';for(let i=0;i<4;i++){s=ALPH[n%30]+s;n=Math.floor(n/30)}return s};
const codeLesen=c=>{c=c.toUpperCase().replace(/[^A-Z0-9]/g,'');for(let a=1;a<=3;a++)for(let p=0;p<=GESAMT;p++)for(const f of['wiki','info'])if(code(a,p,f)===c)return{a,p,f};return null};
/* ---------- Szene ---------- */
let ren;try{ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){$('#start').innerHTML='<div class="blatt"><h1>Das klappt hier leider nicht</h1><p>Dieser Browser kann keine 3D-Grafik (WebGL) anzeigen. Probier es mit einem aktuellen Chrome, Edge, Firefox oder Safari.</p></div>';throw e}
ren.outputColorSpace=T.SRGBColorSpace;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.02;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
$('#buehne').append(ren.domElement);
const scene=new T.Scene();scene.background=new T.Color('#9fc4e6');const cam=new T.PerspectiveCamera(60,1,.08,90);
{const p=new T.PMREMGenerator(ren);scene.environment=p.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.55}
scene.add(new T.HemisphereLight('#fff7ea','#8a7460',1.15));
const sonne=new T.DirectionalLight('#fff1d8',1.7);sonne.castShadow=true;sonne.shadow.mapSize.set(1024,1024);Object.assign(sonne.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:30});sonne.shadow.bias=-.0006;sonne.shadow.normalBias=.03;scene.add(sonne,sonne.target);
let pr=Math.min(devicePixelRatio||1,1.75);
function groesse(){const w=innerWidth,h=$('#buehne').clientHeight;ren.setPixelRatio(pr);ren.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?74:60;cam.updateProjectionMatrix()}
addEventListener('resize',groesse);
/* ---------- Welt ---------- */
const ordnung=SAELE.map((s,i)=>TEST?s.bilder:i===3?[s.bilder[0],...misch(s.bilder.slice(1))]:misch(s.bilder));
const W=bauWelt(scene,B,ordnung);
const wachen=WACHEN.map(d=>{const b=W.bilder.find(q=>q.saal===d.saal&&q.platz===d.platz),f=figur({haut:d.haut,b:d.chef?.74:.68,h:d.chef?1.86:1.66,wache:true,chef:d.chef});const sp=W.sperre(b);
  const punkt=(vor,seit)=>new T.Vector3(b.x+b.n[0]*vor+b.n[1]*seit,0,b.z+b.n[1]*vor-b.n[0]*seit);const w={...d,b,f,sp,erledigt:false,pos:punkt(2.5,.0),ziel:punkt(.75,-3.0),kr:null};f.g.position.copy(w.pos);f.g.rotation.y=b.ry;scene.add(f.g);b.wache=w;return w});
const S={figur:'wiki',sterne:0,saele:0,an:false,modal:false,spieler:null,freund:null,verlauf:{}};
const P={x:0,z:4,yaw:0,blick:Math.PI,v:0},K={yaw:0,pitch:.2,k:0,ziel:new T.Vector3(),pos:new T.Vector3()};
function figuren(){for(const k of['spieler','freund'])if(S[k])scene.remove(S[k].g);const a=S.figur,b=a==='wiki'?'info':'wiki',mk=n=>{const f=figur(FIG[n]);f.g.scale.setScalar(FIG[n].s);scene.add(f.g);return f};S.spieler=mk(a);S.freund=mk(b);S.freund.p={x:1.6,z:2.2,b:0,v:0};S.freund.name=FIG[b].name}
/* Porträts für die Auswahl */
function portraet(n){const s=new T.Scene();s.environment=scene.environment;s.add(new T.HemisphereLight('#fff','#a98',1.5));const l=new T.DirectionalLight('#fff',2);l.position.set(2,3,4);s.add(l);const f=figur(FIG[n]);f.update(0,0,0);f.g.rotation.y=-.3;s.add(f.g);const c=new T.PerspectiveCamera(27,1,.1,20);c.position.set(0,1.1,n==='info'?4.3:4.5);c.lookAt(0,1.02,0);const r=new T.WebGLRenderTarget(320,320,{samples:4});r.texture.colorSpace=T.SRGBColorSpace;
  ren.setRenderTarget(r);ren.setClearColor(0,0);ren.clear();ren.render(s,c);const p=new Uint8Array(320*320*4);ren.readRenderTargetPixels(r,0,0,320,320,p);ren.setRenderTarget(null);const cv=document.createElement('canvas');cv.width=cv.height=320;const x=cv.getContext('2d'),d=x.createImageData(320,320);for(let y=0;y<320;y++)d.data.set(p.subarray((319-y)*1280,(320-y)*1280),y*1280);
  x.putImageData(d,0,0);r.dispose();return cv.toDataURL()}
/* ---------- Eingabe ---------- */
const T_={};const TAST={KeyW:'v',ArrowUp:'v',KeyS:'z',ArrowDown:'z',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'};
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName)&&e.target.type!=='range')return;
  if(e.code==='Escape'&&!$('#lupe').hidden){lupeZu();return}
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
let zeit=0,schrittZeit=0,sieg=0;const v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3();
function bewegen(dt){
  let x=(T_.r||0)-(T_.l||0)+stick.x,z=(T_.z||0)-(T_.v||0)+stick.y;let l=Math.hypot(x,z);if(l>1){x/=l;z/=l;l=1}
  if(l>.12){const c=Math.cos(K.yaw),s=Math.sin(K.yaw),wx=x*c+z*s,wz=-x*s+z*c;const t=(K.k>.4?2.4:4.7)*dt;schritt(P,wx*t,wz*t,.55);P.blick=dreheZu(P.blick,Math.atan2(wx,wz),Math.min(1,dt*11));if(dreh.id===null)K.yaw-=x*(z>.3?-1:1)*1.35*dt*Math.abs(l);P.v+=(l-P.v)*Math.min(1,dt*10);schrittZeit+=dt*l;if(schrittZeit>.3){schrittZeit=0;ton('schritt')}}else{P.v*=Math.max(0,1-dt*10)}
  S.spieler.g.position.set(P.x,0,P.z);S.spieler.g.rotation.y=P.blick;S.spieler.update(dt,P.v,zeit);
  const f=S.freund,q=f.p,dx=P.x-q.x,dz=P.z-q.z,d=Math.hypot(dx,dz);let fv=0;if(d>13){q.x=P.x+Math.sin(K.yaw)*2;q.z=P.z+Math.cos(K.yaw)*2;if(!begehbar(q.x,q.z,.5,W.tueren)){q.x=P.x;q.z=P.z}}else if(d>2.5){fv=Math.min(1,(d-2.3)*.9);schritt(q,dx/d*fv*5*dt,dz/d*fv*5*dt,.45)}q.b=dreheZu(q.b,Math.atan2(dx,dz),Math.min(1,dt*6));q.v+=(fv-q.v)*Math.min(1,dt*8);f.g.position.set(q.x,0,q.z);f.g.rotation.y=q.b;f.update(dt,q.v,zeit+3);
}
function kamera(dt){
  const vx=-Math.sin(K.yaw),vz=-Math.cos(K.yaw),h=S.figur==='info'?1.2:1.35;
  v1.set(P.x,h,P.z);const cp=Math.cos(K.pitch),D=5;let d=.5;for(;d<D;d+=.12)if(!begehbar(P.x-vx*cp*d,P.z-vz*cp*d,.22,null))break;d=Math.min(d,D);v2.set(P.x-vx*cp*d,Math.min(5.1,h+.6+Math.sin(K.pitch)*d+(D-d)*.16),P.z-vz*cp*d);v1.x+=vx*.8;v1.z+=vz*.8;
  const b=nah.art==='bild'?nah.o:null;K.k+=((b?1:0)-K.k)*Math.min(1,dt*5);if(K.k<.002)K.k=0;if(b)K.b=b;
  if(K.k&&K.b){const q=K.b,w=Math.max(.8,(P.x-q.x)*q.n[0]+(P.z-q.z)*q.n[1]),seit=(P.x-q.x)*q.n[1]-(P.z-q.z)*q.n[0],hoch=innerWidth<innerHeight,e=K.k*K.k*(3-2*K.k),f=hoch?1.9:1.12,dist=w*f+(hoch?.3:.1),s=Math.max(-q.bw/2,Math.min(q.bw/2,seit))*.8;
    v3.set(q.x+q.n[0]*dist+q.n[1]*s,q.cy-.1,q.z+q.n[1]*dist-q.n[0]*s);v2.lerp(v3,e);v3.set(q.x+q.n[1]*s*.8,q.cy-(hoch?.5:.2)*Math.min(1,w/2),q.z-q.n[0]*s*.8);v1.lerp(v3,e)}
  if(sieg){sieg+=dt;const a=sieg*.25;v2.set(P.x+Math.sin(a)*3.6,2.1,P.z+Math.cos(a)*3.6);v1.set(P.x,1.1,P.z)}
  cam.position.copy(v2);cam.lookAt(v1);
  S.spieler.g.visible=K.k<.45||!!sieg;S.freund.g.visible=K.k<.45||!!sieg;
  sonne.position.set(P.x+3.5,12,P.z+4.5);sonne.target.position.set(P.x,0,P.z)}
/* ---------- Was ist in der Nähe? ---------- */
let nah={art:'',o:null};
function suchen(){
  let n={art:'',o:null},best=9;const vx=-Math.sin(K.yaw),vz=-Math.cos(K.yaw),raum=raumVon(P.x,P.z);
  for(const b of W.bilder){if(raum!==b.saal+1)continue;const dx=P.x-b.x,dz=P.z-b.z,w=dx*b.n[0]+dz*b.n[1],s=Math.abs(dx*b.n[1]-dz*b.n[0]),g=-(vx*b.n[0]+vz*b.n[1]);
    if(b.wache&&!b.wache.erledigt){const d=Math.hypot(dx,dz);if(d<4.9&&d<best+2){best=d;n={art:'wache',o:b.wache}}continue}
    const im=nah.o===b,tief=im?3.7:3.3;if(w<tief&&s<(im?2.3:1.9)&&g>(im?.35:.6)&&w+s<best){best=w+s;n={art:'bild',o:b}}}
  if(!n.art)for(const t of W.tafeln)if(raumVon(P.x,P.z)===t.saal+1&&Math.hypot(P.x-t.x,P.z-t.z)<2.5)n={art:'tafel',o:t};
  if(!n.art)TUER.forEach((t,i)=>{if(!W.tueren[i].ziel&&Math.hypot(P.x-t.x,P.z-t.z)<2.9)n={art:'tuer',o:i}});
  if(n.art!==nah.art||n.o!==nah.o){nah=n;karte();if(n.art==='bild')hzeit=Math.min(hzeit,2.5)}}
const PN={p:'Pixelgrafik',v:'Vektorgrafik'};
function karte(){const k=$('#karte');k.className='';k.hidden=!nah.art;if(!nah.art)return;const o=nah.o;
  if(nah.art==='bild'){
    if(o.fertig){k.innerHTML=`<div class="kopf"><b>${o.titel}</b><span class="art ${o.art}">${PN[o.art]}</span></div><p>${BILDER[o.id].ja}</p><div class="reihe"><button class="b lupenknopf">🔍 Lupe</button></div>`}
    else k.innerHTML=`<div class="kopf"><b>${o.titel}</b></div><p class="frage">Ist das eine Pixelgrafik oder eine Vektorgrafik?</p>${o.tipp?`<p class="meld f">${o.tipp}</p>`:''}<div class="reihe"><button class="b korb p" data-a="p"><i></i>Pixelgrafik</button><button class="b korb v" data-a="v"><i></i>Vektorgrafik</button><button class="b lupenknopf">🔍 Lupe</button></div>`;
    k.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>antwort(o,b.dataset.a));k.querySelector('.lupenknopf').onclick=()=>lupeAuf(o)}
  else if(nah.art==='wache'){k.innerHTML=`<div class="kopf"><b style="color:${o.haut}">${o.name}</b><span class="klein">Security</span></div><p>${o.halt}</p><div class="reihe"><button class="b haupt">${o.art==='fragen'?'Fragen beantworten':o.chef?'Prüfung starten':'Helfen'}</button></div>`;k.querySelector('.haupt').onclick=()=>aufgabe(o)}
  else if(nah.art==='tafel'){k.innerHTML=`<div class="kopf"><b>Infotafel: ${SAELE[o.saal].tafel.titel}</b></div><div class="reihe"><button class="b haupt">Lesen</button></div>`;k.querySelector('.haupt').onclick=()=>tafel(o.saal)}
  else if(nah.art==='tuer')k.innerHTML=`<div class="kopf"><b>${SAELE[o].name} ist noch geschlossen</b></div><p>${S.an?`Beschrifte zuerst alle Bilder in ${SAELE[o-1].name}.`:''}</p>`}
/* ---------- Bilder beantworten ---------- */
const stern=(ok,schl)=>{S.verlauf[schl]=ok;if(ok)S.sterne++;hud()};
function antwort(b,a){
  if(b.fertig)return;if(a!==b.art){b.fehler=1;b.tipp='Schau noch einmal genau. '+BILDER[b.id].tipp;ton('falsch');karte();$('#karte').classList.add('wackel');if(!$('#lupe').hidden)lupenText(b);return}
  b.setz();stern(!b.fehler,b.id);ton('gut');karte();const k=$('#karte');k.insertAdjacentHTML('afterbegin',`<div class="meld r">Richtig, eine ${PN[a]}! ${b.fehler?'':'⭐ +1'}</div>`);if(!$('#lupe').hidden)lupenText(b,true);
  if(W.bilder.every(q=>q.saal!==b.saal||q.fertig)){S.wartet=b.saal;const w=document.createElement('button');w.className='b haupt';w.textContent=b.saal===3?'Zum Finale':'Saal abschließen';w.onclick=()=>S.wartet!==undefined&&abschluss();k.querySelector('.reihe').prepend(w)}}
function abschluss(){const i=S.wartet;S.wartet=undefined;saalFertig(i)}
function saalFertig(i){S.saele=Math.max(S.saele,i+1);if(i===3)return ende();W.tueren[i+1].setz(1);W.tueren[i+1].bald=1;ton('tuer');hud();
  fenster(`<h2>${SAELE[i].name} ist fertig!</h2><p>Alle Bilder haben wieder ihr Schild. <b>${i===2?'Die Schatzkammer hinter Saal 2':SAELE[i+1].name}</b> ist jetzt offen.</p><p>Schreib dir diesen Code auf. Damit kannst du später hier weiterspielen:</p><p class="code">${code(S.saele,S.sterne,S.figur)}</p><button class="b haupt zu">Weiter</button>`,el=>{el.querySelector('.zu').onclick=fensterZu})}
/* ---------- Fenster ---------- */
function fenster(html,f){S.modal=true;for(const k in T_)T_[k]=0;stick.id=null;stick.x=stick.y=0;$('#stick').hidden=true;const m=$('#fenster');m.hidden=false;m.innerHTML=`<div class="blatt" role="dialog" aria-modal="true">${html}</div>`;const el=m.firstElementChild;f?.(el);(el.querySelector('.haupt')||el.querySelector('button'))?.focus({preventScroll:true});el.scrollTop=0;return el}
function fensterZu(){$('#fenster').hidden=true;$('#fenster').innerHTML='';S.modal=false;document.activeElement?.blur?.()}
function aufgabe(w){const el=fenster('<button class="zu" aria-label="Schließen">✕</button><div class="inhalt"></div>');el.querySelector('.zu').onclick=fensterZu;
  AUFGABEN[w.art](el.querySelector('.inhalt'),w,ok=>{fensterZu();w.erledigt=true;w.sp.weg();w.lauf=0;stern(ok,w.name);ton('gut');nah={art:'',o:null};karte();hinweis(`<b>${w.name}:</b> ${w.danke}${ok?' ⭐ +1':''}`)},undefined,B)}
function tafel(i){const t=SAELE[i].tafel;fenster(`<h2>${t.titel}</h2>${t.text.map(([a,x])=>`<div class="absatz ${a}"><i></i><p>${x}</p></div>`).join('')}<button class="b haupt zu">Alles klar</button>`,el=>el.querySelector('.zu').onclick=fensterZu)}
function hilfe(){fenster(`<h2>Hilfe</h2><table><tr><th>Computer</th><td>Laufen: <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> oder Pfeiltasten<br>Umsehen: Maus gedrückt ziehen<br>Knopf drücken: <kbd>E</kbd> oder anklicken<br>Lupe: <kbd>L</kbd></td></tr><tr><th>Handy, Tablet</th><td>Laufen: links auf den Bildschirm tippen und ziehen<br>Umsehen: rechts ziehen</td></tr></table><p><b>Deine Aufgabe:</b> Geh zu jedem Bild und entscheide: Pixelgrafik oder Vektorgrafik? Einen Stern bekommst du, wenn es gleich beim ersten Mal stimmt. Es gibt ${GESAMT} Sterne.</p>${S.saele?`<p>Dein Code zum Weiterspielen (nach ${SAELE[S.saele-1].name}):</p><p class="code">${S.code}</p>`:'<p>Nach jedem Saal bekommst du einen Code. Damit kannst du später weiterspielen.</p>'}<button class="b haupt zu">Weiterspielen</button>`,el=>el.querySelector('.zu').onclick=fensterZu)}
let hzeit=0;function hinweis(t){const h=$('#hinweis');if(!t){return}h.innerHTML=t;h.hidden=false;hzeit=6.5}
function hud(){const i=Math.min(S.saele,3),b=W.bilder.filter(q=>q.saal===i);if(S.saele)S.code=S.codeStand!==S.saele?(S.codeStand=S.saele,code(S.saele,S.sterne,S.figur)):S.code;$('#ziel').innerHTML=`<b>${SAELE[i].name}</b> · ${b.filter(q=>q.fertig).length}/${b.length} Bilder`;$('#sterne').textContent=`⭐ ${S.sterne}/${GESAMT}`}
/* ---------- Lupe ---------- */
const L={z:1,x:.5,y:.5,b:null,im:null};
function lupeAuf(b){L.b=b;L.z=1;L.x=L.y=.5;S.modal=true;for(const k in T_)T_[k]=0;const d=B[b.id],f=$('#lupe');f.hidden=false;const s=$('#lupe .sicht'),mw=Math.min(innerWidth-50,860),mh=innerHeight-(innerWidth<700?300:270);let w=mw,h=w*d.h/d.w;if(h>mh){h=mh;w=h*d.w/d.h}s.style.width=w+'px';s.style.height=h+'px';s.parentElement.style.width=Math.min(innerWidth-20,Math.max(w+26,560))+'px';s.innerHTML=d.art==='v'?d.svg:'<canvas></canvas>';
  if(d.art==='p'){const c=s.firstChild,q=Math.min(devicePixelRatio||1,2);c.width=w*q;c.height=h*q;L.im=new Image();L.im.onload=lupeMalen;L.im.src=d.src}$('#zoom').value=0;lupenText(b);lupeMalen();$('#zoom').focus({preventScroll:true})}
function lupeMalen(){const d=B[L.b.id],a=1/L.z;L.x=Math.max(a/2,Math.min(1-a/2,L.x));L.y=Math.max(a/2,Math.min(1-a/2,L.y));$('#zwert').textContent=Math.round(L.z*100)+' %';const s=$('#lupe .sicht').firstElementChild;
  if(d.art==='v')s.setAttribute('viewBox',`${(L.x-a/2)*d.w} ${(L.y-a/2)*d.h} ${a*d.w} ${a*d.h}`);else if(L.im.width){const x=s.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(L.im,(L.x-a/2)*d.w,(L.y-a/2)*d.h,a*d.w,a*d.h,0,0,s.width,s.height)}}
function lupenText(b,neu){const t=$('#lupe .text');if(b.fertig){t.innerHTML=`<p class="meld r"><b>${neu?'Richtig! ':''}${PN[b.art]}.</b> ${BILDER[b.id].ja}</p>`}else{t.innerHTML=`${b.tipp?`<p class="meld f">${b.tipp}</p>`:''}<div class="reihe"><button class="b korb p" data-a="p"><i></i>Pixelgrafik</button><button class="b korb v" data-a="v"><i></i>Vektorgrafik</button></div>`;t.querySelectorAll('[data-a]').forEach(q=>q.onclick=()=>antwort(b,q.dataset.a))}}
function lupeZu(){$('#lupe').hidden=true;S.modal=false;document.activeElement?.blur?.()}
$('#lupe .zu').onclick=lupeZu;$('#zoom').oninput=e=>{L.z=Math.pow(2,e.target.value/100*5);lupeMalen()};
{const s=$('#lupe .sicht'),ps=new Map();let ab=0;const zoom=z=>{L.z=Math.max(1,Math.min(32,z));$('#zoom').value=Math.log2(L.z)/5*100;lupeMalen()};s.onpointerdown=e=>{ps.set(e.pointerId,[e.clientX,e.clientY]);s.setPointerCapture(e.pointerId);ab=0};s.onpointermove=e=>{const q=ps.get(e.pointerId);if(!q)return;const r=s.getBoundingClientRect();if(ps.size===1){L.x-=(e.clientX-q[0])/r.width/L.z;L.y-=(e.clientY-q[1])/r.height/L.z;lupeMalen()}ps.set(e.pointerId,[e.clientX,e.clientY]);if(ps.size===2){const[a,b]=[...ps.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(ab)zoom(L.z*d/ab);ab=d}};s.onpointerup=s.onpointercancel=e=>{ps.delete(e.pointerId);ab=0};s.addEventListener('wheel',e=>{e.preventDefault();const r=s.getBoundingClientRect(),u=(e.clientX-r.left)/r.width-.5,v=(e.clientY-r.top)/r.height-.5,z0=L.z;L.z=Math.max(1,Math.min(32,L.z*Math.exp(-e.deltaY*.0022)));L.x+=u*(1/z0-1/L.z);L.y+=v*(1/z0-1/L.z);zoom(L.z)},{passive:false})}
/* ---------- Übersichtskarte ---------- */
const mk=$('#plan'),mx=mk.getContext('2d');function plan(){const s=3.1,ox=82,oy=116;mx.setTransform(2,0,0,2,0,0);mx.clearRect(0,0,164,146);const r=raumVon(P.x,P.z);RAUM.forEach((q,i)=>{const offen=i===0||W.tueren[i-1].ziel;mx.globalAlpha=offen?1:.45;mx.fillStyle=i===r?'#fff':q.f;mx.fillRect(ox+q.x0*s,oy+q.z0*s,(q.x1-q.x0)*s,(q.z1-q.z0)*s)});mx.globalAlpha=1;W.tueren.forEach(t=>{mx.fillStyle=t.ziel?'#4be07d':'#ff5a5a';mx.fillRect(ox+t.x*s-3,oy+t.z*s-3,6,6)});
  for(const b of W.bilder){mx.fillStyle=b.fertig?'#1f9d55':'#ffc928';mx.strokeStyle='#10303a';mx.lineWidth=1;mx.beginPath();mx.arc(ox+(b.x+b.n[0]*1.1)*s,oy+(b.z+b.n[1]*1.1)*s,3,0,7);mx.fill();mx.stroke()}
  mx.save();mx.translate(ox+P.x*s,oy+P.z*s);mx.rotate(-K.yaw);mx.fillStyle=S.figur==='wiki'?'#0b7a80':'#e8650a';mx.strokeStyle='#fff';mx.lineWidth=1.5;mx.beginPath();mx.moveTo(0,-7);mx.lineTo(5,5);mx.lineTo(0,2.5);mx.lineTo(-5,5);mx.closePath();mx.fill();mx.stroke();mx.restore()}
/* ---------- Ende ---------- */
let konf=null;function ende(){sieg=.01;P.x=0;P.z=-28.8;S.spieler.g.position.set(0,0,P.z);S.freund.p.x=1.3;S.freund.p.z=P.z+.3;S.freund.g.position.set(1.3,0,P.z+.3);ton('sieg');hud();const n=600,g=new T.PlaneGeometry(.07,.11);konf=new T.InstancedMesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}),n);konf.d=[...Array(n)].map((_,i)=>{konf.setColorAt(i,new T.Color().setHSL(Math.random(),.85,.6));return[P.x+(Math.random()-.5)*9,2+Math.random()*7,P.z+(Math.random()-.5)*9,Math.random()*6,.7+Math.random()]});konf.frustumCulled=false;scene.add(konf);nah={art:'',o:null};karte();S.endet=3.2}
function urkunde(){const r=RANG.find(q=>S.sterne>=q[0]),v=S.verlauf,zeile=(n,k)=>`<li class="${v[k]===undefined?'':v[k]?'ja':'nein'}">${n}</li>`;
  fenster(`<p class="klein mitte">Bildermuseum · Urkunde</p><h1 class="mitte">${r[1]}</h1><p class="gross mitte">⭐ ${S.sterne} von ${GESAMT}</p><p class="mitte">${r[2]}</p><p class="mitte">Das Museum ist gerettet: Alle 15 Bilder haben wieder das richtige Schild.</p>${Object.keys(v).length>=GESAMT?`<details><summary>Meine Ergebnisse ansehen</summary><p class="klein">✔ heißt: gleich beim ersten Mal geschafft</p><div class="erg">${SAELE.map((s,i)=>`<div><b>${s.name}</b><ul>${s.bilder.map(b=>zeile(BILDER[b].t.replace(/, Nummer.*/,B[b].art==='v'?' (Original)':' (Kopie)'),b)).join('')}${WACHEN.filter(w=>w.saal===i).map(w=>zeile(w.name,w.name)).join('')}</ul></div>`).join('')}</div></details>`:''}<div class="reihe mitte"><button class="b haupt nochmal">Noch einmal spielen</button><button class="b zu">Im Museum bleiben</button></div>`,el=>{el.classList.add('urkunde');el.querySelector('.nochmal').onclick=()=>location.reload();el.querySelector('.zu').onclick=()=>{sieg=0;K.yaw=Math.PI;P.blick=0;fensterZu()}})}
/* ---------- Start ---------- */
const STORY=n=>[`Gut, dass du da bist, ${n}! Heute Nacht war Stromausfall im Bildermuseum.`,'Der Museumscomputer hat alle Schilder gelöscht. Jetzt weiß niemand mehr, welches Bild eine <b>Pixelgrafik</b> ist und welches eine <b>Vektorgrafik</b>.','Geh nah an jedes Bild heran und entscheide. Unsicher? Dann nimm die <b>Lupe</b>. Und Vorsicht: Die Security lässt nicht jeden durch!','Fang mit <b>Saal 1</b> links an. Lies dort am besten zuerst die Infotafel neben der Tür.'];
function story(){const t=STORY(FIG[S.figur].name);let i=0;const z=()=>{fenster(`<div class="sprech"><img alt="" src="${bild[S.figur==='wiki'?'info':'wiki']}"><div><b>${S.freund.name}</b><p>${t[i]}</p></div></div><div class="reihe rechts">${i<t.length-1?'<button class="b ueber">Überspringen</button>':''}<button class="b haupt">${i<t.length-1?'Weiter':'Los geht’s!'}</button></div>`,el=>{el.classList.add('unten');el.querySelector('.haupt').onclick=()=>{ton('klick');++i<t.length?z():fertig()};const u=el.querySelector('.ueber');if(u)u.onclick=fertig})};const fertig=()=>{fensterZu();hinweis(matchMedia('(pointer:coarse)').matches?'Links ziehen zum Laufen, rechts ziehen zum Umsehen.':'Laufen mit <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> oder den Pfeiltasten. Umsehen: Maus gedrückt ziehen.')};z()}
const bild={wiki:portraet('wiki'),info:portraet('info')};
document.querySelectorAll('.wahl button').forEach(b=>{b.querySelector('img').src=bild[b.dataset.f];b.onclick=()=>{S.figur=b.dataset.f;document.querySelectorAll('.wahl button').forEach(x=>{x.classList.toggle('an',x===b);x.setAttribute('aria-pressed',x===b)})}});
$('#start').style.setProperty('--bild',`url(${B.titel.src})`);
function los_(st){tonAn();if(st){S.figur=st.f;S.sterne=st.p;S.saele=st.a;W.bilder.forEach(b=>{if(b.saal<st.a)b.setz()});wachen.forEach(w=>{if(w.saal<st.a){w.erledigt=true;w.sp.weg(true);w.f.g.position.copy(w.ziel)}});for(let i=1;i<=st.a;i++)W.tueren[i].setz(1)}
  figuren();W.tueren[0].setz(1);S.an=true;$('#start').hidden=true;$('#hud').hidden=false;document.body.classList.add('spielt');groesse();hud();K.yaw=0;bewegen(0);
  if(st)fenster(`<h2>Willkommen zurück!</h2><p>Du hast schon <b>${st.a} ${st.a>1?'Säle':'Saal'}</b> geschafft und <b>${st.p} Sterne</b> gesammelt. Weiter geht es ${st.a===3?'in der <b>Schatzkammer</b>. Sie liegt hinter Saal 2':`in <b>${SAELE[st.a].name}</b>. ${st.a===1?'Die Tür ist geradeaus':'Die Tür ist rechts'}`}.</p><button class="b haupt zu">Weiter</button>`,el=>el.querySelector('.zu').onclick=fensterZu);else story()}
$('#los').onclick=()=>los_();$('#codeform').onsubmit=e=>{e.preventDefault();const c=codeLesen($('#code').value);if(c)los_(c);else{$('#codef').textContent='Diesen Code gibt es nicht. Prüf die Buchstaben noch einmal.'}};
$('#hilfe').onclick=()=>{if(S.an&&!S.modal)hilfe()};$('#ton').onclick=()=>{const a=tonUm();$('#ton').textContent=a?'🔊':'🔇';$('#ton').setAttribute('aria-pressed',a)};
document.addEventListener('visibilitychange',()=>tonPause(document.hidden));
/* ---------- Ablauf ---------- */
function rechne(dt){zeit+=dt;if(S.an&&!S.modal){if(!sieg){bewegen(dt);suchen()}else{S.spieler.g.rotation.y=dreheZu(S.spieler.g.rotation.y,sieg*.25,.05);S.spieler.update(dt,.6,zeit);S.freund.update(dt,.6,zeit+1)}
    if(S.wartet!==undefined&&nah.art!=='bild')abschluss()}
  if(S.endet){S.endet-=dt;if(S.endet<=0){S.endet=0;urkunde()}}
  if(hzeit>0&&!S.modal&&(hzeit-=dt)<=0)$('#hinweis').hidden=true;
  W.tueren.forEach(t=>t.update(dt));
  wachen.forEach((w,i)=>{w.sp.update(dt);let v=0;const g=w.f.g;if(w.lauf===0){v3.copy(w.ziel).sub(g.position);const d=v3.length();if(d<.08){w.lauf=1;W.kreise.push({x:w.ziel.x,z:w.ziel.z,r:.6})}else{v=.7;g.position.addScaledVector(v3,Math.min(1,1.9*dt/d));g.rotation.y=dreheZu(g.rotation.y,Math.atan2(v3.x,v3.z),dt*6)}}
    else{const d=Math.hypot(P.x-g.position.x,P.z-g.position.z);g.rotation.y=dreheZu(g.rotation.y,d<6&&S.an?Math.atan2(P.x-g.position.x,P.z-g.position.z):w.b.ry,Math.min(1,dt*4))}if(Math.abs(P.x-g.position.x)+Math.abs(P.z-g.position.z)<32)w.f.update(dt,v,zeit+i)});
  W.statue.update(0,0,0);
  if(konf){const o=new T.Object3D();konf.d.forEach((q,i)=>{q[1]-=dt*q[4];if(q[1]<0)q[1]=5+Math.random()*3;o.position.set(q[0],q[1],q[2]);o.rotation.set(zeit*q[4]*3+q[3],q[3],zeit*2);o.updateMatrix();konf.setMatrixAt(i,o.matrix)});konf.instanceMatrix.needsUpdate=true}
  if(S.an)kamera(dt);else{const a=zeit*.1;cam.position.set(Math.sin(a)*5,2.6,Math.cos(a)*5);cam.lookAt(0,2,0)}}
wachen.forEach(w=>{if(w.erledigt)return});
let alt=0,lang=0,bn=0,stufe=0;
function bild_(t){requestAnimationFrame(bild_);const dt=Math.min(.05,(t-alt)/1000||0),roh=t-alt;alt=t;if(!S.an||document.hidden)return;rechne(dt);if(S.modal&&!sieg&&!S.freund)return;
  if(S.modal&&!$('#lupe').hidden)return;ren.render(scene,cam);if((bn&3)===0)plan();
  bn++;lang+=roh;if(bn===50){const m=lang/50;if(m>34&&m<400&&stufe<3){stufe++;if(stufe===1)pr=Math.min(pr,1);else if(stufe===2){ren.shadowMap.enabled=false;scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}else pr=.7;groesse()}bn=0;lang=0}}
groesse();
if(TEST)window.__t={S,P,K,W,B,wachen,rechne,cam,scene,ren,plan,code,codeLesen,los:los_,zeig:()=>{ren.render(scene,cam);plan()},T_,nah:()=>nah,RAUM};else requestAnimationFrame(bild_);
