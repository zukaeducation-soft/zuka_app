// Galería del kit de mapas SCM en el navegador (spec 2026-12-06-sociales-mapas). En la página de la app:
//   eval(await (await fetch('tests/robot-sc-mapa.js', { cache: 'reload' })).text()); await __scm.galeria('light', 375);
//   __scm.galeria(tema, ancho, que)   que: 'cartas' | 'juegos' | 'territorio' | nombre de un juego (por defecto, todo)
//   __scm.estado(i), __scm.bloquea(i), __scm.califica(i)   el juego i de la galería
//   __scm.toca(i, id)                 toca el territorio id del mapa del juego i como un dedo (puntero en su centro)
//   __scm.arrastra(i, ficha, id)      arrastra la ficha (índice) del juego i hasta el centro del territorio id
//   __scm.mira(paso)                  monta el paso «territorio» de las muestras (0: explicación que corre sola, 1: «Tu turno»)
//   __scm.revisa()                    lo que se sale de su caja; __scm.cierra()
var __scm = (() => {
  let caja = null, juegos = [], vivos = [];
  async function muestras() {
    if (typeof SC_MAPA_MUESTRAS === 'undefined') (0, eval)(await (await fetch('tests/sc-mapa-muestras.js', { cache: 'reload' })).text());
    return SC_MAPA_MUESTRAS;
  }
  function cierra() { juegos.forEach(j => j?.inst?.destroy?.()); vivos.forEach(f => f?.()); juegos = []; vivos = []; caja?.remove(); caja = null; }
  function abre(tema, ancho) {
    cierra();
    if (typeof S !== 'undefined' && typeof applyTheme === 'function') { S.theme = tema; applyTheme(); }
    document.getElementById('landing')?.setAttribute('hidden', '');
    caja = document.createElement('div');
    caja.className = 'scm-galeria';
    caja.style.cssText = 'position:fixed;inset:0;z-index:9000;overflow:auto;background:var(--bg);padding:16px 0 80px';
    const col = document.createElement('div');
    col.style.cssText = `width:${ancho}px;max-width:100%;margin:0 auto;display:flex;flex-direction:column;gap:22px;padding:0 10px;box-sizing:border-box`;
    caja.appendChild(col); document.body.appendChild(caja);
    return col;
  }
  const titulo = (col, t) => { const h = document.createElement('h2'); h.textContent = t; h.style.cssText = 'font:700 15px var(--font);color:var(--mute);margin:8px 0 -12px'; col.appendChild(h); };
  async function galeria(tema = 'dark', ancho = 375, que = '') {
    const M = await muestras(), col = abre(tema, ancho);
    if (!que || que === 'cartas') M.cartas.forEach((o, i) => {
      titulo(col, `Carta ${i}: ${o.base}${o.caja ? ` · ${o.caja}` : ''}`);
      const d = document.createElement('div'); d.className = 'scm'; col.appendChild(d);
      const m = SCM.monta(d, o); vivos.push(() => m.destroy());
    });
    if (!que || que === 'juegos' || GAMES[que]) M.juegos.forEach(([n, p], i) => {
      if (que && que !== 'juegos' && que !== n) return;
      titulo(col, `Juego ${i}: ${n} (${p.base}${p.cumple ? ', cumple' : ''})`);
      const host = document.createElement('div'); host.className = 'play'; host.dataset.juego = n; col.appendChild(host);
      const api = { ready: v => { host.dataset.listo = v ? '1' : ''; }, sfx: {}, palette: typeof PALETTE !== 'undefined' ? PALETTE : {} };
      juegos[i] = { n, p, inst: GAMES[n].create(host, p, api), host };
    });
    if (!que || que === 'territorio') { titulo(col, 'Paso territorio: explicación'); col.appendChild(paso(M, 0)); titulo(col, 'Paso territorio: Tu turno'); col.appendChild(paso(M, 1)); }
    return { juegos: juegos.filter(Boolean).length, cartas: col.querySelectorAll('.scm-mapa').length };
  }
  // Un paso de Explora montado a mano (sin la lección): la explicación corre sola, momento a momento.
  function paso(M, k) {
    const p = terrHaz(M.territorio[k]), d = document.createElement('div');
    d.className = 'explora'; d.style.cssText = 'border:1px solid var(--line);border-radius:14px;padding:10px';
    const st = document.createElement('div'); st.className = 'xp-stage'; d.appendChild(st);
    const nota = document.createElement('p'); nota.style.cssText = 'min-height:22px;margin:8px 0 0;font-size:14px'; d.appendChild(nota);
    const api = { set(s) { nota.dataset.ok = XP[p.tipo].ok(s, p) ? '1' : ''; }, nota(t) { nota.textContent = t; }, memo: {}, decir: () => null };
    if (p.tipo === 'muestra') {
      const en = { ...p.en, momentos: p.momentos }, esc = XPD.territorio(st, en, XP.territorio.ini(en), api);
      vivos.push(esc);
      let n = 0;
      const sig = () => { if (n >= p.momentos.length || !caja) return; nota.textContent = p.momentos[n].dice; const parar = esc.anima(p.momentos[n++], () => setTimeout(sig, 700)); vivos.push(parar); };
      setTimeout(sig, 400);
    } else vivos.push(XPD.territorio(st, p, XP.territorio.ini(p), api));
    return d;
  }
  const estado = i => juegos[i]?.inst.getState();
  const bloquea = i => juegos[i]?.inst.lock(true);
  const califica = i => { const j = juegos[i]; return j && GAMES[j.n].grade(j.inst.getState(), j.p); };
  // Eventos de puntero de verdad sobre el lienzo.
  const ev = (el, tipo, x, y) => el.dispatchEvent(new PointerEvent(tipo, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 7, pointerType: 'touch', isPrimary: true, button: 0 }));
  function centro(m, id) { const t = m.B.por[id]; return m.aPantalla(t.c[0], t.c[1]); }
  function toca(i, id) {
    const m = juegos[i].inst.peek().mapa, [x, y] = centro(m, id);
    ev(m.svg, 'pointerdown', x, y); ev(m.svg, 'pointerup', x, y);
    return m.el.querySelector('.scm-elige') ? 'elige' : 'ok';
  }
  async function arrastra(i, ficha, id) {
    const j = juegos[i], m = j.inst.peek().mapa, f = j.host.querySelector(`[data-ficha="${ficha}"]`), r = f.getBoundingClientRect();
    const [x, y] = centro(m, id), x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
    ev(f, 'pointerdown', x0, y0);
    for (let k = 1; k <= 8; k++) { ev(f, 'pointermove', x0 + (x - x0) * k / 8, y0 + (y - y0) * k / 8); await new Promise(r2 => setTimeout(r2, 16)); }
    const lupa = !!document.querySelector('.scm-lupa');
    ev(f, 'pointerup', x, y);
    return { lupa, estado: estado(i) };
  }
  function revisa() {
    if (!caja) return [];
    const malos = [], lim = caja.firstElementChild.getBoundingClientRect();
    caja.querySelectorAll('.scm, .scm *:not(svg *)').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.width && (r.right > lim.right + 1 || r.left < lim.left - 1)) malos.push(`${el.className?.baseVal ?? el.className} ${Math.round(r.left - lim.left)}…${Math.round(r.right - lim.left)} / ${Math.round(lim.width)}`);
      if (el.children.length === 0 && el.textContent.trim() && parseFloat(getComputedStyle(el).fontSize) < 12) malos.push(`letra chica: ${el.className} «${el.textContent.trim().slice(0, 20)}»`);
    });
    return [...new Set(malos)].slice(0, 40);
  }
  return { galeria, cierra, estado, bloquea, califica, toca, arrastra, revisa, juegos: () => juegos };
})();
