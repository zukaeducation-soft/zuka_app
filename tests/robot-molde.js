// Robot de las lecciones con el molde único (spec 2026-12-26-molde-unico). En la página, con el curso cargado:
//   eval(await (await fetch('tests/robot-detalle.js', { cache: 'reload' })).text());
//   eval(await (await fetch('tests/robot-molde.js', { cache: 'reload' })).text()); __molde.revisa()
// Monta cada paso (al empezar y resuelto; en las explicaciones, cada momento) y cada juego (al empezar, resuelto y al comprobar)
// y avisa de textos que se pisan o se salen y de manijas que tapan un texto. __molde.galeria('alg-14', 0, 6) los deja a la vista.
window.__molde = (() => {
  const api = { memo: {}, ideas: () => [], decir: () => false, nota: () => {}, set: () => {} };
  const lec = id => COURSES.flatMap(c => c.units.flatMap(u => u.lessons)).find(l => l.id === id);
  const ids = pref => Object.keys(EXPLORA).filter(id => EXPLORA[id].molde && id.startsWith(pref || ''));
  const marco = (host, id, w, rot) => { host.innerHTML = `<div class="lesson xp-lesson explora lx" data-leccion="${id}" style="position:static;display:block;height:auto;min-height:0;max-height:none;overflow:visible;width:${w}px;--c:var(--brand)"><div style="font-size:11px">${rot}</div><div class="xp-stage" style="width:${w}px"></div></div>`; return host.querySelector('.xp-stage'); };
  const paso = (host, id, i, k, w) => {
    const p = EXPLORA[id].pasos[i], st = marco(host, id, w, `${id} #${i} ${p.tipo} ${k}`); st.classList.add('t-' + p.tipo);
    if (p.tipo === 'muestra') { const en = { ...p.en, momentos: p.momentos }; XPD[p.escena](st, en, XP[p.escena].ini(en), api).salta(p.momentos.slice(0, k)); } else XPD[p.tipo](st, p, k ? XP[p.tipo].sol(p) : { ...XP[p.tipo].ini(p), pred: p.predice ? 0 : null }, api);
    return st;
  };
  const juego = (host, id, e, cual, w) => {
    const g = GAMES[e.game], p = e.params, st = marco(host, id, w, `${id} ${e.game} ${cual}`), H = g.suelta ? g.alto : g.alto(p);
    let s, asas;
    if (g.suelta) { const [t, f] = [p.tiros[cual % 3], cual > 2 ? 1 : 0], x = f ? g.meta(t, p) : g.asa(t, p).ini, a = g.asa(t, p); s = g.dib(t, x, XPK, p, f); asas = f ? '' : (a.cara || XG.asa.punto)(...a.en(x, t, p), x, t); } else {
      const V = q => (g.ensayo ? q.v : q), v = V(cual ? g.solve(p) : g.ini(p)), f = cual === 2 ? 1 : 0;
      s = g.dib(v, XPK, p, f, { rastros: [], reloj: 0 });
      asas = f ? '' : xpManijas({ alto: H, manijas: g.manijas(p) }).map(m => (m.cara || XG.asa.punto)(...m.en(v, p), v, p)).join('') + (g.ensayo ? `<g class="xt-lanza"><circle cx="${g.lanza(p)[0]}" cy="${g.lanza(p)[1]}" r="17"/></g>` : '');
    }
    st.innerHTML = `<div class="xg"><div class="xg-lona xg-tacto"><svg class="xp-svg xd xt-svg" viewBox="0 0 340 ${H}">${s}${asas}</svg></div></div>`;
    return st;
  };
  function tapa(st) {
    const svg = st.querySelector('svg'), mal = []; if (!svg) return mal;
    const textos = [...svg.querySelectorAll('text')].filter(t => t.textContent.trim() && !t.closest('.xp-tok'));
    for (const a of svg.querySelectorAll('.xp-tok circle, .xt-lanza circle')) { const c = a.getBoundingClientRect(); for (const t of textos) { const r = t.getBoundingClientRect(), w = Math.min(c.right, r.right) - Math.max(c.left, r.left), h = Math.min(c.bottom, r.bottom) - Math.max(c.top, r.top); if (w > 4 && h > 5) mal.push(`manija sobre «${t.textContent.trim().slice(0, 30)}»`); } }
    return mal;
  }
  const cuadros = id => [
    ...EXPLORA[id].pasos.flatMap((p, i) => (p.tipo === 'cierre' ? [] : (p.tipo === 'muestra' ? [...p.momentos.keys()].map(k => k + 1) : [0, 1]).map(k => (h, w) => paso(h, id, i, k, w)))),
    ...lec(id).ex.filter(e => { const g = GAMES[e.game]; return g.tacto || g.ensayo || g.suelta; }).flatMap(e => (GAMES[e.game].suelta ? [0, 1, 2, 3, 4, 5] : [0, 1, 2]).map(k => (h, w) => juego(h, id, e, k, w)))];
  const sinViva = f => { const v = typeof VIVA !== 'undefined' && VIVA.pinta; if (v) VIVA.pinta = () => false; try { return f(); } finally { if (v) VIVA.pinta = v; } };
  const capa = extra => { document.getElementById('moldebot')?.remove(); const h = document.createElement('div'); h.id = 'moldebot'; h.style.cssText = 'position:fixed;inset:0;z-index:99999;background:var(--bg);color:var(--ink);overflow:auto;' + (extra || ''); document.body.appendChild(h); return h; };
  return {
    revisa: (pref, w = 340) => sinViva(() => {
      const host = capa(), mal = []; let n = 0;
      for (const id of ids(pref)) for (const f of cuadros(id)) { n++; let st; try { st = f(host, w); } catch (e) { mal.push(`${id}: ${e.message}`); continue; } const r = host.firstChild.firstChild.textContent; [...__det.mide(st), ...tapa(st)].forEach(m => mal.push(`${r}: ${m}`)); }
      host.remove(); return { cuadros: n, mal };
    }),
    galeria: (id, desde = 0, cuantos = 8, w = 300) => sinViva(() => {
      const host = capa(`display:grid;grid-template-columns:repeat(auto-fill,minmax(${w}px,1fr));gap:6px;padding:6px;align-content:start`), l = cuadros(id);
      l.slice(desde, desde + cuantos).forEach(f => { const d = document.createElement('div'); host.appendChild(d); f(d, w); });
      return l.length;
    }),
    cierra() { document.getElementById('moldebot')?.remove(); },
  };
})();
// Recorre una lección entera como un estudiante: arrastra en la explicación y en los juegos, falla una vez a propósito en cada
// juego que deja reintentar y luego lo resuelve. await __moldeJuega('alg-14') devuelve lo raro que encuentre (vacío = bien).
window.__moldeJuega = async (id, hasta = 99) => {
  const w = ms => new Promise(r => setTimeout(r, ms)), log = [], c = COURSES.find(q => q.units.some(u => u.lessons.some(l => l.id === id))), l = c.units.flatMap(u => u.lessons).find(q => q.id === id);
  const T = window.xpTween, P = XP.muestra.pausa; window.xpTween = (a, b, ms, on, done) => { on(b); done(); return () => {}; }; XP.muestra.pausa = () => 40; XS.voz = () => null;
  const vis = e => { if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.left > -20 && r.left < innerWidth - 20; }, $ = q => [...document.querySelectorAll('.lesson ' + q)].find(vis);   // en la cinta de la lección conviven dos pantallas: vale la que está a la vista
  const espera = async (f, ms = 9000) => { for (let t = 0; t < ms; t += 60) { const r = f(); if (r) return r; await w(60); } return null; };
  const pt = (svg, [x, y]) => { const r = svg.getBoundingClientRect(), b = svg.viewBox.baseVal; return [r.left + x * r.width / b.width, r.top + y * r.height / b.height]; };
  const arrastra = async (svg, pts) => { svg.setPointerCapture = () => {}; const ev = (t, p) => { const [x, y] = pt(svg, p); svg.dispatchEvent(new PointerEvent(t, { clientX: x, clientY: y, pointerId: 1, bubbles: true })); }; ev('pointerdown', pts[0]); pts.forEach(p => ev('pointermove', p)); ev('pointerup', pts.at(-1)); await w(60); };
  const mueve = async (svg, ms, de, a, en) => { let v = { ...de }; for (const m of ms) { const pasos = [...Array(9).keys()].map(n => { const q = { ...v }; m.ks.forEach(k => { q[k] = v[k] + (a[k] - v[k]) * n / 8; }); return m.en(q, en); }); await arrastra(svg, pasos); m.ks.forEach(k => { v[k] = a[k]; }); } };
  delete XP_MEM[id]; startLesson(c, l); await espera(() => XP_MEM[id] && document.querySelector('.xp-text')?.textContent); await w(300);
  const vistos = []; let quedan = [...l.ex.map(e => e.game)];
  for (let g = 0; g < 60 && vistos.length < hasta; g++) {
    if (await espera(() => vis(document.querySelector('.done-screen')) || $('.xp-text') || $('.ex-area > *')) === null) { log.push('no aparece nada'); break; }
    if (vis(document.querySelector('.done-screen'))) { vistos.push('fin'); break; }
    if ($('.xp-text') && vis($('.xp-text'))) {
      const i = XP_MEM[id].i, p = EXPLORA[id].pasos[i], next = $('.xp-next');
      if (p.tipo === 'simula') { if (p.predice) { document.querySelectorAll('.xs-op')[(p.predice.bien + 1) % 3].click(); await w(60); } await mueve($('.xd'), xpManijas(p), p.v, { ...p.v, ...p.sol }); }
      if (!await espera(() => !next.disabled)) { log.push(`paso ${i} no se cumple`); break; }
      const b = $('.lesson-body') || document.querySelector('.xp-step'); if (document.querySelector('.xp-step').scrollHeight > document.querySelector('.xp-step').clientHeight + 6) log.push(`paso ${i}: no cabe en la pantalla (${document.querySelector('.xp-step').scrollHeight - document.querySelector('.xp-step').clientHeight} px)`);
      vistos.push(`${i}:${p.tipo}`); next.click(); await w(700); continue;
    }
    const q = $('.ex-q')?.textContent, e = l.ex.find(x => quedan.includes(x.game) && (() => { const d = document.createElement('div'); d.innerHTML = tex(x.q); return d.textContent === q; })());
    if (!e) { log.push('ejercicio sin reconocer: ' + q); break; }
    const J = GAMES[e.game], p = e.params, btn = $('.lesson-foot .btn'), fb = () => document.querySelector('.feedback.show');
    document.querySelector('.guide-next')?.click(); await w(150);
    const cuerpo = document.querySelector('.lesson-body'); if (cuerpo && cuerpo.scrollHeight > cuerpo.clientHeight + 6) log.push(`${e.game}: no cabe (${cuerpo.scrollHeight - cuerpo.clientHeight} px)`);
    const svg = () => $('.xg-lona svg');
    if (J.tacto) {
      const ms = xpManijas({ alto: J.alto(p), manijas: J.manijas(p) }), ini = J.ini(p), sol = J.solve(p), mal = { ...sol }; const m = ms[0], k = m.ks[0]; mal[k] = sol[k] + m.ps[0] <= m.mx[0] ? sol[k] + m.ps[0] : sol[k] - m.ps[0];
      await mueve(svg(), ms, ini, mal, p); btn.click();
      const f = await espera(() => fb()); await w(150); if (!f?.classList.contains('casi')) log.push(`${e.game}: el primer fallo no deja reintentar`); else { vistos.push('«' + $('.fb-exp')?.textContent + '»'); document.querySelector('[data-otra]').click(); await w(200); await mueve(svg(), ms, mal, sol, p); btn.click(); }
    } else if (J.ensayo) {
      const ms = xpManijas({ alto: J.alto(p), manijas: J.manijas(p) }); await mueve(svg(), ms, J.ini(p).v, J.solve(p).v, p); await arrastra(svg(), [J.lanza(p)]); await espera(() => !btn.disabled); btn.click();
    } else if (J.suelta) {
      for (const t of p.tiros) { const a = J.asa(t, p), x = J.meta(t, p); await arrastra(svg(), [0, 0.25, 0.5, 0.75, 1].map(n => a.en(a.ini + (x - a.ini) * n, t, p))); await w(4400); }
      await espera(() => !btn.disabled); btn.click();
    } else { vistos.push(e.game); quedan.splice(quedan.indexOf(e.game), 1); if (!quedan.length) break; $('[data-jump="1"]').click(); await w(900); continue; }   // zona de examen: se salta (tiene sus propias pruebas)
    const f = await espera(() => { const x = fb(); return x && !x.classList.contains('casi') && x; });
    if (!f || !f.classList.contains('ok')) { log.push(`${e.game}: no se resuelve (${f ? f.textContent.slice(0, 80) : 'sin respuesta'})`); break; }
    quedan.splice(quedan.indexOf(e.game), 1); vistos.push(e.game); await w(200); f.querySelector('.btn').click(); await w(500);
  }
  window.xpTween = T; XP.muestra.pausa = P;
  return { log, vistos };
};
