# Prompt-Vorlagen: Kultur-Beiträge (eine Session je Beitrag)

> Grundlage: Konzept vom 02.11.2026 und `Doku/Workflows/WORKFLOW_Kultur.md`. Jede Session unten ist ein
> eigener neuer Chat mit genau einem Beitrag – gemäß CLAUDE.md „Ein Thema/eine Seite pro
> Session". Rhythmus: etwa ein Beitrag pro Woche. Die Reihenfolge unten ist ein Vorschlag:
> Erst die fünf „Demnächst“-Karten, die schon auf der Übersicht stehen, dann neue Themen.

**Für jede Session gilt (in den Prompts nur verwiesen, aber Pflicht):**
1. Zuerst `Doku/Workflows/WORKFLOW_Kultur.md` und `Doku/Seitenvorlagen/TEMPLATE_Kultur_Beitrag.html` lesen. Als Vorbild für
   Aufbau, Ton und ein interaktives Element dient `Code/5_Kultur/kultur-familie-stammbaum.html`.
2. Bosnische Wörter in Wörterliste, Tabellen und Quizoptionen in der Form aus
   `vokabeln_flat.json`. In wörtlicher Rede und Tetka-Fata-Sprüchen sind natürliche
   Alltagsformen erwünscht („sjedi“, „kad“).
3. NO-GOs aus Abschnitt 7 einhalten, besonders: **keine Restaurants, Cafés oder Firmen
   namentlich**, keine Einbettungen (YouTube, Spotify, Maps), keine Liedtexte moderner Lieder,
   kein Humor über Krieg oder Religion. Kulturverständnis offen bosnisch-herzegowinisch.
4. Bilder nur nach Abschnitt 6. Gibt es kein passendes lizenzfreies Bild, lieber eine eigene
   SVG-Illustration (wie beim Stammbaum) oder den Bildblock weglassen und mir sagen, welches
   Bild ich besorgen könnte (Motiv, Suchbegriff, Plattform).
5. Prüfen: `PYTHONUTF8=1 python Werkzeuge/test_kultur_beitrag.py kultur-[thema].html`, dann die
   Subagenten `bosnisch-pruefer` **und** `kultur-pruefer`. Beide Ergebnislisten mir zeigen.
6. Karte in `kultur-uebersicht.html` von „Demnächst“ auf aktiven Link umstellen bzw. neu
   anlegen (neueste vorn), Status-Tabelle in `Doku/Workflows/WORKFLOW_Kultur.md` aktualisieren,
   `PYTHONUTF8=1 python Werkzeuge/build_sitemap.py`.
7. **Nicht committen**, bevor ich die Änderungen gesehen und bestätigt habe.

---

## Übersicht

| # | Beitrag | Rubrik | Typ | Interaktion | Status |
|---|---|---|---|---|---|
| 1 | Burek oder Sirnica? | Essen & Trinken | Duell | Test „Welche Pita bist du?“ | Karte „Demnächst“ |
| 2 | Ćevapi: Woran erkennst du gute? | Essen & Trinken | Erklärstück | Bestell-Generator | Karte „Demnächst“ |
| 3 | Bosanska kahva | Essen & Trinken | Erklärstück | Ritual in die richtige Reihenfolge bringen | Karte „Demnächst“ |
| 4 | Was ist eigentlich Sevdah? | Musik & Tanz | Erklärstück | Wort-Karten zum Umdrehen | Karte „Demnächst“ |
| 5 | Stećci & Bosančica | Geschichte & Schrift | Erklärstück | Antippbarer Zeitstrahl | Karte „Demnächst“ |
| 6 | Merak, ćejf, inat, rahatluk | Diaspora & Humor | Unübersetzbar | „Welches Wort passt?“-Szenen | neu |
| 7 | Ljeto u Bosni – die Sommerfahrt | Diaspora & Humor | Top 5 | Diaspora-Bingo | neu |
| 8 | Komšiluk – die Nachbarschaft | Familie & Zusammenleben | Erklärstück | Komšiluk-Knigge (Situation → Reaktion) | neu |
| 9 | Bajram, Božić, Uskrs | Feste & Bräuche | Erklärstück | Glückwunsch-Finder | neu |
| 10 | Die bosnische Hochzeit | Feste & Bräuche | Erklärstück | Ablauf-Zeitleiste | neu |
| 11 | Dimije, Fes & Ćilim | Tracht & Handwerk | Erklärstück | Illustration mit antippbaren Teilen | neu |
| 12 | Mythen-Check: Die Pyramiden von Visoko | Geschichte & Schrift | Mythen-Check | „Mythos oder Fakt?“ | neu |
| 13 | Mujo & Haso | Diaspora & Humor | Top 5 | Witz mit aufdeckbarer Pointe | neu |
| 14 | Sarajevo 1984 & Vučko | Geschichte & Schrift | Erklärstück | Schätzfragen mit Schieberegler | neu |
| 15 | Bist du ein echter Bosanac? | Diaspora & Humor | Quiz | Großes Kultur-Quiz über alle Beiträge | erst nach ca. 8 Beiträgen |

