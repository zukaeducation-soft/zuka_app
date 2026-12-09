// Clase con tutor (spec 2026-12-09-clase-con-tutor): la explicación como conversación socrática sobre las escenas de Explora.
// Aquí se prueba lo puro: cómo se arma el tramo, cómo responde una pregunta, el ánimo y las reglas de un guion.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, shell } = require('./load');

const MOTOR = ['js/explora.js', 'js/explora-angulo.js', 'js/explora-numeros.js', 'js/explora-escenas.js', 'js/explora-lectura.js', 'js/explora-mate.js'];
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const js = fs.readdirSync(path.join(ROOT, 'js'));
const contenido = js.filter(f => /^explora-.+\.js$/.test(f) && !MOTOR.includes(`js/${f}`)).map(f => `js/${f}`);
contenido.sort((a, b) => html.indexOf(`src="${a}"`) - html.indexOf(`src="${b}"`));
const guiones = js.filter(f => /^tutor-.+\.js$/.test(f)).map(f => `js/${f}`);
const ctx = loadScripts([...MOTOR, 'js/games/int-kit.js', ...contenido, 'js/tutor.js', ...guiones]);
const EXPLORA = get(ctx, 'EXPLORA'), TUTOR = get(ctx, 'TUTOR');
const tutorActos = get(ctx, 'tutorActos'), tutorResponde = get(ctx, 'tutorResponde'), tutorAnimo = get(ctx, 'tutorAnimo'), tutorRevisa = get(ctx, 'tutorRevisa');
const EMOJI = /\p{Extended_Pictographic}/u;

test('el tutor viene con la app: antes de player.js, con sus estilos, y makePlayer lo prueba primero', () => {
  const sw = shell();
  for (const f of ['js/tutor.js', ...guiones]) {
    assert.ok(html.includes(`src="${f}"`), `${f} en index.html`);
    assert.ok(html.indexOf(`src="${f}"`) < html.indexOf('src="js/player.js"'), `${f} antes de player.js`);
    assert.ok(html.indexOf(`src="${f}"`) > html.indexOf('src="js/explora.js"'), `${f} después de explora.js`);
  }
  assert.ok(html.includes('href="css/tutor.css"') && sw.includes("'css/tutor.css'"), 'css/tutor.css en la página y en el service worker');
  assert.ok(html.indexOf('css/tutor.css') < html.indexOf('css/marca-ui.css'), 'marca-ui.css sigue de última');
  const player = fs.readFileSync(path.join(ROOT, 'js/player.js'), 'utf8');
  const mp = player.slice(player.indexOf('const makePlayer'));
  assert.ok(mp.indexOf('tutorPlayer(host, lesson, course, opts)') > 0 && mp.indexOf('tutorPlayer(') < mp.indexOf('exploraPlayer('), 'makePlayer: tutor, luego Explora');
});

test('hay al menos una clase con tutor y cada una tiene su explicación de Explora', () => {
  assert.ok(Object.keys(TUTOR).length >= 1);
  for (const id of Object.keys(TUTOR)) assert.ok(EXPLORA[id], id);
});

