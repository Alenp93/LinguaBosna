# WORKFLOW: Lernen-Bereich (Übungsaufgaben) erstellen

> Prozess-Referenz für LinguaBosna. Gehört ins Project Knowledge, analog zu
> `Doku/Workflows/WORKFLOW_Grammatikseiten.md`.
>
> ✅ **Status dieser Datei:** Gegen den echten Repo-Stand von `Code/4_Lernen/`
> abgeglichen (Stand 2026-08-28). Die früheren 🔲-Platzhalter sind ausgefüllt.
> Die Struktur-Validierung (Abschnitt 6) ist seit 2026-08-28 mit
> `Werkzeuge/test_lernen_uebung.py` ebenfalls abgedeckt.

---

## 1. Zweck des Lernen-Bereichs

Ergänzt die Grammatik-Erklärseiten (Verständnis) und den Vokabeltrainer
(Wortschatz-Abruf) um **wiederholtes, gezieltes Üben einzelner
Grammatikthemen unter Einbindung der Vokabel-JSON**. Anders als das
10-Fragen-Quiz auf jeder Grammatikseite (dient der einmaligen
Selbstkontrolle direkt nach dem Lesen) ist der Lernen-Bereich auf
**Wiederholung zur Festigung** ausgelegt – daher die größeren Sätze-/Item-Pools
(siehe Abschnitt 4).

---

## 2. Feste Regeln (für alle Übungstypen gemeinsam, nie abweichen)

| Regel | Wert |
|---|---|
| Dateiname Übungsseite | `lernen-[typ].html` (klein, Bindestriche) |
| Ablageort Übungsseiten | `Code/4_Lernen/` (bestätigt) |
| Übersichtsseite | `Code/4_Lernen/lernen-uebersicht.html` (existiert, fertig) – listet alle Übungen als Karten im Raster `.uebung-grid`; neue Übung = weitere `<a class="thema-card">`-Karte |
| Interaktionsmuster | **Klickbasierte Auswahl, kein Drag & Drop** (Mobiltauglichkeit) – gilt für alle Übungstypen, auch „Zuordnung" |
| Design-System | wie überall im Projekt (siehe CLAUDE.md) – hier nicht dupliziert |
| Pfade | immer absolut (`/Code/...`, `/Bilder/...`) |
| Favicon-Block | Pflicht auf jeder neuen Seite |
| SEO-Block | Pflicht wie bei Grammatikseiten: eindeutiger `<title>`, `description`, **Canonical**, Open Graph (og:title/description/url/image), Twitter Card. JSON-LD optional (`LearningResource`). `<meta charset>`+`viewport` als erstes im Head |
| Menüpunkt „Lernen" | **aktiv** in `LB_header.html` (Zeile 37): `<li><a href="/Code/4_Lernen/lernen-uebersicht.html">Lernen</a></li>`. Kultur/Blog bleiben weiter auskommentiert. ⚠️ Hinweis: CLAUDE.md („Pausierte Bereiche") beschreibt den Lernen-Menüpunkt noch als auskommentiert – dort ggf. nachziehen |
| JS-Einbindung | `/Code/LB_main.js` im head **mit `defer`**; Header/Footer via `<div id="header">` / `<div id="footer">` |

---

## 3. Datenquellen-Prinzip

**Grundsatz: vorhandene `vokabeln_flat.json` bevorzugen, eigene JSON nur wo nötig.**

- Übungen, die sich direkt aus vorhandenen Feldern ableiten lassen
  (z. B. Aspektpaare über `par_id` + `aspekt`, Genus über `Wortart (Genus)`),
  **brauchen keine neue Datendatei** – nur Filter-/Gruppierungslogik in JS.
  ⚠️ Das gilt für die **Aufgaben**. Sobald eine solche Übung im *Feedback*
  ganze Sätze zeigen will, greift wieder die Regel darunter: Die
  Aspektpaar-Zuordnung zieht ihre Paare weiterhin komplett aus
  `vokabeln_flat.json` und hat trotzdem eine kleine Zusatzdatei
  `aspektpaare_data.json` für die Beispielsätze bekommen (2026-08-28).
  Zwei Dateien mit klarer Rollentrennung sind hier richtig – Sätze gehören
  nicht in die Wortliste.
- Übungen, die vollständige Beispielsätze brauchen (z. B. Lückentext,
  Satzbau-Puzzle), brauchen zwingend eine **eigene JSON-Datei**, da
  `vokabeln_flat.json` nur Einzelwörter enthält, keine Sätze.
- Neue Datendateien liegen unter `Code/4_Lernen/[typ]_data.json` (bestätigt,
  z. B. `Code/4_Lernen/luckentext_data.json`).

**Vokabellücken beim Übungsbau → `Doku/Status/VOKABEL_BACKLOG.md` (nicht nebenbei einbauen).**
Beim Schreiben von Beispielsätzen fallen regelmäßig Wörter auf, die es im Bestand
noch nicht gibt – vor allem Funktionswörter (Zeitadverbien, Konjunktionen), weil
`vokabeln_flat.json` thematisch geschnitten ist. Solche Wörter werden **gesammelt,
nicht spontan in die Vokabel-JSON geschrieben**: Ein Einzeleintrag würde entweder
die 35er-Kapitelgrenze reißen oder in einem Kapitel mit falschem Niveau landen.
Deshalb nach jedem neuen Set die verwendeten Wörter gegen `vokabeln_flat.json`
abgleichen und die Fehlenden mit Niveau-Vorschlag in `Doku/Status/VOKABEL_BACKLOG.md` eintragen.
Umgekehrt gilt weiterhin: Wo der Bestand eine Form **hat**, ist sie verbindlich
(`kahva` nicht `kafa`, `jučer` nicht `juče`, `sedmica` nicht `tjedan`).

---

## 4. Pool-Größen-Richtwerte

Grundprinzip: 10 Items pro Übungsrunde sind richtig (Quiz-Standard), aber
der **Gesamt-Pool**, aus dem per `Math.random()` zufällig ausgewählt wird,
muss deutlich größer sein – sonst lernt der Nutzer die Antwortmuster statt
der Grammatikregel.

| Themenbreite | Beispiel | Pool-Größe |
|---|---|---|
| Schmal | Vokativ, Possessivpronomen | 25–35 |
| Mittel | Komparation, Konditional I | 35–50 |
| Breit | Akkusativ, Verbalaspekt | 50–80 |

Technische Umsetzung: `Math.random()`-basierte Auswahl von 10 Items ohne
Wiederholung aus dem Pool bei jedem Seitenaufruf/Neustart. Bei
Übungstypen ohne eigene Datendatei (z. B. Aspektpaare über `par_id`)
entspricht der „Pool" der Anzahl vorhandener `par_id`-Gruppen in
`vokabeln_flat.json` – dieser wächst automatisch mit, wenn neue
Aspektpaare in der Vokabel-JSON ergänzt werden.

---

## 5. Status-Übersicht der Übungstypen

> Diese Tabelle bitte nach jedem neuen/geänderten Übungstyp aktualisieren.

| Übungstyp | Status | Datei | Datenquelle | Pool |
|---|---|---|---|---|
| Übersicht „Lernen" | ✅ fertig | `Code/4_Lernen/lernen-uebersicht.html` | – (statische Kartenliste) | – |
| Vokabeltrainer | ✅ fertig | `Code/2_Vokabeln/vokabeltrainer.html` | `vokabeln_flat.json` (alle Kapitel) | – |
| Vokabeln wiederholen (Karteikasten) | ✅ fertig (2026-10-07) | `Code/4_Lernen/lernen-wiederholung.html` (+ Trainer-Einstieg `vokabeltrainer.html?wiederholung=1`) | `LBFortschritt.alleKarten()` (localStorage, Leitner-Boxen) **+** `vokabeln_flat.json` (Wort/Übersetzung) | – (so groß wie der Karteikasten des Besuchers) |
| Lern-Tagebuch „Moj dnevnik" (Schreiben) | ✅ Version 1 fertig (2026-12-16), B1 ergänzt (2026-12-27) | `Code/4_Lernen/lernen-tagebuch.html` + Modul `Code/LB_tagebuch.js` | eigene JSON (`Code/4_Lernen/tagebuch_data.json`, Leitfragen) **+** `LBTagebuch` (localStorage-Key `linguabosna.tagebuch`, die Einträge) | 90 Leitfragen: A1 (30) · A2 (30) · B1 (30, ohne Wortbank); B2 als nächste Daten-Session (Konzept 10) |
| Lückentext mit Wortbank | ✅ fertig (Akkusativ, Lokativ, Genitiv, Dativ, Instrumental + alle gemischt) | `Code/4_Lernen/lernen-luckentext.html` | eigene JSON (`Code/4_Lernen/luckentext_data.json`) | 443 Sätze in 6 Themen: `akkusativ` (A2, 80) · `lokativ` (A2, 60) · `genitiv` (B1, 74) · `dativ` (B1, 74) · `instrumental` (B1, 77) · `gemischt` (B1, 78 – **stratifiziert gezogen**, siehe unten) |
| Aspektpaar-Zuordnung | ✅ fertig | `Code/4_Lernen/lernen-aspektpaare.html` | `vokabeln_flat.json` (`par_id`, `aspekt`) **+** `Code/4_Lernen/aspektpaare_data.json` (Beispielsätze fürs Feedback) | 92 Paare (`ap01`–`ap92`, lückenlos), 3 Sets: A1–A2 (54) / B1–C1 (38) / alle (92) |
| Aspektpaare – freie Eingabe | ✅ fertig | `Code/4_Lernen/lernen-aspektpaare-frei.html` | `vokabeln_flat.json` (`par_id`, `aspekt`) **+** `Code/4_Lernen/aspektpaare_data.json` (Beispielsätze; optionaler `frei`-Block für Alternativformen) | dieselben 92 Paare, 3 Sets nach Niveau wie bei der Zuordnung |
| Satzbau-Puzzle (Enklitika/Wortstellung) | ✅ fertig (Enklitika, B2) | `Code/4_Lernen/lernen-satzbau.html` | eigene JSON (`Code/4_Lernen/satzbau_data.json`) | 63 Sätze, 4 Sets: Zweitstellung (20) / Die Kette (25) / Fragen & Betonung (18) / alle gemischt (63, in JS berechnet) |
| Adjektivendungen (Adjektivdeklination) | ✅ fertig (Set 1–6) | `Code/4_Lernen/lernen-adjektive.html` | eigene JSON (`Code/4_Lernen/adjektive_data.json`) | 183 Sätze in 4 Wortbank-Sets: `singular` (60) · `plural` (32) · `stolperfallen` (42) · `staemme` (49), je Runde reihum nach `regel` gezogen · `selbst_schreiben` (Freitext, nutzt dieselben 183 Sätze, keine eigenen) · `erzaehltext` (8 Texte à 5 Lücken, je Runde 2 Texte) |
| Aspektwahl (Verbalaspekt in der Anwendung) | ✅ Set 1–4 fertig | `Code/4_Lernen/lernen-aspektwahl.html` | eigene JSON (`Code/4_Lernen/aspektwahl_data.json`) | Set 1 „Signalwörter" (41 Einträge: 18 nesvršeni / 10 svršeni / 13 offen) · Set 2 „Aspektwahl im Satz" (64 Sätze über 9 Regelmuster) · Set 3 „Situation → Satz" (56 Aufgaben über 7 Bedeutungsmuster) · Set 4 „Erzähltext" (10 Texte à 5 Lücken) |

