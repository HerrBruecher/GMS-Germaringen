/* =====================================================================
   WiKi Quest – Inhalte: Welten, Zauberformeln, Gegner, NPCs, Bosse
   ===================================================================== */
const WELTEN=[
{ name:'Die Zellwiese', thema:'Grundlagen',
  story:'Auf der Zellwiese wachsen Blumen in ordentlichen Spalten und Zeilen. Doch Graf Zellula hat die Wiese besetzt und will jede Zelle für sich allein.',
  farben:{boden:'#7ec850',boden2:'#74bd47',raster:'rgba(0,0,0,.06)',hind:'baum',fluessig:'wasser'},
  formel:{aufgabe:'Addiere die Zellen A1, B1 und C1.', tokens:['=','A1','+','B1','+','C1'], ablenker:['x','#','C2']},
  gegner:['schleim','kaefer','wurm','igel'], gegnerHP:2, tempo:52, maxGegner:8,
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
  formel:{aufgabe:'Berechne in D2 den Gesamtpreis: Preis (B2) mal Menge (C2).', tokens:['=','B2','*','C2'], ablenker:['x','B3','C1']},
  gegner:['krabbe','igel','wurm','skorpion'], gegnerHP:2, tempo:58, maxGegner:8,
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
  gegner:['kaefer','fledermaus','spinne','pflanze'], gegnerHP:3, tempo:60, maxGegner:9,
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
  gegner:['fledermaus','geist','irrlicht','golem'], gegnerHP:3, tempo:64, maxGegner:9,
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
  gegner:['kroete','kopie','pflanze','geist','spinne'], gegnerHP:4, tempo:66, maxGegner:9,
  npcs:[
    {name:'Frosch Ferdinand', farbe:'#3e9b4f', frage:'Mit welchem Zeichen verbindet man Texte?', o:['&','+','#'], e:'Das &-Zeichen verbindet Texte: =A2&B2.'},
    {name:'Nebelhexe Nora', farbe:'#7a6b8c', frage:'A2 = „Anna“, B2 = „Berg“. Was ergibt =A2&B2?', o:['AnnaBerg','Anna Berg','Anna&Berg'], e:'Ohne Leerzeichen kleben die Texte direkt aneinander.'}
  ],
  boss:{name:'Konkatenatus', titel:'das Kettenmonster', farbe:'#4f8a8b', hut:'helm', bauch:'&', extra:'kette', schaden:2,
    intro:'Ich verkette alles: Pech & Pannen & Pleiten! Und das ganz ohne Leerzeichen, hahaha!',
    angriff:['Ohne Leerzeichen klebst du an deinem Unglück!','Hier ein &-Zeichen – und noch eins – und NOCH eins!','Text in Anführungszeichen – und du in Schwierigkeiten!','Ich verkette dich mit … schlechten Witzen!'],
    treffer:['Hey! Meine Kette hat ein Leerzeichen bekommen!','Autsch! Das war nicht verkettet!','Grrr … das reimt sich nicht!'],
    sieg:'Meine Kette … reißt … Ich bin … nur noch … ein … einzelner … Buchstabe …'} },

{ name:'Das WENN-Wolkenschloss', thema:'WENN-Funktion',
  story:'Hoch über den Wolken thront ein Schloss voller Entscheidungen. König WENN-Dann-Sonst, ein Diener Kalkulons, hat beschlossen: WENN jemand kommt, DANN wird verloren – SONST auch.',
  farben:{boden:'#e8f0fb',boden2:'#dfe9f7',raster:'rgba(60,90,160,.07)',hind:'saeule',fluessig:'himmel'},
  formel:{aufgabe:'WENN in B2 mindestens 50 steht, DANN „bestanden“, SONST „nicht bestanden“.', tokens:['=WENN(','B2','>=','50',';','"bestanden"',';','"nicht bestanden"',')'], ablenker:['>','bestanden','IF(']},
  gegner:['geist','fledermaus','wolke','irrlicht','kopie'], gegnerHP:4, tempo:70, maxGegner:10,
  npcs:[
    {name:'Hofnarr Wendolin', farbe:'#e05d9c', frage:'Was steht bei =WENN(…) an erster Stelle?', o:['die Prüfung','der Dann_Wert','der Sonst_Wert'], e:'Zuerst die Prüfung, dann Dann_Wert, dann Sonst_Wert.'},
    {name:'Wolkenwächterin Wanda', farbe:'#5b8def', frage:'„Mindestens 50“ schreibt man in Excel als …', o:['>=50','>50','=>50'], e:'Mindestens heißt: 50 zählt mit, also >=50.'}
  ],
  boss:{name:'König WENN-Dann-Sonst', titel:'Herrscher der Bedingungen', farbe:'#2f6fd1', hut:'krone', bauch:'?', extra:'umhang', schaden:2,
    intro:'WENN du gewinnst, DANN … ach was. SONST verlierst du sowieso! Prüfung: Hast du eine Chance? FALSCH!',
    angriff:['Prüfung: Bist du stark? FALSCH!','Ich verschachtle dich in sieben WENNs!','Dann_Wert: Schaden! Sonst_Wert: NOCH mehr Schaden!','WENN ich lache, DANN zitterst du!'],
    treffer:['Das … das war in keiner Bedingung vorgesehen!','WAHR?! Wie kann das WAHR sein?!','Autsch! Sonst_Wert! Sonst_Wert!'],
    sieg:'WENN ich verliere … DANN … das war nicht eingeplant! Na gut: Kalkulons Turm steht hinter dem Verweis-Vulkan. Aber da kommst du NIE an!'} },

{ name:'Der Verweis-Vulkan', thema:'SVERWEIS',
  story:'Am Verweis-Vulkan brodelt die Lava in sauberen Spalten. Lord Nichtgefunden bewacht den letzten Weg zu Kalkulons Rechenturm. Wer hier etwas sucht, bekommt nur eine Antwort: #NV.',
  farben:{boden:'#5c4a45',boden2:'#56443f',raster:'rgba(255,120,0,.06)',hind:'basalt',fluessig:'lava'},
  formel:{aufgabe:'Suche die Nummer aus A2 in der Liste E2:G5 und hole den Preis aus der 3. Spalte – genaue Suche!', tokens:['=SVERWEIS(','A2',';','E2:G5',';','3',';','FALSCH',')'], ablenker:['WAHR','2','E2;G5']},
  gegner:['krabbe','flamme','skorpion','fledermaus','golem'], gegnerHP:5, tempo:74, maxGegner:10,
  npcs:[
    {name:'Lavagnom Lupo', farbe:'#d9541e', frage:'In welcher Spalte der Matrix sucht SVERWEIS?', o:['in der ersten','in der letzten','in jeder'], e:'SVERWEIS sucht immer in der ersten (linken) Spalte.'},
    {name:'Archivarin Ada', farbe:'#a0522d', frage:'Was bedeutet FALSCH am Ende von SVERWEIS?', o:['genaue Übereinstimmung','ungefährer Wert','Fehler anzeigen'], e:'Mit FALSCH sucht Excel nur genaue Treffer.'}
  ],
  boss:{name:'Lord Nichtgefunden', titel:'Herrscher über #NV', farbe:'#b23a2e', hut:'zylinder', bauch:'#NV', extra:'umhang', schaden:2,
    intro:'Du suchst den Sieg? Hab ich in meiner ersten Spalte nicht gefunden. #NV! Hohoho!',
    angriff:['Spaltenindex 3: dreimal Pech!','Ungefähre Übereinstimmung? Ungefähr verloren!','Ich verweise dich … ins Abseits!','Suchkriterium: deine Schwäche. Gefunden!'],
    treffer:['Waaas? Das war nicht in meiner Matrix!','Autsch! Exakte Übereinstimmung!','Nein, nein, nein: #NV! #NV!'],
    sieg:'Suchkriterium … gefunden … oh nein … Der Weg zum Rechenturm … ist … frei …'} }

];
const ANZ_WELTEN=WELTEN.length;
WELTEN.push({ name:'Kalkulons Rechenturm', thema:'Alles zusammen', finale:true,
  story:'Ganz oben im Rechenturm wartet Lord Kalkulon – und Info.',
  farben:{boden:'#3d3b52',boden2:'#37354b',raster:'rgba(255,255,255,.05)',hind:'saeule',fluessig:'himmel'},
  formel:{aufgabe:'WENN die Summe von B2 bis B4 mindestens 10 ist, DANN „gerettet“, SONST „verloren“.', tokens:['=WENN(','SUMME(','B2:B4',')','>=','10',';','"gerettet"',';','"verloren"',')'], ablenker:['SUM(','>','B2;B4']},
  gegner:[], gegnerHP:5, tempo:74, maxGegner:0, npcs:[],
  boss:{name:'Lord Kalkulon', titel:'Herrscher der Zahlenwelt', farbe:'#3d2b5a', hut:'krone', bauch:'÷', extra:'umhang', kalkulon:true, schaden:2,
    intro:'Du bist also gekommen, WiKi. Wie rührend. Aber Gefühle kann man nicht berechnen – und was man nicht berechnen kann, das zählt nicht!',
    angriff:['Ich habe alles berechnet: Deine Chancen liegen bei null Komma nichts!','Mut geteilt durch null? #DIV/0!','Info gehört jetzt MIR! Mein Erbe rechnet perfekt – ohne Gefühle!','Ich runde dich ab – auf NULL!'],
    treffer:['Unmöglich! Das stand in keiner meiner Tabellen!','Was ist das für eine Formel?! Sie … hat Gefühl!','Ich … verrechne mich doch NIE!'],
    sieg:'ERROR … ERROR … Diese Formel ist … größer als jede Zahl …'} });

