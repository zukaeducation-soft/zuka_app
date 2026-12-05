// Robot del hilo de Ciencias (spec 2026-12-04-ciencias-ejercicios, «Hilo y ambiente»). En la página, tras cargar el Preicfes:
//   eval(await (await fetch('tests/robot-detalle.js', { cache: 'reload' })).text());
//   eval(await (await fetch('tests/robot-hilo.js', { cache: 'reload' })).text()); __hilo.revisa()
// Monta cada paso con conecta o prepara de las lecciones icf-cn-, al empezar y resuelto, y avisa de textos que se pisan o se
// salen (lo mide robot-detalle) y de manijas que tapan un texto. __hilo.galeria() los deja todos a la vista, con su ambiente.
window.__hilo = (() => {
  const pasos = () => Object.keys(EXPLORA).filter(id => id.startsWith('icf-cn-')).sort().flatMap(id =>
    EXPLORA[id].pasos.map((p, i) => [id, i, p]).filter(([, , p]) => p.conecta || p.prepara));
  const api = { memo: {}, ideas: () => [], decir: () => false, nota: () => {}, set: () => {} };
  const monta = (host, id, p, resuelto, w = 340) => {
    host.innerHTML = `<div class="lesson xp-lesson explora lx" data-leccion="${id}" style="position:static;display:block;height:auto;min-height:0;max-height:none;overflow:visible;width:${w}px;--c:var(--brand)"><div style="font-size:11px">${id} · ${p.conecta ? 'viene de ' + p.conecta : 'prepara ' + p.prepara}</div><div class="xp-stage t-${p.tipo}" style="width:${w}px"></div></div>`;
    const st = host.querySelector('.xp-stage');
    XPD[p.tipo](st, p, resuelto ? XP[p.tipo].sol(p) : XP[p.tipo].ini(p), api);
    return st;
  };
  function tapa(stage) {
    const svg = stage.querySelector('svg'); if (!svg) return [];
    const caja = n => n.getBoundingClientRect(), mal = [];
    const textos = [...svg.querySelectorAll('text')].filter(t => t.textContent.trim() && !t.closest('.xp-tok'));
    for (const a of svg.querySelectorAll('.xp-tok circle')) {
      const c = caja(a);
      for (const t of textos) {
        const r = caja(t), w = Math.min(c.right, r.right) - Math.max(c.left, r.left), h = Math.min(c.bottom, r.bottom) - Math.max(c.top, r.top);
        if (w > 4 && h > 4) mal.push(`la manija tapa «${t.textContent.trim().slice(0, 30)}»`);
      }
    }
    return mal;
  }
  return {
    revisa() {
      const host = document.createElement('div'); host.style.cssText = 'position:fixed;inset:0;z-index:99999;background:var(--bg);overflow:auto'; document.body.appendChild(host);
      const pinta = typeof VIVA !== 'undefined' && VIVA.pinta; if (pinta) VIVA.pinta = () => false;
      const mal = []; let n = 0;
      for (const [id, i, p] of pasos()) for (const r of [false, true]) {
        try { n++; const st = monta(host, id, p, r); const m = [...(p.tipo === 'dibujo' && window.__det ? __det.mide(st) : []), ...tapa(st)]; m.forEach(x => mal.push(`${id} #${i}${r ? ' (resuelto)' : ''}: ${x}`)); } catch (e) { mal.push(`${id} #${i}: ${e.message}`); }
      }
      if (pinta) VIVA.pinta = pinta;
      host.remove();
      return { cuadros: n, mal: [...new Set(mal)] };
    },
    galeria(desde = 0, cuantos = 12, w = 300) {
      document.getElementById('hilobot')?.remove();
      const host = document.createElement('div'); host.id = 'hilobot';
      host.style.cssText = 'position:fixed;inset:0;z-index:99999;background:var(--bg);overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(' + w + 'px,1fr));gap:8px;padding:8px';
      document.body.appendChild(host);
      for (const [id, , p] of pasos().slice(desde, desde + cuantos)) { const d = document.createElement('div'); host.appendChild(d); monta(d, id, p, false, w); }
      return pasos().length;
    },
    cierra() { document.getElementById('hilobot')?.remove(); },
  };
})();
