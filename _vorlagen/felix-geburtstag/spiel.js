/* =====================================================================
   WiKi Quest, Geburtstagslevel für Felix – Spiellogik (Kopie von _vorlagen/rpg, unabhängig davon)
   ===================================================================== */
const app=document.getElementById('app');
const T=32, HUDH=30; let VW=640, VH=400;

/* ---------- WiKi-Pixelfigur ---------- */
const PX=3, GW=18, GH=21;
const FARBE={k:'#0d5f57',d:'#178f83',b:'#22b8a8',h:'#8ff0e2',a:'#ffd23f',o:'#ff9f1c',s:'#1b1b1b',w:'#ffffff',p:'#ff8fab',m:'#7a2e3a'};
function wikiRaster(pose){
  const g=[...Array(GH)].map(()=>Array(GW).fill(''));
  const cx=8.5, cy=11.5, r=7.2;
  for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){ const dx=x-cx, dy=(y-cy)*1.05; if(dx*dx+dy*dy<=r*r) g[y][x]='b'; }
  for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){ const dx=(x-cx)/4.3, dy=(y-14)/3.6; if(g[y][x]==='b'&&dx*dx+dy*dy<=1) g[y][x]='h'; }
  const kopie=g.map(z=>z.slice());
  for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){ if(!kopie[y][x])continue; if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>!(kopie[y+b]&&kopie[y+b][x+a]))) g[y][x]='k'; }
  g[3][8]='k';g[3][9]='k';g[2][9]='k';
  [[0,9],[0,10],[1,8],[1,9],[1,10],[1,11],[2,9],[2,10]].forEach(([y,x])=>g[y][x]=(y===1&&(x===8||x===11))||y===0||y===2?'o':'a');
  g[1][9]='a';g[1][10]='a';
  if(pose==='autsch'){ for(const ex of [5,11]){ g[8][ex]='s';g[9][ex+1]='s';g[10][ex]='s';g[8][ex+1]='s';g[10][ex+1]='s'; } }
  else if(pose==='hinten'){ /* von hinten: keine Augen */ }
  else { for(const ex of [5,11]){ for(let y=8;y<=10;y++){g[y][ex]='s';g[y][ex+1]='s';} g[8][ex]='w'; } }
  if(pose!=='hinten'){ g[11][3]='p';g[11][4]='p';g[11][13]='p';g[11][14]='p'; }
  if(pose==='froh'){ g[12][7]='m';g[13][8]='m';g[13][9]='m';g[12][10]='m'; }
  else if(pose==='autsch'){ g[13][8]='m';g[13][9]='m';g[12][8]='m';g[12][9]='m'; }
  else if(pose!=='hinten'){ g[12][8]='m';g[12][9]='m'; }
  g[12][0]='d';g[13][0]='d';g[12][1]='d'; g[12][17]='d';g[13][17]='d';g[12][16]='d';
  const fuss=(x)=>{g[19][x]='d';g[19][x+1]='d';g[20][x]='d';g[20][x+1]='d';g[20][x+2]='d';};
  if(pose==='lauf1'){fuss(4);g[19][11]='d';g[19][12]='d';}
  else if(pose==='lauf2'){g[19][5]='d';g[19][6]='d';fuss(11);}
  else {fuss(4);fuss(11);}
  return g;
}
const SPRITES={};
for(const pose of ['lauf1','lauf2','froh','autsch','steh','hinten']){
  const c=document.createElement('canvas'); c.width=GW*PX; c.height=GH*PX;
  const cx=c.getContext('2d'); const g=wikiRaster(pose);
  for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){ if(g[y][x]){cx.fillStyle=FARBE[g[y][x]];cx.fillRect(x*PX,y*PX,PX,PX);} }
  SPRITES[pose]=c;
}

/* ---------- Hilfen ---------- */
const zufall=(a,b)=>a+Math.random()*(b-a);
const zInt=(a,b)=>Math.floor(zufall(a,b+1));
const wahl=a=>a[Math.floor(Math.random()*a.length)];
function mische(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function rundRect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function herzZeichnen(c,x,y,fuell,s=1){ // fuell: 0, 0.5, 1
  const p=[[0,1,1,0,1,1,0],[1,1,1,1,1,1,1],[1,1,1,1,1,1,1],[0,1,1,1,1,1,0],[0,0,1,1,1,0,0],[0,0,0,1,0,0,0]];
  const q=2*s;
  for(let r=0;r<6;r++)for(let k=0;k<7;k++){ if(!p[r][k])continue; const voll=fuell>=1||(fuell>=0.5&&k<=3); c.fillStyle=voll?'#e8394a':'#5b2a33'; c.fillRect(x+k*q,y+r*q,q,q); }
}
function zeigeOverlay(html){ document.getElementById('obox').classList.remove('breit'); document.getElementById('obox').innerHTML=html; document.getElementById('overlay').classList.add('an'); }
function schliesseOverlay(){ document.getElementById('overlay').classList.remove('an'); }


/* ---------- Waffen zeichnen: Griff im Nullpunkt, Spitze nach rechts ---------- */
function waffeZeichnen(c,art,farbe,l){
  if(art==='s'){ c.fillStyle='#6b4423'; c.fillRect(-2,-1.5,9,3); c.fillRect(6,-5,4,10); c.fillStyle=farbe; c.beginPath(); c.moveTo(10,-2.5); c.lineTo(l+5,-2.5); c.lineTo(l+10,0); c.lineTo(l+5,2.5); c.lineTo(10,2.5); c.fill(); c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(11,-1.5,l-7,1); }
  else if(art==='a'){ const k=l+4; c.fillStyle='#6b4423'; c.fillRect(-3,-1.5,k+7,3); c.fillStyle=farbe; for(const s of [-1,1]){ const g=s<0?1:.7; c.beginPath(); c.moveTo(k-4,s*1); c.quadraticCurveTo(k-5,s*8*g,k-9,s*13*g); c.quadraticCurveTo(k+1,s*18*g,k+10,s*13*g); c.quadraticCurveTo(k+5,s*8*g,k+4,s*1); c.fill(); } c.fillStyle='rgba(255,255,255,.5)'; c.fillRect(k-6,-13,12,1.5); c.fillStyle='rgba(0,0,0,.3)'; c.fillRect(k-4,-2.5,8,5); }
  else { c.fillStyle='#8a5a30'; c.fillRect(-10,-1.3,l+10,2.6); c.fillStyle='#e8394a'; c.fillRect(l-3,-2.5,4,5); c.fillStyle=farbe; c.beginPath(); c.moveTo(l,-4.5); c.lineTo(l+14,0); c.lineTo(l,4.5); c.lineTo(l+3,0); c.fill(); }
}
const WBILD={};
function waffenBild(art,stufe){ // kleines Bild für Knöpfe, Inventar und Shop
  const w=WAFFENARTEN[art].stufen[Math.max(art==='s'?0:1,stufe)], k=art+w.farbe;
  if(!WBILD[k]){ const cv=document.createElement('canvas'); cv.width=cv.height=96; const c=cv.getContext('2d'); c.translate(14,82); c.rotate(-Math.PI/4); c.scale(2.1,2.1); if(art==='p') c.translate(5,0); waffeZeichnen(c,art,w.farbe,art==='a'?26:28); WBILD[k]=cv.toDataURL(); }
  return `<img class="wbild" src="${WBILD[k]}" alt="">`;
}

/* ---------- Spielstand ---------- */
let SP=null; // Spieler-Zustand (bleibt über Level)
function neuerSpielstand(level=0){ return {level, maxHp:8, hp:8, salbe:0, kaffee:0, feuerwerke:0, waffe:0, tokens:[], kills:0, start:Date.now(), ruestung:0, schuhe:0, schadenRest:0, axt:0, speer:0, hand:'s', fern:0, wasser:0, rundum:0, tier:0}; }
const WFELD={s:'waffe',a:'axt',p:'speer'};
const waffeVon=(art,st=SP)=>WAFFENARTEN[art].stufen[st[WFELD[art]]]||null;
const aktWaffe=()=>({...WAFFENARTEN[SP.hand],...waffeVon(SP.hand),art:SP.hand});
const meineWaffen=()=>['s','a','p'].filter(a=>waffeVon(a));
const komma=z=>String(z).replace('.',',');
function schadenNehmen(d,mitRuestung=true){ const sch=mitRuestung?RUESTUNG[SP.ruestung].schutz:0; SP.schadenRest=(SP.schadenRest||0)+d*(1-sch); const voll=Math.floor(SP.schadenRest+1e-9); SP.schadenRest-=voll; SP.hp-=voll; return voll; }

/* ---------- Steuerung: Übersicht für das Inventar ---------- */
const farbZahl=(m=>f=>m[f]??=f[0]==='#'?[1,3,5].map(i=>parseInt(f.length===4?f[(i+1)/2]+f[(i+1)/2]:f.slice(i,i+2),16)/255):(f.match(/[\d.]+/g)||[255,255,255]).slice(0,3).map(z=>z/255))({});
function grafikWahl(){ return `<div class="grafikwahl"><span>🖥️ Grafik</span>${GRAFIK.namen.map((n,i)=>`<button data-g="${i}" class="${GRAFIK.stufe===i?'an':''}">${n}</button>`).join('')}</div>`; }
function grafikKnoepfe(){ document.querySelectorAll('.grafikwahl button').forEach(b=>b.onclick=()=>{ GRAFIK.stufe=+b.dataset.g; document.querySelectorAll('.grafikwahl button').forEach(x=>x.classList.toggle('an',x===b)); sfx('npc'); if(laufend) laufend.grafikAnwenden(); }); }
function tastenHTML(){
  const f=FERNKAMPF[SP.fern], z=[['👆 auf dem Spielfeld ziehen','Pfeiltasten / W A S D','laufen'],[waffenBild(SP.hand,SP[WFELD[SP.hand]])+' antippen','Leertaste','mit der Waffe zuschlagen, Gäste ansprechen'],[f.icon+' antippen','F',f.name+(SP.fern?' werfen':': Pfeil schießen')],
    ...(SP.rundum?[['🌀 antippen','R','Rundumschlag (alle 5 Sekunden)']]:[]),...(meineWaffen().length>1?[['hier im Inventar','Q','Waffe wechseln']]:[]),['🗺️ antippen','M','große Karte'],['🎒 antippen','I','Inventar']];
  return `<p style="margin:0 0 4px"><b>🎮 Steuerung</b></p><table class="tasten"><tr><th>Das passiert</th><th>Tablet, Handy</th><th>Tastatur</th></tr>${z.map(([t,k,w])=>`<tr><td>${w}</td><td>${t}</td><td><kbd>${k}</kbd></td></tr>`).join('')}</table>`;
}

/* =====================================================================
   BILDSCHIRME: Titel → Begleiter → Shop → Festwiese → Tanz
   ===================================================================== */
let laufend=null, tanz=null;
function stoppeAlles(){ if(laufend){ laufend.stopp(); laufend=null; } if(tanz){ tanz.stopp(); tanz=null; } document.body.classList.remove('vollbild'); document.onkeydown=null; document.onkeyup=null; schliesseOverlay(); }
function tonZeile(){ return `<div style="text-align:right;margin-bottom:6px">${tonKnopf()}</div>`; }
/* Figuren aus dem Atlas auf den Karten. data-s = Name, läuft als kleine Animation */
let figurenUhr=0;
function figurenZeigen(){ clearInterval(figurenUhr); let t=0; const bild=GRAFIK.fertig; if(!bild) return;
  const male=()=>{ const alle=document.querySelectorAll('canvas[data-s]'); if(!alle.length){ clearInterval(figurenUhr); return; }
    alle.forEach(cv=>{ const c=cv.getContext('2d'), W=cv.width, H=cv.height, g=+cv.dataset.g||1; c.imageSmoothingEnabled=false; c.clearRect(0,0,W,H); for(const n of cv.dataset.s.split(',')){ const a=ATLAS.s[n], q=a[Math.floor(t*(+cv.dataset.v||1))%a.length]; c.drawImage(bild,q[0],q[1],q[2],q[3],W/2-q[4]*g,H*.86-q[5]*g,q[2]*g,q[3]*g); } }); t++; };
  male(); figurenUhr=setInterval(male,130); }

function titel(){
  stoppeAlles(); musik('fest'); SP=null;
  app.innerHTML=`
  <div class="karte titel">
    <div style="text-align:right">${tonKnopf()}</div>
    <div class="parade"><canvas data-s="ballon" width="84" height="100"></canvas><canvas data-s="geschenk" width="84" height="100"></canvas><canvas data-s="w_su,kr_su" data-g="2" width="130" height="150"></canvas><canvas data-s="torte" width="100" height="100"></canvas><canvas data-s="partyhut" width="84" height="100"></canvas></div>
    <div class="unter">WiKi Quest präsentiert</div>
    <h2>Felix wird 30!</h2>
    <p style="max-width:540px;margin:12px auto 14px">Lieber Felix Kügle, zu deinem 30. Geburtstag ist die Deko lebendig geworden und hat deinen Namen geklaut. Hol dir auf der Festwiese die Buchstaben <b>F-E-L-I-X</b> zurück. Hinter dem Portal warten alle auf dich.</p>
    <button class="btn" id="neu">🎂 Geburtstag starten</button>
  </div>`;
  document.getElementById('neu').onclick=()=>{ SP=neuerSpielstand(0); sfx('troete'); tierWahl(); };
  figurenZeigen();
}

function tierWahl(){
  stoppeAlles(); musik('fest');
  app.innerHTML=`
  <div class="karte">
    ${tonZeile()}
    <h2>Wer begleitet dich?</h2>
    <p>Dein Tier läuft neben WiKi her und hilft dir beim Kämpfen.</p>
    <div class="tiere">${BEGLEITER.slice(1).map((b,i)=>`<button class="tierkarte" data-t="${i+1}"><canvas data-s="${b.id}" data-g="2" data-v=".6" width="150" height="130"></canvas><b>${b.name}</b><span class="klein">${TIERTEXT[b.id]}</span></button>`).join('')}</div>
    <button class="btn" id="weiter" disabled>Such dir ein Tier aus</button>
  </div>`;
  const w=document.getElementById('weiter');
  document.querySelectorAll('.tierkarte').forEach(b=>b.onclick=()=>{ SP.tier=+b.dataset.t; const T_=BEGLEITER[SP.tier]; sfx(T_.id); document.querySelectorAll('.tierkarte').forEach(x=>{ const an=x===b; x.classList.toggle('an',an); x.setAttribute('aria-pressed',an); x.querySelector('canvas').dataset.s=BEGLEITER[+x.dataset.t].id+(an?'_l':''); x.querySelector('canvas').dataset.v=an?1:.6; }); w.disabled=false; w.textContent=`Mit ${T_.name} zum Shop ▶`; });
  w.onclick=shop; figurenZeigen(); scrollTo(0,0);
}
const TIERTEXT={frosch:'Schnappt aus der Ferne mit der Zunge zu.',katze:'Springt hin und kratzt sehr schnell.',hund:'Rennt weit vor und beißt zu.',nilpferd:'Stampft auf und trifft alles ringsum.'};

function shop(){
  stoppeAlles(); musik('shop');
  const stand=w=>SP[w.feld], voll=w=>stand(w)>=w.preise.length;
  const ware=w=>{ const st=stand(w), m=voll(w), k=m?st:st+1;
    if(WAFFENARTEN[w.id]){ const A=WAFFENARTEN[w.id], n=A.stufen[k]; return {icon:waffenBild(w.id,k), name:n.name, text:`Schaden ${komma(n.schaden)}`}; }
    if(w.id==='fern'){ const n=FERNKAMPF[k]; return {icon:n.icon, name:n.name, text:`Schaden ${n.schaden}, ${n.felder} Felder weit`}; }
    if(w.id==='ruestung') return {icon:'⛑️', name:RUESTUNG[k].name, text:`${Math.round(RUESTUNG[k].schutz*100)} % weniger Schaden`};
    if(w.id==='schuhe') return {icon:'👟', name:SCHUHE[k].name, text:`${Math.round(SCHUHE[k].tempo*100)} % schneller`};
    return w; };
  const kaufe=w=>{ const neu=!SP[w.feld]&&w.id!=='s'; SP[w.feld]++; if(w.id==='salbe'||w.id==='kaffee') SP.maxHp+=4; if(WAFFENARTEN[w.id]&&neu) SP.hand=w.id; };
  let gespart=0;
  const zeichne=()=>{
    const alles=SHOP.every(voll);
    app.innerHTML=`
    <div class="karte">
      ${tonZeile()}
      <h2>🛍️ Shop des fahrenden Händlers Formelix</h2>
      <p>„Herzlichen Glückwunsch, Namensvetter! Form-<b>elix</b>, <b>F</b>-elix, das ist ja quasi Familie. Heute ist <b>alles umsonst</b>.“</p>
      <div class="geldzeile"><button class="btn gold" id="alles" ${alles?'disabled':''}>${alles?'🎁 Shop ist leer geräumt':'🎁 Alles einpacken, bitte!'}</button><button class="btn zweit" id="rabatt">🏷️ Rabatt aushandeln</button><span class="klein" id="gespart">${gespart?`Heute gespart: <b>${gespart} 🪙</b>`:''}</span></div>
      ${[...new Set(SHOP.map(w=>w.gruppe))].map(g=>`<h3 class="shoptitel">${g}</h3><div class="shop${SHOP.filter(w=>w.gruppe===g).length===2?' zwei':''}">${SHOP.filter(w=>w.gruppe===g).map(w=>{ const m=voll(w), n=ware(w);
        return `<div class="ware"><span class="ic">${n.icon}</span><div><b>${n.name}</b><br><span class="klein">${n.text}</span></div><button class="btn" data-id="${w.id}" ${m?'disabled':''}>${m?'eingepackt':`<s>${w.preise[stand(w)]}</s> gratis`}</button></div>`; }).join('')}</div>`).join('')}
      <button class="btn" id="fertig">Auf zur Festwiese ▶</button>
    </div>`;
    document.querySelectorAll('.shop .btn').forEach(b=>b.onclick=()=>{ const w=SHOP.find(x=>x.id===b.dataset.id); if(voll(w)) return; gespart+=w.preise[stand(w)]; kaufe(w); sfx('kaufen'); const o=scrollY; zeichne(); scrollTo(0,o); });
    document.getElementById('alles').onclick=()=>{ for(const w of SHOP) while(!voll(w)){ gespart+=w.preise[stand(w)]; kaufe(w); } SP.hand='s'; sfx('leben'); const o=scrollY; zeichne(); scrollTo(0,o); };
    document.getElementById('rabatt').onclick=()=>{ sfx('npc'); zeigeOverlay(`<h3>🏷️ Rabatt aushandeln</h3><p>„Billiger als umsonst? Felix, ich habe auch Familie!“</p><button class="btn" id="rabzu">Einen Versuch war es wert</button>`); document.getElementById('rabzu').onclick=schliesseOverlay; };
    document.getElementById('fertig').onclick=levelIntro;
  };
  zeichne(); scrollTo(0,0);
}

function levelIntro(){
  stoppeAlles(); const L=WELTEN[0]; SP.hp=SP.maxHp; SP.tokens=[]; SP.schadenRest=0; SP.kills=0; SP.feuerwerke=0; musik('wiese');
  app.innerHTML=`
  <div class="karte">
    ${tonZeile()}
    <h2>${L.name}</h2>
    <p>Besiege Ballons, Torten und Tröten und sammle die Buchstaben ein. Gäste mit einem <b>!</b> haben auch einen für dich. Dann öffnet sich das Portal.</p>
    <div class="slots gross">${L.formel.tokens.map(t=>`<span class="slot">${t}</span>`).join('')}</div>
    ${tastenHTML()}
    ${grafikWahl()}
    <button class="btn" id="los">🎈 Los geht's!</button>
  </div>`;
  grafikKnoepfe(); document.getElementById('los').onclick=()=>{ SP.start=Date.now(); welt(); }; scrollTo(0,0);
}

/* ---------- Tanzsequenz: eigenes 3D-Programm, wird schon während des Levels geladen ---------- */
let tanzCode=null;
function tanzLaden(){ return tanzCode??=new Promise((ok,nein)=>{ const s=document.createElement('script'); s.src=GRAFIK.pfad+'tanz.js'; s.onload=()=>ok(); s.onerror=()=>{ tanzCode=null; s.remove(); nein(new Error('tanz.js')); }; document.head.append(s); }); }
async function tanzsequenz(){
  stoppeAlles(); musik('disco'); sfx('jubel');
  const info={kills:SP.kills, min:Math.max(1,Math.round((Date.now()-SP.start)/60000)), tier:BEGLEITER[SP.tier].id};
  app.innerHTML=`<div class="tanz" id="tanz"><canvas id="tcv"></canvas><div class="tkopf">${tonKnopf()}<button class="tonknopf" id="tzu">Überspringen</button></div><div class="tschild" id="tschild" aria-live="polite"></div><div class="tblase" id="tblase" aria-live="polite"></div><div class="tfuss" id="tfuss"></div></div>`;
  document.body.classList.add('vollbild');
  const schild=document.getElementById('tschild'), blase=document.getElementById('tblase'), fuss=document.getElementById('tfuss');
  const schluss=()=>{ document.getElementById('tzu')?.remove(); blase.className='tblase'; schild.innerHTML=`<span>Alles Gute, Felix!</span><small>Danke für deinen unermüdlichen Einsatz an der Mittelschule Germaringen</small>`; schild.className='tschild an ende';
    fuss.innerHTML=`<p>${info.kills} Partygegenstände besiegt · ${info.min} min · Tippe ins Bild für Feuerwerk</p><button class="btn gold" id="tneu">💃 Nochmal tanzen</button><button class="btn zweit" id="tspiel">🎂 Nochmal spielen</button>`; fuss.classList.add('an');
    document.getElementById('tneu').onclick=()=>tanzsequenz(); document.getElementById('tspiel').onclick=titel; };
  const zeige=z=>{ if(!z.wer){ blase.className='tblase'; schild.innerHTML='<span>'+esc(z.text)+'</span>'; schild.className='tschild'; void schild.offsetWidth; schild.className='tschild an'; }
    else { schild.className='tschild'; blase.innerHTML=`<b>${TANZNAME[z.wer]}</b>${esc(z.text)}`; blase.className='tblase'; void blase.offsetWidth; blase.className='tblase an'; } };
  const hier=document.getElementById('tanz');
  try{ await tanzLaden(); if(!hier.isConnected) return;
    tanz=await FelixTanz(document.getElementById('tcv'),{...FEIER,tier:info.tier,zeige,schluss,sfx,takt:()=>{ const T_=AUDIO.track; return T_&&AUDIO.an&&AUDIO.ctx.state==='running'?(T_.schritt+(AUDIO.ctx.currentTime-T_.naechste)/(60/T_.T.bpm/2))/2:null; }}); if(!hier.isConnected){ tanz.stopp(); tanz=null; } }
  catch(e){ console.warn('Tanz:',e.message); if(!hier.isConnected) return; hier.classList.add('ohne3d'); // ohne 3D wenigstens die Schilder zeigen
    let i=0, uhr=0; const w=()=>{ if(i<FEIER.tanz.length){ zeige(FEIER.tanz[i]); uhr=setTimeout(w,FEIER.tanz[i++].d*1000); } else schluss(); }; w(); tanz={stopp(){ clearTimeout(uhr); },ende(){ clearTimeout(uhr); schluss(); }}; }
  const zu=document.getElementById('tzu'); if(zu) zu.onclick=()=>tanz&&tanz.ende();
}
const TANZNAME={info:'Info',klara:'Konfetti-Klara',toni:'Torten-Toni',kal:'Lord Kalkulon',torte:'Torten-Golem'};

/* =====================================================================
   WELTGENERATOR
   ===================================================================== */
function genWelt(){
  const W=56, H=40;
  for(let versuch=0;versuch<40;versuch++){
    const t=new Uint8Array(W*H);
    const set=(x,y,v)=>{ if(x>=0&&y>=0&&x<W&&y<H) t[y*W+x]=v; };
    for(let y=0;y<H;y++)for(let x=0;x<W;x++) if(x<2||y<2||x>=W-2||y>=H-2) t[y*W+x]=1;
    for(let b=0;b<34;b++){
      let x=zInt(3,W-4), y=zInt(3,H-4); const art=Math.random()<0.72?1:2; const len=zInt(8,34);
      for(let k=0;k<len;k++){ set(x,y,art); if(art===2||Math.random()<.5){ set(x+1,y,art); set(x,y+1,art); } const d=wahl([[1,0],[-1,0],[0,1],[0,-1]]); x=Math.max(2,Math.min(W-3,x+d[0])); y=Math.max(2,Math.min(H-3,y+d[1])); }
    }
    for(let k=0;k<70;k++) set(zInt(3,W-4),zInt(3,H-4),1);
    // Start jedes Mal an einer anderen Stelle am Rand oder in der Mitte
    const spawn=wahl([[5,H/2],[W-7,H/2],[W/2,5],[W/2,H-6],[6,6],[W-8,6],[6,H-7],[W-8,H-7],[W/2,H/2]]); spawn.x=Math.floor(spawn[0]); spawn.y=Math.floor(spawn[1]);
    for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=3;dx++) set(spawn.x+dx,spawn.y+dy,0);
    // Erreichbarkeit
    const dist=new Int32Array(W*H).fill(-1); const q=[spawn.y*W+spawn.x]; dist[q[0]]=0;
    for(let i=0;i<q.length;i++){ const p=q[i], x=p%W, y=(p/W)|0; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const n=(y+dy)*W+x+dx; if(t[n]===0&&dist[n]<0){dist[n]=dist[p]+1;q.push(n);} } }
    let frei=0; for(let i=0;i<W*H;i++){ if(t[i]===0){ if(dist[i]<0) t[i]=1; else frei++; } }
    if(frei<(W-4)*(H-4)*0.5) continue;
    const offen=(x,y)=>{ for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++) if(t[(y+dy)*W+x+dx]!==0) return false; return true; };
    // Portal: zufällig, aber nicht gleich neben dem Start
    let best=-1; const plaetze=[];
    for(let i=0;i<W*H;i++) if(dist[i]>=30&&offen(i%W,(i/W)|0)){ plaetze.push(i); if(dist[i]>best) best=dist[i]; }
    if(!plaetze.length||best<45) continue;
    const pi=wahl(plaetze), portal={x:pi%W,y:(pi/W)|0};
    // NPCs
    const kand=[]; for(let i=0;i<W*H;i++){ const x=i%W,y=(i/W)|0; if(dist[i]>best*0.2&&dist[i]<best*0.9&&offen(x,y)) kand.push({x,y}); }
    const npcs=[]; for(const k of mische(kand)){ if(npcs.every(n=>Math.abs(n.x-k.x)+Math.abs(n.y-k.y)>16)&&Math.abs(portal.x-k.x)+Math.abs(portal.y-k.y)>10) npcs.push(k); if(npcs.length===2)break; }
    if(npcs.length<2) continue;
    const frei_liste=[]; for(let i=0;i<W*H;i++) if(t[i]===0) frei_liste.push(i);
    const deko=new Uint8Array(W*H); for(const i of frei_liste) if(Math.random()<0.07) deko[i]=zInt(1,3);
    const varianten=new Uint8Array(W*H); for(let i=0;i<W*H;i++) varianten[i]=zInt(0,3);
    return {W,H,t,spawn,portal,npcs,frei:frei_liste,deko,varianten};
  }
  throw new Error('Weltgenerierung fehlgeschlagen');
}

