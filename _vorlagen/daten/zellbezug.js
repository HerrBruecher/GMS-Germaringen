module.exports = {
datei:'zellbezug',
quiz:{
  titel:'Formeleingabe & Zellbezug – Quiz',
  ueberschrift:'Formeln eingeben und Zellbezüge verstehen',
  intro:'<p>Hier übst du, wie man Formeln richtig eingibt, mit welchen Zeichen Excel rechnet und was beim Kopieren von Formeln passiert: relative und absolute Bezüge.</p>',
  mc:[
    {f:'Womit beginnt jede Formel?', o:['Mit =','Mit +','Mit #','Mit fx'], e:'Jede Formel beginnt mit <code>=</code>.'},
    {f:'Warum schreibt man besser <code>=A2+B2</code> statt <code>=5+3</code>?', o:['Weil sich das Ergebnis automatisch ändert, wenn sich A2 oder B2 ändert','Weil es kürzer ist','Weil Excel mit Zahlen nicht rechnen kann','Weil es schöner aussieht'], e:'Mit <b>Zellbezügen</b> rechnet Excel immer mit dem aktuellen Inhalt der Zellen.'},
    {f:'In C2 steht <code>=A2*B2</code>. Du kopierst die Formel nach C3. Was steht dann in C3?', o:['=A3*B3','=A2*B2','=A3*B2','=B3*C3'], e:'Relative Bezüge passen sich an: eine Zeile weiter unten wird aus 2 eine <b>3</b>.'},
    {f:'Was bedeuten die $-Zeichen in <code>$E$1</code>?', o:['Der Bezug bleibt beim Kopieren fest (absolut)','Der Wert ist in Euro','Die Zelle ist schreibgeschützt','Die Zelle ist eine Währungszelle'], e:'Das $ „nagelt“ Spalte und Zeile fest. Das ist ein <b>absoluter Bezug</b>.'},
    {f:'Mit welcher Taste setzt man beim Eingeben schnell die $-Zeichen?', o:['F4','F1','Entf','Tab'], e:'Steht der Cursor im Zellbezug, schaltet <b>F4</b> zwischen A1, $A$1, A$1 und $A1 um.'},
    {f:'Welches Rechenzeichen steht in Excel für „mal“?', o:['*','x','·',':'], e:'Multipliziert wird mit dem Sternchen <code>*</code>, geteilt mit <code>/</code>.'},
    {f:'In B2 steht <code>=A$1*2</code>. Du kopierst die Formel nach unten. Was bleibt fest?', o:['Die Zeile 1','Die Spalte A','Spalte und Zeile','Nichts'], e:'Das $ steht vor der 1, also bleibt die <b>Zeile</b> fest.'}
  ],
  zuordnung:[
    {titel:'Rechenzeichen', text:'Welches Zeichen gehört zu welcher Rechenart?', paare:[
      ['+','addieren (plus)'], ['-','subtrahieren (minus)'], ['*','multiplizieren (mal)'], ['/','dividieren (geteilt)'], ['^','potenzieren (hoch)']
    ]},
    {titel:'Bezugsarten', text:'Ordne zu, was beim Kopieren passiert.', paare:[
      ['A1','passt sich beim Kopieren an (relativ)'], ['$A$1','bleibt ganz fest (absolut)'], ['$A1','nur die Spalte bleibt fest'], ['A$1','nur die Zeile bleibt fest'], ['F4','Taste zum Umschalten']
    ]}
  ],
  frei:[
    {typ:'ergebnis', titel:'Was kommt heraus?', text:'Welches Ergebnis zeigt C2 an? Denk an „Punkt vor Strich“.', tabelle:{kopf:['A','B','C'],zeilen:[['4','5','?']],start:2}, ziel:'C2', formel:'=A2*B2+2', loesung:['22'], e:'Erst 4 · 5 = 20, dann + 2 = <b>22</b>.'},
    {typ:'text', titel:'Formel kopieren', text:'In <b>C2</b> steht <code>=A2*B2</code>. Du kopierst die Formel nach <b>C5</b>. Wie lautet sie dort?', ziel:'C5', platzhalter:'=…', loesung:['=A5*B5'], tipp:'Relative Bezüge wandern mit: Aus Zeile 2 wird Zeile 5.', e:'Die Formel rutscht 3 Zeilen nach unten, also <b>=A5*B5</b>.'},
    {typ:'text', titel:'Absolut kopieren', text:'In <b>C2</b> steht <code>=B2*$E$1</code>. Du kopierst die Formel nach <b>C4</b>. Wie lautet sie dort?', ziel:'C4', platzhalter:'=…', loesung:['=B4*$E$1'], tipp:'B2 ist relativ und wandert mit, $E$1 ist absolut und bleibt fest.', e:'B2 wird zu B4, $E$1 bleibt: <b>=B4*$E$1</b>.'},
    {typ:'formel', titel:'Gesamtpreis', text:'In <b>B2</b> steht der Preis, in <b>C2</b> die Menge. Schreibe in <b>D2</b> eine Formel für den Gesamtpreis.', tabelle:{kopf:['A','B','C','D'],zeilen:[['Artikel','Preis','Menge','Gesamt'],['Heft','1,5','4','?']]},
      testkopf:'Preis · Menge', tests:[{label:'1,5 · 4',zellen:{B2:1.5,C2:4},soll:6},{label:'3 · 2',zellen:{B2:3,C2:2},soll:6},{label:'2,5 · 10',zellen:{B2:2.5,C2:10},soll:25}],
      pflicht:[{re:'[BC]\\$?2',hinweis:'Benutze die Zellbezüge B2 und C2 statt fester Zahlen, damit Excel bei Änderungen neu rechnet.'}],
      muster:'=B2*C2'},
    {typ:'formel', titel:'Mehrwertsteuer', text:'In <b>B2</b> steht ein Nettopreis, in <b>E1</b> der Steuersatz (19 %). Schreibe in <b>C2</b> eine Formel für den Bruttopreis, die man nach unten kopieren kann.', tabelle:{kopf:['A','B','C','D','E'],zeilen:[['Artikel','Netto','Brutto','Steuer:','19%'],['Ball','100','?','','']]},
      testkopf:'Netto (Steuer)', tests:[{label:'100 (19 %)',zellen:{B2:100,E1:0.19},soll:119},{label:'50 (19 %)',zellen:{B2:50,E1:0.19},soll:59.5},{label:'200 (7 %)',zellen:{B2:200,E1:0.07},soll:214}],
      pflicht:[{re:'\\$E\\$1',hinweis:'Damit du die Formel nach unten kopieren kannst, muss E1 absolut sein: <code>$E$1</code> (Taste F4).'}],
      tipp:'Brutto = Netto + Netto · Steuersatz, also Netto · (1 + Steuersatz).',
      muster:'=B2*(1+$E$1)'}
  ]
},
spiel:{
  titel:'WiKi-Asteroids – Zellbezüge',
  engine:'asteroids', modus:'frage',
  ueberschrift:'WiKi-Asteroids: Formeln & Zellbezüge',
  intro:'<p>WiKi steckt mitten im Asteroidenfeld! Auf jedem Asteroiden steht eine Antwort. <b>Schieß den Asteroiden mit der richtigen Antwort ab</b> und pass auf, dass WiKi nicht mit einem zusammenstößt.</p>',
  levels:[
    {titel:'Formeln & Rechenzeichen', tempo:110, ziel:'Womit beginnt eine Formel, und mit welchen Zeichen rechnet Excel?', schritte:[
      {frage:'Womit beginnt jede Formel?', r:'=', f:['+','#'], t:'Jede Formel beginnt mit dem Gleichheitszeichen =.'},
      {frage:'Welches Zeichen steht für plus (Addition)?', r:'+', f:['&','*'], t:'Addiert wird mit +.'},
      {frage:'Welches Zeichen steht für minus (Subtraktion)?', r:'-', f:['/','_'], t:'Subtrahiert wird mit -.'},
      {frage:'Welches Zeichen steht für mal (Multiplikation)?', r:'*', f:['x','·'], t:'In Excel multipliziert man mit dem Sternchen *.'},
      {frage:'Welches Zeichen steht für geteilt (Division)?', r:'/', f:[':','÷'], t:'In Excel teilt man mit dem Schrägstrich /.'}
    ]},
    {titel:'Fachbegriffe', tempo:115, ziel:'Die wichtigsten Fachbegriffe rund um Tabelle und Formeln.', schritte:[
      {frage:'Wie heißt ein einzelnes Kästchen?', r:'Zelle', f:['Spalte','Zeile'], t:'Ein einzelnes Kästchen ist eine Zelle.'},
      {frage:'Wie heißt eine senkrechte Reihe (A, B, C …)?', r:'Spalte', f:['Zeile','Zelle'], t:'Senkrecht = Spalte.'},
      {frage:'Wie heißt eine waagrechte Reihe (1, 2, 3 …)?', r:'Zeile', f:['Spalte','Blatt'], t:'Waagrecht = Zeile.'},
      {frage:'Wie nennt man „A1“ in einer Formel?', r:'Zellbezug', f:['Funktion','Ergebnis'], t:'A1 verweist auf eine Zelle: ein Zellbezug.'},
      {frage:'Wo sieht man die Formel einer Zelle?', r:'fx-Leiste', f:['Namenfeld','Menüband'], t:'Die Bearbeitungsleiste mit fx zeigt die Formel.'}
    ]},
    {titel:'Bezüge', tempo:120, ziel:'Relative und absolute Bezüge: die Fachbegriffe.', schritte:[
      {frage:'Wie heißt ein Bezug wie A1 (ohne $)?', r:'relativ', f:['absolut','fest'], t:'Ohne $ ist ein Bezug relativ: Er passt sich beim Kopieren an.'},
      {frage:'Wie heißt ein Bezug wie $A$1?', r:'absolut', f:['relativ','leer'], t:'Mit $ vor Spalte und Zeile ist er absolut.'},
      {frage:'Welches Zeichen hält einen Bezug fest?', r:'$', f:['€','#'], t:'Das Dollarzeichen $ hält fest.'},
      {frage:'Mit welcher Taste setzt man schnell die $?', r:'F4', f:['F1','Entf'], t:'F4 schaltet zwischen den Bezugsarten um.'},
      {frage:'Wie nennt man B2:B6?', r:'Bereich', f:['Formel','Zeile'], t:'Mehrere Zellen von … bis … sind ein Bereich.'}
    ]},
    {titel:'Kleine Rechnungen', tempo:125, ziel:'Einfache Formeln im Kopf ausrechnen.', schritte:[
      {frage:'Was ergibt =2+3?', r:'5', f:['23','6'], t:'2 plus 3 ist 5.'},
      {frage:'Was ergibt =4*2?', r:'8', f:['6','42'], t:'4 mal 2 ist 8.'},
      {frage:'Was ergibt =10/2?', r:'5', f:['8','12'], t:'10 geteilt durch 2 ist 5.'},
      {frage:'Was ergibt =9-4?', r:'5', f:['13','94'], t:'9 minus 4 ist 5.'},
      {frage:'Mit welcher Taste schließt man die Eingabe ab?', r:'Enter', f:['Leertaste','Entf'], t:'Mit Enter wird die Formel in die Zelle übernommen.'}
    ]}
  ]
}
};
