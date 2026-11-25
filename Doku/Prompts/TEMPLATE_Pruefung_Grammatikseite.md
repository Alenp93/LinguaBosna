# Prompt-Vorlage: Sprach- & Lerneffekt-Prüfung einer bestehenden Grammatikseite

> Für eine neue Session pro Seite, siehe `Doku/Status/STATUS_Grammatik_Sprachpruefung.md`.
> `[NUMMER]` und `[DATEIPFAD]` aus der Tabelle dort einsetzen, Rest unverändert lassen.

---

Prüfe die bestehende Grammatikseite **[DATEIPFAD]** (Seite #[NUMMER] in
`Doku/Status/STATUS_Grammatik_Sprachpruefung.md`) auf Sprache und Lerneffekt. Das ist eine
Zweitprüfung eines bereits veröffentlichten Kapitels, kein Neubau.

1. Lies die Seite vollständig.
2. Rufe den `bosnisch-pruefer`-Subagenten für die Sprachprüfung auf (Prüfpunkte
   siehe `.claude/agents/bosnisch-pruefer.md`).
3. Prüfe zusätzlich den Lerneffekt/die Didaktik selbst, anhand der Kriterien in
   `Doku/Status/STATUS_Grammatik_Sprachpruefung.md` Abschnitt „Ablauf pro Session":
   Hook noch stark, Callbacks stimmig mit dem, was der Lernende an dieser
   Stelle im Lernpfad schon kennt, Stolperfallen-Hinweise vorhanden und
   zutreffend, Wortschatz in Beispielen/Quiz gegen `vokabeln_flat.json` auf
   Niveau-Konsistenz geprüft, keine Vorgriffe auf Begriffe aus späteren Seiten.
4. Zeig mir beide Ergebnisse getrennt (Sprache / Lerneffekt) als ✓/⚠-Liste,
   ohne selbst etwas an der Datei zu ändern.
5. Warte auf meine Entscheidung zu jedem ⚠-Punkt, bevor du etwas korrigierst.
6. Nach meiner Freigabe: Korrekturen einbauen, `Werkzeuge/test_grammatikseite.py` erneut
   laufen lassen, Ergebnis zeigen. Erst nach meiner Bestätigung committen.
7. Zum Schluss die Zeile für Seite #[NUMMER] in
   `Doku/Status/STATUS_Grammatik_Sprachpruefung.md` aktualisieren (Status, Datum,
   Kurzbefund).
