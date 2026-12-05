// Robot de las lecciones detalladas (spec 2026-12-01-lecciones-detalladas). En la página (con ?app), tras cargar el curso:
//   eval(await (await fetch('tests/robot-detalle.js', { cache: 'reload' })).text()); __det.revisa('icf-sc-bases')
// Monta cada paso dibujado (dibujo, fichas, rejilla) de las lecciones detalladas, en cada momento y en la práctica resuelta,
// y avisa de textos o fichas que se pisan o se salen del lienzo. __det.ver(id, paso, momento) deja uno a la vista.
window.__det = (() => {
  const caja = () => {
    let c = document.getElementById('detbot');
    if (!c) { c = document.createElement('div'); c.id = 'detbot'; c.style.cssText = 'position:fixed;inset:0;z-index:99999;overflow:auto;background:var(--bg);color:var(--ink);padding:8px'; document.body.appendChild(c); }
    return c;
  };
  const ESC = ['dibujo', 'fichas', 'rejilla'];
  const api = { memo: {}, ideas: () => [], decir: () => false, nota: () => {}, set: () => {} };
  function monta(id, i, k) {
    const p = EXPLORA[id].pasos[i], mira = p.tipo === 'muestra', c = caja();
    c.innerHTML = `<div class="lesson xp-lesson explora lx" data-leccion="${id}" style="position:static;display:block;height:auto;min-height:0;max-height:none;overflow:visible;width:340px;--c:var(--brand)"><div style="font-size:12px">${id} #${i} m${k}</div><div class="xp-stage t-${p.tipo}" style="width:340px"></div></div>`;
    const stage = c.querySelector('.xp-stage');
    if (mira) {
      const en = { ...p.en, momentos: p.momentos }, h = XPD[p.escena](stage, en, XP[p.escena].ini(en), api);
      h.salta(p.momentos.slice(0, k));
    } else XPD[p.tipo](stage, p, k ? XP[p.tipo].sol(p) : XP[p.tipo].ini(p), api);
    return stage;
  }
  const visible = n => { for (let e = n; e && e.tagName !== 'svg'; e = e.parentNode) { const o = e.getAttribute('opacity'); if (o != null && +o < 0.4) return false; } return true; };
  function mide(stage) {
    const svg = stage.querySelector('svg'); if (!svg) return [];
    const s = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, z = s.width / vb.width, mal = [];
    const rect = n => { const r = n.getBoundingClientRect(); return { x: vb.x + (r.left - s.left) / z, y: vb.y + (r.top - s.top) / z, w: r.width / z, h: r.height / z }; };
    const piezas = [...[...svg.querySelectorAll('.xfi-ch')].map(g => ({ s: 'ficha ' + g.textContent.trim(), ...rect(g.querySelector('rect')) })),
      ...[...svg.querySelectorAll('text')].filter(n => n.textContent.trim() && !n.closest('.xfi-ch') && visible(n)).map(n => ({ s: n.textContent.trim().slice(0, 30), ...rect(n) }))].filter(r => r.w > 0);
    for (const r of piezas) if (r.x < vb.x - 2 || r.x + r.w > vb.x + vb.width + 2 || r.y < vb.y - 3 || r.y + r.h > vb.y + vb.height + 3) mal.push(`«${r.s}» se sale del lienzo`);
    for (let a = 0; a < piezas.length; a++) for (let b = a + 1; b < piezas.length; b++) {
      const w = Math.min(piezas[a].x + piezas[a].w, piezas[b].x + piezas[b].w) - Math.max(piezas[a].x, piezas[b].x), h = Math.min(piezas[a].y + piezas[a].h, piezas[b].y + piezas[b].h) - Math.max(piezas[a].y, piezas[b].y);
      if (w > 3 && h > 4) mal.push(`«${piezas[a].s}» se encima con «${piezas[b].s}»`);
    }
    return mal;
  }
  return {
    mide,
    ver(id, i, k = 99) { monta(id, i, k); },
    revisa(pref) {
      const mal = []; let n = 0;
      // Sin el motor de las explicaciones vivas: sus piezas que entran y salen animadas confundirían las medidas.
      const pinta = typeof VIVA !== 'undefined' && VIVA.pinta;
      if (pinta) VIVA.pinta = () => false;
      for (const id of Object.keys(EXPLORA).filter(id => id.startsWith(pref) && EXPLORA[id].detalle).sort()) {
        EXPLORA[id].pasos.forEach((p, i) => {
          const tipo = p.tipo === 'muestra' ? p.escena : p.tipo;
          if (!ESC.includes(tipo)) return;
          const hasta = p.tipo === 'muestra' ? p.momentos.length : 1;
          for (let k = 0; k <= hasta; k++) {
            try { localStorage.detEn = `${id} #${i} m${k}`; n++; for (const m of mide(monta(id, i, k))) mal.push(`${id} #${i} m${k}: ${m}`); } catch (e) { mal.push(`${id} #${i} m${k}: ${e.message}`); }
          }
        });
      }
      if (pinta) VIVA.pinta = pinta;
      this.cierra();
      return { cuadros: n, mal: [...new Set(mal.map(t => t.replace(/ m\d+:/, ':')))] };
    },
    cierra() { document.getElementById('detbot')?.remove(); },
  };
})();
