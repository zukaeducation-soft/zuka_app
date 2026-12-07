// Cálculo Integral · juegos de la lección int-1 «Notación sigma y sumas» (spec 2026-12-07-curso-calculo-integral).
// Una sigma es una receta para sumar: dónde arranca el índice, dónde termina y qué término se suma. Armazones de
// figura-kit.js (XG.figura, XG.rotula, XG.tiros) dibujados con las piezas XPK y el kit INTK; sin lienzo ni colores propios.
(() => {
  const N = INTK.num;
  const cerca = (a, b) => Math.abs(a - b) < 1e-6;
  // Σ grande con sus límites y el término a la derecha (texto Unicode de la escena).
  const sigma = (K, x, y, arriba, abajo, termino, cls = 'ta') =>
    `<text class="xt ${cls}" x="${XPK.n(x)}" y="${XPK.n(y)}" style="text-anchor:middle;font-size:30px">Σ</text>`
    + K.t(x, y - 26, arriba, 's tm') + K.t(x, y + 14, abajo, 's tm') + K.t(x + 16, y - 5, termino, cls, 'start');
  // Términos generales: valor, texto de la escena y TeX.
  const TERM = {
    cuad: { f: i => i * i, u: 'i²', t: 'i^2' },
    impar: { f: i => 2 * i - 1, u: '(2i − 1)', t: '(2i - 1)' },
    tres: { f: i => 3 * i + 1, u: '(3i + 1)', t: '(3i + 1)' },
  };
  const sumaDe = (f, m, n) => { let s = 0; for (let i = m; i <= n; i++) s += f(i); return s; };
  const lista = (f, m, n) => { const l = []; for (let i = m; i <= n; i++) l.push(N(f(i))); return l; };

  // ------------------------------------------------------------- dónde arranca y dónde termina el índice
  // La meta es una suma desplegada; se mueven los límites m y n de Σ término(i) hasta que la sigma diga lo mismo.
  //   v { m, n }   params { term, m, n, m0, n0, ok }
  const XI = i => 34 + i * 272 / 12, BASE1 = 162;
  XG.figura('sigma-arranca-termina', {
    ini: p => ({ m: p.m0, n: p.n0 }),
    manijas: () => [{ k: 'm', min: 0, max: 12, paso: 1, et: 'm: el índice arranca en' }, { k: 'n', min: 0, max: 12, paso: 1, et: 'n: el índice termina en' }],
    ok: (v, p) => v.m === p.m && v.n === p.n,
    sol: p => ({ m: p.m, n: p.n }),
    texto: p => `$\\sum_{i=${p.m}}^{${p.n}} ${TERM[p.term].t}$`,
    alto: () => 290, pie: 'Mueve m y n: las barras encendidas son los términos de tu suma.',
    dib(v, K, p, f) {
      const T = TERM[p.term], mx = Math.max(...Array.from({ length: 13 }, (_, i) => Math.abs(T.f(i)))) || 1;
      const m = Math.round(v.m), n = Math.round(v.n);
      let h = K.t(8, 18, `Meta: ${lista(T.f, p.m, p.n).join(' + ')}`, 'to', 'start') + sigma(K, 26, 66, `n = ${n}`, `i = ${m}`, T.u);
      for (let i = 0; i <= 12; i++) {
        const y = T.f(i), alto = Math.abs(y) / mx * 70, dentro = i >= m && i <= n;
        h += K.r(XI(i) - 8, y >= 0 ? BASE1 - alto : BASE1, 16, alto, dentro ? 'fa' : 'fn', 2) + K.t(XI(i), 178, `${i}`, 's tm');
        if (dentro) h += K.t(XI(i), y >= 0 ? BASE1 - alto - 4 : BASE1 - 4, N(y), 's ta');
      }
      h += K.l(24, BASE1, 316, BASE1, 'lm') + K.t(8, 178, 'i', 's tm', 'start');
      const tuya = m > n ? 0 : sumaDe(T.f, m, n), meta = sumaDe(T.f, p.m, p.n), bien = m === p.m && n === p.n;
      return h + K.f(f, K.t(332, 60, m > n ? 'tu suma: vacía' : `tu suma: ${N(tuya)}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(332, 78, `meta: ${N(meta)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => {
      const T = TERM[p.term];
      return v.m > v.n ? `$\\sum_{i=${v.m}}^{${v.n}} ${T.t}$: el índice no alcanza a arrancar (suma vacía)`
        : `$\\sum_{i=${v.m}}^{${v.n}} ${T.t} = ${lista(T.f, v.m, v.n).join(' + ')}$`;
    },
    aviso(v, p) {
      const T = TERM[p.term], cuantos = v.n - v.m + 1, meta = p.n - p.m + 1;
      if (v.m > v.n) return 'Con m mayor que n la suma queda vacía: el índice no alcanza a arrancar.';
      if (v.m === T.f(p.m) || v.n === T.f(p.n)) return 'Los límites cuentan el índice i, no el valor del término: busca qué i produce el primer y el último número de la meta.';
      if (v.m === p.m) return `Arranca bien, pero tu último término es ${N(T.f(v.n))} y la meta termina en ${N(T.f(p.n))}.`;
      if (v.n === p.n) return `Termina bien, pero tu primer término es ${N(T.f(v.m))} y la meta arranca en ${N(T.f(p.m))}.`;
      if (cuantos === meta) return `Tienes ${cuantos} términos, como la meta, pero corridos: tu primer término es ${N(T.f(v.m))}.`;
      return `Tu suma tiene ${cuantos} términos y la meta tiene ${meta}. Mira qué i da el primer término de la meta.`;
    },
    bien: (v, p) => p.ok || 'La sigma dice lo mismo que la suma desplegada: de m a n hay n − m + 1 términos.',
  });

  // ------------------------------------------------------------- el término general: a·i + b
  // Seis términos de la meta (i = 1 … 6); se eligen a y b para que (a·i + b) los produzca.  v { a, b }
  //   params { vals, a, b, a0, b0, trampa, ok }
  const XB = i => 128 + (i - 1) * 38, BASE2 = 160, U2 = 84 / 42;
  XG.figura('sigma-termino-general', {
    ini: p => ({ a: p.a0, b: p.b0 }),
    manijas: () => [{ k: 'a', min: 0, max: 6, paso: 1, et: 'a: lo que multiplica a i' }, { k: 'b', min: -4, max: 6, paso: 1, et: 'b: lo que se suma' }],
    ok: (v, p) => v.a === p.a && v.b === p.b,
    sol: p => ({ a: p.a, b: p.b }),
    texto: p => `$\\sum_{i=1}^{6} (${p.a}i ${p.b < 0 ? '-' : '+'} ${Math.abs(p.b)})$`,
    alto: () => 290, pie: 'Mueve a y b: las barras son tus seis términos.',
    dib(v, K, p, f) {
      const a = Math.round(v.a), b = Math.round(v.b);
      const t = `(${a}i ${b < 0 ? '−' : '+'} ${Math.abs(b)})`;
      let h = K.t(8, 18, `Meta: ${p.vals.map(x => N(x)).join(' + ')}`, 'to', 'start') + sigma(K, 26, 72, '6', 'i = 1', t);
      h += K.l(112, BASE2, 332, BASE2, 'lm');
      for (let i = 1; i <= 6; i++) {
        const y = a * i + b, top = Math.min(BASE2, BASE2 - y * U2), al = Math.abs(y) * U2;
        h += K.r(XB(i) - 13, top, 26, al, 'fa', 2) + K.t(XB(i), y >= 0 ? top - 4 : top + al + 12, N(y), 's ta') + K.t(XB(i), 188, `i = ${i}`, 's tm');
        h += K.f(f, K.l(XB(i) - 17, BASE2 - p.vals[i - 1] * U2, XB(i) + 17, BASE2 - p.vals[i - 1] * U2, `${y === p.vals[i - 1] ? 'lo' : 'lr'} gr`));
      }
      const bien = a === p.a && b === p.b;
      return h + K.f(f, K.t(8, 128, bien ? 'coinciden ✓' : 'no coinciden ✗', `s ${bien ? 'to' : 'tf'}`, 'start'));
    },
    lee: (v, p) => `$${[1, 2, 3].map(i => `${v.a} \\cdot ${i} ${v.b < 0 ? '-' : '+'} ${Math.abs(v.b)} = ${v.a * i + v.b}`).join(',\\; ')}, \\ldots$`,
    aviso(v, p) {
      if (v.a === p.a && v.b === p.vals[0]) return p.trampa;
      if (v.a !== p.a) return v.a === 0 ? `Con a = 0 todos los términos son iguales; los de la meta crecen de ${p.a} en ${p.a}.` : `Tus términos crecen de ${v.a} en ${v.a} y los de la meta, de ${p.a} en ${p.a}.`;
      return `Crecen bien, pero tu primer término (i = 1) es ${N(v.a + v.b)} y la meta empieza en ${N(p.vals[0])}.`;
    },
    bien: (v, p) => p.ok || 'El término general produce cada número de la suma al cambiar i.',
  });

  // ------------------------------------------------------------- propiedades: separar y sacar constantes
  // Σ (a·i + c) de 1 a n = a·Σ i + Σ c. Se arrastra el valor de cada pieza y el total.
  //   params { n, a, c, ok }
  const metas3 = p => { const s = p.n * (p.n + 1) / 2; return [`${s}`, `${p.n * p.c}`, `${p.a * s + p.n * p.c}`]; };
  const SL3 = [{ x: 200, y: 82, w: 74, h: 40 }, { x: 200, y: 136, w: 74, h: 40 }, { x: 200, y: 190, w: 74, h: 40 }];
  XG.rotula('sigma-separa-cuenta', {
    slots: () => SL3,
    fichas: p => { const s = p.n * (p.n + 1) / 2; return [...metas3(p), `${p.c}`, `${p.n * (p.n + 1)}`, `${p.a * s + p.c}`]; },
    metas: metas3,
    texto: p => { const [a, b, c] = metas3(p); return `$\\sum i = ${a}$, $\\sum ${p.c} = ${b}$ y el total es $${c}$`; },
    alto: () => 222,
    fondo: (K, p, f) => {
      const [s, nc] = metas3(p);
      return K.t(8, 22, `Σ (${p.a}i + ${p.c}) = ${p.a}·Σ i + Σ ${p.c}`, 'ta', 'start') + K.t(8, 42, `con i de 1 a ${p.n}`, 's tm', 'start')
        + K.t(158, 88, 'Σ i =', '', 'end') + K.t(158, 142, `Σ ${p.c} =`, '', 'end') + K.t(158, 196, 'total =', '', 'end')
        + K.f(f, K.t(244, 88, `${p.n}·${p.n + 1}/2`, 's tm', 'start') + K.t(244, 142, `${p.n} veces ${p.c}`, 's tm', 'start') + K.t(244, 196, `${p.a}·${s} + ${nc}`, 's tm', 'start'));
    },
    aviso(q, p) {
      const m = metas3(p), i = m.findIndex((x, k) => q[k][0] !== x), y = q[i][0], s = p.n * (p.n + 1) / 2;
      if (i === 1 && y === `${p.c}`) return `Σ ${p.c} no vale ${p.c}: el término no depende de i, así que se suma ${p.n} veces.`;
      if (i === 0 && y === `${p.n * (p.n + 1)}`) return 'Ese es n(n + 1); la fórmula de Gauss lo divide entre 2.';
      if (i === 2 && y === `${p.a * s + p.c}`) return `El ${p.c} también se suma ${p.n} veces: en el total va Σ ${p.c}, no ${p.c}.`;
      return ['Σ i de 1 a n es la suma de Gauss: n(n + 1)/2.', 'Un término que no cambia con i se repite tantas veces como términos hay.', `El total es ${p.a} veces Σ i más Σ ${p.c}.`][i];
    },
    bien: p => p.ok || 'Separar la suma y sacar la constante convierte la sigma en fórmulas conocidas.',
  });

  // ------------------------------------------------------------- Gauss: la escalera y su copia forman un rectángulo
  // Una escalera de columnas 1, 2, …, n; se arrastra su borde hasta que tenga T bloques. Al comprobar, la copia girada
  // completa el rectángulo n × (n + 1).  v { n }   params { T, n, n0, trampa, ok }
  const B4 = 11, X4 = 20, Y4 = 200;
  XG.figura('suma-gauss-escalera', {
    ini: p => ({ n: p.n0 }),
    manijas: () => [{ k: 'n', min: 3, max: 16, paso: 1, rot: () => 'n', en: v => [X4 + v.n * B4, 220], de: x => (x - X4) / B4 }],
    ok: (v, p) => v.n === p.n,
    sol: p => ({ n: p.n }),
    texto: p => `$n = ${p.n}$: $\\tfrac{${p.n} \\cdot ${p.n + 1}}{2} = ${p.T}$`,
    alto: () => 240, pie: 'Arrastra la n: la escalera gana o pierde columnas.',
    dib(v, K, p, f) {
      const n = Math.round(v.n), S = n * (n + 1) / 2, bien = n === p.n;
      let h = K.l(X4 - 4, Y4, X4 + 16 * B4 + 6, Y4, 'lm');
      for (let j = 1; j <= n; j++) for (let k = 0; k < j; k++) h += K.r(X4 + (j - 1) * B4 + 0.5, Y4 - (k + 1) * B4 + 0.5, B4 - 1, B4 - 1, 'fa', 1);
      let copia = '';
      for (let j = 1; j <= n; j++) for (let k = j; k <= n; k++) copia += K.r(X4 + (j - 1) * B4 + 0.5, Y4 - (k + 1) * B4 + 0.5, B4 - 1, B4 - 1, 'fg', 1);
      const xa = X4, xb = X4 + n * B4, ya = Y4 - (n + 1) * B4;
      h += K.f(f, copia + K.l(xa, ya, xb, ya, 'lg gr') + K.l(xa, ya, xa, Y4, 'lg gr') + K.l(xb, ya, xb, Y4, 'lg gr'));
      h += K.t(332, 24, `meta: ${p.T} bloques`, 'to', 'end') + K.t(332, 44, `columnas: ${n}`, 's ta', 'end');
      return h + K.f(f, K.t(332, 92, `dos escaleras: ${n} · ${n + 1}`, 's tg', 'end') + K.t(332, 112, `una: ${n}·${n + 1}/2 = ${S}`, `s ${bien ? 'to' : 'tf'}`, 'end')
        + K.t(332, 132, bien ? '✓' : '✗', bien ? 'to' : 'tf', 'end'));
    },
    lee: v => `$1 + 2 + \\cdots + ${v.n} = \\tfrac{${v.n} \\cdot ${v.n + 1}}{2} = ${v.n * (v.n + 1) / 2}$`,
    aviso(v, p) {
      const S = v.n * (v.n + 1) / 2;
      if (v.n * (v.n - 1) / 2 === p.T) return p.trampa;
      return S < p.T ? `Con ${v.n} columnas hay ${S} bloques: faltan ${p.T - S}.` : `Con ${v.n} columnas hay ${S} bloques: sobran ${S - p.T}.`;
    },
    bien: (v, p) => p.ok || 'Dos escaleras iguales forman un rectángulo n por n + 1: una sola es la mitad.',
  });

  // ------------------------------------------------------------- telescópica: los términos se cancelan en cadena
  // Piezas 1/i − 1/(i+1) para i de m a n. Se marca en la regla cuánto suman; al comprobar se ponen una tras otra.
  //   v { s }   params { m, n, s0, ok }
  const XT = s => 34 + s / 1.2 * 272, YT = 176;
  const telSol = p => Math.round((1 / p.m - 1 / (p.n + 1)) * 1000) / 1000;
  XG.figura('suma-telescopica-tira', {
    ini: p => ({ s: p.s0 }),
    manijas: () => [{ k: 's', min: 0, max: 1.2, paso: 0.1, et: 'cuánto suman todas las piezas' }],
    ok: (v, p) => cerca(v.s, telSol(p)),
    sol: p => ({ s: telSol(p) }),
    texto: p => `$\\tfrac{1}{${p.m}} - \\tfrac{1}{${p.n + 1}} = ${telSol(p)}$`,
    alto: () => 250, pie: 'Mueve el marcador hasta lo que crees que suman las piezas.',
    dib(v, K, p, f) {
      let h = K.t(8, 16, `Σ (1/i − 1/(i + 1)), i de ${p.m} a ${p.n}`, 'ta', 'start');
      h += K.l(XT(0), YT, XT(1.2), YT, 'lm');
      for (const [s, e] of [[0, '0'], [0.5, '0.5'], [1, '1']]) h += K.l(XT(s), YT - 4, XT(s), YT + 4, 'lm') + K.t(XT(s), YT + 16, e, 's tm');
      const k = p.n - p.m + 1, fila = Math.min(14, 130 / k);
      let acum = 0;
      for (let i = p.m; i <= p.n; i++) {
        const w = 1 / i - 1 / (i + 1), r = i - p.m, y0 = 28 + r * fila, yF = YT - 12;
        const x = XT(0) + (XT(acum) - XT(0)) * f, y = y0 + (yF - y0) * f;
        h += K.r(x, y, XT(w) - XT(0), Math.max(4, fila - 4), r % 2 ? 'fg' : 'fa', 1);
        if (f < 0.5) h += K.t(XT(w) + 6, y0 + fila - 5, `1/${i} − 1/${i + 1}`, 's tm', 'start');
        acum += w;
      }
      h += K.l(XT(v.s), YT - 18, XT(v.s), YT + 4, 'lf gr d');
      const bien = cerca(v.s, telSol(p));
      return h + K.f(f * 2 - 1, K.t(332, 34, `= 1/${p.m} − 1/${p.n + 1} = ${N(telSol(p), 3)}`, `s ${bien ? 'to' : 'tf'}`, 'end') + K.l(XT(acum), YT - 16, XT(1 / p.m), YT - 16, 'lr gr'));
    },
    lee: (v, p) => `Las piezas suman $\\tfrac{1}{${p.m}} - \\tfrac{1}{${p.n + 1}} = ${telSol(p)}$; marcaste $${v.s}$`,
    aviso(v, p) {
      if (cerca(v.s, 1 / p.m)) return `Las piezas no llegan a 1/${p.m}: queda por fuera el último pedazo, 1/${p.n + 1}. Sobreviven el primer término y el último.`;
      if (cerca(v.s, Math.round(1 / (p.n + 1) * 10) / 10)) return `Eso es más o menos el último término, 1/${p.n + 1}; también sobrevive el primero, 1/${p.m}.`;
      return 'Escribe los términos seguidos: cada −1/(i + 1) se cancela con el +1/(i + 1) del término siguiente. ¿Qué queda sin pareja?';
    },
    bien: (v, p) => p.ok || 'En una suma telescópica solo sobreviven el primero y el último: lo de en medio se cancela.',
  });

  // ------------------------------------------------------------- el límite de una suma cuando n crece
  // Los puntos (n, Sₙ) bajan hacia un nivel; se arrastra la línea hasta el valor del límite.  v { L }
  //   params { k, L, L0, ok }
  const SUMAS = {
    c6: { s: n => (n + 1) * (2 * n + 1) / (n * n), u: 'Sₙ = Σ 6i²/n³', t: '\\sum_{i=1}^{n} \\tfrac{6i^2}{n^3} = \\tfrac{(n+1)(2n+1)}{n^2}', lim: 2 },
    l3: { s: n => 3 * (n + 1) / (2 * n), u: 'Sₙ = Σ 3i/n²', t: '\\sum_{i=1}^{n} \\tfrac{3i}{n^2} = \\tfrac{3(n+1)}{2n}', lim: 1.5 },
  };
  const P6 = INTK.plano({ x0: 0, x1: 13, y0: 0, y1: 6.5 }, { x: 40, y: 30, w: 260, h: 192 });
  XG.figura('sigma-limite-nivel', {
    ini: p => ({ L: p.L0 }),
    manijas: () => [{ k: 'L', min: 0, max: 6, paso: 0.5, rot: () => 'L', en: v => [318, P6.Y(v.L)], de: (x, y) => P6.y(y) }],
    ok: (v, p) => cerca(v.L, SUMAS[p.k].lim),
    sol: p => ({ L: SUMAS[p.k].lim }),
    texto: p => `$${SUMAS[p.k].t} \\to ${SUMAS[p.k].lim}$`,
    alto: () => 250, pie: 'Arrastra la L: la línea punteada es tu límite.',
    dib(v, K, p, f) {
      const S = SUMAS[p.k];
      let h = INTK.ejes(K, P6, { dx: 2, dy: 1, etx: 'n', ety: '' }) + K.t(8, 16, S.u, 'ta', 'start');
      for (let n = 1; n <= 12; n++) h += K.c(P6.X(n), P6.Y(S.s(n)), 4, 'fa');
      h += K.l(P6.X(0), P6.Y(v.L), P6.X(13), P6.Y(v.L), 'lf gr d');
      const bien = cerca(v.L, S.lim);
      return h + K.f(f, K.l(P6.X(0), P6.Y(S.lim), P6.X(13), P6.Y(S.lim), 'lo') + K.t(332, 16, `n = 1000: Sₙ ≈ ${N(S.s(1000), 3)}`, 's to', 'end')
        + K.t(332, 34, `límite ${N(S.lim)} ${bien ? '✓' : '✗'}`, `s ${bien ? 'to' : 'tf'}`, 'end'));
    },
    lee: (v, p) => `$${SUMAS[p.k].t} \\to ${SUMAS[p.k].lim}$; marcaste $${v.L}$`,
    aviso(v, p) {
      const S = SUMAS[p.k];
      if (v.L === 0) return 'Cada término se achica, pero hay n términos: la suma no se va a cero. Cambia la sigma por su fórmula.';
      if (cerca(v.L, Math.round(S.s(1) * 2) / 2)) return 'Ese es el valor con n = 1; mira hacia dónde van los puntos cuando n crece.';
      return 'Con la fórmula de la sigma, Sₙ queda como un cociente de polinomios: divide arriba y abajo por la mayor potencia de n.';
    },
    bien: (v, p) => p.ok || 'La suma tiene un límite aunque cada término tienda a cero: así nacerá el área.',
  });

  // ------------------------------------------------------------- en movimiento: llenar un tanque término a término
  // Cada hora entra el término aᵢ; se fija cuántas horas n y al soltar el agua sube hasta Σ aᵢ.
  //   tiro { q, term: 'impar' | 'cuatro' | 'cuad', T, n, et, u }
  const AT = { impar: i => 2 * i - 1, cuatro: i => 4 * i, cuad: i => i * i };
  const AT_TEX = { impar: n => `\\sum_{i=1}^{${n}} (2i - 1) = ${n}^2`, cuatro: n => `\\sum_{i=1}^{${n}} 4i = 4 \\cdot \\tfrac{${n} \\cdot ${n + 1}}{2}`, cuad: n => `\\sum_{i=1}^{${n}} i^2 = \\tfrac{${n} \\cdot ${n + 1} \\cdot ${2 * n + 1}}{6}` };
  const TX = 214, TW = 96, TY = 20, TH = 130;
  XG.tiros('sigma-llena-tanque', {
    perilla: t => ({ et: t.et, min: 0, max: 12, cara: v => v, lee: v => `${v} ${t.u}` }),
    meta: t => t.n, alto: 170, ms: 1600, pie: 'Fija n y suelta: entran los términos uno por uno.',
    dib(t, v, K, p, f) {
      const a = AT[t.term], esc = TH * 0.75 / t.T, yT = TY + TH - t.T * esc;
      let h = K.r(TX, TY, TW, TH, 'fn', 4) + K.l(TX - 6, yT, TX + TW + 6, yT, 'lo gr') + K.t(TX - 10, yT + 4, `${t.T}`, 's to', 'end');
      if (v == null) return h + K.t(20, 80, 'tanque vacío', 's tm', 'start');
      const total = sumaDe(a, 1, v), k = f * v, llenos = Math.floor(k);
      const nivel = sumaDe(a, 1, llenos) + (llenos < v ? a(llenos + 1) * (k - llenos) : 0);
      const alto = Math.min(TH, nivel * esc);
      h += K.r(TX, TY + TH - alto, TW, alto, f >= 1 ? (total === t.T ? 'fo' : 'ff') : 'fa', 4);
      const mx = a(Math.max(1, v)), anch = Math.min(14, 180 / Math.max(1, v));
      for (let i = 1; i <= v; i++) {
        const al = a(i) / mx * 90, x = 14 + (i - 1) * anch;
        h += K.r(x, 140 - al, anch - 2, al, i <= llenos ? 'fn' : 'fg', 1);
      }
      h += K.l(10, 140, 200, 140, 'lm') + K.t(14, 158, `n = ${v}`, 's tm', 'start');
      if (total > t.T && f >= 1) h += K.t(TX + TW / 2, TY - 6 + 14, 'se rebosa', 's tf');
      return h + K.f(f * 3 - 2, K.t(TX + TW / 2, TY + TH + 16, `Σ = ${total}`, `s ${total === t.T ? 'to' : 'tf'}`));
    },
    falla: (t, v) => { const s = sumaDe(AT[t.term], 1, v); return s > t.T ? `Con n = ${v} entran ${s}: se pasa de ${t.T}.` : `Con n = ${v} entran ${s}: faltan ${t.T - s}.`; },
    cuenta: t => `$${AT_TEX[t.term](t.n)} = ${t.T}$`,
  });
})();
