// Arranque rápido (specs 2026-11-24-arranque-rapido y 2026-11-26-arranque-liviano): la app publicada no carga sus
// scripts sueltos sino en paquetes. Al abrir pide solo el ARRANQUE (núcleo y datos de los cursos); los juegos y las
// explicaciones van en un paquete por curso y uno común, que js/carga.js pide al abrir la primera lección. El nombre de
// cada paquete lleva la huella de su contenido y el service worker conserva los que no cambian entre versiones.
// index.html conserva la lista (dentro de <template id="fuentes">, que no se carga sola) y en localhost se cargan sueltos.
// Los paquetes se arman con «node tools/empaquetar.js» y tienen que estar al día.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { ROOT } = require('./load');
const { fuentes, plan, empaqueta, textoLista, textoSW, esDiferido, esDato, esExtra, grupoDeDato, revisaCarga, EN_ARRANQUE, PARTES, DIR, LISTA, huella } = require('../tools/empaquetar');
const { carga: cargaEnNode, declara } = require('../tools/juegos-en-uso');

const lee = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n?/g, '\n');
const html = lee('index.html');
const plantilla = html.match(/<template id="fuentes">([\s\S]*?)<\/template>/);
const { archivos, lista } = empaqueta();
const P = plan();
const COMUN = [lista.comun].flat();   // el común, como un curso grande, puede venir en trozos
const JUEGOS = [...COMUN, ...Object.values(lista.cursos).flat()];   // juegos y explicaciones
const DATOS = [...new Set(Object.values(lista.datos))];   // contenido de los cursos
const DIFERIDOS = [...JUEGOS, ...DATOS];
const dentroDe = f => [...lee(f).matchAll(/^\/\/#archivo (\S+)/gm)].map(m => m[1]);

test('los paquetes están al día con los archivos de js/ (si falla: node tools/empaquetar.js)', () => {
  for (const [f, txt] of Object.entries(archivos)) {
    assert.ok(fs.existsSync(path.join(ROOT, f)), `falta ${f}: corre node tools/empaquetar.js`);
    assert.ok(lee(f) === txt, `${f} quedó viejo: corre node tools/empaquetar.js`);
  }
  assert.ok(lee(LISTA) === textoLista(lista), `${LISTA} quedó vieja: corre node tools/empaquetar.js`);
  assert.ok(lee('sw.js') === textoSW(lee('sw.js'), lista), 'la lista de paquetes de sw.js quedó vieja: corre node tools/empaquetar.js');
  const sobran = fs.readdirSync(path.join(ROOT, DIR)).filter(f => f !== 'lista.js' && !archivos[`${DIR}/${f}`]);
  assert.deepEqual(sobran, [], 'paquetes viejos en js/paquetes: corre node tools/empaquetar.js');
});

test('cada script propio de index.html va en un paquete, una sola vez; el arranque, en el mismo orden', () => {
  const todos = Object.keys(archivos).flatMap(dentroDe);
  // Solo se repite lo que retoca a cualquier curso (sin-escribir.js): va en el paquete de datos de cada uno.
  const repetidos = [...new Set(todos.filter((f, i) => todos.indexOf(f) !== i))];
  assert.deepEqual(repetidos.filter(f => grupoDeDato(f) !== '*'), [], 'un archivo repetido');
  // Los retos de gimnasio y los simulacros no viajan como archivos sino convertidos en datos (ZUKA_EXTRA), por curso.
  assert.equal([...new Set(todos)].sort().join('\n'), fuentes().filter(f => !esExtra(f)).sort().join('\n'));
  assert.equal(lista.arranque.flatMap(dentroDe).join('\n'), fuentes().filter(f => !esDiferido(f) && !esDato(f) && !esExtra(f)).join('\n'));
  assert.deepEqual(lista.arranque.flatMap(f => [...lee(f).matchAll(/^\/\/#esqueleto (\S+)/gm)].map(m => m[1])).sort(), ['cursos', 'parciales', 'retos', 'simulacros'], 'cada esqueleto va una vez, en el arranque');
  assert.equal(lista.arranque.length, PARTES);
  assert.ok(todos.length > 600);
  // Dentro de cada paquete diferido se conserva el orden de index.html (un kit va antes que quien lo usa).
  const pos = Object.fromEntries(fuentes().map((f, i) => [f, i]));
  for (const f of DIFERIDOS) { const d = dentroDe(f).map(x => pos[x]); assert.deepEqual(d, [...d].sort((a, b) => a - b), f); }
  for (const f of DATOS) assert.ok(dentroDe(f).every(esDato) && !dentroDe(f).some(esDiferido), f);
});

test('el nombre de cada paquete lleva la huella de su contenido: si nada cambia, el nombre no cambia', () => {
  for (const [f, txt] of Object.entries(archivos)) {
    assert.match(f, /^js\/paquetes\/zuka-(d-)?[a-z0-9]+\.[0-9a-f]{10}\.js$/);
    assert.ok(f.endsWith(`.${huella(txt)}.js`), f);
  }
  assert.notEqual(huella('a'), huella('b'));
  assert.equal(Object.keys(empaqueta().archivos).join(), Object.keys(archivos).join(), 'empaquetar dos veces da los mismos nombres');
});

test('cada paquete es JavaScript válido', () => {
  for (const f of Object.keys(archivos)) assert.doesNotThrow(() => new vm.Script(lee(f), { filename: f }));
});

test('ningún archivo empieza con «use strict» (en un paquete cambiaría el modo de los que le siguen)', () => {
  for (const f of fuentes()) assert.ok(!/^\s*(\/\/[^\n]*\n\s*)*['"]use strict['"]/.test(lee(f)), f);
});

test('ningún script de la app se carga solo: todos están dentro de la plantilla; fuera, solo la lista de paquetes', () => {
  assert.ok(plantilla, 'falta <template id="fuentes">');
  const fuera = html.replace(plantilla[0], '');
  assert.deepEqual([...fuera.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map(m => m[1]), [LISTA]);
  assert.ok(fuera.indexOf(`<script src="${LISTA}">`) < fuera.indexOf('<script>'), 'la lista va antes del script que la lee');
  assert.ok([...plantilla[1].matchAll(/<script/g)].length === fuentes().length + 3, 'en la plantilla van los scripts propios y las tres librerías');
  assert.equal(fuentes()[fuentes().length - 1], 'js/carga.js', 'js/carga.js va de último: envuelve funciones que ya existen');
});

// ---- service worker ----
function sw({ guardado = {}, falla = () => false } = {}) {
  const listeners = {}, pedidos = [], borrados = [], borradas = [];
  const cacheDe = nombre => ({
    addAll: async l => { pedidos.push(...l.map(u => [nombre, u])); },
    add: async u => { if (falla(u)) throw new Error('sin red'); pedidos.push([nombre, u]); },
    match: async req => ((guardado[nombre] || []).includes(typeof req === 'string' ? req : new URL(req.url).pathname.slice(1)) ? 'COPIA' : undefined),
    put: async req => { pedidos.push([nombre, new URL(req.url).pathname.slice(1)]); },
    keys: async () => (guardado[nombre] || []).map(u => ({ url: `https://zuka.example/${u}` })),
    delete: async k => { borrados.push([nombre, new URL(k.url).pathname.slice(1)]); },
  });
  const self = { addEventListener: (t, fn) => { listeners[t] = fn; }, location: { origin: 'https://zuka.example', search: '' }, clients: { claim: async () => {} } };
  const ctx = vm.createContext({
    self, URL, console, setTimeout, clearTimeout, Response: { error: () => 'ERROR' },
    caches: { open: async n => cacheDe(n), match: async () => undefined, keys: async () => Object.keys(guardado), delete: async k => { borradas.push(k); } },
    fetch: async () => ({ ok: true, clone: () => ({}), red: true }),
  });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8'), ctx, { filename: 'sw.js' });
  const corre = async (tipo, ev = {}) => { let p; listeners[tipo]({ ...ev, waitUntil: x => { p = x; } }); await p; };
  return { ctx, listeners, pedidos, borrados, borradas, corre, v: n => vm.runInContext(n, ctx) };
}

test('SW: la lista de paquetes de sw.js es la de la página, y el shell ya no lleva scripts sueltos', () => {
  const s = sw();
  assert.deepEqual([...s.v('ARRANQUE')], lista.arranque);
  assert.deepEqual([...s.v('DIFERIDOS')], JUEGOS);
  assert.deepEqual([...s.v('DATOS')], DATOS);
  const shell = s.v('SHELL');
  assert.ok(shell.includes(LISTA), 'la lista de paquetes va con cada versión');
  assert.ok(shell.length < 60, `el shell tiene ${shell.length} archivos: debe ser corto para instalarse rápido`);
  assert.ok(!shell.some(f => /^js\/(?!paquetes\/lista\.js$)/.test(f)), 'un script suelto o un paquete en el shell: los paquetes van en su caché');
});

test('SW: al instalar guarda el arranque y los juegos en su propia caché; de una versión a otra solo baja los que cambiaron', async () => {
  const nuevo = sw();
  await nuevo.corre('install');
  const enPaq = nuevo.pedidos.filter(([c]) => c === nuevo.v('PAQUETES')).map(x => x[1]);
  assert.deepEqual(enPaq.sort(), [...lista.arranque, ...JUEGOS].sort(), 'el contenido de los cursos no se baja al instalar');
  // Segunda versión: ya estaban todos menos uno.
  const quedan = [...lista.arranque, ...JUEGOS].filter(f => f !== lista.cursos.trig);
  const otra = sw({ guardado: { 'zuka-paquetes-v1': quedan } });
  await otra.corre('install');
  assert.deepEqual(otra.pedidos.filter(([c]) => c === 'zuka-paquetes-v1').map(x => x[1]), [lista.cursos.trig]);
});

test('SW: al actualizar se baja el contenido nuevo de los cursos que ya estaban en el celular, y solo de esos', async () => {
  const guardado = { 'zuka-paquetes-v1': [...lista.arranque, ...JUEGOS, 'js/paquetes/zuka-d-trig.0000000000.js', lista.datos.calc] };
  const s = sw({ guardado });
  await s.corre('install');
  assert.deepEqual(s.pedidos.filter(([c]) => c === 'zuka-paquetes-v1').map(x => x[1]), [lista.datos.trig], 'el de Cálculo no cambió y los demás nunca se abrieron');
  // Si no llega, la versión no se instala (se reintenta luego): activarla borraría la copia y ese curso dejaría de abrir sin conexión.
  await assert.rejects(sw({ guardado, falla: u => u === lista.datos.trig }).corre('install'));
});

test('SW: la lista pedida «a la red» no sale de la caché: así la página sabe que hay una versión publicada nueva', () => {
  const s = sw({ guardado: { 'zuka-v1': [LISTA] } });
  const intercepta = url => { let si = false; s.listeners.fetch({ request: { url, method: 'GET', mode: 'cors', headers: { has: () => false } }, respondWith: () => { si = true; }, waitUntil() {} }); return si; };
  assert.equal(intercepta(`https://zuka.example/${LISTA}?red=123`), false);
  assert.equal(intercepta(`https://zuka.example/${LISTA}`), true);
});

test('SW: al activarse conserva el contenido de curso que sigue vigente y suelta el viejo', async () => {
  const viejo = 'js/paquetes/zuka-d-algebra.0123456789.js';
  const s = sw({ guardado: { 'zuka-paquetes-v1': [lista.datos.algebra, lista.datos.preicfes, viejo] } });
  await s.corre('activate');
  assert.deepEqual(s.borrados, [['zuka-paquetes-v1', viejo]]);
});

test('SW: un paquete diferido que no llega no detiene la instalación; uno del arranque, sí', async () => {
  await assert.doesNotReject(sw({ falla: u => u === lista.cursos.preuda }).corre('install'));
  await assert.rejects(sw({ falla: u => u === lista.arranque[2] }).corre('install'));
});

test('SW: al activarse borra las cachés de versiones viejas, conserva la de paquetes y suelta solo los paquetes que ya no usa', async () => {
  const viejo = 'js/paquetes/zuka-comun.0123456789.js';
  const s = sw({ guardado: { 'zuka-v1': [], 'zuka-paquetes-v1': [lista.arranque[0], COMUN[0], viejo], 'zuka-voz-v2': [], 'zuka-cdn-v1': [] } });
  await s.corre('activate');
  assert.deepEqual(s.borradas, ['zuka-v1']);
  assert.deepEqual(s.borrados, [['zuka-paquetes-v1', viejo]]);
});

test('SW: un paquete se sirve de su caché sin tocar la red, y si no está se pide y se guarda ahí', async () => {
  const pide = async (s, url) => { let r; s.listeners.fetch({ request: { url, method: 'GET', mode: 'no-cors', headers: { has: () => false } }, respondWith: p => { r = p; }, waitUntil() {} }); return r; };
  const con = sw({ guardado: { 'zuka-paquetes-v1': [COMUN[0]] } });
  assert.equal(await pide(con, `https://zuka.example/${COMUN[0]}`), 'COPIA');
  const sin = sw();
  assert.equal((await pide(sin, `https://zuka.example/${lista.cursos.algebra}`)).red, true);
  assert.deepEqual(sin.pedidos, [['zuka-paquetes-v1', lista.cursos.algebra]]);
  assert.equal(sin.v('esPaquete')('/js/paquetes/lista.js'), false, 'la lista no lleva huella: va con la versión');
});

test('Vercel: los paquetes con huella se guardan para siempre en el navegador; la lista, no', () => {
  const reglas = JSON.parse(lee('vercel.json')).headers.map(h => ({ re: new RegExp('^' + h.source + '$'), h: h.headers }));
  const cache = ruta => reglas.filter(r => r.re.test(ruta)).flatMap(r => r.h).filter(h => h.key === 'Cache-Control').map(h => h.value).pop();
  for (const f of Object.keys(archivos)) assert.match(cache('/' + f) || '', /immutable/, f);
  assert.equal(cache('/' + LISTA), 'no-cache', 'la lista se revalida siempre: no puede quedar una vieja con un index.html nuevo');
});

// ---- la página ----
// Los dos scripts de arranque de index.html (el de <head> y el cargador del final), corridos con una página de mentira.
function carga({ hostname, search = '', paquetes = lista }) {
  const puestos = [];
  const scripts = [...plantilla[1].matchAll(/<script defer src="([^"]+)"(?: integrity="([^"]+)")?/g)]
    .map(m => ({ getAttribute: a => (a === 'src' ? m[1] : a === 'integrity' ? m[2] || null : null) }));
  const document = {
    documentElement: { dataset: {} },
    getElementById: () => ({ content: { querySelectorAll: () => scripts } }),
    createElement: tag => ({ tag, style: {}, setAttribute() {}, addEventListener() {}, appendChild() {} }),
    head: { appendChild: s => puestos.push(s) }, body: { appendChild: d => { document.aviso = d; } },
  };
  const window = paquetes ? { ZUKA_PAQUETES: paquetes } : {}, guarda = { getItem: () => null, setItem() {} };
  const ctx = vm.createContext({
    document, window, location: { hostname, search, reload() {} }, localStorage: guarda, sessionStorage: guarda,
    matchMedia: () => ({ matches: false }), JSON,
  });
  const enLinea = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  vm.runInContext(enLinea[0], ctx);
  vm.runInContext(enLinea[enLinea.length - 1], ctx);
  return { scripts: puestos.filter(e => e.tag === 'script'), enlaces: puestos.filter(e => e.tag === 'link'), document, window };
}

test('publicada: tres librerías con su huella y los paquetes del arranque, en orden y sin async; ningún paquete de juegos', () => {
  const { scripts } = carga({ hostname: 'zuka.example' });
  assert.equal(scripts.length, 3 + PARTES);
  assert.ok(scripts.slice(0, 3).every(s => /^https:/.test(s.src) && /^sha384-/.test(s.integrity) && s.crossOrigin === 'anonymous'));
  assert.equal(scripts.slice(3).map(s => s.src).join(' '), lista.arranque.join(' '));
  assert.ok(scripts.every(s => s.async === false), 'async = false: se ejecutan en el orden de la lista');
  assert.ok(!scripts.some(s => DIFERIDOS.includes(s.src)));
});

test('publicada: los paquetes del arranque se piden desde el <head> (preload), sin esperar a las hojas de estilo', () => {
  const { enlaces } = carga({ hostname: 'zuka.example' });
  assert.equal(enlaces.filter(l => l.rel === 'preload' && l.as === 'script').map(l => l.href).join(' '), lista.arranque.join(' '));
  assert.equal(carga({ hostname: 'localhost' }).enlaces.filter(l => l.rel === 'preload').length, 0, 'en localhost no se piden');
});

test('la letra de Google no frena el primer pintado: la pide el script, no una etiqueta <link>', () => {
  assert.ok(!/<link rel="stylesheet" href="https:\/\/fonts\.googleapis/.test(html));
  const hoja = carga({ hostname: 'zuka.example' }).enlaces.filter(l => l.rel === 'stylesheet');
  assert.equal(hoja.length, 1);
  assert.match(hoja[0].href, /^https:\/\/fonts\.googleapis\.com\/css2\?family=Plus\+Jakarta\+Sans.*Jost.*display=swap$/);
});

test('en localhost se cargan los archivos sueltos; con «?paquetes», los paquetes', () => {
  const sueltos = carga({ hostname: 'localhost' }).scripts;
  assert.equal(sueltos.length, fuentes().length + 3);
  assert.equal(sueltos.slice(3).map(s => s.src).join('\n'), fuentes().join('\n'));
  assert.equal(carga({ hostname: 'localhost', search: '?paquetes' }).scripts.length, 3 + PARTES);
  assert.equal(carga({ hostname: 'localhost', search: '?v=2&paquetes' }).scripts.length, 3 + PARTES);
  assert.equal(carga({ hostname: 'zuka.localhost' }).scripts.length, 3 + PARTES, 'zuka.localhost prueba lo publicado');
  assert.equal(carga({ hostname: '[::1]' }).scripts.length, fuentes().length + 3);
});

test('si un paquete no llega, o no llega la lista, la app lo dice y ofrece reintentar (una librería externa que falla no la detiene)', () => {
  const { scripts, document, window } = carga({ hostname: 'zuka.example' });
  assert.equal(scripts[0].onerror, undefined);
  assert.equal(document.aviso, undefined);
  scripts[4].onerror();
  assert.equal(document.aviso.id, 'sin-cargar');
  assert.equal(window.zukaSinCargar, true);
  const sinLista = carga({ hostname: 'zuka.example', paquetes: null });
  assert.equal(sinLista.document.aviso.id, 'sin-cargar');
  assert.equal(carga({ hostname: 'localhost', paquetes: null }).document.aviso, undefined, 'en localhost la lista no hace falta');
});

// ---- el reparto ----
const KB = l => l.reduce((n, f) => n + archivos[f].length, 0) / 1024;

test('el arranque pesa la sexta parte que antes (9.75 MB): sin juegos, sin explicaciones y sin el contenido de los cursos', () => {
  // 2026-11-30: de 6053 a 1555 KB al sacar el contenido de los cursos, los retos y los simulacros. Un mundo nuevo suma
  // al arranque solo su esqueleto (3 a 8 KB): si esto falla, algo con contenido volvió a quedarse en el arranque.
  // 2026-12-04: tope de 1750 a 1800 KB por interfaz (figuras de los componentes del Preicfes y su pantalla), no por contenido.
  // 2026-12-07: tope de 1800 a 1900 KB: entran dos cursos nuevos (Álgebra Lineal y Cálculo Integral) con su esqueleto y 10 láminas.
  // 2026-12-30: 1920 por la pantalla Practicar (interfaz); el sendero de cursos y la nave salen en las etapas 2 y 3.
  // 2026-12-30: tope de 1900 a 1950 KB: «Comprobar» en las explicaciones de Aritmética (motor de Explora, unos 7 KB), no contenido.
  assert.ok(KB(lista.arranque) < 1950, `el arranque pesa ${KB(lista.arranque).toFixed(0)} KB`);
  const dentro = lista.arranque.flatMap(dentroDe);
  assert.deepEqual(dentro.filter(f => f.startsWith('js/games/') || /^js\/explora/.test(f)).sort(), [...EN_ARRANQUE].sort());
  assert.deepEqual(dentro.filter(f => f.startsWith('js/courses/') || f === 'js/data.js' || /^js\/alg-practica/.test(f)), ['js/courses/preicfes-base.js'], 'el contenido de los cursos va en sus paquetes de datos');
  assert.deepEqual(P.arranque.filter(f => /^js\/(gimnasio-|simulacro-icf-)/.test(f)), [], 'los retos y los simulacros van con su curso');
  const esq = P.esqueletos.reduce((n, e) => n + e.txt.length, 0);
  // 2026-12-07: de 480 a 540 KB por los esqueletos de Álgebra Lineal (37 lecciones) y Cálculo Integral.
  assert.ok(esq < 540 * 1024, `los esqueletos pesan ${(esq / 1024).toFixed(0)} KB`);
  assert.ok(KB(JUEGOS) > 2500 && KB(DATOS) > 2500, 'casi no quedó nada diferido');
});

test('hay un paquete de juegos por curso y uno común, y uno de datos por curso; ninguno desmedido', () => {
  for (const c of ['algebra', 'trig', 'calc', 'preuda', 'preicfes']) { assert.ok(lista.cursos[c], c); assert.match(lista.datos[c], new RegExp(`zuka-d-${c}\\.`)); }
  assert.ok(lista.comun);
  for (const f of JUEGOS) assert.ok(archivos[f].length < 1024 * 1024, `${f}: ${(archivos[f].length / 1024).toFixed(0)} KB`);
  // El contenido de un curso se baja una vez, al abrirlo. Si un curso llega al tope, partir sus datos por componente.
  for (const f of DATOS) assert.ok(archivos[f].length < 3072 * 1024, `${f}: ${(archivos[f].length / 1024).toFixed(0)} KB`);
  assert.ok(KB(COMUN) < KB(JUEGOS) / 3, 'casi todo cayó en el común: el reparto por curso no está sirviendo');
  // Los cursos pequeños que define data.js comparten un paquete de datos; Álgebra Lineal (2026-12-07) ya tiene el suyo.
  assert.match(lista.datos.fis, /zuka-d-otros\./);
  assert.match(lista.datos.lin, /zuka-d-lin\./);
});

test('un archivo de datos, de retos o de juegos que falle al cargarse en Node detiene la herramienta', () => {
  for (const f of ['js/gimnasio-nuevo.js', 'js/simulacro-icf-9.js', 'js/courses/preicfes-nuevo.js', 'js/games/nuevo.js']) {
    assert.throws(() => revisaCarga([`${f}: x is not defined`]), e => e.message.includes(f), f);
  }
  assert.doesNotThrow(() => revisaCarga(['js/app.js: no hay página']), 'app.js arranca la interfaz: en Node no hay página');
});

test('cada archivo de js/courses/ tiene curso: uno nuevo que no encaje detiene la herramienta', () => {
  assert.equal(grupoDeDato('js/courses/preuda-l-nuevo.js'), 'preuda');
  assert.equal(grupoDeDato('js/alg-practica-9.js'), 'algebra');
  assert.equal(grupoDeDato('js/courses/vectorial-geo-24.js'), 'geo');
  assert.equal(grupoDeDato('js/courses/euclidiana-areas.js'), 'euc');
  assert.equal(grupoDeDato('js/courses/preicfes-lc-inferir.js'), 'preicfes', 'un mundo nuevo se reparte solo');
  assert.ok(esExtra('js/gimnasio-icf-nuevo.js') && esExtra('js/gimnasio-retos.js') && esExtra('js/simulacro-icf-9.js'));
  assert.ok(!esExtra('js/gimnasio.js') && !esExtra('js/simulacros-icf.js') && !esExtra('js/simulacros.js'), 'los motores se quedan en el arranque');
  assert.equal(grupoDeDato('js/courses/sin-escribir.js'), '*');
  assert.equal(grupoDeDato('js/data.js'), 'otros');
  assert.equal(grupoDeDato('js/courses/preicfes-base.js'), null, 'ICF se queda en el arranque: lo usan los retos de gimnasio');
  assert.equal(grupoDeDato('js/app.js'), null);
  assert.throws(() => grupoDeDato('js/courses/quimica.js'), /De qué curso es/);
});

// Carga en Node lo que la página tendría: el arranque archivo por archivo (con el esqueleto en su sitio) y después lo
// que se pida. Devuelve el contexto y los errores de carga.
function pagina(...despues) {
  const c = cargaEnNode([], () => false), fallos = [];
  const corre = (txt, nombre) => { try { vm.runInContext(txt, c.ctx, { filename: nombre }); } catch (e) { fallos.push(`${nombre}: ${e.message}`); } };
  const esqueletos = i => P.esqueletos.filter(e => e.tras === i).forEach(e => corre(e.txt, 'esqueleto ' + e.nombre));
  P.arranque.forEach((f, i) => { esqueletos(i); corre(lee(f), f); });
  esqueletos(P.arranque.length);
  const mas = lista2 => lista2.forEach(x => (archivos[x] ? corre(archivos[x], x) : corre(lee(x), x)));
  mas(despues.flat());
  return { ctx: c.ctx, fallos, mas };
}
const corre = (c, js) => vm.runInContext(js, c.ctx);
// Foto de un valor: sus datos con las claves en orden, y las funciones por su texto.
const FOTO = n => `(() => { const s = new Map(); let k = 0; const orden = x => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(q => [q, x[q]])) : x);
  return JSON.stringify(typeof ${n} === 'undefined' ? null : ${n}, (key, x) => { if (x && typeof x === 'object') { if (s.has(x)) return '[rep ' + s.get(x) + ']'; s.set(x, k++); return orden(x); } return typeof x === 'function' ? 'fn:' + String(x) : x; }); })()`;
// La app completa, con los archivos sueltos (leídos igual que los paquetes: finales de línea LF).
const completa = (() => { const c = cargaEnNode([], () => false); for (const f of fuentes()) { try { vm.runInContext(lee(f), c.ctx, { filename: f }); } catch (e) { /* el arranque de app.js */ } } return c; })();
const soloArranque = pagina();
const sinBoot = f => f.filter(x => !x.startsWith('js/app.js:'));   // app.js arranca la interfaz: en Node no hay página
const CURSOS = [...corre(completa, 'COURSES.map(c => c.id)')];

test('el arranque solo carga sin errores, con los mismos cursos en el mismo orden y los mismos datos de lo demás', () => {
  assert.deepEqual(sinBoot(soloArranque.fallos), []);
  assert.equal([...corre(soloArranque, 'COURSES.map(c => c.id)')].join(), CURSOS.join());
  const datos = [...new Set(P.arranque.flatMap(f => declara(lee(f))))].filter(n => /^(WORLDS|CURIOS|RESUMENES|TUTORIAS|(GYM|TRIG|ALG|SIM|PLAN|NIVEL)_\w+)$/.test(n) && n !== 'GYM_RETOS');
  assert.ok(datos.length > 8 && datos.includes('GYM_LEVELS') && datos.includes('WORLDS'), datos.join(' '));
  for (const n of datos) assert.ok(corre(soloArranque, FOTO(n)) === corre(completa, FOTO(n)), `${n} cambia sin el contenido de los cursos: su archivo lo lee al cargarse`);
});

test('el esqueleto es el curso completo sin enunciados: mismas unidades, lecciones, videos, y de cada ejercicio su tipo y su juego', () => {
  const resumen = `JSON.stringify(COURSES.map(c => ({ ...c, practica: c.practica && Object.entries(c.practica).map(([k, l]) => k + l.map(x => x.m + x.r).join()),
    pruebas: c.pruebas && c.pruebas.map(P => [P.id, P.tipo, P.n, P.title, P.minutes, P.lessons.join(), P.items.map(i => i.lesson + ':' + i.ex.type + ':' + (i.ex.game || '')).join()].join('|')), units: c.units.map(u => ({ ...u,
    lessons: u.lessons.map(l => ({ id: l.id, title: l.title, n: l.ex.length, ex: l.ex.map(e => e.type + ':' + (e.game || '')).join(), bunny: [l.clip, ...(l.more || [])].map(k => k && (k.bunny || '') + '|' + (k.duration ?? '') + '|' + (k.after ?? '') + '|' + (k.scenes || []).reduce((s, x) => s + x.d, 0)).join() })),
    exam: u.exam && { id: u.exam.id, title: u.exam.title, minutes: u.exam.minutes, items: u.exam.items.map(i => i.lesson + ':' + i.ex.type + ':' + (i.ex.game || '')) },
    boss: u.boss && { id: u.boss.id, title: u.boss.title, n: u.boss.ex.length },
    labs: (u.labs || []).map(l => ({ id: l.id, title: l.title, resumen: l.resumen, llave: l.llave, lab: l.lab, ex: l.ex.map(e => e.type + ':' + (e.game || '')).join() })) })) })))`;
  assert.ok(corre(soloArranque, resumen) === corre(completa, resumen));
  // Y no trae contenido: ni un enunciado ni un parámetro.
  assert.equal(corre(soloArranque, "COURSES.flatMap(c => c.units.flatMap(u => u.lessons.flatMap(l => l.ex))).filter(e => 'q' in e || 'params' in e || 'explain' in e).length"), 0);
  assert.equal(corre(soloArranque, "COURSES.flatMap(c => c.units.flatMap(u => (u.labs || []).flatMap(l => l.ex))).filter(e => 'q' in e || 'params' in e).length"), 0);
  assert.ok(corre(completa, "COURSES.flatMap(c => c.units.flatMap(u => u.lessons.flatMap(l => l.ex))).filter(e => 'q' in e).length") > 2500);
});

// Lo que las listas pintan antes de que llegue el contenido: se define lo que app.js pondría.
const prepara = c => corre(c, "S = { simIcf: {}, exams: {}, done: {}, gym: {} }; save = () => {}; planMotivo = () => null;");
const LISTAS = `JSON.stringify({
  retos: GYM_RETOS.map(r => [r.id, r.after, r.level, r.title, r.strategy, r.steps.map(s => s.ex && s.ex.type + ':' + s.ex.game)]),
  gimnasio: COURSES.map(c => gymRetos(c).map(g => g.ui + ':' + g.retos.map(r => r.id))),
  nivel: COURSES.map(c => { const x = gymRecommend(c, 0, {}, true, {}); return x.level + ' ' + x.item.id + ' ' + x.item.steps.length; }),
  mundos: COURSES.map(c => c.units.map((u, i) => { const w = gymWarmup(c, i, {}, true); return w.open + ' ' + w.steps.map(s => s.title + s.ex.game); })),
  simulacros: simIcfHTML(COURSES.find(c => c.id === 'preicfes')),
  practica: simIcfPractica().id,
  parciales: gvaPruebasHTML(COURSES.find(c => c.id === 'geo')),
})`;

test('el gimnasio, los simulacros, la práctica y los parciales se pintan igual sin su contenido', () => {
  prepara(soloArranque); prepara(completa);
  const a = JSON.parse(corre(soloArranque, LISTAS)), b = JSON.parse(corre(completa, LISTAS));
  assert.ok(b.retos.length > 150 && b.simulacros.length > 2000 && b.parciales.length > 1000, 'la comparación está vacía');
  for (const k of Object.keys(b)) assert.deepEqual(a[k], b[k], k);
  // Y no traen contenido.
  assert.equal(corre(soloArranque, "GYM_RETOS.filter(r => 'problem' in r || r.steps.some(s => 'coach' in s || (s.ex && 'q' in s.ex))).length"), 0);
  assert.equal(corre(soloArranque, "PI_SIMULACROS.flatMap(s => Object.values(s.pruebas).flat()).filter(p => 'q' in p || 'o' in p).length"), 0);
  assert.equal(corre(soloArranque, "Object.values(COURSES.find(c => c.id === 'preicfes').practica).flat().filter(p => 'q' in p || 'o' in p).length"), 0);
  assert.equal(corre(soloArranque, "GVA_PRUEBAS.flatMap(p => p.items).filter(i => 'q' in i.ex || 'review' in i).length"), 0);
});

test('una prueba que venció con el estudiante fuera se califica bien aunque el contenido no haya llegado', () => {
  // El id de la práctica no cambia con este reparto: un intento guardado antes sigue siendo de la misma práctica.
  const viejo = corre(completa, "(() => { const p = COURSES.find(c => c.id === 'preicfes').practica; const t = JSON.stringify(Object.entries(p).filter(([, l]) => l.length).map(([k, l]) => [k, l.map(x => [x.q, x.r])])); let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return 'pi-practica-' + (h >>> 0).toString(36); })()");
  assert.equal(corre(soloArranque, 'simIcfPractica().id'), viejo);
  prepara(soloArranque);
  for (const de of ['PI_SIMULACROS[0]', 'simIcfPractica()']) {
    const { id, pr, resp } = JSON.parse(corre(completa, `(() => { const s = ${de}, pr = Object.keys(s.pruebas)[0]; return JSON.stringify({ id: s.id, pr, resp: s.pruebas[pr].map(p => p.r) }); })()`));
    assert.equal(corre(soloArranque, `S.simIcfCurso = { id: '${id}', pr: '${pr}', resp: ${JSON.stringify(resp)}, fin: 0 }; simIcfVence().pct`), 100, de);
  }
});

// Datos puros con las claves en orden.
const PLANO = expr => `JSON.stringify(${expr}, (k, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map(q => [q, x[q]])) : x))`;

test('con sus paquetes de datos, cada curso tiene sus retos, conceptos, simulacros, práctica y parciales idénticos', () => {
  let retos = 0, conceptos = 0;
  for (const [i, c] of CURSOS.entries()) {
    const n = pagina();
    corre(n, 'var __r = GYM_RETOS.slice(), __s = PI_SIMULACROS.slice(), __g = GVA_PRUEBAS.slice()');
    n.mas([...P.grupos.comun, ...(P.grupos[c] || []), lista.datos[c]]);
    assert.deepEqual(sinBoot(n.fallos), [], c);
    const suyos = `(() => { const ids = new Set(COURSES[${i}].units.flatMap(u => u.lessons.map(l => l.id))); return GYM_RETOS.filter(r => r.after.some(id => ids.has(id))); })()`;
    assert.ok(corre(n, PLANO(suyos)) === corre(completa, PLANO(suyos)), `${c}: sus retos no son los de la app completa`);
    const usados = `[...new Set(${suyos}.flatMap(r => r.steps.map(s => s.concept)).filter(Boolean))].sort().map(k => [k, CONCEPTOS[k]])`;
    assert.ok(corre(n, PLANO(usados)) === corre(completa, PLANO(usados)), `${c}: falta un concepto de sus retos`);
    retos += corre(completa, `${suyos}.length`); conceptos += corre(completa, `${usados}.length`);
    if (c === 'preicfes') for (const x of ['PI_SIMULACROS', "COURSES.find(k => k.id === 'preicfes').practica"]) assert.ok(corre(n, PLANO(x)) === corre(completa, PLANO(x)), x);
    if (c === 'geo') for (const x of ['GVA_PRUEBAS', 'GVA_CORTES']) assert.ok(corre(n, PLANO(x)) === corre(completa, PLANO(x)), x);
    assert.equal(corre(n, 'GYM_RETOS.length === __r.length && __r.every((r, k) => r === GYM_RETOS[k]) && __s.every((x, k) => x === PI_SIMULACROS[k]) && __g.every((x, k) => x === GVA_PRUEBAS[k])'), true, `${c}: sobre los mismos objetos`);
  }
  assert.ok(retos > 150 && conceptos > 20, `solo se comprobaron ${retos} retos y ${conceptos} conceptos`);
});

test('con sus paquetes (común, juegos y datos), cada curso queda idéntico al de la app completa, sobre los mismos objetos', () => {
  const firma = "g => { const G = GAMES[g]; return G ? Object.keys(G).sort().map(k => k + ':' + (typeof G[k] === 'function' ? String(G[k]).length : typeof G[k])).join() : 'FALTA'; }";
  assert.deepEqual(Object.keys(lista.cursos).filter(c => !CURSOS.includes(c)), []);
  assert.deepEqual(Object.keys(lista.datos).sort(), [...CURSOS].sort());
  let vistos = 0, explicadas = 0;
  for (const [i, c] of CURSOS.entries()) {
    const n = pagina();
    // Lo que la app ya tenía en la mano antes de cargar: debe seguir siendo lo mismo, ahora con contenido.
    corre(n, `var __c = COURSES[${i}], __u = __c.units[0], __l = __u.lessons[0], __e = __l.ex[0], __lista = __l.ex`);
    const otros = CURSOS.map((x, j) => (lista.datos[x] === lista.datos[c] ? null : corre(n, FOTO(`COURSES[${j}]`))));
    n.mas([...P.grupos.comun, ...(P.grupos[c] || []), lista.datos[c]]);
    assert.deepEqual(sinBoot(n.fallos), [], c);
    assert.ok(corre(n, FOTO(`COURSES[${i}]`)) === corre(completa, FOTO(`COURSES[${i}]`)), `${c}: el curso con sus datos no es igual al de la app completa`);
    assert.equal(corre(n, `__c === COURSES[${i}] && __u === __c.units[0] && __l === __u.lessons[0] && __lista === __l.ex && __e === __l.ex[0] && 'q' in __e`), true, `${c}: el contenido se vuelca sobre los mismos objetos`);
    CURSOS.forEach((x, j) => { if (otros[j] !== null) assert.ok(corre(n, FOTO(`COURSES[${j}]`)) === otros[j], `${c}: tocó el curso ${x}`); });
    for (const a of P.paraArranque) assert.equal(corre(n, `typeof ${a}`), corre(completa, `typeof ${a}`), `${c}: falta ${a}, que el arranque usa`);
    // Lo que el curso usa: los juegos de sus lecciones, jefes, evaluaciones y retos de gimnasio, y sus explicaciones.
    const usa = `(() => { const c = COURSES[${i}], s = new Set(), v = new Set(), ids = new Set(c.units.flatMap(u => u.lessons.map(l => l.id)));
      const anda = x => { if (!x || typeof x !== 'object' || v.has(x)) return; v.add(x); if (typeof x.game === 'string') s.add(x.game); for (const k of Object.keys(x)) anda(x[k]); };
      anda(c); for (const r of GYM_RETOS) if (r.after.some(id => ids.has(id))) anda(r.steps);
      return JSON.stringify({ juegos: [...s], lecciones: [...ids] }); })()`;
    const { juegos, lecciones } = JSON.parse(corre(completa, usa));
    for (const g of juegos) assert.equal(corre(n, `(${firma})(${JSON.stringify(g)})`), corre(completa, `(${firma})(${JSON.stringify(g)})`), `${c}: el juego «${g}» falta o no es el mismo`);
    vistos += juegos.length;
    const expl = id => `(() => { const e = EXPLORA[${JSON.stringify(id)}]; if (!e) return 'no'; return JSON.stringify(e).length + ' ' + [...new Set(e.pasos.map(p => p.tipo))].sort().map(t => t + (XP[t] ? 1 : 0) + (XPD[t] ? 1 : 0)).join(); })()`;
    for (const id of lecciones) assert.equal(corre(n, expl(id)), corre(completa, expl(id)), `${c}: la explicación de ${id} falta o le falta una escena`);
    explicadas += lecciones.filter(id => corre(n, expl(id)) !== 'no').length;
  }
  assert.ok(vistos > 1300 && explicadas > 150, `solo se comprobaron ${vistos} juegos y ${explicadas} explicaciones`);
});

test('con todos los paquetes cargados, en cualquier orden, la app tiene lo mismo que con los archivos sueltos', () => {
  const n = pagina(P.grupos.comun);
  for (const c of [...CURSOS].reverse()) n.mas([...(P.grupos[c] || []), ...(n.hechos?.has(lista.datos[c]) ? [] : [lista.datos[c]])]), (n.hechos = (n.hechos || new Set()).add(lista.datos[c]));
  assert.deepEqual(sinBoot(n.fallos), []);
  assert.ok(corre(n, FOTO('COURSES')) === corre(completa, FOTO('COURSES')) && corre(n, FOTO('WORLDS')) === corre(completa, FOTO('WORLDS')));
  for (const g of ['GYM_RETOS', 'CONCEPTOS', 'PI_SIMULACROS', 'GVA_PRUEBAS', 'GVA_CORTES', 'GYM_LEVELS']) assert.ok(corre(n, PLANO(g)) === corre(completa, PLANO(g)), g);
  // Nada de lo que un archivo de retos o simulacros haga por fuera de sus listas se pierde sin que se note.
  assert.equal([...corre(n, 'Object.keys(ICON).sort()')].join(), [...corre(completa, 'Object.keys(ICON).sort()')].join(), 'ICON');
  for (const g of ['GAMES', 'GUIDES', 'EXPLORA', 'XP', 'XPD', 'XG']) assert.equal([...corre(n, `Object.keys(${g}).sort()`)].join(), [...corre(completa, `Object.keys(${g}).sort()`)].join(), g);
});

test('lo que el arranque usa de un archivo diferido (las tablas de «Comprobar» de rotula-mueve y marca-mueve) va en el común', () => {
  for (const a of ['XG.ROTULA', 'XG.ORDEN', 'XG.cadena']) assert.ok(P.paraArranque.includes(a), a);
  for (const f of ['js/games/rotula-mueve.js', 'js/games/marca-mueve.js']) assert.ok(P.grupos.comun.includes(f), f);
});

test('la lista dice qué lecciones tienen explicación interactiva (la app lo muestra antes de cargarlas)', () => {
  const ids = new Set(JSON.parse(corre(completa, 'JSON.stringify(COURSES.flatMap(c => c.units.flatMap(u => u.lessons.map(l => l.id))))')));
  assert.equal([...lista.explora].sort().join(), [...corre(completa, 'Object.keys(EXPLORA)')].filter(id => ids.has(id)).sort().join());
  assert.ok(lista.explora.length > 150);
  assert.match(lee('js/escritorio.js'), /ZUKA_PAQUETES[\s\S]{0,200}explora\.includes\(l\.id\)/, 'el primer pintado ya lo sabe, sin esperar a js/carga.js');
});

// ---- js/carga.js ----
function cargador({ paquetes = { arranque: ['a.js'], comun: 'comun.js', cursos: { algebra: 'alg.js', trig: 'trig.js' }, explora: ['alg-1'] }, controlado = true, antes = '', enCache = [], trabajador } = {}) {
  const puestos = [], avisos = [], abiertas = [], relojes = [], guardados = [], pedidosRed = [];
  let listaEnRed = () => JSON.stringify(paquetes);
  const ctx = vm.createContext({
    document: { createElement: () => ({ remove() {} }), head: { appendChild: s => puestos.push(s) } },
    setTimeout: (fn, ms) => { relojes.push({ fn, ms }); return relojes.length; }, clearTimeout: i => { if (relojes[i - 1]) relojes[i - 1].fn = () => {}; },
    toast: m => avisos.push(m), console, location: { reload: () => { avisos.push('RECARGA'); } },
    fetch: async url => { pedidosRed.push(url); return { ok: true, text: async () => listaEnRed() }; },
    navigator: { serviceWorker: trabajador || { controller: controlado ? {} : null } },
    caches: { open: async n => ({ match: async u => (enCache.includes(u) ? 'COPIA' : undefined), add: async u => { guardados.push([n, u]); } }) },
  });
  ctx.window = paquetes ? { zukaPaquetes: paquetes.arranque, ZUKA_PAQUETES: paquetes } : {};
  ctx.abiertas = abiertas;
  vm.runInContext(`const GAMES = { uno: {} }, EXPLORA = {};
    function startLesson(c, l) { abiertas.push('leccion ' + l.id); return 'L'; }
    function startExam(c, u) { abiertas.push('examen ' + u.id); }
    function startReto(c, r) { abiertas.push('reto ' + r.id); }
    function simIcfAbre(s, pr) { abiertas.push('simulacro ' + s.id + ' ' + pr); }
    function renderLearn() { abiertas.push('curso'); return 'C'; }`, ctx);
  if (antes) vm.runInContext(antes, ctx);
  vm.runInContext(lee('js/carga.js'), ctx, { filename: 'js/carga.js' });
  const llega = async src => { const s = puestos.find(x => x.src === src && !x.hecho); s.hecho = true; s.onload(); await new Promise(r => setImmediate(r)); };
  const pasan = ms => relojes.filter(t => t.ms === ms).forEach(t => t.fn());
  return { ctx, puestos, avisos, abiertas, relojes, guardados, pedidosRed, llega, pasan, publica: t => { listaEnRed = () => t; }, corre: js => vm.runInContext(js, ctx) };
}
const tick = () => new Promise(r => setImmediate(r));
const PLAY = g => `{ type: 'play', game: '${g}' }`;

test('carga.js: con archivos sueltos (localhost) no pide nada y la lección abre en el acto', () => {
  const k = cargador({ paquetes: null });
  assert.equal(k.corre(`startLesson({ id: 'algebra' }, { id: 'alg-1', ex: [${PLAY('otro')}] })`), 'L');
  assert.deepEqual(k.abiertas, ['leccion alg-1']);
  assert.equal(k.puestos.length, 0);
  assert.equal(k.corre("hayExplora('alg-1')"), false);
});

test('carga.js: la primera lección de un curso pide el paquete común y el del curso, en ese orden, y abre al llegar', async () => {
  const k = cargador();
  k.corre(`startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [${PLAY('uno')}] })`);
  assert.deepEqual(k.puestos.map(s => s.src), ['comun.js'], 'el del curso espera al común');
  assert.deepEqual(k.abiertas, []);
  await k.llega('comun.js');
  assert.deepEqual(k.puestos.map(s => s.src), ['comun.js', 'alg.js']);
  assert.deepEqual(k.abiertas, []);
  await k.llega('alg.js');
  assert.deepEqual(k.abiertas, ['leccion alg-2']);
  // La siguiente ya no pide nada y abre de inmediato; otro curso solo pide lo suyo.
  assert.equal(k.corre(`startLesson({ id: 'algebra' }, { id: 'alg-3', ex: [${PLAY('uno')}] })`), 'L');
  k.corre(`startExam({ id: 'trig' }, { id: 'u1', exam: { items: [{ ex: ${PLAY('uno')} }] } })`);
  assert.deepEqual(k.puestos.map(s => s.src), ['comun.js', 'alg.js', 'trig.js']);
  await k.llega('trig.js');
  assert.deepEqual(k.abiertas, ['leccion alg-2', 'leccion alg-3', 'examen u1']);
});

test('carga.js: un común en trozos se pide entero y en orden antes que el curso', async () => {
  const k = cargador({ paquetes: { arranque: ['a.js'], comun: ['comun.js', 'comun2.js'], cursos: { algebra: 'alg.js' }, explora: [] } });
  k.corre(`startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [${PLAY('uno')}] })`);
  await k.llega('comun.js');
  assert.deepEqual(k.puestos.map(s => s.src), ['comun.js', 'comun2.js']);
  await k.llega('comun2.js'); await k.llega('alg.js');
  assert.deepEqual(k.abiertas, ['leccion alg-2']);
});

test('carga.js: un segundo toque mientras llegan los juegos no abre dos lecciones', async () => {
  const k = cargador();
  k.corre(`startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [] }); startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [] })`);
  await k.llega('comun.js'); await k.llega('alg.js');
  assert.deepEqual(k.abiertas, ['leccion alg-2']);
});

test('carga.js: red de seguridad: si tras cargar el curso falta un juego o la explicación, pide los demás paquetes', async () => {
  const k = cargador();
  k.corre(`startReto({ id: 'algebra' }, { id: 'r1', steps: [{ ex: ${PLAY('de-otro-curso')} }] })`);
  await k.llega('comun.js'); await k.llega('alg.js'); await tick();
  assert.deepEqual(k.puestos.map(s => s.src), ['comun.js', 'alg.js', 'trig.js']);
  assert.deepEqual(k.abiertas, []);
  k.corre("GAMES['de-otro-curso'] = {}");
  await k.llega('trig.js');
  assert.deepEqual(k.abiertas, ['reto r1']);
  // Una lección con explicación en la lista que aún no está cargada también espera.
  const j = cargador();
  j.corre(`startLesson({ id: 'fis' }, { id: 'alg-1', ex: [] })`);
  assert.deepEqual(j.puestos.map(s => s.src), ['comun.js']);
  assert.equal(j.corre("hayExplora('alg-1')"), true);
  assert.equal(j.corre("hayExplora('alg-9')"), false);
});

test('carga.js: sin conexión avisa, no abre la lección a medias y deja reintentar', async () => {
  const k = cargador();
  k.corre(`startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [] })`);
  await k.llega('comun.js');
  k.puestos[1].onerror(); await tick(); await tick();
  assert.deepEqual(k.abiertas, []);
  assert.match(k.avisos[0], /No se pudo cargar el curso/);
  k.corre(`startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [] })`);
  assert.equal(k.puestos.filter(s => s.src === 'alg.js').length, 2, 'el paquete que falló se vuelve a pedir');
});

test('carga.js: si el paquete común no llega, el del curso no se pide (se ejecutaría a medias y quedaría como cargado)', async () => {
  const k = cargador();
  k.corre(`startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [] })`);
  k.puestos[0].hecho = true; k.puestos[0].onerror(); await tick(); await tick(); await tick();
  assert.deepEqual(k.puestos.map(s => s.src), ['comun.js']);
  assert.equal(k.corre('CARGA.listos.size'), 0);
  assert.deepEqual(k.abiertas, []);
  // Al reintentar se piden los dos, otra vez en fila.
  k.corre(`startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [] })`);
  await k.llega('comun.js'); await k.llega('alg.js');
  assert.deepEqual(k.abiertas, ['leccion alg-2']);
});

test('carga.js: un paquete que ya no existe porque hay versión nueva (otra pestaña actualizó) recarga la app en vez de culpar a la conexión', async () => {
  const k = cargador();
  k.publica('self.ZUKA_PAQUETES = {"comun":"comun-nuevo.js","cursos":{"algebra":"alg-nuevo.js"}}');
  k.corre(`startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [] })`);
  k.puestos[0].onerror(); await tick(); await tick(); await tick();
  assert.match(k.avisos[0], /versión nueva/);
  k.pasan(1200);
  assert.equal(k.avisos[1], 'RECARGA');
});

test('carga.js: una red colgada no deja la app sin poder abrir lecciones: a los 20 s se suelta y avisa', async () => {
  const k = cargador();
  k.corre(`startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [] })`);
  k.pasan(20000);
  assert.match(k.avisos[0], /tardando/);
  k.corre(`startLesson({ id: 'trig' }, { id: 'trig-1', ex: [] })`);   // ya se puede tocar otra
  await k.llega('comun.js'); await k.llega('trig.js');
  assert.deepEqual(k.abiertas, ['leccion trig-1'], 'la que venció no se abre sola después');
});

// ---- el contenido de los cursos (ZUKA_DATOS) ----
const CON_DATOS = () => ({ arranque: ['a.js'], comun: 'comun.js', cursos: { algebra: 'alg.js', preicfes: 'pi.js' }, datos: { algebra: 'd-alg.js', preicfes: 'd-pi.js', fis: 'd-otros.js' }, explora: [] });

test('carga.js: presentar una prueba de simulacro pide antes el contenido del Preicfes', async () => {
  const k = cargador({ paquetes: CON_DATOS() });
  k.corre("simIcfAbre({ id: 'pi-sim-1' }, 'ingles')");
  assert.deepEqual(k.abiertas, []);
  await k.llega('comun.js'); await k.llega('pi.js'); await k.llega('d-pi.js');
  assert.deepEqual(k.abiertas, ['simulacro pi-sim-1 ingles']);
});

test('carga.js: al abrir un curso se baja lo suyo sin esperar a la lección, sin avisos aunque falle', async () => {
  const k = cargador({ paquetes: CON_DATOS() });
  assert.equal(k.corre("var S = { course: 'algebra' }; renderLearn()"), 'C', 'la pantalla del curso se pinta en el acto');
  assert.deepEqual(k.puestos, [], 'se pide después de pintar');
  k.relojes.forEach(t => t.fn());
  await k.llega('comun.js'); await k.llega('alg.js'); await k.llega('d-alg.js');
  assert.deepEqual(k.puestos.map(s => s.src), ['comun.js', 'alg.js', 'd-alg.js']);
  assert.deepEqual(k.avisos, []);
  // Sin red no dice nada: el aviso sale al abrir una lección.
  const j = cargador({ paquetes: CON_DATOS() });
  j.corre("var S = { course: 'algebra' }; renderLearn()"); j.relojes.forEach(t => t.fn());
  j.puestos[0].onerror(); await tick(); await tick(); await tick();
  assert.deepEqual(j.avisos, []);
});

test('carga.js: el contenido bajado queda guardado para usarlo sin conexión, aunque el service worker llegue tarde', async () => {
  const abre = async o => {
    const k = cargador({ paquetes: CON_DATOS(), ...o });
    k.corre("startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [] })");
    await k.llega('comun.js'); await k.llega('alg.js'); await k.llega('d-alg.js'); await tick();
    return k.guardados;
  };
  // Los juegos ya los guarda el service worker al instalarse. El contenido se asegura siempre: el service worker pudo
  // tomar el control mientras bajaba y no haberlo visto pasar.
  assert.deepEqual(await abre({ controlado: false }), [['zuka-paquetes-v1', 'd-alg.js']]);
  assert.deepEqual(await abre({ controlado: true }), [['zuka-paquetes-v1', 'd-alg.js']]);
  assert.deepEqual(await abre({ enCache: ['d-alg.js'] }), [], 'si ya está, no se pide otra vez');
});

test('carga.js: los cursos con avance quedan guardados para usarlos sin conexión, sin ejecutarlos', async () => {
  const antes = `var COURSES = [{ id: 'algebra', units: [{ lessons: [{ id: 'a1' }] }] }, { id: 'preicfes', units: [], entero: { units: [{ lessons: [{ id: 'p1' }] }] } }, { id: 'fis', units: [{ lessons: [{ id: 'f1' }] }] }],
    S = { done: { p1: { score: 1 }, f1: { score: 1 } }, course: 'algebra' };`;
  const k = cargador({ paquetes: CON_DATOS(), antes });
  k.relojes.forEach(t => t.fn()); await tick(); await tick();
  assert.deepEqual(k.guardados.map(x => x[1]).sort(), ['d-otros.js', 'd-pi.js']);
  assert.deepEqual(k.puestos, [], 'se guardan en la caché; no se cargan en la página');
  // Quien no ha hecho nada no baja nada.
  const j = cargador({ paquetes: CON_DATOS(), antes: 'var COURSES = [], S = { done: {} };' });
  j.relojes.forEach(t => t.fn()); await tick();
  assert.deepEqual(j.guardados, []);
});

test('carga.js: un curso no espera a que termine la descarga de otro (el orden lo pone la fila de cada uno)', () => {
  const k = cargador({ paquetes: CON_DATOS() });
  k.corre("startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [] })");
  assert.equal(k.puestos[0].async, true);
});

test('carga.js: con una versión nueva publicada pregunta a la red, activa el service worker nuevo y recarga una sola vez', async () => {
  const enviados = [], oyentes = {};
  const nuevo = { state: 'installing', postMessage: m => enviados.push(m), addEventListener: (t, fn) => { oyentes.estado = fn; } };
  const reg = { waiting: null, installing: null, addEventListener() {}, update: async () => { reg.installing = nuevo; } };
  const trabajador = { controller: {}, getRegistration: async () => reg, addEventListener: (t, fn) => { oyentes[t] = fn; } };
  const k = cargador({ paquetes: CON_DATOS(), trabajador });
  k.publica('self.ZUKA_PAQUETES = {}');
  k.corre("startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [] })");
  k.puestos[0].onerror(); await tick(); await tick(); await tick();
  assert.match(k.pedidosRed[0], /js\/paquetes\/lista\.js\?red=\d+/, 'sin la marca, el service worker daría su copia vieja');
  assert.match(k.avisos[0], /versión nueva/);
  k.pasan(1200); await tick(); await tick();
  assert.deepEqual(enviados, [], 'aún se está instalando');
  assert.ok(!k.avisos.includes('RECARGA'), 'recargar ahora volvería a la versión vieja');
  nuevo.state = 'installed'; oyentes.estado();
  assert.deepEqual(enviados, ['SKIP_WAITING']);
  oyentes.controllerchange(); oyentes.controllerchange();
  assert.deepEqual(k.avisos.filter(a => a === 'RECARGA'), ['RECARGA']);
});

test('ZUKA_EXTRA vuelca retos, simulacros y parciales por su id, y suma los conceptos', () => {
  const ctx = vm.createContext({ console });
  vm.runInContext(`const COURSES = [], GYM_RETOS = [{ id: 'r1', steps: [{ ex: { type: 'play', game: 'g' } }] }, { id: 'r2', steps: [] }], PI_SIMULACROS = [{ id: 's1', textos: {}, pruebas: { m: [{ r: 2 }] } }], CONCEPTOS = { base: { title: 'B' } };
    const CARGA = { P: null }; function startLesson() {} var S;`, ctx);
  vm.runInContext(lee('js/carga.js').replace(/^const CARGA = [\s\S]*?^\}\)\(\);$/m, ''), ctx);
  const r = vm.runInContext(`(() => {
    const r1 = GYM_RETOS[0], ex = r1.steps[0].ex, p = PI_SIMULACROS[0].pruebas.m[0];
    ZUKA_EXTRA({ GYM_RETOS: [{ id: 'r2', problem: 'dos', steps: [] }, { id: 'r1', problem: 'uno', steps: [{ coach: 'c', ex: { type: 'play', game: 'g', q: '¿?' } }] }, { id: 'no-esta', steps: [] }],
      PI_SIMULACROS: [{ id: 's1', textos: { a: 1 }, pruebas: { m: [{ r: 2, q: 'q1' }] } }], CONCEPTOS: { nuevo: { title: 'N' }, base: { extra: 1 } } });
    return JSON.stringify({ mismos: r1 === GYM_RETOS[0] && ex === r1.steps[0].ex && p === PI_SIMULACROS[0].pruebas.m[0], q: ex.q, p: p.q, orden: GYM_RETOS.map(x => x.id + x.problem).join(),
      texto: PI_SIMULACROS[0].textos.a, conceptos: Object.keys(CONCEPTOS).join() });
  })()`, ctx);
  assert.deepEqual(JSON.parse(r), { mismos: true, q: '¿?', p: 'q1', orden: 'r1uno,r2dos', texto: 1, conceptos: 'base,nuevo' });
});
test('carga.js: el contenido del curso se pide de último, después del común y de sus juegos', async () => {
  const k = cargador({ paquetes: { arranque: ['a.js'], comun: 'comun.js', cursos: { algebra: 'alg.js' }, datos: { algebra: 'd-alg.js', fis: 'd-otros.js' }, explora: [] } });
  k.corre(`startLesson({ id: 'algebra' }, { id: 'alg-2', ex: [] })`);
  await k.llega('comun.js'); await k.llega('alg.js');
  assert.deepEqual(k.abiertas, [], 'sin el contenido la lección no abre');
  await k.llega('d-alg.js');
  assert.deepEqual(k.puestos.map(s => s.src), ['comun.js', 'alg.js', 'd-alg.js']);
  assert.deepEqual(k.abiertas, ['leccion alg-2']);
  // Un curso sin juegos propios pide el común y su contenido.
  k.corre(`startLesson({ id: 'fis' }, { id: 'fis-1', ex: [] })`);
  assert.deepEqual(k.puestos.map(s => s.src), ['comun.js', 'alg.js', 'd-alg.js', 'd-otros.js']);
});

test('ZUKA_DATOS vuelca el contenido sobre el esqueleto sin cambiar ningún objeto que la app ya tenga', () => {
  const ctx = vm.createContext({ console });
  vm.runInContext(`const COURSES = JSON.parse('[{"id":"a","name":"A","units":[{"lessons":[{"id":"a-1","clip":{"scenes":[{"d":5}]},"ex":[{"type":"play","game":"g"},{"type":"mc"}]}]}]},{"id":"b","units":[]}]');
    const CARGA = { P: null }; function startLesson() {} var S;`, ctx);
  vm.runInContext(lee('js/carga.js').replace(/^const CARGA = [\s\S]*?^\}\)\(\);$/m, ''), ctx);
  const r = vm.runInContext(`(() => {
    const c = COURSES[0], l = c.units[0].lessons[0], ex = l.ex, e0 = ex[0], esc = l.clip.scenes[0];
    l.mio = 'de la app';
    const comun = { rounds: [1] }, f = x => x + 1;
    ZUKA_DATOS([{ id: 'a', name: 'A', units: [{ lessons: [{ id: 'a-1', clip: { scenes: [{ d: 5, text: 'hola' }] },
      ex: [{ q: '¿?', type: 'play', game: 'g', params: comun, fx: f }, { type: 'mc', q: 'x', options: ['1', '2'], otra: comun }, { type: 'mc', q: 'nuevo' }] }] }] }, { id: 'no-existe', units: [] }, null]);
    return JSON.stringify({ mismos: c === COURSES[0] && l === c.units[0].lessons[0] && ex === l.ex && e0 === l.ex[0] && esc === l.clip.scenes[0],
      q: e0.q, texto: esc.text, n: l.ex.length, fn: l.ex[0].fx(1), compartido: l.ex[0].params === l.ex[1].otra, mio: l.mio, b: COURSES[1].units.length, cursos: COURSES.length });
  })()`, ctx);
  assert.deepEqual(JSON.parse(r), { mismos: true, q: '¿?', texto: 'hola', n: 3, fn: 2, compartido: true, mio: 'de la app', b: 0, cursos: 2 });
});

test('el calentamiento del gimnasio lee pistas y notas al usarlas: se arma con el esqueleto y sirve con el contenido', () => {
  const ctx = vm.createContext({ console });
  vm.runInContext(`const WORLDS = {}; ${lee('js/gimnasio.js').match(/const GYM_NO_WARM[\s\S]*?\nfunction gymCal[^\n]*\n/)[0]}
    const l = { id: 'x-1', title: 'Uno', ex: [{ type: 'play', game: 'j1' }] };
    const w = gymWarmup({ id: 'x', units: [{ world: 'm', title: 'M', lessons: [l] }] }, 0, {}, true);
    Object.assign(l.ex[0], { q: '¿?', hint: 'Mira el dibujo', explain: 'Porque sí. Y más.' });
    var salida = JSON.stringify({ n: w.steps.length, pista: w.steps[0].hints[0], nota: w.steps[0].note, mismo: w.steps[0].ex === l.ex[0] });`, ctx);
  assert.deepEqual(JSON.parse(ctx.salida), { n: 1, pista: 'Mira el dibujo', nota: '«Uno»: Porque sí.', mismo: true });
});

test('ZUKA_DATOS con el curso recortado por el portal docente: el contenido cae en su unidad, no en la que quedó en esa posición', () => {
  const ctx = vm.createContext({ console });
  vm.runInContext(`const COURSES = [{ id: 'p', blocks: [{ id: 'm' }, { id: 'i' }], units: [{ block: 'm', lessons: [{ id: 'm-1', ex: [{ type: 'mc' }] }] }, { block: 'i', lessons: [{ id: 'i-1', ex: [{ type: 'mc' }] }] }] }];
    const CARGA = { P: null }; function startLesson() {} var S;`, ctx);
  vm.runInContext(lee('js/carga.js').replace(/^const CARGA = [\s\S]*?^\}\)\(\);$/m, ''), ctx);
  const r = vm.runInContext(`(() => {
    const c = COURSES[0], ingles = c.units[1];
    c.entero = { blocks: c.blocks, units: c.units };                    // lo que hace portalRecorta
    c.blocks = c.entero.blocks.filter(b => b.id === 'i'); c.units = c.entero.units.filter(u => u.block === 'i');
    const vista = c.units;
    ZUKA_DATOS([{ id: 'p', blocks: [{ id: 'm' }, { id: 'i' }], units: [{ block: 'm', lessons: [{ id: 'm-1', ex: [{ type: 'mc', q: 'mate' }] }] }, { block: 'i', lessons: [{ id: 'i-1', ex: [{ type: 'mc', q: 'english' }] }] }] }]);
    return JSON.stringify({ vista: c.units === vista && c.units.length === 1 && c.units[0] === ingles, q: c.units[0].lessons[0].ex[0].q, id: c.units[0].lessons[0].id,
      entero: c.entero.units.map(u => u.lessons[0].ex[0].q).join(), bloques: c.blocks.length });
  })()`, ctx);
  assert.deepEqual(JSON.parse(r), { vista: true, q: 'english', id: 'i-1', entero: 'mate,english', bloques: 1 });
});
