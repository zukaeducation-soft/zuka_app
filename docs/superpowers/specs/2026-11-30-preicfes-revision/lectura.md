# Revisión pedagógica · Preicfes · Lectura Crítica

Supuesto: estudiantes de nivel muy bajo (leen despacio, poco vocabulario, no separan idea principal de detalle, no reconocen conectores).
Material leído: `lectura.json`, los 8 `js/courses/preicfes-lc-*.js` (textos, ejercicios, evaluaciones), `js/explora-icf-lc*.js` y sus `-pasos.js`, `js/games/hoja-kit.js`, temario y gimnasio. Muestras a fondo: literal-1, literal-2, discontinuo-1 y 2, literario-3, argumento (evaluación), evalua-2, comparar-1.

## 1. Diagnóstico por mundo

**icf-lc-literal · Lo que Dice el Texto.** El «Desde cero» es lo mejor del componente: textos de 3 oraciones (tienda de doña Rosa, bus a Girardot) y la regla «se señala, no se recuerda». El problema es el salto: de esas 3 oraciones se pasa a «El agua que se pierde» (≈390 palabras, 6 párrafos densos, con «potabiliza», «agua no contabilizada», «geófonos») en el primer ejercicio. `literal-2` ya enseña conectores y signos («Bisagras y signos»), lo mismo que `estructura-2` vuelve a enseñar: hay contenido repetido. `pinta-voces` (quién habla) aparece en literal-1 antes de que se haya explicado qué es una voz (eso es `estructura-3`).

**icf-lc-estructura · Cómo se Arma un Texto.** Buena progresión: oficio del párrafo → conectores → voces. «Función no es tema» es justo la confusión de un estudiante de nivel bajo, y está bien tratada. Pero supone que ya se distingue idea principal de detalle (`pilares`, `talla-idea`) sin haberlo enseñado como tal. El texto de `estructura-3` («La voz de las cinco», un relato de cronista) con citas directas e indirectas es exigente para un tercer contacto.

**icf-lc-argumento · Tesis y Argumentos.** La secuencia tema → tesis → razón → concesión → fortalecer/debilitar es correcta y está bien explicada. Supone que el estudiante separa hecho de opinión, que solo se ve después, en `discontinuo-3` y en `evalua`. Los distractores de la evaluación son demasiado débiles para el formato real («Las tabletas son negras», «Los ensayos eran los martes», «El bombo es muy antiguo»). Ese estudiante acierta por descarte y no aprende a dudar entre dos opciones plausibles. Algunas pistas casi regalan la respuesta («Fíjate en “no pienso discutirlo”»).

**icf-lc-literario · Textos Literarios.** Los cuentos («El relojero», «Inventario») son de buena calidad y tienen pistas para inferir. **Error de diseño en `literario-3` «Poemas y canciones»**: el texto del poema («Canto de la que barre la plaza», ≈395 palabras) está en prosa por párrafos. No tiene versos ni canción, y aun así la explicación enseña «verso, estrofa» y el ejercicio dice «Lleva al margen qué hace cada **estrofa**». El estudiante no puede ver lo que se le nombra. Además, metáfora, anáfora y tono llegan juntos en una sola lección.

**icf-lc-filosofico · Textos Filosóficos.** Los textos son originales y cercanos (la chiva de Teseo, «libre de / libre para»). Hoy está en quinto lugar, antes de Discontinuos y de Evaluar, y es lo más abstracto del componente: el pico de dificultad llega demasiado pronto. Además pide «lo que el autor expone para tumbarlo», que exige dominar antes las voces y las concesiones.

**icf-lc-discontinuo · Textos Discontinuos.** **Problema grave**: la infografía, el cómic y el cartel se dan **descritos en prosa** («RECUADRO CENTRAL. Dibujo de una casa partida…», «VIÑETA 4. Sin globos… Es la única viñeta en blanco y negro»). El estudiante lee unas 360 palabras de descripción en vez de mirar una imagen, y eso es más difícil que el texto real. Así no se enseña la habilidad («Tamaño y color», «Planos y color»). Solo `-pasos` usa `XLAB` (2 veces). Es lo más fácil de leer en el examen real y aquí resulta de lo más pesado. Lo mejor: buenas preguntas sobre la nota al pie y sobre lo que la tabla no dice.

**icf-lc-evalua · Evaluar un Texto.** Contenido valioso (supuestos, interés de la fuente, la letra gris que «confiesa»). La lección de las trampas usa etiquetas sueltas, y alguna es imprecisa: «Lo natural no daña» se marca como «generaliza» cuando es una apelación a lo natural. Además, hay cuatro falacias en una sola escena. En `evalua-2` concurren cinco juegos de clasificar o atar. Lo mejor: la miel «que lo cura todo» como caso real de publicidad.

