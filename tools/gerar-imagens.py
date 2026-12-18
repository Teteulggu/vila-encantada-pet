"""Gera as imagens WebP responsivas do preview a partir de inf/pets/.

Uso: python tools/gerar-imagens.py
Saída: img/<nome>-640.webp, img/<nome>-<maior>.webp, img/og-1200x630.jpg,
       img/apple-touch-icon.png
No fechamento com o cliente, troque os arquivos em inf/pets/ pelas fotos reais
e rode de novo.
"""
from pathlib import Path
from PIL import Image, ImageDraw

SRC = Path("inf/pets")
OUT = Path("img")
OUT.mkdir(exist_ok=True)

LARGURAS = (640, 1200)

for f in sorted(SRC.iterdir()):
    if f.suffix.lower() not in (".webp", ".png", ".jpg", ".jpeg"):
        continue
    im = Image.open(f).convert("RGB")
    w, h = im.size
    # não amplia: se a original for menor que 1200, ela é a maior opção
    for largura in sorted({min(a, w) for a in LARGURAS}):
        altura = round(largura * h / w)
        im.resize((largura, altura), Image.LANCZOS).save(
            OUT / f"{f.stem}-{largura}.webp", "WEBP", quality=74, method=6
        )
        print(f"{f.name} -> {f.stem}-{largura}.webp ({largura}x{altura})")

# OG image 1200x630 (JPG: os scrapers de rede social não confiam em WebP)
og = Image.open(SRC / "02-banho.webp").convert("RGB")
w, h = og.size
alvo_ratio = 1200 / 630
nova_h = round(w / alvo_ratio)
topo = max(0, (h - nova_h) // 2)
og.crop((0, topo, w, topo + nova_h)).resize((1200, 630), Image.LANCZOS).save(
    OUT / "og-1200x630.jpg", "JPEG", quality=80, optimize=True
)
print("og-1200x630.jpg (1200x630)")

# Apple touch icon: fundo berry + patina creme
ICON = 180
ico = Image.new("RGB", (ICON, ICON), "#C2255C")
d = ImageDraw.Draw(ico)
d.ellipse((54, 78, 126, 150), fill="#FFF7EC")          # almofada
for cx, cy, r in ((40, 62, 17), (72, 44, 17), (108, 44, 17), (140, 62, 17)):
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill="#FFF7EC")
ico.save(OUT / "apple-touch-icon.png", "PNG", optimize=True)
print("apple-touch-icon.png (180x180)")
