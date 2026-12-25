/* Alles, was sich leicht ändern lässt: Jahre, Kapitel, Texte. Zeit t = Jahr minus 1987, z. B. Juni 2011 = 24.45 */
export const START=1987, DAUER=40, HEUTE=2026;            // geboren am 31.12.1986, eine Sekunde je Jahr
export const TEMPO=.7;                                     // unter 1 = gemütlicher
export const KAPITEL=[
  {t:0,   id:'kind',   titel:'Buchloe',          unter:'Ein Kind, ein Ball',                 oben:'#2f8cf0', unten:'#c8f4ff', berg:.35, bergfarbe:'#5fc8a0', sonne:'#fff4dc', himmel:'#e4f2ff', erde:'#a8c88a', licht:1, wolken:1},
  {t:8.7, id:'jugend', titel:'Holzhausen',       unter:'Die Haare wachsen',                  oben:'#5a6af0', unten:'#ffd8b0', berg:.42, bergfarbe:'#7a8ad8', sonne:'#ffe8c0', himmel:'#f0e4ff', erde:'#b8a08a', licht:1, wolken:1},
  {t:18.5,id:'uni',    titel:'Schwäbisch Gmünd', unter:'Soziologie, tagsüber jedenfalls',    oben:'#6a3ad8', unten:'#ffc8d8', berg:.4,  bergfarbe:'#9a7ae0', sonne:'#ffe4d0', himmel:'#ecd8ff', erde:'#b890c0', licht:1, wolken:.8, sterne:.5, mond:1},
  {t:22,  id:'party',  titel:'Durchgefeiert',    unter:'Trettmann an!',                      oben:'#1a0a50', unten:'#a030b0', berg:.3,  bergfarbe:'#3a1a80', sonne:'#e0c8ff', himmel:'#b89aff', erde:'#c060b0', licht:.86, sterne:1, mond:1, polar:1},
  {t:27,  id:'familie',titel:'Papa Hannes',      unter:'Jetzt wird es wild',                 oben:'#30a0f0', unten:'#ffe8f0', berg:.85, bergfarbe:'#6ab8c8', sonne:'#fff4dc', himmel:'#f0f0ff', erde:'#a8d08a', licht:1.02, wolken:1},
  {t:31,  id:'ski',    titel:'Skitour',          unter:'Erst hoch, dann Pulverschnee',       oben:'#2a5ae0', unten:'#c8f0ff', berg:1,   bergfarbe:'#7aa8f0', sonne:'#ffffff', himmel:'#e0ecff', erde:'#a8c4ff', licht:.98, wolken:.5, polar:.7},
  {t:35.5,id:'vielfalt',titel:'Fachstelle Vielfalt', unter:'Hier ist Hannes der Chef',       oben:'#7a5af0', unten:'#ffd0a0', berg:.5,  bergfarbe:'#b88ae0', sonne:'#ffecd0', himmel:'#ffe4f4', erde:'#d0a8a0', licht:1.02, wolken:1}
];
/* Kleine Rufe unterwegs, ohne Anhalten */
export const MOMENTE=[
  {t:25.55,a:'Als Letzter heim', b:'Vorher hilft er noch beim Aufräumen'},
  {t:29.8, a:'Baumgartenschneid', b:'Wandern mit der ganzen Familie'}
];
/* Stationen: Das Spiel hält an und zeigt eine große Karte. id gehört zu KARTEN */
export const STATIONEN=[
  {t:.25,  id:'baby',      jahr:'1986'},
  {t:8.95, id:'holzhausen',jahr:'1995'},
  {t:18.75,id:'studium',   jahr:'Studium'},
  {t:22.25,id:'party',     jahr:'Die Nächte'},
  {t:24.45,id:'aurelia',   jahr:'Juni 2011'},
  {t:27.4, id:'tochter1',  jahr:'2014'},
  {t:31.25,id:'skitour',   jahr:'Ab in die Berge'},
  {t:32.6, id:'tochter2',  jahr:'2019'},
  {t:35.75,id:'vielfalt',  jahr:'Der Job'}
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
  baby:{f:'w',name:'Klein-Hannes',typ:'Kreatur: Baby',kosten:['w'],text:'Kommt am 31.12.1986 in Buchloe ins Spiel. Sucht sofort einen Fußball.',zitat:'Pünktlich zum Feuerwerk.',wert:'1/1'},
  holzhausen:{f:'g',name:'Umzug nach Holzhausen',typ:'Verzauberung',kosten:[1,'g'],text:'Ab der 3. Klasse. Die Haare wachsen jede Runde ein Stück.',zitat:'Zeugnis: lebhaft, aber korrekt.'},
  studium:{f:'u',name:'Soziologiestudium',typ:'Hexerei',kosten:[2,'u','u'],text:'Schwäbisch Gmünd. Ziehe sieben Bücher. Lege sie weg und geh feiern.',zitat:'Alles eine Frage der Gesellschaft.'},
  party:{f:'r',name:'Endlose Party',typ:'Verzauberung',kosten:[1,'r','r'],text:'Hannes kommt als Erster, geht als Letzter und hilft beim Aufräumen.',zitat:'Trettmann an, Hannes auf die Tanzfläche.'},
  aurelia:{f:'m',name:'Aurelia',typ:'Legendäre Kreatur',kosten:['r','g','w'],text:'Vorm Café Kosmos quatscht Hannes sie an. Sie bleibt für immer im Spiel.',zitat:'„Großartig!“',wert:'∞/∞'},
  tochter1:{f:'g',name:'Tochter Nummer eins',typ:'Kreatur: Waldfee',kosten:['g','w'],text:'Hannes wird Papa. Hört garantiert, spätestens beim 3. Mal.',zitat:'„Stark!“',wert:'2/2'},
  tochter2:{f:'m',name:'Tochter Nummer zwei',typ:'Kreatur: Wirbelwind',kosten:['r','g'],text:'Eile. Verdoppelt die Lautstärke und die Freude im Haus.',zitat:'„Großartig!“',wert:'2/2'},
  skitour:{f:'u',name:'Skitour',typ:'Abenteuer',kosten:[2,'u'],text:'Erst zwei Stunden hoch. Dann fliegt Hannes durch den Pulverschnee.',zitat:'Oben schmeckt das Bier am besten.'},
  vielfalt:{f:'m',name:'Fachstelle Vielfalt',typ:'Legendäre Verzauberung',kosten:['w','u','r','g'],text:'Hannes leitet sie. Alle Kreaturen sind willkommen.',zitat:'„Stark! Großartig!“'}
};
export const gastKarte=(n,j)=>({f:'m',name:n,typ:'Kreatur: Lieblingsmensch',kosten:['r','g'],text:j<=1986?'War schon immer im Spiel. Ihr sammelt ab jetzt doppelte Punkte.':`Kommt ${j} ins Spiel. Ihr sammelt ab jetzt doppelte Punkte.`,zitat:'Ohne dich wäre es nur halb so schön.',wert:'4/4'});
export const KARTENZEIT=[[5.2,'kraft'],[14,'drache'],[20,'kraft'],[29.2,'drache'],[33.7,'kraft']];
