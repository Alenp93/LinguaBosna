# KONZEPT: Lern-Tagebuch („Moj dnevnik")

> Stand: 2026-12-27 · Status: **Version 1 gebaut** (Sessions 1–4: Leitfragen A1/A2,
> „Heute", „Meine Einträge" mit Teilen, Sichern/Wiederherstellen, Datenschutz-Abschnitt 12,
> Karte in der Lernen-Übersicht). **B1 ergänzt** am 27.12.2026 (30 Leitfragen + Checkliste,
> nur Daten). **B2 ergänzt** am 27.12.2026 (30 Leitfragen + Checkliste, nur Daten).
> Nächster Schritt laut Abschnitt 10: Pools auf 60 Fragen je Niveau.
> Regeln für Änderungen: `Doku/Workflows/WORKFLOW_Lernen.md`, Abschnitt 5.
> Grundlage: `Doku/Workflows/WORKFLOW_Lernen.md`, `Code/LB_fortschritt.js`,
> `Code/4_Lernen/lernen-uebersicht.html`, `lernen-satzbau.html`,
> `lernen-aspektpaare-frei.html` (Sonderzeichenleiste),
> `Code/1_Startseite/LB_93_Datenschutz.html` (Abschnitte 8 und 11).
> Prompt-Vorlage für die Bau-Sessions: `Doku/Prompts/PROMPTS_Tagebuch.md`.

---

## 0. Kurzfassung

Lernende schreiben jeden Tag ein paar Sätze auf Bosnisch. Eine **Frage des Tages**
gibt das Thema vor, **Hilfen ohne Korrektur** (Satzanfang, Beispiel, Wortbank,
Sonderzeichen, Checkliste) erleichtern den Einstieg. Alles bleibt **im Browser des
Geräts**, und eine **Sicherungsdatei** schützt vor Datenverlust. Es gibt keinen
Server, kein Konto und keine KI.

| Entscheidung | Ergebnis | entschieden |
|---|---|---|
| Speicherort | nur lokal (localStorage) + Sicherungsdatei (Export/Import) | Alen, 14.12. |
| Speicher-Key | eigener Key `linguabosna.tagebuch`, eigener Lösch-Knopf; „Lernfortschritt löschen" lässt das Tagebuch in Ruhe | Alen, 14.12. |
| Einordnung | Karte im Lernen-Bereich, direkt hinter „Vokabeln wiederholen"; kein eigener Menüpunkt | Alen, 14.12. |
| Motivation | Zähler + Kalender, **keine Serie** | Alen, 14.12. |
| Leitfragen | 1 Frage des Tages + „Andere Frage" + „Frei schreiben" | Alen, 14.12. |
| m/w-Form | einmal wählen (radio sam / radila sam / beide zeigen), Standard „beide" | Alen, 14.12. |
| Name | **Lern-Tagebuch · Moj dnevnik** | Alen, 14.12. |
| Einträge | genau einer pro Tag, jederzeit bearbeitbar | Alen, 14.12. |
| Backend | **nein** (Begründung in Abschnitt 6.4) | Alen, 14.12. |
| Umfang Version 1 | nur **A1 und A2** (je 30 Fragen); B1 folgt als reine Datenergänzung | Alen, 14.12. |
| Stufenplan | **4 Sessions**; Kalender, Erinnerung ans Sichern und Rückgängig bleiben in Version 1 | Alen, 14.12. |
| Korrektur | **„Zur Korrektur teilen"** schon in Version 1: Der Lernende schickt einen Eintrag selbst an Familie oder Lehrer und kann die korrigierte Fassung neben seinem Text ablegen (Abschnitt 2.1) | Alen, 14.12. |

---

## 1. Ablauf eines Tages

**Erster Besuch (einmalig, ca. 1 Minute):** Drei kurze Schritte auf einer Karte:
1. Niveau wählen: A1 · A2 (B1 ab der Datenergänzung, siehe 10)
2. „Meine Form": *radio sam* · *radila sam* · *beide zeigen* (Erklärung siehe 4.1)
3. Hinweis: „Dein Tagebuch bleibt nur auf diesem Gerät. Sichere es ab und zu als
   Datei." → Knopf „Verstanden"

Beides lässt sich später über ⚙ ändern.

**Jeder weitere Tag:**

| Schritt | Was passiert | Dauer |
|---|---|---|
| 1. Öffnen | Lernen → Karte „Lern-Tagebuch". Die Seite zeigt das heutige Datum und die Frage des Tages. | – |
| 2. Frage | Bosnische Frage groß, deutsche Übersetzung klein darunter. Passt sie nicht: „↻ Andere Frage" oder „✎ Frei schreiben". | 10 s |
| 3. Starthilfe (optional) | „Satzanfang" schreibt den Anfang ins Feld. „Beispiel", „Wörter" und „Wörterbuch ↗" klappen auf Wunsch auf. | 30 s |
| 4. Schreiben | Textfeld mit Leiste `č ć š ž đ`. Jede Eingabe wird nach kurzer Pause **automatisch gesichert**. Ein Zähler zeigt „2 Sätze · Ziel: 2–3". | 3–8 min |
| 5. Selbstkontrolle | „Fertig für heute" klappt die Checkliste des Niveaus auf (3–5 Punkte zum Abhaken). | 1 min |
| 6. Abschluss | Kurze Bestätigung: „Gespeichert – 15 Einträge. Vidimo se sutra!" Danach wechselt der Eintrag in die Leseansicht. | – |
| 7. Korrektur (optional) | „Zur Korrektur teilen" schickt den Eintrag an Nana, Eltern, Lehrer. Kommt die Verbesserung zurück, fügt man sie unter „Korrigierte Fassung" ein. | später |

**Gesamtdauer:** A1 etwa 5 Minuten (2–3 Sätze), A2 etwa 5–8 (3–4 Sätze),
später B1 etwa 8–10 (4–6 Sätze). Die Satzzahl ist eine **Empfehlung**, keine Hürde. Auch ein
einziger Satz wird gespeichert und zählt.

Am selben Tag später noch einmal öffnen: Der Eintrag erscheint wieder im Schreibmodus,
man schreibt einfach weiter.

### 1.1 Skizze der Handy-Ansicht (360 px)

**Ansicht „Heute":**

```
┌────────────────────────────────────┐
│ ☰  LinguaBosna                🔍   │  ← Header (wie überall)
├────────────────────────────────────┤
│          LERN-TAGEBUCH             │
│  Moj dnevnik – jeden Tag ein paar  │
│     Sätze auf Bosnisch             │
│                                    │
│  [  Heute  ] [ Meine Einträge ]    │  ← zwei Reiter, ≥44 px hoch
│                                    │
│  Montag, 14. Dezember   ⚙ A1·beide │  ← Einstellungen (Niveau, Form)
│ ┌────────────────────────────────┐ │
│ │ PITANJE DANA                   │ │
│ │ Kakvo je danas vrijeme?        │ │  ← groß, lang="bs"
│ │ Wie ist heute das Wetter?      │ │  ← klein, grau
│ │ [↻ Andere Frage] [✎ Frei]      │ │
│ └────────────────────────────────┘ │
│  [Satzanfang] [Beispiel ▾]         │
│  [Wörter ▾]   [Wörterbuch ↗]       │  ← Hilfen, klappen auf
│ ┌────────────────────────────────┐ │
│ │ Danas je hladno i pada kiša.   │ │
│ │ |                              │ │  ← Textfeld, wächst mit
│ │                                │ │
│ └────────────────────────────────┘ │
│  [č] [ć] [š] [ž] [đ] [Aa]          │  ← Sonderzeichenleiste
│  ✓ Gesichert · 2 Sätze · Ziel 2–3  │
│                                    │
│  [     Fertig für heute      ]     │  ← .btn-primary
│  [  Zur Korrektur teilen ↗  ]      │  ← .btn-outline (2.1)
│                                    │
│  ▸ Selbstkontrolle (4 Punkte)      │
│  14 Einträge · 3 in dieser Woche   │
│ ┌────────────────────────────────┐ │
│ │ 💾 7 Einträge seit der letzten │ │  ← erscheint nur bei Bedarf
│ │ Sicherung. [Jetzt sichern]     │ │
│ │ [Später]                       │ │
│ └────────────────────────────────┘ │
└────────────────────────────────────┘
```

