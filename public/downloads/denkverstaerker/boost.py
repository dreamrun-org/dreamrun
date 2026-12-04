#!/usr/bin/env python3
"""Dream Denkverstaerker - Qualitaetsschicht fuer lokale Modelle.

Legt mehrere Denkversuche, Mehrheitsentscheid, Bewerter-Ranking, Kritik und
Ueberarbeitung zwischen dich und ein OpenAI-kompatibles lokales Modell.
Nur Standardbibliothek, kein pip install.

Beispiele:
  python3 boost.py "Was ist 17*23?"
  python3 boost.py --passes 7 --retrieval ./notizen "Was steht in meinen Notizen zu X?"
  python3 boost.py --eval                 # Vergleich: einzeln vs. Pipeline
  python3 boost.py --base http://127.0.0.1:8080/v1 --model local "Frage"
"""

from __future__ import annotations

import argparse
import json
import math
import os
import re
import sys
import time
import urllib.error
import urllib.request
from collections import Counter

DEFAULT_BASE = os.environ.get("DREAM_BASE", "http://127.0.0.1:8080/v1")
DEFAULT_MODEL = os.environ.get("DREAM_MODEL", "local")
SYSTEM = (
    "Du bist ein praeziser Assistent. Antworte auf Deutsch, kurz und sachlich. "
    "Wenn du etwas nicht sicher weisst, sage das statt zu raten."
)

WORD = re.compile(r"[a-z0-9äöüß]{2,}")
NUMBER = re.compile(r"-?\d+(?:[.,]\d+)?")
FINAL = re.compile(r"(?:antwort|answer|ergebnis|result)\s*[::]\s*([^\n]+)", re.IGNORECASE)


# --------------------------------------------------------------------------- HTTP


def chat(base, model, messages, temperature=0.6, max_tokens=700, timeout=180):
    """Ein Aufruf an /chat/completions. Gibt (Text, Usage) zurueck."""
    payload = {
        "model": model,
        "messages": messages,
        "temperature": temperature,
        "max_tokens": max_tokens,
        "stream": False,
    }
    url = base.rstrip("/") + "/chat/completions"
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except urllib.error.URLError as exc:
        raise SystemExit(
            "Kein Modell erreichbar unter %s (%s).\n"
            "Starte zuerst deinen lokalen Server, z.B. aus dem Bundle 'Lokaler Chat':\n"
            "  ./start.sh\n"
            "Oder setze --base bzw. DREAM_BASE." % (url, exc)
        )
    except json.JSONDecodeError:
        raise SystemExit("Antwort des Servers war kein JSON. Passt --base zu einem OpenAI-kompatiblen Endpunkt?")

    try:
        text = data["choices"][0]["message"]["content"]
    except (KeyError, IndexError, TypeError):
        raise SystemExit("Unerwartetes Antwortformat: %s" % json.dumps(data)[:300])
    return (text or "").strip(), data.get("usage") or {}


# --------------------------------------------------------------------- task logic


def classify(question):
    q = question.lower()
    if re.search(r"\b(code|funktion|python|javascript|typescript|bug|refactor|sql|klasse)\b", q):
        return "code"
    if re.search(r"\b(berechne|rechne|wie ?viel|wieviel|prozent|gleichung|summe|durchschnitt)\b", q):
        return "math"
    if re.search(r"\d+\s*[\+\-\*/x]\s*\d+", q):
        return "math"
    if re.search(r"\b(schreibe|text|gedicht|mail|e-?mail|brief|geschichte|formuliere)\b", q):
        return "writing"
    return "general"


def normalize(value):
    value = value.strip().strip("\"'`.„“”").lower()
    value = re.sub(r"\s+", " ", value)
    value = value.replace("€", "").replace("$", "").replace(" ", "")
    value = value.rstrip(".,;:!?")
    return value


