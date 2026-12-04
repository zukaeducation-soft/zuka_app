# Diagnóstico de entrada del Preicfes

Pedido del usuario (2026-12-03): cuando un estudiante entra por primera vez al Preicfes, una prueba diseñada con los mejores
ejercicios para saber su **nivel real en cada prueba del examen**, de modo que el estudiante, el docente y el gestor puedan decidir
**qué ruta** sigue cada uno, porque no todos tienen el mismo nivel, la misma base ni el mismo ritmo.

## Qué se mide y cómo

**Cinco secciones**, una por prueba (Lectura Crítica, Matemáticas, Sociales y Ciudadanas, Ciencias Naturales, Inglés). Cada una se
presenta aparte, en el orden que quiera el estudiante, y se puede dejar a medias: lo marcado se guarda.

**Prueba adaptativa en dos etapas** (multietapa, como las pruebas diagnósticas profesionales): con pocas preguntas se ubica bien a
quien sabe mucho y a quien sabe poco, sin aburrir al primero ni hundir al segundo.

- Etapa 1, **enrutadora**: 6 preguntas de dificultad media (3 de nivel 2 y 3 de nivel 3).
- Etapa 2: con 0 a 3 aciertos sigue el módulo **básico** (3 de nivel 1 y 3 de nivel 2); con 4 a 6, el **avanzado** (3 de nivel 3 y
  3 de nivel 4).
- 12 preguntas por sección, 60 en total. Cada módulo reparte sus 6 preguntas entre las tres competencias de la prueba (2 por cada una).
- Banco: 18 preguntas por prueba (90), **escritas para el diagnóstico**: no salen en lecciones, simulacros ni gimnasio. Cada una lleva
  nivel (1 a 4), competencia, mundo del temario que la enseña, explicación y la trampa que encierra cada distractor.

Los niveles siguen los **niveles de desempeño** del examen (en Inglés, la escala A−, A1, A2, B1). Las competencias son las del examen:

| Prueba | Competencias |
|---|---|
| Matemáticas | Interpretación y representación · Formulación y ejecución · Argumentación |
| Lectura Crítica | Contenidos locales · Sentido global · Reflexionar y evaluar |
| Sociales | Pensamiento social · Análisis de perspectivas · Pensamiento reflexivo y sistémico |
| Ciencias | Uso del conocimiento · Explicación de fenómenos · Indagación |
| Inglés | Léxico (avisos y vocabulario) · Comunicación (diálogos y gramática) · Lectura (textos) |

**Sin reloj que apure**: el tiempo se registra (para el ritmo) pero no hay cuenta regresiva. Se sugieren 2 minutos por pregunta.

## Calificación

- **Modelo de Rasch** con dificultades fijas por nivel (−1.5, −0.5, 0.5, 1.5) y estimación **EAP** con previa normal: da la habilidad
  θ y su error. Así acertar 4 difíciles pesa más que 4 fáciles, y el resultado no depende de qué módulo tocó.
- **Puntaje estimado** de 0 a 100: `50 + 16 θ`, con su **intervalo** (± 1 error, redondeado). **Nivel** según los cortes del examen:
  Lectura 35/50/65, Matemáticas 35/50/70, Sociales y Ciencias 40/55/70; Inglés A− hasta 47, A1 hasta 57, A2 hasta 67, B1 hasta 78,
  B+ desde 79. **Global estimado** de 0 a 500 con los pesos del examen (`5 · (3·(LC+MA+SC+CN) + IN) / 13`).
- **Competencias**: aciertos por competencia en la sección (se dice que es una pista: son 4 preguntas).
- **Confiabilidad**: una respuesta en menos de 6 segundos (12 si la pregunta va con texto) cuenta como **muy rápida**. Con 4 o más
  muy rápidas en una sección, o la misma letra en 8 o más, el resultado sale como **poco confiable** y se sugiere repetir esa sección.
- **Ritmo de trabajo** (con tiempo mediano por pregunta frente a lo esperado, 90 s; 150 s con texto): *ágil y preciso*, *preciso
  pero pausado* (practicar con reloj), *rápido pero impreciso* (leer con calma), *necesita bases*.

