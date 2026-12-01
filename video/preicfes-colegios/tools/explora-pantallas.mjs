// Exploración (etapa 0): candidatas de pantallas del Preicfes en tema claro, para elegir las del video y la presentación.
// Uso: app servida en http://localhost:5173 → node tools/explora-pantallas.mjs
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const require = createRequire(path.join(process.env.USERPROFILE || process.env.HOME, 'lemo-opuscar', 'package.json'));
const { chromium } = require('playwright-core');

const BASE = process.env.BASE || 'http://localhost:5173/';
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'out', 'cand');
fs.mkdirSync(OUT, { recursive: true });
const NEW = { name: 'Valentina', xp: 0, course: 'preicfes', streak: 0, lastDay: null, hearts: 5, done: {}, tourDone: true,
  guideAuto: false, theme: 'light', unlockAll: true, sfx: false };
const wait = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch();
async function page(w = 390, h = 844, url = '?app&cap=1', scale = 2) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, colorScheme: 'light', serviceWorkers: 'block' });
  await ctx.addInitScript(s => { localStorage.setItem('zuka-v1', s); }, JSON.stringify({ ...NEW, heartsAt: Date.now() }));
  const p = await ctx.newPage();
  p.on('pageerror', e => console.log('  error:', e.message));
  await p.goto(BASE + url, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready); await wait(1500);
  return p;
}
const shot = async (p, name) => { await p.screenshot({ path: path.join(OUT, name + '.png') }); console.log('·', name); };
const only = process.argv[2];
const run = (k, f) => (!only || only.split(',').includes(k) ? f() : null);

await run('curso', async () => {
  const p = await page();
  await p.evaluate(() => openCourse('preicfes')); await wait(1500); await shot(p, 'curso-0');
  await p.evaluate(() => document.querySelector('.comp-title')?.scrollIntoView()); await wait(600); await shot(p, 'curso-1');
  await p.evaluate(() => document.querySelector('.sim-icf, [data-simi]')?.scrollIntoView({ block: 'center' })); await wait(600); await shot(p, 'curso-sim');
  await p.evaluate(() => { openBlock = { course: 'preicfes', id: courseById('preicfes').blocks[0].id }; renderLearn(); }); await wait(1200); await shot(p, 'mapa-0');
  await p.evaluate(() => document.querySelector('.world-map')?.scrollIntoView()); await wait(600); await shot(p, 'mapa-1');
  await p.evaluate(() => { openWorld = { course: 'preicfes', i: 0 }; renderLearn(); }); await wait(1200); await shot(p, 'mundo-0');
  await p.context().close();
});
await run('leccion', async () => {
  for (const [w, h, tag] of [[390, 844, 'm'], [1440, 820, 'd']]) {
    const p = await page(w, h);
    await p.evaluate(() => { const c = courseById('preicfes'); startLesson(c, lessonsOf(c)[0]); }); await wait(3500);
    await shot(p, `explora-${tag}-0`);
    for (let i = 1; i <= 6; i++) {
      await p.evaluate(() => { const b = [...document.querySelectorAll('.explora button')].find(b => /sigue|siguiente|continuar|listo|empezar/i.test(b.textContent) && !b.disabled); b?.click(); });
      await wait(2600); await shot(p, `explora-${tag}-${i}`);
    }
    await p.context().close();
  }
});
await run('ejercicio', async () => {
  for (const [w, h, tag] of [[390, 844, 'm'], [1440, 820, 'd']]) {
    const p = await page(w, h);
    const n = await p.evaluate(() => { const c = courseById('preicfes'); return lessonsOf(c)[0].ex.length; });
    for (const i of [0, 2, 4, n - 3, n - 2, n - 1]) {
      await p.evaluate(i => { const c = courseById('preicfes'), l = lessonsOf(c)[0]; startLesson(c, { ...l, id: l.id + '-cap', clip: { scenes: [{ dur: 1, text: '' }] }, ex: [l.ex[i]], more: [] }); }, i);
      await wait(1200); await p.click('.clip-skip').catch(() => {}); await wait(2500);
      await shot(p, `ej-${tag}-${i}`);
    }
    await p.context().close();
  }
});
await run('simulacro', async () => {
  const p = await page();
  await p.evaluate(() => simIcfAbre(PI_SIMULACROS[0], SIM_PRUEBAS[0][0])); await wait(2000); await shot(p, 'sim-0');
  await p.evaluate(() => document.querySelector('#overlay button.btn.main, #overlay [data-empieza], #overlay .btn')?.click()); await wait(2000); await shot(p, 'sim-1');
  await p.context().close();
});
await run('portal', async () => {
  const p = await page(1440, 900, 'instituciones/portal/?demo');
  await wait(2500); await shot(p, 'portal-0');
  const tabs = await p.evaluate(() => [...document.querySelectorAll('nav button, [role=tab], .tabs button, aside button')].map(b => b.textContent.trim()).filter(Boolean).slice(0, 20));
  console.log('  pestañas:', tabs.join(' | '));
  for (let i = 0; i < Math.min(tabs.length, 8); i++) {
    await p.evaluate(t => [...document.querySelectorAll('nav button, [role=tab], .tabs button, aside button')].find(b => b.textContent.trim() === t)?.click(), tabs[i]);
    await wait(1800); await shot(p, `portal-${i + 1}`);
  }
  await p.context().close();
});
await browser.close();