for (const [id, g] of Object.entries(TUTOR)) {
  const def = EXPLORA[id], n = def.pasos.length;
  test(`${id}: el guion cumple las reglas (una correcta, pista propia por error, ninguna delata, sin emojis)`, () => {
    assert.deepEqual([...tutorRevisa(id, g, def)], []);
  });

  test(`${id}: antes de cada explicación hay una pregunta (primero se predice, luego se muestra)`, () => {
    def.pasos.forEach((p, k) => {
      if (p.tipo !== 'muestra') return;
      assert.ok((g.pasos[k]?.antes || []).some(a => a.elige), `paso ${k}: «${p.texto.slice(0, 40)}…» sin pregunta antes`);
    });
  });

  test(`${id}: el tramo completo pasa por todos los pasos una vez, en orden, y cierra con la pregunta final`, () => {
    for (const nivel of ['cero', 'medio', 'repaso']) {
      const actos = tutorActos(def, g, nivel, 0, n - 1);
      const vistos = actos.filter(a => a.tipo === 'paso' || a.tipo === 'salta').map(a => a.k);
      assert.equal(vistos.join(), def.pasos.map((_, k) => k).join(), nivel);
      assert.equal(actos.at(-1).k, n - 1, 'termina en el resumen');
      assert.ok(actos.at(-2).final && actos.at(-2).tipo === 'elige', 'justo antes, la pregunta que conecta todo');
      assert.equal(actos.filter(a => a.final).length, 1);
      assert.ok(actos.every(a => !a.solo || a.solo === nivel), 'solo lo de su nivel');
    }
  });

  test(`${id}: se ramifica por nivel (ayuda extra a quien empieza de cero, sin calentamiento a quien repasa)`, () => {
    const cero = tutorActos(def, g, 'cero', 0, n - 1), repaso = tutorActos(def, g, 'repaso', 0, n - 1);
    assert.ok(cero.some(a => a.solo === 'cero'), 'algo solo para principiantes');
    assert.ok(repaso.some(a => a.tipo === 'salta'), 'algo que se salta quien repasa');
    assert.ok(!cero.some(a => a.tipo === 'salta'), 'quien empieza de cero no se salta nada');
    assert.ok(cero.length > repaso.length);
  });

  test(`${id}: un tramo intermedio no trae la pregunta final ni pasos de otros capítulos`, () => {
    const actos = tutorActos(def, g, 'medio', 3, 4);
    assert.equal(actos.filter(a => a.tipo === 'paso').map(a => a.k).join(), '3,4');
    assert.ok(!actos.some(a => a.final));
  });

  test(`${id}: nada de lo que dice el tutor lleva emojis ni es un párrafo largo`, () => {
    for (const a of tutorActos(def, g, 'cero', 0, n - 1)) {
      for (const t of [a.di, a.elige, a.bien, ...(a.opciones || []).flatMap(o => [o.t, o.pista])].filter(Boolean)) {
        assert.ok(!EMOJI.test(t), t);
        assert.ok(t.replace(/[$*\\]/g, '').length <= 220, `largo: ${t}`);
      }
    }
  });
}

test('responder: la equivocada devuelve su pista y no cierra; la correcta cierra', () => {
  const a = { elige: '¿2 + 2?', opciones: [{ t: '22', pista: 'Eso es pegar las cifras, no juntarlas.' }, { t: '4', ok: true }] };
  assert.equal(tutorResponde(a, 0).ok, false);
  assert.equal(tutorResponde(a, 0).pista, a.opciones[0].pista);
  assert.equal(tutorResponde(a, 1).ok, true);
  assert.equal(tutorResponde(a, 1).pista, undefined);
});

test('ánimo: distinto a la primera que tras fallar, variado, con el nombre de vez en cuando y sin emojis', () => {
  const primera = [0, 1, 2, 3].map(k => tutorAnimo(true, k, '')), tras = [0, 1, 2, 3].map(k => tutorAnimo(false, k, ''));
  assert.ok(new Set(primera).size >= 3 && new Set(tras).size >= 3, 'varía');
  assert.ok(primera.every(t => !tras.includes(t)), 'no es lo mismo acertar de una que después de fallar');
  assert.ok([0, 1, 2, 3, 4, 5].some(k => tutorAnimo(true, k, 'Ana').includes('Ana')));
  assert.ok([...primera, ...tras].every(t => !EMOJI.test(t) && !/¡/.test(t)), 'sobrio');
});

