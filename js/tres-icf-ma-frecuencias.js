// Maqueta 3D del mundo de frecuencias y gráficas (Matemáticas del Preicfes; spec 2026-12-09-clase-3d-narrada). Montajes sobre
// la mesa, y cada acto muestra uno: una urna de vidrio con papeletas que se sacan y se apilan (frecuencias), barras con eje
// (acumulada, eje que engaña, cantidades frente a porcentajes), una recta con datos y tramos (intervalos e histograma), una
// gráfica de líneas con un marcador que recorre los días y una torta de 40 tajadas.
TRES.escenas['icf-ma-frecuencias'] = {
  titulo: 'Frecuencias y gráficas en 3D: arrastra para girar, toca la urna y mueve los mandos',
  camara: { en: [0, 6.5, 9.5], mira: [0, 1.2, 0] },
  orbita: { thMax: 1.1, phMin: 0.35, phMax: 1.35, min: 7, max: 22 },
  monta(T) {
    T.piso({ y: 0 });
    const c = { lect: null, lee: null, vista: '' };
    const COL = ['a', 'b', 'c', 'd', 'a1'];
    const ALTO = 3.4;

    // --- urna con 12 papeletas de tres candidatos (A, B, C) ---
    const urnaG = c.urnaG = T.grupo();
    T.caja({ t: [10, 0.2, 4.4], c: 'n', en: [0, -0.1, 0], dentro: urnaG, redondo: 0.06 });
    const urna = T.cilindro({ r: 1, h: 2.2, c: 'b1', en: [-3.3, 1.1, 0], dentro: urnaG, opac: 0.25 });
    T.toro({ r: 1, grosor: 0.05, c: 'b', en: [-3.3, 2.2, 0], rot: [Math.PI / 2, 0, 0], dentro: urnaG });
    T.etiqueta('urna', { obj: urna, off: [0, 1.5, 0], cls: 'eje' });
    const SALE = ['A', 'B', 'A', 'C', 'A', 'A', 'B', 'C', 'A', 'B', 'C', 'A'];   // 6 de A, 3 de B, 3 de C
    const FILA = { A: -1.3, B: 0, C: 1.3 }, TONO = { A: 'a', B: 'c', C: 'd' };
    c.papel = SALE.map((q, k) => T.caja({ t: [0.5, 0.06, 0.34], c: TONO[q], dentro: urnaG, redondo: 0.3 }));
    // una placa por candidato, al comienzo de su fila (la etiqueta se esconde con el montaje)
    ['A', 'B', 'C'].forEach(q => { const pl = T.caja({ t: [0.3, 0.04, 0.4], c: TONO[q], en: [-1.6, 0.02, FILA[q]], dentro: urnaG }); T.etiqueta(q, { obj: pl, off: [0, 0.3, 0], cls: 'eje' }); });
    c.enUrna = k => [-3.3 + ((k * 37) % 7 - 3) * 0.18, 0.25 + k * 0.12, ((k * 53) % 5 - 2) * 0.22];
    c.sacadas = 0; c.cuenta = { A: 0, B: 0, C: 0 };
    T.toca(urna, () => {
      if (c.sacadas >= 12) { T.dice('La urna ya está vacía.'); return; }
      const k = c.sacadas++, q = SALE[k];
      T.anima(c.papel[k], { en: [-0.9 + c.cuenta[q] * 0.62, 0.05, FILA[q]] }, 650);
      c.cuenta[q]++;
      c.pinta();
    });

    // --- barras con eje y rayas (hasta 5) ---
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
      const b = T.caja({ t: [1, 1, 0.9], c: COL[k], dentro: graf, redondo: 0.04 });
      c.barras.push(b);
      c.nomEtq.push(T.etiqueta('', { obj: b, off: [0, -0.3, 0.6], cls: 'eje' }));
      T.toca(b, () => c.alTocar && c.alTocar(k));
    }
    c.g = { vals: [], nombres: [], colores: [], n: 0, piso: 0, max: 10, paso: 1, numeros: true };
    c.alto = v => Math.max(0, (v - c.g.piso) / (c.g.max - c.g.piso)) * ALTO;
    c.xBarra = k => (k - (c.g.n - 1) / 2) * 1.8;
    function pintaG() {
      const g = c.g;
      c.barras.forEach((b, k) => {
        const ver = k < g.n; T.ver(b, ver); c.nomEtq[k].ver(ver && !!g.nombres[k]);
        if (!ver) return;
        const h = Math.max(0.001, c.alto(g.vals[k]));
        b.position.x = c.xBarra(k); b.scale.y = h; b.position.y = h / 2;
        c.nomEtq[k].off[1] = -h / 2 - 0.3;
        c.nomEtq[k].texto(g.nombres[k] || '');
        T.color(b, g.colores[k] || COL[k]);
      });
      const r = Math.floor(g.piso / g.paso) * g.paso + g.paso;
      c.rayas.forEach((ry, j) => {
        const v = r + j * g.paso, ver = v <= g.max + 1e-9;
        T.ver(ry, ver); c.rayaEtq[j].ver(ver && g.numeros && c.vista === 'graf');
        if (!ver) return;
        const y = c.alto(v); ry.position.y = y;
        c.rayaEtq[j].en && c.rayaEtq[j].en.set && c.rayaEtq[j].en.set(-4.85, y, -0.7);
        c.rayaEtq[j].texto(String(v));
      });
      c.pisoEtq.texto(`piso ${g.piso}`); c.pisoEtq.ver(g.piso !== 0 && c.vista === 'graf');
    }

    // --- recta numérica con datos, tramos y barras de histograma ---
    const recta = c.recta = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: recta, redondo: 0.06 });
    T.caja({ t: [9.2, 0.06, 0.06], c: 'gris', en: [0, 0.12, 0.6], dentro: recta, sombra: false });
    c.r = { lo: 0, hi: 30 };
    c.X = v => -4.5 + 9 * (v - c.r.lo) / (c.r.hi - c.r.lo);
    c.marcas = []; c.marcaEtq = [];
    for (let j = 0; j < 7; j++) {
      c.marcas.push(T.caja({ t: [0.04, 0.24, 0.04], c: 'gris', en: [0, 0.16, 0.6], dentro: recta, sombra: false }));
      c.marcaEtq.push(T.etiqueta('', { en: [0, -0.15, 1], cls: 'num' }));
    }
    c.puntos = [];
    for (let k = 0; k < 12; k++) c.puntos.push(T.esfera({ r: 0.15, c: 'b', en: [0, 0.27, 0.6], dentro: recta }));
    c.bins = []; c.binEtq = [];
    for (let k = 0; k < 6; k++) {
      const b = T.caja({ t: [1, 1, 0.8], c: 'a', en: [0, 0.5, -0.4], dentro: recta, opac: 0.85, redondo: 0.03 });
      c.bins.push(b); c.binEtq.push(T.etiqueta('', { obj: b, off: [0, 0.3, 0], cls: 'num' }));
    }
    c.tramo = T.caja({ t: [1, 0.08, 1.2], c: 'c', en: [0, 0.1, 0.6], dentro: recta, opac: 0.45, sombra: false });
    c.corchete = T.caja({ t: [0.1, 0.7, 0.1], c: 'c', en: [0, 0.4, 0.6], dentro: recta });
    c.parent = T.toro({ r: 0.2, grosor: 0.05, c: 'c', en: [0, 0.35, 0.6], dentro: recta });
    c.h = { datos: [], ancho: 5, inicio: 5, tramo: null };
    function pintaR() {
      const h = c.h, enR = c.vista === 'recta';
      // marcas de la recta: cada `cada` unidades entre lo y hi (máx. 7); los números solo si `numeros`
      c.marcas.forEach((m, j) => {
        const v = c.r.lo + j * h.cada, ver = v <= c.r.hi && h.marcas;
        T.ver(m, ver); c.marcaEtq[j].ver(ver && enR && h.numeros);
        if (!ver) return;
        m.position.x = c.X(v);
        c.marcaEtq[j].en && c.marcaEtq[j].en.set && c.marcaEtq[j].en.set(c.X(v), -0.15, 1);
        c.marcaEtq[j].texto(String(v));
      });
      c.puntos.forEach((p, k) => {
        const ver = k < h.datos.length; T.ver(p, ver); if (!ver) return;
        const igualesAntes = h.datos.slice(0, k).filter(v => v === h.datos[k]).length;
        p.position.x = c.X(h.datos[k]); p.position.y = 0.27 + igualesAntes * 0.3;
      });
      // histograma: tramos [inicio + k·ancho, inicio + (k+1)·ancho)
      c.cuentas = [];
      c.bins.forEach((b, k) => {
        const a = h.inicio + k * h.ancho, z = a + h.ancho;
        const ver = h.hist && a < Math.max(...h.datos, -Infinity) + 1e-9;
        T.ver(b, !!ver); c.binEtq[k].ver(!!ver);
        if (!ver) return;
        const n = h.datos.filter(v => v >= a && v < z).length; c.cuentas.push(n);
        const alto = Math.max(0.001, n * 0.42);
        b.scale.x = c.X(z) - c.X(a) - 0.04; b.scale.y = alto;
        b.position.x = (c.X(a) + c.X(z)) / 2; b.position.y = alto / 2;
        c.binEtq[k].off[1] = alto / 2 + 0.3; c.binEtq[k].texto(String(n));
        T.color(b, k % 2 ? 'a' : 'b');
      });
      const t = h.tramo;
      [c.tramo, c.corchete, c.parent].forEach(o => T.ver(o, !!t));
      if (t) {
        c.tramo.scale.x = c.X(t[1]) - c.X(t[0]); c.tramo.position.x = (c.X(t[0]) + c.X(t[1])) / 2;
        c.corchete.position.x = c.X(t[0]); c.parent.position.x = c.X(t[1]);
      }
    }

    // --- gráfica de líneas: seis días ---
    const serie = c.serie = T.grupo();
    T.caja({ t: [10, 0.2, 3], c: 'n', en: [0, -0.1, 0], dentro: serie, redondo: 0.06 });
    const DIAS = [30, 25, 32, 40, 28, 35];
    const SX = d => -4 + (d - 1) * 1.6, SY = v => 0.3 + (v - 20) / 25 * 3;
    c.diasP = DIAS.map((v, k) => T.esfera({ r: 0.17, c: 'b', en: [SX(k + 1), SY(v), 0], dentro: serie }));
    c.tramos = DIAS.slice(1).map((v, k) => T.linea([[SX(k + 1), SY(DIAS[k]), 0], [SX(k + 2), SY(v), 0]], { r: 0.05, c: 'gris', dentro: serie }));
    DIAS.forEach((v, k) => T.etiqueta(`día ${k + 1}`, { obj: c.diasP[k], off: [0, -SY(v) - 0.25, 0.8], cls: 'num' }));
    c.poste = T.caja({ t: [0.05, 3.6, 0.05], c: 'd', en: [SX(1), 1.8, 0.05], dentro: serie, opac: 0.6, sombra: false });
    c.dia = 1;
    function pintaS() {
      c.poste.position.x = SX(c.dia);
      c.tramos.forEach((t, k) => {
        const sube = DIAS[k + 1] > DIAS[k], recorrido = k + 2 <= c.dia;
        T.color(t, !recorrido ? 'gris' : sube ? 'c' : 'a3');
      });
      c.diasP.forEach((p, k) => T.color(p, k + 1 === c.dia ? 'd' : 'b'));
    }
    c.DIAS = DIAS; c.SX = SX;

    // --- torta de 40 tajadas: aseo, mercado y bus ---
    const torta = c.torta = T.grupo({ en: [0, 0, -0.3] });
    T.cilindro({ r: 2, h: 0.14, c: 'n', en: [0, 0.07, 0], dentro: torta });
    c.tajadas = [];
    for (let k = 0; k < 40; k++) {
      const th = (k + 0.5) * Math.PI / 20;
      c.tajadas.push(T.caja({ t: [1.5, 0.18, 0.24], c: 'gris', en: [Math.cos(th) * 1.08, 0.25, -Math.sin(th) * 1.08], rot: [0, th, 0], dentro: torta, redondo: 0.2 }));
    }
    c.mercado = 0;
    function pintaP() {
      c.tajadas.forEach((q, k) => {
        const tono = k < 10 ? 'a' : k >= 30 ? 'd' : k < 10 + c.mercado ? 'c' : 'gris';
        T.color(q, tono); q.position.y = tono === 'gris' ? 0.2 : 0.3;
      });
    }

    c.pinta = () => {
      pintaG(); pintaR(); pintaS(); pintaP();
      c.papel.forEach((p, k) => { if (k >= c.sacadas) p.position.set(...c.enUrna(k)); });
      if (c.lect && c.lee) c.lect.texto(c.lee());
    };
    c.muestra = cual => {
      c.vista = cual; c.alTocar = null; c.lect = null; c.lee = null;
      T.ver(urnaG, cual === 'urna'); T.ver(graf, cual === 'graf'); T.ver(recta, cual === 'recta'); T.ver(serie, cual === 'serie'); T.ver(torta, cual === 'torta');
      if (cual !== 'graf') c.g.n = 0;
    };
    c.barrasDe = (vals, nombres, op = {}) => {
      c.muestra('graf');
      Object.assign(c.g, { vals: vals.slice(), nombres, colores: [], n: vals.length, piso: 0, max: 10, paso: 1, numeros: true }, op);
      c.pinta();
    };
    c.rectaDe = (lo, hi, op = {}) => {
      c.muestra('recta'); c.r = { lo, hi };
      Object.assign(c.h, { datos: [], ancho: 5, inicio: lo, tramo: null, hist: false, marcas: true, cada: 10, numeros: true }, op);
      c.pinta();
    };
    c.lectura = (T2, fn, en = [0, 4.3, 0]) => { c.lect = T2.etiqueta('', { en, cls: 'grande' }); c.lee = fn; c.lect.texto(fn()); };
    c.riel = (T2, grupo, z, op) => {
      T2.caja({ t: [7, 0.08, 0.16], c: 'gris', en: [0, 0.05, z], dentro: grupo, sombra: false });
      const bot = T2.esfera({ r: 0.24, c: 'blanco', en: [-3.5, 0.2, z], dentro: grupo });
      return T2.arrastra(bot, { eje: 'x', mapa: v => -3.5 + 7 * (v - op.de) / (op.a - op.de), ...op });
    };
    c.muestra('urna');
    c.pinta();
    return c;
  },
  actos: {
    'icf-ma-frecuencias-1': {
      1: {
        invita: 'Esta urna de vidrio tiene 12 papeletas de tres candidatos. Haz de jurado: toca la urna para sacarlas una por una y mira cómo crece cada fila.',
        pon(T, c) {
          c.muestra('urna'); c.sacadas = 0; c.cuenta = { A: 0, B: 0, C: 0 }; c.pinta();
          T.camara([0, 7, 8], [0, 0.6, 0], 700);
          c.lectura(T, () => `A ${c.cuenta.A} · B ${c.cuenta.B} · C ${c.cuenta.C}` + (c.sacadas === 12 ? ' · A: $\\tfrac{6}{12} = 0.5$' : ''), [0.8, 2.8, 0]);
        },
        meta: { cumple: c => c.sacadas === 12, bien: 'Las frecuencias absolutas son 6, 3 y 3, y suman las 12. A tiene 6 de 12: la mitad, su frecuencia relativa es 0.5.', resuelve(c) { c.sacadas = 12; c.cuenta = { A: 6, B: 3, C: 3 }; c.pinta(); } },
      },
      9: {
        invita: 'Estas barras ya cuentan las loncheras: banano 8, uva 3 y guayaba 6. Toca cada barra y compara: ¿cuántas loncheras hay en total?',
        pon(T, c) {
          c.barrasDe([8, 3, 6], ['banano', 'uva', 'guayaba'], { max: 10, paso: 2 });
          c.tocadas = new Set();
          c.alTocar = k => { c.tocadas.add(k); T.dice(`${c.g.nombres[k]}: ${c.g.vals[k]} loncheras`); c.pinta(); };
          T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
          c.lectura(T, () => c.tocadas.size === 3 ? 'total: $8 + 3 + 6 = 17$' : `tocadas ${c.tocadas.size} de 3`);
        },
        meta: { cumple: c => c.tocadas.size === 3, bien: 'Cada altura es una frecuencia absoluta. Juntas suman 17: todas las loncheras, ni una más ni una menos.', resuelve(c) { c.tocadas = new Set([0, 1, 2]); c.pinta(); } },
      },
      21: {
        invita: 'Las barras cuentan partidos con 0, 1, 2 y 3 goles. Mueve el botón de adelante y mira cómo la barra lima va sumando. Llévalo hasta 2 goles.',
        pon(T, c) {
          c.hasta = 0;
          const pon = () => {
            const f = [2, 4, 3, 1], ac = f.slice(0, c.hasta + 1).reduce((s, v) => s + v, 0);
            c.g.vals = [...f, ac]; c.g.colores = f.map((v, k) => (k <= c.hasta ? 'c' : 'gris')).concat('d');
            c.pinta();
          };
          c.barrasDe([2, 4, 3, 1, 2], ['0', '1', '2', '3', 'hasta'], { max: 10, paso: 2, numeros: false });
          pon();
          T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
          c.lectura(T, () => `hasta ${c.hasta} goles: ${c.g.vals[4]} partidos`);
          c.riel(T, c.graf, 1.2, { de: 0, a: 3, paso: 1, valor: 0, nombre: 'Hasta cuántos goles', texto: v => `${v}`, al: v => { c.hasta = v; pon(); } });
          c.ponAc = pon;
        },
        meta: { cumple: c => c.hasta === 2, bien: 'Hasta 2 goles: 2 + 4 + 3 = 9 partidos. La acumulada suma hacia adelante, y en el último llega al total, 10.', resuelve(c) { c.hasta = 2; c.ponAc(); } },
      },
    },
    'icf-ma-frecuencias-2': {
      5: {
        invita: 'La franja turquesa es el tramo [60, 70). Arrastra la ficha por la recta y busca el número más pequeño que entra al tramo, y mira qué le pasa al 70.',
        pon(T, c) {
          c.rectaDe(50, 80, { tramo: [60, 70] });
          c.ficha = 55;
          T.camara([0, 5.5, 7.5], [0, 0.4, 0.4], 700);
          c.lectura(T, () => `${c.ficha}: ${c.ficha >= 60 && c.ficha < 70 ? 'entra en [60, 70)' : c.ficha >= 70 ? 'pasa a [70, 80)' : 'queda por fuera'}`, [0, 2.4, 0]);
          const f = T.esfera({ r: 0.26, c: 'blanco', en: [c.X(55), 0.35, 0.6], dentro: c.recta });
          T.arrastra(f, { eje: 'x', de: 50, a: 80, paso: 1, valor: 55, nombre: 'Número', texto: v => `${v}`, mapa: v => c.X(v), al: v => { c.ficha = v; c.pinta(); } });
        },
        meta: { cumple: c => c.ficha === 60, bien: 'El 60 está junto al corchete y entra; el 59 no. El 70, junto al paréntesis, ya pertenece al tramo siguiente.', resuelve(c) { c.ficha = 60; c.pinta(); } },
      },
      11: {
        invita: 'Cada esfera es la edad de una de 12 personas. Mueve el mando del ancho de los tramos y mira cómo se rehacen las barras con los mismos datos.',
        pon(T, c) {
          c.rectaDe(5, 35, { datos: [7, 8, 11, 13, 15, 16, 17, 18, 19, 21, 24, 27], hist: true, ancho: 5, inicio: 5, cada: 5, numeros: false });
          T.camara([0, 5.5, 8.5], [0, 1, 0], 700);
          c.lectura(T, () => `ancho ${c.h.ancho}: ${c.cuentas.length} barras, la más alta junta ${Math.max(...c.cuentas)}`, [0, 4, 0]);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [3.2, 0.2, 1.3], dentro: c.recta });
          T.arrastra(asa, { eje: 'x', de: 5, a: 10, paso: 5, valor: 5, nombre: 'Ancho del tramo', texto: v => `${v} años`, mapa: v => 3.2 + (v - 5) * 0.2, al: v => { c.h.ancho = v; c.pinta(); } });
        },
        meta: { cumple: c => c.h.ancho === 10, bien: 'Con ancho 10 quedan tres barras y la del centro junta 7. Son las mismas 12 personas: solo cambió cómo se agruparon.', resuelve(c) { c.h.ancho = 10; c.pinta(); } },
      },
      21: {
        invita: 'La línea muestra seis días. Arrastra el marcador lima día por día y detente en el último día de la subida más larga sin parar.',
        pon(T, c) {
          c.muestra('serie'); c.dia = 1; c.pinta();
          T.camara([0, 4.5, 9], [0, 1.6, 0], 700);
          c.lectura(T, () => `día ${c.dia}: ${c.DIAS[c.dia - 1]}` + (c.dia > 1 ? (c.DIAS[c.dia - 1] > c.DIAS[c.dia - 2] ? ' · sube' : ' · baja') : ''), [0, 4.2, 0]);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [c.SX(1), 0.2, 0.9], dentro: c.serie });
          T.arrastra(asa, { eje: 'x', de: 1, a: 6, paso: 1, valor: 1, nombre: 'Día', texto: v => `día ${v}`, mapa: v => c.SX(v), al: v => { c.dia = v; c.pinta(); } });
        },
        meta: { cumple: c => c.dia === 4, bien: 'Del día 2 al 4 la línea sube dos tramos seguidos; del 4 al 5 cae. Esa es la racha más larga de subida.', resuelve(c) { c.dia = 4; c.pinta(); } },
      },
    },
    'icf-ma-frecuencias-3': {
      1: {
        invita: 'Norte vendió 210 y Sur 150, y el dibujo hace creer que Norte triplica a Sur. Baja el piso del eje con el mando y mira qué pasa con las alturas.',
        pon(T, c) {
          c.barrasDe([210, 150], ['Norte · 210', 'Sur · 150'], { max: 240, paso: 60, piso: 120 });
          T.camara([0, 5, 9], [0, 1.4, 0], 700);
          c.lectura(T, () => `en el dibujo Norte parece ${+((210 - c.g.piso) / (150 - c.g.piso)).toFixed(2)} veces Sur`);
          const asa = T.esfera({ r: 0.24, c: 'blanco', en: [-4.4, 0.1, -0.2], dentro: c.graf });
          T.arrastra(asa, { eje: 'y', de: 0, a: 120, paso: 30, valor: 120, nombre: 'Piso del eje', texto: v => `${v}`, mapa: v => 0.1 + v / 120 * 1.2, al: v => { c.g.piso = v; c.pinta(); } });
        },
        meta: { cumple: c => c.g.piso === 0, bien: 'Desde 0 cada barra mide su dato completo: 210 frente a 150 es 1.4 veces, no 3. Cortar el eje exagera.', resuelve(c) { c.g.piso = 0; c.pinta(); } },
      },
      9: {
        invita: 'En el curso 1 traen botella 28 de 80, y en el curso 2, 18 de 25. Toca una barra para cambiar de cantidades a porcentajes y compara otra vez.',
        pon(T, c) {
          c.pct = false;
          const pon = () => { c.g.vals = c.pct ? [35, 72] : [28, 18]; c.pinta(); };
          c.barrasDe([28, 18], ['curso 1 · de 80', 'curso 2 · de 25'], { max: 100, paso: 20 });
          c.alTocar = () => { c.pct = !c.pct; pon(); T.dice(c.pct ? 'En porcentaje: cada barra es la parte de su curso.' : 'En cantidades: cuántos, sin mirar el tamaño del curso.'); };
          T.camara([0, 5.5, 9.5], [0, 1.4, 0], 700);
          c.lectura(T, () => (c.pct ? '$28 \\div 80 = 35\\,\\%$ · $18 \\div 25 = 72\\,\\%$' : 'cantidades: 28 y 18'));
          c.ponPct = pon;
        },
        meta: { cumple: c => c.pct, bien: 'El curso 1 tiene más botellas, pero el curso 2 tiene una parte mayor: 72 % contra 35 %. Con grupos distintos se compara en porcentaje.', resuelve(c) { c.pct = true; c.ponPct(); } },
      },
      21: {
        invita: 'Cada tajada vale mil pesos de un gasto de 40 mil. Aseo y bus ya tienen las suyas. Desliza el botón para abrir el mercado hasta completar la torta.',
        pon(T, c) {
          c.muestra('torta'); c.mercado = 0; c.pinta();
          T.camara([0, 7.5, 6.5], [0, 0, -0.3], 700);
          c.lectura(T, () => `mercado: ${c.mercado} mil = ${c.mercado * 9}°`, [0, 2, -0.3]);
          c.riel(T, c.torta, 2.9, { de: 0, a: 20, paso: 1, valor: 0, nombre: 'Mercado', texto: v => `${v} mil`, al: v => { c.mercado = v; c.pinta(); } });
        },
        meta: { cumple: c => c.mercado === 20, bien: 'Mercado son 20 de 40 mil, la mitad: media vuelta, 180°. Con aseo y bus: 90 + 180 + 90 = 360°.', resuelve(c) { c.mercado = 20; c.pinta(); } },
      },
    },
  },
};
