# Álgebra Lineal: cómo se escribe una lección

Guía de trabajo para quien escribe un mundo del curso `lin` (spec `2026-12-07-curso-algebra-lineal.md`). Léela entera antes de
empezar. Es la forma de trabajo de Geometría Vectorial (`2026-11-27-geometria-vectorial-guia-lecciones.md`) adaptada a un curso
universitario de Álgebra Lineal (ingeniería y ciencias, segundo o tercer semestre). Todo en **español**. El usuario pidió el curso
«muy profesional e ilustrativo»: cada escena tiene que verse como la figura de un buen libro de texto, con matrices de corchetes
de verdad, vectores con punta llena, la rejilla que se deforma, el espacio 3D en perspectiva. Nada de pantallas de solo texto.

## Qué se entrega (solo estos archivos; no se toca ningún otro)

| Archivo | Contenido |
|---|---|
| `js/games/lin-escena-N.js` | los juegos nuevos de la lección `lin-N` (IIFE; armazones `XG.figura`, `XG.rotula`, `XG.tiros`, `XG.marca` de `js/games/figura-kit.js`, dibujados con el kit `LK` de `js/games/lin-kit.js` y las piezas `XPK`) |
| `js/courses/lineal-lin-N.js` | la lección y sus preguntas de evaluación: `(() => { const { leccion, x, sol, err, opc, guion } = LIN; leccion('lin-N', guion(…), [ejercicios], [[nota, ejercicio], …]); })();` |
| `js/explora-lin-N.js` | la explicación interactiva (`xpLec('lin-N', …)`), dentro de un bloque `{ … }` |
| `js/gimnasio-lin-M.js` | (quien escribe el mundo M; M = 1…10 en el orden del temario) dos retos de Fuerza y dos de Élite del mundo |

Todos ya existen y están registrados en `index.html` (hoy solo tienen un comentario: reemplázalo). **No** se editan `index.html`,
`js/guia.js`, `js/worlds.js`, `js/games/lin-kit.js`, `js/courses/lineal-base.js`, `js/courses/lineal.js`, `css/`, `tests/`,
`sw.js` ni `js/paquetes/`; **no** se corre `tools/empaquetar.js`; **no** se hace commit ni push. Si al kit `LK` le falta algo,
escríbelo como ayudante local dentro de tu archivo (y dilo al terminar). Otros agentes escriben los otros mundos al mismo tiempo en
esta carpeta (y otra sesión escribe Cálculo Integral con archivos `int-`/`integral-`): si una prueba falla por un archivo que no es
tuyo, espera y vuelve a correrla; solo te importan los fallos que nombran tus lecciones o tus juegos.

Títulos, ids y mundo: los de `LIN_TEMARIO` en `js/courses/lineal-base.js` (no cambian). **Prefijo de los juegos**: todo juego nuevo
del mundo empieza con su prefijo de `LIN_PREFIJO` (`lv-` vectores, `ls-` sistemas, `lm-` matrices, `ld-` determinantes, `le-`
espacios, `lb-` bases, `lt-` transformaciones, `lp-` propios, `lw-` ortogonalidad, `lq-` espectral). Antes de registrar un nombre:
`grep -rn "'nombre'" js/games`.

## Modelos que hay que leer primero

- La lección modelo completa: `js/courses/vectorial-geo-1.js`, `js/games/gva-escena-1.js` y `js/explora-gva-1.js`; un gimnasio
  modelo: `js/gimnasio-gva-1.js` (formato de `reto`, ids `gym-lin-…`, `after: ['lin-N']`, nivel 2 = Fuerza, 3 = Élite).
- `js/games/figura-kit.js` (los armazones, con su contrato en la cabecera) y **`js/games/lin-kit.js`** (cabecera = la API de `LK`):
  cuentas exactas con fracciones (`LK.F`, `mul`, `det`, `inv`, `rref`, `rango`, `nulo`, `dot`, `proy`, `gs`, `ftxt`, `ftex`) y
  dibujo (`mat` matriz con corchetes, resaltado de filas y columnas y raya de aumentada; `vec`; `plano` + `rejilla`; `flecha` con
  punta llena; `malla` la rejilla deformada por una matriz 2×2, animable con `t`; 3D con `p3`, `ejes3`, `flecha3`, `plano3`,
  `recta3`). **Usa el kit**: así todo el curso se ve igual.
