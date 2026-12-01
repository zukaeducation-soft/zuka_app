// QA de lanzamiento (2026-12-01): casos límite, entradas inválidas y propiedades de la lógica que no puede fallar:
// candados del plan (el cobro), mezcla del avance entre dispositivos (que nada se pierda), códigos de acceso,
// errores que se mandan a la base (sin datos personales), redirección después de entrar y escapado de HTML.
// Las propiedades se prueban con entradas al azar de una semilla fija: si algo falla, la semilla lo repite.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { loadScripts, get } = require('./load');

const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

// Generador al azar con semilla (mulberry32): mismas entradas en cada corrida.
function azar(semilla) {
  let a = semilla >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.int = (lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
  r.pick = xs => xs[Math.floor(r() * xs.length)];
  r.maybe = (p = 0.5) => r() < p;
  return r;
}

const acc = loadScripts(['js/acceso.js']);
const A = n => get(acc, n);
const DIA = 86400000;
const AHORA = Date.parse('2026-12-01T12:00:00Z');
const iso = ms => new Date(ms).toISOString();

// ---------- candados del plan ----------
test('candados: una fecha de vencimiento ilegible cierra el acceso (falla cerrado, nunca abierto)', () => {
  const accesoCurso = A('accesoCurso'), motivoBloqueo = A('motivoBloqueo');
  for (const hasta of ['no-es-fecha', '2026-13-45', '{}', 'NaN']) {
    const filas = [{ curso: 'algebra', tipo: 'pago', desde: iso(AHORA - DIA), hasta }];
    assert.equal(accesoCurso(filas, 'algebra', AHORA).estado, 'vencido', hasta);
    assert.equal(motivoBloqueo({ perfil: { rol: 'estudiante' }, accesos: filas }, { curso: 'algebra', prueba: false, tipo: 'leccion' }, AHORA), 'vencido', hasta);
  }
});

test('candados: el vencimiento es exacto al milisegundo y sin fecha es para siempre', () => {
  const accesoCurso = A('accesoCurso');
  const fila = h => [{ curso: 'trig', tipo: 'pago', hasta: h }];
  assert.equal(accesoCurso(fila(iso(AHORA + 1)), 'trig', AHORA).estado, 'pago');
  assert.equal(accesoCurso(fila(iso(AHORA)), 'trig', AHORA).estado, 'vencido', 'en el instante del vencimiento ya está vencido');
  assert.equal(accesoCurso(fila(null), 'trig', AHORA).estado, 'pago');
  assert.equal(accesoCurso(fila(iso(AHORA + 1)), 'trig', AHORA).dias, 1, 'si sigue vigente nunca dice 0 días');
});

test('candados: matriz completa de rol × estado × recurso', () => {
  const motivoBloqueo = A('motivoBloqueo');
  const vig = iso(AHORA + 10 * DIA), ven = iso(AHORA - DIA);
  const casos = [
    // [perfil, accesos, recurso, esperado]
    [null, [], { curso: 'algebra', tipo: 'leccion', prueba: true }, 'sesion'],
    [null, [], { tipo: 'clip' }, null],
    [{ rol: 'admin' }, [], { curso: 'algebra', tipo: 'leccion' }, null],
    [{ rol: 'admin', bloqueado: true }, [], { curso: 'algebra', tipo: 'leccion' }, null],
    [{ rol: 'estudiante', bloqueado: true }, [{ curso: 'algebra', tipo: 'pago', hasta: vig }], { curso: 'algebra', tipo: 'leccion' }, 'bloqueado'],
    [{ rol: 'estudiante' }, [], { curso: 'algebra', tipo: 'leccion', prueba: true }, 'ninguno'],
    [{ rol: 'estudiante' }, [{ curso: 'algebra', tipo: 'prueba', hasta: vig }], { curso: 'algebra', tipo: 'leccion', prueba: true }, null],
    [{ rol: 'estudiante' }, [{ curso: 'algebra', tipo: 'prueba', hasta: vig }], { curso: 'algebra', tipo: 'leccion', prueba: false }, 'prueba'],
    [{ rol: 'estudiante' }, [{ curso: 'algebra', tipo: 'prueba', hasta: ven }], { curso: 'algebra', tipo: 'leccion', prueba: true }, 'prueba_vencida'],
    [{ rol: 'estudiante' }, [{ curso: 'algebra', tipo: 'pago', hasta: ven }], { curso: 'algebra', tipo: 'leccion', prueba: true }, null],
    [{ rol: 'estudiante' }, [{ curso: 'algebra', tipo: 'pago', hasta: ven }], { curso: 'algebra', tipo: 'evaluacion', prueba: false }, 'vencido'],
    [{ rol: 'estudiante' }, [{ curso: 'algebra', tipo: 'pago', hasta: vig }], { curso: 'trig', tipo: 'leccion', prueba: false }, 'ninguno'],
    [{ rol: 'estudiante' }, [], { tipo: 'tutorias' }, 'tutorias'],
  ];
  casos.forEach(([perfil, accesos, rec, esperado], i) =>
    assert.equal(motivoBloqueo({ perfil, accesos }, rec, AHORA), esperado, `caso ${i}: ${JSON.stringify([perfil, rec])}`));
  assert.equal(motivoBloqueo({ perfil: { rol: 'estudiante' }, accesos: [], horas: 1 }, { tipo: 'tutorias' }, AHORA), null);
  assert.equal(motivoBloqueo({ perfil: { rol: 'estudiante' }, accesos: [] }, null, AHORA), null, 'sin recurso no hay candado que poner');
});

test('candados: el curso de un curso pago nunca queda peor que el de afuera (cursos incluidos, al azar)', () => {
  const conIncluidos = A('conIncluidos'), accesoCurso = A('accesoCurso');
  const peso = { pago: 4, vencido: 3, prueba: 2, prueba_vencida: 1, ninguno: 0 };
  const r = azar(7);
  for (let i = 0; i < 2000; i++) {
    const fila = curso => ({ curso, tipo: r.pick(['pago', 'prueba']), hasta: r.maybe(0.1) ? null : iso(AHORA + r.int(-30, 30) * DIA) });
    const filas = [r.maybe(0.8) && fila('algebra'), r.maybe(0.5) && fila('aritmetica'), r.maybe(0.3) && fila('trig')].filter(Boolean);
    const out = conIncluidos(filas, AHORA);
    const e = c => peso[accesoCurso(out, c, AHORA).estado];
    if (filas.some(f => f.curso === 'algebra')) assert.ok(e('aritmetica') >= e('algebra'), JSON.stringify(filas));
    const porCurso = xs => JSON.stringify(xs.slice().sort((x, y) => (x.curso < y.curso ? -1 : 1)));
    assert.equal(porCurso(conIncluidos(out, AHORA)), porCurso(out), 'repetirlo da lo mismo (el orden de las filas no importa)');
    assert.equal(out.filter(f => f.curso === 'aritmetica').length <= 1, true, 'nunca dos filas del mismo curso');
  }
});

// ---------- códigos de acceso ----------
test('códigos: solo 10 caracteres del alfabeto sin I, O, 0 ni 1; se aceptan con espacios, guiones y minúsculas', () => {
  const limpia = A('limpiaCodigo'), valido = A('codigoValido'), muestra = A('muestraCodigo');
  assert.equal(limpia(' abcde-fgh23 '), 'ABCDEFGH23');
  assert.equal(valido(limpia('abcde fgh23')), true);
  for (const malo of ['ABCDEFGH2', 'ABCDEFGH234', 'ABCDEFGHI2', 'ABCDEFGHO2', 'ABCDEFGH02', 'ABCDEFGH12', '', 'ÑBCDEFGH23', null, undefined])
    assert.equal(valido(limpia(malo)), false, String(malo));
  assert.equal(limpia('<script>alert(1)</script>'), 'SCRIPTALERT1SCRIPT', 'lo que no es letra ni número se cae');
  const r = azar(11), ALF = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let i = 0; i < 500; i++) {
    const c = Array.from({ length: 10 }, () => r.pick([...ALF])).join('');
    assert.equal(valido(c), true, c);
    assert.equal(limpia(muestra(c)), c, 'mostrarlo y volverlo a limpiar da el mismo código');
  }
});

