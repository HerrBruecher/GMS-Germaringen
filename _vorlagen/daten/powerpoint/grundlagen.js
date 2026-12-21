module.exports = {
quiz:{
  titel:'PowerPoint-Grundlagen – Quiz',
  ueberschrift:'Willkommen im Pixelpark!',
  intro:'<p>WiKi baut eine Präsentation über den Freizeitpark „Pixelpark“. Weißt du, wie man Folien anlegt, ein Design wählt, Listen schreibt und speichert?</p>',
  mc:[
    {f:'Wo siehst du alle Folien klein untereinander?', o:['Links in der Folienübersicht','Oben im Menüband','Rechts neben der Folie','In der Titelzeile'], e:'Links ist die <b>Folienübersicht</b>. Ein Klick auf eine kleine Folie zeigt sie groß in der Mitte.'},
    {f:'WiKi hat links Folie 2 angeklickt und drückt die Enter-Taste. Was passiert?', o:['Unter Folie 2 entsteht eine neue Folie','Folie 2 wird gelöscht','Folie 2 wird verdoppelt','Die Präsentation startet'], e:'Mit <b>Enter</b> entsteht direkt unter der angeklickten Folie eine neue Folie.'},
    {f:'Die Folie zum Geisterhaus soll fast genauso aussehen wie die zur Achterbahn. Was geht am schnellsten?', o:['Folie verdoppeln und den Text ändern','Alles noch einmal neu eintippen','Ein anderes Design wählen','Eine zweite Präsentation anlegen'], e:'Beim <b>Duplizieren</b> bleibt der Aufbau erhalten. Du musst nur noch den Text ändern.'},
    {f:'Was legt ein Design fest?', o:['Farben, Schriften und Hintergrund','Den Text auf den Folien','Die Anzahl der Folien','Den Namen der Datei'], e:'Ein <b>Design</b> bestimmt das Aussehen. Den Inhalt schreibst du selbst.'},
    {f:'WiKi klickt ganz normal mit links auf ein Design. Welche Folien ändern sich?', o:['Alle Folien','Nur die erste Folie','Nur die letzte Folie','Gar keine'], e:'Ein normaler Klick ändert <b>alle</b> Folien. Nur für eine Folie brauchst du den Rechtsklick.'},
    {f:'Welche Liste braucht eine <b>Nummerierung</b>?', o:['Anleitung: So faltest du einen Papierflieger','Einkaufsliste für das Pausenbrot','Gäste auf der Geburtstagsfeier','Deine Lieblingsfarben'], e:'Bei einer Anleitung ist die <b>Reihenfolge wichtig</b>. Deshalb nimmst du eine Nummerierung.'},
    {f:'Du hast deine Präsentation schon einmal gespeichert und schreibst weiter. Was reicht jetzt zum Speichern?', o:['Strg + S','F5','Escape','Strg + D'], e:'Beim ersten Mal wählst du Ordner und Namen. Danach reicht <b>Strg + S</b>.'}
  ],
  zuordnung:[
    {titel:'Tasten', text:'Was bewirkt die Taste? Tippe erst links, dann rechts.', paare:[
      ['Strg + D','Folie verdoppeln'],
      ['Strg + S','speichern'],
      ['F5','Präsentation starten'],
      ['Escape','Präsentation beenden'],
      ['Entf','angeklickte Folie löschen']
    ]},
    {titel:'Wo finde ich das?', text:'Ordne zu, wo du es in PowerPoint findest.', paare:[
      ['Designs','Registerkarte Entwurf'],
      ['Aufzählungszeichen','Registerkarte Start, Bereich Absatz'],
      ['Speichern unter','Registerkarte Datei'],
      ['Folienübersicht','links neben der großen Folie'],
      ['Menüband','ganz oben mit den Registerkarten']
    ]}
  ],
  frei:[
    {typ:'text', titel:'Die erste Folie', text:'Wie heißt die allererste Folie einer Präsentation, auf der das Thema steht?', loesung:['Titelfolie','die Titelfolie'], tipp:'Im Wort steckt „Titel“.', e:'Die erste Folie ist die <b>Titelfolie</b>.'},
    {typ:'text', titel:'Fachwort gesucht', text:'„Eine Folie verdoppeln“ heißt mit dem Fachwort: eine Folie …', loesung:['duplizieren','dublizieren'], tipp:'Es beginnt mit D, wie bei Strg + D.', e:'Verdoppeln heißt <b>duplizieren</b>.'},
    {typ:'text', titel:'Registerkarte', text:'WiKi möchte ein anderes Design. Auf welche Registerkarte klickt WiKi?', loesung:['Entwurf'], tipp:'Sie steht zwischen „Einfügen“ und „Übergänge“.', e:'Designs findest du unter <b>Entwurf</b>.'},
    {typ:'text', titel:'Folien zählen', text:'Die Präsentation hat 3 Folien. WiKi drückt einmal Enter, verdoppelt dann eine Folie und löscht danach zwei Folien. Wie viele Folien sind es jetzt?', loesung:['3','drei'], tipp:'Rechne Schritt für Schritt: + 1, + 1, − 2.', e:'3 + 1 + 1 − 2 = <b>3</b> Folien.'},
    {typ:'text', titel:'Welche Maustaste?', text:'Nur eine Folie soll ein anderes Design bekommen. Mit welcher Maustaste klickst du auf das Design?', loesung:['rechts','rechte','rechten','mit der rechten','rechte Maustaste','mit rechts','mit der rechten Maustaste','der rechten','die rechte'], tipp:'Es ist nicht die, mit der du normalerweise klickst.', e:'Mit der <b>rechten</b> Maustaste. Dann wählst du „Für ausgewählte Folien übernehmen“.'}
  ]
},
spiel:{
  titel:'WiKi-Invaders – PowerPoint-Grundlagen',
  engine:'invaders', modus:'frage',
  ueberschrift:'WiKi-Invaders: PowerPoint-Grundlagen',
  intro:'<p>WiKi fliegt mit seinem Ufo über den Pixelpark. Von oben kommen Antworten angeflogen. <b>Schieß auf die richtige Antwort</b> zur Frage über dem Spielfeld!</p><p>🟥 Weich den roten Fehler-Bomben aus. Und lass die Antworten nicht bis zur roten Linie kommen.</p>',
  levels:[
    {titel:'Das Fenster', tempo:70, zeit:45, bombe:5.5, ziel:'Die Teile des PowerPoint-Fensters und ihre Namen.', schritte:[
      {frage:'Woraus besteht eine Präsentation?', r:'Folien', f:['Zellen','Kapiteln'], t:'Eine Präsentation besteht aus Folien.'},
      {frage:'Wie heißt die allererste Folie?', r:'Titelfolie', f:['Endfolie','Hauptblatt'], t:'Auf der Titelfolie steht das Thema.'},
      {frage:'Wo liegen alle Folien klein untereinander?', r:'Folienübersicht', f:['Menüband','Titelzeile'], t:'Die Folienübersicht ist links.'},
      {frage:'Wo sind die Registerkarten wie „Start“?', r:'Menüband', f:['Folienübersicht','Titelfolie'], t:'Das Menüband ist oben im Fenster.'},
      {frage:'Wo ist die Folienübersicht?', r:'links', f:['oben','rechts'], t:'Die Folienübersicht ist links neben der großen Folie.'}
    ]},
    {titel:'Folien und Tasten', tempo:100, zeit:36, bombe:4.5, ziel:'Mit den richtigen Tasten geht es viel schneller.', schritte:[
      {frage:'Folie links angeklickt: Taste für eine neue Folie?', r:'Enter', f:['Entf','F5'], t:'Enter erzeugt darunter eine neue Folie.'},
      {frage:'Folie verdoppeln?', r:'Strg + D', f:['Strg + S','Enter'], t:'D wie duplizieren.'},
      {frage:'Angeklickte Folie löschen?', r:'Entf', f:['F5','Enter'], t:'Entf steht für Entfernen.'},
      {frage:'Verdoppeln heißt auch …', r:'duplizieren', f:['formatieren','sortieren'], t:'Duplizieren bedeutet verdoppeln.'},
      {frage:'4 Folien, dann einmal Strg + D. Wie viele?', r:'5', f:['8','4'], t:'Nur die angeklickte Folie wird verdoppelt: 4 + 1 = 5.'}
    ]},
    {titel:'Design', tempo:130, zeit:29, bombe:3.6, ziel:'Designs auswählen – für alle oder nur für bestimmte Folien.', schritte:[
      {frage:'Auf welcher Registerkarte sind die Designs?', r:'Entwurf', f:['Einfügen','Ansicht'], t:'Designs findest du unter Entwurf.'},
      {frage:'Normaler Klick auf ein Design ändert …', r:'alle Folien', f:['eine Folie','keine Folie'], t:'Ein normaler Klick gilt für alle Folien.'},
      {frage:'Design nur für eine Folie: Wie klickst du darauf?', r:'Rechtsklick', f:['Doppelklick','Linksklick'], t:'Rechtsklick, dann „Für ausgewählte Folien übernehmen“.'},
      {frage:'Maus über das Design halten zeigt eine …', r:'Vorschau', f:['Fehlermeldung','Kopie'], t:'PowerPoint zeigt dir eine Vorschau, bevor du klickst.'},
      {frage:'Was ändert ein Design NICHT?', r:'deinen Text', f:['die Farben','den Hintergrund'], t:'Ein Design ändert nur das Aussehen. Was du geschrieben hast, bleibt.'}
    ]},
    {titel:'Listen und Speichern', tempo:160, zeit:23, bombe:2.9, ziel:'Die passende Liste wählen und nichts verlieren.', schritte:[
      {frage:'Die Reihenfolge ist egal. Welche Liste?', r:'Aufzählung', f:['Nummerierung','Tabelle'], t:'Ohne feste Reihenfolge nimmst du Aufzählungszeichen.'},
      {frage:'Siegerliste vom Sportfest?', r:'Nummerierung', f:['Aufzählung','Titelfolie'], t:'Platz 1, 2, 3: Die Reihenfolge ist wichtig.'},
      {frage:'Wie entsteht ein neuer Listenpunkt?', r:'mit Enter', f:['mit F5','mit Escape'], t:'Nach jedem Enter beginnt ein neuer Punkt.'},
      {frage:'Schnell speichern?', r:'Strg + S', f:['Strg + D','F5'], t:'S wie speichern.'},
      {frage:'Präsentation starten?', r:'F5', f:['Escape','Strg + S'], t:'F5 startet, Escape beendet.'}
    ]}
  ]
}
};
