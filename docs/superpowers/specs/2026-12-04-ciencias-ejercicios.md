# Ciencias del Preicfes: ejercicios que se manipulan (2026-12-04)

Segunda etapa de rehacer Ciencias (la primera: `2026-12-04-ciencias-desde-cero`). La revisión encontró que casi todos los
ejercicios eran juegos de **leer un texto** («se siente comprensión lectora, no ciencia»). Se cambian por lo que ya se hizo
en Matemáticas (`2026-12-03-ma-hilo`, sección 2): juegos de manipulación directa que evalúan la idea.

## 1. Regla por lección

- **7 juegos propios** (`XG.tacto`, `XG.ensayo` o `XG.suelta` de `js/games/tacto-kit.js`), ninguno repetido en el curso,
  **al menos 3 dinámicos** (ensayo, suelta o `vive`) y uno de `tiros`, más la zona de examen (`completa-solucion`,
  `caza-error`, `opcion-examen`). Con el formato único (`piFormato`): 5 juegos y la zona en la lección, 2 al gimnasio y la
  A–D a la práctica.
- La meta es una **propiedad que se calcula**; la escena no dice la respuesta mientras se responde y al comprobar corre o
  revela. El error típico se puede armar y su aviso dice por qué falla.
- Es **ciencia que se ve**: el aparato o el ser vivo (con `BIO` en biología), física, química y biología correctas.
- Lo que el juego pide está enseñado en la explicación; `practica` lo pone después del capítulo que lo enseña.

## 2. Archivos

- `js/games/cn-<mundo>.js`: los juegos del mundo, con su `guia`; nombres `<mundo>-…`. Van en `index.html` después de los
  `ma-*`.
- `js/courses/preicfes-cn-<mundo>.js`: las lecciones nombran los juegos nuevos. Evaluaciones y gimnasios siguen con los
  juegos anteriores (pendiente, como en Matemáticas se hizo después).
- `js/explora-det-icf-cn-<mundo>.js`: `practica` con los nombres nuevos.

## 3. Pruebas

`tests/cn-hilo.test.js` (el molde de `tests/ma-hilo.test.js` sobre `PI_TEMARIO.ciencias`; uno solo: `CN=<mundo>`): formato,
tres dinámicos, sin repetir, la solución gana y es única, el azar no gana un ensayo, escenas sin números rotos, asas dentro
del lienzo, pista que no regala, `practica` al día y los 16 mundos rehechos.

## 4. Lo que sigue

Hilo entre lecciones (`conecta`, `prepara`), un ambiente por lección, y evaluaciones y gimnasios con los juegos nuevos.

## Estado

Hecho el 2026-12-05. Las 44 lecciones de los 16 mundos tienen 7 juegos propios (308 juegos nuevos, en
`js/games/cn-<mundo>.js`, nombres `<mundo>-…`), con al menos tres dinámicos y uno de `tiros` cada una; la zona de examen se
conservó. Salieron de las lecciones los juegos de lectura (`genero-o-cita`, `descarta-prueba`, `dice-deduce`,
`balanza-tesis`, `pista-tipo`, `lee-escala`, `ajusta-alcance`, `mayor-tramo`…) y los viejos de cada mundo; los que siguen en
evaluaciones y gimnasios se quedan. Pasan `tests/cn-hilo.test.js` y la suite completa.

Revisado en Node (escenas sin números rotos, asas dentro del lienzo, anchos estimados) y con el robot `tests/robot-tacto.js`
(`__tacto.probar(lección)`: abre cada juego en la lección real, lo resuelve como un dedo y comprueba). **No** se miró cada
juego a la vista: falta revisar encimados de rótulos y tamaños en celular.

Pendiente, anotado por los agentes que escribieron cada mundo:

- Ideas sin ejercicio propio: tipos de célula y anemia falciforme; transversal y longitudinal, lentes y reflexión total;
  conservación de la carga, conductores y aislantes; renovable y no renovable, conflicto de interés; mareas; enlace
  metálico y modelos atómicos; sobresaturación; amortiguadores y lluvia ácida; mutación al azar y estructuras homólogas.
- Cifras de modelo, no medidas: tiempos de pastilla y hielo, invernadero (11 °C por franja), camadas exactas, solubilidades
  redondeadas, bioacumulación ×10.
- Algunos enunciados piden una proporción que la explicación enseña solo en cualitativo (alambre, electroimán, inducción).
- Varias lecciones repiten `tacto` cuatro veces; `ondas-1` repite la mecánica de regla en un riel; `medir-dos-probetas` y
  `medir-piedra-sube` dejan ver el valor al fallar; `herencia-ciclo-cebolla` tiene pasos finos para el dedo.
- Las células de `celula` son dibujos propios (no `XLAB` ni `BIO`); el maíz, la gallina y la bromelia de ecosistemas usan
  figuras cercanas de `BIO`.
- Textos de lectura que quedaron declarados sin uso en `js/courses/preicfes-cn-*.js` (`FRIJOL`, `PENDULO`, `ATOMO`, `CARRO`…).

## Evaluaciones y gimnasio (2026-12-05, segunda entrega)

- **Las 16 evaluaciones** cambiaron sus ítems de lectura (`donde-buscar`, `lupa-evidencia`, `caso-nuevo`…) por juegos del
  mundo con datos nuevos (de 4 a 8 por evaluación; cada lección tiene al menos uno; ninguno se repite). Las preguntas A–D se
  quedaron; las que nombraban un texto que ya no se muestra se reescribieron para entenderse solas. Se borraron los textos
  de lectura que quedaron sin uso.
- **Los 32 retos del gimnasio** (Fuerza y Élite de cada mundo) se reescribieron con dos o tres pasos de juegos del mundo
  que forman un solo problema, en `js/gimnasio-icf-cn-<mundo>.js` (uno por mundo, después de `gimnasio-icf-12.js`): cada
  reto conserva el id, el nivel y las lecciones del viejo y lo reemplaza; los viejos se borraron de los archivos
  compartidos `gimnasio-icf-*.js`.
- Salieron de la app los 14 juegos que ya nadie usa (`node tools/juegos-en-uso.js --quita`).
- Pruebas: `tests/cn-hilo.test.js` («cada evaluación…» y «cada reto del gimnasio…»: juegos del mundo, sin repetir, datos
  distintos de los de la lección). Robot: `__tacto.probar(lección, ejercicios)` juega una lista con sus propios datos.
- `tools/empaquetar.js`: un archivo que llama `xpSuma('<lección>', …)` es del curso de esa lección. Antes,
  `explora-sim-icf-cn-2.js` quedaba sin curso (sus lecciones ya tenían entrada en `XP_SUMA`) y arrastraba al común las
  explicaciones y los juegos de Ciencias.
- Pendiente: en algunos retos el hilo es solo la situación (un resultado no pasa al paso siguiente: `mov-2`, `elec-2`);
  algunos juegos de escena fija no aceptan otros datos y no salen en evaluación ni gimnasio (`electrico-pendulos`,
  `-quita-uno`, `-anillos-flotan`, `-brujulas-iman`); textos fijos de dos juegos no cambian con los datos (`ecosistemas-carga`
  dice «la sabana», `ecosistemas-laguna-verde` dice «abono»); los archivos `gimnasio-icf-medir.js`, `-particulas.js` y
  `-organelos.js` quedaron vacíos.
