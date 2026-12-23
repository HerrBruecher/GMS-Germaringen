/* =====================================================================
   WiKi Quest – Spiellogik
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
function neuerSpielstand(level=0){ return {level, leben:3, maxHp:6, hp:6, waffe:0, coins:0, rollen:0, tokens:[], code:SP?SP.code:null, kills:0, start:Date.now(), ruestung:0, schuhe:0, schadenRest:0, axt:0, speer:0, hand:'s', fern:0, wasser:0, rundum:0, tier:0}; }
const WFELD={s:'waffe',a:'axt',p:'speer'};
const waffeVon=(art,st=SP)=>WAFFENARTEN[art].stufen[st[WFELD[art]]]||null;
const aktWaffe=()=>({...WAFFENARTEN[SP.hand],...waffeVon(SP.hand),art:SP.hand});
const meineWaffen=()=>['s','a','p'].filter(a=>waffeVon(a));
const komma=z=>String(z).replace('.',',');
function schadenNehmen(d,mitRuestung=true){ const sch=mitRuestung?RUESTUNG[SP.ruestung].schutz:0; SP.schadenRest=(SP.schadenRest||0)+d*(1-sch); const voll=Math.floor(SP.schadenRest+1e-9); SP.schadenRest-=voll; SP.hp-=voll; return voll; }

/* ---------- Steuerung: Übersicht für das Inventar ---------- */
const farbZahl=(m=>f=>m[f]??=f[0]==='#'?[1,3,5].map(i=>parseInt(f.length===4?f[(i+1)/2]+f[(i+1)/2]:f.slice(i,i+2),16)/255):(f.match(/[\d.]+/g)||[255,255,255]).slice(0,3).map(z=>z/255))({});
function grafikWahl(){ return `<div class="grafikwahl"><span>🖥️ Grafik</span>${GRAFIK.namen.map((n,i)=>`<button data-g="${i}" class="${GRAFIK.stufe===i?'an':''}">${n}</button>`).join('')}</div>`; }
function grafikKnoepfe(){ document.querySelectorAll('.grafikwahl button').forEach(b=>b.onclick=()=>{ GRAFIK.stufe=+b.dataset.g; document.querySelectorAll('.grafikwahl button').forEach(x=>x.classList.toggle('an',x===b)); sfx('npc'); grafikVorladen(); if(laufend) laufend.grafikAnwenden(); }); }
function tastenHTML(){
  const f=FERNKAMPF[SP.fern], z=[['👆 auf dem Spielfeld ziehen','Pfeiltasten / W A S D','laufen'],[waffenBild(SP.hand,SP[WFELD[SP.hand]])+' antippen','Leertaste','mit der Waffe zuschlagen, Bewohner ansprechen'],[f.icon+' antippen','F',f.name+(SP.fern?' werfen':': Pfeil schießen')],
    ...(SP.rundum?[['🌀 antippen','R','Rundumschlag (alle 5 Sekunden)']]:[]),...(meineWaffen().length>1?[['hier im Inventar','Q','Waffe wechseln']]:[]),['🗺️ antippen','M','große Karte'],['🎒 antippen','I','Inventar']];
  return `<p style="margin:0 0 4px"><b>🎮 Steuerung</b></p><table class="tasten"><tr><th>Das passiert</th><th>Tablet, Handy</th><th>Tastatur</th></tr>${z.map(([t,k,w])=>`<tr><td>${w}</td><td>${t}</td><td><kbd>${k}</kbd></td></tr>`).join('')}</table>`;
}

/* ---------- Codes ---------- */
const CODE_MOD=36**5, CODE_MOD6=36**6, CODE_MOD8=36**8, CODE_TIER=8*10*6*4*1000*10*12*960, CODE_MUL=7919;
function modInv(a,m){ let [r0,r1]=[a,m],[s0,s1]=[1,0]; while(r1){ const q=Math.floor(r0/r1); [r0,r1]=[r1,r0-q*r1]; [s0,s1]=[s1,s0-q*s1]; } return ((s0%m)+m)%m; }
function mulMod(a,b,m){ return Number((BigInt(a)*BigInt(b))%BigInt(m)); }
function pruef(n){ let s=0, k=n; for(let i=1;i<=8;i++){ s+=(k%36)*(i*7+3); k=Math.floor(k/36); } return (s*37+11)%1296; }
function codeErzeugen(st){
  let n=(((((st.level*10+Math.min(9,st.leben))*6+Math.min(5,Math.max(0,st.maxHp/2-3)))*4+st.waffe)*1000+Math.min(999,st.coins))*10+Math.min(9,st.rollen));
  n=n*12+(st.ruestung||0)*3+(st.schuhe||0);
  n=((((((n*4+(st.axt||0))*4+(st.speer||0))*3+'sap'.indexOf(st.hand||'s'))*5+(st.fern||0))*2+(st.wasser||0))*2+(st.rundum||0));
  n+=(st.tier||0)*CODE_TIER; // Begleiter ganz vorn, dadurch bleiben ältere Codes gültig
  const v=(mulMod(n,CODE_MUL,CODE_MOD8)+123456789)%CODE_MOD8, z=v.toString(36).toUpperCase().padStart(8,'0');
  return 'WQ-'+z.slice(0,4)+'-'+z.slice(4)+'-'+pruef(v).toString(36).toUpperCase().padStart(2,'0');
}
function codeLesen(code){
  // 8 Zeichen: aktuelle Codes. 5 und 6 Zeichen: ältere Codes, sie bleiben gültig (mit Feuerball, den es damals von Anfang an gab).
  const m=String(code).toUpperCase().replace(/[^0-9A-Z]/g,'').match(/^WQ([0-9A-Z]{5}|[0-9A-Z]{6}|[0-9A-Z]{8})([0-9A-Z]{2})$/);
  if(!m) return null;
  let neu={axt:0,speer:0,hand:'s',fern:1,wasser:0,rundum:0,tier:0};
  const v=parseInt(m[1],36); if(pruef(v)!==parseInt(m[2],36)) return null;
  let n, ruestung=0, schuhe=0;
  if(m[1].length>=6){
    if(m[1].length===8){ n=mulMod((v-123456789+CODE_MOD8)%CODE_MOD8,modInv(CODE_MUL,CODE_MOD8),CODE_MOD8); const ab=k=>{ const r=n%k; n=Math.floor(n/k); return r; };
      neu={tier:Math.floor(n/CODE_TIER)}; n%=CODE_TIER; if(neu.tier>=BEGLEITER.length) return null; neu.rundum=ab(2); neu.wasser=ab(2); neu.fern=ab(5); neu.hand='sap'[ab(3)]; neu.speer=ab(4); neu.axt=ab(4); if(!waffeVon(neu.hand,{waffe:0,...neu})) return null; }
    else n=mulMod((v-1234567+CODE_MOD6)%CODE_MOD6,modInv(CODE_MUL,CODE_MOD6),CODE_MOD6);
    const rs=n%12; n=Math.floor(n/12); ruestung=Math.floor(rs/3); schuhe=rs%3; if(ruestung>3) return null; }
  else n=mulMod((v-123457+CODE_MOD)%CODE_MOD,modInv(CODE_MUL,CODE_MOD),CODE_MOD);
  const rollen=n%10; n=Math.floor(n/10); const coins=n%1000; n=Math.floor(n/1000); const waffe=n%4; n=Math.floor(n/4);
  const herz=n%6; n=Math.floor(n/6); const leben=n%10; n=Math.floor(n/10); const level=n;
  if(level<0||level>=WELTEN.length||leben<1) return null;
  return {level, leben, maxHp:(herz+3)*2, waffe, coins, rollen, ruestung, schuhe, ...neu};
}

/* =====================================================================
   BILDSCHIRME
   ===================================================================== */
let laufend=null; // aktuelle Welt-Instanz
function stoppeAlles(){ if(laufend){ laufend.stopp(); laufend=null; } if(kampfRaf){cancelAnimationFrame(kampfRaf);kampfRaf=null;} if(typeof storyRaf!=='undefined'&&storyRaf){cancelAnimationFrame(storyRaf);storyRaf=null;} document.onkeydown=null; document.onkeyup=null; schliesseOverlay(); }
function tonZeile(){ return `<div style="text-align:right;margin-bottom:6px">${tonKnopf()}</div>`; }

function titel(){
  stoppeAlles(); musik('titel');
  app.innerHTML=`
  <div class="karte titel">
    <div style="text-align:right">${tonKnopf()}</div>
    <canvas id="titelwiki" width="54" height="63"></canvas>
    <h2>WiKi Quest</h2>
    <div class="unter">Das Reich der Formeln</div>
    <p style="max-width:520px;margin:0 auto 14px">Der böse Lord Kalkulon hat WiKis Kind Info entführt! Kämpfe dich mit WiKi durch sieben fantastische Länder, sammle Magiebausteine und besiege Kalkulons Wächter mit der Macht der Formeln.</p>
    ${grafikWahl()}
    <button class="btn" id="neu">⚔️ Neues Spiel</button>
    <button class="btn zweit" id="tut">📖 Tutorial ansehen</button>
    <div class="codezeile"><input id="codein" placeholder="WQ-XXXX-XXXX-XX" maxlength="17" autocomplete="off" spellcheck="false"><button class="btn gold" id="codeok">Code laden</button></div>
    <div id="codemeld" class="klein" style="color:#ffd9d9;min-height:20px;margin-top:6px"></div>
    <p class="klein" style="color:#cfe;margin-top:8px">Es wird nichts gespeichert. Merk dir nach jedem Level deinen Code!</p>
  </div>`;
  grafikKnoepfe(); grafikVorladen();
  document.getElementById('titelwiki').getContext('2d').drawImage(SPRITES.froh,0,0);
  document.getElementById('neu').onclick=()=>{ zeigeOverlay(`<h3>Tutorial?</h3><p>Möchtest du vor dem ersten Level kurz lernen, wie das Spiel funktioniert?</p><button class="btn" id="mitTut">Ja, Tutorial zeigen</button><button class="btn zweit" id="ohneTut">Überspringen, direkt los!</button>`);
    document.getElementById('mitTut').onclick=()=>{ schliesseOverlay(); SP=neuerSpielstand(0); zwischensequenz('prolog',()=>tutorial(0,true)); };
    document.getElementById('ohneTut').onclick=()=>{ schliesseOverlay(); SP=neuerSpielstand(0); zwischensequenz('prolog',levelIntro); };
  };
  document.getElementById('tut').onclick=()=>tutorial(0,false);
  const laden=()=>{ const st=codeLesen(document.getElementById('codein').value); if(!st){ document.getElementById('codemeld').textContent='Dieser Code ist ungültig. Prüfe ihn bitte noch einmal.'; return; }
    SP={...neuerSpielstand(st.level),...st,hp:st.maxHp,tokens:[],code:codeErzeugen(st)}; st.level>0?zwischensequenz('nach'+(st.level-1),levelIntro):levelIntro(); };
  document.getElementById('codeok').onclick=laden;
  document.getElementById('codein').addEventListener('keydown',e=>{ if(e.key==='Enter')laden(); });
}

