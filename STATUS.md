## 29.12.2026: Design-Runde
- „Text kopieren“ mit Ring und Haken, der Pflichtfeld-Zähler gleitet statt zu springen (`feinschliff.js`, eigene Einblendungen der Seite bleiben). Warum: Der Rest war seit 28.12. schon nach den Regeln gebaut.
- Geprüft: Mac (headless Chrome, 390 px, erfundene Daten, Schreibzugriffe gesperrt), keine JS-Fehler. Offen: nicht am iPhone geprüft.

## 22.12.2026 abends: Lebender Hintergrund
- Neu: `szene.js` (gemeinsamer Baustein aus `_gemeinsam`), Motiv: goldene Unschärfekreise über den Höhenlinien. Warum: Julius wollte alle Apps und Websites schöner, mit Animation im Hintergrund; jede soll ein eigenes, passendes Motiv haben.
- 30 Bilder pro Sekunde, Pause beim Scrollen und im Hintergrund, Standbild bei „Bewegung reduzieren“. Warum: Akku und Lesbarkeit.
- Geprüft am Mac (headless, hell und dunkel, erfundene Daten). Nicht geprüft: iPhone, Akkuverbrauch, angemeldete Ansicht mit echten Daten.

# Wildner Visuals, Stand der Website

Live: https://wildner-visuals.github.io/wildner-visuals/
Aufbau: eine Seite (`index.html`) mit Stil und Skript darin, dazu `agb.html`. Kein Bauschritt, kein Service Worker.

## 22. Dezember 2026: Film erst nach Antippen
- Der Film oben lädt erst nach „Film abspielen“; vorher geht keine Verbindung zu YouTube (youtube-nocookie). Neutraler Platzhalter statt Vorschaubild.
- Warum: Julius hat so entschieden (Datenschutz). Ersetzt den automatischen Start vom 18. Dezember.
- Offen: Ton-Start am echten iPhone prüfen (notfalls „Ton an“ antippen). Impressum und Datenschutz unverändert.

## 22. Dezember 2026: tiefe Prüfung
- Behoben: Am Computer waren „Bearbeitung“, „Holz“ und „Kontakt“ verrutscht (der Link „Zur Startseite“ belegte eine Spalte).
- Neu: „Zurück“ am Handy schließt erst das große Foto. Kopieren beim Teilen zeigt ein Häkchen. AGB-Seite hat eine Beschreibung; Rechtstext unverändert.
- Offen: Impressum und Datenschutzerklärung fehlen weiter; unbenutzte große JPG-Originale liegen im Repo (nichts gelöscht).

## 18. Dezember 2026: Logo-Einflug länger und weicher (live, freigegeben)

- `logo.css`: Einflug 2,4 s statt 1 s mit weichem Anlauf, kürzerer Weg; Linien, Blende und Buchstaben langsamer; alles steht nach rund 4,6 s.
- Warum: Julius gefällt der Einflug, aber das Logo war „bumm, auf einmal da“.
- Offen: flüssige Bewegung am echten Handy noch nicht geprüft.

## 18. Dezember 2026: Film mit Ton, ohne Drumherum

- Film startet mit Ton, wo der Browser es erlaubt, sonst beim ersten Antippen. Warum: Browser (vor allem am Handy) sperren Ton ohne Antippen.
- YouTube-Leisten liegen außerhalb des Ausschnitts, Untertitel werden abgeschaltet.
- Offen: am echten Handy testen. Falls Werbung kommt oder der Ton hakt: Originaldatei von Julius direkt einbinden.

## 18. Dezember 2026: Kurze Startseite, Rubriken einzeln

- Start: Logo, Film, zwei gegenläufige Fotostreifen, Rubrik-Kacheln. Jede Rubrik (Galerie, Foto & Video, Bearbeitung, Apps, Holz, Kontakt) öffnet als eigene Ansicht (`ansichten.js`, `ansichten.css`), Adresse mit `#name`, Zurück-Taste geht.
- Laser graviert jetzt das Logo mit Schriftzug statt „WV“.
- Warum: Die Seite war zu lang (Julius). Er hat direkte Veröffentlichung verlangt und prüft auf der öffentlichen Seite.
- Offen: ausführlichere Texte je Rubrik (bisher nur die vorhandenen, nichts erfunden); Prüfung am echten Handy.

## 18. Dezember 2026: Logo (live, freigegeben)

Das neue Logo (W mit Blende) oben links und groß im Startbereich, dort mit Einflug-Animation. `logo.css`, `logo.svg` (aus dem Bildschirmfoto nachgezeichnet), Schrift Montserrat.
- Warum: Julius hat sich das Logo erstellen lassen und will es animiert auf der Seite.
- Offen: Originaldatei des Logos; App-Symbol, Favicon und Teilen-Bild zeigen noch das alte „WV“.

## 18. Dezember 2026: Grafik und Bewegung (live, von Julius freigegeben)

Neue Dateien `effekte.css` und `effekte.js`.
- Sucher-Rahmen um den Film, Filmstreifen nach der Galerie, Galeriebilder kommen nacheinander, gezeichnete Symbole, Schnitt-Zeitleiste, Laser-Gravur auf Holz, Fortschrittslinie oben.
- Warum: Die Seite soll cooler und ansprechender wirken (Julius). Alle Motive kommen aus Foto, Schnitt und Holz; keine erfundenen Zahlen oder Bilder.
- Offen: Am echten Handy noch nicht geprüft.

## 18. Dezember 2026: Galerie nur Fotos

- Die zwei Filme und der Filter „Filme“ sind aus der Galerie raus. Warum: In der Galerie sollen nur Fotos sein (Julius). Der Film im Startbereich und die Laser-Schleife bei „Holz“ bleiben.

## 18. Dezember 2026: Film zuerst

