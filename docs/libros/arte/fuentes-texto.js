// Fuentes para escribir los libros del Preicfes en formato «libro de texto» (spec 2026-11-29-libros-preicfes-formato-texto).
// Por cada mundo del curso escribe docs/libros/tex/texto/fuentes/<mundo>.md con lo que enseña la app: la ruta de la explicación
// interactiva (capítulos, textos e ideas), los ejercicios de cada lección y las preguntas de su evaluación. Quien escribe el
// capítulo del libro parte de aquí para profundizar y para NO repetir los ejemplos de la app.
// Uso: node docs/libros/arte/fuentes-texto.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../../..');
const { loadScripts, get } = require(path.join(ROOT, 'tests/load'));
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const all = [...html.matchAll(/src="(js\/[^"]+)"/g)].map(m => m[1]).filter(f => /content|games\/|courses\/|data\.js|worlds|guia|acceso|conceptos|gimnasio/.test(f));
const exp = [...html.matchAll(/src="(js\/explora[^"]*)"/g)].map(m => m[1]).filter(f => !/voces/.test(f));
const ctx = loadScripts(['js/art.js', ...all, ...exp]);
const C = get(ctx, 'COURSES').find(c => c.id === 'preicfes'), X = get(ctx, 'EXPLORA');
const OUT = path.join(__dirname, '../tex/texto/fuentes');
fs.mkdirSync(OUT, { recursive: true });
const plano = s => String(s ?? '').replace(/\s+/g, ' ').trim();
const textos = v => {
  const out = [];
  const ver = (o, k) => {
    if (o == null) return;
    if (typeof o === 'string') { if (o.length > 3 && !/^#|^[a-z-]+$/.test(o)) out.push(plano(o)); return; }
    if (Array.isArray(o)) return o.forEach(x => ver(x, k));
    if (typeof o === 'object') for (const [kk, vv] of Object.entries(o)) if (!/color|^c$|x|y|w|h|id|tipo|game/.test(kk)) ver(vv, kk);
  };
  ver(v);
  return [...new Set(out)];
};
const BL = { matematicas: 'ma', lectura: 'lc', sociales: 'sc', ciencias: 'cn', ingles: 'en' };
let n = 0;
for (const u of C.units) {
  const t = [`# ${u.title} (${u.world}) · componente ${u.block}`, ''];
  u.lessons.forEach((l, i) => {
    t.push(`## Lección ${i + 1}: ${l.title} (${l.id})`, '');
    const L = X[l.id];
    if (L) {
      t.push('### Explicación interactiva de la app (ruta)', '');
      if (L.caps) t.push('Capítulos: ' + L.caps.map(plano).join(' · '), '');
      (L.pasos || []).forEach(p => t.push(`- [${L.caps ? plano(L.caps[p.cap]) : p.cap} · ${p.tipo}] ${plano(p.texto)}${p.idea ? ` → IDEA: ${plano(p.idea)}` : ''}`));
      t.push('');
    }
    t.push('### Ejercicios de la lección en la app (no repetir sus datos ni ejemplos en el libro)', '');
    [...(l.ex || []), ...(l.gym || []), ...(l.simu || [])].forEach((e, k) => {
      const q = plano(e.q || e.params?.q || '');
      t.push(`${k + 1}. (${e.game || e.type}) ${q}`);
      const resto = textos(e.params).filter(s => s !== q).slice(0, 12);
      if (resto.length) t.push(`   - datos: ${resto.join(' | ').slice(0, 900)}`);
      if (e.explain) t.push(`   - explicación: ${plano(e.explain).slice(0, 500)}`);
    });
    t.push('');
  });
  if (u.exam?.items?.length) {
    t.push('## Evaluación del mundo en la app', '');
    u.exam.items.forEach((it, k) => {
      const p = it.ex.params || {};
      t.push(`${k + 1}. [${it.lesson}] ${plano(p.q || '')}${p.options ? ' — ' + p.options.map(plano).join(' / ') : ''}`);
    });
  }
  const f = path.join(OUT, `${u.world}.md`);
  fs.writeFileSync(f, t.join('\n') + '\n');
  n++;
}
console.log(`${n} mundos en ${path.relative(ROOT, OUT)}`);
