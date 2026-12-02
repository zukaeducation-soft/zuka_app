# «Cursos y lecciones» del portal sin saturar (2026-12-01)

Pedido: «mejora la vista de cursos y lecciones para que no se vea tan saturada, para el gestor, el docente y el administrador». Antes era una cuadrícula de fichas (hasta 115 en el Preicfes).

- Cada curso es una tarjeta con su avance. En el Preicfes, los componentes van en pestañas (`role="tablist"`, con su % de avance); el docente ve solo el suyo, sin pestañas.
- Dentro, una fila por mundo (`<details class="po-mundo">`): nombre, cuántas lecciones, cuántas ya hicieron todos, barra y %. Al abrirla salen sus lecciones en lista (número del curso, título, barra, n/N); tocar una abre «quién falta», como antes.
- Los cursos sin mundos (Aritmética…) se parten en tramos de seis lecciones.
- Agrupación pura en `instGrupos(mapa, n, comps)` de `js/instituciones.js` (copia en `instituciones/cuentas.js`). La pestaña elegida se recuerda en `contenidoComp`.
- Celular: la barra del mundo baja a su propio renglón y las lecciones muestran solo título y n/N.

Pruebas: `tests/portal-contenido.test.js`. Gestor, docente y administrador usan la misma vista (`vContenido` de `instituciones/portal/portal.js`).
