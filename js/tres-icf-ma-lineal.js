// Maqueta 3D del mundo «Funciones Lineales» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Tres montajes, uno
// a la vista por acto: un tablero de pie con ejes, rectas que se arman con mandos, un punto que se lleva y un tanque que se
// llena al lado; la calle del taxi de Don Elkin con su taxímetro; y columnas de cobro (una o dos por cada unidad), como una
// tabla hecha de bloques. Cada acto va antes de un paso de la explicación y deja descubrir su idea.
TRES.escenas['icf-ma-lineal'] = {
  titulo: 'Rectas, taxi y columnas en 3D: arrastra para girar y mueve los mandos',
  camara: { en: [0, 3, 11], mira: [0, 2, 0] },
  orbita: { thMax: 1.1, phMin: 0.4, phMax: 1.45, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = {};
    const g = c.g = {};
    const nuevo = nombre => (g[nombre] = T.grupo());
    const mesa = (dentro, ancho = 10.4, fondo = 4) => T.caja({ t: [ancho, 0.3, fondo], c: 'n', en: [0, -0.15, 0], dentro, redondo: 0.06, rugoso: 0.9 });
    const ancla = (dentro, en) => T.grupo({ en, dentro });
    const mil = v => (Math.abs(v) >= 1000 ? String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : String(+v.toFixed(2)));
    c.mil = mil;

    // --- tablero: ejes con escala cambiante (xmax, ymax), rectas, un punto con sus guías, un corte vertical y un tanque ---
    const tab = nuevo('tab');
    mesa(tab, 10.4, 3);
    T.caja({ t: [9, 4.6, 0.08], c: 'n', en: [0, 2.3, -0.25], dentro: tab, opac: 0.35, sombra: false });
    c.esc = { xmax: 8, ymax: 20 };
    const sx = x => -3.6 + 7.6 * x / c.esc.xmax, sy = y => 0.08 + 3.9 * y / c.esc.ymax;
    c.sx = sx; c.sy = sy;
    T.flecha([-3.6, 0.08, 0], [4.4, 0.08, 0], { c: 'gris', r: 0.025, punta: 0.3, dentro: tab });
    T.flecha([-3.6, 0.08, 0], [-3.6, 4.4, 0], { c: 'gris', r: 0.025, punta: 0.3, dentro: tab });
    c.ex = T.etiqueta('', { obj: ancla(tab, [4.4, -0.35, 0]), cls: 'eje' });
    c.ey = T.etiqueta('', { obj: ancla(tab, [-3.6, 4.75, 0]), cls: 'eje' });
    c.nx = [0.5, 1].map(k => T.etiqueta('', { obj: ancla(tab, [-3.6 + 7.6 * k, -0.3, 0]), cls: 'num' }));
    c.ny = [0.5, 1].map(k => T.etiqueta('', { obj: ancla(tab, [-4.15, 0.08 + 3.9 * k, 0]), cls: 'num' }));
    [0.5, 1].forEach(k => { T.caja({ t: [0.03, 0.2, 0.03], c: 'gris', en: [-3.6 + 7.6 * k, 0.08, 0], dentro: tab, sombra: false }); T.caja({ t: [0.2, 0.03, 0.03], c: 'gris', en: [-3.6, 0.08 + 3.9 * k, 0], dentro: tab, sombra: false }); });
    c.rectas = [];
    c.ponEjes = (xmax, ymax, nx, ny) => {
      Object.assign(c.esc, { xmax, ymax });
      c.ex.texto(nx); c.ey.texto(ny);
      c.nx.forEach((e, k) => e.texto(mil(xmax * (k + 1) / 2)));
      c.ny.forEach((e, k) => e.texto(mil(ymax * (k + 1) / 2)));
    };
    // rectas: lista de { f, c }; se recortan al tablero
    c.dibuja = lista => {
      c.rectas.forEach(o => T.quita(o));
      c.rectas = lista.map(({ f, col }) => {
        const pts = [];
        for (let k = 0; k <= 40; k++) { const x = c.esc.xmax * k / 40, y = f(x); if (y >= 0 && y <= c.esc.ymax * 1.02) pts.push([sx(x), sy(y), 0.05]); }
        return pts.length > 1 ? T.linea(pts, { r: 0.05, c: col, dentro: tab }) : T.grupo({ dentro: tab });
      });
    };
    // punto con guías punteadas a los ejes
    c.punto = T.esfera({ r: 0.17, c: 'oro', dentro: tab });
    c.guiaV = T.caja({ t: [0.025, 1, 0.025], c: 'oro', dentro: tab, opac: 0.6, sombra: false });
    c.guiaH = T.caja({ t: [1, 0.025, 0.025], c: 'oro', dentro: tab, opac: 0.6, sombra: false });
    c.pLee = T.etiqueta('', { obj: c.punto, off: [0.2, 0.55, 0], cls: 'grande' });
    c.pt = { x: 0, y: 0, ver: false };
    c.pintaPunto = () => {
      const { x, y, ver } = c.pt, X = sx(x), Y = sy(y);
      [c.punto, c.guiaV, c.guiaH].forEach(o => T.ver(o, ver)); c.pLee.ver(ver);
      c.punto.position.set(X, Y, 0.1);
      c.guiaV.scale.y = Math.max(0.01, Y - 0.08); c.guiaV.position.set(X, (Y + 0.08) / 2, 0.05);
      c.guiaH.scale.x = Math.max(0.01, X + 3.6); c.guiaH.position.set((X - 3.6) / 2, Y, 0.05);
      c.pLee.texto(`$(${mil(x)}, ${mil(y)})$`);
    };
    // corte vertical: en una cantidad u, cuánto marca cada recta
    c.corte = T.caja({ t: [0.03, 3.95, 0.03], c: 'blanco', en: [0, 2.05, 0.03], dentro: tab, opac: 0.5, sombra: false });
    c.cortes = ['a', 'd'].map(col => T.esfera({ r: 0.15, c: col, dentro: tab }));
    c.cLee = c.cortes.map((o, k) => T.etiqueta('', { obj: o, off: [k ? 0.9 : -0.9, 0.35, 0], c: k ? 'd' : 'a' }));
    c.veredicto = T.etiqueta('', { obj: ancla(tab, [0, 5.3, 0]), cls: 'grande' });
    c.planes = null;   // { A: f, B: f, nombres: ['A', 'B'], u }
    c.pintaCorte = () => {
      const P = c.planes, ver = !!P;
      [c.corte, ...c.cortes].forEach(o => T.ver(o, ver)); c.cLee.forEach(e => e.ver(ver)); c.veredicto.ver(ver);
      if (!P) return;
      const u = P.u, a = P.A(u), b = P.B(u);
      c.corte.position.x = sx(u);
      c.cortes[0].position.set(sx(u), sy(a), 0.12); c.cortes[1].position.set(sx(u), sy(b), 0.12);
      c.cLee[0].texto(`${P.nombres[0]}: ${mil(a)}`); c.cLee[1].texto(`${P.nombres[1]}: ${mil(b)}`);
      c.veredicto.texto(`con ${mil(u)} ${P.unidad}: ${a === b ? 'empatan' : `${a < b ? P.nombres[0] : P.nombres[1]} es más barato`}`);
    };
    // tanque al lado del tablero: se llena hasta y
    c.tanque = T.grupo({ en: [5.1, 0, 0], dentro: tab });
    T.cilindro({ r: 0.55, h: 3, c: 'blanco', en: [0, 1.5, 0], dentro: c.tanque, opac: 0.22 });
    c.agua = T.cilindro({ r: 0.5, h: 1, c: 'b', en: [0, 0.5, 0], dentro: c.tanque, opac: 0.85 });
    c.tLee = T.etiqueta('', { obj: c.tanque, off: [0, 3.5, 0] });
    c.llena = (litros, tope) => { const h = Math.max(0.01, 2.9 * litros / tope); c.agua.scale.y = h; c.agua.position.y = 0.03 + h / 2; c.tLee.texto(`${mil(litros)} L`); };

    // --- calle con el taxi de Don Elkin ---
    const taxi = nuevo('taxi');
    mesa(taxi);
    T.caja({ t: [9.6, 0.04, 1.4], c: 'gris', en: [0, 0.02, 0.4], dentro: taxi, opac: 0.6, sombra: false });
    for (let k = 0; k <= 8; k++) { T.caja({ t: [0.05, 0.06, 0.5], c: 'blanco', en: [-4 + k, 0.04, -0.6], dentro: taxi, sombra: false }); T.etiqueta(`${k}`, { obj: ancla(taxi, [-4 + k, 0.1, -1.05]), cls: 'num' }); }
    T.etiqueta('km', { obj: ancla(taxi, [4.6, 0.1, -1.05]), cls: 'eje' });
    c.carro = T.grupo({ en: [-4, 0, 0.4], dentro: taxi });
    T.caja({ t: [1.1, 0.35, 0.6], c: 'd', en: [0, 0.3, 0], dentro: c.carro, redondo: 0.3 });
    T.caja({ t: [0.6, 0.28, 0.52], c: 'd1', en: [-0.05, 0.6, 0], dentro: c.carro, redondo: 0.3 });
    [[-0.35, -0.3], [-0.35, 0.3], [0.35, -0.3], [0.35, 0.3]].forEach(([x, z]) => T.cilindro({ r: 0.13, h: 0.1, c: 'n', en: [x, 0.13, z], rot: [Math.PI / 2, 0, 0], dentro: c.carro }));
    c.medidor = T.etiqueta('', { obj: c.carro, off: [0, 1.2, 0], cls: 'grande' });
    c.tx = { km: 0 };
    c.pintaTaxi = () => {
      const k = c.tx.km;
      T.anima(c.carro, { en: [-4 + k, 0, 0.4] }, 450);
      c.medidor.texto(`$3\\,600 + 800 \\cdot ${k} = ${mil(3600 + 800 * k)}$`);
    };

    // --- columnas: una o dos por unidad; la parte fija abajo (oscura) y lo que se suma por unidad encima ---
    const col = nuevo('col');
    mesa(col);
    c.cols = Array.from({ length: 10 }, (_, i) => [-0.22, 0.22].map((dz, s) => {
      const fijo = T.caja({ t: [0.38, 1, 0.38], c: s ? 'd3' : 'a3', dentro: col, redondo: 0.1 });
      const var_ = T.caja({ t: [0.38, 1, 0.38], c: s ? 'd' : 'a', dentro: col, redondo: 0.1 });
      return { fijo, var_, x: -4 + i * 0.9, dz: s ? 0.22 : -0.22 };
    }));
    c.colNums = Array.from({ length: 10 }, (_, i) => T.etiqueta(String(i + 1), { obj: ancla(col, [-4 + i * 0.9, -0.05, 0.75]), cls: 'num' }));
    c.colEje = T.etiqueta('', { obj: ancla(col, [4.9, -0.05, 0.75]), cls: 'eje' });
    c.colLee = [0, 1].map(k => T.etiqueta('', { obj: ancla(col, [-2.5 + k * 5, 4.4, 0]), cls: 'grande', c: k ? 'd' : 'a' }));
    c.cb = null;   // { n, tope, series: [{ fijo, por, nombre }], unidad }
    c.pintaCol = () => {
      const B = c.cb; if (!B) return;
      c.cols.forEach((par, i) => par.forEach((p, s) => {
        const S = B.series[s], ver = !!S && i < B.n;
        T.ver(p.fijo, ver); T.ver(p.var_, ver);
        if (!ver) return;
        const u = i + 1, hf = Math.max(0.001, 3.6 * S.fijo / B.tope), hv = Math.max(0.001, 3.6 * S.por * u / B.tope);
        const z = B.series.length > 1 ? p.dz : 0;
        p.fijo.scale.y = hf; p.fijo.position.set(p.x, hf / 2, z);
        p.var_.scale.y = hv; p.var_.position.set(p.x, hf + hv / 2, z);
      }));
      c.colNums.forEach((e, i) => e.ver(i < Math.max(B.n, 1)));
      c.colEje.texto(B.unidad);
      c.colLee.forEach((e, s) => { const S = B.series[s]; e.ver(!!S); if (S) e.texto(`${S.nombre}: $${mil(S.fijo + S.por * B.n)}$`); });
    };

    c.muestra = cual => Object.entries(g).forEach(([k, o]) => T.ver(o, k === cual));
    // estado limpio del tablero para cada acto
    c.limpia = () => { c.dibuja([]); c.pt.ver = false; c.pintaPunto(); c.planes = null; c.pintaCorte(); T.ver(c.tanque, false); };
    c.limpia();
    return c;
  },
  actos: {
    'icf-ma-lineal-1': {
      0: {
        invita: 'Este tablero cuenta minutos a la derecha y litros hacia arriba. Lleva el punto con los dos mandos hasta el que dice: a los 2 minutos hay 10 litros.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes(8, 20, 'minutos', 'litros');
          Object.assign(c.pt, { x: 5, y: 4, ver: true }); c.pintaPunto(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const mx = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.05, 0.4] }), my = T.esfera({ r: 0.2, c: 'blanco', en: [-4.1, 0, 0.4] });
          T.arrastra(mx, { eje: 'x', de: 0, a: 8, paso: 1, valor: 5, nombre: 'Minutos', texto: v => `${v}`, mapa: c.sx, al: v => { c.pt.x = v; c.pintaPunto(); } });
          T.arrastra(my, { eje: 'y', de: 0, a: 20, paso: 2, valor: 4, nombre: 'Litros', texto: v => `${v}`, mapa: c.sy, al: v => { c.pt.y = v; c.pintaPunto(); } });
        },
        meta: { cumple: c => c.pt.x === 2 && c.pt.y === 10, bien: 'El punto (2, 10): primero 2 a la derecha, el tiempo, y después 10 hacia arriba, los litros. El orden importa.', resuelve(c) { c.pt.x = 2; c.pt.y = 10; c.pintaPunto(); } },
      },
      3: {
        invita: 'El tanque empieza con 4 litros. Al minuto 1 debe tener 6 y al minuto 3, 10 (los aros). Mueve los litros por minuto hasta que la recta pase por los dos aros.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes(8, 24, 'minutos', 'litros'); T.ver(c.tanque, true);
          let t = 3; c.m = 1;
          [[1, 6], [3, 10]].forEach(([x, y]) => T.toro({ r: 0.2, grosor: 0.04, c: 'blanco', en: [c.sx(x), c.sy(y), 0.1] }));
          const pinta = c.rep = () => { const m = c.m; c.dibuja([{ f: x => 4 + m * x, col: 'b' }]); Object.assign(c.pt, { x: t, y: 4 + m * t, ver: true }); c.pintaPunto(); c.llena(4 + m * t, 24); };
          pinta(); T.camara([1, 3, 11.5], [0.6, 2, 0], 700);
          const mm = T.esfera({ r: 0.2, c: 'b', en: [-4.1, 0, 0.4] }), mt = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.05, 0.4] });
          T.arrastra(mm, { eje: 'y', de: 0, a: 4, paso: 1, valor: 1, nombre: 'Litros por minuto', texto: v => `${v}`, mapa: v => 0.5 + v * 0.8, al: v => { c.m = v; pinta(); } });
          T.arrastra(mt, { eje: 'x', de: 0, a: 5, paso: 1, valor: 3, nombre: 'Minuto', texto: v => `${v}`, mapa: c.sx, al: v => { t = v; pinta(); } });
        },
        meta: { cumple: c => c.m === 2, bien: 'De 6 a 10 sube 4 en 2 minutos: 2 litros por minuto. En cualquier tramo de la recta da lo mismo: esa es la pendiente.', resuelve(c) { c.m = 2; c.rep(); } },
      },
      9: {
        invita: 'La recta sube de 0 a lo más alto del eje en 8 pasos. Cambia la escala del eje vertical con el mando: mira la recta y lee cuánto sube de verdad.',
        pon(T, c) {
          c.muestra('tab'); c.limpia();
          const pinta = c.rep = top => { c.top = top; c.ponEjes(8, top, 'x', 'y'); c.dibuja([{ f: x => top * x / 8, col: 'c' }]); Object.assign(c.pt, { x: 8, y: top, ver: true }); c.pintaPunto(); T.dice(`Sube ${top} en 8: pendiente ${top / 8}.`); };
          c.top = 24; c.ponEjes(8, 24, 'x', 'y'); c.dibuja([{ f: x => 3 * x, col: 'c' }]);
          T.camara([0, 3, 11], [0, 2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-4.1, 0, 0.4] });
          T.arrastra(man, { eje: 'y', de: 24, a: 240, paso: 24, valor: 24, nombre: 'Tope del eje vertical', texto: v => `${v}`, mapa: v => 0.5 + (v - 24) / 216 * 3.4, al: (v, desde) => { if (desde !== 'ini') pinta(v); } });
        },
        meta: { cumple: c => c.top === 240, bien: 'La recta se ve idéntica, pero con el eje hasta 240 sube 240 en 8: pendiente 30, diez veces más que 3. La pendiente sale de los números, no del dibujo.', resuelve(c) { c.rep(240); } },
      },
    },
    'icf-ma-lineal-2': {
      3: {
        invita: 'El taxímetro de Don Elkin arranca en 3 600 y suma 800 por kilómetro. Arrastra el taxi por la calle hasta que el taxímetro marque 6 800.',
        pon(T, c) {
          c.muestra('taxi'); c.tx.km = 0; c.pintaTaxi(); T.camara([0, 4.5, 8.5], [0, 0.6, 0], 700);
          T.arrastra(c.carro, { eje: 'x', de: 0, a: 8, paso: 1, valor: 0, nombre: 'Kilómetros', texto: v => `${v} km`, mapa: v => -4 + v, al: v => { c.tx.km = v; c.pintaTaxi(); } });
        },
        meta: { cumple: c => c.tx.km === 4, bien: 'Cuatro kilómetros: sin el banderazo quedan 3 200 y 3 200 ÷ 800 = 4. El banderazo se cobra una sola vez.', resuelve(c) { c.tx.km = 4; c.pintaTaxi(); } },
      },
      5: {
        invita: 'Arma la recta de un cobro con 6 fijos y 2 por cada unidad: mueve dónde empieza en el eje vertical y cuánto se inclina.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes(8, 30, 'unidades', 'cobro');
          c.ln = { b: 0, m: 1 };
          const pinta = c.rep = () => { const { b, m } = c.ln; c.dibuja([{ f: x => b + m * x, col: 'a' }]); Object.assign(c.pt, { x: 8, y: b + 8 * m, ver: true }); c.pintaPunto(); };
          pinta(); T.camara([0, 3, 11], [0, 2, 0], 700);
          const mb = T.esfera({ r: 0.2, c: 'a', en: [-4.1, 0, 0.4] }), mm = T.esfera({ r: 0.2, c: 'blanco', en: [4.9, 0, 0.4] });
          T.arrastra(mb, { eje: 'y', de: 0, a: 10, paso: 1, valor: 0, nombre: 'Dónde empieza (fijo)', texto: v => `${v}`, mapa: c.sy, al: v => { c.ln.b = v; pinta(); } });
          T.arrastra(mm, { eje: 'y', de: 0, a: 3, paso: 0.5, valor: 1, nombre: 'Por cada unidad', texto: v => `${v}`, mapa: v => 0.5 + v, al: v => { c.ln.m = v; pinta(); } });
        },
        meta: { cumple: c => c.ln.b === 6 && c.ln.m === 2, bien: 'Lo fijo es donde la recta corta el eje: 6. Lo de cada unidad es su inclinación: 2. En 8 unidades llega a 6 + 16 = 22.', resuelve(c) { c.ln.b = 6; c.ln.m = 2; c.rep(); } },
      },
      9: {
        invita: 'Cada columna es lo que cobra el gimnasio: la parte oscura es fija y encima va lo de cada mes. Mueve el mando de los meses hasta que el cobro sea 150 mil.',
        pon(T, c) {
          c.muestra('col'); c.cb = { n: 2, tope: 230, unidad: 'meses', series: [{ fijo: 50, por: 20, nombre: '$C = 50 + 20m$' }] }; c.pintaCol();
          T.camara([0, 3.5, 10.5], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.3, 1.5] });
          T.arrastra(man, { eje: 'x', de: 1, a: 9, paso: 1, valor: 2, nombre: 'Meses', texto: v => `${v}`, mapa: v => -4 + (v - 1) * 0.9, al: v => { c.cb.n = v; c.pintaCol(); } });
        },
        meta: { cumple: c => c.cb.n === 5, bien: 'Con 5 meses: 50 + 20 · 5 = 150. El 50 no cambia, se paga una vez; el 20 va pegado a la m y se suma cada mes.', resuelve(c) { c.cb.n = 5; c.pintaCol(); } },
      },
    },
    'icf-ma-lineal-3': {
      0: {
        invita: 'Cada pareja de columnas es una fila de la tabla: A cobra 10 fijos y 2 por uso; B, 4 por uso. Agrega usos con el mando y busca dónde las dos columnas quedan iguales.',
        pon(T, c) {
          c.muestra('col'); c.cb = { n: 1, tope: 40, unidad: 'usos', series: [{ fijo: 10, por: 2, nombre: 'A' }, { fijo: 0, por: 4, nombre: 'B' }] }; c.pintaCol();
          T.camara([0, 3.5, 10.5], [0, 1.8, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [-4, 0.3, 1.5] });
          T.arrastra(man, { eje: 'x', de: 1, a: 9, paso: 1, valor: 1, nombre: 'Usos', texto: v => `${v}`, mapa: v => -4 + (v - 1) * 0.9, al: v => { c.cb.n = v; c.pintaCol(); } });
        },
        meta: { cumple: c => c.cb.n === 5, bien: 'Con 5 usos empatan: 10 + 2 · 5 = 20 y 4 · 5 = 20. Antes B es más barato; después, A.', resuelve(c) { c.cb.n = 5; c.pintaCol(); } },
      },
      3: {
        invita: 'El plan Libre cobra 2 500 por GB y el Fijo, 10 000 más 500 por GB. Corre la raya de los GB y busca dónde las dos rectas se cruzan.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes(10, 26000, 'GB', 'pesos');
          const A = g => 2500 * g, B = g => 10000 + 500 * g;
          c.dibuja([{ f: A, col: 'a' }, { f: B, col: 'd' }]);
          c.planes = { A, B, nombres: ['Libre', 'Fijo'], unidad: 'GB', u: 1 }; c.pintaCorte();
          T.camara([0, 3, 11.5], [0, 2.2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.05, 0.4] });
          T.arrastra(man, { eje: 'x', de: 0, a: 10, paso: 1, valor: 1, nombre: 'GB', texto: v => `${v} GB`, mapa: c.sx, al: v => { c.planes.u = v; c.pintaCorte(); } });
        },
        meta: { cumple: c => c.planes && c.planes.u === 5, bien: 'En 5 GB los dos cobran 12 500: ese cruce es el empate. Antes gana el Libre; después, el Fijo, que sube más despacio.', resuelve(c) { c.planes.u = 5; c.pintaCorte(); } },
      },
      9: {
        invita: 'A cobra 3 000 por copia; B, 7 000 fijos y 1 000 por copia. Corre la raya de las copias y busca la primera cantidad entera en que B ya sale más barato.',
        pon(T, c) {
          c.muestra('tab'); c.limpia(); c.ponEjes(8, 24000, 'copias', 'pesos');
          const A = u => 3000 * u, B = u => 7000 + 1000 * u;
          c.dibuja([{ f: A, col: 'a' }, { f: B, col: 'd' }]);
          c.planes = { A, B, nombres: ['A', 'B'], unidad: 'copias', u: 1 }; c.pintaCorte();
          T.camara([0, 3, 11.5], [0, 2.2, 0], 700);
          const man = T.esfera({ r: 0.2, c: 'blanco', en: [0, -0.05, 0.4] });
          T.arrastra(man, { eje: 'x', de: 0, a: 8, paso: 1, valor: 1, nombre: 'Copias', texto: v => `${v}`, mapa: c.sx, al: v => { c.planes.u = v; c.pintaCorte(); } });
        },
        meta: { cumple: c => c.planes && c.planes.u === 4, bien: 'Las rectas se cruzan en 3.5 copias, que no existen. Con 3, A cobra 9 000 y B 10 000; con 4, A cobra 12 000 y B 11 000: desde 4 conviene B.', resuelve(c) { c.planes.u = 4; c.pintaCorte(); } },
      },
    },
  },
};
