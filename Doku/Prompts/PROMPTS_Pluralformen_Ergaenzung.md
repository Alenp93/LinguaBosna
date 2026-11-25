# Prompt-Vorlagen: Pluralformen ergänzen (9 Einzel-Sessions)

> Grundlage: `Doku/Status/STATUS_Pluralformen_Grammatikseiten.md` (Bestandsaufnahme vom
> 05.09.2026). Jede Session unten = ein eigener neuer Chat, ein eigenes Thema –
> gemäß CLAUDE.md „Ein Thema/eine Seite pro Session". Die vier Seiten mit
> vollständigem Plural (Nominativ, Adjektive, Personalpronomen, Vokativ)
> brauchen keine Session.

**Für jede Session gilt zusätzlich (nicht in jedem Prompt wiederholt, aber
Pflicht):**
1. Zuerst `Doku/Workflows/WORKFLOW_Grammatikseiten.md` lesen (feste Regeln: Struktur, Quiz-IDs
   dürfen nicht verändert werden, Pfade, Didaktik-Checkliste).
2. Es ist eine **Ergänzung**, kein Neubau – die bestehende 6-Block-Struktur,
   Quiz-Container und IDs bleiben unangetastet. Nur Tabellen/`mini-note`s/
   Spickzettel werden erweitert.
3. Neue Beispielwörter nach Möglichkeit gegen `vokabeln_flat.json` prüfen
   (Formwahl bei Dubletten wie jučer/juče).
4. Nach der Änderung: `python3 Werkzeuge/test_grammatikseite.py grammatik-[thema].html`
   **und** den `bosnisch-pruefer`-Subagenten aufrufen.
5. Beide Ergebnisse mir zeigen und **explizit bestätigen lassen**, bevor
   committed wird.

---

## Session 1 — Dativ (B1)

**Datei:** `Code/3_Grammatik/Grammatik_B1/grammatik-dativ.html`
**Modell:** Opus · **Denktiefe:** think hard

```
Ergänze auf grammatik-dativ.html (Code/3_Grammatik/Grammatik_B1/) die fehlenden
Pluralformen des Dativs. Aktuell zeigt Gruppe 2 nur den Singular (Maskulin/
Neutrum -u, Feminin auf -a → -i) – der Dativ Plural (-ima bei Maskulin/Neutrum,
-ama bei Feminin auf -a) kommt auf der ganzen Seite nicht vor, nur die
Pronomen (nam, vam, im) sind vorhanden.

Ergänze:
- eine Pluralzeile/-tabelle in Gruppe 2, mit denselben Beispielwörtern, die die
  Seite schon nutzt (brat, doktor, selo, more, žena, sestra, majka)
- einen Hinweis, dass der Dativ Plural identisch mit dem Lokativ Plural ist
  (die Seite betont ja schon "Dativ = Lokativ" im Singular)
- die entsprechende Zeile im Spickzettel (Block 6)

Halte Ton, Struktur und CSS-Klassen (.letter-table-wrap, .mini-note,
.cheatsheet-item) exakt wie im Rest der Seite. Keine Quiz-Änderung, keine
Strukturänderung an den 6 Blöcken.
```

---

## Session 2 — Instrumental (B1)

**Datei:** `Code/3_Grammatik/Grammatik_B1/grammatik-instrumental.html`
**Modell:** Opus · **Denktiefe:** think hard

```
Ergänze auf grammatik-instrumental.html (Code/3_Grammatik/Grammatik_B1/) die
fehlenden Pluralformen des Instrumentals. Aktuell zeigt Gruppe 2 nur den
Singular (-om/-em). Der Substantiv-Plural (-ima bei Maskulin/Neutrum, -ama bei
Feminin) fehlt komplett – einzige Ausnahme ist "među ljudima" in der
Präpositionstabelle (Gruppe 3), das dort unerklärt auftaucht.

Ergänze:
- eine Pluralzeile/-tabelle mit den bereits verwendeten Beispielwörtern (voz,
  prijatelj, olovka, sestra, mlijeko, more)
- eine kurze Erklärung, warum "među ljudima" in Gruppe 3 diese Endung trägt
  (Rückverweis auf die neue Pluralregel)
- die entsprechende Zeile im Spickzettel (Block 6)

Halte Ton, Struktur und CSS-Klassen (.letter-table-wrap, .mini-note,
.cheatsheet-item) exakt wie im Rest der Seite. Keine Quiz-Änderung, keine
Strukturänderung an den 6 Blöcken.
```

