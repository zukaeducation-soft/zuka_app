// Juega los retos del gimnasio de Aritmética como un estudiante: en cada paso responde mal una vez (debe salir la ayuda, y el aviso
// del juego si lo tiene), vuelve a responder arrastrando y pasa al siguiente, hasta la pantalla final. Se evalúa en la página:
//   eval(await (await fetch('tests/robot-gimnasio-ari.js')).text()); await __gimAri.reto('gym-a-sg-1'); await __gimAri.todos(0, 12)
// Devuelve lo que salió mal; `sin mano` = un juego que este robot no sabe mover (se resuelve a mano).
window.__gimAri = (() => {
  const w = ms => new Promise(r => setTimeout(r, ms));
  const $ = q => document.querySelector('#overlay ' + q);
  const ev = (el, t, [x, y]) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, pointerId: 7, clientX: x, clientY: y, isPrimary: true }));
  const cen = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const en = (svg, x, y) => { const r = svg.getBoundingClientRect(), v = svg.viewBox.baseVal; return [r.left + x * r.width / v.width, r.top + y * r.height / v.height]; };
  const lleva = async (el, svg, a, b) => { ev(el, 'pointerdown', a); for (let k = 1; k <= 8; k++) { ev(svg, 'pointermove', [a[0] + (b[0] - a[0]) * k / 8, a[1] + (b[1] - a[1]) * k / 8]); await w(4); } ev(svg, 'pointerup', b); await w(30); };
  const riel = (svg, v, lo, hi) => en(svg, 34 + (v - lo) / (hi - lo) * 272, 34);
  const espera = async (f, ms = 6000) => { for (let t = 0; t < ms; t += 50) { const r = f(); if (r) return r; await w(50); } return null; };

  // Responde con el estado `s`; devuelve false si no sabe mover ese juego.
  async function mano(G, p, s, mal, de = null) {   // `de`: lo que ya hay puesto (tras un fallo se conserva)
    if (G.figura) {
      const svg = $('.xg-lona svg');
      let v = { ...(de || G.ini(p)) };
      for (const m of xpManijas({ alto: G.alto(p), manijas: G.manijas(p) })) {
        const pasos = [...Array(9).keys()].map(n => { const q = { ...v }; m.ks.forEach(k => { q[k] = v[k] + (s[k] - v[k]) * n / 8; }); return en(svg, ...m.en(q, p)); });
        ev(svg, 'pointerdown', pasos[0]); for (const z of pasos) { ev(svg, 'pointermove', z); await w(4); } ev(svg, 'pointerup', pasos.at(-1)); await w(30);
        m.ks.forEach(k => { v[k] = s[k]; });
      }
      return true;
    }
    if (G.rotula) {
      for (let i = 0; i < s.q.length; i++) {
        if (de && de.q[i][0] === s.q[i][0]) continue;
        const sl = G.slots(p)[i], svg = $('.xfi');
        const c = [...svg.querySelectorAll('[data-casa]')].find(g => g.dataset.t === s.q[i][0] || g.textContent === s.q[i][0]) || [...svg.querySelectorAll('.xfi-ch')].find(g => g.textContent.replace(/\s/g, '') === String(s.q[i][0]).replace(/[\s$\\]/g, ''));
        if (!c) return `no está la ficha «${s.q[i][0]}»`;
        await lleva(c, svg, cen(c), en(svg, sl.x, sl.y));
      }
      return true;
    }
    if (G.marca) { for (let i = 0; i < s.on.length; i++) if (s.on[i] !== !!de?.on[i]) { $(`.xg-mk [data-i="${i}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })); await w(15); } return true; }
    if (G.tiros) {
      let bien = 0, fallos = 0;
      while (bien < p.tiros.length && fallos < 2) {
        const t = p.tiros[bien], o = G.perilla(t, p), m = G.meta(t, p), v = mal ? (m === o.max ? m - (o.paso || 1) : o.max) : m, g = await espera(() => $('.xg-per svg'));
        await lleva(g, g, riel(g, o.min, o.min, o.max), riel(g, v, o.min, o.max));
        $('.xg-probar:not([disabled])')?.click();   // en Aritmética se lanza con «Probar»
        mal ? fallos++ : bien++; await w(2250);
      }
      return true;
    }
    if (G.campos) { const g = [...document.querySelectorAll('#overlay .xg-per svg')], cs = G.campos(p); for (let k = 0; k < cs.length; k++) await lleva(g[k], g[k], riel(g[k], cs[k].min, cs[k].min, cs[k].max), riel(g[k], s[cs[k].k], cs[k].min, cs[k].max)); return true; }
    return false;
  }
  const errada = (G, p) => {
    const s = JSON.parse(JSON.stringify(G.solve(p)));
    if (G.figura) {
      const uno = (x, i) => (Array.isArray(x) ? x[i] : x);
      for (const m of G.manijas(p)) { const k = [].concat(m.k)[0], ps = uno(m.paso ?? 1, 0); s[k] = s[k] + ps <= uno(m.max, 0) ? s[k] + ps : s[k] - ps; if (!G.grade(s, p).ok) return s; }
      // En los de zonas un paso no saca la ficha de su sitio: se lleva a la otra punta.
      for (const m of G.manijas(p)) { [].concat(m.k).forEach((k, i) => { const lo = uno(m.min ?? 0, i), hi = uno(m.max, i); s[k] = s[k] > (lo + hi) / 2 ? lo : hi; }); if (!G.grade(s, p).ok) return s; }
    } else if (G.rotula) { const f = p.fichas || G.fichas?.(p) || [], o = f.map(String).find(x => !s.q.some(l => l[0] === x)); if (o) s.q[0] = [o]; else [s.q[0], s.q[1]] = [s.q[1], s.q[0]]; } else if (G.marca) { const j = s.on.indexOf(false), i = s.on.indexOf(true); s.on[i] = false; if (j >= 0) s.on[j] = true; }
    if (G.campos && !G.figura) { const c = G.campos(p)[0], v = s[c.k], ps = c.paso || 1; s[c.k] = v + ps <= c.max ? v + ps : v - ps; }
    return s;
  };

  async function reto(id, sin = -1) {   // `sin`: paso que se salta (un juego sin mano)
    const c = COURSES.find(x => x.id === 'aritmetica') || COURSE_ARITMETICA, r0 = GYM_RETOS.find(x => x.id === id), r = { ...r0, steps: r0.steps.filter((_, i) => i !== sin) }, log = [];
    const T = window.xpTween; window.xpTween = (a, b, ms, on, done) => { on(b); done?.(); return () => {}; };
    try {
      document.querySelector('#landing')?.remove();
      startReto(c, r); await espera(() => $('.gym-intro')); await w(50); $('.btn.main').click();
      for (let i = 0; i < r.steps.length; i++) {
        const s = r.steps[i], G = GAMES[s.ex.game], p = s.ex.params, donde = `${id} ${i + 1} ${s.ex.game}`, btn = $('.btn.main');
        if (!await espera(() => $('.gym-ex .xg-lona svg, .gym-ex .xfi, .gym-ex .xg-per svg'))) { log.push(`${donde}: no se dibuja`); break; }
        await w(120);
        const body = $('.lesson-body');
        if (body.scrollWidth > body.clientWidth + 1) log.push(`${donde}: se sale a lo ancho`);
        const mala = errada(G, p);
        let sabe = await mano(G, p, mala, true);
        if (sabe !== true) { log.push(`${donde}: ${sabe || 'sin mano'}`); break; }
        if (!await espera(() => !btn.disabled, 3500)) log.push(`${donde}: mal respondido, no deja comprobar`);
        else {
          btn.click(); await w(60);
          const fb = $('.feedback');
          if (!fb.classList.contains('bad')) { log.push(`${donde}: una respuesta mala pasó ${JSON.stringify(errada(G, p))}`); break; }
          if (G.aviso && !fb.querySelector('.gym-dice')) log.push(`${donde}: no dice por qué falla`);
          await w(420); fb.querySelector('.btn').click(); await w(150);
        }
        sabe = await mano(G, p, G.solve(p), false, mala);
        if (sabe !== true) { log.push(`${donde}: ${sabe}`); break; }
        if (!await espera(() => !btn.disabled, 3500)) { log.push(`${donde}: resuelto, no deja comprobar`); break; }
        btn.click(); await w(60);
        if (!$('.feedback').classList.contains('ok')) { log.push(`${donde}: la buena no pasa`); break; }
        await w(420); $('.feedback .btn').click(); await w(150);
      }
      if (!log.length && !await espera(() => $('.gym-done'))) log.push(`${id}: no llega al final`);
    } catch (e) { log.push(`${id}: ${String(e.stack || e).slice(0, 200)}`); }
    window.xpTween = T;
    return log;
  }
  const ids = () => GYM_RETOS.filter(r => r.id.startsWith('gym-a-')).map(r => r.id);
  return { reto, ids, async todos(a = 0, b = 99) { const out = []; for (const id of ids().slice(a, b)) out.push(...await reto(id)); return { jugados: ids().slice(a, b).length, out }; } };
})();
