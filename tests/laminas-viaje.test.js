// Láminas de los mundos con el degradado de la marca y profundidad, y viaje a la lección con el robot (pedido del 2026-12-01,
// spec 2026-12-01-laminas-y-viaje). Las reglas de base de las láminas siguen en tests/mundos-sobrios.test.js.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const { loadScripts, get, ROOT } = require('./load');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const WORLDS = get(loadScripts(['js/worlds.js']), 'WORLDS');
const marca = read('css/marca-ui.css'), vj = read('js/viaje.js');

test('cada lámina: acento en degradado de cuatro paradas, dos luces de fondo, polvo de puntos y trazos que se pueden dibujar', () => {
  let conAcento = 0, conTrazo = 0;
  for (const [k, w] of Object.entries(WORLDS)) {
    const a = w.art;
    const g = (a.match(new RegExp(`<linearGradient id="ac-${k}" gradientUnits="userSpaceOnUse"[^>]*>([\\s\\S]*?)</linearGradient>`)) || [])[1];
    assert.ok(g, `${k}: degradado del acento`);
    assert.deepEqual([...g.matchAll(/stop-color="var\((--plate-[a-z0-9]+)/g)].map(m => m[1]), ['--plate-g0', '--plate-ac', '--plate-g2', '--plate-g3'], `${k}: cuatro paradas`);
    assert.match(a, new RegExp(`id="l1-${k}"`), `${k}: luz 1`); assert.match(a, new RegExp(`id="l2-${k}"`), `${k}: luz 2`);
    assert.match(a, /<g class="lam-polvo"/, `${k}: polvo`);
    assert.ok((a.match(/<g class="lam-polvo"[^>]*>([\s\S]*?)<\/g>/)[1].match(/<circle/g) || []).length >= 5, `${k}: al menos cinco puntos`);
    // el acento ya no se pinta con un color plano: usa el degradado
    assert.doesNotMatch(a, /(stroke|fill)="var\(--plate-ac, #6FD3FF\)"/, `${k}: acento plano`);
    if (new RegExp(`(stroke|fill)="url\\(#ac-${k}\\)"`).test(a)) conAcento++;
    if (/<path d="[^"]+" stroke="[^"]+" stroke-width="[\d.]+" pathLength="1"\/>/.test(a)) conTrazo++;
  }
  const n = Object.keys(WORLDS).length;
  assert.ok(conAcento >= n * 0.9, `casi todas usan el acento: ${conAcento} de ${n}`);
  assert.ok(conTrazo >= n * 0.85, `casi todas tienen trazos que se dibujan: ${conTrazo} de ${n}`);
});

test('el polvo es propio de cada lámina y siempre el mismo (no cambia al recargar)', () => {
  const polvo = k => WORLDS[k].art.match(/<g class="lam-polvo"[^>]*>([\s\S]*?)<\/g>/)[1];
  const ks = Object.keys(WORLDS);
  assert.notEqual(polvo(ks[0]), polvo(ks[1]));
  assert.equal(polvo(ks[0]), get(loadScripts(['js/worlds.js']), 'WORLDS')[ks[0]].art.match(/<g class="lam-polvo"[^>]*>([\s\S]*?)<\/g>/)[1]);
  // los puntos no tapan la idea, que va en el centro (x entre 44 y 116)
  for (const k of ks.slice(0, 30)) for (const m of polvo(k).matchAll(/cx="([\d.]+)"/g)) assert.ok(+m[1] < 40 || +m[1] > 120, `${k}: punto en x=${m[1]}`);
});

test('los colores del degradado salen de la identidad, uno por tema, y el diagrama se dibuja al aparecer o al pasar el cursor', () => {
  const b = sel => (marca.match(new RegExp(sel.replace(/[.[\]=":*()]/g, '\\$&') + '\\s*\\{([^}]*)\\}')) || [])[1] || '';
  const d = b('.world-art, .wnode-art'), l = b(':root[data-theme="light"] .world-art, :root[data-theme="light"] .wnode-art');
  for (const blk of [d, l]) for (const v of ['--plate-g0', '--plate-ac', '--plate-g2', '--plate-g3']) assert.match(blk, new RegExp(`${v}: #[0-9a-f]{6}`), v);
  assert.match(d, /--plate-g3: #78e600/); assert.match(d, /--plate-ac: #00c9ef/);
  assert.match(marca, /@keyframes lam-traza \{ from \{ stroke-dasharray: 1; stroke-dashoffset: 1; \}/);
  assert.match(marca, /:is\(\.world-art, \.vj-planeta\) path\[pathLength\] \{[^}]*animation: lam-traza/);
  assert.match(marca, /\.wnode-wrap:hover \.wnode-art path\[pathLength\] \{[^}]*animation: lam-traza/);
  assert.match(marca, /@media \(prefers-reduced-motion: reduce\) \{[^@]*path\[pathLength\] \{ animation: none/);
});

test('el viaje a la lección: va el robot, con estrellas de la marca, aro en degradado y destello al llegar', () => {
  assert.match(vj, /mascotSVG\('vuela', 'vj-robot'\)|mascotSVG\('cheer', 'vj-robot'\)/, 'viaja el robot');
  assert.doesNotMatch(vj, /VIAJE_NAVE|vj-ala|vj-vidrio/, 'la nave de líneas se fue');
  assert.match(vj, /class="vj-aro"/); assert.match(vj, /class="vj-destello"/); assert.match(vj, /class="vj-estela"/);
  assert.match(vj, /const VIAJE_TINTAS = \['#0066ff', '#00c9ef', '#00c990', '#78e600'\]/);
  assert.match(vj, /class="vj-meta"><small>/); assert.match(vj, /vj-paso/, 'dice en qué lección va');
  const V = get(loadScripts(['js/viaje.js']), 'VIAJE');
  assert.ok(V.dura < 2000 && V.dura >= 1700 && V.llega < V.dura);
  assert.match(vj, /addEventListener\('pointerdown'/);
  for (const c of ['.vj-aro', '.vj-destello', '.vj-estela', '.vj-robot']) assert.ok(marca.includes(c), c);
  assert.match(marca, /\.vj-aro \{[^}]*conic-gradient/);
});
