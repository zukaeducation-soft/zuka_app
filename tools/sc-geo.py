"""Mapas reales para Sociales del Preicfes (spec 2026-12-06-sociales-mapas).

Toma datos libres y deja todo guardado en la app (sin red al usarla):
- Natural Earth 10m (dominio público): departamentos de Colombia, ríos, capitales y países vecinos.
- Natural Earth 50m (dominio público): países del mundo.
- AWS Terrain Tiles «terrarium» (zoom 7; SRTM, GMTED, ETOPO; ver brand/mapas/FUENTES.md): relieve sombreado y altura.

Escribe js/games/sc-geo.js (SC_GEO, generado: no editar a mano), brand/mapas/colombia-relieve.webp y colombia-altura.webp.
uso: python -I tools/sc-geo.py <carpeta con los geojson de Natural Earth> [--sin-relieve]
"""
import sys, os, io, json, math, time, urllib.request

RAW = sys.argv[1]
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SIN_RELIEVE = '--sin-relieve' in sys.argv


def carga(n):
    with open(os.path.join(RAW, n + '.geojson'), encoding='utf8') as f:
        return json.load(f)['features']


def anillos(geom):
    if geom['type'] == 'Polygon': return [geom['coordinates']]
    if geom['type'] == 'MultiPolygon': return geom['coordinates']
    return []


def dp(pts, tol):
    """Douglas-Peucker sobre puntos ya proyectados."""
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True
    pila = [(0, len(pts) - 1)]
    while pila:
        a, b = pila.pop()
        ax, ay = pts[a]; bx, by = pts[b]; dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy) or 1e-9
        mx, mi = -1, -1
        for i in range(a + 1, b):
            px, py = pts[i]
            d = abs(dy * px - dx * py + bx * ay - by * ax) / L if (dx or dy) else math.hypot(px - ax, py - ay)
            if d > mx: mx, mi = d, i
        if mx > tol:
            keep[mi] = True; pila += [(a, mi), (mi, b)]
    return [p for p, k in zip(pts, keep) if k]


def recorta(pts, x0, y0, x1, y1):
    """Sutherland-Hodgman: recorta un polígono a un rectángulo."""
    def corte(p, dentro, inter):
        out = []
        for i in range(len(p)):
            a, b = p[i - 1], p[i]
            if dentro(b):
                if not dentro(a): out.append(inter(a, b))
                out.append(b)
            elif dentro(a): out.append(inter(a, b))
        return out
    def ix(x):
        return lambda a, b: (x, a[1] + (b[1] - a[1]) * (x - a[0]) / ((b[0] - a[0]) or 1e-9))
    def iy(y):
        return lambda a, b: (a[0] + (b[0] - a[0]) * (y - a[1]) / ((b[1] - a[1]) or 1e-9), y)
    for dentro, inter in ((lambda p: p[0] >= x0, ix(x0)), (lambda p: p[0] <= x1, ix(x1)), (lambda p: p[1] >= y0, iy(y0)), (lambda p: p[1] <= y1, iy(y1))):
        if not pts: break
        pts = corte(pts, dentro, inter)
    return pts


def d_de(polis, cerrar=True):
    s = []
    for p in polis:
        if len(p) < (3 if cerrar else 2): continue
        s.append('M' + 'L'.join(f'{x:.1f},{y:.1f}'.replace('.0,', ',') for x, y in p) + ('Z' if cerrar else ''))
    return ''.join(s).replace('.0L', 'L').replace('.0Z', 'Z')


# ------------------------------------------------------------------------------------------------ Colombia
LAT0, LONMIN, LATMAX, K = 4.5, -79.3, 12.75, 24.0
COS = math.cos(math.radians(LAT0))
W, H = 300, 412


def pc(lon, lat):
    return ((lon - LONMIN) * COS * K + 4, (LATMAX - lat) * K + 4)


def inv(x, y):
    return ((x - 4) / (COS * K) + LONMIN, LATMAX - (y - 4) / K)


# San Andrés va en un recuadro arriba a la izquierda, ampliado.
SAI_LON, SAI_LAT, SAI_K, SAI_X, SAI_Y = -81.75, 13.45, 20.5, 24, 12


def psai(lon, lat):
    return ((lon - SAI_LON) * COS * SAI_K * 3 + SAI_X, (SAI_LAT - lat) * SAI_K * 3 + SAI_Y)


