// Capturas de la muestra de manipulación directa (spec 2026-12-03-ma-interactiva). Uso, con la app servida:
//   node tests/capturas-tacto.mjs <carpeta de salida> [http://localhost:5263/]
// Deja cada ejercicio en celular (375 × 780) y en computador (1440 × 820), en tema claro y oscuro, y los «Tu turno» de la explicación.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire(path.join(process.env.LIB || path.join(process.env.USERPROFILE || process.env.HOME, 'lemo-opuscar'), 'package.json'));
const { chromium } = require('playwright-core');

const OUT = process.argv[2] || 'capturas-tacto', BASE = process.argv[3] || 'http://localhost:5263/';
fs.mkdirSync(OUT, { recursive: true });
const wait = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch();
const avisos = [];

async function abre(tema, w, h, quieto) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, colorScheme: tema, serviceWorkers: 'block', reducedMotion: quieto ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage();
  p.on('pageerror', e => avisos.push(`${tema} ${w}: ${e.message}`));
  await p.goto(`${BASE}?cap=${Date.now()}`, { waitUntil: 'networkidle' });
  await p.evaluate(async tema => {
    const st = document.createElement('style'); st.textContent = '#landing{display:none!important}'; document.head.appendChild(st);
    S.theme = tema; S.sfx = false; S.guideAuto = false; applyTheme();
    await new Promise(r => CARGA.abre('preicfes', {}, r));
    (0, eval)(await (await fetch('tests/robot-tacto.js', { cache: 'reload' })).text());
  }, tema);
  await p.evaluate(() => document.fonts.ready);
  return p;
}

// Abre un ejercicio suelto de la lección, sin la explicación.
async function juego(p, id, game) {
  await p.evaluate(([id, game]) => {
    const c = COURSES.find(c => c.id === 'preicfes'), l = c.units.flatMap(u => u.lessons).find(l => l.id === id), e = [...l.ex, ...l.gym].find(e => e.game === game);
    startLesson(c, { ...l, clip: { scenes: l.clip.scenes }, ex: [e], more: [] });
  }, [id, game]);
  await p.waitForSelector('.clip-skip', { state: 'attached' }); await p.evaluate(() => document.querySelector('.clip-skip').click());
  await p.waitForSelector('.lesson .xt-svg'); await wait(500);
}
const mueve = (p, estados) => p.evaluate(async es => { for (const e of es) { __tacto.resuelve(e); await new Promise(r => setTimeout(r, 120)); } }, estados);
const comprueba = async (p, ms = 2600) => { await p.evaluate(() => [...document.querySelectorAll('.lesson button')].find(b => /Comprobar/.test(b.textContent)).click()); await wait(ms); };
const foto = async (p, nombre) => { await p.screenshot({ path: path.join(OUT, `${nombre}.png`) }); console.log('·', nombre); };

const TOMAS = [
  // [lección, juego, estados que se arrastran (null = la solución), ¿comprobar?, nombre]
  ['icf-ma-lineal-1', 'derrite-vela', [{ y: 16 }], false, 'pendiente-1-vela'],
  ['icf-ma-lineal-1', 'historia-quebrada', [{ y0: 6, y1: 6, y2: 3 }], false, 'pendiente-2-historia'],
  ['icf-ma-lineal-1', 'llave-caudal', [null], true, 'pendiente-3-llave-comprobado'],
  ['icf-ma-lineal-1', 'escalera-unidad', [{ h: 1.5 }], true, 'pendiente-4-escalera-fallo'],
  ['icf-ma-forma-2', 'cuadrados-vivos', [{ a: 6, b: 5 }], false, 'pitagoras-1-cuadrados'],
  ['icf-ma-forma-2', 'llena-cuadrado', [{ x: 8 }], true, 'pitagoras-2-llena-fallo'],
  ['icf-ma-forma-2', 'apoya-escalera', [{ x: 11 }], false, 'pitagoras-3-escalera'],
  ['icf-ma-forma-2', 'cierra-escuadra', [{ g: 70 }], false, 'pitagoras-4-escuadra'],
  ['icf-ma-forma-2', 'sube-cumbrera', [null], true, 'pitagoras-5-techo-comprobado'],
  ['icf-ma-curvas-1', 'arco-vertice', [{ x: 5, y: 8 }], false, 'trayectorias-1-arco'],
  ['icf-ma-curvas-1', 'arco-vertice', [{ x: 5, y: 8 }], true, 'trayectorias-2-arco-fallo'],
  ['icf-ma-curvas-1', 'pelota-en-t', [null], true, 'trayectorias-3-pelota-comprobado'],
  ['icf-ma-curvas-1', 'pies-chorro', [{ a: 3, b: 9 }], false, 'trayectorias-4-pies'],
  ['icf-ma-curvas-1', 'corral-cuerda', [{ x: 2 }, { x: 6 }, { x: 5 }, { x: 3 }], false, 'trayectorias-5-corral'],
];