---

## Session 3 — Genitiv (B1)

**Datei:** `Code/3_Grammatik/Grammatik_B1/grammatik-genitiv.html`
**Modell:** Opus · **Denktiefe:** ultrathink

```
Ergänze auf grammatik-genitiv.html (Code/3_Grammatik/Grammatik_B1/) den
Genitiv Plural – die größte Lücke unter den 13 geprüften Grammatikseiten.
Aktuell tauchen Pluralformen nur beiläufig in der Mengen-Notiz auf ("pet
knjiga", "mnogo ljudi", "kilogram jabuka"), ohne Regel, ohne
Genus-Aufteilung. Die maskuline Form (grad → gradova, student → studenata)
fehlt komplett. Der Spickzettel erwähnt den Plural gar nicht.

Recherchiere die korrekten Genitiv-Plural-Regeln für Bosnisch (ijekavisch,
Bosnisch-Standard) für alle drei Genera, inklusive:
- Maskulin: -a, bei vielen Wörtern -ova/-eva (grad → gradova, student →
  studenata) – kläre, wonach sich die Wahl richtet
- Feminin auf -a: die Form (oft mit eingeschobenem Vokal bei Konsonantenhäufung,
  z. B. bei sestra, djevojka) korrekt herleiten
- Neutrum: entsprechend
- die Sonderform bei ljudi (bereits im Beispiel "mnogo ljudi" sichtbar) einordnen

Baue daraus eine neue Tabelle/Gruppe analog zum Aufbau der Seite (Gruppe 2 ist
aktuell nur Singular – erweitere sie oder füge eine neue Gruppe hinzu) und
ergänze die Spickzettel-Zeile. Prüfe alle neuen Beispielwörter gegen
vokabeln_flat.json.

Weil hier neuer, fehleranfälliger Sprachinhalt entsteht: besonders sorgfältig
mit dem bosnisch-pruefer-Subagenten gegenprüfen, inklusive der -ova/-eva-
Unterscheidung und möglicher Ausnahmen.
```

---

## Session 4 — Possessivpronomen (B1)

**Datei:** `Code/3_Grammatik/Grammatik_B1/grammatik-possessivpronomen.html`
**Modell:** Sonnet · **Denktiefe:** think

```
Ergänze auf grammatik-possessivpronomen.html (Code/3_Grammatik/Grammatik_B1/)
die fehlenden Genus-Formen im Plural. Die Angleichungstabelle in Gruppe 1 hat
aktuell nur eine einzige Plural-Zeile ("moji – moji roditelji"), das ist nur
der maskuline Plural. Feminin (moje sestre) und Neutrum (moja djeca / moja
sela) fehlen.

Erweitere die Plural-Zeile zu drei Genus-Zeilen, analog zum bereits
vorhandenen Muster auf grammatik-adjektive.html (Gruppe 2 "Im Plural": novi
gradovi / nove kuće / nova sela) – dieselbe Struktur passt hier eins zu eins.

Ergänze außerdem in der svoj-Notiz (Gruppe 3) die fehlenden Pluralformen
(svoji/svoje/svoja neben dem schon vorhandenen svoj/svoja/svoje) und
aktualisiere den Spickzettel entsprechend.

Halte Ton, Struktur und CSS-Klassen (.letter-table-wrap, .mini-note,
.cheatsheet-item) exakt wie im Rest der Seite. Keine Quiz-Änderung, keine
Strukturänderung an den 6 Blöcken.
```

---

