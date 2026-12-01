# Preicfes · Inglés · mundo «Advice, Rules and If»

Cuarto de la ruta de Inglés (propuesta en `2026-12-01-vacios-preicfes.md`): base, palabras, verbos, **modales**, avisos y
gramática. Mundo `icf-en-modales`, tres lecciones muy detalladas (17 o 18 capítulos con los ejercicios intercalados), doce
preguntas de evaluación, un reto de Fuerza y uno de Élite y lámina con la condición «if» que se bifurca.

| Lección | En la lección | Gimnasio |
|---|---|---|
| `-1` Should and have to | `md-medidor`, `md-letrero`, `md-consejo`, `md-puertas`, `ew-frase`, `llena-hueco`, `dice-deduce` | `sella-parrafo` |
| `-2` If and will | `md-interruptor`, `md-mitades`, `md-camino`, `md-seguridad`, `pasos-del-proceso`, `llena-hueco`, `dice-deduce` | `subraya-rasgo` |
| `-3` It is made | `md-frente`, `md-tapa`, `md-fabrica`, `llena-hueco`, `md-aviso`, `genero-o-cita`, `dice-deduce` | `tira-referente` |

Juegos propios en `js/games/icf-modales-escena.js` (prefijo `md-`, global `MD`). Los juegos con una oración por medidor usan el
parámetro `oraciones` (`frases` ya significa otra cosa en las pruebas del curso). La fábrica es de chocolate y no de café para no
repetir el texto de «Gramática en Contexto».

Archivos: `js/courses/preicfes-en-modales.js`, `js/explora-icf-en-modales.js`, `js/explora-det-icf-en-modales.js`,
`js/gimnasio-icf-modales.js`. Pruebas: `tests/preicfes-en-modales.test.js` (además de que cada palabra inglesa de un ejercicio,
de los textos, de la evaluación y del gimnasio ya se haya enseñado).

**Ruta:** modales recuerda `icf-en-verbos-3` y «Signs and notices» recuerda `icf-en-modales-3`.

## Pendiente

- Aplicar en Supabase `supabase/aplicar/20261201_lecciones_icf_en_modales.sql` (volver a generarlo si antes se unen otras ramas).
- Mirar el mundo en el navegador (`tests/robot-detalle.js`) a 300–380 px y en los dos temas.
- Revisión independiente, revisión docente, videos, resumen y voz.
