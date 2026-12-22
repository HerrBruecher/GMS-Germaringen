const B=require('./bilder.js');
module.exports={
quiz:{
  titel:'Auflösung und Dateiformate – Quiz',
  ueberschrift:'Wie viele Pixel, wie viel Platz?',
  intro:'<p>Info will Bilder verschicken, drucken und speichern. Hilf mit: Wie viele Pixel hat ein Bild, wie viel Speicherplatz braucht es und welches Dateiformat passt?</p>',
  mc:[
    {f:'Was gibt die Auflösung eines Bildes an?', o:['Wie viele Pixel es breit und hoch ist','Wie viele Farben es hat','Wie schwer die Datei zu öffnen ist','Wie alt das Bild ist'], e:'Die <b>Auflösung</b> schreibt man als Breite × Höhe, zum Beispiel 1920 × 1080 Pixel.'},
    {f:'Welches Bild hat die meisten Pixel?', o:['1200 × 800','1000 × 900','800 × 800','2000 × 300'], e:'Du musst malnehmen: 1200 × 800 = <b>960.000</b>. Bei 2000 × 300 sind es nur 600.000.'},
    {f:'Welches der beiden Bilder braucht mehr Speicherplatz?'+B.paar, o:['Bild B, weil es mehr Pixel hat','Bild A, weil die Quadrate größer sind','Beide gleich viel, das Motiv ist ja gleich','Bild A, weil es unscharf ist'], e:'Für jedes Pixel wird eine Farbe gespeichert. <b>Mehr Pixel</b> brauchen mehr Platz.'},
    {f:'Ein kleines Foto wird auf ein großes Plakat gedruckt. Es sieht schlecht aus. Warum?', o:['Beim Vergrößern kommen keine neuen Einzelheiten dazu','Der Drucker löscht jedes zweite Pixel','Aus dem Foto wird eine Vektorgrafik','Große Bilder haben immer weniger Farben'], e:'Die vorhandenen Pixel werden nur <b>größer</b>. Deshalb wirkt das Bild eckig oder unscharf.'},
    {f:'Welche Datei bleibt auch auf einem riesigen Banner scharf?', o:['banner.svg','banner.jpg','banner.png','banner.gif'], e:'<b>SVG</b> speichert Formen. JPG, PNG und GIF speichern Pixel.'},
    {f:'Info speichert ein Vektor-Logo als PNG. Was stimmt?', o:['Die PNG-Datei ist eine Pixelgrafik','Die PNG-Datei ist weiter eine Vektorgrafik','PNG-Dateien haben gar keine Pixel','Ein Logo kann man nicht als PNG speichern'], e:'<b>PNG</b> ist ein Pixelformat. Heb dir deshalb das Original als SVG auf.'},
    {f:'Ein Foto ist zu groß für eine E-Mail. Was hilft?', o:['Die Auflösung verkleinern','Den Dateinamen kürzen','Das Foto auf den Kopf drehen','Das Foto größer ziehen'], e:'Weniger Pixel bedeuten eine <b>kleinere Datei</b>. Für den Bildschirm reicht das meistens.'}
  ],
  zuordnung:[
    {titel:'Wie viele Pixel?', text:'Rechne <b>Breite × Höhe</b> und ordne zu.', paare:[
      ['10 × 10','100 Pixel'],
      ['20 × 10','200 Pixel'],
      ['30 × 20','600 Pixel'],
      ['50 × 40','2.000 Pixel'],
      ['100 × 100','10.000 Pixel']
    ]},
    {titel:'Dateiformate', text:'Welche Beschreibung passt zu welcher Endung?', paare:[
      ['.jpg','Pixelformat, üblich für Fotos'],
      ['.png','Pixelformat, Hintergrund kann durchsichtig sein'],
      ['.gif','Pixelformat für kleine Animationen'],
      ['.svg','Vektorformat, bleibt immer scharf'],
      ['.txt','kein Bild, nur Text']
    ]}
  ],
  frei:[
    {typ:'text', titel:'Pixel ausrechnen', text:'Ein Bild ist <b>300 Pixel breit</b> und <b>200 Pixel hoch</b>. Wie viele Pixel hat es insgesamt?', loesung:['60.000','60000','60 000','60.000 Pixel','60000 Pixel',"60'000"], tipp:'Rechne 3 × 2 und hänge dann vier Nullen an.', e:'300 × 200 = <b>60.000</b> Pixel.'},
    {typ:'text', titel:'Speicherplatz', text:'Ein Mini-Bild hat 20 × 10 Pixel. Jedes Pixel braucht <b>3 Byte</b>. Wie viele Byte braucht das ganze Bild?', loesung:['600','600 Byte','600 Bytes','sechshundert'], tipp:'Rechne erst die Pixel aus und nimm dann mal 3.', e:'20 × 10 = 200 Pixel. 200 × 3 Byte = <b>600</b> Byte.'},
    {typ:'text', titel:'Doppelt so groß', text:'Ein Bild wird doppelt so breit <b>und</b> doppelt so hoch gespeichert. Wievielmal so viele Pixel hat es dann?', loesung:['4','vier','viermal','4 mal','4-mal','4x','vier mal','4 mal so viele','viermal so viele'], tipp:'Probier es aus: Vergleiche 10 × 10 mit 20 × 20.', e:'10 × 10 = 100 und 20 × 20 = 400. Das sind <b>4-mal</b> so viele Pixel.'},
    {typ:'text', titel:'Die richtige Endung', text:'Info zeichnet ein Logo in Inkscape. Es soll eine Vektorgrafik bleiben. Welche Dateiendung passt?', loesung:['svg','.svg','als svg','svg-Datei','logo.svg'], tipp:'Drei Buchstaben. Das V steht für Vektor.', e:'<b>.svg</b> steht für „Scalable Vector Graphics“, also Vektorgrafik, die man vergrößern kann.'},
    {typ:'text', titel:'Rückwärts gerechnet', text:'Ein Bild hat insgesamt <b>400 Pixel</b> und ist <b>40 Pixel breit</b>. Wie viele Pixel ist es hoch?', loesung:['10','zehn','10 Pixel'], tipp:'40 mal wie viel ergibt 400?', e:'400 : 40 = <b>10</b> Pixel hoch.'}
  ]
},
spiel:{
  titel:'WiKi-Snake – Auflösung und Dateiformate',
  engine:'snake', modus:'formel',
  ueberschrift:'WiKi-Snake: Rechnen wie ein Computer',
  intro:'<p>WiKi schlängelt sich durch den Computerspeicher! Auf dem Spielfeld liegen Bausteine. <b>Friss immer den Baustein, der als Nächstes kommt</b>, dann entsteht oben die Rechnung, der Befehl oder der Satz. Mit jedem richtigen Baustein wird WiKis Schlange länger.</p><p>Fahr nicht gegen den Rand und nicht in deinen eigenen Schwanz!</p>',
  levels:[
    {titel:'Wie viele Pixel?', tempo:5, ziel:'Ein Bild ist <b>200 Pixel breit</b> und <b>100 Pixel hoch</b>. Baue die Rechnung für die Anzahl der Pixel. Beginne mit der Breite.', kurz:'200 breit, 100 hoch: Wie viele Pixel?', schritte:[
      {r:'200', f:['20','300'], t:'Du beginnst mit der Breite: 200.'},
      {r:'×', f:['+','−'], t:'Breite mal Höhe: Du musst malnehmen.'},
      {r:'100', f:['10','1.000'], t:'Die Höhe ist 100.'},
      {r:'=', f:[':','+'], t:'Jetzt kommt das Ergebnis, also ein Gleichheitszeichen.'},
      {r:'20.000 Pixel', f:['300 Pixel','2.000 Pixel'], t:'200 × 100 = 20.000. Bei 300 wurde addiert.'}
    ]},
    {titel:'Wie viel Speicherplatz?', tempo:5.5, ziel:'Ein Bild hat <b>100 × 100 Pixel</b>. Jedes Pixel braucht <b>3 Byte</b>. Wie viel Speicher braucht es? (1 kB = 1.000 Byte)', kurz:'100 × 100 Pixel, 3 Byte je Pixel', schritte:[
      {r:'100 × 100', f:['100 + 100','100 × 3'], t:'Zuerst rechnest du aus, wie viele Pixel es sind.'},
      {r:'= 10.000 Pixel;', f:['= 200 Pixel;','= 1.000 Pixel;'], t:'100 × 100 = 10.000 Pixel.'},
      {r:'10.000 × 3', f:['10.000 + 3','10.000 : 3'], t:'Jedes Pixel braucht 3 Byte, also mal 3.'},
      {r:'= 30.000 Byte', f:['= 10.003 Byte','= 3.000 Byte'], t:'10.000 × 3 = 30.000 Byte.'},
      {r:'= 30 kB', f:['= 300 kB','= 3 kB'], t:'1.000 Byte sind 1 kB. 30.000 Byte sind also 30 kB.'}
    ]},
    {titel:'Ein Kreis als SVG', tempo:6, ziel:'So steht ein Kreis in einer SVG-Datei. Gesucht: ein <b>roter Kreis</b>, Mitte bei <b>x = 50</b> und <b>y = 40</b>, <b>Radius 20</b>.', kurz:'Roter Kreis, Mitte x = 50, y = 40, Radius 20', schritte:[
      {r:'<circle', f:['<kreis','<foto'], t:'Die Befehle sind englisch: circle heißt Kreis.'},
      {r:'cx="50"', f:['cx="40"','cx="20"'], t:'cx ist die Mitte nach rechts, also x = 50.'},
      {r:'cy="40"', f:['cy="50"','cy="20"'], t:'cy ist die Mitte nach unten, also y = 40.'},
      {r:'r="20"', f:['r="40"','r="50"'], t:'r steht für den Radius, und der ist 20.'},
      {r:'fill="red"', f:['fill="blue"','fill="20"'], t:'fill ist die Füllfarbe. Rot heißt auf Englisch red.'},
      {r:'/>', f:['<','='], t:'Mit /> ist der Befehl zu Ende.'}
    ]},
    {titel:'Das perfekte Logo', tempo:6.5, ziel:'Ein Logo soll auf einen <b>Stift</b> und auf einen <b>Lkw</b>. Baue den Satz, der erklärt, welche Grafik passt.', kurz:'Logo für Stift und Lkw: Was passt?', schritte:[
      {r:'Eine Vektorgrafik', f:['Eine Pixelgrafik','Ein Handyfoto'], t:'Für kleine und riesige Logos passt die Vektorgrafik.'},
      {r:'aus Formen', f:['aus Quadraten','aus Pixeln'], t:'Vektorgrafiken bestehen aus Formen.'},
      {r:'im Format SVG', f:['im Format JPG','im Format PNG'], t:'SVG ist das Vektorformat. JPG und PNG speichern Pixel.'},
      {r:'bleibt scharf,', f:['wird eckig,','wird unscharf,'], t:'Die Formen werden neu berechnet und bleiben scharf.'},
      {r:'egal wie groß.', f:['aber nur klein.','aber nur bunt.'], t:'Das gilt in jeder Größe, vom Stift bis zum Lkw.'}
    ]}
  ]
}
};
