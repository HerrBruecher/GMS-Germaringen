const liste={E2:101,F2:'Heft',G2:1.5, E3:102,F3:'Stift',G3:0.8, E4:103,F4:'Block',G4:2.2, E5:104,F5:'Lineal',G5:1.2};
const listeTab={kopf:['E','F','G'],zeilen:[['Nr','Artikel','Preis'],['101','Heft','1,5'],['102','Stift','0,8'],['103','Block','2,2'],['104','Lineal','1,2']]};
const klasse={E2:1,F2:'Lena',G2:'8a', E3:2,F3:'Ali',G3:'8b', E4:3,F4:'Mia',G4:'9a', E5:4,F5:'Tom',G5:'9b'};
module.exports = {
datei:'sverweis',
quiz:{
  titel:'SVERWEIS – Quiz',
  ueberschrift:'Nachschlagen mit SVERWEIS',
  intro:'<p>Mit <code>SVERWEIS</code> sucht Excel einen Wert in der <b>ersten Spalte</b> einer Tabelle und holt die passende Angabe aus derselben Zeile, zum Beispiel den Preis zu einer Artikelnummer.</p><p><code>=SVERWEIS(Suchkriterium;Matrix;Spaltenindex;FALSCH)</code></p>',
  mc:[
    {f:'Wofür benutzt man SVERWEIS?', o:['Um einen Wert in einer Tabelle zu suchen und die passende Angabe aus derselben Zeile zu holen','Um Zahlen zu addieren','Um eine Tabelle zu sortieren','Um Zellen zu zählen'], e:'SVERWEIS <b>schlägt nach</b>, ungefähr wie man in einem Telefonbuch zu einem Namen die Nummer sucht.'},
    {f:'In welcher Reihenfolge stehen die Teile?', o:['Suchkriterium; Matrix; Spaltenindex; FALSCH','Matrix; Suchkriterium; Spaltenindex; FALSCH','Spaltenindex; Matrix; Suchkriterium; FALSCH','Suchkriterium; Spaltenindex; Matrix; FALSCH'], e:'Erst <b>wonach</b> gesucht wird, dann <b>wo</b>, dann <b>welche Spalte</b> zurückkommt, und zum Schluss FALSCH für die genaue Suche.'},
    {f:'Wo muss das Suchkriterium in der Matrix stehen?', o:['In der ersten (linken) Spalte','In der letzten Spalte','In der ersten Zeile','Egal wo'], e:'SVERWEIS sucht immer in der <b>ersten Spalte</b> der Matrix.'},
    {f:'Was bedeutet FALSCH als letzter Teil?', o:['Es wird nur ein genauer Treffer akzeptiert','Es wird ein ungefährer Wert gesucht','Excel soll einen Fehler anzeigen','Die Tabelle wird rückwärts durchsucht'], e:'Mit <b>FALSCH</b> sucht Excel einen <b>genauen</b> Treffer. Das ist fast immer richtig.'},
    {f:'Was bedeutet der Spaltenindex 3?', o:['Die dritte Spalte der Matrix wird zurückgegeben','Spalte C des Tabellenblatts','Es werden drei Treffer gesucht','Zeile 3 wird zurückgegeben'], e:'Gezählt wird <b>innerhalb der Matrix</b>: 1 ist die erste Spalte der Matrix, 3 die dritte.'},
    {f:'SVERWEIS zeigt <code>#NV</code>. Was bedeutet das?', o:['Der Suchwert wurde nicht gefunden','Es wurde durch 0 geteilt','Die Zelle ist zu schmal','Die Formel enthält Text'], e:'<b>#NV</b> heißt „nicht vorhanden“: Der Suchwert steht nicht in der ersten Spalte.'},
    {f:'Warum schreibt man die Matrix oft mit $, z. B. <code>$E$2:$G$5</code>?', o:['Damit sie beim Kopieren der Formel nicht verrutscht','Weil es Preise in Euro sind','Damit Excel schneller sucht','Das ist bei SVERWEIS Pflicht'], e:'Kopiert man die Formel nach unten, soll die Preisliste <b>fest</b> bleiben. Deshalb absolute Bezüge.'}
  ],
  zuordnung:[
    {titel:'Die Teile von SVERWEIS', text:'Ordne jedem Teil die Erklärung zu.', paare:[
      ['Suchkriterium','wonach gesucht wird, z. B. die Artikelnummer'], ['Matrix','die Tabelle, in der gesucht wird'], ['Spaltenindex','aus welcher Spalte das Ergebnis kommt'], ['FALSCH','nur genaue Treffer'], ['#NV','Suchwert nicht gefunden']
    ]},
    {titel:'Nachschlagen', text:'Die Preisliste steht in <b>E2:G5</b>. Welches Ergebnis liefert jede Formel?', tabelle:listeTab, paare:[
      ['=SVERWEIS(102;E2:G5;2;FALSCH)','Stift'], ['=SVERWEIS(103;E2:G5;3;FALSCH)','2,2'], ['=SVERWEIS(101;E2:G5;2;FALSCH)','Heft'], ['=SVERWEIS(104;E2:G5;3;FALSCH)','1,2'], ['=SVERWEIS(105;E2:G5;2;FALSCH)','#NV']
    ]}
  ],
  frei:[
    {typ:'ergebnis', titel:'Was kommt heraus?', text:'Die Preisliste steht in E2:G5. Welches Ergebnis liefert die Formel?', tabelle:listeTab, ziel:'B2', formel:'=SVERWEIS(103;E2:G5;2;FALSCH)', loesung:['Block'], e:'103 steht in der dritten Zeile der Liste. Spalte 2 der Matrix ist der Artikel: <b>Block</b>.'},
    {typ:'ergebnis', titel:'Mit Zellbezug', text:'In <b>A2</b> steht <b>101</b>. Welches Ergebnis liefert <code>=SVERWEIS(A2;E2:G5;3;FALSCH)</code>?', tabelle:listeTab, ziel:'B2', formel:'=SVERWEIS(A2;E2:G5;3;FALSCH)', loesung:['1,5','1,50'], e:'101 ist das Heft, Spalte 3 ist der Preis: <b>1,5</b>.'},
    {typ:'formel', titel:'Artikelname holen', text:'In <b>A2</b> steht eine Artikelnummer. Hole in <b>B2</b> mit SVERWEIS den <b>Artikelnamen</b> aus der Preisliste in E2:G5.', tabelle:listeTab, zellen:liste,
      testkopf:'Nummer in A2', tests:[{label:'101',zellen:{A2:101},soll:'Heft'},{label:'104',zellen:{A2:104},soll:'Lineal'},{label:'105 (gibt es nicht)',zellen:{A2:105},soll:'#NV'}],
      tipp:'Der Artikel steht in der 2. Spalte der Matrix. Und denk an FALSCH für die genaue Suche!', muster:'=SVERWEIS(A2;E2:G5;2;FALSCH)'},
    {typ:'formel', titel:'Klasse nachschlagen', text:'In <b>A2</b> steht eine Schülernummer. Die Schülerliste steht in <b>E2:G5</b> (Nr, Name, Klasse). Hole in <b>B2</b> die <b>Klasse</b>.', tabelle:{kopf:['E','F','G'],zeilen:[['Nr','Name','Klasse'],['1','Lena','8a'],['2','Ali','8b'],['3','Mia','9a'],['4','Tom','9b']]}, zellen:klasse,
      testkopf:'Nummer in A2', tests:[{label:'2',zellen:{A2:2},soll:'8b'},{label:'3',zellen:{A2:3},soll:'9a'},{label:'7 (gibt es nicht)',zellen:{A2:7},soll:'#NV'}],
      tipp:'Die Klasse steht in der 3. Spalte der Matrix.', muster:'=SVERWEIS(A2;E2:G5;3;FALSCH)'},
    {typ:'formel', titel:'Rechnung', text:'In <b>A2</b> steht die Artikelnummer, in <b>B2</b> die Menge. Berechne in <b>C2</b> den <b>Gesamtpreis</b>: Preis aus der Liste mal Menge.', tabelle:listeTab, zellen:liste,
      testkopf:'Nummer · Menge', tests:[{label:'101 · 4',zellen:{A2:101,B2:4},soll:6},{label:'103 · 2',zellen:{A2:103,B2:2},soll:4.4},{label:'102 · 10',zellen:{A2:102,B2:10},soll:8}],
      tipp:'Erst mit SVERWEIS den Preis holen (Spalte 3), dann mit B2 multiplizieren.', muster:'=SVERWEIS(A2;E2:G5;3;FALSCH)*B2'}
  ]
},
spiel:{
  titel:'WiKi-Catcher – SVERWEIS',
  engine:'catcher', modus:'formel',
  ueberschrift:'WiKi-Catcher: SVERWEIS-Formeln bauen',
  intro:'<p>Es regnet Formel-Bausteine! WiKi steht mit seinem Korb unten. <b>Fang immer den nächsten richtigen Baustein</b>, dann baut sich oben die SVERWEIS-Formel auf.</p><p>🟥 Weich den roten Fehler-Tropfen wie <code>#NV</code> aus!</p>',
  levels:[
    {titel:'Artikelname', tempo:230, gefahr:4, ziel:'In <b>A2</b> steht eine Artikelnummer. Die Preisliste steht in <b>E2:G5</b> (Nr, Artikel, Preis). Hole den <b>Artikelnamen</b>.', kurz:'Artikelname zur Nummer in A2 aus E2:G5', tabelle:listeTab, schritte:[
      {r:'=SVERWEIS(', f:['=WVERWEIS(','=SUCHEN('], t:'SVERWEIS sucht senkrecht (S), WVERWEIS waagrecht (W).'},
      {r:'A2', f:['E2','B2'], t:'Gesucht wird die Nummer, die in A2 steht.'},
      {r:';E2:G5', f:[';E2;G5',';A2:G5'], t:'Die Matrix ist die Preisliste von E2 bis G5, mit Doppelpunkt.'},
      {r:';2', f:[';3',';F'], t:'Der Artikelname steht in der 2. Spalte der Matrix. Gezählt wird mit Zahlen.'},
      {r:';FALSCH)', f:[';WAHR)',';FALSCH'], t:'FALSCH heißt: nur genaue Treffer. Und am Ende kommt die Klammer zu.'}
    ]},
    {titel:'Preis holen', tempo:250, gefahr:3.4, ziel:'Hole zur Artikelnummer in <b>A2</b> den <b>Preis</b> aus der Preisliste <b>E2:G5</b>.', kurz:'Preis zur Nummer in A2 aus E2:G5', tabelle:listeTab, schritte:[
      {r:'=SVERWEIS(', f:['SVERWEIS(','=SVERWEIS['], t:'Formeln beginnen mit =, nach dem Namen kommt „(“.'},
      {r:'A2', f:['"A2"','G2'], t:'Gesucht wird der Inhalt von A2, also ohne Anführungszeichen.'},
      {r:';E2:G5', f:[';F2:G5',',E2:G5'], t:'Die Matrix muss mit der Spalte beginnen, in der gesucht wird (E). Getrennt wird mit ;.'},
      {r:';3', f:[';2',';G'], t:'Der Preis steht in der 3. Spalte der Matrix.'},
      {r:';FALSCH)', f:[';0;)',';FALSE)'], t:'Im deutschen Excel heißt es FALSCH.'}
    ]},
    {titel:'Zum Kopieren', tempo:270, gefahr:3, ziel:'Die Formel soll später <b>nach unten kopiert</b> werden. Die Preisliste <b>E2:G5</b> darf dabei nicht verrutschen. Hole den <b>Preis</b> zur Nummer in A2.', kurz:'Preis zu A2, Matrix E2:G5 absolut', tabelle:listeTab, schritte:[
      {r:'=SVERWEIS(', f:['=SVERWEIS$(','=VERWEIS('], t:'Die Funktion heißt SVERWEIS.'},
      {r:'A2', f:['$A$2','A$2'], t:'A2 soll beim Kopieren mitwandern (A3, A4 …), also ohne $.'},
      {r:';$E$2:$G$5', f:[';E2:G5',';$E2:G5'], t:'Die Matrix muss ganz fest bleiben: $E$2:$G$5.'},
      {r:';3', f:[';$3',';C'], t:'Der Spaltenindex ist einfach die Zahl 3.'},
      {r:';FALSCH)', f:[';FALSCH))',';WAHR)'], t:'Genaue Suche mit FALSCH, eine Klammer zu.'}
    ]},
    {titel:'Rechnung schreiben', tempo:290, gefahr:2.6, ziel:'In <b>A2</b> steht die Artikelnummer, in <b>B2</b> die Menge. Berechne den <b>Gesamtpreis</b> (Preis aus der Liste mal Menge). Die Liste soll fest bleiben.', kurz:'SVERWEIS-Preis zu A2 mal Menge in B2', tabelle:listeTab, schritte:[
      {r:'=SVERWEIS(', f:['=SUMME(','=SVERWEIS(B2'], t:'Zuerst wird der Preis mit SVERWEIS geholt.'},
      {r:'A2', f:['B2','A2*B2'], t:'Gesucht wird die Artikelnummer in A2.'},
      {r:';$E$2:$G$5', f:[';$E$2:$G$2',';$F$2:$G$5'], t:'Die ganze Liste von E2 bis G5, fest mit $.'},
      {r:';3', f:[';2',';4'], t:'Der Preis steht in Spalte 3 der Matrix.'},
      {r:';FALSCH)', f:[';FALSCH',';FALSCH)*'], t:'Erst wird SVERWEIS mit „)“ geschlossen.'},
      {r:'*B2', f:['+B2','*$B$2'], t:'Preis mal Menge. B2 soll beim Kopieren mitwandern, also ohne $.'}
    ]}
  ]
}
};
