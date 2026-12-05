// Lecciones muy detalladas del mundo «icf-cn-reacciones» (spec 2026-12-01-lecciones-detalladas): un xpDetalla por lección.
// Ciencias · «Reacciones y Cantidades», para quien no sabe nada de química: cada palabra (fórmula, subíndice, coeficiente, mol,
// ion…) se explica antes de usarse, hay un ejemplo resuelto despacio antes de cada cuenta y los ejercicios van entre un
// concepto y otro (`practica`). Trae tres familias de simulaciones propias (balanza de átomos, reactivo límite e indicador).
{
  const R = Math.round;
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = f => f.replace(/\d/g, d => SUB[d]);                                                    // Fe2O3 → Fe₂O₃
  const texF = f => f.replace(/([A-Z][a-z]?)(\d*)/g, (_, e, n) => `\\text{${e}}${n ? `_${n}` : ''}`);   // Fe2O3 → TeX

  // ------------------------------------------------------------------------------------------------- piezas compartidas
  const TONO = { H: 'fc', O: 'ff', C: 'fz', N: 'fa', Cl: 'fo' };   // los metales, dorados
  const bola = (K, x, y, el, r = 10) => K.c(x, y, r, TONO[el] || 'fg') + K.t(x, y + 4, el, 's');
  const mol = (K, x, y, els, r = 10) => els.map((e, i) => bola(K, x + (i - (els.length - 1) / 2) * r * 1.75, y, e, r)).join('');
  const ion = (K, x, y, s, t, r = 15) => K.c(x, y, r, t) + K.t(x, y + 4, s, /^f[A-Z]$/.test(t) ? 's tc' : 's');
  const llama = (K, x, y) => K.p([[x - 8, y + 10], [x + 8, y + 10], [x + 5, y - 2], [x, y - 12], [x - 5, y - 2]], 'fF') + K.p([[x - 4, y + 10], [x + 4, y + 10], [x, y - 1]], 'fG');
  // Un vaso con líquido; `dentro(x, y, w, h)` dibuja lo que lleva.
  const vasito = (K, x, y, w, h, tono = 'fa') => K.r(x + 2, y + h * 0.3, w - 4, h * 0.7 - 2, `${tono} sn`, 0) + K.pl([[x, y], [x, y + h], [x + w, y + h], [x + w, y]]);
  // La tira del pH, de 0 a 14, con su número en cada casilla.
  const tira = (K, y) => { let h = ''; for (let k = 0; k <= 14; k++) h += K.r(20 + k * 20, y, 19, 18, k < 7 ? 'ff' : k > 7 ? 'fa' : 'fo', 3) + K.t(29.5 + k * 20, y + 13, k, 's'); return h; };
  // Lo que se cree frente a lo que pasa: tres situaciones dibujadas, cada una en dos tarjetas que aparecen con v.aN y v.bN.
  // filas: [dibujo de lo que se cree (K, cx, cy), su rótulo, dibujo de lo que pasa, su rótulo].
  const creePasa = filas => (v, K) => {
    let h = K.t(87, 16, 'se cree', 's tf') + K.t(253, 16, 'lo que pasa', 's to');
    filas.forEach(([d1, s1, d2, s2], i) => {
      const y = 24 + i * 64;
      h += K.r(8, y, 158, 58, 'fc d', 10) + K.r(174, y, 158, 58, 'fc d', 10);
      h += K.f(v[`a${i + 1}`], K.r(8, y, 158, 58, 'ff', 10) + d1(K, 87, y + 22) + K.t(87, y + 50, s1, 's'));
      h += K.f(v[`b${i + 1}`], K.r(174, y, 158, 58, 'fo', 10) + d2(K, 253, y + 22) + K.t(253, y + 50, s2, 's'));
    });
    return h;
  };
  const CREE = { a1: 0, b1: 0, a2: 0, b2: 0, a3: 0, b3: 0 };

  // ------------------------------------------------------------------------------------------- simulaciones del mundo
  // Balanza de átomos: se mueven los coeficientes y se ve, átomo por átomo, cuántos hay antes y después de la flecha.
  const NOMBRE = { H: 'hidrógeno', O: 'oxígeno', C: 'carbono', N: 'nitrógeno', Cl: 'cloro', Fe: 'hierro', Al: 'aluminio' };
  const cuenta = (lado, co) => { const t = {}; lado.forEach(([, at], i) => { for (const e in at) t[e] = (t[e] || 0) + at[e] * co[i]; }); return t; };
  const mcd = (a, b) => (b ? mcd(b, a % b) : a);
  const balanza = (izq, der) => {
    const todas = [...izq, ...der], ks = ['a', 'b', 'c', 'd'].slice(0, todas.length), els = Object.keys(cuenta(izq, izq.map(() => 1)));
    const xs = { 2: [96, 244], 3: [60, 170, 280], 4: [46, 128, 212, 294] }[todas.length];
    return {
      alto: 84 + els.length * 28, v: Object.fromEntries(ks.map(k => [k, 1])),
      mandos: Object.fromEntries(ks.map((k, i) => [k, { min: 1, max: 6, paso: 1, et: `Coeficiente de ${sub(todas[i][0])}` }])),
      calc(v) {
        const co = ks.map(k => R(v[k])), L = cuenta(izq, co), D = cuenta(der, co.slice(izq.length)), mal = els.filter(e => L[e] !== D[e]);
        return { co, L, D, mal, ok: !mal.length, min: co.reduce(mcd) === 1 };
      },
      dib(v, K, c) {
        let h = '';
        todas.forEach(([f], i) => {
          const x = xs[i];
          h += K.t(x, 26, `${c.co[i]} ${sub(f)}`, 'b');
          for (let j = 0; j < c.co[i]; j++) h += K.r(x - c.co[i] * 5 + j * 10 + 1, 34, 8, 8, i < izq.length ? 'fa' : 'fg', 2);
          if (i) h += K.t((xs[i - 1] + x) / 2, 26, i === izq.length ? '→' : '+', 'tm');
        });
        const tope = Math.max(1, ...els.map(e => Math.max(c.L[e], c.D[e])));
        els.forEach((e, i) => {
          const y = 60 + i * 28, igual = c.L[e] === c.D[e];
          h += K.r(150 - c.L[e] / tope * 96, y, c.L[e] / tope * 96, 16, igual ? 'fo' : 'fa', 4) + K.r(190, y, c.D[e] / tope * 96, 16, igual ? 'fo' : 'fg', 4);
          h += K.t(170, y + 13, e, '') + K.t(46, y + 13, c.L[e], igual ? 'to' : 'ta', 'end') + K.t(294, y + 13, c.D[e], igual ? 'to' : 'tg', 'start');
        });
        return h + K.t(170, 74 + els.length * 28, c.ok ? (c.min ? 'balanceada' : 'cuadra, pero se puede reducir') : 'antes · todavía no cuadra · después', c.ok ? 's to' : 's tm');
      },
      lee: (v, c) => `$${todas.map(([f], i) => `${i === izq.length ? '\\to ' : i ? '+ ' : ''}${c.co[i]}\\,${texF(f)}`).join(' ')}$`,
      dice(v, c) {
        if (c.ok) return c.min ? 'Los mismos átomos antes y después: está balanceada con los números más pequeños.' : 'Cuadra, pero todos los números se dejan dividir entre lo mismo: busca los más pequeños.';
        const e = c.mal[0];
        return `De ${NOMBRE[e]} hay ${c.L[e]} antes y ${c.D[e]} después: todavía no cuadra.`;
      },
    };
  };
  SIM.modelos['reacciones-balanza-fe'] = balanza([['Fe', { Fe: 1 }], ['Cl2', { Cl: 2 }]], [['FeCl3', { Fe: 1, Cl: 3 }]]);
  SIM.modelos['reacciones-balanza-al'] = balanza([['Al', { Al: 1 }], ['O2', { O: 2 }]], [['Al2O3', { Al: 2, O: 3 }]]);
  SIM.modelos['reacciones-balanza-propano'] = balanza([['C3H8', { C: 3, H: 8 }], ['O2', { O: 2 }]], [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]]);
  SIM.modelos['reacciones-balanza-eteno'] = balanza([['C2H4', { C: 2, H: 4 }], ['O2', { O: 2 }]], [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]]);
  SIM.modelos['reacciones-balanza-nh3'] = balanza([['NH3', { N: 1, H: 3 }]], [['N2', { N: 2 }], ['H2', { H: 2 }]]);
  SIM.modelos['reacciones-balanza-alumina'] = balanza([['Al2O3', { Al: 2, O: 3 }]], [['Al', { Al: 1 }], ['O2', { O: 2 }]]);

  // Reactivo límite: a de A con b de B dan c de C. Se mueve cuánto hay de cada uno; se ve cuántas recetas salen y qué sobra.
  const limite = (A, a, B, b, C, c) => ({
    alto: 164, v: { nA: 4, nB: 4 },
    mandos: { nA: { min: 0, max: 12, paso: 1, et: `Cuánto hay de ${sub(A)}` }, nB: { min: 0, max: 12, paso: 1, et: `Cuánto hay de ${sub(B)}` } },
    calc(v) {
      const x = R(v.nA), y = R(v.nB), rec = Math.min(Math.floor(x / a), Math.floor(y / b));
      return { rec, prod: rec * c, sobA: x - rec * a, sobB: y - rec * b, lim: x / a < y / b ? A : y / b < x / a ? B : '' };
    },
    dib(v, K, k) {
      const fila = (y, f, n, usados, tono) => { let h = K.t(8, y + 4, sub(f), 's', 'start'); for (let i = 0; i < n; i++) h += K.c(64 + i * 22, y, 8, i < usados ? 'fn d' : tono); return h; };
      const n = x => (x > 1 ? `${x} ` : '');
      let h = K.t(170, 16, `receta: ${n(a)}${sub(A)} + ${n(b)}${sub(B)} → ${n(c)}${sub(C)}`, 's tm');
      h += fila(38, A, R(v.nA), k.rec * a, 'fa') + fila(64, B, R(v.nB), k.rec * b, 'fg');
      h += K.ar(170, 78, 170, 94, 'lm') + K.t(184, 91, `${k.rec} ${k.rec === 1 ? 'receta' : 'recetas'}`, 's tm', 'start') + fila(112, C, k.prod, 0, 'fo');
      return h + K.t(170, 148, k.sobA || k.sobB ? `sobran: ${k.sobA} de ${sub(A)} y ${k.sobB} de ${sub(B)}` : k.rec ? 'no sobra nada' : 'todavía no hay recetas', 's');
    },
    lee: (v, k) => `$${k.rec}\\ \\text{recetas} \\to ${k.prod}\\,${texF(C)}$`,
    dice(v, k) {
      if (!k.rec) return 'Con tan poco de alguno de los dos no se completa ni una receta.';
      if (!k.sobA && !k.sobB) return 'Los dos se acaban a la vez: no sobra nada.';
      return k.lim ? `El ${sub(k.lim)} limita: no alcanza para otra receta. Del otro queda exceso.` : 'Alcanzan para las mismas recetas, pero queda un resto que no completa otra.';
    },
  });
  SIM.modelos['reacciones-limite-co'] = limite('CO', 2, 'O2', 1, 'CO2', 2);
  SIM.modelos['reacciones-limite-al'] = limite('Al', 2, 'Cl2', 3, 'AlCl3', 2);

  // Indicador: se escoge una sustancia de la casa y un indicador; el color delata si es ácida, neutra o básica.
  const SUST = [['jugo de limón', 2], ['vinagre', 3], ['jugo de tomate', 4], ['agua pura', 7], ['clara de huevo', 9], ['agua con jabón', 10], ['limpiador con amoníaco', 11], ['destapacañerías', 14]];
  const tornasol = pH => (pH < 7 ? ['rojo', 'fF'] : pH > 7 ? ['azul', 'fA'] : ['no cambia', 'fv']);
  const repollo = pH => (pH <= 2 ? ['rojo', 'fF'] : pH < 7 ? ['rosado', 'ff'] : pH === 7 ? ['morado', 'fv'] : pH <= 9 ? ['azul', 'fA'] : pH <= 12 ? ['verde', 'fo'] : ['amarillo', 'fG']);
  SIM.modelos['reacciones-indicador'] = {
    alto: 156, v: { s: 3, ind: 0 },
    mandos: { s: { min: 0, max: 7, paso: 1, et: 'Sustancia: de más ácida a más básica', rot: () => '' }, ind: { min: 0, max: 1, paso: 1, et: 'Indicador: T tornasol · R repollo morado', rot: v => (R(v.ind) ? 'R' : 'T') } },
    calc(v) {
      const [nombre, pH] = SUST[R(v.s)], rep = R(v.ind) === 1, [color, tono] = (rep ? repollo : tornasol)(pH);
      return { nombre, pH, rep, color, tono, lado: pH < 7 ? 'ácida' : pH > 7 ? 'básica' : 'neutra' };
    },
    dib(v, K, c) {
      let h = c.rep ? K.r(52, 60, 86, 74, `${c.tono} sn`, 0) : K.r(52, 60, 86, 74, 'fc sn', 0) + K.r(86, 20, 18, 80, 'fc', 2) + K.r(86, 62, 18, 38, c.tono, 2);
      h += K.pl([[50, 28], [50, 136], [140, 136], [140, 28]]);
      h += K.t(240, 34, c.nombre, '') + K.t(240, 54, `pH cerca de ${c.pH}`, 's tm') + K.t(240, 84, c.rep ? 'con jugo de repollo morado' : 'con papel tornasol', 's tm');
      return h + K.t(240, 114, c.color, 'b') + K.t(240, 136, c.lado, 's');
    },
    lee: (v, c) => `$\\text{pH} \\approx ${c.pH}$`,
    dice: (v, c) => (c.lado === 'neutra' ? `${c.rep ? 'El repollo sigue morado' : 'El tornasol no cambia'}: la sustancia es neutra.`
      : `${c.rep ? 'El repollo morado' : 'El tornasol'} queda ${c.color}: la sustancia es ${c.lado}.`),
  };

  // ============================================================================== 1 · reacciones y conservación
  {
    // Átomo, molécula y fórmula; el subíndice.
    const formula = (v, K) => {
      let h = K.f(v.a, bola(K, 50, 36, 'O', 14) + K.t(50, 70, 'un átomo', 's'));
      h += K.f(v.b, mol(K, 170, 36, ['H', 'O', 'H'], 13) + K.t(170, 70, 'una molécula', 's'));
      h += K.f(v.c, K.t(285, 46, 'H₂O', 'B ta') + K.t(285, 70, 'su fórmula', 's'));
      h += K.r(20, 84, 300, 30, 'fc d', 8) + K.f(v.d, K.r(20, 84, 300, 30, 'fg', 8) + K.t(170, 104, 'el 2 pequeño: dos átomos de H', 's'));
      h += K.r(20, 120, 300, 30, 'fc d', 8) + K.f(v.e, K.r(20, 120, 300, 30, 'fa', 8) + K.t(170, 140, 'sin número: un solo átomo de O', 's'));
      return h + K.f(v.g, mol(K, 80, 178, ['O', 'C', 'O'], 12) + K.t(220, 174, 'CO₂', 'b') + K.t(220, 194, '1 carbono y 2 oxígenos', 's'));
    };
    // Se arma una molécula con átomos de carbono y de hidrógeno.
    const arma = (v, K) => {
      const c = R(v.c), n = R(v.h), f = (c ? `C${c > 1 ? SUB[c] : ''}` : '') + (n ? `H${n > 1 ? SUB[n] : ''}` : '');
      let h = K.t(170, 26, f || 'vacío', 'b ta') + K.t(170, 46, 'la fórmula de lo que armaste', 's tm');
      for (let i = 0; i < c; i++) h += bola(K, 170 + (i - (c - 1) / 2) * 30, 76, 'C', 13);
      for (let i = 0; i < n; i++) h += bola(K, 170 + (i - (n - 1) / 2) * 24, 108, 'H', 10);
      return h;
    };
    // Cuatro señales de una reacción.
    const senales = (v, K) => {
      const caja = (x, y, f, rot, dib) => K.r(x, y, 158, 78, 'fc d', 10) + K.f(f, K.r(x, y, 158, 78, 'fc', 10) + dib + K.t(x + 79, y + 70, rot, 's'));
      let gas = vasito(K, 62, 16, 50, 40);
      [[76, 40, 4], [90, 30, 5], [98, 44, 3], [82, 18, 5], [96, 10, 4]].forEach(([x, y, r]) => { gas += K.c(x, y, r, 'fc'); });
      let h = caja(8, 8, v.a, 'sale un gas', gas);
      h += caja(174, 8, v.b, 'cambia el color', K.c(222, 36, 16, 'fc') + K.ar(244, 36, 262, 36, 'lm') + K.c(284, 36, 16, 'fz'));
      let sol = vasito(K, 62, 102, 50, 40);
      for (let i = 0; i < 5; i++) sol += K.r(67 + i * 8, 134, 6, 6, 'fG', 1);
      h += caja(8, 94, v.c, 'aparece un sólido', sol);
      h += caja(174, 94, v.d, 'sale calor o luz', llama(K, 253, 124) + K.l(228, 110, 236, 116, 'lg') + K.l(278, 110, 270, 116, 'lg') + K.l(253, 100, 253, 106, 'lg'));
      return h + K.f(v.e, K.t(170, 192, 'hervir burbujea y es cambio físico', 's tg'));
    };
    // Coeficiente (cuántas moléculas) y subíndice (cuántos átomos en cada una).
    const coefSub = (v, K) => {
      let h = K.f(v.a, K.t(170, 34, '3 H₂O₂', 'B'));
      h += K.f(v.b, K.t(62, 22, 'coeficiente', 's tg') + K.ar(98, 24, 126, 28, 'lg'));
      h += K.f(v.c, [70, 170, 270].map(x => mol(K, x, 66, ['H', 'O', 'O', 'H'], 8)).join('') + K.t(170, 94, 'tres moléculas iguales', 's tm'));
      h += K.f(v.d, K.t(282, 22, 'subíndices', 's ta') + K.ar(250, 24, 214, 36, 'la'));
      h += K.f(v.e, K.r(20, 104, 146, 30, 'fg', 8) + K.t(93, 124, 'H: 3 × 2 = 6', 's') + K.r(174, 104, 146, 30, 'fg', 8) + K.t(247, 124, 'O: 3 × 2 = 6', 's'));
      return h + K.f(v.g, K.t(70, 170, '2 KNO₃', 'b') + K.r(126, 146, 194, 38, 'fa', 8) + K.t(223, 162, 'K: 2 · N: 2', 's') + K.t(223, 178, 'O: 2 × 3 = 6', 's'));
    };
    // n moléculas de amoníaco y la cuenta de sus átomos.
    const amoniacos = (v, K) => {
      const n = R(v.n);
      let h = K.t(170, 30, `${n} NH₃`, 'B');
      for (let i = 0; i < n; i++) {
        const x = 170 + (i - (n - 1) / 2) * 52;
        h += K.c(x - 14, 82, 6, 'fc') + K.c(x, 88, 6, 'fc') + K.c(x + 14, 82, 6, 'fc') + bola(K, x, 68, 'N', 11);
      }
      return h + K.t(170, 122, `nitrógenos: ${n} · hidrógenos: ${3 * n}`, 's');
    };
    // Tres clases de reacción y dos palabras sobre el calor.
    const clases = (v, K) => {
      const fila = (y, f, dib, s) => K.r(8, y, 324, 38, 'fc d', 8) + K.f(f, K.r(8, y, 324, 38, 'fc', 8) + dib + K.t(224, y + 23, s, 's'));
      let h = fila(8, v.a, K.c(28, 27, 9, 'fa') + K.t(45, 31, '+', 's tm') + K.c(62, 27, 9, 'fg') + K.ar(76, 27, 92, 27, 'lm') + K.c(104, 27, 9, 'fa') + K.c(120, 27, 9, 'fg'), 'síntesis: varias forman una');
      h += fila(52, v.b, K.c(26, 71, 9, 'fa') + K.c(42, 71, 9, 'fg') + K.ar(56, 71, 72, 71, 'lm') + K.c(86, 71, 9, 'fa') + K.t(103, 75, '+', 's tm') + K.c(120, 71, 9, 'fg'), 'descomposición: una da varias');
      h += fila(96, v.c, K.c(26, 115, 9, 'fz') + K.t(43, 119, '+', 's tm') + K.t(62, 119, 'O₂', 's') + K.ar(76, 115, 92, 115, 'lm') + llama(K, 108, 115), 'combustión: con O₂, calor y luz');
      h += K.r(8, 144, 158, 50, 'fc d', 10) + K.f(v.d, K.r(8, 144, 158, 50, 'ff', 10) + K.t(87, 165, 'exotérmica', '') + K.t(87, 184, 'suelta calor', 's'));
      return h + K.r(174, 144, 158, 50, 'fc d', 10) + K.f(v.e, K.r(174, 144, 158, 50, 'fa', 10) + K.t(253, 165, 'endotérmica', '') + K.t(253, 184, 'absorbe calor', 's'));
    };
    // Tres ideas equivocadas, como situaciones.
    const olla = (K, x, y) => K.pl([[x - 22, y - 8], [x - 22, y + 14], [x + 22, y + 14], [x + 22, y - 8]]) + K.c(x - 10, y + 4, 4, 'fc') + K.c(x + 4, y - 2, 5, 'fc') + K.c(x + 12, y + 7, 3, 'fc');
    const errores = creePasa([
      [(K, x, y) => K.t(x, y + 6, 'H₂O → H₂O₂', 'b'), 'cambiar el número pequeño', (K, x, y) => mol(K, x, y, ['H', 'O', 'O', 'H'], 9), 'eso es agua oxigenada'],
      [(K, x, y) => K.r(x - 34, y - 12, 20, 26, 'fc', 2) + K.ar(x - 6, y + 2, x + 12, y + 2, 'lm') + K.c(x + 24, y + 10, 3, 'fz') + K.c(x + 31, y + 11, 3, 'fz') + K.c(x + 28, y + 6, 3, 'fz'), 'la masa se destruye',
        (K, x, y) => K.c(x - 4, y + 11, 3, 'fz') + K.c(x + 4, y + 11, 3, 'fz') + [[-22, 2], [-8, -8], [6, 0], [20, -10], [30, 4]].map(([a, b]) => K.c(x + a, y + b, 5, 'fa')).join(''), 'se fue al aire como gases'],
      [(K, x, y) => olla(K, x, y), 'burbujas: hubo reacción', (K, x, y) => olla(K, x - 16, y) + K.t(x + 34, y + 8, 'H₂O', 'ta'), 'hervir: sigue siendo agua'],
    ]);

    xpDetalla('icf-cn-reacciones-1', {
      antes: [
        ['Desde cero: leer una fórmula',
          xpMira('dibujo', 'Antes de las reacciones hay que saber leer una **fórmula**: el nombre corto de una sustancia, escrito con letras y números.', { dib: formula, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 204 }, [
            ['En Átomo y Enlaces viste que los átomos se unen entre sí por medio de enlaces.', { a: 1 }],
            ['Varios átomos unidos forman una molécula. Esta es la molécula del agua.', { b: 1 }],
            ['La fórmula la resume: cada letra mayúscula es un elemento, una clase de átomo.', { c: 1 }],
            ['El número pequeño de abajo se llama subíndice: cuenta los átomos de la letra anterior.', { d: 1 }],
            ['Si una letra no lleva número, hay un solo átomo de ese elemento.', { e: 1 }],
            ['Lee esta: CO₂ tiene un carbono y dos oxígenos. Es el dióxido de carbono.', { g: 1 }],
          ], 'Fórmula: las letras dicen qué átomos hay; el subíndice, cuántos de cada uno.'),
          xpHaz('dibujo', 'El metano, el gas de la estufa, es **CH₄**. Arma su molécula: pon cuántos átomos de cada clase lleva.', { dib: arma, v: { c: 3, h: 1 }, metas: { c: 1, h: 4 }, alto: 232,
            manijas: [{ k: 'c', min: 0, max: 4, paso: 1, et: 'átomos de carbono, C' }, { k: 'h', min: 0, max: 6, paso: 1, et: 'átomos de hidrógeno, H' }], pista: 'Lee la fórmula letra por letra: mira cuál lleva número pequeño y cuál no.' }, 'CH₄: un carbono, porque no lleva número, y cuatro hidrógenos, por el subíndice 4.')],
      ],
      luego: {
        'Físico o químico': [['Paso a paso: las señales de una reacción',
          xpMira('dibujo', 'Una reacción no se ve átomo por átomo, pero deja **señales**. Aprende a reconocer las cuatro más comunes.', { dib: senales, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 200 }, [
            ['Hay cuatro señales que hacen sospechar que ocurrió una reacción química.', {}],
            ['Uno: sale un gas que antes no estaba, como al echar limón sobre una cáscara de huevo.', { a: 1 }],
            ['Dos: cambia el color, como la manzana partida que se oscurece.', { b: 1 }],
            ['Tres: aparece un sólido dentro de un líquido. Ese sólido se llama precipitado.', { c: 1 }],
            ['Cuatro: sale calor o luz sin que nadie caliente, como en una fogata.', { d: 1 }],
            ['Son pistas, no pruebas: el agua que hierve burbujea y sigue siendo agua.', { e: 1 }],
          ], 'Gas, color, sólido nuevo, calor o luz: señales. La prueba es que haya una sustancia nueva.'),
          xpHaz('hoja', 'Toca las **dos** situaciones donde la señal sí viene de una **reacción**.', { modo: 'toca', meta: [0, 2], paras: [['Una reja a la intemperie se cubre de un polvo rojizo'], ['Una gaseosa recién destapada suelta burbujas'], ['Al mezclar dos líquidos transparentes aparece un polvo blanco'], ['Un charco se seca al sol']], pista: 'Pregunta en cada caso si al final hay una sustancia que antes no estaba.' }, 'El óxido y el polvo blanco son sustancias nuevas; el gas de la gaseosa ya estaba disuelto.')]],
        'Los átomos se reacomodan': [
          ['Paso a paso: coeficiente y subíndice',
            xpMira('dibujo', 'En una ecuación hay números grandes y números pequeños. El grande se llama **coeficiente** y el pequeño, **subíndice**.', { dib: coefSub, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 194 }, [
              ['En una ecuación aparecen dos clases de números. No hacen lo mismo.', { a: 1 }],
              ['El número grande de adelante es el coeficiente: dice cuántas moléculas hay.', { b: 1 }],
              ['Aquí hay tres moléculas de agua oxigenada, H₂O₂, completas e iguales.', { c: 1 }],
              ['El subíndice vive dentro de la fórmula: cuenta los átomos de cada molécula.', { d: 1 }],
              ['Para contar átomos se multiplican: tres moléculas por dos hidrógenos son seis.', { e: 1 }, '$3 \\times 2 = 6$'],
              ['En 2KNO₃ hay dos potasios, dos nitrógenos y seis oxígenos.', { g: 1 }, '$2 \\times 3 = 6$'],
            ], 'Coeficiente: cuántas moléculas. Subíndice: cuántos átomos en cada una. Para contar, se multiplican.'),
            xpHaz('dibujo', 'El amoníaco es **NH₃**. Mueve el **coeficiente** hasta que haya **12 átomos de hidrógeno** en total.', { dib: amoniacos, v: { n: 1 }, metas: { n: 4 }, alto: 196,
              manijas: [{ k: 'n', min: 1, max: 6, paso: 1, et: 'coeficiente' }], pista: 'Cada molécula trae los hidrógenos que dice su subíndice: mira cuántas moléculas hacen falta.' }, '$4 \\times 3 = 12$: cuatro moléculas con tres hidrógenos cada una. El subíndice no se tocó.')],
          ['Paso a paso: balancear contando átomos',
            simMira('reacciones-balanza-fe', '**Balancear** una ecuación es buscar los coeficientes que dejan los mismos átomos antes y después. Mira cómo se hace.', {}, [
              ['Balancear es poner coeficientes hasta tener los mismos átomos a los dos lados.', {}],
              ['Cuenta primero. Hierro: uno y uno. Cloro: dos antes y tres después. No cuadra.', {}],
              ['Dos y tres caben ambos en seis. Con tres Cl₂ hay seis cloros antes.', { b: 3 }],
              ['Con dos FeCl₃ también hay seis cloros después. El cloro ya cuadra.', { c: 2 }],
              ['Pero ahora hay dos hierros después y uno solo antes. Falta ajustar el hierro.', {}],
              ['Con dos Fe todo queda igual: dos hierros y seis cloros en cada lado.', { a: 2 }],
              ['Solo se cambian coeficientes. Tocar un subíndice cambiaría la sustancia.', {}],
            ], 'Cuenta cada átomo a los dos lados, ajusta un coeficiente a la vez y vuelve a contar.'),
            simHaz('reacciones-balanza-al', 'El aluminio se une al oxígeno: Al + O₂ → Al₂O₃. Mueve los **coeficientes** hasta balancearla con los números más pequeños.',
              { hasta: c => c.ok && c.min, sol: { a: 4, b: 3, c: 2 } }, 'Seis oxígenos a cada lado piden 3 O₂ y 2 Al₂O₃; eso deja cuatro aluminios: 4 Al.')],
        ],
        'Más difícil: abierto o cerrado': [
          ['Paso a paso: las clases de reacción',
            xpMira('dibujo', 'Las reacciones se clasifican. Aquí están las tres **clases** más preguntadas y las dos palabras sobre el **calor**.', { dib: clases, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 202 }, [
              ['Las reacciones se agrupan en familias según lo que entra y lo que sale.', {}],
              ['Síntesis: varias sustancias se juntan en una sola. Hierro y azufre dan sulfuro de hierro.', { a: 1 }],
              ['Descomposición: una sola se separa en varias. La electricidad separa el agua en dos gases.', { b: 1 }],
              ['Combustión: algo se une con oxígeno muy rápido y suelta calor y luz, como una fogata.', { c: 1 }],
              ['Exotérmica es la reacción que suelta calor: el recipiente se calienta solo.', { d: 1 }],
              ['Endotérmica es la que absorbe calor: toma energía de afuera para ocurrir.', { e: 1 }],
              ['Toda combustión es exotérmica. Hornear un pan, en cambio, pide calor todo el tiempo.', {}],
            ], 'Síntesis: varias dan una. Descomposición: una da varias. Combustión: con oxígeno. Exo suelta calor; endo lo absorbe.'),
            xpHaz('hoja', 'Pon al margen la clase de cada reacción.', { modo: 'margen', rotulos: ['síntesis', 'descomposición', 'combustión'], meta: [2, 0, 1], paras: [['El gas propano arde en un asador y da llama azul'], ['El magnesio y el cloro se unen y forman un solo compuesto'], ['Al calentar piedra caliza sale un gas y queda cal']], pista: 'Cuenta cuántas sustancias entran y cuántas salen, y mira si algo arde con oxígeno.' }, 'Arder con oxígeno es combustión; dos que dan una, síntesis; una que da dos, descomposición.')],
          ['Paso a paso: cuatro sustancias, el oxígeno al final',
            simMira('reacciones-balanza-propano', 'Cuando algo se quema hay **cuatro sustancias** y el oxígeno sale repartido. El orden que ayuda: carbono, hidrógeno y, al final, oxígeno.', {}, [
              ['El propano de la pipeta arde: C₃H₈ más O₂ da CO₂ y agua. Hay tres clases de átomos.', {}],
              ['Truco: deja de último el oxígeno, porque aparece en dos productos a la vez.', {}],
              ['Carbono: hay tres antes. Se ponen tres CO₂ para tener tres después.', { c: 3 }],
              ['Hidrógeno: hay ocho antes. Cuatro moléculas de agua traen ocho.', { d: 4 }],
              ['Ahora el oxígeno: seis en los CO₂ y cuatro en las aguas. Son diez.', {}, '$3 \\times 2 + 4 = 10$'],
              ['Diez oxígenos antes son cinco moléculas de O₂. Todo queda igual a los dos lados.', { b: 5 }],
            ], 'En una combustión: primero el carbono, luego el hidrógeno y de último el oxígeno, que está en dos productos.'),
            simHaz('reacciones-balanza-eteno', 'El eteno, el gas que madura las frutas, arde: C₂H₄ + O₂ → CO₂ + H₂O. Mueve los **coeficientes** hasta balancearla.',
              { mueve: ['b', 'c', 'd'], hasta: c => c.ok && c.min, sol: { b: 3, c: 2, d: 2 } }, 'Dos carbonos: 2 CO₂. Cuatro hidrógenos: 2 H₂O. Oxígenos: $4 + 2 = 6$, o sea 3 O₂.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Antes del final, tres ideas **equivocadas** muy comunes sobre las reacciones. Mira lo que se cree y lo que de verdad pasa.', { dib: errores, v: { ...CREE }, alto: 218 }, [
              ['Primera idea equivocada: para cuadrar los átomos, cambiar el número pequeño de la fórmula.', { a1: 1 }],
              ['No se puede: H₂O con otro oxígeno es H₂O₂, agua oxigenada, otra sustancia.', { b1: 1 }],
              ['Segunda: creer que al quemar un papel su masa se destruye, porque queda poca ceniza.', { a2: 1 }],
              ['La masa no se pierde: se fue al aire como gases. Encerrados, la balanza no cambia.', { b2: 1 }],
              ['Tercera: creer que toda burbuja o todo cambio de color es una reacción.', { a3: 1 }],
              ['El agua que hierve burbujea y sigue siendo agua. La prueba es una sustancia nueva.', { b3: 1 }],
            ], 'Se cambian coeficientes, nunca subíndices; la masa no se destruye, se va como gas; una señal no es prueba.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Para balancear se ajusta el número que va delante de cada fórmula'], ['Si a CO se le cambia el subíndice y queda CO₂, sigue siendo la misma sustancia'], ['Al quemar una hoja en un frasco sellado, el frasco pesa lo mismo al final'], ['Si un líquido burbujea, con seguridad hubo una reacción']], pista: 'Revisa qué número se puede tocar y si en cada caso algo entra o sale del recipiente.' }, 'Los coeficientes se ajustan y, con todo encerrado, la masa se conserva. CO y CO₂ son sustancias distintas.')],
        ],
      },
      practica: {
        'Paso a paso: las señales de una reacción': ['reacciones-misma-o-nueva'],
        'Paso a paso: coeficiente y subíndice': ['reacciones-cuenta-atomos'],
        'Paso a paso: balancear contando átomos': ['reacciones-balanza-atomos'],
        'Más difícil: abierto o cerrado': ['reacciones-humo-pesa'],
        'Paso a paso: cuatro sustancias, el oxígeno al final': ['reacciones-quemador-propano', 'completa-solucion'],
        'Lo que se cree y lo que pasa': ['caza-error'],
      },
      cierre: 'Sustancias nuevas con los mismos átomos: se cuentan con coeficiente y subíndice, se balancea y la masa se conserva.',
    });
  }

  // ================================================================================================ 2 · estequiometría
  {
    // Las masas de la tabla periódica y la suma de una fórmula.
    const masaMolar = (v, K) => {
      let h = '', hu = '', sa = '';
      [['H', 1], ['C', 12], ['N', 14], ['O', 16]].forEach(([e, m], i) => { h += K.f(v.a, K.r(24 + i * 78, 8, 58, 44, 'fc', 8) + K.t(53 + i * 78, 28, e, 'b') + K.t(53 + i * 78, 45, m, 's tg')); });
      for (let i = 0; i < 12; i++) { hu += K.c(36 + (i % 6) * 12, 70 + Math.floor(i / 6) * 12, 4, 'fc'); sa += K.c(196 + (i % 6) * 17, 68 + Math.floor(i / 6) * 17, 7.5, 'fo'); }
      h += K.f(v.b, hu + K.t(66, 108, 'doce huevos', 's tm') + sa + K.t(238, 108, 'doce sandías', 's tm'));
      h += K.f(v.c, K.c(26, 148, 6, 'fc') + K.c(40, 154, 6, 'fc') + K.c(54, 148, 6, 'fc') + bola(K, 40, 136, 'N', 11) + K.t(190, 140, 'NH₃: 14 + 3 × 1 = 17', ''));
      h += K.f(v.d, K.t(190, 160, 'un mol de amoníaco: 17 g', 's tg'));
      return h + K.f(v.e, K.t(170, 190, 'CaCO₃: 40 + 12 + 3 × 16 = 100', '') + K.t(170, 208, 'un mol de caliza: 100 g', 's tg'));
    };
    // Una molécula de O₂ sobre una balanza.
    const pesaO2 = (v, K) => bola(K, 152, 44, 'O', 18) + bola(K, 188, 44, 'O', 18) + K.t(152, 82, '16', 's tm') + K.t(188, 82, '16', 's tm') + K.r(90, 90, 160, 8, 'fz', 3) + K.r(120, 100, 100, 30, 'fc', 6) + K.t(170, 121, `${R(v.g)} g`, 'b tg');
    // De gramos a moles (repartir en paquetes) y de moles a gramos (juntar paquetes).
    const gramosMoles = (v, K) => {
      let h = K.f(v.a, K.r(14, 14, 96, 60, 'fa', 10) + K.t(62, 40, 'agua', 's') + K.t(62, 62, '90 g', 'b'));
      h += K.f(v.b, K.t(62, 92, 'cada mol: 18 g', 's tg'));
      let p = '', q = '';
      for (let i = 0; i < 5; i++) p += K.r(126 + i * 42, 24, 36, 36, 'fg', 6) + K.t(144 + i * 42, 47, '18', 's');
      for (let i = 0; i < 3; i++) q += K.r(20 + i * 42, 118, 36, 36, 'fo', 6) + K.t(38 + i * 42, 141, '40', 's');
      h += K.f(v.c, p) + K.f(v.d, K.t(228, 92, '90 ÷ 18 = 5 moles', ''));
      h += K.f(v.e, q + K.t(80, 174, 'NaOH: 3 moles', 's tm'));
      return h + K.f(v.g, K.t(238, 142, '3 × 40 = 120 g', 'b to'));
    };
    const paquetes = (v, K) => {
      const n = R(v.n);
      let h = K.t(170, 20, 'meta: 132 g', 's tm');
      for (let i = 0; i < n; i++) h += K.r(37 + i * 46, 32, 40, 40, 'fg', 6) + K.t(57 + i * 46, 57, '44 g', 's');
      return h + K.t(170, 104, `${n} × 44 = ${n * 44} g`, 'b');
    };
    // Una fábrica de bicicletas: dos ruedas y un marco por bicicleta.
    const bicis = (v, K) => {
      const k = R(v.k);
      let h = K.f(v.a, K.t(170, 20, 'receta: 2 ruedas + 1 marco → 1 bici', 's tm')), b = '';
      for (let i = 0; i < 10; i++) b += K.c(35 + i * 30, 46, 9, i < 2 * k ? 'fn d' : 'fz');
      for (let i = 0; i < 7; i++) b += K.p([[26 + i * 30, 86], [44 + i * 30, 86], [35 + i * 30, 68]], i < k ? 'fn d' : 'fa');
      h += K.f(v.b, b);
      for (let i = 0; i < k; i++) { const x = 50 + i * 60; h += K.c(x - 13, 122, 9, 'fz') + K.c(x + 13, 122, 9, 'fz') + K.p([[x - 13, 122], [x + 13, 122], [x, 104]], 'fa'); }
      h += K.f(v.d, K.r(14, 142, 312, 24, 'ff', 8) + K.t(170, 159, 'ruedas: se acabaron · reactivo límite', 's'));
      return h + K.f(v.e, K.r(14, 172, 312, 24, 'fo', 8) + K.t(170, 189, 'marcos: sobran 2 · están en exceso', 's'));
    };
    // Gramos → moles → receta → gramos, con el magnesio.
    const cadena = (v, K) => {
      const caja = (x, f, a, b, t) => K.r(x, 38, 66, 52, 'fc d', 8) + K.f(f, K.r(x, 38, 66, 52, t, 8) + K.t(x + 33, 60, a, '') + K.t(x + 33, 79, b, 's'));
      let h = K.t(170, 22, '2 Mg + O₂ → 2 MgO', 'b');
      h += caja(8, v.a, '48 g', 'de Mg', 'fg') + caja(94, v.b, '2 mol', 'de Mg', 'fa') + caja(180, v.c, '2 mol', 'de MgO', 'fa') + caja(266, v.d, '80 g', 'de MgO', 'fo');
      h += K.f(v.b, K.ar(76, 64, 92, 64, 'lg') + K.t(84, 110, '÷ 24', 's tg')) + K.f(v.c, K.ar(162, 64, 178, 64, 'la') + K.t(170, 110, 'receta 2 : 2', 's ta')) + K.f(v.d, K.ar(248, 64, 264, 64, 'lo') + K.t(256, 110, '× 40', 's to'));
      h += K.t(170, 134, 'Mg: 24 · O: 16 · MgO: 40', 's tm');
      return h + K.f(v.e, K.r(30, 146, 280, 28, 'fo', 8) + K.t(170, 165, '48 g de Mg + 32 g de O₂ = 80 g', 's'));
    };
    // Lo esperado y lo obtenido.
    const rinde = (v, K) => {
      let h = K.f(v.a, K.t(30, 28, 'esperado: 50 g', 's tm', 'start') + K.r(30, 36, 250, 24, 'fc', 6));
      h += K.f(v.b, K.t(30, 86, 'obtenido: 40 g', 's to', 'start') + K.r(30, 94, 200 * Math.min(1, v.b), 24, 'fo', 6));
      h += K.f(v.c, K.t(170, 146, '40 ÷ 50 = 0.8', 'b tg')) + K.f(v.d, K.t(170, 172, '0.8 × 100 = 80 %', 'b to'));
      return h + K.f(v.e, K.t(170, 196, 'algo se pega, se riega o no reacciona', 's tm'));
    };
    const obtenido = (v, K) => {
      const o = R(v.o);
      return K.t(30, 24, 'esperado: 20 g', 's tm', 'start') + K.r(30, 32, 260, 22, 'fc', 6) + K.t(30, 78, `obtenido: ${o} g`, 's to', 'start') + K.r(30, 86, 13 * o, 22, 'fo', 6) + K.t(170, 132, `rendimiento: ${o * 5} %`, 'b');
    };
    // Tres ideas equivocadas, como situaciones.
    const errores = creePasa([
      [(K, x, y) => K.r(x - 44, y - 12, 32, 26, 'fz', 4) + K.t(x, y + 6, '=', 'b') + K.r(x + 12, y - 12, 32, 26, 'fz', 4), 'todo mol pesa lo mismo',
        (K, x, y) => K.r(x - 48, y - 6, 36, 20, 'fz', 4) + K.t(x - 30, y + 8, '12 g', 's') + K.r(x + 4, y - 14, 46, 28, 'fg', 4) + K.t(x + 27, y + 5, '56 g', 's'), 'pesan 12 g y 56 g'],
      [(K, x, y) => K.t(x, y + 6, '2 g + 1 g', 'b'), 'los coeficientes: gramos', (K, x, y) => K.t(x, y + 6, '2 mol + 1 mol', 'b'), 'son moles, no gramos'],
      [(K, x, y) => [0, 1, 2, 3, 4, 5].map(i => K.c(x - 35 + i * 14, y - 6, 5, 'fa')).join('') + [0, 1, 2, 3].map(i => K.c(x - 21 + i * 14, y + 9, 5, 'fg')).join(''), 'limita: menos moles',
        (K, x, y) => K.t(x, y + 6, '6 ÷ 3 = 2 · 4 ÷ 1 = 4', ''), 'limita: menos recetas'],
    ]);

    xpDetalla('icf-cn-reacciones-2', {
      luego: {
        'Desde cero: contar por paquetes': [
          ['Paso a paso: la masa molar, sumando átomos',
            xpMira('dibujo', 'Un mol de cada sustancia pesa distinto. Ese peso se llama **masa molar** y se calcula sumando los átomos de la fórmula.', { dib: masaMolar, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 216 }, [
              ['Una docena de huevos y una de sandías tienen doce cosas, pero no pesan igual.', { b: 1 }],
              ['Con los moles pasa lo mismo: igual número de partículas, distinta masa.', {}],
              ['La tabla periódica trae la masa de cada átomo: hidrógeno 1, carbono 12, nitrógeno 14, oxígeno 16.', { a: 1 }],
              ['Ese número, puesto en gramos, es lo que pesa un mol de esos átomos.', {}],
              ['Para una molécula se suman sus átomos. Amoníaco, NH₃: catorce más tres por uno.', { c: 1 }, '$14 + 3 \\times 1 = 17$'],
              ['Un mol de amoníaco pesa 17 gramos. Eso se llama su masa molar.', { d: 1 }],
              ['La piedra caliza, CaCO₃, con calcio de 40: su masa molar es 100 gramos.', { e: 1 }, '$40 + 12 + 3 \\times 16 = 100$'],
            ], 'Masa molar: suma las masas de los átomos de la fórmula; cada subíndice multiplica la de su átomo.'),
            xpHaz('dibujo', 'El gas oxígeno es **O₂** y cada átomo de O vale 16. Pon en la balanza los **gramos** que pesa un mol de O₂.', { dib: pesaO2, v: { g: 10 }, metas: { g: 32 }, alto: 200,
              manijas: [{ k: 'g', min: 0, max: 60, paso: 2, et: 'masa de un mol de O₂ (g)' }], pista: 'Mira cuántos átomos trae la molécula y cuánto vale cada uno.' }, '$2 \\times 16 = 32$ g: el subíndice 2 dice que la molécula lleva dos átomos de oxígeno.')],
          ['Paso a paso: de gramos a moles y de vuelta',
            xpMira('dibujo', 'Las balanzas dan **gramos**, pero las recetas de la química van en **moles**. Hay que saber pasar de unos a otros.', { dib: gramosMoles, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 188 }, [
              ['Pasar de gramos a moles es preguntar cuántos paquetes caben.', { a: 1 }],
              ['Hay 90 gramos de agua, y cada mol de agua pesa 18 gramos.', { b: 1 }],
              ['Se reparten los 90 gramos en paquetes de 18: caben cinco.', { c: 1 }],
              ['Gramos entre masa molar: 90 entre 18 son 5 moles.', { d: 1 }, '$90 \\div 18 = 5$'],
              ['Al revés se multiplica. Tres moles de soda cáustica, NaOH, de 40 gramos cada uno.', { e: 1 }],
              ['Moles por masa molar: 3 por 40 son 120 gramos.', { g: 1 }, '$3 \\times 40 = 120$'],
            ], 'De gramos a moles se divide entre la masa molar; de moles a gramos se multiplica por ella.'),
            xpHaz('dibujo', 'Hay **132 g** de dióxido de carbono, y cada mol de CO₂ pesa **44 g**. Pon cuántos **moles** son.', { dib: paquetes, v: { n: 1 }, metas: { n: 3 }, alto: 190,
              manijas: [{ k: 'n', min: 0, max: 6, paso: 1, et: 'moles de CO₂' }], pista: 'Ve agregando paquetes de un mol hasta juntar la masa que hay.' }, '$132 \\div 44 = 3$ moles: caben tres paquetes de 44 g.')],
        ],
        'La receta': [['Paso a paso: balancear antes de usar la receta',
          simMira('reacciones-balanza-nh3', 'Los coeficientes son la receta, pero solo valen si la ecuación está **balanceada**. Mira un caso donde un lado trae 3 y el otro 2.', {}, [
            ['Una receta solo sirve con la ecuación balanceada. Primero se balancea; después se calcula.', {}],
            ['El amoníaco se separa en nitrógeno e hidrógeno. Hay tres hidrógenos antes y dos después.', {}],
            ['Tres y dos caben ambos en seis: se ponen dos NH₃, que traen seis hidrógenos.', { a: 2 }],
            ['Y tres H₂, que también traen seis. El hidrógeno ya cuadra.', { c: 3 }],
            ['Nitrógeno: dos antes y dos después. No hay que tocar nada más.', {}],
            ['La receta quedó lista: dos de amoníaco dan una de nitrógeno y tres de hidrógeno.', {}],
          ], 'Si un átomo aparece de a 3 y de a 2, llévalos ambos a 6. Con la ecuación balanceada ya hay receta.'),
          simHaz('reacciones-balanza-alumina', 'El aluminio de las latas se saca separando su óxido con electricidad: Al₂O₃ → Al + O₂. Mueve los **coeficientes** hasta balancearla.',
            { hasta: c => c.ok && c.min, sol: { a: 2, b: 4, c: 3 } }, 'Seis oxígenos a cada lado: 2 Al₂O₃ y 3 O₂. Dos Al₂O₃ traen cuatro aluminios: 4 Al.')]],
        'El que limita': [['Paso a paso: el reactivo límite y el exceso',
          xpMira('dibujo', 'El reactivo que se acaba primero se llama **reactivo límite**; el que sobra está en **exceso**. Míralo en una fábrica de bicicletas.', { dib: bicis, v: { a: 0, b: 0, k: 0, d: 0, e: 0 }, alto: 204 }, [
            ['Una fábrica arma bicicletas: cada una lleva dos ruedas y un marco.', { a: 1 }],
            ['En la bodega hay diez ruedas y siete marcos. ¿Cuántas bicicletas salen?', { b: 1 }],
            ['Se arman una por una. Cada bicicleta gasta dos ruedas y un marco.', { k: 2 }],
            ['Con la quinta se acaban las ruedas. Ya no se puede armar otra.', { k: 5 }],
            ['Lo que se acaba primero es el reactivo límite: decide cuánto producto sale.', { d: 1 }],
            ['Lo que queda sin usar está en exceso: aquí sobran dos marcos.', { e: 1 }],
            ['Ojo: había más ruedas que marcos y, aun así, las ruedas limitaron.', {}],
          ], 'Reactivo límite: el que se acaba primero y fija el producto. El otro queda en exceso.'),
          simHaz('reacciones-limite-co', 'Receta: 2CO + O₂ → 2CO₂. Hay **4** moléculas de O₂. Mueve el **CO** hasta que no sobre nada de ninguno.',
            { v: { nA: 2, nB: 4 }, mueve: ['nA'], hasta: c => c.rec > 0 && !c.sobA && !c.sobB, sol: { nA: 8 },
              predice: { q: 'Hay 4 de O₂. Para que no sobre nada, de CO hacen falta…', ops: ['2', '4', '8'], bien: 2, porque: 'Cada O₂ gasta dos CO: para 4 de O₂ van 8 de CO.' } },
            'Para gastar 4 de O₂ hacen falta 8 de CO: salen 4 recetas y 8 moléculas de CO₂.')]],
        'Más difícil: de gramos a gramos': [
          ['Paso a paso: gramos, moles, receta y gramos',
            xpMira('dibujo', 'De gramos de un reactivo a gramos de producto hay **tres pasos**. Míralos despacio con el magnesio, que arde con luz blanca.', { dib: cadena, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 184 }, [
              ['El magnesio arde y forma óxido de magnesio. Hay 48 gramos de magnesio.', { a: 1 }],
              ['Paso uno, a moles: cada mol de magnesio pesa 24 gramos. Son 2 moles.', { b: 1 }, '$48 \\div 24 = 2$'],
              ['Paso dos, la receta: dos de magnesio dan dos de óxido. Salen 2 moles.', { c: 1 }],
              ['Paso tres, a gramos: cada mol de óxido pesa 40. Son 80 gramos.', { d: 1 }, '$2 \\times 40 = 80$'],
              ['Compruébalo con la masa: 48 de magnesio más 32 de oxígeno dan 80.', { e: 1 }, '$48 + 32 = 80$'],
              ['Nunca se pasa directo de gramos a gramos: en la mitad siempre van los moles.', {}],
            ], 'Tres pasos: gramos a moles (dividir), receta en moles, y moles a gramos (multiplicar).'),
            xpHaz('casillas', 'La piedra caliza se descompone: CaCO₃ → CaO + CO₂. Hay **200 g** de CaCO₃ (100 g por mol); el CO₂ pesa 44 g por mol.', { filas: [{ tex: 'moles de $CaCO_3$', r: '2' }, { tex: 'gramos de $CO_2$ que salen', r: '88 g' }, { tex: 'gramos de $CaO$ que quedan', r: '112 g' }], fichas: ['2', '88 g', '112 g', '200 g', '44 g', '4.5'], pista: 'Divide los gramos entre la masa molar; la receta es uno a uno; al final multiplica y resta.' }, '$200 \\div 100 = 2$ moles; $2 \\times 44 = 88$ g de CO₂ y quedan $200 - 88 = 112$ g de CaO.')],
          ['Paso a paso: el rendimiento',
            xpMira('dibujo', 'El **rendimiento** dice qué parte de lo que se esperaba se obtuvo de verdad. Se da en porcentaje.', { dib: rinde, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 206 }, [
              ['La cuenta con la receta dice cuánto producto debería salir: lo esperado.', { a: 1 }],
              ['En el laboratorio casi siempre sale menos: eso es lo obtenido.', { b: 1 }],
              ['El rendimiento compara los dos: lo obtenido entre lo esperado.', { c: 1 }, '$40 \\div 50 = 0.8$'],
              ['Por cien, queda en porcentaje: el rendimiento fue del 80 %.', { d: 1 }, '$0.8 \\times 100 = 80$'],
              ['Sale menos porque algo se queda pegado, se riega o no alcanza a reaccionar.', { e: 1 }],
              ['Nunca pasa de 100 %: no puede salir más de lo que permite la receta.', {}],
            ], 'Rendimiento: lo obtenido entre lo esperado, por cien. Nunca supera el 100 %.'),
            xpHaz('dibujo', 'La receta prometía **20 g** de jabón. Pon cuántos gramos se **obtuvieron** si el rendimiento fue del **90 %**.', { dib: obtenido, v: { o: 8 }, metas: { o: 18 }, alto: 200,
              manijas: [{ k: 'o', min: 0, max: 20, paso: 1, et: 'gramos obtenidos' }], lee: v => `$${R(v.o)} \\div 20 = ${XPK.sig(R(v.o) / 20)}$`, pista: 'Busca primero cuánto es el 10 % de lo esperado.' }, '$18 \\div 20 = 0.9$, o sea 90 %: de cada 10 g esperados salieron 9.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Antes del final, tres ideas **equivocadas** muy comunes sobre los moles. Mira lo que se cree y lo que de verdad pasa.', { dib: errores, v: { ...CREE }, alto: 218 }, [
              ['Primera idea equivocada: creer que un mol de cualquier sustancia pesa lo mismo.', { a1: 1 }],
              ['Un mol tiene igual número de partículas, pero el de hierro pesa más que el de carbono.', { b1: 1 }],
              ['Segunda: leer los coeficientes como gramos. Dos gramos con un gramo, y listo.', { a2: 1 }],
              ['Los coeficientes cuentan moles. Para usar gramos, primero se pasa a moles.', { b2: 1 }],
              ['Tercera: creer que limita el reactivo que tiene menos cantidad.', { a3: 1 }],
              ['Limita el que da menos recetas: seis entre tres son dos; cuatro entre uno, cuatro.', { b3: 1 }],
            ], 'Un mol no pesa igual en todo; los coeficientes son moles; limita el que da menos recetas.'),
            simHaz('reacciones-limite-al', 'Receta: 2Al + 3Cl₂ → 2AlCl₃. Hay 6 de cada uno. Sube el **cloro** hasta que no sobre **nada**.',
              { v: { nA: 6, nB: 6 }, mueve: ['nB'], hasta: c => c.rec > 0 && !c.sobA && !c.sobB, sol: { nB: 9 },
                predice: { q: 'Receta: 2Al + 3Cl₂. Hay 6 de cada uno. ¿Cuál se acaba primero?', ops: ['el Al', 'el Cl₂', 'ninguno'], bien: 1, porque: 'Cada receta gasta 3 de Cl₂ y solo 2 de Al: el cloro se va más rápido.' } },
              'Con 6 de Al salen 3 recetas, y 3 recetas gastan $3 \\times 3 = 9$ de Cl₂.')],
        ],
      },
      practica: {
        'Paso a paso: la masa molar, sumando átomos': ['reacciones-masa-molar'],
        'Paso a paso: de gramos a moles y de vuelta': ['reacciones-gramos-moles'],
        'Paso a paso: balancear antes de usar la receta': ['reacciones-receta-oxido'],
        'Paso a paso: el reactivo límite y el exceso': ['reacciones-limite-tanques'],
        'Paso a paso: gramos, moles, receta y gramos': ['reacciones-electrolisis-gramos'],
        'Paso a paso: el rendimiento': ['completa-solucion'],
        'Lo que se cree y lo que pasa': ['caza-error'],
      },
      cierre: 'Masa molar, de gramos a moles, la receta balanceada, el reactivo límite y el rendimiento: siempre pasando por moles.',
    });
  }

  // ============================================================================================ 3 · ácidos, bases y pH
  {
    // Los dos iones, el vaso de un ácido y el de una base.
    const iones = (v, K) => {
      const vaso = (x, s, t) => { let q = vasito(K, x, 78, 100, 72, 'fc'); [[22, 114], [56, 108], [80, 126], [38, 136], [68, 138]].forEach(([a, b]) => { q += ion(K, x + a, b, s, t, 11); }); return q; };
      let h = K.f(v.a, ion(K, 60, 30, 'H⁺', 'fF') + K.t(60, 62, 'ion hidrógeno', 's'));
      h += K.f(v.b, ion(K, 170, 30, 'OH⁻', 'fA') + K.t(170, 62, 'ion hidróxido', 's'));
      h += K.f(v.c, K.c(280, 30, 17, 'fo') + K.t(280, 34, 'H₂O', 's') + K.t(280, 62, 'agua', 's'));
      h += K.f(v.d, vaso(30, 'H⁺', 'fF') + K.t(80, 168, 'ácido: suelta H⁺', 's tf'));
      h += K.f(v.e, vaso(210, 'OH⁻', 'fA') + K.t(260, 168, 'base: suelta OH⁻', 's ta'));
      return h + K.f(v.g, K.t(170, 196, 'H⁺ + OH⁻ → H₂O', 'b'));
    };
    // Ácidos y bases de la casa, suaves y fuertes.
    const casa = (v, K) => {
      let h = K.t(87, 18, 'ácidos', 'tf') + K.t(253, 18, 'bases', 'ta') + K.l(170, 8, 170, 130, 'ls');
      h += K.f(v.a, VV.chip(48, 42, 'limón') + VV.chip(122, 42, 'vinagre') + VV.chip(87, 74, 'jugo de naranja'));
      h += K.f(v.b, VV.chip(87, 112, 'ácido de batería', 'ff'));
      h += K.f(v.c, VV.chip(204, 42, 'jabón') + VV.chip(282, 42, 'bicarbonato') + VV.chip(253, 74, 'leche de magnesia'));
      h += K.f(v.d, VV.chip(253, 112, 'destapacañerías', 'fa'));
      h += K.f(v.e, VV.chip(170, 152, 'agua pura: neutra', 'fo'));
      return h + K.f(v.g, K.t(170, 186, 'los fuertes queman: ni tocar ni probar', 's tm'));
    };
    // Contar los pasos entre dos pH: un diez por cada paso.
    const salto = (K, a, b, y, cls, tcls) => { const x1 = 29.5 + a * 20, x2 = 29.5 + b * 20; return `<path class="xl ${cls}" d="M${x1} ${y} Q${(x1 + x2) / 2} ${y - 22} ${x2} ${y}"/>` + K.t((x1 + x2) / 2, y - 20, '×10', `s ${tcls}`); };
    const dieces = (v, K) => {
      const k = R(v.k), m = R(v.m);
      let h = K.f(v.a, tira(K, 50));
      for (let i = 0; i < k; i++) h += salto(K, 5 - i, 4 - i, 46, 'lf', 'tf');
      for (let i = 0; i < m; i++) h += salto(K, 9 + i, 10 + i, 46, 'la', 'ta');
      h += K.f(k, K.t(100, 92, `${k} ${k === 1 ? 'paso' : 'pasos'} hacia abajo`, 's tf'));
      h += K.f(v.c, K.r(20, 104, 300, 30, 'ff', 8) + K.t(170, 124, '10 × 10 × 10 = 1 000 veces más H⁺', 's'));
      h += K.f(m, K.t(250, 92, `${m} ${m === 1 ? 'paso' : 'pasos'} hacia arriba`, 's ta'));
      return h + K.f(v.e, K.r(20, 142, 300, 30, 'fa', 8) + K.t(170, 162, '10 × 10 = 100 veces menos H⁺', 's'));
    };
    // Un ácido y una base: el H⁺ y el OH⁻ hacen agua; los otros dos iones, una sal.
    const sal = (v, K) => {
      let h = K.f(v.a, K.t(75, 16, 'ácido: HCl', 's tf') + ion(K, 50, 40, 'Cl⁻', 'fo') + ion(K, 100, 40, 'H⁺', 'fF'));
      h += K.f(v.b, K.t(265, 16, 'base: NaOH', 's ta') + ion(K, 240, 40, 'OH⁻', 'fA') + ion(K, 290, 40, 'Na⁺', 'fg'));
      h += K.f(v.c, K.ar(108, 54, 153, 98, 'lm') + K.ar(232, 54, 187, 98, 'lm') + K.c(170, 112, 19, 'fa') + K.t(170, 116, 'H₂O', 's') + K.t(170, 146, 'agua', 's'));
      h += K.f(v.d, K.ar(46, 58, 138, 170, 'lm') + K.ar(294, 58, 202, 170, 'lm') + ion(K, 156, 180, 'Cl⁻', 'fo', 14) + ion(K, 184, 180, 'Na⁺', 'fg', 14) + K.t(170, 212, 'sal: NaCl, la de cocina', 's'));
      return h + K.f(v.e, K.t(170, 234, 'ácido + base → sal + agua', ''));
    };
    // Corregir un pH: una base lo sube, un ácido lo baja y el agua sola lo acerca a 7.
    const corrige = (v, K) => {
      const x1 = 29.5 + v.p1 * 20, x2 = 29.5 + v.p2 * 20;
      let h = K.f(v.a, tira(K, 78) + K.p([[x1 - 7, 62], [x1 + 7, 62], [x1, 75]], 'fF') + K.t(x1, 54, 'lago', 's tf'));
      h += K.f(v.b, K.t(170, 20, 'lago ácido: se le agrega cal, una base', 's') + K.ar(126, 34, 160, 34, 'lf'));
      h += K.f(v.c, K.p([[x2 - 7, 112], [x2 + 7, 112], [x2, 99]], 'fA') + K.t(x2, 126, 'piscina', 's ta'));
      h += K.f(v.d, K.ar(206, 138, 172, 138, 'la') + K.t(170, 156, 'piscina básica: se le agrega un ácido', 's'));
      return h + K.f(v.e, K.r(20, 168, 300, 30, 'fo', 8) + K.t(170, 188, 'solo agua: se acerca a 7, no lo cruza', 's'));
    };
    // Tres ideas equivocadas, como situaciones. La tira pequeña lleva una marca en un pH y, si hace falta, una flecha a otro.
    const mini = (p, q) => (K, cx, cy) => {
      const x = k => cx - 66 + k * 9;
      let h = '';
      for (let k = 0; k <= 14; k++) h += K.r(x(k), cy - 8, 8, 10, k < 7 ? 'fF' : k > 7 ? 'fA' : 'fo', 2);
      h += K.p([[x(p), cy - 18], [x(p) + 8, cy - 18], [x(p) + 4, cy - 10]], 'fk');
      return h + (q == null ? '' : K.ar(x(p) + 4, cy + 9, x(q) + 4, cy + 9, 'la'));
    };
    const errores = creePasa([
      [mini(12), 'pH 12: «muy ácido»', mini(2), 'ácido es pH bajo: 2'],
      [(K, x, y) => K.t(x, y + 6, 'pH 6 → pH 3: × 2', 'b'), 'apenas el doble de ácido', (K, x, y) => K.t(x, y + 6, '10 × 10 × 10', 'b'), 'mil veces más ácido'],
      [mini(3, 10), 'con agua pasa a ser base', mini(3, 6), 'se acerca a 7 y ahí queda'],
    ]);

    // Esta lección ya lleva dos simulaciones puestas con xpSuma (js/explora-sim-icf-cn.js), que cuenta en XP_SUMA cuántos pasos
    // `simula` tiene. Las cuatro de aquí se anotan en la misma cuenta.
    XP_SUMA['icf-cn-reacciones-3'] = (XP_SUMA['icf-cn-reacciones-3'] || 0) + 4;

    xpDetalla('icf-cn-reacciones-3', {
      luego: {
        'Desde cero: ácido, básico y neutro': [
          ['Paso a paso: los iones H⁺ y OH⁻',
            xpMira('dibujo', 'Detrás de lo agrio y lo resbaloso hay dos **iones**: el H⁺ y el OH⁻. Con ellos se explica todo lo que sigue.', { dib: iones, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 206 }, [
              ['En Átomo y Enlaces viste que un ion es un átomo, o un grupo, con carga eléctrica.', { a: 1 }],
              ['El H⁺ es un hidrógeno que perdió su electrón: quedó con carga positiva.', {}],
              ['El OH⁻ es un oxígeno con un hidrógeno y un electrón de más: carga negativa.', { b: 1 }],
              ['Un ácido es una sustancia que, puesta en agua, suelta iones H⁺.', { d: 1 }],
              ['Una base es la que suelta iones OH⁻, o atrapa los H⁺ que encuentra.', { e: 1 }],
              ['Cuando un H⁺ y un OH⁻ se encuentran, se unen y forman agua.', { c: 1, g: 1 }],
            ], 'Ácido: suelta H⁺ en agua. Base: suelta OH⁻. Un H⁺ con un OH⁻ forman agua.'),
            simHaz('neutraliza', 'En el vaso hay 3 gotas de ácido: 3 H⁺. Agrega **base** hasta que sobren **2 OH⁻**.',
              { v: { ac: 3, ba: 0 }, mueve: ['ba'], hasta: c => c.sobra === -2, sol: { ba: 5 } }, 'Tres OH⁻ se unen con los tres H⁺ y forman agua; los otros dos sobran: queda básica.')],
          ['Paso a paso: ácidos y bases de la casa',
            xpMira('dibujo', 'Los ácidos y las bases no son cosa de laboratorio: están en la **cocina** y en el **baño**. Unos son suaves y otros, peligrosos.', { dib: casa, v: { a: 0, b: 0, c: 0, d: 0, e: 0, g: 0 }, alto: 196 }, [
              ['En la cocina hay ácidos suaves: el limón, el vinagre y el jugo de naranja.', { a: 1 }],
              ['También hay ácidos fuertes, como el de las baterías de carro. Esos queman la piel.', { b: 1 }],
              ['Bases suaves: el jabón, el bicarbonato y la leche de magnesia para la acidez.', { c: 1 }],
              ['Y bases fuertes, como la soda cáustica del destapacañerías. También queman.', { d: 1 }],
              ['El agua pura no es ácida ni básica: es neutra.', { e: 1 }],
              ['Ácido no significa peligroso, ni base significa seguro: depende de qué tan fuerte sea.', { g: 1 }],
            ], 'Ácidos: limón, vinagre. Bases: jabón, bicarbonato. Neutra: agua pura. Los fuertes de ambos lados queman.'),
            xpHaz('hoja', 'Pon al margen qué es cada cosa de la casa.', { modo: 'margen', rotulos: ['ácido', 'base', 'neutra'], meta: [1, 2, 0], paras: [['Leche de magnesia para la acidez del estómago'], ['Agua destilada, sin nada disuelto'], ['Salsa de tomate con vinagre']], pista: 'Piensa si sabe agrio, si se usa para calmar un ácido o si no tiene nada disuelto.' }, 'La leche de magnesia es base, el agua destilada es neutra y el vinagre de la salsa es ácido.')],
          ['Paso a paso: los indicadores',
            simMira('reacciones-indicador', 'Nunca se prueba una sustancia con la lengua. Para saber si es ácida o básica se usa un **indicador**, que avisa con su color.', { s: 3, ind: 0 }, [
              ['Un indicador es una sustancia que cambia de color según sea ácido o base lo que toca.', {}],
              ['El papel tornasol se pone rojo con un ácido, como el jugo de limón.', { s: 0 }],
              ['Y se pone azul con una base, como el agua con jabón.', { s: 5 }],
              ['El jugo de repollo morado es otro indicador: con el limón queda rojo.', { ind: 1, s: 0 }],
              ['Con agua pura sigue morado, su color natural. Así se ve lo neutro.', { s: 3 }],
              ['Con una base, como el agua con jabón, el repollo se vuelve verde.', { s: 5 }],
              ['Y con una base muy fuerte, como el destapacañerías, llega hasta amarillo.', { s: 7 }],
            ], 'Tornasol: rojo con ácido, azul con base. Repollo morado: rojo, morado si es neutro, verde con base.'),
            simHaz('reacciones-indicador', 'Cambia a jugo de **repollo morado** y busca una sustancia que lo ponga **verde**.',
              { v: { s: 1, ind: 0 }, hasta: c => c.rep && c.color === 'verde', sol: { s: 5, ind: 1 } }, 'El repollo morado se pone verde con las bases, como el agua con jabón o el limpiador.')],
        ],
        'Por diez': [['Paso a paso: contar los dieces',
          xpMira('dibujo', 'Cada paso de pH es **por diez**. Para comparar dos sustancias se cuentan los pasos y se multiplica un diez por cada uno.', { dib: dieces, v: { a: 0, k: 0, c: 0, m: 0, e: 0 }, alto: 182 }, [
            ['Para comparar dos pH se cuentan los pasos que hay entre ellos.', { a: 1 }],
            ['De pH 5 a pH 4 hay un paso: diez veces más H⁺.', { k: 1 }],
            ['Hasta pH 2 son tres pasos. Por cada paso, otro diez.', { k: 3 }],
            ['Se multiplican: diez por diez por diez. Mil veces más H⁺, mil veces más ácida.', { c: 1 }, '$10 \\times 10 \\times 10 = 1\\,000$'],
            ['Hacia arriba es al revés: de pH 9 a pH 11 hay dos pasos.', { m: 2 }],
            ['Cien veces más básica, que es lo mismo que cien veces menos H⁺.', { e: 1 }, '$10 \\times 10 = 100$'],
          ], 'Cuenta los pasos y multiplica un 10 por cada uno. Al bajar el pH hay más H⁺; al subir, menos.'),
          simHaz('ph', 'El agua pura tiene pH 7. Busca el **pH** de una sustancia **100 veces más básica**.',
            { v: { pH: 7 }, hasta: (c, v) => v.pH === 9, sol: { pH: 9 },
              predice: { q: 'Cien veces más básica que el agua pura es pH…', ops: ['5', '9', '107'], bien: 1, porque: 'Cien es 10 · 10: dos pasos hacia el lado básico, de 7 a 9.' } },
            'Dos pasos por encima de 7: pH 9. Hacia arriba, más básica; hacia abajo, más ácida.')]],
        'Neutralizar y diluir': [['Paso a paso: ácido más base da sal y agua',
          xpMira('dibujo', 'Cuando un ácido se encuentra con una base ocurre una **neutralización**. Siempre salen dos cosas: **agua** y una **sal**.', { dib: sal, v: { a: 0, b: 0, c: 0, d: 0, e: 0 }, alto: 242 }, [
            ['El ácido clorhídrico, HCl, en agua se separa en H⁺ y un ion cloruro, Cl⁻.', { a: 1 }],
            ['La soda cáustica, NaOH, se separa en OH⁻ y un ion sodio, Na⁺.', { b: 1 }],
            ['El H⁺ y el OH⁻ se unen y forman agua: eso es neutralizar.', { c: 1 }],
            ['Los dos iones que quedan, sodio y cloruro, forman una sal: NaCl, la de cocina.', { d: 1 }],
            ['En química, sal es todo compuesto que queda al unir un ácido con una base.', { e: 1 }],
            ['Por eso un antiácido calma la acidez: es una base que gasta el ácido del estómago.', {}],
          ], 'Ácido + base → sal + agua. El H⁺ y el OH⁻ hacen el agua; los otros dos iones, la sal.'),
          simHaz('neutraliza', 'En el vaso hay **8 gotas de base**. Mueve el **ácido** hasta que todo quede convertido en agua y sal.',
            { v: { ac: 3, ba: 8 }, mueve: ['ac'], hasta: c => c.sobra === 0, sol: { ac: 8 } }, 'Ocho H⁺ para ocho OH⁻: se forman ocho aguas y no sobra ninguno. Queda neutra.')]],
        'Más difícil: la curva de una neutralización': [
          ['Paso a paso: subir o bajar el pH',
            xpMira('dibujo', 'Muchas veces hay que **corregir** un pH. Para subirlo, una base; para bajarlo, un ácido; y con agua sola, apenas se acerca a 7.', { dib: corrige, v: { a: 0, b: 0, c: 0, d: 0, e: 0, p1: 5, p2: 9 }, alto: 206 }, [
              ['Muchas cosas necesitan un pH justo: un cultivo, una piscina, el agua de un lago.', { a: 1 }],
              ['La lluvia ácida dejó un lago en pH 5. Para subirlo se le agrega cal, que es una base.', { b: 1, p1: 6.5 }],
              ['El agua de una piscina con pH 9 está básica. Para bajarlo se agrega un ácido.', { c: 1 }],
              ['Con el ácido baja hacia 7. Siempre se usa lo contrario de lo que sobra.', { d: 1, p2: 7 }],
              ['Agregar solo agua diluye: acerca el pH a 7, pero nunca lo pasa al otro lado.', { e: 1 }],
              ['Y siempre de a poco y midiendo, porque cerca de 7 unas gotas lo cambian mucho.', {}],
            ], 'pH muy bajo: agrega una base. pH muy alto: agrega un ácido. El agua sola acerca a 7 sin cruzarlo.'),
            xpHaz('hoja', 'Pon al margen qué conviene agregar en cada caso.', { modo: 'margen', rotulos: ['una base suave', 'un ácido suave', 'nada: ya está bien'], meta: [1, 2, 0], paras: [['Un jabón líquido salió con pH 11 y debe quedar cerca de 7'], ['Un estanque de peces está en pH 7, justo lo que necesitan'], ['Un jugo quedó con pH 2 y se quiere menos agrio']], pista: 'Mira de qué lado del 7 está cada uno y hacia dónde debe moverse.' }, 'El jabón está muy básico: ácido. El jugo, muy ácido: base. El estanque ya está en su punto.')],
          ['Lo que se cree y lo que pasa',
            xpMira('dibujo', 'Antes del final, tres ideas **equivocadas** muy comunes sobre el pH. Mira lo que se cree y lo que de verdad pasa.', { dib: errores, v: { ...CREE }, alto: 218 }, [
              ['Primera idea equivocada: creer que un pH más alto significa más ácido.', { a1: 1 }],
              ['Es al revés: los ácidos están por debajo de 7. Entre más bajo, más ácido.', { b1: 1 }],
              ['Segunda: creer que pH 3 es apenas el doble de ácido que pH 6.', { a2: 1 }],
              ['Son tres pasos, y cada paso es por diez: mil veces más ácido.', { b2: 1 }],
              ['Tercera: creer que, con mucha agua, un ácido termina convertido en base.', { a3: 1 }],
              ['El agua solo lo diluye: el pH se acerca a 7 y ahí se queda.', { b3: 1 }],
            ], 'pH bajo es ácido; cada paso vale por diez; diluir acerca a 7 pero no cambia de lado.'),
            xpHaz('hoja', 'Toca las **dos** frases correctas.', { modo: 'toca', meta: [0, 2], paras: [['Una sustancia de pH 2 es más ácida que una de pH 5'], ['Entre pH 8 y pH 10 hay el doble de H⁺'], ['Un vinagre muy aguado sigue por debajo de pH 7'], ['Todo lo que tiene pH mayor que 7 es seguro para la piel']], pista: 'Recuerda de qué lado están los ácidos, cuánto vale cada paso y qué hace el agua.' }, 'Menor pH, más ácido; y un ácido diluido se acerca a 7 sin pasar. Las bases fuertes también queman.')],
        ],
      },
      practica: {
        'Paso a paso: los indicadores': ['reacciones-repollo-tubos'],
        'Paso a paso: contar los dieces': ['reacciones-dieces-escala'],
        'Neutralizar y diluir': ['reacciones-diluye-limon'],
        'Paso a paso: ácido más base da sal y agua': ['reacciones-antiacido-justo'],
        'Paso a paso: subir o bajar el pH': ['reacciones-acuario-ajusta', 'completa-solucion'],
        'Lo que se cree y lo que pasa': ['caza-error'],
      },
      cierre: 'Ácido suelta H⁺ y base OH⁻; el indicador los delata; cada paso de pH es por diez; ácido más base da sal y agua.',
    });
  }
}
