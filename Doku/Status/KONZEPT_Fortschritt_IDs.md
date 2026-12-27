# KONZEPT: Feste IDs und Sicherungsdatei für den Lernfortschritt

> Stand: 2026-12-27 · Status: **Session 1 gebaut** (IDs in den Daten, Skript, Prüfungen,
> `kapitel_index.json`), am 27.12.2026. Die vier Entscheidungen in Abschnitt 9 hat Alen am
> 27.12.2026 getroffen. Nächster Schritt: Session 2 (Modul und Umzug), frühestens einen Tag
> nach der Veröffentlichung von Session 1.
> Grundlage (gelesen am 27.12.2026): `Code/LB_fortschritt.js`, `Code/LB_tagebuch.js`,
> `Code/2_Vokabeln/vokabeltrainer.html`, `Code/2_Vokabeln/LB_2_Vokabeln.html`,
> `Code/4_Lernen/lernen-wiederholung.html`, `lernen-uebersicht.html`, `lernen-tagebuch.html`,
> `Code/1_Startseite/LB_93_Datenschutz.html` (Abschnitt 11),
> `Werkzeuge/build_kapitelnummern.py`, `build_kapitel_index.py`, `test_vokabeln.py`.

---

## 0. Kurzfassung

Heute hängt der Lernfortschritt an Kapitelnummern, Kapitelnamen und der Schreibweise der
Wörter. Ändert sich eines davon, braucht es eine Umzugstabelle im Code, sonst geht
Fortschritt verloren. Dieses Konzept ändert zwei Dinge:

1. **Feste IDs:** Jede Vokabel und jedes Kapitel bekommt eine Kennung, die sich nie mehr
   ändert (`v0815`, `k049`). Der Fortschritt hängt nur noch daran.
2. **Sicherungsdatei:** Besucher können ihren Fortschritt als Datei sichern und auf einem
   anderen Gerät wieder einlesen, so wie beim Lern-Tagebuch.

Es bleibt bei: kein Server, kein Konto, keine laufenden Kosten.

| Was du änderst | Heute | Mit festen IDs |
|---|---|---|
| Kapitel neu nummerieren | Umzugstabelle + neue Schema-Version | nichts zu tun |
| Kapitel umbenennen | der Haken „geübt" verschwindet | nichts zu tun |
| Vokabel in ein anderes Kapitel schieben | Umzugstabelle + neue Schema-Version | nichts zu tun |
| Schreibweise korrigieren (`ustvari` → `u stvari`) | Umzugstabelle + neue Schema-Version | nichts zu tun |
| Zwei Verben zum Aspektpaar verbinden | beide Karten gehen verloren | nichts zu tun |
| Mehrere Vokabeln zusammenlegen | Umzugstabelle + neue Schema-Version | ein Feld `ersetzt` in der JSON |
| Vokabel löschen | Karte verschwindet | Karte verschwindet (gewollt) |

---

## 1. Ausgangslage

Eine Karte im Karteikasten wird unter `Kapitelnummer|bosnische Form` gespeichert, zum
Beispiel `61|jer / zato što`. Ein geübtes Kapitel steht unter seiner Nummer, der
Kapitelname dient als Gegenprobe.

Seit November 2026 waren dafür vier Umzüge nötig (Schema-Versionen 3 bis 6). Sie
funktionieren, haben aber drei Schwächen:

- **Man muss daran denken.** Fehlt die Tabelle, meldet das kein Prüfskript.
- **Verlust ist endgültig.** Findet der Trainer zu einer Karte keine Vokabel, löscht
  `kartenAufraeumen()` sie sofort, schon beim Öffnen des Trainers.
- **Die Tabellen bleiben für immer** in einer Datei, die auf jeder Seite geladen wird.

---

## 2. Die IDs

### 2.1 Aufbau

| | Vokabel | Kapitel |
|---|---|---|
| Feld in `vokabeln_flat.json` | `"id": "v0815"` | `"KapitelID": "k049"` |
| Wer bekommt sie | alle 4.058 Einträge, auch `nur_woerterbuch` | alle 130 Kapitel |
| Vergabe | fortlaufend, einmalig | einmalig; beim Start gleich der heutigen Nummer |