NOMBRES = {'CO-ATL': 'Atlántico', 'CO-BOL': 'Bolívar', 'CO-BOY': 'Boyacá', 'CO-CAQ': 'Caquetá', 'CO-CHO': 'Chocó', 'CO-COR': 'Córdoba',
           'CO-GUA': 'Guainía', 'CO-NAR': 'Nariño', 'CO-QUI': 'Quindío', 'CO-SAP': 'San Andrés y Providencia', 'CO-VAU': 'Vaupés',
           'CO-DC': 'Bogotá'}
REGION = {  # región natural más usada en el colegio (aproximación por departamento)
    'Caribe': 'ATL BOL CES COR LAG MAG SUC', 'Pacífica': 'CHO', 'Andina': 'ANT BOY CAL CUN DC HUI NSA QUI RIS SAN TOL VAC CAU NAR',
    'Orinoquía': 'ARA CAS MET VID', 'Amazonía': 'AMA CAQ GUA GUV PUT VAU', 'Insular': 'SAP'}
REG = {f'CO-{c}': r for r, cs in REGION.items() for c in cs.split()}


def colombia():
    deps = []
    for f in carga('ne_10m_admin_1_states_provinces'):
        p = f['properties']
        if p['adm0_a3'] != 'COL' or not p['name']: continue
        iso = 'CO-DC' if p['name'] == 'Bogota' else p['iso_3166_2']
        proy = psai if iso == 'CO-SAP' else pc
        polis = []
        for poly in anillos(f['geometry']):
            ring = [proy(lon, lat) for lon, lat in poly[0]]
            r = dp(ring, 0.12 if iso in ('CO-DC', 'CO-SAP', 'CO-QUI', 'CO-RIS', 'CO-ATL') else 0.3)
            area = abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(r, r[1:] + r[:1]))) / 2
            if len(r) >= 3 and area > (0.02 if iso == 'CO-SAP' else 0.15): polis.append(r)
        if not polis: continue
        lon, lat = p.get('longitude'), p.get('latitude')
        cx, cy = proy(lon, lat) if lon is not None else polis[0][0]
        deps.append({'id': iso, 'n': NOMBRES.get(iso, p['name']), 'r': REG.get(iso, ''), 'd': d_de(polis), 'c': [round(cx, 1), round(cy, 1)]})
    deps.sort(key=lambda d: d['id'])
    # Capitales de departamento (y Bogotá).
    caps = []
    for f in carga('ne_10m_populated_places_simple'):
        p = f['properties']
        if p['adm0_a3'] != 'COL' or 'capital' not in p['featurecla']: continue
        lon, lat = f['geometry']['coordinates']
        x, y = (psai if lon < -80 else pc)(lon, lat)
        nom = {'Bogota': 'Bogotá'}.get(p['name'], p['name'])
        caps.append({'n': nom, 'p': [round(x, 1), round(y, 1)], 'k': 0 if p['featurecla'] == 'Admin-0 capital' else 1})
    caps.sort(key=lambda c: (c['k'], c['n']))
    # Ríos principales, recortados al lienzo.
    RIOS = ['Magdalena', 'Cauca', 'Atrato', 'Meta', 'Guaviare', 'Caquetá', 'Putumayo', 'Amazonas', 'Orinoco', 'Sinú', 'San Jorge',
            'Patía', 'Vichada', 'Inírida', 'Vaupés', 'Arauca', 'Apaporis', 'Baudó', 'San Juan', 'Cesar', 'Japurá', 'Içá', 'Negro', 'Guainía', 'Uaupés', 'Mira']
    rios = {}
    for f in carga('ne_10m_rivers_lake_centerlines'):
        p = f['properties']; nom = (p.get('name_es') or p.get('name') or '')
        nom = nom.replace('Río ', '').replace('Rio ', '').strip()
        if nom not in RIOS: continue
        g = f['geometry']; lines = g['coordinates'] if g['type'] == 'MultiLineString' else [g['coordinates']]
        for ln in lines:
            pts = [pc(lon, lat) for lon, lat in ln]
            tramo = []
            for q in pts:
                if 0 <= q[0] <= W and 0 <= q[1] <= H: tramo.append(q)
                elif tramo:
                    rios.setdefault(nom, []).append(dp(tramo, 0.4)); tramo = []
            if len(tramo) > 1: rios.setdefault(nom, []).append(dp(tramo, 0.4))
    nombre_rio = {'Japurá': 'Caquetá', 'Içá': 'Putumayo', 'Negro': 'Guainía', 'Uaupés': 'Vaupés'}
    rr = {}
    for n, ts in rios.items(): rr.setdefault(nombre_rio.get(n, n), []).extend(ts)
    rios = [{'n': n, 'd': d_de(ts, False)} for n, ts in sorted(rr.items())]
    # Países vecinos, recortados al lienzo.
    vec = []
    for f in carga('ne_10m_admin_0_countries'):
        p = f['properties']
        if p['ADM0_A3'] not in ('VEN', 'BRA', 'PER', 'ECU', 'PAN', 'CRI', 'NIC'): continue
        polis = []
        for poly in anillos(f['geometry']):
            ring = recorta([pc(lon, lat) for lon, lat in poly[0]], -2, -2, W + 2, H + 2)
            ring = dp(ring, 0.35)
            if len(ring) >= 3: polis.append(ring)
        if polis: vec.append({'id': p['ADM0_A3'], 'n': p['NAME_ES'] or p['NAME'], 'd': d_de(polis)})
    return deps, caps, rios, vec


