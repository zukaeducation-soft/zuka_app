// Piezas de tablero tipo Power BI (spec 2026-11-30-tableros-bi; admin/bi.js).
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { loadScripts, get } = require('./load');
const ctx = loadScripts(['admin/bi.js']);
const F = n => get(ctx, n);
test('cambio y tendencia: sube en verde, baja en rojo, sin base no pinta', () => {
  assert.equal(F('biCambio')(120, 100), 20);
  assert.equal(F('biCambio')(80, 100), -20);
  assert.equal(F('biCambio')(5, 0), null);
  assert.match(F('biDelta')(120, 100), /class="bi-d up"/);
  assert.match(F('biDelta')(80, 100), /class="bi-d dn"/);
  assert.equal(F('biDelta')(80, 0), '');
});
test('el texto de cada pieza se escapa: nada del dato entra como HTML', () => {
  const malo = '<img src=x onerror=alert(1)>';
  for (const html of [F('biRank')([{ t: malo, p: .5, v: malo }]), F('biDona')([{ t: malo, n: 1, c: '#000' }], '1', ''), F('biKpi')({ t: malo, v: '1' })])
    assert.ok(!html.includes('<img'), html.slice(0, 80));
});
test('la dona reparte el anillo según los números y muestra porcentajes', () => {
  const h = F('biDona')([{ t: 'Al día', n: 3, c: '#0f9960' }, { t: 'Sin entrar', n: 1, c: '#94a3b8' }], '75 %', 'al día');
  assert.match(h, /<small>75 %<\/small>/); assert.match(h, /<small>25 %<\/small>/);
  assert.equal((h.match(/<circle class="seg"/g) || []).length, 2);
});
test('la gráfica de área trae un globo por día y un eje legible', () => {
  const s = [{ k: '1 nov', v: 5, t: '1 nov|5 min' }, { k: '2 nov', v: 9, t: '2 nov|9 min' }, { k: '3 nov', v: 0, t: '3 nov|0 min' }];
  const h = F('biArea')(s);
  assert.equal((h.match(/class="hit"/g) || []).length, 3);
  assert.match(h, /data-tip="2 nov\|9 min"/);
});
test('el calor marca los días sin datos como vacíos y no pinta los futuros', () => {
  const h = F('biCalor')(['1', '8'], [{ t: 'Lu', c: [{ v: .5, t: 'Lunes|3 min' }, { v: null }] }]);
  assert.match(h, /class="no"/); assert.match(h, /--v:0\.50/);
});
test('el panel del gestor y el del docente usan las piezas y no quedan con el viejo tablero de barras', () => {
  const g = fs.readFileSync(path.join(__dirname, '..', 'instituciones/portal/gestor.js'), 'utf8');
  const d = fs.readFileSync(path.join(__dirname, '..', 'instituciones/portal/docente.js'), 'utf8');
  for (const f of ['biKpi(', 'biArea(', 'biDona(', 'biCalor(', 'biWire(']) assert.ok(g.includes(f), f);
  assert.ok(d.includes('biComp(c, zs)') && d.includes('biArea(') && d.includes('biDona('));
});