Die Zahl in der ID hat **keine Bedeutung**. `k049` heißt auch dann noch `k049`, wenn das
Kapitel später Nummer 52 ist. Nichts darf aus einer ID eine Nummer ableiten.

**Dateigröße** (nachgerechnet): `vokabeln_flat.json` wächst um rund 170 KB, komprimiert
übertragen sind es rund 15 KB mehr (heute etwa 74 KB).

### 2.2 Regeln (verbindlich, später in CLAUDE.md)

1. Eine ID wird **nie geändert und nie neu vergeben**, auch nicht nach dem Löschen.
2. Wird ein Eintrag korrigiert, umbenannt oder verschoben, **bleibt die ID**.
3. Steht an der Stelle danach ein **anderes Wort**, bekommt es eine neue ID.
4. Wird ein Kapitel geteilt, behält Teil 1 die ID, Teil 2 bekommt eine neue.
5. IDs vergibt nur das Skript, nie die Hand. Beim Kopieren eines Eintrags als Vorlage
   muss das Feld `id` gelöscht werden.

### 2.3 Neues Skript `Werkzeuge/build_vokabel_ids.py`

- Ergänzt fehlende IDs, lässt vorhandene unberührt, kennt `--check` wie die anderen.
- Merkt sich die nächste freie Nummer in `Werkzeuge/vokabel_ids.json`. Ohne diesen Zähler
  würde nach dem Löschen des letzten Eintrags dessen ID ein zweites Mal vergeben.
- Schreibt nur, wenn es die Datei vorher byte-genau nachbilden kann (Sicherung wie in
  `build_kapitelnummern.py`).

Neue Reihenfolge nach jeder Änderung an der JSON:

```
build_vokabel_ids.py → build_kapitel_index.py → build_woerterbuch.py → build_sitemap.py
```

(`build_kapitelnummern.py` läuft bei neuen Kapiteln wie bisher davor.)

### 2.4 Neue Prüfungen in `test_vokabeln.py`

**Harte Fehler:** ID fehlt, doppelt oder falsch aufgebaut · ID über dem Zählerstand · ein
Kapitel mit mehreren `KapitelID` oder umgekehrt · `ersetzt` nennt eine ID, die es noch
gibt oder die zweimal ersetzt wird · ein unverändertes Wort oder gleichnamiges Kapitel hat
eine andere ID als im letzten Commit.

**Hinweise** (Vergleich mit dem letzten Commit): Eine ID ist verschwunden, ohne in
`ersetzt` zu stehen · bei einer ID haben sich Bosnisch **und** Deutsch zugleich geändert
(Verdacht auf vertauschte Einträge).

Damit meldet sich genau der Fehler, der heute unbemerkt bliebe.

---

## 3. Welche ID gehört zu welcher Karte?

- **Einzelne Vokabel:** ihre eigene ID.
- **Aspektpaar** (eine Karte, zwei Verben): die ID des `nesvršeni`-Partners. Die ID des
  anderen Partners wird ebenfalls erkannt und auf diese Karte umgeleitet.
- **Zusammengelegte Vokabeln** (nur künftige, die bisherigen erledigt der Umzug in
  Abschnitt 5): Der neue Eintrag nennt die alten IDs. Beispiel mit erfundenen Nummern:

```json
{ "id": "v4102", "Bosnisch": "iako / mada / premda", "ersetzt": ["v1890", "v1891"] }
```

  Der alte Lernstand geht in die neue Karte über, nach der heutigen Regel: niedrigste Box,
  früheste Fälligkeit.

**Warum nicht `par_id` als Kartenschlüssel?** Bei 5 der 157 Paare stehen die Partner in
verschiedenen Kapiteln und sind dort zwei eigene Karten (z. B. `kupovati` in Kapitel 11,
`kupiti` in Kapitel 17). Beide hätten denselben Schlüssel.

Trainer und Karteikasten-Seite lösen Schlüssel heute mit **zwei verschiedenen**
Programmteilen auf (`buildCardIndex()` und `loeseSchluesselAuf()`). Künftig gibt es dafür
eine gemeinsame Funktion `LBFortschritt.kartenIndex(vokabeln)`.

---

## 4. Neues Speicherformat (Version 7)

Neuer Speicher-Key: **`linguabosna.lernstand`**

