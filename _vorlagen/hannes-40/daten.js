/* Alles, was sich leicht ändern lässt: Jahre, Kapitel, Texte. Zeit t = Jahr minus 1987, z. B. Juni 2011 = 24.45 */
export const START=1987, DAUER=40, HEUTE=2026;            // geboren am 31.12.1986, eine Sekunde je Jahr
export const KAPITEL=[
  {t:0,   id:'kind',   titel:'Buchloe',          unter:'Ein Kind, ein Ball',                       oben:'#3f8fdc', unten:'#e8f0ea', berg:.35, bergfarbe:'#7aa890', sonne:'#fff0d8', himmel:'#cfe4f7', erde:'#9a8a62', licht:1},
  {t:8.7, id:'jugend', titel:'Holzhausen',       unter:'Ab der 3. Klasse. Die Haare wachsen',      oben:'#3f74c8', unten:'#f8dcc0', berg:.42, bergfarbe:'#8088a8', sonne:'#ffe2b8', himmel:'#dcdcea', erde:'#8a7a62', licht:1},
  {t:18.5,id:'uni',    titel:'Schwäbisch Gmünd', unter:'Soziologie, tagsüber jedenfalls',          oben:'#4a90b8', unten:'#fbe8c4', berg:.3,  bergfarbe:'#8a9a78', sonne:'#ffeac8', himmel:'#e2e8e4', erde:'#a08a68', licht:1},
  {t:22,  id:'party',  titel:'Durchgefeiert',    unter:'Trettmann an, Hannes auf die Tanzfläche',  oben:'#0c0630', unten:'#5f1f8a', berg:.12, bergfarbe:'#1a0d45', sonne:'#c8b4ff', himmel:'#9a7ae8', erde:'#a0508a', licht:.72, sterne:1},
  {t:27,  id:'familie',titel:'Papa Hannes',      unter:'2014: Tochter Nummer eins ist da!',        oben:'#3a86d8', unten:'#e4f0f4', berg:.85, bergfarbe:'#6f9088', sonne:'#fff0d0', himmel:'#d4e6f4', erde:'#8a9a5a', licht:1.05},
  {t:31,  id:'ski',    titel:'Skitour',          unter:'Erst hoch, dann Pulverschnee',             oben:'#1c66d0', unten:'#dcf0ff', berg:1,   bergfarbe:'#7fa4d8', sonne:'#fffaf0', himmel:'#d5e8ff', erde:'#a9c4f0', licht:1},
  {t:35.5,id:'vielfalt',titel:'Fachstelle Vielfalt', unter:'Hier ist Hannes der Chef',              oben:'#4a68c8', unten:'#ffd8a8', berg:.5,  bergfarbe:'#7a78a8', sonne:'#ffe0b0', himmel:'#f0dcd4', erde:'#a08a70', licht:1}
];
/* Kleine Geschichten unterwegs */
export const MOMENTE=[
  {t:12.6, a:'Zeugnis', b:'„lebhaft, aber korrekt“, und zwar jedes Jahr'},
  {t:20.2, a:'Als Erster da', b:'Hannes ist schon auf der Party'},
  {t:24.45,a:'Juni 2011', b:'Vorm Café Kosmos quatscht Hannes Aurelia an', art:'kosmos'},
  {t:25.6, a:'Als Letzter heim', b:'Vorher hilft er noch beim Aufräumen', art:'besen'},
  {t:29.7, a:'Baumgartenschneid', b:'Wandern mit der ganzen Familie'},
  {t:32.5, a:'2019', b:'Tochter Nummer zwei fährt gleich mit', art:'kind2'}
];
export const BESEN=[25.45,26.95];
export const WOERTER={uni:['HABITUS','DISKURS','EMPIRIE','HAUSARBEIT'],familie:['1. MAL SAGEN','2. MAL SAGEN','3. MAL SAGEN!'],vielfalt:['ANTRAG','PROTOKOLL','TEAMSITZUNG']};
export const SPRUECHE=['Stark!','Großartig!'];
/* Rang = Bemerkung im Zeugnis */
export const RAENGE=[[40,'Stark! Großartig!'],[34,'Großartig!'],[25,'Stark!'],[12,'lebhaft, aber korrekt'],[0,'lebhaft']];
export const KARTEN={
  drache:{name:'Roter Drache',typ:'Kreatur: Drache',kosten:[4,'r','r'],text:'Fliegt voraus und räumt dir vier Jahre lang den Weg frei.',zitat:'„Stark!“',wert:'5/5'},
  kraft:{name:'Grüne Kraft',typ:'Spontanzauber',kosten:['g'],text:'Hannes wächst riesig und trampelt alles nieder.',zitat:'„Großartig!“',wert:'+4/+4'}};
export const KARTENZEIT=[[6,'kraft'],[14,'drache'],[19,'kraft'],[28,'drache'],[33,'kraft'],[37,'drache']];
