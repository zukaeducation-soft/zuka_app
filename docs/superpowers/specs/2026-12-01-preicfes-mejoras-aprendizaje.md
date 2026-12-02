# Preicfes · revisión de las lecciones y mejoras para que se aprenda de verdad

Fecha: 2026-12-01. Pedido del usuario: «Haz una revisión de las lecciones de cada componente del Preicfes y mira en qué se
puede mejorar; si en algunos puedes incluir las simulaciones y explicaciones dinámicas (sobre todo en Ciencias); mira qué tipo
de ilustración es mejor para, por ejemplo, los componentes de Sociales y de Lectura; busca la manera más completa para que los
estudiantes realmente aprendan.»

Pruebas: `tests/explora-simula.test.js`. Código: `js/explora-simula.js`, `js/explora-mapa.js`, `js/explora-sim-icf-cn.js`,
`-sc.js`, `-lc.js`, estilos al final de `css/explora.css`.

## 1. Cómo se revisó

- Radiografía de las 190 explicaciones `icf-…` cargadas como en la app: tipo de cada paso y escena de cada explicación.
- Lecciones reales en el navegador a 375 px y en computador (circuitos, economía, historia, argumentación).
- Specs anteriores: estructura (2026-11-25), paso a paso (2026-11-28), explicaciones vivas y laboratorios virtuales
  (2026-11-30), lecciones detalladas (2026-12-01).

| Componente | Lecciones | Pasos | Explicaciones que corren solas | «Tu turno»: de qué son |
|---|---|---|---|---|
| Matemáticas | 56 | 1332 | 605 (552 dibujo, 53 texto) | fichas 232, casillas 176, **tocar texto 124**, dibujo que se mueve 97, otras escenas 42 |
| Ciencias | 44 | 965 | 440 (396 dibujo, 44 texto) | **tocar o rotular texto 294**, fichas 99, casillas 49, dibujo que se mueve 39 |
| Sociales | 33 | 648 | 291 (114 dibujo, 177 texto) | **tocar o rotular texto 269**, fichas 49, dibujo 6 |
| Lectura | 27 | 564 | 251 (249 texto) | tocar 178, rotular al margen 87, tachar 21 |
| Inglés | 30 | 1039 | 521 (489 texto) | tocar 266, rotular 202, dibujo 12, fichas 8 |

## 2. Lo que ya está bien (y no se toca)

- La ruta de cada lección: «Desde cero» → idea → «Tu turno» → «Más difícil» → «Así lo pregunta el examen» → problema, con
  los ejercicios mezclados entre capítulos (`xpRuta`). Es el orden correcto para quien empieza sin bases.
- En Matemáticas y Ciencias ninguna explicación es solo texto: el dibujo se mueve (`VIVA`).
- Los laboratorios virtuales enseñan a ensayar con control de variables, al final del mundo.
- La zona de examen y la evaluación del mundo cierran con el formato real.

## 3. Diagnóstico por componente

### Ciencias Naturales: se mira la simulación, pero no se toca

**Qué falla.** La explicación muestra un circuito, una onda o una pirámide que se mueven **solos**; cuando llega «Tu turno», en
6 de cada 10 pasos el estudiante subraya una frase o le pone un rótulo a un párrafo. Solo 39 de 481 pasos de práctica mueven
algo. La ciencia se aprende viendo qué pasa cuando se cambia **una** cosa, y eso hoy solo ocurre en el laboratorio del final
del mundo, lejos de la idea. Además, el error típico (creer que el doble de masa hace caer al doble, que lo pesado se hunde,
que la temperatura sube mientras el hielo se derrite) nunca se le pregunta al estudiante antes de mostrarle la respuesta: se
le corrige algo que no alcanzó a pensar.

**Qué se propone.** Una simulación manipulable **dentro del capítulo** que explica la idea, con el ciclo *predecir → mover →
mirar → explicar*: antes de tocar nada elige qué cree que va a pasar; después mueve la variable, la escena responde en vivo, la
cuenta se escribe sola y, al llegar, se le dice si lo vio venir **y por qué**. Sin reloj y sin «Comprobar».

**Lecciones primero** (hechas en esta entrega, ver sección 5): circuitos, ondas, materia (tramo plano y densidad), pH, genes y
cruces, pirámide de energía, gases, fuerzas, energía mecánica.

### Sociales y Ciudadanas: todo se volvió texto

