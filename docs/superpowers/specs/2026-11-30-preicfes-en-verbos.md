# Preicfes · Inglés · mundo base «El Verbo Paso a Paso»

El puente de la ruta de Inglés (spec `2026-11-30-preicfes-formato-unico`): va entre Avisos y Vocabulario y Gramática en Contexto.
Es el último de los diez mundos de base. Mundo `icf-en-verbos`, tres lecciones con el formato único.

**Regla de idioma:** instrucciones, pistas, avisos y explicaciones en español; los textos y las respuestas, en inglés sencillo.

## Lecciones

| Lección | Texto de los ejercicios | Tramo 1 | Tramo 2 | Tramo 3 |
|---|---|---|---|---|
| `icf-en-verbos-1` Every day | «My uncle's day» | lo de siempre; la -s | do y does; frecuencia | preguntas con wh; examen |
| `icf-en-verbos-2` Right now | «A busy Saturday» | lo de ahora; la -ing | negar y preguntar; ahora o siempre | verbos que cambian; examen |
| `icf-en-verbos-3` Yesterday | «Last weekend at the farm» | was y were; la -ed | irregulares; did | una historia en pasado; examen |

## Ejercicios

- **verbos-1:** `genero-o-cita`, `pon-verbo`★, `llena-hueco`, `cambia-tipo`, `frecuencia`★, `subraya-rasgo`, `dice-deduce` ·
  gimnasio `sella-parrafo`.
- **verbos-2:** `llena-hueco`, `pon-verbo`★, `cambia-tipo`, `linea-tiempo`★, `genero-o-cita`, `mapa-margen`, `descarta-prueba` ·
  gimnasio `donde-mirar`.
- **verbos-3:** `llena-hueco`, `pon-verbo`★, `genero-o-cita`, `pasos-del-proceso`, `linea-tiempo`★, `dice-deduce`, `sella-parrafo` ·
  gimnasio `tira-referente`.

★ Juegos nuevos de `js/games/ingles-verbos-escena.js`: `pon-verbo` (una perilla por oración; el verbo cambia en vivo),
`frecuencia` (una semana marcada y la palabra que la describe) y `linea-tiempo` (la oración se pone en «in the past», «usually» o
«right now»; los rótulos no son «yesterday / every day» para no contradecir oraciones sobre el fin de semana).

## Evaluación, gimnasio y ruta

- **Evaluación:** otro texto, «A nurse's week», con tres preguntas A–D por lección.
- **Gimnasio:** `js/gimnasio-icf-verbos.js`, un reto de Fuerza («La cocina del domingo») y uno de Élite («El correo de Sofia»).
- **Ruta:** recuerda `icf-en-avisos-2`. `icf-en-gramatica-1` ahora recuerda `icf-en-verbos-3` y `icf-en-dialogos-1`,
  `icf-en-verbos-1`.

## Pruebas

`tests/preicfes-en-verbos.test.js`, además de las de siempre del curso. En el robot de ejercicios, el intento «equivocado» de
`linea-tiempo` cae en «usually» (manija máxima menos un paso): cuando esa es la respuesta, el robot marca un falso fallo.

## Revisión independiente (aplicada)

- Crítico: una afirmación que no era la que se convertía en pregunta, rótulos del tiempo que contradecían las oraciones y un texto
  con dos oraciones pegadas y un «they» ambiguo.
- Una tercera oración correcta en un «Tu turno», la regla de doblar consonante y la de «-es» incompletas.
- Un hueco que el texto no sostenía, preguntas que no se deducían de los comienzos y una pregunta de la evaluación que regalaba otra.
- Se enseña la respuesta corta y las preguntas con wh entran a la evaluación.
- Pistas que decían la respuesta, vocabulario sin enseñar y ejemplos repetidos.
