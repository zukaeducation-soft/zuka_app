// Robot de los textos discontinuos dibujados (spec 2026-11-30-discontinuos-dibujados). Se carga en la página (fetch + eval):
//   __dis.galeria('light', 360)        pinta las hojas del mundo y su gimnasio y devuelve lo que se sale o queda chico
//   __dis.explora('dark', 360)         lo mismo con las piezas de la explicación
//   await __dis.todos('icf-lc-discontinuo-1')   juega cada ejercicio mal y bien (usa el robot de la hoja)
(() => {
  const C = () => COURSES.find(c => c.id === 'preicfes'), U = () => C().units.find(u => u.world === 'icf-lc-discontinuo');
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const docs = () => {
    const m = new Map();
    for (const e of [...U().lessons.flatMap(l => [...l.ex, ...(l.gym || [])]), ...U().exam.items.map(i => i.ex), ...GYM_RETOS.filter(r => /^gym-i-disco-/.test(r.id)).flatMap(r => r.steps.map(s => s.ex))]) if (e.params.doc?.piezas) m.set(e.params.doc.id, e.params.doc);
    return [...m.values()];
  };
  function caja(tema, ancho) {
    S.theme = tema; applyTheme();
    document.getElementById('__dis')?.remove();
    const d = document.createElement('div');
    d.id = '__dis';
    d.style.cssText = `position:fixed;inset:0;z-index:99999;overflow:auto;background:var(--bg);padding:12px 0;`;
    d.innerHTML = `<div class="lesson xp-lesson" style="--c:${C().color};position:static;height:auto;width:${ancho}px;margin:0 auto;display:block;padding:0 12px;zoom:1"></div>`;
    document.body.append(d);
    return d.firstChild;
  }
  // Lo que se sale de su hoja o se escribe con menos de 12 px.
  function revisa(root) {
    const malos = [];
    root.querySelectorAll('.dib').forEach(z => {
      const r = z.getBoundingClientRect();
      z.querySelectorAll('*').forEach(x => {
        if (x.closest('.dib-alt') || x.closest('svg')) return;
        const q = x.getBoundingClientRect(), texto = [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
        if (!q.width) return;
        if ((q.right > r.right + 2 || q.left < r.left - 2) && !x.matches('.dib-pin, .dib-g, .dib-escala span')) malos.push(`${z.className}: se sale ${x.className || x.tagName} «${x.textContent.slice(0, 30)}»`);
        if (texto && parseFloat(getComputedStyle(x).fontSize) < 12) malos.push(`${z.className}: letra ${getComputedStyle(x).fontSize} «${x.textContent.slice(0, 30)}»`);
        if (texto && x.scrollWidth > x.clientWidth + 2 && getComputedStyle(x).display !== 'inline' && !x.matches('.dib-lupa')) malos.push(`${z.className}: texto cortado «${x.textContent.slice(0, 30)}»`);
      });
    });
    return malos;
  }
  function galeria(tema = 'light', ancho = 360, ids = null) {
    const box = caja(tema, ancho);
    box.innerHTML = docs().filter(d => !ids || ids.includes(d.id)).map(d => `<div class="hj" data-doc="${d.id}" style="margin-bottom:16px">${HOJA.hoja({ doc: d })}</div>`).join('');
    return revisa(box);
  }
  function explora(tema = 'light', ancho = 360, desde = 0, n = 99) {
    const box = caja(tema, ancho);
    const pasos = ['icf-lc-discontinuo-1', 'icf-lc-discontinuo-2', 'icf-lc-discontinuo-3'].flatMap(id => EXPLORA[id].pasos.map((p, i) => [`${id} ${i}`, p])).filter(([, p]) => { const q = p.en || p; return q.paras && (q.piezas || q.figura); });
    box.innerHTML = '<div class="explora"></div>';
    const x = box.firstChild; x.style.cssText = 'display:block;height:auto';
    pasos.slice(desde, desde + n).forEach(([id, paso]) => {
      const p = paso.en || paso, s = document.createElement('div');
      s.className = 'xp-stage'; s.style.cssText = 'margin-bottom:18px'; s.dataset.paso = id;
      x.append(s);
      XPD.hoja(s, p, XP.hoja.ini(p), { set() {}, nota() {}, memo: {}, decir() {} });
    });
    return { total: pasos.length, malos: revisa(box) };
  }
  const cierra = () => document.getElementById('__dis')?.remove();
  // Con el panel oculto los relojes del navegador van a un golpe por segundo: estos no se frenan (solo para probar).
  function rapido() {
    if (window.__rapido || !document.hidden) return;
    window.__rapido = true;
    const cola = new Map(), canal = new MessageChannel(); let n = 1e6, activo = false;
    const sigue = () => { if (!activo) { activo = true; canal.port2.postMessage(0); } };
    canal.port1.onmessage = () => {
      const ya = performance.now();
      for (const [id, q] of [...cola]) if (q.t <= ya && cola.delete(id)) try { q.f(...q.a); } catch (e) { console.error(e); }
      activo = false; if (cola.size) sigue();
    };
    window.setTimeout = (f, ms = 0, ...a) => { cola.set(++n, { f, a, t: performance.now() + ms }); sigue(); return n; };
    window.clearTimeout = id => cola.delete(id);
    window.requestAnimationFrame = f => window.setTimeout(() => f(performance.now()), 16);
    window.cancelAnimationFrame = window.clearTimeout;
  }
  async function todos(id) {
    cierra();
    rapido();
    if (!window.__hoja) eval((await (await fetch('tests/robot-hoja.js', { cache: 'reload' })).text()).replace("c.id === 'preuda'", "c.id === 'preicfes'"));
    await esp(100);
    return window.__hoja.todos(id);
  }
  window.__dis = { docs, galeria, explora, todos, revisa, cierra };
})();
