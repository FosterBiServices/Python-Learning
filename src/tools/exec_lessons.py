"""Runs every lesson's code and prints what it prints, as JSON. Used by make_outputs.js and the tests.
Usage: python exec_lessons.py lessons.json workdir
Each lesson runs in its own namespace, step after step, in workdir (which holds the practice files). A step marked
error must raise: its output is what it printed, then the last line of the error, as Python shows it. Quiz code runs
after the steps, each in a copy of the lesson's namespace. The exercise solution runs on its own."""
import contextlib, io, json, os, sys, traceback
lessons = json.load(open(sys.argv[1], encoding="utf-8"))
os.chdir(sys.argv[2])
sys.path.insert(0, os.getcwd())   # like a notebook: a module next to it can be imported
import pandas as pd
pd.set_option("display.width", 80)

class Out:
    """One stdout for the whole run whose target changes per step, like a notebook's: a logger set up in one step
    (stream=sys.stdout) still prints in the next."""
    def __init__(self): self.buf = io.StringIO()
    def write(self, t): return self.buf.write(t)
    def flush(self): pass
OUT = Out()
sys.stdout = OUT

def run(code, ns, expect_error=False):
    buf = OUT.buf = io.StringIO()
    try:
        if True:
            exec(compile(code, "<lesson>", "exec"), ns)
    except Exception as e:
        last = traceback.format_exception_only(type(e), e)[-1].strip()
        if expect_error:
            return {"out": buf.getvalue() + last, "ok": True}
        return {"out": buf.getvalue() + last, "ok": False, "error": last}
    if expect_error:
        return {"out": buf.getvalue(), "ok": False, "error": "expected an error, got none"}
    return {"out": buf.getvalue().rstrip("\n"), "ok": True}

result = {"pandas": pd.__version__, "python": sys.version.split()[0], "lessons": {}}
for L in lessons:
    ns = {}
    steps = [run(s["code"], ns, s.get("error", False)) for s in L["steps"]]
    quiz = [run(q["code"], dict(ns)) for q in L["quiz"]]
    ex = run(L["exercise"]["solution"], {})
    result["lessons"][L["id"]] = {"steps": steps, "quiz": quiz, "exercise": ex}
sys.stdout = sys.__stdout__
print(json.dumps(result))
