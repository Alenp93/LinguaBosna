# LinguaBosna – Projektkontext für Claude Code

## Über das Projekt

LinguaBosna (linguabosna.com) ist eine kostenlose Lernwebseite für die bosnische Sprache und Kultur,
primär für deutschsprachige Lerner und die bosnische Diaspora im DACH-Raum. Sprachniveau A1–C2.

**Wichtigste Prämisse: Kosten sehr gering halten.** Kein Backend, keine Paid-Services.
Reines HTML/CSS/JavaScript, kein Framework. Statisches Hosting über GitHub Pages.

**Kommunikationssprache:** Deutsch (auch in dieser Datei und in allen Sessions).

## Kenntnisstand des Projektinhabers

Alen hat nur Grundkenntnisse in Webdesign/Programmierung.
- Code ausreichend kommentieren.
- Lösungen verständlich erklären, nicht nur Ergebnisse liefern.
- Bei Dateiersatz: **denselben Dateinamen wie die alte Datei übernehmen.**
- Vor jedem Git-Commit/Push die Änderungen zeigen und explizit bestätigen lassen –
  besonders bei sprachlichen Inhalten (siehe unten).

## Tech-Stack & Repository

- Repository: github.com/Alenp93/LinguaBosna
- Lokal unter: `C:\Website\LinguaBosna`
- Hosting: GitHub Pages
- Analytics: GoatCounter (privacy-safe, DSGVO-konform, cookielos) – injiziert via `createElement`/`appendChild`
- Domain & E-Mail-Weiterleitung: Namecheap (WhoisGuard aktiv)
- Header/Footer werden dynamisch per JS eingebunden (`LB_main.js`), nicht statisch pro Seite kopiert
- **Alle Fetch-Pfade und Asset-Referenzen sind absolute Pfade** (z. B. `/Code/LB_header.html`),
  da relative Pfade bei verschachtelten Unterordnern brechen. Absolute Pfade benötigen einen
  Webserver-Kontext (kein `file://`-Testen im Browser ohne lokalen Server).

## Repo-Struktur (seit November 2026)

Im Root liegt nur, was GitHub Pages dort **zwingend** braucht (`index.html`, `404.html`,
`CNAME`, `robots.txt`, `sitemap.xml`) plus `CLAUDE.md` (wird von Claude Code automatisch
geladen), `README.md` (GitHub) und `.gitignore`. Alles andere ist nach Funktion sortiert:

| Ordner | Inhalt |
|---|---|
| `Code/` | Die Webseite selbst (HTML, CSS, JS, JSON-Daten) – Aufbau siehe unten |
| `Bilder/` | Bilder, Logos, Favicons der Webseite |
| `Inhalt/` | Rohmaterial/Quelldaten, die nicht auf die Seite gehören (z. B. `Vokabeln/Sammlung.xlsx`) |
| `Werkzeuge/` | Alle Python-Skripte: `test_*.py` (Prüfungen), `build_*.py` (Generatoren), `lb_testlib.py` (gemeinsame Bibliothek) |
| `Doku/Workflows/` | `WORKFLOW_*.md` – die verbindlichen Arbeitsanweisungen (Grammatik, Lernen, Kultur) |
| `Doku/Seitenvorlagen/` | `TEMPLATE_*.html` – Boilerplate für neue Grammatik- bzw. Kultur-Seiten |
| `Doku/Prompts/` | Fertige Prompt-Vorlagen für Einzel-Sessions (`PROMPTS_*.md`, `TEMPLATE_Pruefung_*`/`TEMPLATE_Scan_*`) |
| `Doku/Status/` | Tracker, Backlogs und Prüfberichte (`STATUS_*.md`, `VOKABEL_BACKLOG.md`, `vokabel_check_report.md`) |
| `Doku/Agenten-Kopien/` | Kopien der drei Prüf-Agenten für den normalen Chat/Projektwissen. **Das Original liegt in `.claude/agents/`** (dort wird es von Claude Code geladen); bei Änderungen beide Orte angleichen |
| `.claude/` | Claude-Code-Konfiguration (`agents/`, `launch.json`) |
| `Instagram-Vorlagen/` | Social-Media-Material, git-ignoriert, nicht Teil der Webseite |

Die Skripte werden **aus dem Repo-Root** aufgerufen, z. B. `python Werkzeuge/test_seo.py --all`;
sie finden den Root selbst (über `Code/Style.css`), funktionieren also auch aus anderen Ordnern.
**Neue Dateien nach diesem Schema ablegen**, nicht in den Root. Kommentare in den Seiten unter
`Code/` nennen Workflow-/Vorlagen-Dateien teils nur mit Dateinamen (ohne Ordner) – die Namen
sind eindeutig, sie wurden bewusst nicht in 28 Seiten nachgezogen.

## Zielgruppe & Sprachliche Ausrichtung

- Diaspora, Deutschsprachige, Kinder/Jugendliche/Erwachsene, Fortgeschrittene
- **Bosnisch-Standard:** konsequent ijekavisch, bosnisch-spezifische Varianten statt
  kroatischer/serbischer Alternativen. Turzismen werden als authentische Sprachmarker behandelt,
  nicht vermieden.
- BKS-Grammatik (Bosnisch/Kroatisch/Serbisch) wird als gemeinsame Basis betrachtet –
  kroatische und serbische Grammatikquellen dürfen als Referenz herangezogen werden, wo sinnvoll.
- **Diaspora-first-Vokabular:** Registerpaare, Bosnismen, Verwaltungs-/Rechtsbegriffe sind bei
  B1–C2 bewusst eingewoben.
- ⚠️ Sprachliche Inhalte (Grammatikerklärungen, Übersetzungen, Vokabeln) sind fehleranfällig
  bei ijekavischer Form und Register. Erstentwürfe sind ok, aber vor Veröffentlichung
  gemeinsam mit Alen prüfen, nicht automatisch committen.

## Design-System (verbindlich für jede Seite)

**Farben:**
- Dunkelblau `#0A3D62` (Primär – Header, Buttons, Überschriften)
- Goldgelb `#F4C542` (Akzent – Highlights, Icons, CTAs)
- Dunkelgrün `#2E5E2E` (Sekundär – Slogan, Untertitel, Zitate)
- Hintergrund hell `#F8F5F0`
- Neutral Grau `#E6E6E6` (Linien, Rahmen, Boxen)

**Typografie:**
- Überschriften: Montserrat SemiBold/700, Großbuchstaben bei Haupttiteln, `letter-spacing: 0.5px`
- Fließtext: Open Sans Regular
- Zentrale CTAs: Montserrat Bold
- Google Fonts Pflichtblock im `<head>` jeder Seite (Montserrat 400/600/700 + Open Sans 400/600)

**Button-System (einheitlich):**
- `.btn-hero` – Goldgelb, Hero-Bereiche
- `.btn-outline` – nur Umrandung, sekundäre Aktionen
- `.btn-primary` – Dunkelblau, Hauptaktionen
- Alle: `border-radius: 6px`, Montserrat Bold, Hover-Effekt Goldgelb → Dunkelblau mit weißer Schrift

**Section-Intro-Block:**
```html
<div class="section-intro">
  <h2>Titel</h2>
  <p>Untertitel</p>
</div>
```

**Page-Hero-Block (für Info-/Rechts-/Utility-Seiten wie Kontakt, Impressum,
Datenschutz – Seiten ohne Kartenraster direkt unter dem Titel):**
```html
<section class="page-hero">
  <h1>Titel</h1>
  <p>Untertitel</p>
</section>
```
Farbverlaufs-Banner (Dunkelblau, `linear-gradient(135deg, var(--primary) 0%, #1a5876 100%)`),
weiße Schrift, zentriert, `padding: 130px 5% 60px` (Platz für den fixierten Header).
Anders als `.section-intro` ist das ein **eigenständiger Banner**, kein Block innerhalb
einer Section – für Seiten, die mit einem farbigen Titel-Banner statt mit `main`-Innenabstand
beginnen. Definiert in `/Code/1_Startseite/Style_Infoseiten.css`, zusammen mit `.page-content`
(zentrierter Lesebereich darunter). Die Unterstützen-Seite nutzt bewusst eine eigene Variante
(`.hero-unterstuetzen`, mit Icon + Puls-Animation) statt `.page-hero` – das ist kein
Widerspruch, sondern eine zusätzliche, emotionalere Ausprägung für genau diese eine Seite.

**Karten-Hover (Feature/Blog/Vokabel/Grammatik-Karten):**
```css
transition: transform 0.3s ease, box-shadow 0.3s ease;
/* Hover: */
transform: translateY(-6px);
box-shadow: 0 12px 30px rgba(0,0,0,0.13);
```

