# Interfaz con los colores de la marca (2026-12-01)

Pedido: el usuario pasó siete referencias (inicio en computador y celular, temas claro y oscuro, un tablero y el logo en
los dos fondos) y pidió que la interfaz se parezca: colores de la marca, letra e ilustraciones nítidas y profesionales,
y más interactiva.

## Qué cambia

Una capa nueva, `css/marca-ui.css`, la última hoja de `index.html` (y en el `SHELL` de `sw.js`). No toca las hojas viejas:
quitarla devuelve la interfaz «red».

- **Acento**: el hielo `#6fd3ff` pasa al degradado del logo. Oscuro: `--brand` cian `#2fd0f5` (enlaces, lo elegido; la menta se confundía con «correcto»),
  `--brand2` azul `#1a8cff` (lo activo del menú), `--grad` azul → cian → turquesa → verde. Claro: `--brand` azul
  `#0a5bd6`, el mismo degradado más hondo, fondo `#f5f8fc`, tinta azul marino `#0b1b3f`.
- **Botones** (`.btn`): el degradado `--grad-btn` con un brillo que cruza al pasar el cursor. Con `:where` pesan lo mismo
  que `.btn`, así que las reglas más precisas (aviso de actualización, portada) siguen mandando. Si el botón vive en algo
  con color propio (`--c`: un curso, acierto o error), una capa de ese color tapa el degradado, como antes.
  Tinta: oscura sobre el degradado claro del tema oscuro, blanca sobre el hondo del tema claro (≥ 4.8 : 1, lo prueba el test).
- **Títulos** con peso 700. **Tarjetas**: en claro, blancas con sombra suave y sin borde; en oscuro, borde fino. Las de
  curso se levantan y toman el borde con el degradado al pasar el cursor.
- **Ola de la marca** en la esquina de la tarjeta de bienvenida (se mueve despacio) y, en oscuro, abajo a la izquierda del
  menú lateral, como en las referencias. Nada se mueve con «reducir movimiento».
- **Menú lateral** (computador): activo en oscuro con fondo azul tenue, borde fino y una raya con el degradado; en claro,
  píldora verde suave. **Barra inferior** (celular): activo en el color de marca, con píldora y un pequeño salto.
- **Celular**: el inicio vuelve a llevar arriba el logo, la racha y la experiencia (como la referencia).
- **Barras de avance** con el degradado, que se llenan al aparecer.

El color de cada curso no cambia: sigue en sus tarjetas y su mapa.

## Pruebas

`tests/marca-ui.test.js`: la hoja va de última y en la caché; el degradado empieza azul y termina verde en los dos temas;
la tinta del botón se lee sobre cada color del degradado y el acento como letra sobre la tarjeta; el botón respeta `--c`
y pesa lo mismo que `.btn`; sin sombras duras ni peso 800; la ola calla con «reducir movimiento».

## Revisión independiente (corregido)

El botón «Responder» de las evaluaciones tomaba el color del mundo (ilegible en claro): ahora lleva el degradado. Diálogos,
recorrido, guía y entrada fijan `--c: var(--brand)` y salían planos: ahora llevan el degradado; la barra de acierto o error y
los diálogos de peligro conservan su color. La portada conserva sus botones en píldora. El avance de un curso o mundo conserva
su color. XP en claro más oscuro (`#0f8f4c`), ola del menú más tenue (se ve el perfil) y en el celular la experiencia no se
repite en la tarjeta de bienvenida.

## Inicio y pantalla del curso como la referencia «Fundamentos de Álgebra» (2026-12-01, segunda entrega)

El usuario pasó una octava referencia y aclaró que corresponde al **Inicio**. En computador el Inicio queda sin caja
arriba (rótulo en mayúsculas, título grande, la meta como bajada y el personaje a la derecha sobre manchas suaves de la
marca), los filtros son pestañas en caja (la elegida rellena de tinta con una raya del degradado), las tarjetas de curso
son horizontales (figura, cifras como rótulo, nombre y barra en degradado) y al final va **«Continúa aprendiendo»**
(`hmSigueHTML` en `js/inicio.js`: la lección que sigue del último curso abierto, si es suyo) con el botón en píldora y
«Ver todos mis cursos». En el celular esa tarjeta va justo después de la bienvenida. La pantalla de un curso usa el
mismo lenguaje: cabecera a lo ancho con la figura grande, mundos en tarjetas horizontales y «Continúa» al final.
`tests/curso-continuar.test.js` ya no prohíbe la tarjeta en el Inicio.

## Tarjetas de curso con el nombre completo y letra de títulos nueva (2026-12-01, tercera entrega)

El usuario mostró una captura del Inicio en computador con los nombres partidos a mitad de palabra («Preuniversita-rio»,
«Trigonometrí-a») y pidió que se vean completos en computador y en celular, con una letra y un panel más profesionales.

- **Causa**: cinco columnas angostas (mínimo de 290 px), figura de 112 px, nombre en Jost a 21 px (una letra ancha) y
  `overflow-wrap: anywhere`, que deja cortar en cualquier letra.
- **Letra**: `--display` pasa a **Plus Jakarta Sans** (la misma familia del texto, más compacta), en toda la interfaz. Jost
  sigue en los juegos y los videos, que la piden por nombre.
- **Computador**: columnas de 330 px o más (cuatro en una pantalla grande), figura de 96 px y nombre a 18.5 px. El nombre
  nunca se parte dentro de una palabra: pasa entero al renglón siguiente.
- **Celular**: una fila por curso (figura de 84 px a la izquierda, lecciones como rótulo, nombre y avance) en vez de dos
  columnas apretadas.
- **Robot** `tests/robot-nombres.js` (`eval` en la página y `__nombres.mira()`): mide cada palabra de los nombres de curso,
  mundo y lección que haya en pantalla contra el ancho de su caja; debe devolver una lista vacía. Queda vacío a 320, 375,
  768, 1024, 1280, 1612 y 1920 px.
