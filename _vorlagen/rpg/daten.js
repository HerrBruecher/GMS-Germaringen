/* =====================================================================
   WiKi Quest – Inhalte: Welten, Zauberformeln, Gegner, NPCs, Bosse
   ===================================================================== */
const WELTEN=[
{ name:'Die Zellwiese', thema:'Grundlagen',
  story:'Auf der Zellwiese wachsen Blumen in ordentlichen Spalten und Zeilen. Doch Graf Zellula hat die Wiese besetzt und will jede Zelle für sich allein.',
  farben:{boden:'#7ec850',boden2:'#74bd47',raster:'rgba(0,0,0,.06)',hind:'baum',fluessig:'wasser'},
  formel:{aufgabe:'Addiere die Zellen A1, B1 und C1.', tokens:['=','A1','+','B1','+','C1'], ablenker:['x','#','C2']},
  gegner:['schleim','kaefer'], gegnerHP:2, tempo:52, maxGegner:5,
  npcs:[
    {name:'Oma Zelle', farbe:'#d98cb3', frage:'Wie heißt ein einzelnes Kästchen in einer Tabelle?', o:['Zelle','Spalte','Zeile'], e:'Ein einzelnes Kästchen ist eine Zelle, z. B. B4.'},
    {name:'Bauer Spaltinger', farbe:'#c98b4a', frage:'Was bedeutet die Adresse C5?', o:['Spalte C, Zeile 5','Zeile C, Spalte 5','5 Zellen in Spalte C'], e:'Erst der Buchstabe der Spalte, dann die Zahl der Zeile.'}
  ],
  boss:{name:'Graf Zellula', titel:'der Zellen-Tyrann', farbe:'#8e5cc4', hut:'krone', bauch:'A1', extra:'monokel', schaden:2,
    intro:'Willkommen in MEINER Tabelle! Hier bin ich die Zelle A1. Und du? Du bist höchstens ein leerer Kommentar!',
    angriff:['Ich formatiere dich jetzt … als Text! Muhaha!','Zeile um Zeile mach ich dich fertig!','Du hast wohl einen Zellbruch, was?','Ich verbinde meine Zellen – und du bleibst außen vor!'],
    treffer:['Autsch! Das war nicht in meiner Spalte!','Hey! Wer hat dir Schreibrechte gegeben?','Grrr! Rückgängig! Strg+Z! STRG+Z!'],
    sieg:'Nein! Ich werde … ausgeblendet …! Merk dir: Ich komme wieder … in der nächsten Version!'} },

{ name:'Die Dollar-Dünen', thema:'Formeleingabe & Zellbezug',
  story:'In den goldenen Dünen hält jedes Sandkorn seinen festen Platz – dank der $-Zeichen. Der Dollar-Desperado hat alle Bezüge festgenagelt, sogar die Oasen.',
  farben:{boden:'#ecd590',boden2:'#e3ca80',raster:'rgba(120,80,0,.07)',hind:'kaktus',fluessig:'wasser'},
  formel:{aufgabe:'Bruttopreis: Netto in B2 mal (1 + Steuersatz in E1). E1 soll beim Kopieren fest bleiben.', tokens:['=','B2','*','(1+','$E$1',')'], ablenker:['E1','x','(1-']},
  gegner:['krabbe','schleim'], gegnerHP:2, tempo:58, maxGegner:5,
  npcs:[
    {name:'Karawanen-Karl', farbe:'#b5651d', frage:'Welches Zeichen hält einen Zellbezug beim Kopieren fest?', o:['$','€','#'], e:'Das Dollarzeichen $ hält fest, z. B. $E$1.'},
    {name:'Oasen-Olga', farbe:'#3aa0c8', frage:'Womit multipliziert man in Excel?', o:['*','x','·'], e:'In Excel multipliziert man mit dem Sternchen *.'}
  ],
  boss:{name:'Der Dollar-Desperado', titel:'absolut unverschiebbar', farbe:'#d4a400', hut:'sombrero', bauch:'$', extra:'schnurrbart', schaden:2,
    intro:'Ich bin ABSOLUT unbesiegbar! $E$1 – mich verschiebt keiner, nicht mal mit F4!',
    angriff:['Achtung, Zirkelbezug! Du drehst dich im Kreis!','Ich mach dich RELATIV klein!','F4! F4! F4! Ich bin festgenagelt und du bist geliefert!','Mein Bezug zeigt auf deine Schwachstelle!'],
    treffer:['Aua! Mein Dollarzeichen wackelt!','Das … das war nicht relativ harmlos!','Hey, ich bin doch fixiert!'],
    sieg:'Mein Bezug … ist … ungültig … #BEZUG! Sag meinen Sandkörnern, dass sie jetzt frei verschiebbar sind …'} },

{ name:'Der Summenwald', thema:'SUMME',
  story:'Im Summenwald summt und brummt es. Jeder Baum zählt seine Blätter zusammen. Die Summen-Hummel Summerus will alle Ergebnisse für sich behalten.',
  farben:{boden:'#4f8a3c',boden2:'#4a8338',raster:'rgba(0,0,0,.07)',hind:'tanne',fluessig:'wasser'},
  formel:{aufgabe:'Addiere alle Zahlen von B2 bis B8.', tokens:['=','SUMME','(','B2',':','B8',')'], ablenker:[';','SUM','B9']},
  gegner:['kaefer','fledermaus'], gegnerHP:3, tempo:60, maxGegner:6,
  npcs:[
    {name:'Förster Summwald', farbe:'#6b8e23', frage:'Was bedeutet der Doppelpunkt in B2:B8?', o:['„bis“','„und“','„geteilt durch“'], e:'B2:B8 heißt: alle Zellen von B2 bis B8.'},
    {name:'Eichhörnchen Ecki', farbe:'#c0632b', frage:'Was addiert =SUMME(B2;B6)?', o:['nur B2 und B6','B2 bis B6','gar nichts'], e:'Das Semikolon trennt einzelne Teile: nur B2 und B6.'}
  ],
  boss:{name:'Summerus', titel:'die Summen-Hummel', farbe:'#f2b705', hut:'fuehler', bauch:'Σ', extra:'fluegel', schaden:2,
    intro:'Bssss! Ich zähle alles zusammen – vor allem deine Fehler! Bssss-hahaha!',
    angriff:['AutoSumme! Automatisch Ärger für dich!','Zusammen sind wir stark – und du bist nur eine einzelne Zelle!','Bsss … ich addiere Schaden zu Schaden!','Summa summarum: Du verlierst!'],
    treffer:['Bsss?! Das ging nicht auf!','Autsch! Das war ein Rundungsfehler!','Meine Summe … wird kleiner!'],
    sieg:'Bsss … meine Summe … ist … NULL … Ich geh jetzt Honig addieren …'} },

{ name:'Die Zählhöhlen', thema:'Anzahl-Formeln',
  story:'Tief unter der Erde funkeln Kristalle. Die Zählgräfin Numerella zählt jeden einzelnen davon – und bestimmt, wer hier überhaupt mitzählt.',
  farben:{boden:'#4d4760',boden2:'#47415a',raster:'rgba(255,255,255,.05)',hind:'kristall',fluessig:'tiefwasser'},
  formel:{aufgabe:'Zähle, wie oft „Ja“ in den Zellen C2 bis C9 steht.', tokens:['=','ZÄHLENWENN','(','C2:C9',';','"Ja"',')'], ablenker:['ANZAHL','Ja',',']},
  gegner:['fledermaus','geist'], gegnerHP:3, tempo:64, maxGegner:6,
  npcs:[
    {name:'Bergmann Zähli', farbe:'#8a8a8a', frage:'Welche Funktion zählt nur Zellen mit Zahlen?', o:['ANZAHL','ANZAHL2','SUMME'], e:'ANZAHL zählt nur Zahlen, ANZAHL2 alle gefüllten Zellen.'},
    {name:'Kristallfee Kiki', farbe:'#b48cff', frage:'Welche Funktion zählt leere Zellen?', o:['ANZAHLLEEREZELLEN','ANZAHL','ZÄHLENWENN'], e:'ANZAHLLEEREZELLEN zählt die leeren Zellen.'}
  ],
  boss:{name:'Gräfin Numerella', titel:'die Zählgräfin', farbe:'#5e4b8b', hut:'tiara', bauch:'#', extra:'umhang', schaden:2,
    intro:'Eins! Zwei! Drei! Ich zähle schon deine Lebenspunkte! Ah-ha-ha-ha!',
    angriff:['ANZAHL deiner Treffer: einer mehr! Ah-ha-ha!','Leere Zellen zähle ich besonders gern – wie deine Ideen!','ZÄHLENWENN du verlierst? Immer!','Ich zähle bis drei … und du bist erledigt!'],
    treffer:['Halt! Das zählt nicht!','Moment … ich hab mich verzählt!','Eins … zwei … AUA!'],
    sieg:'Ich hab mich … verzählt … Das Ergebnis war … DU! Wie peinlich …'} },

{ name:'Die Kettensümpfe', thema:'TEXTKETTE',
  story:'In den nebligen Sümpfen hängen Buchstaben an langen Ketten. Konkatenatus hat alle Wörter zusammengeklebt – ganz ohne Leerzeichen!',
  farben:{boden:'#617d4b',boden2:'#5b7646',raster:'rgba(0,0,0,.07)',hind:'schilf',fluessig:'sumpf'},
  formel:{aufgabe:'Verbinde Vorname (A2) und Nachname (B2) mit einem Leerzeichen dazwischen.', tokens:['=','A2','&','" "','&','B2'], ablenker:['+','""','"B2"']},
  gegner:['schleim','geist'], gegnerHP:4, tempo:66, maxGegner:6,
  npcs:[
    {name:'Frosch Ferdinand', farbe:'#3e9b4f', frage:'Mit welchem Zeichen verbindet man Texte?', o:['&','+','#'], e:'Das &-Zeichen verbindet Texte: =A2&B2.'},
    {name:'Nebelhexe Nora', farbe:'#7a6b8c', frage:'A2 = „Anna“, B2 = „Berg“. Was ergibt =A2&B2?', o:['AnnaBerg','Anna Berg','Anna&Berg'], e:'Ohne Leerzeichen kleben die Texte direkt aneinander.'}
  ],
  boss:{name:'Konkatenatus', titel:'das Kettenmonster', farbe:'#4f8a8b', hut:'helm', bauch:'&', extra:'kette', schaden:2,
    intro:'Ich verkette alles: Pech & Pannen & Pleiten! Und das ganz ohne Leerzeichen, hahaha!',
    angriff:['Ohne Leerzeichen klebst du an deinem Unglück!','Hier ein &-Zeichen – und noch eins – und NOCH eins!','Text in Anführungszeichen – und du in Schwierigkeiten!','Ich verkette dich mit … schlechten Witzen!'],
    treffer:['Hey! Meine Kette hat ein Leerzeichen bekommen!','Autsch! Das war nicht verkettet!','Grrr … das reimt sich nicht!'],
    sieg:'Meine Kette … reißt … Ich bin … nur noch … ein … einzelner … Buchstabe …'} },

{ name:'Der Verweis-Vulkan', thema:'SVERWEIS',
  story:'Am Verweis-Vulkan brodelt die Lava in sauberen Spalten. Lord Nichtgefunden versteckt hier alles, was man sucht – und antwortet immer nur mit #NV.',
  farben:{boden:'#5c4a45',boden2:'#56443f',raster:'rgba(255,120,0,.06)',hind:'basalt',fluessig:'lava'},
  formel:{aufgabe:'Suche die Nummer aus A2 in der Liste E2:G5 und hole den Preis aus der 3. Spalte – genaue Suche!', tokens:['=SVERWEIS(','A2',';','E2:G5',';','3',';','FALSCH',')'], ablenker:['WAHR','2','E2;G5']},
  gegner:['krabbe','fledermaus'], gegnerHP:4, tempo:70, maxGegner:7,
  npcs:[
    {name:'Lavagnom Lupo', farbe:'#d9541e', frage:'In welcher Spalte der Matrix sucht SVERWEIS?', o:['in der ersten','in der letzten','in jeder'], e:'SVERWEIS sucht immer in der ersten (linken) Spalte.'},
    {name:'Archivarin Ada', farbe:'#a0522d', frage:'Was bedeutet FALSCH am Ende von SVERWEIS?', o:['genaue Übereinstimmung','ungefährer Wert','Fehler anzeigen'], e:'Mit FALSCH sucht Excel nur genaue Treffer.'}
  ],
  boss:{name:'Lord Nichtgefunden', titel:'Herrscher über #NV', farbe:'#b23a2e', hut:'zylinder', bauch:'#NV', extra:'umhang', schaden:2,
    intro:'Du suchst den Sieg? Hab ich in meiner ersten Spalte nicht gefunden. #NV! Hohoho!',
    angriff:['Spaltenindex 3: dreimal Pech!','Ungefähre Übereinstimmung? Ungefähr verloren!','Ich verweise dich … ins Abseits!','Suchkriterium: deine Schwäche. Gefunden!'],
    treffer:['Waaas? Das war nicht in meiner Matrix!','Autsch! Exakte Übereinstimmung!','Nein, nein, nein: #NV! #NV!'],
    sieg:'Suchkriterium … gefunden … oh nein … ICH bin der Fehler …'} },

{ name:'Das WENN-Wolkenschloss', thema:'WENN-Funktion',
  story:'Hoch über den Wolken thront ein Schloss voller Entscheidungen. König WENN-Dann-Sonst hat beschlossen: WENN jemand kommt, DANN wird verloren – SONST auch.',
  farben:{boden:'#e8f0fb',boden2:'#dfe9f7',raster:'rgba(60,90,160,.07)',hind:'saeule',fluessig:'himmel'},
  formel:{aufgabe:'WENN in B2 mindestens 50 steht, DANN „bestanden“, SONST „nicht bestanden“.', tokens:['=WENN(','B2','>=','50',';','"bestanden"',';','"nicht bestanden"',')'], ablenker:['>','bestanden','IF(']},
  gegner:['geist','fledermaus','kaefer'], gegnerHP:5, tempo:74, maxGegner:7,
  npcs:[
    {name:'Hofnarr Wendolin', farbe:'#e05d9c', frage:'Was steht bei =WENN(…) an erster Stelle?', o:['die Prüfung','der Dann_Wert','der Sonst_Wert'], e:'Zuerst die Prüfung, dann Dann_Wert, dann Sonst_Wert.'},
    {name:'Wolkenwächterin Wanda', farbe:'#5b8def', frage:'„Mindestens 50“ schreibt man in Excel als …', o:['>=50','>50','=>50'], e:'Mindestens heißt: 50 zählt mit, also >=50.'}
  ],
  boss:{name:'König WENN-Dann-Sonst', titel:'Herrscher der Bedingungen', farbe:'#2f6fd1', hut:'krone', bauch:'?', extra:'umhang', schaden:2,
    intro:'WENN du gewinnst, DANN … ach was. SONST verlierst du sowieso! Prüfung: Hast du eine Chance? FALSCH!',
    angriff:['Prüfung: Bist du stark? FALSCH!','Ich verschachtle dich in sieben WENNs!','Dann_Wert: Schaden! Sonst_Wert: NOCH mehr Schaden!','WENN ich lache, DANN zitterst du!'],
    treffer:['Das … das war in keiner Bedingung vorgesehen!','WAHR?! Wie kann das WAHR sein?!','Autsch! Sonst_Wert! Sonst_Wert!'],
    sieg:'WENN ich verliere … DANN … das war nicht eingeplant! Na gut. Das Reich der Formeln gehört dir.'} }
];

