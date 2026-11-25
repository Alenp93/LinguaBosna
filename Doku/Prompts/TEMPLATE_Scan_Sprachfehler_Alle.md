# Prompt-Vorlage: Sprachfehler-Scan über alle Grammatikseiten (Triage)

> Einmalig in einem neuen Chat starten. Ziel ist eine grobe Priorisierung, KEIN
> Ersatz für die Tiefenprüfung mit `bosnisch-pruefer` pro Einzelseite
> (siehe `Doku/Prompts/TEMPLATE_Pruefung_Grammatikseite.md`).

---

Führe einen groben Sprachfehler-Scan über alle 37 bestehenden Grammatikseiten in
`Code/3_Grammatik/Grammatik_*/` durch (vollständige Liste in
`Doku/Status/STATUS_Grammatik_Sprachpruefung.md`). Das ist noch keine vollständige Prüfung
wie mit dem `bosnisch-pruefer`-Subagenten, sondern eine schnelle Voreinschätzung,
um die Reihenfolge der späteren Tiefenprüfungen zu priorisieren.

Prüfe pro Seite, ohne etwas zu ändern:

1. Bekannte ekavische statt ijekavische Formen (Muster wie `vreme` statt
   `vrijeme`, `lep` statt `lijep`, `mleko` statt `mlijeko`, Verbformen auf
   `-eti` statt `-jeti`/`-iti` wo ijekavisch erwartet wird).
2. Kroatische/serbische Sondervarianten statt Bosnisch-Standard, wo eine
   bosnische Form existiert.
3. Verwendete Vokabeln/Beispielsätze gegen `Code/2_Vokabeln/vokabeln_flat.json`
   abgleichen: taucht ein Wort mit abweichender Schreibweise auf, oder wird ein
   Wort verwendet, das laut JSON ein höheres Niveau als die Seite hat?
4. Aspektpaar-Verweise (falls auf der Seite vorhanden) gegen `par_id` in der
   JSON – zeigt die Seite noch ein Paar, das dort inzwischen anders verlinkt ist?
5. Offensichtliche interne Widersprüche zu anderen Grammatikseiten (gleiches
   Wort/gleiche Form, unterschiedlich erklärt).

Das ist eine Grep-/Stichproben-Prüfung, keine Wort-für-Wort-Analyse wie beim
`bosnisch-pruefer`-Subagenten – Ziel ist, auffällige Kandidaten zu finden, nicht
jede Seite abschließend zu bewerten.

Ergebnis: Liste aller 37 Seiten mit Verdachtsstufe (unauffällig / leichter
Verdacht / deutlicher Verdacht) und kurzer Begründung bei allem außer
„unauffällig". Trag diese Verdachtsstufe als neue Spalte in
`Doku/Status/STATUS_Grammatik_Sprachpruefung.md` ein (nur die Spalte ergänzen, keine
Status-Werte ändern) und zeig mir danach die priorisierte Liste, damit ich
entscheide, mit welcher Seite die nächste Tiefenprüfungs-Session startet.
