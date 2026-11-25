# Status: Vokabelblock „Familie / Porodica"

**Quelle:** `Vokabelliste_Familie.md` (Rohliste, 751 Zeilen, 24 Blöcke F1–F24)
**Stand:** September 2026 · eingebaut in `Code/2_Vokabeln/vokabeln_flat.json`, **noch nicht committet**
**Prüfung:** `bosnisch-pruefer` in vier Durchgängen (A2 / B1 / B2 / C1+C2), Bestandsbezüge von mir gegengeprüft

---

## 1. Bilanz

| | Anzahl |
|---|---|
| Rohliste gesamt | 751 |
| – bereits im Bestand (echte Dubletten) | **151** |
| – Dubletten innerhalb der Rohliste | 10 |
| – gestrichen (siehe §5) | 32 |
| **= neue Kapiteleinträge** | **490** in 20 neuen Kapiteln (111–130) |
| **+ neue `nur_woerterbuch`-Einträge** | **117** |
| **+ neue Aspektpaare** | **44** (`ap112`–`ap155`) |
| Bestand vorher → nachher | 3.391 → **3.998** |

Bestandseinträge wurden **keine entfernt und keine inhaltlich geändert**. Genau 13
vorhandene Verben haben zusätzlich eine `par_id` bekommen, weil ihr Aspektpartner neu
dazukam (`posjetiti, pokloniti, brinuti se, zaljubiti se, svađati se, pomiriti se,
vjenčati se, zagrliti, oprostiti, kazniti, zabraniti, dozvoliti, optužiti`).

---

## 2. Dublettencheck

Die Rohliste hatte nur gegen das alte Kapitel „Familie & Freunde" geprüft. Gegen den
**Gesamtbestand** sind es 151 Treffer. Die größten Überschneidungen:

| Bestandskapitel | Deckung |
|---|---|
| Kap. 8 „Verwandtschaft & Lebensphasen" (A1) | die komplette Tazbina: `svekar, svekrva, punac, punica, zet, snaha, svastika, udovica, udovac, šura` |
| Kap. 49 „Gefühle & Beziehungen" (B1) | `brak, razvod, vjenčanje, zaljubiti se, ljubomora, čežnja, vjeran, nevjeran, prisan` |
| Kap. 38/39 „Religion" + „Feiertage & Bräuche" (A2) | 14 von 31 Einträgen des Religionsblocks: `Bajram, bajramluk, iftar, mevlud, tevhid, krsna slava, Božić, Uskrs, krštenje, molitva, sahrana, mezar` |
| Kap. 48/34 „Persönlichkeit" / „Gefühle & Charakter" | 13 von 34 Charakteradjektiven |
| Kap. 92/93 „Orientalizmi" / „Sevdah & Kulturerbe" (C2) | `hair, dova, sevap, kismet, sudbina, domovina, zavičaj, korijeni, identitet, nostalgija, baština` |

**Ein Fehlalarm** wurde aussortiert: `preci` (Vorfahren) kollidierte nur ohne
Diakritika mit `preći` (überqueren).

---

## 3. Neue Kapitelstruktur (dein Punkt 3: Wortartenmischung)

13 der 24 Rohblöcke waren Wortart-Monokulturen. Aufgelöst so:

**F12 „Verben rund um die Familie" (24 Verben, 100 %)** löst sich vollständig auf.
20 der Verben sind Aspektpartner zu Verben, die anderswo Kapiteleintrag sind – laut
`CLAUDE.md` gehören genau die als `nur_woerterbuch` in den Bestand. Die übrigen sind
thematisch auf Erziehungs-, Liebes- und Hochzeitskapitel verteilt.

**F18 „Charakteradjektive" (21 Adjektive, 95 %)** löst sich auf: 13 waren Dubletten,
die restlichen 20 sind auf sechs Kapitel verteilt – und dabei im Niveau korrigiert
(`brižan, blag, pravedan, razuman, zahvalan, nestrpljiv, popustljiv` sind B1, nicht B2).

**F5 / F13 / F24 (86 reine Sätze)** sind thematisch eingegliedert: Familienstands-
fragen zu den Verwandtschaftskapiteln, Kondolenzformeln zum Trauerkapitel,
Diaspora-Sätze zum Diasporakapitel.

