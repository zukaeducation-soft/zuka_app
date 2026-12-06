# Lectura Crítica del Preicfes: leer bien, leer rápido y cada lección con su forma

Pedido del usuario (2026-12-03, en cola tras Matemáticas, Ciencias e Inglés; «Sí, Lectura» el 2026-12-05): rehacer Lectura
Crítica para que **primero enseñe a leer bien y a leer rápido**, con lecciones muy entretenidas **sin un patrón repetido** (cada
lección con forma propia: cómics o historietas que se completan, chats, periódicos…) e **ilustraciones profesionales**.

## Diagnóstico

10 mundos, 27 lecciones, 7 ejercicios por lección (más gimnasio y A–D), evaluaciones con `pregunta-examen` y 20 retos de gimnasio.
Todos los ejercicios son juegos de tocar o arrastrar sobre un texto en prosa (`js/games/lectura-escena.js`, `hoja-kit.js`), y se
repiten: `tacha-resumen` sale en 20 lecciones, `dice-deduce` en 18, `genero-o-cita` en 17. El texto casi siempre se ve igual
(una hoja con párrafos), lo dibujado solo existe en el mundo de discontinuos, y nada entrena la velocidad de lectura.

## Diseño

### 1. Cada lección tiene su forma

El texto de cada lección se presenta **en un formato de la vida real, dibujado**, y ninguna forma se repite en el componente
(`forma` en la lección, la prueba lo exige):

| Lección | Forma | Lección | Forma |
|---|---|---|---|
| bases-1 Tema e idea principal | revista juvenil | discontinuo-1 Infografías y tablas | infografía |
| bases-2 Palabras que no conozco | divulgación con glosario | discontinuo-2 Cómics y caricaturas | cómic |
| bases-3 Conectores básicos | receta o instructivo | discontinuo-3 Textos que mezclan formatos | página web |
| bases-4 Un texto largo | reportaje | literario-1 Narrador y personajes | cuento |
| literal-1 Datos e ideas | periódico | literario-2 Figuras y sentido | fábula |
| literal-2 Palabras y referencias | correo | literario-3 Poemas y canciones | poema y canción |
| estructura-1 Función de cada párrafo | blog | argumento-1 Tesis y razones | columna de opinión |
| estructura-2 Conectores y relaciones | folleto | argumento-2 Fortalecer y debilitar | debate |
| estructura-3 Voces del texto | entrevista | evalua-1 Supuestos e intención | discurso |
| inferir-1 Deducir con pistas | cómic de misterio | evalua-2 Validez de un enunciado | cadena de chat |
| inferir-2 Para qué se escribió | afiche | evalua-3 Valores y visión del mundo | leyenda |
| inferir-3 Hecho y opinión | foro de reseñas | filosofico-1 La pregunta del filósofo | diálogo |
| comparar-1 Dos textos, un tema | dos reseñas | filosofico-2 Conceptos y ejemplos | podcast (transcripción) |
| comparar-2 Posturas que se cruzan | carta al editor y respuesta | | |

(«cómic de misterio» y «cómic» son formas distintas: una viñeta por pista frente a una tira con caricatura.)

### 2. Leer rápido sin mecanizar

Cada lección trae un ejercicio **`lc-ritmo`** («Lee a tu ritmo»): el texto avanza **frase a frase** iluminado a la velocidad que
elige el estudiante (de 120 a 400 palabras por minuto, en pasos), que puede pausar y volver atrás; al terminar, el texto se
pliega y responde una pregunta de comprensión. **Nunca califica por tiempo** (regla «entender, no mecanizar»): solo dice cuántas
palabras por minuto leyó y si comprendió, y lo recuerda para la siguiente lectura (`S.ritmo`, solo local). La explicación de
`icf-lc-bases-1` gana un capítulo «Leer rápido sin perderte»: leer por grupos de palabras, no volver atrás sin motivo, mirar
primero título y primera frase, y bajar la velocidad donde el texto se pone difícil.

### 3. Juegos nuevos (kit `js/games/lc-kit.js`, `LC`; estilos `css/lectura-viva.css`)

Juegos HTML con el contrato de siempre (`grade`, `solve`, `errores`, `create` con `peek`), sin colores propios (familias de la
gama por variables) y sin avisos en vivo (sirven en evaluaciones). El texto va en `params.doc = { forma, titulo?, ficha?,
partes }` y lo pinta `LC.doc(doc, o)` en su forma (cabecera de periódico, burbujas de chat, tarjeta de receta, versos, viñetas…).
Las personas y escenas de los cómics se dibujan con las piezas de `js/games/discontinuo-kit.js` (`DIB.persona` y compañía).

