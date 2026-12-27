/* ============================================================
   LB_fortschritt.js — Lernfortschritt von LinguaBosna
   ------------------------------------------------------------
   Merkt sich LOKAL im Browser, welche Vokabelkapitel geübt und
   welche Grammatikthemen gelesen/abgeschlossen wurden.

   Grundsätze:
   • Kein Backend, kein Cookie — nur localStorage des Besuchers.
     Die Daten verlassen das Gerät nie und werden nirgends gesendet.
   • JEDER Zugriff steckt in try/catch. Im privaten Modus oder bei
     abgeschaltetem Speicher wirft localStorage eine Ausnahme — dann
     verhält sich die Seite exakt so wie vor diesem Modul.
   • Ohne gespeicherte Daten wird NICHTS angezeigt und NICHTS verändert.

   Eingebunden wird die Datei von LB_main.js, läuft also auf jeder Seite.

   ------------------------------------------------------------
   DATENMODELL (ein einziger localStorage-Key)

   Key: "linguabosna.fortschritt"

   {
     "version": 4,
     "vokabeln": {
       "12": {                        // Schlüssel = Kapitelnummer
         "name": "Zahlen & Mengen",   // Gegenprobe, s. u.
         "zuletzt": "2026-08-31",     // ISO-Datum, ohne Uhrzeit
         "durchgaenge": 3             // abgeschlossene Lerneinheiten
       }
     },
     "grammatik": {
       "grammatik-perfekt.html": {    // Schlüssel = Dateiname
         "gelesen": true,
         "zuletzt": "2026-08-31",
         "quiz": { "punkte": 8, "max": 10, "am": "2026-08-31" }
       }
     },
     "wiederholung": {                // seit Version 2: Leitner-Boxen
       "12|kuća": {                   // Schlüssel = "Kapitel|bosnische Form"
         "box": 1,                    // 1, 2 oder 3
         "zuletzt": "2026-08-31",     // wann zuletzt beantwortet
         "faellig": "2026-09-01"      // ab wann wieder dran
       }
     }
   }

   Warum steht bei den Vokabeln der Kapitelname mit drin?
   Kapitelnummern sind im Projekt schon zweimal global verschoben
   worden (August und November 2026). Ohne Gegenprobe würde ein
   gespeichertes "Kapitel 12 geübt" nach so einer Verschiebung am
   falschen Kapitel kleben. Stimmt der Name nicht mehr, wird der
   Eintrag ignoriert — lieber ein stiller Reset als eine falsche Anzeige.

   Kapitelnummern-Umzug (Schema-Version 3, November 2026)
   Im November 2026 wurden die Vokabelkapitel nach Niveau neu nummeriert
   (89 Kapitel bekamen eine neue Nummer, siehe build_kapitelnummern.py).
   Damit Besucher ihren Fortschritt behalten, rechnet migrieren() Stände
   der Version 1/2 einmalig mit der Tabelle KAPITEL_UMNUMMERIERUNG um —
   sowohl die "geübt"-Einträge als auch die Nummer vor dem "|" in den
   Karteikasten-Schlüsseln. Danach steht der Stand als Version 3 im
   Speicher. Wer vor der Umnummerierung geübt hat, behält also seine
   Haken und seinen Karteikasten. (Der Kapitelname bleibt als
   Gegenprobe erhalten und passt nach dem Umzug wieder zur Nummer.)
   Für künftige Umnummerierungen gilt: entweder eine neue Tabelle samt
   Version 4 ergänzen oder den stillen Reset bewusst in Kauf nehmen.

   Karten-Umzug (Schema-Version 4, Dezember 2026)
   Wird EINE Vokabel in ein anderes Kapitel verschoben, ändert sich ihr
   Karteikasten-Schlüssel ("57|vjerovati" → "59|vjerovati"). Ohne Umzug
   fände der Trainer den alten Schlüssel nicht mehr auf und würfe die
   Karte über kartenAufraeumen() weg — der Lernstand dieser Karte wäre
   verloren. Deshalb zieht migrieren() Stände der Version < 4 einmalig
   mit der Tabelle KARTEN_UMZUG_V4 um (alter Schlüssel → neuer Schlüssel,
   Box und Datum bleiben unverändert). Das Kapitel-"geübt" ist davon
   nicht betroffen, es zählt je Kapitel und nicht je Karte.
   Für weitere Einzelumzüge: neue Tabelle (KARTEN_UMZUG_V5 …) samt
   SCHEMA_VERSION + 1 ergänzen — die alte Tabelle nie ändern, sonst
   greift sie bei Ständen, die sie schon durchlaufen haben, nicht mehr.

   Karten-Zusammenlegung (Schema-Version 5, Dezember 2026)
   In "Konnektoren & Redemittel" (Kapitel 61) wurden gleichbedeutende
   Wörter zu EINER Vokabel zusammengefasst ("iako / mada / premda").
   Damit entstehen neue Karteikasten-Schlüssel. migrieren() führt die
   alten Karten einmalig nach KARTEN_ZUSAMMENLEGUNG_V5 zusammen. Die
   neue Karte übernimmt den schwächsten Stand: niedrigste Box, früheste
   Fälligkeit — lieber einmal zu oft abfragen als zu selten.
   Schema-Version 6 macht dasselbe für "Akademische Redemittel"
   (Kapitel 114, Tabelle KARTEN_ZUSAMMENLEGUNG_V6).

   Warum "max" beim Quiz und nicht fest 10?
   Die meisten Grammatikseiten haben 10 Fragen, grammatik-alphabet.html
   aber nur 5. Gespeichert wird das jeweils BESTE Ergebnis.

   ------------------------------------------------------------
   WIEDERHOLUNG (Leitner-Boxen, seit Schema-Version 2)

   Drei Karteikästen. Jede Vokabel IM Karteikasten liegt in genau einem:

     Box 1 = sitzt noch nicht  → wieder fällig nach 1 Tag
     Box 2 = ganz gut          → wieder fällig nach 3 Tagen
     Box 3 = sitzt             → wieder fällig nach 7 Tagen

   IM KARTEIKASTEN LANDET NUR, WAS NICHT GEWUSST WURDE (seit Oktober 2026):
   Eine Vokabel kommt erst durch eine FALSCHE Antwort hinein, und zwar in
   Box 1. Wer eine Vokabel auf Anhieb richtig hat, bekommt dafür keine
   Karte — der Kasten soll zeigen, was noch Wiederholung braucht, nicht
   alles, was man je geübt hat. (Vorher kam jede beantwortete Vokabel
   hinein, richtige sofort in Box 2.) Karten, die schon im Kasten liegen,
   werden durch richtige Antworten wie folgt weitergeschoben:

   Falsch  → immer zurück auf Box 1 (auch eine neue Karte startet dort).
   Richtig → eine Box weiter — aber NUR, wenn die Karte schon im Kasten
             liegt. Eine unbekannte Karte bleibt draußen.
   Richtig in Box 3 → die Karte SCHEIDET AUS dem Kasten aus: Sie gilt als
             gelernt und wird gelöscht (seit Oktober 2026). Ohne das würde
             Box 3 nur wachsen und jede Karte bis in alle Ewigkeit alle
             7 Tage wiederkommen. Wer sie später wieder vergisst, legt sie
             mit einer falschen Antwort ganz normal neu in Box 1 an.
   Aufsteigen — und damit auch Ausscheiden — darf eine Karte höchstens
   EINMAL PRO TAG. Anders gesagt:
   FALSCH SCHLÄGT RICHTIG AM SELBEN TAG — wer eine Karte heute einmal
   falsch hatte, behält sie heute in Box 1 und sieht sie morgen wieder.
   Ohne diese Regel würde "nur falsche Karten wiederholen" direkt im
   Anschluss jede Karte hochstufen, obwohl die Antwort gerade erst zu
   sehen war. Das ist der Grund, warum der Ergebnisbildschirm des
   Trainers "X von Y Karten liegen jetzt in Box 1" schreibt und nicht
   einfach die falschen Antworten zählt.

   Fällig ist eine Karte, wenn ihr "faellig"-Datum <= heute ist.
   Beide Daten sind reine Tagesdaten (wie überall in dieser Datei),
   deshalb genügt ein String-Vergleich.

   Der Schlüssel "Kapitel|bosnische Form" wird vom Aufrufer gebaut
   (siehe cardKey() in vokabeltrainer.html); Aspektpaare zählen als
   EINE Karte und stehen als "raditi / uraditi" darin. Ändert sich die
   Kapitelnummerierung, findet der Trainer den Schlüssel nicht mehr
   auf und räumt ihn über kartenAufraeumen() weg — dieselbe Idee wie
   die Namens-Gegenprobe bei den Vokabelkapiteln oben.

   Die Versionsnummer erlaubt spätere Schema-Änderungen: dann wird
   SCHEMA_VERSION erhöht und in migrieren() der Umbau ergänzt.
   ============================================================ */

