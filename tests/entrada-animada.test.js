// Entrada con animación del logo y formulario interactivo (pedido del 2026-12-01, spec 2026-12-01-entrada-animada).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { loadScripts, get } = require('./load'), read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/\r\n/g, '\n');
const acc = loadScripts(['js/acceso.js']);
const toca = get(acc, 'entradaIntroToca'), pista = get(acc, 'entradaPista'), LEMA = get(acc, 'ENTRADA_LEMA'), MS = get(acc, 'ENTRADA_INTRO_MS');
const cuenta = read('js/cuenta.js'), css = read('css/acceso.css'), pz = read('js/presentacion.js');
const fn = (src, nombre) => { const i = src.indexOf(`function ${nombre}(`); assert.ok(i >= 0, nombre); return src.slice(i, src.indexOf('\nfunction ', i + 10)); };

test('el eslogan es «Te acercamos a tus sueños» y la animación dura poco', () => {
  assert.equal(LEMA, 'Te acercamos a tus sueños');
  assert.ok(MS >= 2600 && MS <= 4000, `dura ${MS} ms: alcanza a verse entera`);
});

test('la animación sale una vez por visita y nunca con «reducir movimiento»', () => {
  assert.equal(toca({ vista: false, quieto: false }), true);
  assert.equal(toca({ vista: true, quieto: false }), false, 'al volver a abrir la entrada ya no se repite');
  assert.equal(toca({ vista: false, quieto: true }), false, 'con reducir movimiento se va directo al formulario');
  assert.equal(toca({}), true);
});

test('solo «Plataforma virtual» (la portada) pide la animación; las demás entradas abren el formulario de una', () => {
  assert.match(pz, /authScreen\('codigo', '', \{ intro: true \}\)/);
  const otras = [...cuenta.matchAll(/authScreen\(([^)]*)\)/g)].map(m => m[1]).filter(a => !/^modo/.test(a));
  assert.ok(otras.length >= 3);
  for (const a of otras) assert.doesNotMatch(a, /intro/, `authScreen(${a})`);
  assert.match(cuenta, /function authScreen\(modo = 'codigo', aviso = '', opts = \{\}\)/);
  assert.match(fn(cuenta, 'authScreen'), /if \(opts\.intro\) authIntro\(el\)/);
});