for (const tema of ['light', 'dark']) {
  const p = await abre(tema, 375, 780), t = tema === 'light' ? 'claro' : 'oscuro';
  for (const [id, game, estados, comp, nombre] of process.env.SOLO ? [] : TOMAS) {
    await juego(p, id, game);
    // El robot arranca cada vez desde el inicio del juego: los estados se encadenan a mano.
    await p.evaluate(async ([game, es]) => {
      const svg = document.querySelector('.lesson .xt-svg'), e = __tacto.todos().map(q => q[1]).find(q => q.game === game), g = GAMES[game], pr = e.params, H = g.alto(pr);
      const pt = (tipo, x, y) => { const r = svg.getBoundingClientRect(); svg.dispatchEvent(new PointerEvent(tipo, { pointerId: 7, bubbles: true, clientX: r.left + x * r.width / 340, clientY: r.top + y * r.height / H })); };
      let cur = g.ini(pr);
      for (const est of es) {
        const sol = est || g.solve(pr);
        for (const m of xpManijas({ alto: H, manijas: g.manijas(pr) })) {
          const a = m.en(cur, pr), fin = { ...cur }; m.ks.forEach(k => { fin[k] = sol[k]; });
          const b = m.en(fin, pr);
          pt('pointerdown', a[0], a[1]); pt('pointermove', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pt('pointermove', b[0], b[1]); pt('pointerup', b[0], b[1]); cur = fin;
          await new Promise(r => setTimeout(r, 60));
        }
      }
    }, [game, estados]);
    await wait(300);
    if (comp) await comprueba(p, nombre.includes('fallo') ? 6500 : 2600);
    await foto(p, `${nombre}-${t}`);
  }
  // En movimiento: el momento de soltar.
  for (const [id, game, nombre] of process.env.SOLO ? [] : [['icf-ma-lineal-1', 'lanza-recta', 'pendiente-5-lanza'], ['icf-ma-forma-2', 'encaja-viga', 'pitagoras-6-viga'], ['icf-ma-curvas-1', 'atrapa-balde', 'trayectorias-6-balde']]) {
    await juego(p, id, game);
    await p.evaluate(() => { __tacto.resuelve(); });
    await wait(900);
    await foto(p, `${nombre}-${t}`);
  }
  await p.context().close();
}

// Computador: un ejercicio de cada lección.
for (const [w, h] of process.env.SOLO ? [] : [[1440, 820], [1100, 680]]) {
  const p = await abre('dark', w, h);
  for (const [id, game, est, nombre] of [['icf-ma-lineal-1', 'llave-caudal', { e: 15 }, 'pendiente'], ['icf-ma-forma-2', 'cuadrados-vivos', { a: 6, b: 5 }, 'pitagoras'], ['icf-ma-curvas-1', 'arco-vertice', { x: 5, y: 8 }, 'trayectorias']]) {
    await juego(p, id, game);
    await p.evaluate(e => { __tacto.resuelve(e); }, est);
    await wait(300);
    const cabe = await p.evaluate(() => { const s = document.querySelector('.lesson .xt-svg').getBoundingClientRect(); return s.bottom <= innerHeight && s.top >= 0 && s.width > 200; });
    if (!cabe) avisos.push(`${nombre} ${w}×${h}: la escena no cabe en la pantalla`);
    await foto(p, `escritorio-${nombre}-${w}`);
  }
  await p.context().close();
}
// La explicación de verdad: se abre la lección en cada «Tu turno» con asa, se arrastra hasta la meta y debe dejar seguir.
for (const tema of ['light', 'dark']) {
  const p = await abre(tema, 375, 780, true), t = tema === 'light' ? 'claro' : 'oscuro';
  for (const id of ['icf-ma-lineal-1', 'icf-ma-forma-2', 'icf-ma-curvas-1']) {
    const idx = await p.evaluate(id => EXPLORA[id].pasos.map((s, i) => (s.tipo === 'dibujo' && (s.manijas || []).some(m => m.cara) ? i : -1)).filter(i => i >= 0), id);
    for (const [n, i] of idx.entries()) {
      await p.evaluate(([id, i]) => {
        const c = COURSES.find(c => c.id === 'preicfes'), l = c.units.flatMap(u => u.lessons).find(l => l.id === id);
        XP_MEM[id] = { memo: {}, estados: [], hechos: EXPLORA[id].pasos.map((_, k) => k < i), i };
        startLesson(c, l);
      }, [id, i]);
      await p.waitForSelector('.xp-stage svg.xd'); await wait(700);
      const r = await p.evaluate(async ([id, i]) => {
        const s = EXPLORA[id].pasos[i], svg = document.querySelector('.xp-stage svg.xd'), vb = svg.viewBox.baseVal, sol = XP.dibujo.sol(s).v;
        const pt = (tipo, [x, y]) => { const r = svg.getBoundingClientRect(); svg.dispatchEvent(new PointerEvent(tipo, { pointerId: 3, bubbles: true, clientX: r.left + (x - vb.x) * r.width / vb.width, clientY: r.top + (y - vb.y) * r.height / vb.height })); };
        svg.setPointerCapture = () => {};
        let cur = { ...XP.dibujo.ini(s).v };
        const mitad = {};
        for (const m of xpManijas(s)) {
          const fin = { ...cur }; m.ks.forEach(k => { fin[k] = sol[k]; });
          const a = m.en(cur), b = m.en(fin), h = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          pt('pointerdown', a); pt('pointermove', h); pt('pointermove', b); pt('pointerup', b); cur = fin;
          await new Promise(r => setTimeout(r, 150));
        }
        await new Promise(r => setTimeout(r, 500));
        const st = document.querySelector('.xp-step'), sv = svg.getBoundingClientRect();
        return { ok: !document.querySelector('.xp-next').disabled, alto: st.scrollHeight - st.clientHeight, cabe: sv.bottom <= innerHeight && sv.right <= innerWidth + 1 };
      }, [id, i]);
      if (!r.ok) avisos.push(`${id} paso ${i}: al llegar a la meta no deja seguir`);
      if (r.alto > 4 || !r.cabe) avisos.push(`${id} paso ${i}: no cabe (${r.alto})`);
      await wait(300);
      await foto(p, `explica-${id}-${n + 1}-${t}`);
    }
  }
  await p.context().close();
}
await browser.close();
console.log(avisos.length ? `AVISOS:\n${avisos.join('\n')}` : 'sin avisos');
