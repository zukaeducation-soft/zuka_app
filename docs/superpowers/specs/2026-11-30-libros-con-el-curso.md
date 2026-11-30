# Los libros vienen con el curso (2026-11-30)

Pedido: «los libros, tanto para el preuniversitario UdeA como para el pre-ICFES, se incluyen de manera digital cuando se compra el
curso y también se pueden solicitar impresos». La página ya lo anunciaba; faltaba que la app lo cumpliera.

## Regla

- Un **pago propio y vigente** de un curso (pedido de la tienda, código o acceso dado por el administrador) abre sus libros
  digitales mientras dure. Vale también para quien ya había comprado.
- **No** los incluyen la prueba gratuita ni el acceso por contrato de una institución (decisión por defecto; cambiarla es una línea
  en `privado.libro_del_curso` y en `librosDeCurso`).
- Lo que ya se vendía aparte (paquetes de 4, libros dados desde el panel) sigue igual.

**Aplicada en producción el 2026-11-30** (comprobado: 3 cuentas con el Preuniversitario pagado leen sus 4 libros, 2 con el Preicfes
tendrán los 5 cuando se suban y publiquen; ninguna prueba gratuita los abre).

## Cómo

- Migración `20261130000001_libros_con_el_curso.sql`: `libros.curso`; libros 5–9 del Preicfes (sin páginas ni publicar);
  `privado.libro_del_curso` y `privado.puede_leer` lo comprueban. No copia filas a `libros_acceso`. Se puede correr dos veces.
- App (`js/tienda.js`): `librosDeCurso` (pura) con los accesos propios; estante en el Preuniversitario y el Preicfes; la tienda dice
  que el curso los incluye solo cuando ya hay libros legibles. Antes de la migración la app se comporta como antes.
- Panel: «Dar libros» lista todos; los del Preicfes se suben en Tienda → Libros (PDF → páginas) y ahí se publican.

## Pruebas

`tests/tienda.test.js`; la migración se probó en PGlite (17 comprobaciones: quién lee qué, política de páginas como rol
`authenticated`, repetible) contra la misma versión de `puede_leer` que tiene producción.

## Los libros de cada componente (2026-11-30)

Pedido: «en el curso de preicfes en cada componente salga su respectivo libro», y luego lo mismo en el Preuniversitario. Cada
componente (`PI_BLOCKS`, `blocks` de `preuda.js`) lleva `libros` (Preicfes uno, 5–9; Preuniversitario dos, 1–2 y 3–4) y
`libroBloqueHTML` (`js/tienda.js`) pone sus portadas arriba de los mundos: «Leer» con el curso pagado, «Ver muestra» sin él (el
lector, que al final ofrece los precios); nada si el libro no está publicado o la cuenta es de un colegio. Si la tienda no cargó al
entrar, `cuentaReintenta` la vuelve a pedir.

## Pantalla «Elige un componente» (2026-11-30)

Pedido: «quita esa opción de ver el paquete y mejora esta interfaz de este curso». Cada componente es una tarjeta (la misma pantalla
la usa el Preicfes): portada con su figura sobre un plato, avance, «Sigue: …» y «Ver mundos»; sus mundos como láminas en aro que se
tocan y abren el mundo (`compMundosHTML`, `js/escritorio.js`; fila deslizable en el celular, rejilla en computador); y al pie sus
libros (`libroBloqueHTML(b, true)`). Se quitaron el estante del curso y «Ver el paquete»; `librosHTML` queda solo para «Mis libros».