**icf-lc-comparar · Comparar Textos.** Los dos textos van en **un solo documento** con el prefijo «TEXTO 1:» / «TEXTO 2:» en cada párrafo, y no se usa el `docs: [Uno, Dos]` que sí existe en el Preuniversitario. Visualmente se mezclan. `voz-de-la-fuente` con dos tarjetas y dos destinos es trivial. Lo mejor: pares de tono contrastado (salud frente a humor) y «qué le respondería uno al otro».

## 2. Problemas transversales

1. **No hay rampa de longitud.** Los 27 textos miden entre 305 y 395 palabras y tienen 6 o 7 párrafos, del primer mundo al último. Para nivel bajo hacen falta textos de 80, 150 y 250 palabras antes de llegar a 350, y vocabulario controlado al principio.
2. **Falta la base explícita.** No hay ninguna lección de *tema frente a idea principal frente a detalle*, de *vocabulario desconocido* (contexto, familia de palabras, prefijos), de *hecho frente a opinión* ni de *propósito o tipo de texto* antes de usarlos. Se dan por sabidos desde literal-1 (`antes-de-leer` pide «¿para qué?» y «¿qué clase de texto?»).
3. **Mucha clasificación en cajas.** `genero-o-cita` (13 usos) es una clasificación binaria con nombre engañoso, porque sirve para cosas que no tienen que ver entre sí: cita directa, fortalece/debilita, literal/figurado, dato/opinión, ataque a la persona. `dice-deduce` (15 usos) tiene tres cajas. En la práctica funcionan como tarjetas de clasificar, que el usuario pidió evitar.
4. **Juegos que se repiten.** `tacha-resumen` cierra 18 de las 19 lecciones (en discontinuo-1 el cierre es `balanza-tesis`). No hay un «juego en movimiento» final distinto. La lección se siente igual de mundo a mundo.
5. **Contenido duplicado entre mundos.** Conectores (`bisagras`, `signo-oficio`) en literal-2 y en estructura-2. «Quién habla» (`pinta-voces`) en literal-1, en estructura-3 y en evalua-3.
6. **Distractores del examen poco realistas** en las evaluaciones de mundo (ver Argumento). El Icfes pone trampas plausibles: la opción que es verdad en el mundo, la que exagera, la que usa palabras del texto con otro sentido. La explicación «Así lo pregunta» enseña esas trampas, pero la evaluación no las aplica.
7. **Sobrecarga en pantalla.** Cada ejercicio muestra el texto entero de unas 350 palabras, además de enunciado, fichas y pista. En un celular de 360 px son varias pantallas de desplazamiento antes de llegar a las fichas. `nums` (mostrar solo algunos párrafos) se usa poco.
8. **Densidad conceptual por paso.** Varias escenas `xpMira` meten 4 conceptos con nombre técnico en 5 cuadros (anáfora, metáfora, símil y tono; cuatro falacias). Para nivel bajo conviene una idea por escena y que el nombre técnico llegue después de entender la idea.

## 3. Ruta de prerrequisitos propuesta

Orden (con dos mundos nuevos marcados ★):

1. ★ `icf-lc-bases` «Leer por Partes»
2. `icf-lc-literal`
3. `icf-lc-estructura`
4. ★ `icf-lc-inferir` «Leer entre Líneas»
5. `icf-lc-discontinuo` (sube: es más fácil y concreto que lo literario o lo argumentativo)
6. `icf-lc-literario`
7. `icf-lc-argumento`
8. `icf-lc-evalua`
9. `icf-lc-filosofico` (baja: es lo más abstracto y necesita tesis, concesión y supuestos)
10. `icf-lc-comparar`

**★ `icf-lc-bases` «Leer por Partes».** Textos de 60 a 200 palabras con vocabulario cotidiano.
- `icf-lc-bases-1` «Tema e idea principal»: de qué habla frente a qué dice de eso; la idea principal frente al detalle en párrafos de 4 oraciones.
- `icf-lc-bases-2` «Palabras que no conozco»: deducir por contexto, familias de palabras (agua, acuático, acueducto), prefijos (in-, des-, re-).
- `icf-lc-bases-3` «Conectores básicos»: y, pero, porque, por eso, por ejemplo, entonces. Aquí se mudan los capítulos «Bisagras y signos» de literal-2.
- `icf-lc-bases-4` «Un texto largo, párrafo a párrafo»: nota de 5 palabras por párrafo; el texto crece de 100 a 250 palabras.

Por qué: cubre exactamente las carencias del supuesto, y hoy el componente las da por sabidas.

