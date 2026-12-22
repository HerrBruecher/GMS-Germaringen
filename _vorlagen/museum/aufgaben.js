/* Aufgaben der Security. Jede Funktion bekommt (el, wache, fertig) und ruft fertig(ohneFehler) auf. */
import {ton} from './ton.js';
export const misch=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const h=(html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild};
const meld=(el,ok,txt)=>{let m=el.querySelector('.meld');if(!m){m=h('<div class="meld" role="status"></div>');el.append(m)}m.className='meld '+(ok?'r':'f');m.innerHTML=txt;m.scrollIntoView?.({block:'nearest'});ton(ok?'gut':'falsch')};
const weiter=(el,txt,f)=>{const b=h(`<button class="b haupt">${txt}</button>`);b.onclick=f;el.append(b);b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'})};

function fragen(el,w,fertig,titel){
  const qs=misch(w.pool).slice(0,w.n);let i=0,fehler=0;
  const zeig=()=>{const q=qs[i];el.innerHTML=`<h2>${titel||'Fragen von '+w.name}</h2><p class="klein">Frage ${i+1} von ${qs.length}</p><p class="frage">${q.f}</p><div class="antworten"></div>`;
    const a=el.querySelector('.antworten');
    misch(q.o).forEach(o=>{const b=h(`<button class="b antwort">${o}</button>`);const ok=o===q.o[0];if(ok)b.dataset.ok=1;
      b.onclick=()=>{if(ok){a.querySelectorAll('button').forEach(x=>x.disabled=true);b.classList.add('richtig');meld(el,true,'Richtig! '+q.e);weiter(el,i<qs.length-1?'Nächste Frage':'Fertig',()=>{++i<qs.length?zeig():fertig(!fehler)})}
        else{fehler++;w.notiz?.('f',w.quelle.indexOf(q));b.disabled=true;b.classList.add('falsch');meld(el,false,'Das stimmt nicht. Lies die Frage noch einmal und versuch es wieder.')}};a.append(b)})};
  zeig()}

export const HERZ=['0011001100','0122113110','1221111311','1211111131','1111111131','0111111310','0011113100','0001131000','0000310000','0000000000'],HF=['#cfeeff','#e63946','#ffc2cc','#a4161a'],HN=['Hellblau','Rot','Rosa','Dunkelrot'];
const LOCH=[[1,1],[1,6],[2,3],[2,8],[3,1],[4,4],[5,7],[6,6],[7,3],[3,0],[8,4],[8,7]];
function pixel(el,w,fertig){
  let farbe=null,fehler=0;const offen=new Set(LOCH.map(([y,x])=>y*10+x));
  el.innerHTML=`<h2>Setz die fehlenden Pixel ein</h2><p>Links steht der Bauplan: Jede Zahl ist eine Farbe. Wähl eine Farbe und tipp rechts auf ein Loch.</p>
  <div class="palette">${HF.map((f,i)=>`<button class="farbe" data-f="${i}" style="background:${f};color:${i==1||i==3?'#fff':'#10303a'}" aria-label="Farbe ${i}, ${HN[i]}">${i}</button>`).join('')}</div>
  <div class="zwei"><div><b>Bauplan</b><div class="raster plan">${HERZ.join('').split('').map((z,i)=>`<i class="${offen.has(i)?'da':''}">${z}</i>`).join('')}</div></div><div><b>Bild</b><div class="raster bild">${HERZ.join('').split('').map((z,i)=>offen.has(i)?`<button data-i="${i}" aria-label="Loch in Zeile ${(i/10|0)+1}, Spalte ${i%10+1}"></button>`:`<i style="background:${HF[z]}"></i>`).join('')}</div></div></div><p class="klein rest"></p>`;
  const rest=()=>el.querySelector('.rest').textContent=offen.size?`Noch ${offen.size} Löcher. Im Bauplan sind sie gelb umrandet.`:'';rest();
  el.querySelectorAll('.farbe').forEach(b=>b.onclick=()=>{farbe=b.dataset.f;el.querySelectorAll('.farbe').forEach(x=>x.classList.toggle('an',x===b));ton('klick')});
  el.querySelectorAll('.bild button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(!offen.has(i))return;
    if(farbe===null){meld(el,false,'Wähl zuerst oben eine Farbe aus.');return}
    if(HERZ.join('')[i]!==farbe){fehler++;meld(el,false,`Diese Farbe passt hier nicht. Schau im Bauplan: Zeile ${(i/10|0)+1}, Spalte ${i%10+1}.`);return}
    b.style.background=HF[farbe];b.classList.add('voll');offen.delete(i);el.querySelector(`.plan i:nth-child(${i+1})`).classList.remove('da');el.querySelector('.meld')?.remove();ton('klick');rest();
    if(!offen.size){meld(el,true,'Geschafft! Genau so speichert der Computer eine Pixelgrafik: <b>für jedes Pixel eine Farbe</b>. Dieses kleine Bild hat 10 × 10 = 100 Pixel.');weiter(el,'Fertig',()=>fertig(fehler<=1))}})}

