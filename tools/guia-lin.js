// Rehace el bloque GUIDE_LIN de js/guia.js con los juegos de js/games/lin-escena-*.js, según su armazón (XG.figura, XG.rotula,
// XG.tiros, XG.marca). Se corre después de añadir juegos al curso de Álgebra Lineal: node tools/guia-lin.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const dir = path.join(ROOT, 'js/games');
// Se cargan los juegos (algunos se registran con ayudantes locales) y se mira el armazón que dejaron marcado.
const { loadScripts, get } = require('../tests/load');
const files = fs.readdirSync(dir).filter(f => /^lin-escena-\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(11)) - parseInt(b.slice(11)));
const ctx = loadScripts(['js/games/kit.js', 'js/games/formula.js', 'js/games/explora-kit.js', 'js/games/figura-kit.js', 'js/games/logica-kit.js', 'js/games/lin-kit.js', ...files.map(f => `js/games/${f}`)]);
const GAMES = get(ctx, 'GAMES'), kinds = {};
for (const [n, g] of Object.entries(GAMES)) {
  if (!/^(lv|ls|lm|ld|le|lb|lt|lp|lw|lq)-/.test(n)) continue;
  const k = ['figura', 'rotula', 'tiros', 'marca'].find(k => g[k]) || 'otro';
  (kinds[k] ||= []).push(n);
}
if (kinds.otro) { console.error(`juegos sin armazón conocido: ${kinds.otro.join(', ')}`); process.exit(1); }
const p = path.join(ROOT, 'js/guia.js'), crudo = fs.readFileSync(p, 'utf8'), crlf = /\r\n/.test(crudo), s = crudo.replace(/\r\n/g, '\n');
const ini = s.indexOf('const GUIDE_LIN = {');
if (ini < 0) { console.error('falta GUIDE_LIN en js/guia.js'); process.exit(1); }
const fin = s.indexOf('};\n', ini) + 3;
const cuerpo = 'const GUIDE_LIN = {\n' + Object.keys(kinds).sort().map(k => `  ${k}: [${[...new Set(kinds[k])].sort().map(n => `'${n}'`).join(', ')}],\n`).join('') + '};\n';
const nuevo = s.slice(0, ini) + cuerpo + s.slice(fin);
fs.writeFileSync(p, crlf ? nuevo.replace(/\n/g, '\r\n') : nuevo);
console.log(Object.entries(kinds).map(([k, l]) => `${k}: ${l.length}`).join(', ') || 'sin juegos todavía');
