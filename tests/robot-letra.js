// Robot de letra pequeña (spec 2026-12-28-diseno-como-la-portada): lista los textos visibles que se ven a menos de 12 px reales,
// contando la escala de computador (zoom 0.8 en body). En la página: eval del archivo y `__letra.mira()`; debe quedar vacío.
(() => {
  const MIN = 11.9;
  function mira(raiz = document.body) {
    const out = {}, w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const t = n.nodeValue.trim(), el = n.parentElement;
      if (!t || !el || el.closest('svg, canvas, .katex, #landing, #boot, .hm-sr')) continue;
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (r.width < 2 || r.height < 2 || cs.visibility === 'hidden') continue;
      let z = 1; for (let e = el; e; e = e.parentElement) z *= +getComputedStyle(e).zoom || 1;
      const px = parseFloat(cs.fontSize) * z; if (px >= MIN) continue;
      const pa = el.parentElement, id = e => e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).join('.') : '');
      const k = `${id(pa)} > ${id(el)} · ${px.toFixed(1)} px`; (out[k] ||= t.slice(0, 24));
    }
    return Object.entries(out).map(([k, t]) => `${k} «${t}»`);
  }
  window.__letra = { mira };
})();
