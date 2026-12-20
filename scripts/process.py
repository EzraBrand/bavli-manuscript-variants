"""Censorship changes in the printed Bavli: from the comparison made in the AlHaTorah tab to a CSV and a summary.

Input: raw/<tractate>_changes.json, made in the browser (see README: the readings come from AlHaTorah's manuscript
panel, by courtesy of the Friedberg Project). Each change = a run of words where the Vilna print differs from the
Venice print (1520-23, before the censorship), found by a word-level diff, with the Pesaro print and the manuscripts
checked for each reading.

Output: out/<tractate>_censorship.csv   the term changes (one row per change), with links
        out/<tractate>_other_long.csv   other differences of 4+ words (not censorship by the term test; read by hand)
        out/<tractate>_summary.md
Run: py -3.13 -I scripts\\process.py "Avodah Zarah"
"""
import csv
import json
import sys
from collections import Counter
from pathlib import Path
from urllib.parse import quote

sys.stdout.reconfigure(encoding="utf-8")
HERE = Path(__file__).resolve().parent.parent
tr = sys.argv[1] if len(sys.argv) > 1 else "Avodah Zarah"
fn = tr.replace(" ", "_")
data = json.load(open(HERE / "raw" / f"{fn}_changes.json", encoding="utf-8"))
(HERE / "out").mkdir(exist_ok=True)

FINAL = {"כ": "ך", "מ": "ם", "נ": "ן", "פ": "ף", "צ": "ץ"}


def show(p):
    return " ".join(w[:-1] + FINAL.get(w[-1], w[-1]) if w else w for w in p.split(" "))


# rows read by hand and found not to be censorship (20-Dec-2026): (tractate, AlHaTorah ref, Vilna words)
NOT_CENSORSHIP = {("Avodah Zarah", "14b:5", "אדום"): "the colour red (black, white, red), not Edom",
                  ("Avodah Zarah", "14b:5", "אדום ושקל"): "the colour red, not Edom",
                  ("Avodah Zarah", "10b:1", "רומי"): "spelling (דרומאי / רומי)"}


def pattern(c):
    # a side with no term word: show its words when short (e.g. ע״ז, מומר), else "…"
    out = []
    for side, words in zip(c["pattern"].split("→"), (c["venice"], c["vilna"])):
        side = side.strip()
        out.append(words if side == "…" and len(words.split()) <= 2 else show(side))
    return " → ".join(out)


def row(c):
    amud = c["ref"].split(":")[0]
    return {"ref": f"{tr} {c['ref']} (AlHaTorah)", "kind": c["kind"], "venice_1520": c["venice"],
            "vilna": c["vilna"], "pattern": pattern(c),
            "pesaro_1509": c["pesaro"], "mss_with_venice": c["msVenice"], "mss_with_vilna": c["msVilna"],
            "n_mss": c["nms"], "context": f"{c['before']} ⟨…⟩ {c['after']}",
            "alhatorah": f"https://shas.alhatorah.org/Full/{quote(fn)}/{amud}"}


excluded = [c for c in data["changes"] if c["term"] and (tr, c["ref"], c["vilna"]) in NOT_CENSORSHIP]
T = [row(c) for c in data["changes"] if c["term"] and (tr, c["ref"], c["vilna"]) not in NOT_CENSORSHIP]
O = [row(c) for c in data["changes"] if not c["term"]]
for name, rows in ((f"{fn}_censorship.csv", T), (f"{fn}_other_long.csv", O)):
    with open(HERE / "out" / name, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, list(T[0] if T else O[0]))
        w.writeheader()
        w.writerows(rows)

kinds = Counter(r["kind"] for r in T)
pats = Counter(r["pattern"] for r in T)
ms_support = sum(1 for r in T if r["mss_with_venice"]) / max(len(T), 1)
pes = Counter(r["pesaro_1509"] for r in T)
lines = [f"# Censorship changes in the printed Bavli: {tr} (pilot)", "",
         f"Segments compared: {data['segs']:,} (AlHaTorah's segments); Vilna words: {data['words']:,}.",
         f"Fetched {data.get('fetched', '')}.", "",
         f"**{len(T):,} changes** with a term of the censorship (either side); {kinds['changed']} replaced, "
         f"{kinds['omitted in Vilna']} omitted in Vilna, {kinds['added in Vilna']} added in Vilna.",
         f"At least one manuscript has the Venice reading in {ms_support:.0%} of them; the Pesaro print agrees with "
         f"Venice in {pes['Venice'] / max(len(T), 1):.0%}.",
         f"Excluded by hand as not censorship: {len(excluded)} (listed in `scripts/process.py`).",
         f"Other differences of 4+ words (not matched by the term list): {len(O):,} (`{fn}_other_long.csv`).", "",
         "## Patterns (Venice → Vilna)", "", "| pattern | changes |", "|---|---:|"]
lines += [f"| {p} | {n} |" for p, n in pats.most_common(30)]
lines += ["", "`…` = words that are not in the term list; `∅` = nothing (an addition or an omission)."]
(HERE / "out" / f"{fn}_summary.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
print("\n".join(lines))
