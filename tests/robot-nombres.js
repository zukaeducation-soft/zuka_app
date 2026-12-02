// Robot de nombres completos (pedido del 2026-12-01): en la página, eval del archivo y `__nombres.mira()` revisa que ningún
// nombre de curso, mundo o lección que esté en pantalla se parta a mitad de palabra ni se corte con puntos suspensivos.
// Devuelve una lista vacía si todo cabe. Para un texto: cada palabra debe caber entera en el ancho de su caja.
(() => {
  const SEL = '.hm .hc-body b, .hk-title, .wnode-label, .node-label, .course-head h1, .home-head h1, .mc-row b, .comp-body b, .cm-t b, .world-body h2';
  const lienzo = document.createElement('canvas').getContext('2d');
  function mira(raiz = document.querySelector('#app') || document.body) {
    const mal = [];
    for (const el of raiz.querySelectorAll(SEL)) {
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
      const cs = getComputedStyle(el), ancho = el.clientWidth || r.width;
      lienzo.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const esp = parseFloat(cs.letterSpacing) || 0;
      // solo el texto propio (un rótulo pequeño dentro, como «Mundo 1 · 0/5», se mide aparte con su letra)
      const texto = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join(' ').trim() || el.textContent.trim();
      for (const palabra of texto.split(/\s+/)) {
        const w = lienzo.measureText(palabra).width + esp * palabra.length;
        if (w > ancho + 0.5) mal.push({ el: el.className || el.tagName, palabra, mide: Math.round(w), cabe: Math.round(ancho), texto: texto.slice(0, 40) });
      }
      if (el.scrollWidth > el.clientWidth + 1 && cs.overflow !== 'visible') mal.push({ el: el.className || el.tagName, cortado: true, texto: texto.slice(0, 40) });
    }
    return mal;
  }
  window.__nombres = { mira };
})();