def extract_answer(text):
    match = FINAL.search(text)
    if match:
        return normalize(match.group(1))
    numbers = NUMBER.findall(text)
    if numbers:
        return normalize(numbers[-1])
    lines = [line for line in text.splitlines() if line.strip()]
    return normalize(lines[-1]) if lines else ""


# ------------------------------------------------------------------ local search


def load_docs(root):
    docs = []
    for dirpath, _, filenames in os.walk(root):
        for name in filenames:
            if not name.lower().endswith((".md", ".txt", ".rst")):
                continue
            path = os.path.join(dirpath, name)
            try:
                with open(path, encoding="utf-8", errors="ignore") as handle:
                    docs.append((path, handle.read()))
            except OSError:
                continue
    return docs


def retrieve(docs, query, limit):
    """Stichwortsuche (tf/idf-artig). Kein Embedding, kein Server - bewusst schlicht."""
    terms = set(WORD.findall(query.lower()))
    if not terms or not docs:
        return []
    scored = []
    for path, text in docs:
        tokens = WORD.findall(text.lower())
        if not tokens:
            continue
        hits = Counter(t for t in tokens if t in terms)
        if not hits:
            continue
        scored.append((sum(hits.values()) / math.sqrt(len(tokens)), path, text))
    scored.sort(key=lambda item: item[0], reverse=True)
    return [(path, text) for _, path, text in scored[:limit]]


# ----------------------------------------------------------------------- prompts


PLAN_PROMPT = (
    "Loese die folgende Aufgabe. Schreibe zuerst einen knappen Loesungsplan in "
    "hoechstens vier Schritten. Noch keine Endantwort."
)

VERIFY_PROMPT = """Du bewertest eine Antwort. Sei streng, aber fair.

Frage:
{question}

Antwort:
{answer}

Kriterien: nachpruefbar, vollstaendig, keine erfundenen Fakten, beantwortet die Frage wirklich.
Antworte mit genau einer Zahl von 0 bis 10. Keine Erklaerung."""

CRITIQUE_PROMPT = """Pruefe den folgenden Loesungsversuch kritisch.

Frage:
{question}

Versuch:
{answer}

Nenne in hoechstens drei Stichpunkten konkrete Fehler oder Luecken. Wenn alles stimmt,
schreibe nur: KEINE FEHLER."""

REVISE_PROMPT = """Verbessere den Versuch anhand der Kritik. Bleibe bei der Frage.

Frage:
{question}

Versuch:
{answer}

Kritik:
{critique}

Gib die verbesserte Endantwort. Bei Rechenaufgaben in der letzten Zeile:
ANTWORT: <Ergebnis>"""


def gather(base, model, question, args, plan="", context=""):
    """N unabhaengige Versuche (Self-Consistency / Best-of-N)."""
    answers = []
    usage = Counter()
    for index in range(args.passes):
        messages = [{"role": "system", "content": SYSTEM}]
        if context:
            messages.append({"role": "user", "content": "Kontext aus lokalen Dateien:\n" + context})
        if plan:
            messages.append({"role": "user", "content": "Loesungsplan:\n" + plan})
        prompt = question
        if args.task == "math":
            prompt += "\n\nSchreibe am Ende eine Zeile: ANTWORT: <Zahl>"
        messages.append({"role": "user", "content": prompt})
        text, used = chat(
            base, model, messages,
            temperature=args.temp,
            max_tokens=args.max_tokens,
            timeout=args.timeout,
        )
        answers.append(text)
        for key, value in used.items():
            if isinstance(value, int):
                usage[key] += value
        if not args.quiet:
            print("  Versuch %d/%d fertig" % (index + 1, args.passes), file=sys.stderr)
    return answers, usage


