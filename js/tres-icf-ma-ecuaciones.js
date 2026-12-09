// Maqueta 3D del mundo «Ecuaciones» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Varios montajes sobre la
// mesa, uno a la vista por acto: la balanza de Rosa (cajas y pesas), fichas de álgebra, el rectángulo de un producto, la
// prueba del paréntesis, el plano del puerto con sus dos faros, dos recibos, una granja, el montacargas de Julián, la recta
// numérica y la columna de ventas. Cada acto va antes de un paso de la explicación y deja descubrir su idea.
TRES.escenas['icf-ma-ecuaciones'] = {
  titulo: 'Balanza, fichas y planos en 3D: arrastra para girar y mueve los mandos',
  camara: { en: [0, 6, 10], mira: [0, 1.4, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.4, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = {};
    const g = c.g = {};
    const nuevo = nombre => (g[nombre] = T.grupo());
    const mesa = (dentro, ancho = 10.4, fondo = 5) => T.caja({ t: [ancho, 0.3, fondo], c: 'n', en: [0, -0.15, 0], dentro, redondo: 0.06, rugoso: 0.9 });
    const ancla = (dentro, en) => T.grupo({ en, dentro });   // punto invisible para pegar etiquetas que se esconden con su grupo
    const tanh = v => Math.tanh(v);

    // --- balanza: brazo que se inclina, dos platos que cuelgan derechos, cajas (x) y una pila de pesas por plato ---
    const bal = nuevo('bal');
    mesa(bal);
    T.caja({ t: [2.2, 0.3, 1.4], c: 'gris', en: [0, 0.15, 0], dentro: bal });
    T.cilindro({ r: 0.14, h: 2.7, c: 'gris', en: [0, 1.6, 0], dentro: bal });
    c.brazo = T.caja({ t: [5.8, 0.16, 0.3], c: 'a', en: [0, 2.95, 0], dentro: bal, redondo: 0.4 });
    T.esfera({ r: 0.2, c: 'blanco', en: [0, 2.95, 0.18], dentro: bal });
    c.platos = [-1, 1].map(s => {
      const p = T.grupo({ en: [s * 2.7, 1.6, 0], dentro: bal });
      T.cilindro({ r: 1.25, h: 0.12, c: 'b', dentro: p });
      T.cilindro({ r: 0.025, h: 1.3, c: 'gris', en: [0, 0.7, 0], dentro: p, sombra: false });
      // 12 cajas pequeñas en tres filas de cuatro
      const cajas = Array.from({ length: 12 }, (_, k) => T.caja({ t: [0.42, 0.42, 0.42], c: 'a1', en: [-0.75 + (k % 4) * 0.5, 0.29 + Math.floor(k / 4) * 0.46, -0.35], dentro: p, redondo: 0.15 }));
      const pesa = T.cilindro({ r: 0.32, h: 1, c: 'c', en: [0, 0.5, 0.55], dentro: p });
      const etq = T.etiqueta('', { obj: p, off: [0, -0.75, 0.9], cls: 'grande' });
      return { p, cajas, pesa, etq, s };
    });
    c.balLee = T.etiqueta('', { obj: ancla(bal, [0, 4.1, 0]), cls: 'grande' });
    c.b = { n: 1, p: 3, m: 0, q: 11, x: 4, tilt: 0 };
    c.pintaBal = () => {
      const b = c.b, L = b.n * b.x + b.p, R = b.m * b.x + b.q;
      b.L = L; b.R = R;
      b.meta = 0.3 * tanh(3 * (L - R) / Math.max(L, R, 1));
      const lados = [[b.n, b.p], [b.m, b.q]], tope = Math.max(b.p, b.q, 1);
      c.platos.forEach((pl, k) => {
        const [n, p] = lados[k];
        pl.cajas.forEach((cj, i) => T.ver(cj, i < n));
        const h = p ? 0.25 + 1.6 * p / tope : 0.001;
        pl.pesa.scale.y = h; pl.pesa.position.y = 0.06 + h / 2;
        T.ver(pl.pesa, p > 0);
        const caja = n ? (n === 1 ? 'x' : `${n}x`) : '';
        pl.etq.texto(`$${[caja, p ? String(p) : ''].filter(Boolean).join(' + ') || '0'}$`);
      });
      c.balLee.texto(Math.abs(L - R) < 1e-9 ? 'derecha: los dos lados pesan igual' : (L > R ? 'baja la izquierda' : 'baja la derecha'));
    };
    const colocaBal = t => {
      c.brazo.rotation.z = t;
      c.platos.forEach(pl => { pl.p.position.x = pl.s * 2.7 * Math.cos(t); pl.p.position.y = 1.6 + pl.s * 2.7 * Math.sin(t); });
    };
    T.cada(() => { const b = c.b; b.tilt += ((b.meta || 0) - b.tilt) * 0.08; colocaBal(b.tilt); });

    // --- fichas de álgebra: cuadrados x², barras x, cuadritos 1; las negativas van en tono oscuro ---
    const fich = nuevo('fich');
    mesa(fich);
    c.f = { barras: 0, unos: 0 };
    for (let k = 0; k < 3; k++) T.caja({ t: [1.3, 0.14, 1.3], c: 'a', en: [-3.9 + k * 1.45, 0.07, -1], dentro: fich, redondo: 0.1 });
    c.barP = Array.from({ length: 5 }, (_, k) => T.caja({ t: [0.3, 0.14, 1.3], c: 'b', en: [-0.6 + k * 0.42, 0.07, -1], dentro: fich, redondo: 0.2 }));
    c.barN = Array.from({ length: 3 }, (_, k) => T.caja({ t: [0.3, 0.14, 1.3], c: 'b3', en: [-0.6 + k * 0.42, 0.07, 0.9], dentro: fich, redondo: 0.2 }));
    c.unoP = Array.from({ length: 7 }, (_, k) => T.caja({ t: [0.3, 0.14, 0.3], c: 'd', en: [2.4 + (k % 4) * 0.42, 0.07, -1.4 + Math.floor(k / 4) * 0.42], dentro: fich, redondo: 0.2 }));
    c.unoN = Array.from({ length: 3 }, (_, k) => T.caja({ t: [0.3, 0.14, 0.3], c: 'd3', en: [2.4 + k * 0.42, 0.07, 0.9], dentro: fich, redondo: 0.2 }));
    T.etiqueta('$x^2$', { obj: ancla(fich, [-2.45, 0.5, -2.2]), cls: 'eje' });
    T.etiqueta('positivas', { obj: ancla(fich, [0.3, 0.4, -2.1]) });
    T.etiqueta('negativas', { obj: ancla(fich, [0.3, 0.4, 1.95]) });
    c.fLee = T.etiqueta('', { obj: ancla(fich, [0, 1.8, 0]), cls: 'grande' });
    c.pintaFich = () => {
      const { barras, unos } = c.f;
      c.barP.forEach((o, k) => T.ver(o, k < 5 - barras));
      c.barN.forEach((o, k) => T.ver(o, k < 3 - barras));
      c.unoP.forEach((o, k) => T.ver(o, k < 7 - unos));
      c.unoN.forEach((o, k) => T.ver(o, k < 3 - unos));
      const xs = 5 - barras, xn = 3 - barras, us = 7 - unos, un = 3 - unos;
      const parte = (p, n, l) => (n ? `${p}${l} - ${n}${l}` : `${p}${l}`);
      c.fLee.texto(`$3x^2 + ${parte(xs, xn, 'x')} + ${parte(us, un, '')}$`);
    };

    // --- rectángulo de un producto: cuadrado x por x, una franja de a·x, otra de b·x y la esquina a·b ---
    const rect = nuevo('rect');
    mesa(rect, 10.4, 6);
    const u = 0.42, X = 2.4, o0 = [-2.6, 0, 0.2];   // esquina del rectángulo sobre la mesa
    c.r = { a: 1, b: 1 };
    T.caja({ t: [X, 0.16, X], c: 'a', en: [o0[0] + X / 2, 0.08, o0[2] - X / 2], dentro: rect, redondo: 0.06 });
    T.etiqueta('$x^2$', { obj: ancla(rect, [o0[0] + X / 2, 0.6, o0[2] - X / 2]), cls: 'grande' });
    c.franjaA = T.caja({ t: [1, 0.16, X], c: 'b', dentro: rect, redondo: 0.06 });
    c.franjaB = T.caja({ t: [X, 0.16, 1], c: 'c', dentro: rect, redondo: 0.06 });
    c.esquina = T.caja({ t: [1, 0.16, 1], c: 'd', dentro: rect, redondo: 0.06 });
    c.mA = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.35, o0[2] - X - 0.45], dentro: rect });
    c.mB = T.esfera({ r: 0.2, c: 'blanco', en: [o0[0] - 0.45, 0.35, 0], dentro: rect });
    c.rLee = T.etiqueta('', { obj: ancla(rect, [2.6, 1.6, -0.8]), cls: 'grande' });
    c.rLados = T.etiqueta('', { obj: ancla(rect, [2.6, 0.9, -0.8]) });
    c.pintaRect = () => {
      const { a, b } = c.r, wa = a * u, hb = b * u;
      c.franjaA.scale.x = wa; c.franjaA.position.set(o0[0] + X + wa / 2 + 0.03, 0.08, o0[2] - X / 2);
      c.franjaB.scale.z = hb; c.franjaB.position.set(o0[0] + X / 2, 0.08, o0[2] + hb / 2 + 0.03);
      c.esquina.scale.set(wa, 1, hb); c.esquina.position.set(o0[0] + X + wa / 2 + 0.03, 0.08, o0[2] + hb / 2 + 0.03);
      c.rLee.texto(`área $= x^2 + ${a + b}x + ${a * b}$`);
      c.rLados.texto(`$(x + ${a})(x + ${b})$`);
    };

    // --- el paréntesis: barra de 3·x² (con paréntesis) y barra del error −3·x² (sin paréntesis) ---
    const par = nuevo('par');
    mesa(par);
    T.caja({ t: [8, 0.04, 0.04], c: 'gris', en: [0, 1.6, 0], dentro: par, sombra: false });
    T.etiqueta('0', { obj: ancla(par, [-4.3, 1.6, 0]), cls: 'num' });
    c.barBien = T.caja({ t: [1.2, 1, 1], c: 'c', dentro: par, redondo: 0.1 });
    c.barMal = T.caja({ t: [1.2, 1, 1], c: 'bad', dentro: par, redondo: 0.1, opac: 0.75 });
    c.eBien = T.etiqueta('', { obj: ancla(par, [-1.6, 0.4, 1.2]) });
    c.eMal = T.etiqueta('', { obj: ancla(par, [1.6, 0.4, 1.2]) });
    c.pLee = T.etiqueta('', { obj: ancla(par, [0, 3.9, 0]), cls: 'grande' });
    c.p = { x: 2 };
    c.pintaPar = () => {
      const x = c.p.x, bien = 3 * x * x, mal = -3 * x * x, k = 0.045;
      const hb = Math.max(0.001, bien * k), hm = Math.max(0.001, -mal * k);
      c.barBien.scale.y = hb; c.barBien.position.set(-1.6, 1.6 + hb / 2, 0);
      c.barMal.scale.y = Math.min(1.5, hm); c.barMal.position.set(1.6, 1.6 - Math.min(1.5, hm) / 2, 0);
      const xs = x < 0 ? `(${x})` : String(x);
      c.eBien.texto(`con paréntesis: $3 \\cdot ${xs}^2 = ${bien}$`);
      c.eMal.texto(x < 0 ? `sin paréntesis: $3 \\cdot -${-x}^2 = ${mal}$` : 'sin negativo, no hay trampa');
      T.ver(c.barMal, x < 0);
      c.pLee.texto(`$x = ${x}$`);
    };

    // --- plano del puerto: dos faros (rectas) y una lancha que se lleva con dos mandos ---
    const pla = nuevo('pla');
    mesa(pla, 10.4, 3);
    const sx = x => -3.8 + x * 0.62, sy = y => 0.05 + y * 0.36;
    c.sx = sx; c.sy = sy;
    T.flecha([sx(0), sy(0), 0], [sx(13), sy(0), 0], { c: 'gris', r: 0.025, punta: 0.3, dentro: pla });
    T.flecha([sx(0), sy(0), 0], [sx(0), sy(12.4), 0], { c: 'gris', r: 0.025, punta: 0.3, dentro: pla });
    T.etiqueta('$x$', { obj: ancla(pla, [sx(13.6), sy(0), 0]), cls: 'eje' }); T.etiqueta('$y$', { obj: ancla(pla, [sx(0), sy(13.2), 0]), cls: 'eje' });
    for (let k = 0; k <= 12; k += 2) { T.etiqueta(String(k), { obj: ancla(pla, [sx(k), sy(0) - 0.4, 0]), cls: 'num' }); if (k) T.etiqueta(String(k), { obj: ancla(pla, [-4.55, sy(k), 0]), cls: 'num' }); }
    c.faro1 = T.linea([[sx(0), sy(10), 0], [sx(10), sy(0), 0]], { r: 0.05, c: 'b', dentro: pla });
    c.faro2 = T.linea([[sx(4), sy(0), 0], [sx(12), sy(8), 0]], { r: 0.05, c: 'd', dentro: pla });
    T.etiqueta('$x + y = 10$', { obj: ancla(pla, [sx(1.2), sy(9.6), 0.2]), c: 'b' });
    T.etiqueta('$x - y = 4$', { obj: ancla(pla, [sx(11.5), sy(8.4), 0.2]), c: 'd' });
    c.lancha = T.grupo({ dentro: pla });
    T.caja({ t: [0.5, 0.2, 0.3], c: 'blanco', dentro: c.lancha, redondo: 0.4 });
    T.cono({ r: 0.12, h: 0.3, c: 'a', en: [0, 0.22, 0], dentro: c.lancha });
    c.manX = T.esfera({ r: 0.2, c: 'b', en: [0, sy(0) - 0.05, 0.35], dentro: pla });
    c.manY = T.esfera({ r: 0.2, c: 'd', en: [-4.2, 0, 0.35], dentro: pla });
    c.lLee = T.etiqueta('', { obj: c.lancha, off: [0, 0.6, 0], cls: 'grande' });
    c.l = { x: 2, y: 9 };
    c.pintaPla = () => {
      const { x, y } = c.l, en1 = x + y === 10, en2 = x - y === 4;
      c.lancha.position.set(sx(x), sy(y), 0.15);
      T.brillo(c.faro1, en1, 'b'); T.brillo(c.faro2, en2, 'd');
      c.lLee.texto(`$(${x}, ${y})$ ${en1 && en2 ? '· cumple las dos' : en1 ? '· cumple el faro 1' : en2 ? '· cumple el faro 2' : ''}`);
    };

    // --- dos recibos: 3 cuadros + 2 círculos = 19 y 3 cuadros + 5 círculos = 25 ---
    const rec = nuevo('rec');
    mesa(rec);
    c.circExtra = [];
    [[2, 19, -1.1], [5, 25, 1.1]].forEach(([nc, tot, z], fila) => {
      T.caja({ t: [9, 0.06, 1.5], c: 'blanco', en: [0, 0.03, z], dentro: rec, opac: 0.25 });
      for (let k = 0; k < 3; k++) T.caja({ t: [0.6, 0.6, 0.6], c: 'a', en: [-3.8 + k * 0.8, 0.36, z], dentro: rec });
      for (let k = 0; k < nc; k++) {
        const ci = T.cilindro({ r: 0.3, h: 0.6, c: 'c', en: [-1 + k * 0.8, 0.36, z], dentro: rec });
        if (fila === 1 && k >= 2) c.circExtra.push(ci);
      }
      T.etiqueta(`$= ${tot}$`, { obj: ancla(rec, [3.6, 0.5, z]), cls: 'grande' });
    });
    c.recLee = T.etiqueta('', { obj: ancla(rec, [0, 2.4, 0]), cls: 'grande' });
    c.rc = { ci: 4 };
    c.pintaRec = () => {
      const ci = c.rc.ci, cu = (19 - 2 * ci) / 3;
      c.circExtra.forEach(o => T.brillo(o, true, 'c'));
      c.recLee.texto(`3 círculos de más: $3 \\cdot ${ci} = ${3 * ci}$ · diferencia de los totales: $25 - 19 = 6$ · cada cuadro: $${+cu.toFixed(2)}$`);
    };

    // --- granja: 12 animales; una vaca tiene 4 patas y una gallina 2 ---
    const gra = nuevo('gra');
    mesa(gra);
    c.animales = Array.from({ length: 12 }, (_, k) => {
      const a = T.grupo({ en: [-3.75 + (k % 6) * 1.5, 0, k < 6 ? -1 : 1], dentro: gra });
      const cuerpo = T.caja({ t: [0.9, 0.5, 0.5], c: 'd', en: [0, 0.85, 0], dentro: a, redondo: 0.4 });
      const patas = [[-0.3, -0.15], [-0.3, 0.15], [0.3, -0.15], [0.3, 0.15]].map(([px, pz]) => T.cilindro({ r: 0.06, h: 0.6, c: 'gris', en: [px, 0.3, pz], dentro: a }));
      return { a, cuerpo, patas };
    });
    c.grLee = T.etiqueta('', { obj: ancla(gra, [0, 2.6, 0]), cls: 'grande' });
    c.gr = { v: 0 };
    c.pintaGra = () => {
      const v = c.gr.v;
      c.animales.forEach((an, k) => {
        const vaca = k < v;
        T.color(an.cuerpo, vaca ? 'a1' : 'd');
        an.patas.forEach((p, i) => T.ver(p, vaca || i % 2 === 0));
      });
      c.grLee.texto(`${v} vacas y ${12 - v} gallinas: $4 \\cdot ${v} + 2 \\cdot ${12 - v} = ${4 * v + 2 * (12 - v)}$ patas`);
    };

    // --- montacargas: aguanta 300 kg; cajas de 40 kg ---
    const car = nuevo('car');
    mesa(car);
    [-1.3, 1.3].forEach(x => T.caja({ t: [0.18, 4.2, 0.18], c: 'gris', en: [x, 2.1, -0.9], dentro: car }));
    c.plat = T.grupo({ en: [0, 0.1, 0], dentro: car });
    T.caja({ t: [2.4, 0.14, 1.8], c: 'a', dentro: c.plat, redondo: 0.2 });
    c.cajasC = Array.from({ length: 10 }, (_, k) => T.caja({ t: [0.62, 0.42, 0.62], c: 'c', en: [-0.75 + (k % 3) * 0.75, 0.3 + Math.floor(k / 3) * 0.46, 0], dentro: c.plat }));
    c.foco = T.esfera({ r: 0.2, c: 'ok', en: [0, 4.4, -0.9], dentro: car });
    c.cLee = T.etiqueta('', { obj: ancla(car, [2.8, 3.2, 0]), cls: 'grande' });
    c.cg = { n: 2 };
    c.pintaCar = () => {
      const n = c.cg.n, kg = 40 * n, sube = kg <= 300;
      c.cajasC.forEach((o, k) => T.ver(o, k < n));
      T.color(c.foco, sube ? 'ok' : 'bad');
      T.anima(c.plat, { en: [0, sube && n ? 1.4 : 0.1, 0] }, 600);
      c.cLee.texto(`$40 \\cdot ${n} = ${kg}$ kg · ${sube ? (n ? 'sube' : 'vacío') : 'pita: pasa de 300'}`);
    };

    // --- recta numérica: el 3 y el 5, multiplicados por k ---
    const rn = nuevo('rn');
    mesa(rn, 10.4, 3);
    const rx = v => v * 0.3;
    T.caja({ t: [9.8, 0.06, 0.06], c: 'gris', en: [0, 0.3, 0], dentro: rn, sombra: false });
    for (let v = -15; v <= 15; v += 5) { T.caja({ t: [0.04, 0.3, 0.04], c: 'gris', en: [rx(v), 0.3, 0], dentro: rn, sombra: false }); T.etiqueta(String(v), { obj: ancla(rn, [rx(v), -0.1, 0.4]), cls: 'num' }); }
    c.pt3 = T.esfera({ r: 0.26, c: 'c', dentro: rn, etq: '', etqOff: [0, 0.6, 0] });
    c.pt5 = T.esfera({ r: 0.26, c: 'a', dentro: rn, etq: '', etqOff: [0, 0.6, 0] });
    c.rnLee = T.etiqueta('', { obj: ancla(rn, [0, 2.2, 0]), cls: 'grande' });
    c.rk = { k: 1 };
    c.pintaRn = () => {
      const k = c.rk.k, a = 3 * k, b = 5 * k;
      T.anima(c.pt3, { en: [rx(a), 0.62, -0.3] }, 500); T.anima(c.pt5, { en: [rx(b), 0.62, 0.3] }, 500);
      c.pt3.userData.etq?.texto(String(a)); c.pt5.userData.etq?.texto(String(b));
      const signo = a < b ? '<' : a > b ? '>' : '=';
      c.rnLee.texto(`$3 \\cdot ${k < 0 ? `(${k})` : k} = ${a}$ y $5 \\cdot ${k < 0 ? `(${k})` : k} = ${b}$: $\\;${a} ${signo} ${b}$`);
    };

    // --- ventas: una columna de bloques de 12 mil y la raya de la meta, 150 mil ---
    const ven = nuevo('ven');
    mesa(ven);
    const hv = 0.22;
    c.bloques = Array.from({ length: 15 }, (_, k) => T.caja({ t: [1.4, hv - 0.02, 1.1], c: k % 2 ? 'b' : 'b1', en: [0, 0.01 + hv / 2 + k * hv, 0], dentro: ven, redondo: 0.1 }));
    const ymeta = 150 / 12 * hv;
    T.caja({ t: [4.2, 0.03, 1.8], c: 'd', en: [0, ymeta, 0], dentro: ven, opac: 0.45, sombra: false });
    T.etiqueta('meta: 150 mil', { obj: ancla(ven, [2.9, ymeta, 0]), c: 'd' });
    c.vLee = T.etiqueta('', { obj: ancla(ven, [-3, 2.4, 0]), cls: 'grande' });
    c.vt = { v: 4 };
    c.pintaVen = () => {
      const v = c.vt.v, tot = 12 * v;
      c.bloques.forEach((o, k) => { T.ver(o, k < v); T.color(o, tot >= 150 ? (k % 2 ? 'c' : 'c1') : (k % 2 ? 'b' : 'b1')); });
      c.vLee.texto(`$12 \\cdot ${v} = ${tot}$ mil · ${tot >= 150 ? 'alcanza' : 'no alcanza'}`);
    };

    // muestra un solo montaje (las etiquetas pegadas a sus piezas se esconden con él)
    c.muestra = cual => {
      Object.entries(g).forEach(([k, o]) => T.ver(o, k === cual));
      c.platos.forEach(pl => pl.etq.ver(cual === 'bal'));
    };
    c.pintaBal(); colocaBal(0);
    return c;
  },
  actos: {
    'icf-ma-ecuaciones-1': {
      0: {
        invita: 'Una caja cerrada y 3 pesas a la izquierda; 11 pesas a la derecha. Mueve el mando del peso de la caja hasta que la balanza quede derecha.',
        pon(T, c) {
          c.muestra('bal'); Object.assign(c.b, { n: 1, p: 3, m: 0, q: 11, x: 4 }); c.pintaBal(); T.camara([0, 5, 9.5], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.4, 2] });
          T.arrastra(man, { eje: 'x', de: 1, a: 12, paso: 1, valor: 4, nombre: 'Peso de la caja', texto: v => `${v}`, mapa: v => -4 + v * 0.3, al: v => { c.b.x = v; c.pintaBal(); } });
        },
        meta: { cumple: c => c.b.x === 8, bien: 'La caja guarda 8: con sus 3 pesas da 11, como el otro lado. Quitar 3 de cada lado deja la caja sola: 11 − 3 = 8.', resuelve(c) { c.b.x = 8; c.pintaBal(); } },
      },
      3: {
        invita: 'Cuatro cajas y 3 pesan como dos cajas y 13. Quita lo mismo de los dos platos con los mandos hasta dejar las cajas solas a un lado. Mira si la balanza se tuerce.',
        pon(T, c) {
          c.muestra('bal'); Object.assign(c.b, { n: 4, p: 3, m: 2, q: 13, x: 5 }); c.pintaBal(); T.camara([0, 5, 9.5], [0, 2, 0], 700);
          const quitaC = T.esfera({ r: 0.2, c: 'blanco', en: [-1.4, 0.4, 2] }), quitaP = T.esfera({ r: 0.2, c: 'blanco', en: [1.4, 0.4, 2] });
          let qc = 0, qp = 0;
          const pon = () => { Object.assign(c.b, { n: 4 - qc, m: 2 - qc, p: 3 - qp, q: 13 - qp }); c.pintaBal(); };
          T.arrastra(quitaC, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Cajas quitadas de cada lado', texto: v => `${v}`, mapa: v => -1.9 + v * 0.5, al: v => { qc = v; pon(); } });
          T.arrastra(quitaP, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Pesas quitadas de cada lado', texto: v => `${v}`, mapa: v => 0.9 + v * 0.5, al: v => { qp = v; pon(); } });
        },
        meta: { cumple: c => c.b.m === 0 && c.b.p === 0, bien: 'La balanza nunca se torció: quedaron 2 cajas contra 10 pesas, así que cada caja pesa 5. Lo mismo en los dos lados.', resuelve(c) { Object.assign(c.b, { n: 2, m: 0, p: 0, q: 10 }); c.pintaBal(); } },
      },
      9: {
        invita: 'A la izquierda va el bus, 120 mil, y una caja de 45 mil por cada persona; a la derecha, lo pagado: 525 mil. Mueve el mando de personas hasta que la balanza quede derecha.',
        pon(T, c) {
          c.muestra('bal'); Object.assign(c.b, { n: 2, p: 120, m: 0, q: 525, x: 45 }); c.pintaBal(); T.camara([0, 5, 9.5], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3, 0.4, 2] });
          T.arrastra(man, { eje: 'x', de: 0, a: 12, paso: 1, valor: 2, nombre: 'Personas', texto: v => `${v} · ${45 * v + 120} mil`, mapa: v => -4 + v * 0.3, al: v => { c.b.n = v; c.pintaBal(); } });
        },
        meta: { cumple: c => c.b.n === 9, bien: 'Fueron 9: el bus va suelto y lo de cada persona con la letra. 525 − 120 = 405 y 405 ÷ 45 = 9.', resuelve(c) { c.b.n = 9; c.pintaBal(); } },
      },
    },
    'icf-ma-ecuaciones-2': {
      3: {
        invita: 'Sobre la mesa está 3x² + 5x + 7 − 3x − 3. Mueve los mandos para cancelar barras positivas con negativas y cuadritos con cuadritos, hasta que no quede ninguna negativa.',
        pon(T, c) {
          c.muestra('fich'); c.f.barras = 0; c.f.unos = 0; c.pintaFich(); T.camara([0, 7.5, 6.5], [0, 0, 0], 700);
          const m1 = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.3, 2.2] }), m2 = T.esfera({ r: 0.2, c: 'blanco', en: [3, 0.3, 2.2] });
          T.arrastra(m1, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Parejas de barras canceladas', texto: v => `${v}`, mapa: v => -0.6 + v * 0.45, al: v => { c.f.barras = v; c.pintaFich(); } });
          T.arrastra(m2, { eje: 'x', de: 0, a: 3, paso: 1, valor: 0, nombre: 'Parejas de cuadritos cancelados', texto: v => `${v}`, mapa: v => 2.4 + v * 0.45, al: v => { c.f.unos = v; c.pintaFich(); } });
        },
        meta: { cumple: c => c.f.barras === 3 && c.f.unos === 3, bien: 'Quedan 3x² + 2x + 4. Barras con barras y cuadritos con cuadritos; los x² no tenían con quién juntarse.', resuelve(c) { c.f.barras = 3; c.f.unos = 3; c.pintaFich(); } },
      },
      5: {
        invita: 'Este rectángulo tiene un cuadrado x² y dos franjas. Arrastra las dos franjas hasta que su área total sea x² + 7x + 10.',
        pon(T, c) {
          c.muestra('rect'); c.r.a = 1; c.r.b = 1; c.pintaRect(); T.camara([0, 8.5, 6.5], [0, 0, 0], 700);
          T.arrastra(c.mA, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Ancho de la franja', texto: v => `${v}`, mapa: v => -0.2 + v * 0.42, al: v => { c.r.a = v; c.pintaRect(); } });
          T.arrastra(c.mB, { eje: 'z', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Alto de la otra franja', texto: v => `${v}`, mapa: v => 0.23 + v * 0.42, al: v => { c.r.b = v; c.pintaRect(); } });
        },
        meta: { cumple: c => c.r.a + c.r.b === 7 && c.r.a * c.r.b === 10, bien: 'Es (x + 5)(x + 2): las dos franjas juntas dan 7x y la esquina 5 · 2 = 10.', resuelve(c) { c.r.a = 5; c.r.b = 2; c.pintaRect(); } },
      },
      9: {
        invita: 'Dos barras: 3x² calculado con paréntesis y la cuenta de quien lo olvida. Mueve x hasta −2 y compara las dos barras.',
        pon(T, c) {
          c.muestra('par'); c.p.x = 2; c.pintaPar(); T.camara([0, 4, 9.5], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.4, 1.8] });
          T.arrastra(man, { eje: 'x', de: -4, a: 4, paso: 1, valor: 2, nombre: 'Valor de x', texto: v => `${v}`, mapa: v => v * 0.6, al: v => { c.p.x = v; c.pintaPar(); } });
        },
        meta: { cumple: c => c.p.x === -2, bien: 'Con paréntesis, (−2)² = 4 y por 3 da 12. Sin paréntesis saldría −12: el signo se perdió.', resuelve(c) { c.p.x = -2; c.pintaPar(); } },
      },
    },
    'icf-ma-ecuaciones-3': {
      0: {
        invita: 'Cada faro alumbra las lanchas que cumplen su pista. Lleva la lancha con los dos mandos hasta el único punto que alumbran los dos faros.',
        pon(T, c) {
          c.muestra('pla'); c.l.x = 2; c.l.y = 9; c.pintaPla(); T.camara([0, 2.6, 10.5], [0, 2.2, 0], 700);
          T.arrastra(c.manX, { eje: 'x', de: 0, a: 12, paso: 1, valor: 2, nombre: 'x de la lancha', texto: v => `${v}`, mapa: c.sx, al: v => { c.l.x = v; c.pintaPla(); } });
          T.arrastra(c.manY, { eje: 'y', de: 0, a: 12, paso: 1, valor: 9, nombre: 'y de la lancha', texto: v => `${v}`, mapa: c.sy, al: v => { c.l.y = v; c.pintaPla(); } });
        },
        meta: { cumple: c => c.l.x === 7 && c.l.y === 3, bien: 'En (7, 3) se cruzan las dos rectas: 7 + 3 = 10 y 7 − 3 = 4. Esa pareja es la solución del sistema.', resuelve(c) { c.l.x = 7; c.l.y = 3; c.pintaPla(); } },
      },
      3: {
        invita: 'Dos recibos: el de abajo tiene los mismos 3 cuadros y 3 círculos más. Mueve el precio del círculo hasta que esos 3 círculos expliquen la diferencia de los totales.',
        pon(T, c) {
          c.muestra('rec'); c.rc.ci = 4; c.pintaRec(); T.camara([0, 6, 8], [0, 0.4, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.3, 2.2] });
          T.arrastra(man, { eje: 'x', de: 1, a: 6, paso: 1, valor: 4, nombre: 'Precio del círculo', texto: v => `${v}`, mapa: v => -2 + v * 0.6, al: v => { c.rc.ci = v; c.pintaRec(); } });
        },
        meta: { cumple: c => c.rc.ci === 2, bien: 'Los cuadros se repiten y no cuentan: 3 círculos valen 6, así que cada uno vale 2. Entonces 3 cuadros valen 15: 5 cada uno.', resuelve(c) { c.rc.ci = 2; c.pintaRec(); } },
      },
      5: {
        invita: 'En la granja hay 12 animales y deben sumar 34 patas. Mueve el mando para cambiar gallinas por vacas y mira cuánto sube la cuenta con cada cambio.',
        pon(T, c) {
          c.muestra('gra'); c.gr.v = 0; c.pintaGra(); T.camara([0, 6, 8.5], [0, 0.6, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-3.75, 0.3, 2.2] });
          T.arrastra(man, { eje: 'x', de: 0, a: 12, paso: 1, valor: 0, nombre: 'Vacas', texto: v => `${v}`, mapa: v => -3.75 + v * 0.625, al: v => { c.gr.v = v; c.pintaGra(); } });
        },
        meta: { cumple: c => 4 * c.gr.v + 2 * (12 - c.gr.v) === 34, bien: 'Todas gallinas dan 24 patas; faltan 10 y cada vaca suma 2: son 5 vacas y 7 gallinas.', resuelve(c) { c.gr.v = 5; c.pintaGra(); } },
      },
    },
    'icf-ma-ecuaciones-4': {
      1: {
        invita: 'El montacargas de Julián aguanta 300 kg y cada caja pesa 40. Sube cajas con el mando y busca la mayor cantidad con la que todavía sube.',
        pon(T, c) {
          c.muestra('car'); c.cg.n = 2; c.pintaCar(); T.camara([3, 5, 9], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-2.5, 0.3, 2] });
          T.arrastra(man, { eje: 'x', de: 0, a: 10, paso: 1, valor: 2, nombre: 'Cajas', texto: v => `${v} · ${40 * v} kg`, mapa: v => -3.5 + v * 0.5, al: v => { c.cg.n = v; c.pintaCar(); } });
        },
        meta: { cumple: c => c.cg.n === 7, bien: 'Con 7 cajas son 280 kg y sube; con 8 serían 320 y pita. No hay una sola respuesta: cualquier cantidad hasta 7 sirve.', resuelve(c) { c.cg.n = 7; c.pintaCar(); } },
      },
      5: {
        invita: 'En la recta están 3 y 5, multiplicados por k. Mueve k y mira qué pasa con el orden de los dos puntos cuando k cruza el cero.',
        pon(T, c) {
          c.muestra('rn'); c.rk.k = 1; c.pintaRn(); T.camara([0, 4.5, 8.5], [0, 0.6, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, 0.3, 1.2] });
          T.arrastra(man, { eje: 'x', de: -3, a: 3, paso: 1, valor: 1, nombre: 'k', texto: v => `${v}`, mapa: v => v * 0.8, al: v => { c.rk.k = v; c.pintaRn(); } });
        },
        meta: { cumple: c => c.rk.k < 0, bien: 'Con un negativo los dos pasan al otro lado del cero y el orden se voltea: −3 > −5. Por eso el signo se voltea al multiplicar o dividir por un negativo.', resuelve(c) { c.rk.k = -1; c.pintaRn(); } },
      },
      9: {
        invita: 'Cada venta deja 12 mil y la meta es de al menos 150 mil. Sube ventas con el mando hasta la menor cantidad que alcanza la raya.',
        pon(T, c) {
          c.muestra('ven'); c.vt.v = 4; c.pintaVen(); T.camara([3.5, 3.5, 8], [0, 1.6, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-2.5, 0.3, 1.6] });
          T.arrastra(man, { eje: 'x', de: 0, a: 15, paso: 1, valor: 4, nombre: 'Ventas', texto: v => `${v}`, mapa: v => -4 + v * 0.3, al: v => { c.vt.v = v; c.pintaVen(); } });
        },
        meta: { cumple: c => c.vt.v === 13, bien: '150 ÷ 12 da 12.5, pero 12 ventas dejan 144 y no alcanzan. Con «al menos» se redondea hacia arriba: 13 ventas.', resuelve(c) { c.vt.v = 13; c.pintaVen(); } },
      },
    },
  },
};
