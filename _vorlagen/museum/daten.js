/* Alle Lerninhalte des Museums. Hier Texte und Fragen ändern, dann "bauen.sh" ausführen. */
export const SAELE=[
 {name:'Saal 1',titel:'Quadrat oder Linie?',bilder:['stadt','rakete','burg','fahrrad'],
  tafel:{titel:'Pixelgrafik und Vektorgrafik',text:[
   ['p','Eine <b>Pixelgrafik</b> besteht aus vielen kleinen Quadraten. Jedes Quadrat heißt <b>Pixel</b> und hat genau eine Farbe.'],
   ['v','Eine <b>Vektorgrafik</b> besteht aus Formen: Punkte, Linien, Kurven und Flächen. Der Computer merkt sich, wo die Formen liegen, und zeichnet sie immer wieder neu.'],
   ['i','Geh nah heran oder nimm die Lupe. Siehst du Quadrate? Dann ist es eine Pixelgrafik.']]}},
 {name:'Saal 2',titel:'Groß und klein',bilder:['wolken','freibad','scan','stadtplan'],
  tafel:{titel:'Vergrößern und Speicherplatz',text:[
   ['v','Eine <b>Vektorgrafik</b> kannst du beliebig vergrößern. Sie bleibt immer scharf, weil der Computer die Formen neu berechnet.'],
   ['p','Eine <b>Pixelgrafik</b> wird beim Vergrößern unscharf oder eckig. Es kommen ja keine neuen Pixel dazu.'],
   ['i','Die <b>Auflösung</b> sagt, wie viele Pixel ein Bild hat: Breite × Höhe. Mehr Pixel bedeuten mehr Einzelheiten, aber auch mehr Speicherplatz.']]}},
 {name:'Saal 3',titel:'Bilder im Alltag',bilder:['cafe','schrift','handy','fuchs'],
  tafel:{titel:'Dateiformate und Einsatz',text:[
   ['p','<b>JPG</b>, <b>PNG</b> und <b>GIF</b> sind Pixelgrafiken. Fotos, Scans und Screenshots bestehen immer aus Pixeln.'],
   ['v','<b>SVG</b> ist eine Vektorgrafik. Sie passt gut für Logos, Schilder, Karten und Schriften.'],
   ['i','Vorsicht, Falle: Auch ein Logo kann als PNG gespeichert sein. Dann ist es eine Pixelgrafik. Verlass dich nicht nur auf das Motiv, sondern schau genau hin!']]}},
 {name:'Schatzkammer',titel:'Die Meisterwerke',bilder:['frosch','bergsee','zwilling']}
];
/* art kommt aus bilder.json. ja: Erklärung nach der richtigen Antwort. tipp: nach einer falschen. */
export const BILDER={
 stadt:{t:'Abend über der Stadt',ja:'Von Weitem sieht das Foto gut aus. Von Nahem siehst du die einzelnen Quadrate. Es ist nur 72 Pixel breit.',tipp:'Geh ganz nah heran. Woraus besteht der Himmel?'},
 rakete:{t:'Start ins All',ja:'Die Rakete ist aus Formen gezeichnet. Die Ränder bleiben glatt, auch wenn du stark vergrößerst.',tipp:'Schau dir mit der Lupe den Rand der Rakete an. Ist er eckig oder glatt?'},
 burg:{t:'Die Klötzchenburg',ja:'Das ist Pixel-Art, wie in alten Computerspielen. Hier sollst du die Pixel sogar sehen.',tipp:'Woran erinnern dich die vielen Quadrate?'},
 fahrrad:{t:'Freie Fahrt',ja:'Schilder werden als Vektorgrafik gezeichnet. So kann man sie klein oder riesig drucken und sie bleiben scharf.',tipp:'Vergrößere den runden Rand des Schildes. Siehst du Treppen?'},
 wolken:{t:'Schloss in den Wolken',ja:'Fotos bestehen immer aus Pixeln. Bei diesem Bild sind es 128 × 72 Pixel.',tipp:'Vergrößere die Türme mit der Lupe. Bleiben sie scharf?'},
 freibad:{t:'Logo vom Freibad Sonnenwiese',ja:'Dieses Logo besteht aus Formen. Es passt auf eine Eintrittskarte und auf ein riesiges Plakat.',tipp:'Vergrößere die Buchstaben ganz stark. Sind die Ränder glatt?'},
 scan:{t:'Meine Familie (gescannt)',ja:'Info hat das mit Buntstift gemalt. Der Scanner hat das Blatt in Pixel zerlegt. Scans sind immer Pixelgrafiken.',tipp:'Das Bild war auf Papier und wurde eingescannt. Was macht ein Scanner aus dem Blatt?'},
 stadtplan:{t:'Weg zum Museum',ja:'Digitale Karten sind oft Vektorgrafiken. Beim Hineinzoomen bleiben Straßen und Schrift scharf.',tipp:'Vergrößere das Wort „Hauptstraße“. Kannst du es gut lesen?'},
 cafe:{t:'Logo vom Café Morgenrot',ja:'Das war eine Falle! Das Logo wurde als PNG gespeichert. Beim Vergrößern siehst du Treppen am Rand.',tipp:'Verlass dich nicht auf das Motiv. Vergrößere die Schrift mit der Lupe!'},
 schrift:{t:'Das große A',ja:'Buchstaben am Computer sind Vektorformen. Deshalb ist Schrift in jeder Größe scharf.',tipp:'Vergrößere die Rundung vom kleinen a. Siehst du Treppen?'},
 handy:{t:'Nachricht von Info',ja:'Das ist ein Screenshot. Er speichert die Pixel vom Bildschirm, darum ist er immer eine Pixelgrafik.',tipp:'So etwas entsteht, wenn du den Bildschirm fotografierst. Vergrößere die Schrift!'},
 fuchs:{t:'Fuchs aus Dreiecken',ja:'Der Fuchs besteht aus wenigen Flächen mit Eckpunkten. Der Computer speichert nur diese Punkte und Farben.',tipp:'Vergrößere eine Ohrspitze. Ist die Kante glatt?'},
 frosch:{t:'Der weise Frosch',ja:'Das Foto hat viele Pixel: 520 × 293. Deshalb siehst du die Quadrate erst bei starker Vergrößerung.',tipp:'Dieses Bild hat sehr viele Pixel. Stell die Lupe ganz stark ein!'},
 bergsee:{t:'Bergsee, Nummer 1',ja:'Das ist das Original! Trotz der vielen Farbverläufe besteht es nur aus Formen und bleibt scharf.',tipp:'Vergleiche die Tannenspitzen in beiden Bergsee-Bildern mit der Lupe.'},
 zwilling:{t:'Bergsee, Nummer 2',ja:'Das ist nur eine Kopie als PNG. An den Tannen siehst du die Pixel.',tipp:'Vergleiche die Tannenspitzen in beiden Bergsee-Bildern mit der Lupe.'}
};
/* Fragen: die erste Antwort ist richtig, gemischt wird im Spiel. */
const F1=[
 {f:'Woraus besteht eine Pixelgrafik?',o:['Aus vielen kleinen Quadraten','Aus Linien und Kurven','Aus Buchstaben und Zahlen'],e:'Jedes Quadrat heißt Pixel und hat genau eine Farbe.'},
 {f:'Woraus besteht eine Vektorgrafik?',o:['Aus Formen wie Linien und Flächen','Aus vielen kleinen Quadraten','Aus eingescanntem Papier'],e:'Der Computer merkt sich die Formen und zeichnet sie neu.'},
 {f:'Wie viele Farben hat ein einzelnes Pixel?',o:['Genau eine Farbe','Immer drei Farben','So viele, wie man möchte'],e:'Ein Pixel hat immer nur eine Farbe. Erst viele Pixel zusammen ergeben ein Bild.'},
 {f:'Wie erkennst du eine Pixelgrafik am besten?',o:['Ich vergrößere sie stark','Ich drehe sie auf den Kopf','Ich mache sie schwarz-weiß'],e:'Beim Vergrößern werden die Quadrate sichtbar.'}];