---

## Session 1 — Burek oder Sirnica? (Essen & Trinken, Duell)

**Modell:** Opus · **Denktiefe:** think hard

```
Neuer Kultur-Beitrag für LinguaBosna: „Burek oder Sirnica?“ (Rubrik Essen & Trinken,
Typ Duell). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md und in Doku/Prompts/PROMPTS_Kultur_Beitraege.md den Block
„Für jede Session gilt“ – die Regeln dort sind verbindlich.

Inhalt: In Bosnien ist nur die Pita mit Fleisch ein Burek; mit Käse heißt sie sirnica,
mit Spinat zeljanica, mit Kartoffeln krompiruša (ggf. tikvenica). Augenzwinkernd der
Dauerstreit mit Leuten aus dem Ausland, die „Burek mit Käse“ bestellen – aber ohne
Nachbarländer abzuwerten (NO-GO 2). Woran man eine gute Pita erkennt (Teig, jufka,
gerollt in der tepsija), wie man sie isst (z. B. mit Joghurt).

Interaktion: Persönlichkeitstest „Welche Pita bist du?“ – 4 bis 5 lustige Fragen mit je
3–4 Antworten, Ergebnis = eine Pita-Sorte mit kurzem Tetka-Fata-Kommentar. Rein
clientseitig, Logik als eigenes Skript im Beitrag.

Datei: Code/5_Kultur/kultur-pita-burek.html. Die Karte „Burek oder Sirnica?“ steht schon
als „Demnächst“ auf der Übersicht. Wörter gegen vokabeln_flat.json prüfen (Kapitel 37
„Bosnische Küche“).
```

---

## Session 2 — Ćevapi: Woran erkennst du gute? (Essen & Trinken, Erklärstück)

**Modell:** Opus · **Denktiefe:** think hard

```
Neuer Kultur-Beitrag für LinguaBosna: „Ćevapi: Woran erkennst du gute?“ (Rubrik Essen &
Trinken, Typ Erklärstück). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md und in Doku/Prompts/PROMPTS_Kultur_Beitraege.md
den Block „Für jede Session gilt“ – die Regeln dort sind verbindlich.

Inhalt: Was ćevapi ausmacht (Fleisch, somun/lepinja, luk, kajmak), die Unterschiede
zwischen sarajevski und banjalučki ćevapi, warum man „pet“ oder „deset u pola“ bestellt.
WICHTIG: keine Restaurants, Imbisse oder Orte als „die besten“ nennen (NO-GO 7) –
stattdessen Kriterien, woran man gute ćevapi erkennt.

Interaktion: Bestell-Generator. Der Nutzer wählt Menge (5/10), halbes oder ganzes somun,
mit/ohne Zwiebel, mit/ohne Kajmak und ein Getränk; daraus entsteht der fertige bosnische
Bestellsatz mit Übersetzung (Ergebnis-Karte .kultur-ergebnis). Alle Satzbausteine vom
bosnisch-pruefer prüfen lassen, Zahlen und Kasus müssen stimmen.

Datei: Code/5_Kultur/kultur-cevapi.html. Die Karte steht schon als „Demnächst“ auf der
Übersicht. Wörter gegen vokabeln_flat.json prüfen (Kapitel 3, 11, 37).
```

---

## Session 3 — Bosanska kahva (Essen & Trinken, Erklärstück)

