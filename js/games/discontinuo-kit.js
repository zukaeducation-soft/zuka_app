// Textos discontinuos dibujados (spec 2026-11-30-discontinuos-dibujados): infografías, viñetas, tablas, cartas, mapas y fotos
// que se ven, en vez de describirse. Va después de hoja-kit.js. Solo escribe HTML y SVG (sin DOM): se prueba en Node.
//   pieza = { t: tipo, f: [letreros], alt: 'qué se ve', … }      una por párrafo del documento (doc.piezas)
//   DIB.pieza(pieza, F?, o?)   F(i) → HTML del letrero i (para subrayarlo, atarlo o taparlo); o = { alt: false, luz: [marcas] }
//   DIB.marcas(pieza)          las partes dibujadas que se pueden encender con luz: [párrafo, '#marca']
// Las palabras van en HTML (se ajustan al ancho y no bajan de 12 px); los dibujos son «imágenes» con colores propios, iguales en
// los dos temas. Cada letrero se escribe exactamente una vez.
const DIB = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  // Una parte dibujada que se puede encender: K('gotas') → data-m="gotas" class="dib-m" (y hj-luz si se pidió).
  const marcador = (luz = []) => (m, cls = '') => `data-m="${m}" class="${cls ? `${cls} ` : ''}dib-m${luz.includes(m) ? ' hj-luz' : ''}"`;
  const SIN = marcador();

  // ------------------------------------------------------------------------------------------------------- primitivas SVG
  const R = (x, y, w, h, f, rx = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
  const O = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const E = (x, y, rx, ry, f, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
  const P = (d, f = 'none', s = '', w = 2, e = '') => `<path d="${d}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"` : ''} ${e}/>`;
  const G = (x, y, s, dentro) => `<g transform="translate(${x} ${y}) scale(${s})">${dentro}</g>`;
  const svg = (w, h, dentro, cls = 'dib-art') => `<svg viewBox="0 0 ${w} ${h}" class="${cls}" aria-hidden="true" focusable="false">${dentro}</svg>`;
  const T = '#2a2f45', T0 = T, PIEL = '#e0a880', BLANCO = '#ffffff';   // T0: la misma tinta donde T es el letrero

  // Una persona de pie con los pies en (x, y). o: pelo 'corto' | 'largo' | 'canas' | 'calvo'; cara; gafas; delantal; brazos [mano, mano].
  function persona(x, y, s, o = {}) {
    const c = o.c || '#4f7fd1', pc = o.pelo === 'canas' ? '#c9ccd6' : o.pc || '#4a3222', cara = o.cara || 'feliz';
    const [mi, md] = o.brazos || [[-22, -18], [22, -18]];
    let g = (o.sentado ? '' : P('M-8 -12 L-9 0 M8 -12 L9 0', 'none', T, 5)) +
      P(`M-17 -8 L-13 -46 Q0 -55 13 -46 L17 -8 Z`, c, T, 1.5) + (o.delantal ? P('M-9 -34 H9 L11 -9 H-11 Z', '#f7f3ea', T, 1.2) : '');
    g += O(0, -64, 15, o.piel || PIEL, `stroke="${T}" stroke-width="1.5"`);
    if (o.pelo === 'canas') g += O(0, -83, 6, pc) + P('M-15 -66 Q-16 -82 0 -80 Q16 -82 15 -66 Q8 -76 0 -73 Q-8 -76 -15 -66 Z', pc, T, 1);
    else if (o.pelo === 'largo') g += P('M-15 -60 Q-20 -82 0 -81 Q20 -82 15 -60 L19 -44 L12 -46 L13 -66 Q0 -74 -13 -66 L-12 -46 L-19 -44 Z', pc);
    else if (o.pelo !== 'calvo') g += P('M-15 -66 Q-15 -82 0 -80 Q15 -82 15 -66 Q6 -75 -15 -66 Z', pc);
    if (!o.espalda) {
      g += cara === 'cerrados' ? P('M-8 -65 h5 M3 -65 h5', 'none', T, 1.5) : cara === 'abajo' ? P('M-9 -64 h7 M2 -64 h7', 'none', T, 1.4) + O(-5.5, -61.5, 1.8, T) + O(5.5, -61.5, 1.8, T) : O(-5.5, -65, 1.8, T) + O(5.5, -65, 1.8, T);
      g += cara === 'feliz' ? P('M-6 -58 Q0 -52 6 -58', 'none', T, 1.6) : cara === 'triste' ? P('M-6 -55 Q0 -60 6 -55', 'none', T, 1.6)
        : cara === 'sorpresa' ? O(0, -56, 3, T) : cara === 'grita' ? E(0, -56, 6, 5, '#7a1f2b') : P('M-5 -56 h10', 'none', T, 1.6);
      if (o.gafas) g += O(-6, -65, 5, 'none', `stroke="${T}" stroke-width="1.4"`) + O(6, -65, 5, 'none', `stroke="${T}" stroke-width="1.4"`) + P('M-1 -65 h2', 'none', T, 1.2);
    }
    for (const [i, m] of [mi, md].entries()) g += P(`M${i ? 12 : -12} -42 Q${(m[0] + (i ? 16 : -16)) / 2} ${(m[1] - 38) / 2} ${m[0]} ${m[1]}`, 'none', c, 6) + O(m[0], m[1], 3.6, o.piel || PIEL);
    return G(x, y, s, g);
  }
  // El robot del cómic, con los pies en (x, y).
  function robot(x, y, s, o = {}) {
    const [mi, md] = o.brazos || [[-30, -22], [30, -22]];
    let g = P('M-10 -14 V0 M10 -14 V0', 'none', '#6c7787', 6) + R(-18, -48, 36, 36, '#9fb4c9', 8, `stroke="${T}" stroke-width="1.5"`) + O(0, -30, 5, '#ffd23f');
    g += o.abierto ? R(-20, -76, 40, 26, '#cdd9e5', 8, `stroke="${T}" stroke-width="1.5"`) + P('M-20 -76 L-4 -96 L36 -86 L20 -76 Z', '#b8c8d8', T, 1.5) + O(-6, -76, 6, '#ffb020') + O(8, -78, 4, '#7d8ea3')
      : P('M0 -86 v-9', 'none', T, 2) + O(0, -98, 3.5, '#ff6b5e') + R(-22, -86, 44, 36, '#cdd9e5', 10, `stroke="${T}" stroke-width="1.5"`);
    if (!o.abierto) g += O(-9, -71, 6.5, BLANCO, `stroke="${T}" stroke-width="1.5"`) + O(9, -71, 6.5, BLANCO, `stroke="${T}" stroke-width="1.5"`) + O(-9, -71, 2.6, T) + O(9, -71, 2.6, T) + P('M-11 -60 Q0 -52 11 -60', 'none', '#d8465a', 2.4);
    for (const [i, m] of [mi, md].entries()) g += P(`M${i ? 17 : -17} -40 L${m[0]} ${m[1]}`, 'none', '#7d8ea3', 6) + O(m[0], m[1], 4.5, '#cdd9e5', `stroke="${T}" stroke-width="1.2"`);
    return G(x, y, s, g);
  }
  const fondo = (pared = '#fdf3dc', piso = '#e6c99a', y = 128, h = 150) => R(0, 0, 320, h, pared) + R(0, y, 320, h - y, piso) + P(`M0 ${y} H320`, 'none', '#b4936a', 1.5);
  const mesa = (x, y, w, h = 40) => R(x, y, w, 7, '#a96f43', 2, `stroke="${T}" stroke-width="1.2"`) + R(x + 7, y + 7, 6, h - 7, '#8a5a34') + R(x + w - 13, y + 7, 6, h - 7, '#8a5a34');
  const arepa = (x, y, rx = 11, ry = 4.5, c = '#f6d98a') => E(x, y, rx, ry, c, `stroke="#a8761f" stroke-width="1"`);
  function reloj(x, y, r, h, m) {
    const a = (v, de, largo) => { const t = (v / de) * 2 * Math.PI - Math.PI / 2; return `M${x} ${y} l${(Math.cos(t) * largo).toFixed(1)} ${(Math.sin(t) * largo).toFixed(1)}`; };
    return O(x, y, r, BLANCO, `stroke="${T}" stroke-width="2"`) + P(`M${x} ${y - r + 2} v3 M${x} ${y + r - 2} v-3 M${x - r + 2} ${y} h3 M${x + r - 2} ${y} h-3`, 'none', T, 1.2) +
      P(a(h + m / 60, 12, r * 0.5), 'none', T, 2.4) + P(a(m, 60, r * 0.78), 'none', T, 1.6) + O(x, y, 1.8, T);
  }
  const taza = (x, y, s = 1, c = '#4f9fd1') => G(x, y, s, P('M-8 -12 H8 V-3 Q8 2 3 2 H-3 Q-8 2 -8 -3 Z', c, T, 1.2) + P('M8 -9 q7 0 5 6 q-2 3 -5 2', 'none', T, 1.4) + P('M-3 -17 q-3 -4 0 -7 M3 -17 q3 -4 0 -7', 'none', '#9aa3b5', 1.4));
  const canasto = (x, y, s = 1) => G(x, y, s, P('M-10 -10 Q0 -24 10 -10', 'none', '#8a5a2a', 2) + P('M-13 -10 H13 L9 2 H-9 Z', '#c8914c', T, 1.2));
  const corazonRoto = (x, y, s = 1) => G(x, y, s, P('M0 10 C-18 -2 -10 -16 0 -6 C10 -16 18 -2 0 10 Z', '#e8506a', T, 1) + P('M0 -6 L-4 -1 L3 3 L-1 9', 'none', BLANCO, 2));
  const nubeDe = (x, y, w, h) => E(x, y, w / 2, h / 2, BLANCO, `stroke="${T}" stroke-width="1.6"`) + [[-0.36, -0.34], [0, -0.46], [0.36, -0.34], [-0.4, 0.28], [0.38, 0.3], [0, 0.44]].map(([a, b]) => O(x + a * w, y + b * h, h * 0.2, BLANCO)).join('');
  const cabeza = (x, y, r, pc = '#4a3222', cara = 'serio', piel = PIEL) => O(x, y, r, piel, `stroke="${T}" stroke-width="1.2"`) + P(`M${x - r} ${y - 1} Q${x} ${y - r * 2} ${x + r} ${y - 1} Q${x} ${y - r * 0.7} ${x - r} ${y - 1} Z`, pc) +
    O(x - r * 0.35, y + 1, 1.2, T) + O(x + r * 0.35, y + 1, 1.2, T) + P(cara === 'feliz' ? `M${x - 3} ${y + r * 0.5} q3 3 6 0` : cara === 'triste' ? `M${x - 4} ${y + r * 0.65} q4 -4 8 0` : `M${x - 3} ${y + r * 0.55} h6`, 'none', T, 1.2);
  const gota = (x, y, s = 1, c = '#38a3dd') => G(x, y, s, P('M0 -14 C6 -5 10 0 10 5 A10 10 0 0 1 -10 5 C-10 0 -6 -5 0 -14 Z', c, '#1d6f9e', 1) + P('M-5 4 q0 5 5 6', 'none', BLANCO, 1.6));
  const pez = (x, y, s = 1, c = '#ff9f43') => G(x, y, s, E(0, 0, 14, 8, c, `stroke="${T}" stroke-width="1.2"`) + P('M12 0 L23 -8 V8 Z', c, T, 1.2) + O(-6, -2, 2, T));
  const lluvia = (n, w = 320, h = 110) => Array.from({ length: n }, (_, i) => P(`M${(i * 53) % w} ${(i * 31) % h} l-4 11`, 'none', '#6fb1e0', 1.6)).join('');
  const gato = (x, y, s = 1) => G(x, y, s, E(0, -16, 17, 17, '#e99a45', `stroke="${T}" stroke-width="1.3"`) + O(0, -40, 13, '#e99a45', `stroke="${T}" stroke-width="1.3"`) + P('M-12 -46 L-12 -60 L-2 -52 Z M12 -46 L12 -60 L2 -52 Z', '#e99a45', T, 1.2) + O(-5, -41, 2.2, T) + O(5, -41, 2.2, T) + P('M-3 -35 q3 3 6 0 M-14 -36 h-9 M14 -36 h9', 'none', T, 1) + P('M15 -8 q20 4 16 -20', 'none', '#e99a45', 6));
  const pecera = (x, y) => P(`M${x - 22} ${y - 34} Q${x - 34} ${y} ${x - 14} ${y} H${x + 14} Q${x + 34} ${y} ${x + 22} ${y - 34} Z`, '#cdeefd', '#3c7f9e', 1.8) + pez(x - 2, y - 13, 0.75);
  const arbol = (x, y, s = 1) => G(x, y, s, R(-4, -26, 8, 26, '#8a5a34') + O(0, -40, 19, '#3e9b55') + O(-13, -30, 11, '#4fae63') + O(13, -30, 11, '#4fae63'));
  const casa = (x, y, w, h, c) => R(x, y - h, w, h, c, 2, `stroke="${T}" stroke-width="1.2"`) + P(`M${x - 5} ${y - h} L${x + w / 2} ${y - h - 18} L${x + w + 5} ${y - h} Z`, '#b4532f', T, 1.2) + R(x + w / 2 - 7, y - 20, 14, 20, '#7a4f2c') + R(x + 8, y - h + 8, 12, 11, '#cdeefd') + R(x + w - 20, y - h + 8, 12, 11, '#cdeefd');

  // ------------------------------------------------------------------------------------------------- escenas de las viñetas y fotos
  const lienzo = dentro => svg(320, 150, dentro);
  const ESCENAS = {
    regalo: () => lienzo(fondo() + reloj(34, 30, 17, 6, 0) + R(236, 24, 70, 104, '#9c6b43', 3, `stroke="${T}" stroke-width="1.5"`) + R(242, 30, 58, 98, '#cfe6f5') +
      persona(100, 130, 1.02, { pelo: 'canas', c: '#8c5aa8', delantal: true, cara: 'serio', brazos: [[-18, -26], [18, -26]] }) + mesa(52, 100, 100, 40) + [70, 94, 118].map(x => arepa(x, 98)).join('') + arepa(135, 98, 14, 6, '#fff3cf') +
      persona(268, 138, 0.82, { pelo: 'corto', c: '#2f9e8f', brazos: [[-26, -34], [6, -22]] }) + R(206, 80, 46, 40, '#ff6b5e', 3, `stroke="${T}" stroke-width="1.5"`) + R(225, 80, 8, 40, '#ffd23f') + R(206, 96, 46, 7, '#ffd23f') + P('M229 80 q-18 -18 -20 -4 q0 8 20 4 q18 -18 20 -4 q0 8 -20 4', '#ffd23f', T, 1.2)),
    robot: () => lienzo(fondo('#e8f1fb', '#e6c99a', 132) + robot(140, 196, 1.72, { brazos: [[-44, -50], [44, -50]] }) + persona(262, 134, 0.62, { pelo: 'canas', c: '#8c5aa8', brazos: [[-22, -40], [26, -92]] }) + P('M266 82 L292 70', 'none', '#a96f43', 9) + P('M261 84 l6 -3 M292 70 l6 -3', 'none', T, 3)),
    amasa: () => lienzo(fondo() + robot(70, 134, 0.98, { brazos: [[-4, -24], [40, -28]] }) + mesa(22, 106, 112, 34) + arepa(70, 104, 16, 6, '#fff3cf') +
      `<g class="dib-mov">${P('M10 44 h30 M6 58 h26 M8 74 h22 M120 56 h28 M124 72 h20 M116 88 h30 M16 94 l24 -4 M112 40 l24 -8', 'none', T, 2)}</g>` +
      Array.from({ length: 17 }, (_, i) => arepa(194, 124 - i * 7.4, 19, 5)).join('') + R(170, 128, 48, 5, '#8a5a34') +
      R(256, 108, 34, 7, '#a96f43', 2) + P('M262 115 v22 M284 115 v22', 'none', '#8a5a34', 4) + persona(272, 126, 0.88, { pelo: 'canas', c: '#8c5aa8', delantal: true, cara: 'triste', sentado: true, brazos: [[-4, -20], [4, -20]] })),
    ventana: () => lienzo(fondo('#e9e4da', '#bdb6a8') + R(112, 16, 190, 104, '#cfe3ef', 4, `stroke="${T}" stroke-width="2.5"`) + R(112, 104, 190, 16, '#c3bda9') +
      [[148, 'largo', '#b4532f'], [202, 'corto', '#3e7a55'], [258, 'canas', '#4f6fa8']].map(([x, pelo, c], i) => persona(x, 116, 0.72, { pelo, c, brazos: i === 1 ? [[-22, -16], [28, -92]] : [[-22, -16], [20, -16]] }) + canasto(x - 17, 108, 0.8)).join('') +
      P('M207 16 V120 M112 62 H302', 'none', T, 1.2, 'opacity=".35"') + R(106, 120, 202, 7, '#a96f43') + reloj(32, 32, 17, 6, 1) + persona(66, 142, 1.1, { pelo: 'canas', c: '#8c5aa8', delantal: true, espalda: true, brazos: [[-18, -18], [18, -18]] })),
    fila: K => lienzo(fondo('#f6ead2') + R(8, 20, 58, 108, '#9c6b43', 3, `stroke="${T}" stroke-width="1.5"`) + R(14, 26, 46, 102, '#fbf3df') +
      robot(46, 136, 0.9, { brazos: [[-14, -20], [44, -34]] }) + [0, 1, 2].map(i => arepa(88, 100 - i * 6, 15, 5)).join('') +
      [[132, '#b4532f', 'largo'], [204, '#3e7a55', 'corto'], [276, '#4f6fa8', 'largo']].map(([x, c, pelo], i) => `<g opacity="${i ? 0.35 : 1}">${persona(x + (i ? 10 : 0), 138, 0.86, { pelo, c, cara: 'triste', brazos: [[-28, -30], [18, -16]] })}</g>${i ? `<g class="dib-mov">${persona(x - 8, 138, 0.86, { pelo, c, cara: 'triste' }).replace('<g ', '<g opacity=".2" ')}${P(`M${x - 40} 90 h20 M${x - 44} 104 h24 M${x - 38} 118 h16`, 'none', T, 1.6)}</g>` : ''}`).join('') +
      `<g ${(K || SIN)('tazas')}>${O(150, 66, 4, BLANCO, `stroke="${T}" stroke-width="1.4"`)}${O(163, 54, 6, BLANCO, `stroke="${T}" stroke-width="1.4"`)}${nubeDe(222, 33, 112, 56)}${corazonRoto(193, 30, 1.15)}${taza(224, 46, 1.1)}${taza(252, 46, 1.1, '#e8845a')}</g>`),
    noche: () => lienzo(fondo('#27304f', '#3a3046') + R(16, 16, 62, 48, '#10162c', 3, `stroke="#8a93b8" stroke-width="2"`) + O(52, 34, 11, '#f5e9b0') + O(58, 30, 10, '#10162c') + P('M180 0 V26', 'none', '#8a93b8', 2) + P('M162 40 Q180 18 198 40 Z', '#ffd23f') + E(170, 98, 96, 54, '#ffe27a', 'opacity=".16"') +
      persona(100, 136, 1.05, { pelo: 'canas', c: '#8c5aa8', gafas: true, brazos: [[-20, -22], [42, -44]] }) + mesa(68, 108, 160, 34) + robot(190, 108, 0.72, { abierto: true, brazos: [[-38, -4], [38, -4]] }) + P('M142 62 l22 -4', 'none', '#e8ecf5', 3) + R(132, 59, 14, 8, '#ff6b5e', 2) +
      `<g opacity=".75">${persona(276, 140, 0.92, { pelo: 'corto', c: '#1d5a55', piel: '#8d6a58', cara: 'cerrados', brazos: [[-18, -16], [0, -54]] })}</g>` + R(240, 0, 80, 150, '#0b0f1f', 0, 'opacity=".4"')),
    conversa: K => lienzo(fondo() + reloj(30, 28, 15, 6, 0) + `<g ${(K || SIN)('amasa')}>${persona(72, 132, 1.02, { pelo: 'canas', c: '#8c5aa8', delantal: true, brazos: [[-12, -28], [22, -28]] })}${mesa(26, 102, 108, 38)}${arepa(78, 100, 17, 6, '#fff3cf')}</g>` +
      arepa(40, 99, 8, 4) + P('M104 100 q4 -9 15 -5 q12 3 7 8 Z', '#f6d98a', '#a8761f', 1) + arepa(112, 92, 7, 5.5) + robot(162, 136, 0.92, { brazos: [[-22, -18], [38, -42]] }) + `<g ${(K || SIN)('taza')}>${taza(202, 94, 1.5)}</g>` +
      persona(272, 138, 0.96, { pelo: 'largo', pc: '#7a6a62', c: '#c2517a', brazos: [[-30, -36], [18, -16]] })),
    reunion: () => lienzo(fondo('#eef0f6', '#cfd3df') + [76, 122, 168, 214].map((x, i) => R(x - 13, 56, 26, 30, ['#4f7fd1', '#3e9b8f', '#a85a8c', '#c2803a'][i], 8) + cabeza(x, 48, 11, ['#4a3222', '#1f1a17', '#7a5230', '#2e2e3a'][i])).join('') +
      persona(284, 128, 1, { pelo: 'corto', pc: '#2e2e3a', c: '#33415f', cara: 'feliz', brazos: [[-30, -30], [20, -16]] }) + P('M284 82 l-3 12 3 6 3 -6 Z', '#d8465a') + R(46, 82, 200, 20, '#a96f43', 8, `stroke="${T}" stroke-width="1.5"`) + persona(24, 128, 0.8, { pelo: 'largo', c: '#7a62c2', cara: 'serio' }) +
      [70, 112, 154, 196].map((x, i) => R(x - 15, 116, 30, 34, ['#5b6a8f', '#8f5b6a', '#5b8f74', '#8f7d5b'][i], 9) + O(x, 106, 12, ['#3b2a1f', '#1f1a17', '#6b4a2b', '#33333f'][i])).join('')),
    tapa: () => lienzo(fondo('#eef0f6', '#cfd3df') + persona(72, 136, 1.05, { pelo: 'largo', c: '#7a62c2', cara: 'sorpresa', brazos: [[-20, -16], [32, -98]] }) + persona(250, 138, 1.24, { pelo: 'corto', pc: '#2e2e3a', c: '#33415f', cara: 'grita', brazos: [[-44, -52], [20, -18]] }) + P('M250 79 l-4 15 4 8 4 -8 Z', '#d8465a') + mesa(20, 112, 280, 36)),
    nube: () => lienzo(fondo('#eef0f6', '#cfd3df') + nubeDe(124, 46, 150, 66) + reloj(124, 46, 23, 4, 50) + [26, 56, 86, 116, 146, 176, 206, 236, 266, 296].map((x, i) => R(x - 12, 122, 24, 28, ['#4f7fd1', '#3e9b8f', '#a85a8c', '#c2803a', '#7a62c2'][i % 5], 8) + cabeza(x, 114 - (i % 2) * 4, 10, ['#4a3222', '#1f1a17', '#7a5230'][i % 3])).join('') + [[80, 90], [128, 94], [182, 90]].map(([x, y]) => O(x, y, 4, BLANCO, `stroke="${T}"`)).join('')),

    lluvia: () => lienzo(fondo('#f6ead2') + R(126, 14, 150, 100, '#b9d3e6', 4, `stroke="${T}" stroke-width="2.5"`) + G(126, 14, 1, lluvia(26, 148, 86)) + P('M201 14 V114', 'none', T, 2) + persona(86, 138, 1, { pelo: 'largo', c: '#ffb020', cara: 'triste', brazos: [[-18, -16], [44, -34]] })),
    botas: () => lienzo(fondo('#f6ead2') + R(120, 56, 180, 40, '#7aa7d8', 8, `stroke="${T}" stroke-width="1.5"`) + R(266, 36, 34, 22, BLANCO, 8) + P('M128 96 v38 M292 96 v38', 'none', '#8a5a34', 6) + P('M170 106 h14 v18 h12 q6 0 6 8 h-32 Z M214 106 h14 v18 h12 q6 0 6 8 h-32 Z', '#ffd23f', T, 1.4) + persona(80, 134, 0.92, { pelo: 'largo', c: '#ffb020', cara: 'sorpresa', brazos: [[-10, -10], [48, -14]] })),
    charco: () => lienzo(fondo('#cfe6f5', '#8f9aa6', 120) + lluvia(16) + E(160, 134, 96, 11, '#5fa8d3') + persona(160, 112, 1, { pelo: 'largo', c: '#ffb020', brazos: [[-34, -62], [34, -62]] }) + P('M96 128 l-18 -20 M104 122 l-8 -24 M224 128 l18 -20 M216 122 l8 -24', 'none', '#5fa8d3', 4)),
    'nina-patio': () => lienzo(R(0, 0, 320, 150, '#dcdfe4') + P('M0 40 H320 M0 74 H320 M0 112 H320 M160 12 L20 150 M160 12 L110 150 M160 12 L210 150 M160 12 L300 150', 'none', '#aab0ba', 1.4) + R(0, 0, 320, 18, '#8f96a3') + persona(160, 90, 0.32, { pelo: 'largo', c: '#555d6b', cara: 'triste' }) + E(160, 92, 12, 3, '#9aa0ab')),
    ojos: () => lienzo(R(0, 0, 320, 150, '#e0a880') + [100, 220].map((x, i) => E(x, 82, 46, 28, BLANCO, `stroke="${T}" stroke-width="3"`) + O(x, 88, 18, '#6b4a2b') + O(x, 88, 8, T) + O(x + 6, 80, 5, BLANCO) + P(i ? `M${x - 46} 30 Q${x} 34 ${x + 46} 52` : `M${x - 46} 52 Q${x} 34 ${x + 46} 30`, 'none', '#4a3222', 8)).join('') + gota(118, 128, 1.1)),
    mano: () => lienzo(R(0, 0, 320, 150, '#ffe9a8') + O(268, 34, 22, '#ffb020') + R(0, 118, 320, 32, '#7fc46a') + P('M0 96 Q70 70 128 82', 'none', '#4f7fd1', 30) + P('M320 100 Q250 76 196 84', 'none', '#e8506a', 30) + P('M124 66 q34 -8 52 12 q6 8 -4 12 q10 4 2 12 q4 8 -8 9 q-4 8 -16 4 q-22 -4 -30 -18 Z', PIEL, T, 2) + P('M200 70 q-30 -6 -46 16 q-4 12 10 11 l18 -8', '#c98b66', T, 2)),
    jefe: () => lienzo(R(0, 0, 320, 150, '#dbe4f2') + P('M96 150 L122 66 H206 L236 150 H190 L164 98 L140 150 Z', '#33415f', T, 2) + P('M126 70 L136 26 H192 L204 70 Z', '#3f4f73', T, 2) + P('M158 32 l-5 22 11 14 9 -14 -4 -22 Z', '#d8465a') + cabeza(164, 17, 12, '#2e2e3a') + P('M136 34 L112 76 M192 34 L220 76', 'none', '#33415f', 12) + persona(46, 144, 0.46, { pelo: 'corto', c: '#c2803a', cara: 'sorpresa' })),
    jarron: () => lienzo(fondo() + mesa(150, 92, 110, 44) + P('M196 92 q-18 -14 -6 -32 v-16 h26 v16 q12 18 -6 32 Z', '#5f8fd1', T, 1.6) + P('M203 44 q-8 -18 -18 -18 M206 44 q2 -22 14 -24', 'none', '#3e9b55', 2) + O(185, 25, 5, '#e8506a') + O(221, 19, 5, '#ffb020') + O(82, 44, 20, BLANCO, `stroke="${T}" stroke-width="2"`) + P('M70 34 q14 8 24 0 M68 54 q14 -8 28 0', 'none', '#d8465a', 2) + `<g class="dib-mov">${P('M20 24 h34 M12 40 h40 M22 58 h30', 'none', T, 2)}</g>`),
    barre: () => lienzo(fondo() + mesa(196, 92, 100, 44) + persona(110, 134, 0.98, { pelo: 'corto', c: '#2f9e8f', cara: 'feliz', brazos: [[24, -42], [34, -26]] }) + P('M130 84 L184 134', 'none', '#a96f43', 5) + P('M174 128 l22 -4 8 16 -30 2 Z', '#e8c15a', T, 1.2) + [[210, 132], [224, 126], [236, 136], [252, 130]].map(([x, y]) => P(`M${x} ${y} l10 -3 -4 9 Z`, '#5f8fd1', T, 0.8)).join('') + O(40, 124, 12, BLANCO, `stroke="${T}" stroke-width="2"`)),
    'mira-mesa': () => lienzo(fondo() + mesa(150, 92, 120, 44) + persona(84, 134, 1.08, { pelo: 'largo', c: '#c2517a', cara: 'sorpresa', brazos: [[-16, -30], [30, -50]] }) + P('M188 70 l-8 -12 M210 66 v-14 M232 70 l8 -12', 'none', T, 2)),
    gato: () => lienzo(fondo() + mesa(140, 100, 130, 38) + pecera(210, 100) + gato(88, 138, 1.15) + P('M118 74 h26', 'none', T, 1.4, 'stroke-dasharray="3 5"')),
    'gato-mojado': () => lienzo(fondo() + mesa(140, 100, 130, 38) + pecera(210, 100) + E(86, 138, 54, 7, '#7ec3e8') + gato(86, 136, 1.15) + [[54, 62], [66, 94], [112, 60], [124, 92], [96, 48], [188, 56], [236, 52]].map(([x, y]) => gota(x, y, 0.45)).join('') + P('M74 90 l-5 -9 M98 92 l6 -10', 'none', T, 1.4)),
    sopa: () => lienzo(fondo('#f6ead2', '#d9bd8c') + [60, 116].map((x, i) => persona(x, 124, 0.9, { pelo: i ? 'largo' : 'corto', c: i ? '#7a62c2' : '#2f9e8f', cara: 'abajo', brazos: [[-10, -42], [10, -42]] }) + E(x, 78, 17, 13, '#7fd0ff', 'opacity=".35"') + R(x - 10, 78, 20, 27, T, 4) + R(x - 7, 81, 14, 19, '#bfe9ff', 2)).join('') +
      R(262, 66, 34, 62, '#8a5a34', 4) + R(252, 108, 54, 8, '#a96f43', 2) + P('M258 116 v26 M300 116 v26', 'none', '#8a5a34', 5) + persona(204, 134, 0.98, { pelo: 'calvo', c: '#8f7d5b', gafas: true, brazos: [[-18, -18], [44, -40]] }) + mesa(24, 106, 262, 36) + P('M236 100 h28 q-4 12 -14 12 t-14 -12 Z', BLANCO, T, 1.4) + P('M244 94 q-3 -5 1 -9 M254 94 q3 -5 -1 -9', 'none', '#9aa3b5', 1.5)),
    rio: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 62, 158, 88, '#8a7350') + R(162, 62, 158, 88, '#4aa3d8') + R(0, 54, 158, 12, '#a89a72') + R(162, 54, 158, 12, '#5cae5a') + R(158, 0, 4, 150, BLANCO) +
      [[28, 90], [90, 122], [128, 84], [54, 132]].map(([x, y], i) => R(x, y, 18, 10, ['#e8e2d4', '#d8465a', '#9aa3b5', '#e8c15a'][i], 3, `transform="rotate(${i * 27} ${x} ${y})"`)).join('') + arbol(200, 58, 0.8) + arbol(284, 58, 0.9) + pez(204, 92, 0.9) + pez(268, 112, 1, '#ffd23f') + pez(226, 134, 0.7, '#e8506a')),
    cuadra: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + casa(18, 116, 66, 56, '#f3d9a4') + casa(100, 116, 72, 62, '#c7e0b4') + casa(190, 116, 60, 52, '#f1c1b0') + arbol(286, 116, 1.1) + R(0, 116, 320, 34, '#c9ccd4') + R(0, 132, 320, 18, '#8f949e') + R(260, 96, 18, 22, '#3e9b55', 3, `stroke="${T}" stroke-width="1.2"`) + R(257, 92, 24, 5, '#2f7d44')),
    'parque-lleno': () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 74, 320, 76, '#7fc46a') + arbol(26, 82) + arbol(296, 84, 1.1) + P('M0 150 Q150 80 320 104', 'none', '#e6d3a8', 16) +
      [[62, 104, 0.5], [100, 132, 0.62], [134, 98, 0.48], [168, 124, 0.6], [206, 100, 0.52], [238, 136, 0.62], [276, 118, 0.52], [40, 138, 0.55]].map(([x, y, s], i) => persona(x, y, s, { pelo: ['corto', 'largo', 'canas'][i % 3], c: ['#e8506a', '#4f7fd1', '#c2803a', '#7a62c2'][i % 4], brazos: i % 2 ? [[-30, -60], [20, -16]] : undefined })).join('') + O(186, 90, 7, BLANCO, `stroke="${T}"`)),
    'parque-nuevo': () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 100, 320, 50, '#7fc46a') + P('M40 112 L70 40 H96 V112 M96 44 Q130 56 150 112', 'none', '#e8506a', 6) + P('M60 62 h36 M52 82 h44', 'none', '#e8506a', 4) + P('M180 112 L202 36 H268 L290 112', 'none', '#4f7fd1', 6) + P('M218 36 V88 M236 36 V88', 'none', T, 2) + R(210, 88, 34, 7, '#ffb020', 2) + arbol(18, 106, 0.8) + persona(306, 146, 0.72, { pelo: 'calvo', c: '#8f7d5b', cara: 'triste', gafas: true, brazos: [[-26, -14], [12, -14]] }) + P('M286 146 l-8 -30', 'none', '#8a5a34', 3)),
    alcalde: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + casa(14, 82, 48, 38, '#f3d9a4') + R(0, 82, 320, 68, '#8f949e') + E(208, 122, 70, 18, '#4a4038') + P('M162 116 q8 -30 46 -30 t46 30 Z', '#d8465a', T, 2) + P('M180 112 q6 -16 26 -16 v16 Z M214 96 q18 0 24 16 h-24 Z', '#cdeefd', T, 1.2) + E(208, 122, 52, 8, '#5c4e42') + E(112, 134, 26, 8, '#4a4038') + E(292, 140, 20, 6, '#4a4038') + persona(86, 118, 0.92, { pelo: 'calvo', c: '#33415f', cara: 'feliz', brazos: [[-18, -16], [30, -62]] }) + P('M72 78 L92 112', 'none', '#ffd23f', 6)),
    'rio-pez': () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 44, 320, 106, '#8a7350') + [[22, 74], [70, 112], [250, 70], [284, 122], [208, 134], [118, 62], [40, 134]].map(([x, y], i) => R(x, y, 22, 12, ['#e8e2d4', '#d8465a', '#9aa3b5', '#e8c15a'][i % 4], 4, `transform="rotate(${i * 33} ${x} ${y})"`)).join('') + pez(160, 100, 2.4) + R(125, 99, 26, 17, '#eef7fb', 5, `stroke="${T}" stroke-width="1.4"`) + P('M129 105 h18 M129 111 h18 M151 102 Q166 92 176 96', 'none', '#6f9fb8', 1.4)),
    bolsas: () => lienzo(fondo('#e8f1fb', '#c9ccd4') + persona(160, 138, 1.2, { pelo: 'corto', c: '#2f9e8f', cara: 'feliz', brazos: [[-52, -34], [52, -34]] }) +
      [[70, 96], [90, 108], [108, 94], [80, 122], [100, 128], [212, 96], [232, 108], [248, 92], [222, 124], [244, 128]].map(([x, y]) => P(`M${x - 11} ${y - 6} h22 l3 22 q-14 7 -28 0 Z`, '#f2f5f9', '#6c7787', 1.2) + P(`M${x - 7} ${y - 6} q0 -9 5 -9 M${x + 7} ${y - 6} q0 -9 -5 -9`, 'none', '#6c7787', 1.2)).join('') +
      R(152, 92, 16, 34, '#4f7fd1', 5, `stroke="${T}" stroke-width="1.5"`) + R(154, 85, 12, 8, '#33415f', 2)),
    hospital: () => lienzo(fondo('#e7f2f0', '#c3d3d4', 96) + R(18, 20, 44, 76, '#9fc4c2', 2, `stroke="${T}"`) + R(250, 14, 34, 34, BLANCO, 5, `stroke="${T}"`) + P('M267 20 v22 M256 31 h22', 'none', '#d8465a', 7) +
      [[44, 118], [140, 132], [70, 144]].map(([x, y], i) => R(x - 8, y - 4, 84, 8, '#d9dde6', 3) + R(x + 8, y - 17, 52, 15, ['#7aa7d8', '#c2803a', '#7a62c2'][i], 7, `stroke="${T}"`) + cabeza(x + 2, y - 12, 9) + P(`M${x + 60} ${y - 8} h14`, 'none', T, 5)).join('') +
      persona(270, 140, 1.05, { pelo: 'corto', pc: '#2e2e3a', c: '#33415f', cara: 'feliz', brazos: [[-32, -58], [16, -16]] }) + P('M270 88 l-3 13 3 7 3 -7 Z', '#d8465a')),
    cancha: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 66, 320, 84, '#5cae5a') + P('M16 78 H304 V142 H16 Z M160 78 V142', 'none', BLANCO, 2) + O(160, 110, 20, 'none', `stroke="${BLANCO}" stroke-width="2"`) + P('M16 94 H2 V128 H16 M304 94 h14 V128 h-14', 'none', BLANCO, 3) +
      [[52, 114, '#e8506a'], [94, 136, '#4f7fd1'], [124, 104, '#e8506a'], [196, 130, '#4f7fd1'], [232, 108, '#e8506a'], [272, 134, '#4f7fd1']].map(([x, y, c], i) => persona(x, y, 0.5, { c, pelo: i % 2 ? 'largo' : 'corto', brazos: [[-28, -44], [28, -30]] })).join('') + O(164, 128, 7, BLANCO, `stroke="${T}" stroke-width="1.5"`)),
    bus: () => lienzo(R(0, 0, 320, 150, '#cfe6f5') + R(0, 124, 320, 26, '#8f949e') + R(30, 26, 256, 94, '#ffb020', 14, `stroke="${T}" stroke-width="2"`) + [46, 94, 142, 190].map(x => R(x, 40, 40, 38, '#dff2fb', 5, `stroke="${T}"`) + R(x + 9, 60, 22, 18, '#5b6a8f', 5)).join('') + R(242, 40, 32, 74, '#dff2fb', 5, `stroke="${T}"`) + P('M258 40 v74 M30 92 h206', 'none', T, 1.4) + [80, 236].map(x => O(x, 122, 16, T) + O(x, 122, 6, '#c9ccd4')).join('') + reloj(300, 28, 14, 3, 0)),
    perro: () => lienzo(R(0, 0, 320, 150, '#e8f1fb') + E(150, 128, 120, 16, '#7aa7d8') + E(148, 104, 66, 30, '#c68a52', `stroke="${T}" stroke-width="1.6"`) + O(214, 94, 28, '#c68a52', `stroke="${T}" stroke-width="1.6"`) + P('M196 74 q-22 6 -14 38 q16 2 18 -30 Z', '#8a5a34', T, 1.4) + P('M214 90 q7 5 14 0', 'none', T, 2) + O(240, 100, 5, T) + P('M86 100 q-30 -8 -22 -28', 'none', '#c68a52', 10) + P('M254 52 h14 l-14 14 h14 M280 24 h18 l-18 18 h18', 'none', '#4f6fa8', 3)),
    'libro-lluvia': () => svg(320, 130, R(0, 0, 320, 130, '#22385f') + lluvia(30, 320, 112) + E(160, 118, 120, 8, '#3a5a8a') + P('M142 96 L134 114 h-10 M180 96 L188 114 h10', 'none', '#f5e9d0', 6) + R(124, 20, 74, 78, '#d8465a', 6, `stroke="${T}" stroke-width="2"`) + R(134, 20, 64, 70, '#fbf3df', 3, `stroke="${T}"`) + R(124, 20, 14, 78, '#a82f44', 4) + O(152, 48, 4, T) + O(180, 48, 4, T) + P('M154 68 q12 -10 24 0', 'none', T, 2.4) + P('M196 62 Q222 70 228 84', 'none', '#f5e9d0', 5) + R(212, 82, 44, 30, '#c68a52', 5, `stroke="${T}" stroke-width="2"`) + P('M224 82 q0 -12 20 0', 'none', T, 2.6) + R(212, 94, 44, 5, '#8a5a34')),
    'libro-ventana': () => svg(320, 120, R(0, 0, 320, 120, '#f6ead2') + R(150, 10, 130, 82, '#bfe3fb', 4, `stroke="${T}" stroke-width="2.5"`) + O(252, 34, 14, '#ffb020') + P('M215 10 V92', 'none', T, 2) + R(40, 92, 258, 9, '#a96f43', 2) + R(78, 28, 56, 62, '#d8465a', 5, `stroke="${T}" stroke-width="2"`) + R(86, 28, 48, 56, '#fbf3df', 3, `stroke="${T}"`) + O(100, 50, 3.4, T) + O(120, 50, 3.4, T) + P('M100 64 q10 9 20 0', 'none', T, 2.4) + P('M94 90 q-4 14 -14 18 M118 90 q4 14 14 18', 'none', T, 5)),
  };

  // ---------------------------------------------------------------------------------------------------------------- piezas
  // Cada tipo recibe (pieza, T(i) → letrero, K(marca)) y devuelve el cuerpo; `clase` añade variantes a la raíz.
  const p = (cls, t) => `<p class="${cls}">${t}</p>`;
  const resto = (z, desde, T, cls) => z.f.slice(desde).map((_, i) => p(cls, T(i + desde))).join('');
  const num = h => h.replace(/: (\d[\d ]*)(?![^<>]*>)(?=<|$)/, ': <b class="dib-num">$1</b>');
  const litros = () => svg(40, 40, gota(20, 22, 1.1), 'dib-gota');
  const TIPOS = {
    // Infografía: la casa partida, con una gota por cuarto.
    casa: (z, T, K) => p('dib-tit', T(0)) + `<div class="dib-techo" aria-hidden="true"></div><div ${K('gotas', 'dib-cuartos')} aria-hidden="true">${z.cuartos.map(([n, l], i) => `<span class="dib-cuarto c${i}" style="--g:${Math.min(100, Math.round(20 + l * 0.82))}%">${litros()}<small>${esc(n)}</small></span>`).join('')}</div>` + p('dib-cifra', T(1)) + resto(z, 2, T, 'dib-txt'),
    tabla: (z, T) => p('dib-tit', T(0)) + `<ul class="dib-filas">${z.f.slice(1, 1 + z.n).map((_, i) => `<li>${num(T(i + 1))}</li>`).join('')}</ul>` +
      (z.escala ? `<div class="dib-escala" aria-hidden="true">${[...'ABCDEFG'].map((l, i) => `<span class="e${i}${l === z.escala ? ' on' : ''}">${l}</span>`).join('')}</div>` : '') + resto(z, 1 + z.n, T, 'dib-nota'),
    barras: (z, T) => p('dib-tit', T(0)) + `<ul class="dib-medidas">${z.v.map((v, i) => `<li><span>${T(i + 1)}</span><i class="dib-barra ${z.c?.[i] || 'bien'}" style="--w:${Math.round(100 * v / Math.max(...z.v, z.tope || 0))}%" aria-hidden="true"></i></li>`).join('')}</ul>` + resto(z, 1 + z.v.length, T, 'dib-nota'),
    ducha: (z, T) => svg(320, 96, R(0, 0, 320, 96, '#e3f2fb', 10) + P('M20 96 V16 H62 v8', 'none', '#6c7787', 6) + P('M40 36 q22 -20 44 0 Z', '#9aa7b8', T0, 1.4) + [46, 54, 62, 70, 78].map((x, i) => P(`M${x} ${42 + i % 2 * 4} l${i - 2} 14 M${x + (i - 2) * 1.8} ${66 + i % 2 * 4} l${i - 2} 14`, 'none', '#38a3dd', 3)).join('') +
      P('M146 20 h44 M146 76 h44 M150 20 q0 20 18 28 q-18 8 -18 28 M186 20 q0 20 -18 28 q18 8 18 28', 'none', T0, 3) + P('M157 30 h22 l-11 14 Z M154 76 q14 -20 28 0 Z', '#ffb020') + O(262, 48, 28, '#ffd23f', `stroke="${T0}" stroke-width="2"`) + O(252, 40, 3.5, T0) + O(272, 40, 3.5, T0) + P('M246 56 q16 18 32 0', 'none', T0, 3)) +
      p('dib-tit', T(0)) + p('dib-txt', T(1)) + p('dib-txt', T(2)) + svg(320, 46, P('M134 0 h52 v18 h26 L160 46 108 18 h26 Z', '#2f86d6'), 'dib-art dib-flechota') +
      `<div class="dib-balde">${svg(70, 62, P('M10 18 Q35 -6 60 18', 'none', T0, 3) + P('M8 18 H62 L54 60 H16 Z', '#7aa7d8', T0, 2) + E(35, 18, 27, 5, '#38a3dd', `stroke="${T0}"`))}${p('dib-cifra', T(3))}</div>`,
    alerta: (z, T) => svg(320, 90, R(0, 0, 320, 90, '#fdecea', 10) + P('M24 28 H84 q14 0 14 16 v6', 'none', '#7d8ea3', 14) + R(50, 8, 8, 18, '#7d8ea3') + R(36, 4, 36, 8, '#33415f', 3) + gota(98, 70, 0.8) +
      R(180, 10, 112, 74, BLANCO, 6, `stroke="${T0}" stroke-width="1.6"`) + R(180, 10, 112, 16, '#b4232c', 6) + Array.from({ length: 21 }, (_, i) => { const x = 190 + (i % 7) * 15, y = 36 + Math.floor(i / 7) * 16; return R(x - 5, y - 6, 11, 12, '#eef0f6', 2) + P(`M${x - 4} ${y - 5} l9 10 M${x + 5} ${y - 5} l-9 10`, 'none', '#b4232c', 1.8); }).join('')) +
      p('dib-grito', T(0)) + resto(z, 1, T, 'dib-grande'),
    etiqueta: (z, T) => `<div class="dib-aparato">${svg(100, 110, R(0, 0, 100, 110, '#eef3f8', 10) + R(26, 12, 48, 34, BLANCO, 5, `stroke="${T0}" stroke-width="2"`) + R(44, 7, 12, 6, '#9aa7b8', 2) + P('M20 50 H80 Q80 78 60 82 V96 H40 V82 Q20 78 20 50 Z', BLANCO, T0, 2) + E(50, 51, 30, 6, '#cdeefd', `stroke="${T0}" stroke-width="1.5"`))}<div class="dib-sticker">${p('dib-tit', T(0))}${z.f.slice(1).map((_, i) => p('dib-txt', z.lupa ? T(i + 1).replace(z.lupa, `<span class="dib-lupa">${z.lupa}</span>`) : T(i + 1))).join('')}</div></div>`,
    pie: (z, T) => `<div class="dib-marca">${svg(40, 40, O(20, 20, 19, '#0f6fb5') + gota(20, 20, 0.95, '#bfe9ff'))}<div>${p('dib-tit', T(0))}${p('dib-txt', T(1))}</div></div>` + resto(z, 2, T, 'dib-gris'),
    qr: (z, T) => p('dib-tit', T(0)) + `<div class="dib-movil">${svg(90, 90, R(0, 0, 90, 90, BLANCO, 6) + [[6, 6], [60, 6], [6, 60]].map(([x, y]) => R(x, y, 24, 24, '#111') + R(x + 4, y + 4, 16, 16, BLANCO) + R(x + 8, y + 8, 8, 8, '#111')).join('') + Array.from({ length: 121 }, (_, i) => { const x = i % 11, y = Math.floor(i / 11); return (x < 5 && y < 5) || (x > 5 && y < 5) || (x < 5 && y > 5) || (i * 7 + x * y) % 3 ? '' : R(6 + x * 7.1, 6 + y * 7.1, 6, 6, '#111'); }).join('') + [[38, 8], [38, 22], [46, 34], [8, 40], [22, 46], [74, 40], [60, 52], [40, 62], [52, 74], [70, 66], [76, 78], [38, 48]].map(([x, y]) => R(x, y, 7, 7, '#111')).join(''), 'dib-codigo')}` +
      `<div class="dib-tel" aria-hidden="true"><span style="--h:78%"><i></i><small>tú</small></span><span style="--h:52%"><i></i><small>tu cuadra</small></span></div></div>` + resto(z, 1, T, 'dib-txt'),
    // Cómic: cartelas arriba, globos, el dibujo y encima las onomatopeyas y los letreros de la pared.
    vineta: (z, T, K) => {
      const de = re => z.f.map((_, i) => i).filter(i => re.test(z.g[i]));
      const globo = i => { const [k, lado = 'izq'] = z.g[i].split(':'); return `<p ${z.tapa === i ? K('tapa', `dib-g ${k} ${lado} encima`) : `class="dib-g ${k} ${lado}"`}>${T(i)}</p>`; };
      const cartela = i => p('dib-cartela', T(i));
      return de(/^cartela(?!:abajo)/).map(cartela).join('') + (de(/^(liso|cuadrado|redondo|grito|nube)/).length ? `<div class="dib-globos">${de(/^(liso|cuadrado|redondo|grito|nube)/).map(globo).join('')}</div>` : '') +
        `<div class="dib-escena">${ESCENAS[z.esc](K)}${de(/^ono/).map(i => p(`dib-ono ${z.g[i].split(':')[1] || 'der'}`, T(i))).join('')}${de(/^letrero/).map(i => p(`dib-letrero ${z.g[i].split(':')[1] || 'der'}`, T(i))).join('')}</div>` + de(/^cartela:abajo/).map(cartela).join('');
    },
    portada: (z, T) => `<div class="dib-cabecera" aria-hidden="true"><span>${esc(z.medio)}</span></div>` + p('dib-cabeza', T(0)) +
      svg(320, 74, R(0, 0, 320, 74, '#cfe6f5', 8) + casa(14, 52, 44, 28, '#f3d9a4') + casa(258, 52, 44, 28, '#f1c1b0') + R(0, 52, 320, 22, '#8f949e') + persona(96, 66, 0.46, { c: '#e8506a' }) + persona(228, 68, 0.5, { c: '#7a62c2', pelo: 'largo' }) + [140, 178].map(x => O(x, 60, 10, 'none', `stroke="${T0}" stroke-width="2.4"`)).join('') + P('M140 60 L152 44 H170 L178 60 M152 44 l8 16 H140 M170 44 l-3 -7 h6', 'none', '#b4232c', 2.6)) + `<p class="dib-columna">${z.f.slice(1).map((_, i) => T(i + 1)).join(' ')}</p>`,
    opinion: (z, T) => `<figure class="dib-retrato">${svg(320, 108, R(0, 0, 320, 108, '#f6ead2', 8) + R(168, 14, 136, 94, '#c8553d', 4) + R(180, 40, 44, 68, '#7a4f2c') + R(234, 40, 60, 38, '#cdeefd', 3, `stroke="${T0}"`) + [246, 264, 282].map(x => arepa(x, 68, 8, 4)).join('') + P('M164 30 H308 L300 16 H172 Z', '#ffd23f', T0, 1.4) + persona(70, 108, 1.1, { pelo: 'largo', c: '#2f9e8f', delantal: true, brazos: [[-20, -18], [24, -30]] }) + [122, 150].map(x => R(x - 13, 82, 26, 4, '#a96f43') + P(`M${x} 86 v20 M${x - 8} 106 h16`, 'none', '#8a5a34', 3) + taza(x, 81, 0.6)).join(''))}<figcaption>${T(z.f.length - 1)}</figcaption></figure>` + `<blockquote>${z.f.slice(0, -1).map((_, i) => T(i)).join(' ')}</blockquote>`,
    // Carta o nota pegada. v: 'papel' | 'corcho' | 'azul' | 'redaccion'; cab: el primer letrero es el encabezado; firma: el último firma.
    carta: (z, T) => {
      const ini = z.cab ? 1 : 0, fin = z.firma ? z.f.length - 1 : z.f.length;
      return `<div class="dib-hojita">${z.v === 'corcho' ? '<i class="dib-pin" aria-hidden="true"></i>' : ''}${z.mancha ? '<i class="dib-mancha" aria-hidden="true"></i>' : ''}${z.cab ? p('dib-tit', T(0)) : ''}<p class="dib-cuerpo">${z.f.slice(ini, fin).map((_, i) => T(i + ini)).join(' ')}</p>${z.firma ? p('dib-firma', T(z.f.length - 1)) : ''}</div>`;
    },
    mapa: (z, T, K) => {
      const autos = n => svg(120, 30, Array.from({ length: n }, (_, i) => R(4 + i * 29, 10, 22, 11, ['#e8506a', '#4f7fd1', '#ffb020', '#7a62c2'][i % 4], 4, `stroke="${T0}"`) + O(9 + i * 29, 22, 3, T0) + O(21 + i * 29, 22, 3, T0)).join(''), 'dib-autos');
      const nubeR = svg(70, 40, `<g fill="#9aa0ab">${O(22, 24, 13, '#9aa0ab')}${O(38, 18, 15, '#9aa0ab')}${O(52, 26, 12, '#9aa0ab')}${R(20, 24, 34, 14, '#9aa0ab', 7)}</g>`, 'dib-nube');
      const manzanas = '<i class="dib-manzanas" aria-hidden="true"></i>';
      return `<div class="dib-plano"><div ${K('roja', 'dib-calle roja')}>${autos(4)}${p('dib-txt', T(2))}</div>${manzanas}<div ${K('verde', 'dib-calle verde')}>${svg(46, 52, arbol(23, 50, 0.85), 'dib-arbolito')}<div>${p('dib-tit', T(0))}${p('dib-txt', T(1))}</div></div>${manzanas}<div class="dib-calle roja">${nubeR}${p('dib-txt', T(3))}</div></div>`;
    },
    cartel: (z, T) => `<div class="dib-poster">${p('dib-g liso centro', T(0))}${ESCENAS['libro-lluvia']()}${resto(z, 1, T, 'dib-amarillo')}</div>`,
    linea: (z, T) => {
      const tope = Math.max(...z.v), pts = z.v.map((v, i) => [40 + i * 80, 108 - 92 * v / tope]);
      return p('dib-tit', T(0)) + p('dib-aviso', T(1 + z.v.length)) + svg(320, 120, R(0, 0, 320, 120, '#ffffff', 8) + P('M12 108 H308', 'none', '#9aa3b5', 1.5) + pts.map(([x]) => P(`M${x} 108 V14`, 'none', '#e4e7ef', 1)).join('') + P(`M${pts.map(q => q.join(' ')).join(' L')}`, 'none', '#1d6fd0', 3.5) + pts.map(([x, y]) => O(x, y, 5, '#1d6fd0', `stroke="${BLANCO}" stroke-width="2"`)).join('') + P('M200 4 V44 M193 35 L200 45 L207 35', 'none', '#b4232c', 3)) +
        `<ul class="dib-semanas">${z.v.map((_, i) => `<li>${T(i + 1)}</li>`).join('')}</ul>` + resto(z, 2 + z.v.length, T, 'dib-grande');
    },
    notita: (z, T) => `<div class="dib-hojita mano">${p('dib-cuerpo', `${T(0)} ${T(1)}`)}${ESCENAS['libro-ventana']()}${p('dib-nino', T(2))}<div class="dib-respuesta">${p('dib-tit', T(3))}${svg(150, 46, P('M4 26 H100 M90 16 L102 26 L90 36', 'none', '#b4232c', 4) + R(112, 4, 30, 40, '#9c6b43', 3, `stroke="${T0}" stroke-width="1.5"`) + O(136, 25, 2, '#ffd23f') + P('M52 20 C40 12 44 3 52 9 C60 3 64 12 52 20 Z', '#e8506a'))}</div></div>`,
    anuncio: (z, T) => p('dib-enormidad', T(0)) + svg(320, 90, R(0, 0, 320, 90, '#fff3c4', 10) + E(160, 52, 52, 30, '#f59ab5', `stroke="${T0}" stroke-width="2"`) + O(206, 46, 18, '#f59ab5', `stroke="${T0}" stroke-width="2"`) + E(222, 50, 9, 7, '#e87898', `stroke="${T0}"`) + O(208, 38, 2.6, T0) + P('M196 56 q8 7 16 1', 'none', T0, 2) + P('M192 28 l8 -12 8 14 Z', '#f59ab5', T0, 1.6) + P('M130 76 v10 M150 80 v8 M172 80 v8 M190 76 v10', 'none', '#e87898', 8) + R(146, 20, 24, 5, T0, 2) + O(158, 8, 8, '#ffd23f', `stroke="${T0}" stroke-width="1.5"`) + P('M70 30 l12 8 M66 52 h14 M250 30 l-12 8 M256 52 h-14', 'none', '#ffb020', 4)),
    menuda: (z, T) => resto(z, 0, T, 'dib-gris'),
    // ---- piezas cortas de la explicación ----
    titular: (z, T) => p('dib-cabeza', T(0)) + (z.esc ? ESCENAS[z.esc]() : '') + resto(z, 1, T, 'dib-txt'),
    dato: (z, T) => resto(z, 0, T, 'dib-cifra'),
    voz: (z, T) => `<div class="dib-quien">${svg(44, 48, R(7, 30, 30, 18, z.c || '#7a62c2', 8) + cabeza(22, 20, 15, '#4a3222', z.cara || 'feliz'))}<div>${resto(z, 0, T, 'dib-g liso izq')}</div></div>`,
    foto: (z, T) => `<figure class="dib-marco">${ESCENAS[z.esc]()}${z.f?.length ? `<figcaption>${z.f.map((_, i) => T(i)).join(' ')}</figcaption>` : ''}</figure>`,
    enorme: (z, T) => resto(z, 0, T, 'dib-enormidad'),
    rojo: (z, T) => resto(z, 0, T, 'dib-grande'),
    globo: (z, T) => (z.g === 'cartela' ? p('dib-cartela', T(0)) : `<div class="dib-quien ${z.g}">${svg(44, 48, R(7, 30, 30, 18, z.c || '#2f9e8f', 8) + cabeza(22, 20, 15, z.calvo ? 'none' : '#4a3222', z.g === 'grito' ? 'serio' : 'feliz') + (z.g === 'grito' ? E(22, 28, 6, 5, '#7a1f2b') : ''))}<div>${p(`dib-g ${z.g} izq`, T(0))}</div></div>`),
    mensaje: (z, T) => resto(z, 0, T, 'dib-chat'),
    flecha: (z, T) => `<div class="dib-causa">${p('dib-txt', T(0))}${svg(60, 24, P('M2 12 H46 M36 3 L48 12 L36 21', 'none', '#2f86d6', 5))}${p('dib-txt', T(1))}</div>`,
    yogur: (z, T) => `<div class="dib-envase">${p('dib-enormidad', T(0))}${svg(160, 74, R(0, 0, 160, 74, '#e8f1fb', 8) + P('M52 14 H108 L100 68 H60 Z', BLANCO, T0, 2) + R(48, 7, 64, 9, '#4f7fd1', 4, `stroke="${T0}"`) + O(80, 42, 12, '#e8506a') + P('M80 30 q4 -8 10 -7', 'none', '#3e9b55', 3))}${resto(z, 1, T, 'dib-gris')}</div>`,
    jugo: (z, T) => `<div class="dib-envase">${svg(320, 108, R(0, 0, 320, 108, '#f3e4f2', 8) + [[70, 52, 30], [128, 40, 36], [196, 56, 34], [252, 40, 28], [160, 78, 24], [96, 82, 20]].map(([x, y, r]) => Array.from({ length: 9 }, (_, i) => O(x + [0, -1, 1, -1, 1, 0, 0, -1.4, 1.4][i] * r * 0.45, y + [0, -0.7, -0.7, 0.7, 0.7, -1.1, 1.1, 0, 0][i] * r * 0.45, r * 0.36, i % 2 ? '#5b1f6b' : '#7a2f8f', 'stroke="#3a1046"')).join('') + P(`M${x} ${y - r * 0.8} q8 -12 18 -9`, 'none', '#3e9b55', 4)).join(''))}${p('dib-tit', T(0))}${resto(z, 1, T, 'dib-gris')}</div>`,
    grupo: z => z.partes.map(q => pieza(q, null, { alt: false })).join(''),
  };

  function pieza(z, F, o = {}) {
    const T = i => (F ? F(i) : fmt(z.f[i])), K = marcador(o.luz);
    const alt = o.alt === false || !z.alt ? '' : `<span class="dib-alt">${esc(z.alt)}</span>`;
    return `<div class="dib dib-${z.t}${z.bn ? ' bn' : ''}${z.t === 'carta' ? ` ${z.v}` : ''}">${alt}${TIPOS[z.t](z, T, K)}</div>`;
  }
  const marcas = z => [...pieza(z).matchAll(/data-m="([\w-]+)"/g)].map(m => m[1]);
  // De la luz de un ejercicio, las partes dibujadas del párrafo n.
  const deLuz = (luz, n) => (luz || []).filter(l => l[0] === n && l[1][0] === '#').map(l => l[1].slice(1));

  // Piezas sueltas para otros kits (los cómics de js/games/lc-kit.js): personas, robot y algunos objetos, con tonos de piel y pelo.
  const PIELES = [PIEL, '#c68a5e', '#8d6a58'], PELOS = ['#4a3222', '#1f1a17', '#7a5230', '#c9ccd6', '#b4532f'];
  return { TIPOS, ESCENAS, pieza, marcas, deLuz, persona, robot, cabeza, gato, PIELES, PELOS, svg };
})();
