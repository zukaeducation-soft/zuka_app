// Tienda con carrito tradicional y compra más fácil (pedido del 2026-12-01, spec 2026-12-01-tienda-carrito; reemplaza el
// morral de la spec 2026-11-24-tienda-viva).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const js = read('js/tienda.js'), css = read('css/tienda.css');
const fn = nombre => { const i = js.indexOf(`function ${nombre}(`); assert.ok(i >= 0, nombre); return js.slice(i, js.indexOf('\nfunction ', i + 10)); };
const limpio = get(loadScripts(['js/tienda.js']), 'carroLimpio');

test('ya no hay morral: el icono es un carrito de tienda, con sus dos ruedas', () => {
  assert.doesNotMatch(js, /morral/i); assert.doesNotMatch(css, /morral/i);
  const svg = (js.match(/const TD_CARRITO = '([^']+)'/) || [])[1] || '';
  assert.match(svg, /^<svg class="td-carrito" viewBox="0 0 24 24" aria-hidden="true">/);
  assert.equal((svg.match(/<circle/g) || []).length, 2, 'las dos ruedas');
  assert.doesNotMatch(js, /tiendaArrastra|data-lleva|Arrastra aquí/, 'tampoco se arrastra nada: se toca «Añadir»');
  assert.doesNotMatch(css, /\.llevando|data-lleva/);
});

test('el carrito siempre está a la mano: un botón arriba con la cantidad y el total', () => {
  const b = fn('tiendaCarritoBtn');
  assert.ok(b.includes('class="td-carritob$' + '{n ?')); assert.match(b, /data-carrito/); assert.match(b, /aria-expanded=/);
  assert.match(b, /TD_CARRITO/); assert.match(b, /class="td-n"/); assert.match(b, /cop\(k\.subtotal\)/);
  assert.match(b, /Tu carrito está vacío/, 'vacío también se puede enfocar y dice que está vacío');
  assert.match(fn('tiendaPinta'), /<header class="td-head"><h1 tabindex="-1">Explorar<\/h1><span class="td-carritohueco">\$\{tiendaCarritoBtn\(\)\}<\/span><\/header>/);
  assert.match(fn('tiendaRefresca'), /\.td-carritohueco[^\n]*tiendaCarritoBtn\(\)/, 'se actualiza al añadir sin redibujar la página');
  assert.match(fn('tiendaVuela'), /\.td-carritob/, 'lo añadido vuela al carrito de arriba');
});

test('añadir y quitar se entiende: «Añadir» con el carrito, «En el carrito» cuando ya está', () => {
  const b = fn('tiendaBotonIn');
  assert.match(b, /data-mas="\$\{a\.id\}">\$\{TD_CARRITO\}<span>Añadir<\/span>/);
  assert.match(b, /class="td-enc">\$\{ICON\.check\}<span>En el carrito<\/span>/);
  assert.match(b, /data-menos="\$\{a\.id\}" aria-label="Quitar \$\{esc\(a\.nombre\)\} del carrito">Quitar/);
});

test('el panel del carrito: título, cada artículo con su total, vaciar, seguir comprando e ir a pagar', () => {
  const c = fn('tiendaCarroHTML');
  for (const t of ['Tu carrito', 'Vaciar carrito', 'Seguir comprando', 'Ir a pagar', 'Subtotal']) assert.ok(c.includes(t), t);
  assert.match(c, /data-vaciar/); assert.match(c, /data-td="pedir"/); assert.match(c, /class="td-fondo" data-carrito/, 'tocar afuera lo cierra');
  assert.match(c, /role="dialog" aria-label="Tu carrito"/);
  const p = fn('tiendaPinta');
  assert.match(p, /'carrito' in d/); assert.match(p, /'vaciar' in d/);
  assert.match(p, /e\.key === 'Escape' && Tienda\.abierto/, 'Escape cierra el carrito');
});

test('el carrito se conserva al recargar y se limpia con lo que ya no existe', () => {
  const arts = [{ id: 'a', tipo: 'digital' }, { id: 'f', tipo: 'fisico' }, { id: 'h', tipo: 'asesoria' }];
  assert.equal(JSON.stringify(limpio({ a: 3, f: 4, h: 20, x: 1, z: 'n' }, arts)), JSON.stringify({ a: 1, f: 4, h: 10 }), 'lo digital va de a uno; impresos y horas, hasta diez; lo que no existe se va');
  assert.equal(JSON.stringify(limpio({ a: 0, f: -2, h: 1.7 }, arts)), JSON.stringify({ h: 1 }));
  assert.equal(JSON.stringify(limpio(null, arts)), '{}'); assert.equal(JSON.stringify(limpio('x', arts)), '{}');
  assert.match(js, /function carroGuarda\(\) \{[^}]*S\.carro = \{ \.\.\.Tienda\.carro \}; save\(\);/);
  assert.match(fn('tiendaCambia'), /carroGuarda\(\)/);
  assert.match(js, /Tienda\.carro = carroLimpio\(S\.carro, Tienda\.arts\)/, 'se recupera cuando ya llegó el catálogo');
  assert.match(fn('tiendaFuera'), /S\.carro = \{\}/, 'otra cuenta no hereda el carrito');
  assert.match(fn('tiendaPedir'), /Tienda\.carro = \{\}; carroGuarda\(\)/, 'hecho el pedido, queda vacío');
});

test('el pedido dice en qué paso va y su botón dice lo que hace', () => {
  const p = fn('tiendaPedir');
  assert.match(p, /tiendaPasos\(fis \? 2 : 3, !!fis\)/);
  assert.match(js, /const tiendaPasos = \(/); assert.match(js, /\['Carrito', 'Entrega', 'Pago'\]/);
  assert.match(p, /data-td="volver">Editar carrito/);
  assert.match(p, />Confirmar pedido</); assert.doesNotMatch(p, />Hacer pedido</);
  assert.match(fn('tiendaListo'), /tiendaPasos\(3, /);
});

test('estilos: carrito de arriba, panel a la derecha en computador y hoja abajo en celular; todo se toca bien', () => {
  assert.match(css, /\.td-carritob \{[^}]*min-height: 4[4-9]px/);
  assert.match(css, /@media \(min-width: 1000px\) \{[^@]*\.td-carro\.abierto \{[^}]*position: fixed[^}]*right:/, 'en computador el carrito abre a la derecha');
  assert.match(css, /\.td-carro\.vacio \{ display: none; \}/, 'vacío no ocupa la pantalla: queda el botón de arriba');
  assert.match(css, /\.td-fondo \{/); assert.match(css, /\.td-pasos \{/);
  assert.match(css, /\.td-quita \{[^}]*min-height: 44px/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{[^@]*\.td-carro/);
  assert.doesNotMatch(css.slice(css.indexOf('/* ---------- carrito tradicional')), /font-weight:\s*800/);
});
