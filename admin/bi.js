// Piezas de tablero tipo Power BI (spec 2026-11-30-tableros-bi): cifras con tendencia, gráficas de área y anillo, rankings, calor por
// semana y filtros segmentados. Solo construyen texto (HTML y SVG) y colocan el globo de cada dato; no guardan nada ni llaman a la red.
// Va antes de admin/panel.js y de instituciones/portal/gestor.js. Las pruebas lo cargan en Node (tests/bi.test.js).
const biEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Series con la identidad de Zuka (variables de admin/aspecto.css, una por tema); la 4 y la 5 son estados: aviso y riesgo.
const BI_COL = ['var(--z1)', 'var(--z3)', 'var(--z2)', '#e89b0c', '#e5484d', 'var(--z4)'];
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
// Iconos de las cifras (trazos de 24 × 24).
const BI_ICO = { usuarios: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5M16 5a3.5 3.5 0 0 1 0 6.5M18 15c2.2.7 3.5 2.5 3.5 5"/>', meta: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/>', reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>', alerta: '<path d="M12 4l9 16H3zM12 10v4M12 17v.01"/>', copa: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v4M8 20h8"/>', libro: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>', entrar: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>', tendencia: '<path d="M4 16l5-5 3 3 7-7M14 7h5v5"/>' };
const biIco = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${BI_ICO[k] || BI_ICO.tendencia}</svg>`;
// Cifra de arriba: icono y tendencia, título, valor grande y una línea de apoyo. spark: lista de números (opcional).
function biKpi({ t, v, sub = '', d = '', spark = null, col = 'var(--brand)', ir = '', ico = 'tendencia' }) {
  const cuerpo = `<span class="bi-top"><i class="bi-ico">${biIco(ico)}</i>${d}</span><span class="bi-kt">${biEsc(t)}</span><b>${v}</b>${sub ? `<span class="bi-ks">${d.includes('bi-d up') ? biIco('tendencia') : ''}<small>${sub}</small></span>` : ''}${spark ? biSpark(spark, col) : ''}`;
  return ir ? `<a class="bi-kpi" href="${ir}" style="--kc:${col}">${cuerpo}</a>` : `<div class="bi-kpi" style="--kc:${col}">${cuerpo}</div>`;
}
// Curva suave que pasa por los puntos sin pasarse de ellos (cúbica monótona). pts: [[x, y]].
function biSuave(pts) {
  const n = pts.length, r = x => +x.toFixed(1);
  if (!n) return '';
  if (n === 1) return `M${r(pts[0][0])} ${r(pts[0][1])}`;
  const d = pts.slice(1).map((p, i) => (p[1] - pts[i][1]) / (p[0] - pts[i][0] || 1));
  const m = pts.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i])));
  return `M${r(pts[0][0])} ${r(pts[0][1])}${pts.slice(1).map((p, i) => { const q = pts[i], h = (p[0] - q[0]) / 3; return `C${r(q[0] + h)} ${r(q[1] + m[i] * h)} ${r(p[0] - h)} ${r(p[1] - m[i + 1] * h)} ${r(p[0])} ${r(p[1])}`; }).join('')}`;
}
// Gráfica de área. s: [{ k: 'rótulo del eje', v: número, v2: segunda serie (opcional), t: 'texto del globo' }]. nombres: leyenda.
let biGrad = 0;
function biArea(s, { w = 640, h = 220, col = 'var(--z1, #0066ff)', col2 = 'var(--z3, #00ae8d)', fmt = v => Math.round(v), eje = 4, nombres = null } = {}) {
  const n = s.length, dos = s.some(x => x.v2 != null), max = Math.max(1, ...s.map(x => Math.max(x.v || 0, x.v2 || 0))), L = 40, B = 26, T = 10, R = 12, id = `bg${++biGrad}`;
  const X = i => L + (w - L - R) * (n === 1 ? .5 : i / (n - 1)), Y = v => T + (h - T - B) * (1 - v / max);
  const serie = (k, c, g) => { const pts = s.map((x, i) => [X(i), Y(x[k] || 0)]), d = biSuave(pts); return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${c}" stop-opacity=".28"/><stop offset="1" style="stop-color:${c}" stop-opacity="0"/></linearGradient></defs><path class="ar" fill="url(#${g})" d="${d}L${X(n - 1).toFixed(1)} ${Y(0)}L${X(0).toFixed(1)} ${Y(0)}Z"/><path class="ln" style="stroke:${c}" d="${d}"/>`; };
  const grid = Array.from({ length: eje + 1 }, (_, k) => { const v = max * k / eje; return `<path class="g" d="M${L} ${Y(v).toFixed(1)}H${w - R}"/><text class="y" x="${L - 8}" y="${(Y(v) + 4).toFixed(1)}">${fmt(v)}</text>`; }).join('');
  const cada = Math.max(1, Math.ceil(n / 8)), rotulos = s.map((x, i) => ((i % cada === 0 && n - 1 - i >= cada) || i === n - 1 ? `<text class="x" x="${X(i).toFixed(1)}" y="${h - 6}"${i === n - 1 && n > 1 ? ' style="text-anchor:end"' : ''}>${biEsc(x.k)}</text>` : '')).join('');
  const colum = (w - L - R) / Math.max(1, n - 1 || 1);
  const ley = nombres ? `<ul class="bi-ley">${nombres.slice(0, dos ? 2 : 1).map((t, i) => `<li><i style="--c:${i ? col2 : col}"></i>${biEsc(t)}</li>`).join('')}</ul>` : '';
  return `${ley}<svg class="bi-area" viewBox="0 0 ${w} ${h}" role="img" aria-label="Gráfica de área. Pasa el puntero o usa las flechas para leer cada día" style="--ac:${col}">${grid}${rotulos}${dos ? serie('v2', col2, `${id}b`) : ''}${serie('v', col, id)}<line class="cur" y1="${T}" y2="${h - B}" hidden/><circle class="dot" r="4.5" hidden/>${s.map((x, i) => `<rect class="hit" data-i="${i}" x="${(X(i) - colum / 2).toFixed(1)}" y="0" width="${colum.toFixed(1)}" height="${h}" data-tip="${biEsc(x.t)}" data-x="${X(i).toFixed(1)}" data-y="${Y(x.v || 0).toFixed(1)}"/>`).join('')}</svg>`;
}
// Línea con referencias punteadas (evolución de un promedio). s como en biArea; ref: { v, t, cls } o una lista de ellas.
function biLinea(s, { w = 420, h = 220, col = 'var(--z1, #0066ff)', ref = null, tope = Infinity } = {}) {
  const refs = [].concat(ref || []), vs = [...s.map(x => x.v || 0), ...refs.map(r => r.v)], lo = Math.max(0, Math.floor((Math.min(...vs) - 10) / 10) * 10), hi = Math.min(tope, Math.ceil((Math.max(...vs) + 10) / 10) * 10), L = 36, B = 26, T = 12, R = 14, n = s.length;
  const X = i => L + (w - L - R) * (n === 1 ? .5 : i / (n - 1)), Y = v => T + (h - T - B) * (1 - (v - lo) / (hi - lo || 1)), pts = s.map((x, i) => [X(i), Y(x.v || 0)]), colum = (w - L - R) / Math.max(1, n - 1 || 1);
  const grid = [0, 1, 2, 3, 4].map(k => { const v = lo + (hi - lo) * k / 4; return `<path class="g" d="M${L} ${Y(v).toFixed(1)}H${w - R}"/><text class="y" x="${L - 8}" y="${(Y(v) + 4).toFixed(1)}">${Math.round(v)}</text>`; }).join('');
  return `<svg class="bi-area" viewBox="0 0 ${w} ${h}" role="img" aria-label="Evolución. Pasa el puntero o usa las flechas">${grid}${s.map((x, i) => `<text class="x" x="${X(i).toFixed(1)}" y="${h - 6}">${biEsc(x.k)}</text>`).join('')}${refs.map(r => `<path class="ref ${r.cls || ''}" d="M${L} ${Y(r.v).toFixed(1)}H${w - R}"/><text class="rt ${r.cls || ''}" x="${w - R}" y="${(Y(r.v) - 6).toFixed(1)}">${biEsc(r.t)}</text>`).join('')}<path class="ln" style="stroke:${col}" d="${biSuave(pts)}"/>${pts.map(p => `<circle class="pt" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3" style="fill:${col}"/>`).join('')}<line class="cur" y1="${T}" y2="${h - B}" hidden/><circle class="dot" r="4.5" hidden/>${s.map((x, i) => `<rect class="hit" x="${(X(i) - colum / 2).toFixed(1)}" y="0" width="${colum.toFixed(1)}" height="${h}" data-tip="${biEsc(x.t)}" data-x="${X(i).toFixed(1)}" data-y="${Y(x.v || 0).toFixed(1)}"/>`).join('')}</svg>`;
}
// Radar. ejes: rótulos (3 o más); series: [{ n, v: [0 a 100], c, punteada }].
function biRadar(ejes, series) {
  const n = ejes.length, CX = 170, CY = 130, R = 92, P = (i, v) => { const a = -Math.PI / 2 + 2 * Math.PI * i / n; return [CX + R * v / 100 * Math.cos(a), CY + R * v / 100 * Math.sin(a)]; };
  const poli = vs => vs.map((v, i) => P(i, v).map(x => x.toFixed(1)).join(',')).join(' ');
  const red = [25, 50, 75, 100].map(v => `<polygon class="red" points="${poli(ejes.map(() => v))}"/>`).join('') + ejes.map((_, i) => `<path class="red" d="M${CX} ${CY}L${P(i, 100).map(x => x.toFixed(1)).join(' ')}"/>`).join('');
  const rot = ejes.map((t, i) => { const [x, y] = P(i, 118), a = Math.cos(-Math.PI / 2 + 2 * Math.PI * i / n); return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" style="text-anchor:${a > .3 ? 'start' : a < -.3 ? 'end' : 'middle'}">${biEsc(t)}</text>`; }).join('');
  const dice = series.map(s => `${s.n}: ${ejes.map((t, i) => `${t} ${Math.round(s.v[i])}`).join(', ')}`).join('. ');
  return `<svg class="bi-radar" viewBox="-10 0 360 262" role="img" aria-label="${biEsc(dice)}">${red}${series.map(s => `<polygon class="s${s.punteada ? ' p' : ''}" style="--c:${s.c}" points="${poli(s.v.map(v => Math.max(0, Math.min(100, v))))}"/>`).join('')}${rot}</svg><ul class="bi-ley centro">${series.map(s => `<li><i style="--c:${s.c}"></i>${biEsc(s.n)}</li>`).join('')}</ul>`;
}
// Niveles: cuántos hay en cada uno. xs: [{ t, n, c }].
function biNiveles(xs) {
  const tot = xs.reduce((t, x) => t + x.n, 0), exactos = xs.map(x => (tot ? 100 * x.n / tot : 0)), ps = exactos.map(Math.floor);
  // Lo que falta para 100 va a los de mayor resto: así los porcentajes suman 100.
  exactos.map((v, i) => [v - ps[i], i]).sort((a, b) => b[0] - a[0]).slice(0, tot ? 100 - ps.reduce((t, v) => t + v, 0) : 0).forEach(([, i]) => { ps[i]++; });
  return `<ul class="bi-niv">${xs.map((x, i) => { const p = ps[i]; return `<li style="--c:${x.c}"><span>${biEsc(x.t)}</span><small>${x.n} est. · <b>${p} %</b></small><i role="img" aria-label="${p} %"><s style="width:${p}%"></s></i></li>`; }).join('')}</ul>`;
}
// Columnas. xs: [{ t, v, id (si se puede tocar), on }]; fmt escribe el valor.
function biColumnas(xs, { fmt = v => v } = {}) {
  const max = Math.max(1, ...xs.map(x => x.v));
  return `<div class="bi-cols">${xs.map(x => { const et = x.id != null ? 'button' : 'div'; return `<${et} class="col${x.on ? ' on' : ''}"${x.id != null ? ` type="button" data-col="${biEsc(x.id)}" aria-pressed="${!!x.on}"` : ''}><b>${biEsc(fmt(x.v))}</b><i style="--h:${(x.v / max).toFixed(3)}"></i><span>${biEsc(x.t)}</span></${et}>`; }).join('')}</div>`;
}
// Anillo con partes. p: [{ t, n, c }]; centro y sub van dentro del anillo; la lista de abajo dice cuántos y qué porcentaje.
function biDona(p, centro, sub = '') {
  const tot = p.reduce((t, x) => t + x.n, 0), R = 52, C = 2 * Math.PI * R; let off = 0;
  const arcos = tot ? p.filter(x => x.n).map(x => { const len = C * x.n / tot, s = `<circle class="seg" r="${R}" cx="70" cy="70" style="stroke:${x.c}" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"><title>${biEsc(x.t)}: ${x.n}</title></circle>`; off += len; return s; }).join('') : '';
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
  const marca = (q, ver) => q.toggleAttribute('hidden', !ver);   // en SVG la propiedad .hidden no existe: va el atributo
  const quita = () => { tip.hidden = true; raiz.querySelectorAll('.bi-area .cur, .bi-area .dot').forEach(q => marca(q, false)); };
  raiz.querySelectorAll('[data-tip]').forEach(el => {
    el.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') pon(el, e.clientX, e.clientY); const g = el.closest('.bi-area'); if (g && el.dataset.x) { const cur = g.querySelector('.cur'), dot = g.querySelector('.dot'); cur.setAttribute('x1', el.dataset.x); cur.setAttribute('x2', el.dataset.x); marca(cur, true); dot.setAttribute('cx', el.dataset.x); dot.setAttribute('cy', el.dataset.y); marca(dot, true); } });
    el.addEventListener('pointerleave', quita);
    el.addEventListener('click', e => { if (e.pointerType === 'touch') pon(el, e.clientX, e.clientY); });
  });
  raiz.querySelectorAll('.bi-area').forEach(g => {
    const hits = [...g.querySelectorAll('.hit')]; let k = hits.length - 1;
    g.setAttribute('tabindex', '0');
    const pon2 = i => { k = Math.max(0, Math.min(hits.length - 1, i)); const el = hits[k], r = el.getBoundingClientRect(); pon(el, r.left + r.width / 2, r.top + r.height / 2); const cur = g.querySelector('.cur'), dot = g.querySelector('.dot'); cur.setAttribute('x1', el.dataset.x); cur.setAttribute('x2', el.dataset.x); marca(cur, true); dot.setAttribute('cx', el.dataset.x); dot.setAttribute('cy', el.dataset.y); marca(dot, true); };
    g.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pon2(k + d); } };
    g.onblur = quita;
  });
}