| Juego | Qué se hace |
|---|---|
| `lc-ritmo` | leer a tu ritmo (arriba) y responder |
| `lc-vineta` | historieta: arrastrar el texto al globo vacío (`modo: 'globo'`), ordenar viñetas (`'orden'`) o elegir la viñeta que falta (`'falta'`) |
| `lc-evidencia` | tocar las frases del texto que prueban una afirmación (todas y solo esas) |
| `lc-puente` | arrastrar el conector a cada unión; se dibuja la relación (causa, contraste, adición, consecuencia, ejemplo) |
| `lc-titular` | armar el titular o el resumen con fichas, una por casilla (tema + lo que se dice de él) |
| `lc-balanza` | soltar cada dato en «fortalece», «debilita» o «no afecta»; la balanza de la tesis se inclina |
| `lc-voces` | arrastrar cada cita a quien la dice (autor, entrevistado, citado, opositor) |
| `lc-ordena` | ordenar párrafos o pasos desordenados |
| `lc-detective` | marcar las pistas y elegir la conclusión que esas pistas sostienen |
| `lc-tijera` | tachar lo que sobra para que quede el resumen |
| `lc-lupa` | palabra en contexto: soltar el significado que encaja en la frase, que se relee con él |
| `lc-esquema` | llenar el organizador (mapa del texto) con la función de cada parte |

Cada lección usa 7 juegos **distintos** entre estos y los de `lectura-escena.js` (máximo dos de los viejos), siempre `lc-ritmo`,
y los cómics (`lc-vineta`) salen al menos en las dos lecciones de cómic y en otras dos. Todo original; nunca decir de qué examen
sale un texto.

### 4. Evaluación y gimnasio

Como en Inglés: la evaluación de cada mundo, por lección, conserva **una** `pregunta-examen` (la forma del examen real) y suma
**dos** ejercicios `lc-` nuevos sobre otros textos; sin `lc-ritmo` en la evaluación. Los 20 retos del gimnasio se reemplazan por id
en `js/gimnasio-icf-lc-<mundo>.js` (mismo id, nivel y lecciones), con 3 o 4 pasos `lc-` sobre un mismo texto o situación.

### 5. Ilustraciones

Todo dibujado con código (SVG plano de la gama, piezas `DIB` y nuevas piezas de escena en el kit), revisado en los dos temas y a
375 px. No se descargan imágenes: dibujar es suficiente y evita licencias. Si más adelante se usan imágenes libres (CC0 o dominio
público), van al repositorio con su fuente y licencia.

## Pruebas

`tests/lc-kit.test.js` (cada juego: la solución gana, una respuesta errada pierde, `errores` sin la respuesta, `LC.doc` pinta cada
forma sin colores fijos) y `tests/lc-viva.test.js` (`LC=<mundo>`: forma única por lección, 7 juegos distintos con `lc-ritmo`,
cómics donde toca, cada ejercicio resoluble con pista que no regala, evaluación y gimnasio como arriba).

## Estado

Hecho (2026-12-05): las 27 lecciones de los 10 mundos tienen su forma (tabla de arriba), un texto nuevo en ella y 7 juegos `lc-`
distintos con «Lee a tu ritmo» primero; ninguna usa juegos viejos salvo unas pocas (máximo dos). Cómics en inferir-1,
discontinuo-2, inferir-2, literario-2, argumento-2, evalua-2, bases-1, bases-2, bases-3, literal-2 y estructura-2/3. `icf-lc-bases-1`
tiene el capítulo «Leer rápido sin perderte». Evaluaciones: una A–D por lección más dos `lc-`. Los 20 retos del gimnasio, en
`js/gimnasio-icf-lc-<mundo>.js`. Kit `js/games/lc-kit.js` (27 formas, 12 juegos), estilos `css/lectura-viva.css`, muestras
`tests/lc-muestras.js`, galería `tests/robot-lc.js` (`__lc.galeria(tema, ancho)`, `__lc.revisa()`).

Dudoso o pendiente:
- En `lc-ritmo` se guarda la velocidad elegida (`S.ritmo`), no una medida; nunca califica por tiempo.
- `lc-detective` acepta una pista de más o de menos (`holgura: 1`).
- Algunas evidencias admiten discusión (evalua-1, comparar-2): un docente debería revisarlas.
- La pieza `signo` de las escenas solo sirve para un carácter.
- Las explicaciones de los mundos sin `xpDetalla` (inferir en adelante) no reparten los ejercicios entre capítulos: van al final.
- No se descargaron imágenes: todo está dibujado con código.
