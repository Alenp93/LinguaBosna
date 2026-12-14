# Prompts – Lern-Tagebuch

## Prompt 1: Konzept definieren

```text
Ich möchte auf LinguaBosna ein Lern-Tagebuch einbauen: Lernende schreiben jeden Tag
ein paar einfache Sätze auf Bosnisch. Leitfragen helfen dabei, und die Einträge
werden gespeichert.

In dieser Session entsteht NUR das Konzept. Kein HTML/CSS/JS, keine Datendateien,
keine Änderung an bestehenden Seiten.

Lies zuerst:
- Doku/Workflows/WORKFLOW_Lernen.md
- Code/LB_fortschritt.js
- Code/4_Lernen/lernen-uebersicht.html und eine Übung, z. B. lernen-satzbau.html
- Code/1_Startseite/LB_93_Datenschutz.html, Abschnitt 11

Fest vorgegeben:
- Statische Seite auf GitHub Pages: kein Backend, kein Konto, keine kostenpflichtigen
  Dienste.
- Deshalb keine automatische Korrektur, auch keine KI.
- Die Texte bleiben auf dem Gerät: nichts senden, nichts an die Statistik
  (GoatCounter), nichts in die Adresszeile.
- Gut auf dem Handy nutzbar.

Diese Fragen soll das Konzept beantworten:
1. Ablauf: Wie sieht ein Tag aus (öffnen, Leitfrage, schreiben, speichern), und wie
   lange dauert er?
2. Schreibhilfen ohne Korrektur: Satzanfänge, Beispielsatz, Wortbank, Link ins
   Wörterbuch, Checkliste zur Selbstkontrolle. Was davon, für welches Niveau?
3. Leitfragen: Niveaus (Vorschlag: zum Start A1–B1), Themen, Anzahl pro Tag,
   täglicher Wechsel ohne Server, andere Frage wählbar? Datenformat und nötige Menge.
4. Sprachliche Stolpersteine: männliche und weibliche Form (bio sam / bila sam),
   č ć ž š đ auf deutscher Tastatur.
5. Speicherung: eigener Speicher-Key oder Teil von linguabosna.fortschritt
   („Lernfortschritt löschen“ entfernt heute den ganzen Key), ein oder mehrere
   Einträge pro Tag, nachträglich bearbeiten, Entwurf automatisch sichern.
6. Datenverlust: Browserdaten gelöscht, neues Handy, privater Modus. Prüfe auch die
   Safari-Regel, die Website-Speicher nach 7 Tagen Safari-Nutzung ohne Besuch der
   Seite löschen kann. Export und Import als Datei?
7. Datenschutz: Tagebuchtexte können sehr persönlich sein. Der Satz „Es entstehen
   dabei keine personenbezogenen Daten“ passt dann nicht mehr ohne Weiteres. Was muss
   auf der Datenschutzseite stehen? Einzeln und komplett löschen, Hinweis für
   geteilte Geräte (Familie, Kinder).
8. Rückblick und Motivation: frühere Einträge als Liste oder Kalender; Serie oder
   Zähler ja oder nein, ohne Druck zu erzeugen.
9. Einordnung: Karte im Lernen-Bereich oder eigener Menüpunkt, Name (deutsch und
   bosnisch), welche Dateien entstehen und wohin.
10. Umfang: Was gehört in Version 1, was später, und in wie viele Sessions lässt sich
    der Bau aufteilen?

Vorgehen:
- Erst die Dateien lesen, dann mir die wichtigsten offenen Entscheidungen als Fragen
  stellen (wenige auf einmal, jeweils mit deiner Empfehlung). Danach das Konzept
  schreiben.
- Erkläre verständlich, ich habe nur Grundkenntnisse.
- Entwirf je Niveau 3 Beispiel-Leitfragen mit Übersetzung und Satzanfang:
  ijekavisches Bosnisch, Wortformen wie in vokabeln_flat.json. Lass sie vom
  bosnisch-pruefer prüfen und zeig mir das Ergebnis.
- Zeig eine einfache Skizze der Handy-Ansicht.

Ergebnis: Doku/Status/KONZEPT_Tagebuch.md mit Entscheidungen, Datenmodell,
Seitenskizze, Stufenplan und offenen Punkten. Kein Commit und kein Push ohne meine
ausdrückliche Bestätigung.
```