| Kap | Niv | n | Mischung (S=Subst V=Verb A=Adj P=Phrase) | Name |
|---|---|---|---|---|
| 111 | A2 | 32 | S17 P15 | Familie: Verwandtschaft & Generationen |
| 112 | A2 | 21 | S11 P10 | Familie: Onkel, Tante & Verwandtenbesuch |
| 113 | A2 | 24 | S9 V2 P13 | Familienalltag & Zuhause |
| 114 | A2 | 31 | S23 V4 P4 | Baby & Kleinkind |
| 115 | B1 | 34 | S18 V3 P13 | Verwandtschaft durch Heirat & Paten |
| 116 | B1 | 23 | S12 V7 P4 | Liebe, Partnerschaft & Verlobung |
| 117 | B1 | 25 | S19 V2 P4 | Hochzeit & Hochzeitsbräuche |
| 118 | B1 | 27 | S17 V3 A1 P6 | Schwangerschaft & Geburt |
| 119 | B1 | 31 | S15 V7 A9 | Erziehung & Kindheit |
| 120 | B1 | 27 | S16 V2 A5 P4 | Alter, Rente & Pflege |
| 121 | B2 | 28 | S17 V5 A5 P1 | Ehe, Krise & Scheidung |
| 122 | B2 | 23 | S21 V1 P1 | Familienformen, Behörden & Dokumente |
| 123 | B2 | 18 | S8 A3 P7 | Familienbräuche & Religion |
| 124 | B2 | 21 | S11 A1 Adv1 P8 | Familie & Diaspora |
| 125 | B2 | 24 | S12 V5 P7 | Tod, Trauer & Bestattung |
| 126 | C1 | 20 | S16 V2 P2 | Erbe, Nachlass & Erbrecht |
| 127 | C1 | 25 | S23 V1 P1 | Familie, Gesellschaft & Wandel |
| 128 | C1 | 21 | S19 V1 P1 | Gehobener Familienwortschatz |
| 129 | C2 | 18 | S8 V1 P9 | Archaischer & literarischer Familienwortschatz |
| 130 | C2 | 17 | V1 P16 | Familie in Sprichwörtern & Redewendungen |

**Vier Kapitel bleiben einseitig** (122, 127, 128, 130 – 90–94 % einer Wortart).
Das ist bewusst so: Behördenwortschatz, Gesellschaftsterminologie und Sprichwörter
sind von Natur aus nominal bzw. phrasal. Zum Maßstab – der Bestand hat **15 Kapitel
mit 100 % einer Wortart** (Kap. 8, 12, 18, 20, 37, 50, 72, 80, 85, 90, 92, 97 …),
24 Kapitel über 90 % und einen Median von 74 %. Die vier neuen liegen damit **besser
als die direkt vergleichbaren Altkapitel** (Kap. 77 „Amtliche Papiere" 97 %,
Kap. 90 „Sprichwörter" 100 %, Kap. 85 „Redewendungen" 100 %).

Die Kapitel sind **hinten angehängt (111–130), nicht thematisch einsortiert** – wie
beim Tiere-Block im September, damit keine `?kapitel=N`-Links brechen.

---

## 4. Was die Sprachprüfung gefunden und was ich umgesetzt habe

**Durchweg positiv:** Ijekavica in allen 751 Einträgen fehlerfrei; keine kroatischen
oder serbischen Hauptformen an den kritischen Stellen (`porodica, obaveza, penzija,
odgoj, advokat, starateljstvo, usvojenje, saučešće, maternji jezik, akcenat`); das
Tazbina-System fachlich vollständig korrekt; die religiöse und konfessionelle
Zuordnung in Bräuche- und Trauerblock korrekt.

### Echte Fehler – korrigiert

| Vorher | Nachher | Grund |
|---|---|---|
| `daljnji rođak` | `dalji rođak` | `daljnji` = „folgend", nicht „entfernt" |
| `rod` = „Familienname" | „Sippe, Geschlecht, Abstammung" | Familienname ist `prezime` |
| `bliža rodbina` = „nahe Verwandte" | „nähere Verwandtschaft" | `rodbina` ist Kollektivum |
| `Sretno vam prinovo!` | `Čestitam na prinovi!` | Vokativ passte nicht zur Konstruktion |
| `razmaziti` ↔ `maziti` | `razmaziti` ↔ `razmazivati` | kein Aspektpaar; `maziti` ist im Bestand schon `ap94` mit `pomaziti` |
| `mirovina` = „Ruhestand" | „Rente (kroat.; in BiH: penzija)", nur Wörterbuch | falsche Übersetzung + kroatische Form |
| `osiroćeti` | `osirotjeti` | unzulässige Jotierung |
| `proći kroz sito i rešeto` = „durch dick und dünn gehen" | `proći sito i rešeto` = „viel durchgemacht haben" | Bedeutung war falsch |
| `prigovor` = „Vorwurf" | `prijekor` | `prigovor` = Einwand/Einspruch |
| `tabut` = „Sarg" | „Totenbahre (islam.)" | im islam. Ritus wird ohne Sarg bestattet |
| `narušen` | `poremećen` | Rechtsformel lautet „poremećeni bračni odnosi" |
| `gazda` „(turz.)" | „(Hungarismus)" | steht nicht bei Škaljić |
| `momče` / `djevojče` „Vokativform" | Neutra mit -et-Erweiterung | Anmerkung war sachlich falsch |
| `Wortart: Sprichwort/Redewendung/Interjektion/Adjektiv (indekl.)` | `Phrase` bzw. `Adjektiv` | diese Werte gibt es im Bestand nicht |
| Sprichwörter mit Schlusspunkt | ohne Punkt | Bestandskonvention (Kap. 90) |