**Modell:** Opus · **Denktiefe:** think hard

```
Neuer Kultur-Beitrag für LinguaBosna: „Bosanska kahva“ (Rubrik Essen & Trinken, Typ
Erklärstück). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md und in Doku/Prompts/PROMPTS_Kultur_Beitraege.md den Block
„Für jede Session gilt“ – die Regeln dort sind verbindlich.

Inhalt: Das Kaffee-Ritual als soziales Ereignis („popiti kahvu“ heißt eigentlich „Zeit
miteinander verbringen“): džezva, fildžan, ibrik/tacna, rahat lokum, šećer kocka.
Kahva vs. kafa als Wortpaar, der Unterschied zur Zubereitung des türkischen Kaffees
(sachlich, ohne Wettstreit), typische Sätze beim Kaffee. Fakten zur Zubereitung vom
kultur-pruefer gegenprüfen lassen.

Interaktion: „Bring das Ritual in die richtige Reihenfolge“ – 5 bis 6 Schritte als
Buttons, der Nutzer tippt sie der Reihe nach an, falsche Reihenfolge gibt einen
freundlichen Tetka-Fata-Hinweis. Ohne Drag & Drop (auf dem Handy unzuverlässig),
alle Buttons ≥ 44 px.

Datei: Code/5_Kultur/kultur-bosanska-kahva.html. Die Karte steht schon als „Demnächst“
auf der Übersicht. Wörter gegen vokabeln_flat.json prüfen (Kapitel 37, 123, 46).
```

---

## Session 4 — Was ist eigentlich Sevdah? (Musik & Tanz, Erklärstück)

**Modell:** Opus · **Denktiefe:** think harder

```
Neuer Kultur-Beitrag für LinguaBosna: „Was ist eigentlich Sevdah?“ (Rubrik Musik & Tanz,
Typ Erklärstück). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md und in Doku/Prompts/PROMPTS_Kultur_Beitraege.md den
Block „Für jede Session gilt“ – die Regeln dort sind verbindlich.

Inhalt: Sevdah als Gefühl (Sehnsucht, Liebeskummer, Melancholie) und sevdalinka als
Liedform, Herkunft des Wortes, typische Instrumente (saz, harmonika, …), warum man
Sevdah in der Diaspora besonders spürt. Ob und wann die Sevdalinka als UNESCO-Kulturerbe
eingetragen wurde, muss der kultur-pruefer per Quelle bestätigen – sonst weglassen.
KEINE Liedtexte (nur eigene kurze Inhaltsangaben), KEINE YouTube-/Spotify-Einbettungen,
höchstens normale Links zu offiziellen Quellen.

Interaktion: 4–6 Wort-Karten zum Umdrehen (sevdah, dert, merak, čežnja …): vorn das
bosnische Wort, hinten Erklärung und ein Beispielsatz. Mit Tastatur bedienbar,
prefers-reduced-motion beachten.

Datei: Code/5_Kultur/kultur-sevdah.html. Die Karte steht schon als „Demnächst“ auf der
Übersicht. Wörter gegen vokabeln_flat.json prüfen (Kapitel 124 „Sevdah & Kulturerbe“, 123).
```

---

## Session 5 — Stećci & Bosančica (Geschichte & Schrift, Erklärstück)

**Modell:** Opus · **Denktiefe:** think harder

```
Neuer Kultur-Beitrag für LinguaBosna: „Stećci & Bosančica“ (Rubrik Geschichte & Schrift,
Typ Erklärstück). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md und in Doku/Prompts/PROMPTS_Kultur_Beitraege.md den
Block „Für jede Session gilt“ – die Regeln dort sind verbindlich.

Inhalt: Die mittelalterlichen Grabsteine (stećci), ihre Motive und die Inschriften, die
Schrift bosančica, die Povelja Kulina bana (1189) als frühes Schriftdenkmal, der
UNESCO-Eintrag der Stećci. Die These „Stećci = Gräber der Bogumilen“ nur als „Wusstest
du?“-Mythen-Hinweis, nicht als Tatsache. Das Thema gehört allen Volksgruppen in BiH –
keine nationale Vereinnahmung. Jede Jahreszahl vom kultur-pruefer prüfen lassen.

Interaktion: Zeitstrahl mit 5–6 antippbaren Punkten (z. B. 1189, Blütezeit der Stećci,
UNESCO-Eintrag); ein Tipp öffnet eine kurze Erklärung. Auf dem Handy senkrecht, ohne
horizontalen Überlauf. KEINE KI-Bilder von Stećci (reale Objekte) – entweder ein Foto
von Wikimedia Commons mit korrekter Lizenzangabe oder eine schlichte SVG-Illustration.

Datei: Code/5_Kultur/kultur-stecci-bosancica.html. Die Karte steht schon als „Demnächst“
auf der Übersicht.
```

