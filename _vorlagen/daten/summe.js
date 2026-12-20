const preis5={B2:3.5,B3:12,B4:8,B5:6.5};
module.exports = {
datei:'summe',
quiz:{
  titel:'SUMME – Quiz',
  ueberschrift:'Alles rund um die SUMME-Funktion',
  intro:'<p>Mit <code>=SUMME(B2:B8)</code> addiert Excel viele Zahlen auf einmal. Hier übst du die Schreibweise, Bereiche und typische Fehler.</p>',
  mc:[
    {f:'Was macht die Funktion SUMME?', o:['Sie addiert Zahlen','Sie zählt Zellen','Sie berechnet den Durchschnitt','Sie sucht die größte Zahl'], e:'SUMME <b>addiert</b> alle Zahlen im angegebenen Bereich.'},
    {f:'Welche Schreibweise ist richtig?', o:['=SUMME(B2:B6)','=SUMME(B2-B6)','=SUMME B2:B6','=SUM(B2:B6)'], e:'Funktionsname, Klammer auf, Bereich mit Doppelpunkt, Klammer zu: <code>=SUMME(B2:B6)</code>.'},
    {f:'Was bedeutet der Doppelpunkt in <code>B2:B6</code>?', o:['„bis“: alle Zellen von B2 bis B6','nur B2 und B6','geteilt durch','eine Uhrzeit'], e:'Der Doppelpunkt bedeutet „bis“. B2:B6 sind 5 Zellen.'},
    {f:'Was addiert <code>=SUMME(B2;B6)</code>?', o:['Nur B2 und B6','B2 bis B6','Gar nichts, das ist ein Fehler','B2 bis B6 und dann noch einmal B6'], e:'Das Semikolon trennt einzelne Teile. Es werden also <b>nur B2 und B6</b> addiert.'},
    {f:'Mit welcher Schaltfläche fügt man schnell eine Summe ein?', o:['AutoSumme (Σ)','Rückgängig','Format übertragen','Sortieren'], e:'Die Schaltfläche <b>AutoSumme Σ</b> schlägt den Bereich automatisch vor.'},
    {f:'In B2 bis B4 stehen 3, 5 und „Hallo“. Was ergibt <code>=SUMME(B2:B4)</code>?', o:['8','#WERT!','3','0'], e:'SUMME <b>überspringt Text</b> im Bereich einfach: 3 + 5 = 8.'},
    {f:'Wie viele Zellen addiert <code>=SUMME(A1:B2)</code>?', o:['4','2','3','1'], e:'A1:B2 ist ein Block aus 2 Spalten und 2 Zeilen, also <b>4</b> Zellen.'}
  ],
  zuordnung:[
    {titel:'Was wird addiert?', text:'Ordne jeder Formel zu, was sie macht.', paare:[
      ['=SUMME(B2:B5)','B2 bis B5 addieren'], ['=SUMME(B2;B5)','nur B2 und B5 addieren'], ['=SUMME(B2:D2)','B2 bis D2 in einer Zeile'], ['=SUMME(B2:C3)','4 Zellen im Block'], ['=SUMME(B2:B5)+10','Summe plus 10']
    ]},
    {titel:'Formel und Ergebnis', text:'In B2 bis B5 stehen die Zahlen <b>2, 4, 6 und 8</b>. Welches Ergebnis gehört zu welcher Formel?', tabelle:{kopf:['A','B'],zeilen:[['','2'],['','4'],['','6'],['','8']],start:2}, paare:[
      ['=SUMME(B2:B5)','20'], ['=SUMME(B2;B5)','10'], ['=SUMME(B2:B3)','6'], ['=SUMME(B4:B5)*2','28'], ['=SUMME(B2:B5)/4','5']
    ]}
  ],
  frei:[
    {typ:'ergebnis', titel:'Was kommt heraus?', text:'Welches Ergebnis zeigt B5 an?', tabelle:{kopf:['A','B'],zeilen:[['Mo','5'],['Di','7'],['Mi','8'],['Summe','?']],start:2}, ziel:'B5', formel:'=SUMME(B2:B4)', loesung:['20'], e:'5 + 7 + 8 = <b>20</b>.'},
    {typ:'ergebnis', titel:'Genau hinschauen!', text:'Gleiche Tabelle, aber diesmal steht ein Semikolon in der Formel. Welches Ergebnis zeigt B5?', tabelle:{kopf:['A','B'],zeilen:[['Mo','5'],['Di','7'],['Mi','8'],['Summe','?']],start:2}, ziel:'B5', formel:'=SUMME(B2;B4)', loesung:['13'], e:'Mit Semikolon werden nur B2 und B4 addiert: 5 + 8 = <b>13</b>.'},
    {typ:'formel', titel:'Ausgaben addieren', text:'In <b>B2</b> bis <b>B8</b> stehen die Ausgaben einer Woche. Schreibe in <b>B9</b> eine Formel für die Gesamtausgaben.', tabelle:{kopf:['A','B'],zeilen:[['Tag','Ausgaben'],['Mo','4'],['Di','2,5'],['…','…'],['So','6'],['Summe','?']]},
      testkopf:'Werte in B2:B8', tests:[
        {label:'4; 2,5; 3; 0; 7; 1; 6',zellen:{B2:4,B3:2.5,B4:3,B5:0,B6:7,B7:1,B8:6},soll:23.5},
        {label:'alle 10',zellen:{B2:10,B3:10,B4:10,B5:10,B6:10,B7:10,B8:10},soll:70},
        {label:'nur B8 = 5',zellen:{B8:5},soll:5}],
      pflicht:[{re:'SUMME\\(',hinweis:'Das Ergebnis stimmt, aber benutze bitte die Funktion <code>SUMME</code>, das ist kürzer und sicherer.'}],
      tipp:'Prüfe, ob dein Bereich wirklich von B2 bis B8 geht.', muster:'=SUMME(B2:B8)'},
    {typ:'formel', titel:'Punkte zusammenzählen', text:'In <b>B2</b>, <b>C2</b> und <b>D2</b> stehen die Punkte aus drei Tests. Schreibe in <b>E2</b> eine Formel für die Gesamtpunktzahl.', tabelle:{kopf:['A','B','C','D','E'],zeilen:[['Name','Test 1','Test 2','Test 3','Gesamt'],['Ali','18','22','15','?']]},
      testkopf:'Test 1 / 2 / 3', tests:[{label:'18 / 22 / 15',zellen:{B2:18,C2:22,D2:15},soll:55},{label:'10 / 0 / 30',zellen:{B2:10,C2:0,D2:30},soll:40},{label:'5 / 5 / 5',zellen:{B2:5,C2:5,D2:5},soll:15}],
      pflicht:[{re:'SUMME\\(',hinweis:'Das Ergebnis stimmt, aber benutze bitte die Funktion <code>SUMME</code>.'}],
      tipp:'Die Werte stehen nebeneinander in einer Zeile: von B2 bis D2.', muster:'=SUMME(B2:D2)'},
    {typ:'formel', titel:'Bestellung mit Versand', text:'In <b>B2</b> bis <b>B5</b> stehen die Preise der bestellten Artikel, in <b>E1</b> die Versandkosten. Schreibe in <b>B6</b> eine Formel für den Gesamtbetrag inklusive Versand.', tabelle:{kopf:['A','B','C','D','E'],zeilen:[['Artikel','Preis','','Versand:','4,9'],['Heft','3,5','','',''],['Buch','12','','',''],['Stifte','8','','',''],['Mappe','6,5','','',''],['Gesamt','?','','','']]},
      testkopf:'Preise + Versand', tests:[{label:'30 + 4,90',zellen:{...preis5,E1:4.9},soll:34.9},{label:'30 + 0',zellen:{...preis5,E1:0},soll:30},{label:'4×10 + 5',zellen:{B2:10,B3:10,B4:10,B5:10,E1:5},soll:45}],
      pflicht:[{re:'SUMME\\(',hinweis:'Das Ergebnis stimmt, aber benutze bitte die Funktion <code>SUMME</code> für die Preise.'}],
      tipp:'Erst die Summe der Preise, dann den Versand aus E1 dazuzählen.', muster:'=SUMME(B2:B5)+E1'}
  ]
},
spiel:{
  titel:'WiKi-Snake – SUMME',
  engine:'snake', modus:'formel',
  ueberschrift:'WiKi-Snake: SUMME-Formeln bauen',
  intro:'<p>WiKi schlängelt sich durch die Tabelle! Auf dem Spielfeld liegen Formel-Bausteine. <b>Friss immer den nächsten richtigen Baustein</b>, dann baut sich oben die SUMME-Formel auf. Mit jedem richtigen Baustein wird WiKis Schlange länger.</p><p>Fahr nicht gegen den Rand und nicht in deinen eigenen Schwanz!</p>',
  levels:[
    {titel:'Wochenausgaben', tempo:5, ziel:'In <b>B2</b> bis <b>B8</b> stehen die Ausgaben einer Woche. In B9 soll die <b>Summe</b> stehen.', kurz:'Summe von B2 bis B8', tabelle:{kopf:['A','B'],zeilen:[['Tag','Ausgaben'],['Mo','4'],['…','…'],['So','6'],['Summe','?']]}, schritte:[
      {r:'=SUMME(', f:['=SUM(','SUMME('], t:'Im deutschen Excel heißt es SUMME, und jede Formel beginnt mit =.'},
      {r:'B2', f:['B1','A2'], t:'Die Zahlen beginnen in B2. In B1 steht die Überschrift.'},
      {r:':', f:[';','-'], t:'Der Doppelpunkt bedeutet „bis“. Mit ; würden nur einzelne Zellen addiert.'},
      {r:'B8', f:['B9','B7'], t:'Die letzte Zahl steht in B8. In B9 steht ja die Formel selbst.'},
      {r:')', f:['(',';'], t:'Am Ende wird die Klammer geschlossen.'}
    ]},
    {titel:'Durchschnitt von Tests', tempo:5.5, ziel:'In <b>B2</b> bis <b>D2</b> stehen drei Testergebnisse. Berechne den <b>Durchschnitt</b>: Summe geteilt durch 3.', kurz:'Summe von B2 bis D2, geteilt durch 3', tabelle:{kopf:['A','B','C','D','E'],zeilen:[['Name','Test 1','Test 2','Test 3','Schnitt'],['Ali','18','22','15','?']]}, schritte:[
      {r:'=SUMME(', f:['=SUMME[','=PLUS('], t:'Nach SUMME kommt eine runde Klammer.'},
      {r:'B2:D2', f:['B2;D2','B2:B4'], t:'Die Werte stehen nebeneinander in Zeile 2: von B2 bis D2.'},
      {r:')', f:['(',']'], t:'Erst die Klammer der SUMME schließen, dann teilen.'},
      {r:'/', f:['*',':'], t:'Geteilt wird in Excel mit /.'},
      {r:'3', f:['2','4'], t:'Es sind drei Tests, also durch 3 teilen.'}
    ]},
    {titel:'Bestellung mit Versand', tempo:6, ziel:'Die Preise stehen in <b>B2</b> bis <b>B5</b>, die Versandkosten in <b>E1</b>. Berechne den <b>Gesamtbetrag</b>.', kurz:'Summe B2 bis B5 plus Versand in E1', tabelle:{kopf:['A','B','C','D','E'],zeilen:[['Artikel','Preis','','Versand:','4,9'],['Heft','3,5','','',''],['…','…','','',''],['Mappe','6,5','','','']]}, schritte:[
      {r:'=SUMME(', f:['SUMME(','=SUMME)'], t:'Formeln beginnen mit =, nach SUMME kommt „(“.'},
      {r:'B2:B5', f:['B2:B6','B1:B5'], t:'Die Preise stehen in B2 bis B5.'},
      {r:')', f:[';',':'], t:'Erst die SUMME-Klammer schließen.'},
      {r:'+', f:['*','&'], t:'Der Versand wird dazugezählt: +.'},
      {r:'E1', f:['E2','D1'], t:'Die Versandkosten stehen in E1. In D1 steht nur das Wort „Versand:“.'}
    ]},
    {titel:'Gewinn berechnen', tempo:6.5, ziel:'Einnahmen stehen in <b>B2</b> bis <b>B6</b>, Ausgaben in <b>C2</b> bis <b>C6</b>. Berechne den <b>Gewinn</b>: alle Einnahmen minus alle Ausgaben.', kurz:'Summe B2:B6 minus Summe C2:C6', tabelle:{kopf:['A','B','C'],zeilen:[['Monat','Einnahmen','Ausgaben'],['Jan','120','80'],['…','…','…'],['Mai','150','95']]}, schritte:[
      {r:'=SUMME(', f:['=SUMME(B2','=SUM('], t:'Die Formel beginnt mit =SUMME(.'},
      {r:'B2:B6', f:['B2:C6','B2;B6'], t:'Zuerst nur die Einnahmen: B2 bis B6.'},
      {r:')', f:['(',';'], t:'Die erste SUMME wird geschlossen.'},
      {r:'-', f:['+','/'], t:'Gewinn = Einnahmen minus Ausgaben.'},
      {r:'SUMME(', f:['=SUMME(','SUM('], t:'Das = steht nur ganz am Anfang der Formel.'},
      {r:'C2:C6', f:['B2:B6','C1:C6'], t:'Jetzt die Ausgaben: C2 bis C6.'},
      {r:')', f:['))','('], t:'Zum Schluss die zweite SUMME schließen.'}
    ]}
  ]
}
};