**Ansicht „Meine Einträge":**

```
┌────────────────────────────────────┐
│  [  Heute  ] [ Meine Einträge ]    │
│  14 Einträge · 3 in dieser Woche   │
│                                    │
│   ‹    Dezember 2026    ›          │
│   Mo Di Mi Do Fr Sa So             │
│       1  2  3  4  5  6             │
│    7  8  9 10 11 12 13             │
│    •     •  •        •             │  ← goldener Punkt = Eintrag
│   14 15 16 ...                     │
│   (•)                              │  ← heute umrandet
│                                    │
│  ── Dezember ──────────────────    │
│ ┌────────────────────────────────┐ │
│ │ Mo, 14.12. · Kakvo je danas …  │ │
│ │ Danas je hladno i pada kiša. … │ │
│ │ ✓ korrigiert · [Teilen ↗]      │ │  ← tippen = aufklappen
│ └────────────────────────────────┘ │
│ ┌────────────────────────────────┐ │
│ │ Sa, 12.12. · Frei geschrieben  │ │
│ │ Vikendom volim čitati i slu…   │ │
│ └────────────────────────────────┘ │
│  [ Ältere anzeigen ]               │
│                                    │
│  ── Sichern & Löschen ──────────   │
│  [💾 Tagebuch sichern]             │
│  [📂 Aus Datei wiederherstellen]   │
│  ⓘ Bleibt nur auf diesem Gerät …  │
│  [🗑 Ganzes Tagebuch löschen]       │
└────────────────────────────────────┘
```

Auf breiten Bildschirmen (ab 900 px) stehen Kalender und Liste nebeneinander. Das
Schreibfeld bleibt auf eine Lesebreite von etwa 720 px begrenzt.

---

## 2. Schreibhilfen ohne Korrektur

Die Seite **bewertet nichts**. Die Hilfen machen den Anfang leichter und die eigene
Kontrolle möglich.

| Hilfe | A1 | A2 | B1 und B2 | Umsetzung |
|---|---|---|---|---|
| **Satzanfang** | ✓ sichtbar | ✓ sichtbar | ✓ sichtbar | Knopf fügt ihn ins leere Feld ein (oder an der Cursorposition). |
| **Beispielantwort** | ✓ aufklappbar | ✓ aufklappbar | ✓ aufklappbar | Standardmäßig zu, damit man nicht nur abschreibt. Mit deutscher Übersetzung. |
| **Wortbank** | ✓ 6–8 Wörter | ✓ 6–8 Wörter | – (nur Wörterbuch) | Antippen fügt die **Grundform** ein; Hinweis „Grundform – passe die Endung an". Jedes Wort muss in `vokabeln_flat.json` stehen (Prüfskript, siehe 9). |
| **Wörterbuch-Link** | ✓ | ✓ | ✓ | Öffnet `LB_2-2_Woerterbuch.html` im **neuen Tab**, **ohne** Parameter aus dem eigenen Text (siehe 7.3). Wortbank-Wörter dürfen `?q=` tragen, denn das sind unsere Daten. |
| **Grammatik-Link** | ✓ | ✓ | ✓ | Optional je Frage (`grammatik_url`), z. B. B1-Vergangenheit → `grammatik-perfekt.html`. Neuer Tab, wie in allen Übungen. |
| **Checkliste** | ✓ 3–4 Punkte | ✓ 4 Punkte | ✓ 4–5 Punkte | Abhakbar, wird **nicht** gespeichert. Inhalt siehe unten. |
| **Satzzähler** | ✓ | ✓ | ✓ | Zählt `. ! ?`. Er zeigt nur an, wie viel geschrieben ist, und bewertet nichts. |

**Checklisten (Entwurf, aus den Befunden des `bosnisch-pruefer`):**

- **A1:** ☐ Steht `sam` / `je` an zweiter Stelle? (*Danas sam …*, nicht *Danas ja sam …*)
  ☐ Passt die Verbendung zur Person? (*ja radim*, *ti radiš*)
  ☐ Wetter und Befinden mit -o: *hladno*, *dobro* (nicht *hladan*, *dobar*)
  ☐ Hast du č ć š ž đ gesetzt?
- **A2:** ☐ Passt die Adjektivendung zum Nomen? (*posao je težak*, *kuća je mala*)
  ☐ Wo? → Lokativ (*u školi*, *u Njemačkoj*); aufpassen bei **u** oder **na** (*na fakultetu*)
  ☐ Weibliche Wörter auf -a werden als Objekt zu -u (*pijem kahvu*, *za sestru*)
  ☐ Nach *volim* / *moram* ein Infinitiv oder *da* + Präsens (*volim čitati* oder *volim da čitam*)
- **B1 (Entwurf; geprüfte Endfassung in `tagebuch_data.json`):** ☐ Passt *bio/bila*, *radio/radila* zu mir?
  ☐ `sam`, `si`, `smo`, `ću` an zweiter Stelle, Futur getrennt geschrieben (*posjetit ću*)
  ☐ *Nedostaje mi* + Einzahl, *nedostaju mi* + Mehrzahl, und die Person im Dativ (*mi*)
  ☐ Nach *kod*, *iz*, *bez* kommt der Genitiv (*kod nane*, *iz Bosne*)

⚠ Die Checklisten sind deutsche Erklärtexte mit bosnischen Beispielen. Sie laufen
beim Datenbau noch einmal durch den `bosnisch-pruefer`.

**Bewusst nicht:** Rechtschreibprüfung des Browsers (`spellcheck="false"`): Eine deutsche
Prüfung würde jedes bosnische Wort rot unterstreichen, und das wirkt wie eine
Korrektur, die keine ist. Ebenso aus: `autocorrect`, damit iOS nichts „verbessert".
`autocapitalize="sentences"` bleibt an, weil es beim Schreiben ganzer Sätze hilft
(anders als in den Einwort-Übungen).

### 2.1 Zur Korrektur teilen (Version 1)

Die Seite korrigiert nicht, aber ein Mensch kann es. Gerade in der Diaspora gibt es
fast immer jemanden, der Bosnisch kann: Nana, Eltern, Cousine, Lehrerin. Diese
Funktion macht das Weitergeben so einfach wie möglich. **LinguaBosna sendet dabei
nichts selbst.**

- **Knopf „Zur Korrektur teilen ↗"** an jedem Eintrag (heute und in der Liste).
- **Handy:** öffnet das Teilen-Menü des Geräts (Web Share API, `navigator.share`).
  Der Lernende wählt selbst WhatsApp, Viber, E-Mail usw. und den Empfänger.
- **Ohne Teilen-Menü (meist am PC):** Knopf kopiert den Text in die Zwischenablage,
  mit Hinweis „Kopiert – füge ihn in eine Nachricht ein". Bewusst **kein** `mailto:`-Link:
  Der würde den Text in eine Adresse packen, und manche Browser öffnen dafür ein
  Webmail-Konto.
