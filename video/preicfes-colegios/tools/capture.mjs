// Capturas reales del Preicfes en tema claro para la promo a colegios (video-shotcraft, etapa 4): texturas a 3x, recortes y
// public/tex/layout.json con las cajas en px CSS (celular 390 × 844). Uso: app servida en http://localhost:5173 →
// node tools/capture.mjs [grupo,grupo]   (grupos: comp, explica, stack, examen, sim, portal, home)
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const require = createRequire(path.join(process.env.USERPROFILE || process.env.HOME, 'lemo-opuscar', 'package.json'));
const { chromium } = require('playwright-core');

const BASE = process.env.BASE || 'http://localhost:5173/';
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'tex');
fs.mkdirSync(OUT, { recursive: true });
const NEW = { name: 'Valentina', xp: 0, course: 'preicfes', streak: 0, lastDay: null, hearts: 5, done: {}, tourDone: true,
  guideAuto: false, theme: 'light', unlockAll: true, sfx: false };
const wait = ms => new Promise(r => setTimeout(r, ms));
const LAYOUT = path.join(OUT, 'layout.json');
const layout = fs.existsSync(LAYOUT) ? JSON.parse(fs.readFileSync(LAYOUT, 'utf8')) : {};
const browser = await chromium.launch();
async function page({ w = 390, h = 844, url = '?app&cap=1', scale = 3 } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, colorScheme: 'light', serviceWorkers: 'block' });
  await ctx.addInitScript(s => { localStorage.setItem('zuka-v1', s); }, JSON.stringify({ ...NEW, heartsAt: Date.now() }));
  const p = await ctx.newPage();
  p.on('pageerror', e => console.log('  error:', e.message));
  await p.goto(BASE + url, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready); await wait(1500);
  return p;
}
const box = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }, sel);
const shot = async (p, name) => { await p.screenshot({ path: path.join(OUT, name + '.png') }); console.log('·', name); };
const only = process.argv[2];
const run = (k, f) => (!only || only.split(',').includes(k) ? f() : null);
const seguir = async (p, n) => { for (let i = 0; i < n; i++) { await p.evaluate(() => { const b = [...document.querySelectorAll('.explora button')].find(b => /seguir/i.test(b.textContent) && !b.disabled); b?.click(); }); await wait(3600); } };
const leccion = (p, k) => p.evaluate(k => { const c = courseById('preicfes'), b = c.blocks[k].id; startLesson(c, lessonsOf(c).find(l => blockOf(c, l) === b)); }, k);
const ejercicio = async (p, k, i) => {
  await p.evaluate(([k, i]) => { const c = courseById('preicfes'), b = c.blocks[k].id, l = lessonsOf(c).find(l => blockOf(c, l) === b);
    startLesson(c, { ...l, id: l.id + '-cap', clip: { scenes: [{ dur: 1, text: '' }] }, ex: [l.ex[i]], more: [] }); }, [k, i]);
  await wait(1200); await p.click('.clip-skip').catch(() => {}); await wait(2600);
};

