<p align="center"><img src="icons/icon.svg" width="88" alt=""></p>

<h1 align="center">Umlaut</h1>

<p align="center">Deutsche Grammatik üben, von A1 bis C1. Ziel ist die Grammatik, die du für TDN 4 im TestDaF brauchst.</p>

<p align="center"><a href="README.md">中文</a> · <a href="README.en.md">English</a> · <b>Deutsch</b></p>

<p align="center"><a href="https://tantian2005.github.io/Umlaut/"><b>Umlaut öffnen</b></a></p>

![Lernpfad, Erklärung zu einer Antwort und Statistik](.github/screenshots/app-en.png)

Umlaut ist eine kostenlose Web-App für den Browser auf Computer, Tablet und Handy. Du brauchst kein Konto, es gibt keine Werbung, und vom Startbildschirm aus funktioniert die App auch offline. Die Oberfläche gibt es auf Chinesisch und Englisch, nicht auf Deutsch. Auch Grammatikerklärungen, Lösungshinweise und Übersetzungen erscheinen in der gewählten Sprache.

## Funktionen

- **Lernpfad:** 51 Einheiten mit 2229 Übungen, geordnet von A1 bis C1. Am Anfang stehen Auswahl- und Zuordnungsaufgaben, dann folgen Lücken und Satzbau, am Ende Übersetzungen und Umformungen.
- **Einstufungstest:** Du wählst dein ungefähres Niveau, beantwortest höchstens 24 Fragen und beginnst im passenden Kapitel.
- **Erklärungen:** Zu jeder Übung gibt es eine Erklärung. Bei Auswahlaufgaben erfährst du auch, warum die anderen Optionen falsch sind.
- **Flexible Bewertung:** Bei Übersetzungen zählt jede korrekte Wortstellung. Die App erkennt Tippfehler, falsche Endungen sowie überflüssige und fehlende Wörter.
- **Wiederholung in Abständen:** Falsch gelöste Aufgaben kommen nach 1, 3, 7 und 16 Tagen wieder, richtig gelöste nach 3, 10, 30 und 90 Tagen.
- **Schwachstellen:** Du siehst deine Trefferquote nach Aufgabentyp und Einheit und kannst häufige Fehler gezielt nach Kategorie üben.
- **Diktat:** Rund 1750 Sätze, in normalem oder langsamem Tempo vorgelesen. Wenn du gerade nichts hören kannst, tippst du auf „No audio“ und bekommst eine andere Aufgabe. Dein Gerät braucht dafür eine deutsche Stimme.
- **Wortschatz und Nachschlagen:** 542 Wörter, alle aus den Übungssätzen, dazu Wortkarten. Nachschlagen kannst du Adjektivendungen, Präpositionen, Verben mit Präposition, Konnektoren und Passiversatzformen.
- **TestDaF-Probe:** Sie wird nach C1.1 freigeschaltet und hat 30 Aufgaben in 30 Minuten. Danach siehst du dein Ergebnis für jeden Teil und welche Einheiten du wiederholen solltest.

## Inhalt

Die Kapitel orientieren sich an den Kursstufen des Goethe-Instituts. A1 und A2 behandeln nur die Grundlagen, die du vor B1 brauchst. Jedes Kapitel endet mit einem Test aus 15 Aufgaben. Du hast 4 Herzen und verlierst bei jedem Fehler eins. Sind alle weg, hast du nicht bestanden.

| Kapitel | Thema | Einheiten | Übungen |
|---|---|---|---|
| A1 | Erste Schritte | 4 | 146 |
| A2 | Alltag | 4 | 141 |
| B1.1 | Grundlagen festigen | 8 | 379 |
| B1.2 | Sätze erweitern | 8 | 350 |
| B2.1 | Argumentieren & vermuten | 9 | 380 |
| B2.2 | Schriftsprache | 8 | 336 |
| C1.1 | Wissenschaftssprache | 5 | 250 |
| C1.2 | TestDaF-Schreiben | 5 | 247 |