test('códigos: cada error del servidor tiene un mensaje en español y uno desconocido no deja la pantalla en blanco', () => {
  const canjeError = A('canjeError');
  for (const e of ['formato', 'no_existe', 'ya_usado', 'bloqueado', 'dispositivos', 'demasiados_intentos', 'red'])
    assert.ok(canjeError(e).length > 15, e);
  assert.ok(canjeError('lo_que_sea').startsWith('No se pudo'));
  assert.ok(canjeError(undefined).startsWith('No se pudo'));
});

// ---------- datos personales ----------
test('datos personales: correo, celular y autorización del acudiente para menores', () => {
  const datosError = A('datosError');
  const ok = { nombre: 'Ana Pérez', correo: 'ana@correo.co', telefono: '300 123 4567', ciudad: 'Medellín', genero: 'mujer', edad: '18_20', ocupacion: 'once', acepta: true };
  assert.equal(datosError(ok), null);
  assert.equal(datosError({ ...ok, correo: 'ana@correo' }).campo, 'correo');
  assert.equal(datosError({ ...ok, correo: 'ana correo.co' }).campo, 'correo');
  assert.equal(datosError({ ...ok, telefono: '12345' }).campo, 'telefono');
  assert.equal(datosError({ ...ok, telefono: '1'.repeat(16) }).campo, 'telefono');
  assert.equal(datosError({ ...ok, nombre: '   ' }).campo, 'nombre');
  assert.equal(datosError({ ...ok, acepta: false, edad: '16_17' }).texto, 'Falta la autorización de tu acudiente.');
  assert.equal(datosError({ ...ok, acepta: false }).texto, 'Falta tu autorización para guardar los datos.');
});

