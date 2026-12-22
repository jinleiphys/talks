"""One line per tool call of a run.   python3 look.py <run.json>"""
import json, re, sys
d = json.load(open(sys.argv[1])); print(d["model"], d["arm"], d["i"], "rerun", d["sr"], "turns", d["turns"])
for i, t in enumerate(d["trace"]):
    a, r = t["args"], t["result"]
    if t["tool"] in ("run_fresco", "submit"):
        inp = a.get("input", ""); m = re.findall(r"(?:Cumulative REACTION|REACTION CROSS)[^\n]*", r, re.I)[-1:]
        e = [l.strip()[:110] for l in r.split("\n") if re.search(r"error|cannot|stop|end of file", l, re.I)][:2]
        print(i, t["tool"], r[:6].strip(), "| ap:", re.findall(r"\bap\s*=\s*[\d.]+", inp), re.findall(r"type=0[^\n]*", inp)[:1], "|", m, e, "| table" if "theta ratio" in r else "")
    else: print(i, t["tool"], str({k: str(v)[:110].replace("\n", " ; ") for k, v in a.items()}), "->", r[:90].replace("\n", " | "))
