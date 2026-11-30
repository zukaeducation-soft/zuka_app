# Revisión pedagógica · Preicfes · Inglés

Supuesto: estudiantes que casi no saben inglés (no conocen *to be*, los pronombres, los números ni las palabras de uso diario).
Lo revisado: los 7 mundos y las 16 lecciones (`js/courses/preicfes-en-*.js`), las explicaciones originales y las de «paso a paso» (`js/explora-icf-en*.js`), las evaluaciones, el gimnasio y el inglés del simulacro 1.

Dato de base: los textos de los ejercicios tienen de 158 a 373 palabras, y ya en la lección 1 hay 197 (avisos) y 241 (mercado). De los 128 ejercicios, `tacha-resumen` sale 16 veces, `genero-o-cita` 14, `cambia-palabra` 13 y `descarta-prueba` 13.

## 1. Diagnóstico por mundo (en el orden actual)

**icf-en-avisos · Avisos y Vocabulario (Pre A1–A1).** Da por sabidos el presente simple, *must*/*can*, la voz pasiva («Bags left alone will be removed»), el presente perfecto («has sold vegetables for thirty years»), las horas y los días. El texto del mercado es A2 o B1, no Pre A1. Las pistas de la lección 2 vienen en inglés («Read the title again: which word names the topic?»): a un estudiante de nivel cero no le sirven. Lo mejor: el «Desde cero» con avisos dibujados (exit, push/pull, free) y el análisis de la trampa «la opción que repite una palabra». La spec dice que la Parte 1 es palabras y definiciones y la Parte 2 son avisos, pero el mundo empieza por los avisos.

**icf-en-dialogos · Conversaciones Cortas (Parte 3).** El «Desde cero» usa *are* y *do* sin haberlos enseñado. La explicación está muy bien (where/when/who, «el auxiliar se repite», la palabra repetida), pero **los ejercicios no practican la Parte 3**. Son juegos de lectura sobre una narración de 267 palabras: dónde mirar, tachar detalles, frases falsas. Responder a una frase solo se practica en el «Tu turno» de la explicación.

**icf-en-gramatica · Gramática en Contexto (Parte 4).** El «Desde cero» muestra walk / walked / will walk y en la misma lección salta al presente perfecto frente al pasado, el pasado continuo y became/become o still/already. Falta el presente simple (I work / she works, do/does), y el simulacro sí lo pregunta («lives»). Tampoco hay ejercicios de huecos (cloze), que es el formato de la Parte 4: los ocho juegos son de lectura. La lección 3 (comparativos, el doble y la mitad) es la más clara.

**icf-en-corto · Textos Cortos (Parte 5, A2).** Está bien enfocado: quién escribe, para qué, el dato que cambia, «correct / wrong / doesn't say». Exige leer de 270 a 295 palabras sin apoyo de vocabulario. Hoy es el primer mundo con la dificultad adecuada para su parte del examen.

**icf-en-largo · Textos Largos (Parte 6, B1).** Textos de 334 a 373 palabras, hecho frente a opinión y tono. Bien hecho para B1, pero practica estrategias que ya trabaja Lectura Crítica. Tiene sentido solo al final.

**icf-en-vocabulario · Palabras en Contexto (Parte 7).** Verbos con partícula (turn down, get rid of), make/do, familias de palabras y -ed/-ing. Es B1 y está bien hecho, pero da por sabida la morfología básica: sustantivo, adjetivo y adverbio con -ly.

**icf-en-inferencia · Inferir y Opinar (B1).** Must/might/can't y el apoyo de una opinión. Es el mundo más difícil. Le va bien al final; depende de los textos largos.

## 2. Problemas transversales

1. **No hay base de nivel cero.** No se enseñan *to be*, los pronombres sujeto ni los posesivos, los números, la hora, los días ni los meses, el presente simple, *there is/are*, el plural ni a/an/the. Los textos de la lección 1 ya usan pasiva y presente perfecto.
2. **El mismo molde de lectura en todos los mundos.** Hay ocho juegos de comprensión general en cada lección y `tacha-resumen` sale en las 16. Diálogos y Gramática no practican su formato del examen: responder a una frase y elegir la forma en un hueco.
3. **Mezcla de idiomas sin regla.** Hay enunciados mitad en inglés y mitad en español («Átalas», «Sobran dos»), pistas en inglés («Put it in the sentence: who opens?», «They wait and wait: how is the bus?») y mensajes de acierto en inglés. Con nivel cero, una pista en inglés no ayuda.
4. **Enunciados en inglés poco natural.** Por ejemplo: «Put each fact in its moment», «Put each idea of paragraph 4 in its size», «Paint each sentence with its speaker» y «You wear it on your arm» (lo natural es *on your wrist*).
5. **Vocabulario de sinónimos de nivel B1 desde el comienzo.** `cambia-palabra` pide give back, shuts, picks up, get together y at last en el mundo 1. Eso evalúa más la estrategia de lectura que el inglés que el estudiante puede tener.
6. **Los «Desde cero» son cortos.** Hay uno o dos momentos y luego se sube a lo difícil en la misma lección: en gramatica-1, de walked se pasa a has become.
7. **Las conexiones con lecciones anteriores son débiles.** En dialogos-1 dice «En la lección de palabras viste que el verbo dice cuándo pasa algo», y en gramatica-1, «viste que «-ed» dice que algo ya pasó». En avisos-2 solo hubo un `linea-vida` y nunca se explicó.
8. **No se acumula vocabulario ni hay sonido.** No hay una lista de palabras que crezca ni su repaso en el gimnasio, y el estudiante nunca oye cómo suena una palabra.

## 3. Ruta de prerrequisitos

**Orden propuesto:**
`icf-en-base` (nuevo) → `icf-en-avisos` (primero la lección de palabras y descripciones y luego la de avisos, como dice la spec) → `icf-en-verbos` (nuevo) → `icf-en-gramatica` → `icf-en-dialogos` → `icf-en-corto` → `icf-en-vocabulario` → `icf-en-largo` → `icf-en-inferencia`.

La gramática va antes de los diálogos porque responder bien exige do/does/did, can y will. La lección de palabras va antes que la de avisos porque es la Parte 1 del examen y tiene menos texto.

**Mundos nuevos de base:**

- **`icf-en-base` · Primeros Pasos (Pre A1).** Sin esto no se entiende ningún texto.
  - `icf-en-base-1` «I am, you are»: pronombres sujeto y *to be* en afirmativa, negativa y pregunta.
  - `icf-en-base-2` «Numbers, time and days»: números del 0 al 100, la hora, días, meses y precios, que salen en todos los avisos.
  - `icf-en-base-3` «My world»: familia, casa, colegio, lugares de la ciudad y profesiones; a/an/the, plural y *there is/are*.
  - `icf-en-base-4` «Do it, don't do it»: imperativo, can/can't y must, para preparar la lectura de avisos.
- **`icf-en-verbos` · El Verbo Paso a Paso (A1–A2).** Es el puente que hoy falta antes de Gramática y Diálogos.
  - `icf-en-verbos-1` «Every day»: presente simple, la -s de he/she, do/does y adverbios de frecuencia.
  - `icf-en-verbos-2` «Right now»: presente continuo frente a presente simple.
  - `icf-en-verbos-3` «Yesterday»: was/were, -ed, irregulares frecuentes y did.

**Textos de «conecta» que se romperían al reordenar:**

- `icf-en-avisos-1`: hoy no conecta con nada (`conecta: null`). Pasaría a conectar con `icf-en-base-4`. Si se cambia el orden interno, quedaría de segunda y su texto debería apuntar a la lección de descripciones.
- `icf-en-avisos-2`: «En la lección de avisos viste que una palabra clave delata el lugar». Se rompe si pasa a ser la primera lección del mundo; hay que reescribirla para que conecte con `icf-en-base-3`.
- `icf-en-dialogos-1`: «En la lección de palabras viste que el verbo dice cuándo pasa algo» (conecta con avisos-2). Pasaría a conectar con `icf-en-verbos-1` o con `icf-en-gramatica-1`.
- `icf-en-gramatica-1`: «En la lección de palabras viste que «-ed» dice que algo ya pasó» (conecta con avisos-2). Pasaría a conectar con `icf-en-verbos-3`.
- Siguen valiendo: `corto-1` → `dialogos-2` (could you), `vocabulario-1` → `corto-2`, `vocabulario-2` → `gramatica-2`, `inferencia-1` → `corto-1`, `inferencia-2` → `largo-2` y los internos de cada mundo.

## 4. Mejoras concretas de diseño, color e interactividad

1. **Una regla de idioma.** Enunciado en inglés sencillo con su traducción debajo en letra pequeña hasta el mundo de Diálogos; pistas y explicaciones siempre en español; mensaje de acierto en español. Se puede quitar la traducción desde «Textos Cortos».
2. **Palabras que se tocan en el texto.** En los textos de `hoja`/LEC, cada palabra difícil lleva su traducción (por ejemplo, un campo `glosa: { return: 'devolver' }`); al tocarla sale la nota, como la `nota` que ya pinta `xpMira`. En los mundos de base, las palabras nuevas van subrayadas desde el comienzo.
3. **Longitud que crece.** De 30 a 80 palabras en Base y Avisos, unas 120 en Diálogos y Gramática, y de 200 en adelante solo desde Textos Cortos.
4. **Juegos con la forma de cada parte, de arrastrar.**
   - Diálogos: arrastrar la respuesta al globo vacío de una conversación dibujada; al soltarla, la otra persona reacciona (gesto o globo de vuelta).
   - Gramática: texto con huecos donde se arrastra la forma del verbo.
   - Avisos: arrastrar el aviso dibujado con `XLAB.aviso` al lugar de una calle dibujada (hospital, piscina, estación).

   Son ejercicios de arrastrar, no de opción múltiple.
5. **Una línea de tiempo con perilla** (`XG.perilla`/`XG.recta`): al mover yesterday / now / every day / tomorrow, el verbo de la oración cambia en vivo (walked → is walking → walks → will walk). Es el objeto que reacciona, como lo pide el estándar.
6. **Colores fijos para la gramática** en todos los mundos, hechos con variables del tema para que se vean en claro y en oscuro: sujeto en un tono, auxiliar o verbo en el acento del curso, palabra de tiempo en un tercero y la trampa en coral solo al corregir.
7. **Voz en inglés** con `speechSynthesis` del navegador (`en-US`): un botón junto a cada palabra o frase de la explicación y de las tarjetas de vocabulario. No necesita archivos; sin voz, la app funciona igual.
8. **Banco de palabras** al cerrar cada lección («Lo que construiste» con de 8 a 10 palabras) y un reto de Fuerza en el gimnasio que las repase con `voz-de-la-fuente`, para que el vocabulario se acumule entre mundos.
