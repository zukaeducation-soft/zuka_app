# Curso Álgebra Lineal (`lin`)

Pedido del 2026-12-07: «crear, usando los libros, talleres y parciales, el curso completo de álgebra lineal, que visualmente sea
muy profesional e ilustrativo». Material: tres textos universitarios, notas de clase escaneadas (1 a 20), talleres de 2019 y
exámenes parciales 1 a 3 de varios semestres (2014–2017). Todo el contenido es original; la app nunca nombra el material.

## Estructura

- `js/courses/lineal-base.js`: `LIN_TEMARIO` (10 mundos, 37 lecciones), `LIN_PREFIJO` (prefijo de los juegos de cada mundo),
  `LIN_CORTES` (tres cortes), `COURSE_LIN` (id `lin`, color `#5aa0ff`, borrador) y `LIN` (`leccion`, `prueba`, `exa` y los
  ayudantes de `ICF`).
- `js/courses/lineal-lin-N.js`: una lección por archivo (`LIN.leccion`). `js/courses/lineal.js` (después de `data.js`) pone en el
  mapa los mundos completos, con su evaluación `exam-lin-<mundo>` (tres preguntas por lección), y deja los demás «En preparación».
- `js/games/lin-kit.js` (`LK`): cuentas exactas con fracciones y piezas de dibujo comunes (matriz con corchetes, vector, plano con
  rejilla, flecha con punta llena, rejilla deformada por una matriz, 3D en perspectiva). Estilos al final de `css/explora.css`.
- `js/games/lin-escena-N.js`: los 7 u 8 juegos con escena de cada lección (ninguno repetido en el curso; prefijo del mundo).
- `js/explora-lin-N.js`: la explicación interactiva. `js/gimnasio-lin-M.js`: dos retos de Fuerza y dos de Élite por mundo.
- `js/courses/lineal-pruebas-K.js`: simulacros de los cortes (`LIN.prueba`): parcial de 110 minutos y quiz por corte. Corte 1:
  mundos 1–4 y quiz de sistemas; corte 2: mundos 5–7 y quiz de transformaciones; corte 3: mundos 8–10 y quiz de valores propios.
  Viven en el curso (`COURSE_LIN.cortes`, `COURSE_LIN.pruebas`, porque los archivos de datos van envueltos) y la pantalla del curso
  los muestra con `js/lin-pruebas.js` (`cursoPruebasHTML`).
- Láminas de los mundos en `js/worlds.js` (`lin-*` y `lineal`), guía de los juegos en `GUIDE_LIN` de `js/guia.js`
  (`node tools/guia-lin.js` la rehace), datos en el paquete `zuka-d-lin` (`tools/empaquetar.js`), dibujos planos (`VIVA.prefijos`).

## Cómo se escribe una lección

`2026-12-07-algebra-lineal-guia-lecciones.md` (estándar, archivos, claves A–D, contenido de cada lección). Pruebas
`tests/algebra-lineal.test.js` (`LIN=<mundo>` revisa uno solo).

## Estado

En construcción el 2026-12-07: un agente por mundo. Faltan videos, resúmenes y voz.
