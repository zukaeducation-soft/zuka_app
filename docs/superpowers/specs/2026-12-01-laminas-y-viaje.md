# Láminas de los mundos y viaje a la lección (2026-12-01)

Pedido: «mejora las ilustraciones de los mundos y la animación al ingresar a una lección».

## Láminas de los mundos (`js/worlds.js`, las 139)

El dibujo de cada mundo (su idea central) no cambia; cambia cómo se pinta, desde la pieza común `plateRaw`, así que la
mejora llega a todas a la vez:

- **Acento en degradado.** Lo que antes iba en un solo color usa ahora el degradado `ac-<id>` de la lámina, de cuatro
  paradas: `--plate-g0`, `--plate-ac`, `--plate-g2` y `--plate-g3` (azul, cian, turquesa y lima; en papel claro, sus
  versiones hondas). `themed()` cambia cada `stroke`/`fill` de acento por `url(#ac-<id>)`.
- **Profundidad.** Dos luces suaves (`l1`, `l2`: azul arriba a la izquierda, lima abajo a la derecha; fuerza
  `--plate-luz`) y un polvo de siete puntos a los lados (`.lam-polvo`), propio de cada lámina y siempre el mismo (sale de
  su nombre, no del azar). Nunca caen sobre la idea (x entre 44 y 116).
- **Se dibuja sola.** Los trazos continuos llevan `pathLength="1"`: la lámina grande de un mundo (y la del viaje) se dibuja
  trazo a trazo al aparecer, y en el mapa al pasar el cursor por la tarjeta, que además se acerca un poco. Con «reducir
  movimiento» sale ya dibujada.

Siguen valiendo las reglas de `tests/mundos-sobrios.test.js`: el mismo fondo para todas, cuatro colores de base y todo por
variables (por eso las paradas nuevas son variables con el acento de respaldo).

## Viaje a la lección (`js/viaje.js`)

- **Viaja el robot** (pose `cheer`), con una estela en el degradado, en lugar de la nave de líneas.
- **Siempre de noche**, en el azul profundo de la marca (también en tema claro), como la animación de la entrada.
- Estrellas en los cuatro colores de la identidad (una de cada tres) y tinta clara las demás.
- El planeta (la lámina del mundo en círculo) lleva un **aro que gira** con el degradado y un halo; al llegar el robot hay un
  **destello** y el planeta crece hasta dejar ver la lección.
- Abajo dice «Mundo N · nombre», el título de la lección y «Lección i de n».
- Dura 1.95 s (menos de dos), un toque lo salta y con «reducir movimiento» no sale, como antes.

## Pruebas

`tests/laminas-viaje.test.js`: degradado de cuatro paradas, luces y polvo en cada lámina; polvo estable y fuera del centro;
colores por tema y trazo que se dibuja; y el viaje con el robot, el aro, el destello y la estela.
