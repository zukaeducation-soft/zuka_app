// Capturas reales para el video «Zuka Preicfes para colegios» (video-shotcraft, etapa 4).
// App servida en http://localhost:5173 → node tools/capture-juegos.mjs [juegos] [portal] [curso]
// Juegos: se juegan de verdad con el ratón (como un dedo) y se guarda un cuadro por paso + public/tex/juegos.json
// (dónde va el dedo en cada cuadro, en px CSS del celular de 390 × 780).
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const require = createRequire(path.join(process.env.LIB || path.join(process.env.USERPROFILE || process.env.HOME, 'lemo-opuscar'), 'package.json'));
const { chromium } = require('playwright-core');

const BASE = process.env.BASE || 'http://localhost:5173/';
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'tex');
fs.mkdirSync(OUT, { recursive: true });
const que = process.argv.slice(2), toca = k => !que.length || que.includes(k);
const wait = ms => new Promise(r => setTimeout(r, ms));
const ESTADO = { name: 'Estudiante', xp: 0, course: 'preicfes', streak: 0, lastDay: null, hearts: 5, done: {}, tourDone: true, guideAuto: false, unlockAll: true, sfx: false };
const browser = await chromium.launch();
const PW = 390, PH = 780;

async function abre(url, { w, h, dsf, theme }) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dsf, colorScheme: theme, serviceWorkers: 'block' });
  await ctx.addInitScript(s => { localStorage.setItem('zuka-v1', s); }, JSON.stringify({ ...ESTADO, theme, heartsAt: Date.now() }));
  const p = await ctx.newPage();
  p.on('pageerror', e => console.log('  error de página:', String(e).slice(0, 160)));
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready); await wait(1500);
  return p;
}

// ── juegos jugados ──────────────────────────────────────────────────────────────────────────────────────────────────────
const JUEGOS = [['vela', 'icf-ma-lineal-1', 'derrite-vela'], ['pitagoras', 'icf-ma-forma-2', 'cuadrados-vivos'], ['arco', 'icf-ma-curvas-1', 'arco-vertice']];
if (toca('juegos')) {
  const info = fs.existsSync(path.join(OUT, 'juegos.json')) ? JSON.parse(fs.readFileSync(path.join(OUT, 'juegos.json'), 'utf8')) : {};
  for (const [nom, leccion, juego] of JUEGOS) {
    if (process.env.SOLO && !process.env.SOLO.split(',').includes(nom)) continue;
    const p = await abre(BASE + '?app&cap=' + Date.now(), { w: PW, h: PH, dsf: 2, theme: 'dark' });
    await p.evaluate(([leccion, juego]) => {
      const c = COURSES.find(c => c.id === 'preicfes'), l = c.units.flatMap(u => u.lessons).find(q => q.id === leccion), e = l.ex.find(q => q.game === juego);
      try { delete EXPLORA[leccion]; } catch (_) {}
      startLesson(c, { ...l, clip: { scenes: [{ dur: 1, text: '' }] }, ex: [e], more: [] });
    }, [leccion, juego]);
    await p.waitForSelector('.clip-skip', { timeout: 8000 }).then(() => p.click('.clip-skip')).catch(() => {});
    await p.waitForSelector('.lesson .xt-svg', { timeout: 15000 });
    await wait(1400);
    // tramos del dedo: de dónde a dónde se arrastra cada asa (px del cliente)
    const tramos = await p.evaluate(([leccion, juego]) => {
      const c = COURSES.find(c => c.id === 'preicfes'), l = c.units.flatMap(u => u.lessons).find(q => q.id === leccion), e = l.ex.find(q => q.game === juego);
      const g = GAMES[juego], pr = e.params, svg = document.querySelector('.lesson .xt-svg'), r = svg.getBoundingClientRect(), H = g.alto(pr);
      const cl = ([x, y]) => [r.left + x * r.width / 340, r.top + y * r.height / H];
      const sol = g.ensayo ? g.solve(pr).v : g.solve(pr); let cur = g.ensayo ? g.ini(pr).v : g.ini(pr); const out = [];
      xpManijas({ alto: H, manijas: g.manijas(pr) }).forEach(m => {
        const a = m.en(cur, pr), fin = { ...cur }; m.ks.forEach(k => { fin[k] = sol[k]; });
        const b = m.en(fin, pr); cur = fin;
        if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 2) out.push({ a: cl(a), b: cl(b) });
      });
      return out;
    }, [leccion, juego]);
    const cuadros = []; let n = 0;
    const foto = async (x, y, baja) => { const f = `${nom}-${String(n++).padStart(3, '0')}.jpg`; await p.screenshot({ path: path.join(OUT, f), type: 'jpeg', quality: 90 }); cuadros.push({ f, x: Math.round(x), y: Math.round(y), baja }); };
    const suave = t => t * t * (3 - 2 * t);
    let [px, py] = [PW * 0.7, PH * 0.86];
    await foto(px, py, 0); await foto(px, py, 0);
    for (const { a, b } of tramos) {
      for (let k = 1; k <= 6; k++) { const t = suave(k / 6); await p.mouse.move(px + (a[0] - px) * t, py + (a[1] - py) * t); await foto(px + (a[0] - px) * t, py + (a[1] - py) * t, 0); }
      await p.mouse.down(); await wait(120); await foto(a[0], a[1], 1);
      // se pasa un poco y vuelve: se ve que la escena responde en vivo
      const ruta = [];
      for (let k = 1; k <= 10; k++) ruta.push(suave(k / 10) * 0.62);
      for (let k = 1; k <= 5; k++) ruta.push(0.62 - suave(k / 5) * 0.2);
      for (let k = 1; k <= 12; k++) ruta.push(0.42 + suave(k / 12) * 0.58);
      for (const t of ruta) { const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; await p.mouse.move(x, y); await wait(40); await foto(x, y, 1); }
      await p.mouse.up(); await wait(150); await foto(b[0], b[1], 0);
      [px, py] = b;
    }
    await wait(700);
    const botones = await p.evaluate(() => [...document.querySelectorAll('.lesson button')].filter(b => b.offsetParent && !b.disabled).map(b => b.textContent.trim()).filter(Boolean));
    console.log('  botones:', botones.join(' | '));
    const btn = p.locator('.lesson button:visible', { hasText: /Comprobar|Probar|Soltar|Lanzar|Listo/ }).first();
    const bb = (await btn.count()) ? await btn.boundingBox() : null;
    if (bb) {
      const [cx, cy] = [bb.x + bb.width / 2, bb.y + bb.height / 2];
      for (let k = 1; k <= 7; k++) { const t = suave(k / 7); await p.mouse.move(px + (cx - px) * t, py + (cy - py) * t); await foto(px + (cx - px) * t, py + (cy - py) * t, 0); }
      await foto(cx, cy, 1);
      await p.mouse.click(cx, cy);
      for (let k = 0; k < 22; k++) { await wait(110); await foto(cx, cy, 0); }
    }
    info[nom] = { leccion, juego, w: PW, h: PH, cuadros };
    console.log('·', nom, cuadros.length, 'cuadros;', tramos.length, 'asas;', bb ? 'comprobado' : 'SIN botón');
    await p.context().close();
  }
  fs.writeFileSync(path.join(OUT, 'juegos.json'), JSON.stringify(info));
}

