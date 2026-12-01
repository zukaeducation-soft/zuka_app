# Preicfes · Matemáticas · mundo «Contar y Graficar»

Entre «Datos y Gráficas» y «Conteo y Probabilidad» (propuesta en `2026-12-01-vacios-preicfes.md`). Para quien casi no sabe nada de
tablas ni de gráficas. Mundo `icf-ma-frecuencias`, tres lecciones muy detalladas (18 capítulos cada una, con los ejercicios
intercalados), nueve preguntas de evaluación, un reto de Fuerza y uno de Élite y lámina de palitos de conteo, histograma y línea.

## Lecciones

| Lección | Qué enseña | En la lección (más completar solución y cazar el error) | Gimnasio (el último, en movimiento) |
|---|---|---|---|
| `-1` Variables y frecuencias | encuesta y dato, cualitativa y cuantitativa (discreta, continua, números que solo nombran), absoluta, relativa, acumulada | `fr-cuantitativas`, `fr-apila`, `fr-tabla`, `fr-corta`, `fr-muestra` | `fr-peldanos`, `fr-acumulada`, `fr-tiro-parte` |
| `-2` Histogramas y líneas | intervalos y sus bordes, histograma, ancho, gráfica de líneas, tramos, lo que el histograma no dice | `fr-intervalo`, `fr-histograma`, `fr-ancho`, `fr-linea`, `fr-corchete` | `fr-lee-histo`, `fr-baja`, `fr-tiro-cuantos` |
| `-3` Escoger y comparar gráficas | qué figura según la pregunta, porcentajes entre grupos, puntos porcentuales, ejes, barras apiladas, circular, partes y personas | `fr-elige`, `fr-porcientos`, `fr-eje`, `fr-apilada`, `fr-sostiene` | `fr-pastel`, `fr-mismos`, `fr-tiro-puntos` |

No repite «Datos y Gráficas» (leer la escala, promedios, muestras, eje cortado): parte de ahí. La primera lección recuerda
`icf-ma-datos-3`. El prefijo `fr-` ya lo usa Aritmética (fracciones): los nombres no se repiten y la prueba cuenta los 24.

## Archivos

`js/courses/preicfes-ma-frecuencias.js`, `js/games/icf-frecuencias-escena.js`, `js/explora-icf-ma-frecuencias.js` (trae las piezas
de dibujo `FRX`), `js/explora-det-icf-ma-frecuencias.js`, `js/gimnasio-icf-frecuencias.js`. Pruebas:
`tests/preicfes-ma-frecuencias.test.js` y las de siempre del curso.

## Pendiente

- Aplicar en Supabase `supabase/aplicar/20261201_lecciones_icf_ma_frecuencias.sql` (volver a generarlo si antes se unen otras ramas).
- Mirar el mundo en el navegador (`tests/robot-detalle.js`, `tests/robot-vivas.js` con `icf-ma-frecuencias`) a 300–380 px y en los
  dos temas.
- Revisión independiente, revisión docente, videos, resumen y voz.
