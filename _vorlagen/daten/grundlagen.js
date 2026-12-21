module.exports = {
datei:'grundlagen',
quiz:{
  titel:'Excel-Grundlagen – Quiz',
  ueberschrift:'Willkommen zum Grundlagen-Quiz!',
  intro:'<p>Hier geht es um die wichtigsten Begriffe und Bedienelemente von Excel: Zellen, Spalten, Zeilen, Bereiche und die Teile des Excel-Fensters.</p>',
  mc:[
    {f:'Wie heißt ein einzelnes Kästchen in einer Excel-Tabelle?', o:['Zelle','Spalte','Zeile','Blatt'], e:'Ein einzelnes Kästchen heißt <b>Zelle</b>. Jede Zelle hat eine Adresse wie B4.'},
    {f:'Womit werden die Spalten bezeichnet?', o:['Mit Buchstaben (A, B, C …)','Mit Zahlen (1, 2, 3 …)','Mit Farben','Mit Namen'], e:'Spalten sind senkrecht und haben <b>Buchstaben</b>. Zeilen sind waagrecht und haben Zahlen.'},
    {f:'Was bedeutet die Zelladresse <code>C5</code>?', o:['Spalte C, Zeile 5','Zeile C, Spalte 5','Das 5. Tabellenblatt','Die 5. Formel'], e:'Zuerst kommt immer der <b>Spaltenbuchstabe</b>, dann die <b>Zeilennummer</b>.'},
    {f:'Wo siehst du, was wirklich in der markierten Zelle steht, zum Beispiel die Formel?', o:['In der Bearbeitungsleiste (fx)','In der Statusleiste','Im Blattregister','Im Menüband'], e:'Die <b>Bearbeitungsleiste</b> neben dem fx-Zeichen zeigt den Inhalt der Zelle, also auch die Formel.'},
    {f:'Wie nennt man eine Excel-Datei?', o:['Arbeitsmappe','Tabellenheft','Zellenbuch','Rechenblatt'], e:'Eine Excel-Datei heißt <b>Arbeitsmappe</b>. Sie kann mehrere Tabellenblätter enthalten.'},
    {f:'Was zeigt das <b>Namenfeld</b> links über der Tabelle an?', o:['Die Adresse der markierten Zelle','Den Dateinamen','Den Namen des Benutzers','Die Summe der Zahlen'], e:'Im <b>Namenfeld</b> steht die Adresse der markierten Zelle, z. B. B4.'},
    {f:'Was ist ein großer Vorteil von Excel gegenüber dem Taschenrechner?', o:['Ändert man eine Zahl, rechnet Excel automatisch neu','Excel rechnet immer genauer','Excel braucht keinen Strom','Excel kann man nicht falsch bedienen'], e:'Wenn sich eine Zahl ändert, werden alle Formeln <b>automatisch neu berechnet</b>. Das spart viel Arbeit.'}
  ],
  zuordnung:[
    {titel:'Bedienelemente', text:'Ordne jedem Begriff die passende Erklärung zu. Tippe erst links, dann rechts.', paare:[
      ['Zelle','einzelnes Kästchen der Tabelle'],
      ['Spalte','senkrechte Reihe, z. B. B'],
      ['Zeile','waagrechte Reihe, z. B. 3'],
      ['Bearbeitungsleiste','zeigt Inhalt oder Formel der Zelle'],
      ['Tabellenblatt','eine Seite der Mappe (Register unten)']
    ]},
    {titel:'Bereiche', text:'Was beschreibt der Bereich?', paare:[
      ['A1:A5','5 Zellen untereinander'],
      ['A1:E1','5 Zellen nebeneinander'],
      ['A1:B2','4 Zellen im Quadrat'],
      ['C3','eine einzelne Zelle'],
      ['B:B','die ganze Spalte B']
    ]}
  ],
  frei:[
    {typ:'text', titel:'Zelladresse', text:'Wie lautet die Adresse der Zelle in <b>Spalte D</b> und <b>Zeile 7</b>?', loesung:['D7'], e:'Erst der Buchstabe der Spalte, dann die Nummer der Zeile: <b>D7</b>.'},
    {typ:'text', titel:'Welche Zelle ist markiert?', text:'Welche Zelle ist in dieser Tabelle grün markiert?', tabelle:{kopf:['A','B','C','D'],zeilen:[['','','',''],['','','',''],['','','',''],['','','','']],aktiv:'C3'}, loesung:['C3'], e:'Die markierte Zelle liegt in Spalte C und Zeile 3, also <b>C3</b>.'},
    {typ:'text', titel:'Bereich schreiben', text:'Ein Bereich geht von <b>B2</b> bis <b>B8</b>. Wie schreibt man ihn in Excel?', loesung:['B2:B8'], tipp:'Zwischen Anfang und Ende steht ein Zeichen, das „bis“ bedeutet.', e:'Der Doppelpunkt bedeutet „bis“: <b>B2:B8</b>.'},
    {typ:'text', titel:'Zellen zählen', text:'Wie viele Zellen gehören zum Bereich <b>A1:C2</b>?', loesung:['6'], tipp:'Zähle die Spalten (A bis C) und die Zeilen (1 bis 2) und multipliziere.', e:'3 Spalten (A, B, C) mal 2 Zeilen = <b>6</b> Zellen.'},
    {typ:'text', titel:'Formelzeichen', text:'Mit welchem Zeichen beginnt in Excel jede Formel?', loesung:['='], e:'Jede Formel beginnt mit dem Gleichheitszeichen <b>=</b>.'}
  ]
},
spiel:{
  titel:'WiKi-Invaders – Excel-Grundlagen',
  engine:'invaders', modus:'frage',
  ueberschrift:'WiKi-Invaders: Excel-Grundlagen',
  intro:'<p>WiKi fliegt mit seinem Ufo durchs All. Von oben kommen Antworten angeflogen. <b>Schieß auf die richtige Antwort</b> zur Frage über dem Spielfeld!</p><p>🟥 Weich den roten Fehler-Bomben aus. Und lass die Antworten nicht bis zur roten Linie kommen.</p>',
  levels:[
    {titel:'Bedienelemente', tempo:70, zeit:45, bombe:5.5, ziel:'Die wichtigsten Teile einer Excel-Tabelle und des Excel-Fensters.', schritte:[
      {frage:'Wie heißt ein einzelnes Kästchen der Tabelle?', r:'Zelle', f:['Spalte','Zeile'], t:'Ein einzelnes Kästchen ist eine Zelle.'},
      {frage:'Wie heißt eine senkrechte Reihe mit Buchstaben?', r:'Spalte', f:['Zeile','Zelle'], t:'Senkrecht = Spalte (A, B, C …).'},
      {frage:'Wie heißt eine waagrechte Reihe mit Zahlen?', r:'Zeile', f:['Spalte','Blatt'], t:'Waagrecht = Zeile (1, 2, 3 …).'},
      {frage:'Wo steht die Formel der markierten Zelle?', r:'Bearbeitungsleiste', f:['Statusleiste','Namenfeld'], t:'Die Bearbeitungsleiste (fx) zeigt den Inhalt der Zelle.'},
      {frage:'Wie heißt eine Excel-Datei?', r:'Arbeitsmappe', f:['Tabellenheft','Zellbuch'], t:'Eine Excel-Datei heißt Arbeitsmappe.'}
    ]},
    {titel:'Zelladressen', tempo:100, zeit:36, bombe:4.5, ziel:'Zelladressen lesen und finden: erst der Buchstabe, dann die Zahl.', schritte:[
      {frage:'Spalte C, Zeile 5 – welche Zelle?', r:'C5', f:['5C','E3'], t:'Erst der Buchstabe der Spalte, dann die Zahl der Zeile.'},
      {frage:'Spalte A, Zeile 12 – welche Zelle?', r:'A12', f:['12A','L1'], t:'Erst der Buchstabe der Spalte, dann die Zahl der Zeile.'},
      {frage:'Welche Zelle liegt rechts neben B2?', r:'C2', f:['B3','A2'], t:'Rechts daneben: nächster Buchstabe, gleiche Zeile.'},
      {frage:'Welche Zelle liegt direkt unter D4?', r:'D5', f:['E4','D3'], t:'Darunter: gleicher Buchstabe, nächste Zahl.'},
      {frage:'Welche Zelle ist ganz oben links?', r:'A1', f:['1A','A0'], t:'Die erste Zelle der Tabelle ist A1.'}
    ]},
    {titel:'Bereiche', tempo:130, zeit:29, bombe:3.6, ziel:'Bereiche wie B2:B6 schreiben und lesen. Der Doppelpunkt bedeutet „bis“.', schritte:[
      {frage:'Wie schreibt man „B2 bis B6“?', r:'B2:B6', f:['B2;B6','B2-B6'], t:'Der Doppelpunkt bedeutet „bis“.'},
      {frage:'Wie viele Zellen hat A1:A4?', r:'4', f:['2','5'], t:'A1, A2, A3, A4 – das sind 4 Zellen.'},
      {frage:'Wie viele Zellen hat A1:B3?', r:'6', f:['5','3'], t:'2 Spalten mal 3 Zeilen = 6 Zellen.'},
      {frage:'Bereich von A1 bis D1 (nebeneinander)?', r:'A1:D1', f:['A1:A4','A1-D1'], t:'Nebeneinander bleibt die Zeile gleich: A1:D1.'},
      {frage:'Wie schreibt man die ganze Spalte B?', r:'B:B', f:['B1:B1','2:2'], t:'Die ganze Spalte B ist B:B. 2:2 wäre die ganze Zeile 2.'}
    ]},
    {titel:'Fenster & Vorteile', tempo:160, zeit:23, bombe:2.9, ziel:'Das Excel-Fenster und warum Excel so praktisch ist.', schritte:[
      {frage:'Eine Zahl ändert sich. Was macht Excel?', r:'rechnet neu', f:['bleibt gleich','löscht alles'], t:'Excel berechnet alle Formeln automatisch neu.'},
      {frage:'Womit beginnt jede Formel?', r:'=', f:['?','#'], t:'Jede Formel beginnt mit =.'},
      {frage:'Unten links wechselt man das …', r:'Tabellenblatt', f:['Menüband','Fenster'], t:'Die Register unten links sind die Tabellenblätter.'},
      {frage:'Oben mit Registern wie „Start“ ist das …', r:'Menüband', f:['Namenfeld','Statusleiste'], t:'Das Menüband enthält die Register Start, Einfügen, Formeln …'},
      {frage:'Wo steht die Adresse der markierten Zelle?', r:'Namenfeld', f:['Menüband','Zeile'], t:'Im Namenfeld links oben steht z. B. B4.'}
    ]}
  ]
}
};
