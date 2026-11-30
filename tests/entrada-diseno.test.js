// Pantalla de entrada a dos paneles en computador y a pantalla completa en el celular (spec 2026-11-30-entrada-diseno).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const js = read('js/cuenta.js'), s = js.slice(js.indexOf('function authScreen('), js.indexOf('function dispositivoId(')), css = read('css/acceso.css');

test('tiene la foto con la marca y, aparte, el formulario con sus ayudas', () => {
  assert.match(s, /class="auth-arte"[\s\S]*brand\/libros-estudiantes\.webp[\s\S]*class="auth-cuerpo"/);
  assert.ok(fs.existsSync(path.join(__dirname, '..', 'brand/libros-estudiantes.webp')));
  assert.match(s, /<img src="brand\/libros-estudiantes\.webp" alt=""/, 'es de adorno: sin texto alternativo');
  assert.match(s, /auth-ventajas/); assert.match(s, /¿Aún no tienes código\?/); assert.match(s, /<h1 id="auth-title" tabindex="-1">Entra a Zuka<\/h1>/);
});
test('el botón de cerrar sigue siendo el de volver a la portada', () => assert.match(s, /class="auth-cerrar" type="button" data-pz-volver aria-label="Volver a la portada de Zuka"/));
test('en computador son dos paneles y en el celular llena la pantalla, con la foto más baja si hay poco alto', () => {
  assert.match(css, /@media \(min-width: 1000px\) \{[\s\S]*?\.auth-in\.auth-acceso \{[^}]*flex-direction: row/);
  assert.match(css, /\.auth-in\.auth-acceso \{[^}]*min-height: 100%/);
  assert.match(css, /@media \(max-width: 999px\) and \(max-height: 660px\)/); assert.match(css, /@media \(max-width: 999px\) and \(max-height: 480px\)/);
  assert.match(css, /safe-area-inset-bottom/);
  assert.match(css, /justify-content: safe center/, 'si no cabe, se desplaza sin cortar arriba');
});
test('se toca bien: campo y botón de 52 px o más y letra de 16 en el campo', () => {
  assert.match(css, /\.auth-acceso \.fld input, \.auth-secreto input \{[^}]*min-height: 54px[^}]*font-size: 1[67]px/);
  assert.match(css, /\.auth-entrar \{[^}]*min-height: 54px/);
});
