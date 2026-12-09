// Maqueta 3D del mundo «Las Cuentas» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre la misma
// mesa: bloques de base diez (placas de cien, barras de diez y cubitos), una recta para redondear, filas de puntos, un
// rectángulo que se corta, dulces que se reparten en bolsas, baldosas en filas, dos conejos que saltan y dos varillas que se
// cortan en trozos. Cada acto muestra solo uno (c.muestra).
TRES.escenas['icf-ma-cuentas'] = {
  titulo: 'Bloques, filas, bolsas y varillas en 3D: arrastra para girar, toca y mueve los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.4, 0.3, 6.4], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
    const c = { C: 0, D: 0, U: 2, cambios: 0, eleg: 0, filas: 3, cols: 6, corte: 12, r: 0, w: 3, sa: 0, sb: 0, trozo: 1 };
    const ancla = (g, en) => T.grupo({ en, dentro: g });
    const riel = (g, z) => { T.caja({ t: [8.6, 0.08, 0.14], c: 'gris', en: [0, 0.06, z], dentro: g, sombra: false }); return T.esfera({ r: 0.22, c: 'blanco', en: [-4, 0.26, z], dentro: g }); };
    const enRiel = (v, de, a) => -4 + 8 * (v - de) / (a - de);

    // --- bloques de base diez: tres bandejas (centenas, decenas, unidades) ---
    const blo = c.blo = T.grupo();
    const s = 0.22;
    const bandeja = (x, w) => T.caja({ t: [w, 0.08, 3.2], c: 'n1', en: [x, 0.04, -0.4], dentro: blo, sombra: false });
    bandeja(-3, 2.8); bandeja(0.05, 2.8);
    const uG = c.uG = T.grupo({ dentro: blo });
    T.caja({ t: [2.2, 0.08, 3.2], c: 'n1', en: [3.1, 0.04, -0.4], dentro: uG, sombra: false });
    c.placas = Array.from({ length: 9 }, (_, i) => T.caja({ t: [10 * s, s, 10 * s], c: 'a', en: [-3, 0.2 + i * 0.26, -0.4], dentro: blo, redondo: 0.1 }));
    c.barras = Array.from({ length: 9 }, (_, i) => T.caja({ t: [s, s, 10 * s], c: 'b', en: [-1.03 + i * 0.27, 0.2, -0.4], dentro: blo, redondo: 0.3 }));
    c.cubos = Array.from({ length: 34 }, (_, i) => T.caja({ t: [s, s, s], c: 'd', en: [2.35 + (i % 6) * 0.29, 0.2, -1.75 + Math.floor(i / 6) * 0.29], dentro: uG, redondo: 0.25 }));
    c.etqCol = [-3, 0.05, 3.1].map(x => T.etiqueta('', { obj: ancla(blo, [x, 0.2, 1.75]), cls: 'num' }));
    c.etqN = T.etiqueta('', { obj: ancla(blo, [0, 3.1, -0.4]), cls: 'grande' });
    c.rb1 = riel(blo, 2.25); c.rb2 = riel(blo, 2.85);
    T.toca(uG, () => {
      if (c.modo !== 'cambia') return;
      if (c.U >= 10) { c.U -= 10; c.D += 1; c.cambios++; T.dice('Diez sueltos se cambian por una barra de diez.'); }
      else T.dice('Ya hay menos de diez sueltos: no alcanza para otra barra.');
      c.pinta();
    });

    // --- recta para redondear: de 300 a 400 ---
    const red = c.red = T.grupo();
    const R = v => -4 + (v - 300) * 0.08;
    T.caja({ t: [8.4, 0.12, 0.5], c: 'n1', en: [0, 0.06, 0], dentro: red });
    for (let v = 300; v <= 400; v += 10) T.caja({ t: [0.04, 0.2, v % 50 ? 0.4 : 0.7], c: v === 350 ? 'c' : 'blanco', en: [R(v), 0.14, 0], dentro: red, sombra: false });
    T.etiqueta('350', { obj: ancla(red, [R(350), 0.2, 0.8]), cls: 'num' });
    c.fichaR = T.cilindro({ r: 0.2, h: 0.3, c: 'd', en: [R(368), 0.3, 0], dentro: red });
    T.etiqueta('368', { obj: c.fichaR, off: [0, 0.5, 0], cls: 'grande' });
    c.banderas = [300, 400].map(v => {
      const g = T.grupo({ en: [R(v), 0, -0.6], dentro: red });
      T.cilindro({ r: 0.04, h: 1.8, c: 'gris', en: [0, 0.9, 0], dentro: g });
      g.userData.tela = T.caja({ t: [0.8, 0.5, 0.05], c: 'a', en: [0.42, 1.5, 0], dentro: g });
      T.etiqueta(String(v), { obj: g, off: [0, 2.1, 0], cls: 'grande' });
      T.toca(g, () => { if (c.modo !== 'redondea') return; c.eleg = v; c.pinta(); T.dice(v === 400 ? 'De 368 a 400 faltan 32; a 300 hay 68.' : 'De 300 a 368 hay 68 pasos, y hasta 400 solo 32.'); });
      return g;
    });
    c.tramos = [T.caja({ t: [1, 0.1, 0.2], c: 'b', en: [0, 0.4, 0.5], dentro: red }), T.caja({ t: [1, 0.1, 0.2], c: 'c', en: [0, 0.4, 0.5], dentro: red })];
    c.etqRd = T.etiqueta('', { obj: ancla(red, [0, 2.8, -0.6]), cls: 'grande' });

    // --- filas de puntos (hasta 6 filas de 9) ---
    const pun = c.pun = T.grupo();
    c.puntos = Array.from({ length: 54 }, () => T.esfera({ r: 0.17, c: 'b', dentro: pun }));
    c.rp1 = riel(pun, 1.9); c.rp2 = riel(pun, 2.7);
    c.etqP = T.etiqueta('', { obj: ancla(pun, [0, 2.4, -1.2]), cls: 'grande' });

    // --- rectángulo de 6 filas por 24 columnas, con una cuchilla ---
    const rec = c.rec = T.grupo();
    const q = 0.3, X0 = -3.6;
    c.recA = T.caja({ t: [1, 0.2, 6 * q], c: 'a', en: [0, 0.1, -0.4], dentro: rec, redondo: 0.05 });
    c.recB = T.caja({ t: [1, 0.2, 6 * q], c: 'c', en: [0, 0.1, -0.4], dentro: rec, redondo: 0.05 });
    for (let k = 1; k < 24; k++) T.caja({ t: [0.02, 0.22, 6 * q], c: 'n', en: [X0 + k * q, 0.12, -0.4], dentro: rec, sombra: false });
    for (let k = 1; k < 6; k++) T.caja({ t: [24 * q, 0.22, 0.02], c: 'n', en: [0, 0.12, -0.4 - 3 * q + k * q], dentro: rec, sombra: false });
    c.cuchilla = T.caja({ t: [0.08, 0.6, 6 * q + 0.8], c: 'blanco', en: [0, 0.32, -0.4], dentro: rec });
    c.etqA = T.etiqueta('', { obj: c.recA, off: [0, 0.6, -1.4], cls: 'grande' });
    c.etqB = T.etiqueta('', { obj: c.recB, off: [0, 0.6, -1.4], cls: 'grande' });
    c.etqRec = T.etiqueta('', { obj: ancla(rec, [0, 0.3, 1.6]), cls: 'grande' });

    // --- 23 dulces y 4 bolsas ---
    const bol = c.bol = T.grupo();
    c.bolsas = [-3.3, -1.1, 1.1, 3.3].map(x => T.cilindro({ r: 0.75, r2: 0.6, h: 0.5, c: 'n1', en: [x, 0.25, -1.2], dentro: bol, opac: 0.7 }));
    c.dulces = Array.from({ length: 23 }, () => T.esfera({ r: 0.14, c: 'd', dentro: bol }));
    T.caja({ t: [2.4, 0.06, 1.2], c: 'gris', en: [0, 0.03, 1.0], dentro: bol, sombra: false });
    c.rr = riel(bol, 2.4);
    c.etqBol = T.etiqueta('', { obj: ancla(bol, [0, 2.2, -1.2]), cls: 'grande' });

    // --- 28 baldosas en filas de un ancho ---
    const bal = c.bal = T.grupo();
    c.baldosas = Array.from({ length: 28 }, () => T.caja({ t: [0.32, 0.1, 0.32], c: 'b', dentro: bal, redondo: 0.2 }));
    c.rw = riel(bal, 2.7);
    c.etqW = T.etiqueta('', { obj: ancla(bal, [3.4, 1.2, -1.2]), cls: 'grande' });

    // --- dos conejos que saltan de 4 en 4 y de 10 en 10 (recta de 0 a 40) ---
    const con = c.con = T.grupo();
    const K = v => -4 + v * 0.2;
    [-0.7, 0.7].forEach(z => T.caja({ t: [8.4, 0.08, 0.5], c: 'n1', en: [0, 0.04, z], dentro: con, sombra: false }));
    for (let v = 0; v <= 40; v += 2) T.caja({ t: [0.03, 0.12, 2], c: v % 10 ? 'gris' : 'blanco', en: [K(v), 0.08, 0], dentro: con, sombra: false });
    [0, 20, 40].forEach(v => T.etiqueta(String(v), { obj: ancla(con, [K(v), 0.1, 1.4]), cls: 'num' }));
    const conejo = (z, col) => {
      const g = T.grupo({ en: [K(0), 0, z], dentro: con });
      T.esfera({ r: 0.26, c: col, en: [0, 0.3, 0], dentro: g });
      T.esfera({ r: 0.16, c: col, en: [0.18, 0.55, 0], dentro: g });
      [-0.06, 0.06].forEach(dz => T.cilindro({ r: 0.04, h: 0.32, c: col, en: [0.18, 0.82, dz], dentro: g }));
      return g;
    };
    c.conA = conejo(-0.7, 'b'); c.conB = conejo(0.7, 'c');
    c.etqKa = T.etiqueta('', { obj: c.conA, off: [0, 1.25, 0], cls: 'num' });
    c.etqKb = T.etiqueta('', { obj: c.conB, off: [0, 1.25, 0], cls: 'num' });
    c.arcos = [];
    c.rk1 = riel(con, 1.9); c.rk2 = riel(con, 2.7);
    const arco = (a, b, z, col) => {
      const pts = [];
      for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push([K(a) + (K(b) - K(a)) * t, 0.12 + Math.sin(Math.PI * t) * 0.5, z]); }
      c.arcos.push(T.tubo(pts, { r: 0.03, c: col, dentro: con, tension: 0.5 }));
    };

    // --- dos varillas: 18 y 24 cm (0.3 por cm) ---
    const var_ = c.var = T.grupo();
    const V = 0.3;
    c.varillas = [18, 24].map((L, j) => ({ L, z: j ? 0.4 : -0.8, trozos: Array.from({ length: 24 }, () => T.caja({ t: [1, 0.22, 0.3], c: j ? 'c' : 'b', dentro: var_, redondo: 0.2 })), sobra: T.caja({ t: [1, 0.22, 0.3], c: 'd', dentro: var_, redondo: 0.2 }) }));
    c.varillas.forEach(v => T.etiqueta(`${v.L} cm`, { obj: ancla(var_, [-4.6, 0.3, v.z]), cls: 'num' }));
    c.rv = riel(var_, 2.2);
    c.etqV = T.etiqueta('', { obj: ancla(var_, [0, 1.9, -0.6]), cls: 'grande' });

    function pinta() {
      // bloques
      c.placas.forEach((o, i) => T.ver(o, i < c.C));
      c.barras.forEach((o, i) => T.ver(o, i < c.D));
      c.cubos.forEach((o, i) => T.ver(o, i < c.U));
      c.etqCol[0].texto(`centenas: ${c.C}`); c.etqCol[1].texto(`decenas: ${c.D}`); c.etqCol[2].texto(`unidades: ${c.U}`);
      const n = 100 * c.C + 10 * c.D + c.U;
      c.etqN.texto(c.U > 9 || c.D > 9 ? `$${10 * c.D} + ${c.U} = ${n}$` : `$${n}$`);
      // redondear
      c.banderas.forEach(g => T.color(g.userData.tela, g === c.banderas[c.eleg === 400 ? 1 : 0] && c.eleg ? 'd' : 'a'));
      const pon = (o, a, b) => { o.scale.x = Math.max(0.01, R(b) - R(a)); o.position.x = (R(a) + R(b)) / 2; };
      pon(c.tramos[0], 300, 368); pon(c.tramos[1], 368, 400);
      c.tramos.forEach(o => T.ver(o, !!c.eleg));
      c.etqRd.texto(c.eleg ? `$368 \\approx ${c.eleg}$` : '¿300 o 400?');
      // puntos
      c.puntos.forEach((o, i) => {
        const f = Math.floor(i / 9), k = i % 9, hay = f < c.filas && k < c.cols;
        T.ver(o, hay); if (hay) o.position.set((k - (c.cols - 1) / 2) * 0.55, 0.2, -1.6 + (f - (c.filas - 1) / 2) * 0.55);
      });
      c.etqP.texto(`$${c.filas} \\cdot ${c.cols} = ${c.filas * c.cols}$`);
      // rectángulo
      c.recA.scale.x = c.corte * q; c.recA.position.x = X0 + c.corte * q / 2;
      c.recB.scale.x = (24 - c.corte) * q; c.recB.position.x = X0 + (24 + c.corte) * q / 2;
      c.cuchilla.position.x = X0 + c.corte * q;
      c.etqA.texto(`$6 \\cdot ${c.corte} = ${6 * c.corte}$`); c.etqB.texto(`$6 \\cdot ${24 - c.corte} = ${6 * (24 - c.corte)}$`);
      c.etqRec.texto(`$${6 * c.corte} + ${6 * (24 - c.corte)} = 144$`);
      // dulces
      const r = Math.min(c.r, 5);
      c.dulces.forEach((o, i) => {
        if (i < 4 * r) { const b = i % 4, k = Math.floor(i / 4); o.position.set(c.bolsas[b].position.x + ((k % 3) - 1) * 0.3, 0.62 + Math.floor(k / 3) * 0.26, -1.2 + (k % 2 ? 0.15 : -0.15)); }
        else { const k = i - 4 * r; o.position.set(-1 + (k % 7) * 0.32, 0.2 + Math.floor(k / 21) * 0.26, 0.7 + (Math.floor(k / 7) % 3) * 0.3); }
      });
      c.etqBol.texto(c.r > 5 ? 'quedan 3: no alcanza otra ronda' : `$4 \\cdot ${r} = ${4 * r}$ · quedan ${23 - 4 * r}`);
      // baldosas
      const sob = 28 % c.w;
      c.baldosas.forEach((o, i) => {
        const f = Math.floor(i / c.w), k = i % c.w;
        o.position.set(-2.4 + (k - (c.w - 1) / 2) * 0.36, 0.08, -2.7 + f * 0.36);
        T.color(o, i >= 28 - sob ? 'd' : 'b');
      });
      c.etqW.texto(sob ? `filas de ${c.w}: sobran ${sob}` : `$28 = ${c.w} \\cdot ${28 / c.w}$`);
      // conejos
      c.arcos.forEach(o => T.quita(o)); c.arcos = [];
      for (let i = 0; i < c.sa; i++) arco(4 * i, 4 * i + 4, -0.7, 'b');
      for (let i = 0; i < c.sb; i++) arco(10 * i, 10 * i + 10, 0.7, 'c');
      c.conA.position.x = K(4 * c.sa); c.conB.position.x = K(10 * c.sb);
      c.etqKa.texto(String(4 * c.sa)); c.etqKb.texto(String(10 * c.sb));
      // varillas
      c.varillas.forEach(v => {
        const m = Math.floor(v.L / c.trozo), resto = v.L - m * c.trozo;
        v.trozos.forEach((o, i) => { T.ver(o, i < m); if (i < m) { o.scale.x = c.trozo * V - 0.06; o.position.set(-4.2 + (i + 0.5) * c.trozo * V, 0.15, v.z); } });
        T.ver(v.sobra, resto > 0);
        if (resto) { v.sobra.scale.x = resto * V - 0.06; v.sobra.position.set(-4.2 + (m * c.trozo + resto / 2) * V, 0.15, v.z); }
      });
      const s18 = 18 % c.trozo, s24 = 24 % c.trozo;
      c.etqV.texto(!s18 && !s24 ? `trozos de ${c.trozo}: no sobra nada` : `trozos de ${c.trozo}: sobran ${s18} y ${s24}`);
    }
    c.pinta = pinta;
    const todos = ['blo', 'red', 'pun', 'rec', 'bol', 'bal', 'con', 'var'];
    c.muestra = cual => todos.forEach(k => T.ver(c[k], k === cual));
    c.riel = enRiel;
    pinta();
    return c;
  },
  actos: {
    'icf-ma-cuentas-1': {
      4: {
        invita: 'Arma el número 352 con bloques: mueve los mandos de las placas de cien y de las barras de diez. Los 2 cubitos sueltos ya están puestos.',
        pon(T, c) {
          c.muestra('blo'); c.modo = 'arma'; c.C = 0; c.D = 0; c.U = 2; c.pinta(); T.camara([0, 7, 7.5], [0, 0.6, 0], 700);
          T.arrastra(c.rb1, { eje: 'x', de: 0, a: 9, paso: 1, valor: 0, nombre: 'Placas de cien', texto: v => `${v} placas`, mapa: v => c.riel(v, 0, 9), al: v => { c.C = v; c.pinta(); } });
          T.arrastra(c.rb2, { eje: 'x', de: 0, a: 9, paso: 1, valor: 0, nombre: 'Barras de diez', texto: v => `${v} barras`, mapa: v => c.riel(v, 0, 9), al: v => { c.D = v; c.pinta(); } });
        },
        meta: { cumple: c => c.C === 3 && c.D === 5, bien: 'Tres placas de cien, cinco barras de diez y dos sueltos: 300 + 50 + 2 = 352. Cada cifra vale según su lugar.', resuelve(c) { c.C = 3; c.D = 5; c.pinta(); } },
      },
      8: {
        invita: 'Con estos bloques se lee 48. Mueve los mandos para tener 4 centenas y 8 unidades, sin ninguna decena, y mira qué cifra queda en el medio.',
        pon(T, c) {
          c.muestra('blo'); c.modo = 'arma'; c.C = 0; c.D = 4; c.U = 8; c.pinta(); T.camara([0, 7, 7.5], [0, 0.6, 0], 700);
          T.arrastra(c.rb1, { eje: 'x', de: 0, a: 9, paso: 1, valor: 0, nombre: 'Placas de cien', texto: v => `${v} placas`, mapa: v => c.riel(v, 0, 9), al: v => { c.C = v; c.pinta(); } });
          T.arrastra(c.rb2, { eje: 'x', de: 0, a: 9, paso: 1, valor: 4, nombre: 'Barras de diez', texto: v => `${v} barras`, mapa: v => c.riel(v, 0, 9), al: v => { c.D = v; c.pinta(); } });
        },
        meta: { cumple: c => c.C === 4 && c.D === 0, bien: 'Cuatrocientos ocho: el 0 guarda el puesto de las decenas vacías. Sin él, el 4 caería a las decenas y quedaría 48.', resuelve(c) { c.C = 4; c.D = 0; c.pinta(); } },
      },
      18: {
        invita: 'La ficha está en 368. Toca la bandera de la centena que le queda más cerca, la de 300 o la de 400, y mira los dos tramos.',
        pon(T, c) { c.muestra('red'); c.modo = 'redondea'; c.eleg = 0; c.pinta(); T.camara([0, 5.5, 8], [0, 0.8, 0], 700); },
        meta: { cumple: c => c.eleg === 400, bien: '368 queda a 68 de 300 y a 32 de 400: redondeado a la centena es 400. Si cayera justo en 350, por acuerdo se sube.', resuelve(c) { c.eleg = 400; c.pinta(); } },
      },
      22: {
        invita: 'Hay 5 barras de diez y 34 cubitos sueltos: demasiados. Toca el montón de sueltos para cambiar diez de ellos por una barra, hasta que ninguna columna pase de 9.',
        pon(T, c) { c.muestra('blo'); c.modo = 'cambia'; c.C = 0; c.D = 5; c.U = 34; c.cambios = 0; c.pinta(); T.camara([1.5, 7, 7], [1, 0.5, -0.3], 700); },
        meta: { cumple: c => c.U < 10, bien: 'Quedan 8 barras y 4 sueltos: 84, la misma cantidad que 50 + 34. Cambiar de a diez no cambia cuánto hay: solo lo escribe bien.', resuelve(c) { c.D = 8; c.U = 4; c.cambios = 3; c.pinta(); } },
      },
    },
    'icf-ma-cuentas-2': {
      11: {
        invita: 'Aquí hay 3 filas de 6 puntos. Mueve los mandos para acomodar los mismos puntos en 6 filas iguales y compara los dos totales.',
        pon(T, c) {
          c.muestra('pun'); c.filas = 3; c.cols = 6; c.pinta(); T.camara([0, 7.5, 7], [0, 0.2, -0.4], 700);
          T.arrastra(c.rp1, { eje: 'x', de: 1, a: 6, paso: 1, valor: 3, nombre: 'Filas', texto: v => `${v} filas`, mapa: v => c.riel(v, 1, 6), al: v => { c.filas = v; c.pinta(); } });
          T.arrastra(c.rp2, { eje: 'x', de: 1, a: 9, paso: 1, valor: 6, nombre: 'Puntos por fila', texto: v => `${v} por fila`, mapa: v => c.riel(v, 1, 9), al: v => { c.cols = v; c.pinta(); } });
        },
        meta: { cumple: c => c.filas === 6 && c.cols === 3, bien: 'Seis filas de 3 son los mismos 18 puntos: 3 · 6 = 6 · 3. El orden de los factores no cambia el producto.', resuelve(c) { c.filas = 6; c.cols = 3; c.pinta(); } },
      },
      15: {
        invita: 'Este rectángulo tiene 6 filas de 24 cuadritos. Arrastra la cuchilla blanca para separar las decenas de las unidades del 24 y lee las dos cuentas.',
        pon(T, c) {
          c.muestra('rec'); c.corte = 12; c.pinta(); T.camara([0, 7, 6.5], [0, 0, -0.2], 700);
          T.arrastra(c.cuchilla, { eje: 'x', de: 1, a: 23, paso: 1, valor: 12, nombre: 'Dónde cortar', texto: v => `${v} y ${24 - v}`, mapa: v => -3.6 + v * 0.3, al: v => { c.corte = v; c.pinta(); } });
        },
        meta: { cumple: c => c.corte === 20 || c.corte === 4, bien: 'El 24 se parte en 20 y 4: 6 · 20 = 120 y 6 · 4 = 24. Juntos, 120 + 24 = 144. Cada pedazo sale de una tabla.', resuelve(c) { c.corte = 20; c.pinta(); } },
      },
      19: {
        invita: 'Hay 23 dulces para 4 bolsas iguales. Mueve el mando para repartir ronda por ronda, un dulce a cada bolsa, hasta que ya no alcance para otra.',
        pon(T, c) {
          c.muestra('bol'); c.r = 0; c.pinta(); T.camara([0, 7, 7], [0, 0.4, -0.2], 700);
          T.arrastra(c.rr, { eje: 'x', de: 0, a: 6, paso: 1, valor: 0, nombre: 'Rondas', texto: v => `${v} rondas`, mapa: v => c.riel(v, 0, 6), al: v => { c.r = v; c.pinta(); } });
        },
        meta: { cumple: c => c.r === 5, bien: 'Cinco rondas: 4 · 5 = 20 repartidos y sobran 3, menos que las 4 bolsas. Así 23 = 4 · 5 + 3: cociente 5 y residuo 3.', resuelve(c) { c.r = 5; c.pinta(); } },
      },
    },
    'icf-ma-cuentas-3': {
      8: {
        invita: 'Acomoda las 28 baldosas en filas iguales: mueve el mando del ancho de la fila y busca un ancho, aparte de 1 y 2, en el que no sobre ninguna.',
        pon(T, c) {
          c.muestra('bal'); c.w = 3; c.pinta(); T.camara([0, 8.5, 6], [-0.8, 0, -0.6], 700);
          T.arrastra(c.rw, { eje: 'x', de: 2, a: 14, paso: 1, valor: 3, nombre: 'Baldosas por fila', texto: v => `${v} por fila`, mapa: v => c.riel(v, 2, 14), al: v => { c.w = v; c.pinta(); } });
        },
        meta: { cumple: c => c.w > 2 && 28 % c.w === 0, bien: 'Sin sobrantes: 28 = 4 · 7. Cada rectángulo que sirve da dos divisores a la vez; los de 28 son 1, 2, 4, 7, 14 y 28.', resuelve(c) { c.w = 4; c.pinta(); } },
      },
      10: {
        invita: 'Dos conejos salen del 0: uno salta de 4 en 4 y el otro de 10 en 10. Mueve los mandos de sus saltos y busca el primer número donde caen los dos.',
        pon(T, c) {
          c.muestra('con'); c.sa = 0; c.sb = 0; c.pinta(); T.camara([0, 6, 7.5], [0, 0.4, 0.2], 700);
          T.arrastra(c.rk1, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Saltos de 4', texto: v => `${v} saltos`, mapa: v => c.riel(v, 0, 10), al: v => { c.sa = v; c.pinta(); } });
          T.arrastra(c.rk2, { eje: 'x', de: 0, a: 4, paso: 1, valor: 0, nombre: 'Saltos de 10', texto: v => `${v} saltos`, mapa: v => c.riel(v, 0, 4), al: v => { c.sb = v; c.pinta(); } });
        },
        meta: { cumple: c => 4 * c.sa === 20 && 10 * c.sb === 20, bien: 'Coinciden primero en el 20: uno dio 5 saltos y el otro 2. El 20 es el primer múltiplo común de 4 y 10, su mcm.', resuelve(c) { c.sa = 5; c.sb = 2; c.pinta(); } },
      },
      22: {
        invita: 'Hay varillas de 18 y de 24 cm. Mueve el mando del largo del trozo y busca el trozo más largo que corta las dos sin que sobre nada.',
        pon(T, c) {
          c.muestra('var'); c.trozo = 1; c.pinta(); T.camara([0, 6.5, 7.5], [0, 0.2, -0.2], 700);
          T.arrastra(c.rv, { eje: 'x', de: 1, a: 9, paso: 1, valor: 1, nombre: 'Largo del trozo', texto: v => `${v} cm`, mapa: v => c.riel(v, 1, 9), al: v => { c.trozo = v; c.pinta(); } });
        },
        meta: { cumple: c => c.trozo === 6, bien: 'Con trozos de 6 cm no sobra en ninguna: 18 = 6 · 3 y 24 = 6 · 4. Con 8 sobran 2 en la de 18. El 6 es el máximo común divisor.', resuelve(c) { c.trozo = 6; c.pinta(); } },
      },
    },
  },
};