(function () {
  'use strict';

  // ── Konstanten ────────────────────────────────────────────
  var SPEICHER_KEY   = 'linguabosna.fortschritt';
  var SCHEMA_VERSION = 6;

  // Alte Kapitelnummer → neue Kapitelnummer (Umnummerierung November 2026,
  // nach Niveau sortiert: A1 1–22, A2 23–48, B1 49–84, B2 85–106,
  // C1 107–120, C2 121–130). Nur die 89 Kapitel, deren Nummer sich
  // geändert hat — alles, was hier fehlt (1–39 und 129/130), blieb gleich.
  // Wird ausschließlich von migrieren() für Stände der Version < 3 benutzt.
  var KAPITEL_UMNUMMERIERUNG = {
    40: 49, 41: 50, 42: 51, 43: 52, 44: 53, 45: 54, 46: 55, 47: 56,
    48: 57, 49: 58, 50: 59, 51: 60, 52: 61, 53: 62, 54: 63, 55: 64,
    56: 65, 57: 66, 58: 67, 59: 68, 60: 69, 61: 70, 62: 71, 63: 72,
    64: 85, 65: 86, 66: 87, 67: 88, 68: 89, 69: 90, 70: 91, 71: 92,
    72: 93, 73: 94, 74: 95, 75: 96, 76: 97, 77: 98, 78: 99, 79: 100,
    80: 107, 81: 108, 82: 109, 83: 110, 84: 111, 85: 112, 86: 113, 87: 114,
    88: 115, 89: 116, 90: 121, 91: 122, 92: 123, 93: 124, 94: 125, 95: 126,
    96: 127, 97: 128, 98: 40, 99: 41, 100: 42, 101: 43, 102: 73, 103: 74,
    104: 75, 105: 76, 106: 77, 107: 78, 108: 44, 109: 101, 110: 117, 111: 45,
    112: 46, 113: 47, 114: 48, 115: 79, 116: 80, 117: 81, 118: 82, 119: 83,
    120: 84, 121: 102, 122: 103, 123: 104, 124: 105, 125: 106, 126: 118, 127: 119,
    128: 120
  };

  // Einzelne Karten, die in ein anderes Kapitel gezogen sind
  // (Dezember 2026): alter Karteikasten-Schlüssel → neuer Schlüssel.
  // Die Nummern gelten im Stand NACH dem Kapitelnummern-Umzug (Version 3),
  // also in der heutigen Nummerierung.
  //   vjerovati: "Persönlichkeit & Charakter" (57) → "Meinung & Diskussion 1" (59),
  //   damit in Kapitel 57 Platz für samopouzdan wurde (Kapitelgrenze: 35).
  // Wird ausschließlich von migrieren() für Stände der Version < 4 benutzt.
  var KARTEN_UMZUG_V4 = {
    '57|vjerovati': '59|vjerovati'
  };

  // Mehrere Karten, die zu einer Vokabel zusammengefasst wurden
  // (Dezember 2026): neuer Karteikasten-Schlüssel → alte Schlüssel.
  // Wird ausschließlich von migrieren() für Stände der Version < 5 benutzt.
  var KARTEN_ZUSAMMENLEGUNG_V5 = {
    '61|jer / zato što':           ['61|jer', '61|zato što'],
    '61|pošto / budući da':        ['61|pošto', '61|budući da'],
    '61|zato / zbog toga / stoga': ['61|zato', '61|zbog toga', '61|stoga'],
    '61|iako / mada / premda':     ['61|iako', '61|mada', '61|premda'],
    '61|osim toga / pored toga':   ['61|osim toga', '61|pored toga'],
    '61|zatim / nakon toga':       ['61|zatim', '61|nakon toga'],
    '61|zapravo / u stvari':       ['61|zapravo', '61|ustvari']
  };

  // Dasselbe für "Akademische Redemittel" — eigene Tabelle, weil Version 5
  // schon veröffentlicht war. Nur für Stände der Version < 6.
  var KARTEN_ZUSAMMENLEGUNG_V6 = {
    '114|bez sumnje / nesumnjivo':          ['114|bez sumnje', '114|nesumnjivo'],
    '114|u krajnjoj liniji / u konačnici':  ['114|u krajnjoj liniji', '114|u konačnici']
  };

  // Ab diesem Anteil richtiger Antworten gilt ein Grammatik-Quiz
  // als bestanden (0.7 = 70 %, also z. B. 7 von 10).
  var QUIZ_SCHWELLE = 0.7;

  // Leitner-Boxen: Box-Nummer → Abstand in Tagen bis zur Wiedervorlage.
  // Hier (und nur hier) werden die Intervalle festgelegt.
  var BOX_INTERVALL = { 1: 1, 2: 3, 3: 7 };
  var MAX_BOX       = 3;


  /* ==========================================================
     1. SPEICHER-GRUNDLAGEN
     ========================================================== */

  // Frisches, leeres Modell — auch der Rückfallwert, wenn der
  // Speicher nicht lesbar ist. So arbeitet der Rest des Codes
  // immer mit einem gültigen Objekt und muss nie auf null prüfen.
  function leeresModell() {
    return { version: SCHEMA_VERSION, vokabeln: {}, grammatik: {}, wiederholung: {} };
  }

  // Ist localStorage überhaupt benutzbar? (Privater Modus, iOS mit
  // gesperrtem Speicher, Browser-Einstellung …) Wir probieren es
  // einmal aus und merken uns das Ergebnis.
  var speicherOk = null;
  function verfuegbar() {
    if (speicherOk !== null) return speicherOk;
    try {
      var probe = '__lb_probe__';
      window.localStorage.setItem(probe, '1');
      window.localStorage.removeItem(probe);
      speicherOk = true;
    } catch (e) {
      speicherOk = false;
    }
    return speicherOk;
  }

  // Gespeicherten Stand lesen. Liefert IMMER ein gültiges Objekt.
  function laden() {
    if (!verfuegbar()) return leeresModell();
    try {
      var roh = window.localStorage.getItem(SPEICHER_KEY);
      if (!roh) return leeresModell();

      var daten = JSON.parse(roh);
      if (!daten || typeof daten !== 'object') return leeresModell();

      var vorher = Number(daten.version) || 1;   // fehlend/kaputt = ganz alt
      var stand  = migrieren(daten);

      // Wurde gerade umgebaut, den neuen Stand sofort ablegen — so
      // passiert der Umzug genau einmal und nicht bei jedem Lesen neu.
      if (vorher < SCHEMA_VERSION) speichern(stand);
      return stand;
    } catch (e) {
      // Kaputtes JSON o. Ä. — lieber neu anfangen als abstürzen.
      return leeresModell();
    }
  }

  // Stand zurückschreiben. Gibt true/false zurück, damit Aufrufer
  // reagieren können (z. B. der Löschen-Button auf der Datenschutzseite).
  function speichern(daten) {
    if (!verfuegbar()) return false;
    try {
      daten.version = SCHEMA_VERSION;
      window.localStorage.setItem(SPEICHER_KEY, JSON.stringify(daten));
      return true;
    } catch (e) {
      // Kann auch bei vollem Speicher (QuotaExceeded) passieren.
      return false;
    }
  }

  // Eine alte Kapitelnummer (Zahl oder Text) in die neue umrechnen.
  // Liefert immer einen Text, denn Objekt-Schlüssel sind Texte.
  // Nummern, die nicht in der Tabelle stehen (1–39, 129/130 oder
  // Unsinn wie "abc"), bleiben unverändert.
  function neueKapitelnummer(alt) {
    var n = Number(alt);
    if (Object.prototype.hasOwnProperty.call(KAPITEL_UMNUMMERIERUNG, n)) {
      return String(KAPITEL_UMNUMMERIERUNG[n]);
    }
    return String(alt);
  }

  // Version 2 → 3: Kapitelnummern auf die Nummerierung nach Niveau umziehen.
  // WICHTIG: Es wird je ein NEUES Objekt aufgebaut statt Schlüssel im alten
  // umzubenennen. Sonst würde z. B. erst 40 → 49 und danach 49 → 58
  // greifen, und der Eintrag landete beim falschen Kapitel.
  function kapitelnummernUmziehen(daten) {
    // "geübt"-Einträge: Schlüssel = Kapitelnummer
    var vokabeln = {};
    Object.keys(daten.vokabeln).forEach(function (k) {
      vokabeln[neueKapitelnummer(k)] = daten.vokabeln[k];
    });
    daten.vokabeln = vokabeln;

    // Karteikasten: Schlüssel = "Kapitel|bosnische Form". Nur der Teil vor
    // dem ersten "|" ist die Nummer; die Form bleibt, wie sie ist.
    var karten = {};
    Object.keys(daten.wiederholung).forEach(function (k) {
      var pos = k.indexOf('|');
      var neu = pos < 0 ? k : neueKapitelnummer(k.slice(0, pos)) + k.slice(pos);
      karten[neu] = daten.wiederholung[k];
    });
    daten.wiederholung = karten;
  }

  // Version 3 → 4: einzelne Karten in andere Kapitel verschoben, ihre
  // Karteikasten-Schlüssel mitnehmen (Tabelle KARTEN_UMZUG_V4). Box und
  // Datum bleiben, nur der Schlüssel ändert sich. Läuft gefahrlos mehrfach:
  // ein schon umgezogener Stand enthält den alten Schlüssel nicht mehr.
  function kartenUmziehen(daten) {
    Object.keys(KARTEN_UMZUG_V4).forEach(function (alt) {
      if (!Object.prototype.hasOwnProperty.call(daten.wiederholung, alt)) return;
      var neu = KARTEN_UMZUG_V4[alt];
      // Läge unter dem neuen Schlüssel schon etwas (sollte nicht vorkommen),
      // bleibt dieser Stand erhalten und nur der alte Schlüssel verschwindet.
      if (!Object.prototype.hasOwnProperty.call(daten.wiederholung, neu)) {
        daten.wiederholung[neu] = daten.wiederholung[alt];
      }
      delete daten.wiederholung[alt];
    });
  }

  // Version 4 → 5 und 5 → 6: mehrere Karten zu einer zusammenführen (Tabellen
  // KARTEN_ZUSAMMENLEGUNG_V5 / _V6). Gibt es zu keiner der alten Karten einen
  // Eintrag, wird nichts angelegt. Sonst gilt je Feld der vorsichtigste
  // Wert: niedrigste Box, früheste Fälligkeit, jüngstes "zuletzt geübt".
  // Läuft gefahrlos mehrfach, weil die alten Schlüssel danach fehlen.
  function kartenZusammenlegen(daten, tabelle) {
    Object.keys(tabelle).forEach(function (neu) {
      var alte    = tabelle[neu];
      var gemerkt = null;

      alte.concat(neu).forEach(function (k) {
        var e = daten.wiederholung[k];
        if (!e || typeof e !== 'object') return;
        if (!gemerkt) {
          gemerkt = { box: e.box || 1, zuletzt: e.zuletzt || '', faellig: e.faellig || '' };
          return;
        }
        gemerkt.box = Math.min(gemerkt.box, e.box || 1);
        if ((e.zuletzt || '') > gemerkt.zuletzt) gemerkt.zuletzt = e.zuletzt;
        // Fehlt ein Datum, gilt die Karte als sofort fällig ('' bleibt stehen).
        if ((e.faellig || '') < gemerkt.faellig) gemerkt.faellig = e.faellig || '';
      });

      alte.forEach(function (k) { delete daten.wiederholung[k]; });
      if (gemerkt) daten.wiederholung[neu] = gemerkt;
    });
  }

  // Alten Stand auf das aktuelle Schema bringen.
  // Version 1 → 2: Es kam nur das Unterobjekt "wiederholung" dazu —
  //   nichts muss umgerechnet werden, es genügt, die Unterobjekte
  //   notfalls anzulegen (das deckt Version 1 mit ab).
  // Version 2 → 3: Kapitelnummern-Umzug, siehe kapitelnummernUmziehen().
  // Version 3 → 4: Karten-Umzug, siehe kartenUmziehen(). Die Reihenfolge
  //   zählt: Stände < 3 bekommen ZUERST die neuen Kapitelnummern, DANN greift
  //   die Umzugstabelle (sie ist in der neuen Nummerierung geschrieben).
  // Version 4 → 5 → 6: Karten-Zusammenlegungen, siehe kartenZusammenlegen().
  function migrieren(daten) {
    var vorher = Number(daten.version) || 1;   // fehlend/kaputt = ganz alt

    if (!daten.vokabeln     || typeof daten.vokabeln     !== 'object') daten.vokabeln     = {};
    if (!daten.grammatik    || typeof daten.grammatik    !== 'object') daten.grammatik    = {};
    if (!daten.wiederholung || typeof daten.wiederholung !== 'object') daten.wiederholung = {};

    // Nur Stände VOR Version 3 tragen noch die alten Kapitelnummern.
    // Version-3-Stände nie anfassen, sonst würde doppelt umgezogen.
    if (vorher < 3) kapitelnummernUmziehen(daten);

    // Einzelne verschobene Karten (Version < 4) mitnehmen.
    if (vorher < 4) kartenUmziehen(daten);

    // Zusammengefasste Vokabeln (Version < 5): Karten zusammenführen.
    if (vorher < 5) kartenZusammenlegen(daten, KARTEN_ZUSAMMENLEGUNG_V5);
    if (vorher < 6) kartenZusammenlegen(daten, KARTEN_ZUSAMMENLEGUNG_V6);

    daten.version = SCHEMA_VERSION;
    return daten;
  }

  // Heutiges Datum als "YYYY-MM-DD" (lokale Zeit, ohne Uhrzeit).
  function heute() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var t = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + t;
  }

  // "2026-08-31" → "31.08.2026" (nur für Tooltips)
  function datumDE(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? m[3] + '.' + m[2] + '.' + m[1] : '';
  }

  // "2026-08-31" + 3 Tage → "2026-09-03".
  // Wir rechnen absichtlich mit einem Date-Objekt statt auf den Zahlen
  // herumzurechnen: setDate() kennt Monatslängen und Schaltjahre.
  // Die Uhrzeit 12:00 vermeidet Sprünge über die Sommerzeit-Umstellung.
  function tagePlus(iso, tage) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return heute();
    var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
    d.setDate(d.getDate() + tage);
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var tt = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + mm + '-' + tt;
  }


  /* ==========================================================
     2. SCHREIBEN & LESEN (öffentliche Funktionen)
     ========================================================== */

  // Eine abgeschlossene Lerneinheit im Vokabeltrainer verbuchen.
  // kapitelname ist optional, sollte aber mitgegeben werden — er
  // dient als Gegenprobe gegen verschobene Kapitelnummern.
  function vokabelDurchgang(kapitel, kapitelname) {
    var key   = String(kapitel);
    var daten = laden();
    var alt   = daten.vokabeln[key];

    // Passt der gespeicherte Name nicht mehr zum Kapitel, wurde die
    // Nummer neu vergeben → alten Zählerstand verwerfen.
    if (alt && alt.name && kapitelname && alt.name !== kapitelname) {
      alt = null;
    }

    daten.vokabeln[key] = {
      name:        kapitelname || (alt && alt.name) || '',
      zuletzt:     heute(),
      durchgaenge: ((alt && alt.durchgaenge) || 0) + 1
    };
    return speichern(daten);
  }

  // Gespeicherten Stand eines Vokabelkapitels holen.
  // kapitelname optional: stimmt er nicht überein, wird null
  // geliefert (Kapitelnummer wurde offenbar neu vergeben).
  function vokabelStatus(kapitel, kapitelname) {
    var eintrag = laden().vokabeln[String(kapitel)];
    if (!eintrag) return null;
    if (eintrag.name && kapitelname && eintrag.name !== kapitelname) return null;
    return eintrag;
  }

  // Grammatikthema als gelesen markieren.
  function grammatikGelesen(datei) {
    var daten   = laden();
    var eintrag = daten.grammatik[datei] || {};
    eintrag.gelesen = true;
    eintrag.zuletzt = heute();
    daten.grammatik[datei] = eintrag;
    return speichern(daten);
  }

  // Quiz-Ergebnis eines Grammatikthemas verbuchen.
  // Gespeichert wird nur das BESTE Ergebnis (nach Prozentanteil),
  // damit eine misslungene Wiederholung nichts kaputtmacht.
  function grammatikQuiz(datei, punkte, max) {
    if (!max || max < 1) return false;

    var daten   = laden();
    var eintrag = daten.grammatik[datei] || {};
    var alt     = eintrag.quiz;
    var neuPct  = punkte / max;

    if (!alt || !alt.max || neuPct > (alt.punkte / alt.max)) {
      eintrag.quiz = { punkte: punkte, max: max, am: heute() };
    }
    eintrag.gelesen = true;      // wer das Quiz macht, hat die Seite gesehen
    eintrag.zuletzt = heute();
    daten.grammatik[datei] = eintrag;
    return speichern(daten);
  }

  function grammatikStatus(datei) {
    return laden().grammatik[datei] || null;
  }

  // Gilt das Quiz eines Themas als bestanden?
  function quizBestanden(eintrag) {
    return !!(eintrag && eintrag.quiz && eintrag.quiz.max &&
              (eintrag.quiz.punkte / eintrag.quiz.max) >= QUIZ_SCHWELLE);
  }

  /* ----------------------------------------------------------
     WIEDERHOLUNG (Leitner-Boxen)
     Die Regeln stehen ausführlich oben im Dateikopf.
     ---------------------------------------------------------- */

  // Eine beantwortete Karte verbuchen.
  //   schluessel: "Kapitel|bosnische Form" (baut der Aufrufer)
  //   richtig:    true/false
  // Rückgabe — drei Fälle, die der Trainer unterscheiden muss:
  //   • null                      → es konnte nichts gespeichert werden
  //                                 (privater Modus, voller Speicher). Der
  //                                 Trainer zeigt dann kein "… in Box 1".
  //   • { box: 0 }                → die Karte liegt NICHT (mehr) im Kasten.
  //                                 Zwei Gründe, beide gewollt: richtig
  //                                 beantwortet und nie im Kasten gewesen
  //                                 (es wird nichts angelegt), oder richtig
  //                                 in Box 3 beantwortet (sie scheidet aus).
  //   • { box, zuletzt, faellig } → die Karte liegt jetzt in Box 1–3.
  function karteAntwort(schluessel, richtig) {
    if (!schluessel) return null;

    // Ohne nutzbaren Speicher gar nicht erst rechnen. Wichtig für den
    // { box: 0 }-Fall unten: der gibt im ersten Zweig zurück, OHNE zu
    // speichern, würde also auch im privaten Modus "Erfolg" melden — dann
    // muss hier null kommen.
    if (!verfuegbar()) return null;

    var daten = laden();
    var alt   = daten.wiederholung[schluessel];
    var heuteIso = heute();
    var box;

    // Richtig und noch nicht im Kasten → nichts anlegen.
    if (richtig && !alt) return { box: 0 };

    if (!richtig) {
      box = 1;                                   // falsch → Box 1 (neu oder zurück)
    } else if (alt.zuletzt === heuteIso) {
      box = alt.box || 1;                        // heute schon aufgestiegen → stehen bleiben
    } else if ((alt.box || 1) >= MAX_BOX) {
      // Richtig in Box 3 → gelernt, Karte verlässt den Kasten. Steht hinter
      // der Heute-Prüfung: eine Karte, die erst heute in Box 3 aufgestiegen
      // ist, scheidet nicht noch am selben Tag aus ("nur falsche Karten
      // wiederholen" würde sie sonst sofort wieder hinauswerfen).
      delete daten.wiederholung[schluessel];
      return speichern(daten) ? { box: 0 } : null;
    } else {
      box = (alt.box || 1) + 1;
    }

    var eintrag = {
      box:     box,
      zuletzt: heuteIso,
      faellig: tagePlus(heuteIso, BOX_INTERVALL[box] || 1)
    };
    daten.wiederholung[schluessel] = eintrag;

    return speichern(daten) ? eintrag : null;
  }

  // Alle Karten, die heute (oder früher) wieder dran sind — als Liste
  // von Schlüsseln. Der Trainer löst sie selbst in Vokabeln auf, denn
  // nur er hat die JSON-Daten.
  function faelligeKarten() {
    var alle = laden().wiederholung;
    var heuteIso = heute();
    var liste = [];
    Object.keys(alle).forEach(function (k) {
      var e = alle[k];
      if (!e) return;
      // Ohne (oder mit kaputtem) Fälligkeitsdatum lieber sofort abfragen.
      if (!e.faellig || e.faellig <= heuteIso) liste.push(k);
    });
    return liste;
  }

  // Kompletter Karteikasten (Schlüssel → Eintrag), z. B. um zu prüfen,
  // welche Schlüssel es überhaupt noch gibt.
  function alleKarten() {
    return laden().wiederholung;
  }

  // Karten wegwerfen, deren Schlüssel es nicht mehr gibt.
  // ACHTUNG: Die übergebene Liste muss ALLE noch gültigen Schlüssel
  // enthalten, nicht nur die gerade fälligen — alles andere wird
  // gelöscht. Aufrufen also nur, wenn die Vokabeldaten wirklich
  // geladen sind (siehe updateDueBanner() im Vokabeltrainer).
  function kartenAufraeumen(gueltigeSchluessel) {
    if (!Array.isArray(gueltigeSchluessel)) return false;

    var behalten = {};
    gueltigeSchluessel.forEach(function (k) { behalten[k] = true; });

    var daten = laden();
    var weg   = Object.keys(daten.wiederholung).filter(function (k) {
      return !behalten[k];
    });
    if (!weg.length) return false;              // nichts zu tun

    weg.forEach(function (k) { delete daten.wiederholung[k]; });
    return speichern(daten);
  }

  // Nur den Karteikasten leeren. Geübte Kapitel, gelesene Grammatikthemen
  // und Quiz-Ergebnisse bleiben erhalten — dafür ist alleLoeschen() da.
  // Gedacht für den Button am Ende von lernen-wiederholung.html, den
  // Besucher brauchen, die ihren Kasten neu anfangen wollen.
  // Rückgabe: true, wenn gespeichert werden konnte.
  function kastenLeeren() {
    if (!verfuegbar()) return false;
    var daten = laden();
    daten.wiederholung = {};
    return speichern(daten);
  }

  // Kurzübersicht — für die Anzeige auf der Datenschutzseite.
  function zusammenfassung() {
    var daten = laden();
    var kapitel = Object.keys(daten.vokabeln);
    var themen  = Object.keys(daten.grammatik);
    var karten  = Object.keys(daten.wiederholung);
    var runden  = 0;
    var quizzes = 0;

    kapitel.forEach(function (k) {
      runden += daten.vokabeln[k].durchgaenge || 0;
    });
    themen.forEach(function (t) {
      if (quizBestanden(daten.grammatik[t])) quizzes++;
    });

    return {
      vokabelkapitel:  kapitel.length,
      durchgaenge:     runden,
      grammatikthemen: themen.length,
      quizBestanden:   quizzes,
      karten:          karten.length,
      faellig:         faelligeKarten().length,
      // "leer" steuert den Löschen-Button auf der Datenschutzseite —
      // deshalb müssen die Wiederholungskarten hier mitzählen, sonst
      // hieße es "nichts gespeichert", obwohl ein Karteikasten da ist.
      leer:            kapitel.length === 0 && themen.length === 0 && karten.length === 0
    };
  }

  // Kompletten Fortschritt löschen (nur unser eigener Key).
  function alleLoeschen() {
    if (!verfuegbar()) return false;
    try {
      window.localStorage.removeItem(SPEICHER_KEY);
      return true;
    } catch (e) {
      return false;
    }
  }


  /* ==========================================================
     3. KLEINE HELFER
     ========================================================== */

  // "/Code/3_Grammatik/Grammatik_B1/grammatik-perfekt.html?x=1"
  //   → "grammatik-perfekt.html"
  function dateiname(pfad) {
    var ohneAnhang = (pfad || '').split('?')[0].split('#')[0];
    var stuecke    = ohneAnhang.split('/');
    try {
      return decodeURIComponent(stuecke[stuecke.length - 1] || '');
    } catch (e) {
      return stuecke[stuecke.length - 1] || '';
    }
  }

  // Kapitelnummer aus einem Link wie "…?kapitel=12" herausziehen.
  function kapitelAusHref(href) {
    var treffer = /[?&]kapitel=(\d+)/.exec(href || '');
    return treffer ? treffer[1] : null;
  }

  // Erst laufen lassen, wenn das DOM steht. Diese Datei wird von
  // LB_main.js nachgeladen und kann daher vor ODER nach dem
  // fertigen DOM ankommen — beide Fälle sind hier abgedeckt.
  function wennDomBereit(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  // Haken-Plakette bauen.
  //   art:   'gelesen' (grau) oder 'geuebt' (grün)
  //   kurz:  Text für Screenreader
  //   titel: Tooltip mit den Details
  // Bewusst ohne innerHTML zusammengesetzt, damit Texte aus dem
  // Speicher niemals als HTML interpretiert werden können.
  function hakenBadge(art, kurz, titel) {
    var span = document.createElement('span');
    span.className = 'lb-haken lb-haken-' + art;
    if (titel) span.setAttribute('title', titel);

    var icon = document.createElement('i');
    icon.className = 'fa-solid fa-check';
    icon.setAttribute('aria-hidden', 'true');

    var sr = document.createElement('span');
    sr.className   = 'lb-sr-only';
    sr.textContent = kurz;

    span.appendChild(icon);
    span.appendChild(sr);
    return span;
  }


  /* ==========================================================
     4. AUTOMATISCHE ERFASSUNG AUF GRAMMATIK-DETAILSEITEN

     Die 38 Grammatikseiten werden NICHT einzeln angefasst. Alle
     benutzen laut WORKFLOW_Grammatikseiten.md dieselben, fest
     eingefrorenen Quiz-IDs (quizContainer, quizResult, resultScore).
     Deshalb genügt dieser eine zentrale Block — und jede künftige
     Seite aus dem Template wird automatisch mit erfasst.
     ========================================================== */

  function initGrammatikSeite() {
    // Nur auf echten Grammatik-Detailseiten arbeiten.
    if (window.location.pathname.indexOf('/Code/3_Grammatik/') === -1) return;

    var datei = dateiname(window.location.pathname);
    if (!/^grammatik-.+\.html$/.test(datei)) return;

    // ── (a) "gelesen" ──────────────────────────────────────
    // Gesetzt, sobald der Übungsteil (Block 5 von 6) ins Bild
    // kommt — wer so weit gescrollt hat, hat die Lektion
    // durchgesehen. Das bloße Öffnen der Seite reicht nicht.
    var quizBox = document.getElementById('quizContainer');
    if (quizBox && window.IntersectionObserver) {
      var io = new IntersectionObserver(function (eintraege) {
        eintraege.forEach(function (e) {
          if (e.isIntersecting) {
            grammatikGelesen(datei);
            io.disconnect();          // einmal genügt
          }
        });
      }, { threshold: 0.2 });
      io.observe(quizBox);
    } else if (quizBox) {
      // Sehr alter Browser ohne IntersectionObserver: dann eben
      // direkt beim Laden markieren.
      grammatikGelesen(datei);
    }

    // ── (b) Quiz-Ergebnis ──────────────────────────────────
    // Die Seiten blenden das Ergebnis ein, indem sie die Klasse
    // "hidden" von #quizResult entfernen. Genau darauf hören wir.
    // Der Punktestand steht als "8 von 10 richtig" in #resultScore.
    var ergebnisBox = document.getElementById('quizResult');
    if (ergebnisBox && window.MutationObserver) {
      var mo = new MutationObserver(function () {
        if (ergebnisBox.classList.contains('hidden')) return;   // wieder versteckt
        var anzeige = document.getElementById('resultScore');
        if (!anzeige) return;
        var m = /(\d+)\s*von\s*(\d+)/.exec(anzeige.textContent || '');
        if (m) {
          grammatikQuiz(datei, parseInt(m[1], 10), parseInt(m[2], 10));
        }
      });
      mo.observe(ergebnisBox, { attributes: true, attributeFilter: ['class'] });
    }
  }


  /* ==========================================================
     5. MARKIERUNG DER KARTEN AUF DEN ÜBERSICHTSSEITEN

     Läuft ebenfalls zentral hier, damit LB_2_Vokabeln.html und
     LB_3_Grammatik.html unverändert bleiben. Ohne gespeicherten
     Fortschritt passiert hier gar nichts.
     ========================================================== */

  // ── Vokabel-Übersicht: Kapitelkarten ──────────────────────
  function markiereVokabelkarten() {
    var karten = document.querySelectorAll('a.vocab-card');
    if (!karten.length) return;

    var daten = laden();

    karten.forEach(function (karte) {
      if (karte.querySelector('.lb-haken')) return;      // schon markiert

      var kapitel = kapitelAusHref(karte.getAttribute('href'));
      if (!kapitel) return;

      var eintrag = daten.vokabeln[kapitel];
      if (!eintrag || !eintrag.durchgaenge) return;      // nie geübt → nichts tun

      // Gegenprobe: Steht hinter der Nummer noch dasselbe Kapitel?
      var titelEl = karte.querySelector('.vocab-card-title');
      var name    = titelEl ? titelEl.textContent.trim() : '';
      if (eintrag.name && name && eintrag.name !== name) return;

      var runden = eintrag.durchgaenge;
      var titel  = 'Zuletzt geübt am ' + datumDE(eintrag.zuletzt) +
                   ' · ' + runden + ' Lerneinheit' + (runden === 1 ? '' : 'en');

      karte.classList.add('lb-geuebt');
      var kreis = karte.querySelector('.vocab-card-icon') || karte;
      kreis.appendChild(hakenBadge('geuebt', 'bereits geübt', titel));
    });
  }

  // ── Grammatik-Übersicht: Themenkarten ─────────────────────
  function markiereGrammatikkarten() {
    var karten = document.querySelectorAll('a.grammar-card');
    if (!karten.length) return;

    var daten = laden();

    karten.forEach(function (karte) {
      if (karte.classList.contains('coming-soon')) return;   // noch nicht fertig
      if (karte.querySelector('.lb-haken')) return;          // schon markiert

      var datei   = dateiname(karte.getAttribute('href'));
      var eintrag = daten.grammatik[datei];
      if (!eintrag) return;

      if (quizBestanden(eintrag)) {
        // Grüner Haken: Quiz mit mindestens 70 % bestanden
        var titel = 'Quiz: ' + eintrag.quiz.punkte + ' von ' + eintrag.quiz.max +
                    ' richtig (' + datumDE(eintrag.quiz.am) + ')';
        karte.classList.add('lb-quiz-ok');
        karte.appendChild(hakenBadge('geuebt', 'Quiz bestanden', titel));

      } else if (eintrag.gelesen) {
        // Grauer Haken: gelesen, Quiz noch offen oder unter 70 %
        var hinweis = 'Zuletzt gelesen am ' + datumDE(eintrag.zuletzt);
        if (eintrag.quiz) {
          hinweis += ' · Quiz: ' + eintrag.quiz.punkte + ' von ' + eintrag.quiz.max;
        }
        karte.classList.add('lb-gelesen');
        karte.appendChild(hakenBadge('gelesen', 'bereits gelesen', hinweis));
      }
    });
  }

  // Beide Übersichten markieren.
  function markiereKarten() {
    markiereVokabelkarten();
    markiereGrammatikkarten();
  }


  /* ==========================================================
     6. START
     ========================================================== */

  wennDomBereit(function () {
    initGrammatikSeite();
    markiereKarten();

    // Die Vokabelkarten entstehen erst, nachdem vokabeln_flat.json
    // geladen ist — je nach Netz also VOR oder NACH dieser Datei.
    // Deshalb zusätzlich beobachten, ob im Kartenbereich etwas
    // Neues auftaucht, und dann erneut markieren. markiereKarten()
    // überspringt bereits markierte Karten, doppelt kann nichts werden.
    var gridWrap = document.getElementById('levelGrids');
    if (gridWrap && window.MutationObserver) {
      new MutationObserver(function () {
        markiereVokabelkarten();
      }).observe(gridWrap, { childList: true, subtree: true });
    }
  });


  /* ==========================================================
     7. ÖFFENTLICHE SCHNITTSTELLE

     Andere Seiten benutzen das Modul über window.LBFortschritt.
     Weil diese Datei von LB_main.js NACHGELADEN wird, kann sie
     beim Ausführen einer Seite noch fehlen. Zwei Muster:

     a) Reaktion auf einen Klick / späteres Ereignis:
          if (window.LBFortschritt) window.LBFortschritt.…

     b) Direkt beim Seitenaufbau (z. B. eine Übersicht anzeigen):
          function wennBereit(fn) {
            if (window.LBFortschritt) fn(window.LBFortschritt);
            else document.addEventListener('lb-fortschritt-bereit',
                   function () { fn(window.LBFortschritt); });
          }
     ========================================================== */

  window.LBFortschritt = {
    verfuegbar:       verfuegbar,
    laden:            laden,
    vokabelDurchgang: vokabelDurchgang,
    vokabelStatus:    vokabelStatus,
    grammatikGelesen: grammatikGelesen,
    grammatikQuiz:    grammatikQuiz,
    grammatikStatus:  grammatikStatus,
    quizBestanden:    quizBestanden,
    zusammenfassung:  zusammenfassung,
    alleLoeschen:     alleLoeschen,
    markiereKarten:   markiereKarten,

    // Wiederholung (Leitner-Boxen)
    karteAntwort:     karteAntwort,
    faelligeKarten:   faelligeKarten,
    alleKarten:       alleKarten,
    kartenAufraeumen: kartenAufraeumen,
    kastenLeeren:     kastenLeeren,
    BOX_INTERVALL:    BOX_INTERVALL
  };

  // Signal für Seiten, die das Modul direkt beim Laden brauchen.
  try {
    document.dispatchEvent(new CustomEvent('lb-fortschritt-bereit'));
  } catch (e) {
    // Sehr alte Browser kennen CustomEvent nicht — window.LBFortschritt
    // steht trotzdem, nur das Ereignis entfällt.
  }

})();
