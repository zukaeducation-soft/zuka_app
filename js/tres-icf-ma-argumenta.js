// Maqueta 3D del mundo «Argumentar y validar» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Una mesa donde las
// ideas se ponen a prueba con objetos: una columna de precio con fichas de porcentaje, zonas de conjuntos donde se acomodan
// números, una barra de 500 en bloques, números que se arman en puntos (primo o no), una recta con una lámpara para la
// condición y otra para la conclusión, un rectángulo de borde fijo, tarjetas de datos sobre una regla y barras de notas con el
// nivel del promedio. Lo que el acto pone se quita solo al terminar.
{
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
    c.bola = (en, col = 'blanco', r = 0.12, op = {}) => P(T.esfera({ r, c: col, en, ...op }));
    c.tx = (t, en, cls, col) => { const e = T.etiqueta(t, { en, cls, c: col }); c.rotulos.push(e); return e; };
    c.toque = (o, fn) => { T.toca(o, fn); c.toques.push(o); return o; };
    // Lámina acostada sobre la mesa: puntos [x, z], con algo de grosor hacia arriba desde y.
    c.losa = (pts, col = 'b', op = {}) => {
      const S = new T.THREE.Shape(pts.map(p => new T.THREE.Vector2(p[0], -p[1])));
      const g = new T.THREE.ExtrudeGeometry(S, { depth: op.grueso || 0.05, bevelEnabled: false });
      return P(T.pon(new T.THREE.Mesh(g, T.mat(col, { opac: op.opac ?? 0.6, doble: true })), { en: [0, op.y ?? 0.02, 0], rot: [-Math.PI / 2, 0, 0] }));
    };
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
    // Una ficha redonda con su número encima.
    c.ficha = (n, en, col = 'blanco') => { const f = P(T.cilindro({ r: 0.36, h: 0.18, c: col, en })); c.rotulos.push(T.etiqueta(String(n), { obj: f, off: [0, 0.25, 0], cls: 'num' })); return f; };
  };
  // n puntos acomodados en filas de `ancho`: posiciones [x, z] desde una esquina.
  const puntos = (n, ancho, s) => Array.from({ length: n }, (_, k) => [(k % ancho) * s, -Math.floor(k / ancho) * s]);
  const menorFactor = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return 1; };
  const R0 = [-1.9, 0.12, 2.55];
  const CAM = [[0, 7.6, 8.4], [0, 0, 0.3]];

  TRES.escenas['icf-ma-argumenta'] = {
    titulo: 'Razonar con objetos en 3D: arrastra para girar, toca las fichas y mueve las perillas',
    camara: { en: CAM[0], mira: CAM[1] },
    orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 6, max: 20 },
    monta(T) {
      T.piso({ y: -0.3 });
      const c = { dib: null };
      kit(T, c);
      c.mesa = T.caja({ t: [10.6, 0.3, 6.2], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
      return c;
    },
    actos: {
      'icf-ma-argumenta-1': {
        // Una columna de precio y dos fichas de porcentaje.
        1: {
          invita: 'El precio es 100. Toca la ficha de −20 % y luego la de +20 %, o al revés. ¿Vuelve el precio a 100?',
          pon(T, c) {
            c.precio = 100; c.usado = { baja: false, sube: false };
            const k = 0.028;
            c.dib = c => {
              c.pieza(T.caja({ t: [1.2, c.precio * k, 1.2], c: 'b', en: [-1.6, c.precio * k / 2, -0.2], redondo: 0.06 }));
              c.pieza(T.caja({ t: [1.9, 0.03, 1.9], c: 'gris', opac: 0.35, en: [-1.6, 100 * k, -0.2] }));
              c.tx(`${num(c.precio)}`, [-1.6, c.precio * k + 0.45, -0.2], 'grande');
              c.tx('100', [-2.95, 100 * k, -0.2], 'eje');
            };
            const ficha = (f, x, z, col, rot) => {
              const g = T.caja({ t: [1.5, 0.3, 0.9], c: col, en: [x, 0.15, z], redondo: 0.3 });
              T.etiqueta(rot, { obj: g, off: [0, 0.35, 0], cls: 'num' });
              T.toca(g, () => {
                const clave = f < 1 ? 'baja' : 'sube';
                if (c.usado[clave]) { T.dice('Esa ficha ya se usó. Prueba la otra.'); return; }
                const antes = c.precio; c.precio = Math.round(antes * f * 100) / 100; c.usado[clave] = true; T.color(g, 'gris'); c.pinta();
                T.dice(`${num(antes)} ${f < 1 ? '−' : '+'} 20 % de ${num(antes)} = ${num(c.precio)}`);
              });
            };
            ficha(0.8, 1.8, 0.7, 'c', '−20 %'); ficha(1.2, 1.8, -1, 'a', '+20 %');
            c.pinta(); T.camara([0.4, 5.2, 7.8], [0, 1.2, 0], 700);
          },
          meta: { cumple: c => c.usado.baja && c.usado.sube, bien: 'Queda en 96, no en 100: el 20 % que baja y el que sube se sacan de bases distintas. Lo que suena lógico hay que probarlo con un número.', resuelve(c) { c.usado = { baja: true, sube: true }; c.precio = 96; c.pinta(); } },
        },
        // Dos zonas: los pares y, adentro, los múltiplos de 6. Las fichas se acomodan tocándolas.
        3: {
          invita: 'Toca una ficha y luego la zona donde va: el círculo de los pares o el de los múltiplos de 6, que está adentro. Si no es par, tócala y luego la mesa.',
          pon(T, c) {
            c.dib = null; c.puestos = new Set(); c.sel = null;
            const NUMS = [18, 8, 7, 24], C = [-0.8, -0.3];
            const zona = { seis: [[-1.15, -0.55], [-0.45, -0.05]], pares: [[0.9, -1.2], [-2.6, 0.3]], fuera: [[3.4, -1.6], [3.4, 0.2]] };
            const pares = T.cilindro({ r: 2.3, h: 0.04, c: 'c', opac: 0.35, en: [C[0], 0.02, C[1]] });
            const seis = T.cilindro({ r: 1.05, h: 0.06, c: 'a', opac: 0.55, en: [C[0] - 0.05, 0.06, C[1] - 0.3] });
            T.etiqueta('pares', { en: [C[0] + 1.2, 0.2, C[1] + 2.0], cls: 'eje', c: 'c' });
            T.etiqueta('múltiplos de 6', { en: [C[0], 0.25, C[1] + 0.55], cls: 'eje', c: 'a' });
            const va = n => (n % 6 === 0 ? 'seis' : n % 2 === 0 ? 'pares' : 'fuera'), usado = { seis: 0, pares: 0, fuera: 0 };
            c.fichas = NUMS.map((n, i) => {
              const f = T.cilindro({ r: 0.36, h: 0.18, c: 'blanco', en: [-3.3 + i * 1.3, 0.12, 2.3] });
              T.etiqueta(String(n), { obj: f, off: [0, 0.25, 0], cls: 'num' });
              f.userData.n = n;
              T.toca(f, () => { if (c.puestos.has(n)) return; c.fichas.forEach(g => { if (!c.puestos.has(g.userData.n)) T.color(g, 'blanco'); }); c.sel = f; T.color(f, 'd'); });
              return f;
            });
            c.coloca = (f, donde) => {
              const n = f.userData.n, p = zona[donde][usado[donde]++ % 2];
              c.puestos.add(n); c.sel = null; T.color(f, donde === 'fuera' ? 'gris' : 'blanco');
              T.anima(f, { en: [p[0], donde === 'seis' ? 0.2 : 0.14, p[1]] }, 600);
            };
            const elige = donde => {
              const f = c.sel; if (!f) { T.dice('Primero toca una ficha.'); return; }
              const n = f.userData.n, bien = va(n);
              if (donde === bien) {
                c.coloca(f, donde);
                T.dice(donde === 'seis' ? `${n} es múltiplo de 6, y por eso también es par.` : donde === 'pares' ? `${n} es par, pero no es múltiplo de 6.` : `${n} no es par, así que tampoco puede ser múltiplo de 6.`);
              } else T.dice(donde === 'seis' ? `${n} no es múltiplo de 6.` : donde === 'fuera' ? `${n} es par: va adentro.` : n % 2 ? `${n} no es par.` : `${n} sí es múltiplo de 6: va en el círculo de adentro.`);
            };
            T.toca(seis, () => elige('seis')); T.toca(pares, () => elige('pares')); T.toca(c.mesa, () => elige('fuera'));
            c.va = va;
            T.camara(CAM[0], CAM[1], 700);
          },
          meta: { cumple: c => c.puestos.size === 4, bien: 'Todo múltiplo de 6 cae dentro de los pares, pero no al revés: el 8 es par y no es de 6. Y el que no es par queda fuera de los dos.', resuelve(c) { c.fichas.forEach(f => { if (!c.puestos.has(f.userData.n)) c.coloca(f, c.va(f.userData.n)); }); c.puestos = new Set([18, 8, 7, 24]); } },
        },
        // Una barra de 500: diez bloques del 10 % y, aparte, diez cubitos del 1 %.
        7: {
          invita: 'Esta barra es 500. Cada bloque grande es el 10 % y cada cubito, el 1 %. Toca piezas hasta armar el 12 % y mira cuánto vale.',
          pon(T, c) {
            c.grandes = Array(10).fill(false); c.chicos = Array(10).fill(false);
            c.pct = () => c.grandes.filter(Boolean).length * 10 + c.chicos.filter(Boolean).length;
            c.dib = c => {
              c.grandes.forEach((on, i) => { const b = c.pieza(T.caja({ t: [0.78, 0.4, 0.8], c: on ? 'd' : 'b', en: [-4 + i * 0.84 + 0.4, on ? 0.45 : 0.2, -1], redondo: 0.12 })); c.toque(b, () => { c.grandes[i] = !c.grandes[i]; c.pinta(); }); });
              c.chicos.forEach((on, i) => { const b = c.pieza(T.caja({ t: [0.4, 0.4, 0.4], c: on ? 'd' : 'c', en: [-2.4 + i * 0.5, on ? 0.45 : 0.2, 0.6], redondo: 0.15 })); c.toque(b, () => { c.chicos[i] = !c.chicos[i]; c.pinta(); }); });
              c.tx('cada bloque: 10 % = 50', [-2.6, 0.6, -1.8], 'num', 'b');
              c.tx('cada cubito: 1 % = 5', [0, 0.6, 1.25], 'num', 'c');
              const p = c.pct();
              c.tx(`${p} % de 500 = ${p * 5}`, [0, 1.6, -2.4], 'grande', p === 12 ? 'ok' : undefined);
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
          },
          meta: { cumple: c => c.pct() === 12, bien: 'Un bloque del 10 % son 50 y dos cubitos del 1 % son 10: juntos 60. Cada paso se justifica, y 500 · 0.12 da lo mismo.', resuelve(c) { c.grandes = Array(10).fill(false); c.chicos = Array(10).fill(false); c.grandes[0] = true; c.chicos[0] = c.chicos[1] = true; c.pinta(); } },
        },
      },
      'icf-ma-argumenta-2': {
        // Fichas de impares que, al tocarlas, arman sus puntos: en una fila (primo) o en un rectángulo.
        3: {
          invita: 'La frase dice: «todos los impares son primos». Toca los impares uno por uno para armar sus puntos y busca uno que la tumbe.',
          pon(T, c) {
            c.probados = {};
            const NUMS = [3, 5, 7, 9, 11], X = i => -3.2 + i * 1.6;
            c.dib = c => {
              NUMS.forEach((n, i) => {
                const f = c.ficha(n, [X(i), 0.1, 2.2], c.probados[n] ? (menorFactor(n) > 1 ? 'bad' : 'c') : 'blanco');
                c.toque(f, () => {
                  c.probados[n] = true; c.pinta();
                  const a = menorFactor(n);
                  T.dice(a > 1 ? `${n} = ${a} · ${n / a}: se arma en un rectángulo. No es primo.` : `${n} solo se arma en una fila: es primo.`);
                });
                if (!c.probados[n]) return;
                const a = menorFactor(n), ancho = a > 1 ? a : 1, s = 0.24;
                puntos(n, ancho, s).forEach(([x, z]) => c.bola([X(i) - (ancho - 1) * s / 2 + x, 0.1, 1.4 + z], a > 1 ? 'bad' : 'c', 0.09));
              });
            };
            c.pinta(); T.camara([0, 7, 6.8], [0, 0, 0.6], 700);
          },
          meta: { cumple: c => !!c.probados[9], bien: 'El 9 es 3 por 3: sus puntos se arman en un cuadrado. Un solo caso basta: la frase ya es falsa.', resuelve(c) { c.probados[9] = true; c.pinta(); } },
        },
        // Una recta con x, el cuadrado de lado x y dos lámparas: la condición y la conclusión.
        5: {
          invita: 'La frase dice: si x es mayor que 2, su cuadrado pasa de 5. Mueve x por la recta y busca un número que cumpla la condición pero falle la conclusión.',
          pon(T, c) {
            c.x = 3;
            const u = 1.05, X = v => -3.4 + (v + 3) * u, z0 = 1.6;
            T.linea([[X(-3), 0.05, z0], [X(4), 0.05, z0]], { r: 0.03, c: 'gris' });
            T.linea([[X(2), 0.07, z0], [X(4), 0.07, z0]], { r: 0.05, c: 'c' });
            [0, 2, 4].forEach(v => T.etiqueta(String(v), { en: [X(v), 0, z0 + 0.4], cls: 'eje' }));
            for (let v = -3; v <= 4; v++) T.caja({ t: [0.03, 0.1, 0.2], c: 'gris', en: [X(v), 0.06, z0] });
            c.dib = c => {
              const x = Math.round(c.x * 10) / 10, x2 = Math.round(x * x * 100) / 100, s = 0.5, L = Math.abs(x) * s, cond = x > 2, conc = x2 > 5;
              c.losa([[-3.6, 0.2], [-3.6 + L, 0.2], [-3.6 + L, 0.2 - L], [-3.6, 0.2 - L]], 'a', { opac: 0.6, y: 0.02 });
              const r5 = Math.sqrt(5) * s;
              c.poli([[-3.6, 0.1, 0.2], [-3.6 + r5, 0.1, 0.2], [-3.6 + r5, 0.1, 0.2 - r5], [-3.6, 0.1, 0.2 - r5]], 'gris', 0.02);
              c.bola([1.4, 0.35, -1.2], cond ? 'ok' : 'bad', 0.3, { brillo: true }); c.bola([3.4, 0.35, -1.2], conc ? 'ok' : 'bad', 0.3, { brillo: true });
              c.tx('x > 2', [1.4, 0.4, -0.55], 'num'); c.tx('x² > 5', [3.4, 0.4, -0.55], 'num');
              c.tx(`x = ${num(x)}  ·  x² = ${num(x2)}`, [0, 0.4, -2.6], 'grande');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            const punto = T.esfera({ r: 0.2, c: 'blanco', en: [X(3), 0.2, z0] });
            T.arrastra(punto, { eje: 'x', de: -3, a: 4, paso: 0.1, valor: 3, nombre: 'x', texto: v => num(v), mapa: X, al: v => { c.x = v; c.pinta(); } });
          },
          meta: { cumple: c => { const x = Math.round(c.x * 10) / 10; return x > 2 && Math.round(x * x * 100) / 100 <= 5; }, bien: 'Con 2.1 o 2.2 se cumple x > 2, pero el cuadrado (4.41 o 4.84) no pasa de 5. Ese decimal tumba la frase.', resuelve(c) { c.x = 2.1; c.pinta(); } },
        },
        // 6n + 5 puntos: se arman en filas y se mira si sobran.
        7: {
          invita: 'Mueve n y mira cuántos puntos da 6n + 5. Si los puntos se arman en un rectángulo sin que sobre ninguno, el número no es primo: busca ese n.',
          pon(T, c) {
            c.n = 0;
            c.dib = c => {
              const v = 6 * c.n + 5, a = menorFactor(v), s = 0.3;
              const ancho = a > 1 ? a : Math.max(2, Math.floor(Math.sqrt(v))), filas = Math.floor(v / ancho), sobra = v - filas * ancho;
              puntos(v, ancho, s).forEach(([x, z], k) => c.bola([-(ancho - 1) * s / 2 + x, 0.1, 1.2 + z], k >= filas * ancho ? 'bad' : a > 1 ? 'ok' : 'c', 0.1));
              c.tx(`$6 \\cdot ${c.n} + 5 = ${v}$`, [0, 0.4, -2.4], 'grande');
              c.tx(a > 1 ? `${a} filas de ${v / a}: no es primo` : `sobran ${sobra}: ${v} es primo`, [3.2, 0.3, 0.2], 'num', a > 1 ? 'ok' : undefined);
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 0, a: 6, paso: 1, valor: 0, nombre: 'n', rotulo: 'n', texto: v => `${v}`, al: v => { c.n = v; } });
          },
          meta: { cumple: c => menorFactor(6 * c.n + 5) > 1, bien: 'Con n = 5 salen 35 puntos: 5 filas de 7. Como 6 · 5 + 5 = 5 · (6 + 1), el 5 es factor común y la fórmula falla.', resuelve(c) { c.n = 5; c.pinta(); } },
        },
      },
      'icf-ma-argumenta-3': {
        // Un rectángulo de baldosas con el borde siempre en 20.
        3: {
          invita: 'Este rectángulo tiene siempre un borde de 20. Cambia su largo con la perilla, mira cuántas áreas distintas salen y al final déjalo cuadrado.',
          pon(T, c) {
            c.L = 6; c.vistas = new Set([6]);
            c.dib = c => {
              const u = 0.42, L = c.L, A = 10 - L, x0 = -L * u / 2, z0 = 0.2 + A * u / 2;
              for (let i = 0; i < L; i++) for (let j = 0; j < A; j++) c.baldosa(x0 + (i + 0.5) * u, z0 - (j + 0.5) * u, u, (i + j) % 2 ? 'b' : 'b1');
              c.poli([[x0, 0.14, z0], [x0 + L * u, 0.14, z0], [x0 + L * u, 0.14, z0 - A * u], [x0, 0.14, z0 - A * u]], 'blanco', 0.03);
              c.tx(`borde: $2 \\cdot (${L} + ${A}) = 20$  ·  área: $${L} \\cdot ${A} = ${L * A}$`, [0, 0.4, -2.7], 'grande');
              c.tx(`formas probadas: ${c.vistas.size}`, [3.6, 0.3, 1.4], 'num');
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
            c.mando({ en: R0, largo: 3.8, de: 1, a: 9, paso: 1, valor: 6, nombre: 'Largo', rotulo: 'largo', texto: v => `${v} × ${10 - v}`, al: v => { c.L = v; c.vistas.add(v); } });
          },
          meta: { cumple: c => c.L === 5 && c.vistas.size >= 3, bien: 'Con borde 20 salen muchas áreas (24, 16, 9…): ese dato solo no alcanza. Si además es cuadrado, queda solo 5 por 5, área 25.', resuelve(c) { c.vistas = new Set([6, 8, 5]); c.L = 5; c.pinta(); } },
        },
        // Una regla del 1 al 20 con clavijas y dos tarjetas de datos que se encienden.
        7: {
          invita: 'Toca las dos tarjetas de datos para encenderlas o apagarlas. Prueba cada dato solo y después los dos juntos, y mira cuántos números quedan en la regla.',
          pon(T, c) {
            c.d1 = false; c.d2 = false; c.solo1 = false; c.solo2 = false;
            const X = n => -4.2 + (n - 1) * 0.44;
            T.caja({ t: [9.2, 0.12, 0.6], c: 'n1', en: [0, 0.06, -0.6], redondo: 0.2 });
            [1, 10, 20].forEach(n => T.etiqueta(String(n), { en: [X(n), 0.1, -0.05], cls: 'eje' }));
            const tarjeta = (cual, x, txt) => {
              const t = T.caja({ t: [3.2, 0.25, 1.1], c: 'n1', en: [x, 0.13, 1.7], redondo: 0.2 });
              T.etiqueta(txt, { obj: t, off: [0, 0.3, 0], cls: 'num' });
              T.toca(t, () => {
                c[cual] = !c[cual]; T.color(t, c[cual] ? (cual === 'd1' ? 'c' : 'a') : 'n1');
                if (c.d1 && !c.d2) c.solo1 = true; if (c.d2 && !c.d1) c.solo2 = true;
                c.pinta();
              });
              return t;
            };
            c.tarjetas = { d1: tarjeta('d1', -2.2, 'dato 1: es menor que 10'), d2: tarjeta('d2', 2.2, 'dato 2: es múltiplo de 5') };
            c.dib = c => {
              const quedan = [];
              for (let n = 1; n <= 20; n++) {
                const vale = (!c.d1 || n < 10) && (!c.d2 || n % 5 === 0);
                if (vale) quedan.push(n);
                c.pieza(T.cilindro({ r: 0.12, h: vale ? 0.7 : 0.15, c: vale ? 'd' : 'gris', opac: vale ? 1 : 0.5, en: [X(n), vale ? 0.47 : 0.19, -0.6] }));
              }
              const lista = quedan.length <= 4 ? `: ${quedan.join(', ')}` : '';
              c.tx(!c.d1 && !c.d2 ? 'sin datos: puede ser cualquiera' : quedan.length === 1 ? `queda uno solo: el ${quedan[0]}` : `quedan ${quedan.length}${lista}`, [0, 0.5, -2.3], 'grande', quedan.length === 1 ? 'ok' : undefined);
            };
            c.pinta(); T.camara(CAM[0], CAM[1], 700);
          },
          meta: { cumple: c => c.d1 && c.d2 && c.solo1 && c.solo2, bien: 'Solo, el dato 1 deja 1, 2, 3… y el dato 2 deja 5, 10, 15… Juntos dejan solo el 5: los dos juntos alcanzan.', resuelve(c) { c.solo1 = c.solo2 = c.d1 = c.d2 = true; c.pinta(); } },
        },
        // Las notas de Ana en barras y el nivel del promedio, que sube con la cuarta.
        9: {
          invita: 'Ana sacó 3, 4 y 3, y con la cuarta nota su promedio fue 3.5. Sube la cuarta barra hasta que el nivel del promedio llegue a la marca de 3.5.',
          pon(T, c) {
            c.n4 = 2;
            const k = 0.7, X = [-2.4, -0.8, 0.8, 2.4];
            T.caja({ t: [6.4, 0.03, 1.3], c: 'd', opac: 0.5, en: [0, 3.5 * k, -0.3] });
            T.etiqueta('3.5', { en: [3.6, 3.5 * k, -0.3], cls: 'eje', c: 'd' });
            c.dib = c => {
              const notas = [3, 4, 3, c.n4], suma = notas.reduce((a, b) => a + b, 0), prom = suma / 4;
              notas.forEach((v, i) => {
                if (v > 0) c.pieza(T.caja({ t: [0.9, v * k, 0.9], c: i === 3 ? 'c' : 'b', en: [X[i], v * k / 2, -0.3], redondo: 0.08 }));
                c.tx(num(v), [X[i], v * k + 0.35, -0.3], 'num');
              });
              c.pieza(T.caja({ t: [6.2, 0.04, 1.2], c: prom === 3.5 ? 'ok' : 'blanco', opac: 0.35, en: [0, prom * k, -0.3] }));
              c.tx(`promedio: $\\tfrac{${suma}}{4} = ${num(prom)}$`, [-2.2, 4.1, -0.3], 'grande', prom === 3.5 ? 'ok' : undefined);
            };
            c.pinta(); T.camara([0, 4.6, 8.6], [0, 1.6, 0], 700);
            const punta = T.esfera({ r: 0.2, c: 'blanco', en: [X[3], c.n4 * k, 0.25] });
            T.arrastra(punta, { eje: 'y', de: 0, a: 5, paso: 0.5, valor: 2, nombre: 'Cuarta nota', texto: v => num(v), mapa: v => v * k, al: v => { c.n4 = v; c.pinta(); } });
          },
          meta: { cumple: c => c.n4 === 4, bien: 'El promedio 3.5 esconde el total: 3.5 · 4 = 14. Las tres notas suman 10, así que la cuarta es 4: la información sí alcanzaba.', resuelve(c) { c.n4 = 4; c.pinta(); } },
        },
      },
    },
  };
}
