#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
test_tagebuch_daten.py — Prüfung der Leitfragen für das Lern-Tagebuch.

Aufruf (im Repo-Root):
    PYTHONUTF8=1 python Werkzeuge/test_tagebuch_daten.py
    PYTHONUTF8=1 python Werkzeuge/test_tagebuch_daten.py andere_datei.json

Geprüft wird Code/4_Lernen/tagebuch_data.json (Format: Doku/Status/
KONZEPT_Tagebuch.md, Abschnitt 3.3). Die Datei steuert die „Frage des Tages“
auf lernen-tagebuch.html: Die Seite nimmt Frage Nr. (Tagesnummer mod Anzahl)
aus der Liste des gewählten Niveaus.

WARUM DIESES SKRIPT?
--------------------
Die Datei ist von Hand gepflegt, und mehrere ihrer Regeln sind unsichtbar,
solange man nur die Seite anschaut:
  - Eine geänderte ID macht gespeicherte Einträge der Besucher „heimatlos“.
  - Zwei Fragen desselben Themas hintereinander fallen erst nach Wochen auf.
  - Ein Wortbank-Wort, das nicht im Vokabelbestand steht, widerspricht der
    Projektregel „vokabeln_flat.json ist die Referenz für die Wortform“.
Dieses Skript prüft das alles in einem Lauf.

HARTE FEHLER (Exit 1)
---------------------
  [1] JSON gültig, Grundgerüst vorhanden (niveaus; teilen.bitte_ti/_vi
      samt deutscher Übersetzung)
  [2] Je Niveau: ziel_saetze, checkliste (3–5 Punkte), fragen
  [3] Mindestens 30 Fragen je Niveau (Version 1; später 60)
  [4] Pflichtfelder jeder Frage vorhanden und nicht leer
  [5] IDs: Muster <niveau>-<thema>-NN, eindeutig, nicht in _entfernte_ids
  [6] IDs stabil: Jede ID aus dem letzten Git-Commit existiert noch (mit
      gleichem Niveau und Thema) oder steht in _entfernte_ids
  [7] thema aus der festen Liste; „rueckblick“ erst ab B1
  [8] {m|ž}-Schreibweise korrekt (genau ein |, beide Seiten gefüllt,
      nichts verschachtelt) — in allen Textfeldern und der Checkliste
  [9] Wortbank: 6–8 Wörter (A1/A2), jedes Wort exakt so in
      vokabeln_flat.json, keine Dubletten innerhalb einer Frage
  [10] Themenmischung: nie zweimal dasselbe Thema hintereinander, auch
       nicht letzte → erste Frage (nach Frage 30 kommt wieder Frage 1)
  [11] grammatik_url: absoluter Pfad, die Datei existiert
  [12] Form: frage endet mit „?“, satzanfang mit „…“, beispiel mit . ! ?;
       *Sternchen* in der Checkliste paarig

HINWEISE (⚠, kein Fehlschlag)
-----------------------------
  [13] Wortbank-Wort liegt im Bestand auf einem höheren Niveau als die Frage
  [14] Nicht-bosnische Varianten (kafa, juče, tjedan, ekavische Formen …)
  [15] A1/A2: Formen, die nach Perfekt ({radio|radila}) oder Futur (ću …)
       aussehen — beides lehren erst die B1-Seiten
  [16] Unbekannte Felder in einer Frage (Tippfehler im Feldnamen?)

