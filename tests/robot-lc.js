// Galería del kit LC en el navegador (spec 2026-12-05-lectura-creativa). En la página de la app:
//   eval(await (await fetch('tests/robot-lc.js', { cache: 'reload' })).text()); await __lc.galeria('light', 375);
//   __lc.galeria(tema, ancho, que)   que: 'formas' | 'juegos' | nombre de forma o juego (por defecto, todo)
//   __lc.estado(i)                   el getState del juego i de la galería; __lc.bloquea(i) muestra su solución
//   __lc.revisa()                    lo que se sale de su caja (texto o dibujo más ancho que la galería); __lc.cierra()
var __lc = (() => {
  let caja = null, juegos = [];
  async function muestras() {
    if (typeof LC_MUESTRAS === 'undefined') (0, eval)(await (await fetch('tests/lc-muestras.js', { cache: 'reload' })).text());
    return LC_MUESTRAS;
  }
  function cierra() { juegos.forEach(j => j.inst?.destroy?.()); juegos = []; caja?.remove(); caja = null; }
  async function galeria(tema = 'dark', ancho = 375, que = '') {
    const M = await muestras();
    cierra();
    if (typeof S !== 'undefined' && typeof applyTheme === 'function') { S.theme = tema; applyTheme(); }
    document.getElementById('landing')?.setAttribute('hidden', '');
    caja = document.createElement('div');
    caja.className = 'lv-galeria';
    caja.style.cssText = `position:fixed;inset:0;z-index:9000;overflow:auto;background:var(--bg);padding:16px 0 80px`;
    const col = document.createElement('div');
    col.style.cssText = `width:${ancho}px;max-width:100%;margin:0 auto;display:flex;flex-direction:column;gap:22px;padding:0 10px;box-sizing:border-box`;
    caja.appendChild(col); document.body.appendChild(caja);
    const titulo = t => { const h = document.createElement('h2'); h.textContent = t; h.style.cssText = 'font:700 15px var(--font);color:var(--mute);margin:8px 0 -12px'; col.appendChild(h); };
    if (!que || que === 'formas' || LC.FORMAS.includes(que)) {
      for (const f of LC.FORMAS.filter(x => !que || que === 'formas' || x === que)) {
        titulo(`Forma: ${f}`);
        const d = document.createElement('div'); d.className = 'lv'; d.dataset.forma = f; d.innerHTML = LC.doc(M.docs[f]); col.appendChild(d);
      }
    }
    if (!que || que === 'juegos' || GAMES[que]) {
      M.juegos.forEach(([n, p], i) => {
        if (que && que !== 'juegos' && que !== n) return;
        titulo(`Juego ${i}: ${n}${p.modo ? ` (${p.modo})` : ''}`);
        const host = document.createElement('div'); host.className = 'play'; host.dataset.juego = n; col.appendChild(host);
        const api = { ready: v => { host.dataset.listo = v ? '1' : ''; }, sfx: {}, palette: typeof PALETTE !== 'undefined' ? PALETTE : {} };
        juegos[i] = { n, p, inst: GAMES[n].create(host, p, api), host };
      });
    }
    return { formas: col.querySelectorAll('.lv-doc').length, juegos: juegos.filter(Boolean).length };
  }
  const estado = i => juegos[i]?.inst.getState();
  const bloquea = i => juegos[i]?.inst.lock(true);
  const califica = i => { const j = juegos[i]; return j && GAMES[j.n].grade(j.inst.getState(), j.p); };
  function revisa() {
    if (!caja) return [];
    const malos = [], lim = caja.firstElementChild.getBoundingClientRect();
    caja.querySelectorAll('.lv-doc, .lv-doc *, .lv, .lv *').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.width && (r.right > lim.right + 1 || r.left < lim.left - 1) && !el.closest('.lv-fantasma')) malos.push(`${el.className?.baseVal ?? el.className} ${Math.round(r.left - lim.left)}…${Math.round(r.right - lim.left)} / ${Math.round(lim.width)}`);
      if (el.children.length === 0 && el.textContent.trim() && parseFloat(getComputedStyle(el).fontSize) < 12 && !el.closest('svg')) malos.push(`letra chica: ${el.className} «${el.textContent.trim().slice(0, 20)}»`);
    });
    return [...new Set(malos)].slice(0, 40);
  }
  return { galeria, cierra, estado, bloquea, califica, revisa, juegos: () => juegos };
})();