**★ `icf-lc-inferir` «Leer entre Líneas».**
- `icf-lc-inferir-1` «Deducir con pistas»: causa, sentimiento o lugar que no se dicen.
- `icf-lc-inferir-2` «Para qué se escribió»: informar, contar, convencer, instruir; el tipo de texto por su ficha y su forma.
- `icf-lc-inferir-3` «Hecho y opinión».

Por qué: el «se deduce» se usa en 15 ejercicios sin haberse enseñado. Hecho y opinión es prerrequisito de Argumento, de Evaluar y de los textos mixtos.

**Textos de «conecta» que se romperían o quedarían mal al reordenar:**
- `icf-lc-literal-1`: `conecta: null`. Debe apuntar a `icf-lc-bases-1`, y su «Desde cero: qué es un dato / oración y párrafo» duplicaría la base: hay que acortarlo.
- `icf-lc-literal-2`: si se mudan los conectores, quedan huérfanos los capítulos «Bisagras y signos» y los juegos `bisagras` y `signo-oficio`.
- `icf-lc-estructura-2`: «En la lección de palabras y referencias viste que «sin embargo» opone». Pasaría a `icf-lc-bases-3`.
- `icf-lc-argumento-1`: «En la lección de la función del párrafo viste…». Sigue valiendo, pero lo ideal es `icf-lc-inferir-3` (hecho/opinión → tesis).
- `icf-lc-discontinuo-1` («…función del párrafo…») y `icf-lc-discontinuo-2` («…voces…»): siguen valiendo, porque estructura va antes.
- `icf-lc-filosofico-1`: «En la lección de tesis viste…». Sigue valiendo, pero queda lejos. Mejor `icf-lc-evalua-1` (supuestos).
- `icf-lc-comparar-1`: «En la lección de valores viste que dos textos pueden coincidir y chocar». Sigue valiendo si `filosofico` queda entre los dos; revisar que no suene a «la lección anterior».
- Ningún texto de `js/explora-icf-lc[-N].js` (sin `-pasos`) ni de los cursos cita lecciones previas: no se rompe nada más.

## 4. Mejoras de diseño, color e interactividad (motor actual)

1. **Dibujar los textos discontinuos** con `XLAB` y SVG dentro de la `hoja`: casa con gotas a escala, tabla real, viñetas con globos y una viñeta gris. Cada pieza sería un «párrafo» tocable (`data-p`), así que `HOJA.toca`, `zonas` e `hilos` funcionan igual. Debe ser la primera prioridad.
2. **Rampa de lectura por partes**: usar `nums` en los primeros ejercicios de cada lección (1 o 2 párrafos) y mostrar el texto completo solo al final. Plegar el resto con `completo()` («Ver el texto completo»), que ya existe.
3. **Poema en verso de verdad**: que `literario-3` lleve versos cortos (un renglón por verso con `trozos` y «|») y una canción breve original. Si no, cambiar «estrofa» por «parte» y el título de la lección.
4. **Comparar con dos hojas**: usar `docs: [Uno, Dos]`, cada hoja con su color de borde (los dos colores de `sets(C)` o `--brand` y un segundo tono), y en el celular, pestañas «Texto 1 / Texto 2».
5. **Cambiar clasificaciones por acciones sobre el texto**: en vez de `genero-o-cita` y `dice-deduce`, que el estudiante *subraye la prueba* (`HOJA.toca`) o *tire el hilo* (`HOJA.hilos`) desde la afirmación hasta la oración que la sostiene, con «no hay prueba» como destino. Eso evalúa la habilidad (señalar), no adivinar la caja. Renombrar `genero-o-cita` según su uso.
6. **Marcadores con código de color fijo en todo el componente**: idea principal = acento del curso, detalle = gris, conector = subrayado de otro tono, voz ajena = cursiva con borde. Que la `hj-luz` final use esos mismos colores, para que el estudiante aprenda un sistema visual y lo reconozca de lección en lección. Tinta con `--*-ink` en los dos temas.
7. **Cierre distinto por mundo en lugar de `tacha-resumen` siempre**: `HOJA.ordena` para reconstruir un texto desordenado (estructura), `HOJA.regla` con perillas de alcance (argumento y evaluar) y una línea de tiempo arrastrable (literario). Así cada mundo tiene su juego final propio.
8. **Glosario en el texto**: palabras difíciles con subrayado punteado que muestran la definición al tocarlas (solo en `bases` y `literal`; se desactiva en las evaluaciones con `VELO.on`). Y en las evaluaciones, reescribir los distractores con las tres trampas que ya enseña «Así lo pregunta el examen».
