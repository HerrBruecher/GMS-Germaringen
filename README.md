# Lernspiele – Mittelschule Germaringen

Sammlung von HTML-Lernspielen und Quizzen, veröffentlicht über GitHub Pages.

- Startseite: `index.html` (Übersicht aller Bereiche)
- Jeder Bereich hat einen eigenen Unterordner mit eigener `index.html`, z. B. `excel/`
- Jedes Spiel ist eine einzelne, eigenständige HTML-Datei (handyoptimiert, keine Schülerdaten)
- Dateinamen: Kleinbuchstaben, ohne Umlaute und Leerzeichen, Bindestriche statt Leerzeichen

## Vorlagen (`_vorlagen/`)

Die Quizze und Retro-Spiele im Ordner `excel/` werden aus Bausteinen erzeugt:
`formel.js` (Mini-Formelrechner), `quiz.html`, `spiel.html` (Spielkern mit WiKi),
`engines/` (invaders, asteroids, snake, flappy, jump, catcher) und `daten/` (Inhalte je Bereich).
Neu erzeugen: `node _vorlagen/build.js`

Das 3D-Museum `pixel-und-vektorgrafiken/wiki-museum.html` entsteht aus `_vorlagen/museum/`:
`daten.js` (alle Texte, Fragen, Lösungen), `vektorbilder.py` und `bilder_bauen.py` (Gemälde), `welt.js`, `figuren.js`, `kleidung.js` (Shop), `lernraum.js` (Tafeln im Lernraum), `kalkulon.js`,
`aufgaben.js`, `spiel.js`. Neu bauen: `bash _vorlagen/museum/bauen.sh`. 3D-Technik: three.js (MIT-Lizenz), in der Datei enthalten.
