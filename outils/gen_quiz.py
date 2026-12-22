"""Régénère quiz.json à partir de outils/quiz_src.py : python3 outils/gen_quiz.py"""
import json, sys
sys.path.insert(0, "outils")
from quiz_src import Q
d = json.load(open("data.json", encoding="utf-8"))
subs = {s["id"]: s for t in d["themes"] for s in t["subs"]}
out = {}
for sid, qs in Q.items():
    pages = [p["id"] for p in subs[sid]["pages"]]
    arr = []
    for q, good, wrong, e, f in qs:
        m = [p for p in pages if f in p]
        if len(m) != 1: m = [p for p in pages if p.endswith(f)]
        assert len(m) == 1, (sid, f, m)
        arr.append({"q": q, "a": [good] + wrong, "e": e, "f": m[0]})
    out[sid] = arr
json.dump(out, open("quiz.json", "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(sum(len(v) for v in out.values()), "questions")