```json
{
  "version": 7,
  "umgezogen": "2027-01-10",
  "letzteSicherung": null,
  "vokabeln":     { "k049": { "zuletzt": "2026-12-20", "durchgaenge": 3 } },
  "grammatik":    { "grammatik-perfekt.html": { "gelesen": true, "zuletzt": "2026-12-21",
                    "quiz": { "punkte": 8, "max": 10, "am": "2026-12-21" } } },
  "wiederholung": { "v0815": { "box": 2, "zuletzt": "2026-12-26", "faellig": "2026-12-29" } },
  "gelernt":      { "v0420": "2026-12-22" }
}
```

- **Grammatik bleibt beim Dateinamen.** Er ist praktisch schon eine feste ID, denn eine
  Umbenennung würde auch Google-Links brechen.
- **`gelernt` ist neu:** Verlässt eine Karte Box 3, wird sie heute spurlos gelöscht. Beim
  Einlesen einer älteren Sicherung käme sie zurück. Mit dem Vermerk nicht. Wird die
  Vokabel später falsch beantwortet, verschwindet der Vermerk und sie liegt wieder in Box 1.

### 4.1 Warum ein neuer Key?

GitHub Pages lässt Browser Dateien 10 Minuten zwischenspeichern, und mancher hat noch
einen Tab von gestern offen. Alte und neue Programmteile laufen also kurz nebeneinander.
Der **alte** Trainer hielte ID-Schlüssel für verwaist und würde den Karteikasten löschen.

Mit getrennten Keys kann das nicht passieren. Außerdem bleibt der alte Stand 30 Tage als
Rückfallkopie liegen und wird danach entfernt.

### 4.2 Verwaiste Karten: erst parken, dann löschen

Findet der Trainer zu einer ID keine Vokabel, notiert er nur `fehlt_seit`. Die Karte zählt
dann nicht mehr als fällig. Gelöscht wird sie erst nach 30 Tagen. Taucht die ID vorher
wieder auf, ist alles wie zuvor. Ein Fehler in der JSON ist damit reparierbar.

Geparkt wird nur, wenn die geladene JSON vollständig IDs trägt.

### 4.3 Zwei weitere Schutzregeln

- Trägt der gespeicherte Stand eine **höhere** Version als das Modul, wird er nur gelesen,
  nie überschrieben.
- Das neue Modul ignoriert Aufrufe mit alten Schlüsseln (`61|jer`). Die alte Funktion
  `kartenAufraeumen()` bleibt als wirkungslose Hülle stehen, damit ein noch
  zwischengespeicherter Trainer nicht abstürzt.

---

## 5. Umzug der vorhandenen Stände

Für Besucher passiert er unsichtbar und genau einmal:

1. Gibt es `linguabosna.lernstand` schon? → fertig, normal weiter.
2. Gibt es auch den alten Key nicht? → leer anfangen.
3. Sonst: `LB_fortschritt_umzug.js` und `fortschritt_umzug_v7.json` nachladen.
4. Den alten Stand wie bisher auf Version 6 bringen, dann alle Schlüssel in IDs übersetzen.
5. Unter dem neuen Key speichern. Erst danach meldet sich das Modul als bereit.

**`fortschritt_umzug_v7.json`** ist eine **eingefrorene** Übersetzungsliste (`61|jer / zato
što` → ID) für alle 3.706 Karten und 130 Kapitel, komprimiert rund 32 KB. Sie wird am Tag
der Umstellung einmal erzeugt und danach nie mehr geändert. Die lebende JSON reicht dafür
nicht: Wer erst im Sommer wiederkommt, hat noch die Schlüssel von heute.

Vorteile: Neue und bereits umgezogene Besucher laden die Umzugsdateien nie. Die alten
Tabellen (`KAPITEL_UMNUMMERIERUNG`, `KARTEN_UMZUG_V4` …) wandern aus dem Hauptmodul in die
Umzugsdatei.

**Wenn etwas schiefgeht:** Lässt sich die Liste nicht laden oder der neue Stand nicht
speichern, bleibt der alte unberührt, und der nächste Seitenaufruf versucht es wieder. Für
diesen einen Aufruf wird kein Fortschritt gespeichert. Die Aufrufer warten schon heute auf
das Ereignis `lb-fortschritt-bereit` oder prüfen auf `window.LBFortschritt`.

