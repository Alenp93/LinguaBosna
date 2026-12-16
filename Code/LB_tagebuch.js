/* ============================================================
   LB_tagebuch.js — Speicher des Lern-Tagebuchs („Moj dnevnik")
   ------------------------------------------------------------
   Merkt sich LOKAL im Browser die Tagebuch-Einträge und die
   Einstellungen (Niveau, „Meine Form" …) der Seite
   /Code/4_Lernen/lernen-tagebuch.html.

   Grundsätze (siehe Doku/Status/KONZEPT_Tagebuch.md, 5 und 7.3):
   • Kein Backend, kein Cookie — nur localStorage des Besuchers.
     Die Texte verlassen das Gerät nie: kein fetch, kein
     GoatCounter-Ereignis, nichts in der Adresszeile.
   • JEDER Speicherzugriff steckt in try/catch. Im privaten Modus,
     bei gesperrtem oder vollem Speicher wirft localStorage eine
     Ausnahme — dann liefern die Schreib-Funktionen false, und die
     Seite warnt den Lernenden („Text kopieren"). Ein Text darf nie
     STILL verloren gehen.
   • Aufgebaut wie LB_fortschritt.js (verfuegbar(), laden() liefert
     immer ein gültiges Objekt, öffentlich als window.LBTagebuch).

   Unterschiede zu LB_fortschritt.js:
   • Eigener Key "linguabosna.tagebuch". „Lernfortschritt löschen"
     auf der Datenschutzseite entfernt nur "linguabosna.fortschritt";
     wer seinen Vokabelstand zurücksetzt, soll nicht nebenbei Wochen
     an Texten verlieren. Das Tagebuch hat eigenes Löschen
     (alleLoeschen() unten) und eine eigene Schema-Version.
   • Wird NICHT auf jeder Seite geladen (nicht über LB_main.js),
     sondern nur dort, wo es gebraucht wird, als normales
       <script src="/Code/LB_tagebuch.js" defer></script>
     Deshalb steht window.LBTagebuch bei DOMContentLoaded sicher
     bereit — ein Bereit-Ereignis wie beim Fortschritt ist unnötig.

   ------------------------------------------------------------
   DATENMODELL (ein einziger localStorage-Key)

   Key: "linguabosna.tagebuch"

   {
     "version": 1,
     "einstellungen": {
       "niveau": "A2",                  // zuletzt gewähltes Niveau (null = noch keins)
       "form": "beide",                 // "m" (radio sam) · "w" (radila sam) · "beide"
       "letzteSicherung": "2026-12-01", // Datum der letzten Sicherungsdatei (Session 4)
       "sicherungErinnertAm": null,     // wann zuletzt an das Sichern erinnert (Session 4)
       "einfuehrungGesehen": true,      // Einführungskarte schon bestätigt?
       "teilenMitHinweis": true,        // „Hinweis auf LinguaBosna anhängen" (Session 3)
       "teilenAnrede": "ti"             // Bitte beim Teilen: "ti" oder "vi" (Session 3)
     },
     "eintraege": {
       "2026-12-14": {                  // Schlüssel = Tag (lokale Zeit) → ein Eintrag pro Tag
         "text": "Danas je hladno …",   // höchstens MAX_ZEICHEN Zeichen
         "frage_id": "a1-wetter-01",    // null bei „frei geschrieben"
         "frage": "Kakvo je danas vrijeme?", // Fragetext mitgespeichert (s. u.)
         "niveau": "A1",
         "erstellt": "2026-12-14",      // nur Tagesdaten, keine Uhrzeit
         "geaendert": "2026-12-14",
         "korrektur": ""                // korrigierte Fassung (Session 3), eigene Grenze
       }
     }
   }

   Warum steht der Fragetext im Eintrag, obwohl es die frage_id gibt?
   Damit alte Einträge lesbar bleiben, auch wenn eine Frage in
   tagebuch_data.json später geändert oder entfernt wird.

   Warum nur Tagesdaten, keine Uhrzeit? Datensparsamkeit, wie beim
   Lernfortschritt. Wer nach Mitternacht schreibt, schreibt in den
   neuen Tag — das ist so gewollt (Konzept 5.2).

   Ein Eintrag, dessen Text UND korrigierte Fassung leer sind, wird
   nicht aufbewahrt, sondern entfernt: Ein leerer Eintrag soll weder
   im Zähler noch im Kalender auftauchen.

   Session 3 (Rückblick & Korrektur): eintragLoeschen() und
   eintragWiederherstellen() für „Eintrag löschen" + 10 Sekunden
   „Rückgängig"; KEY für das storage-Ereignis (zweiter Tab).
   Export/Import der Sicherungsdatei kommen in Session 4 dazu.
   ============================================================ */

