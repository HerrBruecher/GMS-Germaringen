module.exports={
quiz:{titel:'Gestaltungsregeln – Quiz',ueberschrift:'Rette die Folien!',intro:'<p>Im Pixelpark sind einige Folien völlig missglückt. Kennst du die Regeln für Text, Farben und Bilder?</p>',
 mc:[
  {f:'Warum schreibst du auf Folien Stichpunkte statt ganzer Sätze?',o:['Damit alle dir zuhören, statt zu lesen','Damit die Datei kleiner wird','Weil PowerPoint keine Sätze erlaubt','Damit du nichts mehr sagen musst'],e:'Wer liest, hört nicht zu. Die Einzelheiten <b>erzählst</b> du selbst.'},
  {f:'Welche Schriftgröße passt für Stichpunkte auf der Folie?',o:['24 Punkt','9 Punkt','12 Punkt','14 Punkt'],e:'Es müssen <b>mindestens 20 Punkt</b> sein, damit man es auch hinten lesen kann.'},
  {f:'Auf deiner Folie stehen 14 Stichpunkte. Was machst du?',o:['Auf zwei Folien verteilen','Die Schrift auf 10 Punkt verkleinern','Alles in einem Satz schreiben','Den Hintergrund heller machen'],e:'Etwa <b>vier bis acht</b> Stichpunkte sind gut. Der Rest kommt auf eine weitere Folie.'},
  {f:'Welche Farben passen am besten zu einem Vortrag über den Regenwald?',o:['Dunkelgrün, Hellgrün und Weiß','Neongelb, Pink und Türkis','Grau, Rosa und Lila','Für jede Folie andere Farben'],e:'Höchstens drei Hauptfarben, die zum <b>Thema</b> passen.'},
  {f:'Was bedeutet starker Kontrast?',o:['Schrift und Hintergrund unterscheiden sich deutlich','Alle Farben sind sehr ähnlich','Die Schrift ist besonders groß','Es gibt sehr viele Bilder'],e:'<b>Kontrast</b> ist der Unterschied zwischen hell und dunkel.'},
  {f:'Du hältst einen Vortrag über Vulkane. Welches Bild gehört auf die Folie?',o:['Ein Foto von einem Vulkanausbruch','Ein tanzender Smiley','Dein Hund im Garten','Ein Foto von deinem Fahrrad'],e:'Bilder müssen zum <b>Inhalt</b> passen. Alles andere lenkt ab.'},
  {f:'Wann dürfen es mehr als drei Bilder auf einer Folie sein?',o:['Bei einer Bildergalerie','Bei jeder Titelfolie','Wenn du wenig Zeit hast','Wenn die Bilder klein sind'],e:'Eine <b>Bildergalerie</b> ist die Ausnahme.'}],
 zuordnung:[
  {titel:'Regeln und Zahlen',text:'Welche Zahl gehört zur Regel?',paare:[['Schriftgröße','mindestens 20 Punkt'],['Stichpunkte pro Folie','4 bis 8'],['Hauptfarben','höchstens 3'],['Farben insgesamt pro Folie','höchstens 5'],['Bilder pro Folie','1 bis 3']]},
  {titel:'Fehler reparieren',text:'Wie verbesserst du den Fehler?',paare:[['Text ist zu klein','Schrift vergrößern'],['Ganzer Absatz auf der Folie','Stichpunkte schreiben'],['Schwarze Schrift auf Dunkelblau','helle Schrift nehmen'],['Neonpinker Hintergrund','ruhige Farbe wählen'],['Zehn Bilder auf einer Folie','bis auf eines löschen']]}],
 frei:[
  {typ:'text',titel:'Fachwort gesucht',text:'Kurze Wörter statt ganzer Sätze heißen …',loesung:['Stichpunkte','Stichworte','Stichwörter','Stichpunkt'],tipp:'Beginnt mit „Stich…“.',e:'Auf Folien stehen <b>Stichpunkte</b>.'},
  {typ:'text',titel:'Zahl gesucht',text:'Wie viele Hauptfarben darf dein Farbthema höchstens haben?',loesung:['3','drei'],tipp:'Im Pixelpark sind es Dunkelblau, Orange und Weiß.',e:'Höchstens <b>3</b> Hauptfarben.'},
  {typ:'text',titel:'Wo einstellen?',text:'Auf welcher Registerkarte änderst du Schriftart und Schriftgröße?',loesung:['Start'],tipp:'Es ist die erste nach „Datei“.',e:'Unter <b>Start</b>, Bereich Schriftart.'},
  {typ:'text',titel:'Rechnen',text:'Du hast 18 Stichpunkte. Auf jede Folie sollen höchstens 6. Wie viele Folien brauchst du?',loesung:['3','drei'],tipp:'18 geteilt durch 6.',e:'18 : 6 = <b>3</b> Folien.'},
  {typ:'text',titel:'Welche Farbe?',text:'Der Hintergrund ist dunkelblau. Soll die Schrift hell oder dunkel sein?',loesung:['hell','helle','hell sein','helle Schrift'],tipp:'Denk an den Kontrast.',e:'<b>Hell</b>, sonst kann man sie nicht lesen.'}]},
spiel:{titel:'WiKi-Asteroids – Gestaltungsregeln',engine:'asteroids',modus:'frage',ueberschrift:'WiKi-Asteroids: Gestaltungsregeln',
 intro:'<p>Schlechte Folien fliegen durchs All! <b>Triff den Asteroiden mit der richtigen Antwort</b> auf die Frage über dem Spielfeld.</p>',
 levels:[
  {titel:'Text',tempo:95,ziel:'Regeln für Text auf Folien.',schritte:[
   {frage:'Was schreibst du auf die Folie?',r:'Stichpunkte',f:['ganze Sätze','einen Aufsatz'],t:'Den Rest erzählst du selbst.'},
   {frage:'Schrift mindestens …',r:'20 Punkt',f:['8 Punkt','12 Punkt'],t:'Kleiner kann man hinten nicht lesen.'},
   {frage:'Wie viele Stichpunkte pro Folie?',r:'4 bis 8',f:['15 bis 20','keine'],t:'Vier bis acht Stichpunkte sind gut.'},
   {frage:'Schriftart auf allen Folien?',r:'gleich',f:['jedes Mal neu','bunt gemischt'],t:'Einheitlich wirkt ordentlich.'},
   {frage:'Zu viele Stichpunkte. Was tun?',r:'neue Folie',f:['kleinere Schrift','schneller reden'],t:'Verteile sie auf zwei Folien.'}]},
  {titel:'Farben',tempo:105,ziel:'Das richtige Farbthema wählen.',schritte:[
   {frage:'Höchstens wie viele Hauptfarben?',r:'3',f:['7','10'],t:'Drei Hauptfarben reichen.'},
   {frage:'Welche Farben lässt du weg?',r:'Neonfarben',f:['Weiß','Dunkelblau'],t:'Neon ist zu grell.'},
   {frage:'Farben passen am besten zum …',r:'Thema',f:['Wetter','Drucker'],t:'Zum Beispiel Blau bei Wasser.'},
   {frage:'Höchstens wie viele Farben insgesamt?',r:'5',f:['12','20'],t:'Auch die Farben in den Bildern zählen mit.'},
   {frage:'Was passt zum Thema Meer?',r:'Blautöne',f:['Neongelb','Knallrot'],t:'Die Farbe soll an das Thema erinnern.'}]},
  {titel:'Kontrast',tempo:112,ziel:'Kann man das lesen?',schritte:[
   {frage:'Kontrast ist der Unterschied von …',r:'hell und dunkel',f:['groß und klein','alt und neu'],t:'Hell gegen dunkel.'},
   {frage:'Schrift auf schwarzem Hintergrund?',r:'Weiß',f:['Dunkelblau','Dunkelgrau'],t:'Auf dunkel gehört hell.'},
   {frage:'Schrift auf weißem Hintergrund?',r:'Schwarz',f:['Hellgelb','Hellgrau'],t:'Auf hell gehört dunkel.'},
   {frage:'Gelb auf Weiß: Wie ist der Kontrast?',r:'zu schwach',f:['perfekt','zu stark'],t:'Beide Farben sind hell.'},
   {frage:'Gut lesbar ist …',r:'Weiß auf Blau',f:['Grau auf Grau','Rot auf Pink'],t:'Ein großer Unterschied hilft beim Lesen.'}]},
  {titel:'Bilder',tempo:118,ziel:'Welche und wie viele Bilder?',schritte:[
   {frage:'Wie viele Bilder pro Folie?',r:'1 bis 3',f:['8 bis 10','mindestens 6'],t:'Zu viele Bilder verwirren.'},
   {frage:'Was zählt auch als Bild?',r:'Cliparts',f:['die Überschrift','die Foliennummer'],t:'Kleine Zeichnungen und Formen zählen dazu.'},
   {frage:'Bilder müssen passen zum …',r:'Inhalt',f:['Lieblingstier','Rahmen'],t:'Alles andere lenkt ab.'},
   {frage:'Ausnahme mit vielen Bildern?',r:'Bildergalerie',f:['Titelfolie','Merkzettel'],t:'Dort geht es nur um die Bilder.'},
   {frage:'Wer ist der Star beim Vortrag?',r:'du',f:['die Folie','der Beamer'],t:'Die Folie unterstützt dich nur.'}]}]}};