// Tabellen für den Bosskampf und Multiple-Choice-Fragen für den einfachen Modus
const EXTRA={
 'Die Zellwiese':{tabelle:{kopf:['A','B','C','D'],zeilen:[['3','5','2','?']]}, mc:[
  ['Wie heißt ein einzelnes Kästchen in Excel?','Zelle','Spalte','Blatt'],
  ['Womit werden Spalten bezeichnet?','mit Buchstaben','mit Zahlen','mit Farben'],
  ['Was bedeutet die Adresse C5?','Spalte C, Zeile 5','Zeile C, Spalte 5','5 Zellen in Spalte C'],
  ['Womit beginnt jede Formel?','=','#','?'],
  ['Wo sieht man die Formel einer Zelle?','in der Bearbeitungsleiste (fx)','in der Statusleiste','im Blattregister'],
  ['Wie heißt eine Excel-Datei?','Arbeitsmappe','Rechenheft','Zellbuch']]},
 'Die Dollar-Dünen':{tabelle:{kopf:['A','B','C','D'],zeilen:[['Artikel','Preis','Menge','Gesamt'],['Kaktuswasser','2','3','?']]}, mc:[
  ['Welches Zeichen steht in Excel für „mal“?','*','x','·'],
  ['Welches Zeichen steht in Excel für „geteilt“?','/',':','÷'],
  ['=A2+B2 wird von C2 nach C3 kopiert. Was steht dann in C3?','=A3+B3','=A2+B2','=B2+C2'],
  ['Welches Zeichen hält einen Bezug beim Kopieren fest?','$','€','#'],
  ['Mit welcher Taste setzt man schnell die $-Zeichen?','F4','F1','Entf'],
  ['A2 = 6 und B2 = 3. Was ergibt =A2*B2?','18','9','63']]},
 'Der Summenwald':{tabelle:{kopf:['A','B'],zeilen:[['Tag','Nüsse'],['Mo','4'],['Di','6'],['…','…'],['So','5'],['Summe','?']]}, mc:[
  ['Was macht die Funktion SUMME?','Zahlen addieren','Zellen zählen','den Durchschnitt bilden'],
  ['Was bedeutet der Doppelpunkt in B2:B8?','„bis“','„und“','„geteilt durch“'],
  ['Welche Schreibweise ist richtig?','=SUMME(B2:B6)','=SUMME B2:B6','=SUM(B2:B6)'],
  ['Was addiert =SUMME(B2;B6)?','nur B2 und B6','B2 bis B6','gar nichts'],
  ['Wie viele Zellen addiert =SUMME(A1:A4)?','4','2','5'],
  ['Mit welcher Schaltfläche fügt man schnell eine Summe ein?','AutoSumme (Σ)','Sortieren','Rückgängig']]},
 'Die Zählhöhlen':{tabelle:{kopf:['A','B','C'],zeilen:[['Kristall','Farbe','Leuchtet?'],['K1','lila','Ja'],['K2','blau','Nein'],['…','…','…'],['K8','rosa','Ja'],['Anzahl „Ja“','','?']]}, mc:[
  ['Was zählt die Funktion ANZAHL?','Zellen mit Zahlen','alle gefüllten Zellen','leere Zellen'],
  ['Was zählt ANZAHL2?','alle gefüllten Zellen','nur Zahlen','nur leere Zellen'],
  ['Welche Funktion zählt leere Zellen?','ANZAHLLEEREZELLEN','ANZAHL','SUMME'],
  ['Welche Funktion zählt nur die „Ja“-Einträge?','ZÄHLENWENN','ANZAHL2','SUMME'],
  ['Im Bereich stehen: 5 | Tom | 8 | (leer). Was ergibt ANZAHL?','2','3','4'],
  ['Wie schreibt man das Kriterium „größer als 5“?','">5"','>5','"5>"']]},
 'Die Kettensümpfe':{tabelle:{kopf:['A','B','C'],zeilen:[['Vorname','Nachname','Ganzer Name'],['Frosch','Ferdinand','?']]}, mc:[
  ['Was macht die Funktion TEXTKETTE?','Texte verbinden','Buchstaben zählen','Texte trennen'],
  ['Mit welchem Zeichen verbindet man Texte?','&','+','#'],
  ['A2 = „Anna“, B2 = „Berg“. Was ergibt =A2&B2?','AnnaBerg','Anna Berg','Anna&Berg'],
  ['Wofür steht " " in einer Formel?','für ein Leerzeichen','für eine leere Zelle','für einen Fehler'],
  ['Womit trennt man die Teile in TEXTKETTE?','mit ;','mit &','mit :'],
  ['Text in einer Formel steht immer …','in Anführungszeichen','in Klammern','in Großbuchstaben']]},
 'Das WENN-Wolkenschloss':{tabelle:{kopf:['A','B','C'],zeilen:[['Name','Punkte','Ergebnis'],['Wendolin','62','?']]}, mc:[
  ['Was steht bei der WENN-Funktion an erster Stelle?','die Prüfung','der Dann_Wert','der Sonst_Wert'],
  ['Wie schreibt man „mindestens 50“?','>=50','>50','=>50'],
  ['In A2 steht 12. Was ergibt =WENN(A2>10;"hoch";"niedrig")?','hoch','niedrig','12'],
  ['In B3 steht 18. Was ergibt =WENN(B3>18;"ja";"nein")?','nein','ja','18'],
  ['Welches Zeichen bedeutet „ungleich“?','<>','!=','><'],
  ['Warum steht "bestanden" in Anführungszeichen?','weil es Text ist','weil es eine Zahl ist','weil es eine Zelle ist']]},
 'Der Verweis-Vulkan':{tabelle:{kopf:['A','B','·','E','F','G'],zeilen:[['Nr','Preis','','Nr','Stein','Preis'],['102','?','','101','Basalt','3'],['','','','102','Obsidian','8'],['','','','103','Lavaglas','5'],['','','','104','Bimsstein','2']]}, mc:[
  ['Wofür benutzt man SVERWEIS?','um Werte in einer Tabelle nachzuschlagen','um Zahlen zu addieren','um Zellen zu zählen'],
  ['In welcher Spalte der Matrix sucht SVERWEIS?','in der ersten','in der letzten','in jeder'],
  ['Was bedeutet FALSCH am Ende von SVERWEIS?','nur genaue Treffer','ein ungefährer Wert','Fehler anzeigen'],
  ['Was bedeutet der Spaltenindex 3?','die 3. Spalte der Matrix','Spalte C','drei Treffer'],
  ['SVERWEIS zeigt #NV. Was heißt das?','Der Wert wurde nicht gefunden.','Es wurde durch 0 geteilt.','Die Zelle ist zu schmal.'],
  ['Warum schreibt man die Matrix oft mit $?','damit sie beim Kopieren nicht verrutscht','weil es Euro sind','damit Excel schneller rechnet']]},
 'Kalkulons Rechenturm':{tabelle:{kopf:['A','B','C'],zeilen:[['','Mut',''],['WiKi','4',''],['Info','3',''],['Freunde','5',''],['Ergebnis','','?']]}, mc:[
  ['In B2 bis B4 stehen 4, 3 und 5. Was ergibt =SUMME(B2:B4)?','12','3','435'],
  ['Mit welcher Funktion trifft Excel Entscheidungen?','WENN','SUMME','ANZAHL'],
  ['Welches Zeichen hält einen Zellbezug fest?','$','&','#'],
  ['Welche Funktion verbindet Texte?','TEXTKETTE','SVERWEIS','ANZAHL2'],
  ['Was zählt ZÄHLENWENN?','Zellen, die eine Bedingung erfüllen','alle Zellen','nur leere Zellen'],
  ['In welcher Spalte der Matrix sucht SVERWEIS?','in der ersten','in der letzten','in der mittleren'],
  ['Womit beginnt jede Formel – auch die stärkste?','=','Mut','#']]}
};
WELTEN.forEach(w=>{ const e=EXTRA[w.name]; w.formel.tabelle=e.tabelle; w.mc=e.mc.map(([f,...o])=>({f,o})); });