test('la revisión de guiones atrapa los errores típicos', () => {
  const def = { caps: ['A', 'B'], pasos: [{ cap: 0, tipo: 'muestra', texto: 'x', idea: 'y', momentos: [] }, { cap: 1, tipo: 'cierre', texto: 'x', idea: 'y' }] };
  const q = opciones => ({ elige: '¿Cuánto sube por minuto?', opciones });
  const base = ops => ({ saludo: 'Hola.', pasos: { 0: { antes: [q(ops)] } }, final: q([{ t: 'tres', ok: true }, { t: 'uno', pista: 'Mira cuánto cambia en cada paso.' }, { t: 'dos', pista: 'Cuenta otra vez los pasos que avanza.' }]) });
  const mal = ops => tutorRevisa('x', base(ops), def).join(' | ');
  const bien = mal([{ t: 'tres', ok: true }, { t: 'uno', pista: 'Mira cuánto cambia en cada paso.' }, { t: 'dos', pista: 'Cuenta otra vez los pasos que avanza.' }]);
  assert.doesNotMatch(bien, /correcta|pista|delata|pregunta antes/, 'las opciones están bien');
  assert.match(bien, /empieza de cero/);
  assert.match(bien, /repasa/);
  assert.match(bien, /dos pausas/);
  assert.match(mal([{ t: 'tres', ok: true }, { t: 'cuatro', ok: true }, { t: 'dos', pista: 'Cuenta otra vez los pasos que avanza.' }]), /una sola correcta/);
  assert.match(mal([{ t: 'tres', ok: true }, { t: 'uno' }, { t: 'dos', pista: 'Cuenta otra vez los pasos que avanza.' }]), /sin pista/);
  assert.match(mal([{ t: 'tres', ok: true }, { t: 'uno', pista: 'Cuenta otra vez los pasos que avanza.' }, { t: 'dos', pista: 'Cuenta otra vez los pasos que avanza.' }]), /repetida/);
  assert.match(mal([{ t: 'tres', ok: true }, { t: 'uno', pista: 'No es uno: la respuesta es tres, mira bien.' }, { t: 'dos', pista: 'Cuenta otra vez los pasos que avanza.' }]), /delata/);
  assert.match(tutorRevisa('x', { ...base([{ t: 'tres', ok: true }, { t: 'uno', pista: 'Mira cuánto cambia en cada paso.' }, { t: 'dos', pista: 'Cuenta otra vez los pasos que avanza.' }]), final: null }, def).join(), /pregunta final/);
  assert.match(tutorRevisa('x', { ...base([{ t: 'tres', ok: true }, { t: 'uno', pista: 'Mira cuánto cambia en cada paso.' }, { t: 'dos', pista: 'Cuenta otra vez los pasos que avanza.' }]), pasos: { 7: { antes: [{ di: 'Hola' }] } } }, def).join(), /no existe/);
});

