# Revisión pedagógica · Preicfes Saber 11 · Matemáticas

Supuesto: estudiantes de nivel muy bajo, a quienes les cuesta operar fracciones, decimales y porcentajes, leer una tabla y despejar.
Base de la revisión: `matematicas.json`; `js/courses/preicfes-ma-*.js` (los 13 mundos); `js/explora-icf-ma*.js` y `*-pasos.js`; `js/games/figura-kit.js`, `graficas-escena.js` y `lineal-escena.js`; `preicfes-temario.js` y `preicfes-base.js`. Leí a fondo datos-1 a datos-3, proporcion-2, numeros-1, numeros-2, dispersion-1 y dispersion-2, forma-4 y curvas-2. Las demás lecciones las revisé por los capítulos, los juegos y los enunciados. Los gimnasios y los simulacros solo los conté, no los leí.

Cifras del componente: 13 mundos, 39 lecciones y unos 308 ejercicios con escena, más la zona de examen.
- **99 ejercicios (32 %)** son tablas de «pon cada valor»: rótulos, metas y fichas. En ellos se escoge el resultado de una lista.
- **31 ejercicios** son de «toca todos los verdaderos» (`casos`).
- **52 juegos** se arman con `XG.ascensor('sube-…')` en todo el repositorio. En Matemáticas del Preicfes, unas 28 de las 39 lecciones terminan en un «sube-…»: tres preguntas de cálculo sueltas que se responden subiendo un ascensor hasta el número.

---

## 1. Diagnóstico por mundo (en el orden actual)

**icf-ma-datos (Datos y Gráficas).**
- *Supone:* datos-1 enseña el porcentaje en un solo `xpMira` de 5 cuadros. Enseguida pide cambio porcentual (`mayor-tramo`, `ida-vuelta-porciento`), una baja del 40 % (`barra-baja`) y pasar de grados a porcentaje en la torta (`sector-cantidad`: 54° de 360°). Todo eso supone la proporción, que llega en el mundo siguiente.
- *Salto:* el examen de datos-1 ya pide la base del cambio (45 frente a 36).
- *Contenido:* datos-2 repite `dato-exagerado` y `dato-para-promedio`, que vuelven a salir en argumenta-2 y argumenta-3.
- *Lo mejor:* la analogía de la sopa para población y muestra (datos-3) y `nivela-linea`, el promedio como nivel parejo. Es lo más sólido del componente.

**icf-ma-proporcion (Proporciones y Porcentajes).**
- *Supone:* operar con decimales. Pide `×1.35`, `×0.70`, `60 ÷ 0.75` y `66 ÷ 1.1` (proporcion-2, `tiro-precio`, `vuelta-atras`), y ninguna lección enseña a multiplicar ni a dividir entre un decimal.
- *Salto:* en proporcion-4, la de dos unidades (`segunda-llave`, `juntos-llenan`: «juntos llenan» es trabajo conjunto) es muy alta para un primer contacto.
- *Lo mejor:* `piezas-diez` (armar el 23 % con piezas del 10 % y del 1 %) y `total-barra`. Evalúan la idea y sirven a alumnos flojos.

**icf-ma-azar (Conteo y Probabilidad).**
- *Supone:* multiplicar con soltura y entender fracciones como probabilidad. El 0 a 1 se da en decimales antes de que exista una lección de fracciones.
- *Salto:* azar-2 (combinaciones y «filas con condiciones») es el salto más grande de la primera mitad.
- *Contenido:* el enunciado de `grupo-gafas` dice «la raya son las gafas», que es ambiguo. `misma-proporcion` se repite de datos-3.
- *Lo mejor:* `arbol-ramas`, `divide-ordenes` (dividir entre los órdenes repetidos) y `devuelve-o-no`.

**icf-ma-medida (Áreas y Volúmenes).**
- *Supone:* potencias (πr², cubos) y pasar de m² a cm², que pide ×10 000 sin que se haya enseñado qué es una potencia (eso llega en forma-2 y curvas-2).
- *Diseño:* los nombres `vertice-lejos` y `caja-torcida` no dicen qué idea evalúan.
- *Lo mejor:* «Desde cero: palitos y cuadritos» para perímetro frente a área, y la base promedio del trapecio (`trapecio-gemelo`).

