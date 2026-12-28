// Uso en la página: fetch('tests/robot-simula.js').then(r => r.text()).then(eval); __sim.todo(); luego mirar __sim.out y __sim.fin
// Robot de los pasos añadidos con xpSuma (simulaciones, mapas de argumento, conversaciones, avisos y líneas de tiempo): salta a
// cada uno, lo resuelve como un dedo y anota si deja seguir, si el paso desborda la pantalla y si algo se sale por los lados.
// Las lecciones detalladas van por tramos: para saltar a un paso se les quita `practica` un momento. Corre en segundo plano
// (con el panel oculto los temporizadores van lentos): no esperar su promesa, mirar `__sim.fin`.
window.__sim = (() => {
  const w = ms => new Promise(r => setTimeout(r, ms));
  const R = { out: [], fin: false };
  const nuevo = p => ['simula', 'mapa', 'charla', 'letrero'].includes(p.tipo) || p.linea;
  R.ir = async (id, i) => {
    const c = COURSES.find(x => x.units.some(u => u.lessons.some(l => l.id === id))), l = c.units.flatMap(u => u.lessons).find(x => x.id === id), L = EXPLORA[id];
    document.getElementById('landing')?.style && (document.getElementById('landing').style.display = 'none');
    delete XP_MEM[id]; XS.voz = () => null;
    const pr = L.practica; L.practica = {};   // sin capítulos con ejercicios: la explicación va en un solo tramo
    startLesson(c, { ...l, clip: { ...l.clip, xp: undefined }, ex: [l.ex[0]], more: [] }); await w(1200);
    L.practica = pr;
    const nx = () => document.querySelector('.xp-next');
    XP_MEM[id].hechos = L.pasos.map(() => true);
    for (let g = 0; XP_MEM[id].i < i && g < 140; g++) { nx().disabled = false; nx().click(); await w(40); }
    XP_MEM[id].hechos[i] = false; XP_MEM[id].estados[i] = undefined; await w(350);
    return XP_MEM[id].i === i;
  };
  R.resuelve = async (id, i) => {
    const p = EXPLORA[id].pasos[i];
    if (p.tipo === 'charla' || p.tipo === 'letrero') {
      const sol = XP[p.tipo].sol(p).d;
      for (let k = 0; k < sol.length; k++) if (sol[k] >= 0) { document.querySelector(`.xc-band .xc-f[data-k="${k}"]`).click(); await w(30); document.querySelector(`[data-t="${sol[k]}"]`).click(); await w(40); }
    } else if (p.tipo === 'mapa') {
      const sol = XP.mapa.sol(p).n;
      for (let j = 0; j < sol.length; j++) { document.querySelector(`.xm-o[data-o="${sol[j]}"]`).click(); await w(30); document.querySelector(`.xm-nodo[data-n="${j}"]`).click(); await w(40); }
    } else if (p.tipo === 'simula') {
      if (p.predice) { document.querySelectorAll('.xs-op')[(p.predice.bien + 1) % 3].click(); await w(60); }   // a propósito, la equivocada
      for (const m of xpManijas(p)) {
        const v = XP_MEM[id].estados[i]?.v || p.v, s1 = { ...p.v, ...p.sol }, svg = document.querySelector('.xs-esc svg');
        svg.setPointerCapture = () => {};
        const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
        const ev = (t, [x, y]) => svg.dispatchEvent(new PointerEvent(t, { clientX: r.left + x * r.width / vb.width, clientY: r.top + y * r.height / vb.height, pointerId: 1, bubbles: true }));
        const pts = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => { const q = { ...v }; m.ks.forEach(k => { q[k] = v[k] + (s1[k] - v[k]) * n / 8; }); return m.en(q); });
        ev('pointerdown', pts[0]); pts.forEach(q => ev('pointermove', q)); ev('pointerup', pts.at(-1)); await w(80);
      }
    } else if (p.tipo === 'fichas') {
      const meta = XP.fichas.sol(p).q;
      for (let j = 0; j < meta.length; j++) for (const f of meta[j]) {
        const g = [...document.querySelectorAll('.xfi-ch[data-casa]')].find(x => x.textContent === f), svg = document.querySelector('.xfi');
        const r = g.getBoundingClientRect(), a = [r.left + r.width / 2, r.top + r.height / 2], sr = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
        const b = [sr.left + p.slots[j].x * sr.width / vb.width, sr.top + p.slots[j].y * sr.height / vb.height];
        g.setPointerCapture = () => {}; svg.setPointerCapture = () => {};
        g.dispatchEvent(new PointerEvent('pointerdown', { clientX: a[0], clientY: a[1], pointerId: 1, bubbles: true }));
        for (const t of [0.5, 1]) svg.dispatchEvent(new PointerEvent('pointermove', { clientX: a[0] + (b[0] - a[0]) * t, clientY: a[1] + (b[1] - a[1]) * t, pointerId: 1, bubbles: true }));
        svg.dispatchEvent(new PointerEvent('pointerup', { clientX: b[0], clientY: b[1], pointerId: 1, bubbles: true })); await w(60);
      }
    }
  };
  // Primer paso nuevo de una lección que cumple `f` (para mirarlo): await __sim.abre('icf-en-dialogos-1', p => p.tipo === 'charla')
  R.abre = (id, f = nuevo) => R.ir(id, EXPLORA[id].pasos.findIndex(f));
  R.todo = async (ids = Object.keys(XP_SUMA)) => {
    R.out = []; R.fin = false;
    for (const id of ids) for (let i = 0; i < EXPLORA[id].pasos.length; i++) {
      const p = EXPLORA[id].pasos[i]; if (!nuevo(p)) continue;
      try {
        if (!await R.ir(id, i)) { R.out.push(`${id}#${i} NO LLEGA`); continue; }
        await R.resuelve(id, i); await w(400);
        const st = document.querySelector('.xp-step'), stage = document.querySelector('.xp-stage');
        st.getAnimations().forEach(x => x.finish());   // el paso entra deslizándose: se mide ya quieto
        const fuera = [...stage.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > innerWidth + 1 || e.getBoundingClientRect().left < -1).length;
        R.out.push(`${id}#${i} ${p.sim || (p.linea ? 'linea' : p.tipo)}: ${document.querySelector('.xp-next').disabled ? 'NO CUMPLE' : 'ok'} · ${st.scrollHeight}/${st.clientHeight}${fuera ? ` · FUERA ${fuera}` : ''}`);
      } catch (e) { R.out.push(`${id}#${i} ERROR ${e.message}`); }
    }
    R.fin = true;
  };
  return R;
})();
