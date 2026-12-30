// Ciencias del Preicfes «desde cero» (spec 2026-12-04-ciencias-desde-cero): los 16 mundos tienen versión detallada y, en los
// diez que se escribieron en esta entrega, el estudiante mueve la escena en vez de solo tocar una opción.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { loadScripts, get, ROOT, enRepo } = require('./load');

const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const cursos = enRepo(html).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const enHtml = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...cursos, ...enHtml, 'js/simulacros.js', 'js/simulacros-icf.js']);
const EXPLORA = get(ctx, 'EXPLORA'), SIM = get(ctx, 'SIM');
const curso = get(ctx, 'COURSES').find(c => c.id === 'preicfes');
const lecciones = curso.units.flatMap(u => u.lessons).filter(l => l.id.startsWith('icf-cn-'));
const NUEVOS = ['atomo', 'energia', 'celula', 'reacciones', 'ecosistemas', 'gases', 'herencia', 'ondas', 'electrico', 'cts'];
const mundoDe = id => /^icf-cn-([a-z]+)-\d+$/.exec(id)[1];

// Se responde moviendo la escena: una simulación, un mundo que corre o un dibujo con manijas o piezas que se arrastran.
const mueve = p => p.tipo === 'simula' || p.tipo === 'vive' || (p.tipo === 'dibujo' && (p.manijas || p.asas || p.metas))
  || ['recta', 'saltos', 'capas', 'casillas', 'conjunto', 'rejilla'].includes(p.tipo);

test('todas las lecciones de Ciencias tienen versión detallada y viene con la app', () => {
  assert.ok(lecciones.length >= 44);
  for (const l of lecciones) assert.ok(EXPLORA[l.id]?.detalle || EXPLORA[l.id]?.narra, `${l.id}: sin «Desde cero»`);
  for (const m of new Set(lecciones.map(l => mundoDe(l.id)))) assert.ok(enHtml.includes(`js/explora-det-icf-cn-${m}.js`), `${m}: su archivo no está en index.html`);
});

test('en los diez mundos nuevos cada lección tiene tres «Tu turno» o más que se responden moviendo la escena', () => {
  for (const l of lecciones.filter(l => NUEVOS.includes(mundoDe(l.id)))) {
    const L = EXPLORA[l.id], turnos = L.pasos.filter(p => p.tipo !== 'muestra' && p.tipo !== 'cierre');
    const n = turnos.filter(mueve).length;
    assert.ok(n >= 3, `${l.id}: solo ${n} de ${turnos.length} «Tu turno» mueven la escena`);
  }
});

test('los modelos de simulación de esos mundos calculan en todo el recorrido de sus mandos', () => {
  const propios = Object.keys(SIM.modelos).filter(k => NUEVOS.some(m => k.startsWith(m + '-')));
  assert.ok(propios.length >= 10, `solo hay ${propios.length} modelos propios`);
  for (const k of propios) {
    const M = SIM.modelos[k], mandos = Object.entries(M.mandos || {});
    assert.ok(M.alto > 0 && typeof M.calc === 'function' && typeof M.dib === 'function', k);
    assert.ok(mandos.length >= 1, `${k}: sin mandos`);
    const base = { ...(M.v || {}) };
    for (const [id, md] of mandos) {
      const min = md.min ?? 0, max = md.max ?? 1, paso = md.paso || (max - min) / 8 || 1;
      for (let x = min; x <= max + 1e-9; x += paso) {
        const v = { ...base, [id]: x }, r = M.calc(v, {});
        assert.ok(!/NaN|Infinity|undefined/.test(JSON.stringify(r)), `${k}: ${id} = ${x} da un número roto`);
      }
    }
  }
});
