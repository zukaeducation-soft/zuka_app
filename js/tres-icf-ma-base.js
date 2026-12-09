// Maqueta 3D del mundo «Bases de Matemáticas» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Varios montajes
// sobre la misma mesa: una recta de enteros con su ficha, barras de fracciones, láminas, una barra de dinero, la placa de cien
// casillas, las cifras que corren con el punto, la columna de un precio, la máquina del parqueadero y una balanza. Cada acto
// muestra solo uno de ellos (c.muestra).
TRES.escenas['icf-ma-base'] = {
  titulo: 'Recta, barras, cuadrícula y balanza en 3D: arrastra para girar y mueve las fichas y los mandos',
  camara: { en: [0, 7.5, 9], mira: [0, 0.4, 0] },
  orbita: { thMax: 1.2, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    T.caja({ t: [10.4, 0.3, 6.4], c: 'n', en: [0, -0.15, 0], redondo: 0.06, rugoso: 0.9 });
    const c = { modo: 'pon', pos: 3, ini: 2, s: 0, b: 0, v: 1, d: 1, k: 0, d2: 2, k2: 0, n: 0, g: 0, casillas: 0, e: 0, p: 0, h: 1, qa: 0, qb: 0, w: 5, bal: 'quita' };
    const num = v => (v < 0 ? '−' + -v : String(v));            // número con el signo menos tipográfico
    const sg = v => (v < 0 ? `(${v})` : `${v}`);                 // entre paréntesis si es negativo (TeX)
    const ancla = (g, en) => T.grupo({ en, dentro: g });         // punto fijo para colgar una etiqueta
    // Un riel con su perilla: el mando que se arrastra de lado (x de −4 a 4).
    const riel = (g, z) => { T.caja({ t: [8.6, 0.08, 0.14], c: 'gris', en: [0, 0.06, z], dentro: g, sombra: false }); return T.esfera({ r: 0.22, c: 'blanco', en: [-4, 0.26, z], dentro: g }); };
    const enRiel = (v, de, a) => -4 + 8 * (v - de) / (a - de);

    // --- recta de los enteros (de −8 a 8) ---
    const U = 0.52, X = u => u * U;
    const rec = c.rec = T.grupo();
    for (let u = -8; u <= 8; u++) {
      const b = T.caja({ t: [U * 0.9, 0.16, 0.9], c: u > 0 ? 'b' : u < 0 ? 'a3' : 'blanco', en: [X(u), 0.08, 0], dentro: rec, redondo: 0.2 });
      if (u % 4 === 0) T.etiqueta(num(u), { obj: b, off: [0, 0.05, 0.75], cls: 'num' });
    }
    c.ficha = T.cilindro({ r: 0.22, h: 0.3, c: 'd', en: [X(3), 0.33, 0], dentro: rec });
    c.etqF = T.etiqueta('', { obj: c.ficha, off: [0, 0.55, 0], cls: 'num' });
    c.carril = T.caja({ t: [X(16) + 0.4, 0.06, 0.5], c: 'n1', en: [0, 0.04, 1.7], dentro: rec, sombra: false });
    c.marca = T.cilindro({ r: 0.2, h: 0.24, c: 'c', en: [0, 0.2, 1.7], dentro: rec });
    c.etqM = T.etiqueta('', { obj: c.marca, off: [0, 0.5, 0.2], cls: 'num' });
    c.cuentaR = T.etiqueta('', { obj: ancla(rec, [0, 2.3, -0.6]), cls: 'grande' });
    c.arcos = [];
    const arco = (a, b, col) => {
      if (a === b) return;
      const pts = [];
      for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push([X(a) + (X(b) - X(a)) * t, 0.36 + Math.sin(Math.PI * t) * (0.35 + 0.1 * Math.abs(b - a)), 0]); }
      c.arcos.push(T.tubo(pts, { r: 0.045, c: col, dentro: rec, tension: 0.5 }));
    };
    function pintaRecta() {
      c.arcos.forEach(a => T.quita(a)); c.arcos = [];
      let fin = c.pos, txt = '';
      if (c.modo === 'pon') {
        txt = `$${c.pos}$`;
        c.etqF.texto(c.pos > 0 ? `tienes ${c.pos} mil` : c.pos < 0 ? `debes ${-c.pos} mil` : 'ni tienes ni debes');
      } else if (c.modo === 'suma') {
        fin = c.ini + c.s; arco(c.ini, fin, c.s >= 0 ? 'b' : 'a');
        txt = `$${c.ini} + ${sg(c.s)} = ${fin}$`; c.etqF.texto(`${num(fin)} °C`);
      } else if (c.modo === 'resta') {
        fin = c.ini - c.b; arco(c.ini, fin, fin >= c.ini ? 'b' : 'a');
        txt = `$${c.ini} - ${sg(c.b)} = ${fin}$`; c.etqF.texto(num(fin)); c.etqM.texto(`restas ${num(c.b)}`);
        c.marca.position.x = X(c.b);
      } else {   // veces: la cadena de saltos; con veces negativas da la vuelta en el cero
        fin = c.s * c.v;
        const paso = c.s * Math.sign(c.v);
        for (let i = 0; i < Math.abs(c.v); i++) arco(i * paso, (i + 1) * paso, c.v < 0 ? 'c' : 'a');
        txt = `$${sg(c.s)} \\cdot ${sg(c.v)} = ${fin}$`; c.etqF.texto(num(fin)); c.etqM.texto(`${num(c.v)} veces`);
        c.marca.position.x = X(c.v);
      }
      c.ficha.position.x = X(fin);
      c.cuentaR.texto(txt);
      const conMarca = c.modo === 'resta' || c.modo === 'veces';
      T.ver(c.marca, conMarca); T.ver(c.carril, conMarca);
    }

    // --- barras de fracciones (dos barras de 8 de largo, hasta 12 pedazos) ---
    const fr = c.fr = T.grupo();
    const barra = z => {
      const b = { piezas: [] };
      for (let i = 0; i < 12; i++) b.piezas.push(T.caja({ t: [0.6, 0.4, 0.9], c: 'gris', en: [0, 0.25, z], dentro: fr, redondo: 0.15 }));
      b.etq = T.etiqueta('', { obj: ancla(fr, [-4.75, 0.5, z]), cls: 'grande' });
      return b;
    };
    c.b1 = barra(-1.5); c.b2 = barra(0.2);
    c.r1 = riel(fr, 1.6); c.r2 = riel(fr, 2.5);
    function pintaBarra(b, d, k, col) {
      if (!d) { b.piezas.forEach(p => T.ver(p, false)); b.etq.texto(''); return; }
      const w = 8 / d;
      b.piezas.forEach((p, i) => {
        T.ver(p, i < d);
        if (i >= d) return;
        p.position.x = -4 + w * (i + 0.5); p.scale.x = (w - 0.08) / 0.6;
        T.color(p, i < k ? col : 'gris'); p.position.y = i < k ? 0.34 : 0.25;
      });
      b.etq.texto(`$\\tfrac{${Math.min(k, d)}}{${d}}$`);
    }

    // --- 30 láminas en 5 filas de 6 ---
    const lam = c.lam = T.grupo();
    c.laminas = [];
    for (let f = 0; f < 5; f++) for (let j = 0; j < 6; j++) c.laminas.push(T.caja({ t: [0.62, 0.08, 0.8], c: 'gris', en: [-2.2 + j * 0.88, 0.08, -2.4 + f * 0.95], dentro: lam, redondo: 0.3 }));
    c.rl = riel(lam, 2.6);
    c.etqL = T.etiqueta('', { obj: ancla(lam, [3.6, 0.8, -0.5]), cls: 'grande' });

    // --- barra de dinero: 40 mil, el almuerzo y el segundo gasto ---
    const din = c.din = T.grupo();
    const tramo = col => T.caja({ t: [1, 0.5, 1.1], c: col, en: [0, 0.3, -0.6], dentro: din, redondo: 0.1 });
    c.t1 = tramo('n1'); c.t2 = tramo('c'); c.t3 = tramo('d');
    for (let k = 1; k < 4; k++) T.caja({ t: [0.04, 0.6, 1.2], c: 'blanco', en: [-4 + 2 * k, 0.32, -0.6], dentro: din, sombra: false });
    T.etiqueta('almuerzo: un cuarto', { obj: c.t1, off: [0, 0.6, -0.9], cls: 'num' });
    c.etqD = T.etiqueta('', { obj: ancla(din, [0, 2.1, -0.6]), cls: 'grande' });
    c.rd = riel(din, 1.8);
    const ponTramo = (o, a, b) => { T.ver(o, b > a); o.scale.x = Math.max(0.001, (b - a) * 0.2); o.position.x = -4 + (a + b) * 0.1; };

    // --- placa de cien casillas ---
    const cien = c.cien = T.grupo();
    c.celdas = [];
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) c.celdas.push(T.caja({ t: [0.34, 0.12, 0.34], c: 'gris', en: [-1.8 + j * 0.4, 0.1, -2.6 + i * 0.4], dentro: cien, redondo: 0.2 }));
    c.rc = riel(cien, 2.2);
    c.etqC = T.etiqueta('', { obj: ancla(cien, [3.7, 0.9, -0.8]), cls: 'grande' });

    // --- cifras que corren: 2.45 por 10^e ---
    const dig = c.dig = T.grupo();
    const P = p => -p * 0.9 + 0.2;   // x de la casilla del lugar p (unidades p = 0, décimas p = −1…)
    for (let p = 3; p >= -4; p--) T.caja({ t: [0.78, 0.06, 0.9], c: 'n1', en: [P(p), 0.03, 0], dentro: dig, sombra: false });
    c.cifras = ['2', '4', '5'].map(t => { const o = T.caja({ t: [0.7, 0.6, 0.7], c: 'a', en: [0, 0.36, 0], dentro: dig, redondo: 0.18 }); T.etiqueta(t, { obj: o, off: [0, 0.55, 0], cls: 'grande' }); return o; });
    c.ceros = [0, 1].map(() => { const o = T.caja({ t: [0.7, 0.6, 0.7], c: 'gris', en: [0, 0.36, 0], dentro: dig, redondo: 0.18 }); T.etiqueta('0', { obj: o, off: [0, 0.55, 0], cls: 'grande' }); return o; });
    T.esfera({ r: 0.13, c: 'blanco', en: [P(0) + 0.45, 0.1, 0.3], dentro: dig });
    c.rg = riel(dig, 2.2);
    c.etqG = T.etiqueta('', { obj: ancla(dig, [0, 2.2, -0.6]), cls: 'grande' });

    // --- columna de un precio (600 mil = alto 2) ---
    const col = c.col = T.grupo();
    T.caja({ t: [1.3, 2, 1.3], c: 'gris', en: [-1.6, 1, 0], opac: 0.45, dentro: col });
    T.etiqueta('antes: 600 mil', { obj: ancla(col, [-1.6, 2.5, 0]), cls: 'num' });
    c.colu = T.caja({ t: [1.3, 1, 1.3], c: 'b', en: [1.2, 1, 0], dentro: col, redondo: 0.06 });
    c.tapa = T.esfera({ r: 0.26, c: 'blanco', en: [1.2, 2.1, 0], dentro: col });
    c.etqP = T.etiqueta('', { obj: c.tapa, off: [1.9, 0.2, 0], cls: 'grande' });

    // --- máquina del parqueadero: horas → × 2 → + 3 → mil pesos ---
    const maq = c.maq = T.grupo();
    const m1 = T.caja({ t: [1.4, 1.2, 1.4], c: 'a', en: [-0.9, 0.6, -0.6], dentro: maq, redondo: 0.12 });
    const m2 = T.caja({ t: [1.4, 1.2, 1.4], c: 'c', en: [0.9, 0.6, -0.6], dentro: maq, redondo: 0.12 });
    T.etiqueta('$\\times 2$', { obj: m1, off: [0, 0.95, 0], cls: 'grande' });
    T.etiqueta('$+ 3$', { obj: m2, off: [0, 0.95, 0], cls: 'grande' });
    T.linea([[-4, 0.4, -0.6], [-1.6, 0.4, -0.6]], { r: 0.05, c: 'gris', dentro: maq });
    T.linea([[1.6, 0.4, -0.6], [3, 0.4, -0.6]], { r: 0.05, c: 'gris', dentro: maq });
    c.horas = Array.from({ length: 10 }, (_, k) => T.cilindro({ r: 0.16, h: 0.12, c: 'd', en: [-4 + (k % 5) * 0.45, 0.1, -1.6 + Math.floor(k / 5) * 0.45], dentro: maq }));
    c.billetes = Array.from({ length: 23 }, (_, k) => T.caja({ t: [1, 0.07, 0.55], c: 'd', en: [3.6, 0.06 + k * 0.09, -0.6], dentro: maq, redondo: 0.3 }));
    c.rh = riel(maq, 1.8);
    c.etqH = T.etiqueta('', { obj: ancla(maq, [0, 2.4, -0.6]), cls: 'grande' });

    // --- balanza: brazo que se inclina y dos platos con cajas (x) y pesas ---
    const bal = c.bal = T.grupo();
    T.cilindro({ r: 0.5, r2: 0.7, h: 0.2, c: 'gris', en: [0, 0.1, -0.5], dentro: bal });
    T.cilindro({ r: 0.1, h: 2.6, c: 'gris', en: [0, 1.3, -0.5], dentro: bal });
    c.brazo = T.caja({ t: [6.4, 0.14, 0.24], c: 'blanco', en: [0, 2.65, -0.5], dentro: bal, redondo: 0.4 });
    const plato = () => {
      const g = T.grupo({ dentro: bal });
      T.cilindro({ r: 1.35, h: 0.08, c: 'n1', en: [0, 0, 0], dentro: g });
      T.cilindro({ r: 0.02, h: 1.3, c: 'gris', en: [0, 0.65, 0], dentro: g, sombra: false });
      return { g, cajas: Array.from({ length: 5 }, () => T.caja({ t: [0.42, 0.42, 0.42], c: 'a', dentro: g, redondo: 0.18 })),
        pesas: Array.from({ length: 24 }, () => T.caja({ t: [0.2, 0.2, 0.2], c: 'c', dentro: g, redondo: 0.2 })) };
    };
    c.pI = plato(); c.pD = plato();
    c.rb1 = riel(bal, 1.9); c.rb2 = riel(bal, 2.7);
    c.etqB = T.etiqueta('', { obj: ancla(bal, [0, 3.7, -0.5]), cls: 'grande' });
    const llena = (pl, nc, np) => {
      pl.cajas.forEach((o, i) => { T.ver(o, i < nc); o.position.set(-0.95 + i * 0.47, 0.25, 0.55); });
      pl.pesas.forEach((o, i) => { T.ver(o, i < np); o.position.set(-0.75 + (i % 7) * 0.25, 0.14 + Math.floor(i / 21) * 0.22, -0.05 - (Math.floor(i / 7) % 3) * 0.3); });
    };
    const termino = (n, y) => (n === 0 ? '' : n === 1 ? 'x' : `${n}x`) + (n && y ? ' + ' : '') + (y || !n ? y : '');
    function pintaBal() {
      let nI, pI, nD, pD, txt;
      if (c.bal === 'quita') { nI = 5 - c.qa; pI = 2 - c.qb; nD = 2 - c.qa; pD = 17 - c.qb; txt = `$${termino(nI, pI)} = ${termino(nD, pD)}$`; }
      else { nI = 4; pI = 0; nD = 0; pD = 24; txt = `$4x = 24$ · con cajas de ${c.w}: ${4 * c.w} y 24`; }
      llena(c.pI, nI, pI); llena(c.pD, nD, pD);
      const dif = (nI * c.w + pI) - (nD * c.w + pD), th = Math.max(-0.3, Math.min(0.3, dif * 0.03));
      T.anima(c.brazo, { rot: [0, 0, th] }, 500);
      T.anima(c.pI.g, { en: [-3.1 * Math.cos(th), 2.65 - 3.1 * Math.sin(th) - 1.35, -0.5] }, 500);
      T.anima(c.pD.g, { en: [3.1 * Math.cos(th), 2.65 + 3.1 * Math.sin(th) - 1.35, -0.5] }, 500);
      c.etqB.texto(txt);
    }

    function pinta() {
      pintaRecta();
      pintaBarra(c.b1, c.d, c.k, 'a'); pintaBarra(c.b2, c.d2, c.k2, 'c');
      c.laminas.forEach((o, i) => { T.color(o, i < c.n ? 'b' : 'gris'); o.position.y = i < c.n ? 0.16 : 0.08; });
      c.etqL.texto(`${c.n} de 30`);
      ponTramo(c.t1, 0, 10); ponTramo(c.t2, 10, 10 + c.g); ponTramo(c.t3, 10 + c.g, 40);
      c.etqD.texto(`$40 - 10 - ${c.g} = ${30 - c.g}$ mil`);
      c.celdas.forEach((o, i) => { T.color(o, i < c.casillas ? 'b' : 'gris'); o.position.y = i < c.casillas ? 0.18 : 0.1; });
      c.etqC.texto(`$${(c.casillas / 100).toFixed(2)} = \\tfrac{${c.casillas}}{100}$`);
      c.cifras.forEach((o, i) => { o.position.x = P(-i + c.e); });
      c.ceros.forEach((o, i) => { const hay = i < -c.e; T.ver(o, hay); if (hay) o.position.x = P(-i); });
      const fact = ['0.01', '0.1', '1', '10', '100'][c.e + 2];
      c.etqG.texto(`$2.45 \\times ${fact} = ${+(245 * 10 ** (c.e - 2)).toFixed(4)}$`);
      const precio = 600 * (1 + c.p / 100);
      c.colu.scale.y = precio / 300; c.colu.position.y = precio / 600; c.tapa.position.y = precio / 300 + 0.1;
      c.etqP.texto(`$600 \\cdot ${+(1 + c.p / 100).toFixed(2)} = ${Math.round(precio)}$ mil`);
      c.horas.forEach((o, i) => T.ver(o, i < c.h));
      c.billetes.forEach((o, i) => T.ver(o, i < 2 * c.h + 3));
      c.etqH.texto(`$3 + 2 \\cdot ${c.h} = ${2 * c.h + 3}$ mil`);
      pintaBal();
    }
    c.pinta = pinta;
    const todos = ['rec', 'fr', 'lam', 'din', 'cien', 'dig', 'col', 'maq', 'bal'];
    c.muestra = cual => todos.forEach(n => T.ver(c[n], n === cual));
    c.riel = enRiel;
    c.X = X;
    pinta();
    return c;
  },
  actos: {
    'icf-ma-base-1': {
      0: {
        invita: 'Esta fila de números sigue a los dos lados del cero. Arrastra la ficha hasta el lugar que quiere decir «debo 2 mil pesos».',
        pon(T, c) {
          c.muestra('rec'); c.modo = 'pon'; c.pos = 3; c.pinta(); T.camara([0, 6.5, 8], [0, 0.3, 0.3], 700);
          T.arrastra(c.ficha, { eje: 'x', de: -8, a: 8, paso: 1, valor: 3, nombre: 'Ficha', texto: v => (v < 0 ? '−' + -v : String(v)), mapa: c.X, al: v => { c.pos = v; c.pinta(); } });
        },
        meta: { cumple: c => c.pos === -2, bien: 'Deber 2 mil es estar por debajo de la nada: −2, dos pasos a la izquierda del cero. A la izquierda viven los negativos.', resuelve(c) { c.pos = -2; c.pinta(); } },
      },
      8: {
        invita: 'El termómetro marca 2 grados. Arrastra la ficha para que la temperatura baje 7 grados. ¿Dónde queda y qué cuenta se escribe?',
        pon(T, c) {
          c.muestra('rec'); c.modo = 'suma'; c.ini = 2; c.s = 0; c.pinta(); T.camara([0, 6.5, 8], [0, 0.3, 0.3], 700);
          T.arrastra(c.ficha, { eje: 'x', de: -10, a: 6, paso: 1, valor: 0, nombre: 'Cambio de temperatura', texto: v => (v > 0 ? `sube ${v}` : v < 0 ? `baja ${-v}` : 'sin cambio'), mapa: v => c.X(2 + v), al: v => { c.s = v; c.pinta(); } });
        },
        meta: { cumple: c => c.s === -7, bien: 'Siete pasos a la izquierda: pasas por el cero y quedas en −5. Bajar es sumar un negativo: 2 + (−7) = −5.', resuelve(c) { c.s = -7; c.pinta(); } },
      },
      13: {
        invita: 'La ficha sale del 4 y aquí se resta. Arrastra la ficha clara de abajo para escoger qué número restas, hasta que la ficha de arriba llegue a 7.',
        pon(T, c) {
          c.muestra('rec'); c.modo = 'resta'; c.ini = 4; c.b = 0; c.pinta(); T.camara([0, 6.5, 8], [0, 0.3, 0.6], 700);
          T.arrastra(c.marca, { eje: 'x', de: -4, a: 8, paso: 1, valor: 0, nombre: 'Número que restas', texto: v => (v < 0 ? '−' + -v : String(v)), mapa: c.X, al: v => { c.b = v; c.pinta(); } });
        },
        meta: { cumple: c => c.b === -3, bien: 'Para subir a 7 hubo que restar −3: quitar una deuda de 3 mil sube el saldo. 4 − (−3) = 4 + 3 = 7.', resuelve(c) { c.b = -3; c.pinta(); } },
      },
      22: {
        invita: 'Cada salto mide −2, una deuda de 2 mil. Arrastra la ficha clara para cambiar las veces, también hacia los negativos, hasta que la cadena caiga en 6.',
        pon(T, c) {
          c.muestra('rec'); c.modo = 'veces'; c.s = -2; c.v = 1; c.pinta(); T.camara([0, 6.5, 8], [0, 0.3, 0.6], 700);
          T.arrastra(c.marca, { eje: 'x', de: -4, a: 4, paso: 1, valor: 1, nombre: 'Veces', texto: v => `${v < 0 ? '−' + -v : v} veces`, mapa: c.X, al: v => { c.v = v; c.pinta(); } });
        },
        meta: { cumple: c => c.v === -3, bien: 'Con veces negativas la cadena da la vuelta en el cero: (−2) · (−3) = 6. Menos por menos da más.', resuelve(c) { c.v = -3; c.pinta(); } },
      },
    },
    'icf-ma-base-2': {
      2: {
        invita: 'Esta barra es un entero. Mueve un mando para partirla en pedazos iguales y el otro para tomar algunos, hasta mostrar tres quintos de la barra.',
        pon(T, c) {
          c.muestra('fr'); c.d = 1; c.k = 0; c.d2 = 0; c.k2 = 0; c.pinta(); T.camara([0, 7, 7.5], [0, 0.2, 0.2], 700);
          T.arrastra(c.r1, { eje: 'x', de: 1, a: 10, paso: 1, valor: 1, nombre: 'Partes iguales', texto: v => `${v} partes`, mapa: v => c.riel(v, 1, 10), al: v => { c.d = v; c.k = Math.min(c.k, v); c.pinta(); } });
          T.arrastra(c.r2, { eje: 'x', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Partes que tomas', texto: v => `tomas ${v}`, mapa: v => c.riel(v, 0, 10), al: v => { c.k = Math.min(v, c.d); c.pinta(); } });
        },
        meta: { cumple: c => c.d === 5 && c.k === 3, bien: 'Tres quintos: abajo va el 5, las partes iguales en que se parte; arriba el 3, las que se toman.', resuelve(c) { c.d = 5; c.k = 3; c.pinta(); } },
      },
      6: {
        invita: 'Arriba hay dos tercios de barra. Mueve los mandos para partir la barra de abajo en otro número de pedazos y tomar los que cubran lo mismo que la de arriba.',
        pon(T, c) {
          c.muestra('fr'); c.d = 3; c.k = 2; c.d2 = 2; c.k2 = 0; c.pinta(); T.camara([0, 7, 7.5], [0, 0.2, 0.2], 700);
          T.arrastra(c.r1, { eje: 'x', de: 2, a: 12, paso: 1, valor: 2, nombre: 'Partes de abajo', texto: v => `${v} partes`, mapa: v => c.riel(v, 2, 12), al: v => { c.d2 = v; c.k2 = Math.min(c.k2, v); c.pinta(); } });
          T.arrastra(c.r2, { eje: 'x', de: 0, a: 12, paso: 1, valor: 0, nombre: 'Partes que tomas abajo', texto: v => `tomas ${v}`, mapa: v => c.riel(v, 0, 12), al: v => { c.k2 = Math.min(v, c.d2); c.pinta(); } });
        },
        meta: { cumple: c => c.d2 !== 3 && c.k2 * 3 === 2 * c.d2, bien: 'Lo pintado no cambió: 2/3 = 4/6 = 8/12. Multiplicar arriba y abajo por el mismo número da la misma cantidad.', resuelve(c) { c.d2 = 6; c.k2 = 4; c.pinta(); } },
      },
      18: {
        invita: 'Hay 30 láminas en 5 filas iguales. Mueve el mando para encender dos quintos de todas las láminas y cuenta cuántas son.',
        pon(T, c) {
          c.muestra('lam'); c.n = 0; c.pinta(); T.camara([0, 8, 6.5], [0, 0, -0.4], 700);
          T.arrastra(c.rl, { eje: 'x', de: 0, a: 30, paso: 1, valor: 0, nombre: 'Láminas encendidas', texto: v => `${v} láminas`, mapa: v => c.riel(v, 0, 30), al: v => { c.n = v; c.pinta(); } });
        },
        meta: { cumple: c => c.n === 12, bien: 'Treinta repartidas en 5 grupos son 6 por grupo; dos quintos son dos grupos: 12 láminas.', resuelve(c) { c.n = 12; c.pinta(); } },
      },
      22: {
        invita: 'Había 40 mil y el almuerzo se llevó un cuarto. Arrastra el mando para gastar ahora un tercio de lo que queda y lee cuánto sobra.',
        pon(T, c) {
          c.muestra('din'); c.g = 0; c.pinta(); T.camara([0, 6, 8], [0, 0.4, 0], 700);
          T.arrastra(c.rd, { eje: 'x', de: 0, a: 30, paso: 5, valor: 0, nombre: 'Segundo gasto', texto: v => `${v} mil`, mapa: v => c.riel(v, 0, 30), al: v => { c.g = v; c.pinta(); } });
        },
        meta: { cumple: c => c.g === 10, bien: 'Lo que quedaba eran 30 mil, y un tercio de 30 son 10 mil: sobran 20 mil. El tercio se saca de lo que quedó, no de los 40.', resuelve(c) { c.g = 10; c.pinta(); } },
      },
    },
    'icf-ma-base-3': {
      2: {
        invita: 'Esta placa es un entero partido en 100 casillas. Mueve el mando para encender justo las casillas que forman 0.25.',
        pon(T, c) {
          c.muestra('cien'); c.casillas = 0; c.pinta(); T.camara([0, 8, 6], [0.4, 0, -0.6], 700);
          T.arrastra(c.rc, { eje: 'x', de: 0, a: 100, paso: 1, valor: 0, nombre: 'Casillas encendidas', texto: v => `${v} de 100`, mapa: v => c.riel(v, 0, 100), al: v => { c.casillas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.casillas === 25, bien: 'Dos filas y cinco casillas: 25 de 100. Una fila es una décima y una casilla, una centésima; 0.25 es un cuarto de la placa.', resuelve(c) { c.casillas = 25; c.pinta(); } },
      },
      6: {
        invita: 'Este número es 2.45. Mueve el mando para multiplicarlo por 10, 100, 0.1 o 0.01 y mira cómo corren las cifras frente al punto. Déjalo por 100.',
        pon(T, c) {
          c.muestra('dig'); c.e = 0; c.pinta(); T.camara([0, 5.5, 8], [0, 0.4, 0.3], 700);
          T.arrastra(c.rg, { eje: 'x', de: -2, a: 2, paso: 1, valor: 0, nombre: 'Multiplicar por', texto: v => ['0.01', '0.1', '1', '10', '100'][v + 2], mapa: v => c.riel(v, -2, 2), al: v => { c.e = v; c.pinta(); } });
        },
        meta: { cumple: c => c.e === 2, bien: 'Por 100 las cifras corren dos lugares, tantos como ceros: 2.45 × 100 = 245. Por 0.1 o 0.01 corren hacia el otro lado.', resuelve(c) { c.e = 2; c.pinta(); } },
      },
      16: {
        invita: 'La columna gris es un arriendo de 600 mil. Arrastra hacia arriba la tapa de la columna azul hasta que valga 690 mil. ¿Por qué número quedó multiplicado?',
        pon(T, c) {
          c.muestra('col'); c.p = 0; c.pinta(); T.camara([1.5, 4.5, 8], [0, 1.4, 0], 700);
          T.arrastra(c.tapa, { eje: 'y', de: -50, a: 50, paso: 5, valor: 0, nombre: 'Cambio del precio', texto: v => `${v > 0 ? '+' : ''}${v} %`, mapa: v => 2 * (1 + v / 100) + 0.1, al: v => { c.p = v; c.pinta(); } });
        },
        meta: { cumple: c => c.p === 15, bien: 'Subió el 15 %: ahora es el 115 % del precio, 600 · 1.15 = 690. Subir un porcentaje es multiplicar por 1 más el cambio.', resuelve(c) { c.p = 15; c.pinta(); } },
      },
    },
    'icf-ma-base-4': {
      11: {
        invita: 'Esta máquina del parqueadero multiplica las horas por 2 y luego suma 3 mil. Mueve el mando de las horas hasta que cobre 17 mil.',
        pon(T, c) {
          c.muestra('maq'); c.h = 1; c.pinta(); T.camara([0, 6, 8], [0, 0.8, -0.3], 700);
          T.arrastra(c.rh, { eje: 'x', de: 1, a: 10, paso: 1, valor: 1, nombre: 'Horas', texto: v => `${v} h`, mapa: v => c.riel(v, 1, 10), al: v => { c.h = v; c.pinta(); } });
        },
        meta: { cumple: c => c.h === 7, bien: 'Con 7 horas: 2 · 7 = 14 y 14 + 3 = 17. Al revés se deshace primero lo último: 17 − 3 = 14 y 14 ÷ 2 = 7.', resuelve(c) { c.h = 7; c.pinta(); } },
      },
      15: {
        invita: 'La balanza está derecha: 5 cajas y 2 pesas a un lado, 2 cajas y 17 pesas al otro. Mueve los mandos para quitar cajas y pesas de los dos platos hasta dejar las cajas solas en un lado.',
        pon(T, c) {
          c.muestra('bal'); c.bal = 'quita'; c.w = 5; c.qa = 0; c.qb = 0; c.pinta(); T.camara([0, 5, 9.5], [0, 1.6, 0], 700);
          T.arrastra(c.rb1, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Cajas que quitas de cada plato', texto: v => `${v} cajas`, mapa: v => c.riel(v, 0, 2), al: v => { c.qa = v; c.pinta(); } });
          T.arrastra(c.rb2, { eje: 'x', de: 0, a: 2, paso: 1, valor: 0, nombre: 'Pesas que quitas de cada plato', texto: v => `${v} pesas`, mapa: v => c.riel(v, 0, 2), al: v => { c.qb = v; c.pinta(); } });
        },
        meta: { cumple: c => c.qa === 2 && c.qb === 2, bien: 'Quitando lo mismo de los dos platos sigue derecha: queda 3x = 15, así que cada caja pesa 5.', resuelve(c) { c.qa = 2; c.qb = 2; c.pinta(); } },
      },
      19: {
        invita: 'Ahora 4 cajas iguales equilibran 24 pesas. Mueve el mando del peso de cada caja y mira hacia dónde se inclina, hasta dejar la balanza derecha.',
        pon(T, c) {
          c.muestra('bal'); c.bal = 'prueba'; c.w = 1; c.pinta(); T.camara([0, 5, 9.5], [0, 1.6, 0], 700);
          T.arrastra(c.rb1, { eje: 'x', de: 1, a: 9, paso: 1, valor: 1, nombre: 'Peso de cada caja', texto: v => `${v} pesas`, mapa: v => c.riel(v, 1, 9), al: v => { c.w = v; c.pinta(); } });
        },
        meta: { cumple: c => c.w === 6, bien: 'Con cajas de 6 queda derecha: 4 · 6 = 24. Despejar es partir los dos lados en 4: x = 6.', resuelve(c) { c.w = 6; c.pinta(); } },
      },
    },
  },
};