> **Nachtrag 12.12.2026:** Erledigt und danach in zwei Beiträge geteilt –
> `kultur-stecci.html` (Stećci, Zeitstrahl) und `kultur-bosancica.html` (Schrift, Umschreiber
> „Dein Name in bosančica“). Die alte Datei ist nur noch eine Weiterleitung. Diesen Prompt
> deshalb nicht erneut ausführen.

---

## Session 6 — Merak, ćejf, inat, rahatluk (Diaspora & Humor, Unübersetzbar)

**Modell:** Opus · **Denktiefe:** think hard

```
Neuer Kultur-Beitrag für LinguaBosna: „Merak, ćejf, inat, rahatluk – Wörter, die das
Deutsche nicht kennt“ (Rubrik Diaspora & Humor, Typ Unübersetzbar). Lies zuerst
Doku/Workflows/WORKFLOW_Kultur.md und in Doku/Prompts/PROMPTS_Kultur_Beitraege.md den Block „Für jede Session gilt“ –
die Regeln dort sind verbindlich.

Inhalt: 4–5 typisch bosnische Wörter, jeweils mit einer kleinen Alltagsszene, warum
„Genuss“, „Laune“ oder „Trotz“ es nicht ganz treffen, und Herkunft (viele Turzismen).
Kurz und pointiert, jede Szene höchstens 3–4 Sätze.

Interaktion: „Welches Wort passt?“ – 5–6 kurze Szenen („Du sitzt am Sonntag mit Kaffee
auf dem Balkon und musst nirgendwohin …“), der Nutzer wählt das passende Wort, Feedback
mit Tetka-Fata-Kommentar. Kann das Quiz-Muster nutzen, aber als eigenes Element im
Block „Interaktiv“, das Mini-Quiz am Ende bleibt zusätzlich.

Datei: Code/5_Kultur/kultur-unuebersetzbar.html. Neue Karte auf der Übersicht anlegen.
Wörter gegen vokabeln_flat.json prüfen (Kapitel 65, 66, 123, 115).
```

---

## Session 7 — Ljeto u Bosni: die Sommerfahrt der Diaspora (Diaspora & Humor, Top 5)

**Modell:** Opus · **Denktiefe:** think hard

```
Neuer Kultur-Beitrag für LinguaBosna: „Ljeto u Bosni – 5 Dinge, die jede Diaspora-Familie
kennt“ (Rubrik Diaspora & Humor, Typ Top 5). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md und in
Doku/Prompts/PROMPTS_Kultur_Beitraege.md den Block „Für jede Session gilt“ – die Regeln dort sind
verbindlich.

Inhalt: Selbstironisch und herzlich: der vollgepackte Kofferraum, die Nacht durchfahren,
Stau an der Grenze, Geschenke für die ganze Verwandtschaft, „Švabo“ genannt werden,
„Kad ćeš se udati/oženiti?“ beim ersten Kaffee. Mitlachen, nicht auslachen – weder über
die Diaspora noch über die Daheimgebliebenen. Keine Grenzbehörden, Firmen oder
Politik namentlich.

Interaktion: „Diaspora-Bingo“ – 9 Felder (3×3) mit typischen Sommer-Momenten zum
Antippen; bei einer Reihe erscheint ein Tetka-Fata-Spruch. Auf 320 px ohne Überlauf,
Felder ≥ 44 px, Zustand nur im Speicher der Seite (kein localStorage nötig).

Datei: Code/5_Kultur/kultur-ljeto-u-bosni.html. Neue Karte auf der Übersicht anlegen.
Wörter gegen vokabeln_flat.json prüfen (Kapitel 21, 22, 105).
```

---

