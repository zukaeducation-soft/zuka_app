# Cálculo Integral: estructura del curso y mundos 1 y 2 con escenas

Pedido del 2026-12-07: «revisa todos los libros y taller que te he adjuntado para que empieces a construir el curso completo de
cálculo integral». Material: las notas de clase del curso (28 clases, `Biblioteca/Matemáticas/Cálculo/Cálculo Integral…/Notas de
clase`), el texto *Elementos básicos de cálculo integral y series* (`Downloads/Elementos_basicos_de_calculo_integral_y.pdf`) y un PDF
de Stewart que resultó ser el tomo de **varias variables** (caps. 10–17): de él solo sirven paramétricas, polares, series y Taylor,
como apoyo de ideas visuales.

## Lo que había

El curso `int` («Cálculo Integral», `#00b386`, Semestre 2, en borrador en Supabase desde el 2026-11-17) estaba en `js/data.js` con
dos lecciones de muestra (`int-1` área bajo la curva, `int-2` antiderivadas) de opción múltiple y `num`. Tenía figura y paleta en
`js/art.js` y la lámina `integral` («Acumulación y Área»). Se reemplaza entero: ahora vive en `js/courses/integral-base.js`
(`COURSE_INT`) y `data.js` solo lo nombra.

## Temario (orden de las notas de clase; lo que el texto añade va en su lugar)

| Mundo (`world`, nombre del mapa) | Lecciones |
|---|---|
| `integral` Acumulación y Área | `int-1` Notación sigma y sumas · `int-2` El área con rectángulos · `int-3` La integral definida · `int-4` Propiedades y valor medio |
| `int-tfc` El Teorema Fundamental | `int-5` Antiderivadas · `int-6` Condiciones iniciales y movimiento · `int-7` La función área · `int-8` Evaluar con primitivas y cambio neto · `int-9` Sustitución y simetría |
| `int-tecnicas` Técnicas de Integración | `int-10` Integración por partes · `int-11` Potencias trigonométricas · `int-12` Sustitución trigonométrica · `int-13` Fracciones parciales · `int-14` Trapecio y Simpson |
| `int-impropias` Integrales Impropias | `int-15` Intervalos infinitos · `int-16` Discontinuidades y comparación |
| `int-volumen` Áreas y Sólidos | `int-17` Área entre curvas · `int-18` Secciones transversales y discos · `int-19` Arandelas · `int-20` Cascarones cilíndricos |
| `int-curvas` Paramétricas y Polares | `int-21` Curvas paramétricas · `int-22` Longitud de arco y superficie · `int-23` Coordenadas polares · `int-24` Área y longitud en polares |
| `int-fisica` Trabajo, Presión y Masa | `int-25` Trabajo y resortes · `int-26` Bombear líquidos · `int-27` Presión de líquidos · `int-28` Centro de masa y Pappus |
| `int-sucesiones` Sucesiones | `int-29` Sucesiones y su límite · `int-30` Monotonía y recurrencias |
| `int-series` Series y Convergencia | `int-31` Series geométricas y telescópicas · `int-32` Divergencia y prueba de la integral · `int-33` Pruebas de comparación · `int-34` Series alternantes · `int-35` Razón y raíz |
| `int-taylor` Series de Taylor | `int-36` Radio e intervalo de convergencia · `int-37` Funciones como series · `int-38` Taylor y Maclaurin · `int-39` Aproximar con polinomios |

Las notas no traen valor medio, trapecio y Simpson, superficie de revolución, Pappus ni presión de líquidos; el texto sí, y van en
`int-4`, `int-14`, `int-22`, `int-28` e `int-27`. Quedan fuera las sustituciones de Weierstrass y los binomios diferenciales (el
texto los trae como cálculo mecánico) y las integrales múltiples del tomo de varias variables.

## Arquitectura (la del curso de Geometría Vectorial)

- `js/courses/integral-base.js` (después de `vectorial-pruebas-4.js`): `INT_TEMARIO`, `INT_LEC`, `INT_HECHOS`, `COURSE_INT` y el
  ayudante `INT` (los de `ICF`: `x`, `sol`, `err`, `opc`, `guion`, más `leccion(id, scenes, ex, items)`).
- `js/courses/integral-int-N.js`: una lección por archivo (antes de `data.js`).
- `js/courses/integral.js` (después de `data.js` y `vectorial.js`, antes de `sin-escribir.js`): un mundo entra al mapa cuando
  **todas** sus lecciones están escritas, con su evaluación `exam-int-<mundo>` (tres preguntas por lección, 1.5 min cada una); los
  demás salen en «En preparación» (`COURSE_INT.soon`). Así el curso nunca muestra lecciones vacías.
- Juegos en `js/games/int-escena-N.js` sobre los armazones de `figura-kit.js` y el kit común `js/games/int-kit.js` (`INTK`: plano
  con escala propia en cada eje, ejes, curvas, áreas, rectángulos de Riemann, `num`). Guía «Cómo se juega» en `GUIDE_INT` de
  `js/guia.js`, que rehace `node tools/guia-int.js`.
- Explicaciones en `js/explora-int-N.js` (`xpLec('int-N', …)`); el prefijo `int-` está en `VIVA.prefijos` (explicaciones vivas).
- Paquete de datos `int` (`tools/empaquetar.js`, `DATOS`).
- Láminas: `integral` (ya estaba) e `int-tfc`; cada mundo nuevo trae la suya en `js/worlds.js`.
- Guía para escribir una lección: `2026-12-07-calculo-integral-guia-lecciones.md`.

## Pruebas

`tests/calculo-integral.test.js`: temario de 10 mundos y 39 lecciones `int-1`…`int-39`; los mundos completos en el mapa con su
lámina, los demás en `soon`; cada lección escrita con explicación, 10 u 11 ejercicios (7 u 8 con escena + zona de examen), ningún
juego repetido en el curso, el último de escena en movimiento, pistas y explicaciones, nada que nombre las fuentes; evaluación con
tres preguntas por lección; calidad de las escenas (las exigencias de Geometría Vectorial); lista `HECHOS` con los mundos
terminados.

## Estado

- 2026-12-07: estructura, temario, kit, pruebas; mundos 1 y 2 (9 lecciones, 63 juegos nuevos) escritos, revisados por un revisor
  independiente (sin errores de clave; se corrigieron enunciados del dron y de la función por tramos, la escala de la balanza y avisos
  de la sustitución). `data.js` ya no nombra el curso: lo pone `integral.js`.
- 2026-12-08: mundos 3 a 10 (`int-10`…`int-39`, unos 210 juegos nuevos con escena, siete por lección, ninguno repetido en el curso), sus
  láminas y evaluaciones; revisados por tres revisores independientes. `tools/guia-int.js` reconoce los ayudantes que envuelven un
  armazón; `tests/load.js` y `tools/explora-frases.js` cargan `INTK` antes de las explicaciones del curso.
- Pendiente: gimnasio, simulacros de parciales, videos, resúmenes y voz. Las filas de las lecciones en
  la tabla `lecciones` de Supabase (`node tools/sync-lecciones.js`) se ponen al día cuando el usuario lo autorice.