test('mensajes de Auth: nunca se muestra el error crudo en inglés', () => {
  const authError = A('authError');
  for (const e of [{ code: 'invalid_credentials' }, { message: 'Email not confirmed' }, { message: 'Failed to fetch' }, { message: 'over_email_send_rate_limit' }, { message: 'Algo raro' }, null])
    assert.ok(!/[a-z]_[a-z]|invalid|fetch/i.test(authError(e)), JSON.stringify(e));
});

test('WhatsApp: solo enlaces a wa.me y el texto va codificado (no se puede inyectar otra dirección)', () => {
  const waLink = A('waLink');
  assert.equal(waLink('300 123 4567', 'hola'), 'https://wa.me/573001234567?text=hola');
  assert.equal(waLink('', 'hola'), '', 'sin número no hay enlace');
  assert.equal(waLink('javascript:alert(1)', 'x'), 'https://wa.me/1?text=x');
  assert.ok(waLink('3001234567', 'a&b=c#d').endsWith('?text=a%26b%3Dc%23d'));
});

test('tipo de cuenta: cada rol va a su lugar', () => {
  const tipoCuenta = A('tipoCuenta');
  assert.equal(tipoCuenta(null), null);
  assert.equal(tipoCuenta({ rol: 'admin' }).destino, 'admin');
  assert.equal(tipoCuenta({ rol: 'estudiante' }, { equipo: [{ papel: 'gestor', institucion: 'Colegio A' }] }).destino, 'portal');
  assert.equal(tipoCuenta({ rol: 'estudiante' }, { equipo: [{ papel: 'docente' }] }).tipo, 'docente');
  assert.equal(tipoCuenta({ rol: 'estudiante' }, { nombres: ['Colegio A'] }).destino, 'app');
  assert.equal(tipoCuenta({ rol: 'estudiante' }, {}).tipo, 'independiente');
  assert.equal(tipoCuenta({ rol: 'estudiante' }, { equipo: 'no es lista' }) !== undefined, true);
});

// ---------- mezcla del avance entre dispositivos ----------
const est = loadScripts(['js/estado.js']);
const mezcla = get(est, 'estadoMezcla');
const junta = get(est, 'estadoJunta');

function estadoAlAzar(r) {
  const dia = d => new Date(AHORA + d * DIA).toISOString().slice(0, 10);
  const s = {};
  if (r.maybe(0.9)) s.xp = r.int(0, 5000);
  if (r.maybe(0.8)) { s.answered = r.int(0, 400); s.correct = r.int(0, s.answered); }
  if (r.maybe(0.8)) { s.lastDay = dia(-r.int(0, 10)); s.streak = r.int(0, 15); }
  if (s.lastDay || r.maybe(0.5)) s.maxStreak = r.int(s.streak || 0, 30);   // en la app la máxima va con la racha y nunca es menor
  if (r.maybe(0.6)) s.days = Object.fromEntries(Array.from({ length: r.int(0, 6) }, () => [dia(-r.int(0, 20)), r.int(1, 300)]));
  if (r.maybe(0.6)) s.exams = Object.fromEntries(Array.from({ length: r.int(0, 3) }, () => [r.pick(['e1', 'e2', 'e3', 'e4']), { best: r.int(0, 100), at: r.int(1, 1e6) }]));
  if (r.maybe(0.5)) s.saved = Object.fromEntries(Array.from({ length: r.int(0, 4) }, () => [r.pick(['a', 'b', 'c', 'd', 'e']), true]));
  if (r.maybe(0.5)) s.misCursos = Array.from({ length: r.int(0, 3) }, () => r.pick(['algebra', 'trig', 'preuda', 'preicfes']));
  if (r.maybe(0.2)) s.reinicio = r.int(0, 3);
  return s;
}