## Session 8 — Komšiluk: die Nachbarschaft (Familie & Zusammenleben, Erklärstück)

**Modell:** Opus · **Denktiefe:** think hard

```
Neuer Kultur-Beitrag für LinguaBosna: „Komšiluk – warum Nachbarn in Bosnien fast Familie
sind“ (Rubrik Familie & Zusammenleben, Typ Erklärstück). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md
und in Doku/Prompts/PROMPTS_Kultur_Beitraege.md den Block „Für jede Session gilt“ – die Regeln dort
sind verbindlich.

Inhalt: komšija/komšinica, komšiluk als Wert des Zusammenlebens über Religionsgrenzen
hinweg (sachlich, ohne Verklärung und ohne Kriegsbezug), Bräuche wie den Teller nie leer
zurückgeben, zum Kaffee vorbeikommen, beim Bajram/Božić Essen teilen. Sprichwörter zum
Thema nur, wenn sie in vokabeln_flat.json stehen oder belegt sind.

Interaktion: „Komšiluk-Knigge“ – 4–5 Situationen („Die komšinica bringt dir einen Teller
Baklava …“) mit je 3 Reaktionen; die passende Reaktion löst einen Tetka-Fata-Kommentar
aus, die anderen eine freundliche Erklärung.

Datei: Code/5_Kultur/kultur-komsiluk.html. Neue Karte auf der Übersicht anlegen.
Wörter gegen vokabeln_flat.json prüfen (Kapitel 7, 36, 121).
```

---

## Session 9 — Bajram, Božić, Uskrs (Feste & Bräuche, Erklärstück)

**Modell:** Opus · **Denktiefe:** think harder

```
Neuer Kultur-Beitrag für LinguaBosna: „Bajram, Božić, Uskrs – Feste in Bosnien und
Herzegowina“ (Rubrik Feste & Bräuche, Typ Erklärstück). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md
und in Doku/Prompts/PROMPTS_Kultur_Beitraege.md den Block „Für jede Session gilt“ – die Regeln dort
sind verbindlich.

Inhalt: Die großen Feste der Religionsgemeinschaften gleichwertig und erklärend, nicht
wertend (NO-GO 3): Ramazan- und Kurban-Bajram, katholisches und orthodoxes Weihnachten
(unterschiedliche Daten), Ostern; was man isst, wen man besucht, wie man gratuliert.
Kein Humor über religiöse Praxis – Tetka Fata darf über Essen und Besuche schmunzeln,
nicht über Glauben. Jede Aussage zu Bräuchen vom kultur-pruefer prüfen lassen; im Zweifel
„in vielen Familien“ statt „alle“.

Interaktion: „Glückwunsch-Finder“ – der Nutzer wählt das Fest (und ggf. ob förmlich oder
vertraut) und bekommt die passende Grußformel samt Antwort darauf, z. B. „Sretan
Bajram!“. Alle Formeln vom bosnisch-pruefer prüfen lassen.

Datei: Code/5_Kultur/kultur-feste.html. Neue Karte auf der Übersicht anlegen. Wörter
gegen vokabeln_flat.json prüfen (Kapitel 38, 39, 104).
```

---

## Session 10 — Die bosnische Hochzeit (Feste & Bräuche, Erklärstück)

**Modell:** Opus · **Denktiefe:** think hard

```
Neuer Kultur-Beitrag für LinguaBosna: „Die bosnische Hochzeit – von der Verlobung bis zum
Kolo“ (Rubrik Feste & Bräuche, Typ Erklärstück). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md und in
Doku/Prompts/PROMPTS_Kultur_Beitraege.md den Block „Für jede Session gilt“ – die Regeln dort sind
verbindlich.

Inhalt: Typische Stationen (Antrag/prosidba, Verlobung, svadba, kum/kuma, Geschenke,
Musik und Kolo), Unterschiede zwischen Stadt, Land und Diaspora, und was sich gewandelt
hat. Bräuche verschiedener Volksgruppen benennen, nicht vermischen und nicht werten.
Rollenbilder beschreiben, ohne sie zu verklären (NO-GO 5). An den Stammbaum-Beitrag
anknüpfen (zet, snaha, prijatelj/prija) und dorthin verlinken.

Interaktion: Ablauf-Zeitleiste mit 5–6 antippbaren Stationen; jede öffnet eine kurze
Erklärung mit dem passenden bosnischen Wort.

Datei: Code/5_Kultur/kultur-hochzeit.html. Neue Karte auf der Übersicht anlegen. Wörter
gegen vokabeln_flat.json prüfen (Kapitel 79, 80, 81).
```

