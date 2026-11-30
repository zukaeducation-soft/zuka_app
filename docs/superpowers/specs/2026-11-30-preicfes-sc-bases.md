# Preicfes · Sociales y Ciudadanas · mundo base «Tiempo, Mapa y Estado»

Primer mundo de la ruta de Sociales (spec `2026-11-30-preicfes-formato-unico`). Va antes de Constitución y Estado y le da a un
estudiante de nivel muy bajo tres herramientas que el examen supone:
- contar el tiempo histórico;
- leer el mapa de Colombia;
- entender qué son una norma, una autoridad y el Estado.

Mundo `icf-sc-bases`, tres lecciones con el formato único: tres tramos y siete ejercicios 2-3-2. El octavo juego va al
calentamiento del gimnasio.

## Lecciones

| Lección | Texto de los ejercicios | Tramo 1 | Tramo 2 | Tramo 3 |
|---|---|---|---|---|
| `icf-sc-bases-1` Siglos, décadas y líneas de tiempo | «Cinco siglos en una plaza» (un pueblo boyacense) | año, década y siglo; el siglo de un año | cuánto tiempo pasó; la línea de tiempo | los años terminados en 00; examen: el siglo de la Independencia |
| `icf-sc-bases-2` El mapa de Colombia | «Un país en una hoja» | qué es un mapa (título, orientación, convenciones, escala); los puntos cardinales | Colombia en el mapa (mares y vecinos); regiones y departamentos | direcciones respecto a un lugar; examen: la escala |
| `icf-sc-bases-3` Norma, autoridad y Estado | «Las reglas de la cancha del barrio» | para qué sirven las reglas; normas morales, sociales y jurídicas | la autoridad legítima; el Estado (territorio, población, poder) | cuando una autoridad se pasa de sus reglas; examen: la autoridad legítima |

Las explicaciones están en `js/explora-icf-sc-bases.js`. Cada lección tiene su ilustración XLAB, que es lo que exige la prueba
de Sociales:
- una línea de tiempo en papel, con siglos y una marca que se arrastra;
- un mapa esquemático de Colombia, con la misma escala en los dos ejes, sobre agua. Trae rosa de los vientos, mares, vecinos sobre
  placas color tierra, regiones, ciudades, convenciones y escala;
- la cancha del barrio, con el cartel de reglas.

Los «Tu turno» se hacen sobre la escena: mover la marca en la línea de tiempo, llevar el barco al Pacífico o el punto a la
Amazonía, poner fichas o notas al margen. Solo la práctica del examen trae opciones A–D.

## Ejercicios

Ocho juegos de lectura por lección sobre su texto:
- **bases-1:** `genero-o-cita` (año → siglo), `ajusta-alcance` (siglo, década y duración), `pasos-del-proceso` (orden
  cronológico), `linea-vida` (Colonia, Independencia, siglo XX), `dice-deduce`, `comprueba-apuesta` (el siglo XXI empezó en 2001),
  `sella-parrafo` · gimnasio `tacha-resumen`.
- **bases-2:** `genero-o-cita` (qué elemento del mapa responde cada pregunta), `pasos-del-proceso` (cómo leer un mapa),
  `ajusta-alcance` (escala y orientación), `pinta-tipos`, `sella-parrafo` (los vecinos), `dice-deduce`, `todo-o-parte` ·
  gimnasio `tacha-resumen`.
- **bases-3:** `genero-o-cita` (clases de normas), `comprueba-apuesta`, `pasos-del-proceso`, `pilares` (autoridad legítima),
  `pinta-tipos` (elementos del Estado), `dice-deduce`, `sella-parrafo` · gimnasio `tacha-resumen`.

## Evaluación, gimnasio y ruta

- **Evaluación:** otro texto, «La feria que cumple cien años», con tres preguntas A–D por lección.
- **Gimnasio:** `js/gimnasio-icf-tiempo.js`, con un reto de Fuerza («La estación que volvió a abrir») y uno de Élite («El
  acueducto de la vereda»).
- **Ruta:** `icf-sc-constitucion-1` deja de ser la primera lección del componente. Ahora recuerda `icf-sc-bases-3`.

## Datos que se usan

- **Fechas:**
  - Batalla de Boyacá: 1819;
  - juntas de gobierno: 1810;
  - Constituciones: 1886 y 1991;
  - fundación de Bogotá: 1538.
- **Siglos:**
  - el siglo XX va de 1901 a 2000;
  - el XXI empezó en 2001.
- **Colombia:**
  - costas en el Caribe y el Pacífico, el único país de Suramérica con costas en los dos;
  - vecinos: Panamá, Venezuela, Brasil, Perú y Ecuador;
  - seis regiones naturales;
  - 32 departamentos y el Distrito Capital.

## Pruebas

`tests/preicfes-sc-bases.test.js` revisa:
- los siglos;
- la escala;
- que los «Tu turno» dibujados se puedan cumplir y no nazcan cumplidos;
- que los rótulos al margen vayan revueltos;
- que las respuestas de la evaluación estén repartidas.

También corren las pruebas de siempre del curso.

## Independent review (applied)

- **Map:**
  - The Amazon zone accepted points outside the country. It is now a point-in-polygon test inside the outline, south of 2.5° and
    east of −75.5°.
  - The scale bar did not measure what it said; it now reads «500 km» at 52 px.
  - The boat no longer counts as being at sea when it is on the Ecuador plate.
- **Exercises:**
  - The siglo XX EXCEPTO accepts paragraph 5, which also names the four events.
  - In lesson 1, the subtraction is no longer asked before it is taught. In lesson 2, the scale exercise moved to the third
    stretch, after multiplying.
  - Ambiguous items in `dice-deduce` and in a margin note were replaced.
  - The problem in lesson 3 now has options that compete.
- **Content:**
  - «Por tierra, limita con cinco países».
  - The two-digit trick applies to four-digit years.
  - «Más tarde, en 1991».
  - The timeline marker no longer gives away the year.
  - The exam practice uses new examples (1781, Pasto).
