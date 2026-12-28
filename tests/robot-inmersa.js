// Robot de los laboratorios y las maquetas de la explicación (spec 2026-12-27-icfes-inmersivo). En la página:
//   eval(await (await fetch('tests/robot-inmersa.js')).text())
//   await __inm.ve('icf-cn-gases-1', 0, { hecho: true, ancho: 375 })  → monta el laboratorio 0 de esa lección, solo
//   await __inm.todos({ ancho: 375 })                                → recorre todos: abre, resuelve y dice qué falla
//   await __inm.maquetas('icf-cn-')                                  → abre las maquetas como pasos y comprueba que se logran
window.__inm = (() => {
  let limpia = null;
  // Con el panel del navegador oculto no hay cuadros: el robot trae su propio reloj (unos 60 por segundo, en tiempo real).
  const ch = new MessageChannel(); let cola = [], id = 0, antes = 0;
  ch.port1.onmessage = () => { const t = performance.now(); if (t - antes >= 15) { antes = t; const q = cola; cola = []; for (const x of q) try { x.cb(t); } catch (e) { console.error(e); } } if (cola.length) ch.port2.postMessage(0); };
  window.requestAnimationFrame = cb => { cola.push({ cb, id: ++id }); if (cola.length === 1) ch.port2.postMessage(0); return id; };
  const espera = ms => new Promise(r => { const t0 = performance.now(), f = t => (t - t0 >= ms ? r() : window.requestAnimationFrame(f)); window.requestAnimationFrame(f); });   // los temporizadores también se frenan
  window.setInterval = (f, ms) => { let vivo = true, t0 = performance.now(); const g = t => { if (!vivo) return; if (t - t0 >= ms) { t0 = t; f(); } window.requestAnimationFrame(g); }; window.requestAnimationFrame(g); return { fin: () => { vivo = false; } }; };
  const limpiaI = window.clearInterval.bind(window); window.clearInterval = x => (x?.fin ? x.fin() : limpiaI(x));
  window.cancelAnimationFrame = n => { cola = cola.filter(x => x.id !== n); };
  function caja(ancho = 375, alto = 760) {
    limpia?.(); limpia = null; document.querySelector('#inmr')?.remove();
    document.querySelector('#landing')?.remove();
    const d = document.createElement('div'); d.id = 'inmr'; d.className = 'lesson';
    d.style.cssText = `position:fixed;left:0;top:0;width:${ancho}px;height:${alto}px;z-index:99999;overflow:auto;background:var(--bg);--c:var(--brand);--c-ink:var(--brand)`;
    d.innerHTML = '<div class="explora" style="height:auto"><div class="xp-step" style="overflow:visible"><p class="xp-text"></p><div class="xp-stage"></div><div class="xp-read"></div><p class="xp-nota"></p></div></div>';
    document.body.appendChild(d); return d;
  }
  function monta(p, o = {}) {
    const d = caja(o.ancho, o.alto), t = XP[p.tipo], stage = d.querySelector('.xp-stage'); let s = t.ini(p);
    d.querySelector('.xp-text').innerHTML = tex(p.texto); stage.className = `xp-stage t-${p.tipo}`;
    const lee = () => { d.querySelector('.xp-read').innerHTML = tex(t.lee(s, p)); d.querySelector('.xp-nota').innerHTML = tex(t.dice(s, p) || ''); };
    limpia = XPD[p.tipo](stage, p, s, { memo: {}, ideas: () => [], decir: () => false, nota() {}, set(n) { s = n; lee(); } }); lee();
    return { d, stage, ok: () => t.ok(s, p) };
  }
  const labs = () => Object.entries(INM.lecciones).flatMap(([id, l]) => l.map((p, i) => [id, i, p]));
  async function ve(id, i, o = {}) {
    const m = monta(INM.lecciones[id][i], o); await espera(o.ms || 1500);
    if (o.hecho) { m.stage._inmersa.resuelve(); await espera(o.tras ?? 1500); }
    return { id, i, ok: m.ok(), en3d: !!m.stage._inmersa.T, ancho: m.d.scrollWidth > m.d.clientWidth + 1 ? `se sale: ${m.d.scrollWidth}` : 'cabe' };
  }
  async function todos(o) { const r = []; for (const [id, i] of labs()) { let q; try { q = await ve(id, i, { hecho: true, ms: 900, tras: 400, ...o }); } catch (e) { q = { id, i, error: String(e) }; } if (!q.ok || !q.en3d || q.ancho !== 'cabe') r.push(q); } return r; }
  async function maquetas(prefijo, o = {}) {
    const mal = [];
    for (const id of Object.keys(EXPLORA).filter(x => x.startsWith(prefijo))) for (const [k, a] of Object.entries(TRES.escena(id)?.actos?.[id] || {})) {
      const m = monta(xpMaquetaPaso(id, +k, a, 0), o); let q = null;
      for (let j = 0; j < 40 && !q?.maq; j++) { await espera(50); q = m.stage._maqueta?.(); }
      if (!q?.maq) { mal.push([id, k, 'no abrió']); continue; }
      window.__va = `${id} ${k}`; await espera(o.ms || 260); if (m.ok()) mal.push([id, k, 'ya estaba lograda']);
      try { q.resuelve(); } catch (e) { mal.push([id, k, String(e)]); } await espera(330); if (!m.ok()) mal.push([id, k, 'no se logra']);
    }
    return mal;
  }
  // Hoja de contacto: la escena de varios laboratorios ya resueltos (o recién abiertos, con hecho: false).
  async function hoja(lista = labs().map((_, i) => i), o = {}) {
    const fs = [];
    for (const n of lista) { const [id, i] = labs()[n]; const m = monta(INM.lecciones[id][i], { ancho: 1100, alto: 700 }); await espera(700); if (o.hecho !== false) m.stage._inmersa.resuelve(); await espera(o.tras ?? 2200); fs.push([`${n} ${id} ${INM.lecciones[id][i].mundo}`, m.stage._inmersa.T.foto(0.8)]); }
    const d = caja(1270, 810); d.innerHTML = `<div style="display:grid;grid-template-columns:repeat(${o.col || 4},1fr);gap:6px;padding:6px">${fs.map(([n, s]) => `<figure style="margin:0"><img src="${s}" style="width:100%"><figcaption style="font:11px sans-serif">${n}</figcaption></figure>`).join('')}</div>`;
  }
  return { hoja, ve, todos, maquetas, monta, labs, cierra: () => { limpia?.(); limpia = null; document.querySelector('#inmr')?.remove(); } };
})();
'robot listo';
