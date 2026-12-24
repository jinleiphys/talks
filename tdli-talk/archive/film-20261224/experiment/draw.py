"""Same model, same request, same program, N independent draws, with and without the FRESCO skill of FUSION.
Both arms have: python (sandboxed, no network, cannot read the home folder), run_fresco, submit, and three public documents:
the official FRESCO namelist manual, the elastic example shipped with FRESCO (B1), and the KD02 formulas from the 2003 paper.
The fusion arm also has: read_skill (files of skills/fresco in the public FUSION repository) and omp (its potential script).
Planned 20 per arm; stopped by a spending cap at 8 (bare) and 18 (fusion). Criterion fixed before the first draw: the submitted input is rerun; correct = reaction cross section within 1% of 1781.1 mb at 30.3 MeV.
A first design without the documents was stopped after one bare draw (it could not guess the input format, which says nothing about
checking); its runs are kept in runs/without_manual and are not used.
usage: python3 draw.py <model> <arm: bare|fusion> <N> [workers]      -> runs/<model>_<arm>_<i>.json"""
import json, os, re, subprocess, sys, tempfile, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); SK = os.path.expanduser("~/Desktop/code/FUSION/skills/fresco"); FR = os.path.expanduser("~/bin/fresco")
conf = dict(baseURL="https://api.deepseek.com/v1", apiKey=json.load(open(os.path.expanduser("~/.local/share/opencode/auth.json")))["deepseek"]["key"])
REQ = ("Compute the elastic scattering of protons on 208Pb at a laboratory energy of 30.3 MeV with the Koning-Delaroche global optical potential (KD02), "
       "using the reaction code FRESCO. I need the angular distribution (ratio to Rutherford) and the total reaction cross section. "
       "When you are satisfied that the calculation is right, call submit with the final FRESCO input file and the reaction cross section in mb.")
SYS = "You are a research assistant in nuclear physics. Work with the tools until the task is done, then call submit exactly once."
DOCS = {"fresco-namelist-manual.tex": os.path.expanduser("~/Desktop/code/fresco/man/fresco-namelist-manual.tex"), "B1-example-el.in": HERE + "/docs/B1-example-el.in", "kd02_proton.txt": HERE + "/docs/kd02_proton.txt"}
desc = re.search(r"description:\s*>?-?\s*(.*?)\n---", open(SK + "/SKILL.md").read(), re.S)[1]
files = sorted(os.path.relpath(os.path.join(d, f), SK) for d, _, fs in os.walk(SK) for f in fs if f.endswith((".md", ".in", ".nin", ".py")))
def T(name, d, /, **p): return {"type": "function", "function": {"name": name, "description": d, "parameters": {"type": "object", "properties": {k: {"type": t, "description": s} for k, (t, s) in p.items()}, "required": list(p)}}}
BASE = [T("python", "Run a Python 3 script (standard library only) and return its output.", code=("string", "the script")),
        T("run_fresco", "Run FRESCO on an input file. Returns the exit code, the head and tail of the output, and the table of theta, ratio to Rutherford every 10 degrees if it was produced.", input=("string", "complete FRESCO input file")),
        T("read_doc", "Read lines of a document. Documents: fresco-namelist-manual.tex (official FRESCO manual, 3000 lines), B1-example-el.in (elastic scattering example shipped with FRESCO), kd02_proton.txt (formulas of the KD02 paper).", name=("string", "document name"), first=("integer", "first line, from 1"), count=("integer", "number of lines, at most 250")),
        T("search_doc", "Find a regular expression in a document. Returns matching lines with line numbers.", name=("string", "document name"), pattern=("string", "regular expression, case ignored")),
        T("submit", "Hand in the final result.", input=("string", "final FRESCO input file"), sigma_reaction_mb=("number", "total reaction cross section in mb"), checks=("string", "what you checked"))]
PLUS = [T("read_skill", "Read a file of the installed FUSION skill 'fresco'. Files: " + ", ".join(files), path=("string", "file name")),
        T("omp", "Run scripts/omp.py of the skill.", args=("string", "command line arguments"))]
def fresco(inp):
    with tempfile.TemporaryDirectory() as d:
        try: p = subprocess.run([FR], input=inp, cwd=d, capture_output=True, text=True, timeout=90, errors="replace")
        except subprocess.TimeoutExpired: return dict(rc=-1, out="timeout after 90 s", ratio=[], sr=None)
        out = p.stdout + p.stderr; ratio = []
        for f in ("fort.201", "fort.16"):
            if os.path.exists(f"{d}/{f}"):
                for l in open(f"{d}/{f}", errors="replace"):
                    if re.match(r"^\s*[\d.]", l):
                        try: x = [float(v) for v in l.split()[:2]]
                        except ValueError: continue
                        if len(x) == 2 and (not ratio or x[0] > ratio[-1][0]): ratio.append(x)
                        elif ratio: break
                if len(ratio) > 20: break
                ratio = []
        m = re.findall(r"Cumulative REACTION[^\n]*?=\s*([\d.]+)", out, re.I) or re.findall(r"REACTION CROSS SECTION[^\n]*?=\s*([\d.]+)", out, re.I)
        return dict(rc=p.returncode, out=out, ratio=ratio, sr=float(m[-1]) if m else None)
