// Maqueta 3D del mundo «Funciones no lineales» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes, uno a
// la vista por acto: un tablero de pie donde se dibujan parábolas y ondas (con un punto que corre sobre la curva y gotas de
// un chorro), un cultivo de bacterias que se parten, columnas que se multiplican o se parten a la mitad, una regla de saltos
// por 10, la rueda de chicago y una máquina de entrada y salida. Cada acto va antes de un paso de la explicación.
TRES.escenas['icf-ma-curvas'] = {
  titulo: 'Parábolas, ondas, bacterias y una noria en 3D: arrastra para girar y mueve los mandos',
  camara: { en: [0, 3, 11], mira: [0, 2, 0] },
  orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.45, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = {};
    const g = c.g = {};
    const nuevo = nombre => (g[nombre] = T.grupo());
    const mesa = (dentro, ancho = 10.4, fondo = 4) => T.caja({ t: [ancho, 0.3, fondo], c: 'n', en: [0, -0.15, 0], dentro, redondo: 0.06, rugoso: 0.9 });
    const ancla = (dentro, en) => T.grupo({ en, dentro });
    const num = v => String(+(+v).toFixed(2)).replace('-', '−');
    c.num = num;

    // --- tablero: rango de x y de y que cambia por acto; los ejes pasan por el cero ---
    const tab = nuevo('tab');
    mesa(tab, 10.4, 3);
    T.caja({ t: [9, 4.6, 0.08], c: 'n', en: [0, 2.3, -0.25], dentro: tab, opac: 0.35, sombra: false });
    c.r = { x: [0, 10], y: [0, 10] };
    const sx = x => -4 + 8 * (x - c.r.x[0]) / (c.r.x[1] - c.r.x[0]);
    const sy = y => 0.15 + 4.1 * (y - c.r.y[0]) / (c.r.y[1] - c.r.y[0]);
    c.sx = sx; c.sy = sy;
    c.ejeX = T.caja({ t: [8.3, 0.03, 0.03], c: 'gris', dentro: tab, sombra: false });
    c.ejeY = T.caja({ t: [0.03, 4.3, 0.03], c: 'gris', dentro: tab, sombra: false });
    c.numAnc = Array.from({ length: 6 }, () => ancla(tab, [0, 0, 0]));
    c.nums = c.numAnc.map(a => T.etiqueta('', { obj: a, cls: 'num' }));
    c.ponEjes = (rx, ry, tx, ty) => {
      c.r.x = rx; c.r.y = ry;
      const X0 = sx(Math.min(Math.max(0, rx[0]), rx[1])), Y0 = sy(Math.min(Math.max(0, ry[0]), ry[1]));
      c.ejeX.position.set(0.15, Y0, 0); c.ejeY.position.set(X0, 2.2, 0);
      c.marcas = [...tx.map(v => [sx(v), Y0 - 0.3, v]), ...ty.map(v => [X0 - 0.4, sy(v), v])];
      c.nums.forEach((e, k) => { const m = c.marcas[k]; e.ver(!!m); if (m) { e.texto(num(m[2])); c.numAnc[k].position.set(m[0], m[1], 0); } });
    };
    c.curvas = [];
    c.dibuja = lista => {
      c.curvas.forEach(o => T.quita(o));
      c.curvas = lista.map(({ f, col, de, a }) => {
        const x0 = de ?? c.r.x[0], x1 = a ?? c.r.x[1], pts = [];
        for (let k = 0; k <= 80; k++) { const x = x0 + (x1 - x0) * k / 80, y = f(x); if (y >= c.r.y[0] - 1e-9 && y <= c.r.y[1] + 1e-9) pts.push([sx(x), sy(y), 0.05]); }
        return pts.length > 1 ? T.tubo(pts, { r: 0.05, c: col, dentro: tab, tension: 0.1 }) : T.grupo({ dentro: tab });
      });
    };
    // cuentas: un punto que se pone sobre la curva, con su lectura
    c.cuenta = T.esfera({ r: 0.2, c: 'oro', dentro: tab });
    c.cLee = T.etiqueta('', { obj: c.cuenta, off: [0, 0.6, 0], cls: 'grande' });
    c.ponCuenta = (x, y, txt) => { T.ver(c.cuenta, x != null); c.cLee.ver(x != null); if (x == null) return; c.cuenta.position.set(sx(x), sy(y), 0.15); c.cLee.texto(txt); };
    // marcas auxiliares (aros, pies, rayas horizontales): se piden por acto y se quitan con él
    c.raya = (y, col) => T.caja({ t: [8.2, 0.03, 0.03], c: col, en: [0.1, sy(y), 0.06], opac: 0.8, sombra: false });
    // gotas del chorro: corren por la curva que diga c.gotas (una función y su tramo)
    c.gotas = null;
    T.particulas(14, { r: 0.07, c: 'b', brillo: true, dentro: tab, mueve: (q, t, k) => {
      const G = c.gotas; if (!G) { q.set(0, -5, 0); return; }
      const u = ((t * 0.35 + k / 14) % 1), x = G.de + (G.a - G.de) * u; q.set(sx(x), sy(G.f(x)), 0.12);
    } });
    c.limpia = () => { c.dibuja([]); c.ponCuenta(null); c.gotas = null; };

    // --- cultivo: hasta 32 bacterias que se parten en dos ---
    const cul = nuevo('cul');
    mesa(cul);
    T.cilindro({ r: 2.6, h: 0.12, c: 'blanco', en: [0, 0.06, 0], dentro: cul, opac: 0.35 });
    c.bacterias = Array.from({ length: 32 }, (_, k) => {
      const ang = k * 2.39996, rad = 0.35 * Math.sqrt(k + 0.5);
      return T.esfera({ r: 0.2, c: k % 2 ? 'c' : 'c1', en: [rad * Math.cos(ang), 0.32, rad * Math.sin(ang)], esc: [1.3, 0.8, 0.9], dentro: cul });
    });
    c.culLee = T.etiqueta('', { obj: ancla(cul, [0, 2.2, 0]), cls: 'grande' });
    c.cu = { h: 0 };
    c.pintaCul = () => {
      const h = c.cu.h, n = 2 ** h;
      c.bacterias.forEach((b, k) => { T.ver(b, k < n); });
      c.culLee.texto(h ? `hora ${h}: $${Array(h).fill(2).join(' \\cdot ')} = 2^{${h}} = ${n}$` : 'hora 0: 1 bacteria');
    };

    // --- columnas: una por paso, con la altura que diga f(x) ---
    const col = nuevo('col');
    mesa(col);
    c.columnas = Array.from({ length: 7 }, (_, k) => T.caja({ t: [0.8, 1, 0.8], c: 'a', en: [-3.3 + k * 1.1, 0.5, 0], dentro: col, redondo: 0.1 }));
    c.colNum = c.columnas.map(o => T.etiqueta('', { obj: o, off: [0, 0, 0.6], cls: 'num' }));
    c.colPaso = Array.from({ length: 7 }, (_, k) => T.etiqueta(String(k), { obj: ancla(col, [-3.3 + k * 1.1, -0.1, 0.75]), cls: 'num' }));
    c.colLee = T.etiqueta('', { obj: ancla(col, [0, 4.6, 0]), cls: 'grande' });
    c.colTope = T.caja({ t: [8.2, 0.03, 1.2], c: 'd', en: [0, 3.9, 0], dentro: col, opac: 0.4, sombra: false });
    c.cl = null;   // { f, n, tope, txt, raya }
    c.pintaCol = () => {
      const C = c.cl; if (!C) return;
      c.columnas.forEach((o, k) => {
        const ver = k <= C.n; T.ver(o, ver); c.colNum[k].ver(ver);
        if (!ver) return;
        const v = C.f(k), h = Math.max(0.02, 3.9 * v / C.tope);
        o.scale.y = h; o.position.y = h / 2; c.colNum[k].off = [0, h / 2 + 0.3, 0.45]; c.colNum[k].texto(num(v));
        T.color(o, k === C.n ? 'b' : 'a');
      });
      T.ver(c.colTope, C.raya != null); if (C.raya != null) c.colTope.position.y = 3.9 * C.raya / C.tope;
      c.colLee.texto(C.txt(C.n));
    };

    // --- regla de saltos por 10: cada salto multiplica por 10 ---
    const reg = nuevo('reg');
    mesa(reg);
    T.caja({ t: [8.4, 0.2, 0.6], c: 'b3', en: [0, 0.2, 0], dentro: reg, redondo: 0.3 });
    for (let k = 0; k <= 6; k++) { T.caja({ t: [0.05, 0.3, 0.7], c: 'blanco', en: [-3.9 + k * 1.3, 0.35, 0], dentro: reg, sombra: false }); T.etiqueta(k ? `$10^{${k}}$` : '1', { obj: ancla(reg, [-3.9 + k * 1.3, -0.05, 0.75]), cls: 'num' }); }
    c.saltos = Array.from({ length: 6 }, (_, k) => T.tubo([[-3.9 + k * 1.3, 0.35, 0], [-3.25 + k * 1.3, 1.1, 0], [-2.6 + k * 1.3, 0.35, 0]], { r: 0.04, c: 'oro', dentro: reg, tension: 0.5 }));
    c.rana = T.esfera({ r: 0.25, c: 'd', en: [-3.9, 0.55, 0], dentro: reg });
    c.regLee = T.etiqueta('', { obj: ancla(reg, [0, 2.6, 0]), cls: 'grande' });
    c.rg = { n: 0 };
    c.pintaReg = () => {
      const n = c.rg.n;
      c.saltos.forEach((s, k) => T.ver(s, k < n));
      T.anima(c.rana, { en: [-3.9 + n * 1.3, 0.55, 0] }, 500);
      c.regLee.texto(`${n} saltos: $10^{${n}} = ${(10 ** n).toLocaleString('es-CO').replace(/\./g, ' ')}$ · $\\log_{10}$ de ese número es ${n}`);
    };

    // --- rueda de chicago de radio 10 m; la altura de la cabina sobre el centro es 10 · sen θ ---
    const nor = nuevo('nor');
    mesa(nor);
    const R = 2.1, cy = 2.5;
    [-0.5, 0.5].forEach(z => { T.caja({ t: [0.12, 2.6, 0.12], c: 'gris', en: [-0.9, 1.2, z], rot: [0, 0, -0.35], dentro: nor }); T.caja({ t: [0.12, 2.6, 0.12], c: 'gris', en: [0.9, 1.2, z], rot: [0, 0, 0.35], dentro: nor }); });
    c.rueda = T.grupo({ en: [0, cy, 0], dentro: nor });
    T.toro({ r: R, grosor: 0.05, c: 'b', dentro: c.rueda });
    for (let k = 0; k < 8; k++) T.caja({ t: [R * 2, 0.04, 0.04], c: 'b1', rot: [0, 0, k * Math.PI / 8], dentro: c.rueda, sombra: false });
    T.caja({ t: [5.4, 0.03, 0.03], c: 'gris', en: [0, cy, 0.3], dentro: nor, opac: 0.7, sombra: false });
    c.cabina = T.caja({ t: [0.5, 0.42, 0.42], c: 'd', dentro: nor, redondo: 0.3 });
    c.alturaB = T.caja({ t: [0.06, 1, 0.06], c: 'oro', dentro: nor, sombra: false });
    c.norLee = T.etiqueta('', { obj: c.cabina, off: [0.9, 0.5, 0], cls: 'grande' });
    c.nr = { th: 0 };
    c.pintaNor = () => {
      const th = c.nr.th * Math.PI / 180, x = R * Math.cos(th), y = cy + R * Math.sin(th), h = 10 * Math.sin(th);
      c.rueda.rotation.z = th;
      c.cabina.position.set(x, y, 0.35);
      const alto = Math.max(0.01, Math.abs(y - cy)); c.alturaB.scale.y = alto; c.alturaB.position.set(x, (y + cy) / 2, 0.35);
      c.norLee.texto(`$\\theta = ${c.nr.th}^\\circ$ · altura $10 \\cdot \\operatorname{sen}\\theta = ${num(h)}$ m`);
    };

    // --- máquina de entrada y salida ---
    const maq = nuevo('maq');
    mesa(maq);
    c.cuerpo = T.caja({ t: [2.4, 1.8, 1.6], c: 'a', en: [0, 1.1, 0], dentro: maq, redondo: 0.12 });
    T.cilindro({ r: 0.35, r2: 0.2, h: 0.7, c: 'gris', en: [-1.6, 1.6, 0], rot: [0, 0, Math.PI / 2], dentro: maq });
    T.cilindro({ r: 0.2, r2: 0.35, h: 0.7, c: 'gris', en: [1.6, 1.0, 0], rot: [0, 0, Math.PI / 2], dentro: maq });
    c.luz = T.esfera({ r: 0.18, c: 'ok', en: [0, 2.15, 0.55], dentro: maq });
    c.regla = T.etiqueta('', { obj: c.cuerpo, off: [0, 0.1, 0.9], cls: 'grande' });
    c.bolaIn = T.esfera({ r: 0.3, c: 'b', en: [-3, 1.6, 0], dentro: maq, etq: '', etqOff: [0, 0.6, 0] });
    c.bolaOut = T.esfera({ r: 0.3, c: 'd', en: [3, 1.0, 0], dentro: maq, etq: '', etqOff: [0, 0.6, 0] });
    c.mq = null;   // { f(x) → número o null, regla, x }
    c.pintaMaq = () => {
      const M = c.mq; if (!M) return;
      const y = M.f(M.x), ok = y != null && Number.isFinite(y);
      c.regla.texto(M.regla);
      c.bolaIn.userData.etq?.texto(`entra ${num(M.x)}`);
      T.ver(c.bolaOut, ok); c.bolaOut.userData.etq?.texto(ok ? `sale ${num(y)}` : '');
      T.color(c.luz, ok ? 'ok' : 'bad');
      if (!ok) T.dice('Aquí la máquina no da nada: esa entrada no está en el dominio.');
    };

    c.muestra = cual => Object.entries(g).forEach(([k, o]) => T.ver(o, k === cual));
    c.limpia();
    return c;
  },
  actos: {
    'icf-ma-curvas-1': {
      0: {
        invita: 'Esta es y = x²: el punto dorado sube a x por x. Mueve x con el mando de un lado al otro y busca la otra x que da la misma altura que x = 2.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([-4, 4], [0, 16], [-2, 2, 4], [4, 16]);
          c.dibuja([{ f: x => x * x, col: 'b' }]);
          c.px = 1;
          const pinta = c.rep = () => c.ponCuenta(c.px, c.px * c.px, `$(${c.num(c.px)})^2 = ${c.px * c.px}$`);
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0, 0.5] });
          T.arrastra(man, { eje: 'x', de: -4, a: 4, paso: 1, valor: 1, nombre: 'x', texto: v => `${v}`, mapa: c.sx, al: v => { c.px = v; pinta(); } });
        },
        meta: { cumple: c => c.px === -2, bien: 'Menos dos por menos dos también da 4: la misma altura que el 2. Por eso la parábola es simétrica y su punto más bajo queda en el centro.', resuelve(c) { c.px = -2; c.rep(); } },
      },
      3: {
        invita: 'El chorro sale en 2 m. Arrastra su punto más alto de lado hasta que el chorro caiga justo en la bandera de 10 m.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([0, 12], [0, 10], [2, 6, 10], [8]);
          T.cono({ r: 0.15, h: 0.4, c: 'd', en: [c.sx(10), c.sy(0) + 0.2, 0.1] });
          T.caja({ t: [0.03, 0.8, 0.03], c: 'gris', en: [c.sx(10), c.sy(0) + 0.4, 0.05], sombra: false });
          c.vh = 4;
          const pinta = c.rep = () => {
            const h = c.vh, f = x => 8 * (1 - ((x - h) / (h - 2)) ** 2), cae = 2 * h - 2;
            c.dibuja([{ f, col: 'b', de: 2, a: Math.min(12, cae) }]); c.gotas = { f, de: 2, a: Math.min(12, cae) };
            c.ponCuenta(h, 8, `vértice en $x = ${h}$ · cae en ${cae} m`);
          };
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, c.sy(8) + 0.45, 0.3] });
          T.arrastra(man, { eje: 'x', de: 3, a: 7, paso: 1, valor: 4, nombre: 'Punto más alto', texto: v => `x = ${v}`, mapa: c.sx, al: v => { c.vh = v; pinta(); } });
        },
        meta: { cumple: c => c.vh === 6, bien: 'El punto más alto queda a mitad de camino: (2 + 10) ÷ 2 = 6. La bajada es el espejo de la subida.', resuelve(c) { c.vh = 6; c.rep(); } },
      },
      5: {
        invita: 'La curva es y = (x − p)(x − q). Mueve p y q hasta que, al multiplicar, quede x² − 7x + 12. Mira dónde tocan el suelo sus dos pies.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([-1, 7], [-4, 8], [3, 4, 6], [4, 8]);
          c.pq = { p: 1, q: 1 };
          const pies = [0, 1].map(() => T.esfera({ r: 0.16, c: 'd' }));
          const pinta = c.rep = () => {
            const { p, q } = c.pq;
            c.dibuja([{ f: x => (x - p) * (x - q), col: 'b' }]);
            pies[0].position.set(c.sx(p), c.sy(0), 0.15); pies[1].position.set(c.sx(q), c.sy(0), 0.15);
            T.dice(`$(x - ${p})(x - ${q}) = x^2 - ${p + q}x + ${p * q}$`);
          };
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const mp = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.1, 0.5] }), mq = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.1, 0.9] });
          T.arrastra(mp, { eje: 'x', de: 0, a: 6, paso: 1, valor: 1, nombre: 'p', texto: v => `${v}`, mapa: c.sx, al: v => { c.pq.p = v; pinta(); } });
          T.arrastra(mq, { eje: 'x', de: 0, a: 6, paso: 1, valor: 1, nombre: 'q', texto: v => `${v}`, mapa: c.sx, al: v => { c.pq.q = v; pinta(); } });
        },
        meta: { cumple: c => c.pq.p + c.pq.q === 7 && c.pq.p * c.pq.q === 12, bien: 'Multiplicados dan 12 y sumados 7: son 3 y 4. Como un producto es cero si un factor es cero, la curva corta el suelo en x = 3 y en x = 4.', resuelve(c) { c.pq.p = 3; c.pq.q = 4; c.rep(); } },
      },
      9: {
        invita: 'Un balón sigue h = −t² + 8t. Mueve el tiempo con el mando y busca el instante en que está más alto. Lee también su altura.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([0, 8.5], [0, 18], [4, 8], [8, 16]);
          const f = t => -t * t + 8 * t;
          c.dibuja([{ f, col: 'b', de: 0, a: 8 }]);
          c.bt = 1;
          const pinta = c.rep = () => c.ponCuenta(c.bt, f(c.bt), `$t = ${c.num(c.bt)}$ s · $h = ${c.num(f(c.bt))}$ m`);
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0, 0.5] });
          T.arrastra(man, { eje: 'x', de: 0, a: 8, paso: 0.5, valor: 1, nombre: 'Tiempo', texto: v => `${v} s`, mapa: c.sx, al: v => { c.bt = v; pinta(); } });
        },
        meta: { cumple: c => c.bt === 4, bien: 'Sale en 0 y cae en 8: arriba está a la mitad, en 4 segundos, y su altura es −16 + 32 = 16 metros. Tiempo y altura son preguntas distintas.', resuelve(c) { c.bt = 4; c.rep(); } },
      },
    },
    'icf-ma-curvas-2': {
      0: {
        invita: 'Cada bacteria se parte en dos cada hora. Mueve el reloj de las horas con el mando hasta que en el cultivo haya 8 bacterias.',
        pon(T, c) {
          c.muestra('cul'); c.cu.h = 0; c.pintaCul(); T.camara([0, 6.5, 7.5], [0, 0.5, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.3, 1.6] });
          T.arrastra(man, { eje: 'x', de: 0, a: 5, paso: 1, valor: 0, nombre: 'Horas', texto: v => `${v}`, mapa: v => -3.5 + v * 0.8, al: v => { c.cu.h = v; c.pintaCul(); } });
        },
        meta: { cumple: c => c.cu.h === 3, bien: 'A la hora 3 hay 8: dos multiplicado tres veces, 2 · 2 · 2 = 2³. La base es el 2 y el exponente, las horas.', resuelve(c) { c.cu.h = 3; c.pintaCul(); } },
      },
      5: {
        invita: 'Hay 128 gramos y cada hora queda la mitad. Mueve las horas con el mando hasta que queden 8 gramos y mira cuánto baja en cada paso.',
        pon(T, c) {
          c.muestra('col'); c.cl = { f: k => 128 * 0.5 ** k, n: 1, tope: 128, raya: null, txt: n => `hora ${n}: $128 \\cdot 0.5^{${n}} = ${c.num(128 * 0.5 ** n)}$ g` }; c.pintaCol();
          T.camara([0, 3.5, 10], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3.3, 0.3, 1.5] });
          T.arrastra(man, { eje: 'x', de: 0, a: 6, paso: 1, valor: 1, nombre: 'Horas', texto: v => `${v}`, mapa: v => -3.3 + v * 1.1, al: v => { c.cl.n = v; c.pintaCol(); } });
        },
        meta: { cumple: c => c.cl.n === 4, bien: 'A las 4 horas quedan 8 gramos: 128 · 0.5⁴. Cada vez baja menos, y aunque se acerca a cero nunca llega.', resuelve(c) { c.cl.n = 4; c.pintaCol(); } },
      },
      7: {
        invita: 'En esta regla cada salto multiplica por 10. Mueve la rana con el mando y cuenta cuántos saltos hacen falta para llegar de 1 a 1 000.',
        pon(T, c) {
          c.muestra('reg'); c.rg.n = 0; c.pintaReg(); T.camara([0, 4.5, 8.5], [0, 0.6, 0], 700);
          T.arrastra(c.rana, { eje: 'x', de: 0, a: 6, paso: 1, valor: 0, nombre: 'Saltos', texto: v => `${v}`, mapa: v => -3.9 + v * 1.3, al: v => { c.rg.n = v; c.pintaReg(); } });
        },
        meta: { cumple: c => c.rg.n === 3, bien: 'Tres saltos: 10³ = 1 000. El logaritmo en base 10 de 1 000 es 3: pregunta por el exponente, y en base 10 cuenta los ceros.', resuelve(c) { c.rg.n = 3; c.pintaReg(); } },
      },
    },
    'icf-ma-curvas-3': {
      0: {
        invita: 'La rueda tiene 10 m de radio. Gira la cabina con el mando y busca un ángulo en el que quede 5 m por encima del centro.',
        pon(T, c) {
          c.muestra('nor'); c.nr.th = 0; c.pintaNor(); T.camara([0, 3.5, 10], [0, 2.4, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.3, 1.6] });
          T.arrastra(man, { eje: 'x', de: 0, a: 360, paso: 30, valor: 0, nombre: 'Ángulo', texto: v => `${v}°`, mapa: v => -4 + v / 360 * 8, al: v => { c.nr.th = v; c.pintaNor(); } });
        },
        meta: { cumple: c => Math.abs(10 * Math.sin(c.nr.th * Math.PI / 180) - 5) < 1e-6, bien: 'Con 30° (o con 150°) la cabina está a 5 m: 10 · sen 30° = 10 · 0.5. Al dar la vuelta completa, todo se repite.', resuelve(c) { c.nr.th = 30; c.pintaNor(); } },
      },
      3: {
        invita: 'Esta luz sube y baja de brillo. La llave sale de la cresta de los 1 s: arrastra su final hasta la cresta siguiente y lee cuánto tardó en repetirse.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([0, 10], [-1.5, 1.5], [1, 5, 9], [1, -1]);
          const f = t => Math.sin(2 * Math.PI * (t - 1) / 4 + Math.PI / 2);
          c.dibuja([{ f, col: 'b' }]);
          c.lt = 2;
          const llave = T.caja({ t: [1, 0.05, 0.05], c: 'oro', sombra: false });
          const pinta = c.rep = () => {
            const L = c.sx(c.lt) - c.sx(1);
            llave.scale.x = Math.max(0.01, L); llave.position.set(c.sx(1) + L / 2, c.sy(1.3), 0.1);
            c.ponCuenta(c.lt, f(c.lt), `de 1 s a ${c.lt} s: ${c.lt - 1} s`);
          };
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'oro', en: [0, c.sy(1.3), 0.3] });
          T.arrastra(man, { eje: 'x', de: 2, a: 9, paso: 1, valor: 2, nombre: 'Final de la llave', texto: v => `${v} s`, mapa: c.sx, al: v => { c.lt = v; pinta(); } });
        },
        meta: { cumple: c => c.lt === 5, bien: 'De cresta a cresta pasan 4 segundos: ese es el periodo. Pasado ese tiempo la luz hace exactamente lo mismo.', resuelve(c) { c.lt = 5; c.rep(); } },
      },
      5: {
        invita: 'Un nivel va de 2 a 10 (las dos rayas). Mueve la línea media y la amplitud hasta que la onda toque justo las dos rayas.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([0, 10], [0, 14], [5, 10], [2, 6, 10]);
          c.raya(2, 'd'); c.raya(10, 'd');
          c.ma = { m: 9, A: 2 };
          const media = T.caja({ t: [8.2, 0.025, 0.025], c: 'blanco', opac: 0.6, sombra: false });
          const pinta = c.rep = () => {
            const { m, A } = c.ma;
            c.dibuja([{ f: t => m + A * Math.sin(2 * Math.PI * t / 5), col: 'b' }]);
            media.position.set(0.1, c.sy(m), 0.08);
            c.ponCuenta(1.25, m + A, `$${m} + ${A} \\operatorname{sen}(\\dots)$`);
          };
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const mm = T.esfera({ r: 0.2, c: 'blanco', en: [-4.4, 0, 0.4] }), ma = T.esfera({ r: 0.2, c: 'oro', en: [4.5, 0, 0.4] });
          T.arrastra(mm, { eje: 'y', de: 0, a: 12, paso: 1, valor: 9, nombre: 'Línea media', texto: v => `${v}`, mapa: c.sy, al: v => { c.ma.m = v; pinta(); } });
          T.arrastra(ma, { eje: 'y', de: 0, a: 8, paso: 1, valor: 2, nombre: 'Amplitud', texto: v => `${v}`, mapa: v => 0.3 + v * 0.45, al: v => { c.ma.A = v; pinta(); } });
        },
        meta: { cumple: c => c.ma.m === 6 && c.ma.A === 4, bien: 'La línea media está a la mitad, (2 + 10) ÷ 2 = 6, y la amplitud va de ahí a la cresta: 4. De mínimo a máximo hay dos amplitudes.', resuelve(c) { c.ma.m = 6; c.ma.A = 4; c.rep(); } },
      },
    },
    'icf-ma-curvas-4': {
      0: {
        invita: 'La regla de esta máquina es sumar 3. Mueve la entrada con el mando hasta que la máquina saque un 7.',
        pon(T, c) {
          c.muestra('maq'); c.mq = { f: x => x + 3, regla: '$y = x + 3$', x: 0 }; c.pintaMaq(); T.camara([0, 4, 9], [0, 1.2, 0], 700);
          T.arrastra(c.bolaIn, { eje: 'x', de: 0, a: 8, paso: 1, valor: 0, nombre: 'Entrada', texto: v => `${v}`, mapa: v => -4.2 + v * 0.25, al: v => { c.mq.x = v; c.pintaMaq(); } });
        },
        meta: { cumple: c => c.mq.x + 3 === 7, bien: 'Entra 4 y sale 7: la entrada se llama x y la salida y. La pareja (4, 7) es un punto del plano.', resuelve(c) { c.mq.x = 4; c.pintaMaq(); } },
      },
      5: {
        invita: 'Esta máquina hace 6 ÷ (x − 2). Mueve la entrada con el mando y busca el número que la deja sin salida: la luz se pone roja.',
        pon(T, c) {
          c.muestra('maq'); c.mq = { f: x => (x === 2 ? null : 6 / (x - 2)), regla: '$y = \\dfrac{6}{x - 2}$', x: 5 }; c.pintaMaq(); T.camara([0, 4, 9], [0, 1.2, 0], 700);
          T.arrastra(c.bolaIn, { eje: 'x', de: -2, a: 6, paso: 1, valor: 5, nombre: 'Entrada', texto: v => `${v}`, mapa: v => -3.7 + v * 0.25, al: v => { c.mq.x = v; c.pintaMaq(); } });
        },
        meta: { cumple: c => c.mq.x === 2, bien: 'Con x = 2 se dividiría entre cero: la máquina no da nada, así que el 2 queda fuera del dominio. Lo que puede entrar es el dominio.', resuelve(c) { c.mq.x = 2; c.pintaMaq(); } },
      },
      7: {
        invita: 'La recta es y = 2x − 10. Lleva el punto por la recta con el mando hasta donde corta el eje x, el suelo del tablero.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes([-1, 8], [-12, 6], [5, 8], [-10, 6]);
          const f = x => 2 * x - 10;
          c.dibuja([{ f, col: 'b' }]);
          c.cx = 1;
          const pinta = c.rep = () => c.ponCuenta(c.cx, f(c.cx), `$(${c.cx}, ${c.num(f(c.cx))})$`);
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.1, 0.5] });
          T.arrastra(man, { eje: 'x', de: -1, a: 8, paso: 1, valor: 1, nombre: 'x', texto: v => `${v}`, mapa: c.sx, al: v => { c.cx = v; pinta(); } });
        },
        meta: { cumple: c => c.cx === 5, bien: 'Sobre el eje x la altura es 0: 0 = 2x − 10 da x = 5. Y con x = 0 sale el corte con el eje y, −10: una cuenta por eje.', resuelve(c) { c.cx = 5; c.rep(); } },
      },
    },
  },
};
