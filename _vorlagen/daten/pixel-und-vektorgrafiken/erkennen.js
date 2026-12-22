const B=require('./bilder.js');
const PIX=['Pixelgrafik','eine Pixelgrafik','Pixelgrafiken','Pixelbild','ein Pixelbild','Pixel','Pixel-Grafik','Rastergrafik'];
module.exports={
quiz:{
  titel:'Pixel oder Vektor? – Quiz',
  ueberschrift:'Quadrate oder Formen?',
  intro:'<p>WiKi und Info haben im Bildermuseum viel gelernt. Und du? Erkennst du, aus was ein Bild besteht und wie der Computer es sich merkt?</p>',
  mc:[
    {f:'Welche Grafikart siehst du hier?'+B.apfelPixel, o:['Eine Pixelgrafik','Eine Vektorgrafik','Eine Schriftart','Das kann man nicht erkennen'], e:'Du siehst die einzelnen Quadrate und die Treppen am Rand. Das gibt es nur bei einer <b>Pixelgrafik</b>.'},
    {f:'Das ist ein stark vergrößerter Ausschnitt. Aus welchem Bild kommt er?'+B.bootLupe, o:['Aus einer Vektorgrafik','Aus einem Handyfoto','Aus einem Screenshot','Aus einer Pixelgrafik'], e:'Trotz der starken Vergrößerung sind alle Ränder glatt. Das schafft nur eine <b>Vektorgrafik</b>.'},
    {f:'Warum sieht ein Foto aus Pixeln trotzdem glatt aus?', o:['Die Quadrate sind winzig klein','Die Quadrate haben runde Ecken','Fotos haben gar keine Pixel','Der Bildschirm zeichnet Linien darüber'], e:'Ein Foto hat oft Millionen Pixel. Sie sind so <b>klein</b>, dass dein Auge sie nicht einzeln sieht.'},
    {f:'Ein rotes Dreieck ist als Vektorgrafik gespeichert. Was merkt sich der Computer?', o:['Drei Eckpunkte und die Farbe','Die Farbe von jedem Bildpunkt','Nur das Wort „Dreieck“','Ein Foto vom Dreieck'], e:'Aus den drei <b>Punkten</b> zeichnet der Computer das Dreieck jedes Mal neu.'},
    {f:'Was kannst du an einem einzelnen Pixel verändern?', o:['Seine Farbe','Seine Form','Die Zahl seiner Ecken','Seine Schriftart'], e:'Ein Pixel ist immer ein Quadrat. Ändern kannst du nur seine <b>Farbe</b>.'},
    {f:'Welches Bild besteht <b>immer</b> aus Pixeln?', o:['Ein Selfie mit dem Handy','Ein Buchstabe einer Schriftart','Ein Kreis in einer SVG-Datei','Ein Schild, in Inkscape gezeichnet'], e:'Die Kamera misst für jeden Bildpunkt eine Farbe. Deshalb sind <b>Fotos</b> immer Pixelgrafiken.'},
    {f:'Wie viele Pixel hat dieses Bild?'+B.smiley, o:['48','14','8','64'], e:'Es ist 8 Pixel breit und 6 Pixel hoch: 8 × 6 = <b>48</b>. Auch die gelben Quadrate zählen mit.'}
  ],
  zuordnung:[
    {titel:'Fachwörter', text:'Was bedeutet das Wort? Tippe erst links, dann rechts.', paare:[
      ['Pixel','ein einzelnes farbiges Quadrat'],
      ['Pixelgrafik','Bild aus vielen Quadraten'],
      ['Vektorgrafik','Bild aus Punkten, Linien und Flächen'],
      ['Radius','Abstand von der Kreismitte zum Rand'],
      ['Scanner','macht aus Papier ein Pixelbild']
    ]},
    {titel:'Das merkt sich der Computer', text:'Welche Angaben braucht eine Vektorgrafik für diese Form?', paare:[
      ['Kreis','Mittelpunkt und Radius'],
      ['Gerade Linie','Anfang und Ende'],
      ['Dreieck','3 Eckpunkte'],
      ['Viereck','4 Eckpunkte'],
      ['Stern mit 5 Zacken','10 Eckpunkte']
    ]}
  ],
  frei:[
    {typ:'text', titel:'Unter der Lupe', text:'WiKi hält die Lupe auf ein Bild und sieht das hier. Welche Grafikart ist es?'+B.apfelLupe, loesung:PIX, tipp:'Schau auf den Rand vom Blatt. Ist er glatt oder hat er Treppen?', e:'Am Rand siehst du Treppen aus Quadraten: eine <b>Pixelgrafik</b>.'},
    {typ:'text', titel:'Pixel-Code', text:'0 bedeutet weiß, 1 bedeutet schwarz. Eine Bildzeile lautet: <b>1 1 0 1 0 0 1 1</b>. Wie viele Pixel sind schwarz?', loesung:['5','fünf','5 Pixel'], tipp:'Zähle nur die Einsen.', e:'In der Zeile stehen <b>5</b> Einsen, also 5 schwarze Pixel.'},
    {typ:'text', titel:'Ein Haus aus Vektoren', text:'Info zeichnet ein Haus als Vektorgrafik: ein Viereck und darauf ein Dreieck als Dach. Wie viele Eckpunkte haben die beiden Formen zusammen?', loesung:['7','sieben','7 Eckpunkte','7 Punkte'], tipp:'Zähle die Ecken von jeder Form einzeln und addiere sie.', e:'Viereck 4 + Dreieck 3 = <b>7</b> Eckpunkte. Mehr muss der Computer dafür nicht speichern (und die Farben).'},
    {typ:'text', titel:'Kreis vergrößern', text:'Ein Vektor-Kreis hat den Radius 15. Er soll doppelt so breit werden. Welchen Radius trägst du ein?', loesung:['30','dreißig','Radius 30','r = 30'], tipp:'Doppelt so breit heißt auch: doppelter Radius.', e:'15 × 2 = <b>30</b>. Du änderst nur eine Zahl, und der Kreis bleibt scharf.'},
    {typ:'text', titel:'Foto vom Logo', text:'Das Logo vom Freibad ist eine Vektorgrafik. Du fotografierst das Plakat mit dem Handy. Welche Grafikart ist dein Foto?', loesung:PIX, tipp:'Es kommt nicht auf das Motiv an, sondern darauf, wie das Bild entstanden ist.', e:'Das Handy speichert Bildpunkte. Dein Foto ist eine <b>Pixelgrafik</b>, auch wenn ein Vektor-Logo darauf ist.'}
  ]
},
spiel:{
  titel:'WiKi-Invaders – Pixel oder Vektor?',
  engine:'invaders', modus:'frage',
  ueberschrift:'WiKi-Invaders: Pixel oder Vektor?',
  intro:'<p>Außerirdische haben die Bilder im Museum durcheinandergebracht! WiKi steigt ins Ufo. <b>Schieß auf die richtige Antwort</b> zur Frage über dem Spielfeld.</p><p>🟥 Weich den roten Fehler-Bomben aus. Und lass die Antworten nicht bis zur roten Linie kommen.</p>',
  levels:[
    {titel:'Woraus besteht das Bild?', tempo:70, zeit:45, bombe:5.5, ziel:'Pixelgrafiken bestehen aus <b>Quadraten</b>, Vektorgrafiken aus <b>Formen</b>.', schritte:[
      {frage:'Woraus besteht eine Pixelgrafik?', r:'aus Quadraten', f:['aus Kurven','aus Wörtern'], t:'Jedes kleine Quadrat ist ein Pixel.'},
      {frage:'Woraus besteht eine Vektorgrafik?', r:'aus Formen', f:['aus Pixeln','aus Fotos'], t:'Formen sind Linien, Kurven und Flächen.'},
      {frage:'Wie viele Farben hat ein Pixel?', r:'genau eine', f:['immer drei','ganz viele'], t:'Ein Pixel hat immer nur eine Farbe.'},
      {frage:'Anderes Wort für Pixel?', r:'Bildpunkt', f:['Eckpunkt','Mittelpunkt'], t:'Ein Pixel ist ein einzelner Bildpunkt.'},
      {frage:'Welche Form hat ein Pixel?', r:'Quadrat', f:['Kreis','Dreieck'], t:'Pixel sind kleine Quadrate.'}
    ]},
    {titel:'Bilder erkennen', tempo:100, zeit:36, bombe:4.5, ziel:'Vergrößere in Gedanken: Siehst du <b>Treppen</b> oder bleibt der Rand <b>glatt</b>?', schritte:[
      {frage:'Beim Vergrößern siehst du Treppen am Rand.', r:'Pixelgrafik', f:['Vektorgrafik','Schriftart'], t:'Treppen entstehen durch die Quadrate.'},
      {frage:'Beim Vergrößern bleibt der Rand glatt.', r:'Vektorgrafik', f:['Pixelgrafik','Handyfoto'], t:'Vektorformen werden neu gezeichnet und bleiben glatt.'},
      {frage:'Selfie mit dem Handy?', r:'Pixelgrafik', f:['Vektorgrafik','SVG-Datei'], t:'Fotos bestehen immer aus Pixeln.'},
      {frage:'Buchstaben einer Schriftart?', r:'Vektorformen', f:['Pixelfotos','Screenshots'], t:'Schrift ist in jeder Größe scharf, weil Buchstaben Vektorformen sind.'},
      {frage:'Screenshot von einem Vektor-Logo?', r:'Pixelgrafik', f:['Vektorgrafik','Schriftart'], t:'Ein Screenshot speichert die Pixel des Bildschirms.'}
    ]},
    {titel:'Was passt?', tempo:130, zeit:29, bombe:3.6, ziel:'Für jeden Auftrag die passende Grafikart wählen.', schritte:[
      {frage:'Logo für Kugelschreiber und Lkw?', r:'Vektorgrafik', f:['Pixelgrafik','Screenshot'], t:'Das Logo muss klein und riesig scharf sein.'},
      {frage:'Klassenfoto vom Wandertag?', r:'Pixelgrafik', f:['Vektorgrafik','Bauplan'], t:'Ein Foto ist immer eine Pixelgrafik.'},
      {frage:'Neues Verkehrsschild zeichnen?', r:'Vektorgrafik', f:['Pixelgrafik','Selfie'], t:'Schilder bestehen aus einfachen, scharfen Formen.'},
      {frage:'Gemaltes Bild einscannen?', r:'Pixelgrafik', f:['Vektorgrafik','Schriftart'], t:'Ein Scanner macht aus dem Blatt Pixel.'},
      {frage:'Karte zum Hineinzoomen?', r:'Vektorgrafik', f:['Pixelgrafik','Handyfoto'], t:'Beim Zoomen sollen Straßen und Namen scharf bleiben.'}
    ]},
    {titel:'Für Profis', tempo:160, zeit:23, bombe:2.9, ziel:'So arbeitet der Computer mit Pixeln und Vektoren.', schritte:[
      {frage:'Vektor-Kreis: Farbe, Mittelpunkt und …?', r:'Radius', f:['Pixelzahl','Dateiname'], t:'Der Radius sagt, wie groß der Kreis ist.'},
      {frage:'Womit zeichnest du Vektorgrafiken?', r:'Inkscape', f:['Kamera','Scanner'], t:'Inkscape ist ein Vektorprogramm. Kamera und Scanner liefern Pixel.'},
      {frage:'Eckpunkte verschieben geht bei …', r:'Vektorgrafiken', f:['Fotos','Screenshots'], t:'Nur Vektorgrafiken speichern Eckpunkte.'},
      {frage:'Kleines Foto riesig ziehen: Es wird …', r:'unscharf', f:['schärfer','bunter'], t:'Es kommen keine neuen Pixel dazu.'},
      {frage:'Wie viele Eckpunkte hat ein Viereck?', r:'4', f:['3','8'], t:'Ein Viereck speichert der Computer mit 4 Punkten.'}
    ]}
  ]
}
};
