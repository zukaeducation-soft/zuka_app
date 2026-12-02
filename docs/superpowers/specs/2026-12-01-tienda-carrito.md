# Tienda con carrito tradicional (2026-12-01)

Pedido: «mejora la tienda para que sea más fácil comprar tanto en el PC como en el móvil, y no uses la mochila: usa el carrito tradicional de tienda». Reemplaza el morral de `2026-11-24-tienda-viva`.

- Icono de carrito de tienda (`TD_CARRITO`, dos ruedas). Nada se arrastra: se toca «Añadir»; ya añadido dice «En el carrito» y deja «Quitar».
- Botón del carrito siempre arriba a la derecha (`tiendaCarritoBtn`, `.td-carritob`) con cantidad y total; se actualiza sin redibujar.
- Con algo adentro, barra abajo con el total e «Ir a pagar». Vacío no ocupa la pantalla.
- Panel del carrito (`role="dialog"`): a la derecha en computador, hoja desde abajo en celular (encima del menú inferior). Cada artículo con su total, subtotal, «Ir a pagar», «Seguir comprando», «Vaciar carrito». Escape o tocar afuera lo cierra.
- El carrito se guarda en `S.carro` (`carroGuarda`, `carroLimpio` quita lo que ya no existe y limita cantidades). Se borra al cerrar sesión o cambiar de cuenta (`tiendaFuera(true)`), no al abrir la app sin sesión.
- El pedido muestra en qué paso va (`tiendaPasos`: Carrito, Entrega, Pago), «Editar carrito» y «Confirmar pedido».

Pruebas: `tests/tienda-carrito.test.js`.

## Arreglos del gestor en el mismo cambio
- En la app el gestor veía dos «Inicio» (el de la app y el del panel): `#tabbar [data-tab][hidden]` ahora oculta de verdad y `body.gestor-unico` pone el del panel de primero.
- Contrato → Vigencia: «Hoy» va arriba de la barra (antes pisaba la fecha de inicio cuando el contrato acababa de empezar). Pruebas en `tests/gestor-panel.test.js`.