---

# Bau-Sessions (Prompts 2–7)

> Grundlage: `Doku/Status/KONZEPT_Tagebuch.md` (Stand 14.12.2026). Jede Session unten ist
> ein **eigener neuer Chat**: Block kopieren, einfügen, fertig. Die Prompts sind bewusst
> kurz, weil alle Details im Konzept stehen. Die Reihenfolge ist fest: Jede Session baut
> auf der vorherigen auf.

**Für jede Bau-Session gilt (in den Prompts nur verwiesen, aber Pflicht):**
1. Zuerst `CLAUDE.md` und `Doku/Status/KONZEPT_Tagebuch.md` lesen. Das Konzept ist die
   Quelle der Wahrheit; wer davon abweichen will, fragt mich vorher.
2. Nur das bauen, was in Abschnitt 10 des Konzepts für diese Session steht. Was auffällt,
   aber nicht dazugehört, als Liste am Ende nennen statt nebenbei einbauen.
3. Die technischen Regeln aus Abschnitt 7.3 gelten immer: nichts in die Adresszeile, kein
   GoatCounter-Ereignis, Texte nur mit `textContent`, kein Versand.
4. Bis Session 4 bleibt die Seite **unverlinkt und `noindex`**, nicht in der Sitemap.
5. Python-Aufrufe unter Windows: `PYTHONUTF8=1 python Werkzeuge/…`.
6. Code ausreichend kommentieren und mir am Ende verständlich erklären, was entstanden ist.
7. **Nicht committen**, bevor ich die Änderungen gesehen und bestätigt habe. Ein Push auf
   `main` geht sofort live.

---

## Prompt 2: Session 1 — Daten (Leitfragen A1 und A2)

**Modell:** Opus · **Denktiefe:** think hard

```text
Lern-Tagebuch, Session 1 von 4: die Leitfragen als Daten. Lies zuerst CLAUDE.md,
Doku/Status/KONZEPT_Tagebuch.md (vor allem Abschnitte 2, 2.1, 3, 4 und 11) und in
Doku/Prompts/PROMPTS_Tagebuch.md den Block „Für jede Bau-Session gilt“. Dazu
Doku/Workflows/WORKFLOW_Lernen.md, Abschnitt 3 (Datenquellen-Prinzip).

Aufgabe:
1. Schlag mir zuerst die Themenverteilung für A1 und A2 vor (je 30 Fragen, Themen aus
   Konzept 3.1, Reihenfolge so gemischt, dass nie zweimal dasselbe Thema hintereinander
   kommt). Erst nach meinem OK die Fragen schreiben.
2. Code/4_Lernen/tagebuch_data.json nach dem Format aus Konzept 3.3: je Frage id, thema,
   frage, frage_de, satzanfang, beispiel, beispiel_de, wortbank (6–8 Wörter, alle aus
   Code/2_Vokabeln/vokabeln_flat.json), grammatik_url wo passend; {m|ž} für männliche/
   weibliche Formen. Je Niveau ziel_saetze und checkliste (Entwurf in Konzept 2), dazu
   der bosnische Bitte-Satz fürs Teilen (Konzept 2.1). Die schon geprüften Beispiele aus
   Konzept 3.5 übernehmen (mit den dort beschlossenen Änderungen). A1 und A2 ohne
   Perfekt, Zuschnitt wie die Grammatikseiten des Niveaus. B1 noch NICHT.
3. Werkzeuge/test_tagebuch_daten.py (Prüfpunkte in Konzept 9, Bausteine aus
   Werkzeuge/lb_testlib.py) und laufen lassen.
4. bosnisch-pruefer auf alle Fragen, Beispiele, Checklisten und den Bitte-Satz,
   ausdrücklich auch auf die neue Schulfrage A2-1b. Ergebnis als ✓/⚠-Liste zeigen, ich
   entscheide.
5. Fehlende Wörter (mindestens „dnevnik“, Vorschlag A2) in
   Doku/Status/VOKABEL_BACKLOG.md eintragen, nicht in die Vokabel-JSON.
```