**icf-ma-lineal (Funciones Lineales).**
- *Supone:* el plano cartesiano (se enseña en un solo «Desde cero») y despejar. lineal-2 (`pasos-despeje`, «Devolverse») va antes de ecuaciones-1, que es donde se enseña la letra y el despeje.
- *Contenido:* hay juegos repetidos dentro del mismo mundo. `tabla-lineal` sale tres veces (con ecuaciones-2), `lee-pendiente` dos y `sube-tarifa` cuatro (con ecuaciones-2 y ecuaciones-4).
- *Lo mejor:* `zona-conviene` y `cruce-planes`, que comparan planes con la gráfica.

**icf-ma-forma (Triángulos y Semejanza).**
- *Salto:* forma-4 `recta-notables` (30°-60°-90° con 6√3) y los radicales exactos quedan por encima de lo que pregunta el examen para este nivel.
- *Contenido:* `escala-plano` se repite de proporcion-1.
- *Lo mejor:* `sombra-poste` y `tales-corte` (semejanza con contexto real), y `tercer-lado` / `cierran-o-no` (desigualdad triangular manipulando la figura).

**icf-ma-ecuaciones (Ecuaciones en Contexto).**
- *Orden:* ecuaciones-1 (plantear) debería ir antes de lineal-2. Hoy su «conecta» apunta a lineal-2, de modo que el desde cero llega tarde.
- *Salto:* ecuaciones-2 «reemplazar con negativos» supone los enteros, y ninguna lección los enseña.
- *Lo mejor:* la balanza (`sigue-equilibrada`) y `todos-iguales` (el método de suponer que todos son iguales), que es ideal para nivel bajo.

**icf-ma-argumenta (Validar Procedimientos).**
- *Diseño:* es lo más abstracto (si… entonces, negar, `voltea-niega`) y lo que más texto tiene. Su explicación usa 9 «Tu turno» de tipo «toca la opción», 6 de ellos fuera del examen: en la práctica es opción múltiple.
- *Contenido:* repite `dato-exagerado`, `dato-para-promedio` y `punto-comun`.
- *Lo mejor:* los contraejemplos con números concretos (`tumba-todos`, `siempre-par`). Esa es la vía para este público.

**icf-ma-finanzas (Dinero y Créditos).**
- *Supone:* potencias, porque el compuesto multiplica por 1.02 muchas veces, y decimales (factor del IVA, ÷1.19).
- *Tamaño:* son solo 2 lecciones, cuando es de lo que más pregunta el examen y lo más útil para este estudiante.
- *Lo mejor:* `simple-o-compuesto` y `tabla-ahorro`, que muestran la diferencia año a año.

**icf-ma-curvas (Funciones que Curvan).**
- *Salto:* el logaritmo (curvas-2, `log-es`) y el seno (curvas-3) llegan con poco andamio. Para nivel bajo basta reconocer «crece multiplicando» y «se repite».
- *Lo mejor:* `crece-como` (lineal frente a exponencial: restar o dividir) y `altura-rueda`.

**icf-ma-espacio (Movimientos y Vistas).**
- *Contenido:* espacio-3, con coordenadas polares y en 3D, queda fuera de lo que este público necesita. Conviene dejarla opcional.
- *Diseño:* el enunciado de `que-movimiento` tiene 166 letras, con reglas dentro del enunciado.
- *Lo mejor:* espacio-2 (vistas y moldes del cubo: `cierra-cubo`, `opuestas-molde`, `dado-escondidas`), que es visual y no pide cuentas.

**icf-ma-dispersion (Dispersión y Comparación).**
- *Diseño:* `varianza-pasos`, `sube-varianza` y `sol` piden calcular varianzas a mano. El examen pregunta la dispersión de forma conceptual.
- *Lo mejor:* `mas-disperso` y `suma-igual` (sumar 5 corre el promedio y no cambia la desviación), que evalúan la idea. `elige-regular` es en realidad una clasificación A/B (`fichas: ['A','B','A','B'…]`).

**icf-ma-numeros (Números y Sucesiones).**
- *Orden:* es el error más grave. «Qué es una fracción» vive en el último mundo (numeros-1), y en el mismo «Desde cero» salta a notación científica con exponentes negativos (`10^{-4-(-5)}`).
- *Orden:* numeros-2 (conjuntos) llega después de azar-4, cuando debería apoyar el «o suma / lo que se cuenta dos veces» de azar-1.
- *Contenido:* numeros-3 (límites) aporta poco a este público.
- *Lo mejor:* `entre-los-dos` (comparar 0.6, 5/8 y 70 %) y `llena-zonas` (llenar el diagrama de Venn desde el centro).