const TUTORIAL=[
  {bild:'👋', titel:'Hallo, ich bin WiKi!', text:'<p>Lord Kalkulon hat mein Kind Info entführt! Sieben fiese Wächter versperren mir den Weg zu seinem Rechenturm. Ihre Zauberformeln sind in einzelne <b>Magiebausteine</b> zerfallen, und die Monster tragen sie mit sich herum.</p><p>Hilf mir, die Bausteine einzusammeln, die Wächter mit Excel-Magie zu besiegen und Info zu retten!</p>'},
  {bild:'🕹️', titel:'Laufen und kämpfen', text:'<p><b>Am Computer:</b> Laufen mit den Pfeiltasten oder <b>W A S D</b>. Waffe: <b>Leertaste</b>. Bogen: <b>F</b>. Große Karte: <b>M</b>. Inventar: <b>I</b>.</p><p><b>Am Tablet und Handy:</b> Mit dem Finger auf dem Spielfeld ziehen, dann läuft WiKi in diese Richtung. Neben oder unter dem Spielfeld gibt es Knöpfe für <b>⚔️ Waffe</b>, <b>🏹 Bogen</b>, <b>🗺️ Karte</b> und <b>🎒 Inventar</b>.</p><p>🏹 Mit dem <b>Bogen</b> triffst du Monster aus der Ferne. Er muss kurz nachladen. Im Shop kannst du ihn zum <b>🔥 Feuerball</b> ausbauen. 🗺️ Die <b>Karte</b> oben rechts deckt sich auf, während du die Welt erkundest, und zeigt dir dort auch die Monster.</p>'},
  {bild:'🎁', titel:'Loot!', text:'<p>Besiegte Monster lassen manchmal etwas fallen:</p><p>✨ <b>Magiebausteine</b>: Teile der Zauberformel<br>🪙 <b>Münzen</b>: für den Shop<br>❤️ <b>Herzen</b>: heilen dich<br>⚔️ <b>Waffen</b>: Schwert, Axt oder Speer. Im Inventar kannst du wechseln.<br>⛑️ <b>Rüstung</b>: WiKi zieht sie sofort an und nimmt weniger Schaden<br>👟 <b>Schnelle Schuhe</b>: WiKi läuft schneller<br>💚 <b>Extraleben</b>: ganz selten!</p><p>Es tauchen so lange Monster auf, bis alle Bausteine eines Levels gefunden sind.</p>'},
  {bild:'❗', titel:'Bewohner mit Fragen', text:'<p>Bewohner mit einem <b>!</b> über dem Kopf stellen dir eine Excel-Frage. Geh zu ihnen hin und drück die Leertaste (Handy: ⚔️).</p><p>Nur bei der <b>richtigen Antwort</b> bekommst du eine Belohnung, oft sogar einen Magiebaustein. Du hast nur <b>einen Versuch</b>!</p>'},
  {bild:'🌀', titel:'Portal und Bosskampf', text:'<p>Hast du alle Bausteine, öffnet sich das <b>Portal</b>. Ein Pfeil zeigt dir den Weg.</p><p>Vor jedem Bosskampf wählst du die Schwierigkeit: <b>🟢 Einfach</b> (Multiple-Choice-Fragen, 20 🪙), <b>🟡 Mittel</b> (die Hälfte der Formel ist vorgegeben, 40 🪙) oder <b>🔴 Schwer</b> (die ganze Formel selbst bauen, 60 🪙).</p><p>Tippe die Bausteine in der <b>richtigen Reihenfolge</b> an. <b>Je schneller, desto mehr Schaden!</b> Ein falscher Baustein kostet dich Lebenspunkte. Danach greift der Boss an.</p>'},
  {bild:'🔑', titel:'Leben, Shop und Codes', text:'<p>Du hast <b>3 Leben</b> (plus Extraleben). Sind alle weg, geht es zurück zu Level 1.</p><p>Nach jedem Boss kannst du im <b>Shop</b> Münzen ausgeben: neue Waffen, den Feuerball, den Rundumschlag, Wasserläufer, einen <b>tierischen Begleiter</b>, Extraleben und <b>Hinweis-Schriftrollen</b> für den nächsten Bosskampf. Mit richtigen Antworten handelst du dort <b>Rabatt</b> aus.</p><p>Danach bekommst du einen <b>Code</b>. Mit ihm kommst du jederzeit mit deiner Ausrüstung zu diesem Level zurück. Schreib ihn dir auf!</p>'}
];
function tutorial(i,danachSpiel){
  stoppeAlles(); musik('titel');
  const s=TUTORIAL[i], letzte=i===TUTORIAL.length-1;
  app.innerHTML=`
  <div class="karte">
    <div class="tut"><div class="bild">${s.bild}</div><div><h2>${s.titel}</h2>${s.text}</div></div>
    <div class="punkte">${TUTORIAL.map((_,k)=>`<span class="${k===i?'an':''}"></span>`).join('')}</div>
    <button class="btn" id="tw">${letzte?(danachSpiel?'Los geht\'s!':'Fertig'):'Weiter ▶'}</button>
    ${i>0?'<button class="btn zweit" id="tz">◀ Zurück</button>':''}
    ${!letzte?`<button class="btn zweit" id="ts">Tutorial überspringen</button>`:''}
  </div>`;
  const fertig=()=>danachSpiel?levelIntro():titel();
  document.getElementById('tw').onclick=()=>letzte?fertig():tutorial(i+1,danachSpiel);
  if(i>0) document.getElementById('tz').onclick=()=>tutorial(i-1,danachSpiel);
  if(!letzte) document.getElementById('ts').onclick=fertig;
}

