// Galería de los juegos de manipulación directa (spec 2026-12-03-ma-interactiva). En la página: fetch + eval de este archivo y
// `__tacto.galeria(idLección | null, tema)`: cada juego al empezar (con sus asas) y resuelto, con el ambiente de su lección.
// `__tacto.resuelve(estado?)` arrastra las asas del juego abierto hasta la solución (o hasta `estado`), como un dedo; en un
// ensayo (XG.ensayo), además lo lanza. `__tacto.probar(lección)` abre cada juego de la lección en la lección real, lo resuelve
// como un dedo, comprueba y dice si ganó (await; devuelve [[juego, 'ok' | lo que falló]]).
window.__tacto = (() => {
  const curso = () => COURSES.find(c => c.id === 'preicfes');
  const todos = () => curso().units.flatMap(u => u.lessons.flatMap(l => [...l.ex, ...(l.gym || [])].map(e => [l.id, e]))).filter(([, e]) => GAMES[e.game]?.tacto || GAMES[e.game]?.suelta || GAMES[e.game]?.ensayo);
  const cara = (x, y, c) => `<g class="xt-asa">${c}</g>`;
  function cuadro(id, e, fin) {
    const g = GAMES[e.game], p = e.params; let H, h;
    if (g.ensayo) {
      const v = fin ? g.solve(p).v : g.ini(p).v; H = g.alto(p); h = g.dib(v, XPK, p, fin ? 1 : 0, {});
      if (!fin) { xpManijas({ alto: H, manijas: g.manijas(p) }).forEach(m => { const [x, y] = m.en(v, p); h += cara(x, y, (m.cara || XG.asa.punto)(x, y, v, p)); }); const [lx, ly] = g.lanza(p); h += `<circle cx="${lx}" cy="${ly}" r="17" class="xf fA"/>`; }
    } else if (g.tacto) {
      const v = fin ? g.solve(p) : g.ini(p); H = g.alto(p); h = g.dib(v, XPK, p, fin ? 1 : 0, {});
      if (!fin) xpManijas({ alto: H, manijas: g.manijas(p) }).forEach(m => { const [x, y] = m.en(v, p); h += cara(x, y, (m.cara || XG.asa.punto)(x, y, v, p)); });
    } else {
      const t = p.tiros[0], a = g.asa(t, p), x = fin ? g.meta(t, p) : a.ini; H = g.alto; h = g.dib(t, x, XPK, p, fin ? 1 : 0);
      if (!fin) { const [px, py] = a.en(x, t, p); h += cara(px, py, (a.cara || XG.asa.punto)(px, py, x, t)); }
    }
    return `<figure style="margin:0"><div class="xg xg-tacto"><div class="xg-lona xg-tacto"><svg class="xp-svg xd xt-svg" viewBox="0 0 340 ${H}">${h}</svg></div></div><figcaption style="font:12px var(--body, sans-serif);color:var(--mute);text-align:center">${e.game}${fin ? ' · resuelto' : ''}</figcaption></figure>`;
  }
  function galeria(leccion, tema, ancho = 340) {
    if (tema) { S.theme = tema; applyTheme(); }
    document.getElementById('__tacto')?.remove();
    const box = document.createElement('div');
    box.id = '__tacto';
    box.style.cssText = 'position:fixed;inset:0;z-index:99;overflow:auto;background:var(--bg);padding:12px';
    const por = {};
    todos().filter(([id]) => !leccion || id === leccion).forEach(([id, e]) => { (por[id] = por[id] || []).push(cuadro(id, e, false), cuadro(id, e, true)); });
    box.innerHTML = Object.entries(por).map(([id, c]) => `<div class="lesson lx" data-leccion="${id}" style="position:static;display:grid;grid-template-columns:repeat(auto-fill,${ancho}px);gap:10px;margin-bottom:18px;height:auto;min-height:0">${c.join('')}</div>`).join('');
    document.body.appendChild(box);
    return Object.keys(por).map(k => `${k}: ${por[k].length / 2}`).join(' · ');
  }
  const pt = (svg, tipo, x, y, H) => { const r = svg.getBoundingClientRect(); svg.dispatchEvent(new PointerEvent(tipo, { pointerId: 7, bubbles: true, clientX: r.left + x * r.width / 340, clientY: r.top + y * r.height / H })); };
  function resuelve(estado) {
    const svg = document.querySelector('.lesson .xt-svg'), name = svg.closest('.xg').className.match(/xg-([a-z0-9-]+)/)[1];
    const e = (window.__tactoE && window.__tactoE.game === name) ? window.__tactoE : todos().map(q => q[1]).find(q => q.game === name), g = GAMES[name], p = e.params;
    if (g.suelta) { const s = [...document.querySelectorAll('.xp-dots i')].findIndex(i => i.classList.contains('now')), t = p.tiros[Math.max(0, s)], a = g.asa(t, p), x = estado ?? g.meta(t, p), de = a.en(a.ini, t, p), a2 = a.en(x, t, p), H = typeof g.alto === 'function' ? g.alto(p) : g.alto; pt(svg, 'pointerdown', de[0], de[1], H); pt(svg, 'pointermove', a2[0], a2[1], H); pt(svg, 'pointerup', a2[0], a2[1], H); return `${name}: ${x}`; }
    const H = g.alto(p), sol = estado || (g.ensayo ? g.solve(p).v : g.solve(p)); let cur = g.ensayo ? { ...GAMES[name].ini(p).v, ...(window.__tactoV || {}) } : g.ini(p);
    xpManijas({ alto: H, manijas: g.manijas(p) }).forEach(m => {
      const a = m.en(cur, p), fin = { ...cur }; m.ks.forEach(k => { fin[k] = sol[k]; });
      const b = m.en(fin, p);
      pt(svg, 'pointerdown', a[0], a[1], H); pt(svg, 'pointermove', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, H); pt(svg, 'pointermove', b[0], b[1], H); pt(svg, 'pointerup', b[0], b[1], H); cur = fin;
    });
    if (g.ensayo) { window.__tactoV = cur; const [lx, ly] = g.lanza(p); pt(svg, 'pointerdown', lx, ly, H); pt(svg, 'pointerup', lx, ly, H); }
    return name;
  }
  const w = ms => new Promise(r => setTimeout(r, ms));
  const hasta = async (f, ms = 15000) => { for (let t = 0; t < ms; t += 60) { if (f()) return true; await w(60); } return false; };
  // `__tacto.probar(lección, ejercicios?)`: con `ejercicios` (los de una evaluación o un reto) juega esos, con sus propios datos.
  async function probar(leccion, lista) {
    const c = curso(), l = c.units.flatMap(u => u.lessons).find(q => q.id === leccion), out = [];
    for (const e of (lista || [...l.ex, ...(l.gym || [])]).filter(q => GAMES[q.game]?.tacto || GAMES[q.game]?.suelta || GAMES[q.game]?.ensayo)) {
      window.__tactoV = null; window.__tactoE = e;
      startLesson(c, { ...l, clip: { scenes: l.clip.scenes }, ex: [e], more: [] });
      await hasta(() => document.querySelector('.clip-skip')); document.querySelector('.clip-skip')?.click();
      if (!await hasta(() => document.querySelector('.lesson .xt-svg'))) { out.push([e.game, 'no se montó']); continue; }
      const g = GAMES[e.game];
      if (g.suelta) for (let k = 0; k < e.params.tiros.length; k++) { resuelve(); await hasta(() => /Siguiente|todos|Comprueba|Otra vez/.test(document.querySelector('.lesson .xp-nota')?.textContent || ''), 15000); await w(300); }
      else resuelve();
      const btn = () => [...document.querySelectorAll('.lesson button')].find(b => /Comprobar/.test(b.textContent));
      if (!await hasta(() => btn() && !btn().disabled, 9000)) { out.push([e.game, `no deja comprobar: ${document.querySelector('.lesson .xp-nota')?.textContent || ''}`]); continue; }
      btn().click();
      await hasta(() => document.querySelector('.feedback.show'), 5000);
      const fb = document.querySelector('.feedback.show');
      out.push([e.game, fb && /bien|Correcto|Excelente|Muy|Perfecto|Así se hace|Genial|Eso es/i.test(fb.textContent) && !/Incorrecto/.test(fb.textContent) ? 'ok' : `falló: ${(fb?.textContent || 'sin aviso').slice(0, 80)}`]);
    }
    return out;
  }
  return { galeria, resuelve, todos, probar, cierra: () => document.getElementById('__tacto')?.remove() };
})();
