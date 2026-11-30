# Preicfes · Inglés · mundo base «Primeros Pasos»

Primer mundo de la ruta de Inglés (spec `2026-11-30-preicfes-formato-unico`), antes de Avisos y Vocabulario, para quien casi no sabe
inglés. Mundo `icf-en-base`, cuatro lecciones con el formato único: tres tramos y siete ejercicios 2-3-2; el octavo juego va al
calentamiento del gimnasio.

**Regla de idioma:** instrucciones, pistas, avisos y explicaciones en español; los textos y las respuestas, en inglés muy sencillo.

## Lecciones

| Lección | Texto de los ejercicios | Tramo 1 | Tramo 2 | Tramo 3 |
|---|---|---|---|---|
| `icf-en-base-1` I am, you are | «My new class» | quién es quién; to be | negar; preguntar | las formas cortas; examen |
| `icf-en-base-2` Numbers, time and days | «A week at the Sun Club» | los números; la hora | días y meses; in, on, at, from | -teen o -ty; examen |
| `icf-en-base-3` My world | «My house and my street» | tu gente y tu casa; a, an y plural | there is / there are; dónde está | oficios y lugares; examen |
| `icf-en-base-4` Do it, don't do it | «Rules at the swimming pool» | el verbo manda; poder y deber; don't | can y can't; must y mustn't | letreros sin verbo; examen |

Explicaciones en `js/explora-icf-en-base.js`: la hoja, un reloj, una silla con un gato y letreros XLAB.

## Ejercicios

- **base-1:** `tira-referente`, `llena-hueco`★, `genero-o-cita`, `subraya-rasgo`, `cambia-tipo`, `dice-deduce`, `mapa-margen` ·
  gimnasio `sella-parrafo`.
- **base-2:** `numero-ingles`★, `reloj-ingles`★, `genero-o-cita`, `llena-hueco`, `linea-vida`, `subraya-rasgo`, `sella-parrafo` ·
  gimnasio `pasos-del-proceso`.
- **base-3:** `genero-o-cita`, `tira-referente`, `llena-hueco`, `pon-gato`★, `dice-deduce`, `descarta-prueba`, `donde-mirar` ·
  gimnasio `ajusta-alcance`.
- **base-4:** `portadas`, `genero-o-cita`, `llena-hueco`, `pinta-tipos`, `subraya-rasgo`, `sella-parrafo`, `dice-deduce` ·
  gimnasio `linea-vida`.

★ Juegos nuevos de `js/games/ingles-base-escena.js`: huecos de gramática sobre la hoja, armar un número, marcar la hora en un reloj y
arrastrar un gato al lugar que dice la frase.

## Evaluación, gimnasio y ruta

- **Evaluación:** otro texto, «Welcome to the Green Library», con tres preguntas A–D por lección y las letras sin patrón.
- **Gimnasio:** `js/gimnasio-icf-primeros.js`, un reto de Fuerza («La postal de Camila») y uno de Élite («El museo de juguetes»).
- **Ruta:** `icf-en-avisos-1` deja de ser la primera lección del componente y ahora recuerda `icf-en-base-4`.

## Pruebas

`tests/preicfes-en-base.test.js`, además de las de siempre del curso. Comprueba que ninguna pista, aviso o explicación quede solo en
inglés.

Nota para los robots: después de `tests/robot-explora.js` hay que recargar la página antes de `tests/robot-hoja.js`, porque la
explicación que queda abierta se queda con las flechas del teclado.

## Revisión independiente (aplicada)

- La evaluación seguía el patrón A B C D y una pregunta regalaba otra.
- «First floor» y «upstairs» chocaban: ahora es «ground floor».
- Dos ejercicios no salían del texto o admitían dos respuestas (`cambia-tipo` y `donde-mirar`).
- Se enseñan «from … to», «in the afternoon» y «they» para cosas; las preguntas de un ejercicio van en español.
- El gato de la explicación está en una silla, para no repetir el ejercicio de la mesa.
- Inglés poco natural, avisos que no ayudaban y ejemplos repetidos.