function levelIntro(){
  stoppeAlles();
  const L=WELTEN[SP.level];
  SP.hp=SP.maxHp; SP.tokens=[]; SP.schadenRest=0; musik(SP.level);
  app.innerHTML=`
  <div class="karte">
    ${tonZeile()}
    <div class="klein">${L.finale?'Finale':'Level '+(SP.level+1)+' von '+ANZ_WELTEN} · Thema: ${L.thema}</div>
    <h2>${L.name}</h2>
    <p>${L.story}</p>
    ${L.finale?'<p>⚔️ Hier gibt es keine Monster mehr – nur noch den Endkampf gegen <b>Lord Kalkulon</b>.</p>':`<p>✨ Sammle <b>${L.formel.tokens.length} Magiebausteine</b>, dann öffnet sich das Portal zu <b>${L.boss.name}</b>.</p>`}
    <div class="inv">
      <div>💚 Leben: <b>${SP.leben}</b></div><div>❤️ Herzen: <b>${SP.maxHp/2}</b></div>
      <div>${waffenBild(SP.hand,SP[WFELD[SP.hand]])} ${aktWaffe().name}</div><div>🪙 Münzen: <b>${SP.coins}</b></div>
      ${SP.ruestung?`<div>⛑️ ${RUESTUNG[SP.ruestung].name}</div>`:''}${SP.schuhe?`<div>👟 ${SCHUHE[SP.schuhe].name}</div>`:''}
      ${SP.rollen?`<div>📜 Schriftrollen: <b>${SP.rollen}</b></div>`:''}${SP.tier?`<div>${BEGLEITER[SP.tier].icon} ${BEGLEITER[SP.tier].name}</div>`:''}
    </div>
    ${SP.code?`<p class="klein">Dein Code für dieses Level: <code>${SP.code}</code></p>`:''}
    <button class="btn" id="los">${L.finale?'⚔️ Zum Endkampf!':'Abenteuer starten!'}</button>
    <button class="btn zweit" id="ztitel">Zum Startbildschirm</button>
  </div>`;
  document.getElementById('los').onclick=()=>{ if(L.finale){ SP.tokens=L.formel.tokens.map((t,i)=>({idx:i,text:t})); bossKampf(); } else welt(); };
  document.getElementById('ztitel').onclick=()=>titel();
}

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
  musik(SP.level);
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
  let gegner=[], neueGegner=[], items=[], partikel=[], texte=[], meldung=null, spawnT=1.5, killsSeitToken=0, zeit=0, pause=false, portalHinweisT=0, ende=false;
  const keys={}; let joy=null, geschosse=[], feindSchuesse=[], grosseKarte=false; const bekannt=new Set();
  // Erkundungskarte
  const erkundet=new Uint8Array(M.W*M.H); const kartenCv=document.createElement('canvas'); kartenCv.width=M.W; kartenCv.height=M.H; const kc=kartenCv.getContext('2d');
  const KFARBE={wasser:'#3aa0e0',tiefwasser:'#2d5290',sumpf:'#3f5a30',lava:'#e8590c',himmel:'#a5d8ff'};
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
    return {typ,g,x,y,gr,gold,mini,hw:Math.min(13,10*gr),hh:Math.min(12,9*gr),hp,maxhp:hp,wander:{x:0,y:0,t:0},inv:0,knock:null,t:zufall(0,6),cd:zufall(.6,1.8),dreh:Math.random()<.5?1:-1,spur:[]};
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
    if(gold) items.push({art:'coin',wert:5,x:x-12,y,t:0},{art:'coin',wert:5,x:x+12,y,t:0});
    const f=fehlende();
    if(f.length&&(Math.random()<0.13||killsSeitToken>=7)){ const idx=wahl(f); items.push({art:'token',idx,text:L.formel.tokens[idx],x,y,t:0}); killsSeitToken=0; return; }
    const r=Math.random(), cap=Math.min(3,1+Math.floor(SP.level/2)), schuhCap=Math.min(2,1+Math.floor(SP.level/3));
    if(r<0.015) items.push({art:'leben',x,y,t:0});
    else if(r<0.05&&kannWaffe(cap).length) items.push({art:'waffe',typ:wahl(kannWaffe(cap)),x,y,t:0});
    else if(r<0.075&&SP.ruestung<cap) items.push({art:'ruestung',x,y,t:0});
    else if(r<0.095&&SP.schuhe<schuhCap) items.push({art:'schuhe',x,y,t:0});
    else if(r<0.25&&SP.hp<SP.maxHp) items.push({art:'herz',x,y,t:0});
    else if(r<0.78) items.push({art:'coin',wert:Math.random()<0.15?5:1,x,y,t:0});
  }
  function aufheben(it){
    if(it.art==='token'){ sfx('baustein'); SP.tokens.push({idx:it.idx,text:it.text}); flt(it.x,it.y-10,'✨ '+it.text,'#e7d6ff'); puff(it.x,it.y,['#b48cff','#fff','#ffd23f'],16);
      if(alleDa()) toast('✨ Alle Magiebausteine gefunden! Das Portal hat sich geöffnet!',4); else toast(`Magiebaustein „${it.text}“ gefunden! (${SP.tokens.length}/${L.formel.tokens.length})`); }
    else if(it.art==='coin'){ sfx('muenze'); SP.coins+=it.wert; flt(it.x,it.y-10,'+'+it.wert+' 🪙','#ffd23f'); }
    else if(it.art==='herz'){ sfx('herz'); SP.hp=Math.min(SP.maxHp,SP.hp+2); flt(it.x,it.y-10,'+❤️','#ff8a9a'); }
    else if(it.art==='leben'){ sfx('leben'); SP.leben++; flt(it.x,it.y-10,'+1 Leben!','#7dff9a'); toast('💚 Extraleben gefunden!'); }
    else if(it.art==='waffe'){ sfx('item'); const f=WFELD[it.typ], erste=!SP[f]&&it.typ!=='s'; SP[f]=Math.min(3,SP[f]+1); toast((erste?'Neue Waffe: ':'Waffe verbessert: ')+waffeVon(it.typ).name+'!'+(it.typ!==SP.hand?' Wechseln im Inventar (I) oder mit Q.':''),4); waffenKnopf(); puff(it.x,it.y,['#fff','#ffd23f'],18); }
    else if(it.art==='ruestung'){ sfx('item'); SP.ruestung=Math.min(3,SP.ruestung+1); const R_=RUESTUNG[SP.ruestung]; toast('⛑️ '+R_.name+' angelegt! Du nimmst '+Math.round(R_.schutz*100)+' % weniger Schaden.',3.5); puff(it.x,it.y,['#fff',R_.hell],18); }
    else if(it.art==='schuhe'){ sfx('item'); SP.schuhe=Math.min(2,SP.schuhe+1); const S_=SCHUHE[SP.schuhe]; toast('👟 '+S_.name+' angezogen! WiKi ist '+Math.round(S_.tempo*100)+' % schneller.',3.5); puff(it.x,it.y,['#fff',S_.farbe],18); }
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
    SP.leben--; pause=true;
    if(SP.leben<=0){ gameOver(); return; }
    zeigeOverlay(`<h3>Autsch! WiKi wurde besiegt.</h3><p>Du verlierst ein Leben. Noch <b>${SP.leben}</b> ${SP.leben===1?'Leben':'Leben'} übrig.</p><p class="klein">Deine gesammelten Magiebausteine und Münzen behältst du.</p><button class="btn" id="weiter">Weiter</button>`);
    document.getElementById('weiter').onclick=()=>{ schliesseOverlay(); SP.hp=SP.maxHp; const s=mitte(M.spawn.x,M.spawn.y); pl.x=s.x; pl.y=s.y; pl.inv=2; gegner=gegner.filter(g=>Math.hypot(g.x-pl.x,g.y-pl.y)>300); pause=false; };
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
    const m=meineWaffen(); if(!art){ if(m.length<2){ toast('Du hast noch keine zweite Waffe. Im Shop gibt es Axt und Speer.',3); return; } art=m[(m.indexOf(SP.hand)+1)%m.length]; }
    SP.hand=art; sfx('npc'); waffenKnopf(); if(!pause) toast(aktWaffe().name+' in der Hand',1.6);
  }
  function waffenKnopf(){ const k=document.getElementById('kAngriff'); if(k) k.innerHTML=waffenBild(SP.hand,SP[WFELD[SP.hand]])+`<span class="lang"> ${WAFFENARTEN[SP.hand].name}</span>`; }
  function gegnerTreffen(g,schaden,kx,ky){
    g.hp-=schaden; g.inv=.3; const fest=g.g.art==='pflanze'?0:g.g.art==='golem'?.4:1; if(fest) g.knock={x:kx*fest,y:ky*fest,t:.15};
    flt(g.x,g.y-14,'-'+komma(schaden),'#fff'); puff(g.x,g.y,[g.g.farbe,'#fff'],6);
    if(g.hp<=0){ g.tot=true; sfx('gegnerTot'); puff(g.x,g.y,[g.g.farbe,g.g.dunkel,'#fff'],16);
      if(g.g.teilt&&!g.mini){ flt(g.x,g.y-26,'STRG+V!','#ffb3d9'); for(const s of [-1,1]){ const k=neuerGegner(g.typ,g.x,g.y,false,true); k.inv=.35; k.knock={x:s*170,y:zufall(-60,60),t:.2}; neueGegner.push(k); } if(g.gold) droppe(g.x,g.y,true); }
      else droppe(g.x,g.y,g.gold); } else sfx('treffer');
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
    zeigeOverlay(`<h3>💬 ${esc(n.name)}</h3><p>„Hallo, kleiner WiKi! Wenn du mir diese Frage richtig beantwortest, bekommst du eine Belohnung. Aber du hast nur einen Versuch!“</p><p><b>${esc(n.frage)}</b></p>
      ${opts.map(o=>`<button class="antwort" data-ok="${o.ok}">${esc(o.t)}</button>`).join('')}<div id="npcfb"></div>`);
    document.querySelectorAll('.antwort').forEach(b=>b.onclick=()=>{
      document.querySelectorAll('.antwort').forEach(x=>{x.disabled=true; if(x.dataset.ok==='true')x.classList.add('richtig');});
      const ok=b.dataset.ok==='true'; if(!ok) b.classList.add('falsch'); sfx(ok?'item':'falsch');
      n.fertig=true;
      let lohn='';
      if(ok){
        const f=fehlende();
        if(f.length){ const idx=wahl(f); items.push({art:'token',idx,text:L.formel.tokens[idx],x:n.x+20,y:n.y+16,t:0}); lohn='Sie lässt einen <b>✨ Magiebaustein</b> fallen. Heb ihn auf!'; }
        else { items.push({art:'coin',wert:5,x:n.x+18,y:n.y+16,t:0},{art:'coin',wert:5,x:n.x-18,y:n.y+16,t:0}); lohn='Du bekommst <b>10 Münzen</b>. Heb sie auf!'; }
        if(SP.hp<SP.maxHp) items.push({art:'herz',x:n.x,y:n.y+26,t:0});
      }
      document.getElementById('npcfb').innerHTML=`<p style="margin-top:10px">${ok?'✅ <b>Richtig!</b> '+lohn:'❌ <b>Leider falsch.</b> Diesmal gibt es keine Belohnung.'}</p><p class="klein">${esc(n.e)}</p><button class="btn" id="npcok">Weiter</button>`;
      document.getElementById('npcok').onclick=()=>{ schliesseOverlay(); pause=false; };
    });
  }
  function inventar(){
    if(ende) return;
    pause=true;
    const n=L.formel.tokens.length;
    zeigeOverlay(`<h3>🎒 Inventar</h3>
      <div class="inv"><div>💚 Leben: <b>${SP.leben}</b></div><div>❤️ Herzen: <b>${(SP.hp/2).toString().replace('.',',')} / ${SP.maxHp/2}</b></div>
      <div>${FERNKAMPF[SP.fern].icon} ${FERNKAMPF[SP.fern].name} <span class="klein">(Schaden ${FERNKAMPF[SP.fern].schaden}, ${FERNKAMPF[SP.fern].felder} Felder weit)</span></div><div>🪙 Münzen: <b>${SP.coins}</b></div>
      <div>⛑️ ${SP.ruestung?RUESTUNG[SP.ruestung].name+' <span class="klein">(−'+Math.round(RUESTUNG[SP.ruestung].schutz*100)+' % Schaden)</span>':'keine Rüstung'}</div><div>👟 ${SP.schuhe?SCHUHE[SP.schuhe].name+' <span class="klein">(+'+Math.round(SCHUHE[SP.schuhe].tempo*100)+' % Tempo)</span>':'normale Füße'}</div>
      <div>📜 Schriftrollen: <b>${SP.rollen}</b></div><div>👾 Besiegt: <b>${SP.kills}</b></div>${SP.rundum?'<div>🌀 Rundumschlag</div>':''}${SP.wasser?'<div>🌊 Wasserläufer</div>':''}${SP.tier?`<div>${BEGLEITER[SP.tier].icon} ${BEGLEITER[SP.tier].name}</div>`:''}</div>
      <p style="margin:0 0 4px"><b>Waffe wechseln</b></p>
      <div class="waffenwahl">${['s','a','p'].map(a=>{ const w=waffeVon(a), A=WAFFENARTEN[a]; return `<button data-w="${a}" class="${SP.hand===a?'an':''}" ${w?'':'disabled'}>${waffenBild(a,SP[WFELD[a]])}<span><b>${w?w.name:A.name}</b><small>${w?`Schaden ${komma(w.schaden)} · ${w.reichweite<26?'kurz':w.reichweite<45?'mittel':'lang'}${SP.hand===a?' · in der Hand':''}`:'noch nicht gefunden'}</small></span></button>`; }).join('')}</div>
      ${tastenHTML()}
      ${grafikWahl()}
      <p><b>✨ Magiebausteine (${SP.tokens.length}/${n})</b><br><span class="klein">Zauber gegen ${esc(L.boss.name)}: ${esc(L.formel.aufgabe)}</span></p>
      <div class="slots">${SP.tokens.map(t=>`<span class="slot voll">${esc(t.text)}</span>`).join('')}${Array(n-SP.tokens.length).fill('<span class="slot">?</span>').join('')}</div>
      <p class="klein">Die Bausteine sind in der Reihenfolge, in der du sie gefunden hast. Die richtige Reihenfolge musst du im Bosskampf selbst finden.</p>
      ${SP.code?`<p class="klein">Code für dieses Level: <code>${SP.code}</code></p>`:''}
      <div class="invfuss"><button class="btn" id="invzu">Weiterspielen</button><button class="btn zweit" id="invtitel">Zum Startbildschirm</button></div>`);
    document.querySelectorAll('.waffenwahl button').forEach(b=>b.onclick=()=>{ const o=document.getElementById('obox').scrollTop; waffeWechseln(b.dataset.w); inventar(); document.getElementById('obox').scrollTop=o; });
    document.getElementById('obox').classList.add('breit'); grafikKnoepfe();
    document.getElementById('invzu').onclick=()=>{ schliesseOverlay(); pause=false; };
    document.getElementById('invtitel').onclick=()=>{ if(confirm('Wirklich zum Startbildschirm? Der Fortschritt in diesem Level geht verloren.')) titel(); };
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
      if(art==='basalt'){ a.y-=22*a.s*dt; a.x+=Math.sin(a.p*2)*10*dt; }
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
      if(alleDa()){ ende=true; sfx('portal'); puff(portal.x,portal.y,['#b48cff','#fff'],30); setTimeout(()=>bossKampf(),700); }
      else if(portalHinweisT<=0){ sfx('gesperrt'); toast(`🔒 Das Portal ist versiegelt. Es fehlen noch ${L.formel.tokens.length-SP.tokens.length} Magiebausteine.`,3); portalHinweisT=3.5; }
    }
    portalHinweisT-=dt;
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
    const art=F.hind;
    if(art==='baum'||art==='tanne'){ c.fillStyle=['#ffe066','#ff8fab','#ffffff'][d-1]; c.fillRect(sx+8+v*3,sy+12,4,4); c.fillRect(sx+20,sy+20-v*2,4,4); c.fillStyle='#3e8e2a'; c.fillRect(sx+9+v*3,sy+16,2,4); }
    else if(art==='kaktus'){ c.fillStyle='#d6bd70'; c.fillRect(sx+6+v*4,sy+18,6,3); c.fillRect(sx+20,sy+9,4,2); }
    else if(art==='kristall'){ c.fillStyle=['#b48cff','#6fd3ff','#ff8fd8'][d-1]; c.fillRect(sx+12+v*2,sy+14,4,8); c.fillRect(sx+14+v*2,sy+11,2,3); }
    else if(art==='schilf'){ c.fillStyle='#3d5a2f'; c.fillRect(sx+10+v*3,sy+10,2,12); c.fillRect(sx+16,sy+14,2,8); c.fillStyle='#8a6b3a'; c.fillRect(sx+9+v*3,sy+8,4,5); }
    else if(art==='basalt'){ c.fillStyle='rgba(255,120,40,.35)'; c.fillRect(sx+8+v*4,sy+14,6,2); c.fillRect(sx+18,sy+22,8,2); }
    else if(art==='saeule'){ c.fillStyle='#ffffff'; c.fillRect(sx+6+v*4,sy+16,10,4); c.fillRect(sx+9+v*4,sy+13,5,3); }
  }
  function hindernis(sx,sy,v){
    const art=F.hind;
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
    const farben={wasser:['#3aa0e0','#5ab8f0'],tiefwasser:['#1f3a66','#2d5290'],sumpf:['#3f5a30','#506e3c'],lava:['#e8590c','#ffa94d'],himmel:['#a5d8ff','#d0ebff']}[art];
    c.fillStyle=farben[0]; c.fillRect(sx,sy,T,T);
    c.fillStyle=farben[1]; c.fillRect(sx+6+w*3,sy+10,10,3); c.fillRect(sx+16-w*3,sy+22,9,3);
    if((tx*7+ty*13+Math.floor(zeit*1.5))%17===0){ c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(sx+12,sy+14,3,3); }
    // Rand zum Ufer
    const i=ty*M.W+tx; if(M.t[i-M.W]===0){ c.fillStyle='rgba(0,0,0,.18)'; c.fillRect(sx,sy,T,4); }
    if(art==='lava'&&Math.random()<.02) puff(sx+16,sy+10,['#ffa94d','#ffd43b'],2);
  }
  function zeichneGegner(g,sx,sy){
    const G=g.g, bl=g.inv>0&&Math.floor(zeit*20)%2;
    c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(sx,sy+(['flattern','schweben','kreisen','wolke'].includes(G.art)?16:11*g.gr),11,3.5,0,0,Math.PI*2); c.fill();
    c.save(); c.translate(sx,sy);
    if(G.art==='wurm'&&g.spur.length){ for(let k=3;k>=1;k--){ const p=g.spur[Math.min(g.spur.length-1,k*7)], r=(8.5-k*1.3)*g.gr; c.fillStyle=k%2?G.dunkel:G.farbe; c.beginPath(); c.arc(p.x-g.x,p.y-g.y+3,r,0,Math.PI*2); c.fill(); } }
    if(g.gr!==1) c.scale(g.gr,g.gr);
    if(g.gold){ c.globalAlpha=.35+.2*Math.sin(zeit*6); c.fillStyle='#ffd23f'; c.beginPath(); c.arc(0,0,21,0,Math.PI*2); c.fill(); c.globalAlpha=1; }
    if(G.art==='flackern') c.globalAlpha=g.sicht??1;
    if(bl) c.globalAlpha=.5;
    if(G.art==='hopsen'){ const h=Math.max(0,Math.sin(g.t*7))*6; c.fillStyle=G.farbe; c.beginPath(); c.ellipse(0,6-h,13,10+h*.3,0,Math.PI,0); c.lineTo(13,9-h); c.lineTo(-13,9-h); c.fill(); c.fillStyle=G.dunkel; c.fillRect(-13,8-h,26,3); augen(-5,-1-h,5,-1-h); }
    else if(G.art==='flattern'){ const f=Math.sin(g.t*18)*6; c.fillStyle=G.dunkel; c.beginPath(); c.moveTo(-6,0); c.lineTo(-20,-6+f); c.lineTo(-14,6); c.fill(); c.beginPath(); c.moveTo(6,0); c.lineTo(20,-6+f); c.lineTo(14,6); c.fill(); c.fillStyle=G.farbe; c.beginPath(); c.arc(0,0,9,0,Math.PI*2); c.fill(); augen(-3,-2,3,-2); }
    else if(G.art==='schweben'){ const s=Math.sin(g.t*3)*3; c.fillStyle=G.farbe; c.beginPath(); c.arc(0,-3+s,11,Math.PI,0); c.lineTo(11,10+s); for(let k=0;k<4;k++){ c.lineTo(11-(k*2+1)*2.75,(k%2?10:6)+s); } c.lineTo(-11,10+s); c.fill(); c.strokeStyle=G.dunkel; c.lineWidth=1.5; c.stroke(); augen(-4,-3+s,4,-3+s); }
    else if(G.art==='laufen'){ const b=Math.sin(g.t*14)*2; c.fillStyle='#2b2140'; for(const k of [-8,0,8]){ c.fillRect(k-1,6+b*(k?1:-1),2,5); } c.fillStyle=G.farbe; c.beginPath(); c.ellipse(0,0,13,10,0,0,Math.PI*2); c.fill(); c.fillStyle=G.dunkel; c.fillRect(-1,-10,2,20); augen(-6,-3,6,-3); }
    else if(G.art==='seitwaerts'){ const b=Math.sin(g.t*12)*2; c.fillStyle=G.dunkel; c.fillRect(-18,-6+b,6,5); c.fillRect(12,-6-b,6,5); c.fillStyle=G.farbe; c.beginPath(); c.ellipse(0,2,13,9,0,0,Math.PI*2); c.fill(); augen(-4,-7,4,-7); }
    else if(G.art==='wurm'){ c.fillStyle=G.farbe; c.beginPath(); c.arc(0,1,10,0,Math.PI*2); c.fill(); c.strokeStyle=G.dunkel; c.lineWidth=2; c.beginPath(); c.moveTo(-4,-8); c.lineTo(-7,-15); c.moveTo(4,-8); c.lineTo(7,-15); c.stroke(); augen(-4,-3,4,-3); }
    else if(G.art==='sturm'){ const z=g.lauert>0?Math.sin(zeit*60)*1.6:0; c.translate(z,0); if(g.rollt>0) c.rotate(g.t*22);
      c.fillStyle=G.dunkel; c.beginPath(); for(let k=0;k<22;k++){ const a=k/22*Math.PI*2, r=k%2?11:(g.lauert>0||g.rollt>0?18:15.5); c.lineTo(Math.cos(a)*r,Math.sin(a)*r*.9); } c.fill();
      c.fillStyle=G.farbe; c.beginPath(); c.arc(0,1,9.5,0,Math.PI*2); c.fill(); augen(-4,-3,4,-3); if(g.lauert>0){ c.fillStyle='#e8394a'; c.font='bold 14px system-ui'; c.textAlign='center'; c.fillText('!',0,-20); } }
    else if(G.art==='skorpion'){ const b=Math.sin(g.t*12)*2, s=Math.sin(g.t*3)*2; c.fillStyle=G.dunkel; for(const k of [-8,0,8]){ c.fillRect(k-1,6+(k?b:-b),2,5); } c.strokeStyle=G.dunkel; c.lineWidth=4; c.beginPath(); c.moveTo(8,-2); c.quadraticCurveTo(22+s,-8,12+s,-19); c.stroke(); c.fillStyle='#c6ff5e'; c.beginPath(); c.arc(10+s,-20,3.4,0,Math.PI*2); c.fill();
      c.fillStyle=G.farbe; c.beginPath(); c.ellipse(-14,-1+b,5,4,0,0,Math.PI*2); c.ellipse(15,4-b,5,4,0,0,Math.PI*2); c.fill(); c.beginPath(); c.ellipse(0,1,12,9,0,0,Math.PI*2); c.fill(); augen(-5,-4,3,-4); }
    else if(G.art==='spinne'){ const b=Math.sin(g.t*3.2)>.1?Math.sin(g.t*26)*3:0; c.strokeStyle=G.dunkel; c.lineWidth=2; for(const m of [-1,1]) for(let k=0;k<4;k++){ const y=-5+k*3.4, h=(k%2?b:-b); c.beginPath(); c.moveTo(m*7,y); c.lineTo(m*14,y-6+h); c.lineTo(m*19,y+5+h); c.stroke(); }
      c.fillStyle=G.farbe; c.beginPath(); c.arc(0,1,10.5,0,Math.PI*2); c.fill(); c.fillStyle='#e8394a'; c.beginPath(); c.moveTo(-3,-9); c.lineTo(3,-9); c.lineTo(0,-5); c.fill(); augen(-4,-2,4,-2); }
    else if(G.art==='pflanze'){ const w=Math.sin(g.t*2)*2, auf=g.cd<.4?1:0; c.strokeStyle=G.dunkel; c.lineWidth=5; c.beginPath(); c.moveTo(0,12); c.quadraticCurveTo(-5+w,6,w,-3); c.stroke(); c.fillStyle=G.dunkel; c.beginPath(); c.ellipse(-9,10,8,3.5,.4,0,Math.PI*2); c.ellipse(9,10,8,3.5,-.4,0,Math.PI*2); c.fill();
      c.translate(w,0); c.fillStyle='#ffd23f'; for(let k=0;k<8;k++){ const a=k/8*Math.PI*2+g.t*.3; c.beginPath(); c.arc(Math.cos(a)*11,-8+Math.sin(a)*11,4,0,Math.PI*2); c.fill(); } c.fillStyle=G.farbe; c.beginPath(); c.arc(0,-8,10.5,0,Math.PI*2); c.fill(); augen(-4,-12,4,-12); c.fillStyle='#3a0f1c'; c.beginPath(); c.ellipse(0,-4,auf?5:4,auf?5:1.5,0,0,Math.PI*2); c.fill(); }
    else if(G.art==='kreisen'){ const s=Math.sin(g.t*4)*3; const gr=c.createRadialGradient(0,s,2,0,s,20); gr.addColorStop(0,'#fff'); gr.addColorStop(.35,G.farbe); gr.addColorStop(1,'rgba(122,215,255,0)'); c.fillStyle=gr; c.beginPath(); c.arc(0,s,20,0,Math.PI*2); c.fill(); c.strokeStyle='#fff'; c.lineWidth=2; c.beginPath(); c.arc(0,s,12,g.t*5,g.t*5+4.2); c.stroke(); augen(-3.5,-2+s,3.5,-2+s); }
    else if(G.art==='golem'){ const b=Math.sin(g.t*5)*1.5; c.fillStyle=G.dunkel; rundRect(c,-15,-4+b,6,13,2); c.fill(); rundRect(c,9,-4-b,6,13,2); c.fill(); c.fillRect(-8,8,6,5); c.fillRect(2,8,6,5); c.fillStyle=G.farbe; rundRect(c,-10,-13,20,22,3); c.fill(); c.strokeStyle=G.dunkel; c.lineWidth=1.5; c.beginPath(); c.moveTo(-10,-1); c.lineTo(-3,-1); c.lineTo(0,-5); c.moveTo(10,-7); c.lineTo(5,-10); c.stroke(); augen(-4,-7,4,-7); }
    else if(G.art==='springen'){ const h=(g.sprung||0)*13, d=h>1?1:0; c.translate(0,-h); c.fillStyle=G.dunkel; c.beginPath(); c.ellipse(-11,7+d*4,6,3.5,d*.8,0,Math.PI*2); c.ellipse(11,7+d*4,6,3.5,-d*.8,0,Math.PI*2); c.fill(); c.fillStyle=G.farbe; c.beginPath(); c.ellipse(0,1,13,9-d,0,0,Math.PI*2); c.fill(); c.beginPath(); c.arc(-6,-8,4.5,0,Math.PI*2); c.arc(6,-8,4.5,0,Math.PI*2); c.fill(); augen(-6,-8,6,-8); c.fillStyle='rgba(255,255,255,.25)'; c.beginPath(); c.ellipse(0,5,8,4,0,0,Math.PI*2); c.fill(); }
    else if(G.art==='wolke'){ const s=Math.sin(g.t*3)*3, zorn=g.cd<.5; c.fillStyle=G.dunkel; c.beginPath(); c.arc(-9,2+s,8.5,0,Math.PI*2); c.arc(9,2+s,8.5,0,Math.PI*2); c.arc(0,-3+s,11.5,0,Math.PI*2); c.fill(); c.fillStyle=zorn?'#c9d3e6':G.farbe; c.beginPath(); c.arc(-9,1+s,7.5,0,Math.PI*2); c.arc(9,1+s,7.5,0,Math.PI*2); c.arc(0,-4+s,10.5,0,Math.PI*2); c.fill(); augen(-4,-6+s,4,-6+s); }
    else if(G.art==='flackern'){ const z=Math.sin(g.t*13)*2; for(const [f,k] of [[G.dunkel,1],[G.farbe,.78],['#ffe066',.5]]){ c.fillStyle=f; c.beginPath(); c.moveTo(-12*k,9); c.quadraticCurveTo(-15*k,-4*k,-6*k,-9*k+z); c.quadraticCurveTo(-4*k,-5,0,-19*k-z+2); c.quadraticCurveTo(4*k,-5,7*k,-10*k-z); c.quadraticCurveTo(15*k,-3*k,12*k,9); c.fill(); } augen(-4,0,4,0); }
    if(g.gold){ c.fillStyle='#ffd23f'; c.beginPath(); c.moveTo(-8,-15); c.lineTo(-8,-23); c.lineTo(-4,-19); c.lineTo(0,-25); c.lineTo(4,-19); c.lineTo(8,-23); c.lineTo(8,-15); c.fill(); }
    c.globalAlpha=1; if(G.art==='sturm'&&g.rollt>0) c.rotate(-g.t*22);
    c.font='bold 8px Consolas,monospace'; c.textAlign='center'; c.textBaseline='middle'; const HELL={schweben:'#5b6577',wolke:'#46608a',kreisen:'#0b3a63',flackern:'#7a1010'}, HOCH={flattern:11,pflanze:14,golem:4,springen:4,wolke:5,flackern:7,kreisen:7};
    c.fillStyle=HELL[G.art]||'#fff'; if(G.art==='flackern') c.globalAlpha=g.sicht??1; c.fillText(G.text,0,HOCH[G.art]??5); c.globalAlpha=1;
    if(g.hp<g.maxhp){ c.fillStyle='#300'; c.fillRect(-12,-20,24,3); c.fillStyle='#ff5f5f'; c.fillRect(-12,-20,24*g.hp/g.maxhp,3); }
    c.restore();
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
    if(!n.fertig&&Math.hypot(n.x-pl.x,n.y-pl.y)<46){ c.fillStyle='rgba(255,255,255,.95)'; rundRect(c,sx-72,sy-66,144,20,6); c.fill(); c.fillStyle='#217346'; c.font='bold 10px system-ui'; c.fillText('Leertaste / ⚔️: Sprechen',sx,sy-56); }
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
      c.fillStyle='#fff'; c.font='bold 10px system-ui'; c.textAlign='center'; c.fillText('BOSS',sx,sy-32);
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
      const alpha=Math.min(1,a.l)*0.9; c.globalAlpha=alpha;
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
      c.font='11px system-ui'; c.fillStyle='#cfd8e6'; c.fillText('⚪ WiKi   🔴 Monster   🟡 Bewohner   🟣 Portal   ·   M / 🗺️ schließt die Karte',VW/2,y0+h+14);
    }
  }
  function zeichneHUD(){
    c.fillStyle='rgba(15,22,36,.82)'; c.fillRect(0,0,VW,HUDH);
    for(let i=0;i<SP.maxHp/2;i++){ const f=Math.max(0,Math.min(1,(SP.hp-i*2)/2)); herzZeichnen(c,8+i*17,8,f); }
    let x=12+SP.maxHp/2*17+8;
    c.font='bold 13px system-ui'; c.textBaseline='middle'; c.textAlign='left';
    const feld=(txt,farbe='#fff')=>{ c.fillStyle=farbe; c.fillText(txt,x,15); x+=c.measureText(txt).width+16; };
    c.drawImage(SPRITES.froh,x,4,18,21); x+=20; feld('×'+SP.leben,'#7dff9a');
    feld('🪙 '+SP.coins,'#ffd23f');
    { const w=aktWaffe(); c.save(); c.translate(x+2,22); c.rotate(-Math.PI/4); c.scale(.55,.55); waffeZeichnen(c,w.art,w.farbe,30); c.restore(); x+=24; if(VW>=500) feld(w.name,'#dbe4f0'); }
    feld('✨ '+SP.tokens.length+'/'+L.formel.tokens.length,alleDa()?'#7dff9a':'#d7c4ff');
    if(VW>=500){ if(SP.ruestung) feld('⛑️','#fff'); if(SP.schuhe) feld('👟','#fff'); }
    // Feuerball-Ladeanzeige
    const lade=(icon,farbe,fb)=>{ c.fillStyle=farbe; c.beginPath(); c.moveTo(x+8,15); c.arc(x+8,15,9,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-fb)); c.fill(); c.fillStyle=fb>0?'#555':'#fff'; c.font='10px system-ui'; c.textAlign='center'; c.fillText(icon,x+8,16); c.textAlign='left'; x+=24; };
    lade(FERNKAMPF[SP.fern].icon,'#ff9f1c',Math.max(0,pl.feuerCool)/FERNKAMPF[SP.fern].cool); if(SP.rundum) lade('🌀','#8ff0e2',Math.max(0,pl.rundCool)/RUNDUM_COOL);
    c.textAlign='right'; c.fillStyle='#9fb0c8'; c.font='bold 11px system-ui'; for(const n of ['Level '+(SP.level+1)+': '+L.name,'Level '+(SP.level+1)]) if(x+c.measureText(n).width+14<VW){ c.fillText(n,VW-8,15); break; }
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
        if(Q==='kristall') m.licht(X,Y,26,95,LICHT.kristall[a],1.25); else if(Q==='basalt'&&a%2===0) m.licht(X,Y,20,70,[1,.45,.12],.6); else if(Q==='tanne'&&a===2) m.licht(X,Y,8,62,[.3,.9,1],.7); else if(Q==='saeule'&&a===3) m.licht(X,Y,40,85,[1,.85,.5],.55); else if(Q==='schilf'&&a===2) m.licht(X,Y,8,60,[.95,.9,.3],.5); }
      else if(v===0&&M.deko[i]){ const X=x+jitter(i,0), Y=y+6+jitter(i,1); z.push([Y-6,()=>m.sprite('d_'+Q,(M.deko[i]-1)*2+a%2,X,Y,{schatten:.45,wurf:0})]); }
      else if(v===2&&L.farben.fluessig==='lava'&&(tx+ty*3)%5===0) m.licht(x,y,10,105,[1,.42,.12],.5); }
    { const o=alleDa(), y=portal.y+20; z.push([y-16,()=>{ m.sprite(o?'portal_auf':'portal_zu',0,portal.x,y); if(o) for(let k=0;k<14;k++){ const a=zeit*2.4+k*.45, r=16-((zeit*9+k*1.2)%16); m.punkt(portal.x+Math.cos(a)*r,y,[.75,.55,1],2.4,1,21+Math.sin(a)*r*1.1); } }]); if(o) m.licht(portal.x,portal.y+30,20,170,[.62,.35,1],1.5); }
    for(const it of items){ const h=5+Math.sin(it.t*4)*3, y=it.y+9; if(it.art!=='token'&&it.t>20&&Math.floor(it.t*8)%2) continue;
      z.push([y,()=>{ if(it.art==='token'){ m.sprite('token',0,it.x,y,{h}); m.licht(it.x,y,20,90,[.7,.45,1],1); }
        else if(it.art==='coin') m.sprite('muenze',it.t*10,it.x,y,{h,gross:it.wert>1?1.35:1}); else if(it.art==='herz') m.sprite('herz',0,it.x,y,{h});
        else if(it.art==='leben'){ m.sprite('w_su',zeit*4,it.x,y,{h,gross:.7}); m.licht(it.x,y,16,60,[.4,1,.6],.9); }
        else { m.licht(it.x,y,18,70,[1,.85,.4],.9); if(it.art==='ruestung') m.sprite('i_ruest'+Math.min(3,SP.ruestung+1),0,it.x,y+10,{h}); else if(it.art==='schuhe') m.sprite('i_schuh'+Math.min(2,SP.schuhe+1),0,it.x,y,{h}); else m.sprite(it.typ+Math.min(3,SP[WFELD[it.typ]]+1),0,it.x-10,y,{h:h+2,dreh:-Math.PI/4}); } }]); }
    npcs.forEach((n,i)=>{ const y=n.y+12; z.push([y,()=>{ m.sprite('npc'+(SP.level*2+i),zeit*3+i,n.x,y,{flip:pl.x<n.x}); if((SP.level*2+i)%3===0) m.licht(n.x+(pl.x<n.x?-13:13),y+4,34,80,[1,.85,.4],.8); }]); });
    for(const g of gegner){ const G=g.g, A=G.art, y=g.y+11, bl=g.inv>0&&!g.tot?Math.max(0,Math.min(1,g.inv*3.2)):0, fl=pl.x<g.x, gr=g.gr/(A==='golem'?1.4:1), o={flip:fl,blitz:bl,gross:gr};
      if(g.gold){ o.farbe=[1.35,1.15,.5]; o.leucht=.12; m.licht(g.x,y,16,75,[1,.8,.3],.9); }
      let name=g.typ, f=g.t*({flattern:15,golem:5,schweben:6,kreisen:9,flackern:12,wolke:5,laufen:12,seitwaerts:11,spinne:14}[A]||9);
      if(A==='sturm'){ if(g.rollt>0){ name='igel_rollt'; f=g.t*22; } else if(g.lauert>0){ name='igel_lauert'; o.leucht=.1+.1*Math.sin(zeit*40); } }
      else if(A==='springen'&&g.sprung>.12){ name='kroete_sprung'; f=g.sprung>.55?1:0; o.h=g.sprung*15; }
      else if(A==='pflanze'&&g.cd<.4) name='pflanze_auf'; else if(A==='wolke'&&g.cd<.5) name='wolke_zorn';
      else if(A==='flackern') o.sicht=g.sicht??1; else if(A==='schweben') o.sicht=.86;
      if(A==='spinne'&&Math.sin(g.t*3.2)<=.1) f=0;
      if(A==='kreisen') m.licht(g.x,y,20,95,[.35,.75,1],1.1); if(A==='flackern') m.licht(g.x,y,18,110,[1,.5,.15],1.3*(g.sicht??1)); if(A==='skorpion') m.licht(g.x+(fl?8:-8),y,34,45,[.7,1,.25],.6);
      z.push([y,()=>{ if(A==='wurm') for(let k=3;k>=1;k--) if(g.spur.length){ const p=g.spur[Math.min(g.spur.length-1,k*7)]; m.sprite('wurmteil',k-1,p.x,p.y+11,{blitz:bl,gross:gr,basis:y-p.y-11,farbe:o.farbe}); } m.sprite(name,f,g.x,y,o); }]); }
    // WiKi
    { const y=pl.y+11, w=aktWaffe(), wn=w.art+SP[WFELD[w.art]], lauf=Math.hypot((keys.r?1:0)-(keys.l?1:0),(keys.d?1:0)-(keys.u?1:0))>0||joy, blink=pl.inv>0&&pl.inv<50&&Math.floor(zeit*12)%2===0;
      let r=pl.dir.y<0?'h':pl.dir.y>0?'u':'s', fl=pl.dir.x<0; if(pl.rund>0) [r,fl]=[['s',false],['u',false],['s',true],['h',false]][Math.floor((1-pl.rund/.42)*8)%4];
      const art=pl.autsch>0?'a':lauf?'l':'s', f=lauf?pl.anim*11:zeit*4, bo=[]; bo.push(()=>{ const o={flip:fl,schatten:pl.nass?.5:1}; if(art==='s'&&r!=='h'&&zeit%3.4<.12) m.sprite('w_z'+r,0,pl.x,y,o); else m.sprite('w_'+art+r,f,pl.x,y,o); const u={flip:fl,schatten:0,wurf:0}, k=art==='l'?'l':'s'; if(SP.schuhe) m.sprite('f'+SP.schuhe+'_'+k+r,f,pl.x,y,u); if(SP.ruestung) m.sprite('r'+SP.ruestung+'_'+k+r,f,pl.x,y,u); });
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
    m.fertig();
    /* Darüber: Schrift und Balken */
    c.setTransform(2,0,0,2,0,0); c.clearRect(0,0,VW,VH); c.textAlign='center'; c.textBaseline='middle';
    const schrift=(t,x,y,f='#fff',g=9)=>{ c.font='bold '+g+'px system-ui'; c.lineWidth=3; c.lineJoin='round'; c.strokeStyle='rgba(8,6,20,.85)'; c.strokeText(t,x,y); c.fillStyle=f; c.fillText(t,x,y); };
    if(pl.schlag>0&&aktWaffe().art!=='p'||pl.rund>0){ const w=aktWaffe(), x=pl.x-kamX, y=pl.y-kamY, ru=pl.rund>0, t=ru?1-pl.rund/.42:1-pl.schlag/.22, q=w.art==='a'?1.6:1.2, b=Math.atan2(pl.dir.y,pl.dir.x), a=ru?b+t*Math.PI*2:b-q+t*q*2, r=w.reichweite+(ru?20:12), len=ru?Math.min(t*Math.PI*2,3.4):t*q*2; for(let k=0;k<7;k++){ const u=k/7; c.strokeStyle=`rgba(${ru?'150,245,230':'255,250,225'},${(1-u)*.5})`; c.lineWidth=(1-u)*11; c.beginPath(); c.ellipse(x,y,r-5,(r-5)*.86,0,a-len*(u+1/7),a-len*u); c.stroke(); } }
    if(tier&&tier.angriff>0&&tier.kampf==='stampfen'){ const f=1-tier.angriff/.45; if(f>.45){ c.strokeStyle='rgba(255,235,200,'+(1.5-f*1.5)+')'; c.lineWidth=4; c.beginPath(); c.ellipse(tier.x-kamX,tier.y+9-kamY,(f-.4)*tier.weite*1.7,(f-.4)*tier.weite*1.1,0,0,Math.PI*2); c.stroke(); } }
    if(pl.nass){ c.lineWidth=1.5; for(let k=0;k<2;k++){ const r=(zeit*1.4+k*.5)%1; c.strokeStyle='rgba(255,255,255,'+(.8-r*.8)+')'; c.beginPath(); c.ellipse(pl.x-kamX,pl.y+12-kamY,10+r*14,4+r*5,0,0,Math.PI*2); c.stroke(); } }
    for(const g of gegner){ const x=g.x-kamX, y=g.y-kamY; if(x<-40||y<0||x>VW+40||y>VH+40) continue; if(!(g.rollt>0)) schrift(g.g.text,x,y+19,'#ffe9c4',7.5); if(g.hp<g.maxhp){ const h=(g.g.art==='golem'?34:27)*(g.gold?1.2:1); c.fillStyle='rgba(8,6,20,.85)'; c.fillRect(x-14,y-h-1,28,5); c.fillStyle='#ff4d5e'; c.fillRect(x-13,y-h,26*Math.max(0,g.hp/g.maxhp),3); } if(g.lauert>0) schrift('!',x,y-30,'#ff4d5e',18); }
    for(const it of items) if(it.art==='token') schrift(it.text,it.x-kamX,it.y-13-kamY-Math.sin(it.t*4)*3,'#fff',10);
    for(const n of npcs){ const x=n.x-kamX, y=n.y-kamY; schrift(n.name,x,y+22); if(!n.fertig){ schrift('!',x,y-48+Math.sin(zeit*4)*2,'#ffd23f',22); if(Math.hypot(n.x-pl.x,n.y-pl.y)<46){ c.fillStyle='rgba(255,255,255,.95)'; rundRect(c,x-72,y-84,144,20,6); c.fill(); c.fillStyle='#217346'; c.font='bold 10px system-ui'; c.fillText('Leertaste / Waffe: Sprechen',x,y-74); } } }
    if(alleDa()) schrift('BOSS',portal.x-kamX,portal.y-46-kamY,'#e0ccff',12);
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
    if(!pause&&!ende) update(dt);
    else if(!ende){ /* Pause: Stimmung weiterzeichnen */ }
    zeichne();
    raf=requestAnimationFrame(schleife);
  }
  toast(`✨ Sammle ${L.formel.tokens.length} Magiebausteine! Monster und Bewohner mit „!“ haben sie.`,5);
  raf=requestAnimationFrame(schleife);
  grafikAnwenden();
  laufend={ grafikAnwenden, stopp(){ aktiv=false; cancelAnimationFrame(raf); if(maler){ maler.weg(); maler=null; } }, intern:{get maler(){return maler;},get geschosse(){return geschosse;},tier,feuerball,rundumschlag,waffeWechseln,inventar,neuerGegner,droppe,get schuesse(){return feindSchuesse;},get grosseKarte(){return grosseKarte;},erkundet,pl,keys,get gegner(){return gegner;},get items(){return items;},npcs,portal,M,angriff,alleDa,get zeit(){return zeit;},get pause(){return pause;},setPause:v=>pause=v} };
  document.getElementById('buehne').scrollIntoView({behavior:'smooth',block:'center'});
}

