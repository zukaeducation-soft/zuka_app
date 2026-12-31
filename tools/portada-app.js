// Graba la app de hoy para la portada (js/presentacion.js): los cuatro clips de «Cómo se aprende» (brand/clips/<id>.webp y su cuadro
// fijo <id>-quieto.webp) y las pantallas de la lámina «Estudia desde cualquier lugar» (brand/app/*.webp). Correr después de un cambio
// de diseño:  node tools/portada-app.js [explora,figura,rotula,lanza,app]   Necesita Google Chrome y ffmpeg en el PATH.
const { spawn, execFileSync } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path'), http = require('http');
const RAIZ = path.join(__dirname, '..'), solo = (process.argv[2] || '').split(',').filter(Boolean);
const quiere = id => !solo.length || solo.includes(id), espera = ms => new Promise(r => setTimeout(r, ms));
const TIPO = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' };

// Lo que corre en la página: un dedo que se ve, y las jugadas (la respuesta sale de `solve` de cada juego).
const DEDO = `globalThis.__d = (() => {
  const esp = ms => new Promise(r => setTimeout(r, ms)), $$ = q => document.querySelector('.xg ' + q);
  const y = document.createElement('div'); y.style.cssText = 'position:fixed;z-index:9999;width:44px;height:44px;margin:-22px;border-radius:50%;background:rgb(8 35 68/.22);border:2px solid rgb(8 35 68/.45);pointer-events:none;opacity:0;transition:opacity .2s'; document.body.append(y);
  const pon = (a, b) => { y.style.left = a + 'px'; y.style.top = b + 'px'; }, ev = (el, t, a, b) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 7, clientX: a, clientY: b, isPrimary: true }));
  const cen = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const enSvg = (svg, a, b) => { const p = new DOMPoint(a, b).matrixTransform(svg.getScreenCTM()); return [p.x, p.y]; };
  const lleva = async (el, svg, a, b, ms = 1300) => { pon(...a); y.style.opacity = 1; await esp(350); ev(el, 'pointerdown', ...a); const t0 = performance.now();
    for (let k = 0; k < 1;) { k = Math.min(1, (performance.now() - t0) / ms); const e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2, p = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e]; pon(...p); ev(svg, 'pointermove', ...p); await esp(16); }
    ev(svg, 'pointerup', ...b); await esp(250); y.style.opacity = 0; await esp(250); };
  const comprueba = async () => { const b = document.querySelector('.lesson-foot .btn'); pon(...cen(b)); y.style.opacity = 1; await esp(300); b.click(); y.style.opacity = 0; };
  return { figura: async (G, p) => { const s = G.solve(p), svg = $$('.xg-lona svg'), ms = xpManijas({ alto: G.alto(p), manijas: G.manijas(p) }); let v = { ...G.ini(p) };
      for (const m of ms) { const b = { ...v }; m.ks.forEach(k => { b[k] = s[k]; }); await lleva(svg, svg, enSvg(svg, ...m.en(v, p)), enSvg(svg, ...m.en(b, p)), 2400); v = b; } await comprueba(); await esp(2600); },
    rotula: async (G, p) => { const s = G.solve(p); for (let i = 0; i < s.q.length; i++) { const sl = G.slots(p)[i], svg = $$('.xfi'), c = [...svg.querySelectorAll('[data-casa]')].find(g => g.textContent === s.q[i][0]); await lleva(c, svg, cen(c), enSvg(svg, sl.x, sl.y), 900); } await comprueba(); await esp(2800); },
    tiros: async (G, p) => { const g = () => $$('.xg-per svg'), o = G.perilla(p.tiros[0], p), x = v => { const r = g().getBoundingClientRect(); return [r.left + (34 + (v - o.min) / (o.max - o.min) * 272) * r.width / 340, r.top + r.height * 34 / 60]; };
      for (const t of p.tiros.slice(0, 2)) { await lleva(g(), g(), x(o.min), x(G.meta(t, p)), 1300); const b = $$('.xg-probar:not([disabled])'); b && b.click(); await esp(4300); } } };
})();`;
const LIMPIA = `document.querySelector('#landing')?.remove(); document.querySelector('#auth')?.remove(); document.querySelectorAll('[inert]').forEach(e => { e.inert = false; }); document.body.classList.remove('landing');
  Object.assign(S, { tourDone: true, sfx: false, voice: false, guideAuto: false, viaje: false, hearts: 5, unlockAll: true, theme: 'light', name: 'Sofía', xp: 1240, streak: 6, maxStreak: 11 }); applyTheme();`;
const EJ = (id, juego) => `const c = courseById('preuda'), l = findLesson('${id}').l, i = l.ex.findIndex(e => e.game === '${juego}'), XR = xpRuta; xpRuta = x => x; startLesson(c, { ...l, clip: { scenes: [{ d: 1, t: ' ' }] }, ex: [l.ex[i]], more: [] }); xpRuta = XR;
  for (let k = 0; k < 30 && !document.querySelector('.ex .xg'); k++) { document.querySelector('.xp-pasa, .xp-skip, .clip-skip')?.click(); await w(250); } await w(900); globalThis.__e = l.ex[i];`;