---

## 6. Sicherungsdatei

### 6.1 Für Besucher

Neuer Abschnitt am Ende der Seite „Lernen":

```
┌──────────────────────────────────────┐
│  LERNFORTSCHRITT SICHERN             │
│  Dein Fortschritt liegt nur auf      │
│  diesem Gerät. Mit einer Datei       │
│  nimmst du ihn auf ein anderes mit.  │
│                                      │
│  12 Kapitel · 9 Grammatikthemen ·    │
│  34 Karten. Noch keine Sicherung.    │
│                                      │
│  [ ⬇ Fortschritt sichern ]           │
│  [ ⬆ Aus Datei wiederherstellen ]    │
└──────────────────────────────────────┘
```

- Dateiname: `linguabosna-fortschritt-JJJJ-MM-TT.json`
- Verweise dorthin: Karteikasten-Seite und Datenschutzseite (vor dem Löschen-Knopf).
- Rückmeldung nach dem Einlesen, z. B.: „✓ 21 Karten und 4 Kapitel übernommen. 13 Karten
  waren hier schon aktueller."
- Technik und Fehlertexte kommen vom Tagebuch (Herunterladen als Blob, Einlesen mit
  `FileReader`, Texte nur mit `textContent`, kein Upload).
- Wählt jemand hier die Tagebuch-Datei, sagt die Meldung, wohin sie gehört.

### 6.2 Regeln beim Zusammenführen

Anders als beim Tagebuch reicht „nur Fehlendes ergänzen" nicht, weil beide Geräte dieselbe
Karte kennen können.

| Bereich | Regel |
|---|---|
| Karten | zuletzt geübter Stand gewinnt; am selben Tag die niedrigere Box |
| Karte hier, „gelernt" dort | das jüngere Datum gewinnt; am selben Tag bleibt die Karte im Kasten |
| Kapitel | größere Anzahl und jüngstes Datum (**nicht** addieren, sonst zählt doppeltes Einlesen doppelt) |
| Grammatik | „gelesen" bleibt gelesen; bestes Quiz-Ergebnis |

Daraus folgt: Dieselbe Datei zweimal einlesen ändert nichts, und Einlesen macht den
Fortschritt nie schlechter als den jeweils jüngsten Stand.

**Grenze:** Üben beide Geräte vor dem Abgleich dasselbe Kapitel, zählt nur die größere
Anzahl. Das betrifft nur den Text beim Haken.

### 6.3 Prüfung der Datei

Die Datei ist fremder Inhalt und kann verändert sein. Übernommen wird nur, was passt: IDs
im Format `v` bzw. `k` plus Ziffern, Grammatik-Dateinamen im üblichen Muster, Box 1–3,
echte und nicht in der Zukunft liegende Übungsdaten, plausible Zahlen. Fälligkeit höchstens
7 Tage voraus. Eine Datei mit höherer Version wird abgelehnt. Geschrieben wird in einem
Schritt, ganz oder gar nicht.

---

## 7. Was sich wo ändert

| Datei | Änderung |
|---|---|
| `vokabeln_flat.json` | Felder `id`, `KapitelID`, bei Bedarf `ersetzt` |
| `kapitel_index.json` + Build-Skript | Feld `KapitelID` |
| `Werkzeuge/build_vokabel_ids.py`, `vokabel_ids.json` | neu |
| `Werkzeuge/test_vokabeln.py` | Prüfungen aus 2.4 |
| `Werkzeuge/test_fortschritt.py` | neu: Umzug, Zusammenführen, Schutzregeln (siehe 8.1) |
| `Code/LB_fortschritt.js` | Version 7, neuer Key, `kartenIndex()`, Export/Import |
| `Code/LB_fortschritt_umzug.js`, `Code/fortschritt_umzug_v7.json` | neu, nur für den Umzug |
| `vokabeltrainer.html` | Kartenschlüssel = ID; Kapitel über `KapitelID` verbuchen |
| `LB_2_Vokabeln.html` | Kapitelkarten tragen `data-kapitel-id` (für den Haken) |
| `lernen-wiederholung.html` | gemeinsame Funktion statt eigener Auflösung |
| `lernen-uebersicht.html` | Abschnitt „Lernfortschritt sichern" |
| `LB_93_Datenschutz.html`, Abschnitt 11 | gelernte Vokabeln, Datum der Sicherung, Sicherungsdatei, Rückfallkopie; Löschen entfernt **beide** Keys |
| `CLAUDE.md`, `WORKFLOW_Lernen.md`, Kopf von `build_kapitelnummern.py` | neue Regeln statt Umzugstabellen |

