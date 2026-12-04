# Rutas sugeridas de aprendizaje (2026-12-04)

Pedido del usuario: rutas para los cursos de ingeniería y ciencias que hay hoy en la app. Por ejemplo, «Fundamentos» va de
Aritmética a Álgebra y luego a Trigonometría; quien la pasa sigue con Cálculo Diferencial, Geometría Vectorial o Geometría
Euclidiana. El orden sale de los planes de estudio reales.

## De dónde sale el orden

- **UdeA, Facultad de Ingeniería** (planes de Eléctrica, Mecánica, Bioquímica y Agroindustrial, 2017–2021): primer semestre con
  Álgebra y Trigonometría, Geometría Vectorial y Analítica y Cálculo Diferencial. Álgebra y Trigonometría es prerrequisito de
  Cálculo Diferencial y de Geometría Vectorial. Álgebra Lineal (segundo semestre) pide Geometría Vectorial.
- **Universidad Nacional** (mallas de Bogotá y Medellín): Cálculo Diferencial abre la línea. Cálculo Integral pide Cálculo
  Diferencial, y Física Mecánica también. En Bogotá, Álgebra Lineal pide Cálculo Diferencial.
- **Universidades de EE. UU.** (Cornell, Colorado, Rochester, Michigan Tech): precálculo → Cálculo 1 → Cálculo 2 y álgebra
  lineal. La mecánica pide Cálculo 1, o se toma a la par.
- **Geometría Euclidiana**: en Matemáticas y en las licenciaturas va en el primer semestre. Solo pide el álgebra básica.
  Pitágoras se recuerda antes del mundo 6 del curso.

## Prerrequisitos (`RUTA_PREVIOS`)

| Curso | Antes | A la par |
|---|---|---|
| Aritmética | — | |
| Álgebra | Aritmética | |
| Trigonometría | Álgebra | |
| Cálculo Diferencial | Álgebra, Trigonometría | |
| Geometría Vectorial y Analítica | Álgebra, Trigonometría | |
| Geometría Euclidiana | Álgebra | |
| Física Mecánica | Cálculo Diferencial | Geometría Vectorial (los vectores) |
| Cálculo Integral | Cálculo Diferencial | |
| Álgebra Lineal | Geometría Vectorial | |

## Rutas (`RUTAS`, `js/rutas.js`)

1. **Fundamentos**: Aritmética → Álgebra → Trigonometría. Sirve para llegar firme a la universidad o repasar.
2. **Ingeniería** (ciclo básico): semestre 1, Cálculo Diferencial y Geometría Vectorial; semestre 2, Cálculo Integral,
   Álgebra Lineal y Física Mecánica.
3. **Ciencias exactas** (Matemáticas, Física y licenciaturas): semestre 1, Geometría Euclidiana y Cálculo Diferencial;
   semestre 2, Geometría Vectorial, Cálculo Integral y Física Mecánica; semestre 3, Álgebra Lineal.

Las rutas 2 y 3 dicen «Después de Fundamentos». Ese requisito sale de los prerrequisitos de cada curso, así que no hay que
escribirlo aparte.

## Estado de cada curso (lógica pura, `rutaEstado`)

- **listo**: tiene al menos el 80 % de sus lecciones hechas (`RUTA_LISTO`), o el estudiante marcó «Ya lo sé».
- **ahora**: todos sus previos están listos. Un previo que aún no está en la app (`pronto`) no cierra el paso.
- **luego**: le falta algún previo; dice cuál («Después de Trigonometría»).
- **pronto**: el curso no está publicado (no está en `cursosVisibles()`).

«Te toca» es el primer curso en `ahora` siguiendo el orden de la ruta (`toca`). Si no hay ninguno y la ruta no está
terminada, la tarjeta dice qué falta antes. La ruta elegida queda en `S.ruta`. Los cursos marcados con «Ya lo sé» quedan en
`S.rutaSe`, y los dos van a la nube (`ESTADO_CAMPOS`).

## En la app

Va en el Inicio del estudiante como sección «Rutas sugeridas», después de «Cursos». Lleva pestañas por ruta y, por cada etapa,
su rótulo («Paso 1», «Semestre 1») con las tarjetas de sus cursos en el color de cada uno: figura, nombre, estado y avance.
Al final está la llamada «Te toca: X», con «Empezar» y «Ya lo sé». Un curso marcado con «Ya lo sé» lleva «Deshacer». En el
celular las etapas van una debajo de otra, unidas por una línea; en el computador van en columnas. Tema claro y oscuro con las
variables de siempre, toque de 44 px.

Pruebas: `tests/rutas.test.js`.
