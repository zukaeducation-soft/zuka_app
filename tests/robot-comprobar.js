// Robot de «mover, responder y comprobar» (Aritmética, spec 2026-12-30-aritmetica-mover-y-comprobar). En la página, con el curso abierto:
//   eval(await (await fetch('tests/robot-comprobar.js', { cache: 'reload' })).text()); await __comp.todo()   (o { mundo: 'fracciones' }); la pantalla, la del navegador
// Recorre cada explicación como un estudiante: arrastra la escena hasta la meta (y mira que nada se califique solo), comprueba sin responder,
// responde mal, mira el aviso y que quepa, responde bien y sigue. En las explicaciones, arrastra el recorrido. Devuelve lo raro.
window.__comp = (() => {
  const w = ms => new Promise(r => setTimeout(r, ms));
  const lista = pref => COURSES.find(c => c.id === 'aritmetica').units.filter(u => !pref || u.world.includes(pref)).flatMap(u => u.lessons);
  const arrastra = (svg, pts) => {
    svg.setPointerCapture = () => {};
    const ev = (t, [x, y]) => { const r = svg.getBoundingClientRect(), b = svg.viewBox.baseVal; svg.dispatchEvent(new PointerEvent(t, { clientX: r.left + x * r.width / b.width, clientY: r.top + y * r.height / b.height, pointerId: 1, bubbles: true })); };
    ev('pointerdown', pts[0]); pts.forEach(p => ev('pointermove', p)); ev('pointerup', pts.at(-1));
  };
  async function leccion(l, o = {}) {
    const mal = [], id = l.id, def = EXPLORA[id], practica = def.practica, c = COURSES.find(q => q.id === 'aritmetica');
    document.querySelectorAll('.lesson').forEach(e => e.remove()); delete XP_MEM[id]; def.practica = {}; def.cortes = null;
    startLesson(c, { ...l, more: [], ex: [l.ex.at(-1)] });
    for (let k = 0; k < 80 && !document.querySelector('.lesson .xp-text')?.textContent; k++) await w(50);
    await w(500);
    const host = document.querySelector('.explora');
    const $ = q => host.querySelector(q), m = XP_MEM[id], di = (i, t) => mal.push(`${id} #${i} ${def.pasos[i].tipo}: ${t}`);
    const cabe = (i, que) => { const s = $('.xp-step'), d = s.scrollHeight - s.clientHeight; if (d > 6) di(i, `${que}: no cabe, sobran ${d} px`); };
    for (let i = 0; i < def.pasos.length; i++) {
      const p = def.pasos[i], next = $('.xp-next'), aviso = () => ($('.xp-idea').classList.contains('falla') ? $('.xp-idea > p').textContent : '');
      await w(o.pausa || 20);
      if (m.i !== i) { di(i, `el robot quedó en el paso ${m.i}`); break; }
      if (p.tipo === 'muestra') {
        const r = $('.xp-reco'), N = p.momentos.length, pon = v => { r.value = v; r.dispatchEvent(new Event('input')); };
        pon(1.5); if (m.hechos[i]) di(i, 'se dio por vista a la mitad'); if ($('.xp-sigue').textContent !== 'Continuar') di(i, 'no ofrece continuar');
        const ve = new Set(); for (let u = 0; u <= N; u += 0.25) { pon(u); ve.add($('.xp-watch').innerHTML); } if (ve.size < 3) di(i, 'el recorrido no mueve la escena');
        if (!m.hechos[i]) di(i, 'recorrida entera y no deja seguir'); cabe(i, 'al final');
      } else if (p.tipo !== 'cierre') {
        if (next.textContent !== 'Comprobar' || !next.disabled) di(i, `empieza con «${next.textContent}» ${next.disabled ? '' : 'activo'}`);
        cabe(i, 'al empezar');
        if (p.tipo === 'simula') {
          let v = { ...p.v }; const a = { ...p.v, ...p.sol };
          for (const q of xpManijas(p)) { arrastra($('.xd'), [...Array(13).keys()].map(n => { const z = { ...v }; q.ks.forEach(k => { z[k] = v[k] + (a[k] - v[k]) * n / 12; }); return q.en(z); })); q.ks.forEach(k => { v[k] = a[k]; }); }
          const s = m.estados[i]; if (!s || !p.cumple(s.v)) { di(i, `arrastrando no se llega a la meta: ${JSON.stringify(s?.v)}`); m.estados[i] = { v: a, pred: null }; }
          if (m.hechos[i] || next.textContent !== 'Comprobar') di(i, 'se calificó solo al mover');
          next.click(); if (!/elige/i.test(aviso())) di(i, `sin responder dice «${aviso()}»`);
          const ops = host.querySelectorAll('.xs-op'), bien = p.predice.bien;
          for (const k of [(bien + 1) % 3, (bien + 2) % 3]) { ops[k].click(); if (m.hechos[i]) di(i, 'se calificó solo al elegir'); next.click(); const d = document.createElement('div'); d.innerHTML = tex(p.no?.[k] || '…'); if (aviso() !== d.textContent) di(i, `con la opción ${k} dice «${aviso()}»`); cabe(i, `aviso ${k}`); }
          if ($('.xp-ver').hidden) di(i, 'tras varios fallos no ofrece ver cómo era');
          ops[bien].click(); next.click(); if (!m.hechos[i]) di(i, 'bien respondida y no se cumple');
        } else {
          // Los demás tipos: se llega con el estado resuelto y «Ver cómo era» también se prueba.
          const pica = host.querySelector('.xp-stage :is(.xp-chip:not([disabled]), .xc-chip, .xfi-ch[tabindex], .xp-op, .xp-f)') || host.querySelector('.xp-stage .xp-svg');
          if (p.tipo === 'fichas') pica.dispatchEvent(Object.assign(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))); else if (p.tipo === 'saltos') arrastra(pica, [[170, 60], [200, 60]]); else if (p.tipo === 'conjunto') { pica.focus(); pica.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); pica.click(); } else pica.click();
          await w(30); if (next.disabled) di(i, 'moverla no activa «Comprobar»'); if (m.hechos[i]) di(i, 'se calificó solo');
          for (let k = 0; k < 5 && $('.xp-ver').hidden && !m.hechos[i]; k++) { next.disabled = false; next.click(); await w(p.tipo === 'casillas' ? 950 : 20); if (p.tipo === 'capas') host.querySelectorAll('.xp-op')[0]?.click(); }
          if (!m.hechos[i]) { if (!aviso()) di(i, 'falla sin aviso'); cabe(i, 'aviso'); $('.xp-ver').click(); if (!m.hechos[i]) di(i, '«Ver cómo era» no resuelve'); }
        }
        cabe(i, 'resuelto');
        if (next.textContent === 'Comprobar') di(i, 'resuelto y sigue pidiendo comprobar');
      }
      if (i < def.pasos.length - 1) next.click();
    }
    document.querySelectorAll('.lesson').forEach(e => e.remove()); def.practica = practica; def.cortes = null; delete XP_MEM[id];
    return mal;
  }
  return {
    leccion,
    async todo(o = {}) {   // o.ids: solo esas lecciones
      const sfx = S.sfx, mal = []; S.sfx = false;
      let n = 0; try { for (const l of lista(o.mundo).filter(l => !o.ids || o.ids.includes(l.id))) { mal.push(...await leccion(l, o)); n++; } } finally { S.sfx = sfx; }
      return { lecciones: n, mal };
    },
  };
})();