test('la animación: logo, palabra y eslogan palabra por palabra; termina sola y solo entonces aparece el formulario', () => {
  const h = fn(cuenta, 'authIntroHTML');
  assert.match(h, /class="auth-anim"/); assert.match(h, /brainSVG\(\)/); assert.match(h, /WORDMARK/);
  assert.match(h, /ENTRADA_LEMA\.split\(' '\)/, 'cada palabra entra por separado');
  assert.match(h, /role="img" aria-label="Zuka\. \$\{ENTRADA_LEMA\}"/, 'el lector de pantalla la oye de una vez');
  const a = fn(cuenta, 'authIntro');
  assert.match(a, /entradaIntroToca\(/); assert.match(a, /prefers-reduced-motion: reduce/);
  assert.match(a, /panel\.inert = true/, 'mientras dura, el formulario no se alcanza');
  assert.match(a, /panel\.inert = false/); assert.match(a, /#auth-title[^\n]*focus/);
  // «Deja que termine la animación» (pedido del 2026-12-01): la cierra el final de su propia raya, no un reloj; un toque no la salta.
  assert.match(a, /addEventListener\('animationend', [^\n]*aa-llena/, 'termina cuando termina la raya');
  assert.doesNotMatch(a, /onclick = /, 'un toque no la salta');
  assert.doesNotMatch(h, /Toca para continuar/);
  assert.match(a, /setTimeout\(cierra, ENTRADA_INTRO_MS \+ 2000\)/, 'reloj de respaldo, después del final, por si el navegador no avisa');
  assert.match(h, /<i class="aa-barra" aria-hidden="true"><b><\/b><\/i>/, 'la raya es un elemento: su final se avisa en todos los navegadores');
  assert.match(a, /\['Escape', 'Enter', ' '\]\.includes\(e\.key\)/, 'con teclado se puede saltar');
  // primero se va la animación; cuando ya no se ve, entra el formulario
  const iSale = a.indexOf("classList.add('sale')"), iEntra = a.indexOf("classList.add('entra')"), iEspera = a.indexOf('ENTRADA_SALIDA_MS');
  assert.ok(iSale > 0 && iEspera > iSale && iEntra > iEspera, 'sale, espera y después entra el formulario');
  assert.match(a, /\.remove\(\)/, 'al terminar no deja nada en la página');
  assert.match(h, /style="--aa-ms:\$\{ENTRADA_INTRO_MS\}ms"/, 'la raya dura lo mismo que dice el código');
});

test('la pista del campo dice qué se está escribiendo y si ya está completo', () => {
  assert.equal(pista('').tipo, 'vacio'); assert.equal(pista('   ').tipo, 'vacio'); assert.equal(pista('').ok, false);
  const c1 = pista('abc'); assert.equal(c1.tipo, 'codigo'); assert.equal(c1.ok, false); assert.match(c1.texto, /faltan 7/i);
  const c2 = pista('abcde-fgh23'); assert.equal(c2.tipo, 'codigo'); assert.equal(c2.ok, true); assert.match(c2.texto, /completo/i);
  assert.equal(pista('ABCDEFGH23').ok, true, 'con o sin guion');
  const c3 = pista('ABCDE-FGH2O'); assert.equal(c3.ok, false); assert.match(c3.texto, /no llevan/i, 'la O y el 0 no se usan');
  const m1 = pista('ana@'); assert.equal(m1.tipo, 'correo'); assert.equal(m1.ok, false);
  const m2 = pista('ana@colegio.edu.co'); assert.equal(m2.tipo, 'correo'); assert.equal(m2.ok, true); assert.match(m2.texto, /contraseña/i);
  for (const v of ['', 'abc', 'ABCDE-FGH23', 'ana@', 'ana@colegio.edu.co']) assert.ok(pista(v).texto.length <= 70, v);
});

test('el formulario: campo con icono que cambia, pista en vivo, aviso de mayúsculas, botón con espera y eslogan en el arte', () => {
  const s = fn(cuenta, 'authScreen');
  assert.match(s, /class="auth-caja"/); assert.match(s, /class="auth-ico"/);
  assert.match(s, /class="auth-pista" id="auth-pista"/); assert.match(s, /aria-describedby="auth-pista"/);
  assert.match(s, /entradaPista\(/);
  assert.match(s, /class="auth-mayus"[^>]*hidden/); assert.match(s, /getModifierState\('CapsLock'\)/);
  assert.match(s, /class="auth-giro"/, 'el botón muestra que está entrando');
  assert.match(s, /class="auth-eslogan">\$\{ENTRADA_LEMA\}/, 'el eslogan va bajo el logo');
  assert.match(s, /name="codigo"[^>]*autocomplete="username"/, 'los gestores de contraseñas siguen funcionando');
  assert.match(s, /classList\.add\('tiembla'\)/, 'un error sacude el campo, además de decirlo');
});

test('estilos: la animación tapa la entrada, usa el degradado de la marca y calla con «reducir movimiento»', () => {
  assert.match(css, /\.auth-anim \{[^}]*position: (fixed|absolute)[^}]*z-index/);
  assert.match(css, /\.aa-lema span \{[^}]*animation:[^}]*calc\(/, 'las palabras entran escalonadas');
  assert.match(css, /\.auth-anim\.sale \{[^}]*opacity: 0/);
  assert.match(css, /\.aa-barra b \{[^}]*aa-llena var\(--aa-ms/);
  assert.match(css, /#auth\.con-anim > \.auth-acceso \{ visibility: hidden; \}/, 'mientras dura, el formulario no se ve');
  assert.match(css, /\.aa-barra[^{]*\{[^}]*var\(--grad/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{[^@]*\.auth-anim \{ display: none; \}/);
  assert.match(css, /\.auth-caja:focus-within \{/);
  assert.match(css, /@keyframes auth-tiembla/);
  assert.match(css, /\.auth-entrar\[aria-busy\] \.auth-giro \{[^}]*display: (inline-)?block/);
  assert.doesNotMatch(css, /font-weight:\s*800/);
});
