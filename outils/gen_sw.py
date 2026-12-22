"""Régénère sw.js (liste des fichiers à mettre en cache + version).
À lancer depuis la racine du dépôt après chaque modification : python3 outils/gen_sw.py"""
import os, hashlib, json
CORE = ["./", "index.html", "data.json", "quiz.json", "manifest.webmanifest", "favicon.svg", "apple-touch-icon.png",
        "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"]
IMAGES = sorted("img/" + f for f in os.listdir("img"))
h = hashlib.sha1()
for f in CORE[1:] + IMAGES:
    h.update(open(f, "rb").read())
tpl = open("outils/sw.template.js", encoding="utf-8").read()
out = (tpl.replace("__VERSION__", "capcivique-" + h.hexdigest()[:10])
          .replace("__CORE__", json.dumps(CORE)).replace("__IMAGES__", json.dumps(IMAGES)))
open("sw.js", "w", encoding="utf-8").write(out)
print("sw.js :", h.hexdigest()[:10], len(CORE) + len(IMAGES), "fichiers")
