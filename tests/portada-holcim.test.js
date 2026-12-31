// Portada (spec 2026-11-28-portada-holcim): azul noche, carrusel con foto y pestañas numeradas. Desde el 2026-12-30 los títulos van en
// minúscula y las tarjetas redondas y sin borde, como en la app (capa «interfaz nueva», tests/etapa-4.test.js).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const css = fs.readFileSync(path.join(__dirname, '..', 'css/presentacion.css'), 'utf8');
const capa = css.slice(css.indexOf('/* ---- Capa Holcim'));

test('la capa existe', () => {
  assert.ok(css.indexOf('/* ---- Capa Holcim') > 0, 'falta la capa');
  assert.match(capa, /--hz-noche: #001634/); assert.match(capa, /--hz-tinta: #082344/);
});

test('barra azul noche con letras blancas y el logo con su palabra blanca', () => {
  assert.match(capa, /\.pz-bar \{[^}]*background: var\(--hz-noche\)/);
  assert.match(capa, /\.pz-nav a \{[^}]*color: #ffffff/);
  assert.match(capa, /\.pz-bar \.logo \{[^}]*color: #ffffff/);
});

test('carrusel: azul noche, foto a todo lo ancho con panel translúcido y pestañas numeradas', () => {
  assert.match(capa, /\.pz-hero \{[^}]*background-color: var\(--hz-noche\) !important/);
  assert.match(capa, /\.pz-lamina:has\(\.pz-foto\) \.pz-lam-fig \{[^}]*position: absolute; inset: 0/);
  assert.match(capa, /\.pz-lamina:has\(\.pz-foto\) \.pz-lam-txt \{[^}]*background: rgb\(0 22 52 \/ \.9\)/);
  assert.match(capa, /counter-increment: pz-pto/);
});

test('títulos sin peso 800, tarjetas con flecha y tema oscuro', () => {
  assert.doesNotMatch(capa, /font-weight:\s*(800|900)/);
  assert.match(capa, /\.pz-prog h3::after \{[^}]*content: ' →'/);
  assert.match(capa, /:root\[data-theme="dark"\] #landing \{[^}]*--hz-titulo: #ffffff/, 'tema oscuro');
});

