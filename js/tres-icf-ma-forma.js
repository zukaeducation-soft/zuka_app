// Maqueta 3D del mundo «Forma y triángulos» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Una pizarra de pie
// sobre una base: cada acto arma en ella su figura con varillas, baldosas y láminas (un ángulo que se abre, un triángulo que se
// acomoda, varillas que cierran o no, cuadrados sobre los catetos, un poste con su cable, una foto que se amplía, sombras del
// Sol, una rampa, un faro y un cerro). Lo que el acto pone se quita solo al terminar.
{
  const D = Math.PI / 180;
  // Puntos de un arco en el plano de la pizarra: centro o, radio r, de a1 a a2 grados.
  const arco = (o, r, a1, a2, z = o[2] || 0) => {
    const n = Math.max(2, Math.ceil(Math.abs(a2 - a1) / 5)), pts = [];
    for (let k = 0; k <= n; k++) { const a = (a1 + (a2 - a1) * k / n) * D; pts.push([o[0] + r * Math.cos(a), o[1] + r * Math.sin(a), z]); }
    return pts;
  };
  const num = v => String(+(+v).toFixed(2)).replace('-', '−');

  // Piezas que se rehacen en cada cambio: lo dibujado va a c.piezas, c.rotulos y c.toques, y c.pinta() lo vuelve a armar.
  const kit = (T, c) => {
    c.piezas = []; c.rotulos = []; c.toques = [];
    const P = o => { c.piezas.push(o); return o; };
    c.limpia = () => {
      c.toques.forEach(o => T.toca(o, null)); c.toques = [];
      c.piezas.forEach(o => T.quita(o)); c.piezas = [];
      c.rotulos.forEach(e => e.quita()); c.rotulos = [];
    };
    c.pinta = () => { c.limpia(); if (c.dib) c.dib(c); };
    c.pieza = P;
    c.vara = (a, b, col = 'a', r = 0.06, op = {}) => (Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) < 1e-3 ? null : P(T.linea([a, b], { r, c: col, ...op })));
    c.poli = (pts, col = 'a', r = 0.05, op = {}) => P(T.linea([...pts, pts[0]], { r, c: col, ...op }));
    c.bola = (en, col = 'blanco', r = 0.12, op = {}) => P(T.esfera({ r, c: col, en, ...op }));
    c.tx = (t, en, cls, col) => { const e = T.etiqueta(t, { en, cls, c: col }); c.rotulos.push(e); return e; };
    c.toque = (o, fn) => { T.toca(o, fn); c.toques.push(o); return o; };
    // Lámina con volumen (un triángulo, un sector): puntos [x, y] de la pizarra, gruesa hacia el frente desde z.
    c.losa = (pts, col = 'b', op = {}) => {
      const S = new T.THREE.Shape(pts.map(p => new T.THREE.Vector2(p[0], p[1])));
      const g = new T.THREE.ExtrudeGeometry(S, { depth: op.grueso || 0.05, bevelEnabled: false });
      return P(T.pon(new T.THREE.Mesh(g, T.mat(col, { opac: op.opac ?? 0.6, doble: true })), { en: op.en || [0, 0, op.z ?? 0], rot: op.rot }));
    };
    c.sector = (o, r, a1, a2, col = 'd', opac = 0.5) => (Math.abs(a2 - a1) < 1 ? null : c.losa([[o[0], o[1]], ...arco(o, r, a1, a2).map(p => [p[0], p[1]])], col, { opac, z: (o[2] || 0) - 0.05 }));
    // Marca de ángulo recto: un cuadradito en o entre la dirección a (grados) y a + 90.
    c.recto = (o, a, s = 0.45, col = 'd') => {
      const u = [Math.cos(a * D) * s, Math.sin(a * D) * s], v = [-u[1], u[0]], z = o[2] || 0;
      c.vara([o[0] + u[0], o[1] + u[1], z], [o[0] + u[0] + v[0], o[1] + u[1] + v[1], z], col, 0.03);
      c.vara([o[0] + v[0], o[1] + v[1], z], [o[0] + u[0] + v[0], o[1] + u[1] + v[1], z], col, 0.03);
    };
    // Baldosa de pie sobre la pizarra.
    c.baldosa = (x, y, s, col) => P(T.caja({ t: [s * 0.9, s * 0.9, 0.1], c: col, en: [x, y, 0.05], redondo: 0.2 }));
    // Mando: un riel con una perilla que se arrastra (y su deslizador accesible). Lo pone el acto y se quita al terminar.
    c.mando = op => {
      const [x0, y0, z0] = op.en, L = op.largo || 3.4;
      T.caja({ t: [L + 0.4, 0.07, 0.14], c: 'gris', en: [x0 + L / 2, y0, z0], redondo: 0.5 });
      if (op.rotulo) T.etiqueta(op.rotulo, { en: [x0 + L / 2, y0 + 0.42, z0], cls: 'eje' });
      const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [x0, y0 + 0.1, z0] });
      return T.arrastra(perilla, { eje: 'x', de: op.de, a: op.a, paso: op.paso || 1, valor: op.valor, nombre: op.nombre, texto: op.texto,
        mapa: v => x0 + (v - op.de) / (op.a - op.de) * L, al: v => { op.al(v); c.pinta(); } });
    };
  };
  const R1 = [-4.6, 0.32, 1.75], R2 = [0.9, 0.32, 1.75], R0 = [-1.9, 0.32, 1.75];
  const CAM = [[0, 3.8, 10.5], [0, 2.3, 0.3]];

  TRES.escenas['icf-ma-forma'] = {
    titulo: 'Ángulos y triángulos en 3D: arrastra para girar, mueve las perillas y toca las piezas',
    camara: { en: CAM[0], mira: CAM[1] },
    orbita: { thMax: 0.9, phMin: 0.75, phMax: 1.62, min: 6, max: 20 },
    monta(T) {
      T.piso({ y: 0 });
      const c = { dib: null };
      kit(T, c);
      T.caja({ t: [11, 0.2, 3.8], c: 'n3', en: [0, 0.1, 0.5], redondo: 0.05, rugoso: 0.9 });          // base
      T.caja({ t: [10.6, 4.7, 0.2], c: 'n', en: [0, 2.55, -0.3], redondo: 0.04, rugoso: 0.9 });       // pizarra
      return c;
    },
    actos: {
      'icf-ma-forma-1': {
        // Un ángulo: dos varillas con bisagra; una queda quieta y la otra se abre.
        0: {
          invita: 'Esta bisagra tiene dos varillas que salen del mismo punto. Arrastra la perilla, abre el ángulo hasta que las dos formen una línea recta y lee cuántos grados mide.',
          pon(T, c) {
            c.a = 30;
            c.dib = c => {
              const O = [-1.2, 1.1, 0.02], L = 3.4, a = c.a * D;
              c.vara(O, [O[0] + L, O[1], O[2]], 'b', 0.07);
              c.vara(O, [O[0] + L * Math.cos(a), O[1] + L * Math.sin(a), O[2]], 'a', 0.07);
              c.bola(O, 'blanco', 0.14);
              if (c.a === 90) c.recto(O, 0, 0.55); else c.sector(O, 0.9, 0, c.a, 'd');
              const tipo = c.a === 0 ? 'cerrado' : c.a < 90 ? 'agudo' : c.a === 90 ? 'recto' : c.a < 180 ? 'obtuso' : 'media vuelta';
              c.tx(`${c.a}°`, [O[0] + 1.45 * Math.cos(a / 2), O[1] + 1.45 * Math.sin(a / 2) + 0.1, 0.2], 'num');
              c.tx(tipo, [0, 4.45, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 0, a: 180, paso: 5, valor: 30, nombre: 'Abertura', rotulo: 'abertura', texto: v => `${v}°`, al: v => { c.a = v; } });
          },
          meta: { cumple: c => c.a === 180, bien: 'Media vuelta: 180°. La vuelta entera tiene el doble, 360°, y un cuarto de vuelta son 90°, el ángulo recto.', resuelve(c) { c.a = 180; c.pinta(); } },
        },
        // Dos ángulos vecinos sobre una recta.
        3: {
          invita: 'Un rayo sale de una recta y forma dos ángulos vecinos. Gira el rayo con la perilla y mira los dos números. Déjalo donde los dos ángulos midan lo mismo.',
          pon(T, c) {
            c.a = 60;
            c.dib = c => {
              const O = [0, 1.3, 0.02], a = c.a * D;
              c.vara([-4.3, O[1], O[2]], [4.3, O[1], O[2]], 'b', 0.07);
              c.vara(O, [O[0] + 3 * Math.cos(a), O[1] + 3 * Math.sin(a), O[2]], 'a', 0.07);
              c.bola(O, 'blanco', 0.14);
              if (c.a === 90) { c.recto(O, 0, 0.5); c.recto(O, 90, 0.5); } else { c.sector(O, 0.95, 0, c.a, 'd'); c.sector(O, 0.8, c.a, 180, 'c'); }
              c.tx(`${c.a}°`, [O[0] + 1.55 * Math.cos(a / 2), O[1] + 1.55 * Math.sin(a / 2), 0.2], 'num', 'd');
              const b = (c.a + 180) / 2 * D;
              c.tx(`${180 - c.a}°`, [O[0] + 1.45 * Math.cos(b), O[1] + 1.45 * Math.sin(b), 0.2], 'num', 'c');
              c.tx(`$${c.a}^\\circ + ${180 - c.a}^\\circ = 180^\\circ$`, [0, 4.45, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 10, a: 170, paso: 5, valor: 60, nombre: 'Rayo', rotulo: 'rayo', texto: v => `${v}°`, al: v => { c.a = v; } });
          },
          meta: { cumple: c => c.a === 90, bien: 'Los dos miden 90°. Los vecinos sobre una recta siempre completan 180°: si uno se abre, el otro se cierra lo mismo.', resuelve(c) { c.a = 90; c.pinta(); } },
        },
        // Un triángulo cuyos ángulos de la base se mueven; la punta se acomoda sola.
        5: {
          invita: 'Mueve las perillas para cambiar los ángulos de la base del triángulo y mira la suma de los tres. Busca la forma en la que la punta de arriba sea un ángulo recto.',
          pon(T, c) {
            c.al = 60; c.be = 50;
            c.dib = c => {
              const ta = Math.tan(c.al * D), tb = Math.tan(c.be * D), xC = 6 * tb / (ta + tb), h = xC * ta, s = Math.min(1.2, 3.2 / h), y0 = 0.85;
              const A = [-3 * s, y0, 0.02], B = [3 * s, y0, 0.02], C = [-3 * s + xC * s, y0 + h * s, 0.02], ga = 180 - c.al - c.be;
              c.losa([[A[0], A[1]], [B[0], B[1]], [C[0], C[1]]], 'a1', { opac: 0.3, z: -0.06 });
              c.poli([A, B, C], 'a', 0.06);
              c.sector(A, 0.6, 0, c.al, 'd'); c.sector(B, 0.6, 180 - c.be, 180, 'c');
              const aCA = Math.atan2(A[1] - C[1], A[0] - C[0]) / D, aCB = Math.atan2(B[1] - C[1], B[0] - C[0]) / D;
              if (ga === 90) c.recto(C, aCB, 0.4); else c.sector(C, 0.5, aCA, aCB, 'b');
              c.tx(`${c.al}°`, [A[0] + 1.05, A[1] + 0.3, 0.2], 'num', 'd');
              c.tx(`${c.be}°`, [B[0] - 1.05, B[1] + 0.3, 0.2], 'num', 'c');
              c.tx(`${ga}°`, [C[0], C[1] + 0.35, 0.2], 'num', 'b');
              c.tx(`$${c.al}^\\circ + ${c.be}^\\circ + ${ga}^\\circ = 180^\\circ$`, [0, 4.5, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R1, largo: 3.6, de: 20, a: 75, paso: 5, valor: 60, nombre: 'Ángulo en A', rotulo: 'ángulo en A', texto: v => `${v}°`, al: v => { c.al = v; } });
            c.mando({ en: R2, largo: 3.6, de: 20, a: 75, paso: 5, valor: 50, nombre: 'Ángulo en B', rotulo: 'ángulo en B', texto: v => `${v}°`, al: v => { c.be = v; } });
          },
          meta: { cumple: c => c.al + c.be === 90, bien: 'La punta mide 90° cuando los otros dos suman 90. Los tres ángulos de un triángulo siempre suman 180°: si uno crece, los otros se achican.', resuelve(c) { c.al = 50; c.be = 40; c.pinta(); } },
        },
        // Tres varillas: la base se estira; las de 5 y 4 intentan juntarse arriba.
        7: {
          invita: 'Iván tiene varillas de 5 y 4 sobre una base que se estira. Mueve la base, busca hasta dónde el triángulo todavía cierra y déjala en el entero más largo que sirve.',
          pon(T, c) {
            c.L = 6; c.vio = false;
            c.dib = c => {
              const u = 0.5, y0 = 1.0, L = c.L, P0 = [-L * u / 2, y0, 0.02], P1 = [L * u / 2, y0, 0.02];
              c.vara(P0, P1, 'b', 0.08);
              c.bola(P0, 'blanco', 0.12); c.bola(P1, 'blanco', 0.12);
              const x = (L * L + 25 - 16) / (2 * L), y2 = 25 - x * x;
              let estado;
              if (L > 1 && L < 9 && y2 > 1e-9) {
                const A = [P0[0] + x * u, y0 + Math.sqrt(y2) * u, 0.02];
                c.losa([[P0[0], P0[1]], [P1[0], P1[1]], [A[0], A[1]]], 'b1', { opac: 0.25, z: -0.06 });
                c.vara(P0, A, 'a', 0.08); c.vara(P1, A, 'c', 0.08); c.bola(A, 'ok', 0.13);
                c.tx('5', [(P0[0] + A[0]) / 2 - 0.3, (P0[1] + A[1]) / 2 + 0.2, 0.2], 'num', 'a');
                c.tx('4', [(P1[0] + A[0]) / 2 + 0.3, (P1[1] + A[1]) / 2 + 0.2, 0.2], 'num', 'c');
                estado = 'cierra';
              } else {   // no cierra: las dos varillas quedan acostadas y no se juntan (o se tocan en una línea)
                const d4 = L >= 9 ? -1 : 1;
                c.vara([P0[0], y0 + 0.25, 0.02], [P0[0] + 5 * u, y0 + 0.25, 0.02], 'a', 0.08);
                c.vara([P1[0], y0 + 0.5, 0.02], [P1[0] + d4 * 4 * u, y0 + 0.5, 0.02], 'c', 0.08);
                c.tx('5', [P0[0] + 2.5 * u, y0 + 0.62, 0.2], 'num', 'a');
                c.tx('4', [P1[0] + d4 * 2 * u, y0 + 0.88, 0.2], 'num', 'c');
                estado = L === 9 || L === 1 ? 'queda una línea, sin triángulo' : 'no se alcanzan';
              }
              c.tx(`base ${L}`, [0, y0 - 0.45, 0.2], 'num', 'b');
              c.tx(estado, [0, 4.45, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 11, paso: 1, valor: 6, nombre: 'Base', rotulo: 'base', texto: v => `${v}`, al: v => { c.L = v; if (v >= 9) c.vio = true; } });
          },
          meta: { cumple: c => c.vio && c.L === 8, bien: 'Con 8 todavía cierra, porque 5 + 4 = 9 pasa a 8. Con 9 las varillas quedan en línea y con más ya no se alcanzan.', resuelve(c) { c.vio = true; c.L = 8; c.pinta(); } },
        },
      },
      'icf-ma-forma-2': {
        // Un cuadrado de baldosas que crece por su lado.
        0: {
          invita: 'Este cuadrado está hecho de baldosas. Mueve la perilla para agrandar su lado y cuenta las baldosas. Déjalo cuando tenga exactamente 64.',
          pon(T, c) {
            c.n = 3;
            c.dib = c => {
              const u = 0.36, n = c.n, x0 = -n * u / 2, y0 = 0.75;
              for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c.baldosa(x0 + (i + 0.5) * u, y0 + (j + 0.5) * u, u, (i + j) % 2 ? 'b' : 'b1');
              c.tx(`lado ${n}`, [0, y0 - 0.35, 0.2], 'num');
              c.tx(`$${n} \\cdot ${n} = ${n * n}$ baldosas`, [0, 4.5, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 10, paso: 1, valor: 3, nombre: 'Lado', rotulo: 'lado', texto: v => `${v}`, al: v => { c.n = v; } });
          },
          meta: { cumple: c => c.n === 8, bien: 'Lado 8: 8 · 8 = 64. Por eso 8² = 64, y la raíz cuadrada de 64 es 8: el lado del cuadrado.', resuelve(c) { c.n = 8; c.pinta(); } },
        },
        // Triángulo rectángulo con un cuadrado de baldosas sobre cada cateto y una lámina sobre la hipotenusa.
        5: {
          invita: 'Sobre cada cateto crece un cuadrado de baldosas, y sobre la hipotenusa, una lámina. Mueve los dos catetos y busca unos con los que la lámina grande tenga justo 25.',
          pon(T, c) {
            c.ca = 2; c.cb = 5;
            c.dib = c => {
              const a = c.ca, b = c.cb, u = Math.min(0.5, 9 / (a + 2 * b), 3.85 / (2 * a + b));
              const X = x => (x - a / 2) * u, Y = y => 0.6 + (y + a) * u, Q = (x, y) => [X(x), Y(y), 0.02];
              for (let i = 0; i < a; i++) for (let j = 0; j < a; j++) c.baldosa(X(i + 0.5), Y(-j - 0.5), u, (i + j) % 2 ? 'c' : 'c1');
              for (let i = 0; i < b; i++) for (let j = 0; j < b; j++) c.baldosa(X(-i - 0.5), Y(j + 0.5), u, (i + j) % 2 ? 'd' : 'd1');
              const hip = [[a, 0], [0, b], [b, a + b], [a + b, a]];
              c.losa(hip.map(p => [X(p[0]), Y(p[1])]), 'a', { opac: 0.5, z: -0.02 });
              c.poli([Q(0, 0), Q(a, 0), Q(0, b)], 'blanco', 0.04);
              c.recto(Q(0, 0), 0, Math.min(0.35, u * 0.8), 'blanco');
              const c2 = a * a + b * b, h = Math.sqrt(c2);
              c.tx(`${a * a}`, [X(a / 2), Y(-a / 2), 0.25], 'num', 'c');
              c.tx(`${b * b}`, [X(-b / 2), Y(b / 2), 0.25], 'num', 'd');
              c.tx(`${c2}`, [X((a + b) / 2), Y((a + b) / 2), 0.25], 'num', 'a');
              c.tx(`$${a}^2 + ${b}^2 = ${c2}$${Number.isInteger(h) ? ` · hipotenusa ${h}` : ''}`, [0, 4.62, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R1, largo: 3.6, de: 1, a: 6, paso: 1, valor: 2, nombre: 'Cateto de abajo', rotulo: 'cateto de abajo', texto: v => `${v}`, al: v => { c.ca = v; } });
            c.mando({ en: R2, largo: 3.6, de: 1, a: 6, paso: 1, valor: 5, nombre: 'Cateto de pie', rotulo: 'cateto de pie', texto: v => `${v}`, al: v => { c.cb = v; } });
          },
          meta: { cumple: c => c.ca * c.ca + c.cb * c.cb === 25, bien: 'Catetos 3 y 4: 9 + 16 = 25 = 5². Los dos cuadrados pequeños llenan justo el de la hipotenusa, que mide 5.', resuelve(c) { c.ca = 3; c.cb = 4; c.pinta(); } },
        },
        // Un poste y un cable de largo fijo que baja hasta una estaca.
        7: {
          invita: 'El cable mide 17 m y su estaca está a 8 m del pie del poste. Sube la punta del poste hasta que el cable llegue justo a la estaca, ni flojo ni corto.',
          pon(T, c) {
            c.h = 6;
            const u = 0.22, y0 = 0.75, xP = -2.5, xE = xP + 8 * u;
            c.vara([-4.4, y0, 0.02], [1.6, y0, 0.02], 'gris', 0.04);   // suelo
            c.dib = c => {
              const top = [xP, y0 + c.h * u, 0.02], L = Math.sqrt(64 + c.h * c.h), justo = c.h === 15;
              c.pieza(T.cilindro({ r: 0.1, h: c.h * u, c: 'c', en: [xP, y0 + c.h * u / 2, 0.02] }));
              c.pieza(T.cono({ r: 0.12, h: 0.3, c: 'b', en: [xE, y0 + 0.1, 0.02], rot: [Math.PI, 0, 0] }));
              c.vara(top, [xE, y0, 0.02], justo ? 'ok' : 'd', 0.035);
              c.pieza(T.linea(arco([xE, y0, 0.0], 17 * u, 95, 150), { r: 0.02, c: 'gris', opac: 0.5 }));   // por donde alcanza el cable
              c.tx('8 m', [(xP + xE) / 2, y0 - 0.3, 0.2], 'num');
              c.tx(`h = ${c.h} m`, [xP - 0.75, y0 + c.h * u / 2, 0.2], 'num', 'c');
              c.tx(`el cable necesita $\\sqrt{8^2 + ${c.h}^2} ${Number.isInteger(L) ? '=' : '\\approx'} ${num(L.toFixed(1))}$ m`, [1.2, 4.5, 0.2], 'grande', justo ? 'ok' : undefined);
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            const punta = T.esfera({ r: 0.18, c: 'blanco', en: [xP, y0 + c.h * u, 0.1] });
            T.arrastra(punta, { eje: 'y', de: 1, a: 16, paso: 1, valor: 6, nombre: 'Alto del poste', texto: v => `${v} m`, mapa: v => y0 + v * u, al: v => { c.h = v; c.pinta(); } });
          },
          meta: { cumple: c => c.h === 15, bien: 'Poste de 15 m: 17² − 8² = 289 − 64 = 225, y la raíz es 15. Para hallar un cateto se resta.', resuelve(c) { c.h = 15; c.pinta(); } },
        },
      },
      'icf-ma-forma-3': {
        // Una foto con una casita: el ancho y el alto se estiran por separado.
        0: {
          invita: 'Esta foto mide 2 por 3, y a la izquierda queda la original. Amplíala hasta que el ancho mida 6: mueve el ancho y el alto sin que la casita se deforme.',
          pon(T, c) {
            c.W = 2; c.H = 3;
            const casa = (x0, y0, sx, sy, z, fan) => {   // la casita en coordenadas de la foto original (2 × 3)
              const M = p => [x0 + p[0] * sx, y0 + p[1] * sy];
              c.losa([[0, 0], [2, 0], [2, 3], [0, 3]].map(M), 'n1', { opac: fan ? 0.3 : 0.9, z: z - 0.06, grueso: 0.03 });
              c.losa([[0.4, 0.3], [1.6, 0.3], [1.6, 1.6], [0.4, 1.6]].map(M), 'b', { opac: fan ? 0.35 : 0.9, z });
              c.losa([[0.25, 1.6], [1.75, 1.6], [1, 2.45]].map(M), 'a', { opac: fan ? 0.35 : 0.9, z });
              const sol = []; for (let k = 0; k < 20; k++) sol.push([1.55 + 0.22 * Math.cos(k * 18 * D), 2.68 + 0.22 * Math.sin(k * 18 * D)]);
              c.losa(sol.map(M), 'd', { opac: fan ? 0.35 : 0.9, z });
              c.poli([[0, 0], [2, 0], [2, 3], [0, 3]].map(p => [...M(p), z + 0.06]), fan ? 'gris' : 'blanco', 0.025);
            };
            c.dib = c => {
              const u = 0.4, y0 = 0.7, x0 = 1 - c.W * u / 2, igual = Math.abs(c.W / 2 - c.H / 3) < 1e-9;
              casa(-4.6, y0, u, u, 0.02, true);
              casa(x0, y0, c.W / 2 * u, c.H / 3 * u, 0.02, false);
              c.tx('2 × 3', [-4.2, y0 - 0.3, 0.2], 'num');
              c.tx(`${num(c.W)} × ${num(c.H)}`, [1, y0 - 0.3, 0.2], 'num');
              c.tx(igual ? `misma forma: todo por ${num(c.W / 2)}` : 'se deforma', [0, 4.62, 0.2], 'grande', igual ? 'ok' : undefined);
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R1, largo: 3.6, de: 1, a: 8, paso: 0.5, valor: 2, nombre: 'Ancho', rotulo: 'ancho', texto: v => `${v}`, al: v => { c.W = v; } });
            c.mando({ en: R2, largo: 3.6, de: 1, a: 10, paso: 0.5, valor: 3, nombre: 'Alto', rotulo: 'alto', texto: v => `${v}`, al: v => { c.H = v; } });
          },
          meta: { cumple: c => c.W === 6 && c.H === 9, bien: 'El ancho se triplicó, así que el alto también: 3 · 3 = 9. En figuras semejantes todo crece por el mismo número.', resuelve(c) { c.W = 6; c.H = 9; c.pinta(); } },
        },
        // Un palo y un poste con sus sombras bajo el mismo Sol.
        3: {
          invita: 'Un palo de 5 da una sombra de 2. El poste da una sombra de 6. Sube la punta del poste hasta que el rayo del Sol que la toca vaya igual de inclinado que el del palo.',
          pon(T, c) {
            c.h = 8;
            const u = 0.2, y0 = 0.7, xa = -3.8, xp = -0.5;
            c.dib = c => {
              c.vara([-4.6, y0, 0.02], [2.4, y0, 0.02], 'gris', 0.04);
              c.pieza(T.cilindro({ r: 0.06, h: 5 * u, c: 'c', en: [xa, y0 + 2.5 * u, 0.02] }));
              c.pieza(T.caja({ t: [2 * u, 0.04, 0.22], c: 'n3', en: [xa + u, y0 + 0.02, 0.02] }));
              c.vara([xa + 2 * u, y0, 0.02], [xa + 2 * u - 1.4, y0 + 3.5, 0.02], 'oro', 0.03);   // rayo del palo
              c.pieza(T.cilindro({ r: 0.09, h: c.h * u, c: 'c', en: [xp, y0 + c.h * u / 2, 0.02] }));
              c.pieza(T.caja({ t: [6 * u, 0.04, 0.26], c: 'n3', en: [xp + 3 * u, y0 + 0.02, 0.02] }));
              c.vara([xp + 6 * u, y0, -0.02], [xp + 6 * u - 1.5, y0 + 3.75, -0.02], 'oro', 0.025, { opac: 0.35 });   // por donde entra el Sol
              c.vara([xp, y0 + c.h * u, 0.02], [xp + 6 * u, y0, 0.02], c.h === 15 ? 'ok' : 'a', 0.035);
              c.tx('5', [xa - 0.3, y0 + 2.5 * u, 0.2], 'num'); c.tx('2', [xa + u, y0 - 0.3, 0.2], 'num');
              c.tx('6', [xp + 3 * u, y0 - 0.3, 0.2], 'num'); c.tx(`h = ${c.h}`, [xp - 0.65, y0 + c.h * u / 2, 0.2], 'num', 'c');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            const punta = T.esfera({ r: 0.17, c: 'blanco', en: [xp, y0 + c.h * u, 0.1] });
            T.arrastra(punta, { eje: 'y', de: 1, a: 20, paso: 1, valor: 8, nombre: 'Alto del poste', texto: v => `${v}`, mapa: v => y0 + v * u, al: v => { c.h = v; c.pinta(); } });
          },
          meta: { cumple: c => c.h === 15, bien: 'La sombra del poste es el triple, 6 = 2 · 3, así que su altura también: 5 · 3 = 15. Con el mismo Sol, los dos triángulos son semejantes.', resuelve(c) { c.h = 15; c.pinta(); } },
        },
        // Un cuadrado de baldosas y un cubo de cubitos que crecen con el mismo lado.
        7: {
          invita: 'Mueve la perilla para agrandar a la vez el lado del cuadrado y el del cubo. Llévalos al triple de su lado y cuenta cuántas baldosas y cuántos cubitos quedan.',
          pon(T, c) {
            c.k = 1;
            c.dib = c => {
              const u = 0.45, k = c.k;
              for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) c.baldosa(-4.3 + (i + 0.5) * u, 0.8 + (j + 0.5) * u, u, (i + j) % 2 ? 'b' : 'b1');
              for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) for (let l = 0; l < k; l++)
                c.pieza(T.caja({ t: [u * 0.92, u * 0.92, u * 0.92], c: (i + j + l) % 2 ? 'c' : 'c1', en: [1.4 + (i + 0.5) * u, 0.2 + (l + 0.5) * u, 0.1 + (j + 0.5) * u], redondo: 0.15 }));
              c.tx(`área: $${k}^2 = ${k * k}$`, [-3.4, 3.0, 0.2], 'num', 'b');
              c.tx(`volumen: $${k}^3 = ${k * k * k}$`, [2.3, 2.6, 1.2], 'num', 'c');
              c.tx(`lado × ${k}`, [0, 4.5, 0.2], 'grande');
            };
            c.pinta(); T.camara([0.6, 4.4, 10], [0, 1.9, 0.5], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 4, paso: 1, valor: 1, nombre: 'Lado', rotulo: 'lado', texto: v => `× ${v}`, al: v => { c.k = v; } });
          },
          meta: { cumple: c => c.k === 3, bien: 'Con el lado por 3, el cuadrado tiene 9 baldosas y el cubo 27 cubitos: el área crece por k² y el volumen por k³.', resuelve(c) { c.k = 3; c.pinta(); } },
        },
      },
      'icf-ma-forma-4': {
        // Una rampa que se estira sin cambiar su inclinación.
        0: {
          invita: 'Esta rampa sube 1 por cada 4 que avanza. Estírala con la perilla, sin cambiar su inclinación, hasta que avance 16, y mira qué pasa con la división sube entre avanza.',
          pon(T, c) {
            c.d = 4;
            c.dib = c => {
              const u = 0.32, x0 = -2.6, y0 = 0.7, d = c.d, s = d / 4;
              c.losa([[x0, y0], [x0 + d * u, y0], [x0 + d * u, y0 + s * u]], 'c', { opac: 0.85, z: -0.25, grueso: 0.55 });
              c.vara([x0, y0, 0.33], [x0 + d * u, y0 + s * u, 0.33], 'blanco', 0.03);
              c.tx(`avanza ${d}`, [x0 + d * u / 2, y0 - 0.3, 0.4], 'num');
              c.tx(`sube ${s}`, [x0 + d * u + 0.55, y0 + s * u / 2, 0.4], 'num', 'c');
              c.tx(`$${s} \\div ${d} = 0.25$`, [0, 4.4, 0.2], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 4, a: 20, paso: 4, valor: 4, nombre: 'Avance', rotulo: 'avance', texto: v => `${v}`, al: v => { c.d = v; } });
          },
          meta: { cumple: c => c.d === 16, bien: 'Avanza 16 y sube 4: 4 ÷ 16 = 0.25, igual que 1 ÷ 4. La división no depende del tamaño de la rampa, solo de su inclinación.', resuelve(c) { c.d = 16; c.pinta(); } },
        },
        // El faro: un triángulo rectángulo visto desde el ángulo θ; sus lados se tocan.
        3: {
          invita: 'Desde el ángulo θ se mira la punta del faro. Toca el lado del triángulo que queda enfrente de θ, el que no lo toca.',
          pon(T, c) {
            c.dib = null; c.tocado = null; c.limpia();
            const u = 0.28, y0 = 0.7, V = [-2.4, y0, 0.3], R = [-2.4 + 12 * u, y0, 0.3], Tp = [R[0], y0 + 9 * u, 0.3];
            const torre = T.grupo();
            T.cilindro({ r: 0.2, r2: 0.28, h: 9 * u, c: 'blanco', en: [R[0], y0 + 4.5 * u, 0.3], dentro: torre });
            T.cilindro({ r: 0.29, h: 0.12, c: 'a', en: [R[0], y0 + 6 * u, 0.3], dentro: torre });
            T.cilindro({ r: 0.29, h: 0.12, c: 'a', en: [R[0], y0 + 3 * u, 0.3], dentro: torre });
            T.esfera({ r: 0.2, c: 'oro', brillo: true, en: [Tp[0], Tp[1] + 0.12, 0.3], dentro: torre });
            T.cono({ r: 0.3, h: 0.35, c: 'a', en: [Tp[0], Tp[1] + 0.45, 0.3], dentro: torre });
            const ady = T.linea([V, R], { r: 0.11, c: 'b' }), hip = T.linea([V, Tp], { r: 0.11, c: 'c' });
            T.linea(arco(V, 0.75, 0, Math.atan2(9, 12) / D), { r: 0.03, c: 'd' });
            T.etiqueta('θ', { en: [V[0] + 1.05, V[1] + 0.25, 0.4], cls: 'num', c: 'd' });
            T.etiqueta('12', { en: [(V[0] + R[0]) / 2, y0 - 0.32, 0.4], cls: 'num' });
            T.etiqueta('15', { en: [(V[0] + Tp[0]) / 2 - 0.3, (V[1] + Tp[1]) / 2 + 0.3, 0.4], cls: 'num' });
            T.etiqueta('9', { en: [R[0] + 0.6, (R[1] + Tp[1]) / 2, 0.4], cls: 'num' });
            T.toca(torre, () => { c.tocado = 'op'; T.color(torre, 'ok'); T.dice('Ese es: el cateto opuesto, 9, queda enfrente de θ.'); });
            T.toca(ady, () => { T.dice('Ese lado toca al ángulo θ: es el cateto adyacente, 12.'); });
            T.toca(hip, () => { T.dice('Esa es la hipotenusa, 15: está frente al ángulo recto.'); });
            T.camara(CAM[0], CAM[1], 700);
          },
          meta: { cumple: c => c.tocado === 'op', bien: 'Es el faro mismo: el opuesto, 9. El que toca a θ es el adyacente, 12, y la hipotenusa, 15, va frente al ángulo recto.', resuelve(c) { c.tocado = 'op'; } },
        },
        // Medir un cerro sin subirlo: una mira que se inclina desde 60 m.
        7: {
          invita: 'Estás a 60 m del pie de un cerro. Sube la mira con la perilla hasta que apunte justo a la cima, y lee cuánto mide el cerro con la tangente.',
          pon(T, c) {
            c.t = 20;
            const u = 0.09, O = [-4, 0.22, 1], xC = O[0] + 60 * u, H = 42 * u;
            c.dib = c => {
              const tg = +Math.tan(c.t * D).toFixed(2), L = Math.min(6.4, 4.3 / Math.tan(c.t * D)), da = c.t === 35;
              c.pieza(T.cono({ r: 1.2, h: H, c: 'c', en: [xC, 0.2 + H / 2, 1] }));
              c.pieza(T.cilindro({ r: 0.12, h: 0.25, c: 'gris', en: [O[0], 0.32, 1] }));
              c.vara(O, [xC, O[1], 1.02], 'gris', 0.03);
              c.vara(O, [O[0] + L * Math.cos(c.t * D), O[1] + L * Math.sin(c.t * D), 1], da ? 'ok' : 'b', 0.035);
              c.tx(`${c.t}°`, [O[0] + 1.1, O[1] + 0.35, 1.2], 'num');
              c.tx('60 m', [(O[0] + xC) / 2, 0.0, 1.5], 'num');
              c.tx(`$\\tan ${c.t}^\\circ \\approx ${tg}$  ·  $h = 60 \\cdot ${tg} \\approx ${num((60 * tg).toFixed(1))}$`, [0, 4.6, 0.2], 'grande', da ? 'ok' : undefined);
            };
            c.pinta(); T.camara([0.4, 3.4, 9.5], [-1, 1.9, 0.8], 700);
            c.mando({ en: [-0.2, 0.32, 2.1], largo: 3.6, de: 5, a: 60, paso: 5, valor: 20, nombre: 'Inclinación de la mira', rotulo: 'mira', texto: v => `${v}°`, al: v => { c.t = v; } });
          },
          meta: { cumple: c => c.t === 35, bien: 'A 35° la tangente es 0.7: la altura es 60 · 0.7 = 42 m. Altura sobre distancia es la tangente, y así se mide sin subir.', resuelve(c) { c.t = 35; c.pinta(); } },
        },
      },
    },
  };
}