**Abstände (Padding):**
- Desktop: `70px 5%`
- Tablet (≤900px): Schriftgrößen reduzieren
- Mobile (≤768px): `50px 5%`, 1-spaltige Layouts
- Sehr klein (≤480px): `40px 4%`
- Button-Stacking-Breakpoint bei 900px (nicht 768px), 44px Mindest-Touch-Targets

**Usability-Checkliste (verbindlich, jede neue/geänderte Seite):**
Ein allgemeiner Grundsatz wie „Mobile-first-Denken" allein reicht erfahrungsgemäß
nicht – er wird beim Bauen einer konkreten Seite leicht übersehen. Deshalb hier
konkret, was zu prüfen ist (automatisiert über `Werkzeuge/test_usability.py`, siehe
Validierungs-Workflow):
- Kontrast: mindestens 4,5:1 für Fließtext, 3:1 ab 24px bzw. 18.66px+fett.
  Gilt auch für Hervorhebungsfarben auf Weiß – reines Gold `#F4C542` erreicht
  auf Weiß nur 1,63:1, dafür gibt es `var(--accent-text)` (`#8A6D00`, 4,92:1)
  für Text auf hellem Grund. `--accent` bleibt für Flächen/Icons/Buttons.
- Tap-Targets: mindestens 44×44px für alles Klickbare (siehe Abstände oben).
- Kein horizontaler Overflow bei 900/628/480/360/320px.
- Sichtbarer Fokusring bei Tastaturnavigation (kein `outline: none` ohne
  `:focus-visible`-Ersatz).
- `prefers-reduced-motion` bei Animationen/Transforms berücksichtigen.
- Bosnische Textbausteine mit `lang="bs"` auszeichnen (Screenreader-Aussprache).
- Skip-Link vorhanden (steht zentral in `LB_header.html`, nicht pro Seite nötig).

**FontAwesome:** 6.5.0 via cdnjs — `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css`
(NICHT den alten Kit-Link verwenden)

**SEO-Pflicht pro Seite:**
- `<meta name="description" content="...">` (~150 Zeichen)
- `<title>LinguaBosna – [Seitenname]</title>`

**Favicon-Pflicht (B1+ Seiten, mandatory 6-Einträge-Block):** `/Bilder/favicon/`

**Info-/Utility-Seiten (Kontakt, Impressum, Datenschutz, Unterstützen):**
Diese vier Seiten teilen sich `/Code/1_Startseite/Style_Infoseiten.css` statt je einen
eigenen `<style>`-Block im `<head>` zu haben (Stand vor September 2026 – seitdem behoben).
Wie bei jeder Seite: absolute Pfade für CSS/JS (`/Code/Style.css`, `/Code/LB_main.js`).
Kleine Breiten-/Größenunterschiede zwischen den Seiten (z. B. `max-width` von
`.page-content`) laufen über Body-Klassen (`pg-kontakt`, `pg-impressum`,
`pg-datenschutz`, `pg-unterstuetzen`), damit die gemeinsame CSS-Datei trotzdem
seitengenaue Werte erlaubt.

## Referenzseite

`LB_1_Startseite.html` + `Style_1_Startseite.css` sind die fertige Designreferenz für alle weiteren Seiten.

## Grammatikseiten erstellen – IMMER zuerst diese Dateien lesen

Für Grammatikseiten gibt es eine vollständige, verbindliche Arbeitsgrundlage im Repo selbst.
**Bevor du eine neue Grammatikseite erstellst oder änderst, lies zuerst:**

1. `Doku/Workflows/WORKFLOW_Grammatikseiten.md` – enthält alle festen Regeln (Dateinamen, 6-Block-Struktur,
   exakte Quiz-IDs, Antwortverteilung, Pfade, Kapitel-Taxonomie A1–C2, Didaktik-Checkliste,
   Ablageorte im Repo, Antwortformat der Auslieferung)
2. `Doku/Seitenvorlagen/TEMPLATE_Grammatik_Detailseite.html` – Boilerplate mit `[ECKIGE KLAMMERN]`-Platzhaltern
3. `Werkzeuge/test_grammatikseite.py` – Pflicht-Validierung nach jeder neuen/geänderten Seite
   (Aufruf: `python3 Werkzeuge/test_grammatikseite.py grammatik-[thema].html`; findet Repo-Root und
   CSS-Dateien automatisch, prüft Mobile-Overflow, Struktur, Quiz-IDs und mehr)
4. `.claude/agents/bosnisch-pruefer.md` – Subagent für die unabhängige sprachliche
   Zweitprüfung (ijekavisch, Bosnisch vs. kroatisch/serbisch, Turzismen, Register,
   Konsistenz mit `vokabeln_flat.json`). MUSS nach jeder neuen/geänderten Grammatikseite
   aufgerufen werden, zusätzlich zu `Werkzeuge/test_grammatikseite.py` – prüft Sprache, nicht Struktur.
   Nur Leserechte (Read/Grep/Glob/WebSearch), korrigiert nichts selbst, liefert nur eine
   ✓/⚠-Liste zur Entscheidung durch Alen.

Diese Datei hier dupliziert diese Regeln bewusst **nicht** – Doku/Workflows/WORKFLOW_Grammatikseiten.md ist
die Quelle der Wahrheit, damit nichts auseinanderdriftet. Nach jeder neuen Seite: entsprechende
Karte in `LB_3_Grammatik.html` von „Demnächst" auf aktiven Link umstellen (siehe Workflow-Doku).

## Lernen-Bereich erstellen – IMMER zuerst diese Datei lesen

Für den „Lernen"-Bereich (Übungsaufgaben zu Grammatik + Vokabeln, ergänzend zu den
Grammatik-Erklärseiten und dem Vokabeltrainer) gibt es eine eigene Arbeitsgrundlage,
analog zu Doku/Workflows/WORKFLOW_Grammatikseiten.md:

1. `Doku/Workflows/WORKFLOW_Lernen.md` – enthält feste Regeln je Übungstyp (Dateinamen, Ablageorte,
   Interaktionsmuster, Datenquellen-Prinzip, Pool-Größen-Richtwerte, Status-Übersicht
   aller Übungstypen, Validierungs- und Auslieferungs-Workflow)

**Bevor du eine neue Lernen-Übung erstellst oder änderst, lies zuerst
`Doku/Workflows/WORKFLOW_Lernen.md`.** Diese Datei hier dupliziert die dortigen Regeln bewusst
nicht, aus denselben Gründen wie bei den Grammatikseiten. Nach jeder neuen/geänderten
Übung: Status-Tabelle in `Doku/Workflows/WORKFLOW_Lernen.md` aktualisieren.

## Kultur-Bereich erstellen – IMMER zuerst diese Datei lesen

Seit November 2026 gibt es den Kultur-Bereich (Menüpunkt „Kultur“,
`/Code/5_Kultur/kultur-uebersicht.html`). Arbeitsgrundlage, analog zu den Grammatikseiten:

1. `Doku/Workflows/WORKFLOW_Kultur.md` – Zweck, Rubriken, 8-Block-Aufbau, Tonalität und die Figur
   „Tetka Fata“, Bildregeln (Lizenzen, KI-Bilder), NO-GOs, Prüfweg, Status-Tabelle
2. `Doku/Seitenvorlagen/TEMPLATE_Kultur_Beitrag.html` – Vorlage mit `[ECKIGEN KLAMMERN]`
3. `Werkzeuge/test_kultur_beitrag.py` – Pflicht-Prüfung nach jedem neuen/geänderten Beitrag
   (auch für `kultur-uebersicht.html`); dazu wie immer `bosnisch-pruefer`
4. `.claude/agents/kultur-pruefer.md` – Subagent für die unabhängige **inhaltliche**
   Prüfung (Fakten per Websuche, Mythen, NO-GOs, Ausgewogenheit, Ton/Tetka Fata,
   Bildregeln). MUSS nach jedem neuen/geänderten Kultur-Beitrag laufen, zusätzlich zu
   Skript und `bosnisch-pruefer`. Nur Leserechte, korrigiert nichts, liefert eine
   ✓/⚠-Liste zur Entscheidung durch Alen.

Kurz die festen Entscheidungen (Details nur in der Workflow-Datei): Kultur ist der
Einstieg zur Sprache, kein eigener Blog. Jeder Beitrag verlinkt Wörter ins Wörterbuch
(`?q=`, **nie** `?kapitel=N`). Das Kulturverständnis ist offen bosnisch-herzegowinisch,
Restaurants werden nie namentlich genannt, es gibt keine eigene Farbe pro Rubrik, und
etwa ein Beitrag pro Woche erscheint.

## Vokabular-System

