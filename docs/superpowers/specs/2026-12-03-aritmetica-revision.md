# Aritmética: revisión completa del curso

Pedido del 2026-12-03: «haz una revisión completa del curso de aritmética, con todas sus lecciones, que sean muy
entretenidas y con excelentes ilustraciones y que cubra todo lo esencial que se debe saber de este curso; diseña
completamente este curso».

## Lo que se encontró

El curso tiene 11 mundos y 47 lecciones (specs `2026-12-01-curso-aritmetica` y `2026-12-01-aritmetica-mundos`).

- Los **7 mundos propios** (operar, divisibilidad, signos, fracciones, decimales, logaritmos, medidas; 28 lecciones) ya
  cumplen el estándar: explicación «Desde cero» de 8 o 9 capítulos con errores comunes, unas 600 a 900 palabras, ocho
  juegos con escena propios de cada idea, el último en movimiento, ejercicios intercalados, evaluación y gimnasio.
- Los **4 mundos que vinieron de Álgebra** (Conjuntos, Sistemas numéricos y axiomas, Razones y porcentajes, Potenciación
  y radicación; 19 lecciones) se quedaron en la versión corta: 4 capítulos, la tercera parte del texto, ningún «Desde
  cero» ni «Errores comunes», y 7 ejercicios hechos con el motor genérico de `alg-practica.js` (perilla, fichas, tocar,
  frases), que se parecen entre sí de una lección a otra. Al lado de los mundos propios se notan pobres.
- **Repeticiones**: Sistemas numéricos repite lo que ya enseñan Números con Signo (enteros, opuesto, valor absoluto) y
  Fracciones/Decimales (racionales, decimales periódicos).
- **Faltan temas esenciales** de un curso de aritmética de la vida diaria: el promedio, el reparto proporcional, el
  interés simple y los problemas de varios pasos (plantear antes de calcular).

## El curso rediseñado

12 mundos, 51 lecciones, en este orden (el de antes más un mundo final):

| # | Mundo | Lecciones | Qué cambia |
|---|---|---|---|
| 1 | Conjuntos | `alg-0a`…`alg-0c` | **rehecho** al estándar |
| 2–6 | Operar · Divisibilidad · Signos · Fracciones · Decimales | 22 | se quedan |
| 7 | Sistemas numéricos y axiomas | `alg-11`…`alg-12d` | **rehecho** y con otro enfoque: el *sistema* (ver abajo) |
| 8 | Razones, proporciones y porcentajes | `alg-12`…`alg-13d` | **rehecho** al estándar |
| 9 | Potenciación y radicación | `alg-21a`…`alg-22b` | **rehecho** al estándar |
| 10–11 | Logaritmos · Medidas | 6 | se quedan |
| 12 | **Problemas de Todos los Días** (`ari-problemas`, nuevo) | `ari-problemas-1`…`-4`: El promedio · Repartos proporcionales · Interés simple · Problemas de varios pasos | **nuevo** |

Conjuntos sigue de primero: es el primer mundo de prueba en la base (código de prueba) y el lenguaje de ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.

### Sistemas numéricos, sin repetir

Los mundos 2 a 6 ya enseñan a operar; este mundo mira **el sistema completo** y por qué crece:

- `alg-11` naturales y enteros como **conjuntos**: en ℕ no siempre se puede restar (cerradura); ℤ resuelve eso. Qué
  operaciones se quedan dentro de cada conjunto. Sin volver a enseñar a sumar con signos.
- `alg-11b` racionales: en ℤ no siempre se puede dividir; ℚ = cocientes de enteros; **densidad** (entre dos fracciones
  siempre hay otra); decimal exacto o periódico según el denominador; fracción generatriz con período mixto.
- `alg-11c` irracionales y reales: √2 no es fracción (cuadrado de lado 1), acotar raíces, π, la recta llena y la
  **clasificación** de un número (ℕ, ℤ, ℚ, 𝕀, ℝ).
