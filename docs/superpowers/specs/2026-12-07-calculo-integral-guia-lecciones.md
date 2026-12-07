# Cálculo Integral: cómo se escribe una lección

Guía de trabajo para quien escribe una lección del curso `int` (spec `2026-12-07-curso-calculo-integral.md`). Léela entera antes de
empezar. Es la forma de trabajo del curso de Geometría Vectorial (`2026-11-27-geometria-vectorial-guia-lecciones.md`), adaptada al
cálculo. Público: estudiantes de ingeniería de segundo semestre. Todo en **español**.

## Qué se entrega (solo estos tres archivos; no se toca ningún otro)

| Archivo | Contenido |
|---|---|
| `js/games/int-escena-N.js` | los juegos nuevos de la lección `int-N` (IIFE; armazones `XG.figura`, `XG.rotula`, `XG.tiros`, `XG.marca` de `js/games/figura-kit.js`, dibujados con el kit `INTK` de `js/games/int-kit.js` y las piezas `XPK`) |
| `js/courses/integral-int-N.js` | la lección y sus preguntas de evaluación: `(() => { const { leccion, x, sol, err, opc, guion } = INT; leccion('int-N', guion(…), [ejercicios], [[nota, ejercicio], …]); })();` |
| `js/explora-int-N.js` | la explicación interactiva (`xpLec('int-N', …)`), dentro de un bloque `{ … }` |

Los tres ya existen y están registrados en `index.html` (hoy solo tienen un comentario: reemplázalo). **No** se editan
`index.html`, `js/guia.js`, `js/worlds.js`, `js/games/int-kit.js`, `js/courses/integral-base.js`, `js/courses/integral.js`,
`tests/`, `sw.js` ni `js/paquetes/`; **no** se corre `tools/empaquetar.js`; **no** se hace commit ni push. Si al kit `INTK` le
falta algo, escríbelo como ayudante local dentro de tu archivo. `INTK` sirve también en las explicaciones (las pruebas de Explora
ya cargan `js/games/int-kit.js`). Otros agentes escriben las otras lecciones al mismo tiempo en esta
carpeta (y otra sesión escribe el curso de Álgebra Lineal con archivos `lin-`/`lineal-`): si una prueba falla por un archivo que no
es tuyo, espera y vuelve a correrla; solo te importan los fallos que nombran tu lección o tus juegos.

El título de la lección es el de `INT_TEMARIO` en `js/courses/integral-base.js` (no cambia).

## Modelos que hay que leer primero

- La lección modelo completa de otro curso: `js/courses/vectorial-geo-1.js`, `js/games/gva-escena-1.js` y `js/explora-gva-1.js`.
- `js/games/figura-kit.js` (los armazones, con su contrato en la cabecera) y `js/games/int-kit.js` (`INTK`: `plano`, `ejes`,
  `curva`, `area`, `rects`, `suma`, `num`).
- La cabecera de `js/explora-escenas.js` (escenas `dibujo`, `fichas`, `rejilla`; piezas `XPK`: `t, l, r, c, p, pl, at, arc, sec,
  ang, ar, f, cota`) y `js/courses/preicfes-base.js` (ayudantes `x`, `sol`, `err`, `opc`, `guion`).
- Clases de dibujo (`css/explora.css`): rellenos `fa` (acento), `fg`, `ff`, `fo`, `fk`, `fn`, `fA`, `fF`; líneas `la`, `lg`, `lf`,
  `lo`, `lm`, `ls`, `lr`, con `gr` (gruesa) y `d` (punteada); textos `ta`, `tg`, `tf`, `to`, `tm`, `s` (pequeño). Nada de colores
  propios, lienzo ni p5.

## Material de los temas