- La cabecera de `js/explora-escenas.js` (escenas `dibujo`, `fichas`, `rejilla`; piezas `XPK`: `t, l, r, c, p, pl, at, arc, sec,
  ang, ar, f, cota`) y `js/courses/preicfes-base.js` (ayudantes `x`, `sol`, `err`, `opc`, `guion`).
- Clases de dibujo (`css/explora.css`): rellenos `fa` (acento), `fg`, `ff`, `fo`, `fk`, `fn`, `fA`, `fF`, y los del kit `fAi`, `fO`,
  `fh`, `fhg`, `fho` (resaltados suaves de una fila o columna); líneas `la`, `lg`, `lf`, `lo`, `lm`, `ls`, `lr`, con `gr` (gruesa),
  `d` (punteada) y `gv` (vector); textos `ta`, `tg`, `tf`, `to`, `tm`, `s` (pequeño). Nada de colores propios, lienzo ni p5.

## Material de los temas

Texto extraído en `C:\Users\USERAC~1\AppData\Local\Temp\claude\s\329944244872\scratchpad\lin\`:
- `parcial_Parcial_K_*.txt` (exámenes de varios semestres; K = 1 cubre vectores, sistemas, matrices y determinantes; K = 2 espacios,
  bases y transformaciones; K = 3 valores propios, ortogonalidad y formas cuadráticas) y `taller_*.txt` (talleres del curso): son
  **el tipo de problema** que el estudiante va a encontrar; la lección tiene que dejarlo listo para ellos.
- `libro_poole.txt`, `libro_grossman.txt` (textos universitarios completos, con aplicaciones) y `libro_mejia.txt` (tildes dañadas):
  definiciones, teoremas, aplicaciones e ideas visuales.
- Las notas de clase son escaneos (sus `.txt` están vacíos); el orden del temario ya las sigue.

Del material se toman **los temas, las definiciones, los teoremas, las trampas típicas y los tipos de problema**. **No se copian sus
ejercicios, ejemplos ni frases**: todo enunciado, número y contexto es propio (otros números; contextos de ingeniería, física,
redes, economía, gráficos por computador, química, tráfico, mezclas, robots, imágenes…). Nada en la app nombra los libros, autores,
la universidad, «parcial», «taller», «quiz», «clase» ni de dónde sale un problema (la prueba lo rechaza).

## Estándar de la lección (lo exige `tests/algebra-lineal.test.js`)

1. **Escenas de respaldo**: `guion([título, texto], …)` con 4 o 5 ideas de la lección (intuición primero, definición después; TeX
   entre `$…$`).
2. **Siete u ocho ejercicios con escena** (`x(juego, enunciado, params, explicación, pista)`), y enseguida la **zona de examen** en
   este orden: `sol(…)`, `err(…)`, `opc(…)`. Total: 10 u 11.
   - **Ningún juego se repite en el curso**: cada ejercicio con escena usa un juego nuevo, programado en tu `lin-escena-N.js`, con
     el prefijo de tu mundo. En la evaluación y el gimnasio sí puedes reutilizar los juegos de tu mundo con datos nuevos.
   - Prefiere **arrastrar** (`XG.figura`, `XG.rotula`) sobre tocar: un objeto que reacciona en vivo y la cuenta se escribe sola.
     Ideas: estirar dos vectores hasta que su combinación llegue a un punto; girar un vector hasta que sea ortogonal; arrastrar el
     multiplicador de una operación de fila y ver la matriz cambiar casilla por casilla; mover la columna de un determinante y ver
     el paralelogramo encogerse hasta cero; deformar la rejilla con una matriz hasta que un vector quede en su propia recta (vector
     propio); deslizar la recta de mínimos cuadrados y ver los residuos; girar la cónica a sus ejes principales; llenar una red de
     tubos hasta que se conserve el flujo; mover el punto de una región factible hasta el óptimo. Nada de escribir, nada de opción
     múltiple fuera de `opc`, nada de reloj ni reflejos.
   - El **último** de los de escena es **en movimiento**: un juego con `XG.tiros` (se fija un valor y al soltar la escena lo lanza;
     tres tiros, un fallo perdonado). Ideas: un robot que avanza con la combinación elegida, una partícula que sigue la
     transformación varias veces, una población que evoluciona con la matriz de transición, un rayo que se refleja.
   - Evalúan la **idea** (armar o mover algo hasta que cumpla una condición), con toda condición dicha en el enunciado. La escena no
     dice el resultado mientras se responde (`f = 0`); al comprobar (`f → 1`) lo revela. Cada error típico (sumar filas con el signo
     al revés, $AB \neq BA$, $(AB)^{-1} = A^{-1}B^{-1}$, $\det(A + B) \neq \det A + \det B$, $\det(kA) = k^n \det A$, olvidar que un
     subespacio contiene el cero, confundir el espacio columna de $A$ con el de su forma escalonada, una base que no genera, vector
     propio nulo, normalizar antes de Gram-Schmidt…) debe poder responderse y tener su aviso (`aviso`, `mira`, `trampas`).
   - En las figuras: pocas posiciones valen (≤ 25 % de las alcanzables, lo normal es una), la solución cae justo en la rejilla de la
     manija, es distinta del inicio, y `ok` compara con `===`, con `LK.F(...).eq` o con tolerancia explícita. La manija queda dentro
     del lienzo (340 de ancho, x entre 8 y 332, y entre 4 y alto − 4) en todo su recorrido y `de(en(v))` devuelve el mismo valor. Alto
     entre 120 y 300.
   - **Todas las cuentas con `LK`** (fracciones exactas), nunca con flotantes sueltos. Texto de la escena en Unicode plano (`λ`, `·`,
     `−`, `ᵀ`, `⁻¹`, `‖v‖`, `ℝ³`, `≠`, `→`, subíndices `v₁`, `x₂`); fracciones en la escena con `LK.ftxt`. En el enunciado, la pista y
     la explicación, TeX entre `$…$` con barra doble en las cadenas JS (`\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}`,
     `\\mathbf{v}`, `\\lambda`, `\\det`, `\\operatorname{Nul} A`, `\\operatorname{gen}\\{…\\}`, `\\tfrac{1}{2}`).
   - Pista (> 40 letras) que orienta sin dar la respuesta; explicación (> 40 letras) con la cuenta o la razón.
3. **Explicación Explora** `xpLec('lin-N', [[capítulo, xpMira(…), xpHaz(…)], …, ['Ahora sí, un problema', xpHaz(…)]], idea)`: 3 o 4
   capítulos que **abren con `xpMira('dibujo', …)`** (5 o 6 momentos; cada frase ≤ 170 letras, lenguaje llano, intuición antes que
   la definición; el dibujo tiene figura —vectores, rejilla, matriz con corchetes, planos en 3D— y cambia entre momentos; rótulos
   cortos, ≤ 40 letras) y siguen con al menos un `xpHaz` («Tu turno»), y al final el capítulo `'Ahora sí, un problema'` con un
   `xpHaz` de contexto (4 o 5 capítulos en total). Los ejemplos de la explicación **no** son los de los ejercicios. Lo que un
   ejercicio evalúa tiene que estar explicado. Corre también `node --test tests/explora-estructura.test.js tests/explora-escenas.test.js`.
4. **Preguntas de evaluación** (último argumento de `leccion`): exactamente **3**: `[nota de repaso (> 15 letras), ejercicio]`; una
   es `opc(…)` y las otras dos son juegos con escena **distintos entre sí**, con **datos distintos** a los de la lección. No valen
   `sol` ni `err`. **Claves A–D**: en la lección `lin-N`, la `opc` de la zona de examen lleva la respuesta en la letra
   `'ABCD'[N % 4]` y la de la evaluación en `'ABCD'[(N + 2) % 4]` (índice `answer` 0–3).
5. **Gimnasio** (`js/gimnasio-lin-M.js`, dentro de `{ … }`, como `js/gimnasio-gva-1.js`): dos retos de Fuerza (nivel 2) y dos de
   Élite (nivel 3), cada uno un problema de contexto de 2 a 4 pasos con juegos de escena de tu mundo y **datos nuevos** (ningún paso
   igual a un ejercicio de las lecciones o la evaluación), con `title`, `coach`, dos ayudas por paso, `answer` y `wrap`. Los de Élite
   tienen el nivel de los problemas difíciles de los exámenes.

## Cómo comprobar

```
node --check js/games/lin-escena-N.js && node --check js/courses/lineal-lin-N.js && node --check js/explora-lin-N.js
LIN=<mundo> node --test tests/algebra-lineal.test.js
node --test tests/explora-estructura.test.js tests/explora-escenas.test.js tests/tex-lienzo.test.js
```

Con `LIN=<mundo>` la prueba revisa solo tu mundo. Solo deben quedar fallos que no te nombren: «viene con la app» (se arregla al
empaquetar) y «sin guía» (lo arregla quien integra con `node tools/guia-lin.js`). Además, **revisa la matemática con un guion**:
escribe en tu carpeta temporal un `.js` que cargue los juegos como la prueba (`require('<repo>/tests/load')`, `loadScripts`) y
compruebe con `LK`, para cada ejercicio tuyo, que la solución es la que dice la explicación (inversas, determinantes, bases,
valores propios, proyecciones…). Y mira tus escenas: genera el SVG de cada juego en su inicio y en su solución y ábrelo o
revísalo (que nada se pise ni se salga del lienzo).

## Al terminar

Responde con: lista de juegos nuevos (nombre, armazón y qué hace, una línea), resultado de las pruebas, y cualquier cosa que no
pudiste cumplir o que la prueba pide y te parece equivocada (no cambies la prueba: dilo).

## Contenido de cada lección

**Mundo 1 · Vectores en ℝⁿ (`lin-vectores`, gimnasio 1)**
- **lin-1 Vectores y combinaciones lineales**: vector como flecha y como lista; suma (punta con cola, paralelogramo), escalar
  (estirar, voltear), resta; vectores en ℝ³ y ℝⁿ; combinación lineal $c_1\mathbf{v}_1 + c_2\mathbf{v}_2$ y la pregunta «¿llego
  a $\mathbf{b}$?» (rejilla oblicua de dos vectores); vectores paralelos.
- **lin-2 Producto punto, norma y ángulo**: $\mathbf{u}\cdot\mathbf{v}$ por componentes, norma y vector unitario, distancia,
  $\cos\theta = \tfrac{\mathbf{u}\cdot\mathbf{v}}{\|\mathbf{u}\|\|\mathbf{v}\|}$, signo del producto punto (agudo, recto,
  obtuso), desigualdades de Cauchy-Schwarz y triangular.
- **lin-3 Ortogonalidad y proyección**: ortogonales si el producto es cero, proyección de $\mathbf{u}$ sobre $\mathbf{v}$ y
  componente ortogonal, rectas y planos en ℝ³ (forma normal $\mathbf{n}\cdot(\mathbf{x} - \mathbf{p}) = 0$ y paramétrica),
  distancia de un punto a una recta o a un plano, producto cruz (perpendicular a los dos; área del paralelogramo).

**Mundo 2 · Sistemas Lineales (`lin-sistemas`, gimnasio 2)**
- **lin-4 Sistemas y matriz aumentada**: ecuación lineal, solución, geometría (rectas en el plano, planos en el espacio: un
  punto, ninguno, infinitos), sistemas equivalentes, matriz de coeficientes y aumentada.
- **lin-5 Eliminación de Gauss y Gauss-Jordan**: operaciones elementales de fila, forma escalonada y escalonada reducida,
  pivotes, sustitución hacia atrás, Gauss-Jordan.
- **lin-6 Rango y tipos de solución**: rango, variables libres y básicas, solución paramétrica, teorema del rango
  (consistente si rango A = rango [A|b]; única si además = n), sistemas con un parámetro $k$ (¿para qué $k$ hay una, ninguna o
  infinitas soluciones? típico de examen).
- **lin-7 Sistemas homogéneos e independencia lineal**: siempre consistentes, solución trivial y no trivial, más incógnitas que
  ecuaciones ⇒ infinitas, solución general = particular + homogénea, independencia lineal en ℝⁿ por el sistema homogéneo,
  $\operatorname{gen}$ de vectores en ℝⁿ.
- **lin-8 Redes, mezclas y balanceo**: flujo en redes (conservación en cada nodo, tráfico y tuberías), circuitos (Kirchhoff),
  balanceo de ecuaciones químicas, mezclas y dietas, interpolación de un polinomio por puntos.
- **lin-9 Programación lineal en el plano**: desigualdades lineales y región factible, vértices, función objetivo (rectas de
  nivel que se desplazan), el óptimo está en un vértice, problemas de producción y dieta.

**Mundo 3 · Álgebra de Matrices (`lin-matrices`, gimnasio 3)**
- **lin-10 Operaciones y producto de matrices**: suma, escalar, producto fila por columna (tallas que encajan), $AB \neq BA$,
  transpuesta y $(AB)^T = B^TA^T$, matrices simétricas, diagonales, triangulares, identidad; producto como combinación de columnas.
- **lin-11 La matriz inversa**: $AA^{-1} = I$, inversa 2×2 con la fórmula, Gauss-Jordan sobre $[A|I]$, cuándo no existe,
  $(AB)^{-1} = B^{-1}A^{-1}$, resolver $A\mathbf{x} = \mathbf{b}$ con la inversa, teorema de la matriz invertible (equivalencias).
- **lin-12 Matrices elementales y factorización LU**: cada operación de fila es multiplicar por una matriz elemental, su inversa,
  $A = LU$ guardando los multiplicadores, resolver con $L\mathbf{y} = \mathbf{b}$ y $U\mathbf{x} = \mathbf{y}$.
- **lin-13 Grafos y cadenas de Markov**: matriz de adyacencia, $A^k$ cuenta caminos de largo $k$, matriz de transición
  (columnas que suman 1), el estado siguiente $P\mathbf{x}$, modelos de Leslie / insumo-producto como aplicación.

**Mundo 4 · Determinantes (`lin-determinantes`, gimnasio 4)**
- **lin-14 Determinante por cofactores**: 2×2 como área con signo, menores y cofactores, expansión por cualquier fila o columna
  (elegir la de más ceros), regla de Sarrus para 3×3, triangulares (producto de la diagonal).
- **lin-15 Propiedades del determinante**: efecto de cada operación de fila (intercambio cambia el signo, escalar multiplica,
  sumar múltiplo no cambia), $\det(AB) = \det A \det B$, $\det A^T$, $\det A^{-1}$, $\det(kA) = k^n\det A$, invertible si y solo si
  $\det \neq 0$; trampa $\det(A + B)$.
- **lin-16 Adjunta, regla de Cramer y volumen**: matriz adjunta y $A^{-1} = \tfrac{1}{\det A}\operatorname{adj} A$, regla de
  Cramer, $|\det|$ como área del paralelogramo y volumen del paralelepípedo, factor de escala de una transformación.

**Mundo 5 · Espacios Vectoriales (`lin-espacios`, gimnasio 5)**
- **lin-17 Espacios vectoriales**: los diez axiomas como reglas de juego, ejemplos (ℝⁿ, matrices $M_{m\times n}$, polinomios
  $P_n$, funciones), un conjunto que falla un axioma (operaciones raras, el cero que no es el de siempre).
- **lin-18 Subespacios**: criterio de tres condiciones (contiene el cero, cerrado bajo suma y escalar), rectas y planos por el
  origen, conjuntos que no lo son (sin el cero, no cerrados), subespacios de matrices y polinomios, intersección sí, unión no.
- **lin-19 Espacio generado**: combinación lineal en un espacio abstracto, $\operatorname{gen}\{…\}$ es el menor subespacio que
  los contiene, ¿pertenece $\mathbf{b}$? (sistema), ¿generan todo el espacio?, polinomios y matrices como vectores.
- **lin-20 Independencia lineal en un espacio**: definición por la única combinación que da cero, en polinomios y matrices,
  dependencia como «uno es combinación de los otros», conjuntos con el cero o con más vectores que la dimensión, el wronskiano
  como herramienta para funciones (solo la idea).

**Mundo 6 · Base y Dimensión (`lin-bases`, gimnasio 6)**
- **lin-21 Base y dimensión**: base = genera e independiente, base canónica, todas las bases tienen el mismo tamaño, dimensión de
  subespacios (de un plano, de las matrices simétricas, de los polinomios con una condición), completar o recortar un conjunto
  hasta una base.
- **lin-22 Espacios fila, columna y nulo**: los tres espacios de una matriz, bases desde la escalonada (las columnas pivote de
  **A**, no de la escalonada), rango y nulidad, teorema rango + nulidad = n, $\operatorname{Nul} A$ como soluciones del homogéneo.
- **lin-23 Coordenadas y cambio de base**: $[\mathbf{v}]_B$ (la rejilla de la base B), coordenadas en polinomios, matriz de
  cambio de base $P_{C\leftarrow B}$, su inversa, el mismo vector visto en dos rejillas.

**Mundo 7 · Transformaciones Lineales (`lineal`, gimnasio 7)**
- **lin-24 Transformaciones lineales**: $T(\mathbf{u} + \mathbf{v}) = T\mathbf{u} + T\mathbf{v}$ y $T(c\mathbf{v}) = cT\mathbf{v}$,
  rectas van a rectas y el origen se queda, ejemplos y no ejemplos (traslación, cuadrados), $T$ queda determinada por las imágenes
  de una base.
- **lin-25 Matriz estándar y geometría del plano**: columnas = $T(\mathbf{e}_1), T(\mathbf{e}_2)$, rotación, reflexión,
  proyección, escalamiento, cizalla, composición = producto (el orden importa), la rejilla deformada.
- **lin-26 Núcleo e imagen**: $\ker T$ y su base, imagen y su base, nulidad + rango = dimensión del dominio, inyectiva si el
  núcleo es solo el cero, sobreyectiva si la imagen es todo.
- **lin-27 Representación matricial**: matriz de $T$ respecto a bases $B$ y $C$, $[T\mathbf{v}]_C = [T]_{C\leftarrow B}[\mathbf{v}]_B$,
  ejemplos con polinomios (la derivada como matriz) y matrices, cambio de base $[T]_{B'} = P^{-1}[T]_B P$ (semejanza).
- **lin-28 Isomorfismos**: inyectiva y sobreyectiva, inversa de una transformación, espacios isomorfos si tienen la misma
  dimensión ($P_2 \cong \mathbb{R}^3$, $M_{2\times2} \cong \mathbb{R}^4$).

**Mundo 8 · Valores y Vectores Propios (`lin-propios`, gimnasio 8)**
- **lin-29 Valores y vectores propios**: $A\mathbf{v} = \lambda\mathbf{v}$ (vectores que no cambian de dirección), polinomio
  característico $\det(A - \lambda I)$, espacio propio $\operatorname{Nul}(A - \lambda I)$, triangulares, multiplicidad algebraica
  y geométrica, $\lambda = 0$ ⇔ no invertible, traza y determinante.
- **lin-30 Diagonalización**: $A = PDP^{-1}$, se puede si hay $n$ vectores propios independientes (valores distintos bastan),
  cuándo falla (multiplicidades), potencias $A^k = PD^kP^{-1}$.
- **lin-31 Sistemas dinámicos y estado estable**: $\mathbf{x}_{k+1} = A\mathbf{x}_k$, el valor propio dominante manda, cadenas de
  Markov y el vector de estado estable ($\lambda = 1$), poblaciones (Leslie), sistemas de ecuaciones diferenciales
  $\mathbf{x}' = A\mathbf{x}$ (solo la idea con $e^{\lambda t}$).

**Mundo 9 · Ortogonalidad (`lin-ortogonal`, gimnasio 9)**
- **lin-32 Complemento ortogonal y bases ortonormales**: $W^\perp$, $(\operatorname{Fil} A)^\perp = \operatorname{Nul} A$, conjuntos
  ortogonales son independientes, coordenadas en base ortogonal con productos punto, matrices ortogonales ($Q^TQ = I$, conservan
  longitudes).
- **lin-33 Proyección y Gram-Schmidt**: proyección sobre un subespacio, descomposición $\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}$,
  el punto más cercano, Gram-Schmidt paso a paso, factorización $QR$ (idea).
- **lin-34 Mínimos cuadrados**: el sistema sin solución, ecuaciones normales $A^TA\hat{\mathbf{x}} = A^T\mathbf{b}$, recta de
  ajuste a datos, el error como distancia, ajuste de una parábola.
- **lin-35 Espacios con producto interno**: axiomas, productos ponderados, $\langle f, g\rangle = \int_a^b fg$, norma y
  ortogonalidad de funciones y polinomios, Gram-Schmidt en polinomios.

**Mundo 10 · Diagonalización Ortogonal (`lin-espectral`, gimnasio 10)**
- **lin-36 Matrices simétricas y teorema espectral**: valores propios reales, vectores propios de valores distintos son
  ortogonales, $A = QDQ^T$, descomposición espectral $\sum \lambda_i\mathbf{q}_i\mathbf{q}_i^T$.
- **lin-37 Formas cuadráticas y cónicas**: $\mathbf{x}^TA\mathbf{x}$ y su matriz simétrica, cambio de variable a ejes principales
  (sin término cruzado), clasificación (definida positiva, negativa, indefinida) por los valores propios, cónicas rotadas
  (elipse, hipérbola) y su ecuación en los ejes principales, máximo y mínimo sobre el círculo unidad.