## Session 5 — Demonstrativpronomen (B1)

**Datei:** `Code/3_Grammatik/Grammatik_B1/grammatik-demonstrativpronomen.html`
**Modell:** Sonnet · **Denktiefe:** think

```
Ergänze auf grammatik-demonstrativpronomen.html (Code/3_Grammatik/
Grammatik_B1/) dieselbe Lücke wie bei den Possessivpronomen: Die
Angleichungstabelle in Gruppe 2 hat nur eine Plural-Zeile ("ovi – ovi
ljudi"), also nur maskulin. Feminin (ove kuće) und Neutrum (ova djeca) fehlen.

Erweitere zu drei Genus-Zeilen (analog zum bereits vorhandenen Muster auf
grammatik-adjektive.html, Gruppe 2 "Im Plural").

Zusätzlich: In der mini-note von Gruppe 1 steht "taj (ta, to, ti …)" und
"onaj (ona, ono, oni …)" ohne Genus-Kennzeichnung. Das ist bei "onaj → ona"
missverständlich, weil "ona" dort als Feminin Singular gemeint ist, im
Neutrum aber ebenfalls "ona" als Plural-Form vorkommt. Formuliere diese
Aufzählung so um, dass Genus und Numerus eindeutig erkennbar sind (z. B. mit
expliziten Labels wie "f.Sg. / n.Sg. / n.Pl.").

Aktualisiere den Spickzettel entsprechend. Halte Ton, Struktur und
CSS-Klassen exakt wie im Rest der Seite. Keine Quiz-Änderung, keine
Strukturänderung an den 6 Blöcken.
```

---

## Session 6 — Komparation (B1)

**Datei:** `Code/3_Grammatik/Grammatik_B1/grammatik-komparation.html`
**Modell:** Sonnet · **Denktiefe:** think

```
Ergänze auf grammatik-komparation.html (Code/3_Grammatik/Grammatik_B1/) die
fehlenden Pluralformen bei der Angleichung von Komparativ/Superlativ.
Aktuell zeigt die mini-note in Gruppe 1 nur den Singular ("veći grad, veća
kuća, veće dijete") – der Plural (veći gradovi, veće kuće, veća sela) fehlt
überall, obwohl grammatik-adjektive.html (auf die diese Seite aufbaut) den
Adjektiv-Plural bereits vollständig zeigt.

Ergänze die mini-note in Gruppe 1 um die Pluralformen (nach demselben Muster
wie der bereits vorhandene Singular-Satz) und die entsprechende Zeile im
Spickzettel (Block 6, "Angleichung").

Halte Ton, Struktur und CSS-Klassen exakt wie im Rest der Seite. Keine
Quiz-Änderung, keine Strukturänderung an den 6 Blöcken.
```

---

## Session 7 — Akkusativ (A2)

**Datei:** `Code/3_Grammatik/Grammatik_A2/grammatik-akkusativ.html`
**Modell:** Sonnet · **Denktiefe:** Standard (kein Extra-Denkaufwand nötig)

```
Auf grammatik-akkusativ.html (Code/3_Grammatik/Grammatik_A2/) ist der
Akkusativ Plural inhaltlich schon korrekt beschrieben, aber nur als
mini-note versteckt ("Im Plural: … Maskulinum endet auf -e: studenti →
studente, gradovi → gradove") unter einer Tabelle, deren Überschrift
ausdrücklich "(Singular)" sagt.

Baue daraus eine sichtbarere Darstellung: entweder eine eigene kleine
Pluraltabelle (Muster: Gruppe 2 der Seite) oder eine zusätzliche Zeile in der
bestehenden Bildungstabelle, plus einen kurzen Beispielsatz im Plural
(die Seite arbeitet sonst durchgehend mit Beispielsätzen, z. B. "Vidim
studente." / "Vidim gradove."). Ergänze außerdem die Feminina auf Konsonant
im Plural (noći, stvari), die bisher gar nicht erwähnt sind.

Der Inhalt selbst ist bereits sprachlich geprüft und korrekt – hier geht es
um Struktur/Sichtbarkeit, nicht um neue Grammatikregeln. Trotzdem am Ende wie
gewohnt Werkzeuge/test_grammatikseite.py und bosnisch-pruefer laufen lassen, weil neue
Beispielsätze/Wörter (noći, stvari) dazukommen.

Halte Ton, Struktur und CSS-Klassen exakt wie im Rest der Seite. Keine
Quiz-Änderung, keine Strukturänderung an den 6 Blöcken.
```

