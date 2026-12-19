"""Logo da Vila Encantada em WebP (selo com pata), paleta do design.md.
Uso: python tools/gerar-logo.py  →  public/img/logo-128.webp e logo-256.webp"""
from PIL import Image, ImageDraw

S = 512
INK = (42, 24, 56, 255)      # --ink
BERRY = (194, 37, 92, 255)   # --berry
BUTTER = (255, 209, 102, 255)  # --butter
AQUA = (46, 196, 182, 255)   # --aqua

img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(img)

# selo
d.ellipse([66, 66, 446, 446], fill=BERRY, outline=INK, width=18)

# estrelas (4 pontas)
def estrela(cx, cy, R, cor):
    r = R * 0.34
    pts = [(cx, cy - R), (cx + r, cy - r), (cx + R, cy), (cx + r, cy + r),
           (cx, cy + R), (cx - r, cy + r), (cx - R, cy), (cx - r, cy - r)]
    d.polygon(pts, fill=cor)

estrela(150, 150, 40, AQUA)
estrela(372, 366, 34, AQUA)

# pata: almofada + 4 dedos
def pata(cx, cy, w, h):
    d.ellipse([cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2],
              fill=BUTTER, outline=INK, width=12)

pata(256, 340, 168, 132)          # almofada
pata(168, 244, 78, 96)            # dedo esquerdo
pata(226, 208, 74, 92)            # dedo meio-esquerdo
pata(286, 208, 74, 92)            # dedo meio-direito
pata(344, 244, 78, 96)            # dedo direito

for size in (256, 128):
    img.resize((size, size), Image.LANCZOS).save(
        f"public/img/logo-{size}.webp", "WEBP", quality=90, method=6)
print("ok: public/img/logo-128.webp e logo-256.webp")