// los cinco componentes: el arte del primer mundo de cada uno, su nombre y sus cifras
await run('comp', async () => {
  const p = await page();
  layout.comps = [];
  const blocks = await p.evaluate(() => { const c = courseById('preicfes'); return c.blocks.map(b => ({ id: b.id, name: b.name, desc: b.desc,
    mundos: c.units.filter(u => u.block === b.id).length, lecciones: lessonsOf(c).filter(l => blockOf(c, l) === b.id).length })); });
  for (const [k, b] of blocks.entries()) {
    await p.evaluate(id => { openWorld = null; openBlock = { course: 'preicfes', id }; renderLearn(); }, b.id); await wait(1200);
    const h = (await p.$$('.wnode[data-world]'))[b.id === 'ingles' ? 1 : 0]; // el primer mundo de Inglés lleva un cartel «NO ENTRY»: se usa el segundo await h.scrollIntoViewIfNeeded(); await wait(300);
    await h.screenshot({ path: path.join(OUT, `comp-${k}.png`), omitBackground: true });
    layout.comps.push(b);
  }
  console.log('· comps', blocks.length);
  await p.evaluate(() => { openBlock = null; openWorld = null; renderLearn(); }); await wait(1000);
  await shot(p, 'curso');
  await p.context().close();
});
// la explicación de Sociales (el Estado) con su escena
await run('explica', async () => {
  const p = await page();
  await leccion(p, 2); await wait(3500); await seguir(p, 1); await wait(5000);
  await shot(p, 'explica');
  layout.explica = { card: await p.evaluate(() => { const e = [...document.querySelectorAll('.explora svg, .explora img')].map(e => e.getBoundingClientRect()).sort((a, b) => b.width * b.height - a.width * a.height)[0]; return { x: e.x, y: e.y, w: e.width, h: e.height }; }) };
  await p.context().close();
});
// nueve pantallas: explicaciones y ejercicios de los cinco componentes
await run('stack', async () => {
  const p = await page();
  const pick = [['e', 0, 1], ['x', 1, 3], ['e', 2, 1], ['x', 4, 3], ['x', 3, 3], ['e', 1, 3], ['x', 0, 6], ['e', 3, 1], ['e', 4, 3]];
  for (const [j, [t, k, i]] of pick.entries()) {
    if (t === 'x') { await leccion(p, k); await wait(3500); await seguir(p, i); await wait(5000); } else await ejercicio(p, k, i);
    await shot(p, `stack-${j}`);
  }
  await p.context().close();
});
// «Como en el examen»: completar la solución, llena y con su acierto
await run('examen', async () => {
  const p = await page();
  await ejercicio(p, 0, 5);
  await shot(p, 'examen');
  layout.examen = { tag: await box(p, '.exq-tag'), q: await box(p, '.exq-q'), steps: await p.evaluate(() => { const r = [...document.querySelectorAll('.exq-step')].map(e => e.getBoundingClientRect()); const y0 = Math.min(...r.map(b => b.top)), y1 = Math.max(...r.map(b => b.bottom)), x0 = Math.min(...r.map(b => b.left)), x1 = Math.max(...r.map(b => b.right)); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; }), tray: await box(p, '.exq-tray'),
    check: await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Comprobar'); const r = b.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }) };
  const orden = ['-15', '-19', '11', 'positivo'];
  layout.examen.taps = [];
  for (const v of orden) {
    const r = await p.evaluate(v => { const n = s => s.replace(/[−–]/g, '-').replace(/\s+/g, ''); const c = [...document.querySelectorAll('.exq-tray .exq-chip')].find(c => n(c.textContent) === v && !c.disabled && !c.classList.contains('exq-ghost'));
      if (!c) return null; const r = c.getBoundingClientRect(); c.click(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, v);
    layout.examen.taps.push(r); await wait(500);
  }
  await wait(600); await shot(p, 'examen-lleno');
  await p.evaluate(() => [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Comprobar')?.click()); await wait(1600);
  await shot(p, 'examen-acierto');
  await p.context().close();
});
// un simulacro: la hoja de inicio y la primera pregunta con el reloj
await run('sim', async () => {
  const p = await page();
  await p.evaluate(() => simIcfAbre(PI_SIMULACROS[0], SIM_PRUEBAS[1][0])); await wait(1800); await shot(p, 'sim-hoja');
  await p.evaluate(() => [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Empezar')?.click()); await wait(2500);
  await shot(p, 'sim-pregunta');
  await p.context().close();
});
// el portal del colegio en el celular: vista del docente de Preicfes y resumen del gestor (páginas altas)
await run('portal', async () => {
  for (const [name, url, item] of [['portal-docente', 'instituciones/portal/?demo&docente', null], ['portal-gestor', 'instituciones/portal/?demo', null]]) {
    const p = await page({ url, scale: 2 }); await wait(2500);
    const H = await p.evaluate(() => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight));
    await p.setViewportSize({ width: 390, height: Math.min(4200, H) }); await wait(1500);
    await shot(p, name); layout[name] = { h: Math.min(4200, H) };
    await p.context().close();
  }
});
// inicio (fondo del cierre)
await run('home', async () => {
  const p = await page();
  await p.evaluate(() => openCourse('preicfes')); await wait(1500); await shot(p, 'home');
  await p.context().close();
});
fs.writeFileSync(LAYOUT, JSON.stringify(layout, null, 1));
await browser.close();
