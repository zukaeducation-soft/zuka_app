// Álgebra Lineal · juegos de la lección lin-5 «Eliminación de Gauss y Gauss-Jordan» (spec 2026-12-07-curso-algebra-lineal).
// Las operaciones elementales de fila cambian la matriz aumentada casilla por casilla sin cambiar las soluciones: se elige el
// múltiplo que anula, el factor que deja el pivote en 1, se leen pivotes y escalones y se sustituye hacia atrás. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros), dibujo con el kit LK y las piezas XPK; sin lienzo ni colores propios.
(() => {
  const F = LK.F, sg = LK.menos, ft = LK.ftxt;
  const SUB = ['₁', '₂', '₃', '₄', '₅'], fila = i => `F${SUB[i]}`;
  const Q = M => M.map(r => r.map(LK.fr));
  // Fila i más k veces la fila j (fracciones exactas).
  const suma = (M, i, k, j) => Q(M).map((r, a) => (a === i ? r.map((x, c) => F.add(x, F.mul(k, M[j][c]))) : r));
  const escala = (M, i, k) => Q(M).map((r, a) => (a === i ? r.map(x => F.mul(k, x)) : r));
  const cambia = (M, i, j) => { const N = Q(M); [N[i], N[j]] = [N[j], N[i]]; return N; };
  const pivote = r => r.slice(0, -1).findIndex(x => !F.cero(x));
  const par = q => { const s = LK.ftex(q); return LK.F.val(q) < 0 ? `(${s})` : s; };
  const filaTex = r => `(${r.slice(0, -1).map(LK.ftex).join(', ')} \\mid ${LK.ftex(r.at(-1))})`;

  // ---------------------------------------------------------------- el múltiplo que anula bajo el pivote
  // F₂ ← F₂ + k₂F₁ y F₃ ← F₃ + k₃F₁ con dos reglas; la matriz cambia en vivo.  v { k2, k3 }
  //   params { M: 3×4 aumentada (pivote en la casilla 0,0), rk: [min, max], ok }
  const OM = { w: 40, h: 30 }, XM = 150, YM = 30;
  const kBueno = (p, i) => LK.F.val(F.div(F.neg(p.M[i][0]), p.M[0][0]));
  const tras = (p, v) => suma(suma(p.M, 1, v.k2, 0), 2, v.k3, 0);
  XG.figura('ls-multiplicador-fila', {
    ini: () => ({ k2: 0, k3: 0 }),
    manijas: p => [{ k: 'k2', min: p.rk[0], max: p.rk[1], paso: 1, et: 'k₂: F₂ + k₂·F₁' }, { k: 'k3', min: p.rk[0], max: p.rk[1], paso: 1, et: 'k₃: F₃ + k₃·F₁' }],
    ok: (v, p) => v.k2 === kBueno(p, 1) && v.k3 === kBueno(p, 2),
    sol: p => ({ k2: kBueno(p, 1), k3: kBueno(p, 2) }),
    texto: p => `$k_2 = ${kBueno(p, 1)}$ y $k_3 = ${kBueno(p, 2)}$`,
    alto: () => 236,
    dib(v, K, p, f) {
      const k2 = Math.round(v.k2), k3 = Math.round(v.k3), N = tras(p, { k2, k3 }), z = [1, 2].map(i => F.cero(N[i][0]));
      let h = LK.mat(K, XM, YM, N, { ...OM, aug: 3, fila: i => (i ? '' : 'fh'), col: j => (j ? '' : 'fhg'),
        cls: (i, j) => (i && !j && f > 0.5 ? (z[i - 1] ? 'to' : 'tf') : i ? 'tg' : 'ta') });
      const yR = i => YM + 4 + i * OM.h + OM.h / 2 + 5;
      h += K.t(8, yR(0), 'F₁ (pivote)', 's ta', 'start') + K.t(8, yR(1), `F₂ + (${sg(k2)})·F₁`, 's tg', 'start') + K.t(8, yR(2), `F₃ + (${sg(k3)})·F₁`, 's tg', 'start');
      h += K.c(XM + 7 + OM.w / 2, yR(0) - 5, 13, 'fn');
      return h + K.f(f, K.t(332, 18, `bajo el pivote: ${ft(N[1][0])} y ${ft(N[2][0])}`, `s ${z[0] && z[1] ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const N = tras(p, v); return `$F_2 \\to ${filaTex(N[1])}$, $F_3 \\to ${filaTex(N[2])}$`; },
    aviso: (v, p) => {
      for (const [i, k] of [[1, v.k2], [2, v.k3]]) {
        if (k === kBueno(p, i)) continue;
        const r = F.add(p.M[i][0], F.mul(k, p.M[0][0]));
        if (k === -kBueno(p, i) && k) return `En ${fila(i)} sumaste con el signo al revés: bajo el pivote quedó ${ft(r)} en vez de 0. El múltiplo lleva el signo contrario.`;
        return `En ${fila(i)} bajo el pivote queda ${ft(r)}: el múltiplo de F₁ tiene que cancelar el ${ft(p.M[i][0])}.`;
      }
      return 'Revisa los dos múltiplos.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- el factor que deja el pivote en 1
  // Dos filas se multiplican por un factor (una regla por fila, con su lista de factores).  v { a, b } índices en FACT
  //   params { M: 3×4, filas: [i, j], ini: [a, b], ok }
  const FACT = [F(-3), F(-2), F(-1), F(-1, 2), F(-1, 3), F(1, 3), F(1, 2), F(1), F(2), F(3)];
  const OP = { w: 44, h: 30 };
  const iBueno = (p, i) => FACT.findIndex(q => F.eq(q, F.div(1, p.M[i][pivote(p.M[i].map(LK.fr))])));
  const tras2 = (p, v) => escala(escala(p.M, p.filas[0], FACT[v.a]), p.filas[1], FACT[v.b]);
  XG.figura('ls-normaliza-pivote', {
    ini: p => ({ a: p.ini[0], b: p.ini[1] }),
    manijas: p => [{ k: 'a', min: 0, max: FACT.length - 1, paso: 1, et: `factor de ${fila(p.filas[0])}`, rot: v => ft(FACT[v.a]) },
      { k: 'b', min: 0, max: FACT.length - 1, paso: 1, et: `factor de ${fila(p.filas[1])}`, rot: v => ft(FACT[v.b]) }],
    ok: (v, p) => v.a === iBueno(p, p.filas[0]) && v.b === iBueno(p, p.filas[1]),
    sol: p => ({ a: iBueno(p, p.filas[0]), b: iBueno(p, p.filas[1]) }),
    texto: p => p.filas.map(i => `multiplicar $F_${i + 1}$ por $${LK.ftex(FACT[iBueno(p, i)])}$`).join(' y '),
    alto: () => 236,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), N = tras2(p, { a, b }), yR = i => 30 + 4 + i * OP.h + OP.h / 2 + 5;
      const unos = p.filas.map(i => F.eq(N[i][pivote(N[i])], 1));
      let h = LK.mat(K, 140, 30, N, { ...OP, aug: 3, fila: i => (p.filas.includes(i) ? 'fhg' : ''),
        cls: (i, j) => (p.filas.includes(i) && j === pivote(N[i]) ? (f > 0.5 ? (unos[p.filas.indexOf(i)] ? 'to' : 'tf') : 'ta') : '') });
      h += K.t(8, yR(0), 'F₁', 's tm', 'start');
      p.filas.forEach((i, k) => { h += K.t(8, yR(i), `(${ft(FACT[[a, b][k]])})·${fila(i)}`, 's tg', 'start'); });
      return h + K.f(f, K.t(332, 18, unos.every(Boolean) ? 'pivotes en 1' : 'algún pivote no quedó en 1', `s ${unos.every(Boolean) ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const N = tras2(p, v); return p.filas.map(i => `$F_${i + 1} \\to ${filaTex(N[i])}$`).join(', '); },
    aviso: (v, p) => {
      for (const [k, i] of [[v.a, p.filas[0]], [v.b, p.filas[1]]]) {
        if (k === iBueno(p, i)) continue;
        const pv = LK.fr(p.M[i][pivote(p.M[i].map(LK.fr))]), r = F.mul(FACT[k], pv);
        if (F.eq(FACT[k], pv)) return `En ${fila(i)} multiplicaste por el pivote mismo: quedó ${ft(r)}. Para que quede 1 se multiplica por su inverso, 1 entre el pivote.`;
        if (F.eq(r, -1)) return `En ${fila(i)} el pivote quedó en −1: falta el signo. El inverso de un número negativo también es negativo.`;
        return `En ${fila(i)} el pivote quedó en ${ft(r)}, no en 1: busca el número que multiplicado por ${ft(pv)} da 1.`;
      }
      return 'Revisa los dos factores.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- la receta: qué operación se hizo en cada paso
  // Cuatro matrices seguidas; en cada flecha se arrastra la operación de fila que lleva de una a la otra.
  //   params { M: 3×4, ops: [{ t: 'suma' | 'esc' | 'cambia', i, j, k } × 3], extra: [operaciones que sobran], mira, trampas, ok }
  const OR = { w: 22, h: 18 }, POS = [[8, 26], [230, 26], [8, 150], [230, 150]];
  const nomOp = o => (o.t === 'cambia' ? `${fila(o.i)} ↔ ${fila(o.j)}`
    : o.t === 'esc' ? (LK.fr(o.k).d === 1 ? `${sg(o.k)}·${fila(o.i)}` : `(${ft(o.k)})·${fila(o.i)}`)
      : `${fila(o.i)} ${LK.F.val(o.k) < 0 ? '−' : '+'} ${Math.abs(LK.F.val(o.k)) === 1 ? '' : ft(F.mul(LK.F.val(o.k) < 0 ? -1 : 1, o.k))}${fila(o.j)}`);
  const aplica = (M, o) => (o.t === 'cambia' ? cambia(M, o.i, o.j) : o.t === 'esc' ? escala(M, o.i, o.k) : suma(M, o.i, o.k, o.j));
  const cadena = p => p.ops.reduce((a, o) => [...a, aplica(a.at(-1), o)], [Q(p.M)]);
  const SL = [[169, 57], [169, 118], [169, 181]];
  XG.rotula('ls-receta-operaciones', {
    slots: () => SL.map(([x, y]) => ({ x, y, w: 104, h: 34 })),
    fichas: p => [...p.ops.map(nomOp), ...p.extra], metas: p => p.ops.map(nomOp),
    texto: p => p.ops.map(nomOp).join(', ').replace(/F(.)/g, 'F$1'), alto: () => 226,
    fondo(K, p, f) {
      const Ms = cadena(p);
      let h = K.ar(114, 80, 224, 80, 'lm') + K.ar(250, 92, 112, 146, 'lm') + K.ar(114, 204, 224, 204, 'lm');
      Ms.forEach((M, n) => {
        const [x, y] = POS[n], o = p.ops[n - 1];
        const tocada = n ? (o.t === 'cambia' ? [o.i, o.j] : [o.i]) : [];
        h += K.t(x + 51, y - 8, n ? `paso ${n}` : 'inicio', 's tm') + LK.mat(K, x, y, M, { ...OR, aug: 3, fila: i => (tocada.includes(i) && f > 0.5 ? 'fho' : '') });
      });
      return h;
    },
    aviso: (q, p) => { const m = p.ops.map(nomOp), k = m.findIndex((x, i) => q[i][0] !== x); return p.trampas?.[`${k}:${q[k][0]}`] || p.mira[k]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- pivotes y escalones
  // Una manija por fila: se lleva a la columna de su pivote (o a «sin», si la fila es toda de ceros). Al comprobar se dibuja
  // la escalera.  v { p0, p1, p2 } columnas (n + 1 = «sin pivote»)   params { M: 3 filas aumentadas, ini, ok }
  const OE = { w: 46, h: 50 }, XE = 40, YE = 28;
  const cx = j => XE + 7 + j * OE.w + OE.w / 2, cy = i => YE + 4 + i * OE.h + OE.h / 2;
  const pivs = p => p.M.map(r => { const k = pivote(r.map(LK.fr)); return k < 0 ? r.length : k; });
  XG.figura('ls-escalera-pivotes', {
    ini: p => ({ p0: p.ini[0], p1: p.ini[1], p2: p.ini[2] }),
    manijas: p => [0, 1, 2].map(i => ({ k: `p${i}`, min: 0, max: p.M[0].length, paso: 1, rot: () => fila(i), en: v => [cx(v[`p${i}`]), cy(i) + 16], de: x => (x - cx(0)) / OE.w })),
    ok: (v, p) => pivs(p).every((c, i) => v[`p${i}`] === c),
    sol: p => { const c = pivs(p); return { p0: c[0], p1: c[1], p2: c[2] }; },
    texto: p => pivs(p).map((c, i) => `$F_${i + 1}$: ${c === p.M[0].length ? 'sin pivote' : `columna ${c + 1}`}`).join(', '),
    alto: () => 200, pie: 'Arrastra la marca de cada fila hasta su pivote.',
    dib(v, K, p, f) {
      const n = p.M[0].length, c = pivs(p), ch = [0, 1, 2].map(i => Math.round(v[`p${i}`]));
      let h = ch.map((j, i) => (j < n ? K.r(cx(j) - OE.w / 2, cy(i) - OE.h / 2, OE.w, OE.h - 4, 'fh', 4) : '')).join('');
      h += K.f(f, c.map((j, i) => (j < n ? K.r(cx(j) - OE.w / 2, cy(i) - OE.h / 2, OE.w, OE.h - 4, ch[i] === j ? 'fho' : 'fF', 4) : '')).join(''));
      h += LK.mat(K, XE, YE, p.M, { ...OE, aug: n - 1 }).replace(/<text class="xt ([^"]*)" x="([-\d.]+)" y="([-\d.]+)"/g, (m, k, x, y) => `<text class="xt ${k}" x="${x}" y="${(+y - 9).toFixed(2)}"`);
      h += [...Array(n - 1)].map((_, j) => K.t(cx(j), YE - 8, `x${SUB[j]}`, 's tm')).join('') + K.t(cx(n - 1), YE - 8, 'b', 's tm') + K.t(cx(n), YE - 8, 'sin', 's tm');
      h += K.r(cx(n) - 18, YE + 4, 36, OE.h * 3, 'fc', 6);
      // La escalera: baja por la izquierda de cada pivote.
      const esc = [], tope = YE + 2;
      c.forEach((j, i) => { if (j >= n) return; const x = cx(j) - OE.w / 2; esc.push([x, i ? cy(i) - OE.h / 2 : tope], [x, cy(i) + OE.h / 2 - 4]); if (c[i + 1] != null && c[i + 1] < n) esc.push([cx(c[i + 1]) - OE.w / 2, cy(i) + OE.h / 2 - 4]); });
      return h + K.f(f, esc.length > 1 ? K.pl(esc, 'lo gr') : '');
    },
    lee: (v, p) => [0, 1, 2].map(i => `$F_${i + 1}$: ${v[`p${i}`] === p.M[0].length ? 'sin pivote' : `columna ${v[`p${i}`] + 1}`}`).join(', '),
    aviso: (v, p) => {
      const n = p.M[0].length, c = pivs(p);
      for (let i = 0; i < 3; i++) {
        const k = v[`p${i}`];
        if (k === c[i]) continue;
        if (c[i] === n) return `${fila(i)} es toda de ceros: no tiene pivote. Lleva su marca a «sin».`;
        if (k === n) return `${fila(i)} sí tiene pivote: su primer número distinto de cero.`;
        if (k === n - 1) return `La columna b no es de una incógnita: el pivote de ${fila(i)} está en la parte de A.`;
        if (k < c[i]) return `En esa casilla de ${fila(i)} hay un 0: el pivote es el primer número distinto de cero, de izquierda a derecha.`;
        return `En ${fila(i)} hay un número distinto de cero más a la izquierda: ese es el pivote.`;
      }
      return 'Revisa las marcas.';
    },
    bien: (v, p) => p.ok,
  });

  // ---------------------------------------------------------------- sustitución hacia atrás desde la matriz escalonada
  // Matriz escalonada 3×4 con solución única; el valor de cada incógnita se arrastra junto a su fila, de abajo hacia arriba.
  //   params { M, extra: [fichas que sobran], mira: [aviso z, y, x], trampas, ok }
  const OS = { w: 40, h: 44 }, XS = 30, YS = 20, VAR = ['x', 'y', 'z'];
  const solu = p => LK.rref(p.M).R.map(r => r[3]);
  const yS = i => YS + 4 + i * OS.h + OS.h / 2;
  XG.rotula('ls-sustitucion-atras', {
    slots: () => [2, 1, 0].map(i => ({ x: 290, y: yS(i), w: 66, h: 36 })),
    fichas: p => [...[2, 1, 0].map(i => ft(solu(p)[i])), ...p.extra], metas: p => [2, 1, 0].map(i => ft(solu(p)[i])),
    texto: p => `$z = ${LK.ftex(solu(p)[2])}$, $y = ${LK.ftex(solu(p)[1])}$, $x = ${LK.ftex(solu(p)[0])}$`, alto: () => 226,
    fondo(K, p, f) {
      const s = solu(p);
      let h = LK.mat(K, XS, YS, p.M, { ...OS, aug: 3 }) + VAR.map((x, i) => K.t(252, yS(i) + 5, `${x} =`, 'ta', 'end')).join('');
      h += VAR.map((x, j) => K.t(XS + 7 + j * OS.w + OS.w / 2, YS - 6, x, 's tm')).join('');
      h += K.f(f, K.ar(333, yS(2) + 14, 333, yS(0) - 14, 'lm'));
      h += K.f(f, p.M.map((r, i) => {
        const t = r.slice(0, 3).map((a, j) => (F.cero(a) ? '' : `${ft(a)}·${ft(s[j])}`)).filter(Boolean).join(' + ').replace(/\+ −/g, '− ');
        return K.t(170, 178 + i * 17, `${fila(i)}: ${t} = ${ft(r[3])} ✓`, 's to');
      }).join(''));
      return h;
    },
    aviso: (q, p) => { const m = [2, 1, 0].map(i => ft(solu(p)[i])), k = m.findIndex((x, i) => q[i][0] !== x); return p.trampas?.[`${k}:${q[k][0]}`] || p.mira[k]; },
    bien: p => p.ok,
  });

  // ---------------------------------------------------------------- Gauss-Jordan: limpiar encima del pivote
  // La matriz ya está escalonada con pivotes 1; se anulan las casillas encima del último pivote con dos reglas.  v { a, b }
  //   params { M: 3×4, ok }
  const OL = { w: 40, h: 30 }, XL = 150, YL = 30;
  const kArriba = (p, i) => LK.F.val(F.neg(p.M[i][2]));
  const tras3 = (p, v) => suma(suma(p.M, 0, v.a, 2), 1, v.b, 2);
  XG.figura('ls-limpia-arriba', {
    ini: () => ({ a: 0, b: 0 }),
    manijas: () => [{ k: 'a', min: -5, max: 5, paso: 1, et: 'a: F₁ + a·F₃' }, { k: 'b', min: -5, max: 5, paso: 1, et: 'b: F₂ + b·F₃' }],
    ok: (v, p) => v.a === kArriba(p, 0) && v.b === kArriba(p, 1),
    sol: p => ({ a: kArriba(p, 0), b: kArriba(p, 1) }),
    texto: p => `$a = ${kArriba(p, 0)}$ y $b = ${kArriba(p, 1)}$`,
    alto: () => 236,
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b), N = tras3(p, { a, b }), z = [0, 1].map(i => F.cero(N[i][2]));
      let h = LK.mat(K, XL, YL, N, { ...OL, aug: 3, fila: i => (i === 2 ? 'fh' : ''), col: j => (j === 2 ? 'fhg' : ''),
        cls: (i, j) => (j === 2 && i < 2 && f > 0.5 ? (z[i] ? 'to' : 'tf') : '') });
      const yR = i => YL + 4 + i * OL.h + OL.h / 2 + 5;
      h += K.t(8, yR(0), `F₁ + (${sg(a)})·F₃`, 's tg', 'start') + K.t(8, yR(1), `F₂ + (${sg(b)})·F₃`, 's tg', 'start') + K.t(8, yR(2), 'F₃ (pivote)', 's ta', 'start');
      h += K.c(XL + 7 + 2 * OL.w + OL.w / 2, yR(2) - 5, 13, 'fn');
      return h + K.f(f, K.t(332, 18, z[0] && z[1] ? 'columna del pivote limpia' : `encima del pivote: ${ft(N[0][2])} y ${ft(N[1][2])}`, `s ${z[0] && z[1] ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => { const N = tras3(p, v); return `$F_1 \\to ${filaTex(N[0])}$, $F_2 \\to ${filaTex(N[1])}$`; },
    aviso: (v, p) => {
      for (const [i, k] of [[0, v.a], [1, v.b]]) {
        if (k === kArriba(p, i)) continue;
        const r = F.add(p.M[i][2], k);
        if (k && k === -kArriba(p, i)) return `En ${fila(i)} sumaste con el signo al revés: encima del pivote quedó ${ft(r)}.`;
        return `En ${fila(i)} encima del pivote queda ${ft(r)}: como el pivote vale 1, el múltiplo es el número de encima con el signo cambiado.`;
      }
      return 'Revisa los dos múltiplos.';
    },
    bien: (v, p) => p.ok,
  });

  // ------------------------------------------------------------------- en movimiento: restar filas hasta el cero
  // Se fija cuántas veces se resta F₁ a F₂; al soltar, las barras de F₂ cambian hasta F₂ − m·F₁.
  //   tiro { q, F1: [4 números], F2: [4 números], m }
  const XB = j => 70 + j * 62, Y0 = 150;
  const escalaB = t => { let M = 1; for (let v = 0; v <= 9; v++) t.F2.forEach((x, j) => { M = Math.max(M, Math.abs(x - v * t.F1[j])); }); return 54 / M; };
  XG.tiros('ls-resta-filas', {
    perilla: () => ({ et: 'veces que se resta F₁', min: 0, max: 9, cara: v => v, lee: v => `F₂ − ${v}·F₁` }),
    meta: t => t.m, alto: 232, ms: 1500, pie: 'Fija cuántas veces se resta F₁ y suelta.',
    dib(t, v, K, p, f) {
      const u = escalaB(t), m = v == null ? 0 : v * f, R = t.F2.map((x, j) => x - m * t.F1[j]);
      let h = LK.mat(K, 60, 8, [t.F1], { w: 62, h: 22, aug: 3, et: 'F₁', cls: j => (j ? 'ta' : 'ta') }) + K.c(60 + 7 + 31, 8 + 4 + 11, 13, 'fn');
      h += LK.mat(K, 60, 42, [t.F2], { w: 62, h: 22, aug: 3, et: 'F₂', cls: () => 'tg' });
      h += K.l(40, Y0, 330, Y0, 'lm') + ['x', 'y', 'z', 'b'].map((e, j) => K.t(XB(j) + 28, 224, e, 's tm')).join('');
      R.forEach((x, j) => {
        const hh = x * u, top = Math.min(Y0, Y0 - hh), ok = j === 0 && v != null && f >= 1;
        h += K.r(XB(j) + 10, top, 36, Math.abs(hh), j ? 'fg' : ok ? (Math.abs(x) < 1e-9 ? 'fo' : 'fF') : 'fa', 3);
        h += K.t(XB(j) + 28, x >= 0 ? top - 6 : top + Math.abs(hh) + 14, sg(Math.round(x * 10) / 10), `s ${j ? 'tg' : 'ta'}`);
      });
      if (v == null) return h;
      return h + K.t(332, 98, `F₂ − ${v}·F₁`, 's tm', 'end') + K.f(f * 3 - 2, K.t(332, 116, `bajo el pivote: ${sg(t.F2[0] - v * t.F1[0])}`, `s ${t.F2[0] - v * t.F1[0] === 0 ? 'to' : 'tf'}`, 'end'));
    },
    falla: (t, v) => { const r = t.F2[0] - v * t.F1[0]; return `Con ${v} veces queda ${sg(r)} bajo el pivote: ${r * t.F1[0] > 0 ? 'falta restar más veces' : 'restaste de más'}.`; },
    cuenta: t => `$F_2 - ${t.m}F_1 = ${filaTex(t.F2.map((x, j) => F(x - t.m * t.F1[j])))}$`,
  });
})();
