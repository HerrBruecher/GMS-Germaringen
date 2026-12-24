/* =====================================================================
   WiKi Quest, Geburtstagslevel für Felix – alle Texte, Gegner, Waren
   ===================================================================== */
const FEIER={ vorname:'Felix', name:'Felix Kügle', alter:30, schule:'Mittelschule Germaringen',
  /* Sprechblasen und Schilder der Tanzsequenz. wer: wer spricht (Kamera fährt hin), '' = großes Schild */
  tanz:[
    {wer:'', text:'ÜBERRASCHUNG, FELIX!', d:4.5},
    {wer:'info', text:'Alles Gute zum 30. Geburtstag, Felix Kügle!', d:5},
    {wer:'klara', text:'Danke für deinen unermüdlichen Einsatz an der Mittelschule Germaringen!', d:6},
    {wer:'kal', text:'Ich habe nachgerechnet: Ohne dich geht die Rechnung hier nicht auf.', d:6},
    {wer:'', text:'DANKE, FELIX!', d:4.5},
    {wer:'torte', text:'Wir haben uns nur so geärgert, damit du heute ordentlich Konfetti bekommst.', d:6},
    {wer:'toni', text:'Auf dich! Und jetzt: alle auf die Tanzfläche!', d:5},
    {wer:'', text:'F · E · L · I · X', d:5},
    {wer:'', text:'30 JAHRE FELIX KÜGLE', d:6}
  ]
};
const WELTEN=[
{ name:'Die Festwiese', thema:'Felix wird 30',
  farben:{boden:'#5fb85c',boden2:'#58ae55',raster:'rgba(0,0,0,.05)',hind:'party',fluessig:'wasser'},
  formel:{tokens:['F','E','L','I','X']},
  gegner:['ballon','geschenk','kerze','partyhut','troete','pinata','disco','kanone','torte'], gegnerHP:4, tempo:56, maxGegner:10,
  npcs:[
    {id:'klara', name:'Konfetti-Klara', farbe:'#d98cb3', frage:'Welche Formel berechnet dein neues Alter richtig?', o:['=29+1','=JETZT()-KEINEAHNUNG()','=GEFÜHLT(21)'], e:'Rechnerisch stimmt =29+1. Wir lassen heute aber alles gelten.'},
    {id:'toni', name:'Torten-Toni', farbe:'#5a8fe0', frage:'Was darf man ab 30 ganz offiziell?', o:['beides, und zwar ab sofort','um 21 Uhr müde sein','beim Aufstehen Geräusche machen'], e:'Mit 30 geht das alles. Müde sein aber erst nach der Party.'}
  ] }
];
/* art = Verhalten wie im Original. effekt = was beim Besiegen passiert */
const GEGNER={
  ballon:{name:'Aufgeblasener Ballon', farbe:'#ff4d6d', dunkel:'#7a0f3c', art:'schweben', hp:.6, tempo:1, schaden:1, effekt:'konfetti'},
  geschenk:{name:'Hüpfgeschenk', farbe:'#5b8cff', dunkel:'#20246b', art:'hopsen', hp:1, tempo:1, schaden:1, effekt:'konfetti'},
  kerze:{name:'Brennende Kerze', farbe:'#ffc93c', dunkel:'#e8394a', art:'laufen', hp:.8, tempo:1.05, schaden:1, effekt:'feuerwerk'},
  partyhut:{name:'Rasender Partyhut', farbe:'#a56bff', dunkel:'#3a1670', art:'sturm', hp:1.1, tempo:.6, schaden:1, effekt:'konfetti'},
  troete:{name:'Freche Tröte', farbe:'#ff8a2b', dunkel:'#7a2f10', art:'skorpion', hp:1.1, tempo:.8, schaden:1, effekt:'konfetti', schuss:{farbe:'#4fc3ff',pause:2.8,weit:220}},
  pinata:{name:'Bockige Piñata', farbe:'#ff4d8d', dunkel:'#7ddc5a', art:'springen', hp:1.4, tempo:1, schaden:1, effekt:'konfetti'},
  disco:{name:'Durchgedrehte Discokugel', farbe:'#dfe8ff', dunkel:'#5a6380', art:'kreisen', hp:.9, tempo:1.25, schaden:1, effekt:'feuerwerk'},
  kanone:{name:'Konfettikanone', farbe:'#e8394a', dunkel:'#6b1030', art:'pflanze', hp:1.3, tempo:0, schaden:1, effekt:'feuerwerk', schuss:{farbe:'#ffd23f',pause:2.4,weit:240}},
  torte:{name:'Torten-Golem', farbe:'#ff8fc0', dunkel:'#8a4a2a', art:'golem', hp:2.6, tempo:.55, schaden:1, effekt:'beides'}
};
const WAFFENARTEN={
  s:{name:'Schwert', was:'ausgewogen', cool:0.32, breite:30, stufen:[
    {name:'Holzschwert', schaden:1, reichweite:26, farbe:'#b07a3c'},
    {name:'Eisenschwert', schaden:2, reichweite:30, farbe:'#c8d2dc'},
    {name:'Kristallschwert', schaden:3, reichweite:33, farbe:'#8ff0e2'},
    {name:'Formel-Klinge', schaden:4, reichweite:36, farbe:'#ffd23f'}]},
  a:{name:'Axt', was:'viel Schaden, kurze Reichweite', cool:0.4, breite:42, stufen:[null,
    {name:'Eisenaxt', schaden:3, reichweite:21, farbe:'#c8d2dc'},
    {name:'Kristallaxt', schaden:4.5, reichweite:23, farbe:'#8ff0e2'},
    {name:'Formel-Axt', schaden:6, reichweite:25, farbe:'#ffd23f'}]},
  p:{name:'Speer', was:'weniger Schaden, große Reichweite', cool:0.34, breite:24, stufen:[null,
    {name:'Eisenspeer', schaden:1.5, reichweite:50, farbe:'#c8d2dc'},
    {name:'Kristallspeer', schaden:2.5, reichweite:55, farbe:'#8ff0e2'},
    {name:'Formel-Speer', schaden:3.5, reichweite:60, farbe:'#ffd23f'}]}
};
/* Fernkampf (Taste F): felder = Reichweite in Spielfeldern */
const FERNKAMPF=[
  {name:'Bogen', icon:'🏹', kurz:'Bogen', schaden:1, felder:3, cool:1.1},
  {name:'Feuerball', icon:'🔥', kurz:'Feuer', schaden:2, felder:4, cool:1.65, farben:['#fff3bf','#ff9f1c','#e8394a']},
  {name:'Feuerball II', icon:'🔥', kurz:'Feuer', schaden:3, felder:5, cool:1.65, farben:['#ffffff','#ffd43b','#ff6b00']},
  {name:'Feuerball III', icon:'🔥', kurz:'Feuer', schaden:4, felder:6, cool:1.65, farben:['#ffffff','#74c0fc','#1c6fe0']},
  {name:'Feuerball IV', icon:'🔥', kurz:'Feuer', schaden:5, felder:7, cool:1.65, farben:['#ffffff','#d0a2ff','#8a3ffc']}
];
/* Tierische Begleiter. kampf: zunge = trifft aus der Ferne, kratzen/beissen = läuft hin, stampfen = alle ringsum.
   sicht = so weit (Pixel) bemerkt das Tier Monster, weite = Reichweite des Angriffs */
