// Laboratorios inmersivos de Matemáticas y Sociales del Preicfes (spec 2026-12-27-icfes-inmersivo; motor en js/explora-inmersa.js).
(() => {
  const N = INM.num, G = INM.mundos, az = INM.azar;

  // ---- Un tiro al aro: la parábola y = −a(x − h)² + k sale de la mano (0, 2) y el aro está en (4.6, 3.05).
  const ARO = [4.6, 3.05];
  const tiro = v => { const a = (v.k - 2) / v.h ** 2; return { a, y: x => v.k - a * (x - v.h) ** 2 }; };
  G.tiro = {
    titulo: 'Un tiro al aro', v: { h: 1.6, k: 3.6 }, dura: 2.1,
    mandos: { h: { n: 'Lugar del punto más alto (h)', u: 'm', min: 1.4, max: 4, paso: 0.1, c: 'c' }, k: { n: 'Altura máxima (k)', u: 'm', min: 2.6, max: 6, paso: 0.1, c: 'a' } },
    calc(v) { const q = tiro(v), yAro = q.y(ARO[0]); return { a: q.a, yAro, entra: Math.abs(yAro - ARO[1]) <= 0.1, xf: v.h + Math.sqrt(v.k / q.a) }; },
    lee: (v, r) => `$y = -${N(r.a, 3)}\\,(x - ${N(v.h)})^2 + ${N(v.k)}$`,
    dice: (v, r) => (r.entra ? 'Entra. El vértice da el punto más alto; el menos de adelante hace que abra hacia abajo.' : r.yAro > ARO[1] ? `Se pasa: al llegar al aro va a ${N(r.yAro, 1)} m, y el aro está a 3.05 m.` : `Se queda corto: al llegar al aro va a ${N(Math.max(0, r.yAro), 1)} m, y el aro está a 3.05 m.`),
    datos: (v, r) => [{ n: 'Eje', x: `x = ${N(v.h)}`, c: 'c' }, { n: 'Máximo', x: `${N(v.k)} m`, c: 'a' }, { n: 'En el aro', x: `${N(Math.max(0, r.yAro), 2)} m`, c: 'd' }],
    aspecto: 1.5, camara: { en: [-3.2, 4.4, 12], mira: [0.2, 2.6, 0] },
    monta(T, K) {
      const c = { son: false, prev: [] }; T.piso({ y: -0.31 }); T.caja({ t: [10.5, 0.3, 6], c: 'n', en: [0, -0.15, 0], redondo: 0.2, rugoso: 0.25, propia: 0.3 });
      T.toro({ r: 1.6, grosor: 0.03, c: 'blanco', rot: [Math.PI / 2, 0, 0], en: [-3.2, 0.02, 0], sombra: false }); c.X = x => -3.2 + x * 1.4; const xa = c.X(ARO[0]);
      // tablero, aro y malla
      K.varilla([xa + 1.2, 0, 0], [xa + 1.2, 3.6, 0], 0.09, { metal: 0.6 }); K.varilla([xa + 1.2, 3.55, 0], [xa + 0.55, 3.55, 0], 0.06, { metal: 0.6 }); T.caja({ t: [0.08, 1.25, 2.1], c: 'blanco', opac: 0.28, en: [xa + 0.5, 3.75, 0], redondo: 0.02 }); T.caja({ t: [0.03, 0.55, 0.7], c: 'a', en: [xa + 0.44, 3.5, 0], redondo: 0.02, opac: 0.7 });
      T.toro({ r: 0.34, grosor: 0.035, c: 'd', metal: 0.5, rot: [Math.PI / 2, 0, 0], en: [xa, ARO[1], 0] }); K.varilla([xa + 0.34, ARO[1], 0], [xa + 0.48, ARO[1], 0], 0.04, { c: 'd' });
      c.red = T.grupo({ en: [xa, ARO[1], 0] }); for (let k = 0; k < 12; k++) for (const s of [-1, 1]) K.varilla([0.33 * Math.cos(k * 0.524), 0, 0.33 * Math.sin(k * 0.524)], [0.2 * Math.cos((k + s) * 0.524), -0.5, 0.2 * Math.sin((k + s) * 0.524)], 0.01, { c: 'blanco', dentro: c.red });
      // quien lanza: una figura simple con los brazos arriba
      const p = T.grupo({ en: [-3.45, 0, 0] }); T.esfera({ r: 0.2, c: 'b1', en: [0, 1.6, 0], dentro: p }); K.torno([[0, 0.72], [0.22, 0.74], [0.28, 1.25], [0.14, 1.38], [0, 1.4]], { c: 'a', dentro: p }); for (const z of [-0.12, 0.12]) { K.varilla([0, 0.8, z], [0, 0, z], 0.08, { c: 'n1', dentro: p }); K.varilla([0, 1.28, z * 2], [0.22, 1.85, z], 0.055, { c: 'b1', dentro: p }); }
      c.b = T.esfera({ r: 0.2, c: 'oro', rugoso: 0.6 }); for (const r of [[0, 0, 0], [Math.PI / 2, 0, 0], [0, Math.PI / 2, 0]]) T.toro({ r: 0.2, grosor: 0.007, c: 'n', rot: r, dentro: c.b, sombra: false });
      c.ras = K.rastro(26, { c: 'd', r: 0.055, brillo: true }); c.fan = K.rastro(26, { c: 'gris', r: 0.04, opac: 0.6 }); c.eje = T.caja({ t: [0.02, 1, 2.2], c: 'c', opac: 0.28, sombra: false }); c.v = T.esfera({ r: 0.1, c: 'a', brillo: true }); c.vieja = null; return c;
    },
    cambia(c, v, r) { if (c.pts) c.fan.pinta(c.pts); c.pts = Array.from({ length: 26 }, (_, i) => { const x = i / 25 * (r.entra ? ARO[0] : r.xf); return [c.X(x), tiro(v).y(x), 0]; }); c.eje.scale.y = v.k; c.eje.position.set(c.X(v.h), v.k / 2, 0); c.v.position.set(c.X(v.h), v.k, 0); },
    cuadro(c, v, r, t) {
      const f = r.entra ? ARO[0] : r.xf, u = Math.min(1, t / 1.3), x = u * f, y = tiro(v).y(x), cae = r.entra && u >= 1 ? Math.min(2.85, 5 * (t - 1.3) ** 2 * 1.4 + (t - 1.3) * 2) : 0; c.b.position.set(c.X(x), Math.max(0.2, y - cae), 0); c.b.rotation.z = -t * 5; c.ras.pinta(c.pts || [], Math.ceil(u * 26));
      const m = r.entra && u >= 1 ? Math.max(0, 1 - (t - 1.3) * 2) : 0; c.red.scale.set(1 + 0.15 * m, 1 + 0.35 * m, 1 + 0.15 * m); if (u < 1) c.son = false; else if (!c.son) { c.son = true; r.entra ? XS.merge?.() : XS.pop?.(); }
    },
    grafs(v, r) { const q = tiro(v); return [{ x: { n: 'Distancia x (m)', de: 0, a: 6, paso: 1 }, y: { n: 'Altura y (m)', de: 0, a: 6, paso: 1 }, marcas: [], curvas: [{ p: [[v.h, 0], [v.h, v.k]], c: 'c', cls: 'fan' }, { p: INM.curva(q.y, 0, Math.min(6, r.xf)), c: 'a' }, { p: [[4.35, 3.05], [4.85, 3.05]], c: 'd', n: 'aro', lado: 'start', en: [4.95, 2.9] }], asas: [{ k: 'h', en: [v.h, 0], c: 'c', de: x => x }, { k: 'k', en: [v.h, v.k], c: 'a', de: (x, y) => y }], punto(_, _r, t) { const x = Math.min(1, t / 1.3) * (r.entra ? ARO[0] : Math.min(6, r.xf)); return [x, Math.max(0, q.y(x)), 'd']; } }]; },
  };

  // ---- Una pelota lanzada derecho hacia arriba: el camino es una recta; la gráfica, una parábola. h = vt − 5t².
  G.arriba = {
    titulo: 'Una pelota lanzada hacia arriba', v: { v0: 10 }, dura: v => v.v0 / 5 + 0.3, mandos: { v0: { n: 'Rapidez de lanzamiento', u: 'm/s', min: 5, max: 25, paso: 1, c: 'a' } },
    calc: v => ({ ts: v.v0 / 10, tt: v.v0 / 5, hm: v.v0 ** 2 / 20 }), lee: (v, r) => `$h = -5t^2 + ${v.v0}t \\qquad t = ${N(r.ts)}\\ \\text{s},\\ h = ${N(r.hm)}\\ \\text{m}$`,
    dice: (v, r) => `Sube ${N(r.ts)} s y baja otros ${N(r.ts)}. Va y vuelve por la misma línea recta: la que se curva es la gráfica.`,
    datos(v, r, t) { const q = Math.min(t, r.tt); return [{ n: 'Tiempo', x: `${N(q, 1)} s`, c: 'c' }, { n: 'Altura', x: `${N(v.v0 * q - 5 * q * q, 1)} m`, c: 'a' }, { n: 'Máxima', x: `${N(r.hm)} m`, c: 'd' }]; },
    aspecto: 0.8, camara: { en: [4.5, 4.6, 13], mira: [-0.6, 3.3, 0] },
    monta(T, K) {
      K.mesa(8, 5); const c = { son: false }; T.caja({ t: [1.1, 6.6, 1.1], c: 'b1', en: [-2, 3.3, -0.8], redondo: 0.03 }); T.caja({ t: [1.25, 0.14, 1.25], c: 'a3', en: [-2, 6.65, -0.8] });
      for (let i = 0; i < 7; i++) for (const x of [-0.25, 0.25]) T.caja({ t: [0.24, 0.42, 0.04], c: 'a', en: [-2 + x, 0.7 + i * 0.87, -0.23], rugoso: 0.1, sombra: false });
      K.varilla([-0.8, 0, 0], [-0.8, 6.7, 0], 0.05, { metal: 0.6 }); for (let m = 0; m <= 30; m += 5) { T.caja({ t: [0.28, 0.03, 0.03], c: 'gris', en: [-0.68, 0.2 + m * 0.21, 0] }); T.etiqueta(`${m} m`, { en: [-1.35, 0.2 + m * 0.21, 0], cls: 'num' }); }
      c.b = T.esfera({ r: 0.22, c: 'd', rugoso: 0.35 }); c.s = K.nube(26, { r: 0.09, c: 'd', opac: 0.55, sombra: false }); c.tope = T.toro({ r: 0.42, grosor: 0.025, c: 'a', brillo: true, rot: [Math.PI / 2, 0, 0], sombra: false });
      T.cilindro({ r: 0.35, h: 0.14, c: 'gris', metal: 0.6, en: [0, 0.05, 0] }); return c;
    },
    cuadro(c, v, r, t) { const Y = q => 0.2 + (v.v0 * q - 5 * q * q) * 0.21, q = Math.min(t, r.tt); c.b.position.set(0, Y(q) + 0.05, 0); c.tope.position.set(0, Y(r.ts) + 0.05, 0); for (let k = 0; k < 26; k++) { const s = k * 0.2; s <= q ? c.s.pon(k, 0.42, Y(s), 0) : c.s.pon(k, 0, -99, 0, 0); } c.s.lista(); if (t < r.tt) c.son = false; else if (!c.son) { c.son = true; XS.pop?.(); } },
    grafs: (v, r) => [{ x: { n: 'Tiempo t (s)', de: 0, a: 5, paso: 1 }, y: { n: 'Altura h (m)', de: 0, a: 35, paso: 5 }, curvas: [{ p: [[r.ts, 0], [r.ts, r.hm], [0, r.hm]], c: 'c', cls: 'fan' }, { p: INM.curva(t => v.v0 * t - 5 * t * t, 0, r.tt), c: 'a' }], asas: [{ k: 'v0', en: [r.ts, r.hm], c: 'a', de: (x, y) => Math.sqrt(Math.max(0, y) * 20) }], punto: (w, q, t) => { const s = Math.min(t, r.tt); return [s, v.v0 * s - 5 * s * s, 'd']; } }],
  };

  // ---- Una caja sin tapa con una hoja de 12 × 12 cm: se cortan cuadrados de lado x en las esquinas y se dobla.
  const vol = x => x * (12 - 2 * x) ** 2;
  G.caja = {
    titulo: 'Una hoja que se dobla y se vuelve caja', v: { x: 4.5 }, dura: 2.4, mandos: { x: { n: 'Lado del corte (x)', u: 'cm', min: 0.5, max: 5.5, paso: 0.5, c: 'c' } },
    calc: v => ({ b: 12 - 2 * v.x, V: vol(v.x) }), lee: (v, r) => `$V = ${N(r.b)} \\cdot ${N(r.b)} \\cdot ${N(v.x)} = ${N(r.V)}\\ \\text{cm}^3$`,
    dice: (v, r) => (v.x < 2 ? 'Muy ancha pero bajita: todavía puede guardar más.' : v.x > 2 ? 'Más alta, pero se quedó angosta: guarda menos de lo que podría.' : 'Ni muy baja ni muy angosta. Con esta hoja no se puede guardar más.'),
    datos: (v, r) => [{ n: 'Base', x: `${N(r.b)} × ${N(r.b)}`, c: 'a' }, { n: 'Altura', x: `${N(v.x)} cm`, c: 'c' }, { n: 'Volumen', x: `${N(r.V)} cm³`, c: 'd' }],
    aspecto: 1.2, camara: { en: [4, 6.2, 7.4], mira: [0, 0.5, 0] },
    monta(T, K) {
      K.mesa(9, 7); const c = { e: 0.42, son: false }; c.base = T.caja({ t: [1, 0.07, 1], c: 'a1', redondo: 0.1 }); c.par = [0, 1, 2, 3].map(k => { const g = T.grupo(); g.rotation.order = 'YXZ'; g.rotation.y = k * Math.PI / 2; const h = T.grupo({ dentro: g }); h.userData.m = T.caja({ t: [1, 0.07, 1], c: k % 2 ? 'a' : 'a1', en: [0, 0, 0.5], dentro: h, redondo: 0.1 }); g.userData.h = h; return g; });
      c.cor = [0, 1, 2, 3].map(() => T.caja({ t: [1, 0.07, 1], c: 'gris', opac: 0.6, redondo: 0.1 })); c.agua = T.caja({ t: [1, 1, 1], c: 'd', opac: 0.55, redondo: 0.01, sombra: false }); return c;
    },
    cuadro(c, v, r, t) {
      const e = c.e, b = r.b * e, h = v.x * e, k = xpClamp((t - 0.35) / 1, 0, 1), d = k * k * (3 - 2 * k), y = 0.06; c.base.scale.set(b, 1, b); c.base.position.y = y;
      c.par.forEach((g, i) => { const q = g.userData.h; q.position.set(0, y, b / 2); q.rotation.x = -Math.PI / 2 * d; q.scale.set(b, 1, h); });
      c.cor.forEach((o, i) => { const sx = i % 2 ? 1 : -1, sz = i < 2 ? 1 : -1, lejos = d * 0.9; o.scale.set(h * 0.97, 1, h * 0.97); o.position.set(sx * (b / 2 + h / 2 + lejos * 0.5), y, sz * (b / 2 + h / 2 + lejos * 0.5)); });
      const f = xpClamp((t - 1.4) / 0.9, 0, 1); c.agua.visible = f > 0.01; c.agua.scale.set(b * 0.96, Math.max(0.01, h * 0.96 * f), b * 0.96); c.agua.position.y = y + 0.04 + h * 0.48 * f; if (t < 1.3) c.son = false; else if (!c.son) { c.son = true; XS.merge?.(); }
    },
    grafs: (v, r) => [{ x: { n: 'Corte x (cm)', de: 0, a: 6, paso: 1 }, y: { n: 'Volumen (cm³)', de: 0, a: 140, paso: 20 }, curvas: [{ p: INM.curva(vol, 0, 6), c: 'd' }, { p: [[v.x, 0], [v.x, r.V], [0, r.V]], c: 'c', cls: 'fan' }], asas: [{ k: 'x', en: [v.x, r.V], c: 'd', de: x => x }] }],
  };

  // ---- Un tablero de Galton: cada clavo manda la bola a un lado o al otro. Con n filas, la desviación es √n ÷ 2.
  const BOLAS = 140, lado = (k, f) => { const s = az((k >> 1) + 120, f * 1.7 + 0.3) < 0.5 ? 0 : 1; return k % 2 ? 1 - s : s; }   /* de a dos, una espejo de la otra: el centro queda en 0 */, cae = (k, n) => { let s = 0; for (let f = 0; f < n; f++) s += lado(k, f); return s; };
  const binom = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - i + 1) / i; return c / 2 ** n; };
  G.clavos = {
    titulo: 'Bolas que caen entre clavos', v: { n: 1 }, dura: v => 6.2 + v.n * 0.2, mandos: { n: { n: 'Filas de clavos', min: 1, max: 9, paso: 1, c: 'a' } },
    calc: v => ({ s: Math.sqrt(v.n) / 2, varz: v.n / 4 }), lee: (v, r) => `$\\text{varianza} = ${N(r.varz, 2)} \\qquad \\sigma = \\sqrt{${N(r.varz, 2)}} = ${N(r.s, 2)}$`,
    dice: v => (v.n <= 2 ? 'Pocos desvíos: todas caen cerca del centro.' : v.n >= 7 ? 'Muchos desvíos: el montón se abre y la desviación crece, pero despacio.' : 'Cada fila abre un poco más el montón. El centro no se mueve.'),
    datos: (v, r) => [{ n: 'Centro', x: '0', c: 'c' }, { n: 'Varianza', x: N(r.varz, 2), c: 'a' }, { n: 'Desviación', x: N(r.s, 2), c: 'd' }],
    aspecto: 1.05, camara: { en: [2.2, 4.2, 13], mira: [0, 3.2, 0] },
    monta(T, K) {
      K.mesa(8.5, 3.5); const c = { T, K, g: null, son: 0 }; T.caja({ t: [7.2, 6.5, 0.12], c: 'n', en: [0, 3.25, -0.32], redondo: 0.3 }); T.caja({ t: [7.2, 6.5, 0.04], c: 'b1', opac: 0.09, en: [0, 3.25, 0.34], sombra: false }); K.torno([[0.12, 0], [0.7, 0.55], [0.76, 0.55], [0.18, -0.02]], { c: 'gris', metal: 0.6, en: [0, 6.45, 0] }); c.b = K.nube(BOLAS, { r: 0.105, c: 'd' }); return c;
    },
    cambia(c, v) {
      const { T, K } = c; if (c.g) T.quita(c.g); c.g = T.grupo(); const p = 0.62, dy = 0.34; for (let f = 0; f < v.n; f++) for (let k = 0; k <= f; k++) { const x = (k - f / 2) * p, y = 6.1 - f * dy; T.cilindro({ r: 0.07, h: 0.62, c: 'b1', rot: [Math.PI / 2, 0, 0], en: [x, y, 0], dentro: c.g }); }
      for (let k = 0; k <= v.n + 1; k++) T.caja({ t: [0.03, 2.6, 0.6], c: 'b1', opac: 0.5, en: [(k - (v.n + 1) / 2) * p, 1.3, 0], dentro: c.g, sombra: false }); c.pila = {}; const q = []; for (let k = 0; k < BOLAS; k++) { const d = cae(k, v.n), i = c.pila[d] = (c.pila[d] ?? -1) + 1; q.push([d, i]); } c.q = q; const mx = Math.max(...Object.values(c.pila)) + 1; c.alto = Math.min(0.105, 2.5 / Math.ceil(mx / 4));
    },
    cuadro(c, v, r, t) {
      if (!c.q) return; const p = 0.62, dy = 0.34; for (let k = 0; k < BOLAS; k++) { const s = t - k * 0.035; if (s < 0) { c.b.pon(k, 0, -99, 0, 0); continue; }
        const f = s / 0.2; let x, y, z = 0; if (f < v.n) { const i = Math.floor(f), u = f - i; let m = 0; for (let j = 0; j < i; j++) m += lado(k, j); const x0 = (m - i / 2) * p, x1 = x0 + (lado(k, i) ? 0.5 : -0.5) * p; x = x0 + (x1 - x0) * u; y = 6.3 - i * dy - dy * u * u + 0.1 * Math.sin(Math.PI * u); } else { const [d, i] = c.q[k], fin = 0.13 + Math.floor(i / 4) * c.alto * 1.75, u = Math.min(1, (f - v.n) / 3), y0 = 6.3 - v.n * dy; x = (d - v.n / 2) * p + ((i % 2) - 0.5) * 0.24 * u; z = ((i >> 1) % 2 - 0.5) * 0.24 * u; y = y0 + (fin - y0) * u * u; }
        c.b.pon(k, x, y, z, Math.min(1, c.alto / 0.09)); } c.b.lista();
    },
    grafs(v, r) { const p = []; for (let k = 0; k <= v.n; k++) { const h = binom(v.n, k) * 100, x = k - v.n / 2; p.push([x - 0.5, h], [x + 0.5, h]); } const cen = [[p[0][0], 0], ...p, [p.at(-1)[0], 0]]; return [{ x: { n: 'Distancia al centro', de: -5, a: 5, paso: 1 }, y: { n: 'Bolas (%)', de: 0, a: 60, paso: 10 }, curvas: [{ p: cen, c: 'a', cls: 'area' }, { p: cen, c: 'a' }, { p: [[-r.s, 56], [r.s, 56]], c: 'd', n: 'una desviación a cada lado', en: [5, 50] }] }]; },
  };

  // ---- Colombia en relieve: un corte de occidente a oriente por la latitud de Bogotá (altura real, cada 0.05°).
  const PERFIL = [0,0,0,0,10,30,50,60,90,70,80,40,40,60,60,40,70,100,210,260,400,670,920,1340,1900,1590,1280,1610,1180,960,940,1000,1260,1160,1220,1380,1590,1790,1900,2260,2760,3600,3870,4040,3730,3660,3160,2480,1730,1260,890,350,260,260,290,820,590,650,1180,850,910,1200,1390,2150,2600,2560,2500,2510,2600,2930,3040,2820,2550,3070,3530,3170,2860,2380,2270,1970,2220,2220,1450,770,540,620,720,350,510,280,290,340,350,240,200,190,190,180,180,180,170,170,170,170,170,170,170,170,160,160,160,150,140,140,140,140,140,140,140,140,140,150,150,150,150,150,150,150,150,150,150];
  const KM = 5.55, LON0 = -77.5, alturaKm = km => { const i = xpClamp(km / KM, 0, PERFIL.length - 1), a = Math.floor(i), b = Math.min(PERFIL.length - 1, a + 1); return PERFIL[a] + (PERFIL[b] - PERFIL[a]) * (i - a); };
  const lugar = km => (km < 110 ? 'la costa pacífica' : km < 158 ? 'la cordillera Occidental' : km < 178 ? 'el valle del Cauca' : km < 278 ? 'la cordillera Central' : km < 308 ? 'el valle del Magdalena' : km < 465 ? 'la cordillera Oriental' : 'los Llanos Orientales');
  G.relieve = {
    titulo: 'El relieve de Colombia y un corte por la latitud de Bogotá', v: { km: 20 }, mandos: { km: { n: 'Kilómetros hacia el oriente', u: 'km', min: 0, max: 700, paso: 10, c: 'd' } },
    calc: v => { const h = alturaKm(v.km); return { h, T: 28 - 6 * h / 1000, l: lugar(v.km) }; }, lee: (v, r) => `$28 - 6 \\cdot ${N(r.h / 1000, 2)} = ${N(r.T, 0)}\\ °\\text{C}$`,
    dice: (v, r) => `Estás en ${r.l}: ${r.h <= 1000 ? 'tierra caliente' : r.h <= 2000 ? 'clima templado' : r.h <= 3000 ? 'tierra fría' : 'páramo, muy frío'}.`,
    datos: (v, r) => [{ n: 'Altura', x: `${N(Math.round(r.h / 10) * 10, 0)} m`, c: 'a' }, { n: 'Temperatura', x: `${N(r.T, 0)} °C`, c: 'c' }],
    aspecto: 0.85, camara: { en: [0, 13, 10.5], mira: [0, 0, 0.2] }, orbita: { phMin: 0.1, phMax: 1.3 },
    monta(T, K) {
      // El mapa va a escala: 300 × 412 unidades del lienzo de Sociales; el alto está exagerado unas 45 veces.
      const W = 7.4, D = W * 412 / 300, u = W / 300, c = { u, X: lon => ((lon + 79.3) * Math.cos(4.5 * Math.PI / 180) * 24 + 4 - 150) * u, z: ((12.75 - 4.65) * 24 + 4 - 206) * u, e: 0.24 }, nx = 180, nz = 247;
      const s = K.superficie({ t: [W, D], n: [nx, nz], colores: true, rugoso: 0.75 }), P = s.geometry.attributes.position; T.piso({ y: -0.35 }); T.caja({ t: [W + 0.3, 0.3, D + 0.3], c: 'n', en: [0, -0.2, 0], redondo: 0.1 });
      const im = new Image(); im.onload = () => {
        if (!s.parent) return; const cv = document.createElement('canvas'); cv.width = 600; cv.height = 824; const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, 600, 824); const a = g.getImageData(0, 0, 600, 824).data;
        let mk = null; if (typeof SC_GEO !== 'undefined') { g.clearRect(0, 0, 600, 824); g.save(); g.scale(2, 2); for (const d of SC_GEO.colombia.deps) g.fill(new Path2D(d.d)); g.restore(); mk = g.getImageData(0, 0, 600, 824).data; }
        const pal = [[0, 'c3'], [0.12, 'c'], [0.3, 'd'], [0.5, 'd1'], [0.7, 'gris'], [0.95, 'blanco']].map(([q, n]) => [q, K.col(n)]), mar = K.col('a'), t = K.col('a'), som = K.col('n');
        const at = (x, z) => { const px = xpClamp(Math.round((x + W / 2) / W * 599), 0, 599), pz = xpClamp(Math.round((z + D / 2) / D * 823), 0, 823); return (pz * 600 + px) * 4; };
        s.userData.pinta((x, z) => { const q = a[at(x, z)] / 255; return q * q * 5 * c.e; }, (x, y, z) => { const i = at(x, z), h = y / (5 * c.e); if (a[i] < 3) return t.copy(mar); let k = 1; while (k < pal.length - 1 && h > pal[k][0]) k++; t.copy(pal[k - 1][1]).lerp(pal[k][1], xpClamp((h - pal[k - 1][0]) / (pal[k][0] - pal[k - 1][0]), 0, 1)); return mk && !mk[i + 3] ? t.lerp(som, 0.62) : t; }); T.despierta();
      }; im.src = 'brand/mapas/colombia-altura.webp';
      T.tubo(Array.from({ length: 131 }, (_, i) => [c.X(LON0 + i * 0.05), PERFIL[i] / 1000 * c.e + 0.05, c.z]), { r: 0.035, c: 'blanco', brillo: true, seg: 260, sombra: false });
      c.pin = T.grupo(); T.cono({ r: 0.2, h: 0.6, c: 'blanco', brillo: true, rot: [Math.PI, 0, 0], en: [0, 0.34, 0], dentro: c.pin }); T.esfera({ r: 0.23, c: 'blanco', brillo: true, en: [0, 0.65, 0], dentro: c.pin });
      T.etiqueta('Bogotá', { en: [c.X(-74.08), 1.15, c.z], cls: 'num' }); T.etiqueta('Pacífico', { en: [c.X(-78.4), 0.3, c.z], cls: 'num' }); T.etiqueta('Llanos', { en: [c.X(-71.3), 0.45, c.z - 0.5], cls: 'num' }); return c;
    },
    cuadro(c, v, r, t, dt) { const k = 1 - Math.exp(-dt * 10); c.km = (c.km ?? v.km) + (v.km - (c.km ?? v.km)) * k; c.pin.position.set(c.X(LON0 + c.km / KM * 0.05), alturaKm(c.km) / 1000 * c.e + 0.06 * Math.sin(t * 3) + 0.08, c.z); },
    grafs: (v, r) => [{ x: { n: 'Kilómetros hacia el oriente', de: 0, a: 700, paso: 100 }, y: { n: 'Altura (m)', de: 0, a: 5000, paso: 1000 }, marcas: [{ y: 1000, t: 'hasta aquí, tierra caliente' }], curvas: [{ p: INM.curva(alturaKm, 0, 700, 130), c: 'c', cls: 'area' }, { p: INM.curva(alturaKm, 0, 700, 130), c: 'c' }], asas: [{ k: 'km', en: [v.km, r.h], c: 'd', de: x => x }] }],
  };

  inmSuma('icf-ma-curvas-1', {
    'Máximo o mínimo': [inmHaz('tiro', 'La pelota sale de la mano, a 2 m. Mueve el **punto más alto** hasta que entre en el aro, a 4.6 m de distancia y 3.05 m de altura.', { hasta: r => r.entra, sol: { h: 2.6, k: 4.6 }, predice: { q: 'El camino de la pelota abre hacia abajo. ¿Qué tiene su vértice?', ops: ['El punto más alto', 'El punto más bajo', 'El lugar donde cae'], bien: 0, porque: 'Con signo menos delante del cuadrado, el vértice es el máximo: $h$ dice dónde y $k$, qué tan alto.' } }, 'En $y = -a(x - h)^2 + k$ el vértice se lee sin cuentas: está en $(h, k)$.')],
    'Más difícil: tiempo o altura': [inmHaz('arriba', 'Lanza la pelota derecho hacia arriba. Ajusta la **rapidez** hasta que suba exactamente **20 m**.', { hasta: r => r.hm === 20, sol: { v0: 20 }, predice: { q: 'La gráfica de altura contra tiempo es una parábola. ¿Qué camino sigue la pelota en el aire?', ops: ['Una parábola, como la gráfica', 'Una línea recta: sube y baja', 'Medio círculo'], bien: 1, porque: 'El eje horizontal de la gráfica es el tiempo, no el suelo. La pelota sube y baja por la misma recta.' } }, '$h = -5t^2 + 20t$: llega a 20 m en 2 s y cae a los 4 s. La gráfica no es una foto del camino.')],
  });
  inmSuma('icf-ma-medida-3', { 'Piel y litros': [inmHaz('caja', 'De una hoja de 12 × 12 cm se cortan cuadrados en las esquinas y se dobla una caja. Busca el corte con el que **guarda más**.', { hasta: (r, v) => v.x === 2, sol: { x: 2 }, predice: { q: 'La hoja es siempre la misma. ¿Qué caja guarda más?', ops: ['La más alta', 'La de base más ancha', 'Una intermedia'], bien: 2, porque: 'Al subir la altura se encoge la base. El volumen crece, llega a un máximo y baja.' } }, 'Corte de 2 cm: $8 \\cdot 8 \\cdot 2 = 128$ cm³. Con la misma hoja, la forma decide cuánto cabe.')] });
  inmSuma('icf-ma-dispersion-1', { 'Desviación estándar': [inmHaz('clavos', 'En cada clavo la bola se va a un lado o al otro. Cambia las **filas** hasta que la desviación sea **1**.', { hasta: r => r.s === 1, sol: { n: 4 }, predice: { q: 'Hay 1 fila de clavos. Si se ponen 4, ¿cuánto crece la desviación?', ops: ['Es 4 veces mayor', 'Es el doble', 'Queda igual'], bien: 1, porque: 'La varianza sí se hace 4 veces mayor. La desviación es su raíz cuadrada: el doble.' } }, 'La varianza pasó de 0.25 a 1; la desviación, de 0.5 a 1. La raíz hace que crezca más despacio.')] });
  inmSuma('icf-sc-geografia-1', { 'Regiones y altura': [inmHaz('relieve', 'Viaja hacia el oriente por la latitud de Bogotá. Pasa la cordillera Central y detente en el **valle del Magdalena**.', { hasta: r => r.l === 'el valle del Magdalena', sol: { km: 290 }, predice: { q: 'El valle del Magdalena queda entre dos cordilleras altas. ¿Cómo es su clima?', ops: ['Frío, por estar entre montañas', 'Caliente, por estar bajo', 'Con nieve en diciembre'], bien: 1, porque: 'Cuenta la altura del lugar, no la de sus vecinos: el fondo del valle está a menos de 300 m.' } }, 'En pocos kilómetros se pasa de páramo a tierra caliente: en Colombia el clima cambia con la altura.')] });
})();
