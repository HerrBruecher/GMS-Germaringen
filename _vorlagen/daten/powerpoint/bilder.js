module.exports = {
quiz:{
  titel:'Bilder in PowerPoint – Quiz',
  ueberschrift:'Bilder für den Pixelpark',
  intro:'<p>WiKi braucht gute Bilder für die Präsentation. Weißt du, wie man sie einfügt, zuschneidet, freistellt und in die richtige Reihenfolge bringt?</p>',
  mc:[
    {f:'Auf deinem Foto läuft am linken Rand ein Hund durchs Bild. Was ist am schnellsten?', o:['Den linken Rand zuschneiden','Das ganze Bild freistellen','Das Bild in den Hintergrund legen','Das Bild an der Seite schmaler ziehen'], e:'Was am <b>Rand</b> stört, schneidest du einfach weg.'},
    {f:'Du ziehst ein Foto von deinem Freund an der rechten Seite breiter. Was passiert?', o:['Er sieht plötzlich viel breiter aus','Das Foto wird schärfer','Rechts kommt neuer Hintergrund dazu','Das Foto wird zugeschnitten'], e:'An der <b>Seite</b> ändert sich nur die Breite. Das Bild wird verzerrt. Ziehe an der Ecke.'},
    {f:'Was passiert beim Freistellen mit den <b>lila</b> Bereichen?', o:['Sie werden gelöscht','Sie werden behalten','Sie werden unscharf','Sie werden dunkler'], e:'<b>Lila</b> heißt: Das kommt weg. Prüfe deshalb, ob etwas Wichtiges lila ist.'},
    {f:'Ein Ohr der Katze ist beim Freistellen lila geworden. Was klickst du an?', o:['Zu behaltende Bereiche markieren','Zu entfernende Bereiche markieren','Alle Änderungen verwerfen','Zuschneiden'], e:'Das Ohr soll <b>bleiben</b>. Also markierst du es als Bereich zum Behalten.'},
    {f:'Du möchtest nur einen kleinen Teil deines Bildschirms abfotografieren. Welche Tasten drückst du?', o:['Windows + Umschalt + S','Strg + S','Strg + V','Strg + D'], e:'Mit <b>Windows + Umschalt + S</b> ziehst du einen Rahmen auf. Das Foto liegt dann in der Zwischenablage.'},
    {f:'Ein Text ist hinter einem Foto verschwunden. Was machst du?', o:['Das Foto in den Hintergrund legen','Das Foto freistellen','Den Text löschen und neu schreiben','Das Foto schärfer machen'], e:'Alle Elemente liegen wie auf einem <b>Stapel</b>. Das Foto muss nach unten.'},
    {f:'Welches Bild sieht auf einer großen Leinwand am besten aus?', o:['1600 × 900 Pixel','320 × 180 Pixel','480 × 270 Pixel','100 × 100 Pixel'], e:'Mehr Pixel bedeuten mehr <b>Schärfe</b>. Über 900 Pixel ist ein Bild meistens scharf.'}
  ],
  zuordnung:[
    {titel:'Fachwörter', text:'Was bedeutet das Wort? Tippe erst links, dann rechts.', paare:[
      ['Zuschneiden','Ränder eines Bildes entfernen'],
      ['Freistellen','den ganzen Hintergrund entfernen'],
      ['Screenshot','Foto vom Bildschirm'],
      ['Auflösung','Anzahl der Bildpunkte'],
      ['Zwischenablage','Speicher für Kopiertes']
    ]},
    {titel:'Wo klicke ich?', text:'Ordne zu, wo du es findest.', paare:[
      ['Bild vom Computer einfügen','Registerkarte Einfügen'],
      ['Zuschneiden','Registerkarte Bildformat'],
      ['Form mit Bild füllen','Formformat → Fülleffekt'],
      ['Bild aus dem Internet kopieren','Rechtsklick im Browser'],
      ['In den Hintergrund','Rechtsklick auf das Element']
    ]}
  ],
  frei:[
    {typ:'text', titel:'Wo ziehen?', text:'Du willst ein Bild vergrößern, ohne es zu verzerren. An welcher Stelle ziehst du: an der Seite oder an der …?', loesung:['Ecke','an der Ecke','der Ecke','Ecken','an den Ecken','einer Ecke','an einer Ecke'], tipp:'Dort treffen sich zwei Seiten.', e:'An der <b>Ecke</b> ändern sich Breite und Höhe gemeinsam.'},
    {typ:'text', titel:'Einfügen mit Tasten', text:'Du hast ein Bild kopiert. Mit welchen zwei Tasten fügst du es ein?', loesung:['Strg + V','Strg V','Strg+V','Strg und V','Steuerung V','Steuerung + V','Steuerung und V','Ctrl + V','Strg-V'], tipp:'Kopieren geht mit Strg + C. Der Buchstabe liegt gleich daneben.', e:'Einfügen geht mit <b>Strg + V</b>.'},
    {typ:'text', titel:'Fachwort gesucht', text:'WiKi entfernt bei einem Geisterfoto den kompletten Hintergrund. Wie heißt das mit dem Fachwort?', loesung:['Freistellen','freistellen','freigestellt','das Freistellen'], tipp:'Danach steht die Figur ganz „frei“ da.', e:'Das heißt <b>Freistellen</b>.'},
    {typ:'text', titel:'Welche Taste?', text:'Welche Taste hältst du gedrückt, damit aus einer Ellipse ein genauer Kreis wird?', loesung:['Umschalt','Umschalttaste','Umschalt-Taste','Shift','Shift-Taste','Shifttaste','Hochstelltaste','Großschreibtaste'], tipp:'Mit ihr schreibst du auch Großbuchstaben.', e:'Mit der <b>Umschalt-Taste</b> (Shift) bleibt der Kreis genau rund.'},
    {typ:'text', titel:'Stapel', text:'Auf der Folie liegen übereinander: ganz unten ein Haus, darüber ein Baum, ganz oben ein Auto. WiKi legt das Auto in den Hintergrund. Was liegt jetzt ganz oben?', loesung:['Baum','der Baum','ein Baum'], tipp:'Das Auto wandert ganz nach unten.', e:'Reihenfolge jetzt: Auto, Haus, <b>Baum</b>. Der Baum liegt oben.'}
  ]
},
spiel:{
  titel:'WiKi-Snake – Bilder in PowerPoint',
  engine:'snake', modus:'formel',
  ueberschrift:'WiKi-Snake: Schritt für Schritt',
  intro:'<p>WiKi schlängelt sich durch den Pixelpark! Auf dem Spielfeld liegen Arbeitsschritte. <b>Friss immer den Schritt, der als Nächstes kommt</b>, dann baut sich oben die ganze Anleitung auf. Mit jedem richtigen Schritt wird WiKis Schlange länger.</p><p>Fahr nicht gegen den Rand und nicht in deinen eigenen Schwanz!</p>',
  levels:[
    {titel:'Bild vom Computer', tempo:5, ziel:'Das Bild ist auf deinem Computer <b>gespeichert</b>. Füge es auf der Folie ein.', kurz:'Gespeichertes Bild einfügen', schritte:[
      {r:'Einfügen', f:['Entwurf','Übergänge'], t:'Die Registerkarte heißt Einfügen.'},
      {r:'Bilder', f:['Tabelle','Textfeld'], t:'Du möchtest ein Bild einfügen, also klickst du auf Bilder.'},
      {r:'Dieses Gerät', f:['Onlinebilder','Archivbilder'], t:'Das Bild ist auf deinem Computer, also auf diesem Gerät.'},
      {r:'Bild auswählen', f:['Bild löschen','F5 drücken'], t:'Jetzt zeigst du PowerPoint, welches Bild du möchtest.'},
      {r:'Bestätigen', f:['Abbrechen','Entf drücken'], t:'Mit einem Klick auf Einfügen bestätigst du deine Wahl.'}
    ]},
    {titel:'Bild aus dem Internet', tempo:5.5, ziel:'Du hast im Internet ein Bild gefunden. Hol es auf deine Folie und mach es <b>größer</b>.', kurz:'Bild aus dem Internet holen', schritte:[
      {r:'Bild groß anklicken', f:['Seite schließen','Strg + D'], t:'Erst groß anzeigen, sonst kopierst du nur das kleine Vorschaubild.'},
      {r:'Rechtsklick', f:['Linksklick','F5 drücken'], t:'Mit Rechtsklick öffnet sich das Menü.'},
      {r:'Bild kopieren', f:['Neu laden','Zuschneiden'], t:'Kopieren legt das Bild in die Zwischenablage.'},
      {r:'Strg + V', f:['Strg + S','Strg + D'], t:'Strg + V fügt das Bild auf der Folie ein.'},
      {r:'An der Ecke ziehen', f:['An der Seite ziehen','Freistellen'], t:'Nur an der Ecke bleibt das Bild unverzerrt.'}
    ]},
    {titel:'Zuschneiden', tempo:6, ziel:'Am Rand des Fotos steht eine <b>Mülltonne</b>. Schneide sie weg.', kurz:'Rand wegschneiden', schritte:[
      {r:'Doppelklick', f:['Entf drücken','Strg + D'], t:'Mit einem Doppelklick auf das Bild öffnet sich Bildformat.'},
      {r:'Zuschneiden', f:['Freistellen','Farbe'], t:'Es stört nur etwas am Rand. Dafür gibt es Zuschneiden.'},
      {r:'Balken schieben', f:['Bild drehen','Bild kopieren'], t:'Die schwarzen Balken bestimmen, was übrig bleibt.'},
      {r:'Grau prüfen', f:['Lila prüfen','Text prüfen'], t:'Beim Zuschneiden ist grau, was wegkommt. Lila gibt es beim Freistellen.'},
      {r:'Fertig klicken', f:['Alles löschen','F5 drücken'], t:'Mit einem zweiten Klick auf Zuschneiden bist du fertig.'}
    ]},
    {titel:'Freistellen', tempo:6.5, ziel:'Vom Foto soll nur der <b>Geist</b> übrig bleiben. Danach soll er <b>hinter</b> der Villa stehen.', kurz:'Geist freistellen und nach hinten legen', schritte:[
      {r:'Doppelklick', f:['Strg + D','Entf drücken'], t:'Zuerst das Bild mit Doppelklick auswählen.'},
      {r:'Freistellen', f:['Zuschneiden','Fülleffekt'], t:'Der ganze Hintergrund soll weg, also Freistellen.'},
      {r:'Lila prüfen', f:['Grau prüfen','Titel prüfen'], t:'Alles Lilafarbene wird gelöscht. Ist etwas vom Geist dabei?'},
      {r:'Bereiche markieren', f:['Folie duplizieren','Bild drehen'], t:'Mit den Stiften verbesserst du, was bleibt und was wegkommt.'},
      {r:'Beibehalten', f:['Verwerfen','Abbrechen'], t:'Änderungen beibehalten speichert dein Ergebnis.'},
      {r:'In den Hintergrund', f:['In den Vordergrund','Neue Folie'], t:'Der Geist soll hinter der Villa sein, also nach hinten.'}
    ]}
  ]
}
};
