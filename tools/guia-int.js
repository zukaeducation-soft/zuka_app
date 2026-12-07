// Rehace el bloque GUIDE_INT de js/guia.js con los juegos de js/games/int-escena-*.js, según su armazón (XG.figura, XG.rotula,
// XG.tiros, XG.marca). Se corre después de añadir juegos al curso de Cálculo Integral: node tools/guia-int.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const dir = path.join(ROOT, 'js/games');
const kinds = {};
for (const f of fs.readdirSync(dir).filter(f => /^int-escena-\d+\.js$/.test(f))) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  for (const [, k, n] of src.matchAll(/XG\.([a-z]+)\(\s*'([a-z0-9-]+)'/g)) (kinds[k] ||= []).push(n);
  // Ayudantes del archivo que envuelven un armazón: const w = (name, …) => XG.k(name  ·  function w(name, …) { … XG.k(name
  const envs = [...src.matchAll(/const ([A-Za-z_$][\w$]*) = \(\s*([A-Za-z_$][\w$]*)[^)]*\)\s*=>\s*XG\.([a-z]+)\(\s*\2\b/g)].map(m => [m[1], m[3]]);
  for (const m of src.matchAll(/function ([A-Za-z_$][\w$]*)\(\s*([A-Za-z_$][\w$]*)[^)]*\)\s*\{/g)) {
    const cuerpo = src.slice(m.index, m.index + 4000), x = cuerpo.match(new RegExp(`XG\\.([a-z]+)\\(\\s*${m[2]}\\b`));
    if (x) envs.push([m[1], x[1]]);
  }
  for (const [w, k] of envs) for (const [, n] of src.matchAll(new RegExp(`(?<![\\w.$])${w.replace(/\$/g, '\\$')}\\(\\s*'([a-z0-9-]+)'`, 'g'))) (kinds[k] ||= []).push(n);
}
const otros = Object.keys(kinds).filter(k => !['figura', 'rotula', 'tiros', 'marca'].includes(k));
if (otros.length) { console.error(`armazón sin guía: ${otros.join(', ')}`); process.exit(1); }
const p = path.join(ROOT, 'js/guia.js'), crudo = fs.readFileSync(p, 'utf8'), crlf = /\r\n/.test(crudo), s = crudo.replace(/\r\n/g, '\n');
const ini = s.indexOf('const GUIDE_INT = {');
if (ini < 0) { console.error('falta GUIDE_INT en js/guia.js'); process.exit(1); }
const fin = s.indexOf('};\n', ini) + 3;
const cuerpo = 'const GUIDE_INT = {\n' + Object.keys(kinds).sort().map(k => `  ${k}: [${[...new Set(kinds[k])].sort().map(n => `'${n}'`).join(', ')}],\n`).join('') + '};\n';
const nuevo = s.slice(0, ini) + cuerpo + s.slice(fin);
fs.writeFileSync(p, crlf ? nuevo.replace(/\n/g, '\r\n') : nuevo);
console.log(Object.entries(kinds).map(([k, l]) => `${k}: ${l.length}`).join(', ') || 'sin juegos todavía');
