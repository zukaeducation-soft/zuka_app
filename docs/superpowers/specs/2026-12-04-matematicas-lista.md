# Matemáticas del Preicfes, lista para estudiantes (2026-12-04)

Pedido del usuario: «comienza por dejar listo todo el componente de matemáticas… usa un diseño original, artístico y
profesional, dinámico de las lecciones». Primer componente de la revisión de contenido del Preicfes; siguen Ciencias,
Inglés, Lectura y Sociales con el mismo método.

## 1. Método de la revisión

Un revisor independiente por mundo (17) y uno para simulacros, diagnóstico y laboratorios. Cada uno:

1. Resolvió **sin mirar la clave** cada ejercicio, pregunta de evaluación, paso de gimnasio y de zona de examen, y comparó.
   En los juegos comprobó que la condición que califica coincide con el enunciado, que la solución declarada la cumple, que
   el estado inicial no, y que ninguna otra respuesta correcta se rechaza.
2. Verificó la matemática de la explicación tal como la ve el estudiante (la lección armada en Node, con lo que unos archivos
   reemplazan de otros): ejemplos, fórmulas, dibujos por datos, ideas, pistas y avisos.
3. Coherencia: que lo que se pide se haya enseñado antes, que el enunciado traiga todas las condiciones, que la pista y el
   aviso de error no regalen la respuesta.
4. Lenguaje: español de Colombia, decimales con punto, sin nombrar exámenes.

Corrigió lo claramente mal con el cambio más pequeño y dejó aparte lo que pedía decisión de autor.

## 2. Resultado

Revisado: 56 lecciones, unos 1 400 pasos de explicación, los 560 ejercicios, 17 evaluaciones, 34 retos de gimnasio,
72 preguntas de simulacro, 18 del diagnóstico y 16 misiones de laboratorio.

**Ninguna clave de respuesta estaba equivocada.** Lo que se corrigió (unas 60 cosas):

| Clase de error | Ejemplos |
|---|---|
| Afirmaciones falsas en explicaciones y avisos | «media vuelta y un octavo, 135°»; «√50 vale 7.1»; «x ≥ 9.7» por 29/3; la caja «casi no cambia» con un dato raro (sí cambiaba: se rehizo el ejemplo); varillas 5 + 6 = 11 «no se alcanzan» |
| El juego rechazaba una respuesta correcta | cortar 73 en 3 + 70; el titular de reciclaje con Sur de 300 |
| Enunciado sin una condición | banco B «también simple»; bacterias «empiezan en 1»; «en 4 días exactos» |
| Ejercicio antes de su tema | 8 ejercicios movidos de capítulo en Operar sin Miedo, Azar y Potencias |
| Fórmulas que salían sin dibujar | seis renglones sin `$` en Azar; `1\,300\,000` con una sola barra en el diagnóstico (35 casos) |
| Avisos de error que regalaban la respuesta o describían otro error | Medida, Finanzas, Números, Argumentación |
| Referencias a lecciones que van después | dos en Ecuaciones |
| Lenguaje | «la coma» por «el punto», plurales, un «histograma» que era gráfica de barras |

Decisiones de autor aplicadas después (21): ver el informe de la entrega en el mensaje del commit.

## 3. Pendientes

**Cerrados el 2026-12-04** (segunda entrega, pedido «Pendientes de Matemáticas»):

- **Finanzas ya tiene «Desde cero»**: `js/explora-det-icf-ma-finanzas.js` amplía las dos lecciones con `xpDetalla` (24 pasos
  nuevos: 12 dibujos y 12 «Tu turno» manipulables; 13 capítulos por lección, con «Errores comunes» dibujados).
- **Evaluaciones de Dispersión, Lineal y Finanzas**: las nueve preguntas que repasaban otro mundo o usaban juegos viejos se
  cambiaron por juegos del propio mundo con datos nuevos. Salieron de la app cinco juegos que ya nadie usa
  (`cadena-cambios`, `puntos-o-porciento`, `ordena-mediana`, `porcentaje-cambio`, `dos-bancos`).
- **Simulacros**: 8 preguntas de Matemáticas reescritas en cada uno de los tres, 7 con tabla (tres textos con tabla por
  simulacro, con `simT`); más difíciles en el tercero y sin los moldes repetidos del diagnóstico.
- **Se enseña antes de pedir**: capítulo «Escala y área» (proporción 1), gráfica de persecución `pr-persigue` (proporción 4),
  «Trabajar juntas: sumar lo de una hora» (`pr-llaves`), el eje que no empieza en cero (datos 1) y el factor común con
  6n + 5 (argumentación 2).
