# Robot de Zuka (el personaje de la app desde el 2026-12-01, spec 2026-12-01-robot-zuka): quita el fondo negro de las imágenes
# que entregó el usuario y deja una por pose en brand/robot/<pose>.webp (con transparencia, recortada y a 560 px de alto).
#   python -X utf8 tools/robot.py <carpeta con las imágenes originales>
# Las originales no van al repositorio. El mapa POSES dice qué archivo es cada pose.
import sys, os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

POSES = {            # pose de la app -> archivo original
    'hola': '25.jpg',    # saluda con la mano
    'think': '21.jpg',   # piensa, mano en la barbilla
    'cheer': '28.jpg',   # celebra con los puños arriba
    'sad': '24.jpg',     # triste, brazos caídos
    'gana': '18.jpg',    # celebra con trofeo y libros
    'bien': '27.jpg',    # pulgar arriba
    'duda': '19.jpg',    # se rasca la cabeza, con interrogación
    'abrazo': '22.jpg',  # brazos abiertos, con corazón
}
ALTO = 560

def recorta(src):
    im = Image.open(src).convert('RGB')
    a = np.asarray(im).astype(np.int16)
    mx, mn = a.max(axis=2), a.min(axis=2)
    # Fondo: negro o gris oscuro sin color (el resplandor del piso), unido al borde de la imagen. El azul marino del robot
    # tiene color (max - min grande) y no entra.
    oscuro = (mx < 118) & ((mx - mn) < 26)
    marcas, n = ndimage.label(oscuro)
    borde = np.unique(np.concatenate([marcas[0], marcas[-1], marcas[:, 0], marcas[:, -1]]))
    fondo = np.isin(marcas, borde[borde > 0])
    # Huecos encerrados (entre un brazo y el cuerpo): negro casi puro y de buen tamaño. La pantalla de la cara es azul marino.
    negro = (mx < 34) & ((mx - mn) < 14)
    m2, n2 = ndimage.label(negro & ~fondo)
    if n2:
        area = ndimage.sum(np.ones_like(m2), m2, index=np.arange(1, n2 + 1))
        fondo |= np.isin(m2, np.nonzero(area > 220)[0] + 1)
    # Se come un pixel del borde (el halo oscuro del JPG) y se suaviza.
    solido = ndimage.binary_erosion(~fondo, iterations=1)
    # Motas sueltas pequeñas (ruido del JPG en el fondo) fuera.
    m3, n3 = ndimage.label(solido)
    if n3:
        area = ndimage.sum(np.ones_like(m3), m3, index=np.arange(1, n3 + 1))
        solido = np.isin(m3, np.nonzero(area > 60)[0] + 1)
    alfa = Image.fromarray((solido * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.9))
    out = im.convert('RGBA'); out.putalpha(alfa)
    caja = Image.fromarray((solido * 255).astype(np.uint8)).getbbox()
    out = out.crop((max(0, caja[0] - 6), max(0, caja[1] - 6), min(im.width, caja[2] + 6), min(im.height, caja[3] + 6)))
    w = round(out.width * ALTO / out.height)
    return out.resize((w, ALTO), Image.LANCZOS)

def main():
    origen = sys.argv[1]
    raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
    destino = os.path.join(raiz, 'brand', 'robot'); os.makedirs(destino, exist_ok=True)
    medidas = {}
    for pose, archivo in POSES.items():
        img = recorta(os.path.join(origen, archivo))
        ruta = os.path.join(destino, pose + '.webp')
        img.save(ruta, 'WEBP', quality=86, method=6)
        medidas[pose] = img.size
        print(f'{pose}: {img.size[0]} x {img.size[1]}, {os.path.getsize(ruta) // 1024} KB')
    print('MEDIDAS', medidas)

if __name__ == '__main__':
    main()
