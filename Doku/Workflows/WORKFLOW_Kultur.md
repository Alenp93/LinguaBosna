# WORKFLOW: Kultur-Beiträge – LinguaBosna

Verbindliche Arbeitsgrundlage für den Kultur-Bereich. Analog zu
`Doku/Workflows/WORKFLOW_Grammatikseiten.md` und `Doku/Workflows/WORKFLOW_Lernen.md`: **Diese Datei ist die
Quelle der Wahrheit** – CLAUDE.md verweist nur hierher.

Stand: November 2026 · Grundlage: Konzept vom 02.11.2026, Entscheidungen von Alen

---

## 1. Wozu der Bereich da ist

Kultur ist bei LinguaBosna **der Einstieg zur Sprache**, kein eigenständiger
Kulturblog. Ein Beitrag soll Interesse wecken, nicht alles erklären. Daraus
folgen drei Grundsätze:

1. **Kurz statt vollständig.** 3–5 Minuten Lesezeit. Wer mehr will, findet es
   in den Quellen.
2. **Unterhaltsam, nie verletzend.** Humor über Situationen, nie über Gruppen
   („mitlachen, nicht auslachen").
3. **Jeder Beitrag führt zurück zur Sprache.** Pflichtblöcke „Wörter aus diesem
   Beitrag" (mit Link ins Wörterbuch) und „Weiter geht's" (Grammatik/Lernen).

**Kulturverständnis:** offen **bosnisch-herzegowinisch** – das ganze Land mit
allen Volksgruppen und Konfessionen (Bošnjaci, Kroaten, Serben, Juden, Roma …).
Die *Sprache* bleibt Bosnisch-Standard (ijekavisch, siehe CLAUDE.md); die
*Kultur* gehört allen, die in Bosnien und Herzegowina leben oder von dort kommen.

**Erscheinungsrhythmus:** etwa **ein Beitrag pro Woche**. Lieber regelmäßig und
kurz als selten und lang.

---

## 2. Dateien & Ablageorte

| Was | Wo |
|---|---|
| Übersichtsseite | `Code/5_Kultur/kultur-uebersicht.html` |
| Beiträge | `Code/5_Kultur/kultur-[thema].html` (flach, **keine** Rubrik-Unterordner) |
| Gemeinsames CSS | `Code/5_Kultur/Style_5_Kultur.css` (Übersicht + Beiträge) |
| Gemeinsames JS | `Code/5_Kultur/kultur.js` (Rubrik-Filter + Mini-Quiz) |
| Bilder | `Bilder/kultur/[thema].webp` (bzw. `[thema]-2.webp` …) |
| Vorlage | `Doku/Seitenvorlagen/TEMPLATE_Kultur_Beitrag.html` |
| Prüfskript | `Werkzeuge/test_kultur_beitrag.py` |
| Inhaltsprüfung | Subagent `.claude/agents/kultur-pruefer.md` (Kopie für den Chat: `Doku/Agenten-Kopien/kultur-pruefer.md`) |

- **Dateinamen nur ASCII:** `kultur-cevapi.html`, nicht `kultur-ćevapi.html`
  (Umlaut-/Sonderzeichen-Dateinamen sind unter Windows/Git/GitHub Pages eine
  bekannte Fehlerquelle, siehe Wörterbuch-Slugs in CLAUDE.md).
- **Warum keine Rubrik-Ordner?** Die Rubrik steht nur auf der Karte und im
  Beitrag. Wird eine Rubrik später umbenannt oder ein Beitrag umsortiert, bleibt
  die Adresse gleich – sonst brächen bereits geteilte Links.
- **Ein Dateiname ist endgültig**, sobald der Beitrag online ist.
  *Einzige Ausnahme bisher:* „Stećci & Bosančica“ wurde am 12.12.2026 in zwei Beiträge
  geteilt (`kultur-stecci.html`, `kultur-bosancica.html`). Die alte Datei
  `kultur-stecci-bosancica.html` ist seitdem eine **Weiterleitungsseite** (JavaScript +
  `meta refresh` + Link, `noindex`, `canonical` auf den Stećci-Beitrag) und darf **nie
  gelöscht** werden. Muss je wieder ein Beitrag umziehen: genauso vorgehen.
- Interaktive Logik, die es nur in **einem** Beitrag gibt, steht als eigenes
  `<script>` am Ende dieses Beitrags, nicht in `kultur.js`.

### Rubriken (feste Namen und Schlüssel)

| Rubrik (Anzeige) | `data-rubrik` | Themenbeispiele |
|---|---|---|
| Familie & Zusammenleben | `familie` | Stammbaum, komšiluk, „Kad ćeš se udati?" |
| Essen & Trinken | `essen` | Pita, Ćevapi, Kahva, Ramazan-Tisch |
| Musik & Tanz | `musik` | Sevdah, Saz, Kolo |
| Tracht & Handwerk | `tracht` | Dimije, Fes, Ćilim, Kazandžije |
| Geschichte & Schrift | `geschichte` | Bosančica, Stećci, Povelja Kulina bana |
| Feste & Bräuche | `feste` | Bajram, Božić, Teferič, Sijelo |
| Diaspora & Humor | `diaspora` | Sommerfahrt, „Švabo", Mujo & Haso |

- **Keine eigene Farbe pro Rubrik** (Entscheidung Alen, November 2026 – sonst
  wirkt es zu bunt). Die Rubrik steht als grüner Text über dem Titel.
- Der Filter auf der Übersicht wird **automatisch** aus den Karten erzeugt
  (`kultur.js`). Eine neue Rubrik erscheint dort, sobald es eine Karte dazu gibt.
- **Mythen-Check** ist keine Rubrik, sondern ein Beitragstyp (siehe Abschnitt 3).

---

## 3. Beitragstypen

| Typ | Kennzeichen | Beispiel |
|---|---|---|
| **Erklärstück** | Standard, 2–4 Abschnitte | „Was ist eigentlich Sevdah?" |
| **Duell** | zwei Dinge im Vergleich, augenzwinkernd | „Burek vs. Sirnica" |
| **Wer ist wer?** | interaktives Element im Mittelpunkt | Familien-Stammbaum |
| **Top 5** | kurze Liste, je Punkt 2–3 Sätze | „5 Dinge, die nur die Diaspora kennt" |
| **Unübersetzbar** | ein Wort, eine Geschichte, kurz | merak, ćejf, inat, rahatluk |
| **Mythen-Check** | populäre Behauptung → was stimmt wirklich? | „Waren die Stećci Gräber der Bogumilen?" |

---

## 4. Aufbau eines Beitrags (8 Blöcke, Reihenfolge fest)

| # | Block | Regel |
|---|---|---|
| 1 | **Kopf** | Breadcrumb, Rubrik, `<h1>`, Unterzeile (1 Satz), Lesezeit, Bild (optional) |
| 2 | **Auf einen Blick** | **genau 3** Stichpunkte, je 1 Satz |
| 3 | **Abschnitte** | 2–4, Überschrift als **Frage**, je **höchstens ~120 Wörter** |
| 4 | **Interaktiv** | optional; ganzer Block entfällt, wenn keiner |
| 5 | **Wörter aus diesem Beitrag** | **5–10** Wörter, jedes verlinkt auf `LB_2-2_Woerterbuch.html?q=…` |
| 6 | **Mini-Quiz** | **4–6** Fragen à 3 Optionen, als JSON (`id="kulturQuizDaten"`) |
| 7 | **Weiter geht's** | **2–4** Links, mindestens einer zu Grammatik, Lernen oder Vokabeln |
| 8 | **Quellen & Bildnachweis** | 1–4 Quellen, Bildnachweis zusätzlich am Bild |

**Gesamtlänge:** ca. **400–900 Wörter** Fließtext (ohne Quiz, Tabellen und
Wörterliste). Lesezeit = Wortzahl ÷ 200, aufgerundet.
`Werkzeuge/test_kultur_beitrag.py` zählt nach und meldet Abweichungen.

**Lange Übersichten** (z. B. alle Verwandtschaftswörter) stehen in einer
zugeklappten `<details class="kultur-aufklapp">`-Tabelle: für Google und ohne
JavaScript vollständig im HTML, aber ohne die Seite optisch zu verlängern.

### Bosnische Wörter im Text

- Jedes bosnische Wort im deutschen Fließtext: `<strong lang="bs">amidža</strong>`
  (Screenreader-Aussprache + einheitliche Optik).
- **Wortform aus `vokabeln_flat.json`** – projektweit gilt die Form aus der JSON
  (z. B. `daidža`, nicht `dajdža`; `nana`/`dedo` als Bosnismen). Steht ein Wort
  noch nicht im Bestand, ist die Form frei, dann aber überall gleich.
- **Der Kultur-Bereich soll natürlich klingen** (Entscheidung Alen, November 2026):
  In wörtlicher Rede, Zitaten und Tetka-Fata-Sprüchen sind gesprochene Alltagsformen
  ausdrücklich erwünscht, auch wenn die Norm oder die JSON eine andere Form führt –
  z. B. „Hajde, sjedi!“ (statt normgerecht „sjedni“) oder „Kad ćeš se udati?“ (statt
  „kada“). Für Lemmata (Wörterliste, Tabellen, Quizoptionen) gilt weiter die JSON-Form.
- Beim ersten Vorkommen kurz übersetzen. Kein Lehrbuch-Ton, aber auch keine
  Wörter ohne Erklärung.
- **Im Quiz-JSON** (Block 6) gibt es kein HTML. Bosnische Wörter stehen dort in
  geschweiften Klammern: `"optionen": ["{zet}", "{djever}", "{šura}"]`,
  `"erklaerung": "Die Teigplatte ist die {jufka}."` – `kultur.js` macht daraus
  `<span lang="bs">`, die Klammern sind auf der Seite unsichtbar. Gilt für
  Frage, Optionen, Erklärung und Ergebnistexte. `Werkzeuge/test_kultur_beitrag.py` meldet
  offene oder verschachtelte Klammern als Fehler.

### Verlinkung

- **Keine `?kapitel=N`-Links** auf Vokabelkapitel. Kapitelnummern können sich
  ändern (siehe Neunummerierung August 2026 in CLAUDE.md); nur die
  Vokabelseiten selbst erzeugen solche Links aus den Daten. Stattdessen:
  Wörterbuch-Suche `?q=wort` – die findet das Wort unabhängig von seiner Nummer.
- Alle Pfade absolut (`/Code/…`, `/Bilder/…`).

---

## 5. Tonalität & die Figur „Tetka Fata"

**Grundton:** warm, selbstironisch, mit einem Augenzwinkern für die Diaspora,
so wie die Tetka beim Kaffee erzählt. Duzen. Kurze Sätze.

**Tetka Fata** ist die wiederkehrende Figur des Bereichs (Box
`.kultur-tetka`, 1–2 pro Beitrag, je 1–3 Sätze).

- Sie ist herzlich, neugierig, ein bisschen zu neugierig („Kad ćeš se udati?"),
  kocht und füttert gern und kommentiert alles beim Kaffee.
- Sie spricht Deutsch mit einzelnen bosnischen Einsprengseln.
- Sie ist **nie** gemein, politisch, religiös spöttisch oder herablassend.
  Sie lacht über sich und ihre Familie, nicht über andere.
- Optik: runder Goldkreis mit Kaffeetassen-Icon. Wird später eine Illustration
  (z. B. KI-generiert) gewünscht: als `<img>` in `.kultur-tetka-bild`, überall
  dieselbe Datei `Bilder/kultur/tetka-fata.webp`.

---

## 6. Bilder

Grundsatz: **Nur Bilder mit eindeutig geklärter Lizenz.** In Deutschland sind
Abmahnungen wegen Bildrechten teuer (oft vierstellig), auch für private,
nicht-kommerzielle Seiten.

### Erlaubte Quellen

| Quelle | Bedingung |
|---|---|
| **Unsplash, Pexels, Pixabay** | Lizenz der Plattform; Nachweis trotzdem angeben (Fotograf + Plattform) |
| **Wikimedia Commons** | nur CC0, CC BY oder CC BY-SA – **Urheber, Lizenz und Link sind Pflicht**, genau wie auf der Dateiseite angegeben |
| **KI-generiert** | erlaubt, **immer gekennzeichnet** („Bild: KI-generiert (Werkzeug)"), siehe Einschränkungen unten |
| Eigene Fotos | erlaubt; erkennbare Personen nur mit deren Einverständnis |

**„Lizenzfrei" heißt nicht „im Internet gefunden".** Google-Bildersuche,
Instagram, Zeitungs- und Restaurantseiten, Pinterest: **nie**.

### KI-Bilder: wofür ja, wofür nicht

- ✅ Szenen und Stimmungen: Kaffeetisch, Familienfeier, Autofahrt in den Sommerferien
- ✅ Illustrationen, Figuren (Tetka Fata), Symbolbilder
- ❌ **Reale Orte, Bauwerke und historische Objekte** (Stari most, Stećci,
  Povelja Kulina bana): KI erfindet Details, das wäre eine falsche Abbildung
- ❌ **Echte Personen** (Sänger, historische Figuren)
- ⚠️ **Tracht und Speisen** nur, wenn die Details stimmen (Pita-Form, Dimije-Schnitt,
  Ćevapi im Somun). Im Zweifel ein echtes Foto nehmen – eine falsche Pita fällt der
  Zielgruppe sofort auf.

### Technik

- Format **WebP**, ca. **1200 px** breit, **unter 250 KB**
- `width` und `height` im `<img>` angeben (verhindert Springen beim Laden)
- `alt`-Text: was ist zu sehen (1 Satz), nicht „Bild von …"
- Bildnachweis in der `<figcaption>` direkt am Bild (Pflicht, wird geprüft)
- Ohne passendes Bild: Bildblock weglassen oder eine eigene SVG-Illustration
  (Nachweis: „Illustration: LinguaBosna"). Das ist besser als ein beliebiges Foto.
- Teilbild (`og:image`): sobald ein Beitragsbild existiert, als absolute URL
  eintragen; bis dahin bleibt das Logo.

---

## 7. NO-GOs

1. **Kein Humor über Krieg, Genozid, Vertreibung.** Wo ein Thema 1992–95 berührt
   (z. B. Stari most), dann kurz, sachlich, respektvoll, im Ton erkennbar anders.
2. **Kein „Wem gehört's?"-Streit.** Ćevapi, Burek, Sevdah werden nicht gegen
   Nachbarländer ausgespielt. Augenzwinkernde Rivalität ja („Burek ist NUR mit
   Fleisch"), Abwertung anderer Volksgruppen nie.
3. **Religion:** erklären, nicht bewerten. Bajram und Božić gleichermaßen.
   Keine Witze über religiöse Praxis selbst.
4. **Keine Tagespolitik**, keine Parteien, keine Politiker. Geschichte sachlich.
5. **Keine abwertenden Stereotype** – auch nicht „traditionell" verpackt
   (Mujo-&-Haso-Witze sorgfältig auswählen; Rollenbilder, Minderheiten, Roma).
6. **Keine Mythen als Fakten** (Visoko-„Pyramiden", Herkunftslegenden). Solche
   Themen nur als Mythen-Check.
7. **Restaurants, Cafés, Firmen nie namentlich** (Entscheidung Alen) – keine
   Ranglisten, keine Empfehlungen, keine Werbung, keine Affiliate-Links.
   Stattdessen: „Woran erkennst du gute Ćevapi?"
8. **Keine Liedtexte** moderner Lieder. Traditionelle Sevdalinke nur als eigene,
   kurze Inhaltsangabe oder Übersetzung einzelner Zeilen.
9. **Keine fremden Bilder** ohne geklärte Lizenz (Abschnitt 6).
10. **Keine Einbettungen** von YouTube, Spotify, Google Maps, Instagram –
    sie setzen Cookies und senden Daten an Dritte (DSGVO). Stattdessen ein
    normaler Link. (Eine Zwei-Klick-Lösung wäre möglich, müsste dann aber auch
    in die Datenschutzerklärung.)
11. **Keine Textwände:** höchstens ~120 Wörter pro Abschnitt.

---

## 8. Prüfung (vor jedem Commit)

1. **Struktur & Mobil:** `PYTHONUTF8=1 python Werkzeuge/test_kultur_beitrag.py kultur-[thema].html`
   (Blöcke, Wortzahlen, Lesezeit, Quiz-JSON, Bilder + Nachweis, Wörterbuch-Links,
   keine `?kapitel=`-Links, Verlinkung auf der Übersicht, SEO via `Werkzeuge/test_seo.py`,
   Überlauf und Touch-Targets bei 900/628/480/360/320 px)
2. **Sprache:** Subagent `bosnisch-pruefer` – alle bosnischen Wörter, Sätze und
   Quizoptionen (ijekavisch, Bosnisch-Standard, Abgleich mit `vokabeln_flat.json`).
3. **Inhalt, Fakten & Ton:** Subagent `kultur-pruefer` (`.claude/agents/kultur-pruefer.md`).
   Er prüft Fakten per Websuche, Mythen, die NO-GOs aus Abschnitt 7, die Ausgewogenheit
   (offen bosnisch-herzegowinisch), Tonalität und Tetka Fata sowie die Bildregeln.
   Jede Faktenaussage braucht eine Quelle (intern, nicht jede muss im Beitrag stehen).
   Die drei Prüfungen ersetzen sich nicht gegenseitig: Das Skript prüft Struktur,
   `bosnisch-pruefer` die Sprache, `kultur-pruefer` den Inhalt.
4. **Usability** (bei neuen Bausteinen): `PYTHONUTF8=1 python Werkzeuge/test_usability.py Code/5_Kultur/kultur-[thema].html`
5. `PYTHONUTF8=1 python Werkzeuge/build_sitemap.py` und `sitemap.xml` mitcommitten.

Alle Ergebnisse Alen zeigen, bevor committed wird.

---

## 9. Nach jedem neuen Beitrag

- Karte in `kultur-uebersicht.html` von „Demnächst" (`<div class="kultur-card demnaechst">`)
  auf aktiven Link (`<a class="kultur-card" href="…">`) umstellen bzw. neu anlegen.
  Neueste Beiträge stehen **vorn**.
- Status-Tabelle unten aktualisieren.
- Optional: Instagram-Karussell zum Beitrag (siehe `Instagram-Werkzeuge`).

---

## 10. Später (bewusst noch nicht umgesetzt)

- **Lernfortschritt** („gelesen"-Plakette auf den Kultur-Karten): `LB_fortschritt.js`
  reagiert bisher nur auf `/Code/3_Grammatik/`. Die Quiz-IDs der Kultur-Beiträge
  sind dieselben wie bei der Grammatik, eine Erweiterung um einen Schlüssel
  `kultur` ist also klein. Erst umsetzen, wenn es mehrere Beiträge gibt.
- **Generierte Übersicht** (`build_kultur_index.py` liest die Beiträge und baut
  die Karten), sobald die Handpflege der Karten lästig wird.

---

## 11. Status-Übersicht

| Beitrag | Datei | Rubrik | Typ | Status |
|---|---|---|---|---|
| Amidža, daidža, zet – wer ist hier eigentlich wer? | `kultur-familie-stammbaum.html` | Familie & Zusammenleben | Wer ist wer? | Entwurf (Nov. 2026): Struktur ✓, Sprache ✓ (bosnisch-pruefer), Inhalt: kultur-pruefer |
| Burek oder Sirnica? | `kultur-pita-burek.html` | Essen & Trinken | Duell | Online seit 16.11.2026: Struktur ✓, Sprache ✓ (bosnisch-pruefer), Inhalt ✓ (kultur-pruefer, kein NO-GO). Wortform „tikvenica“ (nicht „tikvenjača“, Entscheidung Alen) |
| Ćevapi: Woran erkennst du gute? | `kultur-cevapi.html` | Essen & Trinken | Erklärstück | Online seit 20.11.2026, mit Bestell-Generator (Satzbausteine im JSON `bestellDaten`): Struktur ✓, Sprache ✓ (bosnisch-pruefer, alle 64 Kombinationen), Inhalt ✓ nach Korrektur (kultur-pruefer: Banja Luka ist als garantiert traditionelle Spezialität geschützt, nicht „beantragt“; kein NO-GO). „sa lukom/sa kajmakom“ bleibt überall (gesprochene Bestellform, Entscheidung Alen; die Schulregel „s lukom“ erklärt die Aufklappbox). Offen: Kurzform für den ganzen Somun |
| Bosanska kahva – mehr als nur ein Kaffee | `kultur-bosanska-kahva.html` | Essen & Trinken | Erklärstück | Online seit 22.11.2026, mit Reihenfolge-Spiel „Bring das Ritual in die richtige Reihenfolge“ (Texte im JSON `kahvaDaten`, neue CSS-Klassen `.kultur-reihe*`): Struktur ✓, Sprache ✓ (bosnisch-pruefer), Inhalt ✓ nach Korrekturen (kultur-pruefer, kein NO-GO). Im Spiel nur Schritte, deren Reihenfolge in allen Familienvarianten gleich ist (Wasser zuerst / Kaffee zuerst, Abgießen ja/nein stehen nur im Text). Wortform „džezva“ (JSON am 22.11.2026 von „đezva“ umgestellt, Entscheidung Alen nach Empfehlung bosnisch-pruefer: Škaljić nennt džezva zuerst, Schriftgebrauch in BiH; „đezva“ im Text als gesprochene Form genannt) und „rahat-lokum“ mit Bindestrich nach JSON |
| Was ist eigentlich Sevdah? | `kultur-sevdah.html` | Musik & Tanz | Erklärstück | Entwurf (08.12.2026), mit Wort-Karten zum Umdrehen (Texte direkt im HTML, damit ohne JavaScript und für Google lesbar; neue CSS-Klassen `.kultur-wortkarte*`, eigene `prefers-reduced-motion`-Regel): Struktur ✓, Sprache ✓ nach Korrekturen (bosnisch-pruefer), Inhalt ✓ nach Korrekturen (kultur-pruefer, kein NO-GO). UNESCO-Eintrag vom kultur-pruefer bestätigt (Repräsentative Liste, 04.12.2024, 19.COM 7.B.24). Keine Liedtexte, „Emina“ nur als eigene Inhaltsangabe. Nachtrag 08.12.2026: `gurbet` (nur Wörterbuch) ersetzt `pjesma` in der Wortliste; JSON-Bedeutungen von `ašik`/`saz`/`šargija` korrigiert, `tuđina` ergänzt |
| Stećci: Geschichte in Stein | `kultur-stecci.html` | Geschichte & Schrift | Erklärstück | Online seit 11.12.2026 (bis 12.12.2026 als gemeinsamer Beitrag „Stećci & Bosančica“ unter `kultur-stecci-bosancica.html`, siehe Abschnitt 2), mit antippbarem Zeitstrahl (6 Stationen, Texte direkt im HTML; CSS-Klassen `.kultur-zeitstrahl*`/`.kultur-zeitpunkt*`: auf dem Handy senkrecht, ab 769 px waagrecht). Kopfbild als eigene, schematische SVG-Illustration (keine Schriftzeichen, kein bestimmter Stein). Bogumilen-These nur als Mythen-Hinweis. Erste Prüfung 11.12.2026: Struktur ✓, Sprache ✓ nach Korrekturen (`lang="bs"`, „a se leži“ getrennt), Inhalt ✓ nach Korrekturen (kultur-pruefer, kein NO-GO; UNESCO 15.07.2016, 40 COM 8B.24, 28 Stätten/20 in BiH; erste Stećci in der zweiten Hälfte des 12. Jh.; Figur mit erhobener Hand auf dem sanduk). **Geteilt 12.12.2026 (Wunsch Alen):** Abschnitte zu bosančica und Povelja wanderten in den Bosančica-Beitrag; neu sind Abschnitt 3 „Wo kann man stećci sehen?“ (Radimlja, Boljuni, Dugo polje, 21 Stećci im Botanischen Garten des Zemaljski muzej) und die Zeitstrahl-Stationen „19. Jh.“ und „1971“ (Bešlagić-Katalog, rund 70.000) statt „1189“ und „Die Schrift lebt weiter“; Quiz und Wortliste angepasst (`nišan` statt `pisati`/`ban`). Prüfung nach dem Teilen: Struktur ✓, Sprache ✓ nach Korrekturen (bosnisch-pruefer: `lang="bs"` bei Personennamen, „21 dieser Grabsteine“/„70.000 Steine“ statt Zahl + bosnischem Plural), Inhalt ✓ nach Korrekturen (kultur-pruefer, kein NO-GO: sanduk „mit der Platte die häufigste Form“, erste Erwähnung schon 1530 (Kuripešić), Welterbe sind 28 Friedhöfe, nur ein Teil der Steine ist verziert) |
| Bosančica: eine alte Schrift zum Ausprobieren | `kultur-bosancica.html` | Geschichte & Schrift | Erklärstück | Online seit 12.12.2026 (abgetrennt aus „Stećci & Bosančica“), mit Umschreiber „Dein Name in bosančica“ (Latein → bosančica; 28 eigene SVG-Zeichen, nachgezeichnet nach der Commons-Tabelle von Hellerick, CC BY-SA 4.0, Nachweis am Block und in den Quellen; keine fremde Schriftart; CSS-Klassen `.bz-*`). Zuordnung vereinfacht und im Hinweistext offengelegt (lj/nj = đerv + l/n, je/ju eigene Zeichen, j = i-Zeichen, dž = d + ž). Kopfbild: Pergamentrolle mit dem Wort „bosančica“ aus denselben Zeichen. Neuer Abschnitt 3 „Wie ging es mit der bosančica weiter?“ (Taufbücher der Franziskaner, Divković 1611 in Venedig nach Hrvatski biografski leksikon). Umschreiber geprüft am 12.12.2026: Sprache ✓ (bosnisch-pruefer: Originaltitel Bobaš mit `lang="hr"`, `lang="bs"` in Quellen und Screenreader-Ansage), Inhalt ✓ nach Korrekturen (kultur-pruefer, kein NO-GO: dž-Satz beschreibt nur die Vorlage, „verbindliche Rechtschreibung“, Hinweis auf abweichende Formen in der Povelja). Toter Vražalica-PDF-Link durch CEEOL ersetzt. Prüfung nach dem Teilen: Struktur ✓, Sprache ✓ nach Korrekturen („franjevci (Einzahl: franjevac)“, `lang="bs"` bei Divković), Inhalt ✓ nach Korrekturen (kultur-pruefer, kein NO-GO: lateinische Schrift löste die bosančica im 18. Jh. bei den Franziskanern ab, im 19. Jh. lateinisch oder ćirilica; Povelja zweisprachig). `bosančica`, `povelja`, `ćirilica` und `latinica` stehen noch nicht in `vokabeln_flat.json` und fehlen deshalb in der Wortliste |