test('avance: al juntar dos dispositivos lo ganado nunca baja (5 000 pares al azar)', () => {
  const r = azar(2026);
  for (let i = 0; i < 5000; i++) {
    const a = estadoAlAzar(r), b = estadoAlAzar(r);
    if ((a.reinicio || 0) !== (b.reinicio || 0)) continue;   // con un reinicio manda el que reinició: se prueba aparte
    const m = mezcla(a, b), caso = JSON.stringify({ a, b });
    assert.equal(m.xp ?? 0, Math.max(a.xp || 0, b.xp || 0), `xp ${caso}`);
    assert.ok((m.maxStreak || 0) >= Math.max(a.maxStreak || 0, b.maxStreak || 0, m.streak || 0), `racha máxima ${caso}`);
    assert.ok((m.answered || 0) >= Math.max(a.answered || 0, b.answered || 0), `respondidas ${caso}`);
    assert.ok((m.correct || 0) <= (m.answered || 0), `aciertos ≤ respondidas ${caso}`);
    for (const x of [a, b]) {
      Object.entries(x.days || {}).forEach(([d, n]) => assert.ok(m.days[d] >= n, `día ${d} ${caso}`));
      Object.entries(x.exams || {}).forEach(([id, e]) => assert.ok(m.exams[id].best >= e.best, `examen ${id} ${caso}`));
      Object.keys(x.saved || {}).forEach(k => assert.ok(m.saved[k], `guardado ${k} ${caso}`));
      (x.misCursos || []).forEach(c => assert.ok(m.misCursos.includes(c), `curso ${c} ${caso}`));
    }
  }
});

test('avance: juntar es idempotente (volver a juntar con la nube no cambia nada)', () => {
  const r = azar(99);
  for (let i = 0; i < 3000; i++) {
    const a = estadoAlAzar(r), b = estadoAlAzar(r);
    const m = mezcla(a, b), m2 = mezcla(m, b);
    const clave = x => JSON.stringify({ xp: x.xp, maxStreak: x.maxStreak, answered: x.answered, correct: x.correct, days: x.days, exams: x.exams, saved: x.saved, misCursos: [...new Set(x.misCursos || [])].sort() });
    assert.equal(clave(m2), clave(m), JSON.stringify({ a, b }));
  }
});

test('avance: el reinicio más nuevo manda en los dos sentidos', () => {
  const viejo = { xp: 900, reinicio: 1, saved: { a: true } }, nuevo = { xp: 10, reinicio: 2 };
  assert.equal(mezcla(viejo, nuevo).xp, 10);
  assert.equal(mezcla(nuevo, viejo).xp, 10);
  assert.equal(mezcla(viejo, nuevo).saved, undefined, 'lo borrado por el reinicio no vuelve');
});

test('avance: datos basura de la nube (versiones viejas o rotas) no rompen la mezcla', () => {
  for (const nube of [null, undefined, {}, { xp: 'mucho' }, { days: null }, { exams: { e1: null } }, { misCursos: [] }, { tutorias: [{ x: 1 }] }]) {
    const m = mezcla({ xp: 5, exams: { e1: { best: 3, at: 1 } } }, nube);
    assert.equal(m.xp, 5, JSON.stringify(nube));
    assert.equal(m.tutorias, undefined, 'lo que ya no es del avance no vuelve');
  }
});

test('avance: dos pestañas de cuentas distintas no se mezclan', () => {
  const s = { cuenta: { uid: 'A' }, done: { l1: 1 }, secs: {}, xp: 5 };
  assert.equal(junta(s, { cuenta: { uid: 'B' }, done: { l9: 1 }, xp: 999 }), false);
  assert.equal(s.xp, 5);
  assert.equal(s.done.l9, undefined);
  assert.equal(junta(s, { cuenta: { uid: 'A' }, done: { l2: 1 }, secs: {}, xp: 7 }), true);
  assert.deepStrictEqual(Object.keys(s.done).sort().join(), 'l1,l2', 'las lecciones se suman');
  assert.equal(s.xp, 7);
});