/* art = Aussehen und Verhalten. Reihenfolge der Liste „gegner“ je Welt: Die ersten beiden sind sofort da,
   die anderen kommen dazu, je mehr Magiebausteine gefunden sind. */
const GEGNER={
  schleim:{name:'#WERT!-Schleim', farbe:'#5ecb6b', dunkel:'#2f8f3b', text:'#WERT!', art:'hopsen', hp:1, tempo:1, schaden:1},
  kaefer:{name:'Makro-Käfer', farbe:'#6b5ca5', dunkel:'#3f3470', text:'MAKRO', art:'laufen', hp:1.2, tempo:0.9, schaden:1},
  fledermaus:{name:'Teilfledermaus', farbe:'#8a6bbf', dunkel:'#4a347a', text:'/0!', art:'flattern', hp:0.8, tempo:1.25, schaden:1},
  geist:{name:'Leerzellen-Geist', farbe:'#eef3fb', dunkel:'#9aa7b8', text:'leer', art:'schweben', hp:1, tempo:0.85, schaden:1},
  krabbe:{name:'Rundungskrabbe', farbe:'#ef7b56', dunkel:'#a8452a', text:'≈', art:'seitwaerts', hp:1.4, tempo:0.95, schaden:1},
  wurm:{name:'Zeilenwurm', farbe:'#f09aa8', dunkel:'#b65a6c', text:'123', art:'wurm', hp:1, tempo:0.95, schaden:1},
  igel:{name:'Dollar-Igel', farbe:'#c99a3a', dunkel:'#6e4a1c', text:'$', art:'sturm', hp:1.3, tempo:0.6, schaden:1},
  skorpion:{name:'Semikolon-Skorpion', farbe:'#b5533c', dunkel:'#6d2a20', text:';', art:'skorpion', hp:1.2, tempo:0.75, schaden:1, schuss:{farbe:'#c6ff5e',pause:2.8,weit:220}},
  spinne:{name:'Bezugsspinne', farbe:'#4b4a66', dunkel:'#22223a', text:'#BEZUG!', art:'spinne', hp:0.9, tempo:1.1, schaden:1},
  pflanze:{name:'Klammerpflanze', farbe:'#d8436b', dunkel:'#2f7d3a', text:'( )', art:'pflanze', hp:1.3, tempo:0, schaden:1, schuss:{farbe:'#ffb3d1',pause:2.3,weit:240}},
  irrlicht:{name:'Zirkel-Irrlicht', farbe:'#7ad7ff', dunkel:'#2b6fb0', text:'↻', art:'kreisen', hp:0.8, tempo:1.35, schaden:1},
  golem:{name:'Rauten-Golem', farbe:'#8f9bab', dunkel:'#4f5b6b', text:'####', art:'golem', hp:2.4, tempo:0.55, schaden:2},
  kroete:{name:'Zeilensprung-Kröte', farbe:'#7fae3c', dunkel:'#466a1c', text:'↵', art:'springen', hp:1.1, tempo:1, schaden:1},
  kopie:{name:'Kopierschleim', farbe:'#ff8fc0', dunkel:'#b83f7c', text:'STRG+C', art:'hopsen', hp:1, tempo:1, schaden:1, teilt:true},
  wolke:{name:'Textwolke', farbe:'#ffffff', dunkel:'#8fa6c8', text:'"abc"', art:'wolke', hp:1, tempo:0.9, schaden:1, schuss:{farbe:'#ffe066',pause:2.6,weit:230}},
  flamme:{name:'#NAME?-Flamme', farbe:'#ff8a2b', dunkel:'#c92a2a', text:'#NAME?', art:'flackern', hp:1, tempo:1.1, schaden:1}
};

