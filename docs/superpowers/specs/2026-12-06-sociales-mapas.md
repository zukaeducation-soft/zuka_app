# Sociales del Preicfes: mapas reales, líneas de tiempo y escenas que se manipulan

Pedido del usuario (2026-12-03, en cola tras Matemáticas, Ciencias, Inglés y Lectura; «Sí, Sociales» el 2026-12-06): rehacer
Sociales y Ciudadanas con **mapas realistas** (relieve, costas y ríos de verdad, nada de «figuras planas y feas»), herramientas de
mapas e historia, **historia contada de manera muy entretenida** y un diseño profesional con ilustraciones propias de las ciencias
sociales. Referencia de mapa que pasó el usuario: un HTML con los contornos reales de los departamentos, un `<path>` por
departamento, San Andrés en recuadro y un `render()` por datos.

## Diagnóstico

12 mundos, 32 lecciones, 7 ejercicios por lección (más gimnasio y A–D), evaluaciones con `pregunta-examen` y 24 retos de gimnasio.
Todos los ejercicios son juegos de lectura sobre un texto en prosa (`genero-o-cita` en 31 lecciones, `dice-deduce` en 25,
`pinta-tipos` y `balanza-tesis` en 20). No hay un solo mapa que se toque, ni una línea de tiempo que se arme, ni un Estado que se
construya: Sociales se ve igual que Lectura.

## Diseño

### 1. Mapas reales guardados en la app

`tools/sc-geo.py` (se corre una vez; `python -I tools/sc-geo.py <carpeta con los geojson>`) deja:

- `js/games/sc-geo.js` (`SC_GEO`, generado): los 33 departamentos de Colombia con su contorno real (Natural Earth 10m, dominio
  público), su región natural, su capital y su centro; los ríos principales; los países vecinos recortados al lienzo; los 221
  países del mundo (Natural Earth 50m, proyección Equal Earth, ancho 1000) con su continente y su centro. Colombia va en un lienzo
  300 × 412 con `x = (lon + 79.3)·cos 4.5°·24 + 4`, `y = (12.75 − lat)·24 + 4` (`SC_GEO.colombia.p(lon, lat)`); San Andrés en
  recuadro arriba a la izquierda.
- `brand/mapas/colombia-relieve.webp` (sombreado gris, 128 = plano, para mezclar con `overlay`) y `colombia-altura.webp` (gris =
  altura), de AWS Terrain Tiles. Fuentes y licencias en `brand/mapas/FUENTES.md`.

Faltan ríos que Natural Earth no trae (Guaviare, Sinú, San Jorge, Arauca): se pueden sumar de OpenStreetMap (ODbL, con atribución)
cuando su servidor responda.

### 2. Kits

- **`js/games/sc-mapa-kit.js`** (`SCM`, estilos `css/sociales-mapas.css`): `SCM.carta(o)` pinta Colombia, una región o el mundo
  con relieve, ríos, capitales y rótulos (colores solo de la gama por variables, claro y oscuro). Juegos: `sc-ubica` (arrastrar
  fichas a su lugar del mapa), `sc-pinta` (pintar territorios por categoría), `sc-ruta` (trazar un recorrido por lugares en orden:
  una campaña, una migración, una ruta comercial) y `sc-tematico` (leer un mapa temático con su leyenda). Paso de Explora
  **`territorio`** (`js/explora-territorio.js`): un mapa real que se ilumina, se recorre y se rotula por momentos, para las
  explicaciones de mapa e historia.
- **`js/games/sc-kit.js`** (`SC`, estilos `css/sociales.css`): `sc-linea` (línea de tiempo con siglos y décadas: soltar cada hecho
  en su año, con acercamiento), `sc-causa` (cadena de causas y consecuencias con flechas), `sc-red` (red de un problema complejo:
  dimensiones y efectos), `sc-poder` (el edificio del Estado: ramas, órganos de control, organización electoral y niveles),
  `sc-puerta` (cada caso a su mecanismo de protección o participación), `sc-actores` (una escena con personas dibujadas: intereses,
  quién acepta qué solución), `sc-fuente` (una fuente dibujada como tal: carta antigua, periódico de época, caricatura, afiche,
  foto, discurso; qué prueba y qué no, quién, cuándo y para qué), `sc-mercado` (oferta y demanda: correr las curvas ante un hecho),
  `sc-grafica` (barras, líneas o pirámide de población: qué afirmación apoya), `sc-urna` (votos, umbrales y mayorías) y
  `sc-camino` (un trámite o proceso dibujado como camino con estaciones).

Contrato de siempre: `grade` pura, `solve`, `errores` sin la respuesta, `create` con `peek`, sin avisos en vivo (sirven en
evaluaciones), arrastres con `zk()`, todo dibujado con código y las piezas `DIB` para personas.

### 3. La lección

Cada lección cambia sus ejercicios por **7 juegos distintos** de los dos kits (máximo dos de los viejos de lectura o `lc-`), al
menos **dos sobre un mapa real o una línea de tiempo** cuando el tema es territorio o historia, y un texto corto de contexto donde
haga falta (`doc`). Las lecciones de historia (`historia`, `mundo`) y de mapas (`bases-2`, `geografia`) cuentan su explicación con el
paso `territorio`: la historia se narra como un relato con personajes, lugares y fechas sobre el mapa que se mueve.

