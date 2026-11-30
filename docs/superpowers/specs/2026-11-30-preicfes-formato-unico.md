# Preicfes · revisión completa, ruta para nivel muy bajo y formato único de lección

Pedido del usuario (2026-11-30): revisar todas las lecciones de cada mundo de los cinco componentes; proponer cómo hacerlas más
profesionales y que de verdad se aprenda (contenido, diseño, color, interactividad); suponer que el estudiante tiene un nivel **muy
bajo** en todo; ordenar cada componente para que cada mundo prepare el siguiente; unificar un formato de lección algo más largo; y
repartir los ejercicios: unos quedan en la lección, otros van al simulacro y otros al gimnasio. Completa `2026-11-25-preicfes-estructura`
y `2026-11-28-preicfes-paso-a-paso`.

Los cinco informes completos (diagnóstico mundo por mundo, problemas transversales, ruta y mejoras) están en
`2026-11-30-preicfes-revision/<componente>.md`. Lo que sigue es lo decidido y lo hecho.

## Lo que encontró la revisión

Lo bueno, en todos los componentes: textos y problemas originales con contexto colombiano, «Desde cero» y «Así lo pregunta el examen»
bien pensados, explicación de las trampas, pocas imprecisiones.

Lo que impide que un estudiante de nivel muy bajo aprenda:

| Componente | Problema principal | Otros |
|---|---|---|
| Matemáticas | No hay base aritmética (enteros, decimales, orden de operaciones, reemplazar); «qué es una fracción» está en el último mundo, y desde el primero se piden porcentajes y grados de torta. | 28 de 39 lecciones cierran con el mismo ascensor `sube-…` (cuentas sueltas sin la escena); 32 % de los juegos son tablas de «pon cada valor»; temas por encima del nivel (30-60-90 con √3, polares y 3D, límites, varianza a mano). |
| Lectura Crítica | Los discontinuos (infografía, cómic, cartel) se dan **descritos en prosa**, sin imagen. | El «poema» está en prosa; comparar textos sin `docs: [Uno, Dos]`; los 27 textos miden 305–395 palabras del primer mundo al último (sin rampa); faltan tema/idea principal, vocabulario por contexto, hecho/opinión; `tacha-resumen` cierra 18 de 19 lecciones. |
| Sociales | Es Lectura Crítica con temas de sociales: 323 de 351 usos son la hoja de texto; se responde buscando en el texto sin aprender qué es el Estado. | Sin mapa, sin línea de tiempo real, sin gráficas de economía; faltan deberes, siglos, regiones, altas cortes, diversidad; correcciones de dato: el plebiscito de 1957 aprobó la paridad (no la alternancia), esclavitud abolida por ley en 1851, Concordato de 1887, región Andina ≈ 30 % del territorio. |
| Ciencias | Las ciencias se practican como lectura: 146 de 309 ejercicios son juegos de lectura; solo unos 37 son simuladores. | No se enseña a leer gráficas científicas ni unidades (números sin unidad, Q = m·c·ΔT sin escribirse); «un mol pesa 12 g» refuerza masa/peso; prerrequisitos rotos (compuesto antes del átomo, circuitos antes que cargas); faltan organelos, densidad, presión, espectro. |
| Inglés | Supone A2 desde la primera lección: nunca se enseñan *to be*, pronombres, números, la hora ni el presente simple; textos de 158–373 palabras con voz pasiva en la lección 1. | Diálogos y Gramática no practican su parte del examen (las 16 lecciones usan el mismo molde de ocho juegos de lectura); pistas en inglés; enunciados poco naturales («wear it on your arm» → *wrist*). |

Transversal: muchos «Tu turno» de Explora son «subraya A/B/C» (opción múltiple escondida) y los colores no codifican nada fijo.

## La ruta de cada componente (hecha en `PI_TEMARIO`)

El mapa sigue ahora el orden de `PI_TEMARIO` (antes, el orden de carga de los archivos). Los mundos nuevos (★) son la base para nivel
muy bajo: salen «En preparación» con el rótulo «Base, antes de …» hasta que se escriban.

- **Matemáticas:** ★ Operar sin Miedo (enteros, fracciones con barras, decimales y porcentaje como factor, orden de operaciones y
  despeje) → Proporciones → Datos → Conteo y Probabilidad → ★ Potencias, Raíces y el Plano → Áreas → Lineales → Triángulos →
  Ecuaciones → Validar → Dinero → Dispersión → Curvas → Movimientos → Números y Sucesiones.
- **Lectura Crítica:** ★ Leer por Partes (tema e idea principal, palabras que no conozco, conectores básicos, texto largo párrafo a
  párrafo) → Lo que Dice → Cómo se Arma → ★ Leer entre Líneas (deducir, para qué se escribió, hecho y opinión) → Discontinuos →
  Literarios → Tesis → Evaluar → Filosóficos (lo más abstracto) → Comparar.
- **Sociales:** ★ Tiempo, Mapa y Estado (siglos y líneas de tiempo, mapa de Colombia, norma y autoridad) → Constitución → ★ Derechos,
  Deberes y Diversidad → Participación → Modelos (sube: define poder, legitimidad, liberalismo) → Territorio → Economía → Historia de
  Colombia → Historia del Mundo → Perspectivas → Fuentes → Problemas Complejos.
