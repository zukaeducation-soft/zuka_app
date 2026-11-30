# Pantalla de entrada (2026-11-30)

Pedido: «mejora la interfaz de login tanto para pc como para celular, aprovecha mejor el espacio en pantalla y que sea responsiva».

- **Computador** (≥ 1000 px): ventana de dos paneles sobre la presentación: a la izquierda la foto con los libros de Zuka, la marca,
  el lema y tres ventajas; a la derecha el formulario. Con poco alto se quitan las ventajas y la introducción.
- **Celular**: llena la pantalla; foto arriba y formulario en una hoja que sube sobre ella, con «¿Aún no tienes código?» al pie. Con
  poco alto (celular pequeño o acostado) la foto se encoge; con el teclado abierto la pantalla se desplaza.
- El comportamiento no cambia: un solo campo (código o correo), contraseña al escribir un correo, errores y foco.

Pruebas: `tests/entrada-diseno.test.js`, `tests/entrada-unica.test.js`.
