# Preicfes Saber 11: cómo están hechas las lecciones y qué mejorar (2026-12-04)

Cifras medidas sobre los datos del curso (cargando `js/courses/` y `js/explora*.js` como lo hacen las pruebas). El
mapa del código se hizo con Graphify (`graphify-out/`, fuera de git).

## 1. Cómo está armada una lección

Las 190 lecciones siguen el mismo molde:

1. **Explicación interactiva** por capítulos («Desde cero» → «Paso a paso» → «Más difícil» → «Así lo pregunta el
   examen»), de 14 a 60 pasos.
2. **Siete ejercicios** con escena, intercalados entre los capítulos.
3. Parte de la práctica va al **gimnasio** del mundo y, en Matemáticas y Ciencias, a la **zona de examen**.
4. Cada mundo cierra con **evaluación**; algunos tienen **laboratorio**.

Alrededor del curso: diagnóstico de entrada, simulacros de 0 a 500, un libro por componente y el tablero del colegio.

## 2. Las cifras por componente

| | Matemáticas | Ciencias | Lectura | Sociales | Inglés |
|---|---|---|---|---|---|
| Mundos / lecciones | 17 / 56 | 16 / 44 | 10 / 27 | 12 / 33 | 11 / 30 |
| Pasos de explicación | 1428 | 993 | 567 | 658 | 1054 |
| … que corren solos (`muestra`) | 45 % | 44 % | 44 % | 44 % | 49 % |
| … que son tocar un texto (`hoja`) | 7 % | 30 % | 50 % | 41 % | 44 % |
| … con un mando que mueve la escena (`simula`, `vive`) | 48 | 28 | 0 | 5 | 0 |
| Lecciones con algún «predice antes de ver» | 8 de 56 | 13 de 44 | 0 | 2 de 33 | 0 |
| Ejercicios (lección + gimnasio + examen) | 560 | 424 | 216 | 264 | 240 |
| Juegos distintos | 395 | 128 | 35 | 21 | 64 |
| Laboratorios | 4 | 8 | 0 | 0 | 0 |
| Ejercicios con mensaje de error propio | 168 (zona de examen) | 132 (zona de examen) | 0 | 0 | 0 |
| Lecciones con video | 0 | 0 | 0 | 0 | 0 |
| Lecciones con voz | 9 | 0 | 0 | 0 | 0 |

Ningún ejercicio está sin pista. El curso sigue en borrador (sin revisión docente).

## 3. Lo que muestran las cifras

**Fortalezas.** Cobertura completa del temario (66 mundos), molde uniforme, Matemáticas con casi un juego distinto por
ejercicio, diagnóstico y simulacros ya enlazados al tablero del colegio.

**Debilidades, de mayor a menor efecto en el aprendizaje:**

1. **Casi la mitad de cada explicación se mira, no se hace** (44 a 49 % de pasos que corren solos). Y fuera de
   Matemáticas, lo que sí se hace es sobre todo tocar un texto: en Ciencias hay 294 pasos de texto frente a 28 con
   una escena que responde.
2. **Predecir antes de ver casi no existe**: 23 de 190 lecciones. En Lectura e Inglés, ninguna.
3. **El error enseña en una sola lección del curso** (`icf-ma-lineal-1`). En las otras 189 un fallo muestra la
   respuesta. En Lectura, Sociales e Inglés ningún ejercicio dice por qué esa respuesta falla.
4. **Sociales y Lectura repiten juegos**: 21 juegos para 264 ejercicios y 35 para 216. Un mismo juego sale hasta
   100 veces en el curso (`genero-o-cita`), otro 74 (`dice-deduce`). Es lo que el usuario llamó «tedioso» en el
   Preuniversitario.
5. **Nada vuelve**: una idea se ve en su lección y no regresa hasta la evaluación. No hay repaso espaciado ni
   mezcla de mundos anteriores.
6. **Inglés no tiene audio** (0 lecciones con voz en un curso de idioma) y **no hay videos ni resúmenes** en todo el
   curso.
7. **Los laboratorios solo existen en dos componentes** (12 en total); Sociales no tiene mapas ni líneas de tiempo
   manipulables más allá de 5 simulaciones.
8. **El diagnóstico da una ruta, pero el curso no la aplica**: los mundos se recorren igual para todos.

## 4. Qué mejorar, por orden

| # | Mejora | Qué resuelve | Tamaño |
|---|---|---|---|
| 1 | Pasar todo el curso al formato «el error enseña» (fase 1 ya hecha en el piloto), empezando por la zona de examen, que ya tiene sus mensajes | 3 | mediano: es añadir ids y escribir mensajes |
| 2 | Abrir cada capítulo con una apuesta o una manipulación breve en vez de una explicación que corre sola (fase 2 de la spec de aprendizaje activo) | 1 y 2 | mediano, se hace con `xpCambia` sin reescribir |
| 3 | Repaso de hoy: cinco ejercicios de lecciones pasadas, espaciados (fase 3) | 5 | grande, motor nuevo |
| 4 | Ciencias con escenas vivas: llevar los 26 `simula` al estilo del carrito y cambiar pasos de texto por escenas (el usuario ya pidió biología casi realista) | 1 | grande, por mundos |
| 5 | Sociales: mapas reales, líneas de tiempo y fuentes que se manipulan; y partir los juegos más repetidos en variantes | 4 y 7 | grande |
| 6 | Lectura: variar los juegos (hoy 35) con cómics, lectura cronometrada sin presión y mapas de argumento (hoy 3) | 4 | grande |
| 7 | Inglés: voz en todas las lecciones (la tubería de voz ya existe) y ejercicios de escucha | 6 | mediano; depende de reactivar Bunny |
| 8 | Que la ruta del diagnóstico ordene y abra los mundos de cada estudiante | 8 | mediano |
| 9 | Resumen de una página por mundo y «hoja de fórmulas» descargable | 6 | pequeño por mundo |
| 10 | Revisión docente por componente para publicar el curso | — | no es de código |

Recomendación: 1 y 2 primero (son las de más efecto por lo que cuestan y valen para los cinco componentes), luego 3;
4 a 6 siguen el orden que el usuario ya fijó (Ciencias, Inglés, Lectura, Sociales).

## 5. Lo que dijo el mapa de Graphify

- 1402 archivos de `js/`, 7954 nodos y 10 528 relaciones; sin ciclos de importación.
- **595 archivos (13 MB) son datos puros**: Graphify no ve símbolos en ellos. El contenido de las lecciones es
  invisible para el grafo; por eso las cifras de arriba salen de un script aparte. Para mapear el contenido haría
  falta la extracción semántica (lee cada archivo con el modelo: cuesta tiempo y tokens).
- Los nudos del código son `startLesson`, `go`, `create` de los juegos y la tienda: cualquier cambio en el flujo de
  la lección pasa por `startLesson` (`js/app.js`).
- La comunidad más grande tiene cohesión 0,02: `js/app.js` hace demasiadas cosas (mapa, lección, resultados, ajustes)
  y convendría partirlo antes de montar el repaso espaciado sobre él.
- `js/paquetes/` (generado) entró al grafo y duplica nodos; conviene excluirlo en la próxima corrida.
