/* ===================== Zwischensequenzen: filmisch mit Bildern ===================== */
const STORY_PFAD='wiki-quest-story/';
const WER_NAME={wiki:'WiKi', info:'Info', kal:'Lord Kalkulon', frosch:'Frosch Ferdinand'};
// Szene: {b:bild, m?:musik, k:[zoomVon,xVon,yVon, zoomNach,xNach,yNach], fx?:'blitz'|'beben'|'glut'|'waerme'|'vignette', fxAb?, s?:sfx, sAb?,
//         t:[[art, wer|'', text, x%, y%, zipfel?]]}   art: sprech|schrei|fluester|kasten|laut|titel
const STORY={
 prolog:{titel:'Prolog: Der Glücksstern', szenen:[
  {b:'stadt',m:'ruhe',fx:'waerme',k:[1.18,3,4,1.05,-2,0],t:[['kasten','','Das Reich der Formeln.',3,9]]},
  {b:'dach',k:[1.05,0,0,1.16,-3,3],t:[['sprech','info','Papa! Ein Stern zwinkert!',57,30,'l']]},
  {b:'wiki_nah',fx:'waerme',k:[1,0,0,1.12,2,2],t:[['sprech','wiki','Unser Glücksstern.',24,30,'r']]},
  {b:'riss',m:'bedrohung',fx:'blitz',fxAb:.25,s:'riss',sAb:.2,k:[1.25,0,4,1.05,0,0],t:[['laut','','KRRRAK!',70,32]]},
  {b:'kal_augen',fx:'glut',s:'puls',sAb:.6,k:[1,0,0,1.2,0,-2],t:[['sprech','kal','Gefunden.',16,80]]},
  {b:'info_strahl',fx:'beben',s:'sog',sAb:.2,k:[1.05,0,3,1.18,-4,5],t:[['schrei','info','PAPA!!',80,24]]},
  {b:'wiki_schock',fx:'beben',fxAb:.5,k:[1.3,0,0,1.08,0,0],t:[['schrei','wiki','INFO!!',22,22]]},
  {b:'kal_kugel',fx:'glut',s:'puls',sAb:.5,k:[1.05,4,0,1.2,-3,3],t:[['sprech','kal','Dein Kind gehört jetzt mir.',72,82]]},
  {b:'wiki_schatten',fx:'vignette',k:[1,0,-3,1.15,0,4],t:[['sprech','kal','Es wird rechnen. Nicht lachen.',22,24]]},
  {b:'wirbel',s:'sog',sAb:.3,fx:'blitz',fxAb:2.4,k:[1,0,0,1.45,6,4],t:[['laut','','ZSSSHH…',50,50]]},
  {b:'regen',m:'trauer',fx:'vignette',k:[1.15,4,0,1.03,0,0],t:[['kasten','','Stille.',3,9],['fluester','wiki','… Info.',42,26,'l']]},
  {b:'spange',s:'glanz',sAb:1,fx:'vignette',k:[1,0,-2,1.25,2,-4],t:[]},
  {b:'aufbruch',m:'held',fx:'waerme',k:[1.2,3,6,1.02,0,0],t:[['sprech','wiki','Ich hole dich zurück.',60,24,'l'],['titel','','WiKi Quest<small>Kapitel 1</small>',68,80]]}
 ]},
 nach0:{titel:'Kapitel 2: Eine Stimme aus dem Nichts', szenen:[
  {b:'k2_suche',m:'bedrohung',fx:'vignette',k:[1.15,0,3,1.03,0,0],t:[['kasten','','Graf Zellula ist besiegt. Doch von Info fehlt jede Spur …',3,9]]},
  {b:'k2_ruf',fx:'beben',fxAb:.4,k:[1.02,0,0,1.15,0,2],t:[['schrei','wiki','INFO?! Wo bist du?',74,24]]},
  {b:'k2_kal_lacht',fx:'glut',s:'puls',sAb:.4,k:[1.05,-3,0,1.18,2,2],t:[['sprech','kal','Ach, WiKi! Info lernt jetzt Prozentrechnen. Viel nützlicher als Spielen!',27,80]]},
  {b:'k2_turm_info',m:'trauer',fx:'vignette',k:[1.12,3,-2,1.02,0,0],t:[['fluester','info','Papa … hier ist alles so kalt und grau …',66,72,'l']]},
  {b:'k2_wueste',m:'held',fx:'waerme',k:[1.2,4,4,1.03,0,0],t:[['schrei','wiki','Ich komme, Info! Keine Wüste hält mich auf!',68,22]]}
 ]},
 nach1:{titel:'Kapitel 3: Das Lagerfeuer', szenen:[
  {b:'k3_feuer',m:'trauer',fx:'vignette',k:[1.15,-3,2,1.03,0,0],t:[['kasten','','Nacht im Summenwald. WiKi sitzt allein am Feuer.',3,9],['fluester','wiki','Info hat immer gesagt: Zusammen zählt man doppelt so schnell …',30,32,'r']]},
  {b:'k3_erinnerung',m:'ruhe',fx:'waerme',k:[1.02,0,0,1.14,0,2],t:[['kasten','','Damals …',3,9],['sprech','info','Papa, warum ist 1 + 1 bei uns mehr als 2?',74,24,'u'],['sprech','wiki','Weil wir zusammen sind, Info.',26,30,'u']]},
  {b:'k3_aufstehen',m:'held',k:[1.18,0,6,1.03,0,0],t:[['sprech','wiki','Ich gebe nicht auf. Niemals.',70,26,'l']]}
 ]},
 nach2:{titel:'Kapitel 4: Kein Gefühl, nur Ergebnis', szenen:[
  {b:'k4_kal_info',m:'bedrohung',fx:'glut',k:[1.03,0,0,1.15,2,2],t:[['sprech','kal','Ein Erbe braucht keine Gefühle, Info. Nur Ergebnisse!',30,14]]},
  {b:'k4_info_traene',fx:'vignette',k:[1,0,0,1.14,-2,0],t:[['fluester','info','Aber … Papa sagt, Gefühle zählen auch …',75,26,'l']]},
  {b:'k4_kal_wut',fx:'beben',fxAb:.3,s:'puls',sAb:.3,k:[1.25,0,0,1.05,0,0],t:[['schrei','kal','SCHWEIG! Gefühle kann man nicht berechnen!',72,82]]},
  {b:'k4_hoehle',m:'ruhe',fx:'vignette',k:[1.15,3,0,1.03,0,0],t:[['kasten','','Tief in den Zählhöhlen hallt ein leises Echo …',3,9],['fluester','info','… Papa …?',72,40]]},
  {b:'k4_ruf',m:'held',fx:'waerme',k:[1.02,0,0,1.15,0,-3],t:[['schrei','wiki','Info! Ich hab dich gehört! Ich bin ganz nah!',70,72]]}
 ]},
 nach3:{titel:'Kapitel 5: Verbunden', szenen:[
  {b:'k5_sumpf',m:'trauer',fx:'vignette',k:[1.15,-3,0,1.03,0,0],t:[['kasten','','Die Kettensümpfe sind dunkel und schwer. WiKi ist erschöpft.',3,9],['fluester','wiki','Was, wenn ich zu spät komme …?',52,40,'l']]},
  {b:'k5_frosch',m:'ruhe',k:[1.03,0,0,1.14,0,2],t:[['sprech','frosch','Quak! Das Stärkste an einer Kette? Die Verbindung!',26,22,'u'],['sprech','frosch','Und du und Info seid verbunden – stärker als jedes &.',30,82]]},
  {b:'k5_lichterkette',m:'held',fx:'waerme',k:[1.18,-2,3,1.03,0,0],t:[['sprech','wiki','Danke, Ferdinand. Ich bin nicht allein.',40,26,'u']]}
 ]},
 nach4:{titel:'Kapitel 6: Kalkulons Erbe', szenen:[
  {b:'k6_bann',m:'bedrohung',fx:'glut',k:[1.03,0,0,1.16,0,3],t:[['sprech','info','Ich bin Kalkulons Erbe. Gefühle: 0. Ergebnisse: 100 %.',20,24],['schrei','kal','Perfekt! Fast fertig!',80,82]]},
  {b:'wiki_schock',fx:'beben',fxAb:.4,k:[1.3,0,0,1.08,0,0],t:[['schrei','wiki','Nein! Info, das bist nicht du!',24,22]]},
  {b:'k6_wolken',m:'held',fx:'waerme',k:[1.18,3,3,1.03,0,0],t:[['kasten','','Über den Wolken wartet das Schloss der Bedingungen.',3,9],['sprech','wiki','WENN Kalkulon glaubt, dass ich aufgebe – DANN hat er sich verrechnet!',28,80]]}
 ]},
 nach5:{titel:'Kapitel 7: Eine einzelne Träne', szenen:[
  {b:'k7_vulkan',m:'bedrohung',k:[1.02,0,4,1.18,0,-2],t:[['kasten','','Hinter dem Verweis-Vulkan ragt Kalkulons Rechenturm auf.',3,9],['sprech','wiki','Da ist er. Da ist Info.',30,62,'l']]},
  {b:'k7_fenster',m:'trauer',fx:'vignette',k:[1.12,2,0,1.02,0,0],t:[['kasten','','Ganz oben im Turm rollt eine Träne über Infos Wange.',3,9],['fluester','info','… Glücksstern …?',62,40,'l']]},
  {b:'k7_bruecke',m:'held',fx:'beben',fxAb:.3,k:[1.25,0,0,1.05,0,0],t:[['schrei','wiki','Nur noch ein Wächter! Info, ich bin gleich da!',72,22]]}
 ]},
 nach6:{titel:'Finale: Der Rechenturm', szenen:[
  {b:'f_thron',m:'bedrohung',fx:'glut',k:[1.2,0,4,1.03,0,0],t:[['sprech','kal','Willkommen in meinem Turm, WiKi. Weit gerechnet … für so einen kleinen Wert.',30,18]]},
  {b:'f_praesent',fx:'glut',k:[1.03,0,0,1.15,-2,2],t:[['sprech','kal','Sieh dein Kind an! Perfekt berechnet. Info, sag Lebewohl.',27,16],['fluester','info','Lebe … wohl …',80,48]]},
  {b:'f_licht',m:'held',fx:'blitz',fxAb:.3,s:'glanz',sAb:.4,k:[1.25,0,0,1.04,0,0],t:[['schrei','wiki','Du kannst alles berechnen, Kalkulon – nur nicht, wie sehr ich mein Kind liebe!',70,20]]}
 ]},
 epilog:{titel:'Epilog: Zusammen zählt man doppelt', szenen:[
  {b:'e_error',m:'bedrohung',fx:'blitz',fxAb:.2,s:'riss',sAb:.2,k:[1.25,0,0,1.05,0,0],t:[['laut','','ERROR!',72,30],['schrei','kal','Diese Formel … ist größer als jede Zahl!',30,82]]},
  {b:'e_erwachen',m:'epilog',fx:'waerme',k:[1.12,0,2,1.02,0,0],t:[['sprech','info','Papa …? Bist du das wirklich?',75,22,'u'],['sprech','wiki','Ich bin hier, Info. Ich war immer bei dir.',25,22,'u']]},
  {b:'e_umarmung',fx:'waerme',k:[1.02,0,0,1.14,0,2],t:[['kasten','','Zum ersten Mal seit langer Zeit lacht Info wieder.',3,9],['sprech','info','Ich hab unseren Glücksstern nie vergessen!',72,80]]},
  {b:'e_klein',k:[1.12,0,3,1.02,0,0],t:[['fluester','kal','Ich wollte doch nur jemanden, der mit mir rechnet …',30,20],['sprech','info','Dann rechne mit uns! Zusammen zählt man doppelt so schnell!',70,82]]},
  {b:'e_sterne',fx:'vignette',s:'glanz',sAb:1.5,k:[1.2,0,6,1.02,0,0],t:[['kasten','','Zahlen sind schön. Aber am schönsten ist es, sie gemeinsam zu zählen.',3,9],['titel','','ENDE<small>Danke fürs Spielen!</small>',50,76]]}
 ]}
};

