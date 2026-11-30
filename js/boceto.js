// Boceto: las figuras de las lecciones de Geometría dibujadas como a mano, con Rough.js (js/vendor/rough.min.js). Ensayo pedido
// el 2026-11-30 (spec 2026-11-30-boceto-geometria): si no gusta, BOCETO.on = false lo apaga y todo vuelve al trazo liso.
// No cambia ningún juego ni escena: mira los SVG `.xd` de una lección de BOCETO.prefijos y, cada vez que se redibujan, pone encima
// de cada línea y figura su versión a mano (grupo [data-rb]). La original queda debajo, sin trazo, para conservar su relleno suave
// y sus toques. Las manijas, los puntos pequeños y los textos no se tocan. La semilla va por pieza: arrastrar no hace temblar.
const BOCETO = (() => {
  const B = {
    on: true,
    prefijos: ['pu-ge-'],   // Geometría del Preuniversitario
    aplica: id => B.on && typeof id === 'string' && B.prefijos.some(p => id.startsWith(p)),
    // Opciones de Rough para una pieza: poca aspereza (que no se vea infantil) y vértices exactos (las rectas se encuentran).
    opciones(grosor, semilla, rayas) {
      return { roughness: 1, bowing: 1, strokeWidth: grosor, seed: semilla, preserveVertices: true,
        disableMultiStroke: grosor > 2.6, ...(rayas ? { strokeLineDash: rayas } : {}) };
    },
    semilla(clave) {   // número estable (1 … 2³¹) para una cadena
      let h = 2166136261;
      for (let i = 0; i < clave.length; i++) { h ^= clave.charCodeAt(i); h = Math.imul(h, 16777619); }
      return (h >>> 0) % 2147483646 + 1;
    },
  };
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return B;

  const PIEZAS = 'line.xl, polyline.xl, path.xl, circle.xl, path.xf, polygon.xf, rect.xf, circle.xf';
  const nada = c => !c || c === 'none' || /^(transparent|rgba\(0, 0, 0, 0\))$/.test(c) || / \/ 0\)$/.test(c);
  const num = (el, a) => +el.getAttribute(a) || 0;

  function forma(rc, el, o) {
    switch (el.tagName) {
      case 'line': return rc.line(num(el, 'x1'), num(el, 'y1'), num(el, 'x2'), num(el, 'y2'), o);
      case 'polyline': return rc.linearPath(puntos(el), o);
      case 'polygon': return rc.polygon(puntos(el), o);
      case 'rect': return rc.rectangle(num(el, 'x'), num(el, 'y'), num(el, 'width'), num(el, 'height'), o);
      case 'circle': return rc.circle(num(el, 'cx'), num(el, 'cy'), 2 * num(el, 'r'), o);
      default: return rc.path(el.getAttribute('d') || '', o);
    }
  }
  const puntos = el => (el.getAttribute('points') || '').trim().split(/\s+/).map(q => q.split(',').map(Number));

  function pinta(svg) {
    svg.querySelectorAll('[data-rb]').forEach(n => n.remove());
    svg.querySelectorAll('[data-rb-o]').forEach(n => { n.style.stroke = ''; n.removeAttribute('data-rb-o'); });
    const rc = rough.svg(svg), cuenta = {};
    svg.querySelectorAll(PIEZAS).forEach(el => {
      if (el.closest('.xp-tok, [data-liso]') || el.classList.contains('xp-halo')) return;
      if (el.tagName === 'circle' && el.classList.contains('xf') && num(el, 'r') < 7) return;   // puntos: nítidos
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      const trazo = nada(cs.stroke) ? null : cs.stroke, relleno = el.classList.contains('xf') && !nada(cs.fill) ? cs.fill : null;
      if (!trazo && !relleno) return;
      const clave = `${el.tagName}.${el.getAttribute('class')}`, k = (cuenta[clave] = (cuenta[clave] || 0) + 1);
      const grosor = parseFloat(cs.strokeWidth) || 1.6, rayas = cs.strokeDasharray !== 'none' ? cs.strokeDasharray.split(/[ ,]+/).map(parseFloat) : null;
      const o = B.opciones(grosor, B.semilla(`${clave}#${k}`), rayas), g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('data-rb', ''); g.setAttribute('aria-hidden', 'true'); g.style.pointerEvents = 'none';
      // Rayado a mano sobre las zonas teñidas (no sobre las de fondo de tarjeta), en el color del borde.
      const tenue = relleno && trazo && /\/ 0?\.\d+\)$|rgba\(/.test(relleno) && el.tagName !== 'line';
      if (tenue) {
        const r = forma(rc, el, { ...o, stroke: 'none', fill: trazo, fillStyle: 'hachure', hachureGap: 6, hachureAngle: -41, fillWeight: 0.9 });
        r.setAttribute('opacity', '0.45'); g.appendChild(r);
      }
      if (trazo) g.appendChild(forma(rc, el, { ...o, stroke: trazo, fill: undefined }));
      if (!trazo && relleno) return;   // relleno sin borde (fondos, puntos grandes): se queda liso
      el.setAttribute('data-rb-o', ''); el.style.stroke = 'transparent';
      el.after(g);
    });
  }

  let obs = null;
  const vivo = svg => { const l = svg.closest('.lesson[data-leccion]'); return !!l && B.aplica(l.dataset.leccion); };
  const todos = () => document.querySelectorAll('.lesson[data-leccion] svg.xd').forEach(s => { if (vivo(s)) pinta(s); });
  function mira(recs) {
    const por = new Set();
    for (const r of recs) {
      const t = r.target.nodeType === 1 ? r.target : r.target.parentNode;
      if (!t || t.closest?.('[data-rb]')) continue;
      if (r.type === 'childList' && [...r.addedNodes, ...r.removedNodes].every(n => n.nodeType === 1 && n.hasAttribute?.('data-rb'))) continue;
      const svg = t.tagName === 'svg' && t.classList.contains('xd') ? t : t.closest?.('svg.xd');
      if (svg) por.add(svg); else t.querySelectorAll?.('svg.xd').forEach(s => por.add(s));
    }
    por.forEach(s => { if (vivo(s)) { try { pinta(s); } catch (e) { /* sin boceto: queda el trazo liso */ } } });
    obs.takeRecords();   // lo que acaba de poner el boceto no vuelve a disparar
  }
  function arranca() {
    if (typeof rough === 'undefined' || obs) return;
    const ov = document.getElementById('overlay');
    if (!ov) return;
    obs = new MutationObserver(mira);
    obs.observe(ov, { childList: true, subtree: true, attributes: true,
      attributeFilter: ['points', 'd', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'x', 'y', 'width', 'height', 'class'] });
    new MutationObserver(() => { if (obs) { todos(); obs.takeRecords(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca); else arranca();
  B.pinta = pinta;
  return B;
})();
