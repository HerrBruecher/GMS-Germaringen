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
    {titel:'Rechenzeichen', tempo:170, ziel:'Mit welchen Zeichen rechnet Excel, und was kommt heraus?', schritte:[
      {frage:'Welches Zeichen bedeutet „mal“?', r:'*', f:['x','·'], t:'In Excel multipliziert man mit *.'},
      {frage:'Welches Zeichen bedeutet „geteilt“?', r:'/', f:[':','÷'], t:'In Excel teilt man mit /.'},
      {frage:'Womit beginnt jede Formel?', r:'=', f:['+','#'], t:'Jede Formel beginnt mit =.'},
      {frage:'A2 = 6, B2 = 3. Ergebnis von =A2/B2?', r:'2', f:['18','3'], t:'6 geteilt durch 3 ist 2.'},
      {frage:'A2 = 6, B2 = 3. Ergebnis von =A2-B2*2?', r:'0', f:['6','12'], t:'Punkt vor Strich: 3·2 = 6, dann 6 − 6 = 0.'}
    ]},
    {titel:'Relativ kopieren', tempo:190, ziel:'Was passiert mit einer Formel, wenn man sie nach unten oder rechts kopiert?', schritte:[
      {frage:'=A2+B2 von C2 nach C3 kopiert ergibt …', r:'=A3+B3', f:['=A2+B2','=B2+C2'], t:'Eine Zeile tiefer: aus 2 wird 3.'},
      {frage:'=B5*2 von C5 nach C6 kopiert ergibt …', r:'=B6*2', f:['=B5*2','=C6*2'], t:'Der Bezug wandert eine Zeile mit, die Zahl 2 bleibt.'},
      {frage:'=A1 von B1 nach C1 (rechts) kopiert ergibt …', r:'=B1', f:['=A1','=A2'], t:'Eine Spalte nach rechts: aus A wird B.'},
      {frage:'=C3-D3 nach Zeile 4 kopiert ergibt …', r:'=C4-D4', f:['=C3-D3','=D3-E3'], t:'Nach unten ändert sich nur die Zeilennummer.'},
      {frage:'Welcher Bezug ist relativ?', r:'A1', f:['$A$1','A$1'], t:'Ohne $ ist der Bezug ganz relativ.'}
    ]},
    {titel:'Absolute Bezüge', tempo:205, ziel:'Mit $ wird ein Bezug beim Kopieren festgehalten.', schritte:[
      {frage:'Welcher Bezug ist ganz absolut?', r:'$A$1', f:['A1','A$1'], t:'$ vor Spalte und Zeile: ganz fest.'},
      {frage:'=B2*$E$1 von C2 nach C3 kopiert ergibt …', r:'=B3*$E$1', f:['=B3*$E$2','=B2*$E$1'], t:'B2 wandert mit, $E$1 bleibt fest.'},
      {frage:'Mit welcher Taste setzt man die $?', r:'F4', f:['F2','F9'], t:'F4 schaltet zwischen den Bezugsarten um.'},
      {frage:'Nur die Zeile 1 soll fest bleiben:', r:'A$1', f:['$A1','$A$1'], t:'Das $ steht vor dem, was fest bleiben soll: vor der 1.'},
      {frage:'Nur die Spalte A soll fest bleiben:', r:'$A1', f:['A$1','A1'], t:'Das $ steht vor dem A.'}
    ]},
    {titel:'Profi-Mix', tempo:220, ziel:'Gemischte Bezüge und typische Formeln aus dem Alltag.', schritte:[
      {frage:'=$A2*B$1 nach unten (Zeile 3) kopiert …', r:'=$A3*B$1', f:['=$A2*B$2','=$A3*B$2'], t:'Nach unten ändern sich nur Zeilen ohne $: aus $A2 wird $A3, B$1 bleibt.'},
      {frage:'=$A2*B$1 nach rechts (Spalte C) kopiert …', r:'=$A2*C$1', f:['=$B2*C$1','=$A2*B$1'], t:'Nach rechts ändern sich nur Spalten ohne $: $A bleibt, B wird C.'},
      {frage:'Bruttopreis: Netto in B2, 19 % in E1', r:'=B2*(1+$E$1)', f:['=B2*$E$1','=B2+19'], t:'Netto · (1 + Steuersatz), E1 absolut zum Kopieren.'},
      {frage:'Preis nach Rabatt: Preis B2, Rabatt in F1', r:'=B2*(1-$F$1)', f:['=B2-F1','=B2*$F$1'], t:'Preis · (1 − Rabatt). B2*$F$1 wäre nur der Rabattbetrag.'},
      {frage:'Wo sieht man die Formel einer Zelle?', r:'fx-Leiste', f:['Namenfeld','Menüband'], t:'Die Bearbeitungsleiste mit fx zeigt die Formel.'}
    ]}
  ]
}
};
