module.exports = {
datei:'anzahl',
quiz:{
  titel:'Anzahl-Formeln – Quiz',
  ueberschrift:'Zählen mit Excel: ANZAHL & Co.',
  intro:'<p>Excel kann nicht nur rechnen, sondern auch zählen: <code>ANZAHL</code> zählt Zahlen, <code>ANZAHL2</code> alle gefüllten Zellen, <code>ANZAHLLEEREZELLEN</code> die leeren und <code>ZÄHLENWENN</code> nur die Zellen, die eine Bedingung erfüllen.</p>',
  mc:[
    {f:'Was zählt die Funktion ANZAHL?', o:['Zellen mit Zahlen','Alle gefüllten Zellen','Leere Zellen','Zellen mit Text'], e:'<code>ANZAHL</code> zählt nur Zellen, in denen <b>Zahlen</b> stehen.'},
    {f:'Was zählt die Funktion ANZAHL2?', o:['Alle Zellen, die nicht leer sind','Nur Zahlen','Nur leere Zellen','Doppelte Einträge'], e:'<code>ANZAHL2</code> zählt <b>alle gefüllten</b> Zellen, egal ob Zahl oder Text.'},
    {f:'Was zählt ANZAHLLEEREZELLEN?', o:['Leere Zellen','Zellen mit Nullen','Zellen mit Text','Gelöschte Formeln'], e:'Der Name verrät es: Sie zählt die <b>leeren</b> Zellen.'},
    {f:'Im Bereich B2:B6 stehen: <b>5</b>, <b>Max</b>, <i>(leer)</i>, <b>7</b>, <b>ja</b>. Was ergibt <code>=ANZAHL(B2:B6)</code>?', o:['2','4','3','5'], e:'Nur 5 und 7 sind Zahlen, also <b>2</b>.'},
    {f:'Gleicher Bereich: <b>5</b>, <b>Max</b>, <i>(leer)</i>, <b>7</b>, <b>ja</b>. Was ergibt <code>=ANZAHL2(B2:B6)</code>?', o:['4','2','5','3'], e:'Vier Zellen sind gefüllt (5, Max, 7, ja). Nur eine ist leer. Ergebnis: <b>4</b>.'},
    {f:'Mit welcher Funktion zählst du, wie oft „Ja“ in einer Liste steht?', o:['ZÄHLENWENN','ANZAHL','SUMME','ANZAHL2'], e:'<code>ZÄHLENWENN</code> zählt nur Zellen, die eine Bedingung erfüllen, z. B. „Ja“.'},
    {f:'Welche Schreibweise ist richtig?', o:['=ZÄHLENWENN(C2:C20;"Ja")','=ZÄHLENWENN(C2:C20;Ja)','=ZÄHLENWENN("Ja";C2:C20)','=ZÄHLENWENN(C2:C20,"Ja")'], e:'Erst der Bereich, dann ein Semikolon, dann das Kriterium. Text steht in Anführungszeichen.'}
  ],
  zuordnung:[
    {titel:'Welche Funktion macht was?', text:'Ordne jeder Funktion ihre Aufgabe zu.', paare:[
      ['ANZAHL','zählt Zellen mit Zahlen'], ['ANZAHL2','zählt alle gefüllten Zellen'], ['ANZAHLLEEREZELLEN','zählt leere Zellen'], ['ZÄHLENWENN','zählt Zellen mit Bedingung'], ['SUMME','addiert Zahlen']
    ]},
    {titel:'Formel und Ergebnis', text:'Im Bereich B2:B7 stehen: <b>4</b>, <b>8</b>, <b>ja</b>, <i>(leer)</i>, <b>nein</b>, <b>10</b>. Welches Ergebnis gehört zu welcher Formel?', tabelle:{kopf:['A','B'],zeilen:[['','4'],['','8'],['','ja'],['',''],['','nein'],['','10']],start:2}, paare:[
      ['=ANZAHL(B2:B7)','3'], ['=ANZAHL2(B2:B7)','5'], ['=ANZAHLLEEREZELLEN(B2:B7)','1'], ['=ZÄHLENWENN(B2:B7;">5")','2'], ['=SUMME(B2:B7)','22']
    ]}
  ],
  frei:[
    {typ:'ergebnis', titel:'Was kommt heraus?', text:'Welches Ergebnis zeigt B7 an?', tabelle:{kopf:['A','B'],zeilen:[['','12'],['','Anna'],['',''],['','8'],['','3'],['Ergebnis','?']],start:2}, ziel:'B7', formel:'=ANZAHL(B2:B6)', loesung:['3'], e:'Zahlen sind 12, 8 und 3. „Anna“ ist Text, eine Zelle ist leer. Ergebnis: <b>3</b>.'},
    {typ:'ergebnis', titel:'Leere Zellen', text:'Gleiche Tabelle, andere Formel. Was zeigt B7 jetzt an?', tabelle:{kopf:['A','B'],zeilen:[['','12'],['','Anna'],['',''],['','8'],['','3'],['Ergebnis','?']],start:2}, ziel:'B7', formel:'=ANZAHLLEEREZELLEN(B2:B6)', loesung:['1'], e:'Nur B4 ist leer, also <b>1</b>.'},
    {typ:'formel', titel:'Noten zählen', text:'In <b>B2</b> bis <b>B20</b> stehen Noten (Zahlen). Fehlt jemand, steht dort „krank“ oder nichts. Zähle in <b>B21</b>, wie viele <b>Noten</b> eingetragen sind.', tabelle:{kopf:['A','B'],zeilen:[['Name','Note'],['Lena','2'],['Tim','krank'],['Mia',''],['…','…']]},
      testkopf:'Einträge', tests:[
        {label:'2, krank, leer, 3, 1',zellen:{B2:2,B3:'krank',B5:3,B6:1},soll:3},
        {label:'19 Noten',zellen:Object.fromEntries([...Array(19)].map((_,i)=>['B'+(i+2),(i%6)+1])),soll:19},
        {label:'nur „krank“',zellen:{B2:'krank',B10:'krank'},soll:0}],
      tipp:'„krank“ ist Text und keine Note. Welche Funktion zählt nur Zahlen?', muster:'=ANZAHL(B2:B20)'},
    {typ:'formel', titel:'Hausaufgaben-Check', text:'In <b>C2</b> bis <b>C15</b> steht bei jedem Schüler „Ja“ oder „Nein“ (Hausaufgabe gemacht?). Zähle in <b>C16</b>, wie oft „Ja“ vorkommt.', tabelle:{kopf:['A','B','C'],zeilen:[['Name','','HA gemacht?'],['Lena','','Ja'],['Tim','','Nein'],['…','','…']]},
      testkopf:'Einträge in C2:C15', tests:[
        {label:'Ja, Nein, Ja, Ja',zellen:{C2:'Ja',C3:'Nein',C4:'Ja',C5:'Ja'},soll:3},
        {label:'alles Nein',zellen:{C2:'Nein',C3:'Nein',C9:'Nein'},soll:0},
        {label:'14 × Ja',zellen:Object.fromEntries([...Array(14)].map((_,i)=>['C'+(i+2),'Ja'])),soll:14}],
      tipp:'Du brauchst eine Funktion, die nur zählt, wenn eine Bedingung erfüllt ist. Text in Anführungszeichen!', muster:'=ZÄHLENWENN(C2:C15;"Ja")'},
    {typ:'formel', titel:'Teilnehmerliste', text:'In <b>A2</b> bis <b>A30</b> stehen die Namen der angemeldeten Personen, freie Plätze sind leer. Zähle in <b>A31</b>, wie viele Namen eingetragen sind.', tabelle:{kopf:['A'],zeilen:[['Teilnehmer'],['Lena'],['Ali'],[''],['…']]},
      testkopf:'Namen in A2:A30', tests:[
        {label:'Lena, Ali, (leer), Mia',zellen:{A2:'Lena',A3:'Ali',A5:'Mia'},soll:3},
        {label:'niemand',zellen:{},soll:0},
        {label:'Tom, Eva',zellen:{A10:'Tom',A30:'Eva'},soll:2}],
      tipp:'Namen sind Text. Welche Funktion zählt alle gefüllten Zellen?', muster:'=ANZAHL2(A2:A30)'}
  ]
},
spiel:{
  titel:'Flappy WiKi – Anzahl-Formeln',
  engine:'flappy', modus:'frage', halt:3,
  ueberschrift:'Flappy WiKi: Zählen mit Excel',
  intro:'<p>WiKi hat Flügel bekommen! In jeder Wand gibt es drei Lücken mit Antworten. <b>Flieg durch die Lücke mit der richtigen Antwort</b> auf die Frage über dem Spielfeld.</p><p>⏸️ Bei jeder neuen Frage hält das Spiel an. Lies die Frage und die Antworten in Ruhe. Nach 3 Sekunden geht es mit <b>Leertaste</b> oder <b>Tippen</b> weiter.</p><p>Tippe, um zu flattern. Wer gegen die Wand oder auf den Boden fliegt, verliert ein Herz.</p>',
  levels:[
    {titel:'Welche Funktion?', tempo:105, ziel:'Welche Funktion zählt was?', schritte:[
      {frage:'Welche Funktion zählt Zellen mit Zahlen?', r:'ANZAHL', f:['ANZAHL2','SUMME'], t:'ANZAHL zählt nur Zahlen.'},
      {frage:'Welche Funktion zählt alle gefüllten Zellen?', r:'ANZAHL2', f:['ANZAHL','ZÄHLENWENN'], t:'ANZAHL2 zählt alles, was nicht leer ist.'},
      {frage:'Welche Funktion zählt leere Zellen?', r:'ANZAHLLEEREZELLEN', f:['ANZAHL','ANZAHL2'], t:'ANZAHLLEEREZELLEN zählt die leeren Zellen.'},
      {frage:'Welche Funktion zählt nur die „Ja“-Einträge?', r:'ZÄHLENWENN', f:['ANZAHL2','SUMME'], t:'ZÄHLENWENN zählt Zellen, die eine Bedingung erfüllen.'},
      {frage:'Welche Funktion addiert Zahlen?', r:'SUMME', f:['ANZAHL','ZÄHLENWENN'], t:'SUMME addiert, ANZAHL zählt.'}
    ]},
    {titel:'Was kommt heraus?', tempo:110, ziel:'Bereiche anschauen und das Ergebnis der Zählfunktion bestimmen.', schritte:[
      {frage:'5 | Tom | 8 | (leer) | 3 → ANZAHL?', r:'3', f:['4','5'], t:'Zahlen: 5, 8 und 3. Tom ist Text.'},
      {frage:'5 | Tom | 8 | (leer) | 3 → ANZAHL2?', r:'4', f:['3','5'], t:'Gefüllt sind 5, Tom, 8 und 3.'},
      {frage:'5 | Tom | 8 | (leer) | 3 → ANZAHLLEEREZELLEN?', r:'1', f:['0','2'], t:'Nur eine Zelle ist leer.'},
      {frage:'ja | nein | ja | ja → ZÄHLENWENN(…;"ja")?', r:'3', f:['1','4'], t:'„ja“ steht dreimal da.'},
      {frage:'7 | 12 | 3 | 20 → ZÄHLENWENN(…;">5")?', r:'3', f:['2','4'], t:'Größer als 5 sind 7, 12 und 20.'}
    ]},
    {titel:'Richtig schreiben', tempo:115, ziel:'Die richtige Schreibweise der Zählformeln.', schritte:[
      {frage:'Zahlen in B2 bis B9 zählen:', r:'=ANZAHL(B2:B9)', f:['=ANZAHL(B2;B9)','=ANZAHL B2:B9'], t:'Bereich mit Doppelpunkt, alles in Klammern.'},
      {frage:'Wie oft steht „Ja“ in C2:C9?', r:'=ZÄHLENWENN(C2:C9;"Ja")', f:['=ZÄHLENWENN(C2:C9;Ja)','=ZÄHLENWENN("Ja";C2:C9)'], t:'Erst der Bereich, dann das Kriterium in Anführungszeichen.'},
      {frage:'Kriterium für „größer als 5“:', r:'">5"', f:['>5','"5>"'], t:'Vergleiche als Kriterium stehen in Anführungszeichen: ">5".'},
      {frage:'Gefüllte Zellen in A2:A30 zählen:', r:'=ANZAHL2(A2:A30)', f:['=ANZAHL(A2:A30)','=SUMME(A2:A30)'], t:'ANZAHL2 zählt alle gefüllten Zellen, auch Text.'},
      {frage:'Leere Zellen in D2:D20 zählen:', r:'=ANZAHLLEEREZELLEN(D2:D20)', f:['=ANZAHL(D2:D20)','=ANZAHL2(D2:D20)'], t:'Für leere Zellen gibt es ANZAHLLEEREZELLEN.'}
    ]},
    {titel:'Aus dem Schulalltag', tempo:120, ziel:'Welche Funktion passt zur Situation?', schritte:[
      {frage:'Wie viele Schüler haben eine Note (Zahl) bekommen?', r:'ANZAHL', f:['SUMME','ANZAHLLEEREZELLEN'], t:'Noten sind Zahlen: ANZAHL.'},
      {frage:'Wie viele haben die Hausaufgabe vergessen (Zelle leer)?', r:'ANZAHLLEEREZELLEN', f:['ANZAHL','ANZAHL2'], t:'Leere Zellen zählt ANZAHLLEEREZELLEN.'},
      {frage:'Wie viele Namen stehen in der Liste?', r:'ANZAHL2', f:['ANZAHL','SUMME'], t:'Namen sind Text: ANZAHL2 zählt sie mit.'},
      {frage:'Wie viele Noten sind besser als 3?', r:'ZÄHLENWENN', f:['ANZAHL','WENN'], t:'Mit Bedingung zählen: ZÄHLENWENN(…;"<3").'},
      {frage:'Wie viele Punkte hat die Klasse insgesamt?', r:'SUMME', f:['ANZAHL','ANZAHL2'], t:'Insgesamt heißt addieren: SUMME.'}
    ]}
  ]
}
};