function punkte(el,w,fertig){
  const Z=[...Array(10)].map((_,i)=>{const r=i%2?46:112,a=-Math.PI/2+i*Math.PI/5;return[150+r*Math.cos(a),142+r*Math.sin(a)]}),P=Z.map(p=>[...p]);
  P[0]=[92,72];P[3]=[262,196];P[6]=[214,268];P[8]=[96,40];P[7]=[34,206];const falsch=new Set([0,3,6,8,7]);
  el.innerHTML=`<h2>Repariere den Stern</h2><p>Die gestrichelte Linie zeigt, wie der Stern sein soll. Zieh die <b class="orange">orangen Punkte</b> an die richtige Stelle.</p><svg class="malen" viewBox="0 0 300 290"><polygon points="${Z.map(p=>p.join()).join(' ')}" fill="none" stroke="#5f7f88" stroke-width="2" stroke-dasharray="6 5"/><polygon class="s" fill="#ffc928" fill-opacity=".85" stroke="#d98a00" stroke-width="3" stroke-linejoin="round"/>${P.map((p,i)=>`<circle class="pt ${falsch.has(i)?'lose':''}" data-i="${i}" r="${falsch.has(i)?11:6}" ${falsch.has(i)?`tabindex="0" role="button" aria-label="Punkt ${i+1}, mit Pfeiltasten verschieben"`:''}/>`).join('')}</svg><p class="klein">Mit der Tastatur: Punkt mit Tab wählen, dann Pfeiltasten.</p>`;
  const s=el.querySelector('svg'),mal=()=>{s.querySelector('.s').setAttribute('points',P.map(p=>p.join()).join(' '));s.querySelectorAll('.pt').forEach((c,i)=>{c.setAttribute('cx',P[i][0]);c.setAttribute('cy',P[i][1])})};mal();
  const fest=i=>{if(!falsch.has(i)||Math.hypot(P[i][0]-Z[i][0],P[i][1]-Z[i][1])>13)return;P[i]=[...Z[i]];falsch.delete(i);const c=s.querySelector(`[data-i="${i}"]`);c.classList.remove('lose');c.setAttribute('r',6);c.removeAttribute('tabindex');mal();ton('klick');
    if(!falsch.size){meld(el,true,'Der Stern ist wieder heil! Eine Vektorgrafik speichert <b>nur die Eckpunkte und die Farbe</b>. Verschiebst du einen Punkt, zeichnet der Computer die Linien neu.');weiter(el,'Fertig',()=>fertig(true))}};
  let zug=-1;const ort=e=>{const r=s.getBoundingClientRect();return[(e.clientX-r.left)/r.width*300,(e.clientY-r.top)/r.height*290]};
  s.onpointerdown=e=>{const[x,y]=ort(e);let b=30;zug=-1;falsch.forEach(i=>{const d=Math.hypot(P[i][0]-x,P[i][1]-y);if(d<b){b=d;zug=i}});if(zug>=0){s.setPointerCapture(e.pointerId);e.preventDefault()}};
  s.onpointermove=e=>{if(zug<0)return;const[x,y]=ort(e);P[zug]=[Math.max(8,Math.min(292,x)),Math.max(8,Math.min(282,y))];mal()};
  s.onpointerup=s.onpointercancel=()=>{if(zug>=0)fest(zug);zug=-1};
  s.onkeydown=e=>{const i=+e.target.dataset?.i,d={ArrowLeft:[-6,0],ArrowRight:[6,0],ArrowUp:[0,-6],ArrowDown:[0,6]}[e.key];if(!d||!falsch.has(i))return;e.preventDefault();P[i][0]+=d[0];P[i][1]+=d[1];mal();fest(i)}}

