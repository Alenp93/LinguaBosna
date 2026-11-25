# Vokabel-Qualitätsprüfung – `Code/2_Vokabeln/vokabeln_flat.json`

Prüfdatum: 26.09.2026 · Geprüft von: Claude Code (Opus 5.5) · **Die JSON wurde nicht verändert.**

## Rahmendaten

- **Einträge gesamt: 3.998** (im Auftrag geschätzt ~4.000) → **40 Batches** à 100 Einträge
- 3.682 Einträge in 130 Kapiteln, 316 Einträge `nur_woerterbuch` (Kapitel-Spalte „WB")
- 155 Aspektpaare (`ap01`–`ap155`, nicht nur `ap01`–`ap27` wie im Auftrag angenommen)
- „Zeile" = Zeile des Feldes `"Bosnisch"` des jeweiligen Eintrags in der JSON
  (direkt anspringbar im Editor)
- Strukturtest vorab: `python Werkzeuge/test_vokabeln.py` → keine harten Fehler, 2 Hinweisblöcke
  (Progression Grundwort/Kompositum, Homonyme) – diese werden unten nur dort aufgegriffen,
  wo sie tatsächlich ein Problem sind.

**Grundhaltung der Prüfung:** Bosnisch teilt den Großteil seines Wortschatzes mit
Kroatisch/Serbisch. Eine Form wird nur dann als FEHLER markiert, wenn sie eindeutig falsch
ist (Tippfehler, ekavisch, falsche Bedeutung, falscher Aspekt/Genus). Unsichere
Varianten-Fragen stehen unter VERDACHT. Aspektpartner, die dieselbe deutsche Bedeutung
tragen, sind **keine** Dopplung.

---

## Batch 1 (Zeilen 2–915, Einträge 1–100)

### FEHLER
| Zeile | Deutsch | Bosnisch (aktuell) | Problem | Vorschlag |
|-------|---------|---------------------|---------|-----------|
| 133 | geht (in Ordnung) | može | `aspekt: svršeni` ist falsch: *može* ist eine Form von *moći*, und das ist imperfektiv (Zeile 247 führt *moći* korrekt als `nesvršeni`). Widerspruch innerhalb derselben Datei. | Wortart `Phrase`, `aspekt` entfernen (es ist eine feste Antwortformel, kein Infinitiv) |
| 143 | geht nicht | ne može | wie Zeile 133 – `svršeni` falsch | Wortart `Phrase`, `aspekt` entfernen |

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 441 | herzlichen Dank | veliko hvala | *hvala* ist grammatisch feminin → normativ *velika hvala*; *veliko hvala* ist umgangssprachlich | In BiH und Serbien im Alltag sehr verbreitet; für A1 wäre *hvala puno* / *puno hvala* die unstrittige Form |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 189, 199 | ich verstehe (nicht) | razumijem / ne razumijem | Konjugierte Form mit `Wortart: Verb` + Aspekt – als Lernformel besser `Phrase` (analog zu *zovem se …*, Zeile 567) |
| 296 | gratulieren | čestitati | `dvovidni` korrekt. Nur zur Info: die Datei benutzt durchgehend `dvovidni` (41×), nicht `dvovidski` – konsistent, kein Handlungsbedarf |
| 732 | subtrahieren | oduzeti | Für A1 (auch Kinder) verständlicher: „abziehen / wegnehmen (minus)" |
| 850 | einige | nekoliko | Wortart `Pronomen` ist diskutabel (Mengenwort/Zahladverb) – für Lernende unerheblich |


## Batch 2 (Zeilen 917–1815, Einträge 101–200)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 1516 / 1606 | Bauch / Bauch (Standard) | stomak / trbuh | Die Klammer „(Standard)" bei *trbuh* suggeriert, *stomak* sei nicht standardsprachlich. *stomak* ist im Bosnischen völlig standardsprachlich (primär „Magen", alltagssprachlich auch „Bauch"). Zwei Karten mit identischer Bedeutung im selben Kapitel verwirren im Trainer. | Registerfrage – Vorschlag: *stomak* = „Bauch / Magen (Alltag)", *trbuh* = „Bauch (anatomisch)" |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 1165 | letzter (ugs.; Standard: posljednji) | zadnji | *zadnji* ist im Bosnischen nicht nur ugs., sondern ebenfalls standardsprachlich (neutral). Klammer eher „(neutral/Alltag)" |
| 1066–1147 | erster … zehnter | prvi … deseti | Wortart `Zahl` für Ordinalzahlen ok; formal wären es Adjektive – nur relevant, falls je nach Wortart gefiltert wird |
| 1399 | Augen | oči | Genus `f, Pl.` korrekt – gut, dass das extra ausgewiesen ist |


## Batch 3 (Zeilen 1817–2768, Einträge 201–300)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 1947 | Cousin | bratić | *bratić* ist regional mehrdeutig: im Kroatischen „Cousin", in Teilen Serbiens/BiH aber „Neffe (Sohn des Bruders)". Für die Diaspora ist *rođak* (Zeile 1929) die unmissverständliche Form; zudem gibt es ab Kap. 112 die präziseren *amidžić/daidžić/tetić*. | In Bosnien ist *bratić* = Cousin durchaus gebräuchlich; Wörterbücher schwanken |
| 2428 | hören | čuti | `svršeni` – viele BKS-Grammatiken führen *čuti* (wie *vidjeti*, Zeile 2418, hier `dvovidni`) als zweiaspektig. Innerhalb der Datei inkonsistent zu *vidjeti*. | Aspektzuordnung von *čuti* ist in den Grammatiken nicht einheitlich |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 1893 | nahestehend | blizak | Für A1/Kinder schwer; „nah / eng (befreundet)" wäre verständlicher |
| 2073 | Opa (bosn.; Standard: djed) | dedo | *dedo* ist die in BiH übliche Koseform – Klammer korrekt; ggf. ergänzen „(bosn. Alltag)", damit Lernende es nicht für ekavisch halten |
| 2522 | sich handeln um | raditi se | Unpersönliche Konstruktion (*radi se o…*) ist für A1 eher anspruchsvoll → A2 erwägen |


## Batch 4 (Zeilen 2770–3687, Einträge 301–400)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 3469 | Minze (neutrale Standardform) | metvica | *metvica* ist die kroatische Standardform; im Bosnischen ist *nana* (Zeile 3451) die übliche und standardsprachliche Form. Die Klammer „neutrale Standardform" ist aus bosnischer Sicht irreführend. | *metvica* ist in BiH verständlich und nicht falsch – Frage der Registerbeschriftung, z. B. „(kroat. Standard)" |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 2964 | Ćevapi | ćevapi | Genus `(m)` ohne `Pl.` – die Datei kennzeichnet Pluralwörter sonst als `(m, Pl.)` (z. B. *roditelji*, Zeile 1633). Einheitlich `Substantiv (m, Pl.)` |
| 3451–3469 | Minze | nana / menta / metvica | Drei A1-Karten für „Minze" in einem Kapitel ist viel; *metvica* und *menta* könnten in `nur_woerterbuch` wandern |
| 3388, 3406 | Karotte / Bohnen (regional) | šargarepa / pasulj | Registerklammern vorhanden – gut. Präziser wäre „(v. a. serb.; in BiH ugs.)" statt „regional" |
| 2838, 2856, 2910 | Brot / Kaffee / Salz | hljeb / kahva / so | Positiv: genuin bosnische Formen konsequent gewählt |


## Batch 5 (Zeilen 3689–4589, Einträge 401–500)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 4497 / 693 | Tisch / hundert | sto (stol) / sto | Homonym *sto* = Tisch und *sto* = hundert. Beim Tisch ist *(stol)* ergänzt, bei „hundert" fehlt ein Hinweis. Für die Rückrichtung (Bosnisch → Deutsch) z. B. „hundert (nicht: sto = Tisch)" – analog zur Lösung bei *kada* |
| 4200 | vormittags | prije podne | Wortart `Adverb` bei zwei Wörtern; alternativ die zusammengeschriebene Form *prijepodne* (auch als Substantiv „Vormittag" gebräuchlich) |
| 3831–4011 | Monatsnamen | januar … decembar | Positiv: bosnische Standardformen (*juni, juli, septembar*) statt serbischer Kurzformen (*jun, jul*) |


## Batch 6 (Zeilen 4591–5512, Einträge 501–600)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 5319 | Donner | grmljavina | *grmljavina* ist eher „Donnern / Gewitter"; der einzelne Donner(schlag) ist *grom*. Vorschlag: „Donner, Gewitter" |
| 5337 | Eis | led | Mehrdeutig für Kinder (Speiseeis = *sladoled*). Vorschlag: „Eis (gefroren)" |
| 5437 | scheinen (Sonne) | sijati | Homonym zu *sijati* = säen – die Klammer „(Sonne)" ist gut, nichts zu tun |
| 4626 | ausziehen (Wohnung) | iseliti se | Deutsch „ausziehen" ist doppeldeutig und kollidiert mit *skinuti* = ausziehen (Kleidung), Zeile 4775. Vorschlag: „ausziehen (aus der Wohnung)" bzw. „ausziehen (Kleidung)" |


## Batch 7 (Zeilen 5514–6442, Einträge 601–700)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 5971 | erkunden | istraživati | Für A1 hoch gegriffen (primär „erforschen, untersuchen") → A2/B1 erwägen |
| 5861 | Fahrkarte | karta | *karta* ist mehrdeutig (Fahrkarte, Eintrittskarte, Landkarte, Spielkarte). Für A1 ok, evtl. „Fahrkarte / Karte" |
| 6347 | aussteigen (aus Bus/Zug) / hinuntergehen | sići | Die Aufteilung *sići* = Bus/Zug vs. *izaći* = Auto (Zeile 6369) ist feiner als der tatsächliche Sprachgebrauch – in BiH sagt man auch *izaći iz autobusa*. Nicht falsch, aber als strikte Regel irreführend |
| 6299 | Zebrastreifen | pješački prijelaz | Positiv: ijekavisch *prijelaz* (nicht *prelaz*) |


## Batch 8 (Zeilen 6444–7381, Einträge 701–800)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 6501 | aufräumen | spremiti | Ohne `par_id`; es gibt zusätzlich *pospremiti/pospremati* (Zeile 29914, 35924) mit identischer Bedeutung. Außerdem steht *spremati* (Zeile 3069) als „zubereiten" – *spremiti* und *spremati* sind aber Aspektpartner (vorbereiten/aufräumen/zubereiten). Die Bedeutungstrennung ist für Lernende verwirrend; ggf. Deutsch bei *spremiti* „aufräumen; vorbereiten" |
| 6865 | erbauen / fertig bauen | izgraditi | Im Kapitel „In der Stadt & Wegbeschreibung" thematisch etwas fremd – eher zu Hausbau/Alltag |
| 6894 | geradeaus | pravo | Korrekt (auch *ravno*); ggf. „geradeaus (ugs. auch: ravno)" |


## Batch 9 (Zeilen 7383–8305, Einträge 801–900)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 7908 | sich anstellen lassen | zaposliti se | Deutsch ungewohnt formuliert; verständlicher: „eine Stelle finden / angestellt werden" |
| 7528 | Videospiel | igrica | Korrekt im heutigen Gebrauch; wörtlich auch „kleines Spiel". Ggf. „Videospiel, Handyspiel" |
| 8078 | Krankenschwester | medicinska sestra | Korrekt; im heutigen Deutsch zusätzlich „Pflegekraft" üblich – optional |


## Batch 10 (Zeilen 8307–9240, Einträge 901–1000)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 8401 | durchfallen | pasti | Grundbedeutung „fallen" fehlt; Lernende kennen *pasti* sonst nur in dieser Sonderbedeutung. Vorschlag: „fallen; (Prüfung) durchfallen" |
| 8771 | Trauer | tuga | *tuga* ist eher „Traurigkeit, Kummer"; „Trauer" (um Verstorbene) ist *žalost* (Zeile 32812). Vorschlag: „Traurigkeit, Kummer" |
| 8523 | Fieber | groznica | Korrekt, aber im BiH-Alltag sagt man für Fieber meist *temperatura* (*imam temperaturu*). Ggf. im Deutsch-Feld ergänzen |
| 8861 | verängstigt | uplašen | Für A2 einfacher: „erschrocken, ängstlich" |


## Batch 11 (Zeilen 9242–10174, Einträge 1001–1100)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 9247 | rufen / anrufen | zvati (`ap80`) | Aspektpaar *zvati* ↔ *pozvati* stimmt nur für „rufen/einladen". Für „anrufen" ist der perfektive Partner *nazvati* (Zeile 8607, dort ohne `par_id`). Da `lernen-aspektpaare.html` die Bedeutung des nesvršeni zeigt, lernt man „pozvati = anrufen". | *zvati/pozvati* ist als Paar legitim – nur das Deutsch-Feld ist zu breit. Vorschlag: *zvati* = „rufen" (dann passt *pozvati*) oder Paar auf *nazvati* umhängen |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 9350 | herunterladen | preuzeti | Grundbedeutung „übernehmen" fehlt – Vorschlag: „herunterladen; übernehmen" |
| 9602 | bewahren | čuvati | Häufigste Alltagsbedeutung ist „aufpassen auf, hüten" (*čuvati djecu*) – ergänzen |
| 9928, 9964 | Hurmašice / Palatschinken | hurmašice / palačinke | Pluralwörter mit Genus `(f)` statt `(f, Pl.)` – vgl. Zeile 4674 *pantalone* |
| 10000 | Suppe (regional/kroat.; in BiH meist: supa) | juha | *juha* ist auch im Bosnischen standardsprachlich (Rječnik bosanskog jezika). „regional/kroat." ist etwas zu streng |
| 9478 | Geschichte | historija | Positiv: bosnische Standardform (nicht *povijest*/*istorija*) |


## Batch 12 (Zeilen 10176–11091, Einträge 1101–1200)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 10725 | Projekt | projekt | Im bosnischen Standard (Halilović, Pravopis bosanskoga jezika) ist *projekat* die übliche Form; *projekt* ist v. a. kroatisch | Beide Formen sind in BiH verständlich und belegt – Registerfrage |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 10614 | Lebenslauf | biografija | Korrekt; im Bewerbungskontext in BiH ebenso gängig: *CV* – optional ergänzen |
| 10587 | Krankschreibung | bolovanje | Treffender: „Krankenstand, Krankschreibung" (*biti na bolovanju*) |
| 10235, 10298 | Jude / Christ | Jevrej / kršćanin | Positiv: bosnische Standardformen (weder *Židov* noch *hrišćanin*) |
| 11006 | Hausaufgabe | zadaća | Positiv: genuin bosnische Form |


## Batch 13 (Zeilen 11093–12015, Einträge 1201–1300)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 11558 | Browser / Suchmaschine | pretraživač | *pretraživač* ist primär „Suchmaschine"; der Browser heißt meist *preglednik* oder schlicht *browser*. Vorschlag: „Suchmaschine" |
| 11888 | Impfstoff | vakcina | Im BiH-Alltag steht *vakcina* auch für „Impfung" (*primiti vakcinu*) – ergänzen |
| 12003 | genesen / gesund werden (gebräuchlicher als izliječiti se) | ozdraviti | Die Klammer ist ein Metakommentar zum Bosnischen im Deutsch-Feld – funktioniert, erscheint aber auch in der Abfrage Deutsch → Bosnisch. Ggf. kürzen |
| 11670, 11733 | Blutdruck / Schnupfen | krvni pritisak / kijavica | Positiv: bosnische Formen (nicht *tlak*, *hunjavica*) |


## Batch 14 (Zeilen 12017–12947, Einträge 1301–1400)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 12094 | Neugier | znatiželja | Eher kroatisch geprägt; im Bosnischen ist *radoznalost* üblicher. Zudem inkonsistent: das Adjektiv „neugierig" steht in *demselben* Kapitel als *radoznao* (Zeile 12184), nicht *znatiželjan* | *znatiželja* ist in BiH verständlich und nicht falsch |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 12148 | empfindsam | osjetljiv | Häufigere Bedeutung: „empfindlich, sensibel" – „empfindsam" ist gehoben/altmodisch |
| 12854 | der Ansicht sein | smatrati | Ergänzen: „halten für, meinen" (*smatram da…*) |
| 12944 | schlussfolgern | zaključiti | Ergänzen: „abschließen; folgern" – Grundbedeutung „abschließen" (auch *zaključati* = abschließen/Schloss) ist verwechslungsanfällig |


## Batch 15 (Zeilen 12949–13857, Einträge 1401–1500)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 12964 / 12973 | weil | jer / zato što | Gleiche deutsche Bedeutung, beide im selben Kapitel; im Trainer (Deutsch → Bosnisch) sind beide Antworten richtig, aber nur eine wird akzeptiert. Ggf. „weil (Nebensatz, neutral)" vs. „weil (betont: deswegen, weil)" |
| 13009 / 13036 | deshalb | zbog toga / zato | wie oben – gleiche Bedeutung ohne Unterscheidungsmerkmal im selben Kapitel |
| 13045–13063 | obwohl | iako / mada / premda | drei Karten „obwohl" im selben Kapitel; Registerhinweis würde helfen (*iako* neutral, *mada* ugs./bosn., *premda* gehoben) |
| 13099 / 13108 | außerdem | osim toga / pored toga | wie oben |
| 13442 | ausstellen | izdati | Mehrdeutig (auch „verraten", „herausgeben"); Vorschlag: „ausstellen (Dokument)" |
| 13854 | verklagen | tužiti | Ugs. auch „petzen" (*tužiti nekoga učitelju*) – für Kinder/Jugendliche nützlich zu ergänzen |
| 13515, 13692, 13737 | Gemeinde / Richter / Schuld | općina / sudija / krivica | Positiv: bosnische Standardformen |


## Batch 16 (Zeilen 13859–14776, Einträge 1501–1600)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 14332 | Lust / Genuss (orient.) | ćeif | Die im Bosnischen normierte Schreibung ist *ćejf* (Rječnik bosanskog jezika, Pravopis). *ćeif* ist eine seltenere Nebenform | Schreibung von Turzismen schwankt in der Praxis |
| 14107 | Garten (ugs.; Standard: vrt) | bašča | *bašča* ist im Bosnischen nicht bloß ugs., sondern standardsprachlich (die bosnische Entsprechung zu serb. *bašta*). Zusätzlich steht *bašta* = „Garten" in Zeile 14882 (Kap. 59) – dort wäre eher *bašča* konsequent | Registerbewertung; *vrt* ist ebenfalls Standard |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 14125 | islam. Beerdigung (Standard: sahrana) | dženaza | Präziser: „islam. Totengebet / Beerdigung" – *dženaza* bezeichnet primär das Totengebet (*dženaza-namaz*) |
| 14233 | Leiter (ugs.; Standard: ljestve) | merdevine | Korrekt als Turzismus; kein ekavisches Wort (türk. *merdiven*) – nur zur Info, falls ein Prüfskript nach *-e-* statt *-ije-* sucht |
| 13927–14395 | Kap. 56/57 | Turzismen & Germanismen | Positiv: Registerklammern durchgehend vorhanden und didaktisch sehr wertvoll für die Diaspora |


## Batch 17 (Zeilen 14778–15696, Einträge 1601–1700)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 14882 | Garten | bašta | *bašta* ist die serbische Form; die bosnische Entsprechung ist *bašča* (steht bereits in Zeile 14107). Ohne Registerklammer lernt man hier die serbische Variante als neutral. | In BiH hört man beide; Vorschlag: *bašča* oder *vrt*, bzw. Klammer „(v. a. serb.; bosn.: bašča)" |
| 15497 | Kinderzimmer | dječija soba | Projektinterne Inkonsistenz: hier *dječija*, in Kap. 114 dagegen *dječja soba* (Zeile 30160), *dječja kolica* (30088), *dječji krevetić* (30151); *dječiji dodatak* (20202). Laut CLAUDE.md soll eine Form projektweit einheitlich sein | Beide Formen sind bosnisch korrekt (*dječiji* gilt sogar als typischer bosnisch) – nur Vereinheitlichung nötig, Alen entscheidet die Richtung |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 15138 | Bürste / (Maler-)Pinsel | četka | „Pinsel" ist im Bosnischen eher *kist* / *četkica*; *četka* = Bürste, Malerbürste – ok für die Baustelle |
| 15048 | Bohrer (ugs.; Standard: svrdlo) | burgija | *burgija* ist ein Turzismus und im BiH-Handwerk die Normalform – „ugs." ist streng, eher „(Handwerkersprache)" |
| 15003 / 14994 | Nagel | čavao / ekser | *čavao* ohne Klammer, obwohl in BiH *ekser* dominiert – ggf. „Nagel (v. a. kroat.)" |


## Batch 18 (Zeilen 15698–16614, Einträge 1701–1800)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 16104 | Menschenrechte | ljudska prava | Wortart `Phrase` – andere Mehrwort-Substantive (*bijeli luk*, *radno mjesto*) stehen als `Substantiv (Genus)`. Konsistent wäre `Substantiv (n, Pl.)` |
| 16140 | Flüchtling | izbjeglica | Genus `(f)` ist formal richtig (a-Deklination), bezeichnet aber beide Geschlechter und wird mit maskulinen Attributen gebraucht (*jedan izbjeglica*). Für Lernende ggf. „(f/m)" |
| 16296 | sich konfrontieren | suočiti se | Deutsch hölzern; üblicher: „sich stellen, konfrontiert werden mit" |
| 15721 | Miete (ugs.; Standard: stanarina) | kirija | *kirija* ist im Bosnischen kaum nur ugs., sondern die normale Alltagsform – Klammer ggf. „(Alltag)" |


## Batch 19 (Zeilen 16616–17527, Einträge 1801–1900)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 17411 | voreingenommen | pristran | *pristran* ist die kroatische Form; im selben Kapitel steht das Substantiv in bosnischer Form *pristrasnost* (Zeile 17330). Bosnisch konsequent: *pristrasan* | *pristran* ist in BiH verständlich; Inkonsistenz ist aber eindeutig |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 17357 | Sendung | emisija (TV) | Die Klammer steht im **Bosnisch**-Feld. In der Abfrage Deutsch → Bosnisch müsste man „(TV)" mittippen bzw. es wird als Teil der Antwort angezeigt. Besser ins Deutsch-Feld: „Sendung (TV)" |
| 17013 | Schulden | dug | *dug* = „Schuld (finanziell)", Plural *dugovi* = „Schulden". Deutsch ggf. „Schuld(en)" |
| 16896, 17312 | Finanzen / Einfluss | finansije / uticaj | Positiv: bosnische Formen (nicht *financije*, *utjecaj*) |


## Batch 20 (Zeilen 17529–18446, Einträge 1901–2000)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 17700 | freisprechen | osloboditi (`ap82`) | Grundbedeutung „befreien" fehlt. Weil `lernen-aspektpaare.html` die Bedeutung übernimmt, lernt man das Paar nur als „freisprechen". Vorschlag: „befreien; (vor Gericht) freisprechen" |
| 17996 | erfinden | izmisliti | Häufig auch „sich ausdenken (Ausrede, Geschichte)" – ergänzenswert |
| 17561–17615 | Straftat, Haftstrafe … | kazneno djelo, kazna zatvora … | Wortart `Phrase` bei Mehrwort-Substantiven; anderswo `Substantiv (Genus)` (s. Batch 18). Einheitliche Regel festlegen |
| 17480, 17489, 17895 | Staatsanwalt / Verteidigung / Zelle | tužilac / odbrana / ćelija | Positiv: bosnische Formen (nicht *tužitelj*, *obrana*, *stanica*) |


## Batch 21 (Zeilen 18448–19368, Einträge 2001–2100)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 18699 | angesichts dessen, dass | s obzirom da | Normative Grammatiken (auch bosnische) werten *s obzirom da* als umgangssprachliche Verkürzung; korrekt: *s obzirom na to da*. Gerade im Kapitel „Formeller Sprachgebrauch" problematisch. Kap. 52 (Zeile 13000) hat bereits die korrekte Form *s obzirom na to* | Die Kurzform ist in Medien und Verwaltung extrem verbreitet und wird teils toleriert |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 18516 | sich sorgen um | voditi brigu | *voditi brigu o* = „sich kümmern um, achten auf" (aktiv), nicht „sich Sorgen machen". Vorschlag: „sich kümmern um" |
| 18780 | erwähnt | spomenuti | Formgleich mit dem Verb *spomenuti* = „erwähnen" (svršeni). Als Adjektiv ok, aber im Trainer irreführend – ggf. „erwähnt (Partizip: der erwähnte …)" |
| 18561 | durchhalten / sich halten | držati se | Wortart `Phrase` bei einem reflexiven Verb – sonst sind reflexive Verben `Verb` (z. B. *smijati se*) |
| 19203 | dämmen / isolieren | izolirati | Im Bosnischen ebenso *izolovati* (vgl. *organizovati*, *informisati* im Bestand). Nicht falsch; die Datei wählt sonst meist *-ovati/-isati* |


## Batch 22 (Zeilen 19370–20276, Einträge 2101–2200)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 19685 / 10725 | Hauptprojekt / Projekt | glavni projekat / projekt | Projektinterne Inkonsistenz: hier *projekat*, in Kap. 41 *projekt*. Ergänzt den VERDACHT aus Batch 12 – für Bosnisch spricht *projekat* | Beide Formen belegt; Vereinheitlichung ist Alens Entscheidung |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 19442 / 19451 | Schimmel | plijesan / buđ | Gut unterschieden. *buđ* ist die typisch bosnische Alltagsform – ggf. als „(in BiH üblich)" markieren |
| 19541 | Eigentumsblatt (kroat./ugs. Variante zu ZK izvadak) | vlasnički list | Sehr gut erklärt – kein Handlungsbedarf |
| 19375, 19649, 20274 | FBiH/RS-Klammern | energetski certifikat u. a. | Positiv: Entitätsunterschiede sind ausgewiesen – für die Diaspora sehr hilfreich |


## Batch 23 (Zeilen 20278–21183, Einträge 2201–2300)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 20373 | Gesundheitsbuch (FBiH; muss beglaubigt werden) | zdravstvena knjižica | „beglaubigt" trifft es nicht ganz – die Knjižica wird periodisch *ovjerena* (= als gültig abgestempelt/verlängert). Vorschlag: „(FBiH; muss regelmäßig verlängert/abgestempelt werden)" |
| 20958 / 18188 | Standpunkt | stajalište (C1) / stanovište (B2) | Gleiche Bedeutung auf zwei Niveaus. *stajalište* ist eher kroatisch geprägt und bedeutet in BiH auch „Haltestelle". Ggf. Registerhinweis „(eher kroat.)" |
| 20724, 20922 | Verständnis / Faktor | shvatanje / činilac | Positiv: bosnische Formen (nicht *shvaćanje*, *čimbenik*) |


## Batch 24 (Zeilen 21185–22106, Einträge 2301–2400)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 21347 | Zwangsvollstreckung | ovrha | *ovrha* ist ein kroatischer Rechtsbegriff (*Ovršni zakon*). In BiH (FBiH und RS) heißt das Verfahren *izvršenje* / *izvršni postupak* (vgl. Zeile 21338 *izvršenje* im selben Kapitel). Im Kapitel „Fachsprache: Recht & Verwaltung" würde man so den kroatischen Terminus lernen | In der Herzegowina ist *ovrha* umgangssprachlich bekannt – daher kein eindeutiger FEHLER. Vorschlag: Klammer „(kroat.; in BiH: izvršenje)" |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 21401–21464 | Rechtsmittel, … | pravni lijek … | Mehrwort-Substantive als `Phrase` (s. Batch 18/20) |
| 21785 | Nebenwirkung | nuspojava | Korrekt und in BiH-Beipackzetteln üblich; alternativ *sporedno djelovanje* |
| 21473, 21659, 21895 | erstinstanzlich / Chirurg / Bilanz | prvostepeni / hirurg / bilans | Positiv: bosnische Formen (nicht *prvostupanjski*, *kirurg*, *bilanca*) |


## Batch 25 (Zeilen 22108–23026, Einträge 2401–2500)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 22133 | Öl ins Feuer gießen | bacati drva na vatru | Korrekt; geläufiger (und näher am Deutschen) ist *dolijevati ulje na vatru* – ggf. als zweite Variante |
| 22241 | das Fass zum Überlaufen bringen | preliti čašu | Die Wendung lebt fast nur als *kap koja je prelila čašu* („der Tropfen, der das Fass zum Überlaufen brachte") – als Infinitiv selten |
| 22473 | sich begeben | poći | Grundbedeutung „losgehen, aufbrechen" – für C1 „gehoben" ok, aber *poći* ist A2-Alltagswort. Vorschlag: „losgehen; sich begeben (geh.)" |
| 22691 | erst / kaum | tek | Homonym zu *tek* in *dobar tek* (Appetit) – der Strukturtest meldet deshalb eine Progressions-Inversion (A1 *dobar tek* → C1 *tek*). Das ist ein Fehlalarm (andere Bedeutung), kein Handlungsbedarf |
| 22494 | mitteilen | saopćiti | Positiv: bosnische Form (weder *priopćiti* noch *saopštiti*) |


## Batch 26 (Zeilen 23028–23936, Einträge 2501–2600)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 23600 | Beurteile ein Buch nicht nach dem Einband | Ne sudi knjigu po koricama | (1) Rektion: *suditi* verlangt *o* + Lokativ → *Ne sudi o knjizi po koricama*. (2) Kein überliefertes bosnisches Sprichwort, sondern Lehnübersetzung aus dem Englischen – im Kapitel „Sprichwörter" (C2) irreführend | Die Lehnform ist im Netz verbreitet; ob sie als Sprichwort gelten soll, ist Alens Entscheidung |
| 23618 | Steter Tropfen höhlt den Stein | Kap po kap – jezero | Diese Form konnte ich als festes Sprichwort nicht sicher verifizieren. Belegt sind v. a. *Zrno po zrno – pogača, kamen po kamen – palača* bzw. *Kap po kap, i kamen se izdubi* | Regionale Varianten möglich – bitte gegenprüfen |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 23429, 23456, 23681 | Lieber den Spatz in der Hand … | (Sprichwörter) | Deutsch mit „…" abgeschnitten – im Trainer ok, im Wörterbuch wirkt es unvollständig. Ggf. ausschreiben („… als die Taube auf dem Dach") |
| 23681 | Was du heute kannst besorgen … | Što možeš danas, ne ostavljaj za sutra | Im Bosnischen ebenso üblich: *Šta možeš danas…* – beides korrekt |
| 23780 | Wahn / Illusion | tlapnja | Stark kroatisch-literarisch; für C2 „Literatursprache" vertretbar, ggf. „(literar., eher kroat.)" |


## Batch 27 (Zeilen 23938–24844, Einträge 2601–2700)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 24280 | Verliebter / Liebeswerben | ašik | *ašik* ist die Person (Verliebter, Liebender). „Liebeswerben" ist *ašikovanje* und steht bereits in der nächsten Zeile (24289) – die zweite Bedeutung ist hier falsch zugeordnet | Nur der zweite Teil ist betroffen; Vorschlag: „Verliebter, Liebhaber" |
| 24833 | immerdar (archaisch) | vazda | *vazda* ist im heutigen Bosnisch ein lebendiges Alltagswort („immer, ständig" – *vazda kasniš*), keineswegs archaisch. Die Einordnung „archaisch" in Kap. 95 ist irreführend | Im Schriftstandard gilt *vazda* als stilistisch markiert – deshalb nur VERDACHT. Vorschlag: „immer, ständig (ugs./bosn.)" und ggf. nach Kap. 96 |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 24451 | Überlieferung | predaja | Korrekt (*usmena predaja*), aber Hauptbedeutung ist „Übergabe, Kapitulation". Vorschlag: „Überlieferung (usmena predaja); Übergabe" |
| 23983–24244 | Kap. 92 Orientalizmi | merhamet, sevap, hator … | Positiv: fachlich saubere Auswahl und Erklärungen |


## Batch 28 (Zeilen 24846–25757, Einträge 2701–2800)

### FEHLER
| Zeile | Deutsch | Bosnisch (aktuell) | Problem | Vorschlag |
|-------|---------|---------------------|---------|-----------|
| 25661 | halten / festhalten | držati | Verb **ohne `aspekt`-Feld** – einer von nur zwei Verbeinträgen in der ganzen Datei ohne Aspekt | `"aspekt": "nesvršeni"` ergänzen |

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 24979 | Tapferkeit | hrabrost | Auf C2 zu hoch: das Adjektiv *hrabar* steht auf A2 (Zeile 8987). Weder archaisch noch feierlich – eher B1 in ein passendes Kapitel |
| 24970 | Ruhm | slava | Auf C2 hoch gegriffen; *slava* ist B1/B2-Wortschatz. (Der Strukturtest meldet *krsna slava* A2 → *slava* C2; laut CLAUDE.md legitime Ausnahme wegen anderer Bedeutung) |
| 25306 | Kalk | kreč | Progression: *kreč* steht auf C2, das abgeleitete *krečiti* (Zeile 19031) auf B2 und erklärt sich dort sogar „(mit kreč)". Grundwort über dem Ableitungswort |
| 25594 | Tierheim | sklonište za životinje | Korrekt; in BiH ist *azil za životinje / azil za pse* mindestens ebenso gebräuchlich – ggf. ergänzen |
| 25123 | sich aufregen (ugs.; Standard: brinuti se) | sikirati se | Bedeutung eher „sich Sorgen machen, sich grämen"; „sich aufregen" trifft es nur teilweise |


## Batch 29 (Zeilen 25759–26682, Einträge 2801–2900)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 26465 | Ratte | štakor | *štakor* ist die kroatische Standardform; im BiH-Alltag ist *pacov* deutlich üblicher. Hier ist es umgekehrt gewichtet: *štakor* ist Kapitelkarte (A2), *pacov* nur Wörterbucheintrag (B1, Zeile 34985) | Beide stehen in bosnischen Wörterbüchern – Gewichtungsfrage. Vorschlag: *pacov* als Kapitelkarte, *štakor* mit „(eher kroat.)" ins Wörterbuch |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 26045 | Taube | golub | Steht im Kapitel „Laute von Haus- & Hoftieren" ohne Lautbezug – thematisch eher Kap. 104 (Vögel) |
| 25791–25991 | Tierlaute | lajati … kokodakati / Pas laje. … | Geprüft: alle Präsensformen korrekt gebildet (*muče, rže, njače, mekeće, grokće, kukuriče, kokodače*) |
| 26519, 26546 | Fliege / Floh | muha / buha | Positiv: bosnisch-kroatische Formen statt serb. *muva/buva* |


## Batch 30 (Zeilen 26684–27603, Einträge 2901–3000)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 26933 | Die Grille zirpt. | Zrikavac zriče. | Korrekt; geläufiger ist *cvrčak* (*Cvrčak cvrči.*). *zrikavac* ist eher Feldgrille/Heimchen – optional ergänzen |
| 27161 | Kreuzotter (auch: Scharnier) | šarka | Gute Homonym-Kennzeichnung |
| 26752–26933 | Wildtierlaute | kreketati … / Žaba krekeće. … | Geprüft: alle Präsensformen korrekt (*krekeće, cvrkuće, huče, cijuče, riče, sikće, zriče*) |


## Batch 31 (Zeilen 27605–28512, Einträge 3001–3100)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 27785 | Robbe | tuljan | *tuljan* ist die kroatische Form; im Bosnischen (und Serbischen) ist *foka* üblich | Beide Wörter sind verständlich; für ein B1-Kapitel wäre *foka* die naheliegende bosnische Wahl |
| 28092 | Zikade (in Fabeln auch: Grille) | cvrčak | Im bosnischen Alltag bezeichnet *cvrčak* primär die **Grille** (Fabel *Cvrčak i mrav*); „Zikade" ist eher *cikada* bzw. dalmatinisch *cvrčak*. Zudem Überschneidung mit *zrikavac* = Grille (Zeile 28083) | Zoologische Volksnamen schwanken regional stark |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 28038 / 26734 | Stachel (Igel) | bodlja | Gut unterschieden von *žalac* (Biene). Der Satz *Jež ima bodlje.* (Zeile 26734, A2) steht allerdings **vor** dem Einzelwort *bodlja* (B1) – kleine Progressions-Inversion |
| 28355 | Aquarium | akvarij | In BiH ebenso *akvarijum*; beides korrekt |
| 27677, 27956, 28128 | Forelle / Ozean / Skorpion | pastrmka / okean / škorpija | Positiv: bosnische Formen (nicht *pastrva*, *ocean*, *škorpion*) |


## Batch 32 (Zeilen 28514–29421, Einträge 3101–3200)

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 29230 | nass wie eine Maus | mokar kao miš | Wörtliche Übersetzung ist kein deutsches Idiom; die deutsche Entsprechung ist „pudelnass". Vorschlag: „pudelnass (wörtl.: nass wie eine Maus)" – so lernt man beide Seiten |
| 29221 | gesund wie ein Fisch | zdrav kao riba | Ebenso: dt. Entsprechung „kerngesund / fit wie ein Turnschuh" |
| 28714 | Kamel (ugs. auch: kamila) | deva | *kamila* ist in BiH nicht bloß ugs., sondern die gängige (Turzismus-)Form; *deva* ist eher kroatisch-standardsprachlich. Ggf. Gewichtung umdrehen (analog *štakor/pacov*, Batch 29) |
| 28948 | Säugetier | sisar | Positiv: bosnische Form (nicht *sisavac*) |


## Batch 33 (Zeilen 29423–30329, Einträge 3201–3300)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 30106 | Schnuller | duda varalica | *duda varalica* ist die kroatische (normierte) Form. In BiH sagt man im Alltag fast ausschließlich *cucla* (Germanismus) oder kurz *duda*. Gerade im Diaspora-Familienkapitel wäre *cucla* das Wort, das Eltern tatsächlich hören | *duda varalica* wird verstanden; Vorschlag: *cucla (ugs.; auch: duda)* |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 29934 | Wäsche waschen (veš = Germ.; Standard: rublje) | prati veš | Gut kommentiert |
| 30178 | Erzieherin | odgajateljica | Korrekt; in BiH ebenso *vaspitačica* (bes. RS) – optional |
| 29590 | Er kommt ganz nach dem Vater. (f: Sva je na oca.) | Sav je na oca. | Die weibliche Variante steht im Deutsch-Feld – funktioniert, aber im Trainer (Deutsch → Bosnisch) sieht man dann die Lösung einer Variante. Ggf. in ein eigenes Feld/eine eigene Karte |
| 29644–29716 | Kap. 112 | amidžinica, daidžić, tetić … | Positiv: präzise bosnische Verwandtschaftsterminologie – für die Diaspora wertvoll |


## Batch 34 (Zeilen 30331–31251, Einträge 3301–3400)

### FEHLER
_keine_ (der Aspektpartner von *sazrijevati*, Zeile 30518, ist fehlerhaft – siehe Batch 40, Zeile 35987)

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 30336 | angeheiratete Verwandtschaft | tazbina | Genauer: „Verwandtschaft der Ehefrau (Schwiegerfamilie des Mannes)". Allgemein angeheiratete Verwandtschaft ist *svojta* |
| 30648 | Freund (Partner) | dečko | Korrekt – *dečko* ist trotz des *e* keine ekavische Form, sondern die überall übliche Alltagsform (vgl. ijek. *dječak* = Junge). Nur zur Info bei automatischen ijekavisch-Checks |
| 31168 | Heißhunger (Schwangerschaft) | prohtjevi | Treffender „Gelüste (Schwangerschaft)" |
| 30738 | eheähnliche Gemeinschaft | vanbračna zajednica | Positiv: bosnische Form (nicht *izvanbračna*) |


## Batch 35 (Zeilen 31253–32182, Einträge 3401–3500)

### FEHLER
| Zeile | Deutsch | Bosnisch (aktuell) | Problem | Vorschlag |
|-------|---------|---------------------|---------|-----------|
| 31955 | Trennung (räumlich) | rastanak | Falsches Genus: *rastanak* ist maskulin (*taj rastanak*, Gen. *rastanka*) – vgl. *sastanak* (Zeile 7872, korrekt `m`) | `"Wortart (Genus)": "Substantiv (m)"` |

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 31982 / 31991 | Sorgerecht / gemeinsames Sorgerecht | starateljstvo / zajedničko starateljstvo | Rechtssprachlich ist *starateljstvo* in BiH die **Vormundschaft** (für Kinder ohne elterliche Sorge; vgl. *staratelj* = Vormund, Zeile 30471, und *organ starateljstva*, Zeile 32252). Das elterliche Sorgerecht heißt im Familiengesetz *roditeljsko staranje*. Beides steht im Scheidungskapitel und wird so vermischt | Umgangssprachlich wird *starateljstvo* nach Scheidungen durchaus für „Sorgerecht" gebraucht – daher kein eindeutiger FEHLER |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 32058 | streiten (nesv.) | prepirati se | „(nesv.)" ist eine Aspektangabe im Deutsch-Feld – steht schon im `aspekt`-Feld. Besser: „sich zanken, streiten" |
| 32090 | zerrüttet (poremećeni bračni odnosi) | poremećen | Auf Personen bezogen heißt *poremećen* „(psychisch) gestört" – als Einzelkarte riskant. Vorschlag: „gestört; zerrüttet (Beziehung)" |
| 31344 | Erziehung | odgoj | Positiv: bosnische Form (nicht serb. *vaspitanje*) |


## Batch 36 (Zeilen 32184–33094, Einträge 3501–3600)

### FEHLER
_keine_

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 32443 | Danke, ebenso. (wörtl.: Möge Allah zufrieden sein) | Allah razi olsun! | *Allah razi olsun* ist ein **Dank** für eine Gefälligkeit/Gabe („Vergelt's Gott"). „ebenso" passt nicht – das wäre eine Erwiderung auf einen Wunsch (dafür sagt man z. B. *i tebi/i vama*) | Im Bajram-Kontext der Nachbarzeile wird die Formel gelegentlich als Gegengruß benutzt – daher VERDACHT. Vorschlag: „Vergelt's Gott! / Danke! (wörtl.: …)" |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 32425 | Handkuss (Respektgeste) | poljubiti ruku | Bosnisch ist eine Verbphrase, Deutsch ein Substantiv. Vorschlag: „(jdm.) die Hand küssen (Respektgeste)" |
| 32344 | Patchworkfamilie (alltagsnah) | nova porodica | *nova porodica* heißt wörtlich nur „neue Familie" – als Gleichsetzung mit „Patchworkfamilie" unscharf; ggf. „neue Familie (nach Wiederheirat)" |
| 32198, 32596, 32803 | künstliche Befruchtung / Muttersprache / Beileid | vještačka oplodnja / maternji jezik / saučešće | Positiv: bosnische Formen (nicht *umjetna*, *materinski*, *sućut*) |


## Batch 37 (Zeilen 33096–33963, Einträge 3601–3700)

### FEHLER
| Zeile | Deutsch | Bosnisch (aktuell) | Problem | Vorschlag |
|-------|---------|---------------------|---------|-----------|
| 33817 | unter die Haube kommen (wörtl.: ein Zuhause finden) | udomiti se | Verb **ohne `aspekt`-Feld** (zweiter von zwei Fällen in der Datei, vgl. *držati*, Batch 28) | `"aspekt": "svršeni"` ergänzen |

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 33500 | Herkunftshaus | roditeljska kuća | Das deutsche Wort ist „Elternhaus" – „Herkunftshaus" ist ungebräuchlich |
| 33156 | Generationenkonflikt | generacijski jaz | Wörtlich „Generationenkluft"; „Konflikt" wäre *sukob generacija*. Vorschlag: „Generationenkluft" |
| 33582 | Seele | duša | Auf C2 deutlich zu hoch – Grundwortschatz (A2/B1) |
| 33808 / 22250 | ein Auge auf jdn. werfen | baciti oko na nekoga (C2) / baciti oko na (C1) | Dieselbe Wendung zweimal auf zwei Niveaus – eine davon streichen oder ins Wörterbuch |
| 33754 | Ein Gast im Haus ist ein Segen im Haus | Gost u kuću – berićet u kuću | Bekannter ist *Gost u kuću – Bog u kuću*. Die Berićet-Variante ist belegt, aber seltener – ggf. beide nennen |


## Batch 38 (Zeilen 33965–34757, Einträge 3701–3800)

*Ab Zeile 33841 beginnen die `nur_woerterbuch`-Einträge (Kapitel-Spalte „WB").*

### FEHLER
_keine_

### VERDACHT
_keine_

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 34120–34358 | wer, was, wann, wo … ich, du, er … mein, dein … | ko, šta, kada, gdje … ja, ti, on … | **Didaktische Lücke:** Die A1-Fragewörter, Personal-, Possessiv- und Demonstrativpronomen (40 Einträge) stehen **nur im Wörterbuch** und tauchen damit nie im Vokabeltrainer auf – obwohl sie zum absoluten Kernwortschatz gehören. Vorschlag: ein eigenes A1-Kapitel „Fragewörter & Pronomen" (bei 35 Einträgen zwei Teile) |
| 34246 | sie (Mehrzahl, männlich) | oni | *oni* steht auch für gemischte Gruppen – „(männlich oder gemischt)" |
| 34049 | planen / entwerfen | projektirati | In BiH ebenso *projektovati*; die Datei nutzt sonst eher *-ovati* – Vereinheitlichung optional |
| 34365–34752 | Aspektpartner | pojesti … promisliti | Geprüft: alle Partner mit korrektem Aspekt und Niveau des Kapitelverbs |


## Batch 39 (Zeilen 34759–35525, Einträge 3801–3900)

### FEHLER
_keine_

### VERDACHT
_keine_ (zu *pacov*, Zeile 34985, und *kamila*, Zeile 35062, siehe Batch 29 bzw. 32 – dort ist die Gewichtung Kapitelkarte ↔ Wörterbuch hinterfragt)

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 34797 | freisprechen | oslobađati (`ap82`) | Wie beim Partner *osloboditi* (Batch 20): Grundbedeutung „befreien" fehlt |
| 34985 | Ratte (ugs./reg.; Standard: štakor) | pacov | *pacov* ist im Bosnischen weder bloß ugs. noch regional, sondern die gängige Form; „Standard: štakor" stimmt eher für das Kroatische |
| 35182 | Wie sagt man das auf Bosnisch? | Kako se to kaže na bosanskom? | Einer der nützlichsten Sätze für Lernende überhaupt – steht aber nur im Wörterbuch, nicht im Trainer. Kandidat für Kap. 1 |
| 35388 | beißen (von Tieren) | ujedati | Ohne `par_id` – korrekt, da *ujedati* kein eigener Aspektpartner von *gristi* ist (Partner ist *ugristi*/*ujesti*). Kein Handlungsbedarf |


## Batch 40 (Zeilen 35527–36300, Einträge 3901–3998)

### FEHLER
| Zeile | Deutsch | Bosnisch (aktuell) | Problem | Vorschlag |
|-------|---------|---------------------|---------|-----------|
| 35987 | reifen, reif werden | sazreti | **Ekavische Form.** Ijekavisch heißt es *sazrijeti* (vgl. im selben Paar `ap115` den Partner *sazrijevati*, Zeile 30518, und im Bestand *umrijeti*, *izumrijeti*). Einzige ekavische Form, die die maschinelle Suche über die ganze Datei gefunden hat | `"Bosnisch": "sazrijeti"` |

### VERDACHT
| Zeile | Deutsch | Bosnisch (aktuell) | Vermuteter Fehler | Warum unsicher |
|-------|---------|---------------------|--------------------|----------------|
| 36284 / 9046 | sich kümmern / sich sorgen | pobrinuti se / brinuti se (`ap154`) | Die Paar-Partner tragen **verschiedene** Bedeutungen. *pobrinuti se* heißt nur „sich kümmern (um), dafür sorgen" – nie „sich Sorgen machen". Da `lernen-aspektpaare.html` die Bedeutung des nesvršeni zeigt, lernt man „pobrinuti se = sich sorgen" – genau der Fehlertyp, den CLAUDE.md für August 2026 beschreibt | *brinuti se* hat beide Bedeutungen, die Paarbildung ist für „sich kümmern" legitim. Vorschlag: *brinuti se* = „sich sorgen; sich kümmern (um)" |

### HINWEIS
| Zeile | Deutsch | Bosnisch | Anmerkung |
|-------|---------|----------|-----------|
| 35669 | Beerdigung, Trauerzug | sprovod | Eher kroatisch/katholisch geprägt; Registerklammer wie bei *pogreb* (Zeile 10280) wäre konsequent |
| 35996 | altern, alt werden | starjeti | Korrekt ijekavisch (kein Fund, nur zur Info: die Form ist bewusst geprüft) |
| 35527–36293 | Aspektpartner & Familien-Wörterbuch | … | Übrige Einträge unauffällig; Niveaus der Partner stimmen mit dem Kapitelverb überein |


---

# Zusammenfassung

## Zahlen

| | Anzahl |
|---|---|
| Geprüfte Einträge | **3.998** (3.682 in 130 Kapiteln + 316 `nur_woerterbuch`) |
| Batches | **40** (statt der geschätzten ~40 bei „~4.000" – passt; Batch 40 hat 98 Einträge) |
| **FEHLER** | **6** |
| **VERDACHT** | **27** |
| **HINWEIS** (mit Verbesserungsvorschlag) | **~110** |
| Zusätzlich: Positiv-/Prüfvermerke (kein Handlungsbedarf) | ~35 |

Eine Tabellenzeile kann mehrere zusammengehörige Einträge umfassen (z. B. *može* / *ne može*
sind zwei Zeilen, *weil* = *jer* / *zato što* eine Zeile).

**Gesamteindruck:** Der Bestand ist sprachlich in sehr gutem Zustand. Die maschinelle Suche nach
ekavischen Formen über alle 3.998 Einträge hat genau **einen** Treffer ergeben (*sazreti*), es gibt
keine Leerzeichen-/Klammerfehler und keine offensichtlichen Tippfehler. Die bosnischen
Standardformen (*hljeb, kahva, historija, sudija, uticaj, tužilac, hirurg, saopćiti …*) sind
auffallend konsequent gewählt, Turzismen und Germanismen sind vorbildlich mit Registerklammern
versehen.

## Die 6 FEHLER auf einen Blick

| Zeile | Eintrag | Korrektur |
|---|---|---|
| 133, 143 | *može* / *ne može* | `aspekt: svršeni` falsch → Wortart `Phrase`, `aspekt` entfernen |
| 25661 | *držati* | fehlendes `aspekt` → `nesvršeni` |
| 33817 | *udomiti se* | fehlendes `aspekt` → `svršeni` |
| 31955 | *rastanak* | Genus `f` → `m` |
| 35987 | *sazreti* | ekavisch → *sazrijeti* |

## Die wichtigsten VERDACHT-Fälle (Priorität für Alens Prüfung)

1. **Aspektpaare mit abweichender Bedeutung** – derselbe Fehlertyp wie im August 2026, nur
   subtiler: `ap154` *brinuti se* „sich sorgen" ↔ *pobrinuti se* „sich kümmern" (Z. 9046/36284),
   `ap80` *zvati* „rufen / anrufen" ↔ *pozvati* „einladen" (Z. 9247). In beiden Fällen lehrt
   `lernen-aspektpaare.html` eine falsche Bedeutung für den svršeni-Partner.
2. **Rechtsterminologie:** *starateljstvo* = „Sorgerecht" (Z. 31982/31991; eigentlich
   Vormundschaft), *ovrha* (Z. 21347; kroatischer Terminus, in BiH *izvršenje*),
   *s obzirom da* im Kapitel „Formeller Sprachgebrauch" (Z. 18699).
3. **Falsche Bedeutungsangabe:** *Allah razi olsun* = „Danke, ebenso" (Z. 32443),
   *ašik* = „Liebeswerben" (Z. 24280), *vazda* = „archaisch" (Z. 24833).
4. **Sprichwörter:** *Ne sudi knjigu po koricama* (Z. 23600; Rektion + Lehnübersetzung),
   *Kap po kap – jezero* (Z. 23618; nicht verifizierbar).

## Auffällige Muster

1. **Kroatische Standardform ohne Kennzeichnung, wo eine bosnische Alltagsform existiert.**
   Das häufigste inhaltliche Muster, gehäuft im **Tiere-Block (Kap. 98–110)** und im
   **Familien-Block (Kap. 111–130)**: *štakor* statt *pacov*, *deva* statt *kamila*,
   *tuljan* statt *foka*, *duda varalica* statt *cucla*; dazu vereinzelt in B1–C1
   (*znatiželja*, *pristran*, *ovrha*, *metvica* als „neutrale Standardform").
   Umgekehrt steht einmal die **serbische** Form ungekennzeichnet: *bašta* (Kap. 59) statt
   *bašča*.
2. **Registerklammern teils zu streng.** Mehrere im Bosnischen standardsprachliche Wörter tragen
   „ugs." oder „regional": *zadnji*, *bašča*, *kirija*, *burgija*, *pacov*, *kamila* – und
   *vazda* gilt als „archaisch". Für die Diaspora-Zielgruppe ist das heikel, weil gerade diese
   Wörter zu Hause gesprochen werden.
3. **Projektinterne Uneinheitlichkeit** (verstößt gegen die CLAUDE.md-Regel „eine Form
   projektweit"): *dječija soba* (Kap. 62) vs. *dječja soba / dječja kolica / dječji krevetić*
   (Kap. 114); *projekt* (Kap. 41) vs. *glavni projekat* (Kap. 76); *pristrasnost* vs. *pristran*
   (beide Kap. 68); *radoznao* vs. *znatiželja* (beide Kap. 48).
4. **Gleiche deutsche Bedeutung ohne Unterscheidungsmerkmal im selben Kapitel.** Vor allem
   **Kap. 52 „Konnektoren"** (*weil* 2×, *deshalb* 2×, *obwohl* 3×, *außerdem* 2×) sowie
   *stomak/trbuh* (Kap. 6) und *nana/menta/metvica* (Kap. 12). Im Trainer (Deutsch → Bosnisch)
   ist dann jeweils nur eine von mehreren richtigen Antworten „richtig".
5. **Niveau-Ausreißer nach oben** bei Grundwörtern: *duša* (C2), *hrabrost* (C2, obwohl *hrabar*
   A2), *slava* (C2), *kreč* (C2, obwohl *krečiti* B2).
6. **Didaktische Lücke A1:** Fragewörter (*ko, šta, gdje, kada …*), Personal-, Possessiv- und
   Demonstrativpronomen stehen ausschließlich als `nur_woerterbuch` im Bestand und erscheinen
   deshalb nie im Vokabeltrainer. Ebenso der Satz *Kako se to kaže na bosanskom?*
7. **Wortart-Uneinheitlichkeit bei Mehrwort-Substantiven:** in Kap. 64–84 oft `Phrase`
   (*ljudska prava, kazneno djelo, pravni lijek …*), sonst `Substantiv (Genus)` (*bijeli luk,
   radno mjesto …*). Pluralwörter teils ohne `Pl.` (*ćevapi, hurmašice, palačinke*).
8. **Deutsch-Seite:** überwiegend klar und kindgerecht. Vereinzelt unidiomatisch
   („Herkunftshaus", „nass wie eine Maus", „sich anstellen lassen") oder ohne nötige
   Disambiguierung (*ausziehen* Wohnung vs. Kleidung, *Eis*, *sto* = hundert/Tisch).

## Was maschinell zusätzlich geprüft wurde

- `Werkzeuge/test_vokabeln.py` → keine harten Fehler (die dort gemeldeten Progressions-Hinweise sind
  großteils legitime Ausnahmen; *kreč*/*krečiti* und *bodlja*/*Jež ima bodlje* sind oben notiert)
- Suche nach ekavischen Endungen und Stämmen über alle Einträge → 1 Treffer (*sazreti*)
- Leerzeichen am Anfang/Ende, doppelte Leerzeichen, unausgeglichene Klammern → 0 Treffer
- Alle 155 Aspektpaare einzeln gegeneinander gelesen (Bedeutung, Aspekt, Niveau)
- Alle Fälle „gleiches Deutsch, verschiedenes Bosnisch" (255 Gruppen) durchgesehen – der
  Großteil sind Aspektpartner oder sauber gekennzeichnete Registerpaare (keine Dopplung)

## Grenzen dieser Prüfung

Die Einschätzungen unter VERDACHT beruhen auf Wörterbuch- und Grammatikwissen, nicht auf
Korpusabfragen. Gerade bei Registerfragen (was in BiH „ugs." vs. „Standard" ist) und bei
regionalen Tier-/Pflanzennamen sollte Alens Sprachgefühl bzw. der `bosnisch-pruefer`-Subagent
das letzte Wort haben. **Die JSON wurde nicht verändert.**
