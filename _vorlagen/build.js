// Erzeugt aus Vorlagen + Daten die fertigen, eigenständigen HTML-Dateien.
// Aufruf: node _vorlagen/build.js   (aus dem Repo-Hauptordner)
const fs=require('fs'), path=require('path');
const V=__dirname, ZIEL=path.join(V,'..','excel');
const quizVorlage=fs.readFileSync(path.join(V,'quiz.html'),'utf8');
const spielVorlage=fs.readFileSync(path.join(V,'spiel.html'),'utf8');
const geraet=fs.readFileSync(path.join(V,'geraet.js'),'utf8');
const formel=fs.readFileSync(path.join(V,'formel.js'),'utf8');
const SPIELNAME={invaders:'WiKi-Invaders',asteroids:'WiKi-Asteroids',snake:'WiKi-Snake',flappy:'Flappy WiKi',jump:'WiKi Jump',catcher:'WiKi-Catcher'};
const bereiche=['grundlagen','zellbezug','summe','anzahl','textkette','sverweis'];
const json=o=>JSON.stringify(o).replace(/<\/script/gi,'<\\/script');
const ersetze=(s,platz,wert)=>s.split(platz).join(wert);
// Von Hand gebaute Seiten: gemeinsamen Baustein (Ton, Dreh-Hinweis) einsetzen oder auffrischen
for(const [datei,format] of [['wenn-funktion.html',"{tablet:'',handy:'hoch'}"],['wiki-jump-wenn.html',"{tablet:'quer',handy:'hoch'}"]]){
  const p=path.join(ZIEL,datei); let h=fs.readFileSync(p,'utf8').replace(/<!--GERAET-->[\s\S]*?<!--\/GERAET-->\n?/,'');
  const i=h.indexOf('<script>'); fs.writeFileSync(p,h.slice(0,i)+`<!--GERAET--><script>window.FORMAT=${format};</script>\n<script>\n${geraet}</script><!--/GERAET-->\n`+h.slice(i));
}
for(const b of bereiche){
  const d=require(path.join(V,'daten',b+'.js'));
  const quizDatei=`${b}-quiz.html`, spielDatei=`${b}-${d.spiel.engine}.html`;
  d.quiz.spiel={href:spielDatei,name:SPIELNAME[d.spiel.engine]};
  d.spiel.quiz={href:quizDatei,name:d.quiz.titel.replace(' – Quiz','')};
  let q=ersetze(quizVorlage,'/*TITEL*/',d.quiz.titel);
  q=ersetze(q,'/*GERAET*/',geraet);
  q=ersetze(q,'/*FORMEL*/',formel);
  q=ersetze(q,'/*DATEN*/',json(d.quiz));
  fs.writeFileSync(path.join(ZIEL,quizDatei),q);
  const engine=fs.readFileSync(path.join(V,'engines',d.spiel.engine+'.js'),'utf8');
  let s=ersetze(spielVorlage,'/*TITEL*/',d.spiel.titel);
  s=ersetze(s,'/*GERAET*/',geraet);
  s=ersetze(s,'/*ENGINE*/',engine);
  s=ersetze(s,'/*DATEN*/',json(d.spiel));
  fs.writeFileSync(path.join(ZIEL,spielDatei),s);
  console.log('✓',quizDatei,spielDatei);
}