Was das Skript NICHT prüft: ob die Sätze sprachlich richtig sind. Dafür ist
der Subagent bosnisch-pruefer zuständig — beide Prüfungen sind nötig.
"""

import re
import sys
import json
import subprocess
import collections

from lb_testlib import (utf8_ausgabe, repo_root, ok, fail, warn,
                        errors, ergebnis)

utf8_ausgabe()
REPO_ROOT = repo_root()

DATEN_REL = "Code/4_Lernen/tagebuch_data.json"
DATEN = REPO_ROOT / DATEN_REL
# Optional (zum Testen des Skripts selbst):
#   python Werkzeuge/test_tagebuch_daten.py kopie.json            andere Datei
#   python Werkzeuge/test_tagebuch_daten.py kopie.json --alt a.json
#       ID-Stabilität gegen a.json statt gegen den letzten Git-Commit
import pathlib
ALT_DATEI = None
_args = sys.argv[1:]
if "--alt" in _args:
    i = _args.index("--alt")
    ALT_DATEI = pathlib.Path(_args[i + 1]).resolve()
    del _args[i:i + 2]
if _args:
    DATEN = pathlib.Path(_args[0]).resolve()
VOKABELN = REPO_ROOT / "Code" / "2_Vokabeln" / "vokabeln_flat.json"

# Themen aus KONZEPT_Tagebuch.md, Abschnitt 3.1 (Feld „thema“).
THEMEN = {"befinden", "tagesablauf", "essen", "wetter", "familie", "wohnen",
          "arbeit", "freizeit", "herkunft", "feste", "plaene", "rueckblick",
          # seit der B2-Ergänzung (27.12.2026):
          "sprache", "behoerden"}
NUR_AB_B1 = {"rueckblick"}

NIVEAU_RANG = {"A1": 1, "A2": 2, "B1": 3, "B2": 4, "C1": 5, "C2": 6}
# Niveaus mit Wortbank (Konzept, Abschnitt 2: ab B1 „nur Wörterbuch“)
MIT_WORTBANK = {"A1", "A2"}
OHNE_PERFEKT = {"A1", "A2"}

MIN_FRAGEN = 30
PFLICHT = ["id", "thema", "frage", "frage_de", "satzanfang",
           "beispiel", "beispiel_de", "wortbank"]
OPTIONAL = {"grammatik_url"}
TEXTFELDER = ["frage", "frage_de", "satzanfang", "beispiel", "beispiel_de"]

# Formen, die der Bestand anders schreibt (WORKFLOW_Lernen.md, Abschnitt 3,
# und CLAUDE.md „Bosnisch-Standard“). Bewusst kurz: Die Liste fängt nur die
# häufigsten Ausrutscher, die eigentliche Sprachprüfung macht bosnisch-pruefer.
FREMDFORMEN = {
    "kafa": "kahva", "kafu": "kahvu", "kafe": "kahve", "kafom": "kahvom",
    "juče": "jučer", "tjedan": "sedmica", "tjedna": "sedmice",
    "tjednu": "sedmici", "kruh": "hljeb", "kruha": "hljeba",
    "uvečer": "uveče", "navečer": "uveče", "povijest": "historija",
    "gde": "gdje", "deca": "djeca", "mleko": "mlijeko", "lepo": "lijepo",
    "lep": "lijep", "vreme": "vrijeme", "reka": "rijeka", "dete": "dijete",
    "hleb": "hljeb", "videti": "vidjeti", "živeti": "živjeti",
}

FUTUR = re.compile(r"\b(ću|ćeš|će|ćemo|ćete)\b", re.IGNORECASE)
WORT = re.compile(r"[A-Za-zČĆŠŽĐčćšžđ]+")


def lade_json(pfad):
    with open(pfad, encoding="utf-8") as f:
        return json.load(f)


def mz_fehler(text):
    """
    Prüft die {m|ž}-Schreibweise. Gibt eine Fehlerbeschreibung zurück oder
    None. Erlaubt ist nur {links|rechts}: genau ein |, beide Seiten nicht
    leer, keine weiteren Klammern innen, keine einzelne Klammer außen.
    """
    tiefe = 0
    for z in text:
        if z == "{":
            tiefe += 1
            if tiefe > 1:
                return "verschachtelte { }"
        elif z == "}":
            tiefe -= 1
            if tiefe < 0:
                return "} ohne {"
    if tiefe != 0:
        return "{ ohne }"
    for inhalt in re.findall(r"\{([^{}]*)\}", text):
        teile = inhalt.split("|")
        if len(teile) != 2:
            return f"{{{inhalt}}} braucht genau ein |"
        if not teile[0].strip() or not teile[1].strip():
            return f"{{{inhalt}}}: eine Seite ist leer"
        if teile[0] != teile[0].strip() or teile[1] != teile[1].strip():
            return f"{{{inhalt}}}: Leerzeichen neben dem |"
    return None


def beide_fassungen(text):
    """Löst {m|ž} einmal männlich und einmal weiblich auf (für Wortsuchen)."""
    m = re.sub(r"\{([^|{}]*)\|([^|{}]*)\}", r"\1", text)
    z = re.sub(r"\{([^|{}]*)\|([^|{}]*)\}", r"\2", text)
    return m + " " + z


def alte_fassung():
    """
    Die Datei im letzten Commit (für die ID-Stabilität). None, wenn sie dort
    noch nicht existiert oder git nicht verfügbar ist. Mit --alt wird statt
    des Commits die angegebene Datei genommen.
    """
    if ALT_DATEI is not None:
        return lade_json(ALT_DATEI)
    try:
        res = subprocess.run(
            ["git", "show", f"HEAD:{DATEN_REL}"],
            cwd=REPO_ROOT, capture_output=True, text=True, encoding="utf-8")
    except (OSError, ValueError):
        return None
    if res.returncode != 0:
        return None
    try:
        return json.loads(res.stdout)
    except json.JSONDecodeError:
        return None


def ids_mit_merkmalen(daten):
    """id → (niveau, thema) über alle Niveaus."""
    ergebnis_ = {}
    for niveau, block in (daten.get("niveaus") or {}).items():
        for frage in block.get("fragen") or []:
            if isinstance(frage, dict) and frage.get("id"):
                ergebnis_[frage["id"]] = (niveau, frage.get("thema"))
    return ergebnis_


# ── [1] Laden ────────────────────────────────────────────────────────

print(f"Prüfe {DATEN}\n")

try:
    daten = lade_json(DATEN)
except FileNotFoundError:
    fail(f"{DATEN_REL} fehlt")
    sys.exit(ergebnis())
except json.JSONDecodeError as e:
    fail(f"kein gültiges JSON: {e}")
    sys.exit(ergebnis())
ok("JSON gültig")

try:
    vokabeln = lade_json(VOKABELN)
except (FileNotFoundError, json.JSONDecodeError) as e:
    fail(f"vokabeln_flat.json nicht lesbar: {e}")
    sys.exit(ergebnis())

# Bosnische Form → niedrigstes Niveau im Bestand (Homonyme wie nana = Oma /
# Minze stehen mehrfach drin; für die Niveau-Prüfung zählt das niedrigste).
bestand = {}
for e in vokabeln:
    bs = e.get("Bosnisch")
    rang = NIVEAU_RANG.get(e.get("Niveau"), 99)
    if bs and (bs not in bestand or rang < bestand[bs]):
        bestand[bs] = rang
bestand_klein = {bs.lower(): bs for bs in bestand}

niveaus = daten.get("niveaus")
if not isinstance(niveaus, dict) or not niveaus:
    fail("Feld „niveaus“ fehlt oder ist leer")
    sys.exit(ergebnis())

# Bitte-Satz fürs Teilen in zwei Fassungen: ti (Familie, Freunde) und Vi
# (Lehrkräfte), jeweils mit deutscher Übersetzung.
teilen = daten.get("teilen") if isinstance(daten.get("teilen"), dict) else {}
TEILEN_FELDER = ["bitte_ti", "bitte_ti_de", "bitte_vi", "bitte_vi_de"]
fehlend = [k for k in TEILEN_FELDER if not str(teilen.get(k, "")).strip()]
if fehlend:
    fail("teilen: " + ", ".join(fehlend) + " fehlt (Bitte-Satz für "
         "„Zur Korrektur teilen“)")
else:
    ok("Bitte-Satz fürs Teilen vorhanden (ti und Vi)")
for k in TEILEN_FELDER:
    f = mz_fehler(str(teilen.get(k, "")))
    if f:
        fail(f"teilen.{k}: {f}")

entfernte = set(daten.get("_entfernte_ids") or [])

# ── [2]–[16] je Niveau ───────────────────────────────────────────────

alle_ids = collections.Counter()

for niveau, block in niveaus.items():
    print(f"\n── Niveau {niveau} " + "─" * 50)
    fehler_vorher = len(errors)

    if niveau not in NIVEAU_RANG:
        fail(f"{niveau}: unbekanntes Niveau")
        continue
    if not isinstance(block, dict):
        fail(f"{niveau}: Block ist kein Objekt")
        continue

    # [2] ziel_saetze, checkliste
    ziel = str(block.get("ziel_saetze", ""))
    if not re.fullmatch(r"\d+(–\d+)?", ziel):
        fail(f"{niveau}: ziel_saetze fehlt oder hat nicht die Form „2–3“")
    checkliste = block.get("checkliste")
    if not isinstance(checkliste, list) or not 3 <= len(checkliste) <= 5:
        fail(f"{niveau}: checkliste braucht 3–5 Punkte")
        checkliste = checkliste if isinstance(checkliste, list) else []
    for i, punkt in enumerate(checkliste, 1):
        if not isinstance(punkt, str) or not punkt.strip():
            fail(f"{niveau}: Checklisten-Punkt {i} ist leer")
            continue
        f = mz_fehler(punkt)
        if f:
            fail(f"{niveau}: Checklisten-Punkt {i}: {f}")
        if punkt.count("*") % 2:  # [12] Sternchen markieren Bosnisch
            fail(f"{niveau}: Checklisten-Punkt {i}: *Sternchen* nicht paarig")

    # [3] Anzahl
    fragen = block.get("fragen")
    if not isinstance(fragen, list):
        fail(f"{niveau}: „fragen“ fehlt")
        continue
    if len(fragen) < MIN_FRAGEN:
        fail(f"{niveau}: {len(fragen)} Fragen, mindestens {MIN_FRAGEN} nötig")
    else:
        ok(f"{len(fragen)} Fragen")

    themenfolge = []
    zu_hoch = []
    wortbank_fehler = 0
    for nr, frage in enumerate(fragen, 1):
        if not isinstance(frage, dict):
            fail(f"{niveau} Nr. {nr}: kein Objekt")
            themenfolge.append(None)
            continue
        fid = frage.get("id") or f"{niveau} Nr. {nr}"
        thema = frage.get("thema")
        themenfolge.append(thema)

        # [4] Pflichtfelder
        for feld in PFLICHT:
            wert = frage.get(feld)
            if feld == "wortbank":
                if not isinstance(wert, list):
                    fail(f"{fid}: wortbank fehlt (Liste, bei B1+ leer)")
            elif not isinstance(wert, str) or not wert.strip():
                fail(f"{fid}: Feld „{feld}“ fehlt oder ist leer")
        # [16] unbekannte Felder
        for feld in frage:
            if feld not in PFLICHT and feld not in OPTIONAL:
                warn(f"{fid}: unbekanntes Feld „{feld}“")

        # [5] ID-Muster
        if isinstance(frage.get("id"), str):
            alle_ids[fid] += 1
            m = re.fullmatch(r"([a-c][12])-([a-z]+)-(\d{2})", fid)
            if not m:
                fail(f"{fid}: ID passt nicht zum Muster a1-thema-01")
            else:
                if m.group(1) != niveau.lower():
                    fail(f"{fid}: ID-Präfix passt nicht zum Niveau {niveau}")
                if thema and m.group(2) != thema:
                    fail(f"{fid}: ID nennt ein anderes Thema als „{thema}“")
            if fid in entfernte:
                fail(f"{fid}: ID steht in _entfernte_ids und darf nicht "
                     "wieder vergeben werden")

        # [7] Thema
        if thema not in THEMEN:
            fail(f"{fid}: unbekanntes Thema „{thema}“")
        elif thema in NUR_AB_B1 and NIVEAU_RANG[niveau] < NIVEAU_RANG["B1"]:
            fail(f"{fid}: Thema „{thema}“ gibt es erst ab B1 (Perfekt)")

        # [8] {m|ž}
        for feld in TEXTFELDER:
            wert = frage.get(feld)
            if isinstance(wert, str):
                f = mz_fehler(wert)
                if f:
                    fail(f"{fid}.{feld}: {f}")

        # [12] Form
        txt = {k: (frage.get(k) or "") for k in TEXTFELDER}
        if txt["frage"] and not txt["frage"].rstrip().endswith("?"):
            fail(f"{fid}: frage endet nicht mit „?“")
        if txt["satzanfang"] and not txt["satzanfang"].rstrip().endswith("…"):
            fail(f"{fid}: satzanfang endet nicht mit „…“")
        for k in ("beispiel", "beispiel_de"):
            if txt[k] and txt[k].rstrip()[-1:] not in ".!?":
                fail(f"{fid}: {k} endet nicht mit . ! oder ?")
        for k, wert in txt.items():
            if wert != wert.strip() or "  " in wert:
                fail(f"{fid}.{k}: doppelte oder überzählige Leerzeichen")
            if "[" in wert or "]" in wert:
                fail(f"{fid}.{k}: enthält [ ] (Platzhalter vergessen?)")

        # [9] Wortbank
        wortbank = frage.get("wortbank")
        if isinstance(wortbank, list):
            if niveau in MIT_WORTBANK and not 6 <= len(wortbank) <= 8:
                fail(f"{fid}: Wortbank hat {len(wortbank)} Wörter (6–8)")
            gesehen = set()
            for w in wortbank:
                if not isinstance(w, dict) or not str(w.get("bs", "")).strip() \
                        or not str(w.get("de", "")).strip():
                    fail(f"{fid}: Wortbank-Eintrag braucht bs und de: {w}")
                    continue
                bs = w["bs"]
                if bs in gesehen:
                    fail(f"{fid}: „{bs}“ steht doppelt in der Wortbank")
                gesehen.add(bs)
                if bs not in bestand:
                    wortbank_fehler += 1
                    if bs.lower() in bestand_klein:
                        fail(f"{fid}: „{bs}“ steht im Bestand als "
                             f"„{bestand_klein[bs.lower()]}“ (Schreibung "
                             "genau übernehmen)")
                    else:
                        fail(f"{fid}: „{bs}“ fehlt in vokabeln_flat.json "
                             "(→ Doku/Status/VOKABEL_BACKLOG.md, anderes "
                             "Wort nehmen)")
                elif bestand[bs] > NIVEAU_RANG[niveau]:
                    zu_hoch.append(f"{fid}: {bs}")

        # [11] Grammatik-Link
        url = frage.get("grammatik_url")
        if url is not None:
            if not isinstance(url, str) or not url.startswith("/Code/"):
                fail(f"{fid}: grammatik_url muss absolut mit /Code/ beginnen")
            elif not (REPO_ROOT / url.lstrip("/")).is_file():
                fail(f"{fid}: grammatik_url zeigt ins Leere: {url}")

        # [14] Fremdformen, [15] Perfekt/Futur (nur bosnische Felder)
        bosnisch = " ".join(beide_fassungen(frage.get(k) or "")
                            for k in ("frage", "satzanfang", "beispiel"))
        # dict.fromkeys: jedes Wort nur einmal melden (beide_fassungen
        # verdoppelt alles außerhalb der {m|ž}-Klammern)
        for wort in dict.fromkeys(WORT.findall(bosnisch)):
            ersatz = FREMDFORMEN.get(wort.lower())
            if ersatz:
                warn(f"{fid}: „{wort}“ – im Bestand heißt es „{ersatz}“")
        if niveau in OHNE_PERFEKT:
            roh = " ".join(frage.get(k) or "" for k in
                           ("frage", "satzanfang", "beispiel"))
            for links, rechts in re.findall(r"\{([^|{}]*)\|([^|{}]*)\}", roh):
                if links.endswith("o") and rechts.endswith("la"):
                    warn(f"{fid}: {{{links}|{rechts}}} sieht nach Perfekt aus "
                         f"(erst ab B1)")
            if FUTUR.search(roh):
                warn(f"{fid}: Futur-Form gefunden (erst ab B1)")

    # [10] Themenmischung inkl. Ringschluss
    n = len(themenfolge)
    mischung_ok = True
    for i in range(n):
        a, b = themenfolge[i], themenfolge[(i + 1) % n]
        if n > 1 and a is not None and a == b:
            j = (i + 1) % n
            stelle = (f"Frage {i + 1} und {j + 1}" if j else
                      f"letzte (Nr. {n}) und erste Frage")
            fail(f"{niveau}: {stelle} haben beide das Thema „{a}“")
            mischung_ok = False
    if mischung_ok and n > 1:
        ok("Themen gemischt (nie zweimal hintereinander, auch nicht 30 → 1)")

    # [13] Niveau der Wortbank-Wörter
    if zu_hoch:
        warn(f"{niveau}: {len(zu_hoch)} Wortbank-Wort/Wörter liegen im "
             f"Bestand auf einem höheren Niveau: " + "; ".join(zu_hoch))
    elif niveau in MIT_WORTBANK and not wortbank_fehler:
        ok("alle Wortbank-Wörter im Bestand, keines über dem Niveau")

    # Übersicht der Themenverteilung (nur Information)
    zaehler = collections.Counter(t for t in themenfolge if t)
    print("  · Themen: " + ", ".join(f"{t} {zaehler[t]}"
                                     for t in sorted(zaehler)))
    if len(errors) == fehler_vorher:
        ok(f"Niveau {niveau} ohne Fehler")

# ── [5] Eindeutigkeit, [6] Stabilität ────────────────────────────────

print("\n── IDs " + "─" * 58)
doppelt = [i for i, c in alle_ids.items() if c > 1]
for i in doppelt:
    fail(f"ID „{i}“ kommt {alle_ids[i]}-mal vor")
if not doppelt:
    ok(f"{len(alle_ids)} IDs, alle eindeutig")

alt = alte_fassung()
if alt is None:
    print("  · Keine Fassung im letzten Commit – Stabilitätsprüfung entfällt "
          "(erster Stand).")
else:
    neu = ids_mit_merkmalen(daten)
    stabil = True
    for fid, (niv, thema) in ids_mit_merkmalen(alt).items():
        if fid in neu:
            if neu[fid] != (niv, thema):
                fail(f"ID „{fid}“ hatte im letzten Commit {niv}/{thema}, "
                     f"jetzt {neu[fid][0]}/{neu[fid][1]} (IDs nie umwidmen)")
                stabil = False
        elif fid not in entfernte:
            fail(f"ID „{fid}“ ist verschwunden – gespeicherte Einträge "
                 "verweisen darauf. Frage zurückholen oder ID in "
                 "_entfernte_ids eintragen")
            stabil = False
    if stabil:
        ok("IDs stabil gegenüber dem letzten Commit")

sys.exit(ergebnis())