---

## Prompt 3: Session 2 — Schreiben (Speicher-Modul und Ansicht „Heute")

**Modell:** Opus · **Denktiefe:** think hard

```text
Lern-Tagebuch, Session 2 von 4: Speicher-Modul und Ansicht „Heute“. Lies zuerst
CLAUDE.md, Doku/Status/KONZEPT_Tagebuch.md (vor allem 1, 1.1, 2, 4, 5 und 7.3) und in
Doku/Prompts/PROMPTS_Tagebuch.md den Block „Für jede Bau-Session gilt“. Als Vorbilder:
Code/LB_fortschritt.js (Aufbau, try/catch, laden/speichern), Code/4_Lernen/
lernen-aspektpaare-frei.html (Sonderzeichenleiste), Code/4_Lernen/lernen-wiederholung.html
(zweistufige Rückfrage, noindex). Die Daten aus Session 1 liegen in
Code/4_Lernen/tagebuch_data.json.

Aufgabe:
1. Code/LB_tagebuch.js: window.LBTagebuch, eigener Key linguabosna.tagebuch, Datenmodell
   aus Konzept 5.2 (inkl. korrektur-Feld und Einstellungen), Eintrag lesen/schreiben,
   Einstellungen, zusammenfassung(), alleLoeschen(). Export/Import erst in Session 4.
2. Code/4_Lernen/lernen-tagebuch.html, Ansicht „Heute“ nach Skizze 1.1: Einführung beim
   ersten Besuch, Frage des Tages aus dem Datum, „Andere Frage“, „Frei schreiben“,
   Satzanfang, Beispiel, Wortbank, Wörterbuch- und Grammatik-Link, Sonderzeichenleiste
   mit Aa (Fokus darf beim Antippen nicht verloren gehen), Form-Einstellung {m|ž},
   Satzzähler, Checkliste, automatische Sicherung mit Warnung und „Text kopieren“, wenn
   das Speichern scheitert. Die Niveaus kommen aus der JSON, nicht fest eingebaut (damit
   B1 später ohne Code dazukommt). Den Reiter „Meine Einträge“ nur als Platzhalter.
3. CSS als neuer Abschnitt „Tagebuch“ in Code/4_Lernen/Style_4_Lernen.css.
4. Prüfen: test_seo.py und test_usability.py auf die Seite; im Browser durchspielen
   (erster Besuch, schreiben, neu laden, Tab während des Tippens schließen, Frage
   wechseln, frei schreiben, Form umstellen, Speicher gesperrt, 320–900 px). Zeig mir
   einen Screenshot der Handy-Ansicht.
```

---

## Prompt 4: Session 3 — Rückblick und Korrektur

**Modell:** Opus · **Denktiefe:** think hard

