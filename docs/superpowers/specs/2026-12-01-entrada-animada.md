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

## Segunda entrega (2026-12-01): la animación termina sola y el login es minimalista

Pedido: «deja que termine la animación y después muestras el formulario de login; quita la imagen de los estudiantes del
login y coloca el logo y un formulario más minimalista».

- **La animación termina sola.** Dura 3.2 s (`ENTRADA_INTRO_MS`) y la cierra el final de su propia raya (`animationend` de
  `aa-llena`), no un reloj: si el equipo va lento, no se corta. Hay un reloj de respaldo 2 s después. Un toque ya no la salta
  (se quitó «Toca para continuar»); con teclado, Escape, Entrar o espacio.
- **Después, el formulario.** Al terminar, la animación se desvanece (`ENTRADA_SALIDA_MS`, 0.52 s) con el formulario todavía
  oculto; solo cuando se quitó de la página aparece la tarjeta y sus partes entran una tras otra. Medido en el navegador:
  eslogan completo a los 2.2 s, raya a los 3.4 s, formulario visible a los 3.9 s.
- **Login sin foto.** Se fueron la foto de los estudiantes, el lema largo y la lista de ventajas. Queda una sola tarjeta: el
  logo con el eslogan debajo, «Entra a Zuka», el campo, el botón y una línea «¿Aún no tienes código? Pide uno de prueba». En el
  celular llena la pantalla; en computador es una tarjeta de 440 px centrada sobre la portada, con una raya del degradado
  arriba como único adorno.
- **Velo liso.** El velo sobre la portada llevaba desenfoque (`backdrop-filter`) y, con el zoom de la portada, el navegador
  pintaba la página de atrás repetida y al revés. Ahora es un velo liso en azul profundo.

`tests/entrada-diseno.test.js` se reescribió para este diseño (antes exigía la foto y los dos paneles).
