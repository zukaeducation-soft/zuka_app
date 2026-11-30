# Preicfes · Lectura Crítica · mundo base «Leer por Partes»

Primer mundo de la ruta de Lectura Crítica (spec `2026-11-30-preicfes-formato-unico`). Va antes de Lo que Dice el Texto y le da a un
estudiante de nivel muy bajo cuatro herramientas para no perderse en un texto: saber de qué habla y qué dice, no detenerse ante una
palabra que no conoce, leer los conectores y avanzar por un texto largo párrafo a párrafo. Mundo `icf-lc-bases`, cuatro lecciones
con el formato único: tres tramos y siete ejercicios 2-3-2; el octavo juego va al calentamiento del gimnasio.

## Lecciones

| Lección | Texto de los ejercicios | Tramo 1 | Tramo 2 | Tramo 3 |
|---|---|---|---|---|
| `icf-lc-bases-1` Tema e idea principal | «De bodega a huerta» (huerta escolar, 350 palabras) | qué es el tema; tema frente a idea principal | dónde se esconde la idea; ni detalle ni exageración | la idea que no está escrita; examen: «¿cuál expresa mejor la idea principal?» |
| `icf-lc-bases-2` Palabras que no conozco | «El páramo, una esponja en lo alto» (334) | no detenerse; las pistas alrededor (explica, ejemplo, contraste) | palabras que apuntan; probar el significado en la oración | expresiones que no se dicen en serio; examen: «la palabra… significa» |
| `icf-lc-bases-3` Conectores básicos | «La calle que cambia de dueño los domingos» (ciclovía, 335) | qué es un conector; causa y consecuencia; sumar y oponer | ejemplo y orden | «aunque» y lo que de verdad importa; examen: qué conector completa |
| `icf-lc-bases-4` Un texto largo, párrafo a párrafo | «El largo viaje de una taza de café» (438, siete párrafos) | un párrafo a la vez; primero la pregunta | resumir cada parte; el mapa lleva a la respuesta | las preguntas EXCEPTO; examen: en qué párrafo está |

Explicaciones en `js/explora-icf-lc-bases.js`, con la escena «hoja» y textos breves propios. Los «Tu turno» se hacen sobre el texto:
subrayar, tachar o poner una nota al margen. No llevan opciones con letras; solo la práctica del examen es A–D.

## Ejercicios

Juegos de lectura sobre el texto de cada lección:
- **bases-1:** `antes-de-leer`, `arma-titulo`, `subraya-tesis`, `talla-idea`, `pilares`, `todo-o-parte`, `tacha-resumen` · gimnasio
  `donde-mirar`.
- **bases-2:** `subraya-rasgo`, `cambia-palabra`, `pista-tipo`, `signo-oficio`, `tira-referente`, `ajusta-alcance`,
  `comprueba-apuesta` · gimnasio `dice-deduce`.
- **bases-3:** `genero-o-cita` (qué hace cada conector), `bisagras`, `pinta-tipos`, `linea-vida`, `ordena-texto`,
  `descarta-prueba`, `mapa-margen` · gimnasio `sella-parrafo`.
- **bases-4:** `lee-la-orden`, `donde-mirar`, `mapa-margen`, `pasos-del-proceso`, `talla-idea`, `sella-parrafo`, `tacha-resumen` ·
  gimnasio `dentro-fuera`.

## Evaluación, gimnasio y ruta

- **Evaluación:** otro texto, «La biblioteca que llega por el río», con tres preguntas A–D por lección (12 en total).
- **Gimnasio:** `js/gimnasio-icf-leer.js`, un reto de Fuerza («El cuaderno del fiado») y uno de Élite («La quebrada que volvió»),
  con textos cortos nuevos.
- **Ruta:** `icf-lc-literal-1` deja de ser la primera lección del componente. Ahora recuerda `icf-lc-bases-4`, la lectura por
  párrafos.

## Pruebas

`tests/preicfes-lc-bases.test.js`, además de las de siempre del curso: `preicfes` (texto de 330–560 palabras, lo que se enciende
está en su párrafo), `preicfes-pasos`, `preicfes-formato` y `explora-estructura`. La prueba nueva también exige que, en una nota al
margen, ninguna nota se use dos veces. El robot de explicaciones lo encontró al recorrerlas.

El robot de la hoja (`tests/robot-hoja.js`) no logra mover las tiras de los juegos de ordenar cuando el panel del navegador está
oculto; pasa igual en los mundos que ya existían. Con el mouse o las flechas del teclado sí se mueven.

## Revisión independiente (aplicada)

- Una referencia de la evaluación tenía dos respuestas defendibles («la acompañan»), y lo mismo pasaba con «la tierra / el
  agua» en `tira-referente`. Se reescribieron con referentes que no se pueden intercambiar.
- En las notas al margen, los rótulos iban en el mismo orden que los párrafos. Ahora van revueltos, y la prueba lo exige.
- 9 de las 12 respuestas de la evaluación eran B. Ahora hay tres por letra.
- La lección 3 pedía causa y consecuencia antes de enseñarlas: ese capítulo pasó al primer tramo. «Aunque» ya no sale antes del
  tramo 3.
- La explicación enseña ahora:
  - la comparación con «como»;
  - el paréntesis que aclara;
  - el título que avisa el tema.
- Otros arreglos:
  - reciclar no es reutilizar;
  - horario de la ciclovía;
  - una opción del gimnasio que sí estaba en el texto;
  - distractores defendibles en `bisagras`;
  - luces que no se veían.