# ------------------------------------------------------------------------------------------------ mundo (Equal Earth)
A1, A2, A3, A4 = 1.340264, -0.081106, 0.000893, 0.003796
MW = 1000


def ee(lon, lat):
    th = math.asin(math.sqrt(3) / 2 * math.sin(math.radians(lat)))
    t2 = th * th; t6 = t2 * t2 * t2
    x = 2 * math.sqrt(3) * math.radians(lon) * math.cos(th) / (3 * (9 * A4 * t6 * t2 + 7 * A3 * t6 + 3 * A2 * t2 + A1))
    y = th * (A4 * t6 * t2 * th * 0 + A1 + A2 * t2 + A3 * t6 + A4 * t6 * t2)
    s = MW / (2 * 2.7066)  # 2.7066 ≈ x máximo en lon = 180
    return (MW / 2 + x * s, 1.3173 * s - y * s)


def mundo():
    paises = []
    for f in carga('ne_50m_admin_0_countries'):
        p = f['properties']
        if p['ADM0_A3'] == 'ATA': continue
        polis = []
        for poly in anillos(f['geometry']):
            ring = dp([ee(lon, lat) for lon, lat in poly[0]], 0.45)
            if len(ring) >= 3: polis.append(ring)
        if not polis: continue
        cx, cy = ee(p['LABEL_X'], p['LABEL_Y'])
        paises.append({'id': p['ADM0_A3'], 'n': p['NAME_ES'] or p['NAME'], 'k': p['CONTINENT'], 'd': d_de(polis), 'c': [round(cx, 1), round(cy, 1)]})
    paises.sort(key=lambda q: q['id'])
    alto = round(ee(0, -60)[1] + 4)
    return paises, alto


