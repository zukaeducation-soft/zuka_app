// Piezas de tablero tipo Power BI (spec 2026-11-30-tableros-bi): cifras con tendencia, gráficas de área y anillo, rankings, calor por
// semana y filtros segmentados. Solo construyen texto (HTML y SVG) y colocan el globo de cada dato; no guardan nada ni llaman a la red.
// Va antes de admin/panel.js y de instituciones/portal/gestor.js. Las pruebas lo cargan en Node (tests/bi.test.js).
const biEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const BI_COL = ['#2f7cf6', '#0f9960', '#7a5af8', '#c77700', '#d0387f', '#0891b2'];
// Cambio frente al periodo anterior, en porcentaje. null si no hay base.
const biCambio = (a, b) => (b ? Math.round(100 * (a - b) / b) : null);
// Insignia de tendencia: ▲ verde si sube, ▼ si baja, = si no cambia. Sin base no pinta nada.
function biDelta(a, b, nota = 'que antes') {
  const c = biCambio(a, b); if (c == null) return '';
  return `<em class="bi-d ${c > 0 ? 'up' : c < 0 ? 'dn' : ''}">${c > 0 ? '▲' : c < 0 ? '▼' : '='} ${Math.abs(c)} %<span class="pn-sr"> ${nota}</span></em>`;
}
// Línea de tendencia de una cifra: v son números (null cuenta como 0).
function biSpark(v, col = 'var(--brand)') {
  const xs = (v || []).map(x => x ?? 0); if (xs.length < 2) return '';
  const m = Math.max(1, ...xs), n = xs.length - 1, pts = xs.map((y, i) => `${(100 * i / n).toFixed(1)} ${(30 - 26 * y / m).toFixed(1)}`);
  return `<svg class="bi-spark" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true" style="--sc:${col}"><path class="a" d="M0 30 L${pts.join(' L')} L100 30Z"/><path class="l" d="M${pts.join(' L')}"/></svg>`;
}
// Cifra de arriba: título, valor grande, tendencia y una línea de tendencia opcional. spark: lista de números.
function biKpi({ t, v, sub = '', d = '', spark = null, col = 'var(--brand)', ir = '' }) {
  const cuerpo = `<span class="bi-kt">${biEsc(t)}</span><b>${v}</b><span class="bi-ks">${d}${sub ? `<small>${sub}</small>` : ''}</span>${spark ? biSpark(spark, col) : ''}`;
  return ir ? `<a class="bi-kpi" href="${ir}" style="--kc:${col}">${cuerpo}</a>` : `<div class="bi-kpi" style="--kc:${col}">${cuerpo}</div>`;
}
// Gráfica de área. s: [{ k: 'rótulo del eje', v: número, t: 'texto del globo' }]. Cada columna lleva el globo; biWire lo muestra.
function biArea(s, { w = 640, h = 220, col = '#2f7cf6', fmt = v => Math.round(v), eje = 4 } = {}) {
  const n = s.length, max = Math.max(1, ...s.map(x => x.v || 0)), L = 40, B = 26, T = 10, R = 8;
  const X = i => L + (w - L - R) * (n === 1 ? .5 : i / (n - 1)), Y = v => T + (h - T - B) * (1 - v / max);
  const linea = s.map((x, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(x.v || 0).toFixed(1)}`).join('');
  const grid = Array.from({ length: eje + 1 }, (_, k) => { const v = max * k / eje; return `<path class="g" d="M${L} ${Y(v).toFixed(1)}H${w - R}"/><text class="y" x="${L - 8}" y="${(Y(v) + 4).toFixed(1)}">${fmt(v)}</text>`; }).join('');
  const cada = Math.max(1, Math.ceil(n / 8)), rotulos = s.map((x, i) => (i % cada === 0 || i === n - 1 ? `<text class="x" x="${X(i).toFixed(1)}" y="${h - 6}">${biEsc(x.k)}</text>` : '')).join('');
  const colum = (w - L - R) / Math.max(1, n - 1 || 1);
  return `<svg class="bi-area" viewBox="0 0 ${w} ${h}" role="img" aria-label="Gráfica de área. Pasa el puntero o usa las flechas para leer cada día" style="--ac:${col}">${grid}${rotulos}<path class="ar" d="${linea}L${X(n - 1).toFixed(1)} ${Y(0)}L${X(0).toFixed(1)} ${Y(0)}Z"/><path class="ln" d="${linea}"/><line class="cur" y1="${T}" y2="${h - B}" hidden/><circle class="dot" r="4.5" hidden/>${s.map((x, i) => `<rect class="hit" data-i="${i}" x="${(X(i) - colum / 2).toFixed(1)}" y="0" width="${colum.toFixed(1)}" height="${h}" data-tip="${biEsc(x.t)}" data-x="${X(i).toFixed(1)}" data-y="${Y(x.v || 0).toFixed(1)}"/>`).join('')}</svg>`;
}
// Anillo con partes. p: [{ t, n, c }]; centro y sub van dentro del anillo; la lista de abajo dice cuántos y qué porcentaje.
function biDona(p, centro, sub = '') {
  const tot = p.reduce((t, x) => t + x.n, 0), R = 52, C = 2 * Math.PI * R; let off = 0;
  const arcos = tot ? p.filter(x => x.n).map(x => { const len = C * x.n / tot, s = `<circle class="seg" r="${R}" cx="70" cy="70" stroke="${x.c}" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"><title>${biEsc(x.t)}: ${x.n}</title></circle>`; off += len; return s; }).join('') : '';
  return `<div class="bi-dona"><svg viewBox="0 0 140 140" aria-hidden="true"><circle class="base" r="${R}" cx="70" cy="70"/>${arcos}</svg><div class="bi-dc"><b>${centro}</b>${sub ? `<small>${sub}</small>` : ''}</div><ul>${p.map(x => `<li><i style="--c:${x.c}"></i><span>${biEsc(x.t)}</span><b>${x.n}</b><small>${tot ? Math.round(100 * x.n / tot) : 0} %</small></li>`).join('')}</ul></div>`;
}
// Ranking de barras. xs: [{ t, p (0 a 1, el largo), v (el número que se lee), s (detalle opcional) }]. Las barras se pintan en orden.
function biRank(xs, vacio = 'Sin datos con estos filtros.') {
  if (!xs.length) return `<p class="bi-vacio">${vacio}</p>`;
  return `<ul class="bi-rank">${xs.map((x, i) => `<li><span class="bi-rl"><b>${biEsc(x.t)}</b>${x.s ? `<small>${biEsc(x.s)}</small>` : ''}</span><span class="bi-rb" role="img" aria-label="${biEsc(x.v)}"><i style="--w:${Math.round(Math.max(0, Math.min(1, x.p)) * 100)}%;--c:${x.c || BI_COL[i % BI_COL.length]}"></i></span><b class="bi-rv">${biEsc(x.v)}</b></li>`).join('')}</ul>`;
}
// Mapa de calor. cols: rótulos de columnas; filas: [{ t, c: [{ v (0 a 1, o null si no aplica), t (globo) }] }].
function biCalor(cols, filas) {
  return `<div class="bi-calor" role="table" aria-label="Mapa de calor"><div class="bi-cf" role="row"><span role="columnheader"></span>${cols.map(c => `<span role="columnheader">${biEsc(c)}</span>`).join('')}</div>${filas.map(f => `<div class="bi-cr" role="row"><span role="rowheader">${biEsc(f.t)}</span>${f.c.map(x => (x.v == null ? '<i class="no" role="cell"></i>' : `<i role="cell" style="--v:${Math.max(0.06, x.v).toFixed(2)}" data-tip="${biEsc(x.t)}" tabindex="-1"></i>`)).join('')}</div>`).join('')}</div>`;
}
// Selector segmentado (un solo valor elegido). xs: [[valor, texto]].
const biSeg = (nombre, xs, actual, aria) => `<div class="bi-seg" role="radiogroup" aria-label="${biEsc(aria)}">${xs.map(([v, t]) => `<label><input type="radio" name="${nombre}" value="${biEsc(v)}"${String(v) === String(actual) ? ' checked' : ''}><span>${biEsc(t)}</span></label>`).join('')}</div>`;
// Globo de los datos: el texto del atributo data-tip se separa con «|» (título | línea). Un solo globo por tablero, con textContent.
function biWire(raiz) {
  if (getComputedStyle(raiz).position === 'static') raiz.style.position = 'relative';   // el globo se posiciona dentro de la tarjeta
  let tip = raiz.querySelector('.bi-tip');
  if (!tip) { tip = document.createElement('div'); tip.className = 'bi-tip'; tip.hidden = true; tip.setAttribute('role', 'status'); raiz.appendChild(tip); }
  const pon = (el, x, y) => {
    const [a, b] = (el.dataset.tip || '').split('|'); tip.replaceChildren();
    const h = document.createElement('b'); h.textContent = a || ''; tip.append(h);
    if (b) { const s = document.createElement('span'); s.textContent = b; tip.append(s); }
    tip.hidden = false; const R = raiz.getBoundingClientRect(), w = tip.offsetWidth, hh = tip.offsetHeight;
    tip.style.left = `${Math.max(6, Math.min(R.width - w - 6, x - R.left - w / 2))}px`; tip.style.top = `${Math.max(6, y - R.top - hh - 12)}px`;
  };
  const quita = () => { tip.hidden = true; raiz.querySelectorAll('.bi-area .cur, .bi-area .dot').forEach(q => { q.hidden = true; }); };
  raiz.querySelectorAll('[data-tip]').forEach(el => {
    el.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') pon(el, e.clientX, e.clientY); const g = el.closest('.bi-area'); if (g && el.dataset.x) { const cur = g.querySelector('.cur'), dot = g.querySelector('.dot'); cur.setAttribute('x1', el.dataset.x); cur.setAttribute('x2', el.dataset.x); cur.hidden = false; dot.setAttribute('cx', el.dataset.x); dot.setAttribute('cy', el.dataset.y); dot.hidden = false; } });
    el.addEventListener('pointerleave', quita);
    el.addEventListener('click', e => { if (e.pointerType === 'touch') pon(el, e.clientX, e.clientY); });
  });
  raiz.querySelectorAll('.bi-area').forEach(g => {
    const hits = [...g.querySelectorAll('.hit')]; let k = hits.length - 1;
    g.setAttribute('tabindex', '0');
    const pon2 = i => { k = Math.max(0, Math.min(hits.length - 1, i)); const el = hits[k], r = el.getBoundingClientRect(); pon(el, r.left + r.width / 2, r.top + r.height / 2); const cur = g.querySelector('.cur'), dot = g.querySelector('.dot'); cur.setAttribute('x1', el.dataset.x); cur.setAttribute('x2', el.dataset.x); cur.hidden = false; dot.setAttribute('cx', el.dataset.x); dot.setAttribute('cy', el.dataset.y); dot.hidden = false; };
    g.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pon2(k + d); } };
    g.onblur = quita;
  });
}
