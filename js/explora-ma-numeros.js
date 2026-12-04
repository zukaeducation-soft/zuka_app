// Preicfes · Matemáticas · mundo icf-ma-numeros: la explicación de sus lecciones con la escena en la mano (spec 2026-12-03-ma-hilo).
// Cambia pasos de las explicaciones ya escritas con xpCambia (js/explora-simula.js), sin tocar sus archivos.
// Tres puestas en escena: la curadora del museo de escalas (fracciones, decimales y potencias de diez), la encuestadora de la
// feria de clubes (conjuntos y diagramas) y la pelota que baja por la escalera (sucesiones y límites).
(() => {
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = e => (e < 0 ? '⁻' : '') + String(Math.abs(e)).split('').map(d => SUP[+d]).join('');
  const rail = (K, x0, x1, y, n) => {
    let s = K.l(x0, y, x1, y, 'lm gr');
    for (let i = 0; i <= n; i++) { const x = x0 + i / n * (x1 - x0); s += K.l(x, y - 3, x, y + 3, 'lm'); }
    return s;
  };
  const primer = (txt, conecta) => old => ({ ...old, conecta, momentos: old.momentos.map((m, i) => (i ? m : { ...m, dice: txt })) });
  // «Así lo pregunta el examen»: la figura del problema va en la hoja (en `en` de la muestra o en el paso «Tu turno»);
  // `fig` en un momento la redibuja con ese n.
  const conFigura = (figura, figs = {}) => old => (old.tipo === 'muestra'
    ? { ...old, en: { ...old.en, figura }, momentos: old.momentos.map((m, i) => (figs[i] ? { ...m, fig: figs[i] } : m)) }
    : { ...old, figura });

  // ═════════════ Lección 1 · el museo de escalas ═════════════
  // La regla del museo: de lo diminuto a lo enorme, cada raya es una potencia de diez.
  const MUSEO = [['virus', -7], ['hormiga', -3], ['persona', 0], ['montaña', 3], ['país', 6]];
  const reglaMuseo = (v, K) => {
    const x = e => 30 + (e + 8) / 15 * 280;
    let s = K.r(20, 54, 300, 22, 'fc', 11);
    for (let e = -8; e <= 7; e++) s += K.l(x(e), 59, x(e), 71, 'lm') + (e % 2 === 0 ? K.t(x(e), 96, `10${sup(e)}`, 's tm') : '');
    MUSEO.slice(0, v.k).forEach(([n, e], i) => { s += K.c(x(e), 65, 6, 'fA') + K.t(x(e), 40 - (i % 2) * 14, n, 's ta'); });
    if (v.t) s += K.t(170, 128, v.t, 's tg');
    return s;
  };
  const barra8 = (v, K) => {
    let s = K.t(30, 30, 'una barra en 8 pedazos iguales', 's tm', 'start') + K.r(30, 40, 280, 40, 'fc', 4) + K.r(30, 40, v.n * 35, 40, 'fa', 4);
    for (let i = 1; i < 8; i++) s += K.l(30 + i * 35, 40, 30 + i * 35, 80, 'lm');
    return s + K.t(170, 126, `${v.n}/8`, 'b ta');
  };
  const cien = (v, K) => {
    let s = '';
    for (let i = 0; i < 100; i++) s += K.r(110 + (i % 10) * 12 + 0.5, 14 + Math.floor(i / 10) * 12 + 0.5, 11, 11, i < v.s * 5 ? 'fa' : 'fc', 1);
    for (let r = 1; r < 20; r++) if (r % 2) s += K.l(110 + 60, 14 + Math.floor(r / 2) * 12, 110 + 60, 26 + Math.floor(r / 2) * 12, 'lm');
    return s + rail(K, 30, 310, 170, 20) + K.t(30, 156, 'franjas de 5 casillas', 's tm', 'start');
  };
  const dosBarras = (v, K) => {
    const X = q => 40 + q * 270;
    let s = K.t(20, 46, '1/3', 'b tg', 'start') + K.t(20, 96, '1/4', 'b ta', 'start');
    s += K.r(40, 26, 270, 30, 'fc', 4) + K.r(40, 26, 90, 30, 'fg', 4) + K.r(40, 76, 270, 30, 'fc', 4) + K.r(40, 76, 67.5, 30, 'fa', 4);
    for (let i = 1; i < v.k; i++) s += K.l(X(i / v.k), 26, X(i / v.k), 106, 'lr');
    return s + rail(K, 38, 302, 150, 22) + K.t(170, 136, `${v.k} partes`, 's tm');
  };
  const coma = (v, K) => {
    const dig = '40000', x0 = 85;
    let s = K.t(170, 24, 'una vuelta a la Tierra: unos 40 000 km', 's tm');
    dig.split('').forEach((d, i) => { s += K.r(x0 + i * 34, 40, 30, 34, 'fa', 6) + K.t(x0 + i * 34 + 15, 63, d, 'b'); });
    const cx = x0 + v.c * 34 - 2;
    return s + K.l(cx, 80, cx, 88, 'lf') + K.c(cx, 78, 4.5, 'fF');
  };
  // La figura del examen: dos tamaños en la regla del museo (de 10⁻⁷ a 10⁻¹ m). a y b: [nombre, corto, número, exponente];
  // n = 1 los números de adelante, 2 las potencias, 3 olvidar la potencia, 4 dividir al revés, 5 la respuesta.
  const escalaFig = (a, b) => (K, n) => {
    const X = q => 30 + (q + 7) / 6 * 280, lg = o => o[3] + Math.log10(o[2]), xa = X(lg(a)), xb = X(lg(b));
    const fmt = q => String(Number(q.toPrecision(4)));
    let s = K.t(90, 16, `${a[1]}: ${a[2]} · 10${sup(a[3])} m`, 's ta') + K.t(250, 16, `${b[1]}: ${b[2]} · 10${sup(b[3])} m`, 's tg');
    s += K.r(24, 66, 292, 14, 'fc', 7);
    for (let e = -7; e <= -1; e++) s += K.l(X(e), 62, X(e), 84, 'lm') + K.t(X(e), 100, `10${sup(e)}`, 's tm');
    s += K.l(xa, 56, xa, 66, 'lm') + K.t(xa, 52, a[0], 's ta') + K.c(xa, 73, 6, 'fa');
    s += K.l(xb, 42, xb, 66, 'lm') + K.t(xb, 38, b[0], 's tg') + K.c(xb, 73, 6, 'fg');
    const veces = b[2] / a[2], pot = b[3] - a[3];
    if (n === 1) s += K.t(170, 136, `adelante: ${b[2]} ÷ ${a[2]} = ${fmt(veces)}`, 's ta');
    if (n === 2) s += K.l(X(a[3]), 112, X(b[3]), 112, 'lg gr') + K.l(X(a[3]), 107, X(a[3]), 117, 'lg') + K.l(X(b[3]), 107, X(b[3]), 117, 'lg')
      + K.t(170, 136, `potencias: 10${sup(b[3])} ÷ 10${sup(a[3])} = 10${sup(pot)}`, 's tg');
    if (n === 3) { const xg = X(lg(a) + Math.log10(veces)); s += K.c(xg, 73, 5, 'ff') + K.ar(xa, 112, xg, 112, 'lf') + K.t(170, 136, `solo × ${fmt(veces)}: no alcanza al ${b[1]}`, 's tf'); }
    if (n === 4) s += K.ar(xb, 112, xa, 112, 'lf') + K.t(170, 136, `al revés: ${a[2]} · 10${sup(a[3])} ÷ (${b[2]} · 10${sup(b[3])}) = ${fmt(1 / (veces * 10 ** pot))}`, 's tf');
    if (n === 5) s += K.ar(xa, 112, xb, 112, 'lo') + K.t(170, 136, `× ${fmt(veces)} y × 10${sup(pot)}: ${fmt(veces * 10 ** pot)} veces`, 's to');
    return s;
  };

  xpCambia('icf-ma-numeros-1', {
    '^': xpMira('dibujo', 'La curadora del **museo de escalas** ordena sus piezas en una regla donde cada raya es diez veces la anterior.', { dib: reglaMuseo, v: { k: 0, t: '' }, alto: 146 }, [
      ['En «Potencias de diez» viste que cada cero de más multiplica por diez: esa es la regla del museo.', {}],
      ['Un virus mide cerca de una diezmillonésima de metro: va muy a la izquierda.', { k: 1, t: 'virus: 10⁻⁷ m' }],
      ['Una hormiga, unas milésimas; una persona, cerca de un metro.', { k: 3, t: 'hormiga: 10⁻³ · persona: 10⁰' }],
      ['Una montaña, miles de metros; un país, millones.', { k: 5, t: 'montaña: 10³ · país: 10⁶' }],
      ['Con fracciones, decimales y potencias de diez, todo cabe en la misma regla.', { t: 'de lo diminuto a lo enorme' }],
    ], 'Cada raya de la regla es una potencia de diez: diez veces la anterior.'),
    'Una barra está partida en 8 pedazos': xpHaz('dibujo', 'La barra está partida en **8** pedazos iguales. Arrastra el borde de lo pintado hasta que la barra muestre **0.625**.', {
      dib: barra8, v: { n: 0 }, alto: 140, metas: { n: 5 },
      manijas: [{ k: 'n', min: 0, max: 8, paso: 1, cara: 'h', en: v => [30 + v.n * 35, 96], de: x => (x - 30) / 35 }],
      lee: v => `$\\tfrac{${v.n}}{8} = ${v.n} \\div 8 = ${v.n / 8}$`, dice: v => (v.n ? `${v.n} de 8 pedazos: divide ${v.n} entre 8.` : 'Arrastra el borde: cada pedazo es un octavo.'),
    }, '$\\tfrac{5}{8} = 5 \\div 8 = 0.625$: la raya de la fracción es una división.'),
    'Pon 9/20 como decimal': xpHaz('dibujo', 'La cuadrícula de 100 casillas está partida en **20** franjas de 5. Pinta las franjas de **3/20** y mira qué porcentaje es.', {
      dib: cien, v: { s: 0 }, alto: 186, metas: { s: 3 },
      manijas: [{ k: 's', min: 0, max: 20, paso: 1, cara: 'h', en: v => [30 + v.s * 14, 170], de: x => (x - 30) / 14 }],
      lee: v => `$\\tfrac{${v.s}}{20} = \\tfrac{${v.s * 5}}{100} = ${v.s * 5}\\,\\%$`, dice: v => `${v.s} franjas de 20 son ${v.s * 5} casillas de 100.`,
    }, '$\\tfrac{3}{20} = \\tfrac{15}{100} = 0.15 = 15\\,\\%$: amplificar a 100 da el porcentaje.'),
    'Pon 1/4 + 1/6': xpHaz('dibujo', 'Para sumar **1/3 + 1/4** hay que cortar las dos barras en partes del mismo tamaño. Corre los cortes hasta que los dos bordes caigan en una raya.', {
      dib: dosBarras, v: { k: 2 }, alto: 168, cumple: v => v.k % 12 === 0, sol: { k: 12 },
      manijas: [{ k: 'k', min: 2, max: 24, paso: 1, cara: 'h', en: v => [38 + (v.k - 2) * 12, 150], de: x => (x - 38) / 12 + 2 }],
      lee: v => (v.k % 12 ? `$${v.k}$ partes` : `$\\tfrac13 + \\tfrac14 = \\tfrac{${v.k / 3}}{${v.k}} + \\tfrac{${v.k / 4}}{${v.k}} = \\tfrac{${7 * v.k / 12}}{${v.k}}$`),
      dice: v => (v.k % 12 ? 'Algún borde aún queda entre dos rayas.' : 'Los dos bordes caen en una raya: ya se pueden sumar.'),
    }, '$\\tfrac13 + \\tfrac14 = \\tfrac{4}{12} + \\tfrac{3}{12} = \\tfrac{7}{12}$: partes del mismo tamaño.'),
    'Pon el exponente de 950 000': xpHaz('dibujo', 'Corre la coma de **40 000** hasta que adelante quede un número entre 1 y 10, y mira cómo sube el exponente.', {
      dib: coma, v: { c: 5 }, alto: 120, metas: { c: 1 },
      manijas: [{ k: 'c', min: 1, max: 5, paso: 1, cara: 'h', en: v => [85 + v.c * 34 - 2, 104], de: x => (x - 85 + 2) / 34 }],
      lee: v => `$40\\,000 = ${(40000 / 10 ** (5 - v.c)).toString()} \\cdot 10^{${5 - v.c}}$`,
      dice: v => `La coma corrió ${5 - v.c} lugares a la izquierda.`,
    }, '$40\\,000 = 4 \\cdot 10^4$: cada lugar a la izquierda sube el exponente en uno.'),
    'Una célula mide': conFigura({ alto: 148, alt: 'Una regla de potencias de diez con la célula entre 10⁻⁵ y 10⁻⁴ m y el grano de arena entre 10⁻⁴ y 10⁻³ m.', dib: escalaFig(['célula', 'célula', 2, -5], ['grano de arena', 'grano', 5, -4]) }, { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 }),
    'Un glóbulo rojo mide': conFigura({ alto: 148, alt: 'Una regla de potencias de diez con el glóbulo rojo entre 10⁻⁶ y 10⁻⁵ m y la hormiga entre 10⁻³ y 10⁻² m.', dib: escalaFig(['glóbulo rojo', 'glóbulo', 8, -6], ['hormiga', 'hormiga', 4, -3]) }),
    '$': xpMira('dibujo', 'La curadora cerró la sala: cada pieza quedó en su potencia. En la escalera del museo esas fracciones vuelven, cada vez más pequeñas.', { dib: reglaMuseo, v: { k: 5, t: '' }, alto: 146 }, [
      ['Fracción, decimal o potencia: el mismo número se puede escribir de varias formas.', { t: 'mismo número, otra forma' }],
      ['Para comparar, todo a decimal; para lo enorme o lo diminuto, potencias de diez.', { t: 'comparar: a decimal' }],
      ['En «Sucesiones y sus límites», una pelota que rebota a la mitad deja alturas cada vez menores.', { t: '8, 4, 2, …' }],
      ['Esas alturas son fracciones que se acercan a cero sin llegar nunca.', { k: 1, t: 'se acercan a cero' }],
    ], 'Las fracciones de hoy son los pasos de las sucesiones de mañana.'),
  });
  { const L = EXPLORA['icf-ma-numeros-1']; L.pasos[1].conecta = 'icf-ma-potencias-2'; L.pasos[L.pasos.length - 2].prepara = 'icf-ma-numeros-3'; }

  // ═════════════ Lección 2 · la feria de los clubes ═════════════
  const vennCuenta = (v, K) => {
    let s = K.r(20, 10, 300, 128, 'fn', 8) + K.c(130, 74, 54, 'fa') + K.c(210, 74, 54, 'fg');
    s += K.t(78, 30, 'dibujo: 14', 's ta') + K.t(262, 30, 'robótica: 11', 's tg');
    const i = Math.round(v.i);
    s += K.t(104, 80, 14 - i, 'b') + K.t(170, 80, i, 'b') + K.t(236, 80, 11 - i, 'b');
    return s + rail(K, 40, 304, 172, 11) + K.t(40, 158, 'los de los dos', 's tm', 'start');
  };
  const OPS = ['P ∪ Q', 'P ∩ Q', 'P − Q', 'Q − P'];
  const LET = [['a', 'p', 112, 64], ['o', 'p', 112, 96], ['e', 'pq', 170, 80], ['i', 'q', 228, 80]];
  const enOp = (op, z) => [z !== '', z === 'pq', z === 'p', z === 'q'][op];
  const vennOp = (v, K) => {
    let s = K.r(20, 10, 300, 128, 'fn', 8) + K.c(140, 80, 54, 'fn la') + K.c(200, 80, 54, 'fn lg') + K.t(84, 32, 'P', 'b ta') + K.t(256, 32, 'Q', 'b tg');
    LET.forEach(([l, z, x, y]) => { const on = enOp(v.op, z); s += K.c(x, y, 12, on ? 'fA' : 'fc') + K.t(x, y + 5, l, on ? 'b' : 's tm'); });
    s += rail(K, 60, 280, 172, 3);
    OPS.forEach((o, i) => { s += K.t(60 + i * 220 / 3, 196, o, v.op === i ? 's ta' : 's tm'); });
    return s;
  };
  const franjas = (v, K) => {
    const u = 6, x0 = 20, X = q => x0 + q * u;
    let s = K.t(X(0), 30, 'cine: 28', 's ta', 'start') + K.r(X(0), 36, 28 * u, 24, 'fa', 4);
    s += K.t(X(v.o), 82, 'teatro: 22', 's tg', 'start') + K.r(X(v.o), 88, 22 * u, 24, 'fg', 4);
    const cub = Math.max(28, v.o + 22);
    return s + K.l(X(0), 126, X(cub), 126, 'lf gr') + K.t(X(cub), 120, `cubierto: ${cub}`, 's tm', 'end');
  };
  const TP = { C: [150, 84, 62], r: 24 };
  const tpPos = v => [54 + 16 * v.i, 26 + 8 * v.j];
  const tpDentro = v => { const [x, y] = tpPos(v); return Math.hypot(x - TP.C[0], y - TP.C[1]) + TP.r <= TP.C[2]; };
  const teatro = (v, K) => {
    const [x, y] = tpPos(v);
    let s = K.r(20, 10, 300, 150, 'fn', 8) + K.c(TP.C[0], TP.C[1], TP.C[2], 'fn lg') + K.t(250, 40, 'cantan', 's tg');
    return s + K.c(x, y, TP.r, 'fa') + K.t(x, y + 4, 'teatro', 's');
  };

  xpCambia('icf-ma-numeros-2', {
    'Un **conjunto** es una colección bien definida': primer('En «Múltiplos, divisores y primos» listaste los múltiplos de un número: esa lista ya era un conjunto.', 'icf-ma-cuentas-3'),
    'De 30: 18 en A': xpHaz('dibujo', 'La encuestadora de la feria anota: **14** se apuntan a dibujo, **11** a robótica y **19** a alguno. Corre el número del centro hasta que todo cuadre.', {
      dib: vennCuenta, v: { i: 0 }, alto: 186, metas: { i: 6 },
      manijas: [{ k: 'i', min: 0, max: 11, paso: 1, cara: 'h', en: v => [40 + v.i * 24, 172], de: x => (x - 40) / 24 }],
      lee: v => `$${14 - v.i} + ${v.i} + ${11 - v.i} = ${25 - v.i}$`, dice: v => `Adentro hay ${25 - v.i} personas y deben ser 19.`,
    }, '$14 + 11 - 19 = 6$ están en los dos: al sumar los clubes, esos se cuentan dos veces.'),
    'P = {a, e, o}': xpHaz('dibujo', 'P = {a, e, o} y Q = {e, i}. Corre la perilla de la operación hasta que se iluminen **solo a y o**.', {
      dib: vennOp, v: { op: 0 }, alto: 206, metas: { op: 2 },
      manijas: [{ k: 'op', min: 0, max: 3, paso: 1, cara: 'h', en: v => [60 + v.op * 220 / 3, 172], de: x => (x - 60) / (220 / 3) }],
      lee: v => `$${OPS[v.op].replace('∪', '\\cup').replace('∩', '\\cap').replace('−', '-')}$`, dice: v => `${OPS[v.op]} ilumina ${LET.filter(([, z]) => enOp(v.op, z)).map(q => q[0]).join(', ') || 'nada'}.`,
    }, '$P - Q = \\{a, o\\}$: los de P que no están en Q.'),
    'En alguno hay 40': xpHaz('dibujo', 'Dos listas: **28** van al cine y **22** al teatro; en alguna de las dos hay **41**. Corre la franja del teatro hasta que lo cubierto sea 41.', {
      dib: franjas, v: { o: 28 }, alto: 150, metas: { o: 19 },
      manijas: [{ k: 'o', min: 0, max: 28, paso: 1, cara: 'h', en: v => [20 + (v.o + 11) * 6, 100], de: x => (x - 20) / 6 - 11 }],
      lee: v => `$28 + 22 - ${28 + 22 - Math.max(28, v.o + 22)} = ${Math.max(28, v.o + 22)}$`, dice: v => `Montadas: ${28 + 22 - Math.max(28, v.o + 22)} personas están en las dos listas.`,
    }, '$28 + 22 - 41 = 9$: lo que se monta es lo que se contó dos veces.'),
    'De 50 personas, 30 leen': xpHaz('dibujo', '**Todos** los que hacen teatro también cantan, y hay quien canta sin hacer teatro. Arrastra el círculo de teatro hasta que el dibujo lo diga.', {
      dib: teatro, v: { i: 0, j: 0 }, alto: 170, cumple: tpDentro, sol: { i: 6, j: 7 },
      manijas: [{ k: ['i', 'j'], min: [0, 0], max: [12, 16], paso: [1, 1], cara: 'xy', en: v => tpPos(v), de: (x, y) => [(x - 54) / 16, (y - 26) / 8] }],
      dice: v => (tpDentro(v) ? 'Nadie de teatro queda fuera de canto.' : 'Hay gente de teatro que no canta: así no.'),
    }, '«Todos los de teatro cantan»: el círculo de teatro va entero dentro del de canto.'),
    '$': xpMira('dibujo', 'La encuestadora cierra la feria con el diagrama lleno. Cada zona es un grupo que se puede contar sin repetir.', { dib: vennCuenta, v: { i: 0 }, alto: 186 }, [
      ['Del centro hacia afuera: primero los de los dos, luego los de un solo club.', { i: 3 }],
      ['La unión suma los dos grupos y quita una vez a los repetidos.', { i: 6 }, '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$'],
      ['En «Probabilidad simple», cada zona dividida entre el total es la probabilidad de caer en ella.', {}],
      ['Un diagrama bien lleno es la mitad de un problema de probabilidad.', {}],
    ], 'Contar sin repetir prepara la probabilidad: casos de la zona entre el total.'),
  });
  { const L = EXPLORA['icf-ma-numeros-2']; L.pasos[L.pasos.length - 2].prepara = 'icf-ma-azar-3'; }

  // ═════════════ Lección 3 · la escalera de los rebotes ═════════════
  const cuadros = (v, K) => {
    const s0 = Math.min(18, 260 / v.n), x0 = 170 - v.n * s0 / 2, y = 84;
    let s = '';
    for (let i = 0; i <= v.n; i++) s += K.l(x0 + i * s0, y - s0, x0 + i * s0, y, 'la gr');
    s += K.l(x0, y, x0 + v.n * s0, y, 'la gr') + K.l(x0, y - s0, x0 + v.n * s0, y - s0, 'la gr');
    return s + K.t(170, 116, `figura ${v.n}: ${1 + 3 * v.n} palillos`, 's ta') + rail(K, 40, 300, 150, 13);
  };
  const escalon = (v, K) => {
    let s = K.l(20, 150, 320, 150, 'lm gr');
    for (let n = 1; n <= 6; n++) { const h = 9 + (n - 1) * v.d, x = 30 + (n - 1) * 44; s += K.r(x, 150 - h * 3.4, 34, h * 3.4, n === 6 ? 'fg' : 'fa', 2) + K.t(x + 17, 166, n, 's tm'); }
    if (v.u) s += K.l(47, 150 - 9 * 3.4, 30 + 5 * 44 + 17, 150 - (9 + 5 * v.d) * 3.4, 'la d');   // las puntas en línea recta
    return s + K.t(30 + 5 * 44 + 17, 150 - (9 + 5 * v.d) * 3.4 - 6, Math.round(9 + 5 * v.d), 'b tg') + rail(K, 40, 300, 192, 5);
  };
  // Las figuras del examen. La tira: n = 0 solo la tira; 1 los tres primeros dobleces; 2 resalta el tercero; 3 sigue
  // achicándose hacia cero.
  const tiraFig = (K, n) => {
    const x0 = 140, u = 85, ET = ['sin doblar', '1 doblez', '2 dobleces', '3 dobleces', '4 dobleces'];
    let s = '';
    const filas = n === 0 ? 1 : n === 3 ? 5 : 4;
    for (let k = 0; k < filas; k++) {
      const y = 14 + k * 22, L = 2 / 2 ** k, on = n === 2 && k === 3;
      s += K.t(14, y + 11, n === 0 ? 'la tira: 2 m' : `${ET[k]}: ${L} m`, on ? 's tg' : 's ta', 'start') + K.r(x0, y, L * u, 14, on ? 'fg' : 'fa', 3);
    }
    if (n === 0) s += K.l(x0 + u, 8, x0 + u, 36, 'lf d') + K.t(170, 66, 'se dobla por la mitad, una y otra vez', 's tm');
    if (n === 2) s += K.t(170, 128, 'tras el tercer doblez: 0.25 m, no 0.5 m', 's tg');
    if (n === 3) s += K.t(170, 136, 'cada doblez, la mitad: se acerca a 0', 's to');
    return s;
  };
  const tanqueFig = K => K.r(40, 18, 90, 104, 'fa', 6) + K.l(34, 70, 136, 70, 'lf d') + K.ar(85, 124, 85, 140, 'la')
    + K.t(150, 46, 'hoy: 80 litros', 'b ta', 'start') + K.t(150, 76, 'cada semana se va', 's tm', 'start') + K.t(150, 94, 'la mitad de lo que hay', 's tm', 'start');
  const ronda = (v, K) => {
    let s = K.l(20, 140, 320, 140, 'lm gr');
    for (let n = 1; n <= 4; n++) { const q = 5 * v.r ** (n - 1), h = Math.min(110, q * 1.6), x = 50 + (n - 1) * 66; s += K.r(x, 140 - h, 40, h, n === 4 ? 'fg' : 'fa', 3) + K.t(x + 20, 132 - h, q, 's') + K.t(x + 20, 156, `ronda ${n}`, 's tm'); }
    return s + rail(K, 40, 300, 186, 4);
  };
  const pilas = (v, K) => {
    const t = k => 2 + 4 * (k - 1), S = 2 * v.n * v.n;
    let s = K.l(20, 150, 320, 150, 'lm gr');
    for (let k = 1; k <= 9; k++) { const h = t(k) * 3.4, x = 24 + (k - 1) * 32; s += K.r(x, 150 - h, 24, h, k <= v.n ? 'fa' : 'fc', 2) + K.t(x + 12, 166, t(k), 's tm'); }
    return s + K.t(310, 30, `suma de ${v.n}: ${S}`, 's ta', 'end') + rail(K, 40, 300, 196, 8);
  };

  xpCambia('icf-ma-numeros-3', {
    'Una **sucesión** es una lista en orden': primer('En «Potencias de diez» multiplicaste por diez una y otra vez: 10, 100, 1 000. Eso ya era una sucesión.', 'icf-ma-potencias-2'),
    'Con la regla 1 + 3n': xpHaz('dibujo', 'Con la regla 1 + 3n, arrastra hasta la figura que usa **31** palillos.', {
      dib: cuadros, v: { n: 1 }, alto: 166, metas: { n: 10 },
      manijas: [{ k: 'n', min: 1, max: 14, paso: 1, cara: 'h', en: v => [40 + (v.n - 1) * 20, 150], de: x => (x - 40) / 20 + 1 }],
      lee: v => `$1 + 3 \\cdot ${v.n} = ${1 + 3 * v.n}$`, dice: v => `La figura ${v.n} usa ${1 + 3 * v.n} palillos.`,
    }, '$1 + 3 \\cdot 10 = 31$: para el lugar n basta reemplazar n en la regla.'),
    '9, 13, 17…': xpHaz('dibujo', 'Una escalera empieza en **9** bloques y sube de a lo mismo. Arrastra el salto hasta que el escalón **6** tenga **29**.', {
      dib: escalon, v: { d: 1 }, alto: 206, metas: { d: 4 },
      manijas: [{ k: 'd', min: 1, max: 6, paso: 1, cara: 'h', en: v => [40 + (v.d - 1) * 52, 192], de: x => (x - 40) / 52 + 1 }],
      lee: v => `$9 + 5 \\cdot ${v.d} = ${9 + 5 * v.d}$`, dice: v => `Del escalón 1 al 6 hay cinco saltos de ${v.d}.`,
    }, 'Del 1 al 6 hay cinco saltos: $9 + 5 \\cdot 4 = 29$.'),
    '2, 10, 50…': xpHaz('dibujo', 'Un mensaje lo reciben **5** personas y cada una lo reenvía al mismo número. Arrastra el multiplicador hasta que en la ronda **4** lo reciban **40**.', {
      dib: ronda, v: { r: 1 }, alto: 200, metas: { r: 2 },
      manijas: [{ k: 'r', min: 1, max: 5, paso: 1, cara: 'h', en: v => [40 + (v.r - 1) * 65, 186], de: x => (x - 40) / 65 + 1 }],
      lee: v => `$5 \\cdot ${v.r}^3 = ${5 * v.r ** 3}$`, dice: v => `Se multiplica por ${v.r} en cada ronda.`,
    }, 'De la ronda 1 a la 4 hay tres multiplicaciones: $5 \\cdot 2^3 = 40$.'),
    'Una tira de papel de 2 m': conFigura({ alto: 146, alt: 'Una tira de papel de 2 m que se dobla por la mitad una y otra vez.', dib: tiraFig }, { 0: 1, 1: 2, 2: 1, 3: 3 }),
    'Un tanque pierde la mitad': conFigura({ alto: 144, alt: 'Un tanque lleno con 80 litros; cada semana se va la mitad de lo que hay.', dib: tanqueFig }),
    '2, 6, 10, 14…': xpHaz('dibujo', 'En la sucesión 2, 6, 10, 14… arrastra cuántos términos sumar hasta que la suma llegue a **72**.', {
      dib: pilas, v: { n: 1 }, alto: 210, metas: { n: 6 },
      manijas: [{ k: 'n', min: 1, max: 9, paso: 1, cara: 'h', en: v => [40 + (v.n - 1) * 32.5, 196], de: x => (x - 40) / 32.5 + 1 }],
      lee: v => `$S_{${v.n}} = ${2 * v.n * v.n}$`, dice: v => `Se suman los primeros ${v.n} términos.`,
    }, 'El término 6 es 22 y la suma de seis es $\\tfrac{6 \\cdot (2 + 22)}{2} = 72$: el término no es la suma.'),
    '$': xpMira('dibujo', 'La pelota llegó al pie de la escalera. Sus escalones sumaban de a lo mismo: dibujados, quedan en línea recta.', { dib: escalon, v: { d: 2, u: 0 }, alto: 206 }, [
      ['Una sucesión aritmética sube lo mismo en cada paso.', { d: 4 }],
      ['Si se unen las puntas de los escalones, queda una recta.', { u: 1 }],
      ['En «Pendiente como razón de cambio», ese salto fijo es la pendiente de la recta.', {}],
      ['Y el primer escalón dice desde dónde arranca.', {}],
    ], 'Aritmética = recta: el salto es la pendiente.'),
  });
  { const L = EXPLORA['icf-ma-numeros-3']; L.pasos[L.pasos.length - 2].prepara = 'icf-ma-lineal-1'; }
})();
