// Segunda ronda de candidatas: portal por secciones, explicación y ejercicios de cada componente.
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

await run('portal', async () => {
  const p = await page(1440, 900, 'instituciones/portal/?demo');
  await wait(2500);
  const items = ['Estudiantes', 'Metas', 'Preicfes', 'Simulacros', 'Docentes responsables', 'Cursos y lecciones'];
  for (const t of items) {
    const ok = await p.evaluate(t => { const b = [...document.querySelectorAll('a, button')].find(b => b.textContent.trim() === t); if (b) b.click(); return !!b; }, t);
    await wait(2200); if (ok) await shot(p, 'portal-' + t.split(' ')[0].toLowerCase());
  }
  await p.context().close();
  const q = await page(1440, 900, 'instituciones/portal/?demo&docente');
  await wait(2500); await shot(q, 'portal-docente');
  await q.context().close();
});
await run('componentes', async () => {
  const p = await page();
  const blocks = await p.evaluate(() => courseById('preicfes').blocks.map(b => b.id));
  for (const [k, b] of blocks.entries()) {
    await p.evaluate(b => { const c = courseById('preicfes'); const l = lessonsOf(c).find(l => blockOf(c, l) === b); startLesson(c, l); }, b);
    await wait(3500); await shot(p, `xp-${k}-0`);
    for (let i = 1; i <= 3; i++) {
      await p.evaluate(() => { const b = [...document.querySelectorAll('.explora button')].find(b => /seguir/i.test(b.textContent) && !b.disabled); b?.click(); });
      await wait(2200);
    }
    await shot(p, `xp-${k}-1`);
    const n = await p.evaluate(b => { const c = courseById('preicfes'); return lessonsOf(c).find(l => blockOf(c, l) === b).ex.length; }, b);
    for (const i of [1, 3, n - 1]) {
      await p.evaluate(([b, i]) => { const c = courseById('preicfes'), l = lessonsOf(c).find(l => blockOf(c, l) === b); startLesson(c, { ...l, id: l.id + '-cap', clip: { scenes: [{ dur: 1, text: '' }] }, ex: [l.ex[i]], more: [] }); }, [b, i]);
      await wait(1200); await p.click('.clip-skip').catch(() => {}); await wait(2500);
      await shot(p, `ejc-${k}-${i}`);
    }
  }
  await p.context().close();
});
await browser.close();