- Kanonische Datei: `vokabeln_flat.json` – ca. 4.055 Einträge über 130 Kapitel (A1–C2),
  davon 316 reine `nur_woerterbuch`-Einträge
- **`vokabeln_flat.json` ist die Referenz für die Wortform – projektweit, nicht nur
  für den Vokabeltrainer.** Wo das Bosnische zulässige Dubletten kennt (`jučer`/`juče`,
  `nikada`/`nikad`, `sviđati se`/`dopadati se`), gilt die Form aus der JSON – auch in
  Grammatikseiten, Quizfragen und Lernen-Übungen. Beim Anlegen neuer Beispielsätze
  deshalb die verwendeten Wörter gegen die JSON prüfen, nicht nach Gefühl wählen.
  Steht ein Wort noch nicht im Bestand, ist die Formwahl frei – dann aber im ganzen
  Projekt einheitlich. (Ausgenommen: feste Redewendungen wie „Bolje ikad nego nikad“,
  die als Einheit überliefert sind.)
- **Feste IDs (seit Dezember 2026, verbindlich):** Jeder Eintrag hat eine `"id"` (`v0815`),
  jeder Kapiteleintrag zusätzlich eine `"KapitelID"` (`k049`). IDs werden **nie geändert und
  nie neu vergeben**, vergeben werden sie nur von `Werkzeuge/build_vokabel_ids.py` (Zähler:
  `Werkzeuge/vokabel_ids.json`, mitcommitten). Die Zahl hat keine Bedeutung – nie eine
  Kapitelnummer daraus ableiten.
  - Neuer Eintrag: ohne `id` schreiben, dann das Skript laufen lassen. Beim Kopieren eines
    Eintrags als Vorlage `id` löschen.
  - Korrigiert, umbenannt, verschoben: `id` bleibt. Beim Verschieben in ein anderes Kapitel
    `KapitelID` zusammen mit `Kapitel`, `Kapitelname` und `kategorie` anpassen.
  - Anderes Wort an derselben Stelle: neue `id`. Kapitel geteilt: Teil 1 behält die `KapitelID`.
  - Zusammengelegt: neue `id` plus `"ersetzt": ["v1890", "v1891"]` mit den alten IDs.

  ⚠️ **Der Lernfortschritt der Besucher hängt noch NICHT an den IDs** (Schema-Version 6 nutzt
  weiter Kapitelnummer und Wortform). Das kommt mit Session 2 aus
  `Doku/Status/KONZEPT_Fortschritt_IDs.md`. Bis dahin gelten die Umzugstabellen unter
  „Lernfortschritt-System" unverändert – am besten bis dahin keine Kapitel umbauen und keine
  Vokabeln umbenennen.
- JSON-Schema: `"Wortart (Genus)"` für Substantive, `"Wortart"` für andere Wortarten –
  **diese Konvention darf nicht gebrochen werden**
- Verben: `aspekt`-Feld, 111 Aspektpaare über `par_id` (`ap01`–`ap111`, lückenlos belegt) verlinkt
- ⚠️ **Nur echte Aspektpaare verlinken** – gleicher Stamm, gleiche Grundbedeutung, der
  Unterschied liegt allein im Aspekt. Im August 2026 mussten elf Bestandspaare repariert
  werden, in denen nur thematisch benachbarte Verben eines Kapitels verlinkt waren
  (`braniti`/`osloboditi`, `nastojati`/`razmotriti` …). Das ist nicht kosmetisch: Die Übung
  zeigt die Bedeutung des `nesvršeni`-Partners für das ganze Paar an und lehrte dadurch
  „osloboditi = verteidigen". Imperfectiva tantum (`hodati`, `nastojati`, `zboriti`) haben
  gar keinen Partner und bleiben bewusst ohne `par_id`.
- **Aspektpartner werden als `nur_woerterbuch`-Einträge angelegt**, nicht als Kapiteleinträge.
  So sprengt kein Kapitel die 35er-Grenze, der Vokabeltrainer zeigt weiterhin nur das
  Kapitelverb (der Partner fehlt im geladenen Datensatz, das Verb bleibt dort Einzeleintrag),
  und `lernen-aspektpaare.html` findet trotzdem beide, weil es nur auf `par_id` filtert.
  ⚠️ Die Übung nimmt Bedeutung **und** Niveau immer vom `nesvršeni`-Partner
  (`deutsch: g.nes.Deutsch`, `niveau: g.nes.Niveau`) – ist der neue Eintrag der nesvršeni,
  muss er die neutrale Grundbedeutung tragen, sonst steht sie falsch in der Übung.
- **Kapitelgrößen-Regel (fix):** kein Kapitel über 35 Einträge. Größere Themen werden thematisch
  in nummerierte Teile gesplittet (z. B. "Umgangssprache & Bosnizismen 1 / 2")
- **Ein Kapitel = genau ein Niveau (fix).** Gilt im gesamten Bestand ausnahmslos und ist
  technisch bindend: `LB_2_Vokabeln.html` gruppiert nach `Niveau → Kapitel`. Ein Kapitel mit
  gemischten Niveaus erscheint in **zwei** Niveau-Tabs gleichzeitig, jeweils mit einer
  Teilzählung. Neue Themen deshalb nach Niveau schneiden, nicht rein thematisch – auch wenn
  dadurch mehr Kapitel entstehen (Beispiel: der Hausbau-Wortschatz wurde in vier B1-, drei B2-,
  ein C1- und ein C2-Kapitel geteilt, statt in sechs thematische).
- **Optionales Feld `"nur_woerterbuch": true`** – für Einträge, die **nur über die
  Wörterbuch-Suche im Header** auffindbar sein sollen, aber zu keinem Kapitel gehören
  (Fachvokabular, das ein Kapitel sprengen würde). Solche Einträge haben **kein**
  `kategorie`/`Kapitel`/`Kapitelname`, nur `Niveau`, `Bosnisch`, `Deutsch`, Wortart und
  stehen am Dateiende. Wirkung auf die Konsumenten:
  - `LB_main.js` (Suche) findet sie – sie nutzt das Kapitel-Feld nicht
  - `LB_2-1_Vokabeln_Master.html` und `vokabeltrainer.html` filtern auf
    `e.Kapitel === …` und übergehen sie automatisch
  - `lernen-aspektpaare.html` filtert auf `par_id` – Aspektpaare erscheinen dort **gewollt**
  - `LB_2_Vokabeln.html` muss sie **aktiv herausfiltern**
    (`data.filter(e => !e.nur_woerterbuch)`), sonst entsteht eine leere Geisterkarte
- **Register-Kennzeichnung gehört ins Deutsch-Feld**, nicht in ein eigenes Feld – in Klammern,
  z. B. `"Leiter (ugs.; Standard: ljestve)"`, `"Schraubenzieher (Germ.; Standard: odvijač)"`.
  Ohne diese Klammer werden Bosnismus und Standardform in der Rückrichtung ununterscheidbar.
- **Das Deutsch-Feld gibt keine Antwort vor (November 2026).** Der Trainer zeigt es als Frage
  und als Antwortknopf. Deshalb steht dort **nie** die eigene Lösung oder ein Teil davon, nie
  das Wort einer anderen Karte desselben Kapitels, nie ein zweites richtiges Wort und auch
  kein deutscher Zusatz, der zur Lösung führt (`nicht: wann` bei `kada`). Zusatzwissen ohne
  Platz (Varianten, Abkürzungen, Wortherkunft) entfällt ersatzlos – es gibt bewusst **kein**
  eigenes Hinweisfeld. Erlaubt bleibt der Verweis auf ein anderes Standardwort als Brücke
  (`Standard: prozor` bei `pendžer`).
- **Datei bleibt nach Kapitelnummer sortiert.** Die Reihenfolge der Kapitel innerhalb eines
  Niveaus ergibt sich in der Übersicht aus dem ersten Auftreten in der JSON.
- **`kapitel_index.json` ist ein generierter Auszug**, nicht von Hand pflegen. Die
  ~650 KB große `vokabeln_flat.json` enthält alle ~2.900 Einzelvokabeln, aber
  `LB_2_Vokabeln.html` (Vokabel-Übersicht) braucht davon nur Kapitelnummer, -name,
  Niveau und Anzahl je Kapitel (110 Zeilen) – deshalb lädt sie stattdessen
  `/Code/2_Vokabeln/kapitel_index.json` (~11 KB, `nur_woerterbuch`-Einträge bereits
  ausgeschlossen). `LB_2-1_Vokabeln_Master.html` und `vokabeltrainer.html` laden den
  Index zusätzlich zur vollen Liste – für die Vor-/Zurück-Kapitel-Navigation, während
  die volle Liste dort weiterhin für die Vokabeln des angezeigten Kapitels (und beim
  Trainer zusätzlich für kapitelübergreifende Wiederholungskarten) gebraucht wird.
  **Nach jeder Änderung an `vokabeln_flat.json`** (und nach `build_vokabel_ids.py`)
  `python3 Werkzeuge/build_kapitel_index.py`
  ausführen und `kapitel_index.json` mitcommitten (`--check` prüft nur, ob er
  veraltet ist – analog zu `Werkzeuge/build_sitemap.py`).