def pick_best(base, model, question, answers, args):
    """Mehrheitsentscheid bei Zahlen, sonst Bewerter-Ranking."""
    if args.task == "math":
        votes = Counter(extract_answer(a) for a in answers)
        winner, count = votes.most_common(1)[0]
        chosen = next((a for a in answers if extract_answer(a) == winner), answers[0])
        return chosen, "Mehrheitsentscheid (%d/%d stimmen fuer %s)" % (count, len(answers), winner)

    best, best_score = answers[0], -1.0
    for answer in answers:
        raw, _ = chat(
            base, model,
            [{"role": "user", "content": VERIFY_PROMPT.format(question=question, answer=answer)}],
            temperature=0.0, max_tokens=8, timeout=args.timeout,
        )
        match = re.search(r"\d+", raw or "")
        score = int(match.group(0)) if match else 0
        if not args.quiet:
            print("  Bewertung: %d/10" % score, file=sys.stderr)
        if score > best_score:
            best, best_score = answer, score
    return best, "Bester von %d Versuchen (Bewertung %d/10)" % (len(answers), best_score)


def refine(base, model, question, answer, args):
    critique, _ = chat(
        base, model,
        [{"role": "user", "content": CRITIQUE_PROMPT.format(question=question, answer=answer)}],
        temperature=0.0, max_tokens=220, timeout=args.timeout,
    )
    if "KEINE FEHLER" in (critique or "").upper():
        return answer, critique, False
    revised, _ = chat(
        base, model,
        [{"role": "user", "content": REVISE_PROMPT.format(question=question, answer=answer, critique=critique)}],
        temperature=0.1, max_tokens=args.max_tokens, timeout=args.timeout,
    )
    return (revised or answer), critique, True


# ------------------------------------------------------------------------ pipeline


def run(question, args):
    started = time.time()
    args.task = classify(question)

    context = ""
    sources = []
    if args.retrieval:
        docs = load_docs(args.retrieval)
        hits = retrieve(docs, question, args.docs)
        sources = [path for path, _ in hits]
        context = "\n\n".join("[%s]\n%s" % (path, text[:1600]) for path, text in hits)
        if not args.quiet:
            print("  Kontext: %d Datei(en)" % len(hits), file=sys.stderr)

    plan = ""
    if args.task in ("math", "code") or args.always_plan:
        plan, _ = chat(
            args.base, args.model,
            [{"role": "system", "content": SYSTEM},
             {"role": "user", "content": PLAN_PROMPT + "\n\n" + question}],
            temperature=0.2, max_tokens=320, timeout=args.timeout,
        )
        if not args.quiet:
            print("  Plan erstellt", file=sys.stderr)

    answers, usage = gather(args.base, args.model, question, args, plan, context)
    candidate, method = pick_best(args.base, args.model, question, answers, args)

    critique = ""
    revised = False
    final = candidate
    if not args.no_refine:
        final, critique, revised = refine(args.base, args.model, question, candidate, args)

    return {
        "question": question,
        "task": args.task,
        "answer": final,
        "method": method,
        "refined": revised,
        "critique": critique,
        "plan": plan,
        "sources": sources,
        "candidates": answers,
        "attempts": len(answers),
        "seconds": round(time.time() - started, 2),
        "tokens": dict(usage),
    }


# ----------------------------------------------------------------------------- eval

EVAL_TASKS = [
    ("Was ist 17*23?", ["391"]),
    ("Ein Zug faehrt 90 Minuten lang 80 km/h. Wie viele Kilometer sind das?", ["120"]),
    ("5 Maschinen brauchen fuer 5 Teile 5 Minuten. Wie lange brauchen 100 Maschinen fuer 100 Teile?", ["5"]),
    ("Ein Hemd kostet 40 Euro und wird um 15 Prozent reduziert. Was kostet es?", ["34"]),
    ("Was ergibt 144/12+7*3?", ["33"]),
    ("Drei aufeinanderfolgende Zahlen ergeben 48. Was ist die groesste?", ["17"]),
    ("Wie viele Minuten sind 2,5 Stunden?", ["150"]),
    ("Ein Rechteck ist 7 cm lang und 4 cm breit. Wie gross ist die Flaeche in cm2?", ["28"]),
]


