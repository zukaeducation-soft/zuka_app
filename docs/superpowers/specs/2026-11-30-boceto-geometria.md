# Boceto a mano en Razonamiento lógico (Rough.js) · 2026-11-30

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

## Segunda parte (el mismo día): todo Razonamiento lógico y el tamaño de las figuras

Al usuario le gustó y lo pidió para todo el componente de matemáticas del Preuniversitario (Razonamiento lógico, 16 mundos:
`BOCETO.prefijos`). También mostró una explicación de `pu-ge-2` en computador con la figura diminuta en el centro de un lienzo
enorme, y dijo que en el celular pasaba lo mismo.

- **Encuadre de las explicaciones por momentos** (`XPD.dibujo` con `p.momentos`, envuelta por `js/boceto.js`): al montar se
  dibujan en una capa invisible todos los momentos, se mide la caja que ocupan y el viewBox pasa a ser esa caja con margen
  (`BOCETO.marco`: centrada, sin acercar más de ×2.2, nunca más alta que 1.15 veces su ancho). Como la caja es la de todos los
  momentos, la cámara no se mueve durante la explicación. El trazo a mano se adelgaza en la raíz del acercamiento.
- En celular el lienzo va a todo el ancho (alto máximo: media pantalla). En computador, `css/escritorio.css` deja que una
  explicación encuadrada (`[data-zoom]`) llegue a 2/5 del alto de la ventana (`--xp-wz`), el tope que ya fija
  `tests/escritorio.test.js`; las demás escenas siguen con 1/3.
- Los ejercicios y «Tu turno» no se encuadran: su espacio vacío es para que la figura crezca al arrastrar. Se probó primero
  acercarlos con un transform de CSS y las manijas quedaban enormes y la figura se salía al crecer; se descartó.
- Revisado con capturas a 375 × 760, 820 × 1180 y 1440 × 820 (`pu-ge-2`, `pu-ge-4`, `pu-gr-1`, `pu-es-1`, `pu-ar-1`,
  `pu-pr-1`, `pu-co-1`): en `pu-ge-2` la figura pasó de unos 120 px a unos 330 px en celular.

## Tercera parte: Matemáticas del Preicfes

Pedido del usuario: el mismo estilo en Matemáticas del Preicfes. `BOCETO.prefijos` suma `icf-ma-` (sus 15 mundos); los demás
componentes del Preicfes no cambian (la prueba lo comprueba con los ids de cada archivo). Sus explicaciones usan sobre todo la
escena `dibujo`, así que el encuadre también les sirve. En el plano cartesiano las rejillas onduladas se veían descuidadas:
las líneas finas de apoyo (grosor ≤ 1.3: rejillas, ejes delgados, cotas) van casi rectas (`roughness` 0.5, `bowing` 0.25).
Revisado en `icf-ma-forma-1`, `-espacio-1`, `-curvas-1`, `-curvas-2`, `-datos-1` y un ejercicio de `-forma-2`, en los tres tamaños.

## Cuarta parte: Ciencias del Preicfes

`BOCETO.prefijos` suma `icf-cn-` (sus 14 mundos). Las ilustraciones realistas de `XLAB` (`<g class="xlab">`, las «fotos» de
«Desde cero» que el usuario prefiere) no se tocan aunque lleven piezas `XPK` dentro. El rayado de las zonas teñidas va casi
sin temblor (`roughness` 0.5) para que no se salga de la figura (se veía en las barras de energía). Revisado en
`icf-cn-energia-1`, `-ondas-1`, `-celula-1`, `-celula-2` y `-electrico-1` en los tres tamaños.