```text
Lern-Tagebuch, Session 3 von 4: Rückblick und Korrektur. Lies zuerst CLAUDE.md,
Doku/Status/KONZEPT_Tagebuch.md (vor allem 1.1, 2.1, 5.3, 7.3 und 8) und in
Doku/Prompts/PROMPTS_Tagebuch.md den Block „Für jede Bau-Session gilt“. Code/LB_tagebuch.js
und Code/4_Lernen/lernen-tagebuch.html aus Session 2 sind die Grundlage.

Aufgabe:
1. Ansicht „Meine Einträge“ nach Skizze 1.1: Zähler (keine Serie), Monatskalender mit
   Punkten, Liste nach Monaten in 30er-Blöcken, Leseansicht, „Bearbeiten“, Einzel-Löschen
   mit zweistufiger Rückfrage und 10 Sekunden „Rückgängig“.
2. „Zur Korrektur teilen“ nach Konzept 2.1: navigator.share, sonst Zwischenablage, kein
   mailto; Häkchen „Hinweis auf LinguaBosna anhängen“; Feld „Korrigierte Fassung“ und die
   Anzeige „Mein Text“ / „Korrigiert“ untereinander; „✓ korrigiert“ in der Liste.
3. Zweiter Tab: das storage-Ereignis aktualisiert die Ansicht.
4. Prüfen: test_seo.py und test_usability.py; im Browser durchspielen (Einträge an
   mehreren Tagen anlegen, Kalender blättern, alten Eintrag bearbeiten, löschen und
   zurückholen, Teilen auf Handy-Größe und am PC, korrigierte Fassung, 320–900 px).
```

---

## Prompt 5: Session 4 — Sichern und Freischalten

**Modell:** Opus · **Denktiefe:** think hard

```text
Lern-Tagebuch, Session 4 von 4: Sichern und Freischalten. Lies zuerst CLAUDE.md,
Doku/Status/KONZEPT_Tagebuch.md (vor allem 6, 7 und 9) und in
Doku/Prompts/PROMPTS_Tagebuch.md den Block „Für jede Bau-Session gilt“. Grundlage sind
Code/LB_tagebuch.js und Code/4_Lernen/lernen-tagebuch.html aus Session 2 und 3.

Aufgabe:
1. Export und Import nach Konzept 6.3: Datei linguabosna-tagebuch-JJJJ-MM-TT.json,
   Zusammenführen ohne Überschreiben, Prüfung der Datei, Anzeige nur mit textContent,
   Rückmeldung „x übernommen, y übersprungen“. Sanfte Erinnerung ans Sichern.
2. Hinweise aus Konzept 6.1: privater Modus, In-App-Browser (Instagram/Facebook),
   geteiltes Gerät, Safari-Regel.
3. Datenschutzseite Code/1_Startseite/LB_93_Datenschutz.html nach Konzept 7.2:
   Abschnitt 11 anpassen, neuer Abschnitt 12 mit Statuszeile und Knopf „Lern-Tagebuch
   löschen“, folgende Nummern und Inhaltsverzeichnis nachziehen. Zeig mir den neuen
   Text, bevor du weitermachst.
4. Freischalten: Karte mit Plakette „Heute geschrieben ✓“ in
   Code/4_Lernen/lernen-uebersicht.html (an zweiter Stelle), noindex entfernen,
   build_sitemap.py.
5. Doku: Statuszeile und Regeln in Doku/Workflows/WORKFLOW_Lernen.md, kurzer Abschnitt
   „Lern-Tagebuch“ in CLAUDE.md, Status oben in KONZEPT_Tagebuch.md auf „Version 1 gebaut“.
6. Abschließend die komplette Browser-Prüfung aus Konzept 9 (alle Wege, auch Export,
   Import mit Überschneidung, kaputte Datei, 320–900 px), dazu test_seo.py und
   test_usability.py. Danach entscheide ich, was committet und gepusht wird.
```

---

## Prompt 6: B1-Ergänzung (später, nur Daten)

**Modell:** Opus · **Denktiefe:** think hard

```text
Lern-Tagebuch: B1 ergänzen. Lies zuerst CLAUDE.md, Doku/Status/KONZEPT_Tagebuch.md
(Abschnitte 3 und 10, „Erste Ergänzung: B1“) und in Doku/Prompts/PROMPTS_Tagebuch.md den
Block „Für jede Bau-Session gilt“.

Aufgabe: 30 B1-Fragen in Code/4_Lernen/tagebuch_data.json im selben Format wie A1/A2
(Perfekt, Futur, Dativ erlaubt; die geprüften Beispiele B1-1 bis B1-3 aus Konzept 3.5
übernehmen), B1-Checkliste aus Konzept 2, Themenverteilung vorher mit mir abstimmen.
test_tagebuch_daten.py, dann bosnisch-pruefer. Karte in lernen-uebersicht.html auf
„A1–B1“ und data-niveau erweitern. Es sollte kein Code an der Seite nötig sein; falls
doch, vorher fragen. Zum Schluss die Statuszeile in Doku/Workflows/WORKFLOW_Lernen.md
und den Stand in KONZEPT_Tagebuch.md nachziehen.
```

