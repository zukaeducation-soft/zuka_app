// Aritmética · «Sistemas numéricos y axiomas» (spec 2026-12-03-aritmetica-revision): juegos dibujados sobre XG.figura,
// XG.rotula, XG.marca y XG.tiros. Miran el sistema completo: por qué ℕ crece a ℤ, ℚ y ℝ, las propiedades como atajos, por
// qué no se divide entre cero y las reglas del orden. Ninguno dice el resultado mientras se responde; al comprobar, la escena
// ejecuta lo que eligió el estudiante y muestra por qué.
{
  const R = Math.round;
  const rango = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);
  const sg = x => String(x).replace(/-/g, '−');
  const mcd = (a, b) => (b ? mcd(b, a % b) : Math.abs(a));
  const red = (n, d) => { const g = mcd(n, d) || 1; return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`; };
  const d1 = x => (R(x * 10) / 10).toFixed(1);
  const avisa = (q, p) => { const i = p.metas.findIndex((m, k) => q[k][0] !== m); return p.trampas?.[`${i}:${q[i][0]}`] || p.mira[i]; };
  const figura = (nombre, d) => { XG.figura(nombre, d); ariGuia(nombre, 'figura'); };
  const rotula = (nombre, d) => { XG.rotula(nombre, { fichas: p => p.fichas, metas: p => p.metas, texto: p => p.metas.join('; '), aviso: avisa, bien: p => p.ok, ...d }); ariGuia(nombre, 'rotula'); };
  const marca = (nombre, d) => { XG.marca(nombre, d); ariGuia(nombre, 'marca'); };
  const tiros = (nombre, d) => { XG.tiros(nombre, d); ariGuia(nombre, 'tiros'); };
  // Una persona de palitos con los pies en (x, y).
  const persona = (K, x, y, cls = 'fa', s = 1) => K.c(x, y - 31 * s, 7 * s, cls) + K.l(x, y - 24 * s, x, y - 9 * s, 'la gr') +
    K.l(x, y - 9 * s, x - 7 * s, y, 'la') + K.l(x, y - 9 * s, x + 7 * s, y, 'la') + K.l(x - 9 * s, y - 19 * s, x + 9 * s, y - 19 * s, 'la');
  // Recta de lo a hi entre x0 y x1, con rótulo cada `cada` unidades. Devuelve el dibujo y la función X.
  const recta = (K, lo, hi, y, cada = 1, x0 = 24, x1 = 316) => {
    const X = v => x0 + (v - lo) * (x1 - x0) / (hi - lo);
    let h = K.l(x0 - 8, y, x1 + 8, y, 'gr');
    for (let v = lo; v <= hi + 1e-9; v++) h += K.l(X(v), y - 5, X(v), y + 5, (v - lo) % cada ? 'lm' : '') + ((v - lo) % cada ? '' : K.t(X(v), y + 22, sg(v), 's'));
    return { h, X };
  };
  // Tarjetas para tocar: dos o tres por fila (y es el centro).
  const sit2 = (n, y0, h = 48) => rango(n).map(i => ({ x: 87 + (i % 2) * 166, y: y0 + Math.floor(i / 2) * (h + 10), w: 158, h }));
  const sit3 = (n, y0) => rango(n).map(i => ({ x: 62 + (i % 3) * 108, y: y0 + Math.floor(i / 3) * 56, w: 98, h: 46 }));
  const letra = t => (String(t).length > 11 ? 's' : String(t).length > 7 ? '' : 'b');
  // Balanza: brazo que gira `g` grados (positivo: baja la derecha) con un rótulo en cada plato.
  const balanza = (K, cx, cy, g, izq, der, ci = 'fa', cd = 'fg') => {
    const a = g * Math.PI / 180, L = 92, dx = L * Math.cos(a), dy = L * Math.sin(a), pl = [cx - dx, cy - dy], pr = [cx + dx, cy + dy];
    const plato = ([x, y], t, c) => K.l(x, y, x - 26, y + 34, 'lm') + K.l(x, y, x + 26, y + 34, 'lm') + K.r(x - 34, y + 34, 68, 8, c, 3) + K.t(x, y + 26, t, letra(t) === 'b' ? 'b' : 's');
    return K.p([[cx - 16, cy + 80], [cx + 16, cy + 80], [cx, cy]], 'fc') + K.l(pl[0], pl[1], pr[0], pr[1], 'la gr') + K.c(cx, cy, 5, 'fG') + plato(pl, izq, ci) + plato(pr, der, cd);
  };

  // ============================================================================== 1 · naturales y enteros
  // ¿Desde cuántas regaladas el resultado ya no es natural?  params { tiene, quien, cosa, max }   v { b }
  figura('rr-hasta-donde', {
    ini: () => ({ b: 0 }), manijas: p => [{ k: 'b', min: 0, max: p.max, paso: 1, et: `${p.cosa} que regala` }],
    ok: (v, p) => v.b === p.tiene, sol: p => ({ b: p.tiene }),
    texto: p => `$${p.tiene} - ${p.tiene} = 0$ y $0 \\notin \\mathbb{N}$`, alto: () => 232, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const b = R(v.b), q = p.tiene - b, lo = p.tiene - p.max, hi = p.tiene + 1;
      let h = persona(K, 40, 86, 'fg') + K.t(40, 106, p.quien, 's tm') + K.t(76, 26, `tenía ${p.tiene} ${p.cosa}`, 's tm', 'start');
      for (const i of rango(p.tiene)) h += K.r(78 + i * 24, 42, 18, 26, i < q ? 'fa' : 'fc d', 3);
      const { h: rr, X } = recta(K, lo, hi, 150, 2);
      h += rr + K.r(X(1) - 10, 137, X(hi) - X(1) + 20, 26, 'fn d', 13) + K.t(X(1) - 14, 144, 'ℕ', 'ta', 'end');
      const r = Math.max(lo, q), bien = b === p.tiene;
      return h + K.f(f, K.c(X(r), 150, 8, q >= 1 ? 'fa' : bien ? 'fo' : 'ff') + K.t(X(r), 126, `${p.tiene} − ${b} = ${sg(q)}`, bien ? 's to' : 's tf') +
        K.t(316, 106, q >= 1 ? 'sigue en ℕ' : 'fuera de ℕ', q >= 1 ? 's tm' : 's tf', 'end'));
    },
    lee: (v, p) => `$${p.tiene} - ${R(v.b)}$`,
    aviso: (v, p) => (v.b < p.tiene ? `Con ${v.b} todavía le quedan ${p.cosa}: el resultado sigue siendo natural.` : 'Con ese número ya se salió, pero antes hubo uno más pequeño: ¿qué pasa cuando no queda ninguna?'),
    bien: (v, p) => `${p.tiene} − ${p.tiene} = 0, y el 0 no está en ℕ = {1, 2, 3, …}.`,
  });

  // Contraejemplos de «restar naturales da un natural».  params { casos: [{ t, v }] }
  marca('rr-contraejemplos', {
    sitios: p => sit2(p.casos.length, 80), cara: (K, p, i) => K.t(87 + (i % 2) * 166, 86 + Math.floor(i / 2) * 58, p.casos[i].t, 'b'),
    fondo: K => K.t(170, 22, 'La regla dice: «restar naturales da un natural».', 's tm') + K.t(170, 46, '¿Cuáles la desmienten?', 'b ta'),
    alto: p => 54 + Math.ceil(p.casos.length / 2) * 58,
    sol: p => rango(p.casos.length).filter(i => p.casos[i].v < 1),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.casos[k].v >= 1); return i >= 0 ? `${p.casos[i].t} = ${p.casos[i].v}, que sí es natural: no desmiente la regla.` : 'Falta alguna: una resta que da cero o menos también la desmiente.'; },
    bien: () => 'Cada una da cero o un negativo, y ninguno de los dos está en ℕ.', texto: p => p.casos.filter(c => c.v < 1).map(c => `${c.t} = ${sg(c.v)}`).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // Dónde cae el resultado de cada operación.  params { ops, res, metas, fichas, mira, trampas, ok }
  rotula('rr-donde-cae', {
    slots: p => p.ops.map((_, i) => ({ x: 266, y: 34 + i * 52, w: 112, h: 38 })), alto: p => p.ops.length * 52 + 8,
    fondo: (K, p, f) => p.ops.map((o, i) => K.t(70, 40 + i * 52, o, 'b') + K.l(122, 34 + i * 52, 196, 34 + i * 52, 'lm d') + K.f(f, K.t(160, 28 + i * 52, `= ${p.res[i]}`, 's to'))).join(''),
  });

  // Tabla de cerradura: ¿la operación se queda dentro del conjunto?  params { metas (8), contra (8), fichas, mira, trampas, ok }
  rotula('rr-cerradura', {
    slots: () => rango(8).map(i => ({ x: 122 + (i % 4) * 60, y: 70 + Math.floor(i / 4) * 62, w: 50, h: 38 })), alto: () => 180,
    fondo(K, p, f) {
      let h = ['+', '−', '×', '÷'].map((o, j) => K.t(122 + j * 60, 32, o, 'b ta')).join('') + K.t(44, 78, 'ℕ', 'B ta') + K.t(44, 140, 'ℤ', 'B tg');
      h += K.l(80, 42, 330, 42, 'lm') + K.l(84, 40, 84, 170, 'lm');
      return h + K.f(f, p.contra.map((c, i) => (c ? K.t(122 + (i % 4) * 60, 104 + Math.floor(i / 4) * 62, c, 's tf') : '')).join(''));
    },
  });

  // La tabla de posiciones: diferencia de gol de cada equipo.  params { eq: [[nombre, gf, gc]], metas, fichas, mira, trampas, ok }
  rotula('rr-tabla-posiciones', {
    slots: p => p.eq.map((_, i) => ({ x: 286, y: 58 + i * 46, w: 64, h: 36 })), alto: p => 58 + p.eq.length * 46 - 12,
    fondo(K, p, f) {
      let h = K.t(14, 26, 'Equipo', 's tm', 'start') + K.t(112, 26, 'GF', 's tm') + K.t(152, 26, 'GC', 's tm') + K.t(286, 26, 'GF − GC', 's tm') + K.l(8, 34, 332, 34, 'lm');
      p.eq.forEach(([n, a, b], i) => {
        const y = 58 + i * 46;
        h += K.t(14, y + 5, n, '', 'start') + K.t(112, y + 6, a, 'b') + K.t(152, y + 6, b, 'b') + K.f(f, K.t(208, y + 5, `${a} − ${b}`, 's to'));
      });
      return h;
    },
  });

  // Cuántos enteros hay entre dos.  params { a, b, max }   v { k }
  figura('rr-entre-enteros', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'enteros que hay entre los dos' }],
    ok: (v, p) => v.k === p.b - p.a - 1, sol: p => ({ k: p.b - p.a - 1 }),
    texto: p => `entre $${p.a}$ y $${p.b}$ hay $${p.b - p.a - 1}$ enteros`, alto: () => 198, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const { h: rr, X } = recta(K, p.a - 2, p.b + 2, 80), k = R(v.k), n = p.b - p.a - 1;
      let h = rr + K.c(X(p.a), 80, 9, 'fg') + K.c(X(p.b), 80, 9, 'fg') + K.t(170, 30, `de ${sg(p.a)} a ${sg(p.b)}, sin contarlos a ellos`, 's tm');
      for (const i of rango(n)) h += K.f(f * (n + 1) - i, K.c(X(p.a + 1 + i), 80, 6, 'fo') + K.t(X(p.a + 1 + i), 60, i + 1, 's to'));
      return h + K.f(f * 2 - 1, K.t(170, 134, k === n ? `son ${n}: dijiste ${k}` : `son ${n}, no ${k}`, k === n ? 'to' : 'tf'));
    },
    lee: v => `$${R(v.k)} \\text{ enteros}$`,
    aviso(v, p) {
      const n = p.b - p.a - 1;
      return v.k === n + 2 ? 'Contaste también los dos extremos: «entre» no los incluye.' : v.k === n + 1 ? 'Sobra uno: contaste uno de los extremos.'
        : v.k === n - 1 && p.a < 0 && p.b > 0 ? '¿Contaste el 0? También es un entero.' : v.k < n ? 'Te faltan: cuéntalos de uno en uno sobre la recta.' : 'Contaste de más: los extremos no van.';
    },
    bien: (v, p) => `De ${sg(p.a + 1)} a ${sg(p.b - 1)} hay ${v.k} enteros.`,
  });

  // El borde izquierdo de la recta tiene que alcanzar todos los resultados.  params { ops: [[a, b]] }   v { k }
  const resta = p => p.ops.map(([a, b]) => a - b);
  figura('rr-borde-recta', {
    ini: () => ({ k: 0 }), alto: () => 176, ms: 1600, pie: 'Arrastra el borde.',
    manijas: () => [{ k: 'k', min: -10, max: 0, paso: 1, rot: v => sg(R(v.k)), en: v => [20 + (v.k + 10) * 15, 66], de: x => (x - 20) / 15 - 10 }],
    ok: (v, p) => v.k === Math.min(...resta(p)), sol: p => ({ k: Math.min(...resta(p)) }),
    texto: p => `${p.ops.map(([a, b]) => `$${a} - ${b} = ${a - b}$`).join(', ')}: el borde va en $${Math.min(...resta(p))}$`,
    dib(v, K, p, f) {
      const X = x => 20 + (x + 10) * 15, k = R(v.k), m = Math.min(...resta(p));
      let h = K.t(170, 24, `las restas: ${p.ops.map(([a, b]) => `${a} − ${b}`).join(',  ')}`, 'ta');
      h += K.l(X(-10), 110, X(k), 110, 'lm d') + K.l(X(k), 110, X(10) + 6, 110, 'gr');
      for (let x = -10; x <= 10; x++) h += K.l(X(x), 105, X(x), 115, x < k ? 'lm' : '') + (x % 2 ? '' : K.t(X(x), 134, sg(x), 's'));
      h += K.l(X(k), 82, X(k), 122, 'la gr');
      return h + K.f(f, resta(p).map(r => K.c(X(r), 110, 7, r < k ? 'ff' : 'fo') + K.t(X(r), 96, sg(r), 's')).join('') +
        K.t(170, 162, k === m ? 'todos caen en la recta' : k > m ? 'un resultado se cae por la izquierda' : 'sobra recta a la izquierda', k === m ? 's to' : 's tf'));
    },
    aviso: (v, p) => (v.k > Math.min(...resta(p)) ? 'Algún resultado se cae por la izquierda: corre más el borde.' : 'Corriste el borde de más: debe quedar justo en el resultado más pequeño.'),
    bien: (v, p) => `El menor resultado es ${sg(Math.min(...resta(p)))}: hasta ahí debe llegar la recta.`,
  });

  // En movimiento: la bola rueda hasta el entero pedido.  params { tiros: [{ q, m, mas, menos, c }] }
  tiros('rr-tiro-frontera', {
    perilla: () => ({ et: 'Entero', min: -12, max: 12, lee: v => sg(v) }), meta: t => t.m, alto: 140, ms: 1600,
    dib(t, v, K, p, f) {
      const X = x => 22 + (x + 12) * 296 / 24, w = (v || 0) * f;
      let h = K.l(14, 96, 326, 96, 'gr') + K.r(X(1) - 8, 84, X(12) - X(1) + 16, 24, 'fn d', 12) + K.t(X(12), 76, 'ℕ', 'ta', 'end');
      for (let x = -12; x <= 12; x++) h += K.l(X(x), 91, X(x), 101, x % 3 ? 'lm' : '') + (x % 3 ? '' : K.t(X(x), 122, sg(x), 's'));
      h += K.c(X(w), 96 - Math.abs(Math.sin(w * Math.PI)) * 14 - 8, 8, f >= 1 ? (v === t.m ? 'fo' : 'ff') : 'fG');
      return h + K.f(f >= 1 ? 1 : 0, K.t(X(v || 0), 54, sg(v || 0), 'b'));
    },
    falla: (t, v) => (v > t.m ? t.mas : t.menos), cuenta: t => t.c, pie: 'Estira hasta el entero y suelta.',
  });

  // ============================================================================== 2 · racionales
  // Repartir panelas: cuánto le toca a cada uno.  params { n, d, cosa, quien }   v { k } en partes de 1/d
  const tope = p => p.d * (Math.ceil(p.n / p.d) + 1);
  figura('rr-reparte-panelas', {
    ini: () => ({ k: 0 }), alto: () => 210, ms: 1800, pie: 'Arrastra el punto.',
    manijas: p => [{ k: 'k', min: 0, max: tope(p), paso: 1, en: v => [24 + v.k * 292 / tope(p), 150], de: x => (x - 24) * tope(p) / 292 }],
    ok: (v, p) => v.k === p.n, sol: p => ({ k: p.n }),
    texto: p => `$${p.n} \\div ${p.d} = \\tfrac{${p.n}}{${p.d}}$ para cada uno`,
    dib(v, K, p, f) {
      const T = tope(p), X = k => 24 + k * 292 / T, k = R(v.k), w = 36;
      let h = '';
      for (const i of rango(p.n)) {
        const x = 170 + (i - (p.n - 1) / 2) * (w + 8);
        h += K.r(x - w / 2, 18, w, 22, 'fg', 4);
        if (f > 0) for (let j = 1; j < p.d; j++) h += K.f(f * 2, K.l(x - w / 2 + j * w / p.d, 18, x - w / 2 + j * w / p.d, 40, 'la'));
      }
      for (const i of rango(p.d)) h += persona(K, 170 + (i - (p.d - 1) / 2) * 64, 106, i % 2 ? 'fa' : 'fo');
      h += K.l(16, 150, 324, 150, 'gr');
      for (let i = 0; i <= T; i++) h += i % p.d ? K.l(X(i), 145, X(i), 155, 'lm') : K.l(X(i), 140, X(i), 160, '') + K.t(X(i), 178, i / p.d, 's');
      return h + K.f(f * 2 - 1, K.t(170, 200, k === p.n ? `${p.n} pedazos de 1/${p.d}: ${p.n}/${p.d} para cada uno` : `${k}/${p.d} cada uno: ${k * p.d > p.n * p.d ? 'no alcanza' : 'no es el reparto'}`, k === p.n ? 's to' : 's tf'));
    },
    lee: (v, p) => `$\\tfrac{${R(v.k)}}{${p.d}} \\text{ para cada uno}$`,
    aviso: (v, p) => (v.k === Math.floor(p.n / p.d) * p.d && v.k < p.n ? `Eso es solo la parte entera: las ${p.cosa} que sobran también se parten.` : v.k > p.n ? `Así se reparten más ${p.cosa} de las que hay.` : `Sobran pedazos de ${p.cosa} sin repartir.`),
    bien: (v, p) => `Cada ${p.cosa.slice(0, -1)} se parte en ${p.d}: son ${p.n} pedazos de 1/${p.d} para cada uno.`,
  });

  // La lupa: el punto justo en la mitad de dos fracciones.  params { a, b (= a + 1), q, c }   v { k }
  figura('rr-lupa-mitad', {
    ini: () => ({ k: 0 }), alto: () => 196, ms: 1600, pie: 'Arrastra el punto dentro de la lupa.',
    manijas: p => [{ k: 'k', min: 0, max: p.c, paso: 1, en: v => [34 + v.k * 272 / p.c, 122], de: x => (x - 34) * p.c / 272 }],
    ok: (v, p) => 2 * v.k === p.c, sol: p => ({ k: p.c / 2 }),
    texto: p => `$\\tfrac{${p.a}}{${p.q}} = \\tfrac{${p.a * p.c}}{${p.q * p.c}}$, $\\tfrac{${p.b}}{${p.q}} = \\tfrac{${p.b * p.c}}{${p.q * p.c}}$; en la mitad: $\\tfrac{${p.a * p.c + p.c / 2}}{${p.q * p.c}}$`,
    dib(v, K, p, f) {
      const T = x => 24 + x * 292, k = R(v.k), Z = i => 34 + i * 272 / p.c;
      let h = K.l(16, 36, 324, 36, 'gr') + K.t(T(0), 22, '0', 's') + K.t(T(1), 22, '1', 's');
      for (let i = 1; i < p.q; i++) h += K.l(T(i / p.q), 31, T(i / p.q), 41, 'lm');
      h += K.l(T(p.a / p.q), 36, T(p.b / p.q), 36, 'la gr') + K.l(T(p.a / p.q), 40, 26, 88, 'lm d') + K.l(T(p.b / p.q), 40, 314, 88, 'lm d');
      h += K.r(20, 88, 300, 66, 'fc', 10) + K.l(30, 122, 310, 122, 'gr');
      for (let i = 0; i <= p.c; i++) h += K.l(Z(i), i % p.c ? 117 : 110, Z(i), i % p.c ? 127 : 134, i % p.c ? 'lm' : '');
      h += K.t(Z(0), 148, `${p.a}/${p.q}`, 's ta') + K.t(Z(p.c), 148, `${p.b}/${p.q}`, 's ta') + K.t(170, 104, `lupa: cada rayita vale 1/${p.q * p.c}`, 's tm');
      const n = p.a * p.c + k;
      return h + K.f(f, K.t(170, 178, `el punto es ${n}/${p.q * p.c}${mcd(n, p.q * p.c) > 1 ? ` = ${red(n, p.q * p.c)}` : ''}`, 2 * k === p.c ? 'to' : 'tf') +
        K.c(T(n / (p.q * p.c)), 36, 6, 2 * k === p.c ? 'fo' : 'ff'));
    },
    lee: (v, p) => `$\\tfrac{${p.a * p.c + R(v.k)}}{${p.q * p.c}}$`,
    aviso: (v, p) => (v.k === 0 || v.k === p.c ? 'Ese es uno de los bordes: el punto tiene que quedar entre los dos.' : 2 * v.k < p.c ? 'Quedó más cerca del borde izquierdo: la mitad está a la misma distancia de los dos.' : 'Quedó más cerca del borde derecho: la mitad está a la misma distancia de los dos.'),
    bien: (v, p) => `Hay ${p.c / 2} rayitas a cada lado: es la mitad entre ${p.a}/${p.q} y ${p.b}/${p.q}.`,
  });

  // Tocar las fracciones que caen entre dos.  params { lo: [n, d], hi: [n, d], fichas: ['2/5', …] }
  const par = s => s.split('/').map(Number);
  const entre = (s, p) => { const [n, d] = par(s); return n * p.lo[1] > p.lo[0] * d && n * p.hi[1] < p.hi[0] * d; };
  marca('rr-entre-dos', {
    sitios: p => sit3(p.fichas.length, 70), cara: (K, p, i) => K.t(62 + (i % 3) * 108, 77 + Math.floor(i / 3) * 56, p.fichas[i], 'b'),
    fondo: (K, p) => K.t(170, 24, `¿cuáles quedan entre ${p.lo.join('/')} y ${p.hi.join('/')}?`, 'b ta') + K.t(170, 44, 'sin tocar los bordes', 's tm'), alto: p => 42 + Math.ceil(p.fichas.length / 3) * 56,
    sol: p => rango(p.fichas.length).filter(i => entre(p.fichas[i], p)),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !entre(p.fichas[k], p)); return i >= 0 ? `${p.fichas[i]} queda por fuera: compárala con ${p.lo.join('/')} y con ${p.hi.join('/')} usando un mismo denominador.` : 'Falta alguna: pasa todas a un mismo denominador y compara.'; },
    bien: () => 'Entre dos fracciones distintas caben muchas otras.', texto: p => p.fichas.filter(s => entre(s, p)).join(', '), pie: 'Toca todas las que cumplen.',
  });

  // Tocar los números racionales.  params { casos: [{ t, q: 1 | 0, r }] }
  marca('rr-cazar-racionales', {
    sitios: p => sit2(p.casos.length, 64), cara: (K, p, i) => K.t(87 + (i % 2) * 166, 70 + Math.floor(i / 2) * 58, p.casos[i].t, letra(p.casos[i].t)),
    fondo: K => K.t(170, 24, '¿cuáles son racionales?', 'b ta'), alto: p => 38 + Math.ceil(p.casos.length / 2) * 58,
    sol: p => rango(p.casos.length).filter(i => p.casos[i].q),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].q); if (i >= 0) return p.casos[i].r; const j = on.findIndex((x, k) => !x && p.casos[k].q); return `Falta uno: ${p.casos[j].r}`; },
    bien: () => 'Racional: se puede escribir como entero sobre entero, sin cero abajo.', texto: p => p.casos.filter(c => c.q).map(c => c.t).join('; '), pie: 'Toca todos los que cumplen.',
  });

  // ¿El decimal termina o se repite? Lo decide el denominador ya simplificado.  params { fr, fx, dec, metas, fichas, mira, trampas, ok }
  rotula('rr-acaba-repite', {
    slots: p => p.fr.map((_, i) => ({ x: 132, y: 34 + i * 52, w: 112, h: 38 })), alto: p => p.fr.length * 52 + 8,
    fondo: (K, p, f) => p.fr.map(([n, d], i) => K.t(40, 41 + i * 52, `${n}/${d}`, 'b') + K.f(f, K.t(198, 30 + i * 52, p.fx[i], 's tm', 'start') + K.t(198, 48 + i * 52, p.dec[i], 's to', 'start'))).join(''),
  });

  // De periódico puro a fracción: 100x − x.  params { cien, x, metas: [coeficiente, número, fracción], fichas, mira, trampas, ok }
  const columna = (K, y, izq, ent, dec, f, cls = 'b') => K.t(96, y, izq, cls, 'end') + K.t(150, y, ent, cls, 'end') + K.t(150, y, dec, cls, 'start') + K.f(f, K.l(156, y - 6, 150 + dec.length * 10, y - 6, 'lo gr'));
  rotula('rr-generatriz-pura', {
    slots: () => [{ x: 70, y: 116, w: 62, h: 38 }, { x: 186, y: 116, w: 62, h: 38 }, { x: 132, y: 166, w: 76, h: 38 }], alto: () => 190,
    fondo(K, p, f) {
      const [e1, c1] = p.cien.split('.'), [e2, c2] = p.x.split('.');
      let h = columna(K, 30, '100x =', e1, `.${c1}`, f) + columna(K, 64, 'x =', e2, `.${c2}`, f) + K.t(42, 64, '−', 'b') + K.l(40, 78, 300, 78, 'la');
      h += K.t(118, 122, 'x =', 'b') + K.t(76, 172, 'x =', 'b');
      return h + K.f(f, K.t(318, 48, 'las colas', 's to', 'end') + K.t(318, 64, 'se cancelan', 's to', 'end'));
    },
  });
  // De periódico mixto a fracción: 100x − 10x.  params { cien, diez, metas: [coeficiente, número, fracción], fichas, mira, trampas, ok }
  rotula('rr-generatriz-mixta', {
    slots: () => [{ x: 70, y: 116, w: 62, h: 38 }, { x: 186, y: 116, w: 62, h: 38 }, { x: 132, y: 166, w: 76, h: 38 }], alto: () => 190,
    fondo(K, p, f) {
      const [e1, c1] = p.cien.split('.'), [e2, c2] = p.diez.split('.');
      let h = columna(K, 30, '100x =', e1, `.${c1}`, f) + columna(K, 64, '10x =', e2, `.${c2}`, f) + K.t(36, 64, '−', 'b') + K.l(34, 78, 300, 78, 'la');
      h += K.t(118, 122, 'x =', 'b') + K.t(76, 172, 'x =', 'b');
      return h + K.f(f, K.t(318, 48, 'las colas', 's to', 'end') + K.t(318, 64, 'se cancelan', 's to', 'end'));
    },
  });

  // En movimiento: la ronda de los restos.  params { tiros: [{ q, n, d, c }] }
  const restos = t => { const r = [t.n % t.d]; for (let i = 0; i < 12; i++) r.push((10 * r.at(-1)) % t.d); return r; };
  const periodo = t => { const r = restos(t); return r.indexOf(r[0], 1); };
  tiros('rr-tiro-restos', {
    perilla: () => ({ et: 'Cifras del período', min: 0, max: 10, lee: v => `${v} ${v === 1 ? 'cifra' : 'cifras'}` }), meta: periodo, alto: 180, ms: 1900,
    dib(t, v, K, p, f) {
      const r = restos(t), cx = 96, cy = 96, A = j => K.at(cx, cy, 64, 90 - j * 360 / t.d), n = Math.floor((v || 0) * f + 1e-9);
      let h = K.arc(cx, cy, 64, 0, 360, 'lm') + K.t(cx, cy + 6, `resto ÷ ${t.d}`, 's tm');
      for (const j of rango(t.d)) { const [x, y] = A(j); h += K.c(x, y, 3, 'fM'); }
      for (const i of rango(n)) { const [x1, y1] = A(r[i]), [x2, y2] = A(r[i + 1]); h += K.ar(x1, y1, x2, y2, f >= 1 && v === periodo(t) ? 'lo' : 'lg'); }
      const rot = new Set(); for (const i of rango(Math.min(n, 7) + 1)) { const [x, y] = A(r[i]), [lx, ly] = K.at(cx, cy, 80, 90 - r[i] * 360 / t.d); h += K.c(x, y, 5, i ? 'fg' : 'fG') + (rot.has(r[i]) ? '' : K.t(lx, ly + 4, r[i], 's')); rot.add(r[i]); }
      const cif = r.slice(0, n).map(x => Math.floor(10 * x / t.d)).join('');
      h += K.t(196, 40, `${t.n} ÷ ${t.d}`, 'b ta', 'start') + K.t(196, 76, `0.${cif}${n ? '' : '…'}`, 'b', 'start');
      return h + K.f(f >= 1 ? 1 : 0, K.t(196, 120, v === periodo(t) ? 'volvió al resto' : r[n] === r[0] ? 'volvió antes' : 'aún no vuelve', v === periodo(t) ? 's to' : 's tf', 'start') + K.t(196, 138, v === periodo(t) ? 'del principio' : '', 's to', 'start'));
    },
    falla: (t, v) => (v < periodo(t) ? 'Todavía no vuelve al resto del principio: faltan cifras.' : 'El resto del principio ya había vuelto antes: el período es más corto.'),
    cuenta: t => t.c, pie: 'Estira hasta cuántas cifras se repiten y suelta.',
  });

  // ============================================================================== 3 · irracionales y reales
  // El cuadrado sobre la diagonal.  params { s, max }   v { a }
  figura('rr-baldosa-diagonal', {
    ini: () => ({ a: 0 }), manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, et: 'baldosas dentro del cuadrado inclinado' }],
    ok: (v, p) => v.a === 2 * p.s * p.s, sol: p => ({ a: 2 * p.s * p.s }),
    texto: p => `área $= ${2 * p.s * p.s}$ baldosas, así que su lado mide $\\sqrt{${2 * p.s * p.s}}$`, alto: () => 212, ms: 1700, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const n = 2 * p.s, u = 128 / n, x0 = 24, y0 = 18, M = [[x0 + 64, y0], [x0 + 128, y0 + 64], [x0 + 64, y0 + 128], [x0, y0 + 64]];
      let h = K.r(x0, y0, 128, 128, 'fc', 2);
      for (let i = 1; i < n; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + 128, 'lr') + K.l(x0, y0 + i * u, x0 + 128, y0 + i * u, 'lr');
      if (f > 0) M.forEach((P, i) => { h += K.f(f * 4 - i, K.p([P, M[(i + 1) % 4], [x0 + 64, y0 + 64]], i % 2 ? 'fg' : 'fa')); });
      h += K.p(M, 'fn') + K.pl([...M, M[0]], 'la gr') + K.l(x0, y0 + 64, x0 + 64, y0, 'lf gr');
      h += K.t(170, 40, `cada baldosa mide 1 × 1`, 's tm', 'start') + K.t(170, 60, `el lado inclinado`, 's tm', 'start') + K.t(170, 76, `es la diagonal de un`, 's tm', 'start') + K.t(170, 92, `cuadrado de ${p.s} × ${p.s}`, 's tm', 'start');
      return h + K.f(f * 2 - 1, K.t(170, 116, `4 mitades de ${p.s} × ${p.s} = ${2 * p.s * p.s}`, R(v.a) === 2 * p.s * p.s ? 'to' : 'tf', 'start') + K.t(170, 138, `dijiste ${R(v.a)}`, 's tm', 'start'));
    },
    lee: v => `$\\text{área} = ${R(v.a)}$`,
    aviso: (v, p) => (v.a === 4 * p.s * p.s ? 'Ese es el cuadro grande completo: al inclinado le faltan las cuatro esquinas.' : v.a === p.s * p.s ? 'Esa es el área de un solo cuadrado de la esquina: el inclinado tiene cuatro mitades de ellos.' : 'Cuenta las baldosas enteras de adentro y junta las medias de a dos.'),
    bien: (v, p) => `Son 4 mitades de ${p.s * p.s}: ${v.a} baldosas. Su lado es √${v.a}.`,
  });

  // Acorralar una raíz entre dos décimas.  params { n, lo }   v { a, b }
  const dec = (n) => Math.floor(10 * Math.sqrt(n) + 1e-9);
  figura('rr-acota-raiz', {
    ini: p => ({ a: p.lo, b: p.lo + 1 }), alto: () => 196, ms: 1500, pie: 'Arrastra las dos marcas.',
    manijas: p => [{ k: 'a', min: p.lo, max: p.lo + 1, paso: 0.1, rot: v => d1(v.a), en: v => [30 + (v.a - p.lo) * 280, 64], de: x => p.lo + (x - 30) / 280 },
      { k: 'b', min: p.lo, max: p.lo + 1, paso: 0.1, rot: v => d1(v.b), en: v => [30 + (v.b - p.lo) * 280, 136], de: x => p.lo + (x - 30) / 280 }],
    ok: (v, p) => R(v.a * 10) === dec(p.n) && R(v.b * 10) === dec(p.n) + 1, sol: p => ({ a: dec(p.n) / 10, b: (dec(p.n) + 1) / 10 }),
    texto: p => { const a = dec(p.n); return `$${d1(a / 10)}^2 = ${(a * a / 100).toFixed(2)} < ${p.n} < ${((a + 1) * (a + 1) / 100).toFixed(2)} = ${d1((a + 1) / 10)}^2$`; },
    dib(v, K, p, f) {
      const X = t => 30 + (t - p.lo) * 280, ia = R(v.a * 10), ib = R(v.b * 10), A = dec(p.n);
      let h = K.l(22, 100, 318, 100, 'gr') + K.t(170, 22, `¿entre qué décimas está √${p.n}?`, 'ta');
      for (let i = 0; i <= 10; i++) h += K.l(X(p.lo + i / 10), 95, X(p.lo + i / 10), 105, i % 5 ? 'lm' : '') + (i % 2 ? '' : K.t(X(p.lo + i / 10), 120, d1(p.lo + i / 10), 's'));
      if (ia < ib) h += K.r(X(ia / 10), 92, X(ib / 10) - X(ia / 10), 16, 'fa', 3);
      const bien = ia === A && ib === A + 1;
      return h + K.f(f, K.t(X(ia / 10), 40, `${d1(ia / 10)}² = ${(ia * ia / 100).toFixed(2)}`, 's', ia > 160 ? 'end' : 'start') + K.t(X(ib / 10), 166, `${d1(ib / 10)}² = ${(ib * ib / 100).toFixed(2)}`, 's', ib > 160 ? 'end' : 'start') +
        K.c(X(Math.sqrt(p.n)), 100, 6, 'fG') + K.t(318, 190, bien ? `${p.n} quedó encerrado` : `revisa las dos marcas`, bien ? 's to' : 's tf', 'end'));
    },
    lee: v => `$${d1(v.a)} \\text{ y } ${d1(v.b)}$`,
    aviso(v, p) {
      const ia = R(v.a * 10), ib = R(v.b * 10), A = dec(p.n);
      if (ia >= ib) return 'La marca de arriba va a la izquierda de la de abajo.';
      if (ia * ia > 100 * p.n) return `${d1(ia / 10)}² = ${(ia * ia / 100).toFixed(2)} ya pasa de ${p.n}: la raíz está más a la izquierda.`;
      if (ib * ib < 100 * p.n) return `${d1(ib / 10)}² = ${(ib * ib / 100).toFixed(2)} no alcanza ${p.n}: la raíz está más a la derecha.`;
      return ia < A || ib > A + 1 ? 'La raíz está entre las dos, pero se pide encerrarla entre dos décimas seguidas.' : 'Revisa las dos marcas.';
    },
    bien: (v, p) => `${d1(v.a)}² < ${p.n} < ${d1(v.b)}²: √${p.n} está entre ${d1(v.a)} y ${d1(v.b)}.`,
  });

  // La regla del carpintero: la diagonal de un mueble cuadrado.  params { lado, lo, hi }   v { c }
  const diag = p => R(p.lado * Math.SQRT2);
  figura('rr-regla-carpintero', {
    ini: p => ({ c: p.lo }), manijas: p => [{ k: 'c', min: p.lo, max: p.hi, paso: 1, et: 'centímetros de cinta' }],
    ok: (v, p) => v.c === diag(p), sol: p => ({ c: diag(p) }),
    texto: p => `$${p.lado} \\cdot \\sqrt2 \\approx ${(p.lado * Math.SQRT2).toFixed(2)}$, unos $${diag(p)}$ cm`, alto: () => 226, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const c = R(v.c), x0 = 92, y0 = 22, L = 130, D = L * Math.SQRT2, t = Math.min(1.2, c / (p.lado * Math.SQRT2));
      let h = persona(K, 40, 156, 'fg') + K.r(x0, y0, L, L, 'fn', 2) + K.r(x0 - 4, y0 - 4, L + 8, L + 8, 'fn', 4) + K.cota(x0, y0 + L + 14, x0 + L, y0 + L + 14, `${p.lado} cm`);
      h += K.l(x0, y0 + L, x0 + L, y0, 'lm d');
      const e = D * t * (f > 0 ? f : 0);
      h += K.l(x0, y0 + L, x0 + e / Math.SQRT2, y0 + L - e / Math.SQRT2, 'lg gr') + K.t(244, 44, `cinta: ${c} cm`, 'ta', 'start');
      return h + K.f(f * 2 - 1, K.t(244, 72, c === diag(p) ? 'llega justo' : c > diag(p) ? 'se pasa' : 'no alcanza', c === diag(p) ? 'to' : 'tf', 'start') + K.t(244, 94, `${p.lado} × 1.414…`, 's tm', 'start') + K.t(244, 112, `≈ ${(p.lado * Math.SQRT2).toFixed(2)}`, 's tm', 'start'));
    },
    lee: v => `$${R(v.c)} \\text{ cm}$`,
    aviso: (v, p) => (v.c === R(p.lado * 1.4) && v.c !== diag(p) ? 'Con √2 ≈ 1.4 te quedas corto: usa una cifra más, 1.41, o mejor 1.414.' : v.c < diag(p) ? 'La cinta quedó corta: la diagonal mide el lado por 1.414…' : 'La cinta quedó larga: la diagonal mide el lado por 1.414…, no por 1.5.'),
    bien: (v, p) => `${p.lado} × √2 ≈ ${(p.lado * Math.SQRT2).toFixed(2)}: al centímetro, ${v.c} cm.`,
  });

  // El conjunto más pequeño donde vive cada número.  params { nums, por, metas, fichas, mira, trampas, ok }
  rotula('rr-clasifica', {
    slots: p => p.nums.map((_, i) => ({ x: 38 + i * 66, y: 88, w: 56, h: 38 })), alto: () => 150,
    fondo: (K, p, f) => p.nums.map((n, i) => K.t(38 + i * 66, 40, n, 'b') + K.l(38 + i * 66, 50, 38 + i * 66, 64, 'lm') + K.f(f, K.t(38 + i * 66, 134, p.por[i], 's to'))).join(''),
  });

  // Tocar los irracionales.  params { casos: [{ t, q: 1 | 0, r }] }   (q = 1: irracional)
  marca('rr-irracionales', {
    sitios: p => sit2(p.casos.length, 64), cara: (K, p, i) => K.t(87 + (i % 2) * 166, 70 + Math.floor(i / 2) * 58, p.casos[i].t, letra(p.casos[i].t)),
    fondo: K => K.t(170, 24, '¿cuáles son irracionales?', 'b ta'), alto: p => 38 + Math.ceil(p.casos.length / 2) * 58,
    sol: p => rango(p.casos.length).filter(i => p.casos[i].q),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].q); if (i >= 0) return p.casos[i].r; const j = on.findIndex((x, k) => !x && p.casos[k].q); return `Falta uno: ${p.casos[j].r}`; },
    bien: () => 'Irracional: su decimal no termina y no tiene período; no es ninguna fracción.', texto: p => p.casos.filter(c => c.q).map(c => c.t).join('; '), pie: 'Toca todos los que cumplen.',
  });

  // Llevar el número a su casa en la familia de conjuntos.  params { n, zona: 'N' | 'Z' | 'Q' | 'I', por }   v { g }
  const CASA = ['Q', 'Q', 'Z', 'Z', 'N', 'N', 'N', 'N', 'Z', 'Z', 'Q', 'Q', 'I', 'I', 'I', 'I'], NOM = { N: 'ℕ', Z: 'ℤ', Q: 'ℚ', I: '𝕀' }, NIV = { N: 0, Z: 1, Q: 2 };
  figura('rr-casa-numero', {
    ini: p => ({ g: p.zona === 'Q' ? 15 : 0 }), alto: () => 190, ms: 1300, pie: 'Arrastra la ficha.',
    manijas: () => [{ k: 'g', min: 0, max: 15, paso: 1, en: v => [24 + v.g * 19.5, 98], de: x => (x - 24) / 19.5 }],
    ok: (v, p) => CASA[v.g] === p.zona, sol: p => ({ g: CASA.indexOf(p.zona) }),
    texto: p => `${p.por}: vive en $${{ N: '\\mathbb{N}', Z: '\\mathbb{Z}', Q: '\\mathbb{Q}', I: '\\mathbb{I}' }[p.zona]}$`,
    dib(v, K, p, f) {
      const X = g => 24 + g * 19.5, c = CASA[R(v.g)];
      let h = K.r(8, 14, 324, 140, 'fc', 10) + K.t(18, 27, 'ℝ', 's ta', 'start');
      h += K.r(X(0) - 10, 30, X(11) - X(0) + 20, 118, 'fn', 10) + K.t(X(0) - 6, 46, 'ℚ', 'ta', 'start');
      h += K.r(X(2) - 9, 44, X(9) - X(2) + 18, 92, 'fn', 10) + K.t(X(2) - 4, 60, 'ℤ', 'ta', 'start');
      h += K.r(X(4) - 8, 62, X(7) - X(4) + 16, 64, 'fg', 10) + K.t(X(4) - 2, 78, 'ℕ', 'ta', 'start');
      h += K.r(X(12) - 9, 30, X(15) - X(12) + 18, 118, 'fa', 10) + K.t(X(12) - 4, 46, '𝕀', 'ta', 'start');
      h += K.t(170, 172, `¿dónde vive ${p.n}?`, f > 0 ? 's tm' : 'ta');
      return h + K.f(f, K.t(170, 140, `${p.por}`, c === p.zona ? 's to' : 's tf'));
    },
    lee: (v, p) => `$\\text{${p.n} en }${{ N: '\\mathbb{N}', Z: '\\mathbb{Z}', Q: '\\mathbb{Q}', I: '\\mathbb{I}' }[CASA[R(v.g)]]}$`,
    aviso(v, p) {
      const c = CASA[v.g];
      if (p.zona !== 'I' && c === 'I') return `${p.n} sí se puede escribir como fracción: ${p.por}.`;
      if (p.zona === 'I') return `${p.n} no se puede escribir como fracción: va con los irracionales.`;
      return NIV[c] > NIV[p.zona] ? 'Ahí también vive, pero se pide el conjunto más pequeño que lo contiene.' : `Ese conjunto le queda chico: ${p.por}.`;
    },
    bien: (v, p) => `${p.por}: su casa es ${NOM[p.zona]}.`,
  });

  // Una vuelta de la rueda: la marca cae en π por el diámetro.  params { d, max }   v { k }
  // Con `tira` (un largo) también se decide si esa tira alcanza para la vuelta: v { k, r }, r = 0 alcanza, 1 sin decidir, 2 no alcanza.
  // `que` cambia el nombre de la rueda.
  const alcanza = p => (p.tira >= p.d * Math.PI ? 0 : 2), DX = [80, 170, 260];
  figura('rr-rueda-pi', {
    ini: p => (p.tira ? { k: 0, r: 1 } : { k: 0 }), alto: p => (p.tira ? 284 : 196), ms: 2200, pie: 'Arrastra la bandera.',
    manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 0.1, rot: v => d1(v.k), en: v => [24 + v.k * 292 / p.max, 176], de: x => (x - 24) * p.max / 292 },
      ...(p.tira ? [{ k: 'r', min: 0, max: 2, paso: 1, rot: v => (R(v.r) === 1 ? '¿?' : R(v.r) ? 'no' : 'sí'), en: v => [80 + v.r * 90, 240], de: x => (x - 80) / 90 }] : [])],
    ok: (v, p) => R(v.k * 10) === R(p.d * Math.PI * 10) && (!p.tira || v.r === alcanza(p)), sol: p => ({ k: R(p.d * Math.PI * 10) / 10, ...(p.tira ? { r: alcanza(p) } : {}) }),
    texto: p => `una vuelta $= \\pi \\cdot ${p.d} \\approx ${(p.d * Math.PI).toFixed(2)}$${p.tira ? `; la tira de $${p.tira}$ ${alcanza(p) ? 'no alcanza' : 'alcanza'}` : ''}`,
    dib(v, K, p, f) {
      const u = 292 / p.max, X = t => 24 + t * u, r = p.d / 2 * u, L = p.d * Math.PI, g = L * f, cx = X(g), cy = 140 - r, ang = -90 - g / (p.d / 2) * 180 / Math.PI;
      let h = K.l(16, 140, 324, 140, 'gr');
      for (let i = 0; i <= p.max; i++) h += K.l(X(i), 135, X(i), 145, '') + K.t(X(i), 160, i, 's');
      h += K.l(X(v.k), 140, X(v.k), 120, 'la') + K.p([[X(v.k), 120], [X(v.k) + 12, 125], [X(v.k), 130]], 'fg');
      if (f > 0) h += K.l(X(0), 140, cx, 140, 'lo gr');
      h += K.c(cx, cy, r, 'fc') + K.l(cx, cy, ...K.at(cx, cy, r, ang), 'la') + K.c(...K.at(cx, cy, r, ang), 4, 'fF') + K.t(170, 24, `${p.que || 'rueda'} de diámetro ${p.d}`, 's tm');
      if (p.tira) h += K.r(X(0), 196, p.tira * u, 8, 'fg', 2) + K.t(X(0), 220, `la tira: ${p.tira}`, 's tm', 'start') + K.l(80, 240, 260, 240, 'lm') + DX.map(x => K.c(x, 240, 3, 'fM')).join('') + K.t(80, 274, 'alcanza', 's') + K.t(260, 274, 'no alcanza', 's');
      return h + K.f(f * 2 - 1, K.t(250, 54, `una vuelta ≈ ${L.toFixed(2)}`, R(v.k * 10) === R(L * 10) ? 'to' : 'tf'));
    },
    lee: (v, p) => `$${d1(v.k)}$${p.tira && R(v.r) !== 1 ? (R(v.r) ? ' · no alcanza' : ' · alcanza') : ''}`,
    aviso: (v, p) => (p.tira && R(v.k * 10) === R(p.d * Math.PI * 10) ? (v.r === 1 ? 'La vuelta está bien medida. Falta decidir: mueve la ficha de abajo.' : 'La vuelta está bien medida: compara dónde termina la bandera y dónde termina la tira.') : R(v.k * 10) === R(p.d * 3.1 * 10) && R(v.k * 10) !== R(p.d * Math.PI * 10) ? 'Con π ≈ 3.1 la bandera queda corta: π = 3.14159…' : R(v.k * 10) === 30 * p.d ? 'Tres diámetros no alcanzan: la vuelta mide un poco más de tres.' : R(v.k * 10) < R(p.d * Math.PI * 10) ? 'La bandera quedó antes de donde cae la marca: la vuelta mide π veces el diámetro.' : 'La bandera quedó después de donde cae la marca: la vuelta mide π veces el diámetro.'),
    bien: (v, p) => `π × ${p.d} ≈ ${(p.d * Math.PI).toFixed(2)}: a la décima, ${d1(v.k)}.`,
  });

  // En movimiento: el dardo cae en el entero de abajo de una raíz.  params { tiros: [{ q, n, c }] }
  const piso = t => Math.floor(Math.sqrt(t.n) + 1e-9);
  tiros('rr-tiro-raiz', {
    perilla: () => ({ et: 'Entero', min: 0, max: 12, lee: v => `${v}` }), meta: piso, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = x => 22 + x * 296 / 12, w = (v || 0) * f;
      let h = K.l(14, 104, 326, 104, 'gr');
      for (let x = 0; x <= 12; x++) h += K.l(X(x), 98, X(x), 110, '') + K.t(X(x), 128, x, 's');
      h += K.p([[X(w) - 6, 104 - 26 - Math.sin(f * Math.PI) * 40], [X(w) + 6, 104 - 26 - Math.sin(f * Math.PI) * 40], [X(w), 96 - Math.sin(f * Math.PI) * 40]], f >= 1 ? (v === piso(t) ? 'fo' : 'ff') : 'fG');
      return h + K.f(f >= 1 ? 1 : 0, K.t(170, 30, `${v}² = ${(v || 0) ** 2}  y  ${(v || 0) + 1}² = ${((v || 0) + 1) ** 2}`, v === piso(t) ? 'to' : 'tf'));
    },
    falla: (t, v) => (v * v > t.n ? `${v}² = ${v * v} ya pasa de ${t.n}: es un entero más pequeño.` : `Todavía cabe uno más: ${v + 1}² = ${(v + 1) ** 2} no pasa de ${t.n}.`),
    cuenta: t => t.c, pie: 'Estira hasta el entero y suelta.',
  });

  // ============================================================================== 4 · propiedades como atajos
  // Partir un rectángulo en una decena y lo que sobra.  params { a, b }   v { c }
  const dz = p => 10 * Math.floor(p.b / 10);
  figura('rr-rectangulo-parte', {
    ini: () => ({ c: 1 }), alto: () => 188, ms: 1500, pie: 'Arrastra el corte.',
    manijas: p => [{ k: 'c', min: 1, max: p.b - 1, paso: 1, rot: v => R(v.c), en: v => [20 + v.c * 300 / p.b, 128], de: x => (x - 20) * p.b / 300 }],
    ok: (v, p) => v.c === dz(p) || p.b - v.c === dz(p), sol: p => ({ c: dz(p) }),
    texto: p => `$${p.a} \\cdot ${p.b} = ${p.a} \\cdot ${dz(p)} + ${p.a} \\cdot ${p.b - dz(p)} = ${p.a * dz(p)} + ${p.a * (p.b - dz(p))} = ${p.a * p.b}$`,
    dib(v, K, p, f) {
      const u = 300 / p.b, X = c => 20 + c * u, c = R(v.c), H = Math.min(60, p.a * 9), y0 = 40;
      let h = K.r(20, y0, 300, H, 'fc', 2) + K.cota(20, 24, 320, 24, '') + K.t(170, 20, `${p.b} de largo`, 's tm') + K.t(12, y0 + H / 2 + 5, p.a, 's', 'end');
      for (let i = 1; i < p.b; i++) h += K.l(X(i), y0, X(i), y0 + H, 'lr');
      h += K.f(f, K.r(20, y0, c * u, H, 'fa', 2) + K.r(X(c), y0, (p.b - c) * u, H, 'fg', 2));
      h += K.l(X(c), y0 - 6, X(c), y0 + H + 18, 'la gr');
      const L = `${p.a} · ${c} = ${p.a * c}`, Rr = `${p.a} · ${p.b - c} = ${p.a * (p.b - c)}`;
      return h + K.f(f * 2 - 1, K.t(20, 160, L, 's', 'start') + K.t(320, 160, Rr, 's', 'end') + K.t(170, 182, `total ${p.a * p.b}${v.c === dz(p) || p.b - v.c === dz(p) ? ': cuentas fáciles' : ''}`, v.c === dz(p) || p.b - v.c === dz(p) ? 's to' : 's tf'));
    },
    lee: (v, p) => `$${p.a} \\cdot ${R(v.c)} + ${p.a} \\cdot ${p.b - R(v.c)}$`,
    aviso: (v, p) => (v.c % 10 && (p.b - v.c) % 10 ? 'Con ese corte ninguno de los dos pedazos tiene un largo redondo: busca una decena exacta.' : 'Sirve, pero queda un pedazo grande y difícil: el pedazo pequeño debe medir menos de 10.'),
    bien: (v, p) => `Con la decena ${dz(p)} las dos cuentas salen de cabeza: ${p.a * dz(p)} + ${p.a * (p.b - dz(p))} = ${p.a * p.b}.`,
  });

  // Tocar la pareja que da un número redondo.  params { nums, op: '+' | '×', cuantos: 2 }
  const opera = (p, a, b) => (p.op === '+' ? a + b : a * b);
  const redonda = p => { for (const i of rango(p.nums.length)) for (let j = i + 1; j < p.nums.length; j++) if (opera(p, p.nums[i], p.nums[j]) % (p.op === '+' ? 100 : 100) === 0) return [i, j]; return []; };
  marca('rr-pareja-redonda', {
    sitios: p => p.nums.map((_, i) => ({ x: 170 + (i - (p.nums.length - 1) / 2) * 78, y: 86, w: 60, h: 52 })),
    cara: (K, p, i) => K.t(170 + (i - (p.nums.length - 1) / 2) * 78, 95, p.nums[i], 'B'),
    fondo: (K, p) => K.t(170, 26, 'Toca la pareja que conviene juntar primero', 's tm') + rango(p.nums.length - 1).map(i => K.t(170 + (i + 0.5 - (p.nums.length - 1) / 2) * 78, 94, p.op, 'b tm')).join('') + K.t(170, 140, 'el orden y los grupos no cambian el resultado', 's tm'),
    alto: () => 156, sol: redonda,
    aviso(on, p) { const s = rango(p.nums.length).filter(i => on[i]); if (s.length !== 2) return 'Toca exactamente dos números.'; const r = opera(p, p.nums[s[0]], p.nums[s[1]]); return `${p.nums[s[0]]} ${p.op} ${p.nums[s[1]]} = ${r}: no da un número redondo.`; },
    bien: p => { const [i, j] = redonda(p); return `${p.nums[i]} ${p.op} ${p.nums[j]} = ${opera(p, p.nums[i], p.nums[j])}: con ese número redondo, lo demás sale de cabeza.`; },
    texto: p => { const [i, j] = redonda(p); return `${p.nums[i]} ${p.op} ${p.nums[j]} = ${opera(p, p.nums[i], p.nums[j])}`; }, pie: 'Toca dos números.',
  });

  // Nombrar la propiedad de cada paso.  params { pasos, metas, fichas, mira, trampas, ok }
  rotula('rr-nombra-propiedad', {
    slots: p => p.pasos.map((_, i) => ({ x: 274, y: 30 + i * 48, w: 112, h: 38 })), alto: p => p.pasos.length * 48 + 6,
    fondo: (K, p, f) => p.pasos.map((s, i) => K.t(8, 35 + i * 48, s, 's', 'start') + K.f(f, K.l(8, 42 + i * 48, 208, 42 + i * 48, 'lo'))).join(''),
  });

  // ¿Cambiar el orden o los paréntesis cambia el resultado?  params { casos: [{ a, b, va, vb }] }
  marca('rr-cambia-orden', {
    sitios: p => sit2(p.casos.length, 76, 54), cara: (K, p, i) => { const x = 87 + (i % 2) * 166, y = 76 + Math.floor(i / 2) * 64; return K.t(x, y - 4, p.casos[i].a, '') + K.t(x, y + 16, p.casos[i].b, ''); },
    fondo: K => K.t(170, 24, '¿cuáles parejas dan lo mismo?', 'b ta') + K.t(170, 42, 'cada tarjeta trae una cuenta y la misma reordenada', 's tm'),
    alto: p => 52 + Math.ceil(p.casos.length / 2) * 64,
    sol: p => rango(p.casos.length).filter(i => p.casos[i].va === p.casos[i].vb),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.casos[k].va !== p.casos[k].vb); if (i >= 0) { const c = p.casos[i]; return `${c.a} da ${sg(c.va)} y ${c.b} da ${sg(c.vb)}: no dan lo mismo.`; } return 'Falta alguna: calcula los dos lados de cada tarjeta.'; },
    bien: () => 'En la suma y el producto el orden y los grupos no importan; en la resta y la división, sí.', texto: p => p.casos.filter(c => c.va === c.vb).map(c => `${c.a} = ${c.b}`).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // Deshacer una ampliación: el inverso multiplicativo.  params { fac }   v { k }
  const ZOOM = p => [[`−${p.fac}`, -p.fac], ['1/5', 1 / 5], ['1/4', 1 / 4], ['1/3', 1 / 3], ['1/2', 1 / 2], ['1', 1], ['2', 2], ['3', 3], ['4', 4], ['5', 5]];
  const foto = (K, x, y, w, cls) => { const h = w * 0.75; return K.r(x, y, w, h, cls, 3) + K.p([[x + w * 0.1, y + h * 0.9], [x + w * 0.42, y + h * 0.3], [x + w * 0.7, y + h * 0.9]], 'fa') + K.c(x + w * 0.76, y + h * 0.3, w * 0.09, 'fG'); };
  figura('rr-foto-deshace', {
    ini: () => ({ k: 9 }), manijas: p => [{ k: 'k', min: 0, max: ZOOM(p).length - 1, paso: 1, rot: v => ZOOM(p)[R(v.k)][0], et: 'por cuánto se multiplica el zoom' }],
    ok: (v, p) => Math.abs(ZOOM(p)[v.k][1] * p.fac - 1) < 1e-9, sol: p => ({ k: ZOOM(p).findIndex(z => Math.abs(z[1] * p.fac - 1) < 1e-9) }),
    texto: p => `$${p.fac} \\cdot \\tfrac{1}{${p.fac}} = 1$: el inverso de $${p.fac}$ es $\\tfrac{1}{${p.fac}}$`, alto: () => 226, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const [lab, m] = ZOOM(p)[R(v.k)], w0 = 36, fin = p.fac * m, ok = Math.abs(fin - 1) < 1e-9;
      let h = foto(K, 14, 40, w0, 'fc d') + K.t(32, 32, 'original', 's tm') + foto(K, 64, 22, w0 * Math.min(p.fac, 3.4), 'fc') + K.t(64, 16, `ampliada × ${p.fac}`, 's tm', 'start');
      h += K.t(250, 36, `× ${lab}`, 'B ta');
      if (f > 0) {
        const s = 1 + (Math.min(Math.abs(fin), 3.4) - 1) * f, w = w0 * s;
        h += fin < 0 ? K.t(260, 110, 'al revés y enorme', 's tf') : foto(K, 260 - w / 2, 70, w, ok ? 'fo' : 'ff');
        h += K.f(f * 2 - 1, K.t(260, 160, ok ? 'tamaño original' : fin < 0 ? '' : `${fin > 1 ? 'aún grande' : 'muy pequeña'}`, ok ? 's to' : 's tf'));
      }
      return h;
    },
    lee: (v, p) => `$\\times ${ZOOM(p)[R(v.k)][0].replace('−', '-').replace(/^(\d+)\/(\d+)$/, '\\tfrac{$1}{$2}')}$`,
    aviso(v, p) {
      const m = ZOOM(p)[v.k][1], fin = p.fac * m;
      return m === 1 ? 'Por 1 la foto se queda como está: sigue ampliada.' : m < 0 ? 'Ese es el opuesto: sirve para deshacer una suma, no una ampliación.' : fin > 1 ? 'La foto quedaría más grande que la original.' : 'La foto quedaría más pequeña que la original.';
    },
    bien: (v, p) => `${p.fac} · 1/${p.fac} = 1: por 1 todo queda como estaba.`,
  });

  // La distributiva en la tienda.  params { n, a, b, c1, c2, metas: [suma, total], fichas, mira, trampas, ok }
  rotula('rr-combo-tienda', {
    slots: () => [{ x: 168, y: 118, w: 84, h: 38 }, { x: 128, y: 170, w: 96, h: 38 }], alto: () => 196,
    fondo(K, p, f) {
      let h = '';
      for (const i of rango(p.n)) { const x = 170 + (i - (p.n - 1) / 2) * 86; h += K.r(x - 36, 46, 72, 8, 'fc', 3) + K.c(x - 14, 36, 10, 'fg') + K.r(x + 6, 22, 16, 24, 'fa', 3); }
      h += K.t(170, 16, `${p.n} combos: ${p.c1} de ${p.a} y ${p.c2} de ${p.b}`, 's tm');
      h += K.t(170, 80, `${p.n} × (${p.a} + ${p.b})`, 'b') + K.t(110, 124, `= ${p.n} ×`, 'b') + K.t(70, 176, '=', 'b');
      return h + K.f(f, K.t(320, 176, `o: ${p.n} × ${p.a} + ${p.n} × ${p.b}`, 's to', 'end'));
    },
  });

  // Casi cien: multiplicar por 100 y quitar lo que sobra.  params { a, b, max }   v { c }
  figura('rr-casi-cien', {
    ini: () => ({ c: 0 }), manijas: p => [{ k: 'c', min: 0, max: p.max, paso: 1, et: 'cuánto se quita' }],
    ok: (v, p) => v.c === (100 - p.a) * p.b, sol: p => ({ c: (100 - p.a) * p.b }),
    texto: p => `$${p.a} \\cdot ${p.b} = 100 \\cdot ${p.b} - ${(100 - p.a) * p.b} = ${p.a * p.b}$`, alto: () => 222, ms: 1600, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const c = R(v.c), u = 3, H = Math.min(10, 80 / p.b), y0 = 48;
      let h = K.t(170, 22, `${p.a} · ${p.b} = 100 · ${p.b} − ?`, 'b ta') + K.r(20, y0, 300, p.b * H, 'fa', 2);
      for (let i = 1; i < p.b; i++) h += K.l(20, y0 + i * H, 320, y0 + i * H, 'lr');
      for (let i = 10; i < 100; i += 10) h += K.l(20 + i * u, y0, 20 + i * u, y0 + p.b * H, 'lr');
      h += K.t(170, y0 + p.b * H + 18, `100 columnas de ${p.b}`, 's tm');
      return h + K.f(f, K.r(20 + p.a * u, y0 - 4, (100 - p.a) * u, p.b * H + 8, 'ff', 2) + K.t(318, y0 + p.b * H + 40, `sobran ${100 - p.a} columnas de ${p.b} = ${(100 - p.a) * p.b}`, c === (100 - p.a) * p.b ? 's to' : 's tf', 'end') +
        K.t(170, y0 + p.b * H + 62, `${100 * p.b} − ${c} = ${100 * p.b - c}`, c === (100 - p.a) * p.b ? 'to' : 'tf'));
    },
    lee: (v, p) => `$100 \\cdot ${p.b} - ${R(v.c)}$`,
    aviso: (v, p) => (v.c === 100 - p.a ? `Lo que sobra no son ${100 - p.a} cuadritos: son ${100 - p.a} columnas completas de ${p.b}.` : v.c === p.b ? `Quitaste una sola columna de ${p.b}: de 100 a ${p.a} sobran más.` : v.c < (100 - p.a) * p.b ? 'Quitaste de menos: cuenta cuántos cuadritos tienen las columnas que sobran.' : 'Quitaste de más: cuenta cuántos cuadritos tienen las columnas que sobran.'),
    bien: (v, p) => `${100 * p.b} − ${v.c} = ${p.a * p.b}.`,
  });

  // En movimiento: el número que falta para que la balanza quede derecha.  params { tiros: [{ q, L, base, k, c }] }
  const hueco = t => (t.L - t.base) / t.k;
  tiros('rr-tiro-hueco', {
    perilla: () => ({ et: 'El número del cuadro', min: 0, max: 40, lee: v => `${v}` }), meta: hueco, alto: 170, ms: 1500,
    dib(t, v, K, p, f) {
      const Rv = t.base + t.k * (v || 0), g = f * (v == null ? 0 : Math.sign(Rv - t.L) * 12);
      return balanza(K, 170, 52, g, f >= 1 ? `${t.L}` : 'izquierda', f >= 1 ? `${Rv}` : v == null ? 'derecha' : `□ = ${v}`) + K.f(f >= 1 ? 1 : 0, K.t(170, 22, Rv === t.L ? 'quedó derecha' : 'se inclinó', Rv === t.L ? 'to' : 'tf'));
    },
    falla: (t, v) => (t.base + t.k * v > t.L ? 'El lado derecho quedó más pesado: el número es más pequeño.' : 'El lado derecho quedó más liviano: el número es más grande.'),
    cuenta: t => t.c, pie: 'Estira hasta el número del cuadro y suelta.',
  });

  // ============================================================================== 5 · consecuencias de los axiomas
  // Tocar las divisiones que tienen resultado.  params { casos: [{ t, q, r }] }
  marca('rr-tiene-sentido', {
    sitios: p => sit2(p.casos.length, 64), cara: (K, p, i) => K.t(87 + (i % 2) * 166, 70 + Math.floor(i / 2) * 58, p.casos[i].t, letra(p.casos[i].t)),
    fondo: K => K.t(170, 24, '¿cuáles tienen resultado?', 'b ta'), alto: p => 38 + Math.ceil(p.casos.length / 2) * 58,
    sol: p => rango(p.casos.length).filter(i => p.casos[i].q),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !p.casos[k].q); if (i >= 0) return p.casos[i].r; const j = on.findIndex((x, k) => !x && p.casos[k].q); return `Falta una: ${p.casos[j].r}`; },
    bien: () => 'Dividir entre cero no tiene resultado; dividir el cero entre otro número da 0.', texto: p => p.casos.filter(c => c.q).map(c => c.t).join('; '), pie: 'Toca todas las que cumplen.',
  });

  // Viajes de carretilla: dividir es la pregunta al revés de multiplicar.  params { total, viajes, cosa }   v { c }
  figura('rr-viajes', {
    ini: p => ({ c: p.total }), manijas: p => [{ k: 'c', min: 0, max: p.total, paso: 1, et: `${p.cosa} por viaje` }],
    ok: (v, p) => v.c * p.viajes === p.total, sol: p => ({ c: p.total / p.viajes }),
    texto: p => `$${p.total} \\div ${p.viajes} = ${p.total / p.viajes}$ porque $${p.total / p.viajes} \\cdot ${p.viajes} = ${p.total}$`, alto: () => 226, ms: 1800, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const c = R(v.c);
      let h = '';
      for (const i of rango(p.total)) h += K.r(16 + (i % 4) * 16, 120 - Math.floor(i / 4) * 12, 14, 10, 'fg', 2);
      h += persona(K, 120, 132, 'fa') + K.c(150, 128, 6, 'fc') + K.p([[134, 112], [172, 112], [164, 122], [140, 122]], 'fa') + K.t(152, 104, `${c}`, 's');
      h += K.r(262, 86, 58, 46, 'fc', 4) + K.p([[256, 88], [291, 62], [326, 88]], 'fc') + K.t(291, 150, 'la obra', 's tm');
      if (f > 0) {
        if (c === 0) h += K.f(f, K.arc(200, 100, 26, 20, 340, 'lf gr') + K.t(200, 52, 'nunca termina', 's tf'));
        else { const n = Math.ceil(p.total / c); for (const i of rango(Math.min(n, 12))) h += K.f(f * n - i, K.arc(210, 112, 52 - i * 3, 160, 20, i < n ? 'lg' : 'lm')); }
      }
      const bien = c * p.viajes === p.total;
      return h + K.f(f * 2 - 1, K.t(170, 178, c === 0 ? `${p.total} ÷ 0: no hay ningún número de viajes` : `${p.total} ÷ ${c} ${p.total % c ? 'no da viajes justos' : `= ${p.total / c} viajes`}`, bien ? 'to' : 'tf'));
    },
    lee: (v, p) => `$${R(v.c)} \\text{ por viaje}$`,
    aviso: (v, p) => (v.c === 0 ? `Con 0 por viaje la carretilla nunca termina: ningún número de viajes sirve. Por eso ${p.total} ÷ 0 no existe.` : p.total % v.c ? `Con ${v.c} por viaje los viajes no salen justos: sobra carga.` : `Con ${v.c} por viaje serían ${p.total / v.c} viajes, no ${p.viajes}.`),
    bien: (v, p) => `${v.c} · ${p.viajes} = ${p.total}: por eso ${p.total} ÷ ${p.viajes} = ${v.c}.`,
  });

  // La prueba de que a · 0 = 0: la razón de cada renglón.  params { pasos, notas, metas, fichas, mira, trampas, ok }
  rotula('rr-prueba-cero', {
    slots: p => p.pasos.map((_, i) => ({ x: 262, y: 32 + i * 56, w: 120, h: 38 })), alto: p => p.pasos.length * 56 + 14,
    fondo: (K, p, f) => p.pasos.map((s, i) => K.t(10, 38 + i * 56, s, '', 'start') + K.f(f, K.t(10, 56 + i * 56, p.notas[i], 's to', 'start'))).join(''),
  });

  // La prueba de que (−1)(−1) = 1: los números que faltan.  params { pasos, notas, huecos (renglones con lugar), metas, fichas, mira, trampas, ok }
  rotula('rr-prueba-menos', {
    slots: p => p.huecos.map(i => ({ x: 286, y: 30 + i * 46, w: 56, h: 36 })), alto: p => p.pasos.length * 46 + 12,
    fondo: (K, p, f) => p.pasos.map((s, i) => K.t(248, 36 + i * 46, s, '', 'end') + K.f(f, K.t(10, 50 + i * 46, p.notas[i] || '', 's to', 'start'))).join(''),
  });

  // Quitar lo mismo de los dos platos.  params { pesas, izq, der, max }   v { k }
  figura('rr-balanza-cancela', {
    ini: () => ({ k: 0 }), manijas: p => [{ k: 'k', min: 0, max: p.max, paso: 1, et: 'pesas que se quitan de cada plato' }],
    ok: (v, p) => v.k === p.pesas, sol: p => ({ k: p.pesas }),
    texto: p => `$${p.izq} + ${p.pesas} = ${p.der} + ${p.pesas}$, así que $${p.izq} = ${p.der}$`, alto: () => 226, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const k = Math.min(R(v.k), p.pesas), q = p.pesas - k;
      let h = balanza(K, 170, 58, 0, '', '');
      [[78, p.izq, 'fa'], [262, p.der, 'fg']].forEach(([x, n, c]) => {
        h += K.r(x - 14, 64, 28, 24, c, 8) + K.t(x, 81, n, 's');
        for (const i of rango(q)) h += K.r(x - 30 + (i % 3) * 22 + (i < 3 ? 0 : 11), 74 - Math.floor(i / 3) * 14 - 34, 16, 12, 'fM', 2);
      });
      for (const i of rango(k)) h += K.f(1 - f * 0.6, K.r(130 + (i % 4) * 22, 150 - Math.floor(i / 4) * 14, 16, 12, 'fc d', 2));
      h += K.t(170, 20, `${p.izq} + ${p.pesas} pesas = ${p.der} + ${p.pesas} pesas`, 's tm');
      return h + K.f(f * 2 - 1, K.t(170, 184, R(v.k) === p.pesas ? `solo quedan las bolsas: ${p.izq} = ${p.der}` : R(v.k) > p.pesas ? 'no hay tantas pesas' : 'todavía hay pesas en los platos', R(v.k) === p.pesas ? 's to' : 's tf'));
    },
    lee: v => `$\\text{quitar } ${R(v.k)}$`,
    aviso: (v, p) => (v.k < p.pesas ? 'Todavía quedan pesas iguales en los dos platos: quítalas también.' : 'No hay tantas pesas en cada plato.'),
    bien: (v, p) => `Al quitar lo mismo de los dos lados la balanza sigue derecha: ${p.izq} = ${p.der}.`,
  });

  // Tocar los razonamientos que no valen.  params { casos: [{ a, b, q (1 vale, 0 no), r }] }
  marca('rr-cancela-mal', {
    sitios: p => sit2(p.casos.length, 76, 54), cara: (K, p, i) => { const x = 87 + (i % 2) * 166, y = 76 + Math.floor(i / 2) * 64; return K.t(x, y - 4, p.casos[i].a, 's') + K.t(x, y + 16, p.casos[i].b, ''); },
    fondo: K => K.t(170, 24, '¿cuáles razonamientos NO valen?', 'b ta') + K.t(170, 42, 'cada tarjeta cancela algo', 's tm'), alto: p => 52 + Math.ceil(p.casos.length / 2) * 64,
    sol: p => rango(p.casos.length).filter(i => !p.casos[i].q),
    aviso(on, p) { const i = on.findIndex((x, k) => x && p.casos[k].q); if (i >= 0) return p.casos[i].r; const j = on.findIndex((x, k) => !x && !p.casos[k].q); return `Falta una: ${p.casos[j].r}`; },
    bien: p => p.ok || 'Se puede cancelar un sumando cualquiera, pero un factor solo si no es cero.', texto: p => p.casos.filter(c => !c.q).map(c => `${c.a} ${c.b}`).join('; '), pie: 'Toca los que no valen.',
  });

  // La esquina que se quita dos veces: (r − d)(r − d).  params { r, d, rango }   v { e }
  figura('rr-esquina-doble', {
    ini: () => ({ e: 0 }), manijas: p => [{ k: 'e', min: -p.rango, max: p.rango, paso: 1, rot: v => (v.e > 0 ? `+${R(v.e)}` : sg(R(v.e))), et: 'la esquina: cuánto se suma (+) o se resta (−)' }],
    ok: (v, p) => v.e === p.d * p.d, sol: p => ({ e: p.d * p.d }),
    texto: p => `$(${p.r} - ${p.d})(${p.r} - ${p.d}) = ${p.r * p.r} - ${p.r * p.d} - ${p.r * p.d} + ${p.d * p.d} = ${(p.r - p.d) ** 2}$`, alto: () => 232, ms: 1700, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const u = 13, x0 = 16, y0 = 16, s = p.r - p.d, e = R(v.e);
      let h = K.r(x0, y0, p.r * u, p.r * u, 'fc', 2);
      for (let i = 1; i < p.r; i++) h += K.l(x0 + i * u, y0, x0 + i * u, y0 + p.r * u, 'lr') + K.l(x0, y0 + i * u, x0 + p.r * u, y0 + i * u, 'lr');
      h += K.r(x0, y0, s * u, s * u, 'fa', 2) + K.r(x0 + s * u, y0, p.d * u, p.r * u, 'ff d', 2) + K.r(x0, y0 + s * u, p.r * u, p.d * u, 'ff d', 2);
      h += K.f(f, K.r(x0 + s * u, y0 + s * u, p.d * u, p.d * u, e === p.d * p.d ? 'fo' : 'fF', 2));
      const tx = 160;
      h += K.t(tx, 30, `${s} · ${s} = (${p.r} − ${p.d})(${p.r} − ${p.d})`, 's', 'start') + K.t(tx, 54, `${p.r * p.r}  todo el cuadro`, 's tm', 'start');
      h += K.t(tx, 74, `− ${p.r * p.d}  tira de la derecha`, 's tf', 'start') + K.t(tx, 94, `− ${p.r * p.d}  tira de abajo`, 's tf', 'start');
      h += K.t(tx, 114, `${e >= 0 ? '+' : '−'} ${Math.abs(e)}  la esquina`, 's ta', 'start');
      const tot = p.r * p.r - 2 * p.r * p.d + e;
      return h + K.f(f * 2 - 1, K.t(tx, 140, `= ${tot}${tot === s * s ? ` = ${s} · ${s}` : `, no ${s * s}`}`, tot === s * s ? 'to' : 'tf', 'start'));
    },
    lee: (v, p) => `$${p.r * p.r} - ${p.r * p.d} - ${p.r * p.d} ${v.e >= 0 ? '+' : '-'} ${Math.abs(R(v.e))}$`,
    aviso: (v, p) => (v.e === -p.d * p.d ? 'La esquina ya está dentro de las dos tiras: se quitó dos veces. Hay que devolverla, no quitarla otra vez.' : v.e === 0 ? 'Sin tocar la esquina, queda quitada dos veces: falta devolverla una vez.' : v.e > 0 ? `La esquina es un cuadrado de ${p.d} por ${p.d}: cuenta sus cuadritos.` : 'Restar la esquina otra vez la quita tres veces: se devuelve con un más.'),
    bien: (v, p) => `(−${p.d}) · (−${p.d}) = +${p.d * p.d}: la esquina quitada dos veces se devuelve una.`,
  });

  // En movimiento: el valor de x que deja la división sin sentido.  params { tiros: [{ q, a, b, c }] }   (abajo: a·x + b)
  const prohibido = t => -t.b / t.a;
  tiros('rr-tiro-prohibido', {
    perilla: () => ({ et: 'Valor de x', min: 0, max: 10, lee: v => `x = ${v}` }), meta: prohibido, alto: 170, ms: 1600,
    dib(t, v, K, p, f) {
      const X = x => 24 + x * 29.2, x = (v || 0) * f, den = t.a * x + t.b, H = Math.max(-44, Math.min(44, den * 3));
      let h = K.l(16, 140, 324, 140, 'gr');
      for (let i = 0; i <= 10; i++) h += K.l(X(i), 135, X(i), 145, '') + K.t(X(i), 162, i, 's');
      h += K.r(X(x) - 12, 120, 24, 12, 'fa', 4) + K.c(X(x) - 7, 133, 4, 'fk') + K.c(X(x) + 7, 133, 4, 'fk');
      h += K.l(240, 66, 316, 66, 'lm') + K.r(266, Math.min(66, 66 - H), 24, Math.abs(H), Math.abs(den) < 1e-9 ? 'fo' : 'fg', 2) + K.t(278, 22, 'lo de abajo', 's tm');
      return h + K.f(f >= 1 ? 1 : 0, K.t(120, 40, Math.abs(den) < 1e-9 ? 'abajo queda 0: no existe' : `abajo queda ${sg(R(den))}: sí existe`, Math.abs(den) < 1e-9 ? 'to' : 'tf'));
    },
    falla: (t, v) => `Con x = ${v} abajo queda ${sg(t.a * v + t.b)}: la división sí tiene resultado.`,
    cuenta: t => t.c, pie: 'Estira hasta el valor de x y suelta.',
  });

  // ============================================================================== 6 · orden, intervalos y tolerancia
  // El signo después de operar los dos lados.  params { fil: [[antes, operación, izquierda, derecha]], metas, fichas, mira, trampas, ok }
  rotula('rr-signo-tras', {
    slots: p => p.fil.map((_, i) => ({ x: 262, y: 32 + i * 54, w: 44, h: 38 })), alto: p => p.fil.length * 54 + 10,
    fondo: (K, p, f) => p.fil.map(([a, o, l, r], i) => { const y = 38 + i * 54; return K.t(46, y, a, 'b') + K.t(132, y - 8, o, 's tm') + K.ar(104, y + 2, 166, y + 2, 'lm') + K.t(232, y, l, 'b', 'end') + K.t(292, y, r, 'b', 'start') +
      K.f(f, K.t(132, y + 18, /por −|entre −/.test(o) ? 'se voltea' : 'igual', /por −|entre −/.test(o) ? 's tf' : 's to')); }).join(''),
  });

  // La balanza que se voltea al multiplicar por un negativo.  params { a, b, dif, max }   v { m }
  figura('rr-balanza-voltea', {
    ini: () => ({ m: 1 }), manijas: p => [{ k: 'm', min: -p.max, max: p.max, paso: 1, rot: v => sg(R(v.m)), et: 'multiplicar los dos platos por' }],
    ok: (v, p) => v.m * (p.a - p.b) === p.dif, sol: p => ({ m: p.dif / (p.a - p.b) }),
    texto: p => { const m = p.dif / (p.a - p.b); return `por $${m}$: $${p.a * m} - ${p.b * m < 0 ? `(${p.b * m})` : p.b * m} = ${p.dif}$`; }, alto: () => 222, ms: 1500, pie: 'Mueve la perilla.',
    dib(v, K, p, f) {
      const m = R(v.m), A = p.a * m, B = p.b * m, g0 = Math.sign(p.b - p.a) * 12, g1 = Math.sign(B - A) * 12;
      let h = balanza(K, 170, 52, g0 + (g1 - g0) * f, f > 0.5 ? sg(A) : sg(p.a), f > 0.5 ? sg(B) : sg(p.b)) + K.t(170, 22, `los dos platos × ${sg(m)}`, 'ta');
      return h + K.f(f * 2 - 1, K.t(170, 162, `${sg(A)} − ${B < 0 ? `(${sg(B)})` : B} = ${sg(A - B)}`, A - B === p.dif ? 'to' : 'tf'));
    },
    lee: v => `$\\times ${R(v.m) < 0 ? `(${R(v.m)})` : R(v.m)}$`,
    aviso: (v, p) => (v.m > 0 ? `Por un positivo el orden se queda igual: ${sg(p.a)} sigue siendo menor que ${p.b}.` : v.m === 0 ? 'Por 0 los dos quedan en 0: la balanza se empareja.' : `Por ${sg(v.m)} sí se voltea, pero la diferencia queda en ${sg(v.m * (p.a - p.b))}.`),
    bien: (v, p) => `Por ${sg(v.m)} el menor pasa a ser el mayor, ${sg(p.dif)} unidades por encima.`,
  });

  // Un tramo de carretera como intervalo.  params { a, ca, b, cb, max, que }   v { a, b, ia, ib }
  const inter = (a, ca, b, cb) => `${ca ? '[' : '('}${sg(a)}, ${sg(b)}${cb ? ']' : ')'}`;
  figura('rr-tramo-carretera', {
    ini: p => ({ a: 5, b: p.max - 5, ia: 0, ib: 0 }), alto: () => 228, ms: 1500, pie: 'Arrastra los extremos y decide si cada uno cuenta.',
    manijas: p => [{ k: 'a', min: 0, max: p.max, paso: 1, rot: v => R(v.a), en: v => [20 + v.a * 300 / p.max, 48], de: x => (x - 20) * p.max / 300 },
      { k: 'b', min: 0, max: p.max, paso: 1, rot: v => R(v.b), en: v => [20 + v.b * 300 / p.max, 112], de: x => (x - 20) * p.max / 300 },
      { k: 'ia', min: 0, max: 1, paso: 1, rot: v => (v.ia ? 'sí' : 'no'), et: '¿el km de inicio cuenta?' }, { k: 'ib', min: 0, max: 1, paso: 1, rot: v => (v.ib ? 'sí' : 'no'), et: '¿el km final cuenta?' }],
    ok: (v, p) => v.a === p.a && v.b === p.b && v.ia === p.ca && v.ib === p.cb, sol: p => ({ a: p.a, b: p.b, ia: p.ca, ib: p.cb }),
    texto: p => `$${inter(p.a, p.ca, p.b, p.cb).replace(/−/g, '-')}$`,
    dib(v, K, p, f) {
      const X = k => 20 + k * 300 / p.max, a = R(v.a), b = R(v.b);
      let h = K.r(14, 70, 312, 24, 'fc', 4) + K.l(14, 82, 326, 82, 'lm d');
      for (let k = 0; k <= p.max; k += 5) h += K.l(X(k), 94, X(k), 100, '') + K.t(X(k), 140, k, 's tm');
      if (a < b) h += K.r(X(a), 72, X(b) - X(a), 20, 'fg', 2);
      h += K.c(X(a), 82, 6, v.ia ? 'fG' : 'fc') + K.c(X(b), 82, 6, v.ib ? 'fG' : 'fc');
      const bien = v.a === p.a && v.b === p.b && v.ia === p.ca && v.ib === p.cb;
      return h + K.f(f, K.t(170, 22, `${p.que}: ${inter(a, v.ia, b, v.ib)}`, bien ? 'b to' : 'b tf'));
    },
    lee: v => `$${inter(R(v.a), v.ia, R(v.b), v.ib)}$`,
    aviso(v, p) {
      if (v.a >= v.b) return 'El extremo de arriba es el comienzo: va a la izquierda del de abajo.';
      if (v.a !== p.a || v.b !== p.b) return 'Los extremos del tramo no coinciden con los kilómetros del enunciado.';
      if (v.ia !== p.ca) return p.ca ? 'El km de inicio sí cuenta: bolita rellena y corchete.' : 'El km de inicio no cuenta: bolita vacía y paréntesis.';
      return p.cb ? 'El km final sí cuenta: bolita rellena y corchete.' : 'El km final no cuenta: bolita vacía y paréntesis.';
    },
    bien: (v, p) => `${p.que}: ${inter(p.a, p.ca, p.b, p.cb)}.`,
  });

  // Leer intervalos dibujados.  params { tr: [{ a, ca, b, cb }] (a o b null = infinito), metas, fichas, mira, trampas, ok }
  rotula('rr-intervalo-lee', {
    slots: p => p.tr.map((_, i) => ({ x: 278, y: 34 + i * 58, w: 104, h: 38 })), alto: p => p.tr.length * 58 + 10,
    fondo: (K, p, f) => p.tr.map((t, i) => {
      const y = 34 + i * 58, X = x => 26 + (x + 6) * 14;
      let h = K.l(14, y, 206, y, 'lm');
      for (let x = -6; x <= 6; x++) h += K.l(X(x), y - 3, X(x), y + 3, 'lm') + (x % 2 ? '' : K.t(X(x), y + 18, sg(x), 's tm'));
      const A = t.a == null ? 10 : X(t.a), B = t.b == null ? 212 : X(t.b);
      h += t.b == null ? K.ar(A, y, 214, y, 'lg gr') : t.a == null ? K.ar(B, y, 8, y, 'lg gr') : K.l(A, y, B, y, 'lg gr');
      if (t.a != null) h += K.c(A, y, 5, t.ca ? 'fG' : 'fc');
      if (t.b != null) h += K.c(B, y, 5, t.cb ? 'fG' : 'fc');
      return h + K.f(f, K.t(232, y + 5, '→', 's to'));
    }).join(''),
  });

  // El calibrador: la medida mínima y máxima que se acepta.  params { c, t, lo, hi, cosa }   v { a, b }
  figura('rr-calibrador', {
    ini: p => ({ a: p.lo, b: p.hi }), alto: () => 196, ms: 1500, pie: 'Arrastra las dos marcas.',
    manijas: p => [{ k: 'a', min: p.lo, max: p.hi, paso: 0.1, rot: v => d1(v.a), en: v => [24 + (v.a - p.lo) * 292 / (p.hi - p.lo), 74], de: x => p.lo + (x - 24) * (p.hi - p.lo) / 292 },
      { k: 'b', min: p.lo, max: p.hi, paso: 0.1, rot: v => d1(v.b), en: v => [24 + (v.b - p.lo) * 292 / (p.hi - p.lo), 140], de: x => p.lo + (x - 24) * (p.hi - p.lo) / 292 }],
    ok: (v, p) => R(v.a * 10) === R((p.c - p.t) * 10) && R(v.b * 10) === R((p.c + p.t) * 10), sol: p => ({ a: R((p.c - p.t) * 10) / 10, b: R((p.c + p.t) * 10) / 10 }),
    texto: p => `$|x - ${p.c}| \\le ${p.t}$: de $${d1(p.c - p.t)}$ a $${d1(p.c + p.t)}$`,
    dib(v, K, p, f) {
      const X = m => 24 + (m - p.lo) * 292 / (p.hi - p.lo), n = R((p.hi - p.lo) * 10);
      let h = K.r(110, 14, 16, 26, 'fa', 3) + K.r(126, 20, 110, 14, 'fc', 2);
      for (let i = 0; i < 12; i++) h += K.l(130 + i * 9, 20, 134 + i * 9, 34, 'lm');
      h += K.t(246, 32, `${p.cosa}: ${p.c} ± ${p.t}`, 's tm', 'start');
      h += K.l(18, 106, 322, 106, 'gr');
      for (let i = 0; i <= n; i++) { const m = p.lo + i / 10; h += K.l(X(m), i % 10 ? 102 : 96, X(m), 106, i % 5 ? 'lr' : '') + (i % 10 ? '' : K.t(X(m), 124, R(m), 's')); }
      if (v.a < v.b) h += K.r(X(v.a), 98, X(v.b) - X(v.a), 8, 'fg', 2);
      const bien = R(v.a * 10) === R((p.c - p.t) * 10) && R(v.b * 10) === R((p.c + p.t) * 10);
      return h + K.f(f, K.r(X(p.c - p.t), 92, X(p.c + p.t) - X(p.c - p.t), 4, 'fo', 2) + K.t(170, 176, bien ? `se acepta de ${d1(p.c - p.t)} a ${d1(p.c + p.t)}` : `se acepta de ${d1(p.c - p.t)} a ${d1(p.c + p.t)}`, bien ? 'to' : 'tf'));
    },
    lee: v => `$${d1(v.a)} \\le x \\le ${d1(v.b)}$`,
    aviso(v, p) {
      if (v.a >= v.b) return 'La marca de arriba es la medida menor: va a la izquierda de la de abajo.';
      if (R(v.a * 10) !== R((p.c - p.t) * 10)) return `La medida menor que se acepta es ${p.c} menos el error permitido.`;
      return `La medida mayor que se acepta es ${p.c} más el error permitido.`;
    },
    bien: (v, p) => `A lo sumo ${p.t} de distancia a ${p.c}: de ${d1(p.c - p.t)} a ${d1(p.c + p.t)}.`,
  });

  // Centro y radio de un tramo: |x − c| ≤ t.  params { a, b, metas: [centro, radio], fichas, mira, trampas, ok }
  rotula('rr-centro-radio', {
    slots: () => [{ x: 142, y: 134, w: 56, h: 38 }, { x: 268, y: 134, w: 56, h: 38 }], alto: () => 160,
    fondo(K, p, f) {
      const lo = p.a - 3, hi = p.b + 3, X = x => 24 + (x - lo) * 292 / (hi - lo), c = (p.a + p.b) / 2;
      let h = K.l(16, 62, 324, 62, 'gr');
      for (let x = lo; x <= hi; x++) h += K.l(X(x), 57, X(x), 67, '') + ((x - lo) % 2 ? '' : K.t(X(x), 86, sg(x), 's'));
      h += K.l(X(p.a), 62, X(p.b), 62, 'lg gr') + K.c(X(p.a), 62, 6, 'fG') + K.c(X(p.b), 62, 6, 'fG') + K.t(170, 22, `el tramo de ${sg(p.a)} a ${sg(p.b)}`, 'ta');
      h += K.t(104, 140, '| x − (', 'b', 'end') + K.t(176, 140, ') |  ≤', 'b', 'start');
      return h + K.f(f, K.c(X(c), 62, 5, 'fo') + K.ar(X(c), 46, X(p.a), 46, 'lo') + K.ar(X(c), 46, X(p.b), 46, 'lo'));
    },
  });

  // Tocar los valores que cumplen una desigualdad.  params { a, b, op, c, vals }
  const OP = { '<': (x, y) => x < y, '≤': (x, y) => x <= y, '>': (x, y) => x > y, '≥': (x, y) => x >= y };
  const LEE = { '<': 'menor que', '≤': 'menor o igual que', '>': 'mayor que', '≥': 'mayor o igual que' };
  const lado = p => `${p.a === -1 ? '−' : p.a === 1 ? '' : sg(p.a)}x ${p.b < 0 ? '−' : '+'} ${Math.abs(p.b)}`;
  const cumple = (p, x) => OP[p.op](p.a * x + p.b, p.c);
  marca('rr-cumplen', {
    sitios: p => sit3(p.vals.length, 74), cara: (K, p, i) => K.t(62 + (i % 3) * 108, 81 + Math.floor(i / 3) * 56, `x = ${sg(p.vals[i])}`, 'b'),
    fondo: (K, p) => K.t(170, 24, `¿cuáles cumplen ${lado(p)} ${p.op} ${sg(p.c)}?`, 'b ta') + K.t(170, 44, 'reemplaza o despeja con cuidado', 's tm'), alto: p => 46 + Math.ceil(p.vals.length / 3) * 56,
    sol: p => rango(p.vals.length).filter(i => cumple(p, p.vals[i])),
    aviso(on, p) { const i = on.findIndex((x, k) => x && !cumple(p, p.vals[k])); if (i >= 0) { const x = p.vals[i]; return `Con x = ${sg(x)} queda ${sg(p.a * x + p.b)}, que no es ${LEE[p.op]} ${sg(p.c)}.`; } return 'Falta alguno: reemplaza cada valor y mira si cumple.'; },
    bien: () => 'Al pasar a dividir entre un negativo, el signo de la desigualdad se voltea.', texto: p => p.vals.filter(x => cumple(p, x)).map(x => `x = ${sg(x)}`).join(', '), pie: 'Toca todos los que cumplen.',
  });

  // En movimiento: el mayor entero que cumple.  params { tiros: [{ q, m, lo, c }] }   (cumplen los enteros de lo a m)
  tiros('rr-tiro-bascula', {
    perilla: () => ({ et: 'Entero', min: -10, max: 10, lee: v => sg(v) }), meta: t => t.m, alto: 150, ms: 1500,
    dib(t, v, K, p, f) {
      const X = x => 22 + (x + 10) * 14.8, w = (v || 0) * f;
      let h = K.l(14, 100, 326, 100, 'gr');
      for (let x = -10; x <= 10; x++) h += K.l(X(x), 95, X(x), 105, x % 2 ? 'lm' : '') + (x % 2 ? '' : K.t(X(x), 124, sg(x), 's'));
      if (f >= 1) for (let x = Math.max(-10, t.lo); x <= t.m; x++) h += K.c(X(x), 100, 4, 'fo');
      h += K.c(X(w), 100 - Math.abs(Math.sin(w * Math.PI / 2)) * 16 - 9, 8, f >= 1 ? (v === t.m ? 'fo' : 'ff') : 'fG');
      return h + K.f(f >= 1 ? 1 : 0, K.t(X(v || 0), 58, sg(v || 0), 'b'));
    },
    falla: (t, v) => (v > t.m || v < t.lo ? 'Ese entero no cumple: pruébalo en la desigualdad.' : 'Cumple, pero hay enteros mayores que también cumplen.'),
    cuenta: t => t.c, pie: 'Estira hasta el entero y suelta.',
  });
}