**Qué falla.** 269 de 324 pasos de práctica son tocar o rotular un texto, igual que en Lectura. Pero Sociales trabaja con
tres cosas que no son párrafos: **modelos** (un mercado, un presupuesto, un sistema de pesos y contrapesos), **tiempo** (qué
venía de fondo y qué lo detonó) y **fuentes** (una caricatura, un discurso, una gráfica, que hay que desarmar). Hoy un mercado
se explica con un dibujo que corre solo y se practica subrayando «qué pasó con el precio».

**Qué se propone.** Tres clases de ilustración, según lo que se enseña:

1. **Modelo que se mueve** (economía, geografía de la población, presupuesto): la misma simulación de Ciencias. Hecho: el
   mercado de oferta y demanda.
2. **Línea de tiempo que se arma por causas** (historia de Colombia y del mundo): los años ya están en la línea; el
   estudiante coloca los hechos razonando qué tuvo que pasar antes. Hecho: la independencia.
3. **Fuente que se desarma** (discurso, caricatura, carta): lo que la fuente pide y con qué lo sostiene, separado de lo que
   solo emociona. Hecho: el discurso de un concejal, con el mapa de argumento de Lectura.

Para los mundos de Constitución y participación conviene un cuarto tipo, el **organigrama que se arma** (quién decide, quién
vigila, a quién se reclama), que ya se puede hacer con `fichas` y un `fondo`; queda en el plan.

### Lectura Crítica: se señala la tesis, pero no se arma el argumento

**Qué falla.** El texto como escena funciona y debe seguir. Lo que falta es la **estructura**: el estudiante subraya «la
tesis» o rotula tres oraciones sueltas, pero nunca ve el argumento entero ni tiene que decidir qué oración *no* sostiene nada.
La trampa más frecuente (confundir el tema, un ejemplo o un adorno con la tesis o con una razón) solo aparece como opción
equivocada, sin explicación propia.

**Qué se propone.** El **mapa de argumento**: el texto arriba, oración por oración, y abajo su esqueleto (tesis; «porque»
razones; «aunque» contraargumento; «pero» respuesta). Siempre sobra al menos una oración que no entra, y esa oración dice por
qué: «Es el tema: todavía no defiende nada». Si se pone algo fuera de sitio, la casilla tiembla, se explica ese error y la
oración vuelve al texto. Hecho en «Tesis y argumentos» (dos mapas, uno con la tesis al final) y en «Evaluar argumentos».

### Matemáticas: bien encaminada; sobra texto en los problemas

**Qué falla.** Es el componente con más manipulación (dibujos con manijas, barras, rectas), pero 124 pasos de práctica son
tocar una frase de un enunciado, sobre todo en los mundos de finanzas, datos y argumentación. Los laboratorios de la tanda 2
(recta de datos, planes, doble recta, muestras) ya resuelven esto al final del mundo.

**Qué se propone.** Llevar esas mismas escenas al capítulo: con el kit `SIM` un modelo nuevo son solo datos. Primeros
candidatos: interés simple y compuesto (dos curvas que se separan al mover los años), media y mediana (un dato extremo que se
arrastra), pendiente e intercepto (dos planes de celular), probabilidad con urna (cambiar cuántas bolas hay). Queda en el plan.

### Inglés: el idioma se practica en situación

**Qué falla.** Casi todo es texto (489 de 521 explicaciones) y está bien que el texto sea la escena; pero los avisos, los
diálogos y los mensajes del examen ocurren en **lugares** (una tienda, una estación, un chat), y la lección casi nunca los
dibuja. Hay ilustraciones `XLAB` en los mundos de base; faltan en los de avisos y conversaciones.

**Qué se propone.** Situaciones ilustradas con `XLAB` (el aviso puesto en su puerta, el chat en su pantalla) y, para los
diálogos, la conversación que se arma arrastrando la respuesta a su globo. Queda en el plan; no se tocó en esta entrega.

## 4. Tipo de ilustración por componente (decisión)