- `alg-12b` propiedades (conmutativa, asociativa, distributiva, neutros, inversos) **como atajos de cálculo mental**.
- `alg-12c` consecuencias: por qué no se divide entre cero, por qué menos por menos es más (demostrado con la
  distributiva, no con el patrón que ya está en Signos), cancelar.
- `alg-12d` orden: reglas de la desigualdad (multiplicar por un negativo la voltea), **intervalos** y distancia
  |a − b| como tolerancia.

### Problemas de Todos los Días (nuevo)

- `ari-problemas-1` El promedio: nivelar torres, la suma total, el dato que falta, el que entra o sale, el ponderado.
- `ari-problemas-2` Repartos proporcionales: directo (a más aporte, más recibe), por partes, inverso (a más faltas,
  menos recibe), comprobar que la suma da el total.
- `ari-problemas-3` Interés simple: capital, tasa, tiempo; el interés crece igual cada mes; I = C · r · t; meses y
  años; diferencia con el compuesto solo como avance.
- `ari-problemas-4` Problemas de varios pasos: leer, dibujar el problema (barras), plantear antes de calcular, trabajar
  hacia atrás, estimar y comprobar.

## Estándar (el mismo de los mundos propios)

Cada lección rehecha o nueva cumple la guía de `2026-12-01-aritmetica-mundos` (sección «Guía para escribir un mundo»):
explicación de 6 a 9 capítulos que empieza «Desde cero: …», tiene un capítulo de errores comunes y termina en «Ahora sí,
un problema»; ocho juegos con escena **distintos**, gráficos y de arrastrar, el octavo en movimiento (`XG.tiros`), con
pista y explicación; ejercicios intercalados; evaluación de dos preguntas por lección con datos nuevos; gimnasio con dos
retos de Fuerza y dos de Élite por mundo (los cuatro mundos heredados ya tienen los suyos y se conservan).

Lo propio de esta revisión: **ilustraciones con personaje y lugar** (la tienda, la cancha, la cocina, el bus) en vez de
puntos sueltos; cada capítulo de la explicación cambia el dibujo con cada momento. Contextos colombianos, decimales con
punto y miles con espacio.

## Cómo se arma

- Los mundos heredados conservan sus **ids, títulos, videos (`clip.bunny`) y su evaluación** (`exam-alg-0`…`-3`, id de
  siempre): se rehacen con `ARI.rehace(mundo, [leccion(id, título, guion, ex)…], items)` en
  `js/courses/aritmetica-<mundo>.js` (`conjuntos`, `numeros`, `razones`, `potencias`). `js/curso-aritmetica.js` cambia
  los `ex`, las escenas de respaldo y las preguntas de la evaluación; el video sigue. `ARI_REHECHOS` lista los hechos.
- Sus explicaciones nuevas van en `js/explora-ari-<mundo>.js`, **después** de las de Álgebra: `xpLec` reemplaza la de
  antes. Los juegos, en `js/games/ari-escena-<mundo>.js` con prefijos `cj-`, `rr-`, `rz-`, `pt-` (y `pb-` el mundo nuevo).
- El mundo nuevo es un mundo propio más (`ARI_TEMARIO`, lámina en `js/worlds.js`, gimnasio `js/gimnasio-ari-problemas.js`).
- Los ejercicios viejos de `alg-practica.js` quedan escritos pero ya no se ven en Aritmética.
- Base de datos: `supabase/migrations/20261203000001_aritmetica_problemas.sql` añade las cinco filas del mundo nuevo a
  `lecciones` (sin video).

## Pruebas

`tests/aritmetica-mundos.test.js` revisa ahora también los cuatro mundos rehechos (con `ARI=<mundo>` uno solo) y el mundo
nuevo; `tests/aritmetica-revision.test.js` comprueba que los rehechos conservan ids, títulos, videos y evaluación, que el
curso tiene 12 mundos y que Sistemas numéricos no repite juegos ni ejemplos de Signos y Fracciones.