- „Warum ich filme“ steht in der Startbühne und läuft beim Aufruf stumm an, Ton per Knopf (Browser erlauben keinen Ton ohne Tippen). Warum: Besucher sollen sofort gefangen werden (Wunsch von Julius).
- Der eigene Film-Abschnitt weiter unten ist weg, die Diashow liegt weich hinter dem Film.
- Abschnitte mit Wechselgrund, größeren Überschriften und Karten.
- Offen: YouTube wird jetzt schon beim Öffnen geladen, die Datenschutzerklärung fehlt weiterhin.

## 17. Dezember 2026: Anfrage, Filter, Bilder zuerst

### Neu
- **Anfrage-Formular** (Name, Art, Wunschtermin, Ort, Nachricht). Es baut eine fertige Mail und öffnet das Mailprogramm. Warum so: kein Server, keine gespeicherten Daten, und jeder sieht vor dem Absenden, was verschickt wird. Der Text lässt sich kopieren, falls kein Mailprogramm eingerichtet ist. Der Wunschtermin ist ein freies Feld, weil viele nur einen Zeitraum kennen.
- **Galerie-Filter** mit Anzahl: Natur, Menschen, Stadt & Architektur, Unterwegs, Von oben, Details, Filme. Jedes Bild steht in genau einer Kategorie, damit die Zahlen aufgehen. Die Großansicht blättert nur in der gewählten Kategorie.
- Jedes Bild hat eine echte Beschreibung statt „Galeriefoto 12“, für Vorleseprogramme und als Text in der Großansicht.

### Behoben
- Galerie blieb auf dem Handy im Querformat unsichtbar: Sie blendete erst ein, wenn 12 Prozent von ihr zu sehen waren, dafür war sie zu hoch.
- Ein Tippen auf den Schriftzug oben führte nicht zum Seitenanfang, weil das Ziel im mitlaufenden Kopf lag.
- Die Galerie wurde bei jeder Größenänderung neu aufgebaut, auch wenn am Handy nur die Adressleiste verschwand. Jetzt nur noch bei neuer Breite.
- Bilder waren nicht mit der Tastatur erreichbar, und hinter der Großansicht ließ sich die Seite bedienen.
- Die letzte Reihe konnte bei wenigen Bildern riesig werden.
- AGB, Abschnitt 9: „haste“ zu „hafte“ berichtigt (Tippfehler). Inhalt sonst unverändert.

### Gestaltung
- Die Galerie steht direkt nach dem Startbild und nutzt die volle Breite auf ruhigem Grund. Das Startbild reicht bis unter den Kopf. Warum: Die Bilder sollen zuerst wirken.
- Der Goldton bleibt als Markenfarbe, aber nur noch als feine Linie. Große Flächen und Knöpfe sind cremefarben, damit sie den Bildern keine Farbe wegnehmen.
- Der bewegte Hintergrund wird verschoben statt ständig neu gezeichnet, das spart Rechenzeit.

### Neue Bilder eintragen
In `index.html` eine `figure` mit `data-ar` (Breite geteilt durch Höhe) und `data-kat` (`natur`, `menschen`, `stadt`, `unterwegs`, `oben`, `details`) ergänzen. Die Anzahl rechnet die Seite selbst.

### Offen
- Impressum und Datenschutzerklärung fehlen noch.
- Suchmaschinen sind weiterhin ausgeschlossen (`noindex`).
- Schriften kommen von Google, der eingebettete Film von YouTube.

## 18. Dezember 2026: Apps-Grafik (live, freigegeben)

- Kachel „Indie-Apps“ mit Code-Regen und Ringen; Apps-Ansicht mit wandernden Namen und 13 Karten (Titel, Kurzbeschreibung), ohne „Beta-Testphase“. `apps.js`, `apps.css`.
- Warum: Julius will auch hier ein Bild wie bei den anderen Kacheln und alle Apps sehen.
- Weggelassen: Für dich, Unterstützung, Anouk-App, Lougenuss-Cockpit, Lager (privat oder intern). Verlinkt nur die drei bisher verlinkten.
- Offen: Prüfung am echten Handy.

## 18. Dezember 2026: Apps-Texte geheimnisvoller (live)

- Kurzbeschreibungen aller 13 Apps neu, nur die Sätze.
- Warum: Julius will sie cooler und mysteriöser; direkt live verlangt.

## 21.12.2026 Feinschliff-Durchgang
- Knöpfe reagieren beim Antippen, sauberere Überschriften, sichtbarer Tastaturfokus; wo vorhanden: Support/Account scrollen mit statt zu verdecken, Anmelde-Tor in App-Farbe mit Symbol. Warum: Julius wollte alle Apps schöner und feiner. Geprüft: Mac (headless, erfundene Daten), nicht am iPhone.

## 28. Dezember 2026: Designregeln (live, von Julius freigegeben)

Zweig `entwurf-regeln-2026-12-28`, neue Datei `regeln.css`. Warum: Julius wollte die Regeln vom 27. und 28. Dezember auf die Seite angewendet haben.
- Dritte Farbe Türkis nur für Anfragen, ein Wort und den Laserpunkt; Farben und Verläufe in OKLCH; Tiefe ohne Schatten; weiche Ränder an den Laufbändern; Fortschrittsbalken und Haken im Formular; Höhen passend für Safari; Kanal-Links am Computer mittig (Altfehler).
- Geprüft: Handy 390 px und Computer 1440 px (headless Chrome) ohne Überlauf, Formular mit Testdaten. Nicht am iPhone geprüft.
- Zusatz: Filmstreifen blenden links und rechts ein und aus (Wunsch Julius).
- Julius sieht sich Änderungen an der Website nur öffentlich an. Offen: seine Rückmeldung zu Türkis, Prüfung am iPhone.