| Componente | Ilustración principal | Por qué |
|---|---|---|
| Ciencias | **Simulación manipulable** con predicción (`simula`) dentro del capítulo, más el laboratorio al final del mundo | Una ley es una relación entre variables: se entiende moviendo una y viendo la otra |
| Sociales | **Modelo que se mueve**, **línea de tiempo por causas** y **fuente que se desarma** | El examen pide explicar por qué pasa algo, ubicarlo y leer quién habla y para qué: tres habilidades, tres dibujos |
| Lectura | **El texto como escena** más el **mapa de argumento** | Entender un texto argumentativo es ver su estructura, no solo encontrar una frase |
| Matemáticas | **Escena que se manipula** y la cuenta escrita sola | Ya es su fuerte; falta llevarla a finanzas, datos y azar |
| Inglés | **Situación ilustrada** (`XLAB`) y diálogo que se arma | El significado depende de dónde y entre quiénes se dice |

En todos: ilustración **dibujada**, nunca foto (preferencia del usuario), con la paleta neutra de lección y sus tres tintas.

## 5. Lo que se hizo en esta entrega

### El kit de simulaciones (`js/explora-simula.js`)

- `SIM.modelos[nombre] = { alto, v, mandos, calc, dib, lee, dice }`: datos puros. `calc(v)` deduce lo que no se mueve,
  `dib` dibuja en 340 × `alto` con las piezas `XPK` y `VV`, `lee` escribe la cuenta en TeX y `dice` la comenta (≤ 110 letras).
- `simHaz(nombre, texto, { v, mueve, hasta, sol, predice }, idea)` crea un paso de tipo **`simula`**; `XPD.simula` pone la
  predicción encima y delega el dibujo en el motor de `dibujo` (manijas, teclado, movimiento vivo), así que no hay otro motor
  que mantener. `simMira` deja usar el mismo modelo en una explicación que corre sola.
- `predice: { q, ops (3), bien, porque }`: la escena queda apagada hasta elegir; al cumplir la meta se marca la buena y la
  elegida, y la frase empieza con «Lo viste venir.» o «No era eso.» seguida del porqué. Una predicción equivocada **no**
  impide seguir: lo que se pide es mirar y entender.
- `xpSuma(id, { 'Capítulo': [pasos] })` añade la práctica al final de un capítulo de una lección ya escrita, sin tocar sus
  archivos; `XP_SUMA` le dice al empaquetador de qué curso es.

Doce modelos, once de ciencias y uno de economía: `circuito` (I = V/R y potencia), `onda` (λ = v/f en una cuerda de 8 m/s), `flota` (densidad), `ph` (×10 por
unidad), `neutraliza` (H⁺ con OH⁻), `punnett` (cruce de un gen), `piramide` (÷10 por nivel), `gas` (pistón y temperatura),
`fuerzas` (neta y aceleración), `energia` (potencial y cinética en una bajada), `calienta` (curva de calentamiento con
partículas) y, para Sociales, `mercado` (oferta, demanda, sobrante y faltante).

### Dónde quedó

| Lección | Capítulo | Qué se mueve |
|---|---|---|
| `icf-cn-electrico-1` | Ohm (2), Potencia | resistencia hasta 3 A; voltaje ×3 (predice); voltaje hasta 12 W |
| `icf-cn-ondas-1` | Medir una onda, La rapidez | longitud y amplitud; frecuencia ×2 (predice) |
| `icf-cn-materia-1` | El tramo plano, Densidad (2) | tiempo en la estufa (predice); volumen hasta flotar a la mitad; masa ×2 (predice) |
| `icf-cn-reacciones-3` | Por diez, Neutralizar y diluir | pH mil veces más ácido; base hasta neutro |
| `icf-cn-herencia-1` | El cuadro, El cruce de prueba | los dos progenitores hasta 3 : 1; el cruce con aa (predice) |
| `icf-cn-ecosistemas-1` | La décima parte (2) | nivel al que llegan 10 kJ; productores a la mitad (predice) |
| `icf-cn-gases-1` | Boyle, Recipiente rígido | volumen hasta 8 atm (predice); temperatura hasta doblar la presión |
| `icf-cn-movimiento-2` | Juntar las fuerzas, Fuerza, masa y aceleración | empuje hasta el equilibrio; masa ×2 (predice) |
| `icf-cn-energia-1` | Dos formas, El cuadrado | altura hasta igualar energías; mitad de rapidez (predice) |
| `icf-sc-economia-1` | Oferta y demanda (2), Dos cambios a la vez | precio de equilibrio; cosecha enorme (predice); dos cambios (predice) |
| `icf-sc-historia-1` | Razones de afuera y de adentro | línea de tiempo de la independencia (`xpLinea`) |
| `icf-sc-fuentes-3` | Qué sostiene un discurso | mapa de argumento de un discurso |
| `icf-lc-argumento-1` | El otro lado, La tesis que llega al final | dos mapas de argumento |
| `icf-lc-argumento-2` | Más firme o más débil | mapa con un gusto personal que no es razón |