---

## Prompt 7: B2-Ergänzung (Version 2, nur Daten)

**Voraussetzung:** Version 1 ist live und Prompt 6 (B1) ist erledigt.
**Modell:** Opus · **Denktiefe:** think hard

```text
Lern-Tagebuch: B2 ergänzen (Version 2). Lies zuerst CLAUDE.md,
Doku/Status/KONZEPT_Tagebuch.md (Abschnitte 2, 3 und 10) und in
Doku/Prompts/PROMPTS_Tagebuch.md den Block „Für jede Bau-Session gilt“. Lies außerdem die
B2-Grammatikseiten unter Code/3_Grammatik/Grammatik_B2/ (Konditional I, Nebensätze,
Enklitika, Verbalaspekt, Passiv), denn die Fragen dürfen nichts verlangen, was dort und
auf den Niveaus darunter nicht gelehrt wird. Als Muster dienen die vorhandenen A1–B1-Fragen
in Code/4_Lernen/tagebuch_data.json.

Aufgabe:
1. Schlag mir zuerst Themen und Verteilung für 30 B2-Fragen vor, erst nach meinem OK
   schreiben. B2 heißt: Meinung begründen, abwägen, Wünsche und Gedankenspiele
   (Konditional: „Šta bi {uradio|uradila} da …?“), Erlebnisse ausführlicher erzählen,
   Vor- und Nachteile. Diaspora-first: Alltag zwischen zwei Ländern, Behörden, Arbeit,
   Sprache in der Familie; Register- und Verwaltungswörter dürfen vorkommen, wenn sie in
   vokabeln_flat.json stehen. Das Thema „Rückblick“ bleibt, Fragen zu reinen Fakten
   eher nicht (ein Tagebuch fragt nach Erleben und Meinung).
2. Die 30 Fragen im selben Format wie A1–B1 eintragen. Wie bei B1 keine Wortbank, nur
   Satzanfang, Beispiel und Wörterbuch-/Grammatik-Link; ziel_saetze etwa 5–8. Bei
   Satzanfängen auf Eindeutigkeit achten: „da“ + Präsens und Infinitiv sind beide
   richtig und dürfen nie als Fehler erscheinen.
3. B2-Checkliste (4–5 Punkte) neu entwerfen, z. B. Konditional bih/bi/bismo samt
   {m|ž}-Form, Enklitika-Kette an zweiter Stelle, Aspekt passend gewählt, Konjunktion
   passt zum Nebensatz (da / ako / kad / iako). Ein Punkt pro Stolperstein, keine Regel
   als „immer“, wo die Grammatikseiten „meist“ sagen.
4. test_tagebuch_daten.py laufen lassen (falls es B1/B2-Besonderheiten wie die fehlende
   Wortbank noch nicht kennt, das Skript anpassen), dann bosnisch-pruefer auf alle
   Fragen, Beispiele und die Checkliste. Ergebnis als ✓/⚠-Liste zeigen.
5. Karte in Code/4_Lernen/lernen-uebersicht.html auf „A1–B2“ und data-niveau erweitern,
   Statuszeile in Doku/Workflows/WORKFLOW_Lernen.md und Stand in KONZEPT_Tagebuch.md
   nachziehen, fehlende Wörter in Doku/Status/VOKABEL_BACKLOG.md.
Es sollte kein Code an der Seite nötig sein; falls doch, vorher fragen.
```