// ── portal del colegio (datos inventados del modo ?demo) ────────────────────────────────────────────────────────────────
if (toca('portal')) {
  for (const [nom, q, theme] of [['gestor', '?demo', 'dark'], ['docente', '?demo&rol=docente', 'light']]) {
    const p = await abre(BASE + 'instituciones/portal/' + q, { w: 1600, h: 1000, dsf: 2, theme });
    await wait(2500);
    await p.addStyleTag({ content: '.po-aviso{display:none!important}' });
    await wait(600);
    await p.screenshot({ path: path.join(OUT, nom + '.png'), fullPage: true });
    const cajas = await p.evaluate(() => {
      const z = +getComputedStyle(document.body).zoom || 1, out = {};
      const pon = (k, e) => { if (e) { const r = e.getBoundingClientRect(); out[k] = [Math.round(r.x), Math.round(r.y + scrollY), Math.round(r.width), Math.round(r.height)]; } };
      [...document.querySelectorAll('h1, h2, h3, .bi-t, [class*="-t"]')].forEach(e => { const t = (e.textContent || '').trim(); if (t && t.length < 46 && !out[t]) pon(t, e.closest('section, article, .bi-caja, [class*="caja"], [class*="card"]') || e); });
      out.__pagina = [document.documentElement.scrollWidth, document.documentElement.scrollHeight, z];
      return out;
    });
    fs.writeFileSync(path.join(OUT, nom + '.json'), JSON.stringify(cajas, null, 1));
    console.log('·', nom, cajas.__pagina.join(' × '));
    await p.context().close();
  }
}

// ── el curso en la app: componentes del Preicfes ────────────────────────────────────────────────────────────────────────
if (toca('curso')) {
  const p = await abre(BASE + '?app&cap=' + Date.now(), { w: 1600, h: 1000, dsf: 2, theme: 'dark' });
  await p.evaluate(() => { S.course = 'preicfes'; go('learn'); });
  await wait(2500);
  await p.screenshot({ path: path.join(OUT, 'curso.png'), fullPage: false });
  console.log('· curso');
  await p.context().close();
}
await browser.close();