- **Libro**: los 14 cuadros `e0-N` que no se dibujaban (`docs/libros/arte/escenas.mjs` corrige el índice `de` cuando la
  lección ganó pasos).

**Cerrados el 2026-12-04** (tercera entrega, «Cerrar lo que falta»; un agente por mundo, 17):

- **Las 17 evaluaciones usan los juegos de las lecciones de su mundo** (unos 110 ítems cambiados, con datos nuevos; las
  preguntas A–D se quedaron). Ningún juego se repite dentro de una evaluación. Salieron de la app los juegos viejos que ya
  nadie usa (`node tools/juegos-en-uso.js --quita`).
- **«Así lo pregunta el examen» con la figura del problema**: la escena `hoja` acepta
  `figura: { alto, alt, dib: (K, n) => SVG }` (`js/explora-lectura.js`), dibujada con las piezas `XPK` de las escenas
  `dibujo`; en la muestra, un momento con `fig: n` la redibuja para señalar la trampa o la correcta. Puesta en las 56
  lecciones, salvo unos pocos «Tu turno» verbales donde cualquier dibujo delataría la respuesta (frecuencias 3, números 2,
  argumentación 2). **Lección nueva de Matemáticas = su capítulo de examen con figura.**
- **Mecánicas repetidas**: donde había tres o más «Tu turno» seguidos con el mismo gesto se cambiaron hasta dos por lección
  (pregunta inversa, cazar el error, fichas, `predice`). La prueba `tests/ma-hilo.test.js` limita fichas y casillas por
  lección: varias lecciones quedaron en el tope.
- **`XG.suelta`** (`js/games/tacto-kit.js`): un tiro puede traer `otro` (datos de repuesto); tras fallar, el tiro se repite
  con ellos, porque la escena ya mostró dónde caía. Puesto en `atrapa-balde`, `boya-tiempo` y `canica-ejes`.

**Siguen abiertos (menores):** dos textos de lineal pasan de 170 letras (lineal-1 paso 4, lineal-3 paso 14); en medida y
forma un `review` de la evaluación no describe exactamente el ítem nuevo; ayudantes de dibujo sin uso (`P9`, `ruedas`); la
figura del «Tu turno» de datos-3 se acerca a la opción correcta.

**Figuras del capítulo de examen revisadas (2026-12-04):** un robot abrió las 106 dentro de la lección real, a 375 px y en
los dos temas (textos fuera del lienzo, encimados, letra pequeña, rellenos sin color) y luego se miraron todas en rejilla.
Corregido: la figura ocupa todo el ancho de la hoja (antes la letra quedaba en 9.6 px), un número que se salía en
Espacio 3 y un icono encima de su rótulo en Ecuaciones 3.

## 4. Diseño: la atmósfera de cada mundo

Cada lección ya tenía su ambiente (el fondo de la escena). Faltaba que la **pantalla entera** tuviera carácter y movimiento.

- `js/explora-atmosfera.js` (`ATM`, después de `explora-viva.js`): un **motivo por mundo** dibujado a línea fina detrás de la
  explicación (bloques de valor posicional, la recta y sus saltos, cuadrados que se duplican, cien casillas, barras, una nube
  de puntos, dados, regla y transportador, el triángulo con sus cuadrados, cubos, rectas de igual pendiente, una balanza,
  parábolas, el crecimiento compuesto, un grafo de razones). Se mueve muy despacio (deriva, flota, respira, gira, vaivén) y
  se corre unos píxeles al pasar de paso. Sin texto, sin toques, quieto con «reducir movimiento», tenue y con máscara para
  no competir con la escena. Datos puros: `ATM.motivos[mundo]()` devuelve SVG; siempre igual (azar con semilla).
- Estilos al final de `css/explora.css` (bloque «Atmósfera de Matemáticas», sin colores escritos): además, en las lecciones
  `icf-ma-` la escena lleva una sombra suave de su color y la cuenta va en un **visor** con una raya
  que se abre cuando cambia.
- Motor: `ATM.pon(root, lesson.id)` al montar y `ATM.mueve(root, i)` en cada paso (`js/explora.js`).
- Pruebas `tests/atmosfera.test.js`: un motivo por cada archivo `preicfes-ma-<mundo>.js` (mundo nuevo = su motivo), sin texto
  ni colores, distinto en cada mundo.

Otro componente que quiera atmósfera: sus motivos y ampliar `ATM.de`.
