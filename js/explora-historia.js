// Ilustraciones de las historias que abren y cierran una lección con el molde narrado (spec 2026-12-27-clases-narradas).
// Planas, siempre de noche (se ven igual en los dos temas) y sin colores aquí: las clases .hi están en css/historias.css.
// Son cadenas de SVG para una escena `dibujo` de 340 de ancho; una figura va en un grupo data-bio para que entre entera.
const HIS = (() => {
  const n = x => Math.round(x * 100) / 100;
  const p = (d, cls, mas = '') => `<path class="hi ${cls}" d="${d}"${mas}/>`;
  const c = (x, y, r, cls) => `<circle class="hi ${cls}" cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}"/>`;
  const r = (x, y, w, h, cls, rx = 0) => `<rect class="hi ${cls}" x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${rx}"/>`;
  const e = (x, y, a, b, cls) => `<ellipse class="hi ${cls}" cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}"/>`;
  const l = (x1, y1, x2, y2, cls = 'li') => `<line class="hi ${cls}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/>`;
  const t = (x, y, s, cls = '', a = 'middle') => `<text class="xt ht ${cls}" x="${n(x)}" y="${n(y)}" style="text-anchor:${a}">${s}</text>`;
  const g = (x, y, s, cuerpo, rot = 0, xk = 'g') => `<g data-bio="" data-xk="${xk}" transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${n(s)})">${cuerpo}</g>`;
  const f = (o, s, xk = 'f') => (o > 0.01 ? `<g data-xk="${xk}" opacity="${n(Math.min(1, o))}">${s}</g>` : '');
  const ESTRELLAS = [[24, 22, 1.2], [58, 44, 0.9], [120, 18, 1.1], [152, 40, 0.8], [204, 16, 1.2], [244, 46, 0.9], [318, 60, 1], [96, 62, 0.8], [300, 18, 0.8], [180, 66, 0.8]];
  const K = {
    p, c, r, e, l, t, g, f,
    noche: (alto, o = {}) => r(0, 0, 340, alto, 'cielo', 14) + ESTRELLAS.map(q => c(...q, 'luz')).join('') + (o.luna ? c(o.luna[0], o.luna[1], 15, 'luna') + c(o.luna[0] + 6, o.luna[1] - 4, 13, 'cielo') : ''),
    suelo: (y, alto, cls = 'tierra') => p(`M0 ${y} H340 V${alto - 14} Q340 ${alto} 326 ${alto} H14 Q0 ${alto} 0 ${alto - 14} Z`, cls),
    // Persona de pie sobre (x, y), de unos 74 de alto. o: { tela 1–3, piel 1–2, pelo: corto | barba | gorro | largo | casco, mano: [dx, dy] }.
    persona(x, y, s = 1, o = {}) {
      const T = `tela${o.tela || 1}`, PI = `piel${o.piel || 1}`, m = o.mano || [13, -30];
      const pelo = { corto: p('M-9 -66 Q-10 -78 0 -78 Q10 -78 9 -66 Q5 -72 0 -72 Q-6 -72 -9 -66 Z', 'pelo'), barba: p('M-9 -66 Q-10 -78 0 -78 Q10 -78 9 -66 Q5 -72 0 -72 Q-6 -72 -9 -66 Z M-8 -62 Q-8 -48 0 -47 Q8 -48 8 -62 Q4 -57 0 -57 Q-4 -57 -8 -62 Z', 'pelo'),
        gorro: p('M-10 -68 Q-12 -82 1 -82 Q14 -82 10 -68 Z', 'papel') + p('M-10 -68 H11 V-64 H-10 Z', 'gris'), largo: p('M-10 -54 Q-13 -78 0 -78 Q13 -78 10 -54 L7 -54 Q8 -72 0 -72 Q-8 -72 -7 -54 Z', 'pelo') }[o.pelo || 'corto'];
      return g(x, y, s, e(0, 1, 15, 3, 'sombra') + p('M-7 0 L-6 -24 H6 L7 0 H2 L0 -18 L-2 0 Z', 'gris2') + p('M-11 -20 Q-12 -50 0 -52 Q12 -50 11 -20 Z', T) + p('M0 -52 Q12 -50 11 -20 H4 Z', 'velo')
        + r(-3, -57, 6, 8, PI) + c(0, -65, 9, PI) + (pelo || '') + `<path class="hi brazo ${T}" d="M6 -44 Q${n((m[0] + 12) / 2 + 3)} ${n((m[1] - 40) / 2 + 4)} ${n(m[0])} ${n(m[1])}"/>` + c(m[0], m[1], 3, PI));
    },
    arbol: (x, y, s = 1) => g(x, y, s, p('M-7 0 Q-3 -30 -5 -52 H5 Q3 -30 8 0 Z', 'tronco') + c(-20, -58, 20, 'hoja2') + c(20, -56, 21, 'hoja2') + c(0, -74, 25, 'hoja') + c(-9, -80, 10, 'velo2')),
    // Cigarra vista desde arriba, mirando hacia arriba; bajo tierra (ninfa) sin alas.
    cigarra: (x, y, s = 1, rot = 0) => g(x, y, s, p('M-3 -4 Q-15 2 -9 17 Q-3 12 -1 0 Z M3 -4 Q15 2 9 17 Q3 12 1 0 Z', 'ala') + e(0, 2, 4.6, 10, 'bicho') + e(0, -8, 6.4, 4, 'bicho') + c(-5, -9.5, 2, 'ojo') + c(5, -9.5, 2, 'ojo'), rot),
    ninfa: (x, y, s = 1) => g(x, y, s, e(0, 0, 9, 5.4, 'ninfa') + e(8, 0, 4, 3.6, 'ninfa') + c(10, -1.4, 1.1, 'pelo') + p('M-3 4 L-6 9 M2 5 L1 10 M7 3 L9 8', 'lin')),
    hoja: (x, y, w, h, lineas) => r(x, y, w, h, 'papel', 4) + r(x, y, 5, h, 'gris', 2) + lineas.map(([s, o = 1], i) => f(o, `<text class="xt tinta" x="${n(x + w / 2 + 3)}" y="${n(y + 20 + i * 18)}" style="text-anchor:middle">${s}</text>`)).join(''),
    carro: (x, y, s = 1) => g(x, y, s, p('M40 -14 L150 -34 V10 Z', 'faro') + e(0, 1, 42, 4, 'sombra') + p('M-40 -8 Q-41 -21 -26 -22 L-14 -36 H12 L25 -22 Q40 -21 41 -8 Z', 'tela1') + p('M-20 -23 L-11 -33 H-1 V-23 Z M3 -33 H10 L19 -23 H3 Z', 'vidrio') + c(-22, -6, 8, 'pelo') + c(-22, -6, 3, 'gris') + c(22, -6, 8, 'pelo') + c(22, -6, 3, 'gris') + c(39, -15, 2.6, 'luna')),
    // Molécula de ADN de largo w, acostada.
    adn(x, y, w = 40, a = 5) { const q = s => { let d = ''; for (let k = 0; k <= 16; k++) d += `${k ? 'L' : 'M'}${n(x + w * k / 16)} ${n(y + s * a * Math.sin(k / 16 * Math.PI * w / 18))}`; return d; }; return p(q(1), 'hebra1') + p(q(-1), 'hebra2'); },
    tortuga: (x, y, s = 1) => g(x, y, s, e(2, 1, 19, 3, 'sombra') + r(-11, -7, 6, 8, 'hoja', 2) + r(7, -7, 6, 8, 'hoja', 2) + p('M12 -9 Q17 -18 23 -15 Q28 -12 24 -8 Q18 -5 12 -6 Z', 'hoja') + c(22, -12.5, 1.1, 'pelo') + p('M-17 -6 Q-15 -23 0 -23 Q15 -23 16 -6 Z', 'hoja2') + p('M-7 -6 L-5 -21 M6 -6 L4 -21 M-16 -11 H15', 'lin')),
    // Corredor griego; paso: ángulo de las piernas, de 0 a 1.
    corredor(x, y, s = 1, paso = 1) { const a = 13 * paso; return g(x, y, s, e(0, 1, 16, 3, 'sombra') + p(`M0 -24 L${n(a)} -13 L${n(a - 3)} 0 M0 -24 L${n(-a * 0.7)} -12 L${n(-a - 5)} -4`, 'pierna') + p('M-8 -22 Q-7 -48 3 -50 Q12 -46 8 -22 Z', 'papel') + p('M3 -44 L13 -34 L20 -40 M1 -44 L-9 -36 L-6 -28', 'pierna') + c(6, -58, 8, 'piel1') + p('M-3 -58 Q-5 -71 8 -69 Q17 -67 14 -61 L-1 -57 Z', 'luna') + p('M-3 -64 Q2 -80 14 -71 Q6 -73 0 -62 Z', 'ojo')); },
    // Celdas de un panal: el centro y k anillos (con fracción, el último va apareciendo). Devuelve también [x, y, anillo] de cada una.
    celdas(cx, cy, u, N) { const o = []; for (let q = -N; q <= N; q++) for (let s = -N; s <= N; s++) { const k = (Math.abs(q) + Math.abs(s) + Math.abs(q + s)) / 2; if (k <= N) o.push([cx + u * Math.sqrt(3) * (q + s / 2), cy + u * 1.5 * s, k]); } return o.sort((a, b) => a[2] - b[2]); },
    hexa: (x, y, u, cls) => `<polygon class="hi ${cls}" points="${[30, 90, 150, 210, 270, 330].map(a => `${n(x + u * Math.cos(a * Math.PI / 180))},${n(y + u * Math.sin(a * Math.PI / 180))}`).join(' ')}"/>`,
  };
  // Más figuras (Aritmética). Todas apoyan en (x, y) por abajo, menos planeta, lupa y reloj, que van centradas.
  Object.assign(K, {
    planeta: (x, y, q, cls = 'azul', anillo) => g(x, y, 1, c(0, 0, q, cls) + p(`M${n(-q * 0.94)} ${n(q * 0.34)} A${n(q)} ${n(q)} 0 0 0 ${n(q * 0.94)} ${n(q * 0.34)} A${n(q * 1.5)} ${n(q * 1.5)} 0 0 1 ${n(-q * 0.94)} ${n(q * 0.34)} Z`, 'velo') + (anillo ? `<ellipse class="hi lio fino" cx="0" cy="0" rx="${n(q * 1.8)}" ry="${n(q * 0.5)}"/>` : '')),
    casa: (x, y, s = 1, cls = 'barro') => g(x, y, s, r(-26, -34, 52, 34, cls) + p('M-32 -34 L0 -58 L32 -34 Z', 'rojo2') + r(-7, -20, 14, 20, 'gris2') + r(12, -26, 9, 9, 'faro')),
    barco: (x, y, s = 1) => g(x, y, s, p('M-40 -14 H40 L30 2 H-30 Z', 'barro2') + r(-2, -70, 4, 56, 'tronco') + p('M4 -68 Q34 -46 4 -22 Z', 'papel') + p('M-4 -62 Q-30 -44 -4 -24 Z', 'papel')),
    piramide: (x, y, s = 1) => g(x, y, s, p('M-60 0 L0 -70 L60 0 Z', 'oro') + p('M0 -70 L60 0 H18 Z', 'velo')),
    columna: (x, y, s = 1) => g(x, y, s, r(-13, -6, 26, 6, 'papel') + r(-9, -62, 18, 56, 'papel') + r(-4, -62, 2, 56, 'gris') + r(3, -62, 2, 56, 'gris') + r(-14, -69, 28, 7, 'papel')),
    libro: (x, y, s = 1) => g(x, y, s, p('M0 -4 Q-16 -14 -34 -8 V-34 Q-16 -40 0 -30 Q16 -40 34 -34 V-8 Q16 -14 0 -4 Z', 'papel') + l(0, -30, 0, -4, 'lin') + [-26, -20, -14].map(k => l(-28, k, -6, k + 1, 'lin') + l(6, k + 1, 28, k, 'lin')).join('')),
    mesa: (x, y, s = 1) => g(x, y, s, r(-50, -30, 100, 6, 'barro2', 2) + r(-44, -24, 6, 24, 'barro2') + r(38, -24, 6, 24, 'barro2')),
    lupa: (x, y, s = 1) => g(x, y, s, l(11, 11, 28, 28, 'lig grueso') + c(0, 0, 17, 'gris') + c(0, 0, 13, 'vidrio') + c(-4, -4, 4, 'brillo')),
    reloj: (x, y, s = 1, h = 10, m = 10) => g(x, y, s, c(0, 0, 24, 'gris2') + c(0, 0, 20, 'papel') + l(0, 0, 10 * Math.sin((h + m / 60) * Math.PI / 6), -10 * Math.cos((h + m / 60) * Math.PI / 6), 'lig') + l(0, 0, 15 * Math.sin(m * Math.PI / 30), -15 * Math.cos(m * Math.PI / 30), 'lig fino') + c(0, 0, 2, 'negro')),
  });
  // Cada figura lleva su nombre: el motor VIVA empareja por él y no confunde a una persona con una cigarra al cambiar de momento.
  for (const k of ['persona', 'arbol', 'cigarra', 'ninfa', 'carro', 'tortuga', 'corredor', 'planeta', 'casa', 'barco', 'piramide', 'columna', 'libro', 'mesa', 'lupa', 'reloj']) { const dib = K[k]; K[k] = (...a) => dib(...a).replace('data-xk="g"', `data-xk="${k}"`); }
  return K;
})();

// Una vuelta por el mundo: cuadros que se turnan. `v.s` dice en cuál va (0, 1, 2…); entre uno y otro se funden.
const hisVueltas = (cuadros, alto = 180) => ({
  alto, v: { s: 0, t: 1 }, mandos: {}, calc: () => ({}), lee: () => '', dice: () => '',
  dib: (v, K) => HIS.noche(alto) + cuadros.map((q, i) => HIS.f(1 - Math.abs(v.s - i) * 2.2, q(K, v), `cuadro${i}`)).join(''),
});