## La ruta

Antes de empezar, cuatro datos cortos: grado (10.º, 11.º o ya terminó), cuándo presenta el examen (mes), horas por semana para
estudiar (2, 4, 6 u 8+) y su meta de puntaje global (opcional).

**Por prueba**, según el nivel:

| Nivel | Ruta | Qué recibe |
|---|---|---|
| 1 | **Bases** | Primero los mundos de base del componente, luego el núcleo en orden |
| 2 | **Núcleo** | El núcleo en orden; primero los mundos donde falló |
| 3 | **Núcleo y profundización** | Los mundos donde falló, el resto del núcleo y luego los avanzados |
| 4 | **Profundización** | Mundos avanzados, retos de Élite y simulacros |

Mundos de base, núcleo y avanzados por componente: los de la metodología del kit impreso (`docs/kit-impreso/metodologia.md`).

**Plan semanal**: semanas hasta el examen × lecciones por semana (una lección ≈ 30 min de estudio con su práctica) = capacidad. Las
lecciones de las cinco rutas se reparten por **prioridad**: peso de la prueba en el global (3 o 1) × distancia al nivel 3 (o a la meta).
Si la capacidad no alcanza, se dice cuántas lecciones quedan fuera y se cortan primero las de profundización de las pruebas más
fuertes. La ruta se muestra como «Semana 1, 2, 3…» con las lecciones de cada semana y un botón para empezar la primera.

## Quién lo ve

- **Estudiante**: informe al terminar cada sección y el informe completo con las cinco: global estimado, nivel por prueba con lo que
  sabe hacer en ese nivel y lo que sigue, competencias, ritmo, confiabilidad y su plan semanal.
- **Docente y gestor** (portal de instituciones): en la ficha del estudiante, la tarjeta «Diagnóstico de entrada» (niveles, puntajes,
  confiabilidad, ritmo, ruta); en el componente, cuántos estudiantes hay en cada nivel y la lista por nivel, para **armar grupos de
  trabajo**. Datos en la tabla `inst_diagnosticos` (una fila por estudiante, la última), que escribe el estudiante con la función
  `diagnostico_guardar` y lee el portal con `diagnosticos_ver`.
- Se puede **repetir** cada sección al cabo de 30 días (para medir avance); se guarda el primero (entrada) y el último.

## Archivos

- `js/diagnostico-icf.js`: lógica pura (`diagEtapa2`, `diagTheta`, `diagPuntaje`, `diagNivel`, `diagConfiable`, `diagRitmo`,
  `diagRuta`, `diagPlan`) y pantallas. Va después de `simulacros-icf.js`.
- `js/diagnostico-icf-<prueba>.js`: el banco de cada prueba, `PI_DIAG.<prueba> = { textos, items }` con `diagP(modulo, nivel,
  competencia, mundo, enunciado, [correcta, …distractores], explicación, texto?)`.
- Portal: `instituciones/portal/docente.js` (tarjeta y niveles del componente) y `demo.js` (datos inventados).
- Base: `supabase/migrations/20261203000001_diagnostico.sql`.
- Pruebas: `tests/diagnostico-icf.test.js`.

## Reemplaza al tamizaje del 2026-11-30

El usuario eligió que este diagnóstico **reemplace** la prueba diagnóstica de 8 preguntas (spec `2026-11-30-tamizaje-saber11`). Lo que
se conserva de ella: la escala de `js/saber11.js` (niveles con `saberNivel`; en Inglés Pre A1, A1, A2 y B1), el radar frente al
promedio del país en el informe, el aviso en Inicio mientras falten secciones (`diagIcfInicioHTML`) y las gráficas del portal: al
terminar cada sección su puntaje se escribe en `S.simIcf['icf-diag']` con el formato de los simulacros (`diagAlPanel`; el primer
intento queda como partida, incluso si venía del tamizaje). Las 90 preguntas viajan en el paquete de datos del Preicfes, no en el
arranque.

**Todo original**: nada copiado ni transformado de cuadernillos, y nunca decir de qué examen o año sale algo.
