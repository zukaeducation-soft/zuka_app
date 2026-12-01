// Boceto: las figuras de las lecciones de matemáticas dibujadas como a mano, con Rough.js (js/vendor/rough.min.js), y del tamaño
// que merecen. Pedido el 2026-11-30 (spec 2026-11-30-boceto-geometria): primero en Geometría y, al gustar, en todo el componente
// Razonamiento lógico del Preuniversitario y en Matemáticas y Ciencias del Preicfes. BOCETO.on = false vuelve al trazo liso; BOCETO.encuadra = false, al tamaño de antes.
// No cambia ningún juego ni escena: mira los SVG `.xd` de una lección de BOCETO.prefijos y, cada vez que se redibujan,
//  · encuadre (solo en las explicaciones que corren solas): si la figura, sumando todos sus momentos, ocupa poco del lienzo,
//    el viewBox pasa a ser el de la figura, quieto de principio a fin. Los ejercicios no: su espacio vacío es para arrastrar.
//  · trazo: pone encima de cada línea y figura su versión a mano (grupo [data-rb]); la original queda debajo, sin trazo, con su
//    relleno suave y sus toques. Manijas, puntos pequeños y textos no se tocan. La semilla va por pieza: arrastrar no tiembla.
const BOCETO = (() => {
  const B = {
    on: true,
    encuadra: true,
    // Razonamiento lógico del Preuniversitario: sus 17 mundos (la lectura no dibuja figuras).
    prefijos: ['pu-ct-', 'pu-cm-', 'pu-ge-', 'pu-nu-', 'pu-cj-', 'pu-ec-', 'pu-ar-', 'pu-op-', 'pu-lo-', 'pu-gr-', 'pu-cd-', 'pu-se-', 'pu-es-',
      'pu-co-', 'pu-pr-', 'pu-or-', 'pu-pb-',
      'icf-ma-', 'icf-cn-'],   // y Matemáticas y Ciencias del Preicfes (pedidos del 2026-11-30)
    aplica: id => typeof id === 'string' && B.prefijos.some(p => id.startsWith(p)),
    // Opciones de Rough para una pieza: poca aspereza (que no se vea infantil) y vértices exactos (las rectas se encuentran).
    // `z` es el acercamiento del lienzo: el trazo se adelgaza en la misma medida para que en pantalla mida lo de siempre.
    opciones(grosor, semilla, rayas, z = 1) {
      const fina = grosor <= 1.3;   // rejillas, ejes y cotas: apenas a mano, para que no ondulen
      return { roughness: fina ? 0.5 : 1, bowing: fina ? 0.25 : 1, strokeWidth: grosor / z, seed: semilla, preserveVertices: true,
        disableMultiStroke: grosor > 2.6, ...(rayas ? { strokeLineDash: rayas.map(x => x / z) } : {}) };
    },
    semilla(clave) {   // número estable (1 … 2³¹) para una cadena
      let h = 2166136261;
      for (let i = 0; i < clave.length; i++) { h ^= clave.charCodeAt(i); h = Math.imul(h, 16777619); }
      return (h >>> 0) % 2147483646 + 1;
    },
    max: 2.2,
    // Nuevo viewBox para una explicación: la caja de su figura con un margen, centrada, sin acercar más de `max` y sin quedar
    // más alta que 1.15 veces su ancho (en celular el lienzo va a todo el ancho y crecería hacia abajo sin fin).
    marco(vb, caja, max = B.max) {
      if (!caja || !caja.w || !caja.h || !vb.w || !vb.h) return null;
      const pad = Math.max(caja.w, caja.h) * 0.06 + 6;
      let w = Math.max(caja.w + 2 * pad, vb.w / max), h = Math.max(caja.h + 2 * pad, vb.h / max);
      if (h > 1.15 * w) w = h / 1.15;
      if (w >= vb.w * 0.93 && h >= vb.h * 0.93) return null;   // ya llena su lienzo
      const cx = caja.x + caja.w / 2, cy = caja.y + caja.h / 2, r = x => Math.round(x * 10) / 10;
      return { x: r(cx - w / 2), y: r(cy - h / 2), w: r(w), h: r(h), z: Math.min(max, vb.w / w) };
    },
    une: (a, b) => {
      if (!a) return { ...b };
      const x = Math.min(a.x, b.x), y = Math.min(a.y, b.y);
      return { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y };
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

  // Explicaciones por momentos (XPD.dibujo con p.momentos; nadie las toca con el dedo): el lienzo toma la caja de TODOS sus
  // momentos, medida al montar, así la cámara queda quieta toda la explicación y la figura llena el espacio en cualquier
  // pantalla (en computador, js/escritorio.js da el ancho según la forma del viewBox). Los ejercicios y «Tu turno» no cambian.
  const acerca = new WeakMap();   // svg → cuánto se acercó (para que el trazo no engorde)
  function encuadra(svg, p, v0) {
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('opacity', '0'); g.setAttribute('data-rb', '');
    svg.appendChild(g);
    let v = { ...v0 }, u = null;
    for (const m of [{}, ...p.momentos]) {
      v = { ...v, ...(m.v || {}) };
      g.innerHTML = p.dib(v, XPK);
      const b = g.getBBox();
      if (b.width && b.height) u = B.une(u, { x: b.x, y: b.y, w: b.width, h: b.height });
    }
    g.remove();
    const vb = svg.viewBox.baseVal, m = B.marco({ x: vb.x, y: vb.y, w: vb.width, h: vb.height }, u);
    if (!m) return;
    svg.setAttribute('viewBox', `${m.x} ${m.y} ${m.w} ${m.h}`);
    svg.style.maxHeight = 'calc(50 * var(--dvh, 1vh))';
    // En computador el alto llega a 2/5 de la ventana (el tope que js/escritorio.js respeta; allá usa 1/3 para todas).
    svg.style.setProperty('--xp-wz', `min(760px, calc(${Math.round(m.w / m.h * 4000) / 100} * var(--dvh, 1vh)))`);   // css/escritorio.css
    svg.dataset.zoom = Math.round(m.z * 100) / 100;
    acerca.set(svg, m.z);
  }

  function pinta(svg) {
    svg.querySelectorAll('[data-rb]').forEach(n => n.remove());
    svg.querySelectorAll('[data-rb-o]').forEach(n => { n.style.stroke = ''; n.removeAttribute('data-rb-o'); });
    const s = Math.sqrt(acerca.get(svg) || 1);   // el trazo crece con la figura, pero menos
    if (!B.on) return;
    const rc = rough.svg(svg), cuenta = {};
    svg.querySelectorAll(PIEZAS).forEach(el => {
      if (el.closest('.xp-tok, [data-liso], .xlab') || el.classList.contains('xp-halo')) return;   // .xlab: ilustraciones realistas
      if (el.tagName === 'circle' && el.classList.contains('xf') && num(el, 'r') < 7) return;   // puntos: nítidos
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      const trazo = nada(cs.stroke) ? null : cs.stroke, relleno = el.classList.contains('xf') && !nada(cs.fill) ? cs.fill : null;
      if (!trazo) return;   // relleno sin borde (fondos, puntos grandes): se queda liso
      const clave = `${el.tagName}.${el.getAttribute('class')}`, k = (cuenta[clave] = (cuenta[clave] || 0) + 1);
      const grosor = parseFloat(cs.strokeWidth) || 1.6, rayas = cs.strokeDasharray !== 'none' ? cs.strokeDasharray.split(/[ ,]+/).map(parseFloat) : null;
      const o = B.opciones(grosor, B.semilla(`${clave}#${k}`), rayas, s), g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('data-rb', ''); g.setAttribute('aria-hidden', 'true'); g.style.pointerEvents = 'none';
      // Rayado a mano sobre las zonas teñidas (no sobre las de fondo de tarjeta), en el color del borde; casi sin temblor, para
      // que no se salga de la figura.
      if (relleno && /\/ 0?\.\d+\)$|rgba\(/.test(relleno) && el.tagName !== 'line') {
        const r = forma(rc, el, { ...o, roughness: Math.min(o.roughness, 0.5), bowing: 0.3, stroke: 'none', fill: trazo, fillStyle: 'hachure', hachureGap: 6 / s, hachureAngle: -41, fillWeight: 0.9 / s });
        r.setAttribute('opacity', '0.45'); g.appendChild(r);
      }
      g.appendChild(forma(rc, el, { ...o, stroke: trazo, fill: undefined }));
      el.setAttribute('data-rb-o', ''); el.style.stroke = 'transparent';
      el.after(g);
    });
  }

  let obs = null;
  const vivo = svg => { const l = svg.closest('.lesson[data-leccion]'); return !!l && B.aplica(l.dataset.leccion); };
  const liso = svg => typeof VIVA !== 'undefined' && VIVA.vivo(svg);   // las explicaciones vivas van de trazo plano
  const procesa = svg => { if (vivo(svg) && !liso(svg)) { try { pinta(svg); } catch (e) { /* sin boceto: queda el dibujo de siempre */ } } };
  const todos = () => { document.querySelectorAll('.lesson[data-leccion] svg.xd').forEach(procesa); obs?.takeRecords(); };
  function mira(recs) {
    const por = new Set();
    for (const r of recs) {
      const t = r.target.nodeType === 1 ? r.target : r.target.parentNode;
      if (!t || t.closest?.('[data-rb]')) continue;
      if (r.type === 'childList' && [...r.addedNodes, ...r.removedNodes].every(n => n.nodeType === 1 && n.hasAttribute?.('data-rb'))) continue;
      const svg = t.tagName === 'svg' && t.classList.contains('xd') ? t : t.closest?.('svg.xd');
      if (svg) por.add(svg); else t.querySelectorAll?.('svg.xd').forEach(s => por.add(s));
    }
    por.forEach(procesa);
    obs.takeRecords();   // lo que acaba de poner el boceto no vuelve a disparar
  }
  function arranca() {
    if (typeof rough === 'undefined' || obs) return;
    const ov = document.getElementById('overlay');
    if (!ov) return;
    obs = new MutationObserver(mira);
    obs.observe(ov, { childList: true, subtree: true, attributes: true,
      attributeFilter: ['points', 'd', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'x', 'y', 'width', 'height', 'class'] });
    new MutationObserver(todos).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    let t = 0;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(todos, 150); });
  }
  if (typeof XPD !== 'undefined' && XPD.dibujo) {
    const dib0 = XPD.dibujo;
    XPD.dibujo = (stage, p, st, api) => {
      const r = dib0(stage, p, st, api), svg = stage.querySelector?.('svg.xd');
      if (p.momentos && svg && vivo(svg)) { try { if (B.encuadra) encuadra(svg, p, st.v); obs?.takeRecords(); procesa(svg); obs?.takeRecords(); } catch (e) { /* sin encuadre */ } }
      return r;
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca); else arranca();
  B.pinta = pinta;
  return B;
})();
