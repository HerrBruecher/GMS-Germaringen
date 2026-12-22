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
function zeigeOverlay(html){ document.getElementById('obox').innerHTML=html; document.getElementById('overlay').classList.add('an'); }
function schliesseOverlay(){ document.getElementById('overlay').classList.remove('an'); }

/* ---------- Spielstand ---------- */
let SP=null; // Spieler-Zustand (bleibt über Level)
function neuerSpielstand(level=0){ return {level, leben:3, maxHp:6, hp:6, waffe:0, coins:0, rollen:0, tokens:[], code:SP?SP.code:null, kills:0, start:Date.now(), ruestung:0, schuhe:0, schadenRest:0}; }
function schadenNehmen(d,mitRuestung=true){ const sch=mitRuestung?RUESTUNG[SP.ruestung].schutz:0; SP.schadenRest=(SP.schadenRest||0)+d*(1-sch); const voll=Math.floor(SP.schadenRest+1e-9); SP.schadenRest-=voll; SP.hp-=voll; return voll; }

/* ---------- Codes ---------- */
const CODE_MOD=36**5, CODE_MOD6=36**6, CODE_MUL=7919;
function modInv(a,m){ let [r0,r1]=[a,m],[s0,s1]=[1,0]; while(r1){ const q=Math.floor(r0/r1); [r0,r1]=[r1,r0-q*r1]; [s0,s1]=[s1,s0-q*s1]; } return ((s0%m)+m)%m; }
function mulMod(a,b,m){ return Number((BigInt(a)*BigInt(b))%BigInt(m)); }
function pruef(n){ let s=0, k=n; for(let i=1;i<=7;i++){ s+=(k%36)*(i*7+3); k=Math.floor(k/36); } return (s*37+11)%1296; }
function codeErzeugen(st){
  let n=(((((st.level*10+Math.min(9,st.leben))*6+Math.min(5,Math.max(0,st.maxHp/2-3)))*4+st.waffe)*1000+Math.min(999,st.coins))*10+Math.min(9,st.rollen));
  n=n*12+(st.ruestung||0)*3+(st.schuhe||0);
  const v=(mulMod(n,CODE_MUL,CODE_MOD6)+1234567)%CODE_MOD6;
  return 'WQ-'+v.toString(36).toUpperCase().padStart(6,'0')+'-'+pruef(v).toString(36).toUpperCase().padStart(2,'0');
}
function codeLesen(code){
  const m=String(code).toUpperCase().replace(/\s/g,'').match(/^WQ-?([0-9A-Z]{5,6})-?([0-9A-Z]{2})$/);
  if(!m) return null;
  const v=parseInt(m[1],36); if(pruef(v)!==parseInt(m[2],36)) return null;
  let n, ruestung=0, schuhe=0;
  if(m[1].length===6){ n=mulMod((v-1234567+CODE_MOD6)%CODE_MOD6,modInv(CODE_MUL,CODE_MOD6),CODE_MOD6); const rs=n%12; n=Math.floor(n/12); ruestung=Math.floor(rs/3); schuhe=rs%3; if(ruestung>3) return null; }
  else n=mulMod((v-123457+CODE_MOD)%CODE_MOD,modInv(CODE_MUL,CODE_MOD),CODE_MOD);
  const rollen=n%10; n=Math.floor(n/10); const coins=n%1000; n=Math.floor(n/1000); const waffe=n%4; n=Math.floor(n/4);
  const herz=n%6; n=Math.floor(n/6); const leben=n%10; n=Math.floor(n/10); const level=n;
  if(level<0||level>=WELTEN.length||leben<1) return null;
  return {level, leben, maxHp:(herz+3)*2, waffe, coins, rollen, ruestung, schuhe};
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
    <button class="btn" id="neu">⚔️ Neues Spiel</button>
    <button class="btn zweit" id="tut">📖 Tutorial ansehen</button>
    <div class="codezeile"><input id="codein" placeholder="WQ-XXXXXX-XX" maxlength="13" autocomplete="off" spellcheck="false"><button class="btn gold" id="codeok">Code laden</button></div>
    <div id="codemeld" class="klein" style="color:#ffd9d9;min-height:20px;margin-top:6px"></div>
    <p class="klein" style="color:#cfe;margin-top:8px">Es wird nichts gespeichert. Merk dir nach jedem Level deinen Code!</p>
  </div>`;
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
  {bild:'🕹️', titel:'Laufen und kämpfen', text:'<p><b>Am Computer:</b> Laufen mit den Pfeiltasten oder <b>W A S D</b>. Schwert: <b>Leertaste</b>. Feuerball: <b>F</b>. Große Karte: <b>M</b>. Inventar: <b>I</b>.</p><p><b>Am Handy:</b> Mit dem Finger auf dem Spielfeld ziehen, dann läuft WiKi in diese Richtung. Darunter gibt es Knöpfe für <b>⚔️ Schwert</b>, <b>🔥 Feuerball</b>, <b>🗺️ Karte</b> und <b>🎒 Inventar</b>.</p><p>🔥 Der <b>Feuerball</b> fliegt dreimal so weit wie dein Schwert reicht, macht aber nur 2 Schaden und muss kurz nachladen. 🗺️ Die <b>Karte</b> oben rechts deckt sich auf, während du die Welt erkundest, und zeigt dir dort auch die Monster.</p>'},
  {bild:'🎁', titel:'Loot!', text:'<p>Besiegte Monster lassen manchmal etwas fallen:</p><p>✨ <b>Magiebausteine</b>: Teile der Zauberformel<br>🪙 <b>Münzen</b>: für den Shop<br>❤️ <b>Herzen</b>: heilen dich<br>⚔️ <b>Waffen</b>: ein stärkeres Schwert<br>⛑️ <b>Rüstung</b>: WiKi zieht sie sofort an und nimmt weniger Schaden<br>👟 <b>Schnelle Schuhe</b>: WiKi läuft schneller<br>💚 <b>Extraleben</b>: ganz selten!</p><p>Es tauchen so lange Monster auf, bis alle Bausteine eines Levels gefunden sind.</p>'},
  {bild:'❗', titel:'Bewohner mit Fragen', text:'<p>Bewohner mit einem <b>!</b> über dem Kopf stellen dir eine Excel-Frage. Geh zu ihnen hin und drück die Leertaste (Handy: ⚔️).</p><p>Nur bei der <b>richtigen Antwort</b> bekommst du eine Belohnung, oft sogar einen Magiebaustein. Du hast nur <b>einen Versuch</b>!</p>'},
  {bild:'🌀', titel:'Portal und Bosskampf', text:'<p>Hast du alle Bausteine, öffnet sich das <b>Portal</b>. Ein Pfeil zeigt dir den Weg.</p><p>Vor jedem Bosskampf wählst du die Schwierigkeit: <b>🟢 Einfach</b> (Multiple-Choice-Fragen, 20 🪙), <b>🟡 Mittel</b> (die Hälfte der Formel ist vorgegeben, 40 🪙) oder <b>🔴 Schwer</b> (die ganze Formel selbst bauen, 60 🪙).</p><p>Tippe die Bausteine in der <b>richtigen Reihenfolge</b> an. <b>Je schneller, desto mehr Schaden!</b> Ein falscher Baustein kostet dich Lebenspunkte. Danach greift der Boss an.</p>'},
  {bild:'🔑', titel:'Leben, Shop und Codes', text:'<p>Du hast <b>3 Leben</b> (plus Extraleben). Sind alle weg, geht es zurück zu Level 1.</p><p>Nach jedem Boss kannst du im <b>Shop</b> Münzen ausgeben: Extraleben, Herzen, Waffen und <b>Hinweis-Schriftrollen</b> für den nächsten Bosskampf.</p><p>Danach bekommst du einen <b>Code</b>. Mit ihm kommst du jederzeit mit deiner Ausrüstung zu diesem Level zurück. Schreib ihn dir auf!</p>'}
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
      <div>⚔️ ${WAFFEN[SP.waffe].name}</div><div>🪙 Münzen: <b>${SP.coins}</b></div>
      ${SP.ruestung?`<div>⛑️ ${RUESTUNG[SP.ruestung].name}</div>`:''}${SP.schuhe?`<div>👟 ${SCHUHE[SP.schuhe].name}</div>`:''}
      ${SP.rollen?`<div>📜 Schriftrollen: <b>${SP.rollen}</b></div>`:''}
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
    const spawn={x:4,y:Math.floor(H/2)};
    for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=3;dx++) set(spawn.x+dx,spawn.y+dy,0);
    // Erreichbarkeit
    const dist=new Int32Array(W*H).fill(-1); const q=[spawn.y*W+spawn.x]; dist[q[0]]=0;
    for(let i=0;i<q.length;i++){ const p=q[i], x=p%W, y=(p/W)|0; for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const n=(y+dy)*W+x+dx; if(t[n]===0&&dist[n]<0){dist[n]=dist[p]+1;q.push(n);} } }
    let frei=0; for(let i=0;i<W*H;i++){ if(t[i]===0){ if(dist[i]<0) t[i]=1; else frei++; } }
    if(frei<(W-4)*(H-4)*0.5) continue;
    const offen=(x,y)=>{ for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++) if(t[(y+dy)*W+x+dx]!==0) return false; return true; };
    // Portal: weit weg vom Start
    let best=-1, portal=null;
    for(let i=0;i<W*H;i++){ if(dist[i]>best){ const x=i%W,y=(i/W)|0; if(offen(x,y)){best=dist[i];portal={x,y};} } }
    if(!portal||best<45) continue;
    // NPCs
    const kand=[]; for(let i=0;i<W*H;i++){ const x=i%W,y=(i/W)|0; if(dist[i]>best*0.25&&dist[i]<best*0.8&&offen(x,y)) kand.push({x,y}); }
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
    <div class="knoepfe"><button id="kAngriff">⚔️<span class="lang"> Schwert</span></button><button id="kFeuer">🔥<span class="lang"> Feuer</span></button><button id="kKarte">🗺️<span class="lang"> Karte</span></button><button id="kInv">🎒<span class="lang"> Inventar</span></button>${tonKnopf()}</div>
    <div class="steuerung">${matchMedia('(pointer:coarse)').matches?'Laufen: auf dem Spielfeld ziehen · Schwert und Sprechen: ⚔️ oder kurz tippen':'Laufen: Pfeiltasten / WASD oder auf dem Spielfeld ziehen · Schwert & Sprechen: Leertaste · Feuerball: F · Karte: M · Inventar: I'}</div>`;
  musik(SP.level);
  document.getElementById('buehne').style.maxWidth=`min(100vw - var(--seiten,0px), (100vh - var(--reserve)) * ${VW/VH})`;
  const cv=document.getElementById('cv'), c=cv.getContext('2d'); c.imageSmoothingEnabled=false;
  const M=genWelt();
  const blockiert=(tx,ty)=>tx<0||ty<0||tx>=M.W||ty>=M.H||M.t[ty*M.W+tx]!==0;
  const frei=(x,y,hw,hh)=>!(blockiert(Math.floor((x-hw)/T),Math.floor((y-hh)/T))||blockiert(Math.floor((x+hw)/T),Math.floor((y-hh)/T))||blockiert(Math.floor((x-hw)/T),Math.floor((y+hh)/T))||blockiert(Math.floor((x+hw)/T),Math.floor((y+hh)/T)));
  const bewege=(e,dx,dy)=>{ if(frei(e.x+dx,e.y,e.hw,e.hh)) e.x+=dx; else if(dx) e.stoss=true; if(frei(e.x,e.y+dy,e.hw,e.hh)) e.y+=dy; else if(dy) e.stoss=true; };
  const mitte=(tx,ty)=>({x:(tx+.5)*T,y:(ty+.5)*T});

  const pl={...mitte(M.spawn.x,M.spawn.y),hw:9,hh:10,dir:{x:1,y:0},schlag:0,cool:0,feuerCool:0,inv:1.2,knock:null,anim:0,schrittT:0};
  const npcs=M.npcs.map((p,i)=>({...mitte(p.x,p.y),...L.npcs[i],fertig:false}));
  const portal={...mitte(M.portal.x,M.portal.y)};
  let gegner=[], items=[], partikel=[], texte=[], meldung=null, spawnT=1.5, killsSeitToken=0, zeit=0, pause=false, portalHinweisT=0, ende=false;
  const keys={}; let joy=null, geschosse=[], grosseKarte=false;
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

  function spawneGegner(){
    for(let k=0;k<30;k++){
      const i=wahl(M.frei), x=(i%M.W+.5)*T, y=(((i/M.W)|0)+.5)*T;
      const d=Math.hypot(x-pl.x,y-pl.y);
      if(d<300||d>720) continue;
      if(Math.hypot(x-portal.x,y-portal.y)<90) continue;
      const typ=wahl(L.gegner), g=GEGNER[typ];
      const hp=Math.max(1,Math.round(L.gegnerHP*g.hp));
      gegner.push({typ,g,x,y,hw:10,hh:9,hp,maxhp:hp,wander:{x:0,y:0,t:0},inv:0,knock:null,t:zufall(0,6)});
      return;
    }
  }
  function droppe(x,y){
    SP.kills++; killsSeitToken++;
    const f=fehlende();
    if(f.length&&(Math.random()<0.13||killsSeitToken>=7)){ const idx=wahl(f); items.push({art:'token',idx,text:L.formel.tokens[idx],x,y,t:0}); killsSeitToken=0; return; }
    const r=Math.random(), cap=Math.min(3,1+Math.floor(SP.level/2)), schuhCap=Math.min(2,1+Math.floor(SP.level/3));
    if(r<0.015) items.push({art:'leben',x,y,t:0});
    else if(r<0.045&&SP.waffe<cap) items.push({art:'waffe',x,y,t:0});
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
    else if(it.art==='waffe'){ sfx('item'); SP.waffe=Math.min(3,SP.waffe+1); toast('⚔️ Neue Waffe: '+WAFFEN[SP.waffe].name+'!',3); puff(it.x,it.y,['#fff','#ffd23f'],18); }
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
    pl.schlag=.22; pl.cool=.32; sfx('schwert');
    const w=WAFFEN[SP.waffe], hx=pl.x+pl.dir.x*(w.reichweite/2+8), hy=pl.y+pl.dir.y*(w.reichweite/2+8);
    const bw=pl.dir.x?w.reichweite:30, bh=pl.dir.y?w.reichweite:30;
    for(const g of gegner){
      if(g.inv>0) continue;
      if(Math.abs(g.x-hx)<bw/2+g.hw&&Math.abs(g.y-hy)<bh/2+g.hh){
        gegnerTreffen(g,w.schaden,pl.dir.x*260,pl.dir.y*260);
      }
    }
    gegner=gegner.filter(g=>!g.tot);
  }
  function gegnerTreffen(g,schaden,kx,ky){
    g.hp-=schaden; g.inv=.3; g.knock={x:kx,y:ky,t:.15};
    flt(g.x,g.y-14,'-'+schaden,'#fff'); puff(g.x,g.y,[g.g.farbe,'#fff'],6);
    if(g.hp<=0){ g.tot=true; sfx('gegnerTot'); puff(g.x,g.y,[g.g.farbe,g.g.dunkel,'#fff'],16); droppe(g.x,g.y); } else sfx('treffer');
  }
  function feuerball(){
    if(pause||ende||pl.feuerCool>0) return;
    pl.feuerCool=1.65; sfx('feuer');
    const reichweite=WAFFEN[SP.waffe].reichweite*3+12;
    geschosse.push({x:pl.x+pl.dir.x*14,y:pl.y+pl.dir.y*10,vx:pl.dir.x*300,vy:pl.dir.y*300,rest:reichweite,t:0});
  }
  function explodiere(gs){ gs.weg=true; sfx('explosion'); for(let k=0;k<16;k++) partikel.push({x:gs.x,y:gs.y,vx:zufall(-120,120),vy:zufall(-120,80),l:zufall(.3,.6),c:wahl(['#ff9f1c','#ffd23f','#e8394a','#fff3bf'])}); }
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
      <div>⚔️ ${WAFFEN[SP.waffe].name} <span class="klein">(Schaden ${WAFFEN[SP.waffe].schaden})</span></div><div>🪙 Münzen: <b>${SP.coins}</b></div>
      <div>⛑️ ${SP.ruestung?RUESTUNG[SP.ruestung].name+' <span class="klein">(−'+Math.round(RUESTUNG[SP.ruestung].schutz*100)+' % Schaden)</span>':'keine Rüstung'}</div><div>👟 ${SP.schuhe?SCHUHE[SP.schuhe].name+' <span class="klein">(+'+Math.round(SCHUHE[SP.schuhe].tempo*100)+' % Tempo)</span>':'normale Füße'}</div>
      <div>📜 Schriftrollen: <b>${SP.rollen}</b></div><div>👾 Besiegt: <b>${SP.kills}</b></div></div>
      <p><b>✨ Magiebausteine (${SP.tokens.length}/${n})</b><br><span class="klein">Zauber gegen ${esc(L.boss.name)}: ${esc(L.formel.aufgabe)}</span></p>
      <div class="slots">${SP.tokens.map(t=>`<span class="slot voll">${esc(t.text)}</span>`).join('')}${Array(n-SP.tokens.length).fill('<span class="slot">?</span>').join('')}</div>
      <p class="klein">Die Bausteine sind in der Reihenfolge, in der du sie gefunden hast. Die richtige Reihenfolge musst du im Bosskampf selbst finden.</p>
      ${SP.code?`<p class="klein">Code für dieses Level: <code>${SP.code}</code></p>`:''}
      <button class="btn" id="invzu">Weiterspielen</button><button class="btn zweit" id="invtitel">Zum Startbildschirm</button>`);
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
    pl.schlag-=dt; pl.cool-=dt; pl.feuerCool-=dt; pl.inv-=dt; if(pl.autsch>0)pl.autsch-=dt;
    aufdecken();
    // Feuerbälle
    for(const gs of geschosse){
      const sx_=gs.vx*dt, sy_=gs.vy*dt; gs.x+=sx_; gs.y+=sy_; gs.rest-=Math.hypot(sx_,sy_); gs.t+=dt;
      partikel.push({x:gs.x+zufall(-3,3),y:gs.y+zufall(-3,3),vx:-gs.vx*.1+zufall(-15,15),vy:-gs.vy*.1+zufall(-25,5),l:.3,c:wahl(['#ff9f1c','#ffd23f','#e8394a'])});
      if(blockiert(Math.floor(gs.x/T),Math.floor(gs.y/T))||gs.rest<=0){ explodiere(gs); continue; }
      for(const g of gegner){ if(!g.tot&&Math.abs(g.x-gs.x)<g.hw+7&&Math.abs(g.y-gs.y)<g.hh+7){ explodiere(gs); gegnerTreffen(g,2,Math.sign(gs.vx)*220,Math.sign(gs.vy)*220); break; } }
    }
    geschosse=geschosse.filter(g=>!g.weg); gegner=gegner.filter(g=>!g.tot);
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
    if(spawnT<=0){ spawnT=2.2; if(fehlende().length&&gegner.length<L.maxGegner) spawneGegner(); }
    // Gegner
    for(const g of gegner){
      g.t+=dt; g.inv-=dt;
      if(g.knock){ bewege(g,g.knock.x*dt,g.knock.y*dt); g.knock.t-=dt; if(g.knock.t<=0)g.knock=null; continue; }
      const dx=pl.x-g.x, dy=pl.y-g.y, d=Math.hypot(dx,dy);
      let vx,vy;
      if(d<210){ vx=dx/d; vy=dy/d; }
      else { g.wander.t-=dt; if(g.wander.t<=0){ const a=zufall(0,Math.PI*2), steh=Math.random()<.3; g.wander={x:steh?0:Math.cos(a),y:steh?0:Math.sin(a),t:zufall(.8,2)}; } vx=g.wander.x; vy=g.wander.y; }
      let v=L.tempo*g.g.tempo;
      if(g.g.art==='hopsen') v*=Math.sin(g.t*7)>0?1.7:0.15;
      if(g.g.art==='flattern'){ vx+=Math.cos(g.t*9)*0.6*-vy; vy+=Math.cos(g.t*9)*0.6*vx; }
      if(g.g.art==='seitwaerts'){ vy*=0.45; vx*=1.25; }
      if(g.g.art==='schweben') v*=0.9;
      g.stoss=false; bewege(g,vx*v*dt,vy*v*dt);
      if(g.stoss&&d>=210) g.wander.t=0;
      if(Math.abs(pl.x-g.x)<pl.hw+g.hw-2&&Math.abs(pl.y-g.y)<pl.hh+g.hh-2) spielerTreffer(g.g.schaden,g.x,g.y);
    }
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
    c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(sx,sy+(G.art==='flattern'||G.art==='schweben'?16:11),11,3.5,0,0,Math.PI*2); c.fill();
    c.save(); c.translate(sx,sy);
    if(bl) c.globalAlpha=.5;
    if(G.art==='hopsen'){ const h=Math.max(0,Math.sin(g.t*7))*6; c.fillStyle=G.farbe; c.beginPath(); c.ellipse(0,6-h,13,10+h*.3,0,Math.PI,0); c.lineTo(13,9-h); c.lineTo(-13,9-h); c.fill(); c.fillStyle=G.dunkel; c.fillRect(-13,8-h,26,3); augen(-5,-1-h,5,-1-h); }
    else if(G.art==='flattern'){ const f=Math.sin(g.t*18)*6; c.fillStyle=G.dunkel; c.beginPath(); c.moveTo(-6,0); c.lineTo(-20,-6+f); c.lineTo(-14,6); c.fill(); c.beginPath(); c.moveTo(6,0); c.lineTo(20,-6+f); c.lineTo(14,6); c.fill(); c.fillStyle=G.farbe; c.beginPath(); c.arc(0,0,9,0,Math.PI*2); c.fill(); augen(-3,-2,3,-2); }
    else if(G.art==='schweben'){ const s=Math.sin(g.t*3)*3; c.fillStyle=G.farbe; c.beginPath(); c.arc(0,-3+s,11,Math.PI,0); c.lineTo(11,10+s); for(let k=0;k<4;k++){ c.lineTo(11-(k*2+1)*2.75,(k%2?10:6)+s); } c.lineTo(-11,10+s); c.fill(); c.strokeStyle=G.dunkel; c.lineWidth=1.5; c.stroke(); augen(-4,-3+s,4,-3+s); }
    else if(G.art==='laufen'){ const b=Math.sin(g.t*14)*2; c.fillStyle='#2b2140'; for(const k of [-8,0,8]){ c.fillRect(k-1,6+b*(k?1:-1),2,5); } c.fillStyle=G.farbe; c.beginPath(); c.ellipse(0,0,13,10,0,0,Math.PI*2); c.fill(); c.fillStyle=G.dunkel; c.fillRect(-1,-10,2,20); augen(-6,-3,6,-3); }
    else if(G.art==='seitwaerts'){ const b=Math.sin(g.t*12)*2; c.fillStyle=G.dunkel; c.fillRect(-18,-6+b,6,5); c.fillRect(12,-6-b,6,5); c.fillStyle=G.farbe; c.beginPath(); c.ellipse(0,2,13,9,0,0,Math.PI*2); c.fill(); augen(-4,-7,4,-7); }
    c.globalAlpha=1;
    c.font='bold 8px Consolas,monospace'; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=G.art==='schweben'?'#5b6577':'#fff';
    c.fillText(G.text,0,G.art==='schweben'?5:(G.art==='flattern'?11:5));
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
    else if(it.art==='waffe'){ c.save(); c.translate(sx,sy-3+h); c.rotate(-0.8); c.fillStyle=WAFFEN[Math.min(3,SP.waffe+1)].farbe; c.fillRect(-2,-14,4,20); c.fillStyle='#6b4423'; c.fillRect(-6,5,12,3); c.fillRect(-1.5,8,3,6); c.restore(); c.strokeStyle='rgba(255,255,255,'+(.5+.5*Math.sin(zeit*6))+')'; c.lineWidth=2; c.beginPath(); c.arc(sx,sy-3+h,15,0,Math.PI*2); c.stroke(); }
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
    // Schwert
    const w=WAFFEN[SP.waffe];
    if(pl.schlag>0){
      const fort=1-pl.schlag/.22, basis=Math.atan2(pl.dir.y,pl.dir.x), a=basis-1.2+fort*2.4;
      c.save(); c.translate(sx,sy); c.rotate(a);
      c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.arc(0,0,w.reichweite+8,-0.6,0.2); c.lineTo(0,0); c.fill();
      c.fillStyle=w.farbe; c.fillRect(10,-2,w.reichweite,4); c.fillStyle='#6b4423'; c.fillRect(6,-5,4,10); c.restore();
    }
    if(!blink){
      let pose=pl.autsch>0?'autsch':(pl.dir.y<0?'hinten':((Math.hypot((keys.r?1:0)-(keys.l?1:0),(keys.d?1:0)-(keys.u?1:0))>0||joy)?(Math.floor(pl.anim*8)%2?'lauf1':'lauf2'):'steh'));
      if(pose==='hinten'&&(keys.l||keys.r||keys.u||keys.d||joy)&&Math.floor(pl.anim*8)%2) pose='hinten';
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
    if(pl.schlag<=0&&!blink){ // Schwert an der Seite
      c.fillStyle=w.farbe; const seite=pl.dir.x<0?-1:1; c.fillRect(sx+seite*15-1,sy-6,3,14); c.fillStyle='#6b4423'; c.fillRect(sx+seite*15-3,sy+6,7,2);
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
    feld(VW<500?'⚔️'+(SP.waffe+1):'⚔️ '+WAFFEN[SP.waffe].name,'#dbe4f0');
    feld('✨ '+SP.tokens.length+'/'+L.formel.tokens.length,alleDa()?'#7dff9a':'#d7c4ff');
    if(VW>=500){ if(SP.ruestung) feld('⛑️','#fff'); if(SP.schuhe) feld('👟','#fff'); }
    // Feuerball-Ladeanzeige
    const fb=Math.max(0,pl.feuerCool)/1.65; c.fillStyle='#ff9f1c'; c.beginPath(); c.arc(x+8,15,8,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-fb)); c.lineTo(x+8,15); c.fill(); c.fillStyle=fb>0?'#555':'#fff'; c.font='10px system-ui'; c.textAlign='center'; c.fillText('🔥',x+8,16); c.textAlign='left'; x+=24;
    c.textAlign='right'; c.fillStyle='#9fb0c8'; c.font='bold 11px system-ui'; if(x<VW-150) c.fillText('Level '+(SP.level+1)+': '+L.name,VW-8,15);
  }

  let kamX=0, kamY=0;
  function zeichne(){
    kamX=Math.max(0,Math.min(M.W*T-VW,pl.x-VW/2)); kamY=Math.max(-HUDH,Math.min(M.H*T-VH,pl.y-(VH+HUDH)/2));
    const x0=Math.floor(kamX/T), y0=Math.floor(kamY/T);
    for(let ty=y0;ty<=y0+Math.ceil(VH/T)+1;ty++)for(let tx=x0;tx<=x0+Math.ceil(VW/T)+1;tx++){
      if(tx<0||ty<0||tx>=M.W||ty>=M.H) continue;
      kachel(tx,ty,Math.round(tx*T-kamX),Math.round(ty*T-kamY));
    }
    const S=(e)=>({x:Math.round(e.x-kamX),y:Math.round(e.y-kamY)});
    let p=S(portal); zeichnePortal(p.x,p.y);
    for(const it of items){ p=S(it); zeichneItem(it,p.x,p.y); }
    const sortiert=[...gegner.map(g=>({y:g.y,f:()=>{const q=S(g);zeichneGegner(g,q.x,q.y);}})),...npcs.map(n=>({y:n.y,f:()=>{const q=S(n);zeichneNPC(n,q.x,q.y);}})),{y:pl.y,f:()=>{const q=S(pl);zeichneSpieler(q.x,q.y);}}].sort((a,b)=>a.y-b.y);
    sortiert.forEach(o=>o.f());
    for(const gs of geschosse){ const x=gs.x-kamX, y=gs.y-kamY, r=6+Math.sin(gs.t*30);
      const gr=c.createRadialGradient(x,y,1,x,y,r*2.4); gr.addColorStop(0,'rgba(255,240,180,.95)'); gr.addColorStop(.4,'rgba(255,159,28,.8)'); gr.addColorStop(1,'rgba(232,57,74,0)'); c.fillStyle=gr; c.beginPath(); c.arc(x,y,r*2.4,0,Math.PI*2); c.fill(); }
    for(const q of partikel){ c.globalAlpha=Math.min(1,q.l*2); c.fillStyle=q.c; c.fillRect(q.x-kamX-2,q.y-kamY-2,4,4); } c.globalAlpha=1;
    zeichneAmbient();
    if(L.farben.hind==='kristall'){ // Höhle: dunkel mit Lichtkreis um WiKi
      const px=pl.x-kamX, py=pl.y-kamY, gr=c.createRadialGradient(px,py,60,px,py,Math.max(VW,VH)*0.75);
      gr.addColorStop(0,'rgba(10,6,25,0)'); gr.addColorStop(1,'rgba(10,6,25,.72)'); c.fillStyle=gr; c.fillRect(0,0,VW,VH);
    } else if(L.farben.hind==='basalt'){ c.fillStyle='rgba(255,80,0,.06)'; c.fillRect(0,0,VW,VH); }
    else { const gr=c.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*0.45,VW/2,VH/2,Math.max(VW,VH)*0.75); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(0,0,0,.22)'); c.fillStyle=gr; c.fillRect(0,0,VW,VH); }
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
    const dt=Math.min(0.05,(t-letzte)/1000); letzte=t;
    if(!pause&&!ende) update(dt);
    else if(!ende){ /* Pause: Stimmung weiterzeichnen */ }
    zeichne();
    raf=requestAnimationFrame(schleife);
  }
  toast(`✨ Sammle ${L.formel.tokens.length} Magiebausteine! Monster und Bewohner mit „!“ haben sie.`,5);
  raf=requestAnimationFrame(schleife);
  laufend={ stopp(){ aktiv=false; cancelAnimationFrame(raf); }, intern:{feuerball,get grosseKarte(){return grosseKarte;},erkundet,pl,keys,get gegner(){return gegner;},get items(){return items;},npcs,portal,M,angriff,alleDa,get zeit(){return zeit;},get pause(){return pause;},setPause:v=>pause=v} };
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
  const preis=(w)=>w.id==='waffe'?w.preis+SP.waffe*25:w.preis;
  const zeichne=()=>{
    app.innerHTML=`
    <div class="karte">
      <h2>🏆 ${esc(L.boss.name)} ist besiegt!</h2>
      <p>${belohnung?`Du erhältst <b>${belohnung} 🪙</b> als Siegprämie${modus?` (${MODI[modus].icon} ${MODI[modus].name})`:''}. `:''}Willkommen im <b>Shop des fahrenden Händlers Formelix</b>!</p>
      <p style="font-size:1.2rem"><b>🪙 ${SP.coins} Münzen</b></p>
      <div class="shop">${SHOP.map(w=>{
        const max=(w.id==='waffe'&&SP.waffe>=3)||(w.id==='herz'&&SP.maxHp>=16)||(w.id==='leben'&&SP.leben>=9)||(w.id==='rolle'&&SP.rollen>=Math.min(9,WELTEN[SP.level+1].formel.tokens.length));
        const p=preis(w);
        return `<div class="ware"><span class="ic">${w.icon}</span><div><b>${w.name}</b><br><span class="klein">${w.id==='waffe'&&SP.waffe<3?WAFFEN[SP.waffe+1].name:w.text}</span></div><button class="btn" data-id="${w.id}" ${max||SP.coins<p?'disabled':''}>${max?'Maximum':p+' 🪙'}</button></div>`; }).join('')}</div>
      <div class="inv"><div>💚 Leben: <b>${SP.leben}</b></div><div>❤️ Herzen: <b>${SP.maxHp/2}</b></div><div>⚔️ ${WAFFEN[SP.waffe].name}</div><div>📜 Schriftrollen: <b>${SP.rollen}</b></div>${SP.ruestung?`<div>⛑️ ${RUESTUNG[SP.ruestung].name}</div>`:''}${SP.schuhe?`<div>👟 ${SCHUHE[SP.schuhe].name}</div>`:''}</div>
      <button class="btn gold" id="fertig">Einkauf beenden ▶</button>
    </div>`;
    document.querySelectorAll('.shop .btn').forEach(b=>b.onclick=()=>{
      const w=SHOP.find(x=>x.id===b.dataset.id), p=preis(w); if(SP.coins<p) return;
      SP.coins-=p; sfx('kaufen');
      if(w.id==='leben') SP.leben++; if(w.id==='herz') SP.maxHp+=2; if(w.id==='waffe') SP.waffe++; if(w.id==='rolle') SP.rollen++;
      zeichne();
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
    <div class="inv" style="color:#1d2433;max-width:420px;margin:10px auto"><div>👾 Monster besiegt: <b>${SP.kills}</b></div><div>🪙 Münzen: <b>${SP.coins}</b></div><div>⚔️ ${WAFFEN[SP.waffe].name}</div><div>⏱ Spielzeit: <b>${min} min</b></div></div>
    <button class="btn" id="zt">Zum Startbildschirm</button>
  </div>`;
  document.getElementById('titelwiki').getContext('2d').drawImage(SPRITES.froh,0,0);
  document.getElementById('zt').onclick=titel;
}

titel();