(function () {
  'use strict';

  // ── Konstanten ────────────────────────────────────────────
  var SPEICHER_KEY   = 'linguabosna.tagebuch';
  var SCHEMA_VERSION = 1;

  // Höchstlänge je Text (etwa eine Seite). Gilt für den Eintrag und —
  // getrennt — für die korrigierte Fassung (Konzept 5.2).
  var MAX_ZEICHEN = 3000;

  // Erlaubte Werte der Einstellung „Meine Form".
  var FORMEN = ['m', 'w', 'beide'];

  // Standardwerte der Einstellungen. Fehlt im Speicher ein Wert
  // (z. B. weil er erst in einer späteren Session dazukam), gilt
  // automatisch der Wert von hier.
  function standardEinstellungen() {
    return {
      niveau:              null,     // null = Seite nimmt das erste Niveau aus der JSON
      form:                'beide',
      letzteSicherung:     null,
      sicherungErinnertAm: null,
      einfuehrungGesehen:  false,
      teilenMitHinweis:    true,
      teilenAnrede:        'ti'
    };
  }


  /* ==========================================================
     1. SPEICHER-GRUNDLAGEN
     ========================================================== */

  // Frisches, leeres Modell — auch der Rückfallwert, wenn der
  // Speicher nicht lesbar ist. So arbeitet der Rest des Codes
  // immer mit einem gültigen Objekt und muss nie auf null prüfen.
  function leeresModell() {
    return { version: SCHEMA_VERSION, einstellungen: standardEinstellungen(), eintraege: {} };
  }

  // Ist localStorage überhaupt benutzbar? (Privater Modus, iOS mit
  // gesperrtem Speicher, Browser-Einstellung …) Wir probieren es
  // einmal aus und merken uns das Ergebnis.
  // Achtung: "verfügbar" heißt nur, dass Schreiben grundsätzlich
  // geht. Ein voller Speicher (QuotaExceeded) fällt erst beim echten
  // Speichern auf — deshalb melden alle Schreib-Funktionen true/false.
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
  // Lesen klappt manchmal auch dann, wenn Schreiben gesperrt ist —
  // deshalb hängt laden() bewusst NICHT an verfuegbar(): Ein schon
  // vorhandenes Tagebuch soll auch im Notfall noch angezeigt werden.
  function laden() {
    try {
      var roh = window.localStorage.getItem(SPEICHER_KEY);
      if (!roh) return leeresModell();

      var daten = JSON.parse(roh);
      if (!daten || typeof daten !== 'object') return leeresModell();

      return bereinigen(daten);
    } catch (e) {
      // Kein Zugriff oder kaputtes JSON — lieber leer anfangen als
      // abstürzen. (Gespeichert wird dabei nichts: Der kaputte Stand
      // bleibt liegen, bis der Lernende das nächste Mal schreibt.)
      return leeresModell();
    }
  }

  // Stand zurückschreiben. Gibt true/false zurück, damit die Seite
  // bei einem Fehler sofort warnen kann.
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

  // Einen gelesenen Stand auf das aktuelle Schema bringen und dabei
  // alles Unerwartete aussortieren. Wichtig, weil der Speicher auch
  // von Hand (Entwicklerwerkzeuge) oder später durch einen Import
  // verändert werden kann: Danach arbeitet der Rest des Codes nur
  // noch mit Einträgen, deren Felder den erwarteten Typ haben.
  // Version 1 ist die erste Version — eine echte Migration gibt es
  // noch nicht. Kommt Version 2, wird SCHEMA_VERSION erhöht und hier
  // der Umbau ergänzt (Muster: migrieren() in LB_fortschritt.js).
  function bereinigen(daten) {
    var stand = leeresModell();

    // Einstellungen: nur bekannte Schlüssel übernehmen, mit Typprüfung.
    var e = (daten.einstellungen && typeof daten.einstellungen === 'object') ? daten.einstellungen : {};
    var s = stand.einstellungen;
    if (typeof e.niveau === 'string' && e.niveau)          s.niveau = e.niveau;
    if (FORMEN.indexOf(e.form) !== -1)                     s.form = e.form;
    if (istDatum(e.letzteSicherung))                       s.letzteSicherung = e.letzteSicherung;
    if (istDatum(e.sicherungErinnertAm))                   s.sicherungErinnertAm = e.sicherungErinnertAm;
    if (typeof e.einfuehrungGesehen === 'boolean')         s.einfuehrungGesehen = e.einfuehrungGesehen;
    if (typeof e.teilenMitHinweis === 'boolean')           s.teilenMitHinweis = e.teilenMitHinweis;
    if (e.teilenAnrede === 'ti' || e.teilenAnrede === 'vi') s.teilenAnrede = e.teilenAnrede;

    // Einträge: nur Schlüssel im Format YYYY-MM-DD, nur gültige Einträge.
    var alle = (daten.eintraege && typeof daten.eintraege === 'object') ? daten.eintraege : {};
    Object.keys(alle).forEach(function (tag) {
      if (!istDatum(tag)) return;
      var sauber = eintragBereinigen(alle[tag], tag);
      if (sauber) stand.eintraege[tag] = sauber;
    });

    return stand;
  }

  // Einen einzelnen Eintrag prüfen. Liefert null, wenn er unbrauchbar
  // oder leer ist. Texte werden auf MAX_ZEICHEN gekürzt.
  function eintragBereinigen(roh, tag) {
    if (!roh || typeof roh !== 'object') return null;
    var text      = typeof roh.text === 'string'      ? roh.text.slice(0, MAX_ZEICHEN)      : '';
    var korrektur = typeof roh.korrektur === 'string' ? roh.korrektur.slice(0, MAX_ZEICHEN) : '';
    if (!text.trim() && !korrektur.trim()) return null;

    return {
      text:      text,
      frage_id:  (typeof roh.frage_id === 'string' && roh.frage_id) ? roh.frage_id : null,
      frage:     typeof roh.frage === 'string'  ? roh.frage.slice(0, 300) : '',
      niveau:    typeof roh.niveau === 'string' ? roh.niveau.slice(0, 10) : '',
      erstellt:  istDatum(roh.erstellt)  ? roh.erstellt  : tag,
      geaendert: istDatum(roh.geaendert) ? roh.geaendert : tag,
      korrektur: korrektur
    };
  }


  /* ==========================================================
     2. DATUMS-HELFER (reine Tagesdaten "YYYY-MM-DD")
     ========================================================== */

  // Heutiges Datum als "YYYY-MM-DD" (lokale Zeit, ohne Uhrzeit) —
  // dieselbe Logik wie heute() in LB_fortschritt.js.
  function heute() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var t = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + t;
  }

  // Sieht der Text aus wie ein Tagesdatum "YYYY-MM-DD"?
  function istDatum(text) {
    return typeof text === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(text);
  }

  // "2026-12-14" → Date um 12:00 Uhr (12 Uhr vermeidet Sprünge über
  // die Sommerzeit-Umstellung, wie tagePlus() in LB_fortschritt.js).
  function alsDatum(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0) : null;
  }

  // Montag der Woche, in der der Tag liegt, als "YYYY-MM-DD".
  // Für „3 in dieser Woche" (Woche = Montag bis Sonntag).
  function wochenanfang(iso) {
    var d = alsDatum(iso);
    if (!d) return iso;
    var abstand = (d.getDay() + 6) % 7;        // Mo = 0, Di = 1 … So = 6
    d.setDate(d.getDate() - abstand);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') +
           '-' + String(d.getDate()).padStart(2, '0');
  }


  /* ==========================================================
     3. EINTRÄGE LESEN & SCHREIBEN (öffentliche Funktionen)
     ========================================================== */

  // Eine Kopie des Eintrags eines Tages — oder null, wenn es keinen gibt.
  // Kopie, damit Änderungen der Seite nicht versehentlich am
  // gespeicherten Stand vorbei passieren.
  function eintrag(tag) {
    var e = laden().eintraege[tag || heute()];
    return e ? kopie(e) : null;
  }

  // Alle Einträge als Objekt Tag → Eintrag (Kopie).
  function alleEintraege() {
    return kopie(laden().eintraege);
  }

  // Den Eintrag eines Tages anlegen oder ändern.
  //   tag:   "YYYY-MM-DD" (Standard: heute)
  //   felder: { text, frage_id, frage, niveau, korrektur } — nur die
  //          mitgegebenen Felder werden geändert, der Rest bleibt.
  // Ist danach weder Text noch korrigierte Fassung übrig, wird der
  // Eintrag entfernt (kein leerer Eintrag im Zähler).
  // Rückgabe: true = gesichert, false = Speichern gescheitert.
  function eintragSchreiben(tag, felder) {
    tag = tag || heute();
    if (!istDatum(tag) || !felder || typeof felder !== 'object') return false;
    if (!verfuegbar()) return false;

    var daten = laden();
    var alt   = daten.eintraege[tag];
    var heuteIso = heute();

    var neu = {
      text:      alt ? alt.text      : '',
      frage_id:  alt ? alt.frage_id  : null,
      frage:     alt ? alt.frage     : '',
      niveau:    alt ? alt.niveau    : '',
      erstellt:  alt ? alt.erstellt  : heuteIso,
      geaendert: heuteIso,
      korrektur: alt ? alt.korrektur : ''
    };
    if (felder.hasOwnProperty('text'))      neu.text      = String(felder.text || '');
    if (felder.hasOwnProperty('frage_id'))  neu.frage_id  = felder.frage_id || null;
    if (felder.hasOwnProperty('frage'))     neu.frage     = String(felder.frage || '');
    if (felder.hasOwnProperty('niveau'))    neu.niveau    = String(felder.niveau || '');
    if (felder.hasOwnProperty('korrektur')) neu.korrektur = String(felder.korrektur || '');

    var sauber = eintragBereinigen(neu, tag);
    if (sauber) {
      daten.eintraege[tag] = sauber;
    } else if (alt) {
      delete daten.eintraege[tag];             // alles leer → Eintrag weg
    } else {
      return true;                             // war leer, bleibt leer: nichts zu tun
    }
    return speichern(daten);
  }

  // Den Eintrag eines Tages löschen (Session 3, „Eintrag löschen").
  // Die Seite merkt sich den Eintrag VORHER selbst (eintrag(tag)), damit
  // sie ihn 10 Sekunden lang über eintragWiederherstellen() zurückholen
  // kann — der Speicher selbst kennt keinen Papierkorb.
  // Rückgabe: true = gelöscht (oder gab es gar nicht), false = Speichern
  // gescheitert (dann ist der Eintrag noch da).
  function eintragLoeschen(tag) {
    if (!istDatum(tag)) return false;
    if (!verfuegbar()) return false;
    var daten = laden();
    if (!daten.eintraege.hasOwnProperty(tag)) return true;
    delete daten.eintraege[tag];
    return speichern(daten);
  }

  // Einen gerade gelöschten Eintrag unverändert zurücklegen („Rückgängig").
  // Anders als eintragSchreiben() bleiben dabei ALLE Felder so, wie sie
  // waren — auch "erstellt" und "geaendert".
  // Sicherheitsregel: Gibt es an diesem Tag inzwischen wieder einen Eintrag
  // (z. B. aus einem zweiten Tab), wird NICHTS überschrieben → false.
  // Rückgabe: true = zurückgelegt, false = nicht möglich.
  function eintragWiederherstellen(tag, alt) {
    if (!istDatum(tag)) return false;
    if (!verfuegbar()) return false;
    var daten = laden();
    if (daten.eintraege.hasOwnProperty(tag)) return false;
    var sauber = eintragBereinigen(alt, tag);
    if (!sauber) return false;
    daten.eintraege[tag] = sauber;
    return speichern(daten);
  }


  /* ==========================================================
     4. EINSTELLUNGEN
     ========================================================== */

  // Alle Einstellungen (mit Standardwerten aufgefüllt), als Kopie.
  function einstellungen() {
    return kopie(laden().einstellungen);
  }

  // Einstellungen ändern, z. B. einstellungenSetzen({ form: 'w' }).
  // Unbekannte Schlüssel und ungültige Werte werden ignoriert
  // (bereinigen() sortiert sie aus).
  // Rückgabe: true = gesichert, false = Speichern gescheitert.
  function einstellungenSetzen(teil) {
    if (!teil || typeof teil !== 'object') return false;
    if (!verfuegbar()) return false;
    var daten = laden();
    Object.keys(teil).forEach(function (k) {
      daten.einstellungen[k] = teil[k];
    });
    return speichern(bereinigen(daten));
  }


  /* ==========================================================
     5. ZUSAMMENFASSUNG & LÖSCHEN
     ========================================================== */

  // Kurzübersicht — für den Zähler unter dem Schreibfeld, die
  // Plakette auf der Lernen-Übersicht und die Datenschutzseite.
  // Bewusst NUR Zahlen und Daten, nie ein Textauszug (Konzept 7.3).
  function zusammenfassung() {
    var daten  = laden();
    var tage   = Object.keys(daten.eintraege);
    var heuteIso  = heute();
    var montag    = wochenanfang(heuteIso);
    var woche = 0, korrigiert = 0, seitSicherung = 0;
    var s = daten.einstellungen;

    tage.forEach(function (t) {
      if (t >= montag && t <= heuteIso) woche++;
      if (daten.eintraege[t].korrektur.trim()) korrigiert++;
      // „Neu seit der letzten Sicherung" — für die Erinnerung (Session 4).
      if (!s.letzteSicherung || daten.eintraege[t].geaendert > s.letzteSicherung) seitSicherung++;
    });

    return {
      eintraege:        tage.length,
      dieseWoche:       woche,
      korrigiert:       korrigiert,
      heuteGeschrieben: daten.eintraege.hasOwnProperty(heuteIso),
      letzteSicherung:  s.letzteSicherung,
      seitSicherung:    seitSicherung,
      leer:             tage.length === 0
    };
  }

  // Das ganze Tagebuch löschen (nur unser eigener Key — der
  // Lernfortschritt bleibt unberührt). Löscht auch die Einstellungen,
  // danach erscheint wieder die Einführung.
  function alleLoeschen() {
    try {
      window.localStorage.removeItem(SPEICHER_KEY);
      return true;
    } catch (e) {
      return false;
    }
  }


  /* ==========================================================
     6. KLEINE HELFER
     ========================================================== */

  // Tiefe Kopie über JSON — die Daten sind ohnehin reines JSON.
  function kopie(wert) {
    return JSON.parse(JSON.stringify(wert));
  }


  /* ==========================================================
     7. ÖFFENTLICHE SCHNITTSTELLE

     Weil die Datei mit "defer" eingebunden wird, steht sie bei
     DOMContentLoaded bereit. Seiten, die sie nutzen, starten ihren
     eigenen Code deshalb in DOMContentLoaded — ein inline-<script>
     im <body> liefe sonst VOR dieser Datei.
     ========================================================== */

  window.LBTagebuch = {
    verfuegbar:              verfuegbar,
    laden:                   laden,
    heute:                   heute,
    eintrag:                 eintrag,
    alleEintraege:           alleEintraege,
    eintragSchreiben:        eintragSchreiben,
    eintragLoeschen:         eintragLoeschen,
    eintragWiederherstellen: eintragWiederherstellen,
    einstellungen:           einstellungen,
    einstellungenSetzen:     einstellungenSetzen,
    zusammenfassung:         zusammenfassung,
    alleLoeschen:            alleLoeschen,
    // Name des localStorage-Keys — die Seite braucht ihn, um beim
    // storage-Ereignis (Änderung aus einem zweiten Tab) zu erkennen,
    // ob es um das Tagebuch geht.
    KEY:                     SPEICHER_KEY,
    MAX_ZEICHEN:             MAX_ZEICHEN,
    FORMEN:                  FORMEN.slice()
  };

})();
