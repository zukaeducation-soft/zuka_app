// Explicaciones vivas (spec 2026-11-30-explicaciones-vivas): en matemáticas y ciencias los dibujos se ven y se
// mueven como los laboratorios virtuales.
//   VIVA  el motor: en vez de borrar y volver a pintar un dibujo, cambia solo lo que cambió; las piezas nuevas entran (las líneas
//         se trazan, las figuras crecen, el texto sube) y las que sobran se desvanecen. Así los halos y el movimiento continuo
//         (clases xv-*) no se reinician en cada cuadro. Las escenas lo usan solas: no hay que llamarlo.
//   VV    piezas planas para dibujar escenas nuevas junto a las de XPK (son cadenas de SVG; ancho de lienzo 340).
// Va después de explora-escenas.js y explora-lab.js.
const VIVA = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  const V = {
    prefijos: ['icf-ma-', 'icf-cn-', 'alg-', 'ari-', 'trig-', 'geo-', 'euc-', 'int-', 'lin-',
      'pu-ct-', 'pu-cm-', 'pu-ge-', 'pu-nu-', 'pu-cj-', 'pu-ec-', 'pu-ar-', 'pu-op-', 'pu-lo-', 'pu-gr-', 'pu-cd-', 'pu-se-', 'pu-es-', 'pu-co-', 'pu-pr-', 'pu-or-', 'pu-pb-'],
    aplica: id => typeof id === 'string' && V.prefijos.some(p => id.startsWith(p)),
    // Para cada pieza nueva, la vieja que se conserva (o −1): en orden, buscando la primera de la misma clave algo más adelante.
    empareja(viejas, nuevas, ventana = 16) {
      let j = 0;
      return nuevas.map(c => {
        for (let k = j; k < Math.min(viejas.length, j + ventana); k++) if (viejas[k] === c) { j = k + 1; return k; }
        return -1;
      });
    },
    // El texto sin sus cifras: si solo cambia un número (a mitad de un recorrido) no se vuelve a anunciar.
    esqueleto: t => String(t).replace(/[−-]?\d+(?:[.,]\d+)?/g, '#'),
  };
  if (typeof document === 'undefined') return V;

  const quieto = () => typeof xpStill === 'function' && xpStill();
  const clave = el => `${el.tagName}.${el.getAttribute('class') || ''}.${el.getAttribute('data-casa') ?? ''}.${el.getAttribute('data-slot') ?? ''}.${el.getAttribute('data-xk') ?? ''}`;   // data-xk: el nombre de una figura, para no confundirla con otra
  const vivas = el => [...el.children].filter(n => !n.hasAttribute('data-xv-sale'));
  const FIJAS = /^(defs|clipPath|style|title)$/;

  // Una pieza entra: `i` es su turno dentro de lo que apareció a la vez.
  function entra(el, turno) {
    if (FIJAS.test(el.tagName) || !el.animate) return turno;
    if (/\bdrag\b/.test(el.getAttribute('class') || '')) return turno;   // la ficha que va en el dedo no «nace»
    if (el.hasAttribute('data-bio')) {   // una ilustración de BIO (un ser vivo) entra entera, no pieza por pieza
      el.setAttribute('data-xv', '');
      const a = el.animate([{ opacity: 0, scale: '0.7' }, { opacity: 1, scale: '1' }], { duration: 420, delay: Math.min(turno * 26, 620), easing: 'cubic-bezier(.3,1.3,.5,1)', fill: 'backwards' });
      a.onfinish = () => el.removeAttribute('data-xv');
      return turno + 1;
    }
    if (el.tagName === 'g') { for (const h of el.children) turno = entra(h, turno); return turno; }
    const delay = Math.min(turno * 26, 620), cls = el.getAttribute('class') || '';
    const trazo = /^(line|path|polyline)$/.test(el.tagName) && /\bxl\b/.test(cls) && !/\b(d|xv-fluye)\b/.test(cls) && !el.hasAttribute('stroke-dasharray');
    let largo = 0;
    if (trazo) { try { largo = el.getTotalLength(); } catch (e) { largo = 0; } }
    if (largo > 12) el.animate([{ strokeDasharray: `${largo} ${largo}`, strokeDashoffset: largo }, { strokeDasharray: `${largo} ${largo}`, strokeDashoffset: 0 }], { duration: 560, delay, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' });
    else if (el.tagName === 'text') el.animate([{ opacity: 0, translate: '0px 7px' }, { opacity: 1, translate: '0px 0px' }], { duration: 380, delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
    else if (el.hasAttribute('transform') || /\bxv-/.test(cls)) el.animate([{ opacity: 0 }, { opacity: getComputedStyle(el).opacity || 1 }], { duration: 360, delay, fill: 'backwards' });
    else {
      el.setAttribute('data-xv', '');   // css: crece desde su centro
      const a = el.animate([{ opacity: 0, scale: '0.55' }, { opacity: 1, scale: '1' }], { duration: 430, delay, easing: 'cubic-bezier(.3,1.45,.5,1)', fill: 'backwards' });
      a.onfinish = () => el.removeAttribute('data-xv');
    }
    return turno + 1;
  }

  function sale(el) {
    if (FIJAS.test(el.tagName) || !el.animate || quieto() || /\bdrag\b/.test(el.getAttribute('class') || '')) return el.remove();
    el.setAttribute('data-xv-sale', '');
    el.style.pointerEvents = 'none';
    const a = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
    a.onfinish = a.oncancel = () => el.remove();
  }

  // Pone en `viejo` (que está en pantalla) lo que dice `nuevo`, pieza por pieza.
  function morph(viejo, nuevo, turno) {
    const a = vivas(viejo), b = [...nuevo.children], de = V.empareja(a.map(clave), b.map(clave)), usadas = new Set(de);
    a.forEach((el, k) => { if (!usadas.has(k)) sale(el); });
    let ancla = null;   // se recorre de atrás hacia adelante: cada nueva entra antes de la que le sigue
    const nuevas = [];
    for (let i = b.length - 1; i >= 0; i--) {
      if (de[i] < 0) { viejo.insertBefore(b[i], ancla); nuevas.unshift(b[i]); ancla = b[i]; continue; }
      const el = a[de[i]];
      ancla = el;
      turno = parcha(el, b[i], turno);
    }
    if (!quieto()) for (const el of nuevas) turno = entra(el, turno);
    return turno;
  }

  function parcha(el, de, turno) {
    for (const { name, value } of [...de.attributes]) if (el.getAttribute(name) !== value) el.setAttribute(name, value);
    for (const { name } of [...el.attributes]) if (!de.hasAttribute(name) && name !== 'data-xv') el.removeAttribute(name);
    if (/^(text|tspan|style|defs|clipPath)$/.test(el.tagName)) {
      if (el.innerHTML !== de.innerHTML) {
        const antes = V.esqueleto(el.textContent);
        el.innerHTML = de.innerHTML;
        if (el.tagName === 'text' && antes !== V.esqueleto(el.textContent) && el.animate && !quieto()) el.animate([{ opacity: 0.1 }, { opacity: 1 }], { duration: 300 });
      }
      return turno;
    }
    return morph(el, de, turno);
  }

  V.vivo = svg => { const l = svg.closest?.('.lesson[data-leccion]'); return !!l && V.aplica(l.dataset.leccion); };
  // Devuelve false si el dibujo no es de una lección viva (entonces se pinta como siempre).
  V.pinta = (svg, h) => {
    if (!V.vivo(svg)) return false;
    try {
      const caja = document.createElementNS(NS, 'svg');
      caja.innerHTML = h;
      morph(svg, caja, 0);
    } catch (e) { svg.innerHTML = h; }
    return true;
  };
  return V;
})();

// ------------------------------------------------------------------------------------------------------------ piezas
const VV = (() => {
  const n = x => Math.round(x * 100) / 100;
  const largoDe = s => String(s).replace(/<[^>]+>/g, '').length;
  const azar = k => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };   // fijo: no tiembla al repintar
  const P = {
    // Flecha; o: { fluye } hace correr el trazo.
    flecha(x1, y1, x2, y2, cls = 'la', o = {}) {
      if (Math.hypot(x2 - x1, y2 - y1) < 3) return '';
      const a = Math.atan2(y2 - y1, x2 - x1), q = d => `${n(x2 - 9 * Math.cos(a + d))} ${n(y2 - 9 * Math.sin(a + d))}`;
      return `<line class="xl ${cls}${o.fluye ? ' xv-fluye' : ''}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/><path class="xl ${cls}" d="M${q(0.45)} L${n(x2)} ${n(y2)} L${q(-0.45)}"/>`;
    },
    // Ejes de una gráfica con esquina inferior izquierda en (x, y), de w × h. o: { xmax, ymax, xmin, ymin, xl, yl, xp, yp (cada cuánto marca) }.
    // Devuelve { h: el dibujo, px(v), py(v) }.
    ejes(x, y, w, h, o = {}) {
      const x0 = o.xmin || 0, y0 = o.ymin || 0, x1 = o.xmax ?? 10, y1 = o.ymax ?? 10;
      const px = v => n(x + (v - x0) / (x1 - x0) * w), py = v => n(y - (v - y0) / (y1 - y0) * h);
      let s = '';
      if (o.yp) for (let v = y0 + o.yp; v <= y1 + 1e-9; v += o.yp) s += `<line class="xl ls" x1="${n(x)}" y1="${py(v)}" x2="${n(x + w)}" y2="${py(v)}"/><text class="xt s tm" x="${n(x - 6)}" y="${n(py(v) + 4)}" style="text-anchor:end">${n(v)}</text>`;
      if (o.xp) for (let v = x0 + o.xp; v <= x1 + 1e-9; v += o.xp) s += `<line class="xl lm" x1="${px(v)}" y1="${n(y)}" x2="${px(v)}" y2="${n(y + 4)}"/><text class="xt s tm" x="${px(v)}" y="${n(y + 18)}" style="text-anchor:middle">${n(v)}</text>`;
      s += `<line class="xl lm" x1="${n(x)}" y1="${n(y)}" x2="${n(x + w + 6)}" y2="${n(y)}"/><line class="xl lm" x1="${n(x)}" y1="${n(y)}" x2="${n(x)}" y2="${n(y - h - 6)}"/>`;
      if (o.xl) s += `<text class="xt s tm" x="${n(x + w + 6)}" y="${n(y + (o.xp ? 32 : 18))}" style="text-anchor:end">${o.xl}</text>`;
      if (o.yl) s += `<text class="xt s tm" x="${n(x - 2)}" y="${n(y - h - 14)}" style="text-anchor:start">${o.yl}</text>`;
      return { h: s, px, py };
    },
    curva: (pts, cls = 'la gr') => (pts.length < 2 ? '' : `<polyline class="xl ${cls}" points="${pts.map(q => `${n(q[0])},${n(q[1])}`).join(' ')}"/>`),
    // Punto que late (lo que está pasando ahora). tono: 'fA' hielo, 'fG' oro, 'fF' naranja.
    punto: (x, y, tono = 'fA', r = 5.5) => `<circle class="xf fn xv-late" cx="${n(x)}" cy="${n(y)}" r="${n(r + 5)}" style="stroke:var(--c-ink);opacity:.35"/><circle class="xf ${tono}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`,
    // Número grande en vivo con su unidad.
    num: (x, y, v, unidad = '', cls = 'ta', a = 'middle') => `<text class="xt B ${cls}" x="${n(x)}" y="${n(y)}" style="text-anchor:${a}">${v}${unidad ? `<tspan class="xt s tm" dx="4">${unidad}</tspan>` : ''}</text>`,
    // Barra horizontal que se llena (f de 0 a 1), con su rótulo a la izquierda arriba y el valor a la derecha.
    barra(x, y, w, h, f, tono = 'fA', rot = '', valor = '') {
      const k = Math.max(0, Math.min(1, f));
      return `<rect class="xf fc" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(h / 2)}"/>` +
        `<rect class="xf ${tono}" x="${n(x)}" y="${n(y)}" width="${n(Math.max(h * (k > 0), w * k))}" height="${n(h)}" rx="${n(h / 2)}" opacity="${k > 0 ? 1 : 0}"/>` +
        (rot ? `<text class="xt s tm" x="${n(x + 2)}" y="${n(y - 7)}" style="text-anchor:start">${rot}</text>` : '') +
        (valor !== '' ? `<text class="xt s" x="${n(x + w - 2)}" y="${n(y - 7)}" style="text-anchor:end">${valor}</text>` : '');
    },
    // Suelo: una línea con rayitas.
    suelo(y, x1 = 14, x2 = 326) {
      let s = `<line class="xl lm" x1="${n(x1)}" y1="${n(y)}" x2="${n(x2)}" y2="${n(y)}"/>`;
      for (let x = x1 + 8; x < x2 - 4; x += 18) s += `<line class="xl ls" x1="${n(x)}" y1="${n(y + 2)}" x2="${n(x - 7)}" y2="${n(y + 9)}"/>`;
      return s;
    },
    // Carro visto de lado, apoyado en (x = centro, y = suelo). o: { w, tono, rueda (grados) }.
    carro(x, y, o = {}) {
      const w = o.w || 58, t = o.tono || 'fa', g = o.rueda || 0, r = w * 0.13;
      const rueda = cx => `<circle class="xf fc" cx="${n(cx)}" cy="${n(y - r)}" r="${n(r)}" style="stroke:var(--ink)"/><line class="xl" x1="${n(cx - r * Math.cos(g * Math.PI / 180))}" y1="${n(y - r - r * Math.sin(g * Math.PI / 180))}" x2="${n(cx + r * Math.cos(g * Math.PI / 180))}" y2="${n(y - r + r * Math.sin(g * Math.PI / 180))}"/>`;
      return `<path class="xf ${t}" d="M${n(x - w / 2)} ${n(y - r)} L${n(x - w / 2)} ${n(y - r - w * 0.2)} L${n(x - w * 0.24)} ${n(y - r - w * 0.22)} L${n(x - w * 0.12)} ${n(y - r - w * 0.4)} L${n(x + w * 0.2)} ${n(y - r - w * 0.4)} L${n(x + w * 0.32)} ${n(y - r - w * 0.22)} L${n(x + w / 2)} ${n(y - r - w * 0.17)} L${n(x + w / 2)} ${n(y - r)} Z"/>` + rueda(x - w * 0.28) + rueda(x + w * 0.28);
    },
    bloque: (x, y, w, h, rot = '', tono = 'fa') => `<rect class="xf ${tono}" x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" rx="7"/>` + (rot !== '' ? `<text class="xt" x="${n(x)}" y="${n(y - h / 2 + 5)}" style="text-anchor:middle">${rot}</text>` : ''),
    bola: (x, y, r = 12, tono = 'fa', rot = '') => `<circle class="xf ${tono}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>` + (rot !== '' ? `<text class="xt s" x="${n(x)}" y="${n(y + 4)}" style="text-anchor:middle">${rot}</text>` : ''),
    // Etiqueta redondeada del tamaño de su texto, centrada en (x, y).
    chip(x, y, s, tono = 'fc', cls = '') {
      const w = Math.max(30, largoDe(s) * 7.4 + 18);
      return `<rect class="xf ${tono}" x="${n(x - w / 2)}" y="${n(y - 13)}" width="${n(w)}" height="26" rx="13"/><text class="xt s ${cls}" x="${n(x)}" y="${n(y + 4)}" style="text-anchor:middle">${s}</text>`;
    },
    // Tarjeta con un título corto y hasta tres renglones cortos. (x, y) = esquina superior izquierda.
    tarjeta(x, y, w, titulo, lineas = [], tono = 'fc') {
      const h = 30 + lineas.length * 18;
      return `<rect class="xf ${tono}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="12"/><text class="xt" x="${n(x + w / 2)}" y="${n(y + 21)}" style="text-anchor:middle">${titulo}</text>` +
        lineas.map((l, i) => `<text class="xt s tm" x="${n(x + w / 2)}" y="${n(y + 40 + i * 18)}" style="text-anchor:middle">${l}</text>`).join('');
    },
    // Nodo de un diagrama (círculo con texto dentro o debajo).
    nodo(x, y, r, s = '', tono = 'fa', abajo = '') {
      return `<circle class="xf ${tono}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>` + (s !== '' ? `<text class="xt" x="${n(x)}" y="${n(y + 5)}" style="text-anchor:middle">${s}</text>` : '') +
        (abajo ? `<text class="xt s tm" x="${n(x)}" y="${n(y + r + 16)}" style="text-anchor:middle">${abajo}</text>` : '');
    },
    // Flecha entre dos nodos: sale del borde de uno y llega al borde del otro (r1, r2 = sus radios).
    arista(a, b, r1 = 20, r2 = 20, cls = 'la', o = {}) {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d <= r1 + r2 + 6) return '';
      const ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d;
      return P.flecha(a[0] + ux * (r1 + 3), a[1] + uy * (r1 + 3), b[0] - ux * (r2 + 3), b[1] - uy * (r2 + 3), cls, o);
    },
    // Partículas que se mueven solas dentro de la caja. o: { tono, r, t (segundos de ida), a (cuánto se mueven), semilla }.
    particulas(x, y, w, h, cuantas, o = {}) {
      const r = o.r || 5, t = o.t || 1.6, a = o.a ?? 18, sem = o.semilla || 1, tono = o.tono || 'fa';
      const cols = Math.max(1, Math.ceil(Math.sqrt(cuantas * w / Math.max(1, h)))), filas = Math.max(1, Math.ceil(cuantas / cols));
      let s = '';
      for (let i = 0; i < Math.round(cuantas); i++) {
        const cx = x + r + (w - 2 * r) * ((i % cols) + 0.2 + 0.6 * azar(i + sem)) / cols;
        const cy = y + r + (h - 2 * r) * (Math.floor(i / cols) + 0.2 + 0.6 * azar(i * 3 + sem)) / filas;
        const mx = Math.max(x + r - cx, Math.min(x + w - r - cx, (azar(i * 7 + sem) - 0.5) * 2 * a));
        const my = Math.max(y + r - cy, Math.min(y + h - r - cy, (azar(i * 11 + sem) - 0.5) * 2 * a));
        s += `<circle class="xf ${tono} xv-p" cx="${n(cx)}" cy="${n(cy)}" r="${r}" style="--dx:${n(mx)}px;--dy:${n(my)}px;--t:${n(t * (0.7 + 0.6 * azar(i * 5 + sem)))}s;--xd:${n(-t * azar(i * 13 + sem))}s"/>`;
      }
      return s;
    },
    // Una persona de medio cuerpo, centrada en (x, y), con su nombre debajo. fantasma: no está (contorno punteado).
    persona(x, y, nombre = '', tono = 'fa', fantasma = false) {
      const t = fantasma ? 'fn d' : tono;
      return `<circle class="xf ${t}" cx="${n(x)}" cy="${n(y - 14)}" r="8"/><path class="xf ${t}" d="M${n(x - 15)} ${n(y + 9)} C${n(x - 15)} ${n(y - 9)} ${n(x + 15)} ${n(y - 9)} ${n(x + 15)} ${n(y + 9)} Z"/>` +
        (nombre !== '' ? `<text class="xt s${fantasma ? ' tm' : ''}" x="${n(x)}" y="${n(y + 25)}" style="text-anchor:middle">${nombre}</text>` : '');
    },
    // Dónde va algo que camina por unos puestos: s = −1 en su banca, 0 en puestos[0], 1.5 a medio camino entre el 1 y el 2.
    camino(s, banca, puestos) {
      const ult = puestos.length - 1, k = Math.max(-1, Math.min(ult, s)), i = Math.floor(k), f = k - i;
      const a = i < 0 ? banca : puestos[i], b = puestos[Math.min(ult, i + 1)];
      return [n(a[0] + (b[0] - a[0]) * f), n(a[1] + (b[1] - a[1]) * f)];
    },
    // Onda desde x hasta x + w alrededor de y. fase en vueltas (anímala con un valor de `v`).
    onda(x, y, w, amp, lambda, fase = 0, cls = 'la gr') {
      const pts = [], paso = Math.max(2, lambda / 16);
      for (let k = 0; k <= w + 0.01; k += paso) pts.push([x + k, y - amp * Math.sin(2 * Math.PI * (k / lambda - fase))]);
      return P.curva(pts, cls);
    },
  };
  return P;
})();