test('Ajustes deja volver a la explicación clásica y el tutor no revive la IA ni quita vidas', () => {
  const app = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8'), tutor = fs.readFileSync(path.join(ROOT, 'js/tutor.js'), 'utf8');
  assert.match(app, /data-set="tutor"/);
  assert.match(app, /tutor: true/);
  assert.ok(!/fetch\(|supabase|loseHeart|mide\(/.test(tutor), 'sin red, sin vidas, sin medida');
});

test('el tutor va con los paquetes que se piden al abrir el curso, y Tutorías sigue en el arranque', () => {
  const lista = fs.readFileSync(path.join(ROOT, 'js/paquetes/lista.js'), 'utf8');
  const arranque = [...lista.matchAll(/zuka-a\d+\.[0-9a-f]+\.js/g)].map(m => fs.readFileSync(path.join(ROOT, 'js/paquetes', m[0]), 'utf8')).join('\n');
  assert.ok(arranque.includes('function renderTutorias'), 'js/tutorias.js no es del tutor: se queda en el arranque');
  assert.ok(!arranque.includes('function tutorPlayer'), 'el motor del tutor no pesa en el arranque');
});

// --- lo que se trajo del método «profesor» (2026-12-09): pistas que crecen, diario de errores, otra explicación, rachas ---
const tutorPistas = get(ctx, 'tutorPistas'), tutorPista = get(ctx, 'tutorPista'), tutorRepaso = get(ctx, 'tutorRepaso');

test('pistas que crecen: las del guion en orden; sin ellas, la del paso si no es la reacción a un error; al final avisa', () => {
  const def = { pasos: [{ tipo: 'dibujo', pista: 'Cuenta los pasos.' }, { tipo: 'dibujo' }, { tipo: 'hoja', pista: 'Esa no cambia si alguien cocina.' }, { tipo: 'hoja', pista: 'Escoge la frase que lo dice.' }] };
  const l = tutorPistas({ pasos: { 0: { pistas: ['Mira el eje.', 'Reparte en partes iguales.'] } } }, def, 0);
  assert.equal([...l].join('|'), 'Mira el eje.|Reparte en partes iguales.', 'con pistas del guion, la de Explora no se repite');
  assert.equal(tutorPista(l, 1), 'Reparte en partes iguales.');
  assert.match(tutorPista(l, 2), /todas las pistas/);
  assert.equal([...tutorPistas({ pasos: {} }, def, 0)].join(), 'Cuenta los pasos.');
  assert.equal(tutorPistas({ pasos: {} }, def, 1).length, 0);
  assert.equal(tutorPistas({ pasos: {} }, def, 2).length, 0, '«Esa…» es lo que dice Explora tras un error');
  assert.equal(tutorPistas({ pasos: {} }, def, 3).length, 1, '«Escoge…» sí sirve como pista');
});

test('diario de errores: lo fallado en partes anteriores vuelve como calentamiento, máximo dos y nunca lo que aún no se ha visto', () => {
  const [id, g] = Object.entries(TUTOR)[0], def = EXPLORA[id];
  const claves = tutorActos(def, g, 'cero', 0, def.pasos.length - 1).filter(a => a.clave).map(a => a.clave);
  assert.ok(claves.length >= 5 && new Set(claves).size === claves.length, 'cada pregunta tiene su clave');
  assert.equal(tutorActos(def, g, 'repaso', 0, def.pasos.length - 1).filter(a => a.clave).every(a => claves.includes(a.clave)), true, 'la clave no depende del nivel');
  const k3 = +claves[2].split(':')[0];
  assert.equal(tutorRepaso(g, claves, 0).length, 0, 'al empezar no hay nada que repasar');
  const r = tutorRepaso(g, claves, k3 + 1);
  assert.equal(r.length, 2);
  assert.ok(r.every(a => a.tipo === 'elige' && a.repaso && +a.repaso.split(':')[0] <= k3));
  assert.equal(tutorRepaso(g, ['99:0', 'x'], 50).length, 0, 'una clave vieja no rompe nada');
});

test('rachas: tres seguidas a la primera se reconocen; tras un fallo no', () => {
  assert.match(tutorAnimo(true, 1, '', 3), /3 seguidas/);
  assert.ok(!/seguidas/.test(tutorAnimo(true, 1, '', 2)) && !/seguidas/.test(tutorAnimo(false, 1, '', 3)));
});

test('cada «¿cómo vamos?» trae otra forma de explicarlo, distinta de la explicación', () => {
  for (const [id, g] of Object.entries(TUTOR)) {
    const def = EXPLORA[id], vs = Object.values(g.pasos).flatMap(p => p.despues || []).filter(a => a.vamos != null);
    assert.ok(vs.length >= 2, `${id}: al menos dos pausas`);
    for (const a of vs) {
      assert.ok(a.otra && a.otra.length > 40, `${id}: paso ${a.vamos}`);
      assert.ok(!def.pasos[a.vamos].momentos.some(m => m.dice === a.otra) && a.otra !== def.pasos[a.vamos].texto);
    }
  }
});

test('ritmo: el tutor deja leer según el largo y las explicaciones esperan «Sigue» del estudiante', () => {
  const tutorLectura = get(ctx, 'tutorLectura');
  assert.ok(tutorLectura('Mira.') >= 700);
  assert.ok(tutorLectura('una '.repeat(15)) > tutorLectura('una '.repeat(5)));
  assert.equal(tutorLectura('una '.repeat(200)), 4500);
  assert.ok(get(ctx, 'TU_PALABRA') >= 60, 'palabra a palabra, sin prisa');
  const src = require('fs').readFileSync(require('path').join(ROOT, 'js/tutor.js'), 'utf8');
  assert.match(src, /decir\(txt, listo\)/, 'cada momento de la explicación pasa por el tutor');
  assert.match(src, /tu-sigue/);
});

test('todo el Preicfes va con clase con tutor: cada lección con explicación tiene su guion (pedido del 2026-12-09)', () => {
  const faltan = Object.keys(EXPLORA).filter(id => id.startsWith('icf-') && !TUTOR[id]);
  assert.deepEqual(faltan, []);
});

test('los guiones viajan con su curso, no en el paquete común', () => {
  const { plan } = require('../tools/empaquetar');
  const p = plan();
  for (const f of guiones) assert.ok(!p.grupos.comun.includes(f), `${f} quedó en el común`);
});
