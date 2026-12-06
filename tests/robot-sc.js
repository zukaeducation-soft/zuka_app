// Galería del kit SOC de Sociales en el navegador (spec 2026-12-06-sociales-mapas). En la página de la app:
//   eval(await (await fetch('tests/robot-sc.js', { cache: 'reload' })).text()); await __sc.galeria('light', 375);
//   __sc.galeria(tema, ancho, que)   que: nombre de juego (por defecto, todos los de tests/sc-muestras.js)
//   __sc.estado(i)   el getState del juego i;  __sc.califica(i)   su calificación;  __sc.bloquea(i)   muestra su solución
//   __sc.revisa()    lo que se sale de su caja o tiene letra de menos de 12 px;  __sc.cierra()
var __sc = (() => {
  let caja = null, juegos = [];
  async function muestras() {
    if (typeof SC_MUESTRAS === 'undefined') (0, eval)(await (await fetch('tests/sc-muestras.js', { cache: 'reload' })).text());
    return SC_MUESTRAS;
  }
  function cierra() { juegos.forEach(j => j?.inst?.destroy?.()); juegos = []; caja?.remove(); caja = null; }
  async function galeria(tema = 'dark', ancho = 375, que = '') {
    const M = await muestras();
    cierra();
    if (typeof S !== 'undefined' && typeof applyTheme === 'function') { S.theme = tema; applyTheme(); }
    document.getElementById('landing')?.setAttribute('hidden', '');
    caja = document.createElement('div');
    caja.className = 'sc-galeria';
    caja.style.cssText = 'position:fixed;inset:0;z-index:9000;overflow:auto;background:var(--bg);padding:16px 0 80px';
    const col = document.createElement('div');
    col.style.cssText = `width:${ancho}px;max-width:100%;margin:0 auto;display:flex;flex-direction:column;gap:22px;padding:0 10px;box-sizing:border-box`;
    caja.appendChild(col); document.body.appendChild(caja);
    M.juegos.forEach(([n, p], i) => {
      if (que && que !== n) return;
      const h = document.createElement('h2'); h.textContent = `Juego ${i}: ${n}${p.modo ? ` (${p.modo})` : p.tipo ? ` (${p.tipo})` : ''}`;
      h.style.cssText = 'font:700 15px var(--font);color:var(--mute);margin:8px 0 -12px'; col.appendChild(h);
      const host = document.createElement('div'); host.className = 'play'; host.dataset.juego = n; host.dataset.i = i; col.appendChild(host);
      const api = { ready: v => { host.dataset.listo = v ? '1' : ''; }, sfx: {}, palette: typeof PALETTE !== 'undefined' ? PALETTE : {} };
      juegos[i] = { n, p, inst: GAMES[n].create(host, p, api), host };
    });
    return { juegos: juegos.filter(Boolean).length };
  }
  const estado = i => juegos[i]?.inst.getState();
  const bloquea = i => juegos[i]?.inst.lock(true);
  const califica = i => { const j = juegos[i]; return j && GAMES[j.n].grade(j.inst.getState(), j.p); };
  function revisa() {
    if (!caja) return [];
    const malos = [], lim = caja.firstElementChild.getBoundingClientRect();
    caja.querySelectorAll('.sc, .sc *').forEach(el => {
      if (el.closest('.sc-eje-scroll') && !el.matches('.sc-eje-scroll')) return;   // la línea de tiempo se desplaza a lo ancho
      const r = el.getBoundingClientRect();
      if (r.width && (r.right > lim.right + 1 || r.left < lim.left - 1) && !el.closest('.sc-fantasma')) malos.push(`${el.className?.baseVal ?? el.className} ${Math.round(r.left - lim.left)}…${Math.round(r.right - lim.left)} / ${Math.round(lim.width)}`);
      if (el.children.length === 0 && el.textContent.trim() && parseFloat(getComputedStyle(el).fontSize) < 12 && !el.closest('svg')) malos.push(`letra chica: ${el.className} «${el.textContent.trim().slice(0, 20)}»`);
    });
    return [...new Set(malos)].slice(0, 40);
  }
  return { galeria, cierra, estado, bloquea, califica, revisa, juegos: () => juegos };
})();