const F4=[
 {f:'Ein Logo soll auf einen Kugelschreiber und auf einen Lkw. Welche Grafik passt?',o:['Eine Vektorgrafik, weil sie immer scharf bleibt','Eine Pixelgrafik, weil sie mehr Farben hat','Eine Pixelgrafik, weil sie kleiner ist'],e:'Vektorgrafiken lassen sich ohne Verlust vergrößern und verkleinern.'},
 {f:'Welche Datei ist eine Vektorgrafik?',o:['logo.svg','logo.png','logo.jpg'],e:'SVG speichert Formen. PNG und JPG speichern Pixel.'},
 {f:'Ein Bild ist 200 Pixel breit und 100 Pixel hoch. Wie viele Pixel hat es?',o:['20.000 Pixel','300 Pixel','2.000 Pixel'],e:'Breite × Höhe: 200 × 100 = 20.000.'},
 {f:'Warum ist ein Handyfoto keine Vektorgrafik?',o:['Die Kamera speichert für jeden Bildpunkt eine Farbe','Das Handy hat zu wenig Speicher für Formen','Fotos werden immer schwarz-weiß gespeichert'],e:'Die Kamera misst Lichtpunkte. Daraus werden Pixel.'},
 {f:'Du machst aus einer Vektorgrafik einen Screenshot. Was bekommst du?',o:['Eine Pixelgrafik','Wieder eine Vektorgrafik','Eine leere Datei'],e:'Ein Screenshot speichert immer die Pixel des Bildschirms.'}];