/* =====================================================================
   BOSSKAMPF
   ===================================================================== */
let kampfRaf=null;
function bossZeichnen(c,b,t,treffer,lacht){
  const W=c.canvas.width, H=c.canvas.height;
  c.clearRect(0,0,W,H);
  const cx=W/2, cy=H/2+18+Math.sin(t*2)*5, r=58;
  const hell=(f,a)=>{ const n=parseInt(f.slice(1),16); let R=(n>>16)+a,G=((n>>8)&255)+a,B=(n&255)+a; const k=v=>Math.max(0,Math.min(255,v)); return `rgb(${k(R)},${k(G)},${k(B)})`; };
  c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(cx,H-14,r*.9,10,0,0,Math.PI*2); c.fill();
  if(b.extra==='umhang'){ c.fillStyle='#8b1e3f'; c.beginPath(); c.moveTo(cx-r*.8,cy-r*.5); c.quadraticCurveTo(cx-r*1.5,cy+r,cx-r*.6,cy+r*1.05); c.lineTo(cx+r*.6,cy+r*1.05); c.quadraticCurveTo(cx+r*1.5,cy+r,cx+r*.8,cy-r*.5); c.fill(); }
  if(b.extra==='fluegel'){ const f=Math.sin(t*25)*8; c.fillStyle='rgba(220,240,255,.75)'; c.beginPath(); c.ellipse(cx-r*.9,cy-r*.6+f*.3,r*.55,r*.3,-0.5+f*.02,0,Math.PI*2); c.fill(); c.beginPath(); c.ellipse(cx+r*.9,cy-r*.6+f*.3,r*.55,r*.3,0.5-f*.02,0,Math.PI*2); c.fill(); }
  // Arme
  const winke=Math.sin(t*3)*0.4;
  c.strokeStyle=hell(b.farbe,-40); c.lineWidth=12; c.lineCap='round';
  c.beginPath(); c.moveTo(cx-r*.85,cy+5); c.lineTo(cx-r*1.3,cy-15+winke*20); c.stroke();
  c.beginPath(); c.moveTo(cx+r*.85,cy+5); c.lineTo(cx+r*1.3,cy+20-winke*20); c.stroke();
  // Körper
  c.fillStyle=treffer>0?'#ffffff':b.farbe; c.beginPath(); c.ellipse(cx,cy,r,r*.95,0,0,Math.PI*2); c.fill();
  c.lineWidth=4; c.strokeStyle=hell(b.farbe,-60); c.stroke();
  if(b.hut==='fuehler'||b.extra==='fluegel'){ c.fillStyle='rgba(0,0,0,.25)'; for(let k=0;k<3;k++){ c.fillRect(cx-r*.95,cy+r*.15+k*16-r*.2,r*1.9,6); } }
  // Bauch
  c.fillStyle=hell(b.farbe,60); c.beginPath(); c.ellipse(cx,cy+r*.38,r*.5,r*.38,0,0,Math.PI*2); c.fill();
  c.fillStyle=hell(b.farbe,-80); c.font=`bold ${b.bauch.length>2?18:26}px Consolas,monospace`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(b.bauch,cx,cy+r*.4);
  // Augen
  const blick=Math.sin(t*.9)*4;
  for(const s of [-1,1]){
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(cx+s*20,cy-r*.28,13,15,0,0,Math.PI*2); c.fill();
    c.fillStyle='#1b1b1b'; c.beginPath(); c.arc(cx+s*20+blick,cy-r*.24,6,0,Math.PI*2); c.fill();
    c.fillStyle='#fff'; c.fillRect(cx+s*20+blick-3,cy-r*.3,3,3);
    c.strokeStyle='#1b1b1b'; c.lineWidth=5; c.beginPath(); c.moveTo(cx+s*8,cy-r*.5+(lacht?-4:0)); c.lineTo(cx+s*32,cy-r*.62-(treffer>0?-8:4)); c.stroke();
  }
  if(b.extra==='monokel'){ c.strokeStyle='#d4a400'; c.lineWidth=3; c.beginPath(); c.arc(cx+20,cy-r*.28,16,0,Math.PI*2); c.stroke(); c.beginPath(); c.moveTo(cx+34,cy-r*.2); c.quadraticCurveTo(cx+48,cy+10,cx+40,cy+30); c.stroke(); }
  // Mund
  c.fillStyle='#5a1020';
  if(treffer>0){ c.beginPath(); c.ellipse(cx,cy+r*.05,12,9,0,0,Math.PI*2); c.fill(); }
  else { c.beginPath(); c.moveTo(cx-24,cy-2); c.quadraticCurveTo(cx,cy+(lacht?30:20),cx+24,cy-2); c.closePath(); c.fill(); c.fillStyle='#fff'; c.fillRect(cx-14,cy-1,6,6); c.fillRect(cx+8,cy-1,6,6); }
  if(b.extra==='schnurrbart'){ c.fillStyle='#3b2a1a'; c.beginPath(); c.ellipse(cx-13,cy-8,14,5,0.3,0,Math.PI*2); c.ellipse(cx+13,cy-8,14,5,-0.3,0,Math.PI*2); c.fill(); }
  if(b.extra==='kette'){ c.strokeStyle='#9aa7b8'; c.lineWidth=4; for(let k=-3;k<=3;k++){ c.beginPath(); c.ellipse(cx+k*15,cy+r*.75+Math.abs(k)*-3,7,5,0,0,Math.PI*2); c.stroke(); } }
  // Hüte
  const top=cy-r*.92;
  if(b.hut==='krone'){ c.fillStyle='#ffd23f'; c.beginPath(); c.moveTo(cx-34,top+6); c.lineTo(cx-34,top-22); c.lineTo(cx-17,top-8); c.lineTo(cx,top-28); c.lineTo(cx+17,top-8); c.lineTo(cx+34,top-22); c.lineTo(cx+34,top+6); c.closePath(); c.fill(); c.fillStyle='#e8394a'; c.beginPath(); c.arc(cx,top-4,5,0,Math.PI*2); c.fill(); }
  if(b.hut==='sombrero'){ c.fillStyle='#c98b2a'; c.beginPath(); c.ellipse(cx,top+4,r*1.25,12,0,0,Math.PI*2); c.fill(); c.beginPath(); c.ellipse(cx,top-10,26,22,0,Math.PI,0); c.fill(); c.fillStyle='#e8394a'; c.fillRect(cx-26,top-6,52,6); }
  if(b.hut==='zylinder'){ c.fillStyle='#1b1b1b'; c.fillRect(cx-24,top-40,48,42); c.beginPath(); c.ellipse(cx,top+2,40,8,0,0,Math.PI*2); c.fill(); c.fillStyle='#b23a2e'; c.fillRect(cx-24,top-10,48,7); }
  if(b.hut==='tiara'){ c.fillStyle='#c9d6ea'; c.beginPath(); c.moveTo(cx-26,top+8); c.quadraticCurveTo(cx,top-26,cx+26,top+8); c.lineTo(cx+20,top+10); c.quadraticCurveTo(cx,top-12,cx-20,top+10); c.fill(); c.fillStyle='#b48cff'; c.beginPath(); c.arc(cx,top-10,6,0,Math.PI*2); c.fill(); }
  if(b.hut==='fuehler'){ c.strokeStyle='#1b1b1b'; c.lineWidth=4; for(const s of [-1,1]){ c.beginPath(); c.moveTo(cx+s*12,top+8); c.quadraticCurveTo(cx+s*22,top-24,cx+s*32,top-26); c.stroke(); c.fillStyle='#1b1b1b'; c.beginPath(); c.arc(cx+s*32,top-26,6,0,Math.PI*2); c.fill(); } }
  if(b.hut==='helm'){ c.fillStyle='#7d8a99'; c.beginPath(); c.ellipse(cx,top+12,r*.75,28,0,Math.PI,0); c.fill(); c.fillStyle='#5b6577'; c.fillRect(cx-4,top-18,8,30); c.fillStyle='#e8394a'; c.beginPath(); c.ellipse(cx,top-20,8,12,0,0,Math.PI*2); c.fill(); }
}