const CLIPS = {
  explora: { pre: `const c = courseById('preuda'), k = EXPLORA['pu-ge-2'].pasos.findIndex(p => /Pitágoras habla de/.test(p.texto)); EXPLORA['pu-ge-2'] = { ...EXPLORA['pu-ge-2'], pasos: [EXPLORA['pu-ge-2'].pasos[k], ...EXPLORA['pu-ge-2'].pasos.slice(k + 1)] }; const XR = xpRuta; xpRuta = x => x; startLesson(c, findLesson('pu-ge-2').l); xpRuta = XR; await w(300);`, va: 'await w(15500);', quieto: .8 },
  figura: { pre: EJ('pu-ge-3', 'foto-fiel'), va: 'await w(500); await __d.figura(GAMES[__e.game], __e.params);', quieto: .97 },
  rotula: { pre: EJ('pu-ge-2', 'lados-familia'), va: 'await w(500); await __d.rotula(GAMES[__e.game], __e.params);', quieto: .97 },
  lanza: { pre: EJ('pu-ge-3', 'lanza-escala'), va: 'await w(500); await __d.tiros(GAMES[__e.game], __e.params);', quieto: .45 },
};
// Pantallas fijas: [archivo, ancho y alto de la ventana, ancho final, qué se ve]
const APP = [
  ['preuda', 390, 790, 480, `${EJ('pu-ge-3', 'foto-fiel')} __d.figura(GAMES[__e.game], __e.params); await w(2600);`], ['preicfes', 390, 790, 480, `S.course = 'preicfes'; go('learn'); await w(1200); closeSheet(false); await w(600);`],
  ['computador', 1408, 880, 880, `go('home'); await w(1200);`], ['tablet', 768, 1059, 480, `S.course = 'preuda'; go('practicar'); await w(1200);`],
];

(async () => {
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'zuka-portada-')), tmp = path.join(perfil, 'cuadros');
  const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; const f = path.join(RAIZ, u); if (!f.startsWith(RAIZ)) return r.writeHead(403).end(); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TIPO[path.extname(u)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(b || ''); }); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, '--no-first-run', '--mute-audio', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  const pf = path.join(perfil, 'DevToolsActivePort'); for (let k = 0; k < 600 && !fs.existsSync(pf); k++) await espera(100);
  const pag = (await (await fetch(`http://127.0.0.1:${fs.readFileSync(pf, 'utf8').split('\n')[0]}/json`)).json()).find(t => t.type === 'page');
  const ws = new WebSocket(pag.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; }); let n = 0; const esp = {};
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) esp[m.id]?.(m); };
  const cdp = (method, params = {}) => new Promise(r => { const i = ++n; esp[i] = m => r(m.result || m); ws.send(JSON.stringify({ id: i, method, params })); });
  const js = async t => { const r = await cdp('Runtime.evaluate', { expression: `(async () => { const w = ms => new Promise(r => setTimeout(r, ms)); ${t} })()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || 'error en la página'); return r.result?.value; };
  const abre = async (W, H, e = 1) => {
    await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: e, mobile: W < 700 }); await cdp('Page.navigate', { url: `http://localhost:${srv.address().port}/?r=${n}` }); await espera(2500);
    for (let k = 0; k < 200 && !(await js(`return typeof COURSES !== 'undefined' && typeof startLesson === 'function' && document.readyState === 'complete'`)); k++) await espera(300);
    await js(LIMPIA + DEDO);
  };
  const cuadro = async () => Buffer.from((await cdp('Page.captureScreenshot', { format: 'png' })).data, 'base64');
  const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a]);
  await cdp('Page.enable'); await cdp('Runtime.enable');
  for (const [id, C] of Object.entries(CLIPS)) {
    if (!quiere(id)) continue;
    fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
    await abre(390, 758); await js(C.pre);
    let fin = false, falla = null; const cs = [], t0 = Date.now(); js(C.va).then(() => { fin = true; }, e => { falla = e; fin = true; });
    while (!fin) { const t = Date.now() - t0, b = await cuadro(); if (cs.length && b.equals(cs[cs.length - 1].b)) { await espera(40); continue; } cs.push({ t, b }); await espera(40); }
    if (falla) throw falla;
    const total = Date.now() - t0 + 900;
    cs.forEach((c, i) => fs.writeFileSync(path.join(tmp, `${i}.png`), c.b));
    fs.writeFileSync(path.join(tmp, 'l.txt'), cs.map((c, i) => `file '${i}.png'\nduration ${(((cs[i + 1]?.t ?? total) - c.t) / 1000).toFixed(3)}`).join('\n') + `\nfile '${cs.length - 1}.png'\n`);
    ff('-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'l.txt'), '-vf', 'fps=10,scale=320:622:flags=lanczos', '-c:v', 'libwebp_anim', '-quality', '62', '-loop', '0', path.join(RAIZ, `brand/clips/${id}.webp`));
    const k = cs.findLastIndex(c => c.t <= (total - 900) * C.quieto); ff('-i', path.join(tmp, `${k}.png`), '-vf', 'scale=320:622:flags=lanczos', '-quality', '80', path.join(RAIZ, `brand/clips/${id}-quieto.webp`));
    console.log(id, `${cs.length} cuadros, ${(total / 1000).toFixed(1)} s, ${Math.round(fs.statSync(path.join(RAIZ, `brand/clips/${id}.webp`)).size / 1024)} kB`);
  }
  if (quiere('app')) for (const [id, W, H, ancho, va] of APP) {
    await abre(W, H, 2); await js(va); fs.mkdirSync(tmp, { recursive: true }); const f = path.join(tmp, `${id}.png`); fs.writeFileSync(f, await cuadro());
    ff('-i', f, '-vf', `scale=${ancho}:-1:flags=lanczos`, '-quality', '82', path.join(RAIZ, `brand/app/${id}.webp`)); console.log(id);
  }
  chrome.kill(); srv.close(); await espera(500); try { fs.rmSync(perfil, { recursive: true, force: true }); } catch (e) { /* Chrome aún cierra */ } process.exit(0);
})().catch(e => { console.error(e.message); process.exit(1); });
