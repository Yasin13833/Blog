"""Find relative imports whose file name case does not match on Linux."""
import os
import re
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "Front/src"
EXTS = ["", ".js", ".jsx", ".ts", ".tsx", ".json", ".css", "/index.js", "/index.jsx"]
PATTERN = re.compile(r"""(?:from\s+|import\s+)['"](\.{1,2}/[^'"]+)['"]""")

problems = []
for base, _, files in os.walk(ROOT):
    for name in files:
        if not name.endswith((".js", ".jsx", ".ts", ".tsx")):
            continue
        path = os.path.join(base, name)
        with open(path, encoding="utf-8") as handle:
            text = handle.read()
        for target in PATTERN.findall(text):
            resolved = os.path.normpath(os.path.join(base, target))
            if any(os.path.isfile(resolved + ext) for ext in EXTS):
                continue
            folder = os.path.dirname(resolved)
            stem = os.path.basename(resolved)
            match = []
            if os.path.isdir(folder):
                match = [f for f in os.listdir(folder) if f.lower().startswith(stem.lower())]
            problems.append(f"{path}: {target} -> " + (f"case mismatch {match}" if match else "missing"))

print("\n".join(problems) if problems else "no case problems")