export const WACHEN=[
 {saal:0,platz:0,name:'Paul Pixel',haut:'#b48ae0',halt:'Halt! Zu diesem Bild dürfen nur Leute, die sich auskennen. Beantworte mir zwei Fragen!',danke:'Du kennst dich aus. Bitte sehr, geh ruhig näher!',art:'fragen',pool:F1,n:2},
 {saal:0,platz:2,name:'Rita Raster',haut:'#ef8fa8',halt:'Oje! Aus meinem Herzbild sind Pixel herausgefallen. So darf ich niemanden durchlassen. Hilfst du mir?',danke:'Mein Herz ist wieder ganz! Jetzt darfst du ans Bild.',art:'pixel'},
 {saal:1,platz:0,name:'Karla Kurve',haut:'#8fc96b',halt:'Stopp! Jemand hat an meinem Stern gezogen. Jetzt ist er ganz schief. Kannst du ihn reparieren?',danke:'Perfekt! Nur zehn Punkte, und schon strahlt er wieder.',art:'punkte'},
 {saal:1,platz:2,name:'Ludwig Lupe',haut:'#f0b35a',halt:'Moment! Ich brauche dieses Foto für unsere Einladung. Aber die Speicherkarte ist fast voll. Hilf mir bitte!',danke:'Scharf genug und klein genug. So machen das Profis!',art:'aufloesung'},
 {saal:2,platz:0,name:'Frida Format',haut:'#7fb2ee',halt:'Halt! Hier liegen acht Aufträge. Welche Grafikart passt jeweils? Sortier sie, dann lass ich dich durch.',danke:'Alles sortiert! Du dürftest hier glatt anfangen.',art:'sortieren',texte:['Aufträge sortieren','Welche Grafikart passt zu diesem Auftrag?'],karten:[
   ['v','Logo für Visitenkarte und Lkw','Das Logo muss klein und riesig scharf sein.'],['p','Klassenfoto vom Wandertag','Ein Foto besteht immer aus Pixeln.'],
   ['v','Neues Verkehrsschild','Ein Schild besteht aus einfachen Formen.'],['p','Selfie für dein Profil','Auch ein Selfie ist ein Foto, also Pixel.'],
   ['v','Schriftart für den Computer','Buchstaben sind Formen und müssen in jeder Größe scharf sein.'],['p','Eingescanntes Bild von Oma','Der Scanner zerlegt das Papier in Pixel.'],
   ['v','Stadtplan zum Hineinzoomen','Beim Zoomen sollen Linien und Schrift scharf bleiben.'],['p','Screenshot vom Spielstand','Ein Screenshot speichert die Pixel des Bildschirms.']]},
 {saal:2,platz:2,name:'Viktor Vektor',haut:'#5cc8bd',halt:'Halt! Meiner Sonne fehlen die richtigen Zahlen. Ohne Sonne ist das Museum so dunkel. Hilfst du mir?',danke:'Drei Zahlen und eine Farbe, mehr braucht ein Kreis nicht. Danke!',art:'kreis'},
 {saal:3,platz:0,name:'Chefin Berta Bitmap',haut:'#d98be0',chef:true,halt:'Ich bin die Chefin der Security. Hinter mir hängt unser wertvollstes Foto. Zeig mir, was du heute gelernt hast!',danke:'Großartig! Du bist ein echter Bilder-Profi. Der Weg ist frei.',art:'sortieren',texte:['Die Chef-Prüfung, Teil 1','Zu welcher Grafikart gehört das?'],dann:{art:'fragen',pool:F4,n:3},karten:[
   ['p','.jpg','JPG ist das übliche Format für Fotos.'],['v','.svg','SVG speichert Formen.'],['p','hat eine Auflösung, z. B. 800 × 600','Breite × Höhe gibt es nur bei Pixeln.'],
   ['v','bleibt beim Vergrößern scharf','Die Formen werden neu berechnet.'],['p','jeder Bildpunkt wird gespeichert','Jeder Bildpunkt hat seine eigene Farbe.'],['v','wird aus Formen neu gezeichnet','Punkte, Linien, Kurven und Flächen.']]}
];
/* Lord Kalkulon im Finale. wer: k = Kalkulon, s = Spielfigur, f = Freund */
export const FINALE={
 auftritt:n=>[['k','Halt! Niemand feiert hier, bevor ICH es erlaube. Ich bin der, ähm, neue Museumsdirektor: Karl Kulon!'],['f','Komisch. Der Direktor hat Tasten auf dem Bauch. Und einen angeklebten Schnurrbart …'],['k',n?'Papperlapapp! Ich habe alles beobachtet. Du hast unterwegs Fehler gemacht, hähä! Genau diese Aufgaben stelle ich dir jetzt noch einmal.':'Papperlapapp! Ich habe alles beobachtet. Aber … du hast keinen einzigen Fehler gemacht?! Das kann nicht sein! Dann stelle ich dir eben drei Überraschungsfragen.']],
 geschafft:[['k','WAS? Alles richtig?! Das war nicht berechnet! Mein schöner Plan! Mein schöner Schnurrbart!']],
 enttarnt:[['f','Ich wusste es! Das ist Lord Kalkulon!'],['k','Na gut. Ich wollte das Museum schließen, weil mich nie jemand zu einer Party einlädt …'],['s','Dann feier doch einfach mit uns!'],['k','Wirklich? Ich? Eingeladen? Dann … MUSIK AN!']]};
/* Abspann: Hinter jeder Aufgabe steht Herr Brücher */
export const ABSPANN=['Regie','Drehbuch','Spielidee','Produktion','Programmierung','3D-Grafik','Museumsarchitektur','Gemälde und Bilderrahmen','Pixel einzeln angemalt von','Vektoren gerade gebogen von','Kamera','Licht','Ton','Partymusik','Choreografie','Kostüme und Maske','Schnurrbart von Lord Kalkulon','Stunts','Ausbildung der Security','Pflanzen gegossen von','Böden gewischt von','Kaffee und Kuchen','Testspieler Nummer 1','Pädagogische Leitung','Idee für diesen Abspann'];
export const RANG=[[20,'Museumsdirektor*in','Fast alles beim ersten Mal richtig. Unglaublich!'],[15,'Bilder-Profi','Du erkennst Pixel und Vektoren sicher.'],[9,'Kunst-Kenner*in','Gut gemacht! Mit der Lupe wirst du noch sicherer.'],[0,'Museums-Entdecker*in','Du hast alle Bilder geschafft. Spiel noch einmal und hol dir mehr Sterne!']];
