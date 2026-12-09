// Clase con tutor: herramientas para escribir un guion (spec 2026-12-09-clase-con-tutor).
//   node tools/tutor-leccion.js <lección>          muestra los pasos de la explicación (índice, capítulo, tipo, texto, idea,
//                                                    momentos de cada «muestra» y la pista de cada «tu turno»)
//   node tools/tutor-leccion.js --lista <prefijo>   lista las lecciones con explicación que empiezan así (p. ej. icf-cn-)
//   node tools/tutor-leccion.js --revisa [ids…]     revisa los guiones (todos, o esos) con tutorRevisa; sale con error si algo falla
const fs = require('fs'), path = require('path');
const { loadScripts, get, ROOT } = require('../tests/load');
const MOTOR = ['js/explora.js', 'js/explora-angulo.js', 'js/explora-numeros.js', 'js/explora-escenas.js', 'js/explora-lectura.js', 'js/explora-mate.js'];
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), js = fs.readdirSync(path.join(ROOT, 'js'));
const contenido = js.filter(f => /^explora-.+\.js$/.test(f) && !MOTOR.includes(`js/${f}`)).map(f => `js/${f}`)
  .sort((a, b) => html.indexOf(`src="${a}"`) - html.indexOf(`src="${b}"`));
const guiones = js.filter(f => /^tutor-.+\.js$/.test(f)).map(f => `js/${f}`);
const [modo, ...resto] = process.argv.slice(2);
const ctx = loadScripts([...MOTOR, 'js/games/int-kit.js', ...contenido, 'js/tutor.js', ...(modo === '--revisa' ? guiones : [])]);
const EXPLORA = get(ctx, 'EXPLORA');
if (modo === '--lista') {
  console.log(Object.keys(EXPLORA).filter(id => id.startsWith(resto[0] || '')).join('\n'));
} else if (modo === '--revisa') {
  const TUTOR = get(ctx, 'TUTOR'), tutorRevisa = get(ctx, 'tutorRevisa');
  let malos = 0;
  for (const id of resto.length ? resto : Object.keys(TUTOR)) {
    if (!TUTOR[id]) { console.log(`${id}: sin guion`); malos++; continue; }
    if (!EXPLORA[id]) { console.log(`${id}: sin explicación`); malos++; continue; }
    const mal = tutorRevisa(id, TUTOR[id], EXPLORA[id]);
    if (mal.length) { malos++; console.log(`${id}:\n  ${mal.join('\n  ')}`); } else console.log(`${id}: bien`);
  }
  process.exit(malos ? 1 : 0);
} else {
  const L = EXPLORA[modo];
  if (!L) { console.log(`no hay explicación para ${modo}`); process.exit(1); }
  const corto = t => String(t ?? '').replace(/\s+/g, ' ');
  L.pasos.forEach((p, k) => {
    console.log(`\n[${k}] ${p.tipo} · capítulo ${p.cap} «${L.caps?.[p.cap] ?? ''}»\n  texto: ${corto(p.texto)}\n  idea: ${corto(p.idea)}`);
    if (p.momentos) p.momentos.forEach((m, j) => console.log(`    m${j}: ${corto(m.dice)}${m.cuenta ? `  [${corto(m.cuenta)}]` : ''}`));
    if (p.pista) console.log(`  pista del paso: ${corto(p.pista)}`);
  });
}
