module.exports={
quiz:{titel:'Links und Schaltflächen – Quiz',ueberschrift:'Der Parkplan zum Anklicken',intro:'<p>Mit Links springst du in deiner Präsentation dorthin, wo du willst. Findest du den richtigen Weg?</p>',
 mc:[
  {f:'Du willst von Folie 2 direkt auf Folie 7 springen. Was brauchst du?',o:['Einen Link auf „Aktuelles Dokument“','Einen Übergang','Eine Aufzählung','Einen Animationspfad'],e:'<b>Aktuelles Dokument</b> zeigt alle Folien deiner Präsentation.'},
  {f:'Was machst du ganz zuerst, wenn du einen Link einfügst?',o:['Text oder Bild markieren','Auf OK klicken','F5 drücken','Die Folie löschen'],e:'PowerPoint muss wissen, <b>was</b> anklickbar werden soll.'},
  {f:'Beim Bearbeiten klickst du auf deinen Link, aber nichts passiert. Was ist los?',o:['Links funktionieren erst in der Präsentation (F5)','Der Link ist kaputt','Du hast kein Internet','Du musst die Datei neu anlegen'],e:'Teste Links immer mit <b>F5</b>.'},
  {f:'Wo findest du die fertigen Schaltflächen, zum Beispiel das Haus?',o:['Einfügen → Formen, ganz unten','Start → Absatz','Übergänge → Morphen','Entwurf → Varianten'],e:'Sie heißen <b>Interaktive Schaltflächen</b> und stehen ganz unten bei den Formen.'},
  {f:'Dein Home-Button soll auf jeder Folie sein. Wie geht das am schnellsten?',o:['Kopieren und auf jeder Folie einfügen','Auf jeder Folie neu zeichnen','Einen Screenshot der Folie machen','Die Folien löschen'],e:'<b>Strg + C</b>, dann auf jeder Folie <b>Strg + V</b>. Die Aktion wird mitkopiert.'},
  {f:'Was bewirkt „Maus ruhen lassen auf“?',o:['Die Aktion startet schon beim Berühren mit der Maus','Die Maus wird ausgeschaltet','Die Folie bleibt länger stehen','Man muss doppelt klicken'],e:'Beim Mouserun-Spiel verliert man so, wenn man die Wand <b>berührt</b>.'},
  {f:'Dein Home-Button springt auf Folie 5 statt zum Inhaltsverzeichnis. Was änderst du?',o:['Das Ziel bei „Hyperlink zu“','Die Farbe des Buttons','Die Größe des Buttons','Das Design der Folie'],e:'In den <b>Aktionseinstellungen</b> steht das falsche Ziel.'}],
 zuordnung:[
  {titel:'Wohin führt der Link?',text:'Was wählst du aus?',paare:[['zu einer eigenen Folie','Aktuelles Dokument'],['zu einer Internetseite','Datei oder Webseite'],['neue E-Mail schreiben','E-Mail-Adresse'],['Haus-Symbol','zurück zum Inhalt'],['Link testen','F5']]},
  {titel:'Schaltflächen',text:'Was passt zusammen?',paare:[['Aktion beim Klicken','Mausklick'],['Aktion beim Berühren','Maus ruhen lassen auf'],['Button kopieren','Strg + C'],['Button einfügen','Strg + V'],['Ziel festlegen','Hyperlink zu']]}],
 frei:[
  {typ:'text',titel:'Fachwort',text:'Wie heißt eine Stelle, die dich beim Anklicken woanders hinbringt?',loesung:['Link','Hyperlink','ein Link'],tipp:'Vier Buchstaben, kommt aus dem Englischen.',e:'Ein <b>Link</b> oder Hyperlink.'},
  {typ:'text',titel:'Registerkarte',text:'Auf welcher Registerkarte findest du die Formen und damit die Schaltflächen?',loesung:['Einfügen'],tipp:'Dort fügst du auch Bilder ein.',e:'<b>Einfügen</b> → Formen.'},
  {typ:'text',titel:'Links zählen',text:'Dein Inhaltsverzeichnis hat 5 Themen. Jedes Thema bekommt einen Link. Auf jeder der 5 Themenfolien ist ein Home-Button. Wie viele anklickbare Elemente gibt es insgesamt?',loesung:['10','zehn'],tipp:'5 Links und 5 Buttons.',e:'5 + 5 = <b>10</b>.'},
  {typ:'text',titel:'Symbol',text:'Welches Bild ist auf der Schaltfläche, die zum Anfang zurückführt?',loesung:['Haus','ein Haus','Häuschen','das Haus','Home'],tipp:'Dort wohnst du.',e:'Das <b>Haus</b>.'},
  {typ:'text',titel:'Taste',text:'Mit welcher Taste startest du die Präsentation, um deine Links zu testen?',loesung:['F5'],tipp:'Oben auf der Tastatur.',e:'<b>F5</b>.'}]},
spiel:{titel:'WiKi-Labyrinth – Links',engine:'labyrinth',modus:'frage',ueberschrift:'WiKi-Labyrinth: Links und Schaltflächen',
 intro:'<p>Mouserun mit WiKi: Oben gibt es drei Türen. <b>Lauf durch die Tür mit der richtigen Antwort</b>, aber lass dich nicht von den roten Blöcken berühren!</p>',
 levels:[
  {titel:'Links einfügen',tempo:75,gegner:1,ziel:'So setzt du einen Link.',schritte:[
   {frage:'Was machst du zuerst?',r:'markieren',f:['speichern','F5 drücken'],t:'Erst markieren, dann verlinken.'},
   {frage:'Welche Maustaste öffnet das Menü mit „Link“?',r:'rechte',f:['linke','mittlere'],t:'Rechtsklick → Link.'},
   {frage:'Wie heißt der letzte Klick im Fenster?',r:'OK',f:['Löschen','Drucken'],t:'Mit OK wird der Link gesetzt.'},
   {frage:'Mit welcher Taste testest du?',r:'F5',f:['Entf','Enter'],t:'Links wirken erst in der Präsentation.'}]},
  {titel:'Das richtige Ziel',tempo:85,gegner:2,ziel:'Wohin soll der Link führen?',schritte:[
   {frage:'Zu Folie 4 in deiner Präsentation:',r:'Akt. Dokument',f:['Webseite','E-Mail'],t:'„Aktuelles Dokument“ zeigt deine Folien.'},
   {frage:'Zur Internetseite der Schule:',r:'Webseite',f:['Akt. Dokument','E-Mail'],t:'„Datei oder Webseite“.'},
   {frage:'Zum Nachrichtenschreiben an die Lehrkraft:',r:'E-Mail',f:['Webseite','Akt. Dokument'],t:'„E-Mail-Adresse“.'},
   {frage:'Was kann ein Link sein?',r:'Text und Bild',f:['nur Text','nur Bilder'],t:'Beides kannst du anklickbar machen.'}]},
  {titel:'Schaltflächen',tempo:95,gegner:2,ziel:'Home-Button und andere Schaltflächen.',schritte:[
   {frage:'Registerkarte für Schaltflächen?',r:'Einfügen',f:['Entwurf','Übergänge'],t:'Einfügen → Formen → ganz unten.'},
   {frage:'Welches Symbol führt zum Inhalt?',r:'Haus',f:['Pfeil','Film'],t:'Haus = Home.'},
   {frage:'Wo stellst du das Ziel ein?',r:'Hyperlink zu',f:['Schriftart','Dauer'],t:'In den Aktionseinstellungen.'},
   {frage:'Button auf jede Folie: Strg + C, dann …',r:'Strg + V',f:['Strg + Z','Strg + S'],t:'Einfügen mit Strg + V.'}]},
  {titel:'Mouserun bauen',tempo:105,gegner:3,ziel:'So wird aus Folien ein Spiel.',schritte:[
   {frage:'Wand berührt = verloren. Welche Aktion?',r:'Maus ruht auf',f:['Mausklick','Doppelklick'],t:'Reiter „Maus ruhen lassen auf“.'},
   {frage:'Wohin führt die Wand?',r:'„Verloren“',f:['„Gewonnen“','Drucker'],t:'Zur Folie „Verloren“.'},
   {frage:'Wohin führt das Ziel?',r:'„Gewonnen“',f:['„Verloren“','Papierkorb'],t:'Zur Folie „Gewonnen“.'},
   {frage:'Button springt falsch. Was prüfst du?',r:'das Ziel',f:['die Farbe','den Ton'],t:'Bei „Hyperlink zu“ steht das Ziel.'}]}]}};
