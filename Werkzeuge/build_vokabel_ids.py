#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
build_vokabel_ids.py — vergibt feste IDs für Vokabeln und Kapitel.

Aufruf (im Repo-Root):
    python Werkzeuge/build_vokabel_ids.py           # fehlende IDs ergänzen
    python Werkzeuge/build_vokabel_ids.py --check   # nur prüfen, Exit 1 wenn etwas fehlt

WARUM GIBT ES DAS?
------------------
Der Lernfortschritt der Besucher soll an einer Kennung hängen, die sich nie
ändert — nicht an Kapitelnummer, Kapitelname oder Schreibweise. Konzept:
Doku/Status/KONZEPT_Fortschritt_IDs.md.

    "id":        "v0815"   an JEDEM Eintrag (auch nur_woerterbuch)
    "KapitelID": "k049"    an jedem Eintrag, der zu einem Kapitel gehört

Die Zahl in der ID hat KEINE Bedeutung. Bei der ersten Vergabe entsprach
"k049" zufällig Kapitel 49; nach der nächsten Neunummerierung stimmt das
nicht mehr. Niemals aus einer ID eine Kapitelnummer ableiten.

REGELN
------
1. Eine ID wird nie geändert und nie neu vergeben, auch nicht nach dem Löschen.
2. Wird ein Eintrag korrigiert, umbenannt oder verschoben, bleibt seine "id".
   Beim Verschieben in ein anderes Kapitel ändert sich nur die "KapitelID"
   (zusammen mit Kapitel, Kapitelname und kategorie).
3. Steht an der Stelle danach ein ANDERES Wort, bekommt es eine neue ID:
   das Feld "id" löschen und dieses Skript laufen lassen.
4. Wird ein Kapitel geteilt, behält Teil 1 die KapitelID. Bei Teil 2 das Feld
   "KapitelID" löschen und dieses Skript laufen lassen.
5. Werden mehrere Vokabeln zu einer zusammengelegt, bekommt der neue Eintrag
   eine neue ID und nennt die alten: "ersetzt": ["v1890", "v1891"].
6. Beim Kopieren eines Eintrags als Vorlage immer "id" löschen.

DER ZÄHLER
----------
Werkzeuge/vokabel_ids.json merkt sich die nächste freie Nummer. Ohne ihn würde
nach dem Löschen des letzten Eintrags dessen ID ein zweites Mal vergeben — und
der Lernstand des gelöschten Wortes läge plötzlich beim neuen. Die Datei
mitcommitten, nicht von Hand ändern.

REIHENFOLGE nach jeder Änderung an vokabeln_flat.json
-----------------------------------------------------
    (build_kapitelnummern.py, nur bei neuen Kapiteln)
    build_vokabel_ids.py → build_kapitel_index.py → build_woerterbuch.py
    → build_sitemap.py, danach test_vokabeln.py

