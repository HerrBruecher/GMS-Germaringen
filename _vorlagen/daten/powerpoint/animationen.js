module.exports={
quiz:{titel:'Animationen – Quiz',ueberschrift:'Volle Fahrt mit dem Pixel-Blitz',intro:'<p>WiKi lässt die Achterbahn über die Folie sausen. Kennst du die vier Animationsarten und weißt, wann sie starten?</p>',
 mc:[
  {f:'Dein Titel soll am Anfang unsichtbar sein und erst später auftauchen. Welche Animationsart nimmst du?',o:['Eingang','Ausgang','Hervorhebung','Animationspfad'],e:'Der <b>Eingang</b> (grüner Stern) lässt ein Element erscheinen.'},
  {f:'Ein Wort ist schon zu sehen und soll kurz größer werden. Welche Art passt?',o:['Hervorhebung','Eingang','Ausgang','Animationspfad'],e:'Die <b>Hervorhebung</b> (gelber Stern) betont etwas, das schon da ist.'},
  {f:'Im Menü „Animationen“ ist alles grau. Woran liegt es?',o:['Kein Element ist ausgewählt','PowerPoint ist abgestürzt','Die Folie ist zu voll','Die Datei ist nicht gespeichert'],e:'Klicke zuerst das <b>Element</b> an, das sich bewegen soll.'},
  {f:'Du gibst einem Bild eine zweite Animation, und die erste ist plötzlich weg. Was war der Fehler?',o:['Du hast nicht „Animation hinzufügen“ benutzt','Du hast das Bild verschoben','Ein Bild darf nur eine Animation haben','Du hast zu schnell geklickt'],e:'Im normalen Menü wird die Animation <b>ersetzt</b>. Für weitere brauchst du „Animation hinzufügen“.'},
  {f:'Eine Rakete soll quer über die Folie fliegen. Was nimmst du?',o:['Einen Animationspfad','Eine Hervorhebung','Einen Eingang','Eine Aufzählung'],e:'Auf dem <b>Animationspfad</b> fährt das Element eine Linie entlang.'},
  {f:'Die Rakete ist viel zu langsam. Was änderst du?',o:['Dauer verkürzen','Dauer verlängern','Verzögerung erhöhen','Reihenfolge ändern'],e:'<b>Kurze Dauer</b> = schnelle Bewegung.'},
  {f:'Wo siehst du alle Animationen der Folie in der richtigen Reihenfolge?',o:['Im Animationsbereich','In der Folienübersicht','Im Menü Datei','In der Titelzeile'],e:'Der <b>Animationsbereich</b> zeigt die Liste rechts neben der Folie.'}],
 zuordnung:[
  {titel:'Sterne',text:'Was macht das Element?',paare:[['grüner Stern','es kommt'],['gelber Stern','es fällt auf'],['roter Stern','es geht'],['Linie','es fährt einen Weg'],['Zahl 1 am Element','startet beim ersten Klick']]},
  {titel:'Start und Zeit',text:'Welche Erklärung passt?',paare:[['Beim Klicken','wartet auf dich'],['Mit Vorheriger','läuft gleichzeitig'],['Nach Vorheriger','beginnt von selbst danach'],['Dauer','wie lange die Bewegung läuft'],['Verzögerung','Wartezeit vor dem Start']]}],
 frei:[
  {typ:'text',titel:'Registerkarte',text:'Wie heißt die Registerkarte, auf der du Bewegungen für Elemente findest?',loesung:['Animationen','Animation'],tipp:'Sie steht nach „Übergänge“.',e:'Die Registerkarte heißt <b>Animationen</b>.'},
  {typ:'text',titel:'Klicks zählen',text:'Auf einer Folie sind drei Animationen: Die erste startet „Beim Klicken“, die anderen beiden „Nach Vorheriger“. Wie oft musst du klicken?',loesung:['1','einmal','ein Mal','einen','1 mal','1x'],tipp:'Nach Vorheriger braucht keinen eigenen Klick.',e:'Nur <b>1</b> Klick, der Rest läuft von selbst.'},
  {typ:'text',titel:'Zeit berechnen',text:'Animation 1 dauert 2 Sekunden. Animation 2 startet nach Vorheriger und dauert 3 Sekunden. Wie viele Sekunden vergehen insgesamt?',loesung:['5','fünf','5 Sekunden','5s','5 s'],tipp:'Sie laufen nacheinander.',e:'2 + 3 = <b>5</b> Sekunden.'},
  {typ:'text',titel:'Zeit vergleichen',text:'Jetzt startet Animation 2 (3 Sekunden) „Mit Vorheriger“ zusammen mit Animation 1 (2 Sekunden). Wie viele Sekunden vergehen insgesamt?',loesung:['3','drei','3 Sekunden','3s','3 s'],tipp:'Beide laufen gleichzeitig. Die längere entscheidet.',e:'Gleichzeitig: Nach <b>3</b> Sekunden sind beide fertig.'},
  {typ:'text',titel:'Farbe',text:'Welche Farbe haben die Sterne der Ausgangsanimationen?',loesung:['rot','Rote','rote Farbe'],tipp:'Wie eine Ampel, wenn Schluss ist.',e:'Ausgang ist <b>rot</b>.'}]},
spiel:{titel:'WiKi Jump – Animationen',engine:'jump',modus:'formel',fehlerTexte:['KLICK?','CHAOS','STOPP','ZU VIEL'],ueberschrift:'WiKi Jump: Abläufe bauen',
 intro:'<p>WiKi springt durch den Pixelpark. <b>Spring immer gegen den Schritt, der als Nächstes kommt</b>, dann entsteht oben der ganze Ablauf.</p>',
 levels:[
  {titel:'Animation hinzufügen',tempo:200,hindernisse:1,ziel:'Der Wagen soll auf die Folie <b>einfliegen</b>. Was machst du der Reihe nach?',kurz:'Wagen einfliegen lassen',schritte:[
   {r:'Wagen anklicken',f:['F5 drücken','Neue Folie'],t:'Ohne ausgewähltes Element ist alles grau.'},
   {r:'Animationen',f:['Entwurf','Einfügen'],t:'Die Registerkarte heißt Animationen.'},
   {r:'Einfliegen',f:['Verschwinden','Schwanken'],t:'Einfliegen ist eine Eingangsanimation.'},
   {r:'F5 zum Testen',f:['Strg + D','Entf'],t:'Mit F5 siehst du das Ergebnis.'}]},
  {titel:'Zweite Animation',tempo:215,hindernisse:2,ziel:'Der Wagen fliegt schon ein. Danach soll er <b>von selbst</b> schwanken.',kurz:'Danach von selbst schwanken',schritte:[
   {r:'Wagen anklicken',f:['Titel anklicken','Neue Folie'],t:'Es geht um den Wagen.'},
   {r:'Anim. hinzufügen',f:['Anim. ersetzen','Entwurf'],t:'Nur so bleibt die erste Animation erhalten.'},
   {r:'Schwanken',f:['Einfliegen','Verblassen'],t:'Schwanken ist eine Hervorhebung.'},
   {r:'Nach Vorheriger',f:['Beim Klicken','Mit Vorheriger'],t:'Danach und ohne Klick: Nach Vorheriger.'}]},
  {titel:'Buh!',tempo:230,hindernisse:2,ziel:'Ein Geist erscheint beim Klicken, <b>gleichzeitig</b> das Wort „Buh!“.',kurz:'Geist und „Buh!“ gleichzeitig',schritte:[
   {r:'Geist: Eingang',f:['Geist: Ausgang','Geist: Pfad'],t:'Er soll erscheinen, also Eingang.'},
   {r:'Beim Klicken',f:['Nach Vorheriger','Verzögerung 9'],t:'Der Geist wartet auf deinen Klick.'},
   {r:'Buh: Eingang',f:['Buh: Ausgang','Buh: löschen'],t:'Auch das Wort soll erscheinen.'},
   {r:'Mit Vorheriger',f:['Beim Klicken','Nach Vorheriger'],t:'Gleichzeitig heißt: Mit Vorheriger.'}]},
  {titel:'Die ganze Fahrt',tempo:245,hindernisse:3,ziel:'Der Wagen soll <b>kommen, auffallen, fahren und verschwinden</b>.',kurz:'Kommen, auffallen, fahren, gehen',schritte:[
   {r:'Eingang',f:['Ausgang','Übergang'],t:'Zuerst muss der Wagen kommen (grün).'},
   {r:'Hervorhebung',f:['Eingang','Ausgang'],t:'Dann fällt er auf (gelb).'},
   {r:'Animationspfad',f:['Aufzählung','Eingang'],t:'Auf dem Pfad fährt er los.'},
   {r:'Ausgang',f:['Eingang','Hervorhebung'],t:'Am Schluss verschwindet er (rot).'}]}]}};