- **Progression: Grundwort nie über dem Kompositum.** `bruto plata` stand auf B2, `bruto`
  aber auf C1 – der Lernende trifft das zusammengesetzte Wort, bevor er den Baustein kennt.
  Im August 2026 wurden neun solcher Inversionen aufgelöst. Prüfbar mit einem Abgleich
  aller Mehrwortlemmata gegen die Einwortlemmata. **Ausnahmen sind in Ordnung**, wenn das
  Grundwort eine *andere Bedeutung* trägt (`slava` = Ruhm vs. `krsna slava`, `organ` =
  Organ vs. `nadzorni organ`, `postaviti` = verlegen vs. `postaviti sto`) oder wenn das
  Mehrwortlemma eine feste Formel ist, die als Einheit gelernt wird (`sretan bajram`,
  `vozačka dozvola`, `biti bolestan`).
- **Aspektpaare stehen auf genau einem Niveau.** `lernen-aspektpaare.html` übernimmt
  Bedeutung *und* Niveau vom `nesvršeni`-Partner; ein Paar über zwei Niveaus landet
  deshalb im falschen Übungsset. Fünf solcher Fälle wurden im August 2026 angeglichen.
- **Wortarten-Mischung je Kapitel (seit dem Tiere-Block, September 2026).** Ein Kapitel soll
  nicht aus einer einzigen Wortart bestehen – kein reines Verb- oder Adjektivkapitel. Der
  Grund ist didaktisch: Wer 35 Adjektive am Stück abgefragt bekommt, lernt eine Liste, keinen
  benutzbaren Wortschatz. Beim Thema „Tiere" wurden die 24 Geräuschverben und die 26
  Adjektive deshalb bewusst auf mehrere Kapitel verteilt statt nach Wortart gebündelt.
  Ausgenommen sind Altbestandskapitel, die schon vorher so geschnitten waren (z. B. Kap. 18).
