# Preicfes · Lectura Crítica · mundo base «Leer entre Líneas»

Segundo mundo base de Lectura Crítica (spec `2026-11-30-preicfes-formato-unico`): va después de Cómo se Arma un Texto y antes de
Textos Discontinuos. Enseña lo que el componente daba por sabido: deducir, reconocer para qué se escribió un texto y separar hechos
de opiniones. Mundo `icf-lc-inferir`, tres lecciones con el formato único: tres tramos y siete ejercicios 2-3-2; el octavo juego va
al calentamiento del gimnasio.

## Lecciones

| Lección | Texto de los ejercicios | Tramo 1 | Tramo 2 | Tramo 3 |
|---|---|---|---|---|
| `icf-lc-inferir-1` Deducir con pistas | «La panadería de la esquina» (cuento) | lo que no se dice; pista más pista | causas y sentimientos; sin pasarse | decir lo contrario; examen |
| `icf-lc-inferir-2` Para qué se escribió | «Esa pila que guardas en el cajón» (volante) | todo texto busca algo; la forma delata | cuatro propósitos; la parte y el todo | el propósito disfrazado; examen |
| `icf-lc-inferir-3` Hecho y opinión | «El mercado se pasa bajo techo» (periódico escolar) | se comprueba o se juzga; palabras que avisan | lo que alguien dijo; opinión con apoyo | la opinión disfrazada; examen |

Explicaciones en `js/explora-icf-lc-inferir.js` con la escena «hoja» y textos breves propios. Los «Tu turno» se hacen sobre el
texto (subrayar, tachar, nota al margen); solo la práctica del examen es A–D, con una letra distinta en cada lección.

## Ejercicios

- **inferir-1:** `subraya-rasgo`, `suma-pistas`★, `dice-deduce`, `linea-vida`, `pilares`, `ajusta-alcance`, `sella-parrafo` ·
  gimnasio `pasos-del-proceso`.
- **inferir-2:** `antes-de-leer`, `portadas`, `pinta-tipos`, `mapa-margen`, `cambia-tipo`, `ajusta-alcance`, `descarta-prueba` ·
  gimnasio `comprueba-apuesta`.
- **inferir-3:** `genero-o-cita`, `quita-opinion`★, `pinta-voces`, `subraya-rasgo`, `pilares`, `ajusta-alcance`, `balanza-tesis` ·
  gimnasio `tacha-resumen`.

★ Juegos nuevos (`js/games/inferir-escena.js`): `suma-pistas` (dos pistas arriba y, debajo, lo que juntas permiten saber; sobran
fichas) y `quita-opinion` (se tachan las palabras que opinan y queda el hecho). Cada lección cierra con un juego distinto.

## Evaluación, gimnasio y ruta

- **Evaluación:** otro texto, «Una cuadra que quiere dormir» (carta de una vecina), con tres preguntas A–D por lección.
- **Gimnasio:** `js/gimnasio-icf-inferir.js`, un reto de Fuerza («La nota en la nevera») y uno de Élite («La reseña del almuerzo»).
- **Ruta:** `icf-lc-inferir-1` recuerda `icf-lc-estructura-3`; `icf-lc-argumento-1` deja de recordar la función del párrafo y ahora
  recuerda `icf-lc-inferir-3`.

## Peso del arranque

Con los cambios del mismo día queda en 6 105 KB y el tope de `tests/paquetes.test.js` pasa a 6 150. La solución es cargar los
datos de cada curso solo al abrirlo (trabajo aparte).

## Pruebas

`tests/preicfes-lc-inferir.test.js`, además de las de siempre del curso.

## Revisión independiente (aplicada)

- Crítico: en `comprueba-apuesta` dos oraciones servían; ahora se piden las dos.
- Dos fichas cabían en dos lugares (`descarta-prueba` y `linea-vida`) y otra de `sella-parrafo` se apoyaba en dos párrafos.
- En «Para qué se escribió», «La forma delata» pasó al primer tramo y los ejercicios siguen ese orden.
- La evaluación ya no se acierta por la opción más larga ni una pregunta regala otra.
- Pistas que regalaban la respuesta, ejemplos parecidos entre explicación, ejercicios y evaluación, y frases difíciles.