> ⚠️ **Adjektivendungen (2026-11-01) – Regeln für jede Ergänzung, ausführlich im Feld
> `_regeln_fuer_neue_saetze` der JSON:**
>
> **(a) Keine attributive Kurzform, auch nicht als Distraktor** (`nov grad`, Alens Entscheidung).
> **Adjektive mit Stammwechsel (`dobar`, `sretan`, `težak`, `topao` …) erscheinen deshalb nie im
> Nominativ oder unbelebten Akkusativ maskulin Singular:** Dort wäre `dobar film` die übliche
> Form und `dobri film` klingt oft unnatürlich. Ohne diese Stelle stimmt die Übung in beiden
> Sprachgefühlen.
>
> **(b) Lange Formen (`novoga`, `novome`) nie als Distraktor.** Sie sind korrekt, und
> die Übung würde richtige Antworten als falsch werten. Im Set `selbst_schreiben` gelten sie
> als richtig, über das Feld `auch_richtig`. ⚠️ Beim Instrumental feminin (`s novom knjigom`)
> gibt es keine lange Form, dort steht deshalb kein `novome`. Neue Sätze brauchen dieses Feld
> von Hand, wenn die Lösung auf `-og`, `-eg`, `-em` oder als Maskulin/Neutrum auf `-om` endet.
> ⚠️ **`-ima` vor dem Nomen ist falsch (Alens Entscheidung, 2026-11-01):** Es heißt immer
> `u novim gradovima`, nie `u novima gradovima`, auch wenn der `bosnisch-pruefer` die Form als
> selten, aber möglich einstuft. Sie steht deshalb nicht in `auch_richtig`, und das Set
> `selbst_schreiben` meldet bei dieser Eingabe eigens „endet auf -im, nicht auf -ima", ohne
> Selbstkorrektur. Nur das allein stehende Adjektiv kennt `-ima` (`Pomažem starima.`).
>
> **(c) Genitiv Singular und Plural lauten bei vielen Substantiven gleich** (`prijatelja`,
> `profesora`, `prozora`, `sela`). Bei `iz ___ sela` wären `malog` und `malih` beide richtig.
> Die `-ih`-Form steht deshalb nur in der Wortbank, wenn ein Wort den Numerus festlegt
> (`mnogo`, `nijednog`, `jednog`, `mog`, `mojih`). Das ist selbst eine Lektion: die Regel
> `og_ih` im Set Stolperfallen. Befund des `bosnisch-pruefer`: Bei der i-Deklination (`stvari`)
> wäre sogar die `-e`-Form ein korrekter Genitiv Singular, solche Wörter stehen deshalb nicht
> im Genitiv. Und bei belebtem Akkusativ und Genitiv maskulin/neutrum gibt es keine Distraktoren
> auf `-a` (`stara prijatelja`): Das sind archaische Formen, also nicht einfach falsch.
>
> **(d) Der Pool folgt der Erklärseite.** Nicht drin: Vokativ, Zahlwörter (`dva nova grada`) und
> Stammwechsel, die die Seite nicht zeigt (`sladak → slatkog`, `nizak → niskog`,
> `bolestan → bolesnog`).
>
> **(e) Freitext mit Selbstkorrektur.** Es gelten die Freitext-Regeln weiter unten: fehlende
> Sonderzeichen zählen als „fast richtig", Tippfehler nicht. Eine Tippfehler-Toleranz ginge hier
> gar nicht, weil sich `novog`, `novom` und `novoj` nur um einen Buchstaben unterscheiden.
> Schreibt jemand die Kurzform (`Kupujem nov telefon`), gilt das als falsch: Die Übung lehrt sie
> nicht, und die Taste „Meine Antwort war auch richtig" fängt es auf. Nach dieser Taste sagt der
> grüne Kasten „Als richtig gezählt", nicht mehr „Leider falsch".
>
> **(f) Prüfung:** `Werkzeuge/test_lernen_uebung.py` klickt nur die erste Set-Karte und deckt damit weder
> den Freitext noch den Erzähltext ab. Beide Sets wurden einzeln im Browser durchgespielt: exakte
> Eingabe, fehlende Sonderzeichen, `dj`-Schreibung, lange Form, leeres Feld, falsche Antwort samt
> Selbstkorrektur (doppelt geklickt), „Lösung zeigen", Enter, Ergebnisschirm; beim Erzähltext eine
> Runde nur mit falschen Antworten. Wer die Seite ändert, muss das erneut tun.

