// Lista las frases que se dicen en voz alta en una explicación Explora: el enunciado de cada paso y cada momento de las
// explicaciones. Uso: node tools/explora-frases.js pu-cm-1 > salida.json  →  [{ t: lo que se lee, h: lo que se dice }]
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { hablar } = require('./explora-habla');
const { hablarAri, LECCIONES } = require('./explora-habla-ari');   // Aritmética lee mejor fracciones, logaritmos y unidades

const ROOT = path.join(__dirname, '..');
// La explicación de una lección: js/explora-<id>.js o, si el archivo trae varias, el que la define con xpLec o xpNarra.
function archivoDe(id) {
  if (fs.existsSync(path.join(ROOT, `js/explora-${id}.js`))) return `js/explora-${id}.js`;
  const dice = f => { const s = fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'); return s.includes(`xpLec('${id}'`) || s.includes(`xpNarra('${id}'`); };
  const f = fs.readdirSync(path.join(ROOT, 'js')).find(x => /^explora-.*.js$/.test(x) && dice(x));
  return f ? `js/${f}` : null;
}
const KIT = ['js/explora.js', 'js/explora-angulo.js', 'js/explora-numeros.js', 'js/explora-escenas.js'];
function carga(archivos) {
  if (archivos.some(f => /explora-int-\d/.test(f)) && !archivos.includes('js/games/int-kit.js')) archivos = ['js/games/int-kit.js', ...archivos];   // kit de dibujo de Cálculo Integral
  const ctx = vm.createContext({ console, Math, setTimeout, clearTimeout });
  ctx.window = ctx;
  for (const f of archivos) {
    const p = path.join(ROOT, f);
    if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f });
  }
  return vm.runInContext('EXPLORA', ctx);
}
// Todas las explicaciones, en el orden de index.html, como las arma la app: una lección puede ampliarse en otros archivos
// (explora-*-pasos.js, explora-det-*.js) y usar kits de otros. Se cargan una sola vez.
let todas = null;
function todasLasExplicaciones() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  return (todas ||= carga([...html.matchAll(/src="(js\/explora[^"?]*\.js)/g)].map(m => m[1])));
}
// `soloBase` deja solo el archivo propio de la lección, sin ampliaciones (lo usa la regla de estilo de las frases).
function frases(id, { soloBase = false } = {}) {
  const propio = soloBase ? archivoDe(id) : null;
  const def = soloBase ? propio && carga([...KIT, propio])[id] : todasLasExplicaciones()[id];
  if (!def) throw new Error(`No hay explicación para ${id}`);
  const out = [];
  for (const p of def.pasos) {
    out.push(p.texto);
    for (const m of p.momentos || []) out.push(m.dice);
  }
  return [...new Set(out)].map(t => ({ t, h: (LECCIONES.test(id) ? hablarAri : hablar)(t) }));
}

if (require.main === module) process.stdout.write(JSON.stringify(frases(process.argv[2] || 'pu-cm-1'), null, 1));
module.exports = { frases, archivoDe };
