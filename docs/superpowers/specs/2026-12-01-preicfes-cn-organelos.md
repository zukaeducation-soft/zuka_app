# Preicfes · Ciencias Naturales · mundo «Dentro de la Célula»

Propuesta 1 de `2026-12-01-vacios-preicfes.md`. Va entre «Célula y Organismos» y «Reacciones y Cantidades», para quien casi no
sabe nada: ni qué es un organelo, una reacción o un micrómetro. Mundo `icf-cn-organelos`, cuatro lecciones muy detalladas
(15 o 16 capítulos con un ejercicio en cada parada), doce preguntas de evaluación, un reto de Fuerza y uno de Élite y lámina de
una célula con mitocondria y cloroplasto.

## Lecciones

| Lección | Qué enseña | En la lección (más completar solución y cazar el error) | Gimnasio (el último, en movimiento) |
|---|---|---|---|
| `-1` Las partes de la célula | niveles del cuerpo, microscopio, membrana, citoplasma, núcleo, organelos, animal y vegetal, bacteria, micrómetros | `og-arma-celula`, `og-quien-hace`, `og-convierte`, `og-caben`, `og-apaga` | `og-tamanos`, `og-bacteria`, `og-lanza-tarea` |
| `-2` Respiración celular | energía, glucosa y oxígeno, la reacción, mitocondria y ATP, viaje del oxígeno, esfuerzo, regla del seis, plantas, hongos y fermentación | `og-ecuacion`, `og-camino-o2`, `og-reparte-mito`, `og-corredor`, `og-mete` | `og-respiran`, `og-fermenta`, `og-sube-oxigeno` |
| `-3` Fotosíntesis | de dónde sale la materia, raíz y hoja, la reacción, cloroplasto y clorofila, luz, día y noche, ciclo, destinos de la glucosa | `og-entradas`, `og-cloroplastos`, `og-lampara`, `og-dia-noche`, `og-ciclo` | `og-frases-foto`, `og-azucar-destino`, `og-burbujas` |
| `-4` Alimento y enzimas | nutrientes, cadenas, digestión, cortes, enzimas, temperatura y pH, leer un experimento | `og-cadena`, `og-plato`, `og-digestion`, `og-encaja`, `og-temperatura` | `og-proteinas`, `og-frases-enzima`, `og-corta` |

## Reglas de los ejercicios

- Una sola respuesta por enunciado; donde el orden no importa (los dos lados de una reacción, hoja y raíz, lo que baja y lo que
  sube) se aceptan los dos órdenes.
- Nada de resultados antes de comprobar: las barras del plato, las bacterias en fila, el efecto de apagar un organelo y la cuenta
  del corredor solo salen al comprobar.
- Ningún deslizador de cantidades termina en la respuesta ni usa `limita`.
- Se dice «casi todo el ADN» en el núcleo (mitocondrias y cloroplastos tienen el suyo), «casi todas» las enzimas son proteínas y
  el glóbulo rojo maduro de las personas no tiene núcleo ni mitocondrias. Las porciones del plato son valores del juego.

## Archivos

`js/courses/preicfes-cn-organelos.js`, `js/games/organelos-escena.js` (32 juegos, prefijo `og-`),
`js/explora-icf-cn-organelos.js` (piezas de dibujo `OGX`), `js/explora-det-icf-cn-organelos.js`, `js/gimnasio-icf-organelos.js`.
Pruebas: `tests/preicfes-cn-organelos.test.js` y las de siempre del curso.

## Ruta

`icf-cn-organelos-1` recuerda `icf-cn-celula-3`; las lecciones que siguen en la ruta conservan su «recuerda», que ya apunta a una
lección anterior.

## Pendiente

- Aplicar en Supabase `supabase/aplicar/20261201_lecciones_icf_cn_organelos.sql` (volver a generarlo si antes se unen otras ramas).
- Mirar el mundo en el navegador (`tests/robot-detalle.js`, `tests/robot-vivas.js` con `icf-cn-organelos`) a 300–380 px y en los dos temas.
- Revisión docente, videos, resumen y voz.