- **Ciencias:** ★ Medir y Leer Datos (unidades y prefijos, masa/volumen/peso, gráficas de dos ejes, directa/inversa/al cuadrado) →
  Indagación → ★ De Qué Está Hecho Todo (átomo y molécula, elemento/compuesto/mezcla, calor y temperatura en partículas) → Materia →
  Movimiento → Átomo → Energía → Célula → Reacciones → Ecosistemas → Gases → Herencia → Ondas → Electricidad → Ciencia y Sociedad.
- **Inglés:** ★ Primeros Pasos (I am / you are, números y hora, my world, imperativo) → Avisos → ★ El Verbo Paso a Paso (presente
  simple, continuo, pasado) → Gramática → Diálogos → Textos Cortos → Palabras → Textos Largos → Inferir.

Al reordenar se reescribieron los «recuerda» que apuntaban a una lección que ahora va después: Proporciones-1 (ahora la primera),
Datos-1, Materia-1, Modelos-1, Territorio-1 e Historia-1 (que ahora define detonante y causa de fondo en lugar de recordarlos).
Se dejaron en su sitio Números (al final) y Lineal antes de Ecuaciones para no romper otros seis «recuerda»; la base nueva cubre
fracciones y decimales.

## Formato único de lección (hecho)

Una lección ya no es «explicación entera y luego once ejercicios». Es una ruta guiada más larga en la que se alterna explicar y
practicar, igual en los cinco componentes:

1. **Tramo 1 · Desde cero** (los capítulos «Desde cero» y la primera idea) → **2 ejercicios**.
2. **Tramo 2 · Las ideas** (las demás ideas) → **3 ejercicios**.
3. **Tramo 3 · Más difícil y el examen** («Más difícil», «Así lo pregunta el examen», el problema y el cierre) → **2 ejercicios**
   (en Matemáticas y Ciencias, la zona de examen: `completa-solucion` y `caza-error`).

La barra de capítulos muestra la lección entera («Parte 1 de 3»…), las ideas se acumulan entre tramos y cada tramo retoma donde iba.

**Reparto de lo que sale de la lección** (nada se pierde; lo comprueba la prueba):

- La pregunta A–D (`opcion-examen`) → **Práctica de las lecciones** en la sección Simulacros: una prueba por componente con todas las A–D
  de sus lecciones, dos minutos por pregunta, revisión explicada y «Para repasar», sin contar para el puntaje global (43 en
  Matemáticas, 33 en Ciencias).
- El juego en movimiento (`tiros`) y los juegos que pasan de siete → **calentamiento del gimnasio** del mundo, que ahora empieza por
  ellos (son ejercicios que el estudiante aún no ha hecho).

En Lectura, Sociales e Inglés las lecciones no tenían A–D (su práctica A–D está dentro de «Así lo pregunta el examen»), así que solo
mandan un juego al gimnasio.

### Cómo está hecho

- `xpAmplia` (`js/explora-escenas.js`) guarda en `EXPLORA[id].amplia.cortes` dónde empiezan los tramos 2 y 3.
- `xpTramo(def, t)` (`js/explora.js`) da los pasos de cada tramo; `exploraPlayer` muestra solo ese tramo cuando el clip trae `xp`.
- `piFormato(l)` (`js/courses/preicfes.js`) arma cada lección: `ex` (7), `gym`, `simu`, `clip.xp = 0` y `more` con los tramos 2 y 3
  (`after: 2` y `after: 5`), que la cola de la lección ya sabía intercalar. `piPractica` junta `COURSE_PREICFES.practica`.
- `gymWarmup` (`js/gimnasio.js`) toma primero `l.gym`; `simIcfPractica`, `simIcfDe` y `simMin` (`js/simulacros-icf.js`) montan la práctica.
- Pruebas: `tests/preicfes-formato.test.js`; `tests/preicfes.test.js` exige lo de siempre a todos los ejercicios, estén donde estén.

## Pendiente (en orden de impacto)

1. ~~**Escribir los diez mundos de base**~~ (hechos el 2026-11-30; cada uno tiene su spec `2026-11-30-preicfes-<área>-…`). Se pedía: con Explora y siete juegos de escena cada uno (dos por componente;
   el temario tiene la lista de lecciones). Un mundo por sesión.
2. **Juegos de la disciplina, no de lectura**: en Ciencias un simulador por lección (`XLAB` + perillas: rampa de energía, termo,
   dinamómetro, Punnett, pirámide del 10 %, gráfica x-y que reemplace a `mayor-tramo`); en Sociales organigrama del Estado, mapa de
   Colombia en SVG, línea de tiempo y oferta/demanda; en Inglés la respuesta al globo de un diálogo y la forma del verbo al hueco;
   en Matemáticas un juego en movimiento propio por lección con `XG.tiros` y su escena.
3. En Lectura, poema en versos y comparar con dos hojas. Los **discontinuos ya se dibujan** (`2026-11-30-discontinuos-dibujados`).
4. **Cambiar los «Subraya A/B/C»** de los «Tu turno» por acciones sobre la escena.
5. **Código de color fijo** por componente, en los dos temas (masa/fuerza/energía; ramas del poder; idea principal/detalle/conector;
   sujeto/verbo/tiempo; «lo de antes»/«la parte»/«el cambio»).
6. **Correcciones de dato** de Sociales y del lenguaje masa/peso en Ciencias; pistas de Inglés en español.
7. Mover las lecciones de Números a donde las pide la ruta (fracciones y notación al principio, conjuntos con conteo, sucesiones
   tras curvas) cuando exista la base, y prueba de entrada que decida si se empieza por la base.
