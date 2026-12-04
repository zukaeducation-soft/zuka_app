// Atmósfera de la lección (spec 2026-12-04-matematicas-lista): detrás de la explicación, cada mundo de Matemáticas del Preicfes
// lleva un motivo propio dibujado a línea fina (rectas que suben, parábolas, cubos, una balanza…) que se mueve muy despacio y
// se desplaza un poco al pasar de paso. Es adorno: no lleva texto, no recibe toques y se queda quieto con «reducir movimiento».
// Los colores salen de la lección (clases .atm-*, final de css/explora.css): aquí no se escribe ninguno.
// Va después de explora-viva.js.
const ATM = (() => {
  const W = 360, H = 640;
  const n = v => Math.round(v * 10) / 10;
  const L = (x1, y1, x2, y2, c = '') => `<line class="atm-l ${c}" x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"/>`;
  const P = (d, c = '') => `<path class="atm-l ${c}" d="${d}"/>`;
  const C = (x, y, r, c = 'atm-p') => `<circle class="${c}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
  const R = (x, y, w, h, c = 'atm-l') => `<rect class="${c}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="2"/>`;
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

  const A = {
    W, H, motivos,
    // El mundo de una lección de Matemáticas del Preicfes («icf-ma-<mundo>-N»), o null.
    de: id => { const m = /^icf-ma-([a-z]+)-\d+$/.exec(String(id)); return m && motivos[m[1]] ? m[1] : null; },
    svg: mundo => (motivos[mundo] ? `<svg class="atm" data-atm="${mundo}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g class="atm-capa">${motivos[mundo]()}</g></svg>` : ''),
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
