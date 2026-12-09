// Maqueta 3D del mundo «Datos y Gráficas» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Cuatro montajes sobre
// la mesa, y cada acto muestra uno: una gráfica de barras con su eje y sus rayas (las barras se suben con una asa), torres de
// cubos con una lámina de nivel (el promedio como reparto parejo), una cuadrícula de 100 casillas (porcentajes) y una torta de
// 36 tajadas de 10° (grados y partes del total).
TRES.escenas['icf-ma-datos'] = {
  titulo: 'Gráficas en 3D: arrastra para girar, sube las barras y mueve los mandos',
  camara: { en: [0, 6.5, 9.5], mira: [0, 1.2, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { lect: null };
    const COL = ['a', 'b', 'c', 'd', 'a1'];
    const ALTO = 3.4;   // alto de la gráfica en la escena

    // --- gráfica de barras: base, eje, rayas y hasta 5 barras ---
    const graf = c.graf = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: graf, redondo: 0.06 });
    T.caja({ t: [0.08, ALTO + 0.4, 0.08], c: 'gris', en: [-4.4, (ALTO + 0.4) / 2, -0.7], dentro: graf });
    c.rayas = []; c.rayaEtq = [];
    for (let j = 0; j < 8; j++) {
      c.rayas.push(T.caja({ t: [8.8, 0.025, 0.025], c: 'gris', en: [0, 0, -0.7], dentro: graf, sombra: false }));
      c.rayaEtq.push(T.etiqueta('', { en: [-4.85, 0, -0.7], cls: 'num' }));
    }
    c.pisoEtq = T.etiqueta('', { en: [-4.85, 0.05, -0.7], cls: 'num' });
    c.barras = []; c.nomEtq = [];
    for (let k = 0; k < 5; k++) {
      const b = T.caja({ t: [1, 1, 0.9], c: COL[k], en: [0, 0.5, 0], dentro: graf, redondo: 0.04 });
      c.barras.push(b);
      c.nomEtq.push(T.etiqueta('', { obj: b, off: [0, -0.3, 0.6], cls: 'eje' }));
      // tocar una barra: se lee siguiendo su punta hasta el eje
      T.toca(b, () => {
        if (!c.g.lee || k >= c.g.n) return;
        c.leidas.add(k);
        const h = c.alto(c.g.vals[k]);
        c.guia.position.y = h; T.ver(c.guia, true);
        T.dice(`${c.g.nombres[k]}: la punta llega a ${c.g.vals[k]} en el eje.`);
      });
    }
    c.guia = T.caja({ t: [8.8, 0.04, 0.04], c: 'oro', en: [0, 0, -0.2], dentro: graf, sombra: false });
    c.media = T.caja({ t: [8.8, 0.05, 1.2], c: 'b', en: [0, 0, 0], dentro: graf, opac: 0.45, sombra: false });
    c.mediana = T.caja({ t: [8.8, 0.05, 1.2], c: 'd', en: [0, 0, 0], dentro: graf, opac: 0.45, sombra: false });
    c.g = { vals: [], nombres: [], n: 0, piso: 0, max: 10, paso: 1, numeros: true, lee: false, lineas: false };
    c.leidas = new Set();
    c.alto = v => Math.max(0, (v - c.g.piso) / (c.g.max - c.g.piso)) * ALTO;
    c.xBarra = k => (k - (c.g.n - 1) / 2) * 1.8;
    function pintaG() {
      const g = c.g;
      c.barras.forEach((b, k) => {
        const ver = k < g.n; T.ver(b, ver); c.nomEtq[k].ver(ver && !!g.nombres[k]);
        if (!ver) return;
        const h = Math.max(0.001, c.alto(g.vals[k]));
        b.position.x = c.xBarra(k); b.scale.y = h; b.position.y = h / 2;
        c.nomEtq[k].off[1] = -h / 2 - 0.3;   // el nombre va debajo de la barra
        c.nomEtq[k].texto(g.nombres[k] || '');
      });
      let r = Math.floor(g.piso / g.paso) * g.paso + g.paso;
      c.rayas.forEach((ry, j) => {
        const v = r + j * g.paso, ver = v <= g.max + 1e-9;
        T.ver(ry, ver); c.rayaEtq[j].ver(ver && g.numeros && c.vista === 'graf');
        if (!ver) return;
        const y = c.alto(v); ry.position.y = y;
        c.rayaEtq[j].en && c.rayaEtq[j].en.set && c.rayaEtq[j].en.set(-4.85, y, -0.7);
        c.rayaEtq[j].texto(String(v));
      });
      c.pisoEtq.texto(`piso ${g.piso}`); c.pisoEtq.ver(g.piso !== 0 && c.vista === 'graf');
      // líneas del promedio y la mediana (lección 2)
      if (!g.n) return;
      const ord = g.vals.slice(0, g.n).sort((a, b) => a - b);
      const prom = ord.reduce((s, v) => s + v, 0) / (g.n || 1);
      const med = g.n % 2 ? ord[(g.n - 1) / 2] : (ord[g.n / 2 - 1] + ord[g.n / 2]) / 2;
      c.media.position.y = c.alto(prom); c.mediana.position.y = c.alto(med) + 0.03;
      T.ver(c.media, g.lineas); T.ver(c.mediana, g.lineas);
      c.prom = prom; c.med = med;
    }

    // --- torres de cubos con lámina de nivel (el promedio reparte parejo) ---
    const torres = c.torres = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: torres, redondo: 0.06 });
    const bandeja = T.caja({ t: [8.6, 0.12, 1.6], c: 'n1', en: [0, 0.06, 0], dentro: torres, redondo: 0.3 });
    const LADO = 0.24, SALTO = 0.26;
    c.cols = []; c.cubos = []; c.huecos = []; c.colEtq = [];
    for (let k = 0; k < 5; k++) {
      const col = T.grupo({ en: [0, 0.12, 0], dentro: torres });
      c.cols.push(col); c.cubos.push([]); c.huecos.push([]);
      for (let j = 0; j < 14; j++) {
        c.cubos[k].push(T.caja({ t: [0.7, LADO, 0.7], c: 'a', en: [0, LADO / 2 + j * SALTO, 0], dentro: col, redondo: 0.15 }));
        c.huecos[k].push(T.caja({ t: [0.7, LADO, 0.7], c: 'gris', en: [0, LADO / 2 + j * SALTO, 0], dentro: col, opac: 0.22, sombra: false }));
      }
      c.colEtq.push(T.etiqueta('', { obj: col, off: [0, -0.35, 0.9], cls: 'num' }));
    }
    c.nivel = T.caja({ t: [8.6, 0.04, 1.5], c: 'd', en: [0, 0.12, 0], dentro: torres, opac: 0.4, sombra: false });
    c.t = { vals: [], n: 0, nivel: 0, conNivel: false, ordenado: false, ordena: false, centro: -1 };
    c.xCol = (s, n) => (s - (n - 1) / 2) * 1.6;
    function pintaT() {
      const t = c.t;
      c.cols.forEach((col, k) => {
        const ver = k < t.n; T.ver(col, ver); c.colEtq[k].ver(ver);
        if (!ver) return;
        c.colEtq[k].texto(String(t.vals[k]));
        c.cubos[k].forEach((q, j) => {
          T.ver(q, j < t.vals[k]);
          if (j < t.vals[k]) T.color(q, k === t.centro ? 'd' : t.conNivel && j >= t.nivel ? 'b' : 'a');
        });
        c.huecos[k].forEach((q, j) => T.ver(q, t.conNivel && j >= t.vals[k] && j < t.nivel));
      });
      T.ver(c.nivel, t.conNivel); c.nivel.position.y = 0.12 + t.nivel * SALTO;
      c.sobran = 0; c.faltan = 0;
      for (let k = 0; k < t.n; k++) { const d = t.vals[k] - t.nivel; if (d > 0) c.sobran += d; else c.faltan -= d; }
    }
    // tocar la bandeja: las torres se ordenan de menor a mayor y la del centro se pinta de lima
    T.toca(bandeja, () => {
      const t = c.t; if (!t.ordena || t.ordenado) return;
      const orden = [...Array(t.n).keys()].sort((a, b) => t.vals[a] - t.vals[b] || a - b);
      orden.forEach((k, s) => T.anima(c.cols[k], { en: [c.xCol(s, t.n), 0.12, 0] }, 700));
      t.centro = orden[(t.n - 1) / 2]; t.ordenado = true; pintaT();
      T.dice('Ordenadas de menor a mayor. La del centro brilla.');
    });

    // --- cuadrícula de 100 casillas ---
    const cien = c.cien = T.grupo();
    T.caja({ t: [4.2, 0.16, 4.2], c: 'n', en: [0, -0.08, -0.4], dentro: cien, redondo: 0.06 });
    c.casillas = [];
    for (let k = 0; k < 100; k++) {
      const f = Math.floor(k / 10), col = k % 10;
      c.casillas.push(T.caja({ t: [0.32, 0.16, 0.32], c: 'gris', en: [-1.71 + col * 0.38, 0.08, 1.31 - f * 0.38], dentro: cien, redondo: 0.2 }));
    }
    c.pintadas = 0;
    function pintaC() {
      c.casillas.forEach((q, k) => { const on = k < c.pintadas; T.color(q, on ? 'b' : 'gris'); q.position.y = on ? 0.16 : 0.08; });
    }

    // --- torta de 36 tajadas de 10° ---
    const torta = c.torta = T.grupo({ en: [0, 0, -0.3] });
    T.cilindro({ r: 2, h: 0.14, c: 'n', en: [0, 0.07, 0], dentro: torta });
    c.tajadas = [];
    for (let k = 0; k < 36; k++) {
      const th = (k + 0.5) * Math.PI / 18;
      c.tajadas.push(T.caja({ t: [1.5, 0.18, 0.27], c: 'gris', en: [Math.cos(th) * 1.08, 0.25, -Math.sin(th) * 1.08], rot: [0, th, 0], dentro: torta, redondo: 0.2 }));
    }
    c.abiertas = 0;
    function pintaP() {
      c.tajadas.forEach((q, k) => { const on = k < c.abiertas; T.color(q, on ? 'c' : 'gris'); q.position.y = on ? 0.38 : 0.25; });
    }

    c.pinta = () => { pintaG(); pintaT(); pintaC(); pintaP(); if (c.lect && c.lee) c.lect.texto(c.lee()); };
    c.muestra = cual => {
      c.vista = cual;
      T.ver(graf, cual === 'graf'); T.ver(torres, cual === 'torres'); T.ver(cien, cual === 'cien'); T.ver(torta, cual === 'torta');
      c.rayaEtq.forEach(e => e.ver(false)); c.nomEtq.forEach(e => e.ver(false)); c.colEtq.forEach(e => e.ver(false)); c.pisoEtq.ver(false);
      c.g.n = cual === 'graf' ? c.g.n : 0; c.t.n = cual === 'torres' ? c.t.n : 0;
      T.ver(c.guia, false); c.lee = null; c.lect = null;
    };
    // pone una gráfica de barras nueva
    c.barrasDe = (vals, nombres, op = {}) => {
      c.muestra('graf');
      Object.assign(c.g, { vals: vals.slice(), nombres, n: vals.length, piso: 0, max: 10, paso: 1, numeros: true, lee: false, lineas: false }, op);
      c.leidas = new Set(); c.pinta();
    };
    c.torresDe = (vals, op = {}) => {
      c.muestra('torres');
      Object.assign(c.t, { vals: vals.slice(), n: vals.length, nivel: 0, conNivel: false, ordenado: false, ordena: false, centro: -1 }, op);
      c.cols.forEach((col, k) => { col.position.x = c.xCol(k, vals.length); });
      c.pinta();
    };
    // un rótulo grande arriba que se reescribe al mover
    c.lectura = (T2, fn, en = [0, 4.3, 0]) => { c.lect = T2.etiqueta('', { en, cls: 'grande' }); c.lee = fn; c.lect.texto(fn()); };
    // asa para subir la barra k
    c.asaBarra = (T2, k, op) => {
      const asa = T2.esfera({ r: 0.22, c: 'blanco', en: [c.xBarra(k), c.alto(c.g.vals[k]) + 0.25, 0.5], dentro: graf });
      return T2.arrastra(asa, { eje: 'y', mapa: v => c.alto(v) + 0.25, al: v => { c.g.vals[k] = v; c.pinta(); }, ...op });
    };
    // riel de adelante con un botón que se desliza (porcentaje, grados)
    c.riel = (T2, grupo, z, op) => {
      T2.caja({ t: [7, 0.08, 0.16], c: 'gris', en: [0, 0.05, z], dentro: grupo, sombra: false });
      const bot = T2.esfera({ r: 0.24, c: 'blanco', en: [-3.5, 0.2, z], dentro: grupo });
      return T2.arrastra(bot, { eje: 'x', mapa: v => -3.5 + 7 * (v - op.de) / (op.a - op.de), ...op });
    };
    c.muestra('graf');
    c.pinta();
    return c;
  },
  actos: {
    'icf-ma-datos-1': {
      3: {
        invita: 'Esta gráfica cuenta los huevos de tres días. Toca dos barras y sigue con la vista su punta hasta el eje: ¿qué número marca cada una?',
        pon(T, c) {
          c.barrasDe([20, 30, 10], ['lunes', 'martes', 'miércoles'], { max: 40, paso: 10, lee: true });
          T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
        },
        meta: { cumple: c => c.leidas.size >= 2, bien: 'Así se lee una barra: de la punta, derecho al eje. Las rayas van de 10 en 10, así que el lunes marca 20 y el martes 30.', resuelve(c) { c.leidas.add(0); c.leidas.add(1); } },
      },
      7: {
        invita: 'Aquí hay 100 casillas. Desliza el botón de adelante para pintar casillas hasta cubrir la mitad de la cuadrícula. ¿Cuántas pintaste?',
        pon(T, c) {
          c.muestra('cien'); c.pintadas = 0; c.pinta();
          T.camara([0, 7.5, 6], [0, 0, 0], 700);
          c.lectura(T, () => `${c.pintadas} de 100 = ${c.pintadas} %`, [0, 2.2, -0.4]);
          c.riel(T, c.cien, 2.6, { de: 0, a: 100, paso: 5, valor: 0, nombre: 'Casillas pintadas', texto: v => `${v} de 100`, al: v => { c.pintadas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.pintadas === 50, bien: 'La mitad de 100 son 50 casillas: el 50 %. Por ciento quiere decir de cada cien.', resuelve(c) { c.pintadas = 50; c.pinta(); } },
      },
      9: {
        invita: 'En esta gráfica de lluvia las rayas van de 50 en 50. Sube la barra del martes hasta la mitad entre la raya del 50 y la del 100.',
        pon(T, c) {
          c.barrasDe([50, 0, 25], ['lunes', 'martes', 'miércoles'], { max: 150, paso: 50 });
          T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
          c.lectura(T, () => `martes: ${c.g.vals[1]}`);
          c.asaBarra(T, 1, { de: 0, a: 150, paso: 5, valor: 0, nombre: 'Lluvia del martes', texto: v => `${v}` });
        },
        meta: { cumple: c => c.g.vals[1] === 75, bien: 'La mitad de un salto de 50 son 25: el martes vale 50 + 25 = 75. Primero la escala, después la barra.', resuelve(c) { c.g.vals[1] = 75; c.pinta(); } },
      },
      19: {
        invita: 'El coro empezó con 8 estudiantes. Sube la barra de hoy hasta 12 y mira qué parte de lo de antes creció.',
        pon(T, c) {
          c.barrasDe([8, 8], ['antes', 'hoy'], { max: 16, paso: 4 });
          T.camara([0, 5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => { const d = c.g.vals[1] - 8; return `cambio ${d >= 0 ? '+' : '−'}${Math.abs(d)} · $\\tfrac{${Math.abs(d)}}{8}$ = ${Math.round(Math.abs(d) / 8 * 100)} %`; });
          c.asaBarra(T, 1, { de: 0, a: 16, paso: 1, valor: 8, nombre: 'Estudiantes hoy', texto: v => `${v}` });
        },
        meta: { cumple: c => c.g.vals[1] === 12, bien: 'Entraron 4, y 4 comparado con los 8 del comienzo es la mitad: creció el 50 %.', resuelve(c) { c.g.vals[1] = 12; c.pinta(); } },
      },
      29: {
        invita: 'Cada tajada de esta torta mide 10°. Desliza el botón para abrir el sector hasta que ocupe la cuarta parte del círculo. ¿Cuántos grados mide?',
        pon(T, c) {
          c.muestra('torta'); c.abiertas = 0; c.pinta();
          T.camara([0, 7.5, 6.5], [0, 0, -0.3], 700);
          c.lectura(T, () => `${c.abiertas * 10}° = ${Math.round(c.abiertas * 1000 / 36) / 10} %`, [0, 2, -0.3]);
          c.riel(T, c.torta, 2.9, { de: 0, a: 36, paso: 1, valor: 0, nombre: 'Tajadas abiertas', texto: v => `${v * 10}°`, al: v => { c.abiertas = v; c.pinta(); } });
        },
        meta: { cumple: c => c.abiertas === 9, bien: 'Un cuarto de la vuelta: 360 entre 4 son 90°, nueve tajadas. Y 90 de 360 es el 25 %.', resuelve(c) { c.abiertas = 9; c.pinta(); } },
      },
    },
    'icf-ma-datos-2': {
      5: {
        invita: 'Ana, Bea y Ciro tienen 2, 11 y 5 láminas. Sube la lámina verde de nivel hasta que lo que sobra arriba alcance justo para llenar los huecos de abajo.',
        pon(T, c) {
          c.torresDe([2, 11, 5], { conNivel: true, nivel: 3 });
          T.camara([0, 5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => `sobran ${c.sobran} · faltan ${c.faltan}`);
          const asa = T.esfera({ r: 0.22, c: 'blanco', en: [3.6, 0.2, 0.9], dentro: c.torres });
          T.arrastra(asa, { eje: 'y', de: 0, a: 11, paso: 1, valor: 3, nombre: 'Nivel', texto: v => `${v} láminas`, mapa: v => 0.2 + v * 0.26, al: v => { c.t.nivel = v; c.pinta(); } });
        },
        meta: { cumple: c => c.t.nivel === 6, bien: 'En 6 sobran 5 y faltan 5: queda parejo. Es el promedio, 18 láminas entre 3 amigos.', resuelve(c) { c.t.nivel = 6; c.pinta(); } },
      },
      13: {
        invita: 'Estas cinco torres guardan los datos 3, 7, 4, 3 y 5, revueltos. Toca la bandeja para ordenarlas y mira cuál queda en el centro.',
        pon(T, c) {
          c.torresDe([3, 7, 4, 3, 5], { ordena: true });
          T.camara([0, 5, 9], [0, 1, 0], 700);
        },
        meta: { cumple: c => c.t.ordenado, bien: 'Ordenadas quedan 3, 3, 4, 5 y 7. La del centro, 4, es la mediana; el 3, que sale dos veces, es la moda.', resuelve(c) { c.t.ordenado = true; } },
      },
      21: {
        invita: 'Cinco sueldos parecidos, en millones: la franja cian es el promedio y la lima, la mediana. Sube el sueldo del centro hasta 22 y compara qué franja se mueve.',
        pon(T, c) {
          c.barrasDe([1, 2, 2, 2, 3], ['', '', '', '', ''], { max: 24, paso: 6, lineas: true });
          T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
          c.lectura(T, () => `promedio ${+c.prom.toFixed(1)} · mediana ${c.med}`);
          c.asaBarra(T, 2, { de: 2, a: 22, paso: 1, valor: 2, nombre: 'Un sueldo', texto: v => `${v} millones` });
        },
        meta: { cumple: c => c.g.vals[2] === 22, bien: 'La suma pasa a 30 y el promedio salta a 6, aunque nadie gana eso. La mediana se queda en 2: describe mejor al grupo.', resuelve(c) { c.g.vals[2] = 22; c.pinta(); } },
      },
    },
    'icf-ma-datos-3': {
      9: {
        invita: 'A vendió 90 y B vendió 96. Arrastra hacia arriba el piso del eje y mira cómo cambia el dibujo. Llévalo hasta que B parezca cuatro veces A.',
        pon(T, c) {
          c.barrasDe([90, 96], ['A · 90', 'B · 96'], { max: 100, paso: 20, piso: 0, numeros: false });
          T.camara([0, 5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => `en el dibujo: A mide ${90 - c.g.piso}, B mide ${96 - c.g.piso}`);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [-4.4, 0.1, -0.2], dentro: c.graf });
          T.arrastra(asa, { eje: 'y', de: 0, a: 88, paso: 2, valor: 0, nombre: 'Piso del eje', texto: v => `${v}`, mapa: v => 0.1 + v / 100 * 1.2, al: v => { c.g.piso = v; c.g.paso = v >= 80 ? 4 : 20; c.pinta(); } });
        },
        meta: { cumple: c => c.g.piso === 88, bien: 'Con el piso en 88, A mide 2 y B mide 8: parece 4 veces más. Pero los datos siguen en 90 y 96, solo 6 de diferencia.', resuelve(c) { c.g.piso = 88; c.g.paso = 4; c.pinta(); } },
      },
      19: {
        invita: 'En el curso A van en bici 14 de 35. El curso B tiene 60. Mueve la barra de B hasta que la parte pintada quede igual de alta que la de A.',
        pon(T, c) {
          // dos barras del 100 %: la altura es la parte del grupo, no la cantidad
          c.barrasDe([40, 14 / 60 * 100], ['A · 14 de 35', 'B'], { max: 100, paso: 20, numeros: true });
          c.bici = 14;
          T.camara([0, 5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => `A: 40 % · B: ${c.bici} de 60 = ${Math.round(c.bici / 60 * 1000) / 10} %`);
          c.asaBarra(T, 1, { de: 0, a: 60, paso: 1, valor: 14, nombre: 'En bici en B', texto: v => `${v} de 60`, mapa: v => c.alto(v / 60 * 100) + 0.25, al: v => { c.bici = v; c.g.vals[1] = v / 60 * 100; c.pinta(); } });
        },
        meta: { cumple: c => c.bici === 24, bien: 'El 40 % de 60: el 10 % son 6, y cuatro veces 6 son 24. Misma proporción, aunque B tenga más personas.', resuelve(c) { c.bici = 24; c.g.vals[1] = 40; c.pinta(); } },
      },
    },
  },
};