- **Vollständige Sätze sind zulässig, aber nur als `"Wortart": "Phrase"`.** Der Bestand
  kannte Sätze bis September 2026 nur als Sprichwörter (Kapitel „Sprichwörter"). Mit dem Tiere-Block kamen
  Sätze als reguläre Lerneinträge dazu (`Pas laje.` = „Der Hund bellt.") – es gibt weiterhin
  **keinen** Wortart-Wert `Satz`, `Redewendung`, `Sprichwort`, `Nominalphrase` oder
  `Präpositionalphrase`. Alles Mehrteilige ist `Phrase`. Faustregel für die Auswahl: Sätze,
  die als *Einheit* gelernt werden (Tierlaute, Alltagsfragen), gehören in ein Kapitel;
  Sätze, die nur eine Grammatikform vorführen, gehören in `nur_woerterbuch` oder in eine
  Lernen-Übung – nicht in den Vokabeltrainer.
- **Der Tiere-Block (September 2026).** 496 neue Einträge aus einer
  Sammelliste, davon 424 in 13 neuen Kapiteln, 48 reine `nur_woerterbuch`-Einträge und
  19 Aspektpartner (`ap93`–`ap111`); zusätzlich wurde Kap. 18 „Tiere" (A1) von 30 auf 35
  aufgefüllt. Die neuen Kapitel wurden zunächst **hinten angehängt (98–110)** – das war
  ein Fehler, denn dadurch standen A2-Kapitel hinter C2-Kapiteln und der „Weiter"-Button
  sprang durch die Niveaus (siehe „Kapitelnummern steigen mit dem Niveau" unten; im
  November 2026 behoben, die Kapitel stehen jetzt bei ihrem Niveau). Fachlich enge Arten (`kozorog`, `raža`,
  `sipa`, `punoglavac`), Nischenzubehör (`brnjica`, `mikročip`) und konnotierte Wörter
  (`kuja`, `pecaroš`) stehen bewusst nur im Wörterbuch: Sie sollen auffindbar sein, aber
  keine Trainerkarte belegen.
- **Eigennamen nur, wenn das Deutsche anders lautet.** Entscheidend ist, ob es überhaupt
  etwas zu lernen gibt: `Beč` = Wien, `Jadransko more` = Adriatisches Meer, `Njemačka` =
  Deutschland – solche Exonyme gehören in den Bestand. Namen, die im Deutschen gleich lauten
  (Sarajevo, Mostar, Neretva, Bjelašnica …), gehören **nicht** in den Vokabeltrainer: sie sind
  Landeskunde, kein abfragbarer Wortschatz. Ein A1-Kapitel „Bosnien & Herzegowina – Geografie"
  wurde im August 2026 genau deshalb wieder entfernt; von seinen 32 Einträgen blieben nur
  `zemlja`, `glavni grad`, `stanovnik` und `Jadransko more` erhalten und wanderten in
  Bestandskapitel.

**Build-Pipeline (sequentiell, Reihenfolge beachten):**
```
build_a1.py → build_a2.py → build_order.py → build_b1.py → build_b1_expand.py →
build_b1_split.py → build_b2.py → build_resplit.py → build_c1.py → build_c2.py → build_parid.py
```
`build_resplit.py` enthält die autoritative MASTER-Kapitelliste und globale Neunummerierung –
diese Datei ist am kritischsten für Konsistenz.

⚠️ **Stand August 2026: Diese Build-Skripte liegen nicht im Repository** (nur `Werkzeuge/build_sitemap.py`
und `Werkzeuge/build_kapitel_index.py` sind vorhanden). Die Kapitel 81–90 (ehemals 73–82; Nummern
Stand August 2026, seither erneut verschoben) wurden deshalb direkt in `vokabeln_flat.json`
geschrieben, nicht über die Pipeline erzeugt. Wer neue Kapitel anlegt, arbeitet also an der JSON
selbst – und muss die Regeln oben (Kapitelgröße, ein Niveau je Kapitel, Wortart-Konvention,
Sortierung nach Kapitelnummer) von Hand einhalten. Geprüft werden diese Regeln seit
September 2026 von `Werkzeuge/test_vokabeln.py` (siehe Validierungs-Workflow unten) – das Skript
ersetzt die fehlende Pipeline nicht, fängt aber jeden Regelbruch danach ab.

⚠️ **Globale Neunummerierung im August 2026:** Beim Auffüllen von A1 sind acht neue Kapitel
thematisch zwischen die bestehenden einsortiert worden. Dadurch hat sich **jede** Kapitelnummer
ab dem alten Kapitel 2 verschoben (A1 ist jetzt 1–22, alles ab dem alten Kapitel 15 wanderte
um +8 auf 23–90). Das war unkritisch, weil **keine Datei Kapitelnummern fest verdrahtet**:
die Icons in `LB_2_Vokabeln.html` werden über Stichwörter im Kapitelnamen gewählt, die
Kapitel-Navigation sortiert die vorhandenen Nummern dynamisch, und `vokabel_ref` in
`luckentext_data.json` verweist auf Wörter, nicht auf Nummern. **Diese Eigenschaft bitte
erhalten** – sie ist der Grund, warum eine Neunummerierung überhaupt möglich war.
Einziger Nebeneffekt: alte `?kapitel=N`-Links (Lesezeichen, Google-Index) zeigen jetzt auf
ein anderes Kapitel.

⚠️ **Kapitelnummern steigen mit dem Niveau (November 2026, verbindlich).** Die Buttons
„Vorheriges/Nächstes Kapitel" (`LB_2-1_Vokabeln_Master.html` und `vokabeltrainer.html`)
gehen strikt nach Nummer. Tiere- und Familien-Block waren hinten angehängt worden
(98–130), hatten aber Niveaus von A2 bis C2: „Weiter" sprang von Kap. 39 (A2) auf Kap. 40
(B1) und ließ neun A2-Kapitel aus, nach dem letzten C2-Kapitel ging es zurück zu A2.
Deshalb wurde global neu nummeriert, sortiert nach (Niveau, bisherige Nummer): A1 = 1–22,
A2 = 23–48, B1 = 49–84, B2 = 85–106, C1 = 107–120, C2 = 121–130. Die Reihenfolge der
Kapitel innerhalb eines Niveaus ist dabei gleich geblieben.
**Neue Kapitel** also hinten anhängen (nächste freie Nummer, richtiges Niveau) und dann
`python Werkzeuge/build_kapitelnummern.py` ausführen – es sortiert nach Niveau, schiebt die
Nummern nach und behält Dateiformat und Reihenfolge der Einträge bei (`--check` prüft nur).
Danach wie immer `Werkzeuge/build_vokabel_ids.py` → `Werkzeuge/build_kapitel_index.py` → `Werkzeuge/build_woerterbuch.py` → `Werkzeuge/build_sitemap.py`.
`Werkzeuge/test_vokabeln.py` meldet eine falsche Reihenfolge als harten Fehler.
Nebeneffekt wie im August 2026: alte `?kapitel=N`-Links zeigen auf ein anderes Kapitel.
Der gespeicherte Lernfortschritt der Besucher (Haken, Karteikasten) wurde im November 2026
**mitgenommen**: `LB_fortschritt.js` rechnet Stände der Version < 3 einmalig über die Tabelle
`KAPITEL_UMNUMMERIERUNG` um (siehe „Lernfortschritt-System"). **Bei jeder künftigen
Neunummerierung, die Nummern verschiebt,** muss dafür eine neue Tabelle samt
`SCHEMA_VERSION` + 1 ergänzt werden – sonst setzen die Kapitelnamen-Gegenprobe (Haken) und
`kartenAufraeumen()` (Karteikasten) den Fortschritt still zurück. **Kapitelnummern in
Prosa-Dokumenten möglichst als Name nennen**, nicht als Nummer – sie ändern sich bei jeder
Neunummerierung.

## Wörterbuch-Bereich

Seit September 2026 sind die ~2.900 Vokabeln nicht mehr nur über das Such-Overlay im
Header erreichbar, sondern über einen eigenen Menüpunkt „Wörterbuch". Der Bereich besteht
aus **drei** Teilen, die zusammengehören:

1. **`LB_2-2_Woerterbuch.html`** – die dynamische Seite. Volltextsuche, Filter nach Niveau
   und Wortart, Alphabet-Blätterfunktion. Der Zustand (`?q=`, `?niveau=`, `?wortart=`,
   `?buchstabe=`) steht in der Adresszeile, jede Ansicht ist also verlinkbar. Die Liste
   wird in 100er-Blöcken aufgebaut, sonst bremsen 3.391 Karten ältere Geräte aus.
   Einträge mit `nur_woerterbuch: true` gehören hier **ausdrücklich dazu** – dies ist die
   einzige Seite, auf der sie überhaupt sichtbar werden.
2. **`window.LBSuche`** in `LB_main.js` – Normalisierung, Relevanz-Rang und Sortierung.
   Das Header-Overlay **und** die Wörterbuch-Seite rufen dieselbe Funktion `suchen()` auf,
   damit derselbe Suchbegriff nicht an zwei Stellen verschieden sortiert. Das Modul steht
   bewusst **ganz oben in `LB_main.js`**, außerhalb aller fetch-Callbacks: `LB_main.js`
   ist ohnehin überall eingebunden (kein Extra-Abruf), und weil es mit `defer` geladen
   wird, existiert `window.LBSuche` garantiert vor `DOMContentLoaded`. Seiten, die es
   nutzen, starten deshalb in `DOMContentLoaded` – ein inline-`<script>` im `<body>`
   liefe sonst *vor* dem deferred `LB_main.js`.
   ⚠️ Die Normalisierung bildet `đ` zusätzlich von Hand auf `d` ab. `normalize('NFD')`
   zerlegt nur Buchstaben mit Akzent; `đ` ist ein eigenes Zeichen und bliebe sonst
   unauffindbar, wenn jemand „djubre"/„dubre" tippt.
3. **`Code/2_Vokabeln/woerterbuch/`** – 32 **statische** Seiten (Übersicht + je Buchstabe),
   erzeugt von `Werkzeuge/build_woerterbuch.py`. Sie existieren aus einem einzigen Grund: Der
   `<main>`-Bereich der dynamischen Seite enthält im ausgelieferten HTML **null** Vokabeln
   (alles entsteht per JS) und genau **einen** Link – den auf `woerterbuch/index.html`.
   Ein Crawler tippt nicht in Suchfelder, `?q=kuca` entsteht also nie von selbst. Erst
   über diesen einen Link erreicht er die Buchstabenseiten, in denen alle Wörter fertig
   im Quelltext stehen (Buchstabe K: 196 Einträge, 15.500 Zeichen Text, 221 Links).
   **Diesen Link in `LB_2-2_Woerterbuch.html` bitte nicht entfernen** – ohne ihn ist der
   ganze statische Teil für Suchmaschinen unerreichbar.
   - Bewusst **keine** Seite pro Wort (3.391 Stück): Google wertet solche Massen an
     Kleinstseiten als „Thin Content" ab.
   - Die Seiten benutzen dieselben CSS-Klassen wie die dynamische Seite
     (`.wb-liste`, `.wb-eintrag`, `.wb-abc-btn` aus `Style_2-2_Woerterbuch.css`) und
     brauchen deshalb kein eigenes Stylesheet.
   - **Die Slug-Zuordnung in `Werkzeuge/build_woerterbuch.py` (`Č` → `c-caron`, `Š` → `s-caron`,
     `Dž` → `dz` …) darf sich nicht mehr ändern**, sonst brechen bereits indexierte
     Adressen. Dateinamen sind reines ASCII, weil Umlaut-Dateinamen im Repo unter
     Windows/Git/GitHub Pages eine bekannte Fehlerquelle sind.
   - `buchstabeVon()` im HTML und `buchstabe_von()` im Python-Skript müssen dieselbe
     Einteilung ergeben (Digraphen `Dž`/`Lj`/`Nj` als eigene Buchstaben), sonst zeigen
     dynamische und statische Seite unter demselben Buchstaben verschiedene Wörter.

**Nach jeder Änderung an `vokabeln_flat.json`** also vier Skripte, in dieser Reihenfolge:
```
python3 Werkzeuge/build_vokabel_ids.py
python3 Werkzeuge/build_kapitel_index.py
python3 Werkzeuge/build_woerterbuch.py
python3 Werkzeuge/build_sitemap.py
```
Alle vier kennen `--check` (Exit 1, wenn veraltet) und alle vier Ergebnisse mitcommitten.

## Lernfortschritt-System

Seit August 2026 merkt sich LinguaBosna den Lernfortschritt lokal im Browser des
Besuchers – kein Backend, kein Cookie, nur `localStorage`. Die gesamte Logik
steckt in `/Code/LB_fortschritt.js`; das Modul wird von `LB_main.js` per
`createElement`/`appendChild` nachgeladen (wie GoatCounter) und läuft dadurch
auf jeder Seite. Es hängt sich öffentlich an `window.LBFortschritt`.

- **Speicher-Key:** `linguabosna.fortschritt`, ein einziges JSON-Objekt mit
  `version` (aktuell `6`), `vokabeln` (Kapitelnummer → `{name, zuletzt,
  durchgaenge}`), `grammatik` (Dateiname → `{gelesen, zuletzt, quiz:
  {punkte, max, am}}`) und `wiederholung` (siehe unten). Beim Vokabeleintrag steht der Kapitelname als
  Gegenprobe mit dabei: stimmt er nicht mehr mit der Karte überein (z. B. nach
  einer künftigen Kapitel-Neunummerierung wie im August 2026), wird der
  Eintrag ignoriert statt am falschen Kapitel angezeigt zu werden.
  **Schema-Version 3 (November 2026) = Kapitelnummern-Umzug:** Die Vokabelkapitel wurden
  nach Niveau neu nummeriert (89 Kapitel mit neuer Nummer). `migrieren()` rechnet Stände
  der Version 1/2 einmalig mit `KAPITEL_UMNUMMERIERUNG` (alte → neue Nummer) um – die
  Schlüssel in `vokabeln` **und** den Nummernteil vor dem `|` in `wiederholung` – und
  `laden()` legt den umgezogenen Stand sofort als Version 3 ab. Version-3-Stände werden nie
  erneut umgezogen (sonst würde z. B. 40 → 49 doppelt greifen). Der Umzug baut bewusst
  neue Objekte auf, statt Schlüssel umzubenennen, sonst würden sich Ketten wie
  40 → 49 → 58 überlagern. Verloren geht nur, was vor dem Umzug auf der Live-Seite
  schon neu überschrieben oder vom Trainer aufgeräumt wurde.
  **Schema-Version 4 (Dezember 2026) = Karten-Umzug:** Wird **eine einzelne Vokabel** in ein
  anderes Kapitel verschoben (z. B. weil ein Kapitel mit 35 Einträgen voll ist), ändert sich
  ihr Karteikasten-Schlüssel (`57|vjerovati` → `59|vjerovati`) – der Trainer würde den alten
  Eintrag als verwaist löschen, der Lernstand der Karte ginge verloren. Deshalb zieht
  `migrieren()` Stände der Version < 4 einmalig über `KARTEN_UMZUG_V4` um (Box und Datum
  bleiben). **Bei jeder künftigen Einzelverschiebung** eine neue Tabelle `KARTEN_UMZUG_V5 …`
  samt `SCHEMA_VERSION` + 1 ergänzen; die alte Tabelle nie ändern. Die Nummern in der Tabelle
  gelten in der Nummerierung *nach* dem Version-3-Umzug. Reine Textänderungen im Deutsch-Feld
  oder neue Einträge ohne Kapitelwechsel brauchen das nicht – der Schlüssel besteht nur aus
  Kapitel und bosnischer Form.
  **Schema-Version 5 (Dezember 2026) = Karten-Zusammenlegung:** In „Konnektoren & Redemittel“
  stehen gleichbedeutende Wörter seither in **einem** Eintrag (`"iako / mada / premda"`), weil
  einzelne Karten mit demselben deutschen Wort in der Richtung DE → BS nicht unterscheidbar
  waren. `migrieren()` führt die alten Karten über `KARTEN_ZUSAMMENLEGUNG_V5` zusammen
  (niedrigste Box, früheste Fälligkeit). Wird eine solche Sammelform später geändert, ändert
  sich der Schlüssel – dann ebenfalls eine Tabelle samt Version + 1 ergänzen.
  **Schema-Version 6** macht dasselbe für „Akademische Redemittel“
  (`KARTEN_ZUSAMMENLEGUNG_V6`).
- **Was zählt als „geübt"/„gelesen":** Im Vokabeltrainer nur eine
  *vollständig* durchgearbeitete Lerneinheit (Teil 1 oder Teil 2 eines
  Kapitels) – die Wiederholung „nur falscher Karten" zählt nicht mit. Auf
  Grammatikseiten wird „gelesen" automatisch gesetzt, sobald `#quizContainer`
  ins Bild scrollt (IntersectionObserver), und ein Quiz-Ergebnis wird nur bei
  Verbesserung überschrieben (bestes Ergebnis bleibt erhalten). Das Modul
  fasst dafür **keine der 38 Grammatikseiten einzeln an** – es hört zentral
  auf die laut `Doku/Workflows/WORKFLOW_Grammatikseiten.md` eingefrorenen Quiz-IDs
  (`quizContainer`, `quizResult`, `resultScore`), daher funktioniert es auch
  auf jeder künftigen Seite aus dem Template automatisch mit.
- **Sichtbar gemacht wird der Fortschritt** als kleine Haken-Plakette auf den
  Kapitel-/Themenkarten in `LB_2_Vokabeln.html` (grün = geübt) und
  `LB_3_Grammatik.html` (grau = gelesen, grün = Quiz ≥ 70 % bestanden) – beide
  Dateien enthalten dafür nur einen erklärenden Kommentar, keinen Code; die
  Klassen `.lb-haken`/`.lb-gelesen`/`.lb-geuebt`/`.lb-quiz-ok` samt Styles
  stehen in `Style.css` und werden von `LB_fortschritt.js` von außen gesetzt.
- **Wiederholung (Leitner-Boxen, seit Schema-Version 2):** `wiederholung`
  bildet `"Kapitel|bosnische Form"` → `{box, zuletzt, faellig}` ab. Drei
  Boxen mit 1 / 3 / 7 Tagen Abstand (`BOX_INTERVALL` in
  `LB_fortschritt.js` ist die einzige Stelle, an der die Intervalle
  stehen). **In den Kasten kommt nur, was nicht gewusst wurde (seit
  Oktober 2026):** Falsch → Box 1 (neue Karte oder zurück), richtig →
  eine Box weiter, aber **nur bei Karten, die schon im Kasten liegen**;
  eine richtig beantwortete, unbekannte Karte bleibt draußen
  (`karteAntwort()` meldet das als `{ box: 0 }`, ohne etwas zu speichern);
  **eine richtige Antwort in Box 3 lässt die Karte aus dem Kasten ausscheiden**
  (gelernt; sonst würde Box 3 nur wachsen). Am Ende von `lernen-wiederholung.html`
  leert „Alle Karten entfernen" per `LBFortschritt.kastenLeeren()` nur den Kasten,
  nicht den übrigen Fortschritt;
  **aufsteigen darf eine Karte nur
  einmal pro Tag** („falsch schlägt richtig am selben Tag"), sonst würde
  „nur falsche Karten wiederholen" direkt im Anschluss alles hochstufen.
  Deshalb nennt der Ergebnisbildschirm „X von Y Karten liegen jetzt in
  Box 1" (Ist-Zustand) statt der falschen Antworten – eine heute schon
  einmal falsche Karte bleibt auch nach einer richtigen Antwort dort. Ein Aspektpaar ist **eine** Karte
  (`"raditi / uraditi"`). Der Schlüssel wird im Trainer gebaut
  (`cardKey()`), weil nur er die Vokabeldaten hat; `LB_fortschritt.js`
  kennt nur Schlüssel-Strings. Schlüssel, zu denen keine Vokabel mehr
  existiert (Kapitel-Neunummerierung), räumt der Trainer über
  `kartenAufraeumen()` weg — das ist die Gegenprobe, die bei den
  Kapiteln der Kapitelname übernimmt. Gefüllt werden die Boxen in
  **jeder** Runde des Vokabeltrainers; „Überspringen" ändert bewusst
  nichts (die Karte kommt in derselben Runde ohnehin zurück).
  Sichtbar wird das als Kasten „Fällige Wiederholungen (n)" oben im
  Trainer (nur bei n > 0, max. 20 Karten pro Runde) — eine
  kapitelübergreifende Runde, die **keinen** Kapitel-Durchgang zählt.
  **Seit Oktober 2026 auch ohne Kapitel startbar:** `vokabeltrainer.html?wiederholung=1`
  (nur ohne `?kapitel=`) startet die Runde direkt; die Seite
  `Code/4_Lernen/lernen-wiederholung.html` („Vokabeln wiederholen", Karte ganz vorn in
  `lernen-uebersicht.html` mit Plakette „n Karten fällig") ist der Einstieg und zeigt den
  **ganzen** Karteikasten (Filter Fällig/Box 1–3/Alle). Sie löst die Schlüssel rückwärts
  auf (`loeseSchluesselAuf()`) und löscht nie etwas – Aufräumen bleibt beim Trainer.
  Ändert sich `cardKey()`, muss diese Auflösung mitgezogen werden. Details und Prüfweg:
  `Doku/Workflows/WORKFLOW_Lernen.md`.
- **Löschen:** Auf der Datenschutzseite (`LB_93_Datenschutz.html`,
  Abschnitt 10) gibt es eine Statuszeile und einen „Lernfortschritt
  löschen"-Button (`LBFortschritt.alleLoeschen()`). Die Statuszeile
  nennt auch den Wiederholungs-Stapel, und `zusammenfassung().leer`
  zählt ihn mit — sonst stünde dort „nichts gespeichert", obwohl ein
  Karteikasten existiert.
- **Robustheit:** Jeder Speicherzugriff steckt in try/catch (privater Modus
  kann werfen); ohne gespeicherte Daten sehen alle Seiten exakt so aus wie
  vorher. Weil das Modul asynchron nachgeladen wird, muss jeder Aufrufer auf
  `window.LBFortschritt` prüfen bzw. auf das Ereignis
  `lb-fortschritt-bereit` warten (Beispiel dazu am Ende von
  `LB_fortschritt.js`).

## Lern-Tagebuch

Seit Dezember 2026 gibt es im Lernen-Bereich das Lern-Tagebuch „Moj dnevnik"
(`/Code/4_Lernen/lernen-tagebuch.html`, Karte an zweiter Stelle in
`lernen-uebersicht.html`): jeden Tag eine Leitfrage (A1–B2, aus
`Code/4_Lernen/tagebuch_data.json`) und ein paar eigene Sätze. Quelle der Wahrheit ist
`Doku/Status/KONZEPT_Tagebuch.md`, die Regeln für Änderungen stehen in
`Doku/Workflows/WORKFLOW_Lernen.md` (Abschnitt 5). Kurz das, was man nicht übersehen darf:

- **Eigener Speicher, eigenes Modul.** Key `linguabosna.tagebuch` (getrennt vom
  Lernfortschritt), Logik in `/Code/LB_tagebuch.js` (`window.LBTagebuch`). Anders als
  `LB_fortschritt.js` wird es **nicht** über `LB_main.js` geladen, sondern per
  `<script defer>` nur auf drei Seiten: Tagebuch, Lernen-Übersicht (Plakette) und
  Datenschutz. Aufrufer starten deshalb in `DOMContentLoaded`.
- **Die Texte sind die sensibelsten Daten der Seite** (Familie, Gesundheit, Namen). Darum
  verbindlich: nichts in die Adresszeile, `document.title` fest, keine GoatCounter-Ereignisse,
  kein `fetch` außer `tagebuch_data.json`, Eintragstexte nur mit `textContent`, Teilen nur auf
  Klick (`navigator.share` oder Zwischenablage, nie `mailto:`), die Plakette zeigt nur
  „Heute geschrieben ✓", nie einen Auszug.
- **Sichern:** Export als Datei `linguabosna-tagebuch-JJJJ-MM-TT.json`; der Import ergänzt
  nur fehlende Tage und überschreibt nie. Das ist der einzige Schutz gegen Gerätewechsel,
  privaten Modus und Safaris 7-Tage-Regel – es gibt bewusst kein Backend.
- **Löschen:** einzeln auf der Tagebuch-Seite (mit „Rückgängig"), alles unter „Meine Einträge"
  oder auf der Datenschutzseite (Abschnitt 12, `LBTagebuch.alleLoeschen()`). Der
  Lernfortschritt-Knopf in Abschnitt 11 löscht das Tagebuch **nicht** und umgekehrt.
- **Neue Leitfragen** nur in die JSON, jede durch den `bosnisch-pruefer`. Seit 27.12.2026
  gibt es A1, A2, B1 und B2 (je 30 Fragen, ab B1 ohne Wortbank). B2 bleibt ohne Konditional II
  und Futur II, weil beides erst die C1-Seite lehrt.

## Bekannte Lösungen / Fallstricke (nicht wiederholen)

- **Mobile Overflow (Grammatik-Tabellen) – aktuelle Lösung (Juli 2026):** Tabellen sollen
  auf schmalen Viewports **ganze Wörter behalten** und bei Bedarf **horizontal scrollen**
  (statt Wörter mitten im Wort umzubrechen – für Lernende schlecht lesbar). Verbindlich in
  `Style_3_Grammatik_Detail.css`, global für alle `.letter-table`:
  - `.letter-table { table-layout: auto }` + `overflow-wrap: normal; word-break: normal;
    hyphens: none` auf `th`/`td` → Spalten nach Inhalt, Wörter bleiben komplett.
  - `.letter-table-wrap { overflow-x: auto; max-width: 100% }` → der **Wrapper** scrollt,
    nicht die Seite. Ein **richtungsabhängiger Scroll-Schatten** signalisiert, wohin man
    scrollen kann: Das Modul „Tabellen-Scroll-Schatten" in `LB_main.js` setzt je nach
    Scroll-Position die Klassen `.lb-scroll-left` / `.lb-scroll-right`; das CSS zeigt den
    Schatten nur auf der jeweiligen Seite. Folge: kein Überlauf → kein Schatten; am Anschlag
    → kein Schatten auf der Anschlagseite. (Der frühere reine CSS-Fade mit
    `background-attachment: local` maskierte auf manchen Mobilbrowsern nicht sauber –
    daher der JS-Weg.)
  - **Schlüssel-Fix (ohne den scrollt der Wrapper NICHT):** `main { width: 100% }`. `main` ist
    ein Flex-Item (`body` ist `display:flex; flex-direction:column`, `main` hat `flex:1`).
    Ohne feste Breite schrumpft `main` auf **Inhaltsbreite** und wird von einer breiten Tabelle
    über den Viewport gebläht; `body { overflow-x:hidden }` klippt den Überlauf dann unsichtbar
    (weder Seite noch Wrapper scrollen). `width:100%` bindet `main` an die Viewport-Breite,
    erst dadurch greift `overflow-x:auto` am Wrapper. (`box-sizing:border-box` ist global.)
  - Empirisch mit `Werkzeuge/test_grammatikseite.py` (Playwright, 320–900 px) bestätigt: 0 Seiten-Überlauf,
    breite Tabellen scrollen intern. **Achtung:** `min-width:0` an `main` allein behebt das
    **nicht** – nur `width:100%` wirkt. Diese Regel gilt für **alle** Tabellen der Seite.
  - *Historie:* Bis Juli 2026 war der Fix `table-layout: fixed` + `overflow-wrap: break-word`
    (feste Spalten, lange Wörter brachen um). Das ist bewusst umgekehrt worden – nicht
    versehentlich auf `table-layout: fixed` zurücksetzen.
- **Scripts via innerHTML laufen nicht:** GoatCounter und Hamburger-Menü-Logik müssen über
  `createElement`/`appendChild` in `LB_main.js` eingebunden werden, nicht in
  `LB_header.html`/`LB_footer.html`.
- **Quiz-Antwortabgleich:** über Objektreferenzen (`btn._vocab === correctV`), nicht Textvergleich.
- **Flashcard-Flicker:** über `visibility: hidden` mit `.preparing`-Klasse + doppeltes
  `requestAnimationFrame`.
- **Mobile Audio:** `speak()` muss direkt innerhalb einer User-Geste aufgerufen werden –
  kein Warm-up/setTimeout-Wrapper (bricht Android-Audio).
- **Hamburger-Init:** muss innerhalb des `.then()`-Callbacks in `LB_main.js` laufen,
  nachdem der Header-HTML ins DOM injiziert wurde.
- **Audio-Feature:** aktuell pausiert, kompletter Audio-Code aus
  `LB_2-1_Vokabeln_Master.html` entfernt. Geplant: vorgenerierte MP3s (Google Cloud TTS)
  als primäre Lösung + Web Speech API als Fallback (Reihenfolge: `bs-BA` → `hr-HR` → `sr-RS` → `cnr-ME`).

## Validierungs-Workflow

Nach jeder neuen/geänderten Grammatikseite zwei getrennte Prüfungen durchführen, bevor
committed wird:

1. **Struktur:** `Werkzeuge/test_grammatikseite.py` ausführen (Details siehe
   `Doku/Workflows/WORKFLOW_Grammatikseiten.md`, Abschnitt 5)
2. **Sprache:** `bosnisch-pruefer`-Subagent aufrufen (siehe oben)

Beide Ergebnisse Alen zeigen, bevor committed wird. Ein grüner Struktur-Test bedeutet nur
„technisch sauber", nicht „sprachlich korrekt" – beide Prüfungen sind nötig, keine ersetzt
die andere.

Für Lernen-Übungen gilt der Sprach-Check (bosnisch-pruefer) ebenso; die Struktur-Prüfung
läuft dort über `Werkzeuge/test_lernen_uebung.py` (siehe `Doku/Workflows/WORKFLOW_Lernen.md`, Abschnitt 6).

Für Kultur-Beiträge sind es drei Prüfungen: `Werkzeuge/test_kultur_beitrag.py` (Struktur),
`bosnisch-pruefer` (Sprache) und `kultur-pruefer` (Fakten, NO-GOs, Ton) – siehe
`Doku/Workflows/WORKFLOW_Kultur.md`, Abschnitt 8.

**Vokabel-Prüfung (nach jeder Änderung an `vokabeln_flat.json`, verbindlich):**
- `python Werkzeuge/test_vokabeln.py` prüft die Regeln aus dem Abschnitt „Vokabular-System"
  maschinell nach: Wortart-Konvention (`Wortart (Genus)` vs. `Wortart`), ein Niveau je
  Kapitel, Kapitelgröße ≤ 35, Kapitelnummer ↔ -name eindeutig, `nur_woerterbuch` ohne
  Kapitelfelder, Aspektpaare (genau zwei Partner, je ein Aspekt, ein Niveau) und die
  Sortierung nach Kapitelnummer samt aufsteigendem Niveau (A1 → C2), feste IDs (vorhanden,
  einmalig, gegenüber dem letzten Commit unverändert – deshalb **vor** dem Commit laufen
  lassen). Das sind harte
  Fehler (Exit 1), weil jeder davon eine konsumierende Seite bricht. Zusätzlich als
  Hinweis: Wortart-Monokultur (zwölf Altkapitel sind per Namensliste
  `MISCHUNG_AUSNAHMEN` ausgenommen), Grundwort-über-Kompositum, doppelte
  bosnische Formen, `par_id`-Lücken, Lücken in der Kapitelnummerierung.
  `--quiet` unterdrückt die ✓-Zeilen.
- ⚠ Das Skript prüft **Struktur, nicht Sprache** – für ijekavische Form, Register und
  Bosnisch-Standard bleibt der `bosnisch-pruefer`-Subagent zuständig, genau wie bei den
  Grammatikseiten.

**SEO-Prüfung (seitentyp-unabhängig, ergänzend):**
- `python3 Werkzeuge/test_seo.py [datei]` oder `python3 Werkzeuge/test_seo.py --all` prüft die SEO-Grundausstattung
  **jeder** Seite (nicht nur Grammatik): Canonical, Open Graph, Twitter Card, gültiges JSON-LD,
  Description-Länge, offene `[PLATZHALTER]`, `defer`. Fragmente/Vorlage werden übersprungen,
  `noindex`-Seiten (Impressum/Datenschutz/404) nur mit Basis-Checks. Für Grammatikseiten bleibt
  `Werkzeuge/test_grammatikseite.py` (Struktur + Mobile) die maßgebliche Prüfung – `Werkzeuge/test_seo.py` deckt
  zusätzlich alle anderen Seitentypen ab.
- `python3 Werkzeuge/build_sitemap.py` erzeugt `sitemap.xml` neu (alle indexierbaren Seiten automatisch,
  `noindex`/Fragmente/Vorlage ausgeschlossen, `lastmod` aus dem letzten Git-Commit).
  **Nach jeder neuen Seite ausführen und mitcommitten.** `python3 Werkzeuge/build_sitemap.py --check`
  meldet nur, ob die Sitemap veraltet ist (Exit 1), ohne zu schreiben.
- `python3 Werkzeuge/build_kapitel_index.py` erzeugt `Code/2_Vokabeln/kapitel_index.json` neu aus
  `vokabeln_flat.json` (siehe Vokabular-System oben). **Nach jeder Änderung an
  `vokabeln_flat.json` ausführen und mitcommitten.** `python3 Werkzeuge/build_kapitel_index.py --check`
  meldet nur, ob der Index veraltet ist (Exit 1), ohne zu schreiben.
- `python3 Werkzeuge/build_woerterbuch.py` erzeugt die 32 statischen Buchstabenseiten unter
  `Code/2_Vokabeln/woerterbuch/` neu (siehe Wörterbuch-Bereich oben). **Ebenfalls nach jeder
  Änderung an `vokabeln_flat.json` ausführen und mitcommitten**, und zwar *vor*
  `Werkzeuge/build_sitemap.py`, damit neue oder entfallene Buchstabenseiten in der Sitemap landen.
  `--check` verhält sich wie bei den anderen beiden.
- `.claude/agents/seo-pruefer.md` – **optionaler** Subagent für die *redaktionelle* SEO-Qualität
  (Title-/Description-Güte, Keyword-Ausrichtung, interne Verlinkung, Dubletten). Nur Leserechte,
  korrigiert nichts, liefert eine ✓/⚠-Liste. Prüft QUALITÄT, nicht Vorhandensein (das macht
  `Werkzeuge/test_seo.py`). Sparsam einsetzen (Token-Kosten) – bei rein technischen Änderungen nicht nötig.

**Usability-Prüfung (seitentyp-unabhängig, ergänzend):**
- `python3 Werkzeuge/test_usability.py [datei]` oder `python3 Werkzeuge/test_usability.py --all` prüft die
  Usability-Checkliste oben messbar nach: Kontrast (WCAG-Formel), Tap-Targets ≥44px,
  horizontaler Overflow bei 900/628/480/360/320px. Startet dafür selbst einen lokalen
  Server für die Testdauer (kein manuell laufender Server nötig). Nur der Overflow-Check
  ist ein harter Fehler (Exit 1) – Kontrast und Tap-Targets sind Hinweise, weil hier
  Ermessen mitspielt und das Skript neu ist (nicht jeder Altbestand ist sofort behoben).
  Einmalig zusätzlich (nicht pro Seite): entfernter Fokusring ohne Ersatz, fehlendes
  `prefers-reduced-motion`, fehlender Skip-Link. Ergänzt `Werkzeuge/test_seo.py` und
  `Werkzeuge/test_grammatikseite.py`, ersetzt keins von beiden. Kontrast-Messung ist eine
  Annäherung – bei Text auf Fotos oder stark transparenten Flächen im Zweifel mit den
  Browser-DevTools nachprüfen (Details im Skript-Docstring).

**Gemeinsame Bibliothek:** Alle Prüf- und Build-Skripte teilen sich `lb_testlib.py`
(Repo-Root finden, ✓/✗/⚠-Ausgabe, HTML-Dateien einsammeln, lokaler Testserver,
Überlauf-Messung). Vorher hatte jedes Skript eigene Kopien davon – mit dem Ergebnis, dass
ein Fix nur in einem Skript ankam: `Werkzeuge/test_seo.py` prüfte deshalb bis September 2026 jede
Seite doppelt, weil ihm der Filter für die Arbeitskopie unter `.claude/worktrees/` fehlte,
den `Werkzeuge/build_sitemap.py` längst hatte. **Wer an einem dieser Bausteine etwas ändert, ändert
ihn in `lb_testlib.py`, nicht im einzelnen Skript.**

**Aufrufname unter Windows:** Die Beispiele oben schreiben `python3`, weil das unter Linux
üblich ist. Auf Alens Rechner heißt der Befehl **`python`** (es gibt kein `python3` im PATH),
und bei Umlauten/✓-Zeichen ist `PYTHONUTF8=1` nötig, sonst bricht die Ausgabe mit einem
UnicodeEncodeError ab. In der Praxis also z. B.:
`PYTHONUTF8=1 python Werkzeuge/test_vokabeln.py`

**Einmalige lokale Einrichtung (falls noch nicht geschehen):** Das Skript braucht Playwright.
Falls der Testlauf mit „Playwright nicht installiert" fehlschlägt, einmalig ausführen:
```
pip install playwright --break-system-packages
playwright install chromium
```

## Pausierte / auskommentierte Bereiche

Der Blog-Navigationslink in `LB_header.html` ist bewusst auskommentiert
(Inhalte noch nicht fertig) – nicht versehentlich reaktivieren.

Der „Kultur“-Menüpunkt und die Kultur-Feature-Karte auf der Startseite
(`index.html`) sind seit November 2026 **aktiv** (siehe „Kultur-Bereich“ oben).

Der „Lernen"-Menüpunkt ist dagegen **aktiv** (`LB_header.html`, verlinkt auf
`/Code/4_Lernen/lernen-uebersicht.html`), seit die ersten Übungen (Lückentext,
Aspektpaare) fertig sind.

## Roadmap (zur Priorisierung, falls relevant)

- B2–C2 Grammatikkapitel (interne Kommentarnummern 24–37 in `LB_3_Grammatik.html`)
- Lernen-Bereich: weitere Übungstypen (siehe `Doku/Workflows/WORKFLOW_Lernen.md`, Status-Übersicht)
- SEO-Grundausbau erledigt (sitemap.xml via `Werkzeuge/build_sitemap.py`, robots.txt, Canonicals,
  Open Graph/Twitter, schema.org-JSON-LD, Prüfung via `Werkzeuge/test_seo.py`). Offen: Google Search
  Console einrichten, Long-Tail-Keywords, dediziertes 1200×630-OG-Bild
- Audio-Feature reaktivieren (Google Cloud TTS Free Tier)
- Mögliche zukünftige englische Version (nach Phase 3; JSON hat bereits English-Feldgrundlage)
- Kultur-Bereich ausbauen (ca. 1 Beitrag/Woche, Plan in `Doku/Workflows/WORKFLOW_Kultur.md`, Abschnitt 11);
  Blog-Sektion erst später aktivieren
- **Falls je eine KI-Funktion eingebaut wird** (z. B. Chat-Hilfe, automatische
  Übersetzungs-/Grammatikprüfung mit einem LLM): dann Schutz gegen Prompt-Injection
  konkret mitplanen (klare Trennung System-Prompt/Nutzereingabe, Behandlung von
  Nutzertext als Daten statt Anweisung, Output-Filterung). Stand September 2026 hat
  die Seite kein Backend und keine LLM-Integration im Live-Betrieb, daher aktuell
  keine solche Angriffsfläche – nur die Wörterbuch-Suche verarbeitet Nutzereingaben,
  und die entschärft HTML bereits über `escapeHtml()` in `LB_main.js` (Schutz gegen
  XSS, eine andere Angriffsklasse als Prompt-Injection).

## Arbeitsweise

- Ein Thema/eine Seite pro Session (kein Vermischen mehrerer Grammatikkapitel in einem Auftrag)
- Vollständige Ersatzdateien bevorzugt gegenüber manuellen Patches – bei Claude Code heißt das:
  klare, überprüfbare Diffs statt vieler kleiner Einzeländerungen
- Mobile-first-Denken bei jeder CSS-Änderung
