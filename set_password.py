#!/usr/bin/env python3
"""Change the site password. Usage: python3 set_password.py "new password"
Run from the repo root (the folder containing assets/). Then commit and push."""
import sys, re, hashlib
if len(sys.argv) != 2: sys.exit('Usage: python3 set_password.py "new password"')
path = "assets/gate.js"
js = open(path, encoding="utf-8").read()
salt = re.search(r'S="([^"]+)"', js).group(1)
digest = hashlib.sha256((salt + sys.argv[1]).encode()).hexdigest()
js = re.sub(r'H="[0-9a-f]{64}"', 'H="%s"' % digest, js)
open(path, "w", encoding="utf-8").write(js)
print("Password updated. Commit and push assets/gate.js.")