- **Geteilter Text:** die Frage, der Eintrag und eine kurze Bitte auf Bosnisch
  in **zwei Fassungen**: „Možeš li mi ispraviti greške? Hvala!" (ti, für Familie und
  Freunde) und „Možete li mi ispraviti greške? Hvala!" (Vi, für Lehrkräfte). Der
  Lernende wählt beim Teilen „du / Sie"; die Seite merkt sich die Wahl wie das Häkchen
  unten (geprüft vom `bosnisch-pruefer`, entschieden 16.12.2026). Darunter eine Zeile
  „Geschrieben mit dem Lern-Tagebuch von LinguaBosna – linguabosna.com". Die letzte
  Zeile ist zugleich sanfte Werbung, aber abschaltbar (Häkchen „Hinweis auf
  LinguaBosna anhängen").
- **Korrigierte Fassung:** Unter jedem Eintrag ein zweites, zunächst zugeklapptes
  Feld „Korrigierte Fassung (optional)". Dorthin kopiert der Lernende die verbesserte
  Version. Die Leseansicht zeigt dann **beide untereinander** („Mein Text" /
  „Korrigiert"). Im Vergleich liegt der Lerneffekt. Eine farbige Markierung der
  Unterschiede ist Version 2.
- In der Liste zeigt ein kleines „✓ korrigiert", welche Einträge schon eine
  Korrektur haben. Das ist auch eine schöne, druckfreie Motivation.
- **Kinder:** Der Hinweistext empfiehlt, an Familie oder Lehrkraft zu teilen. Die
  Seite selbst kennt keine Empfänger und schlägt keine vor.

---

## 3. Leitfragen

### 3.1 Niveaus und Themen

- **Version 1: A1 und A2.** B1 folgt als reine Datenergänzung (die Seite ist von Anfang
  an für beliebig viele Niveaus gebaut, siehe 10). Grammatik-Zuschnitt wie auf den
  Grammatikseiten: A1 und A2 ohne Perfekt (Präsens, *biti*, Adjektive, Lokativ,
  Modalverben), B1 mit Perfekt,
  Futur und Dativ. Das ist dieselbe Regel wie im Lückentext: **Die Übung verlangt nichts,
  was die Erklärseite des Niveaus noch nicht gelehrt hat.**
- **B2** (seit 27.12.2026): Meinung begründen, abwägen, Gedankenspiele, ausführlicher erzählen.
  Zuschnitt: Konditional I, Nebensätze, Enklitika-Kette, Verbalaspekt, Passiv. **Kein
  Konditional II und kein Futur II**, beides lehrt erst die C1-Seite. Gedankenspiele stehen
  deshalb mit *da* + Präsens (*Da imam vremena, {putovao|putovala} bih*).
- **Themen (Feld `thema`):** Befinden · Tagesablauf · Essen & Trinken · Wetter &
  Jahreszeiten · Familie & Freunde · Wohnen · Arbeit & Schule · Freizeit · Bosnien &
  Herkunft · Feste · Pläne & Wünsche · Rückblick (ab B1: gestern, letzte Woche) ·
  Sprache und Behörden (`sprache`, `behoerden`, seit der B2-Ergänzung).
  Fragen zum Thema „Bosnien & Herkunft" sind diaspora-first, aber nie die einzige Wahl:
  „Andere Frage" führt immer weiter.

### 3.2 Frage des Tages ohne Server

- Die Seite berechnet aus dem **heutigen Datum** eine Tagesnummer (Tage seit
  2026-01-01) und nimmt **Frage Nr. (Tagesnummer mod Anzahl)** aus der Liste des
  Niveaus. Das geht ohne Server und ohne Zufall, und alle Besucher eines Niveaus sehen am
  selben Tag dieselbe Frage. Nebeneffekt: Die Frage des Tages kann auch auf Instagram
  erscheinen („Pitanje dana").
- Damit aufeinanderfolgende Tage nicht dasselbe Thema haben, steht die Liste in der
  JSON **bereits gemischt** (Themen abwechselnd). Alen kann die Reihenfolge so direkt
  sehen und ändern.
- **„↻ Andere Frage"** zieht zufällig eine andere Frage desselben Niveaus, aber nicht
  die heutige. **„✎ Frei schreiben"** blendet die Frage aus.
- **Die gewählte Frage wird mit dem Eintrag gespeichert** (ID und Fragetext). Wer
  morgen den Eintrag von heute öffnet, sieht also die Frage, die er beantwortet hat,
  nicht die Tagesfrage. Der Text wird mitgespeichert, damit alte Einträge lesbar
  bleiben, auch wenn eine Frage später geändert oder entfernt wird.

### 3.3 Datenformat `Code/4_Lernen/tagebuch_data.json`

```json
{
  "_hinweis": "Leitfragen für lernen-tagebuch.html. Reihenfolge = Reihenfolge der Frage des Tages. {m|ž} = männliche/weibliche Form.",
  "_felder": "id, thema, frage, frage_de, satzanfang, beispiel, beispiel_de, wortbank[], grammatik_url (optional)",
  "niveaus": {
    "B1": {
      "ziel_saetze": "4–6",
      "checkliste": ["Passt {bio|bila}, {radio|radila} zu mir?", "…"],
      "fragen": [
        {
          "id": "b1-rueckblick-01",
          "thema": "rueckblick",
          "frage": "Šta si jučer {radio|radila}?",
          "frage_de": "Was hast du gestern gemacht?",
          "satzanfang": "Jučer sam …",
          "beispiel": "Jučer sam {bio|bila} kod nane. Pili smo kahvu.",
          "beispiel_de": "Gestern war ich bei Oma. Wir haben Kaffee getrunken.",
          "wortbank": [],
          "grammatik_url": "/Code/3_Grammatik/Grammatik_B1/grammatik-perfekt.html"
        }
      ]
    }
  }
}
```

- **`{bio|bila}`-Schreibweise:** Ein Feld statt zwei getrennter Fassungen. Die Seite
  zeigt je nach Einstellung *bio*, *bila* oder *bio / bila*. Das spart doppelte Pflege
  und lässt sich prüfen (siehe 9).
- **`id` nie ändern**, sie steht in gespeicherten Einträgen. Eine Frage, die wegfällt,
  wird gelöscht, aber ihre ID nicht neu vergeben.
- **Zusätzlich in der fertigen Datei (Session 1):** `_entfernte_ids` (Liste der IDs
  gelöschter Fragen, damit keine neu vergeben wird; das Prüfskript vergleicht mit dem
  letzten Commit), der Block `teilen` (`bitte_ti`, `bitte_vi` samt `_de` und
  `hinweis_zeile`, siehe 2.1) und in den Checklisten **bosnische Stellen zwischen
  `*Sternchen*`**, damit die Seite sie mit `lang="bs"` auszeichnen kann.
- **Wortbank-Einträge** als `{"bs": "hladno", "de": "kalt"}`. Die deutsche Bedeutung
  steht mit drin, damit die Seite nicht die 650-KB-Vokabeldatei laden muss. Dass die
  Form im Bestand existiert, sichert das Prüfskript.

### 3.4 Nötige Menge

| | Version 1 | Ziel später |
|---|---|---|
| je Niveau | **30 Fragen** (ein Monat ohne Wiederholung der Tagesfrage) | 60 (zwei Monate) |
| gesamt | **60** (A1 + A2) | B1 mit 30 als erste Ergänzung, dann 60 je Niveau + B2 |

Wiederholungen nach einem Monat sind kein Problem, sondern eine Chance: Wer dieselbe
Frage nach 30 Tagen noch einmal beantwortet, sieht seinen Fortschritt (Idee für V2:
„Vor 30 Tagen hast du geschrieben …").

### 3.5 Beispiel-Leitfragen (geprüft vom `bosnisch-pruefer`, 14.12.2026)

**Ergebnis der Prüfung:** Alle ijekavischen Formen und Wortformen entsprechen
`vokabeln_flat.json`. **6 von 9 ✓, 3 ⚠** (Zuschnitt bzw. Wortwahl, nicht falsch). Die
drei ⚠ sind inzwischen nach Empfehlung geändert (siehe unten).

| # | Frage | Deutsch | Satzanfang | Beispiel | Prüfung |
|---|---|---|---|---|---|
| A1-1 | Kakvo je danas vrijeme? | Wie ist heute das Wetter? | Danas je … | Danas je hladno i pada kiša. | ✓ |
| A1-2 | Šta jedeš i piješ za doručak? | Was isst und trinkst du zum Frühstück? | Za doručak jedem … i pijem … | Za doručak jedem hljeb i pijem čaj. | ✓ (geändert, vorher *kahvu*) |
| A1-3 | Kako si danas? | Wie geht es dir heute? | Danas sam … | Danas sam dobro, ali sam malo {umoran\|umorna}. | ✓ |
| A2-1 | Gdje radiš? | Wo arbeitest du? | Radim u … | Radim u bolnici. Posao je težak, ali zanimljiv. | ✓ (geändert, vorher „… ili učiš?") |
| A2-1b | Gdje ideš u školu? | Wo gehst du zur Schule? | Idem u školu u … | – | neu, **noch nicht geprüft** (Session 1) |
| A2-2 | Šta voliš raditi vikendom? | Was machst du am Wochenende gern? | Vikendom volim … | Vikendom volim čitati i slušati muziku. | ✓ |
| A2-3 | Šta moraš uraditi ove sedmice? | Was musst du diese Woche erledigen? | Ove sedmice moram … | Ove sedmice moram kupiti poklon za sestru. | ✓ |
| B1-1 | Šta si jučer {radio\|radila}? | Was hast du gestern gemacht? | Jučer sam … | Jučer sam {bio\|bila} kod nane. Pili smo kahvu. | ✓ |
| B1-2 | Šta ćeš raditi za vikend? | Was wirst du am Wochenende machen? | Za vikend ću … | Za vikend ću posjetiti roditelje. | ✓ |
| B1-3 | Šta ti nedostaje iz Bosne? | Was vermisst du aus Bosnien? | Nedostaje mi … / Nedostaju mi … | Nedostaje mi porodica. | ✓ (geändert, vorher *nanina pita*) |

**Die drei ⚠: Alen hat am 14.12.2026 jeweils die Empfehlung übernommen (in der Tabelle oben schon eingearbeitet).**
Zur Nachvollziehbarkeit:

- **A1-2:** Beispiel ändern zu „Za doručak jedem hljeb i pijem čaj." (kein sichtbarer
  Akkusativ, A1-tauglich). *Alternative:* lassen und die -a → -u-Falle in die
  A1-Checkliste aufnehmen.
- **A2-1:** in zwei Fragen teilen: „Gdje radiš?" (Satzanfang „Radim u …", Beispiel
  bleibt) und eine eigene Schul-Frage, z. B. „Gdje ideš u školu?". Der Vorschlag des
  Prüfers „Gdje radiš ili studiraš?" passt schlechter zu A2, weil *studirati* im Bestand
  auf **B1** steht (*fakultet* steht auf A2). *Alternative:* lassen und die u/na-Falle
  nur in die Checkliste aufnehmen.
  ⚠ Die neue Fassung muss beim Datenbau noch einmal geprüft werden.
- **B1-3:** Beispiel ändern zu „Nedostaje mi porodica." (steht so im Bestand). *nanina
  pita* ist herzlich, aber das -in-Adjektiv lehrt keine Seite. *Alternative:* bewusst
  lassen, als Einheit verständlich.

**Weitere Befunde des Prüfers, die ins Konzept übernommen sind:**
- *volim čitati* und *volim da čitam*, *moram kupiti* und *moram da kupim* sind
  **beide richtig**. Eine Checkliste darf die *da*-Form nie als Fehler darstellen.
- *Fali mi …* ist in BiH umgangssprachlich verbreitet: höchstens als Hinweis auf
  Umgangssprache, nicht als Fehler.
- Futur getrennt: *posjetit ću* (die Seite `grammatik-futur.html` lehrt das so;
  *posjetiću* ist serbische Schreibung).
- *na vikend* ist regional/umgangssprachlich, *za vikend* bzw. *vikendom* sind Standard.
- **„Moj dnevnik" ✓.** *dnevnik* ist das normale, neutrale Wort für „Tagebuch". Es
  sollte als eigener Eintrag in die Vokabel-JSON (Vorschlag A2, Substantiv m), dann
  greift auch „Grundwort nie über dem Kompositum" (bisher nur *građevinski dnevnik*,
  C1). → in `VOKABEL_BACKLOG.md` eintragen (Session 1).

---

## 4. Sprachliche Stolpersteine

### 4.1 Männliche und weibliche Form

Im Bosnischen hängt die Form am Geschlecht der schreibenden Person: *bio sam* / *bila
sam* (Perfekt, ab B1), aber schon ab A1/A2 bei Adjektiven: *umoran sam* / *umorna
sam*, *sretan* / *sretna*. Deutschsprachige übersehen das leicht, weil „ich war müde"
keine Form verrät.

- **Einstellung „Meine Form":** *radio sam* · *radila sam* · *beide zeigen*.
  Bewusst über die **grammatische Form** benannt, nicht als „Mann/Frau". Das ist
  sachlich genauer und lässt niemanden sich einordnen müssen. Standard ist „beide
  zeigen".
- Wirkung: Satzanfänge, Beispiele und Checkliste setzen `{m|ž}` passend ein.
- Beim ersten Mal ein kurzer Hinweis (einmal wegklickbar): „Im Bosnischen verrät die
  Vergangenheit, ob ein Mann oder eine Frau schreibt: *bio sam* / *bila sam*. Wähle
  deine Form, dann zeigen die Hilfen nur sie."
- Die Einstellung liegt im Tagebuch-Speicher (siehe 5) und steht in der
  Datenschutzerklärung (siehe 7).
- **Geteiltes Gerät:** Die Einstellung gilt pro Browser. Deshalb steht sie sichtbar
  oben auf der Seite (⚙ „Form: beide"), nicht versteckt.

### 4.2 č ć ž š đ auf deutscher Tastatur

- **Sonderzeichenleiste** unter dem Feld, wie in `lernen-aspektpaare-frei.html`:
  `č ć š ž đ`, fügt an der Cursorposition ein. Neu ist eine Umschalttaste **Aa** für
  Großbuchstaben (Satzanfang, Namen wie *Šejla*, *Čapljina*).
  ⚠ Mobil wichtig: Beim Antippen der Leiste darf das Textfeld den Fokus nicht
  verlieren, sonst klappt die Handytastatur bei jedem Zeichen zu und wieder auf
  (`mousedown`/`pointerdown` mit `preventDefault`). Beim Bau ausdrücklich testen.
- **Tipp-Box** (aufklappbar): Viele Handy-Tastaturen bieten die Zeichen über langes
  Drücken (c → č/ć, s → š, z → ž). Am bequemsten ist es, zusätzlich eine bosnische oder
  kroatische Tastatur in den Handy-Einstellungen zu aktivieren.
- **Keine Ersatzschreibung erzwingen:** Wer *c* statt *č* oder *dj* statt *đ* tippt,
  wird nicht korrigiert (es gibt ja keine Korrektur). Der Checklisten-Punkt „Hast du
  č ć š ž đ gesetzt?" erinnert daran.
- `lang="bs"` am Textfeld: hilft Screenreadern bei der Aussprache, und manche
  Tastaturen schlagen dann die passende Sprache vor.

---

## 5. Speicherung

### 5.1 Eigener Key, eigenes Modul

- Key **`linguabosna.tagebuch`**, getrennt von `linguabosna.fortschritt`.
  Gründe: (1) „Lernfortschritt löschen" auf der Datenschutzseite entfernt heute den
  **ganzen** Fortschritts-Key. Wer seinen Vokabelstand zurücksetzt, soll nicht
  nebenbei Wochen an Texten verlieren. (2) Das Tagebuch hat ein eigenes
  Schema und eine eigene Versionsnummer, und die Migrationen von `LB_fortschritt.js`
  (Kapitelnummern-Umzug) betreffen es nicht. (3) Export und Import betreffen nur
  das Tagebuch.
- Eigenes Modul **`Code/LB_tagebuch.js`**, aufgebaut wie `LB_fortschritt.js`
  (try/catch um jeden Speicherzugriff, `verfuegbar()`, `laden()` liefert immer ein
  gültiges Objekt, öffentlich als `window.LBTagebuch`). **Anders als der Fortschritt
  wird es nicht auf jeder Seite geladen**, sondern nur dort, wo es gebraucht wird:
  `lernen-tagebuch.html`, `lernen-uebersicht.html` (Plakette) und
  `LB_93_Datenschutz.html` (Status + Löschen). Eingebunden wird es als normales
  `<script src="/Code/LB_tagebuch.js" defer>`.

### 5.2 Datenmodell

```json
{
  "version": 1,
  "einstellungen": {
    "niveau": "A2",
    "form": "beide",
    "letzteSicherung": "2026-12-01",
    "sicherungErinnertAm": "2026-12-10",
    "einfuehrungGesehen": true
  },
  "eintraege": {
    "2026-12-14": {
      "text": "Danas je hladno i pada kiša. …",
      "frage_id": "a1-wetter-01",
      "frage": "Kakvo je danas vrijeme?",
      "niveau": "A1",
      "erstellt": "2026-12-14",
      "geaendert": "2026-12-14",
      "korrektur": ""
    }
  }
}
```

- **Schlüssel = Datum** (lokale Zeit, `YYYY-MM-DD`, dieselbe `heute()`-Logik wie in
  `LB_fortschritt.js`). Daraus folgt automatisch „ein Eintrag pro Tag". Wer nach
  Mitternacht schreibt, schreibt in den neuen Tag. Das ist so gewollt und steht als
  Satz in der Hilfe.
- Frei geschriebene Einträge: `frage_id: null`, `frage: ""`.
- `korrektur`: die eingefügte korrigierte Fassung (leer, solange es keine gibt). Sie
  zählt zur Zeichengrenze nicht mit, hat aber ihre eigene (ebenfalls 3.000).
- Einstellung `teilenMitHinweis` (true/false) merkt sich das Häkchen aus 2.1,
  `teilenAnrede` (`"ti"`/`"vi"`, Standard `"ti"`) die Wahl der Bitte.
- **Nur Tagesdaten, keine Uhrzeit**, wie beim Fortschritt (Datensparsamkeit).
- **Größe:** höchstens **3.000 Zeichen pro Eintrag** (etwa eine Seite; die Seite zeigt
  ab 2.700 einen Restzähler). Ein Jahr mit täglich 500 Zeichen ergibt rund 0,2 MB.
  localStorage fasst je nach Browser etwa 5 MB pro Website, geteilt mit dem
  Lernfortschritt. Das reicht für viele Jahre. Schlägt das Speichern trotzdem fehl
  (`QuotaExceeded`), erscheint dieselbe Warnung wie bei 5.4.

### 5.3 Bearbeiten und Löschen

- **Heute:** Der Eintrag ist immer im Schreibmodus.
- **Ältere Einträge:** öffnen in der **Leseansicht**. Erst „✎ Bearbeiten" macht sie
  änderbar, sonst ändert man beim Durchblättern versehentlich etwas. `geaendert`
  wird aktualisiert. Nachträgliches Korrigieren ist ausdrücklich erwünscht, etwa nach
  einer Grammatik-Lektion: Das *ist* die Korrektur, die das Tagebuch bietet.
- **Einzeln löschen:** „Eintrag löschen" mit **zweistufiger Rückfrage im Button** (wie
  „Alle Karten entfernen" in `lernen-wiederholung.html`, weil In-App-Browser native
  `confirm()`-Dialoge teils unterdrücken). Danach 10 Sekunden lang „Rückgängig".
- **Alles löschen:** auf der Datenschutzseite (siehe 7) und unten auf der
  Tagebuch-Seite im Bereich „Sichern & Löschen".

### 5.4 Automatisch sichern (statt Entwurf)

Es gibt **keinen getrennten Entwurf**. Der Tageseintrag selbst wird laufend gesichert:
- nach jeder Tipp-Pause von etwa 1 Sekunde,
- zusätzlich beim Verlassen der Seite (`visibilitychange` → `hidden`, `pagehide`),
  denn auf dem Handy wird ein Tab oft ohne Vorwarnung beendet.
- Eine Statuszeile unter dem Feld zeigt „✓ Gesichert".
- **Wenn das Speichern scheitert** (privater Modus mit gesperrtem Speicher, voller
  Speicher): deutlich sichtbar „⚠ Dein Browser speichert gerade nicht. Kopiere deinen
  Text, bevor du die Seite schließt." mit Knopf **„Text kopieren"**. Der Text darf
  nie still verloren gehen.
- **Zwei Tabs gleichzeitig:** Das `storage`-Ereignis aktualisiert die Liste im anderen
  Tab. Ein echtes Zusammenführen gleichzeitiger Änderungen gibt es nicht: Die zuletzt
  gesicherte Fassung gilt. (Seltener Fall, für V1 vertretbar.)

---

## 6. Datenverlust

### 6.1 Szenarien

| Situation | Was passiert | Schutz |
|---|---|---|
| Browserdaten / „Websitedaten" gelöscht | Tagebuch weg | Sicherungsdatei |
| Neues Handy, anderer Browser, Laptop statt Handy | Jeder Browser hat seinen **eigenen** Speicher, das Tagebuch ist dort leer | Datei exportieren → übertragen (E-Mail an sich selbst, Cloud, AirDrop) → importieren |
| Privater Modus (Inkognito) | Speichern klappt, aber **beim Schließen ist alles weg** | Hinweis auf der Seite (privater Modus lässt sich nicht zuverlässig erkennen, deshalb als allgemeiner Hinweis im Infobereich) |
| **Safari-7-Tage-Regel** | siehe 6.2 | tägliches Schreiben, Sicherungsdatei |
| Link aus Instagram/Facebook geöffnet | Die Seite läuft im **In-App-Browser** der App mit eigenem Speicher. Das Tagebuch taucht später in Safari/Chrome nicht auf und kann mit der App-Aktualisierung verschwinden | Hinweis „Öffne das Tagebuch in deinem normalen Browser" (Erkennung über den User-Agent, z. B. `Instagram`, `FBAN`). Wichtig, weil LinguaBosna auf Instagram wirbt |
| Speicher knapp (Chrome/Firefox) | Browser dürfen „gewöhnlichen" Website-Speicher bei Platznot räumen, selten | Sicherungsdatei; V2: `navigator.storage.persist()` |

### 6.2 Die Safari-Regel (geprüft)

Seit Safari 13.1 (März 2020) löscht WebKit **allen per Skript geschriebenen Speicher
einer Website**, also auch localStorage, wenn man die Website an **7 Tagen, an denen
man Safari benutzt**, nicht besucht und dort nichts angeklickt hat. Es zählen
Safari-Nutzungstage, nicht Kalendertage.
- **Für tägliche Schreiber unkritisch:** Jeder Besuch mit Interaktion setzt die Uhr
  zurück.
- **Gefährlich ist die Pause:** Urlaub, Krankheit, zwei Wochen Lernpause bei täglicher
  Safari-Nutzung, und das Tagebuch ist weg. Das betrifft übrigens **heute schon** den
  Lernfortschritt und den Karteikasten.
- **Ausnahme Home-Bildschirm:** Eine Website, die über „Zum Home-Bildschirm" als App
  abgelegt ist, hat laut WebKit ihren eigenen Tageszähler (gezählt werden nur Tage, an
  denen man diese App benutzt). ⚠ Auf dem iPhone hat diese Home-Bildschirm-App aber
  einen **eigenen Speicher, getrennt von Safari**: Wer umsteigt, muss das Tagebuch
  vorher exportieren und dort importieren. Deshalb erst V2, mit genau dieser Anleitung.
- `navigator.storage.persist()` (Speicher als „dauerhaft" anfordern) gibt es in Safari
  seit Version 17, Safari gewährt es aber nur nach eigenen Kriterien (z. B.
  Home-Bildschirm-App). Ein Fehlerbericht von 2024 meldet, dass Safari 17 die Anfrage
  immer ablehnt. Darauf ist also kein Verlass.

**Folgerung:** Die Sicherungsdatei ist **Pflichtbestandteil von Version 1**, nicht
Kür. Ohne sie wäre jede längere Pause eines iPhone-Nutzers ein Totalverlust.

Quellen: WebKit-Blog „Full Third-Party Cookie Blocking and More" (März 2020) samt
Klarstellung zu Home-Bildschirm-Apps; WebKit-Blog „Updates to Storage Policy"
(Safari 17); WebKit-Bug 271401 (`persist()` liefert in Safari 17 immer false).

### 6.3 Sicherungsdatei: Export und Import

- **„Tagebuch sichern"** erzeugt eine Datei `linguabosna-tagebuch-2026-12-14.json`
  (Blob + Download-Link, ohne Server). Auf dem iPhone landet sie in der Dateien-App
  unter „Downloads", auf Android unter „Downloads".
- **„Aus Datei wiederherstellen"**: Datei auswählen → die Seite liest sie im Browser
  und **führt zusammen**:
  - Tage, die auf dem Gerät fehlen → werden übernommen.
  - Tage, die es auf dem Gerät schon gibt → werden **nie überschrieben**.
  - Rückmeldung: „12 Einträge übernommen, 3 übersprungen (gibt es auf diesem Gerät
    schon)."
  - Dieselbe Vorsicht wie bei `lernen-wiederholung.html`: Ein Fehler beim Import darf
    keine vorhandenen Texte vernichten.
- **Sicherheit beim Import:** Die Datei ist fremder Inhalt. Sie wird geprüft (Datum im
  Format `YYYY-MM-DD`, Text ist Text, höchstens 3.000 Zeichen, unbekannte Felder werden
  ignoriert), und Texte werden **nur mit `textContent` angezeigt, nie mit `innerHTML`**.
  So kann eine manipulierte Datei keinen Code einschleusen, nach demselben Prinzip wie
  `hakenBadge()` in `LB_fortschritt.js`.
- **Sanfte Erinnerung:** Wenn die letzte Sicherung mehr als 14 Tage her ist **und**
  seitdem mindestens 5 neue Einträge entstanden sind: eine Zeile „Du hast 7 Einträge
  seit deiner letzten Sicherung. [Jetzt sichern] [Später]". „Später" schweigt 7 Tage.
  Kein Pop-up, keine Sperre.
- **Hinweis zur Datei:** Sie ist **nicht verschlüsselt**. Wer sie in eine Cloud legt
  oder per E-Mail schickt, sollte das wissen. Steht auch in der Datenschutzerklärung.

### 6.4 Braucht es doch ein Backend? Nein

| Möglichkeit | Vorteil | Nachteil |
|---|---|---|
| Eigener Server | Sync über Geräte | Kosten, Wartung, Sicherheitsverantwortung. Widerspricht der Grundidee der Seite |
| Kostenloser Dienst (Firebase, Supabase …) | Sync ohne eigenen Server | Konto nötig; **Tagebuchtexte, oft von Kindern, auf fremden Servern** (häufig USA); Auftragsverarbeitungsvertrag; Einwilligung Minderjähriger (Art. 8 DSGVO); ein Datenleck wäre der schlimmste denkbare Fall für eine Lernseite; Gratis-Kontingente können sich ändern |
| Sync mit Ende-zu-Ende-Verschlüsselung (Server sieht nur Datensalat) | Datenschutzfreundlich | Braucht trotzdem einen Server; Passwort vergessen = alles weg; deutlich zu komplex |
| **Sicherungsdatei** (gewählt) | Kostenlos, kein Konto, Nutzer behält die Kontrolle, deckt „neues Handy" und „Sicherung" ab | Manuell; kein automatischer Abgleich zwischen Geräten |

Neu bewerten nur, wenn viele Nutzer ausdrücklich nach Geräte-Sync fragen. Dann
käme ausschließlich die Ende-zu-Ende-Variante in Frage.

---

## 7. Datenschutz

### 7.1 Einordnung (keine Rechtsberatung)

- Die Texte bleiben auf dem Gerät, und LinguaBosna erhält sie nie. Eine Verarbeitung
  durch uns im Sinne der DSGVO findet deshalb praktisch nicht statt: Der Browser
  speichert für den Nutzer.
- Das **Speichern auf dem Endgerät** fällt in Deutschland unter **§ 25 TDDDG** (früher
  TTDSG). Ohne Einwilligung ist es zulässig, wenn es für einen vom Nutzer **ausdrücklich
  gewünschten** Dienst unbedingt erforderlich ist. Ein Tagebuch, in das man selbst
  schreibt, ist genau so ein Fall. Ein Cookie-Banner ist deshalb nicht nötig.
- Trotzdem gilt Transparenz: Die Datenschutzseite muss sagen, **was** gespeichert wird
  und **dass die Texte persönlich sein können**.

### 7.2 Änderungen an `LB_93_Datenschutz.html`

1. **Abschnitt 11 (Lernfortschritt):** Der Satz „Es entstehen dabei keine
   personenbezogenen Daten" bleibt für den Lernfortschritt richtig, wird aber auf ihn
   **begrenzt** („Beim Lernfortschritt entstehen …"), damit er nicht so klingt, als gelte
   er für das Tagebuch. Ergänzt wird: „Der Knopf unten löscht nur den Lernfortschritt,
   nicht dein Lern-Tagebuch (siehe Abschnitt 12)."
2. **Neuer Abschnitt 12 „Lern-Tagebuch (lokale Speicherung im Browser)"** (die
   folgenden Abschnitte rücken eine Nummer weiter; Inhaltsverzeichnis anpassen). Inhalt:
   - Gespeichert werden: deine Texte, die jeweils gewählte Leitfrage, das Datum
     (nur der Tag), dein gewähltes Niveau, deine gewählte Sprachform (männlich/weiblich/
     beide) und das Datum deiner letzten Sicherung.
   - **Deine Texte können persönliche Angaben enthalten**, wenn du sie hineinschreibst
     (Namen, Gesundheit, Familie …). Sie bleiben trotzdem ausschließlich auf deinem
     Gerät: keine Übertragung an uns oder Dritte, nicht an die Statistik
     (GoatCounter), nicht in der Adresszeile. **Wir können sie weder einsehen noch
     wiederherstellen.**
   - **Geteilte Geräte:** Jeder, der diesen Browser auf diesem Gerät benutzt, kann das
     Tagebuch lesen. Es gibt keinen Passwortschutz. Für Familien: am besten eigene
     Geräte oder getrennte Browser-Profile; Eltern sollten das mit Kindern besprechen.
   - **Sicherungsdatei:** liegt danach dort, wo du sie speicherst, und ist nicht
     verschlüsselt.
   - **Zur Korrektur teilen:** Nur wenn du auf den Knopf tippst, übergibt die Seite den
     Text an das Teilen-Menü deines Geräts bzw. die Zwischenablage. Wohin er geht,
     entscheidest du (z. B. WhatsApp, E-Mail); dort gelten die Bedingungen dieses Dienstes.
     LinguaBosna selbst überträgt nichts.
   - Gespeichert wird auch die **korrigierte Fassung**, wenn du sie einfügst.
   - **Löschen:** einzelne Einträge auf der Tagebuch-Seite, alles mit dem Knopf hier
     oder über die Website-Daten deines Browsers. Hinweis auf privaten Modus und die
     Safari-Regel (siehe 6.2).
   - **Statuszeile + Knopf „Lern-Tagebuch löschen"** nach dem Muster von Abschnitt 11:
     „Aktuell auf diesem Gerät gespeichert: 14 Tagebuch-Einträge." Zweistufige
     Rückfrage. Davor der Hinweis „Vorher sichern?" mit Link zur Tagebuch-Seite.
     Die Statuszeile nennt **nie** Textinhalte, nur die Anzahl.
3. **Abschnitt 8 (Fehler melden):** Das Formular schickt Seitentitel und Adresse mit.
   Auf der Tagebuch-Seite enthalten beide **nie** Eintragstext (siehe 7.3), deshalb ist
   hier keine Änderung nötig. Ein Satz zur Klarheit ist möglich: „Auf der Tagebuch-Seite
   werden keine Tagebuchtexte mitgeschickt."

### 7.3 Technische Regeln (verbindlich für den Bau)

- Die Seite schreibt **nichts in die Adresszeile**: keine `?`-Parameter, kein `#`, auch
  kein Datum (ein Datum verrät, dass es einen Eintrag gibt). Die Ansicht „Heute /
  Meine Einträge" wechselt nur auf der Seite selbst.
- `document.title` bleibt fest („LinguaBosna – Lern-Tagebuch"), denn das
  Fehlermeldeformular schickt den Titel mit.
- **Keine GoatCounter-Ereignisse** (kein „Eintrag gespeichert"-Zählen). Gezählt wird nur
  der normale Seitenaufruf, wie auf jeder Seite.
- Kein `fetch` außer dem Laden von `tagebuch_data.json`.
- Teilen nur auf ausdrücklichen Klick, nur über `navigator.share` oder die
  Zwischenablage, nie über `mailto:` oder eine URL mit Text.
- Die Plakette auf der Lernen-Übersicht zeigt **nur** „Heute geschrieben ✓", nie einen
  Textauszug. Wer am Familien-PC die Übersicht öffnet, sieht so keinen Inhalt.
- Eintragstext wird überall nur mit `textContent` ausgegeben.

**Bewusst nicht in V1:** ein PIN-/Passwortschutz. Ohne Verschlüsselung wäre er nur ein
Sichtschutz (über die Browser-Entwicklerwerkzeuge bliebe alles lesbar). Mit
Verschlüsselung (WebCrypto) gilt: PIN vergessen = Tagebuch weg. Das wäre eine eigene,
spätere Entscheidung (siehe 10).

---

## 8. Rückblick und Motivation

- **Zähler** (oben auf „Meine Einträge" und klein unter dem Schreibfeld):
  „14 Einträge · 3 in dieser Woche". Es gibt **keine Serie**, kein „Serie gerissen!", keine
  roten Markierungen für leere Tage. Eine Pause wird nie bestraft.
- **Kalender:** Monatsansicht (Mo–So), Schreibtage mit einem goldenen Punkt
  (`--accent`), heute umrandet; ‹ › blättert Monate. Antippen eines Tages öffnet den
  Eintrag. Leere Tage sind einfach leer.
- **Liste:** darunter, neueste zuerst, nach Monaten gruppiert. Je Karte Datum, Frage
  (gekürzt), die ersten ~80 Zeichen; Antippen klappt den ganzen Eintrag auf (Lesen,
  Bearbeiten, Löschen). In 30er-Blöcken aufgebaut („Ältere anzeigen").
- **Kleine Erfolgsmomente ohne Druck:** Nach dem Speichern „15. Eintrag". Bei runden
  Zahlen (10, 25, 50, 100) eine freundliche Zeile, z. B. „10 Einträge auf Bosnisch –
  bravo!". Kein Pop-up.

---

## 9. Einordnung, Name und Dateien

**Name:** Karte und `<h1>`: **Lern-Tagebuch**, Untertitel **„Moj dnevnik – jeden Tag
ein paar Sätze auf Bosnisch"** (`lang="bs"` um „Moj dnevnik").
Karte: Icon `fa-book-open` oder `fa-pen-nib`, Etikett „A1–B2 · Schreiben",
`data-niveau="A1 A2 B1 B2"`. Sie steht **an zweiter Stelle**, direkt hinter „Vokabeln
wiederholen": Beides sind tägliche Routinen. Plakette „Heute geschrieben ✓" nach dem
Muster von `faelligBadge`.

**SEO:** Die Seite wird **indexiert** und steht in der Sitemap (anders als
`lernen-wiederholung.html`). Sie hat genug festen Inhalt für Suchmaschinen: eine
statische Einleitung „So funktioniert's" und drei Beispielfragen im HTML. Ein
mögliches Suchwort ist „Bosnisch schreiben üben". Die persönlichen Inhalte entstehen
erst im Browser.

| Datei | neu/geändert | Inhalt |
|---|---|---|
| `Code/4_Lernen/lernen-tagebuch.html` | neu | Die Seite (Heute · Meine Einträge · Sichern & Löschen) |
| `Code/4_Lernen/tagebuch_data.json` | neu | Leitfragen, Checklisten, Ziel-Satzzahl je Niveau |
| `Code/LB_tagebuch.js` | neu | Speicher-Modul `window.LBTagebuch` (laden/speichern, Einträge, Einstellungen, Export/Import, Zusammenfassung, Alles löschen) |
| `Code/4_Lernen/Style_4_Lernen.css` | geändert | neuer Abschnitt „Tagebuch" (Lernen-Seiten teilen sich diese Datei) |
| `Werkzeuge/test_tagebuch_daten.py` | neu | Prüft die JSON: Pflichtfelder, eindeutige und stabile IDs, `{m\|ž}`-Syntax, jedes Wortbank-Wort in `vokabeln_flat.json`, 30 Fragen je Niveau, Themenmischung (nie zweimal dasselbe Thema hintereinander) |
| `Code/4_Lernen/lernen-uebersicht.html` | geändert | Karte + Plakette |
| `Code/1_Startseite/LB_93_Datenschutz.html` | geändert | Abschnitt 11 angepasst, neuer Abschnitt 12, Lösch-Knopf |
| `Doku/Workflows/WORKFLOW_Lernen.md` | geändert | Statuszeile + Tagebuch-Regeln (wie beim Karteikasten) |
| `CLAUDE.md` | geändert | kurzer Abschnitt „Lern-Tagebuch" (Key, Modul, Datenschutzregeln aus 7.3) |
| `Doku/Status/VOKABEL_BACKLOG.md` | geändert | *dnevnik* (A2) und weitere Lücken aus den Fragen |
| `sitemap.xml` | generiert | `build_sitemap.py` |

**Prüfung beim Bau:** `test_lernen_uebung.py` passt nicht (das Tagebuch hat keine
Start/Übung/Ergebnis-Bildschirme), wie schon bei `lernen-wiederholung.html`.
Stattdessen: `test_seo.py` + `test_usability.py` auf die Seite, `test_tagebuch_daten.py`
auf die JSON, `bosnisch-pruefer` auf Fragen **und** Checklisten, und die Wege im
Browser einzeln durchspielen (erster Besuch, schreiben, neu laden, Tab schließen
während des Tippens, anderer Tag, Bearbeiten, Löschen + Rückgängig, Teilen (Handy und PC),
korrigierte Fassung, Export, Import mit Überschneidung, kaputte Datei importieren, Speicher gesperrt, Mobil 320–900 px).

---

## 10. Umfang und Stufenplan

### Version 1 (alles nötig, bevor die Karte freigeschaltet wird)

Frage des Tages / Andere Frage / Frei schreiben · **Niveaus A1 und A2** mit je 30 Fragen ·
Satzanfang, Beispiel, Wortbank (A1/A2), Wörterbuch- und Grammatik-Link,
Sonderzeichenleiste, Checkliste, Satzzähler · Form-Einstellung · ein Eintrag pro Tag,
Autosicherung, Bearbeiten, Einzel-Löschen mit Rückgängig · Zähler, Kalender, Liste ·
**Zur Korrektur teilen + korrigierte Fassung** ·
**Export/Import + Erinnerung** · Hinweise (privater Modus, In-App-Browser, geteiltes
Gerät) · Datenschutz-Abschnitt + Lösch-Knopf · Karte + Plakette.

⚠ **Wichtig für die Reihenfolge:** Ein Commit auf `main` geht sofort live. Die Seite
wird deshalb **erst in Session 4** in der Lernen-Übersicht verlinkt und in die Sitemap
aufgenommen, zusammen mit dem Datenschutztext. Bis dahin steht sie zwar
technisch unter ihrer Adresse, ist aber nirgends verlinkt und trägt
`noindex` (wird in Session 4 entfernt).

### Bau in 4 Sessions (je eine Session pro Teil, wie in CLAUDE.md gefordert)

| Session | Inhalt | Ergebnis |
|---|---|---|
| **1 · Daten** | `tagebuch_data.json` mit 60 Fragen (A1, A2) + Checklisten + Bitte-Satz fürs Teilen; die Änderungen aus 3.5 (inkl. Prüfung von A2-1b); `test_tagebuch_daten.py`; `bosnisch-pruefer`; Backlog-Einträge | geprüfte Daten, noch keine Seite |
| **2 · Schreiben** | `LB_tagebuch.js` (Speicher, Modell, Autosicherung) + `lernen-tagebuch.html` Ansicht „Heute": Einführung, Frage des Tages, alle Hilfen, Leiste, Form, Checkliste, Fehlerwarnung | man kann schreiben und es bleibt gespeichert (Seite unverlinkt, `noindex`) |
| **3 · Rückblick & Korrektur** | Ansicht „Meine Einträge": Zähler, Kalender, Liste, Bearbeiten, Löschen + Rückgängig; Zur Korrektur teilen, korrigierte Fassung | Tagebuch vollständig nutzbar |
| **4 · Sichern & Freischalten** | Export/Import + Erinnerung, Hinweise, Datenschutzseite, Karte + Plakette, `noindex` raus, Sitemap, WORKFLOW + CLAUDE.md, komplette Browser-Prüfung | **live** |

### Erste Ergänzung: B1 (eine kurze Session, nur Daten) – erledigt am 27.12.2026

30 B1-Fragen (Perfekt, Futur, Dativ; Beispiele B1-1 bis B1-3 aus 3.5 sind schon geprüft),
B1-Checkliste, `bosnisch-pruefer`, Karte auf „A1–B1" erweitern. **Kein Code nötig**, wenn
die Seite in Session 2 die Niveaus aus der JSON liest, statt A1/A2 fest einzubauen.
Das ist eine Bauvorgabe für Session 2.

**Ergebnis:** Kein Code nötig; auf der Tagebuch-Seite wurden nur zwei Niveau-Angaben im Text
nachgezogen. Verteilung: Rückblick 6 · Pläne 4 · Herkunft 3 · Familie 3 · Befinden, Arbeit,
Freizeit, Essen, Wohnen, Feste je 2 · Tagesablauf 1 · Wetter 1. Wörter, die im Bestand fehlen,
stehen in `VOKABEL_BACKLOG.md`.

### Zweite Ergänzung: B2 (nur Daten) – erledigt am 27.12.2026

30 B2-Fragen und eine Checkliste mit 5 Punkten (Konditional-Form, *da* + Präsens im
Gedankenspiel, Enklitika-Kette, Aspekt, Bindewörter), ohne Wortbank, 5–8 Sätze.

**Ergebnis:** Kein Code nötig; auf der Tagebuch-Seite wurden wieder nur zwei Niveau-Angaben im
Text nachgezogen, im Prüfskript kamen die Themen `sprache` und `behoerden` dazu. Verteilung:
Rückblick 5 · Herkunft 4 · Pläne 4 · Arbeit, Familie, Sprache je 3 · Behörden, Befinden je 2 ·
Wohnen, Freizeit, Essen, Feste je 1 (Wetter und Tagesablauf bewusst nicht). Grammatik-Links:
Nebensätze 11 · Konditional I 10 · Aspekt 5 · Enklitika 2 · Passiv 2. Sorgen, Streit und
Zugehörigkeit sind offen gefragt, ohne Krieg oder Politik vorzugeben. Wörter, die im Bestand
fehlen, stehen in `VOKABEL_BACKLOG.md`. Der `bosnisch-pruefer` fand keinen Grammatikfehler; seine
Vorschläge hat Alen am 27.12.2026 übernommen (Ausnahme: *volio bih svadbu* bleibt).
*(to) što* („dass“ nach Gefühl oder Bewertung) erklärt bisher keine Grammatikseite, nur die
B2-Checkliste.

### Später (V2 und danach)

- **Pools auf 60 Fragen je Niveau** erweitern.
- **„Vor 30 Tagen hast du geschrieben …"**: dieselbe Frage im Vergleich.
- **Unterschiede zur korrigierten Fassung farbig markieren** (Wort-für-Wort-Vergleich).
- **Export als lesbarer Text / Druckansicht** (z. B. für Lehrer oder zum Ausdrucken).
- **`navigator.storage.persist()`** und **Anleitung „Zum Home-Bildschirm"** (mit dem
  Umzugs-Hinweis aus 6.2).
- Wortbank-Wort antippen → „in den Karteikasten" (Brücke zu `LBFortschritt`).
- Suche in eigenen Einträgen, Wortzähler gesamt.
- Optionaler Sichtschutz/Verschlüsselung mit PIN (siehe 7.3), nur nach eigener
  Abwägung.
- „Pitanje dana" als wiederkehrendes Instagram-Format.

---

## 11. Offene Punkte

1. ~~Die drei ⚠ aus 3.5~~ – entschieden am 14.12.2026 (Empfehlungen übernommen). Die
   neue Schul-Frage A2-1b hat der `bosnisch-pruefer` in Session 1 ohne Befund geprüft.
2. ~~Checklisten-Texte und Bitte-Satz~~ – in Session 1 geprüft, alle 17 Hinweise am
   16.12.2026 übernommen (u. a. Bitte in ti- und Vi-Fassung, siehe 2.1; *Bajram* als
   Feiertagsname groß).
3. ~~**Icon** der Karte (`fa-book-open` oder `fa-pen-nib`)~~ – in Session 4 `fa-book-open`
   (aufgeschlagenes Heft; `fa-pen-nib` wirkt eher nach Grafik/Design).
4. **GoatCounter und Adressen mit `?q=`:** Unabhängig vom Tagebuch klären, ob
   GoatCounter bei der Wörterbuch-Seite die Suchparameter mitzählt. Wenn ja, landen
   Suchwörter in der Statistik. Das Tagebuch selbst ist davon nicht betroffen (7.3), der
   Wörterbuch-Link aus dem Tagebuch übergibt nie eigenen Text.
5. **Safari-Regel trifft schon heute den Lernfortschritt** (Haken, Karteikasten). Ein
   Export für `linguabosna.fortschritt` wäre eine eigene, spätere Aufgabe. Das Modul
   aus Session 4 ließe sich dafür wiederverwenden.
6. **Rechtliche Einordnung (7.1)** ist eine Einschätzung, keine Rechtsberatung. Wer
   ganz sichergehen will, lässt den neuen Datenschutz-Abschnitt einmal gegenlesen.