---

## 2. Problemas transversales (8)

1. **Falta una base aritmética, y lo que hay llega al final.** No hay lecciones de enteros, de operar con decimales, de jerarquía de operaciones ni de reemplazar en una fórmula. Las fracciones están en numeros-1, la última del mapa. Desde datos-1 se usan porcentajes de cambio, grados de una torta y factores como 1.35 o 0.75.
2. **El juego en movimiento casi siempre es el mismo ascensor.** Unas 28 de las 39 lecciones terminan en `XG.ascensor('sube-…')`: tres preguntas de cálculo sin escena propia. Ejemplos: `sube-grafica` en datos-1 y `sube-tarifa` en cuatro lecciones (lineal-1, lineal-3, ecuaciones-2 y ecuaciones-4). Evalúa la cuenta, no la idea, y aburre.
3. **Se elige de una lista en lugar de manipular.** El 32 % de los ejercicios son tablas de «pon cada valor» con fichas, y otro 10 % son de «toca los verdaderos». Algunas son clasificación de cartas disfrazada: `crece-como` (lineal/exponencial), `elige-regular` (A/B) y `a-que-conjunto`. Es justo lo que el usuario llamó «aburrido».
4. **Hay opción múltiple en la explicación.** Unos 17 «Tu turno» de Explora fuera del capítulo de examen usan `xpHaz('hoja', {modo:'toca'})` con letras A–C. Ejemplos: datos-3 «Desde cero: población y muestra», 5 en `explora-icf-ma-8-pasos.js` y 5 en `-12-pasos.js`.
5. **Juegos repetidos entre lecciones**, contra el estándar de ningún juego repetido:
   - `tabla-lineal` ×3
   - `sube-tarifa` ×4
   - `punto-comun` ×3
   - `lee-pendiente`, `escala-plano`, `misma-proporcion`, `dato-exagerado`, `dato-para-promedio`, `zona-conviene`, `llega-presupuesto` y `sube-ecuacion`, ×2 cada uno
6. **El «Desde cero» es muy corto para el salto que sigue.** Son 1 `xpMira` + 1 `xpHaz`, y luego viene «Más difícil» en la misma lección. Ejemplos: el porcentaje en datos-1, la fracción en numeros-1 y la potencia en curvas-2. Para nivel bajo hace falta práctica intermedia antes de «Más difícil».
7. **Los mismos «desde cero» se repiten en varios mundos y no se recogen en ninguno.**
   - El plano cartesiano se enseña tres veces: lineal-1, curvas-1 y espacio-1.
   - La potencia y la raíz, dos veces: forma-2 y curvas-2.
   - La letra y el despeje, dos veces: lineal-2 y ecuaciones-1.

   Cada vez se explica en 5 cuadros, nunca a fondo.
8. **Las lecciones son largas para este público.** Cada una tiene de 14 a 16 pasos de Explora y de 9 a 11 ejercicios, con el examen, «Más difícil» y un problema final en la misma sesión. Hay contenidos por encima del nivel, y en dispersion-1 se calculan varianzas a mano:
   - 30-60-90 con √3 (forma-4)
   - polares y 3D (espacio-3)
   - límites (numeros-3)
   - logaritmos (curvas-2)

---

## 3. Ruta de prerrequisitos propuesta

### Mundos nuevos de base (2)

**`icf-ma-base` · «Operar sin miedo»** (va primero y se recomienda abrirlo de entrada)
1. `icf-ma-base-1` **Enteros y la recta.** Ubicar, ordenar, sumar y restar con signo (deudas, temperatura) y multiplicar signos. Hace falta para ecuaciones-2, dispersion-1 y espacio-1.
2. `icf-ma-base-2` **Fracciones con barras.** Partir, equivalentes, simplificar, comparar, sumar con denominador común y «fracción de una cantidad». Reutiliza `fraccion-recta` y la barra de `explora-icf-ma-12-pasos.js`. Aquí se lleva el «Desde cero: qué es una fracción» de numeros-1.
3. `icf-ma-base-3` **Decimales y el porcentaje como factor.** Correr la coma, ×0.1 y ×0.01, multiplicar por 1.35 como «el total más el 35 %», dividir entre 0.75 y redondear. Con la escena `cien` (cuadrícula de 100) del mundo datos.
4. `icf-ma-base-4` **Orden de operaciones y reemplazar en una fórmula.** «Máquina» de entrada y salida, paréntesis y el despeje como deshacer en orden inverso. Hace falta para lineal-2, medida y curvas-4.