// ---------- errores que se mandan a la base ----------
test('errores: no viajan tokens ni lo que escribió el estudiante, y el ruido del navegador no se manda', () => {
  const ctx = loadScripts(['js/errores.js']);
  const ficha = get(ctx, 'errorFicha');
  const f = ficha('Unexpected token "Juan Esteban Gómez Restrepo 3001234567" is not valid JSON', 'https://zuka.app/js/app.js?access_token=eyJabc.def#x', 12);
  assert.ok(!/Restrepo|3001234567/.test(f.mensaje), f.mensaje);
  assert.equal(f.origen, '/js/app.js');
  const g = ficha('fallo en https://x.supabase.co/rest/v1/perfiles?select=*&apikey=sb_secret_123 al cargar', '', 0);
  assert.ok(!/apikey|sb_secret/.test(g.mensaje), g.mensaje);
  assert.equal(ficha('Script error.', '', 0), null);
  assert.equal(ficha('ResizeObserver loop limit exceeded', '', 0), null);
  assert.equal(ficha('x', 'chrome-extension://abc/x.js', 1), null);
  assert.equal(ficha('   ', '', 1), null);
  assert.equal(ficha('a'.repeat(5000), '', -3).mensaje.length, 300);
  assert.equal(ficha('x', '', -3).linea, 0);
  assert.equal(ficha('x', '', 2.5).linea, 0);
});

test('errores: sin sesión no se manda nada y cada error va una sola vez, con tope por sesión', () => {
  const ctx = loadScripts(['js/errores.js']);
  const manda = get(ctx, 'errorManda'), ficha = get(ctx, 'errorFicha');
  const llamadas = [];
  const cuenta = { sb: { rpc: (n, p) => { llamadas.push(p); return Promise.resolve(); } }, user: { id: 'u' } };
  manda(ficha('a', '/x.js', 1), { sb: cuenta.sb, user: null });
  assert.equal(llamadas.length, 0, 'sin sesión no');
  manda(ficha('a', '/x.js', 1), { sb: cuenta.sb, user: { offline: true } });
  assert.equal(llamadas.length, 0, 'sin conexión no');
  for (let i = 0; i < 3; i++) manda(ficha('a', '/x.js', 1), cuenta);
  assert.equal(llamadas.length, 1, 'el mismo error una vez');
  for (let i = 0; i < 20; i++) manda(ficha(`b${i}`, '/x.js', 1), cuenta);
  assert.equal(llamadas.length, 5, 'tope de cinco por sesión');
  const rota = { sb: { rpc: () => { throw new Error('caído'); } }, user: { id: 'u' } };
  assert.doesNotThrow(() => get(loadScripts(['js/errores.js']), 'errorManda')(ficha('z', '/x.js', 1), rota), 'avisar de un fallo no puede fallar');
});

// ---------- redirección después de entrar ----------
// cuenta.js calcula al cargar adónde volver con ?admin=…; solo puede ser una ruta del mismo sitio en /admin o el portal.
function vuelta(search) {
  const ctx = vm.createContext({ console, Math, setTimeout, clearTimeout, setInterval() {}, addEventListener() {}, location: { hostname: 'zukaapp-mu.vercel.app', search },
    document: { addEventListener() {}, createElement: () => ({}), head: { appendChild() {} } } });
  ctx.window = ctx;
  for (const f of ['js/acceso.js', 'js/cuenta.js']) vm.runInContext(read(f), ctx, { filename: path.join(ROOT, f) });
  return vm.runInContext('entradaVuelta', ctx);
}

test('entrar: la vuelta después de entrar nunca sale del sitio (redirección abierta)', () => {
  assert.equal(vuelta('?admin=%2Finstituciones%2Fportal%2F%3Fi%3D9'), '/instituciones/portal/?i=9');
  assert.equal(vuelta('?admin=/admin/'), '/admin/');
  for (const malo of ['https://evil.com', '//evil.com', '/%2F%2Fevil.com', '/admin/\\evil.com', '%2F%2Fevil.com%2Fadmin%2F', '/\\evil.com/admin/',
    'javascript:alert(1)', '/admin', '/otra/', '%E0%A4%A', '/admin/%5C%5Cevil.com', ' /admin/', '/instituciones/portal']) {
    const v = vuelta(`?admin=${encodeURIComponent(malo)}`);
    assert.ok(v === '/admin/' || (v.startsWith('/admin/') || v.startsWith('/instituciones/portal/')) && !v.includes('\\') && !v.startsWith('//'), `${malo} → ${v}`);
    assert.ok(!/^[a-z]+:/i.test(v) && new URL(v, 'https://zukaapp-mu.vercel.app').origin === 'https://zukaapp-mu.vercel.app', `${malo} → ${v}`);
  }
  assert.equal(vuelta(''), '/admin/');
});

