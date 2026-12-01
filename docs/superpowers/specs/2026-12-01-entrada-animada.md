# Entrada con animación del logo y formulario interactivo (2026-12-01)

Pedido: al tocar «Plataforma virtual» debe salir una animación con el logo de Zuka y el eslogan **«Te acercamos a tus
sueños»**, y después un formulario de inicio de sesión más profesional e interactivo.

## Animación

- Sale **solo** al tocar «Plataforma virtual» (o «Entrar», «Ya tengo código») en la portada: `authScreen('codigo', '', { intro: true })`
  en `js/presentacion.js`. Las demás entradas (`?entrar`, cerrar sesión, «Mi plan») abren el formulario de una.
- Una vez por visita (`authIntroVista`) y nunca con «reducir movimiento» (`entradaIntroToca`, pura, en `js/acceso.js`).
- Dura 2.4 s (`ENTRADA_INTRO_MS`): el cerebro llega con rebote y sus destellos se encienden, aparece la palabra ZUKA, el eslogan
  entra palabra por palabra («sueños» en lima) y una raya con el degradado marca cuánto falta. Fondo: el azul profundo de la marca.
- Se salta con un toque o cualquier tecla. Mientras dura, el formulario está inerte; al terminar el foco va al título y la
  capa se quita de la página. Para el lector de pantalla es una sola imagen: «Zuka. Te acercamos a tus sueños».
- No es la animación de arranque que se quitó el 2026-11-24: la app sigue abriendo de inmediato; esto solo pasa al pedir la entrada.

## Formulario

- El eslogan queda bajo el logo en el panel de la foto.
- El campo «Código o correo» lleva un icono que cambia según lo que se escribe (llave: código; sobre: correo), una marca verde
  cuando está completo y una **pista en vivo** (`entradaPista`, pura): cuántos caracteres faltan, que los códigos no llevan
  I, O, 0 ni 1, o que ya puede escribir la contraseña. La pista está enlazada al campo (`aria-describedby`, `aria-live`).
- Aviso de **mayúsculas activadas** al escribir la contraseña.
- Anillo de foco suave alrededor del campo; un error **sacude** el campo además de decirlo.
- El botón «Entrar» mueve su flecha al pasar el cursor y muestra un aro que gira mientras entra.
- Después de la animación, las partes del formulario entran una tras otra.
- Sigue siendo un solo campo (`name="codigo"`, `autocomplete="username"`): los gestores de contraseñas funcionan igual.

## Pruebas

`tests/entrada-animada.test.js` (7): eslogan y duración, una vez por visita y nunca con reducir movimiento, solo la portada la
pide, partes de la animación y cómo se salta, la pista del campo, las piezas del formulario y los estilos.