*Por qué:* el examen de Matemáticas casi nunca pregunta estas cosas directamente, pero las necesita en cada pregunta. Sin ellas, cada «Desde cero» tiene que improvisarlas en 5 cuadros.

**`icf-ma-potencias` · «Potencias, raíces y el plano»** (antes de Áreas)
1. `icf-ma-potencias-1` **Cuadrado, cubo y raíz.** Con áreas de cuadrados y volúmenes de cubos (la escena de `cuadrado-catetos`).
2. `icf-ma-potencias-2` = **`icf-ma-numeros-1` movida aquí.** Notación científica y las fracciones ya repasadas.
3. `icf-ma-potencias-3` **El plano cartesiano.** Ubicar y leer puntos e interpretar un punto en contexto. Recoge los tres «Desde cero» repetidos.

*Por qué:* medida, forma-2, finanzas-1 y curvas usan potencias y el plano sin haberlos enseñado.

### Orden propuesto (los ids de las lecciones no cambian)

| # | Mundo | Cambio |
|---|---|---|
| 1 | **icf-ma-base** | nuevo |
| 2 | icf-ma-proporcion | antes que datos: el porcentaje y la razón primero |
| 3 | icf-ma-datos | ya puede usar el cambio porcentual y la torta |
| 4 | icf-ma-azar | con **icf-ma-numeros-2 (Conjuntos)** movida al inicio, antes de azar-1 |
| 5 | **icf-ma-potencias** | nuevo; recibe **icf-ma-numeros-1** |
| 6 | icf-ma-medida | |
| 7 | icf-ma-forma | forma-4 sin 30-60-90 exactos, o con ellos como «Más difícil» opcional |
| 8 | icf-ma-ecuaciones | solo 1, 2 y 4; **ecuaciones-3 (Sistemas) pasa al final de lineal** |
| 9 | icf-ma-lineal | 1, 2, 3 + ecuaciones-3 |
| 10 | icf-ma-finanzas | ya hay potencias |
| 11 | icf-ma-argumenta | después de sistemas: argumenta-3 lo usa |
| 12 | icf-ma-dispersion | |
| 13 | icf-ma-curvas | con **icf-ma-numeros-3** después de curvas-2 |
| 14 | icf-ma-espacio | espacio-3 opcional |

El mundo `icf-ma-numeros` desaparece: sus tres lecciones se reparten como indica la tabla. Revisar en `tests/preicfes.test.js` y en `tests/preicfes-pasos.test.js` si exigen que cada lección esté en el mundo de su prefijo o que el «conecta» apunte a una lección anterior.

### Textos «conecta» que habría que reescribir con este orden

- `explora-icf-ma-2-pasos.js:30`, proporcion-1 (conecta datos-3): «En la lección de muestras viste…». Datos va ahora después; que conecte con base-3.
- `explora-icf-ma-pasos.js`, datos-1 (conecta null): pasar a conecta proporcion-2 y recortar «Desde cero: qué es un porcentaje».
- `explora-icf-ma-12-pasos.js` (alrededor de la línea 224), numeros-2 (conecta azar-4): «En «Tablas y eventos dependientes» contaste casos…». Ahora va antes de azar; que conecte con datos-1 (tabla de doble entrada).
- `explora-icf-ma-3-pasos.js:10/14`, azar-1: puede seguir en proporcion-3, pero conviene apuntarlo a numeros-2 para el «o suma».
- `explora-icf-ma-12-pasos.js:187`, numeros-1 (conecta proporcion-2): sigue valiendo, pero su «Desde cero: qué es una fracción» se va a base-2. Reescribir como conecta base-2.
- `explora-icf-ma-7-pasos.js:42`, ecuaciones-1 (conecta lineal-2): «En «De la situación a la ecuación» viste…». lineal-2 queda después; que conecte con base-4.
- `explora-icf-ma-5-pasos.js:64`, lineal-2: cambiar su «Desde cero: la letra que guarda un número» por un conecta a ecuaciones-1.
- `explora-icf-ma-7-pasos.js:116`, ecuaciones-3 (conecta lineal-3): sigue valiendo si va justo después de lineal-3.
- Los «Desde cero» repetidos se recortan y pasan a conectar con los mundos nuevos:
  - lineal-1, «el plano cartesiano»: `-5-pasos.js`
  - curvas-1, «el plano y el cuadrado»: `-10-pasos.js:64`
  - espacio-1, «ubicar un punto»: `-11-pasos.js:61`
  - forma-2, «el cuadrado y la raíz»: `-6-pasos.js:122`
  - curvas-2, «qué es una potencia»: `-10-pasos.js:101`
