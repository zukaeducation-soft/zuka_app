// Robot de las explicaciones vivas (spec 2026-11-30-explicaciones-vivas). Se carga en la página (con ?app) con
//   await new Promise(r => CARGA.abre('preicfes', {}, r)); eval(await (await fetch('tests/robot-vivas.js', { cache: 'reload' })).text());
//   __vivas.revisa('icf-cn-movimiento')            textos encimados o fuera del lienzo, en cada momento de cada dibujo
//   __vivas.galeria('icf-cn-movimiento', 0, 6)     muestra 6 pasos desde el 0, en su último momento (o __vivas.galeria(p, d, n, k) en el momento k)
//   __vivas.cierra()
window.__vivas = (() => {
  const pasos = pref => Object.keys(EXPLORA).filter(id => id.startsWith(pref)).sort().flatMap(id => EXPLORA[id].pasos
    .map((p, i) => ({ id, i, p })).filter(x => x.p.tipo === 'muestra' && x.p.escena === 'dibujo'));
  const estados = p => { let v = { ...(p.en.v || {}) }; return [v, ...p.momentos.map(m => (v = { ...v, ...(m.v || {}) }))]; };
  const caja = () => {
    let c = document.getElementById('xvbot');
    if (!c) { c = document.createElement('div'); c.id = 'xvbot'; c.style.cssText = 'position:fixed;inset:0;z-index:99999;overflow:auto;background:var(--bg);color:var(--ink);padding:8px;display:grid;gap:10px;align-content:start;grid-auto-rows:max-content;grid-template-columns:repeat(auto-fill,minmax(300px,1fr))'; document.body.appendChild(c); }
    return c;
  };
  const monta = (c, x, v, ancho = '100%') => {
    const l = document.createElement('div'), H = x.p.en.alto || 200;
    l.className = 'lesson xp-lesson explora lx'; l.dataset.leccion = x.id;
    l.style.cssText = 'position:static;display:block;height:auto;min-height:0;max-height:none;overflow:visible;max-width:440px;--c:var(--brand)';
    l.innerHTML = `<div style="font-size:12px">${x.id} #${x.i} · ${x.p.texto.replace(/\*\*/g, '').slice(0, 60)}</div><svg class="xp-svg xd" viewBox="0 0 340 ${H}" style="width:${ancho};border:1px dashed var(--line)"></svg>`;
    c.appendChild(l);
    const svg = l.querySelector('svg');
    svg.innerHTML = x.p.en.dib(v, XPK);
    return svg;
  };
  const R = {
    pasos,
    revisa(pref) {
      const c = caja(), mal = [];
      for (const x of pasos(pref)) {
        estados(x.p).forEach((v, k) => {
          c.innerHTML = '';
          let svg;
          try { svg = monta(c, x, v, '340px'); } catch (e) { mal.push(`${x.id} #${x.i} m${k}: ${e.message}`); return; }
          if (/NaN|undefined/.test(svg.innerHTML)) mal.push(`${x.id} #${x.i} m${k}: NaN o undefined`);
          const H = x.p.en.alto || 200, s = svg.getBoundingClientRect(), z = s.width / 340;
          const t = [...svg.querySelectorAll('text')].filter(n => n.textContent.trim() && !n.closest('[opacity]')?.matches('[opacity^="0.0"], [opacity^="0.1"], [opacity^="0.2"], [opacity^="0.3"]'))
            .map(n => { const r = n.getBoundingClientRect(); return { s: n.textContent.trim().slice(0, 24), x: (r.left - s.left) / z, y: (r.top - s.top) / z, w: r.width / z, h: r.height / z, tam: parseFloat(getComputedStyle(n).fontSize) }; })
            .filter(r => r.w > 0);
          for (const r of t) {
            if (r.x < -1 || r.y < -2 || r.x + r.w > 341 || r.y + r.h > H + 2) mal.push(`${x.id} #${x.i} m${k}: «${r.s}» se sale del lienzo`);
            if (r.tam < 11.4) mal.push(`${x.id} #${x.i} m${k}: «${r.s}» con letra de ${r.tam}px`);
          }
          for (let a = 0; a < t.length; a++) for (let b = a + 1; b < t.length; b++) {
            const w = Math.min(t[a].x + t[a].w, t[b].x + t[b].w) - Math.max(t[a].x, t[b].x), h = Math.min(t[a].y + t[a].h, t[b].y + t[b].h) - Math.max(t[a].y, t[b].y);
            if (w > 2 && h > 4) mal.push(`${x.id} #${x.i} m${k}: «${t[a].s}» se encima con «${t[b].s}»`);
          }
        });
      }
      R.cierra();
      return [...new Set(mal)];
    },
    // `filtro` deja ver solo algunos pasos: __vivas.galeria('icf-', 0, 12, null, x => x.id.endsWith('-1'))
    galeria(pref, desde = 0, n = 6, momento = null, filtro = null) {
      const c = caja(); c.innerHTML = '';
      const l = pasos(pref).filter(x => !filtro || filtro(x));
      l.slice(desde, desde + n).forEach(x => { const e = estados(x.p); monta(c, x, momento == null ? e.at(-1) : e[Math.min(momento, e.length - 1)]); });
      return l.length;
    },
    cierra() { document.getElementById('xvbot')?.remove(); },
  };
  return R;
})();