function aufloesung(el,w,fertig,_t,B){
  const S=[16,32,64,128,256,512];let i=0,fehler=0;
  el.innerHTML=`<h2>Finde die passende Auflösung</h2><p>Das Foto soll <b>mindestens 100 Pixel breit</b> sein, damit man WiKi gut erkennt. Auf der Speicherkarte sind nur noch <b>60 kB</b> frei.</p><canvas class="foto" width="640" height="360"></canvas><label class="regler">Auflösung<input type="range" min="0" max="5" step="1" value="0"></label><div class="werte"></div><button class="b haupt pruef">Dieses Bild speichern</button>`;
  const c=el.querySelector('canvas'),x=c.getContext('2d'),im=new Image(),n=v=>v.toLocaleString('de-DE');
  const kb=b=>Math.round(b*b*9/16*3/100)/10;
  const mal=()=>{const b=S[i],hh=b*9/16;el.querySelector('.werte').innerHTML=`<span><b>${b} × ${hh}</b> = ${n(b*hh)} Pixel</span><span>× 3 Byte je Pixel = <b>${n(kb(b))} kB</b></span>`;
    if(!im.complete||!im.width)return;const k=document.createElement('canvas');let q=im,qb=im.width,qh=im.height;while(qb/2>=b){const t=document.createElement('canvas');t.width=qb/2;t.height=qh/2;t.getContext('2d').drawImage(q,0,0,t.width,t.height);q=t;qb/=2;qh/=2}k.width=b;k.height=hh;k.getContext('2d').drawImage(q,0,0,b,hh);x.imageSmoothingEnabled=false;x.drawImage(k,0,0,640,360)};
  im.onload=mal;im.src=B.karte.src;mal();
  el.querySelector('input').oninput=e=>{i=+e.target.value;mal();el.querySelector('.meld')?.remove()};
  el.querySelector('.pruef').onclick=e=>{const b=S[i];if(b<100){fehler++;meld(el,false,`Nur ${b} Pixel breit? Da erkennt man WiKi nicht gut. Du brauchst mehr Pixel.`)}else if(kb(b)>60){fehler++;meld(el,false,`${n(kb(b))} kB passen nicht auf die Karte. Es sind nur 60 kB frei.`)}
    else{e.target.remove();el.querySelector('input').disabled=true;meld(el,true,'Passt! Merk dir: <b>Mehr Pixel = mehr Einzelheiten, aber auch mehr Speicherplatz.</b> Doppelt so breit und doppelt so hoch braucht viermal so viel Platz.');weiter(el,'Fertig',()=>fertig(!fehler))}}}

function sortieren(el,w,fertig){
  let st=misch(w.karten),gut=0,fehler=0;const daneben=new Set();const n=st.length;
  const zeig=()=>{const k=st[0];el.innerHTML=`<h2>${w.texte[0]}</h2><p>${w.texte[1]} <span class="klein">(${gut} von ${n} sortiert)</span></p><div class="auftrag" data-a="${k[0]}">${k[1]}</div><div class="koerbe"><button class="b korb p" data-a="p"><i></i>Pixelgrafik</button><button class="b korb v" data-a="v"><i></i>Vektorgrafik</button></div>`;
    el.querySelectorAll('.korb').forEach(b=>b.onclick=()=>{el.querySelectorAll('.korb').forEach(x=>x.disabled=true);const ok=b.dataset.a===k[0];st.shift();
      if(ok){gut++;meld(el,true,'Richtig! '+k[2])}else{daneben.add(k);fehler=daneben.size;w.notiz?.('k',w.quelleK.indexOf(k));st.push(k);meld(el,false,`Das gehört zur ${k[0]==='p'?'Pixelgrafik':'Vektorgrafik'}. ${k[2]} Die Karte kommt noch einmal.`)}
      weiter(el,st.length?'Nächste Karte':'Fertig',()=>st.length?zeig():w.dann?AUFGABEN[w.dann.art](el,{...w,...w.dann,quelle:w.dann.pool},g=>fertig(g&&fehler<=1),'Die Chef-Prüfung, Teil 2'):fertig(fehler<=1))})};
  zeig()}

