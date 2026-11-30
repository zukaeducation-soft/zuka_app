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

// ---- aspecto del panel de referencia (spec 2026-11-30-tableros-aspecto) ----
test('la cifra lleva su icono, la insignia arriba y la línea de apoyo', () => {
  const h = F('biKpi')({ t: 'Estudiantes activos', v: 83, sub: '55 % de 150', d: F('biDelta')(120, 100), ico: 'usuarios', col: '#2563eb' });
  assert.match(h, /class="bi-ico"[\s\S]*class="bi-d up"[\s\S]*Estudiantes activos[\s\S]*<b>83<\/b>[\s\S]*55 % de 150/);
});
test('la curva suave pasa por los puntos y no se sale de ellos', () => {
  const d = F('biSuave')([[0, 10], [10, 0], [20, 0], [30, 8]]);
  assert.match(d, /^M0 10C/); assert.match(d, /30 8$/);
  const ys = [...d.matchAll(/-?[\d.]+ (-?[\d.]+)/g)].map(m => +m[1]); assert.ok(Math.min(...ys) >= 0 && Math.max(...ys) <= 10, ys.join());
  assert.equal(F('biSuave')([[5, 5]]), 'M5 5');
});
test('el área puede llevar una segunda serie con su leyenda', () => {
  const h = F('biArea')([{ k: 'a', v: 4, v2: 2, t: 'a|x' }, { k: 'b', v: 6, v2: 9, t: 'b|y' }], { nombres: ['Estudiantes', 'Lecciones'] });
  assert.equal((h.match(/class="ln/g) || []).length, 2); assert.match(h, /Estudiantes[\s\S]*Lecciones/);
});
test('radar, niveles, columnas y línea escapan el texto y dibujan cada dato', () => {
  const malo = '<img src=x>';
  const r = F('biRadar')([malo, 'b', 'c'], [{ n: 'Grupo', v: [10, 50, 90], c: '#2563eb' }]), n = F('biNiveles')([{ t: malo, n: 3, c: '#000' }, { t: 'Alto', n: 1, c: '#111' }]), c = F('biColumnas')([{ t: malo, v: 40, id: malo }, { t: '10B', v: 20 }]), l = F('biLinea')([{ k: 'S1', v: 220, t: 'S1|220' }, { k: malo, v: 300, t: 'S2|300' }]);
  for (const h of [r, n, c, l]) assert.ok(!h.includes('<img'), h.slice(0, 90));
  assert.equal((r.match(/<polygon class="s"/g) || []).length, 1); assert.match(n, /3 est\.[\s\S]*75 %/); assert.equal((c.match(/class="col"/g) || []).length, 2); assert.equal((l.match(/class="hit"/g) || []).length, 2);
});
test('el aspecto va de último en las dos páginas y define claro y oscuro', () => {
  for (const f of ['admin/index.html', 'instituciones/portal/index.html']) {
    const h = fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), hojas = [...h.matchAll(/<link rel="stylesheet" href="([^"?]+)/g)].map(m => m[1]).filter(x => !x.startsWith('http'));
    assert.match(hojas[hojas.length - 1], /aspecto\.css$/, f);
  }
  const css = fs.readFileSync(path.join(__dirname, '..', 'admin/aspecto.css'), 'utf8');
  assert.match(css, /:root body\.admin \{/); assert.match(css, /:root\[data-theme="light"\] body\.admin \{/); assert.match(css, /body\.admin \.pn-side \{/);
});

test('las dos páginas llevan la marca (ficha del cerebro y ZUKA) y los colores institucionales en claro y oscuro', () => {
  for (const f of ['admin/index.html', 'instituciones/portal/index.html']) {
    const h = fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
    assert.match(h, /class="pn-marca" src="[./]*icons\/zuka-color-favicon\.svg"[\s\S]{0,220}<b>ZUKA<\/b>/, f);
  }
  const css = fs.readFileSync(path.join(__dirname, '..', 'admin/aspecto.css'), 'utf8');
  const oscuro = css.slice(css.indexOf(':root body.admin {'), css.indexOf(':root[data-theme="light"] body.admin {')), claro = css.slice(css.indexOf(':root[data-theme="light"] body.admin {'), css.indexOf('}', css.indexOf(':root[data-theme="light"] body.admin {')));
  for (const k of ['--z1', '--z2', '--z3', '--z4']) { assert.ok(oscuro.includes(`${k}:`), `oscuro ${k}`); assert.ok(claro.includes(`${k}:`), `claro ${k}`); }
  // El texto con degradado se lee: en claro cada tono tiene al menos 3 a 1 contra blanco (título grande).
  const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => (v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  for (const k of ['--t1', '--t2']) { const m = claro.match(new RegExp(`${k}: (#[0-9a-f]{6})`)); assert.ok(m && 1.05 / (lum(m[1]) + .05) >= 4.5, `${k} ${m && m[1]}`); }
});

// ---- revisión independiente del 2026-11-30 ----
test('el cursor y el punto de la gráfica se muestran quitando el atributo: en SVG «.hidden» no hace nada', () => {
  const js = fs.readFileSync(path.join(__dirname, '..', 'admin/bi.js'), 'utf8');
  assert.doesNotMatch(js, /(cur|dot|q)\.hidden\s*=/); assert.match(js, /toggleAttribute\('hidden'/);
});
test('los porcentajes de los niveles suman 100 y la escala sobre 100 no pasa de 100', () => {
  const h = F('biNiveles')([{ t: 'a', n: 1, c: '#000' }, { t: 'b', n: 1, c: '#000' }, { t: 'c', n: 1, c: '#000' }]);
  assert.equal([...h.matchAll(/<b>(\d+) %<\/b>/g)].reduce((t, m) => t + +m[1], 0), 100);
  const l = F('biLinea')([{ k: 'S1', v: 70, t: 'a' }, { k: 'S2', v: 98, t: 'b' }], { tope: 100 });
  assert.ok(Math.max(...[...l.matchAll(/class="y"[^>]*>(\d+)</g)].map(m => +m[1])) <= 100);
});
test('la flecha de subida solo acompaña a una cifra que subió', () => {
  assert.doesNotMatch(F('biKpi')({ t: 'x', v: 1, sub: 'nadie por ahora' }), /class="bi-ks"><svg/);
  assert.match(F('biKpi')({ t: 'x', v: 1, sub: 's', d: F('biDelta')(2, 1) }), /class="bi-ks"><svg/);
});
test('el resumen cuenta cada cosa con el mismo filtro y no llama «sin entrar» a quien ya entró', () => {
  const g = fs.readFileSync(path.join(__dirname, '..', 'instituciones/portal/gestor.js'), 'utf8');
  assert.match(g, /porGrupo\.grupos\.map/, 'el comparativo respeta el curso elegido');
  assert.match(g, /suyas\.has\(l\)/, 'las lecciones por día son las de sus cursos filtrados');
  assert.match(g, /!e\.entro \? 'Sin entrar'/); assert.match(g, /acierto\(e\)/);
});