# ------------------------------------------------------------------------------------------------ relieve
def relieve():
    import numpy as np
    from PIL import Image
    Z = 7; N = 2 ** Z
    def tx(lon): return (lon + 180) / 360 * N
    def ty(lat): return (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * N
    lo0, la1 = inv(0, 0); lo1, la0 = inv(W, H)
    x0, x1 = int(tx(lo0)), int(tx(lo1)); y0, y1 = int(ty(la1)), int(ty(la0))
    cache = os.path.join(RAW, 'terr'); os.makedirs(cache, exist_ok=True)
    mos = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), dtype=np.float32)
    for yy in range(y0, y1 + 1):
        for xx in range(x0, x1 + 1):
            fn = os.path.join(cache, f'{Z}_{xx}_{yy}.png')
            if not os.path.exists(fn):
                url = f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{xx}/{yy}.png'
                for k in range(5):
                    try:
                        b = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'zuka-mapas/1.0'}), timeout=60).read(); break
                    except Exception:
                        time.sleep(2 + 2 * k)
                open(fn, 'wb').write(b)
            a = np.asarray(Image.open(fn).convert('RGB')).astype(np.float32)
            mos[(yy - y0) * 256:(yy - y0 + 1) * 256, (xx - x0) * 256:(xx - x0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    S = 2  # píxeles por unidad del lienzo
    gx, gy = np.meshgrid(np.arange(W * S) + 0.5, np.arange(H * S) + 0.5)
    lon = (gx / S - 4) / (COS * K) + LONMIN; lat = LATMAX - (gy / S - 4) / K
    px = (lon + 180) / 360 * N * 256 - x0 * 256
    py = (1 - np.log(np.tan(np.radians(lat)) + 1 / np.cos(np.radians(lat))) / np.pi) / 2 * N * 256 - y0 * 256
    px = np.clip(px, 0, mos.shape[1] - 2); py = np.clip(py, 0, mos.shape[0] - 2)
    i0, j0 = py.astype(int), px.astype(int); fy, fx = py - i0, px - j0
    z = (mos[i0, j0] * (1 - fx) * (1 - fy) + mos[i0, j0 + 1] * fx * (1 - fy) + mos[i0 + 1, j0] * (1 - fx) * fy + mos[i0 + 1, j0 + 1] * fx * fy)
    z = np.maximum(z, 0)
    mpp = 111000 / (K * S)  # metros por píxel (aprox.)
    dzdx = np.gradient(z, axis=1) / mpp; dzdy = np.gradient(z, axis=0) / mpp
    ex = 2.2  # exageración
    az, alt = math.radians(315), math.radians(42)
    slope = np.arctan(ex * np.hypot(dzdx, dzdy)); aspect = np.arctan2(-dzdx, dzdy)
    sh = np.sin(alt) * np.cos(slope) + np.cos(alt) * np.sin(slope) * np.cos(az - aspect)
    sh = (sh - np.sin(alt)) * 1.9 + 0.5  # 0.5 = plano
    gris = np.clip(sh * 255, 0, 255).astype(np.uint8)
    gris[z <= 0] = 128
    out = os.path.join(ROOT, 'brand', 'mapas'); os.makedirs(out, exist_ok=True)
    Image.fromarray(gris, 'L').convert('RGB').save(os.path.join(out, 'colombia-relieve.webp'), quality=72, method=6)
    alt_img = np.clip(np.sqrt(z / 5000) * 255, 0, 255).astype(np.uint8)
    Image.fromarray(alt_img, 'L').convert('RGB').save(os.path.join(out, 'colombia-altura.webp'), quality=70, method=6)
    print('relieve', gris.shape, 'altura máx', int(z.max()))


deps, caps, rios, vec = colombia()
paises, malto = mundo()
if not SIN_RELIEVE: relieve()
js = ('// Generado por tools/sc-geo.py (spec 2026-12-06-sociales-mapas): no editar a mano. Datos: Natural Earth (dominio público).\n'
      '// Colombia: x = (lon + 79.3)·cos 4.5°·24 + 4, y = (12.75 − lat)·24 + 4, lienzo 300 × 412; San Andrés en recuadro arriba a la izquierda.\n'
      '// Mundo: proyección Equal Earth, ancho 1000.\n'
      'var SC_GEO = ' + json.dumps({
          'colombia': {'w': W, 'h': H, 'lat0': LAT0, 'lon0': LONMIN, 'lat1': LATMAX, 'k': K, 'sai': [6, 6, 64, 70],
                       'relieve': 'brand/mapas/colombia-relieve.webp', 'altura': 'brand/mapas/colombia-altura.webp',
                       'deps': deps, 'capitales': caps, 'rios': rios, 'vecinos': vec},
          'mundo': {'w': MW, 'h': malto, 'paises': paises},
      }, ensure_ascii=False, separators=(',', ':')) + ';\n'
      'SC_GEO.colombia.p = (lon, lat) => [(lon - SC_GEO.colombia.lon0) * Math.cos(SC_GEO.colombia.lat0 * Math.PI / 180) * SC_GEO.colombia.k + 4, (SC_GEO.colombia.lat1 - lat) * SC_GEO.colombia.k + 4];\n')
open(os.path.join(ROOT, 'js', 'games', 'sc-geo.js'), 'w', encoding='utf8').write(js)
print('deps', len(deps), 'capitales', len(caps), 'rios', [r['n'] for r in rios], 'vecinos', len(vec), 'paises', len(paises), 'bytes', len(js.encode()))
