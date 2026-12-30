// Muestra el gimnasio de un mundo de Aritmética (spec 2026-12-28-gimnasio-aritmetica).
//   node tools/gimnasio-ari.js <mundo>            retos y calentamiento, con todos sus datos y textos
//   node tools/gimnasio-ari.js <mundo> --juegos   los ejercicios de sus lecciones (juego, armazón, datos): lo que se puede reutilizar
const { loadScripts, get, enRepo, htmlRepo } = require('../tests/load');
const ctx = loadScripts(enRepo(htmlRepo()).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio|alg-practica|curso-/.test(f)));
const [, , mundo, modo] = process.argv, C = get(ctx, 'COURSES').find(c => c.id === 'aritmetica'), GAMES = get(ctx, 'GAMES');
const ui = C.units.findIndex(u => u.world === mundo), u = C.units[ui];
if (!u) { console.log('Mundos: ' + C.units.map(x => x.world).join(', ')); process.exit(1); }
const tipo = n => ['rotula', 'figura', 'marca', 'tiros'].find(k => GAMES[n]?.[k]) || 'otro';
const ej = e => { const g = GAMES[e.game], r = g.grade(g.solve(e.params), e.params); console.log(`   ${e.game} [${tipo(e.game)}]\n     q: ${e.q}\n     p: ${JSON.stringify(e.params)}\n     solución: ${r.solution}\n     explica: ${e.explain}`); };
if (modo === '--juegos') for (const l of u.lessons) { console.log(`\n== ${l.id} ${l.title}`); l.ex.forEach(ej); console.log('  -- evaluación'); u.exam.items.filter(i => i.lesson === l.id).forEach(i => ej(i.ex)); }
else {
  for (const l of u.lessons) { console.log(`\n== calienta ${l.id} ${l.title}`); (l.gym || []).forEach(ej); }
  for (const r of get(ctx, 'gymRetos')(C).find(g => g.ui === ui)?.retos || []) {
    console.log(`\n== [${r.level === 2 ? 'Fuerza' : 'Élite'}] ${r.id} «${r.title}» after ${r.after} usa ${r.usa || '—'}\n  estrategia: ${r.strategy}\n  problema: ${r.problem}\n  respuesta: ${r.answer}\n  cierre: ${r.wrap}`);
    r.steps.forEach((s, i) => { console.log(`  ${i + 1}. ${s.title}${s.concept ? ` (concepto ${s.concept})` : ''}\n     entrenador: ${s.coach}`); ej(s.ex); console.log(`     ayudas: ${s.hints.join(' // ')}\n     cuaderno: ${s.note}`); });
  }
}