> ⚠️ **„Vokabeln wiederholen" (2026-10-07) ist keine Übung im Sinne der anderen Zeilen,
> sondern die Schaltzentrale für die fälligen Wiederholungen des Vokabeltrainers.**
> Vorher ließ sich der Kasten „Fällige Wiederholungen" nur nutzen, wenn man zuerst ein
> Vokabelkapitel öffnete. Jetzt gibt es zwei Wege hinein, die dieselbe Runde starten:
> (a) die Karte „Vokabeln wiederholen" ganz vorn in `lernen-uebersicht.html` (mit
> Plakette „n Karten fällig") → `lernen-wiederholung.html` → Button „Jetzt wiederholen";
> (b) direkt `vokabeltrainer.html?wiederholung=1`. Die Runde selbst läuft immer im Trainer –
> die Seite im Lernen-Bereich fügt nur Einstieg und Überblick hinzu.
>
> - **Die Seite zeigt den ganzen Karteikasten**, nicht nur die fälligen Karten: Filter
>   Fällig / Box 1 / Box 2 / Box 3 / Alle, je Karte Bosnisch, Deutsch, Kapitel, Box und
>   Fälligkeit, in 100er-Blöcken aufgebaut. Welche Karte *fällig* ist, entscheidet allein
>   `LBFortschritt.faelligeKarten()` – dieselbe Quelle wie der Trainer, keine Doppelrechnung.
> - **Was in den Karteikasten kommt (geändert 2026-10-10):** nur Vokabeln, die **nicht
>   gewusst** wurden. Eine falsche Antwort legt die Karte in Box 1 an; richtige Antworten
>   schieben nur Karten weiter, die schon im Kasten liegen. Eine auf Anhieb richtige Karte
>   bleibt draußen (`karteAntwort()` → `{ box: 0 }`, nichts wird gespeichert). Vorher kam jede
>   beantwortete Vokabel hinein, richtige sofort in Box 2. Bereits gespeicherte Karten aus
>   dieser Zeit bleiben unverändert im Kasten, denn man kann ihnen nicht ansehen, ob sie je
>   falsch waren.
> - **Ausscheiden (2026-10-10):** Eine **richtige Antwort in Box 3** löscht die Karte aus
>   dem Kasten – sie gilt als gelernt. Sonst würde Box 3 nur wachsen. Wer sie später wieder
>   vergisst, legt sie mit einer falschen Antwort neu in Box 1 an. Es gilt dieselbe
>   Einmal-pro-Tag-Regel wie beim Aufsteigen: Eine Karte, die erst **heute** nach Box 3
>   aufgestiegen ist, scheidet heute nicht gleich wieder aus („nur falsche Karten
>   wiederholen" würde sie sonst sofort hinauswerfen). Zählt jede richtige Antwort – auch
>   in einer normalen Kapitel-Runde, nicht nur in der Wiederholung. `karteAntwort()` meldet
>   das Ausscheiden wie „nie im Kasten" als `{ box: 0 }`.
> - **Button „Alle Karten entfernen"** ganz unten auf der Seite (Bereich „Karteikasten
>   leeren"): Er ruft `LBFortschritt.kastenLeeren()` auf und löscht **nur** die Karten –
>   geübte Kapitel, Grammatik und Quiz-Ergebnisse bleiben (das macht dagegen der Button
>   auf der Datenschutzseite über `alleLoeschen()`). Zweistufig mit Rückfrage statt
>   `confirm()`, weil In-App-Browser native Dialoge teils unterdrücken. Der Bereich
>   erscheint, sobald irgendetwas gespeichert ist – auch bei nur noch verwaisten Karten.
> - **Schlüssel-Auflösung:** Im Karteikasten stehen nur Schlüssel `"Kapitel|bosnische Form"`
>   (gebaut von `cardKey()` im Trainer). Die Seite löst sie rückwärts auf: erst exakter
>   Treffer als Einzelkarte (wichtig, weil `bolan / bona` ein *Einzel*eintrag mit „ / " im
>   Wort ist), dann Aufteilen am „ / " und gleiche `par_id` → Aspektpaar. ⚠️ Ändert sich der
>   Schlüsselaufbau im Trainer, muss `loeseSchluesselAuf()` hier mitgezogen werden.
> - **Die Seite löscht nie etwas.** Nicht auflösbare Schlüssel (Kapitel-Neunummerierung)
>   werden nur ignoriert und mit einem Hinweis genannt; aufgeräumt wird ausschließlich vom
>   Trainer (`kartenAufraeumen()`). Grund: Ein Fehler in der neuen Auflösung dürfte keine
>   gültigen Lerndaten vernichten. Die Plakette in `lernen-uebersicht.html` zählt deshalb
>   die rohen fälligen Schlüssel und kann in diesem Sonderfall kurz höher sein als die Zahl
>   auf der Seite.
> - **Trainer ohne Kapitel (`?wiederholung=1`, nur ohne `?kapitel=`):** keine Teil-Auswahl,
>   keine Vor-/Zurück-Kategorie, „Beenden" und der Zurück-Button führen zur Karteikasten-Seite.
>   Die Quiz-Ablenker kommen dort aus dem Kapitel der abgefragten Karte (sonst gäbe es bei
>   weniger als vier fälligen Karten Fragen mit nur einer Antwort). Neu im Ergebnisbildschirm
>   jeder Wiederholungs-Runde: „Weitere fällige Karten (n)", wenn mehr als eine Runde fällig war.
> - **Prüfung:** `Werkzeuge/test_lernen_uebung.py` ist hier **nicht anwendbar** (es verlangt die drei
>   Übungsbildschirme); Head, Favicon und SEO-Teil laufen durch, die Struktur-Fehler sind
>   erwartet. Stattdessen `Werkzeuge/test_seo.py` + `Werkzeuge/test_usability.py` auf die Seite und den
>   Trainer, und die Wege im Browser durchspielen (leerer Kasten, nichts fällig, fällig,
>   Aspektpaar, verwaiste Karte, ?wiederholung=1 ohne fällige Karten).
> - **`noindex, follow`:** Der Inhalt entsteht erst im Browser aus dem persönlichen
>   Karteikasten; eine Suchmaschine sähe nur eine leere Hülle. Die Seite steht deshalb
>   nicht in der Sitemap.

> ⚠️ **Lern-Tagebuch „Moj dnevnik" (Version 1, 2026-12-16) ist keine Übung mit richtig/falsch,
> sondern eine Schreibroutine: jeden Tag eine Leitfrage, ein paar eigene Sätze, gespeichert nur
> im Browser.** Quelle der Wahrheit ist `Doku/Status/KONZEPT_Tagebuch.md`; hier nur die Regeln,
> die bei jeder Änderung gelten.
>
> - **Eigener Speicher, eigenes Modul.** Key `linguabosna.tagebuch`, getrennt von
>   `linguabosna.fortschritt`; Logik in `Code/LB_tagebuch.js` (`window.LBTagebuch`). Das Modul
>   wird **nicht** über `LB_main.js` geladen, sondern per `<script defer>` nur auf drei Seiten:
>   `lernen-tagebuch.html`, `lernen-uebersicht.html` (Plakette) und `LB_93_Datenschutz.html`
>   (Abschnitt 12). Wegen `defer` starten diese Seiten erst in `DOMContentLoaded`.
> - **Datenschutz-Regeln (Konzept 7.3, verbindlich):** nichts in die Adresszeile (kein `?`, kein
>   `#`, kein Datum); `document.title` bleibt fest; **keine** GoatCounter-Ereignisse; kein
>   `fetch` außer `tagebuch_data.json`; Eintragstexte **überall nur mit `textContent`** (auch
>   beim Import und auf der Datenschutzseite); Teilen nur auf Klick über `navigator.share` oder
>   die Zwischenablage, nie `mailto:` oder eine URL mit Text. Die Plakette auf der Übersicht
>   zeigt nur „Heute geschrieben ✓", nie einen Auszug oder eine Anzahl; die Statuszeile der
>   Datenschutzseite nur Anzahlen.
> - **Kein richtig/falsch, keine Korrektur.** Die Seite bewertet keinen Text. Hilfen sind
>   Satzanfang, Beispiel, Wörter, der Wörterbuch-Link (neuer Tab, **ohne** Parameter aus dem
>   eigenen Text) und die Checkliste; korrigiert wird außerhalb („Zur Korrektur teilen"), die
>   korrigierte Fassung kann man einfügen.
> - **Sichern & Wiederherstellen (Session 4):** Export als `linguabosna-tagebuch-JJJJ-MM-TT.json`
>   (nur Einträge, keine Einstellungen; Feld `format: "linguabosna-tagebuch"`). Der Import
>   **ergänzt nur fehlende Tage, überschreibt nie** und prüft jeden Eintrag (echtes Datum, nicht
>   nach morgen, Text ≤ 3.000 Zeichen); er schreibt in **einem** Schritt, scheitert das, bleibt
>   der alte Stand. Rückmeldung „x übernommen, y übersprungen". Die Erinnerung ans Sichern
>   erscheint ab 5 neuen/geänderten Einträgen **und** 14 Tagen seit der letzten Sicherung,
>   „Später" = 7 Tage Ruhe. Die Schwellen stehen nur oben in Abschnitt 6 von `LB_tagebuch.js`.
> - **Kein `confirm()`/`alert()`**, auch nicht beim Löschen: In-App-Browser (Instagram, Facebook)
>   unterdrücken native Dialoge. Löschen ist zweistufig im Knopf, ein einzelner Eintrag hat
>   außerdem „Rückgängig". Für In-App-Browser gibt es oben auf der Seite einen eigenen Hinweis
>   mit „Adresse kopieren" (Erkennung über den User-Agent, `inAppBrowser()`).
> - **Neue Leitfragen** kommen nur in die JSON, nie ins HTML; jede neue Frage geht durch den
>   `bosnisch-pruefer`. Die Frage des Tages wird aus dem Datum berechnet (Konzept 3.2) – wer
>   Fragen umsortiert oder löscht, ändert die Frage aller künftigen Tage, nicht die alten
>   Einträge (dort steht die Frage als Text mit drin).
> - **Indexiert und in der Sitemap** (anders als der Karteikasten): Für Suchmaschinen gibt es den
>   festen Block „So funktioniert's" mit drei Beispielfragen unten auf der Seite.
> - **Prüfung:** `Werkzeuge/test_lernen_uebung.py` ist hier **nicht anwendbar** (keine drei
>   Übungsbildschirme). Stattdessen `Werkzeuge/test_seo.py` + `Werkzeuge/test_usability.py` auf
>   `lernen-tagebuch.html`, `lernen-uebersicht.html` und `LB_93_Datenschutz.html`, dazu die
>   Browser-Liste aus Konzept 9 (erster Besuch, Schreiben, Neuladen, Tab beim Tippen schließen,
>   anderer Tag, Bearbeiten, Löschen + Rückgängig, Teilen, korrigierte Fassung, Export, Import
>   mit Überschneidung, kaputte Datei, gesperrter Speicher, In-App-Hinweis, Erinnerung, alles
>   löschen, 320–900 px). Wer die Seite ändert, spielt diese Wege erneut durch.

> ⚠️ **Lückentext-Thema `genitiv` (B1, 2026-09-06) – zwei Regeln, die beim Bau
> entstanden sind und für jedes weitere Kasus-Set gelten:**
>
> **(a) Der Übungspool folgt dem Zuschnitt der Grammatikseite, nicht dem, was
> „auch noch stimmt".** Die Genitivseite hat ihre Sonderformen bewusst nach C1
> ausgelagert (Dualreste ruku/nogu/očiju/gostiju, die Cluster-Ausnahme
> st/zd/št/žd, c → č in stričeva, die Sibilarisierungsfalle učenik/učenica,
> sat vs. satovi). Diese Formen sind in der B1-Übung deshalb **nicht** enthalten
> – sonst prüft die Übung Stoff, den die zugehörige Erklärseite nicht liefert,
> und der Lernende scheitert an etwas, das er nicht lesen konnte. Beim Ergänzen
> weiterer Sätze also erst die Grammatikseite lesen, dann schreiben.
> Aus demselben Grund fehlen im Set auch **flüchtige a im Singular**
> (ručak → ručka, posao → posla, otac → oca, vjetar → vjetra): B1 lehrt sie nicht.
> Die zwei Ausnahmen `novac → novca` und `vrijeme → vremena` stehen wörtlich auf
> der Erklärseite („Nemam novca.", „Nemam vremena.") und werden im Feedback
> jeweils mitbegründet.
>
> **(b) Genitiv der Verneinung nur dort, wo er zwingend ist.** Nach dem
> unpersönlichen `nema` („es gibt kein") ist der Genitiv obligatorisch –
> „Nema mjesta.", „U kući nema vode." Nach persönlichem `nemam` + **zählbarem**
> Objekt ist er dagegen nur *bevorzugt*: „Nemam poklon" ist neben „Nemam poklona"
> gängig. Solche Sätze wurden aussortiert (dieselbe Eindeutigkeits-Regel wie in
> Set 2 der Aspektwahl), weil die Übung sonst korrekte Antworten als falsch
> wertet. Geblieben sind bei `nemam` nur Massen- und Abstraktbegriffe
> (novca, mesa, vremena) sowie das Sammelwort braće.
>
> ⚠️ **Lückentext-Thema `lokativ` (A2, 2026-09-07) – zwei Regeln, die für jedes
> weitere Kasus-Set mit Wechselpräpositionen gelten:**
>
> **(a) Distraktoren dürfen nie die Dativform sein.** Der Lokativ Singular ist beim
> Substantiv **identisch mit dem Dativ** (`gradu`, `školi`, `selu` – steht so als
> mini-note auf der Erklärseite). Ein „Dativ-Distraktor" wäre also exakt dieselbe
> Zeichenkette wie die Lösung. Distraktoren kommen deshalb ausschließlich aus
> Nominativ, Genitiv und Akkusativ. Der `bosnisch-pruefer` hat daran **einen** Fall
> gefunden, den die Regel allein nicht abfängt: Bei der i-Deklination fallen
> Nominativ Plural und Lokativ **Singular** zusammen (`vijesti`), der harmlos
> gemeinte Nom.-Pl.-Distraktor wäre also im Singular eine gültige Antwort gewesen.
> Der Satz hat deshalb ein pluralerzwingendes Wort bekommen („u **svim** vijestima").
> Faustregel: Bei Plural-Aufgaben muss der Satz den Plural erzwingen (Demonstrativ
> oder Adjektiv im Plural), nicht nur der Grundform-Hinweis „(Plural)".
>
> **(b) In den wo?/wohin?-Sätzen muss das Verb die Richtung erzwingen.** Der Kontrast
> Lokativ/Akkusativ bei denselben Präpositionen `u`/`na` ist das didaktische
> Alleinstellungsmerkmal der Seite und stellt 16 der 60 Sätze – als 8 Minimalpaare
> mit demselben Wort in beiden Richtungen („Učim u školi." / „Idem u školu."). Ein
> Satz, der beide Lesarten zulässt, wertet eine richtige Antwort als falsch; das ist
> dieselbe Eindeutigkeits-Regel wie in Set 2 der Aspektwahl. Aussortiert wurden
> deshalb Verben, die in beide Richtungen gehen (`trčati u sobu` = hinein / `u sobi`
> = darin herumlaufen) sowie `idem kući`, das ohne Präposition im Dativ steht.
>
> **Der Pool folgt auch hier dem Zuschnitt der Erklärseite** (Regel (a) beim Genitiv,
> siehe unten). Nicht enthalten, weil die A2-Seite es nicht lehrt: Sibilarisierung im
> Feminin Singular (`knjiga → knjizi`, `majka → majci`, `djevojka → djevojci`),
> flüchtiges a (`posao → poslu`, `novac → novcu`), Neutra mit `-en-`/`-et-`
> (`vrijeme → vremenu`) und Feminina auf Konsonant im **Singular**. Im **Plural**
> sind Feminina auf Konsonant dagegen enthalten (`vijestima`, `stvarima`), weil die
> Seite `-ima` dort ausdrücklich lehrt. Diese Abgrenzung steht zusätzlich im Feld
> `_hinweis` des Themas in der JSON – dort nachsehen, bevor Sätze ergänzt werden.
>
> ⚠️ **Lückentext-Thema `dativ` (B1, 2026-09-07) – der Kasus mit den meisten
> Formzusammenfällen, deshalb die strengste Distraktor-Regel des ganzen Sets:**
>
> **(a) Zwei Kasus-Zusammenfälle statt einem.** Beim Lokativ galt schon: Lokativ Sg =
> Dativ Sg. Beim Dativ kommt der Plural dazu – **Dativ Pl = Lokativ Pl = Instrumental
> Pl** (alle `-ima`/`-ama`). Ein Distraktor aus einem dieser Kasus wäre also buchstäblich
> dieselbe Zeichenkette wie die Lösung. Distraktoren kommen deshalb ausschließlich aus
> **Nominativ, Genitiv und Akkusativ** – im Plural konkret aus Nominativ Plural und
> Genitiv Plural (`prijatelji`/`prijatelja`, `sestre`/`sestara`, `sinovi`/`sinova`).
>
> ⚠️ **Der Genitiv-Plural-Distraktor braucht trotzdem ein Attribut im Dativ Plural
> davor – Befund des `bosnisch-pruefer`, und er gilt für jedes künftige Kasus-Set.**
> Die naheliegende Annahme „Gen. Pl. ist keine Dativform, also ist der Distraktor
> sicher" trägt nicht: Im Plural ist der **Possessivgenitiv** die einzige
> normgerechte Ausdrucksweise (ein Possessivadjektiv gibt es dort nicht), und damit
> ist „Dajem knjige **prijatelja**." ein völlig korrekter Satz – nur eben „Ich gebe
> die Bücher *der Freunde*" statt „*den Freunden* Bücher". Fünf Aufgaben waren
> davon betroffen und haben ein Attribut bekommen (`starim`, `novim`, `svim`,
> `svojim`), das die Genitiv-Lesart ausschließt: `starim` kann kein Genitiv Plural
> sein (der wäre `starih`). **Faustregel: Steht ein Genitiv Plural in der Wortbank,
> gehört ein Adjektiv oder Possessivum im Dativ Plural vor die Lücke.**
> Im **Singular** ist die Lage umgekehrt entspannt: Dort verlangt die Norm bei einer
> unerweiterten Personenbezeichnung das Possessivadjektiv (`bratovu knjigu`, nicht
> `knjigu brata`), der Genitiv-Distraktor bleibt also ungrammatisch – die 13
> Singular-Aufgaben stehen deshalb bewusst ohne Attribut.
>
> Wo eine **Singularform** als Distraktor steht (`selima` gegen `selo`), erzwingt
> ebenfalls ein Adjektiv im Plural die Lesart („ka **malim** selima").
>
> **(b) Die Pronomen-Gruppe („… mi je") passt ins Wortbank-Schema – mit einer Regel.**
> Gruppe 3 der Erklärseite füllt die Lücke nicht mit einem Substantiv, sondern mit einem
> Dativ-Pronomen (`Hladno mi je.`). Das funktioniert im vorhandenen Schema unverändert:
> `grundform` trägt das **Nominativ-Pronomen mit deutscher Glosse** (`"ja (ich)"`,
> `"oni (sie, Plural)"`) – das ist dieselbe Rolle wie `"žena (Plural)"` bei Substantiven,
> nur mit Glosse, weil `mi` sonst mit dem Dativ von `ja` verwechselbar wäre. ⚠️ **Die
> Distraktoren müssen aus DERSELBEN Person kommen** (Akkusativ- oder Nominativform:
> `mi` gegen `me`/`ja`, `joj` gegen `je`/`ona`). Ein Pronomen einer *anderen* Person wäre
> ein grammatisch einwandfreier Satz mit anderer Bedeutung – die Übung würde eine
> richtige Antwort als falsch werten (dieselbe Eindeutigkeits-Regel wie in Set 2 der
> Aspektwahl). Weil die Übersetzung erst **nach** der Antwort im Feedback erscheint,
> ist der `grundform`-Hinweis die einzige Information, die die Person festlegt – er
> darf deshalb bei Pronomen nie fehlen.
>
> Genau **eine** Aufgabe bricht diese Regel bewusst: „Toplo ___ je u sobi." (1. Pl.)
> hat als zweiten Distraktor die betonte Langform `nama`. Die ist zwar ein Dativ, an
> dieser Stelle aber trotzdem unmöglich – die Enklitika `je` muss an zweiter Stelle
> stehen (`Nama je toplo`, nie *`Toplo nama je`*). Der Grund für die Ausnahme:
> Die Nominativform `mi` scheidet hier aus, weil sie zufällig mit dem Dativ von `ja`
> zusammenfällt und „Toplo **mi** je" ein korrekter Satz wäre. Die Aufgabe prüft
> damit als einzige Syntax statt Morphologie; das steht auch im `_hinweis` der JSON.
>
> **(c) Der Pool folgt auch hier dem Zuschnitt der Erklärseite.** Nicht enthalten, weil
> die B1-Seite es nicht lehrt: flüchtiges a (`otac → ocu`, `posao → poslu`, `pas → psu`),
> Neutra mit `-en-`/`-et-` (`vrijeme → vremenu`), Feminina auf Konsonant, Maskulina auf
> `-a` (`komšija → komšiji`, `kolega → kolegi`, `tata → tati`) und die Palatalisierung im
> Maskulin Plural (`učenik → učenicima`). Beim Lautwandel im Feminin Singular sind nur
> `-ka → -ci` und `-ga → -zi` drin; `-ha` (`snaha → snasi`) fehlt bewusst, weil die Seite
> `-ha` zwar in der Regel nennt, aber kein Beispiel zeigt – und h wird zu **s**, nicht zu z.
> Ebenso ausgelassen sind die **Ausnahmen** des Lautwandels (`baka → baki`, `tetka → tetki`,
> `mačka → mački`, `kćerka → kćerki`), die die Seite nicht behandelt. Alles davon steht
> zusätzlich im Feld `_hinweis` des Themas.
>
> ⚠️ **Lückentext-Thema `instrumental` (B1, 2026-09-07) – der Kasus, bei dem die
> Distraktor-Regel je nach Numerus umschlägt:**
>
> **(a) Singular und Plural brauchen gegenläufige Distraktoren.** Im **Singular** ist der
> Instrumental (`-om`/`-em`) der einzige Kasus, der mit keinem anderen zusammenfällt –
> Nominativ, Genitiv, Akkusativ und sogar Dativ/Lokativ sind dort als Distraktor
> unbedenklich. Das ist die Ausnahme gegenüber den Sets `lokativ` und `dativ`. Im
> **Plural** gilt dagegen die strengste Variante der Regel: Instrumental Pl = Dativ Pl =
> Lokativ Pl (alle `-ima`/`-ama`), also kommen die Distraktoren nur aus Nominativ Plural,
> Genitiv Plural oder aus einer **gar nicht existierenden** Form. Letztere sind hier
> besonders ergiebig, weil sie den verlängerten Plural-Stamm prüfen, den die Seite lehrt:
> `ključevima` gegen `ključima`, `krovovima` gegen `krovima`, `stolovima` gegen `stolima`.
> Solche Formen sind sicher, weil sie im Standard nicht existieren – und sie umgehen die
> Kasus-Syncretismen ganz.
>
> **(b) Das Kernthema „Werkzeug ohne s / Begleitung mit s/sa" braucht zwei verschiedene
> Aufgabenbauweisen.** Werkzeug-Sätze enthalten selbst **kein** s/sa – sonst verriete die
> Präposition die Antwort; stattdessen steht die falsche s-Variante als **Distraktor** in
> der Wortbank (`s nožem` gegen `nožem`). Begleitungs-Sätze haben s/sa im Satztext, dort
> ist nur die Form gefragt. Der `bosnisch-pruefer` hat die s-Distraktoren einzeln geprüft
> und bestätigt: „Režem hljeb s nožem", „Plaćam s karticom" usw. sind belegbar falsch, nicht
> bloß dispräferiert – die Aufgaben sind also fair.
>
> **(c) Bei `s`/`sa` wird nur die Richtung geprüft, in der `sa` zwingend ist** (vor
> s/z/š/ž und bei `sa mnom`). Die Gegenrichtung wäre unfair, weil `sa` vor anderen Lauten
> umgangssprachlich ebenfalls vorkommt (`sa bratom`) – dieselbe Eindeutigkeits-Regel wie
> überall sonst. In diesen sechs Aufgaben steckt die **Präposition mit in der Lücke**
> (`loesung: "sa šećerom"`); das ist im vorhandenen Schema die einzige Stelle mit
> mehrwortigen Lösungen und funktioniert ohne Codeänderung, weil die Wortbank den
> Lösungsstring nur anzeigt und vergleicht.
>
> **(d) `braća`/`djeca` sind der einzige Ort im ganzen Lückentext, an dem eine Dativform
> bewusst als Distraktor steht** (`braći`, `djeci` gegen `braćom`, `djecom`) – genau weil
> sich Dativ und Instrumental hier **unterscheiden**, anders als bei echten Pluralformen.
> Dasselbe Wortpaar zeigt damit den Kontrast zu den Sets `dativ` und `lokativ`.
>
> ⚠️ **(e) Befund des `bosnisch-pruefer`, der für jedes künftige Präpositions-Set gilt:
> Bewegungsverben machen `nad`/`pod`/`pred` mehrdeutig.** Vier Sätze standen ursprünglich
> mit `letjeti` („Avion leti nad gradom", „Ptice lete nad kućama") – und `nad` + **Akkusativ**
> ist bei Bewegung eine reguläre Richtungsangabe („Ptica leti nad kuću"). Damit wären die
> Akkusativ-Distraktoren verteidigbar gewesen. Alle vier sind auf statische Prädikate
> umgestellt (`Sunce je nad …`, `Zvijezde su nad …`, `Nad … je magla`). Faustregel:
> **Nur `biti`/`je`/`su`, `spavati`, `stajati`, `čekati`, `sjediti`** – kein Verb, das eine
> Bewegung ausdrückt.
>
> ⚠️ **(f) Zweiter Befund, der genauso allgemein gilt: Ein objektloser Satz macht den
> Akkusativ-Distraktor selbst zum Objekt.** „Plaćam ___." mit dem Distraktor `karticu`
> ergibt „Plaćam karticu" = „ich zahle die Kartengebühr", „Djeca crtaju ___." mit `olovke`
> ergibt „die Kinder malen Stifte ab" – beides korrektes Bosnisch. Beide Aufgaben haben ein
> Objekt bekommen („Plaćam **račun** karticom", „Djeca crtaju **kuću** olovkama"). Ebenso
> gefährlich: ein Satz **ohne Subjekt**, weil 3. Person Singular und Imperativ gleich lauten –
> „Sjedi za ___ i radi." war auch als „Setz dich an den Computer!" lesbar und damit als
> Richtung; jetzt „**Tata** sjedi za računarom".
>
> **(g) Der Pool folgt auch hier dem Zuschnitt der Erklärseite.** Nicht enthalten, weil die
> B1-Seite es nicht lehrt: flüchtiges a (`otac → ocem`, `pas → psom`, `vjetar → vjetrom`),
> Neutra mit `-en-`/`-et-` (`vrijeme → vremenom`, `jaje → jajetom`), Feminina auf Konsonant
> (`noć → noću`, `so → solju`), Maskulina auf `-a` (`komšija → komšijom`) und die
> Dissimilation e…e → `-om` (`mjesec → mjesecom`). `među` steht nur im Plural, `između` +
> Genitiv kommt bewusst gar nicht vor, und `za` wird nur in der gelehrten Bedeutung
> „am (Tisch/Computer) sitzen" geübt – nicht als „hinterherlaufen" (`trčati za nekim`), wo
> eine Akkusativ-Lesart möglich wäre. Alles davon steht zusätzlich im Feld `_hinweis`.
>
> ⚠️ **Lückentext-Thema `gemischt` (B1, 2026-09-08) – das Abschluss-Review über die fünf
> Einzel-Sets, und technisch wie sprachlich das anspruchsvollste:**
>
> **(a) Die Aufgabe ist eine andere.** In den fünf Einzel-Themen steht der Fall schon fest,
> gefragt ist nur die Form. Hier muss der Lernende den Fall erst am Kontext **erkennen**
> (Verb, Präposition, Funktion) – die Wortbank zeigt deshalb Formen desselben Wortes aus
> **verschiedenen** Fällen, und es sind **drei Distraktoren statt zwei** (bei sechs
> konkurrierenden Fällen wären zwei zu wenig). 78 Sätze, exakt 13 je Fall.
> Der Wortschatz ist bewusst fast vollständig aus den fünf geprüften Sets wiederverwendet:
> dieselben Lemmata über mehrere Fälle hinweg sind didaktisch erwünscht, und die Wörter
> sind schon einmal durch den `bosnisch-pruefer` gelaufen.
>
> **(b) Vokativ ist bewusst NICHT dabei.** Die Anrede konkurriert grammatisch mit keinem
> anderen Fall – eine Position, die auch ein anderer Fall einnehmen könnte, gibt es dort
> nicht. Eine „Vokativ oder was?"-Aufgabe wäre didaktisch unehrlich einfach.
> **Nominativ dagegen gehört rein**, gerade weil er beim Fälle-Mischen am häufigsten
> vergessen wird: Die Grundform selbst ist die Lösung, die anderen Fälle sind die Falle.
>
> **(c) Neues Feld `fall` je Aufgabe + stratifizierte Ziehung.** Bei rein zufälliger
> Ziehung könnte eine Runde 10× denselben Fall liefern. `lernen-luckentext.html` gruppiert
> deshalb nach `fall` und zieht reihum je eine Aufgabe pro Gruppe – dasselbe Verfahren wie
> in `lernen-aspektwahl.html` (dort nach `korb`/`kategorie`). Nachgemessen über 2.000
> simulierte Runden: **jede** Runde enthält alle sechs Fälle, nie mehr als zwei desselben.
> ⚠️ Die Umschaltung hängt am **Vorhandensein des Feldes**, nicht an der Themen-ID
> (`alle[0].fall`): Die fünf Einzel-Themen haben es nicht und verhalten sich unverändert
> (nachgeprüft), ein künftiges zweites Misch-Thema bekommt die Stratifizierung geschenkt.
> Dazu kommt eine Auswertung „Wo lagen die Fehler?" nach Fall im Ergebnis-Bildschirm,
> analog zur Auswertung nach Regeltyp bei der Aspektwahl – sie nutzt **dieselben
> CSS-Klassen** (`.kategorie-auswertung`, `.kat-zeile`, `.kat-name`, `.kat-score`), es war
> also kein neues CSS nötig. Die Klartext-Namen stehen im neuen Themenfeld `faelle`;
> bei weniger als zwei Fällen blendet sich die Box selbst aus, deshalb sieht der
> Ergebnis-Bildschirm der Einzel-Themen aus wie vorher.
>
> **(d) Die Kollisions-Tabelle ist hier der Kernrisiko-Punkt** – verschärft gegenüber den
> Einzel-Sets, weil jetzt gezielt mehrere Fälle gegeneinander antreten. Vor dem Ergänzen
> weiterer Sätze durchgehen (steht ausführlich auch im `_hinweis` des Themas):
> - **Dativ Sg = Lokativ Sg** bei allen Geschlechtern (`bratu`, `sestri`, `gradu`). Kein
>   Problem, solange die Lösung nicht als Distraktor danebensteht – sie *ist* die andere Form.
> - **Dativ Pl = Lokativ Pl = Instrumental Pl** (`-ima`/`-ama`). Im Plural gibt es damit nur
>   vier unterscheidbare Optionen statt sechs. Das Set ist deshalb fast reiner **Singular**;
>   nur zwei Genitiv-Plural-Aufgaben sind dabei, beide mit **langem Plural**
>   (`grad → gradova`, `student → studenata`), wo sich Genitiv Singular und Plural
>   unterscheiden. Wörter ohne langen Plural (`selo → sela`, `konj → konja`) sind
>   ausgeschlossen, weil Gen. Sg. und Gen. Pl. dort dieselbe Zeichenkette sind.
> - **Genitiv Sg = Akkusativ Sg bei BELEBTEN Maskulina** (`studenta`, `brata`). Das ist hier
>   kein Fehler, sondern die Lektion – die Erklärung benennt es ausdrücklich. Bei
>   **unbelebten** Maskulina gilt es nicht (`grada` ist nur Genitiv, der Akkusativ ist `grad`).
> - **Genitiv Pl Feminin (kurze Form) = Nominativ Sg** (`kuća`, `škola`, `voda`). Deshalb
>   steht in Genitiv-**Singular**-Aufgaben mit Feminina **kein Nominativ-Distraktor**.
> - **Genitiv Sg = Nominativ Pl = Akkusativ Pl bei Feminina** (`knjige`, `djevojke`). Diese
>   `-e`-Form steht nur dort in der Wortbank, wo ein Attribut den Singular erzwingt
>   („Čitam **zanimljivu** ___" mit `knjige`); sonst wäre sie als Plural-Objekt korrekt
>   („Vidim djevojke." = „Ich sehe Mädchen.").
>
> **(e) Nominativ-Aufgaben brauchen eine eigene Absicherung – der subtilste Befund beim Bau.**
> Ohne Attribut wäre der Dativ-Distraktor als indirektes Objekt eines Satzes mit
> weggelassenem Subjekt gültig: „___ čita knjigu." mit `studentu` ergibt
> „**Studentu** čita knjigu." = „Er liest **dem Studenten** ein Buch." – korrektes Bosnisch.
> Jede Nominativ-Aufgabe hat deshalb eines von dreien: ein Attribut im Nominativ
> (`moj`/`moja`/`ova`/`naš`/`ovaj`/`ta`), ein kongruierendes Prädikatsadjektiv
> („___ je danas **hladna**.") oder ein intransitives Verb ohne mögliches Dativobjekt
> („Napolju pada ___.", „Danas ___ ne radi."). Das ist dieselbe Denkweise wie beim
> Attribut-Fix im Dativ-Set, nur an der Gegenseite.
>
> **(f) Dativ-Aufgaben mit direktem Objekt stellen den Dativ VOR das Objekt**
> („Dajem ___ knjigu.", „Djeca su dala ___ poklon."). Nachgestellt wäre der
> Genitiv-Distraktor als Possessivattribut lesbar („Dajem knjigu **sestre**." = „Ich gebe
> das Buch **der Schwester**."). Die Voranstellung ist zugleich die natürlichere
> Wortstellung – der Fix kostet also nichts.
>
> ⚠️ **Das reicht aber nicht – Befund des `bosnisch-pruefer`, und die eigentlich neue Regel
> dieses Sets:** Ein Genitiv-Distraktor im Singular darf **weder hinter dem Objekt noch
> hinter dem Subjekt** stehen. „Profesor ___ objašnjava novi zadatak." war nach Regel (f)
> sauber (der Dativ steht vor dem Objekt), aber das **vorangestellte Subjekt** öffnete
> dieselbe Lücke von der anderen Seite: „Profesor **studenta** objašnjava novi zadatak."
> = „Der Professor **des Studenten** erklärt die neue Aufgabe." Bei `student` trägt auch
> die Possessivadjektiv-Regel des Dativ-Sets nicht, denn `profesor studenta` ist die
> übliche Ausdrucksweise. Der Satz steht jetzt als „Profesor objašnjava ___ novi zadatak."
> – hinter der Lücke ein Verb statt eines Substantivs. **Faustregel: Vor einer
> Dativ-Lücke mit Genitiv-Distraktor darf kein Substantiv stehen.**
>
> **(g) Die Eindeutigkeitsregeln der Einzel-Sets gelten unverändert weiter:** Sätze mit
> `u`/`na` nutzen nur eindeutig statische Verben (→ Lokativ: `biti`, `raditi`, `živjeti`,
> `stajati`, `igrati se`, `učiti`, `plivati`, `ima`) oder eindeutig gerichtete
> (→ Akkusativ: `ulaziti`, `ići`, `penjati se`). `pod`/`nad`/`pred`/`za` nur mit statischen
> Prädikaten. Werkzeug-Sätze im Instrumental haben **immer schon ein Objekt**
> („Režem **hljeb** ___.", „Otvaram **vrata** ___."), sonst wäre der Akkusativ-Distraktor
> selbst als Objekt lesbar (Befund (f) des Instrumental-Sets).
>
> ⚠️ **(g2) Der zweite neue Risikotyp: die Doppelnatur einzelner Wörter.** Nicht der
> Kasus-Zusammenfall war beim Bau die Hauptfehlerquelle, sondern Wörter, die in derselben
> Position **zwei Wortarten** sein können. „Pišem **dugo** ___." sah wie ein sicheres
> Attribut-Muster aus (analog zu „Čitam **zanimljivu** knjigu"), aber `dugo` ist auch
> Zeitadverb – und dann ist der Distraktor `pisma` als Akkusativ **Plural** korrekt:
> „Pišem dugo pisma." = „Ich schreibe seit Langem Briefe." Der Bestand selbst führt `dugo`
> als Adverb („lange", A1), was den Befund bestätigt. Der Satz heißt jetzt „Pišem **ovo**
> ___." – ein Demonstrativum kann nicht adverbial gelesen werden und legt zusätzlich den
> Singular fest (der Plural wäre `ova pisma`). **Faustregel: Ein Attribut, das den Numerus
> absichern soll, darf selbst kein Adverb sein** – das schließt `dugo`, `kratko`, `dobro`,
> `često` aus. Demonstrativa (`ovo`, `ova`, `taj`) und Possessiva (`moj`, `tvoje`) sind
> dafür sicher.
>
> **(h) `žena` wurde bewusst NICHT verwendet**, obwohl `grammatik-faelle.html` es als
> Musterwort für alle sieben Fälle benutzt: Das Wort fehlt weiterhin im Bestand
> (`Doku/Status/VOKABEL_BACKLOG.md`). Es war auch nicht nötig – `sestra`, `majka`, `škola`, `kuća`,
> `knjiga`, `soba`, `prijateljica`, `učiteljica`, `komšinica` und `prodavnica` zeigen
> dasselbe Feminin-Paradigma und stehen alle im Bestand. Bei den Dativ-/Lokativ-Formen sind
> Wörter auf `-ka`/`-ga` (`knjiga → knjizi`, `djevojka → djevojci`) nur als **Distraktor**
> im Spiel, nie als Lösung – die Sibilarisierung lehrt die A2-Lokativseite nicht.
>
> **(i) Verlinkt ist die Übung von `grammatik-faelle.html` (A1)** – der einzigen Seite, die
> alle sieben Fälle gemeinsam einführt. Der CTA-Text weicht dort bewusst vom üblichen
> „Lust auf mehr?" ab: Die Übung setzt B1-Wissen voraus, das A1-Publikum dieser Seite hat
> es noch nicht. Deshalb „Für später, wenn du die einzelnen Fälle schon geübt hast …".
>
> **`lernen-aspektwahl.html` kennt vier Aufgabentypen**, gesteuert über das Feld `typ` im Set:
> `typ` fehlt (= „signal") zeigt einen Ausdruck mit drei Korb-Buttons; `typ: "satz"`
> zeigt einen Lückensatz mit zwei Verbformen; `typ: "situation"` zeigt eine deutsche
> Absichtsbeschreibung mit zwei vollständigen bosnischen Sätzen; `typ: "text"` zeigt
> einen Erzähltext, dessen fünf Lücken nacheinander gefüllt werden. Alle teilen sich
> Fortschritt, Feedback, Ergebnis und die Auswertung nach Regeltyp. Set 2 und 4 nutzen
> die vorhandenen Lückentext-Klassen (`.uebung-satz`, `.luecke`, `.wortbank`) aus
> `Style_4_Lernen.css`; neu sind nur `.signal-mark` (Set 2), `.satzwahl` und
> `.feedback-variante` (Set 3) sowie `.erzaehl-text` und die Lücken-Zustände (Set 4).
>
> **Stratifiziert gezogen wird in Set 1–3, nach unterschiedlichen Feldern:**
> Set 1 nach `korb` (sonst wäre der kleinste Korb kaum vertreten), Set 2 und 3 nach
> `kategorie` – bei 9 bzw. 7 Mustern und 10 Fragen deckt so jeder Durchgang alle
> Muster ab und liefert bei Wiederholung andere Aufgaben desselben Musters.
> **Set 4 zieht anders:** zwei ganze Texte (`TEXTE_PRO_RUNDE`), aus deren Lücken eine
> flache Liste gebaut wird – 2 × 5 = wieder 10 Aufgaben. Die Lücken bleiben dabei
> bewusst in Textreihenfolge, weil eine Geschichte nur der Reihe nach Sinn ergibt.
> Dadurch funktionieren Fortschritt, Statistik und Ergebnis unverändert weiter; nur
> die Beschriftungen wechseln („Lücke 3 von 10", „Nächster Text →").
>
> ⚠️ **Erzähltexte brauchen härtere Lücken als Einzelsätze (Befund zu Set 4):**
> Im Textformat gibt es **kein „entscheidet nicht"-Ventil** wie in Set 1 – jede Lücke
> muss eine eindeutige Lösung haben, sonst wertet die Übung gutes Bosnisch als Fehler.
> Der Erzählkontext allein reicht dafür oft nicht: Nach `dok` ist der Hauptsatz frei
> (beide Aspekte möglich), eine Gewohnheit lässt den habituellen svršeni zu, und
> `sačekati` verträgt sehr wohl Dauerangaben. Lücken werden deshalb **lexikalisch
> gehärtet** – mit einem Wort, das die Wahl erzwingt: `odjednom`, `odmah`, `ukratko`,
> `u jednom trenutku` für den svršeni; `po cijeli dan`, `od jutra do mraka`, `danima`
> für den nesvršeni. Faustregel: Wenn sich die Lösung nicht an einem Wort im Satz
> festmachen lässt, gehört die Lücke nicht in den Text.
>
> ⚠️ **Minimalkontrast im selben Text** (dasselbe Verbpaar zweimal, einmal je Aspekt)
> ist didaktisch stark – aber nur, wenn **beide** Vorkommen eindeutig sind. Ist das
> erste mehrdeutig, lernt der Nutzer das Gegenteil: Er wählt eine korrekte Form,
> bekommt ein Falsch, und liest sie zwei Zeilen später als richtige Lösung. Das lehrt
> „der Aspekt ist willkürlich". Mustergültig gelöst im Text „Majstor“
> (`dok` gegen `za dva sata`).
>
> ✅ **Infinitiv und `da` + Präsens stehen bewusst nebeneinander (entschieden
> 2026-08-28) – bitte nicht vereinheitlichen.** Die eigene B2-Seite
> `grammatik-nebensaetze.html` stellt fest, dass im gesprochenen Bosnisch
> `da` + Präsens dominiert; die Übung zeigt deshalb **beide** Konstruktionen, damit
> der Lernende sie wiedererkennt. Umgestellt sind in Set 2 die Aufgaben mit
> `prestati`, `početi` und `uspjeti`, in Set 4 vier Stellen (`počeo da radi`,
> `morao da ponovim`, `sjeli smo da jedemo`, `naučio da plivam`); die übrigen
> behalten den Infinitiv. Die Botschaft der Erklärungstexte ist dabei zentral:
> **Die Aspektregel hängt an der Konstruktion nicht** – nach
> `početi`/`prestati`/`nastaviti` steht der nesvršeni, ob als `da troši` oder als
> `trošiti`. ⚠️ Bei `da` + Präsens richtet sich die **Person nach dem Subjekt des
> Hauptverbs** (`Počeli smo da uređujemo`, `morao sam da ponovim`) – auch der
> Distraktor muss dann in Person und Numerus passen. Die vollständige Liste der
> umgestellten Stellen steht im Feld `_hinweis_infinitiv` der JSON.
>
> ⚠️ **Fallstrick beim Ergänzen weiterer Typen (einmal passiert):** Im Fehlerzweig von
> `pruefeAntwort` wurde die Beschriftung des richtigen Korbs über `aktivSet.koerbe`
> gesucht – ein Feld, das **nur Set 1 hat**. Bei Set 4 war es `undefined`, und die
> Funktion brach genau dann ab, wenn der Lernende **falsch** antwortete: Feedback und
> Weiter-Button blieben unsichtbar, die Übung hing. Die Bedingung fragt deshalb jetzt
> nach `typ === 'signal'`, statt die anderen Typen aufzuzählen. Wer einen fünften Typ
> ergänzt, sollte gezielt eine **falsche** Antwort testen – der Fehler ist bei
> richtigen Antworten unsichtbar.
>
> **Set 2 und Set 3 sind Spiegelbilder – das ist der Kern und darf nicht verwischen:**
> In Set 2 macht der bosnische Kontext die andere Aspektform unmöglich; gefragt ist
> die *grammatisch* richtige Form. In Set 3 sind **beide Sätze korrekt**, sie bedeuten
> nur Verschiedenes; gefragt ist die *gemeinte* Form. Deshalb zeigt das Feedback in
> Set 3 immer BEIDE Sätze mit ihrer Bedeutung (`loesung_de` / `distraktor_de`) – das
> ist dort die eigentliche Lektion, nicht „richtig oder falsch". Aufgaben, die in
> Set 2 an der Eindeutigkeit scheitern, gehören nach Set 3; Aufgaben, deren deutsche
> Beschreibung die Wahl nicht determiniert, gehören in keins von beiden.
>
> ⚠️ **Designregel für Set 2 (und alle künftigen Satz-Sets):** Aufgenommen werden nur
> Sätze mit **eindeutiger** Lösung – der Kontext muss die andere Aspektform
> unnatürlich oder ungrammatisch machen. Fälle, in denen beide Formen natürlich sind
> und nur Verschiedenes bedeuten, gehören in Set 3, nicht hierher; sonst wertet die
> Übung korrekte Antworten als falsch. Der `bosnisch-pruefer` hat daran 14 der
> ursprünglich 72 Aufgaben beanstandet. Folgen daraus: Die Kategorie `wiederholung`
> ist in Set 2 **entfallen** (von 7 Aufgaben hielt nur eine stand – der habituelle
> svršeni greift genau dort), und `hintergrund_ereignis` wurde auf Kontexte
> umgebaut, in denen der nesvršeni implausibel wird (`odjednom`, `u jednom trenutku`,
> „cijelu kuću **i legla**"). Grund: „dok + nesvršeni, Hauptsatz + nesvršeni" ist als
> zwei parallele Verläufe ein völlig regulärer Satztyp.

> ⚠️ **Regeln für Freitext-Eingaben (aus „Aspektpaare – freie Eingabe" gelernt,
> 2026-08-30) – gelten für jede künftige Übung mit Texteingabe:**
>
> **Diakritika-Toleranz ja, Tippfehler-Toleranz nein.** Wer auf einer deutschen
> Tastatur schreibt, hat kein `č ć š ž đ`. Eine Eingabe, die nur daran scheitert,
> wird als „fast richtig" gewertet (eigener Feedback-Zustand `.feedback-fast`,
> Goldgelb), zählt als Punkt und bekommt die korrekte Schreibweise angezeigt.
> Das ist nachweislich gefahrlos: Normalisiert man alle 184 Verbformen des
> Bestands (`č ć`→c, `š`→s, `ž`→z, `đ`→d, dazu die Ersatzschreibung `dj`→d),
> fällt **keine einzige mit einer anderen zusammen**; ein echtes `dj` kommt im
> Verbbestand nicht vor. Eine **Levenshtein-Tippfehlertoleranz wäre dagegen
> fatal** und wurde deshalb verworfen: 23 Formenpaare liegen bei Distanz ≤ 1,
> darunter **neun echte Aspektpaare** (`kuhati/skuhati`, `prati/oprati`,
> `rušiti/srušiti`, `pitati/upitati`, `platiti/uplatiti`, `shvatati/shvatiti`,
> `namještati/namjestiti`, `farbati/ofarbati`, `krečiti/okrečiti`). Wer bei
> `kuhati` einfach `kuhati` abtippt, bekäme ein „fast richtig". Dazu kämen
> Verwechslungen mit ganz anderen Verben (`pisati/pitati`, `plakati/plaćati`,
> `slaviti/staviti`, `lijepiti/liječiti`).
>
> **Das `se` wird verlangt, nicht wegtoleriert.** 14 Formen sind reflexiv, und
> bei `liječiti se` (genesen) vs. `liječiti` (jemanden behandeln) stehen beide
> im Bestand – die Antwort ohne `se` ist dort ein anderes Verb. Sie bekommt
> deshalb einen eigenen Feedback-Fall, der genau das erklärt.
>
> **Selbstkorrektur statt Vollkuratierung.** Zu vielen präfigierten Verben gibt
> es neben dem Simplex ein sekundäres Imperfektivum (`izabrati` → `birati` **oder**
> `izabirati`; `proslaviti` → `slaviti` **oder** `proslavljati`), und in der
> Gegenrichtung konkurrieren mehrere Präfixe (`čekati` → `sačekati`/`pričekati`).
> Eine freie Eingabe kann das nicht wissen. Statt die Übung erst nach einer
> vollständigen Alternativenliste freizugeben, kann der Lernende eine als falsch
> gewertete Antwort selbst umwerten („Meine Antwort war auch richtig"). Damit ist
> die Kuratierung eine **Verbesserung, keine Startbedingung**: Häufige Fälle
> stehen im optionalen Feld `frei.alt_nes` / `frei.alt_svr` in
> `aspektpaare_data.json` (Schema dort unter `_felder_frei`), jeweils nach
> Bestätigung durch den `bosnisch-pruefer`. **Stand 2026-08-30: 12 der 92 Paare
> haben einen `frei`-Block** (ap01, ap09, ap21, ap28, ap34, ap43, ap44, ap49,
> ap54, ap58, ap63, ap76). Alles Übrige fängt weiterhin die Selbstkorrektur ab.
>
> ⚠️ **Die abgelehnten Kandidaten stehen mit Begründung in `_pruefung_frei`** –
> dort nachsehen, bevor eine „fehlende" Form nachgetragen wird (gleiche Funktion
> wie `_bewusst_weggelassen` in `aspektwahl_data.json`). Zwei Ablehnungsgründe
> kommen immer wieder vor: **abweichende Bedeutung** (`porušiti` ist distributiv,
> `isjeći` gehört zu `sjeći` statt zu `rezati`, `odraditi` heißt „abarbeiten") und
> **kroatische Markierung** (`izići`, `shvaćati`, `obraniti`). Die Abwägung dahinter
> gilt für jede künftige Freitext-Übung: Eine zu Unrecht **abgelehnte** Form kostet
> nichts, weil die Selbstkorrektur sie auffängt; eine zu Unrecht **akzeptierte**
> Form lehrt eine falsche Gleichsetzung, die hängen bleibt. Im Zweifel weglassen.
>
> **Symmetrie nicht vergessen:** Wer eine Richtung ergänzt, muss die Gegenrichtung
> mitprüfen – zu `odabrati` (alt_svr) gehört `odabirati` (alt_nes), zu `započeti`
> gehört `započinjati`. Sonst gilt dieselbe Wortfamilie in der einen Richtung als
> richtig und in der anderen als falsch.
>
> **Beide Abfragerichtungen, nicht nur `nes → svr`.** Ursprünglich war geplant,
> nur nach dem vollendeten Partner zu fragen, weil die Rückrichtung mehrdeutiger
> ist. Das trägt nicht: Wäre der Prompt immer der nesvršeni, wäre Schritt 1
> („Welcher Aspekt ist das?") nach drei Aufgaben auswendig gelernt. Die Richtung
> wird deshalb gewürfelt, und die Selbstkorrektur trägt die Mehrdeutigkeit.
>
> **Ein Punkt nur für beide Schritte zusammen** – aber das Feedback muss das auch
> zeigen: Stimmt die Form und war nur der Aspekt falsch, meldet die Übung nicht
> grün „Richtig!", sondern den mittleren Zustand („Die Form stimmt – der Aspekt
> nicht"). Ein grüner Kasten ohne Punkt lehrt sonst das Gegenteil. Wie oft der
> Aspekt allein erkannt wurde, steht als Nebenwertung im Ergebnis – sie zeigt,
> ob die Fehler am Erkennen oder am Bilden lagen.
>
> **Bedienung (mobil mitgedacht):** Sonderzeichenleiste `č ć š ž đ` unter dem Feld,
> die an der Cursorposition einfügt; `autocapitalize/autocorrect/spellcheck` aus
> (sonst „korrigiert" iOS die Eingabe); Enter prüft, danach liegt der Fokus auf
> „Weiter"; Autofokus **nur** ab 900 px, auf dem Handy würde die Tastatur die
> Aufgabe verdecken; ein „Lösung zeigen"-Ausgang ist Pflicht, weil man bei freier
> Eingabe – anders als bei Multiple Choice – nicht raten kann.
>
> ⚠️ **`Werkzeuge/test_lernen_uebung.py` kann Freitext-Übungen nicht generisch bedienen.**
> Struktur-, Head- und Mobilprüfung laufen vollständig, aber der Feedback-Zustand
> wird mit einem ⚠-Hinweis übersprungen (fünf Hinweise, einer je Viewport). Die
> Interaktionspfade wurden deshalb einzeln im Browser durchgespielt: Aspektwahl,
> leeres Feld, exakte Antwort, fehlende Diakritika, `dj`-Schreibung, falsche
> Antwort samt Selbstkorrektur (auch doppelt geklickt), „Lösung zeigen",
> Ergebnisschirm, Wiederholen. Wer die Übung ändert, muss das erneut tun.

> ⚠️ **Warum es drei Aspekt-Übungen gibt (nicht zusammenlegen):**
> `lernen-aspektpaare.html` prüft das **Erkennen** der Wortform (welches Verb ist der
> Partner von `čitati`?) und wird über den Wortstamm gelöst.
> `lernen-aspektpaare-frei.html` prüft dieselbe Wortform, aber im **Bilden**: ohne
> Auswahl, selbst geschrieben. `lernen-aspektwahl.html` prüft die **Anwendung**
> (wann verwende ich welchen?). Wer die erste Übung perfekt löst, weiß
> immer noch nicht, ob „Čitao sam knjigu" oder „Pročitao sam knjigu" richtig ist.
> Die drei bilden einen Lernpfad: Stufe 1 Formen erkennen → Stufe 2 Formen bilden
> → Stufe 3 Anwendung.
>
> **Warum Stufe 2 eine eigene Seite ist und kein Modus von Stufe 1:** Die
> Alternative wäre ein Umschalter „Multiple Choice / freie Eingabe" auf der
> bestehenden Seite gewesen. Dagegen sprach, dass jede Seite ihren eigenen
> SEO-Block, ihre Sitemap-Zeile und ihren eigenen Lauf von `Werkzeuge/test_lernen_uebung.py`
> braucht – bei einer gemischten Seite hätte der Test nur den Multiple-Choice-Teil
> abgedeckt. Preis dafür: rund 120 Zeilen Ladelogik (`bildePaare`, `mischen`,
> Bildschirmwechsel) sind dupliziert. Das ist im Projekt so üblich, es gibt kein
> Modulsystem.
>
> **Warum die freie Eingabe die Karteikarte schlägt** (die naheliegende Alternative
> war, die Antwort wie im Vokabeltrainer nur zu verdecken und selbst bewerten zu
> lassen): Bei Vokabeln weiß man zuverlässig, ob man ein Wort wusste. Beim
> Aspektpartner besteht die Lösung aus einem **bekannten Stamm** und wirkt beim
> Aufdecken immer vertraut – die Selbstbewertung misst dann Wiedererkennung, und
> die trainiert Stufe 1 bereits. Dazu kommt: Bei **51 der 92 Paare** entsteht der
> Partner nicht durch reines Voranstellen eines Präfixes, sondern der Stamm wechselt
> mit (`plaćati → platiti`, `oslobađati → osloboditi`, `uspijevati → uspjeti`,
> `rješavati → riješiti`, `namještati → namjestiti`). Diese `ije/je`- und
> `đ/d`-Wechsel bemerkt man nur beim Schreiben.
>
> **Die Brücke zwischen beiden Stufen liegt im Feedback von Stufe 1 (seit
> 2026-08-28):** Nach jeder Antwort stehen dort zwei Beispielsätze – der
> nesvršeni-Partner im **Präsens**, der svršeni-Partner im **Perfekt**
> („Čitam knjigu." / „Pročitao sam knjigu."), je mit deutscher Übersetzung, die
> den Unterschied sichtbar macht. Der Lernende sieht damit schon beim
> Formentraining, *wozu* die zweite Form gut ist, und trifft die Frage in
> `lernen-aspektwahl.html` nicht unvorbereitet. Die Sätze stehen in
> `Code/4_Lernen/aspektpaare_data.json`, nach `par_id` geschlüsselt.
> ⚠️ **Nicht clientseitig generierbar** – das war die naheliegende Idee und sie
> trägt nicht: Das Perfekt braucht das l-Partizip, und das ist aus dem Infinitiv
> nicht regelhaft ableitbar (`doći` → `došao`, `peći` → `ispekao`, `uzeti` →
> `uzeo`, `prenijeti` → `prenio`). Deshalb sind alle 184 Sätze geschrieben.
> Die Form-Konvention (nes = Präsens, svr = Perfekt) ist im Feld `_konvention`
> der JSON festgehalten und gilt für neu ergänzte Paare weiter. Fehlt eine
> `par_id` in der Datei, zeigt die Übung einfach keine Sätze – neue Aspektpaare
> in `vokabeln_flat.json` brechen sie also nicht.
>
> **Regel für das Set „Signalwörter" (aus dem Bau gelernt):** Es gibt einen dritten
> Korb „entscheidet nicht", und er ist didaktisch der wichtigste. Ohne ihn lernt der
> Nutzer eine Adverbien-Liste auswendig, statt den Aspekt zu verstehen – und mehrere
> gängige „Signalwörter" halten der Prüfung ohnehin nicht stand (`upravo`, `jednom`,
> `tek`, `već`, `dok`). Welche Ausdrücke warum ausgeschlossen wurden, steht im Feld
> `_bewusst_weggelassen` am Anfang von `aspektwahl_data.json` – dort nachsehen, bevor
> ein „fehlendes" Signalwort ergänzt wird.
>
> ⚠️ **Wortwahl-Fallen, die der `bosnisch-pruefer` in den Aspekt-Sets gefunden hat
> (2026-08-26/27) – beim Schreiben neuer Beispielsätze beachten:**
> `pozvati` heißt **nicht „anrufen"**, sondern „herbeirufen / einladen“; die
> Vokabel-JSON führt für „anrufen“ ein eigenes Verb (`nazvati`). `poslušati` heißt
> nicht nur „zu Ende zuhören“, sondern vor allem **„auf jemanden hören, befolgen“**.
> `otputovati` bezeichnet die **Abreise**, nicht die Reise als Ganzes. `uraditi` ist
> nicht der Aspektpartner von `raditi` in der Bedeutung *arbeiten* (nur in *erledigen*).
> `gledati koga preko ramena` heißt **„auf jemanden herabsehen“**, nicht „ihm über die
> Schulter schauen“. Solche Fälle fallen bei einer reinen Aspekt-Prüfung durch, weil
> die Aspektzuordnung stimmt – falsch ist die Bedeutung.
>
> ⚠️ **Der habituelle svršeni-Präsens (Befund des `bosnisch-pruefer`, 2026-08-26) –
> gilt für ALLE künftigen Aspekt-Sets:** Die verbreitete Faustregel „Wiederholung =
> nesvršeni" ist eine Default-Erwartung, keine Grammatikregel. Wiederholte, jeweils
> abgeschlossene Einzelakte stehen im Bosnischen regulär im svršeni: „Svaki dan
> pogledam jednu epizodu.", „Uvijek zatvorim vrata za sobom.", „Svaki put platim
> karticom." Konsequenzen, die im Set 1 bereits umgesetzt sind und beibehalten werden
> müssen: (a) Die Fragestellung lautet „Welcher Aspekt ist die **normale Wahl**?"
> (Feld `frage`), nicht „Welcher ist erzwungen?"; (b) die Korb-Labels heißen „meist
> unvollendet"/„meist vollendet"; (c) Erklärungstexte formulieren „in der Regel" statt
> „immer"/„nie"/„verlässlich". **Die einzige harte Regel im gesamten Set sind die
> Phasenverben** (`početi`/`prestati`/`nastaviti` + Infinitiv → zwingend
> nesvršeni-Infinitiv). Ebenfalls belastbar und ein guter Kandidat für Set 2:
> `ne` + synthetischer Imperativ („Ne čitaj to!", nicht *„Ne pročitaj to!") – anders
> als das oft gelehrte `nemoj`, das beide Aspekte verträgt.

> ⚠️ **Regel für Satzbau-/Umstell-Übungen (aus dem Satzbau-Puzzle gelernt):**
> Der **Satzanfang wird immer vorgegeben** und steht schon im Zielfeld. Grund: Die
> Wortstellung im Bosnischen ist außerhalb der Enklitika-Kette frei – ohne festen
> Anfang wären „Ja sam ti to rekao" und „Rekao sam ti to" beide richtig, und die Übung
> würde korrekte Antworten als falsch werten. Zusätzlich hat jede Aufgabe ein optionales
> Feld `alternativen` für weitere zulässige Reihenfolgen. Ein Baustein darf mehrere
> Wörter enthalten (`"u Njemačkoj"`), wenn deren Reihenfolge ohnehin feststeht – das
> nimmt weitere Mehrdeutigkeit heraus.

---

## 6. Validierung

- **Sprache:** `bosnisch-pruefer`-Subagent auch für Lernen-Inhalte aufrufen
  (Distraktoren eingeschlossen – auch falsche Optionen müssen sprachlich
  sauber sein, nicht nur die korrekte Lösung).
- **SEO:** `python3 Werkzeuge/test_seo.py <datei>` prüft die SEO-Grundausstattung auch für
  Lernen-Seiten (Canonical, Open Graph, Twitter, gültiges JSON-LD, Description-Länge,
  offene `[PLATZHALTER]`, `defer`). Nach einer neuen Übung zusätzlich
  `python3 Werkzeuge/build_sitemap.py` ausführen und die aktualisierte `sitemap.xml` mitcommitten.
- **Struktur (Mobile/Layout):** ✅ `Werkzeuge/test_lernen_uebung.py` (seit 2026-08-28).
  Aufruf: `python3 Werkzeuge/test_lernen_uebung.py lernen-[typ].html` (Datei- oder Pfadangabe,
  wie bei `Werkzeuge/test_grammatikseite.py`; findet Repo-Root automatisch). Prüft:
  - Struktur: die drei Bildschirme (Start/Übung/Ergebnis), Set-Karten-Grid, Fortschritt,
    Feedback- und Ergebnis-Elemente
  - Head-Pflichten: Fonts, FontAwesome, Favicon-Block, `defer` bei `LB_main.js`,
    keine relativen (`../`) Pfade
  - SEO: ruft `Werkzeuge/test_seo.py` für dieselbe Datei mit auf (keine doppelte Prüflogik)
  - Mobiltest bei 900/628/480/360/320 px **mit echtem JavaScript**: anders als
    `Werkzeuge/test_grammatikseite.py` (das Scripts entfernt und nur HTML+CSS zusammenklebt)
    startet dieses Skript einen lokalen HTTP-Server auf dem Repo-Root, weil
    Lernen-Seiten ihren Inhalt per `fetch()` aus einer JSON-Datei nachladen –
    ohne echten Server und aktives JS blieben die Container leer. Geprüft werden
    Start-Bildschirm, erste Aufgabe, erstes Feedback und Ergebnis-Bildschirm.
  - Touch-Targets: alle sichtbaren, nicht deaktivierten `<button>` müssen
    mindestens 44×44px groß sein
  - Die Interaktion (Set-Karte anklicken, eine Aufgabe „lösen") ist **generisch**
    gehalten (Sofort-Auswertung bei Körben/Wortbank/Satzwahl; bei Puzzle-Typen wie
    Satzbau werden alle Bausteine geklickt und dann „Prüfen"), damit dasselbe
    Skript für künftige Übungstypen weiterfunktioniert, ohne je Typ Sondercode zu
    brauchen. Gelingt die generische Interaktion bei einem neuen Übungstyp nicht,
    gibt das Skript einen Hinweis (⚠) statt eines Fehlers aus – Struktur-/Head-Checks
    laufen trotzdem vollständig.
  - Exemplarisch getestet an `lernen-aspektwahl.html` (vier Aufgabentypen: signal/
    satz/situation/text) und `lernen-satzbau.html` (Puzzle-Typ) – beide fehlerfrei.
- Wie bei Grammatikseiten: Vor jedem Commit Alen die Änderungen zeigen und
  explizit bestätigen lassen, besonders bei neuen Beispielsätzen/Distraktoren.

---

## 7. Pflicht-Verlinkung von der Grammatikseite (nicht vergessen)

**Jede neue Lernen-Übung wird auf der zugehörigen Grammatik-Erklärseite verlinkt.**
Das ist kein optionaler Zusatz: Ohne diesen Button findet die Übung praktisch
niemand – die Übersichtsseite `lernen-uebersicht.html` allein reicht nicht, weil
Lernende beim Thema einsteigen, nicht bei der Übungsart.

- **Ort:** Block 5 („Üben") der Grammatikseite, direkt hinter dem Quiz-Ergebnis
  (`div.quiz-result`), noch innerhalb der `<section>`.
- **Baustein:** `div.uebung-cta-box` mit `a.uebung-cta` – die Klassen liegen bereits
  in `Style_3_Grammatik_Detail.css`, es ist kein neues CSS nötig. Exakter Wortlaut
  und Beispiel: `Doku/Workflows/WORKFLOW_Grammatikseiten.md`, Abschnitt 2, „Übungs-Button am Ende
  von Block 5".
- **Deep-Link nur, wenn die Übung das Kapitel mit genau einem Thema/Set abdeckt**
  (z. B. `?thema=akkusativ` beim Lückentext) – der Parameter überspringt dann die
  Auswahlseite und startet direkt. Deckt die Übung das Kapitel mit **mehreren**
  Sets ab (Satzbau-Puzzle: Zweitstellung/Kette/Fragen; Aspektpaare: Sets nach
  Niveau statt nach Kapitel), verlinkt der Button **ohne** Parameter auf die
  Set-Auswahl – der Lernende soll selbst wählen. Jede neue Übung sollte trotzdem
  einen Parameter unterstützen, für den Fall, dass später von woanders direkt
  verlinkt wird – siehe die `URLSearchParams`-Auswertung in `lernen-satzbau.html`.
- **Gibt es noch keine passende Grammatikseite** (Übung kommt zuerst), wird das als
  To-do gemeldet und beim Anlegen der Grammatikseite nachgezogen.

Bereits verlinkt: `grammatik-akkusativ.html` → Lückentext (`?thema=akkusativ`),
`grammatik-lokativ.html` → Lückentext (`?thema=lokativ`),
`grammatik-genitiv.html` → Lückentext (`?thema=genitiv`),
`grammatik-dativ.html` → Lückentext (`?thema=dativ`),
`grammatik-instrumental.html` → Lückentext (`?thema=instrumental`),
`grammatik-faelle.html` → Lückentext (`?thema=gemischt`, mit „für später"-Text, weil die
Seite A1 ist und die Übung B1-Wissen voraussetzt),
`grammatik-enklitika.html` → Satzbau-Puzzle,
`grammatik-verbalaspekt.html` → Aspektpaare,
`grammatik-adjektive-deklination.html` → Adjektivendungen (ohne Parameter, mehrere Sets).

**Rückweg: jede Übung hat selbst einen „Grammatik nachlesen"-Button (seit 2026-10-15).**
Die Verlinkung oben führt von der Grammatik zur Übung; umgekehrt muss man aus der
Übung zur Erklärseite zurückfinden, wenn man eine Regel nachschlagen will.

- **Ort:** im Block `div.lernen-zurueck` direkt neben „Zurück zur Übersicht" – der Block
  steht außerhalb der drei Bildschirme und ist deshalb in Start, Übung und Ergebnis
  sichtbar. Er ist ein Flex-Container (`flex-wrap`), die Buttons rutschen auf schmalen
  Bildschirmen von selbst untereinander.
- **Baustein:** `<a class="btn-outline btn-zurueck" target="_blank" rel="noopener">` mit
  Icon `fa-book-open` und `aria-label="Grammatik nachlesen: [Thema] (öffnet in neuem Tab)"`.
  ⚠️ **Neuer Tab ist Absicht:** Der Übungsstand liegt nur im Speicher; ein Klick im selben
  Tab würde die laufende Runde verwerfen.
- **Statische Übungen** (Aspektpaare, Aspektpaare frei, Aspektwahl → `grammatik-verbalaspekt`;
  Satzbau-Puzzle → `grammatik-enklitika`; Adjektivendungen →
  `grammatik-adjektive-deklination`): fester Link im HTML, damit er auch für
  Suchmaschinen sichtbar ist.
- **Lückentext** hängt am Thema: Das Feld `grammatik_url` jedes Themas in
  `luckentext_data.json` wird in `zeigeGrammatikLink()` in den Button gesetzt, der Button
  bleibt auf dem Startschirm versteckt (noch kein Thema) und erscheint mit dem Start.
  Ein künftiges Thema ohne `grammatik_url` bekommt einfach keinen Button.
- **Neue Übung ⇒ Button mit einbauen** (und bei Daten-getriebenen Übungen das Feld
  `grammatik_url` in der JSON pflegen, wie es `aspektwahl_data.json` und
  `satzbau_data.json` ohnehin schon tun).
- **Ausgenommen:** Vokabeltrainer und „Vokabeln wiederholen" (kein Grammatikbezug) sowie
  `lernen-uebersicht.html` (die Karten sind selbst Links; ein zweiter Link darin wäre
  ungültiges verschachteltes `<a>`).

---

## 8. Antwortformat der Auslieferung

Analog zu Grammatikseiten:
- Kurzer didaktischer Vorspann vor der Dateierstellung (welches Thema,
  welche Untermuster werden abgedeckt)
- Nach Fertigstellung: Zusammenfassung (Aufbau, Datenquelle, Pool-Größe,
  sprachlicher Hinweis auf bewusst Weggelassenes)
- To-dos für Alen benennen (z. B. Übersichtskarte in `lernen-uebersicht.html`
  ergänzen, Menüpunkt-Reaktivierung, Verlinkung von der passenden
  Grammatikseite aus)
