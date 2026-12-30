// Los pasos que se responden en las explicaciones de Aritmética, para escribir lo que se dice al fallar (xpAvisa, js/explora-molde.js).
//   node tools/ari-avisos.js <mundo> [lección]     mundos: conjuntos, operar, fracciones… (como en js/explora-ari-<mundo>.js)
const fs = require('fs'), path = require('path');
const { loadScripts, get, enRepo, ROOT } = require('../tests/load');
const [mundo, sola] = process.argv.slice(2);
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const datos = enRepo(html).filter(f => /content|exercises|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio|alg-practica|curso-/.test(f));
const explora = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces|avisos/.test(f));
const ctx = loadScripts(['js/art.js', ...new Set([...datos, ...explora])]);
const EXPLORA = get(ctx, 'EXPLORA'), XP = get(ctx, 'XP'), C = get(ctx, 'COURSES').find(c => c.id === 'aritmetica');
const u = C.units.find(x => x.world === mundo || x.world === `ari-${mundo}`);
if (!u) { console.log('Mundos:', C.units.map(x => x.world.replace('ari-', '')).join(', ')); process.exit(1); }
for (const l of u.lessons) {
  if (sola && l.id !== sola) continue;
  console.log(`\n######## ${l.id} · ${l.title}`);
  EXPLORA[l.id].pasos.filter(p => p.revisa).forEach((p, k) => {
    console.log(`\n[${k}] ${p.tipo} · ${p.texto}`);
    if (p.predice) {
      console.log(`  pregunta: ${p.predice.q}\n  opciones: ${p.predice.ops.map((o, i) => `${i}${i === p.predice.bien ? '*' : ''} ${o}`).join(' | ')}\n  porque: ${p.predice.porque}`);
      const f = { ...p.v, ...p.sol };
      console.log(`  al empezar: ${p.dice(p.v)}  ${p.lee(p.v)}\n  en la meta: ${p.dice(f)}  ${p.lee(f)}\n  se mueve: ${p.manijas.map(m => m.et).join(', ')} → ${JSON.stringify(p.sol)}`);
    } else console.log(`  ${JSON.stringify({ meta: p.meta, items: p.items, filas: p.filas, fichas: p.fichas, expr: p.expr, a: p.a, factores: p.factores, menos: p.menos, pista: p.pista })}\n  solución: ${JSON.stringify(XP[p.tipo].sol(p))}`);
    console.log(`  idea: ${p.idea}`);
  });
}