### Línea de tiempo y mapa

- `xpLinea(texto, { hitos: [[año, ficha]…], sobra, pista }, idea)` (en `explora-simula.js`) arma un paso `fichas` con la línea
  dibujada: casillas arriba y abajo, alternadas, para que quepan fichas de hasta 14 letras.
- `XP.mapa` / `XPD.mapa` (`js/explora-mapa.js`): `{ oraciones: [{ t, rol, nota }] }`, con `rol` `tesis`, `razon`, `objecion`,
  `respuesta` o ninguno. Se toca la oración y luego la casilla, o se arrastra. `XP.mapa.falla(p, k, rol)` da la explicación
  del error. Sirve igual para un texto de Lectura que para un discurso de Sociales.

## 6. Plan priorizado (lo que sigue)

1. **Ciencias, resto de mundos** con modelos nuevos del kit: `icf-cn-movimiento-1` (gráfica posición–tiempo que se dibuja al
   mover la rapidez), `icf-cn-movimiento-3` (caída con y sin aire), `icf-cn-ondas-2` (ángulo de un rayo: reflexión y
   refracción), `icf-cn-electrico-2` (cargas que se atraen o repelen según distancia), `icf-cn-energia-2` (mezclar agua a dos
   temperaturas), `icf-cn-celula-1` (ósmosis: concentración afuera y tamaño de la célula), `icf-cn-ecosistemas-3` (presa y
   depredador), `icf-cn-herencia-3` (selección: color del fondo y supervivencia), `icf-cn-reacciones-2` (reactivo límite),
   `icf-cn-gases-2` (diluir), `icf-cn-materia-3` (solubilidad y temperatura), `icf-cn-atomo-1` (protones, neutrones,
   electrones → elemento, isótopo, ion).
2. **Explicaciones con el mismo modelo** (`simMira`): que la explicación que corre sola use ya la simulación que el
   estudiante va a mover, para que reconozca la escena.
3. **Sociales**: línea de tiempo en `icf-sc-historia-2`, `-3` e `icf-sc-mundo-1` a `-3`; modelo `inflacion`
   (`icf-sc-economia-2`), `piramide de población` (`icf-sc-geografia-1`); organigrama del Estado que se arma
   (`icf-sc-constitucion-1`, `icf-sc-participacion-2`); caricatura por capas (`icf-sc-fuentes-3`).
4. **Lectura**: mapa de argumento en los mundos `evalua`, `comparar` (dos mapas lado a lado) y `filosofico`; para textos
   narrativos, la **línea de la historia** (orden del relato contra orden de los hechos) con `xpLinea`.
5. **Matemáticas**: modelos `interes`, `media`, `recta` y `urna` en finanzas, datos, lineal y azar.
6. **Inglés**: situaciones `XLAB` en avisos y conversaciones; diálogo que se arma.
7. **Voz y libros**: las frases nuevas no tienen audio (`tools/subir-voz.js` lo avisa) y los libros dibujados
   (`docs/libros/arte/pasos.js`) no conocen todavía los tipos `simula` y `mapa`.

## 7. Reglas para escribir un paso con simulación

- Va en el capítulo que explica la idea, nunca en el problema final. El enunciado resalta en negrita qué se mueve.
- La meta se alcanza con los mandos (cae en una marca de la regla) y no nace cumplida; un mando que no hace falta se quita con
  `mueve`.
- Con `predice`: tres opciones, la correcta en cualquier lugar, y un porqué de menos de 92 letras que explique el mecanismo,
  no que repita la respuesta.
- Un modelo nuevo dibuja dentro de 340 × `alto`, no deja nada en `NaN` en ningún valor de sus mandos (la prueba recorre todos)
  y dice una frase distinta cuando el caso es especial (equilibrio, tramo plano, tope).
- Nunca copiar código, arte ni textos de simuladores ajenos: se escribe desde la ciencia pública.

## 8. Segunda entrega (2026-12-02): Inglés ilustrado y el resto del plan

Pedido del usuario al revisar el plan: «sobre todo mejorar inglés también» y «añade ilustraciones al curso de inglés».
Pruebas: `tests/explora-charla.test.js`; robot en la página: `tests/robot-simula.js` (`__sim.todo()`, `__sim.abre(id)`).

