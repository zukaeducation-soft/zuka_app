// Robot de la célula viva (spec 2026-12-30-celula-viva). En la página, con tests/robot-inmersa.js ya cargado:
//   eval(await (await fetch('tests/robot-celula.js')).text())
//   await __cel.ve(2, { m: 3, ancho: 375 })      → monta el paso 2 de la lección en su momento 3
//   await __cel.todos({ ancho: 320 })            → recorre las prácticas: falla una vez, acierta y dice qué está mal
window.__cel = (() => {
  const ID = 'icf-cn-organelos-1', P = () => EXPLORA[ID].pasos, espera = ms => new Promise(r => setTimeout(r, ms));
  // Lo que se pisa, se sale o no se alcanza a tocar.
  function mira(d) {
    const mal = [], v = d.querySelector('.cel-ver')?.getBoundingClientRect(); if (d.scrollWidth > d.clientWidth + 1) mal.push(`se sale a lo ancho: ${d.scrollWidth}`);
    if (!v) return mal;
    const q = [...d.querySelectorAll('.cel-3d .tres-etq, .cel-2d .cel-chapa')].filter(e => { const r = e.getBoundingClientRect(); return r.width && getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > 0.1; }).map(e => [e.textContent, e.getBoundingClientRect()]);
    q.forEach(([t, r], i) => { if (r.left < v.left - 2 || r.right > v.right + 2 || r.top < v.top - 2 || r.bottom > v.bottom + 2) mal.push(`«${t}» se sale`); for (const [u, s] of q.slice(i + 1)) if (Math.min(r.right, s.right) - Math.max(r.left, s.left) > 3 && Math.min(r.bottom, s.bottom) - Math.max(r.top, s.top) > 3) mal.push(`«${t}» pisa «${u}»`); });
    d.querySelectorAll('.cel button, .cel input').forEach(b => { const r = b.getBoundingClientRect(); if (r.width && !b.closest('.cel-vista') && !b.closest('.cel-3d') && b.type !== 'range' && r.height < 44) mal.push(`toque de ${Math.round(r.height)} px: ${b.textContent}`); });
    return mal;
  }
  async function ve(i, o = {}) {
    const p = P()[i], q = p.tipo === 'muestra' ? { ...p, tipo: '_mira' } : p; let fin = null;
    XP._mira = { ini: () => ({ v: { ...p.en?.v } }), ok: () => false, lee: () => '', dice: () => '' }; XPD._mira = (st, x, s) => { st.innerHTML = '<div class="xp-watch" inert></div>'; fin = XPD[p.escena](st.firstChild, { ...p.en, momentos: p.momentos }, XP[p.escena].ini(p.en), {}); return fin; };
    if (o.vista) CEL.vista = o.vista;
    const m = __inm.monta(q, o); m.stage.className = `xp-stage t-${p.tipo}`; await espera(o.carga ?? 700);
    if (p.tipo === 'muestra') { const k = o.m ?? p.momentos.length; fin.salta(p.momentos.slice(0, k)); m.d.querySelector('.xp-nota').innerHTML = tex(k ? p.momentos[k - 1].dice : ''); }
    await espera(o.ms ?? 2600); return { ...m, mal: mira(m.d) };
  }
  async function todos(o = {}) {
    const r = [];
    for (const [i, p] of P().entries()) {
      if (p.tipo === 'muestra' && p.escena === 'celula') for (let k = 0; k <= p.momentos.length; k++) { const m = await ve(i, { ...o, m: k, ms: 1900 }); m.mal.forEach(x => r.push(`${i}.${k}: ${x}`)); }
      if (p.tipo !== 'celula') continue;
      const m = await ve(i, { ...o, ms: 900 }), c = m.stage.querySelector('.cel') && m.stage._celula, okB = m.stage.querySelector('.cel-ok'); m.mal.forEach(x => r.push(`${i} al abrir: ${x}`));
      if (!okB.disabled) r.push(`${i}: se puede comprobar sin haber hecho nada`);
      if (p.misiones) for (const M of p.misiones) { const malas = [p.v.bac ? 'cit' : 'gol', p.v.bac ? 'mem' : 'mem'].filter(k => ![].concat(M.es).includes(k)); c.toca(malas[0]); await espera(200); okB.click(); if (!m.stage.querySelector('.cel-aviso.falla')) r.push(`${i}: ${M.pide} sin aviso`); c.toca([].concat(M.es)[0]); await espera(200); if (m.ok()) r.push(`${i}: se calificó sola`); okB.click(); await espera(300); }
      else { stageToca(m.stage, p); okB.click(); await espera(150); if (!m.stage.querySelector('.cel-aviso.falla')) r.push(`${i}: sin aviso al fallar`); okB.click(); await espera(100); if (m.stage.querySelector('.cel-era').hidden) r.push(`${i}: sin «Ver cómo era»`); m.mal = mira(m.d); m.mal.forEach(x => r.push(`${i} al fallar: ${x}`)); m.stage.querySelector('.cel-era').click(); await espera(2800); }
      if (!m.ok()) r.push(`${i}: no se logra`); mira(m.d).forEach(x => r.push(`${i} resuelto: ${x}`));
    }
    return r;
  }
  function stageToca(st, p) { const b = [...st.querySelectorAll('.xs-op')].find((_, k) => k !== p.q?.bien); if (b) return b.click(); st._celula.toca(p.arma ? 'clo' : 'oxi'); }
  // La lección de verdad, en el paso i (y en el momento m de una explicación), con los ejercicios quitados.
  async function abre(i, m, ms = 2600) {
    document.querySelectorAll('.lesson *').forEach(e => e._celula?.tres?.destruye()); __inm.cierra(); document.querySelectorAll('.lesson').forEach(e => e.remove()); document.querySelector('#landing')?.remove(); S.tourDone = true; S.sfx = false;
    const c = COURSES.find(q => q.id === 'preicfes'), l = c.units.flatMap(u => u.lessons).find(q => q.id === ID); await new Promise(r => CARGA.abre('preicfes', {}, r));
    EXPLORA[ID].practica = {}; window.__pausa ||= XP.muestra.pausa; let k = 0; XP.muestra.pausa = () => (m == null || ++k >= m ? 1e8 : 60);
    XP_MEM[ID] = { memo: {}, estados: [], hechos: P().map((_, j) => j < i), i }; startLesson(c, { ...l, more: [], ex: [l.ex.at(-1)] });
    for (let j = 0; j < 80 && !document.querySelector('.lesson .xp-text')?.textContent; j++) await espera(50);
    await espera(ms); const d = document.querySelector('.lesson'), e = d.querySelector('.xp-step'), r = mira(d); if (e.scrollHeight - e.clientHeight > 6) r.push(`no cabe: sobran ${e.scrollHeight - e.clientHeight}`); if (window.__foto) { d.style.transform = 'scale(.8)'; d.style.transformOrigin = '0 0'; }   // el panel oculto captura al 125 %
    return r;
  }
  return { ve, todos, mira, abre };
})();
