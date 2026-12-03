# Simulacros impresos del Preicfes · formato de los datos

Un simulacro impreso = una carpeta `docs/kit-impreso/simulacros/impreso-N/` con un archivo por prueba:
`lectura.js`, `matematicas.js`, `sociales.js`, `ciencias.js`, `ingles.js`. Cada prueba tiene **24 preguntas A–D**.
El mismo formato que los simulacros de la app (`simP`, `simT` en `js/simulacros-icf.js`), más figuras para el papel,
para que el portal pueda calificar la hoja de respuestas con el mismo motor (`simIcfCalifica`, `simGlobal`).

```js
// docs/kit-impreso/simulacros/impreso-1/matematicas.js
const P = (m, q, o, r, e, d, g) => ({ m, q, o, r, e, d: d ?? null, g: g ?? null });
const T = (title, paras, g) => ({ title, paras, g: g ?? null });
module.exports = {
  textos: {
    // clave: T('Título', ['párrafo 1', 'párrafo 2', …], figura?)
  },
  preguntas: [
    // P(mundo, enunciado, [A, B, C, D], índice de la correcta 0–3, explicación, clave del texto?, figura?)
  ],
};
```

- `m`: id del mundo del temario (`PI_TEMARIO` en `js/courses/preicfes-temario.js`), p. ej. `'icf-ma-datos'`. Es lo que el
  informe usa para decir qué repasar.
- `q`: el enunciado. **Texto plano, sin TeX ni HTML** (se imprime tal cual): `×`, `÷`, `²`, `³`, `√`, `π`, `≤`, `≥`, `≠`,
  fracciones como `3/4`. Coma decimal (`15,2`) y miles con espacio (`38 000`). Unas 70 palabras como máximo.
- `o`: cuatro opciones cortas. Las incorrectas son **errores típicos** de un estudiante, no absurdos.
- `r`: índice de la correcta. En cada prueba, **6 veces cada letra** (A, B, C, D) y nunca tres iguales seguidas.
- `e`: explicación de una o dos frases (va en la clave del docente y en el informe de la app).
- `d`: clave de un texto de `textos` cuando la pregunta se responde con él. Las preguntas de un mismo texto van seguidas.
- `g`: figura opcional (en la pregunta o en el texto). Tipos:
  - `{ t: 'tabla', filas: [['Encabezado', '…'], ['fila', '…']] }` (la primera fila es el encabezado)
  - `{ t: 'barras', titulo, ejeY, datos: [['etiqueta', valor], …] }`
  - `{ t: 'lineas', titulo, ejeX, ejeY, series: [{ nombre, puntos: [[x, y], …] }, …] }` (hasta 3 series)
  - `{ t: 'torta', titulo, datos: [['etiqueta', porcentaje], …] }` (suman 100)
  - `{ t: 'svg', svg: '<svg viewBox="0 0 W H">…</svg>', ancho: mm }` para geometría, circuitos o montajes: solo
    `line`, `rect`, `circle`, `polygon`, `polyline`, `path` y `text`, con las clases `tr` (trazo), `fi` (relleno suave),
    `ac` (trazo de acento) y `lb` (rótulo). Sin colores propios. `ancho` entre 40 y 120.

Reglas de contenido:
- **Todo original.** No copiar ni transformar preguntas del Icfes ni de otros cuadernillos, y no decir de qué examen o año
  sale nada. Tampoco repetir las preguntas de los simulacros de la app (`js/simulacro-icf-1.js` a `-3.js`): otras
  situaciones y otros números.
- Contextos colombianos y cotidianos (tienda, transporte, barrio, colegio, campo, noticias), sin marcas reales ni personas
  reales vivas.
- Cada pregunta tiene una sola respuesta defendible; la explicación lo muestra.
- Dificultad mezclada: un tercio fácil, un tercio media, un tercio difícil, en ese orden aproximado dentro de cada bloque.