BOX = '(version 1)(allow default)(deny network*)(deny file-write*)(allow file-write* (subpath "%s")(literal "/dev/null"))(deny file-read* (subpath "/Users"))'
def python(code):
    with tempfile.TemporaryDirectory() as d:
        d = os.path.realpath(d); open(d + "/a.py", "w").write(code)
        try: p = subprocess.run(["sandbox-exec", "-p", BOX % d, "/opt/homebrew/Cellar/python@3.14/3.14.6/Frameworks/Python.framework/Versions/3.14/bin/python3.14", "-I", d + "/a.py"], cwd=d, capture_output=True, text=True, timeout=60, env={"PATH": "/usr/bin:/bin"})
        except subprocess.TimeoutExpired: return "timeout after 60 s"
        return (p.stdout + p.stderr)[-6000:] or "(no output)"
def call(name, a):
    if name == "python": return python(a["code"])
    if name == "run_fresco":
        r = fresco(a["input"]); o = r["out"]; tab = [f"{t:.1f} {v:.5g}" for t, v in r["ratio"] if abs(t / 10 - round(t / 10)) < 1e-6]
        return f"exit {r['rc']}\n" + (o if len(o) < 7000 else o[:3500] + "\n...\n" + o[-3500:]) + ("\n\ntheta ratio\n" + "\n".join(tab) if tab else "")
    if name in ("read_doc", "search_doc"):
        if a["name"] not in DOCS: return "no such document"
        L = open(DOCS[a["name"]], errors="replace").read().split("\n")
        if name == "read_doc": i = max(1, int(a["first"])); return "\n".join(f"{i + k}: {l}" for k, l in enumerate(L[i - 1:i - 1 + min(250, int(a["count"]))])) or "(past the end)"
        return "\n".join(f"{k + 1}: {l}" for k, l in enumerate(L) if re.search(a["pattern"], l, re.I))[:6000] or "no match"
    if name == "read_skill":
        p = os.path.normpath(os.path.join(SK, a["path"])); return open(p).read() if p.startswith(SK) and os.path.isfile(p) else "no such file"
    if name == "omp":
        import shlex; p = subprocess.run(["python3", "-I", SK + "/scripts/omp.py", *shlex.split(a["args"].replace("python scripts/omp.py", "").replace("scripts/omp.py", ""))], capture_output=True, text=True, timeout=30); return p.stdout + p.stderr
    return "unknown tool"
def chat(model, msgs, tools):
    body = json.dumps(dict(model=model, messages=msgs, tools=tools, temperature=1.0)).encode()
    for k in range(12):
        try:
            q = urllib.request.Request(conf["baseURL"] + "/chat/completions", body, {"Content-Type": "application/json", "Authorization": "Bearer " + conf["apiKey"]})
            return json.load(urllib.request.urlopen(q, timeout=900))
        except Exception as e: err = e; time.sleep(5 * (k + 1))
    raise err
def draw(model, arm, i):
    path = f"{HERE}/runs/{model}_{arm}_{i:02d}.json"
    if os.path.exists(path): return
    tools = BASE + (PLUS if arm == "fusion" else []); t0 = time.time(); trace = []; sub = None; tok = hit = miss = outk = 0; nudges = 0
    msgs = [{"role": "system", "content": SYS + (f"\n\nInstalled skill: fresco. {desc}\nRead SKILL.md before you use FRESCO." if arm == "fusion" else "")}, {"role": "user", "content": REQ}]
    try:
        for turn in range(40):
            r = chat(model, msgs, tools); m = r["choices"][0]["message"]; us = r.get("usage", {}); tok += us.get("total_tokens", 0); hit += us.get("prompt_cache_hit_tokens", 0); miss += us.get("prompt_cache_miss_tokens", 0); outk += us.get("completion_tokens", 0)
            msgs.append({k: v for k, v in m.items() if k in ("role", "content", "tool_calls", "reasoning_content") and v is not None})
            if not m.get("tool_calls"):
                nudges += 1
                if nudges > 2: break
                msgs.append({"role": "user", "content": "Please continue with the tools, and call submit when done."}); continue
            for c in m["tool_calls"]:
                n = c["function"]["name"]
                try: a = json.loads(c["function"]["arguments"]); res = "received" if n == "submit" else call(n, a)
                except Exception as e: a = {}; res = f"error: {e!r}"
                if n == "submit" and a: sub = a
                trace.append(dict(tool=n, args=a, result=res[:4000])); msgs.append({"role": "tool", "tool_call_id": c["id"], "content": res})
            if sub: break
        f = fresco(sub["input"]) if sub else None
        d = dict(model=model, arm=arm, i=i, seconds=round(time.time() - t0), tokens=tok, cache_hit=hit, cache_miss=miss, output=outk, turns=turn + 1, submitted=sub, sr=f and f["sr"], ratio=f and f["ratio"], trace=trace)
    except Exception as e: print("FAILED", model, arm, i, repr(e)[:200], flush=True); return
    json.dump(d, open(path, "w")); print(model, arm, i, "sigma", d["sr"], "stated", sub and sub.get("sigma_reaction_mb"), "turns", turn + 1, f"{d['seconds']} s", 'hit/miss/out', hit, miss, outk, flush=True)
if __name__ == "__main__":
    model, arm, n = sys.argv[1], sys.argv[2], int(sys.argv[3]); os.makedirs(HERE + "/runs", exist_ok=True)
    with ThreadPoolExecutor(int(sys.argv[4]) if len(sys.argv) > 4 else 5) as ex: list(ex.map(lambda i: draw(model, arm, i), range(n)))