- Siguen bien las de «En la lección anterior», porque se conserva la lección adyacente: `-3-pasos.js:53` y `:131`, `-5-pasos.js:104`, `-7-pasos.js:79`, `-8-pasos.js:59` y `-9-pasos.js:58`. También siguen bien medida-1 → azar-1 (`-4-pasos.js:41`), forma-1 → medida-2 y curvas-2 → finanzas-1.

---

## 4. Mejoras de diseño, color e interactividad (realizables con XG, XPK y Explora)

1. **Un juego en movimiento propio por lección.** Cambiar los `sube-…` por un `XG.tiros` con la escena de la lección, como ya hacen `llena-tanque`, `rueda-lanza`, `lanza-escala` y `tiro-precio`. Ejemplos:
   - datos-1: lanzar la barra a su altura con la escala a la vista.
   - dispersion-1: soltar un dato y ver cómo se abre la nube.
   - lineal-1: lanzar un punto sobre la recta.
2. **Las tablas de fichas, a manipular.** Ejemplos:
   - `crece-como`: la escena dibuja los puntos y el estudiante arrastra entre ellos una «regla de restar» o una «regla de dividir» que se ajusta o no.
   - `elige-regular`: arrastrar los tiempos de llegada sobre una recta y ver la nube de cada bus.
   - `a-que-conjunto`: soltar cada número dentro de las membranas anidadas ℕ ⊂ ℤ ⊂ ℚ.
3. **Andamio visible para las cuentas con decimales.** En los ejercicios de proporcion-2, finanzas-2 y datos-1, mostrar debajo de la barra la regla de 10 % y 1 % (piezas de `piezas-diez`) que el estudiante puede arrastrar. Así 60 ÷ 0.75 se resuelve como «60 son 3 cuartos: un cuarto son 20». La escena hace la cuenta, como pide «Entender, no mecanizar».
4. **Color con significado fijo en todo el componente.** «Lo de antes / la base» siempre en tinta, «la parte» en el acento del curso, «el cambio» con una marca propia, nunca con los colores de acierto y error. Que la trampa «base mala» se vea: al dividir entre la base equivocada, se ilumina la barra equivocada.
5. **«Recordar el concepto» en el Preicfes.** Llevar el botón de `js/conceptos.js` que ya usa el gimnasio del Preuniversitario a los ejercicios del Preicfes. Las pistas de cálculo enlazan con la lección base (por ejemplo: «¿Dividir entre 0.75? → base-3»), con la animación corta de barras, rectas o `cien`.
6. **«Tu turno» por escalones.** Partir los `xpHaz` difíciles en dos o tres metas encadenadas en la misma escena: primero el 10 %, luego el 30 %, luego el total. Para nivel bajo, una sola meta grande provoca abandono.
7. **Lecciones más cortas.** Sacar «Más difícil» y «Ahora sí, un problema» a un nodo opcional de «Reto» o al gimnasio, y dejar la lección en 6 a 8 ejercicios. Además, cambiar a figura (arrastrar) los «Tu turno» de tipo `hoja` con `modo:'toca'` que están fuera del examen.
8. **Entrada con diagnóstico.** Una prueba corta con 6 juegos del mundo base (ubicar −3, comparar 2/3 y 0.6, armar el 30 % de 20, despejar en la balanza…). Según el resultado, abre `icf-ma-base` o salta a proporcion, y el mapa muestra «Empieza aquí». Se puede armar con `startExam` y los ejercicios existentes.
