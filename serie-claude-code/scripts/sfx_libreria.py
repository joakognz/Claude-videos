"""Catálogo de la librería de sonidos del usuario (repo privado joakognz/sonidos-videos) para Remotion.

  python scripts/sfx_libreria.py /home/user/sonidos-videos   → regenera src/master/sfxCatalogo.ts desde CATALOGO.md

Los episodios con "sonidos": "libreria" en su JSON usan solo archivos de esa librería (nunca sintetizados). Qué archivos
se copian a public/sfx/ lo decide scripts/cues.mjs, que además comprueba las reglas de rotación.
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
lib = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("SONIDOS_DIR", "/home/user/sonidos-videos")
rows, carpeta = [], None
for line in open(os.path.join(lib, "CATALOGO.md"), encoding="utf-8-sig"):
    m = re.match(r"## (0\d .+)", line)
    if m:
        carpeta = m.group(1).strip()
        continue
    m = re.match(r"\| (.+?) \| ([\d.]+) \| .*? \| ([\d.]+) \|", line)
    if m and carpeta and m.group(1) != "Archivo":
        rows.append((f"{carpeta}/{m.group(1)}", float(m.group(2)), float(m.group(3))))
out = [
    "/** Catálogo de la librería de sonidos del usuario (repo joakognz/sonidos-videos, CATALOGO.md): duración y pico (s).",
    " *  Generado con scripts/sfx_libreria.py. Los archivos usados se copian a public/sfx/ con su ruta original. */",
    "export const CATALOGO_SFX: Record<string, { dur: number; pico: number }> = {",
]
out += [f'  "{r}": {{ dur: {d}, pico: {p} }},' for r, d, p in rows]
out.append("};")
open(os.path.join(ROOT, "src", "master", "sfxCatalogo.ts"), "w").write("\n".join(out) + "\n")
print(f"{len(rows)} sonidos → src/master/sfxCatalogo.ts")
