// Maqueta 3D del mundo «Medidas: área y volumen» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Una mesa de
// trabajo vista desde arriba: cada acto arma en ella su objeto (un patio de baldosas con su cerca, un triángulo dentro de su
// caja, un trapecio y un rectángulo, una rueda que rueda sobre una regla, discos y tajadas, capas de cubitos, un cono que se
// vacía en un cilindro, una caja con sus caras). Lo que el acto pone se quita solo al terminar.
{
  const D = Math.PI / 180;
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
    c.vara = (a, b, col = 'a', r = 0.05, op = {}) => (Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) < 1e-3 ? null : P(T.linea([a, b], { r, c: col, ...op })));
    c.poli = (pts, col = 'a', r = 0.04, op = {}) => P(T.linea([...pts, pts[0]], { r, c: col, ...op }));
    c.tx = (t, en, cls, col) => { const e = T.etiqueta(t, { en, cls, c: col }); c.rotulos.push(e); return e; };
    c.toque = (o, fn) => { T.toca(o, fn); c.toques.push(o); return o; };
    // Lámina acostada sobre la mesa: puntos [x, z], con algo de grosor hacia arriba desde y.
    c.losa = (pts, col = 'b', op = {}) => {
      const S = new T.THREE.Shape(pts.map(p => new T.THREE.Vector2(p[0], -p[1])));
      const g = new T.THREE.ExtrudeGeometry(S, { depth: op.grueso || 0.05, bevelEnabled: false });
      return P(T.pon(new T.THREE.Mesh(g, T.mat(col, { opac: op.opac ?? 0.6, doble: true })), { en: [0, op.y ?? 0.02, 0], rot: [-Math.PI / 2, 0, 0] }));
    };
    // Puntos de un arco acostado: centro [x, z], radio r, de a1 a a2 grados (contra el reloj visto desde arriba).
    c.arco = (o, r, a1, a2) => { const n = Math.max(2, Math.ceil(Math.abs(a2 - a1) / 5)), pts = []; for (let k = 0; k <= n; k++) { const a = (a1 + (a2 - a1) * k / n) * D; pts.push([o[0] + r * Math.cos(a), o[1] - r * Math.sin(a)]); } return pts; };
    // Baldosa acostada sobre la mesa.
    c.baldosa = (x, z, s, col, h = 0.1) => P(T.caja({ t: [s * 0.92, h, s * 0.92], c: col, en: [x, h / 2, z], redondo: 0.2 }));
    // Mando: un riel al frente de la mesa con una perilla que se arrastra (y su deslizador accesible).
    c.mando = op => {
      const [x0, y0, z0] = op.en, L = op.largo || 3.4;
      T.caja({ t: [L + 0.4, 0.07, 0.14], c: 'gris', en: [x0 + L / 2, y0, z0], redondo: 0.5 });
      if (op.rotulo) T.etiqueta(op.rotulo, { en: [x0 + L / 2, y0 + 0.1, z0 + 0.45], cls: 'eje' });
      const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [x0, y0 + 0.1, z0] });
      return T.arrastra(perilla, { eje: 'x', de: op.de, a: op.a, paso: op.paso || 1, valor: op.valor, nombre: op.nombre, texto: op.texto,
        mapa: v => x0 + (v - op.de) / (op.a - op.de) * L, al: v => { op.al(v); c.pinta(); } });
    };
  };
  const R1 = [-4.6, 0.12, 2.55], R2 = [0.9, 0.12, 2.55], R0 = [-1.9, 0.12, 2.55];
  const CAM = [[0, 7.6, 8.4], [0, 0, 0.3]];

  TRES.escenas['icf-ma-medida'] = {
    titulo: 'Áreas y volúmenes en 3D: arrastra para girar, mueve las perillas y toca las piezas',
    camara: { en: CAM[0], mira: CAM[1] },
    orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 6, max: 20 },
    monta(T) {
      T.piso({ y: -0.3 });
      const c = { dib: null };
      kit(T, c);
      T.caja({ t: [10.6, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      return c;
    },
    actos: {
      'icf-ma-medida-1': {
        // Un patio de baldosas con su cerca: la cerca mide siempre 26 m y el patio cambia de forma.
        5: {
          invita: 'Este patio tiene una cerca de 26 m. Mueve la perilla para cambiar su forma sin cambiar la cerca y busca la forma que cubre más baldosas.',
          pon(T, c) {
            c.L = 8;
            c.dib = c => {
              const u = 0.38, L = c.L, A = 13 - L, x0 = -L * u / 2, z0 = -0.35 + A * u / 2;   // z0: borde de adelante
              for (let i = 0; i < L; i++) for (let j = 0; j < A; j++) c.baldosa(x0 + (i + 0.5) * u, z0 - (j + 0.5) * u, u, (i + j) % 2 ? 'c' : 'c1');
              const esq = [[x0, 0.3, z0], [x0 + L * u, 0.3, z0], [x0 + L * u, 0.3, z0 - A * u], [x0, 0.3, z0 - A * u]];
              c.poli(esq, 'blanco', 0.025);
              const poste = (x, z) => c.pieza(T.cilindro({ r: 0.04, h: 0.38, c: 'blanco', en: [x, 0.19, z] }));
              for (let i = 0; i <= L; i++) { poste(x0 + i * u, z0); poste(x0 + i * u, z0 - A * u); }
              for (let j = 1; j < A; j++) { poste(x0, z0 - j * u); poste(x0 + L * u, z0 - j * u); }
              c.tx(`${L} m`, [0, 0.1, z0 + 0.35], 'num'); c.tx(`${A} m`, [x0 - 0.45, 0.1, z0 - A * u / 2], 'num');
              c.tx(`cerca: $2 \\cdot (${L} + ${A}) = 26$ m  ·  área: $${L} \\cdot ${A} = ${L * A}$ m²`, [0, 0.4, -3.1], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 12, paso: 1, valor: 8, nombre: 'Largo del patio', rotulo: 'largo', texto: v => `${v} m × ${13 - v} m`, al: v => { c.L = v; } });
          },
          meta: { cumple: c => c.L * (13 - c.L) === 42, bien: 'Con la misma cerca de 26 m, 6 por 7 cubre 42 baldosas y 10 por 3 solo 30. El borde no decide la superficie.', resuelve(c) { c.L = 7; c.pinta(); } },
        },
        // Un triángulo dentro de su caja de 8 por 6; la punta se corre por el borde de arriba.
        7: {
          invita: 'El triángulo vive dentro de una caja de 8 por 6. Mueve su punta por el borde de atrás, llévala de una esquina de la caja a la otra y mira si cambia lo que cubre.',
          pon(T, c) {
            c.p = 4; c.vio0 = false; c.vio8 = false;
            c.dib = c => {
              const u = 0.5, X = x => -2 + x * u, Z = y => 1.3 - y * u;
              for (let i = 0; i <= 8; i++) c.vara([X(i), 0.03, Z(0)], [X(i), 0.03, Z(6)], 'gris', 0.012, { opac: 0.5 });
              for (let j = 0; j <= 6; j++) c.vara([X(0), 0.03, Z(j)], [X(8), 0.03, Z(j)], 'gris', 0.012, { opac: 0.5 });
              c.poli([[X(0), 0.05, Z(0)], [X(8), 0.05, Z(0)], [X(8), 0.05, Z(6)], [X(0), 0.05, Z(6)]], 'gris', 0.03);
              c.losa([[X(0), Z(0)], [X(8), Z(0)], [X(c.p), Z(6)]], 'b', { opac: 0.7, y: 0.04, grueso: 0.08 });
              c.poli([[X(0), 0.14, Z(0)], [X(8), 0.14, Z(0)], [X(c.p), 0.14, Z(6)]], 'a', 0.04);
              c.vara([X(c.p), 0.16, Z(6)], [X(c.p), 0.16, Z(0)], 'd', 0.025);
              c.tx('base 8', [X(4), 0.1, Z(0) + 0.4], 'num'); c.tx('altura 6', [X(c.p) + 0.7, 0.2, Z(3)], 'num', 'd');
              c.tx('caja: 48 · triángulo: $\\tfrac{8 \\cdot 6}{2} = 24$', [0, 0.4, -2.9], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 0, a: 8, paso: 1, valor: 4, nombre: 'Punta', rotulo: 'punta', texto: v => `${v}`, al: v => { c.p = v; if (v === 0) c.vio0 = true; if (v === 8) c.vio8 = true; } });
          },
          meta: { cumple: c => c.vio0 && c.vio8, bien: 'Corras la punta a donde la corras, el triángulo cubre 24: la mitad de la caja de 8 por 6. Solo importan la base y la altura.', resuelve(c) { c.vio0 = c.vio8 = true; c.p = 0; c.pinta(); } },
        },
        // Un trapecio y un rectángulo de la misma altura, uno encima del otro.
        15: {
          invita: 'Un trapecio tiene bases de 14 y 6 y altura 5. Mueve la base del rectángulo azul, que tiene la misma altura, hasta que cubra lo mismo que el trapecio.',
          pon(T, c) {
            c.b = 14;
            c.dib = c => {
              const u = 0.32, z0 = 0.9, z1 = z0 - 5 * u, igual = c.b === 10;
              c.losa([[-7 * u, z0], [7 * u, z0], [3 * u, z1], [-3 * u, z1]], 'c', { opac: 0.7, y: 0.02 });
              c.losa([[-c.b / 2 * u, z0], [c.b / 2 * u, z0], [c.b / 2 * u, z1], [-c.b / 2 * u, z1]], igual ? 'ok' : 'a', { opac: 0.4, y: 0.12 });
              c.poli([[-c.b / 2 * u, 0.2, z0], [c.b / 2 * u, 0.2, z0], [c.b / 2 * u, 0.2, z1], [-c.b / 2 * u, 0.2, z1]], igual ? 'ok' : 'a', 0.03);
              c.tx('14', [0, 0.1, z0 + 0.35], 'num', 'c'); c.tx('6', [0, 0.1, z1 - 0.3], 'num', 'c'); c.tx('alto 5', [7 * u + 0.6, 0.1, (z0 + z1) / 2], 'num');
              c.tx(`trapecio: 50 · rectángulo: $${c.b} \\cdot 5 = ${c.b * 5}$`, [0, 0.4, -2.6], 'grande', igual ? 'ok' : undefined);
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 4, a: 16, paso: 1, valor: 14, nombre: 'Base del rectángulo', rotulo: 'base del rectángulo', texto: v => `${v}`, al: v => { c.b = v; } });
          },
          meta: { cumple: c => c.b === 10, bien: 'Base 10, justo a mitad de camino entre 6 y 14: (14 + 6) ÷ 2 = 10. Las puntas que sobran abajo llenan los huecos de arriba.', resuelve(c) { c.b = 10; c.pinta(); } },
        },
      },
      'icf-ma-medida-2': {
        // Una rueda de un diámetro que rueda sobre una regla marcada en diámetros.
        3: {
          invita: 'Esta rueda mide 1 diámetro de lado a lado. Hazla rodar con la perilla una vuelta completa y mira sobre la regla cuántos diámetros avanzó.',
          pon(T, c) {
            c.t = 0;
            const Dm = 1.3, R = Dm / 2, x0 = -3.6, z = 0.2;
            c.dib = c => {
              const xc = x0 + c.t * Math.PI * Dm;
              c.pieza(T.caja({ t: [Math.PI * Dm + 1.2, 0.06, 0.5], c: 'n1', en: [x0 + Math.PI * Dm / 2, 0.03, z + 0.5] }));
              for (let k = 0; k <= 4; k++) c.pieza(T.caja({ t: [0.04, 0.08, 0.5], c: 'blanco', en: [x0 + k * Dm, 0.06, z + 0.5] }));
              if (c.t > 0) c.vara([x0, 0.08, z + 0.32], [xc, 0.08, z + 0.32], 'd', 0.04);   // el borde, desenrollado
              const g = c.pieza(T.grupo({ en: [xc, R + 0.02, z], rot: [0, 0, -c.t * 2 * Math.PI] }));
              T.cilindro({ r: R, h: 0.2, c: 'b', rot: [Math.PI / 2, 0, 0], dentro: g });
              T.caja({ t: [Dm * 0.9, 0.07, 0.24], c: 'n', dentro: g });
              T.esfera({ r: 0.09, c: 'd', en: [0, -R, 0.12], dentro: g });
              for (let k = 1; k <= 3; k++) c.tx(`${k}`, [x0 + k * Dm, 0.1, z + 0.95], 'num');
              c.tx(`avanzó $${num((c.t * Math.PI).toFixed(2))}$ diámetros`, [-1, 0.4, -2.2], 'grande');
            };
            c.pinta(); T.camara([0, 4.6, 7.4], [-1, 0.4, 0.2], 700);
            c.mando({ en: R0, largo: 3.8, de: 0, a: 1, paso: 0.05, valor: 0, nombre: 'Vuelta', rotulo: 'vuelta', texto: v => `${Math.round(v * 100)} % de vuelta`, al: v => { c.t = v; } });
          },
          meta: { cumple: c => c.t === 1, bien: 'Una vuelta avanza un poco más de 3 diámetros: unas 3.14 veces. Ese número es π, y por eso el borde mide π por el diámetro.', resuelve(c) { c.t = 1; c.pinta(); } },
        },
        // Un disco cuyo radio crece; el cuadradito del radio sirve de medida.
        7: {
          invita: 'Este disco tiene radio 3. Mueve la perilla para duplicar el radio y compara cuánto crecen el borde y el área.',
          pon(T, c) {
            c.r = 3;
            c.dib = c => {
              const u = 0.38, C = [-0.8, -0.2], R = c.r * u;
              c.pieza(T.cilindro({ r: R, h: 0.08, c: 'b', opac: 0.75, en: [C[0], 0.04, C[1]] }));
              c.pieza(T.toro({ r: R, grosor: 0.04, c: 'd', rot: [Math.PI / 2, 0, 0], en: [C[0], 0.1, C[1]] }));
              c.pieza(T.toro({ r: 3 * u, grosor: 0.02, c: 'gris', opac: 0.6, rot: [Math.PI / 2, 0, 0], en: [C[0], 0.12, C[1]] }));
              c.losa([[C[0], C[1]], [C[0] + R, C[1]], [C[0] + R, C[1] - R], [C[0], C[1] - R]], 'c', { opac: 0.6, y: 0.1 });
              c.vara([C[0], 0.16, C[1]], [C[0] + R, 0.16, C[1]], 'blanco', 0.03);
              c.tx(`r = ${c.r}`, [C[0] + R / 2, 0.2, C[1] + 0.3], 'num');
              c.tx('$r^2$', [C[0] + R / 2, 0.2, C[1] - R / 2], 'num', 'c');
              c.tx(`borde: $2\\pi \\cdot ${c.r} = ${2 * c.r}\\pi$`, [3.2, 0.3, -1.2], 'grande', 'd');
              c.tx(`área: $\\pi \\cdot ${c.r}^2 = ${c.r * c.r}\\pi$`, [3.2, 0.3, -0.2], 'grande', 'b');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 6, paso: 1, valor: 3, nombre: 'Radio', rotulo: 'radio', texto: v => `${v}`, al: v => { c.r = v; } });
          },
          meta: { cumple: c => c.r === 6, bien: 'Con radio 6 el borde pasa de 6π a 12π, el doble, pero el área pasa de 9π a 36π: cuatro veces más.', resuelve(c) { c.r = 6; c.pinta(); } },
        },
        // Una tajada que se abre sobre un disco de radio 6.
        13: {
          invita: 'Este disco de radio 6 cubre 36π. Abre la tajada con la perilla hasta que cubra exactamente 9π.',
          pon(T, c) {
            c.ang = 30;
            c.dib = c => {
              const u = 0.36, C = [-0.6, -0.3], R = 6 * u;
              c.pieza(T.cilindro({ r: R, h: 0.04, c: 'gris', opac: 0.25, en: [C[0], 0.02, C[1]] }));
              c.losa([C, ...c.arco(C, R, 0, c.ang)], 'c', { opac: 0.8, y: 0.05, grueso: 0.08 });
              c.vara([C[0], 0.15, C[1]], [C[0] + R, 0.15, C[1]], 'blanco', 0.025);
              c.tx(`${c.ang}° de 360°`, [C[0] - R - 0.2, 0.2, C[1] + R + 0.1], 'num');
              c.tx(`área: $\\tfrac{${c.ang}}{360} \\cdot 36\\pi = ${36 * c.ang / 360}\\pi$`, [0, 0.4, -2.9], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 30, a: 360, paso: 30, valor: 30, nombre: 'Ángulo de la tajada', rotulo: 'ángulo', texto: v => `${v}°`, al: v => { c.ang = v; } });
          },
          meta: { cumple: c => c.ang === 90, bien: '90° es un cuarto de la vuelta, y un cuarto de 36π son 9π. Un sector es esa misma fracción del círculo.', resuelve(c) { c.ang = 90; c.pinta(); } },
        },
      },
      'icf-ma-medida-3': {
        // Una caja que se llena por capas de 4 por 3 cubitos.
        5: {
          invita: 'Cada capa de esta caja tiene 4 por 3 cubitos. Sube capas con la perilla hasta que la caja tenga 60 cubitos.',
          pon(T, c) {
            c.n = 1;
            c.dib = c => {
              const s = 0.5;
              for (let l = 0; l < c.n; l++) for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++)
                c.pieza(T.caja({ t: [s * 0.94, s * 0.94, s * 0.94], c: l % 2 ? 'b' : 'c', en: [-1 + (i + 0.5) * s, (l + 0.5) * s, -0.5 + (j + 0.5) * s], redondo: 0.15 }));
              c.tx('una capa: $4 \\cdot 3 = 12$', [2.6, 0.2, 0.6], 'num');
              c.tx(`${c.n} ${c.n === 1 ? 'capa' : 'capas'}: $12 \\cdot ${c.n} = ${12 * c.n}$ cubitos`, [0, 3.4, -0.5], 'grande');
            };
            c.pinta(); T.camara([3, 6.2, 8], [0, 1, 0], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 6, paso: 1, valor: 1, nombre: 'Capas', rotulo: 'capas', texto: v => `${v}`, al: v => { c.n = v; } });
          },
          meta: { cumple: c => c.n === 5, bien: 'Cinco capas de 12: 60 cubitos. El volumen es una capa repetida: el área de la base por la altura.', resuelve(c) { c.n = 5; c.pinta(); } },
        },
        // Un cono que se vacía en un cilindro de la misma base y la misma altura.
        13: {
          invita: 'El cono y el cilindro tienen la misma base y la misma altura. Toca el cono para vaciarlo en el cilindro. ¿Cuántos conos hacen falta para llenarlo?',
          pon(T, c) {
            c.v = 0;
            const H = 2.4, r = 1, xc = 1.3;
            T.cilindro({ r, h: H, c: 'b1', opac: 0.25, en: [xc, H / 2 + 0.01, -0.2] });
            T.toro({ r, grosor: 0.03, c: 'b', rot: [Math.PI / 2, 0, 0], en: [xc, H, -0.2] });
            const cono = T.cono({ r, h: H, c: 'c', en: [-1.8, H / 2, -0.2] });
            c.dib = c => {
              if (c.v > 0) c.pieza(T.cilindro({ r: r * 0.96, h: H * c.v / 3, c: 'b', opac: 0.75, en: [xc, H * c.v / 6 + 0.02, -0.2] }));
              c.tx(c.v >= 3 ? 'lleno: 3 conos' : `agua: ${c.v} de 3 partes`, [xc, H + 0.6, -0.2], 'grande');
            };
            T.toca(cono, () => {
              if (c.v >= 3) { T.dice('Ya está lleno: tres conos llenaron el cilindro.'); return; }
              c.v++; c.pinta();
              T.dice(c.v === 1 ? 'Un cono: el agua llega a un tercio.' : c.v === 2 ? 'Dos conos: dos tercios.' : 'Tres conos: el cilindro quedó lleno.');
            });
            c.pinta(); T.camara([0, 5, 8], [0, 1.1, 0], 700);
          },
          meta: { cumple: c => c.v >= 3, bien: 'Tres conos llenan el cilindro: cada uno es un tercio. Volumen del cono = un tercio de la base por la altura.', resuelve(c) { c.v = 3; c.pinta(); } },
        },
        // Una caja con sus seis caras separadas: se tocan para medirlas.
        21: {
          invita: 'Esta caja mide 6 de largo, 3 de fondo y 4 de alto. Toca la tapa, el frente y el costado, y mira cuánto mide cada cara.',
          pon(T, c) {
            c.dib = null; c.caras = { tapa: false, frente: false, costado: false };
            const u = 0.55, w = 6 * u, h = 4 * u, d = 3 * u, e = 0.05, C = [-0.6, h / 2 + 0.02, -0.4];
            const tipos = {
              tapa: { col: 'b', txt: 'tapa: $6 \\cdot 3 = 18$', en: [C[0], C[1] + h / 2 + 0.5, C[2]], caras: [[[w, e, d], [C[0], C[1] + h / 2, C[2]]], [[w, e, d], [C[0], C[1] - h / 2, C[2]]]] },
              frente: { col: 'c', txt: 'frente: $6 \\cdot 4 = 24$', en: [C[0], C[1] - 0.2, C[2] + d / 2 + 0.6], caras: [[[w, h, e], [C[0], C[1], C[2] + d / 2]], [[w, h, e], [C[0], C[1], C[2] - d / 2]]] },
              costado: { col: 'a', txt: 'costado: $3 \\cdot 4 = 12$', en: [C[0] + w / 2 + 1.4, C[1], C[2]], caras: [[[e, h, d], [C[0] + w / 2, C[1], C[2]]], [[e, h, d], [C[0] - w / 2, C[1], C[2]]]] },
            };
            c.marca = tipo => {
              const t = tipos[tipo]; if (c.caras[tipo]) return;
              c.caras[tipo] = true; t.mallas.forEach(m => T.color(m, t.col));
              T.etiqueta(t.txt, { en: t.en, cls: 'num', c: t.col });
              if (c.caras.tapa && c.caras.frente && c.caras.costado) T.etiqueta('piel: $2 \\cdot (18 + 24 + 12) = 108$', { en: [C[0], 3.6, C[2]], cls: 'grande' });
            };
            for (const [tipo, t] of Object.entries(tipos)) {
              t.mallas = t.caras.map(([tam, en]) => T.caja({ t: tam, c: 'n1', opac: 0.85, en, redondo: 0.05 }));
              t.mallas.forEach(m => T.toca(m, () => { c.marca(tipo); T.dice(t.txt); }));
            }
            T.camara([3.2, 5.6, 7.6], [0, 1, 0], 700);
          },
          meta: { cumple: c => c.caras.tapa && c.caras.frente && c.caras.costado, bien: '18 + 24 + 12 = 54, y cada cara tiene su gemela al otro lado: la piel de la caja mide 108.', resuelve(c) { ['tapa', 'frente', 'costado'].forEach(t => c.marca(t)); } },
        },
      },
    },
  };
}
