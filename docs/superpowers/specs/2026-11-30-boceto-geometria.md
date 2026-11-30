# Boceto a mano en Geometría (Rough.js) · 2026-11-30

Pedido del usuario: subir la calidad de las ilustraciones de las lecciones. De la lista de librerías que pasó, se eligió
**Rough.js** (SVG, ~28 KB, MIT) porque encaja con lo que ya hay (escenas SVG de Explora y de los ejercicios, anime.js) sin
frameworks ni WebGL. Es un **ensayo reversible**: si no gusta, se vuelve al trazo liso.

## Qué hace

- `js/vendor/rough.min.js` (Rough.js 4.6.6 del paquete npm `roughjs`, con su licencia arriba) y `js/boceto.js` (`BOCETO`).
- `startLesson` marca la lección con `root.dataset.leccion = l.id`. `BOCETO` observa `#overlay` y, cada vez que se redibuja
  un `svg.xd` de una lección cuyo id empieza por un prefijo de `BOCETO.prefijos` (hoy `pu-ge-`, Geometría del
  Preuniversitario: explicación Explora y ejercicios), pone encima de cada línea, polígono, rectángulo, arco y círculo su
  versión a mano (grupo `[data-rb]`, sin eventos). La original queda debajo con el trazo transparente: conserva su relleno
  suave y sus toques.
- Zonas teñidas: rayado a mano (hachure) en el color del borde, al 45 %. Rellenos opacos (tarjeta) y puntos pequeños (r < 7),
  manijas (`.xp-tok`, `.xp-halo`) y textos no se tocan. Una pieza con `data-liso` (o dentro de uno) tampoco.
- Poca aspereza (`roughness` 1, `bowing` 1) y `preserveVertices` para que las rectas se encuentren en los vértices; una
  semilla estable por pieza (clase + orden) para que arrastrar no haga temblar el dibujo. Al cambiar de tema se repinta.

## Cómo volver atrás

`BOCETO.on = false` en `js/boceto.js` (y `node tools/empaquetar.js`, subir `VERSION`). Para quitarlo del todo: borrar los dos
scripts de `index.html`, los archivos y `tests/boceto.test.js`. Para extenderlo a otro curso: añadir su prefijo a
`BOCETO.prefijos` (p. ej. `'euc-'`, `'geo-'`).

## Pruebas

`tests/boceto.test.js`: Rough.js viene con la app antes del boceto, solo se aplica a los prefijos y se apaga con la bandera,
opciones sobrias y semilla estable, y la lección dice su id. Revisado en capturas a 375 × 760 (oscuro y claro) y 1100 × 680
en `pu-ge-1`, `pu-ge-2` y `pu-ge-3`.
