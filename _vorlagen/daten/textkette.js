module.exports = {
datei:'textkette',
quiz:{
  titel:'TEXTKETTE – Quiz',
  ueberschrift:'Texte verbinden mit TEXTKETTE und &',
  intro:'<p>Mit <code>TEXTKETTE</code> oder dem Zeichen <code>&amp;</code> verbindet Excel Texte aus mehreren Zellen, zum Beispiel Vorname und Nachname. Wichtig: Leerzeichen muss man selbst einbauen!</p>',
  mc:[
    {f:'Was macht die Funktion TEXTKETTE?', o:['Sie verbindet mehrere Texte zu einem','Sie zählt Buchstaben','Sie trennt einen Text auf','Sie sortiert Texte'], e:'TEXTKETTE <b>verbindet</b> Texte, z. B. Vorname und Nachname.'},
    {f:'Mit welchem Zeichen kann man Texte ebenfalls verbinden?', o:['&','+','#','%'], e:'Das <code>&amp;</code>-Zeichen verbindet Texte: <code>=A2&amp;B2</code>.'},
    {f:'In A2 steht „Max“, in B2 „Muster“. Was ergibt <code>=TEXTKETTE(A2;" ";B2)</code>?', o:['Max Muster','MaxMuster','Max;Muster','A2 B2'], e:'Das <code>" "</code> fügt ein Leerzeichen zwischen die beiden Texte: <b>Max Muster</b>.'},
    {f:'Wofür steht <code>" "</code> in einer Formel?', o:['Für ein Leerzeichen','Für eine leere Zelle','Für einen Fehler','Für das Wort „Text“'], e:'Zwischen den Anführungszeichen steht ein Leerzeichen. Es wird mit eingefügt.'},
    {f:'In A2 steht „Anna“, in B2 „Berg“. Was ergibt <code>=A2&amp;B2</code>?', o:['AnnaBerg','Anna Berg','Anna&Berg','A2B2'], e:'Ohne Leerzeichen kleben die Texte direkt aneinander: <b>AnnaBerg</b>.'},
    {f:'Welche ältere Funktion macht dasselbe wie TEXTKETTE?', o:['VERKETTEN','VERBINDEN','ZUSAMMEN','KETTE'], e:'In älteren Excel-Versionen heißt die Funktion <b>VERKETTEN</b>.'},
    {f:'In A2 steht „Lisa“. Was ergibt <code>=TEXTKETTE("Hallo ";A2;"!")</code>?', o:['Hallo Lisa!','HalloLisa!','Hallo A2!','Hallo ;Lisa;!'], e:'„Hallo “ (mit Leerzeichen), dann Lisa, dann „!“: <b>Hallo Lisa!</b>'}
  ],
  zuordnung:[
    {titel:'Formel und Ergebnis', text:'In A2 steht <b>Lena</b>, in B2 <b>Huber</b>, in C2 <b>14</b>. Was kommt heraus?', tabelle:{kopf:['A','B','C'],zeilen:[['Lena','Huber','14']],start:2}, paare:[
      ['=A2&B2','LenaHuber'], ['=A2&" "&B2','Lena Huber'], ['=TEXTKETTE(B2;", ";A2)','Huber, Lena'], ['=A2&" ist "&C2','Lena ist 14'], ['=TEXTKETTE("Hallo ";A2)','Hallo Lena']
    ]},
    {titel:'Die Zeichen', text:'Was bedeuten die Zeichen und Begriffe?', paare:[
      ['&','verbindet zwei Texte'], ['" "','ein Leerzeichen'], ['TEXTKETTE','Funktion zum Verbinden'], ['"Text"','Text steht in Anführungszeichen'], [';','trennt die Teile in TEXTKETTE']
    ]}
  ],
  frei:[
    {typ:'ergebnis', titel:'Was kommt heraus?', text:'Welches Ergebnis zeigt C2 an?', tabelle:{kopf:['A','B','C'],zeilen:[['Vorname','Nachname','Ganzer Name'],['Tim','Klein','?']]}, ziel:'C2', formel:'=A2&" "&B2', loesung:['Tim Klein'], e:'Tim, ein Leerzeichen, Klein: <b>Tim Klein</b>.'},
    {typ:'ergebnis', titel:'Andersherum', text:'Gleiche Tabelle, andere Formel. Was zeigt C2 an?', tabelle:{kopf:['A','B','C'],zeilen:[['Vorname','Nachname','Ganzer Name'],['Tim','Klein','?']]}, ziel:'C2', formel:'=TEXTKETTE(B2;", ";A2)', loesung:['Klein, Tim'], e:'Erst der Nachname, dann Komma und Leerzeichen, dann der Vorname: <b>Klein, Tim</b>.'},
    {typ:'formel', titel:'Vorname Nachname', text:'In <b>A2</b> steht der Vorname, in <b>B2</b> der Nachname. Schreibe in <b>C2</b> eine Formel, die beide <b>mit Leerzeichen</b> verbindet, z. B. „Lena Huber“.', tabelle:{kopf:['A','B','C'],zeilen:[['Vorname','Nachname','Ganzer Name'],['Lena','Huber','?']]},
      testkopf:'Vorname / Nachname', tests:[{label:'Lena / Huber',zellen:{A2:'Lena',B2:'Huber'},soll:'Lena Huber'},{label:'Ali / Demir',zellen:{A2:'Ali',B2:'Demir'},soll:'Ali Demir'}],
      tipp:'Zwischen die beiden Zellen gehört ein Leerzeichen in Anführungszeichen: " "', muster:'=TEXTKETTE(A2;" ";B2)'},
    {typ:'formel', titel:'Nachname, Vorname', text:'Für eine Namensliste soll in <b>C2</b> zuerst der Nachname (B2), dann ein Komma mit Leerzeichen und dann der Vorname (A2) stehen, z. B. „Huber, Lena“.', tabelle:{kopf:['A','B','C'],zeilen:[['Vorname','Nachname','Liste'],['Lena','Huber','?']]},
      testkopf:'Vorname / Nachname', tests:[{label:'Lena / Huber',zellen:{A2:'Lena',B2:'Huber'},soll:'Huber, Lena'},{label:'Ali / Demir',zellen:{A2:'Ali',B2:'Demir'},soll:'Demir, Ali'}],
      tipp:'Der Trenntext ist ", " (Komma und Leerzeichen) in Anführungszeichen.', muster:'=TEXTKETTE(B2;", ";A2)'},
    {typ:'formel', titel:'Schul-E-Mail', text:'Erstelle in <b>C2</b> die E-Mail-Adresse nach dem Muster <b>vorname.nachname@schule.de</b>. Der Vorname steht in A2, der Nachname in B2 (schon kleingeschrieben).', tabelle:{kopf:['A','B','C'],zeilen:[['Vorname','Nachname','E-Mail'],['lena','huber','?']]},
      testkopf:'Vorname / Nachname', tests:[{label:'lena / huber',zellen:{A2:'lena',B2:'huber'},soll:'lena.huber@schule.de'},{label:'ali / demir',zellen:{A2:'ali',B2:'demir'},soll:'ali.demir@schule.de'}],
      tipp:'Du brauchst vier Teile: A2, ".", B2 und "@schule.de".', muster:'=A2&"."&B2&"@schule.de"'}
  ]
},
spiel:{
  titel:'WiKi Jump – TEXTKETTE',
  engine:'jump', modus:'formel', halt:3,
  ueberschrift:'WiKi Jump: Texte verbinden',
  intro:'<p>WiKi läuft von allein. Auf dem Weg liegen Formel-Bausteine: <b>einer oben, einer unten</b>. Ist der richtige Baustein oben, <b>spring</b>. Ist er unten, <b>lauf einfach weiter</b>.</p><p>⏸️ Vor jedem Baustein-Paar hält WiKi an. Überleg in Ruhe, welcher Baustein richtig ist. Nach 3 Sekunden geht es mit <b>Leertaste</b> oder <b>Tippen</b> weiter.</p><p>🟥 Rote Fehler-Zellen wie <code>#WERT!</code> sind Hindernisse: drüberspringen!</p>',
  levels:[
    {titel:'Mit & verbinden', tempo:165, hindernisse:1, ziel:'In <b>A2</b> steht der Vorname, in <b>B2</b> der Nachname. In C2 soll z. B. <b>„Lena Huber“</b> stehen. Verbinde mit dem <b>&amp;-Zeichen</b>.', kurz:'Vorname (A2) + Leerzeichen + Nachname (B2) mit &', tabelle:{kopf:['A','B','C'],zeilen:[['Vorname','Nachname','Name'],['Lena','Huber','?']]}, schritte:[
      {r:'=A2', f:['A2'], t:'Jede Formel beginnt mit =.'},
      {r:'&', f:['+'], t:'Texte verbindet man mit &. Mit + würde Excel rechnen wollen.'},
      {r:'" "', f:['""'], t:'Zwischen den Anführungszeichen muss ein Leerzeichen stehen, sonst steht da „LenaHuber“.'},
      {r:'&', f:[';'], t:'Auch der nächste Teil wird mit & angehängt.'},
      {r:'B2', f:['"B2"'], t:'Zellbezüge stehen ohne Anführungszeichen, sonst steht da wirklich „B2“.'}
    ]},
    {titel:'Mit TEXTKETTE', tempo:175, hindernisse:2, ziel:'Gleiche Aufgabe, aber diesmal mit der Funktion <b>TEXTKETTE</b>: In C2 soll <b>„Lena Huber“</b> stehen.', kurz:'TEXTKETTE aus A2, Leerzeichen und B2', tabelle:{kopf:['A','B','C'],zeilen:[['Vorname','Nachname','Name'],['Lena','Huber','?']]}, schritte:[
      {r:'=TEXTKETTE(', f:['=TEXT('], t:'Die Funktion heißt TEXTKETTE.'},
      {r:'A2', f:['"A2"'], t:'Zellbezüge stehen ohne Anführungszeichen.'},
      {r:';" "', f:[';""'], t:'Das Leerzeichen muss zwischen die Anführungszeichen.'},
      {r:';B2', f:[',B2'], t:'Im deutschen Excel trennt das Semikolon ; die Teile.'},
      {r:')', f:['('], t:'Am Ende wird die Klammer geschlossen.'}
    ]},
    {titel:'Nachname, Vorname', tempo:185, hindernisse:2, ziel:'Für die Klassenliste soll in C2 <b>„Huber, Lena“</b> stehen: Nachname (B2), Komma mit Leerzeichen, Vorname (A2).', kurz:'Nachname (B2) + ", " + Vorname (A2)', tabelle:{kopf:['A','B','C'],zeilen:[['Vorname','Nachname','Liste'],['Lena','Huber','?']]}, schritte:[
      {r:'=TEXTKETTE(', f:['=VERBINDEN('], t:'Die Funktion heißt TEXTKETTE (oder früher VERKETTEN).'},
      {r:'B2', f:['A2'], t:'Zuerst kommt der Nachname, und der steht in B2.'},
      {r:';", "', f:[';","'], t:'Nach dem Komma braucht es noch ein Leerzeichen: ", ".'},
      {r:';A2', f:[';A2;'], t:'Nach dem letzten Teil kommt kein Semikolon mehr.'},
      {r:')', f:['))'], t:'Es gibt nur eine Klammer, die geschlossen werden muss.'}
    ]},
    {titel:'Ganzer Satz', tempo:195, hindernisse:3, ziel:'Name in <b>A2</b>, Alter in <b>C2</b>. In D2 soll ein ganzer Satz stehen, z. B. <b>„Lena ist 14 Jahre alt“</b>.', kurz:'A2 + " ist " + C2 + " Jahre alt"', tabelle:{kopf:['A','B','C','D'],zeilen:[['Name','','Alter','Satz'],['Lena','','14','?']]}, schritte:[
      {r:'=A2', f:['="A2"'], t:'Der Name kommt aus der Zelle A2, also ohne Anführungszeichen.'},
      {r:'&" ist "', f:['&"ist"'], t:'Vor und nach „ist“ braucht es Leerzeichen, sonst steht da „Lenaist14“.'},
      {r:'&C2', f:['+C2'], t:'Auch die Zahl wird mit & angehängt.'},
      {r:'&" Jahre alt"', f:['&"Jahre alt"'], t:'Vor „Jahre“ fehlt sonst das Leerzeichen: „14Jahre alt“.'}
    ]}
  ]
}
};