### Bestandsform hat Vorrang (Projektregel „JSON ist die Referenz")

`šurjak` → gestrichen, Bestand führt `šura` · `berićet` → gestrichen, Bestand führt
`bereket` · `rodica` → nur Wörterbuch, Bestand führt `rođaka` · `blizanci` →
gestrichen, Bestand führt `blizanac` · `popiti kafu` → `popiti kahvu`, Bestand
führt `kahva` · `materinstvo` → `majčinstvo` · `dom za stare` → `starački dom`.

### Weitere Präzisierungen (Auswahl)

`mališan` „Kleinkind" → „Knirps, kleiner Junge (zärtl.)" · `prohodati`/`progovoriti`
„laufen/sprechen lernen" → „zu laufen/sprechen beginnen" · `plod` → „Fötus (med.;
sonst: Frucht)" · `vikendica` → „Wochenendhaus" (kein Bosnienbezug im Wort) ·
`zadruga` → „Genossenschaft; hist.: Großfamilienverband" · `koljeno` → „Generation
(geh.; wörtl. Knie)" · `hraniteljstvo` → „Pflegeelternschaft" · `bračno
savjetovalište` → „Eheberatungsstelle" · `izraziti saučešće` → `izjaviti saučešće` ·
`ljubiti` → „küssen (nicht: lieben — das ist voljeti)" · `oporuka` → `testament`
(BiH-Hauptform) · `darovanje` → `ugovor o poklonu` · `vantjelesna oplodnja` →
`vještačka oplodnja` · Registerklammern durchgängig ins Deutsch-Feld verschoben.

---

## 5. Gestrichen (32)

**Nicht als Sprichwort belegbar** – der Prüfer fand keine Quelle, sie wirken
nachgebaut: `Svaka kuća ima svoju priču`, `Ko kod kuće nema hljeba, neće ga ni vani
naći`, `Kuća bez djece nije kuća`.

**Keine Lemmaeinheit:** `punica i punac` (Aufzählung), `ljeto u Bosni`, `paket`
(die Klammer war Kontext, keine Bedeutung), `red` (zu polysem; `u redu` steht schon
im Bestand).

**Konflikt mit dem Bestand:** `punomoć`, `baština`, `halal` (dort Adjektiv, A2),
`nišan (dar)` (Homonym zu `nišan` = Grabstein), `zaprositi ruku` (Dublette zu
`zaprositi`), `podići na noge` (Dublette zu `dići djecu na noge`).

**Formproblem:** `zaštitnički` (relationales `-ski`-Adjektiv, prädikativ nicht
verwendbar), `slabiti` (siehe offene Fragen).

Dazu die 15 F12-Verben, die stattdessen als Aspektpartner ins Wörterbuch gingen.

---

## 6. Offene Fragen – bitte bewusst entscheiden

Ich habe überall eine Vorgabe gesetzt, damit der Block vollständig ist. Diese hier
sind Ermessensfälle, keine gesicherten Korrekturen:

| # | Frage | Meine Vorgabe |
|---|---|---|
| 1 | `Alchajmerova` vs. `Alzheimerova bolest` – beide Schreibungen kursieren | `Alzheimerova` (Originalschreibung; `Alchajmerova` ist die serbische Transkription) |
| 2 | `slabiti` = „schwächen" (transitiv) oder `slabjeti` = „schwächer werden" | **gestrichen** – Form unsicher, geringer Lernwert |
| 3 | `pospremati` ist in BiH gebräuchlich, aber kroatisch geprägt (`spremati`/`srediti`) | behalten |
| 4 | `badžo` vs. `badžanak` als Lemma | `badžanak`, mit „(ugs. auch: badžo)" |
| 5 | `brinuti se` ↔ `pobrinuti se` als Aspektpaar – konventionell akzeptiert, semantisch verschoben | als Paar angelegt (`ap154`) |
| 6 | `Čestitam na bebi!` (A2) neben `Čestitam na prinovi!` (B1) | beide behalten, unterschiedliches Niveau |
| 7 | `Neka mu je laka zemlja` – die Rohliste nennt es „konfessionell neutral"; traditionell ist es nicht-muslimisch geprägt | behalten, ohne Konfessionsklammer |
| 8 | `Gost u kuću – berićet u kuću` behält `berićet`, obwohl der Bestand `bereket` führt | behalten (feste Formel – `CLAUDE.md` nimmt Redewendungen von der Formregel aus) |
| 9 | `penzionisati se` als dvovidni | unverändert (war schon Bestand) |
| 10 | `jetrva` / `badžanak` – sehr enge Verwandtschaftsrelationen: Kapitelvokabel oder nur Wörterbuch? | im Kapitel – sie sind genau die Diaspora-Lücke |
| 11 | Bestand: `bratić` = „Cousin" / `sestrična` = „Cousine" (Kap. 8), die Rohliste hatte „Bruderssohn"/„Schwestertochter". Beide Lesarten sind belegbar. | Bestand **unverändert gelassen** – eine Disambiguierung dort wäre eine Änderung an Kap. 8 und gehört separat entschieden |
| 12 | `Ušao je u našu porodicu.` ist für „einheiraten" semantisch unscharf | Deutsch präzisiert zu „Er ist in unsere Familie gekommen (durch Heirat)." |

Zu **#11** wäre mein Vorschlag, `bratić` in Kap. 8 auf „Cousin (in BiH auch:
Bruderssohn)" und `sestrična` auf „Cousine (in BiH auch: Schwestertochter)" zu
erweitern – aber das ist eine Änderung am Altbestand, die ich nicht ohne dein OK
mache.

**Nachtrag Oktober 2026 – #11 geklärt (noch nicht committet):** Laut Nametak und
bosnischen Rodbinski-nazivi-Übersichten (Radio Sarajevo, Oslobođenje) sind in BiH
`bratić`/`bratična` die Kinder des Bruders und `sestrić`/`sestrična` die Kinder der
Schwester. Cousin/Cousine ist die kroatische Lesart. Alle vier stehen jetzt in
Kap. 112 als Neffe/Nichte, `bratić`/`sestrična` mit dem Hinweis „(kroat. Standard:
Cousin/Cousine)". Cousins heißen im Bestand `rođak`/`rođaka` (Kap. 8) sowie
`amidžić`, `daidžić` und `tetić` mit ihren weiblichen Formen (Kap. 112).

---

## 7. Technische Prüfung

- `python Werkzeuge/build_kapitel_index.py` → 130 Kapitel ✓ (`--check` sauber)
- `python Werkzeuge/build_woerterbuch.py` → 32 Seiten, 3.998 Wörter ✓ (`--check` sauber)
- `python Werkzeuge/build_sitemap.py` → 83 URLs ✓ (`--check` sauber)
- Regelprüfung gegen `CLAUDE.md`: kein Kapitel > 35, ein Kapitel = ein Niveau,
  Feldkonvention `Wortart (Genus)`/`Wortart`, Datei nach Kapitelnummer sortiert,
  `nur_woerterbuch` ohne Kapitelfeld, 155 Aspektpaare je genau zwei Partner auf
  einem Niveau mit nesvršeni + svršeni ✓
- Im Browser geprüft: Vokabelübersicht 130 Karten, **0 Geisterkarten**;
  A2-Tab zeigt die vier neuen Kapitel; Kapitelseite 115 und Vokabeltrainer 119
  laden korrekt; Aspektpaar-Übung findet 155 Paare, 0 defekt; keine Konsolenfehler.

---

## 8. Nicht erledigt

- **Kein Commit.** Sprachliche Inhalte werden laut `CLAUDE.md` erst nach deiner
  Freigabe committet.
- Die sensiblen Kapitel (125 Tod/Trauer, 122 häusliche Gewalt, 127 Kriegstrauma /
  Vermisste) haben **noch keine einleitende Einordnung** auf der Vokabelseite. Die
  Rohliste hat das als Punkt 5 selbst angemahnt; das ist eine Aufgabe an
  `LB_2_Vokabeln.html` bzw. der Kapitelseite, kein Datenthema.