---

## Session 8 — Lokativ (A2)

**Datei:** `Code/3_Grammatik/Grammatik_A2/grammatik-lokativ.html`
**Modell:** Sonnet · **Denktiefe:** Standard

```
Auf grammatik-lokativ.html (Code/3_Grammatik/Grammatik_A2/) ist der Lokativ
Plural inhaltlich schon korrekt in einer mini-note beschrieben (u
gradovima, u selima, u školama, o ženama), aber ebenfalls nur als Notiz
unter einer als "(Singular)" überschriebenen Tabelle versteckt.

Baue daraus eine sichtbarere Darstellung (eigene Pluraltabelle oder
zusätzliche Zeile in der bestehenden, analog zu Session 7 bei Akkusativ).
Ergänze die bisher fehlenden Feminina auf Konsonant im Plural (u stvarima)
und – falls sinnvoll – ein Plural-Beispiel in der Kontrast-Tabelle
"wo/wohin" (Gruppe 3).

Der Inhalt ist bereits sprachlich geprüft und korrekt – hier geht es um
Struktur/Sichtbarkeit. Trotzdem am Ende Werkzeuge/test_grammatikseite.py und
bosnisch-pruefer laufen lassen, weil ein neues Beispielwort (stvari) dazukommt.

Halte Ton, Struktur und CSS-Klassen exakt wie im Rest der Seite. Keine
Quiz-Änderung, keine Strukturänderung an den 6 Blöcken.
```

---

## Session 9 — Fälle-Übersicht (A1)

**Datei:** `Code/3_Grammatik/Grammatik_A1/grammatik-faelle.html`
**Modell:** Opus · **Denktiefe:** think
**Besonderheit:** Diese Session sollte NICHT direkt mit Umsetzung starten,
sondern zuerst eine didaktische Entscheidung klären.

```
Auf grammatik-faelle.html (Code/3_Grammatik/Grammatik_A1/) fehlt der Plural
komplett – die 7-Fälle-Übersichtstabelle, alle Beispielkarten und der
Spickzettel zeigen ausschließlich žena im Singular.

Das ist möglicherweise gewollt: Die Seite sagt selbst "Auf A1 reicht es,
Fälle zu erkennen. Ab A2 lernst du sie einzeln." (Gruppe 3, Block 3). Eine
vollständige Pluralspalte in der Fälle-Übersicht könnte diesem A1-Ziel
widersprechen und die Seite überladen, die bewusst nur einen ersten Überblick
gibt.

Bevor du etwas änderst: Bewerte kurz, ob und in welchem minimalen Umfang ein
Pluralhinweis trotzdem sinnvoll ist (z. B. nur eine zusätzliche
Beispielspalte "žene (die Frauen)" in der Gruppe-1-Übersichtstabelle, ohne
neue Erklärungen oder Regeln – rein zur Bewusstmachung, dass es Plural gibt).
Lege mir zwei bis drei Optionen mit Vor-/Nachteilen vor (z. B. "keine
Änderung", "eine Beispielspalte ergänzen", "eine kurze mini-note wie bei
Vokativ"), bevor du eine Variante umsetzt.

Falls wir uns für eine Ergänzung entscheiden: Halte Ton, Struktur und
CSS-Klassen exakt wie im Rest der Seite, keine Quiz-Änderung, keine
Strukturänderung an den 6 Blöcken, und lass am Ende wie gewohnt
Werkzeuge/test_grammatikseite.py und bosnisch-pruefer laufen.
```