---

## Session 11 — Dimije, Fes & Ćilim (Tracht & Handwerk, Erklärstück)

**Modell:** Opus · **Denktiefe:** think harder

```
Neuer Kultur-Beitrag für LinguaBosna: „Dimije, Fes & Ćilim – Tracht und Handwerk“
(Rubrik Tracht & Handwerk, Typ Erklärstück). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md und in
Doku/Prompts/PROMPTS_Kultur_Beitraege.md den Block „Für jede Session gilt“ – die Regeln dort sind
verbindlich.

Inhalt: Traditionelle Kleidungsstücke (dimije, fes, jelek, …) und Handwerk (ćilim-Weberei,
Kupferschmiede/kazandžije, Filigran), wo man sie heute noch sieht (Feste, Folklore,
Hochzeiten). Trachten unterscheiden sich nach Region und Volksgruppe – benennen statt
verallgemeinern. Details vom kultur-pruefer gegenprüfen lassen.

Interaktion: Eine eigene, schlichte SVG-Illustration einer Tracht (keine KI-Abbildung
realer Trachten-Details, siehe Bildregeln), deren Teile man antippen kann; jedes Teil
zeigt Name und Erklärung. Alternative, falls die Illustration zu aufwendig wird: Karten
zum Umdrehen. Antippbare Flächen ≥ 44 px, auch per Tastatur erreichbar.

Datei: Code/5_Kultur/kultur-tracht-handwerk.html. Neue Karte auf der Übersicht anlegen.
Wörter gegen vokabeln_flat.json prüfen (Kapitel 17, 123, 128).
```

---

## Session 12 — Mythen-Check: Die Pyramiden von Visoko (Geschichte & Schrift)

**Modell:** Opus · **Denktiefe:** think harder

```
Neuer Kultur-Beitrag für LinguaBosna: „Mythen-Check: Die Pyramiden von Visoko“ (Rubrik
Geschichte & Schrift, Typ Mythen-Check). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md und in
Doku/Prompts/PROMPTS_Kultur_Beitraege.md den Block „Für jede Session gilt“ – die Regeln dort sind
verbindlich.

Inhalt: Was behauptet wird, was Geologen und Archäologen dazu sagen (nur mit seriösen
Quellen, vom kultur-pruefer prüfen lassen) und warum das Thema trotzdem Besucher nach
Visoko bringt. Ton: neugierig und freundlich, ohne Menschen lächerlich zu machen, die
daran glauben. Keine Personen oder Firmen namentlich angreifen. Am Ende kurz echte
Schätze der Region (z. B. die mittelalterliche Geschichte von Visoko) als Ausblick.

Interaktion: „Mythos oder Fakt?“ – 5–6 Behauptungen, der Nutzer tippt „Mythos“ oder
„Fakt“, danach eine Erklärung mit Quelle. Funktioniert auch für weitere Mythen-Checks
wieder (Logik so schreiben, dass sie aus einer Liste im HTML liest, wie beim Stammbaum).

Datei: Code/5_Kultur/kultur-mythos-visoko.html. Neue Karte auf der Übersicht anlegen.
Kein KI-Bild der Hügel (realer Ort).
```

---

## Session 13 — Mujo & Haso (Diaspora & Humor, Top 5)

**Modell:** Opus · **Denktiefe:** think harder

