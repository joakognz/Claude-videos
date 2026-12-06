"""Recorta el borde transparente de los PNG de public/iconos/ (deja 24 px de margen) y rehace _muestrario.png con
todos los iconos de la carpeta y su nombre, sobre el fondo de la serie."""
import glob, os, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARPETA = os.path.join(ROOT, "public", "iconos")
for p in sys.argv[1:]:
    im = Image.open(p).convert("RGBA")
    caja = im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
    if caja:
        m = 24
        im = im.crop((max(0, caja[0] - m), max(0, caja[1] - m), min(im.width, caja[2] + m), min(im.height, caja[3] + m)))
    im.save(p)

pngs = sorted(p for p in glob.glob(os.path.join(CARPETA, "*.png")) if not os.path.basename(p).startswith("_"))
COL, CEL = 6, 300
filas = (len(pngs) + COL - 1) // COL
hoja = Image.new("RGB", (COL * CEL, filas * CEL + 90), "#0B0D12")
d = ImageDraw.Draw(hoja)
try:
    letra = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 24)
    titulo = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 34)
except OSError:
    letra = titulo = ImageFont.load_default()
d.text((30, 26), "Iconos de la serie · public/iconos/  (componentes: src/master/componentes/Iconos.tsx)", fill="#D97757", font=titulo)
for i, p in enumerate(pngs):
    im = Image.open(p).convert("RGBA")
    im.thumbnail((CEL - 70, CEL - 90))
    x, y = (i % COL) * CEL, (i // COL) * CEL + 90
    hoja.paste(im, (x + (CEL - im.width) // 2, y + 20 + (CEL - 90 - im.height) // 2), im)
    nombre = os.path.basename(p)[:-4]
    w = d.textlength(nombre, font=letra)
    d.text((x + (CEL - w) / 2, y + CEL - 52), nombre, fill="#C9CFDA", font=letra)
hoja.save(os.path.join(CARPETA, "_muestrario.png"))
print(f"{len(pngs)} iconos en public/iconos/_muestrario.png")