function kreis(el,w,fertig){
  const Z={x:210,y:60,r:35},V={x:80,y:130,r:15};let farbe='blue',fehler=0;const N={x:['Mitte: nach rechts (x)',20,280],y:['Mitte: nach unten (y)',20,180],r:['Radius (r)',5,60]};
  const FA=[['blue','Blau'],['gold','Gelb'],['green','Grün'],['red','Rot']];
  el.innerHTML=`<h2>Repariere die Sonne</h2><p>Die Sonne gehört in den <b>gestrichelten Kreis</b>. Stell die Zahlen und die Farbe richtig ein.</p><svg class="malen breit" viewBox="0 0 300 200"><rect width="300" height="200" fill="#bfe6f7"/><path d="M0 170Q80 130 160 165T300 150V200H0Z" fill="#7cc46a"/><path d="M40 160V118L68 96L96 118V160Z" fill="#fff3df"/><path d="M34 121L68 92L102 121Z" fill="#c8553d"/><rect x="60" y="134" width="16" height="26" fill="#7a4a2b"/><circle class="k"/><circle cx="210" cy="60" r="35" fill="none" stroke="#20414b" stroke-width="2" stroke-dasharray="6 5"/></svg><code></code>
   ${Object.entries(N).map(([k,[t,a,b]])=>`<label class="regler">${t}<input type="range" data-k="${k}" min="${a}" max="${b}" step="5" value="${V[k]}"><output></output></label>`).join('')}<div class="palette">${FA.map(([f,t])=>`<button class="b fb" data-f="${f}"><i style="background:${f}"></i>${t}</button>`).join('')}</div><button class="b haupt pruef">Sonne einschalten</button>`;
  const mal=()=>{const c=el.querySelector('.k');c.setAttribute('cx',V.x);c.setAttribute('cy',V.y);c.setAttribute('r',V.r);c.setAttribute('fill',farbe);el.querySelector('code').textContent=`<circle cx="${V.x}" cy="${V.y}" r="${V.r}" fill="${farbe}">`;el.querySelectorAll('input').forEach(i=>i.nextElementSibling.textContent=V[i.dataset.k]);el.querySelectorAll('.fb').forEach(b=>b.classList.toggle('an',b.dataset.f===farbe))};mal();
  el.querySelectorAll('input').forEach(i=>i.oninput=()=>{V[i.dataset.k]=+i.value;mal()});el.querySelectorAll('.fb').forEach(b=>b.onclick=()=>{farbe=b.dataset.f;mal();ton('klick')});
  el.querySelector('.pruef').onclick=e=>{const d=k=>Math.abs(V[k]-Z[k]);let t='';if(d('x')>5||d('y')>5)t='Der Mittelpunkt sitzt noch nicht richtig. Verändere x und y.';else if(d('r')>5)t=V.r>Z.r?'Die Sonne ist noch zu groß. Mach den Radius kleiner.':'Die Sonne ist noch zu klein. Mach den Radius größer.';else if(farbe!=='gold')t='Fast! Welche Farbe hat die Sonne in einem Bild meistens?';
    if(t){fehler++;meld(el,false,t)}else{Object.assign(V,Z);mal();el.querySelectorAll('input,.fb').forEach(x=>x.disabled=true);e.target.remove();meld(el,true,'Die Sonne scheint! In einer SVG-Datei steht wirklich so eine Zeile. <b>Mittelpunkt, Radius, Farbe:</b> Mehr braucht der Computer nicht für einen Kreis.');weiter(el,'Fertig',()=>fertig(fehler<=1))}}}
export const AUFGABEN={fragen,pixel,punkte,aufloesung,sortieren,kreis};