const GEGNER={
  schleim:{name:'#WERT!-Schleim', farbe:'#5ecb6b', dunkel:'#2f8f3b', text:'#WERT!', art:'hopsen', hp:1, tempo:1, schaden:1},
  kaefer:{name:'Makro-Käfer', farbe:'#6b5ca5', dunkel:'#3f3470', text:'MAKRO', art:'laufen', hp:1.2, tempo:0.9, schaden:1},
  fledermaus:{name:'Teilfledermaus', farbe:'#8a6bbf', dunkel:'#4a347a', text:'/0!', art:'flattern', hp:0.8, tempo:1.25, schaden:1},
  geist:{name:'Leerzellen-Geist', farbe:'#eef3fb', dunkel:'#9aa7b8', text:'leer', art:'schweben', hp:1, tempo:0.85, schaden:1},
  krabbe:{name:'Rundungskrabbe', farbe:'#ef7b56', dunkel:'#a8452a', text:'≈', art:'seitwaerts', hp:1.4, tempo:0.95, schaden:1}
};

const WAFFEN=[
  {name:'Holzschwert', schaden:1, reichweite:26, farbe:'#b07a3c'},
  {name:'Eisenschwert', schaden:2, reichweite:30, farbe:'#c8d2dc'},
  {name:'Kristallschwert', schaden:3, reichweite:33, farbe:'#8ff0e2'},
  {name:'Formel-Klinge', schaden:4, reichweite:36, farbe:'#ffd23f'}
];

const SHOP=[
  {id:'leben', name:'Extraleben', icon:'💚', preis:40, text:'+1 Leben'},
  {id:'herz', name:'Herzcontainer', icon:'❤️', preis:30, text:'+1 Herz Maximum'},
  {id:'waffe', name:'Stärkere Waffe', icon:'⚔️', preis:50, text:'nächste Schwertstufe'},
  {id:'rolle', name:'Hinweis-Schriftrolle', icon:'📜', preis:15, text:'zeigt im nächsten Bosskampf die Position eines Bausteins'}
];

const RUESTUNG=[
  {name:'keine', schutz:0},
  {name:'Lederkappe', schutz:0.2, farbe:'#8b5a2b', hell:'#b07a3c'},
  {name:'Eisenhelm', schutz:0.35, farbe:'#9aa7b8', hell:'#dbe4f0'},
  {name:'Ritterrüstung', schutz:0.5, farbe:'#d4a400', hell:'#ffe680'}
];
const SCHUHE=[
  {name:'keine', tempo:0},
  {name:'Laufschuhe', tempo:0.25, farbe:'#e8394a'},
  {name:'Flügelschuhe', tempo:0.5, farbe:'#22b8a8'}
];
