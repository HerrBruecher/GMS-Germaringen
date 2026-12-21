module.exports={
quiz:{titel:'Morphen – Quiz',ueberschrift:'Die Zauberfolie',intro:'<p>Mit dem Übergang Morphen fahren, wachsen und verwandeln sich Dinge wie im Film. Weißt du, wie der Trick funktioniert?</p>',
 mc:[
  {f:'Was ist Morphen?',o:['Ein Übergang zwischen zwei Folien','Eine Schriftart','Eine Ausgangsanimation','Ein Bildformat'],e:'Morphen findest du bei den <b>Übergängen</b>.'},
  {f:'Was macht PowerPoint beim Morphen?',o:['Es vergleicht zwei Folien und bewegt die Unterschiede','Es löscht die erste Folie','Es malt neue Bilder dazu','Es liest den Text vor'],e:'Verglichen werden <b>Position, Größe und Farbe</b> der Elemente.'},
  {f:'Warum verdoppelst du die Folie, statt eine leere zu nehmen?',o:['Damit auf beiden Folien dieselben Elemente liegen','Damit die Datei größer wird','Weil leere Folien verboten sind','Damit das Design wechselt'],e:'Nur wenn das Element auf <b>beiden</b> Folien liegt, kann es sich bewegen.'},
  {f:'Ein Auto fährt von Folie 1 zu Folie 2. Auf welcher Folie stellst du Morphen ein?',o:['Auf Folie 2','Auf Folie 1','Auf beiden muss es sein','Auf dem Folienmaster'],e:'Immer auf der Folie, auf der die Bewegung <b>ankommt</b>.'},
  {f:'Ein Kreis soll zu einem Stern werden, aber PowerPoint blendet nur um. Was fehlt?',o:['Beide Formen brauchen denselben Namen mit !!','Beide Formen brauchen dieselbe Farbe','Der Stern muss kleiner sein','Der Kreis muss gelöscht werden'],e:'Zum Beispiel heißen beide <b>!!Form</b>.'},
  {f:'Wo gibst du einem Element einen Namen?',o:['Im Auswahlbereich','Im Animationsbereich','In der Folienübersicht','Unter Datei → Drucken'],e:'<b>Formformat → Auswahlbereich</b>, dann Doppelklick auf den Namen.'},
  {f:'Dein Bild springt einfach auf den neuen Platz, statt zu gleiten. Was prüfst du zuerst?',o:['Ob Morphen auf der zweiten Folie eingestellt ist','Ob der Ton an ist','Ob die Schrift groß genug ist','Ob die Datei gedruckt wurde'],e:'Ohne den Übergang Morphen wechselt nur die Folie.'}],
 zuordnung:[
  {titel:'Was ändert sich?',text:'Was siehst du beim Morphen?',paare:[['andere Position','es fährt'],['größer gezogen','es wächst'],['neue Farbe','es färbt sich um'],['gedreht','es dreht sich'],['gar nichts geändert','es bleibt stehen']]},
  {titel:'Wo finde ich das?',text:'Welcher Weg passt?',paare:[['Folie verdoppeln','Strg + D'],['Morphen','Übergänge'],['Element benennen','Auswahlbereich'],['Name beginnt mit','!!'],['Ergebnis ansehen','F5']]}],
 frei:[
  {typ:'text',titel:'Registerkarte',text:'Auf welcher Registerkarte findest du Morphen?',loesung:['Übergänge','Übergang'],tipp:'Nicht bei den Animationen!',e:'<b>Übergänge</b> → Morphen.'},
  {typ:'text',titel:'Zeichen gesucht',text:'Mit welchen zwei Zeichen beginnt der Name, wenn sich zwei verschiedene Elemente ineinander verwandeln sollen?',loesung:['!!','! !','zwei Ausrufezeichen','Ausrufezeichen'],tipp:'Es sind zweimal dieselben Zeichen.',e:'Zwei Ausrufezeichen: <b>!!</b>'},
  {typ:'text',titel:'Folien zählen',text:'Ein Ballon soll zuerst nach oben und dann nach rechts gleiten. Wie viele Folien brauchst du mindestens?',loesung:['3','drei','3 Folien'],tipp:'Start, oben, rechts.',e:'<b>3</b> Folien: Start, oben, rechts.'},
  {typ:'text',titel:'Übergänge zählen',text:'Bei diesen drei Folien: Auf wie vielen Folien stellst du Morphen ein?',loesung:['2','zwei','2 Folien','auf 2'],tipp:'Auf jeder Folie, auf der eine Bewegung ankommt.',e:'Auf <b>2</b> Folien, nämlich auf Folie 2 und 3.'},
  {typ:'text',titel:'Name vergeben',text:'Auf Folie 1 heißt der Kreis !!Rad. Wie muss das Bild auf Folie 2 heißen, damit es sich verwandelt?',loesung:['!!Rad','!! Rad'],tipp:'Genau gleich schreiben!',e:'Auch <b>!!Rad</b>.'}]},
spiel:{titel:'Flappy WiKi – Morphen',engine:'flappy',modus:'frage',halt:3,ueberschrift:'Flappy WiKi: Morphen',
 intro:'<p>WiKi hat Flügel bekommen! Bei jeder neuen Frage hält das Spiel an. <b>Lies in Ruhe und flieg dann durch die Lücke mit der richtigen Antwort.</b></p>',
 levels:[
  {titel:'Was ist Morphen?',tempo:105,ziel:'Die Grundidee.',schritte:[
   {frage:'Morphen ist …',r:'ein Übergang',f:['eine Schriftart','ein Ordner'],t:'Es liegt bei den Übergängen.'},
   {frage:'Wie viele Folien brauchst du mindestens?',r:'zwei',f:['eine','fünf'],t:'Eine Start- und eine Zielfolie.'},
   {frage:'Morphen vergleicht zum Beispiel die …',r:'Position',f:['Uhrzeit','Lautstärke'],t:'Position, Größe und Farbe.'},
   {frage:'Das Bild ist auf Folie 2 größer. Es …',r:'wächst',f:['verschwindet','fällt um'],t:'PowerPoint zeigt den Weg dazwischen.'},
   {frage:'Wo findest du Morphen?',r:'Übergänge',f:['Einfügen','Datei'],t:'Registerkarte Übergänge.'}]},
  {titel:'So geht es',tempo:110,ziel:'Die Schritte zum ersten Morphen.',schritte:[
   {frage:'Erster Schritt?',r:'Folie verdoppeln',f:['leere Folie','neue Datei'],t:'So liegen auf beiden dieselben Elemente.'},
   {frage:'Tasten zum Verdoppeln?',r:'Strg + D',f:['Strg + P','Strg + S'],t:'D wie duplizieren.'},
   {frage:'Wo verschiebst du das Element?',r:'auf der Kopie',f:['auf dem Original','im Menü'],t:'Das Original bleibt der Start.'},
   {frage:'Morphen einstellen auf …',r:'der Zielfolie',f:['der Startfolie','beiden'],t:'Dort kommt die Bewegung an.'},
   {frage:'Zum Ansehen drückst du …',r:'F5',f:['Entf','Esc'],t:'F5 startet die Präsentation.'}]},
  {titel:'Verwandeln',tempo:115,ziel:'Aus einem Element wird ein anderes.',schritte:[
   {frage:'Beide Elemente brauchen …',r:'gleichen Namen',f:['gleiche Farbe','gleiche Größe'],t:'Am Namen erkennt PowerPoint das Paar.'},
   {frage:'So beginnt der Name:',r:'!!',f:['??','##'],t:'Zwei Ausrufezeichen.'},
   {frage:'Wo änderst du den Namen?',r:'Auswahlbereich',f:['Absatz','Datei'],t:'Formformat → Auswahlbereich.'},
   {frage:'Folie 1: !!Rad. Folie 2?',r:'!!Rad',f:['!!Kreis','!!Foto'],t:'Der Name muss genau gleich sein.'},
   {frage:'Kreis → Foto mit !!Rad: Was passiert?',r:'Verwandlung',f:['Fehler','gar nichts'],t:'Der Kreis wird zum Foto.'}]},
  {titel:'Profi-Fragen',tempo:120,ziel:'Fehler finden und Ideen planen.',schritte:[
   {frage:'Nichts gleitet, es springt nur. Es fehlt …',r:'der Übergang',f:['ein Bild','der Ton'],t:'Prüfe Übergänge → Morphen.'},
   {frage:'Drei Stationen. Wie viele Folien?',r:'drei',f:['eine','zwei'],t:'Je Station eine Folie.'},
   {frage:'Drei Folien. Wie oft Morphen?',r:'zweimal',f:['dreimal','gar nicht'],t:'Auf Folie 2 und 3.'},
   {frage:'Kino-Titel: Die Schrift steigt auf …',r:'hinter dem Bild',f:['auf der Rückseite','im Internet'],t:'Das freigestellte Bild liegt vorne.'},
   {frage:'Bewegung auf nur einer Folie? Dann …',r:'Animation',f:['Morphen','Löschen'],t:'Morphen braucht zwei Folien.'}]}]}};
