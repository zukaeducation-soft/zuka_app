// Laboratorios inmersivos de Ciencias del Preicfes, cuarta tanda: Fuerzas, Materia, Ecosistemas, Calor y Átomo (spec 2026-12-27-icfes-inmersivo).
(() => {
  const N = INM.num, G = INM.mundos, az = INM.azar, zig = INM.zig, U = INM.util, RAD = Math.PI / 180;

  // ---- Dos cuerdas halan una caja: la suma depende del ángulo entre ellas.
  G.cuerdas = {
    titulo: 'Dos cuerdas que halan la misma caja', v: { a: 0 }, mandos: { a: { n: 'Ángulo entre las cuerdas', u: '°', min: 0, max: 180, paso: 10, c: 'd' } },
    calc: v => ({ R: Math.sqrt(9 + 16 + 24 * Math.cos(v.a * RAD)) }), lee: (v, r) => (v.a === 0 ? '$3 + 4 = 7\\ \\text{N}$' : v.a === 180 ? '$4 - 3 = 1\\ \\text{N}$' : v.a === 90 ? '$\\sqrt{3^2 + 4^2} = 5\\ \\text{N}$' : `La suma es de $${N(r.R, 1)}\\ \\text{N}$`),
    dice: v => (v.a === 0 ? 'Halan hacia el mismo lado: las fuerzas se suman completas.' : v.a === 180 ? 'Halan en sentidos contrarios: se restan.' : v.a < 90 ? 'Halan casi hacia el mismo lado: se aprovecha buena parte de cada una.' : v.a === 90 ? 'En ángulo recto forman un triángulo de 3, 4 y 5.' : 'Cada una le quita a la otra parte de su esfuerzo.'),
    datos: (v, r) => [{ n: 'Cuerda A', x: '3 N', c: 'a' }, { n: 'Cuerda B', x: '4 N', c: 'c' }, { n: 'Fuerza neta', x: `${N(r.R, 1)} N`, c: 'd' }],
    aspecto: 1.35, camara: { en: [0, 8.2, 6.8], mira: [0.6, 0.2, 0] },
    monta(T, K) {
      K.mesa(10, 7); const c = { T, f: null }; T.caja({ t: [1.1, 0.8, 1.1], c: 'n1', en: [0, 0.42, 0], redondo: 0.1 }); T.toro({ r: 0.16, grosor: 0.05, c: 'gris', metal: 0.7, en: [0, 0.9, 0], rot: [Math.PI / 2, 0, 0] });
      c.pe = ['a', 'c'].map(col => { const g = T.grupo(); T.cilindro({ r: 0.2, r2: 0.28, h: 0.8, c: col, en: [0, 0.45, 0], dentro: g }); T.esfera({ r: 0.2, c: 'oro', en: [0, 1.05, 0], dentro: g }); return g; }); return c;
    },
    cambia(c, v, r) {
      if (c.f) c.f.forEach(o => c.T.quita(o)); const y = 0.95, b = v.a * RAD, e = 0.52, A = [3 * e, 0], B = [4 * e * Math.cos(b), -4 * e * Math.sin(b)], S = [A[0] + B[0], A[1] + B[1]];
      // se gira todo para que la fuerza total apunte siempre a la derecha
      const g = Math.atan2(S[1], S[0]), R = ([x, z]) => [x * Math.cos(g) + z * Math.sin(g), y, z * Math.cos(g) - x * Math.sin(g)], P = R(A), Q = R(B), W = R(S), sep = v.a === 0 ? 0.22 : 0;
      c.f = [c.T.flecha([0, y, -sep], [P[0], y, P[2] - sep], { c: 'a', r: 0.07 }), c.T.flecha([0, y, sep], [Q[0], y, Q[2] + sep], { c: 'c', r: 0.07 }), c.T.flecha([0, y + 0.12, 0], [W[0], y + 0.12, W[2]], { c: 'd', r: 0.1, brillo: true })];
      if (v.a % 180) c.f.push(c.T.linea([P, W], { c: 'gris', r: 0.02 }), c.T.linea([Q, W], { c: 'gris', r: 0.02 }));
      [P, Q].forEach((p, i) => { const q = (3 + i + 1.9) / (3 + i) * (v.a === 0 && i ? 1.12 : 1); const z = i ? sep : -sep, e = [p[0] * q, y, p[2] * q + z * 2]; c.pe[i].position.set(e[0], 0, e[2]); c.f.push(c.T.linea([[0, y, z], e], { c: 'oro', r: 0.025 })); });
    },
    grafs: (v, r) => [{ x: { n: 'Ángulo (°)', de: 0, a: 180, paso: 30 }, y: { n: 'Fuerza neta (N)', de: 0, a: 8, paso: 1 }, curvas: [{ p: INM.curva(a => Math.sqrt(25 + 24 * Math.cos(a * RAD)), 0, 180), c: 'd' }], asas: [{ k: 'a', en: [v.a, r.R], c: 'd', de: x => x }] }],
  };

  // ---- Separar alcohol y agua: la columna deja pasar solo lo que ya hierve a su temperatura. Modelo simple.
  G.destila = {
    titulo: 'Un destilador: balón, columna y tubo frío', v: { T: 60 }, dura: 6, mandos: { T: { n: 'Temperatura de la columna', u: '°C', min: 60, max: 110, paso: 5, c: 'd' } },
    calc: v => ({ al: v.T >= 78, ag: v.T >= 100 }), lee: (v, r) => `Alcohol: $78\\ °\\text{C}$. Agua: $100\\ °\\text{C}$. Columna: $${v.T}\\ °\\text{C}$`,
    dice: (v, r) => (!r.al ? 'Todavía no hierve ninguno de los dos: el vaso sigue vacío.' : r.ag ? 'Hierven los dos: en el vaso se vuelven a mezclar.' : 'Solo el alcohol se hace vapor. En el tubo frío vuelve a ser líquido y cae al vaso.'),
    datos: (v, r, t) => { const f = Math.min(1, t / 6); return [{ n: 'Alcohol en el vaso', x: `${N(r.al ? 40 * f : 0, 0)} mL`, c: 'a' }, { n: 'Agua en el vaso', x: `${N(r.ag ? 60 * f : 0, 0)} mL`, c: 'b' }, { n: 'Columna', x: `${v.T} °C`, c: 'd' }]; },
    aspecto: 1.45, camara: { en: [1, 4, 11], mira: [0, 2.3, 0] },
    monta(T, K) {
      K.mesa(9.5, 4.4); const c = {}, x = -2.6; K.torno([[0, 0], [0.7, 0.1], [1.15, 0.7], [1.1, 1.3], [0.6, 1.85], [0.3, 2.1], [0.3, 4.1], [0.36, 4.15]], { c: 'b1', opac: 0.2, en: [x, 0.7, 0], sombra: false });
      T.toro({ r: 0.95, grosor: 0.05, c: 'gris', metal: 0.7, rot: [Math.PI / 2, 0, 0], en: [x, 0.95, 0] }); for (let k = 0; k < 3; k++) K.varilla([x + 0.95 * Math.cos(k * 2.1), 0.95, 0.95 * Math.sin(k * 2.1)], [x + 1.1 * Math.cos(k * 2.1), 0, 1.1 * Math.sin(k * 2.1)], 0.05, { metal: 0.6 });
      c.liq = T.esfera({ r: 1, c: 'c', opac: 0.55, en: [x, 1.35, 0], sombra: false }); T.cilindro({ r: 0.25, h: 0.35, c: 'n', en: [x, 0.17, 0] }); c.fl = [0, 1, 2].map(k => T.cono({ r: 0.14, h: 0.45, c: 'a1', brillo: true, opac: 0.7, en: [x + (k - 1) * 0.12, 0.5, 0], sombra: false }));
      T.tubo([[x, 4.6, 0], [x + 0.5, 4.55, 0], [2, 2.3, 0], [2.45, 1.95, 0]], { c: 'b1', opac: 0.35, r: 0.14, sombra: false }); T.cilindro({ r: 0.36, h: 2.7, c: 'b', opac: 0.25, en: [0.2, 3.35, 0], rot: [0, 0, 0.92], sombra: false }); T.etiqueta('agua fría', { en: [0.9, 4.1, 0] });
      c.v = U.vaso(T, K, { r: 0.75, h: 1.6, en: [2.5, 0, 0], c: 'a' }); K.varilla([x, 3.4, 0.3], [x, 4.9, 0.3], 0.06, { c: 'blanco' }); c.ter = K.varilla([x, 3.4, 0.32], [x, 4.4, 0.32], 0.045, { c: 'bad' });
      c.a = K.nube(40, { r: 0.09, c: 'a' }); c.g = K.nube(40, { r: 0.09, c: 'b' }); c.dentro = K.nube(50, { r: 0.08 }); for (let k = 0; k < 50; k++) c.dentro.color(k, k < 20 ? 'a' : 'b'); return c;
    },
    cuadro(c, v, r, t) {
      const f = Math.min(1, t / 6), x = -2.6, w = performance.now() / 1000, P = q => (q < 0.45 ? [x, 1.6 + 6.6 * q, 0] : q < 0.9 ? [x + 0.3 + (q - 0.45) * 10.6, 4.55 - (q - 0.45) * 5.7, 0] : [2.45, 1.95 - (q - 0.9) * 13, 0]);
      const cu = (nube, on, s) => { for (let k = 0; k < 40; k++) { const q = (az(k, s) + w * 0.13) % 1, vivo = on && f < 1 && q < f * 6, p = P(q), j = q < 0.9 ? 0.12 : 0.02; nube.pon(k, p[0] + j * (az(k, s + 1) - 0.5) * 2, p[1] + j * (az(k, s + 2) - 0.5) * 2, j * (az(k, s + 3) - 0.5) * 2, vivo ? (q > 0.45 ? 0.75 : 1) : 0); } nube.lista(); }; cu(c.a, r.al, 1); cu(c.g, r.ag, 11);
      const que = 1 - (r.al ? 0.4 * f : 0) - (r.ag ? 0.6 * f : 0); c.liq.scale.setScalar(Math.max(0.05, Math.cbrt(que) * 0.95)); c.liq.position.y = 0.8 + 0.72 * Math.cbrt(Math.max(0.001, que)); c.v.nivel(0.001 + ((r.al ? 0.4 : 0) + (r.ag ? 0.6 : 0)) * f * 1.35);
      for (let k = 0; k < 50; k++) { const q = k < 20 ? (r.al ? f : 0) : (r.ag ? f : 0), on = az(k, 9) >= q, a = az(k, 5) * 6.28 + w * 0.4, R = 0.75 * Math.cbrt(que) * Math.sqrt(az(k, 6)); c.dentro.pon(k, x + R * Math.cos(a), c.liq.position.y + (az(k, 7) - 0.5) * 0.9 * Math.cbrt(que) + 0.04 * Math.sin(w * 6 + k), R * Math.sin(a) * 0.8, on ? 1 : 0); } c.dentro.lista();
      const h = (v.T - 40) / 70; c.ter.scale.y = h; c.ter.position.y = 3.4 + h / 2; c.fl.forEach((o, k) => { o.scale.y = 0.5 + h + 0.15 * Math.sin(w * 15 + k * 2); });
    },
    grafs: (v, r) => [{ x: { n: 'Tiempo (min)', de: 0, a: 6, paso: 1 }, y: { n: 'En el vaso (mL)', de: 0, a: 60, paso: 20 }, curvas: [{ p: [[0, 0], [6, r.al ? 40 : 0]], c: 'a', cls: 'fan', n: 'alcohol', en: [5.9, r.al ? 38 : 8] }, { p: [[0, 0], [6, r.ag ? 60 : 0]], c: 'b', cls: 'fan', n: 'agua', en: [r.ag ? 4.6 : 4.2, r.ag ? 52 : 1] }], viva: (_, q, t) => { const f = Math.min(6, t); return [{ p: [[0, 0], [f, q.al ? 40 * f / 6 : 0]], c: 'a' }, { p: [[0, 0], [f, q.ag ? 10 * f : 0]], c: 'b' }]; }, punto: (_, q, t) => { const f = Math.min(6, t); return [[f, q.al ? 40 * f / 6 : 0, 'a'], [f, q.ag ? 10 * f : 0, 'b']]; } }],
  };

  // ---- Nitrato de potasio en 100 g de agua: al enfriar, lo que ya no cabe se vuelve cristal.
  const SOL = [[0, 13], [10, 21], [20, 32], [30, 46], [40, 64], [50, 85], [60, 110]], cabe = T => { const i = Math.min(5, Math.floor(T / 10)), [a, p] = SOL[i], [, q] = SOL[i + 1]; return p + (q - p) * (T - a) / 10; };
  G.cristales = {
    titulo: 'Un vaso donde nacen cristales', v: { T: 60, g: 110 }, mandos: { T: { n: 'Temperatura', u: '°C', min: 0, max: 60, paso: 10, c: 'd' }, g: { n: 'Nitrato que echaste', u: 'g', min: 10, max: 110, paso: 10, c: 'a' } },
    calc: v => { const s = cabe(v.T), d = Math.min(s, v.g); return { s, d, c: v.g - d }; }, lee: (v, r) => `$${v.g} - ${N(r.d, 0)} = ${N(r.c, 0)}\\ \\text{g}$ de cristales`,
    dice: (v, r) => (r.c > 0 ? 'Lo que no cabe disuelto se junta y forma cristales. La disolución queda saturada.' : r.d < r.s ? `Todo está disuelto y todavía cabrían ${N(r.s - r.d, 0)} g más.` : 'Está justo en el límite: saturada y sin cristales.'),
    datos: (v, r) => [{ n: 'Caben', x: `${N(r.s, 0)} g`, c: 'b' }, { n: 'Disuelto', x: `${N(r.d, 0)} g`, c: 'a' }, { n: 'Cristales', x: `${N(r.c, 0)} g`, c: 'c' }],
    aspecto: 1.15, camara: { en: [1.6, 3.8, 9.2], mira: [0, 1.9, 0] },
    monta(T, K) {
      K.mesa(6.5, 5); const c = { q: [] }; c.v = U.vaso(T, K, { r: 1.9, h: 3.7, c: 'b', opac: 0.3 }); c.v.nivel(3); c.p = K.nube(110, { r: 0.07, c: 'a' });
      for (let k = 0; k < 40; k++) { const a = az(k, 1) * 6.28, q = 1.45 * Math.sqrt(az(k, 2)), g = T.grupo({ en: [q * Math.cos(a), 0.15, q * Math.sin(a)], rot: [(az(k, 3) - 0.5) * 1.3, az(k, 4) * 3, (az(k, 5) - 0.5) * 1.3] }); T.cilindro({ r: 0.1, h: 0.6, c: 'c', opac: 0.9, en: [0, 0.3, 0], dentro: g, rugoso: 0.1 }); T.cono({ r: 0.1, h: 0.18, c: 'c1', en: [0, 0.69, 0], dentro: g, rugoso: 0.1 }); c.q.push({ g, s: 0 }); }
      c.hi = T.grupo(); for (let k = 0; k < 9; k++) T.caja({ t: [0.5, 0.5, 0.5], c: 'b1', opac: 0.5, redondo: 0.2, rot: [k, k * 2, 0], en: [2.35 * Math.cos(k * 0.7), 0.25, 2.35 * Math.sin(k * 0.7)], dentro: c.hi }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const n = r.c / 97 * 40; c.q.forEach((q, k) => { const m = Math.max(0, Math.min(1, n - k)); q.s += (m - q.s) * (1 - Math.exp(-dt * 2.5)); q.g.visible = q.s > 0.02; q.g.scale.setScalar(Math.max(0.01, q.s * (0.8 + 0.7 * az(k, 6)))); });
      const u = 0.3 + v.T / 60; for (let k = 0; k < 110; k++) { const a = az(k, 7) * 6.28 + t * 0.12 * u, q = 1.65 * Math.sqrt(az(k, 8)); c.p.pon(k, q * Math.cos(a), 0.3 + 2.6 * zig(az(k, 9) + t * 0.03 * u), q * Math.sin(a), k < r.d ? 1 : 0); } c.p.lista(); c.hi.visible = v.T < 30;
    },
    grafs: (v, r) => [{ x: { n: 'Temperatura (°C)', de: 0, a: 60, paso: 10 }, y: { n: 'Gramos en 100 g de agua', de: 0, a: 120, paso: 20 }, curvas: [{ p: SOL, c: 'b', n: 'lo que cabe', en: [50, 92] }, { p: [[v.T, r.d], [v.T, v.g]], c: 'c' }], asas: [{ k: 'T', en: [v.T, v.g], c: 'd', de: x => x }], punto: () => [v.T, r.d, 'a'] }],
  };

  // ---- Pumas, venados y pasto: quitar al de arriba llega hasta el de abajo. Modelo simple.
  G.cascada = {
    titulo: 'Un páramo con pumas, venados y pasto', v: { p: 0 }, mandos: { p: { n: 'Pumas', u: '', min: 0, max: 10, paso: 1, c: 'a' } },
    calc: v => ({ v: 140 - 12 * v.p, pa: 100 - 0.6 * (140 - 12 * v.p) }), lee: (v, r) => `${v.p} ${v.p === 1 ? 'puma' : 'pumas'} → ${r.v} venados → ${N(r.pa, 0)} % de pasto`,
    dice: (v, r) => (v.p <= 2 ? 'Casi sin pumas los venados se multiplican y pelan el pasto.' : r.pa < 70 ? 'Con más pumas hay menos venados, y el pasto empieza a volver.' : 'Los pumas no comen pasto, pero lo cuidan: mantienen a raya a los venados.'),
    datos: (v, r) => [{ n: 'Pumas', x: `${v.p}`, c: 'a' }, { n: 'Venados', x: `${r.v}`, c: 'd' }, { n: 'Suelo con pasto', x: `${N(r.pa, 0)} %`, c: 'c' }],
    aspecto: 1.7, camara: { en: [1, 6, 10], mira: [0, 0.3, 0] },
    monta(T, K) {
      T.caja({ t: [11, 0.4, 6.6], c: 'n1', en: [0, -0.22, 0], rugoso: 1, redondo: 0.2 }); const c = {}; c.h = K.nube(1500, { caja: [0.035, 0.3, 0.035], c: 'c', rugoso: 1, sombra: false }); for (let k = 0; k < 1500; k++) c.h.color(k, k % 3 ? 'c' : 'd3'); c.s = Array(1500).fill(0);
      const bicho = (col, e, puma) => { const g = T.grupo({ esc: e }); T.esfera({ r: 0.34, c: col, esc: [1.55, 0.85, 0.75], en: [0, 0.75, 0], dentro: g, rugoso: 0.9 }); T.esfera({ r: 0.2, c: col, esc: [1.15, 1, 0.85], en: [0.66, puma ? 0.92 : 1.28, 0], dentro: g, rugoso: 0.9 }); if (!puma) K.varilla([0.38, 0.85, 0], [0.62, 1.25, 0], 0.11, { c: col, dentro: g }); for (const x of [-0.3, 0.3]) for (const z of [-0.14, 0.14]) K.varilla([x, 0.7, z], [x, 0, z], puma ? 0.075 : 0.05, { c: col, dentro: g }); for (const z of [-0.12, 0.12]) T.cono({ r: 0.06, h: puma ? 0.12 : 0.24, c: col, en: [0.58, (puma ? 1.1 : 1.48), z], rot: [z * 4, 0, 0], dentro: g }); if (puma) T.tubo([[-0.5, 0.8, 0], [-0.85, 0.6, 0], [-1.1, 0.85, 0]], { c: col, r: 0.05, dentro: g }); return g; };
      // Un animal por especie y copias de cada pieza: así toda la manada son unas pocas llamadas de dibujo.
      const M4 = T.THREE.Matrix4, manada = (g, n) => { g.updateMatrixWorld(true); const inv = new M4().copy(g.matrixWorld).invert(), L = [], e = g.scale.x, m4 = new M4(), q = new M4(); g.traverse(m => { if (!m.isMesh) return; const I = new T.THREE.InstancedMesh(m.geometry, m.material, n); I.frustumCulled = false; L.push([I, new M4().multiplyMatrices(inv, m.matrixWorld)]); }); L.forEach(([I]) => T.pon(I, {})); g.visible = false;
        return { n, pon(k, x, z, giro, si) { m4.makeRotationY(giro).scale(new T.THREE.Vector3(e, e, e).multiplyScalar(si ? 1 : 0)).setPosition(x, 0, z); L.forEach(([I, b]) => I.setMatrixAt(k, q.multiplyMatrices(m4, b))); }, lista() { L.forEach(([I]) => { I.instanceMatrix.needsUpdate = true; }); } }; };
      c.v = manada(bicho('oro', 0.5, false), 35); c.u = manada(bicho('gris', 0.62, true), 10); return c;   // cada venado de la escena vale por 4
    },
    cuadro(c, v, r, t, dt) {
      const pa = U.va(c, 'pa', r.pa, dt, 2.5) / 100; for (let k = 0; k < 1500; k++) { const m = az(k, 3) < pa ? 0.7 + 0.6 * az(k, 4) : 0; c.s[k] += (m - c.s[k]) * (1 - Math.exp(-dt * 3)); c.h.pon(k, -5.3 + 10.6 * az(k, 1), 0.1 * c.s[k], -3.1 + 6.2 * az(k, 2), c.s[k]); } c.h.lista();
      const anda = (L, n, s, vel) => { for (let k = 0; k < L.n; k++) { const x = zig(az(k, s) + t * vel * (0.5 + az(k, s + 2))), z = az(k, s + 1), f = az(k, s) + t * vel * (0.5 + az(k, s + 2)); L.pon(k, -5 + 10 * x, -2.9 + 5.8 * z + 0.2 * Math.sin(t * 0.6 + k), f - Math.floor(f) < 0.5 ? 0 : Math.PI, k < n); } L.lista(); }; anda(c.v, Math.round(r.v / 4), 5, 0.012); anda(c.u, v.p, 9, 0.02);
    },
    grafs: (v, r) => [{ x: { n: 'Pumas', de: 0, a: 10, paso: 2 }, y: { n: 'Venados y pasto (%)', de: 0, a: 150, paso: 50 }, curvas: [{ p: [[0, 140], [10, 20]], c: 'd', n: 'venados', en: [0.6, 138], lado: 'start' }, { p: [[0, 16], [10, 88]], c: 'c', n: 'pasto', en: [9.9, 92] }], asas: [{ k: 'p', en: [v.p, r.pa], c: 'c', de: x => x }], punto: () => [v.p, r.v, 'd'] }],
  };

  // ---- El CO₂ del aire como una cuenta: lo que entra y lo que sacan bosques y mares. 1 ppm son unas 7.8 Gt de CO₂.
  const ppm = (v, a) => 420 + (v.e - v.s) / 7.8 * a;
  G.balance = {
    titulo: 'La Tierra y el CO₂ de su aire', v: { e: 40, s: 20 }, dura: 6, mandos: { e: { n: 'CO₂ que se emite', u: 'Gt/año', min: 0, max: 60, paso: 5, c: 'a' }, s: { n: 'Lo que retiran bosques y mares', u: 'Gt/año', min: 10, max: 25, paso: 5, c: 'c' } },
    calc: v => ({ q: v.e - v.s, f: ppm(v, 50) }), lee: (v, r) => `$${v.e} - ${v.s} = ${String(r.q)}\\ \\text{Gt}$ cada año`,
    dice: (v, r) => (r.q > 0 ? `Entra más de lo que sale: en 50 años habría ${N(r.f, 0)} partes por millón.` : r.q < 0 ? `Sale más de lo que entra: en 50 años bajaría a ${N(r.f, 0)}.` : 'Entra lo mismo que sale: la cantidad en el aire queda igual.'),
    datos: (v, r, t) => { const a = Math.min(50, t / 6 * 50); return [{ n: 'Año', x: `${N(a, 0)}`, c: 'c' }, { n: 'CO₂ en el aire', x: `${N(ppm(v, a), 0)} ppm`, c: 'a' }, { n: 'Balance al año', x: `${N(r.q, 0)} Gt`, c: 'd' }]; },
    aspecto: 1.25, camara: { en: [0, 3.4, 10.5], mira: [0, 0.3, 0] },
    monta(T, K) {
      const c = { g: T.grupo() }, V = T.THREE.Vector3; T.esfera({ r: 2.2, c: 'a', dentro: c.g, rugoso: 0.35 }); const en = (la, lo, r) => [r * Math.cos(la) * Math.cos(lo), r * Math.sin(la), r * Math.cos(la) * Math.sin(lo)];
      // manchas de tierra firme (inventadas), bosques y fábricas
      c.arb = []; [[0.2, 0.3, 0.95], [0.75, 1.2, 0.8], [-0.5, 1.7, 0.7], [0.4, 3.1, 1], [-0.25, 4.2, 0.85], [0.85, 4.9, 0.8], [-0.8, 5.6, 0.6]].forEach(([la, lo, s], k) => {
        const m = T.esfera({ r: s, c: 'c3', dentro: c.g, rugoso: 1, esc: [1, 1, 0.16] }); m.position.set(...en(la, lo, 2.16)); m.lookAt(new V(...en(la, lo, 9)));
        for (let j = 0; j < 7; j++) { const a = la + (az(j, k) - 0.5) * s * 0.55, b = lo + (az(j, k + 9) - 0.5) * s * 0.55, p = en(a, b, 2.3), fab = j === 0, o = T.grupo({ dentro: c.g, en: p }); o.quaternion.setFromUnitVectors(new V(0, 1, 0), new V(...p).normalize()); if (fab) { T.caja({ t: [0.26, 0.2, 0.2], c: 'gris', en: [0, 0.08, 0], dentro: o }); T.cilindro({ r: 0.045, h: 0.4, c: 'gris', en: [0.06, 0.25, 0], dentro: o }); (c.fab ||= []).push(p); } else { T.cono({ r: 0.12, h: 0.34, c: 'd', en: [0, 0.16, 0], dentro: o }); c.arb.push(p); } }
      });
      c.co = K.nube(420, { r: 0.045, c: 'blanco', sombra: false }); c.su = K.nube(60, { r: 0.05, c: 'oro', dentro: c.g, sombra: false }); c.ba = K.nube(40, { r: 0.05, c: 'c1', dentro: c.g, sombra: false }); return c;
    },
    cuadro(c, v, r, t, dt) {
      const w = performance.now() / 1000, n = Math.max(0, Math.min(420, (ppm(v, Math.min(50, t / 6 * 50)) - 250) * 1.02)); c.g.rotation.y = w * 0.12;
      for (let k = 0; k < 420; k++) { const y = 1 - 2 * (k * 0.618034 % 1), q = Math.sqrt(1 - y * y), a = k * 2.4 + w * (0.05 + 0.05 * az(k, 1)), R = 2.75 + 0.5 * az(k, 2); c.co.pon(k, R * q * Math.cos(a), R * y, R * q * Math.sin(a), k < n ? 1 : 0); } c.co.lista();
      const va = (nube, L, m, sube) => { for (let k = 0; k < nube.n; k++) { const p = L[k % L.length], u = (az(k, 5) + w * 0.4) % 1, f = 1 + 0.28 * (sube ? u : 1 - u) + 0.05; nube.pon(k, p[0] * f, p[1] * f, p[2] * f, k < m ? 1 : 0); } nube.lista(); }; va(c.su, c.fab, v.e, true); va(c.ba, c.arb, v.s * 1.6, false);
    },
    grafs: v => [{ x: { n: 'Años', de: 0, a: 50, paso: 10 }, y: { n: 'CO₂ (ppm)', de: 250, a: 750, paso: 100 }, curvas: [{ p: [[0, 420], [50, ppm(v, 50)]], c: 'a', cls: 'fan' }], marcas: [{ y: 420, t: 'hoy' }], viva: (_, r, t) => { const a = Math.min(50, t / 6 * 50); return [{ p: [[0, 420], [a, ppm(v, a)]], c: 'a' }]; }, punto: (_, r, t) => { const a = Math.min(50, t / 6 * 50); return [a, ppm(v, a), 'a']; } }],
  };

  // ---- Conejos en una isla: crecen o bajan hasta los que la comida alcanza a mantener (0.2 kg diarios cada uno).
  const cone = (v, t) => { const K = v.f / 0.2; return K / (1 + (K / v.n - 1) * Math.exp(-0.5 * t)); };
  G.isla = {
    titulo: 'Conejos en una isla con pasto', v: { n: 50, f: 90 }, dura: 6, mandos: { n: { n: 'Conejos al inicio', u: '', min: 50, max: 500, paso: 50, c: 'a' }, f: { n: 'Pasto que crece al día', u: 'kg', min: 20, max: 100, paso: 10, c: 'c' } },
    calc: v => ({ K: v.f / 0.2 }), lee: (v, r) => `$${v.f} \\div 0.2 = ${N(r.K, 0)}$ conejos`,
    dice: (v, r) => (v.n < r.K * 0.999 ? `Hay comida de sobra: nacen más de los que mueren hasta llegar a unos ${N(r.K, 0)}.` : v.n > r.K * 1.001 ? `La comida no alcanza: mueren más de los que nacen hasta quedar unos ${N(r.K, 0)}.` : 'Nacen tantos como mueren: la población no cambia.'),
    datos: (v, r, t) => { const a = Math.min(12, t * 2); return [{ n: 'Mes', x: `${N(a, 0)}`, c: 'c' }, { n: 'Conejos', x: `${N(cone(v, a), 0)}`, c: 'a' }, { n: 'La isla sostiene', x: `${N(r.K, 0)}`, c: 'd' }]; },
    aspecto: 1.5, camara: { en: [0.5, 5.6, 9], mira: [0, 0.1, 0] },
    monta(T, K) {
      const c = {}; T.cilindro({ r: 5.6, h: 0.1, c: 'a', opac: 0.5, en: [0, -0.32, 0], sombra: false }); T.cilindro({ r: 4.2, r2: 4.5, h: 0.5, c: 'oro', en: [0, -0.25, 0], rugoso: 1 }); T.cilindro({ r: 3.9, h: 0.1, c: 'c3', en: [0, 0, 0], rugoso: 1 });
      c.h = K.nube(700, { caja: [0.035, 0.24, 0.035], c: 'd', rugoso: 1, sombra: false }); c.b = K.nube(50, { r: 0.2, c: 'blanco' }); c.k = K.nube(50, { r: 0.13, c: 'blanco' }); c.o = K.nube(100, { caja: [0.05, 0.2, 0.035], c: 'blanco' }); c.s = Array(50).fill(0); return c;
    },
    cuadro(c, v, r, t, dt) {
      const f = U.va(c, 'f', v.f, dt), n = cone(v, Math.min(12, t * 2)) / 10, w = performance.now() / 1000; for (let k = 0; k < 700; k++) { const a = az(k, 1) * 6.28, q = 3.8 * Math.sqrt(az(k, 2)); c.h.pon(k, q * Math.cos(a), 0.14, q * Math.sin(a), k < f * 7 ? 0.6 + 0.6 * az(k, 3) : 0); } c.h.lista();
      for (let k = 0; k < 50; k++) { c.s[k] += ((k < n ? 1 : 0) - c.s[k]) * (1 - Math.exp(-dt * 6)); const a = k * 2.4 + 0.15 * Math.sin(w * 0.3 + k), q = 3.5 * Math.sqrt((k + 0.6) / 50), y = 0.2 + 0.22 * Math.max(0, Math.sin(w * 5 + k * 2)) * (az(k, Math.floor(w * 0.6)) > 0.6 ? 1 : 0), x = q * Math.cos(a), z = q * Math.sin(a), s = c.s[k]; c.b.pon(k, x, y, z, s); c.k.pon(k, x + 0.2, y + 0.17, z, s); for (const j of [0, 1]) c.o.pon(2 * k + j, x + 0.18, y + 0.36, z + (j ? 0.06 : -0.06), s); } c.b.lista(); c.k.lista(); c.o.lista();
    },
    grafs: (v, r) => [{ x: { n: 'Meses', de: 0, a: 12, paso: 2 }, y: { n: 'Conejos', de: 0, a: 500, paso: 100 }, curvas: [{ p: INM.curva(t => cone(v, t), 0, 12), c: 'a' }], marcas: [{ y: r.K, t: r.K < 500 ? 'lo que la isla sostiene' : '' }], asas: [{ k: 'n', en: [0, v.n], c: 'a', de: (x, y) => y }], punto: (_, q, t) => [Math.min(12, t * 2), cone(v, Math.min(12, t * 2)), 'a'] }],
  };

  // ---- 100 g de agua, de aceite y de hierro reciben la misma energía. Calores en J por gramo y grado.
  const CAL = [['Agua', 4.2, 'b'], ['Aceite', 2, 'oro'], ['Hierro', 0.45, 'gris']];
  G.calienta3 = {
    titulo: 'Agua, aceite y hierro con la misma energía', v: { E: 0 }, mandos: { E: { n: 'Energía para cada uno', u: 'kJ', min: 0, max: 4.5, paso: 0.5, c: 'd' } },
    calc: v => ({ T: CAL.map(([, k]) => 20 + v.E * 10 / k) }), lee: (v, r) => `Aceite: $${N(v.E * 1000, 0)} \\div (100 \\cdot 2) = ${N(v.E * 5)}\\ °\\text{C}$ más`,
    dice: (v, r) => (v.E === 0 ? 'Los tres están a 20 °C y pesan lo mismo: 100 gramos.' : `Con la misma energía, el hierro va en ${N(r.T[2], 0)} °C y el agua apenas en ${N(r.T[0], 0)} °C.`),
    datos: (v, r) => CAL.map(([n, , c], k) => ({ n, x: `${N(r.T[k], 0)} °C`, c: ['b', 'd', 'a'][k] })),
    aspecto: 1.7, camara: { en: [1, 3.6, 10.5], mira: [0, 1.8, 0] },
    monta(T, K) {
      K.mesa(10, 4.4); const c = { t: [], f: [] }; CAL.forEach(([n, , col], k) => { const x = (k - 1) * 3; T.caja({ t: [1.9, 0.3, 1.7], c: 'n', metal: 0.4, en: [x, 0.15, 0] }); c.f.push(T.cilindro({ r: 0.72, h: 0.05, c: 'bad', brillo: true, en: [x, 0.32, 0] })); if (k < 2) { const u = U.vaso(T, K, { r: 0.78, h: 1.6, en: [x, 0.35, 0], c: col }); u.nivel(k ? 1.12 : 1.02); } else T.caja({ t: [0.62, 0.62, 0.62], c: 'gris', metal: 0.7, en: [x, 0.67, 0] }); T.etiqueta(n, { en: [x, 0.2, 1.2] }); K.varilla([x + 0.5, 0.75, 0], [x + 0.5, 3.9, 0], 0.11, { c: 'blanco', opac: 0.35, sombra: false }); T.esfera({ r: 0.17, c: 'bad', en: [x + 0.5, 0.8, 0] }); c.t.push(T.cilindro({ r: 0.065, h: 1, c: 'bad' })); }); return c;
    },
    cuadro(c, v, r, t, dt) { r.T.forEach((q, k) => { const h = 0.2 + U.va(c, 'h' + k, q, dt, 3) * 0.024; c.t[k].scale.y = h; c.t[k].position.set((k - 1) * 3 + 0.5, 0.8 + h / 2, 0); }); const e = U.va(c, 'e', v.E / 4.5, dt); c.f.forEach(o => { o.material.emissiveIntensity = 0.1 + e; }); },
    grafs: (v, r) => [{ x: { n: 'Energía (kJ)', de: 0, a: 4.5, paso: 0.5 }, y: { n: 'Temperatura (°C)', de: 0, a: 125, paso: 25 }, curvas: CAL.map(([n, k], i) => ({ p: [[0, 20], [4.5, 20 + 45 / k]], c: ['b', 'd', 'a'][i], n: n.toLowerCase(), en: [i === 2 ? 3.9 : 4.45, i === 2 ? 108 : i ? 20 + 45 / k + 6 : 8] })), asas: [{ k: 'E', en: [v.E, r.T[1]], c: 'd', de: x => x }], punto: () => [[v.E, r.T[0], 'b'], [v.E, r.T[2], 'a']] }],
  };

  // ---- El átomo de hidrógeno: bajar de un nivel a otro suelta luz de un solo color.
  const niv = n => -13.6 / n ** 2, COLOR = l => [[380, '#7a2bff'], [440, '#3a3cff'], [490, '#00c8e8'], [520, '#20d050'], [580, '#ffd400'], [620, '#ff8a00'], [700, '#ff2a2a']].find(([x]) => l <= x)?.[1] || '#ff2a2a', nom = l => (l < 380 ? 'ultravioleta, invisible' : l > 700 ? 'infrarroja, invisible' : l < 440 ? 'violeta' : l < 480 ? 'azul' : l < 510 ? 'azul verdosa' : 'roja');
  G.niveles = {
    titulo: 'Un átomo de hidrógeno que suelta luz', v: { i: 3, f: 1 }, mandos: { i: { n: 'Nivel de salida', u: '', min: 2, max: 6, paso: 1, c: 'a' }, f: { n: 'Nivel de llegada', u: '', min: 1, max: 5, paso: 1, c: 'c' } },
    calc: v => { const E = niv(v.i) - niv(v.f); return { E, l: E > 0 ? 1240 / E : null }; }, lee: (v, r) => (r.l ? `$E = ${N(r.E, 2)}\\ \\text{eV}$, onda de $${N(r.l, 0)}\\ \\text{nm}$` : 'No baja: no sale luz'),
    dice: (v, r) => (!r.l ? (v.i === v.f ? 'Se queda en su nivel: ni recibe ni suelta energía.' : 'Para subir de nivel el electrón tiene que recibir energía, no soltarla.') : `Cae del nivel ${v.i} al ${v.f} y suelta una luz ${nom(r.l)}.`),
    datos: (v, r) => [{ n: 'Salto', x: `${v.i} → ${v.f}`, c: 'a' }, { n: 'Energía', x: r.l ? `${N(r.E, 2)} eV` : '0 eV', c: 'd' }, { n: 'Luz', x: r.l ? nom(r.l).split(',')[0] : 'ninguna', c: 'c' }],
    aspecto: 1.35, camara: { en: [0, 5.5, 9.5], mira: [0, 0, 0] },
    monta(T, K) {
      const c = { a: [], t: 0, K }; for (let n = 1; n <= 6; n++) { c.a.push(T.toro({ r: 0.55 + n * 0.58, grosor: 0.022, c: 'b', rot: [Math.PI / 2, 0, 0], sombra: false })); T.etiqueta(`${n}`, { en: [-(0.55 + n * 0.58), 0, 0], cls: 'num' }); }
      T.esfera({ r: 0.28, c: 'bad' }); T.etiqueta('+', { en: [0, 0, 0], cls: 'signo' }); c.e = T.esfera({ r: 0.17, c: 'a', brillo: true }); c.h = K.halo('b', 1, [0, 0, 0]); c.o = K.rastro(70, { r: 0.055, c: 'blanco', brillo: true }); return c;
    },
    cambia(c, v, r) { c.t = 0; c.inv = r.l && (r.l < 380 || r.l > 700); const k = r.l ? c.inv ? c.K.col('gris') : new c.e.material.color.constructor(COLOR(r.l)) : null; if (k) { for (let i = 0; i < 70; i++) c.o.color(i, k); c.h.material.color.copy(k); } c.a.forEach((o, n) => { o.scale.setScalar(1); o.material.emissiveIntensity = n + 1 === v.i || n + 1 === v.f ? 0.9 : 0.12; }); },
    cuadro(c, v, r, t, dt) {
      c.t = (c.t + dt) % 4; const R = n => 0.55 + n * 0.58, cae = Math.min(1, Math.max(0, (c.t - 1.2) / 0.25)), n = r.l ? v.i + (v.f - v.i) * cae : v.i, a = t * 2.2; c.e.position.set(R(n) * Math.cos(a), 0, R(n) * Math.sin(a));
      const s = (c.t - 1.4) * 4.2, on = r.l && s > 0; c.h.visible = on && c.t < 1.9; if (!on) c.g0 = null; else if (!c.g0) c.g0 = [c.e.position.x, c.e.position.z, a]; c.h.position.copy(c.e.position); c.h.scale.setScalar(Math.max(0.01, 1.8 - (c.t - 1.4) * 3));
      const L = r.l ? Math.max(0.22, Math.min(1.1, r.l / 700)) : 1; c.o.pinta(on ? Array.from({ length: 70 }, (_, k) => { const d = s - k * 0.04; if (d < 0 || (c.inv && k % 6 > 1)) return [0, -99, 0]; return [c.g0[0] + d * Math.cos(c.g0[2]), 0.28 * Math.sin(k * 0.04 / L * 6.28) * Math.sin(Math.min(1, k / 69) * Math.PI), c.g0[1] + d * Math.sin(c.g0[2])]; }) : []);
    },
    grafs: (v, r) => [{ x: { n: 'Nivel', de: 0, a: 6.5, paso: 1 }, y: { n: 'Energía (eV)', de: -14, a: 0, paso: 2 }, curvas: [...[1, 2, 3, 4, 5, 6].map(n => ({ p: [[n - 0.35, niv(n)], [n + 0.35, niv(n)]], c: n === v.i ? 'a' : n === v.f ? 'c' : 'b', cls: n === v.i || n === v.f ? undefined : 'fan' })), { p: [[v.i, niv(v.i)], [v.f, niv(v.i)], [v.f, niv(v.f)]], c: 'd' }], punto: () => [[v.i, niv(v.i), 'a'], [v.f, niv(v.f), 'c']] }],
  };

  // ---- Un cristal de sal: al correr una capa, quedan frente a frente cargas iguales y se parte.
  G.redsal = {
    titulo: 'Un cristal de sal de cocina, ion por ion', v: { d: 0 }, mandos: { d: { n: 'Iones que se corre la capa', u: '', min: 0, max: 2, paso: 0.25, c: 'a' } },
    calc: v => ({ F: Math.cos(Math.PI * v.d), rota: Math.abs(v.d - 1) < 0.3 }), lee: (v, r) => (r.F > 0.01 ? `Se atraen: $${N(100 * r.F, 0)}\\,\\%$` : r.F < -0.01 ? `Se repelen: $${N(-100 * r.F, 0)}\\,\\%$` : 'Ni se atraen ni se repelen'),
    dice: v => (v.d === 0 || v.d === 2 ? 'Frente a cada ion positivo hay uno negativo: las capas se atraen.' : v.d === 1 ? 'Positivo frente a positivo y negativo frente a negativo: la capa salta y el cristal se parte.' : Math.abs(v.d - 1) < 0.5 ? 'Las cargas iguales quedan más cerca: ahora se empujan.' : v.d < 1 ? 'La atracción se debilita.' : 'Las cargas contrarias se vuelven a acercar.'),
    datos: (v, r) => [{ n: 'Corrimiento', x: `${N(v.d, 2)} ${v.d === 1 ? 'ion' : 'iones'}`, c: 'a' }, { n: 'Entre las capas', x: r.F > 0.01 ? 'se atraen' : r.F < -0.01 ? 'se repelen' : 'nada', c: 'c' }, { n: 'El cristal', x: r.rota ? 'se parte' : 'aguanta', c: 'd' }],
    aspecto: 1.35, camara: { en: [3.4, 3.8, 10], mira: [0.4, 1.7, 0] },
    monta(T, K, L) {
      const c = { a: T.grupo() }; T.piso({ y: -0.45 }); const pone = (g, y) => { for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 4; k++) { const na = (i + j + k + y) % 2 === 0; T.esfera({ r: na ? 0.3 : 0.45, c: na ? 'a' : 'c', en: [(i - 2.5) * 0.78, (y + j) * 0.78, (k - 1.5) * 0.78], dentro: g }); if (k === 3) T.etiqueta(na ? '+' : '−', { obj: g, off: [(i - 2.5) * 0.78, (y + j) * 0.78, 1.65], cls: 'signo' }); } };
      pone(T.grupo(), 0); pone(c.a, 2); L.asa3(c.a, 'd', { eje: 'x', mapa: d => d * 0.78 }); return c;
    },
    cuadro(c, v, r, t, dt) { c.a.position.x = U.va(c, 'x', v.d * 0.78, dt, 10); c.a.position.y = U.va(c, 'y', r.F < 0 ? -r.F * 1.1 : 0, dt, 5); c.a.rotation.z = U.va(c, 'r', r.F < 0 ? r.F * 0.1 : 0, dt, 5); },
    grafs: (v, r) => [{ x: { n: 'Corrimiento (iones)', de: 0, a: 2, paso: 0.5 }, y: { n: 'Atracción (%)', de: -110, a: 110, paso: 50 }, curvas: [{ p: INM.curva(d => 100 * Math.cos(Math.PI * d), 0, 2), c: 'a' }], asas: [{ k: 'd', en: [v.d, 100 * r.F], c: 'a', de: x => x }] }],
  };

  // ------------------------------------------------------------------------------------------------------- las lecciones
  const pre = (q, ops, bien, porque) => ({ q, ops, bien, porque });
  inmSuma('icf-cn-movimiento-2', { 'Paso a paso: de las fuerzas a la aceleración': [inmHaz('cuerdas', 'Una cuerda hala con 3 N y otra con 4 N. Abre el **ángulo** hasta que entre las dos hagan **5 N**.', { hasta: (r, v) => v.a === 90, sol: { a: 90 }, predice: pre('Dos cuerdas halan una caja, con 3 N y con 4 N. ¿Cuánto hacen juntas?', ['Siempre 7 N', 'Depende de hacia dónde halen', 'Siempre 3.5 N'], 1, 'Las fuerzas tienen dirección. Hacia el mismo lado dan 7 N; una contra la otra, solo 1 N.') }, 'Entre 7 N y 1 N cabe todo: la fuerza neta depende del ángulo, no solo de los números.')] });
  inmSuma('icf-cn-materia-2', { 'Busca la diferencia': [inmHaz('destila', 'Hay 40 mL de alcohol y 60 mL de agua revueltos. Ajusta la **columna** para que al vaso llegue **solo el alcohol**.', { hasta: r => r.al && !r.ag, sol: { T: 85 }, predice: pre('El alcohol hierve a 78 °C y el agua a 100 °C. ¿Cuál sale primero?', ['El agua, porque hay más', 'El alcohol', 'Los dos a la vez'], 1, 'Se hace vapor primero el que hierve a menor temperatura. La cantidad no manda.') }, 'Los separa una diferencia: su punto de ebullición. En la vida real siempre se cuela un poco de agua.')] });
  inmSuma('icf-cn-materia-3', { 'Más difícil: leer la curva y enfriar': [inmHaz('cristales', 'En 100 g de agua a 60 °C hay 110 g de nitrato de potasio disueltos. **Enfría** hasta que aparezcan **78 g** de cristales.', { mueve: ['T'], hasta: r => Math.abs(r.c - 78) < 0.01, sol: { T: 20 }, predice: pre('El agua caliente está llena de nitrato disuelto. ¿Qué pasa al enfriarla?', ['Cabe más nitrato', 'Una parte se vuelve cristal', 'El nitrato se evapora'], 1, 'En agua fría cabe menos. Lo que ya no cabe se junta y aparece en el fondo.') }, 'A 20 °C solo caben 32 g: $110 - 32 = 78$. La distancia entre el punto y la curva son los cristales.')] });
  inmSuma('icf-cn-ecosistemas-1', { 'Mover un eslabón': [inmHaz('cascada', 'En este páramo ya no hay pumas. Devuélvelos **uno a uno** hasta que el pasto cubra al menos el **70 %** del suelo.', { hasta: r => r.pa >= 70, sol: { p: 8 }, predice: pre('Los pumas no comen pasto. Si desaparecen, ¿qué le pasa al pasto?', ['Nada', 'Hay más pasto', 'Hay menos pasto'], 2, 'Sin pumas hay más venados, y los venados sí comen pasto.') }, 'Mover un eslabón mueve toda la cadena, también a los que no se comen entre sí.')] });
  inmSuma('icf-cn-ecosistemas-2', { 'El carbono guardado': [inmHaz('balance', 'Cada año se emiten 40 gigatoneladas (miles de millones de toneladas) de CO₂ y salen 20. Mueve los mandos hasta que lo que hay en el aire **quede igual**.', { hasta: r => r.q === 0, sol: { e: 20 }, predice: pre('Se emite un poco menos, pero todavía más de lo que sale. ¿Qué hace el CO₂ del aire?', ['Baja', 'Se queda igual', 'Sigue subiendo, más despacio'], 2, 'Es como una tina: si entra más de lo que sale, el nivel sube, aunque abras menos la llave.') }, 'Para que no suba no basta con emitir menos que antes: lo que entra debe igualar a lo que sale.')] });
  inmSuma('icf-cn-ecosistemas-3', { 'El límite': [inmHaz('isla', 'Cada conejo come 0.2 kg al día. Haz que la población **baje** hasta quedarse en unos **300**.', { hasta: (r, v) => Math.abs(r.K - 300) < 0.01 && v.n > 300, sol: { n: 500, f: 60 }, predice: pre('En una isla donde caben 300 conejos sueltan 500. ¿Qué pasa?', ['Siguen creciendo', 'Bajan hasta unos 300', 'Mueren todos'], 1, 'La comida no alcanza para 500. Mueren más de los que nacen, hasta que vuelve a alcanzar.') }, 'Desde abajo o desde arriba, la curva termina en el mismo número: el que la comida sostiene.')] });
  inmSuma('icf-cn-energia-2', { 'Unos cuestan más': [inmHaz('calienta3', 'Hay 100 g de cada uno, a 20 °C. Dales la misma **energía** hasta que el **aceite** llegue a **40 °C**.', { hasta: r => Math.abs(r.T[1] - 40) < 0.01, sol: { E: 4 }, predice: pre('Agua, aceite y hierro reciben la misma energía. ¿Cuál se calienta más?', ['El agua', 'El hierro', 'Los tres igual'], 1, 'Cada gramo de hierro necesita muy poca energía para subir un grado. El agua necesita casi diez veces más.') }, 'Recta más acostada, más energía por grado. Por eso el mar tarda en calentarse y en enfriarse.')] });
  inmSuma('icf-cn-atomo-1', { 'Niveles de energía: de dónde sale la luz': [inmHaz('niveles', 'Cambia los niveles hasta que el hidrógeno suelte luz **azul verdosa**, de 486 nm. El eV mide energía; un nm es la millonésima parte de un milímetro.', { hasta: r => !!r.l && Math.abs(r.l - 486) < 2, sol: { i: 4, f: 2 }, predice: pre('¿Cuándo suelta luz un electrón?', ['Al bajar a un nivel de menor energía', 'Al subir de nivel', 'Todo el tiempo, mientras gira'], 0, 'Al bajar le sobra energía, y esa energía sale convertida en luz.') }, 'Cada salto da un solo color. Por eso la luz de cada elemento es como su huella.')] });
  inmSuma('icf-cn-atomo-2', { Entregar: [inmHaz('redsal', 'Un golpe **corre** la capa de arriba. Muévela hasta que queden frente a frente **cargas iguales**.', { hasta: (r, v) => v.d === 1, sol: { d: 1 }, predice: pre('Le das un golpe a un grano de sal. ¿Qué hace?', ['Se dobla, como un alambre', 'Se parte', 'Se estira'], 1, 'Al correrse una capa, los iones iguales quedan de frente y se empujan.') }, 'La misma red que la hace dura la hace frágil: basta correr un ion para que la atracción sea repulsión.')] });
})();
