// Escenas de los mundos propios de Aritmética (spec 2026-12-01-aritmetica-mundos). Se evalúa en la página:
//   fetch("tests/robot-aritmetica.js").then(r => r.text()).then(eval);
//   __ari.revisa('ari-fracciones')            textos encimados o fuera del lienzo en cada ejercicio, al empezar y resuelto
//   __ari.galeria('ari-fracciones', 'light')  rejilla con esas escenas, para mirarlas de un vistazo
//   await __ari.monta('ari-fracciones')       monta cada juego de verdad (lección, evaluación y gimnasio) y devuelve errores
window.__ari = (() => {
  const curso = () => COURSES.find(c => c.id === 'aritmetica') || COURSE_ARITMETICA;   // en local puede no estar en la lista (borrador)
  let solo = false;   // __ari.gym(true): solo calentamiento y retos del gimnasio
  const suyos = world => {
    const rehechos = typeof ARI_REHECHOS === 'undefined' ? [] : ARI_REHECHOS.map(r => r.world);
    const us = curso().units.filter(u => (/^ari-/.test(u.world) || rehechos.includes(u.world)) && (!world || u.world === world));
    const ids = new Set(us.flatMap(u => u.lessons.map(l => l.id)));
    return [...us.flatMap(u => [...(solo ? [] : u.lessons.flatMap(l => l.ex.map(e => [l.id, e]))), ...u.lessons.flatMap(l => (l.gym || []).map(e => [`${l.id} calienta`, e])), ...(solo ? [] : u.exam.items).map(it => [`examen ${it.lesson}`, it.ex])]),
      ...GYM_RETOS.filter(r => /^gym-a-/.test(r.id) && (!world || r.after.some(a => ids.has(a)))).flatMap(r => r.steps.map(s => [r.id, s.ex]))];
  };
  const svg = (alto, h) => `<svg class="xp-svg xd" viewBox="0 0 340 ${alto}" style="width:100%;display:block">${h}</svg>`;
  const caja = (s, t) => `<g class="xp-tok"><rect x="${s.x - s.w / 2}" y="${s.y - s.h / 2}" width="${s.w}" height="${s.h}" rx="8" fill="none" stroke="currentColor" opacity=".5"/><text x="${s.x}" y="${s.y + 5}" style="text-anchor:middle;font-size:13px;fill:currentColor">${t}</text></g>`;
  function cuadros(e) {
    const G = GAMES[e.game], p = e.params;
    if (G.figura) {
      const man = v => xpManijas({ alto: G.alto(p), manijas: G.manijas(p) }).map(m => { const [x, y] = m.en(v, p); return `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="currentColor" stroke-dasharray="3 3"/>`; }).join('');
      return [['inicio', svg(G.alto(p), G.dib(G.ini(p), XPK, p, 0) + man(G.ini(p)))], ['resuelto', svg(G.alto(p), G.dib(G.solve(p), XPK, p, 1))]];
    }
    if (G.rotula) {
      const sl = G.slots(p), m = G.metas(p);
      return [['inicio', svg(G.alto(p), G.fondo(XPK, p, 0) + sl.map(s => caja(s, '')).join(''))], ['resuelto', svg(G.alto(p), G.fondo(XPK, p, 1) + sl.map((s, i) => caja(s, m[i])).join(''))]];
    }
    if (G.tiros) {
      const alto = typeof G.alto === 'function' ? G.alto(p) : G.alto || 240;   // el armazón no expone su alto
      return p.tiros.flatMap((t, i) => [[`tiro ${i + 1}`, svg(alto, G.dib(t, null, XPK, p, 0))], [`tiro ${i + 1} hecho`, svg(alto, G.dib(t, G.meta(t, p), XPK, p, 1))]]);
    }
    if (G.marca) {
      const st = G.sitios(p), on = G.solve(p).on;
      return [['resuelto', svg(G.alto(p), G.fondo(XPK, p) + st.map((s, i) => G.cara(XPK, p, i, on[i]) + (on[i] ? `<rect x="${s.x - s.w / 2}" y="${s.y - s.h / 2}" width="${s.w}" height="${s.h}" rx="8" fill="none" stroke="currentColor"/>` : '')).join(''))]];
    }
    return [];
  }
  function lienzo(tema) {
    document.documentElement.dataset.theme = tema;
    document.getElementById('gal')?.remove();
    const g = document.createElement('div'), c = curso();
    g.id = 'gal';
    g.style.cssText = `position:fixed;inset:0;z-index:99999;overflow:auto;background:var(--bg);color:var(--ink);display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start;padding:8px;--c:${c.color};--c-on:#2a0b07;--c-ink:color-mix(in srgb, ${c.color} 72%, var(--ink))`;
    document.body.appendChild(g);
    return g;
  }
  function galeria(world, tema = 'dark', ancho = 300, desde = 0, cuantos = 999) {
    const g = lienzo(tema), errores = [];
    const lista = suyos(world).slice(desde, desde + cuantos);
    for (const [id, e] of lista) {
      const d = document.createElement('div');
      d.style.cssText = `width:${ancho}px;border:1px solid var(--line);border-radius:8px;padding:4px;font-size:10px;line-height:1.25`;
      try { d.innerHTML = `<div><b>${id} · ${e.game}</b><br>${tex(e.q)}</div>${cuadros(e).map(c => c[1]).join('')}`; }
      catch (er) { errores.push(`${id} ${e.game}: ${er.message}`); d.textContent = `ERROR ${id} ${e.game}: ${er.message}`; }
      g.appendChild(d);
    }
    return { n: lista.length, errores };
  }
  // Textos que se pisan (más de 3 px en los dos sentidos) o que se salen del lienzo (más de 2 px).
  function revisa(world) {
    const g = lienzo('dark'), avisos = [], errores = [];
    for (const [id, e] of suyos(world)) {
      let cs = [];
      try { cs = cuadros(e); } catch (er) { errores.push(`${id} ${e.game}: ${er.message}`); continue; }
      for (const [fase, h] of cs) {
        const d = document.createElement('div');
        d.style.width = '340px'; d.innerHTML = h; g.appendChild(d);
        const s = d.querySelector('svg'), R = s.getBoundingClientRect();
        const ts = [...s.querySelectorAll('text')].filter(t => t.textContent.trim() && !t.closest('[opacity="0"]') && +getComputedStyle(t.closest('g') || t).opacity > 0.05)
          .map(t => ({ t: t.textContent.trim(), r: t.getBoundingClientRect() })).filter(x => x.r.width > 0);
        for (const x of ts) if (x.r.left < R.left - 2 || x.r.right > R.right + 2 || x.r.top < R.top - 2 || x.r.bottom > R.bottom + 2) avisos.push(`${id} ${e.game} (${fase}): «${x.t}» fuera`);
        ts.forEach((a, i) => ts.slice(i + 1).forEach(b => {
          const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), v = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
          if (w > 3 && v > 4) avisos.push(`${id} ${e.game} (${fase}): «${a.t}» pisa «${b.t}»`);
        }));
        d.remove();
      }
    }
    g.remove();
    return { revisados: suyos(world).length, errores, avisos: [...new Set(avisos)] };
  }
  async function monta(world) {
    const errores = [], espera = ms => new Promise(r => setTimeout(r, ms));
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;left:-2000px;top:0;width:360px;height:640px;overflow:hidden';
    document.body.appendChild(host);
    const lista = suyos(world);
    for (const [id, e] of lista) {
      const caja = document.createElement('div');
      caja.className = 'play'; caja.innerHTML = '<div class="game-stage"></div>'; host.appendChild(caja);
      try {
        const inst = GAMES[e.game].create(caja.firstChild, e.params, { ready() {}, sfx: Sfx, palette: PALETTE, tex, guideAuto: false });
        await Promise.race([Promise.resolve(inst.loaded), espera(800)]);
        GAMES[e.game].grade(inst.getState(), e.params);
        inst.destroy();
      } catch (er) { errores.push(`${id} ${e.game}: ${String(er.stack || er).slice(0, 200)}`); }
      caja.remove();
    }
    host.remove();
    return { montados: lista.length, errores };
  }
  return { galeria, revisa, monta, suyos, gym: x => { solo = x; } };
})();
