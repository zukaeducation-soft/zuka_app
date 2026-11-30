# Textos discontinuos dibujados · Lectura Crítica, mundo «Textos Discontinuos»

Mejora 1 de `2026-11-30-preicfes-revision/lectura.md` y punto 3 de «Pendiente» en `2026-11-30-preicfes-formato-unico.md`.

## Problema

La infografía, el cómic, la página mixta y el cartel se daban **descritos en prosa** («RECUADRO CENTRAL. Dibujo de…»,
«VIÑETA 4. Sin globos…»). El estudiante leía unas 360 palabras de descripción en vez de mirar una imagen, y así no se
practicaba la habilidad (mirar tamaños, colores, planos, letra pequeña).

## Decisión

- **Una pieza dibujada = un párrafo.** El texto sigue siendo un documento `{ id, title, ficha, paras }`, y gana
  `piezas`, una por párrafo: `{ t: tipo, f: [frases que se leen en el dibujo], alt: qué se ve, … }`. `paras` se arma
  con las frases (nunca con descripciones). Así `HOJA.toca`, `zonas`, `hilos`, la luz, la barra de párrafos, las
  evaluaciones y el gimnasio funcionan igual.
- **Las frases son las oraciones.** `HOJA.oraciones` devuelve `f`: cada letrero, fila de tabla, globo o cartela se puede
  subrayar o atar dentro del dibujo. Toda frase se dibuja exactamente una vez.
- **Las palabras en HTML y el dibujo en SVG/CSS** (`js/games/discontinuo-kit.js`, `DIB`): las letras se ajustan al ancho
  y no bajan de 12 px a 360 px. Las ilustraciones (viñetas, fotos, mapa) son «imágenes» con colores propios, iguales en
  los dos temas; las tablas, cartas de periódico y rótulos toman los colores del tema. Los colores que el texto pregunta
  (recuadro rojo, barra roja, letra gris, papel azul, viñeta en blanco y negro) se ven de verdad.
- **Encender un dibujo:** `luz: [párrafo, '#marca']` enciende una parte dibujada (`data-m`), p. ej. las gotas o las dos
  tazas. Un literal sigue encendiendo palabras y debe caber dentro de una sola frase.
- **Lector de pantalla y papel:** `alt` va oculto junto al dibujo; el banco de simulacros y los libros (solo texto)
  ponen `alt` delante de las frases.
- **Explicación:** la escena `hoja` acepta `piezas` (una por párrafo; la pieza entera es el trozo que se toca, y `paras`
  queda como su descripción) y `figura` (dibujo que se mira encima de las opciones).
- **donde-mirar** muestra el dibujo y el primer letrero de cada parte; el resto queda tapado hasta comprobar.
- **pasos-del-proceso** y **voz-de-la-fuente** no escriben el texto: cuando está dibujado, lo dejan a un toque (`HOJA.dibujo`).

## Reglas que cambian (pruebas)

El texto de una lección ya no exige 330–560 palabras **si está dibujado**: entre 4 y 7 piezas, cada una con dibujo, y entre
40 y 560 palabras (un cómic dice poco con palabras). La evaluación dibujada, 120 o más. Pruebas: `tests/discontinuo.test.js` y `tests/preicfes.test.js`;
galería en el navegador: `tests/robot-discontinuo.js`.

## Fuera de este cambio

Los textos de infografía de los simulacros del estudiante (`js/simulacro-icf-*.js`) y los discontinuos de otros mundos
siguen como estaban. El kit sirve para ellos cuando se quiera.
