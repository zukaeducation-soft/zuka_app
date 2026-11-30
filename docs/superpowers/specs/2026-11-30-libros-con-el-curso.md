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

## Un libro por componente (2026-11-30)

Pedido: «en el curso de preicfes en cada componente salga su respectivo libro». Cada entrada de `PI_BLOCKS` lleva `libro` (5–9) y
`libroBloqueHTML` (`js/tienda.js`) pone su portada arriba de los mundos del componente: «Leer» con el curso pagado, «Ver muestra»
sin él; nada si el libro no está publicado o la cuenta es de un colegio. Si la tienda no cargó al entrar, `cuentaReintenta` la
vuelve a pedir. El Preuniversitario no se cambió.
