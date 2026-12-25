/* Alles, was sich leicht ändern lässt: Jahre, Kapitel, Texte. Zeit t = Jahr minus 1987, z. B. Juni 2011 = 24.45 */
export const START=1987, DAUER=40, HEUTE=2026;            // geboren am 31.12.1986, eine Sekunde je Jahr
export const TEMPO=.7;                                     // unter 1 = gemütlicher
export const KAPITEL=[
  {t:0,   id:'kind',   titel:'Kindheit',         unter:'Klein, aber laut',                   oben:'#2f4fb0', unten:'#f4b070', berg:.45, bergfarbe:'#4a7a9a', sonne:'#ffe0b0', himmel:'#a8b8f0', erde:'#5a6a48', licht:1, wolken:1},
  {t:8,   id:'jugend', titel:'Holzhausen',       unter:'Ein Junge, ein Ball',                oben:'#3a2f9a', unten:'#ff9a68', berg:.45, bergfarbe:'#5a4a92', sonne:'#ffcf98', himmel:'#a89ae8', erde:'#6a5048', licht:1, wolken:1},
  {t:18.5,id:'uni',    titel:'Schwäbisch Gmünd', unter:'Soziologie, tagsüber jedenfalls',    oben:'#24147a', unten:'#c86ac0', berg:.45, bergfarbe:'#4a3288', sonne:'#ffd0c0', himmel:'#9a8af0', erde:'#5a4068', licht:.95, wolken:1, sterne:.6, mond:1},
  {t:22,  id:'party',  titel:'Durchgefeiert',    unter:'Trettmann an!',                      oben:'#0c0634', unten:'#6a1a90', berg:.4,  bergfarbe:'#24104f', sonne:'#e8c8ff', himmel:'#8a70e8', erde:'#7a3078', licht:.9, wolken:.5, sterne:1, mond:1, polar:.8},
  {t:27,  id:'familie',titel:'Papa Hannes',      unter:'Jetzt wird es wild',                 oben:'#2458b0', unten:'#e09ac8', berg:.85, bergfarbe:'#4a7aa0', sonne:'#ffe6bc', himmel:'#b0b8f0', erde:'#5a6a50', licht:1.02, wolken:1},
  {t:31,  id:'ski',    titel:'Skitour',          unter:'Erst hoch, dann Pulverschnee',       oben:'#16288a', unten:'#78b4e8', berg:1,   bergfarbe:'#4a6ab8', sonne:'#fff0dc', himmel:'#98b0f0', erde:'#6a80b8', licht:.86, wolken:.7, sterne:.3, polar:.8},
  {t:35.5,id:'vielfalt',titel:'Fachstelle Vielfalt', unter:'Hier ist Hannes der Chef',       oben:'#42228f', unten:'#ff9c70', berg:.5,  bergfarbe:'#7a4a92', sonne:'#ffd8a8', himmel:'#b8a0f0', erde:'#6a5058', licht:1.02, wolken:1}
];
/* Kleine Rufe unterwegs, ohne Anhalten */
export const MOMENTE=[
  {t:16.1, a:'Lange Haare!',     b:'Hannes ist jetzt 16'},
  {t:25.55,a:'Als Letzter heim', b:'Vorher hilft er noch beim Aufräumen'},
  {t:29.8, a:'Baumgartenschneid', b:'Wandern mit der ganzen Familie'}
];
/* Stationen: Das Spiel hält an und zeigt eine große Karte. id gehört zu KARTEN */
export const STATIONEN=[
  {t:.25,  id:'baby',      jahr:'1986'},
  {t:8.3,  id:'holzhausen',jahr:'1995'},
  {t:18.75,id:'studium',   jahr:'Studium'},
  {t:22.25,id:'party',     jahr:'Die Nächte'},
  {t:24.45,id:'aurelia',   jahr:'Juni 2011'},
  {t:27.4, id:'tochter1',  jahr:'2014'},
  {t:31.25,id:'skitour',   jahr:'Ab in die Berge'},
  {t:32.6, id:'tochter2',  jahr:'2019'},
  {t:35.75,id:'vielfalt',  jahr:'Der Job'},
  {t:37.05,id:'ruecken',   jahr:'2024'}
];
export const BESEN=[25.45,26.95];
export const WOERTER={uni:['HABITUS','DISKURS','EMPIRIE','HAUSARBEIT'],familie:['1. MAL SAGEN','2. MAL SAGEN','3. MAL SAGEN!'],vielfalt:['ANTRAG','PROTOKOLL','TEAMSITZUNG']};
export const SPRUECHE=['Stark!','Großartig!'];
/* Rang = Bemerkung im Zeugnis */
export const RAENGE=[[40,'Stark! Großartig!'],[34,'Großartig!'],[25,'Stark!'],[12,'lebhaft, aber korrekt'],[0,'lebhaft']];
/* f = Farbe des Rahmens: r rot, g grün, u blau, w hell, m golden. kosten: Zahl oder Farbe */
export const KARTEN={
  drache:{f:'r',name:'Roter Drache',typ:'Kreatur: Drache',kosten:[4,'r','r'],text:'Fliegt voraus und räumt dir den Weg frei.',zitat:'„Stark!“',wert:'5/5'},
  kraft:{f:'g',name:'Grüne Kraft',typ:'Spontanzauber',kosten:['g'],text:'Hannes wächst riesig und trampelt alles nieder.',zitat:'„Großartig!“',wert:'+4/+4'},
  baby:{f:'w',name:'Klein-Hannes',typ:'Kreatur: Baby',kosten:['w'],text:'Kommt am 31.12.1986 ins Spiel. Hält sofort alle anderen wach.',zitat:'Pünktlich zum Feuerwerk.',wert:'1/1'},
  holzhausen:{f:'g',name:'Umzug nach Holzhausen',typ:'Verzauberung',kosten:[1,'g'],text:'Ab der 3. Klasse. Hannes erhält einen Fußball und gibt ihn nicht mehr her.',zitat:'Zeugnis: lebhaft, aber korrekt.'},
  studium:{f:'u',name:'Soziologiestudium',typ:'Hexerei',kosten:[2,'u','u'],text:'Schwäbisch Gmünd. Ziehe sieben Bücher. Lege sie weg und geh feiern.',zitat:'Alles eine Frage der Gesellschaft.'},
  party:{f:'r',name:'Endlose Party',typ:'Verzauberung',kosten:[1,'r','r'],text:'Hannes kommt als Erster, geht als Letzter und hilft beim Aufräumen.',zitat:'Trettmann an, Hannes auf die Tanzfläche.'},
  aurelia:{f:'m',name:'Aurelia',typ:'Legendäre Kreatur',kosten:['r','g','w'],text:'Vorm Café Kosmos quatscht Hannes sie an. Sie bleibt für immer im Spiel.',zitat:'„Großartig!“',wert:'∞/∞'},
  tochter1:{f:'g',name:'Tochter Nummer eins',typ:'Kreatur: Waldfee',kosten:['g','w'],text:'Hannes wird Papa. Hört garantiert, spätestens beim 3. Mal.',zitat:'„Stark!“',wert:'2/2'},
  tochter2:{f:'m',name:'Tochter Nummer zwei',typ:'Kreatur: Wirbelwind',kosten:['r','g'],text:'Eile. Verdoppelt die Lautstärke und die Freude im Haus.',zitat:'„Großartig!“',wert:'2/2'},
  skitour:{f:'u',name:'Skitour',typ:'Abenteuer',kosten:[2,'u'],text:'Erst zwei Stunden hoch. Dann fliegt Hannes durch den Pulverschnee.',zitat:'Oben schmeckt das Bier am besten.'},
  vielfalt:{f:'m',name:'Fachstelle Vielfalt',typ:'Legendäre Verzauberung',kosten:['w','u','r','g'],text:'Hannes leitet sie. Alle Kreaturen sind willkommen.',zitat:'„Stark! Großartig!“'},
  ruecken:{f:'s',name:'Fluch des Rückens',typ:'Verzauberung: Aura',kosten:[2,'s','s'],text:'Zwingt sogar Hannes in die Knie. Setze eine Runde aus.',zitat:'Er steht wieder auf. Natürlich.'}
};
/* Vorschläge für „Wer bist du für Hannes?“, frei eintippen geht auch */
export const ROLLEN=['Freund','Freundin','Familie','Kollege','Kollegin','Schulfreund','Schulfreundin','Studienfreund','Studienfreundin','Partyfreund','Partyfreundin','Nachbar','Nachbarin'];
export const gastKarte=(n,j,rolle)=>({f:'m',name:n,typ:'Kreatur: '+(rolle||'Lieblingsmensch'),kosten:['r','g'],text:j<=1986?'War schon immer im Spiel. Ihr sammelt ab jetzt doppelte Punkte.':`Kommt ${j} ins Spiel. Ihr sammelt ab jetzt doppelte Punkte.`,zitat:'Ohne dich wäre es nur halb so schön.',wert:'4/4'});
export const KARTENZEIT=[[5.2,'kraft'],[14,'drache'],[20,'kraft'],[29.2,'drache'],[33.7,'kraft']];