```
Neuer Kultur-Beitrag für LinguaBosna: „Mujo & Haso – Bosniens berühmteste Witzfiguren“
(Rubrik Diaspora & Humor, Typ Top 5). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md und in
Doku/Prompts/PROMPTS_Kultur_Beitraege.md den Block „Für jede Session gilt“ – die Regeln dort sind
verbindlich.

Inhalt: Wer Mujo, Haso und Fata sind, warum die Witze vom Selbstspott leben, und 4–5
ausgewählte, harmlose Witze (eigene Nacherzählung, keine kopierten Texte). Streng nach
NO-GO 5 auswählen: keine Witze über Volksgruppen, Religion, Krieg, Gewalt, Frauen- oder
Minderheitenklischees. Lieber weniger und dafür sichere Witze; der kultur-pruefer soll
jeden einzeln bewerten.

Interaktion: Jeder Witz mit aufdeckbarer Pointe (Button „Pointe zeigen“), die Pointe auf
Bosnisch mit deutscher Übersetzung darunter. Als Sprachbezug: ein bis zwei Wörter je
Witz in die Wörterliste aufnehmen.

Datei: Code/5_Kultur/kultur-mujo-haso.html. Neue Karte auf der Übersicht anlegen. Wörter
gegen vokabeln_flat.json prüfen (Kapitel 65, 66).
```

---

## Session 14 — Sarajevo 1984 & Vučko (Geschichte & Schrift, Erklärstück)

**Modell:** Opus · **Denktiefe:** think harder

```
Neuer Kultur-Beitrag für LinguaBosna: „Sarajevo 1984 – als die Welt zu Besuch kam“
(Rubrik Geschichte & Schrift, Typ Erklärstück). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md und in
Doku/Prompts/PROMPTS_Kultur_Beitraege.md den Block „Für jede Session gilt“ – die Regeln dort sind
verbindlich.

Inhalt: Die Olympischen Winterspiele 1984, das Maskottchen Vučko, was die Spiele für die
Stadt bedeuteten, die Berge Igman, Bjelašnica, Jahorina. Dass viele Sportstätten später
im Krieg zerstört wurden, höchstens in einem sachlichen, kurzen Satz mit erkennbar
ernstem Ton – kein Humor in diesem Zusammenhang (NO-GO 1). Alle Zahlen vom
kultur-pruefer bestätigen lassen. Kein Foto des offiziellen Maskottchens ohne geklärte
Lizenz (Markenrecht) – lieber eine eigene, neutrale Illustration (z. B. Berge/Schnee).

Interaktion: 4–5 Schätzfragen mit Schieberegler („Wie viele Länder nahmen teil?“), nach
dem Schätzen erscheint die richtige Zahl mit kurzer Erklärung. Schieberegler auf dem
Handy gut bedienbar und per Tastatur steuerbar.

Datei: Code/5_Kultur/kultur-sarajevo-1984.html. Neue Karte auf der Übersicht anlegen.
Wörter gegen vokabeln_flat.json prüfen (Kapitel 19, 28, 29).
```

---

## Session 15 — Bist du ein echter Bosanac? (Diaspora & Humor, Quiz)

**Erst angehen, wenn etwa 8 Beiträge online sind.**
**Modell:** Opus · **Denktiefe:** think hard

```
Neuer Kultur-Beitrag für LinguaBosna: „Bist du ein echter Bosanac? Das große Kultur-Quiz“
(Rubrik Diaspora & Humor, Typ Quiz). Lies zuerst Doku/Workflows/WORKFLOW_Kultur.md und in
Doku/Prompts/PROMPTS_Kultur_Beitraege.md den Block „Für jede Session gilt“ – die Regeln dort sind
verbindlich.

Inhalt: Ein großes Quiz mit 10–12 Fragen quer durch alle bisherigen Kultur-Beiträge (lies
dafür alle Dateien in Code/5_Kultur/), jede Frage verlinkt in der Erklärung auf den
passenden Beitrag. Ein kurzer Einleitungstext mit Tetka Fata, sonst wenig Text. Der Titel
spielt mit dem Klischee, das Ergebnis ist immer freundlich (auch bei 0 Punkten).

Interaktion: Das Quiz selbst ist hier das interaktive Element. Prüfe, ob kultur.js dafür
reicht oder ob eine größere Fragenzahl/Ergebnisstufen eine Anpassung brauchen – dann
Werkzeuge/test_kultur_beitrag.py (QUIZ_ANZAHL) und Doku/Workflows/WORKFLOW_Kultur.md mit anpassen und mir die
Änderung begründen. Ergebnisstufen mit Tetka-Fata-Sprüchen („Pravi Bosanac!“).

Datei: Code/5_Kultur/kultur-quiz-bosanac.html. Neue Karte auf der Übersicht anlegen.
```
