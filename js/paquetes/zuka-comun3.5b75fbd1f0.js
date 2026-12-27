// Generado por tools/empaquetar.js: no editar a mano.
;
//#archivo js/explora-angulo.js
// Explora · escena «angulo» (spec 2026-11-23-explora-leccion-interactiva, lección trig-41a): una rueda donde el lado terminal
// se arrastra con el dedo. Se puede girar más de una vuelta y hacia atrás; una espiral muestra el giro (positivo, color del
// curso; negativo, naranja). En las explicaciones, cada momento puede mostrar el radio (`radio`), el arco sobre la
// circunferencia (`arco`), radios de un radián puestos uno tras otro (`radios`) o un rótulo propio (`etiqueta`).
// Va después de js/explora.js (usa XP, XPD, XS, xpSpring, xpTick, xpMenos, xpClamp).

const xpGcd = (a, b) => (b ? xpGcd(b, a % b) : a);
// Grados enteros → radianes con π (en TeX y en texto plano).
function xpRad(deg, tex = true) {
  if (!deg) return '0';
  const g = xpGcd(Math.abs(deg), 180), n = Math.abs(deg / g), d = 180 / g, sg = deg < 0 ? (tex ? '-' : '−') : '';
  const pi = tex ? '\\pi' : 'π', num = n === 1 ? pi : `${n}${pi}`;
  if (d === 1) return `${sg}${num}`;
  return tex ? `${sg}\\tfrac{${num}}{${d}}` : `${sg}${num}/${d}`;
}
const xpGiro = x => ((x % 360) + 540) % 360 - 180;   // diferencia de ángulos en [−180, 180)

// Ángulo: `meta` (grados) o, con `cot`, cualquier coterminal de `cot` distinto de él. `etq`: 'grados', 'rad' o 'ambos'.
XP.angulo = {
  ini: p => ({ deg: p.desde ?? 0 }),
  ok: (s, p) => (p.cot != null ? s.deg !== p.cot && ((s.deg - p.cot) % 360 + 360) % 360 === 0 : s.deg === p.meta),
  sol: p => ({ deg: p.cot != null ? p.cot + 360 : p.meta }),
  lee(s, p) {
    const g = `${s.deg}^\\circ`, r = xpRad(s.deg);
    return `$\\theta = ${p.etq === 'rad' ? r : p.etq === 'grados' ? g : `${g} = ${r}`}$`;
  },
  dice(s, p = {}) {
    const d = s.deg, a = Math.abs(d), v = Math.floor(a / 360), r = a % 360;
    if (!d) return p.pista || 'Arrastra el lado terminal para girar.';
    if (v) return `${v === 1 ? 'Una vuelta' : `${v} vueltas`}${r ? ` y ${r}° más` : v === 1 ? ' exacta' : ' exactas'}, ${d > 0 ? 'hacia adelante' : 'hacia atrás'}.`;
    return `Giraste ${a}° ${d > 0 ? 'contra las agujas del reloj: positivo' : 'como las agujas del reloj: negativo'}.`;
  },
};

XPD.angulo = (stage, p, s, api) => {
  const W = 340, H = 236, CX = 170, CY = 116, R = 82, lo = p.min ?? -720, hi = p.max ?? 720, paso = p.paso || 15;
  stage.innerHTML = `<svg class="xp-svg xa" viewBox="0 0 ${W} ${H}" role="slider" tabindex="0" aria-label="Ángulo: flechas para girar ${paso}°, Re Pág y Av Pág para un cuarto de vuelta" aria-valuemin="${lo}" aria-valuemax="${hi}">
    <line class="xa-ax" x1="${CX - R - 40}" y1="${CY}" x2="${CX + R + 40}" y2="${CY}"/>
    <line class="xa-ax" x1="${CX}" y1="${CY - R - 26}" x2="${CX}" y2="${CY + R + 26}"/>
    <circle class="xa-circ" cx="${CX}" cy="${CY}" r="${R}"/><g class="xp-dyn"></g></svg>`;
  const svg = stage.firstChild, dyn = svg.lastChild;
  let c = s.deg, touched = false, stop = null, lastD = s.deg, flags = {}, prev = 0;
  const P = (deg, r) => [CX + r * Math.cos(deg * Math.PI / 180), CY - r * Math.sin(deg * Math.PI / 180)];
  const camino = (a, b, rf) => {
    const n = Math.max(2, Math.ceil(Math.abs(b - a) / 4)), pts = [];
    for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; pts.push(P(t, rf(t)).map(v => v.toFixed(1)).join(' ')); }
    return 'M' + pts.join(' L');
  };
  function draw() {
    const d = Math.round(c), neg = c < 0, RAD = 180 / Math.PI;
    if (d !== lastD) {
      if (Math.round(d / paso) !== Math.round(lastD / paso)) XS.tick(d / 24);
      if (Math.trunc(d / 360) !== Math.trunc(lastD / 360)) XS.pop();   // una vuelta completa
      lastD = d;
    }
    let h = '';
    // Sobre la circunferencia: radios de un radián, uno tras otro, o el arco que recorre el ángulo.
    if (flags.radios && Math.abs(c) > 0.5) {
      const sg = Math.sign(c);
      for (let k = 0; k * RAD < Math.abs(c); k++) {
        h += `<path class="xa-rad${k % 2 ? ' b' : ''}" d="${camino(sg * k * RAD, sg * Math.min((k + 1) * RAD, Math.abs(c)), () => R)}"/>`;
        if ((k + 1) * RAD <= Math.abs(c)) { const m = P(sg * (k + 0.5) * RAD, R + 15); h += `<text class="xa-rl" x="${m[0]}" y="${m[1] + 5}">${k + 1}</text>`; }
      }
    } else if (flags.arco && Math.abs(c) > 0.5) {
      h += `<path class="xa-rad" d="${camino(0, c, () => R)}"/>`;
      if (Math.abs(Math.abs(c) - RAD) < 1.5) { const m = P(c / 2, R + 15); h += `<text class="xa-rl" x="${m[0]}" y="${m[1] + 5}">r</text>`; }
    }
    if (flags.radio) h += `<line class="xa-r" x1="${CX}" y1="${CY}" x2="${CX + R}" y2="${CY}"/><text class="xa-rl" x="${CX + R / 2}" y="${CY + 18}">r</text>`;
    // El giro: una espiral que se abre con cada vuelta, con su flecha.
    if (Math.abs(c) > 1) {
      const rf = t => 20 + 9 * Math.abs(t) / 360, e = P(c, rf(c)), e0 = P(c - Math.sign(c) * 8, rf(c - Math.sign(c) * 8));
      const ang = Math.atan2(e[1] - e0[1], e[0] - e0[0]);
      h += `<path class="xa-spin${neg ? ' neg' : ''}" d="${camino(0, c, rf)}"/>`
        + `<path class="xa-spin${neg ? ' neg' : ''}" d="M${e[0] - 9 * Math.cos(ang - 0.5)} ${e[1] - 9 * Math.sin(ang - 0.5)} L${e[0]} ${e[1]} L${e[0] - 9 * Math.cos(ang + 0.5)} ${e[1] - 9 * Math.sin(ang + 0.5)}"/>`;
    }
    const t = P(c, R + 14), lb = P(c, R + 50);
    h += `<line class="xa-ini" x1="${CX}" y1="${CY}" x2="${CX + R + 14}" y2="${CY}"/>`
      + `<line class="xa-term${neg ? ' neg' : ''}" x1="${CX}" y1="${CY}" x2="${t[0]}" y2="${t[1]}"/>`
      + `<circle class="xa-o" cx="${CX}" cy="${CY}" r="3.5"/>`;
    if (!touched) h += `<circle class="xp-halo" cx="${t[0]}" cy="${t[1]}" r="12"/>`;
    h += `<g class="xp-tok${neg ? ' flip' : ''}"><circle cx="${t[0]}" cy="${t[1]}" r="11"/></g>`;
    const etq = p.etq || 'ambos';
    const calc = etq === 'rad' ? xpRad(d, false) : etq === 'grados' ? `${xpMenos(d)}°` : `${xpMenos(d)}° = ${xpRad(d, false)}`;
    const txt = flags.etiqueta != null ? (Math.abs(c - (flags.a ?? c)) < 0.5 ? flags.etiqueta : '') : calc;
    const w = txt.length * 8, sn = Math.sin(c * Math.PI / 180);
    if (Math.abs(sn) > 0.8) {   // arriba o abajo: al lado de la manija
      const der = t[0] + 20 + w <= W - 4;
      h += `<text class="xa-lab" text-anchor="${der ? 'start' : 'end'}" x="${der ? t[0] + 20 : t[0] - 20}" y="${t[1] + 5}">${txt}</text>`;
    } else h += `<text class="xa-lab" x="${xpClamp(lb[0], w / 2 + 4, W - w / 2 - 4)}" y="${xpClamp(lb[1] + 5, 16, H - 6)}">${txt}</text>`;
    dyn.innerHTML = h;
    svg.setAttribute('aria-valuenow', String(d));
    svg.setAttribute('aria-valuetext', `${d} grados`);
  }
  const raw = e => {
    const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width - CX, y = (e.clientY - r.top) * H / r.height - CY;
    return Math.atan2(-y, x) * 180 / Math.PI;
  };
  const fija = () => { const d = xpClamp(Math.round(c / paso) * paso, lo, hi); if (d !== s.deg) { s = { deg: d }; xpTick(); api.set(s, true); } };
  let dedo = null;
  const lejos = e => { const r = svg.getBoundingClientRect(); return Math.hypot((e.clientX - r.left) * W / r.width - CX, (e.clientY - r.top) * H / r.height - CY) > 18; };
  svg.onpointerdown = e => {
    if (dedo != null || !lejos(e)) return;
    dedo = e.pointerId; touched = true; stop?.();
    try { svg.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ }
    svg.classList.add('drag');
    prev = raw(e); c = xpClamp(c + xpGiro(prev - c), lo, hi);   // el lado terminal salta al dedo por el camino más corto
    fija(); draw();
    svg.onpointermove = ev => {
      if (ev.pointerId !== dedo) return;
      const a = raw(ev);
      if (lejos(ev)) { c = xpClamp(c + xpGiro(a - prev), lo, hi); fija(); draw(); }
      prev = a;
    };
  };
  svg.onpointerup = svg.onpointercancel = e => {
    if (!svg.onpointermove || e.pointerId !== dedo) return;
    dedo = null; svg.onpointermove = null; svg.classList.remove('drag');
    api.set(s);   // la meta cuenta donde se suelta
    stop = xpSpring(c, s.deg, x => { c = x; draw(); });
  };
  svg.onkeydown = e => {
    const k = { ArrowRight: paso, ArrowUp: paso, ArrowLeft: -paso, ArrowDown: -paso, PageUp: 90, PageDown: -90 }[e.key];
    if (k == null && e.key !== 'Home') return;
    e.preventDefault(); touched = true; stop?.();
    c = e.key === 'Home' ? 0 : xpClamp(s.deg + k, lo, hi);
    s = { deg: Math.round(c) }; xpTick(); api.set(s); draw();
  };
  draw();
  return Object.assign(() => stop?.(), { mover(x, m) { touched = true; if (m) flags = m; c = x; s = { deg: Math.round(x) }; draw(); } });
};
;
//#archivo js/explora-numeros.js
// Explora · escenas de números (Preuniversitario, mundo 1 «Cálculo mental»; spec 2026-11-23-explora-leccion-interactiva):
//   barras    fracciones: una barra que se corta en partes iguales (regla de abajo) y se llena arrastrando; al cortar, lo
//             tomado conserva su tamaño (1/2 = 2/4 = 4/8 se ve). Con `total`, cada parte muestra cuánto vale.
//   cien      porcentajes: una cuadrícula de 100 que se pinta arrastrando; `quita` marca las casillas que se quitan.
//   potencia  potencias y raíces: factores en fichas y puntos que se multiplican al arrastrar el exponente; con modo 'lado',
//             un cuadrado que crece al arrastrar el lado.
// En las explicaciones (`muestra`) cada escena tiene `anima(m, done)` y `salta(momentos)`. Va después de js/explora.js.

const xpGcd2 = (a, b) => (b ? xpGcd2(b, a % b) : Math.abs(a));
const xpNum = x => String(Math.round(x * 1000) / 1000).replace('-', '−');                 // 0.8, 12, 2.5 (sin ceros de más)
const xpNumTex = x => String(Math.round(x * 1000) / 1000);
const xpFrac = (n, d) => (d === 1 ? `${n}` : `\\tfrac{${n}}{${d}}`);
// Miles con espacio (la app usa el punto como decimal): 100 000 en texto y 100\,000 en TeX.
const xpMiles = (v, tex) => String(v).replace(/\B(?=(\d{3})+$)/g, tex ? '\\,' : ' ');

// ---------------------------------------------------------------------------------------------------------------- barras
// Práctica: meta [n, d] (la fracción pedida), d inicial, cortar (se puede cambiar el número de partes), dpide (con cuántas
// partes debe quedar), total (cantidad).
XP.barras = {
  ini: p => ({ d: p.d ?? (p.meta ? p.meta[1] : 4), n: p.n ?? 0 }),
  ok: (s, p) => s.n > 0 && s.n * p.meta[1] === p.meta[0] * s.d && (!p.dpide || s.d === p.dpide),   // dpide: con ese número de partes
  sol: p => {
    const d = p.dpide ?? (p.cortar ? p.meta[1] : (p.d ?? p.meta[1]));
    return { d, n: p.meta[0] * d / p.meta[1] };
  },
  lee(s, p) {
    if (!s.n) return p.total ? `$\\text{cada parte} = ${xpNumTex(p.total / s.d)}$` : '';
    if (p.total) return `$${xpFrac(s.n, s.d)} \\text{ de } ${p.total} = ${xpNumTex(s.n * p.total / s.d)}$`;
    const g = xpGcd2(s.n, s.d);
    return `$${xpFrac(s.n, s.d)}${g > 1 ? ` = ${xpFrac(s.n / g, s.d / g)}` : ''}$`;
  },
  dice(s, p) {
    if (!s.n) return `Arrastra sobre la barra para tomar partes.${p.cortar ? ' Con la regla de abajo eliges en cuántas cortar.' : ''}`;
    if (s.d === 1) return `La barra está entera: ${s.n ? 'la tomaste toda' : 'córtala con la regla de abajo'}.`;
    return `Cortaste en ${s.d} partes iguales y tomaste ${s.n}.${p.total ? ` Cada parte vale ${xpNum(p.total / s.d)}.` : ''}`;
  },
};

XPD.barras = (stage, p, s, api) => {
  const W = 340, X0 = 20, BW = 300;
  let vis = p.meta ? [{ n: s.n, d: s.d, total: p.total, f: s.n / s.d }] : [];   // en una explicación, las barras las pone cada momento
  let stop = null, arr = null;
  stage.innerHTML = `<svg class="xp-svg xb" viewBox="0 0 ${W} 150" role="img" aria-label="Barras de fracciones"></svg>`;
  const svg = stage.firstChild;
  const maxB = Math.max(1, ...(p.momentos || []).map(m => (m.barras || []).length));
  const conTotal = p.total != null || (p.momentos || []).some(m => (m.barras || []).some(b => b.total != null));
  const alto = () => (p.meta ? (p.cortar ? 150 : 104) + (p.total != null && !p.cortar ? 16 : 0) : maxB * 62 + 12 + (conTotal ? 20 : 0));
  function draw() {
    const H = alto(); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const conEt = vis.some(b => b.label), x0 = conEt ? 64 : X0, bw = conEt ? 256 : BW, bh = maxB > 1 ? 30 : 44;
    let h = '';
    vis.forEach((b, i) => {
      const y = p.meta ? 18 : 16 + i * 62, pw = bw / b.d;
      if (b.label) h += `<text class="xb-lab" x="${x0 - 12}" y="${y + bh / 2 + 6}">${b.label}</text>`;
      h += `<rect class="xb-out" x="${x0}" y="${y}" width="${bw}" height="${bh}" rx="7"/>`;
      if (b.f > 0.001) h += `<rect class="xb-fill" x="${x0}" y="${y}" width="${bw * Math.min(1, b.f)}" height="${bh}" rx="7"/>`;
      for (let k = 1; k < b.d; k++) h += `<line class="xb-cut" x1="${x0 + k * pw}" y1="${y}" x2="${x0 + k * pw}" y2="${y + bh}"/>`;
      if (b.total != null && b.d <= 10 && Number.isInteger(b.total / b.d)) {
        for (let k = 0; k < b.d; k++) h += `<text class="xb-val${k < b.n ? ' on' : ''}" x="${x0 + (k + 0.5) * pw}" y="${y + bh + 16}">${xpNum(b.total / b.d)}</text>`;
      }
    });
    if (p.meta && p.cortar) {   // regla de cortes: de 1 a 12 partes
      const y = 118, X = k => X0 + (k - 1) / 11 * BW;
      h += `<line class="xb-rule" x1="${X0}" y1="${y}" x2="${X0 + BW}" y2="${y}"/>`;
      for (let k = 1; k <= 12; k++) h += `<line class="xb-tk" x1="${X(k)}" y1="${y - 4}" x2="${X(k)}" y2="${y + 4}"/>`;
      h += `<text class="xb-rl" x="${X0}" y="${y - 12}" text-anchor="start">partes</text>`
        + `<g class="xp-tok"><circle cx="${X(s.d)}" cy="${y}" r="13"/><text x="${X(s.d)}" y="${y + 5}">${s.d}</text></g>`;
    }
    svg.innerHTML = h;
  }
  if (p.meta) {
    const at = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * alto() / r.height]; };
    const mueve = e => {
      const [x, y] = at(e);
      if (arr === 'cortar') {
        const d = xpClamp(Math.round((x - X0) / BW * 11) + 1, 1, 12);
        if (d !== s.d) { s = { d, n: Math.round(f0 * d) }; XS.tick(d); xpTick(); api.set(s, true); }   // lo tomado conserva su tamaño
      } else {
        const n = x < X0 ? 0 : xpClamp(Math.ceil((x - X0) / BW * s.d), 0, s.d);   // la parte que toca el dedo
        if (n !== s.n) { s = { d: s.d, n }; XS.tick(n); xpTick(); api.set(s, true); }
      }
      vis = [{ n: s.n, d: s.d, total: p.total, f: s.n / s.d }]; draw();
    };
    let f0 = 0, dedo = null;
    svg.onpointerdown = e => {
      if (dedo != null) return;
      dedo = e.pointerId;
      const [, y] = at(e);
      arr = p.cortar && y > 96 ? 'cortar' : 'llenar'; f0 = s.n / s.d;
      try { svg.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ }
      mueve(e); svg.onpointermove = ev => { if (ev.pointerId === dedo) mueve(ev); };
    };
    svg.onpointerup = svg.onpointercancel = e => { if (!arr || e.pointerId !== dedo) return; arr = null; dedo = null; svg.onpointermove = null; api.set(s); };
  }
  draw();
  const aplica = m => (m.barras || []).map((b, i) => ({ ...b, f0: vis[i]?.f ?? 0, f: b.n / b.d }));
  return Object.assign(() => stop?.(), {
    anima(m, done) {
      const nuevas = aplica(m);
      if (!nuevas.length) { const t = setTimeout(done, 300); return () => clearTimeout(t); }
      if (nuevas.length !== vis.length || nuevas.some((b, i) => b.d !== vis[i]?.d)) XS.pop();
      vis = nuevas.map(b => ({ ...b, f: b.f0 }));
      stop = xpTween(0, 1, m.ms || 1100, t => { vis = nuevas.map(b => ({ ...b, f: b.f0 + (b.f - b.f0) * t })); draw(); }, done);
      return () => stop?.();
    },
    salta(ms) { const u = [...ms].reverse().find(m => m.barras); if (u) { vis = aplica(u); draw(); } },
  });
};

// ------------------------------------------------------------------------------------------------------------------ cien
XP.cien = {
  ini: p => ({ k: p.k ?? 0 }),
  ok: (s, p) => s.k === p.meta,
  sol: p => ({ k: p.meta }),
  lee(s, p) {
    const k = s.k;
    let t = `${k}\\,\\% = \\tfrac{${k}}{100} = ${xpNumTex(k / 100)}`;
    if (p.total) t += ` \\quad ${k}\\,\\% \\text{ de } ${p.total} = ${xpNumTex(k * p.total / 100)}`;
    return `$${t}$`;
  },
  dice(s, p) {
    if (!s.k) return 'Arrastra sobre la cuadrícula para pintar casillas.';
    return `${s.k} de cada 100 casillas.${p.total ? ` Cada casilla vale ${xpNum(p.total / 100)}.` : ''}`;
  },
};

XPD.cien = (stage, p, s, api) => {
  const C = 19, G = 3, S = 10 * C + 9 * G, W = 340, X0 = (W - S) / 2, Y0 = 6;
  let vis = { k: s.k, quita: 0 }, stop = null, arr = false, lastK = s.k;
  stage.innerHTML = `<svg class="xp-svg xc100" viewBox="0 0 ${W} ${S + 12}" role="img" aria-label="Cuadrícula de 100 casillas"></svg>`;
  const svg = stage.firstChild;
  function draw() {
    const k = Math.round(vis.k), q = vis.quita || 0;
    if (k !== lastK) { if (Math.abs(k - lastK) <= 3 || k % 5 === 0) XS.tick(k / 6); lastK = k; }
    let h = '';
    for (let i = 0; i < 100; i++) {
      const r = Math.floor(i / 10), c = i % 10;
      const cls = i < k - q ? 'on' : i < k ? 'quita' : '';
      h += `<rect class="xc-cell ${cls}" x="${X0 + c * (C + G)}" y="${Y0 + r * (C + G)}" width="${C}" height="${C}" rx="4"/>`;
    }
    svg.innerHTML = h;
  }
  if (p.meta != null) {
    const celda = e => {
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width - X0, y = (e.clientY - r.top) * (S + 12) / r.height - Y0;
      const c = xpClamp(Math.floor(x / (C + G)), 0, 9), f = xpClamp(Math.floor(y / (C + G)), 0, 9);
      return y < -6 ? 0 : f * 10 + c + 1;
    };
    const mueve = e => { const k = celda(e); if (k !== s.k) { s = { k }; xpTick(); api.set(s, true); } vis = { k: s.k, quita: 0 }; draw(); };
    svg.onpointerdown = e => { if (arr) return; arr = e.pointerId; try { svg.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ } mueve(e); svg.onpointermove = ev => { if (ev.pointerId === arr) mueve(ev); }; };
    svg.onpointerup = svg.onpointercancel = e => { if (arr === false || e.pointerId !== arr) return; arr = false; svg.onpointermove = null; api.set(s); };
  }
  draw();
  return Object.assign(() => stop?.(), {
    anima(m, done) {
      const k0 = Math.round(vis.k) - (vis.quita || 0), k1 = m.k ?? vis.k, q = m.quita || 0;
      vis = { k: k0, quita: 0 };
      stop = xpTween(k0, k1, m.ms || Math.min(1800, 300 + Math.abs(k1 - k0) * 22), x => { vis = { k: x, quita: 0 }; draw(); }, () => {
        if (!q) return done();
        XS.nope(); vis = { k: k1, quita: q }; draw(); const t = setTimeout(done, 500); stop = () => clearTimeout(t);
      });
      return () => stop?.();
    },
    salta(ms) { const u = [...ms].reverse().find(m => m.k != null); if (u) { vis = { k: u.k, quita: u.quita || 0 }; draw(); } },
  });
};

// -------------------------------------------------------------------------------------------------------------- potencia
// modo 'exp' (por defecto): base b, se arrastra el exponente e (0..max), meta = e pedido.
// modo 'lado': se arrastra el lado s de un cuadrado (1..max), meta = lado pedido.
XP.potencia = {
  ini: p => (p.modo === 'lado' ? { s: p.desde ?? 1 } : { e: p.desde ?? 1 }),
  ok: (s, p) => (p.modo === 'lado' ? s.s === p.meta : s.e === p.meta),
  sol: p => (p.modo === 'lado' ? { s: p.meta } : { e: p.meta }),
  lee(s, p) {
    if (p.modo === 'lado') return `$${s.s}^2 = ${s.s * s.s} \\quad\\Rightarrow\\quad \\sqrt{${s.s * s.s}} = ${s.s}$`;
    const b = p.base, e = s.e;
    if (e === 0) return `$${b}^0 = 1$`;
    if (e === 1) return `$${b}^1 = ${b}$`;
    return e > 5 && b >= 10 ? `$${b}^{${e}} = ${xpMiles(b ** e, true)}$` : `$${b}^{${e}} = ${Array(e).fill(b).join(' \\cdot ')} = ${xpMiles(b ** e, true)}$`;
  },
  dice(s, p) {
    if (p.modo === 'lado') return s.s === 1 ? 'Un cuadrado de lado 1 tiene una sola casilla.' : `Un cuadrado de lado ${s.s} tiene ${s.s * s.s} casillas.`;
    const e = s.e;
    return e === 0 ? 'Ningún factor: la potencia vale 1.' : `${e} ${e === 1 ? 'factor' : 'factores'} de ${p.base}: ${xpMiles(p.base ** e)}.`;
  },
};

XPD.potencia = (stage, p, s, api) => {
  const W = 340, H = 214, TY = 196, X0 = 30, TW = 280, max = p.max ?? (p.modo === 'lado' ? 10 : 6), min = p.modo === 'lado' ? 1 : 0;
  let vis = p.modo === 'lado' ? { s: s.s ?? 1 } : { e: s.e ?? 1, base: p.base }, arr = false, stop = null;
  stage.innerHTML = `<svg class="xp-svg xpw" viewBox="0 0 ${W} ${H}" role="img" aria-label="Potencias"></svg>`;
  const svg = stage.firstChild;
  // Puntos: b^e en un rectángulo de b^⌈e/2⌉ × b^⌊e/2⌋, agrupados de b en b; o el cuadrado de lado s.
  function puntos(cols, rows, grp, y0, y1) {
    if (cols * rows > 400) return '';
    const gw = Math.max(0, Math.ceil(cols / grp) - 1), gh = Math.max(0, Math.ceil(rows / grp) - 1);
    const st = Math.min((TW - gw * 6) / cols, (y1 - y0 - gh * 6) / rows, 22), r = Math.max(1.6, st * 0.36);
    const w = cols * st + gw * 6, hh = rows * st + gh * 6, x0 = (W - w) / 2, yy = y0 + (y1 - y0 - hh) / 2;
    let h = '';
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      h += `<circle class="xpw-dot" cx="${x0 + i * st + Math.floor(i / grp) * 6 + st / 2}" cy="${yy + j * st + Math.floor(j / grp) * 6 + st / 2}" r="${r}"/>`;
    }
    return h;
  }
  function draw() {
    let h = '';
    if (p.modo === 'lado' || vis.s != null) {
      const n = Math.round(vis.s ?? 1);
      h += puntos(n, n, 100, 8, 160) + `<text class="xpw-big" x="${W / 2}" y="${p.meta != null ? 182 : 196}">lado ${n} · ${n * n} ${n === 1 ? 'casilla' : 'casillas'}</text>`;
    } else if (vis.grupos) {   // las leyes: grupos de factores que se cuentan
      const b = vis.base; let x = 0;
      const fichas = vis.grupos.map((g, gi) => Array(g).fill(0).map((_, k) => ({ gi, k })));
      const todas = fichas.flat(), cw = Math.min(34, (TW - (vis.grupos.length - 1) * 14) / todas.length);
      const tw = todas.length * cw + (vis.junta ? 0 : (vis.grupos.length - 1) * 14), x0 = (W - tw) / 2;
      fichas.forEach((g, gi) => {
        g.forEach(() => { h += `<g class="xpw-chip g${gi % 3}"><rect x="${x0 + x}" y="60" width="${cw - 4}" height="34" rx="7"/><text x="${x0 + x + (cw - 4) / 2}" y="83">${b}</text></g>`; x += cw; });
        if (!vis.junta) { h += `<text class="xpw-sub" x="${x0 + x - g.length * cw / 2 - 2}" y="120">${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[g.length] || ''}</text>`; x += 14; }
      });
      if (vis.junta) h += `<text class="xpw-big" x="${W / 2}" y="130">${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[todas.length] || ''} · ${todas.length} factores</text>`;
    } else {
      const b = vis.base, e = Math.round(vis.e);
      const n = Math.min(e, 8), cw = Math.min(36, TW / Math.max(1, n));
      for (let k = 0; k < n; k++) h += `<g class="xpw-chip g0"><rect x="${(W - n * cw) / 2 + k * cw}" y="8" width="${cw - 4}" height="30" rx="7"/><text x="${(W - n * cw) / 2 + k * cw + (cw - 4) / 2}" y="29">${b}</text></g>`;
      const v = b ** e, c = b ** Math.ceil(e / 2), r = b ** Math.floor(e / 2);
      h += v <= 400 ? puntos(c, r, b, 46, p.meta != null ? 170 : 186) : `<text class="xpw-big" x="${W / 2}" y="112">${xpMiles(v)}</text>`;
    }
    if (p.meta != null) {   // control: el exponente (o el lado) se arrastra
      const X = k => X0 + (k - min) / (max - min) * TW, cur = p.modo === 'lado' ? s.s : s.e;
      h += `<line class="xb-rule" x1="${X0}" y1="${TY}" x2="${X0 + TW}" y2="${TY}"/>`;
      for (let k = min; k <= max; k++) h += `<line class="xb-tk" x1="${X(k)}" y1="${TY - 4}" x2="${X(k)}" y2="${TY + 4}"/>`;
      h += `<g class="xp-tok"><circle cx="${X(cur)}" cy="${TY}" r="12"/><text x="${X(cur)}" y="${TY + 5}">${cur}</text></g>`;
    }
    svg.innerHTML = h;
  }
  if (p.meta != null) {
    let dedo = null;
    const mueve = e => {
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width;
      const v = xpClamp(Math.round((x - X0) / TW * (max - min)) + min, min, max);
      const cur = p.modo === 'lado' ? s.s : s.e;
      if (v !== cur) { s = p.modo === 'lado' ? { s: v } : { e: v }; XS.hop(v); xpTick(); api.set(s, true); }
      vis = p.modo === 'lado' ? { s: s.s } : { e: s.e, base: p.base }; draw();
    };
    // Solo la franja de la regla mueve el control: sobre los puntos se puede desplazar la página.
    svg.onpointerdown = e => {
      const r = svg.getBoundingClientRect();
      if (dedo != null || (e.clientY - r.top) * H / r.height < 165) return;
      dedo = e.pointerId; arr = true; try { svg.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ }
      mueve(e); svg.onpointermove = ev => { if (ev.pointerId === dedo) mueve(ev); };
    };
    svg.onpointerup = svg.onpointercancel = e => { if (!arr || e.pointerId !== dedo) return; arr = false; dedo = null; svg.onpointermove = null; api.set(s); };
  }
  draw();
  return Object.assign(() => stop?.(), {
    anima(m, done) {
      if (m.grupos) { vis = { base: m.base ?? vis.base ?? p.base, grupos: m.grupos, junta: !!m.junta }; XS.pop(); draw(); const t = setTimeout(done, 700); return () => clearTimeout(t); }
      if (m.s != null) {
        const a = vis.s ?? 1; vis = { s: a };
        stop = xpTween(a, m.s, m.ms || 1200, x => { const n = Math.round(x); if (n !== Math.round(vis.s)) XS.hop(n); vis = { s: x }; draw(); }, done);
        return () => stop?.();
      }
      const base = m.base ?? vis.base ?? p.base, a = base === vis.base ? (vis.e ?? 0) : 0;   // otra base: se empieza de cero
      vis = { base, e: a };
      stop = xpTween(a, m.e ?? a, m.ms || 1300, x => { const n = Math.round(x); if (n !== Math.round(vis.e)) XS.hop(n); vis = { base, e: x }; draw(); }, done);
      return () => stop?.();
    },
    salta(ms) {
      const u = ms[ms.length - 1];
      vis = u.grupos ? { base: u.base ?? p.base, grupos: u.grupos, junta: !!u.junta } : u.s != null ? { s: u.s } : { base: u.base ?? p.base, e: u.e ?? 1 };
      draw();
    },
  });
};
;
//#archivo js/explora-alg-mundos-1-2.js
// Álgebra · mundos 1 (Teoría de Conjuntos: alg-0b y alg-0c) y 2 (La Recta Real), Explora. Ejemplos propios, que no salen en los ejercicios.
{
  const bola = (K, x, y, r, t, cls, tx = 'b') => K.c(x, y, r, cls) + K.t(x, y - r + 20, t, tx);
  // ---------------------------------------------------------------------------------------------------------- alg-0b
  const dentro = (v, K) => K.r(14, 8, 312, 160, 'fc', 10) + K.c(150 + 40 * (1 - v.in), 92, 66, 'fa') + K.t(150 + 40 * (1 - v.in) - 44, 46, 'B', 'b ta') + K.c(60 + 90 * v.in, 104, 30, 'fg') + K.t(60 + 90 * v.in, 110, 'A', 'b tg') + (v.p ? K.t(170, 190, v.p, 'ta') : '');
  const partes = (v, K) => {
    const n = Math.round(v.n), N = 2 ** n, e = ['t', 'c', 'm', 'q', 'n'], w = Math.min(58, 310 / Math.min(N, 8)); let h = K.t(170, 24, `{${e.slice(0, n).join(', ')}}`, 'b ta');
    for (let i = 0; i < N; i++) { const s = e.filter((_, k) => i >> k & 1).join(''); const f = Math.floor(i / 8), c = i % 8, x = 170 + (c - (Math.min(N, 8) - 1) / 2) * w; h += K.r(x - w / 2 + 2, 40 + f * 30, w - 4, 26, 'fa', 6) + K.t(x, 57 + f * 30, s || '∅', 's'); }
    return h;
  };
  // Árbol de las partes: cada elemento nuevo abre dos caminos (no llevarlo o llevarlo).
  const vPartes = (v, K) => {
    const el = ['a', 'b', 'c'], X = (k, i) => 340 * (i + 0.5) / 2 ** k, Y = k => 24 + k * 54; let s = '', nodos = '';
    for (let k = 0; k <= 3; k++) {
      const vis = Math.max(0, Math.min(1, v.n - k + 1)); if (vis < 0.02) continue;
      let a = '', b = '';
      for (let i = 0; i < 2 ** k; i++) {
        const t = el.filter((_, j) => j < k && (i >> (k - 1 - j)) & 1).join('') || '∅';
        if (k) a += K.l(X(k - 1, i >> 1), Y(k - 1) + 13, X(k, i), Y(k) - 13, i % 2 ? 'lg gr' : 'lm');
        b += K.r(X(k, i) - 17, Y(k) - 13, 34, 26, i % 2 ? 'fg' : k ? 'fc' : 'fa', 13) + K.t(X(k, i), Y(k) + 4, t, 's');
      }
      s += K.f(vis, a); nodos += K.f(vis, b);
      if (k) nodos += K.f(v.f, K.t(334, Y(k) - 24, '× 2', 's tg', 'end'));
    }
    const N = 2 ** Math.round(v.n);
    return s + nodos + K.f(v.n, K.t(12, 20, 'oro: se lleva', 's tg', 'start')) + K.t(170, 214, v.f > 0.5 ? '2 · 2 · 2 … = 2ⁿ' : `${N} ${N > 1 ? 'subconjuntos' : 'subconjunto'}`, 'b ta');
  };
  xpLec('alg-0b', [
    ['Estar contenido', xpMira('dibujo', 'Empecemos por la idea: un conjunto puede estar **dentro** de otro.', { dib: dentro, v: { in: 0, p: '' }, alto: 200 }, [
      ['A son los perros callejeros del barrio; B, todos los perros del barrio.', {}],
      ['Cada elemento de A también está en B: A cabe entero dentro.', { in: 1 }, '$A \\subseteq B$'],
      ['Se dice que A es **subconjunto** de B. Basta un solo elemento afuera para que no lo sea.', {}, '$A \\subseteq B$'],
      ['Además, B tiene perros con dueño, que no están en A: es un subconjunto propio.', {}, '$A \\subset B$'],
      ['Ojo: ∈ une un elemento con un conjunto; ⊆ une dos conjuntos.', {}, '$x \\in A, \\quad A \\subseteq B$'],
    ], '$A \\subseteq B$: todo elemento de A está en B. El elemento usa $\\in$; el conjunto, $\\subseteq$.'),
    xpHaz('fichas', 'Deja en A solo letras que hagan cierto $A \\subseteq B$, con B = {r, i, o, s}. Son tres.', { slots: [{ x: 170, y: 50, w: 220, h: 56, n: 3 }], fichas: ['r', 'a', 's', 'm', 'o'], meta: [['r', 's', 'o']], alto: 90, pista: 'Alguna de tus letras no está en B.' }, 'r, s y o están en B: $\\{r, s, o\\} \\subseteq B$.')],
    ['El vacío y los iguales', xpMira('dibujo', 'Segunda idea: el **vacío** cabe en todos, y dos iguales caben uno en el otro.', { dib: (v, K) => K.c(90, 84, 54, 'fa') + K.t(90, 90, v.a, 's') + K.c(250, 84, 54, 'fg') + K.t(250, 90, v.b, 's') + K.t(170, 92, v.m, 'b'), v: { a: 'a, m, o, r', b: 'r, o, m, a', m: '?' }, alto: 160 }, [
      ['Letras de AMOR y letras de ROMA. ¿Son conjuntos distintos?', {}],
      ['Cada uno está dentro del otro: son el mismo conjunto.', { m: '=' }, '$A \\subseteq B \\text{ y } B \\subseteq A$'],
      ['Ahora A son los triángulos de cuatro lados. No hay ninguno.', { a: '∅', b: 'figuras', m: '⊆' }, '$A = \\varnothing$'],
      ['El vacío no tiene elementos que se salgan: está contenido en todo conjunto.', {}, '$\\varnothing \\subseteq B$'],
      ['Pero {∅} no está vacío: es una caja con una caja vacía adentro.', { a: '{∅}', b: '1 cosa', m: '→' }, '$\\{\\varnothing\\} \\neq \\varnothing$'],
    ], 'Iguales: cada uno contenido en el otro. El vacío está contenido en todos.'),
    xpFila('Pon entre cada pareja el símbolo que va: 3 □ {1, 3}; {3} □ {1, 3}; {3, 1} □ {1, 3}.', ['3 □ {1, 3}', '{3} □ {1, 3}', '{3, 1} □ {1, 3}'], ['∈', '⊂', '='], ['∉'], 'Elemento con conjunto: pertenece. Uno menor que el otro: contenido. Los mismos: iguales.', 'Elemento, subconjunto propio e iguales.')],
    ['Todos los subconjuntos', xpMira('dibujo', 'Tercera idea: el **conjunto de partes** reúne todos los subconjuntos.', { dib: vPartes, v: { n: 0, f: 0 }, alto: 222 }, [
      ['El vacío tiene un solo subconjunto: él mismo.', {}, '$2^0 = 1$'],
      ['Con un elemento hay dos: no llevarlo o llevarlo.', { n: 1 }, '$2^1 = 2$'],
      ['Con dos, cuatro: cada subconjunto anterior sin el nuevo y con el nuevo.', { n: 2 }, '$2^2 = 4$'],
      ['Con tres, ocho. Cada elemento nuevo duplica.', { n: 3 }, '$2^3 = 8$'],
      ['Con n elementos: dos opciones por cada uno.', { f: 1 }, '$2^n$'],
    ], 'Un conjunto de n elementos tiene $2^n$ subconjuntos.'),
    xpMueve('¿Cuántos elementos hacen falta para tener **32** subconjuntos?', 230, { n: 1 }, [xpRegla('n', 0, 5, 'elementos')], { n: 5 }, partes, '$2^5 = 32$.', { lee: v => `$2^{${v.n}} = ${2 ** v.n}$` })],
    ['Ahora sí, un problema', xpMueve('Una hamburguesería cobra lo mismo por cualquier combinación de salsas, incluso ninguna. Quiere ofrecer **16** combinaciones. ¿Cuántas salsas necesita?', 230, { n: 1 }, [xpRegla('n', 0, 5, 'salsas')], { n: 4 }, partes, 'Cada salsa se pone o no: $2^4 = 16$.', { lee: v => `$2^{${v.n}} = ${2 ** v.n}$` })],
  ], 'Contenido es «todos los de uno están en el otro»; y hay $2^n$ subconjuntos.');

  // ---------------------------------------------------------------------------------------------------------- alg-0c
  const R = 62, h0 = Math.sqrt(R * R - 1444), T = 92 - h0, U = 92 + h0, ar = `A${R} ${R} 0`;
  const Z = { a: `M170 ${T} ${ar} 1 0 170 ${U} ${ar} 0 1 170 ${T} Z`, i: `M170 ${T} ${ar} 0 0 170 ${U} ${ar} 0 0 170 ${T} Z`, b: `M170 ${T} ${ar} 1 1 170 ${U} ${ar} 0 0 170 ${T} Z` };
  const pz = (k, c) => `<path class="xf ${c} sn" d="${Z[k]}"/>`;
  const venn = (v, K) => K.r(14, 10, 312, 164, v.o > 0.5 ? 'fa' : 'fc', 10) + ['a', 'i', 'b'].map(k => pz(k, v[k] > 0.5 ? 'fa' : 'fop')).join('') + K.c(132, 92, R, 'fn') + K.c(208, 92, R, 'fn') + K.t(66, 34, 'A', 'b ta') + K.t(274, 34, 'B', 'b tg') + [['ta', 102], ['ti', 170], ['tb', 238]].map(([k, x]) => K.t(x, 98, v[k] || '', 's')).join('') + (v.p ? K.t(170, 196, v.p, 'ta') : '');
  const num = (v, K) => { const i = v.i, a = v.A - i, b = v.B - i; return venn({ a: 1, i: 1, b: 1 }, K) + K.t(102, 98, K.sig(a), 'b') + K.t(170, 98, K.sig(i), 'b') + K.t(238, 98, K.sig(b), 'b') + K.t(170, 194, `en total ${K.sig(a + i + b)}`, 's'); };
  xpLec('alg-0c', [
    ['Unir y cruzar', xpMira('dibujo', 'Empecemos por la idea: la **unión** junta y la **intersección** deja lo común.', { dib: venn, v: { a: 0, i: 0, b: 0, o: 0, ta: 'bus', ti: 'a pie', tb: 'bici' }, alto: 180 }, [
      ['A: como llega Lina al trabajo, en bus o a pie. B: como llega Óscar, en bici o a pie.', {}],
      ['La unión toma lo que está en A, en B o en los dos, sin repetir.', { a: 1, i: 1, b: 1 }, '$A \\cup B$'],
      ['La intersección, solo lo que está en los dos: a pie.', { a: 0, b: 0 }, '$A \\cap B$'],
      ['«O» une y «y» cruza.', {}, '$A \\cap B$'],
      ['Si no comparten nada, la intersección es el vacío: son disjuntos.', { i: 0, ti: '' }, '$A \\cap B = \\varnothing$'],
    ], '$\\cup$: en uno o en el otro. $\\cap$: en los dos.'),
    xpFila('A = {lun, mié, vie}; B = {mié, jue}. ¿Cuántos elementos hay?', ['A ∪ B', 'A ∩ B', 'A'], ['4', '1', '3'], ['5', '2'], 'El miércoles está en los dos: en la unión se cuenta una sola vez.', 'La unión tiene 4, porque mié no se repite.')],
    ['Quitar', xpMira('dibujo', 'Segunda idea: la **diferencia** quita y el **complemento** toma lo de afuera.', { dib: venn, v: { a: 0, i: 0, b: 0, o: 0 }, alto: 180 }, [
      ['A menos B: lo de A que no está en B.', { a: 1 }, '$A - B$'],
      ['B menos A es otra zona: el orden importa.', { a: 0, b: 1 }, '$B - A$'],
      ['Las dos a la vez: en uno o en otro, pero no en ambos.', { a: 1 }, '$A \\triangle B$'],
      ['El complemento de A es todo lo del universo que no está en A.', { a: 0, b: 1, o: 1 }, "$A'$"],
      ['Afuera de la unión: ni en A ni en B.', { b: 0 }, "$(A \\cup B)' = A' \\cap B'$"],
    ], 'La diferencia parte de uno y quita el otro; el complemento necesita el universo.'),
    xpFila('U = {1, …, 8}; A = {2, 3, 5, 7}; B = {3, 6}. ¿Cuántos elementos?', ['A − B', 'B − A', 'A△B', "A'"], ['3', '1', '4', '4'], ['2', '8'], 'Empieza por lo común, el 3. La diferencia simétrica junta las dos diferencias.', 'A − B = {2, 5, 7}; B − A = {6}; juntas, cuatro.')],
    ['Contar sin repetir', xpMira('dibujo', 'Tercera idea: al sumar A y B, lo común se cuenta **dos veces**.', { dib: num, v: { A: 9, B: 7, i: 0 }, alto: 205 }, [
      ['9 personas tocan tambor y 7 cantan. Si nadie hace las dos cosas, son 16.', {}, '$9 + 7 = 16$'],
      ['Si una hace las dos, va en la zona del medio y el total baja.', { i: 1 }, '$9 + 7 - 1 = 15$'],
      ['Con cuatro comunes, baja cuatro.', { i: 4 }, '$9 + 7 - 4 = 12$'],
      ['Se suma todo y se resta una vez lo común.', {}, '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$'],
    ], '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$.'),
    xpMueve('11 personas tienen moto y 8, bicicleta. En total son **14**. Mueve cuántas tienen las dos.', 270, { A: 11, B: 8, i: 0 }, [xpRegla('i', 0, 8, 'tienen las dos')], { i: 5 }, num, '$11 + 8 - 5 = 14$.', { lee: v => `$11 + 8 - ${v.i} = ${19 - v.i}$` })],
    ['Ahora sí, un problema', xpFila('De 40 viajeros, 22 llevan mapa, 17 brújula y 8 las dos. Llena las cuatro zonas.', ['solo mapa', 'las dos', 'solo brújula', 'nada'], ['14', '8', '9', '9'], ['22', '17', '1'], 'Empieza por las dos y réstalo a cada total; lo que falte para 40 no lleva nada.', '$14 + 8 + 9 = 31$ y quedan 9 sin nada.')],
  ], 'Unir, cruzar, quitar y mirar afuera: cada operación es una zona.');

  // ---------------------------------------------------------------------------------------------------------- alg-11
  const recta = (v, K) => { const L = XM.linea(K, -6, 6, 110); return L.s + K.c(L.X(v.x), 110, 8, 'fA') + (v.q > 0.5 ? K.ar(L.X(v.d), 84, L.X(v.x), 84, 'la gr') : '') + (v.e > 0.5 ? K.c(L.X(-v.x), 110, 8, 'fF') + K.l(L.X(0), 60, L.X(0), 140, 'lm d') : '') + (v.p ? K.t(170, 40, v.p, 'b ta') : ''); };
  xpLec('alg-11', [
    ['Contar y deber', xpMira('dibujo', 'Empecemos por la idea: los **naturales** cuentan; los **enteros** también pueden deber.', { dib: recta, v: { x: 3, d: 0, q: 0, e: 0, p: '' }, alto: 160 }, [
      ['1, 2, 3… sirven para contar: son los naturales.', {}, '$\\mathbb{N}$'],
      ['Un buzo está 3 metros sobre el agua y baja 5. ¿Dónde queda?', { d: 3, q: 1, x: -2 }, '$3 - 5 = -2$'],
      ['No hay natural para eso: hacen falta los negativos.', { q: 0 }, '$-2$'],
      ['Con el cero y los negativos se arman los enteros.', {}, '$\\mathbb{Z} = \\{\\ldots, -2, -1, 0, 1, 2, \\ldots\\}$'],
      ['Todo natural es entero, pero no al revés.', {}, '$\\mathbb{N} \\subset \\mathbb{Z}$'],
    ], '$\\mathbb{N} \\subset \\mathbb{Z}$: los enteros suman el cero y los negativos.'),
    xpMueve('Un ascensor está en el piso 4 y baja 7. Llévalo a donde queda.', 220, { x: 4, d: 4, q: 1, e: 0 }, [xpRegla('x', -6, 6, 'piso')], { x: -3 }, recta, '$4 - 7 = -3$: tercer sótano.', { lee: v => `$${v.x}$` })],
    ['El espejo del cero', xpMira('dibujo', 'Segunda idea: cada entero tiene un **opuesto**, a la misma distancia del cero.', { dib: recta, v: { x: 4, d: 0, q: 0, e: 0, p: '' }, alto: 160 }, [
      ['El 4 está a cuatro pasos del cero.', {}],
      ['Al otro lado, a los mismos pasos, está su opuesto: −4.', { e: 1 }, '$4 + (-4) = 0$'],
      ['El opuesto de −5 es 5: dos cambios de lado.', { x: -5 }, '$-(-5) = 5$'],
      ['Juntos siempre dan cero.', {}, '$a + (-a) = 0$'],
      ['El cero es su propio opuesto.', { x: 0 }, '$-0 = 0$'],
    ], 'El opuesto está a la misma distancia del cero y juntos dan 0.'),
    xpMueve('Mueve el punto hasta que su opuesto (el otro color) quede en **5**.', 220, { x: 2, d: 0, q: 0, e: 1 }, [xpRegla('x', -6, 6, 'punto')], { x: -5 }, recta, 'El opuesto de $-5$ es 5.', { lee: v => `$-(${v.x}) = ${-v.x}$` })],
    ['Restar es sumar el opuesto', xpMira('dibujo', 'Tercera idea: restar un negativo **quita una deuda**.', { dib: recta, v: { x: -2, d: -2, q: 0, e: 0, p: '' }, alto: 160 }, [
      ['Tienes −2: debes dos.', {}, '$-2$'],
      ['Te quitan una deuda de 5: quedas mejor.', { q: 1, x: 3, p: '−2 − (−5)' }, '$-2 - (-5)$'],
      ['Es lo mismo que sumar 5.', { p: '−2 + 5 = 3' }, '$-2 + 5 = 3$'],
      ['Siempre: restar es sumar el opuesto.', {}, '$a - b = a + (-b)$'],
    ], '$a - b = a + (-b)$.'),
    xpMueve('Lleva el punto al resultado de $-3 - (-7)$.', 220, { x: -3, d: -3, q: 1, e: 0 }, [xpRegla('x', -6, 6, 'resultado')], { x: 4 }, recta, '$-3 + 7 = 4$.', { lee: v => `$${v.x}$` })],
    ['Ahora sí, un problema', xpFila('A las 6 a. m. hay −5 °C; sube 9 y luego baja 7. Pon la temperatura después de cada cambio.', ['sube 9', 'baja 7'], ['4', '−3'], ['14', '3', '−4'], 'Desde −5, nueve pasos a la derecha; y desde ahí, siete a la izquierda.', '$-5 + 9 = 4$ y $4 - 7 = -3$.')],
  ], 'Los enteros tienen opuestos, y restar es sumar el opuesto.');

  // ---------------------------------------------------------------------------------------------------------- alg-11b
  const frac = (v, K) => { const d = Math.round(v.d), n = Math.round(v.n); return Array.from({ length: d }, (_, i) => K.r(20 + i * 300 / d, 50, 300 / d, 50, i < n ? 'fa' : 'fc')).join('') + K.t(170, 34, `${n}/${d}`, 'b ta') + (v.m > 0.5 ? XM.barra(K, 112, [[v.mn, '', 'fg'], [v.md - v.mn, '', 'fc']], { h: 26 }) : ''); };
  // La división como un recorrido de residuos: llega a 0 y para, o vuelve a uno anterior y se repite.
  const vDecimal = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x));
    const nodo = (x, y, s, t = 'fa') => K.c(x, y, 15, t) + K.t(x, y + 5, s);
    let h = K.t(14, 22, '3 ÷ 4', 'b', 'start') + K.f(c(v.e), VV.arista([46, 54], [122, 54], 15, 15, 'la') + VV.arista([122, 54], [198, 54], 15, 15, 'lo') +
      nodo(46, 54, '3') + nodo(122, 54, '2') + nodo(198, 54, '0', 'fo') + K.t(84, 44, '7', 'tg') + K.t(160, 44, '5', 'tg') + K.t(326, 60, '0.75', 'b to', 'end'));
    h += K.f(c(v.e - 1), K.t(14, 100, '2 ÷ 11', 'b', 'start') + K.arc(130, 130, 40, 165, 15, 'lg gr') + K.arc(130, 130, 40, 345, 195, 'lg gr') +
      K.ar(165, 116, 168, 122, 'lg gr') + K.ar(95, 144, 92, 138, 'lg gr') + nodo(90, 130, '2') + nodo(170, 130, '9') + K.t(130, 84, '1', 'tg') + K.t(130, 188, '8', 'tg') +
      `<g class="xv-orbita" style="transform-origin:130px 130px;--t:2.4s">${VV.punto(130, 90, 'fG', 4)}</g>` + K.t(326, 134, '0.18 18…', 'b tg', 'end'));
    let fila = K.t(170, 205, 'solo hay residuos de 0 a 10', 's tm');
    for (let r = 0; r <= 10; r++) fila += K.c(30 + r * 28, 226, 11, r === 2 || r === 9 ? 'fg' : 'fc') + K.t(30 + r * 28, 230, r, 's');
    return h + K.f(c(1 - Math.abs(v.e - 3) * 1.5), fila) + K.f(c((v.e - 3.4) * 2), VV.chip(170, 218, '0.18 18… = 18/99 = 2/11', 'fa'));
  };
  xpLec('alg-11b', [
    ['Partes iguales', xpMira('dibujo', 'Empecemos por la idea: un **racional** es un reparto en partes iguales.', { dib: frac, v: { d: 1, n: 1 }, alto: 130 }, [
      ['Una cinta entera, sin cortes.', {}],
      ['Se parte en 5 pedazos iguales: cada uno es un quinto.', { d: 5, n: 1 }, '$\\tfrac15$'],
      ['Tomamos tres: tres quintos.', { n: 3 }, '$\\tfrac35$'],
      ['Abajo, en cuántas partes; arriba, cuántas se toman.', {}, '$\\tfrac{a}{b}, \\ b \\neq 0$'],
      ['Abajo no puede ir 0: no se puede partir en cero pedazos.', {}, '$b \\neq 0$'],
    ], 'Racional: un cociente de enteros con denominador distinto de 0.'),
    xpMueve('Arma $\\tfrac{4}{7}$ de la cinta.', 240, { d: 2, n: 1 }, [xpRegla('d', 2, 9, 'partes'), xpRegla('n', 0, 9, 'tomadas')], { d: 7, n: 4 }, frac, 'Siete partes y cuatro tomadas.', { lee: v => `$\\tfrac{${v.n}}{${v.d}}$` })],
    ['El mismo pedazo', xpMira('dibujo', 'Segunda idea: fracciones distintas pueden valer **lo mismo**.', { dib: frac, v: { d: 3, n: 2, m: 1, mn: 2, md: 3 }, alto: 150 }, [
      ['Arriba, dos tercios. Abajo, la misma cantidad sin cortes.', {}, '$\\tfrac23$'],
      ['Cortamos cada tercio en dos: seis pedazos, cuatro tomados.', { d: 6, n: 4 }, '$\\tfrac46$'],
      ['El largo no cambió: se multiplicó arriba y abajo por 2.', {}, '$\\tfrac23 = \\tfrac46$'],
      ['Al revés, dividir arriba y abajo simplifica.', { d: 3, n: 2 }, '$\\tfrac46 = \\tfrac23$'],
    ], 'Multiplicar o dividir arriba y abajo por lo mismo no cambia el valor.'),
    xpMueve('Con **12** partes, toma las que valen lo mismo que la barra de abajo, $\\tfrac34$.', 230, { d: 12, n: 2, m: 1, mn: 3, md: 4 }, [xpRegla('n', 0, 12, 'tomadas')], { n: 9 }, frac, '$\\tfrac34 = \\tfrac{9}{12}$.', { lee: v => `$\\tfrac{${v.n}}{12}$` })],
    ['Decimales que paran o se repiten', xpMira('dibujo', 'Tercera idea: al dividir, el decimal **se detiene** o **se repite**.', { dib: vDecimal, v: { e: 0 }, alto: 242 }, [
      ['3 ÷ 4: el residuo llega a cero y se detiene.', { e: 1 }, '$\\tfrac34 = 0.75$'],
      ['2 ÷ 11: los residuos se repiten y las cifras también.', { e: 2 }, '$\\tfrac{2}{11} = 0.\\overline{18}$'],
      ['Solo hay unos pocos residuos posibles: tarde o temprano vuelve alguno.', { e: 3 }],
      ['Y al revés: todo decimal que para o se repite viene de una fracción.', { e: 4 }, '$0.\\overline{18} = \\tfrac{18}{99} = \\tfrac{2}{11}$'],
    ], 'Racional = decimal que termina o que se repite.'),
    xpFila('Pon cada decimal bajo su fracción.', ['1/4', '4/9', '7/20'], ['0.25', '0.444…', '0.35'], ['0.4', '0.14', '0.49'], 'Los novenos se repiten; los cuartos y veinteavos se vuelven centésimos.', 'Dos se detienen y los novenos se repiten.')],
    ['Ahora sí, un problema', xpMueve('De una pista de 1 km, Iván corrió $\\tfrac25$. Con marcas cada **décimo**, ¿cuántas marcas pasó?', 230, { d: 10, n: 0, m: 1, mn: 2, md: 5 }, [xpRegla('n', 0, 10, 'décimos')], { n: 4 }, frac, '$\\tfrac25 = \\tfrac{4}{10} = 0.4$.', { lee: v => `$\\tfrac{${v.n}}{10}$` })],
  ], 'Un racional es un reparto: muchas fracciones lo nombran y su decimal para o se repite.');

  // ---------------------------------------------------------------------------------------------------------- alg-11c
  const diag = (v, K) => K.p([[40, 150], [40 + v.l * 40, 150], [40 + v.l * 40, 150 - v.l * 40], [40, 150 - v.l * 40]], 'fa') + K.l(40, 150, 40 + v.l * 40, 150 - v.l * 40, 'lf gr') + K.f(v.g, K.ar(40, 170, 40 + v.l * 56.57, 170, 'lf gr') + K.t(50 + v.l * 56.57, 176, v.t || '√2', 'b tf', 'start'));
  const lupa = (v, K) => { const a = Math.round(v.a * 10) / 10, L = XM.linea(K, 0, 6, 90); return L.s + K.r(L.X(v.a), 70, L.X(v.a + v.w) - L.X(v.a), 40, 'fa') + K.t(170, 40, `${K.sig(a * a)}  y  ${K.sig((a + v.w) ** 2)}`, 'b ta'); };
  xpLec('alg-11c', [
    ['Un largo sin fracción', xpMira('dibujo', 'Empecemos por la idea: hay largos que **ninguna fracción** mide.', { dib: diag, v: { l: 2, g: 0 }, alto: 190 }, [
      ['Un cuadrado de lado 1. Su diagonal parte la figura en dos triángulos.', {}],
      ['Por Pitágoras, la diagonal al cuadrado es 1 + 1.', {}, '$d^2 = 1^2 + 1^2 = 2$'],
      ['La diagonal mide raíz de dos.', { g: 1 }, '$d = \\sqrt2$'],
      ['Su decimal ni para ni se repite: 1.41421356…', {}, '$1.41421356\\ldots$'],
      ['No es racional: se llama **irracional**. π es otro.', {}, '$\\sqrt2, \\pi \\in \\mathbb{I}$'],
    ], 'Irracional: su decimal no termina ni se repite.'),
    xpFila('Pon cada número en su familia más pequeña.', ['√9', '−2.5', '√5'], ['natural', 'racional', 'irracional'], ['entero'], 'Primero calcula la raíz si es exacta. −2.5 es una división de enteros.', '$\\sqrt9 = 3$ es natural; $\\sqrt5$ no es exacta.')],
    ['Encerrar una raíz', xpMira('dibujo', 'Segunda idea: una raíz se **encierra** entre dos números que sí conocemos.', { dib: lupa, v: { a: 2, w: 1 }, alto: 130 }, [
      ['¿Dónde está raíz de siete? Probemos entre 2 y 3.', {}],
      ['Dos al cuadrado es 4 y tres al cuadrado, 9. El 7 queda en medio.', {}, '$2 < \\sqrt7 < 3$'],
      ['Se angosta: 2.5 al cuadrado es 6.25.', { a: 2.5, w: 0.5 }, '$2.5 < \\sqrt7 < 3$'],
      ['Y 2.6 al cuadrado es 6.76; 2.7, 7.29.', { a: 2.6, w: 0.1 }, '$2.6 < \\sqrt7 < 2.7$'],
      ['Nunca se llega exacto, pero se puede acercar cuanto se quiera.', {}, '$\\sqrt7 \\approx 2.65$'],
    ], 'Si $a^2 < n < b^2$, entonces $a < \\sqrt{n} < b$.'),
    xpMueve('Mueve la ventana de ancho 1 hasta encerrar $\\sqrt{20}$.', 190, { a: 0, w: 1 }, [xpRegla('a', 0, 4, 'empieza en')], { a: 4 }, lupa, '$4^2 = 16$ y $5^2 = 25$.', { lee: v => `$${v.a}^2 = ${v.a ** 2}, \\ ${v.a + 1}^2 = ${(v.a + 1) ** 2}$` })],
    ['La recta llena', xpMira('dibujo', 'Tercera idea: racionales e irracionales juntos llenan la recta: los **reales**.', { dib: (v, K) => { const L = XM.linea(K, -2, 4, 80); return L.s + [[-1.5, 'fa', 1], [0.75, 'fa', 1], [2, 'fa', 1], [1.414, 'fF', 2], [3.1416, 'fF', 2]].map(([x, c, k]) => K.f(v.n - k + 1, K.c(L.X(x), 80, 6, c))).join('') + K.f(v.n - 2, K.r(L.X(-2), 76, 292, 8, 'fo')); }, v: { n: 0 }, alto: 120 }, [
      ['Primero, algunos racionales en la recta.', { n: 1 }, '$\\mathbb{Q}$'],
      ['Entre dos racionales cualquiera siempre hay otro.', {}, '$\\tfrac{a+b}{2}$'],
      ['Aun así quedan huecos: ahí están los irracionales.', { n: 2 }, '$\\mathbb{I}$'],
      ['Juntos, sin huecos, son los reales.', { n: 3 }, '$\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$'],
    ], '$\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$ y $\\mathbb{Q} \\cap \\mathbb{I} = \\varnothing$.'),
    xpFila('Ordena de menor a mayor.', ['1.º', '2.º', '3.º'], ['1.4', '√2', '3/2'], [], 'Raíz de dos vale 1.414…', '$1.4 < 1.414\\ldots < 1.5$.')],
    ['Ahora sí, un problema', xpMueve('Un jardín cuadrado tiene **30** m² de área. ¿Entre qué enteros está su lado? Mueve la ventana (hasta 6).', 190, { a: 0, w: 1 }, [xpRegla('a', 0, 5, 'empieza en')], { a: 5 }, lupa, '$5^2 = 25 < 30 < 36 = 6^2$.', { lee: v => `$${v.a ** 2} \\ \\text{y} \\ ${(v.a + 1) ** 2}$` })],
  ], 'Los irracionales llenan los huecos; juntos con los racionales son los reales.');

  // ---------------------------------------------------------------------------------------------------------- alg-12b
  const rec = (v, K) => XM.reja(K, 40, 30, v.b, v.a, 26, 'fa') + XM.reja(K, 40 + v.b * 26 + v.s * 24, 30, v.c, v.a, 26, 'fg');
  xpLec('alg-12b', [
    ['Cambiar y agrupar', xpMira('dibujo', 'Empecemos por la idea: sumar y multiplicar dejan **cambiar el orden** y **agrupar**.', { dib: (v, K) => K.f(1 - v.g, XM.reja(K, 60, 20, 5, 3, 30)) + K.f(v.g, XM.reja(K, 120, 20, 3, 5, 26, 'fg')), v: { g: 0 }, alto: 165 }, [
      ['Una bandeja de 3 filas con 5 panes.', {}, '$3 \\cdot 5$'],
      ['Se gira: 5 filas de 3. Son los mismos panes.', { g: 1 }, '$5 \\cdot 3$'],
      ['Es la propiedad **conmutativa**: vale para sumar y para multiplicar.', {}, '$a \\cdot b = b \\cdot a$'],
      ['La **asociativa** deja escoger qué se hace primero.', {}, '$(a + b) + c = a + (b + c)$'],
      ['Restar y dividir no dejan: 8 − 3 no es 3 − 8.', {}, '$8 - 3 \\neq 3 - 8$'],
    ], 'Conmutativa cambia el orden; asociativa, la agrupación. Solo suma y producto.'),
    xpFila('Agrupa para calcular fácil: $25 \\cdot 7 \\cdot 4$. Pon la pareja y el resultado.', ['25 · 4', 'por 7'], ['100', '700'], ['175', '28', '107'], 'Cambia el orden: multiplica 25 por 4 antes.', '$(25 \\cdot 4) \\cdot 7 = 700$.')],
    ['Repartir', xpMira('dibujo', 'Segunda idea: la **distributiva** une la suma con el producto.', { dib: rec, v: { a: 3, b: 4, c: 3, s: 1 }, alto: 120 }, [
      ['Dos bloques de 3 filas: uno de 4 y otro de 3.', {}, '$3 \\cdot 4 + 3 \\cdot 3$'],
      ['Se juntan: un solo bloque de 3 filas y 7 columnas.', { s: 0 }, '$3 \\cdot (4 + 3)$'],
      ['Son los mismos cuadros: 12 y 9, o 21 de una vez.', {}, '$3(4 + 3) = 12 + 9$'],
      ['Separar es distribuir; juntar es sacar factor común.', { s: 1 }, '$a(b + c) = ab + ac$'],
    ], '$a(b + c) = ab + ac$: se lee en los dos sentidos.'),
    xpMueve('Haz que los dos bloques sumen **32** cuadros con 4 filas y el primero de 5 columnas.', 260, { a: 4, b: 5, c: 1, s: 0.5 }, [xpRegla('c', 1, 6, 'columnas del segundo')], { c: 3 }, rec, '$4(5 + 3) = 32$.', { lee: v => `$4(5 + ${v.c}) = ${4 * (5 + v.c)}$` })],
    ['Neutros e inversos', xpMira('dibujo', 'Tercera idea: hay números que **no cambian nada** y otros que **deshacen**.', { dib: (v, K) => { const L = XM.linea(K, -4, 4, 60); return L.s + K.c(L.X(v.x), 60, 8, 'fA') + K.t(170, 116, v.p, 'b ta'); }, v: { x: 3, p: '3 + 0 = 3' }, alto: 140 }, [
      ['Sumar 0 deja igual: es el neutro de la suma.', {}, '$a + 0 = a$'],
      ['Su inverso aditivo lo lleva a 0.', { x: 0, p: '3 + (−3) = 0' }, '$a + (-a) = 0$'],
      ['Multiplicar por 1 deja igual.', { x: 4, p: '4 · 1 = 4' }, '$a \\cdot 1 = a$'],
      ['El recíproco lo lleva a 1.', { x: 1, p: '4 · 1/4 = 1' }, '$a \\cdot \\tfrac1a = 1$'],
      ['El 0 no tiene recíproco: nada por 0 da 1.', { x: 0, p: '0 · ? = 1' }, '$a \\neq 0$'],
    ], 'Neutros: 0 y 1. Inversos: el opuesto lleva a 0; el recíproco, a 1.'),
    xpFila('Pon lo que deshace cada cosa.', ['+ (−6)', '· 5/3', '· (−2)'], ['+ 6', '· 3/5', '· (−1/2)'], ['· 2', '− 6', '· 5/3'], 'A una suma la deshace el opuesto; a un producto, el recíproco, que conserva el signo.', 'Opuesto para la suma; recíproco para el producto.')],
    ['Ahora sí, un problema', xpFila('6 cajas con 18 limas y 6 con 12 limones. Saca el 6 y calcula.', ['18 + 12', 'por 6'], ['30', '180'], ['108', '72', '36'], 'Es $6 \\cdot 18 + 6 \\cdot 12$: junta primero.', '$6(18 + 12) = 6 \\cdot 30 = 180$.')],
  ], 'Cambiar, agrupar, repartir y deshacer: con eso se mueve todo el álgebra.');

  // ---------------------------------------------------------------------------------------------------------- alg-12c
  const giro = (v, K) => { const L = XM.linea(K, -8, 8, 100, { p: 2 }); return L.s + K.ar(L.X(0), 78, L.X(v.x), 78, 'la gr') + K.t(170, 40, v.p || '', 'b ta'); };
  // Restar es caminar con la flecha opuesta; dividir es contar con el recíproco.
  const vDisfraz = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), L = XM.linea(K, 0, 12, 54, { p: 2 }), x = 10 - 4 * c(v.e);
    let h = L.s + K.c(L.X(10), 54, 5, 'fM') + K.ar(L.X(10), 34, L.X(x), 34, 'lf gr') + K.c(L.X(x), 54, 7, 'fA') + K.f(c(v.e), K.t(L.X(8), 22, '10 + (−4) = 6', 'tf'));
    h += K.f(c(v.e - 1), XM.barra(K, 96, [[1, '4', 'fa'], [1, '', 'fc'], [1, '', 'fc']], { h: 28 }) + K.t(170, 140, '12 ÷ 3 = 12 · ⅓ = 4', 's'));
    let quintos = '';
    for (let i = 0; i < 5; i++) quintos += K.r(20 + i * 60, 154, 60, 26, i < 2 ? 'fa' : i < 4 ? 'fg' : 'ff') + K.t(50 + i * 60, 171, '⅕', 's');
    h += K.f(c(v.e - 2), quintos + K.t(170, 198, 'en 1 caben 2½ de ⅖ · en 12, caben 30', 's'));
    return h + K.f(c(v.e - 3), VV.chip(170, 224, '÷ 0: no existe', 'ff'));
  };
  // El área y la balanza: cuándo un producto da cero y qué se puede cancelar.
  const vCero = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k)), h0 = 90 * (1 - c(v.e));
    let s = K.f(c((1.5 - v.e) * 2), K.r(70, 150 - h0, 200, h0, 'fa', 2) + K.l(70, 150, 270, 150, 'la gr') + K.t(170, 170, 'ancho a', 's tm') +
      K.t(62, 150 - h0 / 2 + 4, h0 > 6 ? 'alto b' : 'alto 0', 's tm', 'end') + VV.num(170, 40, `área = ${Math.round(h0 / 30)} · a`, '', 'ta'));
    s += K.f(ver(2), K.l(40, 110, 150, 110, 'la gr') + K.t(95, 134, 'b = 0', 'ta') + K.l(250, 50, 250, 150, 'lg gr') + K.t(250, 170, 'a = 0', 'tg') + K.t(170, 110, 'o', 'b tm') + K.t(170, 30, 'sin área', 'b'));
    // Balanza: tres x contra tres sietes; se quitan dos grupos a cada lado.
    let bal = K.l(30, 140, 150, 140, '') + K.l(190, 140, 310, 140, '') + K.l(90, 140, 90, 156) + K.l(250, 140, 250, 156) + K.l(90, 156, 250, 156) + K.p([[170, 156], [152, 184], [188, 184]], 'fc');
    for (let k = 0; k < 3; k++) {
      const op = k ? c(1 - v.q * 1.4) + 0.12 : 1, y = 140 - 30 * (k + 1);
      bal += K.f(op, K.r(70, y + 2, 40, 26, 'fa', 6) + K.t(90, y + 20, 'x') + K.r(230, y + 2, 40, 26, 'fg', 6) + K.t(250, y + 20, '7'));
    }
    s += K.f(ver(3), bal + K.t(170, 30, v.q > 0.5 ? 'x = 7' : '3x = 3 · 7', 'b ta') + K.t(170, 214, 'quitar lo mismo no la inclina', 's tm'));
    return s + K.f(c((v.e - 3.5) * 2), K.l(90, 150, 90, 124, 'la gr') + K.l(250, 150, 250, 40, 'lg gr') + K.l(40, 150, 300, 150, 'lm') + K.t(90, 170, 'alto 2', 'ta') + K.t(250, 170, 'alto 9', 'tg') +
      K.t(170, 196, 'ancho 0: las dos áreas son 0', 's') + K.t(170, 218, 'pero 2 ≠ 9', 'tf'));
  };
  xpLec('alg-12c', [
    ['Restar y dividir se deshacen', xpMira('dibujo', 'Empecemos por la idea: restar y dividir son **sumar y multiplicar disfrazados**.', { dib: vDisfraz, v: { e: 0 }, alto: 240 }, [
      ['Restar 4 es sumar su opuesto.', { e: 1 }, '$a - b = a + (-b)$'],
      ['Dividir entre 3 es multiplicar por su recíproco.', { e: 2 }, '$a \\div b = a \\cdot \\tfrac1b$'],
      ['Por eso, dividir entre dos quintos es multiplicar por cinco medios.', { e: 3 }, '$12 \\cdot \\tfrac52 = 30$'],
      ['Y por eso no se divide entre 0: no tiene recíproco.', { e: 4 }, '$a \\div 0 \\ \\text{no existe}$'],
    ], 'Restar: sumar el opuesto. Dividir: multiplicar por el recíproco.'),
    xpFila('Pon cada resultado.', ['8 ÷ 1/2', '6 ÷ 3/4', '−5 − (−9)'], ['16', '8', '4'], ['4.5', '−14', '2'], 'Multiplica por el recíproco; y quitar −9 es sumar 9.', '$8 \\cdot 2$, $6 \\cdot \\tfrac43$ y $-5 + 9$.')],
    ['Por qué menos por menos es más', xpMira('dibujo', 'Segunda idea: multiplicar por −1 **voltea** la flecha.', { dib: giro, v: { x: 3, p: '3' }, alto: 140 }, [
      ['Una flecha de 3 hacia la derecha.', {}],
      ['Por 2: el doble de larga, misma dirección.', { x: 6, p: '2 · 3 = 6' }, '$2 \\cdot 3 = 6$'],
      ['Por −2: el doble de larga y volteada.', { x: -6, p: '−2 · 3 = −6' }, '$-2 \\cdot 3 = -6$'],
      ['Otra vez por −1: se voltea y vuelve a la derecha.', { x: 6, p: '(−1)(−6) = 6' }, '$(-1)(-6) = 6$'],
      ['Dos vueltas dejan la flecha como estaba.', {}, '$(-a)(-b) = ab$'],
    ], 'Cada factor negativo voltea; dos vueltas se anulan.'),
    xpMueve('Lleva la flecha a $(-2)(-4)$.', 200, { x: -4, p: '' }, [xpRegla('x', -8, 8, 'flecha', 2)], { x: 8 }, giro, 'Dos negativos: $8$.', { lee: v => `$${v.x}$` })],
    ['El cero y cancelar', xpMira('dibujo', 'Tercera idea: si un producto da 0, **algún factor es 0**; y se cancela lo que no es 0.', { dib: vCero, v: { e: 0, q: 0 }, alto: 228 }, [
      ['Cero veces cualquier cosa es cero.', { e: 1 }, '$a \\cdot 0 = 0$'],
      ['Si el producto da cero, alguno de los factores lo es.', { e: 2 }, '$ab = 0 \\Rightarrow a = 0 \\text{ o } b = 0$'],
      ['Un factor que no es 0 se puede cancelar a ambos lados.', { e: 3, q: 1 }, '$3x = 3 \\cdot 7$'],
      ['El 0 no se cancela: borraría números distintos.', { e: 4 }, '$0 \\cdot 2 = 0 \\cdot 9$'],
    ], 'Producto 0: algún factor es 0. Se cancela solo lo que no es 0.'),
    xpFila('$(x - 3)(x + 8) = 0$. Pon los valores de x, de menor a mayor.', ['menor', 'mayor'], ['−8', '3'], ['8', '−3', '0'], 'Cada paréntesis puede ser el que vale 0.', '$x = -8$ o $x = 3$.')],
    ['Ahora sí, un problema', xpMueve('Un submarino baja 2 m por minuto: velocidad −2. ¿A qué altura, respecto de ahora, estaba **hace 3 minutos**?', 200, { x: 0, p: '' }, [xpRegla('x', -8, 8, 'altura', 2)], { x: 6 }, giro, '$(-2)(-3) = 6$: seis metros más arriba.', { lee: v => `$${v.x}$` })],
  ], 'Los signos y el cero salen de los axiomas: no hay que creerlos, se deducen.');

  // ---------------------------------------------------------------------------------------------------------- alg-12d
  const ord = (v, K) => { const L = XM.linea(K, -8, 8, 100, { p: 2 }); return L.s + K.c(L.X(v.a), 100, 8, 'fA') + K.t(L.X(v.a), 82, 'a', 'ta') + K.c(L.X(v.b), 100, 8, 'fF') + K.t(L.X(v.b), 82, 'b', 'tf') + K.t(170, 40, v.p || '', 'b'); };
  const tramo = (v, K) => { const L = XM.linea(K, -8, 8, 100, { p: 2 }); return L.s + K.r(L.X(v.c - v.r), 94, L.X(v.c + v.r) - L.X(v.c - v.r), 12, 'fa') + K.c(L.X(v.c), 100, 5, 'fF') + K.l(L.X(v.c), 70, L.X(v.c + v.r), 70, 'lf') + K.t(L.X(v.c + v.r / 2), 62, `${K.sig(v.r)}`, 's tf'); };
  xpLec('alg-12d', [
    ['Quién va a la izquierda', xpMira('dibujo', 'Empecemos por la idea: **menor** es estar a la izquierda.', { dib: ord, v: { a: -4, b: 1, p: 'a < b' }, alto: 140 }, [
      ['a está a la izquierda de b: a es menor.', {}, '$a < b$'],
      ['Sumar lo mismo a los dos los corre juntos: el orden sigue.', { a: -1, b: 4, p: 'a + 3 < b + 3' }, '$a + c < b + c$'],
      ['Por un positivo, se estiran: el orden sigue.', { a: -2, b: 8, p: '' }, '$c > 0: \\ ac < bc$'],
      ['Por un negativo, se voltean como en un espejo: ¡cambia el orden!', { a: 2, b: -8, p: '−a > −b' }, '$c < 0: \\ ac > bc$'],
    ], 'Al multiplicar por un negativo, la desigualdad se voltea.'),
    xpFila('Pon el signo que va.', ['−7 □ −2', '(−1)(−7) □ (−1)(−2)', '−7 + 10 □ −2 + 10'], ['<', '>', '<'], ['='], 'El −1 voltea; sumar no.', 'Solo el producto por un negativo cambia el sentido.')],
    ['La distancia', xpMira('dibujo', 'Segunda idea: el **valor absoluto** es una distancia, y nunca es negativa.', { dib: tramo, v: { c: 0, r: 5 }, alto: 130 }, [
      ['El valor absoluto de −5 es 5: su distancia al cero.', {}, '$|-5| = 5$'],
      ['El de 5 también: están igual de lejos.', {}, '$|5| = 5$'],
      ['La distancia entre dos números es el valor absoluto de su resta.', { c: 2, r: 4 }, '$|6 - 2| = 4$'],
      ['Los que están a 4 del 2 son dos: 6 y −2.', {}, '$|x - 2| = 4$'],
    ], '$|x - c|$ es la distancia de x a c.'),
    xpMueve('Mueve la distancia hasta que los bordes queden en **−7 y 3**.', 200, { c: -2, r: 1 }, [xpRegla('r', 1, 6, 'distancia')], { r: 5 }, tramo, '$|x + 2| = 5$: $-7$ y $3$.', { lee: v => `$|x + 2| = ${v.r}$` })],
    ['Cerca o lejos', xpMira('dibujo', 'Tercera idea: «menor que» es **cerca**; «mayor que» es **lejos**.', { dib: tramo, v: { c: 1, r: 0 }, alto: 130 }, [
      ['Los números a menos de 3 del 1: crece desde el 1.', { r: 3 }, '$|x - 1| < 3$'],
      ['Es un solo tramo: entre −2 y 4.', {}, '$-2 < x < 4$'],
      ['Lejos es lo demás: dos pedazos.', {}, '$|x - 1| > 3: \\ x < -2 \\text{ o } x > 4$'],
      ['Y una distancia menor que −1 no existe.', {}, '$|x| < -1: \\ \\varnothing$'],
    ], 'Cerca: un tramo. Lejos: dos pedazos.'),
    xpMueve('Arma $|x - 2| \\le 4$: pon el centro y la distancia.', 250, { c: 0, r: 1 }, [xpRegla('c', -4, 4, 'centro'), xpRegla('r', 1, 4, 'distancia')], { c: 2, r: 4 }, tramo, 'Centro 2 y distancia 4: de $-2$ a $6$.', { lee: v => `$[${v.c - v.r}, ${v.c + v.r}]$` })],
    ['Ahora sí, un problema', xpMueve('Un horno trabaja bien entre −1 y 7 unidades de su escala. Escríbelo como $|x - c| \\le r$: halla c y r.', 250, { c: 0, r: 1 }, [xpRegla('c', -4, 4, 'centro c'), xpRegla('r', 1, 4, 'distancia r')], { c: 3, r: 4 }, tramo, 'El medio es 3 y los bordes están a 4: $|x - 3| \\le 4$.', { lee: v => `$[${v.c - v.r}, ${v.c + v.r}]$` })],
  ], 'Orden es izquierda o derecha; valor absoluto es distancia.');
}
;
//#archivo js/explora-alg-mundos-3-5.js
// Álgebra · mundos 3 (Escalas y Proporciones), 4 (Exponentes y Radicales) y 5 (Sucesiones y Series), Explora. Ejemplos propios.
{
  // ---------------------------------------------------------------------------------------------------------- alg-12
  const dosB = (v, K) => XM.bolas(K, 40, 50, v.a, 'fa', 24, 10) + XM.bolas(K, 40, 90, v.b, 'fg', 24, 10) + (v.p ? K.t(170, 136, v.p, 'b ta') : '');
  const parte = (v, K) => XM.barra(K, 50, [...Array.from({ length: Math.round(v.a) }, () => [1, '', 'fa']), ...Array.from({ length: Math.round(v.b) }, () => [1, '', 'fg'])], { h: 44 }) + K.t(170, 34, `${Math.round(v.a)} : ${Math.round(v.b)}`, 'b ta');
  xpLec('alg-12', [
    ['Comparar dividiendo', xpMira('dibujo', 'Empecemos por la idea: una **razón** compara dividiendo.', { dib: dosB, v: { a: 8, b: 4, p: '' }, alto: 150 }, [
      ['Un arroz con 8 tazas de agua y 4 de arroz.', {}],
      ['Restando, hay 4 más de agua. Dividiendo, hay el doble.', { p: '8 : 4' }, '$\\tfrac84 = 2$'],
      ['Con 4 de agua y 2 de arroz sabe igual: la razón es la misma.', { a: 4, b: 2, p: '4 : 2 = 2 : 1' }, '$\\tfrac42 = 2$'],
      ['La resta cambió; la razón, no.', {}, '$8 : 4 = 4 : 2$'],
      ['El orden importa: agua a arroz no es arroz a agua.', { p: '2 : 1 ≠ 1 : 2' }, '$2 : 1 \\neq 1 : 2$'],
    ], 'La razón de a a b es $\\tfrac{a}{b}$; se conserva al agrandar las dos partes por igual.'),
    xpMueve('Con **9** tazas de agua, pon el arroz para conservar la razón 3 : 1.', 220, { a: 9, b: 1, p: '' }, [xpRegla('b', 1, 8, 'tazas de arroz')], { b: 3 }, dosB, '$9 : 3 = 3 : 1$.', { lee: v => `$9 : ${v.b}$` })],
    ['Parte y todo', xpMira('dibujo', 'Segunda idea: de una razón salen las **fracciones del todo**.', { dib: parte, v: { a: 2, b: 3 }, alto: 120 }, [
      ['Una pintura lleva 2 partes de rojo por 3 de blanco.', {}, '$2 : 3$'],
      ['Son 5 partes en total.', {}, '$2 + 3 = 5$'],
      ['El rojo es dos quintos del total, no dos tercios.', {}, '$\\tfrac25$'],
      ['Dos tercios compara rojo con blanco.', {}, '$\\tfrac23$'],
    ], 'Si la razón es a : b, la primera parte es $\\tfrac{a}{a+b}$ del todo.'),
    xpFila('La razón de gatos a perros es 3 : 5 y hay 40 animales. Completa.', ['una parte', 'gatos', 'perros'], ['5', '15', '25'], ['8', '24', '16'], 'Son ocho partes iguales.', '$40 \\div 8 = 5$: $15$ gatos y $25$ perros.')],
    ['Por cada uno', xpMira('dibujo', 'Tercera idea: la **tasa** dice cuánto por cada uno.', { dib: (v, K) => XM.barra(K, 50, Array.from({ length: Math.round(v.k) }, () => [1, v.t, 'fa']), { h: 44, T: 4 }) + K.t(170, 34, v.p, 'b ta'), v: { k: 4, t: '', p: '240 km en 4 h' }, alto: 120 }, [
      ['Un tren hace 240 km en 4 horas.', {}, '$\\tfrac{240}{4}$'],
      ['Se reparte en cuatro horas iguales: 60 por hora.', { t: '60' }, '$60 \\ \\tfrac{\\text{km}}{\\text{h}}$'],
      ['En una hora, 60.', { k: 1, p: '60 km en 1 h' }, '$60$'],
      ['En tres horas, tres veces eso.', { k: 3, p: '180 km en 3 h' }, '$3 \\cdot 60 = 180$'],
    ], 'La tasa por unidad permite comparar y calcular cualquier cantidad.'),
    xpFila('A: 6 libras por 24 mil. B: 4 libras por 18 mil. Pon el precio por libra (en miles) y la más barata.', ['A', 'B', 'barata'], ['4', '4.5', 'tienda A'], ['tienda B', '6'], 'Divide pesos entre libras en cada una.', '$24 \\div 6 = 4$ y $18 \\div 4 = 4.5$.')],
    ['Ahora sí, un problema', xpFila('Una mezcla lleva 3 partes de té por 1 de miel. Para 20 vasos, ¿cuántos de cada una?', ['té', 'miel'], ['15', '5'], ['60', '10', '4'], 'Son cuatro partes: ¿de cuántos vasos cada una?', '$20 \\div 4 = 5$: 15 y 5.')],
  ], 'Razón: comparar dividiendo. Se conserva al escalar y reparte el todo.');

  // ---------------------------------------------------------------------------------------------------------- alg-12e
  const rayo = (v, K) => { const P = XM.plano(K, 0, 6, 0, 12, { H: 170, gy: 2 }); return P.s + XM.curva(K, P, x => v.k * x) + K.c(P.X(v.x), P.Y(v.k * v.x), 6, 'fA') + K.t(P.X(v.x) - 10, P.Y(v.k * v.x) - 8, `(${K.sig(v.x)}, ${K.sig(v.k * v.x)})`, 's', 'end'); };
  const hip = (v, K) => { const P = XM.plano(K, 0, 12, 0, 12, { H: 190, g: 2 }); const y = 24 / v.x; return P.s + XM.curva(K, P, x => 24 / x) + `<rect class="xf fa" x="${P.X(0)}" y="${P.Y(y)}" width="${P.X(v.x) - P.X(0)}" height="${P.Y(0) - P.Y(y)}"/>` + K.c(P.X(v.x), P.Y(y), 6, 'fA') + K.t(Math.min(P.X(v.x) + 8, 236), Math.max(18, P.Y(y) - 8), `${K.sig(v.x)} · ${K.sig(y)} = 24`, 's', 'start'); };
  // Dos barras iguales y, en cruz, dos rectángulos de la misma área.
  const vCruz = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x));
    const barra = (y, d, n, tono, rot) => { let s = ''; for (let i = 0; i < d; i++) s += K.r(20 + i * 270 / d, y, 270 / d, 26, i < n && v.e > 0.5 ? tono : 'fc', 2); return s + K.t(298, y + 18, rot, '', 'start'); };
    const reja = (x, y, a, b, tono) => { let s = K.r(x, y, a * 7, b * 7, tono, 2); for (let i = 1; i < a; i++) s += K.l(x + i * 7, y, x + i * 7, y + b * 7, 'lr'); for (let j = 1; j < b; j++) s += K.l(x, y + j * 7, x + a * 7, y + j * 7, 'lr'); return s; };
    let h = barra(14, 6, 4, 'fa', '4/6') + barra(50, 15, 10, 'fg', '10/15') + K.f(c(v.e), K.l(200, 8, 200, 82, 'lf d') + K.t(200, 96, '⅔ las dos', 's tf'));
    h += K.f(c(v.e - 1), reja(30, 130, 15, 4, 'fa') + reja(214, 116, 10, 6, 'fg') + K.t(82, 118, '4 · 15', 'ta') + K.t(249, 108, '6 · 10', 'tg'));
    h += K.f(c(v.e - 2) * c((3.6 - v.e) * 2), K.t(82, 180, '60 cuadros', 's') + K.t(249, 180, '60 cuadros', 's') + K.t(174, 150, '=', 'B'));
    return h + K.f(c((v.e - 3.4) * 2), VV.chip(170, 196, 'a/b = c/d  ⇔  a·d = b·c', 'fa'));
  };
  xpLec('alg-12e', [
    ['Dos razones iguales', xpMira('dibujo', 'Empecemos por la idea: una **proporción** son dos razones iguales.', { dib: vCruz, v: { e: 0 }, alto: 214 }, [
      ['Cuatro sextos y diez quinceavos: las dos valen dos tercios.', { e: 1 }, '$\\tfrac46 = \\tfrac{10}{15}$'],
      ['En cruz: 4 por 15 y 6 por 10.', { e: 2 }, '$4 \\cdot 15 = 6 \\cdot 10$'],
      ['Dan lo mismo. Siempre pasa si las razones son iguales.', { e: 3 }, '$60 = 60$'],
      ['Con eso se halla el que falte.', { e: 4 }, '$\\tfrac{a}{b} = \\tfrac{c}{d} \\Leftrightarrow ad = bc$'],
    ], '$\\tfrac{a}{b} = \\tfrac{c}{d}$ cuando $ad = bc$.'),
    xpFila('Completa: $\\tfrac{6}{9} = \\tfrac{14}{x}$.', ['9 · 14', 'x'], ['126', '21'], ['84', '17', '20'], 'Seis por x es lo mismo que nueve por catorce.', '$x = \\tfrac{126}{6} = 21$.')],
    ['Crecen juntas', xpMira('dibujo', 'Segunda idea: en la **directa**, el cociente no cambia y la gráfica es una recta por el origen.', { dib: rayo, v: { k: 2, x: 1 }, alto: 180 }, [
      ['Cada metro de cinta vale 2 mil: un metro, dos mil.', {}, '$\\tfrac21 = 2$'],
      ['Al doble de metros, el doble de pesos.', { x: 2 }, '$\\tfrac42 = 2$'],
      ['Con 5 metros, 10 mil. El cociente sigue en 2.', { x: 5 }, '$\\tfrac{10}{5} = 2$'],
      ['Todos los puntos caen en una recta que sale del cero.', {}, '$y = 2x$'],
    ], 'Directa: $\\tfrac{y}{x} = k$; si una se multiplica, la otra también.'),
    xpMueve('Mueve la constante hasta que con 4 metros se paguen **6** mil.', 260, { k: 2.5, x: 4 }, [xpRegla('k', 0.5, 2.5, 'miles por metro', 0.5)], { k: 1.5 }, rayo, '$\\tfrac64 = 1.5$.', { lee: v => `$4 \\cdot ${v.k} = ${4 * v.k}$` })],
    ['Una sube y la otra baja', xpMira('dibujo', 'Tercera idea: en la **inversa**, lo que no cambia es el **producto**.', { dib: hip, v: { x: 2 }, alto: 200 }, [
      ['2 pintores tardan 12 horas: 24 horas de trabajo.', {}, '$2 \\cdot 12 = 24$'],
      ['Con el doble de pintores, la mitad del tiempo.', { x: 4 }, '$4 \\cdot 6 = 24$'],
      ['Con 8, tres horas. El área del rectángulo no cambia.', { x: 8 }, '$8 \\cdot 3 = 24$'],
      ['La gráfica baja y nunca toca los ejes.', {}, '$y = \\tfrac{24}{x}$'],
    ], 'Inversa: $x \\cdot y = k$; si una se duplica, la otra queda en la mitad.'),
    xpMueve('El trabajo son 24 horas. ¿Cuántos pintores para terminar en **4** horas?', 280, { x: 2 }, [xpRegla('x', 2, 12, 'pintores')], { x: 6 }, hip, '$24 \\div 4 = 6$.', { lee: v => `$${v.x} \\cdot ${Math.round(2400 / v.x) / 100}$` })],
    ['Ahora sí, un problema', xpFila('Una reserva alcanza para 10 caballos durante 18 días. ¿Cuántas raciones hay y cuánto dura con 12 caballos?', ['raciones', 'días'], ['180', '15'], ['120', '21.6', '20'], 'Más caballos, menos días: se conserva el producto.', '$10 \\cdot 18 = 180$; $180 \\div 12 = 15$.')],
  ], 'Directa conserva el cociente; inversa conserva el producto.');

  // ---------------------------------------------------------------------------------------------------------- alg-12f
  const tabla = (f, v, K) => f.map((r, i) => r.map((t, j) => K.f(v.n - i, K.r(22 + j * 100, 24 + i * 42, 96, 36, i ? 'fc' : 'fa', 6) + K.t(70 + j * 100, 47 + i * 42, t, i ? 'b' : 's'))).join('')).join('');
  // Frascos: de seis a uno y de uno a diez.
  const vFrascos = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), n = Math.round(v.n);
    const frasco = (x, y) => `<path class="xf fa" d="M${x - 17} ${y + 9} Q${x - 17} ${y} ${x - 9} ${y} L${x + 9} ${y} Q${x + 17} ${y} ${x + 17} ${y + 9} L${x + 17} ${y + 40} Q${x + 17} ${y + 46} ${x + 11} ${y + 46} L${x - 11} ${y + 46} Q${x - 17} ${y + 46} ${x - 17} ${y + 40} Z"/>` + K.r(x - 11, y - 9, 22, 7, 'fg', 2) + K.f(c(v.e), K.t(x, y + 29, '45', 's'));
    let h = '';
    for (let i = 0; i < n; i++) { const fila = Math.min(5, n - 5 * Math.floor(i / 5)); h += frasco(170 + (i % 5 - (fila - 1) / 2) * 56, (n > 5 ? 56 : 84) + Math.floor(i / 5) * 62); }
    h += VV.num(170, 32, n * 45, 'gramos', 'ta') + K.t(14, 32, `${n} ${n > 1 ? 'frascos' : 'frasco'}`, 's tm', 'start');
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), K.t(170, 190, '270 ÷ 6 = 45', 'b tg')) + K.f(c(1 - 2 * Math.abs(v.e - 2)), K.t(170, 196, '10 · 45 = 450', 'b tg'));
    return h + K.f(c((v.e - 2.4) * 2), VV.chip(170, 196, 'x = 10 · 270 ÷ 6', 'fg'));
  };
  // Grifos y minutos: el área (grifos × minutos) no cambia.
  const vGrifos = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), g = Math.round(v.g), m = Math.round(60 / v.g);
    let h = K.l(20, 70, 20, 196, '') + K.l(20, 196, 160, 196, '') + K.l(160, 196, 160, 70, '') + K.r(22, 150, 136, 44, 'fa', 2) + VV.particulas(24, 154, 132, 36, 8, { r: 2.5, a: 8 });
    for (let i = 0; i < 5; i++) { const x = 34 + i * 28; h += K.r(x - 8, 36, 16, 12, i < g ? 'fg' : 'fc', 3) + K.l(x, 28, x, 36, 'lm'); if (i < g) h += `<line class="xl la gr xv-fluye" x1="${x}" y1="52" x2="${x}" y2="146"/>`; }
    h += K.t(90, 214, `${g} ${g > 1 ? 'grifos' : 'grifo'}`, 'ta') + VV.num(254, 30, m, 'minutos', 'tg');
    const alto = Math.min(144, v.e >= 0 ? 60 / v.g * 2.4 : 0), ancho = v.g * 22;
    return h + K.f(c(v.e), K.r(192, 196 - alto, ancho, alto, 'fg', 3) + K.t(192, 214, 'grifos × minutos = 60', 's tm', 'start'));
  };
  // Doce días de obrero: la cuadrícula cambia de forma y el muro es el mismo.
  const vObra = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), W = 44, H = 24, a = c(v.a);
    let h = '';
    for (let i = 0; i < 12; i++) {
      const x = K.lerp(104 + (i % 3) * W, 126 + (i % 2) * W, a), y = K.lerp(36 + Math.floor(i / 3) * H, 24 + Math.floor(i / 2) * H, a);
      h += K.r(x, y, W - 4, H - 3, v.e > 2.5 && i === 0 ? 'fg' : 'fa', 5) + (v.e > 1.5 ? K.t(x + 20, y + 15, '5 m', 's') : '');
    }
    const x0 = K.lerp(104, 126, a), y0 = K.lerp(36, 24, a), cols = K.lerp(3, 2, a), filas = K.lerp(4, 6, a);
      h += K.l(x0, y0 - 6, x0 + cols * W - 4, y0 - 6, 'lm') + K.l(x0 - 8, y0, x0 - 8, y0 + filas * H - 3, 'lm') + K.t(x0 - 16, y0 + filas * H / 2 + 4, a > 0.5 ? '6 obreros' : '4 obreros', 's tm', 'end') + K.t(x0 + cols * W / 2, y0 - 11, a > 0.5 ? '2 días' : '3 días', 's tm');
    h += K.f(c(v.e), XM.barra(K, 180, Array.from({ length: 12 }, () => [1, '', 'fg']), { h: 20, x: 20, W: 300 }) + VV.num(170, 222, 60, 'metros de muro', 'tg'));
    return h + K.f(c(v.e - 2), K.t(272, 62, 'uno, en', 's tg') + K.t(272, 78, 'un día: 5 m', 's tg'));
  };
  xpLec('alg-12f', [
    ['Pasar por uno', xpMira('dibujo', 'Empecemos por la idea: la **regla de tres** pasa por uno.', { dib: vFrascos, v: { n: 6, e: 0 }, alto: 212 }, [
      ['Seis frascos traen 270 gramos. ¿Cuánto traen diez?', {}, '$6 \\to 270$'],
      ['Uno solo trae la sexta parte: 45.', { n: 1, e: 1 }, '$270 \\div 6 = 45$'],
      ['Diez, diez veces eso.', { n: 10, e: 2 }, '$10 \\cdot 45 = 450$'],
      ['Es lo mismo que la cruz: diez por 270 entre seis.', { e: 3 }, '$x = \\tfrac{10 \\cdot 270}{6}$'],
    ], 'Primero cuánto toca a uno; luego, a los que pidan.'),
    xpFila('8 m de tela valen 56 mil. ¿Cuánto vale 1 m y cuánto 5 m (en miles)?', ['1 m', '5 m'], ['7', '35'], ['40', '8', '30'], 'Reparte 56 en ocho.', '$56 \\div 8 = 7$ y $7 \\cdot 5 = 35$.')],
    ['Primero, ¿directa o inversa?', xpMira('dibujo', 'Segunda idea: antes de la cuenta se pregunta **qué pasa con más**.', { dib: vGrifos, v: { g: 3, e: 0 }, alto: 224 }, [
      ['Tres grifos llenan un tanque en 20 minutos. ¿Y cinco?', {}, '$3 \\to 20$'],
      ['Más grifos, **menos** tiempo: es inversa.', { e: 1 }, '$3 \\cdot 20 = 60$'],
      ['Uno solo tardaría el triple.', { g: 1 }, '$60$'],
      ['Entre cinco, la quinta parte.', { g: 5 }, '$60 \\div 5 = 12$'],
    ], 'Si más trae menos, se multiplica primero: es inversa.'),
    xpFila('4 tractores aran en 15 h. ¿Cuánto tarda 1 y cuánto tardan 6?', ['1 tractor', '6 tractores'], ['60', '10'], ['22.5', '90', '2.5'], 'Más tractores, menos horas.', '$4 \\cdot 15 = 60$; $60 \\div 6 = 10$.')],
    ['Más de dos cantidades', xpMira('dibujo', 'Tercera idea: en la **compuesta** se lleva todo a uno, paso a paso.', { dib: vObra, v: { a: 0, e: 0 }, alto: 234 }, [
      ['Cuatro obreros en 3 días hacen 60 m de muro.', { e: 1 }, '$4 \\cdot 3 = 12$'],
      ['Son doce días de obrero: cada uno vale 5 metros.', { e: 2 }, '$60 \\div 12 = 5$'],
      ['Seis obreros en 2 días son otra vez doce.', { a: 1 }, '$6 \\cdot 2 \\cdot 5 = 60$'],
      ['Cada cantidad se mira por aparte con lo que se pide.', { e: 3 }, '$\\text{uno, en un día}$'],
    ], 'Compuesta: halla lo que hace uno en una unidad y vuelve a armar.'),
    xpFila('3 máquinas en 4 h llenan 240 frascos. ¿Cuántos llena una en 1 h? ¿Y 5 en 2 h?', ['una en 1 h', '5 en 2 h'], ['20', '200'], ['60', '80', '400'], 'Son doce horas de máquina.', '$240 \\div 12 = 20$ y $5 \\cdot 2 \\cdot 20 = 200$.')],
    ['Ahora sí, un problema', xpFila('6 personas comen 36 panes en 3 días. ¿Cuántos panes por persona y día? ¿Cuántos comen 5 en 4 días?', ['por día', 'total'], ['2', '40'], ['6', '30', '24'], 'Son 18 raciones.', '$36 \\div 18 = 2$; $5 \\cdot 4 \\cdot 2 = 40$.')],
  ], 'Directa o inversa primero; después, pasar por uno.');

  // ---------------------------------------------------------------------------------------------------------- alg-13
  const cien = (v, K) => { const n = Math.round(v.k); let h = ''; for (let i = 0; i < 100; i++) h += K.r(80 + (i % 10) * 18, 12 + Math.floor(i / 10) * 14, 16, 12, i < n ? 'fa' : 'fc', 2); return h + (v.p ? K.t(170, 174, v.p, 'ta') : ''); };
  const doble = (v, K) => XM.barra(K, 60, [[v.k, `${K.sig(v.k)} %`, 'fa'], [100 - v.k, '', 'fc']], { h: 40 }) + K.t(20, 48, '0', 's tm') + K.t(320, 48, v.T, 's tm') + K.t(20 + v.k * 3, 120, K.sig(v.k * v.T / 100), 'b ta');
  xpLec('alg-13', [
    ['De cada cien', xpMira('dibujo', 'Empecemos por la idea: **por ciento** es «de cada cien».', { dib: cien, v: { k: 0, p: '' }, alto: 185 }, [
      ['Cien semillas. Germinan 35.', { k: 35 }, '$35\\,\\%$'],
      ['Es la fracción 35 sobre 100.', {}, '$\\tfrac{35}{100} = 0.35$'],
      ['La mitad es 50 de cada cien.', { k: 50 }, '$50\\,\\% = \\tfrac12$'],
      ['El total completo, cien.', { k: 100 }, '$100\\,\\% = 1$'],
      ['Se puede pasar de 100: 150 % es una vez y media.', {}, '$150\\,\\% = 1.5$'],
    ], '$p\\,\\%$ es $\\tfrac{p}{100}$.'),
    xpMueve('Pinta el porcentaje que equivale a $\\tfrac{3}{20}$.', 250, { k: 50, p: '' }, [xpRegla('k', 0, 60, 'por ciento', 5)], { k: 15 }, cien, '$\\tfrac{3}{20} = \\tfrac{15}{100}$.', { lee: v => `$${v.k}\\,\\%$` })],
    ['El porcentaje de algo', xpMira('dibujo', 'Segunda idea: el **10 %** y la **mitad** sirven para casi todo.', { dib: doble, v: { k: 10, T: 80 }, alto: 140 }, [
      ['De 80 sillas, el 10 % son 8.', {}, '$80 \\div 10 = 8$'],
      ['El 30 %, tres veces eso.', { k: 30 }, '$3 \\cdot 8 = 24$'],
      ['El 5 %, la mitad del 10 %.', { k: 5 }, '$4$'],
      ['El 35 %: 30 más 5.', { k: 35 }, '$24 + 4 = 28$'],
      ['O de una: 0.35 por 80.', {}, '$0.35 \\cdot 80 = 28$'],
    ], '$p\\,\\%$ de T es $\\tfrac{p}{100} \\cdot T$; se arma con el 10 % y el 5 %.'),
    xpMueve('Mueve la barra hasta que la parte sea **33** de 60.', 210, { k: 10, T: 60 }, [xpRegla('k', 0, 100, 'por ciento', 5)], { k: 55 }, doble, '50 % son 30 y 5 % son 3.', { lee: v => `$${v.k}\\,\\% \\to ${v.k * 0.6}$` })],
    ['Qué porcentaje y cuál era el todo', xpMira('dibujo', 'Tercera idea: hay tres preguntas con la misma barra.', { dib: doble, v: { k: 20, T: 150 }, alto: 140 }, [
      ['Parte: el 20 % de 150 es 30.', {}, '$0.2 \\cdot 150 = 30$'],
      ['Porcentaje: 60 de 150. Se divide.', { k: 40 }, '$\\tfrac{60}{150} = 40\\,\\%$'],
      ['Todo: si 45 es el 30 %, el 10 % es 15…', { k: 30 }, '$45 \\div 3 = 15$'],
      ['…y el total, diez veces eso.', { k: 100 }, '$150$'],
    ], 'Parte = porcentaje · todo; las otras dos se despejan.'),
    xpFila('18 es el 24 % de un número. Pon el 1 % y el número.', ['1 %', 'el número'], ['0.75', '75'], ['4.32', '43', '0.24'], 'Reparte 18 en veinticuatro.', '$18 \\div 24 = 0.75$ y $100 \\cdot 0.75 = 75$.')],
    ['Ahora sí, un problema', xpFila('De 250 boletas, se vendió el 64 %. ¿Cuántas se vendieron y cuántas faltan?', ['vendidas', 'faltan'], ['160', '90'], ['64', '186', '100'], 'El 1 % son 2.5 boletas; o la mitad (125) más el 14 %.', '$0.64 \\cdot 250 = 160$.')],
  ], 'Un porcentaje es una razón sobre cien: siempre di de qué todo.');

  // ---------------------------------------------------------------------------------------------------------- alg-13c
  const sube = (v, K) => XM.barra(K, 40, [[100, 'antes: 100', 'fa']], { h: 34, W: 200, T: 100 }) + K.r(20, 96, 2 * v.f, 34, 'fg') + K.t(30, 118, `ahora: ${K.sig(v.f)}`, 's', 'start') + K.l(220, 30, 220, 140, 'lm d');
  // Deshacer una rebaja: 48 son cuatro de cinco partes.
  const vVuelta = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x));
    let h = K.t(20, 24, 'precio antes', 's tm', 'start') + VV.num(320, 26, v.e > 2.5 ? 60 : 'x', 'mil', 'ta', 'end');
    h += K.r(20, 40, 300, 38, 'fn', 6) + `<rect class="xf fc d" x="260" y="40" width="60" height="38" rx="6"/>`;
    h += K.f(c(v.e) * c((1.6 - v.e) * 2), K.r(20, 40, 240, 38, 'fa', 6) + K.t(140, 64, '48 mil', 'b'));
    let p = ''; for (let i = 0; i < 4; i++) p += K.r(20 + i * 60, 40, 58, 38, 'fa', 6) + K.t(49 + i * 60, 64, '12', 'b');
    h += K.f(c(v.e - 1), p) + K.f(c((v.e - 1) * c((2.6 - v.e) * 2)), K.t(290, 64, '?', 'b tm')) + K.f(c(v.e - 2), K.r(262, 40, 58, 38, 'fg', 6) + K.t(291, 64, '12', 'b'));
    h += K.t(140, 96, '80 % · se pagó', 's ta') + K.t(290, 96, '20 %', 's tm');
    return h + K.f(c(v.e - 3), K.r(20, 128, 240, 30, 'fa', 6) + K.r(260, 128, 48, 30, 'ff', 6) + K.t(140, 148, '48', '') + K.t(284, 148, '9.6', 's') +
      K.l(320, 120, 320, 168, 'lg d') + K.t(170, 188, '48 · 1.2 = 57.6: no llega a 60', 'tf'));
  };
  xpLec('alg-13c', [
    ['Un solo factor', xpMira('dibujo', 'Empecemos por la idea: subir o bajar es **multiplicar** por un factor.', { dib: sube, v: { f: 100 }, alto: 150 }, [
      ['El precio de antes es el 100 %.', {}, '$100\\,\\%$'],
      ['Sube 30 %: queda el 130 %, o 1.3 veces.', { f: 130 }, '$1 + 0.3 = 1.3$'],
      ['Baja 30 %: queda el 70 %, o 0.7 veces.', { f: 70 }, '$1 - 0.3 = 0.7$'],
      ['Lo que se paga es lo que queda, no lo que se quita.', {}, '$0.7 \\cdot \\text{precio}$'],
    ], 'Subir p %: $\\cdot (1 + \\tfrac{p}{100})$. Bajar p %: $\\cdot (1 - \\tfrac{p}{100})$.'),
    xpMueve('Pon el nuevo valor de 100 después de **bajar 15 %**.', 230, { f: 100 }, [xpRegla('f', 50, 150, 'de cada 100', 5)], { f: 85 }, sube, 'Queda el 85 %: factor $0.85$.', { lee: v => `$\\cdot ${v.f / 100}$` })],
    ['Cuánto cambió', xpMira('dibujo', 'Segunda idea: el cambio se compara con lo **de antes**.', { dib: (v, K) => XM.barra(K, 40, [[v.a, K.sig(v.a), 'fa']], { h: 34, T: 100 }) + XM.barra(K, 90, [[v.b, K.sig(v.b), 'fg']], { h: 34, T: 100 }), v: { a: 50, b: 50 }, alto: 140 }, [
      ['Un club pasó de 50 socios…', {}],
      ['…a 70. Subió 20.', { b: 70 }, '$70 - 50 = 20$'],
      ['De los 50 que había, 20 es el 40 %.', {}, '$\\tfrac{20}{50} = 40\\,\\%$'],
      ['Si vuelve de 70 a 50, baja 20 de 70: menos del 29 %.', { a: 70, b: 50 }, '$\\tfrac{20}{70} \\approx 28.6\\,\\%$'],
    ], 'Cambio porcentual: $\\tfrac{\\text{nuevo} - \\text{viejo}}{\\text{viejo}}$.'),
    xpFila('De 80 a 92. Pon lo que subió y el porcentaje.', ['subió', 'por ciento'], ['12', '15 %'], ['12 %', '13 %', '172'], 'Compara con el 80.', '$\\tfrac{12}{80} = 0.15$.')],
    ['Volver al precio', xpMira('dibujo', 'Tercera idea: para volver atrás se **divide** entre el factor.', { dib: vVuelta, v: { e: 0 }, alto: 200 }, [
      ['Con 20 % de rebaja un libro quedó en 48 mil.', { e: 1 }, '$x \\cdot 0.8 = 48$'],
      ['48 es el 80 %, no el 100 %.', { e: 2 }, '$x = 48 \\div 0.8$'],
      ['Antes del descuento valía 60.', { e: 3 }, '$60$'],
      ['Sumarle el 20 % a 48 da 57.6: no es lo mismo.', { e: 4 }, '$48 \\cdot 1.2 = 57.6$'],
    ], 'El precio anterior es el nuevo dividido entre el factor.'),
    xpFila('Tras subir 25 %, un arriendo quedó en 900 mil. Pon el factor y el valor de antes.', ['factor', 'antes'], ['1.25', '720'], ['0.75', '675', '0.25'], '900 es el 125 %.', '$900 \\div 1.25 = 720$.')],
    ['Ahora sí, un problema', xpFila('Una silla de 160 mil baja 35 %. Pon el factor y lo que se paga.', ['factor', 'se paga'], ['0.65', '104'], ['0.35', '56', '125'], 'Queda el 65 %.', '$160 \\cdot 0.65 = 104$.')],
  ], 'Un cambio es un factor; volver es dividir; comparar, con lo de antes.');

  // ---------------------------------------------------------------------------------------------------------- alg-13d
  const casc = (v, K) => [100, 100 * v.f, 100 * v.f * v.g].map((x, i) => K.r(40 + i * 95, 160 - x * 0.75, 70, x * 0.75, ['fa', 'fg', 'ff'][i]) + K.t(75 + i * 95, 152 - x * 0.75, K.sig(Math.round(x * 10) / 10), 'b')).join('');
  xpLec('alg-13d', [
    ['Los factores se multiplican', xpMira('dibujo', 'Empecemos por la idea: cambios seguidos **se multiplican**, no se suman.', { dib: casc, v: { f: 1, g: 1 }, alto: 170 }, [
      ['El precio empieza en 100.', {}, '$100 \\text{ al principio}$'],
      ['Baja 20 %: quedan 80.', { f: 0.8 }, '$100 \\cdot 0.8 = 80$'],
      ['Baja otro 50 %, pero de 80: quedan 40.', { g: 0.5 }, '$80 \\cdot 0.5 = 40$'],
      ['En total bajó 60 %, no 70 %.', {}, '$0.8 \\cdot 0.5 = 0.4$'],
    ], 'Factor total = producto de los factores.'),
    xpMueve('El primero sube 20 % (120). Mueve el segundo hasta que termine en **90**.', 250, { f: 1.2, g: 1.5 }, [xpRegla('g', 0.5, 1.5, 'segundo factor', 0.25)], { g: 0.75 }, casc, '$1.2 \\cdot 0.75 = 0.9$.', { lee: v => `$1.2 \\cdot ${v.g} = ${Math.round(120 * v.g) / 100}$` })],
    ['Subir y bajar lo mismo', xpMira('dibujo', 'Segunda idea: subir p % y bajar p % **no** deja igual.', { dib: casc, v: { f: 1, g: 1 }, alto: 170 }, [
      ['Sube 30 %: de 100 a 130.', { f: 1.3 }, '$\\cdot 1.3$'],
      ['Baja 30 %, pero de 130: son 39.', { g: 0.7 }, '$\\cdot 0.7$'],
      ['Queda 91: se perdió 9 %.', {}, '$1.3 \\cdot 0.7 = 0.91$'],
      ['El orden no importa: multiplicar es conmutativo.', { f: 0.7, g: 1.3 }, '$0.7 \\cdot 1.3 = 0.91$'],
    ], '$(1 + r)(1 - r) = 1 - r^2$: siempre menos de 1.'),
    xpFila('Sube 10 % y luego baja 10 %. Pon el factor total y el cambio.', ['factor', 'cambio'], ['0.99', '−1 %'], ['1', '0 %', '1.01'], '$1.1 \\cdot 0.9$.', 'Se pierde el 1 %.')],
    ['Repetir el mismo cambio', xpMira('dibujo', 'Tercera idea: el mismo cambio muchas veces es una **potencia**.', { dib: (v, K) => Array.from({ length: Math.round(v.n) + 1 }, (_, i) => K.r(22 + i * 50, 170 - 20 * 1.5 ** i, 40, 20 * 1.5 ** i, 'fa') + K.t(42 + i * 50, 162 - 20 * 1.5 ** i, K.sig(Math.round(20 * 1.5 ** i)), 's')).join(''), v: { n: 0 }, alto: 180 }, [
      ['20 abejas; cada mes hay 50 % más.', {}, '$20 \\text{ abejas}$'],
      ['Un mes: por 1.5.', { n: 1 }, '$20 \\cdot 1.5$'],
      ['Dos meses: por 1.5 otra vez.', { n: 2 }, '$20 \\cdot 1.5^2$'],
      ['A los cuatro meses ya pasan de 100.', { n: 4 }, '$20 \\cdot 1.5^4 \\approx 101$'],
    ], 'n veces el factor f: $\\cdot f^n$.'),
    xpFila('Un valor baja a la mitad tres veces. Pon el factor total y la baja en por ciento.', ['factor', 'baja'], ['1/8', '87.5 %'], ['1/6', '150 %', '12.5 %'], 'Un medio por un medio por un medio.', '$\\tfrac18 = 12.5\\,\\%$ queda.')],
    ['Ahora sí, un problema', xpFila('«20 % de descuento más otro 25 %». De 100, ¿cuánto se paga y de cuánto fue el descuento?', ['se paga', 'descuento'], ['60', '40 %'], ['55', '45 %', '80'], '$0.8 \\cdot 0.75$.', 'No es 45 %: el segundo se toma sobre 80.')],
  ], 'Cambios en cadena: multiplica factores.');

  // ---------------------------------------------------------------------------------------------------------- alg-21a
  const torre = (v, K) => { const b = v.b, e = Math.round(v.e), N = Math.round(b ** e); const c = N > 32 ? 16 : Math.max(1, Math.round(Math.sqrt(N))), u = N > 32 ? 13 : 24; return Array.from({ length: Math.min(N, 130) }, (_, i) => K.r(170 - c * u / 2 + (i % c) * u, 40 + Math.floor(i / c) * u, u - 2, u - 2, 'fa', 2)).join('') + K.t(170, 26, `${b}${['⁰', '¹', '²', '³', '⁴', '⁵', '⁶'][e]} = ${N}`, 'b ta'); };
  // Cada escalón divide entre 5: del cuadrado de 25 a la veinticincoava parte.
  const vBaja = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 10;
    const celdas = (x, y, a, b, u, tono) => { let s = ''; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) s += K.r(x + i * u, y + j * u, u - 1, u - 1, tono, 1); return s; };
    const parte = (x, y, n) => { let s = K.r(x, y, 40, 40, 'fc', 3); if (n === 5) { s += K.r(x, y, 8, 40, 'fg', 1); for (let i = 1; i < 5; i++) s += K.l(x + 8 * i, y, x + 8 * i, y + 40, 'ls'); } else { s += K.r(x, y, 8, 8, 'fg', 1); for (let i = 1; i < 5; i++) s += K.l(x + 8 * i, y, x + 8 * i, y + 40, 'ls') + K.l(x, y + 8 * i, x + 40, y + 8 * i, 'ls'); } return s; };
    const dib = [celdas(8, 40, 5, 5, U, 'fa'), celdas(76, 62, 5, 1, U, 'fa'), celdas(162, 88, 1, 1, U, 'fa'), parte(212, 96, 5), parte(284, 124, 25)];
    const rot = [['5²', '25', 33], ['5¹', '5', 101], ['5⁰', '1', 167], ['5⁻¹', '1/5', 232], ['5⁻²', '1/25', 304]];
    let h = K.f(c(v.n - 2), K.l(171, 88, 212, 96, 'lm d') + K.l(171, 97, 212, 136, 'lm d') + K.t(268, 84, 'la celda 1, con lupa', 's tm'));
    rot.forEach(([e, val, x], k) => {
      h += K.f(c(v.n - k + 1), dib[k] + K.t(x, 184, e, k > 2 ? 'tg' : 'ta') + K.t(x, 204, `= ${val}`, 's'));
      if (k) h += K.f(c(v.n - k + 1), VV.chip((x + rot[k - 1][2]) / 2, 20 + k * 6, '÷5', 'fc', 'tm'));
    });
    return h + K.f(v.f, K.t(170, 226, 'a⁻ⁿ = 1/aⁿ: invierte, no es negativo', 'tg'));
  };
  xpLec('alg-21a', [
    ['Multiplicar repetido', xpMira('dibujo', 'Empecemos por la idea: una **potencia** cuenta factores iguales.', { dib: torre, v: { b: 3, e: 1 }, alto: 190 }, [
      ['Empecemos con un solo factor: el 3.', {}, '$3^1 = 3$'],
      ['Dos factores de 3.', { e: 2 }, '$3^2 = 3 \\cdot 3 = 9$'],
      ['Tres factores: 27, no 9.', { e: 3 }, '$3^3 = 3 \\cdot 3 \\cdot 3 = 27$'],
      ['La base se repite; el exponente dice cuántas veces.', {}, '$a^n$'],
      ['Bajar un exponente divide entre 3. Por eso a la cero da 1.', { e: 0 }, '$3^0 = 1$'],
    ], '$a^n$: n factores iguales a a. Y $a^0 = 1$ si $a \\neq 0$.'),
    xpMueve('¿Qué exponente hace que 2 llegue a **64**?', 240, { b: 2, e: 1 }, [xpRegla('e', 0, 6, 'exponente')], { e: 6 }, torre, '$2^6 = 64$.', { lee: v => `$2^{${v.e}}$` })],
    ['El signo', xpMira('dibujo', 'Segunda idea: con base negativa manda la **cantidad** de factores.', { dib: (v, K) => { const e = Math.round(v.e); return Array.from({ length: e }, (_, i) => K.c(50 + i * 50, 60, 20, 'ff') + K.t(50 + i * 50, 66, v.q > 0.5 ? '2' : '−2', 'b')).join('') + K.t(170, 130, v.q > 0.5 ? '−(2 · 2 · 2 · 2) = −16' : e % 2 ? 'sobra uno: negativo' : 'en parejas: positivo', 'ta'); }, v: { e: 1, q: 0 }, alto: 150 }, [
      ['Un factor −2: negativo.', {}, '$(-2)^1 = -2$'],
      ['Dos: una pareja da positivo.', { e: 2 }, '$(-2)^2 = 4$'],
      ['Con tres factores sobra uno.', { e: 3 }, '$(-2)^3 = -8$'],
      ['Con cuatro hay dos parejas.', { e: 4 }, '$(-2)^4 = 16$'],
      ['Sin paréntesis, el menos no entra en la potencia.', { q: 1 }, '$-2^4 = -16$'],
    ], 'Exponente par: positivo; impar: negativo. Sin paréntesis el signo queda afuera.'),
    xpFila('Pon cada resultado.', ['(−3)²', '−3²', '(−1)⁷'], ['9', '−9', '−1'], ['1', '6', '−6'], '¿El menos está dentro del paréntesis? ¿Cuántos factores hay?', 'El paréntesis mete el signo.')],
    ['Exponentes negativos', xpMira('dibujo', 'Tercera idea: bajar más allá de cero **divide**.', { dib: vBaja, v: { n: 0, f: 0 }, alto: 232 }, [
      ['Cada escalón divide entre 5.', { n: 1 }, '$25 \\div 5 = 5$'],
      ['El siguiente es 1.', { n: 2 }, '$5^0 = 1$'],
      ['Uno más: un quinto.', { n: 3 }, '$5^{-1} = \\tfrac15$'],
      ['Y otro: uno sobre 25.', { n: 4 }, '$5^{-2} = \\tfrac{1}{25}$'],
      ['El exponente negativo no hace negativo: invierte.', { f: 1 }, '$a^{-n} = \\tfrac{1}{a^n}$'],
    ], '$a^{-n} = \\tfrac{1}{a^n}$: invierte, no cambia el signo.'),
    xpFila('Pon cada resultado.', ['2⁻³', '10⁻²', '(1/4)⁻¹'], ['1/8', '1/100', '4'], ['−8', '−4', '1/6'], 'El negativo voltea la fracción.', 'Invertir: $\\tfrac18$, $\\tfrac1{100}$ y 4.')],
    ['Ahora sí, un problema', xpMueve('Una hoja se corta en 3 y cada pedazo otra vez en 3. ¿Cuántas rondas para tener **81** pedazos?', 240, { b: 3, e: 0 }, [xpRegla('e', 0, 4, 'rondas')], { e: 4 }, torre, '$3^4 = 81$.', { lee: v => `$3^{${v.e}}$` })],
  ], 'El exponente cuenta factores; el cero da 1 y el negativo invierte.');

  // ---------------------------------------------------------------------------------------------------------- alg-21b
  const fac = (K, x, y, n, t, c) => Array.from({ length: Math.round(n) }, (_, i) => K.r(x + i * 30, y, 26, 26, c, 5) + K.t(x + 13 + i * 30, y + 19, t, 's')).join('');
  // Paquetes de factores: el exponente de afuera repite el paquete.
  const vPaq = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k));
    const ficha = (x, y, s, tono) => K.r(x - 15, y - 15, 30, 30, tono, 8) + K.t(x, y + 5, s);
    let xs = '';
    for (let f = 0; f < 3; f++) {
      const op = f ? c(v.e * 1.5) : 1, y = 44 + f * 46;
      xs += K.f(op, K.f(c(2 - v.e), `<rect class="xf fn d" x="78" y="${y - 21}" width="184" height="42" rx="12"/>`) + [0, 1, 2, 3].map(i => ficha(107 + i * 42, y, 'x', 'fa')).join(''));
    }
    const llave = K.f(c(v.e) * c((1.6 - v.e) * 2), K.pl([[272, 26], [282, 26], [282, 154], [272, 154]], 'lg') + K.t(290, 95, '× 3', 'tg', 'start'));
      let h = K.f(c((2.5 - v.e) * 2), llave + xs + K.t(170, 190, v.e < 0.5 ? 'x⁴: cuatro factores' : v.e < 1.5 ? '(x⁴)³: tres paquetes' : '3 · 4 = 12 factores', 'b ta')) + K.f(ver(2), `<rect class="xf fn" x="70" y="16" width="200" height="148" rx="16" style="stroke:var(--gold)"/>`);
    let ab = '';
    for (let i = 0; i < 6; i++) { const esA = i % 2 === 0, k = Math.floor(i / 2), x = K.lerp(62 + i * 43, esA ? 62 + k * 38 : 202 + k * 38, v.q); ab += ficha(x, 88, esA ? 'a' : 'b', esA ? 'fa' : 'fg'); }
    h += K.f(ver(3), ab + K.t(170, 40, '(ab)³', 'b') + K.t(170, 150, v.q > 0.5 ? 'a³ · b³' : 'ab · ab · ab', 'b ta'));
    return h + K.f(c((v.e - 3.5) * 2), K.r(100, 30, 90, 90, 'fa', 2) + K.r(190, 120, 50, 50, 'fa', 2) + K.r(190, 30, 50, 90, 'ff', 2) + K.r(100, 120, 90, 50, 'ff', 2) +
      K.t(145, 80, 'a²') + K.t(215, 150, 'b²') + K.t(215, 80, 'ab', 'tf') + K.t(145, 150, 'ab', 'tf') + K.t(170, 194, '(a + b)² tiene dos piezas más', 'tf'));
  };
  // La coma salta: cada puesto es una potencia de 10.
  const vComa = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k));
    const cifras = (l, x0) => l.map((d, i) => K.r(x0 + i * 40 - 16, 52, 32, 44, 'fc', 8) + K.t(x0 + i * 40, 82, d, 'b')).join('');
    let h = '';
    const x45 = 270 - 40 * v.p;
    h += K.f(ver(0), cifras(['4', '5', '0', '0', '0'], 90) + K.c(x45, 98, 6, 'fG') + Array.from({ length: Math.floor(v.p + 0.01) }, (_, k) => K.arc(250 - 40 * k, 108, 20, 360, 180, 'lg')).join('') +
      K.t(170, 164, v.p > 3.5 ? '4.5 · 10⁴' : '45 000', 'B ta') + K.f(c(v.p - 3), K.t(170, 188, '4 puestos a la izquierda', 's tm')));
    h += K.f(ver(1), cifras(['0', '0', '5'], 130) + K.c(150 + 40 * v.q, 98, 6, 'fG') + Array.from({ length: Math.floor(v.q + 0.01) }, (_, k) => K.arc(170 + 40 * k, 108, 20, 180, 360, 'lg')).join('') +
      K.t(170, 164, v.q > 1.5 ? '5 · 10⁻²' : '0.05', 'B ta') + K.f(c(v.q - 1), K.t(170, 188, '2 puestos a la derecha', 's tm')));
    let dieces = '';
    for (let i = 0; i < 8; i++) dieces += VV.bola(58 + i * 32 + (i > 2 ? 0 : -14 * (1 - v.r)) + (i > 2 ? 14 * (1 - v.r) : 0), 96, 13, i < 3 ? 'fa' : 'fg', '10');
    return h + K.f(c((v.e - 1.5) * 2), dieces + K.t(170, 46, '(2 · 10³)(4 · 10⁵)', 'b') + K.t(84, 134, '3 dieces', 's ta') + K.t(228, 134, '5 dieces', 's tg') + K.t(170, 176, '8 · 10⁸', 'B'));
  };
  xpLec('alg-21b', [
    ['Juntar y quitar', xpMira('dibujo', 'Empecemos por la idea: las leyes solo **cuentan factores**.', { dib: (v, K) => fac(K, 40, 40, v.a, 'x', 'fa') + fac(K, 40 + v.a * 30 + 6 * v.s, 40, v.b, 'x', 'fg') + K.f(v.d, K.l(30, 80, 300, 80) + fac(K, 40, 90, v.c, 'x', 'ff')), v: { a: 3, b: 2, s: 5, d: 0, c: 2 }, alto: 130 }, [
      ['Tres factores de x y otros dos.', {}, '$x^3 \\cdot x^2$'],
      ['Juntos son cinco: los exponentes se suman.', { s: 0 }, '$x^{3+2} = x^5$'],
      ['Si abajo hay dos, se cancelan dos de arriba.', { d: 1 }, '$\\tfrac{x^5}{x^2}$'],
      ['Quedan tres: los exponentes se restan.', { b: 0, c: 0 }, '$x^{5-2} = x^3$'],
    ], '$x^m x^n = x^{m+n}$ y $\\tfrac{x^m}{x^n} = x^{m-n}$.'),
    xpFila('Pon cada exponente.', ['x⁴ · x³', 'x⁹ ÷ x²', 'x ÷ x⁴'], ['7', '7', '−3'], ['12', '4', '11'], 'Suma al multiplicar y resta al dividir. x es x a la 1.', '$4+3$, $9-2$ y $1-4$.')],
    ['Potencia de potencia', xpMira('dibujo', 'Segunda idea: repetir un paquete **multiplica** exponentes.', { dib: vPaq, v: { e: 0, q: 0 }, alto: 204 }, [
      ['Un paquete de cuatro x.', {}, '$x^4 = x \\cdot x \\cdot x \\cdot x$'],
      ['El cubo son tres paquetes.', { e: 1 }, '$(x^4)^3$'],
      ['Tres por cuatro: doce factores.', { e: 2 }, '$x^{4 \\cdot 3} = x^{12}$'],
      ['El exponente entra a cada factor de un producto.', { e: 3, q: 1 }, '$(ab)^n = a^n b^n$'],
      ['Pero no a una suma.', { e: 4 }, '$(a + b)^2 \\neq a^2 + b^2$'],
    ], '$(x^m)^n = x^{mn}$ y $(ab)^n = a^n b^n$.'),
    xpFila('$(2x^3)^4$: pon el número y el exponente.', ['número', 'exponente'], ['16', '12'], ['8', '7', '2'], 'El 4 entra al 2 y a la x.', '$2^4 x^{12} = 16x^{12}$.')],
    ['Notación científica', xpMira('dibujo', 'Tercera idea: el 10 elevado **corre la coma**.', { dib: vComa, v: { e: 0, p: 0, q: 0, r: 0 }, alto: 200 }, [
      ['Este es un número grande.', {}, '$45\\,000$'],
      ['La coma corre cuatro puestos a la izquierda.', { p: 4 }, '$4.5 \\cdot 10^4$'],
      ['Uno pequeño la corre a la derecha: exponente negativo.', { e: 1, q: 2 }, '$5 \\cdot 10^{-2}$'],
      ['Al multiplicar, se suman los exponentes del 10.', { e: 2, r: 1 }, '$8 \\cdot 10^8$'],
    ], 'El exponente del 10 dice cuántos puestos corre la coma.'),
    xpFila('Pon el exponente del 10.', ['7 200 000', '0.00006', '(3·10⁴)(2·10⁻⁷)'], ['6', '−5', '−3'], ['5', '−4', '−28'], 'Cuenta los puestos hasta dejar una sola cifra antes de la coma.', '$7.2 \\cdot 10^6$, $6 \\cdot 10^{-5}$ y $6 \\cdot 10^{-3}$.')],
    ['Ahora sí, un problema', xpFila('Un cubo tiene arista $3a^2$. Su volumen es $(3a^2)^3$: pon el número y el exponente.', ['número', 'exponente'], ['27', '6'], ['9', '5', '8'], 'Tres veces el paquete.', '$27a^6$.')],
  ], 'Juntar suma, quitar resta, repetir multiplica.');

  // ---------------------------------------------------------------------------------------------------------- alg-22a
  const cuad = (v, K) => { const s = v.s * 20; return XM.reja(K, 90, 14, v.s, v.s, 20) + K.t(90 + s / 2, 30 + s, `lado ${K.sig(v.s)}`, 's') + K.t(300, 60, `área ${K.sig(v.s * v.s)}`, 'ta', 'end'); };
  // Medio exponente es el lado del cuadrado.
  const vMedio = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k)), X = t => 50 + 240 * t;
    let h = K.l(X(0), 50, X(1), 50, 'lm') + [0, 1].map(t => K.l(X(t), 44, X(t), 56) + K.t(X(t), 72, `x^${t}`.replace('x^0', '1').replace('x^1', 'x'), 's tm')).join('');
    h = K.f(c((2.6 - v.e) * 2), h);
    h += K.f(c(v.e) * c((2.6 - v.e) * 2), `<path class="xl la gr" d="M${X(0)} 50 Q${X(0.25)} 8 ${X(0.5)} 50"/><path class="xl lg gr" d="M${X(0.5)} 50 Q${X(0.75)} 8 ${X(1)} 50"/>` + K.c(X(0.5), 50, 5, 'fA') + K.t(X(0.25), 20, '½', 'b ta') + K.t(X(0.75), 20, '½', 'b tg'));
    h += K.f(c(v.e - 1) * c((2.6 - v.e) * 2), K.r(115, 90, 110, 110, 'fa', 4) + K.t(170, 150, 'área x', 'b') + K.l(115, 210, 225, 210, 'lg gr') + K.t(170, 228, 'lado x^½ = √x', 'tg'));
    let n = ''; for (let i = 0; i < 3; i++) n += K.r(40 + i * 88, 100, 84, 40, i < 2 ? 'fa' : 'fc', 6);
    h += K.f(ver(3), n + K.t(170, 66, 'x^(m/n)', 'B ta') + K.t(170, 168, 'abajo: la raíz, en 3 partes', 's tm') + K.t(170, 190, 'arriba: la potencia, 2 de ellas', 's ta'));
    return h + K.f(c((v.e - 3.5) * 2), K.caja([110, 178], 40, 2, 2, 2, 'fa') + K.t(250, 100, 'volumen 8', '', 'start') + K.t(250, 130, 'arista 2', 'tg', 'start') + K.t(250, 160, 'cara 4', 'b ta', 'start') + K.t(170, 222, '8^(⅔) = 2² = 4', 'b'));
  };
  // En un producto la raíz se reparte; en una suma, no: el atajo es la hipotenusa.
  const vEntra = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), ver = k => c(1 - 2 * Math.abs(v.e - k));
    let cu = ''; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) cu += K.r(108 + i * 62, 30 + j * 62, 60, 60, (i + j) % 2 ? 'fg' : 'fa', 4) + K.t(138 + i * 62, 65 + j * 62, '25', 's');
    let h = K.f(c((1.5 - v.e) * 2), cu + K.cota(108, 164, 230, 164, 'lado 10 = 2 · 5', 'ta') + K.t(170, 204, '√(4 · 25) = √4 · √25', 'b'));
    const A = [90, 150], B = [210, 150], C = [210, 60];   // catetos 4 (abajo) y 3 (lado)
    h += K.f(c((v.e - 1.5) * 2) * c((3.5 - v.e) * 2), K.p([A, B, C], 'fa') + K.t(150, 170, '√16 = 4', 's tg') + K.t(220, 110, '√9 = 3', 's tg', 'start') + K.l(A[0], A[1], C[0], C[1], 'la gr') + K.t(132, 94, '5', 'B ta') +
      K.t(170, 30, '√(9 + 16) = √25 = 5', 'b') + K.f(c(v.e - 2), K.pl([A, B, C], 'lf gr d') + K.t(170, 200, 'por los lados son 7: no es igual', 'tf')));
    let q = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) q += K.r(116 + i * 36, 36 + j * 36, 34, 34, i < 2 && j > 0 ? 'fa' : 'fc', 3);
    return h + K.f(c((v.e - 3.5) * 2), q + K.cota(116, 150, 186, 150, '⅔', 'ta') + K.t(170, 190, '√(4/9) = √4 / √9 = ⅔', 'b') + K.t(170, 214, 'con una resta tampoco se reparte', 's tm'));
  };
  xpLec('alg-22a', [
    ['Deshacer la potencia', xpMira('dibujo', 'Empecemos por la idea: la **raíz** pregunta por el lado.', { dib: cuad, v: { s: 2 }, alto: 190 }, [
      ['Un cuadrado de lado 2 tiene área 4.', {}, '$2^2 = 4$'],
      ['Con área 25, el lado es 5.', { s: 5 }, '$\\sqrt{25} = 5$'],
      ['La raíz cúbica pregunta por la arista de un cubo.', {}, '$\\sqrt[3]{27} = 3$'],
      ['El cuadrado borra el signo: raíz de x² es |x|.', {}, '$\\sqrt{x^2} = |x|$'],
      ['De un negativo no hay raíz cuadrada real; cúbica sí.', {}, '$\\sqrt[3]{-8} = -2$'],
    ], '$\\sqrt[n]{a} = b$ si $b^n = a$ (con índice par, $b \\ge 0$).'),
    xpMueve('Halla $\\sqrt{49}$: mueve el lado.', 250, { s: 3 }, [xpRegla('s', 1, 8, 'lado')], { s: 7 }, cuad, '$7^2 = 49$.', { lee: v => `$${v.s}^2 = ${v.s ** 2}$` })],
    ['El exponente fracción', xpMira('dibujo', 'Segunda idea: la raíz es un **exponente partido**.', { dib: vMedio, v: { e: 0 }, alto: 236 }, [
      ['¿Qué exponente, sumado consigo mismo, da 1? Un medio.', { e: 1 }, '$x^{1/2} \\cdot x^{1/2} = x$'],
      ['Por eso elevar a un medio es sacar raíz cuadrada.', { e: 2 }, '$x^{1/2} = \\sqrt{x}$'],
      ['Abajo va el índice; arriba, la potencia.', { e: 3 }, '$x^{m/n} = \\sqrt[n]{x^m}$'],
      ['Ocho a los dos tercios: raíz cúbica y luego al cuadrado.', { e: 4 }, '$8^{2/3} = 2^2 = 4$'],
    ], '$x^{m/n} = \\sqrt[n]{x^m}$: abajo el índice.'),
    xpFila('Pon cada resultado.', ['81^½', '27^⅔', '16^¾'], ['9', '9', '8'], ['40', '18', '12'], 'Primero la raíz que dice abajo; luego la potencia.', '$9$, $3^2 = 9$ y $2^3 = 8$.')],
    ['La raíz de un producto', xpMira('dibujo', 'Tercera idea: la raíz **entra en productos**, no en sumas.', { dib: vEntra, v: { e: 0 }, alto: 222 }, [
      ['Raíz de 4 por 25: se puede separar.', { e: 1 }, '$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$'],
      ['Con una suma, primero se suma.', { e: 2 }, '$\\sqrt{9 + 16} = 5$'],
      ['Separarla daría 7: no es igual.', { e: 3 }, '$\\sqrt{9} + \\sqrt{16} = 7$'],
      ['Lo mismo con cocientes: sí; con restas: no.', { e: 4 }, '$\\sqrt{\\tfrac{a}{b}} = \\tfrac{\\sqrt a}{\\sqrt b}$'],
    ], 'La raíz se reparte en productos y cocientes, nunca en sumas.'),
    xpFila('Pon cada resultado.', ['√(36 · 4)', '√(100/25)', '√(64 + 36)'], ['12', '2', '10'], ['14', '4', '20'], 'Solo la última no se separa.', '$6 \\cdot 2$, $10 \\div 5$ y $\\sqrt{100}$.')],
    ['Ahora sí, un problema', xpMueve('Un mosaico cuadrado usa **36** baldosas. ¿Cuántas van en cada lado?', 250, { s: 2 }, [xpRegla('s', 1, 8, 'por lado')], { s: 6 }, cuad, '$\\sqrt{36} = 6$.', { lee: v => `$${v.s}^2 = ${v.s ** 2}$` })],
  ], 'La raíz deshace la potencia y es un exponente fraccionario.');

  // ---------------------------------------------------------------------------------------------------------- alg-22b
  const sacar = (v, K) => XM.pasos(K, v, v.l || [], 44, 38);
  // Del techo de la raíz sale uno por cada grupo completo.
  const vSale = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), cubo = c((v.e - 2.5) * 2), techo = x => `<path class="xl gr" d="M${x} 96 L${x + 10} 92 L${x + 22} 122 L${x + 40} 48 L318 48"/>`;
    const bola = (x, y, s, t) => VV.bola(x, y, 19, t, s);
    let h = techo(80) + K.f(cubo, K.t(78, 68, '3', 'tg'));
    let a = K.f(c(1 - 3 * v.e), bola(200, 88, '50', 'fa'));
    a += K.f(c(v.e), bola(164, 88, '2', 'fc') + [0, 1].map(i => K.f(i ? 1 - v.p * 1.2 : 1, bola(K.lerp(214 + i * 48, 44, v.p), 88, '5', 'fg'))).join(''));
    h += K.f(1 - cubo, a + K.f(c(v.p * 2 - 1), K.t(44, 130, 'pareja', 's tg')) + K.f(c(v.e - 1), K.t(170, 168, '√50 = 5√2', 'B ta')));
    let b = bola(150, 88, '2', 'fc') + [0, 1, 2].map(i => K.f(i ? 1 - v.r * 1.2 : 1, bola(K.lerp(194 + i * 44, 38, v.r), 88, '3', 'fg'))).join('');
    return h + K.f(cubo, b + K.f(c(v.r * 2 - 1), K.t(40, 130, 'trío', 's tg') + K.t(170, 168, '∛54 = 3 · ∛2', 'B ta')));
  };
  // Raíces iguales por dentro son barras del mismo pedazo.
  const vJunta = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 30, R = Math.sqrt(3) * U, ver = c((3.6 - v.e) * 2);
    const trozos = (x, y, n, tono) => Array.from({ length: n }, (_, i) => K.r(x + i * R, y, R - 2, 30, tono, 5) + K.t(x + i * R + R / 2, y + 20, '√3', 's')).join('');
    const x2 = K.lerp(20, 20 + 2 * R, v.q), y2 = K.lerp(104, 48, v.q);
    let h = K.f(c(2 - v.e), K.r(20, 48, 2 * R - 2, 30, 'fa', 5) + K.t(20 + R, 68, '√12') + K.r(20, 104, 3 * R - 2, 30, 'fg', 5) + K.t(20 + 1.5 * R, 124, '√27'));
    h += K.f(c(v.e - 1) * ver, trozos(20, 48, 2, 'fa') + trozos(x2, y2, 3, 'fg') + K.t(170, 172, v.q > 0.5 ? '5√3' : '2√3 + 3√3', 'B ta'));
    return h + K.f(c((v.e - 3.4) * 2), K.r(20, 40, 1.414 * U * 1.6, 28, 'fa', 5) + K.t(20 + 1.13 * U, 59, '√2', 's') + K.r(20 + 2.263 * U, 40, 1.732 * U * 1.6, 28, 'fg', 5) + K.t(20 + 3.65 * U, 59, '√3', 's') +
      K.r(20, 100, 2.236 * U * 1.6, 28, 'ff', 5) + K.t(20 + 1.79 * U, 119, '√5', 's') + K.l(20 + 5.034 * U, 30, 20 + 5.034 * U, 140, 'lm d') + K.t(170, 172, '√2 + √3 ≠ √5', 'b tf'));
  };
  // Multiplicar por el conjugado: del cuadrado de área 5 se quita el de área 4.
  const vConj = (v, K) => {
    const c = x => Math.max(0, Math.min(1, x)), U = 56, A = Math.sqrt(5) * U, B = 2 * U, d = A - B, x0 = 70, y0 = 40;
    let h = K.f(c(v.e) * c((1.6 - v.e) * 2), Array.from({ length: 2 }, (_, i) => K.r(36 + i * 104, 74, 102, 36, 'fa', 6) + K.t(87 + i * 104, 98, '√3')).join('') + K.cota(36, 128, 244, 128, '6 ÷ √3 = 2√3', 'ta') + K.t(170, 44, 'arriba y abajo por √3', 's tm'));
    const q = c(v.q);
    let fig = K.f(1 - q, `<rect class="xf fn d" x="${x0}" y="${y0}" width="${K.n(A)}" height="${K.n(A)}" rx="2"/>`) + K.f(1 - q, K.r(x0, y0 + d, B, B, 'fc', 2) + K.t(x0 + B / 2, y0 + d + B / 2, 'quitar 4', 's tm'));
    const L = K.lerp;
    fig += K.r(L(x0, 50, q), L(y0, 190, q), A, d + 3, 'fa', 1) + K.r(L(x0 + B, 50 + A, q), L(y0 + d + 3, 190, q), L(d, B, q), L(B - 3, d + 3, q), 'fg', 1);
    h += K.f(c(v.e - 1) * c((3.6 - v.e) * 2), fig + K.f(1 - q, K.t(170, 24, 'de un área 5…', 's ta')) + K.f(q, K.t(170, 160, '(√5 − 2)(√5 + 2)', 'b') + K.t(170, 222, 'área 5 − 4 = 1', 'tg')));
    return h + K.f(c((v.e - 3.4) * 2), K.r(60, 70, 220, 34, 'fg', 8) + K.t(170, 92, '√5 + 2') + K.l(50, 118, 290, 118, 'gr') + K.r(60, 132, 220, 34, 'fg', 8) + K.t(170, 154, '√5 + 2') + K.t(170, 204, '= 1: el valor no cambia', 'b ta'));
  };
  xpLec('alg-22b', [
    ['Sacar del radical', xpMira('dibujo', 'Empecemos por la idea: de una raíz cuadrada sale **uno por cada pareja**.', { dib: vSale, v: { e: 0, p: 0, r: 0 }, alto: 184 }, [
      ['Se parte 50 en factores primos.', { e: 1 }, '$50 = 2 \\cdot 5 \\cdot 5$'],
      ['Los dos cincos hacen pareja: sale uno.', { p: 1 }, '$\\sqrt{5 \\cdot 5} = 5$'],
      ['El 2 no tiene pareja: se queda.', { e: 2 }, '$5\\sqrt2$'],
      ['En la raíz cúbica salen de a tríos.', { e: 3, r: 1 }, '$\\sqrt[3]{54} = 3\\sqrt[3]{2}$'],
    ], 'Índice n: sale uno por cada grupo de n factores iguales.'),
    xpFila('$\\sqrt{72}$ simplificada al máximo: pon lo que sale y lo que queda.', ['afuera', 'adentro'], ['6', '2'], ['3', '8', '9'], '72 es 36 por 2.', '$\\sqrt{72} = 6\\sqrt2$.')],
    ['Sumar raíces', xpMira('dibujo', 'Segunda idea: solo se suman raíces **iguales por dentro**.', { dib: vJunta, v: { e: 1, q: 0 }, alto: 188 }, [
      ['Parecen distintas. Simplifiquemos cada una.', {}, '$\\sqrt{12} + \\sqrt{27}$'],
      ['Las dos traen raíz de tres.', { e: 2 }, '$2\\sqrt3 + 3\\sqrt3$'],
      ['Dos y tres de lo mismo: cinco.', { e: 3, q: 1 }, '$5\\sqrt3$'],
      ['Raíz de 2 más raíz de 3 no se junta.', { e: 4 }, '$\\sqrt2 + \\sqrt3 \\neq \\sqrt5$'],
    ], 'Simplifica y suma los de la misma raíz.'),
    xpFila('$\\sqrt{8} + \\sqrt{18}$: simplifica cada una y suma.', ['√8', '√18', 'suma'], ['2√2', '3√2', '5√2'], ['√26', '6√2', '4√2'], '8 es 4 por 2; 18 es 9 por 2.', 'Cinco de $\\sqrt2$.')],
    ['Racionalizar', xpMira('dibujo', 'Tercera idea: se multiplica por **un uno bien escogido** para limpiar el denominador.', { dib: vConj, v: { e: 0, q: 0 }, alto: 232 }, [
      ['Con una sola raíz, por ella misma.', { e: 1 }, '$\\tfrac{6}{\\sqrt3} = 2\\sqrt3$'],
      ['Con una resta, por su conjugado: la misma con más.', { e: 2 }, '$(a - b)(a + b) = a^2 - b^2$'],
      ['Los cuadrados borran la raíz.', { e: 3, q: 1 }, '$5 - 4 = 1$'],
      ['El valor no cambió: se multiplicó por 1.', { e: 4 }, '$\\tfrac{\\sqrt5 + 2}{\\sqrt5 + 2} = 1$'],
    ], 'Una raíz: por ella. Suma o resta: por el conjugado.'),
    xpFila('$\\tfrac{4}{\\sqrt7 - \\sqrt3}$: pon el denominador que queda y el resultado.', ['abajo', 'resultado'], ['4', '√7 + √3'], ['10', '√7 − √3', '16'], 'Por el conjugado: $7 - 3$.', 'El 4 se cancela.')],
    ['Ahora sí, un problema', xpFila('Un lote cuadrado mide 80 m². Pon su lado simplificado y su perímetro.', ['lado', 'perímetro'], ['4√5', '16√5'], ['8√10', '20√5', '2√20'], '80 es 16 por 5.', '$\\sqrt{80} = 4\\sqrt5$; por cuatro lados, $16\\sqrt5$.')],
  ], 'Sacar grupos, sumar iguales y limpiar el denominador.');
}
;
//#archivo js/explora-lectura.js
// Explora · escena «hoja» para las lecciones de comprensión lectora (spec 2026-11-24-lectura-explora): el texto es la escena.
//   { cab: [título, autor, fuente, fecha], paras: [[trozos…]…], tapa, unidos }   trozos: 't','a','f','d' los bordes; 0, 1, 2… el texto
//   piezas: [pieza | null por párrafo] dibuja ese párrafo (discontinuo-kit.js): la pieza entera es su único trozo y `paras` la describe.
//   figura: pieza (o lista) que se mira encima de los párrafos; no se toca. En matemáticas, la figura del problema se dibuja
//   con las piezas de las escenas `dibujo`: figura: { dib: (K, n) => SVG de 340 de ancho, alto, alt }; un momento con `fig: n`
//   la redibuja (n = 0 al empezar).
// En las explicaciones cada momento cambia la hoja (y lo demás se queda como estaba):
//   luz [trozos] (solo ese momento) · tacha [trozos] · nota { párrafo: rótulo } · tapa true | false · sello { trozo: rótulo }
// En la práctica: modo 'toca' (subrayar los que cumplen; meta [trozos]), 'tacha' (igual, pero se quitan) o 'margen'
// (arrastrar o tocar rótulos al margen de cada párrafo; rotulos, meta [rótulo por párrafo]). Va después de explora-escenas.js.
XP.hoja = {
  ini: p => (p.modo === 'margen' ? { n: p.paras.map(() => -1) } : { m: [] }),
  ok(s, p) {
    if (p.modo === 'margen') return s.n.join() === p.meta.join();
    return [...s.m].map(String).sort().join() === p.meta.map(String).sort().join();
  },
  sol: p => (p.modo === 'margen' ? { n: [...p.meta] } : { m: p.meta.map(String) }),
  lee: () => '',
  dice(s, p) {
    if (p.modo === 'margen') { const f = s.n.filter(x => x < 0).length; return f === s.n.length ? 'Arrastra cada rótulo a su párrafo, o tócalo y luego toca el párrafo.' : f ? `${f === 1 ? 'Falta un párrafo' : `Faltan ${f} párrafos`}.` : XP.hoja.ok(s, p) ? 'Cada uno con su rótulo.' : 'Todos con rótulo: mira si cada uno corresponde.'; }
    const n = s.m.length, v = p.modo === 'tacha' ? ['Toca lo que sobra para tacharlo.', 'tachada', 'tachadas'] : ['Toca un trozo para subrayarlo; otro toque lo suelta.', 'subrayada', 'subrayadas'];
    return !n ? v[0] : `${n} de ${p.meta.length} ${n === 1 ? 'marca' : 'marcas'}.`;
  },
};

XPD.hoja = (stage, p, s, api) => {
  const mira = !!p.momentos, toca = !mira && p.modo !== 'margen';
  let k = 0, v = { luz: [], tacha: [], nota: {}, sello: {}, tapa: !!p.tapa, fig: 0 }, figYa = 0, sel = null, timer = 0, dedo = null, tecla = null;
  const tr = (id, t, cls = '') => `<span class="hj-t ${cls}" data-k="${id}"${toca && !p.quietos?.includes(id) ? ' role="button" tabindex="0"' : ''}>${HOJA.fmt(t)}</span>`;
  const cab = p.cab ? `<header class="hj-cab"><h4>${tr('t', p.cab[0])}</h4><p>${['a', 'f', 'd'].map((id, i) => tr(id, p.cab[i + 1])).join('<i>·</i>')}</p></header>` : '';
  const xd = !!p.figura && typeof p.figura.dib === 'function';
  const figura = xd ? `<div class="hj-fig hj-fig-xd"><svg class="xp-svg xd" viewBox="0 0 340 ${p.figura.alto || 150}" role="img" aria-label="${HOJA.esc(p.figura.alt || 'La figura del problema')}">${p.figura.dib(XPK, 0)}</svg></div>` : p.figura ? `<div class="hj-fig">${[].concat(p.figura).map(z => DIB.pieza(z)).join('')}</div>` : '';
  const dibujada = (z, l) => { const id = k++; return `<div class="hj-t dib-t" data-k="${id}" ${toca && !p.quietos?.includes(id) ? 'role="button" tabindex="0"' : 'role="img"'} aria-label="${HOJA.esc(l.join(' ').replace(/\*\*/g, ''))}">${DIB.pieza(z, null, { alt: false })}</div>`; };
  const parrafo = (l, i) => { const z = p.piezas?.[i]; return `<div class="hj-p${z ? ' hj-dib' : ''}" data-p="${i}"><b class="hj-n">${p.letras?.[i] || i + 1}</b><span class="hj-marg"></span>${z ? dibujada(z, l) : `<p>${l.map(t => tr(k++, t)).join(p.unidos ? '' : ' ')}</p>`}</div>`; };
  stage.innerHTML = `<div class="hj hj-mira ${toca ? `hj-toca hj-${p.modo === 'tacha' ? 'tacha' : 'subraya'}` : ''}"><article class="hj-hoja${p.piezas || p.figura ? ' dibujada' : ''}">${cab}${figura}${p.paras.map(parrafo).join('')}</article>${p.modo === 'margen' ? '<div class="hj-band"></div>' : ''}</div>`;
  const root = stage.firstChild, T = id => root.querySelector(`.hj-t[data-k="${id}"]`), P = i => root.querySelector(`.hj-p[data-p="${i}"]`);
  const chip = (i, en) => `<button type="button" class="hj-f${sel === i ? ' hj-sel' : ''}" data-r="${i}" data-en="${en}">${HOJA.esc(p.rotulos[i])}</button>`;

  function pintaMira() {
    if (xd && v.fig !== figYa) { figYa = v.fig; root.querySelector('.hj-fig-xd svg').innerHTML = p.figura.dib(XPK, v.fig); }
    root.querySelectorAll('.hj-t').forEach(t => {
      const id = t.dataset.k, en = l => l.map(String).includes(id);
      t.classList.toggle('on', en(v.luz)); t.classList.toggle('tachado', en(v.tacha));
      t.dataset.sello = v.sello[id] || ''; t.classList.toggle('con-sello', !!v.sello[id]);
    });
    root.classList.toggle('foco', v.luz.length > 0);
    root.classList.toggle('tapada', v.tapa);
    p.paras.forEach((_, i) => { const m = P(i).querySelector('.hj-marg'), t = v.nota[i] || ''; if (m.textContent !== t) m.innerHTML = t ? `<em class="hj-nota">${HOJA.esc(t)}</em>` : ''; });
  }
  function pinta() {
    if (mira) return pintaMira();
    if (toca) return root.querySelectorAll('.hj-t').forEach(t => { const on = s.m.includes(t.dataset.k); t.classList.toggle('on', on); if (t.getAttribute('role')) t.setAttribute('aria-pressed', on); });
    root.querySelector('.hj-band').innerHTML = p.rotulos.map((_, i) => (s.n.includes(i) ? '' : chip(i, -1))).join('');
    p.paras.forEach((_, i) => { P(i).querySelector('.hj-marg').innerHTML = s.n[i] >= 0 ? chip(s.n[i], i) : '<em class="hj-hueco">?</em>'; });
    root.querySelectorAll('[data-r]').forEach(b => { b.onkeydown = tecla; });
    root.classList.toggle('hj-lleva', sel != null);
  }
  // Al completar las marcas sin cumplir, se avisa (sin decir cuál).
  const fin = lleno => { XS.pop(); xpTick(); api.nota(''); api.set(s); pinta(); if (lleno && !XP.hoja.ok(s, p)) { XS.nope(); api.nota(p.pista || 'Casi: algo no cumple. Vuelve a leer y cambia una marca.'); } };
  if (toca) {
    const pon = t => {
      const id = t.dataset.k, l = s.m.includes(id) ? s.m.filter(x => x !== id) : s.m.length >= p.meta.length ? [...s.m.slice(1), id] : [...s.m, id];
      s = { m: l }; fin(l.length === p.meta.length);
    };
    const cual = e => e.target.closest?.('.hj-t[role=button]');
    root.onclick = e => { const t = cual(e); if (t) pon(t); };
    root.querySelectorAll('.hj-t[role=button]').forEach(t => { t.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pon(t); } }; });
  }
  if (p.modo === 'margen' && !mira) {
    const pon = (r, i) => {
      const n = s.n.map(x => (x === r ? -1 : x)), de = s.n.indexOf(r);
      if (i >= 0) { if (n[i] >= 0 && de >= 0) n[de] = n[i]; n[i] = r; }
      sel = null; s = { n }; fin(n.every(x => x >= 0));
    };
    // Un toque elige el rótulo y otro en el párrafo lo pone; arrastrar hace lo mismo.
    root.onpointerdown = e => { const b = e.target.closest('[data-r]'); if (!b || dedo) return; dedo = { id: e.pointerId, r: +b.dataset.r, en: +b.dataset.en, b, x: e.clientX, y: e.clientY, g: null }; };
    const mueve = e => {
      if (!dedo || e.pointerId !== dedo.id) return;
      if (!dedo.g) {
        if (Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 7) return;
        const r = dedo.b.getBoundingClientRect();
        dedo.g = dedo.b.cloneNode(true); dedo.g.classList.add('exq-ghost'); Object.assign(dedo.g.style, { width: `${r.width / zk()}px`, left: `${r.left / zk()}px`, top: `${r.top / zk()}px` });
        dedo.ox = e.clientX - r.left; dedo.oy = e.clientY - r.top; document.body.appendChild(dedo.g); dedo.b.classList.add('lift');
      }
      e.preventDefault();
      dedo.g.style.left = `${(e.clientX - dedo.ox) / zk()}px`; dedo.g.style.top = `${(e.clientY - dedo.oy) / zk()}px`;
      const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('.hj-p');
      root.querySelectorAll('.over').forEach(o => o !== q && o.classList.remove('over'));
      if (q && root.contains(q)) q.classList.add('over');
      const st = root.closest('.xp-step'), r = st?.getBoundingClientRect();
      if (r) { if (e.clientY < r.top + 46) st.scrollTop -= 8; else if (e.clientY > r.bottom - 46) st.scrollTop += 8; }
    };
    const deja = e => {
      if (!dedo || e.pointerId !== dedo.id) return;
      const d = dedo; dedo = null; d.g?.remove(); d.b.classList.remove('lift');
      root.querySelectorAll('.over').forEach(o => o.classList.remove('over'));
      if (e.type === 'pointercancel') return;
      const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('.hj-p');
      if (d.g) { if (q && root.contains(q)) pon(d.r, +q.dataset.p); else if (d.en >= 0) pon(d.r, -1); return; }
      if (sel != null && d.en >= 0 && sel !== d.r) return pon(sel, d.en);
      sel = sel === d.r ? null : d.r; XS.tick(2); pinta();
    };
    root.onclick = e => { const q = e.target.closest('.hj-p'); if (q && sel != null && !e.target.closest('[data-r]')) pon(sel, +q.dataset.p); };
    tecla = e => {   // la explicación solo deja pasar las teclas al manejador del propio botón
      const b = e.currentTarget; if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault(); const r = +b.dataset.r, en = +b.dataset.en;   // con teclado: de la bandeja al primer párrafo libre, y de vuelta
      pon(r, en >= 0 ? -1 : Math.max(0, s.n.indexOf(-1)));
      (root.querySelector('.hj-band [data-r]') || root.querySelector('[data-r]'))?.focus({ preventScroll: true });
    };
    window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
    timer = () => { window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); dedo?.g?.remove(); };
  }
  pinta();
  const aplica = m => {
    v = { luz: m.luz || [], tacha: [...v.tacha, ...(m.tacha || [])], nota: { ...v.nota, ...m.nota }, sello: { ...v.sello, ...m.sello }, tapa: m.tapa ?? v.tapa, fig: m.fig ?? v.fig };
    if (m.limpia) v = { ...v, tacha: m.tacha || [], nota: m.nota || {}, sello: m.sello || {} };
  };
  let t = 0;
  return Object.assign(() => { clearTimeout(t); if (typeof timer === 'function') timer(); }, {
    anima(m, done) {
      aplica(m); pinta();
      if (m.tacha) XS.tick(-6); else if (m.luz || m.nota || m.sello) XS.pop();
      const q = m.luz?.length ? T(m.luz[0]) : m.nota ? P(Object.keys(m.nota)[0]) : null, st = root.closest('.xp-step');
      // En pantallas pequeñas la hoja puede ser más alta que el paso: lo que se nombra queda a la vista.
      if (q && st && st.scrollHeight > st.clientHeight + 4) { const a = q.getBoundingClientRect(), b = st.getBoundingClientRect(); if (a.bottom > b.bottom - 10 || a.top < b.top + 10) st.scrollBy({ top: (a.top - b.top - b.height * 0.45) / zk(), behavior: xpStill() ? 'auto' : 'smooth' }); }
      t = setTimeout(done, xpStill() ? 0 : 750);
      return () => clearTimeout(t);
    },
    salta(l) { l.forEach(aplica); v.luz = []; pinta(); },
  });
};
;
//#archivo js/explora-voces.js
// GENERADO por tools/subir-voz.js: no editar a mano. Lecciones narradas → su lista de audios en Bunny (EXPLORA_VOZ).
const EXPLORA_VOCES = {
  "alg-0a": "voz-044eb34ff255.json",
  "alg-0b": "voz-06bfe551936c.json",
  "icf-cn-atomo-1": "voz-7a068e25fc18.json",
  "icf-cn-atomo-2": "voz-3f2aa25b6752.json",
  "icf-cn-celula-1": "voz-f5fb4447fc7e.json",
  "icf-cn-celula-2": "voz-e54374d8977d.json",
  "icf-cn-celula-3": "voz-e7824a6e8de9.json",
  "icf-cn-ecosistemas-1": "voz-d652d19e94d2.json",
  "icf-cn-energia-1": "voz-3620cac3c0df.json",
  "icf-cn-energia-2": "voz-47d9e8675e8d.json",
  "icf-cn-indaga-1": "voz-eaee421b5a8f.json",
  "icf-cn-indaga-2": "voz-5b6ed118841b.json",
  "icf-cn-materia-1": "voz-8a68f075e64f.json",
  "icf-cn-materia-2": "voz-67efcdd247a1.json",
  "icf-cn-materia-3": "voz-e0859a51cbef.json",
  "icf-cn-medir-1": "voz-186ec99652bd.json",
  "icf-cn-medir-2": "voz-4349004dd1ce.json",
  "icf-cn-medir-3": "voz-f14dbd05a166.json",
  "icf-cn-medir-4": "voz-0f009af7c0d4.json",
  "icf-cn-movimiento-1": "voz-6362e7a16f0d.json",
  "icf-cn-movimiento-2": "voz-06b9e58f141d.json",
  "icf-cn-movimiento-3": "voz-75eca08c2a7d.json",
  "icf-cn-organelos-1": "voz-3da4cd6d3e6a.json",
  "icf-cn-organelos-2": "voz-38bccee2fc53.json",
  "icf-cn-organelos-3": "voz-8db029f4b27e.json",
  "icf-cn-organelos-4": "voz-b28a98f148e7.json",
  "icf-cn-particulas-1": "voz-3ad919ad927f.json",
  "icf-cn-particulas-2": "voz-b32e4826343f.json",
  "icf-cn-particulas-3": "voz-9f7dd4530179.json",
  "icf-cn-reacciones-1": "voz-946c658db4d8.json",
  "icf-cn-reacciones-2": "voz-4d5fa7b7d9d2.json",
  "icf-cn-reacciones-3": "voz-882b0ffd530c.json",
  "icf-ma-argumenta-1": "voz-deadc0aee6e3.json",
  "icf-ma-argumenta-2": "voz-004bc0c70b97.json",
  "icf-ma-argumenta-3": "voz-252e4ba87256.json",
  "icf-ma-azar-1": "voz-8e6bc00f135f.json",
  "icf-ma-azar-2": "voz-403f8fe66f65.json",
  "icf-ma-azar-3": "voz-c1788b9174c6.json",
  "icf-ma-azar-4": "voz-9cdf7b536d37.json",
  "icf-ma-base-1": "voz-f5dc67fe4566.json",
  "icf-ma-base-2": "voz-7d3a9a7017e5.json",
  "icf-ma-base-3": "voz-f2d2e92ec3ee.json",
  "icf-ma-base-4": "voz-584691bc2db5.json",
  "icf-ma-cuentas-1": "voz-12b0d9ab5728.json",
  "icf-ma-cuentas-2": "voz-b1f6802c03ae.json",
  "icf-ma-cuentas-3": "voz-82a4c5a5808a.json",
  "icf-ma-curvas-1": "voz-44db7fcf46ee.json",
  "icf-ma-curvas-2": "voz-806415e8d0d2.json",
  "icf-ma-curvas-3": "voz-efae1ab226c7.json",
  "icf-ma-curvas-4": "voz-a249cc0cd0c6.json",
  "icf-ma-datos-1": "voz-f8fa1aa80798.json",
  "icf-ma-datos-2": "voz-040c523b6896.json",
  "icf-ma-datos-3": "voz-f94212871b8b.json",
  "icf-ma-dispersion-1": "voz-150c97ec1de5.json",
  "icf-ma-dispersion-2": "voz-ce5cf21fb95a.json",
  "icf-ma-dispersion-3": "voz-a09f209b7ccc.json",
  "icf-ma-ecuaciones-1": "voz-277d03e79a2c.json",
  "icf-ma-ecuaciones-2": "voz-a01eade7b2a3.json",
  "icf-ma-ecuaciones-3": "voz-3a6259722242.json",
  "icf-ma-ecuaciones-4": "voz-bf72a2e3b08b.json",
  "icf-ma-espacio-1": "voz-97bf3e6b841c.json",
  "icf-ma-espacio-2": "voz-2979b85453da.json",
  "icf-ma-espacio-3": "voz-d7bef3a93a63.json",
  "icf-ma-finanzas-1": "voz-d5cb391f25d8.json",
  "icf-ma-finanzas-2": "voz-37722cee3ce3.json",
  "icf-ma-forma-1": "voz-b8b21332ef27.json",
  "icf-ma-forma-2": "voz-6cf5d3325136.json",
  "icf-ma-forma-3": "voz-cc3e60d07414.json",
  "icf-ma-forma-4": "voz-1476360bc01e.json",
  "icf-ma-frecuencias-1": "voz-14cc19dbe9d7.json",
  "icf-ma-frecuencias-2": "voz-06033220bec7.json",
  "icf-ma-frecuencias-3": "voz-e977e004230b.json",
  "icf-ma-lineal-1": "voz-74fb3941475e.json",
  "icf-ma-lineal-2": "voz-61d17e9177a4.json",
  "icf-ma-lineal-3": "voz-f5c90959cbd0.json",
  "icf-ma-medida-1": "voz-269881d17240.json",
  "icf-ma-medida-2": "voz-441fda6ea89f.json",
  "icf-ma-medida-3": "voz-f7c363d7d9c0.json",
  "icf-ma-numeros-1": "voz-78e9bead798e.json",
  "icf-ma-numeros-2": "voz-14cf12ce45bd.json",
  "icf-ma-numeros-3": "voz-c4213310a202.json",
  "icf-ma-potencias-1": "voz-47e7d94c8f8b.json",
  "icf-ma-potencias-2": "voz-7b7748e9d71b.json",
  "icf-ma-potencias-3": "voz-533b90e8073b.json",
  "icf-ma-proporcion-1": "voz-7881c9a594f5.json",
  "icf-ma-proporcion-2": "voz-f5bd01eeb2ef.json",
  "icf-ma-proporcion-3": "voz-eeaf6f75e6ee.json",
  "icf-ma-proporcion-4": "voz-0d52c67cb5ac.json",
  "pu-cm-1": "voz-05c26a14b48f.json",
  "pu-cm-2": "voz-d32f237d2c4f.json",
  "pu-cm-3": "voz-a5cfb42918fa.json",
  "pu-cm-4": "voz-cd3065d83bd1.json"
};
;
//#archivo js/explora-alg-0a.js
// Álgebra · alg-0a «¿Qué es un conjunto? Notación y pertenencia»: explicación interactiva que reemplaza el video
// (spec 2026-11-23-explora-leccion-interactiva; motor en js/explora.js, escena «conjunto»). Mismo formato que pu-cm-1:
// cada capítulo abre con una explicación que corre sola (`muestra`), sigue «tu turno» y el problema va al final.
// Los ejemplos (bandera, semáforo, vocales, dado, pares, COLOMBIA, TOMATE, heladería) no salen en los ejercicios.
EXPLORA['alg-0a'] = {
  caps: ['¿Qué es un conjunto?', 'Pertenecer', 'Dos formas de escribirlo', 'Sin repetidos ni orden', 'Ahora sí, un problema'],
  pasos: [
    // ---- ¿Qué es un conjunto? ----
    { cap: 0, tipo: 'muestra', escena: 'conjunto', en: { nombre: 'B', items: ['verde', 'amarillo', 'negro', 'azul', 'blanco', 'rojo'] },
      texto: 'Empecemos por la idea más básica de las matemáticas: **qué es un conjunto**.',
      momentos: [
        { dice: 'Un conjunto es una colección de objetos. A cada objeto que está en él se le llama **elemento**.' },
        { pon: ['amarillo', 'azul', 'rojo'], cuenta: '$B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$',
          dice: 'B: los colores de la bandera de Colombia. Entran el amarillo, el azul y el rojo.' },
        { marca: 'verde', cuenta: '$B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$',
          dice: '¿Y el verde? No está en la bandera, así que se queda afuera. Nadie lo discute.' },
        { cuenta: '$B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$',
          dice: 'Eso es estar **bien definido**: ante cualquier objeto se sabe, sin discutir, si entra o no.' },
        { cuenta: '$B = \\{\\text{amarillo}, \\text{azul}, \\text{rojo}\\}$',
          dice: '«Los colores más bonitos» no sería un conjunto: cada persona elegiría distinto.' },
      ],
      idea: 'Un conjunto es una colección **bien definida** de objetos; cada objeto es un **elemento**.' },
    { cap: 0, tipo: 'conjunto', nombre: 'S', items: ['azul', 'rojo', 'negro', 'verde', 'blanco', 'amarillo'], meta: ['rojo', 'amarillo', 'verde'],
      texto: '**Tu turno.** Arma S, el conjunto de las luces de un semáforo: arrastra adentro cada color que le corresponde.',
      idea: 'Una regla clara decide qué entra: $S = \\{\\text{rojo}, \\text{amarillo}, \\text{verde}\\}$.' },

    // ---- Pertenecer ----
    { cap: 1, tipo: 'muestra', escena: 'conjunto', en: { nombre: 'V', items: ['m', 'a', 'e', 's', 'i', 'o', 'u', 'r'] },
      texto: 'Segunda idea: **pertenecer**. Para decir si algo está o no en un conjunto hay un símbolo.',
      momentos: [
        { pon: ['a', 'e', 'i', 'o', 'u'], cuenta: '$V = \\{a, e, i, o, u\\}$', dice: 'V es el conjunto de las vocales. Sus cinco elementos entran uno por uno.' },
        { marca: 'e', cuenta: '$e \\in V$', dice: 'La e está adentro. Se escribe e ∈ V y se lee «e pertenece a V».' },
        { marca: 'm', cuenta: '$m \\notin V$', dice: 'La m se queda afuera: m ∉ V, «m no pertenece a V». Es el mismo símbolo, tachado.' },
        { cuenta: '$e \\in V, \\quad m \\notin V$', dice: 'Costumbre: los conjuntos se nombran con mayúscula y sus elementos, casi siempre, con minúscula.' },
      ],
      idea: '$\\in$ se lee «pertenece a» y $\\notin$, «no pertenece a». Los conjuntos se nombran con mayúscula.' },
    { cap: 1, tipo: 'conjunto', nombre: 'D', items: ['1', '2', '3', '4', '5', '6'], meta: ['5', '6'],
      texto: '**Tu turno.** D es el conjunto de las caras de un dado mayores que 4. Arrastra adentro solo las que pertenecen.',
      idea: '$5 \\in D$ y $6 \\in D$, pero $4 \\notin D$.' },

    // ---- Dos formas de escribirlo ----
    { cap: 2, tipo: 'muestra', escena: 'conjunto', en: { nombre: 'P', items: ['1', '2', '3', '4', '5', '6', '7', '8', '9'] },
      texto: 'Tercera idea: un conjunto se puede escribir **de dos formas**.',
      momentos: [
        { dice: 'La primera forma es la más directa: nombrar todos sus elementos, uno por uno.' },
        { pon: ['2', '4', '6', '8'], cuenta: '$P = \\{2, 4, 6, 8\\}$', dice: 'Por **extensión**: los elementos entre llaves y separados por comas.' },
        { cuenta: '$P = \\{x : x \\text{ es par},\\ 0 < x < 10\\}$', dice: 'Por **comprensión**: se escribe la regla que cumplen. Los dos puntos se leen «tal que».' },
        { marca: '6', cuenta: '$6 \\in P$', dice: 'Se lee: «los x tales que x es par y está entre 0 y 10». El 6 cumple: está adentro.' },
        { marca: '7', cuenta: '$7 \\notin P$', dice: 'El 7 no es par: no cumple la regla, así que se queda afuera.' },
        { cuenta: '$\\{x : x \\text{ es par}\\}$', dice: 'Si quitamos el tope de 10 es otro conjunto, con infinitos pares: solo se puede escribir por comprensión.' },
      ],
      idea: 'Por **extensión** se nombran los elementos; por **comprensión** se da la regla. «:» se lee «tal que».' },
    { cap: 2, tipo: 'conjunto', nombre: 'T', items: ['1', '2', '3', '4', '5', '6', '7', '8', '9'], meta: ['3', '6', '9'],
      texto: '**Tu turno.** Escribe por extensión $T = \\{x : x \\text{ es múltiplo de } 3,\\ 0 < x < 10\\}$ arrastrando adentro sus elementos.',
      idea: 'Por extensión, $T = \\{3, 6, 9\\}$.' },

    // ---- Sin repetidos ni orden ----
    { cap: 3, tipo: 'muestra', escena: 'conjunto', en: { nombre: 'K', items: ['c', 'o', 'l', 'o', 'm', 'b', 'i', 'a'] },
      texto: 'Cuarta idea: en un conjunto **nada se repite** y **el orden no importa**.',
      momentos: [
        { dice: 'K es el conjunto de las letras de la palabra COLOMBIA. Metamos las letras una por una.' },
        { pon: ['c', 'o', 'l'], cuenta: '$K = \\{c, o, l\\}$', dice: 'Entran la c, la o y la l…' },
        { pon: ['o'], cuenta: '$K = \\{c, o, l\\}$', dice: '¡Otra o! Ya estaba adentro, así que se funde con la primera: en un conjunto nada se repite.' },
        { pon: ['m', 'b', 'i', 'a'], cuenta: '$K = \\{c, o, l, m, b, i, a\\}$', dice: 'Entran las demás. La palabra tiene ocho letras, pero el conjunto tiene siete elementos.' },
        { mezcla: true, cuenta: '$\\{c, o, l, m, b, i, a\\} = \\{a, b, c, i, l, m, o\\}$', dice: 'Si los ordenamos de otra forma, sigue siendo el mismo conjunto: el orden no importa.' },
        { cuenta: '$n(K) = 7$', dice: 'El número de elementos se llama **cardinal** y se escribe n(K). Aquí, n(K) = 7.' },
      ],
      idea: 'En un conjunto no hay repetidos ni importa el orden. El **cardinal** $n(A)$ es cuántos elementos tiene.' },
    { cap: 3, tipo: 'conjunto', nombre: 'R', items: ['t', 'o', 'u', 'm', 'a', 't', 'p', 'e'], meta: ['t', 'o', 'm', 'a', 'e'], cardinal: true,
      texto: '**Tu turno.** Arma R, el conjunto de las letras de TOMATE. Mete las dos t y mira qué pasa; deja afuera lo que no está en la palabra.',
      idea: '$R = \\{t, o, m, a, e\\}$ y $n(R) = 5$, aunque TOMATE tenga seis letras.' },
    { cap: 3, tipo: 'casillas', filas: [{ tex: '$n(\\{1, 1, 2\\})$', r: '2' }, { tex: '$n(\\{x, y, z, x\\})$', r: '3' }], fichas: ['3', '2', '4', '1'],
      pista: 'Cuenta los elementos distintos: lo repetido cuenta una sola vez.',
      texto: 'El cardinal no cuenta repetidos. Toca la ficha con el cardinal de cada conjunto.',
      idea: 'Lo repetido cuenta una sola vez: $n(\\{1, 1, 2\\}) = 2$.' },

    // ---- Ahora sí, un problema ----
    { cap: 4, tipo: 'conjunto', nombre: 'H', items: ['fresa', 'vainilla', 'coco', 'fresa', 'mora', 'vainilla', 'limón', 'fresa', 'mora'], meta: ['fresa', 'vainilla', 'mora'], cardinal: true,
      texto: 'Pedidos de hoy en una heladería: fresa, vainilla, fresa, mora, vainilla, fresa, mora. Arma H, el conjunto de sabores vendidos. ¿Cuántos son?',
      idea: 'Siete pedidos, pero $H = \\{\\text{fresa}, \\text{vainilla}, \\text{mora}\\}$ y $n(H) = 3$.' },
    { cap: 4, tipo: 'cierre', clave: 'alg-0a', real: '',
      texto: 'Eso es todo lo que construiste. Con estas ideas ya puedes con los ejercicios.',
      idea: 'Conjunto y elemento, $\\in$ y $\\notin$, extensión y comprensión, sin repetidos ni orden, y el cardinal.' },
  ],
};
;
//#archivo js/explora-lab.js
// Explora · ilustraciones realistas para Ciencias, Sociales e Inglés (spec 2026-11-28-preicfes-paso-a-paso). Piezas SVG con luz,
// sombra y volumen (vidrio, líquidos, madera, papel viejo, metal) para dibujar experimentos y escenas «como en una foto» dentro de la
// escena `dibujo` (ancho 340). Todo va dentro de un marco con su propio fondo (`XLAB.foto`), como una fotografía: por eso sus colores
// son fijos y se ven igual en tema claro y oscuro; los rótulos sobre la foto van en placas (`XLAB.rot`).
//   dib: (v, K) => XLAB.foto(XLAB.vaso(110, 160, 60, 80, v.n, 'agua') + XLAB.rot(110, 186, 'con sal'), 200, 'lab')
// Va después de explora-escenas.js.
const XLAB = (() => {
  const n = x => Math.round(x * 100) / 100;
  const LIQ = { agua: ['#9fd8f5', '#4aa3d8'], te: ['#e0a560', '#9a5a1e'], leche: ['#ffffff', '#e4e0d6'], rojo: ['#f4877d', '#c0392b'],
    azul: ['#7aa7ff', '#2949b8'], verde: ['#9be08a', '#3e9b35'], morado: ['#c79bf0', '#6c3aa8'], aceite: ['#ffe27a', '#d6a419'],
    turbio: ['#c9b48c', '#8a7350'], cafe: ['#a0703f', '#4b2b12'] };
  const id = 'xlb';
  const DEFS = `<defs>
    <linearGradient id="${id}-vidrio" x1="0" x2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".18" stop-color="#e8f4fb" stop-opacity=".18"/><stop offset=".75" stop-color="#e8f4fb" stop-opacity=".1"/><stop offset="1" stop-color="#ffffff" stop-opacity=".45"/></linearGradient>
    <linearGradient id="${id}-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe6ea"/><stop offset="1" stop-color="#b9c4cb"/></linearGradient>
    <linearGradient id="${id}-mesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5764a"/><stop offset=".12" stop-color="#8a5a30"/><stop offset="1" stop-color="#5e3a1c"/></linearGradient>
    <linearGradient id="${id}-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb8e6"/><stop offset="1" stop-color="#d6ecf7"/></linearGradient>
    <linearGradient id="${id}-pasto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fae4a"/><stop offset="1" stop-color="#4b7a2a"/></linearGradient>
    <linearGradient id="${id}-papel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3e6c4"/><stop offset=".6" stop-color="#e8d5a6"/><stop offset="1" stop-color="#cfb27a"/></linearGradient>
    <linearGradient id="${id}-metal" x1="0" x2="1"><stop offset="0" stop-color="#8d969c"/><stop offset=".45" stop-color="#e9eef0"/><stop offset="1" stop-color="#6f787e"/></linearGradient>
    <linearGradient id="${id}-llama" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2f6bff"/><stop offset=".35" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff6a1a" stop-opacity=".2"/></linearGradient>
    <linearGradient id="${id}-hoja" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd16a"/><stop offset="1" stop-color="#2f7d2a"/></linearGradient>
    <linearGradient id="${id}-seca" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3c35a"/><stop offset="1" stop-color="#9c7a22"/></linearGradient>
    <linearGradient id="${id}-barro" x1="0" x2="1"><stop offset="0" stop-color="#b4552e"/><stop offset=".5" stop-color="#d9754a"/><stop offset="1" stop-color="#8f3f1f"/></linearGradient>
    <linearGradient id="${id}-ladrillo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e2d4"/><stop offset="1" stop-color="#c8bca6"/></linearGradient>
    <radialGradient id="${id}-sol"><stop offset="0" stop-color="#fff7c2"/><stop offset=".55" stop-color="#ffd84a"/><stop offset="1" stop-color="#ffb020" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-luz"><stop offset="0" stop-color="#fffbe0"/><stop offset=".5" stop-color="#ffe680" stop-opacity=".8"/><stop offset="1" stop-color="#ffe680" stop-opacity="0"/></radialGradient>
    <radialGradient id="${id}-celula" cx=".4" cy=".35"><stop offset="0" stop-color="#fbe7f0"/><stop offset="1" stop-color="#e7a9c4"/></radialGradient>
    <radialGradient id="${id}-cel-v" cx=".4" cy=".35"><stop offset="0" stop-color="#e6f7d6"/><stop offset="1" stop-color="#a9d98a"/></radialGradient>
    <radialGradient id="${id}-nucleo" cx=".35" cy=".35"><stop offset="0" stop-color="#b98be0"/><stop offset="1" stop-color="#6a3c9a"/></radialGradient>
    <radialGradient id="${id}-piel" cx=".4" cy=".35"><stop offset="0" stop-color="#e9b48c"/><stop offset="1" stop-color="#a86b45"/></radialGradient>
    <filter id="${id}-sombra" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>`;
  const g = (s, extra = '') => `<g ${extra}>${s}</g>`;
  const sombra = (x, y, w) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(w / 2)}" ry="${n(Math.max(2, w / 12))}" fill="#000" opacity=".28" filter="url(#${id}-sombra)"/>`;
  const L = (x1, y1, x2, y2, c = '#333', w = 1.2, extra = '') => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const T = (x, y, s, c = '#1d2328', tam = 11, a = 'middle', peso = 600) => `<text x="${n(x)}" y="${n(y)}" fill="${c}" font-size="${tam}" font-weight="${peso}" style="text-anchor:${a};font-family:Jost,system-ui,sans-serif">${s}</text>`;
  const liq = k => LIQ[k] || LIQ.agua;
  const lg = (k, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => { const [a, b] = liq(k); return `<linearGradient id="${id}-l-${k}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`; };
  const LDEFS = `<defs>${Object.keys(LIQ).map(k => lg(k)).join('')}</defs>`;

  const X = {
    LIQ: Object.keys(LIQ),
    // Marco de foto: fondo 'lab' (pared y mesa), 'campo', 'ciudad', 'papel', 'mesa', 'noche' o 'agua'. H = alto del dibujo.
    foto(cuerpo, H = 200, fondo = 'lab', yMesa = H - 34) {
      let f = '';
      if (fondo === 'lab' || fondo === 'mesa') {
        f = `<rect x="0" y="0" width="340" height="${H}" fill="url(#${id}-pared)"/>`;
        if (fondo === 'lab') for (let y = 18; y < yMesa - 10; y += 22) f += L(0, y, 340, y, '#ffffff', 0.6, 'opacity=".35"') + L(0, y + 1, 340, y + 1, '#8e9aa2', 0.5, 'opacity=".25"');
        f += `<rect x="0" y="${n(yMesa)}" width="340" height="${n(H - yMesa)}" fill="url(#${id}-mesa)"/>` + L(0, yMesa, 340, yMesa, '#c79a6a', 1.5);
        for (let k = 0; k < 6; k++) f += `<path d="M0 ${n(yMesa + 8 + k * 5)} Q170 ${n(yMesa + 5 + k * 6)} 340 ${n(yMesa + 9 + k * 5)}" stroke="#4a2c12" stroke-width=".5" fill="none" opacity=".35"/>`;
      } else if (fondo === 'campo') {
        f = `<rect width="340" height="${H}" fill="url(#${id}-cielo)"/><path d="M0 ${n(yMesa - 30)} Q60 ${n(yMesa - 70)} 130 ${n(yMesa - 40)} T260 ${n(yMesa - 50)} T340 ${n(yMesa - 34)} V${H} H0Z" fill="#8fae9a" opacity=".7"/>` +
          `<rect x="0" y="${n(yMesa)}" width="340" height="${n(H - yMesa)}" fill="url(#${id}-pasto)"/>`;
      } else if (fondo === 'ciudad') {
        f = `<rect width="340" height="${H}" fill="url(#${id}-cielo)"/>`;
        [[0, 60, 70], [52, 40, 100], [86, 54, 58], [150, 46, 90], [204, 70, 64], [262, 40, 110], [300, 50, 76]].forEach(([x, w, h]) => {
          f += `<rect x="${x}" y="${n(yMesa - h)}" width="${w}" height="${h}" fill="#8796a3"/>`;
          for (let yy = yMesa - h + 8; yy < yMesa - 8; yy += 12) for (let xx = x + 6; xx < x + w - 6; xx += 10) f += `<rect x="${xx}" y="${n(yy)}" width="5" height="6" fill="#d9e4ec" opacity=".75"/>`;
        });
        f += `<rect x="0" y="${n(yMesa)}" width="340" height="${n(H - yMesa)}" fill="#6f7479"/>` + L(0, yMesa + (H - yMesa) / 2, 340, yMesa + (H - yMesa) / 2, '#f2f2f2', 2, 'stroke-dasharray="14 10"');
      } else if (fondo === 'papel') {
        f = `<rect width="340" height="${H}" fill="#5b4a36"/>`;
      } else if (fondo === 'noche') {
        f = `<rect width="340" height="${H}" fill="#121a2b"/>` + [[30, 20], [90, 44], [150, 16], [220, 36], [290, 22], [318, 60], [60, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#fff" opacity=".8"/>`).join('');
      } else if (fondo === 'agua') {
        f = `<rect width="340" height="${H}" fill="#2a6f97"/><rect width="340" height="${n(H * 0.25)}" fill="#5fa8d3" opacity=".6"/>`;
      }
      // En las lecciones vivas (Matemáticas y Ciencias, spec explicaciones-vivas) el fondo de foto se cambia por una superficie
      // lisa del tema con su línea de suelo: lo decide css/explora.css.
      const suelo = /^(lab|mesa|campo|ciudad)$/.test(fondo) ? L(16, yMesa, 324, yMesa, '#8a969c', 1.4, 'class="xlab-suelo"') : '';
      const plano = `<g class="xlab-plano xlab-p-${fondo}"><rect x="1" y="1" width="338" height="${H - 2}" rx="14" fill="none"/>${suelo}</g>`;
      return `<g class="xlab">${DEFS}${LDEFS}<clipPath id="${id}-marco-${H}"><rect x="1" y="1" width="338" height="${H - 2}" rx="10"/></clipPath>` +
        `<g clip-path="url(#${id}-marco-${H})"><g class="xlab-fondo">${f}</g>${plano}${cuerpo}</g><rect class="xlab-borde" x="1" y="1" width="338" height="${H - 2}" rx="10" fill="none" stroke="#000" stroke-opacity=".25"/></g>`;
    },
    // Placa con texto (rótulo sobre la foto).
    rot(x, y, s, tono = 'claro') {
      const w = Math.max(26, String(s).replace(/<[^>]+>/g, '').length * 6.4 + 14), osc = tono === 'oscuro';
      return `<rect x="${n(x - w / 2)}" y="${n(y - 12)}" width="${n(w)}" height="17" rx="8.5" fill="${osc ? '#1d2328' : '#ffffff'}" fill-opacity=".92" stroke="#000" stroke-opacity=".15"/>` + T(x, y + 1, s, osc ? '#ffffff' : '#1d2328', 11);
    },
    // Flecha sobre la foto.
    flecha(x1, y1, x2, y2, c = '#ffffff') {
      const a = Math.atan2(y2 - y1, x2 - x1), q = d => `${n(x2 - 9 * Math.cos(a + d))} ${n(y2 - 9 * Math.sin(a + d))}`;
      return L(x1, y1, x2, y2, '#000', 3.6, 'opacity=".35" stroke-linecap="round"') + L(x1, y1, x2, y2, c, 2, 'stroke-linecap="round"') + `<path d="M${q(0.45)} L${n(x2)} ${n(y2)} L${q(-0.45)}" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    },
    // Vaso de precipitado: base en (x, y), ancho w, alto h, nivel 0 a 1. o: { hielo, burbujas, marcas, solido (0 a 1, al fondo) }.
    vaso(x, y, w, h, nivel = 0.5, k = 'agua', o = {}) {
      const x0 = x - w / 2, top = y - h, ly = y - 3 - (h - 10) * Math.max(0, Math.min(1, nivel));
      let s = sombra(x, y + 1, w * 1.05);
      if (nivel > 0.01) s += `<path d="M${n(x0 + 3)} ${n(ly)} H${n(x0 + w - 3)} V${n(y - 4)} Q${n(x0 + w - 3)} ${n(y - 1)} ${n(x0 + w - 6)} ${n(y - 1)} H${n(x0 + 6)} Q${n(x0 + 3)} ${n(y - 1)} ${n(x0 + 3)} ${n(y - 4)}Z" fill="url(#${id}-l-${k})" opacity=".88"/>` +
        `<ellipse cx="${n(x)}" cy="${n(ly)}" rx="${n(w / 2 - 3)}" ry="2.4" fill="#ffffff" opacity=".45"/>`;
      if (o.solido) s += `<path d="M${n(x0 + 4)} ${n(y - 2)} Q${n(x)} ${n(y - 2 - 14 * o.solido)} ${n(x0 + w - 4)} ${n(y - 2)}Z" fill="#f4f1ea" stroke="#bdb6a6" stroke-width=".6"/>`;
      for (let i = 0; i < (o.hielo || 0); i++) s += X.hielo(x0 + 12 + (i % 3) * (w - 24) / 2, ly - 2 + Math.floor(i / 3) * 9, 13, (i * 23) % 30 - 15);
      for (let i = 0; i < (o.burbujas || 0); i++) s += `<circle cx="${n(x0 + 8 + ((i * 37) % (w - 16)))}" cy="${n(y - 8 - ((i * 53) % Math.max(4, y - ly - 10)))}" r="${1.4 + (i % 3) * 0.7}" fill="none" stroke="#ffffff" stroke-width=".9" opacity=".85"/>`;
      s += `<path d="M${n(x0 - 3)} ${n(top)} Q${n(x0)} ${n(top)} ${n(x0)} ${n(top + 4)} V${n(y - 4)} Q${n(x0)} ${n(y)} ${n(x0 + 4)} ${n(y)} H${n(x0 + w - 4)} Q${n(x0 + w)} ${n(y)} ${n(x0 + w)} ${n(y - 4)} V${n(top)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.3" stroke-opacity=".8"/>`;
      if (o.marcas !== false) for (let k = 1; k <= 4; k++) { const yy = y - 3 - (h - 10) * k / 5; s += L(x0 + w - 13, yy, x0 + w - 3, yy, '#ffffff', 1, 'opacity=".8"'); }
      s += L(x0 + 4, top + 8, x0 + 4, y - 8, '#ffffff', 2.2, 'opacity=".6" stroke-linecap="round"');
      return g(s);
    },
    // Tubo de ensayo vertical en (x, y = fondo), alto h.
    tubo(x, y, h = 70, nivel = 0.4, k = 'agua', o = {}) {
      const r = o.r || 8, top = y - h, ly = y - (h - r) * nivel;
      let s = '';
      if (nivel > 0.01) s += `<path d="M${n(x - r + 1.5)} ${n(ly)} V${n(y - r)} A${r - 1.5} ${r - 1.5} 0 0 0 ${n(x + r - 1.5)} ${n(y - r)} V${n(ly)}Z" fill="url(#${id}-l-${k})" opacity=".9"/>`;
      s += `<path d="M${n(x - r)} ${n(top)} V${n(y - r)} A${r} ${r} 0 0 0 ${n(x + r)} ${n(y - r)} V${n(top)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.2"/>` +
        `<rect x="${n(x - r - 2)}" y="${n(top - 3)}" width="${n(2 * r + 4)}" height="4" rx="2" fill="#dfe9ef" stroke="#5d7684" stroke-width=".8"/>` + L(x - r + 2.5, top + 6, x - r + 2.5, y - r - 2, '#fff', 1.6, 'opacity=".6"');
      for (let i = 0; i < (o.burbujas || 0); i++) s += `<circle cx="${n(x - 3 + (i * 5) % 7)}" cy="${n(y - 8 - i * 7)}" r="1.5" fill="none" stroke="#fff" stroke-width=".8"/>`;
      return g(s);
    },
    // Gradilla con tubos: lista de [nivel, líquido].
    gradilla(x, y, tubos) {
      const w = tubos.length * 26 + 16;
      let s = sombra(x, y + 1, w);
      tubos.forEach(([nv, k], i) => { s += X.tubo(x - w / 2 + 21 + i * 26, y - 6, 62, nv, k); });
      s += `<rect x="${n(x - w / 2)}" y="${n(y - 34)}" width="${n(w)}" height="7" rx="2" fill="#c9965f" stroke="#7a5229" stroke-width=".8"/><rect x="${n(x - w / 2)}" y="${n(y - 7)}" width="${n(w)}" height="7" rx="2" fill="#b07d48" stroke="#7a5229" stroke-width=".8"/>`;
      return g(s);
    },
    // Probeta graduada en (x, y = base).
    probeta(x, y, h = 120, nivel = 0.5, k = 'agua', et = '') {
      const w = 22, top = y - h, ly = y - 8 - (h - 16) * nivel;
      let s = sombra(x, y + 1, 40) + `<path d="M${n(x - 20)} ${n(y)} H${n(x + 20)} L${n(x + 14)} ${n(y - 6)} H${n(x - 14)}Z" fill="#dfe9ef" stroke="#5d7684"/>`;
      if (nivel > 0.01) s += `<path d="M${n(x - w / 2 + 2)} ${n(ly + 2)} Q${n(x)} ${n(ly + 5)} ${n(x + w / 2 - 2)} ${n(ly + 2)} V${n(y - 7)} H${n(x - w / 2 + 2)}Z" fill="url(#${id}-l-${k})" opacity=".9"/>`;
      s += `<rect x="${n(x - w / 2)}" y="${n(top)}" width="${w}" height="${n(h - 6)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.2"/>`;
      for (let i = 1; i < 10; i++) { const yy = y - 8 - (h - 16) * i / 10; s += L(x - w / 2, yy, x - w / 2 + (i % 5 ? 5 : 9), yy, '#33424b', 0.8); }
      if (et) s += X.rot(x + 34, ly + 4, et);
      return g(s);
    },
    // Erlenmeyer en (x, y = base), tamaño s (≈ 1).
    matraz(x, y, s = 1, nivel = 0.4, k = 'agua', o = {}) {
      const w = 70 * s, h = 86 * s, cu = 12 * s, top = y - h, hb = h * 0.62, ly = y - 3 - hb * nivel;
      const ancho = yy => (yy > y - hb ? cu / 2 + (w / 2 - cu / 2) * (1 - (y - yy) / hb) : cu / 2);
      let q = sombra(x, y + 1, w);
      if (nivel > 0.01) q += `<path d="M${n(x - ancho(ly) + 2)} ${n(ly)} H${n(x + ancho(ly) - 2)} L${n(x + w / 2 - 3)} ${n(y - 3)} H${n(x - w / 2 + 3)}Z" fill="url(#${id}-l-${k})" opacity=".88"/>`;
      for (let i = 0; i < (o.burbujas || 0); i++) q += `<circle cx="${n(x - w / 4 + (i * 13) % (w / 2))}" cy="${n(y - 6 - (i * 9) % Math.max(4, y - ly - 8))}" r="1.6" fill="none" stroke="#fff" stroke-width=".9"/>`;
      q += `<path d="M${n(x - cu / 2)} ${n(top)} V${n(y - hb)} L${n(x - w / 2)} ${n(y - 3)} Q${n(x - w / 2)} ${n(y)} ${n(x - w / 2 + 4)} ${n(y)} H${n(x + w / 2 - 4)} Q${n(x + w / 2)} ${n(y)} ${n(x + w / 2)} ${n(y - 3)} L${n(x + cu / 2)} ${n(y - hb)} V${n(top)}" fill="url(#${id}-vidrio)" stroke="#5d7684" stroke-width="1.3"/>` +
        `<rect x="${n(x - cu / 2 - 2)}" y="${n(top - 3)}" width="${n(cu + 4)}" height="4" rx="2" fill="#dfe9ef" stroke="#5d7684" stroke-width=".8"/>`;
      if (o.tapon) q += `<rect x="${n(x - cu / 2 - 1)}" y="${n(top - 10)}" width="${n(cu + 2)}" height="12" rx="2" fill="#7b4f2a"/>`;
      if (o.globo) q += `<path d="M${n(x - cu / 2)} ${n(top + 2)} C${n(x - 26 * o.globo - 6)} ${n(top - 40 * o.globo)} ${n(x + 26 * o.globo + 6)} ${n(top - 40 * o.globo)} ${n(x + cu / 2)} ${n(top + 2)}Z" fill="#e8434f" stroke="#a51f2a" stroke-width=".8"/>`;
      return g(q);
    },
    // Mechero con llama 0 a 1.
    mechero(x, y, llama = 1) {
      let s = sombra(x, y + 1, 46) + `<path d="M${n(x - 20)} ${n(y)} H${n(x + 20)} L${n(x + 14)} ${n(y - 8)} H${n(x - 14)}Z" fill="url(#${id}-metal)" stroke="#4d565c" stroke-width=".8"/>` +
        `<rect x="${n(x - 5)}" y="${n(y - 44)}" width="10" height="37" fill="url(#${id}-metal)" stroke="#4d565c" stroke-width=".8"/>`;
      if (llama > 0.01) s += `<path d="M${n(x)} ${n(y - 44 - 34 * llama)} C${n(x + 9)} ${n(y - 58)} ${n(x + 7)} ${n(y - 46)} ${n(x)} ${n(y - 44)} C${n(x - 7)} ${n(y - 46)} ${n(x - 9)} ${n(y - 58)} ${n(x)} ${n(y - 44 - 34 * llama)}Z" fill="url(#${id}-llama)"/>` +
        `<circle cx="${n(x)}" cy="${n(y - 56)}" r="${n(22 * llama)}" fill="url(#${id}-luz)" opacity=".5"/>`;
      return g(s);
    },
    // Soporte universal con aro a la altura ya (lo que se apoya va encima).
    soporte(x, y, h = 140, ya = 80) {
      return g(sombra(x + 20, y + 1, 70) + `<rect x="${n(x - 16)}" y="${n(y - 6)}" width="72" height="6" rx="2" fill="#3e464c"/>` + `<rect x="${n(x - 3)}" y="${n(y - h)}" width="5" height="${n(h - 6)}" fill="url(#${id}-metal)"/>` +
        L(x, y - ya, x + 36, y - ya, '#59626a', 3) + `<ellipse cx="${n(x + 52)}" cy="${n(y - ya)}" rx="18" ry="4" fill="none" stroke="#59626a" stroke-width="3"/>`);
    },
    // Termómetro vertical: valor 0 a 1 y texto de la lectura.
    termometro(x, y, h = 110, val = 0.5, et = '') {
      const top = y - h, ly = y - 12 - (h - 22) * val;
      let s = `<rect x="${n(x - 6)}" y="${n(top)}" width="12" height="${n(h - 8)}" rx="6" fill="#f6f8f9" stroke="#7d8b93"/>` + `<circle cx="${n(x)}" cy="${n(y - 6)}" r="9" fill="#d7263d" stroke="#8b1222"/>` +
        `<rect x="${n(x - 2.2)}" y="${n(ly)}" width="4.4" height="${n(y - 8 - ly)}" fill="#d7263d"/>`;
      for (let i = 1; i < 10; i++) { const yy = y - 12 - (h - 22) * i / 10; s += L(x + 6, yy, x + (i % 5 ? 9 : 12), yy, '#56646c', 0.8); }
      if (et) s += X.rot(x + 30, ly + 4, et);
      return g(s);
    },
    // Balanza digital con su pantalla.
    balanza(x, y, lectura = '0.0 g') {
      return g(sombra(x, y + 1, 104) + `<path d="M${n(x - 50)} ${n(y)} H${n(x + 50)} L${n(x + 44)} ${n(y - 22)} H${n(x - 44)}Z" fill="#e9edef" stroke="#7a868d"/>` +
        `<rect x="${n(x - 42)}" y="${n(y - 30)}" width="84" height="8" rx="2" fill="url(#${id}-metal)" stroke="#6b757b"/>` +
        `<rect x="${n(x - 26)}" y="${n(y - 18)}" width="52" height="13" rx="2" fill="#1f2b22"/>` + T(x, y - 8, lectura, '#9cff8a', 10, 'middle', 600));
    },
    // Cubo de hielo.
    hielo(x, y, s = 14, rot = 0) {
      return `<g transform="rotate(${rot} ${n(x)} ${n(y)})"><rect x="${n(x - s / 2)}" y="${n(y - s / 2)}" width="${n(s)}" height="${n(s)}" rx="3" fill="#eaf7ff" fill-opacity=".85" stroke="#9cc7de"/>` +
        L(x - s / 2 + 3, y - s / 2 + 3, x - s / 2 + s * 0.6, y - s / 2 + 3, '#ffffff', 1.4) + `</g>`;
    },
    // Planta en maceta: alto h, salud 0 (seca) a 1 (verde), o: { hojas, flor }.
    planta(x, y, h = 60, salud = 1, o = {}) {
      const hj = o.hojas ?? 6, col = salud > 0.5 ? `${id}-hoja` : `${id}-seca`, inc = (1 - salud) * 18;
      let s = sombra(x, y + 1, 50) + `<path d="M${n(x - 20)} ${n(y - 34)} H${n(x + 20)} L${n(x + 15)} ${n(y)} H${n(x - 15)}Z" fill="url(#${id}-barro)"/>` +
        `<rect x="${n(x - 23)}" y="${n(y - 38)}" width="46" height="7" rx="2" fill="#c4643a"/><ellipse cx="${n(x)}" cy="${n(y - 37)}" rx="19" ry="3" fill="#4a3120"/>`;
      const top = y - 38 - h;
      s += `<path d="M${n(x)} ${n(y - 37)} Q${n(x + 4 + inc / 2)} ${n((y - 37 + top) / 2)} ${n(x + inc)} ${n(top)}" stroke="#3d7a2c" stroke-width="3" fill="none"/>`;
      for (let i = 0; i < hj; i++) {
        const t = (i + 1) / (hj + 1), yy = y - 37 - h * t, xx = x + inc * t * t, lado = i % 2 ? 1 : -1, cai = (1 - salud) * 30;
        s += `<path d="M${n(xx)} ${n(yy)} q${n(lado * 12)} ${n(-10 + cai / 3)} ${n(lado * 24)} ${n(-2 + cai)} q${n(-lado * 12)} ${n(6)} ${n(-lado * 24)} ${n(2 - cai)}Z" fill="url(#${col})" stroke="#2a5a1e" stroke-width=".6"/>`;
      }
      if (o.flor) s += `<g>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${n(x + inc + 7 * Math.cos(a * Math.PI / 180))}" cy="${n(top - 4 + 7 * Math.sin(a * Math.PI / 180))}" rx="6" ry="4" transform="rotate(${a} ${n(x + inc + 7 * Math.cos(a * Math.PI / 180))} ${n(top - 4 + 7 * Math.sin(a * Math.PI / 180))})" fill="#f5a3c7"/>`).join('')}<circle cx="${n(x + inc)}" cy="${n(top - 4)}" r="4" fill="#ffd23f"/></g>`;
      return g(s);
    },
    sol: (x, y, r = 22) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 2)}" fill="url(#${id}-sol)"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.7)}" fill="#ffe25a"/>`,
    // Lámpara de escritorio apuntando abajo; on 0 a 1.
    lampara(x, y, on = 1) {
      return g(`<rect x="${n(x - 18)}" y="${n(y - 5)}" width="36" height="5" rx="2" fill="#2f3539"/>` + L(x, y - 5, x - 10, y - 70, '#3b4247', 3) + L(x - 10, y - 70, x + 30, y - 96, '#3b4247', 3) +
        `<path d="M${n(x + 22)} ${n(y - 104)} L${n(x + 50)} ${n(y - 90)} L${n(x + 40)} ${n(y - 76)}Z" fill="#2f6f8f"/>` + (on > 0.01 ? `<path d="M${n(x + 45)} ${n(y - 83)} L${n(x + 95)} ${n(y)} L${n(x + 5)} ${n(y)}Z" fill="#fff3a8" opacity="${n(0.35 * on)}"/>` : ''));
    },
    // Resorte colgado de (x, y) con largo largo y una pesa abajo con su texto.
    resorte(x, y, largo = 60, pesa = '') {
      let d = `M${n(x)} ${n(y)} v6`, k = 10, paso = (largo - 12) / k;
      for (let i = 0; i < k; i++) d += ` l${i % 2 ? -9 : 9} ${n(paso / 2)} l${i % 2 ? 9 : -9} ${n(paso / 2)}`;
      d += ' v6';
      let s = `<rect x="${n(x - 40)}" y="${n(y - 8)}" width="80" height="8" fill="url(#${id}-metal)"/>` + `<path d="${d}" stroke="#6e7b83" stroke-width="2" fill="none"/>`;
      if (pesa) s += `<rect x="${n(x - 16)}" y="${n(y + largo)}" width="32" height="26" rx="3" fill="url(#${id}-metal)" stroke="#4d565c"/>` + T(x, y + largo + 17, pesa, '#1d2328', 10);
      return g(s);
    },
    // Imán de barra con N (rojo) y S (azul), ancho w, girado rot grados.
    iman(x, y, w = 90, rot = 0) {
      return `<g transform="rotate(${rot} ${n(x)} ${n(y)})">${sombra(x, y + 13, w)}<rect x="${n(x - w / 2)}" y="${n(y - 10)}" width="${n(w / 2)}" height="20" fill="#d63a3a"/><rect x="${n(x)}" y="${n(y - 10)}" width="${n(w / 2)}" height="20" fill="#3a5fd6"/>` +
        L(x - w / 2 + 2, y - 7, x + w / 2 - 2, y - 7, '#fff', 1.4, 'opacity=".45"') + T(x - w / 4, y + 4, 'N', '#fff', 12) + T(x + w / 4, y + 4, 'S', '#fff', 12) + `</g>`;
    },
    // Pila con + y −.
    pila(x, y, et = '1.5 V') {
      return g(sombra(x, y + 14, 60) + `<rect x="${n(x - 28)}" y="${n(y - 11)}" width="56" height="22" rx="4" fill="#2b2f33"/><rect x="${n(x + 6)}" y="${n(y - 11)}" width="22" height="22" rx="0" fill="#d9a400"/>` +
        `<rect x="${n(x + 28)}" y="${n(y - 4)}" width="5" height="8" fill="url(#${id}-metal)"/>` + L(x - 26, y - 8, x + 26, y - 8, '#fff', 1.2, 'opacity=".4"') + T(x - 10, y + 4, et, '#fff', 9) + T(x + 17, y + 4, '+', '#2b2f33', 12));
    },
    // Bombillo encendido de 0 a 1.
    bombillo(x, y, on = 1) {
      return g((on > 0.01 ? `<circle cx="${n(x)}" cy="${n(y)}" r="${n(36 * on)}" fill="url(#${id}-luz)"/>` : '') +
        `<path d="M${n(x - 9)} ${n(y + 12)} C${n(x - 22)} ${n(y)} ${n(x - 14)} ${n(y - 20)} ${n(x)} ${n(y - 20)} C${n(x + 14)} ${n(y - 20)} ${n(x + 22)} ${n(y)} ${n(x + 9)} ${n(y + 12)}Z" fill="${on > 0.3 ? '#fff6b8' : '#eef3f5'}" fill-opacity=".9" stroke="#8a969c"/>` +
        `<path d="M${n(x - 4)} ${n(y + 10)} L${n(x - 3)} ${n(y - 4)} L${n(x + 3)} ${n(y - 4)} L${n(x + 4)} ${n(y + 10)}" stroke="${on > 0.3 ? '#ff9b1a' : '#7d878c'}" stroke-width="1.2" fill="none"/>` +
        `<rect x="${n(x - 9)}" y="${n(y + 12)}" width="18" height="12" rx="2" fill="url(#${id}-metal)" stroke="#5b646a"/>`);
    },
    // Cable por una lista de puntos.
    cable: (pts, c = '#c0392b') => `<polyline points="${pts.map(q => q.map(n).join(',')).join(' ')}" stroke="#000" stroke-opacity=".3" stroke-width="4" fill="none" stroke-linejoin="round"/><polyline points="${pts.map(q => q.map(n).join(',')).join(' ')}" stroke="${c}" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`,
    // Microscopio de perfil, tamaño s.
    microscopio(x, y, s = 1) {
      const P = (a, b) => `${n(x + a * s)} ${n(y + b * s)}`;
      return g(sombra(x, y + 1, 80 * s) + `<path d="M${P(-36, 0)} H${n(x + 36 * s)} L${P(30, -10)} H${n(x - 30 * s)}Z" fill="#2f3539"/>` +
        `<path d="M${P(14, -10)} C${P(30, -40)} ${P(30, -90)} ${P(8, -110)}" stroke="#3b4247" stroke-width="${n(12 * s)}" fill="none" stroke-linecap="round"/>` +
        `<rect x="${n(x - 26 * s)}" y="${n(y - 52 * s)}" width="${n(44 * s)}" height="${n(5 * s)}" fill="#4a5258"/>` +
        `<path d="M${P(-6, -112)} L${P(2, -66)} L${P(-10, -64)} L${P(-18, -110)}Z" fill="url(#${id}-metal)" stroke="#4d565c"/>` +
        `<rect x="${n(x - 22 * s)}" y="${n(y - 126 * s)}" width="${n(14 * s)}" height="${n(18 * s)}" rx="2" transform="rotate(-12 ${P(-15, -117).replace(' ', ' ')})" fill="#2f3539"/>` +
        `<circle cx="${n(x - 4 * s)}" cy="${n(y - 30 * s)}" r="${n(6 * s)}" fill="#fff3a8" stroke="#8a969c"/>`);
    },
    // Célula vista al microscopio: tipo 'animal' o 'vegetal'.
    celula(x, y, r = 50, tipo = 'animal') {
      let s = '';
      if (tipo === 'vegetal') {
        s += `<rect x="${n(x - r)}" y="${n(y - r * 0.8)}" width="${n(2 * r)}" height="${n(1.6 * r)}" rx="8" fill="url(#${id}-cel-v)" stroke="#4f8a2e" stroke-width="4"/>` +
          `<rect x="${n(x - r * 0.55)}" y="${n(y - r * 0.45)}" width="${n(r * 0.9)}" height="${n(r * 0.8)}" rx="14" fill="#d7efe9" opacity=".8"/>`;
        for (let i = 0; i < 7; i++) s += `<ellipse cx="${n(x - r * 0.8 + ((i * 41) % (r * 1.6)))}" cy="${n(y - r * 0.6 + ((i * 29) % (r * 1.2)))}" rx="7" ry="4" fill="#3e9b35" stroke="#256b20" stroke-width=".6"/>`;
        s += `<circle cx="${n(x + r * 0.55)}" cy="${n(y + r * 0.3)}" r="${n(r * 0.22)}" fill="url(#${id}-nucleo)"/>`;
      } else {
        s += `<path d="M${n(x - r)} ${n(y)} C${n(x - r)} ${n(y - r * 0.9)} ${n(x + r * 0.7)} ${n(y - r)} ${n(x + r)} ${n(y - r * 0.2)} C${n(x + r * 1.1)} ${n(y + r * 0.7)} ${n(x - r * 0.3)} ${n(y + r)} ${n(x - r)} ${n(y)}Z" fill="url(#${id}-celula)" stroke="#b5527d" stroke-width="1.6"/>`;
        for (let i = 0; i < 6; i++) s += `<ellipse cx="${n(x - r * 0.6 + ((i * 37) % (r * 1.3)))}" cy="${n(y - r * 0.4 + ((i * 23) % (r * 0.9)))}" rx="6" ry="3" fill="#f08a4b" opacity=".8"/>`;
        s += `<circle cx="${n(x + r * 0.05)}" cy="${n(y + r * 0.05)}" r="${n(r * 0.26)}" fill="url(#${id}-nucleo)"/>`;
      }
      return g(s);
    },
    // Lupa: aro en (x, y) de radio r, mango hacia abajo a la derecha.
    lupa(x, y, r = 26) {
      return g(L(x + r * 0.7, y + r * 0.7, x + r * 1.6, y + r * 1.6, '#3b2a1c', 7, 'stroke-linecap="round"') + `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#dff3ff" fill-opacity=".35" stroke="#3b4247" stroke-width="4"/>` +
        `<path d="M${n(x - r * 0.6)} ${n(y - r * 0.2)} A${n(r * 0.7)} ${n(r * 0.7)} 0 0 1 ${n(x - r * 0.1)} ${n(y - r * 0.65)}" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>`);
    },
    // Cronómetro con su texto.
    cronometro(x, y, r = 22, et = '00:10') {
      return g(sombra(x, y + r + 2, r * 2) + `<rect x="${n(x - 4)}" y="${n(y - r - 8)}" width="8" height="7" fill="#5b646a"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="url(#${id}-metal)" stroke="#4d565c" stroke-width="1.5"/>` +
        `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r - 5)}" fill="#f7f9fa"/>` + T(x, y + 4, et, '#1d2328', 10));
    },
    // Regla de madera: largo en px y marcas cada `cada` px.
    regla(x, y, largo = 200, cada = 20) {
      let s = `<rect x="${n(x)}" y="${n(y)}" width="${n(largo)}" height="16" rx="2" fill="#f0d08a" stroke="#a37a2c"/>`;
      for (let k = 0; k * cada <= largo; k++) s += L(x + k * cada, y, x + k * cada, y + (k % 5 ? 5 : 9), '#5a4214', 0.8);
      return g(s);
    },
    gota: (x, y, s = 10, k = 'agua') => `<path d="M${n(x)} ${n(y - s)} C${n(x + s * 0.8)} ${n(y)} ${n(x + s * 0.7)} ${n(y + s * 0.8)} ${n(x)} ${n(y + s * 0.8)} C${n(x - s * 0.7)} ${n(y + s * 0.8)} ${n(x - s * 0.8)} ${n(y)} ${n(x)} ${n(y - s)}Z" fill="url(#${id}-l-${k})" stroke="#2c6f99" stroke-width=".6"/>`,
    // Árbol de copa redonda.
    arbol(x, y, s = 1, salud = 1) {
      const c = salud > 0.5 ? ['#5c9e3c', '#3a7424'] : ['#c9a441', '#8a6d1f'];
      return g(sombra(x, y + 1, 50 * s) + `<path d="M${n(x - 4 * s)} ${n(y)} L${n(x - 3 * s)} ${n(y - 34 * s)} L${n(x + 3 * s)} ${n(y - 34 * s)} L${n(x + 4 * s)} ${n(y)}Z" fill="#6b4423"/>` +
        [[0, -52, 22], [-14, -40, 16], [14, -42, 17], [0, -36, 15]].map(([a, b, r], i) => `<circle cx="${n(x + a * s)}" cy="${n(y + b * s)}" r="${n(r * s)}" fill="${c[i % 2]}"/>`).join('') +
        `<circle cx="${n(x - 6 * s)}" cy="${n(y - 58 * s)}" r="${n(6 * s)}" fill="#fff" opacity=".15"/>`);
    },
    // Pez de lado, mirando a la derecha.
    pez(x, y, s = 1, c = '#f39c32') {
      return g(`<path d="M${n(x - 22 * s)} ${n(y)} C${n(x - 10 * s)} ${n(y - 14 * s)} ${n(x + 14 * s)} ${n(y - 12 * s)} ${n(x + 22 * s)} ${n(y)} C${n(x + 14 * s)} ${n(y + 12 * s)} ${n(x - 10 * s)} ${n(y + 14 * s)} ${n(x - 22 * s)} ${n(y)}Z" fill="${c}"/>` +
        `<path d="M${n(x - 20 * s)} ${n(y)} L${n(x - 32 * s)} ${n(y - 10 * s)} L${n(x - 30 * s)} ${n(y + 10 * s)}Z" fill="${c}"/><circle cx="${n(x + 13 * s)}" cy="${n(y - 3 * s)}" r="${n(2.2 * s)}" fill="#1d2328"/>` +
        `<path d="M${n(x - 4 * s)} ${n(y - 9 * s)} Q${n(x + 2 * s)} ${n(y)} ${n(x - 4 * s)} ${n(y + 9 * s)}" stroke="#fff" stroke-opacity=".4" fill="none"/>`);
    },
    // ---------------------------------------------------------------------------------------------------- sociales e inglés
    // Documento antiguo con renglones de texto (lista de cadenas cortas) y sello.
    documento(x, y, w = 150, h = 120, lineas = [], o = {}) {
      let s = sombra(x + w / 2, y + h + 2, w) + `<path d="M${n(x)} ${n(y + 4)} Q${n(x + w / 2)} ${n(y - 3)} ${n(x + w)} ${n(y + 2)} L${n(x + w - 2)} ${n(y + h)} Q${n(x + w / 2)} ${n(y + h + 4)} ${n(x + 2)} ${n(y + h - 2)}Z" fill="url(#${id}-papel)" stroke="#9c7b45" stroke-width=".8"/>`;
      if (o.titulo) s += T(x + w / 2, y + 20, o.titulo, '#3b2a12', 12, 'middle', 600);
      lineas.forEach((t, i) => { s += T(x + 12, y + (o.titulo ? 38 : 22) + i * 15, t, '#3b2a12', 10, 'start', 500); });
      if (o.sello) s += `<circle cx="${n(x + w - 26)}" cy="${n(y + h - 24)}" r="14" fill="#a3242a"/><circle cx="${n(x + w - 26)}" cy="${n(y + h - 24)}" r="9" fill="none" stroke="#e7a2a2" stroke-width="1"/>` + T(x + w - 26, y + h - 20, o.sello, '#f3d3d3', 8);
      if (o.fecha) s += T(x + 12, y + h - 10, o.fecha, '#6b4f22', 9, 'start', 500);
      return g(s);
    },
    // Hoja de periódico con titular y columnas.
    periodico(x, y, w = 150, h = 110, titular = '', o = {}) {
      let s = sombra(x + w / 2, y + h + 2, w) + `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="#f2f0ea" stroke="#9a978e"/>` +
        T(x + w / 2, y + 14, o.nombre || 'EL DIARIO', '#1d2328', 11, 'middle', 600) + L(x + 6, y + 19, x + w - 6, y + 19, '#1d2328', 1.2) + T(x + 8, y + 34, titular, '#1d2328', 11, 'start', 600);
      const cols = 3, cw = (w - 16 - (cols - 1) * 6) / cols;
      for (let c = 0; c < cols; c++) for (let r = 0; r < Math.floor((h - 50) / 7); r++) s += L(x + 8 + c * (cw + 6), y + 46 + r * 7, x + 8 + c * (cw + 6) + cw * (r % 4 === 3 ? 0.6 : 1), y + 46 + r * 7, '#8d8a82', 1.6);
      if (o.foto) s += `<rect x="${n(x + 8)}" y="${n(y + 44)}" width="${n(cw)}" height="30" fill="#b8c3c9"/>`;
      return g(s);
    },
    // Urna de votación con un voto entrando (entra 0 a 1).
    urna(x, y, s = 1, entra = 0.5) {
      const w = 70 * s, h = 60 * s;
      return g(sombra(x, y + 1, w * 1.1) + `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" rx="3" fill="#e9f1f7" fill-opacity=".75" stroke="#6d8696" stroke-width="1.4"/>` +
        `<rect x="${n(x - w / 2 - 3)}" y="${n(y - h - 6)}" width="${n(w + 6)}" height="7" rx="2" fill="#3f5d73"/><rect x="${n(x - 14 * s)}" y="${n(y - h - 4)}" width="${n(28 * s)}" height="3" fill="#0e1b24"/>` +
        `<rect x="${n(x - 11 * s)}" y="${n(y - h - 4 - 26 * s * (1 - entra))}" width="${n(22 * s)}" height="${n(28 * s)}" fill="#fffdf6" stroke="#9a978e" transform="rotate(-4 ${n(x)} ${n(y - h)})"/>` +
        T(x, y - h / 2 + 4, 'VOTO', '#3f5d73', 11) + `<rect x="${n(x - w / 2 + 4)}" y="${n(y - h + 3)}" width="5" height="${n(h - 8)}" fill="#fff" opacity=".5"/>`);
    },
    // Edificio: 'capitolio', 'fabrica', 'casa', 'colegio', 'hospital'. Base en (x, y), ancho w.
    edificio(x, y, w = 110, tipo = 'casa', o = {}) {
      let s = sombra(x, y + 1, w * 1.05);
      if (tipo === 'capitolio') {
        const h = w * 0.55;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - 8)}" width="${n(w)}" height="8" fill="#cfc6b4"/><rect x="${n(x - w / 2 + 6)}" y="${n(y - h)}" width="${n(w - 12)}" height="${n(h - 8)}" fill="url(#${id}-ladrillo)"/>`;
        for (let k = 0; k < 8; k++) s += `<rect x="${n(x - w / 2 + 12 + k * (w - 30) / 7)}" y="${n(y - h + 8)}" width="6" height="${n(h - 18)}" fill="#f7f3ea" stroke="#b5ab96" stroke-width=".6"/>`;
        s += `<path d="M${n(x - w / 2)} ${n(y - h)} L${n(x)} ${n(y - h - w * 0.2)} L${n(x + w / 2)} ${n(y - h)}Z" fill="#e3dccd" stroke="#b5ab96"/>`;
        if (o.bandera !== false) s += L(x, y - h - w * 0.2, x, y - h - w * 0.2 - 26, '#555', 1.4) + `<rect x="${n(x)}" y="${n(y - h - w * 0.2 - 26)}" width="18" height="5" fill="#fcd116"/><rect x="${n(x)}" y="${n(y - h - w * 0.2 - 21)}" width="18" height="2.5" fill="#003893"/><rect x="${n(x)}" y="${n(y - h - w * 0.2 - 18.5)}" width="18" height="2.5" fill="#ce1126"/>`;
      } else if (tipo === 'fabrica') {
        const h = w * 0.4;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="#9a6b52"/>` + [0, 1, 2].map(k => `<path d="M${n(x - w / 2 + k * w / 3)} ${n(y - h)} l${n(w / 3)} ${n(-h * 0.4)} v${n(h * 0.4)}Z" fill="#7d533e"/>`).join('') +
          `<rect x="${n(x + w / 2 - 24)}" y="${n(y - h - 50)}" width="14" height="50" fill="#8a5c45"/>`;
        for (let k = 0; k < 4; k++) s += `<rect x="${n(x - w / 2 + 10 + k * (w - 20) / 4)}" y="${n(y - h / 2)}" width="12" height="10" fill="#e8d9a8"/>`;
        if (o.humo !== 0) for (let k = 0; k < 4; k++) s += `<circle cx="${n(x + w / 2 - 17 + k * 9)}" cy="${n(y - h - 58 - k * 12)}" r="${8 + k * 3}" fill="#7d7f82" opacity="${n((o.humo ?? 1) * (0.55 - k * 0.1))}"/>`;
      } else if (tipo === 'colegio' || tipo === 'hospital') {
        const h = w * 0.5;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="${tipo === 'hospital' ? '#eef3f6' : '#f0d9a8'}" stroke="#9aa3a8"/>`;
        for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++) s += `<rect x="${n(x - w / 2 + 8 + k * (w - 16) / 5)}" y="${n(y - h + 8 + r * h * 0.42)}" width="${n((w - 16) / 5 - 6)}" height="${n(h * 0.28)}" fill="#a9c7da"/>`;
        s += tipo === 'hospital' ? `<rect x="${n(x - 4)}" y="${n(y - h - 22)}" width="8" height="20" fill="#d7263d"/><rect x="${n(x - 10)}" y="${n(y - h - 16)}" width="20" height="8" fill="#d7263d"/>` : `<path d="M${n(x - w / 2 - 4)} ${n(y - h)} L${n(x)} ${n(y - h - 20)} L${n(x + w / 2 + 4)} ${n(y - h)}Z" fill="#b24a30"/>`;
      } else {
        const h = w * 0.5;
        s += `<rect x="${n(x - w / 2)}" y="${n(y - h)}" width="${n(w)}" height="${n(h)}" fill="#f2e6cf" stroke="#b3a27f"/><path d="M${n(x - w / 2 - 6)} ${n(y - h)} L${n(x)} ${n(y - h - w * 0.32)} L${n(x + w / 2 + 6)} ${n(y - h)}Z" fill="#b5492b"/>` +
          `<rect x="${n(x - 9)}" y="${n(y - h * 0.55)}" width="18" height="${n(h * 0.55)}" fill="#7a4b26"/><rect x="${n(x - w / 2 + 10)}" y="${n(y - h * 0.7)}" width="18" height="14" fill="#a9c7da"/><rect x="${n(x + w / 2 - 28)}" y="${n(y - h * 0.7)}" width="18" height="14" fill="#a9c7da"/>`;
      }
      return g(s);
    },
    // Persona de pie, tamaño s, color de la ropa, o: { cartel: 'texto' }.
    persona(x, y, s = 1, ropa = '#3f6fb5', o = {}) {
      const P = (a, b) => `${n(x + a * s)} ${n(y + b * s)}`;
      let q = sombra(x, y + 1, 26 * s) + `<path d="M${P(-5, 0)} L${P(-4, -26)} L${P(4, -26)} L${P(5, 0)}" stroke="#2b3440" stroke-width="${n(5 * s)}" fill="none"/>` +
        `<path d="M${P(-10, -24)} Q${P(-11, -50)} ${P(0, -52)} Q${P(11, -50)} ${P(10, -24)}Z" fill="${ropa}"/>` +
        `<circle cx="${n(x)}" cy="${n(y - 60 * s)}" r="${n(8 * s)}" fill="url(#${id}-piel)"/><path d="M${P(-8, -62)} Q${P(0, -73)} ${P(8, -62)}" fill="#2a1c12"/>`;
      if (o.cartel) q += L(x + 12 * s, y - 30 * s, x + 12 * s, y - 86 * s, '#6b4423', 2) + `<rect x="${n(x + 12 * s - 26)}" y="${n(y - 108 * s)}" width="52" height="24" rx="2" fill="#fffdf6" stroke="#9a978e"/>` + T(x + 12 * s, y - 92 * s, o.cartel, '#1d2328', 9);
      return g(q);
    },
    // Moneda y billete.
    moneda: (x, y, r = 14, et = '$') => g(`<circle cx="${n(x)}" cy="${n(y + 2)}" r="${n(r)}" fill="#8a6d1f"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#e2b93b" stroke="#9c7a22"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r - 4)}" fill="none" stroke="#b8901f"/>` + T(x, y + 4, et, '#6b4f12', 10)),
    billete: (x, y, w = 90, et = '$ 50 000') => g(sombra(x + w / 2, y + w * 0.45 + 2, w) + `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(w * 0.45)}" rx="3" fill="#bfe0c8" stroke="#4d8a5c"/><circle cx="${n(x + w * 0.25)}" cy="${n(y + w * 0.22)}" r="${n(w * 0.13)}" fill="#8cc29c"/>` + T(x + w * 0.66, y + w * 0.28, et, '#24543a', 10)),
    // Río sinuoso de izquierda a derecha a la altura y.
    rio: (y, ancho = 16) => `<path d="M0 ${n(y)} C90 ${n(y - 20)} 150 ${n(y + 24)} 230 ${n(y)} S320 ${n(y - 10)} 340 ${n(y + 4)}" stroke="#4f97c9" stroke-width="${ancho}" fill="none"/><path d="M0 ${n(y - 3)} C90 ${n(y - 23)} 150 ${n(y + 21)} 230 ${n(y - 3)}" stroke="#bfe3f7" stroke-width="1.4" fill="none" opacity=".7"/>`,
    // Aviso realista (para Inglés): tipo 'metal' (gris con tornillos), 'verde', 'peligro' (amarillo), 'papel' (nota pegada), 'rojo'.
    aviso(x, y, w = 170, h = 80, lineas = [], tipo = 'metal', o = {}) {
      const C = { metal: ['#e9eef0', '#56646c', '#1d2328'], verde: ['#1f7a4a', '#0f4d2d', '#ffffff'], peligro: ['#ffd23f', '#1d2328', '#1d2328'], papel: ['#fff7b8', '#c9b85a', '#2b2b2b'], rojo: ['#c62828', '#7f1515', '#ffffff'], azul: ['#1f5fae', '#0f3a6e', '#ffffff'] }[tipo] || ['#e9eef0', '#56646c', '#1d2328'];
      let s = '';
      if (o.poste) s += `<rect x="${n(x + w / 2 - 4)}" y="${n(y + h)}" width="8" height="${n(o.poste)}" fill="url(#${id}-metal)"/>`;
      s += sombra(x + w / 2, y + h + 3, w) + (tipo === 'papel' ? `<path d="M${n(x)} ${n(y)} H${n(x + w)} V${n(y + h - 8)} L${n(x + w - 10)} ${n(y + h)} H${n(x)}Z" fill="${C[0]}" stroke="${C[1]}"/><rect x="${n(x + w / 2 - 18)}" y="${n(y - 6)}" width="36" height="11" fill="#e9eef0" fill-opacity=".7"/>`
        : `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="6" fill="${C[0]}" stroke="${C[1]}" stroke-width="2"/><rect x="${n(x + 5)}" y="${n(y + 5)}" width="${n(w - 10)}" height="${n(h - 10)}" rx="4" fill="none" stroke="${C[2]}" stroke-opacity=".5"/>`);
      if (tipo === 'peligro') s += `<path d="M${n(x + 22)} ${n(y + 14)} L${n(x + 36)} ${n(y + 38)} H${n(x + 8)}Z" fill="#1d2328"/>` + T(x + 22, y + 35, '!', '#ffd23f', 14);
      if (tipo === 'metal' || tipo === 'verde' || tipo === 'azul' || tipo === 'rojo') [[8, 8], [w - 8, 8], [8, h - 8], [w - 8, h - 8]].forEach(([a, b]) => { s += `<circle cx="${n(x + a)}" cy="${n(y + b)}" r="2" fill="url(#${id}-metal)" stroke="#555" stroke-width=".4"/>`; });
      const x0 = tipo === 'peligro' ? x + 44 + (w - 44) / 2 : x + w / 2, dy = h / (lineas.length + 1);
      lineas.forEach((t, i) => { s += T(x0, y + dy * (i + 1) + 4, t, C[2], i === 0 ? 12 : 10, 'middle', i === 0 ? 600 : 500); });
      return g(s);
    },
  };
  return X;
})();
;
//#archivo js/explora-bio.js
// Ilustraciones naturalistas de seres vivos para las explicaciones de biología (pedido del 2026-12-03: «lo más reales posibles»).
//   BIO.<nombre>(opciones)            el dibujo, centrado en (0, 0), mirando a la derecha, en una caja de unos 44 × 34
//   BIO.en(x, y, s, nombre, opciones) el mismo dibujo puesto en (x, y) a escala s
// Son cadenas de SVG hechas por código: anatomía reconocible, colores naturales (los únicos colores escritos son los de este
// archivo), volumen con degradados, luz de arriba a la izquierda, ojo con brillo y sombra de contacto. Cada figura va en un
// <g class="xlab" data-bio> (el boceto a mano y el robot de la gama no la tocan; el motor VIVA la hace entrar entera) y trae sus propios degradados, con ids estables
// `bio-…` que dependen solo del color: si dos figuras repiten uno, es el mismo. Las variantes de color son un parámetro
// (`BIO.pez('rojo')`, `BIO.flor({ v: 'rosada', tallo: 19 })`), nunca una clase. Sin texto. Va después de explora-lab.js.
const BIO = (() => {
  const n = x => Math.round(x * 100) / 100;
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const hex = c => `#${c.map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('')}`;
  const mez = (a, b, t) => { const p = rgb(a), q = rgb(b); return hex(p.map((x, i) => x + (q[i] - x) * t)); };
  const claro = (c, t = 0.35) => mez(c, '#ffffff', t), oscuro = (c, t = 0.35) => mez(c, '#14110f', t);
  const op = o => (typeof o === 'string' ? { v: o } : o || {});
  // Gira los pares «x y» de un trazado escrito con órdenes absolutas (M, L, C, Q): así la luz no gira con la pieza.
  const giro = (d, g) => { const a = g * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${n(x * c - y * s)} ${n(+x * s + y * c)}`); };

  // ------------------------------------------------------------------------------------------------------ piezas
  const P = (d, fill, o = 1, extra = '') => `<path d="${d}" fill="${fill}"${o < 1 ? ` opacity="${o}"` : ''} ${extra}/>`;
  const L = (d, c, w = 0.6, o = 1, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ''} ${extra}/>`;
  // Óvalo como trazado (con giro g en grados): las figuras no usan <circle> ni <ellipse>, solo trazados en su propio sistema.
  const ov = (x, y, rx, ry = rx, g = 0) => { const a = g * Math.PI / 180, dx = rx * Math.cos(a), dy = rx * Math.sin(a), r = `A${n(rx)} ${n(ry)} ${g} 1 0 `; return `M${n(x - dx)} ${n(y - dy)}${r}${n(x + dx)} ${n(y + dy)}${r}${n(x - dx)} ${n(y - dy)}Z`; };
  const C = (x, y, r, fill, o = 1) => P(ov(x, y, r), fill, o);
  const EL = (x, y, rx, ry, fill, o = 1, g = 0) => P(ov(x, y, rx, ry, g), fill, o);
  const sombra = (x, y, rx) => P(ov(x, y, rx, Math.max(1.2, rx * 0.13)), '#05070a', 0.22);
  // Ojo: iris (si lo hay), pupila y el brillo arriba a la izquierda.
  const ojo = (x, y, r, iris, aro) => (aro ? C(x, y, r * 1.3, aro) : '')
    + (iris ? P(ov(x, y, r), iris, 1, `stroke="#1a1410" stroke-width="${n(r * 0.2)}"`) + C(x + r * 0.08, y, r * 0.55, '#14110f') : C(x, y, r, '#17130f'))
    + C(x - r * 0.32, y - r * 0.34, r * 0.32, '#ffffff');
  // Hoja puntiaguda de la base a la punta, con media anchura w.
  const hojaD = (x0, y0, x1, y1, w) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), px = -dy / l * w, py = dx / l * w, mx = x0 + dx * 0.45, my = y0 + dy * 0.45;
    return `M${n(x0)} ${n(y0)}Q${n(mx + px)} ${n(my + py)} ${n(x1)} ${n(y1)}Q${n(mx - px)} ${n(my - py)} ${n(x0)} ${n(y0)}Z`;
  };

  // Una figura: `dib(F)` devuelve el SVG; F reparte los degradados que se usen y los declara una sola vez.
  function fig(dib) {
    const defs = {};
    const F = {
      // Volumen: del tono claro (arriba a la izquierda) al oscuro.
      v(c) { const id = `bio-v-${c.slice(1)}`; defs[id] = `<radialGradient id="${id}" cx=".34" cy=".26" r=".82"><stop offset="0" stop-color="${claro(c, 0.42)}"/><stop offset=".48" stop-color="${c}"/><stop offset="1" stop-color="${oscuro(c, 0.4)}"/></radialGradient>`; return `url(#${id})`; },
      // De arriba abajo (lomo y vientre).
      d(a, b) { const id = `bio-d-${a.slice(1)}-${b.slice(1)}`; defs[id] = `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".45" stop-color="${mez(a, b, 0.3)}"/><stop offset="1" stop-color="${b}"/></linearGradient>`; return `url(#${id})`; },
      // Resplandor que se apaga hacia afuera.
      luz(c) { const id = `bio-l-${c.slice(1)}`; defs[id] = `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".85"/><stop offset=".55" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`; return `url(#${id})`; },
      // Forma con volumen y su borde fino (un tono más oscuro del mismo color).
      S: (d, c, w = 0.7, fill) => `<path d="${d}" fill="${fill || F.v(c)}" stroke="${oscuro(c, 0.58)}" stroke-width="${w}" stroke-linejoin="round"/>`,
      E: (x, y, rx, ry, c, g = 0, w = 0.7) => F.S(ov(x, y, rx, ry, g), c, w),
      // Tubo: un trazo grueso con su borde (cuellos, tallos, culebras).
      T: (d, w, c, extra = '') => L(d, oscuro(c, 0.58), w + 1.3, 1, extra) + L(d, c, w, 1, extra) + L(d, claro(c, 0.45), w * 0.3, 0.55, `transform="translate(${n(-w * 0.12)} ${n(-w * 0.2)})" ${extra}`),
    };
    const s = dib(F), ids = Object.keys(defs);
    return `<g class="xlab" data-bio="">${ids.length ? `<defs>${ids.map(k => defs[k]).join('')}</defs>` : ''}${s}</g>`;
  }
  // Pata corta de un cuadrúpedo, de y0 a y1, con su casco o su pie.
  const pata = (F, x, y0, y1, w, c, pie) => F.S(`M${n(x - w * 1.15)} ${y0}Q${n(x - w * 0.6)} ${n((y0 + y1) / 2)} ${n(x - w * 0.8)} ${n(y1 - 1)}Q${n(x)} ${n(y1 + 0.6)} ${n(x + w * 0.9)} ${n(y1 - 1)}Q${n(x + w * 0.6)} ${n((y0 + y1) / 2)} ${n(x + w * 1.15)} ${y0}Z`, c, 0.6)
    + (pie ? P(`M${n(x - w * 0.75)} ${n(y1 - 2.2)}L${n(x - w * 0.8)} ${n(y1 - 1)}Q${n(x)} ${n(y1 + 0.6)} ${n(x + w * 0.9)} ${n(y1 - 1)}L${n(x + w * 0.85)} ${n(y1 - 2.2)}Z`, pie) : '');

  const PEZ = { azul: '#3f8fd2', gris: '#7f8d99', rojo: '#d9512f', dorado: '#d6a23a', verde: '#5f9e56', plata: '#9fb4c4' };
  const RAPAZ = { gris: '#7c838c', dorado: '#b98a4c', pardo: '#7d5a3c' };
  const FLOR = { roja: '#d42f3c', rosada: '#f191b4', blanca: '#f7f4ec', amarilla: '#f2c12e', morada: '#9463c4' };
  const TOMATE = { rojo: '#d8362b', amarillo: '#f0b72c', verde: '#8fb043' };
  const SALTA = { verde: '#62ab3c', pardo: '#b08a50', grillo: '#7d5c38' };
  const CONCHA = { dorado: '#dba93f', rojizo: '#c9603c', morado: '#916a96', verde: '#93a24c', pardo: '#a57a4e' };
  const LIEBRE = { blanca: '#f2f0ea', parda: '#a8845a' };
  const HOJA = { verde: '#4f9e3c', seca: '#b98d3c' };

  const X = {
    // ---------------------------------------------------------------------------------------------------- plantas y hongos
    pasto: () => fig(F => {
      const V = ['#3f8a34', '#62b041', '#4a9a38', '#77bf4c', '#3f8a34', '#62b041', '#4a9a38'];
      const br = [[-13, -19.5, -8, 2], [-8.5, -11.5, -15, 2.3], [-4, -5, -11, 1.9], [0, 1.2, -18, 2.5], [4.5, 9, -13, 2.1], [9, 15, -10, 2.3], [13, 20.5, -4.5, 1.9]];
      return sombra(0.5, 12.6, 19) + br.map(([x0, x1, y1, w], i) => F.S(`M${n(x0 - w)} 12Q${n(x0 - w * 0.9)} ${n((y1 + 12) * 0.3)} ${x1} ${y1}Q${n(x0 + w * 1.3)} ${n((y1 + 12) * 0.42)} ${n(x0 + w)} 12Z`, V[i], 0.5)).join('')
        + L('M-12.5 11C-13 6 -15 -1 -18 -6M0.3 11C0.8 2 1 -8 1.1 -15M9.6 11C10.5 5 12.5 -3 14.2 -8', '#b9e08a', 0.4, 0.6)
        + P('M-18 12.2Q0 9.8 19.5 12.2Q0 14 -18 12.2Z', '#6b4a2b', 0.9);
    }),
    mata: () => fig(F => {
      const hj = (x0, y0, x1, y1, w, c) => F.S(hojaD(x0, y0, x1, y1, w), c, 0.6) + L(`M${x0} ${y0}L${n(x0 + (x1 - x0) * 0.86)} ${n(y0 + (y1 - y0) * 0.86)}`, claro(c, 0.55), 0.45, 0.8);
      return F.T('M0 14Q-1.2 2 0 -12', 1.5, '#4c8a34') + hj(0, 8, 12.5, 2.5, 3.3, '#4a9638') + hj(0, 5, -16, -6.5, 4.8, '#55a53e') + hj(0, 0, 16, -11.5, 4.8, '#4a9638')
        + hj(0, -8, -8.5, -20.5, 3.8, '#62b446') + hj(0, -11.5, 6.5, -20, 3, '#6dbd4c');
    }),
    alga: () => fig(F => {
      const fr = (d, m, c) => F.S(d, c, 0.55) + L(m, claro(c, 0.5), 0.45, 0.7);
      return fr('M-10.5 13C-16.5 6 -13.5 0 -11.5 -4C-9.5 -8 -11.5 -12 -9 -17C-5.5 -12 -5 -8 -6.5 -4C-8 0 -11 6 -6 13Z', 'M-8.4 12C-12.6 5 -10.4 0 -9 -4C-7.6 -8 -9 -12 -9 -15', '#5f8f3c')
        + fr('M6 13C2 7 6 3 7.5 -1C9 -5 7 -9 8.5 -13.5C12.4 -9 12.8 -5 11.6 -1C10.4 3 7.4 7 10.8 13Z', 'M8.4 12C5.4 7 8.6 3 9.6 -1C10.6 -5 9 -9 8.8 -12', '#7c9a34')
        + fr('M-2.6 13C3 6 -2 0 -1.6 -5C-1.2 -10 -1.2 -14 1 -19C4.2 -14 3.4 -10 2.8 -5C2.2 0 7.4 6 2.6 13Z', 'M0 12C4.6 6 0.4 0 0.6 -5C0.8 -10 0.6 -14 1 -17', '#4f8a48')
        + C(-13.5, -9, 1.1, '#cfe9f6', 0.7) + C(5, -15, 0.8, '#cfe9f6', 0.7) + P('M-12 13.2Q0 11.4 12 13.2Q0 14.6 -12 13.2Z', '#7a6a4a', 0.85);
    }),
    arbol: () => fig(F => sombra(0, 16.3, 12)
      + F.S('M-5.5 16.2C-3.2 11 -2.6 6 -2.6 -1L2.6 -1C2.6 6 3.2 11 5.5 16.2Q0 14.6 -5.5 16.2Z', '#7b5330', 0.6) + L('M-0.8 14L-0.6 3M1.2 12L1 4', '#4d321c', 0.35, 0.6)
      + F.S('M-11 3C-19.5 4 -22.5 -4 -17.5 -8.5C-20.5 -15.5 -13 -21.5 -7 -19.5C-4 -25.5 6 -25.5 9 -19.5C16 -21.5 21.5 -14.5 18 -8.5C22.5 -3 18 4.2 11 3C7 6 -6 6 -11 3Z', '#4b9839', 0.6)
      + C(9.5, -3.5, 5.6, '#2c6a28', 0.4) + C(0.5, 0.2, 4.4, '#2c6a28', 0.38) + C(13.5, -11, 3.4, '#2c6a28', 0.32) + C(-9, -2.5, 3.6, '#2c6a28', 0.25)
      + C(-7.5, -13, 5.2, '#86c95e', 0.5) + C(3, -17.5, 4.2, '#86c95e', 0.45) + C(-13.5, -6.5, 3.2, '#86c95e', 0.4) + C(8.5, -11.5, 3, '#86c95e', 0.3)),
    hoja: o => fig(F => {
      const c = HOJA[op(o).v] || HOJA.verde, nv = claro(c, 0.55);
      return L('M-24.5 0.6L-20 0', oscuro(c, 0.3), 1.5) + F.S('M-21 0C-14 -11.5 6 -14 23.5 -1C8 13.5 -13 11.5 -21 0Z', c)
        + P('M-20 -0.4C-13 -10.5 6 -12.8 22 -1.4C8 -3.6 -8 -2.6 -20 -0.4Z', claro(c, 0.35), 0.4)
        + L('M-21 0Q0 -2.6 23 -1', nv, 0.75) + L('M-13 -0.7L-8 -6.6M-5 -1.4L1 -8.8M3 -1.8L9 -8.2M11 -1.7L15.5 -5.6M-12 -0.3L-7 5.6M-4 -1L2 7.2M4 -1.4L10 6.6M12 -1.3L16 3.6', nv, 0.4, 0.85);
    }),
    // Flor de cinco pétalos; `tallo` es su largo (0: sin tallo). El centro de la flor queda en (0, 0).
    flor: o => fig(F => {
      const q = op(o), c = FLOR[q.v] || FLOR.roja, t = q.tallo || 0, pet = 'M0 -0.8C-5.6 -3.4 -6.2 -10 0 -12.6C6.2 -10 5.6 -3.4 0 -0.8Z';
      return (t ? F.T(`M0 6Q-1.6 ${n(6 + t / 2)} 0 ${n(8 + t)}`, 1.5, '#4c8a34') + F.S(hojaD(0, 8 + t * 0.62, 9.5, 8 + t * 0.3, 2.8), '#55a53e', 0.5) + F.S(hojaD(-0.4, 8 + t * 0.8, -8, 8 + t * 0.55, 2.4), '#4a9638', 0.5) : '')
        + [144, 216, 72, 288, 0].map(g => F.S(giro(pet, g), c, 0.55) + L(giro('M0 -3.4L0 -9.4M-1.6 -4.4L-2.6 -8.4M1.6 -4.4L2.6 -8.4', g), oscuro(c, 0.3), 0.3, 0.45)).join('')
        + F.S(ov(0, 0, 3.5), '#f0b429', 0.5) + [0, 60, 120, 180, 240, 300].map(g => C(1.9 * Math.cos(g * Math.PI / 180), 1.9 * Math.sin(g * Math.PI / 180), 0.55, '#a2620c')).join('') + C(-0.9, -1, 0.7, '#fff3c0', 0.8);
    }),
    tomate: o => fig(F => {
      const c = TOMATE[op(o).v] || TOMATE.rojo;
      return sombra(0, 11.4, 10) + F.S('M0 -10.5C7 -11.6 12.6 -6.5 12.6 0C12.6 7 7 11.2 0 11.2C-7 11.2 -12.6 7 -12.6 0C-12.6 -6.5 -7 -11.6 0 -10.5Z', c)
        + L('M-3.2 -9.6Q-8.4 0 -4.2 10.2M3.6 -9.6Q8.6 0 4.6 10.2', oscuro(c, 0.3), 0.45, 0.35) + EL(-5.4, -4.6, 2.8, 1.5, '#ffffff', 0.6, -36) + C(-7.6, -1, 0.7, '#ffffff', 0.5)
        + F.S('M0 -9.9L-2 -12.6L-1 -9.6L-6.6 -10.6L-2.2 -8L-5.2 -5.4L-0.5 -7.6L1.5 -4.4L1.8 -7.8L6.6 -7L2.8 -9.3L6 -12.2L1.2 -10Z', '#43903a', 0.45) + L('M0.2 -9.4Q0.6 -12.6 2.8 -13.8', '#2f6e2a', 1.3);
    }),
    hongo: () => fig(F => sombra(0, 13.3, 10)
      + F.S('M-3.6 13C-3 8 -2.8 4 -3 0L3 0C2.8 4 3 8 3.9 13Q0 14.3 -3.6 13Z', '#efe5cf', 0.6) + L('M-3 5.4Q0 7 3.1 5.4', '#b9a98a', 0.9)
      + F.S('M-13.5 0.6Q0 4.4 13.5 0.6Q0 -1.4 -13.5 0.6Z', '#c7ab84', 0.5) + L('M-9 1.2L-7.5 2.6M-5 1.4L-4.2 3.2M5 1.4L4.2 3.2M9 1.2L7.5 2.6M0 1.4L0 3.4', '#8a7150', 0.3, 0.8)
      + F.S('M-15.6 1C-15.2 -11 -7 -17.6 0 -17.6C7 -17.6 15.2 -11 15.6 1C10 2.6 -10 2.6 -15.6 1Z', '#b9632d')
      + EL(-6, -8.5, 2.3, 1.6, '#f7edd8', 0.92, -20) + EL(3, -12.6, 1.9, 1.3, '#f7edd8', 0.92) + EL(7.5, -5.4, 2.1, 1.4, '#f7edd8', 0.92, 18) + EL(-10.5, -2.6, 1.5, 1, '#f7edd8', 0.9, -30) + EL(-0.5, -4, 1.4, 0.95, '#f7edd8', 0.9)),

    // ---------------------------------------------------------------------------------------------------- insectos y otros pequeños
    saltamontes: o => fig(F => {
      const c = SALTA[op(o).v] || SALTA.verde, b = oscuro(c, 0.36);
      return sombra(-1, 11.2, 14) + L('M12.6 -5Q17 -13 21.5 -12M11.6 -5.6Q13 -14 17.8 -15.8', b, 0.5) + L('M5 3L6.6 7.2L5.4 10.8M8.6 2.6L11 6.6L10.4 10.8', b, 0.85)
        + F.S('M-17.5 1.6C-12 -2.6 -2 -4 6 -3.6L7 3.6C0 5.6 -10 5.2 -17.5 1.6Z', c, 0.55) + L('M-11.6 -1L-12 3.4M-7.4 -2.2L-7.8 4.4M-3.2 -3L-3.6 4.8', b, 0.35, 0.6)
        + F.S('M5 -4.3C-3 -6.8 -13 -4.4 -20 -0.4C-12 -1 -3 -1.4 5 -1.2Z', mez(c, '#e3d59a', 0.4), 0.5)
        + F.S('M4 -5.2C7 -6.3 10 -5.8 10.6 -3.2L10.2 3.3C8 4.3 5.5 4.1 4 3.3Z', oscuro(c, 0.1), 0.55)
        + F.S('M10 -5.6C13 -7.2 15.7 -5.2 15.7 -2C15.7 1.6 13.6 3.9 11.6 3.9C10 3.9 9.6 0 10 -5.6Z', c, 0.55) + ojo(13.2, -3.5, 1.35)
        + F.S('M1.4 2.8C-2 -3 -7 -9.2 -10.8 -10.9C-10.4 -7 -6 0 -1.6 4.8Z', claro(c, 0.12), 0.55) + L('M-1 2L-7.6 -7', b, 0.3, 0.5) + L('M-10.6 -10.4L-14.8 8.4L-12 10.6', b, 0.95);
    }),
    grillo: () => X.saltamontes('grillo'),
    hormiga: () => fig(F => {
      const c = '#7d3f24', b = oscuro(c, 0.22);
      return sombra(0, 9.4, 11) + L('M-1.5 1L-4.5 5L-8 9M1 1.5L1.6 5.4L1 9M3 0.6L7 3.2L11 8.4', oscuro(c, 0.4), 0.55, 0.9) + L('M-2 1L-6.4 -3.6L-10.6 5.6M0 1.5L-1 5L-3.2 9.2M2 1L5.6 4.6L8.2 9.2', b, 0.7)
        + F.E(-8.6, -0.6, 5.3, 3.9, c, -8, 0.5) + L('M-10.6 -4Q-11.4 -0.6 -10.4 3M-7 -4.4Q-7.6 -0.6 -6.8 3', b, 0.3, 0.5) + F.E(-3.1, 0.7, 1.3, 1.3, c, 0, 0.4) + F.E(1.1, 0, 3.5, 2.4, c, -6, 0.5)
        + F.E(7.6, -1.6, 3.3, 3, c, 0, 0.5) + ojo(8.7, -2.3, 0.75) + L('M9 -4.2L12 -8.2L15.6 -6.6M8 -4.4L9.6 -9.2L13.2 -9.8', b, 0.5) + L('M10.4 -0.4L12.8 0.9', b, 0.7);
    }),
    garrapata: () => fig(F => {
      const c = '#8d4a2c', b = oscuro(c, 0.5), lado = 'M-4 -3L-9 -7.2L-11.6 -5M-5 -1L-11 -2L-13.2 0.6M-5 1.6L-11 3.6L-12.6 6.6M-4 4L-8.6 8.6L-9 11.6';
      return L(lado, b, 0.85) + L(lado.replace(/([ML])(-?[\d.]+)/g, (_, k, x) => `${k}${-x}`), b, 0.85)
        + F.S('M0 -5.6C4.6 -5.6 7.2 -1.6 7.2 2.6C7.2 6.6 4 9.2 0 9.2C-4 9.2 -7.2 6.6 -7.2 2.6C-7.2 -1.6 -4.6 -5.6 0 -5.6Z', c)
        + F.S('M0 -5.3C2.8 -5.3 4.3 -3 4.1 -0.8C3 0.9 -3 0.9 -4.1 -0.8C-4.3 -3 -2.8 -5.3 0 -5.3Z', oscuro(c, 0.3), 0.4) + L('M-5 6.4Q0 9 5 6.4M-2.4 8.2L-2.2 6.4M0 8.9L0 6.8M2.4 8.2L2.2 6.4', b, 0.3, 0.6)
        + F.S('M-1.7 -5L-1.1 -8.7L1.1 -8.7L1.7 -5Z', oscuro(c, 0.42), 0.4) + EL(-2.4, 2.4, 1.6, 2.2, '#ffffff', 0.18, -20);
    }),
    abeja: () => fig(F => {
      const am = '#eab42c', ng = '#4a3c30', ala = (d) => `<path d="${d}" fill="#e6f4fc" fill-opacity=".72" stroke="#6f93a8" stroke-width=".4"/>`;
      return ala('M2 -4.4C3 -11.4 8.4 -14 10 -10.8C10.6 -7 6 -5 2 -4.4Z') + ala('M1 -4C-3 -11.4 -10.4 -13.4 -11.6 -9.8C-11.6 -6 -4 -4 1 -4Z') + L('M0.4 -4.6Q-4 -8.6 -9.6 -9.4M2.4 -5Q5 -9 8.6 -10.4', '#6f93a8', 0.25, 0.7)
        + L('M-1 4L-2 8.2M2 4.6L2.6 8.6M5 4L7.2 7.6', ng, 0.65)
        + F.S('M-12.4 1.6C-11.8 -3 -6 -5.1 -1 -4.6L-0.4 5.1C-5 6.6 -10.6 5.6 -12.4 1.6Z', am, 0.55)
        + P('M-9 -3.5C-10 -1 -9.8 3 -8.8 5.2L-6.7 5.6C-7.5 3 -7.6 -1.5 -6.9 -4.3Z', ng, 0.92) + P('M-4.7 -4.6C-5.3 -1.5 -5.1 3 -4.5 5.6L-2.4 5.4C-3 2.5 -3 -2 -2.6 -4.7Z', ng, 0.92) + L('M-12.4 1.6L-14.2 2.2', ng, 0.5)
        + F.E(2.6, 0, 3.9, 4.3, '#b5832a', 0, 0.55) + L('M0.6 -3.4l-.5 -.9M2.6 -4.2l0 -1M4.6 -3.6l.5 -.9', '#8a611c', 0.3) + F.E(8.1, 0.4, 3, 3.3, '#3d322a', 0, 0.5) + ojo(9.1, -0.4, 1.15, null, '#6b5a4c')
        + L('M9.6 -2.5L12.6 -6.2L14.6 -5.6M8.6 -2.8L10 -7.2', ng, 0.5);
    }),
    bacteria: () => fig(F => {
      const c = '#57b199', b = oscuro(c, 0.3);
      return L('M8.6 0q3 -4.4 6 0t6 0', b, 0.65) + L('M-6 -4.7l-.8 -1.9M-2 -4.7l0 -2.1M2 -4.7l.6 -2M-5 4.7l-.8 1.9M0 4.7l0 2.1M4 4.7l.8 1.8', b, 0.35, 0.8)
        + `<path d="M-6 -4.7h10a4.7 4.7 0 0 1 0 9.4h-10a4.7 4.7 0 0 1 0 -9.4Z" fill="${claro(c, 0.5)}" fill-opacity=".5" stroke="${b}" stroke-width=".5"/>`
        + F.S('M-5.6 -3.2h9.2a3.2 3.2 0 0 1 0 6.4h-9.2a3.2 3.2 0 0 1 0 -6.4Z', c, 0.4) + L('M-4.4 0.6q2 -2.6 4 0t4 -0.6', oscuro(c, 0.5), 0.7, 0.75) + C(-5.4, -1, 0.5, '#ffffff', 0.6) + C(5, 1.2, 0.45, oscuro(c, 0.4), 0.7);
    }),
    lombriz: () => fig(F => {
      const d = 'M-19 7Q-13 -8 -5 2T9 0Q14 -4 19 -8', c = '#e6b3a3';
      return F.T(d, 3.6, c) + L(d, oscuro(c, 0.4), 3.6, 0.3, 'stroke-dasharray=".5 2.6" stroke-linecap="butt"') + C(19, -8, 0.6, oscuro(c, 0.5));
    }),
    caracol: o => fig(F => {
      const c = CONCHA[op(o).v] || CONCHA.dorado, cu = '#cdbb9c', pts = [];
      for (let i = 0; i <= 30; i++) { const a = -0.6 + i / 30 * Math.PI * 4.2, r = 0.7 + i / 30 * 8.2; pts.push(`${n(r * Math.cos(a))} ${n(r * Math.sin(a))}`); }
      return `<g transform="translate(-5 -1.5)">${sombra(4, 10.8, 16)}`
        + F.S('M-12.5 9.6C-8 7 4 6.6 12 7C14 3 16.6 0.6 19.6 1C22.2 2 22.2 6 20 8.6C17 10.7 0 11 -12.5 9.6Z', cu, 0.6) + L('M-9 9.4Q4 10.4 18 8.6', oscuro(cu, 0.3), 0.3, 0.6)
        + L('M19.4 1.6L21.8 -5M17.2 2L17.6 -3.4', oscuro(cu, 0.45), 1.4) + L('M19.4 1.6L21.8 -5M17.2 2L17.6 -3.4', cu, 0.8) + C(21.8, -5.2, 0.95, '#2a2018') + C(17.6, -3.6, 0.85, '#2a2018')
        + F.S(ov(0, 0, 10), c) + L(`M${pts.join('L')}`, oscuro(c, 0.48), 0.85, 0.9)
        + L('M-9.4 -2.4Q-7 -6.4 -3 -9.2M9.6 2Q9 6 5.6 8.4M-8.4 4.6Q-5 8 -0.6 9.6', oscuro(c, 0.3), 0.4, 0.5) + EL(-3.8, -5.4, 2.8, 1.4, '#ffffff', 0.45, -36) + '</g>';
    }),

    // ---------------------------------------------------------------------------------------------------- peces, anfibios y reptiles
    // `patas`: aletas carnosas que ya son patas cortas (un pez de transición).
    pez: o => fig(F => {
      const q = op(o), c = PEZ[q.v] || PEZ.azul, dk = oscuro(c, 0.22), b = oscuro(c, 0.58);
      const pat = x => F.S(`M${x} 5.4L${x + 1.4} 10.4L${x + 5.6} 11L${x + 5.2} 9.2L${x + 3.6} 8.8L${x + 3.6} 5.2Z`, dk, 0.5);
      return F.S('M-9.5 -1.6L-20.5 -9.6Q-16.4 0 -20.5 9.6L-9.5 1.8Z', dk, 0.6) + L('M-18.6 -6.4L-12 -1M-18.2 0L-12 0.2M-18.6 6.4L-12 1.4', b, 0.3, 0.5)
        + F.S('M-4 -6L2 -12.6Q7 -9.4 8.6 -5.6Z', dk, 0.6) + L('M-0.6 -8.6L1.4 -6.2M2.6 -10.6L4.4 -6', b, 0.3, 0.5)
        + (q.patas ? pat(-9) + pat(3.4) : F.S('M-6 5.6L-9 10.6L-1 7Z', dk, 0.55) + F.S('M3.6 6.4L2 11.4L8.6 6Z', dk, 0.55))
        + `<path d="M19 0.6C14 -6.6 2 -9.6 -10 -2.2L-10 2.6C2 9.2 14 6.6 19 0.6Z" fill="${F.d(oscuro(c, 0.18), claro(c, 0.72))}" stroke="${b}" stroke-width=".7" stroke-linejoin="round"/>`
        + P('M16 -1.6C11 -6 3 -8 -6 -3.6C3 -6.4 10 -5.6 16 -1.6Z', '#ffffff', 0.28) + L('M7 -0.4Q-2 -1.8 -9.6 0.2', claro(c, 0.5), 0.35, 0.7)
        + L('M-4 -3.6q1.4 1.6 0 3.2M-0.6 -4.4q1.4 2 0 4M2.8 -4.6q1.4 2 0 4M-7 -2.4q1.2 1.2 0 2.6', b, 0.25, 0.4)
        + L('M9.8 -4.6Q7.2 0 9.8 4.6', b, 0.5) + F.S('M7 1L1.4 5.6Q4.4 6.2 8 3.2Z', dk, 0.5) + ojo(13.6, -1.6, 1.75, '#f1e3a8') + L('M18.8 0.8L16.6 1.6', b, 0.45);
    }),
    rana: () => fig(F => {
      const c = '#5aa646', b = oscuro(c, 0.55);
      return sombra(0, 12.9, 15)
        + F.S('M-15 7C-15 0 -6 -5 3 -7.6C6 -11.2 13 -11.7 16.6 -7C19.2 -4 18.6 0 14.6 2.6C12 7 7 10 1 10.6L-10 10.6C-13.6 10.6 -15 9.6 -15 7Z', c)
        + P('M15.6 1.2C12.6 6.6 7 9.9 1 10.3L-7 10.3C1 8.6 9 5 13.2 -0.4Z', '#eef0c2', 0.9) + C(-4, -1.2, 1.6, b, 0.35) + C(1.6, -3.4, 1.15, b, 0.35) + C(-9.4, 1.6, 1.3, b, 0.35) + C(-1, 3, 1, b, 0.3)
        + L('M18.2 -2.6Q14 -0.4 9.4 -2.2', b, 0.5) + C(6.4, -3.8, 1.5, oscuro(c, 0.3), 0.75) + C(18, -5.6, 0.4, b)
        + F.E(10.4, -9.6, 3.5, 3.2, c, 0, 0.6) + ojo(10.9, -9.7, 2.15, '#dba520')
        + F.E(-7, 5.4, 7.2, 4, c, -18, 0.6) + F.S('M-13.6 9.6C-9 8.6 -3 10 2.6 11.3L5.4 12.9L-12 12.9C-14.2 12.6 -14.6 10.6 -13.6 9.6Z', oscuro(c, 0.1), 0.55) + L('M-1 12.6L2 11.6M-4.6 12.6L-1.6 11', b, 0.3, 0.6)
        + F.S('M9 4C10.6 6 10.9 9 10.6 11.2L14.6 12.9L7.4 12.9C8 10 7.5 7 6.5 5Z', c, 0.55);
    }),
    anfibio: () => fig(F => {
      const c = '#7f9a45', b = oscuro(c, 0.55), pt = (d, k) => L(d, b, 2.6) + L(d, k, 1.5);
      return sombra(0, 8.9, 18) + pt('M-5 2L-3 6.4L0.6 7.6M11.6 2L13.6 6.4L17 7.4', oscuro(c, 0.2))
        + F.S('M-8 -2.8C-14 -3.2 -19 -1 -22.5 4C-17 3.8 -12 4.2 -8 3.6Z', oscuro(c, 0.08), 0.6)
        + F.S('M-9 -3C-3 -5.2 6 -5.2 12 -3.6C16 -5.2 21.4 -3.6 21.9 -0.4C21.9 2.6 17 4.2 12.6 3.6C6 4.7 -3 4.7 -9 3.6Z', c)
        + P('M20.6 1.6C17 3.6 13 3.4 12 3.3C6 4.4 -3 4.4 -8.6 3.4C0 2.6 12 2.4 20.6 1.6Z', '#e9e6b4', 0.75) + C(-4, -1.6, 1.1, b, 0.35) + C(1, -2.6, 0.9, b, 0.35) + C(6, -1.8, 1.1, b, 0.35) + C(-12, 0.4, 0.9, b, 0.35) + C(10.4, -2.8, 0.7, b, 0.35)
        + pt('M-7.4 2.6L-9.8 7.2L-6 8.4M9 2.6L8 7.2L11.8 8.4', c) + ojo(17.6, -2.7, 1.05, '#e8c53a') + L('M21.6 0.4Q18 1.7 14.6 1.5', b, 0.4);
    }),
    culebra: () => fig(F => {
      const d = 'M-21 9Q-15 -6 -8 4T6 4T15.5 -4.4', c = '#7c9440';
      return sombra(-3, 10.6, 17) + F.T(d, 4, c) + L(d, oscuro(c, 0.5), 4, 0.55, 'stroke-dasharray="1.5 3.6" stroke-linecap="butt"')
        + F.S('M13.4 -6.4C16 -9.2 22 -8.4 24 -5.6C23 -3 17.6 -1.5 14 -2.4Z', c, 0.6) + ojo(19.4, -6, 0.95, '#e8c53a') + L('M24 -5.4L26.6 -5.8L28 -7.2M26.6 -5.8L28.2 -4.7', '#c0392b', 0.5);
    }),

    // ---------------------------------------------------------------------------------------------------- aves
    garza: () => fig(F => {
      const w = '#f4f3ec', pico = '#e2a82e', pa = '#4b473d';
      return sombra(1, 20.7, 9) + L('M-1.5 6L-2.6 13L-2 20M-2 20L1.6 20.7M-2 20L-4 20.9M3 6L5.2 13L4 20M4 20L7.6 20.7M4 20L2 20.9', pa, 0.9)
        + F.T('M6 -2C15.5 -6 3 -15 9.4 -23', 2.9, w)
        + F.S('M-17.5 5.4C-12 -3 -3 -7.6 5 -5C9 -3.6 10.2 1 7 4.6C3 8 -6 8.6 -11 6.6Z', w) + P('M-14 4.4C-8 -1.6 -1 -4 4 -2.6C5 1.6 0 5.6 -7 6Z', '#b9c0c8', 0.5) + L('M-12 4.6Q-5 3.6 2.6 -1.4M-9 5.6Q-2 5 3.6 0.6', '#8f98a2', 0.3, 0.7)
        + F.S('M12.6 -26.4L25 -23.4L12.6 -22.6Z', pico, 0.5) + F.E(10.3, -24.8, 3.6, 2.9, w, 0, 0.6) + L('M8 -26.6Q5 -27.6 3.6 -25.6', '#d9d9d2', 0.6) + ojo(11.4, -25.3, 0.95, '#ecc93c');
    }),
    // Ave rapaz en vuelo, con las alas en alto.
    rapaz: o => fig(F => {
      const c = RAPAZ[op(o).v] || RAPAZ.gris, dk = oscuro(c, 0.28), cr = '#eadbb8', b = oscuro(c, 0.58);
      return F.S('M6 -3.6C8 -10 12 -15 17.4 -18.2L16.8 -15L19.4 -14.6L17.6 -12L19.8 -10.8L16.6 -8.6C13 -6 10 -3.6 8 -2Z', dk, 0.6) + L('M16 -14.4L10.6 -6.6M17 -11.4L11.6 -5', b, 0.3, 0.5)
        + F.S('M-10 -0.4L-22.4 -2L-21.6 1.2L-23 3.6L-20.8 5.8L-9 4.2Z', dk, 0.6) + L('M-19.4 -0.6L-18.6 4.6M-16 -0.4L-15.4 4.4', cr, 0.7, 0.7)
        + L('M2 4.4L3.2 7.4L5.8 7.9M-2 4.8L-1.2 7.6L1.4 8.2', '#d9a528', 0.9)
        + F.S('M-12 1C-8 -3.6 2 -5.2 9 -4.6C12 -6.7 16.2 -6.2 17.2 -3.5C17.7 -1.4 16 0.6 13 1.1C9 4.6 0 5.6 -7 4.6Z', c)
        + P('M13 1.1C9 4.5 0 5.5 -7 4.5C-1 3.4 6 1.6 10.6 -1.6Z', cr, 0.9) + L('M2 2.2l1 .5M-1.6 3l1 .5M5.4 1.2l1 .5M8.4 -0.2l1 .5', dk, 0.45, 0.8)
        + F.S('M5 -3.2C3 -10 -2 -16.2 -8.2 -19.8L-8.8 -16.6L-11.8 -17.2L-11.2 -13.9L-14.3 -13.7L-12.8 -10.7L-15.5 -9.7L-13 -7L-14.8 -5.2C-10 -3 -5 -0.5 -1 1.3Z', c, 0.6)
        + L('M-9.4 -16L-2.6 -4.4M-11.6 -13L-4.6 -3.4M-13 -9.8L-6.6 -2.4', b, 0.3, 0.55) + L('M2.4 -5.6C0.6 -10 -2.6 -14.4 -6.6 -17.4', claro(c, 0.4), 0.9, 0.5)
        + F.S('M16.7 -4.7Q20.9 -4.5 20.6 -1.1Q18.7 -2.4 16.4 -2Z', '#e0ae2c', 0.45) + ojo(14.5, -3.9, 0.95, '#f0c234');
    }),
    // Pájaro pequeño posado, de los que cazan insectos.
    pajaro: () => fig(F => {
      const lomo = '#7a5c42', pecho = '#e2a15c', b = oscuro(lomo, 0.55);
      return sombra(0, 15.3, 10) + F.S('M-10 2L-25 9L-23.4 3.4L-12 -3Z', oscuro(lomo, 0.2), 0.6) + L('M-2 8L-2.6 14L-5.2 15M-2.6 14L0 15M4 8L4.6 14L2 15M4.6 14L7.2 15', '#8a6a40', 0.75)
        + F.S('M-13 -1C-9 -8.2 2 -10.2 9 -6C13.2 -3 13.2 4 8 7.6C2 10.6 -8 9 -13 -1Z', pecho) + F.S('M-13.2 -1.6C-8 -8.8 2 -9.8 7 -6.6C6 0 -1 4.2 -11.4 2Z', lomo, 0.55) + L('M-10 0.6Q-3 0 3.6 -4.6M-7.6 2Q-1 1.6 4.6 -2.4', b, 0.3, 0.6)
        + F.S('M17 -9.8L26.4 -6.6L17 -4.8Z', '#4a4038', 0.5) + F.E(12, -8, 6, 5.6, lomo, 0, 0.6) + P('M9 -4.6C11 -2.8 15 -3 17.4 -5.4C15 -5.2 11.6 -5.4 9 -4.6Z', '#f0dcb4', 0.85) + ojo(14.2, -9.2, 1.35);
    }),

    // ---------------------------------------------------------------------------------------------------- mamíferos
    raton: () => fig(F => {
      const c = '#9a8c81', rosa = '#e3a79c';
      return sombra(1, 11.4, 15) + L('M-11 5C-19 8.4 -24.4 2 -22 -6', oscuro(rosa, 0.4), 1.7) + L('M-11 5C-19 8.4 -24.4 2 -22 -6', rosa, 0.95)
        + F.E(-5, 10.4, 3, 1.2, rosa, 0, 0.4) + F.E(7.4, 10.5, 2.6, 1.1, rosa, 0, 0.4)
        + F.S('M-12.4 5C-13.4 -3 -5 -7.7 3 -6.1C8 -5.6 12 -2.6 15 1C17.6 2.6 19.7 4 19.7 5.3C19.7 6.6 17.6 7.1 15 7.1C12 9.6 6 10.3 -2 10.3C-8 10.3 -11.6 9 -12.4 5Z', c)
        + P('M15 7C12 9.4 6 10.1 -2 10.1C2 8.6 9 7.6 13.4 5.4Z', '#ece3d8', 0.85) + F.E(8, -5.6, 3.7, 4.1, mez(c, rosa, 0.35), 0, 0.55) + EL(8.4, -5.3, 2.1, 2.6, rosa, 0.9)
        + ojo(13.6, 1.1, 1.15) + C(19.5, 5.1, 0.9, '#c9837a') + L('M17.6 5.5L22.4 3.4M17.6 6L22.8 6.6M17.6 6.4L21.8 9', '#b9b0a8', 0.3, 0.9);
    }),
    cuy: () => fig(F => {
      const c = '#c58a4b', bl = '#f4ede1';
      return sombra(1, 11.4, 16) + F.E(-7.6, 10.2, 2.7, 1.4, '#e2b9a2', 0, 0.4) + F.E(8.6, 10.2, 2.7, 1.4, '#e2b9a2', 0, 0.4)
        + F.S('M-15.4 3C-15.4 -5 -8 -8.7 0 -8.7C8 -8.7 14 -7.6 17.6 -3.6C19.8 -1 19.8 3 17.6 5.6C15 8.6 9 10.1 0 10.1C-9 10.1 -15.4 9 -15.4 3Z', c)
        + P('M-2.4 -8.5C2 -8.7 5 -8.3 7.4 -7.6C6 -2 6.6 5 5 9.7C2.6 10 0 10 -3.4 9.9C-1.6 4 -3.4 -3 -2.4 -8.5Z', bl, 0.93) + P('M17.4 -3.4C19.5 -1 19.5 3 17.4 5.4C15.4 4 15 -1 17.4 -3.4Z', bl, 0.9)
        + L('M-11 -6Q-12.6 0 -11 7M-7 -7.6Q-8 0 -7 9', oscuro(c, 0.3), 0.3, 0.4)
        + F.S('M8.4 -7.6C8.8 -10.8 12.6 -10.8 13.2 -7.6C12 -6 10 -6 8.4 -7.6Z', oscuro(c, 0.22), 0.5) + ojo(14.2, -2.6, 1.25) + C(19.2, 0.6, 0.75, '#b9776a') + L('M19.4 2.2Q18 3.4 16.4 3', oscuro(c, 0.5), 0.35);
    }),
    chiguiro: () => fig(F => {
      const c = '#a97a44', dk = oscuro(c, 0.3), b = oscuro(c, 0.58);
      return sombra(1, 14.6, 18) + pata(F, -7, 5, 14, 2.1, dk) + pata(F, 7.6, 5, 14, 2.1, dk)
        + F.S('M-17.4 1C-18 -6 -10 -9.7 -1 -9.7C4 -9.7 8 -9.2 11 -8.2L13.4 5C10 8.7 3 9.7 -4 9.7C-12 9.7 -16.8 7 -17.4 1Z', c) + L('M-12 -6Q-13.6 0 -12 6.6M-6 -8.4Q-7.4 0 -6 8.6M1 -8.6Q0 0 1 8.6', b, 0.3, 0.3)
        + pata(F, -11.4, 5.6, 14.4, 2.3, c, '#4a3524') + pata(F, 10.6, 5.6, 14.4, 2.3, c, '#4a3524')
        + F.S('M6.6 -9C10 -12.7 17 -13.2 21 -11.7C23.7 -10.6 24.7 -8 24.7 -4.5C24.7 -1.4 23.6 0.6 21 1.1L15 2.1C10 2.1 5.6 -2 6.6 -9Z', claro(c, 0.06))
        + F.S('M9 -11.6C9 -14.3 12.2 -14.5 12.7 -11.9Z', oscuro(c, 0.25), 0.5) + ojo(14.6, -8.7, 1.05) + EL(23.7, -7, 0.7, 1, '#3a2a1c', 0.9) + L('M24.2 -2.4Q21 -1.4 18.4 -2.3', b, 0.45);
    }),
    hipo: () => fig(F => {
      const c = '#8d8892', rosa = '#c9a09a', dk = oscuro(c, 0.28), b = oscuro(c, 0.58);
      return sombra(2, 13.9, 21) + L('M-18.6 -3Q-21.4 -0.4 -20.6 3.4', b, 1) + pata(F, -8, 5, 13.2, 2.6, dk) + pata(F, 7, 5, 13.2, 2.6, dk)
        + F.S('M-19.4 1C-20 -8 -11 -11.7 -1 -11.7C5 -11.7 10 -10.7 13 -9.2L15.4 6C11 10.2 3 10.7 -4 10.7C-13 10.7 -18.8 8 -19.4 1Z', c) + P('M13 7.6C9 10.2 2 10.5 -4 10.5C-11 10.5 -16 9 -18 5.6C-10 8.4 4 8.6 13 7.6Z', rosa, 0.6)
        + pata(F, -13, 6, 13.6, 2.9, c, '#5a5560') + pata(F, 11, 6.4, 13.6, 2.9, c, '#5a5560')
        + F.S('M8.6 -10C12 -13.2 16 -12.7 18 -10.6C21 -11.7 26.2 -10.6 27.7 -6.5C28.7 -2.5 27.6 3 24 5.6C20 7.7 14 6.6 11 3.6C8.4 0.6 7.6 -6 8.6 -10Z', c)
        + P('M19 -3C23 -5.2 27.6 -4 27.9 -1C27.6 3 25 5.3 22 5.9C19 5 18 0 19 -3Z', rosa, 0.7) + L('M27 1.6Q23.6 4 19.6 3', b, 0.45)
        + F.S('M9.8 -11.6C9.8 -14.3 12.9 -14.3 13.2 -11.8Z', c, 0.5) + F.E(15.6, -9.9, 1.9, 1.7, c, 0, 0.5) + ojo(15.8, -9.8, 0.95) + EL(25.6, -8.2, 0.9, 0.65, '#3d3a42', 0.9);
    }),
    vaca: () => fig(F => {
      const bl = '#f3efe6', ma = '#4c3a30', rosa = '#e2a79c', lej = '#cfc8bb';
      return sombra(1, 16.6, 18) + L('M-15.6 -5Q-20 0 -18.4 7', '#8a8378', 1.1) + EL(-18.2, 8.6, 1.3, 2.3, ma) + pata(F, -8, 5, 16, 1.9, lej, ma) + pata(F, 6.6, 5, 16, 1.9, lej, ma)
        + F.E(-5.4, 8.8, 3.3, 2.3, rosa, 0, 0.5)
        + F.S('M-16.4 -6C-12 -9.7 6 -9.7 11 -8.2C14 -6 14.7 2 12.6 6.6C8 9.7 -9 9.7 -14.6 7.1C-17.2 3 -17.8 -3 -16.4 -6Z', bl)
        + P('M-11 -8.3C-6 -9.3 -1 -8.6 0 -5C0.5 -1 -4 1.6 -8 0C-11.6 -1.5 -12.6 -5 -11 -8.3Z', ma, 0.95) + P('M3 2C6 0 10 1 10.6 4.5C10 7.6 6 8.6 3.5 7C2 5.5 2 3.5 3 2Z', ma, 0.95) + P('M-16.2 -2C-14.6 -1 -14 2 -15.3 4.5C-16.9 3 -17.1 0 -16.2 -2Z', ma, 0.95)
        + pata(F, -12, 5.6, 16.4, 2, bl, ma) + pata(F, 10.4, 5.6, 16.4, 2, bl, ma)
        + F.S('M12.6 -10C10 -11.7 8.4 -10.6 8.7 -9C10 -8.1 11.6 -8.4 12.6 -9.2Z', bl, 0.5)
        + F.S('M9 -8.6C12 -11.7 17 -12.2 20 -10.1L24.6 -3C25.6 -1 24.6 1.6 22 1.6L18.4 1C15 0.5 12.4 -2 11.4 -5Z', bl) + P('M12.4 -9.6C15 -11.3 18 -11 19.5 -9.8L20.6 -7C17 -6 14 -7 12.4 -9.6Z', ma, 0.95)
        + F.S('M21 -1.9C22.6 -3.6 25.2 -2.9 25.2 -0.6C25 1.4 22.8 1.9 21.3 1.3Z', rosa, 0.5) + C(24, -1.2, 0.4, '#8a5a52')
        + F.S('M15 -11.3Q14.4 -14.7 17 -15.7Q16.5 -13 17.3 -11.4Z', '#e9dfc2', 0.45) + ojo(18.3, -7.1, 0.95);
    }),
    liebre: o => fig(F => {
      const c = LIEBRE[op(o).v] || LIEBRE.parda, b = oscuro(c, 0.58);
      return sombra(-1, 14.5, 15) + F.E(-14.6, 6.4, 2.9, 2.7, '#f7f5ef', 0, 0.5)
        + F.S('M-15 6C-15 -3 -8 -7.6 0 -6.6C5 -6 9 -3 10.6 1C12 5 11 11 8 14.2L-9 14.2C-13 13 -15 10 -15 6Z', c) + L('M-4.6 12C-10 10 -10.4 4.6 -5.6 2.2C-3 1 -0.4 1.6 1 3.4', b, 0.5, 0.4)
        + F.S('M-9.4 12.1L4 12.1C6.2 12.3 6.4 14.1 4.6 14.3L-9.4 14.3Z', c, 0.55) + F.S('M7 3C9 6 9.6 10 9 12.6L11.8 14.3L6.4 14.3C7 11 6.5 7 5 4.5Z', c, 0.55)
        + F.S('M9 -9C6.4 -14 6.4 -19.6 8.5 -21.2C10.6 -19 11.6 -14 11.6 -9.5Z', oscuro(c, 0.14), 0.55) + F.S('M11.5 -9.5C10 -15 11 -20.2 13.6 -21.2C15.7 -19 15.7 -13.5 14.6 -9Z', c, 0.55) + P('M12.6 -10.6C11.9 -14.5 12.4 -18 13.6 -19.3C14.5 -17.5 14.5 -13.5 13.9 -10.2Z', '#e8b3a6', 0.85)
        + F.S('M7 -6C7 -10.6 11 -12.6 14.6 -11.6C18 -10.6 20.7 -7.5 20.7 -5C20.7 -3 18.6 -1.4 15.6 -1.4C11 -1.4 7.5 -2.4 7 -6Z', c) + ojo(15.2, -7.6, 1.25) + C(20.5, -5.2, 0.75, '#c98a80') + L('M19 -3.6L23 -4.4M19 -3L23 -2', '#b9b0a8', 0.3, 0.9);
    }),
    // Un niño, de busto y de frente.
    persona: () => fig(F => {
      const piel = '#d9a273', pelo = '#3a2a1e';
      return F.S('M-10.4 15C-10.8 6 -7 2 -2.6 1L2.6 1C7 2 10.8 6 10.4 15Z', '#3f7fc0') + L('M-3 1.4Q0 4.6 3 1.4', '#2a5a8c', 0.5)
        + F.S('M-2.1 -3.4L-2.3 1.6Q0 3.8 2.3 1.6L2.1 -3.4Z', oscuro(piel, 0.12), 0.5) + F.E(-5.8, -8.4, 1.1, 1.7, piel, 0, 0.45) + F.E(5.8, -8.4, 1.1, 1.7, piel, 0, 0.45) + F.E(0, -9, 5.8, 6.5, piel, 0, 0.6)
        + F.S('M-6 -9.4C-7.2 -15.6 -2 -17.6 1 -17.1C5.6 -17.1 7.2 -13 6 -9.4C4.6 -12.4 1 -13.6 -2.6 -13C-4.6 -12.5 -5.6 -11 -6 -9.4Z', pelo, 0.5)
        + C(-2.2, -8.4, 0.75, '#2a1c14') + C(2.2, -8.4, 0.75, '#2a1c14') + C(-2.45, -8.65, 0.25, '#ffffff') + C(1.95, -8.65, 0.25, '#ffffff') + L('M-1.8 -5.5Q0 -4.2 1.8 -5.5', '#8a4a35', 0.5) + L('M0 -7.6L-0.5 -6.5', oscuro(piel, 0.3), 0.35);
    }),

    // ---------------------------------------------------------------------------------------------------- lo que no está vivo
    sol: () => fig(F => {
      const rayo = 'M-1.5 -10.6L0 -17.6L1.5 -10.6Z', corto = 'M-1.3 -10.6L0 -14.8L1.3 -10.6Z';
      return P(ov(0, 0, 19), F.luz('#ffd95a')) + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((g, i) => P(giro(i % 2 ? corto : rayo, g), '#ffb82e', 1, 'stroke="#d98a10" stroke-width=".35" stroke-linejoin="round"')).join('')
        + F.S(ov(0, 0, 8.8), '#ffc72c', 0.6);
    }),
    // `vapor`: una nube tenue, que deja leer lo que se escriba encima.
    nube: o => fig(F => {
      const d = 'M-14 9C-22.4 9 -22.8 -1 -14 -3C-13.6 -12.6 0 -15.6 5.6 -8C11 -12 19.6 -8 18 -1.6C24.2 0 23 9 15 9Z';
      if (op(o).vapor) return `<path d="${d}" fill="#dfe8f0" fill-opacity=".26" stroke="#9fb0c0" stroke-opacity=".8" stroke-width=".6"/>` + L('M-8 -1.6Q-3 -6.6 3 -3M6 0Q11 -4 15 0', '#9fb0c0', 0.45, 0.6);
      return `<path d="${d}" fill="${F.d('#ffffff', '#c3cfdb')}" stroke="#8f9fb0" stroke-width=".6" stroke-linejoin="round"/>` + L('M-8 -1.6Q-3 -6.6 3 -3M6 0Q11 -4 15 0M-15 3Q-12 0.6 -9 2', '#aab8c6', 0.5, 0.75) + EL(-6, -8, 4.4, 1.8, '#ffffff', 0.7, -18);
    }),
    gota: () => fig(F => F.S('M0 -13C5 -5 8.2 0 8.2 5A8.2 8.2 0 0 1 -8.2 5C-8.2 0 -5 -5 0 -13Z', '#3f9fe2') + L('M-4.4 3C-5 6 -3.6 8.6 -1.4 9.6', '#ffffff', 1, 0.7) + C(-2.6, -2.6, 0.9, '#ffffff', 0.6)),
    piedra: () => fig(F => sombra(0, 9.7, 16) + F.S('M-15 8C-17.2 0 -12 -7 -4 -9.2C5 -11.2 13 -7 15.6 0C17.7 6 13 9.6 7 9.6L-9 9.6C-12 9.6 -14 9.2 -15 8Z', '#8d9196')
      + P('M-12 -2.6C-8 -8 2 -9.7 8 -7C2 -6 -5 -4.4 -12 -2.6Z', '#ffffff', 0.28) + L('M2 -9L4.2 -3L1 2L3.6 6.4M4.2 -3L9 -1.4M-8 0L-5 4.6L-7 8.6', '#4d5257', 0.45, 0.55) + P('M-14 5C-11 2.6 -8 3 -6.4 5.4C-9 7 -12 7 -14 5Z', '#6f9a4c', 0.55)),
    termo: () => fig(F => `<path d="M-3 -14a3 3 0 0 1 6 0L3 3.6a6.2 6.2 0 1 1 -6 0Z" fill="#eef4f7" fill-opacity=".92" stroke="#74838d" stroke-width=".7"/>`
      + L('M0 8L0 -5', '#d8342b', 2.3) + F.S(ov(0, 9, 4.2), '#d8342b', 0.4) + L('M3.5 -10h2.6M3.5 -6h1.7M3.5 -2h2.6M3.5 2h1.7', '#74838d', 0.5) + L('M-1.5 -13L-1.5 2', '#ffffff', 0.6, 0.8)),
    fuego: () => fig(F => P(ov(0, 2, 15), F.luz('#ff9a2e'), 0.55)
      + F.S('M0 -17C2 -11 9 -6 8.6 2.6C8 9 4 12.2 0 12.2C-4.6 12.2 -8.6 9 -8.6 3C-8.6 -1 -6 -4 -4.6 -8C-3 -5 -2 -4 -1 -4.6C0.6 -8 -1 -12 0 -17Z', '#ef531c', 0.6, F.d('#f7401c', '#ff8a1e'))
      + P('M0.6 -8C2 -4 6 -1 5.6 4.6C5.2 9 3 11 0 11C-3.2 11 -5.6 8.6 -5.4 5C-5.2 2 -3.4 0.6 -2.6 -2C-1.6 0 -0.6 0.4 0 -0.4C0.8 -3 0 -5 0.6 -8Z', '#ffb52a') + P('M0.2 1C1.4 3.4 3 5 2.8 7.6C2.6 9.6 1.4 10.4 0 10.4C-1.6 10.4 -2.8 9.4 -2.8 7.4C-2.8 5.6 -1.4 4.4 -1 3C-0.4 3.8 0 3 0.2 1Z', '#fff1a6')),
  };

  X.en = (x, y, s, nombre, o) => `<g transform="translate(${n(x)} ${n(y)}) scale(${n(s)})">${X[nombre](o)}</g>`;
  // Los nombres de las figuras (para galerías y pruebas).
  X.lista = Object.keys(X).filter(k => k !== 'en');
  return X;
})();
;
//#archivo js/explora-viva.js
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
    prefijos: ['icf-ma-', 'icf-cn-', 'alg-', 'trig-', 'geo-', 'euc-', 'int-', 'lin-',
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
;
//#archivo js/explora-atmosfera.js
// Atmósfera de la lección (spec 2026-12-04-matematicas-lista): detrás de la explicación, cada mundo de Matemáticas del Preicfes
// lleva un motivo propio dibujado a línea fina (rectas que suben, parábolas, cubos, una balanza…) que se mueve muy despacio y
// se desplaza un poco al pasar de paso. Es adorno: no lleva texto, no recibe toques y se queda quieto con «reducir movimiento».
// Los colores salen de la lección (clases .atm-*, final de css/explora.css): aquí no se escribe ninguno.
// Va después de explora-viva.js.
const ATM = (() => {
  const W = 360, H = 640;
  const n = v => Math.round(v * 10) / 10;
  const L = (x1, y1, x2, y2, c = '') => `<line class="atm-l ${c}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/>`;
  const P = (d, c = '', at = '') => `<path class="atm-l ${c}"${at ? ' ' + at : ''} d="${d}"/>`;
  const C = (x, y, r, c = 'atm-p', at = '') => `<circle class="${c}"${at ? ' ' + at : ''} cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
  const R = (x, y, w, h, c = 'atm-l', at = '') => `<rect class="${c}"${at ? ' ' + at : ''} x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="2"/>`;
  const G = (c, s, st = '') => `<g class="${c}"${st ? ` style="${st}"` : ''}>${s}</g>`;
  const rep = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
  // Azar que no cambia: la misma lámina cada vez.
  const azar = s => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const curva = (f, x0, x1, paso = 8) => { let d = ''; for (let x = x0; x <= x1; x += paso) d += `${d ? 'L' : 'M'}${n(x)} ${n(f(x))}`; return d; };
  const cubo = (x, y, a) => { const h = a * 0.5, w = a * 0.87; return P(`M${n(x)} ${n(y)}l${n(w)} ${n(-h)}l${n(w)} ${n(h)}l${n(-w)} ${n(h)}zM${n(x)} ${n(y)}v${n(a)}l${n(w)} ${n(h)}l${n(w)} ${n(-h)}v${n(-a)}M${n(x + w)} ${n(y + h)}v${n(a)}`); };

  // Los puntos de cada cara de un dado (del 1 al 5), sobre una cuadrícula de 3 × 3.
  const CARAS = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8]];

  const motivos = {
    // Valor posicional: columnas de bloques, cada una más alta que la anterior.
    cuentas: () => rep(4, i => G('atm-respira', rep(3 + i * 2, j => R(40 + i * 84, 560 - j * 26 - i * 30, 46, 18)), `--atm-d:${i * 0.9}s`)),
    // La recta numérica y sus saltos.
    numeros: () => G('atm-deriva', L(-20, 470, 380, 470) + rep(13, i => L(i * 30, 462, i * 30, 478)) + rep(5, i => P(`M${60 + i * 60} 470q30 ${-58 - i * 10} 60 0`, 'atm-s'))) + rep(6, i => C(40 + i * 62, 150 + (i % 2) * 40, 3 + (i % 3))),
    // Cuadrados que se duplican.
    potencias: () => G('atm-gira', rep(5, i => R(180 - 12 * 2 ** i / 2, 330 - 12 * 2 ** i / 2, 12 * 2 ** i, 12 * 2 ** i)), 'transform-origin:180px 330px;--atm-t:140s'),
    // Dos barras con las mismas partes: la misma razón a otra escala.
    proporcion: () => G('atm-deriva', R(30, 150, 120, 16) + rep(3, i => L(60 + i * 30, 150, 60 + i * 30, 166)) + R(30, 500, 300, 40) + rep(3, i => L(105 + i * 75, 500, 105 + i * 75, 540)) + L(30, 166, 30, 500, 'atm-s') + L(150, 166, 330, 500, 'atm-s')),
    // Cien casillas.
    base: () => rep(10, i => rep(10, j => C(45 + i * 30, 185 + j * 30, (i + j) % 7 === 0 ? 4 : 1.6, (i * 3 + j) % 11 === 0 ? 'atm-p atm-respira' : 'atm-p'))),
    // Rayitas de conteo que se vuelven barras.
    frecuencias: () => rep(5, i => G('atm-respira', rep(4, j => L(34 + i * 64 + j * 9, 150, 34 + i * 64 + j * 9, 182)) + L(28 + i * 64, 178, 70 + i * 64, 154) + R(34 + i * 64, 560 - [70, 130, 190, 110, 50][i], 36, [70, 130, 190, 110, 50][i]), `--atm-d:${i * 0.7}s`)),
    // Barras y la línea del centro.
    datos: () => rep(7, i => R(28 + i * 46, 540 - [60, 120, 210, 260, 190, 110, 50][i], 30, [60, 120, 210, 260, 190, 110, 50][i])) + L(10, 540, 350, 540) + L(180, 240, 180, 560, 'atm-s atm-respira'),
    // Una nube de puntos alrededor de una tendencia.
    dispersion: () => { const r = azar(7); return L(20, 560, 340, 180, 'atm-s') + rep(34, i => { const x = 30 + r() * 300; return C(x, 570 - x * 1.15 + (r() - 0.5) * 150, 2.2 + r() * 2.4, i % 9 ? 'atm-p' : 'atm-p atm-respira'); }); },
    // Dados y lo que cae.
    azar: () => { const r = azar(11); return rep(5, i => { const x = 40 + r() * 250, y = 130 + i * 92, a = 44; return G('atm-flota', R(x, y, a, a) + CARAS[(i * 2) % 5].map(k => C(x + 11 + (k % 3) * 11, y + 11 + Math.floor(k / 3) * 11, 2.6)).join(''), `--atm-d:${i * 0.8}s`); }); },
    // La regla y el transportador.
    medida: () => L(24, 120, 24, 600) + rep(25, i => L(24, 120 + i * 20, i % 5 ? 34 : 44, 120 + i * 20)) + P('M70 520a130 130 0 0 1 260 0', 'atm-s') + G('atm-vaiven', L(200, 520, 290, 430), 'transform-origin:200px 520px') + rep(7, i => L(200 + 122 * Math.cos(Math.PI * (i + 1) / 8), 520 - 122 * Math.sin(Math.PI * (i + 1) / 8), 200 + 130 * Math.cos(Math.PI * (i + 1) / 8), 520 - 130 * Math.sin(Math.PI * (i + 1) / 8))),
    // El triángulo rectángulo con sus tres cuadrados.
    forma: () => G('atm-vaiven', P('M120 400h120v-90z') + R(120, 400, 120, 120) + R(240, 310, 90, 90) + P('M120 400l-90 -120l120 -90l90 120', 'atm-s'), 'transform-origin:180px 400px;--atm-a:3deg'),
    // Cubos apilados, en isométrico.
    espacio: () => G('atm-flota', cubo(96, 330, 56) + cubo(144.7, 358, 56) + cubo(144.7, 302, 56) + cubo(48, 420, 40) + cubo(232, 250, 34)),
    // Rectas con la misma pendiente y una que la cambia.
    lineal: () => G('atm-deriva', rep(6, i => L(-20, 660 - i * 70, 380, 380 - i * 70, i === 2 ? '' : 'atm-s')) + L(-20, 600, 380, 90) + rep(4, i => C(60 + i * 80, 558 - i * 56 + 0, 3))),
    // La balanza: los dos lados pesan lo mismo.
    ecuaciones: () => L(180, 300, 180, 520) + P('M130 520h100') + G('atm-vaiven', L(60, 300, 300, 300) + L(60, 300, 60, 360) + L(300, 300, 300, 360) + P('M30 360h60') + P('M270 360h60') + R(44, 334, 14, 24) + R(62, 334, 14, 24) + C(300, 346, 12, 'atm-l'), 'transform-origin:180px 300px;--atm-a:4deg'),
    // Parábolas de una misma familia.
    curvas: () => G('atm-deriva', rep(5, i => P(curva(x => 560 - (0.9 + i * 0.45) * (1 - ((x - 180) / (170 - i * 22)) ** 2) * 160, 180 - (170 - i * 22), 180 + (170 - i * 22)), i === 2 ? '' : 'atm-s')) + L(0, 560, 360, 560)),
    // El dinero que crece cada período un poco más.
    finanzas: () => P(curva(x => 560 - 46 * 1.0064 ** x, 10, 350)) + rep(7, i => G('atm-respira', R(22 + i * 46, 560 - 46 * 1.0064 ** (22 + i * 46), 30, 46 * 1.0064 ** (22 + i * 46), 'atm-l atm-s'), `--atm-d:${i * 0.5}s`)) + rep(3, i => C(280 + i * 14, 150 + i * 10, 15, 'atm-l')),
    // Razones que llevan a una conclusión.
    argumenta: () => { const N = [[90, 180], [270, 180], [180, 300], [90, 430], [270, 430], [180, 540]]; const E = [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5]]; return E.map(([a, b]) => L(N[a][0], N[a][1] + 16, N[b][0], N[b][1] - 16, 'atm-s atm-fluye')).join('') + N.map(([x, y], i) => C(x, y, 16, i === 5 ? 'atm-l atm-respira' : 'atm-l')).join(''); },
  };

  // ── Ciencias Naturales (spec 2026-12-04-ciencias-lista): el aparato o la estructura de cada mundo. ──
  const elip = (cx, cy, rx, ry, c = '') => P(`M${n(cx - rx)} ${n(cy)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0z`, c);
  const polar = (cx, cy, r, g) => [cx + r * Math.cos(g * Math.PI / 180), cy + r * Math.sin(g * Math.PI / 180)];
  const ciencias = {
    // La probeta graduada con su menisco, una gota y la regla.
    medir: () => P('M140 170v330a12 12 0 0 0 12 12h56a12 12 0 0 0 12 -12v-330') + rep(15, i => L(220, 200 + i * 20, i % 5 ? 208 : 198, 200 + i * 20)) + G('atm-respira', P('M141 330q39 12 78 0')) + G('atm-flota', P('M180 104q-13 22 0 28q13 -6 0 -28z')) + L(30, 584, 330, 584) + rep(16, i => L(30 + i * 20, 584, 30 + i * 20, i % 5 ? 576 : 568)),
    // Tres tubos con distinto nivel (uno es el control), la lupa y la tabla de datos.
    indaga: () => rep(3, i => P(`M${90 + i * 70} 300v150a16 16 0 0 0 32 0v-150`, i ? '' : 'atm-s') + L(86 + i * 70, 300, 126 + i * 70, 300) + L(90 + i * 70, 410 - i * 34, 122 + i * 70, 410 - i * 34)) + G('atm-flota', C(250, 180, 34, 'atm-l') + L(274, 204, 304, 234)) + rep(4, i => L(60, 522 + i * 22, 300, 522 + i * 22)) + L(140, 522, 140, 588) + L(220, 522, 220, 588),
    // Moléculas de agua: un oxígeno y dos hidrógenos, a 104.5°.
    particulas: () => [[80, 170], [262, 214], [150, 322], [284, 404], [88, 470], [212, 546]].map(([x, y], i) => { const g = i * 50, a = polar(x, y, 24, g + 37.75), b = polar(x, y, 24, g + 142.25); return G('atm-flota', L(x, y, a[0], a[1]) + L(x, y, b[0], b[1]) + C(x, y, 13, 'atm-l', 'data-a="O"') + C(a[0], a[1], 7, 'atm-l', 'data-a="H"') + C(b[0], b[1], 7, 'atm-l', 'data-a="H"'), `--atm-d:${i * 1.3}s`); }).join(''),
    // Los tres estados: partículas en red, juntas y sueltas.
    materia: () => { const r = azar(5); return rep(4, i => rep(6, j => C(105 + j * 30, 482 + i * 26, 9, 'atm-l'))) + G('atm-flota', rep(11, () => C(96 + r() * 168, 330 + r() * 90, 9, 'atm-l'))) + G('atm-deriva', rep(6, () => { const x = 70 + r() * 220, y = 130 + r() * 130, g = r() * 360, p = polar(x, y, 24, g); return C(x, y, 9, 'atm-l') + L(x, y, p[0], p[1], 'atm-s'); })); },
    // Un lanzamiento: la posición a tiempos iguales y la velocidad en cada una.
    movimiento: () => G('atm-deriva', P(curva(x => 520 - ((x - 30) / 38 * 8 - ((x - 30) / 38) ** 2) * 22, 30, 334, 4), 'atm-s') + rep(9, t => C(30 + t * 38, 520 - (t * 8 - t * t) * 22, 5) + L(30 + t * 38, 520 - (t * 8 - t * t) * 22, 49 + t * 38, 520 - (t * 8 - t * t) * 22 - (8 - 2 * t) * 5.5))) + L(0, 526, 360, 526),
    // El átomo de sodio: 2, 8 y 1 electrones por capa.
    atomo: () => C(180, 330, 11) + [2, 8, 1].map((k, c) => C(180, 330, 50 + c * 50, 'atm-l atm-s') + G('atm-gira', rep(k, e => { const p = polar(180, 330, 50 + c * 50, e * 360 / k + c * 25); return C(p[0], p[1], 4.5, 'atm-p', `data-capa="${c + 1}"`); }), `transform-origin:180px 330px;--atm-t:${90 + c * 60}s`)).join(''),
    // El péndulo y la rampa: la energía cambia de forma.
    energia: () => L(120, 150, 240, 150) + P('M89 400a266 266 0 0 0 182 0', 'atm-s') + G('atm-vaiven', L(180, 150, 180, 400) + C(180, 416, 16, 'atm-l'), 'transform-origin:180px 150px;--atm-a:14deg') + P('M30 500q80 120 170 70t130 -60') + L(30, 600, 330, 600) + rep(3, i => L(30 + i * 150, 600, 30 + i * 150, [500, 594, 524][i], 'atm-s')),
    // La membrana: dos capas de fosfolípidos y un canal por donde pasa lo que no cabe entre ellos.
    celula: () => rep(11, i => { const x = 20 + i * 32; return i === 5 ? R(166, 238, 28, 124) : C(x, 250, 9, 'atm-l') + L(x - 3, 259, x - 3, 294) + L(x + 3, 259, x + 3, 294) + C(x, 350, 9, 'atm-l') + L(x - 3, 341, x - 3, 306) + L(x + 3, 341, x + 3, 306); }) + G('atm-flota', C(180, 190, 4) + C(180, 300, 4) + C(180, 420, 4)) + rep(5, i => C(50 + i * 66, 150 + (i % 2) * 30, 3)) + rep(3, i => C(90 + i * 90, 470 + (i % 2) * 40, 3)),
    // La mitocondria con sus crestas y el cloroplasto con sus pilas de tilacoides.
    organelos: () => G('atm-flota', elip(180, 230, 124, 60) + rep(8, i => P(`M${96 + i * 24} ${i % 2 ? 186 : 274}v${i % 2 ? 52 : -52}`))) + G('atm-flota', elip(180, 450, 132, 64) + rep(4, i => G('atm-respira', rep(3, j => R(92 + i * 48, 430 + j * 13, 32, 8)), `--atm-d:${i * 0.8}s`)), '--atm-d:4s'),
    // El matraz: burbujas que suben mientras la reacción avanza.
    reacciones: () => P('M150 180h60M160 180v110l-70 190a14 14 0 0 0 12 20h156a14 14 0 0 0 12 -20l-70 -190v-110') + L(112, 420, 248, 420, 'atm-s') + rep(6, i => G('atm-flota', C(140 + (i * 37) % 84, 440 + (i * 23) % 44, 3 + (i % 3) * 1.5, 'atm-l'), `--atm-d:${i * 1.1}s`)) + L(60, 580, 300, 580, 'atm-fluye') + P('M290 572l10 8l-10 8'),
    // La pirámide trófica: cada nivel recibe menos energía que el de abajo.
    ecosistemas: () => rep(4, i => R(40 + i * 38, 520 - i * 70, 280 - i * 76, 56, 'atm-l', `data-nivel="${i}"`)) + rep(3, i => L(180, 518 - i * 70, 180, 508 - i * 70, 'atm-fluye')) + G('atm-respira', C(290, 130, 24, 'atm-l') + rep(8, i => { const a = polar(290, 130, 32, i * 45), b = polar(290, 130, 42, i * 45); return L(a[0], a[1], b[0], b[1]); })) + L(268, 152, 200, 300, 'atm-s atm-fluye'),
    // El gas en su cilindro: el émbolo sube y baja con los choques.
    gases: () => { const r = azar(3); return P('M110 160v380h140v-380') + G('atm-flota', L(110, 250, 250, 250) + L(180, 250, 180, 150) + L(150, 150, 210, 150)) + G('atm-deriva', rep(12, () => { const x = 126 + r() * 108, y = 290 + r() * 230, p = polar(x, y, 16, r() * 360); return C(x, y, 5) + L(x, y, p[0], p[1], 'atm-s'); })); },
    // La doble hélice: dos hebras y los peldaños que las unen.
    herencia: () => { const h = s => { let d = ''; for (let y = 90; y <= 570; y += 6) d += `${d ? 'L' : 'M'}${n(180 + s * 62 * Math.sin(y / 38))} ${y}`; return d; }; return G('atm-deriva', P(h(1), '', 'data-hebra') + P(h(-1), '', 'data-hebra') + rep(24, i => { const y = 96 + i * 20, w = 62 * Math.sin(y / 38); return Math.abs(w) < 14 ? '' : L(180 - w, y, 180 + w, y, i % 2 ? 'atm-s' : ''); })); },
    // Tres ondas: a mayor frecuencia, menor longitud; y los frentes que salen de una fuente.
    ondas: () => G('atm-deriva', rep(3, i => P(curva(x => 170 + i * 130 + 30 * Math.sin(x / (30 - i * 9)), -20, 380, 4), i === 1 ? '' : 'atm-s'))) + rep(4, i => G('atm-respira', C(300, 590, 20 + i * 28, 'atm-l'), `--atm-d:${i * 0.9}s`)),
    // Un circuito cerrado: la pila, la resistencia y el bombillo; la corriente da la vuelta.
    electrico: () => P('M70 220h220v240h-220z', 'atm-fluye', 'data-circuito') + L(168, 202, 168, 238) + L(186, 211, 186, 229) + P('M130 460l8 -12l14 24l14 -24l14 24l14 -24l14 24l8 -12') + G('atm-respira', C(290, 340, 20, 'atm-l') + P('M278 328l24 24M302 328l-24 24')) + rep(3, i => L(40, 540 + i * 26, 320, 540 + i * 26, 'atm-s')) + C(70, 340, 4),
    // El planeta, un satélite que lo rodea y un engranaje: ciencia y tecnología sobre el mismo mundo.
    cts: () => C(180, 320, 90, 'atm-l') + elip(180, 320, 38, 90, 'atm-s') + L(90, 320, 270, 320, 'atm-s') + P('M104 270q76 26 152 0M104 370q76 -26 152 0', 'atm-s') + C(180, 320, 140, 'atm-l atm-s') + G('atm-gira', R(312, 312, 16, 16) + L(304, 320, 296, 320) + L(328, 320, 336, 320), 'transform-origin:180px 320px;--atm-t:150s') + G('atm-gira', C(70, 560, 20, 'atm-l') + C(70, 560, 6) + rep(8, i => { const a = polar(70, 560, 20, i * 45), b = polar(70, 560, 30, i * 45); return L(a[0], a[1], b[0], b[1]); }), 'transform-origin:70px 560px;--atm-t:100s'),
  };

  const A = {
    W, H, motivos, ciencias,
    // El mundo de una lección de Matemáticas o de Ciencias del Preicfes («icf-ma-<mundo>-N», «icf-cn-<mundo>-N»), o null.
    de: id => { const m = /^icf-(ma|cn)-([a-z]+)-\d+$/.exec(String(id)); return m && (m[1] === 'ma' ? motivos : ciencias)[m[2]] ? m[2] : null; },
    svg: mundo => (motivos[mundo] || ciencias[mundo] ? `<svg class="atm" data-atm="${mundo}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g class="atm-capa">${(motivos[mundo] || ciencias[mundo])()}</g></svg>` : ''),
    // Pone el motivo detrás de la explicación (una sola vez).
    pon(root, id) {
      const m = A.de(id);
      if (!m || !root || root.querySelector('.atm')) return null;
      root.insertAdjacentHTML('afterbegin', A.svg(m));
      root.classList.add('con-atm');
      return root.firstElementChild;
    },
    // Al cambiar de paso, el motivo se corre un poco: se siente que se avanza por un lugar.
    mueve(root, i) { const s = root && root.querySelector('.atm-capa'); if (s) s.style.setProperty('--atm-x', -((i * 7) % 28) + 'px'); },
  };
  return A;
})();
;
//#archivo js/explora-simula.js
// Explora · simulaciones dentro de la explicación (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-viva.js.
// El estudiante mueve una variable y la escena responde en vivo: el dibujo cambia, la cuenta se escribe sola (`lee`) y una
// frase dice qué pasó (`dice`). Con `predice`, antes de mover nada elige qué cree que va a pasar; al llegar a la meta se le
// dice si lo vio venir y por qué (predecir, mirar, explicar: así se corrige el error típico y no solo se marca).
//   SIM.modelos[nombre] = { alto, v, mandos: { k: { min, max, paso, et, rot? } }, calc(v) → lo que se deduce,
//                           dib(v, K, c) → SVG de 340 × alto, lee(v, c) → TeX, dice(v, c) → frase (≤ 110 letras) }
//   simHaz(nombre, texto, { v, mueve: [mandos], hasta: (c, v) → bool, sol: { k: valor }, predice: { q, ops, bien, porque } }, idea)
//   simMira(nombre, texto, v, momentos, idea)      la misma escena en una explicación que corre sola
//   xpSuma(id, { 'Capítulo que ya está': [pasos] })  añade práctica al final de un capítulo de una lección ya escrita
//   xpLinea(texto, { hitos: [[año, ficha]…], sobra, pista }, idea)   línea de tiempo que se arma arrastrando (Sociales)
// El paso es de tipo `simula` y se dibuja con el motor de `dibujo` (manijas, teclado, VIVA): un modelo nuevo solo trae datos.
const SIM = { modelos: {} };
const XP_SUMA = {};   // lecciones con práctica añadida (el empaquetador las reconoce por aquí)
const XP_CAMBIA = {};   // lecciones con pasos cambiados por xpCambia (también las reconoce el empaquetador)
const XP_CAMBIA_FALLA = [];   // lo que xpCambia no pudo cambiar: ma-hilo exige que quede vacía

// Cambia pasos de una explicación ya escrita (spec 2026-12-03-ma-hilo), sin tocar su archivo. La clave es un trozo del texto
// del paso viejo que aparece en un solo paso; el valor, el paso nuevo, una lista (para meter pasos antes o después) o una
// función (viejo) → paso | lista | null (null lo quita). Cada paso nuevo queda en el capítulo del viejo; si el viejo empezaba
// con «Tu turno.», el nuevo también. La clave '^' añade al principio (después de la primera explicación) y '$', antes del cierre.
function xpCambia(id, cambios) {
  const L = EXPLORA[id];
  if (!L) return void XP_CAMBIA_FALLA.push(`${id} no tiene explicación`);   // una prueba que carga solo parte de las explicaciones
  const turno = '**Tu turno.** ';
  for (const [clave, nuevo] of Object.entries(cambios)) {
    let i, quita = 1;
    if (clave === '^') { i = 1; quita = 0; } else if (clave === '$') { i = L.pasos.findIndex(p => p.tipo === 'cierre'); quita = 0; if (i < 0) i = L.pasos.length; } else {
      const hay = L.pasos.map((p, k) => ((p.texto || '').includes(clave) ? k : -1)).filter(k => k >= 0);
      if (hay.length !== 1) { XP_CAMBIA_FALLA.push(`«${clave}» aparece en ${hay.length} pasos de ${id}`); continue; }
      i = hay[0];
    }
    const viejo = quita ? L.pasos[i] : null, cap = viejo ? viejo.cap : (L.pasos[Math.max(0, i - 1)] || {}).cap || 0;
    const r = typeof nuevo === 'function' ? nuevo(viejo) : nuevo;
    const lista = (Array.isArray(r) ? r : [r]).filter(Boolean).map(p => {
      if (p === viejo) return p;
      const q = { ...p, cap: p.cap ?? cap };
      if (viejo && (viejo.texto || '').startsWith(turno) && q.texto && !q.texto.startsWith(turno) && q.tipo !== 'muestra') q.texto = turno + q.texto;
      return q;
    });
    L.pasos.splice(i, quita, ...lista);
  }
  const hilo = L.pasos.find(p => p.conecta);   // la lección que recuerda el paso del hilo es la que cuenta como anterior
  if (hilo && L.amplia) L.amplia.conecta = hilo.conecta;
  XP_CAMBIA[id] = (XP_CAMBIA[id] || 0) + 1;
}

function xpSuma(id, porCap) {
  const L = EXPLORA[id];
  if (!L) throw new Error(`xpSuma: ${id} no tiene explicación`);
  let n = 0;
  for (const [titulo, nuevos] of Object.entries(porCap)) {
    const c = L.caps.indexOf(titulo);
    if (c < 0 || c === L.caps.length - 1) throw new Error(`xpSuma: ${id} no tiene el capítulo «${titulo}» (o es el problema final)`);
    const fin = L.pasos.reduce((k, p, i) => (p.cap === c ? i : k), -1);
    L.pasos.splice(fin + 1, 0, ...nuevos.map(p => ({ ...p, cap: c, texto: `**Tu turno.** ${p.texto}` })));
    n += nuevos.length;
  }
  XP_SUMA[id] = (XP_SUMA[id] || 0) + n;
}

const simCasi = (a, b) => Math.abs(a - b) < 1e-9;
const simX = x => String(Math.round(x * 100) / 100);                       // en TeX
const simV = x => simX(x).replace('-', '−');                               // en pantalla
const simMil = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' ');   // 10 000

function simHaz(nombre, texto, o, idea) {
  const M = SIM.modelos[nombre];
  if (!M) throw new Error(`simHaz: no hay modelo «${nombre}»`);
  const manijas = (o.mueve || Object.keys(M.mandos)).map(k => ({ k, ...M.mandos[k] }));
  return { tipo: 'simula', sim: nombre, texto, idea, alto: M.alto + (manijas.some(m => !m.en) ? 54 * manijas.filter(m => !m.en).length + 6 : 0), sep: 54, v: { ...M.v, ...o.v }, manijas,
    dib: (v, K) => M.dib(v, K, M.calc(v)), lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)),
    cumple: v => !!o.hasta(M.calc(v), v), sol: o.sol, predice: o.predice || null };
}
function simMira(nombre, texto, v, momentos, idea) {
  const M = SIM.modelos[nombre];
  return xpMira('dibujo', texto, { alto: M.alto, v: { ...M.v, ...v }, dib: (x, K) => M.dib(x, K, M.calc(x)) }, momentos, idea);
}

XP.simula = {
  ini: p => ({ v: { ...p.v }, pred: null }),
  ok: (s, p) => (!p.predice || s.pred != null) && p.cumple(s.v),
  sol: p => ({ v: { ...p.v, ...p.sol }, pred: p.predice ? p.predice.bien : null }),
  lee: (s, p) => p.lee(s.v),
  dice(s, p) {
    if (p.predice && s.pred == null) return 'Antes de mover nada, elige qué crees que va a pasar.';
    if (p.predice && p.cumple(s.v)) return `${s.pred === p.predice.bien ? 'Lo viste venir.' : 'No era eso.'} ${p.predice.porque}`;
    return p.dice(s.v);
  },
};

XPD.simula = (stage, p, s, api) => {
  const pre = p.predice;
  stage.innerHTML = `${pre ? `<div class="xs-pre"><p>${tex(pre.q)}</p><div class="xs-ops">${pre.ops.map((o, k) => `<button type="button" class="xs-op" data-k="${k}">${tex(o)}</button>`).join('')}</div></div>` : ''}<div class="xs-esc"></div>`;
  const box = stage.lastElementChild;
  const pinta = () => {
    if (!pre) return;
    const fin = XP.simula.ok(s, p);
    stage.querySelectorAll('.xs-op').forEach((b, k) => {
      b.classList.toggle('on', s.pred === k); b.disabled = s.pred != null;
      b.classList.toggle('bien', fin && k === pre.bien); b.classList.toggle('mal', fin && s.pred === k && k !== pre.bien);
    });
    box.classList.toggle('xs-espera', s.pred == null); box.inert = s.pred == null;
  };
  const limpia = XPD.dibujo(box, p, { v: { ...s.v } }, { ...api, set(ns, vivo) { s = { ...s, v: ns.v }; api.set(s, vivo); if (!vivo) pinta(); } });
  stage.onclick = e => {
    const b = e.target.closest('.xs-op'); if (!b || s.pred != null) return;
    s = { ...s, pred: +b.dataset.k }; xpTick(); XS.pop(); api.set(s); pinta();
    box.querySelector('svg')?.focus?.({ preventScroll: true });
  };
  pinta();
  return () => limpia?.();
};

// ------------------------------------------------------------------------------------------------- línea de tiempo
// Los hitos van en su orden verdadero; las fichas salen revueltas. Los años ya están en la línea: se ordena por causa.
function xpLinea(texto, o, idea) {
  const n = o.hitos.length, w = Math.min(136, 480 / (n - 1) - 20), x = i => 50 + i * 240 / (n - 1), cx = i => xpClamp(x(i), w / 2 + 2, 338 - w / 2), y = i => (i % 2 ? 150 : 42);
  const fichas = o.hitos.map((_, i) => o.hitos[(i + 2) % n][1]);   // revueltas, siempre igual
  return xpHaz('fichas', texto, { linea: o.hitos, alto: 192, v: {}, pista: o.pista,
    slots: o.hitos.map((h, i) => ({ x: cx(i), y: y(i), w, h: 40 })),
    fichas: [...fichas, ...(o.sobra || [])], meta: o.hitos.map(h => h[1]),
    fondo: K => K.ar(16, 96, 326, 96, 'lm') + o.hitos.map((h, i) => K.l(x(i), i % 2 ? 96 : 62, x(i), i % 2 ? 130 : 96, 'la') + K.c(x(i), 96, 4.5, 'fA')
      + K.t(x(i), i % 2 ? 86 : 116, h[0], 's')).join(''),
    lee: q => (q.every((l, i) => l[0] === o.hitos[i][1]) ? `De ${o.hitos[0][0]} a ${o.hitos[n - 1][0]}: $${o.hitos[n - 1][0] - o.hitos[0][0]}$ años` : '') }, idea);
}

// ------------------------------------------------------------------------------------------------------- modelos
// Circuito de una pila y un bombillo: I = V / R, P = V · I.
SIM.modelos.circuito = {
  alto: 150, v: { V: 6, R: 3 },
  mandos: { V: { min: 1, max: 12, paso: 1, et: 'Voltaje de la pila (V)' }, R: { min: 1, max: 6, paso: 1, et: 'Resistencia (Ω)' } },
  calc: v => ({ I: v.V / v.R, P: v.V * v.V / v.R }),
  dib(v, K, c) {
    const luz = Math.min(1, c.I / 6), t = K.n(Math.max(0.22, 1.5 / c.I));
    let h = `<path class="xl la xv-fluye" d="M60 122 L60 34 L280 34 L280 122 Z" style="animation-duration:${t}s"/>`;
    h += K.r(46, 64, 28, 28, 'fop', 0) + K.l(46, 72, 74, 72) + K.l(53, 84, 67, 84, 'gr') + K.t(40, 83, `${v.V} V`, 's', 'end');
    h += K.r(138, 26, 64, 16, 'fop', 0) + K.pl([[138, 34], [146, 26], [158, 42], [170, 26], [182, 42], [194, 26], [202, 34]], 'lf') + K.t(170, 16, `${v.R} Ω`, 's tf');
    h += K.r(264, 62, 32, 32, 'fop', 0) + `<circle class="xf fG sn" cx="280" cy="78" r="${K.n(14 + 15 * luz)}" opacity="${K.n(0.12 + 0.4 * luz)}"/>` + K.c(280, 78, 13, 'fg');
    h += K.t(170, 76, 'corriente', 's tm') + VV.num(170, 104, simV(c.I), 'A') + K.t(170, 140, `potencia ${simV(c.P)} W`, 's tm');
    return h;
  },
  lee: (v, c) => `$I = \\dfrac{V}{R} = \\dfrac{${v.V}}{${v.R}} = ${simX(c.I)}\\ \\text{A}$`,
  dice: (v, c) => (c.I >= 4 ? 'Mucha corriente: el bombillo brilla fuerte.' : c.I <= 1 ? 'Poca corriente: el bombillo apenas alumbra.' : 'Más voltaje empuja más; más resistencia estorba más.'),
};

// Onda en una cuerda donde siempre viaja a 8 m/s: λ = v / f. Se ven 8 m de cuerda.
SIM.modelos.onda = {
  alto: 150, v: { f: 2, A: 2 },
  mandos: { f: { min: 1, max: 8, paso: 1, et: 'Frecuencia (ondas por segundo)' }, A: { min: 1, max: 4, paso: 1, et: 'Amplitud (cuadros)' } },
  calc: v => ({ lam: 8 / v.f }),
  dib(v, K, c) {
    const X = m => 20 + m * 37.5, y0 = 70, u = 12;
    let h = '';
    for (let k = -4; k <= 4; k++) h += K.l(20, y0 + k * u, 320, y0 + k * u, k ? 'ls' : 'lm d');
    const pts = []; for (let m = 0; m <= 8.001; m += 0.04) pts.push([X(m), y0 - v.A * u * Math.sin(2 * Math.PI * m / c.lam)]);
    h += VV.curva(pts) + K.cota(X(0), 130, X(c.lam), 130, '') + K.t(Math.max(52, (X(0) + X(c.lam)) / 2), 147, `una onda: ${simV(c.lam)} m`, 's');
    return h + K.t(320, 147, 'rapidez: 8 m/s', 's tm', 'end');
  },
  lee: (v, c) => `$\\lambda = \\dfrac{v}{f} = \\dfrac{8}{${v.f}} = ${simX(c.lam)}\\ \\text{m}$`,
  dice: v => `En 8 m caben ${v.f} ${v.f === 1 ? 'onda' : 'ondas'}. La amplitud cambia la altura, no la longitud.`,
};

// Un bloque en agua: flota si su densidad (masa entre volumen) es menor que 1 g/cm³.
SIM.modelos.flota = {
  alto: 160, v: { m: 60, vol: 100 },
  mandos: { m: { min: 20, max: 200, paso: 20, et: 'Masa del bloque (g)' }, vol: { min: 50, max: 200, paso: 50, et: 'Volumen del bloque (cm³)' } },
  calc: v => ({ d: v.m / v.vol, hunde: v.m / v.vol > 1 }),
  dib(v, K, c) {
    const lado = 26 + v.vol * 0.17, sup = 60, fondo = 152, top = c.hunde ? fondo - lado : sup - lado * (1 - c.d);
    let h = K.r(100, sup, 160, fondo - sup, 'fa sn', 0) + K.pl([[100, 40], [100, fondo], [260, fondo], [260, 40]]);
    h += K.r(180 - lado / 2, top, lado, lado, c.hunde ? 'fz' : 'fg', 5) + K.t(180, top + lado / 2 + 5, `${v.m} g`, 's');
    h += K.t(50, 62, 'densidad', 's tm') + VV.num(50, 92, simV(c.d)) + K.t(50, 110, 'g/cm³', 's tm');
    return h + K.t(300, 120, 'agua:', 's tm') + K.t(300, 136, '1 g/cm³', 's tm');
  },
  lee: (v, c) => `$d = \\dfrac{m}{V} = \\dfrac{${v.m}}{${v.vol}} = ${simX(c.d)}\\ \\text{g/cm}^3$`,
  dice: (v, c) => (c.hunde ? 'Más densa que el agua: se hunde hasta el fondo.' : simCasi(c.d, 1) ? 'Igual de densa que el agua: queda justo bajo la superficie.'
    : `Menos densa que el agua: flota, con el ${Math.round(c.d * 100)} % bajo el agua.`),
};

// La escala de pH: cada unidad es un factor de 10.
SIM.modelos.ph = {
  alto: 150, v: { pH: 7 },
  mandos: { pH: { min: 0, max: 14, paso: 1, et: 'pH de la sustancia' } },
  calc: v => ({ veces: 10 ** Math.abs(7 - v.pH), lado: v.pH < 7 ? 'ácida' : v.pH > 7 ? 'básica' : 'neutra' }),
  dib(v, K, c) {
    let h = '';
    for (let k = 0; k <= 14; k++) h += `<rect class="xf ${k < 7 ? 'fF' : k > 7 ? 'fA' : 'fo'} sn" x="${20 + k * 20}" y="98" width="19" height="18" rx="3" opacity="${k === 7 ? 1 : K.n(0.2 + 0.8 * Math.abs(k - 7) / 7)}"/>`;
    const x = 29.5 + v.pH * 20;
    h += K.p([[x - 7, 84], [x + 7, 84], [x, 95]], 'fk') + K.t(20, 136, '0 · muy ácido', 's tm', 'start') + K.t(170, 136, '7', 's tm') + K.t(320, 136, 'muy básico · 14', 's tm', 'end');
    h += v.pH === 7 ? VV.num(170, 44, 'neutra') + K.t(170, 66, 'como el agua pura', 's tm')
      : VV.num(170, 44, `× ${simMil(c.veces)}`, '', v.pH < 7 ? 'tf' : 'ta') + K.t(170, 66, `veces más ${c.lado} que el agua pura`, 's tm');
    return h;
  },
  lee: v => (v.pH === 7 ? '$\\text{pH } 7$' : `$10^{${Math.abs(7 - v.pH)}} = ${simMil(10 ** Math.abs(7 - v.pH)).replace(/ /g, '\\,')}$`),
  dice: (v, c) => (v.pH === 7 ? 'Ni ácida ni básica. Cada paso que te alejes del 7 multiplica por 10.' : `A ${Math.abs(7 - v.pH)} ${Math.abs(7 - v.pH) === 1 ? 'paso' : 'pasos'} del 7: un 10 por cada paso. Es ${c.lado}.`),
};

// Ácido más base: cada H⁺ se junta con un OH⁻ y forma agua. Lo que sobra decide.
SIM.modelos.neutraliza = {
  alto: 150, v: { ac: 6, ba: 0 },
  mandos: { ac: { min: 1, max: 8, paso: 1, et: 'Gotas de ácido' }, ba: { min: 0, max: 10, paso: 1, et: 'Gotas de base' } },
  calc: v => ({ sobra: v.ac - v.ba, agua: Math.min(v.ac, v.ba) }),
  dib(v, K, c) {
    const tono = c.sobra > 0 ? 'ff' : c.sobra < 0 ? 'fa' : 'fo';
    let h = K.r(86, 50, 168, 90, `${tono} sn`, 0) + K.pl([[86, 30], [86, 140], [254, 140], [254, 30]]);
    for (let i = 0; i < Math.max(v.ac, v.ba); i++) {
      const x = 106 + (i % 5) * 32, y = 74 + Math.floor(i / 5) * 40, par = i < c.agua;
      h += K.c(x, y, 13, par ? 'fo' : c.sobra > 0 ? 'fF' : 'fA') + K.t(x, y + 4, par ? 'H₂O' : c.sobra > 0 ? 'H⁺' : 'OH⁻', `s${par ? '' : ' tc'}`);
    }
    return h + K.t(170, 22, c.sobra > 0 ? `sobran ${c.sobra} H⁺: ácida` : c.sobra < 0 ? `sobran ${-c.sobra} OH⁻: básica` : 'no sobra nada: neutra', '');
  },
  lee: (v, c) => `$${v.ac}\\ \\text{H}^+ + ${v.ba}\\ \\text{OH}^- \\to ${c.agua}\\ \\text{H}_2\\text{O}$`,
  dice: (v, c) => (c.sobra > 0 ? 'Cada gota de base apaga una de ácido. Todavía sobra ácido.' : c.sobra < 0 ? 'Te pasaste: ya no queda ácido y sobra base.' : 'Tantas de base como de ácido: todo se volvió agua (y sal).'),
};

// Cuadro de Punnett de un gen con dominancia completa. a, b: 0 = AA, 1 = Aa, 2 = aa.
const SIM_GEN = ['AA', 'Aa', 'aa'];
SIM.modelos.punnett = {
  alto: 170, v: { a: 1, b: 1 },
  mandos: { a: { min: 0, max: 2, paso: 1, et: 'Progenitor 1', rot: v => SIM_GEN[v.a] }, b: { min: 0, max: 2, paso: 1, et: 'Progenitor 2', rot: v => SIM_GEN[v.b] } },
  calc(v) {
    const hijos = [...SIM_GEN[v.a]].flatMap(x => [...SIM_GEN[v.b]].map(y => (x <= y ? x + y : y + x)));
    return { hijos, dom: hijos.filter(g => g.includes('A')).length };
  },
  dib(v, K, c) {
    const x0 = 96, y0 = 46, w = 62, hh = 52, A = [...SIM_GEN[v.a]], B = [...SIM_GEN[v.b]];
    let h = K.t(x0 - 46, y0 + hh + 5, 'P1', 's tm') + K.t(x0 + w, 14, 'P2', 's tm');
    B.forEach((g, j) => { h += K.t(x0 + (j + 0.5) * w, y0 - 10, g, 'b'); });
    A.forEach((g, i) => { h += K.t(x0 - 16, y0 + (i + 0.5) * hh + 6, g, 'b'); });
    c.hijos.forEach((g, k) => { const i = Math.floor(k / 2), j = k % 2; h += K.r(x0 + j * w + 2, y0 + i * hh + 2, w - 4, hh - 4, g.includes('A') ? 'fa' : 'ff', 8) + K.t(x0 + (j + 0.5) * w, y0 + (i + 0.5) * hh + 6, g, 'b'); });
    return h + VV.num(284, 76, `${c.dom} de 4`) + K.t(284, 94, 'dominante', 's tm') + VV.num(284, 132, `${4 - c.dom} de 4`, '', 'tf') + K.t(284, 150, 'recesivo', 's tm');
  },
  lee: (v, c) => `$\\text{${SIM_GEN[v.a]}} \\times \\text{${SIM_GEN[v.b]}}$ · dominante $\\tfrac{${c.dom}}{4}$ · recesivo $\\tfrac{${4 - c.dom}}{4}$`,
  dice: (v, c) => (c.dom === 4 ? 'Todos reciben al menos una A: todos muestran el rasgo dominante.' : c.dom === 0 ? 'Nadie tiene una A que dar: todos muestran el rasgo recesivo.'
    : `De cada 4 hijos se esperan ${c.dom} con el rasgo dominante y ${4 - c.dom} con el recesivo.`),
};

// Pirámide de energía: a cada nivel le llega la décima parte del anterior.
const SIM_NIVEL = ['Productores', 'Herbívoros', 'Carnívoros', 'Supercarnívoros'];
SIM.modelos.piramide = {
  alto: 170, v: { E: 10000, n: 1 },
  mandos: { E: { min: 1000, max: 10000, paso: 1000, et: 'Energía que captan los productores (kJ)', rot: v => `${v.E / 1000}k` }, n: { min: 1, max: 4, paso: 1, et: 'Nivel que miras' } },
  calc: v => ({ niv: [0, 1, 2, 3].map(k => v.E / 10 ** k), llega: v.E / 10 ** (v.n - 1) }),
  dib(v, K, c) {
    const cx = 216, an = [220, 164, 108, 62];
    let h = '';
    c.niv.forEach((e, k) => {
      const y = 132 - k * 40, w = an[k];
      h += K.r(cx - w / 2, y, w, 34, k === v.n - 1 ? 'fa' : 'fc', 7) + K.t(cx, y + 22, `${simMil(e)} kJ`, k === v.n - 1 ? '' : 's') + K.t(cx - w / 2 - 6, y + 22, SIM_NIVEL[k], `s${k === v.n - 1 ? '' : ' tm'}`, 'end');
      if (k) h += K.t(cx + w / 2 + 8, y + 22, '÷ 10', 's tf', 'start');
    });
    return h;
  },
  lee: (v, c) => (v.n === 1 ? `$${simMil(v.E).replace(/ /g, '\\,')}\\ \\text{kJ}$` : `$${simMil(v.E).replace(/ /g, '\\,')}${' \\div 10'.repeat(v.n - 1)} = ${simMil(c.llega).replace(/ /g, '\\,')}\\ \\text{kJ}$`),
  dice: (v, c) => (v.n === 1 ? 'Los productores captan la energía del sol. Sube de nivel y mira cuánta llega.' : `Al nivel ${v.n} llegan ${simMil(c.llega)} kJ: en cada paso solo pasa el 10 %; el resto sale como calor o no se come.`),
};

// Gas en un cilindro con pistón: P = (T / 300) · (8 / V) atm. A 300 K y 4 L, 2 atm.
SIM.modelos.gas = {
  alto: 150, v: { V: 4, T: 300 },
  mandos: { V: { min: 1, max: 8, paso: 1, et: 'Volumen (L)' }, T: { min: 150, max: 600, paso: 150, et: 'Temperatura (K)' } },
  calc: v => ({ P: v.T / 300 * 8 / v.V }),
  dib(v, K, c) {
    const x0 = 24, w = v.V * 27, cal = v.T >= 450;
    let h = K.r(x0, 36, 232, 84, 'fc', 4) + K.r(x0, 36, w, 84, cal ? 'ff' : 'fa', 4);
    h += VV.particulas(x0 + 4, 40, w - 8, 76, 10, { r: 3.5, t: K.n(1.5 * Math.sqrt(300 / v.T)), a: 14, tono: cal ? 'fF' : 'fA' });
    h += K.r(x0 + w, 34, 10, 88, 'fz', 3) + K.l(x0 + w + 10, 78, 262, 78, 'gr') + K.t(x0 + 4, 140, `${v.V} L · ${v.T} K`, 's tm', 'start');
    return h + K.t(302, 60, 'presión', 's tm') + VV.num(302, 90, simV(c.P)) + K.t(302, 108, 'atm', 's tm');
  },
  lee: (v, c) => `$P \\cdot V = ${simX(c.P)} \\cdot ${v.V} = ${simX(c.P * v.V)}$`,
  dice: v => `A ${v.T} K, presión por volumen da ${simV(v.T / 300 * 8)} atm·L. Menos espacio, más choques.`,
};

// Dos empujes sobre un bloque: la fuerza neta entre la masa da la aceleración.
SIM.modelos.fuerzas = {
  alto: 150, v: { F1: 6, F2: 2, m: 2 },
  mandos: { F1: { min: 0, max: 10, paso: 1, et: 'Empuje a la derecha (N)' }, F2: { min: 0, max: 10, paso: 1, et: 'Empuje a la izquierda (N)' }, m: { min: 1, max: 5, paso: 1, et: 'Masa del bloque (kg)' } },
  calc: v => ({ neta: v.F1 - v.F2, a: (v.F1 - v.F2) / v.m }),
  dib(v, K, c) {
    const w = 36 + v.m * 8, y = 104;
    let h = VV.suelo(y) + VV.bloque(170, y, w, 40, `${v.m} kg`);
    if (v.F1) h += VV.flecha(170 + w / 2 + 2, y - 20, 170 + w / 2 + 2 + v.F1 * 9.5, y - 20, 'la') + K.t(170 + w / 2 + 6 + v.F1 * 4.7, y - 28, `${v.F1} N`, 's ta');
    if (v.F2) h += VV.flecha(170 - w / 2 - 2, y - 20, 170 - w / 2 - 2 - v.F2 * 9.5, y - 20, 'lf') + K.t(170 - w / 2 - 6 - v.F2 * 4.7, y - 28, `${v.F2} N`, 's tf');
    h += c.neta ? VV.flecha(170, 126, 170 + c.neta * 9.5, 126, 'lg') + K.t(170 + c.neta * 4.7, 144, `neta: ${Math.abs(c.neta)} N`, 's tg') : K.t(170, 140, 'fuerza neta: 0 N', 's tg');
    return h + K.t(170, 26, `aceleración: ${simV(c.a)} m/s²`, '');
  },
  lee: (v, c) => `$a = \\dfrac{F_{\\text{neta}}}{m} = \\dfrac{${v.F1} - ${v.F2}}{${v.m}} = ${simX(c.a)}\\ \\text{m/s}^2$`,
  dice: (v, c) => (c.neta === 0 ? 'Los empujes se anulan: el bloque no cambia su movimiento.' : `Gana el empuje a la ${c.neta > 0 ? 'derecha' : 'izquierda'}: el bloque acelera hacia allá.`),
};

// Un carro de 2 kg baja sin roce desde 10 m (g = 10): la potencial se vuelve cinética y la suma no cambia.
SIM.modelos.energia = {
  alto: 170, v: { h: 10 },
  mandos: { h: { min: 0, max: 10, paso: 0.5, et: 'Altura del carro (m)' } },
  calc: v => ({ Ep: 20 * v.h, Ec: 200 - 20 * v.h, vel: Math.sqrt(20 * (10 - v.h)) }),
  dib(v, K, c) {
    const Y = h => 150 - h * 11.5, X = h => 26 + Math.acos(xpClamp(2 * h / 10 - 1, -1, 1)) / Math.PI * 150;
    const pts = []; for (let h = 10; h >= -0.001; h -= 0.25) pts.push([X(h), Y(h)]);
    let h = K.pl([[14, Y(10)], ...pts, [196, Y(0)]], 'gr') + K.l(X(v.h), Y(v.h), X(v.h), 150, 'lm d') + K.l(14, 152, 196, 152, 'lm');
    h += VV.bola(X(v.h), Y(v.h) - 10, 9, 'fA') + K.t(Math.min(170, X(v.h) + 16), Math.max(16, Y(v.h) - 16), `${simV(v.h)} m`, 's', 'start');
    h += VV.barra(214, 44, 112, 12, c.Ep / 200, 'fG', 'Potencial', `${simV(c.Ep)} J`) + VV.barra(214, 92, 112, 12, c.Ec / 200, 'fA', 'Cinética', `${simV(c.Ec)} J`);
    return h + K.t(214, 132, 'Total: 200 J', 's tm', 'start') + K.t(214, 152, `Rapidez: ${Math.round(c.vel * 10) / 10} m/s`, 's', 'start');
  },
  lee: (v, c) => `$E_p + E_c = ${simX(c.Ep)} + ${simX(c.Ec)} = 200\\ \\text{J}$`,
  dice: v => (v.h === 10 ? 'Arriba y quieto: toda la energía es potencial.' : v.h === 0 ? 'Abajo: toda se volvió cinética. Va a su máxima rapidez.' : 'Lo que pierde de potencial lo gana de cinética: la suma no cambia.'),
};

// Hielo a −40 °C en la estufa: sube, se queda en 0 mientras se derrite, sube y se queda en 100 mientras hierve.
SIM.modelos.calienta = {
  alto: 170, v: { t: 0 },
  mandos: { t: { min: 0, max: 12, paso: 1, et: 'Minutos en la estufa' } },
  calc(v) {
    const t = v.t, T = t <= 1 ? -40 + 40 * t : t <= 5 ? 0 : t <= 9 ? (t - 5) * 25 : 100;   // el hielo se calienta más rápido que el agua
    return { T, plano: (t > 1 && t < 5) || t > 9, estado: t <= 1 ? 'sólido' : t < 5 ? 'se derrite' : t <= 9 ? 'líquido' : 'hierve',
      sueltas: xpClamp(Math.round((t - 1) * 9 / 4), 0, 9), gas: xpClamp(Math.round((t - 9) * 3), 0, 9) };
  },
  dib(v, K, c) {
    const T = t => SIM.modelos.calienta.calc({ t }).T, px = t => 160 + t * 13.5, py = g => 136 - (g + 20) * 0.78;
    let h = K.pl([[18, 46], [18, 150], [112, 150], [112, 46]]);
    for (let i = 0; i < 9 - c.sueltas; i++) h += K.c(42 + (i % 3) * 23, 136 - Math.floor(i / 3) * 23, 9, 'fa');
    if (c.sueltas - c.gas > 0) h += VV.particulas(22, 96, 86, 50, c.sueltas - c.gas, { r: 8, a: 7, t: 2.2, tono: 'fa', semilla: 3 });
    if (c.gas) h += VV.particulas(22, 50, 86, 50, c.gas, { r: 6, a: 16, t: 0.9, tono: 'ff', semilla: 7 });
    h += K.t(65, 30, `${simV(c.T)} °C`, 'b') + K.t(65, 166, c.estado, 's tm');
    h += K.l(160, 152, 326, 152, 'lm') + K.l(160, 152, 160, 30, 'lm') + K.l(160, py(0), 322, py(0), 'ls') + K.l(160, py(100), 322, py(100), 'ls');
    h += K.t(154, py(0) + 4, '0', 's tm', 'end') + K.t(154, py(100) + 4, '100', 's tm', 'end') + K.t(326, 168, 'minutos', 's tm', 'end') + K.t(164, 24, '°C', 's tm', 'start');
    const todo = [], hecho = [];
    for (let t = 0; t <= 12; t++) { todo.push([px(t), py(T(t))]); if (t <= v.t) hecho.push([px(t), py(T(t))]); }
    return h + K.pl(todo, 'lm d') + (hecho.length > 1 ? VV.curva(hecho) : '') + VV.punto(px(v.t), py(c.T), c.plano ? 'fG' : 'fA');
  },
  lee: (v, c) => `$${simX(c.T)}\\ ^{\\circ}\\text{C}$ · ${c.estado}`,
  dice: (v, c) => (c.plano ? 'Tramo plano: el calor sigue entrando, pero se gasta en soltar las partículas.' : v.t === 5 ? 'Ya todo es líquido: desde aquí la temperatura vuelve a subir.'
    : v.t === 9 ? 'Llegó a 100 °C: empieza a hervir.' : 'La temperatura sube: las partículas se agitan cada vez más.'),
};

// Mercado de un producto: se piden 12 − p (+ 2 por cada punto de ganas) y se ofrecen p (+ 2 por cada punto de cosecha).
SIM.modelos.mercado = {
  alto: 190, v: { p: 9, dem: 0, ofe: 0 },
  mandos: { p: { min: 2, max: 10, paso: 1, et: 'Precio (miles de pesos)' }, dem: { min: -2, max: 2, paso: 1, et: 'Ganas de comprar' }, ofe: { min: -2, max: 2, paso: 1, et: 'Tamaño de la cosecha' } },
  calc(v) {
    const qd = Math.max(0, 12 - v.p + 2 * v.dem), qs = Math.max(0, v.p + 2 * v.ofe);
    return { qd, qs, dif: qs - qd, eq: 6 + v.dem - v.ofe };
  },
  dib(v, K, c) {
    const E = VV.ejes(52, 168, 250, 148, { xmax: 16, ymax: 12, xl: 'cantidad', yl: 'precio' });
    const linea = f => { const l = []; for (let p = 0; p <= 12; p += 0.5) { const q = f(p); if (q >= 0 && q <= 16) l.push([E.px(q), E.py(p)]); } return l; };
    const D = linea(p => 12 - p + 2 * v.dem), O = linea(p => p + 2 * v.ofe), y = E.py(v.p);
    let h = E.h + VV.curva(D, 'lf gr') + VV.curva(O, 'la gr') + K.t(D.at(-1)[0] + 8, D.at(-1)[1] + 4, 'demanda', 's tf', 'start') + K.t(O[0][0] + 10, O[0][1] + (O[0][1] > 160 ? -6 : 4), 'oferta', 's ta', 'start');
    h += K.l(52, y, 302, y, 'lm d') + K.t(46, y + 4, v.p, 's', 'end');
    if (c.dif) h += K.l(E.px(c.qd), y, E.px(c.qs), y, 'lg gr') + K.t(xpClamp((E.px(c.qd) + E.px(c.qs)) / 2, 90, 280), y - 9, c.dif > 0 ? `sobran ${c.dif}` : `faltan ${-c.dif}`, 's tg');
    return h + K.c(E.px(c.qd), y, 5.5, 'fF') + K.c(E.px(c.qs), y, 5.5, 'fA') + (c.dif ? '' : VV.punto(E.px(c.qs), y, 'fG'));
  },
  lee: (v, c) => `Se ofrecen $${c.qs}$ y se piden $${c.qd}$${c.dif ? ` · ${c.dif > 0 ? 'sobran' : 'faltan'} $${Math.abs(c.dif)}$` : ''}`,
  dice: (v, c) => (c.dif > 0 ? 'Sobra producto: para venderlo, los vendedores bajan el precio.' : c.dif < 0 ? 'Falta producto: hay quien paga más, y el precio sube.' : 'Se ofrece justo lo que se pide: este es el precio de equilibrio.'),
};
;
//#archivo js/explora-simula-2.js
// Explora · segunda tanda de modelos del kit SIM (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-simula.js.

// Mezclar agua caliente (80 °C) con fría (20 °C): la mezcla queda en el promedio que pesa cada cantidad.
SIM.modelos.mezcla = {
  alto: 160, v: { a: 2, b: 2 },
  mandos: { a: { min: 1, max: 4, paso: 1, et: 'Vasos de agua caliente (80 °C)' }, b: { min: 1, max: 4, paso: 1, et: 'Vasos de agua fría (20 °C)' } },
  calc: v => ({ T: (80 * v.a + 20 * v.b) / (v.a + v.b) }),
  dib(v, K, c) {
    const vaso = (x, n, cls, t) => K.r(x - 26, 132 - n * 22, 52, n * 22, `${cls} sn`, 0) + K.pl([[x - 26, 34], [x - 26, 132], [x + 26, 132], [x + 26, 34]]) + K.t(x, 150, t, 's tm');
    const f = (c.T - 20) / 60;
    let h = vaso(52, v.a, 'ff', '80 °C') + vaso(130, v.b, 'fa', '20 °C') + VV.flecha(166, 90, 206, 90, 'lm');
    h += K.r(222, 132 - (v.a + v.b) * 11, 96, (v.a + v.b) * 11, 'fa sn', 0) + `<rect class="xf ff sn" x="222" y="${K.n(132 - (v.a + v.b) * 11)}" width="96" height="${(v.a + v.b) * 11}" opacity="${K.n(f)}"/>`;
    return h + K.pl([[222, 34], [222, 132], [318, 132], [318, 34]]) + VV.num(270, 28, simV(c.T), '°C') + K.t(270, 150, 'la mezcla', 's tm');
  },
  lee: (v, c) => `$\\dfrac{${v.a} \\cdot 80 + ${v.b} \\cdot 20}{${v.a} + ${v.b}} = ${simX(c.T)}\\ ^{\\circ}\\text{C}$`,
  dice: (v, c) => (v.a === v.b ? 'Cantidades iguales: queda justo en la mitad, 50 °C.' : `Hay más agua ${v.a > v.b ? 'caliente' : 'fría'}: la mezcla queda más cerca de ${v.a > v.b ? 80 : 20} °C.`),
};

// Ósmosis: una célula con 5 de sal por dentro. El agua va hacia donde hay más sal.
SIM.modelos.osmosis = {
  alto: 160, v: { fuera: 1 },
  mandos: { fuera: { min: 0, max: 10, paso: 1, et: 'Sal en el agua de afuera' } },
  calc: v => ({ neto: 5 - v.fuera, r: 34 + (5 - v.fuera) * 3.2 }),
  dib(v, K, c) {
    let h = K.r(20, 14, 200, 136, 'fc', 10) + VV.particulas(26, 20, 188, 124, v.fuera * 2, { r: 2.6, a: 4, t: 3, tono: 'fF', semilla: 5 });
    h += K.c(120, 82, c.r, 'fa') + VV.particulas(120 - c.r * 0.6, 82 - c.r * 0.6, c.r * 1.2, c.r * 1.2, 10, { r: 2.6, a: 3, t: 3, tono: 'fF', semilla: 9 });
    if (c.neto > 0) h += VV.flecha(34, 82, 120 - c.r - 4, 82, 'la') + VV.flecha(206, 82, 120 + c.r + 4, 82, 'la');
    if (c.neto < 0) h += VV.flecha(120 - c.r - 2, 82, 30, 82, 'la') + VV.flecha(120 + c.r + 2, 82, 210, 82, 'la');
    h += K.t(280, 40, 'sal adentro', 's tm') + VV.num(280, 68, '5') + K.t(280, 100, 'sal afuera', 's tm') + VV.num(280, 128, v.fuera, '', 'tf');
    return h;
  },
  lee: (v, c) => (c.neto === 0 ? 'Igual de salado adentro y afuera' : `El agua ${c.neto > 0 ? 'entra' : 'sale'}: hay más sal ${c.neto > 0 ? 'adentro' : 'afuera'}`),
  dice: (v, c) => (c.neto === 0 ? 'Entra tanta agua como sale: la célula conserva su tamaño.' : c.neto > 0 ? 'Afuera hay menos sal: el agua entra y la célula se hincha.' : 'Afuera hay más sal: el agua sale y la célula se arruga.'),
};

// Un rayo de luz llega a una superficie: se refleja con el mismo ángulo y, si abajo hay otro material, se dobla al entrar.
SIM.modelos.rayo = {
  alto: 170, v: { i: 30, n: 1 },
  mandos: { i: { min: 10, max: 80, paso: 10, et: 'Ángulo con que llega (grados)' }, n: { min: 1, max: 2, paso: 0.5, et: 'Cuánto frena la luz el material de abajo' } },
  calc: v => ({ refl: v.i, refr: v.n === 1 ? v.i : Math.round(Math.asin(Math.sin(v.i * Math.PI / 180) / v.n) * 18000 / Math.PI) / 100 }),
  dib(v, K, c) {
    const O = [170, 86], L = 74, g = a => a * Math.PI / 180;
    const P = (a, s) => [O[0] + s * L * Math.sin(g(a)), O[1] - L * Math.cos(g(a))];   // punto arriba, a `a` grados de la normal
    const A = P(v.i, -1), B = P(c.refl, 1), C = [O[0] + L * Math.sin(g(c.refr)), O[1] + L * Math.cos(g(c.refr))];
    let h = K.r(20, 86, 300, 80, v.n > 1 ? 'fa sn' : 'fc sn', 0) + K.l(20, 86, 320, 86) + K.l(170, 8, 170, 164, 'lm d');
    h += VV.flecha(A[0], A[1], O[0], O[1], 'lg') + K.t(A[0] - 6, A[1] + 4, 'llega', 's tm', 'end');
    if (v.n > 1) h += VV.flecha(O[0], O[1], B[0], B[1], 'lg') + K.t(B[0] + 6, B[1] + 4, `rebota a ${simV(c.refl)}°`, 's', 'start');   // sin cambio de material no hay superficie que refleje
    h += VV.flecha(O[0], O[1], C[0], C[1], v.n > 1 ? 'la' : 'lm') + K.t(Math.min(C[0] + 8, 250), Math.min(162, C[1] + 2), `sigue a ${Math.round(c.refr)}°`, 's', 'start');
    return h + K.t(28, 104, v.n > 1 ? (v.n > 1.5 ? 'cristal denso' : 'vidrio') : 'aire', 's tm', 'start') + K.t(28, 78, 'aire', 's tm', 'start') + K.t(164, 162, 'normal', 's tm', 'end');
  },
  lee: (v, c) => (v.n === 1 ? `Llega a $${v.i}^{\\circ}$ y sigue derecho` : '') || `Llega a $${v.i}^{\\circ}$ · rebota a $${v.i}^{\\circ}$ · entra a $${Math.round(c.refr)}^{\\circ}$`,
  dice: v => (v.n === 1 ? 'Abajo también hay aire: no hay superficie que la refleje ni la doble, y la luz sigue derecho.' : 'Al entrar a un material que la frena, la luz se acerca a la normal.'),
};

// Un átomo: los protones dicen qué elemento es; los neutrones, su masa; los electrones, su carga.
const SIM_ELEM = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'];
const SIM_ELEMN = ['', 'hidrógeno', 'helio', 'litio', 'berilio', 'boro', 'carbono', 'nitrógeno', 'oxígeno', 'flúor', 'neón'];
SIM.modelos.atomo = {
  alto: 160, v: { p: 1, n: 0, e: 1 },
  mandos: { p: { min: 1, max: 10, paso: 1, et: 'Protones' }, n: { min: 0, max: 10, paso: 1, et: 'Neutrones' }, e: { min: 0, max: 10, paso: 1, et: 'Electrones' } },
  calc: v => ({ sim: SIM_ELEM[v.p], nombre: SIM_ELEMN[v.p], masa: v.p + v.n, carga: v.p - v.e }),
  dib(v, K, c) {
    const cx = 110, cy = 80, pos = (k, r0) => { const a = k * 2.4, r = r0 * Math.sqrt((k + 0.5) / 20); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    let h = `<circle class="xl lm d" cx="${cx}" cy="${cy}" r="46"/><circle class="xl lm d" cx="${cx}" cy="${cy}" r="66"/>`;
    for (let k = 0; k < v.p + v.n; k++) { const q = pos(k, 30); h += K.c(q[0], q[1], 5.5, k < v.p ? 'fF' : 'fz'); }
    for (let k = 0; k < v.e; k++) { const dentro = k < 2, m = dentro ? Math.min(2, v.e) : v.e - 2, a = (dentro ? k : k - 2) / m * 2 * Math.PI - 1.2, r = dentro ? 46 : 66; h += K.c(cx + r * Math.cos(a), cy + r * Math.sin(a), 4.5, 'fA'); }
    const carga = c.carga === 0 ? '' : `${Math.abs(c.carga) > 1 ? Math.abs(c.carga) : ''}${c.carga > 0 ? '+' : '−'}`;
    h += VV.num(268, 62, c.sim) + K.t(240, 44, c.masa, 's', 'end') + K.t(296, 44, carga, 's tf', 'start') + K.t(268, 86, c.nombre, 's tm');
    return h + K.t(268, 112, `masa ${c.masa}`, 's') + K.t(268, 132, c.carga === 0 ? 'neutro' : `ion ${carga}`, `s${c.carga ? ' tf' : ''}`);
  },
  lee: (v, c) => `$^{${c.masa}}\\text{${c.sim}}$ · masa $${v.p} + ${v.n} = ${c.masa}$ · carga $${v.p} - ${v.e} = ${c.carga}$`,
  dice: (v, c) => `Con ${v.p} ${v.p === 1 ? 'protón' : 'protones'} es ${c.nombre}. ${c.carga === 0 ? 'Tantos electrones como protones: neutro.' : c.carga > 0 ? 'Le faltan electrones: ion positivo.' : 'Le sobran electrones: ion negativo.'}`,
};

// Diluir: los gramos de soluto no cambian; al agregar agua baja la concentración.
SIM.modelos.diluye = {
  alto: 160, v: { g: 40, V: 2 },
  mandos: { g: { min: 10, max: 60, paso: 10, et: 'Soluto (g)' }, V: { min: 1, max: 6, paso: 1, et: 'Volumen de la disolución (L)' } },
  calc: v => ({ conc: v.g / v.V }),
  dib(v, K, c) {
    const top = 140 - v.V * 17;
    let h = K.r(60, top, 110, v.V * 17, 'fc sn', 0) + `<rect class="xf fA sn" x="60" y="${top}" width="110" height="${v.V * 17}" opacity="${K.n(Math.min(0.9, 0.08 + c.conc / 70))}"/>`;
    h += VV.particulas(64, top + 4, 102, v.V * 17 - 8, v.g / 5, { r: 2.6, a: 5, t: 2.6, tono: 'fk', semilla: 4 }) + K.pl([[60, 30], [60, 140], [170, 140], [170, 30]]);
    for (let k = 1; k <= 6; k++) h += K.l(170, 140 - k * 17, 178, 140 - k * 17, 'lm') + (k % 2 ? '' : K.t(182, 144 - k * 17, `${k} L`, 's tm', 'start'));
    return h + K.t(270, 50, 'concentración', 's tm') + VV.num(270, 82, simV(c.conc)) + K.t(270, 102, 'g por litro', 's tm') + K.t(115, 156, `${v.g} g de soluto`, 's');
  },
  lee: (v, c) => `$C = \\dfrac{\\text{soluto}}{\\text{volumen}} = \\dfrac{${v.g}}{${v.V}} = ${simX(c.conc)}\\ \\text{g/L}$`,
  dice: v => `Los ${v.g} g siguen ahí: con más agua quedan más repartidos, y con menos, más juntos.`,
};

// Inflación: un salario de 10 canastas. Si los precios suben más que el salario, alcanza para menos.
SIM.modelos.precios = {
  alto: 160, v: { s: 0, i: 10 },
  mandos: { s: { min: 0, max: 20, paso: 5, et: 'Cuánto sube el salario (%)' }, i: { min: 0, max: 20, paso: 5, et: 'Cuánto suben los precios (%)' } },
  calc: v => ({ alcanza: Math.round(1000 * (100 + v.s) / (100 + v.i)) / 100 }),
  dib(v, K, c) {
    let h = VV.barra(30, 34, 170, 14, (100 + v.s) / 125, 'fA', 'Salario', `${100 + v.s}`) + VV.barra(30, 78, 170, 14, (100 + v.i) / 125, 'fF', 'Precio de 10 canastas', `${100 + v.i}`);
    for (let k = 0; k < 12; k++) { const lleno = xpClamp(c.alcanza - k, 0, 1), x = 34 + k * 14.5; h += K.r(x, 118, 11, 22, 'fc', 3) + (lleno > 0 ? `<rect class="xf fG sn" x="${x}" y="${K.n(140 - 22 * lleno)}" width="11" height="${K.n(22 * lleno)}" rx="2"/>` : ''); }
    return h + K.t(30, 110, 'Canastas que alcanzas a comprar', 's tm', 'start') + VV.num(272, 82, simV(c.alcanza), '', c.alcanza < 10 ? 'tf' : 'ta') + K.t(272, 102, 'canastas', 's tm') + K.t(272, 124, 'antes: 10', 's tm');
  },
  lee: (v, c) => `$10 \\times \\dfrac{${100 + v.s}}{${100 + v.i}} = ${simX(c.alcanza)}$ canastas`,
  dice: (v, c) => (c.alcanza < 10 ? 'Los precios subieron más que el salario: hay más plata, pero alcanza para menos.' : c.alcanza > 10 ? 'El salario subió más que los precios: alcanza para más.' : 'Subieron igual: alcanza para lo mismo que antes.'),
};

// Interés: 100 mil pesos a una tasa anual. El simple suma lo mismo cada año; el compuesto multiplica.
SIM.modelos.interes = {
  alto: 180, v: { r: 10, t: 0 },
  mandos: { t: { min: 0, max: 10, paso: 1, et: 'Años' }, r: { min: 5, max: 20, paso: 5, et: 'Tasa anual (%)' } },
  calc: v => ({ simple: 100 + v.r * v.t, comp: Math.round(100 * (1 + v.r / 100) ** v.t * 10) / 10 }),
  dib(v, K) {
    const E = VV.ejes(46, 158, 200, 132, { xmax: 10, ymax: 700, xl: 'años' }), f = t => 100 * (1 + v.r / 100) ** t, s = t => 100 + v.r * t;
    const S = [], C = []; for (let t = 0; t <= 10; t++) { S.push([E.px(t), E.py(s(t))]); C.push([E.px(t), E.py(f(t))]); }
    let h = E.h + K.pl(S, 'lm d') + K.pl(C, 'lm d') + VV.curva(S.slice(0, v.t + 1), 'lg gr') + VV.curva(C.slice(0, v.t + 1), 'la gr');
    h += K.c(E.px(v.t), E.py(s(v.t)), 5, 'fG') + K.c(E.px(v.t), E.py(f(v.t)), 5, 'fA') + K.l(46, E.py(200), 246, E.py(200), 'ls') + K.t(40, E.py(200) + 4, '200', 's tm', 'end') + K.t(40, E.py(100) + 4, '100', 's tm', 'end');
    return h + K.t(294, 44, 'compuesto', 's ta') + VV.num(294, 72, simV(Math.round(f(v.t)))) + K.t(294, 108, 'simple', 's tg') + VV.num(294, 136, simV(s(v.t)), '', 'tg');
  },
  lee: (v, c) => `Simple: $100 + ${v.r} \\cdot ${v.t} = ${c.simple}$ · compuesto: $100 \\cdot ${simX(1 + v.r / 100)}^{${v.t}} = ${simX(c.comp)}$`,
  dice: (v, c) => (v.t === 0 ? 'Año cero: los dos empiezan en 100 mil. Avanza los años.' : v.t === 1 ? 'El primer año ganan lo mismo. La diferencia aparece después.' : `El compuesto ya le lleva ${simV(Math.round((c.comp - c.simple) * 10) / 10)} mil al simple: gana interés sobre el interés.`),
};

// Cinco datos en una recta: cuatro quietos (4, 5, 6, 7) y uno que se mueve. La media se deja jalar; la mediana, casi no.
SIM.modelos.media = {
  alto: 150, v: { x: 8 },
  mandos: { x: { min: 0, max: 20, paso: 1, et: 'El quinto dato' } },
  calc(v) { const d = [4, 5, 6, 7, v.x].sort((a, b) => a - b); return { media: (22 + v.x) / 5, mediana: d[2] }; },
  dib(v, K, c) {
    const X = x => 30 + x * 14;
    let h = K.l(30, 100, 310, 100, 'lm');
    for (let x = 0; x <= 20; x += 5) h += K.l(X(x), 96, X(x), 104, 'lm') + K.t(X(x), 120, x, 's tm');
    for (const x of [4, 5, 6, 7]) h += K.c(X(x), 88, 7, 'fz');
    h += K.c(X(v.x), [4, 5, 6, 7].includes(v.x) ? 72 : 88, 7, 'fF');
    h += K.l(X(c.media), 36, X(c.media), 100, 'la') + K.t(xpClamp(X(c.media), 60, 280), 28, `media ${simV(c.media)}`, 's ta');
    return h + K.l(X(c.mediana), 52, X(c.mediana), 100, 'lg d') + K.t(xpClamp(X(c.mediana), 60, 280), 144, `mediana ${c.mediana}`, 's tg');
  },
  lee: (v, c) => `$\\dfrac{4 + 5 + 6 + 7 + ${v.x}}{5} = ${simX(c.media)}$ · el del centro: $${c.mediana}$`,
  dice: (v, c) => (v.x > 9 ? 'Un dato lejano jala la media hacia él; la mediana sigue en el centro del grupo.' : v.x < 3 ? 'Un dato muy bajo también jala la media; la mediana casi no se entera.' : 'Con los datos juntos, la media y la mediana quedan cerca.'),
};
;
//#archivo js/explora-molde.js
// El molde único de una lección, contado como una historia (specs 2026-12-26-molde-unico y 2026-12-27-clases-narradas).
//   La historia (un caso real que deja una pregunta, y un paso con algo de otra lección) → 3 o 4 ideas (se explica dentro de la
//   historia, luego se manipula, luego se practica) → Dónde aparece → El error común → Un problema real y el final de la historia.
// xpMolde(id, { historia, recuerda, ideas: [[título, explicación, paso con predice, ['juego', …]]…], aparece, error, problema, final, cierre })
// Un paso con `conecta: '<lección>'` usa lo aprendido en ella: sale la etiqueta «Lo viste en…» (js/explora.js).
// Los pasos con `relato` cuentan la historia: su frase no entra al resumen del final, que solo guarda los conceptos.
// Los ejercicios van intercalados (`practica`, xpRuta en explora.js): los de cada idea tras ella, «caza-error» tras el error
// común y el resto (el juego en movimiento y la zona de examen) al final. Va después de explora-simula.js.
function xpMolde(id, o) {
  const caps = ['La historia', ...o.ideas.map(x => x[0]), 'Dónde aparece', 'El error común', 'Un problema real'], ult = caps.length - 1;
  EXPLORA[id] = {
    caps, molde: true,
    practica: { ...Object.fromEntries(o.ideas.map(([t, , , juegos]) => [t, juegos])), 'El error común': ['caza-error'] },
    pasos: [
      { ...o.historia, cap: 0, relato: true }, { ...o.recuerda, cap: 0 },
      ...o.ideas.flatMap(([, explica, prueba], k) => [{ ...explica, cap: k + 1 }, { ...prueba, cap: k + 1 }]),
      { ...o.aparece, cap: ult - 2, relato: true },
      { ...o.error, cap: ult - 1 },
      { ...o.problema, cap: ult }, { ...o.final, cap: ult, relato: true },
      { cap: ult, tipo: 'cierre', clave: id, real: '', texto: 'Esto fue lo que construiste. Falta un juego en movimiento y dos preguntas como las del examen.', idea: o.cierre },
    ],
  };
}
const xpLazo = (leccion, paso) => ({ ...paso, conecta: leccion });
;
//#archivo js/explora-ilustra.js
// Explora · ilustraciones con volumen y movimiento (spec 2026-12-04-ilustraciones-vivas). Va después de explora-simula-2.js.
// Kit `IL`: piezas que devuelven SVG (340 de ancho) en estilo plano con volumen: cada objeto lleva sombra de contacto, tres
// tonos (cara de arriba clara, frente medio, costado oscuro: la luz viene de arriba a la izquierda) y un brillo. Los colores
// los pone css/explora.css por familia (a azul, b cian, c turquesa, d lima, n neutro): aquí no hay ningún color escrito.
//   IL.caja, IL.pelota, IL.rueda, IL.carro, IL.pesa, IL.cuerda, IL.flecha, IL.suelo, IL.sombra, IL.txt, IL.pastilla, IL.iso
//   IL.suave (suavizado exponencial), IL.resorte, IL.bucle (un solo bucle que se detiene solo), IL.particulas, IL.punto
// Paso `vive`: un MUNDO que corre con la física de verdad y se manipula sobre el dibujo (se arrastra la punta de una flecha;
// los parámetros van en deslizadores). Lo que se ve coincide con los números que se muestran.
//   IL.mundos[nombre] = { alto, dura, v, mandos, asas: { k: { en(v, vis) → [x, y], de(x, y, v) → valor } }, calc(v),
//                         ini(v) → estado, paso(estado, v, dt) → ¿sigue?, dib(estado, v, vis, o) → SVG, lee, dice, voz(v) }
//   ilHaz(nombre, texto, { v, mueve, hasta, sol, predice }, idea)     mismas opciones que simHaz
const IL = { mundos: {}, W: 340 };
{
  const n = x => +(+x).toFixed(1);
  const num = (x, d = 1) => String(Math.round(x * 10 ** d) / 10 ** d).replace('-', '−');   // decimales con punto, como en toda la app
  IL.num = num;

  // ------------------------------------------------------------------------------------------------------- piezas
  // Sombra de contacto: se encoge y se aclara cuando el objeto sube `h` px.
  IL.sombra = (x, y, w, h = 0) => `<ellipse class="il-som" cx="${n(x)}" cy="${n(y)}" rx="${n(w / 2 * (1 - Math.min(0.6, h / 120)))}" ry="${n(Math.max(1.5, w / 11) * (1 - Math.min(0.5, h / 140)))}" opacity="${n(0.24 * (1 - Math.min(0.7, h / 100)) * 100) / 100}"/>`;
  // Texto con halo del color del papel: se lee sobre cualquier cosa.
  IL.txt = (x, y, s, cls = '') => `<text class="il-tx${cls ? ` ${cls}` : ''}" x="${n(x)}" y="${n(y)}">${s}</text>`;
  IL.pastilla = (x, y, s, fam = 'n') => { const w = 14 + String(s).length * 7.2; return `<g class="il-pas"><rect class="il-${fam}t" x="${n(x - w / 2)}" y="${n(y - 9)}" width="${n(w)}" height="18" rx="9"/><text class="il-pt" x="${n(x)}" y="${n(y + 4)}">${s}</text></g>`; };
  // Caja con volumen: (cx, base) es el centro de su apoyo. `d` = cuánto se ve la cara de arriba y el costado.
  IL.caja = (cx, base, w, h, fam = 'n', etiqueta = '', d = 8) => {
    const x = cx - w / 2, y = base - h, t = `il-${fam}t`;
    return `<g class="il-obj">${IL.sombra(cx + d / 2, base + 2, w + d + 8)}`
      + `<polygon class="il-${fam}3 ${t}s" points="${n(x + w)},${n(y)} ${n(x + w + d)},${n(y - d)} ${n(x + w + d)},${n(base - d)} ${n(x + w)},${n(base)}"/>`
      + `<polygon class="il-${fam}1 ${t}s" points="${n(x)},${n(y)} ${n(x + d)},${n(y - d)} ${n(x + w + d)},${n(y - d)} ${n(x + w)},${n(y)}"/>`
      + `<rect class="il-${fam}2 ${t}s" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="3"/>`
      + `<path class="il-${fam}3" d="M${n(x + 5)} ${n(base - 5)} L${n(x + w - 5)} ${n(y + 5)} l0 5 L${n(x + 5)} ${n(base)}z" opacity=".45"/>`
      + `<rect class="il-bri" x="${n(x + 4)}" y="${n(y + 3.5)}" width="${n(w - 8)}" height="4" rx="2"/>`
      + (etiqueta ? IL.pastilla(cx, y + h / 2, etiqueta, fam) : '') + '</g>';
  };
  // Pelota a `altura` px del suelo (x, y = centro): la sombra queda en el suelo.
  IL.pelota = (x, y, r, fam = 'b', altura = 0) => `<g class="il-obj">${IL.sombra(x, y + r + altura, r * 2.2, altura)}`
    + `<circle class="il-${fam}2 il-${fam}ts" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`
    + `<path class="il-${fam}3" d="M${n(x + r * 0.71)} ${n(y - r * 0.71)} A${n(r)} ${n(r)} 0 0 1 ${n(x - r * 0.71)} ${n(y + r * 0.71)} A${n(r * 1.35)} ${n(r * 1.35)} 0 0 0 ${n(x + r * 0.71)} ${n(y - r * 0.71)}z" opacity=".7"/>`
    + `<ellipse class="il-bri" cx="${n(x - r * 0.35)}" cy="${n(y - r * 0.42)}" rx="${n(r * 0.3)}" ry="${n(r * 0.2)}" transform="rotate(-35 ${n(x - r * 0.35)} ${n(y - r * 0.42)})"/></g>`;
  // Polea o rueda: los rayos giran con `ang` (radianes). Si la cuerda corre s, ang = s / r.
  IL.rueda = (x, y, r, ang = 0, fam = 'n') => {
    let rayos = '';
    for (let i = 0; i < 4; i++) { const a = ang + i * Math.PI / 4; rayos += `<line class="il-${fam}ts" x1="${n(x - Math.cos(a) * r * 0.78)}" y1="${n(y - Math.sin(a) * r * 0.78)}" x2="${n(x + Math.cos(a) * r * 0.78)}" y2="${n(y + Math.sin(a) * r * 0.78)}"/>`; }
    return `<g class="il-obj"><circle class="il-${fam}3 il-${fam}ts" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/><circle class="il-${fam}1" cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.8)}"/>${rayos}`
      + `<circle class="il-${fam}2 il-${fam}ts" cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.24)}"/><path class="il-bri il-lin" d="M${n(x - r * 0.62)} ${n(y - r * 0.5)} A${n(r * 0.8)} ${n(r * 0.8)} 0 0 1 ${n(x + r * 0.1)} ${n(y - r * 0.79)}"/></g>`;
  };
  // Carrito de laboratorio: plataforma con bisel, ranura, tornillos, dos ganchos y ruedas que giran `ang`. Tapa en base − 28.
  IL.carro = (cx, base, w, ang = 0, fam = 'n') => {
    const R = 9, h = 16, d = 7, x = cx - w / 2, y = base - R - 3 - h, t = `il-${fam}ts`, gy = y + h / 2;
    const gancho = (gx, s) => `<path class="il-gan ${t}" d="M${n(gx)} ${n(gy)} h${n(s * 5)} a3.6 3.6 0 1 ${s > 0 ? 1 : 0} ${n(s * 0.1)} 0.1"/>`;
    return `<g class="il-obj">${IL.sombra(cx + 3, base + 2, w + 22)}${gancho(x, -1)}${gancho(x + w + d * 0.4, 1)}`
      + IL.rueda(x + 16, base - R, R, ang, fam) + IL.rueda(x + w - 16, base - R, R, ang, fam)
      + `<polygon class="il-${fam}3 ${t}" points="${n(x + w)},${n(y)} ${n(x + w + d)},${n(y - d)} ${n(x + w + d)},${n(y + h - d)} ${n(x + w)},${n(y + h)}"/>`
      + `<polygon class="il-${fam}1 ${t}" points="${n(x)},${n(y)} ${n(x + d)},${n(y - d)} ${n(x + w + d)},${n(y - d)} ${n(x + w)},${n(y)}"/>`
      + `<rect class="il-${fam}2 ${t}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${h}" rx="3"/>`
      + `<rect class="il-bri" x="${n(x + 4)}" y="${n(y + 2.4)}" width="${n(w - 8)}" height="2.4" rx="1.2"/>`
      + `<path class="il-ran ${t}" d="M${n(x + 12)} ${n(y + h - 4)} H${n(x + w - 12)}"/>`
      + [[x + 5.5, y + 8.5], [x + w - 5.5, y + 8.5]].map(([a, b]) => `<circle class="il-tor" cx="${n(a)}" cy="${n(b)}" r="1.5"/>`).join('') + '</g>';
  };
  // Pesa de laboratorio (cilindro ranurado) apoyada en `base`.
  IL.pesa = (cx, base, w, h = 7, fam = 'n') => {
    const x = cx - w / 2, y = base - h, t = `il-${fam}ts`;
    return `<g class="il-obj"><path class="il-${fam}2 ${t}" d="M${n(x)} ${n(y)} v${h} a${n(w / 2)} 3 0 0 0 ${n(w)} 0 v${-h}z"/>`
      + `<path class="il-${fam}3" d="M${n(x + w * 0.66)} ${n(y + 1)} v${n(h + 1.3)} a${n(w / 2)} 3 0 0 0 ${n(w * 0.34)} -2.6 v${n(-h + 0.6)}z" opacity=".8"/>`
      + `<rect class="il-bri" x="${n(x + w * 0.14)}" y="${n(y + 2.4)}" width="${n(w * 0.1)}" height="${n(Math.max(0, h - 3.4))}" rx="1"/>`
      + `<ellipse class="il-${fam}1 ${t}" cx="${n(cx)}" cy="${n(y)}" rx="${n(w / 2)}" ry="3"/><path class="il-ran ${t}" d="M${n(cx - 1.6)} ${n(y - 2)} L${n(cx + 4)} ${n(y + 2.7)}"/></g>`;
  };
  // Cuerda de tres capas; el trenzado se desliza `desp` px en el sentido del trazo.
  IL.cuerda = (d, desp = 0, fam = 'n') => `<g class="il-cue"><path class="il-${fam}t il-cu0" d="${d}"/><path class="il-${fam}2 il-cu1" d="${d}"/><path class="il-${fam}1 il-cu2" d="${d}" stroke-dashoffset="${n(-desp)}"/></g>`;
  // Vector: cuerpo con halo debajo, punta triangular y largo proporcional a la magnitud. De cero no se dibuja.
  IL.flecha = (x, y, dx, dy, fam = 'a', etiqueta = '', arriba = true) => {
    const L = Math.hypot(dx, dy);
    if (L < 1) return '';
    const ux = dx / L, uy = dy / L, p = Math.min(11, L * 0.6), bx = x + dx - ux * p, by = y + dy - uy * p, a = 5.5;
    const punta = `${n(x + dx)},${n(y + dy)} ${n(bx - uy * a)},${n(by + ux * a)} ${n(bx + uy * a)},${n(by - ux * a)}`;
    const cuerpo = `M${n(x)} ${n(y)} L${n(bx)} ${n(by)}`;
    return `<g class="il-fle"><path class="il-halo il-h5" d="${cuerpo}"/><polygon class="il-halo il-h3" points="${punta}"/><path class="il-${fam}v" d="${cuerpo}"/><polygon class="il-${fam}p" points="${punta}"/>`
      + (etiqueta ? IL.txt(x + dx / 2 - uy * 0, y + dy / 2 + (arriba ? -9 : 18), etiqueta, `il-${fam}x`) : '') + '</g>';
  };
  // Suelo con regla en metros. `x0` = metro que cae en el borde izquierdo; `ppm` = píxeles por metro (escala fija).
  IL.suelo = (y, x0 = 0, ppm = 10, ancho = IL.W) => {
    let marcas = '', nums = '';
    for (let m = Math.ceil(x0); m <= x0 + ancho / ppm; m++) {
      const x = (m - x0) * ppm, larga = m % 5 === 0;
      marcas += `M${n(x)} ${n(y + 10)} v${larga ? 9 : 5}`;
      if (larga) nums += `<text class="il-rn" x="${n(x)}" y="${n(y + 31)}">${String(m).replace('-', '−')}</text>`;
    }
    return `<g class="il-sue"><rect class="il-n1" x="0" y="${n(y)}" width="${ancho}" height="36"/><rect class="il-riel" x="0" y="${n(y)}" width="${ancho}" height="10"/><rect class="il-bri" x="0" y="${n(y)}" width="${ancho}" height="2.5"/><line class="il-nts" x1="0" y1="${n(y + 10)}" x2="${ancho}" y2="${n(y + 10)}"/><path class="il-reg" d="${marcas}"/>${nums}`
      + `<text class="il-rn il-ru" x="${ancho - 6}" y="${n(y + 31)}">m</text><line class="il-nts" x1="0" y1="${n(y)}" x2="${ancho}" y2="${n(y)}"/></g>`;
  };
  // Isometría: de (x, y, z) al plano. x' = (x − y)·0,866 ; y' = (x + y)·0,5 − z.
  IL.iso = (x, y, z = 0) => [(x - y) * 0.866, (x + y) * 0.5 - z];

  // ---------------------------------------------------------------------------------------------------- movimiento
  // Suavizado exponencial: lo que cambia con un control crece sin saltos.
  IL.suave = (v, objetivo, dt, k = 12) => v + (objetivo - v) * (1 - Math.exp(-dt * k));
  // Resorte amortiguado sobre o = { x, v }.
  IL.resorte = (o, objetivo, dt, k = 70, c = 16) => { o.v += (k * (objetivo - o.x) - c * o.v) * dt; o.x += o.v * dt; return o; };
  // Un solo bucle: `tick(dt)` devuelve si algo sigue moviéndose; cuando no, el bucle se apaga hasta el próximo kick().
  IL.bucle = (tick, raf = typeof requestAnimationFrame === 'function' ? requestAnimationFrame : null) => {
    let activo = false, vivo = true, antes = null;
    const cuadro = t => {
      if (!vivo) return void (activo = false);
      const dt = antes == null ? 1 / 60 : Math.min(0.033, Math.max(0, (t - antes) / 1000));
      antes = t;
      if (tick(dt)) raf(cuadro); else { activo = false; antes = null; }
    };
    return {
      kick() { if (activo || !vivo || !raf) return; activo = true; antes = null; raf(cuadro); },
      para() { vivo = false; },
      activo: () => activo,
    };
  };
  // Partículas con vida y gravedad (polvo, chispas). Con «reducir movimiento» no se sueltan.
  IL.particulas = () => {
    let ps = [];
    return {
      suelta(x, y, cuantas, o = {}) {
        if (typeof xpStill === 'function' && xpStill()) return;
        for (let i = 0; i < cuantas && ps.length < 60; i++) ps.push({ x, y, vx: (o.vx || 0) + (Math.random() - 0.5) * (o.abre || 30), vy: -(o.sube || 26) * Math.random(), r: 1.4 + Math.random() * 2, t: 0, T: 0.35 + Math.random() * 0.4, fam: o.fam || 'n' });
      },
      paso(dt) { for (const p of ps) { p.t += dt; p.vy += 60 * dt; p.x += p.vx * dt; p.y += p.vy * dt; } ps = ps.filter(p => p.t < p.T); return ps.length > 0; },
      dib: () => ps.map(p => `<circle class="il-${p.fam}3" cx="${n(p.x)}" cy="${n(p.y)}" r="${n(p.r * (1 - p.t / p.T * 0.5))}" opacity="${n((1 - p.t / p.T) * 60) / 100}"/>`).join(''),
    };
  };
  // Del dedo a las coordenadas del viewBox (por proporción: no le afecta el zoom de la app en computador).
  IL.punto = (svg, e) => { const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal; return { x: (e.clientX - r.left) / r.width * vb.width, y: (e.clientY - r.top) / r.height * vb.height }; };

  // ----------------------------------------------------------------------------------------------------------- mundos
  // Empuje: un carrito de laboratorio con pesas de 1 kg sobre una pista con regla, y dos fuerzas en sus ganchos. a = F neta / m; corre 3 s y deja marcas cada 0,5 s (estroboscopio).
  // La cámara sigue al carrito: lo que corre es la regla de la pista y giran sus ruedas. 12 px = 1 m.
  // El carrito se toma sin masa: toda la masa son sus pesas.
  const F = SIM.modelos.fuerzas, PPM = 12, CX = 170, Y = 172, KF = 10;
  const AN = 86, GY = Y - 20, PH = 10.6, tope = m => Y - 35 - m * PH;   // ancho del carrito, altura de los ganchos y tapa de la última pesa
  const DICE = (v, c) => (c.neta === 0 ? 'Los empujes se anulan: el carrito no cambia su movimiento.' : `Gana el empuje a la ${c.neta > 0 ? 'derecha' : 'izquierda'}: el carrito acelera hacia allá.`);
  IL.mundos.empuje = {
    alto: 236, dura: 3, v: { ...F.v }, mandos: { ...F.mandos, m: { ...F.mandos.m, et: 'Pesas de 1 kg sobre el carrito' } }, calc: F.calc, lee: F.lee, dice: DICE,
    voz: v => `Carrito con ${v.m} kilos: ${v.F1} newtons hacia la derecha y ${v.F2} hacia la izquierda.`,
    asas: {
      F1: { en: (v, vis) => [CX + AN / 2 + 12 + vis.F1 * KF, GY], de: x => (x - CX - AN / 2 - 12) / KF, lado: 1 },
      F2: { en: (v, vis) => [CX - AN / 2 - 9 - vis.F2 * KF, GY], de: x => (CX - AN / 2 - 9 - x) / KF, lado: -1 },
    },
    ini: () => ({ t: 0, x: 0, vel: 0, marcas: [0], prox: 0.5 }),
    paso(e, v, dt) {
      const a = (v.F1 - v.F2) / v.m, T = IL.mundos.empuje.dura;
      dt = Math.min(dt, T - e.t);
      e.x += e.vel * dt + a * dt * dt / 2; e.vel += a * dt; e.t += dt;
      while (e.t >= e.prox - 1e-9 && e.prox <= T + 1e-9) { e.marcas.push(a * e.prox * e.prox / 2); e.prox += 0.5; }   // parte del reposo: la marca va donde estaba en ese instante exacto
      return e.t < T - 1e-9;
    },
    dib(e, v, vis, o = {}) {
      const sx = m => CX + (m - e.x) * PPM, neta = vis.F1 - vis.F2, arriba = tope(vis.m);
      const dentro = x => x > -6 && x < IL.W + 6;
      let s = IL.suelo(Y, e.x - CX / PPM, PPM);
      for (const m of o.fantasma || []) if (dentro(sx(m))) s += `<circle class="il-fan" cx="${n(sx(m))}" cy="${Y + 5}" r="3"/>`;
      for (const m of e.marcas) if (dentro(sx(m))) s += `<circle class="il-mar" cx="${n(sx(m))}" cy="${Y + 5}" r="3.6"/>`;
      s += (o.polvo || '') + IL.carro(CX, Y, AN, e.x * PPM / 9);
      // Cada pesa es 1 kg: la masa se ve. La que está entrando crece desde la tapa de la anterior.
      for (let i = 0; i < Math.ceil(vis.m - 0.02); i++) { const k = Math.min(1, vis.m - i); s += IL.pesa(CX + 3, Y - 31.5 - i * PH, 44 - (i % 2) * 6, 9.6 * k, 'n'); }
      s += IL.pastilla(CX + 3, Y + 46, `${v.m} kg`, 'n');
      s += IL.flecha(CX + AN / 2 + 12, GY, vis.F1 * KF, 0, 'a', vis.F1 > 0.5 ? `${v.F1} N` : '', false);
      s += IL.flecha(CX - AN / 2 - 9, GY, -vis.F2 * KF, 0, 'c', vis.F2 > 0.5 ? `${v.F2} N` : '', false);
      if (Math.abs(neta) > 0.3) s += IL.flecha(CX + 3 - neta * KF / 2, arriba - 14, neta * KF, 0, 'd', `neta ${Math.abs(v.F1 - v.F2)} N`);
      else s += IL.txt(CX + 3, arriba - 10, 'neta 0 N', 'il-dx');
      // Datos en vivo: lo que marca la regla es lo que dicen los números.
      s += `<g class="il-dat">${IL.txt(14, 22, `t = ${num(e.t)} s`, 'il-iz')}${IL.txt(CX, 22, `v = ${num(e.vel)} m/s`)}${IL.txt(IL.W - 14, 22, `x = ${num(e.x)} m`, 'il-de')}</g>`;
      return s;
    },
    // Polvo detrás del carrito mientras se mueve.
    humo(e, v, vis, P) { if (Math.abs(e.vel) > 1 && Math.random() < 0.5) P.suelta(CX - Math.sign(e.vel) * (AN / 2 - 8), Y - 2, 1, { vx: -Math.sign(e.vel) * 40, abre: 18, sube: 22 }); },
  };

  // ------------------------------------------------------------------------------------------------------- el paso
  function ilHaz(nombre, texto, o, idea) {
    const M = IL.mundos[nombre];
    if (!M) throw new Error(`ilHaz: no hay mundo «${nombre}»`);
    const mueve = o.mueve || Object.keys(M.mandos), barras = mueve.filter(k => !(M.asas || {})[k]);
    return { tipo: 'vive', mundo: nombre, texto, idea, alto: M.alto + 50 * barras.length, v: { ...M.v, ...o.v }, mueve, barras,
      lee: v => M.lee(v, M.calc(v)), dice: v => M.dice(v, M.calc(v)), cumple: v => !!o.hasta(M.calc(v), v), sol: o.sol, predice: o.predice || null };
  }
  IL.haz = ilHaz;
  globalThis.ilHaz = ilHaz;

  XP.vive = { ...XP.simula };

  XPD.vive = (stage, p, s, api) => {
    const M = IL.mundos[p.mundo], pre = p.predice, quieto = xpStill();
    const asas = p.mueve.filter(k => M.asas[k]);
    const rango = k => M.mandos[k];
    stage.innerHTML = `${pre ? `<div class="xs-pre"><p>${tex(pre.q)}</p><div class="xs-ops">${pre.ops.map((o, k) => `<button type="button" class="xs-op" data-k="${k}">${tex(o)}</button>`).join('')}</div></div>` : ''}
      <div class="xs-esc il-caja"><svg class="xp-svg il" viewBox="0 0 ${IL.W} ${M.alto}" role="group"><g class="il-esc" aria-hidden="true"></g><g class="il-asas">${asas.map(k => `<g class="il-asa" data-k="${k}" tabindex="0" role="slider" aria-label="${rango(k).et}" aria-valuemin="${rango(k).min}" aria-valuemax="${rango(k).max}"><circle class="il-toque" r="30"/><circle class="il-perno" r="7.5"/><circle class="il-perno2" r="3"/></g>`).join('')}<g class="il-pista" aria-hidden="true"><path d="M-9 0 h18 M-9 0 l5 -4 M-9 0 l5 4 M9 0 l-5 -4 M9 0 l-5 4"/><text y="18">Arrastra</text></g></g></svg>
      <div class="il-mandos">${p.barras.map(k => `<label class="il-mando"><span>${rango(k).et}</span><input type="range" data-k="${k}" min="${rango(k).min}" max="${rango(k).max}" step="${rango(k).paso}"><b></b></label>`).join('')}</div></div>`;
    const box = stage.lastElementChild, svg = box.querySelector('svg'), capa = svg.querySelector('.il-esc'), pista = svg.querySelector('.il-pista');
    let v = { ...s.v }, vis = { ...v }, e = M.ini(v), corre = false, fantasma = null, dedo = null, cual = null, usado = false, corrido = 0;
    const P = IL.particulas();

    function draw() {
      capa.innerHTML = M.dib(e, v, vis, { fantasma, polvo: P.dib() });
      svg.setAttribute('aria-label', `${M.voz(v)} ${M.dice(v, M.calc(v))}`);
      asas.forEach((k, i) => {
        const g = svg.querySelector(`.il-asa[data-k="${k}"]`), [x, y] = M.asas[k].en(v, vis);
        g.setAttribute('transform', `translate(${n(x)} ${n(y)})`); g.setAttribute('aria-valuenow', v[k]); g.setAttribute('aria-valuetext', `${v[k]}: ${rango(k).et}`);
        if (!i) pista.setAttribute('transform', `translate(${n(x)} ${n(y - 34)})`);
      });
      pista.style.display = usado || !asas.length ? 'none' : '';
      for (const inp of box.querySelectorAll('.il-mando input')) { inp.value = v[inp.dataset.k]; inp.nextElementSibling.textContent = v[inp.dataset.k]; }
    }
    const B = IL.bucle(dt => {
      let mueve = false;
      for (const k in v) { vis[k] = IL.suave(vis[k], v[k], dt); if (Math.abs(vis[k] - v[k]) > 0.01) mueve = true; else vis[k] = v[k]; }
      if (corre) { corre = M.paso(e, v, dt); M.humo?.(e, v, vis, P); }
      const polvo = P.paso(dt);
      draw();
      return mueve || corre || polvo;
    });
    // Suelta el mundo desde el principio; la corrida anterior queda como fantasma para comparar.
    function suelta() {
      if (e.marcas.length > 1) fantasma = e.marcas;
      e = M.ini(v);
      if (quieto) { vis = { ...v }; let i = 0; while (M.paso(e, v, 1 / 60) && i++ < 2000); draw(); return; }
      corre = true; B.kick();
    }
    const pon = (k, x, fin) => {
      const r = rango(k), dec = (String(r.paso).split('.')[1] || '').length, val = xpClamp(+(Math.round(x / r.paso) * r.paso).toFixed(dec), r.min, r.max), cambia = val !== v[k];
      if (cambia) { if (e.marcas.length > 1) fantasma = e.marcas; v = { ...v, [k]: val }; corre = false; e = M.ini(v); XS.tick(val); xpTick(); }
      if (cambia || fin) { s = { ...s, v: { ...v } }; api.set(s, !fin); }
      if (fin) suelta(); else if (quieto) { vis = { ...v }; draw(); } else B.kick();
    };
    const pinta = () => {
      if (!pre) return;
      const fin = XP.vive.ok(s, p);
      stage.querySelectorAll('.xs-op').forEach((b, k) => {
        b.classList.toggle('on', s.pred === k); b.disabled = s.pred != null;
        b.classList.toggle('bien', fin && k === pre.bien); b.classList.toggle('mal', fin && s.pred === k && k !== pre.bien);
      });
      box.classList.toggle('xs-espera', s.pred == null); box.inert = s.pred == null;
    };

    svg.onpointerdown = ev => {
      const g = ev.target.closest('.il-asa');
      if (!g || dedo != null) return;
      dedo = ev.pointerId; cual = g.dataset.k; usado = true;
      try { svg.setPointerCapture(dedo); } catch (er) { /* sin captura */ }
      svg.classList.add('drag'); ev.preventDefault();
      // El asa no salta al dedo: se guarda a qué distancia la tomaron.
      const q = IL.punto(svg, ev); corrido = M.asas[cual].de(q.x, q.y, v) - v[cual]; draw();
    };
    svg.onpointermove = ev => { if (ev.pointerId !== dedo) return; const q = IL.punto(svg, ev); pon(cual, M.asas[cual].de(q.x, q.y, v) - corrido, false); };
    svg.onpointerup = svg.onpointercancel = ev => {
      if (ev.pointerId !== dedo) return;
      dedo = null; svg.classList.remove('drag'); pon(cual, v[cual], true); pinta();
    };
    svg.onkeydown = ev => {
      const g = ev.target.closest('.il-asa'), lado = g ? M.asas[g.dataset.k].lado || 1 : 1, d = { ArrowRight: lado, ArrowUp: 1, ArrowLeft: -lado, ArrowDown: -1 }[ev.key];   // la flecha mueve el asa hacia donde apunta
      if (!g || !d) return;
      ev.preventDefault(); ev.stopPropagation(); usado = true;
      const k = g.dataset.k; pon(k, v[k] + d * rango(k).paso, true); pinta();
    };
    box.querySelector('.il-mandos').oninput = ev => { const k = ev.target.dataset.k; if (k) pon(k, +ev.target.value, false); };
    box.querySelector('.il-mandos').onchange = ev => { const k = ev.target.dataset.k; if (k) { pon(k, +ev.target.value, true); pinta(); } };
    stage.onclick = ev => {
      const b = ev.target.closest('.xs-op'); if (!b || s.pred != null) return;
      s = { ...s, pred: +b.dataset.k }; xpTick(); XS.pop(); api.set(s); pinta(); suelta();
    };
    pinta(); draw();
    if (!pre || s.pred != null) suelta();   // de entrada se ve qué pasa con los valores que trae
    return () => { B.para(); svg.onpointerdown = svg.onpointermove = svg.onpointerup = svg.onpointercancel = svg.onkeydown = null; };
  };
}
;
//#archivo js/explora-mapa.js
// Explora · mapa de argumento (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-simula.js.
// El texto se lee arriba, oración por oración, y abajo se arma su esqueleto: la tesis, las razones que la sostienen («porque»),
// lo que diría quien no está de acuerdo («aunque») y la respuesta («pero»). Se toca una oración y luego su casilla, o se arrastra.
//   { oraciones: [{ t, rol, nota }] }   rol: 'tesis' | 'razon' | 'objecion' | 'respuesta', o nada si no entra al mapa (el tema,
//   un ejemplo, un adorno): esas llevan `nota`, que dice por qué no sostienen nada. Al llenar el mapa con algo fuera de sitio,
//   esa casilla tiembla, se explica el error y la oración vuelve al texto.
const XP_ROL = { tesis: ['Tesis', 'lo que se quiere que aceptes'], razon: ['Razón', 'porque'], objecion: ['Contraargumento', 'aunque'], respuesta: ['Respuesta', 'pero'] };
const xpMapaNodos = p => Object.keys(XP_ROL).flatMap(r => p.oraciones.filter(o => o.rol === r).map(() => r));

XP.mapa = {
  ini: p => ({ n: xpMapaNodos(p).map(() => -1) }),
  ok(s, p) {
    const N = xpMapaNodos(p);
    return new Set(s.n).size === N.length && N.every((r, i) => s.n[i] >= 0 && p.oraciones[s.n[i]].rol === r);
  },
  sol(p) {
    const usadas = new Set();
    return { n: xpMapaNodos(p).map(r => { const k = p.oraciones.findIndex((o, i) => o.rol === r && !usadas.has(i)); usadas.add(k); return k; }) };
  },
  lee: () => '',
  dice(s, p) {
    const f = s.n.filter(x => x < 0).length;
    if (f === s.n.length) return 'Toca una oración y luego su casilla del mapa, o arrástrala hasta ella.';
    if (f) return f === 1 ? 'Falta una casilla.' : `Faltan ${f} casillas.`;
    return XP.mapa.ok(s, p) ? 'Lee el mapa de arriba abajo: así se sostiene la tesis.' : 'Algo quedó fuera de sitio.';
  },
  // Por qué la oración k no va en una casilla de rol r.
  falla(p, k, r) {
    const o = p.oraciones[k];
    if (o.nota) return o.nota;
    return { tesis: 'Esa es la tesis: lo que el texto quiere que aceptes. Va arriba.', razon: 'Esa responde «¿por qué?»: es una razón que sostiene la tesis.',
      objecion: 'Eso es lo que diría quien no está de acuerdo: un contraargumento.', respuesta: 'Esa contesta al contraargumento: va después del «pero».' }[o.rol]
      || `Esa oración no es ${XP_ROL[r][0].toLowerCase()}: no sostiene nada, solo acompaña.`;
  },
};

XPD.mapa = (stage, p, s, api) => {
  const N = xpMapaNodos(p), esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let sel = null, malas = [], timer = 0, dedo = null, arrastro = false;
  stage.innerHTML = `<div class="xm"><p class="xm-texto">${p.oraciones.map((o, k) => `<button type="button" class="xm-o" data-o="${k}"><b>${k + 1}</b>${esc(o.t)}</button>`).join(' ')}</p>
    <div class="xm-mapa">${N.map((r, i) => `<div class="xm-rama r-${r}">${r === 'tesis' ? '' : `<i>${XP_ROL[r][1]}</i>`}<button type="button" class="xm-nodo" data-n="${i}"><span class="xm-rol">${XP_ROL[r][0]}</span><span class="xm-en"></span></button></div>`).join('')}</div></div>`;
  const root = stage.firstChild;
  // En el celular el mapa puede quedar más abajo que la pantalla: lo que sigue se trae a la vista.
  const mira = q => root.querySelector(q)?.scrollIntoView?.({ block: 'nearest', behavior: xpStill() ? 'auto' : 'smooth' });
  function pinta() {
    root.querySelectorAll('.xm-o').forEach(b => { const k = +b.dataset.o; b.classList.toggle('usada', s.n.includes(k)); b.classList.toggle('sel', sel === k); b.setAttribute('aria-pressed', sel === k); });
    root.querySelectorAll('.xm-nodo').forEach(b => {
      const i = +b.dataset.n, k = s.n[i];
      b.classList.toggle('llena', k >= 0); b.classList.toggle('mal', malas.includes(i));
      b.lastElementChild.innerHTML = k >= 0 ? `<b>${k + 1}</b>${esc(p.oraciones[k].t)}` : '';
      b.setAttribute('aria-label', `${XP_ROL[N[i]][0]}: ${k >= 0 ? p.oraciones[k].t : 'vacía'}`);
    });
    root.classList.toggle('lleva', sel != null);
  }
  // Lo que quedó fuera de sitio sigue a la vista, con su explicación, hasta el siguiente toque; entonces vuelve al texto.
  const marca = () => { malas = N.map((r, j) => (s.n[j] >= 0 && p.oraciones[s.n[j]].rol === r ? -1 : j)).filter(j => j >= 0); api.nota(XP.mapa.falla(p, s.n[malas[0]], N[malas[0]])); };
  const devuelve = () => { if (!malas.length) return; s = { n: s.n.map((x, j) => (malas.includes(j) ? -1 : x)) }; malas = []; api.nota(''); api.set(s); };
  function pon(k, i) {
    devuelve();
    const n = s.n.map(x => (x === k ? -1 : x));
    if (i >= 0) n[i] = k;
    sel = null; s = { n }; xpTick(); XS.pop(); api.nota(''); api.set(s); pinta();
    if (n.includes(-1)) mira('.xm-o:not(.usada)');
    if (!n.includes(-1) && !XP.mapa.ok(s, p)) {
      XS.nope(); marca(); pinta();
      root.closest('.xp-step')?.querySelector('.xp-nota')?.scrollIntoView?.({ block: 'nearest' });   // la explicación del error, a la vista
    }
  }
  root.onclick = e => {
    if (arrastro) { arrastro = false; return; }
    const o = e.target.closest('.xm-o'), nodo = e.target.closest('.xm-nodo');
    if (o) { const k = +o.dataset.o; if (malas.length) { devuelve(); pinta(); } if (s.n.includes(k)) return pon(k, -1); sel = sel === k ? null : k; XS.tick(2); pinta(); if (sel != null) mira('.xm-nodo:not(.llena)'); return; }
    if (!nodo) return;
    const i = +nodo.dataset.n;
    if (sel != null) pon(sel, i); else if (malas.length) { devuelve(); pinta(); } else if (s.n[i] >= 0) pon(s.n[i], -1);
  };
  // Arrastrar una oración hasta su casilla.
  root.onpointerdown = e => { const b = e.target.closest('.xm-o'); if (!b || dedo || s.n.includes(+b.dataset.o)) return; dedo = { id: e.pointerId, k: +b.dataset.o, b, x: e.clientX, y: e.clientY, g: null }; };
  const mueve = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    if (!dedo.g) {
      if (Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 8) return;
      dedo.g = document.createElement('div'); dedo.g.className = 'xm-fantasma'; dedo.g.textContent = `${dedo.k + 1} · ${p.oraciones[dedo.k].t}`;
      document.body.appendChild(dedo.g); dedo.b.classList.add('sel');
    }
    e.preventDefault();
    dedo.g.style.left = `${e.clientX / zk()}px`; dedo.g.style.top = `${e.clientY / zk()}px`;   // píxeles de la interfaz (zoom en computador)
    const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('.xm-nodo');
    root.querySelectorAll('.sobre').forEach(x => x !== q && x.classList.remove('sobre'));
    if (q && root.contains(q)) q.classList.add('sobre');
    const st = root.closest('.xp-step'), r = st?.getBoundingClientRect();
    if (r) { if (e.clientY < r.top + 46) st.scrollTop -= 8; else if (e.clientY > r.bottom - 46) st.scrollTop += 8; }
  };
  const deja = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    const d = dedo; dedo = null;
    root.querySelectorAll('.sobre').forEach(x => x.classList.remove('sobre'));
    if (!d.g) return;
    d.g.remove(); arrastro = true; setTimeout(() => { arrastro = false; }, 60);
    const q = e.type === 'pointercancel' ? null : document.elementFromPoint(e.clientX, e.clientY)?.closest('.xm-nodo');
    if (q && root.contains(q)) pon(d.k, +q.dataset.n); else pinta();
  };
  window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
  pinta();
  if (!s.n.includes(-1) && !XP.mapa.ok(s, p)) setTimeout(() => { marca(); pinta(); }, 0);   // se volvió a un mapa lleno y equivocado: se explica otra vez
  return () => { clearTimeout(timer); dedo?.g?.remove(); window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); };
};
;
//#archivo js/explora-charla.js
// Explora · inglés en situación (spec 2026-12-01-preicfes-mejoras-aprendizaje). Va después de explora-mapa.js.
// El idioma del examen pasa en lugares: alguien pregunta en un paradero, un aviso cuelga en una piscina. Dos escenas:
//   charla    una conversación con huecos; se arrastra (o se toca) la respuesta natural a cada hueco.
//             { lugar: { en, es }, quien: [nombre, nombre], turnos: [{ de, t, es } | { de, hueco }], fichas: [{ t, es, ok | nota }] }
//             `ok`: el hueco donde va; sin `ok` es la respuesta que suena parecida y no contesta: su `nota` dice por qué.
//   letrero   avisos que se cuelgan en el lugar donde se verían.
//             { lugares: [clave de XP_LUGAR…], avisos: [{ t, es, ok, clave, nota }] }   `clave`: la palabra que delata el lugar.
// Lo que queda fuera de sitio tiembla, se explica y vuelve con el siguiente toque. Al acertar aparece el sentido en español.
const XP_LUGAR = {
  library: { en: 'library', es: 'biblioteca', d: 'M12 7v12M12 7c-2-1.5-5-2-8-2v12c3 0 6 .5 8 2 2-1.5 5-2 8-2V5c-3 0-6 .5-8 2z' },
  pool: { en: 'swimming pool', es: 'piscina', d: 'M3 16c2 0 2-1.5 4.5-1.5S10 16 12 16s2-1.5 4.5-1.5S19 16 21 16M3 20c2 0 2-1.5 4.5-1.5S10 20 12 20s2-1.5 4.5-1.5S19 20 21 20M8 12V5a2 2 0 0 1 4 0M14 12V5a2 2 0 0 1 4 0M8 9h6' },
  restaurant: { en: 'restaurant', es: 'restaurante', d: 'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 2-2 6 0 9v9' },
  market: { en: 'market', es: 'plaza de mercado', d: 'M4 10h16l-2 10H6zM8 10l4-6 4 6' },
  aquarium: { en: 'aquarium', es: 'acuario', d: 'M3 12c3-5 9-5 13 0-4 5-10 5-13 0zM16 12l5-4v8zM7.5 11h.01' },
  park: { en: 'park', es: 'parque', d: 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 14v7M5 21h14' },
  hospital: { en: 'hospital', es: 'hospital', d: 'M5 21V5h14v16M3 21h18M12 8v6M9 11h6' },
  hotel: { en: 'hotel', es: 'hotel', d: 'M3 18v-8M3 14h18v4M21 18v-6a3 3 0 0 0-3-3h-7v5M7 12.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z' },
  shop: { en: 'clothes shop', es: 'tienda de ropa', d: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2' },
  airport: { en: 'airport', es: 'aeropuerto', d: 'M3 14l18-6-2 4-5 2-3 6-2-1 1-5-4 1-2 2z' },
};

// La situación dibujada (piezas XLAB): un letrero que nombra el lugar, lo que hay allí y las dos personas que hablan, con la
// ropa del color de sus globos. `XP_ESCENA[clave] = [fondo, texto del letrero, tipo de letrero, edificio u objeto]`.
const XP_ESCENA = {
  paradero: ['ciudad', 'BUS STOP', 'azul'], colegio: ['campo', 'SCHOOL', 'verde', 'colegio'], tienda: ['mesa', 'SHOP', 'rojo'],
  ropa: ['mesa', 'CLOTHES', 'azul'], cafe: ['mesa', 'CAFÉ', 'verde'], calle: ['ciudad', 'MAIN STREET', 'verde', 'casa'],
  medico: ['lab', 'DOCTOR', 'azul'], club: ['campo', 'SPORTS CLUB', 'rojo'], casa: ['campo', 'HOME', 'metal', 'casa'], mercado: ['ciudad', 'MARKET', 'peligro'],
};
const XP_ROPA = ['#2f6fd0', '#e0782a'];
function xpEscena(clave) {
  const E = XP_ESCENA[clave];
  if (!E || typeof XLAB === 'undefined') return '';
  const [fondo, texto, tipo, edif] = E, yM = 86, w = Math.max(74, texto.length * 8 + 26);
  return `<svg class="xp-svg xd xc-foto" viewBox="0 0 340 108" role="img" aria-label="${texto}">${XLAB.foto((edif ? XLAB.edificio(276, yM + 4, 92, edif) : '')
    + XLAB.aviso(16, 12, w, 30, [texto], tipo, { poste: yM - 38 }) + XLAB.persona(150, yM + 12, 0.82, XP_ROPA[0]) + XLAB.persona(206, yM + 12, 0.82, XP_ROPA[1]), 108, fondo, yM)}</svg>`;
}

// Lógica común: piezas (fichas o avisos) que van a un destino (hueco o lugar). Estado: d[pieza] = destino o −1.
function xpEncaja(piezas, destinos, textos) {
  const T = {
    ini: p => ({ d: piezas(p).map(() => -1) }),
    ok: (s, p) => piezas(p).every((f, k) => (f.ok == null ? s.d[k] < 0 : s.d[k] === f.ok)),
    sol: p => ({ d: piezas(p).map(f => (f.ok == null ? -1 : f.ok)) }),
    lee: () => '',
    llenos: (s, p) => new Set(s.d.filter(x => x >= 0)).size === destinos(p),
    falla: (p, k) => piezas(p)[k].nota || textos.otra,
    dice(s, p) {
      const f = destinos(p) - new Set(s.d.filter(x => x >= 0)).size;
      if (f === destinos(p)) return textos.empieza;
      if (f) return f === 1 ? textos.una : textos.varias.replace('#', f);
      return T.ok(s, p) ? textos.bien : 'Algo quedó fuera de sitio.';
    },
  };
  return T;
}
const xpTurnosHuecos = p => p.turnos.filter(x => x.hueco != null).length;
XP.charla = xpEncaja(p => p.fichas, xpTurnosHuecos, { otra: 'Esa respuesta sirve, pero para otra pregunta de la conversación.',
  empieza: 'Toca una respuesta y luego su hueco en la conversación, o arrástrala.', una: 'Falta un hueco.', varias: 'Faltan # huecos.',
  bien: 'Así suena natural. Debajo de cada frase quedó lo que quiere decir.' });
XP.letrero = xpEncaja(p => p.avisos, p => p.lugares.length, { otra: 'Ese aviso se vería en otro lugar: busca la palabra que lo delata.',
  empieza: 'Toca un aviso y luego el lugar donde lo verías, o arrástralo.', una: 'Falta un lugar.', varias: 'Faltan # lugares.',
  bien: 'Cada aviso en su lugar. La palabra resaltada es la que lo delata.' });

// La interacción común: `pieza` y `destino` son selectores; `pinta()` redibuja la piel.
function xpEncajaUI(root, tipo, p, estado, api, pinta) {
  const T = XP[tipo], P = tipo === 'charla' ? p.fichas : p.avisos;
  const U = { s: estado, sel: null, malas: [] };
  let dedo = null, arrastro = false, fallos = 0;
  const en = t => U.s.d.indexOf(t);   // la pieza que hay en el destino t
  const marca = () => { U.malas = P.map((f, k) => (U.s.d[k] >= 0 && U.s.d[k] !== f.ok ? k : -1)).filter(k => k >= 0); api.nota(++fallos > 1 && p.pista ? p.pista : T.falla(p, U.malas[0])); };   // al segundo tropiezo, la pista
  const devuelve = () => { if (!U.malas.length) return; U.s = { d: U.s.d.map((x, k) => (U.malas.includes(k) ? -1 : x)) }; U.malas = []; api.nota(''); api.set(U.s); };
  const mira = q => root.querySelector(q)?.scrollIntoView?.({ block: 'nearest', behavior: xpStill() ? 'auto' : 'smooth' });
  function pon(k, t) {
    devuelve();
    const d = U.s.d.map((x, j) => (j === k ? t : x === t && t >= 0 ? -1 : x));
    U.sel = null; U.s = { d }; xpTick(); XS.pop(); api.nota(''); api.set(U.s);
    if (T.llenos(U.s, p) && !T.ok(U.s, p)) { XS.nope(); marca(); root.closest('.xp-step')?.querySelector('.xp-nota')?.scrollIntoView?.({ block: 'nearest' }); }
    pinta(U);
    if (!T.llenos(U.s, p)) mira('.xc-f');
  }
  root.onclick = e => {
    if (arrastro) { arrastro = false; return; }
    const f = e.target.closest('.xc-f'), d = e.target.closest('[data-t]');
    if (U.malas.length) { devuelve(); pinta(U); if (!f) return; }
    if (f && !f.closest('[data-t]')) { const k = +f.dataset.k; U.sel = U.sel === k ? null : k; XS.tick(2); pinta(U); if (U.sel != null) mira('[data-t]:not(.llena)'); return; }
    if (!d) return;
    const t = +d.dataset.t;
    if (U.sel != null) pon(U.sel, t); else if (en(t) >= 0) pon(en(t), -1);
  };
  root.onpointerdown = e => { const b = e.target.closest('.xc-f'); if (!b || dedo || b.closest('[data-t]')) return; dedo = { id: e.pointerId, k: +b.dataset.k, b, x: e.clientX, y: e.clientY, g: null }; };
  const mueve = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    if (!dedo.g) {
      if (Math.hypot(e.clientX - dedo.x, e.clientY - dedo.y) < 8) return;
      dedo.g = document.createElement('div'); dedo.g.className = 'xm-fantasma xc-fantasma'; dedo.g.textContent = P[dedo.k].t;
      document.body.appendChild(dedo.g); dedo.b.classList.add('sel');
    }
    e.preventDefault();
    dedo.g.style.left = `${e.clientX / zk()}px`; dedo.g.style.top = `${e.clientY / zk()}px`;   // píxeles de la interfaz (zoom en computador)
    const q = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-t]');
    root.querySelectorAll('.sobre').forEach(x => x !== q && x.classList.remove('sobre'));
    if (q && root.contains(q)) q.classList.add('sobre');
    const st = root.closest('.xp-step'), r = st?.getBoundingClientRect();
    if (r) { if (e.clientY < r.top + 46) st.scrollTop -= 8; else if (e.clientY > r.bottom - 46) st.scrollTop += 8; }
  };
  const deja = e => {
    if (!dedo || e.pointerId !== dedo.id) return;
    const d = dedo; dedo = null;
    root.querySelectorAll('.sobre').forEach(x => x.classList.remove('sobre'));
    if (!d.g) return;
    d.g.remove(); arrastro = true; setTimeout(() => { arrastro = false; }, 60);
    const q = e.type === 'pointercancel' ? null : document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-t]');
    if (q && root.contains(q)) pon(d.k, +q.dataset.t); else pinta(U);
  };
  window.addEventListener('pointermove', mueve, { passive: false }); window.addEventListener('pointerup', deja); window.addEventListener('pointercancel', deja);
  pinta(U);
  // Se volvió a un paso lleno y equivocado: se explica otra vez (después de que el reproductor escriba su frase; no cuenta como otro fallo).
  if (T.llenos(U.s, p) && !T.ok(U.s, p)) setTimeout(() => { fallos--; marca(); pinta(U); }, 0);
  return () => { dedo?.g?.remove(); window.removeEventListener('pointermove', mueve); window.removeEventListener('pointerup', deja); window.removeEventListener('pointercancel', deja); };
}
const xpEsc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const xpFichaHTML = (f, k, U, cls = '') => `<button type="button" class="xc-f ${cls}${U.sel === k ? ' sel' : ''}${U.malas.includes(k) ? ' mal' : ''}" data-k="${k}" aria-pressed="${U.sel === k}">${xpEsc(f.t)}</button>`;

XPD.charla = (stage, p, s, api) => {
  stage.innerHTML = `<div class="xc-ch">${xpEscena(p.escena)}<div class="xc-lugar"><b>${xpEsc(p.lugar.en)}</b><span>${xpEsc(p.lugar.es)}</span></div><div class="xc-chat"></div><div class="xc-band"></div></div>`;
  const root = stage.firstChild, chat = root.querySelector('.xc-chat'), band = root.querySelector('.xc-band');
  return xpEncajaUI(root, 'charla', p, s, api, U => {
    const hecho = XP.charla.ok(U.s, p);
    root.classList.toggle('hecho', hecho); root.classList.toggle('lleva', U.sel != null);
    chat.innerHTML = p.turnos.map(x => {
      const quien = `<em>${xpEsc(p.quien[x.de])}</em>`;
      if (x.hueco == null) return `<div class="xc-b de${x.de}">${quien}<p>${xpEsc(x.t)}</p><small class="xc-es">${xpEsc(x.es)}</small></div>`;
      const k = U.s.d.indexOf(x.hueco), f = p.fichas[k];
      return `<div class="xc-b de${x.de} xc-hueco${f ? ' llena' : ''}${U.malas.includes(k) ? ' mal' : ''}" data-t="${x.hueco}" role="button" tabindex="0" aria-label="${f ? xpEsc(f.t) : 'Hueco: falta la respuesta'}">${quien}<p>${f ? xpEsc(f.t) : '…'}</p>${f ? `<small class="xc-es">${xpEsc(f.es)}</small>` : ''}</div>`;
    }).join('');
    band.innerHTML = p.fichas.map((f, k) => (U.s.d[k] >= 0 ? '' : xpFichaHTML(f, k, U))).join('');
    chat.querySelectorAll('[data-t]').forEach(b => { b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }; });
  });
};

XPD.letrero = (stage, p, s, api) => {
  stage.innerHTML = '<div class="xc-le"><div class="xc-lugares"></div><div class="xc-band"></div></div>';
  const root = stage.firstChild, lug = root.children[0], band = root.children[1];
  const resalta = a => { const i = a.t.toLowerCase().indexOf(a.clave.toLowerCase()); return i < 0 ? xpEsc(a.t) : `${xpEsc(a.t.slice(0, i))}<mark>${xpEsc(a.t.slice(i, i + a.clave.length))}</mark>${xpEsc(a.t.slice(i + a.clave.length))}`; };
  return xpEncajaUI(root, 'letrero', p, s, api, U => {
    const hecho = XP.letrero.ok(U.s, p);
    root.classList.toggle('hecho', hecho); root.classList.toggle('lleva', U.sel != null);
    lug.innerHTML = p.lugares.map((g, t) => {
      const L = XP_LUGAR[g], k = U.s.d.indexOf(t), a = p.avisos[k];
      return `<div class="xc-lug${a ? ' llena' : ''}${U.malas.includes(k) ? ' mal' : ''}" data-t="${t}" role="button" tabindex="0" aria-label="${L.en}: ${a ? xpEsc(a.t) : 'sin aviso'}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${L.d}"/></svg><b>${L.en}</b><span>${L.es}</span>
        <div class="xc-colg">${a ? `<p class="xc-aviso">${hecho ? resalta(a) : xpEsc(a.t)}</p><small class="xc-es">${xpEsc(a.es)}</small>` : ''}</div></div>`;
    }).join('');
    band.innerHTML = p.avisos.map((a, k) => (U.s.d[k] >= 0 ? '' : xpFichaHTML(a, k, U, 'xc-aviso'))).join('');
    lug.querySelectorAll('[data-t]').forEach(b => { b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }; });
  });
};
;
//#archivo js/explora-icf-ma-cuentas.js
// Preicfes · Matemáticas · mundo «Cuentas desde Cero» (spec 2026-12-01-preicfes-ma-cuentas): explicación de cada lección, desde el
// valor de cada cifra hasta los primos, paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la
// escena (fichas, casillas y dibujos con perilla); solo la práctica del examen es A–D. Ejemplos propios, que no salen en los
// ejercicios (js/courses/preicfes-ma-cuentas.js). Las ampliaciones muy detalladas están en js/explora-det-icf-ma-cuentas.js.
{
  const R = Math.round, clip = x => Math.max(0, Math.min(1, x));
  const mil = n => String(R(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const ABCD = ['A', 'B', 'C', 'D'];
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const caja = (K, x, y, w, h, s, tono = 'fc', cls = '') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls);

  // Figuras de «Así lo pregunta el examen»: los datos del enunciado dibujados, sin la respuesta (n = momento de la muestra).
  // 1 · Cuatro columnas con lo que se nombra en cada una. n 1: la columna vacía se enciende; n 2: las cifras debajo.
  const figColumnas = (cant, vacia) => (K, n) => {
    const xs = [52, 128, 204, 280], rot = ['millares', 'centenas', 'decenas', 'unidades'];
    return cant.map((q, i) => {
      const x = xs[i], luz = n === 1 && i === vacia;
      let s = K.t(x, 16, rot[i], luz ? 's tg' : 's tm') + K.r(x - 34, 24, 68, 82, luz ? 'fg' : 'fc', 8);
      for (let j = 0; j < q; j++) {
        if (i === 0) s += K.r(x - 28 + (j % 3) * 20, 32 + Math.floor(j / 3) * 22, 16, 16, 'fA', 2);
        else if (i === 1) s += K.r(x - 27 + (j % 3) * 20, 34 + Math.floor(j / 3) * 22, 14, 14, 'fa', 2);
        else if (i === 2) s += K.r(x - 21 + (j % 5) * 9, 32 + Math.floor(j / 5) * 36, 6, 30, 'fg', 1);
        else s += K.r(x - 23 + (j % 3) * 18, 36 + Math.floor(j / 3) * 20, 10, 10, 'ff', 2);
      }
      s += q ? K.t(x, 124, `× ${q}`, 's') : K.t(x, 124, luz ? 'vacía' : '', 's tg');
      return s + (n >= 2 ? K.t(x, 148, q, 'b ta') : '');
    }).join('');
  };
  // 2 · Siete salones de 32 y los 15 que faltaron. n 1: los salones juntos (7 · 32); n 2: los ausentes; n 3: se quitan.
  const figSalones = (K, n) => {
    let s = K.t(170, 14, 'cada salón: 32 niños', 's tm');
    for (let i = 0; i < 7; i++) s += K.r(16 + i * 44, 22, 38, 38, n === 1 || n === 3 ? 'fg' : 'fc', 6) + K.t(35 + i * 44, 47, '32', 's');
    if (n === 1 || n === 3) s += K.l(16, 68, 318, 68, 'la') + K.t(170, 84, '7 salones', 's tg');
    for (let i = 0; i < 15; i++) {
      const x = 72 + i * 14;
      s += K.c(x, 102, 5, n >= 2 ? 'ff' : 'fc');
      if (n === 3) s += K.l(x - 5, 107, x + 5, 97, 'lf');
    }
    return s + K.t(170, 128, n === 3 ? 'faltaron 15: se quitan' : 'faltaron 15', n >= 2 ? 's tf' : 's tm');
  };
  // Seis viajes de 45 puestos y los 28 puestos vacíos del día.
  const figBuses = K => {
    let s = K.t(170, 14, '6 viajes · 45 puestos en cada uno', 's tm');
    for (let i = 0; i < 6; i++) { const x = 16 + i * 52; s += K.r(x, 24, 46, 30, 'fc', 6) + K.c(x + 11, 56, 4, 'fk') + K.c(x + 35, 56, 4, 'fk') + K.t(x + 23, 44, '45', 's'); }
    for (let i = 0; i < 28; i++) s += K.r(76 + (i % 14) * 14, 76 + Math.floor(i / 14) * 14, 9, 9, 'fz', 2);
    return s + K.t(170, 124, '28 puestos vacíos en total', 's tm');
  };
  // 3 · Dos buses salen juntos a las 6:00. n 1: todas sus pasadas; n 2: la primera vez que vuelven a coincidir.
  const figBuses812 = (K, n) => {
    const X = t => 40 + t * 5.5;
    let s = '';
    [[8, 44, 'fG', 'bus 1 · cada 8 min'], [12, 84, 'fF', 'bus 2 · cada 12 min']].forEach(([c, y, cls, et]) => {
      s += K.t(40, y - 14, et, 's tm', 'start') + K.l(X(0), y, X(48), y, 'ls');
      for (let t = 0; t <= (n ? 48 : 0); t += c) s += K.c(X(t), y, 5, cls);
    });
    s += K.l(X(0), 114, X(48), 114, 'lm');
    for (let t = 0; t <= 48; t += 4) s += K.l(X(t), 110, X(t), 118, 'lm');
    s += K.t(X(0), 134, '6:00', 's tm') + K.t(X(48), 134, '6:48', 's tm');
    return s + (n >= 2 ? K.l(X(24), 30, X(24), 114, 'la d') + K.t(X(24), 134, '6:24', 's ta') : '');
  };
  // Los 36 lápices y los 54 borradores, en filas de 30.
  const figEstuches = K => {
    let s = K.t(20, 14, '36 lápices', 's tm', 'start');
    for (let i = 0; i < 36; i++) s += K.r(20 + (i % 30) * 9.4, 22 + Math.floor(i / 30) * 28, 4, 22, 'fa', 1);
    s += K.t(20, 92, '54 borradores', 's tm', 'start');
    for (let i = 0; i < 54; i++) s += K.r(20 + (i % 30) * 9.4, 100 + Math.floor(i / 30) * 16, 7, 10, 'fg', 2);
    return s;
  };

  // =================================================================================================== 1 · valor posicional
  // Casillas de la tabla de posiciones, centradas: rótulos arriba, cifra dentro. luz: la columna encendida.
  const posiciones = (K, rot, cifras, y, luz = -1, paso = 70) => rot.map((t, i) => {
    const x = 170 + (i - (rot.length - 1) / 2) * paso, w = paso - 8;
    return K.t(x, y - 8, t, i === luz ? 's tg' : 's tm') + K.r(x - w / 2, y, w, 46, i === luz ? 'fg' : 'fc', 8) + K.t(x, y + 32, cifras[i] ?? '', 'B');
  }).join('');
  const lugar = (v, K) => {
    const f = R(v.f);
    const pie = ['', '3 centenas: 300', '5 decenas: 50', '2 unidades: 2'][f] || '';
    return posiciones(K, ['centenas', 'decenas', 'unidades'], v.a > 0.5 ? ['3', '5', '2'] : [], 36, f - 1) +
      K.t(170, 118, pie, 'tg') + K.f(v.s, K.t(170, 160, '300 + 50 + 2 = 352', 'b ta'));
  };
  const cero = (v, K) => posiciones(K, ['centenas', 'decenas', 'unidades'], v.a > 0.5 ? ['4', v.z > 0.5 ? '0' : '', '8'] : [], 36, v.f > 0.5 ? 0 : v.z > 0.5 ? 1 : -1) +
    K.f(v.q, K.r(96, 104, 148, 30, 'ff', 8) + K.t(170, 124, 'sin la columna: 48', '')) + K.f(v.z, K.t(170, 154, 'el número es 408', 'b ta')) +
    K.f(v.g, K.r(96, 166, 148, 30, 'fc', 8) + K.t(170, 186, '480 es otro número', 'tg'));
  const compara = (v, K) => {
    const X = i => 110 + i * 40, f = R(v.f), A = '2847', B = '2874';
    let h = ['UM', 'C', 'D', 'U'].map((t, i) => K.t(X(i), 20, t, 's tm')).join('');
    if (f) h += K.r(X(f - 1) - 17, 32, 34, 76, f === 3 ? 'fg' : 'fa', 6);
    h += K.f(v.a, [0, 1, 2, 3].map(i => K.t(X(i), 58, A[i], 'b') + K.t(X(i), 96, B[i], 'b')).join(''));
    return h + K.f(v.r, K.t(170, 136, '2 874 > 2 847', 'b to')) + K.f(v.m, K.r(98, 150, 144, 30, 'fc', 8) + K.t(170, 170, '1 000 > 999', 'ta'));
  };
  // Recta entre dos marcas grandes para redondear. d: distancias; r: resultado; t: el segundo caso.
  const redondeaEn = (n, lo, hi, res, extra) => (v, K) => {
    const X = m => 40 + (m - lo) / (hi - lo) * 260, y = 100, mitad = (lo + hi) / 2;
    let h = K.l(30, y, 310, y, 'lm');
    for (let i = 0; i <= 10; i++) h += K.l(X(lo + i * (hi - lo) / 10), y - 4, X(lo + i * (hi - lo) / 10), y + 4, 'lm');
    h += K.f(v.b, K.l(X(lo), y - 9, X(lo), y + 9, 'la gr') + K.l(X(hi), y - 9, X(hi), y + 9, 'la gr') + K.t(X(lo), 128, mil(lo), 'ta') + K.t(X(hi), 128, mil(hi), 'ta'));
    h += K.f(v.a, K.c(X(n), y, 6, 'fG') + K.t(X(n), 70, mil(n), 'b tg'));
    h += K.f(v.m, K.l(X(mitad), y - 9, X(mitad), y + 9, 'lf gr') + K.t(X(mitad), 148, `mitad ${mil(mitad)}`, 's tf'));
    h += K.f(v.d, K.l(X(lo), 84, X(n) - 4, 84, 'lf') + K.l(X(n) + 4, 84, X(hi), 84, 'la') + K.t((X(lo) + X(n)) / 2, 52, `a ${mil(n - lo)}`, 's tf') + K.t((X(n) + X(hi)) / 2, 52, `a ${mil(hi - n)}`, 's ta'));
    return h + K.f(v.r, K.t(170, 174, `${mil(n)} ≈ ${mil(res)}`, 'b to')) + K.f(v.t, K.t(170, 24, extra, 's tg'));
  };

  // Diez en uno: unidades, barra, placa y millar.
  const agrupa = (v, K) => {
    let h = '';
    for (let i = 0; i < 10; i++) h += K.f(clip(v.u - i), K.r(20 + i * 16, 16, 12, 12, 'ff', 2));
    h += K.t(190, 27, 'unidades', 's tm', 'start');
    let barra = K.r(20, 46, 156, 14, 'fg', 2);
    for (let i = 1; i < 10; i++) barra += K.l(20 + i * 15.6, 46, 20 + i * 15.6, 60, 'lr');
    h += K.f(v.b, barra + K.t(190, 58, '1 decena: 10', 's tg', 'start'));
    let placa = K.r(20, 74, 84, 84, 'fa', 3);
    for (let i = 1; i < 10; i++) placa += K.l(20 + i * 8.4, 74, 20 + i * 8.4, 158, 'lr') + K.l(20, 74 + i * 8.4, 104, 74 + i * 8.4, 'lr');
    h += K.f(v.p, placa + K.t(120, 102, '1 centena: 100', 'ta', 'start'));
    h += K.f(v.m, Array.from({ length: 10 }, (_, i) => K.r(20 + i * 15, 174, 12, 18, 'fa', 2)).join('') + K.t(190, 188, '1 millar: 1 000', 's ta', 'start'));
    return h + K.f(v.r, K.t(120, 140, 'siempre diez en uno', 's tg', 'start'));
  };
  // Siete columnas, hasta los millones, y los grupos de tres.
  const grandes = (v, K) => {
    const X = i => 38 + i * 44, D = '4206053', f = R(v.f);
    let h = ['Mill', 'CM', 'DM', 'UM', 'C', 'D', 'U'].map((t, i) => K.f(i > 3 ? 1 : i === 0 ? v.m : v.a, K.t(X(i), 38, t, 's tm'))).join('');
    D.split('').forEach((c, i) => {
      const g = i === 0 ? 1 : i < 4 ? 2 : 3;
      h += K.r(X(i) - 19, 50, 38, 42, f === g ? 'fg' : 'fc', 6) + K.f(v.g, K.t(X(i), 79, c, 'b'));
    });
    h += K.f(v.g, [[0, 0], [1, 3], [4, 6]].map(([a, b]) => K.l(X(a) - 17, 104, X(b) + 17, 104, 'la gr')).join(''));
    return h + K.t(170, 140, ['', 'cuatro millones', 'doscientos seis mil', 'cincuenta y tres'][f] || '', 'b ta');
  };

  xpLec('icf-ma-cuentas-1', [
    ['El lugar de cada cifra',
      xpMira('dibujo', 'En un número, cada cifra **vale según el lugar** que ocupa. Miremos el 352.', { dib: lugar, v: { a: 0, f: 0, s: 0 }, alto: 178 }, [
        ['Este número es 352. Tiene tres cifras, cada una en su casilla.', { a: 1 }, '$352$'],
        ['El 2 está a la derecha: son 2 unidades, dos cosas sueltas.', { f: 3 }, '$2 \\cdot 1 = 2$'],
        ['El 5 está en las decenas: son 5 grupos de diez, o sea 50.', { f: 2 }, '$5 \\cdot 10 = 50$'],
        ['El 3 está en las centenas: son 3 grupos de cien, o sea 300.', { f: 1 }, '$3 \\cdot 100 = 300$'],
        ['Juntos son 300 más 50 más 2. Eso es descomponer un número.', { f: 0, s: 1 }, '$352 = 300 + 50 + 2$'],
      ], 'Cada cifra vale según su lugar: unidades, decenas (grupos de diez) y centenas (grupos de cien).'),
      xpHaz('casillas', '¿Cuánto vale cada cifra de $847$?', { filas: [{ tex: '$\\text{el 8}$', r: '800' }, { tex: '$\\text{el 4}$', r: '40' }, { tex: '$\\text{el 7}$', r: '7' }], fichas: ['800', '40', '7', '8', '4', '70'], pista: 'Mira en qué columna está cada cifra: centenas, decenas o unidades.' },
        '$847 = 800 + 40 + 7$.'),
      xpHaz('fichas', 'Escribe «doscientos sesenta y nueve»: una cifra en cada columna.', { slots: fila('centenas', 'decenas', 'unidades'), fichas: ['2', '6', '9', '0', '200', '60'], meta: ['2', '6', '9'], alto: 96, pista: 'En cada columna cabe una sola cifra, no el valor completo.' },
        'Doscientos sesenta y nueve se escribe 269.')],
    ['El cero guarda el puesto',
      xpMira('dibujo', 'Cuando una columna queda **vacía**, se escribe un **0**. Sin él el número cambia.', { dib: cero, v: { a: 0, q: 0, z: 0, f: 0, g: 0 }, alto: 204 }, [
        ['Queremos 4 centenas y 8 unidades, sin ninguna decena.', { a: 1 }],
        ['Si se borra la columna vacía, queda 48: un número muy distinto.', { q: 1 }, '$48$'],
        ['El 0 se escribe para decir: aquí no hay decenas.', { q: 0, z: 1 }, '$408$'],
        ['Así el 4 se queda en las centenas y vale 400.', { f: 1 }, '$408 = 400 + 8$'],
        ['Cuidado: 480 es otro. Ahí el 8 está en las decenas.', { g: 1 }, '$480 \\ne 408$'],
      ], 'El 0 marca una columna vacía y mantiene a las demás cifras en su lugar.'),
      xpHaz('casillas', 'Escribe el número que forman.', { filas: [{ tex: '$\\text{7 centenas y 1 unidad}$', r: '701' }, { tex: '$\\text{7 centenas y 1 decena}$', r: '710' }], fichas: ['701', '710', '71', '7 001', '17'], pista: 'Hay tres columnas. La que no se nombra lleva 0.' },
        '701 tiene cero decenas y 710 tiene cero unidades.')],
    ['Comparar números',
      xpMira('dibujo', 'Para saber cuál es **mayor** se comparan las cifras **de izquierda a derecha**.', { dib: compara, v: { a: 0, f: 0, r: 0, m: 0 }, alto: 188 }, [
        ['¿Cuál es mayor, 2 847 o 2 874? Los dos tienen cuatro cifras.', { a: 1 }],
        ['Se empieza por la izquierda: miles contra miles. Empate en 2.', { f: 1 }],
        ['Centenas: 8 contra 8. Siguen empatados.', { f: 2 }],
        ['Decenas: 4 contra 7. Aquí se decide: gana el 7.', { f: 3 }, '$4 < 7$'],
        ['Entonces 2 874 es mayor. El signo > se lee «es mayor que».', { r: 1 }, '$2\\,874 > 2\\,847$'],
        ['Y si uno tiene más cifras, es mayor: 1 000 le gana a 999.', { m: 1 }, '$1\\,000 > 999$'],
      ], 'Gana el que tiene más cifras; con las mismas, la primera columna distinta, de izquierda a derecha.'),
      xpHaz('fichas', 'Ordena de menor a mayor: $5\\,900$, $599$ y $5\\,090$.', { slots: fila('menor', 'medio', 'mayor'), fichas: ['5 900', '599', '5 090', '509'], meta: ['599', '5 090', '5 900'], alto: 96, pista: 'Primero cuenta las cifras. Entre los de cuatro cifras, compara las centenas.' },
        '$599 < 5\\,090 < 5\\,900$.')],
    ['Redondear',
      xpMira('dibujo', '**Redondear** es cambiar un número por una marca cercana y sencilla, como una centena.', { dib: redondeaEn(368, 300, 400, 400, '350 ≈ 400: en la mitad se sube'), v: { a: 0, b: 0, m: 0, d: 0, r: 0, t: 0 }, alto: 186 }, [
        ['Tenemos 368 y queremos decir más o menos cuántos son.', { a: 1 }, '$368$'],
        ['Está entre 300 y 400: son las dos centenas que lo encierran.', { b: 1 }],
        ['La mitad del camino entre ellas es 350.', { m: 1 }, '$350$'],
        ['368 queda a 68 de 300 y a 32 de 400: está más cerca de 400.', { d: 1 }],
        ['Redondeado a la centena es 400. El signo ≈ se lee «aproximadamente».', { r: 1 }, '$368 \\approx 400$'],
        ['Si cae justo en la mitad, como 350, por acuerdo se sube.', { t: 1 }, '$350 \\approx 400$'],
      ], 'Busca las dos marcas que encierran el número y escoge la más cercana; en la mitad exacta, se sube.'),
      xpHaz('casillas', 'Redondea cada número a la **decena**.', { filas: [{ tex: '$84$', r: '80' }, { tex: '$126$', r: '130' }, { tex: '$355$', r: '360' }], fichas: ['80', '90', '130', '120', '360', '350'], pista: 'Las decenas vecinas terminan en 0. Mira si el número pasó la mitad, que termina en 5.' },
        '$84 \\approx 80$, $126 \\approx 130$ y $355 \\approx 360$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En una colecta hay 4 billetes de mil, 3 monedas de cien y 6 de un peso. Pon el total.', { slots: fila('total'), fichas: ['4 306', '436', '4 360', '4 036'], meta: ['4 306'], alto: 96, pista: 'Mil, cien y uno son columnas distintas. Falta una columna: ¿cuál lleva 0?' },
        '$4\\,000 + 300 + 6 = 4\\,306$ pesos.')],
  ], 'Cada cifra vale por su lugar; el cero guarda el puesto; se compara desde la izquierda y se redondea a la marca más cercana.');

  xpAmplia('icf-ma-cuentas-1', {
    conecta: null,
    desde: [
      ['Desde cero: contar de a diez',
        xpMira('dibujo', 'Para contar muchas cosas se hacen **grupos de diez**. Diez grupos forman uno más grande.', { dib: agrupa, v: { u: 0, b: 0, p: 0, m: 0, r: 0 }, alto: 200 }, [
          ['Contar piedritas de una en una cansa. Cada una es una unidad.', { u: 10 }, '$10 \\text{ unidades}$'],
          ['Diez sueltas se amarran en un grupo: eso es una decena.', { b: 1 }, '$10 \\text{ unidades} = 1 \\text{ decena}$'],
          ['Diez decenas juntas forman una placa: una centena, cien.', { p: 1 }, '$10 \\cdot 10 = 100$'],
          ['Y diez centenas juntas forman un millar: mil.', { m: 1 }, '$10 \\cdot 100 = 1\\,000$'],
          ['Siempre es igual: diez de un tamaño hacen uno del siguiente.', { r: 1 }],
        ], 'Diez unidades son una decena, diez decenas una centena y diez centenas un millar.'),
        xpHaz('casillas', 'Cambia de tamaño con grupos de diez.', { filas: [{ tex: '$\\text{30 unidades, en decenas}$', r: '3' }, { tex: '$\\text{5 centenas, en unidades}$', r: '500' }, { tex: '$\\text{2 millares, en centenas}$', r: '20' }], fichas: ['3', '500', '20', '300', '50', '200'], pista: 'Cada vez que pasas a un tamaño mayor, diez se vuelven uno; al revés, uno se vuelve diez.' },
          '30 unidades son 3 decenas; 5 centenas son 500; 2 millares son 20 centenas.')],
    ],
    despues: [
      ['Más difícil: miles y millones',
        xpMira('dibujo', 'Los lugares siguen creciendo. Para leer un número grande se parte en **grupos de tres**.', { dib: grandes, v: { a: 0, m: 0, g: 0, f: 0 }, alto: 164 }, [
          ['Después del millar vienen las decenas y las centenas de mil.', { a: 1 }],
          ['Y mil millares forman un millón.', { m: 1 }, '$1\\,000 \\cdot 1\\,000 = 1\\,000\\,000$'],
          ['Para leer, se agrupan las cifras de tres en tres desde la derecha.', { g: 1 }, '$4\\,206\\,053$'],
          ['El primer grupo es 4: se dice «cuatro millones».', { f: 1 }],
          ['El segundo es 206: «doscientos seis mil».', { f: 2 }],
          ['El último es 053: «cincuenta y tres». El número se lee todo seguido.', { f: 3 }],
        ], 'Se agrupa de a tres desde la derecha: millones, miles y unidades. El cero sigue guardando su puesto.'),
        xpHaz('casillas', 'Escribe con cifras.', { filas: [{ tex: '$\\text{dos millones ochenta mil}$', r: '2 080 000' }, { tex: '$\\text{novecientos mil quince}$', r: '900 015' }], fichas: ['2 080 000', '2 000 080', '900 015', '900 150', '2 800 000'], pista: 'Cada grupo después del primero tiene tres cifras. Rellena con ceros lo que no se nombra.' },
          '$2\\,080\\,000$ y $900\\,015$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una bodega guarda tornillos: 7 millares, 5 decenas y 2 unidades. ¿Cuántos tornillos son?', { letras: ABCD, paras: [['752'], ['7 520'], ['7 052'], ['70 052']], figura: { alto: 158, alt: 'Cuatro columnas: 7 cajas de mil, ninguna de cien, 5 de diez y 2 sueltos', dib: figColumnas([7, 0, 5, 2], 1) } }, [
        ['No se nombran centenas: esa columna va con 0.', { fig: 1 }, '$7\\,000 + 50 + 2$'],
        ['La A saltó el cero: 752 no tiene millares.', { luz: [0], nota: { 0: 'sin millares' } }],
        ['La B corre las cifras: pone el 5 en las centenas.', { luz: [1], nota: { 1: 'corrido' } }],
        ['La D agrega una columna que nadie pidió.', { luz: [3], nota: { 3: 'un cero de más' } }],
        ['La C acierta: 7 052.', { luz: [2], nota: { 2: 'correcta' }, fig: 2 }, '$7\\,052$'],
      ], 'Ubica cada cantidad en su columna y rellena con 0 las que no se nombran.'),
      xpHaz('hoja', 'Un vivero tiene 9 millares, 3 centenas y 4 unidades de plantas. Toca cuántas son.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['934'], ['9 304'], ['9 340'], ['93 004']], figura: { alto: 132, alt: 'Cuatro columnas: 9 cajas de mil, 3 de cien, ninguna de diez y 4 sueltas', dib: figColumnas([9, 3, 0, 4], 2) }, pista: 'Son cuatro columnas: millares, centenas, decenas y unidades. Una está vacía.' }, '$9\\,000 + 300 + 4 = 9\\,304$.')],
    cierre: 'El lugar manda: cada columna vale diez veces la de su derecha, y el cero guarda las que están vacías.',
  });

  // =================================================================================================== 2 · operar por partes
  const XC = [150, 192, 234];
  // Suma en columnas 357 + 285. s: 1 unidades, 2 decenas, 3 centenas, 4 resultado.
  const suma = (v, K) => {
    const s = R(v.s), col = s >= 1 && s <= 3 ? 3 - s : -1;
    let h = ['C', 'D', 'U'].map((t, i) => K.t(XC[i], 16, t, 's tm')).join('');
    if (col >= 0) h += K.r(XC[col] - 18, 46, 36, 100, 'fa', 6);
    h += K.f(v.a, '357'.split('').map((c, i) => K.t(XC[i], 72, c, 'b')).join('') + '285'.split('').map((c, i) => K.t(XC[i], 100, c, 'b')).join('') + K.t(108, 100, '+', 'b') + K.l(96, 112, 258, 112));
    h += (s >= 1 ? K.t(XC[1], 40, '1', 'tg') : '') + (s >= 2 ? K.t(XC[0], 40, '1', 'tg') : '');
    h += (s >= 1 ? K.t(XC[2], 138, '2', 'b ta') : '') + (s >= 2 ? K.t(XC[1], 138, '4', 'b ta') : '') + (s >= 3 ? K.t(XC[0], 138, '6', 'b ta') : '');
    return h + K.t(64, 40, s >= 1 ? 'llevo' : '', 's tm') + (s >= 4 ? K.t(170, 172, '357 + 285 = 642', 'b to') : '');
  };
  // Resta en columnas 524 − 268, prestando dos veces.
  const resta = (v, K) => {
    const s = R(v.s), col = s === 1 ? 2 : s === 2 || s === 3 ? 1 : s === 4 ? 0 : -1;
    let h = ['C', 'D', 'U'].map((t, i) => K.t(XC[i], 16, t, 's tm')).join('');
    if (col >= 0) h += K.r(XC[col] - 18, 46, 36, 100, s === 2 ? 'ff' : 'fa', 6);
    h += K.f(v.a, '524'.split('').map((c, i) => K.t(XC[i], 72, c, 'b')).join('') + '268'.split('').map((c, i) => K.t(XC[i], 100, c, 'b')).join('') + K.t(108, 100, '−', 'b') + K.l(96, 112, 258, 112));
    if (s >= 1) h += K.l(XC[1] - 8, 72, XC[1] + 8, 58, 'lf') + K.t(XC[2], 40, '14', 'tg') + K.t(XC[1], 40, s >= 3 ? '11' : '1', 'tg') + K.t(XC[2], 138, '6', 'b ta');
    if (s >= 3) h += K.l(XC[0] - 8, 72, XC[0] + 8, 58, 'lf') + K.t(XC[0], 40, '4', 'tg') + K.t(XC[1], 138, '5', 'b ta');
    if (s >= 4) h += K.t(XC[0], 138, '2', 'b ta');
    return h + (s >= 5 ? K.t(170, 174, '256 + 268 = 524', 'b to') : '');
  };
  // El rectángulo filas × columnas partido en decenas y unidades.
  const partes = (f, d, u) => (v, K) => {
    const w = 270, wd = Math.max(160, Math.min(226, w * d / (d + u))), x0 = 46;
    let h = K.f(v.a, K.r(x0, 40, w, 84, 'fc', 3) + K.t(28, 87, f, 'b') + K.t(x0 + w / 2, 146, `${f} filas de ${d + u}`, 's tm'));
    h += K.f(v.c, K.r(x0, 40, wd - 2, 84, 'fa', 3) + K.r(x0 + wd + 2, 40, w - wd - 2, 84, 'fg', 3) + K.t(x0 + wd / 2, 30, d, 'ta') + K.t(x0 + wd + (w - wd) / 2, 30, u, 'tg'));
    h += K.f(v.g, K.t(x0 + wd / 2, 90, f * d, 'B')) + K.f(v.h, K.t(x0 + wd + (w - wd) / 2 + 1, 88, f * u, 'b'));
    return h + K.f(v.t, K.t(170, 174, `${f * d} + ${f * u} = ${f * (d + u)}`, 'b to'));
  };
  // Repartir 23 dulces en 4 bolsas, ronda por ronda.
  const reparte = (v, K) => {
    const r = R(v.r), quedan = 23 - 4 * r;
    let h = K.t(14, 14, 'sin repartir', 's tm', 'start');
    for (let i = 0; i < quedan; i++) h += K.c(20 + i * 13.4, 30, 5, v.s > 0.5 ? 'fF' : 'fg');
    for (let j = 0; j < 4; j++) {
      const x = 20 + j * 78;
      h += K.r(x, 52, 66, 100, 'fc', 12) + K.t(x + 33, 170, `bolsa ${j + 1}`, 's tm');
      for (let i = 0; i < r; i++) h += K.c(x + 22 + (i % 2) * 22, 72 + Math.floor(i / 2) * 26, 8, 'fa');
    }
    return h + K.f(v.t, K.t(170, 194, '23 = 4 · 5 + 3', 'b to'));
  };
  // Alinear dos números por la derecha; m: mal alineados.
  const alinea = (v, K) => {
    const X = i => 150 + i * 40, corre = -40 * (v.m || 0);
    let h = ['C', 'D', 'U'].map((t, i) => K.t(X(i), 18, t, v.f > 0.5 ? 's ta' : 's tm')).join('');
    h += K.f(v.f, [0, 1, 2].map(i => K.r(X(i) - 17, 26, 34, 96, 'fn d', 6)).join(''));
    h += K.f(v.a, '305'.split('').map((c, i) => K.t(X(i), 56, c, 'b')).join(''));
    h += K.f(v.b, K.t(X(1) + corre, 96, '4', 'b tg') + K.t(X(2) + corre, 96, '2', 'b tg') + K.t(98, 96, '+', 'b') + K.l(86, 128, 258, 128));
    h += K.f(v.m, K.t(170, 164, 'mal puestos: se mezclan lugares', 's tf'));
    return h + K.f(v.t, '347'.split('').map((c, i) => K.t(X(i), 154, c, 'b to')).join(''));
  };
  const compra = (v, K) => {
    let h = [0, 1, 2].map(i => K.f(v.a, caja(K, 16 + i * 62, 14, 54, 34, '12', 'fa'))).join('') + K.f(v.a, caja(K, 214, 14, 108, 34, 'balón 25', 'fg'));
    h += K.f(v.b, caja(K, 30, 62, 150, 30, '3 · 12 = 36', 'fc', 'ta'));
    h += K.f(v.c, caja(K, 190, 62, 132, 30, '36 + 25 = 61', 'fc', 'tg'));
    h += K.f(v.d, caja(K, 90, 108, 160, 34, '100 − 61 = 39', 'fo', 'b'));
    return h + K.f(v.e, K.ar(105, 94, 130, 106, 'lm') + K.ar(255, 94, 220, 106, 'lm') + K.t(170, 170, 'un paso alimenta al siguiente', 's tm'));
  };

  xpLec('icf-ma-cuentas-2', [
    ['Sumar llevando',
      xpMira('dibujo', 'Para **sumar** en columnas se empieza por las unidades. Lo que pasa de 9 se **lleva** a la izquierda.', { dib: suma, v: { a: 0, s: 0 }, alto: 182 }, [
        ['Para sumar 357 y 285 se pone un número debajo del otro.', { a: 1 }, '$357 + 285$'],
        ['Unidades: 7 + 5 son 12. Escribo 2 y llevo 1 a las decenas.', { s: 1 }, '$7 + 5 = 12$'],
        ['Decenas: 5 + 8 y la que llevé son 14. Escribo 4 y llevo 1.', { s: 2 }, '$5 + 8 + 1 = 14$'],
        ['Centenas: 3 + 2 y la que llevé son 6.', { s: 3 }, '$3 + 2 + 1 = 6$'],
        ['El resultado es 642. Llevar es cambiar diez de un lugar por uno del siguiente.', { s: 4 }, '$642$'],
      ], 'Se suma de derecha a izquierda; si una columna llega a 10 o más, se lleva uno a la siguiente.'),
      xpHaz('casillas', 'Suma por columnas.', { filas: [{ tex: '$48 + 37$', r: '85' }, { tex: '$264 + 178$', r: '442' }], fichas: ['85', '442', '75', '332', '452', '715'], pista: 'Empieza por las unidades y no olvides sumar la que llevas.' },
        '$48 + 37 = 85$ y $264 + 178 = 442$.'),
      xpHaz('fichas', 'En $596 + 238$, empieza por las unidades: pon la cifra que se escribe y lo que se lleva.', { slots: fila('se escribe', 'se lleva'), fichas: ['4', '1', '14', '8'], meta: ['4', '1'], alto: 96, pista: 'Suma 6 y 8. De ese resultado, la última cifra se escribe y la otra se lleva.' },
        '$6 + 8 = 14$: se escribe 4 y se lleva 1.')],
    ['Restar prestando',
      xpMira('dibujo', 'Para **restar**, si arriba no alcanza, se **presta** uno de la columna de la izquierda: vale diez.', { dib: resta, v: { a: 0, s: 0 }, alto: 184 }, [
        ['Ahora 524 − 268. Se resta columna por columna, desde las unidades.', { a: 1 }, '$524 - 268$'],
        ['A 4 no se le quitan 8. Pido 1 decena: quedan 14 unidades.', { s: 1 }, '$14 - 8 = 6$'],
        ['Arriba queda 1 decena, y no alcanza para quitar 6.', { s: 2 }],
        ['Pido 1 centena, que son 10 decenas. Ahora 11 − 6 = 5.', { s: 3 }, '$11 - 6 = 5$'],
        ['Quedan 4 centenas: 4 − 2 = 2. El resultado es 256.', { s: 4 }, '$256$'],
        ['Se comprueba sumando: 256 + 268 vuelve a dar 524.', { s: 5 }, '$256 + 268 = 524$'],
      ], 'Si arriba no alcanza, presta uno de la izquierda: son diez de esta columna. Comprueba sumando.'),
      xpHaz('casillas', 'Resta y comprueba en tu cabeza sumando.', { filas: [{ tex: '$63 - 28$', r: '35' }, { tex: '$402 - 175$', r: '227' }], fichas: ['35', '227', '45', '373', '237', '335'], pista: 'Cuando prestas, la columna de la izquierda queda con uno menos.' },
        '$63 - 28 = 35$ y $402 - 175 = 227$.')],
    ['Multiplicar por partes',
      xpMira('dibujo', 'Un producto grande se calcula **por partes**: se separan las decenas de las unidades.', { dib: partes(6, 20, 4), v: { a: 0, c: 0, g: 0, h: 0, t: 0 }, alto: 186 }, [
        ['Son 6 filas de 24 cuadritos. ¿Cuántos hay en total?', { a: 1 }, '$6 \\cdot 24$'],
        ['Parto el 24 en 20 y 4: el rectángulo queda en dos pedazos.', { c: 1 }, '$24 = 20 + 4$'],
        ['El pedazo grande: 6 por 20 son 120.', { g: 1 }, '$6 \\cdot 20 = 120$'],
        ['El pedazo pequeño: 6 por 4 son 24.', { h: 1 }, '$6 \\cdot 4 = 24$'],
        ['Juntos, 120 + 24 = 144. Así se multiplica por partes.', { t: 1 }, '$6 \\cdot 24 = 144$'],
      ], 'Parte el número en decenas y unidades, multiplica cada parte y suma.'),
      xpHaz('fichas', 'Calcula $4 \\cdot 38$ por partes.', { slots: fila('4 · 30', '4 · 8', 'total'), fichas: ['120', '32', '152', '12', '1 232', '124'], meta: ['120', '32', '152'], alto: 96, pista: 'Multiplica 4 por 30 y 4 por 8, y después suma los dos resultados.' },
        '$120 + 32 = 152$.'),
      xpHaz('casillas', 'Por 10, por 100 y por decenas.', { filas: [{ tex: '$23 \\cdot 10$', r: '230' }, { tex: '$14 \\cdot 100$', r: '1 400' }, { tex: '$7 \\cdot 30$', r: '210' }], fichas: ['230', '1 400', '210', '2 300', '140', '73'], pista: 'Por 10 se agrega un cero. 7 · 30 es 7 · 3 con un cero.' },
        '$230$, $1\\,400$ y $210$.')],
    ['Dividir es repartir',
      xpMira('dibujo', '**Dividir** es repartir en partes iguales. Lo que no alcanza para otra ronda es el **residuo**.', { dib: reparte, v: { r: 0, s: 0, t: 0 }, alto: 204 }, [
        ['Dividir 23 entre 4 es repartir 23 dulces en 4 bolsas iguales.', {}, '$23 \\div 4$'],
        ['Doy uno a cada bolsa: en esta primera ronda salen 4 dulces.', { r: 1 }, '$4 \\cdot 1 = 4$'],
        ['Sigo hasta la quinta ronda: 20 repartidos, 5 en cada bolsa.', { r: 5 }, '$4 \\cdot 5 = 20$'],
        ['Quedan 3 y no alcanza otra ronda: ese es el residuo.', { s: 1 }, '$23 - 20 = 3$'],
        ['Se escribe 23 = 4 · 5 + 3. El 5 se llama cociente.', { t: 1 }, '$23 = 4 \\cdot 5 + 3$'],
      ], 'El cociente es lo que toca a cada parte; el residuo es lo que sobra y es menor que el divisor.'),
      xpHaz('fichas', 'Reparte 26 colores entre 3 niños, en partes iguales.', { slots: fila('a cada uno', 'sobran'), fichas: ['8', '2', '9', '1', '23'], meta: ['8', '2'], alto: 96, pista: 'Busca en la tabla del 3 el resultado más cercano a 26 sin pasarte.' },
        '$26 = 3 \\cdot 8 + 2$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un puesto recibe 4 cubetas de 36 huevos y 19 llegan rotos. Calcula los huevos que llegaron y los buenos.', { filas: [{ tex: '$4 \\cdot 36$', r: '144' }, { tex: '$144 - 19$', r: '125' }], fichas: ['144', '125', '124', '163', '135'], pista: 'Primero todos los huevos, por partes; después quita los rotos.' },
        'Llegaron 144 huevos y 125 están buenos.')],
  ], 'Se suma llevando, se resta prestando, se multiplica por partes y dividir es repartir mirando lo que sobra.');

  xpAmplia('icf-ma-cuentas-2', {
    conecta: 'icf-ma-cuentas-1',
    desde: [
      ['Desde cero: las columnas',
        xpMira('dibujo', 'Antes de operar, los números se **alinean**: cada lugar debajo del mismo lugar.', { dib: alinea, v: { a: 0, b: 0, f: 0, m: 0, t: 0 }, alto: 178 }, [
          ['Ya sabes que cada cifra vale según su lugar: 305 tiene 3 centenas.', { a: 1 }],
          ['Para sumarle 42, se escribe debajo, alineado por la derecha.', { b: 1 }],
          ['Unidades con unidades, decenas con decenas, centenas con centenas.', { f: 1 }],
          ['Si se corre a la izquierda, se suman decenas con centenas.', { m: 1 }],
          ['Bien puestos, columna por columna, 305 + 42 da 347.', { m: 0, t: 1 }, '$305 + 42 = 347$'],
        ], 'Antes de operar, alinea por la derecha: unidades con unidades y decenas con decenas.'),
        xpHaz('casillas', 'Alinea en tu cabeza y suma.', { filas: [{ tex: '$520 + 7$', r: '527' }, { tex: '$41 + 308$', r: '349' }], fichas: ['527', '349', '590', '718', '357'], pista: 'El número corto va debajo de las últimas cifras del largo.' },
          '$520 + 7 = 527$ y $41 + 308 = 349$.')],
    ],
    despues: [
      ['Más difícil: varias cuentas seguidas',
        xpMira('dibujo', 'Un problema puede pedir **varias operaciones**: se hace una a la vez, en orden.', { dib: compra, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 180 }, [
          ['Se compran 3 bolsas de 12 mil y un balón de 25 mil, con 100 mil.', { a: 1 }],
          ['Primero lo repetido: 3 por 12 son 36.', { b: 1 }, '$3 \\cdot 12 = 36$'],
          ['Luego se junta el balón: 36 + 25 = 61.', { c: 1 }, '$36 + 25 = 61$'],
          ['La devuelta es lo que se entrega menos el costo.', { d: 1 }, '$100 - 61 = 39$'],
          ['Cada paso usa el resultado del paso anterior.', { e: 1 }],
        ], 'Decide qué se repite, qué se junta y qué se quita; haz una operación a la vez.'),
        xpHaz('fichas', '5 cuadernos de 7 mil y un morral de 48 mil, con 100 mil. Pon los cuadernos, el costo y la devuelta.', { slots: fila('cuadernos', 'costo', 'devuelta'), fichas: ['35', '83', '17', '27', '55'], meta: ['35', '83', '17'], alto: 96, pista: 'Multiplica primero; suma el morral; resta el costo de 100.' },
          '$5 \\cdot 7 = 35$, $35 + 48 = 83$ y $100 - 83 = 17$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En una escuela hay 7 salones de 32 niños. Si hoy faltaron 15, ¿cuántos asistieron?', { letras: ABCD, paras: [['209'], ['224'], ['239'], ['54']], figura: { alto: 136, alt: 'Siete salones de 32 niños y quince niños que faltaron', dib: figSalones } }, [
        ['Primero cuántos son en total: 7 salones de 32 niños.', { fig: 1 }, '$7 \\cdot 32 = 224$'],
        ['La B se queda ahí: olvidó a los que faltaron.', { luz: [1], nota: { 1: 'a medias' }, fig: 2 }],
        ['La C suma los ausentes en vez de quitarlos.', { luz: [2], nota: { 2: 'sumó' } }],
        ['La D suma los tres números: no cuenta grupos iguales.', { luz: [3], nota: { 3: '7 + 32 + 15' } }],
        ['224 − 15 = 209. La A es la correcta.', { luz: [0], nota: { 0: 'correcta' }, fig: 3 }, '$224 - 15 = 209$'],
      ], 'Lee qué se repite y qué se quita; las opciones suelen ser pasos a medias.'),
      xpHaz('hoja', 'Un bus hace 6 viajes de 45 puestos y en total quedaron 28 puestos vacíos. Toca cuántas personas viajaron.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['270'], ['298'], ['242'], ['79']], figura: { alto: 132, alt: 'Seis viajes de bus de 45 puestos y 28 puestos vacíos en total', dib: figBuses }, pista: 'Primero todos los puestos de los 6 viajes; después quita los vacíos.' }, '$6 \\cdot 45 = 270$ y $270 - 28 = 242$.')],
    cierre: 'Alinea, opera por columnas o por partes, reparte mirando el residuo y comprueba con la operación contraria.',
  });

  // =================================================================================================== 3 · múltiplos, divisores y primos
  // Saltos de 5 sobre la recta de 0 a 35.
  const saltos5 = (v, K) => {
    const X = n => 20 + n * 300 / 35, y = 110;
    let h = K.l(12, y, 328, y, 'lm');
    for (let n = 0; n <= 35; n++) h += K.l(X(n), y - (n % 5 ? 3 : 6), X(n), y + (n % 5 ? 3 : 6), 'lm') + (n % 5 ? '' : K.t(X(n), y + 24, n, 's'));
    const k = v.k;
    for (let i = 0; i < k - 0.02 && i < 7; i++) h += K.arc((X(i * 5) + X(i * 5 + 5)) / 2, y, (X(5) - X(0)) / 2, 180, 180 - 180 * clip(k - i), 'la gr');
    h += K.c(X(Math.min(35, 5 * k)), y, 6, 'fA');
    h += K.f(v.n, K.t(170, 34, '5 · 4 = 20', 'b ta'));
    return h + K.f(v.m, K.c(X(23), y, 5, 'fF') + K.t(X(23), 62, 'el 23 no', 's tf') + K.l(X(23), 68, X(23), y - 8, 'lf d')) + K.t(170, 164, 'saltos de 5 en 5', 's tm');
  };
  // n puntos en filas de a w. Escribe qué sobra.
  const enFilas = (K, n, w, y0 = 18, paso = 22) => {
    const x0 = 170 - (Math.min(w, n) - 1) * paso / 2, llenas = Math.floor(n / w) * w;
    let h = '';
    for (let i = 0; i < n; i++) h += K.c(x0 + (i % w) * paso, y0 + Math.floor(i / w) * paso, 8, i < llenas ? 'fa' : 'fF');
    return h;
  };
  const doce = (v, K) => {
    const w = Math.max(1, R(v.w)), r = 12 % w;
    return enFilas(K, 12, w) + K.t(170, 142, r ? `de a ${w}: sobran ${r}` : `de a ${w}: filas completas`, r ? 'tf' : 'ta') + K.f(v.t, K.t(170, 168, 'divisores de 12: 1 2 3 4 6 12', 's tg'));
  };
  const primoDib = (v, K) => {
    const n = Math.max(1, R(v.n)), w = Math.max(1, Math.min(n, R(v.w)));
    return enFilas(K, n, w, 22) + K.t(170, 100, `${n} puntos de a ${w}`, 's tm') + K.f(v.t, K.t(170, 126, 'divisores de 7: 1 y 7', 'ta')) +
      K.f(v.p, K.r(100, 140, 140, 30, 'fg', 8) + K.t(170, 160, 'primo', 'b')) + K.f(v.u, K.t(170, 160, 'el 1: un solo divisor', 'tf'));
  };
  // Múltiplos de 4 y de 6; divisores de 12 y de 18.
  const comunes = (v, K) => {
    const fil = (y, rot, ns, cual, tono) => K.t(58, y + 5, rot, 's tm', 'end') + ns.map((n, i) => K.r(66 + i * 44, y - 13, 38, 26, n === cual ? tono : 'fc', 8) + K.t(85 + i * 44, y + 5, n, 's')).join('');
    let h = K.f(v.a, fil(24, 'de 4', [4, 8, 12, 16, 20, 24], v.m > 0.5 ? 12 : 0, 'fg')) + K.f(v.b, fil(56, 'de 6', [6, 12, 18, 24, 30, 36], v.m > 0.5 ? 12 : 0, 'fg'));
    h += K.f(v.m, K.t(170, 90, 'mcm: 12', 'tg'));
    h += K.f(v.d, fil(120, 'de 12', [1, 2, 3, 4, 6, 12], v.g > 0.5 ? 6 : 0, 'fa') + fil(152, 'de 18', [1, 2, 3, 6, 9, 18], v.g > 0.5 ? 6 : 0, 'fa'));
    return h + K.f(v.g, K.t(170, 186, 'mcd: 6', 'ta'));
  };
  // 20 o 22 repartidos en 5 grupos.
  const exacta = (v, K) => {
    const n = R(v.n), c = Math.floor(n / 5), r = n - 5 * c;
    let h = '';
    for (let j = 0; j < 5; j++) {
      const x = 14 + j * 64;
      h += K.r(x, 14, 56, 76, 'fc', 10);
      for (let i = 0; i < c; i++) h += K.c(x + 17 + (i % 2) * 22, 32 + Math.floor(i / 2) * 22, 7, 'fa');
    }
    h += K.t(14, 116, r ? 'sobran' : 'no sobra nada', r ? 's tf' : 's to', 'start');
    for (let i = 0; i < r; i++) h += K.c(86 + i * 22, 112, 7, 'fF');
    return h + K.f(v.e, K.t(170, 146, 'división exacta', 'b to')) + K.f(v.r, K.t(170, 170, 'residuo: lo que sobra', 's tg'));
  };
  const relacion = (v, K) => {
    let h = K.f(v.a, K.r(100, 12, 140, 42, 'fa', 10) + K.t(170, 40, '28 = 4 · 7', 'b'));
    h += K.f(v.m, caja(K, 20, 68, 300, 30, '28 es múltiplo de 4 y de 7', 'fc', 'ta'));
    h += K.f(v.d, caja(K, 20, 104, 300, 30, '4 y 7 son divisores de 28', 'fc', 'tg'));
    h += K.f(v.i, K.t(170, 160, 'múltiplos de 7: 7, 14, 21, 28, 35…', 's ta'));
    return h + K.f(v.f, K.t(170, 186, 'divisores de 28: 1, 2, 4, 7, 14, 28', 's tg'));
  };

  xpLec('icf-ma-cuentas-3', [
    ['Múltiplos: las tablas sin fin',
      xpMira('dibujo', 'Los **múltiplos** de un número son los lugares donde caes saltando de ese tamaño.', { dib: saltos5, v: { k: 0, n: 0, m: 0 }, alto: 178 }, [
        ['Salta de 5 en 5 desde el 0 sobre la recta.', { k: 1 }, '$5$'],
        ['Caes en 5, 10, 15 y 20: son múltiplos de 5.', { k: 4 }, '$5, 10, 15, 20$'],
        ['Son los resultados de la tabla del 5.', { n: 1 }, '$5 \\cdot 4 = 20$'],
        ['Y no se acaban: siguen 25, 30, 35 sin fin.', { k: 7 }],
        ['El 23 no es múltiplo de 5: ningún salto cae ahí.', { m: 1 }],
      ], 'Los múltiplos de un número son los resultados de su tabla; hay infinitos.'),
      xpHaz('casillas', 'Halla cada múltiplo con la tabla.', { filas: [{ tex: '$\\text{2.º múltiplo de 7}$', r: '14' }, { tex: '$\\text{5.º múltiplo de 9}$', r: '45' }, { tex: '$\\text{3.º múltiplo de 12}$', r: '36' }], fichas: ['14', '45', '36', '21', '54', '15'], pista: 'El 5.º múltiplo de un número es ese número por 5.' },
        '$7 \\cdot 2 = 14$, $9 \\cdot 5 = 45$ y $12 \\cdot 3 = 36$.')],
    ['Divisores: partir sin resto',
      xpMira('dibujo', 'Un **divisor** de un número es un tamaño de fila que lo acomoda **sin que sobre nada**.', { dib: doce, v: { w: 12, t: 0 }, alto: 180 }, [
        ['Con 12 puntos, una sola fila de 12 no deja nada suelto.', {}],
        ['De a 6 quedan dos filas completas.', { w: 6 }, '$12 = 6 \\cdot 2$'],
        ['De a 4 son tres filas completas.', { w: 4 }, '$12 = 4 \\cdot 3$'],
        ['De a 5 sobran 2: el 5 no es divisor de 12.', { w: 5 }, '$12 = 5 \\cdot 2 + 2$'],
        ['Los que sirven son 1, 2, 3, 4, 6 y 12.', { w: 3, t: 1 }, '$12 = 3 \\cdot 4$'],
      ], 'a es divisor de n si n dividido entre a no deja resto.'),
      xpHaz('fichas', 'Pon en la caja las **dos** fichas que son divisores de 15.', { slots: [{ x: 170, y: 40, w: 210, h: 56, n: 2, et: 'divisores de 15' }], fichas: ['5', '4', '3', '6', '10'], meta: [['3', '5']], alto: 96, pista: 'Un divisor de 15 aparece en una multiplicación que da 15.' },
        '$15 = 3 \\cdot 5$.')],
    ['Números primos',
      xpMira('dibujo', 'Un número **primo** solo se acomoda en una fila: tiene exactamente **dos divisores**.', { dib: primoDib, v: { n: 7, w: 1, t: 0, p: 0, u: 0 }, alto: 178 }, [
        ['Con 7 puntos solo salen una fila de 7 o 7 filas de 1.', { w: 7 }],
        ['Sus únicos divisores son el 1 y el 7.', { t: 1 }, '$7 = 1 \\cdot 7$'],
        ['Un número así se llama primo: tiene exactamente dos divisores.', { p: 1 }],
        ['El 8 se parte en 2 filas de 4: tiene más divisores. Es compuesto.', { n: 8, w: 4, t: 0, p: 0 }, '$8 = 2 \\cdot 4$'],
        ['El 1 tiene un solo divisor: no es primo ni compuesto.', { n: 1, w: 1, u: 1 }],
      ], 'Primo: exactamente dos divisores, 1 y él mismo. Compuesto: más de dos. El 1 no es ninguno.'),
      xpHaz('fichas', 'Separa los primos de los compuestos.', { slots: [{ x: 87, y: 44, w: 160, h: 56, n: 3, et: 'primos' }, { x: 253, y: 44, w: 160, h: 56, n: 3, et: 'compuestos' }], fichas: ['11', '15', '13', '21', '2', '27'], meta: [['11', '13', '2'], ['15', '21', '27']], alto: 100, pista: 'Si aparece en alguna tabla además de la del 1 y la suya, es compuesto.' },
        '2, 11 y 13 son primos; 15, 21 y 27 se parten.')],
    ['Lo que comparten dos números',
      xpMira('dibujo', 'Dos números pueden compartir múltiplos y divisores. Se buscan en sus **listas**.', { dib: comunes, v: { a: 0, b: 0, m: 0, d: 0, g: 0 }, alto: 196 }, [
        ['Escribo los múltiplos de 4: 4, 8, 12, 16, 20, 24.', { a: 1 }],
        ['Y los de 6: 6, 12, 18, 24, 30, 36.', { b: 1 }],
        ['El primero que comparten es 12: es el mínimo común múltiplo, mcm.', { m: 1 }, '$\\text{mcm}(4, 6) = 12$'],
        ['Ahora los divisores de 12 y los de 18.', { d: 1 }],
        ['El más grande que comparten es 6: máximo común divisor, mcd.', { g: 1 }, '$\\text{mcd}(12, 18) = 6$'],
      ], 'mcm: el primer múltiplo que comparten. mcd: el divisor más grande que comparten.'),
      xpHaz('casillas', 'Haz las dos listas en tu cabeza.', { filas: [{ tex: '$\\text{mcm}(3, 5)$', r: '15' }, { tex: '$\\text{mcd}(16, 24)$', r: '8' }], fichas: ['15', '8', '30', '4', '48'], pista: 'Para el mcm recorre múltiplos; para el mcd, divisores, empezando por el más grande.' },
        '$\\text{mcm}(3, 5) = 15$ y $\\text{mcd}(16, 24) = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Con 24 rosas y 40 claveles se arman los más ramos iguales posibles, sin que sobre. Completa.', { filas: [{ tex: '$\\text{ramos}$', r: '8' }, { tex: '$\\text{rosas en cada uno}$', r: '3' }, { tex: '$\\text{claveles en cada uno}$', r: '5' }], fichas: ['8', '3', '5', '4', '6', '10'], pista: 'La cantidad de ramos debe dividir a 24 y a 40: busca la mayor.' },
        'mcd(24, 40) = 8 ramos, con 3 rosas y 5 claveles.')],
  ], 'Los múltiplos salen de las tablas, los divisores parten exacto, los primos solo se parten en una fila.');

  xpAmplia('icf-ma-cuentas-3', {
    conecta: 'icf-ma-cuentas-2',
    desde: [
      ['Desde cero: exacta o con resto',
        xpMira('dibujo', 'En la lección anterior repartiste. A veces **no sobra nada** y a veces sí.', { dib: exacta, v: { n: 0, e: 0, r: 0 }, alto: 180 }, [
          ['Reparte 20 entre 5 grupos: a cada uno le tocan 4.', { n: 20 }, '$20 \\div 5 = 4$'],
          ['No sobra nada: la división es exacta.', { e: 1 }, '$20 = 5 \\cdot 4 + 0$'],
          ['Con 22 sobran 2: ahora la división no es exacta.', { n: 22, e: 0 }, '$22 = 5 \\cdot 4 + 2$'],
          ['Lo que sobra es el residuo. Si es 0, el reparto es justo.', { r: 1 }],
        ], 'Una división es exacta cuando el residuo es 0.'),
        xpHaz('casillas', '¿Cuánto sobra en cada reparto?', { filas: [{ tex: '$\\text{resto de } 31 \\div 4$', r: '3' }, { tex: '$\\text{resto de } 45 \\div 9$', r: '0' }], fichas: ['3', '0', '1', '7', '5'], pista: 'Busca el múltiplo más cercano sin pasarte y resta.' },
          '$31 = 4 \\cdot 7 + 3$ y $45 = 9 \\cdot 5 + 0$.')],
    ],
    despues: [
      ['Más difícil: ¿múltiplo o divisor?',
        xpMira('dibujo', '**Múltiplo** y **divisor** son las dos caras de la misma multiplicación.', { dib: relacion, v: { a: 0, m: 0, d: 0, i: 0, f: 0 }, alto: 196 }, [
          ['Mira la cuenta 28 = 4 · 7. De ahí salen dos frases.', { a: 1 }],
          ['28 es múltiplo de 4 y de 7: está en sus tablas.', { m: 1 }],
          ['4 y 7 son divisores de 28: lo parten exacto.', { d: 1 }],
          ['Los múltiplos de un número son iguales o mayores y nunca se acaban.', { i: 1 }],
          ['Los divisores son pocos y nunca pasan del número.', { f: 1 }],
        ], 'Si a = b · c, entonces a es múltiplo de b y de c, y b y c son divisores de a.'),
        xpHaz('fichas', 'Con $45 = 5 \\cdot 9$, completa las dos frases.', { slots: [{ x: 90, y: 40, w: 112, et: '45 es … de 5' }, { x: 250, y: 40, w: 112, et: '9 es … de 45' }], fichas: ['múltiplo', 'divisor', 'resto'], meta: ['múltiplo', 'divisor'], alto: 96, pista: 'El grande es el que está en la tabla; el pequeño es el que lo parte.' },
          '45 es múltiplo de 5 y 9 es divisor de 45.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un bus pasa cada 8 minutos y otro cada 12. Si pasan juntos a las 6:00, ¿cuándo coinciden de nuevo?', { letras: ABCD, paras: [['6:20'], ['6:24'], ['6:04'], ['7:36']], figura: { alto: 146, alt: 'Dos buses salen juntos a las 6:00; uno pasa cada 8 minutos y el otro cada 12', dib: figBuses812 } }, [
        ['Se busca el primer múltiplo que comparten 8 y 12.', { fig: 1 }, '$8, 16, 24$'],
        ['La A suma 8 y 12: sumar no encuentra coincidencias.', { luz: [0], nota: { 0: '8 + 12' } }],
        ['La C usa el divisor común, 4: ahí no pasa ningún bus.', { luz: [2], nota: { 2: 'es el mcd' } }],
        ['La D usa 8 · 12 = 96 minutos: coinciden, pero ya lo habían hecho.', { luz: [3], nota: { 3: 'no es la primera' } }],
        ['El primero común es 24: la B.', { luz: [1], nota: { 1: 'correcta' }, fig: 2 }, '$\\text{mcm}(8, 12) = 24$'],
      ], '«Cuándo vuelven a coincidir» pide un múltiplo común; «los grupos más grandes», un divisor común.'),
      xpHaz('hoja', 'Con 36 lápices y 54 borradores se arman estuches iguales sin que sobre. Toca el mayor número de estuches.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['6'], ['18'], ['108'], ['90']], figura: { alto: 132, alt: 'Treinta y seis lápices y cincuenta y cuatro borradores', dib: figEstuches }, pista: 'El número de estuches debe partir exacto a 36 y a 54. Busca el más grande.' }, 'mcd(36, 54) = 18 estuches.')],
    cierre: 'Múltiplos para coincidir, divisores para repartir sin sobras y primos como ladrillos de todos los números.',
  });
}
;
//#archivo js/explora-icf-ma-base.js
// Preicfes · Matemáticas · mundo base «Operar sin Miedo» (spec 2026-11-30-preicfes-ma-base): explicación de cada lección, desde
// cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la escena (recta, saltos, signos,
// barras, cuadrícula de 100, capas, fichas y dibujos con perilla); solo la práctica del examen es A–D. Ejemplos propios, que no
// salen en los ejercicios de la lección (js/courses/preicfes-ma-base.js).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const ABCD = ['A', 'B', 'C', 'D'];

  // El número n con el punto corrido k lugares (k > 0 a la derecha): las cifras quietas en sus casillas y el punto que se mueve.
  const corre = (n, k) => {
    const [e, d = ''] = String(n).split('.'), dig = e + d, pos = e.length + k;
    let s = pos <= 0 ? `0.${'0'.repeat(-pos)}${dig}` : pos >= dig.length ? dig + '0'.repeat(pos - dig.length) : `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace(/^0+(?=\d)/, '');
  };
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = Math.round(v.k);
    let h = K.t(170, 20, v.t || '', 'b ta');
    for (let i = -4; i <= 5; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA');   // el resultado lo dice la cuenta de abajo
  };
  // Antes y ahora, en porcentaje del precio de antes. v { b: porcentaje de ahora, t: rótulo }
  const factor = (v, K) => {
    const s = 1.4, b = Math.max(0, v.b);
    return K.r(70, 30, 100 * s, 30, 'fa', 4) + K.t(64, 50, 'antes', 's tm', 'end') + K.t(76 + 100 * s, 50, '100 %', 's', 'start') +
      K.r(70, 76, b * s, 30, b >= 100 ? 'fA' : 'fg', 4) + K.t(64, 96, 'ahora', 's tm', 'end') + K.t(76 + b * s, 96, `${Math.round(b)} %`, 's', 'start') +
      K.l(70 + 100 * s, 22, 70 + 100 * s, 114, 'lm d') + K.t(170, 132, v.t || '', 'ta');
  };
  // La máquina de un parqueadero: entran horas, sale 3 + 2 · horas (en miles). v { x, s: 0 oculta | 1 muestra la salida, t }
  const maquina = (v, K) => {
    const y = 64, x = Math.round(v.x), sale = 3 + 2 * x;
    return K.t(170, 18, v.t || '', 's ta') + K.c(34, y, 20, 'fc') + K.t(34, y + 6, `${x}`, 'b ta') + K.t(34, y + 38, 'horas', 's tm') +
      K.l(54, y, 84, y, 'lm') + K.r(84, y - 22, 66, 44, 'fa', 10) + K.t(117, y + 6, '× 2', 'b') +
      K.l(150, y, 180, y, 'lm') + K.r(180, y - 22, 66, 44, 'fg', 10) + K.t(213, y + 6, '+ 3', 'b') +
      K.l(246, y, 280, y, 'lm') + K.c(302, y, 22, 'fc') + K.t(302, y + 6, v.s >= 0.5 ? `${sale}` : '?', `b ${v.s >= 0.5 ? 'ta' : 'tm'}`) + K.t(302, y + 40, 'mil', 's tm');
  };
  // Balanza: lo de cada plato y, si se quita de un solo lado, se inclina. v { L, R, tilt: 0 derecha | 1 inclinada }
  const balanza = (v, K) => {
    const g = (v.tilt || 0) * 12, yl = 74 + g, yr = 74 - g;
    return K.p([[160, 128], [180, 128], [170, 84]], 'fa') + K.l(70, yl, 270, yr, 'la gr') +
      K.l(70, yl, 70, yl + 10, 'lm') + K.r(28, yl + 10, 84, 30, 'fc', 8) + K.t(70, yl + 30, v.L || '', 'b') +
      K.l(270, yr, 270, yr + 10, 'lm') + K.r(228, yr + 10, 84, 30, 'fc', 8) + K.t(270, yr + 30, v.R || '', 'b') +
      K.t(170, 24, (v.tilt || 0) > 0.5 ? 'se inclinó' : 'derecha', `s ${(v.tilt || 0) > 0.5 ? 'tg' : 'tm'}`);
  };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  const sg = x => String(Math.round(x) || 0).replace('-', '−');
  // La recta de los enteros a la altura y; X pasa un número a píxeles.
  const NX = t => 170 + t * 18.5;
  const regla = (K, y, lo = -8, hi = 8, X = NX) => {
    let h = K.l(X(lo) - 8, y, X(hi) + 8, y, 'lm');
    for (let t = lo; t <= hi; t++) h += K.l(X(t), y - (t ? 4 : 8), X(t), y + (t ? 4 : 8), t ? 'lm' : '') + K.t(X(t), y + 24, sg(t), t ? 's tm' : 's');
    return h;
  };
  // Saltos de uno en uno desde `de` hasta x (a medio camino, el último arco va a medias).
  const brincos = (K, de, x, y, cls, X = NX) => {
    const d = x >= de ? 1 : -1, n = Math.abs(x - de); let h = '';
    for (let i = 0; i < n - 0.02 && i < 18; i++) {
      const a = X(de + d * i), b = X(de + d * (i + 1)), f = clip(n - i), r = Math.abs(b - a) / 2;
      h += K.arc((a + b) / 2, y, r, d > 0 ? 180 : 0, d > 0 ? 180 - 180 * f : 180 * f, cls);
    }
    return h;
  };
  // A cada lado del cero: pilas de fichas de lo que se tiene o se debe.
  const lados = (v, K) => {
    const y = 140, x = v.x, n = Math.abs(x);
    const pila = (en, k, tono) => { let s = ''; for (let i = 0; i < 8; i++) s += K.f(clip(k - i), K.r(NX(en) - 8, 116 - i * 11, 16, 9, tono, 3)); return s; };
    const rot = (en, k) => K.f(clip(Math.abs(k)), VV.chip(NX(en), 116 - 11 * Math.max(0, Math.abs(k) - 1) - 17, `${k < 0 ? 'debe' : 'tiene'} ${Math.abs(Math.round(k))}`, k < 0 ? 'ff' : 'fa'));
    let h = K.f(v.e, K.l(NX(0), 34, NX(0), y - 10, 'lm d') + K.t(NX(0), 24, 'frontera', 's tm')) + regla(K, y);
    h += pila(x, n, x > 0 ? 'fa' : 'ff') + rot(x, x) + K.f(v.c, pila(-2, 2 * clip(v.c), 'ff') + rot(-2, -2));
    h += VV.punto(NX(x), y, x < -0.05 ? 'fF' : 'fA') + K.f(v.c, VV.punto(NX(-2), y, 'fF', 5));
    h += K.f(v.t, K.t(270, 184, 'tener', 'ta')) + K.f(v.d, K.t(70, 184, 'deber', 'tf'));
    return h + K.f(v.r, VV.flecha(292, 196, 48, 196, 'lg gr', { fluye: true }) + K.t(170, 216, 'más a la izquierda: menor', 's tg'));
  };
  // Un termómetro y la recta: sumar es caminar; al final, la misma cuenta con dinero.
  const camina = (v, K) => {
    const y = 176, x = v.x, ty = t => 106 - (t + 8) / 16 * 84, n = Math.abs(x - v.de);
    const nivel = ty(mez(-8, x, v.t));
    let s = K.r(36, 16, 14, 100, 'fc', 7) + K.r(39, nivel, 8, 114 - nivel, x < 0 ? 'fF' : 'fA', 4) + K.c(43, 118, 13, x < 0 ? 'fF' : 'fA') +
      K.l(52, ty(0), 60, ty(0), 'lm') + K.t(66, ty(0) + 4, '0', 's tm', 'start') + VV.num(190, 62, `${sg(x)} °C`) + K.t(190, 88, 'temperatura', 's tm');
    let h = K.f(1 - 2 * v.m, s);
    let d = K.t(66, 22, 'tienes 2', 's ta') + K.c(52, 46, 12, 'fa') + K.c(82, 46, 12, 'fa') + K.t(66, 80, 'gastas 7', 's tf');
    for (let i = 0; i < 7; i++) d += K.r(18 + (i % 4) * 25, 88 + Math.floor(i / 4) * 17, 20, 12, i < 2 ? 'fa' : 'ff', 3);
    h += K.f(2 * v.m - 1, d + VV.num(228, 62, `${sg(x)} mil`, '', 'tf') + K.t(228, 88, 'tu saldo: debes', 's tm'));
    h += regla(K, y) + brincos(K, v.de, x, y, x < v.de ? 'lf gr' : 'la gr') + K.c(NX(v.de), y, 5, 'fg');
    h += K.f(clip(n), K.t(NX((x + v.de) / 2), y - 22, `${x >= v.de ? '+' : ''}${sg(x - v.de)}`, x >= v.de ? 'ta' : 'tf'));
    return h + VV.punto(NX(x), y);
  };
  // Sumar s iría por la flecha punteada; restar s camina al revés. La recta va de −6 a 10.
  const reves = (v, K) => {
    const y = 140, X = t => 170 + (t - 2) * 18.5, x = v.x, s = Math.round(v.s), a = X(4);
    let h = regla(K, y, -6, 10, X) + K.l(a, 90, a, y - 9, 'lm d');
    h += K.f(v.g * clip(Math.abs(v.s)), VV.flecha(a, 96, X(4 + v.s), 96, 'lg d gr') + K.t(X(4 + v.s / 2), 86, `sumar ${sg(s)}`, 's tg'));
    h += VV.flecha(a, 120, X(x), 120, 'la gr', { fluye: true }) + K.f(clip((Math.abs(x - 4) - 1) / 2), K.t(X((4 + x) / 2), 188, `restar ${sg(s)}: al revés`, 's ta'));
    let p = '';
    for (let i = 0; i < 3; i++) p += K.r(112 + i * 42, 14, 32, 24, 'ff', 5) + K.t(128 + i * 42, 31, '−1', 's tf') + K.l(110 + i * 42, 40, 110 + i * 42 + 36 * clip(v.p * 3 - i), 40 - 28 * clip(v.p * 3 - i), 'lm');
    h += K.f(v.p, p + K.t(170, 60, 'deuda perdonada: +3', 's to'));
    return h + K.c(a, y, 5, 'fg') + VV.punto(X(x), y);
  };
  // La cadena de saltos de −2; con veces negativas (g) toda la cadena da la vuelta en el cero.
  const cadena = (v, K) => {
    const y = 142, s = 1 - 2 * clip(v.g), n = v.n, tot = -2 * n * s, veces = Math.round(n) * (v.g > 0.5 ? -1 : 1);
    let h = regla(K, y);
    for (let i = 0; i < 3; i++) h += K.f(clip(n - i), K.c(110 + i * 60, 24, 13, 'fc') + K.c(105 + i * 60, 21, 1.8, 'fk') + K.c(115 + i * 60, 21, 1.8, 'fk') + K.arc(110 + i * 60, 24, 6, 215, 325, '') +
      VV.chip(110 + i * 60, 56, '−2', v.g > 0.5 ? 'fc' : 'ff'));
    for (let i = 0; i < n - 0.02 && i < 4; i++) {
      const a = NX(-2 * i * s), b = NX(-2 * (i + clip(n - i)) * s);
      h += `<path class="xl ${s < 0 ? 'la' : 'lf'} gr" d="M${K.n(a)} ${y} Q${K.n((a + b) / 2)} ${K.n(y - 44 * Math.abs(s) - 4)} ${K.n(b)} ${y}"/>`;
    }
    h += K.c(NX(0), y, 5, 'fg') + VV.punto(NX(tot), y, tot > 0.05 ? 'fA' : 'fF') + K.t(170, 94, `veces: ${sg(veces)}`, v.g > 0.5 ? 'ta' : 'tm');
    h += K.f(v.d, VV.num(170, 202, sg(tot), 'mil', tot > 0 ? 'ta' : 'tf'));
    return h + K.f(v.w, VV.chip(276, 192, 'ganancia', 'fa'));
  };
  // Tres factores: cada signo menos le da una vuelta al producto.
  const vueltas = (v, K) => {
    const val = [1, 2, 5], en = [v.a, v.b, v.c], prod = en.reduce((p, a) => p * (1 - 2 * clip(a)), 1), menos = en.filter(a => a > 0.5).length;
    let h = '';
    val.forEach((n, i) => { const x = 80 + i * 90, neg = en[i] > 0.5; h += K.r(x - 30, 14, 60, 48, neg ? 'ff' : 'fa', 10) + K.t(x, 47, `${neg ? '−' : ''}${n}`, `B ${neg ? 'tf' : 'ta'}`) + (i < 2 ? K.t(x + 45, 45, '·', 'b') : ''); });
    h += VV.chip(170, 86, `signos menos: ${menos}`, menos % 2 ? 'ff' : 'fc');
    h += K.l(34, 134, 306, 134, 'lm') + [-10, 0, 10].map(t => K.l(170 + t * 12, 128, 170 + t * 12, 140, 'lm') + K.t(170 + t * 12, 158, sg(t), 's tm')).join('') +
      K.t(40, 118, 'negativo', 's tf', 'start') + K.t(300, 118, 'positivo', 's ta', 'end');
    h += K.f(v.m, VV.punto(170 + 120 * prod, 134, prod < 0 ? 'fF' : 'fA', 8));
    return h + K.f(v.r, K.t(170, 186, 'menos en número par: positivo', 's ta') + K.t(170, 206, 'menos en número impar: negativo', 's tf'));
  };
  // Cuánto separa −5 de 2: una cinta que se estira y se parte en el cero.
  const separa = (v, K) => {
    const y = 120, x = v.x, n = x + 5, fin = Math.min(0, x);
    let h = regla(K, y) + brincos(K, -5, x, y, 'la');
    for (let i = 0; i < 7; i++) h += K.f(clip((n - i - 0.5) * 2), K.t(NX(-4.5 + i), y - 16, `${i + 1}`, 's ta'));
    const bandera = (t, rot, tono) => K.l(NX(t), 60, NX(t), y - 9, 'lm') + VV.chip(NX(t), 50, rot, tono);
    h += K.f(v.p, bandera(-5, 'madrugada', 'fa') + bandera(2, 'mediodía', 'fg'));
    h += K.r(NX(-5), 152, NX(fin) - NX(-5), 11, v.t > 0.5 ? 'fg' : 'fa', 3) + (x > 0 ? K.r(NX(0), 152, NX(x) - NX(0), 11, 'fa', 3) : '');
    h += K.f(v.t, K.t(NX(-2.5), 180, '5', 'tg') + K.t(NX(1), 180, '2', 'ta'));
    h += K.f(v.u, K.cota(NX(-5), 190, NX(2), 190, '7 grados', 'ta'));
    h += K.f(v.w, `<rect class="xl lf d" x="${K.n(NX(-5) - 4)}" y="148" width="${K.n(NX(0) - NX(-5) + 4)}" height="19" rx="6"/>` + K.t(272, 207, 'no lo olvides', 's tf'));
    return h + K.c(NX(-5), y, 5, 'fg') + VV.punto(NX(x), y);
  };
  // Una barra que se parte en cinco partes iguales (o, con e, en partes desiguales).
  const tableta = (v, K) => {
    const raro = [0, 30, 128, 164, 242, 280], corte = i => 30 + mez(i * 56, raro[i], v.e), gap = 4 * clip(v.c), n = Math.round(v.n);
    let h = K.f(1 - v.c, K.r(30, 34, 280, 52, 'fa', 6)) + K.f(v.t, K.t(170, 22, 'un entero', 'tm'));
    for (let i = 0; i < 5; i++) { const x = corte(i) + gap / 2, w = corte(i + 1) - corte(i) - gap; h += K.f(v.c, K.r(x, 34, w, 52, 'fc', 5) + K.f(clip(v.n - i), K.r(x, 34, w, 52, 'fA', 5))); }
    h += K.f(v.b * (1 - 2 * v.e), K.l(146, 150, 194, 150, 'gr') + K.t(170, 180, '5', 'B') + K.t(136, 174, 'partes iguales', 's tm', 'end') + VV.flecha(140, 170, 156, 170, 'lm'));
    h += K.f(v.a * (1 - 2 * v.e), K.t(170, 139, `${n}`, 'B ta') + K.t(136, 132, 'las que tomas', 's ta', 'end') + VV.flecha(140, 128, 156, 128, 'la'));
    h += K.f(2 * v.q - 1, VV.chip(266, 150, 'tres quintos', 'fa'));
    return h + K.f(2 * v.e - 1, K.t(170, 110, 'las partes no son iguales', 'tf') + K.t(170, 150, '¿qué fracción es?', 'b tf'));
  };
  // Dos tercios arriba; abajo la misma barra cortada más fino. Las flechas multiplican o dividen.
  const equivale = (v, K) => {
    const x0 = 24, W = 240, k = v.k > 3 ? 4 : v.k > 1.5 ? 2 : 1, corta = (y, i, f) => K.f(f, K.l(x0 + W * i, y, x0 + W * i, y + 28, ''));
    let h = K.r(x0, 28, W, 28, 'fc', 3) + K.r(x0, 28, W * 2 / 3 * clip(v.a), 28, 'fa', 3) + corta(28, 1 / 3, 1) + corta(28, 2 / 3, 1) + K.t(300, 49, '2/3', 'b ta');
    let b = K.r(x0, 70, W, 28, 'fc', 3) + K.r(x0, 70, W * 2 / 3, 28, 'fg', 3);
    for (let i = 1; i < 12; i++) b += corta(70, i / 12, i % 4 === 0 ? 1 : i % 2 === 0 ? clip(v.k - 1) : clip((v.k - 2) / 2));
    h += K.f(v.b, b + K.t(300, 91, `${2 * k}/${3 * k}`, 'b tg') + K.l(x0 + W * 2 / 3, 18, x0 + W * 2 / 3, 110, 'la d'));
    const frac = (x, a, d, cls) => K.t(x, 145, a, `b ${cls}`) + K.l(x - 16, 154, x + 16, 154, '') + K.t(x, 178, d, `b ${cls}`);
    const paso = (izq, rot, cls) => [139, 172].map(y => VV.flecha(izq ? 210 : 130, y, izq ? 130 : 210, y, cls, { fluye: true })).join('') + K.t(170, 130, rot, 's') + K.t(170, 192, rot, 's');
    h += K.f(Math.max(v.m, v.s), frac(100, '2', '3', 'ta') + frac(240, '8', '12', 'tg'));
    return h + K.f(2 * v.m - 1, paso(false, '× 4', 'la')) + K.f(2 * v.s - 1, paso(true, '÷ 4', 'lg'));
  };
  // Dos barras que se cortan en doceavos; al sumar, los pedazos bajan a una sola.
  const doceavos = (v, K) => {
    const x0 = 22, u = 22, W = 264, suma = v.s > 0.5, A = mez(9, 2, v.s) * u * clip(v.e), B = mez(8, 3, v.s) * u * clip(v.e);
    const barra = (y, f, tono, n, rot, cuenta) => {
      let s = K.r(x0, y, W, 28, 'fc', 3) + K.r(x0, y, f, 28, tono, 3);
      for (let i = 1; i < n; i++) s += K.f((1 - v.d) * (1 - v.s), K.l(x0 + i * W / n, y, x0 + i * W / n, y + 28, ''));
      for (let i = 1; i < 12; i++) s += K.f(Math.max(v.d, v.s), K.l(x0 + i * u, y, x0 + i * u, y + 28, 'lm'));
      return s + K.t(x0, y - 7, rot, 's tm', 'start') + K.f(v.e, K.t(312, y + 20, cuenta, `b ${tono === 'fa' ? 'ta' : 'tg'}`));
    };
    let h = barra(26, A, 'fa', 4, suma ? 'un sexto' : 'tres cuartos', suma ? '2/12' : v.d > 0.5 ? '9/12' : '3/4') +
      barra(84, B, 'fg', 3, suma ? 'un cuarto' : 'dos tercios', suma ? '3/12' : v.d > 0.5 ? '8/12' : '2/3');
    h += K.f(v.c * (1 - v.s), `<rect class="xl lf gr" x="${x0 + 8 * u}" y="26" width="${u}" height="28" rx="3"/>` + K.t(x0 + 8.5 * u, 70, 'un pedazo más', 's tf'));
    let j = K.r(x0, 156, W, 28, 'fc', 3);
    for (let i = 1; i < 12; i++) j += K.l(x0 + i * u, 156, x0 + i * u, 184, 'lm');
    h += K.f(v.j, j + K.t(x0, 149, 'juntas', 's tm', 'start') + K.f(clip(v.j * 3 - 2), K.t(312, 176, '5/12', 'b to')));
    return h + K.f(clip(v.j * 4), K.r(x0, mez(26, 156, v.j), 2 * u, 28, 'fa', 3) + K.r(mez(x0, x0 + 2 * u, v.j), mez(84, 156, v.j), 3 * u, 28, 'fg', 3));
  };
  // Treinta láminas que se reparten en grupos; después, la mitad de dos tercios.
  const laminas = (v, K) => {
    const n = Math.round(v.n);
    let s = '';
    for (let k = 0; k < 5; k++) s += K.f(v.g, K.r(18 + k * 62, 24, 52, 88, k < v.n - 0.5 ? 'fg' : 'fc', 10));
    for (let i = 0; i < 30; i++) {
      const k = Math.floor(i / 6), c = Math.floor((i % 6) / 3), x = mez(62 + Math.floor(i / 3) * 24, 33 + k * 62 + c * 22, v.g), y = 44 + (i % 3) * 24;
      s += K.c(x, y, 8, k < v.n - 0.5 ? 'fG' : 'fA');
    }
    s += K.t(170, 136, n ? `${n} grupos: ${n * 6} láminas` : v.g > 0.5 ? '5 grupos de 6' : '30 láminas', n ? 'b tg' : 'b ta');
    s += K.f(v.r, VV.chip(92, 166, '30 ÷ 5 = 6', 'fa') + VV.chip(248, 166, `${n || 2} · 6 = ${(n || 2) * 6}`, 'fg'));
    let h = K.f(v.i * (1 - v.f), s);
    let b = K.r(30, 50, 280, 48, 'fc', 3) + K.r(30, 50, 280 * 2 / 3, 48, 'fa', 3) + K.l(30 + 280 / 3, 50, 30 + 280 / 3, 98, '') + K.l(30 + 560 / 3, 50, 30 + 560 / 3, 98, '');
    for (const i of [1, 3, 5]) b += K.f(v.h, K.l(30 + 280 * i / 6, 50, 30 + 280 * i / 6, 50 + 48 * clip(v.h), 'lm'));
    b += K.f(v.h, K.r(30, 50, 280 / 3, 48, 'fg', 3) + K.l(30 + 280 / 6, 50, 30 + 280 / 6, 98, 'lm'));
    b += K.t(30 + 280 / 3, 36, 'lo pintado: 2/3', 'ta') + K.f(v.h, K.t(30 + 280 / 6, 122, 'su mitad', 's tg') + K.t(170, 160, '2/6 = 1/3', 'B tg'));
    return h + K.f(v.f, b);
  };
  // 40 mil en una barra: lo gastado cae y la segunda fracción se saca de lo que quedó.
  const quedo = (v, K) => {
    const X = m => 30 + 7 * m, queda = v.b > 0.5 ? 20 : v.a > 0.5 ? 30 : 40;
    let h = K.t(mez(mez(170, 205, v.a), 240, v.b), 28, queda === 40 ? '40 mil' : `quedan ${queda} mil`, 'b ta');
    [[0, v.a, 'almuerzo'], [10, v.b, 'un tercio'], [20, 0, ''], [30, 0, '']].forEach(([m, cae, rot]) => {
      const y = mez(44, 126, cae);
      h += K.r(X(m) + 1.5 * clip(v.c), y, 70 - 3 * clip(v.c), 40, cae > 0.05 ? 'fg' : 'fa', 5) + K.f(v.c, K.t(X(m) + 35, y + 26, '10', 'b'));
      if (rot) h += K.f(clip(cae * 3 - 2), K.t(X(m) + 35, 186, rot, 's tg'));
    });
    h += [0, 1, 2].map(i => K.f(v.r * (i ? 1 : 1 - 2 * v.b), K.t(X(15 + i * 10), 104, '1/3', 's tm'))).join('');
    h += K.f(v.w, `<rect class="xl lf gr d" x="${X(10)}" y="40" width="93" height="48" rx="6"/>` + K.t(250, 146, '1/3 de 40: no', 'tf') + K.t(250, 168, 'ya cambió', 's tf'));
    return h + K.f(v.t * (1 - v.c), K.t(170, 70, 'el dinero', 's'));
  };
  // La cuadrícula de 100: filas, casillas y el círculo que muestra qué parte es.
  const grilla = (K, k) => { let h = ''; for (let i = 0; i < 100; i++) h += K.r(18 + (i % 10) * 15.5, 16 + Math.floor(i / 10) * 15.5, 13.5, 13.5, i < Math.round(k) ? 'fA' : 'fc', 2); return h; };
  const centesimas = (v, K) => {
    const k = Math.round(v.k), rot = { 1: 'una casilla', 10: 'una fila', 25: 'dos filas y cinco', 50: 'la mitad' }[k] || (k ? `${k} casillas` : '100 casillas');
    let h = grilla(K, v.k) + K.f(v.e, `<rect class="xl lg gr" x="13" y="11" width="163" height="163" rx="7"/>`) + K.t(95, 194, rot, 's tm');
    h += K.t(258, 50, k ? `${k / 100}` : '1 entero', k ? 'B ta' : 'b tg') + K.f(clip(v.k), K.t(258, 76, `${k} de 100`, 's tm'));
    h += K.f(v.q, K.c(258, 126, 34, 'fc') + K.sec(258, 126, 34, 90 - 3.6 * v.k, 90, 'fa') + K.t(258, 178, v.k > 37 ? 'medio' : 'un cuarto', 's ta'));
    return h + K.f(v.z, K.t(258, 196, '0.5 = 0.50', 's tg'));
  };
  const porciento = (v, K) => {
    const k = Math.round(v.k), val = Math.round(v.k * 1.5);
    let h = grilla(K, v.k) + K.f(v.e, `<rect class="xl lg gr" x="13" y="11" width="163" height="163" rx="7"/>`) + K.t(95, 194, k ? `${k} de cada 100` : 'las 100 casillas', 's tm');
    h += K.t(226, 52, k ? `${k} %` : '100 %', 'B ta');
    h += K.f(v.d, VV.flecha(226, 66, 226, 90, 'lg', { fluye: true }) + K.t(226, 116, (k / 100).toFixed(2), 'B tg') + K.t(226, 140, 'dos lugares', 's tm'));
    return h + K.f(v.t, K.t(298, 20, '150', 's') + K.r(284, 28, 28, 140, 'fc', 6) + K.r(284, 168 - 1.4 * v.k, 28, 1.4 * v.k, 'fg', 6) + K.t(298, 190, `${val}`, 'b tg'));
  };
  // Las capas de una cuenta: a la izquierda la capa que toca; a la derecha, cómo va quedando.
  const pastel = (v, K) => {
    const p = v.p, paso = Math.round(p);
    let h = '';
    ['paréntesis', 'potencias', '× y ÷', '+ y −'].forEach((c, i) => { h += VV.chip(56, 54 + i * 40, c, paso - 1 === i ? 'fg' : 'fc', paso - 1 === i ? '' : 'tm'); });
    const R = [[['4', 140], ['+', 166], ['2', 192], ['·', 215], ['(7 − 3)²', 266]], [['4', 140], ['+', 166], ['2', 192], ['·', 215], ['4²', 266]],
      [['4', 140], ['+', 166], ['2', 192], ['·', 215], ['16', 266]], [['4', 170], ['+', 208], ['32', 252]], [['36', 214]]];
    const MARCA = [[230, 74], [248, 36], [180, 108], [150, 128]];
    R.forEach((fila, k) => {
      const y = 36 + k * 40;
      if (k < 4) h += K.f(paso === k + 1 ? clip(1 - 2 * Math.abs(p - k - 1)) : 0, K.r(MARCA[k][0], y - 20, MARCA[k][1], 28, 'fa', 7));   // lo que se resuelve en este momento
      h += K.f(k ? clip(p - k + 1) : 1, fila.map(([t, x]) => K.t(x, y, t, k === 4 ? 'B to' : paso > k ? 'b tm' : 'b')).join(''));
    });
    return h;
  };
  // El número escondido como una caja: el doble, más 6, da 30; para hallarlo se quita y se reparte.
  const escondido = (v, K) => {
    const hallado = v.d > 0.5, rot = hallado ? '12' : 'x', W = mez(280, 224, v.d);
    let h = K.f(v.t, K.r(30, 18, W, 30, 'fa', 6) + K.t(30 + W / 2, 38, hallado ? '30 − 6 = 24' : 'en total: 30', 'b ta'));
    h += K.f(v.a, K.r(31, 64, 110, 36, 'fa', 6) + K.t(86, 88, rot, 'b ta')) + K.f(v.b, K.r(143, 64, 110, 36, 'fa', 6) + K.t(198, 88, rot, 'b ta'));
    h += K.f(v.c * (1 - 0.35 * clip(v.d)), K.r(255, mez(64, 108, v.d), 54, 36, 'fg', 6) + K.t(282, mez(88, 132, v.d), '+ 6', 'b tg'));
    h += K.f(v.d, K.t(142, 128, '24 ÷ 2 = 12', 'b ta'));
    let e = '';
    for (const x of [30, 176]) e += K.r(x, 156, 88, 30, 'fa', 6) + K.t(x + 44, 176, 'x', 'b ta') + K.r(x + 90, 156, 45, 30, 'fg', 6) + K.t(x + 112, 176, '6', 'b tg') + `<rect class="xl lf d" x="${x - 3}" y="152" width="141" height="38" rx="8"/>`;
    return h + K.f(v.e, e + K.t(170, 208, '2(x + 6): dos veces todo', 's tf'));
  };

  // ------------------------------------------------- la figura del problema en «Así lo pregunta el examen» (escena hoja)
  // Un pozo o el mar: la superficie es el 0. ver[n] = cuántos movimientos dibuja la figura n (con 0 solo se listan).
  const pozo = o => (K, n) => {
    const Y = q => 22 + (o.techo - q) * o.u, ver = (o.ver || [0])[n] || 0;
    let h = K.r(70, Y(0), 252, Y(o.lo) - Y(0) + 8, o.fondo || 'fz', 0) + K.l(62, Y(0), 322, Y(0), 'gr') + K.t(320, Y(0) - 6, o.arriba, 's tm', 'end');
    for (let q = 0; q >= o.lo; q -= o.cada) h += K.l(64, Y(q), 72, Y(q), 'lm') + K.t(58, Y(q) + 4, sg(q), `s ${q ? 'tm' : 'ta'}`, 'end');
    let en = o.desde, x = 130;
    h += K.c(x, Y(en), 7, 'fG') + K.t(x - 12, Y(en) + 4, o.quien, 's ta', 'end');
    if (!ver) return h + o.movs.map((m, i) => VV.chip(268, Y(o.desde) - 30 + i * 30 - (o.movs.length - 2) * 15, `${m > 0 ? 'sube' : 'baja'} ${Math.abs(m)} m`, 'fc')).join('');
    o.movs.slice(0, ver).forEach(m => {
      const x2 = x + 40;
      h += K.l(x, Y(en), x2, Y(en), 'lm d') + VV.flecha(x2, Y(en), x2, Y(en + m), m > 0 ? 'la gr' : 'lf gr') +
        K.t(x2 + 7, (Y(en) + Y(en + m)) / 2 + 4, `${m > 0 ? '+' : '−'}${Math.abs(m)}`, `s ${m > 0 ? 'ta' : 'tf'}`, 'start');
      en += m; x = x2;
    });
    return h + K.c(x, Y(en), 5, 'fA') + K.t(x + 30, Y(en) + 4, `${sg(en)} m`, 's', 'start');
  };
  // El dinero de Pedro en una barra (miles): 0 los datos, 1 el libro, 2 el tercio del total (trampa), 3 el tercio de lo que quedó.
  const pedro = (K, n) => {
    const X = m => 30 + m * 280 / 36, y = 40, H = 32;
    let h = K.t(170, 24, '36 000 pesos', 's ta') + K.r(X(0), y, X(36) - X(0), H, 'fc', 4);
    if (n === 2) {
      for (const m of [12, 24]) h += K.l(X(m), y - 4, X(m), y + H + 4, 'lf d');
      h += K.r(X(0), y, X(12) - X(0), H, 'ff', 4) + K.t(X(6), y + 21, '12 000', 's') + K.t(170, y + H + 24, 'un tercio de los 36 000: no', 's tf');
      return h;
    }
    for (const m of [9, 18, 27]) h += K.l(X(m), y, X(m), y + H, n === 3 && m > 9 ? 'ls' : 'lm');
    if (!n) return h + K.t(170, y + H + 24, 'libro: 1/4 · comida: 1/3 de lo que queda', 's tm');
    h += K.r(X(0), y, X(9) - X(0), H, 'fg', 4) + K.t(X(4.5), y + 21, 'libro', 's');
    if (n === 1) return h + K.cota(X(9), y + H + 14, X(36), y + H + 14, 'quedan 27 000', 'ta');
    for (const m of [18, 27]) h += K.l(X(m), y - 4, X(m), y + H + 4, 'la d');
    return h + K.r(X(9), y, X(18) - X(9), H, 'fa', 4) + K.t(X(13.5), y + 21, 'comida', 's') + K.cota(X(18), y + H + 14, X(36), y + H + 14, 'quedan 18 000', 'to');
  };
  // La huerta de 48 m² (una casilla es 1 m²): la mitad con maíz; lo que queda, sin marcar.
  const huerta = K => {
    let h = K.t(122, 20, 'maíz: la mitad', 's tg') + K.t(218, 20, 'lo que queda', 's tm');
    for (let i = 0; i < 48; i++) { const c = i % 8, f = Math.floor(i / 8); h += K.r(74 + c * 24 + 1, 28 + f * 16 + 1, 22, 14, c < 4 ? 'fg' : 'fc', 2); }
    return h + K.t(170, 146, '48 m² · fríjol: 1/3 de lo que queda', 's tm');
  };
  // El precio del televisor: 0 los datos; después, la barra de `factor` con lo que hace cada opción.
  const tele = (K, n) => {
    if (n) return factor([{}, { b: 75, t: 'se queda el 75 %' }, { b: 25, t: '× 0.25: solo el descuento' }, { b: 125, t: '× 1.25: así sube' }, { b: 75, t: '1 200 000 · 0.75 = 900 000' }][n], K);
    let h = K.r(70, 30, 140, 30, 'fa', 4) + K.t(64, 50, 'antes', 's tm', 'end') + K.t(216, 50, '1 200 000', 's', 'start');
    for (let k = 1; k < 4; k++) h += K.l(70 + 35 * k, 30, 70 + 35 * k, 60, 'lm');
    return h + K.t(170, 96, 'baja 25 %', 'b tg') + K.t(170, 122, 'cada rayita: 25 %', 's tm');
  };
  // El sueldo de antes y el de ahora, con el pedazo que se le suma (sin decir cuánto da).
  const sueldo = K => K.r(70, 30, 140, 30, 'fa', 4) + K.t(64, 50, 'antes', 's tm', 'end') + K.t(216, 50, '2 000 000', 's', 'start') +
    K.r(70, 80, 140, 30, 'fc', 4) + K.r(210, 80, 8.4, 30, 'fg', 2) + K.t(64, 100, 'ahora', 's tm', 'end') + K.t(226, 100, '¿?', 'b tg', 'start') +
    K.t(214, 130, '+6 % del de antes', 's tg');
  // Lo fijo y lo repetido hasta lo que se pagó. ver[n]: 0 los datos, 1 repartir sin quitar lo fijo, 2 la cuenta buena.
  const pedido = o => (K, n) => {
    const X = m => 24 + m * 290 / o.max, y = 40, H = 26, modo = (o.ver || [0])[n] || 0, bloque = (a, cls, et) => K.r(X(a) + 1, y, X(o.cada) - X(0) - 2, H, cls, 3) + (et ? K.t(X(a + o.cada / 2), y - 6, et, 's ta') : ''), corto = o.corto || o.rot;
    let h = K.l(X(o.total), y - 10, X(o.total), y + H + 6, 'lg d') + K.t(X(o.total) + 4, y - 16, `pagó ${o.rot(o.total)}`, 's tg', 'end');
    h += K.t(24, y + H + 24, `${o.etF}: ${o.rot(o.fijo)}, una vez`, 's tm', 'start') + K.t(24, y + H + 42, `${o.etC}: ${o.rot(o.cada)} cada uno`, 's tm', 'start');
    if (modo === 1) {
      const k = o.total / o.cada;
      for (let i = 0; i < Math.floor(k); i++) h += bloque(i * o.cada, 'ff');
      return h + K.r(X(Math.floor(k) * o.cada) + 1, y, X(o.total) - X(Math.floor(k) * o.cada) - 1, H, 'ff d', 3) + K.t(170, y + H + 64, `${o.rot(o.total)} ÷ ${o.rot(o.cada)} = ${String(Math.round(k * 100) / 100)}: sin quitar lo fijo`, 's tf');
    }
    h += K.r(X(0), y, X(o.fijo) - X(0), H, 'fz', 3) + K.t(X(o.fijo / 2), y + 17, corto(o.fijo), 's');
    if (!modo) return h + bloque(o.fijo, 'fa', corto(o.cada)) + K.t(X(o.fijo + o.cada) + 16, y + 18, '…', 'b tm');
    const k = (o.total - o.fijo) / o.cada;
    for (let i = 0; i < k; i++) h += bloque(o.fijo + i * o.cada, 'fa', i ? '' : corto(o.cada));
    return h + K.t(170, y + H + 64, `${o.rot(o.fijo)} + ${k} · ${o.rot(o.cada)} = ${o.rot(o.total)}`, 's to');
  };
  const pesos = m => String(Math.round(m * 1000)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  // ------------------------------------------------------------------------------------------- 1 · enteros: deber y tener
  xpLec('icf-ma-base-1', [
    ['Subir y bajar',
      xpMira('dibujo', 'Sumar es **moverse** por la recta: un positivo lleva a la derecha y un negativo, a la izquierda.', { dib: camina, v: { de: 2, x: 2, m: 0, t: 0 }, alto: 208 }, [
        ['Salimos de 2, como un termómetro que marca 2 grados.', { t: 1 }, '$2$'],
        ['Si la temperatura sube 4, damos 4 pasos a la derecha: llegamos a 6.', { x: 6 }, '$2 + 4 = 6$'],
        ['Volvamos al 2. Ahora la temperatura baja 7 grados.', { x: 2 }, '$2$'],
        ['Son 7 pasos a la izquierda: pasamos por el cero y quedamos en −5.', { x: -5 }, '$2 + (-7) = -5$'],
        ['Con dinero es igual: tener 2 mil y gastar 7 mil deja una deuda de 5 mil.', { m: 1 }, '$2 - 7 = -5$'],
      ], 'Sumar un positivo mueve a la derecha; sumar un negativo, a la izquierda. Al pasar el cero se sigue contando.'),
      xpHaz('recta', 'Sales de $-3$: arrastra la ficha para sumar $8$.', { modo: 'salto', min: -8, max: 8, desde: -3, suma: 8, meta: 5 }, 'Ocho pasos a la derecha: $-3 + 8 = 5$.'),
      xpHaz('recta', 'Ahora sales de $1$ y sumas $-6$.', { modo: 'salto', min: -8, max: 8, desde: 1, suma: -6, meta: -5 }, 'Seis pasos a la izquierda: $1 + (-6) = -5$.')],
    ['Restar es al revés',
      xpMira('dibujo', '**Restar** es caminar al revés de sumar. Por eso restar un negativo hace **subir**.', { dib: reves, v: { x: 4, s: 0, g: 0, p: 0 }, alto: 200 }, [
        ['Salimos de 4. Sumar 6 nos llevaría 6 pasos a la derecha.', { s: 6, g: 1 }, '$4$'],
        ['Restar 6 es ir al revés: 6 pasos a la izquierda. Llegamos a −2.', { x: -2 }, '$4 - 6 = -2$'],
        ['Volvamos al 4. ¿Qué será restar −3?', { x: 4, s: -3 }, '$4$'],
        ['Sumar −3 iría a la izquierda; restarlo va a la derecha. Llegamos a 7.', { x: 7 }, '$4 - (-3) = 7$'],
        ['Es como si te perdonaran una deuda de 3 mil: tu saldo sube 3.', { p: 1 }, '$4 - (-3) = 4 + 3$'],
      ], 'Restar es sumar el opuesto: restar un negativo sube. Quitar una deuda es ganar.'),
      xpHaz('recta', 'Haz $5 - 9$ con la ficha.', { modo: 'salto', min: -8, max: 8, desde: 5, resta: 9, meta: -4 }, 'Nueve pasos a la izquierda: $5 - 9 = -4$.'),
      xpHaz('recta', 'Y ahora $-6 - (-4)$: camina al revés de sumar $-4$.', { modo: 'salto', min: -8, max: 8, desde: -6, resta: -4, meta: -2 }, 'Quitar cuatro deudas sube cuatro: $-6 - (-4) = -6 + 4 = -2$.')],
    ['Repetir deudas',
      xpMira('dibujo', '**Multiplicar** es repetir el mismo salto. Una deuda repetida crece hacia los negativos.', { dib: cadena, v: { n: 0, g: 0, d: 0, w: 0 }, alto: 212 }, [
        ['Este salto mide −2: es deberle 2 mil a un amigo.', { n: 1 }, '$(-2) \\cdot 1 = -2$'],
        ['Si le debes 2 mil a cada uno de 3 amigos, el salto se repite 3 veces.', { n: 3 }, '$(-2) \\cdot 3 = -6$'],
        ['En total debes 6 mil: una deuda repetida sigue siendo deuda.', { d: 1 }, '$(-2) \\cdot 3 = -6$'],
        ['Si las veces son negativas, toda la cadena da la vuelta en el cero.', { g: 1 }, '$(-2) \\cdot (-3) = 6$'],
        ['Darle la vuelta a una deuda la vuelve ganancia: menos por menos da más.', { w: 1 }, '$(-2)(-3) = 6$'],
      ], 'Multiplicar es repetir saltos. Si las veces son negativas, la cadena da la vuelta: menos por menos da más.'),
      xpHaz('saltos', 'Cada salto mide $-3$. Lleva la punta hasta el aro.', { a: -3, min: -15, max: 15, meta: -9 }, 'Tres saltos de $-3$: $(-3) \\cdot 3 = -9$.'),
      xpMira('dibujo', 'Con varios factores no hay que pensar mucho: se **cuentan los signos menos**.', { dib: vueltas, v: { a: 0, b: 0, c: 0, m: 0, r: 0 }, alto: 214 }, [
        ['Multiplicamos 1 · 2 · 5. Sin signos menos, el producto es positivo: 10.', { m: 1 }],
        ['Con un signo menos, el producto da una vuelta y queda negativo.', { a: 1 }],
        ['Con dos, dos vueltas: una deshace la otra y vuelve a ser positivo.', { b: 1 }],
        ['Con tres, otra vuelta más: negativo otra vez.', { c: 1 }],
        ['No importa cuál es negativo, sino cuántos: par da más, impar da menos.', { r: 1 }],
      ], 'Número par de signos menos: el producto es positivo. Número impar: negativo.'),
      xpHaz('signos', 'Toca los factores para volverlos negativos y deja **dos** signos menos.', { factores: [3, 1, 2, 4], menos: 2 }, 'Dos signos menos, par: el producto es positivo.')],
    ['Ahora sí, un problema',
      xpHaz('recta', 'Un equipo empezó con $-4$ puntos de sanción y terminó con $3$ puntos. ¿Cuántos subió? Lleva la ficha de $-4$ a $3$ y cuenta.', { modo: 'distancia', min: -8, max: 8, ancla: -4, desde: -4, meta: 3 }, 'De $-4$ a $3$ hay $3 - (-4) = 7$: subió 7 puntos.')],
  ], 'Sumar mueve, restar va al revés, multiplicar repite y los signos menos se cuentan.');

  xpAmplia('icf-ma-base-1', {
    conecta: 'icf-ma-cuentas-2',
    desde: [
      ['Desde cero: deber y tener',
        xpMira('dibujo', 'Los números con signo dicen **de qué lado del cero** está algo: tener o deber, arriba o abajo.', { dib: lados, v: { e: 0, x: 0, t: 0, d: 0, c: 0, r: 0 }, alto: 224 }, [
          ['Ya sumas y restas. ¿Y si hay que quitar más de lo que se tiene?', {}],
          ['El cero es la frontera: ni tienes ni debes.', { e: 1 }],
          ['A la derecha están los positivos: tener 1, 2, 3 o 4 mil pesos.', { x: 4, t: 1 }, '$+4$'],
          ['A la izquierda, los negativos: −3 es deber 3 mil, o estar 3 grados bajo cero.', { x: -3, d: 1 }, '$-3$'],
          ['¿Qué es menos, −6 o −2? Deber 6 es peor que deber 2: −6 es menor.', { x: -6, c: 1 }, '$-6 < -2$'],
          ['La regla: en la recta es menor el que está más a la izquierda.', { r: 1 }, '$-6 < -2 < 0 < 4$'],
        ], 'El signo dice el lado: a la derecha del cero, tener; a la izquierda, deber. Es menor el que está más a la izquierda.'),
        xpHaz('recta', 'Arrastra la ficha hasta $-4$: deber 4 mil.', { modo: 'llegar', min: -8, max: 8, desde: 2, meta: -4 }, '$-4$ está cuatro pasos a la izquierda del cero.'),
        xpHaz('fichas', 'En tres pueblos hace $3$ °C, $-1$ °C y $-7$ °C. Ordénalos de la más fría a la más caliente.', { slots: fila('la más fría', 'la del medio', 'la más caliente'), fichas: ['3', '−1', '−7', '7'], meta: ['−7', '−1', '3'], alto: 96, pista: 'La más fría es la que está más a la izquierda del cero en la recta.' }, '$-7 < -1 < 3$: el más frío es el que está más lejos del cero hacia la izquierda.')],
    ],
    despues: [
      ['Más difícil: la distancia entre dos números',
        xpMira('dibujo', 'A veces no importa el lado sino **cuánto separa** dos números: cuánto subió una temperatura.', { dib: separa, v: { p: 0, x: -5, t: 0, u: 0, w: 0 }, alto: 216 }, [
          ['De madrugada hacía −5 grados y al mediodía, 2. ¿Cuánto subió?', { p: 1 }],
          ['Caminemos de −5 a 2 y contemos los pasos.', { x: 2 }, '$2 - (-5) = 7$'],
          ['Son 5 pasos hasta el cero y 2 más: 7 grados en total.', { t: 1 }, '$5 + 2 = 7$'],
          ['La cuenta es el mayor menos el menor: 2 − (−5) = 2 + 5 = 7.', { u: 1 }, '$2 - (-5) = 7$'],
          ['Quien hace 5 − 2 = 3 olvida el tramo que va bajo el cero.', { w: 1 }, '$5 - 2 = 3 \\text{ no}$'],
        ], 'La diferencia es el mayor menos el menor; si cruza el cero, se suman los dos tramos.'),
        xpHaz('recta', 'Una cava estaba a $-6$ °C y una ventana abierta la dejó en $3$ °C. Lleva la ficha y mide cuánto subió.', { modo: 'distancia', min: -8, max: 8, ancla: -6, desde: -6, meta: 3 }, 'De $-6$ a $3$ hay $3 - (-6) = 9$ grados.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un minero está a 50 m bajo tierra. Sube 20 m y luego baja dos veces 15 m cada vez. Con respecto a la superficie, queda en:', { letras: ABCD, paras: [['−80 m'], ['−45 m'], ['−60 m'], ['60 m']],
        figura: { alto: 170, alt: 'Un pozo de mina con la superficie en 0 y el minero a −50 m; sube 20 m y baja dos veces 15 m.', dib: pozo({ techo: 6, lo: -70, cada: 10, u: 1.8, arriba: 'superficie', desde: -50, quien: 'minero', movs: [20, -15, -15], ver: [0, 1, 2, 3] }) } }, [
        ['Escribe todo con signo: bajo tierra es −50; subir suma y bajar resta.', { fig: 1 }, '$-50 + 20 = -30$'],
        ['La A olvidó la subida: −50 − 30 = −80.', { luz: [0], nota: { 0: 'sin la subida' } }],
        ['Bajar dos veces 15 es bajar 30. La B baja una sola vez.', { luz: [1], nota: { 1: 'una sola bajada' }, fig: 2 }],
        ['La D olvidó el signo: 60 m sería por encima del suelo.', { luz: [3], nota: { 3: 'sin signo' } }],
        ['−30 − 30 = −60. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 3 }, '$-50 + 20 - 2 \\cdot 15 = -60$'],
      ], 'Escribe cada movimiento con su signo y haz uno a la vez; las bajadas repetidas se multiplican.'),
      xpHaz('hoja', 'Un pez está en $-12$ m. Sube 5 m y luego baja 9 m. Toca dónde queda.', { modo: 'toca', letras: ABCD, meta: [3], paras: [['−26 m'], ['2 m'], ['−8 m'], ['−16 m']], pista: 'Subir acerca al cero y bajar aleja. Haz un movimiento a la vez.',
        figura: { alto: 170, alt: 'El mar con la superficie en 0 y un pez a −12 m; sube 5 m y luego baja 9 m.', dib: pozo({ techo: 3, lo: -16, cada: 4, u: 7, arriba: 'superficie', desde: -12, quien: 'pez', movs: [5, -9] }) } }, '$-12 + 5 = -7$ y $-7 - 9 = -16$ m.')],
    cierre: 'El signo dice el lado; sumar mueve, restar va al revés, multiplicar repite y una diferencia cuenta los dos tramos.',
  });

  // ------------------------------------------------------------------------------------------- 2 · fracciones con barras
  xpLec('icf-ma-base-2', [
    ['La misma cantidad',
      xpMira('dibujo', 'Dos fracciones pueden verse distintas y valer **lo mismo**. Mira las barras.', { dib: equivale, v: { a: 0, b: 0, k: 1, m: 0, s: 0 }, alto: 200 }, [
        ['Una barra partida en 3, con 2 partes tomadas: dos tercios.', { a: 1 }, '$\\tfrac23$'],
        ['Partimos cada tercio en 2: ahora hay 6 partes y tomamos 4.', { b: 1, k: 2 }, '$\\tfrac23 = \\tfrac46$'],
        ['Partiendo cada tercio en 4 quedan 8 de 12. Lo pintado no cambió.', { k: 4 }, '$\\tfrac23 = \\tfrac{8}{12}$'],
        ['Multiplicar arriba y abajo por el mismo número no cambia la cantidad.', { m: 1 }, '$\\tfrac{2 \\cdot 4}{3 \\cdot 4} = \\tfrac{8}{12}$'],
        ['Al revés se simplifica: 8/12 dividido arriba y abajo entre 4 es 2/3.', { m: 0, s: 1 }, '$\\tfrac{8 \\div 4}{12 \\div 4} = \\tfrac23$'],
      ], 'Multiplicar o dividir arriba y abajo por el mismo número da una fracción equivalente.'),
      xpHaz('barras', 'Muestra $\\tfrac34$ en una barra de **8** pedazos: córtala con la regla de abajo y llénala.', { meta: [3, 4], d: 4, cortar: true, dpide: 8 }, 'Tres cuartos son seis octavos: $\\tfrac34 = \\tfrac68$.')],
    ['Pedazos del mismo tamaño',
      xpMira('dibujo', 'Para **comparar o sumar** fracciones hay que usar pedazos del mismo tamaño.', { dib: doceavos, v: { e: 0, d: 0, c: 0, s: 0, j: 0 }, alto: 196 }, [
        ['¿Qué es más, 3/4 o 2/3? Los pedazos no miden igual y cuesta decidir.', { e: 1 }],
        ['Las cortamos en doceavos: 3/4 son 9 pedazos y 2/3 son 8.', { d: 1 }, '$\\tfrac{9}{12} > \\tfrac{8}{12}$'],
        ['Con pedazos iguales se compara contando: 3/4 es mayor.', { c: 1 }, '$\\tfrac34 > \\tfrac23$'],
        ['Para sumar 1/6 y 1/4 también se pasan a doceavos: 2 y 3 pedazos.', { s: 1, c: 0 }, '$\\tfrac{2}{12} + \\tfrac{3}{12}$'],
        ['Se juntan los pedazos: 5 doceavos. El tamaño del pedazo no cambia.', { j: 1 }, '$\\tfrac16 + \\tfrac14 = \\tfrac{5}{12}$'],
      ], 'Con pedazos del mismo tamaño se compara contando y se suman los de arriba; el de abajo no cambia.'),
      xpHaz('barras', 'Suma $\\tfrac12$ y $\\tfrac13$: busca un corte donde quepan los dos y llena el resultado.', { meta: [5, 6], d: 2, cortar: true }, 'En sextos: $\\tfrac12 + \\tfrac13 = \\tfrac36 + \\tfrac26 = \\tfrac56$.')],
    ['La fracción de una cantidad',
      xpMira('dibujo', 'Una fracción también sirve para tomar **una parte de una cantidad**.', { dib: laminas, v: { i: 0, g: 0, n: 0, r: 0, f: 0, h: 0 }, alto: 196 }, [
        ['Hay 30 láminas y quieres dos quintos. ¿Cuántas son?', { i: 1 }],
        ['Se reparten en 5 grupos iguales: 6 en cada uno.', { g: 1 }, '$30 \\div 5 = 6$'],
        ['Dos quintos son dos de esos grupos: 12 láminas.', { n: 2 }, '$2 \\cdot 6 = 12$'],
        ['La regla: divide entre el de abajo y multiplica por el de arriba.', { r: 1 }, '$\\tfrac25 \\text{ de } 30 = 12$'],
        ['Si fueran tres quintos, serían tres grupos: 18 láminas.', { n: 3 }, '$\\tfrac35 \\text{ de } 30 = 18$'],
        ['También se saca una fracción de otra fracción: ¿cuánto es la mitad de dos tercios?', { f: 1 }, '$\\tfrac12 \\text{ de } \\tfrac23$'],
        ['Partimos cada tercio en 2: lo pintado son 4 sextos, y su mitad son 2 sextos, un tercio.', { h: 1 }, '$\\tfrac12 \\cdot \\tfrac23 = \\tfrac26 = \\tfrac13$'],
      ], 'Fracción de una cantidad: divide entre el de abajo y multiplica por el de arriba. De una fracción: se multiplica.'),
      xpHaz('barras', 'De un viaje de 28 km ya recorriste tres cuartos. Marca esa parte y descubre cuántos kilómetros llevas.', { meta: [3, 4], d: 4, total: 28 }, 'Cada cuarto son 7 km: $\\tfrac34 \\text{ de } 28 = 21$.')],
    ['Ahora sí, un problema',
      xpHaz('barras', 'Una cuerda de 36 m se reparte y Juan se lleva cinco sextos. Corta la cuerda y toma su parte.', { meta: [5, 6], d: 1, cortar: true, total: 36 }, 'Cada sexto son 6 m: $\\tfrac56 \\text{ de } 36 = 30$ m.')],
  ], 'Fracciones iguales, pedazos del mismo tamaño y la fracción de una cantidad.');

  xpAmplia('icf-ma-base-2', {
    conecta: 'icf-ma-base-1',
    desde: [
      ['Desde cero: qué es una fracción',
        xpMira('dibujo', 'Una **fracción** sale de partir algo en partes **iguales** y tomar algunas.', { dib: tableta, v: { t: 0, c: 0, b: 0, n: 0, a: 0, q: 0, e: 0 }, alto: 200 }, [
          ['Con los enteros contaste pasos completos. Ahora vamos a partir el entero.', { t: 1 }],
          ['Partimos la barra en 5 partes iguales. Ese 5 va abajo: es el denominador.', { c: 1, b: 1, t: 0 }, '$\\tfrac{\\ }{5}$'],
          ['Tomamos 3 de esas partes. Ese 3 va arriba: es el numerador.', { n: 3, a: 1 }, '$\\tfrac35$'],
          ['Se lee «tres quintos»: tres partes de cinco iguales.', { q: 1 }, '$\\tfrac35$'],
          ['Si las partes no fueran iguales, no sería una fracción: solo un pedazo.', { q: 0, e: 1 }],
        ], 'Abajo va en cuántas partes iguales se parte; arriba, cuántas se toman.'),
        xpHaz('barras', 'Esta barra viene cortada en novenos. Arrastra sobre ella hasta tomar **cuatro**.', { meta: [4, 9], d: 9 }, 'Cuatro de nueve partes iguales: $\\tfrac49$.')],
    ],
    despues: [
      ['Más difícil: la parte de lo que quedó',
        xpMira('dibujo', 'Cuidado con «**de lo que queda**»: la segunda fracción no se saca del total.', { dib: quedo, v: { t: 0, c: 0, a: 0, r: 0, b: 0, w: 0 }, alto: 196 }, [
          ['Hay 40 mil pesos y se gasta un cuarto en un almuerzo.', { t: 1, c: 1 }, '$40 \\div 4 = 10$'],
          ['Un cuarto son 10 mil: quedan 30 mil.', { a: 1 }, '$40 - 10 = 30$'],
          ['Ahora se gasta un tercio de lo que queda: de los 30 mil.', { r: 1 }, '$30 \\div 3 = 10$'],
          ['Un tercio de 30 son 10: quedan 20 mil.', { b: 1 }, '$30 - 10 = 20$'],
          ['Sacar el tercio de 40 sería un error: la barra ya había cambiado.', { w: 1 }],
        ], '«De lo que queda» se saca de lo que quedó, no del total del principio.'),
        xpHaz('barras', 'Quedaron 24 naranjas y se regalan dos tercios de ellas. Marca lo regalado.', { meta: [2, 3], d: 3, total: 24 }, 'Cada tercio son 8: se regalan $\\tfrac23 \\text{ de } 24 = 16$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pedro tiene 36 000 pesos. Gasta un cuarto en un libro y luego un tercio de lo que le queda en comida. ¿Cuánto le queda?', { letras: ABCD, paras: [['9 000'], ['15 000'], ['18 000'], ['27 000']],
        figura: { alto: 120, alt: 'Una barra de 36 000 pesos partida en cuartos: un cuarto para el libro y un tercio de lo que queda para la comida.', dib: pedro } }, [
        ['Un cuarto de 36 000 son 9 000: después del libro quedan 27 000.', { fig: 1 }, '$36\\,000 - 9\\,000 = 27\\,000$'],
        ['La D se queda ahí: olvidó la comida.', { luz: [3], nota: { 3: 'falta un gasto' } }],
        ['La B saca el tercio de los 36 000, no de lo que quedaba.', { luz: [1], nota: { 1: 'tercio del total' }, fig: 2 }],
        ['La A es lo que costó la comida, no lo que le queda.', { luz: [0], nota: { 0: 'lo gastado' }, fig: 3 }],
        ['Un tercio de 27 000 son 9 000: quedan 18 000. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' } }, '$27\\,000 - 9\\,000 = 18\\,000$'],
      ], 'Haz un gasto a la vez y fíjate de qué cantidad se saca cada fracción.'),
      xpHaz('hoja', 'Una huerta de 48 m² siembra la mitad con maíz y un tercio de lo que queda con fríjol. Toca cuántos m² tienen fríjol.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['16 m²'], ['8 m²'], ['24 m²'], ['4 m²']], pista: 'El tercio se saca de lo que quedó sin maíz, no de los 48.',
        figura: { alto: 156, alt: 'Una huerta de 48 casillas de 1 m²: la mitad sembrada con maíz y la otra mitad sin sembrar.', dib: huerta } }, 'Sin maíz quedan 24 m² y un tercio de 24 son 8 m².')],
    cierre: 'Una fracción parte en iguales; con pedazos del mismo tamaño se compara y se suma, y «de lo que queda» se saca de lo que quedó.',
  });

  // ------------------------------------------------------------------------------------------- 3 · decimales y el porcentaje como factor
  xpLec('icf-ma-base-3', [
    ['Correr el punto',
      xpMira('dibujo', 'Multiplicar por **10, 100 o 1 000** corre el punto a la derecha; por **0.1 o 0.01**, a la izquierda.', { dib: coma, v: { k: 0, n: '2.45', t: '2.45' }, alto: 130 }, [
        ['El número 2.45: dos enteros, cuatro décimas y cinco centésimas.', {}, '$2.45$'],
        ['Por 10, el punto corre un lugar a la derecha: 24.5.', { k: 1, t: '× 10' }, '$2.45 \\times 10 = 24.5$'],
        ['Por 100, dos lugares: 245. Corre tantos lugares como ceros hay.', { k: 2, t: '× 100' }, '$2.45 \\times 100 = 245$'],
        ['Por 0.1 el número se achica: el punto va un lugar a la izquierda.', { k: -1, t: '× 0.1' }, '$2.45 \\times 0.1 = 0.245$'],
        ['Dividir entre 10 es lo mismo que multiplicar por 0.1.', { k: -1, t: '÷ 10' }, '$2.45 \\div 10 = 0.245$'],
      ], 'Por 10, 100 o 1 000 el punto corre a la derecha tantos lugares como ceros; por 0.1 o 0.01, a la izquierda.'),
      xpHaz('dibujo', 'Un lápiz cuesta 1.8 mil. Corre el punto para hallar cuánto cuestan **100** lápices.', { dib: coma, v: { k: 0, n: '1.8', t: '1.8 × 100' }, metas: { k: 2 }, alto: 196,
        manijas: [{ k: 'k', min: -3, max: 3, paso: 1, et: '← corre el punto →' }], lee: v => `$${corre('1.8', v.k)}$`, dice: v => (v.k > 0 ? 'El número creció.' : v.k < 0 ? 'El número se achicó.' : 'El punto está donde empezó.') }, '$1.8 \\times 100 = 180$ mil: el punto corre dos lugares y se agrega un cero.')],
    ['De cada cien',
      xpMira('dibujo', 'Un **porcentaje** es una cantidad de cada 100, y también se escribe como decimal.', { dib: porciento, v: { k: 0, e: 0, d: 0, t: 0 }, alto: 204 }, [
        ['La cuadrícula entera es el 100 %: las 100 casillas.', { e: 1 }],
        ['Pintamos 40 casillas: es el 40 %, 40 de cada 100.', { k: 40, e: 0 }, '$40\\,\\% = \\tfrac{40}{100}$'],
        ['Como decimal son 40 centésimas, 0.40: el punto corre dos lugares a la izquierda.', { d: 1 }, '$40\\,\\% = 0.4$'],
        ['Para sacar el 40 % de 150 se multiplica por 0.4: da 60.', { t: 1 }, '$0.4 \\cdot 150 = 60$'],
        ['Ojo: el 8 % es 0.08, no 0.8. Con una sola cifra se pone un cero.', { k: 8, t: 0 }, '$8\\,\\% = 0.08$'],
      ], 'Un porcentaje es de cada 100: el 40 % es 0.4 y el 8 % es 0.08. Para sacarlo de algo, se multiplica.'),
      xpHaz('cien', 'Una caja trae 80 huevos y el 15 % salió roto. Pinta el 15 % y mira cuántos son.', { meta: 15, total: 80 }, '$0.15 \\cdot 80 = 12$ huevos rotos.')],
    ['El porcentaje como factor',
      xpMira('dibujo', 'Subir o bajar un porcentaje es **multiplicar por un factor**: el 100 % más o menos el cambio.', { dib: factor, v: { b: 100, t: '' }, alto: 150 }, [
        ['Un arriendo de 600 mil: es el 100 % del precio.', { t: '600 mil' }],
        ['Sube 15 %: ahora es el 115 % del precio de antes.', { b: 115, t: '100 % + 15 %' }, '$115\\,\\% = 1.15$'],
        ['El precio nuevo es 600 por 1.15: 690 mil, en un solo paso.', { b: 115, t: '690 mil' }, '$600 \\cdot 1.15 = 690$'],
        ['Si en cambio baja 30 %, queda el 70 %: se multiplica por 0.7.', { b: 70, t: '100 % − 30 %' }, '$600 \\cdot 0.7 = 420$'],
        ['El factor es 1 más el cambio si sube, y 1 menos el cambio si baja.', { b: 70, t: '420 mil' }],
      ], 'Subir un porcentaje es multiplicar por 1 más el cambio; bajarlo, por 1 menos el cambio.'),
      xpHaz('dibujo', 'Mueve la barra de ahora hasta el **factor** que baja un precio 25 %.', { dib: factor, v: { b: 100, t: 'baja 25 %' }, metas: { b: 75 }, alto: 190,
        manijas: [{ k: 'b', min: 50, max: 150, paso: 5, et: 'ahora, en % de antes' }], lee: v => `$\\times ${v.b / 100}$`, dice: v => (v.b > 100 ? 'Así el precio sube.' : v.b < 100 ? 'Así el precio baja.' : 'Así el precio no cambia.') }, 'Bajar 25 % deja el 75 %: el factor es 0.75.')],
    ['Ahora sí, un problema',
      xpHaz('cien', 'En un colegio de 300 estudiantes, el 12 % usa gafas. Pinta ese porcentaje y mira cuántos son.', { meta: 12, total: 300 }, '$0.12 \\cdot 300 = 36$ estudiantes.')],
  ], 'Correr el punto, el porcentaje como decimal y el porcentaje como factor.');

  xpAmplia('icf-ma-base-3', {
    conecta: 'icf-ma-base-2',
    desde: [
      ['Desde cero: décimas y centésimas',
        xpMira('dibujo', 'Un **decimal** cuenta partes de 10 y de 100. La cuadrícula de 100 lo muestra.', { dib: centesimas, v: { k: 0, e: 0, q: 0, z: 0 }, alto: 204 }, [
          ['En las fracciones partiste barras. Esta cuadrícula es un entero partido en 100.', { e: 1 }],
          ['Una fila es una décima: 10 de 100. Se escribe 0.1.', { k: 10, e: 0 }, '$\\tfrac{10}{100} = 0.1$'],
          ['Una casilla sola es una centésima: 0.01.', { k: 1 }, '$\\tfrac{1}{100} = 0.01$'],
          ['Dos filas y cinco casillas: 25 centésimas, 0.25. Es un cuarto del entero.', { k: 25, q: 1 }, '$0.25 = \\tfrac{25}{100} = \\tfrac14$'],
          ['0.5 y 0.50 son lo mismo: 50 casillas. Los ceros al final no cambian nada.', { k: 50, z: 1 }, '$0.5 = 0.50$'],
        ], 'Una décima es una fila de 10; una centésima, una casilla. 0.25 son 25 de 100.'),
        xpHaz('cien', 'Pinta **0.37** del entero.', { meta: 37 }, '$0.37$ son 37 centésimas: tres filas y siete casillas.')],
    ],
    despues: [
      ['Más difícil: volver al precio de antes',
        xpMira('dibujo', 'Si ya se aplicó un porcentaje, para **volver atrás** se **divide** entre el factor.', { dib: factor, v: { b: 80, t: '' }, alto: 150 }, [
          ['Con un descuento del 20 %, un abrigo quedó en 160 mil.', { t: 'ahora: 160 mil' }],
          ['160 no es el 100 %: es el 80 % del precio de antes.', { t: '160 = 80 % de antes' }, '$160 = 0.8 \\cdot \\text{antes}$'],
          ['Antes por 0.8 dio 160. Para deshacerlo se divide 160 entre 0.8.', { t: '160 ÷ 0.8' }, '$160 \\div 0.8 = 200$'],
          ['El precio de antes era 200 mil. Comprobación: 200 por 0.8 da 160.', { t: 'antes: 200 mil' }, '$200 \\cdot 0.8 = 160$'],
          ['Sumarle el 20 % a 160 da 192: no sirve, porque el 20 % era de 200.', { t: '192 no' }],
        ], 'Para volver al precio de antes se divide entre el factor; sumar el mismo porcentaje no sirve.'),
        xpHaz('fichas', 'Tras subir 25 %, un pasaje quedó en 5 000. Pon el factor y el precio de antes.', { slots: fila('factor', 'antes'), fichas: ['1.25', '4 000', '0.75', '3 750', '1.025'], meta: ['1.25', '4 000'], alto: 96, pista: 'Subir 25 % es multiplicar por 1.25. Para volver, divide entre ese factor.' }, '$5\\,000 \\div 1.25 = 4\\,000$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un televisor costaba 1 200 000 pesos y bajó 25 %. ¿Cuál cuenta da el precio nuevo?', { letras: ABCD, paras: [['1 200 000 · 0.25'], ['1 200 000 − 25'], ['1 200 000 · 0.75'], ['1 200 000 · 1.25']],
        figura: { alto: 140, alt: 'La barra del precio de antes, 1 200 000, partida en cuartos de 25 %; el precio baja 25 %.', dib: tele } }, [
        ['Bajar 25 % es quedarse con el 75 % del precio.', { fig: 1 }, '$100\\,\\% - 25\\,\\% = 75\\,\\%$'],
        ['La A calcula solo el descuento: 300 000.', { luz: [0], nota: { 0: 'solo el descuento' }, fig: 2 }],
        ['La B resta 25 pesos: un porcentaje no se resta como número suelto.', { luz: [1], nota: { 1: 'resta 25' } }],
        ['La D sube el precio en vez de bajarlo.', { luz: [3], nota: { 3: 'sube' }, fig: 3 }],
        ['La C multiplica por 0.75: 900 000. Es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 4 }, '$1\\,200\\,000 \\cdot 0.75 = 900\\,000$'],
      ], 'Bajar un porcentaje es multiplicar por lo que queda; subirlo, por 1 más el cambio.'),
      xpHaz('hoja', 'Un sueldo de 2 000 000 sube 6 %. Toca el sueldo nuevo.', { modo: 'toca', letras: ABCD, meta: [0], paras: [['2 120 000'], ['2 006 000'], ['120 000'], ['2 600 000']], pista: 'Subir 6 % es multiplicar por 1.06. Ojo: 6 % es 0.06, no 0.6.',
        figura: { alto: 140, alt: 'La barra del sueldo de antes, 2 000 000, y la de ahora, con un pedacito más del 6 % del de antes.', dib: sueldo } }, '$2\\,000\\,000 \\cdot 1.06 = 2\\,120\\,000$.')],
    cierre: 'Correr el punto multiplica o divide por 10; un porcentaje es un decimal y subir o bajar es multiplicar por un factor.',
  });

  // ------------------------------------------------------------------------------------------- 4 · orden de operaciones y despeje
  xpLec('icf-ma-base-4', [
    ['La cuenta por capas',
      xpMira('dibujo', 'En una cuenta larga **el orden importa**: se resuelve por capas.', { dib: pastel, v: { p: 0 }, alto: 210 }, [
        ['Primero lo que está entre paréntesis: 7 − 3 = 4.', { p: 1 }, '$7 - 3 = 4$'],
        ['Luego la potencia: 4 al cuadrado es 16.', { p: 2 }, '$4^2 = 16$'],
        ['Después multiplicaciones y divisiones: 2 por 16 es 32.', { p: 3 }, '$2 \\cdot 16 = 32$'],
        ['Al final sumas y restas: 4 + 32 = 36. Sumar 4 + 2 primero daría otra cosa.', { p: 4 }, '$4 + 32 = 36$'],
      ], 'Primero paréntesis, luego potencias, después × y ÷, y al final + y −.'),
      xpHaz('capas', 'Toca la operación que va primero; sigue hasta que quede un número.', { expr: '10 - 3 * ( 5 - 2 )' }, 'Capa por capa: $10 - 3 \\cdot 3 = 10 - 9 = 1$.'),
      xpHaz('capas', '× y ÷ van en la misma capa: entre ellas va primero la de la izquierda.', { expr: '24 / 4 * 2 + 1' }, '$24 \\div 4 = 6$, $6 \\cdot 2 = 12$ y $12 + 1 = 13$.')],
    ['La máquina al revés',
      xpMira('dibujo', 'Si se sabe lo que **salió**, se halla lo que **entró** deshaciendo los pasos **al revés**.', { dib: maquina, v: { x: 0, s: 0, t: 'salió 17 mil' }, alto: 130 }, [
        ['El parqueadero cobró 17 mil. ¿Cuántas horas fueron?', {}],
        ['La máquina primero multiplicó por 2 y después sumó 3.', { t: 'primero × 2, después + 3' }],
        ['Al revés, lo último se deshace primero: 17 − 3 = 14.', { t: '17 − 3 = 14' }, '$17 - 3 = 14$'],
        ['Después se deshace la multiplicación: 14 ÷ 2 = 7 horas.', { t: '14 ÷ 2 = 7' }, '$14 \\div 2 = 7$'],
        ['Comprobación: con 7 horas sale 3 + 2 · 7 = 17. Eran 7.', { x: 7, s: 1, t: 'comprobación' }, '$3 + 2 \\cdot 7 = 17$'],
      ], 'Para hallar lo que entró se deshacen los pasos en orden inverso: primero se quita lo sumado y luego se divide.'),
      xpHaz('dibujo', 'El parqueadero cobró **21** mil. Mueve las horas hasta que salga eso.', { dib: maquina, v: { x: 0, s: 1, t: 'debe salir 21' }, metas: { x: 9 }, alto: 170,
        manijas: [{ k: 'x', min: 0, max: 12, paso: 1, et: 'horas' }], lee: v => `$3 + 2 \\cdot ${v.x} = ${3 + 2 * v.x}$`, dice: v => (3 + 2 * v.x > 21 ? 'Sale más de 21.' : 3 + 2 * v.x < 21 ? 'Sale menos de 21.' : 'Sale justo 21.') }, 'Al revés: $21 - 3 = 18$ y $18 \\div 2 = 9$ horas.')],
    ['La balanza',
      xpMira('dibujo', 'Una **ecuación** es una balanza derecha: lo que se haga a un lado se hace al otro.', { dib: balanza, v: { L: '5x + 2', R: '2x + 17', tilt: 0 }, alto: 140 }, [
        ['La balanza está derecha: 5x + 2 pesa lo mismo que 2x + 17. Hay x en los dos platos.', {}, '$5x + 2 = 2x + 17$'],
        ['Se quitan 2x de cada plato: las x quedan de un solo lado y sigue derecha.', { L: '3x + 2', R: '17' }, '$3x + 2 = 17$'],
        ['Se quitan 2 de cada lado para dejar solas las x.', { L: '3x', R: '15' }, '$3x = 15$'],
        ['Se parte cada lado en 3: una x pesa 5.', { L: 'x', R: '5' }, '$x = 5$'],
        ['Si se quita de un solo lado, la balanza se inclina: ya no es una igualdad.', { L: '3x', R: '17', tilt: 1 }],
        ['La regla: lo mismo a los dos lados. Así se despeja.', { L: 'x', R: '5', tilt: 0 }],
      ], 'Lo que se haga a un lado de la ecuación se hace al otro: así sigue siendo cierta.'),
      xpHaz('fichas', 'Resuelve $4x + 3 = x + 18$ con la balanza: pon cada renglón.', { slots: fila('sin la x', 'sin el 3', 'repartir'), fichas: ['3x + 3 = 18', '3x = 15', 'x = 5', '5x + 3 = 18', '3x = 21', 'x = 15'], meta: ['3x + 3 = 18', '3x = 15', 'x = 5'], alto: 96, pista: 'Primero quita una x de cada lado; después el 3 y al final reparte entre 3.' }, '$3x + 3 = 18$, $3x = 15$ y $x = 5$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un gimnasio cobra 20 mil de matrícula y 30 mil por mes. Alguien pagó 170 mil. Pon la ecuación y los meses.', { slots: fila('ecuación', 'meses'), fichas: ['20 + 30m = 170', '30 + 20m = 170', '50m = 170', '5', '6'], meta: ['20 + 30m = 170', '5'], alto: 96, pista: 'La matrícula se paga una vez; lo del mes se multiplica.' }, '$170 - 20 = 150$ y $150 \\div 30 = 5$ meses.')],
  ], 'Capas en orden, la máquina al revés y la balanza: lo mismo a los dos lados.');

  xpAmplia('icf-ma-base-4', {
    conecta: 'icf-ma-base-3',
    desde: [
      ['Desde cero: una letra es un número',
        xpMira('dibujo', 'Una **letra** en una fórmula es un número que todavía no se conoce. **Reemplazar** es ponerle un valor.', { dib: maquina, v: { x: 0, s: 0, t: 'C = 3 + 2h' }, alto: 130 }, [
          ['Con los porcentajes multiplicaste por un factor. Una fórmula también es una cuenta: C = 3 + 2h.', {}],
          ['Un parqueadero cobra 3 mil por entrar y 2 mil por hora. La h son las horas.', { t: 'h = horas' }],
          ['Si son 4 horas, se reemplaza la h por 4.', { x: 4, t: 'C = 3 + 2 · 4' }, '$C = 3 + 2 \\cdot 4$'],
          ['Primero la multiplicación, 2 por 4 son 8; después la suma: 11 mil.', { x: 4, s: 1, t: '3 + 8 = 11' }, '$3 + 8 = 11$'],
          ['La fórmula es como una máquina: entra un número y sale otro.', { x: 6, s: 1, t: 'con 6 horas: 15' }, '$3 + 2 \\cdot 6 = 15$'],
        ], 'Reemplazar es poner el número en lugar de la letra y hacer la cuenta en orden.'),
        xpHaz('fichas', 'Reemplaza en $C = 3 + 2h$: pon lo que se paga con 2 y con 10 horas.', { slots: fila('2 horas', '10 horas'), fichas: ['7', '23', '10', '25', '13'], meta: ['7', '23'], alto: 96, pista: 'Multiplica las horas por 2 y después suma 3.' }, '$3 + 2 \\cdot 2 = 7$ y $3 + 2 \\cdot 10 = 23$ mil.')],
    ],
    despues: [
      ['Más difícil: del español a la ecuación',
        xpMira('dibujo', 'Muchos problemas vienen **en palabras**: se traducen a una ecuación antes de deshacer.', { dib: escondido, v: { a: 0, b: 0, c: 0, t: 0, d: 0, e: 0 }, alto: 214 }, [
          ['«El doble de un número, más 6, da 30». El número que falta es x.', { a: 1 }],
          ['«El doble de un número» se escribe 2x.', { b: 1 }],
          ['«Más 6» va después: 2x + 6. Y eso da 30.', { c: 1, t: 1 }, '$2x + 6 = 30$'],
          ['Ahora se deshace al revés: 30 − 6 = 24 y 24 ÷ 2 = 12.', { d: 1 }, '$x = 12$'],
          ['«El doble de la suma de un número y 6» sería distinto: 2(x + 6).', { e: 1 }, '$2(x + 6) \\ne 2x + 6$'],
        ], 'Primero se traduce la frase a una ecuación; después se deshace en orden inverso.'),
        xpHaz('fichas', '«El triple de un número, menos 4, da 26.» Pon la ecuación y el número.', { slots: fila('ecuación', 'número'), fichas: ['3x − 4 = 26', '3(x − 4) = 26', '10', '12', '22'], meta: ['3x − 4 = 26', '10'], alto: 96, pista: 'Primero el triple y después se quitan 4. Para deshacer: suma 4 y reparte entre 3.' }, '$3x - 4 = 26$, $3x = 30$ y $x = 10$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tienda cobra 4 000 pesos de domicilio y 2 500 por cada libra de arroz. Un pedido costó 19 000. ¿Cuántas libras se pidieron?', { letras: ABCD, paras: [['7.6'], ['6'], ['9.2'], ['15 000']],
        figura: { alto: 140, alt: 'Una barra hasta los 19 000 pagados: el domicilio de 4 000 y libras de 2 500 una tras otra.', dib: pedido({ fijo: 4, cada: 2.5, total: 19, max: 20, rot: pesos, etF: 'domicilio', etC: 'libras', ver: [0, 1, 2] }) } }, [
        ['La cuenta es 4 000 + 2 500 L = 19 000: el domicilio se paga una sola vez.', {}, '$4\\,000 + 2\\,500L = 19\\,000$'],
        ['La A divide 19 000 entre 2 500 sin quitar el domicilio.', { luz: [0], nota: { 0: 'sin quitar' }, fig: 1 }],
        ['La C suma el domicilio en vez de quitarlo.', { luz: [2], nota: { 2: 'suma' }, fig: 0 }],
        ['La D quitó el domicilio, pero olvidó repartir entre 2 500.', { luz: [3], nota: { 3: 'sin dividir' } }],
        ['19 000 − 4 000 = 15 000 y 15 000 ÷ 2 500 = 6. La B es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 2 }, '$L = 6$'],
      ], 'Escribe la ecuación con lo fijo y lo que se repite; después quita lo fijo y reparte.'),
      xpHaz('hoja', 'Una academia cobra 50 mil de inscripción y 80 mil por mes. Alguien pagó 370 mil. Toca cuántos meses.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['5'], ['4.6'], ['4'], ['320']], pista: 'Quita primero la inscripción, que se paga una vez; después reparte entre lo de cada mes.',
        figura: { alto: 140, alt: 'Una barra hasta los 370 mil pagados: la inscripción de 50 mil y un primer mes de 80 mil; los demás meses no se ven.', dib: pedido({ fijo: 50, cada: 80, total: 370, max: 400, rot: m => `${m} mil`, corto: m => `${m}`, etF: 'inscripción', etC: 'meses' }) } }, '$370 - 50 = 320$ y $320 \\div 80 = 4$ meses.')],
    cierre: 'Una letra es un número que falta; la cuenta va por capas y para despejar se deshace al revés, igual a los dos lados.',
  });
}
;
//#archivo js/explora-icf-ma-potencias.js
// Preicfes · Matemáticas · mundo base «Potencias, Raíces y Plano» (spec 2026-11-30-preicfes-ma-potencias): explicación de cada
// lección, desde cero y paso a paso (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la escena (cuadrados
// que crecen, exponentes, el punto que se corre, la escalera de × 10, el plano con su punto); solo la práctica del examen es A–D.
// Ejemplos propios, que no salen en los ejercicios de la lección (js/courses/preicfes-ma-potencias.js).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const ABCD = ['A', 'B', 'C', 'D'];
  const M = n => String(Math.round(n)).replace('-', '−');
  const SUP = n => [...String(n)].map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
  const mil = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

  // El número n con el punto corrido k lugares (k > 0 a la derecha).
  const corre = (n, k) => {
    const [e, d = ''] = String(n).split('.'), dig = e + d, pos = e.length + k;
    let s = pos <= 0 ? `0.${'0'.repeat(-pos)}${dig}` : pos >= dig.length ? dig + '0'.repeat(pos - dig.length) : `${dig.slice(0, pos)}.${dig.slice(pos)}`;
    if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace(/^0+(?=\d)/, '');
  };
  const conEsp = s => { const [e, d] = s.split('.'); return mil(e) + (d ? `.${d}` : ''); };
  // Cifras quietas en sus casillas y el punto que se mueve. v { n, k, t }
  const coma = (v, K) => {
    const [e, d = ''] = String(v.n).split('.'), W = 26, x0 = 170, y = 66, k = Math.round(v.k);
    let h = K.t(170, 20, v.t || '', 'b ta');
    for (let i = -6; i <= 4; i++) {
      const c = i <= 0 ? e[e.length - 1 + i] : d[i - 1], x = x0 + (i - 0.5) * W;
      const cero = c == null && ((i > d.length && i <= k) || (i <= -e.length && i >= k));
      if (x < 6 || x > 334) continue;
      h += K.r(x - 11, y - 18, 22, 30, c != null ? 'fa' : 'fc d', 5);
      if (c != null) h += K.t(x, y + 4, c, 'b'); else if (cero) h += K.t(x, y + 4, '0', 'b tm');
    }
    return h + K.c(x0 + v.k * W, y + 10, 4.6, 'fA');
  };
  // (−4)² frente a −4²: dos tarjetas; a y b revelan cada resultado. v { a, b }
  const signo = (v, K) => {
    const card = (x, tit, paso, res, on, cls) => K.r(x, 14, 150, 106, 'fc', 10) + K.t(x + 75, 44, tit, 'b ta') + K.t(x + 75, 74, paso, 's') + (on ? K.t(x + 75, 104, res, `b ${cls}`) : '');
    return card(10, '(−4)²', '(−4) · (−4)', '= 16', v.a >= 0.5, 'ta') + card(180, '−4²', '−(4 · 4)', '= −16', v.b >= 0.5, 'tg');
  };
  // Una recta de números con el cuadrado de cada entero encima; la bandera en x. v { x, lo, hi }
  const encierra = (v, K) => {
    const lo = v.lo ?? 2, hi = v.hi ?? 7, X = t => 34 + (t - lo) / (hi - lo) * 272, y = 84;
    let h = K.l(X(lo), y, X(hi), y, 'lm');
    for (let t = lo; t <= hi; t++) h += K.l(X(t), y - 6, X(t), y + 6, 'lm') + K.t(X(t), y + 24, t, 's') + K.t(X(t), y - 20, `${t * t}`, 's tm');
    h += K.t(34, 40, 'cuadrados:', 's tm', 'start');
    if (v.x != null) h += K.l(X(v.x), y - 52, X(v.x), y, 'la') + K.p([[X(v.x), y - 52], [X(v.x) + 20, y - 45], [X(v.x), y - 38]], 'fA');
    return h + K.t(170, 136, v.t || '', 'ta');
  };
  // La escalera de potencias de diez: b marcado y la ficha k saltos más arriba. v { k, b, tb, lo, hi, t }
  const escalera = (v, K) => {
    const lo = v.lo, hi = v.hi, X = e => 30 + (e - lo) / (hi - lo) * 280, y = 84, k = Math.round(v.k);
    let h = K.l(X(lo), y, X(hi), y, 'lm') + K.t(170, 22, v.t || '', 'ta');
    for (let e = lo; e <= hi; e++) h += K.l(X(e), y - 6, X(e), y + 6, 'lm') + K.t(X(e), y + 24, `10${SUP(e)}`, 's tm');
    for (let i = 0; i < k; i++) { const a = X(v.b + i), b = X(v.b + i + 1); h += K.arc((a + b) / 2, y, (b - a) / 2, 0, 180, 'la gr') + K.t((a + b) / 2, y - (b - a) / 2 - 6, '×10', 's ta'); }
    return h + K.c(X(v.b), y, 6, 'fg') + K.t(X(v.b), y + 44, v.tb || '', 's tg') + K.c(X(v.b + v.k), y, 7, 'fA');
  };
  // Un número grande y su forma m · 10^k. v { n, m, k }
  const cient = (v, K) => {
    const k = Math.round(v.k);
    return K.t(170, 34, conEsp(v.n), 'B') + K.t(170, 80, `${v.m} · 10${SUP(k)}`, 'B ta') + K.t(170, 110, `= ${conEsp(corre(v.m, k))}`, 's tm');
  };
  // Renglones que aparecen uno a uno. v { n, l: [...] }
  const pasos = (v, K) => v.l.slice(0, Math.round(v.n)).map((s, i) => K.t(170, 30 + i * 32, s, i === v.l.length - 1 ? 'b ta' : 's')).join('');

  // El plano de −5 a 5. v { x, y, pts: [[x, y, rótulo]], cam: [x0, y0] desde donde se camina, ref: 'x' | 'y', oculto, et }
  const PU = 16, PX = x => 170 + x * PU, PY = y => 96 - y * PU;
  const plano = (v, K) => {
    let h = '';
    for (let i = -5; i <= 5; i++) h += K.l(PX(i), PY(-5), PX(i), PY(5), i ? 'lr' : 'lm') + K.l(PX(-5), PY(i), PX(5), PY(i), i ? 'lr' : 'lm');
    for (const i of [-4, -2, 2, 4]) h += K.t(PX(i), PY(0) + 13, M(i), 's tm') + K.t(PX(0) - 5, PY(i) + 4, M(i), 's tm', 'end');
    h += K.t(PX(5) + 4, PY(0) + 4, 'x', 's tm', 'start') + K.t(PX(0) + 9, PY(5) + 9, 'y', 's tm', 'start');
    if (v.ref) h += v.ref === 'x' ? K.l(PX(-5), PY(0), PX(5), PY(0), 'lg gr') : K.l(PX(0), PY(-5), PX(0), PY(5), 'lg gr');
    for (const [x, y, t] of v.pts || []) h += K.c(PX(x), PY(y), 4.5, 'fa') + (t ? K.t(PX(x) + (izq(x) ? -8 : 8), PY(y) + (bajo(y) ? 18 : -7), t, 's ta', izq(x) ? 'end' : 'start') : '');
    if (v.cam) { const [a, b] = v.cam; h += K.l(PX(a), PY(b), PX(v.x), PY(b), 'la gr') + K.l(PX(v.x), PY(b), PX(v.x), PY(v.y), 'la gr'); }
    if (v.cinta) { const [a, b] = v.cinta; h += K.l(PX(a), PY(b), PX(a + (v.d || 0)), PY(b), 'la gr'); }
    // El rótulo va debajo del punto, salvo cuando caería sobre los números del eje x.
    if (!v.oculto && v.x != null) h += K.c(PX(v.x), PY(v.y), 6, 'fA') + (v.et ? K.t(PX(v.x) + (v.x < 0 ? -9 : 9), PY(v.y) + (v.y > -0.5 && v.y < 1.6 ? -10 : 16), v.et, 's ta', v.x < 0 ? 'end' : 'start') : '');
    return h;
  };
  // Un punto pegado por debajo al eje x lleva su rótulo abajo (y a la izquierda si x es negativa), lejos de los números.
  const bajo = y => y < 0 && y >= -2.5, izq = x => x > 2 || x < 0;
  const pv = o => ({ x: 0, y: 0, cam: null, ref: null, et: '', oculto: 0, d: 0, ...o });
  const libre = (x, y) => [{ k: ['x', 'y'], min: [-5, -5], max: [5, 5], paso: 1, r: 10, en: v => [PX(v.x), PY(v.y)], de: (a, b) => [(a - 170) / PU, (96 - b) / PU] }];

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Un cuadrado de cuadritos que crece fila a fila: lado por lado.
  const cuadritos = (v, K) => {
    const u = 28, s = v.s, n = Math.round(s);
    let h = '';
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) h += K.f(clip(s - i) * clip(s - j), K.r(26 + i * u, 176 - (j + 1) * u, u - 3, u - 3, 'fa', 4));
    h += K.f(clip(s), K.t(n === 1 ? 22 : 26 + n * u / 2, 195, n === 1 ? 'una fila de 1' : `${n} filas de ${n}`, 's tm', n === 1 ? 'start' : 'middle'));
    h += K.f(clip(s), VV.num(258, 66, `${n} · ${n} = ${n * n}`)) + K.f(v.e, K.t(258, 108, `${n}² = ${n * n}`, 'B tg'));
    return h + K.f(v.no, `<rect class="xl lf gr" x="22" y="${176 - 2 * u - 2}" width="${5 * u + 5}" height="${2 * u + 3}" rx="7"/>` + K.t(258, 148, '5 · 2 = 10', 'b tf') + K.t(258, 170, 'son solo dos filas', 's tf'));
  };
  // 49 cuadritos sueltos que se acomodan en un cuadrado: la raíz es el lado cuando no sobra ninguno.
  const tapete = (v, K) => {
    const u = 20, s = v.s, n = Math.round(s), sueltos = Math.max(0, 49 - n * n);
    let h = K.f(clip(s), `<rect class="xl lm d" x="14" y="${K.n(176 - s * u - 2)}" width="${K.n(s * u + 2)}" height="${K.n(s * u + 2)}" rx="4"/>`), t = '';
    for (let i = 0; i < 49; i++) {
      const a = Math.floor(Math.sqrt(i)), k = i - a * a, col = k <= a ? a : k - a - 1, fil = k <= a ? k : a, f = clip(s - a), lado = mez(9, 17, f);
      t += K.r(mez(188 + 12 * (i % 5), 16 + col * u, f), mez(150 - 12 * Math.floor(i / 5), 176 - (fil + 1) * u, f), lado, lado, f > 0.99 ? 'fa' : 'fg', 3);
    }
    h += K.f(v.q, t + K.t(86, 196, n ? `lado: ${n}` : 'lado: ?', 'b ta') + K.f(clip(sueltos), K.t(217, 22, `sueltos: ${sueltos}`, 's tg')));
    h += K.f(v.r, VV.num(284, 66, '√49') + K.t(284, 102, '= 7', 'B ta') + K.t(284, 123, 'el lado', 's tm'));
    return h + K.f(v.d, K.t(284, 150, '7² = 49', 'b tg') + VV.flecha(250, 160, 318, 160, 'lg', { fluye: true }) + VV.flecha(318, 172, 250, 172, 'la', { fluye: true }) + K.t(284, 192, '√49 = 7', 'b ta'));
  };
  // El cuadrado de lado 3 repetido: al doble caben 4 y al triple, 9.
  const crece = (v, K) => {
    const u = 17, s = v.s, n = Math.round(s), m = Math.round(s / 3);
    let h = '';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const ver = i + j ? clip((s - 3 * Math.max(i, j)) / 3) : 1, x = 24 + i * 3 * u, y = 176 - (j + 1) * 3 * u;
      let b = '';
      for (let p = 0; p < 3; p++) for (let q = 0; q < 3; q++) b += K.r(x + p * u, y + q * u, u - 2, u - 2, (i + j) % 2 ? 'fg' : 'fa', 3);
      h += K.f(ver, b + K.f(v.c, `<rect class="xl gr" x="${x - 1}" y="${y - 1}" width="${3 * u}" height="${3 * u}" rx="5"/>`));
    }
    h += K.f(v.c, Array.from({ length: m >= 2 ? m * m : 0 }, (_, k) => K.t(24 + (k % m) * 3 * u + 1.5 * u - 1, 176 - (Math.floor(k / m) * 3 + 1.5) * u + 6, k + 1, 'B')).join(''));
    h += K.f(clip(s - 2), VV.num(262, 52, `lado ${n}`) + K.t(262, 82, `área ${n * n}`, 'b'));
    return h + K.f(clip((s - 4) / 2), VV.chip(262, 118, `lado × ${m}`, 'fa') + VV.chip(262, 150, `área × ${m * m}`, 'fg'));
  };
  // Los dos números cuyo cuadrado es 49, uno a cada lado del cero.
  const gemelos = (v, K) => {
    const X = t => 170 + t * 18.5, y = 134, x2 = mez(7, -7, v.y);
    let h = K.l(14, y, 326, y, 'lm');
    for (let t = -8; t <= 8; t++) h += K.l(X(t), y - (t ? 4 : 8), X(t), y + (t ? 4 : 8), t ? 'lm' : '') + K.t(X(t), y + 24, M(t), t ? 's tm' : 's');
    h += K.f(v.q, K.r(138, 14, 64, 64, 'fg', 6) + K.t(170, 55, '49', 'B tg') + K.t(170, 96, '? · ?', 'b') + K.t(128, 52, '?', 'b tm') + K.t(212, 52, '?', 'b tm'));
    h += K.f(v.x, VV.punto(X(7 * clip(v.x)), y) + K.t(330, 112, '7 · 7 = 49', 's ta', 'end'));
    h += K.f(v.y, VV.punto(X(x2), y, 'fF') + K.t(10, 112, '(−7)(−7) = 49', 's tf', 'start'));
    h += K.f(v.d, K.cota(X(-7), 174, X(0) - 2, 174, '7 pasos', 'tf') + K.cota(X(0) + 2, 174, X(7), 174, '7 pasos', 'ta'));
    return h + K.f(v.r, `<circle class="xl lo gr xv-late" cx="${X(7)}" cy="${y}" r="15"/>` + K.t(170, 218, '√49 = 7: la positiva', 'b to'));
  };
  // Un uno al que le salen tantos ceros como dice el exponente.
  const ceros = (v, K) => {
    const e = v.e, n = Math.round(e), x0 = 170 - (40 * (1 + e) - 4) / 2;
    const nombre = ['uno', 'diez', 'cien', 'mil', 'diez mil', 'cien mil', 'un millón'][n] || '';
    let h = VV.num(170, 34, `10${SUP(n)}`);
    for (let i = 0; i < 6; i++) h += K.f(clip(i ? e - i : 2 * e - 1), VV.chip(170 + (i - (e - 1) / 2) * 46, 70, '10', 'fa'));
    h += K.f(1 - 2 * e, K.t(170, 75, 'ningún factor', 'tm'));
    h += K.r(x0, 102, 36, 50, 'fa', 7) + K.t(x0 + 18, 137, '1', 'B ta');
    for (let i = 1; i <= 6; i++) h += K.f(clip(e - i + 1), K.r(x0 + 40 * i, 102, 36, 50, 'fg', 7) + K.t(x0 + 40 * i + 18, 137, '0', 'B tg'));
    return h + K.t(170, 182, nombre, 'b') + K.t(170, 204, `ceros: ${n}`, 's tm');
  };
  // Dos trenes de factores 10 que se enganchan; con m, los números de adelante se multiplican aparte.
  const vagones = (v, K) => {
    const a = v.a, b = v.b, sitio = Math.ceil(a - 0.001), hueco = mez(44, 4, v.j), extra = 80 * clip(v.m), total = extra + 38 * (sitio + b) - 8 + hueco;
    const x0 = 170 - total / 2, xa = x0 + extra, xb = xa + 38 * sitio - 4 + hueco, na = Math.round(a), nb = Math.round(b);
    let h = '';
    for (let i = 0; i < 5; i++) h += K.f(clip(a - i), K.r(xa + 38 * i, 42, 34, 40, 'fa', 6) + K.t(xa + 38 * i + 17, 68, '10', 'b ta'));
    for (let i = 0; i < 3; i++) h += K.f(clip(b - i), K.r(xb + 38 * i, 42, 34, 40, 'fg', 6) + K.t(xb + 38 * i + 17, 68, '10', 'b tg'));
    h += K.f(2 * v.m - 1, K.r(x0, 42, 70, 40, 'ff', 6) + K.t(x0 + 35, 68, '3 · 2', 'b tf'));
    h += K.f(1 - 2 * v.j, K.t(xa + (38 * a - 4) / 2, 106, `10${SUP(na)}`, 'b ta') + K.t(xb + (38 * b - 4) / 2, 106, `10${SUP(nb)}`, 'b tg'));
    h += K.f(2 * v.j - 1, K.cota(xa, 96, xb + 38 * b - 4, 96, '') + K.t(xa + (38 * (a + b) - 8 + hueco) / 2, 130, `10${SUP(na + nb)}`, 'B to'));
    h += K.f(v.n, K.t(170, 164, v.m > 0.5 ? '3 000 · 20 = 60 000' : '100 · 1 000 = 100 000', 'b'));
    return K.f(v.g, h) + K.f(v.est, VV.chip(170, 192, '2 800 · 19 ≈ 3 000 · 20', 'fc', 'tg'));
  };

  // ------------------------------------------------------------- figuras de «Así lo pregunta el examen» (escena hoja)
  // Un terreno cuadrado con su área y la cerca punteada alrededor. n = 0 solo los datos; 1 el lado; 2 un solo lado; 3 los cuatro.
  const lote = (area, lado, u) => (K, n) => {
    const x0 = 120, y0 = 28, L = 100, x1 = x0 + L, y1 = y0 + L, f = 8;
    let h = K.r(x0, y0, L, L, 'fg', 4) + K.t(x0 + L / 2, y0 + L / 2 + 6, area, 'b tg');
    h += K.l(x0 - f, y0 - f, x1 + f, y0 - f, 'lm d') + K.l(x1 + f, y0 - f, x1 + f, y1 + f, 'lm d') + K.l(x1 + f, y1 + f, x0 - f, y1 + f, 'lm d') + K.l(x0 - f, y1 + f, x0 - f, y0 - f, 'lm d');
    const s = `${lado} ${u}`;
    if (!n) return h + K.t(170, 162, 'lado: ?', 's tm');
    if (n === 2) return h + K.l(x0, y1, x1, y1, 'la gr') + K.t(170, 154, s, 'b ta') + K.t(170, 178, 'un solo lado', 's tf');
    if (n === 1) return h + K.t(170, 154, s, 'b ta') + K.t(x0 - 14, y0 + L / 2 + 5, s, 'b ta', 'end');
    h += K.l(x0, y0, x1, y0, 'lg gr') + K.l(x1, y0, x1, y1, 'lg gr') + K.l(x1, y1, x0, y1, 'lg gr') + K.l(x0, y1, x0, y0, 'lg gr');
    return h + K.t(x0 - 14, y0 + L / 2 + 5, lado, 'b tg', 'end') + K.t(x1 + 14, y0 + L / 2 + 5, lado, 'b tg', 'start') + K.t(170, y0 - 12, lado, 's tg') + K.t(170, 154, lado, 's tg') + K.t(170, 178, `4 · ${lado} = ${4 * lado} ${u}`, 'b to');
  };
  // Las cifras de un número en casillas, con el punto donde está escrito (pt = cifras antes del punto).
  const casillasNum = (K, dig, pt, y, W = 28) => {
    const x0 = 170 - dig.length * W / 2;
    let h = '';
    [...dig].forEach((c, i) => { h += K.r(x0 + i * W + 2, y, W - 4, 30, c === '0' ? 'fc' : 'fa', 5) + K.t(x0 + i * W + W / 2, y + 21, c, 'b'); });
    return { h: h + K.c(x0 + pt * W, y + 34, 4.5, 'fA'), x0 };
  };
  // La Tierra y Marte con la distancia, y sus cifras. n = 1 el punto corre 7 lugares (3, con el resultado); n = 2 solo seis ceros.
  const marte = (K, n) => {
    let h = K.c(34, 36, 16, 'fa') + K.t(34, 70, 'Tierra', 's tm') + K.c(306, 36, 11, 'ff') + K.t(306, 70, 'Marte', 's tm');
    h += K.l(58, 36, 290, 36, 'lm d') + K.t(174, 26, '55 000 000 km', 's ta');
    const W = 28, { h: c, x0 } = casillasNum(K, '55000000', n % 2 ? 1 : 8, 86, W);
    h += c;
    if (n % 2) { for (let j = 0; j < 7; j++) h += K.arc(x0 + (7.5 - j) * W, 120, 12, 180, 360, 'lg'); h += K.t(170, 154, n === 3 ? '7 lugares: 5.5 · 10⁷' : '7 lugares', 'b tg'); }
    if (n === 2) h += `<rect class="xl lf gr" x="${x0 + 2 * W}" y="82" width="${6 * W}" height="38" rx="6"/>` + K.t(170, 154, 'seis ceros, pero el punto corre 7', 's tf');
    return h;
  };
  // Una franja del plano, de x = −7 a 3, con dos puntos a la misma altura.
  const franja = (K, A, B) => {
    const X = x => 30 + (x + 7) * 28, Y = y => 96 - y * 28;
    let h = '';
    for (let x = -7; x <= 3; x++) h += K.l(X(x), Y(-0.2), X(x), Y(2.5), x ? 'lr' : 'lm');
    for (let y = 0; y <= 2; y++) h += K.l(X(-7) - 6, Y(y), X(3) + 6, Y(y), y ? 'lr' : 'lm');
    for (const x of [-6, -4, -2, 2]) h += K.t(X(x), Y(0) + 17, M(x), 's tm');
    h += K.t(X(0) - 5, Y(1) + 4, '1', 's tm', 'end') + K.t(X(0) - 5, Y(2) + 4, '2', 's tm', 'end');
    h += K.t(X(3) + 10, Y(0) + 4, 'x', 's tm', 'start') + K.t(X(0) + 8, Y(2.5) + 4, 'y', 's tm', 'start');
    for (const [x, y] of [A, B]) h += K.c(X(x), Y(y), 5, 'fa') + K.t(X(x), Y(y) - 10, `(${M(x)}, ${M(y)})`, 's ta');
    return h;
  };

  // ------------------------------------------------------------------------------------- 1 · cuadrado y raíz cuadrada
  xpLec('icf-ma-potencias-1', [
    ['La raíz es el lado',
      xpMira('dibujo', 'La **raíz cuadrada** hace lo contrario del cuadrado: da el área y pregunta por el lado.', { dib: tapete, v: { q: 0, s: 0, r: 0, d: 0 }, alto: 204 }, [
        ['Un tapete cuadrado tiene 49 cuadritos. ¿Cuánto mide su lado?', { q: 1 }],
        ['Probemos lados: con 5 hay 25 cuadritos, muy pocos.', { s: 5 }, '$5^2 = 25$'],
        ['Con 7 hay justo 49: el lado es 7.', { s: 7 }, '$7^2 = 49$'],
        ['Eso se escribe con el signo de raíz: la raíz de 49 es 7.', { r: 1 }, '$\\sqrt{49} = 7$'],
        ['La raíz deshace el cuadrado: elevar 7 da 49 y sacar raíz vuelve a 7.', { d: 1 }, '$\\sqrt{7^2} = 7$'],
      ], 'La raíz cuadrada es el lado del cuadrado que tiene esa área: $\\sqrt{49} = 7$ porque $7 \\cdot 7 = 49$.'),
      xpHaz('potencia', 'Un tapete cuadrado tiene **81** cuadritos. Arrastra el lado hasta que el cuadrado tenga 81.', { modo: 'lado', meta: 9, max: 12 }, '$\\sqrt{81} = 9$, porque $9 \\cdot 9 = 81$.')],
    ['El signo y la potencia',
      xpMira('dibujo', 'Con números negativos hay que mirar **qué toma el cuadrado**: el número con su signo o solo el número.', { dib: signo, v: { a: 0, b: 0 }, alto: 130 }, [
        ['A la izquierda, el menos está dentro del paréntesis: se multiplica dos veces.', {}],
        ['Menos por menos da más: el resultado es 16.', { a: 1 }, '$(-4)^2 = 16$'],
        ['A la derecha no hay paréntesis: el cuadrado solo toma el 4.', { a: 1 }],
        ['Primero 4 por 4, que es 16, y después el menos: queda −16.', { a: 1, b: 1 }, '$-4^2 = -16$'],
        ['Primero la potencia y después el signo de afuera.', { a: 1, b: 1 }],
      ], 'Con paréntesis, el cuadrado toma el signo: $(-4)^2 = 16$. Sin paréntesis, solo el número: $-4^2 = -16$.'),
      xpHaz('fichas', 'Pon el valor de cada potencia.', { slots: fila('(−7)²', '−7²'), fichas: ['49', '−49', '14', '−14'], meta: ['49', '−49'], alto: 96, pista: 'Mira si el menos está dentro del paréntesis.' }, '$(-7)^2 = 49$ y $-7^2 = -49$.')],
    ['Raíces que no son exactas',
      xpMira('dibujo', 'Casi ninguna raíz es exacta. Para estimarla se **encierra** entre dos cuadrados conocidos.', { dib: encierra, v: { x: 2, lo: 2, hi: 7 }, alto: 150 }, [
        ['¿Cuánto es la raíz de 20? Ningún entero por sí mismo da 20.', { x: 2 }],
        ['4 por 4 son 16, que se queda corto.', { x: 4 }, '$4^2 = 16$'],
        ['5 por 5 son 25, que se pasa.', { x: 5 }, '$5^2 = 25$'],
        ['Como 20 está entre 16 y 25, su raíz está entre 4 y 5.', { x: 4.5 }, '$4 < \\sqrt{20} < 5$'],
        ['Y está más cerca de 4.5: 4.5 por 4.5 da 20.25.', { x: 4.5 }, '$4.5^2 = 20.25$'],
      ], 'Una raíz no exacta se encierra entre los dos cuadrados conocidos más cercanos.'),
      xpHaz('dibujo', 'Arrastra la bandera hasta $\\sqrt{12}$, en décimas: el cuadrado de tu número debe quedar lo más cerca posible de 12.', { dib: encierra, v: { x: 2, lo: 2, hi: 7 }, metas: { x: 3.5 }, alto: 196,
        manijas: [{ k: 'x', min: 2, max: 7, paso: 0.1, et: 'tu número' }], lee: v => `$${v.x}^2 = ${Math.round(v.x * v.x * 100) / 100}$`, dice: v => (v.x * v.x > 12.25 ? 'Su cuadrado se pasa de 12.' : v.x * v.x < 12.25 ? 'Su cuadrado se queda corto.' : 'Muy cerca de 12.') }, '$9 < 12 < 16$: está entre 3 y 4. Y $3.5^2 = 12.25$ es lo más cerca de 12.')],
    ['Si el lado crece',
      xpMira('dibujo', 'Cuando el lado de un cuadrado se multiplica, el área crece **mucho más**: por el número al cuadrado.', { dib: crece, v: { s: 0, c: 0 }, alto: 190 }, [
        ['Un cuadrado de lado 3 tiene 9 cuadritos.', { s: 3 }, '$3^2 = 9$'],
        ['Si el lado se duplica, a 6, el área no se duplica: son 36 cuadritos.', { s: 6 }, '$6^2 = 36$'],
        ['36 son 4 veces 9: lado por 2, área por 4.', { c: 1 }, '$2^2 = 4$'],
        ['Si el lado se triplica, a 9, hay 81 cuadritos: 9 veces los de antes.', { s: 9 }, '$3^2 = 9$'],
      ], 'Si el lado se multiplica por un número, el área se multiplica por ese número al cuadrado.'),
      xpHaz('potencia', 'Un cuadrado de lado 2 tiene 4 cuadritos. Arrastra el lado hasta uno con **16 veces** esos cuadritos.', { modo: 'lado', meta: 8, max: 10 }, '16 veces 4 son 64: lado 8. El lado creció 4 veces, porque $4^2 = 16$.')],
    ['Ahora sí, un problema',
      xpHaz('potencia', 'Una huerta cuadrada tiene **169** matas, una en cada cuadrito. Arrastra el lado hasta que la huerta tenga 169.', { modo: 'lado', meta: 13, max: 15 }, '$\\sqrt{169} = 13$: 13 matas por lado.')],
  ], 'El cuadrado es un área y la raíz es su lado; el signo depende del paréntesis y las raíces no exactas se encierran.');

  xpAmplia('icf-ma-potencias-1', {
    conecta: 'icf-ma-base-1',
    desde: [
      ['Desde cero: el cuadrado es un área',
        xpMira('dibujo', '**Elevar al cuadrado** es multiplicar un número por sí mismo. Se ve como los cuadritos de un cuadrado.', { dib: cuadritos, v: { s: 0, e: 0, no: 0 }, alto: 204 }, [
          ['En la lección de enteros multiplicar era repetir. Aquí repetimos el mismo número.', { s: 1 }],
          ['Un cuadrado de lado 3: 3 filas de 3 cuadritos.', { s: 3 }, '$3 \\cdot 3 = 9$'],
          ['Eso se escribe con un 2 pequeño arriba: 3 al cuadrado.', { e: 1 }, '$3^2 = 9$'],
          ['Con lado 5 son 5 filas de 5: 25 cuadritos.', { s: 5 }, '$5^2 = 25$'],
          ['Ojo: 5 al cuadrado no es 5 por 2. Es 5 por 5.', { no: 1 }, '$5^2 \\neq 10$'],
        ], 'Elevar al cuadrado es multiplicar un número por sí mismo: $5^2 = 5 \\cdot 5 = 25$, los cuadritos de un cuadrado de lado 5.'),
        xpHaz('potencia', 'Arrastra el lado hasta un cuadrado de **36** cuadritos.', { modo: 'lado', meta: 6, max: 10 }, '$6^2 = 36$: lado 6.'),
        xpHaz('fichas', 'Pon el valor de cada cuadrado.', { slots: fila('8²', '10²', '1²'), fichas: ['64', '100', '1', '16', '20', '2'], meta: ['64', '100', '1'], alto: 96, pista: 'Multiplica cada número por sí mismo, no por 2.' }, '$8^2 = 64$, $10^2 = 100$ y $1^2 = 1$.')],
    ],
    despues: [
      ['Más difícil: dos números con el mismo cuadrado',
        xpMira('dibujo', 'Si un número al cuadrado da 49, **hay dos respuestas**: una positiva y una negativa.', { dib: gemelos, v: { q: 0, x: 0, y: 0, d: 0, r: 0 }, alto: 226 }, [
          ['¿Qué número multiplicado por sí mismo da 49?', { q: 1 }],
          ['El 7, porque 7 por 7 es 49.', { x: 1 }, '$7 \\cdot 7 = 49$'],
          ['Pero también el −7: menos por menos da más.', { y: 1 }, '$(-7)(-7) = 49$'],
          ['Los dos están a 7 pasos del cero, uno a cada lado.', { d: 1 }, '$x^2 = 49 \\Rightarrow x = 7 \\text{ o } x = -7$'],
          ['El signo de raíz da solo el positivo: la raíz de 49 es 7.', { r: 1 }, '$\\sqrt{49} = 7$'],
        ], 'Si $x^2 = 49$, x puede ser 7 o −7. El signo de raíz, $\\sqrt{49}$, da solo el 7.'),
        xpHaz('fichas', 'Pon los **dos** números que al cuadrado dan **100**.', { slots: fila('el positivo', 'el negativo'), fichas: ['10', '−10', '50', '−50'], meta: ['10', '−10'], alto: 96, pista: 'Piensa qué número por sí mismo da 100 y no olvides el negativo.' }, '$10^2 = 100$ y $(-10)^2 = 100$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un jardín cuadrado tiene un área de 144 m². Para ponerle una cerca alrededor se necesitan:', { letras: ABCD, paras: [['12 m'], ['36 m'], ['48 m'], ['72 m']],
        figura: { alto: 188, alt: 'Un jardín cuadrado de 144 m² con una cerca punteada alrededor; el lado no se conoce.', dib: lote('144 m²', 12, 'm') } }, [
        ['Primero el lado: qué número por sí mismo da 144.', { fig: 1 }, '$\\sqrt{144} = 12$'],
        ['La A se queda con un solo lado: la cerca rodea los cuatro.', { luz: [0], nota: { 0: 'un solo lado' }, fig: 2 }],
        ['La B parte el área entre 4: eso no da ningún lado.', { luz: [1], nota: { 1: '144 ÷ 4' }, fig: 1 }],
        ['La D parte el área entre 2: tampoco.', { luz: [3], nota: { 3: '144 ÷ 2' } }],
        ['Cuatro lados de 12 son 48 m. La C es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 3 }, '$4 \\cdot 12 = 48$'],
      ], 'El área da el lado con la raíz; la cerca suma los cuatro lados.'),
      xpHaz('hoja', 'Una baldosa cuadrada tiene 81 cm² de área. Toca su perímetro.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['9 cm'], ['36 cm'], ['20.25 cm'], ['18 cm']],
        figura: { alto: 188, alt: 'Una baldosa cuadrada de 81 cm² con su borde punteado; el lado no se conoce.', dib: lote('81 cm²', 9, 'cm') }, pista: 'Saca primero el lado con la raíz y luego suma los cuatro lados.' }, '$\\sqrt{81} = 9$ y $4 \\cdot 9 = 36$ cm.')],
    cierre: 'El cuadrado es un área y la raíz, su lado; el signo depende del paréntesis; si el lado se multiplica, el área crece al cuadrado.',
  });

  // ----------------------------------------------------------------------------------------- 2 · potencias de diez
  xpLec('icf-ma-potencias-2', [
    ['Multiplicar potencias de diez',
      xpMira('dibujo', 'Multiplicar potencias de diez es **juntar los ceros**: los exponentes se suman.', { dib: vagones, v: { a: 2, b: 3, g: 0, j: 0, n: 0, m: 0, est: 0 }, alto: 208 }, [
        ['100 por 1 000: el primero tiene dos dieces y el segundo, tres.', { g: 1 }],
        ['Juntos son cinco dieces multiplicados: cinco ceros.', { j: 1 }, '$10^2 \\cdot 10^3 = 10^5$'],
        ['Por eso 100 por 1 000 da 100 000: los ceros se juntan.', { n: 1 }, '$100 \\cdot 1\\,000 = 100\\,000$'],
        ['Con números distintos de 10 se multiplican aparte: 3 000 por 20 son 6 con cuatro ceros.', { a: 3, b: 1, m: 1 }, '$3 \\cdot 2 \\cdot 10^{3+1} = 60\\,000$'],
        ['Para estimar, cada número se redondea a una cifra con ceros: 2 800 es casi 3 000.', { est: 1 }, '$2\\,800 \\cdot 19 \\approx 3\\,000 \\cdot 20$'],
      ], 'Al multiplicar potencias de diez se suman los exponentes: $10^2 \\cdot 10^3 = 10^5$.'),
      xpHaz('fichas', 'Junta los ceros: pon el resultado de cada producto.', { slots: fila('10² · 10⁴', '10⁵ · 10³'), fichas: ['10⁶', '10⁸', '10¹⁵', '10⁹'], meta: ['10⁶', '10⁸'], alto: 96, pista: 'Los exponentes se suman: 2 + 4 y 5 + 3.' }, '$10^{2+4} = 10^6$ y $10^{5+3} = 10^8$.')],
    ['Hacia lo pequeño',
      xpMira('dibujo', 'Con **exponente negativo** el número es menor que 1: el punto corre a la izquierda.', { dib: coma, v: { k: 0, n: '1', t: '1' }, alto: 130 }, [
        ['Empecemos en 1. Dividir entre 10 corre el punto un lugar a la izquierda.', { k: -1, t: '10⁻¹' }, '$10^{-1} = 0.1$'],
        ['Otra vez: una centésima.', { k: -2, t: '10⁻²' }, '$10^{-2} = 0.01$'],
        ['Y otra: una milésima. El exponente dice cuántos lugares.', { k: -3, t: '10⁻³' }, '$10^{-3} = 0.001$'],
        ['Por eso un milímetro es una milésima de metro.', { k: -3, t: '1 mm' }, '$1 \\text{ mm} = 10^{-3} \\text{ m}$'],
      ], 'Un exponente negativo achica: $10^{-3} = 0.001$, el punto corre tres lugares a la izquierda.'),
      xpHaz('dibujo', 'Corre el punto para multiplicar **45** por $10^{-2}$.', { dib: coma, v: { k: 0, n: '45', t: '45 × 10⁻²' }, metas: { k: -2 }, alto: 196,
        manijas: [{ k: 'k', min: -4, max: 3, paso: 1, et: '← corre el punto →' }], lee: v => `$${corre('45', v.k)}$`, dice: v => (v.k > 0 ? 'El número creció.' : v.k < 0 ? 'El número se achicó.' : 'El punto está donde empezó.') }, '$45 \\times 10^{-2} = 0.45$: dos lugares a la izquierda.')],
    ['Notación científica',
      xpMira('dibujo', 'La **notación científica** escribe un número muy grande o muy pequeño como un número entre 1 y 10 por una potencia de diez.', { dib: coma, v: { k: 0, n: '52000', t: '52 000' }, alto: 130 }, [
        ['52 000 tiene muchos ceros. Corramos el punto hasta dejar un solo número antes.', { k: 0 }],
        ['Cuatro lugares a la izquierda: queda 5.2.', { k: -4, t: '5.2' }, '$5.2$'],
        ['Para no cambiar el número, se multiplica por diez a la cuatro.', { k: -4, t: '5.2 · 10⁴' }, '$52\\,000 = 5.2 \\cdot 10^4$'],
        ['Con un número pequeño, como 0.0009, el exponente sale negativo.', { n: '9', k: -4, t: '9 · 10⁻⁴' }, '$0.0009 = 9 \\cdot 10^{-4}$'],
      ], 'Notación científica: un número entre 1 y 10 por una potencia de diez. Si el número es menor que 1, el exponente es negativo.'),
      xpHaz('dibujo', 'Escribe **6 300 000** en notación científica: mueve el exponente.', { dib: cient, v: { n: '6300000', m: '6.3', k: 0 }, metas: { k: 6 }, alto: 190,
        manijas: [{ k: 'k', min: -4, max: 8, paso: 1, et: 'exponente' }], dice: v => (v.k === 6 ? 'Es el mismo número.' : 'No es el mismo número.') }, '$6\\,300\\,000 = 6.3 \\cdot 10^6$.')],
    ['Cuántas veces más',
      xpMira('dibujo', 'Para saber **cuántas veces más grande** es algo, se cuentan los saltos de × 10 entre los dos.', { dib: escalera, v: { k: 0, b: 0, lo: -2, hi: 4, tb: 'persona', t: 'una persona: 10⁰ = 1 m' }, alto: 150 }, [
        ['Una persona mide más o menos 1 m: diez a la cero.', {}],
        ['Un edificio mide 100 m. Saltemos de 10 en 10.', { k: 2, t: 'un edificio: 10² = 100 m' }, '$10^0 \\cdot 10^2 = 10^2$'],
        ['Dos saltos de × 10: el edificio es 100 veces más alto.', { k: 2, t: 'dos saltos: 100 veces' }, '$10^2 \\div 10^0 = 10^2 = 100$'],
        ['La cuenta es restar los exponentes: 2 menos 0.', { k: 2, t: 'exponentes: 2 − 0 = 2' }, '$2 - 0 = 2$'],
      ], 'Para comparar potencias de diez se restan los exponentes: cada salto de × 10 es diez veces más.'),
      xpHaz('dibujo', 'Una pulga mide $10^{-3}$ m y un perro, 1 m. Salta desde la pulga hasta el perro.', { dib: escalera, v: { k: 0, b: -3, lo: -4, hi: 2, tb: 'pulga', t: 'un perro: 1 m' }, metas: { k: 3 }, alto: 200,
        manijas: [{ k: 'k', min: 0, max: 5, paso: 1, et: 'saltos de × 10' }], lee: v => `$10^{-3} \\cdot 10^{${v.k}} = 10^{${v.k - 3}}$` }, 'Tres saltos: el perro es $10^3 = 1\\,000$ veces más largo.')],
    ['Ahora sí, un problema',
      xpHaz('potencia', 'Un gigabyte son **mil millones** de bytes. Arrastra el exponente de 10 hasta mil millones.', { base: 10, meta: 9, max: 10 }, '$10^9 = 1\\,000\\,000\\,000$: un uno con nueve ceros.')],
  ], 'El exponente cuenta los ceros; al multiplicar se suman, al dividir se restan, y un exponente negativo achica.');

  xpAmplia('icf-ma-potencias-2', {
    conecta: 'icf-ma-potencias-1',
    desde: [
      ['Desde cero: un uno con ceros',
        xpMira('dibujo', 'Una **potencia** repite un factor. Con el 10, el exponente cuenta los ceros.', { dib: ceros, v: { e: 0 }, alto: 212 }, [
          ['Antes elevamos al cuadrado: dos factores iguales. Puede haber más.', { e: 1 }, '$10^1 = 10$'],
          ['Dos factores de 10: un uno con dos ceros.', { e: 2 }, '$10^2 = 100$'],
          ['Tres factores: un uno con tres ceros, mil.', { e: 3 }, '$10^3 = 1\\,000$'],
          ['Seis factores: un millón. No hace falta contar, basta mirar el exponente.', { e: 6 }, '$10^6 = 1\\,000\\,000$'],
          ['Y sin ningún factor, diez a la cero vale 1.', { e: 0 }, '$10^0 = 1$'],
        ], 'En una potencia de diez el exponente cuenta los ceros: $10^4 = 10\\,000$, y $10^0 = 1$.'),
        xpHaz('potencia', 'Arrastra el exponente hasta **diez millones**.', { base: 10, meta: 7, max: 8 }, '$10^7 = 10\\,000\\,000$: siete ceros.')],
    ],
    despues: [
      ['Más difícil: operar en notación científica',
        xpMira('dibujo', 'Para multiplicar en notación científica, se multiplican **aparte** los números y las potencias.', { dib: pasos, v: { n: 0, l: ['(4 · 10³) · (3 · 10⁵)', '4 · 3 = 12', '10³ · 10⁵ = 10⁸', '12 · 10⁸ = 1.2 · 10⁹'] }, alto: 150 }, [
          ['Queremos multiplicar 4 por diez a la 3, por 3 por diez a la 5.', { n: 1 }],
          ['Primero los números: 4 por 3 son 12.', { n: 2 }, '$4 \\cdot 3 = 12$'],
          ['Después las potencias: los exponentes se suman, 3 más 5.', { n: 3 }, '$10^3 \\cdot 10^5 = 10^8$'],
          ['12 no está entre 1 y 10: se corre el punto y sube un exponente.', { n: 4 }, '$12 \\cdot 10^8 = 1.2 \\cdot 10^9$'],
        ], 'Números con números y potencias con potencias; al final se deja un número entre 1 y 10.'),
        xpHaz('fichas', 'Multiplica $(2 \\cdot 10^4) \\cdot (4 \\cdot 10^6)$: pon cada parte.', { slots: fila('números', 'potencias', 'resultado'), fichas: ['8', '10¹⁰', '8 · 10¹⁰', '6', '10²⁴', '8 · 10²⁴'], meta: ['8', '10¹⁰', '8 · 10¹⁰'], alto: 96, pista: 'Multiplica 2 por 4 y suma los exponentes 4 y 6.' }, '$2 \\cdot 4 = 8$ y $10^{4+6} = 10^{10}$: $8 \\cdot 10^{10}$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'La distancia de la Tierra a Marte, en su punto más cercano, es de unos 55 000 000 km. En notación científica es:', { letras: ABCD, paras: [['55 · 10⁶ km'], ['5.5 · 10⁷ km'], ['5.5 · 10⁶ km'], ['5.5 · 10⁻⁷ km']],
        figura: { alto: 166, alt: 'La Tierra y Marte separados por 55 000 000 km, y las cifras de ese número en casillas.', dib: marte } }, [
        ['Corremos el punto hasta dejar un solo número antes: 5.5.', { fig: 1 }, '$5.5$'],
        ['La A vale lo mismo, pero 55 no está entre 1 y 10.', { luz: [0], nota: { 0: 'no es científica' } }],
        ['La C contó solo los seis ceros: el punto corrió siete lugares.', { luz: [2], nota: { 2: 'un lugar menos' }, fig: 2 }],
        ['La D tiene el exponente negativo: sería un número pequeñísimo.', { luz: [3], nota: { 3: 'signo' } }],
        ['Siete lugares: 5.5 por diez a la 7. La B es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 3 }, '$55\\,000\\,000 = 5.5 \\cdot 10^7$'],
      ], 'Corre el punto hasta dejar un solo número antes y cuenta los lugares; si el número es pequeño, el exponente es negativo.'),
      xpHaz('hoja', 'Toca cómo se escribe $0.00008$ en notación científica.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['8 · 10⁵'], ['8 · 10⁻⁴'], ['8 · 10⁻⁵'], ['0.8 · 10⁻⁴']],
        figura: { alto: 110, alt: 'Las cifras de 0.00008 en casillas, con el punto después del primer cero.', dib: K => K.t(170, 30, '0.00008', 'b ta') + casillasNum(K, '000008', 1, 54).h }, pista: 'Cuenta los lugares que corre el punto hasta quedar después del 8.' }, 'El punto corre 5 lugares: $8 \\cdot 10^{-5}$.')],
    cierre: 'El exponente cuenta los ceros o los lugares del punto; para comparar, se restan los exponentes.',
  });

  // ------------------------------------------------------------------------------------------ 3 · el plano cartesiano
  xpLec('icf-ma-potencias-3', [
    ['Moverse en el plano',
      xpMira('dibujo', 'Moverse de lado **cambia la x**; moverse de alto **cambia la y**.', { dib: plano, v: pv({ x: -2, y: 4, et: '(−2, 4)' }), alto: 196 }, [
        ['Una ficha está en (−2, 4).', {}],
        ['Va 5 a la derecha: a la x se le suman 5.', { x: 3, cam: [-2, 4], et: '(3, 4)' }, '$-2 + 5 = 3$'],
        ['Luego baja 3: a la y se le restan 3.', { y: 1, cam: [-2, 4], et: '(3, 1)' }, '$4 - 3 = 1$'],
        ['Llegó a (3, 1). Derecha y arriba suman; izquierda y abajo restan.', { cam: [-2, 4] }, '$(-2 + 5, 4 - 3) = (3, 1)$'],
      ], 'A la derecha se suma a la x y a la izquierda se resta; arriba se suma a la y y abajo se resta.'),
      xpHaz('dibujo', 'Sales de $(1, -2)$. Muévete **3 a la izquierda** y **4 hacia arriba**: arrastra el punto.', { dib: plano, v: pv({ x: 1, y: -2, oculto: 1, pts: [[1, -2, 'salida']] }), metas: { x: -2, y: 2 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$(1 - 3, -2 + 4) = (-2, 2)$.')],
    ['Signos y reflejos',
      xpMira('dibujo', 'Los ejes parten el plano en **cuatro** partes. Los signos dicen en cuál está un punto.', { dib: plano, v: pv({ x: 3, y: 2, et: '(3, 2)' }), alto: 196 }, [
        ['(3, 2): los dos positivos, arriba a la derecha.', {}],
        ['Si la x es negativa, el punto pasa a la izquierda: (−3, 2).', { x: -3, et: '(−3, 2)', ref: 'y' }, '$(3, 2) \\to (-3, 2)$'],
        ['Es su reflejo en el eje y, como en un espejo: igual de lejos, del otro lado.', { ref: 'y' }],
        ['En el eje x el reflejo cambia la y: (3, 2) pasa a (3, −2).', { x: 3, y: -2, et: '(3, −2)', ref: 'x' }, '$(3, 2) \\to (3, -2)$'],
      ], 'x negativa, a la izquierda; y negativa, abajo. Reflejar en el eje y cambia el signo de x; en el eje x, el de y.'),
      xpHaz('dibujo', 'Arrastra el punto al reflejo de $(2, 4)$ en el **eje y**, la línea resaltada.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, ref: 'y', pts: [[2, 4, '(2, 4)']] }), metas: { x: -2, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, 'En el eje y solo cambia el signo de x: $(-2, 4)$.')],
    ['Las esquinas de un rectángulo',
      xpMira('dibujo', 'En un **rectángulo**, los lados opuestos se caminan igual. Así se halla una esquina que falta.', { dib: plano, v: pv({ x: 2, y: -2, oculto: 1, pts: [[-3, 1, 'A'], [-3, -2, 'B'], [2, -2, 'C']] }), alto: 196 }, [
        ['A, B y C son tres esquinas seguidas. Falta la cuarta, D.', {}],
        ['De B a A se suben 3: la x no cambia.', {}, '$(-3, -2) \\to (-3, 1)$'],
        ['De C a D también se suben 3: D tiene la x de C.', { x: 2, y: 1, oculto: 0, et: 'D', cam: [2, -2] }, '$(2, -2 + 3)$'],
        ['D queda en (2, 1): la x de C y la y de A.', { x: 2, y: 1, oculto: 0, et: 'D (2, 1)' }, '$D = (2, 1)$'],
      ], 'En un rectángulo, la esquina que falta toma la x de una vecina y la y de la otra.'),
      xpHaz('dibujo', 'A, B y C son tres esquinas seguidas de un rectángulo. Arrastra el punto a la cuarta esquina.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[1, 4, 'A'], [1, -1, 'B'], [-3, -1, 'C']] }), metas: { x: -3, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, 'La x de C y la y de A: $(-3, 4)$.')],
    ['Distancia en una misma línea',
      xpMira('dibujo', 'Si dos puntos están **a la misma altura**, la distancia es la resta de sus x.', { dib: plano, v: pv({ x: -3, y: -1, oculto: 1, cinta: [-3, -1], d: 0, pts: [[-3, -1, '(−3, −1)'], [4, -1, '(4, −1)']] }), alto: 196 }, [
        ['Dos puntos con la misma y: −1. ¿Qué tan lejos están?', {}],
        ['De −3 al cero hay 3 pasos.', { d: 3 }, '$3$'],
        ['Y del cero al 4, 4 más: 7 en total.', { d: 7 }, '$3 + 4 = 7$'],
        ['La cuenta es la x mayor menos la menor: 4 − (−3) = 7.', { d: 7 }, '$4 - (-3) = 7$'],
        ['Quien hace 4 − 3 = 1 olvida el tramo del otro lado del cero.', { d: 7 }, '$4 - 3 = 1 \\text{ no}$'],
      ], 'Con la misma y, la distancia es la x mayor menos la menor; si cruza el cero, se suman los dos tramos.'),
      xpHaz('dibujo', 'Mide la distancia de $(-5, 3)$ a $(2, 3)$: arrastra la cinta desde el primero.', { dib: plano, v: pv({ oculto: 1, cinta: [-5, 3], d: 0, pts: [[-5, 3, '(−5, 3)'], [2, 3, '(2, 3)']] }), metas: { d: 7 }, alto: 236,
        manijas: [{ k: 'd', min: 0, max: 10, paso: 1, et: 'largo de la cinta' }] }, '$2 - (-5) = 7$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'La casa de Ana está en $(-3, -2)$. La de Beto queda **5 a la derecha** y **6 arriba** de la de Ana. Arrastra el punto a la casa de Beto.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[-3, -2, 'Ana']] }), metas: { x: 2, y: 4 }, alto: 196,
        manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$(-3 + 5, -2 + 6) = (2, 4)$.')],
  ], 'Primero x, de lado, y después y, de alto; moverse suma o resta, reflejar cambia un signo y las distancias rectas restan.');

  xpAmplia('icf-ma-potencias-3', {
    conecta: 'icf-ma-potencias-2',
    desde: [
      ['Desde cero: dos números para un lugar',
        xpMira('dibujo', 'El **plano cartesiano** ubica un lugar con dos números: cuánto ir de lado y cuánto de alto.', { dib: plano, v: pv({ x: 0, y: 0, et: '(0, 0)' }), alto: 196 }, [
          ['Antes la recta tenía un solo número. Ahora hay dos rectas que se cruzan.', {}],
          ['El eje x va de lado y el eje y, de alto. Se cruzan en el origen.', {}, '$(0, 0)$'],
          ['Para ir a (3, 2), primero 3 a la derecha…', { x: 3, cam: [0, 0] }, '$x = 3$'],
          ['…y después 2 hacia arriba.', { y: 2, cam: [0, 0], et: '(3, 2)' }, '$(3, 2)$'],
          ['El orden importa: (2, 3) es otro lugar.', { x: 2, y: 3, et: '(2, 3)' }, '$(2, 3) \\neq (3, 2)$'],
        ], 'En un par (x, y) el primer número va de lado y el segundo, de alto, siempre desde el origen (0, 0).'),
        xpHaz('dibujo', 'Arrastra el punto hasta $(4, 1)$.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1 }), metas: { x: 4, y: 1 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '4 a la derecha y 1 hacia arriba.'),
        xpHaz('dibujo', 'Ahora hasta $(-3, -4)$: los negativos van a la izquierda y hacia abajo.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1 }), metas: { x: -3, y: -4 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '3 a la izquierda y 4 hacia abajo.')],
    ],
    despues: [
      ['Más difícil: por las calles y a mitad de camino',
        xpMira('dibujo', 'Entre dos puntos que no están en la misma línea, se puede ir **por las calles** o buscar el **punto medio**.', { dib: plano, v: pv({ x: -2, y: -1, oculto: 1, pts: [[-2, -1, '(−2, −1)'], [2, 3, '(2, 3)']] }), alto: 196 }, [
          ['De (−2, −1) a (2, 3). Por las calles se camina de lado y de alto.', {}],
          ['De lado, de −2 a 2: 4 cuadras.', { x: 2, oculto: 0, cam: [-2, -1] }, '$2 - (-2) = 4$'],
          ['De alto, de −1 a 3: 4 más. Por las calles son 8.', { y: 3, oculto: 0, cam: [-2, -1] }, '$4 + 4 = 8$'],
          ['A mitad de camino está el promedio de las x y el de las y.', { x: 0, y: 1, cam: null, et: '(0, 1)' }, '$\\left(\\tfrac{-2 + 2}{2}, \\tfrac{-1 + 3}{2}\\right) = (0, 1)$'],
        ], 'Por las calles se suman el tramo de lado y el de alto; el punto medio promedia las x y las y.'),
        xpHaz('dibujo', 'Arrastra el punto al **medio** entre $(-3, 2)$ y $(5, -4)$.', { dib: plano, v: pv({ x: 0, y: 0, oculto: 1, pts: [[-3, 2, ''], [5, -4, '']] }), metas: { x: 1, y: -1 }, alto: 196, manijas: libre(), lee: v => `$(${v.x}, ${v.y})$` }, '$\\tfrac{-3 + 5}{2} = 1$ y $\\tfrac{2 - 4}{2} = -1$: $(1, -1)$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En un plano, el punto A = (−2, 3) se traslada 4 unidades a la derecha y 5 hacia abajo. Queda en:', { letras: ABCD, paras: [['(−6, 8)'], ['(2, 8)'], ['(2, −2)'], ['(3, −1)']],
        figura: { alto: 190, alt: 'El plano cartesiano con el punto A en (−2, 3).', dib: (K, n) => plano(pv([
          { oculto: 1, pts: [[-2, 3, 'A']] },
          { x: 2, y: 3, cam: [-2, 3], oculto: 1, pts: [[-2, 3, 'A']] },
          { x: 2, y: -2, cam: [-2, 3], et: '(2, −2)', pts: [[-2, 3, 'A']] },
          { x: 3, y: -1, cam: [-2, 3], et: '(3, −1)', pts: [[-2, 3, 'A']] }][n] || {}), K) } }, [
        ['A la derecha se suma a la x: −2 + 4 = 2.', { fig: 1 }, '$-2 + 4 = 2$'],
        ['La A movió todo al revés: restó a la x y sumó a la y.', { luz: [0], nota: { 0: 'al revés' } }],
        ['La B bajó sumando: hacia abajo se resta.', { luz: [1], nota: { 1: 'abajo suma' } }],
        ['La D mezcló los movimientos: sumó 5 a la x y restó 4 a la y.', { luz: [3], nota: { 3: 'mezcló' }, fig: 3 }],
        ['3 − 5 = −2: queda en (2, −2). La C es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 2 }, '$(2, -2)$'],
      ], 'Derecha suma a la x, abajo resta a la y: un movimiento para cada coordenada.'),
      xpHaz('hoja', 'Toca la distancia entre $(-6, 1)$ y $(2, 1)$.', { modo: 'toca', letras: ABCD, meta: [1], paras: [['4'], ['8'], ['−8'], ['6']],
        figura: { alto: 124, alt: 'Una franja del plano con los puntos (−6, 1) y (2, 1) a la misma altura.', dib: K => franja(K, [-6, 1], [2, 1]) }, pista: 'Tienen la misma y: resta las x con su signo.' }, '$2 - (-6) = 8$.')],
    cierre: 'Primero x, de lado; luego y, de alto. Moverse suma o resta, reflejar cambia un signo y una distancia que cruza el cero suma dos tramos.',
  });
}
;
//#archivo js/explora-icf-ma.js
// Preicfes · Matemáticas, mundo 1 «Datos y Gráficas» (Explora, escenas «dibujo», «fichas» y «hoja»). Los ejemplos no son los de los ejercicios.
{
  const N = x => String(Math.round(x * 10) / 10), Y0 = 168, H = 136;
  // Barras con eje desde `lo` hasta `hi`, rayas cada `st`; `lin` dibuja una línea a esa altura.
  const barras = (v, K) => {
    const n = v.vals.length, w = 250 / n, Y = x => Y0 - (Math.max(v.lo || 0, x) - (v.lo || 0)) / (v.hi - (v.lo || 0)) * H; let h = '';
    for (let k = v.lo || 0; k <= v.hi + 1e-6; k += v.st) h += K.l(60, Y(k), 320, Y(k), 'ls') + K.t(52, Y(k) + 4, N(k), 's tm', 'end');
    v.vals.forEach((x, i) => { h += K.r(66 + i * w + 8, Y(x), w - 16, Y0 - Y(x), i === v.on ? 'fA' : 'fa', 3) + K.t(66 + (i + 0.5) * w, Y0 + 17, v.rot[i], 's'); });
    return h + (v.lin > 0 ? K.l(60, Y(v.lin), 320, Y(v.lin), 'lg d') : '') + (v.nota ? K.t(190, 20, v.nota, 'tg') : '');
  };
  const manija = (k, i, n, hi, paso, en = 0) => ({ k, min: en, max: hi, paso, r: 10, en: v => [66 + (i + 0.5) * 250 / n, Y0 - v[k] / hi * H], de: (x, y) => (Y0 - y) / H * hi });
  const torta = (v, K) => { const m = K.at(150, 100, 52, 90 - v.g / 2); return K.sec(150, 100, 80, 90 - 360, 90 - v.g, 'fn') + K.sec(150, 100, 80, 90 - v.g, 90, 'fA') + K.t(m[0], m[1] + 5, v.r || '', 's') + K.t(252, 40, `${N(v.g)}°`, 'tm', 'start'); };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Cinco datos como barras que se ordenan solas; se marca el centro y el que se repite (con p llega un sexto dato).
  const fila5 = (v, K) => {
    const datos = [9, 3, 7, 3, 4], puesto = [4, 0, 3, 1, 2], x0 = mez(70, 45, v.p), Y = 156, par = v.p > 0.5;
    let h = K.l(18, Y, 322, Y, 'lm');
    datos.forEach((d, i) => {
      const x = x0 + 50 * (mez(i, puesto[i], v.o) + clip(v.p)), alto = d * 12 * clip(v.a);
      const tono = par ? (i === 3 || i === 4 ? 'ff' : 'fa') : v.m > 0.5 && d === 4 ? 'ff' : v.mo > 0.5 && d === 3 ? 'fg' : 'fa';
      h += K.r(x - 15, Y - alto, 30, alto, tono, 5) + K.f(v.a, K.t(x, Y - alto - 7, d, 'b'));
    });
    h += K.f(v.p, K.r(30, Y - 12 * clip(v.p), 30, 12 * clip(v.p), 'fa', 5) + K.t(45, Y - 12 * clip(v.p) - 7, '1', 'b'));
    h += K.f(v.m * (1 - 2 * v.p), K.cota(55, 166, 135, 166, '2 datos') + K.cota(205, 166, 285, 166, '2 datos') + VV.chip(104, 204, 'mediana: 4', 'ff'));
    h += K.f(v.mo * (1 - 2 * v.p), VV.chip(236, 204, 'moda: 3', 'fg'));
    h += K.f(2 * v.p - 1, VV.chip(170, 180, 'dos en el centro', 'ff') + K.t(170, 210, 'mediana: su promedio', 'tf'));
    return h + K.f(1 - v.o, K.f(v.a, K.t(170, 20, 'revueltos', 's tm'))) + K.f(2 * v.o - 1, K.t(170, 20, 'de menor a mayor', 's ta'));
  };
  // El pueblo (cuatro barrios, 60 personas, en oro quienes hacen deporte) y tres maneras de tomar la muestra.
  const barrios = (v, K) => {
    const B = [[14, 16], [174, 16], [14, 84], [174, 84]], deporte = [[0, 1, 2, 3, 5, 6, 7, 8, 10], [3, 11], [6, 14], [1, 9]];
    const gim = [[0, 1, 2, 3, 5, 6, 7, 8], [], [], []], sorteo = [[2, 4], [0, 12], [3, 8], [9, 13]], llaman = [[1, 7], [3, 6], [6, 12], [1, 9]];
    const donde = (b, i) => [B[b][0] + 24 + 26 * (i % 5), B[b][1] + 24 + 14 * Math.floor(i / 5)];
    let h = '';
    B.forEach(([x, y]) => { h += K.r(x, y, 152, 62, 'fc', 10); });
    h += K.t(90, 29, 'gimnasio', 's tm');
    B.forEach((_, b) => { for (let i = 0; i < 15; i++) { const [x, y] = donde(b, i); h += K.c(x, y, 4.5, deporte[b].includes(i) ? 'fG' : 'fA'); } });
    for (const [que, f, cls] of [[gim, v.g, 'lf'], [sorteo, v.s, 'la'], [llaman, v.q, 'lf']]) {
      let s = '';
      que.forEach((l, b) => l.forEach(i => { const [x, y] = donde(b, i); s += `<circle class="xl ${cls}" cx="${x}" cy="${y}" r="7.5"/>`; }));
      h += K.f(f, s);
    }
    h += K.f(v.g, `<rect class="xl lf gr" x="12" y="14" width="156" height="66" rx="12"/>`) + K.f(v.w, `<rect class="xl lg d gr" x="6" y="8" width="328" height="144" rx="14"/>`);
    const suma = v.g + v.s + v.q, parte = suma > 0.01 ? (v.g * 100 + v.s * 25 + v.q * 75) / suma : 0;
    h += K.f(v.p, K.t(76, 172, 'pueblo', 's tm', 'end') + K.r(84, 162, 180, 12, 'fc', 6) + K.r(84, 162, 45, 12, 'fG', 6) + K.t(272, 172, '25 %', 's tg', 'start'));
    h += K.f(clip(suma), K.t(76, 192, 'muestra', 's tm', 'end') + K.r(84, 182, 180, 12, 'fc', 6) + K.r(84, 182, 1.8 * parte, 12, v.s > 0.5 ? 'fA' : 'fF', 6) + K.t(272, 192, `${Math.round(parte)} %`, 's', 'start'));
    const dice = v.w > 0.5 ? ['vale para este pueblo', 'tg'] : v.s > 0.5 ? ['se parece al pueblo', 'ta'] : v.g > 0.5 ? ['solo deportistas', 'tf'] : v.q > 0.5 ? ['solo interesados', 'tf'] : ['la población: todos', 'tm'];
    return h + K.f(v.p, K.t(170, 216, dice[0], dice[1]));
  };

  xpLec('icf-ma-datos-1', [
    ['Primero, la escala',
      xpMira('dibujo', '¿Cómo se lee bien una gráfica? Mirando primero su **escala**, no a ojo.', { dib: barras, v: { vals: [50, 75, 25], hi: 100, st: 50, rot: ['lun', 'mar', 'mié'], on: -1, nota: '' }, alto: 195 }, [
        ['Estas barras muestran la lluvia de tres días. Fíjate en las rayas: van de 50 en 50.', {}],
        ['La barra del lunes llega justo a la primera raya, así que vale 50.', { on: 0, nota: '50' }],
        ['Con el martes hay que pensar un poco más: queda en la mitad entre 50 y 100. Son 75.', { on: 1, nota: '75' }, '$50 + 25 = 75$'],
        ['Y el miércoles está en la mitad entre 0 y 50. Entonces vale 25.', { on: 2, nota: '25' }],
        ['Si hubiéramos pensado que las rayas iban de 10 en 10, todo saldría mal.', { on: -1, nota: '' }],
      ], 'Mira cuánto vale una raya y qué parte de ella alcanza la barra.'),
      xpHaz('dibujo', 'Ahora pasa esta tabla a la gráfica: A vale 30, B vale 60 y C vale 90. Arrastra cada barra.', { dib: (v, K) => barras({ vals: [v.a, v.b, v.c], hi: 120, st: 60, rot: ['A', 'B', 'C'], on: -1 }, K), v: { a: 15, b: 15, c: 15 }, metas: { a: 30, b: 60, c: 90 }, alto: 195, manijas: ['a', 'b', 'c'].map((k, i) => manija(k, i, 3, 120, 15)),
        lee: v => `$${v.a}, \\; ${v.b}, \\; ${v.c}$`, dice: () => 'Las rayas van de 60 en 60: la mitad de una raya son 30.' }, 'El 30 y el 90 caen a mitad de raya.')],
    ['Cambio y porcentaje',
      xpMira('dibujo', 'Cuando algo cambia, el porcentaje se calcula sobre lo que había **antes**.', { dib: barras, v: { vals: [8, 8], hi: 16, st: 4, rot: ['antes', 'ahora'], on: 1, nota: '' }, alto: 195 }, [
        ['Imagina un coro que empezó con 8 estudiantes.', {}],
        ['Hoy son 12, porque entraron 4 más.', { vals: [8, 12], nota: '+4' }, '$12 - 8 = 4$'],
        ['Para saber cuánto creció, comparamos esos 4 con los 8 del comienzo: es la mitad, el 50 %.', { nota: '+50 %' }, '$\\tfrac{4}{8} = 50\\,\\%$'],
        ['¿Y si después pasa de 12 a 8? Pierde 4 de 12, una tercera parte: cerca del 33 %.', { vals: [12, 8], nota: '−33 %' }, '$\\tfrac{4}{12} \\approx 33\\,\\%$'],
        ['Fueron 4 estudiantes las dos veces, pero el porcentaje cambió, porque el punto de partida era otro.', {}],
      ], 'Cambio porcentual = lo que cambió ÷ lo que había antes.'),
      xpHaz('dibujo', 'Antes había 40. Arrastra la barra de ahora hasta que el aumento sea del 25 %.', { dib: (v, K) => barras({ vals: [40, v.b], hi: 80, st: 20, rot: ['antes', 'ahora'], on: 1 }, K), v: { b: 70 }, metas: { b: 50 }, alto: 195, manijas: [manija('b', 1, 2, 80, 5, 10)],
        lee: v => `$\\tfrac{${v.b} - 40}{40} = ${N((v.b - 40) / 40 * 100)}\\,\\%$`, dice: v => (v.b >= 40 ? `Subió ${v.b - 40} sobre 40.` : `Bajó ${40 - v.b} sobre 40.`) }, 'El 25 % de 40 son 10: $40 + 10 = 50$.')],
    ['La torta',
      xpMira('dibujo', 'Otra gráfica muy común es la torta. En ella, el total es la **vuelta completa**.', { dib: torta, v: { g: 360, r: '100 %' }, alto: 200 }, [
        ['Todo el círculo es el 100 %, y una vuelta mide 360°.', {}, '$100\\,\\% = 360^\\circ$'],
        ['Por eso la mitad del total, el 50 %, ocupa media vuelta: 180°.', { g: 180, r: '50 %' }, '$50\\,\\% = 180^\\circ$'],
        ['Para el 10 % dividimos la vuelta entre 10, y quedan 36°.', { g: 36, r: '10 %' }, '$360^\\circ \\div 10 = 36^\\circ$'],
        ['Con ese dato es fácil: el 30 % es tres veces 36°, o sea, 108°.', { g: 108, r: '30 %' }, '$3 \\cdot 36^\\circ = 108^\\circ$'],
        ['También podemos ir al revés: un ángulo de 90°, dividido entre 360, es el 25 %.', { g: 90, r: '25 %' }, '$\\tfrac{90}{360} = 25\\,\\%$'],
      ], 'El sector es la misma fracción de 360° que la parte es del total.'),
      xpHaz('dibujo', 'De 50 personas, 10 prefieren el té. Arrastra el borde hasta abrir su sector.', { dib: (v, K) => torta({ g: v.g, r: 'té' }, K), v: { g: 144 }, metas: { g: 72 }, alto: 200, manijas: [{ k: 'g', min: 18, max: 342, paso: 18, r: 10, en: v => XPK.at(150, 100, 80, 90 - v.g), de: (x, y, v) => { const g = ((90 - Math.atan2(100 - y, x - 150) * 180 / Math.PI) % 360 + 360) % 360; return Math.abs(g - v.g) > 180 ? (v.g > 180 ? 342 : 18) : g; } }],
        lee: v => `$${N(v.g / 3.6)}\\,\\% \\text{ de } 50 = ${N(v.g / 360 * 50)}$`, dice: v => `${v.g}° son el ${N(v.g / 3.6)} % de la vuelta.` }, '10 de 50 son el 20 %: $2 \\cdot 36^\\circ = 72^\\circ$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una tienda vendió 10 cajas en enero, 20 en febrero y 15 en marzo. Subraya la afirmación **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Siempre aumentaron.'], ['De enero a febrero subieron el 50 %.'], ['De enero a febrero se duplicaron.'], ['En marzo fueron las menores.']], pista: 'Esa no cuadra con los tres números. Revísala uno por uno.' }, 'De 10 a 20 es el doble: un aumento del 100 %.')],
  ], 'Escala primero, lo de antes para el porcentaje y 360° para la torta.');

  xpLec('icf-ma-datos-2', [
    ['Repartir parejo',
      xpMira('dibujo', '¿Qué es el **promedio**? Es lo que le tocaría a cada uno si repartiéramos todo por igual.', { dib: barras, v: { vals: [2, 11, 5], hi: 12, st: 3, rot: ['Ana', 'Bea', 'Ciro'], on: -1, nota: '', lin: 0 }, alto: 195 }, [
        ['Tres amigos coleccionan láminas: Ana tiene 2, Bea tiene 11 y Ciro tiene 5.', {}],
        ['Si las juntan todas, reúnen 18.', { nota: '18' }, '$2 + 11 + 5 = 18$'],
        ['Al repartir esas 18 entre los tres, a cada uno le tocan 6.', { lin: 6 }, '$18 \\div 3 = 6$'],
        ['Mira lo que pasa: Bea le pasa a los otros lo que le sobra, y todos quedan iguales.', { vals: [6, 6, 6], nota: 'promedio 6' }],
        ['Lo que sobra arriba de la línea llena justo lo que falta abajo. Ese nivel es el promedio.', {}],
      ], 'Promedio: suma todo y reparte entre cuántos son.'),
      xpHaz('dibujo', 'Hay tres datos: 4, 9 y uno que falta. Muévelo hasta que el promedio sea 8.', { dib: (v, K) => barras({ vals: [4, 9, v.c], hi: 15, st: 5, rot: ['4', '9', '?'], on: 2, lin: (13 + v.c) / 3 }, K), v: { c: 5 }, metas: { c: 11 }, alto: 195, manijas: [manija('c', 2, 3, 15, 1)],
        lee: v => `$\\tfrac{4 + 9 + ${v.c}}{3} = ${N((13 + v.c) / 3)}$`, dice: () => 'Tres datos con promedio 8 deben sumar 24.' }, 'Deben sumar 24 y ya hay 13: faltan 11.')],
    ['El del centro y el que más sale',
      xpMira('dibujo', 'Hay otra forma de resumir datos: la **mediana**, que es el dato del centro cuando están **en orden**.', { dib: fila5, v: { a: 0, o: 0, m: 0, mo: 0, p: 0 }, alto: 220 }, [
        ['Aquí tenemos cinco datos, todos revueltos.', { a: 1 }],
        ['Lo primero es ordenarlos de menor a mayor.', { o: 1 }],
        ['El del centro es el 4, con dos datos a cada lado. Esa es la mediana.', { m: 1 }, '$\\text{mediana} = 4$'],
        ['Y la moda es el dato que más se repite. Aquí es el 3, que aparece dos veces.', { mo: 1 }, '$\\text{moda} = 3$'],
        ['Cuando la cantidad de datos es par, quedan dos en el centro, y la mediana es el promedio de esos dos.', { p: 1 }],
      ], 'Mediana: ordena y busca el centro. Moda: el que más se repite.'),
      xpHaz('fichas', 'Con estos datos, 8, 2, 6, 2, 10 y 5, pon la mediana y la moda.', { slots: [{ x: 110, y: 46, w: 90, et: 'mediana' }, { x: 230, y: 46, w: 90, et: 'moda' }], fichas: ['5.5', '2', '6', '4', '10'], meta: ['5.5', '2'], alto: 96, pista: 'Ordena: 2, 2, 5, 6, 8, 10. Con seis datos hay dos en el centro.' }, 'Los del centro son 5 y 6: $\\tfrac{5 + 6}{2} = 5.5$. El 2 se repite.')],
    ['El dato que jala y el que pesa',
      xpMira('dibujo', 'Ojo con algo: un dato muy grande **jala** el promedio, pero a la mediana casi no la mueve.', { dib: barras, v: { vals: [1, 2, 2, 3, 2], hi: 24, st: 6, rot: ['1', '2', '2', '3', '2'], on: -1, nota: '', lin: 0 }, alto: 195 }, [
        ['Piensa en cinco sueldos parecidos, en millones. Aquí el promedio y la mediana valen 2.', { lin: 2 }],
        ['De pronto, uno de ellos sube a 22.', { vals: [1, 2, 2, 3, 22], rot: ['1', '2', '2', '3', '22'], on: 4 }],
        ['El promedio salta a 6, aunque nadie en el grupo gana eso.', { lin: 6, nota: 'promedio 6' }, '$30 \\div 5 = 6$'],
        ['La mediana, en cambio, sigue en 2. Por eso describe mejor a este grupo.', { lin: 2, nota: 'mediana 2' }],
        ['Algo parecido pasa con las notas que tienen peso: cada una cuenta según su porcentaje.', { nota: '' }, '$0.4 \\cdot 5 + 0.6 \\cdot 3 = 3.8$'],
      ], 'Un dato extremo mueve el promedio y casi nunca la mediana.'),
      xpHaz('fichas', 'En el taller, que vale el 30 %, sacaste 5; en el examen, que vale el 70 %, sacaste 3. Pon los aportes y la nota final.', { slots: [{ x: 66, y: 46, w: 80, et: 'taller' }, { x: 170, y: 46, w: 80, et: 'examen' }, { x: 274, y: 46, w: 80, et: 'nota' }], fichas: ['1.5', '2.1', '3.6', '4.0', '3.0'], meta: ['1.5', '2.1', '3.6'], alto: 96, pista: 'Multiplica cada nota por su peso y después suma los aportes.' }, '$0.3 \\cdot 5 = 1.5$, $0.7 \\cdot 3 = 2.1$ y $1.5 + 2.1 = 3.6$.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Cuatro amigos tienen en promedio 10 años. Llega uno más, y ahora el promedio es 11. Mueve su edad.', { dib: (v, K) => barras({ vals: [10, 10, 10, 10, v.e], hi: 20, st: 5, rot: ['10', '10', '10', '10', '?'], on: 4, lin: (40 + v.e) / 5 }, K), v: { e: 12 }, metas: { e: 15 }, alto: 195, manijas: [manija('e', 4, 5, 20, 1)],
        lee: v => `$\\tfrac{40 + ${v.e}}{5} = ${N((40 + v.e) / 5)}$`, dice: () => 'Cinco personas con promedio 11 suman 55.' }, 'Antes sumaban 40; ahora deben sumar 55: tiene 15.')],
  ], 'Promedio reparte, mediana parte en dos, moda repite; y los extremos jalan.');

  xpLec('icf-ma-datos-3', [
    ['El eje que engaña',
      xpMira('dibujo', 'Una gráfica también puede engañar: si el eje **no empieza en cero**, la diferencia se ve mucho más grande de lo que es.', { dib: barras, v: { vals: [52, 54], lo: 50, hi: 55, st: 1, rot: ['A: 52', 'B: 54'], on: 1, nota: '' }, alto: 195 }, [
        ['Mira estas dos barras: la segunda parece el doble de la primera.', {}],
        ['Pero fíjate dónde arranca el eje: en 50, no en cero.', { nota: 'desde 50' }],
        ['Si lo dibujamos desde cero, las dos barras casi miden lo mismo.', { lo: 0, hi: 60, st: 20, nota: 'desde 0' }],
        ['Con los números se ve claro: B tiene apenas 2 más que 52, cerca de un 4 %.', { nota: '+4 %' }, '$\\tfrac{2}{52} \\approx 4\\,\\%$'],
        ['Así que no te dejes llevar por las alturas: fíjate en los números.', { nota: '' }],
      ], 'Antes de comparar barras, mira dónde empieza el eje.'),
      xpHaz('dibujo', 'La tienda A vendió 30 y la B, 36. Baja el piso del eje hasta que el dibujo deje de engañar.', { dib: (v, K) => barras({ vals: [30, 36], lo: v.p, hi: 40, st: (40 - v.p) / 4, rot: ['A: 30', 'B: 36'], on: 1 }, K), v: { p: 24 }, metas: { p: 0 }, alto: 240, manijas: [{ k: 'p', min: 0, max: 24, paso: 4, et: 'piso del eje' }],
        lee: v => `$\\text{B parece } ${N((36 - v.p) / (30 - v.p))} \\text{ veces A}$`, dice: v => (v.p ? 'Todavía se corta la parte de abajo de las barras.' : 'Ahora se ven completas.') }, 'Desde 0, B es 1.2 veces A: un 20 % más.')],
    ['Grupos de distinto tamaño',
      xpMira('dibujo', 'Cuando los grupos tienen distinto tamaño, contar no basta: hay que comparar **porcentajes**.', { dib: barras, v: { vals: [30, 40], hi: 100, st: 25, rot: ['A: 30', 'B: 40'], on: -1, nota: '' }, alto: 195 }, [
        ['En el curso A aprobaron 30 y en el B, 40. A primera vista, parece que gana el segundo.', {}],
        ['Pero el curso A tiene 50 estudiantes, y el B tiene 80.', { vals: [50, 80], rot: ['A: 50', 'B: 80'] }],
        ['De los 50 de A aprobaron 30, o sea, el 60 %.', { vals: [60, 80], rot: ['A: 60 %', 'B: 80 estudiantes'], on: 0 }, '$\\tfrac{30}{50} = 60\\,\\%$'],
        ['En el otro curso aprobaron 40 de 80, que es el 50 %. Al final gana el curso más pequeño.', { vals: [60, 50], rot: ['A: 60 %', 'B: 50 %'], on: 1 }, '$\\tfrac{40}{80} = 50\\,\\%$'],
        ['Tener más personas no significa tener una mayor proporción.', { on: -1 }],
      ], 'Cada cantidad se divide entre el total de su propio grupo.'),
      xpHaz('fichas', 'El equipo rojo ganó 12 de sus 20 partidos y el azul, 15 de 30. Pon el porcentaje de cada uno.', { slots: [{ x: 110, y: 46, w: 90, et: 'rojo' }, { x: 230, y: 46, w: 90, et: 'azul' }], fichas: ['60 %', '50 %', '12 %', '15 %', '24 %'], meta: ['60 %', '50 %'], alto: 96, pista: 'Divide 12 entre 20 y 15 entre 30.' }, 'El rojo tiene menos triunfos, pero mayor proporción.')],
    ['La muestra',
      xpMira('dibujo', 'Casi nunca se le pregunta a todo el mundo: se toma una **muestra**, y esa muestra sirve si se parece a todos.', { dib: barrios, v: { p: 0, g: 0, s: 0, q: 0, w: 0 }, alto: 224 }, [
        ['Aquí la población, es decir, todos los que nos interesan, es el pueblo entero.', { p: 1 }],
        ['Si preguntamos en el gimnasio, todos hacen deporte. La respuesta sale cargada.', { g: 1 }],
        ['Con un sorteo en todos los barrios, cualquiera del pueblo puede salir. Esa sí sirve.', { g: 0, s: 1 }],
        ['Y cuando responde solo quien quiere llamar, llaman los interesados, y otra vez se carga.', { s: 0, q: 1 }],
        ['Y recuerda: lo que concluyas solo vale para el grupo del que salió la muestra.', { q: 0, s: 1, w: 1 }],
      ], 'Sirve si cualquiera de la población podía salir.'),
      xpHaz('hoja', 'Un colegio quiere saber qué música prefieren sus estudiantes. Subraya la muestra que sirve.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Los de la banda de rock.'], ['Cinco de cada curso, por sorteo.'], ['Los que fueron al concierto.']], pista: 'En esa algunos estudiantes nunca podrían salir.' }, 'Con sorteo en cada curso, todos pueden salir.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una panadería encuestó a 100 de sus clientes, y 70 dijeron que comen pan a diario. **Tacha** las dos conclusiones que no valen.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [0, 2], paras: [['El 70 % del país come pan a diario.'], ['30 de los encuestados no comen pan a diario.'], ['Comen pan porque es barato.']], pista: 'Alguna de las tachadas sale directo de los números.' }, 'Los clientes no son el país, y nadie preguntó por qué.')],
  ], 'Eje desde cero, porcentajes para comparar y muestras donde cualquiera pueda salir.');
}
;
//#archivo js/explora-icf-ma-pasos.js
// Preicfes · Matemáticas, mundo 1 «Datos y Gráficas», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero (tabla de doble entrada, qué es un porcentaje, sumar y repartir, población y muestra), sube hasta lo más
// difícil y termina mostrando cómo lo pregunta el examen, con sus trampas. Ejemplos propios, distintos de los ejercicios.
{
  // Cuadrícula de 100: las primeras k casillas pintadas.
  const cien = (v, K) => {
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(96 + (i % 10) * 14, 8 + Math.floor(i / 10) * 14, 12, 12, i < Math.round(v.k) ? 'fA' : 'fc', 2);
    return h + K.t(252, 74, `${Math.round(v.k)} %`, 'b ta', 'start') + K.t(252, 96, v.t || '', 's tm', 'start');
  };
  // Línea de tres meses, de 0 a 40.
  const LX = i => 100 + i * 90, LY = y => 170 - y / 40 * 136;
  const linea = (v, K) => {
    let h = '';
    for (let k = 0; k <= 40; k += 10) h += K.l(60, LY(k), 320, LY(k), 'ls') + K.t(52, LY(k) + 4, k, 's tm', 'end');
    const P = [v.a, v.b, v.c].map((y, i) => [LX(i), LY(y)]);
    h += K.pl(P, 'la gr') + P.map((q, i) => K.c(q[0], q[1], i ? 5 : 7, i ? 'fA' : 'fG')).join('');
    return h + ['ene', 'feb', 'mar'].map((m, i) => K.t(LX(i), 190, m, 's tm')).join('') + (v.nota ? K.t(190, 20, v.nota, 'tg') : '');
  };
  // Panes de cada amigo, en pilas; `lin` marca el nivel parejo.
  const pilas = (v, K) => {
    let h = '';
    v.vals.forEach((n, i) => {
      const x = 100 + i * 70;
      for (let j = 0; j < n; j++) h += K.c(x, 150 - j * 22, 9, 'fA');
      h += K.t(x, 176, v.rot[i], 's tm');
    });
    return h + (v.lin ? K.l(70, 150 - (v.lin - 0.5) * 22, 270, 150 - (v.lin - 0.5) * 22, 'lg d') : '') + K.t(170, 22, v.t || '', 'ta');
  };
  // La olla (población) y la cucharada (muestra): m = 1 revuelta, m = 2 solo el fondo.
  const MUESTRA = { 1: [2, 9, 15, 21, 27, 34, 38], 2: [30, 31, 32, 33, 34, 35, 36] };
  const olla = (v, K) => {
    let h = K.r(36, 34, 268, 112, 'fc', 14);
    for (let i = 0; i < 40; i++) {
      const x = 56 + (i % 10) * 25.5, y = 54 + Math.floor(i / 10) * 25;
      h += K.c(x, y, 7, i >= 30 || i % 3 === 0 ? 'fG' : 'fA');
      if ((MUESTRA[v.m] || []).includes(i)) h += K.c(x, y, 11, 'fn');
    }
    return h + K.t(170, 24, v.t || 'la olla entera', 's tm') + K.t(170, 168, v.lab || '', 'ta');
  };

  // La figura de cada problema de «Así lo pregunta el examen» (escena hoja, lienzo de 340 × 150): los datos del enunciado.
  // Barras con su eje y su dato encima; `on` resalta barras y `lin` traza niveles ([valor, clase]) de los que habla un momento.
  const FB = 126, FH = 100;
  const figBarras = (K, o) => {
    const n = o.vals.length, w = 240 / n, Y = x => FB - x / o.hi * FH;
    let h = '';
    for (let k = 0; k <= o.hi; k += o.st) h += K.l(70, Y(k), 320, Y(k), k ? 'ls' : 'lm') + K.t(62, Y(k) + 4, k, 's tm', 'end');
    o.vals.forEach((x, i) => {
      const cx = 80 + (i + 0.5) * w;
      h += K.r(cx - w / 2 + 12, Math.min(Y(x), FB - 2), w - 24, Math.max(2, FB - Y(x)), (o.on || []).includes(i) ? 'fA' : 'fa', 3);
      // Con niveles trazados, el dato va dentro de su barra (si cabe) para que la línea no lo tache.
      h += K.t(cx, FB + 16, o.rot[i], 's') + K.t(cx, o.lin && FB - Y(x) >= 20 ? Y(x) + 15 : Math.min(Y(x), FB - 2) - 6, x, 's tm');
    });
    (o.lin || []).forEach(([y, c]) => { h += K.l(70, Y(y), 320, Y(y), `${c} d`) + K.t(324, Y(y) + 4, y, `s t${c.slice(1)}`, 'start'); });
    return h + (o.nota ? K.t(195, 14, o.nota, 's tg') : '');
  };
  const helados = (K, n) => figBarras(K, { vals: [30, 45, 36], rot: ['abril', 'mayo', 'junio'], hi: 50, st: 10,
    ...([{}, { on: [0, 1], nota: 'subieron 15 helados' }, { on: [1, 2], nota: 'lo de antes: 45' }, { on: [1], nota: 'la más alta: mayo' }, { on: [0, 1], nota: '15 sobre 30' }][n] || {}) });
  const goles = (K, n) => figBarras(K, { vals: [2, 0, 3, 0, 5], rot: ['1.º', '2.º', '3.º', '4.º', '5.º'], hi: 6, st: 2,
    ...([{ nota: 'goles en cada partido' }, { lin: [[2, 'lg']], nota: '10 ÷ 5 = 2 por partido' }, { lin: [[2, 'lg'], [3, 'lo']], nota: 'Luis dice más de 3; el promedio es 2' }, { on: [0, 2, 4], nota: 'A reparte solo entre 3 partidos' }, { on: [1, 3], nota: 'el 0 es la moda, otra medida' }][n] || {}) });
  // El municipio y la tienda de bicicletas: quién podía salir en la muestra. n = 1 la tienda, 2 un sorteo en todo el
  // municipio, 3 solo los que no usan bicicleta.
  const SORTEO = [2, 9, 15, 20, 27, 31, 38, 44, 49, 56];
  const pueblo = (K, n) => {
    let h = K.r(10, 22, 214, 118, 'fc', 10) + K.t(117, 15, n === 2 ? 'sorteo en todo el municipio' : 'el municipio', `s ${n === 2 ? 'tg' : 'tm'}`);
    for (let i = 0; i < 60; i++) {
      const x = 26 + (i % 12) * 16.5, y = 38 + Math.floor(i / 12) * 22, bici = (i * 5) % 9 < 2;
      h += K.c(x, y, 5, bici ? 'fG' : 'fc') + ((n === 2 && SORTEO.includes(i)) || (n === 3 && !bici && i % 3 === 0) ? K.c(x, y, 8.5, 'fn') : '');
    }
    h += K.r(240, 22, 90, 118, 'fc', 10) + K.t(285, 15, 'la tienda', `s ${n === 1 ? 'tg' : 'tm'}`);
    for (let j = 0; j < 16; j++) h += K.c(256 + (j % 4) * 19, 44 + Math.floor(j / 4) * 24, 5, j === 9 ? 'fc' : 'fG');
    if (n === 1) h += [[236, 18, 334, 18], [334, 18, 334, 144], [334, 144, 236, 144], [236, 144, 236, 18]].map(([a, b, c, d]) => K.l(a, b, c, d, 'lg d')).join('');
    return h + K.c(20, 158, 5, 'fG') + K.t(30, 162, 'usa bicicleta', 's', 'start') + K.c(132, 158, 5, 'fc') + K.t(142, 162, 'no usa', 's', 'start') + K.t(285, 162, '120 encuestados', 's tm');
  };
  // La ciudad y sus trabajadores, por lugar de trabajo; los encuestados salen de un solo lugar.
  const ciudad = K => ['banco', 'fábrica', 'comercio', 'campo'].map((et, b) => {
    let h = K.r(10 + b * 82, 24, 76, 100, 'fc', 8) + K.t(48 + b * 82, 16, et, 's tm');
    for (let i = 0; i < 12; i++) h += K.c(25 + b * 82 + (i % 3) * 23, 42 + Math.floor(i / 3) * 22, 5, 'fa') + (b === 0 ? K.c(25 + (i % 3) * 23, 42 + Math.floor(i / 3) * 22, 8.5, 'fn') : '');
    return h;
  }).join('') + K.t(48, 142, 'encuestados', 's tg') + K.t(212, 142, 'trabajadores de la ciudad', 's tm');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Una tabla de ventas: una banda recorre la fila y otra la columna; donde se cruzan está el dato.
  const ventas = (v, K) => {
    const X = c => 130 + 70 * c, Y = f => 66 + 42 * f, datos = [[12, 8, 5], [9, 14, 6]];
    let h = '';
    ['mango', 'piña', 'uva'].forEach((n, c) => { h += K.c(X(c), 14, 7, ['fG', 'fa', 'ff'][c]) + K.t(X(c), 38, n, 's'); });
    ['lunes', 'martes'].forEach((n, f) => { h += K.t(20, Y(f) + 4, n, 's', 'start'); [0, 1, 2].forEach(c => { h += K.f(v.t, K.r(X(c) - 32, Y(f) - 18, 64, 36, 'fc', 7)); }); });
    h += K.f(v.fh, K.r(14, Y(v.fr) - 19, 320, 38, 'fg', 9)) + K.f(v.ch, K.r(X(v.cc) - 33, 28, 66, 94 + 28 * clip(v.s), 'fa', 9));
    datos.forEach((l, f) => l.forEach((d, c) => { h += K.f(v.n, K.t(X(c), Y(f) + 6, d, 'b')); }));
    h += K.f(2 * v.k - 1, `<rect class="xl lo gr xv-late" x="${X(1) - 27}" y="${Y(1) - 15}" width="54" height="30" rx="7"/>` + K.t(170, 160, 'martes + piña: 14', 'to'));
    h += K.f(2 * v.s - 1, VV.flecha(X(0), 128, X(0), 150, 'la', { fluye: true }) + K.t(X(0), 174, '21', 'B ta') + K.t(236, 170, '12 + 9 = 21', 'b ta'));
    return h + K.f(v.fh * (1 - v.ch), K.t(170, 160, 'una fila: un día', 'tg')) + K.f(v.ch * (1 - v.fh) * (1 - 2 * v.s), K.t(200, 160, 'una columna: una fruta', 'ta'));
  };
  // Dos cursos de distinto tamaño sobre una balanza: el punto de apoyo que la nivela es el promedio de todos.
  const balancin = (v, K) => {
    const X = m => 60 + (m - 3) * 220, ap = X(v.fx), caida = v.f * (v.fx - 3.25) * 0.5, Y = x => 150 + caida * (ap - x);
    let h = K.l(60, Y(60), 280, Y(280), 'gr') + K.f(v.f, K.p([[ap, 151], [ap - 12, 172], [ap + 12, 172]], 'fg') + K.t(ap, 190, v.fx > 3.375 ? '3.5' : '3.25', 'tg'));
    let b = '', a = '';
    for (let i = 0; i < 30; i++) b += K.c(60 + (i % 6 - 2.5) * 11, Y(60) - 9 - Math.floor(i / 6) * 11, 4.5, 'fG');
    for (let i = 0; i < 10; i++) a += K.c(280 + (i % 5 - 2) * 11, Y(280) - 9 - Math.floor(i / 5) * 11, 4.5, 'fA');
    h += K.f(v.g, a + b + K.t(280, 84, '10 de 4.0', 's ta') + K.t(60, 76, '30 de 3.0', 's tg'));
    h += K.f(1 - v.f, K.t(60, 190, '3.0', 's tm') + K.t(280, 190, '4.0', 's tm'));
    h += K.f(v.a, VV.chip(278, 54, '40 puntos', 'fa')) + K.f(v.b, VV.chip(62, 46, '90 puntos', 'fg') + K.t(170, 24, '40 + 90 = 130', 'b'));
    h += K.f(v.f * clip((v.fx - 3.4) * 12), K.t(ap, 214, 'con 3.5 se inclina', 'tf'));
    h += K.f(clip((3.35 - v.fx) * 10), K.t(170, 214, '130 ÷ 40 = 3.25: nivelada', 'to'));
    return h + K.f(v.w, `<ellipse class="xl lg d gr" cx="60" cy="${K.n(Y(60) - 31)}" rx="46" ry="38"/>` + K.t(150, 104, 'pesa más', 's tg'));
  };
  // La muestra de 50 hogares y el pueblo de 2 000 (cada casita son 50): el porcentaje pasa de una al otro.
  const perros = (v, K) => {
    let h = '';
    for (let i = 0; i < 50; i++) h += K.c(24 + 13 * (i % 10), 44 + 13 * Math.floor(i / 10), 5, (i * 7) % 50 < Math.round(v.k) ? 'fG' : 'fc');
    h = K.f(v.s, h + K.t(82, 26, 'muestra: 50 hogares', 's') + K.t(82, 130, `${Math.round(v.k)} con perro`, 's tg'));
    let p = '';
    for (let i = 0; i < 40; i++) { const x = 192 + 17 * (i % 8), y = 42 + 15 * Math.floor(i / 8); p += K.p([[x, y + 5], [x + 6, y], [x + 12, y + 5], [x + 12, y + 12], [x, y + 12]], (i * 7) % 40 < Math.round(v.pop * 40) ? 'fG' : 'fc'); }
    h += K.f(v.s, p + K.t(259, 26, 'pueblo: 2 000', 's') + K.t(259, 130, 'cada casita: 50', 's tm'));
    h += K.f(v.fl, VV.flecha(155, 70, 184, 70, 'lg gr', { fluye: true }));
    h += K.f(v.pc, VV.num(82, 164, '30 %', '', 'tg')) + K.f(v.e, VV.num(259, 164, `${v.ap > 0.5 ? '≈ ' : ''}600`, '', 'ta') + K.t(259, 184, 'hogares', 's tm'));
    h += K.f(v.fl * (1 - v.e), K.t(170, 164, '→', 'b tg'));
    return h + K.f(v.n, K.t(170, 208, '¿por qué tienen perro? nadie preguntó', 's tf'));
  };

  xpAmplia('icf-ma-datos-1', {
    conecta: 'icf-ma-proporcion-2',
    desde: [
      ['Desde cero: leer una tabla',
        xpMira('dibujo', 'Antes de las gráficas, la **tabla**. Una tabla de doble entrada guarda cada dato donde se cruzan una **fila** y una **columna**.', { dib: ventas, v: { t: 0, n: 0, fr: 0, fh: 0, cc: 0, ch: 0, k: 0, s: 0 }, alto: 186 }, [
          ['En «Porcentajes y cambios» comparaste cantidades. Ahora vienen ordenadas en una tabla.', { t: 1 }],
          ['Una tabla es como un casillero: cada dato vive en su fila y en su columna.', { n: 1 }],
          ['Las filas van de lado a lado. Aquí cada fila es un día de ventas.', { fh: 1 }],
          ['Las columnas van de arriba abajo. Aquí cada columna es una fruta.', { fh: 0, ch: 1, cc: 1 }],
          ['¿Cuánta piña se vendió el martes? Se cruza la fila martes con la columna piña: 14.', { fh: 1, fr: 1, k: 1 }],
          ['Para el total de mango se suma toda su columna.', { fh: 0, k: 0, cc: 0, s: 1 }, '$12 + 9 = 21$'],
        ], 'Un dato de la tabla está donde se cruzan su fila y su columna.'),
        xpHaz('rejilla', 'Esta tabla dice qué deporte prefiere cada grado. Toca la casilla de los estudiantes de **7.°** que prefieren **voleibol**.', { f: 2, c: 3, filas: ['6.°', '7.°'], cols: ['fútbol', 'básquet', 'voleibol'], celda: i => String([15, 9, 6, 11, 7, 12][i]), unoAUno: true, meta: [5] }, 'Fila 7.°, columna voleibol: son 12.')],
      ['Desde cero: qué es un porcentaje',
        xpMira('dibujo', '«Por ciento» quiere decir **de cada cien**. Piensa en una cuadrícula de 100 casillas: el porcentaje dice cuántas están pintadas.', { dib: cien, v: { k: 0, t: '' }, alto: 160 }, [
          ['Aquí hay 100 casillas, y ninguna está pintada todavía: el 0 %.', {}],
          ['Si pintas 25 de las 100, pintaste el 25 %.', { k: 25 }],
          ['La mitad de la cuadrícula son 50 casillas: el 50 %.', { k: 50 }],
          ['Todo pintado es el 100 %: el total completo, sin que falte nada.', { k: 100, t: 'el total' }],
          ['Si el total no es 100, se compara igual: 10 de 20 también es la mitad.', { k: 50, t: '10 de 20' }, '$\\tfrac{10}{20} = \\tfrac{50}{100} = 50\\,\\%$'],
        ], 'Un porcentaje dice cuántos hay de cada 100.'),
        xpHaz('dibujo', 'En un salón de **20** estudiantes, **6** usan gafas. Pinta en la cuadrícula el porcentaje que representan.', { dib: cien, v: { k: 0 }, metas: { k: 30 }, alto: 210, manijas: [{ k: 'k', min: 0, max: 100, paso: 5, et: 'casillas pintadas' }],
          lee: v => `$${v.k}\\,\\%$`, dice: () => '20 estudiantes son el total: ¿cuántos serían de cada 100?' }, '6 de 20 es lo mismo que 30 de 100: el 30 %.')],
    ],
    despues: [
      ['Más difícil: la forma y el punto de partida',
        xpMira('dibujo', 'En el examen te dan una tabla y varias gráficas. Varias tienen la **forma** correcta; solo una **arranca** donde debe.', { dib: linea, v: { a: 20, b: 35, c: 30, nota: '' }, alto: 200 }, [
          ['La tabla dice: 20 en enero, 35 en febrero y 30 en marzo.', { nota: '20, 35, 30' }],
          ['Esta otra gráfica también sube y luego baja, como la tabla. Pero empieza en 30.', { a: 30, nota: 'empieza en 30' }],
          ['La forma engaña: siempre se revisa el primer punto contra la tabla.', {}],
          ['Luego se mira el tipo de cambio: sube 15 y después baja 5.', { a: 20, nota: '+15 y −5' }],
          ['Y al final, el valor de llegada: 30 en marzo. Ahora sí coincide todo.', { nota: 'coincide' }],
        ], 'Revisa punto de partida, tipo de cambio y valor final.'),
        xpHaz('dibujo', 'La tabla dice **15**, **30** y **25**. La gráfica ya tiene la forma, pero el punto de enero está mal. Arrástralo.', { dib: linea, v: { a: 25, b: 30, c: 25 }, metas: { a: 15 }, alto: 200,
          manijas: [{ k: 'a', min: 0, max: 40, paso: 5, r: 10, en: v => [LX(0), LY(v.a)], de: (x, y) => (170 - y) / 136 * 40 }],
          lee: v => `$\\text{enero} = ${v.a}$`, dice: v => (v.a === 15 ? 'Ahora arranca donde dice la tabla.' : `Enero está en ${v.a}; mira la tabla.`) }, 'Enero en 15: sube 15 y baja 5, como la tabla.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se vendieron 30 helados en abril, 45 en mayo y 36 en junio. ¿Cuál afirmación es **correcta**?', { figura: { alto: 150, alt: 'Barras de helados vendidos: abril 30, mayo 45 y junio 36.', dib: helados }, letras: ['A', 'B', 'C', 'D'], paras: [['De abril a mayo las ventas subieron el 15 %.'], ['De abril a mayo las ventas subieron el 50 %.'], ['De mayo a junio bajaron el 25 %, porque 9 es la cuarta parte de 36.'], ['Junio fue el mes de más ventas.']] }, [
        ['Primero se lee qué pide: un cambio en porcentaje, comparado con lo de antes.', {}],
        ['A confunde unidades con porcentaje: subieron 15 helados, no el 15 %.', { luz: [0], nota: { 0: 'unidades' }, fig: 1 }],
        ['C divide entre 36, lo de después. Lo de antes era 45: bajó el 20 %.', { luz: [2], nota: { 2: 'base mala' }, fig: 2 }],
        ['D no cuadra con la tabla: mayo, con 45, vendió más que junio.', { luz: [3], nota: { 3: 'mal leída' }, fig: 3 }],
        ['B: subieron 15 sobre 30, la mitad. Es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 4 }, '$\\tfrac{15}{30} = 50\\,\\%$'],
      ], 'Haz tu propia cuenta y compara cada opción con ella.'),
      xpHaz('hoja', 'Un parque recibió 80 visitantes el sábado y 60 el domingo. Subraya la afirmación **correcta**.', { modo: 'toca', figura: { alto: 150, alt: 'Barras de visitantes del parque: sábado 80 y domingo 60.', dib: K => figBarras(K, { vals: [80, 60], rot: ['sábado', 'domingo'], hi: 100, st: 20 }) }, letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['El domingo llegaron un 20 % menos.'], ['Bajaron un 33 %, porque 20 es la tercera parte de 60.'], ['Bajaron un 25 %.'], ['El domingo llegaron más visitantes.']], pista: 'Compara lo que bajó con lo que había antes del cambio, no con lo de después.' }, 'Bajaron 20 sobre 80: el 25 %.')],
    cierre: 'Fila y columna para leer, escala para medir y el cambio siempre sobre lo de antes.',
  });

  xpAmplia('icf-ma-datos-2', {
    conecta: 'icf-ma-datos-1',
    desde: [
      ['Desde cero: juntar y repartir',
        xpMira('dibujo', 'Para el promedio solo hacen falta dos acciones de todos los días: **juntar** (sumar) y **repartir parejo** (dividir).', { dib: pilas, v: { vals: [5, 1, 3], rot: ['Ana', 'Bo', 'Cata'], lin: 0, t: '' }, alto: 190 }, [
          ['En la lección de tablas y gráficas viste que cada barra guarda un número.', {}],
          ['Cada número de una lista se llama dato. Aquí hay tres: 5, 1 y 3 panes.', { t: '5, 1 y 3' }],
          ['Juntar es sumar: entre los tres tienen 9 panes.', { t: '9 panes' }, '$5 + 1 + 3 = 9$'],
          ['Repartir parejo es dividir entre cuántos son: 9 entre 3 da 3.', { lin: 3 }, '$9 \\div 3 = 3$'],
          ['Ana le pasa dos panes a Bo, y los tres quedan con 3.', { vals: [3, 3, 3], lin: 3, t: 'promedio: 3' }],
        ], 'El promedio es lo que tendría cada uno si todo se repartiera parejo.'),
        xpHaz('fichas', 'Cuatro hermanos tienen 2, 6, 3 y 5 dulces. Pon cuánto **suman** y lo que le toca a **cada uno** si se reparten parejo.', { slots: [{ x: 110, y: 46, w: 90, et: 'suman' }, { x: 230, y: 46, w: 90, et: 'a cada uno' }], fichas: ['16', '4', '12', '3', '8'], meta: ['16', '4'], alto: 96, pista: 'Primero junta todo; después divide entre los cuatro hermanos.' }, '$2 + 6 + 3 + 5 = 16$ y $16 \\div 4 = 4$.')],
    ],
    despues: [
      ['Más difícil: juntar dos grupos',
        xpMira('dibujo', 'Cuando se juntan dos grupos de distinto tamaño, el promedio de los dos **no** es el punto medio de sus promedios.', { dib: balancin, v: { g: 0, f: 0, fx: 3.5, a: 0, b: 0, w: 0 }, alto: 226 }, [
          ['Un curso de 10 estudiantes promedia 4.0 y otro de 30 promedia 3.0.', { g: 1 }],
          ['La tentación es promediar 4.0 y 3.0 y decir 3.5. Es una trampa.', { f: 1 }],
          ['Primero los puntos de cada curso: 10 por 4.0 son 40.', { a: 1 }, '$10 \\cdot 4.0 = 40$'],
          ['Y 30 por 3.0 son 90. Entre los dos cursos suman 130.', { b: 1 }, '$40 + 90 = 130$'],
          ['Ahora se reparte entre los 40 estudiantes: 3.25.', { fx: 3.25 }, '$130 \\div 40 = 3.25$'],
          ['El curso grande pesa más; por eso el promedio queda cerca de su 3.0.', { w: 1 }],
        ], 'Para juntar grupos, suma los totales y divide entre todas las personas.'),
        xpHaz('fichas', 'Un grupo de 20 personas promedia 60 kg y otro de 5 promedia 80 kg. Pon el total de kilos y el promedio de las 25.', { slots: [{ x: 110, y: 46, w: 90, et: 'total (kg)' }, { x: 230, y: 46, w: 90, et: 'promedio' }], fichas: ['1600', '64', '70', '140', '320'], meta: ['1600', '64'], alto: 96, pista: 'No promedies 60 y 80: los grupos tienen distinta cantidad de personas.' }, '$1\\,200 + 400 = 1\\,600$ y $1\\,600 \\div 25 = 64$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un equipo hizo 2, 0, 3, 0 y 5 goles en cinco partidos. Luis afirma que su promedio es **más de 3** goles por partido. ¿Tiene razón?', { figura: { alto: 150, alt: 'Barras de goles en cinco partidos: 2, 0, 3, 0 y 5.', dib: goles }, letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 2 + 3 + 5 = 10, y 10 entre los 3 partidos con gol da más de 3.'], ['Sí, porque el dato mayor es 5 y el promedio se acerca al mayor.'], ['No, porque los 10 goles se reparten entre los 5 partidos: 2 por partido.'], ['No, porque la moda es 0, y ese es el promedio.']] }, [
        ['Antes de leer los porqués, haz tu cuenta: 10 goles entre 5 partidos.', { fig: 1 }, '$10 \\div 5 = 2$'],
        ['Con 2 ya sabes que Luis no tiene razón: las dos del Sí caen.', { luz: [0, 1], nota: { 0: 'es No', 1: 'es No' }, fig: 2 }],
        ['A divide entre 3, pero los partidos en cero también cuentan. Promedio mal dividido.', { luz: [0], nota: { 0: 'mal dividido' }, fig: 3 }],
        ['D dice No, pero con otra medida: la moda es el dato que más se repite.', { luz: [3], nota: { 3: 'otra medida' }, fig: 4 }],
        ['C dice No y además hace la cuenta completa. Es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 1 }],
      ], 'Decide el Sí o el No con tu cuenta y luego revisa los porqués.'),
      xpHaz('hoja', 'Cuatro primos tienen 8, 9, 9 y 30 años. Ana dice que la mediana los describe mejor que el promedio. ¿Tiene razón? Subraya la respuesta.', { modo: 'toca', figura: { alto: 150, alt: 'Barras de las edades de los cuatro primos: 8, 9, 9 y 30 años.', dib: K => figBarras(K, { vals: [8, 9, 9, 30], rot: ['1.º', '2.º', '3.º', '4.º'], hi: 40, st: 10, nota: 'edad de cada primo' }) }, letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['No, porque el promedio siempre es la mejor medida.'], ['Sí: la mediana es 9 y casi todos están cerca de 9; el 30 jala el promedio a 14.'], ['Sí, porque la mediana es 14.'], ['No, porque el promedio es 9.']], pista: 'Calcula las dos medidas y mira cuál queda cerca de la mayoría de los primos.' }, 'Mediana 9, promedio $56 \\div 4 = 14$: el 30 jala el promedio.')],
    cierre: 'Promedio: todo entre cuántos son, contando los ceros. Mediana: el centro. Grupos: se juntan los totales.',
  });

  xpAmplia('icf-ma-datos-3', {
    conecta: 'icf-ma-datos-2',
    desde: [
      ['Desde cero: población y muestra',
        xpMira('dibujo', 'Para saber algo de muchos no hace falta preguntarles a todos. Piensa en cómo pruebas una **sopa**.', { dib: olla, v: { m: 0, lab: '' }, alto: 180 }, [
          ['En la lección de promedios viste que un dato extremo puede jalar el resultado.', {}],
          ['Para probar una sopa no te la tomas toda: pruebas una cucharada.', {}],
          ['La olla entera es la población: todos aquellos sobre los que quieres saber algo.', { lab: 'población: la olla' }],
          ['La cucharada es la muestra: los pocos que sí se miran.', { m: 1, lab: 'muestra: la cucharada' }],
          ['Si la sopa está revuelta, la cucharada sabe como toda la olla.', { m: 1, lab: 'revuelta: representa' }],
          ['Si solo pruebas el fondo, donde quedó la sal, la cucharada engaña: muestra sesgada.', { m: 2, lab: 'solo el fondo: sesgada' }],
        ], 'Población: todos. Muestra: los que se miran. Sirve si se parece a todos.'),
        xpHaz('hoja', 'Se quiere saber cuántas horas duermen los estudiantes de un colegio, y se encuesta a 30. Subraya cuál es la **población**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Los 30 estudiantes encuestados.'], ['Todos los estudiantes del colegio.'], ['Las horas que duerme cada uno.']], pista: 'Los encuestados son la cucharada. ¿Cuál es la olla entera?' }, 'La población es todo el colegio; los 30 son la muestra.')],
    ],
    despues: [
      ['Más difícil: lo que sí se concluye',
        xpMira('dibujo', 'De una buena muestra se puede **estimar** cuántos hay en toda la población, pasando el porcentaje.', { dib: perros, v: { s: 0, k: 0, pc: 0, fl: 0, pop: 0, e: 0, ap: 0, n: 0 }, alto: 218 }, [
          ['Un pueblo tiene 2 000 hogares. Por sorteo se visitan 50, y 15 tienen perro.', { s: 1, k: 15 }],
          ['En la muestra, 15 de 50 son el 30 %.', { pc: 1 }, '$\\tfrac{15}{50} = 30\\,\\%$'],
          ['Como la muestra fue por sorteo, se espera algo parecido en todo el pueblo.', { fl: 1 }],
          ['El 30 % de 2 000 son unos 600 hogares con perro.', { pop: 0.3, e: 1 }, '$0.3 \\cdot 2\\,000 = 600$'],
          ['Es una estimación: dice cerca de 600, no exactamente 600.', { ap: 1 }],
          ['Y no dice por qué tienen perro: eso nadie lo preguntó.', { n: 1 }],
        ], 'De una buena muestra se pasa el porcentaje a la población, como estimación.'),
        xpHaz('fichas', 'Una ciudad tiene 30 000 jóvenes. Se sortean 200 y 50 montan bicicleta a diario. Pon el porcentaje y cuántos jóvenes se estiman.', { slots: [{ x: 110, y: 46, w: 90, et: 'porcentaje' }, { x: 230, y: 46, w: 90, et: 'en la ciudad' }], fichas: ['25 %', '7 500', '50 %', '15 000', '250'], meta: ['25 %', '7 500'], alto: 96, pista: 'Halla qué parte de los 200 son los 50 y saca esa misma parte de 30 000.' }, '$\\tfrac{50}{200} = 25\\,\\%$ y el 25 % de 30 000 es 7 500.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', '¿La gente de un municipio quiere una ciclovía? Se preguntó a 120 personas en una tienda de bicicletas. ¿Por qué eso no sirve para todo el municipio?', { figura: { alto: 172, alt: 'El municipio, con pocos que usan bicicleta, y la tienda, donde casi todos la usan.', dib: pueblo }, letras: ['A', 'B', 'C', 'D'], paras: [['Porque 120 personas son muy pocas para cualquier encuesta.'], ['Porque en esa tienda casi todos usan bicicleta y es de esperar que quieran la ciclovía.'], ['Porque debieron preguntar solo a quienes no tienen bicicleta.'], ['Porque una ciclovía cuesta mucho dinero.']] }, [
        ['La pregunta no es si la ciclovía es buena: es por qué falla la muestra.', {}],
        ['D puede ser cierto, pero no habla de la muestra. Queda fuera de la pregunta.', { luz: [3], nota: { 3: 'fuera' } }],
        ['A culpa al tamaño. Pocas personas bien sorteadas sí pueden servir.', { luz: [0], nota: { 0: 'tamaño' }, fig: 2 }],
        ['C propone otro grupo cargado: cambia un sesgo por otro.', { luz: [2], nota: { 2: 'otro sesgo' }, fig: 3 }],
        ['B señala quiénes quedaron dentro: gente que ya usa bicicleta. Es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 1 }],
      ], 'Una muestra falla cuando solo deja entrar a un tipo de personas.'),
      xpHaz('hoja', 'Para saber cuánto gastan en almuerzo los trabajadores de una ciudad, se preguntó a 300 empleados de un banco. ¿Por qué no representa? Subraya.', { modo: 'toca', figura: { alto: 150, alt: 'Trabajadores de la ciudad en cuatro lugares; los encuestados son todos del banco.', dib: ciudad }, letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Porque se debió preguntar a 3 000 personas.'], ['Porque los empleados de un banco no se parecen a todos los trabajadores en lo que ganan y gastan.'], ['Porque el almuerzo cambia de precio cada día.'], ['Porque solo se debía preguntar a quienes almuerzan en casa.']], pista: 'Pregúntate quiénes podían salir en esa muestra y quiénes nunca.' }, 'Solo entraron empleados de un banco: la muestra está cargada.')],
    cierre: 'La muestra sirve si todos podían salir; de ella se estima un porcentaje, nunca una causa.',
  });
}
;
//#archivo js/explora-icf-ma-frecuencias.js
// Preicfes · Matemáticas · mundo «Contar y Graficar» (spec 2026-12-01-preicfes-ma-frecuencias): explicación de cada lección, desde qué
// es una encuesta hasta comparar gráficas de dos grupos (spec 2026-11-28-preicfes-paso-a-paso). Los «Tu turno» se responden sobre la
// escena (fichas, casillas y dibujos con perilla); solo la práctica del examen es A–D. Ejemplos propios, que no salen en los
// ejercicios (js/courses/preicfes-ma-frecuencias.js). Las ampliaciones muy detalladas están en js/explora-det-icf-ma-frecuencias.js,
// que usa las mismas piezas de dibujo (FRX).
const FRX = {
  ABCD: ['A', 'B', 'C', 'D'],
  N: x => String(Math.round(x * 100) / 100).replace('-', '−'),
  clip: x => Math.max(0, Math.min(1, x)),
  fila: (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 92, et: e })),
  caja: (K, x, y, w, h, s, tono = 'fc', cls = 's') => K.r(x, y, w, h, tono, 8) + K.t(x + w / 2, y + h / 2 + 5, s, cls),
  // Fichas de texto en filas centradas; luz(i): la clase de cada una.
  chips: (K, l, y0, por, w, luz = () => 'fc') => l.map((t, i) => {
    const f = Math.floor(i / por), n = Math.min(por, l.length - f * por), x = 170 + (i % por - (n - 1) / 2) * (w + 4), y = y0 + f * 26;
    return K.r(x - w / 2, y, w, 22, luz(i), 6) + K.t(x, y + 15, t, 's');
  }).join(''),
  // Tabla: filas de textos centrados en las columnas xs; la primera es el encabezado. luz(r, c): casilla encendida.
  tabla: (K, xs, y0, filas, h = 28, luz = () => '') => filas.map((q, r) => (r === 1 ? K.l(10, y0 + h - 19, 330, y0 + h - 19, 'lm') : '') + q.map((t, c) => {
    const cl = luz(r, c);
    return (cl ? K.r(xs[c] - 34, y0 + r * h - 17, 68, 24, cl, 6) : '') + K.t(xs[c], y0 + r * h, t, r ? 's' : 's tm');
  }).join('')).join(''),
  rayas(K, x0, x1, base, u, max, cada) { let h = ''; for (let n = 0; n <= max; n += cada) h += K.l(x0, base - n * u, x1, base - n * u, n ? 'ls' : 'lm') + K.t(x0 - 6, base - n * u + 4, n, 's tm', 'end'); return h; },
  // Barras separadas desde x0, una cada `paso`, con su nombre debajo y, si se quiere, su número arriba.
  barras: (K, vals, { base = 150, u = 4, x0 = 80, paso = 90, w = 50, nombres = [], cls = () => 'fa', num = () => null }) => vals.map((n, i) => {
    const x = x0 + i * paso, a = Math.max(0, n) * u, t = num(i);
    return K.r(x - w / 2, base - a, w, a, cls(i), 0) + (nombres[i] != null ? K.t(x, base + 17, nombres[i], 's') : '') + (t != null ? K.t(x, base - a - 6, t, 's') : '');
  }).join(''),
  // Barras pegadas de un histograma, con los bordes escritos debajo.
  histo: (K, h, { x0 = 48, w = 64, base = 150, u = 10, desde = 0, ancho = 10, cls = () => 'fa', num = () => null, bordes = true }) => h.map((n, i) => {
    const a = Math.max(0, n) * u, t = num(i);
    return K.r(x0 + i * w, base - a, w, a, cls(i), 0) + (t != null ? K.t(x0 + (i + 0.5) * w, base - a - 6, t, 's') : '');
  }).join('') + (bordes ? Array.from({ length: h.length + 1 }, (_, i) => K.l(x0 + i * w, base, x0 + i * w, base + 6, 'lm') + K.t(x0 + i * w, base + 21, desde + i * ancho, 's')).join('') : ''),
  // La barra del 100 %: pedazos seguidos con su color y su rótulo.
  cien(K, y, pc, { x0 = 20, w = 300, h = 30, cls = ['fa', 'fg', 'ff'], rot = () => '' } = {}) {
    let a = 0;
    return pc.map((n, i) => { const x = x0 + a * w / 100, an = n * w / 100; a += n; return K.r(x, y, an, h, cls[i % cls.length], 3) + (an >= 24 && rot(i) !== '' ? K.t(x + an / 2, y + h / 2 + 5, rot(i), 's') : ''); }).join('');
  },
  // Sectores seguidos, en porcentaje, desde arriba y como el reloj.
  torta(K, cx, cy, r, pc, { cls = ['fa', 'fg', 'ff'], rot = () => '' } = {}) {
    let a = 0, h = '';
    pc.forEach((n, i) => { const g = 90 - a * 3.6, m = K.at(cx, cy, r * 0.62, g - n * 1.8); a += n; h += K.sec(cx, cy, r, g - n * 3.6, g, cls[i % cls.length]); if (rot(i) !== '' && n >= 8) h += K.t(m[0], m[1] + 4, rot(i), 's'); });
    return h;
  },
  // Línea que une los datos: X(i), Y(valor).
  linea: (K, vals, X, Y, { cls = 'la gr', num = true, hasta = vals.length } = {}) => {
    const l = vals.slice(0, Math.max(0, Math.round(hasta)));
    return K.pl(l.map((n, i) => [X(i), Y(n)]), cls) + l.map((n, i) => K.c(X(i), Y(n), 3.5, 'fA') + (num ? K.t(X(i), Y(n) - 9, n, 's') : '')).join('');
  },
};
{
  const { ABCD, N, clip, fila, caja, chips, tabla, rayas, barras, histo, cien, torta, linea } = FRX, R = Math.round;

  // Figuras de «Así lo pregunta el examen»: los datos del enunciado dibujados (n: lo que resalta cada momento).
  const figCine = {
    alto: 150, alt: 'Cincuenta personas en dos filas; dieciséis están marcadas porque prefieren el cine.',
    dib: (K, n) => {
      let h = K.t(170, 18, '50 personas · marcadas: prefieren cine', 's tm');
      for (let i = 0; i < 50; i++) h += K.c(38 + (i % 25) * 11, 36 + Math.floor(i / 25) * 16, 4.2, i < 16 ? (n === 1 ? 'fg' : 'fa') : 'fc');
      if (n >= 1) h += K.t(170, 84, '16 marcadas: la cantidad, no la parte', n === 1 ? 's tg' : 's tm');
      if (n >= 2) h += K.r(20, 96, 300, 26, 'fc', 3) + cien(K, 96, [32], { h: 26, rot: () => '16 de 50' }) + K.t(20, 140, '0', 's tm', 'start') + K.t(320, 140, 'todo el grupo: 50', 's tm', 'end');
      return h;
    },
  };
  const figEdades = {
    alto: 146, alt: 'Barras de un equipo por edad: 6 jugadores de 15 años, 10 de 16 y 4 de 17.',
    dib: K => K.t(14, 16, 'jugadores por edad', 's tm', 'start') + K.l(60, 120, 280, 120, 'lm') + barras(K, [6, 10, 4], { base: 120, u: 9, x0: 100, paso: 70, w: 46, nombres: ['15 años', '16 años', '17 años'], num: i => [6, 10, 4][i] }),
  };
  // Histograma de edades: 1 marca el 20; 2, 3 y 4 encienden lo que suma cada trampa; 5, lo que pide la frase.
  const figHistoEdades = {
    alto: 148, alt: 'Histograma de edades: 9 personas de 10 a menos de 20 años, 15 de 20 a menos de 30 y 6 de 30 a menos de 40.',
    dib: (K, n) => {
      const enc = { 2: [1], 3: [0, 1], 4: [0], 5: [1, 2] }[n] || [];
      let h = K.t(14, 16, 'personas por edad', 's tm', 'start');
      h += histo(K, [9, 15, 6], { x0: 70, w: 66, base: 118, u: 6, desde: 10, ancho: 10, cls: i => (enc.includes(i) ? (n === 5 ? 'fg' : 'ff') : 'fa'), num: i => [9, 15, 6][i] });
      if (n >= 1) h += K.l(136, 30, 136, 124, 'lf d') + K.t(330, 16, 'desde el 20 →', n === 1 ? 's tf' : 's tm', 'end');
      return h;
    },
  };
  const figTiempos = {
    alto: 148, alt: 'Histograma de tiempos: 8 personas de 30 a menos de 40 minutos, 12 de 40 a menos de 50 y 5 de 50 a menos de 60.',
    dib: K => K.t(14, 16, 'tiempos, en minutos', 's tm', 'start') + histo(K, [8, 12, 5], { x0: 70, w: 66, base: 118, u: 6.5, desde: 30, ancho: 10, num: i => [8, 12, 5][i] }),
  };
  // Dos jornadas: 0 y 1, las cantidades (1 resalta la trampa de compararlas); 2, cada una contra su total.
  const figJornadas = {
    alto: 150, alt: 'Dos barras: en la jornada A van 45 de 90 estudiantes y en la B, 36 de 48.',
    dib: (K, n) => {
      if (n >= 2) return K.t(20, 24, 'A: 45 de 90', 's', 'start') + K.r(20, 32, 300, 22, 'fc', 3) + cien(K, 32, [50], { h: 22, rot: () => '50 %' }) +
        K.t(20, 80, 'B: 36 de 48', 's', 'start') + K.r(20, 88, 300, 22, 'fc', 3) + cien(K, 88, [75], { h: 22, cls: ['fg'], rot: () => '75 %' }) + K.t(170, 138, 'cada barra estirada a su propio total', 's tm');
      const fl = n === 1 ? 'ff' : 'fa';
      return K.t(20, 24, 'A: 45 de 90', 's', 'start') + K.r(20, 32, 270, 22, 'fc', 3) + K.r(20, 32, 135, 22, fl, 3) +
        K.t(20, 80, 'B: 36 de 48', 's', 'start') + K.r(20, 88, 144, 22, 'fc', 3) + K.r(20, 88, 108, 22, fl, 3) +
        (n === 1 ? K.t(320, 138, 'solo cantidades: 45 es más que 36', 's tf', 'end') : '');
    },
  };

  // =================================================================================================== 1 · variables y frecuencias
  const variable = (v, K) => {
    let h = K.f(v.a, K.c(60, 44, 18, 'fa') + K.t(60, 84, 'Lola', 's') + K.c(170, 44, 18, 'fg') + K.t(170, 84, 'Teo', 's') + K.c(280, 44, 18, 'ff') + K.t(280, 84, 'Nina', 's'));
    h += K.f(v.c, caja(K, 16, 98, 90, 26, 'cafés') + caja(K, 126, 98, 90, 26, 'negros') + caja(K, 234, 98, 90, 26, 'verdes') + K.t(170, 142, 'color de ojos: una cualidad', 's ta'));
    h += K.f(v.n, caja(K, 16, 152, 90, 26, '3 primos', 'fg') + caja(K, 126, 152, 90, 26, '8 primos', 'fg') + caja(K, 234, 152, 90, 26, '0 primos', 'fg') + K.t(170, 196, 'cantidad de primos: un número', 's tg'));
    return h;
  };
  const FRUTAS = ['banano', 'uva', 'banano', 'guayaba', 'banano', 'guayaba', 'uva', 'banano', 'guayaba', 'banano', 'guayaba', 'banano', 'uva', 'guayaba', 'banano', 'guayaba', 'banano'];
  const absoluta = (v, K) => {
    const cats = ['banano', 'uva', 'guayaba'], foco = Math.round(v.f);
    let h = chips(K, FRUTAS, 6, 5, 62, i => (foco && FRUTAS[i] === cats[foco - 1] ? 'fg' : 'fc'));
    cats.forEach((c, k) => { const n = FRUTAS.filter(x => x === c).length; h += K.t(70 + k * 100, 134, c, 's tm') + K.r(42 + k * 100, 142, 56, 34, 'fc', 8) + K.f(v[`n${k}`], K.t(70 + k * 100, 166, n, 'b ta')); });
    return h + K.f(v.t, K.t(170, 196, '8 + 3 + 6 = 17 loncheras', 'b to'));
  };
  const relativa = (v, K) => {
    const pc = [44, 26, 30], nom = ['perro', 'gato', 'ninguna'], abs = [22, 13, 15];
    let h = K.t(170, 18, 'mascota en 50 casas', 's tm') + nom.map((n, i) => K.t(72 + i * 98, 42, n, 's') + K.t(72 + i * 98, 64, abs[i], 'b')).join('');
    h += K.f(v.d, nom.map((n, i) => K.t(72 + i * 98, 88, `${abs[i]} ÷ 50`, 's tg') + K.t(72 + i * 98, 108, N(abs[i] / 50), 's tg')).join(''));
    h += K.f(v.b, cien(K, 124, pc, { rot: i => `${pc[i]} %` }));
    return h + K.f(v.s, K.t(170, 180, '44 % + 26 % + 30 % = 100 %', 'to'));
  };
  const goles = (v, K) => {
    const f = [2, 4, 3, 1], ac = [2, 6, 9, 10];
    let h = tabla(K, [60, 130, 190, 250, 308], 20, [['goles', 0, 1, 2, 3], ['partidos', ...f]], 26);
    h += K.l(36, 176, 330, 176, 'lm') + K.t(34, 66, 'acumulado', 's tm', 'start');
    ac.forEach((n, i) => { h += K.f(clip(v.k - i), K.r(106 + i * 60, 176 - n * 9, 48, n * 9, 'fa', 0) + K.t(130 + i * 60, 170 - n * 9, n, 'ta') + K.t(130 + i * 60, 192, `hasta ${i}`, 's tm')); });
    return h + K.f(v.s, K.t(60, 120, 'cada escalón', 's tg') + K.t(60, 138, 'suma el suyo', 's tg'));
  };

  xpLec('icf-ma-frecuencias-1', [
    ['Qué es una variable',
      xpMira('dibujo', 'Una **variable** es lo que se pregunta o se mide a cada persona y puede **cambiar** de una a otra.', { dib: variable, v: { a: 0, c: 0, n: 0 }, alto: 204 }, [
        ['Tenemos tres personas y a cada una le hacemos la misma pregunta.', { a: 1 }],
        ['El color de ojos cambia de una a otra: es una variable.', { c: 1 }],
        ['Su respuesta describe una cualidad: se llama variable cualitativa.', {}],
        ['La cantidad de primos también cambia, pero su respuesta es un número.', { n: 1 }],
        ['Cuando la respuesta es una cantidad, la variable es cuantitativa.', { c: 0.35 }],
      ], 'Cualitativa: la respuesta es una cualidad. Cuantitativa: la respuesta es una cantidad.'),
      xpHaz('fichas', 'Reparte cada variable según el tipo de respuesta que da.', { slots: [{ x: 87, y: 52, w: 158, h: 74, n: 2, et: 'cualitativa' }, { x: 253, y: 52, w: 158, h: 74, n: 2, et: 'cuantitativa' }],
        fichas: ['color de pelo', 'hermanos', 'masa', 'deporte'], meta: [['color de pelo', 'deporte'], ['hermanos', 'masa']], alto: 112, pista: 'Pregúntate si la respuesta es una palabra que describe o un número que dice cuánto.' },
        'El color y el deporte son cualidades; los hermanos y la masa son cantidades.')],
    ['Contar: frecuencia absoluta',
      xpMira('dibujo', 'La **frecuencia absoluta** de una respuesta es **cuántas veces** aparece. Contemos las frutas de 17 loncheras.', { dib: absoluta, v: { f: 0, n0: 0, n1: 0, n2: 0, t: 0 }, alto: 204 }, [
        ['Cada ficha es la respuesta de una lonchera. Así sueltas cuesta verlas.', {}],
        ['Primero cuento solo los bananos: son 8.', { f: 1, n0: 1 }],
        ['Después solo las uvas: aparecen 3 veces.', { f: 2, n1: 1 }],
        ['Por último las guayabas: son 6.', { f: 3, n2: 1 }],
        ['Las tres frecuencias suman 17, el total de loncheras.', { f: 0, t: 1 }, '$8 + 3 + 6 = 17$'],
      ], 'Frecuencia absoluta: cuántas veces sale cada respuesta. Todas juntas suman el total.'),
      xpHaz('fichas', 'El clima de 7 días: sol, nube, sol, lluvia, sol, lluvia, sol. Pon cada frecuencia.', { slots: fila('sol', 'lluvia', 'nube'), fichas: ['4', '2', '1', '3', '7'], meta: ['4', '2', '1'], alto: 96, pista: 'Cuenta una palabra a la vez. Las tres cantidades deben sumar 7.' },
        'Sol 4, lluvia 2 y nube 1: suman 7 días.')],
    ['La parte del total: frecuencia relativa',
      xpMira('dibujo', 'La **frecuencia relativa** dice qué **parte del total** es cada respuesta: su cantidad dividida entre el total.', { dib: relativa, v: { d: 0, b: 0, s: 0 }, alto: 192 }, [
        ['En 50 casas: 22 tienen perro, 13 gato y 15 ninguna mascota.', {}],
        ['Divido cada cantidad entre 50, que es el total de casas.', { d: 1 }, '$22 \\div 50 = 0.44$'],
        ['0.44 es 44 de cada 100: se escribe 44 %.', { b: 1 }, '$0.44 = 44\\,\\%$'],
        ['Los pedazos llenan toda la barra, sin sobrar ni faltar.', { s: 1 }, '$44 + 26 + 30 = 100$'],
        ['Así se comparan partes aunque cambie la cantidad de casas.', { d: 0.4 }],
      ], 'Relativa = absoluta ÷ total. Juntas, las relativas suman 1, o sea 100 %.'),
      xpHaz('fichas', 'De 20 sillas de un bus, 17 van ocupadas. Pon esa frecuencia relativa de dos formas.', { slots: fila('decimal', 'porcentaje'), fichas: ['0.85', '85 %', '0.17', '17 %', '8.5'], meta: ['0.85', '85 %'], alto: 96, pista: 'Divide las ocupadas entre el total de sillas; luego piensa cuántas serían de cada 100.' },
        '$17 \\div 20 = 0.85$, que es el 85 %.')],
    ['Sumar hacia adelante: frecuencia acumulada',
      xpMira('dibujo', 'Cuando las respuestas tienen **orden**, la **frecuencia acumulada** suma todo lo que va hasta un valor.', { dib: goles, v: { k: 0, s: 0 }, alto: 200 }, [
        ['En 10 partidos se anotó cuántos goles marcó un equipo.', {}],
        ['Hasta 0 goles hay 2 partidos: es el primer acumulado.', { k: 1 }, '$2$'],
        ['Hasta 1 gol: los 2 anteriores y 4 más. Van 6.', { k: 2 }, '$2 + 4 = 6$'],
        ['Hasta 2 goles se suman otros 3, y hasta 3 se suma el último.', { k: 4 }, '$6 + 3 = 9, \\; 9 + 1 = 10$'],
        ['El último acumulado siempre es el total de datos.', { s: 1 }],
      ], 'Acumulada: la frecuencia de un valor más las de todos los anteriores.'),
      xpHaz('casillas', 'Faltas a clase: 0 faltas, 5 personas; 1 falta, 3; 2 faltas, 4. Acumula.', { filas: [{ tex: '$\\text{hasta 0 faltas}$', r: '5' }, { tex: '$\\text{hasta 1 falta}$', r: '8' }, { tex: '$\\text{hasta 2 faltas}$', r: '12' }], fichas: ['5', '8', '12', '3', '4', '9'], pista: 'Cada fila suma la suya a todo lo que ya llevabas.' },
        '$5$, luego $5 + 3 = 8$ y $8 + 4 = 12$.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En 40 casas hay: ninguna bicicleta en 18, una en 14 y dos en 8. Completa.', { filas: [{ tex: '$\\text{hasta una bicicleta}$', r: '32' }, { tex: '$\\text{relativa de «dos»}$', r: '20 %' }, { tex: '$\\text{más de ninguna}$', r: '22' }], fichas: ['32', '20 %', '22', '14', '8 %', '40'], pista: 'Para la primera suma dos filas; para la segunda divide entre 40.' },
        '$18 + 14 = 32$; $8 \\div 40 = 20\\,\\%$; y $40 - 18 = 22$.')],
  ], 'Cuenta para la absoluta, divide entre el total para la relativa y ve sumando para la acumulada.');

  const encuesta = (v, K) => {
    let h = K.f(v.p, caja(K, 70, 6, 200, 28, '¿a qué hora cenas?', 'fa'));
    const R = ['7', '8', '7', '6', '8', '7', '9', '7'];
    for (let i = 0; i < 8; i++) h += K.f(clip(v.g - i), K.c(30 + i * 40, 62, 13, 'fc') + K.t(30 + i * 40, 67, 'ABCDEFGH'[i], 's'));
    for (let i = 0; i < 8; i++) h += K.f(clip(v.r - i), K.r(15 + i * 40, 90, 30, 28, 'fg', 6) + K.t(30 + i * 40, 109, R[i], 's'));
    h += K.f(v.d, K.t(170, 142, 'cada respuesta es un dato', 'tg'));
    h += K.f(v.n, K.t(170, 164, '8 personas: 8 datos', 'ta'));
    return h + K.f(v.t, K.t(170, 188, 'la tabla los ordenará', 's tm'));
  };
  const falta = (v, K) => {
    let h = tabla(K, [60, 170, 275], 22, [['equipo', 'cuántos', 'relativa'], ['rojo', v.a > 0.5 ? '18' : '?', '0.3'], ['azul', '15', v.b > 0.5 ? '0.25' : '?'], ['verde', v.c > 0.5 ? '27' : '?', v.d > 0.5 ? '0.45' : '?'], ['total', '60', '1']], 28,
      (r, c) => (r === 1 && c === 1 && v.a > 0.5 ? 'fg' : r === 2 && c === 2 && v.b > 0.5 ? 'fg' : r === 3 && ((c === 1 && v.c > 0.5) || (c === 2 && v.d > 0.5)) ? 'fo' : ''));
    return h + K.t(170, 176, v.a > 0.5 && v.b < 0.5 ? '0.3 · 60 = 18' : v.b > 0.5 && v.c < 0.5 ? '15 ÷ 60 = 0.25' : v.c > 0.5 && v.d < 0.5 ? '60 − 18 − 15 = 27' : v.d > 0.5 ? '27 ÷ 60 = 0.45' : 'faltan cuatro casillas', 'ta');
  };

  xpAmplia('icf-ma-frecuencias-1', {
    conecta: 'icf-ma-datos-3',
    desde: [
      ['Desde cero: preguntar y anotar',
        xpMira('dibujo', 'Para saber algo de un grupo se hace una **encuesta**: la misma pregunta a varias personas.', { dib: encuesta, v: { p: 0, g: 0, r: 0, d: 0, n: 0, t: 0 }, alto: 200 }, [
          ['Antes viste muestras. Ahora aprenderás a ordenar lo que responden.', { p: 1 }],
          ['La pregunta se hace igual a cada persona del grupo.', { g: 8 }],
          ['Cada respuesta que se anota se llama dato.', { r: 8, d: 1 }],
          ['Aquí preguntamos a 8 personas, así que tenemos 8 datos.', { n: 1 }],
          ['Sueltos no dicen mucho: hay que contarlos y ordenarlos.', { t: 1 }],
        ], 'Encuesta: la misma pregunta a varias personas. Cada respuesta anotada es un dato.'),
        xpHaz('casillas', 'Respuestas anotadas: pizza, sopa, sopa, arroz, sopa, pizza, sopa. Completa.', { filas: [{ tex: '$\\text{datos anotados}$', r: '7' }, { tex: '$\\text{comidas distintas}$', r: '3' }, { tex: '$\\text{veces que sale sopa}$', r: '4' }], fichas: ['7', '3', '4', '2', '1', '8'], pista: 'Cada palabra de la lista es un dato; las que se repiten cuentan una sola vez como comida.' },
          'Hay 7 datos, 3 comidas distintas y la sopa aparece 4 veces.')],
    ],
    despues: [
      ['Más difícil: completar lo que falta',
        xpMira('dibujo', 'En una tabla, **absoluta, relativa y total** se ayudan: con dos de ellas se halla la tercera.', { dib: falta, v: { a: 0, b: 0, c: 0, d: 0 }, alto: 190 }, [
          ['En un torneo hay 60 jugadores de tres equipos y faltan datos.', {}],
          ['Rojo es 0.3 del total: multiplico 0.3 por 60.', { a: 1 }, '$0.3 \\cdot 60 = 18$'],
          ['De azul sé la cantidad: la divido entre el total.', { b: 1 }, '$15 \\div 60 = 0.25$'],
          ['Verde es lo que falta para completar los 60.', { c: 1 }, '$60 - 18 - 15 = 27$'],
          ['Y su relativa sale dividiendo otra vez entre 60.', { d: 1 }, '$27 \\div 60 = 0.45$'],
        ], 'Cantidad = relativa · total. Relativa = cantidad ÷ total. Y las cantidades suman el total.'),
        xpHaz('casillas', 'Son 40 boletas de tres colores. Completa.', { filas: [{ tex: '$\\text{amarillas: relativa 0.35}$', r: '14' }, { tex: '$\\text{18 blancas: relativa}$', r: '0.45' }, { tex: '$\\text{las demás, grises}$', r: '8' }], fichas: ['14', '0.45', '8', '35', '0.18', '22'], pista: 'Multiplica la relativa por 40, divide la cantidad entre 40 y resta del total.' },
          '$0.35 \\cdot 40 = 14$, $18 \\div 40 = 0.45$ y $40 - 14 - 18 = 8$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En un grupo de 50 personas, 16 prefieren el cine. ¿Cuál es la frecuencia relativa de «cine»?', { letras: ABCD, paras: [['16'], ['0.32'], ['0.16'], ['32']], figura: figCine }, [
        ['Piden la parte del total: 16 de 50 personas.', {}, '$16 \\div 50$'],
        ['La A es la frecuencia absoluta: solo cuenta.', { luz: [0], nota: { 0: 'absoluta' }, fig: 1 }],
        ['La C trata el 16 como si fuera de cada cien.', { luz: [2], nota: { 2: 'sin dividir' } }],
        ['La D confunde 0.32 con 32: una parte no pasa de 1.', { luz: [3], nota: { 3: 'es 32 %' } }],
        ['16 entre 50 da 0.32. La correcta es la B.', { luz: [1], nota: { 1: 'correcta' }, fig: 2 }, '$16 \\div 50 = 0.32$'],
      ], 'Lee si piden cantidad, parte del total o suma hasta un valor.'),
      xpHaz('hoja', 'Edades de un equipo: 6 tienen 15 años, 10 tienen 16 y 4 tienen 17. ¿Qué porcentaje tiene 16 años o menos?', { modo: 'toca', letras: ABCD, meta: [1], paras: [['50 %'], ['80 %'], ['16 %'], ['20 %']], figura: figEdades, pista: '«16 o menos» junta dos edades. Después compara con todo el equipo.' }, '$6 + 10 = 16$ de $20$: el 80 %.')],
    cierre: 'Variable, dato, frecuencia absoluta, relativa y acumulada: con esas cinco palabras se arma cualquier tabla.',
  });

  // =================================================================================================== 2 · histogramas y líneas
  const intervalos = (v, K) => {
    const X = n => 30 + (n - 150) * 1.4, y = 96;
    let h = K.l(20, y, 320, y, 'lm');
    for (let i = 0; i <= 4; i++) h += K.l(X(150 + i * 50), y - 6, X(150 + i * 50), y + 6, 'lm') + K.t(X(150 + i * 50), y + 24, 150 + i * 50, 's');
    h += [182, 215, 247, 228, 306, 262].map(n => K.f(v.d, K.c(X(n), y - 12, 4, 'fG'))).join('');
    for (let i = 0; i < 4; i++) h += K.f(clip(v.t - i), K.r(X(150 + i * 50) + 2, 56, 66, 16, i === 1 ? 'fg' : 'fa', 4));
    h += K.f(v.u, K.t(X(225), 42, '[200, 250)', 'tg'));
    h += K.f(v.a, K.c(X(200), y, 6, 'fo') + K.t(X(200), 150, '200 entra', 's to'));
    h += K.f(v.b, K.c(X(250), y, 6, 'fF') + K.t(X(250), 172, '250 no entra', 's tf'));
    return h + K.t(170, 20, 'masa de aguacates, en gramos', 's tm');
  };
  const aguacates = (v, K) => {
    const alt = [4, 9, 5, 2];
    let h = rayas(K, 40, 310, 160, 12, 10, 2) + histo(K, alt.map((n, i) => n * clip(v.k - i)), { x0: 48, w: 62, base: 160, u: 12, desde: 150, ancho: 50, cls: i => (Math.round(v.f) === i + 1 ? 'fg' : 'fa') });
    h += K.t(179, 198, 'gramos', 's tm') + K.f(v.n, K.t(200, 20, 'altura: cuántos aguacates', 's ta'));
    return h + K.f(v.p, K.t(200, 40, 'barras pegadas', 's tg'));
  };
  const EDADES = [9, 11, 12, 14, 15, 15, 16, 18, 21, 23, 24, 29];
  const anchos = (v, K) => {
    const diez = v.w > 0.5, w = diez ? 10 : 5, desde = diez ? 0 : 5, n = diez ? 3 : 5;
    const alt = Array.from({ length: n }, (_, i) => EDADES.filter(d => d >= desde + i * w && d < desde + (i + 1) * w).length);
    return chips(K, EDADES.map(String), 4, 12, 22) + K.f(v.b, rayas(K, 40, 312, 164, 14, 7, 1) + histo(K, alt, { x0: 46, w: 260 / n, base: 164, u: 14, desde, ancho: w, num: i => alt[i] })) +
      K.t(170, 205, diez ? 'ancho 10: pocas barras, altas' : v.b > 0.5 ? 'ancho 5: más barras, bajas' : 'edades de una clase de danza', 's ta');
  };
  const salon = (v, K) => {
    const T = [18, 21, 24, 27, 25, 22], X = i => 52 + i * 52, Y = n => 168 - (n - 15) * 10;
    let h = K.t(170, 14, 'temperatura del salón (°C)', 's tm') + K.l(30, 168, 330, 168, 'lm') + T.map((_, i) => K.t(X(i), 186, `${8 + 2 * i} h`, 's tm')).join('');
    h += linea(K, T, X, Y, { hasta: v.k, num: true });
    h += K.f(v.s, K.l(X(0), 192, X(3), 192, 'lo gr') + K.t(130, 207, 'sube', 's to'));
    return h + K.f(v.b, K.l(X(3), 192, X(5), 192, 'lf gr') + K.t(260, 207, 'baja', 's tf'));
  };

  xpLec('icf-ma-frecuencias-2', [
    ['Intervalos: agrupar medidas',
      xpMira('dibujo', 'Un **intervalo** es un tramo de números. Sirve para agrupar medidas que casi nunca se repiten.', { dib: intervalos, v: { d: 0, t: 0, u: 0, a: 0, b: 0 }, alto: 184 }, [
        ['Se midió la masa de varios aguacates y casi todas salen distintas.', { d: 1 }],
        ['Partimos la recta en tramos iguales, de 50 gramos cada uno.', { t: 4 }],
        ['El tramo de 200 a menos de 250 se escribe con dos signos distintos.', { u: 1 }, '$[200, 250)$'],
        ['El corchete dice que el 200 sí pertenece a ese tramo.', { a: 1 }],
        ['El paréntesis dice que el 250 no: ese abre el tramo siguiente.', { b: 1 }],
      ], '[200, 250) incluye el 200 y llega hasta antes del 250. Así cada dato cae en un solo tramo.'),
      xpHaz('casillas', '¿En cuál intervalo se anota cada masa?', { filas: [{ tex: '$275$', r: '[250, 300)' }, { tex: '$199$', r: '[150, 200)' }, { tex: '$300$', r: '[300, 350)' }], fichas: ['[150, 200)', '[250, 300)', '[300, 350)', '[200, 250)'], pista: 'Si el número es un borde, pertenece al intervalo donde aparece junto al corchete.' },
        '275 va en [250, 300), 199 cabe en [150, 200) y 300 abre [300, 350).')],
    ['El histograma',
      xpMira('dibujo', 'Un **histograma** dibuja una barra por intervalo. Con tramos iguales, la **altura** dice cuántos datos cayeron ahí.', { dib: aguacates, v: { k: 0, f: 0, n: 0, p: 0 }, alto: 206 }, [
        ['Contamos 20 aguacates por intervalo. El primero reúne 4.', { k: 1 }, '$4$'],
        ['El segundo intervalo es el más lleno, con 9.', { k: 2, f: 2 }, '$9$'],
        ['Los otros dos tienen 5 y 2 aguacates.', { k: 4, f: 0 }, '$5, \\; 2$'],
        ['La altura de cada barra se lee en el eje de la izquierda.', { n: 1 }, '$4 + 9 + 5 + 2 = 20$'],
        ['Van pegadas porque donde termina un tramo empieza el otro.', { p: 1 }],
      ], 'Histograma: intervalos seguidos, barras pegadas y la altura dice la frecuencia.'),
      xpHaz('dibujo', 'En [0, 3) hay 5 datos, en [3, 6) hay 8 y en [6, 9) hay 3. Sube las barras.', { dib: (v, K) => rayas(K, 40, 310, 160, 14, 9, 1) + histo(K, [v.a, v.b, v.c], { x0: 48, w: 86, base: 160, u: 14, ancho: 3 }), v: { a: 1, b: 1, c: 1 }, metas: { a: 5, b: 8, c: 3 }, alto: 200,
        manijas: ['a', 'b', 'c'].map((k, i) => ({ k, min: 0, max: 9, paso: 1, r: 11, en: v => [91 + i * 86, 160 - v[k] * 14], de: (x, y) => (160 - y) / 14 })), pista: 'Cada barra sube hasta la raya con el número de datos de su intervalo.' },
        'Las tres barras miden 5, 8 y 3.')],
    ['Cambiar el ancho',
      xpMira('dibujo', 'El **ancho** de un intervalo es su final menos su comienzo. Al cambiarlo cambia la **forma**.', { dib: anchos, v: { b: 0, w: 0 }, alto: 212 }, [
        ['Estas son las edades de 12 personas de una clase de danza.', {}],
        ['Con intervalos de 5 años salen cinco barras.', { b: 1 }, '$10 - 5 = 5$'],
        ['La barra más alta es la de 15 a menos de 20.', {}],
        ['Con ancho 10 quedan tres barras, y la del centro crece.', { w: 1 }],
        ['Son las mismas 12 personas: solo cambió cómo se agruparon.', { b: 0.99 }],
      ], 'Más ancho: menos barras y, por lo general, más llenas. Los datos y su total no cambian.'),
      xpHaz('casillas', 'Con los datos 2, 4, 11, 13, 14, 19, 27 y 28, cuenta cuántos caen en cada tramo.', { filas: [{ tex: '$[0, 10)$', r: '2' }, { tex: '$[10, 20)$', r: '4' }, { tex: '$[0, 20)$', r: '6' }], fichas: ['2', '4', '6', '3', '8', '5'], pista: 'El último tramo junta los dos primeros.' },
        'Hay 2 datos, luego 4, y juntos son 6.')],
    ['La gráfica de líneas',
      xpMira('dibujo', 'Una **gráfica de líneas** muestra cómo **cambia** una cantidad con el paso del tiempo.', { dib: salon, v: { k: 0, s: 0, b: 0 }, alto: 214 }, [
        ['Cada punto es una medida: a las 8 el salón marca 18 grados.', { k: 1 }],
        ['Cada dos horas se anota otra y se unen en orden.', { k: 4 }],
        ['Mientras la línea va hacia arriba, la temperatura sube.', { s: 1 }],
        ['Después de las 14 horas la línea desciende.', { k: 6, b: 1 }],
        ['La raya entre dos puntos orienta: ahí no se midió.', { s: 0.35, b: 0.35 }],
      ], 'Hacia la derecha pasa el tiempo; si la línea sube, la cantidad crece; si baja, disminuye.'),
      xpHaz('casillas', 'Una cantidad vale 12, 15, 15 y 11 en cuatro días. Di qué hace en cada paso.', { filas: [{ tex: '$\\text{del día 1 al 2}$', r: 'sube' }, { tex: '$\\text{del día 2 al 3}$', r: 'igual' }, { tex: '$\\text{del día 3 al 4}$', r: 'baja' }], fichas: ['sube', 'igual', 'baja', 'salta'], pista: 'Compara el número del comienzo de cada paso con el del final.' },
        'De 12 a 15 sube, de 15 a 15 se mantiene y de 15 a 11 baja.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'Un histograma muestra 7 encomiendas en [0, 4) kg, 11 en [4, 8) y 2 en [8, 12). Completa.', { filas: [{ tex: '$\\text{encomiendas en total}$', r: '20' }, { tex: '$\\text{de menos de 8 kg}$', r: '18' }, { tex: '$\\text{ancho de cada tramo}$', r: '4' }], fichas: ['20', '18', '4', '12', '8', '13'], pista: 'Suma alturas para contar. El ancho es la resta de dos bordes vecinos.' },
        '$7 + 11 + 2 = 20$, $7 + 11 = 18$ y $4 - 0 = 4$.')],
  ], 'Intervalos sin huecos ni repeticiones, barras pegadas para contar y líneas para seguir un cambio.');

  const medir = (v, K) => {
    let h = chips(K, ['182', '215', '247', '228', '306', '262'], 8, 6, 48);
    h += K.f(v.r, K.t(170, 54, 'seis medidas, ninguna repetida', 'ta'));
    const ord = ['182', '215', '228', '247', '262', '306'];
    h += K.f(v.o, chips(K, ord, 68, 6, 48, () => 'fa') + K.t(170, 108, 'ordenadas de menor a mayor', 's tm'));
    h += K.f(v.g, K.r(18, 124, 100, 34, 'fg', 8) + K.t(68, 146, '1 liviano', 's') + K.r(122, 124, 112, 34, 'fa', 8) + K.t(178, 146, '3 medianos', 's') + K.r(238, 124, 84, 34, 'ff', 8) + K.t(280, 146, '2 grandes', 's'));
    return h + K.f(v.t, K.t(170, 184, 'agrupar: contar por tramos', 'tg'));
  };
  const calla = (v, K) => {
    let h = rayas(K, 40, 300, 140, 14, 8, 2) + histo(K, [4, 6], { x0: 70, w: 100, base: 140, u: 14, num: i => [4, 6][i], cls: i => (v.s > 0.5 ? 'fo' : i === 1 && v.q > 0.5 ? 'ff' : 'fa') });
    h += K.f(v.s, K.t(170, 22, 'menos de 20: 4 + 6 = 10', 'to'));
    h += K.f(v.q, K.t(170, 186, '¿cuántos valen 15? no se sabe', 's tf'));
    return h + K.f(v.m, K.l(120, 140, 220, 140, 'lg gr') + K.t(170, 205, '¿de 5 a 15? tampoco', 's tg'));
  };

  xpAmplia('icf-ma-frecuencias-2', {
    conecta: 'icf-ma-frecuencias-1',
    desde: [
      ['Desde cero: medir y agrupar',
        xpMira('dibujo', 'Contaste respuestas repetidas. Al **medir**, casi todos los datos salen distintos.', { dib: medir, v: { r: 0, o: 0, g: 0, t: 0 }, alto: 196 }, [
          ['Pesamos seis aguacates en una balanza, en gramos.', {}],
          ['Ninguna medida se repite: contar cada una no ayuda.', { r: 1 }],
          ['Primero conviene ordenarlas de la menor a la mayor.', { o: 1 }],
          ['Luego se forman grupos de medidas parecidas.', { g: 1 }],
          ['Contar cuántas quedan en cada grupo sí muestra algo.', { t: 1 }],
        ], 'Cuando los datos son medidas variadas, se ordenan y se cuentan por grupos.'),
        xpHaz('casillas', 'Ordena en tu cabeza 41, 18, 33, 27 y 12, y completa.', { filas: [{ tex: '$\\text{el menor}$', r: '12' }, { tex: '$\\text{el mayor}$', r: '41' }, { tex: '$\\text{cuántos pasan de 20}$', r: '3' }], fichas: ['12', '41', '3', '18', '2', '33'], pista: 'Recorre la lista buscando primero el número más pequeño.' },
          'El menor es 12, el mayor 41, y pasan de 20 tres datos: 27, 33 y 41.')],
    ],
    despues: [
      ['Más difícil: lo que el histograma calla',
        xpMira('dibujo', 'Un histograma dice **cuántos** datos hay en cada tramo, pero no **cuánto vale** cada uno.', { dib: calla, v: { s: 0, q: 0, m: 0 }, alto: 214 }, [
          ['Hay 4 datos de 0 a menos de 10, y 6 de 10 a menos de 20.', {}],
          ['Sí se puede saber cuántos son menores que 20.', { s: 1 }, '$4 + 6 = 10$'],
          ['No se sabe cuántos valen exactamente 15.', { s: 0, q: 1 }],
          ['Tampoco cuántos hay de 5 a 15: esos números parten las barras.', { q: 0.4, m: 1 }],
          ['Solo se responde con certeza cuando se cortan en los bordes.', { s: 1 }],
        ], 'Con un histograma se suman tramos completos. Lo que pasa dentro de un tramo no se ve.'),
        xpHaz('fichas', 'Un histograma usa los tramos [0, 5) y [5, 10). Reparte las preguntas.', { slots: [{ x: 87, y: 52, w: 158, h: 74, n: 2, et: 'se puede saber' }, { x: 253, y: 52, w: 158, h: 74, n: 2, et: 'no se sabe' }],
          fichas: ['menos de 5', 'justo 7', 'en total', 'más de 8'], meta: [['menos de 5', 'en total'], ['justo 7', 'más de 8']], alto: 112, pista: 'Mira si la pregunta usa un borde de los tramos o un número de la mitad.' },
          'Se sabe lo que usa tramos completos; el 7 y el 8 quedan dentro de un tramo.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un histograma de edades muestra 9 personas en [10, 20), 15 en [20, 30) y 6 en [30, 40). ¿Cuántas tienen 20 o más?', { letras: ABCD, paras: [['15'], ['24'], ['21'], ['9']], figura: figHistoEdades }, [
        ['«20 o más» toma los tramos que empiezan en 20 o después.', { fig: 1 }],
        ['La A mira solo un tramo y olvida el último.', { luz: [0], nota: { 0: 'a medias' }, fig: 2 }],
        ['La B suma los dos primeros tramos.', { luz: [1], nota: { 1: '9 + 15' }, fig: 3 }],
        ['La D cuenta a quienes tienen menos de 20.', { luz: [3], nota: { 3: 'al revés' }, fig: 4 }],
        ['15 más 6 son 21. La correcta es la C.', { luz: [2], nota: { 2: 'correcta' }, fig: 5 }, '$15 + 6 = 21$'],
      ], 'Decide qué tramos cumplen la frase antes de sumar.'),
      xpHaz('hoja', 'Tiempos de carrera: 8 personas en [30, 40) min, 12 en [40, 50) y 5 en [50, 60). Toca cuántas tardan menos de 50.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['12'], ['17'], ['20'], ['25']], figura: figTiempos, pista: 'Junta todos los tramos que terminan en 50 o antes.' }, '$8 + 12 = 20$ personas.')],
    cierre: 'Corchete incluye, paréntesis no; el histograma cuenta por tramos y la línea muestra el cambio.',
  });

  // =================================================================================================== 3 · escoger y comparar gráficas
  const preguntas = (v, K) => {
    const q = Math.round(v.q);
    let h = '';
    if (q === 1) h = K.t(170, 20, '¿cómo creció la planta?', 'ta') + K.l(60, 160, 290, 160, 'lm') + linea(K, [4, 7, 12, 18, 21], i => 80 + i * 48, n => 160 - n * 5.4, {}) + K.t(170, 190, 'líneas: sigue un cambio', 'tg');
    if (q === 2) h = K.t(170, 20, '¿qué ruta lleva más gente?', 'ta') + K.l(50, 160, 300, 160, 'lm') + barras(K, [40, 65, 30], { base: 160, u: 1.8, nombres: ['ruta 1', 'ruta 2', 'ruta 3'], num: i => [40, 65, 30][i] }) + K.t(170, 197, 'barras: compara cantidades', 'tg');
    if (q === 3) h = K.t(170, 20, '¿qué parte del gasto va al aseo?', 'ta') + torta(K, 170, 96, 64, [20, 55, 25], { cls: ['fg', 'fa', 'ff'], rot: i => ['aseo', 'comida', 'otros'][i] }) + K.t(170, 190, 'circular: partes de un total', 'tg');
    if (q === 4) h = K.t(170, 20, '¿cómo se reparten los tiempos?', 'ta') + histo(K, [3, 8, 6, 2], { x0: 60, w: 55, base: 150, u: 13, desde: 20, ancho: 5 }) + K.t(170, 197, 'histograma: medidas por tramos', 'tg');
    return h || K.t(170, 100, 'primero, la pregunta', 'b ta') + K.r(70, 120, 200, 4, 'fa', 2);
  };
  const veredas = (v, K) => {
    let h = K.t(90, 20, 'vereda Alta', 's ta') + K.t(250, 20, 'vereda Baja', 's tg') + K.t(90, 40, '12 de 40 con huerta', 's') + K.t(250, 40, '9 de 15 con huerta', 's');
    h += K.l(30, 164, 310, 164, 'lm');
    const pc = v.p > 0.5;
    h += barras(K, [12 + 18 * clip(v.p), 9 + 51 * clip(v.p)], { base: 164, u: 1.6, x0: 90, paso: 160, w: 60, cls: i => (i ? 'fg' : 'fa'), num: i => (v.b > 0.5 ? (pc ? [`${12 + R(18 * v.p)} %`, `${9 + R(51 * v.p)} %`][i] : [12, 9][i]) : null) });
    return h + K.t(170, 186, pc ? 'en porcentaje: gana la Baja' : v.b > 0.5 ? 'en familias: gana la Alta' : 'dos veredas, distinto tamaño', 's ta');
  };
  const justo = (v, K) => {
    const mal = v.m > 0.5, et = mal ? [0, 50, 100, 200, 250] : [0, 50, 100, 150, 200];
    let h = K.l(80, 20, 80, 160);
    for (let k = 0; k < 5; k++) { const y = 160 - k * 34; h += K.l(76, y, 300, y, k ? 'ls' : 'lm') + K.f(v.e, K.t(60, y + 4, et[k], mal && k === 3 ? 'tf' : '')); }
    h += K.f(v.b, K.r(130, 160 - 68, 46, 68, 'fa', 0) + K.r(220, 160 - (mal ? 102 : 136), 46, mal ? 102 : 136, 'fg', 0) + K.t(153, 178, '100', 's') + K.t(243, 178, '200', 's'));
    return h + K.t(180, 198, mal ? 'un salto es más grande: engaña' : v.b > 0.5 ? 'doble dato, doble altura' : 'de raya a raya, siempre igual', mal ? 's tf' : 's ta');
  };
  const tiendas = (v, K) => {
    let h = K.t(20, 20, 'tienda 1: 40 ventas', 's', 'start') + K.f(v.a, cien(K, 28, [50, 30, 20], { rot: i => `${[50, 30, 20][i]} %` }));
    h += K.t(20, 90, 'tienda 2: 80 ventas', 's', 'start') + K.f(v.b, cien(K, 98, [20, 30, 50], { rot: i => `${[20, 30, 50][i]} %` }));
    h += K.f(v.l, ['efectivo', 'tarjeta', 'celular'].map((t, i) => K.r(30 + i * 104, 142, 12, 12, ['fa', 'fg', 'ff'][i], 3) + K.t(48 + i * 104, 152, t, 's', 'start')).join(''));
    return h + K.f(v.r, K.t(170, 182, 'celular: la mitad en la tienda 2', 's tf'));
  };

  xpLec('icf-ma-frecuencias-3', [
    ['Una pregunta, una gráfica',
      xpMira('dibujo', 'Antes de dibujar, mira **qué pregunta** se quiere responder. Cada gráfica sirve para algo.', { dib: preguntas, v: { q: 0 }, alto: 204 }, [
        ['No hay una gráfica mejor para todo: depende de la pregunta.', {}],
        ['Para ver cómo cambia algo en el tiempo, van las líneas.', { q: 1 }],
        ['Para comparar cantidades de varias categorías, las barras.', { q: 2 }],
        ['Para ver las partes de un total, la gráfica circular.', { q: 3 }],
        ['Para ver cómo se reparten medidas en tramos, el histograma.', { q: 4 }],
      ], 'Cambio: líneas. Comparación: barras. Partes de un todo: circular. Medidas por tramos: histograma.'),
      xpHaz('fichas', 'Pon la gráfica que responde mejor a cada pregunta.', { slots: [{ x: 90, y: 46, w: 120, et: 'bebé, mes a mes' }, { x: 250, y: 46, w: 120, et: 'estatura de 6 jugadores' }],
        fichas: ['líneas', 'barras', 'circular'], meta: ['líneas', 'barras'], alto: 96, pista: 'Una pregunta sigue un cambio y la otra compara cantidades.' },
        'El crecimiento va en líneas y la comparación de jugadores en barras.')],
    ['Grupos de distinto tamaño',
      xpMira('dibujo', 'Si dos grupos **no miden lo mismo**, las cantidades solas pueden confundir.', { dib: veredas, v: { b: 0, p: 0 }, alto: 194 }, [
        ['Comparamos cuántas familias tienen huerta en dos veredas.', {}],
        ['Contando familias, la Alta tiene más: 12 contra 9.', { b: 1 }],
        ['Pero en la Alta viven 40 familias y en la Baja solo 15.', {}],
        ['En porcentaje, la Alta llega a 30 % y la Baja a 60 %.', { p: 1 }, '$12 \\div 40 = 30\\,\\%, \\; 9 \\div 15 = 60\\,\\%$'],
        ['La parte con huerta es el doble en la vereda pequeña.', { b: 0.99 }],
      ], 'Para comparar la parte de cada grupo, divide cada cantidad entre su propio total.'),
      xpHaz('fichas', 'El equipo rojo ganó 7 de 10 juegos y el azul, 12 de 30. Pon cada porcentaje.', { slots: fila('rojo', 'azul'), fichas: ['70 %', '40 %', '7 %', '12 %', '58 %'], meta: ['70 %', '40 %'], alto: 96, pista: 'Cada equipo se divide entre los juegos que él mismo jugó.' },
        '$7 \\div 10 = 70\\,\\%$ y $12 \\div 30 = 40\\,\\%$.')],
    ['El eje debe ser justo',
      xpMira('dibujo', 'En el **eje**, de una raya a la siguiente se debe avanzar **siempre lo mismo**.', { dib: justo, v: { e: 0, b: 0, m: 0 }, alto: 206 }, [
        ['Las rayas están separadas por la misma distancia.', {}],
        ['Entonces sus números deben crecer con saltos iguales.', { e: 1 }, '$0, 50, 100, 150, 200$'],
        ['Así, un dato el doble de grande tiene una barra el doble de alta.', { b: 1 }],
        ['Si un salto vale más que los otros, las alturas engañan.', { m: 1 }, '$100 \\to 200$'],
        ['Con barras, además, el eje arranca en cero.', { m: 0 }],
      ], 'Rayas igual de separadas, saltos iguales; y en barras, el cero en la base.'),
      xpHaz('casillas', 'El eje dice 0, ?, 40, ? y 80, con rayas igual de separadas.', { filas: [{ tex: '$\\text{primer hueco}$', r: '20' }, { tex: '$\\text{segundo hueco}$', r: '60' }], fichas: ['20', '60', '10', '50', '30'], pista: 'De 0 a 40 hay dos saltos iguales.' },
        'Cada salto vale 20: 0, 20, 40, 60, 80.')],
    ['Barras apiladas',
      xpMira('dibujo', 'Una **barra del 100 %** por grupo apila sus partes y deja **comparar** grupos distintos.', { dib: tiendas, v: { a: 0, b: 0, l: 0, r: 0 }, alto: 192 }, [
        ['Dos tiendas anotaron cómo les pagan sus clientes.', {}],
        ['La primera barra reparte sus 40 ventas en tres pedazos.', { a: 1, l: 1 }],
        ['La segunda hace lo mismo con sus 80 ventas.', { b: 1 }],
        ['Las barras miden igual porque cada una es el 100 %.', {}],
        ['Se ve enseguida dónde pesa más el pago con celular.', { r: 1 }],
      ], 'En barras apiladas al 100 % se comparan partes; las cantidades se hallan con el total de cada grupo.'),
      xpHaz('dibujo', 'En una tienda, 30 % paga en efectivo y el resto con tarjeta. Mueve el corte.', { dib: (v, K) => K.t(170, 28, 'corte de la barra', 's tm') + cien(K, 60, [v.c, 100 - v.c], { rot: () => '' }) + K.t(20, 112, '0 %', 's tm', 'start') + K.t(170, 112, '50 %', 's tm') + K.t(320, 112, '100 %', 's tm', 'end'), v: { c: 70 }, metas: { c: 30 }, alto: 180,
        manijas: [{ k: 'c', min: 5, max: 95, paso: 5, et: 'efectivo (%)' }], pista: 'El primer pedazo de la barra es el de efectivo.' },
        'El corte queda en el 30 % y a la derecha queda el 70 % de tarjeta.')],
    ['Ahora sí, un problema',
      xpHaz('casillas', 'En el club A, 18 de 60 socios nadan; en el B, 12 de 25. Completa.', { filas: [{ tex: '$\\text{nadan en A}$', r: '30 %' }, { tex: '$\\text{nadan en B}$', r: '48 %' }, { tex: '$\\text{mayor parte}$', r: 'club B' }], fichas: ['30 %', '48 %', 'club B', 'club A', '18 %', '12 %'], pista: 'Divide cada cantidad entre los socios de su club.' },
        'A: $18 \\div 60 = 30\\,\\%$. B: $12 \\div 25 = 48\\,\\%$.')],
  ], 'Escoge según la pregunta, compara con porcentajes y no aceptes un eje con saltos desiguales.');

  const trio = (v, K) => {
    const d = [12, 6, 6], nom = ['arepa', 'jugo', 'café'], C = ['fa', 'fg', 'ff'];
    let h = K.t(170, 16, 'pedidos: arepa 12, jugo 6, café 6', 's');
    h += K.f(v.b, K.l(18, 150, 118, 150, 'lm') + barras(K, d, { base: 150, u: 7, x0: 36, paso: 32, w: 24, cls: i => C[i], num: i => d[i] }) + K.t(68, 172, 'barras', 's tm'));
    h += K.f(v.c, torta(K, 176, 104, 44, [50, 25, 25], {}) + K.t(176, 172, 'circular', 's tm'));
    h += K.f(v.l, K.l(236, 150, 326, 150, 'lm') + linea(K, [8, 11, 14], i => 248 + i * 33, n => 150 - n * 6, { num: false }) + K.t(281, 172, 'líneas: clientes', 's tm'));
    return h + K.f(v.n, nom.map((t, i) => K.r(60 + i * 86, 188, 12, 12, C[i], 3) + K.t(78 + i * 86, 198, t, 's', 'start')).join(''));
  };
  const sostiene = (v, K) => {
    let h = K.t(20, 18, 'colegio A: 30 personas', 's', 'start') + cien(K, 26, [50, 50], { cls: ['fa', 'fc'], rot: i => (i ? '' : '50 % usa bus') });
    h += K.t(20, 84, 'colegio B: 200 personas', 's', 'start') + cien(K, 92, [20, 80], { cls: ['fg', 'fc'], rot: i => (i ? '' : '20 %') });
    h += K.f(v.p, K.t(170, 144, 'la parte es mayor en A', 'ta'));
    h += K.f(v.n, K.t(94, 168, 'A: 15 personas', 's ta') + K.t(250, 168, 'B: 40 personas', 's tg'));
    return h + K.f(v.m, K.t(170, 192, 'pero las personas son más en B', 'tf'));
  };

  xpAmplia('icf-ma-frecuencias-3', {
    conecta: 'icf-ma-frecuencias-2',
    desde: [
      ['Desde cero: tres figuras',
        xpMira('dibujo', 'Hay **varias formas** de dibujar datos. Recordemos tres figuras.', { dib: trio, v: { b: 0, c: 0, l: 0, n: 0 }, alto: 206 }, [
          ['En una cafetería se anotaron los pedidos de una mañana.', {}],
          ['Las barras muestran cada cantidad con una altura.', { b: 1, n: 1 }],
          ['La circular reparte un círculo: la mitad es arepa.', { c: 1 }, '$12 \\div 24 = 50\\,\\%$'],
          ['Las líneas siguen otro dato: clientes a las 7, 8 y 9.', { l: 1 }],
          ['Cada figura deja ver con facilidad una cosa distinta.', { n: 0.99, l: 0.5 }],
        ], 'Barras: alturas. Circular: partes de un total. Líneas: medidas seguidas en el tiempo.'),
        xpHaz('casillas', '¿Qué figura es?', { filas: [{ tex: '$\\text{un círculo en sectores}$', r: 'circular' }, { tex: '$\\text{rectángulos separados}$', r: 'barras' }, { tex: '$\\text{puntos unidos en orden}$', r: 'líneas' }], fichas: ['circular', 'barras', 'líneas', 'tabla'], pista: 'Piensa en la forma que tiene cada dibujo.' },
          'Sectores: circular. Rectángulos: barras. Puntos unidos: líneas.')],
    ],
    despues: [
      ['Más difícil: qué sostiene la figura',
        xpMira('dibujo', 'Una figura en porcentajes habla de **partes**. Para hablar de **personas** hace falta cada total.', { dib: sostiene, v: { p: 0, n: 0, m: 0 }, alto: 202 }, [
          ['Dos colegios de distinto tamaño dicen qué parte usa bus.', {}],
          ['Con los porcentajes se ve que la parte es mayor en A.', { p: 1 }],
          ['Para contar personas se aplica el porcentaje a cada total.', { n: 1 }, '$0.5 \\cdot 30 = 15, \\; 0.2 \\cdot 200 = 40$'],
          ['En B hay más personas en bus, aunque su parte sea menor.', { m: 1 }],
          ['Antes de afirmar algo, pregúntate si habla de partes o de personas.', { p: 0.4 }],
        ], 'Un porcentaje mayor no significa más personas: depende del tamaño de cada grupo.'),
        xpHaz('casillas', 'En A, 40 % de 50 personas leen; en B, 10 % de 300.', { filas: [{ tex: '$\\text{leen en A}$', r: '20' }, { tex: '$\\text{leen en B}$', r: '30' }, { tex: '$\\text{mayor parte}$', r: 'A' }], fichas: ['20', '30', 'A', 'B', '40', '10'], pista: 'Saca cada porcentaje del total de su grupo.' },
          'A tiene 20 lectores y B tiene 30, pero la parte es mayor en A.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En la jornada A, 45 de 90 estudiantes van a un taller; en la B, 36 de 48. ¿Qué es cierto?', { letras: ABCD, paras: [['La parte es mayor en A'], ['La parte es mayor en B'], ['Las dos partes son iguales'], ['No se puede comparar']], figura: figJornadas }, [
        ['Antes de mirar las opciones, calculo las dos partes.', {}, '$45 \\div 90 = 50\\,\\%, \\; 36 \\div 48 = 75\\,\\%$'],
        ['La A se deja llevar porque 45 es más que 36.', { luz: [0], nota: { 0: 'miró cantidades' }, fig: 1 }],
        ['La C no hizo las divisiones.', { luz: [2], nota: { 2: '50 ≠ 75' }, fig: 2 }],
        ['La D olvida que con porcentajes sí se compara.', { luz: [3], nota: { 3: 'sí se puede' } }],
        ['75 % es mayor que 50 %: la correcta es la B.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Calcula cada parte con su total y solo entonces compara.'),
      xpHaz('hoja', 'Se quiere mostrar qué parte del presupuesto de una fiesta va a cada gasto. Toca la figura más adecuada.', { modo: 'toca', letras: ABCD, meta: [2], paras: [['Líneas'], ['Histograma'], ['Circular'], ['Un solo número']], pista: 'Los gastos son pedazos que juntos forman todo el presupuesto.' }, 'La circular muestra las partes de un total.')],
    cierre: 'La pregunta escoge la figura, el porcentaje permite comparar y el total convierte partes en personas.',
  });
}
;
//#archivo js/explora-icf-ma-2.js
// Preicfes · Matemáticas, mundo 2 «Proporciones y Porcentajes» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const N = x => String(Math.round(x * 100) / 100);
  // Dos barras de puntos: a de un color y b de otro.
  const puntos = (v, K) => { const f = (n, y, cls) => Array.from({ length: Math.round(n) }, (_, i) => K.c(40 + (i % 10) * 28, y + Math.floor(i / 10) * 26, 10, cls)).join(''); return f(v.a, 44, 'fA') + f(v.b, 118, 'fG') + K.t(24, 22, `${Math.round(v.a)} ${v.ea || 'de jugo'}`, 's ta', 'start') + K.t(24, 96, `${Math.round(v.b)} ${v.eb || 'de agua'}`, 's tg', 'start'); };
  // Barra de total T partida en n partes; las primeras k en un color. `m` marca un valor.
  const barra = (v, K) => { const w = 300 / v.n; return Array.from({ length: v.n }, (_, i) => K.r(20 + i * w + 1, 60, w - 2, 42, i < v.k ? 'fA' : 'fa', 3)).join('') + K.f(v.u ?? 0, Array.from({ length: v.n }, (_, i) => K.t(20 + (i + 0.5) * w, 86, N(v.T / v.n), 's')).join('')) + K.t(170, 38, v.tit || '', 'tm') + K.t(170, 134, v.pie || '', 'ta'); };
  // Barra de precio: antes y ahora, a escala.
  const precio = (v, K) => [[v.a, 50, 'fa', 'antes'], [v.b, 110, 'fA', 'ahora']].map(([q, y, c, t]) => K.r(60, y, q * v.s, 36, c, 4) + K.t(54, y + 23, t, 's tm', 'end') + K.t(66 + q * v.s, y + 23, N(q), '', 'start')).join('') + K.t(170, 34, v.tit || '', 'ta');
  // Rectángulo a × b: el producto es el trabajo.
  const rect = (v, K) => { const u = 14; let h = K.r(60, 178 - v.b * u, v.a * u, v.b * u, 'fa', 2); for (let i = 1; i < v.a; i++) h += K.l(60 + i * u, 178 - v.b * u, 60 + i * u, 178, 'lr'); for (let j = 1; j < v.b; j++) h += K.l(60, 178 - j * u, 60 + v.a * u, 178 - j * u, 'lr'); return h + K.t(60 + v.a * u / 2, 196, `${N(v.a)} ${v.ea}`, 's') + K.t(52, 178 - v.b * u / 2 + 4, N(v.b), 's', 'end') + K.t(250, 30, v.tit || '', 'ta'); };
  // Camino con dos móviles.
  const via = (v, K) => K.l(30, 100, 310, 100, 'lm') + K.c(30 + v.x * 280, 100, 10, 'fA') + K.c(30 + v.y * 280, 100, 10, 'fG') + K.t(30, 130, v.i || '', 's tm', 'start') + K.t(310, 130, v.d || '', 's tm', 'end') + K.t(170, 50, v.tit || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Cada casilla es una máquina trabajando una hora: las filas son máquinas y las columnas, horas.
  const maquinas = (v, K) => {
    const X = j => 90 + 62 * j, Y = i => 34 + 36 * i, m = v.m, h = v.h, p = Math.round(v.p);
    let s = '';
    for (let i = 0; i < 4; i++) s += K.f(clip(m - i), K.t(82, Y(i) + 20, `máquina ${i + 1}`, 's tm', 'end'));
    for (let j = 0; j < 3; j++) s += K.f(clip(h - j), K.t(X(j) + 28, 24, `hora ${j + 1}`, 's tm'));
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
      let c = K.r(X(j), Y(i), 56, 30, v.c > 0.5 ? 'fa' : 'fc', 6);
      for (let k = 0; k < p; k++) c += K.c(X(j) + 12 + 8 * (k % 5), Y(i) + 10 + 10 * Math.floor(k / 5), 3, 'fG');
      s += K.f(clip(m - i) * clip(h - j), c);
    }
    s += K.f(v.p / 10, K.t(308, 58, '10', 'B tg') + K.t(308, 78, 'cada una', 's tm'));
    const dice = v.r > 0.5 ? ['8 · 10 = 80 piezas', 'to'] : m > 3 ? ['4 · 2 = 8 horas de máquina', 'ta'] : v.p > 5 ? ['60 ÷ 6 = 10 por casilla', 'tg'] : v.c > 0.5 ? ['2 · 3 = 6 horas de máquina', 'ta'] : ['entre todas: 60 piezas', ''];
    return K.f(v.t, s + K.t(170, 204, dice[0], `b ${dice[1]}`));
  };
  // Dos paquetes y lo que cuesta un solo gramo de cada uno.
  const paquetes = (v, K) => {
    const bolsa = (x, w, y, g) => `<path class="xf fa" d="M${x - w / 2} ${y + 10} L${x - w / 2 + 8} ${y} L${x + w / 2 - 8} ${y} L${x + w / 2} ${y + 10} L${x + w / 2} 94 L${x - w / 2} 94 Z"/>` + K.l(x - w / 2 + 8, y + 10, x + w / 2 - 8, y + 10, 'lm') + K.t(x, (y + 100) / 2 + 4, g, 'b ta');
    let h = K.f(v.s, bolsa(90, 92, 18, '500 g') + bolsa(250, 64, 44, '250 g') + VV.chip(90, 112, '$10 000', 'fc') + VV.chip(250, 112, '$6 000', 'fc'));
    h += K.f(v.q * (1 - clip(v.a / 5)), K.t(170, 70, '¿?', 'B tg') + K.t(170, 160, '¿cuál sale mejor?', 'tg'));
    const col = (x, val, tono, cls) => K.f(clip(val / 5), K.r(x - 24, 208 - val * 2.4, 48, val * 2.4, tono, 5) + K.t(x, 201 - val * 2.4, `$${Math.round(val)}`, `b ${cls}`));
    h += K.f(clip(v.a / 5), K.l(40, 208, 300, 208, 'lm') + K.t(170, 190, '1 gramo', 's tm')) + col(90, v.a, 'fa', 'ta') + col(250, v.b, 'fg', 'tg');
    return h + K.f(v.w, `<rect class="xl lo gr" x="38" y="12" width="104" height="204" rx="14"/>` + VV.chip(90, 232, 'más barato', 'fo'));
  };

  xpLec('icf-ma-proporcion-1', [
    ['Comparar dividiendo',
      xpMira('dibujo', 'Empecemos por la idea: una **razón** compara cuántas veces, no cuánto más.', { dib: puntos, v: { a: 2, b: 3 }, alto: 170 }, [
        ['Dos de jugo por tres de agua.', {}, '$2 : 3$'],
        ['Si duplico las dos, sabe igual.', { a: 4, b: 6 }, '$4 : 6 = 2 : 3$'],
        ['Si triplico, también: cada 2 sigue teniendo sus 3.', { a: 6, b: 9 }, '$6 : 9 = 2 : 3$'],
        ['Pero si a 2 y 3 les sumo uno a cada lado…', { a: 3, b: 4 }, '$3 : 4 \\ne 2 : 3$'],
        ['…ya no sabe igual: la razón se conserva multiplicando.', {}],
      ], 'Una razón se conserva al multiplicar o dividir las dos cantidades.'),
      xpHaz('dibujo', 'Mueve el jugo hasta que sepa igual que $3 : 2$, con 8 de agua.', { dib: puntos, v: { a: 4, b: 8 }, metas: { a: 12 }, alto: 236, manijas: [{ k: 'a', min: 1, max: 20, paso: 1, et: 'de jugo' }], lee: v => `$${v.a} : 8$`, dice: v => `Por cada 2 de agua hay ${N(v.a / 4)} de jugo.` }, 'El agua es 4 veces 2; el jugo, 4 veces 3: 12.')],
    ['Partes iguales',
      xpMira('dibujo', 'Segunda idea: para repartir se cuentan **partes iguales**.', { dib: barra, v: { n: 8, k: 3, T: 56, u: 0, tit: 'repartir 56 en razón 3 : 5', pie: '' }, alto: 150 }, [
        ['Cincuenta y seis en razón 3 a 5.', {}],
        ['Son 8 partes iguales: 3 de uno y 5 del otro.', { pie: '3 + 5 = 8 partes' }],
        ['Cada parte vale 7.', { u: 1, pie: '56 ÷ 8 = 7' }, '$56 \\div 8 = 7$'],
        ['Tres partes son 21.', { pie: '3 · 7 = 21' }, '$3 \\cdot 7 = 21$'],
        ['Cinco partes son 35; juntas dan 56.', { pie: '5 · 7 = 35' }, '$21 + 35 = 56$'],
      ], 'Suma la razón, divide el total y multiplica por cada número.'),
      xpHaz('fichas', 'Reparte 60 en razón 1 : 4. Pon lo que vale una parte y las dos cantidades.', { slots: [{ x: 66, y: 46, w: 80, et: 'una parte' }, { x: 170, y: 46, w: 80, et: 'la menor' }, { x: 274, y: 46, w: 80, et: 'la mayor' }], fichas: ['12', '12', '48', '15', '45', '30'], meta: ['12', '12', '48'], alto: 96, pista: 'Son 5 partes iguales, no 4.' }, '$60 \\div 5 = 12$; una parte es 12 y cuatro, 48.')],
    ['La escala',
      xpMira('dibujo', 'Tercera idea: una **escala** dice cuánto agranda el mapa.', { dib: barra, v: { n: 4, k: 4, T: 4, u: 0, tit: 'escala 1 : 30 000', pie: '4 cm en el mapa' }, alto: 150 }, [
        ['Cada centímetro del mapa vale 30 000 de verdad.', {}],
        ['Treinta mil centímetros son 300 metros.', { pie: '1 cm → 300 m' }, '$30\\,000 \\div 100 = 300$'],
        ['Cuatro centímetros son 1 200 metros.', { pie: '4 cm → 1 200 m' }, '$4 \\cdot 300 = 1\\,200$'],
        ['Es decir, 1.2 kilómetros.', { pie: '1.2 km' }, '$1\\,200 \\div 1\\,000 = 1.2$'],
        ['Al revés, de la realidad al mapa, se divide.', { pie: '' }],
      ], 'Del mapa a la realidad se multiplica; de la realidad al mapa, se divide.'),
      xpHaz('fichas', 'Plano 1 : 50. Pon cuánto mide de verdad una mesa de 3 cm.', { slots: [{ x: 110, y: 46, w: 90, et: 'en cm' }, { x: 230, y: 46, w: 90, et: 'en m' }], fichas: ['150', '1.5', '53', '15', '0.15'], meta: ['150', '1.5'], alto: 96, pista: 'Multiplica por 50 y después divide entre 100.' }, '$3 \\cdot 50 = 150$ cm, que son 1.5 m.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Verde y blanco van en razón 2 : 7. Hay 21 de blanco. Pon el verde y el total.', { slots: [{ x: 110, y: 46, w: 90, et: 'verde' }, { x: 230, y: 46, w: 90, et: 'total' }], fichas: ['6', '27', '16', '37', '9'], meta: ['6', '27'], alto: 96, pista: '21 son 7 partes: halla cuánto vale una.' }, 'Cada parte vale 3: verde 6, total $9 \\cdot 3 = 27$.')],
  ], 'Razón: multiplica. Reparto: partes iguales. Escala: cuánto vale un centímetro.');

  xpLec('icf-ma-proporcion-2', [
    ['De cada cien',
      xpMira('dibujo', 'Empecemos por la idea: un **porcentaje** se arma con decenas.', { dib: barra, v: { n: 10, k: 0, T: 60, u: 0, tit: 'el 35 % de 60', pie: '' }, alto: 150 }, [
        ['La barra entera son 60, el 100 %.', {}],
        ['Partida en diez, cada parte es el 10 %: 6.', { u: 1, pie: '10 % = 6' }, '$60 \\div 10 = 6$'],
        ['Tres partes son el 30 %: 18.', { k: 3, pie: '30 % = 18' }, '$3 \\cdot 6 = 18$'],
        ['El 5 % es media parte: 3.', { pie: '5 % = 3' }, '$6 \\div 2 = 3$'],
        ['Juntas, el 35 % es 21.', { pie: '35 % = 21' }, '$18 + 3 = 21$'],
      ], 'Halla el 10 % y arma con él cualquier porcentaje.'),
      xpHaz('dibujo', 'Pinta las partes que forman el 70 % de 90.', { dib: (v, K) => barra({ n: 10, k: v.k, T: 90, u: 1, tit: '', pie: `${v.k * 9}` }, K), v: { k: 2 }, metas: { k: 7 }, alto: 200, manijas: [{ k: 'k', min: 0, max: 10, paso: 1, et: 'partes' }], lee: v => `$${v.k * 10}\\,\\% = ${v.k * 9}$`, dice: () => 'Cada parte es el 10 %.' }, 'Siete partes de 9 son 63.')],
    ['Del pedazo al total',
      xpMira('dibujo', 'Segunda idea: si conoces la **parte**, puedes hallar el todo.', { dib: barra, v: { n: 5, k: 1, T: 70, u: 0, tit: '14 son el 20 %', pie: '' }, alto: 150 }, [
        ['Catorce personas son el 20 % de un grupo.', {}],
        ['El 20 % es una de cinco partes iguales.', { pie: '20 % = una de cinco' }],
        ['Si una vale 14, las cinco valen 70.', { u: 1, k: 5, pie: '5 · 14 = 70' }, '$5 \\cdot 14 = 70$'],
        ['También: 14 dividido entre 0.20.', {}, '$14 \\div 0.2 = 70$'],
        ['Sacarle el 20 % a 14 sería ir al revés.', { k: 1 }],
      ], 'Parte ÷ porcentaje (en decimal) = total.'),
      xpHaz('fichas', 'Nueve son el 30 %. Pon cuánto es el 10 % y el total.', { slots: [{ x: 110, y: 46, w: 90, et: 'el 10 %' }, { x: 230, y: 46, w: 90, et: 'el total' }], fichas: ['3', '30', '2.7', '27', '39'], meta: ['3', '30'], alto: 96, pista: 'El 30 % son tres veces el 10 %.' }, 'El 10 % es 3 y el total, 30.')],
    ['Los cambios multiplican',
      xpMira('dibujo', 'Tercera idea: cada cambio es un **factor** y los factores se multiplican.', { dib: precio, v: { a: 100, b: 100, s: 1.5, tit: '' }, alto: 160 }, [
        ['Empecemos con algo que vale 100.', {}],
        ['Sube 20 %: se multiplica por 1.20.', { b: 120, tit: '× 1.20' }, '$100 \\cdot 1.2 = 120$'],
        ['Ahora baja 20 %: se multiplica por 0.80.', { a: 120, b: 96, tit: '× 0.80' }, '$120 \\cdot 0.8 = 96$'],
        ['No volvió a 100: el segundo 20 % es de 120.', { a: 100, b: 96, tit: '−4 %' }],
        ['Para deshacer un cambio se divide entre su factor.', { tit: '' }, '$120 \\div 1.2 = 100$'],
      ], 'Subir p %: por 1 + p. Bajar p %: por 1 − p. Para volver, divide.'),
      xpHaz('dibujo', 'Un precio de 80 **baja 25 %**. Lleva la barra de ahora.', { dib: (v, K) => precio({ a: 80, b: v.b, s: 2.4 }, K), v: { b: 80 }, metas: { b: 60 }, alto: 200, manijas: [{ k: 'b', min: 20, max: 100, paso: 5, et: 'ahora' }], lee: v => `$${v.b} \\div 80 = ${N(v.b / 80)}$`, dice: v => (v.b < 80 ? `Bajó ${80 - v.b} de 80.` : 'Todavía no baja.') }, '$80 \\cdot 0.75 = 60$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un artículo de 200 sube 10 % y luego baja 50 %. Pon los dos valores.', { slots: [{ x: 110, y: 46, w: 90, et: 'después de subir' }, { x: 230, y: 46, w: 90, et: 'al final' }], fichas: ['220', '110', '120', '210', '100'], meta: ['220', '110'], alto: 96, pista: 'El 50 % se quita del precio ya subido.' }, '$200 \\cdot 1.1 = 220$ y $220 \\cdot 0.5 = 110$.')],
  ], 'Decenas para armar, división para volver y factores para los cambios.');

  xpLec('icf-ma-proporcion-3', [
    ['Crecen juntas',
      xpMira('dibujo', 'Empecemos por la idea: en una **directa** lo que vale uno no cambia.', { dib: puntos, v: { a: 2, b: 6, ea: 'kilos', eb: 'mil pesos' }, alto: 190 }, [
        ['Dos kilos cuestan 6 mil.', {}],
        ['Un kilo vale 3 mil.', { a: 1, b: 3 }, '$6 \\div 2 = 3$'],
        ['Cuatro kilos: cuatro veces 3.', { a: 4, b: 12 }, '$4 \\cdot 3 = 12$'],
        ['Se duplicaron los kilos y se duplicó el precio.', { a: 5, b: 15 }],
        ['El cociente siempre es 3: directa.', {}, '$15 \\div 5 = 3$'],
      ], 'Directa: el cociente no cambia. Halla lo que vale uno.'),
      xpHaz('fichas', '3 boletas cuestan 24 mil. Pon lo que vale una y lo que valen 7.', { slots: [{ x: 110, y: 46, w: 90, et: 'una' }, { x: 230, y: 46, w: 90, et: 'siete' }], fichas: ['8', '56', '28', '21', '72'], meta: ['8', '56'], alto: 96, pista: 'Divide para hallar una y multiplica por 7.' }, '$24 \\div 3 = 8$ y $7 \\cdot 8 = 56$.')],
    ['Una sube y la otra baja',
      xpMira('dibujo', 'Segunda idea: en una **inversa** el producto no cambia.', { dib: rect, v: { a: 4, b: 6, ea: 'obreros', tit: '24 cuadros' }, alto: 205 }, [
        ['Cuatro obreros tardan seis días.', {}, '$4 \\cdot 6 = 24$'],
        ['Cada cuadro es el trabajo de uno en un día: 24.', {}],
        ['Con ocho obreros, el mismo trabajo queda más bajo.', { a: 8, b: 3 }, '$24 \\div 8 = 3$'],
        ['Con tres, más alto: ocho días.', { a: 3, b: 8 }, '$24 \\div 3 = 8$'],
        ['El área es la misma; por eso se multiplica y se divide.', {}],
      ], 'Inversa: el producto no cambia. Más obreros, menos días.'),
      xpHaz('dibujo', '6 obreros tardan 4 días. Mueve los días hasta que **3** obreros hagan el mismo trabajo.', { dib: (v, K) => rect({ a: 3, b: v.b, ea: 'obreros', tit: `${3 * v.b} cuadros` }, K), v: { b: 3 }, metas: { b: 8 }, alto: 260, manijas: [{ k: 'b', min: 1, max: 11, paso: 1, et: 'días' }], lee: v => `$3 \\cdot ${v.b} = ${3 * v.b}$`, dice: () => 'Deben quedar 24 cuadros.' }, '$24 \\div 3 = 8$ días.')],
    ['Lo que hace uno en una hora',
      xpMira('dibujo', 'Tercera idea: con tres cantidades, baja a **una máquina en una hora**.', { dib: maquinas, v: { t: 0, c: 0, p: 0, m: 2, h: 3, r: 0 }, alto: 216 }, [
        ['Dos máquinas en tres horas hacen 60 piezas.', { t: 1 }],
        ['Son 2 por 3: seis horas de máquina.', { c: 1 }, '$2 \\cdot 3 = 6$'],
        ['Cada hora de máquina da 10 piezas.', { p: 10 }, '$60 \\div 6 = 10$'],
        ['Cuatro máquinas en dos horas: ocho horas de máquina.', { m: 4, h: 2 }, '$4 \\cdot 2 = 8$'],
        ['A diez por hora, hacen 80 piezas.', { r: 1 }, '$8 \\cdot 10 = 80$'],
      ], 'Halla lo que hace una en una hora y multiplica por lo que tengas.'),
      xpHaz('fichas', '5 vacas en 2 días dan 100 litros. Pon lo de una vaca en un día y lo de 3 vacas en 4 días.', { slots: [{ x: 110, y: 46, w: 90, et: 'una, un día' }, { x: 230, y: 46, w: 90, et: '3 vacas, 4 días' }], fichas: ['10', '120', '20', '60', '40'], meta: ['10', '120'], alto: 96, pista: '100 litros entre 10 vacas·día.' }, '$100 \\div 10 = 10$ y $3 \\cdot 4 \\cdot 10 = 120$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', '10 personas tienen agua para 9 días. Si son 15, pon las raciones y los días.', { slots: [{ x: 110, y: 46, w: 90, et: 'raciones' }, { x: 230, y: 46, w: 90, et: 'días' }], fichas: ['90', '6', '13.5', '150', '4'], meta: ['90', '6'], alto: 96, pista: 'Con más personas debe durar menos.' }, '$10 \\cdot 9 = 90$ y $90 \\div 15 = 6$.')],
  ], 'Directa: lo que vale uno. Inversa: el total que no cambia.');

  xpLec('icf-ma-proporcion-4', [
    ['Algo por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: una **tasa** es tanto por cada unidad.', { dib: paquetes, v: { s: 0, q: 0, a: 0, b: 0, w: 0 }, alto: 246 }, [
        ['500 gramos cuestan 10 000 y 250 cuestan 6 000.', { s: 1 }],
        ['El pequeño es más barato… ¿o no?', { q: 1 }],
        ['El grande sale a 20 pesos por gramo.', { a: 20 }, '$10\\,000 \\div 500 = 20$'],
        ['El pequeño, a 24.', { b: 24 }, '$6\\,000 \\div 250 = 24$'],
        ['Se compara lo que vale una unidad.', { w: 1 }],
      ], 'Para comparar, halla cuánto corresponde a una sola unidad.'),
      xpHaz('fichas', '40 dólares son 160 000 pesos. Pon cuánto vale un dólar y cuántos pesos son 15.', { slots: [{ x: 110, y: 46, w: 90, et: 'un dólar' }, { x: 230, y: 46, w: 90, et: '15 dólares' }], fichas: ['4 000', '60 000', '400', '6 000', '160 015'], meta: ['4 000', '60 000'], alto: 96, pista: 'Divide 160 000 entre 40.' }, '$160\\,000 \\div 40 = 4\\,000$ y $15 \\cdot 4\\,000 = 60\\,000$.')],
    ['Distancia, velocidad y tiempo',
      xpMira('dibujo', 'Segunda idea: la **velocidad** es kilómetros por cada hora.', { dib: via, v: { x: 0, y: 0, i: 'salida', d: '120 km', tit: '' }, alto: 150 }, [
        ['Un carro va a 60 kilómetros por hora.', { tit: '60 km/h' }],
        ['En una hora avanza 60: la mitad del camino.', { x: 0.5, tit: '1 h → 60 km' }],
        ['En dos horas, 120.', { x: 1, tit: '2 h → 120 km' }, '$60 \\cdot 2 = 120$'],
        ['Media hora es 0.5 de hora, no 0.30.', { x: 0.25, tit: '0.5 h → 30 km' }, '$60 \\cdot 0.5 = 30$'],
        ['Para el tiempo se divide: distancia entre velocidad.', {}, '$90 \\div 60 = 1.5$'],
      ], 'd = v · t; los minutos se pasan a fracción de hora.'),
      xpHaz('fichas', 'Un bus recorre 100 km a 80 km/h. Pon el tiempo en horas y los minutos de más.', { slots: [{ x: 110, y: 46, w: 90, et: 'horas' }, { x: 230, y: 46, w: 90, et: 'minutos de más' }], fichas: ['1.25', '15', '25', '0.8', '20'], meta: ['1.25', '15'], alto: 96, pista: 'La cuarta parte de una hora no son 25 minutos.' }, '$100 \\div 80 = 1.25$: una hora y 15 minutos.')],
    ['Juntos o detrás',
      xpMira('dibujo', 'Tercera idea: de frente las velocidades **se suman**; detrás, **se restan**.', { dib: via, v: { x: 0, y: 1, i: '50 km/h', d: '30 km/h', tit: '160 km los separan' }, alto: 150 }, [
        ['Dos carros salen uno hacia el otro.', {}],
        ['En una hora se acercan 80 kilómetros.', { x: 0.3125, y: 0.8125, tit: 'quedan 80 km' }, '$50 + 30 = 80$'],
        ['En dos horas se encuentran.', { x: 0.625, y: 0.625, tit: '160 ÷ 80 = 2 h' }, '$160 \\div 80 = 2$'],
        ['Si uno persigue al otro, solo cuenta la diferencia.', { x: 0, y: 0.25, i: '50 km/h', d: 'el otro va a 30 km/h', tit: '40 km de ventaja' }],
        ['Cada hora descuenta 20: lo alcanza en dos.', { x: 0.625, y: 0.625, tit: '40 ÷ 20 = 2 h' }, '$40 \\div 20 = 2$'],
      ], 'De frente: distancia ÷ suma. Detrás: ventaja ÷ diferencia.'),
      xpHaz('fichas', 'Uno va a 40 y otro lo sigue a 65; la ventaja es 75 km. Pon cuánto descuenta por hora y en cuántas lo alcanza.', { slots: [{ x: 110, y: 46, w: 90, et: 'por hora' }, { x: 230, y: 46, w: 90, et: 'horas' }], fichas: ['25', '3', '105', '2', '5'], meta: ['25', '3'], alto: 96, pista: 'Van en el mismo sentido: resta las velocidades.' }, '$65 - 40 = 25$ y $75 \\div 25 = 3$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Ida: 60 km a 20 km/h. Vuelta: 60 km a 60 km/h. Pon las horas en total y la velocidad media.', { slots: [{ x: 110, y: 46, w: 90, et: 'horas' }, { x: 230, y: 46, w: 90, et: 'media (km/h)' }], fichas: ['4', '30', '40', '3', '80'], meta: ['4', '30'], alto: 96, pista: 'Son 120 km; no promedies 20 y 60.' }, '$3 + 1 = 4$ horas y $120 \\div 4 = 30$ km/h.')],
  ], 'Una unidad para comparar, d = v · t y suma o resta según el sentido.');
}
;
//#archivo js/explora-icf-ma-2-pasos.js
// Preicfes · Matemáticas, mundo 2 «Proporciones y Porcentajes», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde
// comparar restando o dividiendo, las unidades de medida, el porcentaje como razón con 100, lo que vale uno y las horas en
// decimales, hasta las trampas que más salen (parte frente a total, porcentaje de un porcentaje, directa o inversa, unidades).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Dos filas de puntos: a de un color, b de otro.
  const filas = (v, K) => {
    const f = (n, y, cls) => Array.from({ length: Math.round(n) }, (_, i) => K.c(40 + (i % 12) * 23, y + Math.floor(i / 12) * 22, 9, cls)).join('');
    return f(v.a, 46, 'fA') + f(v.b, 118, 'fG') + K.t(24, 24, `${Math.round(v.a)} ${v.ea}`, 's ta', 'start') + K.t(24, 96, `${Math.round(v.b)} ${v.eb}`, 's tg', 'start') + K.t(316, 24, v.t || '', 's tm', 'end');
  };
  // Cuadrícula de 100.
  const cien = (v, K) => {
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(96 + (i % 10) * 14, 8 + Math.floor(i / 10) * 14, 12, 12, i < Math.round(v.k) ? 'fA' : 'fc', 2);
    return h + K.t(252, 74, `${Math.round(v.k)} %`, 'b ta', 'start') + K.t(252, 96, v.t || '', 's tm', 'start');
  };
  // Reloj: el minutero en m minutos y la parte de la hora pintada.
  const reloj = (v, K) => {
    const g = 90 - v.m * 6, [x, y] = K.at(150, 92, 64, g);
    let h = K.c(150, 92, 74, 'fc') + (v.m >= 60 ? K.c(150, 92, 70, 'fa') : K.sec(150, 92, 70, g, 90, 'fa'));
    for (let k = 0; k < 12; k++) { const [a, b] = K.at(150, 92, 66, 90 - k * 30), [c, d] = K.at(150, 92, 74, 90 - k * 30); h += K.l(a, b, c, d, 'lm'); }
    return h + K.l(150, 92, x, y, 'la gr') + K.c(150, 92, 4, 'fk') + K.t(246, 80, `${Math.round(v.m)} min`, 'b', 'start') + K.t(246, 104, `${String(Math.round(v.m / 60 * 100) / 100)} h`, 'ta', 'start');
  };

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // La escalera de las unidades: un metro en centímetros, un kilómetro en metros y el kilómetro en centímetros.
  const unidades = (v, K) => {
    let regla = K.r(30, 30, 280, 18, 'fc', 4), via = K.r(30, 90, 280, 16, 'fc', 4) + K.l(34, 98, 306, 98, 'lg d');
    for (let i = 1; i < 100; i++) regla += K.l(30 + 2.8 * i, 48, 30 + 2.8 * i, i % 10 ? 43 : 36, 'lm');
    for (let i = 1; i < 10; i++) via += K.l(30 + 28 * i, 90, 30 + 28 * i, 106, 'lm');
    let h = K.f(v.i, K.t(30, 22, '1 m', 'ta', 'start') + K.r(30, 30, 280, 18, 'fa', 4) + K.t(30, 80, '1 km', 'tg', 'start') + K.r(30, 90, 280, 16, 'fg', 4));
    h += K.f(v.a, regla + K.t(310, 22, '100 cm', 'b ta', 'end'));
    h += K.f(v.b, via + K.t(310, 80, '1 000 m', 'b tg', 'end') + VV.carro(mez(44, 236, v.b), 90, { w: 26, tono: 'ff', rueda: v.b * 720 }));
    h += K.f(v.c, K.t(170, 131, '1 km = 1 000 · 100 cm', 'tm') + K.t(170, 164, '100 000 cm', 'B ta'));
    return h + K.f(v.d, VV.chip(52, 198, 'km', 'fg') + VV.chip(170, 198, 'm', 'fa') + VV.chip(288, 198, 'cm', 'fa') + VV.flecha(80, 198, 144, 198, 'lg', { fluye: true }) + VV.flecha(196, 198, 260, 198, 'lg', { fluye: true }) +
      K.t(112, 188, '× 1 000', 's tg') + K.t(228, 188, '× 100', 's tg') + K.t(170, 232, 'de regreso se divide', 's tm'));
  };
  // 200 personas: la mitad usa transporte público y, de esa mitad, 30 van en metro.
  const metro30 = (v, K) => {
    let h = '';
    for (let c = 0; c < 20; c++) for (let f = 0; f < 10; f++) {
      const pub = c < 10 && c < v.p * 10, met = c < 10 && f < v.m * 3;
      h += K.c(44 + 13 * c + (c > 9 ? 8 : 0), 20 + 13 * f, 4.5, met ? 'fG' : pub ? 'fA' : 'fc');
    }
    h += K.f(v.p, K.l(171, 12, 171, 144, 'lm d') + K.t(104, 166, 'público: 100', 'ta')) + K.f(v.m, K.t(104, 186, 'metro: 30', 'tg'));
    h += K.f(v.t, `<rect class="xl lg d gr" x="34" y="10" width="274" height="137" rx="10"/>`) + K.f(v.t * (1 - 2 * v.at), K.t(170, 208, '30 de 200 = 15 %', 'b tg'));
    h += K.f(2 * v.at - 1, K.t(170, 208, '0.5 · 0.3 = 0.15', 'b tg'));
    return K.f(v.g, h) + K.f(v.x, K.t(170, 230, '50 % + 30 % no sirve', 'tf') + K.l(104, 226, 188, 226, 'lf'));
  };
  // Panes en fila: con lo que vale uno sale cualquier cantidad.
  const panes = (v, K) => {
    const n = v.n, N = Math.round(n), plata = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    let h = '';
    for (let i = 0; i < 8; i++) {
      const x = 30 + 40 * i;
      h += K.f(clip(n - i), `<ellipse class="xf fg" cx="${x}" cy="52" rx="17" ry="13"/>` + K.l(x - 8, 46, x - 3, 56, 'lg') + K.l(x + 2, 46, x + 7, 56, 'lg') + K.f(v.u, K.t(x, 86, '400', 's ta')));
    }
    h += K.f(clip(n), K.pl([[14, 96], [14, 104], [30 + 40 * Math.max(0, n - 1) + 16, 104], [30 + 40 * Math.max(0, n - 1) + 16, 96]], 'lm') + K.f(v.t, K.t(170, 128, `${N} panes: ${plata(N * 400)} pesos`, 'b')));
    h += K.f(v.u * (1 - 2 * v.c) * (1 - 2 * v.e), K.t(170, 160, 'uno solo: 400', 'ta'));
    h += K.f(2 * v.c - 1, K.t(170, 160, 'comprobación: 5 · 400 = 2 000', 'to'));
    return h + K.f(2 * v.e - 1, `<ellipse class="xl lf gr" cx="30" cy="82" rx="19" ry="12"/>` + K.t(170, 160, 'ojo: 400 es solo un pan', 'tf') + K.t(170, 184, 'falta multiplicar por 8', 's tf'));
  };
  // Cuatro situaciones: se duplica la primera barra y se mira qué hace la segunda.
  const dobles = (v, K) => {
    const casos = [['tela', 'precio', 2, v.a, 'directa', 'fa'], ['grifos abiertos', 'tiempo', 0.5, v.b, 'inversa', 'ff'], ['velocidad', 'tiempo', 0.5, v.c, 'inversa', 'ff'], ['edad', 'estatura', 1.2, v.d, 'ninguna', 'fc']];
    let h = '';
    casos.forEach(([a, b, f, k, dice, tono], i) => {
      const y = 22 + 54 * i;
      h += K.t(16, y, a, 's ta', 'start') + K.t(150, y, b, 's tg', 'start') + K.r(16, y + 7, 50 * (1 + clip(k)), 14, 'fa', 4) + K.r(150, y + 7, 50 * (1 + clip(k) * (f - 1)), 14, 'fg', 4);
      h += K.f(2 * k - 1, K.t(134, y + 19, '× 2', 's ta') + VV.chip(297, y + 13, dice, tono));
      h += i < 3 ? K.f(v.u, `<rect class="xl lo" x="8" y="${y - 15}" width="328" height="42" rx="9"/>`) : K.f(v.u, `<rect class="xl lf d" x="8" y="${y - 15}" width="328" height="42" rx="9"/>`);
    });
    return K.f(v.i, h);
  };
  // Tres tasas: cada total se parte en tantas partes como dice lo que va después del «por».
  const porcada = (v, K) => {
    const filas = [['150 km en 3 horas', '150 km', '50', '50 km por hora', 3, v.a, 'fa'], ['4 kilos por 18 000', '18 000', '4 500', '4 500 por kilo', 4, v.b, 'fg'], ['60 litros en 5 min', '60 L', '12', '12 L por minuto', 5, v.c, 'ff']];
    let h = K.f(v.q, K.t(170, 18, 'tasa: cuánto por cada unidad', 'ta'));
    filas.forEach(([cap, total, parte, tasa, n, k, tono], i) => {
      const y = 50 + 56 * i, hueco = 6 * clip(k), w = (292 - hueco * (n - 1)) / n;
      h += K.t(24, y - 7, cap, 's tm', 'start') + K.f(2 * k - 1, K.t(316, y - 7, tasa, v.p > 0.5 ? 's tg' : 's', 'end'));
      h += K.f(1 - 2 * k, K.r(24, y, 292, 24, tono, 5));
      for (let j = 0; j < n; j++) h += K.f(k, K.r(24 + j * (w + hueco), y, w, 24, tono, 5) + K.f(2 * k - 1, K.t(24 + j * (w + hueco) + w / 2, y + 17, parte, 's')));
      h += K.f(1 - 2 * k, K.t(170, y + 17, total, 's'));
      h += K.f(v.p, `<rect class="xl lg gr" x="22" y="${y - 2}" width="${K.n(w + 4)}" height="28" rx="7"/>`);
    });
    return K.f(v.i, h);
  };
  // Un tren que cruza en una hora: para pasar a metros por minuto cambian las dos unidades.
  const tren = (v, K) => {
    let h = K.t(120, 38, v.a > 0.5 ? '90 000 m' : '90 km', 'B ta') + K.l(66, 52, 174, 52, 'gr') + K.t(120, 80, v.b > 0.5 ? '60 min' : '1 hora', 'B tg');
    h += K.f(v.u, `<rect class="xl la d gr" x="56" y="10" width="128" height="36" rx="9"/><rect class="xl lg d gr" x="56" y="58" width="128" height="32" rx="9"/>` + K.t(262, 34, 'cambia', 's ta') + K.t(262, 80, 'cambia', 's tg'));
    h += K.f(v.r, VV.chip(170, 116, '1 500 m por minuto', 'fo'));
    let t = '';
    for (let i = 0; i <= 60; i++) t += K.l(24 + 4.8 * i, 176, 24 + 4.8 * i, 183, 'lm');
    h += K.l(20, 174, 318, 174, 'gr') + K.f(v.b, t) + K.f(1 - 2 * v.r, K.t(24, 200, 'salida', 's tm', 'start')) + K.t(312, 200, v.b > 0.5 ? '60 min' : '1 hora', 's tm', 'end');
    const x = 24 + clip(v.x) * 252;
    // La lupa: el primer minuto de la vía, agrandado.
    h += K.f(v.r, K.l(24, 174, 28.8, 174, 'lf gr') + K.l(24, 186, 24, 208, 'lf d') + K.l(29, 186, 170, 208, 'lf d') + K.l(24, 210, 170, 210, 'lf gr') + K.t(24, 228, 'un minuto: 1 500 m', 's tf', 'start'));
    h += K.r(x, 150, 22, 19, 'fa', 4) + K.r(x + 25, 156, 14, 13, 'fa', 3) + K.c(x + 6, 170, 4, 'fk') + K.c(x + 17, 170, 4, 'fk') + K.c(x + 32, 170, 4, 'fk');
    return h + K.f(v.w, K.t(170, 250, 'cambiar solo arriba no sirve', 'tf'));
  };

  xpAmplia('icf-ma-proporcion-1', {
    conecta: 'icf-ma-base-2',
    desde: [
      ['Desde cero: comparar restando o dividiendo',
        xpMira('dibujo', 'Hay dos maneras de comparar dos cantidades: **restando** (cuánto más) y **dividiendo** (cuántas veces).', { dib: filas, v: { a: 6, b: 2, ea: 'canicas de Juan', eb: 'canicas de Leo', t: '' }, alto: 150 }, [
          ['Con las fracciones partiste en partes iguales. Ahora vas a comparar dos cantidades: hay dos formas.', {}],
          ['Juan tiene 6 canicas y Leo tiene 2. Restando, Juan tiene 4 más.', { t: '6 − 2 = 4' }, '$6 - 2 = 4$'],
          ['Dividiendo, Juan tiene 3 veces las de Leo. Esa comparación es una razón.', { t: '6 ÷ 2 = 3' }, '$6 \\div 2 = 3$'],
          ['Se escribe 6 : 2 y se lee «6 a 2». Vale lo mismo que 3 : 1.', { t: '6 : 2 = 3 : 1' }, '$6 : 2 = 3 : 1$'],
          ['El orden importa: Leo frente a Juan es 2 : 6, o sea 1 : 3.', { t: '2 : 6 = 1 : 3' }],
        ], 'Una razón compara dividiendo: cuántas veces cabe una cantidad en la otra.'),
        xpHaz('fichas', 'En un salón hay 12 niñas y 8 niños. Pon cuántas niñas **más** hay y la **razón** de niñas a niños, simplificada.', { slots: fila('cuántas más', 'razón'), fichas: ['4', '3 : 2', '2 : 3', '12 : 20', '20'], meta: ['4', '3 : 2'], alto: 96, pista: 'La primera se resta. La segunda se divide y se simplifica, con las niñas primero.' }, '$12 - 8 = 4$ y $12 : 8 = 3 : 2$.')],
      ['Desde cero: unidades de medida',
        xpMira('dibujo', 'Las escalas mezclan **centímetros**, **metros** y **kilómetros**. Antes de usarlas hay que saber pasar de una a otra.', { dib: unidades, v: { i: 0, a: 0, b: 0, c: 0, d: 0 }, alto: 238 }, [
          ['Para usar un mapa hay que pasar de una unidad de medida a otra.', { i: 1 }],
          ['Un metro, más o menos un paso largo, tiene 100 centímetros.', { a: 1 }],
          ['Un kilómetro, unas diez cuadras, tiene 1 000 metros.', { b: 1 }],
          ['Entonces un kilómetro tiene 1 000 veces 100 centímetros.', { c: 1 }, '$1\\,000 \\cdot 100 = 100\\,000$'],
          ['De una unidad grande a una pequeña se multiplica; de pequeña a grande, se divide.', { d: 1 }],
        ], '1 m = 100 cm y 1 km = 1 000 m: de grande a pequeña se multiplica.'),
        xpHaz('fichas', 'Pasa **3.5 m** a centímetros y **2 500 m** a kilómetros.', { slots: fila('3.5 m en cm', '2 500 m en km'), fichas: ['350', '2.5', '35', '25', '0.35'], meta: ['350', '2.5'], alto: 96, pista: 'Metros a centímetros: la unidad se achica. Metros a kilómetros: la unidad crece.' }, '$3.5 \\cdot 100 = 350$ y $2\\,500 \\div 1\\,000 = 2.5$.')],
    ],
    despues: [
      ['Más difícil: la parte y el total',
        xpMira('dibujo', 'Una razón 2 : 3 compara **parte con parte**. Para saber qué fracción del **total** es cada una, hay que sumar.', { dib: filas, v: { a: 2, b: 3, ea: 'de azul', eb: 'de blanco', t: '' }, alto: 150 }, [
          ['Una pintura lleva azul y blanco en razón 2 : 3: dos de azul por cada tres de blanco.', {}],
          ['Un grupo completo tiene 2 más 3: cinco tarros.', { t: 'grupo de 5' }, '$2 + 3 = 5$'],
          ['El azul es 2 de cada 5, no 2 de cada 3.', { t: 'azul: 2 de 5' }, '$\\tfrac{2}{5} = 40\\,\\%$'],
          ['Con 20 tarros hay 4 grupos: 8 de azul y 12 de blanco.', { a: 8, b: 12, t: '4 grupos' }, '$4 \\cdot 2 = 8 \\quad 4 \\cdot 3 = 12$'],
          ['Parte a parte es 2 : 3; parte al total es 2 de 5. No las cruces.', {}],
        ], 'Para la parte del total, suma los números de la razón.'),
        xpHaz('hoja', 'En un barrio, los perros y los gatos están en razón **3 : 1**. Subraya qué parte de **todas** las mascotas son gatos.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Un tercio.'], ['Un cuarto.'], ['Tres cuartos.']], pista: 'Un grupo completo tiene los perros y los gatos juntos. ¿Cuántas mascotas son?' }, 'Cada grupo tiene 4 mascotas y 1 es gato: un cuarto.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un mapa está a escala 1 : 20 000 y dos parques quedan a 6 cm en el mapa. ¿Cuál procedimiento da bien la distancia real?', { letras: ['A', 'B', 'C', 'D'], paras: [['6 · 20 000 = 120 000 cm, que son 12 km.'], ['6 · 20 000 = 120 000 cm, que son 1.2 km.'], ['20 000 ÷ 6 ≈ 3 333 cm.'], ['6 + 20 000 = 20 006 cm.']] }, [
        ['La escala dice: 1 cm del mapa son 20 000 cm de verdad.', {}],
        ['Del mapa a la realidad se multiplica. C divide: va al revés.', { luz: [2], nota: { 2: 'al revés' } }],
        ['D suma. Una escala nunca se suma: es una razón.', { luz: [3], nota: { 3: 'suma' } }],
        ['A multiplica bien, pero se equivoca al pasar a kilómetros. Unidades mezcladas.', { luz: [0], nota: { 0: 'unidades' } }],
        ['120 000 cm son 1 200 m, o sea 1.2 km. B es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$120\\,000 \\div 100\\,000 = 1.2$'],
      ], 'Multiplica por la escala y revisa con cuidado el cambio de unidad.'),
      xpHaz('hoja', 'En un plano a escala 1 : 200, una pared mide 4.5 cm. Subraya cuánto mide de verdad.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['900 m'], ['9 m'], ['44.4 cm'], ['204.5 cm']], pista: 'Multiplica por la escala y fíjate en qué unidad queda el resultado antes de pasarlo.' }, '$4.5 \\cdot 200 = 900$ cm, que son 9 m.')],
    cierre: 'Una razón compara dividiendo; la escala multiplica, y al final se revisa la unidad.',
  });

  xpAmplia('icf-ma-proporcion-2', {
    conecta: 'icf-ma-proporcion-1',
    desde: [
      ['Desde cero: el porcentaje es una razón',
        xpMira('dibujo', 'Un **porcentaje** es una razón contra 100. Por eso se puede escribir como fracción o como decimal.', { dib: cien, v: { k: 0, t: '' }, alto: 160 }, [
          ['En la lección de razones viste que una razón compara dividiendo.', {}],
          ['Un porcentaje es una razón contra 100: el 25 % es 25 de cada 100.', { k: 25 }, '$25\\,\\% = \\tfrac{25}{100}$'],
          ['Como decimal, el punto se corre dos lugares: el 25 % es 0.25.', { t: '0.25' }, '$\\tfrac{25}{100} = 0.25$'],
          ['25 de 100 es la cuarta parte de la cuadrícula: un cuarto.', { t: 'un cuarto' }, '$\\tfrac{25}{100} = \\tfrac14$'],
          ['El 10 % es una fila de diez: la décima parte del total.', { k: 10, t: 'un décimo' }],
          ['Por eso sacar el 10 % de algo es dividirlo entre 10.', {}, '$10\\,\\% \\text{ de } 350 = 35$'],
        ], 'El p % es p de cada 100: sirve como fracción o como decimal.'),
        xpHaz('fichas', 'Escribe el **40 %** como decimal y como fracción simplificada.', { slots: fila('decimal', 'fracción'), fichas: ['0.4', '2/5', '4.0', '40/10', '0.04'], meta: ['0.4', '2/5'], alto: 96, pista: 'El 40 % es 40 de cada 100. Corre el punto y simplifica la fracción.' }, '$\\tfrac{40}{100} = 0.4 = \\tfrac25$.')],
    ],
    despues: [
      ['Más difícil: el porcentaje de un porcentaje',
        xpMira('dibujo', 'Cuando un porcentaje se saca de **otro grupo**, ya no es del total: los porcentajes se **multiplican**.', { dib: metro30, v: { g: 0, p: 0, m: 0, t: 0, at: 0, x: 0 }, alto: 238 }, [
          ['De 200 personas, el 50 % usa transporte público, y de esas, el 30 % va en metro.', { g: 1 }],
          ['El primer porcentaje es de todos: el 50 % de 200 son 100.', { p: 1 }],
          ['El segundo es de esos 100, no de los 200: el 30 % de 100 son 30.', { m: 1 }],
          ['Del total, 30 de 200 son el 15 %.', { t: 1 }, '$\\tfrac{30}{200} = 15\\,\\%$'],
          ['Atajo: se multiplican los porcentajes como decimales.', { at: 1 }, '$0.5 \\cdot 0.3 = 0.15$'],
          ['Sumar el 50 % y el 30 % sería mezclar totales distintos.', { x: 1 }],
        ], 'Un porcentaje de otro porcentaje se multiplica, no se suma.'),
        xpHaz('fichas', 'En un colegio de 400, el 25 % juega fútbol y, de esos, el 40 % es de once. Pon cuántos juegan fútbol y cuántos de ellos son de once.', { slots: fila('fútbol', 'de once'), fichas: ['100', '40', '160', '65', '260'], meta: ['100', '40'], alto: 96, pista: 'El 40 % se saca de los que juegan fútbol, no de todo el colegio.' }, 'El 25 % de 400 es 100, y el 40 % de 100 es 40.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tienda rebaja un 30 % y luego otro 20 % sobre el precio rebajado. Pedro dice que en total rebajaron el 50 %. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 30 % + 20 % = 50 %.'], ['No, porque el 20 % se saca del precio ya rebajado: la rebaja total es del 44 %.'], ['Sí, porque las dos rebajas se hacen sobre el mismo precio.'], ['No, porque la rebaja total es del 10 %.']] }, [
        ['Haz tu cuenta con un precio fácil: 100 000 pesos.', {}],
        ['Baja 30 %: quedan 70 000. Luego baja 20 % de 70 000: quedan 56 000.', {}, '$100\\,000 \\cdot 0.7 \\cdot 0.8 = 56\\,000$'],
        ['Rebajaron 44 000 de 100 000: el 44 %. Pedro no tiene razón.', {}],
        ['A y C suman los porcentajes como si fueran del mismo precio. Trampa.', { luz: [0, 2], nota: { 0: 'suma', 2: 'premisa falsa' } }],
        ['D resta los porcentajes: no sale de ninguna cuenta del problema.', { luz: [3], nota: { 3: 'resta' } }],
        ['B dice No y da la cuenta correcta. Esa es.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Prueba con 100 y aplica los cambios uno después del otro.'),
      xpHaz('hoja', 'Un salario sube el 10 % un año y el 10 % el siguiente. Juan dice que en total subió el 21 %. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['No, subió el 20 %, porque 10 + 10 = 20.'], ['Sí, porque el segundo 10 % se saca del salario ya subido: 1.1 · 1.1 = 1.21.'], ['No, subió el 11 %.'], ['Sí, porque al subir dos veces siempre se suma un 1 % de más.']], pista: 'Prueba con un salario de 100 y aplica las dos subidas, una después de la otra.' }, '$100 \\to 110 \\to 121$: subió el 21 %.')],
    cierre: 'El porcentaje es una razón con 100; un porcentaje de otro y los cambios seguidos se multiplican.',
  });

  xpAmplia('icf-ma-proporcion-3', {
    conecta: 'icf-ma-proporcion-1',
    desde: [
      ['Desde cero: lo que vale uno',
        xpMira('dibujo', 'Casi todas las cuentas de proporción se resuelven con una pregunta: **¿cuánto vale uno solo?** A eso se le llama valor unitario.', { dib: panes, v: { n: 0, t: 0, u: 0, c: 0, e: 0 }, alto: 194 }, [
          ['En la lección de razones viste que una razón se conserva al multiplicar las dos cantidades.', { n: 5 }],
          ['Si 5 panes cuestan 2 000 pesos, ¿cuánto cuestan 8? Primero, uno solo.', { t: 1 }],
          ['Un pan vale 2 000 entre 5: 400 pesos. Ese es el valor unitario.', { u: 1 }, '$2\\,000 \\div 5 = 400$'],
          ['Con el unitario, cualquier cantidad sale multiplicando: 8 panes son 3 200.', { n: 8 }, '$8 \\cdot 400 = 3\\,200$'],
          ['Y se comprueba: 5 panes por 400 dan los 2 000 del comienzo.', { n: 5, c: 1 }],
          ['El error típico es hallar el unitario y olvidar multiplicar.', { n: 8, c: 0, e: 1 }],
        ], 'Halla lo que vale uno y multiplica por lo que pides.'),
        xpHaz('fichas', '6 cuadernos cuestan 21 000 pesos. Pon lo que vale **uno** y lo que valen **10**.', { slots: fila('uno', 'diez'), fichas: ['3 500', '35 000', '2 100', '210 000', '3 000'], meta: ['3 500', '35 000'], alto: 96, pista: 'Reparte el precio entre los 6 cuadernos y después multiplica.' }, '$21\\,000 \\div 6 = 3\\,500$ y $10 \\cdot 3\\,500 = 35\\,000$.')],
    ],
    despues: [
      ['Más difícil: ¿directa o inversa?',
        xpMira('dibujo', 'Antes de hacer una regla de tres hay que saber de qué tipo es. Una prueba sencilla: **duplica** una cantidad y mira la otra.', { dib: dobles, v: { i: 0, a: 0, b: 0, c: 0, d: 0, u: 0 }, alto: 214 }, [
          ['Pregunta clave: si una cantidad se duplica, ¿qué le pasa a la otra?', { i: 1 }],
          ['El doble de tela cuesta el doble: directa.', { a: 1 }],
          ['El doble de grifos llena el tanque en la mitad del tiempo: inversa.', { b: 1 }],
          ['Al doble de velocidad se tarda la mitad: inversa.', { c: 1 }],
          ['A los 20 años no se mide el doble que a los 10: no es proporcional.', { d: 1 }],
          ['Usa la regla de tres solo si la relación es proporcional de verdad.', { u: 1 }],
        ], 'Duplica una: si la otra se duplica es directa; si queda a la mitad, inversa.'),
        xpHaz('hoja', 'Subraya la situación de proporción **inversa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Galones de gasolina y kilómetros recorridos.'], ['Pintores y días para pintar una casa.'], ['Horas trabajadas y pago, a 8 000 la hora.']], pista: 'Duplica la primera cantidad de cada una y mira si la otra crece o se achica.' }, 'El doble de pintores tarda la mitad de días.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', '4 pintores pintan un muro en 6 horas. Sofía calcula para 8 así: 1) es directa; 2) 4/8 = 6/x; 3) x = 12 horas. ¿Dónde está el error?', { letras: ['A', 'B', 'C', 'D'], paras: [['En el paso 1: más pintores tardan menos, es inversa.'], ['En el paso 2: debió escribir 4/6 = 8/x.'], ['En el paso 3: de 4/8 = 6/x sale x = 3.'], ['No hay error: tardan 12 horas.']] }, [
        ['Antes de mirar los pasos piensa: con más pintores, ¿tardan más o menos?', {}],
        ['Tardan menos. Así que 12 horas, el doble, no puede ser.', { luz: [3], nota: { 3: 'no cuadra' } }],
        ['El paso 3 está bien hecho para su ecuación: de 4x = 48 sale x = 12.', { luz: [2], nota: { 2: 'cuenta bien' } }],
        ['B cambia la ecuación, pero sigue tratándola como directa.', { luz: [1], nota: { 1: 'sigue directa' } }],
        ['El error nace en el paso 1: es inversa. El trabajo es 24, y entre 8 da 3 horas.', { luz: [0], nota: { 0: 'correcta' } }, '$4 \\cdot 6 = 24 \\quad 24 \\div 8 = 3$'],
      ], 'Antes de seguir los pasos, decide tú si es directa o inversa.'),
      xpHaz('hoja', 'Un carro a 60 km/h tarda 3 h. Leo calcula a 90 km/h: 1) más velocidad, menos tiempo; 2) 60 · 3 = 180 km; 3) 180 · 90 = 16 200 h. ¿Dónde falla?', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['En el paso 1.'], ['En el paso 2.'], ['En el paso 3: debió dividir, 180 ÷ 90 = 2 horas.'], ['En ninguno.']], pista: 'Revisa si el resultado final cuadra con lo que el mismo Leo dijo en el paso 1.' }, 'El camino mide 180 km: a 90 km/h tarda 2 horas.')],
    cierre: 'Unitario y multiplicar en la directa; producto fijo en la inversa; y antes, decide cuál es.',
  });

  xpAmplia('icf-ma-proporcion-4', {
    conecta: 'icf-ma-proporcion-3',
    desde: [
      ['Desde cero: qué es una tasa',
        xpMira('dibujo', 'Una **tasa** es un valor unitario con nombre propio: cuánto de algo hay **por cada** unidad de otra cosa.', { dib: porcada, v: { i: 0, q: 0, a: 0, b: 0, c: 0, p: 0 }, alto: 192 }, [
          ['En la lección de regla de tres viste que todo empieza por lo que vale uno.', { i: 1 }],
          ['Una tasa dice cuánto de algo hay por cada unidad de otra cosa.', { q: 1 }],
          ['Una moto recorre 150 km en 3 horas: 50 km por cada hora.', { a: 1 }, '$150 \\div 3 = 50$'],
          ['Un bulto de 4 kilos cuesta 18 000: 4 500 pesos por kilo.', { b: 1 }, '$18\\,000 \\div 4 = 4\\,500$'],
          ['Una llave echa 60 litros en 5 minutos: 12 litros por minuto.', { c: 1 }, '$60 \\div 5 = 12$'],
          ['La palabra «por» te dice qué va abajo al dividir.', { p: 1 }],
        ], 'Tasa: lo de arriba dividido entre lo que va después del «por».'),
        xpHaz('fichas', 'Un ciclista hace 36 km en 2 horas y una bomba saca 90 litros en 6 minutos. Pon las dos tasas.', { slots: fila('km por hora', 'litros por minuto'), fichas: ['18', '15', '72', '540', '34'], meta: ['18', '15'], alto: 96, pista: 'Divide lo que se recorre o se saca entre el tiempo que tarda.' }, '$36 \\div 2 = 18$ y $90 \\div 6 = 15$.')],
      ['Desde cero: horas y minutos',
        xpMira('dibujo', 'Las velocidades van en horas, pero los relojes cuentan minutos. Un minuto es la **sexagésima** parte de una hora.', { dib: reloj, v: { m: 60 }, alto: 190 }, [
          ['Una hora tiene 60 minutos: es la vuelta completa del minutero.', {}],
          ['Media hora son 30 minutos: la mitad de la vuelta, 0.5 horas.', { m: 30 }, '$\\tfrac{30}{60} = 0.5$'],
          ['Un cuarto de hora son 15 minutos: 0.25 horas.', { m: 15 }, '$\\tfrac{15}{60} = 0.25$'],
          ['45 minutos son tres cuartos de hora: 0.75 horas, no 0.45.', { m: 45 }, '$\\tfrac{45}{60} = 0.75$'],
          ['Para pasar minutos a horas siempre se divide entre 60.', { m: 20 }, '$\\tfrac{20}{60} = \\tfrac13$'],
        ], 'Minutos a horas: divide entre 60. Media hora es 0.5, no 0.30.'),
        xpHaz('dibujo', 'Mueve el minutero hasta marcar **0.75** horas.', { dib: reloj, v: { m: 10 }, metas: { m: 45 }, alto: 240, manijas: [{ k: 'm', min: 0, max: 60, paso: 5, et: 'minutos' }],
          lee: v => `$\\tfrac{${v.m}}{60} = ${Math.round(v.m / 60 * 100) / 100} \\text{ h}$`, dice: () => 'Cada hora tiene 60 minutos.' }, '0.75 de 60 minutos son 45 minutos.')],
    ],
    despues: [
      ['Más difícil: cambiar las dos unidades',
        xpMira('dibujo', 'En una tasa hay **dos** unidades. Si te la piden en otras, hay que cambiar **las dos**: la de arriba y la de abajo.', { dib: tren, v: { x: 0, u: 0, a: 0, b: 0, r: 0, w: 0 }, alto: 256 }, [
          ['Un tren va a 90 km/h. ¿Cuántos metros avanza en un minuto?', { x: 1 }],
          ['Cambian las dos unidades: kilómetros a metros y horas a minutos.', { u: 1 }],
          ['Primero arriba: 90 km son 90 000 metros en una hora.', { a: 1 }, '$90 \\cdot 1\\,000 = 90\\,000$'],
          ['Después abajo: una hora tiene 60 minutos, así que se divide entre 60.', { b: 1 }],
          ['Son 1 500 metros por cada minuto.', { r: 1, x: 0.0167 }, '$90\\,000 \\div 60 = 1\\,500$'],
          ['Si solo cambias una unidad, el resultado queda mezclado y falla.', { w: 1 }],
        ], 'Para cambiar una tasa, cambia la unidad de arriba y la de abajo.'),
        xpHaz('fichas', 'Una llave echa 12 litros por minuto. Pon cuántos litros echa en **una hora** y en **media hora**.', { slots: fila('una hora', 'media hora'), fichas: ['720', '360', '72', '12', '6'], meta: ['720', '360'], alto: 96, pista: 'Una hora son 60 minutos y media hora, 30.' }, '$12 \\cdot 60 = 720$ y $12 \\cdot 30 = 360$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se quiere saber cuánto tarda un bus de A a B. Se sabe que sale a las 6:00 y que va a 60 km/h. ¿Qué dato **falta**?', { letras: ['A', 'B', 'C', 'D'], paras: [['La hora de llegada de otro bus.'], ['La distancia entre A y B.'], ['El precio del pasaje.'], ['Ninguno: con la velocidad basta.']] }, [
        ['Para el tiempo se usa distancia entre velocidad. Revisa cuál de las dos tienes.', {}, '$t = d \\div v$'],
        ['La velocidad está: 60 km/h. Falta la distancia.', {}],
        ['D dice que basta la velocidad: sin distancia no hay qué dividir.', { luz: [3], nota: { 3: 'no basta' } }],
        ['C es un dato real de un viaje, pero no entra en la cuenta.', { luz: [2], nota: { 2: 'no sirve' } }],
        ['A habla de otro bus: no dice nada de este viaje.', { luz: [0], nota: { 0: 'otro viaje' } }],
        ['B es lo que falta: con ella, el tiempo es la distancia entre 60.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Escribe la cuenta que harías y mira qué número te falta para hacerla.'),
      xpHaz('hoja', 'Se quiere saber cuántos dólares se reciben por 500 000 pesos. Subraya el dato que hace falta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['Cuántos pesos vale un dólar ese día.'], ['Cuánto costaba el dólar hace un año.'], ['El precio de lo que se va a comprar.'], ['Ninguno: un dólar siempre vale lo mismo.']], pista: 'Piensa en la tasa que une los pesos con los dólares y en qué momento se usa.' }, 'Con la tasa del día: dólares = pesos ÷ pesos por dólar.')],
    cierre: 'Tasa es tanto por cada uno; los minutos se pasan a horas y se cambian las dos unidades a la vez.',
  });
}
;
//#archivo js/explora-icf-ma-3.js
// Preicfes · Matemáticas, mundo 3 «Conteo y Probabilidad» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  // Árbol de a ramas y, en cada una, b: se ve la primera o las dos partes.
  const arbol = (v, K) => {
    let h = ''; const a = Math.round(v.a), b = Math.round(v.b), n = a * b, Y = k => 24 + (k + 0.5) * 160 / n;
    for (let i = 0; i < a; i++) { const y = Y(i * b + (b - 1) / 2); h += K.l(40, 104, 140, y, 'lg gr') + K.c(140, y, 6, 'fA'); for (let j = 0; j < b; j++) h += K.f(v.f, K.l(140, y, 260, Y(i * b + j), 'lm') + K.c(260, Y(i * b + j), 5, 'fG')); }
    return h + K.c(40, 104, 7, 'fF') + K.f(v.f, K.t(300, 108, n, 'b tg')) + K.t(170, 204, v.t || '', 's ta');
  };
  // Dos círculos que se cruzan: solo a, los dos, solo b.
  const venn = (v, K) => K.c(140, 100, 70, 'fa') + K.c(210, 100, 70, 'fg') + K.t(105, 106, v.a, 'b') + K.t(245, 106, v.b, 'b') + K.f(v.f, K.t(175, 106, v.m, 'b tf')) + K.t(170, 196, v.t || '', 's ta');
  // Bolsa: k de un color entre n; las primeras se marcan.
  const bolsa = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => K.c(58 + (i % 8) * 32, 60 + Math.floor(i / 8) * 36, 12, i < Math.round(v.k) ? 'fA' : 'fG')).join('') + K.t(170, 160, v.t || '', 'ta');
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 80, et: e }));

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  // Buses y trenes: con «y» cada bus se une con cada tren; con «o» se escoge uno solo entre todos.
  const eleccion = (v, K) => {
    const YB = i => 48 + 34 * i, YT = j => 30 + 27 * j;
    let h = '', l = '';
    for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) l += K.f(clip(v.y * 24 - (i * 6 + j)), K.l(80, YB(i) + 11, 260, YT(j) + 11, 'lm'));
    h += K.f(clip(v.y * 2), l);
    let m = K.t(55, 20, 'buses', 'ta') + K.t(285, 20, 'trenes', 'tg');
    for (let i = 0; i < 4; i++) m += K.r(30, YB(i), 50, 22, 'fa', 6) + K.t(55, YB(i) + 16, `B${i + 1}`, 's') + K.c(40, YB(i) + 23, 3, 'fk') + K.c(70, YB(i) + 23, 3, 'fk');
    for (let j = 0; j < 6; j++) m += K.r(260, YT(j), 50, 22, 'fg', 6) + K.t(285, YT(j) + 16, `T${j + 1}`, 's');
    h += K.f(v.a, m);
    h += K.f(2 * v.y - 1, K.r(122, 76, 96, 32, 'fc', 10) + K.t(170, 98, '24 viajes', 'b ta'));
    h += K.f(v.o, `<rect class="xl lg d gr" x="20" y="28" width="70" height="154" rx="12"/><rect class="xl lg d gr" x="250" y="24" width="70" height="170" rx="12"/>` + K.t(170, 86, '10 opciones', 'b tg') + K.t(170, 110, 'eliges una', 's tm') +
      VV.flecha(150, 124, 92, YB(1) + 11, 'lg gr', { fluye: true }) + VV.punto(82, YB(1) + 11, 'fG', 5));
    h += K.f(v.q, VV.chip(88, 209, 'y: 4 · 6 = 24', 'fa') + VV.chip(252, 209, 'o: 4 + 6 = 10', 'fg'));
    return h + K.f(v.r, K.t(170, 236, '«y» multiplica · «o» suma', 'b'));
  };
  // Cuatro situaciones en las que dos cosas cambian de lugar: ¿resulta otra cosa o la misma?
  const cambia = (v, K) => {
    const P = [[6, 4], [176, 4], [6, 116], [176, 116]], keys = [v.a, v.b, v.c, v.d];
    const nom = ['oro y plata', 'dos sabores', 'clave de 3', 'equipo de 4'], importa = [true, false, true, false];
    let h = '';
    P.forEach(([x, y], i) => {
      const cx = x + 79, cy = y + 46, t = clip(keys[i]), sube = Math.sin(Math.PI * t);
      h += K.r(x, y, 158, 106, 'fc', 12) + K.t(cx, y + 16, nom[i], 's');
      if (i === 0) {
        h += K.r(cx - 42, cy + 4, 36, 22, 'fg', 4) + K.r(cx + 6, cy + 10, 36, 16, 'fz', 3) + K.t(cx - 24, cy + 20, '1.º', 's') + K.t(cx + 24, cy + 22, '2.º', 's');
        h += VV.bola(cx - 24 + 48 * t, cy - 6 - 8 * sube, 9, 'fa', 'A') + VV.bola(cx + 24 - 48 * t, cy - 6 + 12 * sube, 9, 'ff', 'B');
      } else if (i === 1) {
        h += K.p([[cx - 20, cy + 4], [cx + 20, cy + 4], [cx + 13, cy + 28], [cx - 13, cy + 28]], 'fa') +
          K.c(cx + 20 * sube, cy - 3 - 15 * t, 9, 'fG') + K.c(cx - 20 * sube, cy - 18 + 15 * t, 9, 'fF');
      } else if (i === 2) {
        [['1', -34 + 68 * t, -22 * sube], ['2', 0, 0], ['3', 34 - 68 * t, 22 * sube]].forEach(([d, dx, dy]) => { h += K.r(cx + dx - 12, cy - 4 + dy, 24, 20, 'fa', 5) + K.t(cx + dx, cy + 12 + dy, d, 'b'); });
      } else {
        ['A', 'B', 'C', 'D'].forEach((n, k) => { const [px, py] = K.at(cx, cy + 2, 17, 90 * k + 180 * t); h += VV.bola(px, py, 9, 'fg', n); });
      }
      const dice = v.e > 0.5 ? (importa[i] ? 'permutación' : 'combinación') : importa[i] ? 'importa' : 'no importa';
      h += K.f(2 * t - 1, VV.chip(cx, y + 89, dice, importa[i] ? 'ff' : 'fa'));
    });
    return h;
  };
  // Siete corredoras y tres puestos: cada puesto que se llena deja una opción menos.
  const podio = (v, K) => {
    const X = i => 41 + 43 * i, sube = { 3: [170, 118, v.a], 1: [90, 134, v.b], 5: [250, 144, v.c] };
    let h = K.r(60, 150, 60, 42, 'fc', 5) + K.r(140, 134, 60, 58, 'fg', 5) + K.r(220, 160, 60, 32, 'ff', 5) + K.t(90, 208, 'plata', 's tm') + K.t(170, 208, 'oro', 's tm') + K.t(250, 208, 'bronce', 's tm');
    h += K.f(2 * v.a - 1, K.t(170, 172, '7', 'B')) + K.f(2 * v.b - 1, K.t(90, 180, '6', 'B')) + K.f(2 * v.c - 1, K.t(250, 184, '5', 'B'));
    const quedan = 7 - [v.a, v.b, v.c].filter(x => x > 0.5).length;
    for (let i = 0; i < 7; i++) { const s = sube[i], t = s ? clip(s[2]) : 0; h += K.f(v.r, VV.bola(mez(X(i), s ? s[0] : 0, t), mez(52, s ? s[1] : 0, t), 13, t > 0.5 ? 'fa' : 'fc', i + 1)); }
    h += K.f(v.r * (1 - 2 * v.t), K.t(14, 94, `quedan ${quedan}`, 's tm', 'start'));
    return h + K.f(v.t, K.t(170, 22, '7 · 6 · 5 = 210', 'b to'));
  };
  // Tres personas en seis órdenes son un solo grupo; por eso se divide.
  const seisUno = (v, K) => {
    const ORD = ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'];
    let h = K.f(v.g, ['A', 'B', 'C'].map((n, i) => VV.bola(136 + 34 * i, 22, 13, ['fa', 'fg', 'ff'][i], n)).join(''));
    ORD.forEach((s, i) => { const x = 70 + 100 * (i % 3), y = 50 + 36 * Math.floor(i / 3); h += K.f(clip(v.o * 6 - i), K.r(x - 34, y, 68, 28, v.s > 0.5 ? 'fa' : 'fc', 7) + K.t(x, y + 20, s, 'b')); });
    h += K.f(v.s, `<rect class="xl lg d gr" x="24" y="42" width="292" height="80" rx="22"/>` + K.t(170, 140, 'un solo grupo: 6 órdenes', 'tg'));
    let b = '';
    for (let i = 0; i < 35; i++) b += K.f(clip(v.n * 35 - i), K.r(31 + 8 * i, 152, 6, 18, 'fa', 2));
    h += K.f(v.n, b + K.t(170, 190, '210 ÷ 6 = 35 grupos', 'ta'));
    let d = '';
    for (let i = 0; i < 7; i++) d += K.c(74 + 32 * i, 214, 9, i < 5 ? 'fA' : 'fG');
    return h + K.f(v.m, d + `<rect class="xl la" x="60" y="201" width="156" height="26" rx="13"/>` + K.t(170, 246, 'escoger 5 es dejar 2: 21', 'tg'));
  };
  // Las caras del dado que sirven se encienden y la marca se mueve entre 0 y 1.
  const dado = (v, K) => {
    const PIP = [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
    let h = '';
    PIP.forEach((l, i) => {
      const x = 45 + 50 * i, f = Math.max(i === 2 ? v.tres : 0, i % 2 ? v.par : 0, v.all);
      h += K.f(v.d, K.r(x - 20, 24, 40, 40, 'fc', 9) + K.f(f, K.r(x - 20, 24, 40, 40, 'fa', 9)) + l.map(([a, b]) => K.c(x + 10 * a, 44 + 10 * b, 3.4, 'fk')).join(''));
    });
    h += K.l(40, 142, 300, 142, 'gr') + [0, 1 / 6, 1 / 3, 0.5, 2 / 3, 5 / 6, 1].map(t => K.l(40 + 260 * t, 136, 40 + 260 * t, 148, 'lm')).join('');
    h += K.t(40, 168, '0', 'b') + K.t(300, 168, '1', 'b') + K.t(14, 188, 'imposible', 's tm', 'start') + K.t(326, 188, 'seguro', 's tm', 'end');
    const dice = v.all > 0.5 ? 'menos de 7: 1' : v.par > 0.5 ? 'par: 1/2' : v.tres > 0.5 ? 'un 3: 1/6' : 'un 7: 0';
    const x = 40 + 260 * v.m;
    return h + K.f(v.q, VV.flecha(Math.max(70, Math.min(270, x)), 112, x, 132, 'la') + VV.chip(Math.max(70, Math.min(270, x)), 98, dice, 'fa') + VV.punto(x, 142));
  };
  // Lo contrario completa el 100 %; con dos dados se cuentan las parejas de cada suma.
  const parejas = (v, K) => {
    let h = K.f(v.a, K.r(20, 14, 90, 24, 'fa', 6) + K.r(110, 14, 210, 24, 'fg', 6) + K.t(65, 31, 'llueve 30 %', 's') + K.t(215, 31, 'no llueve 70 %', 's'));
    let g = '';
    for (let a = 1; a <= 6; a++) {
      g += K.t(40 + 23 * a - 12, 56, a, 's ta') + K.t(30, 61 + 23 * a - 7, a, 's tg');
      for (let b = 1; b <= 6; b++) {
        const x = 40 + 23 * (a - 1), y = 62 + 23 * (b - 1), s = a + b;
        g += K.r(x, y, 21, 21, 'fc', 4) + (s === 3 ? K.f(v.s3, K.r(x, y, 21, 21, 'fA', 4)) : '') + (s === 2 ? K.f(v.s2, K.r(x, y, 21, 21, 'fG', 4)) : '') + (s === 7 ? K.f(v.c, K.r(x, y, 21, 21, 'ff', 4)) : '');
      }
    }
    h += K.f(v.g, g + K.t(194, 76, '36 parejas', 'b', 'start'));
    h += K.f(v.s3, K.t(194, 102, 'suma 3: 2 de 36', 's ta', 'start')) + K.f(v.s2, K.t(194, 124, 'suma 2: 1 de 36', 's tg', 'start'));
    let b = K.l(196, 192, 320, 192, 'lm');
    [[2, 1, 'fG'], [3, 2, 'fA'], [7, 6, 'ff']].forEach(([s, n, t], i) => { const x = 214 + 42 * i; b += K.r(x - 12, 192 - 8 * n * clip(v.c), 24, 8 * n * clip(v.c), t, 3) + K.t(x, 210, `${s}`, 's tm'); });
    b += K.t(298, 138, '6 de 36', 's tf');
    return h + K.f(v.c, b);
  };
  // Veinte personas; el lazo encierra a quienes cuentan como total y se pintan las que sirven.
  const entre = (v, K) => {
    const X = i => 82 + 24 * i, borde = n => 70 + 24 * n, rt = borde(v.rt), rb = borde(v.rb), medio = 76, bajo = 76 + 50 * clip(v.bt), f = Math.round(v.f);
    let h = '';
    for (let fil = 0; fil < 2; fil++) {
      h += K.t(8, 56 + 50 * fil, fil ? 'hombres' : 'mujeres', 's tm', 'start');
      for (let i = 0; i < 10; i++) {
        const gafas = i < (fil ? 2 : 4), dentro = fil ? v.bt > 0.5 && i + 0.5 < v.rb : i + 0.5 < v.rt, sirve = f === 0 ? !fil : f === 1 ? gafas : !fil && gafas;
        let p = K.c(X(i), 52 + 50 * fil, 9, sirve && dentro ? (f === 1 ? 'fG' : 'fA') : 'fc');
        if (gafas) p += `<circle class="xl" cx="${X(i) - 4}" cy="${49 + 50 * fil}" r="3.4"/><circle class="xl" cx="${X(i) + 4}" cy="${49 + 50 * fil}" r="3.4"/>`;
        h += K.f(v.g * (dentro ? 1 : 0.3), p);
      }
    }
    h += K.f(v.g, K.pl([[70, 30], [rt, 30], [rt, medio], [rb, medio], [rb, bajo], [70, bajo], [70, 30]], 'lf gr'));
    const [frac, dice] = v.s > 0.5 ? ['4/10  y  4/6', 'el mismo 4, otro total'] : f === 0 ? ['10/20', 'entre todos: mujer'] : f === 1 ? ['6/20', 'entre todos: con gafas'] : v.rt > 7 ? ['4/10', 'entre las mujeres: gafas'] : ['4/6', 'entre los de gafas: mujer'];
    return h + K.f(v.g, K.t(170, 164, frac, 'B ta') + K.t(170, 192, dice, v.s > 0.5 ? 'tg' : 'tm'));
  };
  // Un cuadrado de área 1: las columnas son lo que hace A y las franjas, lo que hace B.
  const cuadro = (v, K) => {
    let h = K.f(v.i, K.r(96, 34, 160, 152, 'fc', 4));
    h += K.f(v.d, K.r(96, 34, 80, 152, 'fa', 3) + K.r(176, 34, 80, 38, 'fa', 3) + K.t(88, 100, 'alguno:', 's ta', 'end') + K.t(300, 70, '5/8', 'B ta'));
    h += K.f(v.c, K.r(176, 72, 80, 114, 'ff', 3) + K.t(300, 134, '3/8', 'B tf') + K.t(300, 156, 'ninguno', 's tf'));
    h += K.f(v.e, K.r(96, 34, 80, 38, 'fG', 3) + K.t(170, 214, 'aquí aciertan los dos: se contaría doble', 's tg'));
    let l = K.l(176, 34, 176, 186, '');
    for (let k = 1; k < 4; k++) l += K.l(96, 34 + 38 * k, 256, 34 + 38 * k, k === 1 ? '' : 'lm');
    return h + K.f(v.i, l) + K.f(v.a, K.t(136, 24, 'A acierta', 's') + K.t(216, 24, 'A falla', 's') + K.t(88, 57, 'B acierta', 's', 'end') + K.t(88, 133, 'B falla', 's', 'end'));
  };

  xpLec('icf-ma-azar-1', [
    ['Y multiplica',
      xpMira('dibujo', 'Empecemos por la idea: si haces una cosa **y además** otra, los casos se multiplican.', { dib: arbol, v: { a: 2, b: 3, f: 0, t: '' }, alto: 212 }, [
        ['Dos camisas: dos ramas.', {}],
        ['Con cada camisa van tres pantalones.', { f: 1 }],
        ['Son seis pintas: cada rama se abre en tres.', { t: '2 · 3 = 6' }, '$2 \\cdot 3 = 6$'],
        ['Con tres camisas habría nueve.', { a: 3, t: '3 · 3 = 9' }, '$3 \\cdot 3 = 9$'],
        ['No se suma: cada una va con cada una.', {}],
      ], 'Una cosa y además otra: se multiplica.'),
      xpHaz('dibujo', 'Hay 3 sopas. Mueve los jugos hasta que haya **15** almuerzos de sopa y jugo.', { dib: (v, K) => arbol({ a: 3, b: v.b, f: 1 }, K), v: { b: 2 }, metas: { b: 5 }, alto: 260, manijas: [{ k: 'b', min: 1, max: 7, paso: 1, et: 'jugos' }], lee: v => `$3 \\cdot ${v.b} = ${3 * v.b}$`, dice: () => 'Cada sopa va con cada jugo.' }, '$3 \\cdot 5 = 15$.')],
    ['O suma',
      xpMira('dibujo', 'Segunda idea: si escoges **una sola** cosa, los casos se suman.', { dib: eleccion, v: { a: 0, y: 0, o: 0, q: 0, r: 0 }, alto: 244 }, [
        ['Hay 4 buses y 6 trenes.', { a: 1 }],
        ['Ir en bus y volver en tren: dos decisiones.', { y: 1 }, '$4 \\cdot 6 = 24$'],
        ['Ir en bus o en tren: una sola decisión.', { y: 0, o: 1 }, '$4 + 6 = 10$'],
        ['Pregúntate si al final tienes una cosa o dos.', { q: 1 }],
        ['Y multiplica; o, escogiendo una sola, suma.', { r: 1 }],
      ], 'Dos decisiones se multiplican; una sola elección entre grupos se suma.'),
      xpHaz('fichas', '6 libros y 3 revistas. Pon cuántas maneras hay de llevar un libro **y** una revista, y de llevar **una sola** cosa.', { slots: fila('libro y revista', 'una sola'), fichas: ['18', '9', '63', '3', '36'], meta: ['18', '9'], alto: 96, pista: 'La primera son dos decisiones; la segunda, una.' }, '$6 \\cdot 3 = 18$ y $6 + 3 = 9$.')],
    ['Lo que se cuenta dos veces',
      xpMira('dibujo', 'Tercera idea: lo que está en **los dos** grupos se cuenta una sola vez.', { dib: venn, v: { a: 12, b: 8, m: 4, f: 0, t: '' }, alto: 204 }, [
        ['A nadar van 16 y a correr 12.', { t: '16 nadan · 12 corren' }],
        ['Pero 4 hacen las dos cosas: están en el centro.', { f: 1 }],
        ['Solo nadan 12 y solo corren 8.', {}, '$16 - 4 = 12 \\quad 12 - 4 = 8$'],
        ['Si sumas 16 y 12, los 4 entran dos veces.', { t: '16 + 12 = 28' }, '$16 + 12 = 28$'],
        ['Por eso se quitan una vez: son 24.', { t: '28 − 4 = 24' }, '$28 - 4 = 24$'],
      ], 'Alguno = suma de los dos grupos − los que están en ambos.'),
      xpHaz('fichas', '10 cantan, 7 bailan y 3 hacen las dos. Pon cuántos solo cantan y cuántos hacen alguna.', { slots: fila('solo cantan', 'alguna'), fichas: ['7', '14', '17', '13', '20'], meta: ['7', '14'], alto: 96, pista: 'Quita los 3 a los que cantan; y a la suma, una sola vez.' }, '$10 - 3 = 7$ y $10 + 7 - 3 = 14$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Una clave lleva una vocal y luego dos dígitos que pueden repetirse. Pon las opciones de cada casilla y el total.', { slots: fila('vocal', 'dígito', 'dígito', 'total').map(s => ({ ...s, w: 62 })), fichas: ['5', '10', '10', '500', '9', '450', '25'], meta: ['5', '10', '10', '500'], alto: 96, pista: 'Los dígitos se pueden repetir: no se pierde ninguno.' }, '$5 \\cdot 10 \\cdot 10 = 500$.')],
  ], 'Y multiplica, o suma, y lo repetido se quita una vez.');

  xpLec('icf-ma-azar-2', [
    ['¿Importa el orden?',
      xpMira('dibujo', 'Empecemos por la idea: cambia dos de lugar y mira si el resultado **es otro**.', { dib: cambia, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
        ['Si cambias oro y plata, gana otro: importa.', { a: 1 }],
        ['Mango y mora o mora y mango: el mismo vaso.', { b: 1 }],
        ['123 no abre lo que abre 321.', { c: 1 }],
        ['El equipo es el mismo aunque los nombres estén al revés.', { d: 1 }],
        ['Con orden es permutación; sin orden, combinación.', { e: 1 }],
      ], 'Cambia el orden: si sale otra cosa, importa.'),
      xpHaz('hoja', 'Subraya los **dos** casos en que el orden **no** importa.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0, 2], paras: [['Escoger tres cartas para quedarse'], ['Presidenta y secretaria'], ['Dos amigos para ir al cine'], ['Las letras de una placa']], pista: 'En alguno, cambiar de lugar cambia el resultado.' }, 'Las cartas y los amigos son los mismos.')],
    ['Con orden',
      xpMira('dibujo', 'Segunda idea: con orden, cada puesto **gasta** una opción.', { dib: podio, v: { r: 0, a: 0, b: 0, c: 0, t: 0 }, alto: 214 }, [
        ['Siete corredoras y tres medallas.', { r: 1 }],
        ['Para el oro hay siete.', { a: 1 }],
        ['Para la plata quedan seis.', { b: 1 }],
        ['Para el bronce, cinco.', { c: 1 }],
        ['Se multiplican: 210 podios.', { t: 1 }, '$7 \\cdot 6 \\cdot 5 = 210$'],
      ], 'Con orden: n por (n − 1) por… tantas veces como puestos.'),
      xpHaz('fichas', '9 personas, capitán y portero. Pon las opciones de cada puesto y el total.', { slots: fila('capitán', 'portero', 'total'), fichas: ['9', '8', '72', '81', '36', '17'], meta: ['9', '8', '72'], alto: 96, pista: 'Quien es capitán ya no puede ser portero.' }, '$9 \\cdot 8 = 72$.')],
    ['Sin orden se divide',
      xpMira('dibujo', 'Tercera idea: sin orden, cada grupo se contó **varias veces**.', { dib: seisUno, v: { g: 0, o: 0, s: 0, n: 0, m: 0 }, alto: 252 }, [
        ['Escoge a Ana, Beto y Caro.', { g: 1 }],
        ['Contando con orden aparecen seis veces.', { o: 1 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
        ['Pero es el mismo grupo.', { s: 1 }],
        ['Con 7 personas: 210 con orden, entre 6.', { n: 1 }, '$210 \\div 6 = 35$'],
        ['Y escoger 5 de 7 es lo mismo que dejar 2.', { m: 1 }, '$\\tfrac{7 \\cdot 6}{2} = 21$'],
      ], 'Sin orden: cuenta con orden y divide entre los órdenes del grupo.'),
      xpHaz('fichas', 'De 6 personas se escogen 2 sin orden. Pon las parejas con orden y sin orden.', { slots: fila('con orden', 'sin orden'), fichas: ['30', '15', '12', '36', '60'], meta: ['30', '15'], alto: 96, pista: 'Cada pareja salió dos veces.' }, '$6 \\cdot 5 = 30$ y $30 \\div 2 = 15$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', '4 médicas y 3 enfermeros; se escogen 2 médicas y 1 enfermero. Pon cada elección y el total.', { slots: fila('médicas', 'enfermero', 'total'), fichas: ['6', '3', '18', '12', '9', '35'], meta: ['6', '3', '18'], alto: 96, pista: 'Las médicas van sin orden: 4 por 3 entre 2.' }, '$6 \\cdot 3 = 18$.')],
  ], 'Orden, puestos y división: esas tres preguntas bastan.');

  xpLec('icf-ma-azar-3', [
    ['Favorables entre posibles',
      xpMira('dibujo', 'Empecemos por la idea: la probabilidad es **qué parte** de los casos sirve.', { dib: bolsa, v: { n: 8, k: 2, t: '' }, alto: 176 }, [
        ['Ocho bolas; dos de un color.', {}],
        ['Sirven dos de ocho: un cuarto.', { t: '2 de 8' }, '$\\tfrac28 = \\tfrac14$'],
        ['Con cuatro de ocho, la mitad.', { k: 4, t: '4 de 8' }, '$\\tfrac48 = \\tfrac12$'],
        ['Cuatro de dieciséis: otra vez un cuarto.', { n: 16, t: '4 de 16' }, '$\\tfrac{4}{16} = \\tfrac14$'],
        ['Más favorables no es más probable: mira el total.', {}],
      ], 'Favorables entre posibles; y se compara la parte, no la cantidad.'),
      xpHaz('dibujo', 'Hay 12 bolas. Mueve las del color hasta que su probabilidad sea $\\tfrac13$.', { dib: (v, K) => bolsa({ n: 12, k: v.k }, K), v: { k: 1 }, metas: { k: 4 }, alto: 220, manijas: [{ k: 'k', min: 0, max: 12, paso: 1, et: 'del color' }], lee: v => `$\\tfrac{${v.k}}{12}$`, dice: () => 'Un tercio de doce.' }, '$\\tfrac{4}{12} = \\tfrac13$.')],
    ['De 0 a 1',
      xpMira('dibujo', 'Segunda idea: va de **0** (imposible) a **1** (seguro).', { dib: dado, v: { d: 0, q: 0, m: 0, tres: 0, par: 0, all: 0 }, alto: 196 }, [
        ['Un dado de seis caras.', { d: 1 }],
        ['Que salga 7 es imposible.', { q: 1 }],
        ['Que salga 3: una de seis.', { m: 0.1667, tres: 1 }],
        ['Que salga par: tres de seis.', { m: 0.5, tres: 0, par: 1 }],
        ['Menor que 7: siempre.', { m: 1, par: 0, all: 1 }],
      ], 'Nunca es negativa ni pasa de 1.'),
      xpHaz('fichas', 'Una tarjeta del 1 al 5. Pon la probabilidad de que sea mayor que 3 y de que sea mayor que 5.', { slots: fila('mayor que 3', 'mayor que 5'), fichas: ['2/5', '0', '3/5', '1', '5/2'], meta: ['2/5', '0'], alto: 96, pista: 'Cuenta las que sirven: el 3 no es mayor que 3.' }, 'Sirven el 4 y el 5; mayor que 5 no hay.')],
    ['Lo contrario y dos dados',
      xpMira('dibujo', 'Tercera idea: lo que pasa y lo que no **completan 1**; con dos dados se cuentan **parejas**.', { dib: parejas, v: { a: 0, g: 0, s3: 0, s2: 0, c: 0 }, alto: 216 }, [
        ['Si llueve con 30 %, no llueve con 70 %.', { a: 1 }],
        ['Dos dados: 36 parejas ordenadas.', { g: 1 }, '$6 \\cdot 6 = 36$'],
        ['La suma 3 sale de dos parejas.', { s3: 1 }],
        ['La suma 2, de una sola.', { s2: 1 }],
        ['Por eso no todas las sumas son igual de fáciles.', { c: 1 }],
      ], 'Contrario: 1 menos. Dos dados: 36 parejas ordenadas.'),
      xpHaz('fichas', 'Pon en cuántas parejas la suma es 4 y la probabilidad de que **no** sea 4.', { slots: fila('parejas', 'no es 4'), fichas: ['3', '33/36', '2', '3/36', '1/11'], meta: ['3', '33/36'], alto: 96, pista: 'Busca las parejas ordenadas, como (1, 3), y réstalas de 36.' }, 'Tres parejas; las otras 33 no.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Urna A: 3 rojas de 6. Urna B: 4 rojas de 10. Pon la probabilidad de roja en cada una.', { slots: fila('urna A', 'urna B'), fichas: ['1/2', '2/5', '3/4', '1/3', '4/6'], meta: ['1/2', '2/5'], alto: 96, pista: 'Divide entre todas las bolas de su urna.' }, 'B tiene más rojas, pero A es más probable.')],
  ], 'Parte del total, entre 0 y 1, y lo contrario completa.');

  xpLec('icf-ma-azar-4', [
    ['¿Sobre quiénes?',
      xpMira('dibujo', 'Empecemos por la idea: la pregunta dice **entre quiénes** se escoge.', { dib: entre, v: { g: 0, rt: 10, rb: 10, bt: 1, f: 0, s: 0 }, alto: 200 }, [
        ['Entre todos, la probabilidad de una mujer es 10 de 20.', { g: 1 }, '$\\tfrac{10}{20}$'],
        ['Entre todos, con gafas: 6 de 20.', { f: 1 }, '$\\tfrac{6}{20}$'],
        ['Entre las mujeres, con gafas: 4 de 10.', { f: 2, bt: 0 }, '$\\tfrac{4}{10}$'],
        ['Entre los de gafas, mujer: 4 de 6.', { rt: 4, rb: 2, bt: 1 }, '$\\tfrac46$'],
        ['El mismo 4, sobre totales distintos.', { s: 1 }],
      ], 'Primero di entre quiénes se escoge: ese es el total.'),
      xpHaz('fichas', 'De 30 trabajan 12 de noche; de esos, 3 en moto. Pon la de moto **entre los de la noche** y la de noche **entre todos**.', { slots: fila('moto | noche', 'noche'), fichas: ['1/4', '2/5', '1/10', '3/30', '12/3'], meta: ['1/4', '2/5'], alto: 96, pista: 'La primera se divide entre 12.' }, '$\\tfrac{3}{12} = \\tfrac14$ y $\\tfrac{12}{30} = \\tfrac25$.')],
    ['Con o sin devolver',
      xpMira('dibujo', 'Segunda idea: si no se devuelve, la **segunda vez** cambia.', { dib: bolsa, v: { n: 5, k: 3, t: '' }, alto: 176 }, [
        ['Tres naranjas de cinco.', { t: '3/5' }],
        ['Saco una y la devuelvo: sigue igual.', { t: 'otra vez 3/5' }, '$\\tfrac35 \\cdot \\tfrac35$'],
        ['Saco una naranja y la guardo.', { n: 4, k: 2, t: 'quedan 2 de 4' }],
        ['Ahora la segunda es 2 de 4.', {}, '$\\tfrac35 \\cdot \\tfrac24$'],
        ['Cambian los dos números: las que sirven y el total.', {}],
      ], 'Sin devolver hay una menos en el total, y quizá una menos que sirve.'),
      xpHaz('fichas', '4 rojas y 4 blancas. Sale una roja y **no** se devuelve. Pon la probabilidad de otra roja y de blanca.', { slots: fila('otra roja', 'blanca'), fichas: ['3/7', '4/7', '4/8', '3/8', '1/2'], meta: ['3/7', '4/7'], alto: 96, pista: 'Quedan 7 bolas.' }, 'Quedan 3 rojas y 4 blancas de 7.')],
    ['Al menos uno',
      xpMira('dibujo', 'Tercera idea: «al menos uno» es **todo menos ninguno**.', { dib: cuadro, v: { i: 0, a: 0, c: 0, d: 0, e: 0 }, alto: 224 }, [
        ['Uno acierta con un medio y otro con un cuarto.', { i: 1 }],
        ['Fallan con un medio y tres cuartos.', { a: 1 }],
        ['Que fallen los dos: se multiplica.', { c: 1 }, '$\\tfrac12 \\cdot \\tfrac34 = \\tfrac38$'],
        ['Lo demás es que acierte alguno.', { d: 1 }, '$1 - \\tfrac38 = \\tfrac58$'],
        ['Sumar los aciertos contaría dos veces cuando aciertan ambos.', { e: 1 }],
      ], 'Alguno = 1 − ninguno.'),
      xpHaz('fichas', 'Dos focos fallan con 1/3 cada uno, sin afectarse. Pon la de que fallen ambos y la de que alguno sirva.', { slots: fila('fallan ambos', 'alguno sirve'), fichas: ['1/9', '8/9', '2/3', '4/9', '1/6'], meta: ['1/9', '8/9'], alto: 96, pista: 'Multiplica los fallos y réstalo de 1.' }, '$\\tfrac13 \\cdot \\tfrac13 = \\tfrac19$ y $1 - \\tfrac19$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', '2 verdes y 4 azules; se sacan dos **sin devolver**. Pon la de azul primero y la de dos azules.', { slots: fila('1.ª azul', 'dos azules'), fichas: ['2/3', '2/5', '4/9', '3/5', '7/6'], meta: ['2/3', '2/5'], alto: 96, pista: 'Después de una azul quedan cinco bolas: ¿cuántas son azules?' }, '$\\tfrac46 \\cdot \\tfrac35 = \\tfrac25$.')],
  ], 'Entre quiénes, qué queda y todo menos ninguno.');
}
;
//#archivo js/explora-icf-ma-3-pasos.js
// Preicfes · Matemáticas, mundo 3 «Conteo y Probabilidad», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde contar
// parejas en una tabla, ordenar en fila, qué es la probabilidad y cómo se lee una tabla con totales, hasta las trampas que más
// salen (sumar en vez de multiplicar, contar con orden lo que no lo tiene, casos que no son igual de probables, el total equivocado).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Bolsa: k rojas (de color) entre n bolas.
  const bolsa = (v, K) => Array.from({ length: Math.round(v.n) }, (_, i) => K.c(58 + (i % 8) * 32, 50 + Math.floor(i / 8) * 36, 12, i < Math.round(v.k) ? 'fA' : 'fc')).join('') + K.t(170, 150, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  const mez = (a, b, t) => a + (b - a) * clip(t);
  const camisa = (x, y, tono, e = 1) => `<path class="xf ${tono}" d="M${[[-14, -9], [-6, -13], [0, -8], [6, -13], [14, -9], [10, -2], [7, -3], [7, 13], [-7, 13], [-7, -3], [-10, -2]].map(([a, b]) => `${XPK.n(x + a * e)} ${XPK.n(y + b * e)}`).join(' L')} Z"/>`;
  const gorra = (x, y, tono, e = 1) => `<path class="xf ${tono}" d="M${XPK.n(x - 12 * e)} ${XPK.n(y + 5 * e)} Q${XPK.n(x - 12 * e)} ${XPK.n(y - 11 * e)} ${XPK.n(x)} ${XPK.n(y - 11 * e)} Q${XPK.n(x + 12 * e)} ${XPK.n(y - 11 * e)} ${XPK.n(x + 12 * e)} ${XPK.n(y + 5 * e)} L${XPK.n(x + 19 * e)} ${XPK.n(y + 8 * e)} L${XPK.n(x - 12 * e)} ${XPK.n(y + 5 * e)} Z"/>`;
  // Camisas en las filas y gorras en las columnas: cada casilla es una pinta.
  const combos = (v, K) => {
    const CX = c => 180 + 84 * c, FY = f => 96 + 44 * f, ropa = ['ff', 'fa', 'fg'], cubre = ['fk', 'fM'];
    let h = '';
    h += K.f(v.h, K.r(10, FY(0) - 21, 306, 42, 'fg', 10) + K.r(CX(0) - 40, 16, 80, 204, 'fa', 10));
    for (let f = 0; f < 3; f++) for (let c = 0; c < 2; c++) {
      const k = f * 2 + c;
      h += K.f(v.g, K.r(CX(c) - 37, FY(f) - 19, 74, 38, 'fc', 8)) + K.f(clip(v.n - k), camisa(CX(c) - 15, FY(f), ropa[f]) + gorra(CX(c) + 14, FY(f), cubre[c], 0.9));
    }
    h += K.f(v.i, ['gorra 1', 'gorra 2'].map((n, c) => gorra(CX(c) - 3, 40, cubre[c]) + K.t(CX(c), 66, n, 's')).join('') +
      ['naranja', 'azul', 'dorada'].map((n, f) => K.t(18, FY(f) + 4, n, 's', 'start') + camisa(96, FY(f), ropa[f])).join(''));
    h += K.f(v.g * (1 - 2 * v.i), K.t(170, 40, 'filas por columnas', 'tm'));
    h += K.f(v.n, K.t(60, 44, `pintas: ${Math.round(v.n)}`, 'b ta'));
    return h + K.f(v.x, K.t(170, 238, '3 · 2 = 6', 'b to'));
  };
  // Una clave de tres dígitos: al quitar el 7 de cada rueda quedan las que no tienen ninguno.
  const clave7 = (v, K) => {
    const sin = v.x > 0.5;
    let h = '';
    [66, 170, 274].forEach(cx => {
      let s = K.r(cx - 46, 14, 92, 62, 'fc', 10);
      s += K.f(1 - 2 * v.t, K.t(cx, 55, '?', 'B tm'));
      let d = '';
      for (let k = 0; k < 10; k++) { const x = cx - 32 + 16 * (k % 5), y = 40 + 24 * Math.floor(k / 5); d += (k === 7 ? K.f(v.x, K.r(x - 8, y - 14, 16, 19, 'ff', 4)) : '') + K.t(x, y, k, 's') + (k === 7 ? K.f(v.x, K.l(x - 8, y + 5, x + 8, y - 14, 'lf gr')) : ''); }
      h += K.f(v.s, s + K.f(2 * v.t - 1, d + K.t(cx, 94, `${sin ? 9 : 10} opciones`, `s ${sin ? 'tf' : 'ta'}`)));
    });
    h += K.f(v.e * (1 - 2 * v.t), VV.chip(70, 118, '7 2 5', 'fa') + VV.chip(170, 118, '4 7 7', 'fg') + VV.chip(270, 118, '7 7 7', 'ff') + K.t(170, 154, 'un 7, dos o tres: muchos casos', 's tm'));
    h += K.f(2 * v.t - 1, K.t(170, 122, sin ? 'sin 7: 9 · 9 · 9 = 729' : 'todas: 10 · 10 · 10 = 1 000', `b ${sin ? 'tf' : 'ta'}`));
    h += K.f(v.d, K.r(30, 146, 280, 24, 'fc', 6) + K.r(234, 146, 76, 24, 'fF', 6) + K.t(132, 188, '729 sin ningún 7', 's tm') + K.t(272, 188, '271 con 7', 's tf'));
    return h + K.f(v.a, `<rect class="xl lg gr" x="231" y="142" width="82" height="32" rx="8"/>` + K.t(170, 216, '1 000 − 729 = 271', 'b to'));
  };
  // Tres libros pasan a tres puestos: cada vez queda una opción menos.
  const estante = (v, K) => {
    const X = i => 90 + 80 * i, sube = [v.a, v.b, v.c], puestos = sube.filter(x => x > 0.5).length;
    let h = K.f(v.s, [0, 1, 2].map(i => `<rect class="xl lm d" x="${X(i) - 18}" y="38" width="36" height="66" rx="5"/>`).join('') + K.l(52, 108, 288, 108, 'gr'));
    h += K.f(v.a, K.t(X(0), 28, '3', 'b ta')) + K.f(v.b, K.t(X(1), 28, '2', 'b tg')) + K.f(v.c, K.t(X(2), 28, '1', 'b tf'));
    h += K.f(v.l * (1 - 2 * v.g), K.l(52, 200, 288, 200, 'lm'));
    [0, 1, 2].forEach(i => { const y = mez(142, 42, sube[i]); h += K.f(v.l, K.r(X(i) - 14, y, 28, 56, ['fa', 'fg', 'ff'][i], 5) + K.t(X(i), y + 34, 'ABC'[i], 'b')); });
    h += K.f(v.l * (1 - 2 * v.c), K.t(34, 130, `quedan ${3 - puestos}`, 's tm', 'start'));
    h += K.f(2 * v.c - 1, K.t(170, 134, v.g > 0.5 ? '3! = 3 · 2 · 1 = 6' : '3 · 2 · 1 = 6', 'b to'));
    let o = '';
    ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA'].forEach((s, k) => {
      const x = 70 + 100 * (k % 3), y = 148 + 28 * Math.floor(k / 3);
      let m = '';
      [...s].forEach((n, i) => { m += K.r(x - 33 + 23 * i, y, 20, 22, ['fa', 'fg', 'ff']['ABC'.indexOf(n)], 4) + K.t(x - 23 + 23 * i, y + 16, n, 's'); });
      o += K.f(clip(v.g * 6 - k), m);
    });
    return h + o;
  };
  // Cinco amigos en fila: primero uno fijo; después dos amarrados como un bloque.
  const amarrados = (v, K) => {
    const X = s => 50 + 60 * s, t = clip(v.sw), arco = 17 * Math.sin(Math.PI * t), Y = 84;
    let h = K.f(v.l, `<rect class="xl lg gr" x="${X(0) - 22}" y="${Y - 24}" width="44" height="48" rx="8"/>` + K.t(X(0), 132, 'fija', 's tg') + K.l(92, 116, 308, 116, 'la') + K.t(200, 136, '4! = 24', 'b ta'));
    h += K.f(v.j, `<rect class="xf fg" x="22" y="${Y - 34}" width="116" height="68" rx="30"/>` + K.t(80, 40, 'bloque', 's tg'));
    h += K.f(v.n, VV.bola(X(1) - 60 * t, Y - arco, 16, 'fa', 'A') + VV.bola(X(0) + 60 * t, Y + arco, 16, 'ff', 'B') + ['C', 'D', 'E'].map((n, i) => VV.bola(X(i + 2), Y, 16, 'fc', n)).join(''));
    h += K.f(v.k, [80, 170, 230, 290].map((x, i) => K.t(x, 140, `pieza ${i + 1}`, 's tm')).join('') + K.t(170, 164, '4 piezas: 4! = 24', 'b ta'));
    h += K.f(v.j * (1 - v.sw), K.t(80, 20, 'dentro: 2 maneras', 's tg'));
    return h + K.f(v.t, K.t(170, 202, '24 · 2 = 48', 'B to'));
  };
  // Dos monedas distintas: cuatro casos igual de fáciles.
  const monedas = (v, K) => {
    const moneda = (x, y, r, cara, tono) => K.c(x, y, r, tono) + K.c(x, y, r * 0.72, 'fn') + K.t(x, y + (r > 18 ? 6 : 4), cara, r > 18 ? 'b' : 's');
    let h = K.f(v.c, `<g class="xv-flota">${moneda(130, 42, 24, 'C', v.d > 0.5 ? 'fa' : 'fc')}</g><g class="xv-flota" style="--xd:-1.4s">${moneda(210, 42, 24, 'S', v.d > 0.5 ? 'fg' : 'fc')}</g>`);
    h += K.f(v.d, K.t(130, 86, '1.ª', 's ta') + K.t(210, 86, '2.ª', 's tg'));
    h += K.f(v.t, VV.chip(64, 122, '2 caras', 'fc') + VV.chip(170, 122, 'una y una', 'fc') + VV.chip(276, 122, '2 sellos', 'fc') + K.t(170, 168, '¿1/3 cada uno? es trampa', 'tf'));
    ['CC', 'CS', 'SC', 'SS'].forEach((s, i) => { const x = 50 + 80 * i; h += K.f(clip(v.f * 4 - i), K.r(x - 33, 108, 66, 40, 'fc', 9) + moneda(x - 15, 128, 12, s[0], 'fa') + moneda(x + 15, 128, 12, s[1], 'fg')); });
    h += K.f(v.m, `<rect class="xl lf gr" x="93" y="100" width="154" height="56" rx="14"/>` + K.t(170, 176, 'una y una: 2 casos', 'tf'));
    return h + K.f(v.r, K.t(170, 206, '2 de 4 = 1/2', 'b to'));
  };
  // Tablas de doble entrada: tres filas por tres columnas.
  const TX = c => 130 + 74 * c, TY = f => 62 + 40 * f;
  const tabla = (K, filas, cols, celdas, ver) => {
    let h = cols.map((n, c) => K.t(TX(c), 30, n, c === 2 ? 's tg' : 's')).join('');
    filas.forEach((n, f) => { h += K.t(10, TY(f) + 5, n, f === 2 ? 's tg' : 's', 'start'); cols.forEach((_, c) => { h += K.r(TX(c) - 34, TY(f) - 17, 68, 34, 'fc', 7); }); });
    return { fondo: h, cifras: () => celdas.map((d, i) => K.f(ver(i), K.t(TX(i % 3), TY(Math.floor(i / 3)) + 6, d, 'b'))).join('') };
  };
  const celda = (K, f, c, tono) => K.r(TX(c) - 34, TY(f) - 17, 68, 34, tono, 7);
  const jornadas = (v, K) => {
    const T = tabla(K, ['usa bus', 'no usa', 'total'], ['mañana', 'tarde', 'total'], T4, () => v.n);
    let h = T.fondo + K.f(v.a, celda(K, 0, 0, 'fa'));
    h += K.f(v.s, celda(K, 0, 0, 'fa') + celda(K, 0, 1, 'fa') + celda(K, 0, 2, 'fg'));
    h += K.f(v.c, celda(K, 0, 0, 'fa') + celda(K, 1, 0, 'fa') + celda(K, 2, 0, 'fg'));
    h += K.f(v.u, celda(K, 2, 2, 'fg') + `<rect class="xl lo gr xv-late" x="${TX(2) - 28}" y="${TY(2) - 13}" width="56" height="26" rx="6"/>`);
    h += T.cifras();
    const dice = v.u > 0.5 ? ['en total: 60 estudiantes', 'ta'] : v.c > 0.5 ? ['columna: 12 + 18 = 30', 'tg'] : v.s > 0.5 ? ['fila: 12 + 8 = 20', 'tg'] : v.a > 0.5 ? ['mañana y usa bus: 12', 'ta'] : ['bus según la jornada', 'tm'];
    return K.f(v.t, h + K.t(170, 190, dice[0], `b ${dice[1]}`));
  };
  const huecos = (v, K) => {
    const val = ['9', '6', '15', '11', '14', '25', '20', '20', '40'], llave = { 1: v.k1, 3: v.k3, 4: v.k4, 5: v.k5 };
    const T = tabla(K, ['con gafas', 'sin gafas', 'total'], ['niñas', 'niños', 'total'], val, i => (i in llave ? 2 * llave[i] - 1 : 1));
    let h = T.fondo + K.f(v.hh, `<rect class="xf fg" x="${K.n(TX(v.hx) - 34)}" y="${K.n(TY(v.hy) - 17)}" width="68" height="34" rx="7"/>`);
    h += K.f(v.p, celda(K, 0, 1, 'fa') + celda(K, 0, 2, 'fg'));
    for (const i of [1, 3, 4, 5]) h += K.f(1 - 2 * llave[i], K.t(TX(i % 3), TY(Math.floor(i / 3)) + 6, '?', 'b tm'));
    h += T.cifras();
    const dice = v.p > 0.5 ? ['niño, entre los de gafas: 6/15', 'to'] : v.k5 > 0.5 ? ['11 + 14 = 25', 'tg'] : v.k4 > 0.5 ? ['20 − 6 = 14', 'tg'] : v.k3 > 0.5 ? ['20 − 9 = 11', 'tg'] : v.k1 > 0.5 ? ['15 − 9 = 6', 'tg'] : ['faltan datos: usa los totales', 'tm'];
    return K.f(v.n, h + K.t(170, 190, dice[0], `b ${dice[1]}`));
  };

  xpAmplia('icf-ma-azar-1', {
    conecta: 'icf-ma-proporcion-3',
    desde: [
      ['Desde cero: contar parejas en una tabla',
        xpMira('dibujo', 'Contar combinaciones es contar **casillas**: cada fila es una opción de una cosa y cada columna, una opción de la otra.', { dib: combos, v: { g: 0, i: 0, h: 0, n: 0, x: 0 }, alto: 244 }, [
          ['En «Regla de tres directa e inversa» viste que un rectángulo de 4 por 6 tiene 24 cuadros.', { g: 1 }],
          ['Contar combinaciones es lo mismo. Tienes 3 camisas y 2 gorras.', { i: 1 }],
          ['Cada fila es una camisa y cada columna, una gorra.', { h: 1 }],
          ['Cada casilla es una pinta: camisa naranja con la gorra 1, por ejemplo.', { n: 1 }],
          ['Se cuentan las casillas: 3 filas por 2 columnas, 6 pintas.', { n: 6, h: 0 }, '$3 \\cdot 2 = 6$'],
          ['Contar una por una sirve con pocas; multiplicar sirve siempre.', { x: 1 }],
        ], 'Cada pareja posible es una casilla: filas por columnas.'),
        xpHaz('rejilla', 'Hay 4 jugos y 3 empanadas. Marca **todas** las combinaciones de un jugo con una empanada.', { f: 4, c: 3, filas: ['mora', 'lulo', 'mango', 'piña'], cols: ['carne', 'pollo', 'queso'], meta: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
          lee: c => `$${c.filter(x => x === 1).length} \\text{ de } 4 \\cdot 3$`, dice: c => `${c.filter(x => x === 1).length} combinaciones marcadas.` }, '$4 \\cdot 3 = 12$ combinaciones.')],
    ],
    despues: [
      ['Más difícil: al menos uno',
        xpMira('dibujo', 'Cuando piden «**al menos uno**», casi siempre es más fácil contar **todo** y quitar lo que **no** sirve.', { dib: clave7, v: { s: 0, e: 0, t: 0, x: 0, d: 0, a: 0 }, alto: 224 }, [
          ['Una clave tiene 3 dígitos del 0 al 9. ¿Cuántas tienen al menos un 7?', { s: 1 }],
          ['Contarlas directo es enredado: un 7, dos 7 o tres 7, en distintos puestos.', { e: 1 }],
          ['Mejor contar todas: 10 opciones en cada puesto, 1 000 claves.', { t: 1 }, '$10 \\cdot 10 \\cdot 10 = 1\\,000$'],
          ['Ahora las que no tienen ningún 7: quedan 9 opciones en cada puesto.', { x: 1 }, '$9 \\cdot 9 \\cdot 9 = 729$'],
          ['Las que tienen algún 7 son el resto.', { d: 1 }, '$1\\,000 - 729 = 271$'],
          ['Al menos uno: todas menos las que no tienen ninguno.', { a: 1 }],
        ], 'Al menos uno = todos los casos − los que no tienen ninguno.'),
        xpHaz('fichas', 'Una placa lleva 2 letras de entre A, B, C, D y E, que se pueden repetir. Pon cuántas hay en total y cuántas tienen **al menos una A**.', { slots: fila('total', 'con alguna A'), fichas: ['25', '9', '16', '10', '5'], meta: ['25', '9'], alto: 96, pista: 'Cuenta todas y quita las que no tienen ninguna A: sin A quedan 4 letras por puesto.' }, '$5 \\cdot 5 = 25$, sin A $4 \\cdot 4 = 16$, y $25 - 16 = 9$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un restaurante ofrece 3 sopas, 5 platos fuertes y 2 postres. Un almuerzo lleva sopa, plato y postre. ¿Cuántos almuerzos distintos hay?', { letras: ['A', 'B', 'C', 'D'], paras: [['3 + 5 + 2 = 10'], ['3 · 5 · 2 = 30'], ['3 · 5 = 15, porque el postre no cambia el almuerzo.'], ['5 · 2 = 10, porque la sopa siempre se sirve.']] }, [
        ['Un almuerzo lleva tres decisiones: una sopa, y un plato, y un postre.', {}],
        ['A suma: eso contaría escoger una sola cosa de todo el menú.', { luz: [0], nota: { 0: 'suma' } }],
        ['C y D dejan por fuera una decisión, y cada una cambia el almuerzo.', { luz: [2, 3], nota: { 2: 'falta una', 3: 'falta una' } }],
        ['Cada sopa va con cada plato, y cada pareja con cada postre: se multiplica.', {}],
        ['B: 3 por 5 por 2 son 30 almuerzos. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$3 \\cdot 5 \\cdot 2 = 30$'],
      ], 'Cuenta las decisiones: si son varias seguidas, multiplica todas.'),
      xpHaz('hoja', 'Para ir al colegio, Ana puede ir a pie por 3 caminos o en bus por 2 rutas. Subraya de cuántas maneras puede ir.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['6, porque 3 · 2 = 6.'], ['5, porque escoge una sola manera: a pie o en bus.'], ['3, porque a pie es lo más común.'], ['2, porque son dos medios de transporte.']], pista: 'Pregúntate si Ana toma una decisión o dos para hacer el viaje.' }, 'Una sola elección entre los dos grupos: $3 + 2 = 5$.')],
    cierre: 'Varias decisiones se multiplican, una sola elección suma, y al menos uno es todo menos ninguno.',
  });

  xpAmplia('icf-ma-azar-2', {
    conecta: 'icf-ma-azar-1',
    desde: [
      ['Desde cero: ordenar en fila',
        xpMira('dibujo', 'Ordenar cosas en fila es tomar **decisiones seguidas**, y en cada puesto queda **una opción menos**.', { dib: estante, v: { l: 0, s: 0, a: 0, b: 0, c: 0, g: 0 }, alto: 204 }, [
          ['En la lección anterior viste que una decisión y otra se multiplican.', { l: 1 }],
          ['Ordenar tres libros en un estante son tres decisiones seguidas.', { s: 1 }],
          ['Para el primer puesto hay 3 libros.', { a: 1 }],
          ['Para el segundo quedan 2, porque uno ya se usó.', { b: 1 }],
          ['Para el último queda 1. En total hay 6 órdenes.', { c: 1 }, '$3 \\cdot 2 \\cdot 1 = 6$'],
          ['A 3 · 2 · 1 se le llama 3 factorial, y se escribe 3!.', { g: 1 }, '$3! = 6$'],
        ], 'n cosas en fila: n · (n − 1) · … · 1, que se escribe n!.'),
        xpHaz('fichas', 'Cinco fotos van en una fila de 5 marcos. Pon las opciones del **primer** marco y el **total** de órdenes.', { slots: fila('primer marco', 'total'), fichas: ['5', '120', '25', '60', '15'], meta: ['5', '120'], alto: 96, pista: 'En cada marco queda una foto menos. Multiplica hasta llegar a 1.' }, '$5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$.')],
    ],
    despues: [
      ['Más difícil: filas con condiciones',
        xpMira('dibujo', 'Si alguien tiene un puesto **obligado**, se fija primero. Si dos deben ir **juntos**, se amarran como un bloque.', { dib: amarrados, v: { n: 0, sw: 0, l: 0, j: 0, k: 0, t: 0 }, alto: 214 }, [
          ['Cinco amigos se toman una foto en fila. ¿Y si Ana debe ir primera?', { n: 1 }],
          ['Su puesto ya está decidido: los otros 4 se ordenan libres.', { sw: 1, l: 1 }, '$4! = 24$'],
          ['Ahora Ana y Beto deben quedar juntos. Se amarran como un solo bloque.', { l: 0, j: 1 }],
          ['Quedan 4 piezas, el bloque y 3 amigos, que se ordenan de 24 maneras.', { k: 1 }],
          ['Dentro del bloque puede ir Ana y Beto, o Beto y Ana: 2 maneras.', { sw: 0 }],
          ['En total, 24 por 2: 48 fotos con los dos juntos.', { t: 1 }, '$24 \\cdot 2 = 48$'],
        ], 'Fija lo obligado, amarra lo que va junto y cuenta lo demás.'),
        xpHaz('fichas', 'Cuatro libros van en un estante. Pon cuántos órdenes hay si el de arte va **al final**, y cuántos si en cambio dos libros deben ir **juntos**.', { slots: fila('arte al final', 'dos juntos'), fichas: ['6', '12', '24', '4', '8'], meta: ['6', '12'], alto: 96, pista: 'Con el de arte fijo se ordenan 3. Con el bloque hay 3 piezas, y el bloque se voltea.' }, '$3! = 6$ y $3! \\cdot 2 = 12$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'De 8 estudiantes se escogen 2 para representar al curso, con los mismos deberes. Camilo dice que hay 56 maneras. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque hay 8 para el primero y 7 para el segundo.'], ['No, porque cada pareja se contó dos veces: son 28.'], ['No, porque son 8 + 7 = 15.'], ['Sí, porque 8 · 7 = 56 siempre da las parejas.']] }, [
        ['Pregunta primero si importa el orden. Los dos tienen los mismos deberes.', {}],
        ['No importa: Ana y Beto es la misma pareja que Beto y Ana.', {}],
        ['A da una razón cierta, 8 por 7, pero concluye mal: contó con orden.', { luz: [0], nota: { 0: 'contó con orden' } }],
        ['D generaliza: 8 · 7 cuenta parejas con orden, no grupos.', { luz: [3], nota: { 3: 'siempre' } }],
        ['C suma, y con dos decisiones seguidas nunca se suma.', { luz: [2], nota: { 2: 'suma' } }],
        ['B divide entre los 2 órdenes de cada pareja. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$56 \\div 2 = 28$'],
      ], 'Decide si importa el orden antes de leer las razones de cada opción.'),
      xpHaz('hoja', 'De 6 canciones, una emisora escoge 3 para un concurso, sin orden. Rita dice que hay 120 maneras. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Sí, porque 6 · 5 · 4 = 120.'], ['No: son 120 entre 2, o sea 60.'], ['No: cada grupo de 3 se contó 6 veces, así que son 20.'], ['Sí, porque el orden de las canciones siempre importa.']], pista: 'Si el orden no importa, ¿de cuántas maneras se puede ordenar un mismo grupo de 3?' }, 'Un grupo de 3 se ordena de $3! = 6$ maneras: $120 \\div 6 = 20$.')],
    cierre: 'En fila, n factorial; con condiciones, fija y amarra; sin orden, divide entre los órdenes del grupo.',
  });

  xpAmplia('icf-ma-azar-3', {
    conecta: 'icf-ma-azar-2',
    desde: [
      ['Desde cero: qué es la probabilidad',
        xpMira('dibujo', 'La **probabilidad** mide qué tan fácil es que algo pase cuando no sabes qué va a salir. Se calcula **contando**.', { dib: bolsa, v: { n: 10, k: 0, t: '' }, alto: 170 }, [
          ['En la lección de permutaciones aprendiste a contar todos los casos posibles.', {}],
          ['Algo es aleatorio cuando no sabes qué va a salir, como sacar una bola sin mirar.', {}],
          ['Los casos posibles son todo lo que puede salir: aquí, 10 bolas.', { t: '10 posibles' }],
          ['Los favorables son los que te sirven. Si quieres roja, hay 3 rojas.', { k: 3, t: '3 favorables' }],
          ['La probabilidad es favorables entre posibles: 3 de 10.', { t: '3 de 10' }, '$\\tfrac{3}{10} = 0.3 = 30\\,\\%$'],
          ['Fracción, decimal o porcentaje: es el mismo número dicho de tres formas.', {}],
        ], 'Probabilidad = casos favorables ÷ casos posibles.'),
        xpHaz('fichas', 'Se lanza un dado normal. Pon los casos posibles, los favorables a «sale un número mayor que 4» y la probabilidad.', { slots: fila('posibles', 'favorables', 'probabilidad'), fichas: ['6', '2', '1/3', '4', '1/2'], meta: ['6', '2', '1/3'], alto: 96, pista: 'Mayores que 4 son los que pasan del 4: el 4 no cuenta.' }, 'Sirven el 5 y el 6: $\\tfrac26 = \\tfrac13$.')],
    ],
    despues: [
      ['Más difícil: casos igual de probables',
        xpMira('dibujo', 'Para dividir favorables entre posibles, los casos tienen que ser **igual de probables**. Si no, la cuenta engaña.', { dib: monedas, v: { c: 0, t: 0, d: 0, f: 0, m: 0, r: 0 }, alto: 216 }, [
          ['Se lanzan dos monedas. ¿Qué tan probable es que salga una cara y un sello?', { c: 1 }],
          ['Tentación: hay tres resultados, dos caras, mixto y dos sellos. Entonces 1/3. Trampa.', { t: 1 }],
          ['Piensa las monedas como distintas: la primera y la segunda.', { t: 0, d: 1 }],
          ['Salen cuatro casos, todos igual de fáciles.', { f: 1 }],
          ['El mixto sale de dos maneras: cara y sello, o sello y cara.', { m: 1 }],
          ['Entonces es 2 de 4, la mitad, no un tercio.', { r: 1 }, '$\\tfrac24 = \\tfrac12$'],
        ], 'Los casos deben ser igual de probables: separa la primera de la segunda.'),
        xpHaz('fichas', 'Se lanzan tres monedas. Pon cuántos casos hay en total y la probabilidad de que salgan **exactamente dos caras**.', { slots: fila('casos', 'dos caras'), fichas: ['8', '3/8', '6', '1/3', '3/6'], meta: ['8', '3/8'], alto: 96, pista: 'Cada moneda tiene 2 caras. El sello puede quedar en la primera, la segunda o la tercera.' }, '$2 \\cdot 2 \\cdot 2 = 8$ casos, y 3 tienen dos caras.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una ruleta tiene 8 casillas iguales: 3 azules, 4 rojas y 1 verde. ¿Cuál afirmación es **correcta**?', { letras: ['A', 'B', 'C', 'D'], paras: [['Rojo es más probable que azul: 4 de 8 frente a 3 de 8.'], ['La probabilidad de verde es 1/3, porque hay tres colores.'], ['La de azul es 3/5, porque hay 3 azules y 5 que no.'], ['Si salió rojo tres veces, ahora es más probable azul.']] }, [
        ['Primero los casos posibles: 8 casillas iguales. Ese es el total.', {}],
        ['B cuenta colores, no casillas, y los colores no son igual de probables.', { luz: [1], nota: { 1: 'cuenta colores' } }],
        ['C divide entre las que no sirven. Siempre se divide entre el total.', { luz: [2], nota: { 2: 'mal total' } }],
        ['D cree que la ruleta recuerda. Cada giro empieza igual que el primero.', { luz: [3], nota: { 3: 'sin memoria' } }],
        ['A compara 4 de 8 con 3 de 8, sobre el mismo total. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Divide siempre entre el total de casos igual de probables.'),
      xpHaz('hoja', 'Una caja tiene 5 lápices negros, 3 rojos y 2 azules. Se saca uno sin mirar. Subraya la afirmación **correcta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['La de rojo es 3/7, porque hay 3 rojos y 7 que no.'], ['La de azul es 1/3, porque hay tres colores.'], ['La de negro es 1/2, porque son 5 de 10.'], ['Si salen dos negros y se devuelven, el siguiente será rojo seguro.']], pista: 'Cuenta todos los lápices de la caja: ese es el total de casos posibles.' }, 'Hay 10 lápices y 5 son negros: $\\tfrac{5}{10} = \\tfrac12$.')],
    cierre: 'Favorables entre posibles, con casos igual de probables; y el azar no tiene memoria.',
  });

  const T4 = ['12', '8', '20', '18', '22', '40', '30', '30', '60'];
  xpAmplia('icf-ma-azar-4', {
    conecta: 'icf-ma-azar-3',
    desde: [
      ['Desde cero: una tabla con totales',
        xpMira('dibujo', 'Las preguntas de este tema casi siempre traen una **tabla de doble entrada con totales**. Antes de calcular, hay que saber leerla.', { dib: jornadas, v: { t: 0, n: 0, a: 0, s: 0, c: 0, u: 0 }, alto: 200 }, [
          ['En la lección anterior viste que la probabilidad es favorables entre posibles.', { t: 1 }],
          ['Esta tabla cuenta 60 estudiantes según su jornada y si usan bus.', { n: 1 }],
          ['Cada casilla de adentro cruza dos cosas: 12 son de la mañana y usan bus.', { a: 1 }],
          ['La última columna suma cada fila: 20 usan bus en total.', { a: 0, s: 1 }, '$12 + 8 = 20$'],
          ['La última fila suma cada columna: 30 son de la mañana.', { s: 0, c: 1 }, '$12 + 18 = 30$'],
          ['Y la esquina es el total de todos: 60 estudiantes.', { c: 0, u: 1 }],
        ], 'Adentro, los cruces; en los bordes, los totales; en la esquina, todos.'),
        xpHaz('rejilla', 'Toca la casilla que dice cuántos estudiantes de la **tarde** **no** usan bus.', { f: 3, c: 3, filas: ['usa bus', 'no usa', 'total'], cols: ['mañana', 'tarde', 'total'], izq: 70, celda: i => T4[i], unoAUno: true, meta: [4] }, 'Fila «no usa», columna «tarde»: son 22.')],
    ],
    despues: [
      ['Más difícil: completar la tabla',
        xpMira('dibujo', 'A veces la tabla llega **incompleta**. Con los totales se llenan los huecos restando, y después se calcula.', { dib: huecos, v: { n: 0, k1: 0, k3: 0, k4: 0, k5: 0, p: 0, hx: 1, hy: 0, hh: 0 }, alto: 200 }, [
          ['A veces la tabla llega incompleta. Los totales ayudan a llenarla.', { n: 1 }],
          ['Con gafas hay 15 y 9 son niñas: los niños con gafas son 6.', { k1: 1, hh: 1 }, '$15 - 9 = 6$'],
          ['Las niñas son 20 y 9 tienen gafas: 11 niñas sin gafas.', { k3: 1, hx: 0, hy: 1 }, '$20 - 9 = 11$'],
          ['Los niños son 20 y 6 tienen gafas: 14 niños sin gafas.', { k4: 1, hx: 1 }, '$20 - 6 = 14$'],
          ['Sin gafas en total hay 11 más 14: 25. Y cuadra, porque 15 + 25 = 40.', { k5: 1, hx: 2 }],
          ['Entre los de gafas, la probabilidad de niño es 6 de 15.', { p: 1, hh: 0 }, '$\\tfrac{6}{15} = \\tfrac25$'],
        ], 'Llena los huecos restando de los totales y revisa que todo cuadre.'),
        xpHaz('fichas', 'De 50 clientes, 30 pagan con tarjeta. Compraron ropa 25, y 18 de ellos con tarjeta. Pon los de ropa en efectivo y la de tarjeta **entre** los de ropa.', { slots: fila('ropa, efectivo', 'tarjeta | ropa'), fichas: ['7', '18/25', '18/30', '12', '25/50'], meta: ['7', '18/25'], alto: 96, pista: 'Los de ropa son 25: ese es el total de la segunda pregunta.' }, '$25 - 18 = 7$ y $\\tfrac{18}{25}$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se encuestó a 80 personas: 30 viven en el campo, y de ellas 12 tienen moto. Si se escoge al azar una persona **del campo**, ¿qué probabilidad hay de que tenga moto?', { letras: ['A', 'B', 'C', 'D'], paras: [['12/80'], ['12/30'], ['30/80'], ['12/50, porque 50 no viven en el campo.']] }, [
        ['La frase clave es «una persona del campo»: el total ya no son las 80.', {}],
        ['A divide entre todos: sería la de campo y moto entre los 80.', { luz: [0], nota: { 0: 'total de todos' } }],
        ['C es la probabilidad de vivir en el campo: responde otra pregunta.', { luz: [2], nota: { 2: 'otra pregunta' } }],
        ['D divide entre los que no son del campo: el grupo equivocado.', { luz: [3], nota: { 3: 'otro grupo' } }],
        ['B toma las 12 con moto entre las 30 del campo. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }, '$\\tfrac{12}{30} = \\tfrac25$'],
      ], 'Busca la frase que dice entre quiénes se escoge: ese es el total.'),
      xpHaz('hoja', 'En una caja hay 4 jugos de mora y 2 de lulo. Se sacan dos **sin devolver**. Subraya la probabilidad de que los dos sean de mora.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['4/6 · 4/6 = 4/9'], ['4/6 · 3/5 = 2/5'], ['4/6 + 3/5'], ['2/6 · 1/5']], pista: 'Después de sacar el primero, ¿cuántos jugos quedan en la caja y cuántos son de mora?' }, 'Quedan 5 jugos y 3 de mora: $\\tfrac46 \\cdot \\tfrac35 = \\tfrac25$.')],
    cierre: 'Lee entre quiénes se escoge, llena la tabla con los totales y, sin devolver, cambia el total.',
  });
}
;
//#archivo js/explora-icf-ma-4.js
// Preicfes · Matemáticas, mundo 4 «Áreas y Volúmenes» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Rectángulo de b × h en cuadros de 20, con su triángulo (f) y la punta en x.
  const rect = (v, K) => { const u = 18, x0 = 60, y0 = 160, b = v.b * u, h = v.h * u; let s = K.r(x0, y0 - h, b, h, 'fn', 2);
    for (let i = 1; i < v.b - 0.01; i++) s += K.l(x0 + i * u, y0 - h, x0 + i * u, y0, 'ls'); for (let j = 1; j < v.h - 0.01; j++) s += K.l(x0, y0 - j * u, x0 + b, y0 - j * u, 'ls');
    return s + K.f(v.f, K.p([[x0, y0], [x0 + b, y0], [x0 + v.x * u, y0 - h]], 'fa')) + K.t(x0 + b / 2, 182, Math.round(v.b), 's tm') + K.t(x0 - 14, y0 - h / 2, Math.round(v.h), 's tm') + K.t(190, 16, v.t || '', 'ta'); };
  // Trapecio de bases B y b y el rectángulo del promedio (f).
  const trap = (v, K) => { const u = 16, c = 170, B = v.B * u / 2, b = v.k * u / 2, m = (v.B + v.k) * u / 4; return K.p([[c - B, 150], [c + B, 150], [c + b, 70], [c - b, 70]], 'fa') + K.f(v.f, K.r(c - m, 70, 2 * m, 80, 'fg', 0)) + K.t(c, 168, Math.round(v.B), 's tm') + K.t(c, 60, Math.round(v.k), 's tm') + K.t(c, 24, v.t || '', 'ta'); };
  // Círculo de radio r (u = 12) con sector a grados.
  const circ = (v, K) => K.c(170, 92, v.r * 12, 'fn') + K.sec(170, 92, v.r * 12, 0, v.a, 'fa') + K.c(170, 92, v.q * 12, 'fF') + K.l(170, 92, 170 + v.r * 12, 92, 'lg') + K.t(170 + v.r * 6, 84, `r = ${Math.round(v.r)}`, 's') + K.t(170, 186, v.t || '', 'ta');
  // Figura compuesta: casa.
  const casa = (v, K) => K.r(110, 90, 120, 70, 'fa', 0) + K.p([[110, 90], [230, 90], [170, 90 - v.t0]], 'fg') + K.f(v.f, K.r(110, 30, 120, 130, '', 0) + K.p([[110, 30], [170, 30], [110, 90]], 'fF') + K.p([[230, 30], [170, 30], [230, 90]], 'fF')) + K.t(170, 182, v.t || '', 'ta');
  const pila = (v, K) => K.caja([170, 170], 20, 4, 3, v.c, 'fa') + K.t(60, 40, v.t || '', 'ta', 'start');
  // Cilindro y cono de igual base; n: tercios llenos.
  const cono = (v, K) => K.p([[60, 40], [140, 40], [100, 160]], 'fg') + K.r(200, 40, 80, 120, 'fn', 4) + K.r(200, 160 - v.n * 40, 80, v.n * 40, 'fa', 2) + K.t(100, 180, 'cono', 's tm') + K.t(240, 180, 'cilindro', 's tm') + K.t(170, 20, v.t || '', 'ta');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Un cubo de 2 m: sus seis caras desarmadas suman la piel y por dentro caben ocho metros cúbicos de mil litros.
  const piel = (v, K) => {
    const u = 24, I = (x, y, z) => K.iso([80, 108], u, x, y, z);
    let h = K.caja([80, 108], u, 2, 2, 2, 'fa') + K.f(v.f * (1 - v.v), K.p([I(0, 0, 0), I(2, 0, 0), I(2, 0, 2), I(0, 0, 2)], 'fG')) + K.t(80, 128, 'lado: 2 m', 's tm');
    h += K.f(v.f * (1 - 5 * v.n), K.t(244, 64, 'una cara', 's tm') + K.t(244, 94, '2 · 2 = 4', 'b tg'));
    const caras = [[190, 52], [222, 52], [254, 52], [286, 52], [222, 20], [222, 84]];
    caras.forEach(([x, y], i) => { h += K.f(clip(v.n * 6 - i), K.r(x, y, 30, 30, 'fg', 3) + K.t(x + 15, y + 20, '4', 's')); });
    h += K.f(clip(v.n * 6 - 5), K.t(254, 140, 'piel: 6 · 4 = 24 m²', 'tg'));
    h += K.f(v.v, K.t(80, 148, 'dentro: 8 m³', 'ta'));
    let l = '';
    for (let i = 0; i < 8; i++) l += K.f(clip(v.l * 8 - i), K.r(46 + 32 * i, 158, 24, 22, 'fa', 3) + K.t(58 + 32 * i, 193, '1 m³', 's tm'));
    h += l + K.f(v.l, K.t(170, 214, '8 · 1 000 = 8 000 litros', 'b ta'));
    return h + K.f(v.c, K.t(170, 234, '1 litro = 1 000 cm³', 's tm'));
  };

  xpLec('icf-ma-medida-1', [
    ['Borde y superficie',
      xpMira('dibujo', 'Empecemos por la idea: **rodear** no es lo mismo que **cubrir**.', { dib: rect, v: { b: 8, h: 5, f: 0, x: 4, t: '' }, alto: 196 }, [
        ['Cubrir: ocho cuadros por fila, cinco filas.', { t: 'área: 40' }, '$8 \\cdot 5 = 40$'],
        ['Rodear: se suman los cuatro lados.', { t: 'perímetro: 26' }, '$2 \\cdot (8 + 5) = 26$'],
        ['Con el mismo borde, otro rectángulo: 10 por 3.', { b: 10, h: 3, t: 'perímetro: 26' }],
        ['Y su área es otra, aunque el borde no cambió.', { t: 'área: 30' }, '$10 \\cdot 3 = 30$'],
        ['El borde no decide la superficie.', {}],
      ], 'Perímetro: se rodea, en metros. Área: se cubre, en metros cuadrados.'),
      xpHaz('fichas', 'Una cancha mide 12 m por 7 m. Pon su borde y su superficie.', { slots: fila('borde (m)', 'superficie (m²)'), fichas: ['38', '84', '19', '48', '24'], meta: ['38', '84'], alto: 96, pista: 'El borde suma los cuatro lados; la superficie multiplica.' }, '$2 \\cdot 19 = 38$ y $12 \\cdot 7 = 84$.')],
    ['Medio rectángulo',
      xpMira('dibujo', 'Segunda idea: el triángulo es **la mitad** de su rectángulo.', { dib: rect, v: { b: 8, h: 6, f: 0, x: 3, t: '' }, alto: 196 }, [
        ['El rectángulo tiene 48 cuadros.', { t: '48' }],
        ['El triángulo ocupa la mitad: 24.', { f: 1, t: '24' }, '$\\tfrac{8 \\cdot 6}{2} = 24$'],
        ['Si la punta se corre a un lado, sigue valiendo 24.', { x: 7 }],
        ['Solo importan la base y la altura.', { x: 1 }],
        ['La altura va derecha, nunca por el lado inclinado.', {}],
      ], 'Triángulo: base por altura entre 2.'),
      xpHaz('dibujo', 'La base mide 10. Mueve la altura hasta que el triángulo tenga área **25**.', { dib: (v, K) => rect({ b: 10, h: v.h, f: 1, x: 4 }, K), v: { h: 2 }, metas: { h: 5 }, alto: 250, manijas: [{ k: 'h', min: 1, max: 7, paso: 1, et: 'altura' }], lee: v => `$10 \\cdot ${v.h} \\div 2 = ${5 * v.h}$`, dice: () => 'Es la mitad del rectángulo.' }, '$10 \\cdot 5 \\div 2 = 25$.')],
    ['El promedio de las bases',
      xpMira('dibujo', 'Tercera idea: un trapecio vale lo mismo que un rectángulo con el **promedio** de sus bases.', { dib: trap, v: { B: 14, k: 6, f: 0, t: '' }, alto: 180 }, [
        ['Una base mide 14 y la otra, 6.', {}],
        ['A mitad de camino está el 10.', { t: 'promedio: 10' }, '$(14 + 6) \\div 2 = 10$'],
        ['Las puntas que sobran llenan los huecos.', { f: 1 }],
        ['Con altura 5, el área es 50.', { t: 'área: 50' }, '$10 \\cdot 5 = 50$'],
        ['Y un rombo: la mitad del rectángulo de sus diagonales.', {}],
      ], 'Trapecio: promedio de bases por altura. Rombo: diagonales entre 2.'),
      xpHaz('fichas', 'Un trapecio tiene bases 11 y 5 y altura 4. Pon el promedio de las bases y el área.', { slots: fila('promedio', 'área'), fichas: ['8', '32', '16', '64', '220'], meta: ['8', '32'], alto: 96, pista: 'Suma las bases, parte en dos y multiplica por la altura.' }, '$(11 + 5) \\div 2 = 8$ y $8 \\cdot 4 = 32$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A un cuadrado de lado 3 se le triplican los lados. Pon por cuánto se multiplican su borde y su área.', { slots: fila('borde', 'área'), fichas: ['3', '9', '6', '27', '12'], meta: ['3', '9'], alto: 96, pista: 'Calcula el borde y el área antes y después.' }, 'Borde: 12 a 36, por 3. Área: 9 a 81, por 9.')],
  ], 'Rodear suma lados; cubrir cuenta cuadros; y si los lados crecen, el área crece más.');

  xpLec('icf-ma-medida-2', [
    ['El círculo',
      xpMira('dibujo', 'Empecemos por la idea: el borde mide $2\\pi r$ y la superficie, $\\pi r^2$.', { dib: circ, v: { r: 3, a: 0, q: 0, t: '' }, alto: 200 }, [
        ['Radio 3: el borde mide seis veces π.', { t: 'borde: 6π' }, '$2 \\cdot 3 = 6$'],
        ['La superficie mide nueve veces π.', { a: 360, t: 'área: 9π' }, '$3 \\cdot 3 = 9$'],
        ['Con radio 6, el borde se duplica.', { r: 6, t: 'borde: 12π' }, '$2 \\cdot 6 = 12$'],
        ['Pero la superficie se hace cuatro veces mayor.', { t: 'área: 36π' }, '$6 \\cdot 6 = 36$'],
        ['Una rueda que da una vuelta avanza su borde.', { t: '1 vuelta = 12π' }],
      ], 'Borde 2πr, superficie πr². Una vuelta avanza el borde.'),
      xpHaz('fichas', 'Un disco tiene **diámetro** 10. Pon su borde y su superficie, contados en π.', { slots: fila('borde', 'superficie'), fichas: ['10', '25', '20', '100', '5'], meta: ['10', '25'], alto: 96, pista: 'El radio es la mitad del diámetro.' }, 'Radio 5: borde $10\\pi$ y superficie $25\\pi$.')],
    ['Partes y anillos',
      xpMira('dibujo', 'Segunda idea: un sector es **una fracción**; un anillo, **una resta**.', { dib: circ, v: { r: 6, a: 90, q: 0, t: '' }, alto: 200 }, [
        ['Noventa grados son un cuarto de la vuelta.', { t: '90 de 360 = un cuarto' }, '$90 \\div 360 = \\tfrac14$'],
        ['Un cuarto de 36π son 9π.', { t: '9π' }, '$36 \\div 4 = 9$'],
        ['Con 180 grados es la mitad: 18π.', { a: 180, t: '18π' }],
        ['Ahora un anillo: se quita un círculo de radio 3.', { a: 360, q: 3, t: '36π − 9π' }, '$36 - 9 = 27$'],
        ['Se restan las superficies, nunca los radios.', { t: '27π' }],
      ], 'Sector: fracción del círculo. Anillo: afuera menos adentro.'),
      xpHaz('dibujo', 'El círculo mide $36\\pi$. Abre el sector hasta que mida **15π**.', { dib: (v, K) => circ({ r: 6, a: v.a, q: 0 }, K), v: { a: 60 }, metas: { a: 150 }, alto: 260, manijas: [{ k: 'a', min: 30, max: 330, paso: 30, et: 'grados' }], lee: v => `$36 \\cdot ${v.a} \\div 360 = ${v.a / 10}$`, dice: () => '¿Qué fracción del círculo es?' }, '15 de 36 son cinco de cada doce partes: 150°.')],
    ['Sumar piezas o quitar sobras',
      xpMira('dibujo', 'Tercera idea: una figura rara se **corta** en piezas o se **completa**.', { dib: casa, v: { t0: 60, f: 0, t: '' }, alto: 200 }, [
        ['La pared mide 12 por 7: son 84.', { t: 'pared: 84' }, '$12 \\cdot 7 = 84$'],
        ['El techo es un triángulo de base 12 y altura 6.', { t: 'techo: 36' }, '$\\tfrac{12 \\cdot 6}{2} = 36$'],
        ['Sumando las dos piezas: 120.', { t: '84 + 36 = 120' }],
        ['También: la caja completa mide 12 por 13.', { f: 1, t: 'caja: 156' }, '$12 \\cdot 13 = 156$'],
        ['Y sobran dos esquinas de 18: quedan 120.', { t: '156 − 36 = 120' }],
      ], 'Suma las piezas o quita lo que sobra: da igual.'),
      xpHaz('fichas', 'A una placa de 9 por 6 se le quita un cuadrado de lado 3 en una esquina. Pon lo que se quita y lo que queda.', { slots: fila('se quita', 'queda'), fichas: ['9', '45', '12', '42', '54'], meta: ['9', '45'], alto: 96, pista: 'El cuadrado mide lado por lado.' }, '$3 \\cdot 3 = 9$ y $54 - 9 = 45$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un jardín redondo de radio 4 m lleva alrededor un camino de 1 m de ancho. Pon, en π, el área del jardín y la del camino.', { slots: fila('jardín', 'camino'), fichas: ['16', '9', '25', '1', '8'], meta: ['16', '9'], alto: 96, pista: 'El borde de afuera del camino tiene radio 5.' }, '$16\\pi$ y $25\\pi - 16\\pi = 9\\pi$.')],
  ], 'Borde, superficie, fracción de la vuelta y afuera menos adentro.');

  xpLec('icf-ma-medida-3', [
    ['Por capas',
      xpMira('dibujo', 'Empecemos por la idea: el volumen es **una capa repetida**.', { dib: pila, v: { c: 1, t: '' }, alto: 190 }, [
        ['Una capa de 4 por 3 tiene doce cubos.', { t: '12' }, '$4 \\cdot 3 = 12$'],
        ['Con tres capas ya hay treinta y seis.', { c: 3, t: '36' }, '$12 \\cdot 3 = 36$'],
        ['Con cinco capas hay sesenta cubos.', { c: 5, t: '60' }, '$12 \\cdot 5 = 60$'],
        ['Con un cilindro es igual: base redonda por altura.', {}, '$\\pi r^2 \\cdot h$'],
        ['Radio 2 y altura 5: veinte veces π.', {}, '$4 \\cdot 5 = 20$'],
      ], 'Prisma o cilindro: área de la base por altura.'),
      xpHaz('dibujo', 'Cada capa es de 4 por 3. Apila hasta tener **48** cubos.', { dib: pila, v: { c: 1 }, metas: { c: 4 }, alto: 250, manijas: [{ k: 'c', min: 1, max: 6, paso: 1, et: 'capas' }], lee: v => `$12 \\cdot ${v.c} = ${12 * v.c}$`, dice: () => 'Cada capa tiene doce.' }, '$48 \\div 12 = 4$.')],
    ['La tercera parte',
      xpMira('dibujo', 'Segunda idea: un cono llena **un tercio** del cilindro de igual base y altura.', { dib: cono, v: { n: 0, t: '' }, alto: 192 }, [
        ['Tienen la misma base y la misma altura.', {}],
        ['Se vacía un cono: un tercio del cilindro.', { n: 1, t: 'un tercio' }],
        ['Se vacía otro cono: ya van dos tercios.', { n: 2, t: 'dos tercios' }],
        ['Con el tercero el cilindro queda lleno.', { n: 3, t: 'lleno' }],
        ['Igual pasa con la pirámide y su prisma.', {}, '$\\tfrac13 \\cdot base \\cdot h$'],
        ['Y una esfera justa llena dos tercios de su cilindro.', { n: 2, t: 'esfera: dos tercios' }],
      ], 'Cono y pirámide: un tercio. Esfera: dos tercios de su cilindro.'),
      xpHaz('fichas', 'Un cilindro mide $30\\pi$. Pon, en π, el cono y la esfera justa de igual base y altura.', { slots: fila('cono', 'esfera'), fichas: ['10', '20', '15', '30', '60'], meta: ['10', '20'], alto: 96, pista: 'Un tercio y dos tercios.' }, '$30 \\div 3 = 10$ y el doble, 20.')],
    ['Piel y litros',
      xpMira('dibujo', 'Tercera idea: la **piel** suma caras y la **capacidad** se pasa a litros.', { dib: piel, v: { f: 0, n: 0, v: 0, l: 0, c: 0 }, alto: 244 }, [
        ['Un cubo de 2 metros: cada cara mide 4.', { f: 1 }, '$2 \\cdot 2 = 4$'],
        ['Tiene seis caras: su piel mide 24.', { n: 1 }, '$6 \\cdot 4 = 24$'],
        ['Su volumen es de ocho metros cúbicos.', { v: 1 }, '$2 \\cdot 2 \\cdot 2 = 8$'],
        ['Cada metro cúbico tiene mil litros.', { l: 1 }, '$8 \\cdot 1\\,000 = 8\\,000$'],
        ['Y un litro son mil centímetros cúbicos.', { c: 1 }],
      ], 'Piel: suma de caras. 1 m³ = 1 000 L; 1 L = 1 000 cm³.'),
      xpHaz('fichas', 'Una caja mide 3 por 2 de base y 4 de alto, en metros. Pon su piel y los litros que caben.', { slots: fila('piel (m²)', 'litros'), fichas: ['52', '24000', '26', '2400', '24'], meta: ['52', '24000'], alto: 96, pista: 'Las caras son 6, 12 y 8, cada una dos veces.' }, '$2 \\cdot 26 = 52$ y $24 \\cdot 1\\,000 = 24\\,000$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A una caja de 2 por 3 por 5 se le duplican las tres medidas. Pon el volumen de antes y por cuánto se multiplica.', { slots: fila('antes', 'se multiplica por'), fichas: ['30', '8', '2', '6', '4'], meta: ['30', '8'], alto: 96, pista: 'Se duplica tres veces: largo, ancho y alto.' }, '$2 \\cdot 3 \\cdot 5 = 30$ y $2 \\cdot 2 \\cdot 2 = 8$.')],
  ], 'Capas, tercios, caras y litros: con eso se mide cualquier recipiente.');
}
;
//#archivo js/explora-icf-ma-4-pasos.js
// Preicfes · Matemáticas, mundo 4 «Áreas y Volúmenes», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es medir
// (palito y cuadrito), radio, diámetro y π, y qué es el volumen, hasta las trampas que más salen (perímetro frente a área, m² a
// cm², radio frente a diámetro, m³ a litros) y el formato del examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Rectángulo de 5 por 3 en cuadros de 28: `lado` resalta el borde de abajo; k cuadros pintados.
  const malla = (v, K) => {
    const u = 28, x0 = 100, y0 = 140; let h = '';
    for (let i = 0; i < 15; i++) h += K.r(x0 + (i % 5) * u, y0 - (Math.floor(i / 5) + 1) * u, u, u, i < Math.round(v.k) ? 'fa' : 'fc', 0);
    if (v.lado) { h += K.l(x0, y0, x0 + 5 * u, y0, 'lg gr'); for (let i = 0; i <= 5; i++) h += K.l(x0 + i * u, y0 - 5, x0 + i * u, y0 + 5, 'lg'); }
    if (v.uno) h += K.r(x0, y0 - u, u, u, 'fA', 0);
    return h + K.t(x0 + 2.5 * u, y0 + 22, '5 m', 's tm') + K.t(x0 - 10, y0 - 1.5 * u + 4, '3 m', 's tm', 'end') + K.t(170, 22, v.t || '', 'ta');
  };
  // Un metro cuadrado partido en 10 × 10; las primeras f filas pintadas.
  const metro = (v, K) => {
    let h = '';
    for (let i = 0; i < 100; i++) h += K.r(110 + (i % 10) * 12, 24 + Math.floor(i / 10) * 12, 12, 12, Math.floor(i / 10) < Math.round(v.f) ? 'fa' : 'fc', 0);
    return h + K.t(170, 162, '100 cm', 's tm') + K.t(102, 88, '100 cm', 's tm', 'end') + K.t(240, 80, v.t || '', 'ta', 'start');
  };
  // Círculo de radio 3 (u = 12): radio, diámetro y el borde estirado, medido en diámetros.
  const circulo = (v, K) => {
    const c = [170, 66], r = 36; let h = K.c(c[0], c[1], r, 'fc') + K.c(c[0], c[1], 3, 'fk');
    if (v.r) h += K.l(c[0], c[1], c[0] + r, c[1], 'lg gr') + K.t(c[0] + r / 2, c[1] - 6, v.rr || 'r = 3', 's tg');
    if (v.d) h += K.l(c[0] - r, c[1] + 0.1, c[0] + r, c[1] + 0.1, 'lf gr') + K.t(c[0], c[1] + 18, v.dd || 'd = 6', 's tf');
    if (v.e) {
      const L = Math.PI * 2 * r, x0 = 170 - L / 2;
      h += K.l(x0, 140, x0 + L, 140, 'la gr');
      for (let k = 0; k <= 3; k++) h += K.l(x0 + k * 2 * r, 134, x0 + k * 2 * r, 146, 'lf') + (k < 3 ? K.t(x0 + (k + 0.5) * 2 * r, 160, 'd', 's tf') : '');
      h += K.t(x0 + L + 5, 145, '+0.14', 's tm', 'start');
    }
    return h + K.t(170, 186, v.t || '', 'ta');
  };
  // Caja de a × b × c cubitos.
  const caja = (v, K) => K.caja([150, 150], 22, v.a, v.b, v.c, 'fa') + K.t(270, 40, v.t || '', 'ta', 'middle');

  // ---------------------------------------------------------------------- escenas vivas (spec 2026-11-30-explicaciones-vivas)
  const clip = x => Math.max(0, Math.min(1, x));
  // Un metro cúbico: cien centímetros en cada dirección, así que el cambio de unidad va al cubo.
  const alcubo = (v, K) => {
    let h = K.f(v.q, K.caja([90, 128], 40, 1, 1, 1, 'fa', false) + K.t(90, 38, '1 m³', 'b ta'));
    h += K.f(v.a, K.t(46, 142, '100 cm', 's tg') + K.t(136, 142, '100 cm', 's tg') + K.t(132, 90, '100 cm', 's tg', 'start') + K.t(252, 46, '100 · 100 · 100', 'b tg'));
    h += K.f(v.b, K.t(252, 80, '1 000 000 cm³', 'b ta')) + K.f(v.l, K.t(252, 116, '= 1 000 litros', 'b to'));
    let r = K.l(24, 196, 84, 196, 'la gr') + K.t(54, 230, 'largo: 100', 's') + K.r(140, 164, 44, 44, 'fa', 3) + K.t(162, 230, 'área: 100²', 's') +
      K.caja([268, 210], 26, 1, 1, 1, 'fa', false) + K.t(268, 230, 'volumen: 100³', 's');
    return h + K.f(v.r, r);
  };

  // ---------------------------------------------- figuras de «Así lo pregunta el examen» (escena hoja: dib(K, n), 340 de ancho)
  // Rectángulo de w por h metros a escala u, con sus medidas. n: 1 cubre (área), 2 resalta dos lados, 3 rodea los cuatro.
  const lote = (w, h, u, cuenta) => (K, n) => {
    const W = w * u, H = h * u, x = 170 - W / 2, y = 22;
    let s = K.r(x, y, W, H, n === 1 ? 'fa' : 'fc', 0) + K.pl([[x, y], [x + W, y], [x + W, y + H], [x, y + H], [x, y]], 'lm');
    if (n === 2) s += K.pl([[x, y + H], [x + W, y + H], [x + W, y]], 'lf gr');
    if (n === 3) s += K.pl([[x, y], [x + W, y], [x + W, y + H], [x, y + H], [x, y]], 'lg gr');
    if (n && cuenta) s += K.t(170, y + H / 2 + 5, cuenta[n - 1], 's ta');
    return s + K.t(170, y + H + 18, `${w} m`, 's tg') + K.t(x - 8, y + H / 2 + 4, `${h} m`, 's tg', 'end');
  };
  // Cuadrado de lado `lado` con un círculo de diámetro d en el centro. n: 1 radio y diámetro, 2 lo que sobra.
  const placa = (lado, d, u, unidad, cl = ['fc', 'fn']) => (K, n) => {
    const S = lado * u, x = 170 - S / 2, y = 10, R = d * u / 2, cy = y + S / 2;
    let s = K.r(x, y, S, S, n === 2 ? 'fa' : cl[0], 0) + K.c(170, cy, R, n === 2 ? 'fc' : cl[1]) + K.c(170, cy, R, 'fn lm') + K.pl([[x, y], [x + S, y], [x + S, y + S], [x, y + S], [x, y]], 'lm');
    if (n === 1) s += K.l(170 - R, cy, 170 + R, cy, 'lf gr') + K.l(170, cy, 170, cy - R, 'lg gr') + K.t(174, cy - R / 2 + 4, `r = ${d / 2}`, 's tg', 'start') + K.t(170, cy + 18, `d = ${d}`, 's tf');
    else if (n === 2) s += K.t(x - 8, y + 16, 'sobra', 's ta', 'end');
    else s += K.l(170 - R, cy, 170 + R, cy, 'lm d') + K.t(170, R < 30 ? cy - R - 6 : cy - 6, `${d} ${unidad}`, 's tg');
    return s + K.t(170, y + S + 18, `${lado} ${unidad}`, 's tg');
  };
  // Tanque cilíndrico de radio 1 m y alto 2 m. n: 1 el 2 es la altura, 2 un cono adentro, 3 la base por la altura.
  const tanque = (K, n) => {
    const cx = 170, yb = 132, rx = 44, ry = 12, H = 92, yt = yb - H;
    const el = (y, cls) => `<ellipse class="xf ${cls}" cx="${cx}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
    let s = el(yb, n === 3 ? 'fa' : 'fc') + K.r(cx - rx, yt, 2 * rx, H, 'fc', 0) + el(yt, 'fc') + K.l(cx - rx, yt, cx - rx, yb, 'lm') + K.l(cx + rx, yt, cx + rx, yb, 'lm');
    s += `<ellipse class="xl lm" cx="${cx}" cy="${yb}" rx="${rx}" ry="${ry}"/>`;
    if (n === 2) s += K.pl([[cx - rx, yt], [cx, yb], [cx + rx, yt]], 'lf d') + K.t(cx, yt + 34, 'cono', 's tf');
    s += K.l(cx, yb, cx + rx, yb, 'lg gr') + K.t(cx + rx / 2, yb + ry + 16, '1 m', 's tg');
    s += K.l(cx + rx + 16, yt, cx + rx + 16, yb, n === 1 ? 'lf gr' : 'lm') + K.t(cx + rx + 22, (yt + yb) / 2 + 4, n === 1 ? '2 m de alto' : '2 m', n === 1 ? 's tf' : 's tg', 'start');
    if (n === 3) s += K.t(cx - rx - 10, yb + 4, 'base', 's ta', 'end');
    return s;
  };
  // Piscina de 5 por 3 por 1.2 m en isométrica.
  const piscina = K => {
    const o = [168, 132], u = 22, I = (x, y, z) => K.iso(o, u, x, y, z);
    const mid = (P, Q, dx, dy) => [(P[0] + Q[0]) / 2 + dx, (P[1] + Q[1]) / 2 + dy];
    const a = mid(I(0, 0, 0), I(5, 0, 0), 8, 16), b = mid(I(0, 0, 0), I(0, 3, 0), -10, 16), c = mid(I(0, 3, 0), I(0, 3, 1.2), -8, 4);
    return K.caja(o, u, 5, 3, 1.2, 'ag2', false) + K.t(a[0], a[1], '5 m', 's tg') + K.t(b[0], b[1], '3 m', 's tg') + K.t(c[0], c[1], '1.2 m', 's tg', 'end');
  };

  xpAmplia('icf-ma-medida-1', {
    conecta: 'icf-ma-potencias-1',
    desde: [
      ['Desde cero: medir con palitos y cuadritos',
        xpMira('dibujo', '**Medir** es contar cuántas veces cabe una unidad. Para un borde la unidad es un palito; para una superficie, un cuadrito.', { dib: malla, v: { k: 0, lado: 0, uno: 0, t: '' }, alto: 180 }, [
          ['En la lección de cuadrados viste que filas por columnas cuentan los cuadritos.', {}],
          ['Medir es contar cuántas veces cabe una unidad. Para un borde, un palito de 1 m.', { lado: 1 }],
          ['El lado de abajo mide 5 palitos: 5 metros.', { lado: 1, t: 'borde: metros' }],
          ['Para una superficie, la unidad es un cuadrito de 1 m por 1 m: un metro cuadrado.', { uno: 1, lado: 0, t: '1 m²' }],
          ['Aquí caben 5 por 3 cuadritos: 15 metros cuadrados.', { k: 15, uno: 0, t: '15 m²' }, '$5 \\cdot 3 = 15$'],
          ['Metros para bordes, metros cuadrados para superficies: nunca se mezclan.', { k: 15, lado: 1 }],
        ], 'Borde en metros (m), superficie en metros cuadrados (m²).'),
        xpHaz('hoja', 'Se va a comprar **guardaescoba**, la tira que va pegada a lo largo del borde del piso. Subraya qué hay que medir.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El área del piso, en m².'], ['El perímetro del piso, en m.'], ['El volumen del cuarto, en m³.']], pista: 'La tira no cubre el piso: va pegada al borde, alrededor.' }, 'La tira rodea el cuarto: se mide el perímetro, en metros.')],
    ],
    despues: [
      ['Más difícil: pasar unidades de área',
        xpMira('dibujo', 'Un metro tiene 100 cm, pero un **metro cuadrado** no tiene 100 cm². Mira por qué.', { dib: metro, v: { f: 0, t: '' }, alto: 176 }, [
          ['Un metro tiene 100 centímetros. ¿Cuántos centímetros cuadrados tiene un metro cuadrado?', {}],
          ['Tentación: decir 100. Pero un metro cuadrado es un cuadrado de 100 por 100.', {}],
          ['Cada fila del dibujo son 100 cuadritos de 1 cm², y hay 100 filas.', { f: 1, t: '100' }],
          ['En total, 100 por 100: 10 000 centímetros cuadrados.', { f: 10, t: '10 000' }, '$100 \\cdot 100 = 10\\,000$'],
          ['Al pasar áreas, el cambio de unidad se eleva al cuadrado.', {}, '$1 \\text{ m}^2 = 10\\,000 \\text{ cm}^2$'],
        ], '1 m² = 100 · 100 = 10 000 cm²: en área el cambio va al cuadrado.'),
        xpHaz('fichas', 'Una baldosa mide 50 cm por 50 cm. Pon su área en cm² y cuántas baldosas cubren **1 m²**.', { slots: fila('área (cm²)', 'en 1 m²'), fichas: ['2 500', '4', '100', '2', '250'], meta: ['2 500', '4'], alto: 96, pista: 'Un metro cuadrado tiene 10 000 cm². ¿Cuántas veces cabe la baldosa?' }, '$50 \\cdot 50 = 2\\,500$ y $10\\,000 \\div 2\\,500 = 4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un lote rectangular mide 20 m por 10 m. Para cercarlo con una vuelta de alambre, Lucía compra 200 m. ¿Hizo bien la cuenta?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 20 · 10 = 200.'], ['No, porque la cerca rodea el lote: 2 · (20 + 10) = 60 m.'], ['No, porque bastan 30 m: 20 + 10.'], ['Sí, porque un lote grande necesita mucho alambre.']], figura: { alto: 140, alt: 'Un lote rectangular de 20 m por 10 m.', dib: lote(20, 10, 9, ['20 · 10: cubre', '20 + 10: dos lados', '20 + 10 + 20 + 10']) } }, [
        ['Antes de leer las opciones: cercar es rodear, así que se pide el perímetro.', {}],
        ['Se suman los cuatro lados: 60 m. Entonces la respuesta es No.', {}, '$20 + 10 + 20 + 10 = 60$'],
        ['A multiplica: eso es el área, la superficie, en metros cuadrados.', { luz: [0], nota: { 0: 'es el área' }, fig: 1 }],
        ['C suma solo dos lados: le falta la otra mitad del borde.', { luz: [2], nota: { 2: 'dos lados' }, fig: 2 }],
        ['D da una razón que suena bien, pero no sale de ninguna cuenta.', { luz: [3], nota: { 3: 'sin cuenta' }, fig: 0 }],
        ['B rodea los cuatro lados. Es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 3 }],
      ], 'Decide primero si la situación pide rodear o cubrir.'),
      xpHaz('hoja', 'Un salón de 8 m por 5 m se cubrirá con baldosas de 1 m². Diego dice que necesita 26 baldosas. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 2 · (8 + 5) = 26.'], ['No, necesita 40, porque cubrir es contar cuadros: 8 · 5.'], ['No, necesita 13: 8 + 5.'], ['Sí, porque las baldosas se ponen por el borde.']], figura: { alto: 140, alt: 'Un salón rectangular de 8 m por 5 m.', dib: lote(8, 5, 18) }, pista: 'Las baldosas cubren todo el piso. ¿Eso es rodear o cubrir?' }, 'Cubrir es área: $8 \\cdot 5 = 40$ baldosas.')],
    cierre: 'Rodear suma lados en metros; cubrir cuenta cuadros en m²; y 1 m² son 10 000 cm².',
  });

  xpAmplia('icf-ma-medida-2', {
    conecta: 'icf-ma-medida-1',
    desde: [
      ['Desde cero: radio, diámetro y π',
        xpMira('dibujo', 'El círculo no tiene lados. Para medirlo se usan su **radio**, su **diámetro** y un número especial: **π**.', { dib: circulo, v: { r: 0, d: 0, e: 0, t: '' }, alto: 196 }, [
          ['En la lección de perímetro y área viste que rodear suma lados y cubrir cuenta cuadros.', {}],
          ['El círculo no tiene lados. Su centro es el punto del medio.', { t: 'centro' }],
          ['El radio va del centro hasta el borde. Aquí mide 3.', { r: 1, t: 'radio' }],
          ['El diámetro cruza de borde a borde por el centro: son dos radios, 6.', { r: 1, d: 1, t: 'diámetro = 2 radios' }],
          ['Si estiras el borde, mide un poco más de 3 diámetros: unas 3.14 veces.', { d: 1, e: 1, t: 'borde ≈ 3.14 diámetros' }],
          ['Ese número, 3.14…, se llama π. Por eso el borde es π por el diámetro.', { d: 1, e: 1, t: 'borde = π · d' }, '$\\pi \\cdot 6 = 2\\pi \\cdot 3$'],
        ], 'Diámetro = 2 radios; el borde del círculo mide π por el diámetro.'),
        xpHaz('fichas', 'Una rueda tiene **radio** 20 cm. Pon su diámetro y lo que avanza en una vuelta, con $\\pi \\approx 3.14$.', { slots: fila('diámetro', 'una vuelta (cm)'), fichas: ['40', '125.6', '62.8', '10', '1256'], meta: ['40', '125.6'], alto: 96, pista: 'El diámetro son dos radios. En una vuelta, la rueda avanza su borde.' }, '$d = 40$ y $3.14 \\cdot 40 = 125.6$ cm.')],
    ],
    despues: [
      ['Más difícil: radio frente a diámetro',
        xpMira('dibujo', 'La trampa más común con círculos: el problema da el **diámetro** y la fórmula del área pide el **radio**.', { dib: circulo, v: { r: 0, d: 1, e: 0, dd: 'd = 30 cm', t: '' }, alto: 196 }, [
          ['Una pizza mide 30 cm de diámetro. ¿Cuál es su área?', {}],
          ['La fórmula del área usa el radio, no el diámetro: primero se parte en dos.', { r: 1, rr: 'r = 15', t: 'radio 15' }],
          ['El área es π por 15 al cuadrado: 225π cm².', { r: 1, rr: 'r = 15', t: '225π' }, '$\\pi \\cdot 15^2 = 225\\pi$'],
          ['Quien usa el 30 obtiene 900π: cuatro veces más. Trampa.', { t: '900π: trampa' }, '$30^2 = 900$'],
          ['Dos pizzas de 20 cm de diámetro, con radio 10, dan 200π entre las dos.', { t: '2 · 100π' }, '$2 \\cdot \\pi \\cdot 10^2 = 200\\pi$'],
          ['Una sola de 30 cm, con 225π, trae más que las dos de 20.', { t: '225π > 200π' }],
        ], 'Si te dan el diámetro, pártelo en dos antes de usar πr².'),
        xpHaz('fichas', 'Un tapete redondo mide **4 m de diámetro**. Pon su radio y su área, contada en π.', { slots: fila('radio (m)', 'área (en π)'), fichas: ['2', '4', '16', '8', '1'], meta: ['2', '4'], alto: 96, pista: 'Parte el diámetro en dos y eleva ese número al cuadrado.' }, 'Radio 2: $\\pi \\cdot 2^2 = 4\\pi$ m².')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'A una lámina cuadrada de 10 cm de lado se le recorta el círculo más grande posible. ¿Cuál expresión da el área que **sobra**, en cm²?', { letras: ['A', 'B', 'C', 'D'], paras: [['100 − 25π'], ['100 − 100π'], ['40 − 10π'], ['100 − 10π']], figura: { alto: 158, alt: 'Una lámina cuadrada de 10 cm de lado con el círculo más grande que cabe adentro.', dib: placa(10, 10, 12, 'cm') } }, [
        ['Sobra el cuadrado menos el círculo: hay que hallar las dos áreas.', {}],
        ['El cuadrado de lado 10 tiene 100 cm².', {}, '$10 \\cdot 10 = 100$'],
        ['El círculo más grande toca los cuatro lados: su diámetro es 10 y su radio, 5.', { fig: 1 }],
        ['B usa 10 como radio: confunde el radio con el diámetro.', { luz: [1], nota: { 1: 'diámetro' } }],
        ['C resta bordes y D usa π por el diámetro, la fórmula del borde. No son áreas.', { luz: [2, 3], nota: { 2: 'bordes', 3: 'borde' } }],
        ['A resta π por 5 al cuadrado. Es la correcta.', { luz: [0], nota: { 0: 'correcta' }, fig: 2 }, '$100 - 25\\pi \\approx 21.5$'],
      ], 'En una figura compuesta, halla cada pieza con su fórmula y luego suma o resta.'),
      xpHaz('hoja', 'Un parque cuadrado de 20 m de lado tiene en el centro una fuente redonda de **6 m de diámetro**. Subraya el área de prado que queda, en m².', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['400 − 36π'], ['400 − 9π'], ['80 − 6π'], ['400 − 6π']], figura: { alto: 158, alt: 'Un parque cuadrado de 20 m de lado con una fuente redonda de 6 m de diámetro en el centro.', dib: placa(20, 6, 6, 'm', ['su', 'ag']) }, pista: 'La fuente da el diámetro. ¿Qué número va al cuadrado en el área del círculo?' }, 'Radio 3: $400 - 9\\pi$ m² de prado.')],
    cierre: 'El radio es la mitad del diámetro; el área usa el radio al cuadrado, y lo compuesto se suma o se resta.',
  });

  xpAmplia('icf-ma-medida-3', {
    conecta: 'icf-ma-medida-2',
    desde: [
      ['Desde cero: qué es el volumen',
        xpMira('dibujo', 'El **volumen** es cuánto espacio ocupa algo. Se mide con **cubitos**, como el área se medía con cuadritos.', { dib: caja, v: { a: 1, b: 1, c: 1, t: '' }, alto: 176 }, [
          ['En la lección de círculos viste que el área del círculo es π por el radio al cuadrado.', {}],
          ['El volumen es cuánto espacio ocupa algo. Se mide con cubitos.', {}],
          ['Un cubito de 1 cm de largo, ancho y alto es un centímetro cúbico: 1 cm³.', { t: '1 cm³' }],
          ['Una caja de 3 por 2 por 2 se llena con 12 cubitos: 12 cm³.', { a: 3, b: 2, c: 2, t: '12 cm³' }, '$3 \\cdot 2 \\cdot 2 = 12$'],
          ['La capacidad es cuánto líquido cabe adentro de un recipiente.', { t: 'capacidad' }],
          ['Un cubo de 10 cm de lado guarda justo 1 litro: 1 000 cm³.', { t: '1 L = 1 000 cm³' }, '$10 \\cdot 10 \\cdot 10 = 1\\,000$'],
        ], 'Volumen en cubitos (cm³, m³); capacidad en litros: 1 L = 1 000 cm³.'),
        xpHaz('fichas', 'Un cartón de leche mide 10 cm por 10 cm de base y 20 cm de alto. Pon su volumen en cm³ y en litros.', { slots: fila('cm³', 'litros'), fichas: ['2 000', '2', '200', '20', '0.2'], meta: ['2 000', '2'], alto: 96, pista: 'Multiplica las tres medidas. Cada 1 000 cm³ es un litro.' }, '$10 \\cdot 10 \\cdot 20 = 2\\,000$ cm³: 2 litros.')],
    ],
    despues: [
      ['Más difícil: pasar unidades de volumen',
        xpMira('dibujo', 'Así como 1 m² son 10 000 cm², un **metro cúbico** guarda muchísimos centímetros cúbicos: el cambio va **al cubo**.', { dib: alcubo, v: { q: 0, a: 0, b: 0, l: 0, r: 0 }, alto: 238 }, [
          ['Un metro tiene 100 cm. ¿Cuántos cm³ tiene un metro cúbico?', { q: 1 }],
          ['Un metro cúbico es un cubo de 100 por 100 por 100 centímetros.', { a: 1 }],
          ['Son 100 por 100 por 100: un millón de centímetros cúbicos.', { b: 1 }, '$100^3 = 1\\,000\\,000$'],
          ['Cada litro son 1 000 cm³, así que en 1 m³ caben 1 000 litros.', { l: 1 }, '$1\\,000\\,000 \\div 1\\,000 = 1\\,000$'],
          ['Largo: por 100. Área: por 100 al cuadrado. Volumen: por 100 al cubo.', { r: 1 }],
        ], '1 m³ = 1 000 000 cm³ = 1 000 litros.'),
        xpHaz('fichas', 'Un tanque de **2 m³** se llena con baldes de 10 litros. Pon los litros del tanque y cuántos baldes hacen falta.', { slots: fila('litros', 'baldes'), fichas: ['2 000', '200', '20', '2 000 000', '20 000'], meta: ['2 000', '200'], alto: 96, pista: 'Cada metro cúbico son 1 000 litros. Después reparte en baldes de 10.' }, '$2 \\cdot 1\\,000 = 2\\,000$ L y $2\\,000 \\div 10 = 200$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un tanque cilíndrico tiene 1 m de radio y 2 m de alto. ¿Cuántos litros le caben? Usa $\\pi \\approx 3.14$.', { letras: ['A', 'B', 'C', 'D'], paras: [['6.28 litros'], ['6 280 litros'], ['25 120 litros'], ['2 093 litros']], figura: { alto: 166, alt: 'Un tanque cilíndrico de 1 m de radio y 2 m de alto.', dib: tanque } }, [
        ['Cilindro: área de la base por la altura. La base es un círculo de radio 1.', {}],
        ['Base: π por 1 al cuadrado, 3.14 m². Por 2 de alto: 6.28 m³.', {}, '$3.14 \\cdot 1^2 \\cdot 2 = 6.28$'],
        ['A deja metros cúbicos y los llama litros: unidades mezcladas.', { luz: [0], nota: { 0: 'unidades' } }],
        ['C usa 2 como radio: confunde el radio con el diámetro.', { luz: [2], nota: { 2: 'diámetro' }, fig: 1 }],
        ['D toma un tercio, como si fuera un cono. Pero es un cilindro.', { luz: [3], nota: { 3: 'es un cono' }, fig: 2 }],
        ['Cada metro cúbico son 1 000 litros: 6 280 litros. B es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 3 }],
      ], 'Calcula el volumen en m³ y conviértelo a litros al final.'),
      xpHaz('hoja', 'Una piscina mide 5 m de largo, 3 m de ancho y 1.2 m de hondo. Subraya cuántos litros le caben.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['18 litros'], ['18 000 litros'], ['9.2 litros'], ['1 800 litros']], figura: { alto: 150, alt: 'Una piscina de 5 m de largo, 3 m de ancho y 1.2 m de hondo.', dib: piscina }, pista: 'Multiplica las tres medidas en metros y fíjate en la unidad del resultado.' }, '$5 \\cdot 3 \\cdot 1.2 = 18$ m³, que son 18 000 litros.')],
    cierre: 'Volumen es base por altura en cubitos; 1 L = 1 000 cm³ y 1 m³ = 1 000 L.',
  });
}
;
//#archivo js/explora-icf-ma-5.js
// Preicfes · Matemáticas, mundo 5 «Funciones Lineales» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Plano de 0 a 8 y de 0 a 24 (o v.h): recta y = b + m x, con el escalón entre p y q.
  const X = x => 52 + x * 32, Y = (y, h) => 176 - y / h * 144;
  const ejes = (K, h) => { let s = ''; for (let i = 0; i <= 8; i += 2) s += K.l(X(i), 32, X(i), 176, i ? 'ls' : 'lm') + K.t(X(i), 192, i, 's tm'); for (let k = 0; k <= 4; k++) s += K.l(52, Y(k * h / 4, h), 308, Y(k * h / 4, h), k ? 'ls' : 'lm') + (k ? K.t(46, Y(k * h / 4, h) + 4, Math.round(k * h / 4), 's tm', 'end') : ''); return s; };
  const plano = (v, K) => { const h = 24, f = x => v.b + v.m * x, seg = (b, m, cls) => K.pl([[X(0), Y(b, h)], [X(8), Y(b + m * 8, h)]], cls); return ejes(K, h) + seg(v.b, v.m, 'la gr') + K.f(v.e, K.pl([[X(v.p), Y(f(v.p), h)], [X(v.q), Y(f(v.p), h)], [X(v.q), Y(f(v.q), h)]], 'lg gr') + K.c(X(v.p), Y(f(v.p), h), 5, 'fG') + K.c(X(v.q), Y(f(v.q), h), 5, 'fG')) + K.f(v.s, seg(v.b2, v.m2, 'lf gr')) + K.t(180, 20, v.t || '', 'ta'); };
  const D = { b: 4, m: 2, p: 1, q: 3, e: 0, s: 0, b2: 12, m2: 1, t: '' };
  // Barra de fijo más n pedazos.
  const barra = (v, K) => { const u = 7; return K.r(30, 60, v.b * u, 34, 'fg', 0) + Array.from({ length: Math.round(v.n) }, (_, i) => K.r(30 + (v.b + i * v.m) * u, 60, v.m * u, 34, 'fa', 0)).join('') + K.t(30, 48, 'fijo', 's tm', 'start') + K.t(170, 128, v.t || '', 'ta'); };

  const lim = x => Math.max(0, Math.min(1, x));
  // Tres tasas: la carretera partida en horas, el precio partido en kilos y el hongo que crece cada día.
  const unidades = (v, K) => {
    const uni = (y, num, que, cada, cls, on) => K.f(on, K.t(294, y, num, `b ${cls}`)) + K.f(v.n, K.t(294, y + 18, que, `s ${cls}`)) + K.f(v.p, K.t(294, y + 34, cada, 's'));
    let h = K.t(20, 18, '180 km en 3 h', 's tm', 'start') + K.l(20, 54, 236, 54, 'lm');
    for (let i = 0; i < 4; i++) h += K.l(20 + 72 * i, 49, 20 + 72 * i, 59, 'lm');
    for (let i = 0; i < 3; i++) h += K.f(lim(v.a * 3 - i), K.l(20 + 72 * i, 54, 20 + 72 * (i + lim(v.a * 3 - i)), 54, 'la gr') + K.t(56 + 72 * i, 74, '60 km', 's ta'));
    h += VV.carro(20 + 216 * v.a, 51, { w: 30, rueda: v.a * 720 }) + uni(40, '60', 'km', 'por hora', 'ta', lim(v.a * 4 - 3));
    let kg = K.t(20, 98, 'de 2 a 6 kg: sube $12', 's tm', 'start');
    for (let i = 0; i < 4; i++) kg += K.r(20 + 55 * i, 106, 50, 26, 'fc', 5) + K.f(lim(v.b * 4 - i), K.r(20 + 55 * i, 106, 50, 26, 'fg', 5) + K.t(45 + 55 * i, 123, '$3', 's'));
    h += K.f(lim(v.b * 5), kg) + uni(112, '3', '$', 'por kilo', 'tg', lim(v.b * 4 - 3));
    let mm = K.t(20, 158, '20 mm en 5 días', 's tm', 'start') + K.l(14, 212, 240, 212, 'lm');
    for (let i = 0; i < 5; i++) mm += K.r(26 + 44 * i, 212 - 8 * (i + 1) * lim(v.c * 5 - i), 28, 8 * (i + 1) * lim(v.c * 5 - i), 'ff', 4) + K.t(40 + 44 * i, 228, i + 1, 's tm');
    return h + K.f(lim(v.c * 5), mm) + uni(180, '4', 'mm', 'por día', 'tf', lim(v.c * 5 - 4));
  };
  // El total de 50: el fijo se aparta, el resto se parte en horas de 7 y al final se vuelve a armar.
  const quitaFijo = (v, K) => {
    const dy = 58 * v.q * (1 - v.c);
    let h = K.t(170, 28, 'total: 50', 'b') + K.r(30, 46, 280, 34, 'fn d', 4);
    let b = '';
    if (v.r < 0.5) b = K.r(114, 46, 196, 34, 'fa', 4) + K.t(212, 68, v.q > 0.5 ? '50 − 15 = 35' : '7 por cada hora', 's');
    else for (let i = 0; i < 5; i++) b += K.r(114 + 39.2 * i + 2 * v.r, 46, 39.2 - 4 * v.r, 34, 'fa', 4) + K.t(133.6 + 39.2 * i, 68, '7', 's');
    h += K.f(v.a, b + K.r(30, 46 + dy, 82, 34, 'fg', 4) + K.t(71, 68 + dy, 'fijo 15', 's'));
    h += K.f(v.r, K.cota(116, 94, 308, 94, '5 horas', 'ta')) + K.f(v.c, K.t(212, 136, '15 + 35 = 50 ✓', 'to'));
    let mal = '';
    for (let i = 0; i < 7; i++) mal += K.r(30 + 40 * i, 160, 37, 24, 'ff d', 3);
    return h + K.f(v.e, mal + K.l(152, 154, 188, 190, 'lf gr') + K.l(188, 154, 152, 190, 'lf gr') + K.t(170, 208, '50 ÷ 7 reparte también el fijo', 's tf'));
  };
  // Cuánto cuesta cada plan: el fijo (color lleno) y lo que crece con los viajes.
  const planes = (v, K) => {
    const fila2 = (y, letra, fijo, por, n, tono, lleno, cls) => K.t(30, y - 8, n > 0.5 ? `${letra}: ${fijo} + ${por === 1 ? '' : `${por} · `}${Math.round(n)}` : `${letra}: ${fijo} fijos + ${por} por viaje`, 's tm', 'start') +
      K.r(30, y, fijo * 6, 28, lleno, 4) + K.r(30 + fijo * 6, y, por * n * 6, 28, tono, 4) + K.f(lim(n), K.t(38 + (fijo + por * n) * 6, y + 20, Math.round(fijo + por * n), `b ${cls}`, 'start'));
    return K.f(v.f, fila2(40, 'A', 4, 3, v.na, 'fa', 'fA', 'ta') + fila2(110, 'B', 16, 1, v.nb, 'fg', 'fG', 'tg')) + (v.q ? VV.chip(170, 176, v.q, 'fo') : '');
  };

  // Pasos que se tocan sobre la figura (spec 2026-12-03-ma-interactiva): la escalera de escalones iguales, los puntos que faltan
  // de una recta y el camión que avanza por la carretera.
  const escalera = (v, K) => {
    const st = [[2, 3]];
    for (let i = 1; i <= 6; i++) st.push([2 + i, 3 + (i - 1) * v.h], [2 + i, 3 + i * v.h]);
    return ejes(K, 24) + K.pl(st.map(([x, y]) => [X(x), Y(y, 24)]), 'la gr') + K.c(X(2), Y(3, 24), 5, 'fG') + K.c(X(8), Y(21, 24), 5, 'fG')
      + K.t(X(2), Y(3, 24) + 17, '(2, 3)', 's tg') + K.t(X(8) - 8, Y(21, 24) - 9, '(8, 21)', 's tg', 'end') + K.t(180, 20, v.h === 3 ? '3 cm por semana' : '', 'ta');
  };
  const faltan = (v, K) => ejes(K, 24) + (v.a === 22 && v.e === 6 ? K.pl([[X(0), Y(22, 24)], [X(8), Y(6, 24)]], 'la gr') : '') + [[1, 20], [4, 14]].map(([x, y]) => K.c(X(x), Y(y, 24), 5, 'fG') + K.t(X(x) + 9, Y(y, 24) - 7, y, 's tg', 'start')).join('')
    + K.t(X(0) + 20, Y(v.a, 24) + 4, v.a, 'ta', 'start') + K.t(X(8) - 20, Y(v.e, 24) + 4, v.e, 'ta', 'end');
  const ruta = (v, K) => {
    const C = k => 30 + k * 280 / 120; let s = K.l(30, 112, 310, 112, 'gr') + K.t(30, 34, 'con 45 galones: 360 km', 's tm', 'start') + K.t(310, 34, 'ahora: 10 galones', 's tg', 'end');
    for (let k = 0; k <= 120; k += 10) s += K.l(C(k), 112, C(k), k % 20 ? 117 : 121, 'lm') + (k % 20 ? '' : K.t(C(k), 136, k, 's tm'));
    return s + K.l(30, 112, C(v.k), 112, 'la gr') + VV.carro(C(v.k) - 15, 96, { w: 30, rueda: v.k * 9 }) + K.t(310, 152, 'km', 's tm', 'end');
  };

  xpLec('icf-ma-lineal-1', [
    ['Por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: la **pendiente** es lo que sube entre lo que avanza.', { dib: plano, v: { ...D }, alto: 204 }, [
        ['Un tanque empieza con cuatro litros y se va llenando.', {}],
        ['Del minuto 1 al 3 avanza dos minutos.', { e: 1 }, '$3 - 1 = 2$'],
        ['Y sube de 6 a 10: cuatro litros.', {}, '$10 - 6 = 4$'],
        ['Cuatro litros en dos minutos: dos por minuto.', { t: '2 litros por minuto' }, '$4 \\div 2 = 2$'],
        ['En otro tramo, del 2 al 7, también da dos.', { p: 2, q: 7 }, '$10 \\div 5 = 2$'],
      ], 'Pendiente: lo que sube entre lo que avanza, igual en toda la recta.'),
      xpHaz('dibujo', 'De la semana **2** a la **8** una planta pasa de **3** a **21** cm. Arrastra el primer escalón: los demás lo copian. Haz que la escalera llegue al segundo punto.', { dib: escalera, v: { h: 0 }, metas: { h: 3 }, alto: 204,
        manijas: [{ k: 'h', min: 0, max: 3.5, paso: 0.5, cara: 'v', en: v => [X(3), Y(3 + v.h, 24)], de: (x, y) => (176 - y) / 144 * 24 - 3 }],
        lee: v => `$6$ escalones de $${v.h}$ suben $${6 * v.h}$`, dice: () => 'Entre los seis escalones tienen que subir de 3 a 21.' }, '$18 \\div 6 = 3$ cm por semana: eso sube cada escalón.')],
    ['Sube, baja o nada',
      xpMira('dibujo', 'Segunda idea: el **signo** dice si crece o baja.', { dib: plano, v: { ...D, b: 4, m: 2 }, alto: 204 }, [
        ['Si sube hacia la derecha, es positiva.', { t: 'pendiente 2' }],
        ['Más empinada: cambia más rápido.', { b: 0, m: 3, t: 'pendiente 3' }],
        ['Horizontal: no cambia, la pendiente es cero.', { b: 12, m: 0, t: 'pendiente 0' }],
        ['Si baja hacia la derecha, es negativa.', { b: 20, m: -2, t: 'pendiente −2' }],
        ['Una batería que se gasta baja; un ahorro sube.', {}],
      ], 'Positiva sube, negativa baja, cero no cambia.'),
      xpHaz('dibujo', 'La recta empieza en **20** y baja **2 por cada 1**. Arrastra su final hasta donde llega en **8**.', { dib: (v, K) => plano({ ...D, b: 20, m: (v.e - 20) / 8 }, K), v: { e: 20 }, metas: { e: 4 }, alto: 204,
        manijas: [{ k: 'e', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(8), Y(v.e, 24)], de: (x, y) => (176 - y) / 144 * 24 }],
        lee: v => `$(${v.e} - 20) \\div 8 = ${Math.round((v.e - 20) / 8 * 100) / 100}$`, dice: () => 'Son ocho pasos y en cada uno baja 2.' }, 'Baja 16 en 8 pasos: pendiente −2.')],
    ['Con unidades',
      xpMira('dibujo', 'Tercera idea: la pendiente lleva **dos unidades**.', { dib: unidades, v: { a: 0, b: 0, c: 0, n: 0, p: 0 }, alto: 236 }, [
        ['180 kilómetros en 3 horas: se reparten.', { a: 1 }, '$180 \\div 3 = 60$'],
        ['De 2 a 6 kilos el precio sube 12.', { b: 1 }, '$12 \\div 4 = 3$'],
        ['Un hongo crece 20 milímetros en 5 días.', { c: 1 }, '$20 \\div 5 = 4$'],
        ['Primero se nombra lo que cambia.', { n: 1 }],
        ['Después, por cada cuánto: kilómetros por hora.', { p: 1 }],
      ], 'Lo que cambia por cada unidad de lo que avanza.'),
      xpHaz('dibujo', 'Un camión recorre **360 km** con **45 galones**. Arrastra el camión hasta donde llega con **10 galones**.', { dib: ruta, v: { k: 0 }, metas: { k: 80 }, alto: 160,
        manijas: [{ k: 'k', min: 0, max: 120, paso: 10, cara: 'h', en: v => [30 + v.k * 280 / 120, 112], de: x => (x - 30) * 120 / 280 }],
        lee: v => (v.k ? `$${v.k} \\div 10 = ${v.k / 10}$ km por galón` : ''), dice: () => 'Halla primero cuántos kilómetros hace con un solo galón.' }, '$360 \\div 45 = 8$ km por galón: con 10 galones, 80 km.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Una vela mide **20 cm** a la hora 1 y **14 cm** a la hora 4, y baja parejo. Arrastra los puntos de la hora **0** y de la hora **8**.', { dib: faltan, v: { a: 12, e: 12 }, metas: { a: 22, e: 6 }, alto: 204,
        manijas: [{ k: 'a', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(0), Y(v.a, 24)], de: (x, y) => (176 - y) / 144 * 24 }, { k: 'e', min: 0, max: 24, paso: 1, cara: 'v', en: v => [X(8), Y(v.e, 24)], de: (x, y) => (176 - y) / 144 * 24 }],
        dice: () => 'Baja 6 en 3 horas: mira cuánto es en una sola.' }, '$6 \\div 3 = 2$ por hora: empezó en 22 y a la hora 8 le quedan 6.')],
  ], 'Sube entre avanza, con su signo y sus dos unidades.');

  xpLec('icf-ma-lineal-2', [
    ['Fijo más por cada uno',
      xpMira('dibujo', 'Empecemos por la idea: muchos cobros son **un fijo más algo por cada unidad**.', { dib: barra, v: { b: 10, m: 4, n: 0, t: '' }, alto: 148 }, [
        ['Entrar vale diez mil: se paga una sola vez.', { t: '10' }],
        ['Cada juego vale cuatro mil: uno.', { n: 1, t: '10 + 4 = 14' }],
        ['Con tres juegos se suman tres veces cuatro.', { n: 3, t: '10 + 4 · 3 = 22' }, '$10 + 4 \\cdot 3 = 22$'],
        ['Con x juegos: diez más cuatro equis.', { t: '10 + 4x' }, '$y = 10 + 4x$'],
        ['El fijo no se multiplica: se paga una vez.', {}],
      ], 'Total = fijo + cambio · cantidad.'),
      xpHaz('fichas', 'Una pizzería cobra 18 por la base y 3 por ingrediente. Pon lo fijo, el cambio y el precio con 4 ingredientes.', { slots: fila('fijo', 'cambio', 'con 4'), fichas: ['18', '3', '30', '21', '84', '12'], meta: ['18', '3', '30'], alto: 96, pista: 'La base se paga una vez; cada ingrediente suma.' }, '$18 + 3 \\cdot 4 = 30$.')],
    ['En el plano',
      xpMira('dibujo', 'Segunda idea: lo fijo es **donde empieza** la recta; el cambio, **su inclinación**.', { dib: plano, v: { ...D, b: 0, m: 2 }, alto: 204 }, [
        ['Sin fijo, la recta empieza en cero.', { t: 'y = 2x' }],
        ['Con un fijo de seis, empieza más arriba.', { b: 6, t: 'y = 6 + 2x' }],
        ['Si cada unidad vale menos, se inclina menos.', { m: 1, t: 'y = 6 + x' }],
        ['Si se gasta, baja: se resta.', { b: 20, m: -2, t: 'y = 20 − 2x' }],
        ['Leerla al revés: empieza en 20 y pierde 2 cada vez.', {}],
      ], 'Corta el eje en lo fijo y se inclina según el cambio.'),
      xpHaz('dibujo', 'Arma la recta de **8 fijos y 1.5 por cada uno**.', { dib: (v, K) => plano({ ...D, b: v.b, m: v.m }, K), v: { b: 0, m: 0 }, metas: { b: 8, m: 1.5 }, alto: 290, manijas: [{ k: 'b', min: 0, max: 12, paso: 2, et: 'fijo' }, { k: 'm', min: 0, max: 1.5, paso: 0.5, et: 'por cada uno' }], lee: v => `$y = ${v.b} + ${v.m}x$`, dice: () => 'Mira dónde empieza y cuánto sube por paso.' }, 'Empieza en 8 y sube 1.5 por paso.')],
    ['Devolverse',
      xpMira('dibujo', 'Tercera idea: si se conoce el total, **se quita lo fijo y se reparte**.', { dib: quitaFijo, v: { a: 0, q: 0, r: 0, c: 0, e: 0 }, alto: 218 }, [
        ['Pagué 50: quince fijos y siete por hora.', { a: 1 }, '$15 + 7x = 50$'],
        ['Lo fijo se quita de los dos lados.', { q: 1 }, '$50 - 15 = 35$'],
        ['Lo que queda se reparte entre siete.', { r: 1 }, '$35 \\div 7 = 5$'],
        ['Se comprueba: quince más siete por cinco.', { c: 1 }, '$15 + 35 = 50$'],
        ['Dividir antes de quitar el fijo es el error típico.', { e: 1 }],
      ], 'Quita lo fijo, reparte y comprueba.'),
      xpHaz('fichas', 'Un celular tiene 96 fotos y toma 12 por día. Pon cuántas faltan para 180 y en cuántos días se llega.', { slots: fila('faltan', 'días'), fichas: ['84', '7', '15', '276', '8'], meta: ['84', '7'], alto: 96, pista: 'Quita las que ya tiene.' }, '$180 - 96 = 84$ y $84 \\div 12 = 7$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Por 3 clases se pagan 44 y por 8 clases, 84, con matrícula incluida. Pon lo de cada clase, la matrícula y lo de 10 clases.', { slots: fila('por clase', 'matrícula', '10 clases'), fichas: ['8', '20', '100', '10', '24', '80'], meta: ['8', '20', '100'], alto: 96, pista: 'De 3 a 8 clases sube 40 en cinco clases.' }, '$40 \\div 5 = 8$; $44 - 24 = 20$; $20 + 80 = 100$.')],
  ], 'Fijo más cambio por cantidad; y para devolverse, quita y reparte.');

  xpLec('icf-ma-lineal-3', [
    ['El cruce',
      xpMira('dibujo', 'Empecemos por la idea: dos planes empatan **en el cruce**.', { dib: plano, v: { ...D, b: 4, m: 2, s: 0, b2: 12, m2: 1 }, alto: 204 }, [
        ['El plan A empieza en 4 y sube 2 por cada uno.', { t: 'A: 4 + 2x' }],
        ['El plan B empieza en 12 y sube solo 1.', { s: 1, t: 'B: 12 + x' }],
        ['Al comienzo se llevan ocho.', {}, '$12 - 4 = 8$'],
        ['Con cada unidad A se acerca uno.', {}, '$2 - 1 = 1$'],
        ['Se alcanzan en ocho: los dos valen veinte.', { t: 'x = 8, los dos 20' }, '$8 \\div 1 = 8$'],
      ], 'Empate: lo que se llevan entre lo que se acercan.'),
      xpHaz('fichas', 'A: 3 fijos y 5 por día. B: 15 fijos y 2 por día. Pon cuánto se llevan al comienzo, cuánto se acercan por día y el día del empate.', { slots: fila('se llevan', 'se acercan', 'empate'), fichas: ['12', '3', '4', '18', '7', '6'], meta: ['12', '3', '4'], alto: 96, pista: 'Resta los fijos, resta los cambios y reparte.' }, '$12 \\div 3 = 4$ días: los dos valen 23.')],
    ['De cada lado',
      xpMira('dibujo', 'Segunda idea: **antes** del cruce gana el de menor fijo; **después**, el que sube menos.', { dib: plano, v: { ...D, b: 2, m: 2, s: 1, b2: 10, m2: 0 }, alto: 204 }, [
        ['B cobra diez fijos y ya no sube.', { t: 'empatan en 4' }],
        ['A empieza en dos y sube dos por cada uno.', {}],
        ['Con dos unidades A va en seis: gana A.', { t: 'antes: gana A' }, '$2 + 2 \\cdot 2 = 6$'],
        ['Con siete, A va en dieciséis: gana B.', { t: 'después: gana B' }, '$2 + 2 \\cdot 7 = 16$'],
        ['Prueba siempre un número de cada lado.', {}],
      ], 'Antes del cruce, menor fijo; después, menor pendiente.'),
      xpHaz('fichas', 'A: 6 por clase. B: 30 fijos y 1 por clase. Empatan en 6. Pon lo que cuesta cada uno con 10 clases.', { slots: fila('A', 'B'), fichas: ['60', '40', '36', '310', '31'], meta: ['60', '40'], alto: 96, pista: 'Usa diez clases en cada plan.' }, 'A 60 y B 40: después del empate gana B.')],
    ['Decidir',
      xpMira('dibujo', 'Tercera idea: se decide con **lo que vas a usar**.', { dib: planes, v: { f: 0, na: 0, nb: 0, q: '' }, alto: 196 }, [
        ['A: cuatro fijos y tres por viaje. B: dieciséis y uno.', { f: 1 }],
        ['Con tres viajes, A cuesta trece.', { na: 3 }, '$4 + 9 = 13$'],
        ['Y B cuesta diecinueve: conviene A.', { nb: 3, q: '3 viajes: conviene A' }, '$16 + 3 = 19$'],
        ['Con doce viajes, A cuesta cuarenta.', { na: 12, q: '' }, '$4 + 36 = 40$'],
        ['Y B, veintiocho: ahora conviene B.', { nb: 12, q: '12 viajes: conviene B' }, '$16 + 12 = 28$'],
      ], 'No hay plan mejor: hay plan mejor para tu cantidad.'),
      xpHaz('fichas', 'A: 25 fijos y 2 por GB. B: 5 por GB. Usas 10 GB. Pon lo que cuesta cada uno.', { slots: fila('A', 'B'), fichas: ['45', '50', '27', '70', '15'], meta: ['45', '50'], alto: 96, pista: 'Calcula los dos con diez.' }, 'A 45 y B 50: para 10 GB conviene A.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Comprar una impresora cuesta 240 y cada hoja sale a 1. En la tienda cada hoja vale 4 y no hay fijo. Pon cuánto se ahorra por hoja y con cuántas hojas se recupera.', { slots: fila('ahorro', 'hojas'), fichas: ['3', '80', '60', '5', '240'], meta: ['3', '80'], alto: 96, pista: 'Resta lo de cada hoja y reparte lo fijo.' }, '$4 - 1 = 3$ y $240 \\div 3 = 80$.')],
  ], 'Halla el cruce, prueba cada lado y decide con tu cantidad.');
}
;
//#archivo js/explora-icf-ma-5-pasos.js
// Preicfes · Matemáticas, mundo 5 «Funciones Lineales», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde el plano
// cartesiano, la letra que guarda un número y la tabla para comparar, hasta las trampas que más salen (lo empinado que depende de la
// escala, el fijo cambiado por la pendiente, el empate que no es entero, el «siempre» que no se cumple).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Plano de 0 a 8 y de 0 a h. Punto (px, py) con sus guías; recta de (0, b) con pendiente m si `lin`.
  const X = x => 52 + x * 32, Y = (y, h) => 176 - y / h * 144;
  const plano = (v, K) => {
    const h = v.h || 24; let s = '';
    for (let i = 0; i <= 8; i += 2) s += K.l(X(i), 32, X(i), 176, i ? 'ls' : 'lm') + K.t(X(i), 192, i, 's tm');
    for (let k = 0; k <= 4; k++) s += K.l(52, Y(k * h / 4, h), 308, Y(k * h / 4, h), k ? 'ls' : 'lm') + (k ? K.t(46, Y(k * h / 4, h) + 4, Math.round(k * h / 4), 's tm', 'end') : '');
    if (v.ex) s += K.t(308, 170, v.ex, 's tg', 'end');
    if (v.ey) s += K.t(58, 26, v.ey, 's ta', 'start');
    if (v.lin) s += K.pl([[X(0), Y(v.b, h)], [X(8), Y(v.b + v.m * 8, h)]], 'la gr');
    if (v.pt) s += K.l(X(v.px), 176, X(v.px), Y(v.py, h), 'lg d') + K.l(52, Y(v.py, h), X(v.px), Y(v.py, h), 'lg d') + K.c(X(v.px), Y(v.py, h), 6, 'fG');
    return s + K.t(190, 20, v.t || '', 'ta');
  };
  const P0 = { h: 24, b: 0, m: 0, lin: 0, pt: 0, px: 0, py: 0, ex: '', ey: '', t: '' };

  const lim = x => Math.max(0, Math.min(1, x));
  // La letra como caja: arriba la caja x, abajo lo que cada frase le hace; al final todas se llenan con 4.
  const cajaLetra = (v, K) => {
    const llena = v.f > 0.5, caja = (x, y) => K.r(x, y, 32, 32, 'fa', 6) + K.t(x + 16, y + 22, llena ? '4' : 'x', llena ? 'b tg' : 'b');
    const fila2 = (y, on, expr, dice, cuerpo, res) => K.f(on, K.t(16, y + 14, expr, 'b ta', 'start') + K.t(16, y + 31, dice, 's tm', 'start') + cuerpo + K.f(v.f, K.t(304, y + 22, `= ${res}`, 'b tg')));
    let h = K.f(v.s, K.pl([[20, 56], [40, 56], [40, 44], [60, 44], [60, 32], [80, 32], [80, 20]], 'lm gr') + VV.punto(80, 20, 'fG', 4) + K.t(54, 72, 'por unidad', 's tm'));
    h += K.f(v.k, `<g class="xv-flota">${caja(150, 20)}</g>` + K.t(196, 41, llena ? 'x vale 4' : '¿qué número?', llena ? 'tg' : 's tm', 'start'));
    let unos = '';
    for (let i = 0; i < 5; i++) unos += K.r(172 + 17 * i, 143, 14, 14, 'fg', 3);
    h += fila2(84, v.a, '2x', 'el doble', caja(130, 84) + caja(168, 84), 8);
    h += fila2(134, v.b, 'x + 5', 'aumentado en 5', caja(130, 134) + unos, 9);
    return h + fila2(184, v.c, '3x − 1', 'triple menos 1', caja(130, 184) + caja(168, 184) + caja(206, 184) + K.t(248, 206, '−', 'b tf') + K.r(258, 193, 14, 14, 'ff d', 3), 11);
  };
  // C = 50 + 20m en columnas mes a mes; con signo negativo, cada mes resta.
  const mensual = (v, K) => {
    const baja = v.d > 0.5;
    let h = K.f(v.e, K.t(114, 26, 'C =', 'b', 'end') + K.t(140, 26, baja ? '150' : '50', 'b tg') + K.t(172, 26, baja ? '−' : '+', 'b') + K.t(206, 26, '20m', 'b ta') +
      K.l(24, 196, 328, 196, 'lm') + [0, 1, 2, 3, 4, 5].map(i => K.t(55 + 50 * i, 212, i, 's tm')).join('') + K.t(180, 228, 'meses (m)', 's tm'));
    h += K.f(v.f, K.t(138, 46, 'fijo', 's tg')) + K.f(v.g, K.t(216, 46, baja ? 'resta cada mes' : 'por cada mes', 's ta'));
    for (let i = 0; i < 6; i++) {
      const x = 40 + 50 * i, sube = 50 + 20 * i, total = sube + (150 - 20 * i - sube) * v.d, alto = total * 0.85;
      const col = baja ? K.r(x, 68.5, 30, 127.5, 'fn d', 3) + K.r(x, 196 - alto, 30, alto, 'fa', 3)
        : K.r(x, 196 - Math.min(50, total) * 0.85, 30, Math.min(50, total) * 0.85, 'fg', 3) + (total > 50.5 ? K.r(x, 196 - alto, 30, alto - 42.5, 'fa', 3) : '');
      h += K.f(i ? lim(v.n - i + 1) : v.f, col + K.t(x + 15, 190 - alto, Math.round(total), 's'));
    }
    return h + K.f(v.h, K.pl([[284, 48], [326, 48], [326, 199], [284, 199], [284, 48]], 'lf gr'));
  };
  // La tabla de los dos planes, con sus columnas dibujadas debajo.
  const comparaTabla = (v, K) => {
    const X = i => 62 + 45 * i, C = i => X(i) + 20.5;
    let g = K.t(30, 18, 'usos', 's tm') + K.t(30, 43, 'A', 'ta') + K.t(30, 69, 'B', 'tg') + K.l(50, 212, 330, 212, 'lm');
    for (let i = 0; i < 6; i++) g += K.t(C(i), 18, i + 1, 's tm') + K.r(X(i), 27, 41, 22, 'fc', 5) + K.r(X(i), 53, 41, 22, 'fc', 5);
    let ejemplo = K.r(78, 104, 76, 34, 'fg', 6) + K.t(116, 126, 'fijo', 's');
    for (let i = 0; i < 3; i++) ejemplo += K.r(158 + 38 * i, 104, 34, 34, 'fa', 6) + K.t(175 + 38 * i, 126, 'uso', 's');
    let h = K.f(v.e * (1 - lim(v.t * 3)), ejemplo) + K.f(v.t, g) + K.f(lim(v.h), K.r(X(Math.max(1, v.h) - 1) - 2, 25, 45, 52, Math.round(v.h) === 5 ? 'fo' : 'fa', 7));
    for (let i = 0; i < 6; i++) {
      const on = lim(v.n - i), a = 12 + 2 * i, b = 4 * (i + 1);
      h += K.f(on, K.t(C(i), 43, a, 's ta') + K.t(C(i), 69, b, 's tg') + K.r(C(i) - 16, 212 - 4 * a * on, 15, 4 * a * on, 'fa', 2) + K.r(C(i) + 1, 212 - 4 * b * on, 15, 4 * b * on, 'fg', 2));
    }
    h += K.f(lim((v.h - 4.5) * 2), v.h > 5.5 ? VV.chip(284, 101, 'B más caro', 'fg') : VV.chip(C(4), 101, 'empate', 'fo'));
    return h + (v.f > 0.5 ? K.f(lim(2 * v.f - 1), K.t(112, 234, 'A: 10 + 2x', 'ta') + K.t(244, 234, 'B: 4x', 'tg')) : K.f(v.e, K.t(170, 234, 'cobro = fijo + por uso · usos', 's tm')));
  };
  // Las rectas de las copias: la distancia se acorta, el cruce cae en 3.5 y se prueban 3 y 4.
  const copias = (v, K) => {
    const E = VV.ejes(46, 186, 260, 150, { xmax: 5, ymax: 16, xp: 1, yp: 4, xl: 'copias', yl: 'miles' }), P = (x, y) => [E.px(x), E.py(y)];
    let h = E.h + K.f(lim(v.a * 3), K.pl([P(0, 0), P(5 * v.a, 15 * v.a)], 'la gr') + K.pl([P(0, 7), P(5 * v.a, 7 + 5 * v.a)], 'lg gr')) +
      K.f(v.a, K.t(318, E.py(15) + 4, 'A', 'ta') + K.t(318, E.py(12) + 4, 'B', 'tg'));
    h += K.f(v.g, K.l(...P(0, 0), ...P(0, 7), 'lf gr') + K.t(52, E.py(7) - 10, '7 mil', 's tf', 'start'));
    for (let x = 1; x <= 3; x++) h += K.f(lim(v.k * 3 - x + 1), K.l(...P(x, 3 * x), ...P(x, 7 + x), 'lf gr') + K.t(E.px(x), E.py(7 + x) - 10, 7 - 2 * x, 's tf'));
    h += K.f(v.c, K.l(...P(3.5, 0), ...P(3.5, 10.5), 'lf d') + K.c(...P(3.5, 10.5), 5, 'fF') + K.t(E.px(3.5), 204, '3.5', 's tf'));
    h += K.f(v.d, VV.punto(...P(4, 12), 'fA', 5) + VV.punto(...P(4, 11), 'fG', 5) + K.t(E.px(4) - 8, E.py(12) - 7, '12', 's ta', 'end') + K.t(E.px(4) + 10, E.py(11) + 19, '11', 's tg', 'start'));
    h += K.f(v.e, K.l(...P(3, 0), ...P(3, 9), 'lm d') + K.l(...P(4, 0), ...P(4, 11), 'lm d') + K.c(...P(3, 9), 5, 'fA') + K.c(...P(3, 10), 5, 'fG'));
    return h + (v.q ? VV.chip(142, 48, v.q, v.c > 0.5 && v.d < 0.5 ? 'ff' : 'fc') : '');
  };

  xpAmplia('icf-ma-lineal-1', {
    conecta: 'icf-ma-proporcion-4',
    desde: [
      ['Desde cero: el plano cartesiano',
        xpMira('dibujo', 'Una gráfica se dibuja en un **plano**: dos reglas que se cruzan. Cada punto guarda **dos** números a la vez.', { dib: plano, v: { ...P0 }, alto: 200 }, [
          ['En la lección de tasas viste que una tasa dice cuánto cambia algo por cada unidad.', {}],
          ['Un plano tiene dos reglas. La horizontal es para lo que avanza, como el tiempo.', { ex: 'minutos →' }],
          ['La vertical es para lo que se mide, como los litros de un tanque.', { ey: '↑ litros' }],
          ['Un punto junta las dos: (2, 10) es «a los 2 minutos hay 10 litros».', { pt: 1, px: 2, py: 10, t: '(2, 10)' }],
          ['Primero se camina a la derecha y después se sube: el orden importa.', { pt: 1, px: 2, py: 10, t: '(x, y)' }],
          ['Si unes los puntos de una misma situación, sale su gráfica.', { lin: 1, b: 6, m: 2, t: 'la gráfica' }],
        ], 'Un punto (x, y): primero lo que avanza, después lo que se mide.'),
        xpHaz('dibujo', 'Ubica el punto **(5, 16)**: a los 5 minutos hay 16 litros.', { dib: plano, v: { ...P0, ex: 'minutos →', ey: '↑ litros', pt: 1, px: 1, py: 4 }, metas: { px: 5, py: 16 }, alto: 200,
          manijas: [{ k: ['px', 'py'], min: [0, 0], max: [8, 24], paso: [1, 2], r: 10, en: v => [X(v.px), Y(v.py, 24)], de: (x, y) => [(x - 52) / 32, (176 - y) / 144 * 24] }],
          lee: v => `$(${v.px}, ${v.py})$`, dice: () => 'Primero a la derecha, después hacia arriba.' }, 'Cinco a la derecha y dieciséis hacia arriba.')],
    ],
    despues: [
      ['Más difícil: lo empinado engaña',
        xpMira('dibujo', 'Dos gráficas pueden **verse** igual de empinadas y tener pendientes muy distintas. Manda la **escala** del eje.', { dib: plano, v: { ...P0, lin: 1, b: 0, m: 3, h: 24 }, alto: 200 }, [
          ['Dos gráficas pueden verse igual de empinadas y tener pendientes distintas.', {}],
          ['En esta, el eje vertical llega a 24: de 0 a 8 sube 24. La pendiente es 3.', { t: '24 ÷ 8 = 3' }, '$24 \\div 8 = 3$'],
          ['Ahora el eje llega a 240, y la recta se ve idéntica.', { h: 240, m: 30, t: '' }],
          ['Pero sube 240 en 8: la pendiente es 30, diez veces más.', { t: '240 ÷ 8 = 30' }, '$240 \\div 8 = 30$'],
          ['Lo empinado depende de la escala; la pendiente sale de los números.', {}],
        ], 'No compares pendientes a ojo: lee los números de los ejes.'),
        xpHaz('dibujo', 'Una gráfica pasa por **(2, 150)** y sube **50 por cada 1**. Arrastra el punto hasta donde está la gráfica en **x = 6**.', { dib: (v, K) => plano({ ...P0, h: 400, pt: 1, px: 2, py: 150 }, K) + K.pl([[X(2), Y(150, 400)], [X(6), Y(v.e, 400)]], 'la gr'), v: { e: 150 }, metas: { e: 350 }, alto: 200,
          manijas: [{ k: 'e', min: 0, max: 400, paso: 50, cara: 'v', en: v => [X(6), Y(v.e, 400)], de: (x, y) => (176 - y) / 144 * 400 }],
          lee: v => `$(${v.e} - 150) \\div 4 = ${(v.e - 150) / 4}$`, dice: () => 'De 2 a 6 hay cuatro pasos, y cada uno sube 50.' }, 'Cuatro pasos de 50 suben 200: $150 + 200 = 350$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un tanque tiene 50 litros y pierde 5 litros por minuto. ¿Cuál tabla representa la situación en los minutos 0, 1 y 2?', { letras: ['A', 'B', 'C', 'D'], paras: [['50, 45, 40'], ['50, 55, 60'], ['45, 40, 35'], ['50, 45, 35']] }, [
        ['Revisa tres cosas: dónde empieza, si sube o baja y cuánto cambia cada vez.', {}],
        ['B sube 5 cada minuto, pero el tanque pierde agua: signo equivocado.', { luz: [1], nota: { 1: 'signo' } }],
        ['C baja bien, pero empieza en 45: el punto de partida es 50.', { luz: [2], nota: { 2: 'partida' } }],
        ['D empieza bien, pero baja 5 y luego 10: el cambio no es parejo.', { luz: [3], nota: { 3: 'no es parejo' } }],
        ['A empieza en 50 y baja 5 cada minuto. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Revisa punto de partida, signo del cambio y que el cambio sea parejo.'),
      xpHaz('hoja', 'Un celular tiene 90 % de batería y pierde 4 % por hora. Subraya la tabla que lo representa en las horas 0, 1 y 2.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['90, 94, 98'], ['86, 82, 78'], ['90, 86, 82'], ['90, 86, 78']], pista: 'Mira el primer número, si sube o baja y si cambia siempre lo mismo.' }, 'Empieza en 90 y baja 4 cada hora.')],
    cierre: 'Lee los ejes, calcula sube entre avanza con números y revisa partida, signo y cambio parejo.',
  });

  xpAmplia('icf-ma-lineal-2', {
    conecta: 'icf-ma-lineal-1',
    desde: [
      ['Desde cero: la letra que guarda un número',
        xpMira('dibujo', 'En álgebra, una **letra** es una caja donde va un número que todavía no sabemos. Las palabras dicen qué se le hace.', { dib: cajaLetra, v: { s: 0, k: 0, a: 0, b: 0, c: 0, f: 0 }, alto: 226 }, [
          ['En la lección de pendiente viste lo que cambia por cada unidad.', { s: 1 }],
          ['Una letra, como x, es una caja con un número que todavía no conocemos.', { k: 1 }],
          ['«El doble de un número» se escribe 2x: dos veces lo que haya en la caja.', { a: 1 }],
          ['«Un número aumentado en 5» es x + 5.', { b: 1 }],
          ['«El triple de un número, menos 1» es 3x − 1: primero el triple, luego se resta.', { c: 1 }],
          ['Si x vale 4, la caja se llena: 2x es 8, x + 5 es 9 y 3x − 1 es 11.', { f: 1 }],
        ], 'Una letra guarda un número; las palabras dicen qué operaciones se le hacen.'),
        xpHaz('fichas', 'Traduce: «la **mitad** de un número» y «un número **disminuido en 7**».', { slots: fila('la mitad', 'disminuido en 7'), fichas: ['x/2', 'x − 7', '2x', '7 − x', 'x + 7'], meta: ['x/2', 'x − 7'], alto: 96, pista: 'Disminuir es quitarle al número, así que él va primero.' }, 'La mitad es $\\tfrac{x}{2}$ y disminuido en 7 es $x - 7$.')],
    ],
    despues: [
      ['Más difícil: leer la expresión',
        xpMira('dibujo', 'El examen también va al revés: te da la expresión y pregunta qué **significa** cada número.', { dib: mensual, v: { e: 0, f: 0, g: 0, n: 0, h: 0, d: 0 }, alto: 232 }, [
          ['Un gimnasio cobra C = 50 + 20m, en miles, donde m son los meses.', { e: 1 }, '$C = 50 + 20m$'],
          ['El número solo, 50, no depende de m: se paga una vez. Es el fijo.', { f: 1 }],
          ['El 20 va pegado a m: se paga 20 por cada mes. Es la pendiente.', { g: 1, n: 5 }],
          ['Con 5 meses: 50 más 20 por 5, son 150 mil.', { h: 1 }, '$50 + 20 \\cdot 5 = 150$'],
          ['Si el número pegado a la letra es negativo, cada unidad resta en vez de sumar.', { h: 0, d: 1 }],
        ], 'Número solo: fijo. Número pegado a la letra: lo que cambia por cada unidad.'),
        xpHaz('hoja', 'Una tarjeta de bus tiene un saldo S = 40 000 − 2 500v, con v los viajes. Subraya qué significa el **2 500**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Lo que había en la tarjeta al comienzo.'], ['Lo que se descuenta en cada viaje.'], ['Los viajes que se pueden hacer.']], pista: 'Mira a qué está pegado ese número y si suma o resta.' }, 'Va pegado a v con signo menos: se resta en cada viaje.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una lavandería cobra 6 000 por el servicio y 2 500 por cada kilo de ropa. ¿Cuál expresión da el cobro C por k kilos?', { letras: ['A', 'B', 'C', 'D'], paras: [['C = 6 000k + 2 500'], ['C = 6 000 + 2 500k'], ['C = 8 500k'], ['C = 6 000 + 2 500']] }, [
        ['Separa lo que se paga una vez de lo que se paga por cada kilo.', {}],
        ['El 6 000 se paga una vez: va solo. El 2 500 va pegado a k.', {}],
        ['A los cambia: cobraría 6 000 por cada kilo.', { luz: [0], nota: { 0: 'cambiados' } }],
        ['C multiplica todo por k: el fijo terminaría cobrándose por kilo.', { luz: [2], nota: { 2: 'fijo por kilo' } }],
        ['D no tiene letra: daría lo mismo con 1 kilo que con 10.', { luz: [3], nota: { 3: 'sin letra' } }],
        ['B es fijo más 2 500 por kilo. Con 2 kilos da 11 000.', { luz: [1], nota: { 1: 'correcta' } }, '$6\\,000 + 2\\,500 \\cdot 2 = 11\\,000$'],
      ], 'Lo fijo va solo y lo que se cobra por cada uno va pegado a la letra.'),
      xpHaz('hoja', 'Un tanque tiene 800 litros y se le sacan 25 por día. Subraya la expresión de los litros L que quedan después de d días.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['L = 800d − 25'], ['L = 25d − 800'], ['L = 800 − 25d'], ['L = 800 + 25d']], pista: 'Pruébala con d = 0 y con d = 1: ¿cuánta agua debería haber?' }, 'Empieza en 800 y cada día resta 25.')],
    cierre: 'Lo fijo va solo, lo que cambia va pegado a la letra, y la expresión se prueba con un número.',
  });

  const TA = i => String(i < 5 ? 10 + 2 * (i + 1) : 4 * (i - 4));
  const TB = i => String(i < 5 ? 6 + 3 * (i + 1) : 5 * (i - 4));
  xpAmplia('icf-ma-lineal-3', {
    conecta: 'icf-ma-lineal-2',
    desde: [
      ['Desde cero: comparar con una tabla',
        xpMira('dibujo', 'Para comparar dos planes no hace falta nada raro: una **tabla** con los dos, lado a lado, uso por uso.', { dib: comparaTabla, v: { e: 0, t: 0, n: 0, h: 0, f: 0 }, alto: 242 }, [
          ['En la lección anterior escribiste cobros como fijo más algo por cada unidad.', { e: 1 }],
          ['Para comparar dos planes, lo más sencillo es hacer una tabla.', { t: 1 }],
          ['A cobra 10 fijos y 2 por cada uso. B no tiene fijo y cobra 4 por uso.', { n: 1, f: 1 }],
          ['Con pocos usos, B es más barato: con 2 usos, 8 contra 14.', { n: 2, h: 2 }],
          ['Con 5 usos cuestan lo mismo: 20 cada uno. Ahí empatan.', { n: 5, h: 5 }],
          ['Después del empate, el que sube más rápido, B, se vuelve el más caro.', { n: 6, h: 6 }],
        ], 'Con los dos planes lado a lado se ve cuál conviene y dónde empatan.'),
        xpHaz('rejilla', 'Plan A: 6 fijos y 3 por uso. Plan B: 5 por uso. Toca las **dos** casillas donde cuestan **lo mismo**.', { f: 2, c: 5, filas: ['plan A', 'plan B'], cols: ['1', '2', '3', '4', '5'], izq: 64, celda: TB, unoAUno: true, meta: [2, 7] }, 'Con 3 usos los dos cobran 15.')],
    ],
    despues: [
      ['Más difícil: el empate que no es entero',
        xpMira('dibujo', 'A veces el empate cae en un número que **no existe** en la vida real, como 3.5 copias. Entonces se prueban los enteros.', { dib: copias, v: { a: 0, g: 0, k: 0, c: 0, d: 0, e: 0, q: '' }, alto: 226 }, [
          ['A cobra 3 000 por copia. B cobra 7 000 fijos y 1 000 por copia.', { a: 1 }],
          ['Al comienzo, B va 7 000 más caro.', { g: 1 }],
          ['Pero en cada copia B se acerca 2 000.', { k: 1 }, '$3\\,000 - 1\\,000 = 2\\,000$'],
          ['Empatarían en 3.5 copias, que no existen.', { c: 1, q: '3.5 copias no existen' }, '$7\\,000 \\div 2\\,000 = 3.5$'],
          ['Con 4 copias, A cobra 12 000 y B, 11 000: conviene B desde 4.', { d: 1, q: 'desde 4: conviene B' }, '$4 \\cdot 3\\,000 = 12\\,000 \\quad 7\\,000 + 4\\,000 = 11\\,000$'],
          ['Si el empate no es entero, prueba los enteros de cada lado.', { e: 1, q: 'prueba 3 y 4 copias' }],
        ], 'Si el empate no es entero, prueba el entero de antes y el de después.'),
        xpHaz('fichas', 'Un plan cobra 2 500 por hora. Otro cobra 7 000 fijos más 1 000 por hora. Pon el empate, redondeado, y desde qué hora entera conviene el de fijo.', { slots: fila('empate (≈ h)', 'conviene desde'), fichas: ['4.7', '5', '4', '2.8', '7'], meta: ['4.7', '5'], alto: 96, pista: 'Divide la diferencia de fijos entre lo que se acerca por hora, y prueba los enteros vecinos.' }, '$7\\,000 \\div 1\\,500 \\approx 4.7$: desde la hora 5.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Plan A: 20 000 fijos y 500 por minuto. Plan B: 1 000 por minuto, sin fijo. Ana habla 30 minutos y dice que le conviene B. ¿Tiene razón?', { letras: ['A', 'B', 'C', 'D'], paras: [['No, porque A cobra menos por minuto.'], ['Sí, porque con 30 minutos B cuesta 30 000 y A, 35 000.'], ['Sí, porque B no tiene fijo y siempre es más barato.'], ['No, porque los planes empatan en 40 minutos.']] }, [
        ['Haz tu cuenta con los 30 minutos de Ana antes de leer los porqués.', {}],
        ['A cuesta 20 000 más 500 por 30: 35 000. B cuesta 30 000.', {}, '$20\\,000 + 15\\,000 = 35\\,000$'],
        ['B sale más barato: la respuesta es Sí, y las del No caen.', { luz: [0, 3], nota: { 0: 'es Sí', 3: 'es Sí' } }],
        ['A y D dicen datos ciertos, pero no deciden para 30 minutos.', { luz: [0, 3] }],
        ['C dice «siempre», y después de 40 minutos B sale más caro.', { luz: [2], nota: { 2: 'siempre' } }],
        ['B da la cuenta para la cantidad de Ana. Es la correcta.', { luz: [1], nota: { 1: 'correcta' } }],
      ], 'Calcula con la cantidad que se usa y desconfía del «siempre».'),
      xpHaz('hoja', 'Taller X: 30 000 fijos y 10 000 por hora. Taller Y: 18 000 por hora. Luis necesita 5 horas y dice que le conviene Y. ¿Tiene razón? Subraya.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque Y no cobra fijo.'], ['No: con 5 horas X cobra 80 000 y Y, 90 000.'], ['Sí, porque Y siempre es más barato.'], ['No, porque X cobra más por hora.']], pista: 'Calcula lo que cobra cada taller por 5 horas antes de leer los porqués.' }, 'X: $30\\,000 + 50\\,000 = 80\\,000$; Y: $90\\,000$.')],
    cierre: 'Tabla o cruce para ver el empate; a cada lado gana uno distinto; decide con tu cantidad.',
  });
}
;
//#archivo js/explora-icf-ma-6.js
// Preicfes · Matemáticas, mundo 6 «Triángulos y Semejanza» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Recta con un rayo a g grados.
  const rayo = (v, K) => { const [x, y] = K.at(170, 150, 120, v.g); return K.l(30, 150, 310, 150, 'lm gr') + K.sec(170, 150, 50, 0, v.g, 'fa') + K.f(v.f, K.sec(170, 150, 40, v.g, 180, 'fg')) + K.l(170, 150, x, y, 'la gr') + K.t(170, 182, v.t || '', 'ta'); };
  // Triángulo con ángulos a y b en la base.
  const tri = (v, K) => { const L = 220, ta = Math.tan(v.a * Math.PI / 180), tb = Math.tan(v.b * Math.PI / 180), h = L / (1 / ta + 1 / tb), x = h / ta, A = [60, 160], B = [280, 160], C = [60 + x, 160 - h]; return K.p([A, B, C], 'fn') + K.ang(A, B, C, 26, `${Math.round(v.a)}°`, 'fa') + K.ang(B, A, C, 26, `${Math.round(v.b)}°`, 'fg') + K.f(v.f, K.ang(C, A, B, 22, `${Math.round(180 - v.a - v.b)}°`, 'ff')) + K.t(170, 192, v.t || '', 'ta'); };
  // Tres varillas.
  const vara = (v, K) => [[v.a, 'fa'], [v.b, 'fg'], [v.c, 'ff']].map(([n, c], i) => K.r(50, 30 + i * 40, n * 18, 24, c, 2) + K.t(42, 47 + i * 40, Math.round(n), 's tm', 'end')).join('') + K.t(170, 170, v.t || '', 'ta');
  // Cuadrados sobre los lados: 3, 4 y 5.
  const pit = (v, K) => { const u = v.u, x = 130, y = 130; return K.p([[x, y], [x + 4 * u, y], [x, y - 3 * u]], 'fn') + K.f(v.p, K.r(x - 3 * u, y - 3 * u, 3 * u, 3 * u, 'fa', 0) + K.t(x - 1.5 * u, y - 1.5 * u + 5, '9')) + K.f(v.q, K.r(x, y, 4 * u, 4 * u, 'fg', 0) + K.t(x + 2 * u, y + 2 * u + 5, '16')) + K.f(v.r, K.p([[x, y - 3 * u], [x + 4 * u, y], [x + 7 * u, y - 4 * u], [x + 3 * u, y - 7 * u]], 'ff') + K.t(x + 3.5 * u, y - 3.5 * u + 5, '25')) + K.t(170, 216, v.t || '', 'ta'); };
  // Dos triángulos semejantes: palo y árbol.
  const som = (v, K) => K.l(20, 160, 320, 160, 'lm') + K.p([[50, 160], [50 + 2 * 9, 160], [50, 160 - 9 * 5]], 'fa') + K.t(40, 144, '5', 's tm', 'end') + K.t(60, 178, '2', 's tm') + K.p([[150, 160], [150 + 2 * 9 * v.k, 160], [150, 160 - 9 * 5 * v.k]], 'fg') + K.t(150 + 9 * v.k, 178, Math.round(2 * v.k), 's tm') + K.f(v.f, K.t(144, 160 - 22 * v.k, Math.round(5 * v.k), 's tg', 'end')) + K.t(250, 24, v.t || '', 'ta');
  // Cuadrado k × k.
  const cuad = (v, K) => { const n = Math.round(v.k), u = 24; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += K.r(170 + (i - n / 2) * u, 24 + j * u, u - 1, u - 1, 'fa', 1); return s + K.t(170, 186, v.t || '', 'ta'); };
  // Triángulo rectángulo con θ a la izquierda.
  const rec = (v, K) => { const x = 70, y = 150, b = 40 * v.e, h = 30 * v.e; return K.p([[x, y], [x + b, y], [x + b, y - h]], 'fn') + K.l(x, y, x + b, y, 'lg gr') + K.l(x + b, y, x + b, y - h, 'lf gr') + K.l(x, y, x + b, y - h, 'la gr') + K.t(x + 24, y - 6, 'θ', 's') + K.f(v.f, K.t(x + b / 2, y + 18, `ady ${4 * Math.round(v.e)}`, 's tg') + K.t(x + b + 8, y - h / 2, `op ${3 * Math.round(v.e)}`, 's tf', 'start') + K.t(x + b / 2 - 14, y - h / 2 - 8, `hip ${5 * Math.round(v.e)}`, 's ta', 'end')) + K.t(170, 190, v.t || '', 'ta'); };

  const lim = x => Math.max(0, Math.min(1, x));
  // El cuadrado de 20 menos el de 12: lo que queda se acomoda en un cuadrado de 16 por 16.
  const restaCuadrados = (v, K) => {
    let h = K.p([[30, 150], [78, 150], [30, 86]], 'fn') + K.r(30, 141, 9, 9, 'fn', 0) +
      K.f(v.e, K.l(30, 86, 78, 150, 'la gr') + K.l(30, 150, 78, 150, 'lg gr') + K.t(54, 169, '12', 's tg') + K.t(60, 112, '20', 's ta', 'start')) +
      K.f(v.d, K.l(30, 86, 30, 150, 'lf gr')) + K.t(22, 123, v.d > 0.5 ? '16' : '?', v.d > 0.5 ? 'b tf' : 'b', 'end');
    h += K.f(v.a * (1 - lim(v.d * 2)), K.r(170, 30, 140, 140, 'fa', 3));
    const L = [[170, 30], [310, 30], [310, 86], [226, 86], [226, 170], [170, 170]], S = [[184, 44], [296, 44], [296, 156], [240, 156], [240, 156], [184, 156]];
    h += K.f(v.c, K.p(L.map((q, i) => [K.lerp(q[0], S[i][0], v.d), K.lerp(q[1], S[i][1], v.d)]), 'ff'));
    h += K.f(v.b * (1 - lim(v.d * 2)), K.r(226, 86, 84, 84, 'fg', 0) + K.t(268, 134, '144', 'b'));
    let rejilla = '';
    for (let k = 1; k < 16; k++) rejilla += K.l(184 + 7 * k, 44, 184 + 7 * k, 156, 'lr') + K.l(184, 44 + 7 * k, 296, 44 + 7 * k, 'lr');
    h += K.f(lim(v.d * 5 - 4), rejilla) + (v.d > 0.8 ? K.r(216, K.lerp(64, 106, v.d) - 18, 48, 25, 'fc', 6) : '') + K.f(v.c, K.t(240, K.lerp(64, 106, v.d), '256', 'b'));
    return h + K.t(240, 20, v.t, 'ta') + K.f(lim(v.d * 2 - 1), K.t(240, 188, 'lado 16', 'tf'));
  };
  // El triángulo 3, 4, 5 que crece diez veces: primero un lado (se deforma) y luego los otros.
  const familia = (v, K) => {
    const u = 3.4, x = 40, y = 160, alto = 3 * v.a * u, ancho = 4 * v.b * u, igual = Math.abs(v.a - v.b) < 0.01;
    let h = K.p([[x, y], [x + ancho, y], [x, y - alto]], igual ? 'fa' : 'fn d') + K.l(x, y, x, y - alto, 'la gr') + K.l(x, y, x + ancho, y, 'lg gr');
    h += K.f(v.e, K.t(x - 8, y - alto / 2 + 3, Math.round(3 * v.a), 'ta', 'end') + K.t(x + ancho / 2, y + 19, Math.round(4 * v.b), 'tg') +
      (igual ? K.t(x + ancho / 2 + 10, y - alto / 2 - 5, Math.round(5 * v.a), '', 'start') : ''));
    h += K.f(v.q, K.r(x, y - 9, 9, 9, 'fn', 0) + K.t(262, 34, '900 + 1 600', 'ta') + K.t(262, 56, '= 2 500 ✓', 'to'));
    return h + K.f(v.f, VV.chip(262, 104, '5, 12, 13', 'fg') + K.p([[244, 142], [280, 142], [280, 127]], 'fg') + VV.chip(262, 164, '8, 15, 17', 'ff') + K.p([[240, 204], [285, 204], [285, 180]], 'ff'));
  };
  // Tales: tres paralelas parten dos rectas; los trozos están a escala (4 y 6, 10 y 15).
  const tales = (v, K) => {
    let h = '';
    for (const y of [44, 76, 124]) h += K.l(16, y, 322, y, v.f > 0.5 ? 'la gr' : 'lm') + K.f(v.f, K.pl([[300, y - 5], [308, y], [300, y + 5]], 'la gr'));
    h += K.l(48.3, 34.4, 65.7, 133.6, 'lm') + K.l(87, 38.4, 300, 129.6, 'lm');
    h += K.f(v.a, K.l(50, 44, 55.6, 76, 'la gr') + K.l(55.6, 76, 64, 124, 'lg gr') + K.t(42, 65, '4', 'ta', 'end') + K.t(48, 105, '6', 'tg', 'end'));
    h += K.f(v.b, VV.chip(70, 162, '6 = 4 × 1.5', 'fc'));
    h += K.f(v.c, K.l(100, 44, 174.8, 76, 'la gr') + K.t(147, 57, '10', 'ta', 'start') + K.t(242, 96, v.d > 0.5 ? '15' : '?', 'tg', 'start'));
    h += K.f(v.d, K.l(174.8, 76, 287, 124, 'lg gr') + VV.chip(250, 162, '15 = 10 × 1.5', 'fc'));
    return h + K.f(v.f, VV.chip(220, 20, 'teorema de Tales', 'fa'));
  };
  // Mirar la punta de un cerro desde 60 m: con la tangente sale la altura, sin subir.
  const cerro = (v, K) => {
    let h = VV.suelo(170, 14, 328) + K.p([[150, 170], [256, 19], [322, 170]], 'fc') + K.c(32, 150, 6, 'fa') + K.l(32, 156, 32, 164, 'la') + K.l(32, 164, 27, 170, 'la') + K.l(32, 164, 37, 170, 'la');
    h += K.f(v.a, K.l(40, 170, 40 + 216 * v.a, 170 - 151 * v.a, v.e > 0.5 ? 'lf gr' : 'la gr') + K.cota(40, 186, 256, 186, '60 m', 'tg'));
    h += K.f(v.b, K.sec(40, 170, 34, 0, 35, 'fa') + K.t(86, 160, 'θ', 's') + VV.chip(88, 50, 'tan θ = 0.7', 'fa'));
    h += K.f(v.c, K.l(256, 170, 256, 19, 'lm d') + K.r(246, 160, 10, 10, 'fn', 0) + K.f(v.d, K.l(256, 170, 256, 170 - 151 * v.d, 'lg gr')) +
      K.t(248, 138, v.d > 0.02 ? `h = ${Math.round(42 * v.d)} m` : 'h = ?', 'tg', 'end'));
    return h + (v.q ? VV.chip(88, 84, v.q, 'fg') : '') + K.f(v.e, K.t(124, 22, 'con la hipotenusa: seno', 'tf'));
  };

  xpLec('icf-ma-forma-1', [
    ['Media vuelta',
      xpMira('dibujo', 'Empecemos por la idea: dos ángulos vecinos sobre una recta completan **180°**.', { dib: rayo, v: { g: 60, f: 0, t: '' }, alto: 194 }, [
        ['Un rayo sobre la recta abre sesenta grados.', { t: '60°' }],
        ['El que falta completa la media vuelta.', { f: 1, t: '60° + 120°' }, '$180 - 60 = 120$'],
        ['Si el rayo se abre, el vecino se cierra.', { g: 110, t: '110° + 70°' }, '$180 - 110 = 70$'],
        ['En la mitad, los dos miden noventa.', { g: 90, t: '90° + 90°' }],
        ['Al cruzarse dos rectas, los de enfrente son iguales.', {}],
      ], 'Vecinos: suman 180°. Opuestos: iguales.'),
      xpHaz('dibujo', 'Gira el rayo hasta que el vecino mida **45°**.', { dib: (v, K) => rayo({ g: v.g, f: 1 }, K), v: { g: 60 }, metas: { g: 135 }, alto: 250, manijas: [{ k: 'g', min: 15, max: 165, paso: 15, et: 'ángulo' }], lee: v => `$180 - ${v.g} = ${180 - v.g}$`, dice: () => 'Los dos llenan media vuelta.' }, '$180 - 45 = 135$.')],
    ['Tres ángulos',
      xpMira('dibujo', 'Segunda idea: los tres ángulos de un triángulo suman **180°**.', { dib: tri, v: { a: 60, b: 50, f: 0, t: '' }, alto: 200 }, [
        ['Uno mide sesenta y otro, cincuenta.', {}],
        ['El tercero completa media vuelta.', { f: 1, t: '60 + 50 + 70' }, '$180 - 110 = 70$'],
        ['Si cambia uno, los otros se acomodan.', { a: 40, t: '40 + 50 + 90' }, '$180 - 90 = 90$'],
        ['Nunca se pasa ni falta.', { a: 50, b: 50, t: '50 + 50 + 80' }],
        ['El exterior de una punta suma los otros dos.', {}],
      ], 'Interiores: 180°. Exterior: la suma de los dos lejanos.'),
      xpHaz('fichas', 'En un triángulo, dos ángulos miden 35° y 85°. Pon el tercero y el exterior que está junto a él.', { slots: fila('tercero', 'su exterior'), fichas: ['60', '120', '50', '95', '145'], meta: ['60', '120'], alto: 96, pista: 'El exterior es vecino del tercero, o la suma de los otros dos.' }, '$180 - 120 = 60$ y $35 + 85 = 120$.')],
    ['¿Cierra?',
      xpMira('dibujo', 'Tercera idea: un lado no puede ser tan largo como **los otros dos juntos**.', { dib: vara, v: { a: 5, b: 4, c: 6, t: '' }, alto: 182 }, [
        ['Cinco y cuatro juntas hacen nueve.', { t: '5 + 4 = 9' }],
        ['La de seis es menor que nueve: cierra.', { t: '6 < 9: cierra' }],
        ['Con diez, las otras no la alcanzan.', { c: 10, t: '10 > 9: no cierra' }],
        ['Con nueve queda una línea, sin triángulo.', { c: 9, t: '9 = 9: no cierra' }],
        ['Y con una muy corta la de cinco y la de cuatro no se juntan.', { c: 1, t: '4 + 1 = 5: no cierra' }],
      ], 'El tercer lado va entre la resta y la suma de los otros.'),
      xpHaz('fichas', 'Dos lados miden 8 y 3. Pon el entero más corto y el más largo que sirven.', { slots: fila('más corto', 'más largo'), fichas: ['6', '10', '5', '11', '3'], meta: ['6', '10'], alto: 96, pista: 'Más que la resta y menos que la suma.' }, 'Entre 5 y 11, sin tocarlos: de 6 a 10.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un triángulo isósceles tiene dos lados de 4 y 9. Pon el lado que se repite y el perímetro.', { slots: fila('se repite', 'perímetro'), fichas: ['9', '22', '4', '17', '13'], meta: ['9', '22'], alto: 96, pista: 'Prueba si 4, 4 y 9 cierra.' }, '4, 4 y 9 no cierra: es 9, 9 y 4, que suma 22.')],
  ], 'Media vuelta, tres ángulos y el largo que cierra.');

  // Pitágoras sobre la figura (spec 2026-12-03-ma-interactiva): el plano de un constructor. Se estira un cuadrado, se sube un
  // poste, se tiende una cinta y se busca dónde cae la punta de un árbol.
  const cuadr = (K, x, y, n, u, cls) => { let s = K.r(x, y - n * u, n * u, n * u, cls, 0); for (let i = 1; i < n; i++) s += K.l(x + i * u, y - n * u, x + i * u, y, 'lr') + K.l(x, y - i * u, x + n * u, y - i * u, 'lr'); return s; };
  const esc = (K, x, y, sx = 1) => K.pl([[x + sx * 9, y], [x + sx * 9, y - 9], [x, y - 9]], 'lm');
  const junta = (v, K) => cuadr(K, 14, 176, 6, 10, 'fg') + K.t(44, 150, '36', 'b') + cuadr(K, 84, 176, 8, 10, 'fg') + K.t(124, 142, '64', 'b') + K.t(79, 192, '+', 'b tm')
    + cuadr(K, 186, 176, v.x, 10, v.x === 10 ? 'fo' : 'fa') + K.t(186 + v.x * 5, 192, `${v.x} × ${v.x} = ${v.x * v.x}`, 's ta') + K.t(175, 192, '=', 'b tm');
  const poste = (v, K) => {
    const x = 70, y = 178, u = 13, T = [x, y - v.h * u], E = [x + 9 * u, y], c = Math.hypot(9, v.h), da = v.h === 12;
    return K.l(20, y, 320, y, 'gr') + `<line class="xl la" x1="${x}" y1="${y}" x2="${x}" y2="${K.n(T[1])}" style="stroke-width:6"/>` + K.l(T[0], T[1], E[0], E[1], da ? 'lo gr' : 'lg d') + esc(K, x, y)
      + K.p([[E[0] - 5, y], [E[0] + 5, y], [E[0], y - 10]], 'fz') + K.cota(x, y + 9, E[0], y + 9, '9 m') + K.t((T[0] + E[0]) / 2 + 12, (T[1] + E[1]) / 2 - 6, `${c.toFixed(1)} m`, da ? 'to' : 'tg', 'start') + K.t(300, 26, 'cable: 15 m', 's tm', 'end');
  };
  const parque = (v, K) => {
    const x = 44, y = 178, u = 17, d = [12 / 15, 9 / 15], P = [x + v.l * u * d[0], y - v.l * u * d[1]];
    let s = K.r(x, y - 9 * u, 12 * u, 9 * u, 'fo', 4);
    for (let i = 1; i < 12; i++) s += K.l(x + i * u, y - 9 * u, x + i * u, y, 'lr');
    for (let j = 1; j < 9; j++) s += K.l(x, y - j * u, x + 12 * u, y - j * u, 'lr');
    return s + K.t(x + 6 * u, y + 17, '12 m', 's tm') + K.t(x - 8, y - 4.5 * u, '9 m', 's tm', 'end') + K.l(x, y, P[0], P[1], 'la gr') + K.c(x, y, 5, 'fG') + K.c(x + 12 * u, y - 9 * u, 5, 'fG');
  };
  const arbol = (v, K) => {
    const x = 60, y = 150, u = 14, Q = [x, y - 5 * u], h = Math.hypot(5, v.x), T = [x + v.x * 13 / h * u, y - 5 * u + 5 * 13 / h * u], da = v.x === 12;
    return K.l(20, y, 320, y, 'gr') + `<line class="xl lg" x1="${x}" y1="${y}" x2="${x}" y2="${Q[1]}" style="stroke-width:7"/>` + `<line class="xl ${da ? 'lo' : 'lg'}" x1="${x}" y1="${Q[1]}" x2="${K.n(T[0])}" y2="${K.n(T[1])}" style="stroke-width:5"/>`
      + K.c(T[0], T[1], 9, 'fo') + esc(K, x, y) + K.t(x - 10, y - 2.5 * u + 4, '5 m', 's tm', 'end') + K.t((x + T[0]) / 2 + 10, (Q[1] + T[1]) / 2 - 8, '13 m', 's tg', 'start') + K.l(x, y + 12, x + v.x * u, y + 12, 'la') + K.t(x + v.x * u / 2, y + 28, `${v.x} m`, 's ta');
  };

  xpLec('icf-ma-forma-2', [
    ['Cuadrados sobre los lados',
      xpMira('dibujo', 'Empecemos por la idea: en un triángulo **rectángulo**, dos cuadrados llenan el tercero.', { dib: pit, v: { u: 15, p: 0, q: 0, r: 0, t: '' }, alto: 224 }, [
        ['Los catetos miden tres y cuatro.', {}],
        ['El cuadrado sobre el de tres tiene nueve.', { p: 1 }, '$3^2 = 9$'],
        ['El cuadrado sobre el de cuatro, dieciséis.', { q: 1 }, '$4^2 = 16$'],
        ['Juntos llenan el de la hipotenusa: veinticinco.', { r: 1 }, '$9 + 16 = 25$'],
        ['Entonces la hipotenusa mide cinco.', { t: '3, 4 y 5' }, '$5^2 = 25$'],
      ], 'Hipotenusa al cuadrado = suma de los catetos al cuadrado.'),
      xpHaz('dibujo', 'Los catetos miden **6** y **8**: sus cuadrados tienen 36 y 64 casillas. Estira el cuadrado de la **hipotenusa** hasta que tenga tantas como los dos juntos.', { dib: junta, v: { x: 3 }, metas: { x: 10 }, alto: 200,
        manijas: [{ k: 'x', min: 2, max: 14, paso: 1, cara: 'xy', en: v => [186 + v.x * 10, 176 - v.x * 10], de: (x, y) => ((x - 186) + (176 - y)) / 20 }],
        lee: v => `$36 + 64 = 100$ y tu cuadrado tiene $${v.x * v.x}$`, dice: () => 'Busca el número que multiplicado por sí mismo da 100.' }, '$36 + 64 = 100 = 10^2$: la hipotenusa mide 10.')],
    ['Falta un cateto',
      xpMira('dibujo', 'Segunda idea: para un **cateto** se resta.', { dib: restaCuadrados, v: { e: 0, a: 0, b: 0, c: 0, d: 0, t: '' }, alto: 196 }, [
        ['La hipotenusa mide veinte y un cateto, doce.', { e: 1 }],
        ['El cuadrado grande tiene cuatrocientos.', { a: 1, t: '400' }, '$20^2 = 400$'],
        ['El del cateto, ciento cuarenta y cuatro.', { b: 1, t: '400 y 144' }, '$12^2 = 144$'],
        ['Lo que falta para llenar el grande.', { c: 1, t: '400 − 144 = 256' }, '$400 - 144 = 256$'],
        ['Y el cateto mide dieciséis.', { d: 1, t: '256 = 16 · 16' }, '$16^2 = 256$'],
      ], 'Hipotenusa: suma. Cateto: resta.'),
      xpHaz('dibujo', 'Un cable de **15 m** baja de la punta de un poste hasta una estaca que está a **9 m** del pie. Sube la punta del poste hasta que el cable quede justo.', { dib: poste, v: { h: 4 }, metas: { h: 12 }, alto: 204,
        manijas: [{ k: 'h', min: 2, max: 12.5, paso: 0.5, cara: 'v', en: v => [70, 178 - v.h * 13], de: (x, y) => (178 - y) / 13 }],
        lee: v => `$9^2 + ${v.h}^2 = ${Math.round((81 + v.h * v.h) * 100) / 100}$ y $15^2 = 225$`, dice: () => 'Al cuadrado del cable quítale el del cateto que conoces.' }, '$225 - 81 = 144 = 12^2$: el poste mide 12 m.')],
    ['Familias y atajos',
      xpMira('dibujo', 'Tercera idea: los múltiplos de una **familia** también sirven.', { dib: familia, v: { a: 1, b: 1, e: 0, q: 0, f: 0 }, alto: 210 }, [
        ['Toma tres, cuatro y cinco.', { e: 1 }],
        ['Multiplica por diez el primero.', { a: 10 }],
        ['Y los otros dos también.', { b: 10 }],
        ['Sigue siendo rectángulo: se agrandó parejo.', { q: 1 }, '$900 + 1\\,600 = 2\\,500$'],
        ['Otras familias: 5, 12, 13 y 8, 15, 17.', { f: 1 }],
      ], 'Reconoce 3-4-5, 5-12-13, 8-15-17 y sus múltiplos.'),
      xpHaz('dibujo', 'Un parque mide **12 m** por **9 m**. Tiende la cinta desde una esquina hasta la opuesta y mira cuánto mide.', { dib: parque, v: { l: 2 }, metas: { l: 15 }, alto: 204,
        manijas: [{ k: 'l', min: 1, max: 15, paso: 1, cara: 'xy', en: v => [44 + v.l * 17 * 0.8, 178 - v.l * 17 * 0.6], de: (x, y) => ((x - 44) * 0.8 + (178 - y) * 0.6) / 17 }],
        lee: v => `cinta: $${v.l}$ m · por las orillas: $12 + 9 = 21$ m`, dice: () => 'Llévala hasta la esquina de enfrente.' }, 'Es la familia 3-4-5 por tres: la diagonal mide 15 y ahorra $21 - 15 = 6$ m.')],
    ['Ahora sí, un problema',
      xpHaz('dibujo', 'Un árbol se quiebra a **5 m** del suelo y la parte caída mide **13 m**. Arrastra por el suelo hasta que la punta toque justo ahí.', { dib: arbol, v: { x: 4 }, metas: { x: 12 }, alto: 190,
        manijas: [{ k: 'x', min: 2, max: 16, paso: 1, cara: 'h', en: v => [60 + v.x * 14, 162], de: x => (x - 60) / 14 }],
        lee: v => `$5^2 + ${v.x}^2 = ${25 + v.x * v.x}$ y $13^2 = 169$`, dice: () => 'La parte caída es la hipotenusa: aquí se resta.' }, '$169 - 25 = 144 = 12^2$: la punta cae a 12 m del pie. El árbol medía $5 + 13 = 18$ m.')],
  ], 'Dos cuadrados llenan el tercero: suma o resta.');

  xpLec('icf-ma-forma-3', [
    ['Misma forma',
      xpMira('dibujo', 'Empecemos por la idea: en figuras **semejantes** todo crece por el mismo número.', { dib: som, v: { k: 1, f: 0, t: '' }, alto: 190 }, [
        ['Un palo de 5 da una sombra de 2.', {}],
        ['Un poste da una sombra de 6: el triple.', { k: 3, t: 'sombra × 3' }, '$6 \\div 2 = 3$'],
        ['El Sol llega igual: los ángulos no cambian.', {}],
        ['Entonces la altura también es el triple.', { f: 1, t: 'altura × 3' }, '$5 \\cdot 3 = 15$'],
        ['No se suma: se multiplica.', {}],
      ], 'Halla por cuánto creció un lado y úsalo en los demás.'),
      xpHaz('fichas', 'Dos triángulos son semejantes: 5, 7 y 9; y 20, ?, ?. Pon los otros dos.', { slots: fila('el de 7', 'el de 9'), fichas: ['28', '36', '22', '24', '35'], meta: ['28', '36'], alto: 96, pista: 'Mira por cuánto se multiplicó el 5.' }, 'Por 4: $7 \\cdot 4 = 28$ y $9 \\cdot 4 = 36$.')],
    ['Paralelas',
      xpMira('dibujo', 'Segunda idea: las **paralelas** parten dos rectas en la misma razón.', { dib: tales, v: { a: 0, b: 0, c: 0, d: 0, f: 0 }, alto: 184 }, [
        ['En una recta los trozos miden 4 y 6.', { a: 1 }],
        ['El segundo es uno y medio veces el primero.', { b: 1 }, '$6 \\div 4 = 1.5$'],
        ['En la otra recta, el primero mide 10.', { c: 1 }],
        ['El segundo guarda la razón.', { d: 1 }, '$10 \\cdot 1.5 = 15$'],
        ['A eso se le llama teorema de Tales.', { f: 1 }],
      ], 'Tales: la razón entre los trozos es la misma.'),
      xpHaz('fichas', 'Los trozos de una recta miden 3 y 12; en la otra, el primero mide 5. Pon la razón y el segundo trozo.', { slots: fila('razón', 'segundo'), fichas: ['4', '20', '14', '9', '15'], meta: ['4', '20'], alto: 96, pista: 'Divide el segundo entre el primero.' }, '$12 \\div 3 = 4$ y $5 \\cdot 4 = 20$.')],
    ['Al escalar',
      xpMira('dibujo', 'Tercera idea: si los lados crecen por k, el **área** crece por k².', { dib: cuad, v: { k: 1, t: '' }, alto: 196 }, [
        ['Un cuadrado de lado uno: una baldosa.', { t: 'lado 1: 1' }],
        ['Con el lado doble, cuatro baldosas.', { k: 2, t: 'lado 2: 4' }, '$2^2 = 4$'],
        ['Con el triple, nueve.', { k: 3, t: 'lado 3: 9' }, '$3^2 = 9$'],
        ['Un cubo crece con el factor al cubo.', {}, '$3^3 = 27$'],
        ['El perímetro crece igual que el lado.', {}],
      ], 'Largo: k. Área: k². Volumen: k³.'),
      xpHaz('fichas', 'Una maqueta crece por 5. Pon por cuánto se multiplican su pintura y su volumen.', { slots: fila('pintura', 'volumen'), fichas: ['25', '125', '5', '10', '15'], meta: ['25', '125'], alto: 96, pista: 'La pintura cubre superficie.' }, '$5^2 = 25$ y $5^3 = 125$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'En un plano 1 : 50 una sala mide 8 cm por 6 cm. Pon su largo real en metros y su área real en m².', { slots: fila('largo (m)', 'área (m²)'), fichas: ['4', '12', '24', '3', '48'], meta: ['4', '12'], alto: 96, pista: 'Cada centímetro son 50 cm: medio metro.' }, '8 cm son 4 m y 6 cm son 3 m: $4 \\cdot 3 = 12$.')],
  ], 'Un mismo factor para los lados; su cuadrado para el área.');

  xpLec('icf-ma-forma-4', [
    ['Tres nombres',
      xpMira('dibujo', 'Empecemos por la idea: los lados se nombran **desde θ**.', { dib: rec, v: { e: 3, f: 0, t: '' }, alto: 198 }, [
        ['Este es el ángulo desde el que miramos.', {}],
        ['El cateto de enfrente es el opuesto; el que lo toca, el adyacente.', { f: 1 }],
        ['La hipotenusa está frente al ángulo recto.', {}],
        ['Seno: opuesto sobre hipotenusa.', { t: 'sen θ = 9/15' }, '$\\tfrac{9}{15} = 0.6$'],
        ['Coseno: adyacente sobre hipotenusa.', { t: 'cos θ = 12/15' }, '$\\tfrac{12}{15} = 0.8$'],
        ['Tangente: opuesto sobre adyacente.', { t: 'tan θ = 9/12' }, '$\\tfrac{9}{12} = 0.75$'],
      ], 'Seno op/hip, coseno ady/hip, tangente op/ady.'),
      xpHaz('fichas', 'Opuesto 8, adyacente 6, hipotenusa 10. Pon el seno y la tangente.', { slots: fila('sen', 'tan'), fichas: ['8/10', '8/6', '6/10', '6/8', '10/8'], meta: ['8/10', '8/6'], alto: 96, pista: 'El seno lleva abajo la hipotenusa; la tangente, el adyacente.' }, 'sen = 8/10 y tan = 8/6.')],
    ['Solo importa el ángulo',
      xpMira('dibujo', 'Segunda idea: al agrandar el triángulo la **razón** no cambia.', { dib: rec, v: { e: 1, f: 0, t: '' }, alto: 198 }, [
        ['Uno pequeño: opuesto 3 e hipotenusa 5.', { f: 1, t: '3/5 = 0.6' }],
        ['Al doble: seis y diez.', { e: 2, t: '6/10 = 0.6' }],
        ['Al triple: nueve y quince.', { e: 3, t: '9/15 = 0.6' }],
        ['Los lados cambian; el seno, no.', {}],
        ['Por eso basta saber el ángulo para saber la razón.', {}],
      ], 'Cada ángulo tiene su seno, su coseno y su tangente.'),
      xpHaz('fichas', 'La tangente de un ángulo es 3/4. Si el adyacente mide 20, pon el opuesto y la hipotenusa.', { slots: fila('opuesto', 'hipotenusa'), fichas: ['15', '25', '19', '35', '12'], meta: ['15', '25'], alto: 96, pista: 'Todo creció por cinco.' }, 'Por 5: 15, 20 y 25.')],
    ['Medir sin llegar',
      xpMira('dibujo', 'Tercera idea: con un **ángulo** y un lado se halla otro.', { dib: cerro, v: { a: 0, b: 0, c: 0, d: 0, e: 0, q: '' }, alto: 208 }, [
        ['Desde sesenta metros se mira la punta de un cerro.', { a: 1 }],
        ['La tangente de ese ángulo es 0.7.', { b: 1 }],
        ['Altura sobre distancia es la tangente.', { c: 1, q: 'h ÷ 60 = 0.7' }, '$\\tfrac{h}{60} = 0.7$'],
        ['Entonces la altura es distancia por tangente.', { d: 1, q: 'h = 60 · 0.7' }, '$60 \\cdot 0.7 = 42$'],
        ['Si tienes la hipotenusa, usa el seno.', { e: 1 }],
      ], 'Escoge la razón que une lo que tienes con lo que buscas.'),
      xpHaz('fichas', 'Una rampa de 12 m forma 30° con el piso (seno 0.5). Pon la altura que sube y la de una de 20 m igual de inclinada.', { slots: fila('de 12 m', 'de 20 m'), fichas: ['6', '10', '24', '12', '15'], meta: ['6', '10'], alto: 96, pista: 'La rampa es la hipotenusa.' }, '$12 \\cdot 0.5 = 6$ y $20 \\cdot 0.5 = 10$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'A 40 m de un edificio se ve el techo a 45° (tangente 1), con los ojos a 1.5 m del piso. Pon lo que sube desde los ojos y la altura total.', { slots: fila('desde los ojos', 'total'), fichas: ['40', '41.5', '38.5', '45', '60'], meta: ['40', '41.5'], alto: 96, pista: 'Falta sumar la altura de los ojos.' }, '$40 \\cdot 1 = 40$ y $40 + 1.5 = 41.5$.')],
  ], 'Nombra los lados desde θ y escoge la razón.');
}
;
//#archivo js/explora-icf-ma-6-pasos.js
// Preicfes · Matemáticas, mundo 6 «Triángulos y Semejanza», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es un
// ángulo, el cuadrado y la raíz, los nombres del triángulo rectángulo, la misma forma con otro tamaño y dividir dos lados, hasta las
// trampas que más salen (paralelas, Pitágoras escondido, el trozo en lugar del lado, k frente a k², la razón mal escogida).
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  const nombre = g => (g < 89.5 ? 'agudo' : g < 90.5 ? 'recto' : g < 179.5 ? 'obtuso' : 'llano');
  // Ángulo de g grados con vértice en (170, 150).
  const angulo = (v, K) => {
    const [x, y] = K.at(170, 150, 120, v.g);
    return K.l(170, 150, 300, 150, 'lm gr') + K.sec(170, 150, 40, 0, v.g, 'fa') + K.l(170, 150, x, y, 'la gr') + K.c(170, 150, 4, 'fk') +
      K.t(310, 40, `${Math.round(v.g)}°`, 'b', 'end') + K.t(310, 62, v.n ? nombre(v.g) : '', 'ta', 'end') + K.t(170, 182, v.t || '', 's tm');
  };
  // Dos paralelas cortadas por una recta a 65°: k = 1 un ángulo, 2 su copia abajo, 3 los opuestos, 4 los vecinos.
  const PA = [150, 60], PB = [150 - 70 / Math.tan(65 * Math.PI / 180), 130];
  const paralelas = (v, K) => {
    const [x1, y1] = K.at(PA[0], PA[1], 50, 65), [x2, y2] = K.at(PB[0], PB[1], 50, 245);
    let h = K.l(30, 60, 310, 60, 'lm gr') + K.l(30, 130, 310, 130, 'lm gr') + K.l(x1, y1, x2, y2, 'la gr');
    for (const [P, on] of [[PA, v.k >= 1], [PB, v.k >= 2]]) {
      if (on) h += K.sec(P[0], P[1], 20, 0, 65, 'fg');
      if (v.k >= 3 && P === PA) h += K.sec(P[0], P[1], 20, 180, 245, 'fg');
      if (v.k >= 3 && P === PB) h += K.sec(P[0], P[1], 20, 180, 245, 'fg');
      if (v.k >= 4) h += K.sec(P[0], P[1], 20, 65, 180, 'ff') + K.sec(P[0], P[1], 20, 245, 360, 'ff');
    }
    return h + K.t(170, 178, v.t || '', 'ta') + (v.k >= 1 ? K.t(310, 24, '65°', 's tg', 'end') : '') + (v.k >= 4 ? K.t(310, 44, '115°', 's tf', 'end') : '');
  };
  // Cuadrado de k × k baldosas.
  const cuadro = (v, K) => {
    const n = Math.round(v.k), u = 22; let s = '';
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += K.r(120 - n * u / 2 + i * u, 20 + j * u, u - 2, u - 2, 'fa', 2);
    return s + K.t(250, 80, v.t || '', 'ta', 'start');
  };
  // Triángulo rectángulo: catetos 160 × 90, ángulo recto abajo a la derecha.
  const rectangulo = (v, K) => {
    const A = [70, 150], B = [230, 150], C = [230, 60];
    return K.p([A, B, C], 'fn') + K.r(218, 138, 12, 12, 'fn', 0) +
      (v.c ? K.l(A[0], A[1], B[0], B[1], 'lg gr') + K.l(B[0], B[1], C[0], C[1], 'lg gr') + K.t(150, 170, 'cateto', 's tg') + K.t(240, 110, 'cateto', 's tg', 'start') : '') +
      (v.h ? K.l(A[0], A[1], C[0], C[1], 'lf gr') + K.t(134, 92, 'hipotenusa', 's tf', 'end') : '') + K.t(170, 28, v.t || '', 'ta');
  };
  // Techo isósceles de lados 10 y base 12 (u = 12), con la altura.
  const techo = (v, K) => {
    const u = 12, A = [170 - 6 * u, 160], B = [170 + 6 * u, 160], C = [170, 160 - 8 * u];
    return K.p([A, B, C], 'fa') + K.t(130, 104, '10', 's', 'end') + K.t(210, 104, '10', 's', 'start') +
      (v.a ? K.l(170, 160, 170, C[1], 'lg gr') + K.r(170, 148, 12, 12, 'fn', 0) + K.t(134, 178, '6', 's tm') + K.t(206, 178, '6', 's tm') : K.t(170, 178, '12', 's tm')) +
      (v.hh ? K.t(178, 120, v.hh, 's tg', 'start') : '') + K.t(296, 40, v.t || '', 'ta', 'end');
  };
  // Dos fotos: la de 2 × 3 y otra de w × h (u = 20), con una cara adentro.
  const foto = (v, K) => {
    const u = 20, cara = (x, y, w, h) => `<ellipse class="xf fg" cx="${K.n(x + w / 2)}" cy="${K.n(y + h * 0.45)}" rx="${K.n(w * 0.28)}" ry="${K.n(h * 0.28)}"/>`;
    const fw = v.w * u, fh = v.h * u;
    return K.r(30, 190 - 3 * u, 2 * u, 3 * u, 'fc', 2) + cara(30, 190 - 3 * u, 2 * u, 3 * u) + K.t(50, 204, '2 × 3', 's tm') +
      K.r(120, 190 - fh, fw, fh, 'fc', 2) + cara(120, 190 - fh, fw, fh) + K.t(120 + fw / 2, 204, `${String(Math.round(v.w * 10) / 10)} × ${String(Math.round(v.h * 10) / 10)}`, 's tm') + K.t(320, 24, v.t || '', 'ta', 'end');
  };
  // Triángulo con una paralela a la base que corta un tercio desde la punta.
  const encaje = (v, K) => {
    const A = [170, 20], B = [50, 170], C = [290, 170], D = [A[0] + (B[0] - A[0]) / 3, A[1] + 50], E = [A[0] + (C[0] - A[0]) / 3, A[1] + 50];
    return K.p([A, B, C], 'fn') + K.f(v.p, K.p([A, D, E], 'fa')) + K.l(D[0], D[1], E[0], E[1], 'lg gr') +
      (v.l ? K.t(D[0] - 10, (A[1] + D[1]) / 2 + 6, '4', 's tg', 'end') + K.t((D[0] + B[0]) / 2 - 10, (D[1] + B[1]) / 2, v.l > 1 ? '8' : '', 's tf', 'end') + K.t(72, 110, v.l > 1 ? '' : '12', 's tm', 'end') : '') +
      K.t(170, 188, '15', 's tm') + (v.b ? K.t(170, D[1] - 6, v.b, 's tg') : '') + K.t(330, 30, v.t || '', 'ta', 'end');
  };
  // Rampa: sube e y avanza 4e (u = 28).
  const rampa = (v, K) => {
    const u = 28, x0 = 50, y0 = 160, b = 4 * v.e * u, h = v.e * u;
    return K.p([[x0, y0], [x0 + b, y0], [x0 + b, y0 - h]], 'fa') + K.r(x0 + b - 10, y0 - 10, 10, 10, 'fn', 0) + K.ang([x0, y0], [x0 + b, y0], [x0 + b, y0 - h], 34, '', 'fg') +
      K.t(x0 + b / 2, y0 + 18, `avanza ${Math.round(4 * v.e)}`, 's tm') + K.t(x0 + b + 6, y0 - h / 2 + 4, `sube ${Math.round(v.e)}`, 's tm', 'start') + K.t(170, 30, v.t || '', 'ta');
  };
  // Notables: m = 0 equilátero de lado 2, 1 partido en dos (30°-60°-90°), 2 cuadrado con su diagonal (45°).
  const notables = (v, K) => {
    const m = Math.round(v.m);
    if (m === 2) return K.r(120, 50, 100, 100, 'fn', 0) + K.l(120, 150, 220, 50, 'la gr') + K.ang([120, 150], [220, 150], [220, 50], 30, '45°', 'fg') + K.t(170, 168, '1', 's tm') + K.t(230, 104, '1', 's tm', 'start') + K.t(170, 30, v.t || '', 'ta');
    const A = [110, 170], B = [230, 170], C = [170, 170 - 103.92];
    let h = K.p([A, B, C], m ? "fn" : "fa") + K.t(132, 112, '2', 's', 'end') + K.t(208, 112, '2', 's', 'start');
    if (m === 1) h += K.p([C, [170, 170], B], 'fa') + K.l(170, 170, C[0], C[1], 'lg gr') + K.t(200, 186, '1', 's tg') + K.t(164, 128, '√3', 's tg', 'end') + K.ang(C, [170, 170], B, 22, '30°', 'fg');
    else h += K.t(170, 186, '2', 's tm');
    return h + K.t(170, 30, v.t || '', 'ta');
  };

  // ── Figuras de «Así lo pregunta el examen» (escena hoja): los datos del enunciado, no la respuesta. n la cambia por momentos.
  const vara = (K, x1, y1, x2, y2, cls, w = 6) => `<line class="xl ${cls}" x1="${K.n(x1)}" y1="${K.n(y1)}" x2="${K.n(x2)}" y2="${K.n(y2)}" style="stroke-width:${w}"/>`;
  // Palitos de 4, 6 y 11 cm (24 px por cm). n = 1: el 4 y el 6 en fila bajo el 11; n = 2: el 6 al final del 11 y el 4 frente a lo que queda.
  const palitos = (K, n) => {
    const x0 = 40, u = 24, X = c => x0 + c * u;
    let s = vara(K, X(0), 30, X(11), 30, 'la') + K.t(X(5.5), 20, '11 cm', 's ta');
    if (n === 1) {
      return s + vara(K, X(0), 74, X(4), 74, 'lm') + vara(K, X(4), 74, X(10), 74, 'lg') + K.t(X(2), 64, '4', 's tm') + K.t(X(7), 64, '6', 's tg')
        + K.l(X(10), 74, X(11), 74, 'lf d') + K.t(X(10.5), 96, 'falta 1', 's tf') + K.t(X(5), 96, '4 + 6 = 10', 's tm');
    }
    if (n === 2) {
      return s + vara(K, X(5), 66, X(11), 66, 'lg') + K.t(X(8), 56, '6', 's tg') + K.l(X(0), 66, X(5), 66, 'lm d') + K.t(X(2.5), 56, 'quedan 5', 's tm')
        + vara(K, X(0), 102, X(4), 102, 'lm') + K.t(X(2), 92, '4', 's tm') + K.t(X(7), 106, '4 es menor que 5', 's tf');
    }
    return s + vara(K, X(0), 66, X(6), 66, 'lg') + K.t(X(3), 56, '6 cm', 's tg') + vara(K, X(0), 102, X(4), 102, 'lm') + K.t(X(2), 92, '4 cm', 's tm');
  };
  // Triángulo con 50° y 75° en la base: los lados se dibujan solo un trecho; el tercer ángulo queda arriba, sin dibujar.
  const dosAngulos = K => {
    const A = [60, 124], B = [280, 124], P = K.at(A[0], A[1], 74, 50), Q = K.at(B[0], B[1], 74, 105), P2 = K.at(A[0], A[1], 104, 50), Q2 = K.at(B[0], B[1], 104, 105);
    return K.l(30, A[1], 310, A[1], 'lm') + vara(K, A[0], A[1], B[0], B[1], 'la', 4) + vara(K, A[0], A[1], P[0], P[1], 'la', 4) + vara(K, B[0], B[1], Q[0], Q[1], 'la', 4)
      + K.l(P[0], P[1], P2[0], P2[1], 'lm d') + K.l(Q[0], Q[1], Q2[0], Q2[1], 'lm d') + K.ang(A, B, P, 22, '50°', 'fg', 's tg') + K.ang(B, A, Q, 22, '75°', 'fg', 's tg')
      + K.c(A[0], A[1], 3.5, 'fk') + K.c(B[0], B[1], 3.5, 'fk') + K.t(170, 148, 'el tercer ángulo queda arriba: ?', 's tm');
  };
  // Tabla de 25 dm contra un muro, con el pie a 7 dm (5 px por dm). n = 1: la altura de 26 que no cabe; n = 2: el ángulo recto y la altura de 24.
  const tabla = (K, n) => {
    const y = 140, mx = 250, u = 5, pie = mx - 7 * u, top = y - 24 * u;
    let s = K.r(mx, 10, 12, y - 10, 'fz', 0) + K.l(20, y, 310, y, 'la gr') + vara(K, pie, y, mx, top, 'la', 5) + K.c(mx, top, 3.5, 'fk');
    s += K.t(226, 78, '25 dm', 's ta', 'end') + K.cota(pie, y + 8, mx, y + 8, '7 dm');
    if (n === 1) s += K.l(mx - 6, y, mx - 6, y - 26 * u, 'lf d') + K.t(mx - 12, y - 26 * u + 4, '¿26?', 's tf', 'end');
    if (n === 2) s += K.pl([[mx - 9, y], [mx - 9, y - 9], [mx, y - 9]], 'lm');
    return s + K.t(mx + 18, 80, n === 2 ? 'altura 24' : 'altura ?', n === 2 ? 's tg' : 's tm', 'start');
  };
  // Pantalla de 24 por 10 (10 px por unidad) con su diagonal por medir.
  const pantalla = K => K.r(50, 20, 240, 100, 'fn', 4) + K.l(50, 120, 290, 20, 'la d') + K.t(160, 58, '?', 'ta')
    + K.cota(50, 130, 290, 130, '24') + K.cota(300, 20, 300, 120, '10');
  // Dos terrenos de la misma forma, el grande con el lado triple. n = 1: el grande hecho de 9 pequeños; n = 2: solo 3 de ellos, en fila.
  const terrenos = (K, n) => {
    const w = 48, h = 30, gx = 160, gy = 30;
    let s = K.r(40, 90, w, h, 'fg', 2) + K.t(64, 109, '40 m²', 's') + K.cota(40, 128, 88, 128, 'lado');
    s += K.r(gx, gy, 3 * w, 3 * h, 'fa', 2) + K.cota(gx, 128, gx + 3 * w, 128, 'el triple');
    if (!n) return s + K.t(gx + 1.5 * w, gy + 1.5 * h + 6, '?', 'b');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      if (n === 2 && j !== 2) continue;
      s += K.r(gx + i * w + 2, gy + j * h + 2, w - 4, h - 4, 'fg', 2) + K.t(gx + i * w + w / 2, gy + j * h + h / 2 + 5, '40', 's');
    }
    return s + (n === 2 ? K.t(gx + 1.5 * w, 20, 'tres copias: solo una fila', 's tf') : '');
  };
  // Dos tanques de la misma forma: el grande, del doble de alto.
  const tanques = K => K.l(20, 140, 320, 140, 'lm') + K.caja([70, 140], 24, 1, 1, 1, 'fg', false) + K.caja([200, 140], 48, 1, 1, 1, 'fa', false)
    + K.t(70, 160, '50 litros', 's tg') + K.t(200, 160, '¿cuántos litros?', 's ta') + K.t(98, 124, 'alto', 's tm', 'start') + K.t(248, 104, 'doble de alto', 's tm', 'start');
  // El árbol visto a 30 m con 35° (5 px por m). n = 1: el adyacente; n = 2: también el opuesto; n = 3: la hipotenusa, que no se conoce.
  const arbol = (K, n) => {
    const y = 136, O = [40, y], T = [190, y], top = [190, 31];
    let s = K.l(14, y, 326, y, 'la gr') + K.r(186, 64, 8, y - 64, 'fz', 1) + K.c(190, 51, 20, 'fg') + K.l(O[0], O[1], top[0], top[1], n === 3 ? 'lf' : 'lm d');
    s += K.ang(O, T, top, 28, '35°', 'fg', 's tg') + K.c(O[0], O[1], 4, 'fk') + K.cota(O[0], y + 8, T[0], y + 8, '30 m');
    if (n >= 1) s += vara(K, O[0], y, T[0], y, 'lg', 4) + K.t(130, y - 6, 'adyacente', 's tg');
    if (n >= 2) s += vara(K, 218, y, 218, top[1], 'la', 3);
    if (n === 3) s += K.t(86, 60, 'hipotenusa: ?', 's tf');
    return s + K.t(226, 96, n >= 2 ? 'h, opuesto' : 'h', n >= 2 ? 's ta' : 'ta', 'start');
  };
  // La antena con su cuerda de 50 m a 60° del suelo.
  const antena = K => {
    const y = 140, B = [230, y], top = [230, 19], P = [160, y];
    return K.l(14, y, 326, y, 'la gr') + vara(K, B[0], B[1], top[0], top[1], 'la', 4) + K.c(top[0], top[1], 4, 'fk') + K.l(P[0], P[1], top[0], top[1], 'lg')
      + K.pl([[B[0] - 9, y], [B[0] - 9, y - 9], [B[0], y - 9]], 'lm') + K.ang(P, B, top, 26, '60°', 'fg', 's tg') + K.c(P[0], P[1], 3.5, 'fk')
      + K.t(186, 76, '50 m', 's tg', 'end') + K.t(240, 84, 'h', 'ta', 'start');
  };

  xpAmplia('icf-ma-forma-1', {
    conecta: 'icf-ma-medida-2',
    desde: [
      ['Desde cero: qué es un ángulo',
        xpMira('dibujo', 'Un **ángulo** es cuánto se abre un rayo respecto a otro. Se mide en **grados**, y la vuelta completa tiene 360.', { dib: angulo, v: { g: 0, n: 0, t: '' }, alto: 196 }, [
          ['En la lección de círculos viste que un sector es una fracción de la vuelta de 360°.', {}],
          ['Un ángulo es la abertura entre dos rayos que salen del mismo punto: el vértice.', { g: 50, t: 'vértice' }],
          ['Media vuelta forma una recta y mide 180°.', { g: 180, n: 1, t: '' }],
          ['Un cuarto de vuelta mide 90°: el ángulo recto, como la esquina de un cuaderno.', { g: 90, n: 1 }],
          ['Un ángulo de menos de 90° se llama agudo.', { g: 40, n: 1 }],
          ['Uno de más de 90° y menos de 180° se llama obtuso.', { g: 130, n: 1 }],
        ], 'Vuelta 360°, recta 180°, recto 90°; menos de 90° agudo, más, obtuso.'),
        xpHaz('dibujo', 'Abre el ángulo hasta **135°**: un recto y medio recto más.', { dib: angulo, v: { g: 30, n: 1 }, metas: { g: 135 }, alto: 240, manijas: [{ k: 'g', min: 0, max: 180, paso: 15, et: 'grados' }],
          lee: v => `$${v.g}^\\circ$`, dice: () => 'Medio recto son 45°.' }, '$90^\\circ + 45^\\circ = 135^\\circ$: un ángulo obtuso.')],
    ],
    despues: [
      ['Más difícil: ángulos entre paralelas',
        xpMira('dibujo', 'Cuando una recta corta dos **paralelas** aparecen ocho ángulos. Parecen muchos, pero solo hay **dos** medidas.', { dib: paralelas, v: { k: 0, t: '' }, alto: 190 }, [
          ['Dos rectas paralelas nunca se cruzan, como los rieles de un tren.', {}],
          ['Una tercera recta las corta y forma cuatro ángulos en cada cruce: ocho en total.', { t: 'ocho ángulos' }],
          ['Este ángulo mide 65°.', { k: 1, t: '65°' }],
          ['Los dos cruces son copias: abajo, en la misma posición, también mide 65°.', { k: 2, t: 'copia' }],
          ['El de enfrente, opuesto por el vértice, es igual: otro 65° en cada cruce.', { k: 3, t: 'opuestos' }],
          ['Los vecinos sobre una recta suman 180°: los que faltan miden 115°.', { k: 4, t: '65° y 115°' }, '$180 - 65 = 115$'],
        ], 'Entre paralelas solo hay dos medidas, y entre las dos suman 180°.'),
        xpHaz('fichas', 'Una recta corta dos paralelas y uno de los ángulos mide 70°. Pon las dos medidas que aparecen en los ocho ángulos.', { slots: fila('iguales a él', 'los otros'), fichas: ['70°', '110°', '20°', '90°', '140°'], meta: ['70°', '110°'], alto: 96, pista: 'Los vecinos sobre una recta completan media vuelta.' }, 'Cuatro miden 70° y cuatro, $180 - 70 = 110^\\circ$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Pablo tiene palitos de 4 cm, 6 cm y 11 cm y dice que con ellos arma un triángulo. ¿Tiene razón?', { figura: { alto: 120, alt: 'Tres palitos de 11, 6 y 4 cm', dib: palitos }, letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque 4 + 6 + 11 = 21, que es un número grande.'], ['Sí, porque 11 − 6 = 5 y 4 es menor que 5.'], ['No, porque 4 + 6 = 10, que no alcanza a 11.'], ['No, porque los tres lados deben ser iguales.']] }, [
        ['Prueba clave: los dos lados cortos juntos deben pasar al largo.', {}],
        ['4 + 6 = 10, menos que 11: los cortos no alcanzan. Es No.', { fig: 1 }, '$4 + 6 = 10 < 11$'],
        ['A suma los tres: ese número no decide nada.', { luz: [0], nota: { 0: 'no decide' }, fig: 0 }],
        ['B hace una resta cierta, pero que 4 sea menor que 5 dice justo que no cierra.', { luz: [1], nota: { 1: 'concluye mal' }, fig: 2 }],
        ['D exige lados iguales: eso es solo el triángulo equilátero.', { luz: [3], nota: { 3: 'falso' }, fig: 0 }],
        ['C compara los cortos con el largo. Es la correcta.', { luz: [2], nota: { 2: 'correcta' }, fig: 1 }],
      ], 'Haz la prueba con los dos lados cortos antes de leer los porqués.'),
      xpHaz('hoja', 'Un triángulo tiene ángulos de 50° y 75°. Marta dice que el tercero es obtuso. ¿Tiene razón? Subraya.', { figura: { alto: 156, alt: 'Un triángulo con 50° y 75° en la base; el tercer ángulo queda arriba', dib: dosAngulos }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 50 + 75 = 125, que pasa de 90.'], ['No, porque el tercero mide 55°, menos de 90.'], ['Sí, porque todo triángulo tiene un ángulo obtuso.'], ['No, porque el tercero mide 125°.']], pista: 'Halla primero el tercer ángulo: los tres suman 180°.' }, '$180 - 125 = 55^\\circ$: es agudo.')],
    cierre: 'Vuelta 360°, recta 180°; entre paralelas, dos medidas; y los lados cortos deben pasar al largo.',
  });

  xpAmplia('icf-ma-forma-2', {
    conecta: 'icf-ma-forma-1',
    desde: [
      ['Desde cero: el cuadrado y la raíz',
        xpMira('dibujo', 'Para Pitágoras hacen falta dos operaciones: **elevar al cuadrado** y su contraria, **sacar la raíz cuadrada**.', { dib: cuadro, v: { k: 1, t: '' }, alto: 170 }, [
          ['En la lección de ángulos viste que un ángulo recto mide 90°, como una esquina.', {}],
          ['Elevar al cuadrado es multiplicar un número por sí mismo: 3² es 3 por 3.', { k: 3, t: '3² = 3 · 3' }],
          ['Se llama así porque es el área de un cuadrado de ese lado: 9 baldosas.', { t: '3² = 9' }],
          ['Un cuadrado de lado 5 tiene 25 baldosas: 5² = 25.', { k: 5, t: '5² = 25' }],
          ['La raíz cuadrada va al revés: un cuadrado de 25 baldosas tiene lado 5.', { t: '√25 = 5' }],
          ['Con números grandes es igual: la raíz de 144 es 12, porque 12 por 12 da 144.', {}, '$\\sqrt{144} = 12$'],
        ], 'Cuadrado: el número por sí mismo. Raíz: el lado del cuadrado que da ese número.'),
        xpHaz('fichas', 'Pon el valor de $7^2$ y de $\\sqrt{81}$.', { slots: fila('7²', '√81'), fichas: ['49', '9', '14', '40.5', '3'], meta: ['49', '9'], alto: 96, pista: 'Al cuadrado no es por 2. La raíz busca el número que, por sí mismo, da 81.' }, '$7 \\cdot 7 = 49$ y $9 \\cdot 9 = 81$.')],
      ['Desde cero: los nombres del triángulo rectángulo',
        xpMira('dibujo', 'Pitágoras solo vale en el **triángulo rectángulo**, y usa los nombres de sus lados.', { dib: rectangulo, v: { c: 0, h: 0, t: '' }, alto: 186 }, [
          ['Un triángulo rectángulo tiene un ángulo recto, marcado con un cuadradito.', { t: 'ángulo recto' }],
          ['Los dos lados que forman el ángulo recto se llaman catetos.', { c: 1, t: 'catetos' }],
          ['El lado de enfrente del ángulo recto se llama hipotenusa.', { h: 1, t: 'hipotenusa' }],
          ['La hipotenusa es siempre el lado más largo.', { t: 'la más larga' }],
          ['Si el triángulo no tiene ángulo recto, Pitágoras no sirve.', { t: '' }],
        ], 'Catetos: los del ángulo recto. Hipotenusa: la de enfrente, la más larga.'),
        xpHaz('hoja', 'Un triángulo rectángulo tiene lados de 9, 12 y 15. Subraya la **hipotenusa**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['9'], ['12'], ['15']], pista: 'La hipotenusa está enfrente del ángulo recto. ¿Cómo es comparada con los otros?' }, 'La hipotenusa es la más larga: 15.')],
    ],
    despues: [
      ['Más difícil: Pitágoras escondido',
        xpMira('dibujo', 'Muchas veces el triángulo rectángulo **no está a la vista**: hay que trazarlo, por ejemplo con una altura.', { dib: techo, v: { a: 0, hh: '', t: '' }, alto: 196 }, [
          ['Un techo es un triángulo con dos lados de 10 m y una base de 12 m. ¿Qué tan alto es?', {}],
          ['La altura baja derecho desde la punta y parte la base en dos: 6 y 6.', { a: 1 }],
          ['Aparecen dos triángulos rectángulos, cada uno con hipotenusa 10 y cateto 6.', { a: 1, t: '10 y 6' }],
          ['La altura es el otro cateto: 100 menos 36 da 64, y la raíz es 8.', { a: 1, hh: '8', t: 'altura 8' }, '$\\sqrt{100 - 36} = 8$'],
          ['Con la altura sale el área del techo: 12 por 8 entre 2, son 48 m².', { a: 1, hh: '8', t: 'área 48' }, '$\\tfrac{12 \\cdot 8}{2} = 48$'],
        ], 'Traza la altura o la diagonal: ahí aparece el triángulo rectángulo.'),
        xpHaz('dibujo', 'Un techo tiene **16 m** de base y dos lados iguales de **17 m**. Sube la punta hasta que los lados midan justo eso.', { dib: (v, K) => { const y = 186, u = 10, P = [170, y - v.h * u], l = Math.hypot(8, v.h), da = v.h === 15; return K.p([[90, y], [250, y], P], da ? 'fo' : 'fa') + K.l(170, y, 170, P[1], 'lg d') + K.pl([[179, y], [179, y - 9], [170, y - 9]], 'lm') + K.cota(90, y + 8, 170, y + 8, '8') + K.cota(170, y + 8, 250, y + 8, '8') + K.t(116, y - v.h * u / 2 - 2, `${l.toFixed(1)}`, da ? 'to' : 'tg', 'end') + K.t(178, y - v.h * u / 2 + 4, v.h, 'ta', 'start'); }, v: { h: 6 }, metas: { h: 15 }, alto: 214,
          manijas: [{ k: 'h', min: 3, max: 16, paso: 1, cara: 'v', en: v => [170, 186 - v.h * 10], de: (x, y) => (186 - y) / 10 }],
          lee: v => `$8^2 + ${v.h}^2 = ${64 + v.h * v.h}$ y $17^2 = 289$`, dice: () => 'La altura parte la base en dos de 8: mira uno solo de los dos triángulos.' }, '$\\sqrt{289 - 64} = \\sqrt{225} = 15$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tabla de 25 dm se apoya en un muro, con el pie a 7 dm. Juan halla la altura: 1) 25² + 7² = 674; 2) √674 ≈ 26; 3) llega a 26 dm. ¿Dónde está el error?', { figura: { alto: 172, alt: 'Una tabla de 25 dm apoyada en un muro, con el pie a 7 dm', dib: tabla }, letras: ['A', 'B', 'C', 'D'], paras: [['En el paso 1: la tabla es la hipotenusa, así que se resta: 625 − 49 = 576.'], ['En el paso 2: la raíz de 674 no se acerca a 26.'], ['En el paso 3: debió dar la respuesta en metros.'], ['No hay error.']] }, [
        ['Antes de los pasos: ¿puede la altura ser mayor que la tabla misma?', {}],
        ['No: la tabla es la hipotenusa, el lado más largo. 26 dm no puede ser.', { luz: [3], nota: { 3: 'no cuadra' }, fig: 1 }],
        ['B revisa la raíz, pero la de 674 sí es casi 26: esa cuenta está bien.', { luz: [1], nota: { 1: 'cuenta bien' }, fig: 0 }],
        ['C cambia la unidad, y eso no arregla el error.', { luz: [2], nota: { 2: 'no arregla' } }],
        ['El error está en el paso 1: para un cateto se resta. Da 24 dm.', { luz: [0], nota: { 0: 'correcta' }, fig: 2 }, '$\\sqrt{625 - 49} = \\sqrt{576} = 24$'],
      ], 'Antes de seguir los pasos, revisa que la hipotenusa quede como el lado más largo.'),
      xpHaz('hoja', 'Una pantalla mide 24 de ancho y 10 de alto. Ana halla la diagonal: 1) 24 + 10 = 34; 2) 34² = 1 156; 3) la diagonal es 34. ¿Dónde está el error?', { figura: { alto: 156, alt: 'Una pantalla de 24 de ancho y 10 de alto con su diagonal', dib: pantalla }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [0], paras: [['En el paso 1: se suman los cuadrados, 576 + 100 = 676, y la diagonal es 26.'], ['En el paso 2: 34² no es 1 156.'], ['En el paso 3: la diagonal es 1 156.'], ['No hay error.']], pista: 'Recuerda qué se suma en Pitágoras: ¿los lados o sus cuadrados?' }, '$\\sqrt{576 + 100} = \\sqrt{676} = 26$.')],
    cierre: 'Busca el ángulo recto: hipotenusa al cuadrado es la suma; un cateto, la resta.',
  });

  xpAmplia('icf-ma-forma-3', {
    conecta: 'icf-ma-proporcion-1',
    desde: [
      ['Desde cero: misma forma, otro tamaño',
        xpMira('dibujo', 'Dos figuras son **semejantes** si tienen la misma forma, aunque una sea más grande. Piensa en ampliar una foto.', { dib: foto, v: { w: 2, h: 3, t: '' }, alto: 214 }, [
          ['En la lección de escalas viste que una escala multiplica todas las medidas por el mismo número.', {}],
          ['Dos figuras son semejantes si tienen la misma forma, aunque cambie el tamaño.', { t: 'copia igual' }],
          ['Esta foto mide 2 por 3. Ampliada al doble mide 4 por 6: misma forma.', { w: 4, h: 6, t: 'por 2' }],
          ['Si solo estiras el ancho, 4 por 3, la cara se deforma: no es semejante.', { w: 4, h: 3, t: 'deformada' }],
          ['El número por el que se multiplica se llama factor, o razón de semejanza.', { w: 4, h: 6, t: 'factor 2' }],
          ['En las semejantes los ángulos no cambian, y todos los lados crecen por el mismo factor.', {}],
        ], 'Semejantes: misma forma, mismos ángulos, todos los lados por el mismo factor.'),
        xpHaz('dibujo', 'Amplía la foto de 2 por 3 sin deformarla: el ancho ya es **5**. Lleva el alto hasta donde le toca.', { dib: foto, v: { w: 5, h: 4 }, metas: { h: 7.5 }, alto: 250, manijas: [{ k: 'h', min: 1, max: 9, paso: 0.5, et: 'alto' }],
          lee: v => `$5 \\div 2 = 2.5 \\quad ${v.h} \\div 3 = ${Math.round(v.h / 3 * 100) / 100}$`, dice: () => 'Los dos lados deben crecer por el mismo factor.' }, 'Factor 2.5: el alto es $3 \\cdot 2.5 = 7.5$.')],
    ],
    despues: [
      ['Más difícil: el triángulo dentro del triángulo',
        xpMira('dibujo', 'Una paralela a la base corta un triángulo y deja otro pequeño arriba. Son semejantes, pero hay una **trampa**.', { dib: encaje, v: { p: 0, l: 0, b: '', t: '' }, alto: 200 }, [
          ['Una recta paralela a la base corta el triángulo y deja otro pequeño arriba.', {}],
          ['El pequeño y el grande son semejantes: tienen los mismos ángulos.', { p: 1 }],
          ['El lado del grande mide 12 y el del pequeño, 4: el factor es un tercio.', { p: 1, l: 1, t: '4 de 12' }],
          ['La base grande mide 15, así que la pequeña mide 15 entre 3: 5.', { p: 1, l: 1, b: '5', t: 'base 5' }, '$15 \\cdot \\tfrac{4}{12} = 5$'],
          ['Trampa: comparar con el trozo de abajo, que mide 8. Eso da 7.5 y está mal.', { p: 1, l: 2, b: '¿7.5?', t: 'trampa' }],
          ['Se compara lado completo con lado completo, siempre desde el vértice.', { p: 1, l: 1, b: '5', t: '' }],
        ], 'Compara el lado completo del pequeño con el lado completo del grande.'),
        xpHaz('fichas', 'Un lado de un triángulo mide 20 y una paralela a la base lo corta a 5 de la punta. La base mide 16. Pon el factor y la base del triángulo pequeño.', { slots: fila('factor', 'base pequeña'), fichas: ['1/4', '4', '1/3', '5.3', '12'], meta: ['1/4', '4'], alto: 96, pista: 'Compara 5 con el lado completo, no con el trozo que queda abajo.' }, '$\\tfrac{5}{20} = \\tfrac14$ y $16 \\cdot \\tfrac14 = 4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos terrenos tienen la misma forma y el lado del grande es el triple. El pequeño mide 40 m². ¿Cuánto mide el grande?', { figura: { alto: 152, alt: 'Un terreno de 40 m² y otro de la misma forma con el lado triple', dib: terrenos }, letras: ['A', 'B', 'C', 'D'], paras: [['120 m², porque el lado es el triple.'], ['360 m², porque el área crece por 3².'], ['43 m², porque 40 + 3.'], ['1 080 m², porque 40 · 27.']] }, [
        ['Piden un área: el factor de los lados no sirve tal cual.', {}],
        ['Si los lados se triplican, el área crece por 3 por 3: nueve veces.', { fig: 1 }, '$3^2 = 9$'],
        ['A usa el factor de los lados: multiplica solo una vez.', { luz: [0], nota: { 0: 'k, no k²' }, fig: 2 }],
        ['C suma el factor, y en semejanza se multiplica.', { luz: [2], nota: { 2: 'suma' }, fig: 0 }],
        ['D usa 3 al cubo: eso sería un volumen, no un área.', { luz: [3], nota: { 3: 'volumen' } }],
        ['B: 40 por 9, 360 m². Es la correcta.', { luz: [1], nota: { 1: 'correcta' }, fig: 1 }, '$40 \\cdot 9 = 360$'],
      ], 'Largo por k, área por k², volumen por k³.'),
      xpHaz('hoja', 'Dos tanques tienen la misma forma y el grande mide el doble de alto. El pequeño guarda 50 litros. Subraya lo que guarda el grande.', { figura: { alto: 170, alt: 'Dos tanques de la misma forma; el grande, del doble de alto', dib: tanques }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['100 litros'], ['200 litros'], ['400 litros'], ['52 litros']], pista: 'Litros son volumen. ¿Cuántas veces se multiplica el factor 2 en un volumen?' }, 'El volumen crece por $2^3 = 8$: $50 \\cdot 8 = 400$.')],
    cierre: 'Misma forma, mismo factor: lados por k, área por k², volumen por k³, lado completo con lado completo.',
  });

  xpAmplia('icf-ma-forma-4', {
    conecta: 'icf-ma-forma-3',
    desde: [
      ['Desde cero: dividir dos lados',
        xpMira('dibujo', 'La trigonometría empieza con algo sencillo: **dividir** dos lados de un triángulo rectángulo. Piensa en una **rampa**.', { dib: rampa, v: { e: 1, t: '' }, alto: 186 }, [
          ['En la lección de semejanza viste que al agrandar un triángulo, todos sus lados crecen igual.', {}],
          ['Piensa en una rampa que sube 1 metro por cada 4 que avanza.', { t: '1 de 4' }],
          ['Una rampa más larga pero igual de inclinada sube 2 por cada 8.', { e: 2, t: '2 de 8' }],
          ['Al dividir lo que sube entre lo que avanza, da lo mismo en las dos: 0.25.', { t: '0.25' }, '$\\tfrac14 = \\tfrac28 = 0.25$'],
          ['Esa división no depende del tamaño: depende solo de la inclinación, del ángulo.', {}],
          ['Dividir lados de un triángulo rectángulo es justo lo que hace la trigonometría.', {}],
        ], 'Si el ángulo no cambia, la división entre dos lados tampoco cambia.'),
        xpHaz('fichas', 'Una rampa sube 3 m mientras avanza 12 m. Otra, igual de inclinada, avanza 20 m. Pon la división de la primera y lo que sube la segunda.', { slots: fila('sube ÷ avanza', 'sube la otra'), fichas: ['0.25', '5', '4', '0.15', '8'], meta: ['0.25', '5'], alto: 96, pista: 'Igual de inclinada quiere decir la misma división.' }, '$3 \\div 12 = 0.25$ y $20 \\cdot 0.25 = 5$.')],
    ],
    despues: [
      ['Más difícil: los ángulos notables',
        xpMira('dibujo', 'Los ángulos de **30°**, **45°** y **60°** salen tanto que conviene saber sus razones. Se sacan de figuras conocidas.', { dib: notables, v: { m: 0, t: '' }, alto: 196 }, [
          ['Hay ángulos que salen tanto que conviene saber sus razones de memoria.', { t: 'equilátero de lado 2' }],
          ['Parte el triángulo equilátero por la mitad: queda uno de 30°, 60° y 90°.', { m: 1, t: '30°, 60° y 90°' }],
          ['El lado frente a 30° mide 1, la mitad de la hipotenusa: sen 30° = 1/2.', { m: 1, t: 'sen 30° = 1/2' }],
          ['La altura mide raíz de 3, por Pitágoras: 4 menos 1 es 3.', { m: 1, t: 'altura √3' }, '$\\sqrt{2^2 - 1^2} = \\sqrt3$'],
          ['Ahora parte un cuadrado por su diagonal: quedan dos ángulos de 45°.', { m: 2, t: 'medio cuadrado' }],
          ['Los dos catetos son iguales, así que tan 45° = 1.', { m: 2, t: 'tan 45° = 1' }],
        ], 'Medio equilátero: sen 30° = 1/2. Medio cuadrado: tan 45° = 1.'),
        xpHaz('fichas', 'Un triángulo de 30°, 60° y 90° tiene hipotenusa 10. Pon el cateto opuesto a 30° y el seno de 30° en decimal.', { slots: fila('opuesto a 30°', 'sen 30°'), fichas: ['5', '0.5', '10', '0.3', '8.66'], meta: ['5', '0.5'], alto: 96, pista: 'Frente a 30° está la mitad de la hipotenusa.' }, 'La mitad de 10 es 5, y $\\tfrac{5}{10} = 0.5$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'A 30 m de un árbol, su punta se ve con un ángulo de 35° sobre el suelo. ¿Cuál expresión da la altura h del árbol?', { figura: { alto: 168, alt: 'Un árbol de altura h visto a 30 m con un ángulo de 35°', dib: arbol }, letras: ['A', 'B', 'C', 'D'], paras: [['h = 30 · tan 35°'], ['h = 30 · sen 35°'], ['h = 30 ÷ tan 35°'], ['h = tan 35° ÷ 30']] }, [
        ['Ubica lo que tienes desde el ángulo: los 30 m son el cateto adyacente.', { fig: 1 }],
        ['Lo que buscas, la altura, está enfrente del ángulo: es el opuesto.', { fig: 2 }],
        ['La razón que une opuesto y adyacente es la tangente.', {}, '$\\tan 35^\\circ = \\tfrac{h}{30}$'],
        ['B usa el seno, que necesita la hipotenusa, y no la tienes.', { luz: [1], nota: { 1: 'sin hipotenusa' }, fig: 3 }],
        ['C y D despejan mal: si h entre 30 da la tangente, h queda multiplicando.', { luz: [2, 3], nota: { 2: 'despeje', 3: 'despeje' }, fig: 2 }],
        ['A multiplica 30 por la tangente. Es la correcta.', { luz: [0], nota: { 0: 'correcta' } }],
      ], 'Nombra los lados desde el ángulo y escoge la razón que une lo que tienes con lo que buscas.'),
      xpHaz('hoja', 'Una cuerda de 50 m va de la punta de una antena al suelo y forma 60° con el suelo. Subraya la expresión de la altura h de la antena.', { figura: { alto: 156, alt: 'Una antena de altura h con una cuerda de 50 m a 60° del suelo', dib: antena }, modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['h = 50 · tan 60°'], ['h = 50 · cos 60°'], ['h = 50 · sen 60°'], ['h = 50 ÷ sen 60°']], pista: 'La cuerda es la hipotenusa. ¿La altura está enfrente del ángulo o junto a él?' }, 'Opuesto entre hipotenusa es el seno: $h = 50 \\cdot \\operatorname{sen} 60^\\circ$.')],
    cierre: 'Dividir lados da razones que solo dependen del ángulo; nombra desde θ y escoge la que une lo que tienes.',
  });
}
;
//#archivo js/explora-icf-ma-7.js
// Preicfes · Matemáticas, mundo 7 «Ecuaciones en Contexto» (Explora, escenas «dibujo» y «fichas»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Balanza: a y c cajas x, b y d pesas a cada lado.
  const bal = (v, K) => { const cajas = (x, n, m) => Array.from({ length: Math.round(n) }, (_, i) => K.r(x + (i % 4) * 26, 92 - Math.floor(i / 4) * 26, 24, 24, 'fa', 3) + K.t(x + 12 + (i % 4) * 26, 108 - Math.floor(i / 4) * 26, 'x', 's')).join('') + (m > 0.5 ? K.t(x + 50, 136, `+ ${Math.round(m)}`, 'b tg') : ''); return K.l(30, 118, 310, 118, 'gr') + K.l(170, 118, 170, 160, 'lm') + K.l(140, 162, 200, 162, 'lm') + cajas(36, v.a, v.b) + cajas(196, v.c, v.d) + K.t(170, 30, v.t || '', 'ta'); };
  // Rectángulo (x + a)(x + b).
  const rec = (v, K) => { const x = 90, y = 30, u = 80; return K.r(x, y, u, u, 'fa', 0) + K.f(v.p, K.r(x + u, y, 60, u, 'fg', 0) + K.r(x, y + u, u, 40, 'fg', 0)) + K.f(v.q, K.r(x + u, y + u, 60, 40, 'ff', 0)) + K.t(x + u / 2, y - 8, 'x', 's tm') + K.t(x + u + 30, y - 8, '5', 's tm') + K.t(x - 8, y + u / 2, 'x', 's tm', 'end') + K.t(x - 8, y + u + 24, '2', 's tm', 'end') + K.t(x + u / 2, y + u / 2 + 5, 'x²', 'b') + K.f(v.p, K.t(x + u + 30, y + u / 2 + 5, '5x') + K.t(x + u / 2, y + u + 25, '2x')) + K.f(v.q, K.t(x + u + 30, y + u + 25, '10')) + K.t(170, 178, v.t || '', 'ta'); };
  // Recta numérica con un rayo desde b hacia d; lleno si e.
  const ray = (v, K) => { const X = n => 170 + n * 24; let s = K.l(20, 70, 320, 70, 'lm'); for (let i = -6; i <= 6; i++) s += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 94, i, 's tm'); return s + (v.d > 0 ? K.r(X(v.b), 62, 320 - X(v.b), 16, 'fa', 0) : K.r(20, 62, X(v.b) - 20, 16, 'fa', 0)) + K.c(X(v.b), 70, 8, v.e > 0.5 ? 'fG' : 'fn') + K.t(170, 34, v.t || '', 'ta'); };
  // Recibos: filas de cuadros y círculos con total.
  const rbo = (v, K) => [[3, v.p, v.s], [3, v.q, v.r]].map(([a, b, t], k) => { const y = 34 + k * 56; return Array.from({ length: a }, (_, i) => K.r(30 + i * 32, y, 26, 26, 'fa', 3)).join('') + Array.from({ length: Math.round(b) }, (_, i) => K.c(142 + i * 30, y + 13, 12, 'fg')).join('') + K.t(316, y + 18, Math.round(t), 'b', 'end'); }).join('') + K.t(170, 168, v.t || '', 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Tres edades como barras a escala (x = 10): al juntarlas sale 4x + 12 = 52.
  const tresEdades = (v, K) => {
    const x = v.r > 0.5 ? '10' : 'x';
    const caja = (px, y) => K.r(px, y, 42, 28, 'fa', 4) + K.t(px + 21, y + 20, x, 'b'), cuatro = (px, y) => K.r(px, y, 16, 28, 'fg', 3) + K.t(px + 8, y + 19, '4', 's');
    let h = K.f(v.a, K.t(60, 37, 'Ana', 's tm', 'end') + caja(70, 18) + K.t(214, 38, 'x', 'ta', 'start'));
    h += K.f(v.b, K.t(60, 75, 'Beto', 's tm', 'end') + caja(70, 56) + cuatro(114, 56) + K.t(214, 76, 'x + 4', 'ta', 'start'));
    h += K.f(v.c, K.t(60, 113, 'Caro', 's tm', 'end') + caja(70, 94) + cuatro(114, 94) + caja(132, 94) + cuatro(176, 94) + K.t(214, 114, '2(x + 4)', 'ta', 'start'));
    let junto = K.t(185, 150, '4x + 12 = 52', 'b');
    for (let i = 0; i < 4; i++) junto += caja(70 + 44 * i, 160);
    for (let i = 0; i < 3; i++) junto += cuatro(247 + 18 * i, 160);
    return h + K.f(v.g, junto) + K.f(v.r, K.cota(70, 196, 244, 196, '40 ÷ 4 = 10', 'ta') + K.cota(247, 196, 299, 196, '12', 'tg'));
  };
  // El menor y el mayor como barras: se aparta el 9, se reparte, se devuelve y se comprueba.
  const comprueba = (v, K) => {
    const aparte = 60 * v.q * (1 - v.r), menor = v.q > 0.5 ? '14' : 'x';
    let h = K.t(170, 22, 'x + x + 9 = 37', v.t > 0.5 ? 'b tf' : 'b');
    h += K.f(v.a, K.t(52, 59, 'menor', 's tm', 'end') + K.t(52, 95, 'mayor', 's tm', 'end') + K.r(60, 40, 84, 28, 'fa', 4) + K.t(102, 59, menor) +
      K.r(60, 76, 84, 28, 'fa', 4) + K.t(102, 95, menor) + K.r(144 + aparte, 76, 54, 28, 'fg', 4) + K.t(171 + aparte, 95, '9'));
    h += K.f(v.q * (1 - v.r), K.t(264, 59, '28 ÷ 2 = 14', 's ta')) + K.f(v.r, K.cota(60, 112, 198, 112, '23', 'tg'));
    h += K.f(v.s, K.r(60, 146, 84, 28, 'fa', 4) + K.t(102, 165, '14') + K.r(144, 146, 138, 28, 'fg', 4) + K.t(213, 165, '23') + K.t(290, 165, '37 ✓', 'to', 'start'));
    return h + K.f(v.t, VV.flecha(308, 142, 244, 22, 'lf', { fluye: true }) + K.t(170, 200, 'si no cuadra, revisa la ecuación', 's tf'));
  };
  // Juntar lo semejante con fichas de álgebra: lo que se resta se empareja con una ficha igual y se apaga.
  const semejantes = (v, K) => {
    const anillo = (x, y, w, h) => K.f(v.c, K.r(x, y, w, h, 'fn d', 8)), apaga = (on, s) => K.f(1 - 0.8 * on, s);
    let h = K.t(170, 22, '3x² + 5x + 7 − 3x − 3', 'b'), f = '';
    for (let i = 0; i < 3; i++) f += K.r(20 + 36 * i, 42, 30, 30, 'fa', 3) + K.t(35 + 36 * i, 62, 'x²', 's');
    for (let i = 0; i < 5; i++) f += i < 3 ? apaga(v.c, K.r(148 + 16 * i, 42, 9, 30, 'fg', 2) + K.r(148 + 16 * i, 84, 9, 30, 'ff', 2)) : K.r(148 + 16 * i, 42, 9, 30, 'fg', 2);
    for (let i = 0; i < 4; i++) f += K.r(256 + 17 * i, 42, 12, 12, 'fg', 2);
    for (let j = 0; j < 3; j++) f += apaga(v.d, K.r(256 + 17 * j, 60, 12, 12, 'fg', 2) + K.r(256 + 17 * j, 92, 12, 12, 'ff', 2));
    h = K.f(v.a, h + f + K.t(172, 134, '−3x', 's tf') + K.t(279, 134, '−3', 's tf'));
    for (let i = 0; i < 3; i++) h += anillo(144.5 + 16 * i, 38, 16, 80);
    for (let j = 0; j < 3; j++) h += K.f(v.d, K.r(253.5 + 17 * j, 56, 17, 52, 'fn d', 8));
    h += K.f(v.b * (1 - v.c), K.pl([[14, 36], [128, 36], [128, 78], [14, 78], [14, 36]], 'la gr'));
    h += K.f(v.b, K.t(71, 164, '3x²', 'b ta')) + K.f(v.c, K.t(180, 164, '2x', 'b tg')) + K.f(v.d, K.t(279, 164, '4', 'b tf'));
    return h + K.f(v.e, K.t(135, 62, '≠', 'b tf') + K.t(170, 196, '3x² + 2x + 4', 'b'));
  };
  // Factor común: 10 barras y 15 unidades se acomodan en 5 filas iguales.
  const factorComun = (v, K) => {
    let f = '';
    for (let r = 0; r < 5; r++) {
      const y = 48 + 20 * r;
      for (let j = 0; j < 2; j++) f += K.r(20 + 54 * j + 50 * v.k, y, 50, 16, 'fa', 3) + K.t(45 + 54 * j + 50 * v.k, y + 12, 'x', 's');
      for (let j = 0; j < 3; j++) f += K.r(232 + 18 * j - 50 * v.k, y, 14, 16, 'fg', 2) + K.t(239 + 18 * j - 50 * v.k, y + 12, '1', 's');
    }
    let h = K.f(v.a, f + K.t(72 + 50 * v.k, 168, '10x', 'ta') + K.t(257 - 50 * v.k, 168, '15', 'tg'));
    h += K.f(lim(v.k * 5 - 4), K.l(62, 48, 62, 144, 'lf gr') + K.t(52, 102, '5', 'b tf', 'end'));
    h += K.f(v.c, K.l(72, 39, 172, 39, 'la gr') + K.t(122, 29, '2x', 'b ta')) + K.f(v.d, K.l(183, 39, 231, 39, 'lg gr') + K.t(207, 29, '3', 'b tg'));
    return h + K.f(v.f, K.pl([[66, 44], [236, 44], [236, 148], [66, 148], [66, 44]], 'lf') + K.t(170, 198, '= 5(2x + 3)', 'b'));
  };
  // Doce animales: primero todos gallinas; cada cambio por una vaca suma dos patas.
  const granja = (v, K) => {
    const vacas = Math.round(v.c), patas = Math.round(24 * v.g + 2 * v.c);
    let h = '';
    for (let i = 0; i < 12; i++) {
      const x = 45 + 50 * (i % 6), y = 38 + 62 * Math.floor(i / 6), vaca = v.c > i + 0.5;
      let a = vaca ? `<ellipse class="xf fg" cx="${x}" cy="${y}" rx="18" ry="12"/>` + K.l(x + 10, y - 10, x + 7, y - 18, 'lg') + K.l(x + 16, y - 7, x + 20, y - 15, 'lg')
        : v.g > 0.5 ? K.c(x - 2, y, 11, 'fa') + K.c(x + 9, y - 10, 5, 'fa') + K.l(x + 14, y - 10, x + 19, y - 8, 'la')
          : K.c(x, y, 12, 'fc') + K.t(x, y + 5, '?', 'tm');
      a += K.f(v.g, (vaca ? [-12, -5, 5, 12] : [-6, 3]).map(o => K.l(x + o, y + 12, x + o, y + 23, vaca ? 'lg' : 'la')).join(''));
      h += K.f(v.a, a);
    }
    h += K.f(v.a, VV.barra(34, 158, 272, 14, patas / 34, 'fa', `patas contadas: ${patas}`, 'meta: 34'));
    return h + K.f(v.f, patas < 34 ? K.t(266, 193, `faltan ${34 - patas}`, 'tf') : K.t(170, 193, `${vacas} vacas y ${12 - vacas} gallinas ✓`, 'to'));
  };
  // Suma 36 y diferencia 6: se quita la ventaja, se reparte, se devuelve; en el plano es un cruce.
  const sumaDif = (v, K) => {
    const aparte = 40 * v.q * (1 - v.m), t = v.r > 0.5 ? '15' : '?';
    let h = K.f(v.a, K.t(62, 40, 'menor', 's tm', 'end') + K.t(62, 74, 'mayor', 's tm', 'end') + K.r(70, 22, 120, 26, 'fa', 4) + K.t(130, 40, t) +
      K.r(70, 56, 120, 26, 'fa', 4) + K.t(130, 74, t) + K.f(1 - 0.55 * v.q * (1 - v.m), K.r(190 + aparte, 56, 48, 26, 'fg', 4) + K.t(214 + aparte, 74, '6')) +
      K.t(298, 40, v.m > 0.5 ? 'suman 36' : v.q > 0.5 ? 'quedan 30' : 'suman 36', 's'));
    h += K.f(v.m, K.cota(70, 92, 238, 92, '21', 'tg'));
    const E = VV.ejes(70, 232, 200, 100, { xmax: 36, ymax: 36, xp: 12, yp: 12 }), P = (x, y) => [E.px(x), E.py(y)];
    return h + K.f(v.p, E.h + K.l(...P(0, 36), ...P(36, 0), 'lg gr') + K.l(...P(0, 6), ...P(30, 36), 'lf gr') + K.t(212, 195, 'suman 36', 's tg', 'start') +
      K.t(244, 143, 'se llevan 6', 's tf', 'start') + VV.punto(...P(15, 21), 'fA', 5) + K.t(136, 178, '(15, 21)', 's ta', 'end') + K.t(278, 236, 'menor', 's tm', 'start') + K.t(76, 128, 'mayor', 's tm', 'start'));
  };
  // Los puntos 3 y 5 en la recta: sumar y doblar conservan el orden; por −1 lo voltean.
  const volteo = (v, K) => {
    const X = n => 170 + 15 * n, num = n => String(Math.round(n)).replace('-', '−');
    let h = K.l(14, 92, 326, 92, 'lm');
    for (let i = -10; i <= 10; i++) h += K.l(X(i), i % 2 ? 89 : 86, X(i), i % 2 ? 95 : 98, 'lm') + (i % 2 ? '' : K.t(X(i), 116, num(i), 's tm'));
    h += K.f(v.q ? 1 : v.g, K.c(X(3), 92, 5, 'fc') + K.c(X(5), 92, 5, 'fc'));   // de dónde parte cada operación: 3 y 5
    h += K.c(X(v.a), 92, 7, 'fa') + K.c(X(v.b), 92, 7, 'fg') + K.t(X(v.b), 54, num(v.b), 'b tg') + K.t(X(v.a), 76, num(v.a), 'b ta');
    return h + (v.q ? VV.chip(170, 20, v.q, 'fc') : '') + K.t(170, 152, v.t.replace('<', '&lt;').replace('>', '&gt;'), 'B') + K.f(v.e, VV.punto(X(v.b), 92, 'fG', 6) + K.t(170, 180, 'el mayor quedó como el menor', 's tf'));
  };
  // La frase, el signo y la recta: hacia dónde se pinta y si el 10 entra.
  const palabras = (v, K) => {
    const X = n => 170 + 34 * (n - 10), fin = X(10 + 4 * v.d * v.r);
    let h = K.t(170, 28, v.t, 'b') + K.t(170, 62, v.s.replace('<', '&lt;').replace('>', '&gt;'), 'B ta') + K.l(18, 94, 322, 94, 'lm');
    for (let i = 6; i <= 14; i++) h += K.l(X(i), 89, X(i), 99, 'lm') + K.t(X(i), 120, i, 's tm');
    h += K.f(1 - 0.75 * v.n, K.r(Math.min(170, fin), 88, Math.abs(fin - 170), 12, 'fa', 2) + VV.flecha(170, 94, fin, 94, 'la gr', { fluye: true }));
    h += K.f(v.r, (v.e > 0.5 ? K.c(170, 94, 9, 'fG') : K.c(170, 94, 9, 'fc') + K.arc(170, 94, 9, 0, 360, 'lg gr')) + K.t(170, 148, v.e > 0.5 ? 'el 10 entra' : 'el 10 no entra', 'tg'));
    return h + K.f(v.n, [11, 12, 13, 14].map(i => K.c(X(i), 94, 7, 'fF')).join('') + K.t(170, 178, 'personas: 11, 12, 13, 14, …', 's tf'));
  };

  xpLec('icf-ma-ecuaciones-1', [
    ['La balanza',
      xpMira('dibujo', 'Empecemos por la idea: una ecuación es una **balanza derecha**.', { dib: bal, v: { a: 4, b: 3, c: 2, d: 13, t: '4x + 3 = 2x + 13' }, alto: 176 }, [
        ['Cuatro cajas y 3 pesan lo mismo que dos cajas y 13.', {}],
        ['Se quitan dos cajas de cada lado.', { a: 2, c: 0, t: '2x + 3 = 13' }],
        ['Se quitan tres de cada lado.', { b: 0, d: 10, t: '2x = 10' }],
        ['Y se reparte en dos: cada caja pesa cinco.', { a: 1, d: 5, t: 'x = 5' }],
        ['Siempre lo mismo en los dos lados.', {}],
      ], 'Lo que haces en un lado lo haces en el otro.'),
      xpHaz('fichas', '$6x + 2 = 4x + 14$. Pon lo que queda al quitar $4x$ y 2, y el valor de x.', { slots: fila('2x =', 'x ='), fichas: ['12', '6', '16', '8', '10'], meta: ['12', '6'], alto: 96, pista: 'Quita lo mismo de los dos lados.' }, '$2x = 12$ y $x = 6$.')],
    ['De la frase a la letra',
      xpMira('dibujo', 'Segunda idea: se le pone **x** a lo que no se sabe y lo demás se escribe con ella.', { dib: tresEdades, v: { a: 0, b: 0, c: 0, g: 0, r: 0 }, alto: 218 }, [
        ['No sabemos cuánto tiene Ana: le decimos equis.', { a: 1 }],
        ['Beto tiene cuatro más que Ana.', { b: 1 }],
        ['Caro tiene el doble de Beto, con los cuatro incluidos.', { c: 1 }],
        ['Si juntos tienen 52, se suman las tres.', { g: 1 }, '$4x + 12 = 52$'],
        ['Cuarenta en cuatro partes: Ana tiene diez.', { r: 1 }, '$x = 10$'],
      ], 'Una sola letra, y todo escrito con ella.'),
      xpHaz('fichas', 'Iris tiene x años; su tío, el triple menos 5. Pon la edad del tío y la suma de las dos.', { slots: fila('tío', 'suma'), fichas: ['3x − 5', '4x − 5', '5 − 3x', '3x − 4', '4x + 5'], meta: ['3x − 5', '4x − 5'], alto: 96, pista: 'Al triple se le quitan 5; después suma x.' }, '$x + 3x - 5 = 4x - 5$.')],
    ['Comprobar',
      xpMira('dibujo', 'Tercera idea: el valor se **lleva al enunciado**.', { dib: comprueba, v: { a: 0, q: 0, r: 0, s: 0, t: 0 }, alto: 210 }, [
        ['Dos números suman 37 y uno tiene 9 más.', { a: 1 }, '$x + x + 9 = 37$'],
        ['Sin los nueve quedan 28: el menor es catorce.', { q: 1 }, '$28 \\div 2 = 14$'],
        ['El mayor tiene nueve más.', { r: 1 }],
        ['Se comprueba: suman lo que dice el enunciado.', { s: 1 }, '$14 + 23 = 37$'],
        ['Si no cuadra, se revisa la ecuación, no el enunciado.', { t: 1 }],
      ], 'Responde lo que preguntan y comprueba.'),
      xpHaz('fichas', 'Tres números seguidos suman 63. Pon el menor y el mayor.', { slots: fila('menor', 'mayor'), fichas: ['20', '22', '21', '19', '23'], meta: ['20', '22'], alto: 96, pista: 'El del medio es el promedio.' }, '$63 \\div 3 = 21$: 20, 21 y 22.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un terreno es 8 m más largo que ancho y su cerca mide 76 m. Pon el ancho y el largo.', { slots: fila('ancho', 'largo'), fichas: ['15', '23', '30', '38', '19'], meta: ['15', '23'], alto: 96, pista: 'Medio borde es un ancho y un largo: 38.' }, '$2a + 8 = 38$: 15 y 23.')],
  ], 'Nombra, plantea, equilibra y comprueba.');

  xpLec('icf-ma-ecuaciones-2', [
    ['Lo semejante se junta',
      xpMira('dibujo', 'Empecemos por la idea: se juntan los de la **misma clase**.', { dib: semejantes, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 208 }, [
        ['Tenemos $3x^2 + 5x + 7 - 3x - 3$.', { a: 1 }],
        ['De equis cuadrado solo hay uno.', { b: 1 }],
        ['Cinco equis menos tres equis.', { c: 1 }, '$5x - 3x = 2x$'],
        ['Y de números, siete menos tres.', { d: 1 }, '$7 - 3 = 4$'],
        ['Equis y equis cuadrado no se juntan.', { e: 1 }],
      ], 'x con x, x² con x², números con números.'),
      xpHaz('fichas', 'Junta $9x + 4 - 6x + 2$.', { slots: fila('de x', 'números'), fichas: ['3x', '6', '15x', '2', '9x'], meta: ['3x', '6'], alto: 96, pista: 'El signo va con su término.' }, '$3x + 6$.')],
    ['Un producto es un rectángulo',
      xpMira('dibujo', 'Segunda idea: $(x + 5)(x + 2)$ es un **rectángulo** con cuatro pedazos.', { dib: rec, v: { p: 0, q: 0, t: '' }, alto: 186 }, [
        ['El cuadrado grande mide equis por equis.', {}],
        ['Una franja mide cinco por equis y otra, dos por equis.', { p: 1 }],
        ['La esquina mide cinco por dos.', { q: 1 }, '$5 \\cdot 2 = 10$'],
        ['Las franjas se juntan: siete equis.', { t: 'x² + 7x + 10' }, '$5x + 2x = 7x$'],
        ['Al revés: de la suma se vuelve al rectángulo.', {}],
      ], 'Cuatro pedazos; las dos franjas se juntan.'),
      xpHaz('fichas', '$(x + 3)(x + 8)$: pon las franjas juntas y la esquina.', { slots: fila('franjas', 'esquina'), fichas: ['11x', '24', '24x', '11', '5x'], meta: ['11x', '24'], alto: 96, pista: 'Las franjas se suman; la esquina se multiplica.' }, '$x^2 + 11x + 24$.')],
    ['Sacar lo común',
      xpMira('dibujo', 'Tercera idea: el **factor común** es el alto que comparten.', { dib: factorComun, v: { a: 0, k: 0, c: 0, d: 0, f: 0 }, alto: 210 }, [
        ['Tenemos diez equis más quince.', { a: 1 }, '$10x + 15$'],
        ['Cinco divide a los dos: es el alto.', { k: 1 }],
        ['Diez equis entre cinco.', { c: 1 }, '$10x \\div 5 = 2x$'],
        ['Y quince repartido entre cinco.', { d: 1 }, '$15 \\div 5 = 3$'],
        ['Queda cinco por todo el paréntesis.', { f: 1 }, '$5(2x + 3)$'],
      ], 'Saca lo que divide a todos y déjalo afuera.'),
      xpHaz('fichas', '$14x + 35$. Pon el factor común y lo que queda adentro.', { slots: fila('factor', 'adentro'), fichas: ['7', '2x + 5', '14', '2x + 35', '5x + 2'], meta: ['7', '2x + 5'], alto: 96, pista: 'Busca el número más grande que divide a los dos.' }, '$7(2x + 5)$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Si $a + b = 12$, pon el valor de $5a + 5b$ y el de $5a + 5b - 8$.', { slots: fila('5a + 5b', 'menos 8'), fichas: ['60', '52', '17', '9', '68'], meta: ['60', '52'], alto: 96, pista: 'Saca el 5 y usa la suma.' }, '$5 \\cdot 12 = 60$ y $60 - 8 = 52$.')],
  ], 'Junta, arma el rectángulo y saca lo común.');

  xpLec('icf-ma-ecuaciones-3', [
    ['Comparar recibos',
      xpMira('dibujo', 'Empecemos por la idea: al **restar**, lo igual desaparece.', { dib: rbo, v: { p: 2, q: 5, s: 19, r: 25, t: '' }, alto: 178 }, [
        ['Tres cuadros y dos círculos valen 19.', {}],
        ['Tres cuadros y cinco círculos, 25.', {}],
        ['Los cuadros son iguales: no cuentan en la diferencia.', { t: '5 − 2 = 3 círculos más' }],
        ['Tres círculos más valen seis más: dos cada uno.', { t: '25 − 19 = 6' }, '$6 \\div 3 = 2$'],
        ['Sin los círculos, tres cuadros valen quince.', { t: '19 − 4 = 15' }, '$15 \\div 3 = 5$'],
      ], 'Resta los recibos: solo queda lo distinto.'),
      xpHaz('fichas', 'Dos tintos y un pan valen 11; dos tintos y cuatro panes, 20. Pon un pan y un tinto.', { slots: fila('pan', 'tinto'), fichas: ['3', '4', '9', '5', '8'], meta: ['3', '4'], alto: 96, pista: 'Tres panes más valen 9 más.' }, '$9 \\div 3 = 3$ y $(11 - 3) \\div 2 = 4$.')],
    ['Suponer que todos son iguales',
      xpMira('dibujo', 'Segunda idea: **supón** que todos son de una clase y corrige.', { dib: granja, v: { a: 0, g: 0, f: 0, c: 0 }, alto: 202 }, [
        ['Doce animales, entre gallinas y vacas, con 34 patas.', { a: 1 }],
        ['Si todas fueran gallinas habría 24 patas.', { g: 1 }, '$12 \\cdot 2 = 24$'],
        ['Faltan diez patas para completar.', { f: 1 }, '$34 - 24 = 10$'],
        ['Cambiar una gallina por una vaca suma dos.', { c: 1 }, '$4 - 2 = 2$'],
        ['Hay cinco vacas y siete gallinas.', { c: 5 }, '$10 \\div 2 = 5$'],
      ], 'Supón, mira lo que falta y reparte entre lo que sube cada cambio.'),
      xpHaz('fichas', 'Hay 16 boletas de 3 y de 8 que suman 78. Pon lo que sumarían todas de 3 y cuántas son de 8.', { slots: fila('todas de 3', 'de 8'), fichas: ['48', '6', '10', '30', '128'], meta: ['48', '6'], alto: 96, pista: 'Faltan 30 y cada cambio sube 5.' }, '$16 \\cdot 3 = 48$; $30 \\div 5 = 6$.')],
    ['Suma y diferencia',
      xpMira('dibujo', 'Tercera idea: con la **suma** y la **diferencia** se hallan los dos.', { dib: sumaDif, v: { a: 0, q: 0, r: 0, m: 0, p: 0 }, alto: 256 }, [
        ['Dos números suman 36 y se llevan 6.', { a: 1 }],
        ['Se quita la ventaja.', { q: 1 }, '$36 - 6 = 30$'],
        ['Quedan dos iguales: el menor.', { r: 1 }, '$30 \\div 2 = 15$'],
        ['El mayor tiene seis más.', { m: 1 }, '$15 + 6 = 21$'],
        ['En el plano es el punto donde se cruzan dos rectas.', { p: 1 }],
      ], 'Quita la ventaja, reparte y devuélvela.'),
      xpHaz('fichas', 'Dos hermanos tienen juntos 52 años y se llevan 8. Pon la edad de cada uno.', { slots: fila('menor', 'mayor'), fichas: ['22', '30', '44', '26', '34'], meta: ['22', '30'], alto: 96, pista: 'Quita los 8 y parte en dos.' }, '$44 \\div 2 = 22$ y $22 + 8 = 30$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Se mezclan 4 L de jugo puro con agua hasta que el jugo sea el 20 % de todo. Pon el total de litros y el agua agregada.', { slots: fila('total', 'agua'), fichas: ['20', '16', '8', '24', '5'], meta: ['20', '16'], alto: 96, pista: '4 L son la quinta parte del total.' }, '$4 \\cdot 5 = 20$ y $20 - 4 = 16$.')],
  ], 'Compara, supón o usa suma y diferencia.');

  xpLec('icf-ma-ecuaciones-4', [
    ['Muchas respuestas',
      xpMira('dibujo', 'Empecemos por la idea: una desigualdad la cumplen **muchos** números.', { dib: ray, v: { b: 2, d: 1, e: 0, t: 'x > 2' }, alto: 110 }, [
        ['Los mayores que dos se pintan hacia la derecha.', {}],
        ['El dos no entra: el círculo queda vacío.', {}],
        ['Con mayor o igual, sí entra: se llena.', { e: 1, t: 'x ≥ 2' }],
        ['Menores que tres: hacia la izquierda.', { b: 3, d: -1, e: 0, t: 'x < 3' }],
        ['Prueba un número pintado para comprobar.', { t: '1 < 3' }],
      ], 'Pinta hacia donde se cumple y decide si el borde entra.'),
      xpHaz('dibujo', 'Pinta $x \\le -1$: mueve el borde, el lado y si entra.', { dib: ray, v: { b: 0, d: 1, e: 0 }, metas: { b: -1, d: -1, e: 1 }, alto: 270, manijas: [{ k: 'b', min: -5, max: 5, paso: 1, et: 'borde' }, { k: 'd', min: -1, max: 1, paso: 2, et: 'lado' }, { k: 'e', min: 0, max: 1, paso: 1, et: 'entra' }], lee: v => `$x ${v.d > 0 ? (v.e ? '\\ge' : '>') : (v.e ? '\\le' : '<')} ${v.b}$`, dice: () => 'Menor o igual: hacia la izquierda y con el borde.' }, 'El borde −1 entra y se pinta a la izquierda.')],
    ['El signo que se voltea',
      xpMira('dibujo', 'Segunda idea: multiplicar o dividir por un **negativo** voltea el signo.', { dib: volteo, v: { a: 3, b: 5, g: 0, e: 0, q: '', t: '' }, alto: 190 }, [
        ['Tres es menor que cinco.', { t: '3 < 5' }],
        ['Si a los dos se les suma cuatro, sigue igual.', { a: 7, b: 9, q: '3 y 5, + 4', t: '7 < 9' }],
        ['Si los dos se doblan, también.', { a: 6, b: 10, q: '3 y 5, · 2', t: '6 < 10' }],
        ['Con menos uno quedan al otro lado del cero.', { a: -3, b: -5, g: 1, q: '3 y 5, · (−1)', t: '−3 > −5' }],
        ['El más grande pasó a ser el más pequeño.', { e: 1 }],
      ], 'Solo un negativo que multiplica o divide lo voltea.'),
      xpHaz('fichas', 'Resuelve $-3x < 12$ y $2x - 1 \\ge 9$.', { slots: fila('primera', 'segunda'), fichas: ['x > −4', 'x ≥ 5', 'x < −4', 'x ≥ 4', 'x ≤ 5'], meta: ['x > −4', 'x ≥ 5'], alto: 96, pista: 'En la primera se divide entre un negativo.' }, '$x > -4$ y $2x \\ge 10$.')],
    ['Como máximo, al menos',
      xpMira('dibujo', 'Tercera idea: las palabras dicen **qué signo** va.', { dib: palabras, v: { r: 0, d: -1, e: 1, n: 0, t: '', s: '' }, alto: 190 }, [
        ['«Como máximo 10» permite diez o menos.', { r: 1, t: '«como máximo 10»', s: 'x ≤ 10' }],
        ['«Al menos 10» permite diez o más.', { d: 1, t: '«al menos 10»', s: 'x ≥ 10' }],
        ['«Menos de 10» no deja entrar al diez.', { d: -1, e: 0, t: '«menos de 10»', s: 'x < 10' }],
        ['Y «más de 10» tampoco.', { d: 1, t: '«más de 10»', s: 'x > 10' }],
        ['Si son personas o cajas, la respuesta es entera.', { n: 1 }],
      ], 'Máximo ≤, al menos ≥; con «de» el borde no entra.'),
      xpHaz('fichas', 'Con 100 mil se pagan 28 de entrada y 9 por juego. Pon lo que queda para juegos y cuántos como máximo.', { slots: fila('queda', 'máximo'), fichas: ['72', '8', '11', '128', '9'], meta: ['72', '8'], alto: 96, pista: 'Quita la entrada y reparte.' }, '$100 - 28 = 72$ y $72 \\div 9 = 8$.')],
    ['Ahora sí, un problema',
      xpHaz('fichas', 'Un ascensor aguanta 500 kg. Suben 2 personas de 70 y cajas de 25. Pon los kilos libres y las cajas como máximo.', { slots: fila('libres', 'cajas'), fichas: ['360', '14', '15', '430', '20'], meta: ['360', '14'], alto: 96, pista: 'Las cajas no se parten.' }, '$500 - 140 = 360$; $360 \\div 25 = 14.4$: 14.')],
  ], 'Pinta, cuida el signo y lee bien las palabras.');
}
;
//#archivo js/explora-icf-ma-7-pasos.js
// Preicfes · Matemáticas, mundo 7 «Ecuaciones en Contexto», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): cada explicación
// empieza desde cero (qué es una letra, despejar, el plano), sube hasta lo más difícil y termina mostrando cómo lo pregunta el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Balanza de dulces: una caja (x o su valor) con n dulces sueltos a la izquierda y r dulces a la derecha.
  const caja = (v, K) => {
    let h = K.l(20, 118, 320, 118, 'lm') + K.r(24, 62, 52, 52, 'fa', 6) + K.t(50, 96, v.k ? String(Math.round(v.k)) : 'x', 'b') + K.t(170, 98, '=', 'b');
    for (let i = 0; i < Math.round(v.n); i++) h += K.c(96 + i * 22, 102, 9, 'fg');
    for (let i = 0; i < Math.round(v.r); i++) h += K.c(196 + (i % 6) * 22, 102 - Math.floor(i / 6) * 22, 9, 'fg');
    return h + K.t(170, 150, v.t || '', 'ta');
  };
  // Piezas de álgebra: a cuadrados grandes (x²), b barras (x) y c cuadraditos (1).
  const piezas = (v, K) => {
    let h = '', x = 20;
    for (let i = 0; i < Math.round(v.a); i++) { h += K.r(x, 30, 48, 48, 'fa', 3); x += 54; }
    for (let i = 0; i < Math.round(v.b); i++) { h += K.r(x, 30, 14, 48, 'fg', 2); x += 20; }
    for (let i = 0; i < Math.round(v.c); i++) h += K.r(x + (i % 2) * 18, 30 + Math.floor(i / 2) * 18, 14, 14, 'ff', 2);
    return h + K.t(170, 118, v.t || '', 'ta');
  };
  // Plano de 0 a 10: la recta x + y = 10 (a), la recta y = x − 4 (b) y su cruce (p).
  const cruce = (v, K) => {
    const X = x => 40 + x * 24, Y = y => 170 - y * 15;
    let h = K.l(X(0), Y(0), X(10.5), Y(0), 'lm') + K.l(X(0), Y(0), X(0), Y(10.5), 'lm');
    for (let i = 2; i <= 10; i += 2) h += K.t(X(i), Y(0) + 15, i, 's tm') + K.t(X(0) - 6, Y(i) + 4, i, 's tm', 'end');
    h += K.f(v.a, K.l(X(0), Y(10), X(10), Y(0), 'la gr') + K.t(X(1.2), Y(9.6), 'suman 10', 's ta', 'start'));
    h += K.f(v.b, K.l(X(4), Y(0), X(10), Y(6), 'lg gr') + K.t(X(9.6), Y(6.4), 'uno 4 más', 's tg', 'end'));
    return h + K.f(v.p, K.l(X(7), Y(3), X(7), Y(0), 'lg d') + K.l(X(0), Y(3), X(7), Y(3), 'lg d') + K.c(X(7), Y(3), 7, 'fF') + K.t(318, 40, v.t || '', 'b', 'end'));
  };
  // Recta de −6 a 6 con dos puntos a y b y el letrero s arriba.
  const recta = (v, K) => {
    const X = n => 170 + n * 24;
    let h = K.l(20, 70, 320, 70, 'lm');
    for (let i = -6; i <= 6; i++) h += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 94, String(i).replace('-', '−'), 's tm');
    return h + K.c(X(v.a), 70, 7, 'fa') + K.c(X(v.b), 70, 7, 'fg') + K.t(170, 34, v.s || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // El paseo: el bus se paga una vez y cada persona suma 45; la barra de 525 está a escala.
  const paseo = (v, K) => {
    let bus = K.r(20, 18, 92, 38, 'fg', 8) + K.c(38, 58, 7, 'fk') + K.c(94, 58, 7, 'fk') + K.t(66, 51, '120 mil', 's');
    for (let i = 0; i < 4; i++) bus += K.r(28 + 20 * i, 23, 16, 13, 'fc', 3);
    let h = K.f(v.a, bus + K.t(228, 80, '45 mil por persona', 's ta')) + K.f(v.b, K.t(66, 82, 'una sola vez', 's tg'));
    for (let i = 0; i < 9; i++) {
      const x = 142 + 20 * i;
      h += K.f(lim(v.k - i), `<g class="xv-flota" style="--xd:${-i * 0.35}s">` + K.c(x, 26, 6, 'fa') + K.l(x, 32, x, 48, 'la') + K.l(x - 6, 39, x + 6, 39, 'la') + K.l(x, 48, x - 5, 59, 'la') + K.l(x, 48, x + 5, 59, 'la') + '</g>');
    }
    if (v.e > 0.5 && v.k < 5 && v.n < 0.5) h += K.t(280, 46, '…', 'b ta');
    h += K.f(v.e, K.t(170, 104, '45x + 120 = 525', 'b')) + K.f(v.g, K.t(298, 104, 'x = 9', 'b ta'));
    h += K.f(v.b, K.r(20, 116, 68.6, 28, 'fg', 3) + K.t(54, 135, '120', 's'));
    h += K.f(v.e * (1 - lim(v.n * 4)), K.r(88.6, 116, 231.4, 28, 'fa d', 3) + K.t(204, 135, '45x', 's'));
    for (let i = 0; i < 9; i++) h += K.f(lim(v.n - i), K.r(88.6 + 25.7 * i, 116, 24.7, 28, 'fa', 2) + K.t(101 + 25.7 * i, 135, '45', 's'));
    h += K.f(v.g, K.cota(20, 154, 320, 154, '525 mil'));
    let mal = '';
    for (let i = 0; i < 11; i++) mal += K.r(20 + 25.7 * i, 184, 24.7, 22, 'ff d', 2);
    return h + K.f(v.w, mal + K.r(302.7, 184, 17.2, 22, 'ff', 2) + K.t(170, 226, '525 ÷ 45 ≈ 11.7 personas: mal', 's tf'));
  };
  // Reemplazar x = −2: el paréntesis entra a la fórmula y los cuadritos cuentan cada resultado.
  const reemplaza = (v, K) => {
    let h = K.t(136, 34, '3 ·', 'B', 'end') + K.t(156, 34, '(', v.p > 0.5 ? 'B tf' : 'B') + K.t(224, 34, ')²', v.p > 0.5 ? 'B tf' : 'B') + (v.a < 0.35 ? K.t(188, 34, 'x', 'B ta') : '');
    h += VV.chip(188, 78 - 53 * v.a, v.a > 0.35 ? '−2' : 'x = −2', 'fg');
    for (let g = 0; g < 3; g++) {
      let q = '';
      for (let c = 0; c < 4; c++) q += K.r(92 + 52 * g + 15 * (c % 2), 58 + 15 * Math.floor(c / 2), 14, 14, 'fa', 2);
      h += K.f(lim(v.n * 3 - g), q + K.t(106.5 + 52 * g, 104, '4', 's ta'));
    }
    h += K.f(v.n, K.t(262, 80, '= 12', 'b ta', 'start'));
    let r = '';
    for (let c = 0; c < Math.round(36 * v.m); c++) r += K.r(40 + 12 * (c % 6), 118 + 12 * Math.floor(c / 6), 11, 11, 'fg', 2);
    h += r + K.f(v.m, K.t(220, 144, '(3 · (−2))²', 'tg') + K.t(220, 172, '= (−6)² = 36', 'b tg'));
    return h + K.f(v.e, K.t(170, 214, 'sin paréntesis: 3 · −2² = −12', 'tf') + K.t(170, 236, 'es el error típico', 's tf'));
  };
  // Cien boletas y 2 600 mil: se suponen todas generales y cada VIP completa 30 más.
  const concierto = (v, K) => {
    const vip = Math.round(v.n), plata = Math.round(2000 * v.d + 30 * v.n), mil = x => (x >= 1000 ? `${Math.floor(x / 1000)} ${String(x % 1000).padStart(3, '0')}` : x);
    let g = '';
    for (let j = 0; j < 5; j++) for (let i = 0; i < 20; i++) g += K.r(50 + 12 * i, 28 + 12 * j, 10, 10, j === 4 && i < vip ? 'fg' : v.d > 0.5 ? 'fa' : 'fc', 2);
    let h = K.f(v.a, K.t(170, 18, '100 boletas · 2 600 mil')) + K.f(v.b, g + K.t(90, 110, 'g + v = 100', 'ta')) + K.f(v.c, K.t(250, 110, '20g + 50v = 2 600', 'tg'));
    h += K.f(v.a, VV.barra(30, 142, 280, 14, plata / 2600, 'fg', `dinero: ${mil(plata)} mil`, 'meta: 2 600'));
    h += v.d > 0.02 ? (vip >= 20 ? K.t(170, 180, '20 VIP y 80 generales ✓', 'to') : K.t(170, 180, `faltan ${mil(2600 - plata)} mil`, 'tf')) : K.f(v.c, K.t(170, 180, 'general: 20 mil · VIP: 50 mil', 's tm'));
    return h + K.f(v.e, K.pl([[44, 95], [136, 95], [136, 117], [44, 117], [44, 95]], 'la') + K.pl([[182, 95], [318, 95], [318, 117], [182, 117], [182, 95]], 'lg') +
      K.t(159, 112, '≠', 'b tf') + VV.chip(170, 214, 'una cuenta boletas, la otra pesos', 'ff'));
  };
  // Meta de 150 mil con ventas de 12 mil: 12.5 no existe, 12 no alcanza, 13 sí.
  const ventas = (v, K) => {
    let h = K.f(v.a, K.t(30, 26, `${Math.round(v.n * 10) / 10} ventas → ${Math.round(12 * v.n)} mil`, 'b', 'start') + K.l(30, 112, 318, 112, 'lm') +
      K.l(300, 60, 300, 120, 'lf gr') + K.t(300, 52, 'meta 150', 's tf'));
    for (let i = 0; i < 13; i++) {
      const f = lim(v.n - i);
      if (f > 0.02) h += K.r(30 + 21.6 * i, 76, 21.6 * f - 1, 32, f < 0.99 ? 'ff d' : i === 12 ? 'fo' : 'fa', 3) + (f > 0.99 && i < 12 ? K.t(40.3 + 21.6 * i, 97, '12', 's') : '');
    }
    h += K.f(v.g, K.r(289.2, 76, 10.8, 32, 'ff d', 1));
    return h + K.t(170, 144, v.q, v.q.includes('✓') ? 'to' : 'ta') + K.t(170, 174, v.w, 'tf');
  };

  xpAmplia('icf-ma-ecuaciones-1', {
    conecta: 'icf-ma-lineal-2',
    desde: [
      ['Desde cero: la letra y despejar',
        xpMira('dibujo', 'Antes de plantear: una **letra** es una caja cerrada que guarda un número que todavía no sabemos.', { dib: caja, v: { n: 0, r: 0, k: 0, t: '' }, alto: 160 }, [
          ['En matemáticas, una letra representa lo que todavía no se sabe.', {}],
          ['Aquí la letra es una caja cerrada: adentro hay dulces que no vemos.', { t: 'x = ¿cuántos hay?' }],
          ['La caja y tres dulces sueltos pesan como once dulces.', { n: 3, r: 11, t: 'x + 3 = 11' }],
          ['Despejar es dejar sola la caja: se quitan tres dulces de cada lado.', { n: 0, r: 8, t: 'x = 11 − 3' }],
          ['En la caja hay ocho. Se comprueba: ocho más tres da once.', { k: 8, t: 'x = 8' }, '$8 + 3 = 11$'],
        ], 'Despejar es dejar la letra sola haciendo lo mismo en los dos lados.'),
        xpHaz('fichas', 'Una caja y 5 dulces pesan como 12 dulces. Pon lo que se quita de cada lado y lo que hay en la caja.', { slots: fila('se quita', 'en la caja'), fichas: ['5', '7', '12', '17', '6'], meta: ['5', '7'], alto: 96, pista: 'Para dejar la caja sola, quita lo que la acompaña, en los dos lados.' }, '$x + 5 = 12$, así que $x = 7$.')],
    ],
    despues: [
      ['Más difícil: una vez o por persona',
        xpMira('dibujo', 'El dato que más despista: lo que se paga **una vez** y lo que se paga **por persona**.', { dib: paseo, v: { a: 0, b: 0, e: 0, k: 0, n: 0, g: 0, w: 0 }, alto: 232 }, [
          ['Un paseo cobra un bus de 120 mil para todos y 45 mil por persona.', { a: 1, k: 1 }],
          ['El bus se paga una sola vez: va suelto.', { b: 1 }],
          ['Lo de cada persona se repite: va con la letra.', { e: 1, k: 4 }, '$45x + 120 = 525$'],
          ['Pagaron 525 mil: se quita el bus y se reparte. Fueron nueve.', { k: 9, n: 9, g: 1 }, '$405 \\div 45 = 9$'],
          ['Error típico: repartir 525 entre 45 sin quitar el bus.', { w: 1 }, '$525 \\div 45 \\approx 11.7$'],
        ], 'Lo que se repite va con la letra; lo que se paga una vez va suelto.'),
        xpHaz('fichas', 'Una cancha cobra 60 mil de alquiler y 8 mil por jugador. Pagaron 172 mil. Pon lo que pagaron los jugadores y cuántos eran.', { slots: fila('jugadores', 'cuántos'), fichas: ['112', '14', '21', '172', '8'], meta: ['112', '14'], alto: 96, pista: 'Primero quita lo que se paga una sola vez.' }, '$172 - 60 = 112$ y $112 \\div 8 = 14$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Lina pagó 30 mil por **un** estuche de 6 mil y varios cuadernos de 4 mil. ¿Qué ecuación da los cuadernos c?', { letras: ['A', 'B', 'C', 'D'], paras: [['4c + 6 = 30'], ['6c + 4 = 30'], ['10c = 30'], ['4c = 30 + 6']] }, [
        ['Antes de mirar opciones: qué se repite y qué se paga una vez.', {}],
        ['Esta pone el precio del estuche con la c: cambia los papeles.', { luz: [1], nota: { 1: 'papeles cambiados' } }],
        ['Esta cobra el estuche con cada cuaderno: confunde total y unidad.', { luz: [2], nota: { 2: 'estuche repetido' } }],
        ['Esta suma el estuche al total en vez de quitarlo.', { luz: [3], nota: { 3: 'signo al revés' } }],
        ['Cuatro por cada cuaderno y un estuche suelto: esta sí.', { luz: [0], nota: { 0: 'sirve' } }],
        ['Comprueba: con seis cuadernos, 24 más 6 da 30.', { luz: [0] }, '$4 \\cdot 6 + 6 = 30$'],
      ], 'Busca la ecuación que respeta qué se repite y qué va una vez, y compruébala.'),
      xpHaz('hoja', 'Un taller cobra 15 mil por revisar la moto y 9 mil por cada repuesto. La cuenta fue de 51 mil. Subraya la ecuación de los repuestos r.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['15r + 9 = 51'], ['9r = 51 + 15'], ['9r + 15 = 51'], ['24r = 51']], pista: 'La revisión se cobra una sola vez; ¿cuál número va con la r?' }, '$9r + 15 = 51$: fueron cuatro repuestos.')],
    cierre: 'Letra para lo que no sabes, lo repetido con la letra, lo de una vez suelto, y siempre comprobar.',
  });

  xpAmplia('icf-ma-ecuaciones-2', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: piezas, potencias y coeficientes',
        xpMira('dibujo', 'Una **expresión** es una cuenta con letras. Se puede armar con piezas, como un rompecabezas.', { dib: piezas, v: { a: 0, b: 0, c: 0, t: '' }, alto: 130 }, [
          ['En la lección anterior viste que la letra guarda un número que no sabemos.', {}],
          ['Una barra de largo x y ancho 1 vale x.', { b: 1, t: 'x' }],
          ['Un cuadrado de lado x vale x por x: se escribe x².', { a: 1, b: 0, t: 'x² = x · x' }],
          ['Cada cuadradito suelto vale uno: son los números.', { b: 1, c: 3, t: 'x² + x + 3' }],
          ['El número delante de la letra cuenta piezas iguales: es el coeficiente.', { b: 4, t: 'x² + 4x + 3' }],
        ], 'x² es x por x; el coeficiente cuenta cuántas piezas iguales hay.'),
        xpHaz('fichas', 'Hay 2 cuadrados grandes, 5 barras y 1 cuadradito. Pon el coeficiente de x² y el de x.', { slots: fila('de x²', 'de x'), fichas: ['2', '5', '1', '7', '10'], meta: ['2', '5'], alto: 96, pista: 'El coeficiente cuenta las piezas de una misma clase.' }, 'Se escribe $2x^2 + 5x + 1$.')],
    ],
    despues: [
      ['Más difícil: reemplazar con negativos',
        xpMira('dibujo', 'Al **reemplazar** un negativo, el paréntesis decide el resultado. Mira $3x^2$ con $x = -2$.', { dib: reemplaza, v: { a: 0, p: 0, n: 0, m: 0, e: 0 }, alto: 244 }, [
          ['Reemplazar es poner el número donde está la letra, entre paréntesis.', { a: 1 }],
          ['El paréntesis protege el signo: menos dos al cuadrado.', { p: 1 }],
          ['Primero la potencia y después el producto: da doce.', { n: 1 }, '$(-2)^2 = 4$'],
          ['Si el tres también está adentro del paréntesis, todo se eleva: treinta y seis.', { m: 1 }],
          ['Sin paréntesis saldría menos doce: es el error típico.', { e: 1 }],
        ], 'Reemplaza con paréntesis y haz primero la potencia.'),
        xpHaz('fichas', 'Con $x = -3$, pon el valor de $2x^2$ y el de $5 - x$.', { slots: fila('2x²', '5 − x'), fichas: ['18', '8', '−18', '2', '36'], meta: ['18', '8'], alto: 96, pista: 'Pon −3 entre paréntesis; menos por menos da más.' }, '$2 \\cdot 9 = 18$ y $5 - (-3) = 8$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un rectángulo mide x de ancho; el largo es el doble del ancho más 4. ¿Qué expresión da su **perímetro**?', { letras: ['A', 'B', 'C', 'D'], paras: [['6x + 8'], ['3x + 4'], ['2x² + 4x'], ['4x + 8']] }, [
        ['Primero se escribe el largo con la letra: dos x más cuatro.', {}, '$2x + 4$'],
        ['Esta suma un ancho y un largo: es medio perímetro.', { luz: [1], nota: { 1: 'medio borde' } }],
        ['Esta multiplica ancho por largo: es el área, no el borde.', { luz: [2], nota: { 2: 'es el área' } }],
        ['Esta cuenta solo los dos largos y olvida los anchos.', { luz: [3], nota: { 3: 'faltan anchos' } }],
        ['Dos anchos y dos largos dan seis x más ocho: sirve.', { luz: [0], nota: { 0: 'sirve' } }, '$2x + 2(2x + 4)$'],
        ['Prueba con x = 1: lados 1 y 6, borde 14.', { luz: [0] }, '$6 + 8 = 14$'],
      ], 'Escribe cada parte con la letra y prueba con un número pequeño.'),
      xpHaz('hoja', 'Una huerta mide x de ancho y su largo es el triple del ancho menos 2. Subraya la expresión de su **área**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['8x − 4'], ['3x² − 2x'], ['4x − 2'], ['3x − 2x²']], pista: 'El área multiplica ancho por largo; el perímetro los suma.' }, '$x(3x - 2) = 3x^2 - 2x$.')],
    cierre: 'Las piezas iguales se cuentan, el paréntesis cuida el signo y cada expresión dice qué mide.',
  });

  xpAmplia('icf-ma-ecuaciones-3', {
    conecta: 'icf-ma-lineal-3',
    desde: [
      ['Desde cero: dos pistas a la vez',
        xpMira('dibujo', 'Un **sistema** son dos pistas que deben cumplirse al mismo tiempo. Cada pista es una recta.', { dib: cruce, v: { a: 0, b: 0, p: 0, t: '' }, alto: 190 }, [
          ['Cada pista se puede dibujar como una recta en el plano.', {}],
          ['Pista uno: dos números suman diez. Hay muchas parejas.', { a: 1 }],
          ['Pista dos: el primero tiene cuatro más. También hay muchas.', { b: 1 }],
          ['Solo una pareja cumple las dos: donde se cruzan.', { p: 1, t: '(7, 3)' }],
          ['Siete más tres da diez y siete menos tres da cuatro.', {}, '$7 + 3 = 10, \\; 7 - 3 = 4$'],
        ], 'La solución de un sistema cumple todas las pistas a la vez.'),
        xpHaz('fichas', 'Dos números suman 12 y el primero es el doble del segundo. Pon la pareja que cumple las dos pistas.', { slots: fila('primero', 'segundo'), fichas: ['8', '4', '6', '10', '2'], meta: ['8', '4'], alto: 96, pista: 'Prueba parejas que sumen 12 y mira en cuál uno es el doble del otro.' }, '$8 + 4 = 12$ y 8 es el doble de 4.')],
    ],
    despues: [
      ['Más difícil: cuántas y cuánto dinero',
        xpMira('dibujo', 'En un concierto se vendieron 100 boletas, generales de 20 mil y VIP de 50 mil, por 2 600 mil. ¿Cuántas de cada una?', { dib: concierto, v: { a: 0, b: 0, c: 0, d: 0, n: 0, e: 0 }, alto: 236 }, [
          ['El examen da dos totales: cuántas cosas y cuánto dinero.', { a: 1 }],
          ['Las boletas, sin importar el precio, suman cien.', { b: 1 }],
          ['El dinero usa el precio de cada clase.', { c: 1 }],
          ['Si todas fueran generales serían dos mil: faltan seiscientos.', { d: 1 }, '$2\\,600 - 2\\,000 = 600$'],
          ['Cada VIP suma treinta más: veinte VIP y ochenta generales.', { n: 20 }, '$20 \\cdot 50 + 80 \\cdot 20 = 2\\,600$'],
          ['Trampa: mezclar boletas con pesos en la misma ecuación.', { e: 1 }],
        ], 'Una ecuación cuenta las cosas y la otra cuenta el dinero.'),
        xpHaz('fichas', 'Una papelería vendió 40 cuadernos, unos de 8 mil y otros de 4 mil, por 248 mil. Pon cuántos de cada precio vendió.', { slots: fila('de 8 mil', 'de 4 mil'), fichas: ['22', '18', '20', '31', '9'], meta: ['22', '18'], alto: 96, pista: 'Supón que todos son de 4 mil y mira cuánto falta; cada uno de 8 suma 4 más.' }, '$40 \\cdot 4 = 160$; faltan 88 y $88 \\div 4 = 22$ de 8 mil.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Dos arepas y tres gaseosas valen 13 mil; una arepa y dos gaseosas, 8 mil. Con a el precio de la arepa y g el de la gaseosa, ¿qué sistema sirve?', { letras: ['A', 'B', 'C', 'D'], paras: [['2a + 3g = 13 y a + 2g = 8'], ['2a + 3a = 13 y g + 2g = 8'], ['5(a + g) = 13 y 3(a + g) = 8'], ['2a + 3g = 8 y a + 2g = 13']] }, [
        ['Cada compra da una ecuación: cantidad por precio, igual a su total.', {}],
        ['Esta cruza los totales: cada compra quedó con el de la otra.', { luz: [3], nota: { 3: 'totales cruzados' } }],
        ['Esta junta arepas con arepas y gaseosas con gaseosas: mezcla.', { luz: [1], nota: { 1: 'mezcla' } }],
        ['Esta suma las cantidades como si todo costara lo mismo.', { luz: [2], nota: { 2: 'un solo precio' } }],
        ['Esta respeta cada compra con su total: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
        ['Comprueba con a = 2 y g = 3: dan 13 y 8.', { luz: [0] }, '$4 + 9 = 13, \\; 2 + 6 = 8$'],
      ], 'Una ecuación por compra, cada una con su propio total.'),
      xpHaz('hoja', 'Se compraron 9 cosas entre manillas (m) de 2 mil y llaveros (l) de 1 mil, por 14 mil. Subraya el sistema que sirve.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['m + l = 14 y 2m + l = 9'], ['m + l = 9 y 2m + l = 14'], ['m + 2l = 14 y m + l = 9'], ['3(m + l) = 14 y m + l = 9']], pista: 'Una ecuación cuenta las cosas y la otra el dinero, cada una con su precio.' }, 'Con 5 manillas y 4 llaveros: $10 + 4 = 14$.')],
    cierre: 'Dos pistas a la vez: una ecuación por cada total y la pareja que cumple las dos.',
  });

  xpAmplia('icf-ma-ecuaciones-4', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: mayor y menor',
        xpMira('dibujo', 'Una **desigualdad** no iguala: compara. Dice cuál número es mayor, y eso se ve en la recta.', { dib: recta, v: { a: 3, b: 5, s: '' }, alto: 112 }, [
          ['En «Plantear ecuaciones» un solo valor equilibraba la balanza.', {}],
          ['En la recta, el número mayor siempre queda a la derecha.', { s: 'el 5 está a la derecha del 3' }],
          ['Tres es menor que cinco: el pico del signo apunta al menor.', { s: '3 < 5' }],
          ['Con negativos, menos cinco queda a la izquierda de menos tres.', { a: -5, b: -3, s: '−5 < −3' }],
          ['Por eso menos cinco es menor, aunque el cinco parezca grande.', {}],
        ], 'El mayor queda a la derecha; el pico del signo apunta al menor.'),
        xpHaz('fichas', 'Pon el signo que va entre cada pareja de números.', { slots: fila('−2 ? 1', '0.5 ? 0.25', '−7 ? −9'), fichas: ['<', '>', '>', '='], meta: ['<', '>', '>'], alto: 96, pista: 'Imagina la recta: el que queda más a la derecha es el mayor.' }, '$-2 < 1$, $0.5 > 0.25$ y $-7 > -9$.')],
    ],
    despues: [
      ['Más difícil: redondear hacia arriba',
        xpMira('dibujo', 'Con «como máximo» se redondea hacia abajo. Con «**al menos**», hacia **arriba**.', { dib: ventas, v: { a: 0, n: 0, g: 0, q: '', w: '' }, alto: 190 }, [
          ['Un vendedor gana 12 mil por venta y quiere al menos 150 mil.', { a: 1 }, '$12v \\ge 150$'],
          ['Se divide: da doce y medio.', { n: 12.5, q: '150 ÷ 12 = 12.5' }, '$150 \\div 12 = 12.5$'],
          ['Doce ventas dan 144 mil: no alcanzan.', { n: 12, g: 1, q: 'faltan 6 mil' }, '$12 \\cdot 12 = 144$'],
          ['Necesita trece ventas como mínimo.', { n: 13, g: 0, q: 'pasa de la meta ✓' }, '$12 \\cdot 13 = 156$'],
          ['Redondear a doce es la trampa más común.', { w: '12 no sirve: redondea hacia arriba' }],
        ], '«Al menos» redondea hacia arriba: con menos no alcanza.'),
        xpHaz('fichas', 'Un bus lleva 45 personas. Van 200 al paseo. Pon el resultado de la división y los buses que hacen falta como mínimo.', { slots: fila('división', 'buses'), fichas: ['4.44', '5', '4', '45', '6'], meta: ['4.44', '5'], alto: 96, pista: 'Con cuatro buses, ¿caben todos?' }, '$200 \\div 45 \\approx 4.44$: con 4 quedan 20 por fuera, hacen falta 5.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Para subir a un juego hay que medir **al menos** 120 cm y **menos de** 190 cm. ¿Qué intervalo muestra quién puede subir?', { letras: ['A', 'B', 'C', 'D'], paras: [['120 ≤ h < 190'], ['120 < h ≤ 190'], ['120 ≤ h ≤ 190'], ['h < 120 o h ≥ 190']] }, [
        ['Se traduce cada frase a un signo, borde por borde.', {}],
        ['«Al menos 120» deja entrar al 120. «Menos de 190» no deja entrar al 190.', {}],
        ['Esta cambia los dos bordes: deja fuera a quien mide 120 justos.', { luz: [1], nota: { 1: 'bordes cambiados' } }],
        ['Esta deja subir a quien mide 190 justos.', { luz: [2], nota: { 2: 'sobra el 190' } }],
        ['Esta muestra a los que no pueden subir.', { luz: [3], nota: { 3: 'lo contrario' } }],
        ['Esta respeta los dos bordes: sirve.', { luz: [0], nota: { 0: 'sirve' } }],
      ], 'Decide cada borde por separado: ¿entra o no entra?'),
      xpHaz('hoja', 'Una tarifa es para quienes tienen **más de** 12 años y **como máximo** 17. Subraya el intervalo de la edad e.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['12 ≤ e ≤ 17'], ['12 < e ≤ 17'], ['12 < e < 17'], ['e > 17']], pista: 'Lee cada borde aparte: ¿entra el 12? ¿entra el 17?' }, 'El 12 no entra y el 17 sí.')],
    cierre: 'El mayor va a la derecha, un negativo voltea el signo y cada palabra decide si el borde entra.',
  });
}
;
//#archivo js/explora-icf-ma-8.js
// Preicfes · Matemáticas, mundo 8 «Validar Procedimientos» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Dos conjuntos, uno dentro del otro; p es un punto que se mueve.
  const dentro = (v, K) => K.c(170, 96, 76, 'fa') + K.c(150, 104, 36, 'fg') + K.t(150, 108, v.a, 's') + K.t(206, 50, v.b, 's') + K.f(v.f, K.c(v.x, v.y, 7, 'fF')) + K.t(170, 194, v.t || '', 'ta');
  // Rectángulo de base b y altura h.
  const rec = (v, K) => K.r(170 - v.b * 8, 150 - v.h * 14, v.b * 16, v.h * 14, 'fa', 0) + K.t(170, 168, Math.round(v.b), 's tm') + K.t(162 - v.b * 8, 154 - v.h * 7, Math.round(v.h), 's tm', 'end') + K.t(170, 24, v.t || '', 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Dos conjuntos: los de 10 dentro de los pares (y, después, los cuadrados dentro de los de lados iguales).
  const bastaFalta = (v, K) => {
    const rombo = v.d > 0.5;
    let h = K.c(170, 112, 96, 'fa') + K.c(140, 128, 44, 'fg') + K.t(170, 42, rombo ? '4 lados iguales' : 'pares', 'ta') + K.t(140, 112, rombo ? 'cuadrados' : 'de 10', 's tg');
    h += K.f(v.a, (rombo ? K.r(130, 132, 20, 20, 'fG', 1) : K.c(130, 142, 6, 'fG') + K.t(130, 164, '20', 's')) + VV.flecha(62, 188, 108, 160, 'la gr', { fluye: true }) + VV.chip(36, 197, 'basta', 'fa'));
    h += K.f(v.b, (rombo ? K.p([[308, 42], [299, 57], [317, 57]], 'fk') : K.c(308, 50, 6, 'fk') + K.t(308, 72, '7', 's')) + K.t(308, 32, '✗', 'b tf') + VV.chip(290, 197, 'hace falta', 'fc'));
    h += K.f(v.c, rombo ? K.p([[216, 82], [227, 96], [216, 110], [205, 96]], 'fF') : K.c(216, 96, 6, 'fF') + K.t(229, 101, '6', 's tf', 'start'));
    return h + K.f(v.e, K.arc(216, 96, 20, 0, 360, 'lf d') + K.t(212, 68, 'contraejemplo', 's tf'));
  };
  // El 12 % de 500 en una cuadrícula de 100: cada casilla vale 5.
  const dosCaminos = (v, K) => {
    let g = K.t(90, 22, '500 en 100 casillas', 's tm');
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) g += K.r(20 + 14 * i, 36 + 14 * j, 13, 13, i === 0 && j < Math.round(v.n) ? 'fa' : i === 1 && j < Math.round(v.m) ? 'fg' : 'fc', 2);
    let h = K.f(v.g, g) + K.f(lim(v.n / 10), K.t(252, 60, '10 % = 50', 'b ta')) + K.f(lim(v.m / 2), K.t(252, 92, '2 % = 10', 'b tg'));
    h += K.f(v.s, K.pl([[19, 35], [48, 35], [48, 64], [34, 64], [34, 176], [19, 176], [19, 35]], 'la gr') + K.t(252, 128, '50 + 10 = 60', 'b to'));
    return h + K.f(v.o, VV.flecha(252, 150, 252, 136, 'lf', { fluye: true }) + K.t(252, 170, '500 · 0.12 = 60', 'b tf') + K.t(252, 194, 'dos caminos, mismo 60', 's'));
  };
  // Un «todos» que cae con el 9: los primos solo forman una fila; el 9 se arma en cuadrado.
  const nueve = (v, K) => {
    let h = K.f(v.a, K.r(46, 10, 248, 30, 'fc', 8) + K.t(170, 30, '«todos los impares son primos»')) + K.f(v.x, K.l(60, 25, 280, 25, 'lf'));
    h += K.f(v.a, K.t(30, 71, '3', 'b ta') + K.t(30, 101, '5', 'b ta') + K.t(30, v.s > 0.5 ? 145 : 135, '9', 'b ta'));
    const fila2 = (n, y) => Array.from({ length: n }, (_, i) => `<g class="xv-flota" style="--xd:${-i * 0.25}s">` + K.c(60 + 16 * i, y, 5.5, 'fa') + '</g>').join('') + K.t(300, y + 6, '✓', 'b to');
    h += K.f(v.b, fila2(3, 66)) + K.f(v.c, fila2(5, 96));
    let q = '';
    for (let i = 0; i < 9; i++) q += K.c(60 + 16 * i + (16 * (i % 3) - 16 * i) * v.s, 130 + (16 * Math.floor(i / 3) - 6) * v.s, 5.5, v.s > 0.5 ? 'ff' : 'fa');
    h += K.f(lim(v.s * 4), q) + K.f(lim(2 * v.s - 1), K.t(120, 145, '3 · 3', 'b tf', 'start') + K.t(300, 146, '✗', 'b tf'));
    return h + K.f(v.x, K.t(170, 192, 'falsa: bastó el 9', 'b tf'));
  };
  // El número pasa por dos pruebas: la condición (arriba) y la conclusión sobre su cuadrado (abajo).
  const dosPruebas = (v, K) => {
    const X = x => 40 + 65 * x, S = s => 40 + 26 * s, x = v.x, s = x * x, izq = S(s) < X(x);
    let h = K.f(v.z, K.r(170, 62, 142, 16, 'fa', 3) + K.r(170, 142, 142, 16, 'fg', 3) + K.t(170, 34, 'número: mayor que 2', 'ta') + K.t(170, 192, 'cuadrado: mayor que 5', 'tg'));
    h += K.l(30, 70, 316, 70, 'lm') + K.l(30, 150, 316, 150, 'lm');
    for (let i = 0; i <= 4; i++) h += K.l(X(i), 65, X(i), 75, 'lm') + K.t(X(i), 96, i, 's tm');
    for (const i of [0, 5, 10]) h += K.l(S(i), 145, S(i), 155, 'lm') + K.t(S(i), 172, i, 's tm');
    h += K.f(v.e, K.r(170, 62, 15.3, 16, 'fF', 2)) + K.f(v.p, VV.flecha(X(x), 104, S(s), 139, 'la', { fluye: true }) + VV.punto(X(x), 70, 'fA', 6) + VV.punto(S(s), 150, 'fG', 6) +
      K.t(X(x), 56, Math.round(x * 10) / 10, 'b ta') + K.t(S(s) + (izq ? -11 : 11), 136, Math.round(s * 100) / 100, 'b tg', izq ? 'end' : 'start'));
    const dice = v.q.includes('contra') && !(x > 2) ? '' : v.q;   // aún no pasa de 2
    return h + K.t(170, 218, dice, v.q.includes('contra') ? 'b tf' : '') + K.f(v.e, K.t(170, 240, 'mira decimales, cero y negativos', 's tf'));
  };
  // Pares dibujados por parejas: con letras se juntan en 2(a + b); abajo, grupos de 3 y de 4.
  const siempre = (v, K) => {
    let h = '';
    const par = (x, tono) => K.c(x, 38, 6, tono) + K.c(x, 54, 6, tono);
    h += K.f(v.n, K.t(112, 20, '4 + 6 = 10') + par(60, 'fa') + par(76, 'fa') + [134, 150, 166].map(x => par(x - 40 * v.j, 'fg')).join(''));
    h += K.f(v.l, v.j < 0.5 ? K.t(68, 80, '2a', 'b ta') + K.t(150 - 40 * v.j, 80, '2b', 'b tg') : K.t(93, 80, '2(a + b)', 'b'));
    h += K.f(v.j, VV.chip(252, 46, 'siempre par', 'fo')) + K.l(16, 92, 324, 92, 'ls');
    let tres = K.t(42, 126, '5 · 3', 'b');
    for (let c = 0; c < 5; c++) tres += K.r(76 + 20 * c - 8, 100, 16, 47, 'fn d', 8) + [0, 1, 2].map(r => K.c(76 + 20 * c, 108 + 15.5 * r, 5, 'fa')).join('');
    h += K.f(v.t, tres + VV.chip(250, 123, 'siempre de 3', 'fo'));
    const cuatro = (y, n, rot) => {
      let s = K.t(80, y + 5, rot, '', 'end');
      for (let i = 0; i < n; i++) s += K.c(100 + 14 * i + 10 * Math.floor(i / 4), y, 5.5, i >= 8 ? 'fF' : 'fg');
      return s + K.r(92, y - 10, 58, 20, 'fn d', 10) + K.r(158, y - 10, 58, 20, 'fn d', 10);
    };
    return h + K.f(v.w, K.t(170, 161, 'impar + 3: ¿múltiplo de 4?', 's tf') + cuatro(180, 8, '5 + 3') + K.t(296, 186, '✓', 'b to') + cuatro(208, 10, '7 + 3') + K.t(296, 214, '✗', 'b tf') + VV.chip(170, 235, 'a veces', 'ff'));
  };
  // La información alcanza o no: litros de un tanque de 6 cubos; el color y el precio no cambian nada.
  const tanque = (v, K) => {
    const rojo = v.r > 0.5, caro = v.p > 0.5;
    let h = K.caja([140, 180], 40, 3, 2, 1, rojo ? 'ff' : 'fo') + K.f(v.q, K.t(170, 20, '¿cuántos litros le caben?', 'b ta'));
    h += VV.chip(282, 50, rojo ? 'color: rojo' : 'color: verde', 'fc') + VV.chip(72, 50, caro ? 'costó 1.8 millones' : 'costó 900 mil', 'fc');
    h += K.f(v.r, K.l(232, 50, 332, 50, 'lf')) + K.f(v.p, K.l(14, 50, 130, 50, 'lf'));
    h += K.f(v.m, K.t(200, 180, '3 m', 's ta', 'start') + K.t(94, 183, '2 m', 's ta', 'end') + K.t(252, 117, '1 m', 's ta', 'start') + K.t(170, 212, '6 cubos de 1 m³ = 6 000 L', 'ta'));
    return h + K.f(v.e, K.pl([[71, 148], [140, 180], [244, 132], [244, 92]], 'la gr') + VV.punto(244, 132, 'fA', 4));
  };
  // Cada dato deja candidatos; juntos queda uno solo.
  const candidatos = (v, K) => {
    const X = i => 38 + 18 * i;
    const fila2 = (y, rot, sirve, tono, on, nota, cls) => {
      let s = K.t(38, y - 8, rot, 's tm', 'start') + K.t(306, y - 8, nota, `s ${cls}`, 'end');
      for (let i = 0; i < 15; i++) s += K.r(X(i), y, 16, 20, sirve(i + 1) ? tono : 'fc', 3) + K.t(X(i) + 8, y + 14, i + 1, 's');
      return K.f(on, s);
    };
    const nota = 'no alcanza';   // cada dato, por separado
    let h = K.t(170, 20, '¿cuánto vale n?', 'b');
    h += fila2(52, 'dato 1: n menor que 8', n => n < 8, 'fa', v.a, nota, 'tf') + fila2(104, 'dato 2: n múltiplo de 5', n => n % 5 === 0, 'fg', v.b, nota, 'tf');
    h += fila2(152, 'los dos a la vez', n => n === 5, 'fo', v.c, '', 'to');
    for (const y of [52, 104, 152]) h += K.f(v.c, K.pl([[X(4) - 2, y - 2], [X(4) + 18, y - 2], [X(4) + 18, y + 22], [X(4) - 2, y + 22], [X(4) - 2, y - 2]], 'lo gr'));
    h += K.f(v.e, K.l(16, 82, 324, 82, 'lf d'));
    return h + (v.e > 0.5 ? K.t(170, 194, 'el 2 se prueba sin mirar el 1', 'tf') : K.f(v.d, K.t(170, 194, 'juntos alcanzan: n = 5 ✓', 'to')));
  };

  xpLec('icf-ma-argumenta-1', [
    ['Si… entonces',
      xpMira('dibujo', 'Empecemos por la idea: «si es de 6, es par» pone un conjunto **dentro** de otro.', { dib: dentro, v: { a: 'de 6', b: 'pares', f: 0, x: 150, y: 120, t: '' }, alto: 202 }, [
        ['Todos los múltiplos de 6 están entre los pares.', {}],
        ['El 18 está adentro: es de 6 y es par.', { f: 1, t: '18' }],
        ['El 8 es par y no es de 6: la frase no va al revés.', { x: 214, y: 110, t: '8' }],
        ['El 7 no es par: tampoco puede ser de 6.', { x: 290, y: 60, t: '7' }],
        ['Si no es par, no es de 6: eso sí vale.', {}],
      ], 'Vale de ida; y de vuelta solo si se niegan las dos.'),
      xpHaz('hoja', '«Si llueve, el piso se moja». El piso está seco. Subraya lo que se concluye.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Llovió.'], ['No llovió.'], ['No se sabe.']], pista: 'Si hubiera llovido, ¿cómo estaría el piso?' }, 'Al negar lo segundo se niega lo primero.')],
    ['Basta o hace falta',
      xpMira('dibujo', 'Segunda idea: una condición puede **bastar** o solo **hacer falta**.', { dib: bastaFalta, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 214 }, [
        ['Todo el que es de 10 es par: basta.', { a: 1 }],
        ['Sin ser par no se puede ser de 10.', { b: 1 }],
        ['Pero el 6 es par y no es de 10: solo hace falta.', { c: 1 }],
        ['El rombo tiene 4 lados iguales y no es cuadrado.', { d: 1 }],
        ['Busca un caso que cumpla lo primero y falle lo segundo.', { e: 1 }],
      ], 'Basta: con eso alcanza. Hace falta: sin eso no se puede.'),
      xpHaz('hoja', 'Pon al margen qué es, para que un triángulo sea **equilátero**.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['basta', 'hace falta'], meta: [1, 0], paras: [['Tener dos ángulos iguales'], ['Tener tres ángulos de 60°']], pista: 'Alguna no va ahí: ¿un isósceles siempre es equilátero?' }, 'Dos iguales no alcanzan; tres de 60°, sí.')],
    ['Paso a paso',
      xpMira('dibujo', 'Tercera idea: un procedimiento vale si **cada paso** se justifica.', { dib: dosCaminos, v: { g: 0, n: 0, m: 0, s: 0, o: 0 }, alto: 206 }, [
        ['Se quiere el 12 % de 500.', { g: 1 }],
        ['El 10 % es la décima parte: cincuenta.', { n: 10 }, '$500 \\div 10 = 50$'],
        ['El 2 % son dos veces el 1 %: diez.', { m: 2 }, '$2 \\cdot 5 = 10$'],
        ['Al juntarlos se obtiene sesenta.', { s: 1 }, '$50 + 10 = 60$'],
        ['Otro camino también vale: 500 por 0.12.', { o: 1 }, '$500 \\cdot 0.12 = 60$'],
      ], 'Dos caminos distintos valen si cada paso es cierto.'),
      xpHaz('hoja', 'Para hallar el 15 % de 80, subraya el procedimiento **equivocado**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['80 por 0.15'], ['10 % más la mitad de ese 10 %'], ['80 entre 15']], pista: 'Calcula los tres: dos dan lo mismo.' }, 'Los dos primeros dan 12; el otro, 5.33.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Si un número es de 9, es de 3». Luis dice: «21 es de 3; entonces es de 9». Subraya el error.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['21 no es de 3.'], ['Usó la frase al revés.'], ['La frase es falsa.']], pista: 'Mira en qué dirección la usó.' }, 'Ser de 3 no basta para ser de 9.')],
  ], 'Dirección, condición y cada paso con su razón.');

  xpLec('icf-ma-argumenta-2', [
    ['Uno basta',
      xpMira('dibujo', 'Empecemos por la idea: un «todos» cae con **un solo** caso.', { dib: nueve, v: { a: 0, b: 0, c: 0, s: 0, x: 0 }, alto: 206 }, [
        ['La frase habla de todos los impares.', { a: 1 }],
        ['El tres la cumple.', { b: 1 }],
        ['El cinco también la cumple.', { c: 1 }],
        ['El nueve es 3 por 3: no es primo.', { s: 1 }],
        ['Con uno solo, la frase ya es falsa.', { x: 1 }],
      ], 'Mil a favor no la prueban; uno en contra la tumba.'),
      xpHaz('hoja', '«Todo múltiplo de 4 es múltiplo de 8». Subraya el que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['16'], ['20'], ['10']], pista: 'Debe ser de 4 y no ser de 8.' }, '20 es de 4 y no de 8; 10 ni siquiera es de 4.')],
    ['Cumplir y fallar',
      xpMira('dibujo', 'Segunda idea: el contraejemplo **cumple** la condición y **falla** la conclusión.', { dib: dosPruebas, v: { z: 0, p: 0, x: 3, e: 0, q: '' }, alto: 248 }, [
        ['Condición: mayor que 2. Conclusión: cuadrado mayor que 5.', { z: 1 }],
        ['El tres cumple las dos: no la tumba.', { p: 1, q: 'cumple las dos: no la tumba' }],
        ['El uno no cumple la condición: no cuenta.', { x: 1, q: 'no cumple la condición: no cuenta' }],
        ['El 2.1 cumple la condición y falla la conclusión.', { x: 2.1, q: '¡contraejemplo!' }],
        ['Los decimales, el cero y los negativos suelen tumbar.', { e: 1 }],
      ], 'Cumple la primera parte y falla la segunda.'),
      xpHaz('hoja', '«Si sumo dos números, el resultado es mayor que el primero». Subraya la pareja que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['2 y 9'], ['10 y 1'], ['4 y 0']], pista: 'Busca una suma que no pase del primero.' }, '$4 + 0 = 4$, que no es mayor que 4.')],
    ['Siempre o a veces',
      xpMira('dibujo', 'Tercera idea: para decir **siempre** hace falta una razón general.', { dib: siempre, v: { n: 0, l: 0, j: 0, t: 0, w: 0 }, alto: 250 }, [
        ['Probar con dos pares no basta.', { n: 1 }],
        ['Se escriben con letras: valen por todos.', { l: 1 }],
        ['Es dos veces algo: siempre es par.', { j: 1 }],
        ['Multiplicar por 3 siempre da de 3.', { t: 1 }],
        ['Cinco más tres es ocho; siete más tres es diez, que no es múltiplo de 4.', { w: 1 }],
      ], 'Razón general: siempre. Un caso que falla: a veces.'),
      xpHaz('hoja', 'Pon al margen si ocurre siempre o a veces, con n entero.', { modo: 'margen', letras: ['A', 'B'], rotulos: ['a veces', 'siempre'], meta: [1, 0], paras: [['n + n es par'], ['n · n es par']], pista: 'Alguna no va ahí: prueba con 3.' }, '$2n$ siempre es par; $3 \\cdot 3 = 9$ no.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Cuando el perímetro aumenta, el área aumenta». Subraya el cambio que la tumba.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['De 4 por 4 a 5 por 5'], ['De 4 por 4 a 9 por 1'], ['De 2 por 3 a 2 por 6']], pista: 'Calcula perímetro y área antes y después.' }, 'El perímetro pasa de 16 a 20 y el área, de 16 a 9.')],
  ], 'Uno tumba, cumple y falla, y «siempre» pide razón.');

  xpLec('icf-ma-argumenta-3', [
    ['¿Una sola respuesta?',
      xpMira('dibujo', 'Empecemos por la idea: la información **alcanza** si solo hay una respuesta.', { dib: rec, v: { b: 6, h: 4, t: '' }, alto: 180 }, [
        ['Se sabe que el perímetro es 20. ¿Cuál es el área?', { t: 'perímetro 20' }],
        ['Puede ser 6 por 4: área 24.', { t: 'área 24' }, '$6 \\cdot 4 = 24$'],
        ['También 8 por 2: área 16.', { b: 8, h: 2, t: 'área 16' }, '$8 \\cdot 2 = 16$'],
        ['Dos respuestas: no alcanza.', { t: 'no alcanza' }],
        ['Si además es cuadrado, solo queda 5 por 5.', { b: 5, h: 5, t: 'área 25' }, '$20 \\div 4 = 5$'],
      ], 'Dos respuestas posibles: no alcanza.'),
      xpHaz('hoja', '¿Alcanza para saber el precio de un lápiz? Subraya el dato que **sí**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['Dos lápices y un borrador valen 7'], ['Un lápiz vale menos que un borrador'], ['Cinco lápices valen 10']], pista: 'Busca el que deja un solo precio.' }, '$10 \\div 5 = 2$.')],
    ['Lo que sobra',
      xpMira('dibujo', 'Segunda idea: un dato **sobra** si la respuesta no cambia al cambiarlo.', { dib: tanque, v: { q: 0, m: 0, r: 0, p: 0, e: 0 }, alto: 222 }, [
        ['Lo que se pide son los litros.', { q: 1 }],
        ['Las medidas hacen falta.', { m: 1 }],
        ['Si fuera rojo le cabría lo mismo.', { r: 1 }],
        ['Y si costara el doble, también.', { p: 1 }],
        ['Primero la pregunta, después los datos.', { e: 1 }],
      ], 'Cambia el dato: si la respuesta no cambia, sobra.'),
      xpHaz('hoja', 'Se pide la edad promedio de 3 hermanos. **Tacha** lo que sobra.', { modo: 'tacha', letras: ['A', 'B', 'C'], meta: [1], paras: [['Sus edades suman 45'], ['Viven en Pasto'], ['Son tres']], pista: 'Cambia cada dato y mira si cambia el promedio.' }, '$45 \\div 3 = 15$, vivan donde vivan.')],
    ['Solos o juntos',
      xpMira('dibujo', 'Tercera idea: prueba cada dato **por separado** y luego **juntos**.', { dib: candidatos, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
        ['Con el primero puede ser 1, 2, 3…', { a: 1 }],
        ['Con el segundo, 5, 10, 15…', { b: 1 }],
        ['Con los dos, solo el 5.', { c: 1 }],
        ['Juntos, los dos datos alcanzan.', { d: 1 }],
        ['No uses el dato 1 cuando pruebas el 2.', { e: 1 }],
      ], 'Uno, el otro y los dos: en ese orden.'),
      xpHaz('hoja', '¿Es x mayor que y? Dato 1: x + 2 = y. Dato 2: x es par. Subraya lo correcto.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Basta el dato 1.'], ['Basta el dato 2.'], ['Hacen falta los dos.']], pista: 'Con el primero, ¿quién es mayor?' }, 'Si $y = x + 2$, y es mayor: se responde que no.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', '«Entre Ana y Beto recogieron 30 tapas; Ana recogió más». Subraya lo que se puede afirmar.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Ana recogió 20.'], ['Ana recogió más de 15.'], ['Beto recogió 14.']], pista: 'Busca lo que vale en todos los casos posibles.' }, 'Con 16 y 14 o con 29 y 1, Ana siempre pasa de 15.')],
  ], 'Una respuesta, lo que sobra y cada dato por separado.');
}
;
//#archivo js/explora-icf-ma-8-pasos.js
// Preicfes · Matemáticas, mundo 8 «Validar Procedimientos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es una
// afirmación y una razón hasta los «Sí, porque…» del examen, los contraejemplos y el dato que falta.
{
  // Ocho personas; las primeras g llevan gafas; x marca a la que rompe el «todos».
  const salon = (v, K) => {
    let h = '';
    for (let i = 0; i < 8; i++) {
      const x = 40 + i * 37;
      h += K.c(x, 80, 14, 'fc');
      if (i < Math.round(v.g)) h += K.c(x - 6, 78, 5, 'fa') + K.c(x + 6, 78, 5, 'fa') + K.l(x - 1, 78, x + 1, 78, 'lm');
      if (v.x && i === 7) h += K.arc(x, 80, 20, 0, 360, 'lo gr');
    }
    return h + K.t(170, 134, v.t || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // Afirmaciones que se revisan: una se apoya con una razón y la otra cae con un caso.
  const revisa = (v, K) => {
    const bien = v.p > 0.5, mal = v.x > 0.5;
    const tarjeta2 = (y, frase, si, cls, marca, tcls) => K.r(16, y, 240, 28, 'fc', 8) + K.t(136, y + 19, frase) + K.c(292, y + 14, 14, si ? cls : 'fc') + K.t(292, y + 19, si ? marca : '¿?', si ? tcls : 'tm');
    let h = K.f(v.e, VV.chip(170, 18, 'x = 8 → 8 + 3 = 11 ✓', 'fc'));
    h += K.f(v.a, tarjeta2(38, '«15 es múltiplo de 5»', bien, 'fo', 'V', 'b to'));
    let p = K.t(170, 108, '3 grupos de 5: 15 = 5 · 3', 's ta');
    for (let g = 0; g < 3; g++) p += K.r(31 + 100 * g, 73, 78, 20, 'fn d', 10);
    for (let i = 0; i < 15; i++) p += K.f(lim(v.r * 15 - i), K.c(40 + 100 * Math.floor(i / 5) + 15 * (i % 5), 83, 5.5, 'fa'));
    h += K.f(v.r, p) + K.f(v.b, tarjeta2(118, '«todo par termina en 2»', mal, 'ff', 'F', 'b tf')) + K.f(v.x, K.l(46, 133, 226, 133, 'lf'));
    let pares = K.t(170, 205, '14 es par y termina en 4', 's tf');
    for (let i = 0; i < 7; i++) pares += K.c(41 + 43 * i, 170, 14, i === 6 ? 'ff' : 'fc') + K.t(41 + 43 * i, 175, 2 * i + 2, 's');
    h += K.f(v.x, pares + K.arc(299, 170, 19, 0, 360, 'lf gr'));
    return h + K.f(v.f, VV.chip(90, 232, 'afirmación', 'fa') + VV.flecha(144, 232, 222, 232, 'la gr', { fluye: true }) + VV.chip(256, 232, 'razón', 'fg'));
  };
  // «Subió 20 % y bajó 20 %»: las barras muestran que el segundo 20 % es más grande.
  const subeBaja = (v, K) => {
    const alto = 100 + 20 * v.c, queda = 120 - 24 * v.d;
    let h = K.f(v.a, K.t(170, 20, '«+20 % y −20 %: queda igual»')) + K.f(v.x, K.l(62, 15, 278, 15, 'lf')) + K.f(v.b, K.t(170, 44, '¿ +20 − 20 = 0 ?', 's tg'));
    h += K.l(46, 200, 300, 200, 'lm');
    h += K.f(lim(v.c * 3), K.r(60, 90, 50, 110, 'fa', 4) + K.t(85, 190, '100', 's') + K.t(85, 217, 'antes', 's tm') +
      K.r(150, 90, 50, 110, 'fa', 4) + K.r(150, 200 - 1.1 * alto, 50, 1.1 * (alto - 100), 'fg', 2) + K.t(175, 190, Math.round(alto), 's') + K.t(175, 217, 'sube 20 %', 's tm') +
      K.t(206, 83, `+${Math.round(alto - 100)}`, 's tg', 'start'));
    h += K.f(lim(v.d * 3), K.r(240, 200 - 1.1 * queda, 50, 1.1 * queda, 'fa', 4) + K.r(240, 68, 50, 1.1 * (120 - queda), 'ff d', 2) + K.t(265, 190, Math.round(queda), 's') +
      K.t(265, 217, 'baja 20 %', 's tm') + K.t(296, 80, `−${Math.round(120 - queda)}`, 's tf', 'start'));
    h += K.f(v.e, K.l(52, 90, 296, 90, 'lo d') + K.t(46, 94, '100', 's to', 'end'));
    return h + K.t(170, 240, v.q, 'tf');
  };
  // Si a > b, ¿a² > b²? Los cuadrados de lado |a| y |b| muestran quién tiene más área.
  const areas = (v, K) => {
    const X = n => 140 + 28 * n, la = Math.abs(v.a) * 18, lb = Math.abs(v.b) * 18, mayor = v.a * v.a > v.b * v.b, num = x => String(Math.round(x)).replace('-', '−');
    let h = K.f(v.c, K.t(170, 18, '«si a > b, entonces a² > b²»'.replace(/>/g, '&gt;'))) + K.f(v.k, K.l(66, 13, 274, 13, 'lf'));
    let r = K.l(22, 64, 318, 64, 'lm');
    for (let i = -4; i <= 6; i++) r += K.l(X(i), 60, X(i), 68, 'lm') + K.t(X(i), 85, num(i), 's tm');
    r += VV.punto(X(v.a), 64, 'fA', 6) + K.c(X(v.b), 64, 6, 'fG') + K.t(X(v.a), 49, 'a', 's ta') + K.t(X(v.b), 49, 'b', 's tg');
    r += K.r(50, 200 - la, la, la, 'fa', 3) + K.r(210, 200 - lb, lb, lb, 'fg', 3) + K.t(90, 219, `a² = ${Math.round(v.a * v.a)}`, 'ta') + K.t(240, 219, `b² = ${Math.round(v.b * v.b)}`, 'tg') +
      K.t(175, 165, mayor ? '&gt;' : '&lt;', mayor ? 'B to' : 'B tf');
    h += K.f(v.s, r) + K.f(v.f, K.t(170, 35, 'con a y b positivos: sí ✓', 's to'));
    return h + K.t(170, 240, v.q.replace(/>/g, '&gt;').replace(/</g, '&lt;'), v.q.includes('<') || v.q.includes('falsa') ? 'tf' : 'to');
  };
  // Una pregunta y sus datos: sin el precio no hay respuesta.
  const cuadernos = (v, K) => {
    const c = v.c > 0.5, p = v.p > 0.5;
    let h = K.f(v.e, VV.chip(86, 18, c ? 'dato: 4 cuadernos' : 'pista 1', 'fa') + VV.chip(252, 18, p ? 'dato: 3 mil cada uno' : 'pista 2', 'fg'));
    h += K.f(v.a, K.t(170, 56, '¿cuánto pagó Sara?', 'b'));
    for (let i = 0; i < 4; i++) {
      const x = 48 + 68 * i;
      h += K.f(lim(v.c * 4 - i), `<g class="xv-flota" style="--xd:${-i * 0.5}s">` + K.r(x, 74, 40, 50, 'fa', 5) + K.l(x + 8, 74, x + 8, 124, 'la') + K.l(x + 16, 88, x + 32, 88, 'lm') + K.l(x + 16, 98, x + 32, 98, 'lm') + '</g>');
      h += K.f(v.t, VV.chip(x + 20, 144, p ? '3 mil' : '?', p ? 'fg' : 'ff'));
    }
    const texto = p ? '4 · 3 = 12 mil' : v.t > 0.5 ? 'falta el precio' : '?';
    return h + K.f(v.a, K.r(70, 172, 200, 32, p ? 'fo' : 'fc', 10) + K.t(170, 193, texto, p ? 'to' : v.t > 0.5 ? 'tf' : 'tm')) + K.f(v.p, VV.flecha(170, 158, 170, 171, 'lg', { fluye: true }));
  };
  // La cuarta nota: el promedio por cuatro da el total y de ahí sale la que falta.
  const notas = (v, K) => {
    let h = K.l(24, 26, 50, 26, 'lo d') + K.t(56, 30, 'promedio 3.5', 's to', 'start'), c = '';
    [3, 4, 3].forEach((n, i) => { c += K.r(30 + 52 * i, 180 - 24 * n, 34, 24 * n, 'fa', 4) + K.t(47 + 52 * i, 171, n, 'b') + K.t(47 + 52 * i, 198, `${i + 1}ª`, 's tm'); });
    const f = v.f;
    // El hueco no va a escala: no delata la cuarta nota.
    c += K.r(186, 124 - 40 * f, 34, 56 + 40 * f, 'fn d', 4) + K.t(203, 198, '4ª', 's tm') + (f > 0.02 ? K.r(186, 180 - 96 * f, 34, 96 * f, 'fg', 4) : '') +
      (f > 0.5 ? K.t(203, 171, Math.round(4 * f), 'b tg') : K.t(203, 157, '?', 'b'));
    h = K.f(v.a, h + c + K.l(22, 96, 232, 96, 'lo d'));
    h += K.f(v.t, K.r(266, 54, 34, 126, 'fn d', 3) + K.t(283, 44, '14 puntos', 's') + K.t(283, 198, 'total', 's tm'));
    h += K.f(v.k, K.r(266, 153, 34, 27, 'fa', 2) + K.r(266, 117, 34, 36, 'fa', 2) + K.r(266, 90, 34, 27, 'fa', 2) + K.t(283, 141, '10', 'b'));
    h += K.f(v.f, K.r(266, 54, 34, 36, 'fg', 2) + K.t(283, 78, '4', 'b tg') + K.t(170, 224, '14 − 10 = 4', 'b tg'));
    return h + K.f(v.e, VV.chip(170, 240, 'antes de pedirlo, calcúlalo', 'fo'));
  };

  // ── Figuras de «Así lo pregunta el examen» (escena hoja): los datos del enunciado; n resalta el dato de cada momento.
  // Lección 1, muestra: tres camisetas de 20 mil y la oferta de 50 mil; luego lo ahorrado sobre la base buena o la mala.
  const camiseta = (K, x, y, cls) => K.p([[x - 18, y], [x - 7, y - 6], [x + 7, y - 6], [x + 18, y], [x + 13, y + 10], [x + 10, y + 8], [x + 10, y + 34], [x - 10, y + 34], [x - 10, y + 8], [x - 13, y + 10]], cls);
  const camisetasExamen = (K, n) => {
    let h = '';
    [44, 104, 164].forEach(x => { h += camiseta(K, x, 20, 'fa') + K.t(x, 72, '20 mil', 's tm'); });
    h += K.r(206, 14, 122, 50, 'fc', 8) + K.t(267, 34, 'las 3 por', 's tm') + K.t(267, 54, '50 mil', 'b ta');
    const U = 3.4, bar = (y, q, cls, et) => K.r(20, y, q * U, 16, cls, 3) + K.t(28 + 60 * U, y + 12, et, 's', 'start');
    if (n >= 1) h += bar(88, 60, 'fn', 'sin oferta: 60') + bar(112, 50, 'fg', 'con oferta: 50') + K.r(20 + 50 * U, 112, 10 * U, 16, 'fo', 3) + K.t(20, 148, 'ahorro: 10', 's to', 'start');
    if (n === 2) h += K.t(330, 146, '10 ÷ 50: base mala', 's tf', 'end');
    if (n === 3) h += K.t(330, 146, '10 ÷ 60 ≈ 16.7 %', 'b to', 'end');
    return h;
  };
  // Lección 1, «Tu turno»: cinco partidos, dos ganados.
  const partidosExamen = K => {
    let h = K.t(170, 22, 'de cada 5 partidos', 's tm');
    for (let i = 0; i < 5; i++) { const x = 70 + i * 50, g = i < 2; h += K.c(x, 62, 18, g ? 'fa' : 'fn') + K.t(x, 67, g ? 'G' : '', 'b'); }
    return h + K.t(170, 106, 'G: ganado', 's tm');
  };
  // Lección 2, muestra: los números del 1 al 14 con los primos en color; la suma de la pareja en filas de dos (par si no sobra).
  const PRI = [2, 3, 5, 7, 11, 13];
  const primosExamen = (K, n) => {
    const X = k => 20 + (k - 1) * 23, par = { 1: [3, 5], 2: [4, 9], 3: [2, 7] }[n] || [];
    let h = '';
    for (let k = 1; k <= 14; k++) {
      const en = par.includes(k), cls = en ? (n === 2 ? 'ff' : 'fo') : PRI.includes(k) ? 'fa' : 'fn';
      h += K.r(X(k) - 11, 16, 22, 24, cls, 4) + K.t(X(k), 33, k, PRI.includes(k) || en ? 's' : 's tm');
    }
    h += K.r(X(1) - 11, 50, 14, 10, 'fa', 3) + K.t(X(1) + 8, 59, 'primo', 's tm', 'start');
    if (n === 2) return h + K.t(170, 96, '4 y 9 no son primos', 's tf');
    if (n === 1 || n === 3) {
      const s = par[0] + par[1];
      for (let i = 0; i < s; i++) { const sobra = s % 2 && i === s - 1; h += K.c(60 + Math.floor(i / 2) * 22, 84 + (i % 2) * 22, 7, sobra ? 'ff' : 'fg'); }
      h += K.t(180, 92, `${par[0]} + ${par[1]} = ${s}`, 'b', 'start') + K.t(180, 112, s % 2 ? 'sobra uno: impar' : 'en parejas: par', s % 2 ? 's tf' : 's to', 'start');
    }
    return h;
  };
  // Lección 3, muestra: los grados del colegio; el 11 tiene 120 y el 30 % es de todo el colegio.
  const colegioExamen = (K, n) => {
    const G = ['6°', '7°', '8°', '9°', '10°', '11°'], bus = [0.5, 0.2, 0.4, 0.15, 0.35], X = i => 26 + i * 50;
    let h = K.r(20, 8, 300, 26, 'fc', 8) + K.t(170, 26, 'el 30 % de todo el colegio usa bus', 's');
    G.forEach((g, i) => {
      const once = i === 5;
      h += K.r(X(i), 50, 40, 80, once ? (n === 3 ? 'fo' : 'fa') : 'fn', 4) + K.t(X(i) + 20, 148, g, once ? 'b' : 's tm');
      if (n >= 1 && !once) h += K.r(X(i), 130 - 80 * bus[i], 40, 80 * bus[i], 'fg', 3);
    });
    h += K.t(X(5) + 20, 94, '120', 'b');
    if (n >= 1) h += K.t(X(5) + 20, 116, '¿bus?', 's');
    h += K.t(20, 168, 'total del colegio: ?', 's tm', 'start');
    if (n === 2) h += K.t(320, 168, '¿30 % de 120? no se sabe', 's tf', 'end');
    if (n === 3) h += K.t(320, 168, 'falta el % propio de 11°', 's to', 'end');
    return h;
  };
  // Lección 3, «Tu turno»: el terreno triangular con su base de 40 m.
  const terrenoExamen = K => K.p([[60, 120], [280, 120], [200, 30]], 'fa') + K.l(60, 120, 280, 120, 'lm gr') + K.t(170, 140, '40 m', 'b');

  xpAmplia('icf-ma-argumenta-1', {
    conecta: 'icf-ma-ecuaciones-1',
    desde: [
      ['Desde cero: afirmación y razón',
        xpMira('dibujo', 'Antes de validar: una **afirmación** es una frase que puede ser verdadera o falsa, y una **razón** dice por qué.', { dib: revisa, v: { e: 0, a: 0, p: 0, r: 0, b: 0, x: 0, f: 0 }, alto: 248 }, [
          ['En «Plantear ecuaciones» comprobaste un valor llevándolo al enunciado.', { e: 1 }],
          ['Una afirmación se puede revisar: es verdadera o es falsa.', { a: 1 }],
          ['La razón dice por qué: cinco por tres da quince.', { r: 1, p: 1 }],
          ['Esta otra suena bien, pero hay que revisarla.', { b: 1 }],
          ['El 14 es par y termina en cuatro: la afirmación es falsa.', { x: 1 }],
          ['Razonar es mostrar la razón, no solo decir la respuesta.', { f: 1 }],
        ], 'Una afirmación se revisa con una razón o con un caso.'),
        xpHaz('hoja', 'Subraya la afirmación **verdadera**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Todo número que termina en 0 es par.'], ['Todo número de dos cifras es mayor que 50.'], ['Todo múltiplo de 3 es impar.']], pista: 'Prueba cada frase con dos o tres números.' }, 'Terminar en 0 es ser múltiplo de 10, y 10 es par.')],
    ],
    despues: [
      ['Más difícil: la razón que suena bien',
        xpMira('dibujo', 'Un razonamiento puede **sonar** lógico y tener la conclusión falsa. Camila dice:', { dib: subeBaja, v: { a: 0, b: 0, c: 0, d: 0, e: 0, x: 0, q: '' }, alto: 248 }, [
          ['La conclusión: el precio quedó igual.', { a: 1 }],
          ['La razón parece cierta: más veinte y menos veinte se anulan.', { b: 1 }],
          ['Se prueba con un precio: cien sube a ciento veinte.', { c: 1 }, '$100 \\cdot 1.2 = 120$'],
          ['El 20 % que baja se saca de 120, no de 100.', { d: 1 }, '$120 \\cdot 0.8 = 96$'],
          ['Quedó en 96: la conclusión es falsa.', { e: 1, x: 1, q: 'falso: quedó en 96' }],
          ['Prueba con un número antes de creerle a la razón.', { q: 'primero, prueba con un número' }],
        ], 'Antes de aceptar una razón, pruébala con un número.'),
        xpHaz('hoja', 'Dani: «Si duplico el lado de un cuadrado, su área se duplica». Subraya lo que sirve para revisarlo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['Lado 3: área 9. Lado 6: área 36.'], ['Un cuadrado tiene 4 lados iguales.'], ['El doble de 3 es 6.']], pista: 'Busca la que calcula el área antes y después.' }, 'De 9 pasa a 36: se multiplica por 4, no por 2.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Una tienda: «3 camisetas de 20 mil por solo 50 mil: ahorras más del 15 %». ¿Es cierto?', { letras: ['A', 'B', 'C', 'D'], paras: [['Sí, porque se ahorran 10 de 60, más del 15 %.'], ['Sí, porque 50 es menos que 60.'], ['No, porque el descuento es de 10 mil, no de 15.'], ['Sí, porque 10 es el 20 % de 50.']],
        figura: { alto: 156, alt: 'Tres camisetas de 20 mil cada una y el letrero de la oferta: las tres por 50 mil.', dib: camisetasExamen } }, [
        ['Primero tu cuenta: sin oferta son 60 y se ahorran 10.', { fig: 1 }, '$10 \\div 60 \\approx 16.7\\,\\%$'],
        ['Pasa del 15 %: se descartan las que dicen «No».', { tacha: [2], nota: { 2: 'dice No' } }],
        ['Esta es cierta, pero no prueba que pase del 15 %.', { luz: [1], nota: { 1: 'no lo prueba' } }],
        ['Esta saca el porcentaje sobre 50: la base es el precio de antes.', { luz: [3], nota: { 3: 'base mala' }, fig: 2 }],
        ['Esta compara lo ahorrado con lo que costaba: sirve.', { luz: [0], nota: { 0: 'sirve' }, fig: 3 }],
      ], 'Decide Sí o No con tu cuenta y luego elige el «porque» que lo demuestra.'),
      xpHaz('hoja', 'Andrés: «Si gano 2 de cada 5 partidos, gano más de la mitad». Subraya la respuesta correcta.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['Sí, porque 2 de 5 es el 40 %.'], ['No, porque 2 de 5 es el 40 %, menos de la mitad.'], ['No, porque 5 es impar.'], ['Sí, porque gana dos partidos.']],
        figura: { alto: 116, alt: 'Cinco partidos en fila; los dos primeros están marcados como ganados.', dib: partidosExamen }, pista: 'Decide primero Sí o No con tu cuenta; después mira si el «porque» lo demuestra.' }, '$2 \\div 5 = 0.4$, que es menos que 0.5.')],
    cierre: 'Haz tu propia cuenta, decide Sí o No y elige la razón que de verdad lo demuestra.',
  });

  xpAmplia('icf-ma-argumenta-2', {
    conecta: 'icf-ma-argumenta-1',
    desde: [
      ['Desde cero: todos, algunos y ninguno',
        xpMira('dibujo', 'Tres palabras mandan en una afirmación: **todos**, **algunos** y **ninguno**. Mira este salón de ocho.', { dib: salon, v: { g: 0, x: 0, t: '' }, alto: 150 }, [
          ['En la lección anterior viste que una afirmación puede ser verdadera o falsa.', {}],
          ['Si los ocho usan gafas, «todos usan gafas» es verdad.', { g: 8, t: 'todos' }],
          ['Si uno no usa, ya no son todos: esa persona es el contraejemplo.', { g: 7, x: 1, t: 'uno no: ya no son todos' }],
          ['«Algunos usan gafas» se cumple con que haya uno solo.', { g: 1, x: 0, t: 'algunos' }],
          ['«Ninguno usa gafas» cae si aparece uno con gafas.', { t: 'ninguno: falso' }],
        ], 'Un «todos» cae con un solo caso en contra: el contraejemplo.'),
        xpHaz('hoja', '«Todos los meses tienen 30 días o más». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['Enero'], ['Febrero'], ['Abril']], pista: 'Busca un mes que no cumpla la frase.' }, 'Febrero tiene 28 o 29 días.')],
    ],
    despues: [
      ['Más difícil: negativos, ceros y decimales',
        xpMira('dibujo', 'Los contraejemplos difíciles se esconden en los **negativos**, el **cero** y los **decimales**.', { dib: areas, v: { c: 0, s: 0, a: 5, b: 2, k: 0, f: 0, q: '' }, alto: 248 }, [
          ['La frase compara dos números y sus cuadrados.', { c: 1 }],
          ['Con cinco y dos, la frase funciona.', { s: 1, q: '5 > 2 y 25 > 4: se cumple' }],
          ['Con uno y menos tres: uno es mayor, pero su cuadrado es menor.', { a: 1, b: -3, q: '1 > −3, pero 1 < 9' }],
          ['Un solo caso así basta para decir que es falsa.', { k: 1, q: 'la frase es falsa' }],
          ['Con positivos sí es cierta: así se arregla.', { a: 4, b: 3, f: 1, q: '4 > 3 y 16 > 9' }],
        ], 'Si los positivos no la tumban, prueba con negativos, cero o decimales.'),
        xpHaz('hoja', '«Al dividir un número entre 2, el resultado es menor que el número». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['10'], ['−4'], ['3']], pista: 'Prueba con un número negativo.' }, '$-4 \\div 2 = -2$, y $-2$ es mayor que $-4$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Afirmación: «La suma de dos números primos siempre es par». ¿Qué pareja muestra que es **falsa**?', { letras: ['A', 'B', 'C', 'D'], paras: [['3 y 5: suman 8'], ['2 y 7: suman 9'], ['4 y 9: suman 13'], ['7 y 7: suman 14']],
        figura: { alto: 128, alt: 'Los números del 1 al 14 en casillas, con los primos 2, 3, 5, 7, 11 y 13 en color.', dib: primosExamen } }, [
        ['Un contraejemplo cumple la condición y falla la conclusión.', {}],
        ['Estos son primos y suman par: apoyan la frase, no la tumban.', { luz: [0], nota: { 0: 'cumple' }, fig: 1 }],
        ['Esta tampoco: catorce es par.', { luz: [3], nota: { 3: 'cumple' } }],
        ['Suma impar, pero cuatro y nueve no son primos: no cuenta.', { luz: [2], nota: { 2: 'no son primos' }, fig: 2 }],
        ['Dos y siete son primos y suman nueve: la tumba.', { luz: [1], nota: { 1: 'contraejemplo' }, fig: 3 }],
        ['El dos, el único primo par, suele ser la clave.', { luz: [1] }],
      ], 'El contraejemplo debe cumplir la condición: si no, no cuenta.'),
      xpHaz('hoja', 'Afirmación: «Todo número que termina en 4 es múltiplo de 4». Subraya el contraejemplo.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['24'], ['44'], ['14'], ['40']], pista: 'Debe terminar en 4 y no dividirse exacto entre 4.' }, '14 termina en 4 y $14 \\div 4 = 3.5$.')],
    cierre: 'Un contraejemplo cumple la condición y falla la conclusión; búscalo en negativos, el cero y el 2.',
  });

  xpAmplia('icf-ma-argumenta-3', {
    conecta: 'icf-ma-ecuaciones-3',
    desde: [
      ['Desde cero: pregunta y datos',
        xpMira('dibujo', 'Todo problema tiene una **pregunta** (lo que se quiere saber) y unos **datos** (lo que ya se sabe).', { dib: cuadernos, v: { e: 0, a: 0, c: 0, t: 0, p: 0 }, alto: 212 }, [
          ['En «Sistemas» viste que con dos cosas desconocidas hacen falta dos pistas.', { e: 1 }],
          ['La pregunta es lo que se quiere saber.', { a: 1 }],
          ['Los datos son lo que ya se sabe.', { c: 1 }],
          ['Con cuántos cuadernos no basta: falta el precio.', { t: 1 }],
          ['Con los dos datos sale una sola respuesta: doce mil.', { p: 1 }],
        ], 'La información alcanza cuando deja una sola respuesta.'),
        xpHaz('hoja', 'Se quiere el alto de una caja cuyo volumen es 60. Subraya el dato que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['El color de la caja'], ['El área de la base'], ['El peso de la caja']], pista: 'El volumen es el área de la base por el alto.' }, 'Con el área de la base: alto = 60 ÷ base.')],
    ],
    despues: [
      ['Más difícil: el dato escondido',
        xpMira('dibujo', 'A veces el dato no aparece escrito, pero **se puede sacar** de otros. ¿Cuál fue la cuarta nota de Ana?', { dib: notas, v: { a: 0, t: 0, k: 0, f: 0, e: 0 }, alto: 256 }, [
          ['Parece que falta la cuarta nota.', { a: 1 }],
          ['Pero el promedio esconde el total de puntos.', { t: 1 }, '$3.5 \\cdot 4 = 14$'],
          ['Las tres notas conocidas suman diez.', { k: 1 }, '$3 + 4 + 3 = 10$'],
          ['La que falta es cuatro: la información sí alcanza.', { f: 1 }],
          ['Antes de decir «falta un dato», mira si se puede calcular.', { e: 1 }],
        ], 'Un promedio por la cantidad de datos da el total.'),
        xpHaz('hoja', 'Un bus salió a las 7:10 y llegó a las 9:40, siempre a 60 km/h. Subraya lo que **sí** se puede saber.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['La distancia recorrida'], ['El número de pasajeros'], ['El precio del pasaje']], pista: 'Del reloj sale el tiempo; con la velocidad, ¿qué más sale?' }, 'Viajó 2.5 h: $2.5 \\cdot 60 = 150$ km.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'En grado 11 hay 120 estudiantes y el 30 % de **todo** el colegio usa bus. ¿Qué dato falta para saber cuántos de 11 usan bus?', { letras: ['A', 'B', 'C', 'D'], paras: [['El total de estudiantes del colegio.'], ['El porcentaje de los de 11 que usa bus.'], ['Cuántos buses tiene el colegio.'], ['Ninguno: son 36.']],
        figura: { alto: 178, alt: 'Los grados del colegio de sexto a once; once tiene 120 estudiantes. Arriba: el 30 % de todo el colegio usa bus. El total del colegio no se sabe.', dib: colegioExamen } }, [
        ['Primero, qué se pregunta: los de once que usan bus.', {}],
        ['El 30 % es de todo el colegio, no de once.', { fig: 1 }],
        ['Esta aplica ese 30 % a once: supone lo que no se sabe.', { luz: [3], nota: { 3: 'supone' }, fig: 2 }],
        ['Con el total del colegio solo se sabe cuántos usan bus en todo.', { luz: [0], nota: { 0: 'no basta' }, fig: 1 }],
        ['Los buses no dicen quién los usa.', { luz: [2], nota: { 2: 'sobra' } }],
        ['El porcentaje propio de once sí da una sola respuesta.', { luz: [1], nota: { 1: 'falta este' }, fig: 3 }],
      ], 'El dato que falta es el que deja una sola respuesta a lo que se pregunta.'),
      xpHaz('hoja', 'Se quiere el área de un terreno triangular y se sabe que su base mide 40 m. Subraya el dato que **falta**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [1], paras: [['El perímetro del terreno.'], ['La altura sobre esa base.'], ['El precio del metro cuadrado.'], ['Ninguno: el área es 20 m².']],
        figura: { alto: 150, alt: 'Un terreno triangular con la base marcada: 40 m.', dib: terrenoExamen }, pista: 'El área de un triángulo es base por altura entre dos.' }, 'Con la altura h: área $= 40 \\cdot h \\div 2$.')],
    cierre: 'Lee la pregunta, saca lo que se puede calcular y pide solo el dato que deja una respuesta.',
  });
}
;
//#archivo js/explora-icf-ma-9.js
// Preicfes · Matemáticas, mundo 9 «Dinero y Créditos» (Explora, escenas «dibujo», «fichas» y «hoja»). Ejemplos propios.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Columnas de saldo: s es simple, c compuesto (años mostrados n).
  const cols = (v, K) => { let h = K.l(20, 150, 320, 150, 'lm'); for (let i = 0; i <= 4; i++) { const a = 200 * (1 + 0.5 * i) / 12, b = 200 * 1.5 ** i / 12, x = 34 + i * 60; h += K.f(v.n - i + 1, K.r(x, 150 - a, 20, a, 'fa', 2) + K.f(v.c, K.r(x + 23, 150 - b, 20, b, 'fg', 2)) + K.t(x + 20, 166, i, 's tm')); } return h + K.t(170, 20, v.t, 'ta'); };
  // Barra de precio: q es el porcentaje que queda.
  const barra = (v, K) => K.r(50, 60, 240, 46, 'fc', 3) + K.r(50, 60, v.q * 2.4, 46, 'fa', 3) + K.t(50 + v.q * 1.2, 89, `${Math.round(v.q)} %`, 'b') + K.t(170, 30, v.t, 'ta');

  const lim = x => Math.max(0, Math.min(1, x));
  // Interés simple: sobre el capital (la columna va cortada) se apila cada mes el mismo bloque de 6.
  const bloques = (v, K) => {
    let h = K.f(v.a, K.t(170, 20, '200 mil al 3 % mensual') + K.l(20, 190, 322, 190, 'lm'));
    for (let m = 0; m <= 3; m++) {
      const x = 36 + 76 * m;
      let c = K.r(x, 130, 46, 60, 'fa', 3) + K.pl([[x - 3, 165], [x + 12, 157], [x + 30, 165], [x + 49, 157]], 'lm gr') + K.t(x + 23, 182, '200', 's') +
        K.t(x + 23, 207, m ? `mes ${m}` : 'hoy', 's tm') + K.t(x + 23, 123 - 22 * m, 200 + 6 * m, 'b');
      for (let k = 0; k < m; k++) c += K.r(x, 108 - 22 * k, 46, 21, 'fg', 3) + K.t(x + 23, 123 - 22 * k, '+6', 's');
      h += K.f(m ? lim(v.n - m + 1) : v.a, c);
    }
    return h + K.f(v.i, `<g class="xv-flota">${VV.chip(148, 42, 'interés de un mes: 6 mil', 'fg')}</g>`);
  };
  // La tasa y el tiempo en el mismo periodo: se cuentan casillas de un mes.
  const meses = (v, K) => {
    const X = i => 16 + 22 * i;
    const fila2 = (y, rot, n, tono, cifra, total, cls) => {
      let s = K.t(16, y - 8, rot, 's tm', 'start');
      for (let i = 0; i < 12; i++) s += K.r(X(i), y, 20, 22, 'fc', 3) + K.f(lim(n - i), K.r(X(i), y, 20, 22, tono, 3) + K.t(X(i) + 10, y + 15, cifra, 's'));
      return s + K.f(lim(n), K.t(309, y + 17, total, `b ${cls}`));
    };
    let h = K.f(lim(v.n1), fila2(28, '2 % mensual, por 6 meses', v.n1, 'fa', '2', `${2 * Math.round(v.n1)} %`, 'ta'));
    h += K.f(lim(v.n2), fila2(82, '2 % mensual, por 1 año', v.n2, 'fg', '2', `${2 * Math.round(v.n2)} %`, 'tg'));
    h += K.f(v.n3, fila2(142, '12 % anual, por 1 mes', v.n3, 'ff', '1', '1 %', 'tf') + K.r(15, 141, 264, 24, 'fn d', 4));
    for (let i = 0; i < 12; i++) h += K.f(lim(v.c - i), K.t(X(i) + 10, 118, i + 1, 's tg'));
    return h + K.f(v.x, K.pl([[13, 79], [39, 79], [39, 107], [13, 107], [13, 79]], 'lf gr') + K.t(170, 188, '2 % · 1 para un año: ¡mal!', 'tf'));
  };
  // IVA: ir es multiplicar por 1.19; volver, dividir. Quitar el 19 % del total no regresa.
  const iva = (v, K) => {
    let h = K.f(v.a, K.r(30, 46, 240, 30, 'fa', 3) + K.t(150, 66, '300 sin IVA', 's'));
    h += K.f(v.b, K.r(270, 46, 45.6, 30, 'fg', 3) + K.t(293, 66, '57', 's'));
    h += K.f(v.c, K.l(30, 36, 315.6, 36, 'lm') + K.l(30, 31, 30, 41, 'lm') + K.l(315.6, 31, 315.6, 41, 'lm') + K.t(172, 26, 'con IVA: 357', 'b'));
    h += K.f(v.d, VV.flecha(70, 108, 270, 108, 'lg gr', { fluye: true }) + K.t(170, 100, '· 1.19', 'tg') + VV.flecha(270, 136, 70, 136, 'la gr', { fluye: true }) + K.t(170, 128, '÷ 1.19', 'ta'));
    const queda = 357 - 67.83 * v.e;
    return h + K.f(lim(v.e * 3), K.l(270, 158, 270, 194, 'lm d') + K.t(284, 156, '300', 's tm', 'start') + K.r(30, 162, 0.8 * queda, 28, 'ff', 3) +
      K.t(145, 181, '357 − 19 % = 289.17', 's') + K.t(170, 214, 'no vuelve a 300: faltan 10.83', 's tf'));
  };
  // Una deuda de 300: la cuota se parte en interés y abono; solo el abono la achica. Todo a la misma escala.
  const cuota = (v, K) => {
    const deuda = 300 - 50 * v.q;
    let h = K.t(30, 20, 'deuda', 's tm', 'start') + K.f(v.a, K.r(30, 28, 0.9 * deuda, 30, 'fa', 3) + K.t(30 + 0.45 * deuda, 48, `${Math.round(deuda)} mil`, 's'));
    h += K.f(v.q, K.r(30 + 0.9 * deuda, 28, 0.9 * (300 - deuda), 30, 'fg d', 2));
    h += K.f(v.b, K.t(30, 82, 'cuota', 's tm', 'start') + K.r(30, 90, 8.1 * v.b, 24, 'ff', 1) + K.t(30, 133, 'interés 9', 's tf', 'start'));
    h += K.f(v.c, K.r(39, 90, 45 * v.c, 24, 'fg', 2) + K.t(116, 133, 'abono 50', 's tg', 'start') + K.t(180, 108, 'cuota: 9 + 50 = 59', '', 'start'));
    h += K.f(v.q, VV.flecha(88, 88, 270, 62, 'lg', { fluye: true }));
    return h + K.f(v.e, K.t(30, 156, 'solo los intereses, ampliados', 's tm', 'start') + K.t(78, 181, 'mes 1', 's', 'end') + K.r(88, 168, 126, 18, 'ff', 3) + K.t(222, 182, '9 mil', 's tf', 'start') +
      K.t(78, 207, 'mes 2', 's', 'end') + K.r(88, 194, 105, 18, 'ff', 3) + K.t(201, 208, '7.5 mil', 's tf', 'start'));
  };

  xpLec('icf-ma-finanzas-1', [
    ['Simple: suma lo mismo',
      xpMira('dibujo', 'Empecemos por la idea: con interés **simple** cada periodo **suma lo mismo**.', { dib: bloques, v: { a: 0, i: 0, n: 0 }, alto: 212 }, [
        ['Se prestan 200 mil al 3 % mensual simple.', { a: 1 }],
        ['El interés de un mes son seis mil.', { i: 1 }, '$0.03 \\cdot 200 = 6$'],
        ['Al primer mes se deben 206 mil.', { n: 1 }],
        ['Al segundo se suman otros seis.', { n: 2 }],
        ['Y al tercero, los mismos seis.', { n: 3 }, '$200 + 3 \\cdot 6 = 218$'],
      ], 'Capital por tasa por tiempo: siempre lo mismo.'),
      xpHaz('fichas', 'Se prestan 150 mil al 6 % mensual simple. Pon el interés de un mes y el de cinco.', { slots: fila('un mes', 'cinco meses'), fichas: ['9', '45', '6', '30', '180'], meta: ['9', '45'], alto: 96, pista: 'Saca el 6 % de 150 y repítelo.' }, '$0.06 \\cdot 150 = 9$ y $5 \\cdot 9 = 45$.')],
    ['Compuesto: multiplica',
      xpMira('dibujo', 'Segunda idea: con interés **compuesto** cada periodo **multiplica** lo que hay.', { dib: cols, v: { n: 0, c: 0, t: '200 mil al 50 %' }, alto: 176 }, [
        ['Hoy hay 200 mil en los dos ahorros.', { n: 0, c: 1 }],
        ['Al año 1 dan lo mismo: 300 mil.', { n: 1 }, '$200 \\cdot 1.5 = 300$'],
        ['Al año 2 el compuesto ya va adelante.', { n: 2 }, '$300 \\cdot 1.5 = 450$'],
        ['El simple suma cien; el otro gana sobre lo ganado.', { n: 3 }],
        ['Cada año la distancia es mayor.', { n: 4, t: 'simple y compuesto' }],
      ], 'El interés también gana interés.'),
      xpHaz('fichas', 'Se ponen 1 000 al 10 % anual compuesto. Pon el saldo de los años 1 y 2.', { slots: fila('año 1', 'año 2'), fichas: ['1 100', '1 210', '1 200', '1 010', '1 300'], meta: ['1 100', '1 210'], alto: 96, pista: 'El segundo año se saca el 10 % de lo que ya había.' }, '$1\\,000 \\cdot 1.1 \\cdot 1.1 = 1\\,210$.')],
    ['El mismo periodo',
      xpMira('dibujo', 'Tercera idea: la **tasa** y el **tiempo** deben hablar del mismo periodo.', { dib: meses, v: { n1: 0, n2: 0, n3: 0, x: 0, c: 0 }, alto: 198 }, [
        ['Mes con mes: son seis veces.', { n1: 6 }],
        ['Un año son doce meses: doce veces.', { n2: 12 }],
        ['Con interés simple, un mes es la doceava parte.', { n3: 1 }],
        ['Usar un uno cuando son meses es el error típico.', { x: 1 }],
        ['Primero se cuentan los periodos.', { c: 12 }],
      ], 'Cuenta cuántos periodos de la tasa caben en el tiempo.'),
      xpHaz('hoja', '5 % trimestral simple durante un año. Subraya el total.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [2], paras: [['5 %'], ['60 %'], ['20 %']], pista: '¿Cuántos trimestres tiene un año?' }, '$4 \\cdot 5 = 20$ %.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'A: 100 mil al 12 % anual simple. B: 100 mil al 11 % anual compuesto. Subraya quién tiene más a los **2 años**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [0], paras: [['A'], ['B'], ['Igual']], pista: 'Calcula los dos saldos del año 2.' }, 'A tiene 124; B, $100 \\cdot 1.11^2 = 123.21$.')],
  ], 'Sumar lo mismo, multiplicar por lo mismo y cuidar el periodo.');

  xpLec('icf-ma-finanzas-2', [
    ['El IVA',
      xpMira('dibujo', 'Empecemos por la idea: con IVA del 19 % se multiplica por 1.19; para **volver** se **divide**.', { dib: iva, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 222 }, [
        ['Sin IVA cuesta 300 mil.', { a: 1 }],
        ['El IVA son 57 mil.', { b: 1 }, '$0.19 \\cdot 300 = 57$'],
        ['Con IVA se pagan 357 mil.', { c: 1 }, '$300 \\cdot 1.19 = 357$'],
        ['Para volver, se divide entre 1.19.', { d: 1 }, '$357 \\div 1.19 = 300$'],
        ['Quitar el 19 % de 357 no devuelve a 300.', { e: 1 }],
      ], 'Ir: por 1.19. Volver: entre 1.19.'),
      xpHaz('fichas', 'Con un impuesto del 10 % se pagan 550 mil. Pon el precio sin impuesto y el impuesto.', { slots: fila('sin impuesto', 'impuesto'), fichas: ['500', '50', '495', '55', '540'], meta: ['500', '50'], alto: 96, pista: 'Divide entre 1.1.' }, '$550 \\div 1.1 = 500$: el impuesto son 50.')],
    ['Descuento sobre descuento',
      xpMira('dibujo', 'Segunda idea: el segundo descuento se hace sobre **lo que quedó**.', { dib: barra, v: { q: 100, t: 'precio completo' }, alto: 130 }, [
        ['El precio completo es el 100 %.', {}],
        ['Con 50 % queda la mitad.', { q: 50, t: '50 % menos' }],
        ['Otro 20 % se saca de esa mitad.', { q: 40, t: 'y 20 % de lo que quedó' }, '$0.5 \\cdot 0.8 = 0.4$'],
        ['Queda el 40 %: un descuento del 60 %.', { t: 'descuento total: 60 %' }],
        ['No es el 70 %: los porcentajes no se suman.', {}],
      ], 'Se multiplican las partes que quedan.'),
      xpHaz('fichas', '10 % de descuento y después otro 10 %. Pon el porcentaje que queda y el descuento total.', { slots: fila('queda', 'descuento'), fichas: ['81', '19', '80', '20', '90'], meta: ['81', '19'], alto: 96, pista: 'Multiplica 0.9 por 0.9.' }, '$0.9 \\cdot 0.9 = 0.81$: descuento del 19 %.')],
    ['La cuota',
      xpMira('dibujo', 'Tercera idea: cada cuota paga **interés** y **abona** a la deuda.', { dib: cuota, v: { a: 0, b: 0, c: 0, q: 0, e: 0 }, alto: 220 }, [
        ['Se deben 300 mil al 3 % mensual.', { a: 1 }],
        ['El interés del mes son nueve mil.', { b: 1 }, '$0.03 \\cdot 300 = 9$'],
        ['Además se abonan cincuenta a la deuda.', { c: 1 }, '$9 + 50 = 59$'],
        ['Solo el abono baja la deuda.', { q: 1 }, '$300 - 50 = 250$'],
        ['El mes siguiente el interés será menor.', { e: 1 }, '$0.03 \\cdot 250 = 7.5$'],
      ], 'Interés de lo que se debe, más lo que se abona.'),
      xpHaz('hoja', 'Se deben 400 mil y se paga una cuota de 60, de los cuales 12 son interés. Subraya lo que queda debiendo.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['340 mil'], ['352 mil'], ['388 mil']], pista: 'Separa el interés del abono.' }, 'Se abonan 48: $400 - 48 = 352$.')],
    ['Ahora sí, un problema',
      xpHaz('hoja', 'Una moto vale 4 000 mil. Subraya la forma de pago en que se **paga menos**.', { modo: 'toca', letras: ['A', 'B', 'C'], meta: [1], paras: [['12 cuotas de 350'], ['5 % de descuento de contado'], ['1 000 ya y 10 cuotas de 290']], pista: 'Halla el total de cada una.' }, '4 200, 3 800 y 3 900: gana la de contado.')],
  ], 'Dividir para volver, multiplicar lo que queda y separar el interés.');
}
;
//#archivo js/explora-icf-ma-9-pasos.js
// Preicfes · Matemáticas, mundo 9 «Dinero y Créditos», paso a paso (spec 2026-11-28-preicfes-paso-a-paso): desde qué es el capital,
// la tasa y un multiplicador hasta las tablas de saldo y los pasos con error que pide el examen.
{
  const fila = (...et) => et.map((e, i) => ({ x: 340 * (i + 1) / (et.length + 1), y: 46, w: 84, et: e }));
  // Capital (barra larga), interés i (pedazo que se suma) y el total s.
  const plata = (v, K) => K.r(40, 60, 240, 40, 'fa', 3) + K.t(160, 86, 'capital', 'b') +
    K.f(v.i, K.r(284, 60, 24, 40, 'fg', 3) + K.t(296, 50, 'interés', 's tg')) +
    K.f(v.s, K.cota(40, 118, 308, 118, 'capital + interés')) + K.t(170, 30, v.t || '', 'ta');
  // Precio: el 100 % es la barra punteada; q es el porcentaje que se paga (más de 100 si hay impuesto).
  const precio = (v, K) => {
    const q = v.q, w = Math.min(q, 100) * 2.2;
    return K.r(30, 60, 220, 40, 'fn', 3) + K.r(30, 60, w, 40, 'fa', 3) + K.f(q > 100.5 ? 1 : 0, K.r(252, 60, (q - 100) * 2.2, 40, 'fg', 3)) +
      K.t(30 + w / 2, 86, `${Math.round(q)} %`, 'b') + K.t(170, 132, v.t || '', 'ta');
  };

  const lim = x => Math.max(0, Math.min(1, x));
  // Descuento e IVA en los dos órdenes: las barras recorren cada paso y terminan en el mismo sitio.
  const orden = (v, K) => {
    const valor = (t, medio) => (t <= 1 ? 1000 + (medio - 1000) * t : medio + (1071 - medio) * (t - 1));
    const num = x => (x >= 1000 ? `1 ${String(x - 1000).padStart(3, '0')}` : String(x));
    const fila2 = (y, rot, t, medio, tono) => {
      const x = valor(t, medio);
      return K.f(lim(t * 4), K.t(40, y - 7, rot, 's tm', 'start') + K.r(40, y, 0.2 * x, 22, tono, 3) + K.t(46 + 0.2 * x, y + 17, num(Math.round(x)), 'b', 'start'));
    };
    let h = fila2(28, v.a > 1.2 ? 'con IVA: 1 190; después, − 10 %' : 'primero IVA, después descuento', v.a, 1190, 'fa') +
      fila2(78, v.b > 1.2 ? 'con descuento: 900; después, + 19 %' : 'primero descuento, después IVA', v.b, 900, 'fg');
    h += K.f(v.k, K.l(254.2, 24, 254.2, 108, 'lo d') + K.t(254, 123, 'iguales', 's to'));
    h += K.f(v.w, K.t(40, 135, '− 10 % + 19 % = + 9 %: ¡mal!', 's tf', 'start') + K.r(40, 142, 200 + 18 * v.w, 22, 'ff', 3) + K.t(46 + 200 + 18 * v.w, 159, num(Math.round(1000 + 90 * v.w)), 'b tf', 'start'));
    return h + K.f(v.r, K.t(170, 192, 'sube 19 % y baja 10 %', 'b ta') + K.t(170, 213, 'en total, un 7.1 % más que el precio', 's'));
  };
  // Cuánto tarda en duplicarse: recta (simple) contra curva (compuesto), a escala desde ×1.
  const duplica = (v, K) => {
    const E = VV.ejes(46, 190, 262, 150, { xmax: 10, ymin: 1, ymax: 2.4, xp: 2, xl: 'años' }), P = (t, y) => [E.px(t), E.py(y)];
    const s = v.s, c = v.c, comp = t => Math.pow(1.1, t), pts = [];
    for (let t = 0; t < c; t += 0.25) pts.push(P(t, comp(t)));
    pts.push(P(c, comp(c)));
    let h = E.h + K.t(40, E.py(1) + 4, '×1', 's tm', 'end') + K.t(40, E.py(2) + 4, '×2', 's tm', 'end') + K.l(...P(0, 2), ...P(10, 2), 'lm d') + K.t(52, E.py(2) - 7, 'el doble', 's tm', 'start');
    h += K.f(lim(s * 3), K.l(...P(0, 1), ...P(s, 1 + 0.1 * s), 'la gr') + K.t(E.px(5) + 10, E.py(1.5) + 17, 'simple', 's ta', 'start'));
    h += K.f(lim(s) * (1 - lim(s - 1)), K.l(...P(1, 1), ...P(1, 1.1), 'lg gr') + K.t(E.px(1) - 2, E.py(1.1) - 9, '+0.1', 's tg', 'end'));
    h += K.f(lim(s - 9), VV.punto(...P(10, 2), 'fA', 5) + K.t(332, E.py(2) - 15, '10 años', 's ta', 'end'));
    h += K.f(lim(c), VV.curva(pts, 'lg gr') + K.t(60, 40, 'compuesto: × 1.1 cada año', 's tg', 'start'));
    if (c > 6.5) {
      const dos = c >= 7.5;
      h += VV.punto(...P(c, comp(c)), 'fG', 5) + K.t(E.px(c) - 8, E.py(comp(c)) - 12, dos ? '8 años' : `×${comp(c).toFixed(2)}`, 's tg', 'end');
    }
    return h + K.f(v.e, K.l(...P(8, 1.8), ...P(8, comp(8)), 'lf gr') + K.t(252, 173, 'interés sobre interés', 's tf', 'end'));
  };

  xpAmplia('icf-ma-finanzas-1', {
    conecta: 'icf-ma-proporcion-2',
    desde: [
      ['Desde cero: capital, interés y tasa',
        xpMira('dibujo', 'Antes de las fórmulas: el **interés** es lo que se paga por usar plata ajena, y es un **porcentaje** de esa plata.', { dib: plata, v: { i: 0, s: 0, t: '' }, alto: 150 }, [
          ['En «Porcentajes y cambios» viste que el 10 % es la décima parte.', {}],
          ['El capital es la plata que se presta o se ahorra.', { t: 'capital: 200 mil' }],
          ['El interés es lo que se paga por usar esa plata.', { i: 1, t: 'interés' }],
          ['La tasa dice qué porcentaje del capital es el interés.', { t: 'tasa: 10 % al año' }],
          ['El 10 % de 200 mil son 20 mil en un año.', { t: '10 % de 200 = 20' }, '$0.10 \\cdot 200 = 20$'],
          ['Al final se devuelve el capital más el interés.', { s: 1, t: '200 + 20 = 220 mil' }],
        ], 'Interés = tasa por capital; al final se paga capital más interés.'),
        xpHaz('fichas', 'Se ahorran 300 mil al 5 % anual. Pon el interés de un año y lo que hay al final de ese año.', { slots: fila('interés', 'al final'), fichas: ['15', '315', '5', '305', '350'], meta: ['15', '315'], alto: 96, pista: 'El 1 % de 300 es 3; el 5 % son cinco veces eso.' }, '$0.05 \\cdot 300 = 15$ y $300 + 15 = 315$.')],
    ],
    despues: [
      ['Más difícil: ¿cuándo se duplica?',
        xpMira('dibujo', 'Una pregunta típica: cuánto tarda la plata en **duplicarse**, con simple y con compuesto, al 10 % anual.', { dib: duplica, v: { s: 0, c: 0, e: 0 }, alto: 228 }, [
        ['Al 10 % simple, cada año suma la décima parte del inicio.', { s: 1 }],
        ['Para sumar otro capital completo hacen falta diez años.', { s: 10 }, '$10 \\cdot 10\\,\\% = 100\\,\\%$'],
        ['En compuesto, se multiplica por 1.1 año tras año.', { c: 7 }, '$1.1^7 \\approx 1.95$'],
        ['En el año ocho ya pasa del doble.', { c: 8 }, '$1.1^8 \\approx 2.14$'],
        ['El compuesto llega antes porque el interés también gana interés.', { e: 1 }],
      ], 'El compuesto se duplica antes: el interés gana interés.'),
        xpHaz('fichas', 'Al 15 % anual, pon el primer año en que el capital se duplica con interés simple y con compuesto.', { slots: fila('simple', 'compuesto'), fichas: ['7', '5', '6', '4', '15'], meta: ['7', '5'], alto: 96, pista: 'En simple cuenta cuántos 15 % hacen 100 %; en compuesto multiplica por 1.15 hasta pasar de 2.' }, 'Simple: 7 años (105 %). Compuesto: $1.15^5 \\approx 2.01$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Se ahorran 100 mil al 10 % anual **compuesto**. ¿Qué tabla muestra el saldo, en miles, en los años 0, 1, 2 y 3?', { letras: ['A', 'B', 'C', 'D'], paras: [['100, 110, 121, 133.1'], ['100, 110, 120, 130'], ['110, 121, 133.1, 146.41'], ['0, 10, 21, 33.1']] }, [
        ['Mira primero el punto de partida: en el año cero hay cien.', {}],
        ['Esta empieza en 110: tiene la forma buena y el arranque malo.', { luz: [2], nota: { 2: 'arranque malo' } }],
        ['Esta muestra solo el interés ganado, no el saldo.', { luz: [3], nota: { 3: 'solo interés' } }],
        ['Esta sube siempre diez: es interés simple.', { luz: [1], nota: { 1: 'simple' } }],
        ['Esta multiplica por 1.1 desde cien: sirve.', { luz: [0], nota: { 0: 'sirve' } }, '$121 \\cdot 1.1 = 133.1$'],
      ], 'Revisa el punto de partida y si cada paso suma o multiplica.'),
      xpHaz('hoja', 'Una deuda de 50 mil crece al 20 % mensual compuesto. Subraya la tabla de los meses 0, 1, 2 y 3, en miles.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['50, 60, 70, 80'], ['60, 72, 86.4, 103.68'], ['50, 60, 72, 86.4'], ['0, 10, 22, 36.4']], pista: 'Revisa el mes 0 y si cada paso suma lo mismo o multiplica por lo mismo.' }, '$50 \\cdot 1.2 = 60$, $60 \\cdot 1.2 = 72$ y $72 \\cdot 1.2 = 86.4$.')],
    cierre: 'El interés es un porcentaje del dinero: simple suma lo mismo, compuesto multiplica; revisa siempre el arranque.',
  });

  xpAmplia('icf-ma-finanzas-2', {
    conecta: 'icf-ma-finanzas-1',
    desde: [
      ['Desde cero: el multiplicador',
        xpMira('dibujo', 'Un descuento quita un pedazo del precio y un impuesto lo agrega. Todo se resume en un **multiplicador**.', { dib: precio, v: { q: 100, t: '' }, alto: 145 }, [
          ['En la lección anterior viste que el interés es un porcentaje que se suma.', {}],
          ['El precio completo es el cien por ciento.', { t: 'precio completo' }],
          ['Un descuento del 30 % quita un pedazo: queda el 70 %.', { q: 70, t: 'descuento del 30 %' }, '$1 - 0.30 = 0.70$'],
          ['Por eso lo que se paga es el precio por 0.7.', { t: 'se multiplica por 0.7' }],
          ['Un impuesto del 19 % agrega un pedazo: queda el 119 %.', { q: 119, t: 'impuesto del 19 %' }],
          ['Ese precio es el de antes por 1.19.', { t: 'se multiplica por 1.19' }, '$1 + 0.19 = 1.19$'],
        ], 'Descuento: 1 menos el porcentaje. Aumento: 1 más el porcentaje.'),
        xpHaz('fichas', 'Pon el multiplicador de un descuento del 15 % y el de un aumento del 8 %.', { slots: fila('descuento', 'aumento'), fichas: ['0.85', '1.08', '0.15', '1.8', '0.92'], meta: ['0.85', '1.08'], alto: 96, pista: 'Al 1 réstale o súmale el porcentaje escrito como decimal.' }, '$1 - 0.15 = 0.85$ y $1 + 0.08 = 1.08$.')],
    ],
    despues: [
      ['Más difícil: descuento e IVA juntos',
        xpMira('dibujo', 'Un televisor de 1 000 mil tiene 10 % de descuento y paga IVA del 19 %. ¿Importa el orden?', { dib: orden, v: { a: 0, b: 0, k: 0, w: 0, r: 0 }, alto: 220 }, [
          ['Con el IVA primero son 1 190; con el descuento después, 1 071.', { a: 2 }, '$1\\,000 \\cdot 1.19 \\cdot 0.9$'],
          ['Con el descuento primero son 900; con el IVA después, 1 071.', { b: 2 }, '$1\\,000 \\cdot 0.9 \\cdot 1.19$'],
          ['Da lo mismo: son multiplicaciones y el orden no importa.', { k: 1 }],
          ['Trampa: restar 10 y sumar 19 como si fuera un 9 % más.', { w: 1 }, '$1\\,000 \\cdot 1.09 = 1\\,090$'],
          ['El cambio real es por 1.071: un 7.1 % más.', { r: 1 }, '$1.19 \\cdot 0.9 = 1.071$'],
        ], 'Los porcentajes seguidos se multiplican, no se suman.'),
        xpHaz('fichas', 'Unos tenis de 200 mil tienen 25 % de descuento y luego IVA del 19 %. Pon el precio con descuento y el precio final.', { slots: fila('con descuento', 'final'), fichas: ['150', '178.5', '188', '169', '238'], meta: ['150', '178.5'], alto: 96, pista: 'Multiplica por 0.75 y después por 1.19.' }, '$200 \\cdot 0.75 = 150$ y $150 \\cdot 1.19 = 178.5$.')],
    ],
    examen: ['Así lo pregunta el examen',
      xpMira('hoja', 'Un celular cuesta 595 mil **con** IVA del 19 %. Para hallar el precio sin IVA, Laura hizo estos pasos. ¿En cuál está el error?', { letras: ['A', 'B', 'C', 'D'], paras: [['Paso 1: el IVA es del 19 %.'], ['Paso 2: el 19 % de 595 es 113.05.'], ['Paso 3: 595 − 113.05 = 481.95.'], ['Paso 4: sin IVA cuesta 481.95.']] }, [
        ['Haz tu cuenta primero: sin IVA es 595 entre 1.19.', {}, '$595 \\div 1.19 = 500$'],
        ['El primer paso es cierto: el IVA es del 19 %.', { luz: [0], nota: { 0: 'bien' } }],
        ['Aquí saca el 19 % de 595, que ya trae IVA: la base está mal.', { luz: [1], nota: { 1: 'error' } }],
        ['Los pasos tres y cuatro hacen bien su cuenta, pero arrastran el error.', { luz: [2, 3], nota: { 2: 'arrastra', 3: 'arrastra' } }],
        ['El error está donde nace, no donde se nota.', { luz: [1] }],
      ], 'Busca el primer paso que falla: los siguientes solo lo arrastran.'),
      xpHaz('hoja', 'Se deben 500 mil al 2 % mensual y se paga una cuota de 80 mil. Subraya el paso **equivocado**.', { modo: 'toca', letras: ['A', 'B', 'C', 'D'], meta: [2], paras: [['Interés del mes: 2 % de 500 = 10.'], ['Abono a la deuda: 80 − 10 = 70.'], ['Deuda nueva: 500 − 80 = 420.'], ['El mes siguiente el interés será menor.']], pista: 'Solo el abono baja la deuda; el interés no.' }, 'La deuda nueva es $500 - 70 = 430$.')],
    cierre: 'Cada porcentaje es un multiplicador; para quitar el IVA se divide, y solo el abono baja la deuda.',
  });
}