Texto extraído (UTF-8; las tildes de las notas salen como «c´alculo») en
`C:\Users\USERAC~1\AppData\Local\Temp\claude\s\303516306344\scratchpad\int\`: `notas_Clase_*.txt` (las 28 clases del curso; es lo que
se enseña y en ese orden) y `elementos.txt` (un texto universitario completo, con ejercicios por capítulo: capítulo 1 integral
indefinida, 2 métodos, 3 integral definida, 4 aplicaciones, 5 series, 6 potencias). Del material se toman **los temas, las
definiciones, las advertencias del docente y los tipos de problema**. **No se copian sus ejercicios, ejemplos ni frases**: todo
enunciado, número y contexto es propio (otros números, contextos de ingeniería y de la vida: tanques, caudales, velocidades, costos
marginales, población, energía…). Nada en la app nombra los libros, autores, la universidad, «parcial», «taller», «quiz», «clase» ni
de dónde sale un problema (la prueba lo rechaza).

## Estándar de la lección (lo exige `tests/calculo-integral.test.js`)

1. **Escenas de respaldo**: `guion([título, texto], …)` con 4 o 5 ideas de la lección (intuición primero, fórmula después; TeX entre
   `$…$`).
2. **Siete u ocho ejercicios con escena** (`x(juego, enunciado, params, explicación, pista)`), y enseguida la **zona de examen** en
   este orden: `sol(…)`, `err(…)`, `opc(…)`. Total: 10 u 11.
   - **Ningún juego se repite en el curso**: cada ejercicio con escena usa un juego nuevo, programado en tu `int-escena-N.js`, con un
     nombre que no exista (`grep -rn "'nombre'" js/games` antes de registrarlo; minúsculas con guiones, descriptivo y propio de tu
     tema). En la evaluación sí puedes reutilizar tus juegos con datos nuevos.
   - Prefiere **arrastrar** (`XG.figura`, `XG.rotula`) sobre tocar: un objeto que reacciona en vivo (rectángulos que se
     multiplican al mover n, una franja que barre el área, la familia F + C que sube y baja, un punto c que se desliza hasta que el
     rectángulo de valor medio iguala el área, un velocímetro que llena un tanque) y la cuenta se escribe sola. Nada de escribir,
     nada de opción múltiple fuera de `opc`, nada de reloj ni reflejos.
   - El **último** de los de escena es **en movimiento**: un juego hecho con `XG.tiros` (se fija un valor y al soltar la escena lo
     lanza; tres tiros, un fallo perdonado). Ideas: soltar un proyectil con la velocidad inicial justa, llenar un tanque con el
     caudal integrado, lanzar un carrito que recorre el área acumulada.
   - Evalúan la **idea** (armar o mover algo hasta que cumpla una condición), con toda condición dicha en el enunciado. La escena no
     dice el resultado mientras se responde (`f = 0`); al comprobar (`f → 1`) lo revela. Cada error típico (los que avisan las notas:
     olvidar la constante, $\int fg \neq \int f \int g$, $\int x^{-1}$, signos del área neta, límites sin cambiar en la sustitución,
     integrar una función discontinua con el TFC, distancia frente a desplazamiento…) debe poder responderse y tener su aviso
     (`aviso`, `mira`, `trampas`).
   - En las figuras: pocas posiciones valen (≤ 25 % de las alcanzables, lo normal es una), la solución cae justo en la rejilla de la
     manija, es distinta del inicio, y `ok` compara con `===` o con tolerancia explícita. La manija queda dentro del lienzo (340 de
     ancho, x entre 8 y 332, y entre 4 y alto − 4) en todo su recorrido y `de(en(v))` devuelve el mismo valor. Alto entre 120 y 300.
   - Texto de la escena en Unicode plano (`∫`, `Σ`, `Δx`, `x²`, `√`, `−`, `·`, `≈`, `→`, subíndices `x₁`); decimales con punto
     (`INTK.num`). En el enunciado, la pista y la explicación, TeX entre `$…$` con barra doble en las cadenas JS
     (`\\int_0^2`, `\\sum_{i=1}^{n}`, `\\tfrac{1}{2}`, `\\operatorname{sen}` para el seno, `\\Delta x`).
   - Pista (> 40 letras) que orienta sin dar la respuesta; explicación (> 40 letras) con la cuenta o la razón.
3. **Explicación Explora** `xpLec('int-N', [[capítulo, xpMira(…), xpHaz(…)], …, ['Ahora sí, un problema', xpHaz(…)]], idea)`: 3 o 4
   capítulos que **abren con `xpMira('dibujo', …)`** (5 o 6 momentos; cada momento ≤ 115 caracteres y unas 22 palabras, que se alcance a leer; lenguaje llano, intuición antes que la
   fórmula; el dibujo tiene figura —curva, área, rectángulos— y cambia entre momentos; rótulos del dibujo cortos, ≤ 40 letras) y
   siguen con al menos un `xpHaz` («Tu turno»), y al final el capítulo `'Ahora sí, un problema'` con un `xpHaz` de contexto (4 o 5
   capítulos en total). Los ejemplos de la explicación **no** son los de los ejercicios. Lo que un ejercicio evalúa tiene que estar
   explicado. Corre también `node --test tests/explora-estructura.test.js tests/explora-escenas.test.js`.
4. **Preguntas de evaluación** (último argumento de `leccion`): exactamente **3**: `[nota de repaso (> 15 letras), ejercicio]`; una
   es `opc(…)` y las otras dos son juegos con escena **distintos entre sí**, con **datos distintos** a los de la lección (pueden ser
   juegos de tu lección con otros datos). No valen `sol` ni `err`. En la zona de examen y la evaluación, las claves A–D repartidas
   (en tus dos `opc`, que no sean la misma letra; usa la letra que te asigne el encargo).

## Cómo comprobar

```
node --check js/games/int-escena-N.js && node --check js/courses/integral-int-N.js && node --check js/explora-int-N.js
node --test tests/calculo-integral.test.js
node --test tests/explora-estructura.test.js tests/explora-escenas.test.js tests/tex-lienzo.test.js
```

`tests/calculo-integral.test.js` revisa tu lección (ejercicios, escenas, explicación y preguntas de evaluación) apenas existe, aunque
su mundo aún no esté completo. Solo deben quedar fallos que no nombren tu lección: «viene con la app» (se arregla al
empaquetar), «sin guía» (se arregla al correr `tools/guia-int.js`, lo hace quien integra), y los que causan las otras lecciones a
medias (la evaluación del mundo y «mundos terminados» exigen el mundo entero; las claves A–D se reparten al final). Además, **revisa
la matemática a mano y con un guion**: escribe en tu carpeta temporal un `.js` que cargue los juegos como lo hace la prueba
(`require('<repo>/tests/load')`, `loadScripts`) y compruebe, para cada ejercicio tuyo, que la solución es la que dice la explicación
(integrales y sumas exactas, primitivas que derivadas dan el integrando, límites de sumas, valores medios, etc.).

## Al terminar

Responde con: lista de juegos nuevos (nombre, armazón y qué hace, una línea), resultado de las pruebas, y cualquier cosa que no
pudiste cumplir o que la prueba pide y te parece equivocada (no cambies la prueba: dilo).

## Contenido de cada lección (mundos 1 y 2)

- **int-1 Notación sigma y sumas** (notas 1–3; texto cap. 3, sigma): qué dice $\sum_{i=m}^{n} a_i$ (índice, límites, término
  general), escribir una suma en sigma y desplegarla, propiedades ($\sum c = nc$, sacar constantes, separar sumas), fórmulas
  $\sum i$, $\sum i^2$, $\sum i^3$ (con la intuición de Gauss y del escalón), sumas telescópicas, el límite de una suma cuando $n \to
  \infty$ como preparación para el área.
- **int-2 El área con rectángulos** (notas 1–3): el problema del área, partir $[a, b]$ en $n$ franjas de ancho $\Delta x =
  \tfrac{b-a}{n}$, $x_i = a + i\Delta x$, rectángulos con extremo izquierdo, derecho o punto medio ($L_n$, $R_n$, $M_n$), si $f$
  crece $L_n \le A \le R_n$ (al revés si decrece), más franjas = mejor, el área como límite; el problema de la distancia con una
  tabla de velocidades.
- **int-3 La integral definida** (notas 1–3; texto cap. 3, Riemann): $\int_a^b f(x)\,dx = \lim \sum f(x_i^*)\Delta x$, integrando,
  límites, variable muda; **área neta** (lo de abajo del eje resta); calcular integrales con geometría (triángulos, trapecios,
  semicírculos); reconocer un límite de sumas como integral; calcular una por definición con las fórmulas de sigma.
- **int-4 Propiedades y valor medio** (notas 1–3; texto cap. 3, propiedades y valor medio): linealidad, $\int_a^a = 0$, invertir
  límites cambia el signo, partir el intervalo, comparación, cotas $m(b-a) \le \int_a^b f \le M(b-a)$; el valor promedio
  $\tfrac{1}{b-a}\int_a^b f$ como la altura que nivela el área («nivelar montañas») y el teorema del valor medio para integrales
  (hallar $c$).
- **int-5 Antiderivadas** (notas 4; texto cap. 1 y tabla del cap. 2): $F' = f$, la familia $F + C$ (copias desplazadas
  verticalmente, misma pendiente en cada $x$), integral indefinida como familia y definida como número, la tabla básica (potencias
  con $r \neq -1$, $\tfrac{1}{x} \to \ln|x|$, $e^x$, $a^x$, seno, coseno, $\sec^2$, $\tfrac{1}{1+x^2}$, $\tfrac{1}{\sqrt{1-x^2}}$),
  linealidad, comprobar derivando, simplificar antes de integrar; errores: olvidar $+C$, $\int fg \neq \int f \cdot \int g$.
- **int-6 Condiciones iniciales y movimiento** (notas 4; texto cap. 1, aplicaciones): ecuación $\tfrac{dy}{dx} = f(x)$, solución
  general y particular, la curva de la familia que pasa por un punto, $f''$ dada con dos condiciones, movimiento rectilíneo
  $a \to v \to s$ con caída libre ($g = 9.8$ o $10$): altura máxima, tiempo de caída (descartar la raíz negativa).
- **int-7 La función área** (notas 5–6, TFC parte 1; texto cap. 3): $g(x) = \int_a^x f(t)\,dt$ acumula; crece donde $f > 0$, tiene
  máximo donde $f$ pasa de positiva a negativa, es cóncava hacia arriba donde $f$ crece; $g'(x) = f(x)$; con regla de la cadena
  $\tfrac{d}{dx}\int_a^{u(x)} f = f(u(x))\,u'(x)$ y con dos límites variables; leer $g$ desde la gráfica de $f$.
- **int-8 Evaluar con primitivas y cambio neto** (notas 5–6, TFC parte 2): $\int_a^b f = F(b) - F(a)$, la notación
  $F(x)\big|_a^b$, revisar que $f$ sea continua antes de aplicarlo (el error de $\int_0^\pi \sec^2 x\,dx$), integrales con valor
  absoluto partiendo el intervalo; teorema del cambio neto $\int_a^b Q' = Q(b) - Q(a)$ (agua en un tanque, población, costo
  marginal, masa de una varilla); desplazamiento $\int v$ frente a distancia $\int |v|$.
- **int-9 Sustitución y simetría** (notas 5–6; texto cap. 1, sustitución): la regla de la cadena al revés, $u = g(x)$, $du =
  g'(x)\,dx$, el método en tres pasos, el ajuste de constantes, $\int f(ax + b)\,dx$; en definidas, cambiar los límites o volver a
  $x$; funciones pares ($\int_{-a}^{a} f = 2\int_0^a f$) e impares ($= 0$).

## Contenido de cada lección (mundos 3 a 10)

Cada tema sale de las notas de clase indicadas (y del capítulo del texto que lo amplía). Las ideas de juego son sugerencias: lo que
importa es que el estudiante **mueva el objeto matemático** (el área, la curva, el sólido, el término de la serie) y que la escena
responda en vivo.

### Mundo 3 · Técnicas de Integración (`int-tecnicas`; notas 7, 8 y 9; texto cap. 2)
- **int-10 Integración por partes**: $\int u\,dv = uv - \int v\,du$ desde la regla del producto (área de un rectángulo partida en dos
  regiones, $uv$ = área bajo $v(u)$ + área a la izquierda); elegir $u$ (LIATE como guía, no dogma); aplicarla dos veces ($x^2e^x$), el
  caso cíclico ($e^x\operatorname{sen} x$), $\int \ln x$ y $\int \arctan x$ con $dv = dx$, partes con límites. Errores: elegir $u$ que
  complica, olvidar el signo menos, olvidar evaluar $uv$ en los límites.
- **int-11 Potencias trigonométricas**: $\int \operatorname{sen}^m x\cos^n x$ (potencia impar: se guarda un factor y se usa
  $\operatorname{sen}^2 + \cos^2 = 1$; ambas pares: ángulo medio), $\int \tan^m\sec^n$, productos $\operatorname{sen} mx\cos nx$
  con identidades producto-suma; ortogonalidad ($\int_0^{2\pi}$ de un producto distinto da 0). Errores: usar ángulo medio con potencia
  impar, olvidar el factor $\tfrac12$.
- **int-12 Sustitución trigonométrica**: $\sqrt{a^2 - x^2}$ ($x = a\operatorname{sen}\theta$), $\sqrt{a^2 + x^2}$ ($x = a\tan\theta$),
  $\sqrt{x^2 - a^2}$ ($x = a\sec\theta$), con el triángulo de referencia para volver a $x$; completar cuadrados; área del círculo y
  de la elipse. Errores: no volver a $x$ con el triángulo, cambiar mal los límites.
- **int-13 Fracciones parciales**: dividir primero si el grado del numerador no es menor; factores lineales distintos, repetidos y
  cuadráticos irreducibles; método de tapar (Heaviside); $\int \tfrac{dx}{x^2 - a^2}$. Errores: olvidar dividir, una sola fracción
  para un factor repetido, numerador constante sobre un cuadrático.
- **int-14 Trapecio y Simpson** (texto): reglas del punto medio, trapecio y Simpson (n par), por qué el trapecio sobreestima en una
  curva cóncava hacia arriba, cotas del error ($\tfrac{K(b-a)^3}{12n^2}$, $\tfrac{K(b-a)^5}{180n^4}$), elegir $n$ para una precisión;
  datos de tabla (caudal, velocidad). Errores: Simpson con $n$ impar, pesos 1 4 2 4 … 4 1 mal puestos, $\Delta x/3$ frente a $\Delta x/2$.

### Mundo 4 · Integrales Impropias (`int-impropias`; notas 10; texto cap. 3)
- **int-15 Intervalos infinitos**: $\int_a^\infty f = \lim_{t\to\infty}\int_a^t f$ (el área que se alarga y se estabiliza o no);
  converge / diverge; $\int_1^\infty \tfrac{dx}{x^p}$ converge si y solo si $p > 1$; $\int_{-\infty}^{\infty}$ partida en dos (las dos
  deben converger); exponenciales; aplicaciones (energía para escapar, probabilidad). Errores: tomar $\lim_{t\to\infty}\int_{-t}^{t}$,
  creer que si $f \to 0$ el área es finita.
- **int-16 Discontinuidades y comparación**: integrando no acotado en un extremo o dentro ($\int_0^1 \tfrac{dx}{x^p}$ converge si y solo
  si $p < 1$), la trampa de $\int_{-1}^{1}\tfrac{dx}{x^2}$, prueba de comparación (más grande que una divergente diverge; más chica
  que una convergente converge; nada se concluye en los otros casos). Errores: aplicar el TFC a través de la asíntota, comparar en el
  sentido equivocado.

### Mundo 5 · Áreas y Sólidos (`int-volumen`; notas 11, 12-13 y 14-15; texto cap. 4)
- **int-17 Área entre curvas**: $\int_a^b (\text{arriba} - \text{abajo})$, hallar los cortes, curvas que se cruzan (partir), integrar
  respecto de $y$ (derecha menos izquierda) cuando conviene. Errores: restar al revés, no partir donde se cruzan, límites mal.
- **int-18 Secciones transversales y discos**: volumen = $\int A(x)\,dx$ (rebanadas), sólidos de sección conocida (cuadrados,
  triángulos sobre una base), discos $\pi\int R^2$ girando sobre el eje x o y. Errores: $\pi\int R$ en vez de $R^2$, radio medido
  desde el eje equivocado.
- **int-19 Arandelas**: $\pi\int (R^2 - r^2)$, ejes $y = k$ o $x = h$ (radios medidos desde el eje), región entre dos curvas.
  Errores: $\pi\int (R - r)^2$, radios sin restar la posición del eje.
- **int-20 Cascarones cilíndricos**: $2\pi\int (\text{radio})(\text{altura})\,dx$, cuándo conviene frente a arandelas, eje desplazado,
  comparar los dos métodos con el mismo sólido. Errores: radio = $x$ con el eje desplazado, olvidar el $2\pi$.

### Mundo 6 · Paramétricas y Polares (`int-curvas`; notas 14-15 y 16-17; texto cap. 4)
- **int-21 Curvas paramétricas**: $(x(t), y(t))$ como un móvil con reloj (sentido y rapidez), eliminar el parámetro, la misma curva
  con dos parametrizaciones, cicloide, tangente $\tfrac{dy}{dx} = \tfrac{y'(t)}{x'(t)}$ (horizontal y vertical), área $\int y\,x'(t)\,dt$.
  Errores: confundir la curva con su parametrización, $\tfrac{x'}{y'}$.
- **int-22 Longitud de arco y superficie**: $L = \int\sqrt{1 + (y')^2}$ (polígonos inscritos cada vez más finos) y en paramétricas
  $\int\sqrt{x'^2 + y'^2}$; área de una superficie de revolución $2\pi\int y\,ds$. Errores: olvidar la raíz o el 1.
- **int-23 Coordenadas polares**: $(r, \theta)$, conversión, el mismo punto con varias coordenadas (y $r$ negativo), curvas
  ($r = a$, rectas, cardioides, rosas de $n$ o $2n$ pétalos, caracoles), simetrías, tangentes. Errores: tomar $\theta$ con
  $\arctan(y/x)$ en el cuadrante equivocado, contar mal los pétalos.
- **int-24 Área y longitud en polares**: $A = \tfrac12\int r^2\,d\theta$ (sectores, no rectángulos), un pétalo, la región entre dos
  curvas polares y sus cortes, longitud $\int\sqrt{r^2 + (r')^2}\,d\theta$. Errores: olvidar el $\tfrac12$, recorrer la curva dos veces.

### Mundo 7 · Trabajo, Presión y Masa (`int-fisica`; notas 18 y 19; texto cap. 4)
- **int-25 Trabajo y resortes**: $W = F\cdot d$ con fuerza constante y $W = \int F(x)\,dx$ con fuerza variable; ley de Hooke
  ($F = kx$, hallar $k$ con un dato), cables y cadenas que se enrollan (el peso que queda colgando). Errores: medir el estiramiento
  desde la longitud total, no desde la natural.
- **int-26 Bombear líquidos**: rebanar el líquido en capas, cada capa sube su distancia: $W = \int \rho g\,A(y)\,(\text{distancia})\,dy$;
  tanques cilíndricos, cónicos y esféricos, bombear por encima del borde, llenado parcial. Errores: distancia medida desde el fondo,
  integrar sobre el tanque entero cuando está a medias.
- **int-27 Presión de líquidos** (texto): $P = \rho g h$, fuerza sobre una placa vertical $\int \rho g\,h(y)\,w(y)\,dy$ (franjas
  horizontales a la misma profundidad), compuertas y represas. Errores: usar la profundidad del borde, franjas verticales.
- **int-28 Centro de masa y Pappus**: momentos, balancín (masas en una recta), centro de masa de una lámina homogénea
  ($\bar x = \tfrac{1}{A}\int x\,f$, $\bar y = \tfrac{1}{A}\int\tfrac12 f^2$), simetría, teorema de Pappus (volumen = área × distancia que
  recorre el centroide). Errores: olvidar dividir por el área, $\bar y$ con $f$ en vez de $\tfrac12 f^2$.

### Mundo 8 · Sucesiones (`int-sucesiones`; notas 20; texto cap. 5)
- **int-29 Sucesiones y su límite**: sucesión como lista y como función de $n$ (puntos, no curva), límite (la banda de ancho $\varepsilon$
  que a partir de cierto $N$ ya no se abandona), reglas de límites, usar $f(x)$ y L'Hôpital, $r^n$, compresión, $\tfrac{n!}{n^n}$, oscilar
  ($(-1)^n$). Errores: L'Hôpital sobre la sucesión sin pasar a $x$, creer que oscilar acotado converge.
- **int-30 Monotonía y recurrencias**: creciente/decreciente (diferencia o cociente), acotada, teorema de la sucesión monótona y acotada,
  sucesiones recursivas (telaraña), hallar el límite resolviendo $L = g(L)$ solo después de saber que converge. Errores: suponer que
  converge, confundir acotada con convergente.

### Mundo 9 · Series y Convergencia (`int-series`; notas 21 y 22-25; texto cap. 5)
- **int-31 Series geométricas y telescópicas**: serie = sucesión de sumas parciales (una pila que crece o se estabiliza), geométrica
  $\tfrac{a}{1 - r}$ si $|r| < 1$, decimales periódicos, telescópicas por fracciones parciales, la armónica diverge. Errores: $a$ mal
  identificado, usar $\tfrac{a}{1-r}$ con $|r| \ge 1$, confundir $\lim a_n$ con la suma.
- **int-32 Divergencia y prueba de la integral**: si $a_n \not\to 0$ diverge (y el recíproco falla); prueba de la integral (rectángulos
  bajo y sobre la curva), series $p$, estimación del residuo con integrales. Errores: concluir convergencia porque $a_n \to 0$, olvidar
  que $f$ debe ser positiva y decreciente.
- **int-33 Pruebas de comparación**: comparación directa y en el límite con una $p$-serie o geométrica, elegir la serie de comparación
  con los términos dominantes. Errores: comparación en el sentido inútil, límite 0 o ∞ mal interpretado.
- **int-34 Series alternantes**: prueba de Leibniz (términos que bajan a 0), estimación del error (menor que el primer término omitido),
  convergencia absoluta y condicional, reordenar. Errores: no comprobar que bajan, confundir condicional con absoluta.
- **int-35 Razón y raíz**: $\lim\left|\tfrac{a_{n+1}}{a_n}\right|$ y $\lim\sqrt[n]{|a_n|}$ (< 1 converge, > 1 diverge, = 1 nada), cuándo
  usar cada una (factoriales, potencias $n$-ésimas), estrategia para escoger la prueba. Errores: concluir con límite 1, simplificar mal
  $\tfrac{(n+1)!}{n!}$.

### Mundo 10 · Series de Taylor (`int-taylor`; notas 26-27 y 28; texto cap. 6)
- **int-36 Radio e intervalo de convergencia**: $\sum c_n(x - a)^n$ como un polinomio infinito, radio por la prueba de la razón,
  intervalo (revisar cada extremo aparte), casos $R = 0$ y $R = \infty$. Errores: no revisar los extremos, olvidar el centro $a$.
- **int-37 Funciones como series**: $\tfrac{1}{1 - x} = \sum x^n$, sustituir, multiplicar, derivar e integrar término a término (el
  radio no cambia) para $\ln(1 + x)$ y $\arctan x$. Errores: cambiar el radio, olvidar la constante al integrar.
- **int-38 Taylor y Maclaurin**: $c_n = \tfrac{f^{(n)}(a)}{n!}$, series de $e^x$, $\operatorname{sen} x$, $\cos x$, $(1 + x)^k$ (binomial),
  combinar series conocidas, calcular límites e integrales ($\int e^{-x^2}$). Errores: olvidar el $n!$, centro equivocado.
- **int-39 Aproximar con polinomios**: polinomio de Taylor $T_n$ (curvas que se pegan cada vez más a $f$ cerca de $a$), desigualdad de
  Taylor $|R_n| \le \tfrac{M|x - a|^{n+1}}{(n+1)!}$, cuántos términos para una precisión, estimación alternante, aplicaciones (péndulo,
  relatividad). Errores: $M$ de la derivada equivocada, potencia $n$ en vez de $n + 1$.
