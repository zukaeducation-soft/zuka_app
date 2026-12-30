// Aritmética · mundo «Números con Signo» (spec 2026-12-01-aritmetica-mundos): juegos propios sobre XG.figura, XG.rotula y
// XG.tiros. Ninguno dice el resultado mientras se responde; al comprobar, la escena ejecuta lo que se hizo. En una figura las
// manijas desaparecen al calificar: por eso con f > 0 el dibujo pinta lo que eligió el estudiante.
//   sg-altura       params { cero, cosas: [{ n, el, v }] }                         v { h0, h1, h2 }  alturas sobre y bajo el 0
//   sg-orden        params { nums, extra }                                         rótulos: del más frío al más caliente
//   sg-espejo       params { expr, a, veces, min, max }                            v { x }  opuesto repetido
//   sg-gemelos      params { d, min, max }                                         v { a, b }  los dos con |x| = d
//   sg-pasos-entre  params { a, b, na, nb, min, max }                              v { d }  pasos entre dos números
//   sg-sonar        params { tiros: [{ q, r, c, e? }] }                            posición en la recta (−10 a 10)
//   sg-neutros      params { r, n }                                                v { p, q }  fichas +1 y −1
//   sg-salto-falta  params { de, a, na, nb, min, max }                             v { d }  número que se suma
//   sg-opuesto-suma params { filas: [{ izq, base, m: [opuesto, resultado] }], fichas }
//   sg-magico       params { celdas: [9], huecos, suma, extra }                    cuadro mágico con signos
//   sg-piramide     params { filas, huecos: [[fila, col]], extra, mira }           cada ladrillo suma los dos de abajo
//   sg-ascensor     params { tiros }                                               piso (−10 a 10)
//   sg-patron       params { n, veces, dadas, fichas }                             la columna que explica menos por menos
//   sg-pelicula     params { vel, t, min, max }                                    v { x }  dónde estaba o estará
//   sg-reparte      params { d, n, L }                                             v { q }  cociente con signo
//   sg-potencias    params { filas: [{ e, m, abre, mira }], extra }
//   sg-orden-pasos  params { va, et, metas, fichas, mira, ok }
//   sg-voltea       params { tiros }                                               resultado (−15 a 15)
{
  const M = n => String(n).replace('-', '−');                          // menos tipográfico en el dibujo
  const R = n => M(Math.round(n));
  const P = n => (n < 0 ? `(${M(n)})` : `${n}`);                        // negativo entre paréntesis, en el dibujo
  const T = n => (n < 0 ? `(${n})` : `${n}`);                           // lo mismo en TeX
  const clip = x => Math.max(0, Math.min(1, x));
  const entre = (x, a, b) => Math.max(a, Math.min(b, x));
  const primero = (q, metas) => metas.findIndex((m, k) => q[k][0] !== m);
  // Recta horizontal de min a max a la altura y; `cada` dice qué números se escriben.
  const recta = (K, min, max, y, cada = 1) => {
    const X = v => 20 + (v - min) / (max - min) * 300;
    let h = K.l(10, y, 330, y, 'lm');
    for (let v = min; v <= max; v++) {
      h += K.l(X(v), y - (v ? 4 : 9), X(v), y + (v ? 4 : 9), v ? 'lm' : 'la gr');
      if (v % cada === 0) h += K.t(X(v), y + 24, M(v), v ? 's tm' : 's ta');
    }
    return { h, X, de: x => min + (x - 20) / 300 * (max - min) };
  };
  const curva = (x1, x2, y, alto, cls) => `<path class="xl ${cls}" d="M${Math.round(x1 * 10) / 10} ${y} Q${Math.round((x1 + x2) * 5) / 10} ${Math.round((y - alto) * 10) / 10} ${Math.round(x2 * 10) / 10} ${y}"/>`;

  // ============================================================================================ lección 1 · orden y distancia
  const YA = v => 114 - v * 12, XA = i => 120 + i * 80;
  XG.figura('sg-altura', {
    ini: p => Object.fromEntries(p.cosas.map((c, i) => [`h${i}`, 0])),
    manijas: p => p.cosas.map((c, i) => ({ k: `h${i}`, min: -8, max: 8, paso: 1, r: 12, rot: v => R(v[`h${i}`]), en: v => [XA(i), YA(v[`h${i}`])], de: (x, y) => (114 - y) / 12 })),
    ok: (v, p) => p.cosas.every((c, i) => v[`h${i}`] === c.v),
    sol: p => Object.fromEntries(p.cosas.map((c, i) => [`h${i}`, c.v])),
    texto: p => p.cosas.map(c => `${c.n}: ${M(c.v)}`).join(', '),
    alto: () => 244, pie: 'Arrastra cada punto hacia arriba o hacia abajo. Cada marca es un metro.',
    dib(v, K, p, f) {
      let h = K.r(52, YA(0), 286, 96, 'fa', 4) + K.l(44, YA(8), 44, YA(-8), 'lm');
      for (let k = -8; k <= 8; k++) h += K.l(40, YA(k), 48, YA(k), k ? 'lm' : 'la gr') + (k % 2 ? '' : K.t(34, YA(k) + 4, M(k), k ? 's tm' : 's ta', 'end'));
      h += K.l(48, YA(0), 338, YA(0), 'la gr') + K.t(322, YA(0) - 7, p.cero, 's ta');
      p.cosas.forEach((c, i) => {
        h += K.l(XA(i), YA(8), XA(i), YA(-8), 'lm d') + K.t(XA(i), 236, c.n, 's');
        if (f > 0) {
          const y = YA(v[`h${i}`] * clip(f * 1.25)), bien = Math.round(v[`h${i}`]) === c.v;
          h += K.l(XA(i), YA(0), XA(i), y, 'lg gr') + K.c(XA(i), y, 9, 'fg');
          if (f >= 1) h += K.t(XA(i) + 24, YA(v[`h${i}`]) + 5, bien ? '✓' : '✗', bien ? 'b to' : 'b tg');
        }
      });
      return h;
    },
    aviso(v, p) {
      const i = p.cosas.findIndex((c, k) => v[`h${k}`] !== c.v), c = p.cosas[i];
      return Math.sign(v[`h${i}`]) !== Math.sign(c.v)
        ? `${c.el} está ${c.v > 0 ? 'por encima' : 'por debajo'} del 0: su número es ${c.v > 0 ? 'positivo' : 'negativo'}.`
        : `${c.el}: cuenta otra vez los metros desde el 0, una marca por cada metro.`;
    },
    bien: () => 'Por encima del 0 van los positivos y por debajo, los negativos.',
  });
  ariGuia('sg-altura', 'figura');

  const orden = p => [...p.nums].sort((a, b) => a - b).map(M);
  XG.rotula('sg-orden', {
    slots: p => p.nums.map((_, i) => ({ x: 224, y: 164 - i * 42, w: 88, h: 36 })),
    fichas: p => [...orden(p), ...p.extra.map(M)], metas: orden, alto: () => 190,
    texto: p => orden(p).join(' < '),
    fondo: (K, p, f) => K.r(42, 22, 16, 142, 'fc', 8) + K.c(50, 166, 14, 'fg') + K.r(46, 164 - 136 * f, 8, 136 * f, 'fg sn', 4)
      + K.t(118, 43, 'más caliente', 's ta') + K.t(118, 169, 'más frío', 's tm')
      + K.f(f, K.ar(296, 180, 296, 180 - 156 * f, 'la gr') + K.t(296, 14, 'crece', 's ta')),
    aviso(q, p) {
      const m = orden(p), i = primero(q, m);
      if (!m.includes(q[i][0])) return `El ${q[i][0]} no está en la lista: mira bien el signo de cada número.`;
      return i === 0 ? 'Abajo va el más frío: entre los negativos, el que está más lejos del 0.' : 'Compara de a dos: el menor es el que queda más a la izquierda en la recta, y va más abajo.';
    },
    bien: p => `De abajo hacia arriba: ${orden(p).join(' < ')}.`,
  });
  ariGuia('sg-orden', 'rotula');

  const fin = p => (p.veces % 2 ? -p.a : p.a);
  XG.figura('sg-espejo', {
    ini: () => ({ x: 0 }),
    manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: 1, r: 12, rot: v => R(v.x), en: v => [20 + (v.x - p.min) / (p.max - p.min) * 300, 126], de: x => p.min + (x - 20) / 300 * (p.max - p.min) }],
    ok: (v, p) => v.x === fin(p), sol: p => ({ x: fin(p) }),
    texto: p => `${p.expr} = ${M(fin(p))}`,
    alto: () => 180, pie: 'Arrastra el punto hasta el valor de la expresión.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 126, p.max - p.min > 16 ? 2 : 1);
      let h = K.t(170, 28, p.expr, 'B ta') + L.h + K.l(L.X(0), 58, L.X(0), 112, 'la d') + K.t(L.X(0), 52, 'espejo', 's tm');
      h += K.l(L.X(p.a), 94, L.X(p.a), 126, 'lg') + K.c(L.X(p.a), 126, 5, 'fg') + K.t(entre(L.X(p.a), 40, 300), 86, `sale de ${M(p.a)}`, 's tg');
      if (f > 0) {
        for (let i = 0; i < p.veces; i++) {
          const g = clip(f * p.veces - i), de = i % 2 ? -p.a : p.a, x = L.X(de) + (L.X(-de) - L.X(de)) * g;
          if (g > 0) h += curva(L.X(de), x, 126, 56 - i * 14, i % 2 ? 'lf gr' : 'la gr') + (g < 1 ? K.c(x, 126 - (56 - i * 14) * 2 * g * (1 - g), 5, 'fA') : '');
        }
        h += K.c(L.X(v.x), 126, 8, 'fn');
        if (f >= 1) h += K.c(L.X(fin(p)), 126, 5, 'fo') + K.t(170, 172, `${p.expr} = ${M(fin(p))}`, Math.round(v.x) === fin(p) ? 'to' : 'tg');
      }
      return h;
    },
    aviso: (v, p) => (v.x === -fin(p) ? 'Quedaste del lado contrario: cuenta cuántas veces se pide el opuesto.' : 'El opuesto queda a la misma distancia del 0: cuenta las marcas desde el centro.'),
    bien: (v, p) => `${p.veces} ${p.veces === 1 ? 'vuelta' : 'vueltas'} sobre el espejo del 0: termina en ${M(fin(p))}.`,
  });
  ariGuia('sg-espejo', 'figura');

  XG.figura('sg-gemelos', {
    ini: () => ({ a: -1, b: 1 }),
    manijas: p => ['a', 'b'].map(k => {
      const y = k === 'a' ? 70 : 162, X = v => 20 + (v - p.min) / (p.max - p.min) * 300;
      return { k, min: p.min, max: p.max, paso: 1, r: 12, rot: v => R(v[k]), en: v => [X(v[k]), y], de: x => p.min + (x - 20) / 300 * (p.max - p.min) };
    }),
    ok: (v, p) => Math.abs(v.a) === p.d && Math.abs(v.b) === p.d && v.a !== v.b,
    sol: p => ({ a: -p.d, b: p.d }),
    texto: p => `$|{-${p.d}}| = ${p.d}$ y $|${p.d}| = ${p.d}$`,
    alto: () => 192, pie: 'Hay dos puntos: arrastra cada uno a su lugar.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 108, p.max - p.min > 16 ? 2 : 1);
      let h = K.t(170, 24, `distancia al 0: ${p.d} pasos`, 'ta') + L.h + K.l(L.X(v.a), 82, L.X(v.a), 104, 'la') + K.l(L.X(v.b), 136, L.X(v.b), 150, 'lg');
      if (f > 0) {
        h += K.r(L.X(Math.min(0, v.a * f)), 96, Math.abs(L.X(v.a * f) - L.X(0)), 8, 'fA', 2) + K.r(L.X(Math.min(0, v.b * f)), 139, Math.abs(L.X(v.b * f) - L.X(0)), 8, 'fg', 2);
        h += K.c(L.X(v.a), 70, 9, 'fa') + K.c(L.X(v.b), 162, 9, 'fg');
        if (f >= 1) h += K.t(88, 48, `|${R(v.a)}| = ${Math.abs(Math.round(v.a))}`, Math.abs(Math.round(v.a)) === p.d ? 'to' : 'tg') + K.t(252, 48, `|${R(v.b)}| = ${Math.abs(Math.round(v.b))}`, Math.abs(Math.round(v.b)) === p.d ? 'to' : 'tg');
      }
      return h;
    },
    aviso: (v, p) => (Math.abs(v.a) !== p.d || Math.abs(v.b) !== p.d ? 'Cuenta las marcas desde el 0: algún punto no está a la distancia pedida.' : 'Los dos quedaron en el mismo lugar: hay uno a cada lado del 0.'),
    bien: (v, p) => `Los dos están a ${p.d} pasos del 0, uno a cada lado.`,
  });
  ariGuia('sg-gemelos', 'figura');

  const pasos = p => Math.abs(p.a - p.b);
  XG.figura('sg-pasos-entre', {
    ini: () => ({ d: 0 }),
    manijas: () => [{ k: 'd', min: 0, max: 20, paso: 1, et: 'pasos entre las dos banderas' }],
    ok: (v, p) => v.d === pasos(p), sol: p => ({ d: pasos(p) }),
    texto: p => `$|{${p.a}} - ${T(p.b)}| = ${pasos(p)}$`,
    alto: () => 200, pie: 'Mueve la perilla. Al comprobar se caminan los pasos.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 100, p.max - p.min > 16 ? 2 : 1), dir = Math.sign(p.b - p.a);
      let h = L.h;
      [[p.a, p.na, 'fa', 'ta'], [p.b, p.nb, 'fg', 'tg']].forEach(([x, n, c, t]) => { h += K.l(L.X(x), 56, L.X(x), 100, 'lm') + K.c(L.X(x), 100, 5, c) + K.t(entre(L.X(x), 54, 286), 48, `${n}: ${M(x)}`, `s ${t}`); });
      if (f > 0) {
        const n = v.d * f;
        let k = 0;
        for (let i = 0; i < n - 0.02; i++) {
          const a = p.a + dir * i, b = p.a + dir * (i + 1);
          if (b < p.min || b > p.max) break;
          h += curva(L.X(a), L.X(b), 100, 24, i % 2 ? 'lg gr' : 'la gr'); k = i + 1;
        }
        h += K.t(170, 22, `${k} ${k === 1 ? 'paso' : 'pasos'}`, f >= 1 ? (Math.round(v.d) === pasos(p) ? 'b to' : 'b tg') : 'b ta') + K.c(L.X(entre(p.a + dir * n, p.min, p.max)), 100, 6, 'fn');
      }
      return h;
    },
    lee: v => `$\\text{pasos: } ${Math.round(v.d)}$`,
    aviso: (v, p) => (v.d === 0 ? 'Sin pasos no se llega: cuenta las marcas de una bandera a la otra.' : v.d < pasos(p) ? 'Se queda corto: cuenta una por una las marcas hasta la otra bandera.' : 'Se pasa de la otra bandera: cuenta de nuevo, marca por marca.'),
    bien: (v, p) => `Entre ${M(p.a)} y ${M(p.b)} hay ${pasos(p)} pasos.`,
  });
  ariGuia('sg-pasos-entre', 'figura');

  // Tiros sobre una escena con signo: la perilla va de 0 a 2·off y se lee restando off (el 0 de la perilla no lanza).
  const lanzar = (name, { off, et, lee, alto, dib, avisos }) => {
    XG.tiros(name, {
      perilla: () => ({ et, min: 0, max: 2 * off, cara: v => v - off, lee: v => lee(M(v - off)) }),
      meta: t => t.r + off, alto, ms: 1400,
      dib: (t, v, K, p, f) => dib(K, v == null ? null : v - off, f, v != null && v - off === t.r),
      falla(t, v) {
        const n = v - off;
        return t.e?.[n] || (n === -t.r ? avisos[2] : n > t.r ? avisos[0] : avisos[1]);
      },
      cuenta: t => `$${t.c}$`, pie: 'Estira hasta tu respuesta y suelta.',
    });
    ariGuia(name, 'tiros');
  };
  lanzar('sg-sonar', {
    off: 10, et: 'Dónde cae la señal', lee: n => `en ${n}`, alto: 150,
    avisos: ['La señal cayó a la derecha del lugar: cuenta de nuevo en la recta.', 'La señal cayó a la izquierda del lugar: cuenta de nuevo en la recta.', 'Cayó al otro lado del 0: revisa el signo.'],
    dib(K, n, f, si) {
      const L = recta(K, -10, 10, 112, 2);
      let h = L.h + K.p([[142, 30], [198, 30], [188, 44], [152, 44]], 'fa') + K.l(170, 30, 170, 14, 'la gr') + K.p([[170, 14], [186, 20], [170, 26]], 'fg');
      if (n == null || f <= 0) return h;
      const x = 170 + (L.X(n) - 170) * f, y = 50 + 62 * f - 36 * Math.sin(Math.PI * f);
      h += K.l(170, 50, x, y, 'lm d') + K.c(x, y, 7, 'fA') + K.arc(x, y, 8 + 10 * f, 20, 160, 'la');
      if (f >= 1) h += K.c(L.X(n), 112, 11, 'fn') + K.t(entre(L.X(n), 24, 316), 82, M(n), si ? 'b to' : 'b tg');
      return h;
    },
  });

  // ============================================================================================ lección 2 · sumar y restar
  const XF = i => 34 + i * 30;
  XG.figura('sg-neutros', {
    ini: () => ({ p: 0, q: 0 }),
    manijas: () => [{ k: 'p', min: 0, max: 10, paso: 1, et: 'fichas de +1' }, { k: 'q', min: 0, max: 10, paso: 1, et: 'fichas de −1' }],
    ok: (v, p) => v.p + v.q === p.n && v.p - v.q === p.r,
    sol: p => ({ p: (p.n + p.r) / 2, q: (p.n - p.r) / 2 }),
    texto: p => [[(p.n + p.r) / 2, '+1'], [(p.n - p.r) / 2, '−1']].map(([k, s]) => `${k} ${k === 1 ? 'ficha' : 'fichas'} de ${s}`).join(' y '),
    alto: () => 232, pie: 'Mueve las dos perillas para poner fichas en la mesa.',
    dib(v, K, p, f) {
      const a = Math.round(v.p), b = Math.round(v.q), par = Math.min(a, b), k = Math.floor(par * clip(f * 1.15) + 0.001);
      let h = K.t(170, 20, `en la mesa: ${a + b} fichas`, 'ta');
      for (let i = 0; i < a; i++) h += K.f(i < k ? 0.25 : 1, K.c(XF(i), 54, 12, 'fa') + K.t(XF(i), 58, '+1', 's'));
      for (let i = 0; i < b; i++) h += K.f(i < k ? 0.25 : 1, K.r(XF(i) - 12, 82, 24, 24, 'ff', 5) + K.t(XF(i), 98, '−1', 's'));
      for (let i = 0; i < k; i++) h += K.l(XF(i), 66, XF(i), 82, 'lg gr');
      if (f > 0) h += K.t(170, 130, f >= 1 ? `quedan: ${M(a - b)}` : 'cada pareja vale 0', f >= 1 ? (a - b === p.r && a + b === p.n ? 'b to' : 'b tg') : 's tm');
      return h;
    },
    lee: v => `$${Math.round(v.p)} + (${v.q ? '-' : ''}${Math.round(v.q)}) = ${Math.round(v.p) - Math.round(v.q)}$`,
    aviso: (v, p) => (v.p + v.q !== p.n ? `${v.p + v.q === 1 ? "Va 1 ficha" : `Van ${v.p + v.q} fichas`} en la mesa y deben ser ${p.n}.` : 'Son las fichas justas, pero al cancelar las parejas no queda lo pedido: mira cuáles deben sobrar.'),
    bien: (v, p) => `Cada pareja de +1 y −1 vale 0: al final quedan ${M(p.r)}.`,
  });
  ariGuia('sg-neutros', 'figura');

  const salto = p => p.a - p.de;
  XG.figura('sg-salto-falta', {
    ini: () => ({ d: 0 }),
    manijas: () => [{ k: 'd', min: -14, max: 14, paso: 1, et: 'número que se suma' }],
    ok: (v, p) => v.d === salto(p), sol: p => ({ d: salto(p) }),
    texto: p => `$${p.de} + ${T(salto(p))} = ${p.a}$`,
    alto: () => 192, pie: 'Mueve la perilla: positivo camina a la derecha y negativo, a la izquierda.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 94, p.max - p.min > 16 ? 2 : 1);
      let h = L.h + K.c(L.X(p.de), 94, 6, 'fa') + K.t(entre(L.X(p.de), 48, 292), 54, `${p.na}: ${M(p.de)}`, 's ta') + K.c(L.X(p.a), 94, 11, 'fn') + K.t(entre(L.X(p.a), 48, 292), 54, `${p.nb}: ${M(p.a)}`, 's tg');
      h += K.l(L.X(p.de), 62, L.X(p.de), 88, 'la d') + K.l(L.X(p.a), 62, L.X(p.a), 80, 'lg d');
      if (f > 0) {
        const x = entre(p.de + v.d * f, p.min, p.max);
        h += K.ar(L.X(p.de), 74, L.X(x), 74, v.d < 0 ? 'lf gr' : 'la gr') + K.c(L.X(x), 94, 6, 'fg');
        if (f >= 1) { const d = Math.round(v.d); h += K.t(170, 24, `${M(p.de)} + ${P(d)} = ${M(p.de + d)}`, d === salto(p) ? 'b to' : 'b tg'); }
      }
      return h;
    },
    lee: (v, p) => `$${p.de} + ${T(Math.round(v.d))} = ${p.de + Math.round(v.d)}$`,
    aviso: (v, p) => (v.d === 0 ? 'Sumar 0 no mueve nada: la meta está en otro lugar.' : Math.sign(v.d) !== Math.sign(salto(p)) ? 'El salto va hacia el otro lado: mira si la meta está a la derecha o a la izquierda.' : 'El sentido está bien, pero no el tamaño: cuenta los pasos hasta la meta.'),
    bien: (v, p) => `De ${M(p.de)} a ${M(p.a)} se llega sumando ${M(salto(p))}.`,
  });
  ariGuia('sg-salto-falta', 'figura');

  const metasR = p => p.filas.flatMap(f => f.m);
  XG.rotula('sg-opuesto-suma', {
    slots: p => p.filas.flatMap((_, j) => [{ x: 196, y: 30 + j * 54, w: 52, h: 40 }, { x: 282, y: 30 + j * 54, w: 56, h: 40 }]),
    fichas: p => p.fichas, metas: metasR, alto: p => p.filas.length * 54 + 16,
    texto: p => p.filas.map(f => `${f.izq} = ${f.base} + ${f.m[0].startsWith('−') ? `(${f.m[0]})` : f.m[0]} = ${f.m[1]}`).join('; '),
    fondo: (K, p, f) => p.filas.map((q, j) => { const y = 35 + j * 54; return K.t(100, y, q.izq, '', 'end') + K.t(113, y, '=', 'tm') + K.t(165, y, `${q.base} +`, '', 'end') + K.t(238, y, '=', 'tm') + K.f(f, K.t(196, y + 26, 'el opuesto', 's ta')); }).join(''),
    aviso(q, p) {
      const i = primero(q, metasR(p));
      return i % 2 === 0 ? 'Cambia la resta por una suma y pon el opuesto del número que se restaba.' : 'Ahora haz la suma ya cambiada: parte del primer número y camina según el signo del segundo.';
    },
    bien: () => 'Restar es sumar el opuesto: cambian la operación y el signo del segundo número.',
  });
  ariGuia('sg-opuesto-suma', 'rotula');

  const huecosM = p => p.huecos.map(i => p.celdas[i]);
  const XM3 = c => 106 + c * 64, YM3 = r => 52 + r * 48;
  XG.rotula('sg-magico', {
    slots: p => p.huecos.map(i => ({ x: XM3(i % 3), y: YM3(Math.floor(i / 3)), w: 56, h: 40 })),
    fichas: p => [...huecosM(p), ...p.extra], metas: huecosM, alto: () => 198,
    texto: p => p.huecos.map(i => `fila ${Math.floor(i / 3) + 1}, columna ${i % 3 + 1}: ${p.celdas[i]}`).join('; '),
    fondo(K, p, f) {
      let h = K.t(170, 18, `cada línea de tres suma ${p.suma}`, 'ta');
      p.celdas.forEach((c, i) => { if (!p.huecos.includes(i)) h += K.r(XM3(i % 3) - 28, YM3(Math.floor(i / 3)) - 20, 56, 40, 'fc', 8) + K.t(XM3(i % 3), YM3(Math.floor(i / 3)) + 5, c, 'b'); });
      for (let k = 0; k < 3; k++) h += K.f(f * 3 - k, K.t(300, YM3(k) + 5, `= ${p.suma}`, 's to') + K.t(XM3(k), 190, `= ${p.suma}`, 's to'));
      return h;
    },
    aviso: (q, p) => `Busca una fila, columna o diagonal de esa casilla que ya tenga dos números: las tres deben sumar ${p.suma}.`,
    bien: p => `Todas las filas, columnas y diagonales suman ${p.suma}.`,
  });
  ariGuia('sg-magico', 'rotula');

  const XP3 = (r, c) => 170 + (c - r / 2) * 76, YP3 = r => 30 + r * 48;
  const metasP = p => p.huecos.map(([r, c]) => p.filas[r][c]);
  XG.rotula('sg-piramide', {
    slots: p => p.huecos.map(([r, c]) => ({ x: XP3(r, c), y: YP3(r), w: 64, h: 40 })),
    fichas: p => [...metasP(p), ...p.extra], metas: metasP, alto: () => 180,
    texto: p => p.filas.map(f => f.join('  ')).join(' / '),
    fondo(K, p, f) {
      let h = '';
      p.filas.forEach((fila, r) => fila.forEach((v, c) => { if (!p.huecos.some(([a, b]) => a === r && b === c)) h += K.r(XP3(r, c) - 32, YP3(r) - 20, 64, 40, 'fc', 6) + K.t(XP3(r, c), YP3(r) + 5, v, 'b'); }));
      h += K.t(170, 172, 'cada ladrillo suma los dos de abajo', 's tm');
      for (let r = 0; r < 2; r++) for (let c = 0; c <= r; c++) h += K.f(f * 3 - (2 - r), K.l(XP3(r + 1, c), YP3(r + 1) - 18, XP3(r, c) - 16, YP3(r) + 18, 'la gr') + K.l(XP3(r + 1, c + 1), YP3(r + 1) - 18, XP3(r, c) + 16, YP3(r) + 18, 'la gr'));
      return h;
    },
    aviso: (q, p) => p.mira[primero(q, metasP(p))],
    bien: () => 'Cada ladrillo quedó igual a la suma de los dos que lo sostienen.',
  });
  ariGuia('sg-piramide', 'rotula');

  const YS = n => 118 - n * 10;
  lanzar('sg-ascensor', {
    off: 10, et: 'Piso donde queda', lee: n => `piso ${n}`, alto: 232,
    avisos: ['Quedó más arriba de lo que da la cuenta: haz los movimientos uno por uno.', 'Quedó más abajo de lo que da la cuenta: haz los movimientos uno por uno.', 'Quedó al otro lado de la calle: revisa el signo del resultado.'],
    dib(K, n, f, si) {
      let h = K.r(130, 8, 80, 220, 'fn', 8);
      for (let k = -10; k <= 10; k++) h += K.l(130, YS(k), k % 2 ? 136 : 140, YS(k), k ? 'lm' : 'la gr') + (k % 2 ? '' : K.t(118, YS(k) + 4, M(k), k ? 's tm' : 's ta', 'end'));
      h += K.l(210, YS(0), 300, YS(0), 'lg gr') + K.t(268, YS(0) - 8, 'calle', 's tg') + K.t(268, YS(0) + 20, 'sótanos', 's tm');
      const y = n == null ? YS(0) : YS(n * f), piso = n == null ? 0 : Math.round(n * f);
      return h + K.l(176, 8, 176, y - 10, 'lm') + K.r(150, y - 10, 52, 20, f >= 1 && n != null ? (si ? 'fo' : 'ff') : 'fa', 5) + K.t(176, y + 5, M(piso), 's');
    },
  });

  // ============================================================================================ lección 3 · multiplicar y dividir
  const metasT = p => p.veces.slice(p.dadas).map(k => M(k * p.n));
  XG.rotula('sg-patron', {
    slots: p => p.veces.slice(p.dadas).map((_, i) => ({ x: 222, y: 26 + (i + p.dadas) * 42, w: 60, h: 36 })),
    fichas: p => p.fichas, metas: metasT, alto: p => p.veces.length * 42 + 8,
    texto: p => p.veces.map(k => `${P(k)} · ${P(p.n)} = ${M(k * p.n)}`).join('; '),
    fondo: (K, p, f) => p.veces.map((k, i) => {
      const y = 31 + i * 42;
      return K.t(150, y, `${P(k)} · ${P(p.n)}`, 'b', 'end') + K.t(168, y, '=', 'tm') + (i < p.dadas ? K.t(222, y, M(k * p.n), 'b') : '')
        + (i ? K.f(f * p.veces.length - i, K.t(298, y - 20, `${p.n < 0 ? '+' : '−'}${Math.abs(p.n)}`, 'to') + K.ar(274, y - 36, 274, y - 8, 'lo')) : '');
    }).join(''),
    aviso: () => 'Mira cuánto cambia el resultado de un renglón al siguiente y sigue con el mismo paso hacia abajo.',
    bien: p => `Cada renglón ${p.n < 0 ? 'sube' : 'baja'} ${Math.abs(p.n)}: por eso un negativo por un negativo sale positivo.`,
  });
  ariGuia('sg-patron', 'rotula');

  const estaba = p => p.vel * p.t;
  const cuando = t => (t < 0 ? `hace ${-t} s` : `dentro de ${t} s`);
  XG.figura('sg-pelicula', {
    ini: () => ({ x: 0 }),
    manijas: p => [{ k: 'x', min: p.min, max: p.max, paso: 1, r: 12, rot: v => R(v.x), en: v => [20 + (v.x - p.min) / (p.max - p.min) * 300, 104], de: x => p.min + (x - 20) / 300 * (p.max - p.min) }],
    ok: (v, p) => v.x === estaba(p), sol: p => ({ x: estaba(p) }),
    texto: p => `$${T(p.vel)} \\cdot ${T(p.t)} = ${estaba(p)}$ m`,
    alto: () => 172, pie: 'Arrastra el punto al metro donde está en ese momento.',
    dib(v, K, p, f) {
      const L = recta(K, p.min, p.max, 104, 3);
      let h = K.t(170, 20, `velocidad: ${M(p.vel)} metros por segundo`, 's ta') + K.t(170, 42, `pregunta: ${cuando(p.t)}`, 's tg') + L.h;
      h += K.l(L.X(0), 66, L.X(0), 90, 'la d') + K.t(L.X(0), 62, 'ahora', 's tm');
      if (f > 0) {
        const x = estaba(p) * f, px = L.X(x);
        h += K.l(L.X(0), 78, px, 78, p.t < 0 ? 'lf gr' : 'la gr') + K.c(px, 70, 6, 'fA') + K.l(px, 76, px, 88, 'la gr') + K.c(L.X(v.x), 104, 9, 'fn');
        if (f >= 1) h += K.c(L.X(estaba(p)), 104, 5, 'fo') + K.t(170, 154, `${P(p.vel)} · ${P(p.t)} = ${M(estaba(p))}`, Math.round(v.x) === estaba(p) ? 'b to' : 'b tg');
      }
      return h;
    },
    lee: v => `$\\text{posición: } ${Math.round(v.x)}$`,
    aviso: (v, p) => (v.x === 0 ? 'En el 0 está ahora; en otro momento está en otro lugar.'
      : v.x === -estaba(p) ? (p.t < 0 ? 'Hacia atrás en el tiempo se deshace el camino: estaba al otro lado.' : 'Revisa hacia qué lado camina: lo dice el signo de la velocidad.')
      : 'Cuenta los metros: recorre los de un segundo tantas veces como segundos pasen.'),
    bien: (v, p) => `${cuando(p.t)[0].toUpperCase()}${cuando(p.t).slice(1)}: metro ${M(estaba(p))}, porque ${P(p.vel)} · ${P(p.t)} = ${M(estaba(p))}.`,
  });
  ariGuia('sg-pelicula', 'figura');

  const coc = p => p.n / p.d;
  XG.figura('sg-reparte', {
    ini: () => ({ q: 0 }),
    manijas: () => [{ k: 'q', min: -10, max: 10, paso: 1, et: 'cociente: veces que se repite' }],
    ok: (v, p) => v.q === coc(p), sol: p => ({ q: coc(p) }),
    texto: p => `$${p.n} \\div ${T(p.d)} = ${coc(p)}$, porque $${T(p.d)} \\cdot ${T(coc(p))} = ${p.n}$`,
    alto: () => 204, pie: 'Mueve la perilla hasta que la cadena de saltos caiga en el aro.',
    dib(v, K, p, f) {
      const X = x => 170 + x * 144 / p.L;
      let h = K.t(170, 26, `${M(p.n)} ÷ ${P(p.d)}`, 'B ta') + K.t(170, 50, `salto: ${M(p.d)}   ¿cuántas veces?`, 's tm');
      h += K.l(12, 100, 328, 100, 'lm') + K.l(X(0), 91, X(0), 109, 'la gr') + K.t(X(0), 124, '0', 's ta') + K.c(X(p.n), 100, 10, 'fn') + K.t(entre(X(p.n), 30, 310), 124, M(p.n), 's tg');
      if (f > 0) {
        const n = Math.abs(v.q) * f, paso = p.d * Math.sign(v.q);
        let x = 0;
        for (let i = 0; i < n - 0.02; i++) {
          const g = clip(n - i), a = paso * i, b = paso * (i + g);
          if (Math.abs(X(a + paso) - 170) > 156) break;
          h += curva(X(a), X(b), 100, 30 * g, v.q < 0 ? 'lf gr' : 'la gr'); x = b;
        }
        h += K.c(X(x), 100, 5, 'fg');
        if (f >= 1) { const q = Math.round(v.q); h += K.t(170, 144, `${P(p.d)} · ${P(q)} = ${M(p.d * q)}`, q === coc(p) ? 'b to' : 'b tg'); }
      }
      return h;
    },
    lee: (v, p) => `$${T(p.d)} \\cdot ${T(Math.round(v.q))} = ${p.d * Math.round(v.q)}$`,
    aviso: (v, p) => (v.q === 0 ? 'Con cero repeticiones el producto es 0: no llega al dividendo.' : v.q === -coc(p) ? 'El tamaño está bien, pero cae al otro lado: revisa el signo del cociente.' : 'Multiplica el divisor por tu número y compara con el dividendo.'),
    bien: (v, p) => `${M(p.n)} ÷ ${P(p.d)} = ${M(coc(p))}: la cadena cae justo en el aro.`,
  });
  ariGuia('sg-reparte', 'figura');

  const metasQ = p => p.filas.map(f => f.m);
  XG.rotula('sg-potencias', {
    slots: p => p.filas.map((_, i) => ({ x: 178, y: 28 + i * 48, w: 64, h: 40 })),
    fichas: p => [...metasQ(p), ...p.extra], metas: metasQ, alto: p => p.filas.length * 48 + 10,
    texto: p => p.filas.map(f => `${f.e} = ${f.m}`).join('; '),
    fondo: (K, p, f) => p.filas.map((q, i) => { const y = 33 + i * 48; return K.t(126, y, q.e, 'b', 'end') + K.t(136, y, '=', 'tm') + K.f(f * p.filas.length - i, K.t(276, y, q.abre, 's ta')); }).join(''),
    aviso: (q, p) => p.filas[primero(q, metasQ(p))].mira,
    bien: () => 'El menos solo se repite cuando está dentro del paréntesis.',
  });
  ariGuia('sg-potencias', 'rotula');

  XG.rotula('sg-orden-pasos', {
    slots: p => p.metas.map((_, i) => ({ x: 246, y: 72 + i * 46, w: 72, h: 40 })),
    fichas: p => p.fichas, metas: p => p.metas, alto: p => p.metas.length * 46 + 52,
    texto: p => p.va.join(' = '),
    fondo(K, p, f) {
      const k = Math.min(p.va.length - 1, Math.floor(f * (p.va.length - 1) + 0.001));
      return K.t(170, 28, p.va[k], f > 0 ? 'b to' : 'b ta') + p.et.map((t, i) => K.t(200, 77 + i * 46, t, 's', 'end')).join('');
    },
    aviso: (q, p) => p.mira[primero(q, p.metas)],
    bien: p => p.ok,
  });
  ariGuia('sg-orden-pasos', 'rotula');

  lanzar('sg-voltea', {
    off: 15, et: 'Resultado', lee: n => `en ${n}`, alto: 150,
    avisos: ['Cayó a la derecha del resultado: revisa la cuenta paso a paso.', 'Cayó a la izquierda del resultado: revisa la cuenta paso a paso.', 'Cayó al otro lado del 0: cuenta los signos menos.'],
    dib(K, n, f, si) {
      const L = recta(K, -15, 15, 108, 3);
      let h = L.h + K.t(68, 20, 'negativos', 's tf') + K.t(272, 20, 'positivos', 's ta') + K.l(170, 24, 170, 96, 'lm d');
      if (n == null || f <= 0) return h + K.c(170, 96, 9, 'fa');
      const x = 170 + (L.X(n) - 170) * f, y = 96 - 160 * f * (1 - f);
      h += curva(170, x, 96, 80 * f, n < 0 ? 'lf d' : 'la d') + K.c(x, y, 9, n < 0 ? 'ff' : 'fa');
      if (f >= 1) h += K.c(L.X(n), 108, 11, 'fn') + K.t(entre(L.X(n), 24, 316), 74, M(n), si ? 'b to' : 'b tg');
      return h;
    },
  });
}