def evaluate(args):
    wins = {"single": 0, "boost": 0, "tie": 0}
    rows = []
    for question, expected in EVAL_TASKS:
        single, _ = chat(
            args.base, args.model,
            [{"role": "system", "content": SYSTEM}, {"role": "user", "content": question + "\n\nANTWORT: <Zahl>"}],
            temperature=0.0, max_tokens=300, timeout=args.timeout,
        )
        boosted = run(question, args)
        single_ok = extract_answer(single) in [normalize(e) for e in expected]
        boost_ok = extract_answer(boosted["answer"]) in [normalize(e) for e in expected]
        if single_ok and boost_ok:
            wins["tie"] += 1
        elif boost_ok:
            wins["boost"] += 1
        elif single_ok:
            wins["single"] += 1
        rows.append((question[:52], "ok" if single_ok else "nein", "ok" if boost_ok else "nein"))
        print("  %-54s einzeln=%-4s boost=%s" % rows[-1])

    total = len(EVAL_TASKS)
    print("\nErgebnis von %d Aufgaben:" % total)
    print("  einzeln: %d richtig" % (wins["single"] + wins["tie"]))
    print("  boost:   %d richtig" % (wins["boost"] + wins["tie"]))
    print("  besser:  %d | schlechter: %d | gleich: %d" % (wins["boost"], wins["single"], wins["tie"]))
    print("\nKleine Stichprobe, nur Rechenaufgaben. Das ist ein Indiz, kein Beweis.")


# ----------------------------------------------------------------------------- main


def main():
    parser = argparse.ArgumentParser(description="Qualitaetsschicht fuer lokale Modelle (Dream-Bundle).")
    parser.add_argument("question", nargs="?", help="Frage an das Modell")
    parser.add_argument("--base", default=DEFAULT_BASE, help="OpenAI-kompatible Basis-URL (Default: %s)" % DEFAULT_BASE)
    parser.add_argument("--model", default=DEFAULT_MODEL, help="Modellname (Default: %s)" % DEFAULT_MODEL)
    parser.add_argument("--passes", type=int, default=5, help="Anzahl unabhaengiger Versuche (Default: 5)")
    parser.add_argument("--temp", type=float, default=0.8, help="Temperatur der Versuche (Default: 0.8)")
    parser.add_argument("--max-tokens", type=int, default=700, dest="max_tokens")
    parser.add_argument("--timeout", type=int, default=180)
    parser.add_argument("--retrieval", metavar="DIR", help="Ordner mit .md/.txt durchsuchen und als Kontext geben")
    parser.add_argument("--docs", type=int, default=3, help="Wie viele Dateien als Kontext (Default: 3)")
    parser.add_argument("--always-plan", action="store_true", dest="always_plan", help="Plan auch bei allgemeinen Fragen")
    parser.add_argument("--no-refine", action="store_true", dest="no_refine", help="Kritik und Ueberarbeitung auslassen")
    parser.add_argument("--eval", action="store_true", help="Messlauf: einzeln gegen Pipeline")
    parser.add_argument("--json", action="store_true", dest="as_json", help="Ergebnis als JSON inkl. Zwischenschritte")
    parser.add_argument("--quiet", action="store_true", help="Keine Zwischenmeldungen")
    args = parser.parse_args()

    if args.eval:
        evaluate(args)
        return

    if not args.question:
        parser.print_help()
        raise SystemExit(2)

    result = run(args.question, args)
    if args.as_json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return

    print(result["answer"])
    if not args.quiet:
        print(
            "\n[%s | %s | %d Versuche | %.1fs%s]"
            % (
                result["task"],
                result["method"],
                result["attempts"],
                result["seconds"],
                " | ueberarbeitet" if result["refined"] else "",
            ),
            file=sys.stderr,
        )
        if result["sources"]:
            print("[Quellen: %s]" % ", ".join(result["sources"]), file=sys.stderr)


if __name__ == "__main__":
    main()
