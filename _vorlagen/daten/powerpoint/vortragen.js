module.exports={
quiz:{titel:'Vortragen – Quiz',ueberschrift:'Dein Auftritt',intro:'<p>Die Folien sind fertig. Jetzt kommt es auf dich an! Weißt du, wie ein guter Vortrag gelingt?</p>',
 mc:[
  {f:'Was bedeutet „frei sprechen“?',o:['In eigenen Sätzen erzählen, ohne abzulesen','Alles wörtlich auswendig aufsagen','Ohne Folien reden','So schnell wie möglich reden'],e:'Die Stichpunkte helfen dir, die Sätze machst du <b>selbst</b>.'},
  {f:'Auf der Folie steht „12 Räume“. Wie trägst du das vor?',o:['„In der Villa gehst du durch zwölf gruselige Räume.“','„12 Räume.“','„Das steht ja auf der Folie.“','Du sagst nichts dazu.'],e:'Mach aus dem Stichpunkt einen <b>ganzen Satz</b>.'},
  {f:'Was schreibst du auf deine Kärtchen?',o:['Wenige Stichpunkte','Den ganzen Vortrag','Nur deinen Namen','Die Noten der anderen'],e:'Ganze Texte verführen zum <b>Ablesen</b>.'},
  {f:'Wohin schaust du beim Vortrag?',o:['Ins Publikum','Auf die Leinwand','Auf den Boden','Aus dem Fenster'],e:'Mit <b>Blickkontakt</b> hören dir alle besser zu.'},
  {f:'Wo stehst du am besten?',o:['Neben dem Bild, zum Publikum gedreht','Mitten vor dem Bild','Mit dem Rücken zum Publikum','Hinter der Tür'],e:'So sehen alle die Folie <b>und</b> dich.'},
  {f:'Wie übst du am besten?',o:['Laut, erst allein und dann vor anderen','Leise im Kopf','Gar nicht, das macht locker','Nur die Folien anschauen'],e:'Nur wer <b>laut</b> übt, merkt, wo es noch hakt.'},
  {f:'Welchen Teil darfst du auswendig lernen?',o:['Den ersten Satz','Den ganzen Vortrag','Die Folien-Nummern','Nichts'],e:'Ein sicherer <b>erster Satz</b> hilft gegen Aufregung.'}],
 zuordnung:[
  {titel:'Körpersprache',text:'Was ist gemeint?',paare:[['Gestik','Bewegung der Hände'],['Mimik','Gesichtsausdruck'],['Blickkontakt','ins Publikum schauen'],['Position','neben dem Bild stehen'],['Betonung','Wichtiges deutlicher sagen']]},
  {titel:'Aufbau',text:'Was gehört in welchen Teil?',paare:[['Anfang','begrüßen und Thema nennen'],['Mitte','Inhalte erklären'],['Schluss','danken und Fragen beantworten'],['Vorher','laut üben'],['Erster Satz','auswendig können']]}],
 frei:[
  {typ:'text',titel:'Fachwort',text:'Wie heißt das Fachwort für die Bewegungen der Hände beim Sprechen?',loesung:['Gestik','die Gestik','Gesten'],tipp:'Beginnt mit „Ges…“.',e:'<b>Gestik</b>.'},
  {typ:'text',titel:'Noch ein Fachwort',text:'Und wie heißt der Ausdruck deines Gesichts?',loesung:['Mimik','die Mimik'],tipp:'Fünf Buchstaben, beginnt mit M.',e:'<b>Mimik</b>.'},
  {typ:'text',titel:'Zeit planen',text:'Du hast 10 Minuten. Anfang und Schluss brauchen je 1 Minute. Wie viele Minuten bleiben für die Mitte?',loesung:['8','acht','8 Minuten','8 min'],tipp:'10 minus 2.',e:'10 − 1 − 1 = <b>8</b> Minuten.'},
  {typ:'text',titel:'Zeit pro Folie',text:'Für 4 Folien hast du 8 Minuten. Wie viele Minuten bleiben für jede Folie?',loesung:['2','zwei','2 Minuten','2 min'],tipp:'8 geteilt durch 4.',e:'8 : 4 = <b>2</b> Minuten.'},
  {typ:'text',titel:'Was machst du zuerst?',text:'Der Beamer läuft, alle schauen dich an. Du nennst dein Thema, aber davor sagst du … (ein Wort)',loesung:['Hallo','Guten Morgen','Guten Tag','Begrüßung','Servus','Grüß Gott','Hi'],tipp:'So beginnst du jedes Gespräch.',e:'Zuerst kommt die <b>Begrüßung</b>.'}]},
spiel:{titel:'WiKi on Stage – Vortragen',engine:'buehne',modus:'frage',ueberschrift:'WiKi on Stage: Vortragen',
 intro:'<p>WiKi steht auf der Bühne! <b>Stell dich unter die richtige Antwort und sag sie ins Mikrofon</b>, bevor das Publikum unruhig wird. Vorsicht, Papierkugeln!</p>',
 levels:[
  {titel:'Frei sprechen',tempo:85,zeit:45,pause:4.4,ziel:'Erzählen statt ablesen.',schritte:[
   {frage:'Auf den Kärtchen stehen …',r:'Stichpunkte',f:['Romane','Witze'],t:'Wenige Stichpunkte reichen.'},
   {frage:'Du sprichst in …',r:'ganzen Sätzen',f:['Stichpunkten','Reimen'],t:'Aus Stichpunkten werden Sätze.'},
   {frage:'Was liest du NICHT vor?',r:'Folientext',f:['Kärtchen-Idee','ein Zitat'],t:'Lesen kann das Publikum selbst.'},
   {frage:'Der Star ist …',r:'du',f:['die Folie','der Beamer'],t:'Die Folie hilft dir nur.'}]},
  {titel:'Körpersprache',tempo:95,zeit:36,pause:3.7,ziel:'Blick, Hände, Gesicht und Platz.',schritte:[
   {frage:'Du schaust …',r:'ins Publikum',f:['zur Decke','zur Leinwand'],t:'Blickkontakt!'},
   {frage:'Hände zeigen, wie hoch etwas ist:',r:'Gestik',f:['Mimik','Physik'],t:'Gestik = Hände.'},
   {frage:'Ein Lächeln gehört zur …',r:'Mimik',f:['Gestik','Technik'],t:'Mimik = Gesicht.'},
   {frage:'Du stehst …',r:'neben dem Bild',f:['vor dem Bild','im Flur'],t:'So sehen alle die Folie.'}]},
  {titel:'Vorbereitung',tempo:105,zeit:29,pause:3.2,ziel:'Üben macht sicher.',schritte:[
   {frage:'Zuerst übst du …',r:'allein',f:['gar nicht','im Schlaf'],t:'Dann vor anderen.'},
   {frage:'Danach übst du vor …',r:'Freunden',f:['dem Drucker','niemandem'],t:'Familie oder Freunde geben Tipps.'},
   {frage:'Beim Üben misst du …',r:'die Zeit',f:['das Bild','den Puls'],t:'So passt der Vortrag in die Zeit.'},
   {frage:'Auswendig lernst du …',r:'den 1. Satz',f:['alles','nichts'],t:'Das hilft gegen Aufregung.'}]},
  {titel:'Der große Auftritt',tempo:115,zeit:23,pause:2.8,ziel:'Vom ersten bis zum letzten Satz.',schritte:[
   {frage:'Am Anfang: begrüßen und …',r:'Thema nennen',f:['Tschüss sagen','aufräumen'],t:'Alle sollen wissen, worum es geht.'},
   {frage:'In der Mitte …',r:'erklären',f:['begrüßen','danken'],t:'Da kommen die Inhalte.'},
   {frage:'Du verlierst den Faden. Was hilft?',r:'Kärtchen',f:['weglaufen','lauter reden'],t:'Kurz nachschauen ist erlaubt.'},
   {frage:'Am Schluss: danken und …',r:'Fragen?',f:['Licht aus','nochmal alles'],t:'Zeit für Fragen lassen.'}]}]}};