/* ---------- Stil (einmalig einfügen) ---------- */
(function(){ if(document.getElementById('film-stil')) return; const st=document.createElement('style'); st.id='film-stil'; st.textContent=`
.filmbox{background:#0b0b0f;border-radius:14px;padding:10px;box-shadow:0 6px 22px rgba(0,0,0,.5);color:#fff}
.filmkopf{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:800;margin:2px 4px 8px;font-size:1.05rem}
.filmkopf .tonknopf{background:transparent;color:#fff;border-color:rgba(255,255,255,.5)}
.film{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:#000;border-radius:6px;cursor:pointer;user-select:none;-webkit-user-select:none;container-type:inline-size}
.f-bilder,.f-fx,.f-texte{position:absolute;inset:0}
.f-bild{position:absolute;inset:0;background-size:cover;background-position:center;will-change:transform,opacity}
.f-balken{position:absolute;left:0;right:0;height:5%;background:#000;z-index:5}.f-balken.o{top:0}.f-balken.u{bottom:0}
.f-tipp{position:absolute;right:1.4%;bottom:.4%;z-index:6;color:rgba(255,255,255,.75);font:700 1.5cqw system-ui,sans-serif;animation:tipp 1.2s ease-in-out infinite}
@keyframes tipp{50%{opacity:.25}}
.film.bebt{animation:fbeben .6s linear}
@keyframes fbeben{0%,100%{transform:none}10%{transform:translate(-1.2%,.6%)}20%{transform:translate(1%,-.8%)}30%{transform:translate(-.8%,-.4%)}40%{transform:translate(.9%,.7%)}55%{transform:translate(-.5%,.3%)}70%{transform:translate(.3%,-.3%)}85%{transform:translate(-.2%,.1%)}}
.f-fx.blitz{animation:fblitz .7s ease-out}@keyframes fblitz{0%{background:rgba(255,240,220,.9)}100%{background:rgba(255,240,220,0)}}
.f-fx.glut{background:radial-gradient(circle at 50% 50%,rgba(255,40,80,0) 40%,rgba(255,40,80,.25) 100%);animation:fglut 2.2s ease-in-out infinite}@keyframes fglut{50%{opacity:.4}}
.f-fx.waerme{background:radial-gradient(circle at 70% 30%,rgba(255,210,120,.16),rgba(0,0,0,0) 60%)}
.f-fx.vignette{background:radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(0,0,0,.55) 100%)}
.f-fx.beben{}
.f-t{position:absolute;z-index:4;transform:translate(-50%,-50%) scale(.85);opacity:0;transition:opacity .3s ease,transform .4s cubic-bezier(.2,1.6,.4,1);font-family:"Segoe UI",Roboto,system-ui,sans-serif;max-width:36%}
.f-t.da{opacity:1;transform:translate(-50%,-50%) scale(1)}
.f-t .wer{display:block;font-size:1.15cqw;font-weight:900;letter-spacing:.08em;text-transform:uppercase;margin-bottom:.25em}
.kasten{background:rgba(8,8,12,.88);color:#fff;font:italic 700 2.1cqw Georgia,serif;padding:.55em 1em;border-left:.35em solid #ffc928;transform:none!important;border-radius:2px;box-shadow:0 .4em 1.4em rgba(0,0,0,.5);max-width:60%}
.sprech,.fluester,.schrei{--rand:#111;text-align:center;padding:.7em 1.15em;border-radius:1.4em;font-size:2.05cqw;font-weight:650;line-height:1.25;background:#fff;color:#111;border:.32cqw solid var(--rand);box-shadow:0 .5em 1.6em rgba(0,0,0,.45)}
.fluester{background:rgba(255,255,255,.9);color:#333;border-style:dashed;font-style:italic;font-weight:500}
.schrei{font:900 2.9cqw "Arial Black",Impact,system-ui;border-width:.45cqw;border-radius:.45em;transform:translate(-50%,-50%) rotate(-3deg) scale(.6)}
.schrei.da{transform:translate(-50%,-50%) rotate(-3deg) scale(1);animation:fzittern .12s linear 6}@keyframes fzittern{50%{margin-left:.3cqw}}
.w-wiki{--rand:#1fbf6a}.w-wiki .wer{color:#13924f}
.w-info{--rand:#ff8a1f}.w-info .wer{color:#d96a00}
.w-frosch{--rand:#7c9a2a}.w-frosch .wer{color:#5d7a12}
.w-kal{--rand:#8b0f1c;background:#120507!important;color:#fff!important;box-shadow:0 0 2cqw rgba(139,15,28,.7)}.w-kal .wer{color:#ff6b7a}
.f-t[class*=" z-"]::after{content:"";position:absolute;width:1.6cqw;height:1.6cqw;background:inherit;border:inherit;border-width:inherit}
.z-u::after{left:50%;bottom:-.95cqw;transform:translateX(-50%) rotate(45deg);border-top:none!important;border-left:none!important}
.z-o::after{left:50%;top:-.95cqw;transform:translateX(-50%) rotate(45deg);border-bottom:none!important;border-right:none!important}
.z-l::after{left:-.95cqw;top:50%;transform:translateY(-50%) rotate(45deg);border-top:none!important;border-right:none!important}
.z-r::after{right:-.95cqw;top:50%;transform:translateY(-50%) rotate(45deg);border-bottom:none!important;border-left:none!important}
.laut{font:900 7cqw Impact,"Arial Black",system-ui;color:#fff;-webkit-text-stroke:.35cqw #000;paint-order:stroke fill;letter-spacing:.04em;text-shadow:0 0 2cqw rgba(255,45,85,.9);transform:translate(-50%,-50%) rotate(-8deg) scale(2.2);max-width:none;white-space:nowrap}
.laut.da{transform:translate(-50%,-50%) rotate(-8deg) scale(1)}
.titel{max-width:none;white-space:nowrap;text-align:center;color:#fff;font:900 5.4cqw Impact,"Arial Black",system-ui;letter-spacing:.06em;-webkit-text-stroke:.12cqw rgba(0,0,0,.6);text-shadow:0 .3cqw 1.5cqw rgba(0,0,0,.8);transition:opacity 1.4s ease,transform 1.6s ease}
.titel small{display:block;font:italic 700 2.1cqw Georgia,serif;letter-spacing:.1em;color:#ffd75e;text-shadow:0 0 .6cqw #000,0 0 1.2cqw #000;-webkit-text-stroke:0}
.filmfuss{display:flex;gap:8px;align-items:center;margin-top:10px}
.filmfuss span{font-weight:700;color:#c9cfda;white-space:nowrap}
.filmfuss .btn{margin:0}
@media (max-width:600px){.f-t{max-width:46%}.sprech,.fluester{font-size:2.9cqw}.schrei{font-size:3.6cqw}.kasten{font-size:2.8cqw;max-width:80%}.f-t .wer{font-size:1.8cqw}}
`; document.head.appendChild(st); })();

