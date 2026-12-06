# Fuentes de los mapas de Sociales

Generados con `tools/sc-geo.py` (spec `docs/superpowers/specs/2026-12-06-sociales-mapas.md`).

- **Natural Earth** (https://www.naturalearthdata.com), dominio público: `ne_10m_admin_1_states_provinces` (departamentos),
  `ne_10m_admin_0_countries` (vecinos), `ne_10m_rivers_lake_centerlines` (ríos), `ne_10m_populated_places_simple` (capitales),
  `ne_50m_admin_0_countries` (mundo). Copia usada: github.com/nvkelso/natural-earth-vector (rama master, 2026-12-06).
- **Relieve y altura** (`colombia-relieve.webp`, `colombia-altura.webp`): AWS Terrain Tiles, formato terrarium, zoom 7
  (https://registry.opendata.aws/terrain-tiles/). Datos de SRTM, GMTED2010 y ETOPO1 (dominio público, USGS/NASA/NOAA) y otros
  conjuntos abiertos listados en https://github.com/tilezen/joerd/blob/master/docs/attribution.md. Sombreado y altura calculados
  por Zuka.