### 4. Evaluación y gimnasio

Por lección, una `pregunta-examen` (la forma del examen real) y **dos** ejercicios `sc-` nuevos con otros datos. Los 24 retos del
gimnasio se reemplazan por id en `js/gimnasio-icf-sc-<mundo>.js` (mismo id, nivel y lecciones): 3 o 4 pasos `sc-` sobre una misma
situación.

## Pruebas

`tests/sc-kit.test.js` y `tests/sc-mapa.test.js` (cada juego: la solución gana, una respuesta errada pierde, `errores` sin la
respuesta, sin colores fijos; los datos de `SC_GEO` completos) y `tests/sc-viva.test.js` (`SC=<mundo>`: 7 juegos distintos, mapas
o líneas de tiempo donde toca, pistas que no regalan, evaluación y gimnasio).

## Estado

Hecho (2026-12-06): las 32 lecciones de los 12 mundos tienen 7 juegos `sc-` distintos (los dos kits se usan casi enteros), las de
territorio e historia con dos o más sobre el mapa real o la línea de tiempo, y su `practica` al día. `bases-2`, `geografia-1`,
`historia-*` y `mundo-*` cuentan su explicación sobre el mapa real con pasos `territorio` (relatos con personajes, lugares y fechas, y
un «Tu turno» de tocar el mapa); los mapas planos de `bases-2` y `mundo-2` pasaron al mapa real. Las 9 lecciones de economía,
historia y mundo ganaron capítulos con `xpDetalla` (12 capítulos, más de 1100 palabras). Evaluaciones: una A–D por lección más dos
juegos `sc-`; las demás preguntas A–D de antes se conservan en `js/courses/preicfes-sc-repaso.js` (el banco de simulacros de los
docentes sigue con 81 de Sociales). Los 24 retos del gimnasio, en `js/gimnasio-icf-sc-<mundo>.js`. El kit de juegos se llama
`SOC` (no `SC`: ese nombre ya lo usa `js/viz.js`); iconos en `SOC.ICONOS`. `sc-puerta` y `sc-poder` aceptan `ayuda`, `aviso` y
`lema` para no hablar siempre de «mecanismos» o de «el poder público».

Verificación de datos (2026-12-06, cuatro revisores, uno por cada tres mundos): unas 30 correcciones. Las principales:
- Plazos y normas:
  - el derecho de petición para pedir documentos o información tiene 10 días hábiles, no 15 (Ley 1755 de 2015, art. 14);
  - las hidroeléctricas pagan transferencias a los municipios, no regalías (Ley 99 de 1993, art. 45);
  - un parque se reemplaza por otro de características iguales o mejores (Decreto 1504 de 1998).
- Pobreza:
  - el mapa departamental de pobreza multidimensional quedó con las cifras del DANE (ECV 2018);
  - la pobreza monetaria de 2023 quedó en 34,6 %, la cifra que revisó el DANE.
- Mapas:
  - Putumayo pasó a la clase de menos de 20 % de población indígena;
  - el oro de aluvión se explota en 13 a 15 departamentos.
- Historia:
  - la Gran Colombia nació en Angostura (1819);
  - el tratado Urrutia-Thomson se firmó en 1914 y se ratificó en 1921;
  - Mandela fue arrestado en 1962;
  - Galán fue el único candidato asesinado antes de la séptima papeleta;
  - en Panamá en 1903, el ferrocarril no llevó a las tropas;
  - el telegrama de las bananeras se envió horas después de los hechos;
  - la Constitución de Rionegro no se votó popularmente;
  - la educación quedó bajo la Iglesia por la Constitución de 1886 y el Concordato.

Confirmados, entre otros: exportaciones de 2023, deforestación del IDEAM, clases de densidad, plebiscito de 2016, curules de 1991,
consultas populares y umbrales de la Ley 1757, independencias de África y coordenadas.

Sigue dudoso:
- Datos confirmados solo de memoria, sin consultar la fuente en la sesión:
  - inflación 2013–2018;
  - pobreza monetaria 2018 y 2020;
  - censo de 1985 por edades;
  - Palenque reconocido en 1713;
  - Nariño imprime los Derechos en 1793 (otras fuentes dicen 1794).
- Las tres simplificaciones jurídicas se corrigieron el mismo día: las demandas contra las autoridades empiezan en la justicia
  administrativa y pueden llegar al Consejo de Estado; los zenúes viven en Córdoba y Sucre; la policía puede entrar sin orden en
  casos como la flagrancia.
- Las cartas, periódicos y volantes de época son recreaciones, y lo dicen.
- Regiones naturales por departamento aproximadas (solo el Chocó cuenta como Pacífica).
- Faltan ríos que Natural Earth no trae (Guaviare, Sinú, San Jorge, Arauca).
- En el paso `territorio` con una `caja` pequeña, el primer cuadro sale un instante muy ampliado y luego se acomoda.
- En el celular, un arrastre que empieza sobre el mapa desplaza la página (las fichas sí se arrastran con lupa).