Das Skript ändert vorhandene IDs nie. Findet es Widersprüche (doppelte ID,
zwei KapitelIDs in einem Kapitel), bricht es ab und schreibt nichts.
"""

import collections
import json
import pathlib
import re
import sys

from lb_testlib import utf8_ausgabe, repo_root
from build_kapitelnummern import serialisieren

utf8_ausgabe()

REPO_ROOT     = repo_root()
VOKABELN_PFAD = REPO_ROOT / "Code" / "2_Vokabeln" / "vokabeln_flat.json"
ZAEHLER_PFAD  = REPO_ROOT / "Werkzeuge" / "vokabel_ids.json"

# Mindestens 4 bzw. 3 Ziffern; ab v10000 / k1000 wächst die ID einfach weiter.
VOKABEL_ID = re.compile(r"v\d{4,}")
KAPITEL_ID = re.compile(r"k\d{3,}")


def ist_vokabel_id(wert):
    return isinstance(wert, str) and bool(VOKABEL_ID.fullmatch(wert))


def ist_kapitel_id(wert):
    return isinstance(wert, str) and bool(KAPITEL_ID.fullmatch(wert))


def nummer(kennung):
    """'v0815' → 815"""
    return int(kennung[1:])


def zaehler_lesen():
    """Zählerstand oder None, wenn es die Datei (noch) nicht gibt."""
    if not ZAEHLER_PFAD.exists():
        return None
    return json.loads(ZAEHLER_PFAD.read_text(encoding="utf-8"))


def widersprueche(daten):
    """Fehler, die nur ein Mensch auflösen kann. Liste von Texten."""
    meldungen = []

    # Einträge mit derselben ID (typisch: Eintrag als Vorlage kopiert)
    nach_id = collections.defaultdict(list)
    for e in daten:
        if "id" not in e:
            continue
        if not ist_vokabel_id(e["id"]):
            meldungen.append(f"„{e['Bosnisch']}“ hat eine ungültige id: "
                             f"{e['id']!r} (erwartet z. B. \"v0815\")")
            continue
        nach_id[e["id"]].append(e["Bosnisch"])
    for kennung, formen in nach_id.items():
        if len(formen) > 1:
            meldungen.append(f"{kennung} ist mehrfach vergeben: "
                             f"{', '.join(formen)} — beim NEUEN Eintrag das "
                             f"Feld \"id\" löschen")

    # Kapitel ↔ KapitelID muss in beide Richtungen eindeutig sein
    ids_je_kapitel = collections.defaultdict(collections.Counter)
    kapitel_je_id = collections.defaultdict(set)
    for e in daten:
        if "KapitelID" not in e:
            continue
        kid = e["KapitelID"]
        if e.get("nur_woerterbuch"):
            meldungen.append(f"„{e['Bosnisch']}“ ist nur_woerterbuch, hat aber "
                             f"eine KapitelID — Feld löschen")
            continue
        if not ist_kapitel_id(kid):
            meldungen.append(f"„{e['Bosnisch']}“ hat eine ungültige KapitelID: "
                             f"{kid!r} (erwartet z. B. \"k049\")")
            continue
        ids_je_kapitel[e["Kapitel"]][kid] += 1
        kapitel_je_id[kid].add(e["Kapitel"])
    for kap, zaehlung in ids_je_kapitel.items():
        if len(zaehlung) > 1:
            haeufigste = zaehlung.most_common(1)[0][0]
            fremde = [e["Bosnisch"] for e in daten
                      if e.get("Kapitel") == kap
                      and e.get("KapitelID", haeufigste) != haeufigste]
            meldungen.append(f"Kapitel {kap} hat mehrere KapitelIDs "
                             f"({', '.join(sorted(zaehlung))}). Meist gehört "
                             f"{haeufigste} hierher; abweichend: "
                             f"{', '.join(fremde[:5])}"
                             f"{' …' if len(fremde) > 5 else ''}")
    for kid, kapitel in kapitel_je_id.items():
        if len(kapitel) > 1:
            meldungen.append(f"{kid} steht in mehreren Kapiteln: "
                             f"{sorted(kapitel)} — beim NEUEN Kapitel (bzw. "
                             f"Teil 2) das Feld \"KapitelID\" löschen")
    return meldungen


def naechste_nummern(daten, zaehler):
    """Nächste freie Nummern. Der Zähler gilt, wird aber nie unterschritten
    von dem, was tatsächlich schon in der Datei steht (auch in "ersetzt")."""
    vokabel = [nummer(e["id"]) for e in daten if ist_vokabel_id(e.get("id"))]
    vokabel += [nummer(x) for e in daten for x in e.get("ersetzt", [])
                if ist_vokabel_id(x)]
    kapitel = [nummer(e["KapitelID"]) for e in daten
               if ist_kapitel_id(e.get("KapitelID"))]
    z = zaehler or {}
    return (max([z.get("naechste_vokabel", 1)] + [n + 1 for n in vokabel]),
            max([z.get("naechstes_kapitel", 1)] + [n + 1 for n in kapitel]))


def mit_ids(e, vokabel_id, kapitel_id):
    """Eintrag mit IDs an fester Stelle: "id" ganz vorn, "KapitelID" direkt
    hinter "Kapitel". So bleibt die Datei für Menschen gut lesbar."""
    neu = {"id": vokabel_id}
    for feld, wert in e.items():
        if feld in ("id", "KapitelID"):
            continue
        neu[feld] = wert
        if feld == "Kapitel" and kapitel_id:
            neu["KapitelID"] = kapitel_id
    return neu


def ids_ergaenzen(daten, zaehler):
    """Liefert (neue Daten, neuer Zähler, Anzahl neuer Vokabel-IDs, Liste der
    neuen Kapitel). Vorhandene IDs bleiben unverändert."""
    v, k = naechste_nummern(daten, zaehler)

    kapitel_ids = {e["Kapitel"]: e["KapitelID"] for e in daten
                   if "KapitelID" in e}
    neue_kapitel = []
    neue_vokabeln = 0
    ergebnis = []
    for e in daten:
        kid = None
        if not e.get("nur_woerterbuch"):
            kap = e["Kapitel"]
            if kap not in kapitel_ids:
                kapitel_ids[kap] = f"k{k:03d}"
                neue_kapitel.append((kapitel_ids[kap], kap, e["Kapitelname"]))
                k += 1
            kid = kapitel_ids[kap]
        vid = e.get("id")
        if vid is None:
            vid = f"v{v:04d}"
            v += 1
            neue_vokabeln += 1
        ergebnis.append(mit_ids(e, vid, kid))
    return (ergebnis, {"naechste_vokabel": v, "naechstes_kapitel": k},
            neue_vokabeln, neue_kapitel)


def main():
    nur_pruefen = "--check" in sys.argv[1:]
    roh = VOKABELN_PFAD.read_bytes().decode("utf-8")
    daten = json.loads(roh)
    zaehler = zaehler_lesen()

    # 1. Widersprüche kann das Skript nicht raten → abbrechen
    meldungen = widersprueche(daten)
    if meldungen:
        print(f"✗ {len(meldungen)} Widerspruch/Widersprüche bei den IDs. "
              f"Nichts geschrieben.")
        for m in meldungen[:20]:
            print(f"   – {m}")
        if len(meldungen) > 20:
            print(f"   … und {len(meldungen) - 20} weitere")
        sys.exit(1)

    hat_ids = any("id" in e for e in daten)
    if zaehler is None and hat_ids:
        print("⚠ Zähler Werkzeuge/vokabel_ids.json fehlt. Bitte besser aus Git "
              "wiederherstellen: Neu berechnet kennt er früher gelöschte IDs "
              "nicht.")
        if not nur_pruefen:
            print("✗ Abbruch, nichts geschrieben.")
        sys.exit(1)

    neu, neuer_zaehler, n_vokabeln, neue_kapitel = ids_ergaenzen(daten, zaehler)
    # "neu != daten" erkennt auch eine KapitelID, die nur bei einzelnen
    # Einträgen eines schon bekannten Kapitels fehlt.
    offen = neu != daten or neuer_zaehler != zaehler

    if nur_pruefen:
        if not offen:
            print(f"✓ Alle {len(daten)} Einträge haben eine feste ID.")
            sys.exit(0)
        print(f"✗ IDs unvollständig ({n_vokabeln} Einträge ohne id, "
              f"{len(neue_kapitel)} Kapitel ohne KapitelID) — bitte "
              f"`python Werkzeuge/build_vokabel_ids.py` ausführen und committen.")
        sys.exit(1)

    if not offen:
        print(f"✓ Nichts zu tun: alle {len(daten)} Einträge haben eine feste ID.")
        return

    # 2. Format der Datei bewahren (Zeilenende, Einzug, letzter Umbruch) —
    #    dieselbe Sicherung wie in build_kapitelnummern.py
    zeilenende = "\r\n" if "\r\n" in roh else "\n"
    endumbruch = zeilenende if roh.endswith(zeilenende) else ""
    if serialisieren(daten, zeilenende) + endumbruch != roh:
        print("✗ Abbruch: Die Datei lässt sich nicht byte-genau "
              "reproduzieren (anderes JSON-Format?). Nichts geschrieben.")
        sys.exit(1)

    # 3. Zähler ZUERST schreiben: Bricht danach etwas ab, bleiben höchstens
    #    Nummern ungenutzt. Umgekehrt könnte eine ID doppelt vergeben werden.
    ZAEHLER_PFAD.write_text(json.dumps(neuer_zaehler, indent=2) + "\n",
                            encoding="utf-8")
    VOKABELN_PFAD.write_bytes((serialisieren(neu, zeilenende) + endumbruch)
                              .encode("utf-8"))

    print(f"✓ {n_vokabeln} Vokabel-IDs und {len(neue_kapitel)} Kapitel-IDs neu "
          f"vergeben ({len(daten)} Einträge insgesamt).")
    if len(neue_kapitel) <= 20:
        for kid, kap, name in neue_kapitel:
            print(f"    {kid} = Kapitel {kap} „{name}“")
    print("\n  Danach (in dieser Reihenfolge):")
    print("    python Werkzeuge/build_kapitel_index.py")
    print("    python Werkzeuge/build_woerterbuch.py")
    print("    python Werkzeuge/build_sitemap.py")
    print("    python Werkzeuge/test_vokabeln.py")


if __name__ == "__main__":
    main()