const BEGLEITER=[null,
  {id:'frosch', name:'Frosch Ferdi', icon:'🐸', kampf:'zunge', schaden:0.5, weite:115, sicht:115, cool:1.5, tempo:128, preis:70, text:'schnappt mit der langen Zunge zu. Schaden 0,5, große Reichweite', farbe:'#5fc04a', dunkel:'#2f7a2a'},
  {id:'katze', name:'Katze Mieze', icon:'🐱', kampf:'kratzen', schaden:0.5, weite:26, sicht:135, cool:0.65, tempo:172, preis:80, text:'springt hin und kratzt sehr schnell. Schaden 0,5, kurze Reichweite', farbe:'#f0a04b', dunkel:'#b5651d'},
  {id:'hund', name:'Hund Bello', icon:'🐶', kampf:'beissen', schaden:1, weite:26, sicht:180, cool:1.3, tempo:160, preis:90, text:'rennt weit vor und beißt zu. Schaden 1, kurze Reichweite', farbe:'#c98b4a', dunkel:'#6e4523'},
  {id:'nilpferd', name:'Nilpferd Hippo', icon:'🦛', kampf:'stampfen', schaden:2, weite:50, sicht:95, cool:2.8, tempo:112, preis:120, text:'stampft auf und trifft alle Monster ringsum. Schaden 2, langsam', farbe:'#9a8fb0', dunkel:'#5e5474'}
];
const RUNDUM_COOL=5;
/* Heute kostet alles nichts. preise zeigt nur, was es sonst kostet (ein Wert je Stufe). feld = Name im Spielstand */
const SHOP=[
  {gruppe:'⚔️ Waffen', id:'s', feld:'waffe', preise:[50,75,100]},
  {gruppe:'⚔️ Waffen', id:'a', feld:'axt', preise:[60,80,105]},
  {gruppe:'⚔️ Waffen', id:'p', feld:'speer', preise:[60,80,105]},
  {gruppe:'🎯 Schießen und Können', id:'fern', feld:'fern', preise:[55,70,90,110]},
  {gruppe:'🎯 Schießen und Können', id:'rundum', feld:'rundum', preise:[85], name:'Rundumschlag', icon:'🌀', text:'Trifft alles ringsum'},
  {gruppe:'🎯 Schießen und Können', id:'wasser', feld:'wasser', preise:[75], name:'Bowleläufer', icon:'🍹', text:'Lauf über die Bowle'},
  {gruppe:'🛡️ Zum Anziehen', id:'ruestung', feld:'ruestung', preise:[40,60,90]},
  {gruppe:'🛡️ Zum Anziehen', id:'schuhe', feld:'schuhe', preise:[45,80]},
  {gruppe:'🎁 Ab 30 empfohlen', id:'salbe', feld:'salbe', preise:[30], name:'Rückensalbe', icon:'🧴', text:'+2 Herzen. Gehört ab heute zur Grundausstattung.'},
  {gruppe:'🎁 Ab 30 empfohlen', id:'kaffee', feld:'kaffee', preise:[30], name:'Lehrerzimmer-Kaffee', icon:'☕', text:'+2 Herzen. Schmeckt wie immer, wirkt wie immer.'}
];
const RUESTUNG=[
  {name:'keine', schutz:0},
  {name:'Lederkappe', schutz:0.2, farbe:'#8b5a2b', hell:'#b07a3c'},
  {name:'Eisenhelm', schutz:0.35, farbe:'#9aa7b8', hell:'#dbe4f0'},
  {name:'Ritterrüstung', schutz:0.5, farbe:'#d4a400', hell:'#ffe680'}
];
const SCHUHE=[
  {name:'keine', tempo:0},
  {name:'Laufschuhe', tempo:0.25, farbe:'#e8394a'},
  {name:'Flügelschuhe', tempo:0.5, farbe:'#22b8a8'}
];
