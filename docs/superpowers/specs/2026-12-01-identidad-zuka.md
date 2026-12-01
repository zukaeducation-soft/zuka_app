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

## Auditoría con las reglas de ui-ux-pro-max (2026-12-01)

El usuario pidió usar la skill `ui-ux-pro-max` (github.com/nextlevelbuilder/ui-ux-pro-max-skill). Se leyeron sus guías
(`SKILL.md`, `references/quick-reference.md`, `references/pro-rules.md`) **sin instalarla ni ejecutar sus scripts**, y se
auditó la interfaz por su orden de prioridad.

| Regla | Qué se encontró | Qué se hizo |
|---|---|---|
| Contraste de texto 4.5 : 1 | El azul de marca como letra daba 4.34 sobre `--card2` en claro; el gris de apoyo, 4.21 sobre tarjetas teñidas en oscuro; la pestaña elegida del celular, 4.1; tinta oscura sobre el azul puro, 4.0 | `--brand` claro `#0061f2`; `--mute` oscuro `#a6b8d6`; pestaña elegida rellena de tinta; el `color` de Álgebra (`#2079ff`), Geometría Vectorial (`#4a7dff`) y la tinta azul de los mundos, un punto más claros (las ilustraciones conservan `#0066FF`) |
| Contraste de controles 3 : 1 | El borde de los campos de formulario daba 1.2 | `--line-ctl` por tema para `input`, `select` y `textarea` |
| Toque de 44 px | Las pestañas del Inicio medían 42 px en el celular | `min-height: 44px` |
| Respuesta al presionar | Solo los botones respondían | Tarjetas, pestañas y filas se encogen a .985 sin mover lo de alrededor |
| Foco visible | Anillo pegado al borde en tarjetas | Anillo de la marca a 3 px |
| Cifras tabulares | Los contadores bailaban al cambiar | `tabular-nums` en racha, XP, avances y cifras de los tableros |
| Movimiento con fichas comunes | Cada regla con su duración | `--mk-rapido`, `--mk-medio`, `--mk-lento`, `--mk-llega`, `--mk-sale`; al soltar vuelve más rápido de lo que llega |
| Entrada escalonada | Las tarjetas entraban todas a la vez | 40 ms por tarjeta, hasta 12 (cursos, mundos, lecciones) |
| Ritmo 4/8 | Separaciones de 14, 18, 22, 26 y 34 px en la capa | Pasaron a 12, 16, 24 y 32 |

**Robot nuevo**: `tests/robot-contraste.js` (en la página: `eval` del archivo y `await __contraste.run(idCurso)`) recorre
Inicio, Mis cursos, un curso, un mundo, Tutorías, Tienda y Perfil en claro y oscuro y lista los textos que no llegan a
4.5 : 1 (3 : 1 los grandes). Sobre un degradado mide contra su peor color; sobre una foto no mide. Queda en cero a 375 y a
1440 px con Álgebra, Preuniversitario y Preicfes. No mide el número de nivel sobre su plato (`.node-n`: se mira a ojo).

No se aplicó de la skill: sus paletas y tipografías sugeridas (manda la identidad de Zuka) ni lo que es de apps nativas.

## Platillos y láminas (2026-12-01, pedido del usuario: «también a las figuras de los mundos y a los platillos»)

Cada mundo teñía sus platillos y su lámina de un solo tono (uno todo lima, otro todo cian). Ahora son iguales en todos:

- **Platillos** (niveles, evaluación, el que va bajo la figura de un curso o componente y el de resultados): el aro es el
  degradado de la marca (`--pl-aro`), el canto su versión honda (`--pl-canto`) y el pozo azul profundo `#0c2344` (blanco en
  claro). Por hacer: número claro sobre el pozo; el que toca: pozo claro `#eaf8ff`; hecho: pozo `#082344` con la marca en
  blanco; cerrado: gris, como antes. Los platos de los días de la semana no cambian (su fuego es un estado).
- **Láminas** (`.world-art`, `.wnode-art`): fondo `#0c2a55` → `#030a14`, dibujo en `#eaf3ff` y un solo acento, cian; en tema
  claro, papel `#ffffff` → `#dcebff`, tinta `#082344` y acento azul `#0061f2`.

El tono de cada mundo (`MUNDO_TINTAS`) queda para sus rótulos y detalles.

## Las demás vistas (2026-12-01, pedido: «revisa las demás vistas… muy interactivo y profesional»)

Se recorrieron Mis cursos, Tutorías, Tienda, Perfil, Gimnasio y la lección con un robot nuevo, `tests/robot-gama.js`
(`eval` en la página y `await __gama.run(idCurso)`): lista los colores vivos que se ven y no son de la gama (de la lima al
azul) ni un estado (rojo de error, ámbar de racha y medallas). Con `{ estados: true }` lista también esos, para decidir
cuáles solo adornan.

- **Fuera de la gama no quedaba nada** tras recolorear los cursos. Lo que adornaba en dorado o rojo pasó a la gama: el
  anillo de la meta de hoy y el rayo de la experiencia (Inicio), la cabecera del calendario de la asesoría, el riel de la
  meta diaria (Perfil) y la etiqueta de ahorro (Tienda). Quedan en ámbar o rojo la racha, las estrellas y medallas del
  gimnasio, las insignias de pendientes y los errores.
- **Personaje**: por variables (`--mb`, `--mg`, `--mi`, `--me`), cuerpo cian, surcos cian hondo, antifaz y extremidades azul
  profundo y ojos lima. El dibujo no cambia.
- **Juegos dentro de la lección** (`LECCION_PALETA` y `EXPLORA_TOKENS` en `js/games/kit.js`): acento cian (azul en claro),
  apoyos turquesa y lima, y las superficies de la interfaz. Las negritas de una explicación (`--lx2`, `--lx3`) también.
- **Interacción**: las tarjetas de Tienda, Tutorías, Perfil (logros incluidos), Gimnasio y Mis cursos entran escalonadas, se
  levantan al pasar el cursor, se encogen al presionar y llevan el anillo de foco de la marca, como las del Inicio.

Los dos robots quedan vacíos a 375 y a 1440 px, en claro y oscuro. No se revisaron con robot: evaluaciones, clips, la
entrada con código, las hojas emergentes ni la portada pública.

## Portada pública, entrada con código, hojas y evaluación (2026-12-01)

Los clips no van en la app por ahora (decisión del usuario): no se revisaron.

- **Portada** (`css/presentacion.css`, `js/presentacion.js`): tenía su propia capa de azul `#0b5ed7`, lima `#a3e635` y negro
  `#07080f`. Pasó a la gama: azul `#0066ff`, lima `#78e600`, cian `#00c9ef` y azul profundo `#082344` donde iba negro
  (`--hz-tinta` incluido; `--hz-noche` no cambia). El rótulo de la franja de colegios daba 2.78 : 1 (azul sobre azul noche):
  ahora va en lima.
- **Entrada con código, hoja de racha, hoja de la evaluación, Ajustes y una evaluación en curso**: sin colores fuera de la
  gama. Único hallazgo: el rojo de relleno usado como letra daba 4.16 : 1 en claro («Reiniciar progreso», fichas marcadas
  como error); ahora usa `--bad-ink`.

Robots vacíos en claro y oscuro: portada a 1440 y 375 px; entrada, hojas, Ajustes y evaluación a 1440 px.