Es gibt Auswahl, Lückensätze, Satzbau, Zuordnung, Übersetzung, Umformung, Fehlersuche, Lückentexte und Diktat. Die Diktate sind in den Zahlen oben nicht enthalten. Wenn du es schwerer magst, schalte in den Einstellungen „Advanced mode“ ein: Ab B1 werden dann ab der dritten Lektion jeder Einheit alle Satzbauaufgaben zu Übersetzungen, und es gibt mehr Diktate.

## Auf dem Handy installieren

1. Öffne <https://tantian2005.github.io/Umlaut/> im Browser deines Handys.
2. Wähle im Teilen-Menü oder im Browsermenü „Zum Home-Bildschirm“ oder „Zum Startbildschirm hinzufügen“.
3. Öffne die App einmal vom Startbildschirm aus. Danach funktioniert sie auch ohne Internet.

## Dein Lernstand

Dein Lernstand wird nur in deinem Browser gespeichert. Es gibt kein Konto und keine Kopie auf einem Server. Wenn du die Browserdaten löschst, ist er weg. Exportiere ihn deshalb ab und zu unter „Settings → Data“. Chrome und Edge auf dem Computer können ihn auch automatisch in einer lokalen Datei sichern.

Für den Wechsel auf ein anderes Gerät zeigst du auf dem alten Gerät den QR-Code an und scannst ihn mit dem neuen, oder du gibst den vierstelligen Code ein. Mit Internetverbindung wird der Lernstand verschlüsselt und über den öffentlichen Dienst ppng.io direkt an das andere Gerät übertragen. Der Dienst speichert nichts. Ohne Internet zeigt die App stattdessen mehrere QR-Codes in einer Schleife. Die Lernstände beider Geräte werden zusammengeführt, keiner überschreibt den anderen.

## Entwicklung

Die App besteht aus reinem JavaScript und kommt ohne Build-Schritt aus. Zum Öffnen genügt ein Doppelklick auf `index.html`. Für den Offline-Modus brauchst du einen lokalen Server:

```
python -m http.server 8767
```

Öffne dann <http://localhost:8767>.

| Pfad | Inhalt |
|---|---|
| `js/app.js` | Routing und Seiten |
| `js/lesson.js` | Ablauf der Übungen und Bewertung |
| `js/store.js` | Lernstand und Wiederholungsabstände |
| `js/sync.js`, `js/backup.js` | Übertragung per QR-Code, automatische Sicherung |
| `js/i18n.js` | Texte der Oberfläche |
| `js/data/` | Kapitel, Grammatikerklärungen, Übungen und Wortschatz, die englischen Inhalte liegen in `en/` |
| `css/app.css` | Gestaltung |
| `sw.js` | Offline-Cache |
| `tests.html`, `tools/` | Testseite, statische Prüfung und automatische Tests |

### Übungen hinzufügen

Jede Übung steht in einer Zeile, zum Beispiel:

```
c Satz mit ___. | richtige Antwort | falsche Option | falsche Option | falsche Option # Erklärung
i Satz mit ___. | Antwort;weitere akzeptierte Antwort | Hinweis # Erklärung
o Bedeutung auf Chinesisch | Deutscher Satz. | andere Wortstellung # Erklärung
```

Die übrigen Aufgabentypen und das Format der englischen Inhalte sind in den Kommentaren in [`js/data/dsl.js`](js/data/dsl.js) beschrieben. Fertige Beispiele findest du in [`js/data/bank-a.js`](js/data/bank-a.js).

### Tests

Öffne `tests.html` im Browser. Oben sollte「全部通过」stehen („alles bestanden“, die Testseite ist auf Chinesisch). Die Tests verändern deinen echten Lernstand nicht. Die Prüfungen auf der Kommandozeile brauchen Playwright und den lokalen Server von oben:

```
node tools/lint.js
node tools/run-tests.js
```

Mit `--full` werden alle Übungen geprüft. GitHub Actions prüft Pull Requests und den Branch `main`. Wenn du App-Dateien änderst, erhöhe die Versionsnummer von `CACHE` in `sw.js` um 1, sonst behalten Nutzerinnen und Nutzer die alten Dateien. Wenn sich die Zahl der Übungen ändert, aktualisiere alle drei READMEs. Die automatischen Tests vergleichen die Zahlen.