function tabelleBoss(t){
  if(!t) return '';
  return `<div class="btab"><table><tr><th></th>${t.kopf.map(k=>`<th>${k}</th>`).join('')}</tr>${t.zeilen.map((z,i)=>`<tr><th>${i+1}</th>${z.map(v=>`<td class="${v==='?'?'ziel':''}">${v==='?'?'?':esc(v)}</td>`).join('')}</tr>`).join('')}</table></div>`;
}
const MODI={
  einfach:{name:'Einfach', farbe:'#2f9e44', icon:'🟢', lohn:20, text:'Multiple-Choice-Fragen beantworten'},
  mittel:{name:'Mittel', farbe:'#e8a400', icon:'🟡', lohn:40, text:'Formel bauen – die Hälfte der Bausteine ist schon vorgegeben'},
  schwer:{name:'Schwer', farbe:'#e03131', icon:'🔴', lohn:60, text:'die ganze Formel selbst bauen'}
};
function bossKampf(){
  stoppeAlles();
  const L=WELTEN[SP.level], B={...WELTEN[SP.level].boss}, n=L.formel.tokens.length;
  B.hp=Math.round(2.2*(14+3*n)); SP.hp=SP.maxHp; SP.schadenRest=0; musik(L.finale?'finale':'boss');
  const K={hp:B.hp,phase:'intro',modus:null,gebaut:[],vorgabe:new Set(),start:0,treffer:0,lacht:0,t:0,fehlerRunde:0,fragen:[],frageNr:0};
  app.innerHTML=`
  <div class="kampf" id="kampf">
    <div class="kopf">${tonKnopf()}<b>${esc(B.name)}</b><span class="klein" style="color:#cbb8ff">${esc(B.titel)}</span><div class="hpbar"><div id="bosshp" style="width:100%"></div></div><span id="bosshpz" class="timer"></span></div>
    <div class="arena"><canvas id="bcv" width="360" height="230"></canvas></div>
    <div class="blase" id="blase"></div>
    <div class="status" id="status"></div>
    <div class="zauber" id="zauber"></div>
  </div>`;
  const bc=document.getElementById('bcv').getContext('2d');
  const blase=document.getElementById('blase'), zauber=document.getElementById('zauber');
  const status=()=>{ let h=''; for(let i=0;i<SP.maxHp/2;i++){ const f=Math.max(0,Math.min(1,(SP.hp-i*2)/2)); h+=f>=1?'❤️':(f>=.5?'💔':'🖤'); }
    document.getElementById('status').innerHTML=`<span>WiKi: ${h}</span><span>💚 ×${SP.leben}</span>${SP.rollen&&K.modus!=='einfach'?`<span>📜 ×${SP.rollen}</span>`:''}${K.modus?`<span style="color:${MODI[K.modus].farbe}">${MODI[K.modus].icon} ${MODI[K.modus].name}</span>`:''}`;
    document.getElementById('bosshp').style.width=Math.max(0,K.hp/B.hp*100)+'%'; document.getElementById('bosshpz').textContent=Math.max(0,K.hp)+' / '+B.hp; };
  const sag=(t)=>{ blase.textContent=t; };
  const schuettle=()=>{ const k=document.getElementById('kampf'); k.classList.remove('schuetteln'); void k.offsetWidth; k.classList.add('schuetteln'); };
  function anim(ts){ K.t=ts/1000; if(K.treffer>0)K.treffer-=1/60; if(K.lacht>0)K.lacht-=1/60;
    if(B.kalkulon){ bc.clearRect(0,0,360,230); figurKalkulon(bc,180,142+(K.treffer>0?Math.sin(K.t*60)*4:0),0.72,K.treffer>0?'wut':(K.lacht>0?'lacht':'wut'),K.t); if(K.treffer>0){ bc.fillStyle='rgba(255,255,255,.35)'; bc.fillRect(0,0,360,230);} }
    else bossZeichnen(bc,B,K.t,K.treffer,K.lacht>0);
    if(K.phase==='spieler'){ const el=document.getElementById('timer'); if(el) el.textContent='⏱ '+((performance.now()-K.start)/1000).toFixed(1).replace('.',',')+' s'; }
    kampfRaf=requestAnimationFrame(anim); }
  kampfRaf=requestAnimationFrame(anim);
  document.onkeydown=e=>{ if((e.code==='Enter'||e.code==='Space')&&document.getElementById('kweiter')){ e.preventDefault(); document.getElementById('kweiter').click(); } };

  function intro(){
    K.phase='intro'; K.lacht=2; sag(B.intro); status();
    zauber.innerHTML=`<p style="margin:0 0 6px">❤️ Vor dem Kampf hast du neue Kraft getankt: volle Herzen!</p>
      <p style="margin:0 0 8px"><b>Wie schwer soll der Kampf werden?</b></p>
      <div class="modi">${Object.entries(MODI).map(([k,m])=>`<button class="modus" data-m="${k}" style="border-color:${m.farbe}"><span class="mi">${m.icon}</span><span><b>${m.name}</b><br><span class="klein" style="color:#ddd">${m.text}</span></span><span class="ml">+${m.lohn} 🪙</span></button>`).join('')}</div>`;
    document.querySelectorAll('.modus').forEach(b=>b.onclick=()=>{ K.modus=b.dataset.m; sfx('richtig'); vorbereiten(); });
  }
  function vorbereiten(){
    status();
    if(K.modus==='einfach'){
      K.fragen=mische(L.mc); K.frageNr=0;
      zauber.innerHTML=`<p>🟢 <b>Einfach:</b> Beantworte die Fragen. Jede richtige Antwort trifft ${esc(B.name)}, je schneller, desto stärker. Eine falsche Antwort kostet dich ½ Herz.</p><button class="btn" id="kweiter">Los!</button>`;
    } else {
      zauber.innerHTML=`<p>🪄 <b>Dein Zauber:</b> ${esc(L.formel.aufgabe)}</p>${tabelleBoss(L.formel.tabelle)}
        <p class="klein" style="color:#ddd">${K.modus==='mittel'?'🟡 Die Hälfte der Bausteine steht schon an der richtigen Stelle. Tippe die fehlenden in der richtigen Reihenfolge an.':'🔴 Tippe alle Bausteine in der richtigen Reihenfolge an.'} Je schneller, desto mehr Schaden! Ein falscher Baustein kostet ½ Herz.${SP.rollen?` Deine 📜 Schriftrollen zeigen die Position von ${Math.min(SP.rollen,n)} Bausteinen.`:''}</p>
        <button class="btn" id="kweiter">Kampf beginnen!</button>`;
    }
    document.getElementById('kweiter').onclick=spielerZug;
  }
  function spielerZug(){
    K.phase='spieler'; K.fehlerRunde=0;
    sag(wahl(['Na los, zeig mal, was du kannst … falls du überhaupt was kannst!','Ich warte … und warte … und gähne!','Tick, tack! Meine Pause ist gleich vorbei!','Formel? Du kannst ja nicht mal eine Zelle markieren!']));
    if(K.modus==='einfach') return frageZug();
    K.gebaut=[]; K.vorgabe=new Set();
    if(K.modus==='mittel'){ mische([...Array(n).keys()]).slice(0,Math.floor(n/2)).forEach(i=>K.vorgabe.add(i)); }
    const offen=[...Array(n).keys()].filter(i=>!K.vorgabe.has(i));
    const knoepfe=mische([...offen.map(i=>({t:L.formel.tokens[i],i})),...L.formel.ablenker.map(t=>({t,i:-1}))]);
    const hinweise=Math.min(SP.rollen,n);
    zauber.innerHTML=`<p style="margin:0">🪄 <b>${esc(L.formel.aufgabe)}</b></p>${tabelleBoss(L.formel.tabelle)}
      <div class="fxl"><div class="fx">fx</div><div class="in" id="gebaut"></div></div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><span class="timer" id="timer">⏱ 0,0 s</span><span class="klein" style="color:#ddd">noch <b id="rest">${offen.length}</b> Bausteine</span></div>
      <div class="bausteine">${knoepfe.map(k=>`<button class="baustein" data-t="${esc(k.t)}" data-i="${k.i}">${esc(k.t)}${k.i>=0&&k.i<hinweise?`<span class="nr">${k.i+1}</span>`:''}</button>`).join('')}</div>
      <div class="meldung" id="kmeld"></div>`;
    zeigeFormel();
    K.start=performance.now();
    document.querySelectorAll('.baustein').forEach(b=>b.onclick=()=>klick(b));
  }
  const naechster=()=>{ for(let i=0;i<n;i++) if(!K.vorgabe.has(i)&&!K.gebaut.includes(i)) return i; return -1; };
  function zeigeFormel(){
    const g=document.getElementById('gebaut'), nx=naechster();
    g.innerHTML=L.formel.tokens.map((t,i)=>K.vorgabe.has(i)?`<span class="vorgabe">${esc(t)}</span>`:(K.gebaut.includes(i)?`<span>${esc(t)}</span>`:`<span class="luecke${i===nx?' jetzt':''}">${'_'.repeat(Math.max(2,Math.min(4,t.length)))}</span>`)).join('');
  }
  function klick(b){
    if(K.phase!=='spieler'||b.disabled) return;
    const nx=naechster(), soll=L.formel.tokens[nx];
    if(b.dataset.t===soll){
      sfx('richtig'); b.disabled=true; K.gebaut.push(nx); zeigeFormel();
      document.getElementById('rest').textContent=n-K.vorgabe.size-K.gebaut.length;
      if(naechster()<0) zauberFertig(n-K.vorgabe.size);
    } else {
      b.classList.remove('wackeln'); void b.offsetWidth; b.classList.add('wackeln');
      sfx('falsch'); schadenNehmen(1,false); K.fehlerRunde++; status(); K.lacht=1;
      document.getElementById('kmeld').innerHTML=`<span style="color:#ffb3b3">❌ Falsche Reihenfolge! −½ ❤️</span>`;
      sag(wahl(['Hahaha! Falsche Reihenfolge! Das gibt #WERT!','Ups! Hast du das in einem Taschenrechner gelernt?','Fehler! Ich liebe Fehler! Mach noch einen!']));
      schuettle();
      if(SP.hp<=0) niederlage();
    }
  }
  function frageZug(){
    const q=K.fragen[K.frageNr%K.fragen.length]; K.frageNr++;
    const opts=mische(q.o.map((t,i)=>({t,ok:i===0})));
    zauber.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><span class="klein" style="color:#ddd">Frage ${K.frageNr}</span><span class="timer" id="timer">⏱ 0,0 s</span></div>
      <p style="font-size:1.1rem;margin:6px 0 4px"><b>${esc(q.f)}</b></p>
      ${opts.map(o=>`<button class="antwort kantwort" data-ok="${o.ok}">${esc(o.t)}</button>`).join('')}
      <div class="meldung" id="kmeld"></div>`;
    K.start=performance.now();
    document.querySelectorAll('.kantwort').forEach(b=>b.onclick=()=>{
      if(K.phase!=='spieler') return;
      const sek=(performance.now()-K.start)/1000;
      document.querySelectorAll('.kantwort').forEach(x=>{x.disabled=true; if(x.dataset.ok==='true')x.classList.add('richtig');});
      if(b.dataset.ok==='true'){
        K.phase='wirkung';
        const faktor=Math.max(0.7,Math.min(1.3,1.45-sek/12)), dmg=Math.round(B.hp/3.4*faktor);
        K.hp-=dmg; K.treffer=0.5; status(); sfx('zauber'); if(K.hp<=0){ musikStopp(); setTimeout(()=>sfx('sieg'),700); }
        sag(K.hp<=0?B.sieg:wahl(B.treffer));
        document.getElementById('kmeld').innerHTML=`✅ Richtig! ${sek.toFixed(1).replace('.',',')} s → <b>${dmg} Schaden</b>`;
      } else {
        b.classList.add('falsch'); K.phase='wirkung';
        sfx('falsch'); schadenNehmen(1,false); status(); K.lacht=1; schuettle();
        sag(wahl(['Hahaha! Falsch! Das wusste sogar mein Taschenrechner!','Daneben! Ich liebe Fehler!','#WERT! #WERT! Hihihi!']));
        document.getElementById('kmeld').innerHTML=`<span style="color:#ffb3b3">❌ Leider falsch. −½ ❤️</span>`;
        if(SP.hp<=0){ setTimeout(niederlage,900); return; }
      }
      const kw=document.createElement('button'); kw.className='btn'; kw.id='kweiter'; kw.textContent=K.hp<=0?'🏆 Sieg!':'Weiter';
      kw.onclick=()=>{ K.hp<=0?sieg():bossZug(); }; zauber.appendChild(kw);
    });
  }
  function zauberFertig(m){
    K.phase='wirkung';
    const sek=(performance.now()-K.start)/1000;
    const faktor=Math.max(0.5,Math.min(1.6,2.0-sek/(m*1.8)));
    const dmg=Math.round((14+3*n)*faktor);
    K.hp-=dmg; K.treffer=0.5; status(); sfx('zauber'); if(K.hp<=0){ musikStopp(); setTimeout(()=>sfx('sieg'),700); }
    const bewertung=faktor>=1.4?'⚡ Blitzschnell!':faktor>=1?'✨ Stark!':faktor>=0.7?'👍 Gut!':'🐢 Etwas langsam …';
    sag(K.hp<=0?B.sieg:wahl(B.treffer));
    zauber.innerHTML=`<div class="fxl"><div class="fx">fx</div><div class="in">${esc(L.formel.tokens.join(''))}</div></div>
      <p style="text-align:center;font-size:1.2rem;margin:6px 0"><b>${bewertung}</b> ${sek.toFixed(1).replace('.',',')} s → <b>${dmg} Schaden</b>${K.fehlerRunde?` <span class="klein" style="color:#ffb3b3">(${K.fehlerRunde} Fehler)</span>`:''}</p>
      <button class="btn" id="kweiter">${K.hp<=0?'🏆 Sieg!':'Weiter'}</button>`;
    document.getElementById('kweiter').onclick=()=>{ K.hp<=0?sieg():bossZug(); };
  }
  function bossZug(){
    K.phase='boss'; K.lacht=1.5;
    sag(wahl(B.angriff));
    const schaden=K.modus==='einfach'?1:B.schaden;
    const voll=schadenNehmen(schaden); status(); sfx('bossAngriff'); schuettle();
    if(SP.hp<=0){ setTimeout(niederlage,900); zauber.innerHTML='<p style="text-align:center">💥 Der Boss greift an …</p>'; return; }
    zauber.innerHTML=`<p style="text-align:center;font-size:1.1rem">💥 ${esc(B.name)} greift an! ${voll?`Du verlierst ${({1:'½ Herz',2:'1 Herz',3:'1½ Herzen',4:'2 Herzen'})[voll]||voll/2+' Herzen'}.`:'Deine Rüstung blockt den ganzen Schaden!'}${SP.ruestung&&voll<schaden?' ⛑️':''}</p><button class="btn" id="kweiter">Dein Zug ▶</button>`;
    document.getElementById('kweiter').onclick=spielerZug;
  }
  function niederlage(){
    K.phase='niederlage'; SP.leben--; status(); musikStopp(); sfx('autsch');
    if(SP.leben<=0){ gameOver(); return; }
    sag(B.kalkulon?'Siehst du? Gefühle machen schwach! Komm ruhig wieder … Info wartet. HAHAHA!':'Hahaha! Siehst du? WENN du kämpfst, DANN verlierst du! Komm ruhig wieder … ich hab Zeit!');
    zauber.innerHTML=`<p style="text-align:center;font-size:1.1rem">😵 WiKi ist k.o.! Du verlierst ein Leben. Noch <b>${SP.leben}</b> übrig.</p><p class="klein" style="color:#ddd;text-align:center">Deine Magiebausteine behältst du. Der Boss heilt sich allerdings auch. Du kannst eine andere Schwierigkeit wählen.</p><button class="btn" id="kweiter">Nochmal kämpfen!</button>`;
    document.getElementById('kweiter').onclick=()=>{ SP.hp=SP.maxHp; SP.schadenRest=0; K.hp=B.hp; K.modus=null; status(); musik(L.finale?'finale':'boss'); intro(); };
  }
  function sieg(){
    cancelAnimationFrame(kampfRaf); kampfRaf=null;
    const belohnung=MODI[K.modus].lohn; SP.coins+=belohnung; SP.rollen=0;
    if(L.finale){ zwischensequenz('epilog',ende); return; }
    shop(belohnung,K.modus);
  }
  intro();
}

/* =====================================================================
   SHOP, CODE, GAME OVER, ENDE
   ===================================================================== */
function shop(belohnung,modus){
  stoppeAlles();
  const L=WELTEN[SP.level];
  if(L.finale){ ende(); return; }
  musik('shop');
  const finale=!!WELTEN[SP.level+1].finale, stand=w=>w.feld?SP[w.feld]:0;
  // Rabatt: richtige Antworten senken alle Preise, gilt nur für diesen Einkauf
  let rabatt=0; const fragen=mische(RABATTFRAGEN[L.name]||[]);
  const grund=w=>w.preise?w.preise[Math.min(w.preise.length-1,stand(w))]:w.preis;
  const preis=w=>Math.max(RABATT.mindestpreis,grund(w)-rabatt);
  const rabattFrage=()=>{
    const f=fragen.pop(); sfx('npc'); const opts=mische([1,2,3].map(i=>({t:f[i],ok:i===1})));
    zeigeOverlay(`<h3>🏷️ Rabatt aushandeln</h3><p>„Beantworte mir das richtig, und alles wird <b>${RABATT.je} Münzen billiger</b>!“</p><p><b>${esc(f[0])}</b></p>${opts.map(o=>`<button class="antwort" data-ok="${o.ok}">${esc(o.t)}</button>`).join('')}<div id="rabfb"></div>`);
    document.querySelectorAll('.antwort').forEach(b=>b.onclick=()=>{
      document.querySelectorAll('.antwort').forEach(x=>{x.disabled=true; if(x.dataset.ok==='true')x.classList.add('richtig');});
      const ok=b.dataset.ok==='true'; if(!ok) b.classList.add('falsch'); else rabatt=Math.min(RABATT.hoechstens,rabatt+RABATT.je); sfx(ok?'item':'falsch'); zeichne();
      const mehr=rabatt<RABATT.hoechstens&&fragen.length;
      document.getElementById('rabfb').innerHTML=`<p style="margin-top:10px">${ok?`✅ <b>Richtig!</b> Dein Rabatt: <b>−${rabatt} 🪙</b> auf jede Ware.`:'❌ <b>Leider falsch.</b> Diesmal gibt es keinen Rabatt.'}</p><p class="klein">${esc(f[4])}</p>${rabatt>=RABATT.hoechstens?'<p>„Schluss jetzt, sonst werde ich arm!“ Das ist der höchste Rabatt.</p>':''}${mehr?`<button class="btn gold" id="rabmehr">Nächste Frage (noch ${fragen.length})</button>`:''}<button class="btn${mehr?' zweit':''}" id="rabzu">Zurück zum Shop</button>`;
      if(mehr) document.getElementById('rabmehr').onclick=rabattFrage; document.getElementById('rabzu').onclick=schliesseOverlay;
    });
  };
  const voll=w=>w.tier?SP.tier===w.tier:w.preise?stand(w)>=w.preise.length:(w.id==='herz'&&SP.maxHp>=16)||(w.id==='leben'&&SP.leben>=9)||(w.id==='rolle'&&SP.rollen>=Math.min(9,WELTEN[SP.level+1].formel.tokens.length));
  const ware=w=>{ // Bild, Name und Text zur nächsten Stufe
    const st=stand(w), m=voll(w);
    if(WAFFENARTEN[w.id]){ const A=WAFFENARTEN[w.id], n=A.stufen[m?st:st+1]; return {icon:waffenBild(w.id,m?st:st+1), name:n.name, text:(m?'':(waffeVon(w.id)?'Verbesserung: ':'neu: '))+`Schaden ${komma(n.schaden)}, ${A.was}`}; }
    if(w.tier&&SP.tier&&SP.tier!==w.tier) return {...w,text:w.text+`. ${BEGLEITER[SP.tier].name} bleibt dann beim Händler.`};
    if(w.id==='fern'){ const n=FERNKAMPF[m?st:st+1]; return {icon:n.icon, name:n.name, text:m?`Schaden ${n.schaden}, ${n.felder} Felder weit`:st?'+1 Schaden, +1 Feld Reichweite':'ersetzt den Bogen: +1 Schaden, +1 Feld Reichweite'}; }
    return w; };
  const zeichne=()=>{
    app.innerHTML=`
    <div class="karte">
      <h2>🏆 ${esc(L.boss.name)} ist besiegt!</h2>
      <p>${belohnung?`Du erhältst <b>${belohnung} 🪙</b> als Siegprämie${modus?` (${MODI[modus].icon} ${MODI[modus].name})`:''}. `:''}Willkommen im <b>Shop des fahrenden Händlers Formelix</b>!</p>
      <div class="geldzeile"><b>🪙 ${SP.coins} Münzen</b><button class="btn gold" id="rabatt" ${rabatt>=RABATT.hoechstens||!fragen.length?'disabled':''}>🏷️ ${rabatt>=RABATT.hoechstens?'Höchster Rabatt erreicht':fragen.length?'Rabatt aushandeln':'Keine Fragen mehr'}</button><span class="klein">${rabatt?`Dein Rabatt: <b>−${rabatt} 🪙</b> auf jede Ware`:`Richtige Antwort = alles ${RABATT.je} 🪙 billiger, höchstens ${RABATT.hoechstens}`}</span></div>
      ${finale?'<p class="klein">Vor dem Finale gibt es keine Monster mehr. Deshalb verkauft Formelix jetzt nur noch Vorräte.</p>':''}
      ${[...new Set(SHOP.map(w=>w.gruppe))].filter(g=>!finale||g.includes('Vorräte')).map(g=>`<h3 class="shoptitel">${g}</h3><div class="shop${SHOP.filter(w=>w.gruppe===g).length===4?' zwei':''}">${SHOP.filter(w=>w.gruppe===g).map(w=>{ const m=voll(w), p=preis(w), n=ware(w);
        return `<div class="ware"><span class="ic">${n.icon}</span><div><b>${n.name}</b><br><span class="klein">${n.text}</span></div><button class="btn" data-id="${w.id}" ${m||SP.coins<p?'disabled':''}>${m?(w.tier?'ist bei dir':w.preise?.length===1?'gekauft':'Maximum'):(p<grund(w)?`<s>${grund(w)}</s> `:'')+p+' 🪙'}</button></div>`; }).join('')}</div>`).join('')}
      <div class="inv"><div>💚 Leben: <b>${SP.leben}</b></div><div>❤️ Herzen: <b>${SP.maxHp/2}</b></div>${meineWaffen().map(a=>`<div>${waffenBild(a,SP[WFELD[a]])} ${waffeVon(a).name}</div>`).join('')}<div>${FERNKAMPF[SP.fern].icon} ${FERNKAMPF[SP.fern].name}</div>${SP.tier?`<div>${BEGLEITER[SP.tier].icon} ${BEGLEITER[SP.tier].name}</div>`:''}<div>📜 Schriftrollen: <b>${SP.rollen}</b></div>${SP.ruestung?`<div>⛑️ ${RUESTUNG[SP.ruestung].name}</div>`:''}${SP.schuhe?`<div>👟 ${SCHUHE[SP.schuhe].name}</div>`:''}</div>
      <button class="btn gold" id="fertig">Einkauf beenden ▶</button>
    </div>`;
    document.getElementById('rabatt').onclick=rabattFrage;
    document.querySelectorAll('.shop .btn').forEach(b=>b.onclick=()=>{
      const w=SHOP.find(x=>x.id===b.dataset.id), p=preis(w); if(SP.coins<p) return;
      SP.coins-=p; sfx('kaufen');
      if(w.id==='leben') SP.leben++; if(w.id==='herz') SP.maxHp+=2; if(w.id==='rolle') SP.rollen++; if(w.tier){ SP.tier=w.tier; sfx(w.id); }
      if(w.feld){ const neu=!SP[w.feld]&&w.id!=='s'; SP[w.feld]++; if(WAFFENARTEN[w.id]&&neu) SP.hand=w.id; }
      const o=scrollY;
      zeichne(); scrollTo(0,o);
    });
    document.getElementById('fertig').onclick=codeSeite;
  };
  zeichne();
}
function codeSeite(){
  SP.level++;
  SP.code=codeErzeugen(SP);
  app.innerHTML=`
  <div class="karte">
    <h2>🔑 Dein Level-Code</h2>
    <p>Mit diesem Code kannst du jederzeit bei <b>${WELTEN[SP.level].finale?'dem Finale':'Level '+(SP.level+1)}: ${esc(WELTEN[SP.level].name)}</b> weitermachen, mit allen Leben, Herzen, Waffen, Rüstungen, Schuhen, Münzen und Schriftrollen, die du jetzt hast.</p>
    <div class="codebox">${SP.code}</div>
    <p class="klein">Schreib ihn dir auf oder mach ein Foto! Eingeben kannst du ihn auf dem Startbildschirm.</p>
    <button class="btn" id="weiter">${WELTEN[SP.level].finale?'Weiter zum Finale ▶':'Weiter zu Level '+(SP.level+1)+' ▶'}</button>
  </div>`;
  document.getElementById('weiter').onclick=()=>zwischensequenz('nach'+(SP.level-1),levelIntro);
  window.scrollTo({top:0,behavior:'smooth'});
}
function gameOver(){
  stoppeAlles(); musikStopp(); sfx('falsch');
  const code=SP.code, lv=code?codeLesen(code):null;
  app.innerHTML=`
  <div class="karte" style="text-align:center">
    <h2>💀 Game Over</h2>
    <p>Alle Leben sind aufgebraucht. Die Fehlerteufel lachen sich ins Fäustchen …</p>
    <p>Du beginnst wieder bei <b>Level 1</b>.</p>
    ${code?`<p>Aber du hast noch deinen Code für <b>${WELTEN[lv.level].finale?'das Finale':'Level '+(lv.level+1)}</b>:</p><div class="codebox">${code}</div><button class="btn gold" id="mitcode">Mit Code weitermachen</button>`:''}
    <button class="btn" id="neu">Neu starten bei Level 1</button>
    <button class="btn zweit" id="zt">Zum Startbildschirm</button>
  </div>`;
  if(code) document.getElementById('mitcode').onclick=()=>{ const st=codeLesen(code); SP={...neuerSpielstand(st.level),...st,hp:st.maxHp,tokens:[],code}; levelIntro(); };
  document.getElementById('neu').onclick=()=>{ SP=neuerSpielstand(0); SP.code=code; levelIntro(); };
  document.getElementById('zt').onclick=titel;
  window.scrollTo({top:0,behavior:'smooth'});
}
function ende(){
  musik('shop'); sfx('sieg');
  const min=Math.round((Date.now()-SP.start)/60000);
  app.innerHTML=`
  <div class="karte titel">
    <canvas id="titelwiki" width="54" height="63"></canvas>
    <h2>🎉 Info ist gerettet!</h2>
    <p style="max-width:520px;margin:10px auto">Lord Kalkulon ist besiegt, und WiKi und Info sind endlich wieder zusammen. Im ganzen Reich der Formeln wird ein riesiges Tabellenfest gefeiert – und Kalkulon rechnet mit.</p>
    <div class="inv" style="color:#1d2433;max-width:420px;margin:10px auto"><div>👾 Monster besiegt: <b>${SP.kills}</b></div><div>🪙 Münzen: <b>${SP.coins}</b></div><div>${waffenBild(SP.hand,SP[WFELD[SP.hand]])} ${aktWaffe().name}</div><div>⏱ Spielzeit: <b>${min} min</b></div></div>
    <button class="btn" id="zt">Zum Startbildschirm</button>
  </div>`;
  document.getElementById('titelwiki').getContext('2d').drawImage(SPRITES.froh,0,0);
  document.getElementById('zt').onclick=titel;
}

titel();