### Inglés: el idioma en su situación (`js/explora-charla.js`)

- **`charla`**: una conversación ilustrada con huecos. Arriba, la situación dibujada con las piezas `XLAB` (`xpEscena`: el
  letrero del lugar, lo que hay allí y las dos personas, con la ropa del color de sus globos; `XP_ESCENA` trae paradero,
  colegio, tienda, ropa, café, calle, consultorio, club, casa y mercado). Se toca o se arrastra la respuesta natural a su hueco.
  Siempre sobra al menos una respuesta que suena parecida y no contesta, y esa dice por qué: son las trampas del examen
  (repetir una palabra, cambiar el auxiliar, contestar otra pregunta). Al acertar aparece debajo de cada frase lo que quiere decir.
- **`letrero`**: avisos con forma de placa que se cuelgan en el lugar donde se verían (`XP_LUGAR`: diez lugares dibujados a
  línea). Al acertar se resalta la palabra que delata el lugar.
- Las dos comparten lógica (`xpEncaja`) e interacción (`xpEncajaUI`); lo que queda fuera de sitio tiembla, se explica y vuelve
  con el siguiente toque.

| Lección | Capítulo | Situación |
|---|---|---|
| `icf-en-base-1` | Preguntar y contestar | primer día de clase (am, is, are) |
| `icf-en-palabras-1` | En la tienda: precios | la plaza de mercado |
| `icf-en-palabras-2` | Me duele | el consultorio |
| `icf-en-palabras-4` | Cómo llegar | un turista en la calle |
| `icf-en-verbos-1` | Do y does | la rutina en casa |
| `icf-en-modales-1` | Should: un consejo | el club deportivo |
| `icf-en-avisos-1` | ¿Dónde está el aviso?, El lugar que comparte una palabra | dos tandas de avisos |
| `icf-en-dialogos-1` | La palabra que pregunta, El auxiliar se repite, La trampa de la palabra repetida | paradero, colegio, tienda |
| `icf-en-dialogos-2` | Pedir y ofrecer, Quejas, gracias y disculpas | tienda de ropa, cafetería |
| `icf-en-dialogos-3` | Cómo se siente, Planes y promesas | después de clase, por teléfono |

### Más modelos (`js/explora-simula-2.js`)

`mezcla` (agua a dos temperaturas), `osmosis`, `rayo` (reflexión y refracción), `atomo` (protones, neutrones, electrones),
`diluye`, `precios` (inflación y salario real), `interes` (simple contra compuesto) y `media` (el dato que jala). Quedaron en
`icf-cn-energia-2`, `icf-cn-celula-1`, `icf-cn-ondas-2`, `icf-cn-atomo-1`, `icf-cn-gases-2` (`js/explora-sim-icf-cn-2.js`),
`icf-sc-economia-2` y líneas de tiempo en `icf-sc-historia-2`, `-3` e `icf-sc-mundo-2` (`-sc-2.js`), e `icf-ma-finanzas-1` e
`icf-ma-datos-2` (`-ma.js`).

### Detalles corregidos

El «÷ 10» de la pirámide ya no toca la barra; el hielo de la curva de calentamiento arranca en −40 °C y se calienta más
rápido que el agua; `xpLinea` ajusta el ancho de sus casillas al número de hitos (probado con 4, 5 y 6).

### Lo que sigue pendiente

1. Ciencias: `icf-cn-movimiento-1` y `-3`, `icf-cn-electrico-2`, `icf-cn-ecosistemas-3`, `icf-cn-herencia-3`,
   `icf-cn-reacciones-2`, `icf-cn-materia-3`; y `simMira` en las explicaciones que corren solas.
2. Inglés: los mundos de textos (`corto`, `largo`, `vocabulario`, `inferencia`, `gramatica`) siguen sin situación dibujada;
   les sirve la misma `charla` (un chat de celular para los mensajes cortos) y el mapa de argumento para hecho y opinión.
3. Sociales: organigrama del Estado, caricatura por capas, pirámide de población.
4. Matemáticas: `recta` (dos planes) y `urna` (probabilidad).
5. Voz: las frases nuevas no tienen audio. Libros dibujados: `docs/libros/arte/pasos.js` no conoce `simula`, `mapa`,
   `charla` ni `letrero`.