// ---------- escapado de HTML ----------
test('escapado: las cinco funciones esc() neutralizan etiquetas y comillas de atributos', () => {
  const fuentes = { 'js/ui.js': read('js/ui.js') };
  const ui = vm.createContext({});
  vm.runInContext(fuentes['js/ui.js'].match(/function esc\(s\) \{[\s\S]*?\n\}/)[0], ui);
  const funciones = [['js/ui.js', vm.runInContext('esc', ui)]];
  for (const f of ['admin/panel.js', 'instituciones/portal/portal.js', 'instituciones/publico.js']) {
    const linea = read(f).match(/^const esc = .*$/m)[0];
    funciones.push([f, vm.runInContext(`${linea}; esc`, vm.createContext({}))]);
  }
  const ataques = ['<img src=x onerror=alert(1)>', '"><script>alert(1)</script>', "' onmouseover='alert(1)", '&lt;', null, undefined, 0];
  for (const [f, esc] of funciones) {
    for (const x of ataques) {
      const out = esc(x);
      assert.ok(!/[<>"']/.test(out), `${f}: ${x} → ${out}`);
    }
    assert.equal(esc('Ana & Beto'), 'Ana &amp; Beto', f);
    assert.equal(esc(0), '0', `${f}: el cero se muestra`);
  }
});

// ---------- subida del avance a la nube (con un Supabase de mentira) ----------
// Cada prueba arma su propio contexto con S, Cuenta y un cliente que responde lo que se le pida.
function nubeFalsa({ nube = null, fallaLeer = false, fallaSubir = false, lanza = false, antes } = {}) {
  const subidas = [];
  const sb = {
    from: () => ({
      select: () => ({ eq: () => ({ maybeSingle: async () => {
        if (antes) await antes();
        if (lanza) throw new Error('Failed to fetch');
        return fallaLeer ? { data: null, error: { message: 'red' } } : { data: nube ? { datos: nube } : null, error: null };
      } }) }),
      upsert: async fila => { subidas.push(fila); return fallaSubir ? { error: { message: 'red' } } : { error: null }; },
    }),
  };
  return { sb, subidas };
}
function contextoEstado(S, cuenta, almacen = new Map()) {
  const ctx = vm.createContext({ console, Math, JSON, Date, Promise, setTimeout, clearTimeout, S, Cuenta: cuenta, uso: { ans: null },
    save() {}, DEFAULTS: () => ({ xp: 0, streak: 0 }), KEY: 'zuka-v1',
    localStorage: { getItem: k => (almacen.has(k) ? almacen.get(k) : null), setItem: (k, v) => almacen.set(k, String(v)), removeItem: k => almacen.delete(k) } });
  vm.runInContext(read('js/estado.js'), ctx, { filename: path.join(ROOT, 'js/estado.js') });
  return ctx;
}

test('nube: sin red o con error al leer, el avance del celular queda intacto y no se sube nada', async () => {
  for (const op of [{ fallaLeer: true }, { lanza: true }]) {
    const S = { xp: 50, cuenta: { uid: 'u1' } }, n = nubeFalsa(op);
    const ctx = contextoEstado(S, { sb: n.sb, user: { id: 'u1' } });
    assert.equal(await vm.runInContext('estadoSync()', ctx), false, JSON.stringify(op));
    assert.equal(S.xp, 50);
    assert.equal(n.subidas.length, 0);
  }
});

test('nube: se junta con lo que había arriba y se sube la mezcla; si falla la subida, se reintenta después', async () => {
  const S = { xp: 50, days: { '2026-12-01': 10 }, cuenta: { uid: 'u1' } };
  const n = nubeFalsa({ nube: { xp: 80, days: { '2026-11-30': 20 } } });
  const ctx = contextoEstado(S, { sb: n.sb, user: { id: 'u1' } });
  assert.equal(await vm.runInContext('estadoSync()', ctx), true);
  assert.equal(S.xp, 80, 'baja lo ganado en el otro dispositivo');
  assert.equal(S.days['2026-11-30'], 20);
  assert.equal(n.subidas[0].usuario, 'u1');
  assert.equal(n.subidas[0].datos.days['2026-12-01'], 10, 'y sube lo de este');
  const m = nubeFalsa({ fallaSubir: true }), S2 = { xp: 5, cuenta: { uid: 'u2' } };
  const ctx2 = contextoEstado(S2, { sb: m.sb, user: { id: 'u2' } });
  assert.equal(await vm.runInContext('estadoSync()', ctx2), false);
  assert.equal(vm.runInContext('estadoSubido', ctx2), '', 'no se marca como subido: el próximo envío lo intenta otra vez');
});

test('nube: si cambia la cuenta a mitad de la sincronización, el avance de una no cae en la otra', async () => {
  const cuenta = { user: { id: 'u1' } }, S = { xp: 7, cuenta: { uid: 'u1' } };
  const n = nubeFalsa({ nube: { xp: 9999 }, antes: async () => { cuenta.user = { id: 'u2' }; S.cuenta.uid = 'u2'; } });
  cuenta.sb = n.sb;
  const ctx = contextoEstado(S, cuenta);
  assert.equal(await vm.runInContext('estadoSync()', ctx), false);
  assert.equal(S.xp, 7, 'la XP de u1 no se pasa a u2');
  assert.equal(n.subidas.length, 0);
});

test('nube: dos sincronizaciones a la vez hacen una sola subida; sin sesión o sin conexión no se intenta', async () => {
  const S = { xp: 1, cuenta: { uid: 'u1' } }, n = nubeFalsa({ nube: { xp: 2 } });
  const ctx = contextoEstado(S, { sb: n.sb, user: { id: 'u1' } });
  const [a, b] = await vm.runInContext('Promise.all([estadoSync(), estadoSync()])', ctx);
  assert.equal(a && b, true);
  assert.equal(n.subidas.length, 1);
  for (const cuenta of [{ sb: n.sb, user: null }, { sb: n.sb, user: { id: 'u1', offline: true } }, { sb: null, user: { id: 'u1' } }, { sb: n.sb, user: { id: 'otro' } }])
    assert.equal(await vm.runInContext('estadoSync()', contextoEstado({ xp: 1, cuenta: { uid: 'u1' } }, cuenta)), false, JSON.stringify(cuenta.user));
});

test('nube: lo que quedó sin subir de una cuenta se aparta y vuelve solo a esa cuenta', () => {
  const almacen = new Map();
  const S = { xp: 40, done: { l1: 1 }, secs: { l1: 30 }, cuenta: { uid: 'u1' } };
  const ctx = contextoEstado(S, { user: null }, almacen);
  vm.runInContext("estadoAparta('u1'); estadoLimpia()", ctx);
  assert.equal(S.xp, 0, 'la siguiente persona no hereda la XP');
  const S2 = { xp: 3, done: {}, secs: { l1: 10 } };
  const ctx2 = contextoEstado(S2, { user: null }, almacen);
  vm.runInContext("estadoRecupera('u2')", ctx2);
  assert.equal(S2.xp, 3, 'otra cuenta no recibe lo apartado');
  vm.runInContext("estadoRecupera('u1')", ctx2);
  assert.equal(S2.xp, 40);
  assert.equal(S2.done.l1, 1);
  assert.equal(S2.secs.l1, 30);
  assert.equal(almacen.has('zuka-pend-u1'), false, 'y se borra al recuperarlo');
  almacen.set('zuka-pend-u3', '{roto');
  assert.doesNotThrow(() => vm.runInContext("estadoRecupera('u3')", ctx2), 'una copia dañada no tumba la app');
});

// ---------- resumen del mundo que todavía no está en el servidor ----------
// Los PDF no van a GitHub (pedido del usuario) y en producción daban 404: el enlace llevaba a una página de error.
test('resumen del mundo: si el PDF no está publicado, el enlace se cambia por un aviso «en preparación»', async () => {
  const app = read('js/app.js');
  assert.match(app, /resumenRevisa\(/, 'el mundo revisa su resumen al pintarse');
  const fn = app.match(/(?:async )?function resumenRevisa\([\s\S]*?\n\}/)[0];
  const hace = async (status, lanza = false) => {
    const a = { href: 'media/resumenes/x.pdf', attrs: {}, cls: new Set(), small: { textContent: 'PDF' },
      isConnected: true, setAttribute(k, v) { this.attrs[k] = v; }, removeAttribute(k) { delete this.attrs[k]; },
      classList: { add: c => a.cls.add(c) }, querySelector: () => a.small };
    const ctx = vm.createContext({ fetch: async () => { if (lanza) throw new Error('sin red'); return { ok: status === 200, status }; }, Promise });
    vm.runInContext(`${fn}; this.r = resumenRevisa`, ctx);
    await ctx.r(a);
    return a;
  };
  const falta = await hace(404);
  assert.equal(falta.attrs['aria-disabled'], 'true');
  assert.equal(falta.attrs.href, undefined, 'sin enlace a la página de error');
  assert.ok(falta.cls.has('locked'));
  assert.match(falta.small.textContent, /preparación/);
  const esta = await hace(200);
  assert.equal(esta.attrs['aria-disabled'], undefined, 'si existe, el enlace queda igual');
  const sinRed = await hace(0, true);
  assert.equal(sinRed.attrs['aria-disabled'], undefined, 'sin conexión no se juzga: puede estar guardado');
});

// ---------- video que no carga (Bunny caído o sin red) ----------
// Encontrado en el QA del 2026-12-01 con Bunny suspendido: hls.js fallaba sin llamar a onFail y la lección no tenía onFail,
// así que el estudiante veía un video negro aunque la lección trae escenas de respaldo.
test('video: si hls.js se rinde, el reproductor avisa (onFail) igual que cuando falla el <video>', () => {
  const p = read('js/player.js');
  const h = p.match(/this\.hls\.on\(Hls\.Events\.ERROR,[^\n]*/)[0];
  const codigo = h.replace(/\/\/.*$/, '');   // lo que hace la línea, sin el comentario
  assert.match(codigo, /if \(d\.fatal\) this\.fallo\(\)/, h);
  assert.match(p, /fallo\(\) \{ this\.stall\(\); if \(this\.dead \|\| this\.fallado\) return; this\.fallado = true; this\.opts\.onFail\?\.\(\); \}/, 'fallo() avisa a onFail una sola vez y nunca después de destruir');
});

test('video: la lección cambia a sus escenas de respaldo cuando el video no carga', () => {
  const app = read('js/app.js');
  const i = app.indexOf('const conVideo = clips[n];');
  const llamada = app.slice(i, app.indexOf('player.play();', i));
  assert.match(llamada, /onFail/, 'la lección pasa onFail');
  assert.match(llamada, /scenes/, 'y monta las escenas');
});

// ---------- contraste del texto en el color del curso (WCAG 2.1 AA) ----------
// En el recorrido del 2026-12-01 «Nivel 1-1» (3.26:1) y «0/26» (3.44:1) no llegaban a 4.5:1 en tema claro: usaban una
// mezcla fija del 70 % del color del curso en vez de --c-ink, que en tema claro lleva más tinta.
test('contraste: el texto en el color de cualquier curso se lee en los dos temas (≥ 4.5:1)', () => {
  const css = read('css/styles.css');
  const hex = h => h.match(/\w\w/g).map(x => parseInt(x, 16));
  const lum = c => c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const mezcla = (a, b, p) => a.map((v, i) => v * p + b[i] * (1 - p));
  const temas = {
    oscuro: { mix: +css.match(/:root \{[\s\S]*?--ink-mix: (\d+)%/)[1] / 100, ink: '#e9ecff', fondos: css.match(/^ {2}--bg: (#\w+); --bg2: (#\w+); --card: (#\w+);/m).slice(1) },
    claro: { mix: +css.match(/data-theme="light"\] \{[\s\S]*?--ink-mix: (\d+)%/)[1] / 100, ink: css.match(/data-theme="light"\] \{[\s\S]*?--ink: (#\w+)/)[1], fondos: ['#f4f6fb', '#ffffff', '#e9edf6'] },
  };
  temas.oscuro.ink = css.match(/:root \{[\s\S]*?--ink: (#\w+)/)[1];
  const colores = [...new Set([...read('js/data.js').matchAll(/color: '(#[0-9a-fA-F]{6})'/g), ...fs.readdirSync(path.join(ROOT, 'js/courses')).flatMap(f => [...read(`js/courses/${f}`).matchAll(/color: '(#[0-9a-fA-F]{6})'/g)])].map(m => m[1].toLowerCase()))];
  assert.ok(colores.length >= 8, `colores de curso: ${colores.length}`);
  const malos = [];
  for (const [tema, t] of Object.entries(temas)) for (const c of colores) for (const f of t.fondos) {
    const r = ratio(mezcla(hex(c.slice(1)), hex(t.ink.slice(1)), t.mix), hex(f.slice(1)));
    if (r < 4.5) malos.push(`${tema} ${c} sobre ${f}: ${r.toFixed(2)}`);
  }
  assert.deepStrictEqual(malos, []);
  const fijas = ['css/styles.css', 'css/inicio.css'].flatMap(f => [...read(f).matchAll(/[^{}]+\{[^}]*\bcolor: color-mix\(in srgb, var\(--c\) \d+%, var\(--ink\)\)/g)].map(m => `${f}: ${m[0].trim().slice(0, 60)}`));
  assert.deepStrictEqual(fijas, [], 'el texto en color del curso usa --c-ink (su mezcla depende del tema)');
});
