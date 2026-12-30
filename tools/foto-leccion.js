// Mira una explicación como la ve un estudiante, sin usar el navegador de la sesión (abre un Chrome propio, sin ventana).
//   node tools/foto-leccion.js <id> [--claro] [--ancho 375] [--alto 760] [--pasos 0-5] [--sale carpeta]
// Sirve la app sola, en un puerto suyo. Por cada paso deja una foto del teléfono (las explicaciones, una por momento; lo que se
// mueve, al empezar y resuelto) en hojas de seis, y escribe lo que está mal: texto que se pisa o se sale, manijas que tapan un texto,
// pasos que no caben en la pantalla y figuras que se salen del dibujo a mitad de un cambio.
const { spawn } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const arg = process.argv.slice(2), op = (n, d) => { const i = arg.indexOf('--' + n); return i < 0 ? d : arg[i + 1]; };
const id = arg[0], W = +op('ancho', 375), H = +op('alto', 760), claro = arg.includes('--claro');
const sale = path.resolve(op('sale', path.join(os.tmpdir(), 'zuka-fotos')));
const [desde, hasta] = String(op('pasos', '0-99')).split('-').map(Number);
if (!id) { console.log('Falta la lección'); process.exit(1); }
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome'].find(f => fs.existsSync(f));
const perfil = fs.mkdtempSync(path.join(os.tmpdir(), 'zuka-chrome-')); fs.mkdirSync(sale, { recursive: true });
const hijo = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, '--no-first-run', '--mute-audio', '--hide-scrollbars', `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const w = ms => new Promise(r => setTimeout(r, ms));
const fin = async c => { hijo.kill(); await w(500); try { fs.rmSync(perfil, { recursive: true, force: true }); } catch (e) { /* lo suelta después */ } process.exit(c); };
const TIPO = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' }, RAIZ = path.join(__dirname, '..');
const srv = require('http').createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; const f = path.join(RAIZ, u); if (!f.startsWith(RAIZ)) { r.writeHead(403); return r.end(); }
  fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TIPO[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(b || ''); }); });
(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const pf = path.join(perfil, 'DevToolsActivePort'); for (let k = 0; k < 100 && !fs.existsSync(pf); k++) await w(100);
  const puerto = fs.readFileSync(pf, 'utf8').split('\n')[0];
  const pag = (await (await fetch(`http://127.0.0.1:${puerto}/json`)).json()).find(t => t.type === 'page');
  const ws = new WebSocket(pag.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
  let n = 0; const esp = {}, errores = []; ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) esp[m.id]?.(m); else if (m.method === 'Runtime.exceptionThrown') errores.push(m.params.exceptionDetails.exception?.description?.slice(0, 300)); };
  const cdp = (method, params = {}) => new Promise(r => { const i = ++n; esp[i] = m => r(m.result || m); ws.send(JSON.stringify({ id: i, method, params })); });
  const js = async t => { const r = await cdp('Runtime.evaluate', { expression: `(async () => { ${t} })()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'error en la página'); return r.result?.value; };
  await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Network.enable'); await cdp('Network.setCacheDisabled', { cacheDisabled: true });
  await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: W < 700 });
  await cdp('Page.navigate', { url: `http://localhost:${srv.address().port}/` }); await w(1500);
  for (let k = 0; k < 120; k++) { if (await js(`return typeof EXPLORA !== 'undefined' && typeof COURSES !== 'undefined' && typeof startLesson === 'function' && document.readyState === 'complete'`)) break; await w(300); }
  await w(1200); errores.length = 0;
  await js(`document.querySelector('#landing')?.remove(); document.querySelector('#auth')?.remove(); S.tourDone = true; S.theme = '${claro ? 'light' : 'dark'}'; applyTheme(); S.sfx = false;
    for (const f of ['tests/robot-detalle.js', 'tests/robot-molde.js']) (0, eval)(await (await fetch(f, { cache: 'reload' })).text());`);
  if (!await js(`return !!EXPLORA['${id}']`)) { console.log(`No hay explicación de ${id}`); return fin(1); }
  const mal = []; for (const a of [300, 340]) mal.push(...(await js(`return __molde.revisa('${id}', ${a}).mal.map(m => typeof m === 'string' ? m : JSON.stringify(m))`)).map(m => `[${a} px] ${m}`));
  // Cada paso en su pantalla de verdad.
  const N = await js(`return EXPLORA['${id}'].pasos.length`), fotos = [];
  await js(`EXPLORA['${id}'].practica = {}; window.__pausa = XP.muestra.pausa;
    window.__abre = async i => { const c = COURSES.find(q => q.units.some(u => u.lessons.some(l => l.id === '${id}'))), l = c.units.flatMap(u => u.lessons).find(q => q.id === '${id}');
      document.querySelectorAll('.lesson').forEach(e => e.remove()); XP_MEM['${id}'] = { memo: {}, estados: [], hechos: EXPLORA['${id}'].pasos.map((_, k) => k < i), i };
      const u = { ...l, more: [], ex: [l.ex.at(-1)] }; startLesson(c, u); for (let k = 0; k < 60 && !document.querySelector('.lesson .xp-text')?.textContent; k++) await new Promise(r => setTimeout(r, 50)); await new Promise(r => setTimeout(r, 380)); };
    window.__cabe = () => { const s = document.querySelector('.xp-step'); return s ? s.scrollHeight - s.clientHeight : 0; };`);
  const foto = async rot => fotos.push([rot, (await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 70 })).data]);
  for (let i = Math.max(0, desde); i < N && i <= hasta; i++) {
    const p = await js(`const p = EXPLORA['${id}'].pasos[${i}]; return { tipo: p.tipo, m: (p.momentos || []).length }`);
    if (p.tipo === 'muestra') {
      await js(`XP.muestra.pausa = () => 1100; const p = EXPLORA['${id}'].pasos[${i}]; window.__fuera = new Set(); window.__mira = true;
        const mira = () => { if (!window.__mira) return; const s = document.querySelector('.xp-stage svg.xd'); if (s) { const R = s.getBoundingClientRect(); s.querySelectorAll('[data-xk]').forEach(g => { if (g.closest('[opacity="0"]')) return; const r = g.getBoundingClientRect(); if (r.width && r.width < R.width * 0.9 && (r.right < R.left + 2 || r.left > R.right - 2 || r.bottom < R.top + 2 || r.top > R.bottom - 2)) window.__fuera.add(g.dataset.xk); }); } requestAnimationFrame(mira); }; mira();`);
      const abre = js(`await __abre(${i})`); await abre;
      let ult = '';
      for (let k = 0, t = 0; k < p.m && t < 60; t++) { const d = await js(`return document.querySelector('.xp-note, .xp-nota')?.textContent || document.querySelector('.xp-step')?.innerText.slice(-120) || ''`); if (d && d !== ult) { ult = d; await w(950); await foto(`${i} · momento ${++k}`); } else await w(120); if (await js(`return !!XP_MEM['${id}'].hechos[${i}]`)) { if (k < p.m) await foto(`${i} · fin`); break; } }
      const f = await js(`window.__mira = false; XP.muestra.pausa = window.__pausa; return [...window.__fuera]`); if (f.length) mal.push(`paso ${i}: a mitad del cambio se salen ${f.join(', ')}`);
    } else {
      await js(`await __abre(${i})`); await foto(`${i} · ${p.tipo}`);
      // Con «Comprobar» (Aritmética): la escena en su lugar y una respuesta que no es, dos veces, para ver el aviso y «Ver cómo era».
      if (await js(`return !!EXPLORA['${id}'].pasos[${i}].revisa`)) {
        await js(`const p = EXPLORA['${id}'].pasos[${i}], s = XP[p.tipo].sol(p); const b = document.querySelector('.xp-next'), mal = p.predice && document.querySelectorAll('.xs-op')[(p.predice.bien + 1) % 3];
          if (mal) { document.querySelectorAll('.lesson').forEach(e => e.remove()); const c = COURSES.find(q => q.units.some(u => u.lessons.some(l => l.id === '${id}'))), l = c.units.flatMap(u => u.lessons).find(q => q.id === '${id}');
            XP_MEM['${id}'] = { memo: {}, estados: Object.assign([], { [${i}]: { ...s, pred: (p.predice.bien + 1) % 3 } }), hechos: EXPLORA['${id}'].pasos.map((_, k) => k < ${i}), i: ${i} }; startLesson(c, { ...l, more: [], ex: [l.ex.at(-1)] }); await new Promise(r => setTimeout(r, 1200)); }
          const n = document.querySelector('.xp-next'); n.disabled = false; n.click(); n.click(); await new Promise(r => setTimeout(r, 500));`);
        await foto(`${i} · falla`); const s = await js(`return __cabe()`); if (s > 6) mal.push(`paso ${i} con el aviso: no cabe en ${W} × ${H}, sobran ${s} px`);
      }
      if (p.tipo !== 'cierre') { await js(`const p = EXPLORA['${id}'].pasos[${i}]; const m = XP_MEM['${id}']; await __abre(${i}); XP_MEM['${id}'].estados[${i}] = { ...XP[p.tipo].sol(p), fin: true }; document.querySelectorAll('.lesson').forEach(e => e.remove()); const g = XP_MEM['${id}'].estados[${i}]; const v = window.__abre; await (async () => { const c = COURSES.find(q => q.units.some(u => u.lessons.some(l => l.id === '${id}'))), l = c.units.flatMap(u => u.lessons).find(q => q.id === '${id}'); XP_MEM['${id}'] = { memo: {}, estados: Object.assign([], { ${i}: g }), hechos: EXPLORA['${id}'].pasos.map((_, k) => k <= ${i}), i: ${i} }; startLesson(c, { ...l, more: [], ex: [l.ex.at(-1)] }); await new Promise(r => setTimeout(r, 900)); })();`); await foto(`${i} · resuelto`); }
    }
    const s = await js(`return __cabe()`); if (s > 6) mal.push(`paso ${i} (${p.tipo}): no cabe en ${W} × ${H}, sobran ${s} px`);
  }
  // Hojas de seis.
  const hojas = []; await cdp('Emulation.setDeviceMetricsOverride', { width: 6 * Math.min(W, 375), height: Math.round(Math.min(W, 375) * H / W) + 22, deviceScaleFactor: 1, mobile: false });
  for (let k = 0; k < fotos.length; k += 6) {
    await js(`document.documentElement.innerHTML = '<body style="margin:0;display:flex;background:#888;font:14px sans-serif">' + ${JSON.stringify(fotos.slice(k, k + 6))}.map(([r, d]) => '<div style="width:16.66%"><div style="height:22px;color:#fff">' + r + '</div><img style="width:100%;display:block" src="data:image/jpeg;base64,' + d + '"></div>').join('') + '</body>'; await new Promise(r => setTimeout(r, 200));`);
    const f = path.join(sale, `${id}${claro ? '-claro' : ''}-${W}-${String(k / 6 + 1).padStart(2, '0')}.jpg`); fs.writeFileSync(f, Buffer.from((await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 72 })).data, 'base64')); hojas.push(f);
  }
  console.log(hojas.join('\n')); console.log(mal.length ? '\nMAL:\n' + [...new Set(mal)].join('\n') : '\nSin avisos.'); if (errores.length) console.log('\nERRORES:\n' + [...new Set(errores)].join('\n'));
  await fin(0);
})().catch(e => { console.error(e); fin(1); });
