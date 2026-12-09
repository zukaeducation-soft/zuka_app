// Maqueta 3D del mundo «Espacio y movimiento» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Una mesa con una
// pizarra cuadriculada que se levanta cuando hace falta el plano cartesiano: un triángulo que se corre, gira o se agranda desde
// el origen; cubos que se tocan, torres con su vista de frente, un molde que se dobla en cubo; un radar que gira y una sala con
// un bombillo en 3D. Lo que el acto pone se quita solo al terminar.
{
  const D = Math.PI / 180;
  const num = v => String(+(+v).toFixed(1)).replace('-', '−');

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
    c.bola = (en, col = 'blanco', r = 0.12, op = {}) => P(T.esfera({ r, c: col, en, ...op }));
    c.tx = (t, en, cls, col) => { const e = T.etiqueta(t, { en, cls, c: col }); c.rotulos.push(e); return e; };
    c.toque = (o, fn) => { T.toca(o, fn); c.toques.push(o); return o; };
    // Lámina de pie en un plano z (puntos [x, y]), con algo de grosor hacia el frente.
    c.losa = (pts, col = 'b', op = {}) => {
      const S = new T.THREE.Shape(pts.map(p => new T.THREE.Vector2(p[0], p[1])));
      const g = new T.THREE.ExtrudeGeometry(S, { depth: op.grueso || 0.04, bevelEnabled: false });
      return P(T.pon(new T.THREE.Mesh(g, T.mat(col, { opac: op.opac ?? 0.6, doble: true })), { en: [0, 0, op.z ?? 0] }));
    };
    // Mando: un riel al frente de la mesa con una perilla que se arrastra (y su deslizador accesible).
    c.mando = op => {
      const [x0, y0, z0] = op.en, L = op.largo || 3.4;
      T.caja({ t: [L + 0.4, 0.07, 0.14], c: 'gris', en: [x0 + L / 2, y0, z0], redondo: 0.5 });
      if (op.rotulo) T.etiqueta(op.rotulo, { en: [x0 + L / 2, y0 + 0.1, z0 + 0.45], cls: 'eje' });
      const perilla = T.esfera({ r: 0.2, c: 'blanco', en: [x0, y0 + 0.1, z0] });
      return T.arrastra(perilla, { eje: 'x', de: op.de, a: op.a, paso: op.paso || 1, valor: op.valor, nombre: op.nombre, texto: op.texto,
        mapa: v => x0 + (v - op.de) / (op.a - op.de) * L, al: v => { op.al(v); c.pinta(); } });
    };
    // Pizarra cuadriculada de pie al fondo de la mesa: G(x, y) da el punto de la cuadrícula en la escena.
    c.pizarra = (xs, ys, u, ox, oy, ejes = true) => {
      const Z = -1.45, G = (x, y, dz = 0) => [ox + x * u, oy + y * u, Z + dz];
      T.caja({ t: [10.4, 4.7, 0.2], c: 'n', en: [0, 2.45, -1.62], redondo: 0.04, rugoso: 0.9 });
      for (let x = xs[0]; x <= xs[1]; x++) T.linea([G(x, ys[0]), G(x, ys[1])], { r: x === 0 ? 0.025 : 0.01, c: x === 0 ? 'blanco' : 'gris', opac: x === 0 ? 0.9 : 0.4 });
      for (let y = ys[0]; y <= ys[1]; y++) T.linea([G(xs[0], y), G(xs[1], y)], { r: y === 0 ? 0.025 : 0.01, c: y === 0 ? 'blanco' : 'gris', opac: y === 0 ? 0.9 : 0.4 });
      if (ejes) { T.etiqueta('x', { en: G(xs[1] + 0.6, 0, 0.1), cls: 'eje' }); T.etiqueta('y', { en: G(0, ys[1] + 0.5, 0.1), cls: 'eje' }); }
      return G;
    };
  };
  const R1 = [-4.6, 0.12, 2.55], R2 = [0.9, 0.12, 2.55], R0 = [-1.9, 0.12, 2.55];
  const CAM = [[0, 7.4, 8.6], [0, 0.2, 0.2]], CAMP = [[0, 3.4, 9.6], [0, 2.2, -1.2]];
  const TRI = [[1, 1], [3, 1], [1, 2]];   // el triángulo de los movimientos

  TRES.escenas['icf-ma-espacio'] = {
    titulo: 'Movimientos, sólidos y coordenadas en 3D: arrastra para girar, mueve las perillas y toca las piezas',
    camara: { en: CAM[0], mira: CAM[1] },
    orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.5, min: 6, max: 20 },
    monta(T) {
      T.piso({ y: -0.3 });
      const c = { dib: null };
      kit(T, c);
      T.caja({ t: [10.6, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      return c;
    },
    actos: {
      'icf-ma-espacio-1': {
        // Traslación: el triángulo se corre hasta una sombra gris.
        3: {
          invita: 'Mueve las dos perillas para correr el triángulo hasta que calce en la sombra gris. Mira qué le pasa a las coordenadas del punto A.',
          pon(T, c) {
            c.dx = 0; c.dy = 0;
            const G = c.pizarra([-6, 6], [-5, 5], 0.4, 0, 2.45);
            T.linea([...TRI, TRI[0]].map(p => G(p[0] - 4, p[1] - 3, 0.05)), { r: 0.03, c: 'gris' });
            T.linea([...TRI, TRI[0]].map(p => G(p[0], p[1], 0.05)), { r: 0.015, c: 'gris', opac: 0.5 });
            c.dib = c => {
              const M = TRI.map(p => [p[0] + c.dx, p[1] + c.dy]);
              c.losa(M.map(p => G(p[0], p[1]).slice(0, 2)), 'b', { opac: 0.6, z: -1.42 });
              c.poli(M.map(p => G(p[0], p[1], 0.08)), 'a', 0.035);
              c.bola(G(M[0][0], M[0][1], 0.1), 'd', 0.1);
              c.tx(`A (${num(M[0][0])}, ${num(M[0][1])})`, G(M[0][0] - 1.2, M[0][1] - 0.6, 0.2), 'num', 'd');
              const s = v => (v < 0 ? `- ${-v}` : `+ ${v}`);
              c.tx(`$(x, y) \\to (x ${s(c.dx)},\\ y ${s(c.dy)})$`, [0, 4.85, -1.3], 'grande');
            };
            c.pinta(); T.camara(CAMP[0], CAMP[1], 700);
            c.mando({ en: R1, largo: 3.6, de: -6, a: 3, paso: 1, valor: 0, nombre: 'Correr en x', rotulo: 'correr en x', texto: v => `${v}`, al: v => { c.dx = v; } });
            c.mando({ en: R2, largo: 3.6, de: -5, a: 3, paso: 1, valor: 0, nombre: 'Correr en y', rotulo: 'correr en y', texto: v => `${v}`, al: v => { c.dy = v; } });
          },
          meta: { cumple: c => c.dx === -4 && c.dy === -3, bien: 'Cada punto se movió igual: 4 a la izquierda y 3 abajo. A pasó de (1, 1) a (−3, −2): a cada coordenada se le suma lo suyo.', resuelve(c) { c.dx = -4; c.dy = -3; c.pinta(); } },
        },
        // Rotación alrededor del origen: cada punto gira sobre su círculo.
        5: {
          invita: 'Gira el triángulo alrededor del origen con la perilla hasta que el punto B, que está en (3, 1), llegue a (−1, 3). Fíjate en el círculo que recorre.',
          pon(T, c) {
            c.g = 0;
            const G = c.pizarra([-6, 6], [-5, 5], 0.4, 0, 2.45), rB = Math.hypot(3, 1), circ = [];
            for (let k = 0; k <= 48; k++) circ.push(G(rB * Math.cos(k * 7.5 * D), rB * Math.sin(k * 7.5 * D), 0.04));
            T.linea(circ, { r: 0.015, c: 'gris', opac: 0.6 });
            T.linea([...TRI, TRI[0]].map(p => G(p[0], p[1], 0.05)), { r: 0.015, c: 'gris', opac: 0.5 });
            T.esfera({ r: 0.1, c: 'blanco', en: G(0, 0, 0.08) });
            c.dib = c => {
              const co = Math.cos(c.g * D), si = Math.sin(c.g * D), M = TRI.map(p => [p[0] * co - p[1] * si, p[0] * si + p[1] * co]);
              c.losa(M.map(p => G(p[0], p[1]).slice(0, 2)), 'b', { opac: 0.6, z: -1.42 });
              c.poli(M.map(p => G(p[0], p[1], 0.08)), 'a', 0.035);
              c.vara(G(0, 0, 0.09), G(M[1][0], M[1][1], 0.09), 'd', 0.02);
              c.bola(G(M[1][0], M[1][1], 0.1), 'd', 0.1);
              c.tx(`B (${num(M[1][0])}, ${num(M[1][1])})`, G(M[1][0] + 0.4, M[1][1] + 0.7, 0.2), 'num', 'd');
              c.tx(`giro: ${c.g}°`, [0, 4.85, -1.3], 'grande');
            };
            c.pinta(); T.camara(CAMP[0], CAMP[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 0, a: 360, paso: 15, valor: 0, nombre: 'Giro', rotulo: 'giro', texto: v => `${v}°`, al: v => { c.g = v; } });
          },
          meta: { cumple: c => c.g === 90, bien: 'Un cuarto de vuelta contra el reloj: (3, 1) pasa a (−1, 3). Cada punto giró sobre su círculo: la distancia al centro no cambió.', resuelve(c) { c.g = 90; c.pinta(); } },
        },
        // Homotecia desde el origen: el factor estira las distancias al centro.
        7: {
          invita: 'Cambia el factor de la homotecia con la perilla y mira cómo se estira el triángulo desde el origen. Prueba un factor negativo: ¿hacia dónde se va?',
          pon(T, c) {
            c.k = 1;
            const G = c.pizarra([-6, 6], [-5, 5], 0.4, 0, 2.45);
            T.linea([...TRI, TRI[0]].map(p => G(p[0], p[1], 0.05)), { r: 0.015, c: 'gris', opac: 0.5 });
            T.esfera({ r: 0.1, c: 'blanco', en: G(0, 0, 0.08) });
            c.dib = c => {
              const M = TRI.map(p => [p[0] * c.k, p[1] * c.k]);
              TRI.forEach((p, i) => c.vara(G(p[0], p[1], 0.06), G(M[i][0], M[i][1], 0.06), 'd', 0.012, { opac: 0.7 }));
              if (c.k !== 0) { c.losa(M.map(p => G(p[0], p[1]).slice(0, 2)), 'b', { opac: 0.6, z: -1.42 }); c.poli(M.map(p => G(p[0], p[1], 0.08)), 'a', 0.035); }
              c.tx(`factor ${num(c.k)}`, [-2.6, 4.85, -1.3], 'grande');
              c.tx(`lados × ${num(Math.abs(c.k))} · área × ${num(c.k * c.k)}`, [2.2, 4.85, -1.3], 'grande');
            };
            c.pinta(); T.camara(CAMP[0], CAMP[1], 700);
            c.mando({ en: R0, largo: 3.8, de: -2, a: 2, paso: 0.5, valor: 1, nombre: 'Factor', rotulo: 'factor', texto: v => num(v), al: v => { c.k = v; } });
          },
          meta: { cumple: c => c.k < 0, bien: 'Con factor negativo el triángulo pasa al otro lado del centro, volteado. Con −1 es una media vuelta: cambian los dos signos.', resuelve(c) { c.k = -1; c.pinta(); } },
        },
      },
      'icf-ma-espacio-2': {
        // Un cubo con sus ocho esquinas: se tocan y se cuentan.
        0: {
          invita: 'Toca las esquinas del cubo una por una para contarlas. Gíralo arrastrando el fondo para encontrar también las de atrás.',
          pon(T, c) {
            c.dib = null; c.vistos = 0;
            const s = 2.4, C = [0, s / 2 + 0.02, -0.2], h = s / 2;
            T.caja({ t: [s, s, s], c: 'b', opac: 0.45, en: C, redondo: 0.02 });
            const v = []; for (const x of [-h, h]) for (const y of [-h, h]) for (const z of [-h, h]) v.push([C[0] + x, C[1] + y, C[2] + z]);
            [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([i, j]) => T.linea([v[i], v[j]], { r: 0.035, c: 'a' }));
            const cuenta = T.etiqueta('vértices: 0', { en: [C[0], C[1] + h + 0.8, C[2]], cls: 'grande' });
            c.esquinas = v.map(p => { const b = T.esfera({ r: 0.2, c: 'blanco', en: p }); b.userData.visto = false; return b; });
            c.marca = b => { if (b.userData.visto) return; b.userData.visto = true; c.vistos++; T.color(b, 'd'); cuenta.texto(`vértices: ${c.vistos}`); };
            c.esquinas.forEach(b => T.toca(b, () => { c.marca(b); if (c.vistos === 8) T.dice('Ocho esquinas: todas contadas.'); }));
            T.camara([3.4, 5.4, 7.4], [0, 1.1, 0], 700);
          },
          meta: { cumple: c => c.vistos >= 8, bien: 'Ocho vértices. El cubo tiene además doce aristas y seis caras, y desde un solo lado se ven, como mucho, tres caras.', resuelve(c) { c.esquinas.forEach(b => c.marca(b)); c.vistos = 8; } },
        },
        // Cuatro torres de cubos y, en la pared de atrás, lo que se ve de frente.
        3: {
          invita: 'Toca una torre para subirle un cubo (después de 3 vuelve a 1). En la pared de atrás se ve lo que se mira de frente: haz que se vea una pared de 3 y 3.',
          pon(T, c) {
            c.h = [[1, 2], [3, 1]];   // [fila de adelante, fila de atrás] × [columna izquierda, derecha]
            const s = 0.8, X = col => -0.4 + col * s, Zf = fila => 0.9 - fila * s;
            T.caja({ t: [4.2, 3.2, 0.12], c: 'n1', opac: 0.9, en: [0, 1.6, -2.2], redondo: 0.05 });
            T.etiqueta('de frente', { en: [-1.6, 3.4, -2.1], cls: 'eje' });
            c.dib = c => {
              for (let fila = 0; fila < 2; fila++) for (let col = 0; col < 2; col++) for (let l = 0; l < c.h[fila][col]; l++) {
                const cubo = c.pieza(T.caja({ t: [s * 0.94, s * 0.94, s * 0.94], c: fila ? 'b' : 'c', en: [X(col), (l + 0.5) * s, Zf(fila)], redondo: 0.12 }));
                c.toque(cubo, () => { c.h[fila][col] = c.h[fila][col] === 3 ? 1 : c.h[fila][col] + 1; c.pinta(); });
              }
              for (let col = 0; col < 2; col++) for (let l = 0; l < Math.max(c.h[0][col], c.h[1][col]); l++)
                c.pieza(T.caja({ t: [s * 0.94, s * 0.94, 0.06], c: 'd', en: [X(col), (l + 0.5) * s + 0.05, -2.1], redondo: 0.1 }));
              c.tx(`cubos: ${c.h[0][0] + c.h[0][1] + c.h[1][0] + c.h[1][1]}`, [2.6, 0.3, 1.2], 'num');
            };
            c.pinta(); T.camara([1.2, 4.2, 8], [0, 1.2, -0.4], 700);
          },
          meta: { cumple: c => Math.max(c.h[0][0], c.h[1][0]) === 3 && Math.max(c.h[0][1], c.h[1][1]) === 3, bien: 'De frente solo se ve la torre más alta de cada columna. Una pared de 3 y 3 puede esconder muchos o pocos cubos detrás.', resuelve(c) { c.h[0][1] = 3; c.pinta(); } },
        },
        // Un molde en cruz que se dobla en cubo; cada cara lleva su número.
        5: {
          invita: 'Este molde de seis cuadrados está extendido sobre la mesa. Dobla el molde con la perilla hasta cerrar el cubo y mira qué caras quedan una frente a la otra.',
          pon(T, c) {
            c.f = 0;
            c.dib = c => {
              const s = 1.4, e = 0.06, th = c.f * Math.PI / 2, col = { 1: 'b', 3: 'b', 2: 'c', 4: 'c', 5: 'a', 6: 'a' };
              const G0 = c.pieza(T.grupo({ en: [0, 0.05, -0.3] }));
              const cara = (n, en, dentro) => { const m = T.caja({ t: [s * 0.97, e, s * 0.97], c: col[n], en, dentro, redondo: 0.1 }); c.rotulos.push(T.etiqueta(String(n), { obj: m, off: [0, 0.12, 0], cls: 'num' })); return m; };
              cara(3, [0, 0, 0], G0);
              const atras = T.grupo({ en: [0, 0, -s / 2], rot: [th, 0, 0], dentro: G0 }); cara(2, [0, 0, -s / 2], atras);
              const tapa = T.grupo({ en: [0, 0, -s], rot: [th, 0, 0], dentro: atras }); cara(1, [0, 0, -s / 2], tapa);
              const frente = T.grupo({ en: [0, 0, s / 2], rot: [-th, 0, 0], dentro: G0 }); cara(4, [0, 0, s / 2], frente);
              const der = T.grupo({ en: [s / 2, 0, 0], rot: [0, 0, th], dentro: G0 }); cara(6, [s / 2, 0, 0], der);
              const izq = T.grupo({ en: [-s / 2, 0, 0], rot: [0, 0, -th], dentro: G0 }); cara(5, [-s / 2, 0, 0], izq);
            };
            c.pinta(); T.camara([3, 6.4, 7], [0, 0.6, -0.4], 700);
            c.mando({ en: R0, largo: 3.8, de: 0, a: 1, paso: 0.1, valor: 0, nombre: 'Doblar', texto: v => `${Math.round(v * 100)} %`, al: v => { c.f = v; } });
          },
          meta: { cumple: c => c.f === 1, bien: 'En la fila de cuatro, la 1 queda frente a la 3 y la 2 frente a la 4: saltar una cara da la opuesta. Las tapas, 5 y 6, una frente a la otra.', resuelve(c) { c.f = 1; c.pinta(); } },
        },
      },
      'icf-ma-espacio-3': {
        // Dos puntos en la cuadrícula: la escalera entre ellos y la línea recta.
        3: {
          invita: 'El punto P está en (1, 2). Mueve el punto Q con las perillas hasta que quede justo a 10 de P, sin ponerlo en la misma fila ni en la misma columna.',
          pon(T, c) {
            c.qx = 4; c.qy = 6;
            const G = c.pizarra([0, 11], [0, 10], 0.38, -2.2, 0.5, false);
            T.esfera({ r: 0.12, c: 'a', en: G(1, 2, 0.1) }); T.etiqueta('P', { en: G(0.4, 2.5, 0.2), cls: 'num', c: 'a' });
            c.dib = c => {
              const dx = c.qx - 1, dy = c.qy - 2, d = Math.hypot(dx, dy), ok = Number.isInteger(d);
              c.vara(G(1, 2, 0.07), G(c.qx, 2, 0.07), 'd', 0.03); c.vara(G(c.qx, 2, 0.07), G(c.qx, c.qy, 0.07), 'd', 0.03);
              c.vara(G(1, 2, 0.09), G(c.qx, c.qy, 0.09), d === 10 && dx && dy ? 'ok' : 'b', 0.04);
              c.bola(G(c.qx, c.qy, 0.1), 'c', 0.12); c.bola(G((1 + c.qx) / 2, (2 + c.qy) / 2, 0.1), 'blanco', 0.08);
              if (dx) c.tx(`${Math.abs(dx)}`, G((1 + c.qx) / 2, 1.4, 0.2), 'num', 'd');
              if (dy) c.tx(`${Math.abs(dy)}`, G(c.qx + 0.6, (2 + c.qy) / 2, 0.2), 'num', 'd');
              c.tx(`$d = \\sqrt{${dx * dx} + ${dy * dy}} ${ok ? '=' : '\\approx'} ${num(d)}$  ·  medio (${num((1 + c.qx) / 2)}, ${num((2 + c.qy) / 2)})`, [2.4, 4.6, -1.3], 'grande');
            };
            c.pinta(); T.camara(CAMP[0], CAMP[1], 700);
            c.mando({ en: R1, largo: 3.6, de: 0, a: 10, paso: 1, valor: 4, nombre: 'Q en x', rotulo: 'Q en x', texto: v => `${v}`, al: v => { c.qx = v; } });
            c.mando({ en: R2, largo: 3.6, de: 0, a: 10, paso: 1, valor: 6, nombre: 'Q en y', rotulo: 'Q en y', texto: v => `${v}`, al: v => { c.qy = v; } });
          },
          meta: { cumple: c => (c.qx - 1) ** 2 + (c.qy - 2) ** 2 === 100 && c.qx !== 1 && c.qy !== 2, bien: 'Se camina 6 y 8 (o 8 y 6): √(36 + 64) = 10. Restar para medir; y el punto medio sale con promedios.', resuelve(c) { c.qx = 7; c.qy = 10; c.pinta(); } },
        },
        // Un radar: la aguja gira contra el reloj y deja su rastro en espiral.
        5: {
          invita: 'Gira la aguja del radar con la perilla, contra el reloj. El punto de 225° también se alcanza dando una vuelta más: lleva la aguja hasta ahí.',
          pon(T, c) {
            c.g = 0;
            const C = [-0.6, 0.06, -0.3], R = 2.3;
            T.cilindro({ r: R + 0.15, h: 0.1, c: 'n1', en: [C[0], 0.05, C[2]] });
            [0.8, 1.55, R].forEach(r => T.toro({ r, grosor: 0.015, c: 'c', opac: 0.6, rot: [Math.PI / 2, 0, 0], en: [C[0], 0.12, C[2]] }));
            for (let k = 0; k < 8; k++) { const a = k * 45 * D; T.linea([[C[0], 0.12, C[2]], [C[0] + R * Math.cos(a), 0.12, C[2] - R * Math.sin(a)]], { r: 0.008, c: 'c', opac: 0.5 }); }
            T.etiqueta('0°', { en: [C[0] + R + 0.45, 0.15, C[2]], cls: 'eje' }); T.etiqueta('90°', { en: [C[0], 0.15, C[2] - R - 0.35], cls: 'eje' });
            c.dib = c => {
              const a = c.g * D, P = [C[0] + 2 * Math.cos(a), 0.2, C[2] - 2 * Math.sin(a)], esp = [];
              for (let k = 0; k <= Math.max(2, c.g / 5); k++) { const b = Math.min(c.g, k * 5), r = 0.5 + 0.25 * b / 360; esp.push([C[0] + r * Math.cos(b * D), 0.16, C[2] - r * Math.sin(b * D)]); }
              if (c.g > 0) c.pieza(T.linea(esp, { r: 0.025, c: 'd', tension: 0.3 }));
              c.pieza(T.flecha([C[0], 0.2, C[2]], P, { c: 'b', r: 0.05 }));
              c.bola(P, 'd', 0.15);
              const v = Math.floor(c.g / 360);
              c.tx(`${c.g}°${v ? ` = ${v} ${v === 1 ? 'vuelta' : 'vueltas'} y ${c.g % 360}°` : ''}`, [C[0], 0.4, C[2] + R + 0.5], 'grande');
            };
            c.pinta(); T.camara([0, 7.6, 6.6], [-0.4, 0, 0.1], 700);
            c.mando({ en: [2.2, 0.12, 1.6], largo: 2.6, de: 0, a: 720, paso: 45, valor: 0, nombre: 'Giro de la aguja', rotulo: 'giro', texto: v => `${v}°`, al: v => { c.g = v; } });
          },
          meta: { cumple: c => c.g === 585, bien: '225 + 360 = 585: una vuelta más no cambia nada, la aguja queda en el mismo lugar. En polares el punto se ubica girando y caminando.', resuelve(c) { c.g = 585; c.pinta(); } },
        },
        // Una sala en 3D: el bombillo se ubica con tres números.
        7: {
          invita: 'El bombillo ya está 4 m a la derecha de la esquina. Llévalo con las perillas 2 m hacia el fondo y súbelo a 5 m de altura. Mira cómo cambian sus tres números.',
          pon(T, c) {
            c.y = 0; c.z = 1;
            const u = 0.62, O = [-3.2, 0.02, 1.2], Q = (x, y, z) => [O[0] + x * u, O[1] + z * u, O[2] - y * u];
            for (let x = 0; x <= 6; x++) T.linea([Q(x, 0, 0), Q(x, 3, 0)], { r: 0.008, c: 'gris', opac: 0.5 });
            for (let y = 0; y <= 3; y++) T.linea([Q(0, y, 0), Q(6, y, 0)], { r: 0.008, c: 'gris', opac: 0.5 });
            T.caja({ t: [6 * u, 6 * u, 0.04], c: 'n1', opac: 0.25, en: [O[0] + 3 * u, O[1] + 3 * u, O[2] - 3 * u] });   // pared del fondo
            T.flecha(Q(0, 0, 0), Q(6.6, 0, 0), { c: 'a', r: 0.03 }); T.flecha(Q(0, 0, 0), Q(0, 3.6, 0), { c: 'c', r: 0.03 }); T.flecha(Q(0, 0, 0), Q(0, 0, 6.6), { c: 'd', r: 0.03 });
            T.etiqueta('x', { en: Q(7, 0, 0), cls: 'eje', c: 'a' }); T.etiqueta('y', { en: Q(0, 4, 0), cls: 'eje', c: 'c' }); T.etiqueta('z', { en: Q(0, 0, 7), cls: 'eje', c: 'd' });
            c.dib = c => {
              const B = Q(4, c.y, c.z), piso = Q(4, c.y, 0);
              c.bola(B, 'oro', 0.2, { brillo: true });
              c.vara(B, piso, 'gris', 0.015); c.vara(piso, Q(4, 0, 0), 'gris', 0.015); c.vara(Q(0, 0, 0), Q(4, 0, 0), 'a', 0.03);
              c.vara(Q(4, 0, 0.01), piso, 'c', 0.03); c.vara(piso, B, 'd', 0.03);
              const d = Math.sqrt(16 + c.y * c.y + c.z * c.z);
              c.tx(`(4, ${c.y}, ${c.z})  ·  $d = \\sqrt{16 + ${c.y * c.y} + ${c.z * c.z}} \\approx ${num(d)}$`, [1.6, 4.6, -1], 'grande');
            };
            c.pinta(); T.camara([3.6, 5.2, 8.6], [-0.6, 1.4, 0], 700);
            c.mando({ en: R1, largo: 3.6, de: 0, a: 3, paso: 1, valor: 0, nombre: 'Hacia el fondo (y)', rotulo: 'fondo (y)', texto: v => `${v} m`, al: v => { c.y = v; } });
            c.mando({ en: R2, largo: 3.6, de: 0, a: 6, paso: 1, valor: 1, nombre: 'Altura (z)', rotulo: 'altura (z)', texto: v => `${v} m`, al: v => { c.z = v; } });
          },
          meta: { cumple: c => c.y === 2 && c.z === 5, bien: 'El bombillo está en (4, 2, 5): cuatro a lo ancho, dos al fondo y cinco de altura. Su distancia a la esquina suma tres cuadrados: √(16 + 4 + 25).', resuelve(c) { c.y = 2; c.z = 5; c.pinta(); } },
        },
      },
    },
  };
}