**Unverändert:** Grammatikseiten, Wörterbuch, Suche, Aspektpaar-Übungen, Lern-Tagebuch und
alle Adressen. `?kapitel=N` bleibt eine Nummer, alte Lesezeichen können nach einer
Neunummerierung also weiterhin auf ein anderes Kapitel zeigen.

---

## 8. Bau in drei Sessions

**Session 1 – IDs in die Daten (erledigt am 27.12.2026).** Skript, Zähler, Prüfungen, `kapitel_index.json`. Für
Besucher ändert sich nichts. Mindestens einen Tag vor Session 2 veröffentlichen, damit
keine zwischengespeicherte JSON ohne IDs mehr im Umlauf ist.

**Session 2 – Modul und Umzug.** Neues Format, Umzug, Trainer, Karteikasten, Haken,
Löschen-Knopf, Datenschutztext. Dies ist der heikle Teil und wird erst nach allen Tests aus
8.1 veröffentlicht.

**Session 3 – Sicherungsdatei.** Export, Import, Oberfläche, Ergänzung im Datenschutztext.

Bis Session 2 online ist, gelten die alten Regeln mit den Umzugstabellen. Am besten in
dieser Zeit keine Kapitel umbauen und keine Vokabeln umbenennen.

### 8.1 Pflichttests vor der Veröffentlichung von Session 2

1. Stände der Versionen 1, 2, 3, 4, 5 und 6 ziehen richtig um.
2. Ein Stand mit allen 3.706 Karten: vorher und nachher gleich viele, Box und Datum gleich.
3. Umzugsliste nicht erreichbar oder Speicher voll: alter Stand bleibt, zweiter Versuch klappt.
4. Testkopie der JSON mit neuen Kapitelnummern, verschobenem Wort, anderer Schreibweise,
   Zusammenlegung und neuem Aspektpaar: Der Fortschritt bleibt vollständig.
5. Alter Trainer mit neuem Modul und umgekehrt: kein Verlust, kein Absturz.
6. „Lernfortschritt löschen" entfernt beide Keys, und beim nächsten Besuch zieht nichts
   wieder ein.
7. Ohne gespeicherten Stand und im privaten Modus sehen alle Seiten aus wie bisher.

### 8.2 Zurück, falls doch etwas klemmt

Den Commit zurücknehmen genügt: Das alte Modul findet seinen Key unverändert vor (30 Tage
lang). Verloren wäre nur, was seit der Umstellung dazugekommen ist.

---

## 9. Entscheidungen (Alen, 27.12.2026)

| # | Frage | Entscheidung | Grund |
|---|---|---|---|
| 1 | Gelernte Karten merken (`gelernt`)? | **ja** | sonst kommen sie beim Einlesen zurück; nachträglich nicht mehr herstellbar |
| 2 | Wo steht „Fortschritt sichern"? | **am Ende der Seite „Lernen"** | betrifft Vokabeln und Grammatik, nicht nur den Karteikasten |
| 3 | Eine gemeinsame Datei mit dem Tagebuch? | **nein, getrennt** | Tagebuchtexte sind persönlich; den Fortschritt gibt man eher unbedacht weiter |
| 4 | Erinnerung ans Sichern? | **vorerst nein** | das Tagebuch erinnert schon; zwei Erinnerungen nerven |

---

## 10. Was dieses Konzept nicht löst

- **Kein automatischer Abgleich.** Die Datei muss man selbst übertragen.
- **Wer nie sichert, ist nicht geschützt**, etwa beim Löschen der Browserdaten oder bei der
  Safari-Regel (Löschung nach sieben Tagen Safari-Nutzung ohne Besuch der Seite).

Dafür wäre später ein Sync-Code ohne Konto der nächste Schritt. Die IDs, die Regeln aus 6.2
und der Vermerk `gelernt` wären dafür bereits die Grundlage.