/* =====================================================================
   OBERWELT
   ===================================================================== */
function welt(){
  stoppeAlles();
  const L=WELTEN[SP.level];
  const schmal=(app.clientWidth||900)<600; VW=schmal?384:640; VH=schmal?432:400;
  app.innerHTML=`
    <div class="buehne" id="buehne"><canvas id="cv" width="${VW}" height="${VH}"></canvas></div>
    <div class="knoepfe"><button id="kAngriff">${waffenBild(SP.hand,SP[WFELD[SP.hand]])}<span class="lang"> ${WAFFENARTEN[SP.hand].name}</span></button><button id="kFeuer">${FERNKAMPF[SP.fern].icon}<span class="lang"> ${FERNKAMPF[SP.fern].kurz}</span></button>${SP.rundum?'<button id="kRundum">🌀<span class="lang"> Rundum</span></button>':''}<button id="kKarte">🗺️<span class="lang"> Karte</span></button><button id="kInv">🎒<span class="lang"> Inventar</span></button>${tonKnopf()}</div>
    <div class="steuerung">${matchMedia('(pointer:coarse)').matches?'Laufen: auf dem Spielfeld ziehen · Kämpfen und Sprechen: Waffenknopf · alle Knöpfe und Tasten: 🎒 Inventar':`Laufen: Pfeiltasten / WASD oder auf dem Spielfeld ziehen · Waffe & Sprechen: Leertaste · ${FERNKAMPF[SP.fern].kurz}: F${SP.rundum?' · Rundumschlag: R':''} · Karte: M · Inventar: I`}</div>`;
  musik('wiese');
  document.getElementById('buehne').style.maxWidth=`min(100vw - var(--seiten,0px), (100vh - var(--reserve)) * ${VW/VH})`;
  const cv=document.getElementById('cv'), c=cv.getContext('2d'); c.imageSmoothingEnabled=false;
  const M=genWelt();
  const blockiert=(tx,ty)=>tx<0||ty<0||tx>=M.W||ty>=M.H||M.t[ty*M.W+tx]!==0;
  const frei=(x,y,hw,hh)=>!(blockiert(Math.floor((x-hw)/T),Math.floor((y-hh)/T))||blockiert(Math.floor((x+hw)/T),Math.floor((y-hh)/T))||blockiert(Math.floor((x-hw)/T),Math.floor((y+hh)/T))||blockiert(Math.floor((x+hw)/T),Math.floor((y+hh)/T)));
  // Wasserläufer: WiKi darf über Flüssigkeiten, Hindernisse sperren weiterhin
  const feldArt=(tx,ty)=>tx<0||ty<0||tx>=M.W||ty>=M.H?1:M.t[ty*M.W+tx];
  const freiWiki=(x,y,hw,hh)=>{ if(!SP.wasser) return frei(x,y,hw,hh); for(const a of [-hw,hw])for(const b of [-hh,hh]) if(feldArt(Math.floor((x+a)/T),Math.floor((y+b)/T))===1) return false; return true; };
  const bewege=(e,dx,dy)=>{ const f=e===pl||e===tier?freiWiki:frei; if(f(e.x+dx,e.y,e.hw,e.hh)) e.x+=dx; else if(dx) e.stoss=true; if(f(e.x,e.y+dy,e.hw,e.hh)) e.y+=dy; else if(dy) e.stoss=true; };
  const mitte=(tx,ty)=>({x:(tx+.5)*T,y:(ty+.5)*T});

  const pl={...mitte(M.spawn.x,M.spawn.y),hw:9,hh:10,dir:{x:1,y:0},schlag:0,cool:0,feuerCool:0,rund:0,rundCool:0,inv:1.2,knock:null,anim:0,schrittT:0};
  const tier=SP.tier?{...BEGLEITER[SP.tier],x:pl.x-24,y:pl.y+10,hw:8,hh:7,cd:1,anim:0,seite:1,lauf:false,angriff:0,ziel:null,fest:0}:null;
  const npcs=M.npcs.map((p,i)=>({...mitte(p.x,p.y),...L.npcs[i],fertig:false}));
  const portal={...mitte(M.portal.x,M.portal.y)};
  let party=[], gegner=[], neueGegner=[], items=[], partikel=[], texte=[], meldung=null, spawnT=1.5, killsSeitToken=0, zeit=0, pause=false, portalHinweisT=0, ende=false;
  const keys={}; let joy=null, geschosse=[], feindSchuesse=[], grosseKarte=false; const bekannt=new Set();
  // Erkundungskarte
  const erkundet=new Uint8Array(M.W*M.H); const kartenCv=document.createElement('canvas'); kartenCv.width=M.W; kartenCv.height=M.H; const kc=kartenCv.getContext('2d');
  const KFARBE={wasser:'#ff6f9c',tiefwasser:'#2d5290',sumpf:'#3f5a30',lava:'#e8590c',himmel:'#a5d8ff'};
  function aufdecken(){
    const tx=Math.floor(pl.x/T), ty=Math.floor(pl.y/T), R=6;
    for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){
      if(dx*dx+dy*dy>R*R) continue; const x=tx+dx, y=ty+dy; if(x<0||y<0||x>=M.W||y>=M.H) continue;
      const i=y*M.W+x; if(erkundet[i]) continue; erkundet[i]=1;
      const v=M.t[i]; kc.fillStyle=v===0?L.farben.boden:(v===2?KFARBE[L.farben.fluessig]:'rgba(0,0,0,.55)'); if(v===1){ kc.fillStyle=L.farben.boden; kc.fillRect(x,y,1,1); kc.fillStyle='rgba(0,0,0,.5)'; } kc.fillRect(x,y,1,1);
    }
  }
  const istErkundet=(x,y)=>erkundet[Math.floor(y/T)*M.W+Math.floor(x/T)]===1;
  // Stimmungs-Partikel je Welt
  const ambient=[...Array(26)].map(()=>neuesAmbient(true));
  function neuesAmbient(irgendwo){ return {x:zufall(-40,VW+40),y:irgendwo?zufall(HUDH,VH):(L.farben.hind==='basalt'?VH+10:zufall(HUDH,VH)),p:zufall(0,6.3),s:zufall(.6,1.4),l:zufall(4,9)}; }

  const fehlende=()=>{ const unterwegs=new Set(items.filter(i=>i.art==='token').map(i=>i.idx)); const habe=new Set(SP.tokens.map(t=>t.idx)); return L.formel.tokens.map((_,i)=>i).filter(i=>!habe.has(i)&&!unterwegs.has(i)); };
  const alleDa=()=>SP.tokens.length>=L.formel.tokens.length;
  const toast=(t,d=2.4)=>{ meldung={t,d}; };
  const flt=(x,y,text,farbe='#fff')=>texte.push({x,y,text,farbe,t:1.2});
  const puff=(x,y,farben,n=12)=>{ for(let k=0;k<n;k++) partikel.push({x,y,vx:zufall(-90,90),vy:zufall(-110,40),l:zufall(.4,.8),c:wahl(farben)}); };

  function neuerGegner(typ,x,y,gold=false,mini=false){
    const g=GEGNER[typ], hp=Math.max(1,Math.round(L.gegnerHP*g.hp*(gold?2:mini?.5:1))), gr=(g.art==='golem'?1.4:1)*(gold?1.25:mini?.7:1);
    return {typ,g,x,y,gr,gold,mini,hw:Math.min(13,10*gr),hh:Math.min(12,9*gr),hp,maxhp:hp,wander:{x:0,y:0,t:0},inv:0,knock:null,t:zufall(0,6),cd:zufall(.6,1.8),dreh:Math.random()<.5?1:-1,spur:[],farbe:zInt(0,2)};
  }
  function spawneGegner(){
    for(let k=0;k<30;k++){
      const i=wahl(M.frei), x=(i%M.W+.5)*T, y=(((i/M.W)|0)+.5)*T;
      const d=Math.hypot(x-pl.x,y-pl.y);
      if(d<300||d>720) continue;
      if(Math.hypot(x-portal.x,y-portal.y)<90) continue;
      // je mehr Bausteine gefunden sind, desto mehr Arten tauchen auf. Die neueste kommt etwas öfter.
      const n=Math.min(L.gegner.length,2+Math.floor((L.gegner.length-1)*SP.tokens.length/L.formel.tokens.length)), arten=L.gegner.slice(0,n);
      gegner.push(neuerGegner(Math.random()<.3?arten[n-1]:wahl(arten),x,y,Math.random()<.07));
      return;
    }
  }
  const kannWaffe=cap=>['s','a','p'].filter(a=>SP[WFELD[a]]<(a==='s'?cap:Math.max(1,cap)));
  function droppe(x,y,gold){
    SP.kills++; killsSeitToken++;
    if(gold) items.push({art:'herz',x:x-12,y,t:0},{art:'herz',x:x+12,y,t:0});
    const f=fehlende();
    if(f.length&&((killsSeitToken>=2&&Math.random()<0.25)||killsSeitToken>=5)){ const idx=wahl(f); items.push({art:'token',idx,text:L.formel.tokens[idx],x,y,t:0}); killsSeitToken=0; return; }
    if(Math.random()<.22&&SP.hp<SP.maxHp) items.push({art:'herz',x,y,t:0});
  }
  function aufheben(it){
    if(it.art==='token'){ sfx('baustein'); SP.tokens.push({idx:it.idx,text:it.text}); flt(it.x,it.y-10,it.text+'!','#ffe066'); feuerwerk(it.x,it.y-46); konfetti(it.x,it.y,30);
      if(alleDa()){ toast('🎉 F-E-L-I-X ist komplett! Das Portal zur Party ist offen!',5); setTimeout(()=>{ if(aktiv) sfx('jubel'); },500); for(let k=0;k<7;k++) setTimeout(()=>{ if(aktiv) feuerwerk(pl.x+zufall(-200,200),pl.y+zufall(-130,20)); },300+k*330); }
      else toast(`Buchstabe „${it.text}“ gefunden! Noch ${L.formel.tokens.length-SP.tokens.length}.`); }
    else if(it.art==='herz'){ sfx('herz'); SP.hp=Math.min(SP.maxHp,SP.hp+2); flt(it.x,it.y-10,'+❤️','#ff8a9a'); }
  }
  /* --- Konfetti und Feuerwerk: eigene Teilchen, werden über die Welt gezeichnet --- */
  const PF=['#ff4d8d','#ffd23f','#4fc3ff','#7ddc5a','#a56bff','#ff8a2b','#ffffff'];
  function konfetti(x,y,n=44){ for(let k=0;k<n;k++){ const a=zufall(0,Math.PI*2), v=zufall(30,210); party.push({k:1,x,y,h:12,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6,vh:zufall(80,290),l:zufall(1.3,2.6),c:wahl(PF),b:zufall(3,5.5),d:zufall(0,6.3),dv:zufall(-12,12),s:zufall(0,6.3)}); } if(party.length>1500) party.splice(0,party.length-1500); }
  function feuerwerk(x,y){ party.push({r:1,x:x+zufall(-14,14),y,h:0,ziel:zufall(70,125),l:9,c:wahl(PF),c2:wahl(PF)}); if(SP) SP.feuerwerke++; sfx('rakete'); }
  function platzen(p){ const n=46, art=zInt(0,2); for(let k=0;k<n;k++){ const a=k/n*Math.PI*2, v=art===1?(k%2?150:85):art===2?120*(.72+.28*Math.cos(a*5)):zufall(50,155); party.push({f:1,x:p.x,y:p.y,h:p.h,vx:Math.cos(a)*v,vh:Math.sin(a)*v,l:zufall(.8,1.25),m:1.25,c:k%3?p.c:p.c2,sp:[]}); } party.push({g:1,x:p.x,y:p.y,h:p.h,l:.35,c:p.c}); }
  function partyUpdate(dt){
    for(const p of party){ p.l-=dt;
      if(p.r){ p.h+=300*dt; if(p.h>=p.ziel){ p.l=0; platzen(p); } else if(Math.random()<.8) party.push({f:1,x:p.x,y:p.y,h:p.h,vx:zufall(-12,12),vh:-20,l:.3,m:.4,c:'#ffe9b0'}); }
      else if(p.k){ const br=Math.exp(-2.1*dt); p.vx*=br; p.vy*=br; p.vh=p.vh*br-190*dt; if(p.vh<-46) p.vh=-46; p.h+=p.vh*dt; p.d+=p.dv*dt; if(p.h<=0){ p.h=0; p.vx=p.vy=0; p.dv=0; } p.x+=(p.vx+(p.h>0?Math.sin(p.s+p.l*5)*22:0))*dt; p.y+=p.vy*dt; }
      else if(p.f){ const br=Math.exp(-1.7*dt); p.vx*=br; p.vh=p.vh*br-55*dt; p.x+=p.vx*dt; p.h+=p.vh*dt; } }
    party=party.filter(p=>p.l>0);
  }
  function zeichneParty(){
    for(const p of party){ const x=p.x-kamX, y=p.y-p.h-kamY; if(x<-30||x>VW+30||y<-30||y>VH+30) continue;
      if(p.k){ c.globalAlpha=Math.min(1,p.l*2); c.fillStyle=p.c; const w=p.b*Math.abs(Math.cos(p.d))+.8; c.save(); c.translate(x,y); c.rotate(p.s+p.d*.25); c.fillRect(-w/2,-p.b*.35,w,p.b*.7); c.restore(); }
      else if(p.g){ const q=p.l/.35, gr=c.createRadialGradient(x,y,0,x,y,95); gr.addColorStop(0,'#fff'); gr.addColorStop(.3,p.c); gr.addColorStop(1,p.c+'00'); c.globalAlpha=q*.55; c.fillStyle=gr; c.fillRect(x-95,y-95,190,190); }
      else { c.globalCompositeOperation='lighter'; const q=p.r?1:Math.min(1,p.l/p.m*1.6); c.globalAlpha=q; c.strokeStyle=p.c; c.lineCap='round'; c.lineWidth=p.r?3:2.4*q+.6; c.beginPath(); c.moveTo(x,y); c.lineTo(x-(p.vx||0)*.07,y+(p.r?12:(p.vh||0)*.07)); c.stroke(); c.fillStyle='#fff'; c.globalAlpha=q*.9; c.fillRect(x-1,y-1,2,2); c.globalCompositeOperation='source-over'; } }
    c.globalAlpha=1; c.lineCap='butt';
  }
  function spielerTreffer(schaden,vonX,vonY){
    if(pl.inv>0||pause||ende) return;
    const voll=schadenNehmen(schaden); pl.inv=1.1; pl.autsch=voll?.5:0;
    if(voll) sfx('autsch'); else { sfx('block'); flt(pl.x,pl.y-22,'🛡️ geblockt','#dbe4f0'); }
    const a=Math.atan2(pl.y-vonY,pl.x-vonX); pl.knock={x:Math.cos(a)*220,y:Math.sin(a)*220,t:.18};
    puff(pl.x,pl.y,['#ff5f5f','#fff'],8);
    if(SP.hp<=0) spielerBesiegt();
  }
  function spielerBesiegt(){
    pause=true;
    zeigeOverlay(`<h3>Kurz mal hinsetzen</h3><p>Mit 30 darf man sich zwischendurch ausruhen. Geburtstagskinder können hier aber nicht verlieren.</p><p class="klein">Deine Buchstaben behältst du.</p><button class="btn" id="weiter">Weiterfeiern</button>`);
    document.getElementById('weiter').onclick=()=>{ schliesseOverlay(); SP.hp=SP.maxHp; pl.inv=2.5; feindSchuesse=[]; gegner=gegner.filter(g=>Math.hypot(g.x-pl.x,g.y-pl.y)>170); pause=false; };
  }
  function angriff(){
    if(pause||ende) return;
    const n=npcs.find(n=>!n.fertig&&Math.hypot(n.x-pl.x,n.y-pl.y)<46);
    if(n){ sprechen(n); return; }
    if(pl.cool>0) return;
    const w=aktWaffe(); pl.schlag=.22; pl.cool=w.cool; sfx('schwert');
    const hx=pl.x+pl.dir.x*(w.reichweite/2+8), hy=pl.y+pl.dir.y*(w.reichweite/2+8);
    const bw=pl.dir.x?w.reichweite:w.breite, bh=pl.dir.y?w.reichweite:w.breite;
    for(const s of feindSchuesse) if(Math.abs(s.x-hx)<bw/2+6&&Math.abs(s.y-hy)<bh/2+6){ s.weg=true; puff(s.x,s.y,[s.farbe,'#fff'],6); }
    for(const g of gegner){
      if(g.inv>0) continue;
      if(Math.abs(g.x-hx)<bw/2+g.hw&&Math.abs(g.y-hy)<bh/2+g.hh){
        gegnerTreffen(g,w.schaden,pl.dir.x*260,pl.dir.y*260);
      }
    }
    gegner=gegner.filter(g=>!g.tot);
  }
  function rundumschlag(){
    if(pause||ende||!SP.rundum||pl.rundCool>0) return;
    const w=aktWaffe(), r=w.reichweite+22; pl.rund=.42; pl.rundCool=RUNDUM_COOL; pl.schlag=0; pl.cool=.42; sfx('schwert'); setTimeout(()=>sfx('schwert'),130);
    for(const g of gegner){ const dx=g.x-pl.x, dy=g.y-pl.y, d=Math.hypot(dx,dy)||1; if(d<r+g.hw&&!g.tot){ g.inv=0; gegnerTreffen(g,w.schaden,dx/d*300,dy/d*300); } }
    for(const s of feindSchuesse) if(Math.hypot(s.x-pl.x,s.y-pl.y)<r+8){ s.weg=true; puff(s.x,s.y,[s.farbe,'#fff'],6); }
    gegner=gegner.filter(g=>!g.tot);
  }
  /* --- Begleiter: läuft neben WiKi her und greift Monster in der Nähe an --- */
  function tierUpdate(dt){
    const t=tier; t.cd-=dt; t.angriff-=dt; t.anim+=dt; const zuWiki=Math.hypot(pl.x-t.x,pl.y-t.y);
    if(zuWiki>430||t.fest>1.6){ puff(t.x,t.y,['#fff'],6); t.x=pl.x-pl.dir.x*18; t.y=pl.y-pl.dir.y*14; if(!freiWiki(t.x,t.y,t.hw,t.hh)){ t.x=pl.x; t.y=pl.y; } t.fest=0; puff(t.x,t.y,['#fff'],8); return; }
    // nächstes Monster, aber nur so weit weg von WiKi, wie das Tier sich traut
    let z=null, best=1e9; if(zuWiki<t.sicht+60) for(const g of gegner){ if(g.tot) continue; const d=Math.hypot(g.x-t.x,g.y-t.y); if(d<best&&Math.hypot(g.x-pl.x,g.y-pl.y)<t.sicht+(t.kampf==='zunge'?0:20)){ best=d; z=g; } }
    let mx=0,my=0;
    if(t.angriff>0){} // während des Angriffs stehen bleiben
    else if(z&&best<=t.weite+z.hw-(t.kampf==='stampfen'?14:0)){
      t.seite=z.x<t.x?-1:1;
      if(t.cd<=0){ t.cd=t.cool; t.angriff=t.kampf==='stampfen'?.45:.25; t.opfer=z; sfx(t.id);
        const treffer=t.kampf==='stampfen'?gegner.filter(g=>Math.hypot(g.x-t.x,g.y-t.y)<t.weite+g.hw):[z];
        const los=()=>{ if(!aktiv) return; for(const g of treffer) if(!g.tot&&g.inv<=0){ const d=Math.hypot(g.x-t.x,g.y-t.y)||1; gegnerTreffen(g,t.schaden,(g.x-t.x)/d*(t.kampf==='stampfen'?240:90),(g.y-t.y)/d*(t.kampf==='stampfen'?240:90)); g.inv=Math.min(g.inv,.12); }
          if(t.kampf==='stampfen'){ puff(t.x-14,t.y+8,['#cbb8a0','#fff'],8); puff(t.x+14,t.y+8,['#cbb8a0','#fff'],8); } gegner=gegner.filter(g=>!g.tot); };
        setTimeout(los,t.kampf==='stampfen'?230:110); }
    } else if(z&&t.kampf!=='zunge'){ mx=z.x-t.x; my=z.y-t.y; }
    else if(zuWiki>42){ mx=pl.x-t.x; my=pl.y-t.y; }
    const l=Math.hypot(mx,my); t.lauf=l>0;
    if(l>0){ const v=t.tempo*(zuWiki>150&&!z?1.5:1)*(1+SCHUHE[SP.schuhe].tempo*(z?0:1)), x=t.x, y=t.y; bewege(t,mx/l*v*dt,my/l*v*dt); if(Math.abs(mx)>4) t.seite=mx<0?-1:1; if(Math.hypot(t.x-x,t.y-y)<v*dt*.25) t.fest+=dt; else t.fest=0; } else t.fest=0;
  }
  function zeichneTier(sx,sy){
    const t=tier, b=t.lauf?Math.sin(t.anim*16)*2:0, hops=t.id==='frosch'&&t.lauf?Math.abs(Math.sin(t.anim*8))*7:0, an=t.angriff>0;
    if(an&&t.kampf==='zunge'&&t.opfer){ const f=Math.sin(Math.min(1,(1-t.angriff/.25))*Math.PI), dx=(t.opfer.x-t.x)*f, dy=(t.opfer.y-t.y)*f; c.strokeStyle='#ff6b8a'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(sx,sy-2); c.lineTo(sx+dx,sy+dy); c.stroke(); c.fillStyle='#ff6b8a'; c.beginPath(); c.arc(sx+dx,sy+dy,4.5,0,Math.PI*2); c.fill(); c.lineCap='butt'; }
    if(an&&t.kampf==='stampfen'){ const f=1-t.angriff/.45; if(f>.45){ c.strokeStyle='rgba(255,255,255,'+(1.6-f*1.6)+')'; c.lineWidth=3; c.beginPath(); c.ellipse(sx,sy+8,(f-.4)*t.weite*1.7,(f-.4)*t.weite*1.1,0,0,Math.PI*2); c.stroke(); } }
    c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(sx,sy+9,t.id==='nilpferd'?14:10,3.5,0,0,Math.PI*2); c.fill();
    c.save(); c.translate(sx,sy-hops-(an&&t.kampf==='stampfen'?Math.sin(Math.min(1,(1-t.angriff/.45)*2)*Math.PI)*9:0)); c.scale(t.seite,1); if(an&&t.kampf!=='zunge'&&t.kampf!=='stampfen') c.translate(6,0);
    const k=(x,y,rx,ry,f)=>{ c.fillStyle=f; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,Math.PI*2); c.fill(); }, r=(x,y,w,h,f)=>{ c.fillStyle=f; c.fillRect(x,y,w,h); }, F=t.farbe, D=t.dunkel;
    if(t.id==='frosch'){ k(-7,6,4.5,3,D); k(7,6,4.5,3,D); k(0,1,10,7,F); k(1,4,7,3.5,'#c9f2a8'); k(-3,-6,3.4,3.4,F); k(5,-6,3.4,3.4,F); r(-4,-7,2,3,'#111'); r(4,-7,2,3,'#111'); r(-2,1,8,1.4,D); }
    else if(t.id==='katze'){ r(-8,4+b/2,3,5,D); r(5,4-b/2,3,5,D); c.strokeStyle=F; c.lineWidth=3; c.beginPath(); c.moveTo(-9,1); c.quadraticCurveTo(-17,-3,-14,-12+b); c.stroke(); k(-2,1,9,6,F); r(-6,-4,2,6,D); r(-2,-5,2,6,D); k(7,-4,6.5,6,F); c.fillStyle=F; c.beginPath(); c.moveTo(2,-7); c.lineTo(3,-14); c.lineTo(7,-9); c.moveTo(8,-9); c.lineTo(12,-14); c.lineTo(13,-6); c.fill(); r(5,-5,2,3,'#111'); r(10,-5,2,3,'#111'); r(8,-2,2,1.5,'#ff8fab');
      if(an){ c.strokeStyle='#fff'; c.lineWidth=2; for(const q of [-4,1,6]){ c.beginPath(); c.moveTo(15,q-8); c.lineTo(22,q+2); c.stroke(); } } }
    else if(t.id==='hund'){ r(-9,4+b/2,3.5,6,D); r(4,4-b/2,3.5,6,D); c.strokeStyle=F; c.lineWidth=3.5; c.beginPath(); c.moveTo(-9,-1); c.lineTo(-15,-7+Math.sin(t.anim*18)*3); c.stroke(); k(-2,1,10,6.5,F); k(-4,-1,4,3,'#fff'); k(8,-4,6.5,6,F); k(13,-2,4,3,'#f3dcbc'); r(15,-4,2.5,2.5,'#111'); k(4,-4,2.6,5.5,D); r(8,-6,2,3,'#111'); r(3,1,8,2,'#e8394a'); if(an) r(12,1,5,2.5,'#fff'); }
    else { r(-10,5+b/2,5,6,D); r(5,5-b/2,5,6,D); k(-2,0,13,9,F); k(10,-3,7.5,7,F); k(15,0,6,5,'#b9aecb'); r(16,-3,1.6,1.6,D); r(19,-2,1.6,1.6,D); k(6,-9,2.2,2.6,D); k(11,-10,2.2,2.6,D); r(9,-6,2,3,'#111'); r(14,3,2,2.5,'#fff'); }
    c.restore();
  }
  function waffeWechseln(art){
    const m=meineWaffen(); if(!art){ if(m.length<2){ toast('Du hast nur eine Waffe eingepackt.',3); return; } art=m[(m.indexOf(SP.hand)+1)%m.length]; }
    SP.hand=art; sfx('npc'); waffenKnopf(); if(!pause) toast(aktWaffe().name+' in der Hand',1.6);
  }
  function waffenKnopf(){ const k=document.getElementById('kAngriff'); if(k) k.innerHTML=waffenBild(SP.hand,SP[WFELD[SP.hand]])+`<span class="lang"> ${WAFFENARTEN[SP.hand].name}</span>`; }
  function gegnerTreffen(g,schaden,kx,ky){
    g.hp-=schaden; g.inv=.3; const fest=g.g.art==='pflanze'?0:g.g.art==='golem'?.4:1; if(fest) g.knock={x:kx*fest,y:ky*fest,t:.15};
    flt(g.x,g.y-14,'-'+komma(schaden),'#fff'); puff(g.x,g.y,[g.g.farbe,'#fff'],6);
    if(g.hp<=0){ g.tot=true; const E=g.g.effekt, gross=g.g.art==='golem'||g.gold; flt(g.x,g.y-24,wahl(['Peng!','Party!','Juhu!','Hoch soll er leben!','Alles Gute!','Tröööt!','Zugabe!']),'#ffe066');
      if(E!=='feuerwerk'||gross){ konfetti(g.x,g.y,gross?110:52); sfx(g.typ==='troete'?'troete':'knall'); }
      if(E!=='konfetti'||gross){ feuerwerk(g.x,g.y); if(gross) for(let k=1;k<4;k++) setTimeout(()=>{ if(aktiv) feuerwerk(g.x+zufall(-70,70),g.y); },k*260); if(E==='feuerwerk') konfetti(g.x,g.y,14); }
      droppe(g.x,g.y,g.gold); } else sfx('treffer');
  }
  function feuerball(){
    if(pause||ende||pl.feuerCool>0) return;
    const f=FERNKAMPF[SP.fern]; pl.feuerCool=f.cool; sfx(SP.fern?'feuer':'bogen');
    const reichweite=f.felder*T-6;
    geschosse.push({f,x:pl.x+pl.dir.x*14,y:pl.y+pl.dir.y*10,vx:pl.dir.x*(SP.fern?300:380),vy:pl.dir.y*(SP.fern?300:380),rest:reichweite,t:0});
  }
  function explodiere(gs){ gs.weg=true; if(!gs.f.farben){ puff(gs.x,gs.y,['#b07a3c','#fff'],5); return; } sfx('explosion'); for(let k=0;k<16;k++) partikel.push({x:gs.x,y:gs.y,vx:zufall(-120,120),vy:zufall(-120,80),l:zufall(.3,.6),c:wahl(gs.f.farben)}); }
  function sprechen(n){
    pause=true; sfx('npc');
    const opts=mische(n.o.map((t,i)=>({t,ok:i===0})));
    zeigeOverlay(`<h3>💬 ${esc(n.name)}</h3><p>„Alles Gute, Felix! Eine Frage noch, dann bekommst du dein Geschenk.“</p><p><b>${esc(n.frage)}</b></p>
      ${opts.map(o=>`<button class="antwort" data-ok="${o.ok}">${esc(o.t)}</button>`).join('')}<div id="npcfb"></div>`);
    document.querySelectorAll('.antwort').forEach(b=>b.onclick=()=>{
      document.querySelectorAll('.antwort').forEach(x=>{x.disabled=true;}); b.classList.add('richtig'); sfx('item'); n.fertig=true;
      const f=fehlende(); let lohn='eine große Portion Konfetti';
      if(f.length){ const idx=wahl(f); items.push({art:'token',idx,text:L.formel.tokens[idx],x:n.x+22,y:n.y+16,t:0}); lohn='einen <b>Buchstaben</b>. Heb ihn auf!'; }
      items.push({art:'herz',x:n.x-22,y:n.y+18,t:0});
      document.getElementById('npcfb').innerHTML=`<p style="margin-top:10px">✅ <b>${b.dataset.ok==='true'?'Richtig!':'Fast richtig. Heute zählt das trotzdem!'}</b> Du bekommst ${lohn}</p><p class="klein">${esc(n.e)}</p><button class="btn" id="npcok">Weiter</button>`;
      document.getElementById('npcok').onclick=()=>{ schliesseOverlay(); pause=false; konfetti(n.x,n.y,70); sfx('troete'); };
    });
  }
  function inventar(){
    if(ende) return;
    pause=true;
    const n=L.formel.tokens.length;
    zeigeOverlay(`<h3>🎒 Inventar</h3>
      <div class="inv"><div>❤️ Herzen: <b>${(SP.hp/2).toString().replace('.',',')} / ${SP.maxHp/2}</b></div>
      <div>${FERNKAMPF[SP.fern].icon} ${FERNKAMPF[SP.fern].name}</div>
      <div>⛑️ ${SP.ruestung?RUESTUNG[SP.ruestung].name:'keine Rüstung'}</div><div>👟 ${SP.schuhe?SCHUHE[SP.schuhe].name:'normale Füße'}</div>
      <div>🎉 Besiegt: <b>${SP.kills}</b></div>${SP.rundum?'<div>🌀 Rundumschlag</div>':''}${SP.wasser?'<div>🍹 Bowleläufer</div>':''}${SP.tier?`<div>${BEGLEITER[SP.tier].icon} ${BEGLEITER[SP.tier].name}</div>`:''}</div>
      <p style="margin:0 0 4px"><b>Waffe wechseln</b></p>
      <div class="waffenwahl">${['s','a','p'].map(a=>{ const w=waffeVon(a), A=WAFFENARTEN[a]; return `<button data-w="${a}" class="${SP.hand===a?'an':''}" ${w?'':'disabled'}>${waffenBild(a,SP[WFELD[a]])}<span><b>${w?w.name:A.name}</b><small>${w?`Schaden ${komma(w.schaden)} · ${w.reichweite<26?'kurz':w.reichweite<45?'mittel':'lang'}${SP.hand===a?' · in der Hand':''}`:'nicht eingepackt'}</small></span></button>`; }).join('')}</div>
      ${tastenHTML()}
      ${grafikWahl()}
      <p style="margin:0 0 4px"><b>Buchstaben (${SP.tokens.length}/${n})</b></p>
      <div class="slots">${L.formel.tokens.map((t,i)=>SP.tokens.some(q=>q.idx===i)?`<span class="slot voll">${t}</span>`:'<span class="slot">?</span>').join('')}</div>
      <div class="invfuss"><button class="btn" id="invzu">Weiterspielen</button><button class="btn zweit" id="invtitel">Zum Startbildschirm</button></div>`);
    document.querySelectorAll('.waffenwahl button').forEach(b=>b.onclick=()=>{ const o=document.getElementById('obox').scrollTop; waffeWechseln(b.dataset.w); inventar(); document.getElementById('obox').scrollTop=o; });
    document.getElementById('obox').classList.add('breit'); grafikKnoepfe();
    document.getElementById('invzu').onclick=()=>{ schliesseOverlay(); pause=false; };
    document.getElementById('invtitel').onclick=()=>{ if(confirm('Wirklich zum Startbildschirm? Die Party beginnt dann von vorn.')) titel(); };
  }

  /* --- Eingabe --- */
  const KEYMAP={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d'};
  document.onkeydown=e=>{
    if(document.getElementById('overlay').classList.contains('an')){ if(e.code==='Escape'&&!document.querySelector('.antwort:not(:disabled)')){ const b=document.getElementById('invzu')||document.getElementById('npcok'); if(b)b.click(); } return; }
    if(KEYMAP[e.code]){ keys[KEYMAP[e.code]]=true; e.preventDefault(); }
    if((e.code==='Space'||e.code==='KeyJ'||e.code==='KeyE')&&!e.repeat){ e.preventDefault(); angriff(); }
    if(e.code==='KeyI'||e.code==='Escape'){ e.preventDefault(); inventar(); }
    if((e.code==='KeyF'||e.code==='KeyK')&&!e.repeat){ e.preventDefault(); feuerball(); }
    if(e.code==='KeyR'&&!e.repeat){ e.preventDefault(); rundumschlag(); }
    if(e.code==='KeyQ'&&!e.repeat){ e.preventDefault(); waffeWechseln(); }
    if(e.code==='KeyM'&&!e.repeat){ e.preventDefault(); grosseKarte=!grosseKarte; }
  };
  document.onkeyup=e=>{ if(KEYMAP[e.code]) keys[KEYMAP[e.code]]=false; };
  const logisch=e=>{ const r=cv.getBoundingClientRect(); return {x:(e.clientX-r.left)/r.width*VW,y:(e.clientY-r.top)/r.height*VH}; };
  cv.addEventListener('pointerdown',e=>{ e.preventDefault(); const p=logisch(e); joy={ox:p.x,oy:p.y,x:p.x,y:p.y,id:e.pointerId}; cv.setPointerCapture&&cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove',e=>{ if(joy&&e.pointerId===joy.id){ const p=logisch(e); joy.x=p.x; joy.y=p.y; } });
  const joyEnde=e=>{ if(joy&&e.pointerId===joy.id){ const kurz=Math.hypot(joy.x-joy.ox,joy.y-joy.oy)<6; joy=null; if(kurz) angriffTap(); } };
  const angriffTap=()=>{}; // Tippen ohne Ziehen: nichts
  cv.addEventListener('pointerup',joyEnde); cv.addEventListener('pointercancel',joyEnde);
  const kA=document.getElementById('kAngriff'), kI=document.getElementById('kInv');
  kA.addEventListener('pointerdown',e=>{e.preventDefault(); kA.classList.add('an'); angriff();});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>kA.addEventListener(ev,()=>kA.classList.remove('an')));
  kI.addEventListener('click',()=>inventar());
  const kF=document.getElementById('kFeuer'), kK=document.getElementById('kKarte');
  kF.addEventListener('pointerdown',e=>{e.preventDefault(); kF.classList.add('an'); feuerball();});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>kF.addEventListener(ev,()=>kF.classList.remove('an')));
  kK.addEventListener('click',()=>{ grosseKarte=!grosseKarte; });
  const kR=document.getElementById('kRundum');
  if(kR){ kR.addEventListener('pointerdown',e=>{e.preventDefault(); kR.classList.add('an'); rundumschlag();}); ['pointerup','pointerleave','pointercancel'].forEach(ev=>kR.addEventListener(ev,()=>kR.classList.remove('an'))); }

  /* --- Update --- */
  function update(dt){
    zeit+=dt;
    // Bewegung
    let mx=(keys.r?1:0)-(keys.l?1:0), my=(keys.d?1:0)-(keys.u?1:0);
    if(joy){ const dx=joy.x-joy.ox, dy=joy.y-joy.oy, d=Math.hypot(dx,dy); if(d>8){ mx=dx/d; my=dy/d; } }
    const ml=Math.hypot(mx,my);
    if(ml>0){ mx/=ml; my/=ml; pl.anim+=dt; if(pl.schlag<=0){ if(Math.abs(mx)>Math.abs(my)) pl.dir={x:Math.sign(mx),y:0}; else pl.dir={x:0,y:Math.sign(my)}; } }
    const tempo=(pl.schlag>0?60:118)*(1+SCHUHE[SP.schuhe].tempo);
    if(ml>0&&!pl.knock){ pl.schrittT-=dt; if(pl.schrittT<=0){ pl.schrittT=SP.schuhe?0.14:0.2; partikel.push({x:pl.x+zufall(-4,4),y:pl.y+11,vx:-mx*20+zufall(-10,10),vy:zufall(-20,-5),l:.35,c:SP.schuhe===2?'#bff5ec':'rgba(255,255,255,.7)'}); if(SP.schuhe===2) partikel.push({x:pl.x,y:pl.y+8,vx:zufall(-20,20),vy:-30,l:.4,c:'#8ff0e2'}); } }
    if(pl.knock){ bewege(pl,pl.knock.x*dt,pl.knock.y*dt); pl.knock.t-=dt; if(pl.knock.t<=0)pl.knock=null; }
    else bewege(pl,mx*tempo*dt,my*tempo*dt);
    pl.schlag-=dt; pl.cool-=dt; pl.feuerCool-=dt; pl.inv-=dt; pl.rund-=dt; pl.rundCool-=dt; if(kR) kR.classList.toggle('laedt',pl.rundCool>0); kF.classList.toggle('laedt',pl.feuerCool>0);
    pl.nass=SP.wasser&&feldArt(Math.floor(pl.x/T),Math.floor((pl.y+8)/T))===2; if(pl.autsch>0)pl.autsch-=dt;
    aufdecken();
    // Feuerbälle
    for(const gs of geschosse){
      const sx_=gs.vx*dt, sy_=gs.vy*dt; gs.x+=sx_; gs.y+=sy_; gs.rest-=Math.hypot(sx_,sy_); gs.t+=dt;
      if(gs.f.farben) partikel.push({x:gs.x+zufall(-3,3),y:gs.y+zufall(-3,3),vx:-gs.vx*.1+zufall(-15,15),vy:-gs.vy*.1+zufall(-25,5),l:.3,c:wahl(gs.f.farben)});
      if(feldArt(Math.floor(gs.x/T),Math.floor(gs.y/T))===1||gs.rest<=0){ explodiere(gs); continue; }
      for(const g of gegner){ if(!g.tot&&Math.abs(g.x-gs.x)<g.hw+7&&Math.abs(g.y-gs.y)<g.hh+7){ explodiere(gs); gegnerTreffen(g,gs.f.schaden,Math.sign(gs.vx)*220,Math.sign(gs.vy)*220); break; } }
    }
    geschosse=geschosse.filter(g=>!g.weg); gegner=gegner.filter(g=>!g.tot);
    if(neueGegner.length){ gegner.push(...neueGegner); neueGegner=[]; }
    // Schüsse der Monster
    for(const s of feindSchuesse){ s.x+=s.vx*dt; s.y+=s.vy*dt; s.l-=dt; if(s.l<=0||feldArt(Math.floor(s.x/T),Math.floor(s.y/T))===1) s.weg=true;
      else if(Math.abs(s.x-pl.x)<pl.hw+4&&Math.abs(s.y-pl.y)<pl.hh+4){ s.weg=true; spielerTreffer(1,s.x-s.vx,s.y-s.vy); } }
    feindSchuesse=feindSchuesse.filter(s=>!s.weg);
    // Stimmungs-Partikel
    for(const a of ambient){ a.p+=dt; a.l-=dt; const art=L.farben.hind;
      if(art==='party'){ a.y+=16*a.s*dt; a.x+=Math.sin(a.p*1.4)*16*dt; }
      else if(art==='basalt'){ a.y-=22*a.s*dt; a.x+=Math.sin(a.p*2)*10*dt; }
      else if(art==='kaktus'){ a.x+=50*a.s*dt; a.y+=Math.sin(a.p)*6*dt; }
      else if(art==='saeule'){ a.x+=12*a.s*dt; }
      else if(art==='schilf'){ a.x+=8*a.s*dt; }
      else { a.x+=Math.cos(a.p*1.3)*18*dt; a.y+=Math.sin(a.p*1.7)*14*dt; }
      if(a.l<=0||a.x<-50||a.x>VW+50||a.y<HUDH-20||a.y>VH+20) Object.assign(a,neuesAmbient(false));
    }
    // Gegner erzeugen, solange Bausteine fehlen
    spawnT-=dt;
    if(spawnT<=0){ spawnT=1.6; if(fehlende().length&&gegner.length<L.maxGegner) spawneGegner(); }
    // Gegner
    for(const g of gegner){
      g.t+=dt; g.inv-=dt;
      if(g.knock){ bewege(g,g.knock.x*dt,g.knock.y*dt); g.knock.t-=dt; if(g.knock.t<=0)g.knock=null; continue; }
      const dx=pl.x-g.x, dy=pl.y-g.y, d=Math.hypot(dx,dy);
      if(d<190&&!bekannt.has(g.typ)){ bekannt.add(g.typ); texte.push({x:g.x,y:g.y-30,text:g.g.name,farbe:'#ffe066',t:2.4}); }
      let vx,vy;
      if(d<210){ vx=dx/d; vy=dy/d; }
      else { g.wander.t-=dt; if(g.wander.t<=0){ const a=zufall(0,Math.PI*2), steh=Math.random()<.3; g.wander={x:steh?0:Math.cos(a),y:steh?0:Math.sin(a),t:zufall(.8,2)}; } vx=g.wander.x; vy=g.wander.y; }
      let v=L.tempo*g.g.tempo;
      if(g.g.art==='hopsen') v*=Math.sin(g.t*7)>0?1.7:0.15;
      if(g.g.art==='flattern'){ vx+=Math.cos(g.t*9)*0.6*-vy; vy+=Math.cos(g.t*9)*0.6*vx; }
      if(g.g.art==='seitwaerts'){ vy*=0.45; vx*=1.25; }
      if(g.g.art==='schweben') v*=0.9;
      const A=g.g.art; g.cd-=dt;
      if(A==='wurm'){ const s=Math.sin(g.t*5)*.8, ox=vx; vx-=vy*s; vy+=ox*s; g.spur.unshift({x:g.x,y:g.y}); if(g.spur.length>26) g.spur.pop(); }
      else if(A==='spinne') v*=Math.sin(g.t*3.2)>.1?2:0;
      else if(A==='springen'){ const p=g.t%1.5; if(p<.95){ v=0; g.sprung=0; g.ziel=null; } else { if(!g.ziel) g.ziel={x:vx,y:vy}; vx=g.ziel.x; vy=g.ziel.y; v*=3.1; g.sprung=Math.sin((p-.95)/.55*Math.PI); } }
      else if(A==='sturm'){ // kurz zittern, dann in gerader Linie losrollen
        if(g.rollt>0){ g.rollt-=dt; vx=g.ziel.x; vy=g.ziel.y; v=L.tempo*3.6; if(g.rollt<=0) g.cd=1.7; }
        else if(g.lauert>0){ g.lauert-=dt; v=0; if(g.lauert<=0){ g.rollt=.6; g.ziel={x:dx/d,y:dy/d}; } }
        else if(d<180&&g.cd<=0) g.lauert=.6; }
      else if(A==='kreisen'||A==='wolke'){ if(d<230){ const a=(d-(A==='wolke'?125:70+Math.sin(g.t*1.3)*60))/60; vx=-dy/d*g.dreh+dx/d*a; vy=dx/d*g.dreh+dy/d*a; const l=Math.hypot(vx,vy)||1; vx/=l; vy/=l; } }
      else if(A==='skorpion'){ if(d<130){ const ox=vx; vx=-dy/d*g.dreh; vy=dx/d*g.dreh; } }
      else if(A==='flackern') g.sicht=.25+.75*Math.max(0,Math.min(1,.5+1.4*Math.sin(g.t*2.2)));
      if(g.g.schuss&&d<g.g.schuss.weit&&g.cd<=0){ g.cd=g.g.schuss.pause; feindSchuesse.push({x:g.x,y:g.y-4,vx:dx/d*125,vy:dy/d*125,l:2.2,farbe:g.g.schuss.farbe}); sfx('spucken'); }
      g.stoss=false; bewege(g,vx*v*dt,vy*v*dt);
      if(g.stoss){ if(d>=210) g.wander.t=0; g.dreh*=-1; if(g.rollt>0){ g.rollt=0; g.cd=1.7; } }
      if(Math.abs(pl.x-g.x)<pl.hw+g.hw-2&&Math.abs(pl.y-g.y)<pl.hh+g.hh-2) spielerTreffer(g.g.schaden,g.x,g.y);
    }
    if(tier) tierUpdate(dt);
    // Items
    for(const it of items){ it.t+=dt; if(Math.hypot(it.x-pl.x,it.y-pl.y)<20){ it.weg=true; aufheben(it); } }
    items=items.filter(it=>!it.weg&&(it.art==='token'||it.t<25));
    // Portal
    if(Math.hypot(portal.x-pl.x,portal.y-pl.y)<24){
      if(alleDa()){ ende=true; sfx('portal'); puff(portal.x,portal.y,['#b48cff','#fff'],30); konfetti(portal.x,portal.y,120); setTimeout(()=>{ if(aktiv) tanzsequenz(); },900); }
      else if(portalHinweisT<=0){ sfx('gesperrt'); toast(`🔒 Hinter dem Portal wird noch dekoriert. Es fehlen ${L.formel.tokens.length-SP.tokens.length} Buchstaben.`,3); portalHinweisT=3.5; }
    }
    portalHinweisT-=dt;
    partyUpdate(dt);
    // Effekte
    for(const p of partikel){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=200*dt; p.l-=dt; } partikel=partikel.filter(p=>p.l>0);
    for(const t of texte){ t.y-=24*dt; t.t-=dt; } texte=texte.filter(t=>t.t>0);
    if(meldung){ meldung.d-=dt; if(meldung.d<=0) meldung=null; }
  }

  /* --- Zeichnen --- */
  const F=L.farben;
  function kachel(tx,ty,sx,sy){
    const i=ty*M.W+tx, v=M.t[i], var_=M.varianten[i];
    c.fillStyle=(tx+ty)%2?F.boden:F.boden2; c.fillRect(sx,sy,T,T);
    // feine Bodenstruktur
    c.fillStyle='rgba(255,255,255,.07)'; c.fillRect(sx+((var_*7+tx*3)%24)+2,sy+((var_*5+ty*7)%24)+3,3,2);
    c.fillStyle='rgba(0,0,0,.06)'; c.fillRect(sx+((var_*11+ty*5)%22)+4,sy+((var_*3+tx*9)%22)+5,2,3);
    c.strokeStyle=F.raster; c.lineWidth=1; c.strokeRect(sx+.5,sy+.5,T,T);
    if(v===0){
      const d=M.deko[i];
      if(d){ deko(sx,sy,d,var_); }
      // Uferkante an Flüssigkeiten
      if(M.t[i-M.W]===2){ c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(sx,sy,T,2); }
      // Schatten von Hindernissen darüber/links
      if(M.t[i-M.W]===1){ c.fillStyle='rgba(0,0,0,.16)'; c.fillRect(sx,sy,T,6); }
      if(M.t[i-1]===1){ c.fillStyle='rgba(0,0,0,.10)'; c.fillRect(sx,sy,5,T); }
      return;
    }
    if(v===2){ fluessig(sx,sy,tx,ty); return; }
    c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(sx+17,sy+28,13,4,0,0,Math.PI*2); c.fill();
    hindernis(sx,sy,var_);
  }
  function deko(sx,sy,d,v){
    const art=F.hind; if(art==='party'){ bild('d_party',(d-1)*2+v%2,sx+16,sy+22); return; }
    if(art==='baum'||art==='tanne'){ c.fillStyle=['#ffe066','#ff8fab','#ffffff'][d-1]; c.fillRect(sx+8+v*3,sy+12,4,4); c.fillRect(sx+20,sy+20-v*2,4,4); c.fillStyle='#3e8e2a'; c.fillRect(sx+9+v*3,sy+16,2,4); }
    else if(art==='kaktus'){ c.fillStyle='#d6bd70'; c.fillRect(sx+6+v*4,sy+18,6,3); c.fillRect(sx+20,sy+9,4,2); }
    else if(art==='kristall'){ c.fillStyle=['#b48cff','#6fd3ff','#ff8fd8'][d-1]; c.fillRect(sx+12+v*2,sy+14,4,8); c.fillRect(sx+14+v*2,sy+11,2,3); }
    else if(art==='schilf'){ c.fillStyle='#3d5a2f'; c.fillRect(sx+10+v*3,sy+10,2,12); c.fillRect(sx+16,sy+14,2,8); c.fillStyle='#8a6b3a'; c.fillRect(sx+9+v*3,sy+8,4,5); }
    else if(art==='basalt'){ c.fillStyle='rgba(255,120,40,.35)'; c.fillRect(sx+8+v*4,sy+14,6,2); c.fillRect(sx+18,sy+22,8,2); }
    else if(art==='saeule'){ c.fillStyle='#ffffff'; c.fillRect(sx+6+v*4,sy+16,10,4); c.fillRect(sx+9+v*4,sy+13,5,3); }
  }
  function hindernis(sx,sy,v){
    const art=F.hind; if(art==='party'){ if(!bild('h_party',v,sx+16,sy+27)){ c.fillStyle='#2f8a3a'; c.beginPath(); c.arc(sx+16,sy+14,13,0,Math.PI*2); c.fill(); } return; }
    if(art==='baum'||art==='tanne'){
      c.fillStyle='#6b4423'; c.fillRect(sx+13,sy+20,6,10);
      c.fillStyle=art==='tanne'?'#1f5a2a':'#2f8a3a';
      if(art==='tanne'){ c.beginPath(); c.moveTo(sx+16,sy+1); c.lineTo(sx+29,sy+24); c.lineTo(sx+3,sy+24); c.fill(); c.fillStyle='#2c7a3a'; c.beginPath(); c.moveTo(sx+16,sy+5); c.lineTo(sx+24,sy+17); c.lineTo(sx+8,sy+17); c.fill(); }
      else { c.beginPath(); c.arc(sx+16,sy+13,12,0,Math.PI*2); c.fill(); c.fillStyle='#3fae4c'; c.beginPath(); c.arc(sx+12,sy+10,5,0,Math.PI*2); c.fill(); }
    } else if(art==='kaktus'){
      if(v%2){ c.fillStyle='#a08a6a'; rundRect(c,sx+3,sy+8,26,20,7); c.fill(); c.fillStyle='#bba586'; rundRect(c,sx+7,sy+10,12,7,4); c.fill(); }
      else { c.fillStyle='#3f9a4a'; c.fillRect(sx+12,sy+4,8,26); c.fillRect(sx+5,sy+12,7,5); c.fillRect(sx+5,sy+8,4,8); c.fillRect(sx+20,sy+15,7,5); c.fillRect(sx+23,sy+10,4,9); c.fillStyle='#2f7a38'; c.fillRect(sx+15,sy+6,2,22); }
    } else if(art==='kristall'){
      c.fillStyle='#3a3448'; rundRect(c,sx+2,sy+10,28,20,6); c.fill();
      c.fillStyle=['#b48cff','#6fd3ff','#ff8fd8','#8ff0e2'][v]; c.beginPath(); c.moveTo(sx+10,sy+22); c.lineTo(sx+14,sy+3); c.lineTo(sx+19,sy+22); c.fill();
      c.globalAlpha=.6; c.beginPath(); c.moveTo(sx+18,sy+24); c.lineTo(sx+23,sy+10); c.lineTo(sx+27,sy+24); c.fill(); c.globalAlpha=1;
    } else if(art==='schilf'){
      c.fillStyle='#2f5a2a'; rundRect(c,sx+3,sy+20,26,10,4); c.fill();
      for(const [x,h,top] of [[6,18,1],[11,24,1],[16,20,0],[21,26,1],[26,16,0]]){ c.fillStyle=['#3f7a34','#4f9440'][x%2]; c.fillRect(sx+x,sy+30-h,3,h); if(top){ c.fillStyle='#7a4e2a'; rundRect(c,sx+x-1,sy+30-h-2,5,9,2); c.fill(); } }
    } else if(art==='basalt'){
      c.fillStyle='#2e2624'; rundRect(c,sx+2,sy+4,28,26,6); c.fill(); c.fillStyle='#463a37'; rundRect(c,sx+6,sy+7,12,9,3); c.fill();
      c.fillStyle='rgba(255,110,30,.6)'; c.fillRect(sx+16,sy+18,10,2);
    } else if(art==='saeule'){
      c.fillStyle='#c9d6ea'; c.fillRect(sx+7,sy+4,18,26); c.fillStyle='#ffffff'; c.fillRect(sx+4,sy+2,24,5); c.fillRect(sx+4,sy+26,24,5);
      c.fillStyle='#aebdd6'; c.fillRect(sx+11,sy+7,3,19); c.fillRect(sx+18,sy+7,3,19);
    }
  }
  function fluessig(sx,sy,tx,ty){
    const art=F.fluessig, w=Math.sin(zeit*2+tx*.7+ty*.5);
    const farben={wasser:['#f0527f','#ff8fb0'],tiefwasser:['#1f3a66','#2d5290'],sumpf:['#3f5a30','#506e3c'],lava:['#e8590c','#ffa94d'],himmel:['#a5d8ff','#d0ebff']}[art];
    c.fillStyle=farben[0]; c.fillRect(sx,sy,T,T);
    c.fillStyle=farben[1]; c.fillRect(sx+6+w*3,sy+10,10,3); c.fillRect(sx+16-w*3,sy+22,9,3);
    if((tx*7+ty*13+Math.floor(zeit*1.5))%17===0){ c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(sx+12,sy+14,3,3); }
    // Rand zum Ufer
    const i=ty*M.W+tx; if(M.t[i-M.W]===0){ c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(sx,sy,T,4); }
    if(art==='lava'&&Math.random()<.02) puff(sx+16,sy+10,['#ffa94d','#ffd43b'],2);
  }
  /* Ein Bild aus dem Atlas auf die normale Leinwand, x/y = Fußpunkt */
  function bild(name,i,x,y,o={}){ const b=GRAFIK.fertig, a=ATLAS.s[name]; if(!b||!a) return false; const q=a[((i|0)%a.length+a.length)%a.length], g=(o.gross||1)/1.5;
    c.save(); c.translate(x,y-(o.h||0)); if(o.flip) c.scale(-1,1); if(o.sicht) c.globalAlpha=o.sicht; c.drawImage(b,q[0],q[1],q[2],q[3],-q[4]*g,-q[5]*g,q[2]*g,q[3]*g); c.restore(); return true; }
  /* Welches Bild zeigt der Gegner gerade? */
  function gegnerBild(g){ const A=g.g.art; let n=g.typ, f=g.t*({golem:5,schweben:5,kreisen:9,laufen:12,skorpion:8}[A]||9), h=0;
    if(n==='ballon') n=['ballon','ballon_blau','ballon_gelb'][g.farbe]; if(A==='sturm'){ if(g.rollt>0){ n='partyhut_rollt'; f=g.t*22; } else if(g.lauert>0) n='partyhut_lauert'; }
    else if(A==='springen'&&g.sprung>.12){ n='pinata_sprung'; f=g.sprung>.55?1:0; h=g.sprung*15; } else if(A==='pflanze'&&g.cd<.4) n='kanone_auf'; return [n,f,h]; }
  function zeichneGegner(g,sx,sy){
    const bl=g.inv>0&&Math.floor(zeit*20)%2, [n,f,h]=gegnerBild(g), gr=g.gr/(g.g.art==='golem'?1.4:1);
    c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(sx,sy+11,11*g.gr,3.5*g.gr,0,0,Math.PI*2); c.fill();
    if(g.gold){ c.globalAlpha=.35+.2*Math.sin(zeit*6); c.fillStyle='#ffd23f'; c.beginPath(); c.arc(sx,sy-6,26,0,Math.PI*2); c.fill(); c.globalAlpha=1; }
    if(!bild(n,f,sx,sy+11,{h,gross:gr,flip:pl.x<g.x,sicht:bl?.5:0})){ c.fillStyle=g.g.farbe; c.beginPath(); c.arc(sx,sy,12*g.gr,0,Math.PI*2); c.fill(); }
    if(g.hp<g.maxhp){ c.fillStyle='#300'; c.fillRect(sx-12,sy-30*g.gr,24,3); c.fillStyle='#ff5f5f'; c.fillRect(sx-12,sy-30*g.gr,24*g.hp/g.maxhp,3); }
    if(g.lauert>0){ c.fillStyle='#e8394a'; c.font='bold 16px system-ui'; c.textAlign='center'; c.fillText('!',sx,sy-34); }
  }
  function augen(x1,y1,x2,y2){ for(const [x,y] of [[x1,y1],[x2,y2]]){ c.fillStyle='#fff'; c.fillRect(x-2,y-2,4,4); c.fillStyle='#111'; c.fillRect(x-1+(pl.x>0?0:0),y-1,2,3); } }
  function zeichneNPC(n,sx,sy){
    c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(sx,sy+12,11,4,0,0,Math.PI*2); c.fill();
    c.fillStyle=n.farbe; rundRect(c,sx-9,sy-4,18,16,5); c.fill();
    c.fillStyle='#ffd8b5'; c.beginPath(); c.arc(sx,sy-9,8,0,Math.PI*2); c.fill();
    c.fillStyle=n.farbe; c.beginPath(); c.moveTo(sx-10,sy-12); c.lineTo(sx,sy-24); c.lineTo(sx+10,sy-12); c.fill();
    c.fillStyle='#222'; c.fillRect(sx-4,sy-10,2,2); c.fillRect(sx+2,sy-10,2,2);
    if(!n.fertig){ const h=Math.sin(zeit*4)*2; c.fillStyle='#ffd23f'; rundRect(c,sx-6,sy-44+h,12,15,4); c.fill(); c.fillStyle='#1d2433'; c.font='bold 12px system-ui'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('!',sx,sy-36+h); }
    c.font='bold 9px system-ui'; c.fillStyle='#fff'; c.strokeStyle='rgba(0,0,0,.6)'; c.lineWidth=3; c.textAlign='center'; c.strokeText(n.name,sx,sy+22); c.fillText(n.name,sx,sy+22);
    if(!n.fertig&&Math.hypot(n.x-pl.x,n.y-pl.y)<46){ c.fillStyle='rgba(255,255,255,.95)'; rundRect(c,sx-72,sy-66,144,20,6); c.fill(); c.fillStyle='#a81f4a'; c.font='bold 10px system-ui'; c.fillText('Leertaste / ⚔️: Sprechen',sx,sy-56); }
  }
  function zeichneItem(it,sx,sy){
    const h=Math.sin(it.t*4)*3, blink=it.art!=='token'&&it.t>20&&Math.floor(it.t*8)%2;
    if(blink) return;
    c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(sx,sy+8,8,3,0,0,Math.PI*2); c.fill();
    if(it.art==='token'){
      c.font='bold 11px Consolas,monospace'; const w=Math.max(26,c.measureText(it.text).width+12);
      c.fillStyle='rgba(180,140,255,.35)'; c.beginPath(); c.arc(sx,sy-4+h,16+Math.sin(zeit*5)*2,0,Math.PI*2); c.fill();
      c.fillStyle='#f4eeff'; rundRect(c,sx-w/2,sy-13+h,w,18,5); c.fill(); c.strokeStyle='#8a5cf0'; c.lineWidth=2; c.stroke();
      c.fillStyle='#3a2370'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(it.text,sx,sy-4+h);
    } else if(it.art==='coin'){ c.fillStyle='#d4a400'; c.beginPath(); c.ellipse(sx,sy-2+h,6*Math.abs(Math.cos(it.t*3))+1,7,0,0,Math.PI*2); c.fill(); c.fillStyle='#ffd23f'; c.beginPath(); c.ellipse(sx,sy-2+h,4*Math.abs(Math.cos(it.t*3))+.5,5,0,0,Math.PI*2); c.fill(); if(it.wert>1){ c.fillStyle='#fff'; c.font='bold 8px system-ui'; c.fillText('5',sx+8,sy-10+h);} }
    else if(it.art==='herz') herzZeichnen(c,sx-7,sy-9+h,1);
    else if(it.art==='leben'){ c.drawImage(SPRITES.froh,sx-11,sy-14+h,22,26); c.fillStyle='#7dff9a'; c.font='bold 10px system-ui'; c.textAlign='center'; c.fillText('+1',sx,sy-18+h); }
    else if(it.art==='ruestung'){ const R_=RUESTUNG[Math.min(3,SP.ruestung+1)]; c.fillStyle=R_.farbe; c.beginPath(); c.arc(sx,sy-2+h,9,Math.PI,0); c.fill(); c.fillRect(sx-11,sy-3+h,22,4); c.fillStyle=R_.hell; c.fillRect(sx-5,sy-9+h,3,5); c.fillStyle='rgba(0,0,0,.35)'; c.fillRect(sx-1,sy-5+h,2,6); c.strokeStyle='rgba(255,255,255,'+(.5+.5*Math.sin(zeit*6))+')'; c.lineWidth=2; c.beginPath(); c.arc(sx,sy-3+h,15,0,Math.PI*2); c.stroke(); }
    else if(it.art==='schuhe'){ const S_=SCHUHE[Math.min(2,SP.schuhe+1)]; c.fillStyle=S_.farbe; rundRect(c,sx-9,sy-8+h,8,10,2); c.fill(); rundRect(c,sx-9,sy-1+h,13,5,2); c.fill(); c.fillStyle='#fff'; c.fillRect(sx-9,sy+3+h,13,2); if(SP.schuhe+1===2){ c.fillStyle='#fff'; c.beginPath(); c.moveTo(sx-9,sy-6+h); c.lineTo(sx-17,sy-11+h); c.lineTo(sx-14,sy-3+h); c.fill(); } c.strokeStyle='rgba(255,255,255,'+(.5+.5*Math.sin(zeit*6))+')'; c.lineWidth=2; c.beginPath(); c.arc(sx-2,sy-3+h,15,0,Math.PI*2); c.stroke(); }
    else if(it.art==='waffe'){ const st=WAFFENARTEN[it.typ].stufen[Math.min(3,SP[WFELD[it.typ]]+1)]; c.save(); c.translate(sx-8,sy+5+h); c.rotate(-Math.PI/4); c.scale(.62,.62); waffeZeichnen(c,it.typ,st.farbe,24); c.restore(); c.strokeStyle='rgba(255,255,255,'+(.5+.5*Math.sin(zeit*6))+')'; c.lineWidth=2; c.beginPath(); c.arc(sx,sy-3+h,16,0,Math.PI*2); c.stroke(); }
  }
  function zeichnePortal(sx,sy){
    const offen=alleDa();
    c.fillStyle='#6b6f80'; rundRect(c,sx-22,sy-26,44,48,10); c.fill(); c.fillStyle='#4b4f60'; rundRect(c,sx-16,sy-20,32,40,8); c.fill();
    if(offen){
      for(let k=0;k<3;k++){ c.strokeStyle=['#b48cff','#8ff0e2','#ffffff'][k]; c.lineWidth=3; c.beginPath(); c.arc(sx,sy,6+k*5+Math.sin(zeit*4+k)*2,zeit*3+k,zeit*3+k+4); c.stroke(); }
      c.fillStyle='#fff'; c.font='bold 10px system-ui'; c.textAlign='center'; c.fillText('PARTY',sx,sy-32);
    } else { c.fillStyle='#ffd23f'; c.font='bold 16px system-ui'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('🔒',sx,sy); }
  }
  function zeichneSpieler(sx,sy){
    const blink=pl.inv>0&&Math.floor(zeit*12)%2===0;
    c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(sx,sy+11,11,4,0,0,Math.PI*2); c.fill();
    // Wellenringe beim Laufen über Wasser
    if(pl.nass){ c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=1.5; for(let k=0;k<2;k++){ const r=(zeit*1.4+k*.5)%1; c.globalAlpha=1-r; c.beginPath(); c.ellipse(sx,sy+13,10+r*14,4+r*5,0,0,Math.PI*2); c.stroke(); } c.globalAlpha=1; }
    // Waffe in Bewegung
    const w=aktWaffe();
    if(pl.rund>0){ // Rundumschlag: eine volle Drehung
      const f=1-pl.rund/.42, a=Math.atan2(pl.dir.y,pl.dir.x)+f*Math.PI*2, r=w.reichweite+22;
      c.save(); c.translate(sx,sy); const gr=c.createRadialGradient(0,0,10,0,0,r); gr.addColorStop(0,'rgba(143,240,226,0)'); gr.addColorStop(1,'rgba(143,240,226,.55)'); c.fillStyle=gr;
      c.beginPath(); c.moveTo(0,0); c.arc(0,0,r,a-Math.min(f*Math.PI*2,4.4),a); c.fill(); c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=2; c.beginPath(); c.arc(0,0,r-2,a-Math.min(f*Math.PI*2,2.6),a); c.stroke();
      c.rotate(a); c.translate(6,0); waffeZeichnen(c,w.art,w.farbe,w.reichweite); c.restore();
    } else if(pl.schlag>0){
      const fort=1-pl.schlag/.22, basis=Math.atan2(pl.dir.y,pl.dir.x);
      c.save(); c.translate(sx,sy);
      if(w.art==='p'){ c.rotate(basis); const st=Math.sin(fort*Math.PI)*18-14; c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(14,-4,w.reichweite+st-4,8); c.translate(st+6,0); waffeZeichnen(c,'p',w.farbe,w.reichweite-14); }
      else { const weit=w.art==='a'?1.6:1.2; c.rotate(basis-weit+fort*weit*2); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.arc(0,0,w.reichweite+(w.art==='a'?14:8),-(w.art==='a'?.9:.6),0.2); c.lineTo(0,0); c.fill(); waffeZeichnen(c,w.art,w.farbe,w.reichweite); }
      c.restore();
    }
    if(!blink){
      let pose=pl.autsch>0?'autsch':(pl.dir.y<0?'hinten':((Math.hypot((keys.r?1:0)-(keys.l?1:0),(keys.d?1:0)-(keys.u?1:0))>0||joy)?(Math.floor(pl.anim*8)%2?'lauf1':'lauf2'):'steh'));
      if(pose==='hinten'&&(keys.l||keys.r||keys.u||keys.d||joy)&&Math.floor(pl.anim*8)%2) pose='hinten';
      if(pl.rund>0) pose=['steh','lauf1','hinten','lauf2'][Math.floor((1-pl.rund/.42)*8)%4];
      c.save(); if(pl.dir.x<0){ c.translate(sx,0); c.scale(-1,1); c.translate(-sx,0); }
      c.drawImage(SPRITES[pose],sx-18,sy-26,36,42);
      // Krone
      c.fillStyle='#ffd23f'; c.beginPath(); c.moveTo(sx-9,sy-17); c.lineTo(sx-11,sy-28); c.lineTo(sx-5,sy-23); c.lineTo(sx,sy-31); c.lineTo(sx+5,sy-23); c.lineTo(sx+11,sy-28); c.lineTo(sx+9,sy-17); c.closePath(); c.fill(); c.strokeStyle='#8a5a00'; c.lineWidth=1; c.stroke(); c.fillStyle='#ff4d8d'; c.fillRect(sx-1.5,sy-22,3,3);
      // Schuhe
      if(SP.schuhe){ const S_=SCHUHE[SP.schuhe], lauf=pose==='lauf1'?1:(pose==='lauf2'?-1:0);
        c.fillStyle=S_.farbe; c.fillRect(sx-11,sy+11-(lauf>0?0:1),9,5); c.fillRect(sx+3,sy+11-(lauf<0?0:1),9,5); c.fillStyle='#fff'; c.fillRect(sx-11,sy+15,9,1); c.fillRect(sx+3,sy+15,9,1);
        if(SP.schuhe===2){ const f=Math.sin(zeit*20)*2; c.fillStyle='#fff'; c.beginPath(); c.moveTo(sx-11,sy+12); c.lineTo(sx-17,sy+8+f); c.lineTo(sx-14,sy+14); c.fill(); c.beginPath(); c.moveTo(sx+12,sy+12); c.lineTo(sx+18,sy+8-f); c.lineTo(sx+15,sy+14); c.fill(); } }
      // Rüstung
      if(SP.ruestung){ const R_=RUESTUNG[SP.ruestung];
        if(SP.ruestung===3){ c.fillStyle=R_.farbe; rundRect(c,sx-9,sy+1,18,9,4); c.fill(); c.fillStyle=R_.hell; c.fillRect(sx-6,sy+2,4,2); c.fillStyle='#b23a2e'; c.fillRect(sx-1,sy+1,2,9); }
        c.fillStyle=R_.farbe; c.beginPath(); c.arc(sx-1,sy-7,13.5,Math.PI*1.02,Math.PI*1.98); c.lineTo(sx+13,sy-5); c.lineTo(sx-15,sy-5); c.closePath(); c.fill();
        c.fillStyle=R_.hell; c.fillRect(sx-9,sy-17,4,5);
        c.fillStyle='rgba(0,0,0,.25)'; c.fillRect(sx-15,sy-7,28,2);
        if(SP.ruestung>=2&&pose!=='hinten'){ c.fillStyle=R_.farbe; c.fillRect(sx-2,sy-6,3,6); }
        if(SP.ruestung===3){ c.fillStyle='#e8394a'; c.beginPath(); c.moveTo(sx-1,sy-20); c.quadraticCurveTo(sx+10,sy-30,sx+14,sy-20); c.quadraticCurveTo(sx+6,sy-24,sx-1,sy-18); c.fill(); }
      }
      c.restore();
    }
    if(pl.schlag<=0&&pl.rund<=0&&!blink){ // Waffe an der Seite
      c.save(); c.translate(sx+(pl.dir.x<0?-15:15),sy+9); c.rotate(-Math.PI/2); c.scale(.55,.55); waffeZeichnen(c,w.art,w.farbe,w.art==='p'?46:28); c.restore();
    }
  }
  function zeichneAmbient(){
    const art=L.farben.hind;
    for(const a of ambient){
      const alpha=Math.min(1,a.l)*0.9; c.globalAlpha=alpha; if(art==='party'){ c.fillStyle=PF[Math.floor(a.s*20)%7]; c.fillRect(a.x,a.y,4*Math.abs(Math.cos(a.p*3))+1,3); continue; }
      if(art==='baum'){ const f=Math.abs(Math.sin(a.p*12)); c.fillStyle=['#ffd23f','#ff8fab','#ffffff','#8fd3ff'][Math.floor(a.s*3)%4]; c.fillRect(a.x-3*f-1,a.y-2,3*f+1,3); c.fillRect(a.x+1,a.y-2,3*f+1,3); c.fillStyle='#333'; c.fillRect(a.x,a.y-2,1,4); }
      else if(art==='tanne'){ const g=0.5+0.5*Math.sin(a.p*4); c.globalAlpha=alpha*g; c.fillStyle='#fff7a8'; c.beginPath(); c.arc(a.x,a.y,2.5,0,Math.PI*2); c.fill(); c.globalAlpha=alpha*g*.3; c.beginPath(); c.arc(a.x,a.y,7,0,Math.PI*2); c.fill(); }
      else if(art==='kaktus'){ c.fillStyle='rgba(255,245,210,.6)'; c.fillRect(a.x,a.y,10*a.s,1.5); }
      else if(art==='kristall'){ const g=Math.max(0,Math.sin(a.p*3)); c.globalAlpha=alpha*g; c.fillStyle=['#b48cff','#6fd3ff','#ff8fd8'][Math.floor(a.s*3)%3]; c.fillRect(a.x-1,a.y-4,2,8); c.fillRect(a.x-4,a.y-1,8,2); }
      else if(art==='schilf'){ c.globalAlpha=alpha*.18; c.fillStyle='#e8f0e0'; c.beginPath(); c.ellipse(a.x,a.y,40*a.s,10*a.s,0,0,Math.PI*2); c.fill(); }
      else if(art==='basalt'){ c.fillStyle=Math.sin(a.p*8)>0?'#ffd43b':'#ff922b'; c.fillRect(a.x,a.y,2.5,2.5); }
      else if(art==='saeule'){ c.globalAlpha=alpha*.5; c.fillStyle='#ffffff'; c.beginPath(); c.ellipse(a.x,a.y,16*a.s,6*a.s,0,0,Math.PI*2); c.ellipse(a.x+8*a.s,a.y-4,10*a.s,6*a.s,0,0,Math.PI*2); c.fill(); }
    }
    c.globalAlpha=1;
  }
  function zeichneKarte(gross){
    const s=gross?Math.min((VW-40)/M.W,(VH-HUDH-40)/M.H):2, w=M.W*s, h=M.H*s;
    const x0=gross?(VW-w)/2:VW-w-8, y0=gross?HUDH+(VH-HUDH-h)/2:HUDH+6;
    c.fillStyle=gross?'rgba(10,16,28,.92)':'rgba(10,16,28,.7)'; rundRect(c,x0-4,y0-4,w+8,h+8,6); c.fill();
    c.imageSmoothingEnabled=false; c.drawImage(kartenCv,x0,y0,w,h);
    const punkt=(x,y,farbe,r)=>{ c.fillStyle=farbe; c.fillRect(x0+x/T*s-r/2,y0+y/T*s-r/2,r,r); };
    const pr=gross?Math.max(4,s*1.1):3;
    for(const g of gegner) if(istErkundet(g.x,g.y)) punkt(g.x,g.y,'#ff4d4d',pr);
    for(const n of npcs) if(istErkundet(n.x,n.y)) punkt(n.x,n.y,n.fertig?'#9aa7b8':'#ffd23f',pr+1);
    if(istErkundet(portal.x,portal.y)||alleDa()) punkt(portal.x,portal.y,alleDa()?(Math.floor(zeit*4)%2?'#b48cff':'#ffffff'):'#8a8fa0',pr+2);
    if(Math.floor(zeit*5)%2) punkt(pl.x,pl.y,'#ffffff',pr+1); else punkt(pl.x,pl.y,'#22b8a8',pr+1);
    c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=1; c.strokeRect(x0-.5,y0-.5,w+1,h+1);
    if(gross){
      c.fillStyle='#fff'; c.font='bold 14px system-ui'; c.textAlign='center'; c.textBaseline='middle';
      c.fillText('🗺️ '+L.name+'  ·  erkundet: '+Math.round(erkundet.reduce((a,b)=>a+b,0)/M.frei.length*100)+' %',VW/2,y0-14);
      c.font='11px system-ui'; c.fillStyle='#cfd8e6'; c.fillText('⚪ du   🔴 Gegner   🟡 Gäste   🟣 Portal   ·   M / 🗺️ schließt die Karte',VW/2,y0+h+14);
    }
  }
  function zeichneHUD(){ const schmalHud=VW<500;
    c.fillStyle='rgba(15,22,36,.82)'; c.fillRect(0,0,VW,HUDH);
    for(let i=0;i<SP.maxHp/2;i++){ const f=Math.max(0,Math.min(1,(SP.hp-i*2)/2)); herzZeichnen(c,8+i*17,8,f); }
    let x=12+SP.maxHp/2*17+4; const hat=new Set(SP.tokens.map(t=>t.idx)), ka=schmalHud?17:21;
    c.textBaseline='middle'; c.textAlign='center';
    L.formel.tokens.forEach((t,i)=>{ const da=hat.has(i); c.fillStyle=da?PF[i]:'rgba(255,255,255,.12)'; rundRect(c,x,5,ka-2,20,4); c.fill(); if(da){ c.fillStyle=i===1||i===3?'#1d2433':'#fff'; c.font='bold 14px system-ui'; c.fillText(t,x+ka/2-1,16); } else { c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=1; c.stroke(); } x+=ka; }); x+=8;
    c.font='bold 13px system-ui'; c.textAlign='left';
    // Feuerball-Ladeanzeige
    const lade=(icon,farbe,fb)=>{ c.fillStyle=farbe; c.beginPath(); c.moveTo(x+8,15); c.arc(x+8,15,9,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-fb)); c.fill(); c.fillStyle=fb>0?'#555':'#fff'; c.font='10px system-ui'; c.textAlign='center'; c.fillText(icon,x+8,16); c.textAlign='left'; x+=24; };
    lade(FERNKAMPF[SP.fern].icon,'#ff9f1c',Math.max(0,pl.feuerCool)/FERNKAMPF[SP.fern].cool); if(SP.rundum) lade('🌀','#8ff0e2',Math.max(0,pl.rundCool)/RUNDUM_COOL);
    c.textAlign='right'; c.fillStyle='#9fb0c8'; c.font='bold 11px system-ui'; for(const n of ['🎂 Felix wird 30 · '+L.name,'🎂 Felix wird 30','🎂 30']) if(x+c.measureText(n).width+14<VW){ c.fillText(n,VW-8,15); break; }
  }

  let kamX=0, kamY=0;
  /* --- Grafikstufen Mittel und Hoch: Welt zeichnet der Maler (WebGL), darüber liegen Schrift und Anzeigen --- */
  let maler=null, malerLeinwand=null, langsam=0, bilderZahl=0;
  function malerWeg(){ if(maler){ maler.weg(); maler=null; } if(malerLeinwand){ malerLeinwand.remove(); malerLeinwand=null; } cv.width=VW; cv.height=VH; cv.classList.remove('oben'); c.imageSmoothingEnabled=false; }
  async function grafikAnwenden(){
    if(!GRAFIK.stufe){ malerWeg(); return; } if(maler) return;
    const g=document.createElement('canvas'); g.id='gl'; g.className='gl'; malerLeinwand=g;
    try{ const m=await malerBauen(g,VW,VH,L.farben.hind,L.farben.fluessig,M); if(!aktiv||malerLeinwand!==g||!GRAFIK.stufe){ m.weg(); return; }
      const breit=cv.getBoundingClientRect().width*(window.devicePixelRatio||1), k=Math.max(1,Math.min(2,Math.round(breit/m.W))); g.width=m.W*k; g.height=m.H*k; document.getElementById('buehne').prepend(g); maler=m; cv.width=VW*2; cv.height=VH*2; cv.classList.add('oben'); bilderZahl=0; langsam=0; }
    catch(e){ console.warn('Grafik:',e.message); if(aktiv){ malerWeg(); GRAFIK.stufe=0; GRAFIK.kaputt=true; toast('Dieses Gerät kann die bessere Grafik nicht anzeigen. Es geht mit „Niedrig“ weiter.',4); } }
  }
  const LICHT={kristall:[[.7,.45,1],[.35,.7,1],[1,.45,.8],[.4,1,.9]]};
  const jitter=(i,k)=>((i*(k?7919:104729)+13)%11)-5;
  function zeichneMaler(){
    const m=maler, Q=L.farben.hind, st=STIMMUNG[Q]; m.neu(kamX,kamY,zeit,GRAFIK.stufe); m.held(pl.x,pl.y+11);
    const z=[], x0=Math.floor(kamX/T)-2, y0=Math.floor(kamY/T)-1, x1=x0+Math.ceil(VW/T)+4, y1=y0+Math.ceil(VH/T)+4;
    for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){ if(tx<0||ty<0||tx>=M.W||ty>=M.H) continue; const i=ty*M.W+tx, v=M.t[i], a=M.varianten[i], x=(tx+.5)*T, y=(ty+.5)*T;
      if(v===1){ const X=x+jitter(i,0)*.5, Y=y+9+jitter(i,1)*.35; z.push([Y,()=>m.sprite('h_'+Q,a,X,Y,{sicht:-1,flip:i%2===0&&Q!=='saeule'})]);
        if(Q==='party'){ if(a===0) for(const [u,f] of [[-14,[1,.45,.7]],[14,[.4,.75,1]]]) m.licht(X+u,Y+8,30,64,f,.8); else if(a===3) m.licht(X,Y+6,26,70,[1,.75,.35],.8); }
        else if(Q==='kristall') m.licht(X,Y,26,95,LICHT.kristall[a],1.25); else if(Q==='basalt'&&a%2===0) m.licht(X,Y,20,70,[1,.45,.12],.6); else if(Q==='tanne'&&a===2) m.licht(X,Y,8,62,[.3,.9,1],.7); else if(Q==='saeule'&&a===3) m.licht(X,Y,40,85,[1,.85,.5],.55); else if(Q==='schilf'&&a===2) m.licht(X,Y,8,60,[.95,.9,.3],.5); }
      else if(v===0&&M.deko[i]){ const X=x+jitter(i,0), Y=y+6+jitter(i,1); z.push([Y-6,()=>m.sprite('d_'+Q,(M.deko[i]-1)*2+a%2,X,Y,{schatten:.45,wurf:0})]); }
      else if(v===2&&L.farben.fluessig==='lava'&&(tx+ty*3)%5===0) m.licht(x,y,10,105,[1,.42,.12],.5); }
    { const o=alleDa(), y=portal.y+20; z.push([y-16,()=>{ m.sprite(o?'portal_auf':'portal_zu',0,portal.x,y); if(o) for(let k=0;k<14;k++){ const a=zeit*2.4+k*.45, r=16-((zeit*9+k*1.2)%16); m.punkt(portal.x+Math.cos(a)*r,y,[.75,.55,1],2.4,1,21+Math.sin(a)*r*1.1); } }]); if(o) m.licht(portal.x,portal.y+30,20,170,[.62,.35,1],1.5); }
    for(const it of items){ const h=5+Math.sin(it.t*4)*3, y=it.y+9; if(it.art!=='token'&&it.t>20&&Math.floor(it.t*8)%2) continue;
      z.push([y,()=>{ if(it.art==='token'){ m.sprite('token',0,it.x,y,{h}); m.licht(it.x,y,20,90,[.7,.45,1],1); }
        else if(it.art==='coin') m.sprite('muenze',it.t*10,it.x,y,{h,gross:it.wert>1?1.35:1}); else if(it.art==='herz') m.sprite('herz',0,it.x,y,{h});
        else if(it.art==='leben'){ m.sprite('w_su',zeit*4,it.x,y,{h,gross:.7}); m.licht(it.x,y,16,60,[.4,1,.6],.9); }
        else { m.licht(it.x,y,18,70,[1,.85,.4],.9); if(it.art==='ruestung') m.sprite('i_ruest'+Math.min(3,SP.ruestung+1),0,it.x,y+10,{h}); else if(it.art==='schuhe') m.sprite('i_schuh'+Math.min(2,SP.schuhe+1),0,it.x,y,{h}); else m.sprite(it.typ+Math.min(3,SP[WFELD[it.typ]]+1),0,it.x-10,y,{h:h+2,dreh:-Math.PI/4}); } }]); }
    npcs.forEach((n,i)=>{ const y=n.y+12; z.push([y,()=>{ m.sprite('npc'+i,zeit*3+i,n.x,y,{flip:pl.x<n.x}); if(i===0) m.licht(n.x+(pl.x<n.x?-13:13),y+4,34,80,[1,.85,.4],.8); }]); });
    for(const g of gegner){ const G=g.g, A=G.art, y=g.y+11, bl=g.inv>0&&!g.tot?Math.max(0,Math.min(1,g.inv*3.2)):0, fl=pl.x<g.x, gr=g.gr/(A==='golem'?1.4:1), o={flip:fl,blitz:bl,gross:gr};
      if(g.gold){ o.farbe=[1.35,1.15,.5]; o.leucht=.12; m.licht(g.x,y,16,75,[1,.8,.3],.9); }
      const [name,f,h]=gegnerBild(g); o.h=h; if(g.lauert>0) o.leucht=.1+.1*Math.sin(zeit*40);
      if(A==='kreisen') for(let k=0;k<3;k++){ const w=g.t*2+k*2.1; m.licht(g.x+Math.cos(w)*34,y+Math.sin(w)*22,14,52,[[1,.35,.7],[.35,.75,1],[1,.85,.35]][k],1.2); }
      if(g.typ==='kerze') m.licht(g.x,y,46,95,[1,.65,.25],1.1); if(g.typ==='torte') m.licht(g.x,y,56,105,[1,.7,.35],1);
      z.push([y,()=>m.sprite(name,f,g.x,y,o)]); }
    // WiKi
    { const y=pl.y+11, w=aktWaffe(), wn=w.art+SP[WFELD[w.art]], lauf=Math.hypot((keys.r?1:0)-(keys.l?1:0),(keys.d?1:0)-(keys.u?1:0))>0||joy, blink=pl.inv>0&&pl.inv<50&&Math.floor(zeit*12)%2===0;
      let r=pl.dir.y<0?'h':pl.dir.y>0?'u':'s', fl=pl.dir.x<0; if(pl.rund>0) [r,fl]=[['s',false],['u',false],['s',true],['h',false]][Math.floor((1-pl.rund/.42)*8)%4];
      const art=pl.autsch>0?'a':lauf?'l':'s', f=lauf?pl.anim*11:zeit*4, bo=[]; bo.push(()=>{ const o={flip:fl,schatten:pl.nass?.5:1}; if(art==='s'&&r!=='h'&&zeit%3.4<.12) m.sprite('w_z'+r,0,pl.x,y,o); else m.sprite('w_'+art+r,f,pl.x,y,o); const u={flip:fl,schatten:0,wurf:0}, k=art==='l'?'l':'s'; if(SP.schuhe) m.sprite('f'+SP.schuhe+'_'+k+r,f,pl.x,y,u); if(SP.ruestung) m.sprite('r'+SP.ruestung+'_'+k+r,f,pl.x,y,u); m.sprite('kr_'+k+r,f,pl.x,y,u); });
      const wa=(a,dx,dy,h,gross=1)=>m.sprite(wn,0,pl.x+dx,y+dy,{dreh:a,h,schatten:0,gross,basis:-dy});
      let vorn=true, W_; const basis=Math.atan2(pl.dir.y,pl.dir.x);
      if(pl.rund>0){ const a=basis+(1-pl.rund/.42)*Math.PI*2; W_=()=>wa(a,Math.cos(a)*9,Math.sin(a)*7,12); vorn=Math.sin(a)>-.2; }
      else if(pl.schlag>0){ const t=1-pl.schlag/.22; if(w.art==='p'){ const s=Math.sin(t*Math.PI)*18-14; W_=()=>wa(basis,Math.cos(basis)*(s+6),Math.sin(basis)*(s+6),12); vorn=pl.dir.y>=0; } else { const q=w.art==='a'?1.6:1.2, a=basis-q+t*q*2; W_=()=>wa(a,Math.cos(a)*7,Math.sin(a)*6,12); vorn=Math.sin(a)>-.3; } }
      else { const s=fl?-1:1; if(r==='s'){ W_=()=>wa(-Math.PI/2+s*.5,s*4,2,9,.8); } else { W_=()=>wa(-Math.PI/2+(r==='u'?-.35:.35),r==='u'?-15:15,1,8,.8); vorn=r==='u'; } }
      if(!blink) z.push([y,()=>{ if(!vorn) W_(); bo[0](); if(vorn) W_(); }]);
      m.licht(pl.x+4,y+6,42,165,[1,.84,.52],st.licht); }
    if(tier){ const t=tier, y=t.y+9, an=t.angriff>0; z.push([y,()=>{ let n=t.id+(t.lauf?'_l':''), f=t.lauf?t.anim*13:zeit*4, h=0, x=t.x; if(an){ n=t.id+'_a'; f=t.kampf==='stampfen'?(1-t.angriff/.45)*4:0; if(t.kampf==='beissen'||t.kampf==='kratzen') x+=t.seite*6; }
        if(an&&t.kampf==='zunge'&&t.opfer){ const q=Math.sin(Math.min(1,1-t.angriff/.25)*Math.PI), dx=(t.opfer.x-t.x)*q, dy=(t.opfer.y-t.y)*q, n2=Math.ceil(Math.hypot(dx,dy)/3); for(let k=0;k<=n2;k++) m.punkt(t.x+t.seite*7+dx*k/n2,y+dy*k/n2,[1,.35,.5],k===n2?7:3.4,0,9); }
        m.sprite(n,f,x,y,{flip:t.seite<0,h}); }]); }
    z.sort((a,b)=>a[0]-b[0]); for(const o of z) o[1]();
    for(const s of feindSchuesse){ const f=farbZahl(s.farbe); m.sprite('ball',0,s.x,s.y+10,{h:12,gross:.85,farbe:f,schatten:.5,wurf:0}); m.licht(s.x,s.y+10,12,60,f,.9); }
    for(const gs of geschosse){ if(!gs.f.farben) m.sprite('pfeil',0,gs.x,gs.y+10,{h:12,dreh:Math.atan2(gs.vy,gs.vx),schatten:.4}); else { const [a,b,e]=gs.f.farben.map(farbZahl), r=1.1+SP.fern*.14+Math.sin(gs.t*30)*.12; m.sprite('ball',0,gs.x,gs.y+10,{h:12,gross:r*1.5,farbe:e,sicht:.55,wurf:0}); m.sprite('ball',0,gs.x,gs.y+10.1,{h:12,gross:r*1.1,farbe:b,schatten:0,wurf:0}); m.sprite('ball',0,gs.x,gs.y+10.2,{h:12,gross:r*.6,farbe:a,schatten:0,wurf:0}); m.licht(gs.x,gs.y+8,14,150+SP.fern*15,b,2); } }
    for(const q of partikel){ const f=farbZahl(q.c); m.punkt(q.x,q.y+4,f,q.l>.3?3:2,.75,4,Math.min(1,q.l*3)); }
    for(const a of ambient){ const g=.5+.5*Math.sin(a.p*3), al=Math.min(1,a.l)*(.35+.65*g); m.punkt(a.x+kamX,a.y+kamY,st.punkt,a.s>1.1?2.6:1.8,1,0,al); if(Q==='tanne'&&a.s>1.15) m.licht(a.x+kamX,a.y+kamY,6,42,st.punkt,.5*al); }
    for(const p of party) if(p.g) m.licht(p.x,p.y,Math.min(80,p.h),230,farbZahl(p.c),2.4*p.l/.35);
    m.fertig();
    /* Darüber: Schrift und Balken */
    c.setTransform(2,0,0,2,0,0); c.clearRect(0,0,VW,VH); c.textAlign='center'; c.textBaseline='middle';
    const schrift=(t,x,y,f='#fff',g=9)=>{ c.font='bold '+g+'px system-ui'; c.lineWidth=3; c.lineJoin='round'; c.strokeStyle='rgba(8,6,20,.85)'; c.strokeText(t,x,y); c.fillStyle=f; c.fillText(t,x,y); };
    if(pl.schlag>0&&aktWaffe().art!=='p'||pl.rund>0){ const w=aktWaffe(), x=pl.x-kamX, y=pl.y-kamY, ru=pl.rund>0, t=ru?1-pl.rund/.42:1-pl.schlag/.22, q=w.art==='a'?1.6:1.2, b=Math.atan2(pl.dir.y,pl.dir.x), a=ru?b+t*Math.PI*2:b-q+t*q*2, r=w.reichweite+(ru?20:12), len=ru?Math.min(t*Math.PI*2,3.4):t*q*2; for(let k=0;k<7;k++){ const u=k/7; c.strokeStyle=`rgba(${ru?'150,245,230':'255,250,225'},${(1-u)*.5})`; c.lineWidth=(1-u)*11; c.beginPath(); c.ellipse(x,y,r-5,(r-5)*.86,0,a-len*(u+1/7),a-len*u); c.stroke(); } }
    if(tier&&tier.angriff>0&&tier.kampf==='stampfen'){ const f=1-tier.angriff/.45; if(f>.45){ c.strokeStyle='rgba(255,235,200,'+(1.5-f*1.5)+')'; c.lineWidth=4; c.beginPath(); c.ellipse(tier.x-kamX,tier.y+9-kamY,(f-.4)*tier.weite*1.7,(f-.4)*tier.weite*1.1,0,0,Math.PI*2); c.stroke(); } }
    if(pl.nass){ c.lineWidth=1.5; for(let k=0;k<2;k++){ const r=(zeit*1.4+k*.5)%1; c.strokeStyle='rgba(255,255,255,'+(.8-r*.8)+')'; c.beginPath(); c.ellipse(pl.x-kamX,pl.y+12-kamY,10+r*14,4+r*5,0,0,Math.PI*2); c.stroke(); } }
    for(const g of gegner){ const x=g.x-kamX, y=g.y-kamY; if(x<-40||y<0||x>VW+40||y>VH+40) continue; if(g.hp<g.maxhp){ const h=(g.g.art==='golem'?48:36)*(g.gold?1.2:1); c.fillStyle='rgba(8,6,20,.85)'; c.fillRect(x-14,y-h-1,28,5); c.fillStyle='#ff4d5e'; c.fillRect(x-13,y-h,26*Math.max(0,g.hp/g.maxhp),3); } if(g.lauert>0) schrift('!',x,y-40,'#ff4d5e',18); }
    for(const it of items) if(it.art==='token') schrift(it.text,it.x-kamX,it.y-13-kamY-Math.sin(it.t*4)*3,'#fff',10);
    for(const n of npcs){ const x=n.x-kamX, y=n.y-kamY; schrift(n.name,x,y+22); if(!n.fertig){ schrift('!',x,y-48+Math.sin(zeit*4)*2,'#ffd23f',22); if(Math.hypot(n.x-pl.x,n.y-pl.y)<46){ c.fillStyle='rgba(255,255,255,.95)'; rundRect(c,x-72,y-84,144,20,6); c.fill(); c.fillStyle='#a81f4a'; c.font='bold 10px system-ui'; c.fillText('Leertaste / Waffe: Sprechen',x,y-74); } } }
    if(alleDa()) schrift('PARTY',portal.x-kamX,portal.y-46-kamY,'#e0ccff',12);
  }
  function zeichne(){
    kamX=Math.max(0,Math.min(M.W*T-VW,pl.x-VW/2)); kamY=Math.max(-HUDH,Math.min(M.H*T-VH,pl.y-(VH+HUDH)/2));
    if(maler&&maler.tot){ malerWeg(); if(++GRAFIK.verlust>3) GRAFIK.stufe=0; else setTimeout(()=>{ if(aktiv) grafikAnwenden(); },300); }
    if(maler) zeichneMaler(); else {
    const x0=Math.floor(kamX/T), y0=Math.floor(kamY/T);
    for(let ty=y0;ty<=y0+Math.ceil(VH/T)+1;ty++)for(let tx=x0;tx<=x0+Math.ceil(VW/T)+1;tx++){
      if(tx<0||ty<0||tx>=M.W||ty>=M.H) continue;
      kachel(tx,ty,Math.round(tx*T-kamX),Math.round(ty*T-kamY));
    }
    const S=(e)=>({x:Math.round(e.x-kamX),y:Math.round(e.y-kamY)});
    let p=S(portal); zeichnePortal(p.x,p.y);
    for(const it of items){ p=S(it); zeichneItem(it,p.x,p.y); }
    const sortiert=[...gegner.map(g=>({y:g.y,f:()=>{const q=S(g);zeichneGegner(g,q.x,q.y);}})),...npcs.map(n=>({y:n.y,f:()=>{const q=S(n);zeichneNPC(n,q.x,q.y);}})),{y:pl.y,f:()=>{const q=S(pl);zeichneSpieler(q.x,q.y);}},...(tier?[{y:tier.y,f:()=>{const q=S(tier);zeichneTier(q.x,q.y);}}]:[])].sort((a,b)=>a.y-b.y);
    sortiert.forEach(o=>o.f());
    for(const s of feindSchuesse){ const x=s.x-kamX, y=s.y-kamY; c.fillStyle='rgba(0,0,0,.45)'; c.beginPath(); c.arc(x,y,6.5,0,Math.PI*2); c.fill(); c.fillStyle=s.farbe; c.beginPath(); c.arc(x,y,5,0,Math.PI*2); c.fill(); c.fillStyle='#fff'; c.fillRect(x-2,y-3,2,2); }
    for(const gs of geschosse){ const x=gs.x-kamX, y=gs.y-kamY, r=6+SP.fern*.9+Math.sin(gs.t*30);
      if(!gs.f.farben){ c.save(); c.translate(x,y); c.rotate(Math.atan2(gs.vy,gs.vx)); c.fillStyle='#8a5a30'; c.fillRect(-13,-1.2,20,2.4); c.fillStyle='#dbe4f0'; c.beginPath(); c.moveTo(6,-4); c.lineTo(14,0); c.lineTo(6,4); c.fill(); c.fillStyle='#e8394a'; c.beginPath(); c.moveTo(-9,0); c.lineTo(-15,-4); c.lineTo(-13,0); c.lineTo(-15,4); c.fill(); c.restore(); continue; }
      const gr=c.createRadialGradient(x,y,1,x,y,r*2.4); gr.addColorStop(0,gs.f.farben[0]); gr.addColorStop(.45,gs.f.farben[1]+'cc'); gr.addColorStop(1,gs.f.farben[2]+'00'); c.fillStyle=gr; c.beginPath(); c.arc(x,y,r*2.4,0,Math.PI*2); c.fill(); }
    for(const q of partikel){ c.globalAlpha=Math.min(1,q.l*2); c.fillStyle=q.c; c.fillRect(q.x-kamX-2,q.y-kamY-2,4,4); } c.globalAlpha=1;
    zeichneAmbient();
    if(L.farben.hind==='kristall'){ // Höhle: dunkel mit Lichtkreis um WiKi
      const px=pl.x-kamX, py=pl.y-kamY, gr=c.createRadialGradient(px,py,60,px,py,Math.max(VW,VH)*0.75);
      gr.addColorStop(0,'rgba(10,6,25,0)'); gr.addColorStop(1,'rgba(10,6,25,.72)'); c.fillStyle=gr; c.fillRect(0,0,VW,VH);
    } else if(L.farben.hind==='basalt'){ c.fillStyle='rgba(255,80,0,.06)'; c.fillRect(0,0,VW,VH); }
    else { const gr=c.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*0.45,VW/2,VH/2,Math.max(VW,VH)*0.75); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(0,0,0,.22)'); c.fillStyle=gr; c.fillRect(0,0,VW,VH); }
    }
    zeichneParty();
    c.textAlign='center'; c.textBaseline='middle';
    for(const t of texte){ c.globalAlpha=Math.min(1,t.t*1.5); c.font='bold 12px system-ui'; c.strokeStyle='rgba(0,0,0,.7)'; c.lineWidth=3; c.strokeText(t.text,t.x-kamX,t.y-kamY); c.fillStyle=t.farbe; c.fillText(t.text,t.x-kamX,t.y-kamY); } c.globalAlpha=1;
    // Pfeil zum Portal
    if(alleDa()){
      const px=portal.x-kamX, py=portal.y-kamY;
      if(px<0||px>VW||py<HUDH||py>VH){
        const a=Math.atan2(py-VH/2,px-VW/2), r=Math.min((VW/2-26)/Math.abs(Math.cos(a)||1e-6),(VH/2-HUDH-14)/Math.abs(Math.sin(a)||1e-6));
        const ax=VW/2+Math.cos(a)*r, ay=VH/2+HUDH/2+Math.sin(a)*r;
        c.save(); c.translate(ax,ay); c.rotate(a); c.fillStyle='#b48cff'; c.strokeStyle='#fff'; c.lineWidth=2;
        c.beginPath(); c.moveTo(16,0); c.lineTo(-8,-11); c.lineTo(-3,0); c.lineTo(-8,11); c.closePath(); c.fill(); c.stroke(); c.restore();
      }
    }
    // Joystick
    if(joy){ c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=3; c.beginPath(); c.arc(joy.ox,joy.oy,30,0,Math.PI*2); c.stroke(); const d=Math.min(30,Math.hypot(joy.x-joy.ox,joy.y-joy.oy)), a=Math.atan2(joy.y-joy.oy,joy.x-joy.ox); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.arc(joy.ox+Math.cos(a)*d,joy.oy+Math.sin(a)*d,12,0,Math.PI*2); c.fill(); }
    zeichneHUD();
    zeichneKarte(grosseKarte);
    if(meldung){
      c.font='bold 14px system-ui'; const w=Math.min(VW-20,c.measureText(meldung.t).width+30);
      c.globalAlpha=Math.min(1,meldung.d*2); c.fillStyle='rgba(255,255,255,.95)'; rundRect(c,VW/2-w/2,HUDH+10,w,30,10); c.fill();
      c.fillStyle='#1d2433'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(meldung.t,VW/2,HUDH+25,VW-36); c.globalAlpha=1;
    }
  }

  let letzte=performance.now(), raf=null, aktiv=true;
  function schleife(t){
    if(!aktiv) return;
    const echt=(t-letzte)/1000, dt=Math.min(0.05,echt); letzte=t;
    // Ruckelt es dauerhaft, schaltet das Spiel von selbst eine Stufe herunter
    if(maler&&GRAFIK.auto!==false&&echt<2&&!pause){ langsam+=echt; if(++bilderZahl>=20&&langsam>=4){ if(langsam/bilderZahl>.042){ GRAFIK.stufe--; toast('Die Grafik war zu schwer für dieses Gerät. Jetzt: '+GRAFIK.namen[GRAFIK.stufe]+'.',4); grafikAnwenden(); } bilderZahl=0; langsam=0; } }
    if(!pause&&!ende) update(dt); else if(ende){ zeit+=dt; partyUpdate(dt); }
    zeichne();
    raf=requestAnimationFrame(schleife);
  }
  toast('🎈 Sammle die Buchstaben F-E-L-I-X! Gegner und Gäste mit „!“ haben sie.',5);
  raf=requestAnimationFrame(schleife);
  grafikAnwenden();
  laufend={ grafikAnwenden, stopp(){ aktiv=false; cancelAnimationFrame(raf); if(maler){ maler.weg(); maler=null; } }, intern:{konfetti,feuerwerk,get party(){return party;},get maler(){return maler;},get geschosse(){return geschosse;},tier,feuerball,rundumschlag,waffeWechseln,inventar,neuerGegner,droppe,get schuesse(){return feindSchuesse;},get grosseKarte(){return grosseKarte;},erkundet,pl,keys,get gegner(){return gegner;},get items(){return items;},npcs,portal,M,angriff,alleDa,get zeit(){return zeit;},get pause(){return pause;},setPause:v=>pause=v} };
  document.getElementById('buehne').scrollIntoView({behavior:'smooth',block:'center'});
}

titel(); grafikVorladen().then(figurenZeigen);
