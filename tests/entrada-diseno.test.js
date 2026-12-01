// Pantalla de entrada minimalista: el logo, el eslogan y el formulario en una sola tarjeta, sin foto (pedido del 2026-12-01,
// spec 2026-12-01-entrada-animada; reemplaza los dos paneles con foto de la spec 2026-11-30-entrada-diseno).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/\r\n/g, '\n');
const js = read('js/cuenta.js'), s = js.slice(js.indexOf('function authScreen('), js.indexOf('function dispositivoId(')), css = read('css/acceso.css');

test('sin foto: el logo con el eslogan, el título y el formulario, en ese orden y en una sola columna', () => {
  assert.doesNotMatch(s, /<img/, 'la entrada ya no lleva la foto de los estudiantes');
  assert.doesNotMatch(s, /auth-arte|auth-ventajas|auth-lema/);
  assert.doesNotMatch(css, /\.auth-arte|\.auth-ventajas|\.auth-lema/, 'ni sus estilos');
  assert.match(s, /class="auth-cuerpo">\s*<div class="auth-brand">\$\{zukaWord\(\)\}<p class="auth-eslogan">\$\{ENTRADA_LEMA\}<\/p><\/div>\s*<h1 id="auth-title" tabindex="-1">Entra a Zuka<\/h1>/);
  assert.match(s, /<form class="acct-form" novalidate>/);
  assert.match(s, /¿Aún no tienes código\?/);
});
test('minimalista: una sola ayuda bajo el formulario, como enlace y no como caja', () => {
  assert.match(s, /class="auth-guest"/); assert.match(s, /class="auth-pedir"/);
  assert.doesNotMatch(s, /waBoton\(/, 'el botón grande de WhatsApp se fue de la entrada');
  assert.doesNotMatch(s, /auth-intro/, 'sin párrafo de introducción: el campo ya dice qué va');
});
test('el botón de cerrar sigue siendo el de volver a la portada', () => assert.match(s, /class="auth-cerrar" type="button" data-pz-volver aria-label="Volver a la portada de Zuka"/));
test('en computador es una tarjeta angosta y centrada; en el celular llena la pantalla', () => {
  assert.match(css, /\.auth-in\.auth-acceso \{[^}]*max-width: 440px[^}]*min-height: 100%/);
  assert.match(css, /@media \(min-width: 1000px\) \{[\s\S]*?\.auth-in\.auth-acceso \{[^}]*width: min\(440px, 100%\)[^}]*border-radius: 2\dpx/);
  assert.doesNotMatch(css, /\.auth-in\.auth-acceso \{[^}]*flex-direction: row/, 'ya no son dos paneles');
  assert.match(css, /@media \(max-width: 999px\) and \(max-height: 660px\)/); assert.match(css, /@media \(max-width: 999px\) and \(max-height: 480px\)/);
  assert.match(css, /safe-area-inset-bottom/); assert.match(css, /safe-area-inset-top/);
  assert.match(css, /justify-content: safe center/, 'si no cabe, se desplaza sin cortar arriba');
  assert.match(css, /\.auth-brand \.logo \{[^}]*height: 4\dpx/, 'el logo se ve grande arriba');
  assert.match(css, /#auth:has\(> \.auth-acceso\) \{[^}]*backdrop-filter: none/, 'velo liso: el desenfoque con zoom repetía la portada al revés');
});
test('se toca bien: campo y botón de 52 px o más y letra de 16 en el campo', () => {
  assert.match(css, /\.auth-acceso \.fld input, \.auth-secreto input \{[^}]*min-height: 54px[^}]*font-size: 1[67]px/);
  assert.match(css, /\.auth-entrar \{[^}]*min-height: 54px/);
  assert.match(css, /\.auth-pedir \{[^}]*min-height: 44px/);
});
