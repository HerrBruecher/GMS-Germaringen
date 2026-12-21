module.exports={
quiz:{titel:'Kioskpräsentation – Quiz',ueberschrift:'Der Bildschirm am Eingang',intro:'<p>Am Parkeingang läuft eine Präsentation ganz ohne Mensch. Weißt du, wie man sie einstellt?</p>',
 mc:[
  {f:'Was ist eine Kioskpräsentation?',o:['Sie läuft von selbst und beginnt immer wieder von vorne','Sie wird auf Papier gedruckt','Sie hat nur eine einzige Folie','Man muss nach jeder Folie klicken'],e:'Niemand steht daneben und klickt. Sie läuft in <b>Endlosschleife</b>.'},
  {f:'Welcher Start passt für Animationen in einer Kioskpräsentation?',o:['Nach Vorheriger','Beim Klicken','Nur mit Tastatur','Gar keiner'],e:'„Beim Klicken“ würde ewig warten. Erlaubt sind <b>Mit</b> und <b>Nach Vorheriger</b>.'},
  {f:'Im Animationsbereich steht vor einer Animation eine Zahl. Was bedeutet das?',o:['Sie wartet auf einen Klick','Sie dauert so viele Sekunden','Sie ist besonders wichtig','Sie ist gelöscht'],e:'Die Zahl zählt die <b>Klicks</b>. Für den Kiosk muss sie weg.'},
  {f:'Wie wechselt die Folie von selbst?',o:['Übergänge: Bei „Nach“ eine Zeit eintragen','Entwurf: Ein Design wählen','Einfügen: Eine Form zeichnen','Start: Neue Folie'],e:'Bei <b>Nach</b> stehen Minuten und Sekunden, zum Beispiel 00:08,00.'},
  {f:'Woran merkst du, wie lange eine Folie stehen bleiben muss?',o:['Du liest sie zweimal langsam und schaust auf die Uhr','Du nimmst immer 1 Sekunde','Du rätst','Du zählst die Bilder'],e:'So schaffen es auch Leute, die langsam lesen.'},
  {f:'Du hast die Zeit auf Folie 1 eingestellt. Wie bekommen alle Folien dieselbe Zeit?',o:['Auf „Auf alle anwenden“ klicken','Die Datei speichern','Jede Folie löschen','F5 drücken'],e:'<b>Auf alle anwenden</b> kopiert den Übergang mit Zeit auf alle Folien.'},
  {f:'Die Kioskpräsentation läuft. Wie beendest du sie?',o:['Mit Esc','Mit Enter','Mit der linken Maustaste','Gar nicht'],e:'Nur die Taste <b>Esc</b> beendet sie.'}],
 zuordnung:[
  {titel:'Wo stelle ich das ein?',text:'Welche Registerkarte oder welcher Bereich passt?',paare:[['Zeit pro Folie','Übergänge'],['Animation ohne Klick','Animationsbereich'],['Ansicht an einem Kiosk','Bildschirmpräsentation'],['beenden','Esc'],['Zeit für alle Folien','Auf alle anwenden']]},
  {titel:'Wie lange?',text:'Welche Zeit passt zur Folie?',paare:[['ein Bild mit Titel','etwa 5 Sekunden'],['vier Stichpunkte','etwa 8 Sekunden'],['sehr viel Text','etwa 15 Sekunden'],['00:12,00','12 Sekunden'],['01:00,00','eine Minute']]}],
 frei:[
  {typ:'text',titel:'Rechnen',text:'6 Folien stehen jeweils 10 Sekunden. Wie viele Sekunden dauert ein Durchlauf?',loesung:['60','60 Sekunden','eine Minute','1 Minute','60 s'],tipp:'6 mal 10.',e:'6 · 10 = <b>60</b> Sekunden, also eine Minute.'},
  {typ:'text',titel:'Rechnen für Profis',text:'Drei Folien stehen 5 Sekunden, zwei Folien 15 Sekunden. Wie viele Sekunden dauert ein Durchlauf?',loesung:['45','45 Sekunden','45 s'],tipp:'3 · 5 und 2 · 15 zusammenzählen.',e:'15 + 30 = <b>45</b> Sekunden.'},
  {typ:'text',titel:'Fehler finden',text:'Die Präsentation bleibt immer bei Folie 3 stehen. Was fehlt auf Folie 3? (ein Wort)',loesung:['Zeit','die Zeit','eine Zeit','Zeitangabe','Sekunden'],tipp:'Schau bei Übergänge → Nach.',e:'Bei „Nach“ fehlt die <b>Zeit</b>.'},
  {typ:'text',titel:'Taste',text:'Mit welcher Taste beendest du die Kioskpräsentation?',loesung:['Esc','Escape','Esc-Taste'],tipp:'Links oben auf der Tastatur.',e:'<b>Esc</b>.'},
  {typ:'text',titel:'Häkchen',text:'Bei welchem Punkt im Bereich „Nächste Folie“ nimmst du den Haken weg?',loesung:['Bei Mausklick','Mausklick','bei Klick'],tipp:'Im Kiosk klickt niemand.',e:'<b>Bei Mausklick</b>.'}]},
spiel:{titel:'WiKi-Catcher – Kiosk',engine:'catcher',modus:'frage',fehlerTexte:['KLICK!','WARTE','STOPP'],ueberschrift:'WiKi-Catcher: Kioskpräsentation',
 intro:'<p>Richte den Bildschirm am Parkeingang ein! <b>Fang die richtige Einstellung</b> und weich den roten Klicks aus. Im Kiosk klickt nämlich niemand.</p>',
 levels:[
  {titel:'Was ist ein Kiosk?',tempo:150,gefahr:4.4,ziel:'Die Grundidee.',schritte:[
   {frage:'Wer klickt weiter?',r:'niemand',f:['WiKi','Publikum'],t:'Sie läuft von selbst.'},
   {frage:'Was passiert nach der letzten Folie?',r:'von vorne',f:['Ende','Pause'],t:'Endlosschleife.'},
   {frage:'Wo passt eine Kioskpräsentation?',r:'Eingang',f:['Referat','Test'],t:'Zum Beispiel am Tag der offenen Tür.'},
   {frage:'Womit beendest du sie?',r:'Esc',f:['Enter','Klick'],t:'Nur Esc beendet sie.'}]},
  {titel:'Animationen',tempo:165,gefahr:4,ziel:'Alles muss von selbst starten.',schritte:[
   {frage:'Diese Startart ist verboten:',r:'Beim Klicken',f:['Mit Vorh.','Nach Vorh.'],t:'Sie wartet auf einen Klick.'},
   {frage:'Nacheinander, aber ohne Klick:',r:'Nach Vorh.',f:['Beim Klicken','F5'],t:'Nach Vorheriger.'},
   {frage:'Gleichzeitig, ohne Klick:',r:'Mit Vorh.',f:['Beim Klicken','Esc'],t:'Mit Vorheriger.'},
   {frage:'Vor der Animation steht eine 1. Das heißt …',r:'wartet',f:['1 Sekunde','fertig'],t:'Sie wartet auf Klick 1.'}]},
  {titel:'Zeiten',tempo:180,gefahr:3.6,ziel:'Wie lange bleibt die Folie stehen?',schritte:[
   {frage:'Registerkarte für die Zeit?',r:'Übergänge',f:['Start','Entwurf'],t:'Übergänge → Nach.'},
   {frage:'Haken weg bei …',r:'Mausklick',f:['Nach','Dauer'],t:'Bei Mausklick ausschalten.'},
   {frage:'Acht Sekunden schreibt man …',r:'00:08,00',f:['08:00,00','80:00,00'],t:'Minuten : Sekunden , Hundertstel.'},
   {frage:'Viel Text auf der Folie?',r:'15 s',f:['2 s','1 s'],t:'Viel Text braucht mehr Zeit.'},
   {frage:'Zeit für alle Folien?',r:'Auf alle',f:['Löschen','Drucken'],t:'„Auf alle anwenden“.'}]},
  {titel:'Endlos',tempo:195,gefahr:3.2,ziel:'Die letzte Einstellung und Fehlersuche.',schritte:[
   {frage:'Welche Ansicht wählst du?',r:'Kiosk',f:['Redner','Fenster'],t:'„Ansicht an einem Kiosk“.'},
   {frage:'Bleibt bei Folie 2 stehen. Es fehlt …',r:'die Zeit',f:['ein Bild','der Titel'],t:'Bei „Nach“ steht keine Zeit.'},
   {frage:'5 Folien zu je 8 s dauern …',r:'40 s',f:['13 s','85 s'],t:'5 · 8 = 40.'},
   {frage:'Übergänge sind auf allen Folien …',r:'gleich',f:['verschieden','aus'],t:'Das wirkt ruhig.'}]}]}};