/* Nahkampf: Schwert = ausgewogen, Axt = viel Schaden und kurz, Speer = weniger Schaden und lang */
const WAFFENARTEN={
  s:{name:'Schwert', was:'ausgewogen', cool:0.32, breite:30, stufen:[
    {name:'Holzschwert', schaden:1, reichweite:26, farbe:'#b07a3c'},
    {name:'Eisenschwert', schaden:2, reichweite:30, farbe:'#c8d2dc'},
    {name:'Kristallschwert', schaden:3, reichweite:33, farbe:'#8ff0e2'},
    {name:'Formel-Klinge', schaden:4, reichweite:36, farbe:'#ffd23f'}]},
  a:{name:'Axt', was:'viel Schaden, kurze Reichweite', cool:0.4, breite:42, stufen:[null,
    {name:'Eisenaxt', schaden:3, reichweite:21, farbe:'#c8d2dc'},
    {name:'Kristallaxt', schaden:4.5, reichweite:23, farbe:'#8ff0e2'},
    {name:'Formel-Axt', schaden:6, reichweite:25, farbe:'#ffd23f'}]},
  p:{name:'Speer', was:'weniger Schaden, große Reichweite', cool:0.34, breite:24, stufen:[null,
    {name:'Eisenspeer', schaden:1.5, reichweite:50, farbe:'#c8d2dc'},
    {name:'Kristallspeer', schaden:2.5, reichweite:55, farbe:'#8ff0e2'},
    {name:'Formel-Speer', schaden:3.5, reichweite:60, farbe:'#ffd23f'}]}
};
/* Fernkampf (Taste F): felder = Reichweite in Spielfeldern */
const FERNKAMPF=[
  {name:'Bogen', icon:'🏹', kurz:'Bogen', schaden:1, felder:3, cool:1.1},
  {name:'Feuerball', icon:'🔥', kurz:'Feuer', schaden:2, felder:4, cool:1.65, farben:['#fff3bf','#ff9f1c','#e8394a']},
  {name:'Feuerball II', icon:'🔥', kurz:'Feuer', schaden:3, felder:5, cool:1.65, farben:['#ffffff','#ffd43b','#ff6b00']},
  {name:'Feuerball III', icon:'🔥', kurz:'Feuer', schaden:4, felder:6, cool:1.65, farben:['#ffffff','#74c0fc','#1c6fe0']},
  {name:'Feuerball IV', icon:'🔥', kurz:'Feuer', schaden:5, felder:7, cool:1.65, farben:['#ffffff','#d0a2ff','#8a3ffc']}
];
const RUNDUM_COOL=5;
/* preise: ein Wert je Stufe. feld = Name im Spielstand */
const SHOP=[
  {gruppe:'⚔️ Waffen', id:'s', feld:'waffe', preise:[50,75,100]},
  {gruppe:'⚔️ Waffen', id:'a', feld:'axt', preise:[60,80,105]},
  {gruppe:'⚔️ Waffen', id:'p', feld:'speer', preise:[60,80,105]},
  {gruppe:'🎯 Schießen und Können', id:'fern', feld:'fern', preise:[55,70,90,110]},
  {gruppe:'🎯 Schießen und Können', id:'rundum', feld:'rundum', preise:[85], name:'Rundumschlag', icon:'🌀', text:'WiKi dreht sich einmal und trifft alle Gegner ringsum. Taste R, lädt 5 Sekunden.'},
  {gruppe:'🎯 Schießen und Können', id:'wasser', feld:'wasser', preise:[75], name:'Wasserläufer', icon:'🌊', text:'Damit läufst du über Wasser, Sumpf, Lava und Himmel.'},
  {gruppe:'🎒 Vorräte', id:'leben', name:'Extraleben', icon:'💚', preis:40, text:'+1 Leben'},
  {gruppe:'🎒 Vorräte', id:'herz', name:'Herzcontainer', icon:'❤️', preis:30, text:'+1 Herz Maximum'},
  {gruppe:'🎒 Vorräte', id:'rolle', name:'Hinweis-Schriftrolle', icon:'📜', preis:15, text:'zeigt im nächsten Bosskampf die Position eines Bausteins'}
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
