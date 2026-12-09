// Maqueta 3D del mundo «Dispersión» (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Tres montajes sobre la mesa,
// y cada acto muestra uno: una recta con datos apilados, el promedio y la mediana como conos, y los cuadrados de las
// desviaciones parados sobre la recta (varianza); una fila de personas con Ana que se corre (percentil) y la caja de
// cuartiles que se arma al partir los datos; y un tablero con una nube de puntos, su línea de tendencia y la correlación r.
TRES.escenas['icf-ma-dispersion'] = {
  titulo: 'Dispersión en 3D: arrastra para girar, mueve los datos y mira la caja y la nube',
  camara: { en: [0, 6, 9.5], mira: [0, 1.2, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { lect: null, lee: null, vista: '' };
    const prom = a => a.reduce((s, v) => s + v, 0) / a.length;
    const mediana = a => { const o = a.slice().sort((x, y) => x - y), n = o.length; return n % 2 ? o[(n - 1) / 2] : (o[n / 2 - 1] + o[n / 2]) / 2; };
    c.prom = prom; c.mediana = mediana;

    // --- recta con datos ---
    const recta = c.recta = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: recta, redondo: 0.06 });
    T.caja({ t: [9.4, 0.06, 0.06], c: 'gris', en: [0, 0.12, 0.8], dentro: recta, sombra: false });
    c.r = { lo: 0, hi: 10, cada: 1 };
    c.X = v => -4.5 + 9 * (v - c.r.lo) / (c.r.hi - c.r.lo);
    c.u = () => 9 / (c.r.hi - c.r.lo);   // largo de una unidad en la escena
    c.marcas = []; c.marcaEtq = [];
    for (let j = 0; j < 11; j++) {
      c.marcas.push(T.caja({ t: [0.04, 0.24, 0.04], c: 'gris', en: [0, 0.16, 0.8], dentro: recta, sombra: false }));
      c.marcaEtq.push(T.etiqueta('', { en: [0, -0.15, 1.2], cls: 'num' }));
    }
    c.puntos = []; c.cuadros = [];
    for (let k = 0; k < 8; k++) {
      c.puntos.push(T.esfera({ r: 0.17, c: 'b', en: [0, 0.3, 0.8], dentro: recta }));
      c.cuadros.push(T.caja({ t: [1, 1, 0.04], c: 'c', en: [0, 0.5, -0.3], dentro: recta, opac: 0.35, sombra: false, redondo: 0.01 }));
    }
    c.conoMedia = T.cono({ r: 0.2, h: 0.4, c: 'b', en: [0, 0.3, 1.5], dentro: recta, etq: 'promedio', etqOff: [0, -0.4, 0.4] });
    c.conoMed = T.cono({ r: 0.2, h: 0.4, c: 'd', en: [0, 0.3, 2.1], dentro: recta, etq: 'mediana', etqOff: [0, -0.4, 0.4] });
    // la caja de los cuartiles y sus bigotes
    c.caja = T.caja({ t: [1, 0.6, 0.7], c: 'a', en: [0, 0.45, 0.8], dentro: recta, opac: 0.35, sombra: false });
    c.linMed = T.caja({ t: [0.06, 0.7, 0.74], c: 'd', en: [0, 0.45, 0.8], dentro: recta, sombra: false });
    c.bigote = T.caja({ t: [1, 0.05, 0.05], c: 'gris', en: [0, 0.45, 0.8], dentro: recta, sombra: false });
    c.d = { datos: [], cuadros: false, media: false, med: false, partes: 0, cajaDe: null };
    function pintaR() {
      const d = c.d, enR = c.vista === 'recta';
      c.marcas.forEach((m, j) => {
        const v = c.r.lo + j * c.r.cada, ver = v <= c.r.hi;
        T.ver(m, ver); c.marcaEtq[j].ver(ver && enR && v % (c.r.num || c.r.cada) === 0);
        if (!ver) return;
        m.position.x = c.X(v);
        c.marcaEtq[j].en && c.marcaEtq[j].en.set && c.marcaEtq[j].en.set(c.X(v), -0.15, 1.2);
        c.marcaEtq[j].texto(String(v));
      });
      const n = d.datos.length, m = n ? prom(d.datos) : 0;
      c.suma2 = 0;
      c.puntos.forEach((p, k) => {
        const ver = k < n; T.ver(p, ver); T.ver(c.cuadros[k], ver && d.cuadros);
        if (!ver) return;
        const v = d.datos[k], antes = d.datos.slice(0, k).filter(w => w === v).length;
        p.position.x = c.X(v); p.position.y = 0.3 + antes * 0.36;
        const brilla = d.partes >= 1 && v === d.cajaDe?.med || d.partes >= 2 && (v === d.cajaDe?.q1 || v === d.cajaDe?.q3);
        T.color(p, brilla ? 'd' : 'b');
        // cuadrado de la desviación: va del dato al promedio, parado sobre la recta
        const dv = v - m, s = Math.max(0.001, Math.abs(dv) * c.u());
        c.suma2 += dv * dv;
        const q = c.cuadros[k]; q.scale.x = s; q.scale.y = s; q.position.x = (c.X(v) + c.X(m)) / 2; q.position.y = s / 2 + 0.12;
        q.position.z = -0.3 - k * 0.02;
      });
      T.ver(c.conoMedia, d.media && n > 0); c.conoMedia.position.x = c.X(m);
      T.ver(c.conoMed, d.med && n > 0); c.conoMed.position.x = n ? c.X(mediana(d.datos)) : 0;
      const k = d.cajaDe, conCaja = d.partes >= 2 && k;
      [c.caja, c.bigote].forEach(o => T.ver(o, !!conCaja)); T.ver(c.linMed, d.partes >= 1 && !!k);
      if (k) {
        c.linMed.position.x = c.X(k.med);
        c.caja.scale.x = c.X(k.q3) - c.X(k.q1); c.caja.position.x = (c.X(k.q1) + c.X(k.q3)) / 2;
        c.bigote.scale.x = c.X(k.max) - c.X(k.min); c.bigote.position.x = (c.X(k.min) + c.X(k.max)) / 2;
      }
      c.media = m;
    }
    // tocar la mesa: el acto decide qué hace (cambiar de grupo, partir los datos…)
    T.toca(recta, () => c.alTocar && c.alTocar());

    // --- fila de 20 personas (cada una cuenta por 10) y Ana, que se corre ---
    const fila = c.fila = T.grupo();
    T.caja({ t: [10.4, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: fila, redondo: 0.06 });
    c.gente = [];
    for (let k = 0; k < 20; k++) {
      const p = T.grupo({ dentro: fila });
      T.cilindro({ r: 0.15, r2: 0.2, h: 0.7, c: 'gris', en: [0, 0.35, 0], dentro: p });
      T.esfera({ r: 0.15, c: 'gris', en: [0, 0.85, 0], dentro: p });
      c.gente.push(p);
    }
    c.ana = T.grupo({ dentro: fila });
    T.cilindro({ r: 0.18, r2: 0.24, h: 0.95, c: 'd', en: [0, 0.48, 0], dentro: c.ana });
    T.esfera({ r: 0.18, c: 'd', en: [0, 1.13, 0], dentro: c.ana });
    T.etiqueta('Ana', { obj: c.ana, off: [0, 1.65, 0], cls: 'eje' });
    c.debajo = 0;
    c.slotX = s => -4.6 + s * 0.46;
    function pintaF() {
      const m = c.debajo / 10;
      c.gente.forEach((p, k) => { p.position.x = c.slotX(k < m ? k : k + 1); T.color(p, k < m ? 'c' : 'gris'); });
      c.ana.position.x = c.slotX(m);
    }

    // --- tablero con nube de puntos: horas de estudio (0 a 6) y puntaje (0 a 100) ---
    const nube = c.nube = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: nube, redondo: 0.06 });
    T.caja({ t: [9, 4, 0.1], c: 'n1', en: [0, 2.1, -0.8], dentro: nube, opac: 0.5, sombra: false });
    const NX = h => -4 + h * 8 / 6, NY = p => 0.2 + p / 100 * 3.6;
    T.caja({ t: [8.4, 0.04, 0.04], c: 'gris', en: [0, 0.2, -0.65], dentro: nube, sombra: false, etq: 'horas', etqOff: [4.6, 0, 0] });
    T.caja({ t: [0.04, 3.8, 0.04], c: 'gris', en: [-4.1, 2.1, -0.65], dentro: nube, sombra: false, etq: 'puntaje', etqOff: [0, 2.2, 0] });
    const RUIDO = [3, -4, 1, -2, 4, -3, 2, -1, 3, -4, 1];
    c.nubeP = RUIDO.map(() => T.esfera({ r: 0.15, c: 'b', dentro: nube }));
    c.raroP = T.esfera({ r: 0.19, c: 'd', dentro: nube });
    c.tend = T.caja({ t: [1, 0.05, 0.05], c: 'c', en: [0, 1, -0.55], dentro: nube, sombra: false });
    c.n = { sentido: 1, ruido: 1, raro: null };
    function pintaN() {
      const n = c.n, xs = [], ys = [];
      RUIDO.forEach((e, k) => {
        const h = 1 + k * 0.5, p = 55 + n.sentido * 10 * (h - 3.5) + n.ruido * e * 2.5;
        xs.push(h); ys.push(p);
        c.nubeP[k].position.set(NX(h), NY(p), -0.5);
      });
      T.ver(c.raroP, n.raro != null);
      if (n.raro != null) { xs.push(6); ys.push(n.raro); c.raroP.position.set(NX(6), NY(n.raro), -0.5); }
      // correlación de Pearson y recta de mínimos cuadrados
      const mx = prom(xs), my = prom(ys);
      let sxy = 0, sxx = 0, syy = 0;
      xs.forEach((x, k) => { sxy += (x - mx) * (ys[k] - my); sxx += (x - mx) ** 2; syy += (ys[k] - my) ** 2; });
      c.rr = syy ? sxy / Math.sqrt(sxx * syy) : 0;
      const b = sxy / sxx, y0 = my + b * (0.6 - mx), y1 = my + b * (6.4 - mx);
      const A = [NX(0.6), NY(y0)], B = [NX(6.4), NY(y1)];
      c.tend.scale.x = Math.hypot(B[0] - A[0], B[1] - A[1]);
      c.tend.position.x = (A[0] + B[0]) / 2; c.tend.position.y = (A[1] + B[1]) / 2;
      c.tend.rotation.z = Math.atan2(B[1] - A[1], B[0] - A[0]);
    }
    T.toca(nube, () => c.alTocar && c.alTocar());

    c.pinta = () => { pintaR(); pintaF(); pintaN(); if (c.lect && c.lee) c.lect.texto(c.lee()); };
    c.muestra = cual => {
      c.vista = cual; c.alTocar = null; c.lect = null; c.lee = null;
      T.ver(recta, cual === 'recta'); T.ver(fila, cual === 'fila'); T.ver(nube, cual === 'nube');
    };
    c.rectaDe = (lo, hi, cada, op = {}) => {
      c.muestra('recta'); c.r = { lo, hi, cada, num: op.num || cada }; delete op.num;
      Object.assign(c.d, { datos: [], cuadros: false, media: false, med: false, partes: 0, cajaDe: null }, op);
      c.pinta();
    };
    c.nubeDe = op => { c.muestra('nube'); Object.assign(c.n, { sentido: 1, ruido: 1, raro: null }, op); c.pinta(); };
    c.lectura = (T2, fn, en = [0, 4.2, 0]) => { c.lect = T2.etiqueta('', { en, cls: 'grande' }); c.lee = fn; c.lect.texto(fn()); };
    c.redondo = v => +v.toFixed(2);
    c.muestra('recta');
    c.pinta();
    return c;
  },
  actos: {
    'icf-ma-dispersion-1': {
      3: {
        invita: 'Tres datos alrededor del 5. Mueve el mando para separarlos sin cambiar el promedio, y mira qué dice el rango. Sepáralos hasta que el rango sea 8.',
        pon(T, c) {
          c.sep = 1;
          const pon = () => { c.d.datos = [5 - c.sep, 5, 5 + c.sep]; c.pinta(); };
          c.rectaDe(0, 10, 1, { num: 5, media: true }); pon();
          T.camara([0, 5, 8.5], [0, 0.8, 0.4], 700);
          c.lectura(T, () => `datos ${c.d.datos.join(', ')} · promedio ${c.media} · rango ${2 * c.sep}`, [0, 3, 0]);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [3.6, 0.2, 1.4], dentro: c.recta });
          T.arrastra(asa, { eje: 'x', de: 1, a: 4, paso: 1, valor: 1, nombre: 'Separación', texto: v => `${v}`, mapa: v => 2.4 + v * 0.4, al: v => { c.sep = v; pon(); } });
          c.ponSep = pon;
        },
        meta: { cumple: c => c.sep === 4, bien: 'Con 1, 5 y 9 el rango es 9 − 1 = 8 y el promedio sigue en 5. El rango solo mira los extremos.', resuelve(c) { c.sep = 4; c.ponSep(); } },
      },
      5: {
        invita: 'Ahora cada dato levanta un cuadrado, con lado igual a su distancia al promedio. Mueve el mando hasta que los cuadrados sumen 8.',
        pon(T, c) {
          c.sep = 1;
          const pon = () => { c.d.datos = [5 - c.sep, 5, 5 + c.sep]; c.pinta(); };
          c.rectaDe(0, 10, 1, { num: 5, media: true, cuadros: true }); pon();
          T.camara([0, 4.5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => `cuadrados: ${c.sep ** 2} + 0 + ${c.sep ** 2} = ${c.suma2} · varianza ${c.redondo(c.suma2 / 3)}`, [0, 4.2, 0]);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [3.6, 0.2, 1.4], dentro: c.recta });
          T.arrastra(asa, { eje: 'x', de: 1, a: 4, paso: 1, valor: 1, nombre: 'Separación', texto: v => `${v}`, mapa: v => 2.4 + v * 0.4, al: v => { c.sep = v; pon(); } });
          c.ponSep = pon;
        },
        meta: { cumple: c => c.suma2 === 8, bien: 'Desviaciones −2, 0 y 2: sus cuadrados 4, 0 y 4 suman 8, y su promedio, 8 ÷ 3 ≈ 2.67, es la varianza.', resuelve(c) { c.sep = 2; c.ponSep(); } },
      },
      9: {
        invita: 'El grupo A es 2, 5, 5, 5, 8. Toca la mesa para cambiar al grupo B, que también va de 2 a 8, y compara el tamaño de los cuadrados.',
        pon(T, c) {
          c.grupo = 'A';
          const pon = () => { c.d.datos = c.grupo === 'A' ? [2, 5, 5, 5, 8] : [2, 2, 5, 8, 8]; c.pinta(); };
          c.rectaDe(0, 10, 1, { num: 5, media: true, cuadros: true }); pon();
          c.alTocar = () => { c.grupo = c.grupo === 'A' ? 'B' : 'A'; pon(); T.dice(`Grupo ${c.grupo}`); };
          T.camara([0, 4.5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => `grupo ${c.grupo} · rango 6 · desviación estándar ${c.redondo(Math.sqrt(c.suma2 / 5))}`, [0, 4.2, 0]);
          c.ponGrupo = pon;
        },
        meta: { cumple: c => c.grupo === 'B', bien: 'El rango es 6 en los dos, pero en B cuatro datos están a 3 del promedio: sus cuadrados son mayores. B está más disperso.', resuelve(c) { c.grupo = 'B'; c.ponGrupo(); } },
      },
      14: {
        invita: 'Seis tiros cayeron juntos cerca del 5. Arrastra el séptimo tiro hacia la derecha, hasta el 20, y compara cuál cono se mueve más.',
        pon(T, c) {
          c.raro = 5;
          const pon = () => { c.d.datos = [3, 4, 5, 5, 6, 7, c.raro]; c.pinta(); };
          c.rectaDe(0, 20, 2, { media: true, med: true, num: 10 }); pon();
          T.camara([0, 5, 8.5], [0, 0.8, 0.6], 700);
          c.lectura(T, () => `promedio ${c.redondo(c.media)} · mediana ${c.mediana(c.d.datos)}`, [0, 3, 0]);
          const asa = T.esfera({ r: 0.26, c: 'blanco', en: [c.X(5), 0.3, 0.3], dentro: c.recta });
          T.arrastra(asa, { eje: 'x', de: 5, a: 20, paso: 1, valor: 5, nombre: 'Séptimo tiro', texto: v => `${v}`, mapa: v => c.X(v), al: v => { c.raro = v; pon(); } });
          c.ponRaro = pon;
        },
        meta: { cumple: c => c.raro === 20, bien: 'La mediana se queda en 5: el raro cuenta como uno más a la derecha. El promedio salta a más de 7, porque lo arrastra.', resuelve(c) { c.raro = 20; c.ponRaro(); } },
      },
    },
    'icf-ma-dispersion-2': {
      3: {
        invita: 'En esta fila hay 200 personas: cada figura cuenta por 10. Arrastra a Ana hasta que 150 queden por debajo de ella y mira qué percentil le toca.',
        pon(T, c) {
          c.muestra('fila'); c.debajo = 50; c.pinta();
          T.camara([0, 4.5, 8], [0, 0.6, 0], 700);
          c.lectura(T, () => `por debajo: ${c.debajo} de 200 = ${c.debajo / 2} % · percentil ${c.debajo / 2}`, [0, 2.8, 0]);
          T.arrastra(c.ana, { eje: 'x', de: 0, a: 200, paso: 10, valor: 50, nombre: 'Personas por debajo de Ana', texto: v => `${v}`, mapa: v => c.slotX(v / 10), al: v => { c.debajo = v; c.pinta(); } });
        },
        meta: { cumple: c => c.debajo === 150, bien: '150 de 200 son el 75 %: Ana está en el percentil 75. No es su nota, es su lugar en la fila.', resuelve(c) { c.debajo = 150; c.pinta(); } },
      },
      7: {
        invita: 'Estos son siete datos en orden. Toca la mesa para partirlos por la mitad, y tócala otra vez para partir cada mitad. Mira qué caja aparece.',
        pon(T, c) {
          c.rectaDe(0, 15, 3, { datos: [2, 3, 5, 6, 9, 11, 14], cajaDe: { min: 2, q1: 3, med: 6, q3: 11, max: 14 } });
          c.alTocar = () => { if (c.d.partes < 2) c.d.partes++; c.pinta(); T.dice(c.d.partes === 1 ? 'El del medio, con tres a cada lado: la mediana.' : 'El medio de cada mitad: los cuartiles. Entre ellos, la caja.'); };
          T.camara([0, 4.5, 8], [0, 0.6, 0.6], 700);
          c.lectura(T, () => ['siete datos en orden', 'mediana 6', 'caja de 3 a 11 · mide 8'][c.d.partes], [0, 2.6, 0]);
        },
        meta: { cumple: c => c.d.partes === 2, bien: 'La mediana es 6; las mitades 2, 3, 5 y 9, 11, 14 tienen medios 3 y 11. La caja va de 3 a 11 y mide 8: guarda la mitad central.', resuelve(c) { c.d.partes = 2; c.pinta(); } },
      },
    },
    'icf-ma-dispersion-3': {
      3: {
        invita: 'Cada punto es una persona: horas de estudio y puntaje. Toca la nube para voltear su rumbo y mira qué hace la línea de tendencia.',
        pon(T, c) {
          c.nubeDe({ sentido: 1, ruido: 1 });
          c.alTocar = () => { c.n.sentido *= -1; c.pinta(); T.dice(c.n.sentido > 0 ? 'Los puntos suben: correlación positiva.' : 'Los puntos bajan: correlación negativa.'); };
          T.camara([0, 3.5, 9.5], [0, 2, 0], 700);
          c.lectura(T, () => `r = ${c.redondo(c.rr)}`, [3, 4.4, -0.5]);
        },
        meta: { cumple: c => c.n.sentido === -1, bien: 'Si la nube baja de izquierda a derecha, la línea de tendencia baja y r es negativo: a más de una, menos de la otra.', resuelve(c) { c.n.sentido = -1; c.pinta(); } },
      },
      5: {
        invita: 'Esta nube sube, pero algo regada. Mueve el mando de dispersión y mira cómo cambia r. Llévala hasta que todos los puntos queden en línea.',
        pon(T, c) {
          c.nubeDe({ sentido: 1, ruido: 2 });
          T.camara([0, 3.5, 9.5], [0, 2, 0], 700);
          c.lectura(T, () => `r = ${c.redondo(c.rr)}`, [3, 4.4, -0.5]);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [3.4, 0.2, 1.2], dentro: c.nube });
          T.arrastra(asa, { eje: 'x', de: 0, a: 3, paso: 1, valor: 2, nombre: 'Dispersión', texto: v => `${v}`, mapa: v => 3.4 + v * 0.4, al: v => { c.n.ruido = v; c.pinta(); } });
        },
        meta: { cumple: c => c.n.ruido === 0, bien: 'Todos en línea y subiendo: r = 1. Entre más regados, más se acerca r a 0. El signo dice el sentido; el tamaño, la fuerza.', resuelve(c) { c.n.ruido = 0; c.pinta(); } },
      },
      9: {
        invita: 'El punto lima es alguien que estudió 6 horas. Arrástralo hacia abajo, hasta un puntaje de 20, y mira si la correlación cambia de signo.',
        pon(T, c) {
          c.nubeDe({ sentido: 1, ruido: 1, raro: 90 });
          T.camara([0, 3.5, 9.5], [0, 2, 0], 700);
          c.lectura(T, () => `r = ${c.redondo(c.rr)}`, [3, 4.4, -0.5]);
          T.arrastra(c.raroP, { eje: 'y', de: 20, a: 90, paso: 10, valor: 90, nombre: 'Puntaje del punto raro', texto: v => `${v}`, mapa: v => 0.2 + v / 100 * 3.6, al: v => { c.n.raro = v; c.pinta(); } });
        },
        meta: { cumple: c => c.n.raro === 20, bien: 'El punto raro debilita la correlación, pero no la vuelve negativa: la nube sigue subiendo. Un solo dato no cambia el rumbo.', resuelve(c) { c.n.raro = 20; c.pinta(); } },
      },
    },
  },
};
