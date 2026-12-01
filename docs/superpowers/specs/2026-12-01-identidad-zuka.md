# Identidad visual de Zuka en toda la interfaz (2026-12-01)

Pedido: el usuario pasó la tarjeta «Identidad visual de ZUKA» y pidió que **toda** la interfaz, las ilustraciones de los
cursos y los tableros sigan esos colores.

| Nombre | Color |
|---|---|
| Azul | `#0066FF` |
| Cian | `#00C9EF` |
| Turquesa | `#00C990` |
| Verde lima | `#78E600` |
| Azul profundo | `#082344` |

## Qué cambia

- **Interfaz** (`css/marca-ui.css`): `--grad` recorre los cuatro colores; en oscuro las superficies salen del azul profundo
  (`--card2: #0c2344`) y el acento es el cian; en claro la tinta es el azul profundo y el acento el azul. El logo usa la
  misma gama (`--zg0` … `--zg5`).
- **Botones**: el degradado en toda la interfaz. Ya no toman el color del curso; solo la barra de acierto o error y los
  diálogos de peligro conservan el suyo.
- **Cursos**: el `color` de los 11 cursos y su paleta de ilustración (`ART_PAL`, `js/art.js`) son tonos de la gama, cada uno
  distinto, con otro color de la marca como acento. Se distinguen por su figura, no por un color ajeno a la marca.
- **Mundos**: `MUNDO_TINTAS` (`js/app.js`) son ocho tonos de la gama, con vecinos distintos.
- **Tableros** (administración y portal de instituciones): variables `--z1` … `--z4` de `admin/aspecto.css` con la gama (una
  versión por tema: en claro son más hondas para que se lean), menú lateral en azul profundo, y las series de las gráficas
  (`BI_COL`, colores de componentes y del menú del portal) usan esas variables. Ámbar y rojo quedan solo para aviso y riesgo.

## Pruebas

`tests/marca-ui.test.js`: el degradado lleva los cuatro colores, la tinta clara es `#082344`, todo color de `ART_PAL` y de
`MUNDO_TINTAS` cae entre la lima y el azul en la rueda de color, y los tableros usan las variables de la gama.