/* ---------- Abspielen: man klickt selbst weiter ---------- */
let storyRaf=null; // (für stoppeAlles, wird nicht mehr für Animation gebraucht)
function storyBild(n){ return STORY_PFAD+n+'.jpg'; }
function zwischensequenz(key,danach){
  stoppeAlles();
  const S=STORY[key]; if(!S){ danach(); return; }
  const schmal=(app.clientWidth||900)<600;
  app.innerHTML=`
  <div class="filmbox">
    <div class="filmkopf"><span>${esc(S.titel)}</span>${tonKnopf()}</div>
    <div class="film" id="film"><div class="f-bilder"></div><div class="f-fx" id="ffx"></div><div class="f-texte" id="ftexte"></div><div class="f-balken o"></div><div class="f-balken u"></div><div class="f-tipp" id="ftipp">▶ Tippen</div></div>
    ${schmal?'<p class="klein" style="margin:6px 0 0;text-align:center;color:#c9cfda">📱 Tipp: Handy quer halten</p>':''}
    <div class="filmfuss"><span id="pnr"></span><button class="btn" id="sweiter">Weiter ▶</button><button class="btn zweit" id="sskip">⏭ Überspringen</button></div>
  </div>`;
  const film=document.getElementById('film'), bilder=film.querySelector('.f-bilder'), texte=document.getElementById('ftexte'), fx=document.getElementById('ffx'), tipp=document.getElementById('ftipp');
  // Bilder vorladen
  S.szenen.forEach(z=>{ const im=new Image(); im.src=storyBild(z.b); });
  let i=-1, timer=[], aktuell=null, gezeigt=0, vorbei=false;
  const leeren=()=>{ timer.forEach(clearTimeout); timer=[]; };
  const textEl=(T,sofort)=>{ const [art,wer,text,x,y,zip]=T; const d=document.createElement('div');
    d.className='f-t '+art+(wer?' w-'+wer:'')+(zip?' z-'+zip:'')+(sofort?' da':'');
    d.style.left=x+'%'; d.style.top=y+'%';
    d.innerHTML=(wer&&art!=='laut'?`<span class="wer">${WER_NAME[wer]}</span>`:'')+`<span>${text}</span>`;
    texte.appendChild(d); if(!sofort) requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('da'))); };
  const alleDa=()=>gezeigt>=S.szenen[i].t.length;
  const tippZeigen=()=>{ tipp.style.display=alleDa()?'block':'none'; };
  function zeige(n){
    leeren(); i=n; gezeigt=0; const E=S.szenen[i];
    document.getElementById('pnr').textContent=(i+1)+' / '+S.szenen.length;
    document.getElementById('sweiter').textContent=i===S.szenen.length-1?'Weiter ▶▶':'Weiter ▶';
    if(E.m) musik(E.m); else if(i===0) musik('story');
    const img=document.createElement('div'); img.className='f-bild'; img.style.backgroundImage=`url(${storyBild(E.b)})`;
    const k=E.k||[1,0,0,1.1,0,0];
    img.style.transform=`scale(${k[0]}) translate(${k[1]}%,${k[2]}%)`;
    img.style.transition='transform 9s cubic-bezier(.25,.1,.3,1), opacity .8s ease'; img.style.opacity=0; bilder.appendChild(img);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ img.style.opacity=1; img.style.transform=`scale(${k[3]}) translate(${k[4]}%,${k[5]}%)`; }));
    if(aktuell){ const alt=aktuell; setTimeout(()=>alt.remove(),900); } aktuell=img;
    texte.innerHTML=''; fx.className='f-fx'; tipp.style.display='none';
    if(E.fx) timer.push(setTimeout(()=>{ fx.className='f-fx '+E.fx; if(E.fx==='beben'||E.fx==='blitz'){ film.classList.remove('bebt'); void film.offsetWidth; film.classList.add('bebt'); } },(E.fxAb||.3)*1000));
    if(E.s) timer.push(setTimeout(()=>sfx(E.s),(E.sAb||.3)*1000));
    // Texte erscheinen nacheinander von selbst, danach wartet die Szene auf einen Klick
    E.t.forEach((T,j)=>timer.push(setTimeout(()=>{ textEl(T,false); gezeigt=j+1; tippZeigen(); },(0.7+j*1.3)*1000)));
    if(!E.t.length) timer.push(setTimeout(()=>tippZeigen(),900));
  }
  const ende=()=>{ if(vorbei) return; vorbei=true; leeren(); document.onkeydown=null; danach(); };
  function weiter(){
    if(vorbei) return;
    if(!alleDa()){ leeren(); texte.innerHTML=''; S.szenen[i].t.forEach(T=>textEl(T,true)); gezeigt=S.szenen[i].t.length; tippZeigen(); return; }
    if(i+1>=S.szenen.length){ ende(); return; }
    zeige(i+1);
  }
  document.getElementById('sweiter').onclick=weiter;
  document.getElementById('sskip').onclick=ende;
  film.addEventListener('pointerdown',e=>{ e.preventDefault(); weiter(); });
  document.onkeydown=e=>{ if(e.code==='Space'||e.code==='Enter'||e.code==='ArrowRight'){ e.preventDefault(); weiter(); } if(e.code==='Escape'){ e.preventDefault(); ende(); } };
  zeige(0);
  window.scrollTo({top:0,behavior:'smooth'});
}
